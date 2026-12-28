import React, { useEffect, useRef, useState } from 'react'
import { Controls, Icon } from './controls.jsx'
import { Results, save } from './results.jsx'
import { demo } from './examples.js'
import { remember, switchDraft, toggleBackground, forgetAll } from './drafts.js'
import { catalog, modes } from './core.js'
import style from './ui.css'
import logo from '../assets/icon.svg'

function Help({ close }) {
  const dialog = useRef(null)
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog className="pl-shade" ref={dialog} aria-label="操作与方法" onClick={close} onCancel={close}>
      <section className="pl-help" onClick={(e) => e.stopPropagation()}>
        <div className="pl-line pl-row">
          <h2>PathwayLens · 0.1.2</h2>
          <button className="pl-icon" aria-label="关闭" autoFocus onClick={close}>
            <Icon name="cross" />
          </button>
        </div>
        <p>
          示例是人为构造的基因列表和分数，仅用于演示。点「清空」后粘贴自己的基因，或导入本机表格。多列表格请保留表头。输入和计算结果在当前面板的内存中，关闭
          DSH 前请导出。
        </p>
        <p>
          三种方法各自保留本次输入和参数。切换方法时不会把基因列表的背景带入其他分析。首次切换到没有草稿的方法，请载入适用的表格。「清空」仅重置当前输入，「参数与列名」中的「清除会话数据」可一并清除三份草稿和上次结果。
        </p>
        <h3>如何选方法</h3>
        <p>
          <b>基因列表</b>　单侧超几何
          ORA。已筛选的候选基因放在输入框，全部可测基因另放在背景中。默认使用该库所有成员的并集。列表重复项按标准符号去重。
        </p>
        <p>
          <b>差异表</b>　导入含 gene、log2FoldChange、padj 的完整差异表。缺失 padj
          的行排除。上调和下调可分别分析，每次独立校正。若表格经过显著性筛选，请改用基因列表并另附背景。
        </p>
        <p>
          <b>预排序</b>　输入 gene 和 score 两列。使用全部通过质控的基因，按分数降序。NES
          的符号表示靠近排名的哪一端。置换同大小基因集，同号经验 P 值经加一修正后进行 BH 校正。权重 0 为等权，1
          为按绝对分数加权。与经典 GSEA 汇总 FDR 定义不同。
        </p>
        <p>
          <b>结果</b>　BH
          校正包含全部达到大小条件的集合。Top、搜索和图形切换只影响展示。点击条目查看成员。气泡大小代表命中或核心基因数，颜色代表校正后显著性。矩阵是成员关系，不表示表达水平。
        </p>
        <h3>探索图表</h3>
        <p>
          悬停查看数值，点击图中条目查看基因。点击「放大图表」并排查看图和详情，按 Esc
          退出。选中一个条目并点「加入对比」，再点另一条目即可比较共同基因。点基因标签可精确筛选包含它的条目。
        </p>
        <p>
          网络只连接达到阈值的条目。相似度是命中基因交集数除以并集数，预排序只在同方向比较核心基因。连线不代表调控或因果。可在输入框拖放表格，用
          Ctrl + Enter 或 ⌘ + Enter 运行。
        </p>
        <h3>10 个离线库 · 2 个物种</h3>
        <table>
          <thead>
            <tr>
              <th>来源</th>
              <th>版本</th>
              <th>人</th>
              <th>小鼠</th>
            </tr>
          </thead>
          <tbody>
            {catalog
              .filter((c) => c.species === 'human')
              .map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.version}</td>
                  <td>{c.terms}</td>
                  <td>{catalog.find((d) => d.species === 'mouse' && c.name === d.name).terms}</td>
                </tr>
              ))}
          </tbody>
        </table>
        <p>
          单次选择一个库。自定义物种需导入 GMT，每行依次是集合
          ID、说明和基因标识符，使用制表符分隔。编号精确匹配，区分大小写。内置库使用 HGNC /
          MGI，优先现行符号，再匹配稳定编号与唯一别名。歧义项排除，不跨物种推断。
        </p>
        <p>
          基因表 ≤12 MiB，GMT ≤24 MiB。输入上限 10 万行。CSV、TSV 和文本请用 UTF-8。XLSX
          默认首表，公式和日期单元格需先核对。表格导出包含完整记录，PNG 和 SVG 保存当前视图。
        </p>
        <small>
          GO © Gene Ontology Consortium 2026-08-05 · DOI 10.5281/zenodo.21844811。小鼠标识来自 Mouse Genome
          Informatics, The Jackson Laboratory。GO、MGI 数据按 CC BY 4.0 使用，经筛选和合并。Reactome、WikiPathways
          与 HGNC 按 CC0 使用。详见 DATA.md。仅用于科研。
        </small>
      </section>
    </dialog>
  )
}

export function App({ store, load }) {
  const [job, setJob] = useState(() => store.job || demo())
  const [completed, setDone] = useState(store.completed)
  const [notice, setNotice] = useState('')
  const [compact, setCompact] = useState(false)
  const [open, setOpen] = useState(null)
  const timer = useRef(null)
  function notify(text) {
    setNotice(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setNotice(''), 2400)
  }
  const [busy, setBusy] = useState(''),
    [error, setError] = useState(''),
    [help, helpOpen] = useState(false)
  const current = useRef(null),
    root = useRef(null)
  const result = job === completed?.job ? completed.result : null
  const folded = Boolean(result && !(open ?? !compact))
  function cancel() {
    const prev = current.current
    current.current = null
    prev?.worker?.terminate()
    setBusy('')
  }
  function activate(updated, autoRun) {
    setNotice('')
    cancel()
    setError('')
    setJob(remember(store, updated))
    if (autoRun) run(updated)
  }
  function edit(next, isDemo = false) {
    activate({ ...next, demo: isDemo, untouched: false }, isDemo)
  }
  function changeMode(mode) {
    if (mode === job.opts.mode) return
    const next = switchDraft(store, job, mode)
    activate(next, next.demo)
    if (!next.demo && next.input && (next.input.text || next.input.name)) notify('已恢复该方法的输入与参数')
    root.current?.scrollTo({ top: 0 })
  }
  function forget() {
    setDone(undefined)
    activate(forgetAll(store, job), false)
    notify('已清除三种方法的会话输入和结果')
  }
  async function task(action, payload, finish) {
    cancel()
    const request = {}
    current.current = request
    setBusy(action)
    setError('')
    try {
      if (action === 'run') {
        const id = payload.job.opts.library
        const packed = {}
        if (id !== 'custom')
          await Promise.all(
            ['identities', id].map(async (k) => {
              packed[k] = await load(k)
            }),
          )
        payload.packed = packed
      }
      if (current.current !== request) return
      const url = URL.createObjectURL(new Blob([__PL_WORKER__], { type: 'text/javascript' }))
      let worker
      try {
        worker = new Worker(url)
      } finally {
        URL.revokeObjectURL(url)
      }
      request.worker = worker
      function finishTask(data) {
        if (current.current !== request) return
        cancel()
        if (data.error) return setError(data.error)
        try {
          finish(data)
        } catch (e) {
          setError(e.message)
        }
      }
      worker.onerror = (e) => finishTask({ error: e.message || '本机工作线程未启动，请检查 DSH 版本。' })
      worker.onmessage = (e) => finishTask(e.data)
      worker.postMessage(payload)
    } catch (e) {
      if (current.current === request) {
        cancel()
        setError(e.message)
      }
    }
  }
  function run(submitted, initial = false) {
    task('run', { job: submitted }, ({ result }) => {
      const done = { result, job: submitted }
      store.job = submitted
      store.completed = done
      setDone(done)
      if (!initial && root.current?.clientWidth <= 1120) {
        setOpen(null)
        root.current.scrollTo({ top: 0 })
      }
    })
  }
  function report(type, rows) {
    const name = 'PathwayLens-' + result.meta.mode + '-' + result.meta.library.id + '.' + type
    task('export', { export: type, result, rows }, ({ out }) => {
      save(
        out,
        name,
        type === 'csv'
          ? 'text/csv;charset=utf-8'
          : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      )
      notify('已请求下载 ' + type.toUpperCase())
    })
  }
  useEffect(() => {
    let lastCompact
    const observer = new ResizeObserver(([entry]) => {
      // The outer width does not change when a scrollbar appears.
      const compact = entry.target.getBoundingClientRect().width <= 1120
      if (compact === lastCompact) return
      lastCompact = compact
      setCompact(compact)
      setOpen(null)
    })
    observer.observe(root.current)
    if (!store.job) run(job, true)
    return () => {
      observer.disconnect()
      clearTimeout(timer.current)
      current.current?.worker?.terminate()
      current.current = null
    }
  }, [])
  return (
    <div
      ref={root}
      className="pl-app"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && help) helpOpen(false)
        if (
          !help &&
          !busy &&
          (e.ctrlKey || e.metaKey) &&
          e.key === 'Enter' &&
          !e.nativeEvent.isComposing &&
          !e.target.closest('dialog')
        ) {
          e.preventDefault()
          run(job)
        }
      }}
    >
      <style>{style}</style>
      <div className="pl-shell">
        <header className="pl-header pl-row">
          <svg className="pl-decoration" viewBox="0 0 660 84" fill="none" aria-hidden="true">
            <g stroke="#75bcfa" strokeWidth="1.2">
              <path d="M8 56 89 25 140 46 242 13 288 50 374 26 439 59 521 21 563 42 648 11M89 25 121 -10M140 46 159 95M242 13 303 -18M288 50 271 91M374 26 399 -18M439 59 488 91M521 21 485 -17M563 42 626 88" />
              <path
                opacity=".5"
                d="M8 -5 140 46 288 50 374 89M89 25 242 13 374 26 521 21 659 62M271 91 374 26 374 89 439 59 563 42"
              />
            </g>
            {[
              [89, 25, 4],
              [140, 46, 6],
              [242, 13, 4],
              [288, 50, 7],
              [374, 26, 4],
              [439, 59, 6],
              [521, 21, 5],
              [563, 42, 4],
            ].map(([x, y, r]) => (
              <g key={x}>
                <circle cx={x} cy={y} r={r + 4} fill="#bddeff" />
                <circle cx={x} cy={y} r={r} fill="#599ff8" stroke="#fff" strokeWidth="1.7" />
              </g>
            ))}
          </svg>
          <div className="pl-line pl-brand">
            <img src={logo} width="40" height="40" alt="" />
            <h1>
              Pathway<span>Lens</span>
            </h1>
            <i />
            <b>基因富集分析</b>
          </div>
          <div className="pl-line">
            <span className="pl-local">
              <Icon name="shield" size={16} />
              离线计算
            </span>
            <button className="pl-btn" onClick={() => helpOpen(true)}>
              <Icon name="info" />
              方法与版本
            </button>
          </div>
        </header>
        <div className={'pl-main' + (folded ? ' pl-folded' : '')}>
          <Controls
            job={job}
            edit={edit}
            run={run}
            cancel={cancel}
            busy={busy}
            error={setError}
            changeMode={changeMode}
            switchBackground={(enabled) => activate(toggleBackground(store, job, enabled), false)}
            forget={forget}
            clearSaved={() => {
              if (job.opts.mode === 'ora') delete store.backgroundMemory
            }}
            previous={job.demo ? store.drafts?.[job.opts.mode] : null}
            restore={(saved) => activate(saved, false)}
            folded={folded}
            toggle={
              result
                ? () => {
                    setOpen(folded)
                    root.current?.scrollTo({ top: 0 })
                  }
                : null
            }
          />
          <main className="pl-results">
            {error && (
              <div className="pl-error" role="alert">
                {error}
              </div>
            )}
            {busy && (
              <div className="pl-progress" role="status">
                <span />
                {busy === 'run' ? '正在核对输入并计算富集结果…' : '正在整理报告…'}
              </div>
            )}
            {result ? (
              <Results
                key={result.meta.parameters.inputSha256 + result.meta.library.id + result.meta.mode}
                result={result}
                demo={result.meta.example}
                report={report}
                notify={notify}
                notice={notice}
                busy={busy}
                error={setError}
              />
            ) : (
              !busy && (
                <section className="pl-card pl-empty">
                  <Icon name="plot" size={42} />
                  <h2>{completed ? '输入或参数已改变' : '开始分析'}</h2>
                  <p>
                    {job.opts.mode === 'gsea'
                      ? '请使用包含基因和有符号分数的完整排名。'
                      : job.opts.mode === 'de'
                        ? '请使用完整差异表达表，检查列名和方向。'
                        : '粘贴基因列表，选择合适的物种、基因集库和背景。'}
                  </p>
                  <button className="pl-primary" onClick={() => run(job)}>
                    运行 {modes[job.opts.mode]}
                  </button>
                  {completed && (
                    <button className="pl-btn" onClick={() => activate(completed.job, false)}>
                      <Icon name="undo" />
                      恢复上次输入与结果
                    </button>
                  )}
                </section>
              )
            )}
          </main>
        </div>
      </div>
      {help && <Help close={() => helpOpen(false)} />}
      {notice && (
        <div className="pl-notice" role="status">
          <Icon name="check" />
          {notice}
        </div>
      )}
    </div>
  )
}
