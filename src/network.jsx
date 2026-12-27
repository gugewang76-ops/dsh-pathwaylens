import React, { useMemo, useState } from 'react'

const ink = '#132e54',
  quiet = '#506b8f',
  blue = '#2764e6',
  cyan = '#0ea5cd',
  ice = '#eaf4ff',
  amber = '#bf572a'
const W = 900,
  X = 12,
  Y = 51,
  GW = 466,
  IX = 495
const fmt = (v) =>
  v == null
    ? '—'
    : v === 0
      ? '0'
      : Math.abs(v) < 0.001 || Math.abs(v) >= 1000
        ? v.toExponential(2)
        : Number(v.toPrecision(3)).toString()
const num = (i) => String(i + 1).padStart(2, '0')
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x))
const direction = (r) => r.direction ?? (r.es == null ? '' : r.es < 0 ? 'negative' : 'positive')

// Width estimates in em keep long Unicode names inside the exported index as well as the live view.
function lines(value, width, limit) {
  const out = ['']
  let remaining = width
  const text = Array.from(String(value))
  const units = (ch) => {
    const size = /[^\x00-\xff]/u.test(ch)
      ? 1.05
      : /[il.!:|,' ]/.test(ch)
        ? 0.32
        : /[WMwm%]/.test(ch)
          ? 0.96
          : /[a-z]/.test(ch)
            ? 0.55
            : 0.68
    return size
  }
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    const size = units(ch)
    if (limit > 1 && out.length === 1 && i && text[i - 1] === ' ' && ch !== ' ') {
      let word = 0
      for (let p = i; p < text.length && text[p] !== ' ' && word <= width; p++) word += units(text[p])
      if (word > remaining && word <= width) remaining = 0
    }
    if (size > remaining) {
      if (out.length === limit) {
        out[out.length - 1] = Array.from(out.at(-1)).slice(0, -2).join('').trimEnd() + '…'
        break
      }
      remaining = width
      out.push('')
    }
    if (!out.at(-1) && !ch.trim()) continue
    out[out.length - 1] += ch
    remaining -= size
  }
  return out
}

function grid(nodes, top, height, left = X, width = GW) {
  if (!nodes.length) return
  const columns = Math.min(
    7,
    nodes.length,
    Math.max(1, Math.floor((width - 8) / 62)),
    Math.ceil(Math.sqrt((nodes.length * width) / height)),
  )
  const rows = Math.ceil(nodes.length / columns)
  nodes.forEach((a, i) => {
    const row = Math.floor(i / columns),
      n = Math.min(columns, nodes.length - row * columns)
    a.x = left + width / 2 + (((i % columns) - (n - 1) / 2) * (width - 12)) / columns
    a.y = top + ((row + 0.5) * height) / rows
  })
}

// A deterministic spring layout. Neither a threshold nor node movement changes any test statistic.
function layout(nodes, edges, top, height, left = X, width = GW) {
  // Give disconnected components their own proportional regions, including separate GSEA directions.
  const groups = [],
    pending = new Set(nodes)
  for (const start of pending) {
    const batch = new Set([start])
    for (const a of batch) {
      pending.delete(a)
      for (const link of a.links) batch.add(other(link, a))
    }
    groups.push([...batch])
  }
  if (groups.length > 1) {
    const parts = [[], []]
    for (const part of groups.sort((a, b) => b.length - a.length))
      parts[parts[0].length <= parts[1].length ? 0 : 1].push(...part)
    const alongX = width > height
    const side = alongX ? width : height
    const cut = clamp((side * parts[0].length) / nodes.length, 78, side - 78)
    for (const [i, part] of parts.entries()) {
      const inner = edges.filter((e) => part.includes(e.a))
      const start = i ? cut : 0,
        extent = i ? side - cut : cut
      if (alongX) layout(part, inner, top, height, left + start, extent)
      else layout(part, inner, top + start, extent, left, width)
    }
    return
  }
  const n = nodes.length
  const cx = left + width / 2,
    cy = top + height / 2
  const rx = width / 2 - 37,
    ry = height / 2 - 37
  const scale = Math.sqrt(((width - 40) * (height - 40)) / n)
  if (n === 2) {
    const alongX = width > height
    for (const [i, a] of nodes.entries()) {
      const side = i ? 1 : -1
      a.x = cx + side * (alongX ? Math.min(rx, width * 0.24) : rx * 0.13)
      a.y = cy + side * (alongX ? ry * 0.13 : Math.min(ry, height * 0.24))
    }
    return
  }
  nodes.forEach((node, i) => {
    const angle = (2 * Math.PI * i) / n + 0.22
    node.x = cx + rx * 0.82 * Math.cos(angle)
    node.y = cy + ry * 0.82 * Math.sin(angle)
  })
  function push(a, b, amount) {
    const x = a.x - b.x,
      y = a.y - b.y,
      d = Math.hypot(x, y) || 0.01
    const dx = (amount * x) / d,
      dy = (amount * y) / d
    a.dx += dx
    a.dy += dy
    b.dx -= dx
    b.dy -= dy
  }
  for (let step = 0; step < 190; step++) {
    const cool = 1 - step / 190
    for (const a of nodes) {
      a.dx = (cx - a.x) * 0.035
      a.dy = (cy - a.y) * 0.035
    }
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) {
        const a = nodes[i],
          b = nodes[j],
          d = Math.hypot(a.x - b.x, a.y - b.y)
        push(a, b, (0.11 * scale ** 2) / Math.max(6, d))
      }
    for (const { a, b, score } of edges) {
      const d = Math.hypot(a.x - b.x, a.y - b.y)
      const optimum = 56 + (0.88 - 0.56 * score) * scale
      push(a, b, (optimum - d) * (0.13 + 0.22 * score))
    }
    for (const a of nodes) {
      const k = Math.min(0.62, (cool * 10 + 0.2) / (Math.hypot(a.dx, a.dy) || 1))
      a.x = clamp(a.x + a.dx * k, cx - rx, cx + rx)
      a.y = clamp(a.y + a.dy * k, cy - ry, cy + ry)
    }
  }
  // Spread the settled drawing into the available space and resolve any remaining overlaps.
  for (const [axis, c, r] of [
    ['x', cx, rx],
    ['y', cy, ry],
  ]) {
    const lo = Math.min(...nodes.map((a) => a[axis])),
      hi = Math.max(...nodes.map((a) => a[axis]))
    const factor = Math.min((2 * r) / Math.max(1, hi - lo), n <= 3 ? 1.25 : 2.7)
    for (const a of nodes) a[axis] = c + (a[axis] - (lo + hi) / 2) * factor * 0.93
  }
  for (let step = 0; step < 70; step++) {
    let clear = true
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) {
        const a = nodes[i],
          b = nodes[j],
          dx = a.x - b.x,
          dy = a.y - b.y
        const d = Math.hypot(dx, dy),
          gap = a.r + b.r + 16 - d
        if (gap <= 0.1) continue
        clear = false
        for (const [p, s] of [
          [a, 1],
          [b, -1],
        ]) {
          p.x = clamp(p.x + s * gap * 0.51 * (d ? dx / d : 1), cx - rx, cx + rx)
          p.y = clamp(p.y + s * gap * 0.51 * (d ? dy / d : 0), cy - ry, cy + ry)
        }
      }
    if (clear) return
  }
  grid(nodes, top, height, left, width)
}

// Prefer straight links and penalize routes that would pass through intervening nodes.
function pathFor({ a, b }, nodes, bottom) {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    length = Math.hypot(dx, dy)
  let best = Infinity,
    path = ''
  for (const bend of [0, 44, -44, 82, -82, 128, -128]) {
    const x = (a.x + b.x) / 2 - (bend * dy) / length,
      y = (a.y + b.y) / 2 + (bend * dx) / length
    if (x < X + 5 || x > X + GW - 5 || y < Y + 5 || y > bottom - 5) continue
    let cost = Math.abs(bend) * 0.02
    for (const p of nodes) {
      if (p === a || p === b) continue
      let near = Infinity
      for (let k = 1; k < 28; k++) {
        const t = k / 28,
          u = 1 - t
        const ex = u * u * a.x + 2 * u * t * x + t * t * b.x - p.x
        const ey = u * u * a.y + 2 * u * t * y + t * t * b.y - p.y
        near = Math.min(near, ex * ex + ey * ey)
      }
      cost += Math.max(0, p.r + 7 - Math.sqrt(near))
    }
    if (cost < best) {
      best = cost
      path = 'M' + a.x + ' ' + a.y + ' Q' + x.toFixed(2) + ' ' + y.toFixed(2) + ' ' + b.x + ' ' + b.y
    }
    if (cost === 0) break
  }
  return path
}

function graph(rows, threshold, height) {
  const nodes = rows.map((row, i) => ({ i, row, genes: new Set(row.genes), links: [] }))
  const max = Math.max(1, ...nodes.map((a) => a.genes.size))
  const edges = []
  for (const a of nodes) {
    a.r = 13 + 11 * Math.sqrt(a.genes.size / max)
    for (const b of nodes.slice(a.i + 1)) {
      if (direction(a.row) !== direction(b.row)) continue
      let shared = 0
      for (const gene of a.genes) if (b.genes.has(gene)) shared++
      const union = a.genes.size + b.genes.size - shared
      if (!shared || shared / union < threshold) continue
      const link = { a, b, shared, union, score: shared / union, id: num(a.i) + '-' + num(b.i) }
      edges.push(link)
      a.links.push(link)
      b.links.push(link)
    }
  }
  const linked = nodes.filter((a) => a.links.length),
    solo = nodes.filter((a) => !a.links.length)
  const isolatedBand = solo.length && linked.length ? 32 + Math.ceil(solo.length / 7) * 65 : 0
  const boundary = Y + height - isolatedBand
  if (linked.length) layout(linked, edges, Y, height - isolatedBand)
  grid(solo, isolatedBand ? boundary + 28 : Y + 18, isolatedBand ? isolatedBand - 28 : height - 62)
  for (const a of nodes) {
    a.links.sort((u, v) => v.score - u.score)
    a.x = +a.x.toFixed(2)
    a.y = +a.y.toFixed(2)
  }
  for (const edge of edges) edge.path = pathFor(edge, linked, boundary)
  return { nodes, edges, solo, boundary }
}

const other = (e, a) => (e.a === a ? e.b : e.a)
const linkedTo = (e, p) => e.a === p || e.b === p
const color = (a, ranked, alpha) =>
  ranked ? (direction(a.row) === 'negative' ? amber : blue) : a.row.q <= alpha ? blue : '#537697'
const edgeLabel = (e) => '共享 ' + e.shared + ' / 并集 ' + e.union + ' · Jaccard ' + fmt(e.score)
const name = (a) => num(a.i) + '  ' + a.row.name
const metric = (a, ranked) =>
  (ranked ? '核心 ' : '命中 ') +
  a.genes.size +
  '  ·  ' +
  (ranked ? 'NES ' + fmt(a.row.nes) : '富集倍数 ' + fmt(a.row.fold)) +
  '  ·  BH ' +
  fmt(a.row.q)

function Detail({ y, a, edge, ranked }) {
  if (!a && !edge) return null
  const top = edge
    ? num(edge.a.i) + ' ↔ ' + num(edge.b.i) + '   ' + edge.a.row.name + '  /  ' + edge.b.row.name
    : name(a)
  const shared = []
  if (edge)
    for (const g of edge.a.genes) {
      if (edge.b.genes.has(g)) shared.push(g)
      if (shared.length === 7) break
    }
  const subtitle = edge
    ? edgeLabel(edge) + '  ·  ' + shared.join('、') + (edge.shared > shared.length ? '…' : '')
    : metric(a, ranked) +
      '  ·  ' +
      (a.links.length
        ? a.links.length + ' 个邻居，最相似 ' + num(other(a.links[0], a).i) + '   Jaccard ' + fmt(a.links[0].score)
        : '当前阈值下无邻居')
  return (
    <g pointerEvents="none">
      <rect x="12" y={y} width="876" height="60" rx="10" fill={ice} />
      <rect x="12" y={y + 13} width="3.5" height="34" rx="2" fill={blue} />
      <text x="28" y={y + 23} fontWeight="650" fontSize="14">
        {lines(top, 56, 1)[0]}
      </text>
      <text x="28" y={y + 45} fontSize="12.5" fill="#345679">
        {lines(subtitle, 63, 1)[0]}
      </text>
    </g>
  )
}

export function Network({ rows, selected, onPick, meta, threshold = 0.3 }) {
  const ranked = meta.mode === 'gsea',
    alpha = meta.alpha ?? 0.05
  const [hover, setHover] = useState(null)
  const visible = useMemo(() => {
    const list = rows.slice(0, 20)
    if (rows.length > 20 && selected && !list.some((r) => r.id === selected.id)) {
      const match = rows.find((r) => r.id === selected.id)
      if (match) list[19] = match
    }
    return list
  }, [rows, selected?.id])
  const step = visible.length <= 12 ? 39 : 29
  const height = Math.max(305, step * visible.length + 37)
  const detailY = Y + height + 12,
    H = detailY + 119
  const { nodes, edges, solo, boundary } = useMemo(
    () => graph(visible, threshold, height),
    [visible, threshold, height],
  )
  const chosen = nodes.find((a) => a.row.id === selected?.id)
  const active = nodes.find((a) => a === hover),
    linked = edges.find((e) => e === hover)
  const tint = (a) => color(a, ranked, alpha)
  const family = ranked ? '同向核心基因' : '命中基因'
  const edgeTint = (e) => (ranked && direction(e.a.row) === 'negative' ? '#df8655' : cyan)
  const highlight = active || linked
  const footer = [
    meta.example ? '合成示例' : '',
    { human: '人', mouse: '小鼠', custom: '自定义' }[meta.species],
    meta.library?.name,
    meta.library?.version,
    ranked ? '预排序 GSEA' : meta.mode === 'de' ? '差异表 ORA' : 'ORA',
    meta.n != null ? 'n = ' + meta.n : '',
    meta.tested != null ? 'BH / ' + meta.tested : '',
    meta.library?.doi ? 'DOI ' + meta.library.doi : '',
  ]
    .filter(Boolean)
    .join(' · ')
  const clear = () => setHover(null)
  function events(a, index = false) {
    if (!onPick) return {}
    return {
      onMouseEnter: () => setHover(a),
      onMouseLeave: clear,
      onFocus: () => setHover(a),
      onBlur: clear,
      onClick: () => onPick(a.row),
      role: 'button',
      tabIndex: index ? -1 : 0,
      cursor: 'pointer',
      'aria-label': name(a) + ' · ' + metric(a, ranked) + ' · ' + a.links.length + ' 个邻居',
      'aria-pressed': chosen === a,
      onKeyDown: (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onPick(a.row)
        }
        if (e.key === 'Escape') clear()
        const i = {
          ArrowRight: a.i + 1,
          ArrowDown: a.i + 1,
          ArrowLeft: a.i - 1,
          ArrowUp: a.i - 1,
          Home: 0,
          End: nodes.length - 1,
        }[e.key]
        if (Number.isInteger(i)) {
          e.preventDefault()
          e.currentTarget.ownerSVGElement
            .querySelectorAll('[data-node]')
            [(i + nodes.length) % nodes.length]?.focus()
        }
      },
    }
  }
  return (
    <svg
      className="pl-figure"
      xmlns="http://www.w3.org/2000/svg"
      width={W}
      height={H}
      viewBox={'0 0 ' + W + ' ' + H}
      role="group"
      aria-label="通路相似度网络"
      fontFamily="Segoe UI, Microsoft YaHei, sans-serif"
      fontSize="13"
      fill={ink}
      onMouseLeave={clear}
    >
      <title>{'通路相似度网络 · ' + (meta.library?.name || 'PathwayLens')}</title>
      <desc>{family + '按交集除以并集计算 Jaccard，连线阈值 ' + threshold + '。'}</desc>
      <rect width={W} height={H} fill="white" />
      <text x="14" y="29" fontSize="16" fontWeight="700">
        通路相似度网络
      </text>
      <text x="148" y="29" fill={quiet}>
        {nodes.length} 项 · {edges.length} 条连线
      </text>
      <g fill={quiet} fontSize="12.5">
        <circle cx="335" cy="24" r="7" fill="#d7eaff" stroke="#7dafe8" />
        <circle cx="352" cy="26" r="4.5" fill="#d7eaff" stroke="#7dafe8" />
        <text x="365" y="29">
          {ranked ? '核心数' : '命中数'}
        </text>
        <circle cx="445" cy="24" r="5.5" fill={blue} />
        <text x="457" y="29">
          {ranked ? '正向' : 'BH ≤ ' + alpha}
        </text>
        <circle cx="546" cy="24" r="5.5" fill={ranked ? amber : '#537697'} />
        <text x="558" y="29">
          {ranked ? '负向' : 'BH > ' + alpha}
        </text>
        <line x1="684" x2="705" y1="24" y2="24" stroke={cyan} strokeWidth="3.5" strokeLinecap="round" />
        <text x="715" y="29" fill={ink} fontWeight="600">
          {'Jaccard ≥ ' + threshold}
        </text>
      </g>
      <rect x={X} y={Y} width={GW} height={height} rx="14" fill="#f4f9ff" stroke="#dceafa" />
      {Boolean(edges.length && solo.length) && (
        <g>
          <line x1={X + 16} x2={X + GW - 16} y1={boundary} y2={boundary} stroke="#c7ddf5" strokeDasharray="3 4" />
          <text x={X + 16} y={boundary + 20} fontSize="12" fill={quiet}>
            无连线 · {solo.length} 项
          </text>
        </g>
      )}
      {!edges.length && (
        <text x={X + GW / 2} y={Y + height - 20} textAnchor="middle" fill={quiet}>
          {nodes.length < 2 ? '至少需要两个条目才能比较' : '当前阈值下，没有符合条件的连线'}
        </text>
      )}
      {edges.map((e) => {
        const focused = linkedTo(e, chosen)
        return (
          <g
            key={e.id}
            data-edge={e.id}
            data-score={e.score}
            data-shared={e.shared}
            onMouseEnter={() => setHover(e)}
            onMouseLeave={clear}
            cursor={onPick ? 'help' : undefined}
          >
            <title>{name(e.a) + ' ↔ ' + name(e.b) + '\n' + edgeLabel(e)}</title>
            {onPick && (
              <path
                data-transient="edge-input"
                d={e.path}
                fill="none"
                stroke="transparent"
                strokeWidth="9"
                pointerEvents="stroke"
              />
            )}
            <path
              d={e.path}
              fill="none"
              stroke={edgeTint(e)}
              strokeWidth={0.75 + 3.2 * e.score}
              strokeOpacity={focused ? 0.75 : edges.length > 60 ? 0.16 : 0.39}
              pointerEvents="none"
            />
          </g>
        )
      })}
      {highlight && (
        <g data-transient="true" pointerEvents="none">
          <rect
            x={X + 1}
            y={Y + 1}
            width={GW - 2}
            height={boundary - Y - 2}
            rx="13"
            fill="#f4f9ff"
            opacity=".78"
          />
          {(active ? active.links : [linked]).map((e) => (
            <path
              key={e.id}
              d={e.path}
              stroke={edgeTint(e)}
              strokeWidth={1 + 3.5 * e.score}
              fill="none"
              strokeOpacity=".92"
            />
          ))}
        </g>
      )}
      {nodes.map((a) => (
        <g key={a.row.id} data-node={a.row.id} transform={'translate(' + a.x + ',' + a.y + ')'} {...events(a)}>
          <title>
            {name(a) + ' · ' + a.row.id + '\n' + metric(a, ranked) + ' · ' + a.links.length + ' 个邻居'}
          </title>
          <circle r={a.r + 6} fill="transparent" />
          {a === chosen && <circle r={a.r + 4} fill="white" stroke={tint(a)} strokeWidth="1.8" />}
          <circle r={a.r} fill={tint(a)} stroke="white" strokeWidth="2" />
          <text y="4.7" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#fff" pointerEvents="none">
            {num(a.i)}
          </text>
        </g>
      ))}
      <text x={IX + 8} y={Y + 18} fontWeight="600" fill={quiet}>
        条目索引
      </text>
      <text x={W - 22} y={Y + 18} textAnchor="end" fontSize="12" fontWeight="600" fill={quiet}>
        {ranked ? '核心数' : '命中数'}
      </text>
      <line x1={IX} x2={W - 12} y1={Y + 27} y2={Y + 27} stroke="#d9e6f6" />
      {nodes.map((a) => {
        const label = lines(a.row.name, 22, step === 39 ? 2 : 1)
        const at = Y + 32 + (a.i + 0.5) * step
        return (
          <g
            key={a.row.id}
            data-index={a.row.id}
            transform={'translate(' + IX + ',' + at + ')'}
            {...events(a, true)}
          >
            <title>{name(a) + ' · ' + a.row.id + '\n' + metric(a, ranked)}</title>
            <rect
              width={W - IX - 12}
              y={1 - step / 2}
              height={step - 2}
              rx="7"
              fill={a === chosen ? ice : a.i % 2 ? '#f7faff' : 'white'}
            />
            <text x="10" y="4.5" fontSize="12.5" fill={tint(a)} fontWeight="700">
              {num(a.i)}
            </text>
            <text x="40" fontWeight={a === chosen ? 650 : 450} fontSize="13.5">
              {label.map((line, j) => (
                <tspan key={j} x="40" y={label.length > 1 ? j * 16 - 3 : 4.5}>
                  {line}
                </tspan>
              ))}
            </text>
            <text x={W - IX - 22} y="4.5" fontWeight="600" textAnchor="end" fill={tint(a)}>
              {a.genes.size}
            </text>
          </g>
        )
      })}
      <Detail y={detailY} a={chosen || nodes[0]} ranked={ranked} />
      {highlight && (
        <g data-transient="true" pointerEvents="none">
          {nodes.map((a) => {
            const focus = active === a || (linked && linkedTo(linked, a))
            const shared = active?.links.find((e) => linkedTo(e, a))
            if (!focus && !shared)
              return <circle key={a.i} cx={a.x} cy={a.y} r={a.r + 6} fill="#f4f9ff" opacity=".65" />
            return (
              <g key={a.i}>
                <circle
                  cx={a.x}
                  cy={a.y}
                  r={a.r + 6}
                  fill="none"
                  stroke={focus ? ink : edgeTint(shared)}
                  strokeWidth={focus ? 2 : 1.5}
                />
                <rect
                  x={IX}
                  y={Y + 33 + a.i * step}
                  width={W - IX - 12}
                  height={step - 2}
                  rx="7"
                  fill="none"
                  stroke={focus ? '#679ded' : '#c2e2f9'}
                  strokeWidth="1.5"
                />
              </g>
            )
          })}
          <Detail y={detailY} a={active} edge={linked} ranked={ranked} />
        </g>
      )}
      <text x="14" y={H - 34} fontSize="12.5" fill={quiet}>
        {family}的交集数 ÷ 并集数。线越粗，相似度越高。连线仅表示成员重叠。
      </text>
      <text x="14" y={H - 12} fontSize="11.5" fill={quiet}>
        {footer}
      </text>
      <text x={W - 13} y={H - 12} textAnchor="end" fontSize="11.5" fill={quiet} fontWeight="600">
        PathwayLens
      </text>
    </svg>
  )
}
