# Wave 3 首发素材包 — AI / MCP 生态直连

> 版本：ArchRay v0.7.0 · 2026-12-10  
> 真实数据基线：4 个实测仓库、5,025 个依赖实例；710 条原始 OSV 命中 → 547 条去重；66.0% 噪音过滤率；calcom/cal.com 7,712 个文件、196ms 确定性布局；23 张已核验公开情报卡；全部 MCP 调用零源码上传。

## Part A — 目录提交速查表

### 1. Official MCP Registry

```bash
# 安装官方 publisher（发布前先在 npm 上确认 @archray/mcp@0.7.0）
mcp-publisher validate server.json
mcp-publisher publish server.json
```

- 清单：`server.json`
- Registry name：`io.github.loofare/archray`
- npm 归属字段：`mcpName: io.github.loofare/archray`
- 一句话：ArchRay gives coding agents architecture-aware blast radius and verified minimal-safe-version upgrade intelligence without uploading source.

### 2. Smithery

```yaml
# smithery.yaml 已放在仓库根目录
startCommand:
  type: stdio
  configSchema:
    type: object
    required: []
```

- 提交入口：<https://smithery.ai/>
- 标签：`architecture`, `security`, `dependency-upgrade`, `osv`, `mcp`
- 一句话：A local-first MCP server that maps real code architecture and turns noisy dependency alerts into a short, verified upgrade queue.

### 3. Glama

- 入口：<https://glama.ai/mcp/servers>
- 提交说明：连接 GitHub 的 `loofare/ArchRay` 仓库，选择 `server.json`。
- 一句话：Architecture maps + security upgrade triage for AI coding agents, with zero source upload.

### 4. PulseMCP

- 入口：<https://www.pulsemcp.com/submit>
- 一句话：ArchRay MCP computes architecture blast radius and verified upgrade paths locally; remote HTTP is optional.
- 标签：`architecture`, `security`, `dependency-audit`, `offline-first`

### 5. mcp.so

- 入口：<https://mcp.so/submit>
- 一句话：Turn a real repository into a 3D/2D architecture map and a minimal-safe-version upgrade plan.
- 链接：`https://archray.dev` · `https://mcp.archray.dev/mcp`

### 6. Awesome MCP Servers PR

```markdown
- [ArchRay](https://github.com/loofare/ArchRay) — Local-first architecture maps, blast-radius analysis, and minimal-safe-version dependency/middleware upgrade triage. Stdio and remote streamable HTTP.
```

- 目标仓库：<https://github.com/punkpeye/awesome-mcp-servers>
- PR 标题：`Add ArchRay — architecture maps + security upgrade intelligence`
- PR 正文必须附：本地 stdio 命令、远端 HTTP URL、零源码上传承诺、真实 benchmark 数据。

### 7. GitHub Marketplace

1. 打开 `actions/sbom-sync/action.yml`，确认 `name`、`description`、`author`、`branding`、inputs、outputs 完整。
2. 创建 release tag（例如 `v0.7.0`）并在 Marketplace 勾选 `Publish this Action to the GitHub Marketplace`。
3. 主分类：Security；次分类：Code scanning / Dependency management。
4. 验证 README 的五行动作示例与 `standard` / `strict` 白名单表。
5. 不虚构安装量、评分或客户 logo。

---

## Part B — 四篇首发草稿

### B1. Show HN（英文，克制工程师口吻）

**Title：** Show HN: ArchRay – architecture-aware dependency upgrades for AI coding agents

I kept seeing the same failure mode in AI-assisted upgrades: the agent sees an OSV alert, bumps a package to “latest”, and breaks a gateway contract or a queue consumer that was nowhere near the alert.

ArchRay takes a different route. A local scanner records the importing module and reachability, then the MCP server exposes architecture, impact, structure issues, dependency audit and diagram rendering. The agent gets a bounded task with a real blast radius instead of an unbounded dependency wish.

What we measured on four real repositories:

- 5,025 dependency instances scanned
- 710 raw OSV hits → 547 after deduplication
- 66.0% of findings filtered as P2 noise by scope, attribution and reachability
- calcom/cal.com: 7,712 files, 196ms deterministic layout
- zero source upload; local Stdio MCP and optional remote HTTP MCP

The remote endpoint also serves a public decision-layer feed and branch-level minimum safe versions. Private playbooks and agent prompts stay behind the Pro/Guard boundary.

Try it locally:

```bash
npx -y @archray/mcp
```

Or connect the hosted MCP at `https://mcp.archray.dev/mcp`. I would especially value feedback on false negatives in the attribution step and on repositories where the four-step mapper picks the wrong module.

### B2. Reddit 技术复盘（英文）

**Subreddits：** r/programming, r/node, r/ClaudeAI（按社区规则调整标题与披露）

**Title：** Why raw OSV alerts are 66% noise in a real repo — and what we did about it

We built ArchRay after watching coding agents treat every dependency advisory as equally urgent. On four repositories, the raw OSV pipeline produced 710 hits. After deduplication, scope filtering, import attribution and production reachability, the actionable set dropped to 547 — and 66.0% of the remaining findings were P2 noise that should never interrupt a developer.

The interesting part is not the percentage. It is why:

1. A lockfile entry is not a production import.
2. A transitive package may be reached only by a build tool.
3. The same advisory can appear under multiple aliases and nested copies.
4. A “high” CVE in a leaf library may still cross a gateway contract or a core flow.

ArchRay joins OSV/KEV/EPSS signals with a real graph: module ownership, direct neighbours, upstream callers, must-keep contracts and business flows. The local MCP returns that impact; the remote hub serves the verified decision layer and, for Pro, the full playbook and AI repair package.

It is not a replacement for Dependabot or OSV. It is a triage layer for agents that are about to edit a lockfile. Local-first, zero source upload. Commands and the 5,025-instance benchmark are in the repo; I am happy to answer questions about the mapper or the noise numbers.

### B3. V2EX 分享创造（中文）

**标题：** 做了个本地优先的 MCP：让 AI 改依赖前先看架构爆炸半径

真实痛点不是“不知道有漏洞”，而是“知道有 100 条漏洞，却不知道该先改哪一条”。裸 OSV 输出很容易把锁文件里根本不可达的包也报成紧急事项；AI Agent 接到这种列表，往往会顺手升级一堆无关依赖，最后把网关契约或队列消费者弄坏。

ArchRay 的做法：

- 本地扫描依赖、锁文件和容器中间件，不上传源码
- 用架构图记录模块归属、上游调用方、必须保持的契约与业务流
- 把 OSV/KEV/EPSS 信号收敛成 P0/P1/P2 决策层
- 提供 Local Stdio MCP 与 Remote HTTP MCP 两种形态
- P0 紧急情报走快车道；公开页和 feed 只展示决策层，不泄露私有 playbook

我们在 4 个真实仓库上跑了 5,025 个依赖实例：710 条原始告警，去重后 547 条，噪音过滤率 66.0%。calcom/cal.com 的 7,712 个文件在 196ms 内完成确定性布局。不是“零误报”，但足够把注意力放回真正需要改的几条。

本地试：

```bash
npx -y @archray/mcp
```

在线看情报：<https://archray.dev/advisories/>。欢迎拍砖，尤其是四步映射在 monorepo 里的误判案例。

### B4. 掘金 / 微信公众号深度技术文（提纲 + 开篇）

**标题：** AI 编程时代的架构理解与安全升级：如何防止 Agent 越界改依赖

**开篇：**

当 Coding Agent 可以在一分钟内改完一个 `package.json`，真正的风险就从“改不动”变成了“改得太多”。一条 OSV 告警背后可能是一个根本不可达的构建依赖，也可能是一个穿过网关契约、影响注册与支付主链路的真实漏洞。没有架构上下文的升级建议，本质上只是把不确定性交给了下一个自动执行者。

ArchRay 试图把两件事接起来：让 Agent 先理解真实源码的层次、调用方向与契约，再拿到一条带最小安全版本、真实爆炸半径、避坑点、临时缓解和验证步骤的修复任务包。本文拆解这条链路，并给出可直接复用的本地与 CI 配置。

**提纲：**

1. 为什么“依赖列表 + 漏洞列表”不足以驱动 Agent 修改
2. 四步映射：workspace → sourcePaths → import scan → lockfile closure
3. impactOf：direct / upstream / mustKeep / flows 如何约束改动范围
4. OSV 710 → 547：66.0% 噪音过滤率的口径与边界
5. 分支最小安全版本与 breaking changes：如何避免跨大版本误升
6. 双形态 MCP：Local Stdio 与 Remote HTTP 的隐私边界
7. P0 快车道与 P1 周报：持续守护而不是每日噪音
8. 防越界护栏：不得 publish / push / 触碰生产 / 读取密钥
9. 真实演练：jws@3.2.2 → 3.2.3、next middleware、Astro/libheif RCE
10. 把同样的流程放进 5 行 GitHub Action

**结尾 CTA：**

本地试跑 `npx -y @archray/mcp`，或从 <https://archray.dev/advisories/> 查看 23 张已核验情报卡。所有公开内容只展示决策层；私有 playbook 与完整 AI 修复任务包不会出现在静态页或 feed 中。
