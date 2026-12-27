import { parentPort, workerData } from 'node:worker_threads'
import { readFile } from 'node:fs/promises'
import { analyze, summarize } from './core.js'
import { workbook } from './report.js'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Plot } from './figures.jsx'
import { Network } from './network.jsx'

const { job, topK, save, plot, metric, networkThreshold = 0.7 } = workerData
try {
  const result = await analyze(job, (id) =>
    readFile(
      new URL(id === 'identities' ? '../ids/identities.tsv.gz' : '../data/' + id + '.json.gz', import.meta.url),
    ),
  )
  const summary = summarize(result, topK)
  const bytes = save ? workbook(result) : undefined
  let svg
  if (plot) {
    const rows = result.rows.filter((r) => r.hits).slice(0, topK ?? 10)
    if (rows.length) {
      const markup = renderToStaticMarkup(
        React.createElement(plot === 'network' ? Network : Plot, {
          rows,
          metric,
          threshold: networkThreshold,
          kind: plot,
          selected: plot === 'trace' || plot === 'network' ? rows[0] : null,
          meta: result.meta,
          ranked: result.ranked,
        }),
      )
      svg = new TextEncoder().encode(markup)
    } else summary.meta.warnings.push('没有命中项，未生成图形。')
  }
  parentPort.postMessage({ summary, bytes, svg }, bytes ? [bytes.buffer] : [])
} catch (e) {
  parentPort.postMessage({ error: e.message })
}
