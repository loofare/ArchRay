# Codex、Pi 与 Antigravity 集成指南

- **Canonical URL**: https://archray.dev/zh/guides/codex-pi-antigravity/
- **Summary**: 一文掌握 OpenAI Codex（$archray）、Pi（/skill:archray）与 Antigravity 的 ArchRay 安装部署、SHA-256 在线检查更新与安全卸载命令。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

当团队同时使用 Codex CLI、Pi、Antigravity、Claude Code 与 Cursor 时，ArchRay 用统一安装器让所有宿主生成完全一致的 Graph v2 立体架构图。

运行 `install.sh` 时传入 `codex`、`pi`、`antigravity` 或 `all`，即可按各助手规范写入原生入口（Codex 用 `$archray` 或 `/skills`，Pi 用 `/archray` 或 `/skill:archray`，Antigravity 自动发现 `.agent/skills/archray/`），全员共享同一份 `.archray/graph.json` 规范。

## 1. 五大 AI 宿主触发语法、路径与实测口径

不同编程助手读取技能与命令的目录约定不同，ArchRay 安装器已全部自动适配，并在文档中如实标注本轮实机验证范围：

| AI 宿主 | 安装参数 | 会话触发命令 | 写入宿主路径 | 验证口径 |
| --- | --- | --- | --- | --- |
| Codex | codex | $archray 或 /skills | .agents/skills/archray/SKILL.md | 对齐官方 .agents/skills 规范 |
| Pi | pi | /archray、/archray-frontend、/skill:archray | .agents/skills/archray/ 与 .pi/prompts/ | 实机验证：`pi --mode rpc get_commands` 列出全部 7 个 prompt 与 skill |
| Antigravity | antigravity | /archray 或自动 Skill 匹配 | .agent/skills/archray/ 与 .agent/commands/ | 文件布局已验（命令目录随宿主版本而定） |
| Claude Code | claude | /archray、/archray:frontend | .claude/skills/archray/ 与 .claude/commands/ | 文件布局与命令格式已验 |
| Cursor | cursor | /archray、/archray-frontend | .cursor/rules/archray.mdc 与 .cursor/commands/ | 文件布局与规则格式已验 |

## 2. 单独安装或全宿主一键部署

支持单宿主安装、逗号多选安装，或传入 `all` 一次性为所有五大助手部署适配器：

```sh
# 指定单一或多宿主：
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . codex
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . codex,pi,antigravity

# 全宿主一次安装：
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . all
```

## 3. 自包含检查更新、SHA-256 升级与卸载

从 v0.5.0 起，项目内 `.archray/archray`（Windows 下生成 `.archray\archray.cmd`）内置完整维护命令，升级和默认卸载均保留用户的架构成果：

```sh
./.archray/archray update --check   # 只读检查最新 Release，不改动文件
./.archray/archray update           # 校验 SHA-256 并升级 CLI/Skill（保留 graph/view/HTML）

./.archray/archray uninstall --dry-run  # 预览将被删除的适配器清单
./.archray/archray uninstall            # 移除工具和宿主配置（保留已有图谱）
./.archray/archray uninstall --purge    # 连同 .archray/ 产物一并彻底清除
```

## 常见问题

### 在 Codex 里输入 /archray 没反应怎么办？

Codex 原生技能调用使用 `$archray` 前缀或运行 `/skills` 选择 `archray`，也可直接用自然语言“使用 archray Skill 检查源码并构建架构图”。

### Antigravity 如何触发 ArchRay？

安装参数使用 `antigravity` 会写入 `.agent/skills/archray/` 与 `.agent/commands/`，重开会话即可按命令或 Skill 描述触发。

### 执行 update 会覆盖我辛辛苦苦标注的 graph.json 吗？

绝对不会。`update` 只更新工具链、Skill 与查看器模板，严格保留 `.archray/graph.json`、`view.json` 与 `index.html`。

### v0.4 或更早版本如何升级到 v0.6.0？

v0.4.0 及更早版本尚未内置自升级命令，只需在项目根目录重新运行一次最新版 `install.sh`（可带 `. auto --force` 参数），之后即可永久享受 `.archray/archray update`。

## 30 秒装入你的仓库实测

纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。

## 继续阅读相关指南
