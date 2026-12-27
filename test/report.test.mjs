import test from 'node:test'
import assert from 'node:assert/strict'
import { strFromU8, unzipSync } from 'fflate'
import { SaxesParser } from 'saxes'
import { csvText, workbook } from '../src/report.js'
import { gsea, ora } from '../src/stats.js'

const library = {
  id: 'custom',
  name: '合成库',
  source: 'fixture.gmt',
  terms: 2,
  genes: 8,
  version: '1',
  sha256: 'f'.repeat(64),
}
const terms = [
  { id: 'T1', name: 'Alpha & Beta', genes: ['A', 'B'] },
  { id: 'T2', name: 'Other', genes: ['C', 'D', 'E', 'F', 'G', 'H'] },
]
const ranked = [
  ['A', 4],
  ['B', 3],
  ['C', 2],
  ['D', 1],
  ['E', -1],
  ['F', -2],
  ['G', -3],
  ['H', -4],
]

function example(mode = 'ora') {
  const data =
    mode === 'gsea' ? gsea({ ranked, terms, minSize: 1 }) : ora({ genes: ['A', 'B'], terms, minSize: 1 })
  const audit = ranked.slice(0, mode === 'ora' ? 2 : 8).map(([symbol, score], i) => ({
    row: i + 2,
    id: symbol,
    symbol,
    included: i < 2 || mode === 'gsea',
    status: i < 2 ? '纳入' : '仅背景',
    note: '原始编号',
    score,
    adj: 0.02,
  }))
  Object.assign(data.meta, {
    mode,
    library,
    species: 'custom',
    alpha: 0.08,
    inputCount: audit.length,
    backgroundType: '完整测试背景',
    inputName: 'example.tsv',
    parameters: { inputSha256: 'a'.repeat(64), columns: 'id / score' },
    version: 'test',
    idSnapshot: '原始编号',
  })
  if (mode === 'gsea') {
    data.ranked = ranked.toReversed()
    for (const row of data.rows) row.members = terms.find((t) => t.id === row.id).genes
  }
  return { ...data, audit }
}

// Parse all parts, independently reconstruct row arrays, and flag any active
// workbook content. Does not reuse the application XLSX parser.
function inspect(bytes) {
  assert.ok(bytes instanceof Uint8Array)
  const files = unzipSync(bytes)
  assert.ok(files['[Content_Types].xml'] && files['xl/styles.xml'])
  const sheets = [],
    names = []
  for (const [file, contents] of Object.entries(files)) {
    const xml = strFromU8(contents)
    const data = []
    let row, value, type
    const parser = new SaxesParser({ xmlns: true })
    parser.on('opentag', (t) => {
      assert.ok(!['f', 'hyperlink', 'externalLink', 'oleObject'].includes(t.local))
      if (t.local === 'Relationship') assert.notEqual(t.attributes.TargetMode?.value, 'External')
      if (t.local === 'sheet') names.push(t.attributes.name.value)
      if (t.local === 'row') {
        row = []
        data.push(row)
      }
      if (t.local === 'c') {
        value = ''
        type = t.attributes.t?.value
      }
    })
    parser.on('text', (s) => {
      if (value != null) value += s
    })
    parser.on('closetag', (t) => {
      if (t.local === 'c') {
        assert.ok(value.length <= 32767)
        row.push(type === 'inlineStr' || !value ? value : Number(value))
        value = undefined
      }
    })
    parser.write(xml).close()
    const id = /^xl\/worksheets\/sheet(\d+)\.xml$/.exec(file)
    if (id) {
      if (id[1] !== '1') {
        assert.match(xml, /state="frozen"/)
        assert.match(xml, /<autoFilter /)
      }
      sheets[Number(id[1]) - 1] = data
    }
  }
  assert.equal(sheets.length, 7)
  assert.equal(names.length, 7)
  return Object.fromEntries(names.map((name, i) => [name, sheets[i]]))
}

test('ORA workbook contains complete and significant families, counts, audit and provenance', () => {
  const result = example()
  const bytes = workbook(result)
  assert.deepEqual(bytes, workbook(result))
  const s = inspect(bytes)
  assert.deepEqual(Object.keys(s), [
    '分析概览',
    '全部结果',
    '显著结果',
    '命中成员',
    '映射审计',
    '背景审计',
    '参数与来源',
  ])
  assert.deepEqual(s.分析概览[3], [2, 2, 2, 1])
  assert.equal(s.全部结果.length, 3)
  assert.equal(s.显著结果.length, 2)
  assert.equal(s.显著结果[1][0], 'T1')
  assert.equal(s.全部结果[1][1], 'Alpha & Beta')
  assert.equal(s.全部结果[1][3], result.rows[0].p)
  assert.equal(s.全部结果[1][4], result.rows[0].q)
  assert.equal(s.全部结果[2][4], 1)
  assert.deepEqual(
    s.命中成员.slice(1).map((row) => row[1]),
    ['A', 'B'],
  )
  assert.ok(s.参数与来源.some((row) => row[2] === library.sha256))
  assert.ok(s.参数与来源.some((row) => row[2] === 'a'.repeat(64)))
})

test('DE and custom background sheets preserve query decisions and excluded rows', () => {
  const result = example('de')
  const s = inspect(workbook(result))
  assert.equal(s.背景审计.length, 9)
  assert.equal(s.背景审计[1][4], '是')
  assert.equal(s.背景审计[8][4], '否')
  assert.equal(s.映射审计[1].at(-1), 0.02)
  const custom = example()
  custom.backgroundAudit = result.audit
  const t = inspect(workbook(custom))
  assert.equal(t.背景审计.length, 9)
  assert.equal(t.背景审计[8][3], '仅背景')
  delete custom.backgroundAudit
  custom.background = ranked.map((x) => x[0])
  const u = inspect(workbook(custom))
  assert.deepEqual(u.背景审计[8], ['H', '否'])
})

test('GSEA output reconstructs sorted scores, full memberships and leading edge flags', () => {
  const result = example('gsea')
  result.rows[0].nes = null
  const s = inspect(workbook(result))
  assert.deepEqual(
    s.完整排名.slice(1).map((row) => row.slice(1)),
    ranked,
  )
  assert.equal(s.集合与核心成员.length, 9)
  assert.equal(
    s.集合与核心成员.filter((row) => row[2] === '是').length,
    result.rows.reduce((n, r) => n + r.hits, 0),
  )
  assert.equal(s.全部结果[1][9], '')
  assert.deepEqual(result.ranked, ranked.toReversed())
})

test('Static inline text and guarded CSV survive control characters, quotes and formula prefixes', () => {
  const result = example()
  result.rows[0].name = ' \t=1+2,"A"\n<e>&\u0000'
  result.rows[0].id = '＠example'
  result.rows[0].genes = ['-x', '+y']
  result.audit[0].id = '=1+2'
  result.audit[1].id = 'ID\uD800_😀'
  const s = inspect(workbook(result))
  assert.equal(s.全部结果[1][0], '＠example')
  assert.equal(s.映射审计[1][1], '=1+2')
  assert.equal(s.映射审计[2][1], 'ID _😀')
  assert.ok(s.全部结果[1][1].includes('<e>&'))
  const csv = csvText(result, result.rows.slice(0, 1))
  assert.ok(csv.startsWith('\ufeff'))
  assert.ok(csv.includes('"\'＠example"'))
  assert.ok(csv.includes('"\'  =1+2,""A"" <e>& "'))
  assert.ok(csv.includes('"\'-x; +y"'))
  assert.equal(csv.split('\r\n').length, 3)
  assert.equal(csvText(result, []).split('\r\n').length, 2)
})

test('Empty result workbook retains all headers and a meaningful overview', () => {
  const result = example()
  result.rows = []
  const s = inspect(workbook(result))
  assert.deepEqual(s.分析概览[3], [2, 2, 0, 0])
  assert.equal(s.全部结果.length, 1)
  assert.equal(s.显著结果.length, 1)
  assert.equal(s.命中成员.length, 1)
})

test('Very long lists split at symbol boundaries and keep every identifier', () => {
  const result = example()
  const genes = Array.from({ length: 1000 }, (_, i) => 'Z'.repeat(80) + i)
  result.rows[0].genes = genes
  result.rows[0].name = 'x'.repeat(32765) + '😀'.repeat(500)
  result.rows[0].p = Number.MIN_VALUE
  const s = inspect(workbook(result))
  assert.equal(s.全部结果[1][3], '<1E-323')
  assert.ok(s.全部结果[1][1].endsWith('（已截短）'))
  assert.ok(s.全部结果[1].at(-1).includes('命中成员'))
  assert.deepEqual(
    s.命中成员.slice(1).map((r) => r[1]),
    genes,
  )
  const csv = csvText(result)
  assert.ok(csv.includes('命中基因 4'))
  assert.ok(csv.includes(genes.at(-1)))
})

test('Large membership exports switch to lossless segmented JSON and reject excessive jobs', () => {
  const result = example()
  const genes = Array.from({ length: 5001 }, (_, i) => 'A;' + i)
  result.rows = Array.from({ length: 90 }, (_, i) => ({ ...result.rows[0], genes, id: 'SET' + i, q: 1 }))
  const s = inspect(workbook(result))
  const groups = s.成员分段.slice(1)
  assert.deepEqual(
    groups.filter((r) => r[0] === 'SET89').flatMap((r) => JSON.parse(r[3])),
    genes,
  )
  assert.equal(
    groups.reduce((n, row) => n + JSON.parse(row[3]).length, 0),
    450090,
  )
  const excessive = { ...result, rows: Array(100001).fill(result.rows[0]) }
  assert.throws(() => workbook(excessive), /报告过大/)
  assert.throws(() => csvText(excessive), /报告过大/)
})
