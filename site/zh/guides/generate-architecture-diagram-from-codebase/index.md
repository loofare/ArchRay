# 如何从真实仓库源码自动生成 3D/2D 架构图

- **Canonical URL**: https://archray.dev/zh/guides/generate-architecture-diagram-from-codebase/
- **Summary**: 手把手教你用 ArchRay 让 Claude Code、Cursor 或 Codex 通读真实代码库，产出带文件路径与行号证据的离线 3D 空间与 2D Bento 架构图。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

大多数画图工具要求你先用文字描述系统长什么样；ArchRay 则反过来——让 AI 编程助手先通读真实源码取证，再由离线确定性引擎算出清爽不乱线的三维与二维图谱。

在项目根目录运行一次安装脚本（`sh -s -- . all`），重开 AI 编程会话执行 `/archray`，助手会提取经源码核验的模块、连线与主链路到 `.archray/graph.json`，随后本地 CLI 通过 TypeBox 校验与 ELK 确定性布局生成可离线双击打开的 `.archray/index.html`。

## 1. 源码到图谱的四阶段解耦流程

让大模型直接写 SVG 或 Mermaid 之所以容易失真，是因为把“语义理解”和“几何算坐标”耦合在了一起。ArchRay 把整条链路拆解为四个可审计阶段：

- 第一阶段 · 真实源码通读：AI 助手在本地会话中核对包清单、路由入口、数据库 Schema 与异步消费者代码。
- 第二阶段 · 语义图谱落盘（`.archray/graph.json`）：每个节点必须归属规范层（`L0–L9`）、节点 `kind`、技术栈与真实 `sourcePaths`，未核实依赖隔离记录。
- 第三阶段 · 确定性校验与 ELK 排版：TypeBox 校验全局唯一 ID、双语完整性与 UTF-8 无乱码，ELK 自动完成多端口路由与高密子包 `+N` 折叠。
- 第四阶段 · 零网络离线单文件交付（`.archray/index.html`）：内嵌全部渲染器与品牌图标，支持 `file://` 直接打开并切换 3D 全景 / 等轴 / 2D Bento。

## 2. 从零到第一张架构图的完整命令

只需 Node.js 20+、`curl` 与 `tar`（Windows 请在 Git Bash 或 WSL 中运行），绝不改动业务 `src/` 或项目依赖配置：

```sh
# 1. 在目标仓库根目录一键安装（可将 all 替换为 claude / cursor 等）：
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . all

# 2. 开启新 AI 编程会话并输入：
/archray

# 3. 之后无需再扫描代码，本地秒级按层切片：
./.archray/archray build .archray/graph.json --layers frontend,service,data --force
```

## 3. 五类真实开源仓库端到端实测

我们在基础工具库、Next.js SaaS、Express+Prisma 后端以及超过七千文件的 Monorepo 上实测了完整流程：

| 实测仓库 | 仓库技术画像 | 生成图谱规模 | 实测性能与亮点 |
| --- | --- | --- | --- |
| calcom/cal.com (ae027bb) | 7,712 个跟踪文件（Next.js + tRPC + Prisma 大仓） | 33 模块 · 75 边 · 7 层 · 3 链路 | ELK 布局 196ms · 首屏 240ms · 60fps 流畅交互 |
| FreshMart Commerce（官网沙盒） | 模块化单体 + BullMQ + Python AI + PG/ES | 16 模块 · 19 边 · 5 层 · 1 链路 | 定位 6,200 行订单同步锁与 Passport → Clerk 平替 |
| nextjs/saas-starter (6e33e58) | 43 个源文件（App Router + Drizzle + Stripe） | 13 模块 · 20 边 · 6 层 · 3 链路 | 构建 0.03s · 图谱 22 KB · HTML 2.1 MB |
| RealWorld Express API (30b68e1) | 49 个文件（Nx + Express + Prisma + Jest） | 10 模块 · 18 边 · 4 层 · 3 链路 | 构建 0.03s · 自动捕获硬编码 JWT_SECRET 风险 |
| sindresorhus/p-limit (a8a6fbe) | 轻量异步并发控制基础库 | 10 模块 · 14 边 · 3 链路 | 校验 0.03s · 构建 0.04s · HTML 2.1 MB |

## 常见问题

### 大型仓库会把几千个文件全画成小方块吗？

不会。ArchRay 指导 AI 按业务模块与子包层级建模，通过 `parent` 字段分组，并在模块数达到 18 个及以上且包含 3 个以上子模块时自动折叠为 `+N` 卡片，避免视觉过载。

### 非 Web 项目的纯工具库或 CLI 工具也能用 ArchRay 吗？

完全可以。如 `sindresorhus/p-limit` 实测所示，只需声明仓库实际存在的层级（如公开 API、队列状态、契约与测试工具链），无需硬凑十层。

### 项目迭代后怎么保持架构图同步更新？

建议把 `.archray/graph.json` 提交进 Git。大重构后在 AI 会话重跑 `/archray` 刷新模块与 `sourcePaths`，再用本地 CLI 重建单文件 HTML 即可。

## 30 秒装入你的仓库实测

纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。

## 继续阅读相关指南
