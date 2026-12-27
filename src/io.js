import { unzipSync, zipSync, strToU8 } from 'fflate'
import { SaxesParser } from 'saxes'

export const MiB = 1048576
export function check(ok, message) {
  if (!ok) throw Error(message)
}
export const decode = (bytes) => {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch {
    throw Error('请将表格另存为 UTF-8 或使用 XLSX。')
  }
}
function xmlRead(bytes, open, close, chars) {
  check(bytes, '工作簿不完整，未找到对应的工作表。')
  const parser = new SaxesParser({ xmlns: false })
  parser.on('error', () => {
    throw Error('工作簿 XML 格式异常，请重新导出。')
  })
  let depth = 0
  const local = (s) => s.split(':').pop()
  parser.on('doctype', () => {
    throw Error('不支持含 DTD 的工作簿。')
  })
  parser.on('opentag', (t) => {
    check(++depth <= 64, '工作簿 XML 层次过深。')
    open(local(t.name), t.attributes)
  })
  parser.on('closetag', (t) => {
    depth--
    close?.(local(t.name))
  })
  if (chars) {
    parser.on('text', chars)
    parser.on('cdata', chars)
  }
  parser.write(decode(bytes)).close()
}
function xlsx(bytes, requested, append) {
  let sum = 0,
    count = 0
  const seen = new Set()
  const files = unzipSync(bytes, {
    filter: (f) => {
      check(++count <= 2000, '工作簿包含过多文件。')
      if (
        !/^xl\/(workbook\.xml|_rels\/workbook\.xml\.rels|styles\.xml|sharedStrings\.xml|worksheets\/[\w.-]+\.xml)$/.test(
          f.name,
        )
      )
        return false
      sum += f.originalSize
      check(
        !seen.has(f.name) &&
          f.size <= bytes.length &&
          sum <= 48 * MiB &&
          (f.compression === 8 || (f.compression === 0 && f.originalSize === f.size)),
        '工作簿过大或结构异常，请改用 TSV。',
      )
      seen.add(f.name)
      return true
    },
  })
  const sheets = [],
    links = new Map(),
    strings = [],
    dates = [],
    custom = new Map()
  xmlRead(files['xl/workbook.xml'], (tag, a) => {
    if (tag === 'sheet')
      sheets.push({ name: a.name, id: a['r:id'] ?? a[Object.keys(a).find((k) => k.endsWith(':id'))] })
  })
  const sheet = requested ? sheets.find((s) => s.name === requested) : sheets[0]
  check(sheet, '未找到该工作表。')
  xmlRead(files['xl/_rels/workbook.xml.rels'], (tag, a) => {
    if (tag === 'Relationship' && a.Type?.endsWith('/worksheet') && a.TargetMode !== 'External')
      links.set(a.Id, a.Target.startsWith('/') ? a.Target.slice(1) : 'xl/' + a.Target.replace(/^\.\//, ''))
  })
  let value = '',
    text = false,
    phonetic = false,
    xf = false
  if (files['xl/sharedStrings.xml'])
    xmlRead(
      files['xl/sharedStrings.xml'],
      (tag) => {
        if (tag === 'si') value = ''
        if (tag === 'rPh') phonetic = true
        if (tag === 't' && !phonetic) text = true
      },
      (tag) => {
        if (tag === 'rPh') phonetic = false
        if (tag === 't') text = false
        if (tag === 'si') {
          check(value.length <= 32767 && strings.length < 500000, '共享字符串超出限制。')
          strings.push(value)
        }
      },
      (s) => {
        if (text) value += s
      },
    )
  if (files['xl/styles.xml'])
    xmlRead(
      files['xl/styles.xml'],
      (tag, a) => {
        if (tag === 'numFmt')
          custom.set(+a.numFmtId, /[ydhms]/i.test((a.formatCode || '').replace(/"[^"]*"|\\.|\[[^\]]*\]/g, '')))
        if (tag === 'cellXfs') xf = true
        if (tag === 'xf' && xf) {
          const n = +a.numFmtId
          dates.push(
            custom.get(n) ??
              ((n >= 14 && n <= 22) || (n >= 27 && n <= 36) || (n >= 45 && n <= 47) || (n >= 50 && n <= 58)),
          )
        }
      },
      (tag) => {
        if (tag === 'cellXfs') xf = false
      },
    )
  let cells,
    num = 0,
    col,
    cell
  xmlRead(
    files[links.get(sheet.id)],
    (tag, a) => {
      if (tag === 'row') {
        const r = Number(a.r ?? num + 1)
        check(!cells && Number.isInteger(r) && r > num && r <= 1048576, '工作表行号无效。')
        cells = []
        num = r
      } else if (tag === 'c' && cells) {
        col = cells.length
        if (a.r) {
          const ref = /^([A-Z]{1,3})(\d+)$/.exec(a.r)
          check(ref && Number(ref[2]) === num, '工作表单元格地址无效。')
          col = [...ref[1]].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1
        }
        check(!cell && col < 256 && cells[col] == null, '存在重复列或列数超过 256。')
        cell = { type: a.t, style: +a.s, formula: false }
        value = ''
      } else if (cell) {
        if (tag === 'f') cell.formula = true
        if (tag === 'rPh') phonetic = true
        if ((tag === 'v' || tag === 't') && !phonetic) text = true
      }
    },
    (tag) => {
      if (tag === 'rPh') phonetic = false
      if (tag === 't' || tag === 'v') text = false
      if (tag === 'c' && cell) {
        if (cell.type === 's' && !cell.formula) {
          check(/^\d+$/.test(value) && strings[+value] != null, '工作簿字符串索引无效。')
          value = strings[+value]
        }
        if (cell.formula) value = '=公式'
        else if (cell.type === 'e' || cell.type === 'b') value = '#异常'
        else if (value && (cell.type === 'd' || ((!cell.type || cell.type === 'n') && dates[cell.style])))
          value = '#日期'
        else value = value.replace(/_x([0-9a-f]{4})_/gi, (_, x) => String.fromCharCode(parseInt(x, 16)))
        cells[col] = value
        cell = null
      }
      if (tag === 'row' && cells) {
        append(cells, num)
        cells = null
      }
    },
    (s) => {
      if (text) value += s
    },
  )
  return sheet.name
}

function csv(raw, sep, append) {
  let row = [],
    v = '',
    quoted = false,
    after = false,
    i = 1
  function put() {
    row.push(v)
    v = ''
    after = false
    check(row.length <= 256, '表格超过 256 列。')
  }
  function emit() {
    put()
    append(row, i++)
    row = []
  }
  for (let n = 0; n < raw.length; n++) {
    const c = raw[n]
    if (quoted) {
      if (c !== '"') v += c
      else if (raw[n + 1] === '"') {
        v += '"'
        n++
      } else {
        quoted = false
        after = true
      }
    } else if (c === sep) put()
    else if (c === '\n' || c === '\r') {
      emit()
      if (c === '\r' && raw[n + 1] === '\n') n++
    } else if (after || (c === '"' && v.length)) throw Error('请检查第 ' + i + ' 行的引号。')
    else if (c === '"') quoted = true
    else v += c
  }
  check(!quoted, '表格存在未闭合的引号。')
  if (row.length || v || after) emit()
}

const headerKey = (k) =>
  String(k ?? '')
    .trim()
    .toLowerCase()
    .replace(/[\s_.-]/g, '')
const known = {
  gene: [
    'gene',
    'id',
    'symbol',
    'genes',
    'geneid',
    'genesymbol',
    'genename',
    'ensembl',
    'ensemblgeneid',
    'entrezid',
    'entrezgene',
    'uniprot',
    '基因',
    '基因名',
    '基因符号',
    '基因编号',
    '基因id',
    '基因名称',
    '标准符号',
  ],
  score: ['score', 'stat', 'statistic', 'metric', 't', 'tstat', 'wald', '排名分数', '排序分数', '分数', '统计量'],
  fc: ['log2foldchange', 'logfc', 'log2fc', 'lfc', 'avglog2fc', 'avglogfc', '倍数变化'],
  adj: ['adjpval', 'padj', 'adjp', 'padjust', 'fdr', 'qvalue', 'q', '校正p值', '输入校正p', '调整p值'],
}
function identify(headers, role, want, need = true) {
  const indexes = headers.flatMap((x, i) =>
    want ? (x === want ? [i] : []) : known[role].includes(headerKey(x)) ? [i] : [],
  )
  check(indexes.length < 2, '发现多个 ' + role + ' 候选列，请在列名设置中明确指定。')
  if (need || want) check(indexes.length, '找不到 ' + (want || role) + ' 列，请检查表头或指定列名。')
  return indexes[0]
}
const validNumber = (s) => /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s) && Number.isFinite(+s)
export function readInput(input, mode = 'ora', opt = {}) {
  const rows = []
  let chars = 0,
    sheetName = ''
  const push = (raw, n) => {
    const cells = Array.from(raw, (c) => String(c ?? '').trim())
    if (!cells.some(Boolean)) return
    chars += cells.reduce((a, x) => a + x.length, 0)
    check(
      rows.length <= 100000 && chars <= 16 * MiB && cells.every((c) => c.length <= 32767),
      '每次最多 10 万行、256 列、1600 万字符，请精简表格。',
    )
    rows.push({ cells, n })
  }
  const bytes = input.bytes,
    ext = (input.name || '').split('.').pop().toLowerCase()
  if (bytes) check(bytes instanceof Uint8Array && bytes.length <= 12 * MiB, '文件需在 12 MiB 以内。')
  if (bytes && ext === 'xlsx') sheetName = xlsx(bytes, opt.sheet, push)
  else {
    const s = (bytes ? decode(bytes) : input.text || '').replace(/^\uFEFF/, '')
    check(s.trim() && s.length <= 12 * MiB, '请提供非空的基因列表或表格。')
    const first = s.match(/^.*\S.*$/m)[0]
    const sep = first.includes('\t') ? '\t' : first.includes(',') ? ',' : null
    const header = first.split(/[\s,\t]/).some((k) => known.gene.includes(headerKey(k.replaceAll('"', ''))))
    const table =
      sep &&
      s.trim().split(/\r\n|\r|\n/).length > 1 &&
      /[a-z]/i.test(first) &&
      s.split(/\r\n|\r|\n/).some((line) =>
        line
          .split(sep)
          .slice(1)
          .some((x) => validNumber(x.trim())),
      )
    if (mode === 'ora' && !opt.geneColumn && !header && !table && (!bytes || !['csv', 'tsv'].includes(ext))) {
      let n = 0
      for (const line of s.split(/\r\n|\r|\n/)) {
        n++
        for (const part of line.split(/[\s,，;；、]+/)) if (part) push([part], n)
      }
    } else if (sep) csv(s, sep, push)
    else if (mode === 'ora') csv(s, ext === 'csv' ? ',' : '\t', push)
    else s.split(/\r\n|\r|\n/).forEach((x, i) => push(x.trim().split(/\s+/), i + 1))
  }
  check(rows.length, '找不到有效数据行。')
  const heads = rows[0].cells
  const hasHeader =
    !!opt.geneColumn || heads.some((k) => known.gene.includes(headerKey(k))) || mode === 'de' || !!opt.scoreColumn
  if (hasHeader) rows.shift()
  const gi = hasHeader ? identify(heads, 'gene', opt.geneColumn) : 0
  let si, ai
  if (mode === 'gsea') {
    si = !hasHeader
      ? 1
      : (identify(heads, 'score', opt.scoreColumn, false) ?? identify(heads, 'fc', undefined, false))
    check(si != null, '请提供有方向的 score 分数列或手动指定分数列。名次（如 rank=1）与分数含义不同。')
  }
  if (mode === 'de') {
    si = identify(heads, 'fc', opt.fcColumn)
    ai = identify(heads, 'adj', opt.adjColumn)
  }
  check(
    new Set([gi, si, ai].filter((i) => i != null)).size === [gi, si, ai].filter((i) => i != null).length,
    '请选择不同的基因、分数和校正 P 值列。',
  )
  check(rows.length && rows.length <= 100000, '请提供 1 至 100000 行数据。')
  const data = rows.map(({ cells: c, n }) => {
    check(
      !hasHeader || c.length <= heads.length || !c.slice(heads.length).some(Boolean),
      '第 ' + n + ' 行列数多于表头，请检查分隔符。',
    )
    check(hasHeader || c.length <= (mode === 'gsea' ? 2 : 1), '多列表格需要 gene 表头，排名还需 score 列。')
    const id = c[gi] || ''
    check(id.length <= 160, '第 ' + n + ' 行基因编号过长。')
    const record = { id, row: n }
    if (si != null) {
      const score = c[si] || '',
        adj = c[ai] || ''
      if (mode === 'de' && (!adj || /^(na|n\/a|nan)$/i.test(adj))) {
        record.missing = true
        return record
      }
      check(validNumber(score), '第 ' + n + ' 行分数不是有限数值，请核对缺失值、公式或日期。')
      record.score = +score
      if (ai != null) {
        check(validNumber(adj) && +adj >= 0 && +adj <= 1, '第 ' + n + ' 行校正 P 值无效。')
        record.adj = +adj
      }
    }
    return record
  })
  return { data, sheetName, columns: hasHeader ? [heads[gi], heads[si], heads[ai]].filter(Boolean) : [] }
}
