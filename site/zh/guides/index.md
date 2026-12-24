# ArchRay 中文指南与技术参考

- **Canonical URL**: https://archray.dev/zh/guides/
- **Summary**: ArchRay v0.8.0 完整中文指南：Claude Code/Cursor/MCP 安全门禁、Supabase RLS 检测、Snyk/Mermaid 对比、源码架构图与十层规范。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

将真实仓库源码转化为可分层、可交互、100% 离线分享的 3D 与 2D 空间架构图——涵盖核心工作流、五大 AI 编程助手集成、工具对比与版本规范。

本专栏汇总 ArchRay v0.8.0 已验证的真实安装命令、宿主配置文件路径、L0–L9 分层规范与大型 Monorepo 实测数据。你可以按需查阅源码出图指南、老项目接手与平替评估、Mermaid / Structurizr / PlantUML / D2 选型对比或完整更新日志。

直达资源：[Graph v2 JSON Schema](https://archray.dev/schema/v2/graph.json) · [View v1 JSON Schema](https://archray.dev/schema/v2/view.json) · [在线 3D 沙盒（FreshMart）](https://archray.dev/demo?locale=zh-CN)

## 核心工作流与工程实践

- [如何从真实仓库源码自动生成 3D/2D 架构图 完整演示从代码库扫描、file:line 证据绑定、C4 分层聚合到离线单文件 HTML 构建的端到端流程。 核心架构2026-12-24 阅读 →](https://archray.dev/zh/guides/generate-architecture-diagram-from-codebase/)
- [接手陌生/遗留代码库：三透镜透视、健康度热点与平替规划 结合 FreshMart 6,200 行订单锁热点与 Passport → Clerk 迁移示例，讲解如何快速摸底遗留系统。 核心架构2026-12-24 阅读 →](https://archray.dev/zh/guides/codebase-onboarding-health-migration/)
- [大型 Monorepo 离线架构审计与编码安全实践 实测 calcom/cal.com（7,712 文件 / 196ms ELK 布局）、实测值与 ≈ 估算边界，以及 v0.6.0 Windows 中文无乱码保障。 核心架构2026-12-24 阅读 →](https://archray.dev/zh/guides/offline-codebase-architecture-audit/)

## 安全门禁与架构工具横向对比

- [ArchRay 对比 Snyk、Dependabot 与 Semgrep：AI 代码 PR 安全门禁选型 从 66% 依赖假警报过滤、Supabase RLS 裸奔检测、MCP/Skill 投毒拦截到不按人头收费的客观分流对照。 安全升级2026-12-24 阅读 →](https://archray.dev/zh/compare/snyk-dependabot-semgrep/)
- [ArchRay 对比 Mermaid、Structurizr、Eraser 与 Excalidraw 从源码真实性、确定性排版、3D/2D 视图、文件行号证据到零上传离线交付的 8 项全维度对比矩阵。 安全升级2026-12-24 阅读 →](https://archray.dev/zh/compare/mermaid-structurizr-eraser/)
- [ArchRay 对比 PlantUML、D2 与 IcePanel 深入对比文本 DSL 绘图工具（PlantUML / C4-PlantUML、D2）与云端 C4 平台（IcePanel）的定位差异与选型建议。 安全升级2026-12-24 阅读 →](https://archray.dev/zh/compare/plantuml-d2-icepanel/)

## AI 编程助手集成教程

- [Claude Code 生成 3D 架构图实战（/archray） 一键安装到 .claude/skills 与 .claude/commands，使用分层切片与跨端组合深入理解陌生仓库。 核心架构2026-12-24 阅读 →](https://archray.dev/zh/guides/claude-code-architecture-diagram/)
- [Cursor 代码库空间可视化指南 配置 .cursor/rules/archray.mdc 与快捷指令，在本地秒级生成可旋转、可排查热点的交互式架构图。 核心架构2026-12-24 阅读 →](https://archray.dev/zh/guides/cursor-codebase-visualization/)
- [Codex、Pi 与 Antigravity 多宿主协同指南 适配 Codex 的 $archray 技能触发、Pi 提示模板及多助手 --agent all 团队统一部署方案。 核心架构2026-12-24 阅读 →](https://archray.dev/zh/guides/codex-pi-antigravity/)

## 规范、Schema 与更新日志

- [L0–L9 十层架构、19 种节点类型与 Graph v2 参考 完整查阅 10 个规范架构层、中英文斜杠别名、14 种协议、167 枚徽标、212 条技术提示与全部 CLI 参数。 规范与版本2026-12-24 阅读 →](https://archray.dev/zh/guides/architecture-layers-reference/)
- [ArchRay 更新日志（v0.8.0）与宿主兼容性矩阵 汇总 v0.4.0 至 v0.8.0 版本演进（PR 安全门禁、18 条 AI/MCP/RLS 规则、SARIF 2.1.0、Windows 无乱码保护与宿主兼容边界）。 规范与版本2026-12-24 阅读 →](https://archray.dev/zh/changelog/)

## 安全升级、MCP 与持续守护

- [Claude Code、Cursor 与 MCP 安全门禁（19 个开源仓实测） 基于 19 个知名 AI/MCP 仓库离线实测：在本地与 GitHub PR 自动拦截 SKILL.md 隐写投毒、未锁依赖与泄露密钥。 安全门禁2026-12-24 阅读 →](https://archray.dev/zh/guides/claude-code-cursor-mcp-security/)
- [Supabase RLS 裸奔与 service_role 泄露 CI 检测指南 跨 SQL 迁移文件回放检测漏开 RLS 的 public 数据表、过宽策略与前端暴露的 service_role 密钥。 安全门禁2026-12-24 阅读 →](https://archray.dev/zh/guides/supabase-rls-security-audit/)
- [架构感知的安全升级审计 用 impactOf 爆炸半径与分支最小安全版本，把 OSV 噪音收敛成少量已验证决策。 安全升级2026-12-09 阅读 →](https://archray.dev/zh/guides/architecture-aware-security-upgrade/)
- [Local 与 Remote MCP 接入指南 Claude Code、Cursor、Codex 的 Local Stdio 与共享 Remote HTTP 接入方式。 MCP2026-12-09 阅读 →](https://archray.dev/zh/guides/local-remote-mcp-setup/)
- [5 行 CI SBOM 持续守护 五行 GitHub Action 完成扫描、脱敏与项目刷新，零源码上传。 CI2026-12-09 阅读 →](https://archray.dev/zh/guides/ci-sbom-continuous-guard/)
- [AI 依赖升级防越界护栏 给编码 Agent 精确分支、安全版本、爆炸半径与明确停止条件。 AI2026-12-09 阅读 →](https://archray.dev/zh/guides/ai-dependency-upgrade-guardrails/)
