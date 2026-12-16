<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/logo-mark-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/logo-mark-light.svg" />
  <img src="./docs/assets/readme/logo-mark-light.svg" alt="ArchRay" width="76" height="76" />
</picture>

<h1>ArchRay</h1>

<p><strong>看清真实架构，精准修复第三方漏洞。</strong><br />
本地零侵入生成 3D/2D 交互架构图与健康度评分，按真实架构暴露面精准降噪第三方依赖漏洞，并输出带防越界护栏的 AI 修复指令。</p>

<p>
  <a href="https://github.com/loofare/ArchRay/releases/latest"><img src="https://img.shields.io/badge/version-v0.7.1-FFC93C?style=flat-square&labelColor=17130C" alt="Version v0.7.1" /></a>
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
  <a href="https://archray.dev/demo?locale=zh-CN">在线 3D 沙盒</a> ·
  <a href="https://archray.dev/zh/guides/">使用指南</a> ·
  <a href="https://archray.dev/zh/advisories/">安全情报（23 条已核验）</a> ·
  <a href="https://archray.dev/zh/pro/">商用方案与价格</a> ·
  <a href="https://archray.dev/zh/compare/mermaid-structurizr-eraser/">工具对比</a>
</p>

<br />

<a href="https://archray.dev/demo?locale=zh-CN">
  <img src="./docs/assets/readme/screenshots/demo-3d-zh.png" alt="ArchRay 3D 空间全景实机演示 — FreshMart 电商示例（5 个架构层 · 16 个模块 · 19 条有向依赖）" width="100%" />
</a>

<p><sub>实机截图自 <a href="https://archray.dev/demo?locale=zh-CN">archray.dev/demo</a>：支持 3D 空间透视、2D Bento 版图、健康度热点与可替代性迁移方案——点击图片直接体验交互沙盒。</sub></p>

</div>

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-loofare-archray-08495a1f/badge.svg)](https://www.tensorblock.co/mcp/servers/github-loofare-archray-08495a1f)

---

## 三大核心能力 · 本地优先零侵入

<table>
  <tr>
    <td width="33%" valign="top">
      <p><img src="./docs/assets/readme/icons/ic-layers.svg" alt="" width="20" height="20" align="absmiddle" /> &nbsp;<strong>1. 3D / 2D 交互架构图</strong><br /><code>免费 · MIT 允许内部商用</code></p>
      <p>基于 <strong>ELK 确定性端口路由</strong>将真实仓库渲染为 100% 离线单文件 <code>.archray/index.html</code>，每个模块绑定真实 <code>file:line</code> 源码证据，内置 <strong>167 枚矢量技术栈图标</strong>。</p>
    </td>
    <td width="33%" valign="top">
      <p><img src="./docs/assets/readme/icons/ic-health.svg" alt="" width="20" height="20" align="absmiddle" /> &nbsp;<strong>2. 健康度评分与组件平替</strong><br /><code>免费 · MIT 允许内部商用</code></p>
      <p>0–100 架构健康度评分严格区隔实测数据（<code>measured</code>）与静态估算（<code>≈</code>），揪出高耦合巨石模块与供应商锁定，一键复制 AI 迁移 Prompt。</p>
    </td>
    <td width="34%" valign="top">
      <p><img src="./docs/assets/readme/icons/ic-evidence.svg" alt="" width="20" height="20" align="absmiddle" /> &nbsp;<strong>3. 第三方依赖漏洞降噪守卫</strong><br /><code>核心 · PRO 持续巡检</code></p>
      <p>结合真实架构暴露面<strong>过滤 66% 依赖误报</strong>（5,025 个实例实测：710 条原始告警收敛为 9 条可达真 P0），交付带防越界护栏的 AI 修复任务包，绝不自动改仓。</p>
    </td>
  </tr>
</table>

---

## 工作原理：语义事实与确定性排版解耦

大模型擅长读懂源码语义，但不擅长直接手算坐标或维持大图排版不乱线。ArchRay 将两者彻底分离，确保每次构建稳定可复现：

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/pipeline-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/pipeline-zh-light.svg" />
    <img src="./docs/assets/readme/pipeline-zh-light.svg" alt="ArchRay 四阶段工作流：真实仓库源码 → AI 宿主读码输出 graph.json → ELK 确定性排版 → 离线单文件 HTML" width="100%" />
  </picture>
</div>

---

## 视图画廊：四种实战视角切换

在同一份经过 `validate` 校验的 `.archray/graph.json` 上，无需再次消耗 Token 重读源码即可无缝切换视角与导出交付物：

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

---

## 1. 30 秒快速接入

> **环境要求**：Node.js 20+、`curl`、`tar`（Windows 请在 Git Bash 或 WSL 中运行，自动生成 `.archray\archray.cmd`）。

### 方式 A — 零安装直接接入 MCP Server（`npx`）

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

### 方式 B — 一行命令装入目标仓库（含 CLI 与五大宿主斜杠指令）

```sh
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . claude
```

把末尾的 `claude` 替换为你的 AI 编程宿主（支持逗号多选如 `claude,cursor` 或一键安装全宿主 `all`）：

| AI 宿主 | 安装参数 | 会话触发指令 | 写入仓库的适配器路径 |
|---|---|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/claude.svg" /><img src="./docs/assets/readme/icons/claude.svg" alt="Claude Code" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Claude Code** | `claude` | `/archray`、`/archray:frontend` 等 | `.claude/skills/archray/`、`.claude/commands/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/cursor-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/icons/cursor-light.svg" /><img src="./docs/assets/readme/icons/cursor-light.svg" alt="Cursor" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Cursor** | `cursor` | `/archray`、`/archray-frontend` 等 | `.cursor/rules/archray.mdc`、`.cursor/commands/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/antigravity.svg" /><img src="./docs/assets/readme/icons/antigravity.svg" alt="Antigravity" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Antigravity** | `antigravity` | `/archray` 或通过 Skill 匹配唤醒 | `.agent/skills/archray/`、`.agent/commands/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/pi.svg" /><img src="./docs/assets/readme/icons/pi.svg" alt="Pi" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Pi** | `pi` | `/archray`、`/archray-frontend`、`/skill:archray` | `.agents/skills/archray/`、`.pi/prompts/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/codex-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/icons/codex-light.svg" /><img src="./docs/assets/readme/icons/codex-light.svg" alt="Codex" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Codex** | `codex` | `$archray` 或 `/skills` | `.agents/skills/archray/SKILL.md` |

<details>
<summary>不想敲终端？复制这段话发给你的 AI 助手让它帮你安装</summary>

```text
请下载 https://github.com/loofare/ArchRay/releases/latest/download/install.sh 到临时文件并校验后，在当前仓库根目录执行 `sh <临时文件> . claude`（将 claude 替换为你的宿主），完成后告诉我即可。
```

</details>

### 首次运行三步走

1. 安装完成后**重开一个 AI 编程会话**（使新斜杠指令生效）。
2. 输入 `/archray`（Codex 使用 `$archray`），或直接说：**“用 archray 分析源码并画出 3D 架构图”**。
3. 在浏览器直接双击打开本地生成的 `.archray/index.html` 即可交互查看。

---

## 2. 本地与云端 MCP Server · 架构感知安全升级体检

ArchRay 内置零依赖 **Local Stdio MCP Server**（`@archray/mcp` / `archray mcp`）与确定性依赖/中间件扫描引擎，不上传一行源码即可让 AI 编程助手获得真实的爆炸半径（`impactOf`）与按架构暴露面降噪后的安全升级决策：

| MCP 工具 | 核心能力 |
|---|---|
| `get_architecture` | 读取 `.archray/graph.json` 或零 LLM 冷启动生成 `measured` 实测骨架图 |
| `get_impact` | 按模块 ID 或源码路径计算确定性爆炸半径（`direct` / `upstream` / `mustKeep` / `flows`） |
| `list_structure_issues` | 列出带 `file:line` 证据的架构健康热点与低可替代性锁定风险 |
| `audit_dependencies` | 扫描 npm / pnpm / yarn、PyPI 与 Docker 中间件镜像，按架构层暴露面分级 P0 / P1 / P2 |
| `render_diagram` | 按需构建离线 `.archray/index.html` 并支持 `?select=<module_id>` 打开即定位问题模块 |

**MCP 注册表、目录与托管端点：**

[![ArchRay MCP server](https://glama.ai/mcp/servers/loofare/ArchRay/badges/score.svg)](https://glama.ai/mcp/servers/loofare/ArchRay)

- **npm**：[`@archray/mcp`](https://www.npmjs.com/package/@archray/mcp)（`npx -y @archray/mcp`）
- **Official MCP Registry**：`io.github.loofare/archray`
- **Glama**：[详情与评分](https://glama.ai/mcp/servers/loofare/ArchRay) · [MCP Inspector 在线测试](https://glama.ai/mcp/inspector) · [Glama Connector](https://glama.ai/mcp/connectors/io.github.loofare/archray)
- **托管 Remote HTTP MCP**：`https://mcp.archray.dev/mcp`（公开情报免费；配置 `ARCHRAY_HUB_KEY` 解锁 Pro 避坑手册与 AI 修复任务包）
- **每日核验漏洞情报目录**：[archray.dev/zh/advisories](https://archray.dev/zh/advisories/)（覆盖 npm / PyPI / Docker 共 23 张已核验高危情报卡，7 路官方安全源每日 08:30 同步）

**本地安全体检命令：**

```sh
./.archray/archray scan .                                      # 零 LLM 扫描锁文件与 Docker 中间件
./.archray/archray audit . --offline                           # 架构感知 P0/P1/P2 分级体检
./.archray/archray audit . --advisory ARC-2026-0110 --prompt   # 本地拼装含爆炸半径的 AI 修复任务包
./.archray/archray mcp                                         # 启动本地 Stdio MCP 服务
```

**5 行零依赖 GitHub Marketplace Action（零源码上传）：**

直接引用根目录 [`action.yml`](action.yml)（已上架 GitHub Marketplace；旧子路径 [`actions/sbom-sync/`](actions/sbom-sync/action.yml) 继续兼容），支持 `standard` / `strict` 两档字段白名单脱敏，严禁上传源码、本地路径、`.env`、密钥或私有作用域包名：

```yaml
- uses: loofare/ArchRay@v0.7.1
  with:
    api-key: ${{ secrets.ARCHRAY_API_KEY }}
    project-name: ${{ github.repository }}
```

---

## 3. Open-Core 商用边界与 Security Guard 方案

本地 ArchRay CLI、离线 3D/2D 视图、健康度评分与本地 Stdio MCP 遵循 **MIT 开源协议，个人及商业公司内部永久免费商用**；云端私有漏洞情报中台、每日自动巡检告警与专家级防越界 AI 修复包按需订阅：

| 方案 | 价格 | 核心权益 |
|---|---|---|
| **Free（MIT 开源）** | **`$0` 永久免费** | 本地 3D/2D 视图与健康度评分 · 本地 Stdio MCP 与 CLI 审计 · 公开漏洞情报库 · 1 个试用项目周报巡检 |
| **Security Guard Pro** | **`$49/年` 早鸟价** *（或 `$9/月`）* | 最多 **5 个守护仓库** · P0 紧急邮件秒推 + P1 周报巡检 · Remote MCP 避坑手册与 AI 防越界修复任务包 · Slack / 飞书 / 钉钉 Webhook |
| **团队与企业（Team）** | **`$249/年`** *（或 `$29/月`；50+ 仓可定制）* | 最多 **25 个守护仓库** · 5 行 CI 自动同步 · 极严零元数据模式 · 团队共享密钥与优先新栈响应 · 可选私有化部署 |

- 查看套餐与在线开通：[archray.dev/zh/pro](https://archray.dev/zh/pro/)（Stripe 结算后数秒内邮件直发专属 API Key · 支持 14 天无理由全额退款）。
- 服务条款与合规：[服务条款](https://archray.dev/zh/legal/terms/) · [隐私政策](https://archray.dev/zh/legal/privacy/) · [14 天退款政策](https://archray.dev/zh/legal/refund/) · 联系邮箱：`pro@archray.dev`。

---

## 4. L0–L9 空间分层与自由组合切片

一次审查源码写出 `.archray/graph.json` 后，无需重扫全库即可按单层或逗号组合秒级切片，直接相连的一跳上下游自动保持半透明上下文：

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/layers-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/layers-zh-light.svg" />
    <img src="./docs/assets/readme/layers-zh-light.svg" alt="ArchRay L0-L9 空间四象限拓扑分层规范图" width="100%" />
  </picture>
</div>

| 目标视角 | 斜杠命令 / 参数 | 渲染焦点与说明 |
|---|---|---|
| **查看全部（默认）** | `/archray` 或 `/archray:full` | 展示 `L0–L9` 完整仓库拓扑 |
| **前端视角** | `/archray:frontend` 或 `/archray frontend` | 聚焦 `L0 client` 客户端与应用入口 |
| **后端与异步** | `/archray:backend` 或 `/archray backend` | 聚焦 `L3 service` 业务服务与 `L4 async` 队列任务 |
| **数据与存储** | `/archray:data` 或 `/archray data` | 聚焦 `L5 data` 数据库、缓存、检索与对象存储 |
| **网络与接入** | `/archray:network` 或 `/archray network` | 聚焦 `L1 edge` 与 `L2 gateway` 入口网关链路 |
| **安全与鉴权** | `/archray:security` 或 `/archray security` | 聚焦 `L2 gateway` OAuth/OIDC、JWT 与限流边界 |
| **跨端自由组合** | `/archray frontend,backend`<br>`/archray 前端,后端,数据`<br>`/archray ai,async,data` | 支持中英文别名与逗号任意拼接 |
| **视觉主题 / 语言** | `--style blueprint --lang en` | 内置四套主题：`tech` / `blueprint` / `glass` / `paper` |
| **工具升级 / 卸载** | `/archray update` / `/archray uninstall` | 默认保留已有 `.archray/graph.json`、`view.json` 与 HTML |

---

## 5. 真实仓库基准实测与命令行维护

在真实开源工程验证中，ArchRay 严格验证大型 Monorepo 不卡顿、标签零重叠，并强制检测 Windows 环境下的 UTF-8 无 BOM 编码（杜绝中文乱码）：

| 验证仓库 / 样本 | 架构体量 | 布局与构建耗时 | 核验表现亮点 |
|---|---|---|---|
| **calcom/cal.com**（`ae027bb`） | `7,712` 文件 → `33` 模块 · `75` 边 · `7` 层 | Node 侧 ELK 布局 **`196ms`** | 密集子包自动 `+N` 折叠，60fps 流畅缩放 |
| **FreshMart Commerce**（官网沙盒） | `16` 模块 · `19` 边 · `5` 层 · Checkout 6 步 | 本地单文件瞬间构建 | 精确标记 `6,200` 行同步锁热点与 Clerk 迁移方案 |
| **SaaS Starter & RealWorld** | `43–49` 源文件 | **`0.03s`** CLI 构建 | 映射 App Router/Prisma/Stripe，捕获硬编码 `JWT_SECRET` |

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
