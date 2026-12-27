import { defaults } from './core.js'
const cycle =
  'CDK1 CCNB1 CCNB2 CDC20 MKI67 BUB1 AURKA AURKB PLK1 TOP2A CDC6 MCM2 MCM3 MCM4 MCM5 MCM6 MCM7 PCNA CDC45 ORC1 ORC2 ORC3 ORC4 ORC5 ORC6'
const middle =
  'ABL1 AKT1 ALB APOA1 AR ARID1A ATM ATR B2M BAX BCL2 BRAF BRCA1 BRCA2 CALM1 CAT CD14 CD19 CD28 CD34 CD36 CD40 CD44 CDK2 CDK4 CDK6 CDKN1A CDKN2A CFTR COL1A1 CREB1 CTNNB1 CXCR4 CYP2E1 DMD EGFR EGR1 EP300 ERBB2 ERBB3 ESR1 ETS1 FGF2 FOS FOXO1 FN1 GATA3 GSK3B HIF1A HLA-A HMGB1 HMOX1 HPRT1 HRAS HSP90AA1 INS INSR ITGA1 JAK1 JUN KDR KIT KRAS LCK LDLR MAPK1 MAPK3 MAPK8 MDM2 MET MMP2 MMP9 MTOR MYC NFKB1 NOS3 NOTCH1 NRAS PDGFRA PIK3CA PPARA PPARG PTEN RAF1 RB1 RELA RHOA SIRT1 SMAD2 SMAD3 SMAD4 SRC STAT1 STAT3 TBP TERT TGFB1 TGFBR1 TP53 TSC1 UBC VEGFA VHL VIM WNT1 YAP1 ACTB'
const bottom = 'HK1 HK2 GPI PFKM PFKL PFKP ALDOA ALDOB TPI1 GAPDH PGK1 PGAM1 ENO1 ENO2 ENO3 PKM LDHA LDHB'
export function demo(mode = 'ora', species = 'human') {
  const opts = { ...defaults, mode, species, library: species === 'custom' ? 'custom' : 'reactome-' + species }
  const convert = (g) =>
    species === 'mouse'
      ? ({ TP53: 'Trp53', 'HLA-A': 'H2-K1', INS: 'Ins1', GPI: 'Gpi1' }[g] ?? g[0] + g.slice(1).toLowerCase())
      : g
  const genes = [...new Set((cycle + ' ' + middle + ' ' + bottom).split(' ').map(convert))]
  let text = cycle.split(' ').map(convert).join('  ')
  if (mode === 'gsea')
    text =
      'gene\tscore\n' + genes.map((g, i) => g + '\t' + (4 - (i * 8) / (genes.length - 1)).toFixed(4)).join('\n')
  if (mode === 'de')
    text =
      'gene\tlog2FoldChange\tpadj\n' +
      genes
        .map(
          (g, i) =>
            g +
            '\t' +
            (i < 25 ? 2.8 - i / 20 : i >= genes.length - 18 ? -1.6 - i / 200 : Math.sin(i) / 2).toFixed(3) +
            '\t' +
            (i < 25 || i >= genes.length - 18 ? '0.002' : '0.68'),
        )
        .join('\n')
  const gmt =
    species === 'custom'
      ? {
          name: 'demo.gmt',
          text: [
            'GROUP_A\t示例分组 A\t' + cycle.replaceAll(' ', '\t'),
            'GROUP_B\t示例分组 B\t' + middle.replaceAll(' ', '\t'),
            'GROUP_C\t示例分组 C\t' + bottom.replaceAll(' ', '\t'),
          ].join('\n'),
        }
      : undefined
  return { opts, input: { text, example: true }, gmt, demo: true }
}
