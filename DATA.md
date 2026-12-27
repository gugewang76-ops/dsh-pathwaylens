# PathwayLens 离线基因集

本版提供人和小鼠各 5 个库。48,806 是逐库相加的条目数，包含跨物种重复的 GO 术语。实际纳入检验的条目数还取决于所选库、背景及大小范围。表中“基因数”为该库全部成员的并集。

| 数据库 | 上游版本 | 人条目 | 人基因数 | 小鼠条目 | 小鼠基因数 |
|---|---|---:|---:|---:|---:|
| Reactome | v99 | 2,855 | 11,513 | 1,855 | 9,053 |
| WikiPathways | 2026-12-10 | 991 | 8,973 | 214 | 4,830 |
| GO BP 生物过程 | 2026-08-05 | 13,704 | 17,369 | 14,579 | 21,401 |
| GO MF 分子功能 | 2026-08-05 | 5,167 | 18,185 | 5,227 | 18,874 |
| GO CC 细胞组分 | 2026-08-05 | 2,105 | 18,812 | 2,109 | 22,350 |

## 这些数据能说明什么

通路成员和功能注释概括已有知识。富集说明列表与某项注释的重叠或排序偏移值得关注。仅据此无法判断通路被激活、受抑，或存在因果关系。亲子通路和 GO 祖先术语会共享大量成员，多个显著结果可能反映同一批基因。小鼠 Reactome 这版的全部关联均标注 IEA（电子推断），不能视为都已在小鼠直接验证。

## 数据处理

- **基因标识**。仅在同一物种内连接官方符号。人使用 HGNC 2026-12-18，小鼠使用 MGI 2026-12-21。对每项注释内的基因去重，去掉无可用基因的空条目。建库没有执行跨物种转换、文本模糊匹配或按符号猜测同源关系。
- **Reactome**。从 [v99 全层级 NCBI Gene 映射](https://reactome.org/download/99/NCBI2Reactome_All_Levels.txt)筛选 Homo sapiens 和 Mus musculus，保留上级及下级路径。按物种内唯一的 Entrez ID 映射。人源原表有 11,952 个不同 ID，11,513 个成功匹配，31 条路径在映射后为空。小鼠原表有 9,056 个 ID，9,053 个成功匹配。人源证据包含 TAS 及 IEA。
- **WikiPathways**。使用官方 Zenodo 发布的 [人 GMT](https://doi.org/10.5281/zenodo.25265151) 与 [小鼠 GMT](https://doi.org/10.5281/zenodo.25265156)，同样使用物种内唯一 Entrez ID。归档版本为 2026-12-10，行首自带的生成标记为 20261211。人源匹配 8,973 / 9,029 个 ID，小鼠匹配 4,830 / 4,831 个 ID。
- **GO**。使用 [Gene Ontology 2026-08-05 归档](https://doi.org/10.5281/zenodo.21844811)中的 [go-basic.obo](https://release.geneontology.org/2026-08-05/ontology/go-basic.obo) 和 [GAF 2.2](https://release.geneontology.org/2026-08-05/annotations/gaf/index.html)。本体文件的内部版本是 2026-07-26。人 HUMAN-uniprot 表生成于 2026-07-28，小鼠 MOUSE-mod 表生成于 2026-08-04。人表优先用唯一 UniProtKB 登录号连接 HGNC。未收录的登录号或 RNAcentral 记录仅接受精确匹配的官方符号。存在歧义的登录号不作转换。小鼠仅使用 MGI 标识。排除复合物、物种不符、NOT 否定注释、ND 无数据、无法解析的标识和已失效术语。保留 IEA 等正向证据。用当前术语替换可解析的 alt_id，按 [is_a 与 part_of 关系](https://geneontology.org/docs/ontology-relations/)累积同一分支的祖先，排除三个根术语，不沿 regulates 等调控关系传播。各证据及祖先路径重复出现的成员只计一次。

## 署名、许可与引用

各来源只提供公开数据。PathwayLens 对记录做过滤、规范化、归并和压缩，未使用上游图标、通路图片或分析服务。上游并未为本工具背书。数据按现状提供，不附准确性、适销性或特定用途保证。应用程序的代码许可不改变上游数据许可。分发衍生库时请保留相应署名、版本、改动说明与许可链接。

- [Reactome](https://reactome.org/about/license) 数据及其衍生文件、[WikiPathways](https://www.wikipathways.org/terms.html) 内容按 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 公开。引用 WikiPathways 可参见 [Pico 等，2008](https://doi.org/10.1371/journal.pbio.0060184)。
- © Gene Ontology Consortium，包含 UniProt、MGI 及其他注释贡献者提供的记录。GO 数据使用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可，详见 [GO 署名及免责声明](https://geneontology.org/docs/go-citation-policy/)和 [CC BY 4.0 第 5 节](https://creativecommons.org/licenses/by/4.0/legalcode.en#s5)。报告中请保留 2026-08-05 版本和 DOI [10.5281/zenodo.21844811](https://doi.org/10.5281/zenodo.21844811)。发表时请引用 [Ashburner 等，2000](https://doi.org/10.1038/75556) 及 [Gene Ontology Consortium，2026](https://doi.org/10.1093/nar/gkaf1292)。
- [HGNC](https://www.genenames.org/about/license/)（RRID SCR_002827）数据使用 CC0。小鼠基因符号及映射来自 Mouse Genome Informatics, The Jackson Laboratory, Bar Harbor, Maine, USA，适用 [MGI 许可与免责声明](https://www.informatics.jax.org/mgihome/other/copyright.shtml)和 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。小鼠数据中 MGI 的贡献仍适用其许可。

## 复现与校验

目录 `data/catalog.json` 记录各库版本、条目与基因总数、上游许可、链接、压缩文件及解压后 JSON 的 SHA-256。`data/provenance.json` 记录 6 个原始输入的固定来源、SHA-256、标识表摘要和映射统计。统计中 GO 的 `propagatedAssociations` 已包含直接注释。每个 `*.json.gz` 只包含按条目 ID 排序的 UTF-8 JSON 数组，每行逻辑结构为 `[条目ID, 名称, [基因符号, ...]]`。

在源码根目录用 Python 3.10 或更高版本的标准库运行。使用随包的 `ids/identities.tsv.gz`，其来源见 `ids/manifest.json`。

```sh
python scripts/build-data.py --verify
python scripts/build-data.py --fetch
python scripts/build-data.py
```

第一条命令在离线环境校验各库摘要、条目、排序、去重及基因所属物种。第二条下载缺少的固定输入至 `data-src/`，校验通过后重建。第三条直接从缓存离线重建。不同 zlib 版本可能产生不同 gzip 压缩字节，可以用 `jsonSha256` 核对内容。若上游不再提供相同文件，应从原始备份按摘要恢复，避免用滚动更新的文件替代。
