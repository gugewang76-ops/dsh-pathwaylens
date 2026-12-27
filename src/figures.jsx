import React, { useMemo } from 'react'
import { runningES } from './stats.js'
import { speciesNames, modes } from './core.js'
export const fmt = (n) =>
  n == null
    ? '—'
    : n === 0
      ? '0'
      : Math.abs(n) < 0.001 || Math.abs(n) >= 1000
        ? n.toExponential(2)
        : Number(n.toPrecision(3)).toString()
const short = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s)
const pretty = (n) => Number(n.toPrecision(3)).toString()
const ink = '#19374b',
  quiet = '#587285',
  green = '#067f76',
  orange = '#c65c31'
const grid = '#dce6e9'
const ramp = ['#438bbe', '#448dba', '#438fae', '#398fa5', '#2f9096', '#188d84', '#148479', '#05766f', '#056560']
function Label({ text, x, active = false }) {
  const lines = ['']
  let units = 0
  for (const word of text.split(/(\s+|(?<=[^\x00-\xff]))/u)) {
    const n = [...word].reduce(
      (k, c) => k + (/[^\x00-\xff]/.test(c) ? 2.1 : /[mwWM]/.test(c) ? 1.45 : /[il·.,' ]/.test(c) ? 0.5 : 1),
      0,
    )
    if ((units + n > 34 || lines[lines.length - 1].length + word.length > 38) && units) {
      lines.push('')
      units = 0
    }
    if (!units && !word.trim()) continue
    lines[lines.length - 1] += word
    units += n
  }
  return (
    <text
      x={x}
      textAnchor="end"
      fontWeight={active ? 650 : 450}
      fill={active ? green : ink}
      fontSize={lines.length === 1 ? 13.5 : 12}
    >
      {lines.slice(0, 2).map((line, i) => {
        const value = short(line.trim(), 50) + (i === 1 && lines.length > 2 ? '…' : '')
        const length = [...value].reduce((n, c) => n + (/[^\x00-\xff]/.test(c) ? 13 : 7.1), 0)
        return (
          <tspan
            key={i}
            x={x}
            y={lines.length === 1 ? 4.5 : i === 0 ? -2 : 11}
            textLength={length > x - 17 ? x - 17 : undefined}
            lengthAdjust="spacingAndGlyphs"
          >
            {value}
          </tspan>
        )
      })}
    </text>
  )
}
function bubbleScale(value, max) {
  return 3 + 10 * Math.sqrt(value / Math.max(1, max))
}
function niceMax(max) {
  const scale = 10 ** Math.floor(Math.log10(max || 1))
  return (Math.ceil((max / scale) * 2) / 2 || 1) * scale
}
function Panel({ width, height, meta, title, children }) {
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
    >
      <title>{title + ' · ' + meta.library.name}</title>
      <rect width={width} height={height} fill="#fff" />
      {children}
      <text x="16" y={height - 10} fontSize="11.5" fill={quiet}>
        {meta.example ? '合成示例 · ' : ''}
        {speciesNames[meta.species]} · {meta.library.name} {meta.library.version} · {modes[meta.mode]} · n ={' '}
        {meta.n} · BH / {meta.tested}
        {meta.library.doi ? ' · DOI ' + meta.library.doi : ''}
      </text>
      <text x={width - 14} y={height - 10} textAnchor="end" fontSize="11.5" fontWeight="600" fill={quiet}>
        PathwayLens
      </text>
    </svg>
  )
}
function HitRow({ r, y, selected, onPick, w, h = 32, children }) {
  const active = selected?.id === r.id
  return (
    <g
      transform={'translate(0,' + y + ')'}
      onClick={() => onPick(r)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onPick(r)
        }
      }}
      className="pl-hit"
      tabIndex={0}
      role="button"
      aria-pressed={active}
      aria-label={r.name + ' · BH ' + fmt(r.q)}
    >
      <title>
        {r.name +
          ' · ' +
          r.id +
          '\n' +
          (r.es == null ? '富集倍数 ' + fmt(r.fold) : 'NES ' + fmt(r.nes)) +
          ' · BH ' +
          fmt(r.q) +
          ' · ' +
          r.hits +
          ' 个基因'}
      </title>
      <rect
        className="pl-band"
        x="5"
        y={-h / 2}
        rx="5"
        width={w - 10}
        height={h}
        fill={active ? '#eaf7f4' : '#ffffff'}
        fillOpacity={active ? '.93' : '.01'}
      />
      {active && <rect x="5" y={-h / 2 + 3} width="3" height={h - 6} rx="1.5" fill={green} />}
      {children}
    </g>
  )
}
function Overview({ rows, selected, onPick, meta, bar }) {
  const ranked = meta.mode === 'gsea',
    w = 850,
    l = 310,
    end = w - 98,
    space = 35,
    top = 48,
    base = top + rows.length * space
  const maxHits = Math.max(...rows.map((r) => r.hits), 1)
  const score = (r) => (bar ? r.negLog10Q : ranked ? r.nes : r.fold)
  const vals = rows.map(score).filter((x) => x != null)
  const bound = niceMax(Math.max(...vals.map(Math.abs), 0))
  const two = ranked && !bar
  const toX = (x) => l + (end - l) * (two ? (1 + x / bound) / 2 : x / bound)
  const maxLog = Math.max(...rows.map((r) => r.negLog10Q), 1)
  const sizes = [
    ...new Set([Math.max(1, Math.floor(maxHits / 3)), Math.max(1, Math.floor((2 * maxHits) / 3)), maxHits]),
  ]
  const axis = bar ? '−log₁₀ (BH 校正 P)' : two ? '标准化富集分数  NES' : '富集倍数  Fold enrichment'
  return (
    <Panel width={w} height={base + 81} title={axis} meta={meta}>
      {!bar && (
        <g fontSize="12" fill={quiet}>
          <text x="17" y="23">
            {ranked ? '核心基因' : '命中数'}
          </text>
          {sizes.map((n, i) => (
            <g key={n}>
              <circle cx={93 + i * 65} cy="19" r={bubbleScale(n, maxHits)} fill="#deecef" stroke="#87a6b1" />
              <text x={110 + i * 65} y="23">
                {n}
              </text>
            </g>
          ))}
          <text x="304" y="23">
            −log₁₀ (BH)
          </text>
          <text x="386" y="23" textAnchor="end">
            0
          </text>
          {ramp.map((c, i) => (
            <rect key={i} x={394 + i * 15} y="13" width="15.25" height="10" fill={c} />
          ))}
          <text x="538" y="23">
            {pretty(maxLog)}
          </text>
        </g>
      )}
      {bar && (
        <g fontSize="12" fill={quiet}>
          <rect x="16" y="12" rx="3" width="11" height="11" fill={green} />
          <text x="36" y="22">
            {ranked ? '正向富集' : 'BH ≤ ' + meta.alpha}
          </text>
          <rect x="155" y="12" rx="3" width="11" height="11" fill={ranked ? orange : '#b1bdc7'} />
          <text x="175" y="22">
            {ranked ? '负向富集' : 'BH > ' + meta.alpha}
          </text>
        </g>
      )}
      <text x={w - 17} y="23" textAnchor="end" fontWeight="600" fill={quiet} fontSize="12">
        BH 校正 P
      </text>
      {Array.from({ length: two ? 7 : 6 }, (_, i) => {
        const v = bound * (two ? (i - 3) / 3 : i / 5),
          x = toX(v)
        return (
          <g key={i}>
            <line
              x1={x}
              x2={x}
              y1={top - 12}
              y2={base}
              stroke={v === 0 ? '#9cb4c0' : grid}
              strokeDasharray={v === 0 ? undefined : '3 4'}
            />
            <text x={x} y={base + 18} textAnchor="middle" fill={quiet} fontSize="12">
              {pretty(v)}
            </text>
          </g>
        )
      })}
      {rows.map((r, i) => {
        const x = toX(score(r) ?? 0),
          y = top + space * (i + 0.2),
          active = selected?.id === r.id
        const fill = bar
          ? ranked
            ? r.es >= 0
              ? green
              : orange
            : r.q <= meta.alpha
              ? green
              : '#b1bdc7'
          : ramp[Math.round(((ramp.length - 1) * r.negLog10Q) / maxLog)]
        return (
          <HitRow {...{ r, y, selected, onPick, w }} key={r.id}>
            <Label x={l - 18} text={r.name} active={active} />
            {bar ? (
              <rect x={l} y="-8.5" width={Math.max(0.4, x - l)} height="17" rx="3" fill={fill} />
            ) : score(r) == null ? (
              <text x={x} y="4" textAnchor="middle">
                NA
              </text>
            ) : (
              <>
                <line x1={toX(0)} y1="0" x2={x} y2="0" stroke={fill} strokeWidth="1.5" opacity=".3" />
                {active && (
                  <circle
                    cx={x}
                    r={bubbleScale(r.hits, maxHits) + 3}
                    fill="none"
                    stroke={fill}
                    strokeWidth="1.4"
                  />
                )}
                <circle
                  cx={x}
                  r={bubbleScale(r.hits, maxHits)}
                  fill={fill}
                  opacity=".95"
                  stroke="white"
                  strokeWidth="1.4"
                />
              </>
            )}
            <text
              x={w - 17}
              y="4.5"
              textAnchor="end"
              fill={r.q <= meta.alpha ? green : quiet}
              fontWeight="550"
              fontSize="12.5"
            >
              {fmt(r.q)}
            </text>
          </HitRow>
        )
      })}
      <line x1={l} x2={end} y1={base} y2={base} stroke="#acc1ca" />
      <text x={(l + end) / 2} y={base + 42} textAnchor="middle" fontSize="13" fontWeight="600">
        {axis}
      </text>
    </Panel>
  )
}
function Matrix({ rows, selected, onPick, meta }) {
  const count = new Map()
  rows.forEach((r) => r.genes.forEach((g) => count.set(g, (count.get(g) || 0) + 1)))
  const cols = [...count].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 22)
  const w = 850,
    l = 300,
    step = Math.min(44, (w - l - 20) / Math.max(cols.length, 1)),
    top = 138,
    space = 30,
    base = top + rows.length * space
  return (
    <Panel title="命中基因矩阵" width={w} height={base + 29} meta={meta}>
      <text x="16" y="26" fontSize="13.5" fontWeight="600">
        {meta.mode === 'gsea' ? '核心基因' : '命中基因'} · 按出现频次排列
      </text>
      <text x="16" y="47" fill={quiet} fontSize="12">
        {'显示 ' + cols.length + ' / ' + count.size + ' 个基因，数字为关联条目数'}
      </text>
      {cols.map(([g, n], i) => (
        <g key={g} transform={'translate(' + (l + step * (i + 0.5)) + ',' + (top - 29) + ')'}>
          <title>{g + ' · ' + n}</title>
          <text y="-18" transform="rotate(-58 0 -18)" fontSize="12">
            {short(g, 12)}
          </text>
          <text textAnchor="middle" y="6" fontSize="11" fill={quiet}>
            {n}
          </text>
        </g>
      ))}
      {rows.map((r, i) => {
        const set = new Set(r.genes)
        return (
          <HitRow {...{ r, y: top + i * space, selected, onPick, w, h: 28 }} key={r.id}>
            <Label x={l - 12} text={r.name} active={selected?.id === r.id} />
            {cols.map(([g], j) => (
              <rect
                key={g}
                x={l + step * j + 2}
                y="-10"
                width={step - 4}
                height="20"
                rx="3"
                fill={set.has(g) ? (r.es < 0 ? orange : green) : '#eaf0f3'}
              >
                <title>{g + ' · ' + (set.has(g) ? '命中' : '未命中')}</title>
              </rect>
            ))}
          </HitRow>
        )
      })}
    </Panel>
  )
}
function Trace({ selected: r, meta, ranked }) {
  const { points, positions, peak, es } = useMemo(
    () => runningES(ranked, r.members, meta.weight),
    [r, ranked, meta.weight],
  )
  const w = 850,
    h = 380,
    l = 65,
    end = 821
  const x = (i) => l + (i * (end - l)) / ranked.length,
    y = (v) => 170 - 121 * v
  const curve = points.map(([i, v]) => x(i) + ',' + y(v)).join(' ')
  const c = es < 0 ? orange : green
  return (
    <Panel title="运行富集分数" width={w} height={h} meta={meta}>
      <text x="16" y="23" fontSize="15" fontWeight="600">
        {short(r.name, 56)}
      </text>
      <text x={end} y="23" textAnchor="end" fill={c} fontWeight="600">
        ES {fmt(es)}　NES {fmt(r.nes)}　BH {fmt(r.q)}
      </text>
      {[-1, -0.5, 0, 0.5, 1].map((v) => (
        <g key={v}>
          <line x1={l} x2={end} y1={y(v)} y2={y(v)} stroke={v === 0 ? '#8ea9b5' : grid} />
          <text x={l - 12} y={y(v) + 4} textAnchor="end" fill={quiet}>
            {v}
          </text>
        </g>
      ))}
      <polygon points={curve} fill={c} opacity=".09" />
      <polyline points={curve} stroke={c} strokeWidth="2.5" fill="none" strokeLinejoin="round" />
      <line x1={x(peak)} x2={x(peak)} y1={y(es)} y2={320} stroke={c} strokeDasharray="4 4" />
      <circle cx={x(peak)} cy={y(es)} r="5" fill={c} stroke="white" />
      <text
        x={x(peak) + (peak > ranked.length / 2 ? -9 : 9)}
        y={y(es) + (es >= 0 ? -10 : 18)}
        textAnchor={peak > ranked.length / 2 ? 'end' : 'start'}
        fill={c}
      >
        排名 {peak}
      </text>
      {positions.map((i) => (
        <line
          key={i}
          x1={x(i)}
          x2={x(i)}
          y1="300"
          y2="321"
          stroke={(es > 0 ? i <= peak : i > peak) ? c : '#a5b5bd'}
          strokeWidth="1.6"
        />
      ))}
      <text x={l} y="342" fill={quiet}>
        1 · 高分
      </text>
      <text x={(l + end) / 2} textAnchor="middle" y="342">
        基因排名 · 刻线为集合成员，彩色为核心基因
      </text>
      <text x={end} y="342" textAnchor="end" fill={quiet}>
        {ranked.length} · 低分
      </text>
    </Panel>
  )
}
export function Plot({ kind, ...props }) {
  if (kind === 'matrix') return <Matrix {...props} />
  if (kind === 'trace' && props.selected) return <Trace {...props} />
  return <Overview {...props} bar={kind === 'bar'} />
}
