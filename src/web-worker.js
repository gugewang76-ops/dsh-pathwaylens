import { analyze } from './core.js'
import { workbook, csvText } from './report.js'
self.onmessage = async ({ data }) => {
  try {
    if (data.export) {
      const out = data.export === 'xlsx' ? workbook(data.result) : csvText(data.result, data.rows)
      self.postMessage({ out })
    } else {
      const result = await analyze(data.job, (id) => {
        const s = atob(data.packed[id]),
          b = new Uint8Array(s.length)
        for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i)
        return b
      })
      self.postMessage({ result })
    }
  } catch (e) {
    self.postMessage({ error: e.message || String(e) })
  }
}
