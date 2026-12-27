// Run via verify-server.sh in a fresh, local-only DSH workspace.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile, readdir, realpath, writeFile } from 'node:fs/promises'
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
const project = await readJSON(new URL('../package.json', import.meta.url))
const pkg = await readJSON(join(installed, 'package.json'))
const hostVersion = (await readJSON(join(host, 'dsh/package.json'))).version
assert.equal(hostVersion, '0.3.0-rc.5')
assert.equal(pkg.name, 'dsh-pathwaylens')
assert.equal(pkg.version, project.version, 'Installed version differs from the QA source tree')
if (payload.version != null) assert.equal(pkg.version, payload.version, 'Installed version differs from archive')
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
    assert.equal(meta.version, pkg.version, method + ': engine and package versions disagree')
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

  // Keep the three baseline workbook/plot receipts unchanged for release comparisons.
  // These additional calls exercise standalone SVG exports in the same DSH registry.
  const outputs = async () => (await readdir('.')).filter((s) => /\.(xlsx|svg)$/i.test(s)).sort()
  const files = new Set(await outputs())
  const draw = async (options) => {
    const result = await invoke('ora', { ...common, genes, export: false, ...options })
    assert.deepEqual(result.top, ora.top, 'A display option changed the analysis')
    assert.equal(result.meta.tested, ora.meta.tested)
    assert(!result.path && !result.sha256, 'SVG-only request unexpectedly exported a workbook')
    const path = await realpath(result.plotPath)
    assert.equal(dirname(path), await realpath(process.cwd()))
    assert(/\.svg$/i.test(path) && !files.has(basename(path)), 'Expected a fresh SVG')
    files.add(basename(path))
    assert.equal(await digest(path), result.plotSha256)
    const xml = await readFile(path, 'utf8')
    assert.match(xml, /^<svg\b[\s\S]*<\/svg>$/)
    assert.doesNotMatch(
      xml,
      /<script\b|<foreignObject\b|\son\w+=|data-transient=|role="(?:tooltip|button)"|\b(?:NaN|Infinity)\b/i,
    )
    return xml
  }
  const network = async (threshold) => {
    const xml = await draw(
      threshold == null ? { plot: 'network' } : { plot: 'network', networkThreshold: threshold },
    )
    const cutoff = threshold ?? 0.7
    assert(xml.includes('Jaccard ≥ ' + cutoff))
    assert.deepEqual(
      [...xml.matchAll(/data-node="([^"]+)"/g)].map((m) => m[1]),
      ora.top.map((r) => r.id),
    )
    const links = [...xml.matchAll(/data-edge="([^"]+)" data-score="([^"]+)" data-shared="(\d+)"/g)]
    const edges = new Map(links.map(([, pair, score, n]) => [pair, [+score, +n]]))
    assert.equal(edges.size, links.length, 'Duplicate graph edge')
    assert.equal(edges.size, (xml.match(/data-edge=/g) || []).length)
    const label = (i) => String(i + 1).padStart(2, '0')
    const sets = ora.top.map((r) => new Set(r.genes))
    for (let i = 0; i < sets.length; i++) {
      for (let j = i + 1; j < sets.length; j++) {
        const n = [...sets[i]].filter((g) => sets[j].has(g)).length
        const score = n / new Set([...sets[i], ...sets[j]]).size
        const pair = label(i) + '-' + label(j)
        if (score >= cutoff) {
          assert.deepEqual(edges.get(pair), [score, n], 'Incorrect Jaccard link ' + pair)
          edges.delete(pair)
        }
      }
    }
    assert.equal(edges.size, 0, 'Graph contains edges below the cutoff')
    return links.length
  }
  const defaultEdges = await network()
  const denseEdges = await network(0.05)
  const identicalEdges = await network(1)
  assert(denseEdges > defaultEdges && defaultEdges >= identicalEdges && identicalEdges > 0)

  // Read the axis from the plot, then verify every bubble's x position against
  // the hit count divided by the effective query size (not the input length).
  const ratio = await draw({ plot: 'bubble', metric: 'ratio' })
  assert.match(ratio, /GeneRatio\s+\(k\/n\)/)
  assert.doesNotMatch(ratio, /Fold enrichment/)
  const ticks = [...ratio.matchAll(/<text x="([\d.]+)"[^>]*>([\d.]+)%<\/text>/g)]
  assert(ticks.length >= 2 && +ticks[0][2] === 0 && +ticks.at(-1)[2] > 0)
  const x0 = +ticks[0][1]
  const width = (+ticks.at(-1)[1] - x0) / (+ticks.at(-1)[2] / 100)
  const bands = ratio.split(/<g class="pl-hit"[^>]*>/).slice(1)
  assert.equal(bands.length, ora.top.length)
  for (const [i, band] of bands.entries()) {
    const cx = Number(band.match(/<circle cx="([\d.]+)"/)?.[1])
    assert(Math.abs((cx - x0) / width - ora.top[i].hits / ora.meta.n) < 1e-9, 'Incorrect GeneRatio position')
  }

  const invalid = [
    [{ plot: 'network', networkThreshold: 0.049 }, /networkThreshold/],
    [{ plot: 'network', networkThreshold: 1.01 }, /networkThreshold/],
    [{ plot: 'network', networkThreshold: '0.7' }, /networkThreshold/],
    [{ plot: 'bubble', networkThreshold: 0.7 }, /networkThreshold/],
    [{ plot: 'bubble', metric: 'invalid' }, /metric/],
    [{ plot: 'network', metric: 'ratio' }, /metric/],
  ]
  for (const [args, reason] of invalid) {
    await assert.rejects(invoke('ora', { ...common, genes, ...args }), reason)
  }
  await assert.rejects(
    invoke('gsea', { ...common, ranked, plot: 'bubble', metric: 'ratio' }),
    /不支持的分析参数|metric/,
  )
  assert.deepEqual(await outputs(), [...files].sort(), 'Unexpected exports during parameter checks')
  console.log(
    'SVG checks passed: network links at 0.05/default/1',
    denseEdges,
    defaultEdges,
    identicalEdges,
    '· GeneRatio bubbles',
    bands.length,
    '· invalid requests',
    invalid.length + 1,
  )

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
