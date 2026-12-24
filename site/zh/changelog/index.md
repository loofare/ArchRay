# ArchRay 更新日志（v0.8.0）与宿主兼容性

- **Canonical URL**: https://archray.dev/zh/changelog/
- **Summary**: ArchRay 从 v0.4.0 到 v0.8.0 的完整演进：零上传 PR 安全门禁、18 条 AI/MCP/RLS 规则、SARIF 2.1.0、Windows UTF-8 防护与宿主兼容边界。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

完整记录从 v0.4.0 到 v0.8.0 的版本变更、PR 安全门禁与老债基线冻结机制、Windows 跨编码乱码防护，以及五大 AI 宿主的真实验证口径。

ArchRay v0.8.0（2026-12-24 发布）正式推出零源码上传、零大模型 API Key 的 PR 安全门禁（`npx -y @archray/cli check --fail-on p0 --format sarif` 与 GitHub Action `loofare/ArchRay@v0.8.0`）、18 条 AI/MCP/Supabase RLS 确定性安全规则（`ARC-AI-001..018`）、`--baseline` 老债基线冻结、签名级 HTML/PDF 审计报告，以及 `@archray/mcp` `audit_ai_security` 工具。

## 1. 版本演进历史（v0.4.0 – v0.8.0）

每个正式版本均同步发布确定性 Schema、零源码上传本地引擎与 GitHub Release SHA-256 校验清单：

| 版本号 | 发布日期 | 核心变更摘要 |
| --- | --- | --- |
| v0.8.0 | 2026-12-24 | 新增零大模型 Key 的 CLI 与 GitHub Action PR 安全门禁（`@archray/cli check`）、18 条 AI/MCP/Supabase RLS 确定性规则（`ARC-AI-001..018`）、SARIF 2.1.0、`--baseline` 老债冻结、签名级 HTML/PDF 报告及 `audit_ai_security` MCP 工具 |
| v0.7.1 | 2026-11-19 | Style B 3D 空间全景默认视图、2D Bento 圆弧曲线与超宽折行、可拖拽总览面板、无裁切整图 PNG + 离线二维码海报、UTF-8 无 BOM 强制校验与 GB18030/UTF-16 解码兜底 |
| v0.5.1 | 2026-11-18 | 修复缩放下标签可读性、详情外链限制 http/https、自更新拒绝 HTTPS 降级重定向、tar 路径安全预检、安装失败回滚加固、Ubuntu/macOS/Windows 三端 CI |
| v0.5.0 | 2026-11-18 | 新增 `./.archray/archray update [--check]` 与 `uninstall [--purge]`、一行引导安装脚本、楼层/等轴视图导航、健康度与可替代性总览 |
| v0.4.0 | 2026-11-17 | 支持五大 AI 宿主（`--agent all`）、212 条技术提示、167 枚品牌图标、calcom/cal.com 33 节点大图验证与 25+ 模块可读缩放 |

## 2. 五大 AI 宿主真实验证口径

文件写入成功不等于所有外部 IDE 都完成了真实模型回合实测。以下如实列出每个宿主的安装路径与验证边界：

| AI 宿主 | 安装参数 | 写入仓库位置 | 真实测试边界 |
| --- | --- | --- | --- |
| Pi | --agent pi | .agents/skills/archray/SKILL.md + .pi/prompts/archray*.md | 实机验证：`pi --mode rpc get_commands` 完整列出 7 个 prompt 与 `skill:archray` |
| Claude Code | --agent claude | .claude/skills/archray/SKILL.md + .claude/commands/archray*.md | 文件布局、命令格式与打包回归已验；未在测试机拉起宿主 IDE |
| Cursor | --agent cursor | .cursor/rules/archray.mdc + .cursor/commands/archray*.md | 文件布局与 MDC 规则格式已验；未在测试机拉起宿主 IDE |
| Codex | --agent codex | .agents/skills/archray/SKILL.md | 对齐官方 `.agents/skills` 与 `$archray` 规范；未在测试机拉起 CLI |
| Antigravity | --agent antigravity | .agent/skills/archray/SKILL.md + .agent/commands/archray*.md | 文件布局已验；`.agent/commands` 目录兼容性取决于宿主版本 |

## 3. 无损升级指南（保留现有图谱与视角）

v0.5.x 安装过的仓库可直接使用内置 `update` 校验 SHA-256 升级；v0.4.0 及更早版本只需重新运行一次新版 `install.sh`（带 `--force`）：

```sh
# 从 v0.5.x 升级：
./.archray/archray update --check
./.archray/archray update

# 从 v0.4.0 或更早版本一次性升级：
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . auto --force

# 使用 v0.6.0 查看器重新编译现有 graph.json：
./.archray/archray build .archray/graph.json --force
```

## 常见问题

### v0.6.0 是如何根治 Windows 下中文架构图变成 ??? 问号乱码的？

CLI 读取时自动兼容 UTF-8 BOM、UTF-16 LE/BE BOM 与 GB18030 中文解码；`validate` 主动拦截 `????` 与 `\uFFFD` 损坏；HTML 数据内嵌使用 `\uXXXX` 转义；Skill 严禁使用 PowerShell 默认编码重定向写盘。

### 执行 `archray update` 时如何保证下载包没被篡改？

更新器强制走 HTTPS 并逐跳拒绝降级为 HTTP 的重定向，读取 `latest.json` 后校验压缩包 SHA-256 摘要，解压前预检所有 `tar` 条目路径。

### 旧版生成的 graph.json 里已经出现 ??? 问号怎么修复？

请先删除已经损坏的 `.archray/graph.json`，升级到 v0.6.0 后在 AI 编程助手里重新运行 `/archray` 重新以无 BOM UTF-8 生成。

## 30 秒装入你的仓库实测

纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。

## 继续阅读相关指南
