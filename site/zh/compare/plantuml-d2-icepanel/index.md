# ArchRay 对比 PlantUML、D2 与 IcePanel

- **Canonical URL**: https://archray.dev/zh/compare/plantuml-d2-icepanel/
- **Summary**: 对比 ArchRay、PlantUML、D2 与 IcePanel：7,712 文件 196ms ELK 布局、66% 漏洞降噪、零源码上传与 $0 MIT / Pro $19 月付方案。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

PlantUML 与 D2 是清晰的手写绘图语言，IcePanel 主打云端协作 C4 建模；当你需要从现有源码自动取证并离线交互透视时，ArchRay 聚焦完全不同的工程痛点。

按明确工程场景分流：需要文档流水线维护 .puml 与 UML 时序图 -> 直接选 PlantUML；需要手写简洁声明式系统架构草图 -> 直接选 D2；需要多人云端协作维护长期 C4 模型库 -> 直接选 IcePanel；需要基于真实源码出图（calcom/cal.com 7,712 个跟踪文件 -> 33 模块 / 75 边 / 7 层，196ms 确定性 ELK 本地布局）、零源码上传离线单文件 HTML、并过滤 66% 依赖误报（5,025 依赖 -> 710 原始 OSV 命中 -> 9 条公网可达 P0）与 Open-Core 定价（$0 MIT 本地永久免费，Pro $19/月 或 $149/年）-> 直接选 ArchRay。

## 四款工具核心能力对照表

文本 DSL 工具解决的是“怎么用代码描述图”，而 ArchRay 解决的是“怎么让图忠实于现有仓库源码，并在大图下依然可读、可查、可离线交付”。

| 能力维度 | ArchRay (v0.8.0) | PlantUML / C4-PlantUML | D2 (Terrastruct) | IcePanel |
| --- | --- | --- | --- | --- |
| 数据来源 | AI 直读真实源码生成 Graph v2 JSON | 手工编写 .puml 文本 DSL | 手工编写 .d2 文本 DSL | 网页端拖拽 C4 建模 |
| 实测大仓能力 | calcom/cal.com 7,712 文件 -> 33 模块 / 75 边 / 7 层 · 196ms ELK | 依赖 Graphviz 按文件渲染 | Dagre / ELK / TALA 按脚本渲染 | 人工画布 + 辅助对齐 |
| 源码路径证据 | 强制绑定 sourcePaths 与文件行号 | 需手工写超链接注释 | 需手工维护链接 | 手工关联仓库链接 |
| 分层交互过滤 | L0–L9 单层及逗号组合 + 一跳上下文 | 需拆分成多个 .puml 文件 | 需在 DSL 里编写多份 layers | 支持 C4 层级下钻 |
| 依赖漏洞降噪 | 过滤 66% 误报：5,025 依赖 -> 710 OSV -> 9 公网可达 P0 | 无 | 无 | 无 |
| 本地运行环境 | 仅需 Node.js 20+，输出单文件 HTML | 需 Java + Graphviz 或远端服务 | Go 单二进制 CLI / SVG | 依赖浏览器 SaaS 平台 |
| 数据隐私边界 | 零源码上传 · 100% 本地构建 | 本地或自建/公共渲染服务 | 本地 CLI 或云端渲染 | SaaS 云端托管 |
| Open-Core 定价 | $0 MIT 本地永久免费 · Pro $19/月 ($149/年) | GPL / EPL / MIT 变体 | MPL-2.0（TALA 引擎收费） | 按席位付费 SaaS |

## 按明确工程场景分流选型

选型的关键是匹配研发阶段的真实输入与交付约束：

- 需要在 CI 文档流水线维护 .puml 时序图、类图与组件图 -> 直接选 PlantUML。
- 需要工程师手写清晰现代的声明式系统草图 -> 直接选 D2。
- 需要跨团队长期在云端共同维护标准 C4 模型资产 -> 直接选 IcePanel。
- 需要在 PR 中写几行小流程图或零源码前期画草图 -> 直接选 Mermaid 或 Excalidraw。
- 需要从真实源码取证出图（calcom/cal.com 7,712 个跟踪文件 -> 33 模块 / 75 边 / 7 层，196ms 确定性 ELK 本地布局）、零源码上传离线单文件 HTML、过滤 66% 依赖误报（5,025 依赖 -> 710 原始 OSV 命中 -> 9 条公网可达 P0）与 Open-Core 透明定价（$0 MIT 本地永久免费，Pro $19/月 或 $149/年）-> 直接选 ArchRay。

## 配合打印白底主题输出文档插图

即使团队主要使用 Markdown 或 Wiki，也可以在根目录装入 ArchRay 后用 `--style paper` 生成高对比度白底 2D Bento 视图并导出高清整图 PNG。

```sh
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . claude
# 在 AI 会话运行 /archray 后，使用 paper 风格重构：
./.archray/archray build .archray/graph.json --style paper --force --no-open
```

## 常见问题

### ArchRay 支持像 D2 或 C4-PlantUML 一样的平面方框视图吗？

支持。打开任意 ArchRay 生成的 HTML 文件，顶部即可在 `3D 空间全景` 与 `2D Bento 版图` 间一键切换，还可搭配 `paper` 白底主题直接导出整图 PNG 贴入技术文档。

### 使用 ArchRay 需要像 PlantUML 一样安装 Java 和 Graphviz 吗？

不需要。ArchRay 的 ELK 布局引擎已直接封装在 `.archray/tool` 内，本地仅需 Node.js 20+ 即可离线编译。

### 如何避免架构图和代码演进脱节？

每个模块都记录了真实的 `sourcePaths`。代码重构后只需在 AI 会话重跑 `/archray` 核对源码更新 `.archray/graph.json`，不必人工逐个拖动框线。

## 30 秒装入你的仓库实测

纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。

## 继续阅读相关指南
