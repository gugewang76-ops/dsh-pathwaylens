import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { transformSync } from 'esbuild'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

// Render the exported component in memory, without running the app build or requiring a browser.
const source = readFileSync(new URL('../src/network.jsx', import.meta.url), 'utf8')
const js = transformSync(source, { loader: 'jsx', format: 'esm' }).code.replace(
  'from "react"',
  'from "' + import.meta.resolve('react') + '"',
)
const { Network } = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'))
const sample = (id, genes, values = {}) => ({
  id,
  name: 'Pathway ' + id,
  genes,
  hits: genes.length,
  fold: 2,
  q: 0.01,
  ...values,
})
function draw(rows, threshold = 0.3, mode = 'ora', selected = rows[0]) {
  const meta = {
    mode,
    species: 'human',
    alpha: 0.05,
    tested: 500,
    n: 120,
    library: { name: 'Test', version: 'v1' },
  }
  return renderToStaticMarkup(createElement(Network, { rows, threshold, meta, selected }))
}
function extract(svg) {
  return [...svg.matchAll(/data-node="([^"]+)" transform="translate\(([\d.]+),([\d.]+)\)"/g)].map(
    ([, id, x, y]) => ({ id, x: +x, y: +y }),
  )
}
function countEdges(svg) {
  return (svg.match(/data-edge=/g) || []).length
}

test('Jaccard uses distinct hits, includes threshold ties and excludes zero overlap', () => {
  const rows = [
    sample('a', ['A', 'B', 'C', 'C']),
    sample('b', ['B', 'C', 'D']),
    sample('c', ['Z']),
    sample('d', []),
  ]
  const svg = draw(rows, 0.5)
  assert.equal(countEdges(svg), 1)
  assert.match(svg, /data-edge="01-02" data-score="0.5" data-shared="2"/)
  assert.match(svg, /BH \/ 500/)
  assert.equal(countEdges(draw(rows, 0.50001)), 0)
  assert.equal(countEdges(draw(rows, 0, 'de')), 1)
  assert.doesNotMatch(svg, /data-transient|<script|NaN|Infinity|role="button"|tabindex=|cursor=/)
})

test('only the interactive network has keyboard targets and an edge hit area', () => {
  const rows = [sample('a', ['A', 'B']), sample('b', ['A', 'C'])]
  const svg = renderToStaticMarkup(createElement(Network, { rows, meta: { mode: 'ora' }, onPick: () => {} }))
  assert.match(svg, /role="button" tabindex="0"/)
  assert.match(svg, /data-transient="edge-input"/)
  assert.equal(countEdges(svg), countEdges(draw(rows)))
})

test('GSEA links leading edges only within direction, ignoring full-set members', () => {
  const rows = ['positive', 'negative', 'positive', 'negative'].map((direction, i) =>
    sample(String(i), i === 3 ? ['Other'] : ['A'], {
      direction,
      es: direction === 'positive' ? 0.4 : -0.3,
      members: ['A', 'Other'],
    }),
  )
  const svg = draw(rows, 1, 'gsea')
  assert.equal(countEdges(svg), 1)
  assert.match(svg, /data-edge="01-03" data-score="1"/)
  assert.match(svg, /同向核心基因/)
})

test('isolates, long names, selection beyond the cap and escaped labels remain usable', () => {
  const rows = Array.from({ length: 28 }, (_, i) =>
    sample(String(i), ['gene' + i], { name: '<X&Y> 基因集'.repeat(40) }),
  )
  assert.match(draw(rows.slice(0, 1)), /至少需要两个条目/)
  assert.equal(extract(draw([])).length, 0)
  const svg = draw(rows, 0.3, 'ora', rows[27])
  assert.equal(countEdges(svg), 0)
  assert.equal(extract(svg).length, 20)
  assert.equal(extract(svg).at(-1).id, '27')
  assert.equal((svg.match(/data-index=/g) || []).length, 20)
  assert.match(svg, /&lt;X&amp;Y&gt;/)
  assert.doesNotMatch(svg, /<X&Y>|NaN|Infinity/)
})

test('deterministic placement separates nodes in dense, sparse and disconnected graphs', () => {
  for (const n of [2, 5, 7, 10, 13, 16, 20]) {
    for (const group of [1, 2, 3, 5, n]) {
      const rows = Array.from({ length: n }, (_, i) => sample(String(i), ['set' + Math.floor(i / group)]))
      const svg = draw(rows)
      if (n === 20 && group === 20) {
        assert.equal(svg, draw(rows))
        assert.equal(countEdges(svg), 190)
      }
      const points = extract(svg)
      assert.equal(points.length, n)
      for (const [i, a] of points.entries()) {
        assert.ok(a.x > 40 && a.x < 450 && a.y > 80)
        for (const b of points.slice(i + 1)) {
          assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > 59, 'overlap: ' + JSON.stringify({ n, group, a, b }))
        }
      }
    }
  }
})
