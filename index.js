import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createHash, randomUUID } from 'node:crypto'
import { basename, extname } from 'node:path'
import { Worker } from 'node:worker_threads'
import libraries from './data/catalog.json' with { type: 'json' }

export const name = 'pathwaylens'
export const inject = ['skills', 'tools', 'fs', 'workingDirectory']
const provider = 'dsh-pathwaylens'
const output = { schema: { type: 'string' }, render: (_, value) => [{ type: 'text', text: value }] }
const text = (description) => ({ type: 'string', maxLength: 1024, description })
const object = (properties, required = []) => ({
  type: 'object',
  properties,
  required,
  additionalProperties: false,
})
const number = (min, max, type = 'number') => ({ type, minimum: min, maximum: max })
const gene = { type: 'string', minLength: 1, maxLength: 160 }
const list = { type: 'array', items: gene, minItems: 1, maxItems: 3000 }
const species = {
  type: 'string',
  enum: ['human', 'mouse', 'custom'],
  description: '输入物种，自定义 GMT 用 custom。',
}
const common = {
  species,
  library: { type: 'string', enum: [...libraries.map((x) => x.id), 'custom'], description: '所选物种的库 ID。' },
  path: text('用户指定的工作区内 CSV、TSV、TXT、RNK 或 XLSX。文件与内联输入二选一。'),
  geneColumn: text('基因列表头'),
  sheet: text('XLSX 表名，默认第一张'),
  gmtPath: text('自定义 GMT 的工作区路径'),
  plot: {
    type: 'string',
    enum: ['bubble', 'bar', 'matrix', 'network', 'trace'],
    description: '按需保存本机 SVG。network 为相似度网络，最多 20 项。trace 仅用于 GSEA 首位条目的运行曲线。',
  },
  networkThreshold: { ...number(0.05, 1), description: '仅用于 network 的 Jaccard 连线下限，默认 0.7。' },
  minSize: number(1, 10000, 'integer'),
  maxSize: number(1, 10000, 'integer'),
  alpha: number(0.000000000001, 1),
  topK: number(1, 30, 'integer'),
  export: { type: 'boolean', description: '仅当用户要求导出时设为 true。新建完整 Excel 工作簿。' },
}
const metricOption = {
  type: 'string',
  enum: ['fold', 'ratio'],
  description: '仅用于 ORA 气泡图。fold 为富集倍数，ratio 为命中比例，默认 fold。',
}
const schemas = {
  ora: {
    metric: metricOption,
    genes: list,
    background: list,
    backgroundPath: text('可测基因背景表，工作区内路径'),
    backgroundColumn: text('背景基因列表头'),
    backgroundSheet: text('背景工作表名'),
  },
  gsea: {
    ranked: {
      type: 'array',
      minItems: 2,
      maxItems: 3000,
      items: { type: 'array', minItems: 2, maxItems: 2, items: { anyOf: [gene, { type: 'number' }] } },
      description: '每项为 [基因名, 有限数值分数]。使用全部有效基因。',
    },
    scoreColumn: text('有符号排名分数列'),
    permutations: number(100, 10000, 'integer'),
    weight: number(0, 2),
    seed: number(0, 4294967295, 'integer'),
  },
  de: {
    metric: metricOption,
    fcColumn: text('log2 倍数变化列'),
    adjColumn: text('基因层面的校正 P 值列'),
    adjP: number(0, 1),
    absFC: number(0, 1e6),
    direction: { type: 'string', enum: ['up', 'down', 'both'] },
  },
}
const descriptions = {
  ora: '基因富集分析。人或小鼠基因列表、自定义 GMT 的单侧超几何 ORA 与全量 BH。可用实验背景及导出 Excel。先读 pathwaylens 技能。',
  gsea: '预排序 GSEA。需要完整有符号分数表，给出方向、NES、同号置换 P、BH 和 leading edge。可导出 Excel。',
  de: '差异表达表富集。指定含 gene、log2FoldChange 和 padj 的本机工作区表格，用通过筛选的基因做 ORA，已检验基因作背景。',
}
const ensure = (ok, msg) => {
  if (!ok) throw Error(msg)
}
let active = 0
async function runWorker(data, signal) {
  signal?.throwIfAborted()
  ensure(active < 2, '已有两个分析在运行，请稍后再试。')
  const w = new Worker(new URL('./lib/engine.js', import.meta.url), {
    workerData: data,
    execArgv: [],
    resourceLimits: { maxOldGenerationSizeMb: 1152 },
  })
  active++
  let abort, timer
  try {
    return await new Promise((resolve, reject) => {
      abort = () => reject(Error('已取消本次分析。'))
      timer = setTimeout(() => reject(Error('计算超时，请缩小集合范围或减少置换。')), 180000)
      signal?.addEventListener('abort', abort, { once: true })
      w.once('error', reject)
      w.once('exit', (code) => reject(Error('分析进程已结束，状态 ' + code)))
      w.once('message', (r) => (r.error ? reject(Error(r.error)) : resolve(r)))
    })
  } finally {
    active--
    clearTimeout(timer)
    signal?.removeEventListener('abort', abort)
    await w.terminate()
  }
}
function inline(arr, ranked = false) {
  ensure(
    Array.isArray(arr) && arr.length >= 1 && arr.length <= 3000,
    '内联输入支持 1–3000 个基因，较大列表请从文件读取。',
  )
  const rows = arr.map((x) => {
    if (ranked)
      ensure(Array.isArray(x) && x.length === 2 && Number.isFinite(x[1]), '每项应为 [基因名, 数值分数]。')
    const id = ranked ? x[0] : x
    ensure(
      typeof id === 'string' && id.trim() && id.length <= 160 && !/[\r\n\t"]/.test(id),
      '请逐项填写基因编号。',
    )
    return '"' + id + '"' + (ranked ? '\t' + x[1] : '')
  })
  return {
    name: 'inline.tsv',
    bytes: new TextEncoder().encode(
      [ranked ? 'gene\tscore' : 'gene', ...rows].join('\n').replace(/"([^"]+)"/g, '$1'),
    ),
  }
}
async function execute(ctx, mode, args, exec = {}) {
  const { signal } = exec
  signal?.throwIfAborted()
  ensure(!exec.host, '请切换到本机工作区运行 PathwayLens。')
  ensure(
    args && Object.keys(args).every((k) => Object.hasOwn(common, k) || Object.hasOwn(schemas[mode], k)),
    '含不支持的分析参数。',
  )
  const {
    path,
    genes,
    ranked,
    background,
    backgroundPath,
    gmtPath,
    topK,
    export: save,
    plot,
    metric,
    networkThreshold,
    ...options
  } = args
  ensure(
    plot === undefined ||
      ['bubble', 'bar', 'matrix', 'network'].includes(plot) ||
      (plot === 'trace' && mode === 'gsea'),
    '可选 bubble、bar、matrix、network，或仅 GSEA 支持的 trace。',
  )
  ensure(
    metric === undefined || (plot === 'bubble' && mode !== 'gsea' && ['fold', 'ratio'].includes(metric)),
    'metric 只适用于 ORA 气泡图，请选择 fold 或 ratio。',
  )
  ensure(
    networkThreshold === undefined ||
      (plot === 'network' &&
        Number.isFinite(networkThreshold) &&
        networkThreshold >= 0.05 &&
        networkThreshold <= 1),
    'networkThreshold 只适用于 network，范围为 0.05 到 1。',
  )
  const { species: source, library } = options
  ensure(
    source === 'custom'
      ? library === 'custom' && gmtPath
      : !gmtPath && libraries.some((l) => l.id === library && l.species === source),
    '请明确输入物种与对应的数据库，自定义库须传 gmtPath。',
  )
  ensure(Boolean(path) !== Boolean(genes || ranked), '请选择文件或内联列表中的一种。')
  ensure(!(backgroundPath && background), '请只提供一份背景。')
  ensure(save === undefined || typeof save === 'boolean', '导出开关应为布尔值。')
  let root, opts, policy
  const fs = ctx.fs
  if (path || backgroundPath || gmtPath || save || plot) {
    const cwd = exec.agent ? await ctx.workingDirectory.ensure(exec.agent, signal) : process.cwd()
    ensure(cwd, '请先选择本机工作区。')
    opts = { cwd, signal }
    root = await fs.resolve(cwd, opts)
    policy = ctx.get('sandboxPolicy')?.resolve(exec.agent ? { session: exec.agent.session } : {})
    if (save || plot)
      ensure(
        policy?.mode !== 'read-only' && (fs.sandboxMode === undefined || policy),
        '未获得当前工作区写入权限。',
      )
  }
  const read = async (p, gmt = false) => {
    ensure(
      typeof p === 'string' &&
        p.trim() &&
        p.length <= 1024 &&
        !/[\x00-\x1f]|^[\\/]{2}|(^|[\\/])\.\.([\\/]|$)/.test(p) &&
        !p.replace(/^[A-Za-z]:[\\/]/, '').includes(':'),
      '请输入当前工作区内的本机文件路径。',
    )
    const ext = extname(p).toLowerCase()
    ensure(gmt ? ext === '.gmt' : ['.csv', '.tsv', '.txt', '.rnk', '.xlsx'].includes(ext), '文件格式不受支持。')
    const file = await fs.resolve(p, opts)
    ensure(fs.contains(root, file), '文件须在当前工作区内。')
    const info = await fs.stat(file, signal),
      max = (gmt ? 24 : 12) * 1048576
    ensure(info?.type === 'file' && info.size <= max, '文件不存在或过大，表格限 12 MiB，GMT 限 24 MiB。')
    return { name: basename(p), bytes: await fs.readBytes(file, signal, max) }
  }
  const job = {
    opts: { ...options, mode },
    input: path ? await read(path) : inline(genes || ranked, mode === 'gsea'),
  }
  if (backgroundPath || background)
    job.background = backgroundPath ? await read(backgroundPath) : inline(background)
  if (gmtPath) job.gmt = await read(gmtPath, true)
  const { summary, bytes, svg } = await runWorker({ job, topK, save, plot, metric, networkThreshold }, signal)
  const stem = 'PathwayLens-' + mode + '-' + randomUUID().slice(0, 12)
  for (const [ext, content, key, hash] of [
    ['.xlsx', bytes, 'path', 'sha256'],
    ['.svg', svg, 'plotPath', 'plotSha256'],
  ]) {
    if (!content) continue
    const out = await fs.resolve(stem + ext, opts)
    ensure(fs.contains(root, out), '导出路径超出工作区。')
    signal?.throwIfAborted()
    await fs.writeBytes(out, content, { kind: 'createIfAbsent' }, signal, policy)
    summary[key] = fs.processPath(out)
    summary[hash] = createHash('sha256').update(content).digest('hex')
  }
  return JSON.stringify(summary)
}
export function apply(ctx) {
  const url = new URL('./skills/pathwaylens/SKILL.md', import.meta.url)
  const source = readFileSync(url, 'utf8').replaceAll('\r', '')
  const meta = {
    name,
    provider,
    source: 'bundled',
    description: source.match(/^description: (.+)$/m)[1],
    invocation: { userInvocable: true, modelInvocable: true },
    resourceBase: { kind: 'directory', path: fileURLToPath(new URL('.', url)).replaceAll('\\', '/') },
  }
  ctx.skills.registerProvider(() => ({
    name: provider,
    async list() {
      return { complete: true, candidates: [{ ...meta, rank: 610, locator: fileURLToPath(url) }] }
    },
    async get(c) {
      if (c.name === name) return { ...meta, content: source.split('\n---\n')[1] }
    },
  }))
  ctx.tools.register({
    name: 'pathwaylens_catalog',
    description: '列出 PathwayLens 可用离线人或小鼠基因集、版本、标识及背景基因数。',
    parameters: object({ species }),
    output,
    async execute(args = {}) {
      return JSON.stringify({
        libraries: libraries
          .filter((x) => !args.species || args.species === x.species)
          .map(({ id, name, species, version, terms, genes, source }) => ({
            id,
            name,
            species,
            version,
            terms,
            genes,
            source,
          })),
        custom: '自有 GMT 用 species=custom 和 library=custom，按编号精确匹配。',
      })
    },
  })
  for (const mode of Object.keys(schemas)) {
    ctx.tools.register({
      name: 'pathwaylens_' + mode,
      description: descriptions[mode],
      parameters: object({ ...common, ...schemas[mode] }, [
        'species',
        'library',
        ...(mode === 'de' ? ['path', 'direction'] : []),
      ]),
      output,
      execute: (args, exec) => execute(ctx, mode, args, exec),
    })
  }
}
