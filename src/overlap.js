// Descriptive similarity only. The original test family and p-values are never changed.
export function similarity(a, b) {
  if (!a.size || !b.length) return 0
  let common = 0
  for (const id of b) if (a.has(id)) common++
  return common / (a.size + b.length - common)
}
export function distinctTop(rows, n, reduce = false) {
  const retained = [],
    seen = []
  let skipped = 0
  for (const r of rows) {
    if (!r.hits) continue
    if (reduce && seen.some((x) => x.direction === r.direction && similarity(x.ids, r.genes) >= 0.7)) {
      skipped++
      continue
    }
    retained.push(r)
    if (reduce) seen.push({ ids: new Set(r.genes), direction: r.direction })
    if (retained.length >= n) break
  }
  return { retained, skipped }
}
export function neighbors(rows, row) {
  if (!row || !row.hits) return []
  const ids = new Set(row.genes)
  const match = []
  for (const item of rows) {
    if (!item.hits || item.id === row.id || item.direction !== row.direction) continue
    const score = similarity(ids, item.genes)
    if (score > 0) match.push({ item, score })
  }
  return match.sort((a, b) => b.score - a.score || a.item.p - b.item.p).slice(0, 4)
}
