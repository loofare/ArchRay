# ArchRay 对比 Mermaid、Structurizr 与 Eraser

- **Canonical URL**: https://archray.dev/zh/compare/mermaid-structurizr-eraser/
- **Summary**: 对比 ArchRay、Mermaid、Structurizr、Eraser 与 Excalidraw：7,712 文件 196ms ELK 本地排版、66% 依赖误报过滤、零源码上传与 $0 MIT / Pro $19 月付方案。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

不同绘图工具适合不同研发环节：轻量文档流程图、纯手工 C4 模型治理、自由涂鸦草图，还是带真实源码证据的离线架构透视。下面给出清晰客观的分流建议。

按明确工程场景分流：需要在 PR 描述或 README 插入 5 步小流程图 -> 直接选 Mermaid；需要企业级纯手工 C4 架构治理模型 -> 直接选 Structurizr；需要云端 AI 白板协作 -> 直接选 Eraser；需要零源码前期自由涂鸦 -> 直接选 Excalidraw；需要 AI 编程助手直读真实源码（实测 calcom/cal.com 7,712 个跟踪文件 -> 33 模块 / 75 边 / 7 层，196ms 确定性 ELK 本地布局）、零源码上传离线单文件 HTML、并按架构暴露面过滤 66% 依赖误报（5,025 依赖 -> 710 原始 OSV 命中 -> 9 条公网可达 P0）与 Open-Core 定价（$0 MIT 本地永久免费，Pro $19/月 或 $149/年）-> 直接选 ArchRay。

## 核心能力对比矩阵

传统 AI 制图把“理解代码语义”和“画框算坐标”混在一起，导致复杂项目一画就乱。ArchRay 将工作严格拆为两段：AI 只输出经过源码核验的 `.archray/graph.json`，坐标计算、端口走线与 3D/2D 投影全部交给离线确定性引擎完成（7,712 文件仅需 196ms）。

| 对比维度 | ArchRay (v0.8.0) | Mermaid | Structurizr DSL | Eraser / DiagramGPT | Excalidraw / Draw.io |
| --- | --- | --- | --- | --- | --- |
| 源码证据链 | 强制记录 sourcePaths 与文件行号依据 | 手写文本，无代码绑定 | 手工维护 DSL 模型 | 部分依赖提示词或云端解析 | 纯手工连线 |
| 大仓库实测规模 | calcom/cal.com 7,712 文件 -> 33 模块 / 75 边 / 7 层 · 196ms ELK | 超过 15 个节点易交叉缠绕 | 按视图自动排版或手调 | 云端布局引擎 | 人工拖拽对齐 |
| AI 编程助手集成 | 原生适配 5 大宿主（/archray 与 $archray） | 大模型通用输出文本 | 需人工编写 DSL | 独立网页或 IDE 插件 | 手绘或零散插件 |
| 按层切片查看 | 支持 L0–L9 单层或逗号组合 + 一跳上下游 | 需拆分多个代码块 | 需提前定义 View 作用域 | 单一平面视图 | 需切换画布或手动隐藏 |
| 依赖漏洞降噪 | 过滤 66% 误报：5,025 依赖 -> 710 OSV -> 9 公网可达 P0 | 无 | 无 | 无 | 无 |
| 技术栈与体块识别 | 内嵌 167 枚矢量徽标与语义 3D 体块 | 同质普通矩形 | 需自配样式主题 | 云端图标库 | 手动粘贴图标 |
| 离线隐私与交付 | 零源码上传 · 单文件 HTML (file:// 直接打开) | 依赖 Markdown 渲染器或 CLI | 依赖本地容器或云服务 | 强制走 SaaS 云服务 | 本地文件或云盘 |
| Open-Core 定价 | $0 MIT 本地永久免费 · Pro $19/月 ($149/年) | MIT 开源 | DSL 开源 / 云端收费 | SaaS 订阅制 | 开源 / 商业版 |

## 按明确工程场景分流选型

没有哪款工具适合所有阶段，按真实工程输入与交付场景选择最稳妥：

- 需要在 PR 描述或 README 插入 5 步轻量流程图 -> 直接选 Mermaid。
- 需要企业级纯手工 C4 模型治理与团队协同视图 -> 直接选 Structurizr。
- 需要云端多人实时白板与 AI 协同草图 -> 直接选 Eraser。
- 需要零源码前期头脑风暴与自由手绘草图 -> 直接选 Excalidraw。
- 需要基于真实仓库源码出图（calcom/cal.com 7,712 个跟踪文件 -> 33 模块 / 75 边 / 7 层，196ms 确定性 ELK 本地布局）、零源码上传离线单文件 HTML、并过滤 66% 依赖误报（5,025 依赖 -> 710 原始 OSV 命中 -> 9 条公网可达 P0）与 Open-Core 透明定价（$0 MIT 本地永久免费，Pro $19/月 或 $149/年）-> 直接选 ArchRay。

## 为什么事实与几何解耦能避免大图失真？

让大模型直接生成图表代码或 SVG 时，模型常凭目录名臆测依赖，且前端、网关、队列与数据库挤在同一平面极易穿线；每次重绘节点坐标都会随机漂移。

ArchRay 通过 TypeBox 严格校验 `.archray/graph.json`，并在本地运行 ELK 布局引擎计算确定性端口坐标与 `+N` 子包折叠。

- 诚实证据口径：区分 `origin: "measured"` 实测指标与 `≈` 静态估算值。
- 一次扫描、按层切片：随时切换 `/archray:frontend`、`backend,data` 等分层组合，无需重复消耗大模型 Token。
- 绝对本地离线：生成单文件 `.archray/index.html` 可直接在内网或 `file://` 打开。

## 30 秒装入当前项目实测对比

所有工具文件全部自包含隔离在 `.archray/tool` 内，零污染业务源码，支持随时一条命令干净卸载：

```sh
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . all
# 重开 AI 会话并输入：
/archray
# 随时免重新扫描代码，仅切换配色或分层切片：
./.archray/archray build .archray/graph.json --layers frontend,backend,data --style blueprint --force
```

## 常见问题

### ArchRay 生成的结果能嵌入 Confluence、飞书或设计文档吗？

可以。点击架构图顶部工具栏的“整图 PNG”可导出不裁切画布外沿的高清全景图（2x 分辨率、最高 9000px 上限），或导出带开源溯源二维码的分享海报直接贴入文档。

### ArchRay 的 graph.json 适合提交进 Git 仓库吗？

非常适合。推荐提交 `.archray/graph.json` 与 `view.json` 方便团队同步代码演进中的架构变更与健康度发现，离线单文件 HTML 可随时按需本地重构。

### 为什么 3D 全景和 2D Bento 使用同一份数据时能严格一致？

两种投影渲染同一份验证通过的 `graph.json` 语义节点和连线，仅改变布局与投影算法。三维视图把异步翼（-X）、外部 SaaS 轨（+X）和底层存储圆柱拉开空间层次；2D Bento 则适合印刷与平面嵌套审查。

### ArchRay 的免费边界与付费方案是怎么划分的？

本地 CLI（含 18 条 AI/MCP/RLS 安全规则）、3D/2D 离线视图、健康度评分与本地 Stdio MCP 采用 MIT 协议，个人与公司内部 $0 永久免费商用；PR 自动阻断门禁、实时云端投毒库与签名级审计报告属 Pro（$19/月或 $149/年，随时可取消）与 Team（$39/月或 $299/年，25 仓一口价）。

## 30 秒装入你的仓库实测

纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。

## 继续阅读相关指南
