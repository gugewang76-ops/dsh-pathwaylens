// Static XLSX and CSV reports. Shared by the local DSH tool and the browser.
import { Zip, ZipDeflate, strToU8 } from 'fflate'

const MiB = 1048576
const XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
const MAIN = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'
const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
const PKG = 'http://schemas.openxmlformats.org/package/2006'
const MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.'
const NAVY = '14344E',
  PINE = '097968'
const modes = { ora: 'ORA', de: '差异表 ORA', gsea: '预排序 GSEA' }
const species = { human: '人', mouse: '小鼠', custom: '自定义' }
const tooLarge = () => {
  throw new RangeError('报告过大，请缩小集合范围或按库分别导出。')
}
const yes = (value) => (value ? '是' : '否')
const large = (n) => n > 450000
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const clean = (x) => String(x ?? '').replace(/[\u0000-\u001f\ufffe\uffff\ud800-\udfff]/gu, ' ')
const clip = (s, n) => (s.length <= n ? s : s.slice(0, n - 10).replace(/[\ud800-\udbff]$/, '') + '…（已截短）')
const label = (x) => clean(clip(String(x ?? ''), 32767))
const escape = (x) =>
  label(x)
    .replace(/_(?=x[0-9a-f]{4}_)/gi, '_x005F_')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

// Keep numerical analysis values typed. User text is always explicitly quoted
// and guarded against formula initiators, including full-width variants.
function csvCell(x) {
  if (typeof x === 'number') return Number.isFinite(x) ? String(x) : ''
  let s = label(x)
  if (/^[\s\p{Cf}]*[=+\-@＝＋－＠]/u.test(s)) s = "'" + clip(s, 32766)
  return '"' + s.replaceAll('"', '""') + '"'
}

function summarizeSize(rows, full) {
  if (!Array.isArray(rows) || rows.length > 100000) tooLarge()
  let pairs = 0,
    characters = 0
  for (const row of rows) {
    const members = full && row.members ? row.members : row.genes
    if (!Array.isArray(members) || (pairs += members.length) > 12000000) tooLarge()
    for (const g of members) {
      if (typeof g !== 'string' || g.length > 4096 || (characters += g.length + 2) > 96 * MiB) tooLarge()
    }
  }
  return pairs
}

// Split only between whole symbols. JSON groups are unambiguous even when
// custom identifiers contain delimiters. The regular CSV uses readable lists.
function* segments(genes, json = false) {
  let items = [],
    length = 2
  for (const gene of genes) {
    const item = json ? JSON.stringify(gene) : gene
    if (items.length && length + item.length + 2 > 24000) {
      yield json ? '[' + items.join(',') + ']' : items.join('; ')
      items = []
      length = 2
    }
    items.push(item)
    length += item.length + 2
  }
  if (items.length) yield json ? '[' + items.join(',') + ']' : items.join('; ')
}

// Each field carries display name, width, format, and row selector.
function fields(meta) {
  const ranked = meta.mode === 'gsea'
  return [
    ['条目 ID', 24, 'id', (r) => r.id],
    ['条目名称', 58, 'text', (r) => r.name],
    ['显著', 11, 'badge', (r) => yes(r.q <= meta.alpha)],
    ['P 值', 17, 'sci', (r) => r.p],
    ['BH q 值', 17, 'sci', (r) => r.q],
    ['集合大小 K', 16, 'int', (r) => r.size],
    [ranked ? '核心成员数' : '命中数 k', 16, 'int', (r) => r.hits],
    ...(ranked
      ? [
          ['方向', 13, 'text', (r) => (r.es > 0 ? '高分端' : '低分端')],
          ['ES', 14, 'dec', (r) => r.es],
          ['NES', 14, 'dec', (r) => r.nes],
          ['峰位', 12, 'int', (r) => r.peak],
          ['同号次数', 15, 'int', (r) => r.sameSign],
          ['极端次数', 15, 'int', (r) => r.extreme],
          ['等权回退', 14, 'text', (r) => yes(r.uniformFallback)],
        ]
      : [
          ['富集倍数 Fold', 19, 'dec', (r) => r.fold],
          ['期望命中数', 17, 'dec', (r) => r.expected],
          ['命中比例 k/n', 18, 'pct', (r) => r.geneRatio],
          ['背景比例 K/N', 18, 'pct', (r) => r.bgRatio],
        ]),
    ['−log10 P', 16, 'dec', (r) => r.negLog10P],
    ['−log10 BH q', 18, 'dec', (r) => r.negLog10Q],
  ]
}

function credits(meta) {
  const id = meta.library.id ?? ''
  if (id === 'custom') return '用户提供的基因集'
  const go = id.startsWith('go-')
  const sources = [
    go ? '© Gene Ontology Consortium，已筛选并合并祖先注释' : meta.library.name + ' · CC0 1.0，已筛选并映射',
  ]
  if (meta.species === 'mouse')
    sources.push('Mouse Genome Informatics, The Jackson Laboratory, Bar Harbor, Maine, USA')
  if (meta.species === 'human') sources.push('HGNC · CC0')
  if (go || meta.species === 'mouse')
    sources.push('GO / MGI 数据适用 CC BY 4.0 https://creativecommons.org/licenses/by/4.0/')
  return sources.join(' | ')
}

export function csvText(result, rows = result.rows) {
  summarizeSize(rows, false)
  const meta = result.meta,
    columns = fields(meta)
  const names = columns.map((c) => c[0])
  const lib = meta.library
  const provenance = [
    (meta.example ? '合成示例 · ' : '') + modes[meta.mode],
    species[meta.species],
    lib.name,
    lib.version,
    lib.id === 'custom' ? lib.sha256 : lib.source,
    credits(meta),
    meta.N,
    meta.n,
    meta.alpha,
  ]
  let chunks = 1
  for (const r of rows) {
    let n = 0
    for (const unused of segments(r.genes)) n++
    chunks = Math.max(chunks, n)
  }
  if ((chunks + columns.length + provenance.length) * rows.length > 5000000 || chunks > 16000) tooLarge()
  const title = meta.mode === 'gsea' ? '核心成员' : '命中基因'
  for (let i = 1; i <= chunks; i++) names.push(title + (chunks === 1 ? '' : ' ' + i))
  const headers = [
    ...names,
    '分析模式',
    '物种',
    '基因库',
    '版本',
    '来源或 GMT SHA-256',
    '署名与许可',
    '背景 N',
    '有效查询或排名 n',
    'BH 阈值',
  ]
  const footer = ',' + provenance.map(csvCell).join(',') + '\r\n'
  const out = ['\ufeff' + headers.map(csvCell).join(',') + '\r\n']
  let chars = out[0].length
  for (const row of rows) {
    const values = columns.map((c) => c[3](row))
    for (const s of segments(row.genes)) values.push(s)
    while (values.length < names.length) values.push('')
    const line = values.map(csvCell).join(',') + footer
    if ((chars += line.length) > 48 * MiB) tooLarge()
    out.push(line)
  }
  return out.join('')
}

// Compress incrementally. Never concatenate entire worksheet XML strings.
function archive() {
  const buffers = []
  let bytes = 0,
    raw = 0,
    file,
    pending = ''
  const zip = new Zip((error, chunk) => {
    if (error) throw error
    if ((bytes += chunk.length) > 64 * MiB) tooLarge()
    buffers.push(chunk)
  })
  function write(xml, last = false) {
    pending += xml
    if (!last && pending.length < 65536) return
    const part = strToU8(pending)
    if ((raw += part.length) > 384 * MiB) tooLarge()
    file.push(part, last)
    pending = ''
  }
  return {
    open(path, xml) {
      file = new ZipDeflate(path, { level: 3 })
      file.mtime = new Date(2020, 0, 1)
      zip.add(file)
      write(XML + (xml ?? ''), xml !== undefined)
    },
    write,
    finish() {
      zip.end()
      const out = new Uint8Array(bytes)
      let offset = 0
      for (const buf of buffers) {
        out.set(buf, offset)
        offset += buf.length
      }
      return out
    },
  }
}

function styles() {
  const fonts = [
    [10, '213D50'],
    [10, 'FFFFFF', true],
    [17, 'FFFFFF', true],
    [11, 'FFFFFF'],
    [10, PINE, true],
    [18, NAVY, true],
    [10, NAVY, true],
  ]
    .map(
      ([size, color, bold]) =>
        '<font>' +
        (bold ? '<b/>' : '') +
        '<sz val="' +
        size +
        '"/><color rgb="FF' +
        color +
        '"/><name val="Microsoft YaHei"/></font>',
    )
    .join('')
  const fills = ['none', 'gray125', NAVY, PINE, 'F0F6FA', 'DFF3EE', 'F5F8FC']
    .map((c, i) =>
      i < 2
        ? '<fill><patternFill patternType="' + c + '"/></fill>'
        : '<fill><patternFill patternType="solid"><fgColor rgb="FF' +
          c +
          '"/><bgColor indexed="64"/></patternFill></fill>',
    )
    .join('')
  const formats = []
  function add(font, fill, align, numFmt = 0, wrap = false) {
    formats.push(
      '<xf numFmtId="' +
        numFmt +
        '" fontId="' +
        font +
        '" fillId="' +
        fill +
        '" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1" applyNumberFormat="1">' +
        '<alignment horizontal="' +
        align +
        '" vertical="center" ' +
        (align === 'center' ? '' : 'indent="1" ') +
        (wrap ? 'wrapText="1" ' : '') +
        '/></xf>',
    )
  }
  add(0, 0, 'left')
  add(1, 2, 'left') // 1. Column header
  add(2, 2, 'left') // 2. Cover title
  add(3, 3, 'left') // 3. Context bar
  add(4, 5, 'center') // 4. Metric heading
  add(5, 4, 'center', 3) // 5. Metric value
  add(1, 3, 'left') // 6. Section
  add(0, 4, 'left', 0, true)
  add(4, 5, 'center') // 8. Highlight
  const types = [
    ['text', 0, 'left'],
    ['id', 49, 'left', 6],
    ['int', 3, 'right'],
    ['dec', 164, 'right'],
    ['sci', 165, 'right'],
    ['pct', 166, 'right'],
    ['wrap', 0, 'left'],
    ['badge', 0, 'center'],
  ]
  const indices = {}
  for (const [key, fmt, align, font = 0] of types) {
    indices[key] = formats.length
    for (const fill of [0, 6]) add(font, fill, align, fmt, key === 'wrap')
  }
  const xml =
    '<styleSheet xmlns="' +
    MAIN +
    '"><numFmts count="3">' +
    '<numFmt numFmtId="164" formatCode="0.0000"/>' +
    '<numFmt numFmtId="165" formatCode="0.0000E+00"/>' +
    '<numFmt numFmtId="166" formatCode="0.0000%"/></numFmts>' +
    '<fonts count="7">' +
    fonts +
    '</fonts><fills count="7">' +
    fills +
    '</fills>' +
    '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
    '<cellXfs count="' +
    formats.length +
    '">' +
    formats.join('') +
    '</cellXfs>' +
    '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'
  return { xml, indices }
}

const theme = styles()
function cell(addr, value, style) {
  const open = '<c r="' + addr + '" s="' + style + '"'
  if (value == null || value === '') return open + '/>'
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return open + '/>'
    if (value === 0 || (Math.abs(value) >= 2.2250738585072014e-308 && Math.abs(value) <= 9.99999999999999e307))
      return open + '><v>' + value + '</v></c>'
    // Excel can silently coerce subnormals to zero. Preserve them as text.
    value = value === Number.MIN_VALUE ? '<1E-323' : String(value)
  }
  return open + ' t="inlineStr"><is><t xml:space="preserve">' + escape(value) + '</t></is></c>'
}

function makeBook() {
  const output = archive(),
    names = []
  function sheet(name, count, columns, freeze, color) {
    if (!Number.isSafeInteger(count) || count > 1048576 || count < 1 || columns.length > 26) tooLarge()
    names.push(name)
    output.open('xl/worksheets/sheet' + names.length + '.xml')
    const ref = 'A1:' + letters[columns.length - 1] + count
    const pane =
      freeze == null
        ? ''
        : '<pane ' +
          (freeze ? 'xSplit="' + freeze + '" ' : '') +
          'ySplit="1" topLeftCell="' +
          letters[freeze] +
          '2" activePane="bottom' +
          (freeze ? 'Right' : 'Left') +
          '" state="frozen"/>'
    const cols = columns
      .map(([, w], i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>')
      .join('')
    output.write(
      '<worksheet xmlns="' +
        MAIN +
        '"><sheetPr><tabColor rgb="FF' +
        color +
        '"/><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="' +
        ref +
        '"/>' +
        '<sheetViews><sheetView workbookViewId="0" showGridLines="0" zoomScale="90">' +
        pane +
        '</sheetView></sheetViews><sheetFormatPr defaultRowHeight="20"/><cols>' +
        cols +
        '</cols><sheetData>',
    )
    let line = 0
    return {
      row(values, height, explicit) {
        const n = ++line
        let xml = '<row r="' + n + '"' + (height ? ' ht="' + height + '" customHeight="1"' : '') + '>'
        for (let i = 0; i < values.length; i++) {
          if (explicit && !(i in values)) continue
          let type = columns[i][2] ?? 'text'
          if (type === 'dec' && values[i] && Math.abs(values[i]) < 0.0001) type = 'sci'
          const style = explicit ?? (type === 'badge' && values[i] === '是' ? 8 : theme.indices[type] + (n % 2))
          xml += cell(letters[i] + n, values[i], style)
        }
        output.write(xml + '</row>')
      },
      close(extra = '') {
        if (line !== count) throw new Error('工作表行数校验失败。')
        output.write(
          '</sheetData>' +
            (freeze == null ? '' : '<autoFilter ref="' + ref + '"/>') +
            extra +
            '<pageMargins left="0.3" right="0.3" top="0.5" bottom="0.5" header="0.2" footer="0.2"/>' +
            '<pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>',
          true,
        )
      },
    }
  }
  function table(name, columns, count, rows, freeze = 1, color = NAVY, bar = -1) {
    const page = sheet(name, count + 1, columns, freeze, color)
    page.row(
      columns.map((c) => c[0]),
      30,
      1,
    )
    for (const row of rows) {
      const values = columns[0][3] ? columns.map((c) => c[3](row)) : row
      page.row(values, name === '参数与来源' ? 38 : 0)
    }
    const range = letters[bar] + '2:' + letters[bar] + (count + 1)
    page.close(
      bar < 0 || !count
        ? ''
        : '<conditionalFormatting sqref="' +
            range +
            '"><cfRule type="dataBar" priority="1">' +
            '<dataBar><cfvo type="num" val="0"/><cfvo type="max"/><color rgb="FF70C9B2"/></dataBar>' +
            '</cfRule></conditionalFormatting>',
    )
  }
  function finish() {
    const links = (rows) =>
      '<Relationships xmlns="' +
      PKG +
      '/relationships">' +
      rows
        .map(
          ([type, path], i) =>
            '<Relationship Id="rId' + (i + 1) + '" Type="' + REL + '/' + type + '" Target="' + path + '"/>',
        )
        .join('') +
      '</Relationships>'
    output.open('_rels/.rels', links([['officeDocument', 'xl/workbook.xml']]))
    const parts = names.map((name, i) => 'worksheets/sheet' + (i + 1) + '.xml')
    output.open(
      'xl/_rels/workbook.xml.rels',
      links([...parts.map((p) => ['worksheet', p]), ['styles', 'styles.xml']]),
    )
    output.open(
      'xl/workbook.xml',
      '<workbook xmlns="' +
        MAIN +
        '" xmlns:r="' +
        REL +
        '"><bookViews><workbookView activeTab="0"/></bookViews><sheets>' +
        names
          .map((name, i) => '<sheet name="' + name + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>')
          .join('') +
        '</sheets></workbook>',
    )
    output.open('xl/styles.xml', theme.xml)
    const definition = (path, type) =>
      '<Override PartName="/xl/' + path + '" ContentType="' + MIME + type + '+xml"/>'
    output.open(
      '[Content_Types].xml',
      '<Types xmlns="' +
        PKG +
        '/content-types">' +
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
        '<Default Extension="xml" ContentType="application/xml"/>' +
        definition('workbook.xml', 'sheet.main') +
        definition('styles.xml', 'styles') +
        parts.map((p) => definition(p, 'worksheet')).join('') +
        '</Types>',
    )
    return output.finish()
  }
  return { sheet, table, finish }
}

function overview(book, { meta: m, rows }, selected, packed) {
  const gsea = m.mode === 'gsea'
  const columns = [
    ['序号', 10, 'int'],
    ['条目 ID', 23, 'id'],
    ['条目名称', 49, 'wrap'],
    [gsea ? '核心数' : '命中数', 13, 'int'],
    [gsea ? 'ES' : '期望数', 14, 'dec'],
    [gsea ? 'NES' : '富集倍数', 15, 'dec'],
    ['P 值', 17, 'sci'],
    ['BH q 值', 17, 'sci'],
  ]
  const data = [],
    merges = []
  function line(text, height, style) {
    const n = data.push([[text], height, style])
    merges.push('A' + n + ':H' + n)
  }
  line('PathwayLens    /    基因富集分析', 42, 2)
  line(
    [modes[m.mode], species[m.species], m.library.name, m.library.version, clip(clean(m.inputName), 38)]
      .filter(Boolean)
      .join('     ·     '),
    29,
    3,
  )
  for (const [items, style] of [
    [['输入行数', gsea ? '有效排名基因' : '有效查询基因', '检验集合数', '显著集合数'], 4],
    [[m.inputCount, m.n, rows.length, selected], 5],
  ]) {
    const values = []
    for (let i = 0; i < 4; i++) values[2 * i] = items[i]
    const n = data.push([values, style === 5 ? 36 : 25, style])
    for (let i = 0; i < 8; i += 2) merges.push(letters[i] + n + ':' + letters[i + 1] + n)
  }
  line(
    '背景 N = ' +
      m.N +
      '    ·    ' +
      m.backgroundType +
      '    ·    ' +
      '集合大小 ' +
      m.minSize +
      '–' +
      m.maxSize +
      '    ·    显著阈值 BH q ≤ ' +
      m.alpha,
    31,
    7,
  )
  const leaders = rows.filter((r) => r.hits > 0).slice(0, 10)
  line(
    leaders.length
      ? '命中条目速览    /    按 P 值升序列出前 ' + leaders.length + ' 项，显著性以 BH q 为准'
      : '本次没有符合条件的命中条目',
    26,
    6,
  )
  if (leaders.length) {
    data.push([columns.map((c) => c[0]), 27, 1])
    leaders.forEach((r, i) =>
      data.push([[i + 1, r.id, r.name, r.hits, gsea ? r.es : r.expected, gsea ? r.nes : r.fold, r.p, r.q], 36]),
    )
  }
  line('如何核对结果', 26, 6)
  line(
    gsea
      ? '正 ES 表示集合偏向高分端，负 ES 表示偏向低分端。NES 由同号随机集合分数归一化。BH q 为名义 P 的多重校正值。'
      : '富集倍数等于实际命中数除以期望命中数。单侧超几何检验纳入所有合格集合，零命中集合也参与 BH 校正。',
    34,
    7,
  )
  line('在“全部结果”中按条目 ID 查找统计量。“显著结果”仅包含达到当前阈值的条目。请在“映射审计”中核对输入。', 34, 7)
  if (packed)
    line('成员关系超过 45 万条。“成员分段”按条目保存完整 JSON 列表，按分段序号合并可还原原始成员。', 33, 7)
  line('研究用途。富集提示统计关联，解读时须结合实验设计、背景覆盖和基因集之间的重叠。', 28, 7)
  if (m.warnings?.length) {
    line('本次分析提示', 26, 6)
    for (const w of m.warnings) line(w, 33, 7)
  }
  const page = book.sheet('分析概览', data.length, columns, null, PINE)
  for (const entry of data) page.row(...entry)
  page.close(
    '<mergeCells count="' +
      merges.length +
      '">' +
      merges.map((m) => '<mergeCell ref="' + m + '"/>').join('') +
      '</mergeCells>',
  )
}

function results(book, meta, rows, selected, membersPage) {
  const fieldsForMode = fields(meta)
  const columns = [
    ...fieldsForMode,
    [
      meta.mode === 'gsea' ? '核心成员' : '命中基因',
      75,
      'text',
      (r) => {
        const iter = segments(r.genes)
        const first = iter.next().value
        return iter.next().done ? first : first + ' … （完整列表见“' + membersPage + '”）'
      },
    ],
  ]
  book.table('全部结果', columns, rows.length, rows, 1, NAVY, fieldsForMode.length - 1)
  book.table('显著结果', columns, selected.length, selected, 1, PINE, fieldsForMode.length - 1)
}

function members(book, rows, ranking, total, name) {
  const gsea = ranking != null
  if (large(total)) {
    function* packets() {
      for (const r of rows) {
        const lists = !gsea
          ? [['命中', r.genes]]
          : r.members
            ? [
                ['核心', r.genes],
                ['全部匹配', r.members],
              ]
            : [['核心', r.genes]]
        for (const [kind, genes] of lists) {
          let n = 0
          for (const group of segments(genes, true)) yield [r.id, kind, ++n, group]
        }
      }
    }
    let count = 0
    for (const packet of packets()) count++
    book.table(
      name,
      [
        ['条目 ID', 27, 'id'],
        ['成员类型', 17],
        ['分段序号', 16, 'int'],
        ['成员列表（JSON 数组）', 95],
      ],
      count,
      packets(),
      1,
      PINE,
    )
    return
  }
  const columns = [
    ['条目 ID', 28, 'id'],
    [gsea ? '集合成员' : '命中基因', 27, 'id'],
  ]
  if (gsea) columns.push(['核心成员', 15, 'badge'], ['排名', 15, 'int'], ['排序分数', 20, 'sci'])
  columns.push(['BH q 值', 18, 'sci'])
  const positions = gsea ? new Map(ranking.map(([g], i) => [g, i])) : null
  function* pairs() {
    for (const row of rows) {
      if (gsea) {
        const edge = new Set(row.genes)
        for (const g of row.members ?? row.genes) {
          const i = positions.get(g)
          yield [row.id, g, yes(edge.has(g)), i == null ? null : i + 1, ranking[i]?.[1], row.q]
        }
      } else for (const g of row.genes) yield [row.id, g, row.q]
    }
  }
  book.table(name, columns, total, pairs(), 1, PINE)
}

function auditTables(book, result, ranking) {
  const { audit = [], backgroundAudit = [], meta: m } = result
  const columns = [
    ['原表行号', 16, 'int', (x) => x.row],
    ['原始编号', 28, 'id', (x) => x.id],
    ['标准符号', 22, 'id', (x) => x.symbol],
    ['处理状态', 19, 'text', (x) => x.status],
    ['纳入', 12, 'badge', (x) => yes(x.included)],
    ['核对说明', 55, 'text', (x) => x.note],
  ]
  const extra = []
  if (m.mode === 'de') extra.push(['log2FC', 18, 'sci', (x) => x.score], ['输入校正 P', 18, 'sci', (x) => x.adj])
  if (ranking) extra.push(['排序分数', 19, 'sci', (x) => x.score])
  book.table('映射审计', [...columns, ...extra], audit.length, audit)
  if (ranking) {
    book.table(
      '完整排名',
      [
        ['排名', 16, 'int', (x) => x[0]],
        ['标准符号', 30, 'id', (x) => x[1]],
        ['排序分数', 24, 'sci', (x) => x[2]],
      ],
      ranking.length,
      ranking.map(([g, s], i) => [i + 1, g, s]),
    )
  } else if (backgroundAudit.length) {
    book.table('背景审计', columns, backgroundAudit.length, backgroundAudit)
  } else if (m.mode === 'de') {
    const measured = audit.filter((x) => x.included || x.status === '仅背景')
    book.table(
      '背景审计',
      [...columns.slice(0, 4), ['入选查询', 16, 'badge', (x) => yes(x.included)], ...extra],
      measured.length,
      measured,
    )
  } else if (result.background?.length) {
    const query = new Set(audit.filter((x) => x.included).map((x) => x.symbol))
    book.table(
      '背景审计',
      [
        ['背景成员', 32, 'id', (g) => g],
        ['入选查询', 20, 'badge', (g) => yes(query.has(g))],
      ],
      result.background.length,
      result.background,
    )
  } else {
    const info = [
      ['背景定义', m.backgroundType],
      ['背景基因数 N', m.N],
      ['基因库', m.library.name],
      ['库版本', m.library.version],
      ['背景外查询数', m.excluded?.length || 0],
      ...(m.excluded ?? []).map((g) => ['背景外查询', g]),
    ]
    book.table(
      '背景审计',
      [
        ['项目', 27, 'id'],
        ['值', 70],
      ],
      info.length,
      info,
    )
  }
}

function provenance(book, meta) {
  const lib = meta.library
  const entries = [
    ['分析', 'PathwayLens 版本', meta.version],
    ['分析', '分析模式', modes[meta.mode]],
    ['分析', '物种', species[meta.species]],
    ['分析', '输入', meta.inputName],
    ['分析', '有效查询或排名基因 n', meta.n],
    ['分析', '其中有注释的基因', meta.annotated],
    ['分析', '背景', meta.backgroundType],
    ['分析', '背景大小 N', meta.N],
    ['分析', '已检验集合', meta.tested],
    ['分析', '未通过检验条件', meta.filtered],
    ['分析', '校正范围', '全部合格集合，采用 Benjamini–Hochberg 法校正。'],
    [
      '分析',
      '计算方法',
      meta.mode === 'gsea'
        ? '预排序加权 ES，同号置换尾概率使用加一修正。'
        : '单侧超几何检验，使用包含实际命中数的上尾概率。',
    ],
    ['分析', '精度', '极小概率可查 −log10 列。Excel 无法表示的超小数值以文本保存。'],
    ['基因库', '库 ID', lib.id],
    ['基因库', '名称', lib.name],
    ['基因库', '版本', lib.version],
    ['基因库', '来源', lib.source],
    ['基因库', 'DOI', lib.doi],
    ['基因库', 'SHA-256', lib.sha256],
    ['基因库', '上游许可', lib.license],
    ['基因库', '证据代码', lib.evidence],
    ['基因库', '署名与改动说明', credits(meta)],
    ['基因库', '原始集合数', lib.terms],
    ['基因库', '原始基因数', lib.genes],
    ['标识符', '映射快照', meta.idSnapshot],
  ]
  const paramNames = {
    minSize: '最小集合大小',
    maxSize: '最大集合大小',
    alpha: '显著阈值 BH q',
    columns: '选用列',
    sheet: '工作表',
    direction: '差异方向',
    absFC: '最小 |log2FC|',
    adjP: '输入校正 P 上限',
    permutations: '置换次数',
    weight: '权重指数',
    seed: '随机种子',
    inputSha256: '输入 SHA-256',
    backgroundSha256: '背景 SHA-256',
  }
  const params = {
    minSize: meta.minSize,
    maxSize: meta.maxSize,
    alpha: meta.alpha,
    permutations: meta.permutations,
    weight: meta.weight,
    seed: meta.seed,
    ...meta.parameters,
  }
  for (const [key, value] of Object.entries(params)) {
    const v = key === 'direction' ? ({ up: '上调', down: '下调', both: '双向' }[value] ?? value) : value
    entries.push(['参数', paramNames[key] ?? key, v])
  }
  if (meta.tied != null) entries.push(['排名', '同分额外行数', meta.tied])
  for (const [k, v] of Object.entries(meta.counts ?? {})) entries.push(['输入行统计', k, v])
  for (const [k, v] of Object.entries(meta.backgroundCounts ?? {})) entries.push(['背景行统计', k, v])
  for (const [i, w] of (meta.warnings ?? []).entries()) entries.push(['提示', i + 1, w])
  const rows = entries
    .filter(([, , v]) => v != null && v !== '')
    .map(([group, k, v]) => [group, k, typeof v === 'object' ? JSON.stringify(v) : v])
  book.table(
    '参数与来源',
    [
      ['类别', 18, 'id'],
      ['项目', 31],
      ['记录值', 86, 'wrap'],
    ],
    rows.length,
    rows,
    1,
    PINE,
  )
}

export function workbook(result) {
  const { meta, rows } = result
  const gsea = meta.mode === 'gsea'
  for (const list of [result.audit, result.backgroundAudit, result.ranked, result.background]) {
    if (list && (!Array.isArray(list) || list.length > 500000)) tooLarge()
  }
  const total = summarizeSize(rows, gsea)
  const selected = rows.filter((r) => r.q <= meta.alpha)
  const ranking = gsea
    ? (result.ranked ?? []).slice().sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    : null
  const membersPage = large(total) ? '成员分段' : gsea ? '集合与核心成员' : '命中成员'
  const book = makeBook()
  overview(book, result, selected.length, large(total))
  results(book, meta, rows, selected, membersPage)
  members(book, rows, ranking, total, membersPage)
  auditTables(book, result, ranking)
  provenance(book, meta)
  return book.finish()
}
