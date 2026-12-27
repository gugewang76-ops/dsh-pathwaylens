import { build } from 'esbuild'
import { Resvg } from '@resvg/resvg-js'
import { readFileSync as read, writeFileSync as write, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { createHash } from 'node:crypto'
import catalog from '../data/catalog.json' with { type: 'json' }
import manifest from '../ids/manifest.json' with { type: 'json' }
for (const dir of ['build', 'lib']) mkdirSync(dir, { recursive: true })
const config = {
  bundle: true,
  write: false,
  target: 'es2022',
  charset: 'utf8',
  legalComments: 'inline',
  minify: true,
  format: 'iife',
  platform: 'browser',
  loader: { '.css': 'text', '.svg': 'dataurl' },
  define: { 'process.env.NODE_ENV': '"production"' },
}
async function bundle(path, options = {}) {
  const result = await build({ ...config, entryPoints: ['src/' + path], ...options })
  return result.outputFiles[0].text
}
const worker = await bundle('web-worker.js')
config.define.__PL_WORKER__ = JSON.stringify(worker)
const id = 'dsh-pathwaylens'
const chunks = {},
  data = []
for (const lib of [...catalog, { id: 'identities', sha256: manifest.sha256 }]) {
  const key = lib.id,
    file = 'client.' + key + '.js'
  const bytes = read(key === 'identities' ? 'ids/identities.tsv.gz' : 'data/' + key + '.json.gz')
  if (createHash('sha256').update(bytes).digest('hex') !== lib.sha256) throw Error('Data mismatch ' + key)
  const content = bytes.toString('base64')
  write(
    'lib/' + file,
    'window.__ModuleLoader__.load({id:"' +
      id +
      '",chunk:"' +
      file +
      '",factory:require=>({data:"' +
      content +
      '"})});\n',
  )
  chunks[key] = '()=>require.async("./' + file + '").then(mod=>mod.data)'
  data.push('<script type="text/plain" id="pl-' + key + '">' + content + '</script>')
}
const load =
  'const __PL_LOAD__=key=>({' +
  Object.entries(chunks)
    .map(([k, v]) => JSON.stringify(k) + ':' + v)
    .join(',') +
  '})[key]();'
const client = await bundle('client.jsx', { format: 'cjs', external: ['react'] })
write(
  'lib/client.js',
  'window.__ModuleLoader__.load({id:"' +
    id +
    '",factory:require=>{var module={exports:{}};var exports=module.exports;' +
    load +
    client +
    ';return module.exports},meta:()=>({})});\n',
)
write(
  'lib/engine.js',
  await bundle('node-worker.js', {
    format: 'esm',
    platform: 'node',
    target: 'node22',
    banner: { js: 'import {createRequire as __cr} from "node:module"; const require=__cr(import.meta.url);' },
    alias: { fflate: 'fflate/browser' },
  }),
)
const icon = new Resvg(read('assets/icon.svg'), { fitTo: { mode: 'width', value: 256 } }).render().asPng()
write('assets/icon.png', icon)
const resolve = createRequire(import.meta.url)
let credits = read('scripts/notices.md', 'utf8')
for (const dep of ['fflate', 'xmlchars', 'react', 'react-dom', 'scheduler']) {
  const root =
    dep === 'xmlchars'
      ? dirname(createRequire(resolve.resolve('saxes')).resolve('xmlchars/package.json'))
      : dep === 'scheduler'
        ? dirname(createRequire(resolve.resolve('react-dom')).resolve('scheduler/package.json'))
        : join('node_modules', dep)
  credits +=
    '\n## ' +
    dep +
    ' ' +
    JSON.parse(read(join(root, 'package.json'))).version +
    '\n\n' +
    read(join(root, 'LICENSE'), 'utf8').replaceAll('\r', '') +
    '\n'
}
write('THIRD_PARTY.md', credits.trim() + '\n')
const esc = (str) => str.replace(/<\/script/gi, '<\\/script')
const preview = await bundle('preview.jsx')
write(
  'build/PathwayLens.html',
  '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; worker-src blob:; img-src data: blob:; connect-src \'none\'; base-uri \'none\'; form-action \'none\'"><title>PathwayLens · 基因富集分析</title><style>html,body,#root{width:100%;height:100%;background:#f3f6f8;overflow:hidden;margin:0}</style><link rel="icon" href="data:image/png;base64,' +
    icon.toString('base64') +
    '"></head><body><div id="root"></div>' +
    data.join('') +
    '<script type="text/plain" id="credits">' +
    esc(credits + '\n' + read('DATA.md', 'utf8')) +
    '</script><script>' +
    esc(preview) +
    '</script></body></html>',
)
console.log(
  'Built desktop client, ' + data.length + ' lazy data chunks, analysis worker and standalone offline app.',
)
