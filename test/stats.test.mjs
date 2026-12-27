import test from 'node:test'
import assert from 'node:assert/strict'
import { gsea, hypergeomLogP, ora, runningES } from '../src/stats.js'

const term = (id, genes) => ({ id, name: 'Set ' + id, genes })
const ranked = [
  ['A', 4],
  ['B', 3],
  ['C', 2],
  ['D', -1],
  ['E', -2],
  ['F', -3],
]
const terms = [term('up', ['A', 'B', 'D']), term('down', ['B', 'E', 'F'])]
const close = (a, b, tolerance = 1e-12) => {
  assert.ok(Math.abs(a - b) <= tolerance, String(a) + ' vs ' + b)
}

test('Inclusive hypergeometric tail covers finite support and extreme odds', () => {
  close(Math.exp(hypergeomLogP(20, 7, 12, 5)), 0.39164086687306504)
  close(Math.exp(hypergeomLogP(70, 65, 65, 61)), 0.3175346240200994)
  assert.equal(hypergeomLogP(70, 65, 65, 60), 0)
  assert.equal(hypergeomLogP(70, 7, 50, 8), -Infinity)
  close(hypergeomLogP(20000, 1000, 100, 60), -118.57146191724559, 1e-9)
  close(hypergeomLogP(500000, 2500, 2000, 500), -1587.7377100074648, 1e-8)
})

test('Every tail on universes up to 16 matches exact combinatorial counts', () => {
  function choose(n, k) {
    if (k < 0 || k > n) return 0
    let x = 1
    for (let i = 1; i <= k; i++) x = (x * (n - i + 1)) / i
    return x
  }
  for (let N = 1; N <= 16; N++) {
    for (let K = 0; K <= N; K++) {
      for (let n = 0; n <= N; n++) {
        let count = 0
        for (let k = Math.min(K, n); k >= 0; k--) {
          count += choose(K, k) * choose(N - K, n - k)
          close(Math.exp(hypergeomLogP(N, K, n, k)), count / choose(N, n))
        }
      }
    }
  }
})

test('ORA uses full prefilter universe and BH counts all eligible zero-hit sets', () => {
  const result = ora({
    genes: ['A', 'B', 'B', 'unknown', 'unknown'],
    minSize: 2,
    maxSize: 2,
    terms: [
      term('signal', ['A', 'B', 'A']),
      term('other1', ['C', 'D']),
      term('other2', ['E', 'F']),
      term('other3', ['G', 'H']),
      term('small', ['I']),
      term('small2', ['J']),
    ],
  })
  assert.equal(result.meta.N, 10)
  assert.equal(result.meta.n, 2)
  assert.equal(result.meta.tested, 4)
  assert.equal(result.meta.filtered, 2)
  assert.deepEqual(result.meta.excluded, ['unknown'])
  const top = result.rows[0]
  assert.deepEqual(top.genes, ['A', 'B'])
  assert.equal(top.hits, 2)
  assert.equal(top.size, 2)
  close(top.p, 1 / 45)
  close(top.q, 4 / 45)
  close(top.fold, 5)
  close(top.expected, 0.4)
  close(top.geneRatio, 1)
  close(top.bgRatio, 0.2)
  for (const r of result.rows.slice(1)) {
    assert.equal(r.hits, 0)
    assert.equal(r.p, 1)
    assert.equal(r.q, 1)
  }
})

test('Custom background keeps measured unannotated genes and filters by in-background size', () => {
  const result = ora({
    genes: ['A', 'B', 'X', 'outside'],
    background: ['A', 'B', 'C', 'D', 'X', 'Y', 'X'],
    terms: [term('left', ['A', 'B', 'outside']), term('right', ['C', 'D'])],
    minSize: 2,
    maxSize: 2,
  })
  assert.equal(result.meta.N, 6)
  assert.equal(result.meta.n, 3)
  assert.equal(result.meta.customBackground, true)
  assert.deepEqual(result.meta.excluded, ['outside'])
  close(result.rows[0].p, 0.2)
  close(result.rows[0].q, 0.4)
  close(result.rows[0].fold, 2)
})

test('A single exact 0.05 tail stays on the inclusive BH threshold', () => {
  const background = Array.from({ length: 20 }, (_, i) => 'G' + i)
  const result = ora({ genes: ['G0'], background, terms: [term('one', ['G0'])], minSize: 1 })
  assert.equal(result.rows[0].p, 0.05)
  assert.equal(result.rows[0].q, 0.05)
})

test('ORA retains distinct log probabilities and ordering through binary64 underflow', () => {
  const background = Array.from({ length: 10000 }, (_, i) => 'G' + i)
  const genes = background.slice(0, 500)
  const result = ora({
    genes,
    background,
    terms: [term('a', genes.slice(0, 499)), term('b', genes)],
  })
  const [b, a] = result.rows
  assert.equal(b.id, 'b')
  assert.equal(b.p, Number.MIN_VALUE)
  assert.equal(a.p, Number.MIN_VALUE)
  close(b.negLog10P, 1981.1516704182577 / Math.LN10, 1e-9)
  close(b.negLog10Q, b.negLog10P - Math.log10(2))
  assert.ok(b.negLog10Q > a.negLog10Q)
  assert.ok(result.meta.warnings.some((w) => w.includes('浮点')))
})

test('ORA handles empty eligible families, saturated inputs and invalid backgrounds', () => {
  assert.deepEqual(ora({ genes: ['A'], terms }).rows, [])
  const saturated = ora({ genes: ['A', 'B', 'D', 'E', 'F'], terms, minSize: 1 })
  assert.ok(saturated.rows.every((x) => x.p === 1 && x.fold === 1))
  assert.throws(() => ora({ genes: ['A'], terms, background: [] }), /背景为空/)
  assert.throws(() => ora({ genes: ['unknown'], terms }), /没有交集/)
  assert.throws(() => ora({ genes: ['A'], terms: [terms[0], terms[0]] }), /重复/)
  assert.throws(() => ora({ genes: ['A'], terms, maxSize: 4 }), /最大集合大小/)
})

test('Running ES reconstructs both positive and negative leading edges', () => {
  const up = runningES(ranked.toReversed(), ['A', 'B', 'D', 'D', 'outside'])
  const down = runningES(ranked, terms[1].genes)
  assert.deepEqual(up.positions, [1, 2, 4])
  assert.deepEqual(up.genes, ['A', 'B'])
  assert.deepEqual(down.positions, [2, 5, 6])
  assert.deepEqual(down.genes, ['E', 'F'])
  assert.equal(up.peak, 2)
  assert.equal(down.peak, 4)
  close(up.es, 7 / 8)
  close(down.es, -5 / 8)
  for (const curve of [up, down]) {
    assert.deepEqual(curve.points[0], [0, 0])
    assert.deepEqual(curve.points.at(-1), [ranked.length, 0])
    close(curve.points.find((p) => p[0] === curve.peak)[1], curve.es)
    assert.ok(curve.points.slice(1).every(([x], i) => x > curve.points[i][0]))
  }
  close(runningES(ranked, terms[0].genes, 0).es, 2 / 3)
  close(runningES(ranked, terms[0].genes, 2).es, 25 / 26)
})

test('Seeded null, sign-specific NES and plus-one empirical tails are reproducible', () => {
  const config = { ranked, terms, minSize: 1, permutations: 1000, seed: 20261227 }
  const first = gsea(config)
  const reverse = gsea({ ...config, ranked: ranked.toReversed(), terms: terms.toReversed() })
  assert.deepEqual(first, reverse)
  assert.notDeepEqual(first, gsea({ ...config, seed: 0 }))
  assert.equal(first.rows[0].sameSign + first.rows[1].sameSign, 1000)
  for (const row of first.rows) {
    const full = terms.find((t) => t.id === row.id)
    const curve = runningES(ranked, full.genes)
    assert.deepEqual(row.genes, curve.genes)
    assert.equal(row.es, curve.es)
    assert.equal(row.peak, curve.peak)
    assert.equal(row.hits, curve.genes.length)
    assert.equal(Math.sign(row.es), Math.sign(row.nes))
    assert.equal(row.p, (row.extreme + 1) / (row.sameSign + 1))
    assert.ok(row.q >= row.p && row.q <= 1 && row.p > 0)
  }
})

test('Adding set sizes cannot perturb an existing set’s null distribution', () => {
  const long = Array.from({ length: 4097 }, (_, i) => ['G' + i, 2050 - i])
  const source = Array.from({ length: 77 }, (_, i) => long[(i * 53) % long.length][0])
  const original = term('a', source)
  const config = { ranked: long, terms: [original], permutations: 500, seed: 4294967295 }
  const first = gsea(config).rows[0]
  const more = [
    original,
    term('b', source.slice(0, 19)),
    term(
      'c',
      long.slice(0, 101).map((x) => x[0]),
    ),
  ]
  const second = gsea({ ...config, terms: more }).rows.find((x) => x.id === 'a')
  for (const k of ['nes', 'es', 'p', 'sameSign', 'extreme']) assert.equal(first[k], second[k])
})

test('Ties are deterministic, all-zero hit weights are flagged, degenerate terms filtered', () => {
  const tied = [
    ['Z', 0],
    ['A', 0],
    ['U', 1],
    ['D', -1],
  ]
  const library = [term('zero', ['A', 'Z']), term('all', ['A', 'U', 'D', 'Z']), term('none', ['XXX'])]
  const r = gsea({ ranked: tied, terms: library, minSize: 1 })
  assert.equal(r.meta.tied, 1)
  assert.equal(r.meta.filtered, 2)
  assert.equal(r.meta.tested, 1)
  assert.ok(r.rows[0].uniformFallback)
  assert.deepEqual(r.rows[0].genes, ['A', 'Z'])
  assert.deepEqual(r, gsea({ ranked: tied.toReversed(), terms: library, minSize: 1 }))
})

test('No same-sign null leaves NES missing with conservative p = 1', () => {
  const x = Array.from({ length: 5000 }, (_, i) => ['G' + i, i === 4999 ? -1e9 : Math.exp(-i / 30)])
  const r = gsea({
    ranked: x,
    terms: [
      term(
        'rare',
        x.slice(-20).map(([g]) => g),
      ),
    ],
    permutations: 100,
    seed: 1,
  })
  assert.equal(r.rows[0].sameSign, 0)
  assert.equal(r.rows[0].nes, null)
  assert.equal(r.rows[0].p, 1)
  assert.equal(r.rows[0].q, 1)
  assert.ok(r.meta.warnings.some((w) => w.includes('NES')))
})

test('Malformed ranking, uninformative scores and excessive jobs are rejected before simulation', () => {
  const run = (params) => gsea({ ranked, terms, ...params })
  assert.throws(() => run({ ranked: [...ranked, ['A', -9]] }), /重复/)
  assert.throws(
    () =>
      run({
        ranked: [
          ['A', Infinity],
          ['B', 1],
        ],
      }),
    /有限/,
  )
  assert.throws(
    () =>
      run({
        ranked: [
          ['A', 0],
          ['B', 0],
        ],
      }),
    /全部分数相同/,
  )
  assert.throws(() => run({ permutations: 0 }), /置换/)
  assert.throws(() => run({ seed: 1.5 }), /随机种子/)
  assert.throws(() => run({ weight: -1 }), /权重/)
  assert.throws(() => runningES(ranked, ['other']), /命中/)
  assert.throws(
    () =>
      runningES(
        ranked,
        ranked.map((x) => x[0]),
      ),
    /非命中/,
  )
  const long = Array.from({ length: 40001 }, (_, i) => ['G' + i, i])
  assert.throws(
    () =>
      run({
        ranked: long,
        terms: [
          term(
            'huge',
            long.slice(0, -1).map((x) => x[0]),
          ),
        ],
        maxSize: long.length,
        permutations: 10000,
      }),
    /工作量/,
  )
})
