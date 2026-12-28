import React, { useRef, useState, useEffect } from 'react'
import { catalog, defaults, speciesNames } from './core.js'
import { demo } from './examples.js'

export function Icon({ name, size = 16 }) {
  const paths = {
    panel: 'M3 4h18v16H3zM10 4v16m6-11-3 3 3 3',
    layout: 'M3 4h18v16H3zM10 4v16m4-11 3 3-3 3',
    trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
    shield: 'M12 2 4 5v6c0 5 3 8 8 11 5-3 8-6 8-11V5zM8.5 11.5l2.5 2.5 4.5-5',
    dna: 'M4 3c0 9 16 9 16 18M20 3c0 9-16 9-16 18M6 7h12M8 10h8M6 17h12M8 14h8M5 4h14M5 20h14',
    network:
      'M12 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM19 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM11 7 6 16m7-9 5 9M7.5 18.5h9',
    expand: 'M4 10V4h6M14 4h6v6M4 14v6h6M14 20h6v-6',
    bar: 'M4 3v18M8 5h12v2H8zM8 11h8v2H8zM8 17h5v2H8z',
    matrix: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    trace: 'M3 19h18M3 15 7 6l3 5 3-7 4 9 4-3',
    audit: 'M14 20H4V4h12v4m-9 0h4m-4 4h2m-2 4h2M20 14a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm-1 3 3 4',
    target: 'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5m0 5 8-8m-3.5 3.5V4L20 1v3h3l-3 3.5Z',
    compare: 'M12 8a6 6 0 1 1 0 8 6 6 0 1 1 0-8zm0 0a6 6 0 0 1 0 8 6 6 0 0 1 0-8z',
    right: 'M4 12h16m-6-6 6 6-6 6',
    sliders:
      'M4 4h6m4 0h6M4 12h11m4 0h1M4 20h1m4 0h11M14 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M19 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M9 20a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
    copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
    pin: 'M9 3h10m-1 0-1 9 3 4H6l3-4 1-9m3 13v5',
    load: 'M12 16V3m-5 5 5-5 5 5M4 14v6h16v-6',
    save: 'M12 3v13m-5-5 5 5 5-5M4 15v5h16v-5',
    run: 'm8 5 11 7-11 7z',
    info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 16v-5m0-4v.2',
    cross: 'M6 6l12 12M18 6 6 18',
    down: 'm6 9 6 6 6-6',
    search: 'M17 10.5A6.5 6.5 0 1 1 4 10.5a6.5 6.5 0 0 1 13 0Zm-2 4.5 6 6',
    check: 'M4 12l5 5L20 6',
    settings: 'M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zM13 15h4v4h-4z',
    plot: 'M4 4v16h16M9 10a1 1 0 1 1 0 .01M14 15a1.5 1.5 0 1 1 0 .01M18 7a2 2 0 1 1 0 .01',
    stack: 'm3 7 9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4',
    undo: 'M5 12a7 7 0 1 1 2 5M5 5v7h7',
    table: 'M3 4h18v16H3zM3 10h18M3 15h18M10 4v16',
    link: 'M13 4h7v7M20 4 9 15M10 5H4v15h15v-6',
    back: 'M15 6l-6 6 6 6',
    forward: 'M9 6l6 6-6 6',
    stop: 'M6 6h12v12H6z',
    clock: 'M12 7v5l3 2M3 12a9 9 0 1 0 9-9 9 9 0 0 0-8 5M3 3v6h6',
  }
  return (
    <svg
      width={size}
      height={size}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
export function Switch({ map, value, change, label, icons }) {
  return (
    <div className="pl-switch" role="group" aria-label={label}>
      {Object.entries(map).map(([key, title]) => (
        <button
          key={key}
          aria-pressed={value === key}
          onClick={() => {
            if (value !== key) change(key)
          }}
        >
          {icons && <Icon name={icons[key]} size={15} />}
          {title}
        </button>
      ))}
    </div>
  )
}
function Port({ label, value, placeholder, type, onValue, error }) {
  const i = useRef(null)
  const [over, hover] = useState(false)
  const upload = type === 'gmt' ? '导入 GMT' : type === 'input' ? '导入文件' : '导入背景'
  const gmt = type === 'gmt'
  const pending = useRef(null)
  // Reject a stale read if the input or configuration changed during file loading.
  useEffect(() => {
    return () => {
      pending.current = null
    }
  }, [onValue])
  async function read(files) {
    if (!files?.length) return
    const request = {}
    pending.current = request
    if (files.length !== 1) return error('请每次导入一个文件。')
    const f = files[0]
    if (
      !f.size ||
      f.size > (gmt ? 24 : 12) * 1048576 ||
      !(gmt ? /\.gmt$/i : /\.(csv|tsv|txt|xlsx|rnk)$/i).test(f.name)
    )
      return error(gmt ? '请选择非空 GMT（≤ 24 MiB）。' : '请选择 12 MiB 以内的 TXT、CSV、TSV、RNK 或 XLSX。')
    try {
      const bytes = new Uint8Array(await f.arrayBuffer())
      if (pending.current === request) onValue({ bytes, name: f.name })
    } catch {
      if (pending.current === request) error('无法读取文件，请检查是否已在本机保存。')
    }
  }
  return (
    <div
      className={'pl-input' + (over ? ' pl-drag' : '')}
      onDragOver={(e) => {
        if (e.dataTransfer.types.includes('Files')) {
          e.preventDefault()
          e.dataTransfer.dropEffect = 'copy'
          hover(true)
        }
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) hover(false)
      }}
      onDrop={(e) => {
        hover(false)
        if (e.dataTransfer.types.includes('Files')) {
          e.preventDefault()
          e.stopPropagation()
          read(e.dataTransfer.files)
        }
      }}
    >
      <div className="pl-row pl-line">
        <b>{label}</b>
        <input
          aria-label={upload === '导入文件' ? '基因表文件' : upload + '文件'}
          type="file"
          ref={i}
          style={{ display: 'none' }}
          accept={gmt ? '.gmt' : '.txt,.csv,.tsv,.xlsx,.rnk'}
          onChange={(e) => {
            read(e.target.files)
            e.target.value = ''
          }}
        />
        <button type="button" className="pl-link" onClick={() => i.current.click()}>
          <Icon name="load" size={14} />
          {value?.name ? '更换' : upload}
        </button>
      </div>
      {value?.name ? (
        <div className="pl-file">
          <Icon name="table" size={19} />
          <span>{value.name}</span>
          <button aria-label={'移除' + label} onClick={() => onValue(gmt ? undefined : { text: '' })}>
            <Icon name="cross" />
          </button>
        </div>
      ) : gmt ? (
        <small>导入或拖入 GMT，按编号区分大小写。</small>
      ) : (
        <textarea
          rows={type === 'input' ? 6 : 3}
          spellCheck={false}
          aria-label={label}
          placeholder={placeholder}
          value={value?.text || ''}
          onChange={(e) => onValue({ text: e.target.value })}
        />
      )}
      {over && (
        <div className="pl-drop">
          <Icon name="load" size={23} />
          松开导入{label}
        </div>
      )}
    </div>
  )
}
const labels = { ora: '基因列表', de: '差异表', gsea: '预排序' }
const help = {
  ora: '支持 Symbol、Entrez、Ensembl、UniProt 等。可用空格、逗号或换行分隔。',
  de: '完整差异表需含基因、log2 倍数变化和校正 P 值。通过映射且有校正 P 值的行构成背景。',
  gsea: '每行一个基因和有符号分数，使用完整排名。相同基因须先合并。',
}
const names = { 'GO BP': 'GO 生物过程', 'GO MF': 'GO 分子功能', 'GO CC': 'GO 细胞组分' }
export function Controls({
  job,
  edit,
  run,
  cancel,
  busy,
  error,
  changeMode,
  switchBackground,
  forget,
  clearSaved,
  previous,
  restore,
  folded,
  toggle,
}) {
  const { input, opts: o, gmt, background } = job
  const { species, mode, library } = o,
    custom = species === 'custom'
  const opt = (obj) => edit({ ...job, opts: { ...o, ...obj } })
  const change = (k, v) => edit({ ...job, [k]: v })
  const [confirm, setConfirm] = useState(false)
  useEffect(() => setConfirm(false), [job, folded])
  const clear = () => {
    clearSaved()
    edit({
      opts: {
        ...o,
        geneColumn: '',
        scoreColumn: '',
        sheet: '',
        adjColumn: '',
        fcColumn: '',
        backgroundColumn: '',
        backgroundSheet: '',
      },
      input: { text: '' },
    })
  }
  function field(k, label, type = 'number', p = {}) {
    return (
      <label>
        {label}
        <input
          type={type}
          aria-label={label}
          step={type === 'number' ? 'any' : undefined}
          {...p}
          value={o[k] ?? ''}
          onChange={(e) =>
            opt({ [k]: type === 'number' && e.target.value !== '' ? Number(e.target.value) : e.target.value })
          }
        />
      </label>
    )
  }
  const port = (key, v, label, placeholder) => (
    <Port
      type={key}
      value={v}
      label={label}
      placeholder={placeholder}
      onValue={(x) => change(key, x)}
      error={error}
    />
  )
  const info = catalog.find((c) => c.id === library)
  const method = <Switch map={labels} value={mode} label="分析方法" change={changeMode} />
  const actions = (
    <div className="pl-line pl-input-actions">
      {previous && (previous.input?.text || previous.input?.name || previous.background || previous.gmt) ? (
        <button className="pl-link" onClick={() => restore(previous)}>
          返回我的输入
        </button>
      ) : (
        <button className="pl-link" onClick={() => edit(demo(mode, species), true)}>
          载入示例
        </button>
      )}
      <i />
      <button
        className="pl-muted"
        title={previous ? '清空当前方法的示例和草稿' : '清空当前方法的输入'}
        onClick={clear}
      >
        清空
      </button>
      {toggle && !folded && (
        <button
          className="pl-icon pl-toggle"
          aria-label="收起分析设置"
          title="收起设置，扩大图表区域"
          onClick={toggle}
        >
          <Icon name="panel" size={16} />
        </button>
      )}
    </div>
  )
  if (folded)
    return (
      <aside className="pl-card pl-toolbar pl-row pl-wrap">
        <button className="pl-btn" onClick={toggle} aria-expanded="false" aria-label="展开分析设置">
          <Icon name="sliders" />
          分析设置
          <Icon name="down" size={13} />
        </button>
        {method}
        {actions}
      </aside>
    )
  return (
    <aside className="pl-controls pl-card">
      <div className="pl-row pl-line">
        <h2 className="pl-line">
          <Icon name="sliders" size={18} />
          分析设置
        </h2>
        {actions}
      </div>
      {method}
      <div className="pl-split pl-species">
        <label>
          物种
          <select
            aria-label="物种"
            value={species}
            onChange={(e) => {
              const s = e.target.value
              if (job.demo) return edit(demo(mode, s), true)
              edit({
                ...job,
                gmt: undefined,
                opts: {
                  ...o,
                  species: s,
                  library:
                    s === 'custom'
                      ? 'custom'
                      : (custom ? 'reactome' : library.split('-').slice(0, -1).join('-')) + '-' + s,
                },
              })
            }}
          >
            {Object.entries(speciesNames).map(([s, n]) => (
              <option key={s} value={s}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label>
          基因集库
          <select
            aria-label="基因集库"
            value={library}
            disabled={custom}
            onChange={(e) => opt({ library: e.target.value })}
          >
            {custom ? (
              <option value="custom">自定义 GMT</option>
            ) : (
              catalog
                .filter((c) => c.species === species)
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {names[c.name] || c.name}
                  </option>
                ))
            )}
          </select>
        </label>
      </div>
      {info && (
        <small className="pl-lib">
          <Icon name="stack" size={14} />
          {info.name} {info.version} · {info.terms.toLocaleString('en-US')} 个集合
        </small>
      )}
      {custom && port('gmt', gmt, '自定义库')}
      <div>
        {port(
          'input',
          input,
          { ora: '输入基因', de: '差异表达全表', gsea: '基因与排名分数' }[mode],
          { ora: '粘贴基因编号，或导入表格', de: 'gene\tlog2FoldChange\tpadj', gsea: 'gene\tscore' }[mode],
        )}
        <small>{help[mode]} 可拖入 CSV、TSV、TXT、XLSX 或 RNK。</small>
      </div>
      {mode === 'ora' && (
        <div>
          <label>
            背景基因
            <select
              aria-label="背景基因"
              value={background ? 'custom' : 'library'}
              onChange={(e) => switchBackground(e.target.value === 'custom')}
            >
              <option value="library">所选库的全部已注释基因</option>
              <option value="custom">自定义 · 全部可测基因</option>
            </select>
          </label>
          {background ? (
            <div style={{ marginTop: 10 }}>{port('background', background, '可测背景', '包含所有测得的基因')}</div>
          ) : (
            <small>建议使用实验中全部可测基因作背景。</small>
          )}
        </div>
      )}
      {mode === 'de' && (
        <>
          <Switch
            label="筛选方向"
            value={o.direction}
            map={{ up: '上调', down: '下调', both: '合并' }}
            change={(direction) => opt({ direction })}
          />
          <div className="pl-split">
            {field('absFC', '|log₂FC| ≥')}
            {field('adjP', '校正 P ≤')}
          </div>
        </>
      )}
      {mode === 'gsea' && (
        <div className="pl-split">
          {field('permutations', '置换次数')}
          {field('seed', '随机种子')}
        </div>
      )}
      <details
        onToggle={(e) => {
          if (!e.currentTarget.open) setConfirm(false)
        }}
      >
        <summary>
          <Icon name="settings" />
          参数与列名
          <Icon name="down" size={14} />
        </summary>
        <div className="pl-split">
          {field('minSize', '最小集合')}
          {field('maxSize', '最大集合')}
          {field('alpha', 'BH 阈值')}
          {mode === 'gsea' ? field('weight', '权重指数') : null}
        </div>
        <div className="pl-split">
          {field('geneColumn', '基因列', 'text', { placeholder: '自动识别' })}
          {field('sheet', '工作表', 'text', { placeholder: '第一张' })}
          {mode === 'gsea' && field('scoreColumn', '分数列', 'text', { placeholder: 'score' })}
          {mode === 'de' && (
            <>
              {field('fcColumn', '倍数变化列', 'text', { placeholder: 'log2FC' })}
              {field('adjColumn', '校正 P 列', 'text', { placeholder: 'padj' })}
            </>
          )}
          {background && (
            <>
              {field('backgroundColumn', '背景列', 'text', { placeholder: 'gene' })}
              {field('backgroundSheet', '背景工作表', 'text', { placeholder: '第一张' })}
            </>
          )}
        </div>
        <button
          className="pl-link"
          onClick={() => edit({ ...job, opts: { ...defaults, species, library, mode } }, job.demo)}
        >
          恢复默认参数
        </button>
        <div className="pl-clear-all">
          {confirm ? (
            <div role="group" aria-label="清除会话数据确认">
              <small>将清除三种方法的全部输入、背景和上次结果。已下载的文件会保留。</small>
              <div className="pl-row">
                <button type="button" className="pl-btn" onClick={() => setConfirm(false)}>
                  取消
                </button>
                <button type="button" className="pl-btn pl-confirm" onClick={forget}>
                  确认清除
                </button>
              </div>
            </div>
          ) : (
            <button type="button" className="pl-muted" onClick={() => setConfirm(true)}>
              <Icon name="trash" size={14} />
              清除会话数据
            </button>
          )}
        </div>
      </details>
      <div className="pl-launch">
        <button
          title="Ctrl + Enter 或 ⌘ + Enter"
          aria-keyshortcuts="Control+Enter Meta+Enter"
          className="pl-primary pl-run"
          disabled={busy === 'export'}
          onClick={busy ? cancel : () => run(job)}
        >
          <Icon name={busy ? 'stop' : 'run'} size={18} />
          {busy === 'run' ? '取消分析' : busy ? '正在导出…' : '运行分析'}
        </button>
      </div>
    </aside>
  )
}
