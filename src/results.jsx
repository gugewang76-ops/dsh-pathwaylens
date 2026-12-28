import { Network } from './network.jsx'
import React, { useEffect, useState, useMemo, useRef } from 'react'
import { Plot, fmt } from './figures.jsx'
import { Icon, Switch } from './controls.jsx'
import { sourceLink, speciesNames, modes } from './core.js'
import { distinctTop, neighbors } from './overlap.js'

export function save(bytes, name, type) {
  const url = URL.createObjectURL(new Blob([bytes], { type }))
  const a = document.createElement('a')
  a.download = name
  a.href = url
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}
async function savePlot(el, format, stem) {
  if (!el) throw Error('请先选择有命中项的图。')
  const clone = el.cloneNode(true)
  clone.querySelectorAll('[data-transient]').forEach((g) => g.remove())
  clone.querySelectorAll('[role=button]').forEach((g) => {
    g.removeAttribute('role')
    g.removeAttribute('tabindex')
    g.removeAttribute('aria-pressed')
    g.style.removeProperty('cursor')
  })
  clone.querySelectorAll('[cursor]').forEach((g) => g.removeAttribute('cursor'))
  const content = new XMLSerializer().serializeToString(clone)
  if (format === 'svg') return save(content, stem + '.svg', 'image/svg+xml;charset=utf-8')
  const url = URL.createObjectURL(new Blob([content], { type: 'image/svg+xml' }))
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const c = document.createElement('canvas')
    c.width = img.width * 3
    c.height = img.height * 3
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
    const blob = await new Promise((r) => c.toBlob(r, 'image/png'))
    if (!blob) throw Error('PNG 导出失败。')
    save(blob, stem + '.png', 'image/png')
  } finally {
    URL.revokeObjectURL(url)
  }
}
const nstr = (x) => x.toLocaleString('en-US')
function Summary({ m, go }) {
  const stats = [
    ['纳入基因', nstr(m.n), '/ ' + nstr(m.inputCount), 'dna', '核对输入与映射'],
    [
      m.mode === 'gsea' ? '有注释基因' : m.backgroundType === '自定义背景' ? '自定义背景' : '背景基因',
      nstr(m.mode === 'gsea' ? m.annotated : m.N),
      '',
      'stack',
      '查看背景与方法',
    ],
    ['检验集合', nstr(m.tested), '', 'network', '查看所有检验条目'],
    ['显著条目', nstr(m.significant), 'BH ≤ ' + m.alpha, 'target', '仅查看显著条目'],
  ]
  return (
    <section className="pl-summary" aria-label="本轮统计">
      {stats.map(([k, n, sub, icon, title], i) => (
        <button className="pl-card pl-metric" key={k} title={title} aria-label={title} onClick={() => go(i)}>
          <span className="pl-metric-icon">
            <Icon name={icon} size={21} />
          </span>
          <span className="pl-metric-body">
            <span className="pl-stat-name">
              {k}
              <Icon name="forward" size={12} />
            </span>
            <strong>{n}</strong>
            {sub && <small>{sub}</small>}
          </span>
        </button>
      ))}
    </section>
  )
}
function Page({ items, columns, onPick, selected, limit = 10, empty = '无符合条件的条目。' }) {
  const [page, setPage] = useState(0)
  const pages = Math.max(1, Math.ceil(items.length / limit)),
    pos = Math.min(pages - 1, page)
  return (
    <>
      <div className="pl-scroll">
        <table>
          <thead>
            <tr>
              {columns.map(([k]) => (
                <th key={k}>{k}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.slice(pos * limit, (pos + 1) * limit).map((r, i) => (
              <tr
                key={i}
                className={onPick ? (selected?.id === r.id ? 'pl-active' : 'pl-click') : ''}
                onClick={onPick ? () => onPick(r) : undefined}
              >
                {columns.map(([k, f]) => (
                  <td key={k}>{f(r)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!items.length && <div className="pl-nothing">{empty}</div>}
      <div className="pl-row pl-pager">
        <small>共 {nstr(items.length)} 条</small>
        <div className="pl-line">
          <button className="pl-icon" aria-label="上一页" disabled={!pos} onClick={() => setPage(pos - 1)}>
            <Icon name="back" />
          </button>
          <span>
            {pos + 1} / {pages}
          </span>
          <button
            className="pl-icon"
            aria-label="下一页"
            disabled={pos === pages - 1}
            onClick={() => setPage(pos + 1)}
          >
            <Icon name="forward" />
          </button>
        </div>
      </div>
    </>
  )
}
function Audit({ result }) {
  const { meta: m, audit, backgroundAudit } = result
  const [scope, setScope] = useState('all'),
    [q, setQ] = useState('')
  const data = scope === 'bg' ? backgroundAudit : audit
  const list = data.filter(
    (r) =>
      (scope !== 'check' || (!r.included && r.status !== '仅背景') || r.note.startsWith('别名')) &&
      (!q || [r.id, r.symbol, r.note, r.status].join(' ').toLowerCase().includes(q.toLowerCase())),
  )
  return (
    <section className="pl-card pl-pad">
      <div className="pl-row pl-wrap">
        <h2>输入核对</h2>
        <Switch
          label="核对范围"
          map={{ all: '全部输入', check: '需复核', ...(backgroundAudit.length ? { bg: '背景表' } : {}) }}
          value={scope}
          change={setScope}
        />
      </div>
      <div className="pl-row pl-wrap pl-qa-info">
        <div>
          {Object.entries(scope === 'bg' ? m.backgroundCounts : m.counts).map(([k, v]) => (
            <span className="pl-chip" key={k}>
              {k} {v}
            </span>
          ))}
        </div>
        <input
          value={q}
          aria-label="查找编号"
          onChange={(e) => setQ(e.target.value)}
          placeholder="查找编号或状态"
        />
      </div>
      <Page
        key={scope + q}
        items={list}
        limit={14}
        empty="此范围没有待显示的记录。"
        columns={[
          ['原行', (r) => r.row],
          ['输入', (r) => r.id || '空'],
          ['标准符号', (r) => <b>{r.symbol || '—'}</b>],
          ['状态', (r) => <span className={r.included ? 'pl-good' : 'pl-muted'}>{r.status}</span>],
          ...(m.mode === 'ora' ? [] : [['分数', (r) => r.score ?? '—']]),
          ...(m.mode === 'de' ? [['校正 P', (r) => r.adj ?? '—']] : []),
          ['依据与备注', (r) => r.note],
        ]}
      />
    </section>
  )
}
function Methods({ m }) {
  const items = {
    分析方法: modes[m.mode] + ' · ' + speciesNames[m.species],
    基因集库: m.library.name + ' ' + m.library.version,
    来源: m.library.source,
    标识符版本: m.idSnapshot,
    背景定义: m.backgroundType + ' · N = ' + m.N,
    集合大小: m.minSize + ' – ' + m.maxSize + '（与背景或排名求交后）',
    多重检验: '对本轮 ' + m.tested + ' 项统一做 Benjamini–Hochberg 校正，阈值 ' + m.alpha,
    数据来源: m.inputName,
    '数据库 SHA-256': m.library.sha256,
    ...m.parameters,
  }
  return (
    <section className="pl-card pl-pad pl-methods">
      <h2>分析记录</h2>
      <p>
        {m.mode === 'gsea'
          ? '按分数降序，使用基因集置换得到同号经验 P 值，加一修正后统一做 BH 校正。这里的 BH 校正 P 值与经典 GSEA 软件给出的汇总 FDR 估计不同。'
          : '单侧超几何检验计算观察到当前命中数或更多的概率。富集倍数等于命中比例除以背景比例。所有符合大小条件的集合均参与校正，包括零命中项。'}
      </p>
      <dl>
        {Object.entries(items)
          .filter(([, v]) => v !== '' && v != null)
          .map(([k, v]) => (
            <React.Fragment key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </React.Fragment>
          ))}
      </dl>
      {m.library.id.startsWith('go-') && (
        <p>© Gene Ontology Consortium · CC BY 4.0 · DOI {m.library.doi}。按 is_a 和 part_of 关系累积祖先注释。</p>
      )}
      <p>通路间可能共享大量基因。富集反映统计关联，仅凭这些结果无法判断通路激活、抑制或因果关系。</p>
    </section>
  )
}
function Compare({ a, b, clear, ranked, onGene }) {
  const ids = new Set(a.genes)
  const shared = b.genes.filter((g) => ids.has(g))
  const union = ids.size + b.genes.length - shared.length
  const same = a.id === b.id,
    valid = !ranked || a.direction === b.direction
  return (
    <section className="pl-compare">
      <div className="pl-row pl-wrap">
        <b className="pl-line">
          <Icon name="compare" />
          通路对比
        </b>
        <button className="pl-link" onClick={clear}>
          结束对比
          <Icon name="cross" size={13} />
        </button>
      </div>
      <div className="pl-compare-title">
        <b>A</b>
        {a.name}
      </div>
      {same ? (
        <small>已固定 A，点击图中其他条目比较{ranked ? '同向核心' : '命中'}基因。</small>
      ) : (
        <>
          <div className="pl-compare-title">
            <b>B</b>
            {b.name}
          </div>
          {valid ? (
            <>
              <div
                className="pl-overlap"
                role="img"
                aria-label={
                  '仅 A ' +
                  (a.hits - shared.length) +
                  '，共有 ' +
                  shared.length +
                  '，仅 B ' +
                  (b.hits - shared.length)
                }
              >
                {[a.hits - shared.length, shared.length, b.hits - shared.length].map((n, i) => (
                  <span key={i} style={{ width: (100 * n) / union + '%' }} />
                ))}
              </div>
              <div className="pl-key">
                <span>仅 A {a.hits - shared.length}</span>
                <span>共有 {shared.length}</span>
                <span>仅 B {b.hits - shared.length}</span>
              </div>
              <small>
                Jaccard 相似度　
                <b>
                  {shared.length} / {union} · {((shared.length / union) * 100).toFixed(1)}%
                </b>
              </small>
              {shared.length > 0 && (
                <div className="pl-genes pl-shared">
                  {shared.map((g) => (
                    <button className="pl-chip" key={g} onClick={() => onGene(g)}>
                      {g}
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <small>两个条目富集方向不同，请选择同方向条目以比较核心基因。</small>
          )}
        </>
      )}
    </section>
  )
}
function Focus({ close, children, notice }) {
  const dialog = useRef(null)
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      aria-label="图表与条目详情"
      className="pl-focus"
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
    >
      {children}
      {notice && (
        <div role="status" className="pl-notice">
          <Icon name="check" />
          {notice}
        </div>
      )}
    </dialog>
  )
}
function Evidence({ row: r, m, onTrace, rows, pick, gene, onGene, onCompare, notify }) {
  const ranked = m.mode === 'gsea',
    url = sourceLink(m.library, r.id)
  const related = useMemo(() => neighbors(rows, r), [rows, r])
  const [all, set] = useState(false)
  return (
    <div className="pl-evidence">
      <div className="pl-row pl-wrap">
        <div className="pl-name">
          <h3>{r.name}</h3>
          {url ? (
            <a target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" href={url}>
              {r.id}
              <Icon name="link" size={12} />
            </a>
          ) : (
            <small>{r.id}</small>
          )}
        </div>
        <span className={r.q <= m.alpha ? 'pl-yes' : 'pl-no'}>
          {r.q <= m.alpha ? '显著' : '未达阈值'} · BH {fmt(r.q)}
        </span>
      </div>
      <div className="pl-stats">
        {(ranked
          ? [
              ['NES', fmt(r.nes)],
              ['ES', fmt(r.es)],
              ['集合大小', r.size],
              ['同号置换', r.sameSign],
              ['P', fmt(r.p)],
            ]
          : [
              ['命中比', r.hits + ' / ' + m.n],
              ['背景比', r.size + ' / ' + m.N],
              ['富集倍数', fmt(r.fold)],
              ['期望命中', fmt(r.expected)],
              ['P', fmt(r.p)],
            ]
        ).map(([k, v]) => (
          <span key={k}>
            {k} <b>{v}</b>
          </span>
        ))}
        {onCompare && (
          <button className="pl-link" onClick={onCompare}>
            <Icon name="compare" />
            加入对比
          </button>
        )}
        {ranked && (
          <button className="pl-link" onClick={onTrace}>
            查看曲线
            <Icon name="forward" size={13} />
          </button>
        )}
      </div>
      <div className="pl-genes">
        <strong>
          {ranked ? '核心基因' : '命中基因'} · {r.hits}
        </strong>{' '}
        {r.genes.slice(0, all ? r.hits : 14).map((g) => (
          <button
            className="pl-chip"
            aria-pressed={g === gene}
            key={g}
            title={'筛选包含 ' + g + ' 的条目'}
            onClick={() => onGene(g)}
          >
            {g}
          </button>
        ))}
        {r.hits > 14 && (
          <button className="pl-link" onClick={() => set(!all)}>
            {all ? '收起' : '展开 ' + r.hits + ' 个'}
          </button>
        )}
      </div>
      {r.hits > 0 && (
        <div className="pl-gene-tools pl-row pl-wrap">
          <small>点击基因精确筛选</small>
          <button
            className="pl-link"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(r.genes.join('\n'))
                notify('已复制 ' + r.hits + ' 个基因')
              } catch {
                notify('剪贴板不可用，请从 Excel 提取基因')
              }
            }}
          >
            <Icon name="copy" size={13} />
            复制基因
          </button>
        </div>
      )}
      {related.length > 0 && (
        <details className="pl-related">
          <summary>
            相似条目 <Icon name="down" size={14} />
          </summary>
          <small>
            按当前筛选结果中{ranked ? '同向核心' : '命中'}基因的交集数除以并集数排序。相似度只用于比较。
          </small>
          {related.map(({ item, score }) => (
            <button key={item.id} onClick={() => pick(item)}>
              <span>{item.name}</span>
              <b>{(score * 100).toFixed(1)}%</b>
            </button>
          ))}
        </details>
      )}
    </div>
  )
}
export function Results({ result, demo, report, busy, error, notify, notice }) {
  const { meta: m, rows, ranked } = result
  const [view, setView] = useState('overview'),
    [kind, setKind] = useState('bubble'),
    [top, setTop] = useState(10),
    [term, setTerm] = useState(''),
    [filter, setFilter] = useState('hits'),
    [sort, setSort] = useState('q'),
    [chosen, select] = useState(''),
    [direction, dir] = useState('all')
  const wrap = useRef(null)
  const [enlarged, enlarge] = useState(false)
  const [plotWidth, measure] = useState(null)
  const [zoom, setZoom] = useState('fit')
  const expandButton = useRef(null)
  const restoreFocus = useRef(false)
  const [metric, setMetric] = useState('fold')
  const [threshold, setThreshold] = useState(0.7)
  const [gene, setGene] = useState('')
  const [anchor, setAnchor] = useState(null)
  const detail = useRef(null),
    pane = useRef(null)
  const [reduce, setReduce] = useState(false)
  const active = Boolean(term || gene || filter !== 'hits' || direction !== 'all' || sort !== 'q' || reduce)
  function reset(range = 'hits') {
    setTerm('')
    setGene('')
    setFilter(range)
    dir('all')
    setSort('q')
    select('')
    setReduce(false)
  }
  function byGene(id) {
    setGene(id === gene ? '' : id)
    setTerm('')
    pane.current?.scrollIntoView({ block: 'nearest' })
  }
  function summary(i) {
    if (i < 2) setView(i === 0 ? 'audit' : 'methods')
    else {
      reset(i === 2 ? 'all' : 'sig')
      setView('table')
    }
  }
  const network = kind === 'network'
  const limit = network ? Math.min(20, top) : top
  const filtered = useMemo(() => {
    const s = term.toLowerCase().trim()
    const a = rows.filter(
      (r) =>
        (!gene || r.genes.includes(gene)) &&
        (filter === 'all' || r.hits > 0) &&
        (filter !== 'sig' || r.q <= m.alpha) &&
        (direction === 'all' || r.direction === direction) &&
        (!s ||
          r.name.toLowerCase().includes(s) ||
          r.id.toLowerCase().includes(s) ||
          r.genes.some((g) => g.toLowerCase().includes(s))),
    )
    if (sort === 'effect')
      a.sort((a, b) => (ranked ? Math.abs(b.nes || 0) - Math.abs(a.nes || 0) : b.fold - a.fold))
    if (sort === 'hits') a.sort((a, b) => b.hits - a.hits)
    return a
  }, [term, filter, sort, direction, rows, gene, m.alpha, ranked])
  const { retained: visible, skipped } = useMemo(
    () => distinctTop(filtered, limit, reduce),
    [filtered, limit, reduce],
  )
  const selected = filtered.find((r) => r.id === chosen) || visible[0]
  function pick(r) {
    select(r.id)
    if (!r.hits) setAnchor(null)
    if (view === 'table') setView('overview')
  }
  const chart =
    selected && selected.hits && !visible.includes(selected) ? [...visible.slice(0, limit - 1), selected] : visible
  const title = demo ? '示例数据' : '本次结果'
  const show = Boolean(chart.length && selected?.hits)
  useEffect(() => {
    if (enlarged) restoreFocus.current = true
    else if (restoreFocus.current) {
      restoreFocus.current = false
      const target = expandButton.current?.disabled ? pane.current?.querySelector('input') : expandButton.current
      target?.focus({ preventScroll: true })
    }
  }, [enlarged])
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => measure(Math.round(entry.contentRect.width)))
    observer.observe(el)
    return () => observer.disconnect()
  }, [show, enlarged, kind, view])
  const narrow = plotWidth != null && plotWidth < 695
  const slim = narrow && zoom === 'fit' && (kind === 'bubble' || kind === 'bar')
  const presentation = zoom === 'fit' ? '100%' : Number(zoom) * (network ? 9 : 8.96) + 'px'
  const stem = 'PathwayLens-' + m.mode + '-' + m.library.id
  const cols = [
    [
      '条目',
      (r) => (
        <button className="pl-table-link" onClick={() => pick(r)}>
          {r.name}
          <small>{r.id}</small>
        </button>
      ),
    ],
    ['集合大小', (r) => r.size],
    [ranked ? '核心数' : '命中数', (r) => r.hits],
    ...(ranked
      ? [
          ['ES', (r) => fmt(r.es)],
          ['NES', (r) => fmt(r.nes)],
        ]
      : [['富集倍数', (r) => fmt(r.fold)]]),
    ['P', (r) => fmt(r.p)],
    ['BH 校正 P', (r) => <b className={r.q <= m.alpha ? 'pl-good' : ''}>{fmt(r.q)}</b>],
  ]
  const plot = (
    <section className={'pl-card pl-out' + (enlarged ? ' pl-expanded' : '')}>
      {enlarged && (
        <div className="pl-row pl-focusbar">
          <div className="pl-line">
            <Icon name="plot" size={19} />
            <h2>
              {m.library.name} · {modes[m.mode]}
            </h2>
            <small>
              {speciesNames[m.species]} · {title}
            </small>
          </div>
          <button className="pl-btn" onClick={() => enlarge(false)} aria-label="退出放大">
            <Icon name="cross" />
            退出放大 <kbd>Esc</kbd>
          </button>
        </div>
      )}
      <div className="pl-row pl-wrap pl-tools" ref={pane}>
        <div className="pl-search">
          <Icon name="search" />
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="搜索条目、ID 或基因"
            aria-label="搜索结果"
          />
          {term && (
            <button aria-label="清除搜索" onClick={() => setTerm('')}>
              <Icon name="cross" size={14} />
            </button>
          )}
        </div>
        <div className="pl-line pl-wrap">
          {ranked && (
            <select value={direction} onChange={(e) => dir(e.target.value)} aria-label="富集方向">
              <option value="all">双向</option>
              <option value="positive">正向</option>
              <option value="negative">负向</option>
            </select>
          )}
          <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="条目范围">
            <option value="hits">有命中</option>
            <option value="sig">仅显著</option>
            <option value="all">全部检验</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="排序">
            <option value="q">按 BH ↑</option>
            <option value="effect">{ranked ? '按 |NES| ↓' : '按倍数 ↓'}</option>
            <option value="hits">按数量 ↓</option>
          </select>
          {view === 'overview' ? (
            kind !== 'trace' && (
              <select aria-label="显示条数" onChange={(e) => setTop(+e.target.value)} value={limit}>
                {[5, 10, 15, 20, ...(network ? [] : [30])].map((k) => (
                  <option value={k} key={k}>
                    Top {k}
                  </option>
                ))}
              </select>
            )
          ) : (
            <button
              className="pl-btn"
              disabled={!!busy || !filtered.length}
              onClick={() => report('csv', filtered)}
            >
              <Icon name="save" />
              筛选 CSV
            </button>
          )}
        </div>
      </div>
      {active && (
        <div className="pl-condition pl-line pl-wrap">
          {gene && (
            <button className="pl-chip" onClick={() => setGene('')} title="移除精确基因筛选">
              {ranked ? '核心' : '命中'}基因 · {gene}
              <Icon name="cross" size={13} />
            </button>
          )}
          <span role="status">
            筛选后 {nstr(filtered.length)} / {nstr(m.tested)} 项
          </span>
          <button className="pl-link" onClick={() => reset()}>
            <Icon name="undo" size={13} />
            重置筛选
          </button>
        </div>
      )}
      {view === 'table' ? (
        <Page
          key={[filter, term, sort, direction, gene].join('|')}
          items={filtered}
          columns={cols}
          onPick={pick}
          selected={selected}
        />
      ) : (
        <div className="pl-workbench">
          <div className="pl-canvas">
            <div className="pl-row pl-wrap pl-plotbar">
              <Switch
                label="图形"
                map={{
                  bubble: '气泡图',
                  bar: '条形图',
                  matrix: '基因矩阵',
                  network: '通路网络',
                  ...(ranked ? { trace: '富集曲线' } : {}),
                }}
                icons={{ bubble: 'plot', bar: 'bar', matrix: 'matrix', network: 'network', trace: 'trace' }}
                value={kind}
                change={setKind}
              />
              <div className="pl-line">
                {(enlarged || narrow || zoom !== 'fit') && show && (
                  <select
                    aria-label="图表缩放"
                    className="pl-zoom"
                    title="调整屏幕上的图表大小"
                    value={zoom}
                    onChange={(e) => {
                      setZoom(e.target.value)
                      if (wrap.current) wrap.current.scrollLeft = 0
                    }}
                  >
                    <option value="fit">适应宽度</option>
                    {[75, 100, 125, 150, 200].map((level) => (
                      <option key={level} value={level}>
                        {level}%
                      </option>
                    ))}
                  </select>
                )}
                {['svg', 'png'].map((f) => (
                  <button
                    key={f}
                    className="pl-link"
                    title={f === 'svg' ? '保存矢量图' : '保存三倍分辨率位图'}
                    disabled={!show}
                    onClick={() =>
                      savePlot(wrap.current?.querySelector('svg'), f, stem + '-' + kind)
                        .then(() => notify('已请求下载 ' + f.toUpperCase()))
                        .catch((e) => {
                          if (enlarged) enlarge(false)
                          error(e.message)
                        })
                    }
                  >
                    <Icon name="save" size={14} />
                    {f.toUpperCase()}
                  </button>
                ))}
                {!enlarged && (
                  <button
                    ref={expandButton}
                    aria-label="放大图表"
                    title="放大图表与详情"
                    className="pl-icon"
                    onClick={() => enlarge(true)}
                    disabled={!show}
                  >
                    <Icon name="expand" />
                  </button>
                )}
              </div>
            </div>
            {show ? (
              <>
                <div
                  className={'pl-plot' + (zoom === 'fit' ? '' : ' pl-zoomed') + (slim ? ' pl-slim' : '')}
                  key={kind}
                  ref={wrap}
                  style={{ '--pl-chart-width': presentation }}
                >
                  {network ? (
                    <Network rows={chart} meta={m} selected={selected} onPick={pick} threshold={threshold} />
                  ) : (
                    <Plot
                      kind={kind}
                      rows={chart}
                      meta={m}
                      ranked={ranked}
                      selected={selected}
                      onPick={pick}
                      metric={metric}
                      slim={slim}
                    />
                  )}
                </div>
                <div className="pl-hint">
                  {narrow && !slim && zoom === 'fit' && (
                    <div className="pl-pan-hint">需要看细节时，可在图上方切到 100% 并横向滚动。</div>
                  )}
                  {zoom !== 'fit' && plotWidth != null && parseFloat(presentation) > plotWidth && (
                    <div className="pl-pan-hint">横向滚动查看完整图表，导出保留全图。</div>
                  )}
                  <div className="pl-row pl-wrap">
                    {kind === 'bubble' && !ranked ? (
                      <label className="pl-line">
                        横轴
                        <select aria-label="气泡图横轴" value={metric} onChange={(e) => setMetric(e.target.value)}>
                          <option value="fold">富集倍数</option>
                          <option value="ratio">命中比例</option>
                        </select>
                      </label>
                    ) : network ? (
                      <label className="pl-line">
                        相似度 ≥{' '}
                        <input
                          type="range"
                          min="0.05"
                          max="1"
                          step="0.05"
                          aria-label="网络相似度阈值"
                          value={threshold}
                          onChange={(e) => setThreshold(+e.target.value)}
                        />
                        <b>{Math.round(threshold * 100)}%</b>
                      </label>
                    ) : (
                      <span>
                        {kind === 'trace'
                          ? '移动查看分数，点击固定，再点解除'
                          : kind === 'matrix'
                            ? '色块表示基因归属'
                            : '选择条目查看命中详情'}
                      </span>
                    )}
                    {kind !== 'trace' && (
                      <label className="pl-line">
                        <input
                          type="checkbox"
                          checked={reduce}
                          onChange={(e) => {
                            setReduce(e.target.checked)
                            select('')
                          }}
                        />
                        精简相似条目
                      </label>
                    )}
                    {selected && !enlarged && (
                      <button
                        className="pl-link"
                        onClick={() => detail.current?.scrollIntoView({ block: 'nearest' })}
                      >
                        查看条目详情
                        <Icon name="down" size={13} />
                      </button>
                    )}
                  </div>
                  {selected && !visible.includes(selected) && selected.hits > 0 && (
                    <div>图中保留了当前选择，替换最后一项。</div>
                  )}
                  {reduce && kind !== 'trace' && (
                    <div>
                      按排序跳过与已选{ranked ? '同向核心' : '命中'}基因 Jaccard 相似度 ≥ 70% 的条目。本图跳过{' '}
                      {skipped} 项，检验和校正保持不变。
                      {network && threshold >= 0.7 && '如需查看相似条目之间的连线，请关闭精简或调低阈值。'}
                    </div>
                  )}
                  {kind === 'trace' && (
                    <label className="pl-line pl-trace-select">
                      条目
                      <select
                        aria-label="曲线条目"
                        value={selected?.id}
                        onChange={(e) => pick(chart.find((x) => x.id === e.target.value))}
                      >
                        {chart.map((r) => (
                          <option value={r.id} key={r.id}>
                            {r.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                </div>
              </>
            ) : (
              <div className="pl-nothing">
                {selected && !selected.hits ? (
                  <>
                    <p>所选条目没有命中基因，已保留统计详情。</p>
                    {chart.length > 0 && (
                      <button className="pl-link" onClick={() => select('')}>
                        返回有命中的条目
                      </button>
                    )}
                  </>
                ) : !m.tested ? (
                  '没有集合通过大小筛选。请核对背景和集合范围。'
                ) : filter === 'sig' ? (
                  '当前筛选下没有显著条目。'
                ) : (
                  '没有符合筛选的命中项。'
                )}
              </div>
            )}
          </div>
          {selected && (
            <div className="pl-details" ref={detail}>
              {anchor && (
                <Compare a={anchor} b={selected} clear={() => setAnchor(null)} ranked={!!ranked} onGene={byGene} />
              )}
              <Evidence
                key={selected.id}
                row={selected}
                m={m}
                rows={filtered}
                pick={pick}
                onTrace={() => {
                  setKind('trace')
                  pane.current?.scrollIntoView({ block: 'nearest' })
                }}
                onGene={byGene}
                gene={gene}
                onCompare={!anchor && selected.hits ? () => setAnchor(selected) : null}
                notify={notify}
              />
            </div>
          )}
        </div>
      )}
    </section>
  )
  return (
    <>
      <div className="pl-row pl-wrap pl-context">
        <div className="pl-line pl-wrap">
          <span className={'pl-kind ' + (demo ? 'pl-demo' : '')}>{title}</span>
          <b>
            {speciesNames[m.species]} · {m.library.name}
          </b>
          <span>
            {modes[m.mode]}　/　{m.minSize}–{m.maxSize} 个基因
          </span>
        </div>
        <button className="pl-xlsx" disabled={!!busy} onClick={() => report('xlsx')}>
          <Icon name="save" />
          导出 Excel
        </button>
      </div>
      <Summary m={m} go={summary} />
      <nav className="pl-nav">
        {Object.entries({
          overview: ['富集图', 'plot'],
          table: ['结果表', 'table'],
          audit: ['输入核对', 'audit'],
          methods: ['分析记录', 'clock'],
        }).map(([v, [t, icon]]) => (
          <button aria-pressed={v === view} key={v} onClick={() => setView(v)}>
            <Icon name={icon} size={16} />
            {t}
          </button>
        ))}
      </nav>
      {view === 'audit' ? (
        <Audit result={result} />
      ) : view === 'methods' ? (
        <Methods m={m} />
      ) : enlarged ? (
        <Focus close={() => enlarge(false)} notice={notice}>
          {plot}
        </Focus>
      ) : (
        plot
      )}
      {m.warnings.length > 0 && (
        <div className="pl-notes">
          <b>解读提示</b>
          {m.warnings.map((w, i) => (
            <p key={i}>{w}</p>
          ))}
        </div>
      )}
    </>
  )
}
