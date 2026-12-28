# PathwayLens · 基因富集分析

在 DeepSeek Harness 的侧栏或对话中分析基因列表、完整差异表达表和有符号排名。自带人和小鼠共 10 个离线库，支持其他物种的自定义 GMT。无需 Python、R、额外 API 密钥或外部分析服务。

[下载 0.1.2 安装包](https://github.com/gugewang76-ops/dsh-pathwaylens/releases/download/v0.1.2/dsh-pathwaylens-0.1.2.tgz) · [独立离线版](https://github.com/gugewang76-ops/dsh-pathwaylens/releases/download/v0.1.2/PathwayLens.html) · [数据与许可](DATA.md) · [统计方法](STATS.md) · [隐私](PRIVACY.md)

![PathwayLens 在 DSH 中使用人类 Reactome 分析合成基因列表](screenshots/ora.png)

## 安装与第一次分析

1. 在 DSH「插件」中用本地安装包添加下载的 `.tgz`，也可安装 GitHub 仓库 `https://github.com/gugewang76-ops/dsh-pathwaylens`。本仓库已包含编译产物。
2. 若使用自定义插件索引，将 `https://raw.githubusercontent.com/gugewang76-ops/dsh-pathwaylens/main/index.json` 添加到「插件 → 发现」。核对作者 gugewang76-ops、包名 dsh-pathwaylens 和版本 0.1.2。索引与直接安装任选一种。
3. 按宿主提示刷新或重启。在侧栏或「更多」打开「基因富集分析」。首次打开自动运行合成示例。点「清空」后粘贴自己的输入，确认物种、库和背景，点「运行分析」。
4. 点击图中条目查看命中基因、背景比例与相似条目。结果表可按基因名、集合名或条目 ID 搜索。核对原始编号及被排除的行，再导出结果。

命令行示例适用于已将 DSH CLI 加入 PATH 的桌面配置。已验证宿主版本为 0.3.0-rc.5。

```sh
dsh plugin --profile desktop add ./dsh-pathwaylens-0.1.2.tgz
```

## 保护实验背景与输入

0.1.2 修复了重新点击当前方法或切换方法时可能将 ORA 自定义背景还原为库并集的问题。如果用旧版分析过自定义背景，请在报告中核对「背景定义」及 N。若与实验设置不符，请用原始可测基因重新计算。

- 在「背景基因」选择自定义后，粘贴或导入完整的可测背景。运行后，数字卡会标注「自定义背景」。点该卡核对来源、N 和文件摘要。
- 基因列表、差异表和预排序各自保留一份会话草稿。切回时恢复原有的输入、库、列名和参数。若最近的结果属于另一份输入，请重新运行。示例不会覆盖已有草稿，可点「返回我的输入」。
- 「清空」针对当前方法。「参数与列名 → 清除会话数据」经确认后清除全部草稿和最近结果。关闭前请导出需要保留的报告。

## 用图查找和比较条目

- 把文件拖进对应输入区，或粘贴文本。按 Ctrl + Enter 或 ⌘ + Enter 运行。首页数字可打开输入核对、分析记录、全部检验或显著结果。
- 在气泡图悬停查看读数。上下键切换条目，回车选中。基因列表和差异表可在富集倍数与命中比例（k/n）之间切换横轴。[条形图](screenshots/bar.png)展示 −log₁₀(BH 校正 P)。[基因矩阵](screenshots/matrix.png)可用左右键查基因。
- 在较窄的面板里，运行成功后自动收起设置。点左上的「分析设置」重新展开。气泡图和条形图在窄屏上换成单列布局。放大视图和窄面板内可切换适应宽度或 75%–200% 显示比例。滚动位置不裁切导出图。
- 点图表右上角的放大按钮查看图和详情。点「加入对比」固定一个条目，再选另一条目查看两组基因的交并关系。点基因标签精确筛选，搜索框支持部分匹配。Esc 退出放大。
- [通路网络](screenshots/network.png)最多显示 20 项。调整滑块改变连线阈值，默认 70%。连线仅表示命中成员重叠，Jaccard 相似度等于交集数除以并集数。预排序仅比较同向核心基因。关闭「精简相似条目」可以看到更多相似通路。移动到节点或连线上查看详情。
- 预排序曲线支持移动十字线和点击固定。左右键逐位读取，上下键跳转到命中位置，回车回到峰位。Esc 先解除定位，再按可退出放大。导出 SVG 或 PNG 时移除交互浮层。图表切换、网络阈值和结果筛选均不改变统计检验。

[紧凑窗口](screenshots/compact.png) · [窄屏图表](screenshots/narrow.png)

![放大视图中对比两条通路的共同基因](screenshots/compare.png)

## 该选哪种方法

| 手头数据 | 分析 | 需要核对 |
| --- | --- | --- |
| 筛选后的基因名单 | 单侧超几何 ORA | 优先用所有可测基因作背景。无背景时使用所选库的注释并集。 |
| 所有基因的差异表达统计 | 差异表 ORA | 指定 gene、log2FoldChange 和 padj。默认筛选上调、绝对变化 ≥1、校正 P ≤0.05。 |
| 全量基因及带方向的连续分数 | 预排序 GSEA | 输入 gene 和 score，按分数从高到低排列。请勿用显著名单替代完整排名。 |

- 每次分析一个库，默认检验交集大小在 5–500 的所有集合。多个库或上下调分开运行时分别校正。差异表背景包括成功映射且校正 P 有效的基因。缺失的校正 P 不当作 1。
- Reactome、WikiPathways、GO 生物过程、分子功能和细胞组分均提供人和小鼠版本。支持物种内解析现行符号、唯一旧名和别名、Ensembl 基因号、NCBI Gene ID、UniProt、HGNC 或 MGI 编号。仅凭符号不能鉴定输入物种。小鼠 Reactome 本版为计算推断。
- 可粘贴或导入 UTF-8 文本、CSV、TSV、RNK 和 XLSX。多列表格请用表头，重名或多候选列请在「参数与列名」指定。默认读取第一张工作表。单表最多 12 MiB、10 万行、256 列。XLSX 仅解析指定部件，解压上限 48 MiB，不执行公式。
- 物种选「自定义」后载入 GMT，每行依次为条目 ID、说明和成员，使用制表符分隔，编号区分大小写。最多 24 MiB、25,000 个集合、250 万条成员关系。只使用有权分析的基因集。
- 「精简相似条目」按当前排序逐个保留条目。当命中基因与已保留条目的 Jaccard 相似度 ≥0.7 时跳过，预排序仅比较同向的核心基因。只影响图中展示，不改变检验、BH 校正或 Excel 全表。基因矩阵展示出现频次最高的最多 22 个成员。
- 预排序默认权重 1、种子 42、1,000 次同大小基因集置换。q 是对经验 P 的 BH 校正值，与 Broad GSEA 的汇总分布 FDR 不同。显著结果不能单独证明激活、抑制或因果关系。

[基因名单示例](examples/genes.txt) · [差异表](examples/differential.csv) · [排序表](examples/ranked.rnk) · [自定义库](examples/example.gmt)

## 可直接使用的对话示例

> 用 PathwayLens 列出人类可用的基因集库及版本。

> 用 PathwayLens 分析人类 CDK1、CCNB1、CCNB2、CDC20、MKI67、BUB1、AURKA、AURKB、PLK1 和 TOP2A。选 Reactome，背景用库并集。画气泡图并导出 Excel。列出未纳入检验的基因。

> 用 PathwayLens 读取当前工作区 ranked.rnk，对人类 Reactome 做预排序 GSEA。使用 1000 次置换和种子 42，分别报告正负向结果，绘制首项曲线。

> 用上面基因列表的同一套参数，绘制前 15 个有命中条目的相似度网络，连线阈值为 0.6，输出 SVG。

工具包括 `pathwaylens_catalog`、`pathwaylens_ora`、`pathwaylens_de`、`pathwaylens_gsea`。对话中的内联输入支持最多 3,000 项。建议大表使用本机工作区路径。Top 摘要默认列出最多 10 项，每项至多展示 40 个基因。可请求全量工作簿或 SVG。侧栏还可导出当前筛选的 CSV 和 PNG。Excel 提供概览、全部结果、显著结果、成员、映射、背景或排名、参数与来源 7 张表。

![预排序富集曲线](screenshots/gsea.png)

## 构建与复核

安装后运行无需安装开发依赖。重建可使用 Node.js 24、pnpm 11 和锁文件。Python 数据校验仅用标准库，统计对照另需 SciPy。浏览器回归使用本机 Edge 或由 CHROME 指定的 Chromium 可执行文件。

```sh
pnpm install --frozen-lockfile --ignore-scripts
node scripts/build.mjs
node --test test/*.test.mjs
python scripts/build-data.py --verify
python test/reference.py
node scripts/ui-test.mjs
pnpm pack --pack-destination build
```

[Biomni 的富集工具](https://github.com/snap-stanford/Biomni/blob/77488682d7f687486742a19f5177a1ea37cfb698/biomni/tool/genomics.py#L1017)为查库、背景选择、Top 摘要和出图提供了交互参考。PathwayLens 独立实现本地检验，未调用在线 Enrichr，库版本、检验范围和排序指标可能不同。代码保留所有权利，第三方代码和公开数据遵循各自的许可，见 [THIRD_PARTY.md](THIRD_PARTY.md) 和 [DATA.md](DATA.md)。

**English.** Offline ORA, differential-table filtering and preranked gene-set enrichment for DeepSeek Harness. Human and mouse Reactome, WikiPathways and GO snapshots are bundled. A custom GMT accepts exact identifiers. Use the Chinese sidebar or request `pathwaylens` in chat. The chat model may receive tool summaries. For private data use the offline interface. Research use only.

