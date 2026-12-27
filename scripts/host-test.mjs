// Run via verify-server.sh in a fresh, local-only DSH workspace.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile, realpath, writeFile } from 'node:fs/promises'
import { basename, dirname, join, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { pathToFileURL } from 'node:url'

const profile = process.env.PATHWAYLENS_PROFILE ?? 'pathwaylens-linux'
const host = join(process.env.PATHWAYLENS_RUNTIME, 'node_modules/@deepseek-ai')
const dir = join(process.env.DSH_HOME, 'profiles', profile)
const installed = join(dir, 'node_modules/dsh-pathwaylens')
const readJSON = async (path) => JSON.parse(await readFile(path, 'utf8'))
const digest = async (path) =>
  createHash('sha256')
    .update(await readFile(path))
    .digest('hex')
const load = (path) => import(pathToFileURL(path).href)
const mod = (name) => load(join(host, name, 'lib/index.js'))
const payload = await readJSON('payload.json')
const pkg = await readJSON(join(installed, 'package.json'))
const hostVersion = (await readJSON(join(host, 'dsh/package.json'))).version
assert.equal(hostVersion, '0.3.0-rc.5')
assert.equal(pkg.name, 'dsh-pathwaylens')
assert.equal(pkg.version, '0.1.0')
assert((await readJSON(join(dir, 'package.json'))).dsh.profile.bundles.includes(pkg.name))
for (const [file, checksum] of Object.entries(payload.files)) {
  assert.equal(await digest(join(installed, file)), checksum, 'Installed file mismatch: ' + file)
}

const readRows = async (path) => (await readFile(path, 'utf8')).trim().split(/\r?\n/).slice(1)
const genes = await readRows('ora.csv')
const ranked = (await readRows('ranked.csv')).map((row) => {
  const [symbol, score] = row.split(',')
  return [symbol, Number(score)]
})
assert.equal(genes.length, 10)
assert.equal(ranked.length, 40)
const inputHashes = {}
for (const f of ['ora.csv', 'ora.xlsx', 'ranked.csv', 'ranked.xlsx', 'de.csv', 'de.xlsx']) {
  inputHashes[f] = await digest(f)
}

const ctx = new (await mod('cordis')).Context()
try {
  // Use real host services and invoke through its registry, never a private
  // helper exported by the plugin. No provider key or model call is required.
  for (const name of [
    'session-data',
    'session-projection',
    'system-prompt',
    'skill',
    'tools',
    'agent',
    'fs-local',
    'working-directory',
  ]) {
    const service = await mod('dsh-' + name)
    ctx.plugin(service.default ?? service.SessionDataService)
  }
  ctx.plugin(await mod('dsh-tool-registry-native'))
  ctx.plugin(await mod('dsh-tool-skill'))
  ctx.plugin(await load(join(installed, 'index.js')))
  const registered = ['skill', 'pathwaylens_catalog', 'pathwaylens_ora', 'pathwaylens_de', 'pathwaylens_gsea']
  for (let i = 0; i < 400 && !registered.every((n) => ctx.tools?.get(n)); i++) await delay(25)
  for (const name of registered) assert(ctx.tools?.get(name), name + ' not registered')
  const execute = (name, args) => ctx.tools.get(name).execute(args, { signal: AbortSignal.timeout(120000) })
  const invoke = async (name, args) => JSON.parse(await execute('pathwaylens_' + name, args))
  const skill = await execute('skill', { name: 'pathwaylens' })
  assert.equal(skill.name, 'pathwaylens')
  assert.equal(skill.provider, pkg.name)
  assert(skill.content && skill.content === (await ctx.skills.get('pathwaylens')).content)
  const common = { species: 'human', library: 'reactome-human' }
  const catalog = await invoke('catalog', {})
  assert(JSON.stringify(catalog).includes(common.library), 'Missing human Reactome library')

  const run = async (method, data, stem, options) => {
    const args = { ...common, ...options }
    const result = await invoke(method, {
      ...args,
      ...data,
      export: true,
      plot: { ora: 'bubble', de: 'matrix', gsea: 'trace' }[method],
    })
    assert.equal(dirname(await realpath(result.plotPath)), await realpath(process.cwd()))
    assert.equal(await digest(result.plotPath), result.plotSha256)
    const xml = await readFile(result.plotPath, 'utf8')
    assert(xml.startsWith('<svg') && xml.endsWith('</svg>') && !xml.includes('<script'))
    const { meta, top } = result
    assert.equal(meta.mode, method)
    assert(meta?.tested > 0 && meta.N >= meta.n && meta.n > 0, method + ': invalid universe')
    assert(Array.isArray(top) && top.length > 0 && top.length <= meta.tested)
    for (const row of top) {
      assert(row.id && row.name && row.size >= row.hits && row.hits >= 0)
      assert(row.p > 0 && row.p <= row.q && row.q <= 1, method + ': invalid p or q')
    }
    if (method === 'ora') {
      assert(meta.N > meta.n && meta.n <= genes.length)
      assert(top[0].hits >= 2 && top[0].q < 0.05, 'Expected a multi-hit pathway in this fixture')
    } else if (method === 'de') {
      assert.equal(meta.inputCount, 40)
      assert.equal(meta.N, 39)
      assert.equal(meta.n, 10)
      assert.equal(meta.counts['仅背景'], 29)
      assert.equal(meta.counts['缺校正 P 值'], 1)
      assert.equal(meta.parameters.direction, 'up')
      // Independently reconstruct the measured universe from the synthetic
      // design. A DE filter must give exactly the same rows as manual ORA.
      const reference = await invoke('ora', {
        ...common,
        genes,
        background: ranked.slice(0, 39).map(([id]) => id),
        export: false,
      })
      assert.equal(reference.meta.tested, meta.tested)
      assert.deepEqual(reference.top, top, 'DE and explicit-background ORA disagree')
    } else {
      assert.equal(meta.N, ranked.length)
      assert.equal(meta.seed, options.seed)
      assert.equal(meta.permutations, options.permutations)
      assert(Number.isFinite(top[0].nes) && Math.abs(top[0].es) <= 1 + 1e-12)
    }
    const report = resolve(result.path)
    assert.equal(
      dirname(await realpath(report)),
      await realpath(process.cwd()),
      'Report must stay inside the test workspace',
    )
    assert(/\.xlsx$/i.test(report) && !Object.hasOwn(inputHashes, basename(report)))
    const sha256 = await digest(report)
    if (result.sha256 != null) assert.equal(result.sha256, sha256)
    const sources = []
    for (const ext of ['csv', 'xlsx']) {
      const path = stem + '.' + ext
      if (path === data.path) {
        sources.push(path)
        continue
      }
      const rerun = await invoke(method, { ...args, path, export: false })
      assert.equal(rerun.meta.tested, meta.tested)
      assert.equal(rerun.meta.N, meta.N)
      assert.equal(rerun.meta.n, meta.n)
      assert.deepEqual(rerun.meta.counts, meta.counts)
      assert.deepEqual(rerun.top, top, 'Result changed on ' + path)
      assert(!rerun.path, 'Unexpected workbook with export disabled')
      sources.push(path)
    }
    return {
      meta,
      top,
      path: basename(report),
      sha256,
      plot: basename(result.plotPath),
      plotSha256: result.plotSha256,
      matchingInputs: sources,
    }
  }
  const ora = await run('ora', { genes }, 'ora', {})
  const de = await run('de', { path: 'de.csv' }, 'de', { direction: 'up', absFC: 1, adjP: 0.05 })
  const gsea = await run('gsea', { ranked }, 'ranked', { seed: 52027, permutations: 1000 })
  assert.equal(new Set([ora.path, de.path, gsea.path]).size, 3)
  for (const [path, checksum] of Object.entries(inputHashes)) {
    assert.equal(await digest(path), checksum, 'Input changed: ' + path)
  }
  const receipt = {
    hostVersion,
    profile,
    plugin: pkg.name,
    version: pkg.version,
    sha256: payload.sha256,
    payloadFiles: Object.keys(payload.files).length,
    skill: skill.name,
    provider: skill.provider,
    registered,
    catalog,
    inputHashes,
    ora,
    de,
    gsea,
  }
  await writeFile('host.json', JSON.stringify(receipt, null, 2) + '\n', { flag: 'wx' })
} finally {
  await ctx.fiber.dispose()
}
