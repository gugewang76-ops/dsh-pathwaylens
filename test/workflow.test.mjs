import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { analyze, summarize } from '../src/core.js'
import { readInput } from '../src/io.js'
import { demo } from '../src/examples.js'
import { distinctTop, neighbors } from '../src/overlap.js'
const load = (id) =>
  readFile(
    new URL(id === 'identities' ? '../ids/identities.tsv.gz' : '../data/' + id + '.json.gz', import.meta.url),
  )
test('rank labels are not silently interpreted as high-is-best signed scores', () => {
  assert.throws(() => readInput({ text: 'gene,rank\nA,1\nB,2' }, 'gsea'), /名次/)
  assert.equal(readInput({ text: 'gene,rank\nA,1\nB,2' }, 'gsea', { scoreColumn: 'rank' }).data[0].score, 1)
})
test('combined DE excludes zero effect even at zero cutoff', async () => {
  const r = await analyze(
    {
      input: { text: 'gene,log2fc,padj\nA,-1,0.01\nB,0,0.01\nC,1,0.03' },
      opts: { mode: 'de', species: 'custom', library: 'custom', direction: 'both', absFC: 0, minSize: 1 },
      gmt: { text: 's1\tna\tA\tB\tC' },
    },
    load,
  )
  assert.equal(r.meta.n, 2)
  assert.equal(r.meta.N, 3)
})
test('DEMO provenance survives option changes and signed counts cover the full family', async () => {
  const job = demo('gsea')
  job.opts.permutations = 400
  const r = await analyze(job, load),
    s = summarize(r, 1)
  const { positive, negative } = s.meta.byDirection
  assert.equal(s.top.length, 1)
  assert.equal(s.meta.example, true)
  assert.equal(positive.tested + negative.tested, r.meta.tested)
  assert.equal(positive.significant + negative.significant, r.meta.significant)
  assert(positive.first.nes > 0 && negative.first.nes < 0)
  assert.equal(r.meta.inputName, '合成示例数据')
})
test('background column is recorded and exact mouse T resolves as T', async () => {
  const result = await analyze(
    {
      input: { text: 'T Trp53' },
      background: { text: 'measured,other\nT,1\nTrp53,2\nActb,3' },
      opts: { library: 'go-bp-mouse', species: 'mouse', minSize: 1, backgroundColumn: 'measured' },
    },
    load,
  )
  assert.equal(result.meta.parameters.backgroundColumn, 'measured')
  assert.equal(result.audit[0].symbol, 'T')
  assert.equal(result.meta.n, 2)
})
test('descriptive similarity suppresses redundant hits without altering tests or combining opposite tails', () => {
  const rows = ['abcd', 'abc', 'abc', 'xy', 'yz'].map((s, i) => ({
    id: i,
    hits: s.length,
    genes: [...s],
    direction: i === 2 ? 'negative' : 'positive',
  }))
  const saved = structuredClone(rows)
  const { retained, skipped } = distinctTop(rows, 4, true)
  assert.deepEqual(
    retained.map((x) => x.id),
    [0, 2, 3, 4],
  )
  assert.equal(skipped, 1)
  assert.equal(neighbors(rows, rows[0])[0].score, 0.75)
  assert.deepEqual(rows, saved)
})
