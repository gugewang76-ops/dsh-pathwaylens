import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { strToU8, zipSync } from 'fflate'
import { analyze, catalog, sha, sourceLink, summarize } from '../src/core.js'
import { demo } from '../src/examples.js'
import { readInput, MiB } from '../src/io.js'
import { workbook } from '../src/report.js'

// Exercise the public analysis entry point with the shipped snapshots only.
const load = (id) =>
  readFile(
    new URL(id === 'identities' ? '../ids/identities.tsv.gz' : '../data/' + id + '.json.gz', import.meta.url),
  )
const local = (text, opts = {}) => analyze({ input: { text }, opts }, load)
const custom = (text, library, opts = {}, bg) =>
  analyze(
    {
      opts: { species: 'custom', library: 'custom', minSize: 1, ...opts },
      input: { text },
      gmt: { text: library, name: 'sets.gmt' },
      background: bg ? { text: bg } : undefined,
    },
    () => assert.fail('Private GMT analysis must not request a built-in index'),
  )
const byId = (rows) => new Map(rows.map((r) => [r.id, r]))
const bytes = (text, name = 'input.csv') => ({ name, bytes: strToU8(text) })
const toy = 'A_SET\tAlpha\tA\tB\tC\nB_SET\tBeta\tD\tE\tF'

test('all human and mouse snapshots load, match their checksums and cover the ORA example', async (t) => {
  for (const species of ['human', 'mouse']) {
    const libraries = catalog.filter((x) => x.species === species)
    assert.equal(libraries.length, 5)
    assert.equal(new Set(libraries.map((x) => x.id)).size, libraries.length)
    for (const lib of libraries)
      await t.test(lib.id, async () => {
        const job = demo('ora', species)
        job.opts.library = lib.id
        const { meta, rows, audit } = await analyze(job, load)
        assert.equal(meta.library.id, lib.id)
        assert.equal(meta.N, lib.genes)
        assert.equal(meta.tested + meta.filtered, lib.terms)
        assert.equal(meta.tested, rows.length)
        assert.equal(meta.n, audit.filter((x) => x.included).length)
        assert.equal(meta.annotated, meta.n)
        assert.equal(meta.inputCount, 25)
        assert(meta.n >= 20 && meta.n <= meta.inputCount)
        assert.equal(meta.significant, rows.filter((x) => x.q <= meta.alpha).length)
        assert(meta.significant > 0)
        assert(rows[0].hits >= 2)
        assert.match(
          sourceLink(lib, rows[0].id),
          /^https:\/\/(reactome\.org|www\.wikipathways\.org|amigo\.geneontology\.org)\//,
        )
        if (lib.id === 'reactome-mouse') assert.match(meta.warnings.join(' '), /IEA/)
        if (lib.id === 'reactome-human') {
          const missing = byId(audit).get('MKI67')
          assert.equal(missing.status, '背景外')
          assert.equal(missing.included, false)
          assert.match(missing.note, /库中无注释/)
        }
      })
  }
})

test('species/library mismatches fail before I/O, damaged annotations and IDs fail closed', async () => {
  for (const opts of [
    { species: 'mouse' },
    { library: 'custom' },
    { species: 'custom' },
    { library: '../bad' },
    { mode: 'other' },
    { alpha: 0 },
    { alpha: NaN },
  ]) {
    await assert.rejects(
      analyze({ opts, input: { text: 'TP53' } }, () => assert.fail('Unexpected I/O')),
      /物种|数据库|GMT|BH/,
    )
  }
  for (const corrupt of ['identities', 'reactome-human']) {
    await assert.rejects(
      analyze(demo(), (id) => (id === corrupt ? new Uint8Array([1]) : load(id))),
      /校验/,
    )
  }
})

test('one-to-many aliases are withheld and stable IDs collapse to one human symbol', async () => {
  const input = [
    'ABC1',
    'HER2',
    'ENSG00000141510.16',
    'tp53',
    'P04637',
    'ENTREZ:7157',
    'HGNC:11998',
    'ENSMUSG00000059552.1',
    '1-Mar',
    '2026-03-01',
    '=1+1',
    'NO_SUCH_ID_000',
  ].join('\n')
  const result = await local(input)
  const audit = byId(result.audit)
  const ambiguous = audit.get('ABC1')
  assert.equal(ambiguous.status, '多个候选')
  assert(!ambiguous.symbol && !ambiguous.included)
  assert.deepEqual(ambiguous.note.split(' / ').sort(), ['ABCA1', 'HEATR6'])
  assert.equal(audit.get('HER2').symbol, 'ERBB2')
  assert.match(audit.get('HER2').note, /别名/)
  assert.equal(audit.get('ENSG00000141510.16').symbol, 'TP53')
  for (const id of ['tp53', 'P04637', 'ENTREZ:7157', 'HGNC:11998']) {
    assert.equal(audit.get(id).symbol, 'TP53')
    assert.equal(audit.get(id).status, '重复')
    assert.match(audit.get(id).note, /第 3 行/)
  }
  assert.equal(result.meta.n, 2)
  assert.equal(result.meta.counts['空值或格式异常'], 3)
  assert.equal(result.meta.counts['未匹配'], 2)
  assert(summarize(result).review.some((x) => x.id === 'HER2'))
  assert.match(result.meta.warnings.join(' '), /歧义/)
})

test('mouse Ensembl versions, NCBI, MGI and UniProt map within their own species', async () => {
  const { audit } = await local('ENSMUSG00000059552.1 P02340 MGI:98834 22059 ENSG00000141510.1 Actb', {
    species: 'mouse',
    library: 'reactome-mouse',
  })
  assert.deepEqual(
    audit.map((x) => x.symbol),
    ['Trp53', 'Trp53', 'Trp53', 'Trp53', '', 'Actb'],
  )
  assert.deepEqual(
    audit.map((x) => x.included),
    [true, false, false, false, false, true],
  )
})

test('duplicate symbols after mapping cannot silently select a score or P value', async () => {
  await assert.rejects(local('gene,score\nTP53,2\n7157,3\nINS,-2', { mode: 'gsea' }), /第 3 行.*第 2 行.*TP53/)
  await assert.rejects(local('gene,logFC,padj\nTP53,2,0.1\nP04637,3,0.03', { mode: 'de' }), /同一基因 TP53/)
})

test('custom background preserves unannotated measured genes, de-duplicates rows and counts zero-hit sets', async () => {
  const gmt = '# fixture\nX\tNAD metabolism\tA\tB\tB\tF\nY\tna\tC\tD\nZ\thttps://example.org\tA\tC'
  const input = 'A B A a F'
  const bg = 'A B B C D E'
  const result = await custom(input, gmt, {}, bg)
  const { rows, meta, audit, backgroundAudit } = result
  assert.deepEqual([meta.N, meta.n, meta.tested], [5, 2, 3])
  assert.deepEqual(result.background, ['A', 'B', 'C', 'D', 'E'])
  assert.equal(meta.library.genes, 5)
  assert.equal(meta.library.sha256, await sha(strToU8(gmt)))
  assert.equal(meta.parameters.backgroundSha256, await sha(strToU8(bg)))
  assert.equal(meta.parameters.inputSha256, await sha(strToU8(input)))
  assert.deepEqual(
    audit.map((x) => x.status),
    ['纳入', '纳入', '重复', '背景外', '背景外'],
  )
  assert.equal(backgroundAudit[2].status, '重复')
  assert.match(backgroundAudit.at(-1).note, /无注释/)
  const sets = byId(rows)
  assert.equal(sets.get('X').size, 2)
  assert.equal(sets.get('X').name, 'NAD metabolism')
  assert.equal(sets.get('Y').name, 'Y')
  assert.equal(sets.get('Z').name, 'Z')
  assert.deepEqual(sets.get('X').genes, ['A', 'B'])
  assert.equal(sets.get('Y').p, 1)
  assert(Math.abs(sets.get('X').p - 1 / 10) < 1e-12)
  assert(Math.abs(sets.get('X').q - 3 / 10) < 1e-12)
  const out = summarize(result)
  assert.equal(out.top.length, 2)
  assert(out.top.every((r) => r.hits > 0 && !r.source))
  assert.equal(out.meta.tested, 3)
  assert.equal(out.meta.significant, 0)
})

test('DE threshold boundaries, missing adjusted P, up/down and the all-tested background', async () => {
  const text = [
    'gene,log2FoldChange,padj',
    'A,1,0.05',
    'B,-1,5e-2',
    'C,0.999,0',
    'D,-3,0.051',
    'E,NA,NA',
    'F,2,',
    'U,-0.1,0.4',
  ].join('\n')
  for (const [direction, selected] of [
    ['up', ['A']],
    ['down', ['B']],
    ['both', ['A', 'B']],
  ]) {
    const result = await custom(text, toy, { mode: 'de', direction })
    const { meta, audit } = result
    assert.equal(meta.N, 5)
    assert.deepEqual(result.background, ['A', 'B', 'C', 'D', 'U'])
    assert.equal(meta.n, selected.length)
    assert.deepEqual(
      audit.filter((x) => x.included).map((x) => x.symbol),
      selected,
    )
    assert.equal(meta.counts['缺校正 P 值'], 2)
    assert.equal(meta.counts['仅背景'], 5 - selected.length)
    assert.equal(meta.parameters.direction, direction)
    assert.equal(byId(result.rows).get('B_SET').size, 1)
    assert(!summarize(result).review.some((x) => x.status === '仅背景'))
  }
  await assert.rejects(custom(text, toy, { mode: 'de', direction: 'unknown' }), /方向/)
  await assert.rejects(custom(text, toy, { mode: 'de', absFC: 10 }), /筛选后/)
  await assert.rejects(custom(text, toy, { mode: 'de' }, 'A B'), /背景/)
})

test('GSEA includes unannotated ranks, preserves members and gives repeatable results for a seed', async () => {
  const ranks = 'gene\tscore\nA\t4\nB\t3\nC\t2\nOUT\t1\nD\t-1\nE\t-2\nF\t-3'
  const opts = { mode: 'gsea', permutations: 300, seed: 4711 }
  const first = await custom(ranks, toy, opts)
  const second = await custom(ranks, toy, opts)
  assert.deepEqual(first, second)
  assert.equal(first.meta.N, 7)
  assert.equal(first.meta.annotated, 6)
  assert.equal(first.meta.seed, opts.seed)
  assert.equal(first.meta.permutations, opts.permutations)
  assert.match(first.meta.warnings.join(' '), /少于 100/)
  const rows = byId(first.rows)
  assert.equal(rows.get('A_SET').es, 1)
  assert.equal(rows.get('B_SET').es, -1)
  assert.deepEqual(rows.get('A_SET').members, ['A', 'B', 'C'])
  assert.deepEqual(rows.get('B_SET').genes, ['D', 'E', 'F'])
  assert(summarize(first).top.every((x) => !Object.hasOwn(x, 'members')))
  await assert.rejects(custom(ranks, toy, opts, 'A B'), /背景/)
})

test('built-in DE and ranking demos run with human, mouse and custom libraries', async () => {
  for (const species of ['human', 'mouse', 'custom']) {
    for (const mode of ['de', 'gsea']) {
      const result = await analyze(demo(mode, species), load)
      assert.equal(result.meta.mode, mode)
      assert.equal(result.meta.species, species)
      assert.equal(result.meta.N, result.meta.inputCount)
      assert(result.meta.N >= 100 && result.meta.tested > 0)
      assert.equal(result.meta.n, mode === 'de' ? 25 : result.meta.N)
      if (mode === 'gsea') assert(result.rows.some((x) => x.es < 0) && result.rows.some((x) => x.es > 0))
    }
  }
})

test('the measured background uses its own column name and identifier mapping audit', async () => {
  const input = bytes('target,value\nTP53,3\nMKI67,4\nINS,5')
  const background = bytes('probe\tabundance\n7157\t1\nP04637\t2\nMKI67\t3\nABC1\t4\nEGFR\t5', 'bg.tsv')
  const result = await analyze(
    { input, background, opts: { geneColumn: 'target', backgroundColumn: 'probe', minSize: 1 } },
    load,
  )
  assert.deepEqual(result.background, ['TP53', 'MKI67', 'EGFR'])
  assert.equal(result.meta.N, 3)
  assert.equal(result.meta.n, 2)
  assert.equal(result.meta.annotated, 1)
  assert.deepEqual(result.meta.excluded, ['INS'])
  assert.deepEqual(result.meta.backgroundCounts, { 纳入: 3, 重复: 1, 多个候选: 1 })
  assert.match(result.meta.warnings.join(' '), /自定义背景/)
})

test('summary caps visible hits, review rows and gene lists without truncating the analysis', async () => {
  const genes = Array.from({ length: 50 }, (_, i) => 'g' + i)
  const gmt = 'SET\tna\t' + genes.join('\t') + '\nOther\tna\toutside'
  const result = await custom([...genes, ...genes].join(' '), gmt)
  const summary = summarize(result, 1)
  assert.equal(summary.review.length, 25)
  assert.equal(summary.top[0].genes.length, 40)
  assert(summary.top[0].genesTruncated)
  assert.equal(result.rows[0].genes.length, 50)
  assert.equal(result.rows.length, 2)
  for (const k of [0, 0.1, 31]) assert.throws(() => summarize(result, k), /topK/)
  assert.equal(sourceLink({ id: 'reactome-human' }, 'R-HSA-1#bad'), '')
  assert.equal(sourceLink({ id: 'custom' }, 'R-HSA-1'), '')
})

test('invalid GMT, duplicate sets, empty intersections and all-filtered results are explicit', async () => {
  for (const gmt of ['', '# no sets', 'EMPTY\tna\t', 'terms,desc,A,B', 'A\tna\t' + 'X'.repeat(161)]) {
    await assert.rejects(custom('A B', gmt), /GMT/)
  }
  await assert.rejects(custom('A', toy + '\nA_SET\tother\tA'), /重复/)
  await assert.rejects(custom('a', toy), /没有交集/)
  const filtered = await custom('A B', toy, { minSize: 4 })
  assert.equal(filtered.meta.tested, 0)
  assert.deepEqual(summarize(filtered).top, [])
  assert.match(filtered.meta.warnings.join(' '), /没有集合/)
})

test('plain lists, quoted CSV, named columns, UTF-8 BOM and blank lines retain the correct row', () => {
  const plain = readInput({ text: 'A；B、C D，E\nF;G' })
  assert.deepEqual(
    plain.data.map((r) => r.id),
    [...'ABCDEFG'],
  )
  const csv = bytes('\uFEFF"identifier","rank score",note\r\n"A",+3.5e-2,"x""y,z"\r\n\r\n"B",-2,"a"\r\n')
  const parsed = readInput(csv, 'gsea', { geneColumn: 'identifier', scoreColumn: 'rank score' })
  assert.deepEqual(parsed.data, [
    { id: 'A', score: 0.035, row: 2 },
    { id: 'B', score: -2, row: 4 },
  ])
  const headerless = readInput({ text: 'A 1\nB -2' }, 'gsea')
  assert.deepEqual(
    headerless.data.map((x) => x.score),
    [1, -2],
  )
  const chinese = readInput({ text: '基因名\t倍数变化\t校正P值\nA\t-1\t0.03' }, 'de')
  assert.deepEqual(chinese.data[0], { id: 'A', row: 2, score: -1, adj: 0.03 })
})

test('empty leading TSV headers do not shift gene, effect or adjusted P columns', () => {
  const input = bytes('\tgene\tlog2FoldChange\tpadj\n1\tTP53\t1\t0.01', 'input.tsv')
  assert.deepEqual(readInput(input, 'de').data[0], { id: 'TP53', score: 1, adj: 0.01, row: 2 })
  const blank = readInput(bytes('\n\nGene\nNCBI GENE:7157\n'))
  assert.deepEqual(blank.data, [{ id: 'NCBI GENE:7157', row: 4 }])
  assert.throws(() => readInput({ text: 'probe\tcount\nTP53\t7157' }), /表头/)
  assert.throws(() => readInput(bytes('gene,count\nTP53,1,2')), /表头/)
})

test('ambiguous and missing columns, invalid numeric cells and broken CSV fail clearly', () => {
  assert.throws(() => readInput(bytes('gene,symbol\nA,B')), /多个 gene/)
  assert.equal(readInput(bytes('gene,symbol\nA,B'), 'ora', { geneColumn: 'symbol' }).data[0].id, 'B')
  assert.throws(() => readInput(bytes('probe,other\nA,B')), /表头/)
  assert.throws(() => readInput(bytes('gene,score,stat\nA,1,2'), 'gsea'), /多个 score/)
  assert.throws(() => readInput(bytes('gene,score\nA,1'), 'gsea', { scoreColumn: 'gene' }), /不同/)
  assert.throws(() => readInput(bytes('gene,lfc\nA,1'), 'de'), /adj/)
  assert.throws(() => readInput(bytes('gene,score\n"A,1'), 'gsea'), /引号/)
  for (const value of ['1e999', 'Inf', '1/2', '0x10', '1,2', '=2+2', 'NA', '']) {
    assert.throws(() => readInput(bytes('gene,score\nA,"' + value + '"'), 'gsea'), /有限数值/)
  }
  for (const value of ['-0.1', '2', 'X']) {
    assert.throws(() => readInput(bytes('gene,log2FC,q\nA,2,' + value), 'de'), /校正 P/)
  }
})

test('size, width and encoding limits apply before downstream statistics', () => {
  assert.throws(() => readInput({ bytes: new Uint8Array([0xc3, 0x28]) }), /UTF-8/)
  assert.throws(() => readInput({ bytes: new Uint8Array(12 * MiB + 1) }), /12 MiB/)
  assert.throws(() => readInput({ text: 'A'.repeat(161) }), /编号过长/)
  assert.throws(() => readInput(bytes('gene,' + 'x,'.repeat(256) + 'z\nA')), /256/)
  assert.throws(() => readInput({ text: ' ' }), /非空/)
})

function xlsx(sheet, { extra = {}, book = '', external = false } = {}) {
  const parts = {
    'xl/workbook.xml': book || '<workbook><sheets><sheet r:id="r1" name="Data"/></sheets></workbook>',
    'xl/_rels/workbook.xml.rels':
      '<Relationships><Relationship Id="r1" Type="x/worksheet" ' +
      (external ? 'TargetMode="External" ' : '') +
      'Target="worksheets/sheet1.xml"/></Relationships>',
    'xl/worksheets/sheet1.xml': '<worksheet><sheetData>' + sheet + '</sheetData></worksheet>',
    ...extra,
  }
  return {
    name: 'fixture.xlsx',
    bytes: zipSync(Object.fromEntries(Object.entries(parts).map(([path, text]) => [path, strToU8(text)]))),
  }
}

test('XLSX shared and inline strings, formula caches, dates, sparse rows and errors are distinguished', async () => {
  const sheet =
    '<row r="1"><c r="B1" t="s"><v>0</v></c></row>' +
    '<row r="3"><c r="B3" t="s"><v>1</v></c></row>' +
    '<row r="4"><c r="B4" t="inlineStr"><is><t>B</t></is></c></row>' +
    '<row r="6"><c r="B6" t="str"><f>1+1</f><v>C</v></c></row>' +
    '<row r="7"><c r="B7" s="1"><v>46000</v></c></row>' +
    '<row r="8"><c r="B8" t="e"><v>#DIV/0!</v></c></row>'
  const input = xlsx(sheet, {
    extra: {
      'xl/sharedStrings.xml': '<sst><si><t>gene</t></si><si><r><t>A</t></r><rPh><t>skip</t></rPh></si></sst>',
      'xl/styles.xml': '<styleSheet><cellXfs><xf numFmtId="0"/><xf numFmtId="14"/></cellXfs></styleSheet>',
    },
  })
  const result = await analyze({
    input,
    opts: { species: 'custom', library: 'custom', minSize: 1 },
    gmt: { text: toy },
  })
  assert.equal(result.meta.parameters.sheet, 'Data')
  assert.deepEqual(
    result.audit.map((x) => x.row),
    [3, 4, 6, 7, 8],
  )
  assert.deepEqual(
    result.audit.map((x) => x.included),
    [true, true, false, false, false],
  )
  assert.equal(result.meta.counts['空值或格式异常'], 3)
  assert.throws(() => readInput(input, 'ora', { sheet: 'Missing' }), /工作表/)
})

test('Excel text and scientific display formats are not dates, and date serials stay out of ORA', () => {
  const sheet =
    '<row r="1"><c r="A1"><v>gene</v></c></row>' +
    '<row r="2"><c r="A2" s="1"><v>7157</v></c></row>' +
    '<row r="3"><c r="A3" s="2"><v>22059</v></c></row>' +
    '<row r="4"><c r="A4" s="3"><v>46001</v></c></row>' +
    '<row r="5"><c r="A5" t="d"><v>2026-01-01</v></c></row>'
  const input = xlsx(sheet, {
    extra: {
      'xl/styles.xml':
        '<styleSheet><cellXfs><xf numFmtId="0"/><xf numFmtId="49"/>' +
        '<xf numFmtId="48"/><xf numFmtId="46"/></cellXfs></styleSheet>',
    },
  })
  assert.deepEqual(
    readInput(input).data.map((r) => r.id),
    ['7157', '22059', '#日期', '#日期'],
  )
})

test('XLSX rejects cached numeric formulas, unexpected references, malformed and DTD-bearing XML', () => {
  const header = '<row r="1"><c r="A1"><v>gene</v></c><c r="B1"><v>score</v></c></row>'
  const formula = '<row r="2"><c r="A2"><v>A</v></c><c r="B2"><f>1+1</f><v>2</v></c></row>'
  assert.throws(() => readInput(xlsx(header + formula), 'gsea'), /有限数值/)
  assert.throws(() => readInput(xlsx(header, { external: true })), /工作簿/)
  assert.throws(() => readInput(xlsx(header, { book: '<!DOCTYPE workbook><workbook/>' })), /DTD/)
  assert.throws(() => readInput(xlsx('<row>')), /XML/)
  assert.throws(() => readInput(xlsx(header + '<row r="2"><c r="A3"><v>A</v></c></row>')), /地址/)
  assert.throws(() => readInput(xlsx(header + '<row r="2"><c r="A2" t="s"><v>9</v></c></row>')), /索引/)
  assert.throws(() => readInput(xlsx(header + '<row r="2"><c r="A2"/><c r="A2"/></row>')), /重复列/)
})

test('the exported complete ranking can reproduce every GSEA row in a fresh analysis', async () => {
  const job = demo('gsea', 'custom')
  const a = await analyze(job)
  const input = { bytes: workbook(a), name: 'recheck.xlsx' }
  const opts = { ...job.opts, sheet: '完整排名' }
  const b = await analyze({ input, opts, gmt: job.gmt })
  assert.deepEqual(b.rows, a.rows)
  assert.deepEqual(b.ranked, a.ranked)
  assert.equal(b.meta.parameters.sheet, '完整排名')
  assert.notEqual(a.meta.parameters.inputSha256, b.meta.parameters.inputSha256)
})
