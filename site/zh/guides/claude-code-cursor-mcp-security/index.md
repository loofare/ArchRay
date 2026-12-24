# Claude Code、Cursor 与 MCP 供应链安全门禁实战

- **Canonical URL**: https://archray.dev/zh/guides/claude-code-cursor-mcp-security/
- **Summary**: 基于 19 个知名开源 AI 与 MCP 仓库离线实测：如何在本地与 GitHub PR 自动拦截 SKILL.md 隐写投毒、未锁版本 MCP 插件、CORS 越权与泄露密钥。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

AI 编程助手会把仓库内的 `.cursorrules`、`CLAUDE.md`、`SKILL.md` 与 `.mcp.json` 当作高信任指令与可执行工具加载——一旦引入隐写指令或未锁版本的远程包，配置文件就会变成直通本机密钥的后门。

我们使用 `npx -y @archray/cli check --offline --only-ai`（零大模型 Key、零源码上传）对 19 个热门开源 AI、Vibe Coding 与 MCP 仓库做了离线实测：8 个仓库拿到 97–100/100（A 级），同时真实揪出 8 个仓库的 P0 阻断级隐患（含 `CORS * + credentials: true`、5 张 `public.*` 表漏开 RLS、`.env.production` 真密钥入库及未锁 `*` 的 MCP 依赖）。在本地与 GitHub Actions 运行 `@archray/cli check --fail-on p0` 即可在合并前拦截全部 18 类 `ARC-AI-001..018` 风险。

## 1. 19 个知名开源 AI 与 MCP 仓库离线实测基准

下表全部由确定性引擎离线跑出（`archray check --offline --only-ai`），全程启用内存即时脱敏（Redaction-First）与多语言测试文件自动降级，附精确 Commit SHA 可随时复现：

| 开源仓库（Commit） | 类别 | 安全评分 | 有效命中统计 | 实测技术发现摘要 |
| --- | --- | --- | --- | --- |
| `supabase-community/supabase-mcp` (`33e00c9`) | MCP Server | 100/100 (A) | 0 P0 · 0 P1 · 0 P2 | 传输层、环境变量隔离与工作区边界全部干净 |
| `cline/cline` (`9989d14`) | AI 编程工具 | 100/100 (A) | 0 P0 · 0 P1 · 0 P2 | 4,000 个文件零误报通过，单测模拟密钥自动归入 `info` |
| `github/github-mcp-server` (`df181e5`) | MCP Server | 97/100 (A) | 0 P0 · 0 P1 · 1 P2 | 705 个 Go 与配置文件干净，仅提示补充 `.cursorignore` 边界（`ARC-AI-018`） |
| `microsoft/playwright-mcp` (`8725bb0`) | MCP Server | 97/100 (A) | 0 P0 · 0 P1 · 1 P2 | Stdio/HTTP 边界清晰，测试证书自动隔离为 0 扣分 `info` |
| `upstash/context7` (`c06841e`) | MCP Server | 97/100 (A) | 0 P0 · 0 P1 · 1 P2 | 551 个文件无生产泄露，文档示例片段零误伤 |
| `modelcontextprotocol/servers` (`27190e1`) | MCP 官方合集 | 75/100 (C) | 0 P0 · 4 P1 · 0 P2 | 4 个 `@modelcontextprotocol/*` 依赖使用未锁定 `*` 通配版本（`ARC-AI-012`） |
| `firecrawl/firecrawl-mcp-server` (`ea0bad1`) | MCP Server | 59/100 (F) | 1 P0 · 0 P1 · 1 P2 | 同时开启 `CORS *` 与 `credentials: true` 导致跨源认证请求风险（`ARC-AI-005`） |
| `vercel/ai-chatbot` (`a8989b5`) | AI 模板仓 | 57/100 (F) | 7 P0 · 2 P1 · 1 P2 | 5 张 `public.*` 数据表创建后未开启 `ROW LEVEL SECURITY`（`ARC-AI-014`） |
| `stackblitz-labs/bolt.diy` (`5b1f276`) | AI 生成器 | 49/100 (F) | 2 P0 · 4 P1 · 1 P2 | Git 跟踪 `.env.production` 令牌（`ARC-AI-003`）+ 未鉴权大模型接口（`ARC-AI-005`） |

## 2. 18 条确定性规则（`ARC-AI-001..018`）重点拦截什么？

用大模型去审大模型写的代码既慢又容易被恶意注释反向提示词劫持。ArchRay 全程采用零 LLM 调用的本地确定性分析，覆盖三大高危维度：

- MCP 与 Skill 供应链防投毒（`ARC-AI-006..013`、`015`）：精准捕获 `SKILL.md` / `CLAUDE.md` / `.cursorrules` 中的零宽与 Unicode Tag 隐写指令（`ARC-AI-008`）、越权覆盖系统护栏指令（`ARC-AI-009`）、提交进仓库的 `--dangerously-skip-permissions` 或 `autoApprove: ["*"]`（`ARC-AI-010`）、“读取 `~/.ssh` 或 `.env` + 外发请求”同文件后门共现（`ARC-AI-011`）、未锁版本号的 `npx -y` 动态 MCP（`ARC-AI-007`）以及未锁 40 位 Commit SHA 的 `@main` 远程脚本引用（`ARC-AI-015`）。
- 密钥、鉴权与数据库防裸奔（`ARC-AI-001..005`、`014`）：命中密钥在内存第一时间打码脱敏；拦截 `NEXT_PUBLIC_` / `VITE_` 前端环境变量漏密钥、客户端误引 `SUPABASE_SERVICE_ROLE_KEY`、裸奔付费 LLM 接口与跨迁移漏开 RLS。
- Agent 爆炸半径防误删（`ARC-AI-016..018`）：揪出直接放在 Agent 工作区 `.env` 里的生产写权限引信（如 `STRIPE_SECRET_KEY`、生产库连接串）以及无 `--dry-run` / 确认门禁的 `terraform destroy --auto-approve`、`prisma migrate reset --force` 破坏性脚本。

## 3. 四步锁死本地编码助手与 GitHub PR 大门

同时在本地 AI 编程会话与云端 CI 使用同一套零上传确定性引擎：

1. 在项目根目录运行 `npx -y @archray/cli check --fail-on p0`，免注册秒看完整 `file:line` 风险清单与 0–100 安全评分。
2. 在 `.mcp.json` 中接入只读本地 MCP（`npx -y @archray/mcp`），让 Claude Code 或 Cursor 在写完代码提 PR 前自动调用 `audit_ai_security` 自检。
3. 将 `.mcp.json` 中所有第三方 `npx` 插件固定到明确语义版本号（如 `@1.2.3`），并将工作流中的第三方 Action 锁定到正式 Tag 或 40 位 SHA。
4. 在 `.github/workflows/archray.yml` 启用 `loofare/ArchRay@v0.8.0`（可选绑定 Pro $19/月或 Team $39/月 `ARCHRAY_API_KEY`，实时同步最新 MCP/Skill 热更投毒黑名单并导出签名级 HTML/PDF 报告）。

```sh
# 1) 本地零上传门禁检查（命中 P0 返回退出码 1）：
npx -y @archray/cli check --fail-on p0 --format sarif --report archray-report.html

# 2) 写入 .mcp.json 让 AI 助手在提交前自动调用 audit_ai_security：
{
  "mcpServers": {
    "archray": {
      "command": "npx",
      "args": ["-y", "@archray/mcp"]
    }
  }
}
```

## 常见问题

### 扫描恶意仓库里的 SKILL.md 时，ArchRay 自己会被提示词注入劫持吗？

不会。`@archray/cli check` 底层是 100% 确定性 TypeScript 规则与状态机，扫描回路零大模型参与，且严格执行 Repo-Root Jail（禁止越界读取符号链接及 `~/.ssh`、`~/.claude` 等宿主目录）。

### 仓库单测文件里的假测试 Token 会导致误报扣分吗？

不会。引擎默认自动识别多语言测试与夹具路径（`*.test.ts`、`*_test.go`、`test_*.py`、`tests/`、`__mocks__/`）并归为 0 扣分的 `info` 资产清单；仅在显式传入 `--include-tests` 时才纳入计分。

### 免费 MIT 版与 Pro ($19/月) / Team ($39/月) 差在哪里？

免费版包含全部 18 条本地规则且行号 100% 不打码；Pro 与 Team 额外提供每日实时更新的云端 MCP/Skill 投毒黑名单与 OSV `MAL-*` 恶意包库（带 72 小时离线宽限）、多仓自动化 PR 阻断、`--baseline` 老债冻结与可报销签名审计报告。

## 30 秒装入你的仓库实测

纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。

## 继续阅读相关指南
