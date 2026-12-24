<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/logo-mark-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/logo-mark-light.svg" />
  <img src="./docs/assets/readme/logo-mark-light.svg" alt="ArchRay" width="76" height="76" />
</picture>

<h1>ArchRay</h1>

<p><strong>别让 AI 写的代码带病上线。</strong><br />
100% 本地零源码上传的 PR 安全门禁与确定性 CLI：一行命令抓出裸奔 Supabase RLS、泄露密钥、投毒 MCP/Skill 插件与公网可达依赖漏洞，借真实架构拓扑砍掉 66% 假警报，并附赠离线 3D/2D 架构图。</p>

<p>
  <a href="https://github.com/loofare/ArchRay/releases/latest"><img src="https://img.shields.io/badge/version-v0.8.0-FFC93C?style=flat-square&labelColor=17130C" alt="Version v0.8.0" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-3CCB9A?style=flat-square&labelColor=17130C" alt="License MIT" /></a>
  <a href="https://www.npmjs.com/package/@archray/mcp"><img src="https://img.shields.io/npm/v/@archray/mcp?style=flat-square&label=npm%20%40archray%2Fmcp&labelColor=17130C&color=4AA8FF" alt="npm @archray/mcp" /></a>
  <a href="https://glama.ai/mcp/servers/loofare/ArchRay"><img src="https://img.shields.io/badge/MCP-Registry%20%2B%20Glama-2563EB?style=flat-square&labelColor=17130C" alt="MCP Registry & Glama" /></a>
  <a href="https://archray.dev/zh/"><img src="https://img.shields.io/badge/website-archray.dev-FFC93C?style=flat-square&labelColor=17130C" alt="archray.dev" /></a>
</p>

<p>
  <a href="./README.md">English</a> ·
  <strong>简体中文</strong> ·
  <a href="https://archray.dev/ja/">日本語</a> ·
  <a href="https://archray.dev/ko/">한국어</a> ·
  <a href="https://archray.dev/de/">Deutsch</a> ·
  <a href="https://archray.dev/es/">Español</a>
</p>

<p>
  <a href="https://archray.dev/zh/">官方网站</a> ·
  <a href="https://archray.dev/zh/advisories/">安全情报（23 条已核验）</a> ·
  <a href="https://archray.dev/zh/pro/">商用方案与价格</a> ·
  <a href="https://archray.dev/demo?locale=zh-CN">在线 3D 沙盒</a> ·
  <a href="https://archray.dev/zh/guides/">使用指南</a> ·
  <a href="https://archray.dev/zh/compare/mermaid-structurizr-eraser/">工具对比</a>
</p>

</div>

---

## 1. 一行命令启用 PR 安全门禁（零源码上传 · CI 零大模型 Key）

在本地或 CI 中运行确定性扫描引擎，完整输出不打码 `file:line`、SARIF 2.1.0、`--baseline` 老债基线冻结，以及可直接打印 PDF 交差报销的签名级 HTML 审计报告：

```sh
# 1. 上线前 / PR 门禁一键排雷（发现 P0 阻断项返回退出码 1）
npx -y @archray/cli check . --fail-on p0

# 2. 冻结存量老债，仅对新引入 P0 阻断合并，并输出 SARIF + 签名级 HTML 报告
npx -y @archray/cli check . --save-baseline .archray/baseline.json --fail-on none
npx -y @archray/cli check . --baseline .archray/baseline.json --fail-on p0 --format sarif --report archray-report.html

# 3. 安装陌生 Skill / MCP 插件前离线验毒
npx -y @archray/cli vet ./some-skill-or-mcp
```

**零大模型 Key 的 GitHub Marketplace Action（`action.yml`）：**

```yaml
- uses: loofare/ArchRay@v0.8.0
  with:
    mode: check
    fail-on: p0
    baseline-file: .archray/baseline.json
    sarif-file: archray-results.sarif
    report-file: archray-report.html
    api-key: ${{ secrets.ARCHRAY_API_KEY }} # 可选：解锁云端最新投毒快照与 72h 离线宽限期
```

> 旧子路径 [`actions/sbom-sync/`](actions/sbom-sync/action.yml) 继续兼容。

---

## 2. 18 条确定性 AI/MCP/RLS 红线 + 真实开源仓实测基准

ArchRay 将 **18 条零大模型确定性规则（`ARC-AI-001..018`）** 与 **架构暴露层可达性降噪** 结合（`5,025` 个依赖实例 → **砍掉 66% 假警报** → 精准锁定 `9` 个公网可达真 P0）：

- **AI 与后端新盲区（`ARC-AI-001..007, 014–015`）**：跨迁移重放抓出 Supabase RLS 裸奔（建表未开 `ENABLE ROW LEVEL SECURITY`）、硬编码密钥与入库 `.env.production`、CORS `*` + `credentials: true`、未鉴权 LLM 接口。
- **MCP 与 Skill 供应链投毒（`ARC-AI-008..013`）**：零宽 / Unicode Tag（`U+E0000..E007F`）与 Bidi（`U+202E`）隐写注入、未锁版本 `*` 依赖、未锁 Commit SHA 远程指令投毒（`curl | sh`）、越权读取 `~/.ssh` / `~/.claude` / `~/.cursor`。
- **静态爆炸半径防呆（`ARC-AI-016..018`）**：生产写权限引信暴露、无门禁不可逆破坏脚本、宿主防呆边界缺失提示，全程严守 **Redaction-First** 内存脱敏与 **Repo-Root Jail** 目录隔离。

**首批 19 个热门 AI / MCP 仓库离线实测精选（零大模型 API Key）：**

| 仓库 | 安全评分 | P0 | P1 | 真实核验发现摘要 |
|---|---|---|---|---|
| `supabase-community/supabase-mcp` | **100/100 (A)** | 0 | 0 | 基线干净 |
| `github/github-mcp-server` | **97/100 (A)** | 0 | 0 | 单测假密钥已自动降级零误报 |
| `firecrawl/firecrawl-mcp-server` | **59/100 (F)** | 1 | 0 | `P0 ARC-AI-005`（`src/mcp/runtime.ts:1020`，CORS `*` + 凭据） |
| `vercel/ai-chatbot` | **57/100 (F)** | 7 | 2 | `P0 ARC-AI-014`（`lib/db/migrations/0000_initial.sql`，RLS 未开启） |
| `browser-use/browser-use` | **59/100 (F)** | 3 | 0 | `P0 ARC-AI-008` / `ARC-AI-013` |
| `stackblitz-labs/bolt.diy` | **49/100 (F)** | 2 | 4 | `P0 ARC-AI-001`（`.env.example:32`）+ `P0 ARC-AI-003`（`.env.production:141`） |

---

## 3. Open-Core 边界与定价：`$0` MIT 底座 · `$19/月` Pro · `$39/月` Team

本地 `@archray/cli`、完整不打码 `file:line` 输出、离线 3D/2D 视图、健康度评分与本地 Stdio MCP 遵循 **MIT 开源协议，个人及商业公司内部永久免费商用**：

| 方案 | 价格 | 核心权益 |
|---|---|---|
| **Free（MIT 开源）** | **`$0` 永久免费** | 完整 `file:line` CLI `check`（18 条本地规则）· SARIF 2.1.0 输出 · 本地 3D/2D 视图与健康度评分 · 本地 Stdio MCP（6 工具）· 1 个试用项目周报 |
| **Security Guard Pro** | **`$19/月`** *（或 **`$149/年`**，约 `$0.41/天`）* | 最多 **5 个守护仓库** · 最新云端威胁情报 + MCP/Skill 投毒快照 · **72 小时离线 CI 宽限期**与签名级 HTML/PDF 报告 · P0 即时邮件 + 飞书/钉钉/Slack Webhook |
| **团队与企业（Team）** | **`$39/月`** *（或 **`$299/年`**，25 仓不按人头罚钱）* | 最多 **25 个守护仓库（扁平配额）** · `--baseline` 老债基线冻结 + 交付审计报告包 · PR 阻断 GitHub Action + SBOM 同步 · 极严零元数据模式 · 团队共享密钥 |

- **随时取消订阅计费**：Stripe 自动续费随时一键取消（Visa / Mastercard / JCB / Apple Pay / Google Pay；Pro `$19/月` 或 `$149/年` · Team `$39/月` 或 `$299/年`）· 14 天无理由全额退款：[archray.dev/zh/pro](https://archray.dev/zh/pro/)。
- 服务条款与合规：[服务条款](https://archray.dev/zh/legal/terms/) · [隐私政策](https://archray.dev/zh/legal/privacy/) · [14 天退款政策](https://archray.dev/zh/legal/refund/) · 联系邮箱：`pro@archray.dev`。

---

## 4. 本地与云端 MCP Server + 每日核验漏洞情报目录

ArchRay 内置零依赖 **Local Stdio MCP Server**（`@archray/mcp` / `archray mcp`），不上传一行源码即可让 AI 编程助手获得真实的爆炸半径（`impactOf`）与安全体检决策：

```json
{
  "mcpServers": {
    "archray": {
      "command": "npx",
      "args": ["-y", "@archray/mcp"]
    }
  }
}
```

| MCP 工具 | 核心能力 |
|---|---|
| `get_architecture` | 读取 `.archray/graph.json` 或零 LLM 冷启动生成 `measured` 实测骨架图 |
| `get_impact` | 按模块 ID 或源码路径计算确定性爆炸半径（`direct` / `upstream` / `mustKeep` / `flows`） |
| `list_structure_issues` | 列出带 `file:line` 证据的架构健康热点与低可替代性锁定风险 |
| `audit_dependencies` | 扫描 npm / pnpm / yarn、PyPI 与 Docker 中间件镜像，按架构层暴露面分级 P0 / P1 / P2 |
| `audit_ai_security` | 运行 18 条确定性 AI/MCP/RLS/爆炸半径安全规则（`ARC-AI-001..018`），自带内存脱敏与目录沙箱 |
| `render_diagram` | 按需构建离线 `.archray/index.html` 并支持 `?select=<module_id>` 打开即定位问题模块 |

[![ArchRay MCP server](https://glama.ai/mcp/servers/loofare/ArchRay/badges/score.svg)](https://glama.ai/mcp/servers/loofare/ArchRay)

- **npm**：[`@archray/mcp`](https://www.npmjs.com/package/@archray/mcp)（`npx -y @archray/mcp`）· **Official MCP Registry**：`io.github.loofare/archray`
- **Glama**：[详情与评分](https://glama.ai/mcp/servers/loofare/ArchRay) · [MCP Inspector 在线测试](https://glama.ai/mcp/inspector) · [Glama Connector](https://glama.ai/mcp/connectors/io.github.loofare/archray)
- **托管 Remote HTTP MCP**：`https://mcp.archray.dev/mcp`（公开情报免费；配置 `ARCHRAY_HUB_KEY` 解锁 Pro 避坑手册与 AI 修复任务包）
- **每日核验漏洞情报目录**：[archray.dev/zh/advisories](https://archray.dev/zh/advisories/)（覆盖 npm / PyPI / Docker 共 23 张已核验高危情报卡，7 路官方安全源每日 08:30 同步）

---

## 5. 附赠免费 MIT 底座：可视化爆炸半径与 3D/2D 架构拓扑

> **环境要求**：Node.js 20+、`curl`、`tar`（Windows 请在 Git Bash 或 WSL 中运行，自动生成 `.archray\archray.cmd`）。

一行命令装入目标仓库（含 CLI 与五大宿主斜杠指令），生成 100% 离线单文件 `.archray/index.html`：

```sh
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . claude
```

把末尾的 `claude` 替换为你的 AI 编程宿主（支持逗号多选如 `claude,cursor` 或全宿主 `all`）：

| AI 宿主 | 安装参数 | 会话触发指令 | 写入仓库的适配器路径 |
|---|---|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/claude.svg" /><img src="./docs/assets/readme/icons/claude.svg" alt="Claude Code" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Claude Code** | `claude` | `/archray`、`/archray:frontend` 等 | `.claude/skills/archray/`、`.claude/commands/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/cursor-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/icons/cursor-light.svg" /><img src="./docs/assets/readme/icons/cursor-light.svg" alt="Cursor" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Cursor** | `cursor` | `/archray`、`/archray-frontend` 等 | `.cursor/rules/archray.mdc`、`.cursor/commands/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/antigravity.svg" /><img src="./docs/assets/readme/icons/antigravity.svg" alt="Antigravity" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Antigravity** | `antigravity` | `/archray` 或通过 Skill 匹配唤醒 | `.agent/skills/archray/`、`.agent/commands/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/pi.svg" /><img src="./docs/assets/readme/icons/pi.svg" alt="Pi" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Pi** | `pi` | `/archray`、`/archray-frontend`、`/skill:archray` | `.agents/skills/archray/`、`.pi/prompts/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/codex-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/icons/codex-light.svg" /><img src="./docs/assets/readme/icons/codex-light.svg" alt="Codex" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Codex** | `codex` | `$archray` 或 `/skills` | `.agents/skills/archray/SKILL.md` |

<a href="https://archray.dev/demo?locale=zh-CN">
  <img src="./docs/assets/readme/screenshots/demo-3d-zh.png" alt="ArchRay 3D 空间全景实机演示 — FreshMart 电商示例（5 个架构层 · 16 个模块 · 19 条有向依赖）" width="100%" />
</a>

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://archray.dev/demo?locale=zh-CN&projection=2d&lens=topology">
        <img src="./docs/assets/readme/screenshots/demo-2d-zh.png" alt="ArchRay 2D Bento 分层版图" width="100%" />
      </a>
      <br />
      <strong>2D Bento 确定性版图</strong><br />
      <sub>L0–L4 自动分层嵌套容器 + 自适应折行 + 小地图联动</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://archray.dev/demo?locale=zh-CN&projection=3d&lens=health">
        <img src="./docs/assets/readme/screenshots/demo-health-zh.png" alt="ArchRay 健康度热点透镜" width="100%" />
      </a>
      <br />
      <strong>健康度热点诊断透镜</strong><br />
      <sub>直观高亮 6,200 行订单同步锁等热点模块，实测与 <code>≈</code> 分标</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://archray.dev/demo?locale=zh-CN&projection=3d&lens=replaceability">
        <img src="./docs/assets/readme/screenshots/demo-replace-zh.png" alt="ArchRay 可替代性对比与迁移 Prompt 面板" width="100%" />
      </a>
      <br />
      <strong>可替代性与迁移 Prompt 生成</strong><br />
      <sub>评估 Passport → Clerk / Keycloak 改造投入与下游影响范围</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://archray.dev/zh/advisories/">
        <img src="./site/share.png" alt="ArchRay 离线二维码分享海报与整图 PNG 导出" width="100%" />
      </a>
      <br />
      <strong>高清整图 PNG 与离线分享海报</strong><br />
      <sub>按全图包围盒无裁切重投影，断网环境内置二维码海报直出</sub>
    </td>
  </tr>
</table>

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/layers-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/layers-zh-light.svg" />
    <img src="./docs/assets/readme/layers-zh-light.svg" alt="ArchRay L0-L9 空间四象限拓扑分层规范图" width="100%" />
  </picture>
</div>

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/pipeline-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/pipeline-zh-light.svg" />
    <img src="./docs/assets/readme/pipeline-zh-light.svg" alt="ArchRay 四阶段工作流：真实仓库源码 → AI 宿主读码输出 graph.json → ELK 确定性排版 → 离线单文件 HTML" width="100%" />
  </picture>
</div>

```sh
./.archray/archray doctor                                      # 检查内置资源、Schema 与 Node 版本
./.archray/archray validate .archray/graph.json                # TypeBox 校验 + 双语覆盖率 + UTF-8 无乱码检测
./.archray/archray build .archray/graph.json --force --no-open # 从已有图谱免 Token 重构离线单文件 HTML
./.archray/archray update --check && ./.archray/archray update # 校验 SHA-256 并平滑升级
./.archray/archray uninstall --dry-run                         # 预览清理清单
```

---

## 6. 隐私安全与边界声明

> [!NOTE]
> **100% 本地构建 · 零源码上传 · 诚实边界**
>
> - ArchRay CLI 与生成的单文件 `.archray/index.html` 完全本地离线运行，源码、路径、`.env` 与密钥绝不离开本机。
> - ArchRay 不是运行时 APM 监控探针；节点 `sourcePaths`、健康度判断与替代建议属于静态代码审查输出，建议结合源码复核。
> - 云端 Security Guard（按需启用）仅同步脱敏包名、版本与可选暴露面标记，服务端严格拦截任何包含源码、本机路径或密钥的请求。

更多细节请参阅 [宿主兼容性矩阵](docs/host-compatibility.md) · [变更记录](docs/changelog.md) · [中文指南](https://archray.dev/zh/guides/) · [工具对比](https://archray.dev/zh/compare/mermaid-structurizr-eraser/) · [开源声明](NOTICE) · [MIT License](LICENSE) · [archray.dev/zh](https://archray.dev/zh/)。
