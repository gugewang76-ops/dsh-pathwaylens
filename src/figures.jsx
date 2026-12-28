import React, { useMemo, useState } from 'react'
import { runningES } from './stats.js'
import { speciesNames, modes } from './core.js'

export const fmt = (n) =>
  n == null || !Number.isFinite(n)
    ? '—'
    : n === 0
      ? '0'
      : Math.abs(n) < 0.001 || Math.abs(n) >= 1000
        ? n.toExponential(2)
        : Number(n.toPrecision(3)).toString()

// Presentation is self-contained so the same plot works in DSH, exported SVG
// and server-rendered reports. Pointer/keyboard affordances never enter SSR.
const W = 896
const ink = '#132e54',
  muted = '#506b8d',
  blue = '#2764e6',
  deep = '#1547b9'
const cyan = '#0ea5cd',
  ice = '#eaf4ff',
  line = '#d8e6f7',
  warm = '#c35b21'
const tabular = { fontVariantNumeric: 'tabular-nums' }
const bounded = (x, min, max) => Math.max(min, Math.min(x, max))
const signed = (x) => (x > 0 ? '+' + fmt(x) : fmt(x))
const pct = (x) => fmt(x * 100) + '%'
const qfmt = (x) => (x === Number.MIN_VALUE ? '<1e−323' : fmt(x))
const precise = (n) => (n == null ? '—' : n === Number.MIN_VALUE ? '<1e−323' : Number(n.toPrecision(6)).toString())
const ramp = [
  '#83cce9',
  '#64bce9',
  '#49aae7',
  '#3697e5',
  '#2d85e7',
  '#2c74e9',
  '#2764e6',
  '#2054ce',
  '#1446b9',
  '#10379a',
]

// Approximate glyph widths without relying on Canvas or browser measurements.
const unit = (c) =>
  /[^\x00-\xff]/u.test(c)
    ? 1.04
    : /[ilI.,'’!|: ]/.test(c)
      ? 0.31
      : /[MWmw@]/.test(c)
        ? 0.91
        : /[A-Z]/.test(c)
          ? 0.69
          : 0.56
function fit(value, px, size) {
  const chars = [...String(value ?? '')]
  const max = px / size
  let width = 0,
    cut = 0
  for (let i = 0; i < chars.length; i++) {
    width += unit(chars[i])
    if (width <= max - 1.1) cut = i + 1
    if (width > max) return chars.slice(0, cut).join('').trimEnd() + '…'
  }
  return chars.join('')
}
function lines(text, px, size, count = 2) {
  const rest = [...String(text ?? '').trim()]
  const out = []
  while (rest.length && out.length < count - 1) {
    let n = 0,
      width = 0,
      boundary = 0
    while (n < rest.length && width + unit(rest[n]) <= px / size) {
      width += unit(rest[n])
      if (/[\s/,\-\u3000-\uffff]/.test(rest[n])) boundary = n + 1
      n++
    }
    if (n === rest.length) break
    const cut = boundary > n * 0.55 ? boundary : n
    out.push(rest.splice(0, Math.max(1, cut)).join('').trim())
  }
  out.push(fit(rest.join('').trim(), px, size))
  return out
}
function Label({ text, x, active }) {
  const width = x - 42
  const parts = fit(text, width, 13.5) === text ? [text] : lines(text, width, 12.5)
  return (
    <text
      x={x}
      textAnchor="end"
      fontWeight={active ? 650 : 500}
      fill={active ? deep : ink}
      fontSize={parts.length === 1 ? 13.5 : 12.5}
    >
      {parts.map((part, i) => (
        <tspan key={i} x={x} y={parts.length === 1 ? 4.6 : i === 0 ? -2.5 : 11.8}>
          {part}
        </tspan>
      ))}
    </text>
  )
}
function Panel({ width = W, height, meta, title, description, children }) {
  const provenance = [
    meta.example ? '合成示例' : '',
    speciesNames[meta.species],
    meta.library.name + ' ' + meta.library.version,
    modes[meta.mode],
    'n = ' + meta.n,
    'BH 校正 ' + meta.tested + ' 项',
    meta.library.doi ? 'DOI ' + meta.library.doi : '',
  ]
    .filter(Boolean)
    .join('   ·   ')
  return (
    <svg
      className="pl-figure"
      xmlns="http://www.w3.org/2000/svg"
      viewBox={'0 0 ' + width + ' ' + height}
      width={width}
      height={height}
      role="group"
      aria-label={title}
      fontFamily="Segoe UI, Microsoft YaHei, sans-serif"
      fontSize="13"
      fill={ink}
      style={tabular}
    >
      <title>{title + ' · ' + meta.library.name}</title>
      <desc>{description}</desc>
      <rect width={width} height={height} fill="#fff" />
      {children}
      <line
        x1={16}
        x2={width - 16}
        y1={height - (width < W ? 55 : 31)}
        y2={height - (width < W ? 55 : 31)}
        stroke={line}
      />
      {width < W ? (
        <g fill={muted} fontSize="11.5">
          {lines(provenance, width - 34, 11.5, 2).map((s, i) => (
            <text key={i} x={17} y={height - 39 + i * 14}>
              {s}
            </text>
          ))}
        </g>
      ) : (
        <text x={17} y={height - 11} fontSize="11.5" fill={muted}>
          {fit(provenance, width - 154, 11.5)}
        </text>
      )}
      <g transform={'translate(' + (width - 116) + ' ' + (height - 15) + ')'}>
        <path d="M0 3 L6 -4 L12 1" fill="none" stroke={blue} strokeWidth="1.5" />
        <circle cy="3" r="2.4" fill={cyan} />
        <circle cx="6" cy="-4" r="2.6" fill={blue} />
        <circle cx="12" cy="1" r="2.4" fill={deep} />
        <text x="20" y="4" fontSize="12" fill={deep} fontWeight="650">
          PathwayLens
        </text>
      </g>
    </svg>
  )
}

function Tip({ title, details, x, y, height, color = blue, width = 342 }) {
  const heading = lines(title, width - 32, 13.5)
  const h = 19 + heading.length * 17 + details.length * 18
  const left = bounded(x - width / 2, 9, W - width - 9)
  const top = bounded(y > h + 31 ? y - h - 23 : y + 23, 7, height - h - 7)
  return (
    <g
      data-transient="tooltip"
      role="tooltip"
      pointerEvents="none"
      transform={'translate(' + left + ' ' + top + ')'}
    >
      <rect x="-2" y="3" width={width + 4} height={h + 3} rx="10" fill={ink} opacity=".075" />
      <rect width={width} height={h} rx="8" fill="#fff" stroke="#aacaf7" />
      <rect x="1" y="11" width="3" height={h - 22} rx="1.5" fill={color} />
      {heading.map((v, i) => (
        <text key={i} x="14" y={21 + i * 17} fontSize="13.5" fontWeight="650">
          {v}
        </text>
      ))}
      {details.map((v, i) => (
        <text
          key={i}
          x="14"
          y={23 + heading.length * 17 + i * 18}
          fill={i === 0 ? color : muted}
          fontWeight={i === 0 ? 600 : 450}
          fontSize="12.5"
        >
          {fit(v, width - 32, 12.5)}
        </text>
      ))}
    </g>
  )
}
function details(r, m) {
  return [
    r.es == null
      ? '命中 ' + r.hits + '/' + m.n + '  (' + pct(r.geneRatio) + ')    背景 ' + r.size + '/' + m.N
      : 'ES ' + signed(r.es) + '    NES ' + signed(r.nes) + '    核心 ' + r.hits + '/' + r.size,
    r.es == null
      ? '富集倍数 ' + precise(r.fold) + '    期望命中 ' + precise(r.expected)
      : '峰位 ' + r.peak + '    同号置换 ' + r.sameSign + '/' + m.permutations,
    'P ' + precise(r.p) + '    BH q ' + precise(r.q),
    r.id,
  ]
}
function HitRow({
  width = W,
  numberY = 4,
  r,
  index,
  meta,
  y,
  selected,
  onPick,
  h,
  hover,
  setHover,
  columns = 0,
  children,
}) {
  const active = selected?.id === r.id
  const show = () => setHover((old) => (old?.r === r ? old : { r, index, column: columns ? 0 : -1 }))
  const hide = () => setHover(null)
  function key(e) {
    if (e.key === 'Enter' || e.key === ' ') onPick(r)
    else if (e.key === 'Escape') {
      hide()
      return
    } else if (columns && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
      const column = hover?.r === r ? hover.column : -1
      setHover({ r, index, column: bounded(column + (e.key === 'ArrowLeft' ? -1 : 1), 0, columns - 1) })
    } else if (['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
      const group = e.currentTarget.ownerSVGElement.querySelectorAll('.pl-hit')
      const next =
        e.key === 'Home' ? 0 : e.key === 'End' ? group.length - 1 : index + (e.key === 'ArrowUp' ? -1 : 1)
      group[bounded(next, 0, group.length - 1)]?.focus()
    } else return
    e.preventDefault()
    e.stopPropagation()
  }
  const label = [r.name, ...details(r, meta)].join(' · ')
  const handlers = onPick
    ? {
        onClick: () => onPick(r),
        onFocus: show,
        onBlur: hide,
        onPointerEnter: () => setHover({ r, index, column: -1 }),
        onPointerLeave: hide,
        onKeyDown: key,
        tabIndex: 0,
        role: 'button',
        'aria-pressed': active,
        'aria-label': label,
        style: { cursor: 'pointer', outline: 'none' },
      }
    : {}
  return (
    <g className="pl-hit" transform={'translate(0 ' + y + ')'} {...handlers}>
      {!onPick && <title>{label}</title>}
      <rect
        className="pl-band"
        x={6}
        y={-h / 2}
        rx="6"
        width={width - 12}
        height={h}
        fill={active ? ice : '#f6faff'}
        fillOpacity={active ? 0.9 : index % 2 ? 0.54 : 0}
      />
      {active && <rect x="6" y={-h / 2 + 4} width="3" height={h - 8} rx="1.5" fill={blue} />}
      <text x="17" y={numberY} fontSize="11" fill={active ? deep : '#728aab'} fontWeight={active ? 650 : 450}>
        {String(index + 1).padStart(2, '0')}
      </text>
      {children}
      {onPick && hover?.r === r && (
        <rect
          data-transient="row"
          pointerEvents="none"
          x={6}
          y={-h / 2}
          rx="6"
          width={width - 12}
          height={h}
          fill="none"
          stroke="#6da0f3"
          strokeWidth="1.3"
        />
      )}
    </g>
  )
}

function Key({ x, y = 23, fill, text, dotted = false }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ')'} fontSize="12" fill={muted}>
      {dotted ? (
        <line x1="0" x2="18" y1="0" y2="0" stroke={fill} strokeWidth="1.7" strokeDasharray="4 3" />
      ) : (
        <rect x="0" y="-5" width="12" height="10" rx="3" fill={fill} />
      )}
      <text x={dotted ? 24 : 18} y="4">
        {text}
      </text>
    </g>
  )
}
function niceStep(v) {
  if (!(v > 0)) return 1
  const power = 10 ** Math.floor(Math.log10(v))
  const step = [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((x) => x * power >= v * (1 - 1e-12))
  return (step ?? 10) * power
}
function bubbleScale(v, max) {
  return Math.max(3, 12 * Math.sqrt(v / max))
}
// Single-column version for narrow panes. Keep the scale, direction,
// sizes and BH colors identical to the wider view.
function SlimOverview({
  rows,
  selected,
  onPick,
  meta,
  bar,
  axis,
  score,
  bound,
  two,
  ratio,
  maxLog,
  maxHits,
  fillFor,
}) {
  const [hover, setHover] = useState(null)
  const width = 382,
    left = 34,
    right = 270,
    top = 80,
    step = 62,
    base = top + step * rows.length
  const height = Math.max(258, base + 83)
  const x = (v) => left + (right - left) * (two ? (1 + v / bound) / 2 : v / bound)
  const hot = rows[hover?.index] === hover?.r && hover?.r
  const ticks = 4
  const ranked = meta.mode === 'gsea'
  const ranges = two ? [-bound, 0, bound] : Array.from({ length: ticks + 1 }, (_, i) => (i * bound) / ticks)
  const threshold = 'BH q ≤ ' + fmt(meta.alpha)
  return (
    <Panel
      width={width}
      height={height}
      meta={meta}
      title={axis}
      description={bar ? '条长代表校正 P 值的负对数。' : '气泡面积表示基因数，颜色越深表示校正 P 值越小。'}
    >
      <rect x={6} y={2} width={width - 12} height={47} rx={7} fill="#f1f7ff" />
      <text x={15} y={19} fontSize={13} fontWeight={650}>
        {axis}
      </text>
      <text x={width - 15} y={19} fontSize={11.5} fill={deep} textAnchor="end">
        {threshold}
      </text>
      {bar ? (
        <>
          <Key x={16} y={35} fill={blue} text={ranked ? '正向富集' : '达到阈值'} />
          <Key x={127} y={35} fill={ranked ? warm : '#a9c6ee'} text={ranked ? '负向富集' : '未达阈值'} />
          <text x={width - 15} y={39} fontSize={11.5} textAnchor="end" fill={muted}>
            条越长，BH q 越小
          </text>
        </>
      ) : (
        <>
          <circle cx={21} cy={35} r={4.5} fill="#cee1ff" stroke="#4985ed" />
          <circle cx={39} cy={35} r={8} fill="#cee1ff" stroke="#4985ed" />
          <text x={54} y={39} fontSize={11.5} fill={muted}>
            {ranked ? '核心数' : '命中数'} ≤ {maxHits}
          </text>
          <text x={222} y={39} fontSize={11.5} textAnchor="end" fill={muted}>
            −log₁₀ q　0
          </text>
          {ramp.map((c, i) => (
            <rect key={c} width={8.3} x={228 + i * 8} y={30} height={10} fill={c} />
          ))}
          <text x={314} y={39} fontSize={11.5} fill={muted}>
            {fmt(maxLog)}
          </text>
        </>
      )}
      <g fontSize={11.5} fill={muted}>
        {ranges.map((v, i) => (
          <text key={i} x={x(v)} y={70} textAnchor="middle">
            {ratio ? pct(v) : Number(v.toPrecision(4)).toString()}
          </text>
        ))}
        <text x={width - 16} y={70} textAnchor="end">
          BH 校正 P
        </text>
      </g>
      {rows.map((r, i) => {
        const value = score(r),
          px = x(value ?? 0),
          start = x(0),
          active = selected?.id === r.id
        const fill = fillFor(r),
          label = fit(r.name, width - 56, 13),
          radius = bubbleScale(r.hits, maxHits) * 0.85
        return (
          <HitRow
            key={r.id}
            width={width}
            {...{ r, index: i, meta, selected, onPick, hover, setHover }}
            y={top + step * (i + 0.5)}
            h={step - 2}
            numberY={-10}
          >
            <text x={37} y={-10} fill={active ? deep : ink} fontSize={13} fontWeight={active ? 650 : 500}>
              {label}
            </text>
            <g transform="translate(0 10)">
              <line x1={left} x2={right} stroke="#cadcf2" strokeWidth={1.6} />
              {ranges.map((v, j) => (
                <line key={j} x1={x(v)} x2={x(v)} y1={-6} y2={6} stroke={v === 0 ? '#839ec0' : '#d2e2f6'} />
              ))}
              {bar ? (
                <rect x={left} width={Math.max(0, px - left)} y={-7} height={14} rx={4} fill={fill} />
              ) : value == null ? (
                <text x={start} y={4} fill={muted}>
                  NA
                </text>
              ) : (
                <>
                  <line x1={start} x2={px} stroke="#8db6f3" strokeWidth={2.5} />
                  {active && <circle cx={px} r={radius + 2.3} fill="none" stroke={blue} strokeWidth={1.4} />}
                  <circle cx={px} r={radius} fill={fill} stroke="#fff" />
                </>
              )}
              <text
                x={width - 16}
                y={4.6}
                textAnchor="end"
                fontSize={12.5}
                fontWeight={r.q <= meta.alpha ? 650 : 500}
                fill={r.q <= meta.alpha ? deep : muted}
              >
                {qfmt(r.q)}
              </text>
            </g>
          </HitRow>
        )
      })}
      <text x={width / 2} y={base + 19} textAnchor="middle" fontSize={12} fill={muted}>
        {two ? '低分端 ←　NES　→ 高分端' : axis}
      </text>
      {hot && (
        <Tip
          title={hot.name}
          details={details(hot, meta)}
          x={width / 2}
          y={top + step * (hover.index + 0.5)}
          height={height}
          width={350}
          color={hot.es < 0 ? warm : blue}
        />
      )}
    </Panel>
  )
}

function Overview({ rows, selected, onPick, meta, bar, metric = 'fold', slim = false }) {
  const [hover, setHover] = useState(null)
  const ranked = meta.mode === 'gsea',
    two = ranked && !bar
  const ratio = !ranked && !bar && metric === 'ratio'
  const left = 318,
    right = W - 115,
    rowHeight = 37,
    top = 70,
    base = top + rowHeight * rows.length,
    height = Math.max(244, base + 80)
  const maxHits = Math.max(...rows.map((r) => r.hits), 1)
  const maxLog = Math.max(1, ...rows.map((r) => r.negLog10Q))
  const score = (r) => (bar ? r.negLog10Q : ranked ? r.nes : ratio ? r.geneRatio : r.fold)
  const max = Math.max(0, ...rows.map((r) => Math.abs(score(r) ?? 0)))
  const ticks = two ? 6 : 5
  const bound =
    max === 0 ? 1 : Math.min(ratio ? 1 : Infinity, niceStep(max / (two ? 3 : ticks)) * (two ? 3 : ticks))
  const x = (value) => left + (right - left) * (two ? (1 + value / bound) / 2 : value / bound)
  const ref = bar ? -Math.log10(meta.alpha) : ratio || two ? null : 1
  const showRef = ref != null && x(ref) > left + 7 && x(ref) < right - 4
  const threshold = 'BH q ≤ ' + fmt(meta.alpha)
  const axis = bar
    ? '−log₁₀ (BH 校正 P)'
    : two
      ? '标准化富集分数  NES'
      : ratio
        ? '命中比例  GeneRatio  (k/n)'
        : '富集倍数  Fold enrichment'
  const sizes = [...new Set([Math.max(1, Math.round(maxHits / 4)), Math.max(1, Math.round(maxHits / 2)), maxHits])]
  const hot = rows[hover?.index] === hover?.r && hover?.r
  const fillFor = (r) =>
    bar
      ? ranked
        ? r.es > 0
          ? blue
          : warm
        : r.q <= meta.alpha
          ? blue
          : '#a9c6ee'
      : ramp[bounded(Math.round(((ramp.length - 1) * r.negLog10Q) / maxLog), 0, ramp.length - 1)]
  if (slim)
    return (
      <SlimOverview
        {...{ rows, selected, onPick, meta, bar, axis, score, bound, two, ratio, maxLog, maxHits, fillFor }}
      />
    )
  return (
    <Panel
      height={height}
      meta={meta}
      title={axis}
      description={
        bar ? '条长代表校正 P 值的负对数，右列列出 BH q。' : '气泡大小代表基因数，颜色越深表示校正 P 值越小。'
      }
    >
      <rect x={6} y={3} width={W - 12} height={40} rx={8} fill="#f2f7ff" />
      {bar ? (
        <>
          <Key x={20} fill={blue} text={ranked ? '正向富集  +' : threshold} />
          <Key x={178} fill={ranked ? warm : '#a9c6ee'} text={ranked ? '负向富集  −' : '未达阈值'} />
          {showRef && <Key x={left} fill="#6581a8" text={'显著阈值  q = ' + fmt(meta.alpha)} dotted />}
          <text x={W - 20} y={27} textAnchor="end" fontSize="12" fill={muted}>
            条越长，BH q 越小
          </text>
        </>
      ) : (
        <>
          <text x="19" y="27" fontSize="12" fill={muted}>
            {ranked ? '核心数' : '命中数'}
          </text>
          {sizes.map((v, i) => (
            <g key={v} transform={'translate(' + (82 + i * 76) + ' 23)'}>
              <circle r={bubbleScale(v, maxHits)} fill="#c9defd" stroke="#568fe6" strokeWidth="1.2" />
              <text x={17} y={4} fontSize="12" fill={ink}>
                {v}
              </text>
            </g>
          ))}
          <text x={left} y="27" fontSize="12" fill={muted}>
            −log₁₀ (BH q)
          </text>
          <text x={408} y="27" fontSize="12" textAnchor="end" fill={muted}>
            0
          </text>
          {ramp.map((c, i) => (
            <rect key={c} x={416 + i * 14} y={17.5} width="14.3" height="11" fill={c} />
          ))}
          <text x={565} y={27} fontSize="12" fill={muted}>
            {fmt(maxLog)}
          </text>
          {showRef && <Key x={636} text="1 倍" fill="#6581a8" dotted />}
          <circle cx={749} cy={23} r="3" fill={blue} />
          <text x={760} y={27} fontWeight="550" fontSize="12" fill={deep}>
            {threshold}
          </text>
        </>
      )}
      <g fontSize="12" fontWeight="600" fill={muted}>
        <text x={17} y={61}>
          条目
        </text>
        <text x={W - 17} y={61} textAnchor="end">
          BH 校正 P
        </text>
        {two && (
          <>
            <text x={left} y={61} fill={warm}>
              ← 低分端
            </text>
            <text x={right} y={61} fill={deep} textAnchor="end">
              高分端 →
            </text>
          </>
        )}
      </g>
      {Array.from({ length: ticks + 1 }, (_, i) => {
        const v = bound * (two ? (i - 3) / 3 : i / ticks),
          at = x(v)
        return (
          <g key={i}>
            <line
              x1={at}
              x2={at}
              y1={top}
              y2={base}
              stroke={v === 0 ? '#9fb8d9' : line}
              strokeDasharray={v === 0 ? undefined : '3 4'}
            />
            <text x={at} y={base + 17} textAnchor="middle" fill={muted} fontSize="12">
              {ratio ? pct(v) : fmt(v)}
            </text>
          </g>
        )
      })}
      {rows.map((r, i) => {
        const v = score(r),
          at = x(v ?? 0),
          active = selected?.id === r.id,
          significant = r.q <= meta.alpha
        const fill = fillFor(r)
        const radius = bubbleScale(r.hits, maxHits)
        const inner = at - left > 57 && (!showRef || at - x(ref) > 52 || at <= x(ref) || at > right - 56)
        return (
          <HitRow
            key={r.id}
            {...{ r, index: i, meta, selected, onPick, hover, setHover }}
            y={top + (i + 0.5) * rowHeight}
            h={rowHeight - 2}
          >
            <Label x={left - 20} text={r.name} active={active} />
            {bar ? (
              <>
                <rect x={left} y={-9} width={Math.max(0, at - left)} height={18} rx="4" fill={fill} />
                <text
                  x={inner ? at - 6 : at + 6}
                  y={4}
                  textAnchor={inner ? 'end' : 'start'}
                  fill={inner && (ranked || significant) ? '#fff' : muted}
                  fontSize="11.5"
                  fontWeight="550"
                >
                  {fmt(v)}
                </text>
                {ranked && (
                  <text x={left - 10} y={4} textAnchor="middle" fill={fill} fontWeight="700">
                    {r.es > 0 ? '+' : '−'}
                  </text>
                )}
              </>
            ) : v == null ? (
              <text x={at} y="4" textAnchor="middle" fill={muted}>
                NA
              </text>
            ) : (
              <>
                <line
                  x1={x(0)}
                  x2={at}
                  y1="0"
                  y2="0"
                  stroke={active ? '#87b6fa' : '#c0dafa'}
                  strokeWidth={active ? 2 : 1.5}
                />
                {active && <circle cx={at} r={radius + 3} fill="none" stroke={blue} strokeWidth="1.4" />}
                <circle cx={at} r={radius} fill={fill} stroke="#fff" strokeWidth="1.25" />
              </>
            )}
            {!bar && significant && <circle cx={W - 89} cy="0" r="3" fill={blue} />}
            <text
              x={W - 17}
              y={4.5}
              textAnchor="end"
              fill={significant ? deep : muted}
              fontWeight={significant ? 650 : 500}
              fontSize="12.5"
            >
              {qfmt(r.q)}
            </text>
          </HitRow>
        )
      })}
      {showRef && (
        <line
          pointerEvents="none"
          x1={x(ref)}
          x2={x(ref)}
          y1={top}
          y2={base}
          stroke="#6581a8"
          strokeDasharray="4 4"
          strokeWidth="1.15"
          opacity=".74"
        />
      )}
      <line x1={left} x2={right} y1={base} y2={base} stroke="#abc5e7" />
      <text x={(left + right) / 2} y={base + 39} textAnchor="middle" fontSize="13" fontWeight="600">
        {axis}
      </text>
      {hot && (
        <Tip
          title={hot.name}
          details={details(hot, meta)}
          x={x(score(hot) ?? 0)}
          y={top + (hover.index + 0.5) * rowHeight}
          height={height}
          color={hot.es < 0 ? warm : deep}
        />
      )}
    </Panel>
  )
}

// The matrix counts recurrence among the displayed terms. No expression
// values are inferred from membership or leading-edge status.
function Matrix({ rows, selected, onPick, meta }) {
  const [hover, setHover] = useState(null)
  const { cols, total, sets } = useMemo(() => {
    const counts = new Map()
    const sets = rows.map((r) => new Set(r.genes))
    for (const set of sets) for (const g of set) counts.set(g, (counts.get(g) || 0) + 1)
    const cols = [...counts].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)).slice(0, 22)
    return { cols, total: counts.size, sets }
  }, [rows])
  const ranked = meta.mode === 'gsea',
    left = 313,
    top = 150,
    step = Math.min(50, (W - left - 66) / Math.max(cols.length, 1))
  const rowHeight = 34,
    base = top + rows.length * rowHeight,
    height = base + 43
  const center = (i) => left + step * (i + 0.5)
  const hot = rows[hover?.index] === hover?.r && hover?.r
  const column = hot ? hover.column : -1,
    gene = cols[column]?.[0]
  const hit = gene && sets[hover.index].has(gene)
  const sign = hot?.es < 0 ? warm : blue
  const noun = ranked ? '核心' : '命中'
  return (
    <Panel
      height={height}
      meta={meta}
      title={noun + '基因矩阵'}
      description={
        '每行一个条目，每列一个基因。列上方为该基因在图中的出现次数，末列为每个条目全部' + noun + '基因数。'
      }
    >
      <text x={18} y={24} fontSize="15" fontWeight="650">
        {noun}基因矩阵
      </text>
      <text x={18} y={46} fontSize="12.5" fill={muted}>
        按图中出现次数排列，显示 {cols.length} / {total} 个基因
      </text>
      {ranked ? (
        <>
          <Key x={18} y={72} text="正向  +" fill={blue} />
          <Key x={104} y={72} text="负向  −" fill={warm} />
          <Key x={193} y={72} text="非核心" fill="#e2ebf7" />
        </>
      ) : (
        <>
          <Key x={18} y={72} text="命中" fill={blue} />
          <Key x={104} y={72} text="未命中" fill="#e2ebf7" />
        </>
      )}
      <rect x="6" y={top - 31} width={W - 12} height="26" rx={5} fill="#f2f7ff" />
      <g fontSize="12" fontWeight="600" fill={muted}>
        <text x={17} y={top - 14}>
          条目
        </text>
        <text x={left - 13} y={top - 14} textAnchor="end">
          出现次数
        </text>
        <text x={W - 15} y={top - 14} textAnchor="end">
          {noun}数
        </text>
      </g>
      {cols.map(([g, n], i) => {
        const x = center(i)
        return (
          <g key={g}>
            <title>{g + ' · ' + n + ' 个条目'}</title>
            <text
              transform={'translate(' + (x - 3) + ' ' + (top - 54) + ') rotate(-62)'}
              fontSize="12.5"
              fontWeight="550"
            >
              {fit(g, 99, 12.5)}
            </text>
            <rect
              x={x - 5}
              y={top - 36 - (15 * n) / rows.length}
              width={10}
              height={(15 * n) / rows.length}
              rx={2}
              fill={cyan}
            />
            <text x={x} y={top - 14} textAnchor="middle" fill={deep} fontSize="12" fontWeight="650">
              {n}
            </text>
          </g>
        )
      })}
      {gene && (
        <rect
          data-transient="column"
          x={center(column) - step / 2}
          y={top - 31}
          width={step}
          height={base - top + 31}
          fill="#b6dafe"
          opacity=".3"
          rx="4"
          pointerEvents="none"
        />
      )}
      {rows.map((r, i) => {
        const color = r.es < 0 ? warm : blue,
          active = selected?.id === r.id
        const y = top + (i + 0.5) * rowHeight
        return (
          <HitRow
            key={r.id}
            {...{ r, index: i, meta, y, selected, onPick, hover, setHover }}
            columns={cols.length}
            h={rowHeight - 1}
          >
            <Label x={left - 13} text={r.name} active={active} />
            {cols.map(([g], j) => {
              const yes = sets[i].has(g),
                x = center(j)
              return (
                <g key={g} transform={'translate(' + x + ' 0)'}>
                  <rect
                    x={-step / 2 + 1.8}
                    width={step - 3.6}
                    y={-10.5}
                    height={21}
                    rx="4"
                    fill={yes ? color : active ? '#d5e6fb' : '#e9f0fa'}
                  />
                  {yes && ranked && (
                    <path
                      d={r.es < 0 ? 'M-4 0 H4' : 'M-4 0 H4 M0 -4 V4'}
                      stroke="#fff"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                  )}
                  {onPick && (
                    <rect
                      data-transient="cell"
                      x={-step / 2}
                      y={-16}
                      width={step}
                      height={32}
                      fill="transparent"
                      onPointerEnter={() => setHover({ r, index: i, column: j })}
                      onPointerLeave={() => setHover({ r, index: i, column: -1 })}
                    />
                  )}
                </g>
              )
            })}
            <text x={W - 16} y={4} textAnchor="end" fontSize="12.5" fill={active ? deep : muted} fontWeight="600">
              {r.hits}
            </text>
          </HitRow>
        )
      })}
      {hot &&
        (gene ? (
          <>
            <rect
              data-transient="active-cell"
              x={center(column) - step / 2}
              y={top + (hover.index + 0.5) * rowHeight - 12}
              width={step}
              height={24}
              rx="5"
              fill="none"
              stroke={sign}
              strokeWidth="1.8"
              pointerEvents="none"
            />
            <Tip
              title={gene + '  ·  ' + (hit ? (ranked ? '核心基因' : '命中') : ranked ? '非核心基因' : '未命中')}
              details={[
                hot.name,
                hot.id,
                '在图中 ' + cols[column][1] + ' / ' + rows.length + ' 个条目中出现，BH q ' + precise(hot.q),
              ]}
              x={center(column)}
              y={top + (hover.index + 0.5) * rowHeight}
              height={height}
              color={sign}
            />
          </>
        ) : (
          <Tip
            title={hot.name}
            details={details(hot, meta)}
            x={left + 170}
            y={top + (hover.index + 0.5) * rowHeight}
            height={height}
            color={sign}
          />
        ))}
    </Panel>
  )
}

// The running score is linear between successive vertices, including the
// misses before the first hit and the trailing misses after the final hit.
function scoreAt(points, rank) {
  let lo = 0,
    hi = points.length - 1
  while (hi - lo > 1) {
    const mid = (lo + hi) >>> 1
    if (points[mid][0] < rank) lo = mid
    else hi = mid
  }
  const [start, a] = points[lo],
    [end, b] = points[hi]
  return rank === end ? b : a + ((b - a) * (rank - start)) / (end - start)
}
function nextHit(positions, here, dir) {
  let lo = 0,
    hi = positions.length
  while (lo < hi) {
    const mid = (lo + hi) >>> 1
    if (positions[mid] < here || (dir > 0 && positions[mid] === here)) lo = mid + 1
    else hi = mid
  }
  return positions[bounded(dir > 0 ? lo : lo - 1, 0, positions.length - 1)]
}
function TracePointer({ data, x, y, color, top, bottom, height }) {
  const [cursor, setCursor] = useState(null)
  const { points, peak, order, positions, members, edge } = data
  const n = order.length
  const rank = cursor?.rank ?? peak
  const [symbol, value] = order[rank - 1]
  const es = scoreAt(points, rank)
  const status = edge.has(symbol) ? '核心基因' : members.has(symbol) ? '集合成员' : '非集合成员'
  const info = [
    '排名 ' + rank + ' / ' + n + '    ' + status,
    '排序分数 ' + precise(value),
    '运行 ES ' + precise(es),
  ]
  function locate(e) {
    const b = e.currentTarget.getBoundingClientRect()
    return bounded(Math.round(((e.clientX - b.left) * n) / b.width), 1, n)
  }
  function key(e) {
    let target
    switch (e.key) {
      case 'ArrowLeft':
        target = rank - 1
        break
      case 'ArrowRight':
        target = rank + 1
        break
      case 'ArrowUp':
        target = nextHit(positions, rank, 1)
        break
      case 'ArrowDown':
        target = nextHit(positions, rank, -1)
        break
      case 'Home':
        target = 1
        break
      case 'End':
        target = n
        break
      case 'PageUp':
        target = rank + Math.ceil(n * 0.05)
        break
      case 'PageDown':
        target = rank - Math.ceil(n * 0.05)
        break
      case 'Enter':
      case ' ':
        target = peak
        break
      case 'Escape':
        if (!cursor) return
        setCursor(null)
        break
      default:
        return
    }
    if (target != null) setCursor({ rank: bounded(target, 1, n), pinned: true })
    e.preventDefault()
    e.stopPropagation()
  }
  const px = x(rank),
    py = y(es)
  return (
    <g data-transient="trace">
      <rect
        x={x(0)}
        width={x(n) - x(0)}
        y={top}
        height={bottom - top}
        fill="transparent"
        role="slider"
        tabIndex={0}
        aria-label="基因排名，左右逐位，上下跳至下一处或上一处命中，回车返回峰位"
        aria-valuemin={1}
        aria-valuemax={n}
        aria-valuenow={rank}
        aria-valuetext={[symbol, ...info].join(' · ')}
        style={{ cursor: 'crosshair', outline: 'none' }}
        onKeyDown={key}
        onFocus={() => setCursor((old) => old ?? { rank: peak })}
        onBlur={() => setCursor(null)}
        onPointerMove={(e) => {
          if (!cursor?.pinned) setCursor({ rank: locate(e) })
        }}
        onPointerLeave={() => setCursor((old) => (old?.pinned ? old : null))}
        onClick={(e) => {
          if (e.detail === 0) return
          const pos = locate(e)
          setCursor(cursor?.pinned && cursor.rank === pos ? null : { rank: pos, pinned: true })
        }}
      />
      {cursor && (
        <g pointerEvents="none">
          <line x1={x(0)} x2={x(n)} y1={py} y2={py} stroke="#5881b1" strokeDasharray="3 4" />
          <line x1={px} x2={px} y1={top} y2={bottom} stroke={ink} strokeOpacity=".72" strokeDasharray="4 3" />
          <circle cx={px} cy={py} r="9" fill={color} opacity=".16" />
          <circle cx={px} cy={py} r="4.5" fill="#fff" stroke={color} strokeWidth="2" />
          <Tip
            title={symbol + (cursor.pinned ? '  ·  已固定' : '')}
            details={info}
            x={px + (rank > n / 2 ? -144 : 144)}
            y={py}
            height={height}
            width={254}
            color={color}
          />
        </g>
      )}
    </g>
  )
}
function Trace({ selected: r, meta, ranked, onPick }) {
  const data = useMemo(() => {
    const trace = runningES(ranked, r.members, meta.weight)
    const order = ranked.slice().sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    return { ...trace, order, members: new Set(r.members), edge: new Set(trace.genes) }
  }, [r, ranked, meta.weight])
  const { points, positions, peak, es, order } = data
  const n = order.length,
    height = 486,
    left = 75,
    right = W - 27,
    top = 88,
    bottom = 304
  const x = (i) => left + (i * (right - left)) / n
  const color = es < 0 ? warm : blue
  const [lo, hi] = points.reduce(([a, b], [, v]) => [Math.min(a, v), Math.max(b, v)], [0, 0])
  const step = niceStep((hi - lo) / 5)
  const low = Math.floor(lo / step + 1e-10),
    high = Math.ceil(hi / step - 1e-10)
  const y = (v) => bottom - ((v / step - low) * (bottom - top)) / (high - low)
  const curve = points.map(([i, v]) => x(i) + ',' + y(v)).join(' ')
  const peakX = x(peak),
    peakY = y(es)
  const labelOnLeft = peak > n / 2
  const labelX = peakX + (labelOnLeft ? -9 : 9),
    labelY = peakY + (es > 0 ? -10 : 14)
  const hitsY = 333,
    scoreY = 382,
    scoreH = 23
  const amplitude = Math.max(Math.abs(order[0][1]), Math.abs(order[n - 1][1]))
  const bins = Math.min(780, n)
  const ticks = [
    ...new Set([1, ...[1, 2, 3].map((i) => Math.round((n * i) / 4)).filter((i) => i > 1 && i < n), n]),
  ]
  const counts = '核心 ' + r.hits + ' / ' + r.size
  const name = lines(r.name, 508, 15)
  return (
    <Panel
      height={height}
      meta={meta}
      title="运行富集分数"
      description={r.name + '。运行分数曲线、集合命中位置及排名分数，峰位 ' + peak + '，' + counts + '。'}
    >
      <rect x="6" y="4" width={W - 12} height="56" rx="8" fill="#f2f7ff" />
      <text x="18" fontWeight="650" fontSize="15">
        {name.map((s, i) => (
          <tspan key={i} x="18" y={name.length === 1 ? 27 : 24 + 19 * i}>
            {s}
          </tspan>
        ))}
      </text>
      {name.length === 1 && (
        <text x="18" y="46" fill={muted} fontSize="12">
          {fit(r.id, 360, 12) + '    ·    ' + counts}
        </text>
      )}
      {[
        ['ES', signed(es)],
        ['NES', signed(r.nes)],
        ['BH q', qfmt(r.q)],
      ].map(([k, v], i) => (
        <g key={k} transform={'translate(' + (545 + i * 113) + ' 0)'}>
          <line x1={0} x2={0} y1={15} y2={49} stroke="#d1e2f8" />
          <text x="55" y="24" textAnchor="middle" fill={muted} fontSize="12">
            {k}
          </text>
          <text x="55" y="45" textAnchor="middle" fontWeight="650" fontSize="16" fill={i === 2 ? deep : color}>
            {v}
          </text>
        </g>
      ))}
      <text x={left - 10} y={top - 12} textAnchor="end" fill={muted} fontSize="12">
        运行 ES
      </text>
      {Array.from({ length: high - low + 1 }, (_, i) => {
        const v = (i + low) * step
        return (
          <g key={i}>
            <line
              x1={left}
              x2={right}
              y1={y(v)}
              y2={y(v)}
              stroke={v === 0 ? '#9bb8dd' : line}
              strokeDasharray={v === 0 ? undefined : '3 4'}
            />
            <text x={left - 10} y={y(v) + 4} textAnchor="end" fill={muted} fontSize="12">
              {fmt(v)}
            </text>
          </g>
        )
      })}
      <polygon points={curve} fill={color} opacity=".105" />
      <polyline points={curve} stroke={color} strokeWidth="2.4" fill="none" strokeLinejoin="round" />
      <line x1={peakX} x2={peakX} y1={peakY} y2={hitsY + 11} stroke={color} strokeDasharray="4 4" />
      <circle cx={peakX} cy={peakY} r="8" fill={color} opacity=".16" />
      <circle cx={peakX} cy={peakY} r="4.5" fill={color} stroke="#fff" strokeWidth="1.6" />
      <text
        x={labelX}
        y={labelY}
        textAnchor={labelOnLeft ? 'end' : 'start'}
        fill={color}
        fontWeight="650"
        stroke="#fff"
        strokeWidth="3"
        paintOrder="stroke"
      >
        峰位 {peak}
      </text>
      <text x={left - 10} y={hitsY + 4} textAnchor="end" fill={muted} fontSize="12">
        集合命中
      </text>
      <rect x={left} y={hitsY - 11} width={right - left} height={22} fill="#f1f6fc" />
      <rect
        x={es > 0 ? left : peakX}
        y={hitsY - 11}
        width={es > 0 ? peakX - left : right - peakX}
        height={22}
        fill={color}
        opacity=".08"
      />
      {positions.map((i) => {
        const core = es > 0 ? i <= peak : i > peak
        return (
          <line
            key={i}
            x1={x(i)}
            x2={x(i)}
            y1={hitsY - (core ? 11 : 8)}
            y2={hitsY + (core ? 11 : 8)}
            stroke={core ? color : '#7993b4'}
            strokeWidth={core ? 1.8 : 1.3}
          />
        )
      })}
      <text x={left - 10} y={scoreY + 4} textAnchor="end" fill={muted} fontSize="12">
        排序分数
      </text>
      <line x1={left} x2={right} y1={scoreY} y2={scoreY} stroke="#aec5e0" />
      {Array.from({ length: bins }, (_, i) => {
        const a = Math.floor((i * n) / bins),
          b = Math.floor(((i + 1) * n) / bins)
        // A sorted bin's extrema are its endpoints. Preserve both signs when a bin crosses zero.
        const high = Math.max(0, order[a][1] / amplitude)
        const low = Math.min(0, order[b - 1][1] / amplitude)
        return (
          <g key={i}>
            {high > 0 && (
              <rect
                x={x(a)}
                y={scoreY - scoreH * high}
                width={x(b) - x(a) + 0.12}
                height={scoreH * high}
                fill={cyan}
              />
            )}
            {low < 0 && (
              <rect x={x(a)} y={scoreY} width={x(b) - x(a) + 0.12} height={-scoreH * low} fill="#e58b52" />
            )}
          </g>
        )
      })}
      <text x={left - 10} y={scoreY - scoreH + 3} fill={muted} fontSize="11" textAnchor="end">
        {fmt(amplitude)}
      </text>
      <text x={left - 10} y={scoreY + scoreH + 3} fill={muted} fontSize="11" textAnchor="end">
        {fmt(-amplitude)}
      </text>
      {ticks.map((i, j) => (
        <g key={i}>
          <line x1={x(i)} x2={x(i)} y1="408" y2="412" stroke="#9bb8dd" />
          <text x={x(i)} y="425" fontSize="12" textAnchor={j === ticks.length - 1 ? 'end' : 'middle'} fill={muted}>
            {i}
          </text>
        </g>
      ))}
      <Key x={left} y={443} fill={color} text={'核心成员  ' + r.hits} />
      <Key x={left + 127} y={443} fill="#7993b4" text={'其余成员  ' + (r.size - r.hits)} />
      <text x={(left + right) / 2} y="447" textAnchor="middle" fill={ink} fontSize="13" fontWeight="600">
        基因排名
      </text>
      <text x={right} y="447" textAnchor="end" fill={muted} fontSize="12">
        高分 → 低分
      </text>
      {onPick && <TracePointer key={r.id} {...{ data, x, y, color, top, bottom: scoreY + scoreH, height }} />}
    </Panel>
  )
}
export function Plot({ kind, ...props }) {
  if (kind === 'matrix') return <Matrix {...props} />
  if (kind === 'trace' && props.selected) return <Trace {...props} />
  return <Overview {...props} bar={kind === 'bar'} />
}
