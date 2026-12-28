import catalog from '../data/catalog.json' with { type: 'json' }
import manifest from '../ids/manifest.json' with { type: 'json' }
import { check, decode, MiB, readInput } from './io.js'
import { gunzipSync } from 'fflate'
import { ora, gsea } from './stats.js'

export { catalog }
export const defaults = {
  species: 'human',
  library: 'reactome-human',
  mode: 'ora',
  minSize: 5,
  maxSize: 500,
  alpha: 0.05,
  weight: 1,
  permutations: 1000,
  seed: 42,
  direction: 'up',
  absFC: 1,
  adjP: 0.05,
}
export const speciesNames = { human: '人', mouse: '小鼠', custom: '自定义' }
export const modes = { ora: 'ORA', de: '差异表 ORA', gsea: '预排序 GSEA' }
export const sha = async (b) =>
  Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', b)), (v) =>
    v.toString(16).padStart(2, '0'),
  ).join('')
export function sourceLink(lib, id) {
  if (lib.id === 'custom') return ''
  if (/^R-(HSA|MMU)-\d+$/.test(id)) return 'https://reactome.org/content/detail/' + id
  if (/^WP\d+$/.test(id)) return 'https://www.wikipathways.org/pathways/' + id + '.html'
  if (/^GO:\d+$/.test(id)) return 'https://amigo.geneontology.org/amigo/term/' + id
  return ''
}
function mapping(lines, species, universe) {
  const names = new Map(),
    known = new Map(),
    other = new Map()
  function store(map, key, symbol) {
    if (!key) return
    const k = key.toUpperCase(),
      old = map.get(k)
    if (!old) map.set(k, symbol)
    else if (old !== symbol) {
      const arr = Array.isArray(old) ? old : [old]
      if (!arr.includes(symbol)) arr.push(symbol)
      map.set(k, arr)
    }
  }
  for (const line of lines.split('\n')) {
    if (!line.startsWith(species === 'human' ? 'HGNC:' : 'MGI:')) continue
    const [authority, sym, , , prev, alias, ncbi, ens, uni] = line.split('\t')
    store(names, sym, sym)
    for (const item of [authority, ncbi, ens, uni]) for (const key of item.split('|')) store(known, key, sym)
    for (const item of [prev, alias]) for (const key of item.split('|')) store(other, key, sym)
  }
  for (const g of universe) store(names, g, g)
  return (raw) => {
    const key = raw
      .toUpperCase()
      .replace(/^(?:ENTREZ|GENEID|NCBI GENE|ENSEMBL|UNIPROT):\s*/, '')
      .replace(/^(ENS(?:MUS)?G[0-9]+)\.\d+$/, '$1')
    const name = names.get(key),
      stable = known.get(key),
      alias = other.get(key)
    const found = Array.isArray(name) && name.includes(raw) ? raw : (name ?? stable ?? alias)
    if (!found) return { status: '未匹配', note: '请检查物种、拼写和编号版本' }
    if (Array.isArray(found)) return { status: '多个候选', note: found.join(' / ').slice(0, 1000) }
    return {
      symbol: found,
      status: '已映射',
      note: name
        ? raw === found
          ? '现行符号'
          : '按符号忽略大小写'
        : stable
          ? '数据库编号'
          : '别名或曾用名，请复核',
    }
  }
}
function readGMT(bytes) {
  check(bytes?.length && bytes.length <= 24 * MiB, '请选择 24 MiB 以内的 GMT 文件。')
  const terms = []
  let total = 0
  for (const s of decode(bytes).split(/\r?\n/)) {
    if (!s.trim() || s.startsWith('#')) continue
    const [id, desc, ...ids] = s.split('\t').map((x) => x.trim())
    check(
      id && id.length <= 240 && desc?.length <= 1000 && ids.length && ids.every((g) => g.length <= 160),
      'GMT 每行需用制表符分隔集合名、说明和基因编号。',
    )
    const genes = [...new Set(ids.filter(Boolean))]
    total += genes.length
    check(
      genes.length && total <= 2500000 && terms.length < 25000,
      'GMT 需含非空集合，最多 25000 项、250 万条成员关系。',
    )
    terms.push({ id, name: !desc || /^(?:na$|https?:\/\/)/i.test(desc) ? id : desc, genes })
  }
  check(terms.length, 'GMT 为空。')
  return terms
}
const bytesOf = (input) => input.bytes || new TextEncoder().encode(input.text)
function auditRows(rows, resolve, mode, opt, role) {
  const seen = new Map(),
    out = []
  for (const r of rows) {
    const bad =
      !r.id ||
      /^[=#]|^\d{1,4}[-/]\d{1,2}[-/]\d{1,4}$|^\d{1,2}[-/](jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)$/i.test(
        r.id,
      )
    const match = bad ? { status: '空值或格式异常', note: '请核对原始单元格' } : resolve(r.id)
    const x = { ...r, symbol: '', included: false, ...match }
    out.push(x)
    if (!x.symbol) continue
    if (seen.has(x.symbol)) {
      check(
        mode === 'ora',
        role +
          '的第 ' +
          r.row +
          ' 行与第 ' +
          seen.get(x.symbol) +
          ' 行映射到同一基因 ' +
          x.symbol +
          '，请合并后再计算。',
      )
      x.status = '重复'
      x.note = '与第 ' + seen.get(x.symbol) + ' 行相同'
      continue
    }
    seen.set(x.symbol, r.row)
    if (mode === 'de') {
      if (r.missing) {
        x.status = '缺校正 P 值'
        x.note = '未计入已检验背景'
        continue
      }
      if (
        r.adj > opt.adjP ||
        r.score === 0 ||
        Math.abs(r.score) < opt.absFC ||
        (opt.direction === 'up' && r.score <= 0) ||
        (opt.direction === 'down' && r.score >= 0)
      ) {
        x.status = '仅背景'
        continue
      }
    }
    x.included = true
    x.status = '纳入'
  }
  return out
}
const accepted = (xs) => xs.filter((x) => x.included).map((x) => x.symbol)
const tally = (xs) => {
  const m = {}
  for (const x of xs) m[x.status] = (m[x.status] || 0) + 1
  return m
}
export async function analyze(job, load) {
  const { input, background, gmt } = job
  const opt = { ...defaults, ...job.opts }
  const { mode, species, library, alpha, minSize, maxSize, direction, adjP, absFC, permutations, weight, seed } =
    opt
  check(
    ['ora', 'gsea', 'de'].includes(mode) && ['human', 'mouse', 'custom'].includes(species),
    '不支持的方法或物种。',
  )
  check(Number.isFinite(alpha) && alpha > 0 && alpha <= 1, 'BH 阈值需大于 0 且不超过 1。')
  check(!background || mode === 'ora', '排名或差异表模式已定义自己的背景。')
  if (mode === 'de')
    check(
      Number.isFinite(adjP) &&
        adjP >= 0 &&
        adjP <= 1 &&
        Number.isFinite(absFC) &&
        absFC >= 0 &&
        ['up', 'down', 'both'].includes(direction),
      '请核对差异筛选方向、效应阈值和校正 P 阈值。',
    )
  const parsed = readInput(input, mode, opt)
  const custom = species === 'custom'
  check(custom === (library === 'custom'), '自定义 GMT 请使用自定义物种。')
  const warnings = []
  let terms, lib, ids
  if (custom) {
    check(gmt, '自定义分析需要 GMT。')
    const bytes = bytesOf(gmt)
    terms = readGMT(bytes)
    lib = {
      name: '自定义 GMT',
      species,
      id: 'custom',
      version: '用户提供',
      source: gmt.name || 'GMT',
      sha256: await sha(bytes),
      terms: terms.length,
    }
    warnings.push('自定义 GMT 按原始编号精确匹配，区分大小写，未转换物种或别名。')
  } else {
    lib = catalog.find((c) => c.id === library && c.species === species)
    check(lib, '请为所选物种指定匹配的数据库，可先查询 pathwaylens_catalog。')
    const [packed, index] = await Promise.all([load(library), load('identities')])
    check(
      (await sha(packed)) === lib.sha256 && (await sha(index)) === manifest.sha256,
      '数据库校验失败，请重新安装完整插件。',
    )
    terms = JSON.parse(decode(gunzipSync(packed))).map(([id, name, genes]) => ({ id, name, genes }))
    ids = decode(gunzipSync(index))
    if (library === 'reactome-mouse') warnings.push('小鼠 Reactome 本版为 IEA 计算推断注释。')
  }
  const universe = new Set()
  for (const t of terms) for (const g of t.genes) universe.add(g)
  if (custom) lib.genes = universe.size
  const resolve = custom ? (id) => ({ symbol: id, note: '原始编号' }) : mapping(ids, species, universe)
  const audit = auditRows(parsed.data, resolve, mode, opt, '输入表')
  const bgTable = background
    ? readInput(background, 'ora', { geneColumn: opt.backgroundColumn, sheet: opt.backgroundSheet })
    : null
  const backgroundAudit = bgTable ? auditRows(bgTable.data, resolve, 'ora', opt, '背景') : []
  const bg =
    mode === 'de'
      ? audit.filter((x) => x.included || x.status === '仅背景').map((x) => x.symbol)
      : background
        ? accepted(backgroundAudit)
        : undefined
  const genes = accepted(audit)
  check(
    genes.length,
    mode === 'de' ? '筛选后没有可用基因，请核对物种、列名和阈值。' : '没有可用基因，请核对物种及编号。',
  )
  const ranked = mode === 'gsea' ? audit.filter((x) => x.included).map((x) => [x.symbol, x.score]) : undefined
  const engine = ranked
    ? gsea({ terms, ranked, minSize, maxSize, permutations, seed, weight })
    : ora({ terms, genes, background: bg, minSize, maxSize })
  const { rows, meta } = engine
  if (ranked) {
    meta.byDirection = {}
    for (const sign of ['positive', 'negative']) {
      const subset = rows.filter((r) => r.direction === sign)
      const head = subset[0]
      meta.byDirection[sign] = {
        tested: subset.length,
        significant: subset.filter((r) => r.q <= alpha).length,
        first: head
          ? {
              id: head.id,
              name: head.name,
              es: head.es,
              nes: head.nes,
              p: head.p,
              q: head.q,
              genes: head.genes.slice(0, 40),
              hits: head.hits,
            }
          : null,
      }
    }
  }
  const outside = new Set(meta.excluded || [])
  for (const x of audit)
    if (x.included && outside.has(x.symbol)) {
      x.included = false
      x.status = '背景外'
    }
  for (const x of [...audit, ...backgroundAudit])
    if (x.symbol && !universe.has(x.symbol)) x.note += ' · 库中无注释'
  if (ranked) {
    const keep = new Set(genes)
    const sets = new Map(terms.map((t) => [t.id, t.genes]))
    for (const row of rows) row.members = sets.get(row.id).filter((g) => keep.has(g))
    if (genes.length < 100) warnings.push('排序表少于 100 个基因。正式分析请使用全部通过质控的可排序基因。')
  } else if (!bg) warnings.push('背景为所选库的全部已注释基因。正式分析优先使用本实验全部可测基因。')
  const bad = audit.filter((x) => !x.symbol).length,
    aliases = audit.filter((x) => x.note.startsWith('别名')).length
  if (aliases) warnings.push(aliases + ' 行按唯一别名或曾用名转换，请在输入核对中复核。')
  if (bad) warnings.push(bad + ' 行因未匹配、歧义或格式异常而排除。')
  if (backgroundAudit.some((x) => !x.symbol)) warnings.push('自定义背景存在未能映射的编号，请检查背景核对表。')
  const parameters = {
    minSize,
    maxSize,
    alpha,
    columns: parsed.columns.join(' / '),
    sheet: parsed.sheetName,
    ...(mode === 'de' ? { direction, absFC, adjP } : mode === 'gsea' ? { permutations, weight, seed } : {}),
    inputSha256: await sha(bytesOf(input)),
    ...(background
      ? {
          backgroundSha256: await sha(bytesOf(background)),
          backgroundName: background.name || '粘贴输入',
          backgroundColumn: bgTable.columns[0],
          backgroundSheet: bgTable.sheetName,
        }
      : {}),
  }
  Object.assign(meta, {
    mode,
    species,
    library: lib,
    alpha,
    significant: rows.filter((r) => r.q <= alpha).length,
    inputCount: audit.length,
    backgroundType: ranked
      ? '完整排名'
      : mode === 'de'
        ? '差异表中有校正 P 值且映射成功的基因'
        : background
          ? '自定义背景'
          : '库内并集',
    idSnapshot: custom ? '原始编号' : manifest.snapshot,
    parameters,
    inputName: input.example ? '合成示例数据' : input.name || '粘贴输入',
    example: !!input.example,
    warnings: [...warnings, ...meta.warnings],
    counts: tally(audit),
    backgroundCounts: tally(backgroundAudit),
    annotated: audit.filter((x) => x.included && universe.has(x.symbol)).length,
    version: '0.1.2',
  })
  return {
    rows,
    meta,
    audit,
    backgroundAudit,
    ranked,
    background: ranked ? undefined : (bg ?? [...universe].sort()),
  }
}

export function summarize(result, topK = 10) {
  check(Number.isInteger(topK) && topK >= 1 && topK <= 30, 'topK 须为 1 至 30 的整数。')
  const { meta, rows, audit } = result
  const top = rows
    .filter((r) => r.hits > 0)
    .slice(0, topK)
    .map(({ members, ...r }) => ({
      ...r,
      genes: r.genes.slice(0, 40),
      genesTruncated: r.genes.length > 40,
      source: sourceLink(meta.library, r.id),
    }))
  const review = audit
    .filter((r) => (!r.included && r.status !== '仅背景') || r.note.startsWith('别名'))
    .slice(0, 25)
  return {
    meta: { ...meta, excluded: meta.excluded?.slice(0, 25) },
    review,
    top,
    notice:
      'BH 跨本次全部合格集合校正。Top 仅列有命中项，显著性看 q 与 alpha。仅作研究关联，不代表通路激活、抑制或因果关系。',
  }
}
