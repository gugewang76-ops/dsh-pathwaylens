// PathwayLens · deterministic, dependency-free statistics for browser and Node.
// Symbols are compared exactly. Mapping, aliases and species belong upstream.
const MAX_GENES = 500000
const MAX_TERMS = 100000
const MAX_MEMBERSHIPS = 12000000
const TOL = 1e-12

function integer(x, lo, hi, label) {
  if (!Number.isInteger(x) || x < lo || x > hi)
    throw new RangeError(label + '须为 ' + lo + ' 至 ' + hi + ' 的整数。')
}

function checkSymbols(xs) {
  if (!Array.isArray(xs) || xs.length > MAX_GENES || xs.some((g) => typeof g !== 'string' || !g.trim()))
    throw new TypeError('请输入有效的基因标识符列表，单个列表最多 50 万项。')
}

function checkLibrary(terms, minSize, maxSize) {
  integer(minSize, 1, MAX_GENES, '最小集合大小')
  integer(maxSize, minSize, MAX_GENES, '最大集合大小')
  if (!Array.isArray(terms) || !terms.length || terms.length > MAX_TERMS)
    throw new RangeError('请选择有效基因集，单次最多 10 万个条目。')
  let count = 0
  const seen = new Set()
  for (const t of terms) {
    if (!t || typeof t.id !== 'string' || !t.id.trim() || seen.has(t.id))
      throw new TypeError('基因集 ID 不能为空或重复。')
    seen.add(t.id)
    checkSymbols(t.genes)
    count += t.genes.length
    if (count > MAX_MEMBERSHIPS) throw new RangeError('基因集成员总数超过 1200 万，请分库运行。')
  }
}

function compare(a, b) {
  return a < b ? -1 : a > b ? 1 : 0
}

// Relative masses around the mode avoid subtracting large log-factorials.
// For an extremely remote right tail, re-anchor at k in log space.
function hypergeomTail(N, K, n, k) {
  integer(N, 1, MAX_GENES, '背景大小')
  integer(K, 0, N, '集合大小')
  integer(n, 0, N, '查询大小')
  integer(k, 0, N, '命中数')
  const low = Math.max(0, n + K - N)
  const high = Math.min(n, K)
  if (k <= low) return { p: 1, logP: 0 }
  if (k > high) return { p: 0, logP: -Infinity }
  const mode = Math.floor(((K + 1) * (n + 1)) / (N + 2))
  let total = 1,
    upper = k <= mode ? 1 : 0,
    term = 1
  for (let x = mode; x > low; x--) {
    term *= (x * (N - K - n + x)) / ((K - x + 1) * (n - x + 1))
    total += term
    if (x - 1 >= k) upper += term
  }
  term = 1
  for (let x = mode; x < high; x++) {
    term *= ((K - x) * (n - x)) / ((x + 1) * (N - K - n + x + 1))
    total += term
    if (x + 1 >= k) upper += term
  }
  if (upper > 1e-280) {
    const p = Math.min(1, upper / total)
    return { p, logP: Math.log(p) }
  }
  let logMass = 0,
    correction = 0
  for (let x = mode; x < k; x++) {
    const d = Math.log(((K - x) * (n - x)) / ((x + 1) * (N - K - n + x + 1))) - correction
    const next = logMass + d
    correction = next - logMass - d
    logMass = next
  }
  term = upper = 1
  for (let x = k; x < high; x++) {
    term *= ((K - x) * (n - x)) / ((x + 1) * (N - K - n + x + 1))
    upper += term
  }
  const logP = logMass + Math.log(upper / total)
  return { p: Math.exp(logP) || Number.MIN_VALUE, logP }
}

export function hypergeomLogP(N, K, n, k) {
  return hypergeomTail(N, K, n, k).logP
}

// BH over the complete eligible family, before any top-N or display filter.
function finish(rows, meta, totalTerms) {
  rows.sort((a, b) => a.p - b.p || b.negLog10P - a.negLog10P || compare(a.id, b.id))
  let q = 1,
    logQ = 0
  for (let i = rows.length - 1; i >= 0; --i) {
    const row = rows[i]
    const factor = rows.length / (i + 1)
    // Preserve p exactly when factor = 1, including threshold ties. Work in
    // log space only for extremely small values where p may be subnormal.
    if (row.p >= 1e-280) {
      q = Math.min(q, row.p * factor)
      logQ = -Math.log10(q) || 0
    } else {
      logQ = Math.max(logQ, row.negLog10P - Math.log10(factor))
      q = Math.min(q, Math.max(row.p, 10 ** -logQ))
    }
    row.negLog10Q = logQ
    row.q = q
  }
  meta.tested = rows.length
  meta.filtered = totalTerms - rows.length
  if (!rows.length) meta.warnings.push('没有集合满足检验条件，请检查基因标识符、背景和集合大小。')
  if (rows.some((row) => row.p === Number.MIN_VALUE))
    meta.warnings.push('极小概率按浮点下限显示，精确数量级请查看 negLog10P 和 negLog10Q。')
  return { rows, meta }
}

export function ora({ genes, background, terms, minSize = 5, maxSize = 500 }) {
  checkLibrary(terms, minSize, maxSize)
  checkSymbols(genes)
  const custom = background != null
  if (custom) checkSymbols(background)
  const universe = new Set(custom ? background : [])
  if (!custom) {
    for (const t of terms) {
      for (const g of t.genes) universe.add(g)
      if (universe.size > MAX_GENES) throw new RangeError('背景超过 50 万个基因，请缩小范围。')
    }
  }
  const N = universe.size
  if (!N) throw new RangeError('背景为空，请提供全部可测基因，或改用基因库并集。')
  const query = new Set(genes)
  const excluded = []
  for (const g of query) {
    if (!universe.has(g)) {
      excluded.push(g)
      query.delete(g)
    }
  }
  const n = query.size
  if (!n) throw new RangeError('查询与背景没有交集，请核实物种、标识符和背景。')
  const warnings = []
  if (excluded.length) warnings.push(excluded.length + ' 个查询基因不在背景内，未纳入检验。')
  if (n === N) warnings.push('查询覆盖整个背景，无法区分富集。请核对背景是否为全部可测基因。')
  const rows = []
  for (const t of terms) {
    const members = new Set()
    for (const g of t.genes) if (universe.has(g)) members.add(g)
    const size = members.size
    if (size < minSize || size > maxSize) continue
    const overlap = []
    for (const g of members) if (query.has(g)) overlap.push(g)
    const hits = overlap.length
    const { p, logP } = hypergeomTail(N, size, n, hits)
    rows.push({
      id: t.id,
      name: t.name,
      size,
      hits,
      genes: overlap,
      expected: (n * size) / N,
      fold: (hits * N) / (n * size),
      geneRatio: hits / n,
      bgRatio: size / N,
      p,
      negLog10P: -logP / Math.LN10 || 0,
    })
  }
  if (rows.length && rows.every((row) => !row.hits)) warnings.push('符合大小条件的集合均无命中。')
  return finish(
    rows,
    {
      N,
      n,
      customBackground: custom,
      excluded,
      warnings,
      minSize,
      maxSize,
    },
    terms.length,
  )
}

function ranking(ranked, weight) {
  if (!Number.isFinite(weight) || weight < 0 || weight > 2) throw new RangeError('GSEA 权重指数须在 0 至 2 之间。')
  if (!Array.isArray(ranked) || ranked.length < 2 || ranked.length > MAX_GENES)
    throw new RangeError('请提供 2 至 50 万个基因的完整排序分数。')
  for (const entry of ranked) {
    if (!Array.isArray(entry) || typeof entry[0] !== 'string' || !entry[0].trim() || !Number.isFinite(entry[1]))
      throw new TypeError('排序表的每一行都需要基因名和有限数值。')
  }
  const order = ranked.slice().sort((a, b) => b[1] - a[1] || compare(a[0], b[0]))
  const N = order.length
  if (order[0][1] === order[N - 1][1]) throw new RangeError('全部分数相同，无法排序。')
  const index = new Map()
  const weights = new Float64Array(N)
  const max = Math.max(Math.abs(order[0][1]), Math.abs(order[N - 1][1]))
  let tied = 0
  for (let i = 0; i < N; i++) {
    const [gene, score] = order[i]
    if (index.has(gene)) throw new TypeError('排序表中存在重复基因，请先合并重复项。')
    index.set(gene, i)
    if (i && order[i - 1][1] === score) tied++
    weights[i] = weight === 0 ? 1 : (Math.abs(score) / max) ** weight
    if (score && weights[i] < 1e-300) throw new RangeError('分数幅度跨度过大，请转换分数或减小权重指数。')
  }
  return { order, index, weights, N, tied }
}

function locate(genes, index) {
  const positions = new Set()
  for (const gene of genes) {
    const pos = index.get(gene)
    if (pos !== undefined) positions.add(pos)
  }
  return [...positions].sort((a, b) => a - b)
}

// The walk is monotone between hits. Its extrema occur immediately before
// or after a hit. This scans only K positions and draws an exact polyline.
function walk(pos, K, weights, total, trace) {
  const missed = weights.length - K
  let sum = 0,
    lo = 0,
    hi = 0,
    valley = 0,
    peak = 0
  const uniform = total === 0
  if (uniform) total = K
  for (let i = 0; i < K; i++) {
    const r = pos[i]
    const penalty = (r - i) / missed
    const before = sum / total - penalty
    sum += uniform ? 1 : weights[r]
    const after = sum / total - penalty
    if (before < lo - TOL) {
      lo = before
      valley = r
    }
    if (after > hi + TOL) {
      hi = after
      peak = r + 1
    }
    if (trace?.points) {
      const points = trace.points
      if (points[points.length - 1][0] < r) points.push([r, before])
      points.push([r + 1, after])
    }
  }
  const positive = hi + lo >= -TOL
  if (trace) trace.peak = positive ? peak : valley
  return positive ? hi : lo
}

function observed(rank, pos, plot) {
  const { order, weights, N } = rank
  let total = 0
  for (const p of pos) total += weights[p]
  const trace = { uniformFallback: total === 0 }
  if (plot) {
    trace.positions = pos.map((i) => i + 1)
    trace.points = [[0, 0]]
  }
  const es = walk(pos, pos.length, weights, total, trace)
  if (plot && pos[pos.length - 1] < N - 1) trace.points.push([N, 0])
  trace.es = es
  trace.genes = pos.filter((i) => (es > 0 ? i < trace.peak : i >= trace.peak)).map((i) => order[i][0])
  return trace
}

// Pass ALL term members, not just the leading edge. Ranks are one-based.
export function runningES(ranked, genes, weight = 1) {
  const rank = ranking(ranked, weight)
  checkSymbols(genes)
  const pos = locate(genes, rank.index)
  if (pos.length === 0 || pos.length === rank.N)
    throw new RangeError('绘制运行富集分数需至少一个命中和一个非命中。')
  return observed(rank, pos, true)
}

// xoshiro128** 1.1, D. Blackman & S. Vigna, public domain. Fresh, warmed
// state per permutation keeps each prefix independent of requested set sizes.
function generator(a, b = 0, c = 0x9e3779b9, d = 0x85ebca6b) {
  function next() {
    const x = Math.imul(b, 5)
    const out = Math.imul((x << 7) | (x >>> 25), 9) >>> 0
    const t = b << 9
    c ^= a
    d ^= b
    b ^= c
    a ^= d
    c ^= t
    d = (d << 11) | (d >>> 21)
    return out
  }
  for (let i = 0; i < 32; i++) next()
  return next
}

// Unbiased partial Fisher-Yates. A prefix of length K is a uniform K-subset.
// A two-level bitset enumerates its indices in rank order without re-sorting.
function simulate(groups, rank, permutations, seed) {
  const { N, weights } = rank
  const sizes = [...groups.keys()].sort((a, b) => a - b)
  if (!sizes.length) return
  const maxK = sizes[sizes.length - 1]
  const work = sizes.reduce((acc, k) => acc + k + Math.ceil(N / 1024), 0)
  if (work * permutations > 350000000 || sizes.length * permutations > 4500000)
    throw new RangeError('置换工作量过大，请降低最大集合大小或置换次数，或选择较小的基因库。')
  for (const group of groups.values()) group.nullES = new Float64Array(permutations)
  const pool = Uint32Array.from({ length: N }, (_, i) => i)
  const swaps = new Uint32Array(maxK)
  const pos = new Uint32Array(maxK)
  const bits = new Uint32Array(Math.ceil(N / 32))
  const words = new Uint32Array(Math.ceil(bits.length / 32))
  const seeds = generator(seed)
  for (let replicate = 0; replicate < permutations; replicate++) {
    const random = generator(seeds(), seeds(), seeds(), seeds())
    let size = 0
    for (const K of sizes) {
      for (; size < K; size++) {
        const range = N - size
        const limit = 4294967296 - (4294967296 % range)
        let x = random()
        while (x >= limit) x = random()
        const j = size + (x % range)
        const chosen = pool[j]
        swaps[size] = j
        pool[j] = pool[size]
        pool[size] = chosen
        const word = chosen >>> 5
        bits[word] |= 1 << (chosen & 31)
        words[word >>> 5] |= 1 << (word & 31)
      }
      let p = 0,
        total = 0
      for (let i = 0; i < words.length; i++) {
        for (let occupied = words[i]; occupied; occupied &= occupied - 1) {
          const word = (i << 5) + 31 - Math.clz32(occupied & -occupied)
          for (let b = bits[word]; b; b &= b - 1) {
            const index = (word << 5) + 31 - Math.clz32(b & -b)
            pos[p++] = index
            total += weights[index]
          }
        }
      }
      groups.get(K).nullES[replicate] = walk(pos, K, weights, total)
    }
    for (let i = maxK - 1; i >= 0; i--) {
      const j = swaps[i],
        chosen = pool[i]
      pool[i] = pool[j]
      pool[j] = chosen
      bits[chosen >>> 5] = 0
    }
    words.fill(0)
  }
}

function lowerBound(xs, value) {
  let left = 0,
    right = xs.length
  while (left < right) {
    const mid = (left + right) >>> 1
    if (xs[mid] < value) left = mid + 1
    else right = mid
  }
  return left
}

function evaluateGroup({ rows, nullES }) {
  nullES.sort()
  const split = lowerBound(nullES, 0)
  let positive = 0,
    negative = 0
  for (const v of nullES) {
    if (v > 0) positive += v
    else negative -= v
  }
  for (const row of rows) {
    const up = row.es > 0
    row.direction = up ? 'positive' : 'negative'
    row.sameSign = up ? nullES.length - split : split
    row.extreme = up ? nullES.length - lowerBound(nullES, row.es - TOL) : lowerBound(nullES, row.es + TOL)
    row.nes = row.sameSign ? (row.es * row.sameSign) / (up ? positive : negative) : null
    row.p = (row.extreme + 1) / (row.sameSign + 1)
    row.negLog10P = -Math.log10(row.p) || 0
  }
}

export function gsea({ ranked, terms, minSize = 5, maxSize = 500, permutations = 1000, seed = 42, weight = 1 }) {
  checkLibrary(terms, minSize, maxSize)
  integer(permutations, 100, 10000, '置换次数')
  integer(seed, 0, 4294967295, '随机种子')
  const rank = ranking(ranked, weight)
  const { N, tied } = rank
  const warnings = []
  if (tied) warnings.push(tied + ' 行与其他行同分，已按基因标识符升序打破并列，名次可能影响结果。')
  const groups = new Map()
  const rows = []
  for (const t of terms) {
    const pos = locate(t.genes, rank.index)
    const size = pos.length
    if (size < minSize || size > maxSize || size === N) continue
    const obs = observed(rank, pos, false)
    const row = { id: t.id, name: t.name, size, hits: obs.genes.length, ...obs }
    rows.push(row)
    if (!groups.has(size)) groups.set(size, { rows: [] })
    groups.get(size).rows.push(row)
  }
  simulate(groups, rank, permutations, seed)
  for (const group of groups.values()) evaluateGroup(group)
  if (rows.some((r) => r.uniformFallback))
    warnings.push('部分集合的命中权重全为零，已按等权计算，并标记 uniformFallback。')
  if (rows.some((r) => !r.sameSign))
    warnings.push('部分集合没有同号置换分数，无法估计 NES，已留空并将 P 值设为 1。')
  if (rows.some((r) => r.sameSign > 0 && r.sameSign < 20))
    warnings.push('部分集合的同号置换少于 20 次，NES 和 P 值不稳定。')
  if (rows.some((r) => r.sameSign > 0 && !r.extreme))
    warnings.push('部分 P 值达到当前置换分辨率下限，增加置换次数有助于区分极小概率。')
  return finish(
    rows,
    {
      N,
      n: N,
      tied,
      warnings,
      minSize,
      maxSize,
      permutations,
      seed,
      weight,
    },
    terms.length,
  )
}
