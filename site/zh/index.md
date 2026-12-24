# 别让 AI 写的代码 带病 上线。

- **Canonical URL**: https://archray.dev/zh/
- **Summary**: 零源码上传的 AI 代码与架构安全门禁：一行命令拦截 Supabase RLS 裸奔、泄露密钥、投毒 MCP/Skill 插件并砍掉 66% 依赖假警报，附赠离线 3D 架构图。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

源码 100% 不出本机。一行命令秒抓裸奔的 Supabase 数据表、泄露密钥、被投毒的 MCP/Skill 插件，并用真实架构拓扑砍掉 66% 的依赖假警报。本地手动排雷永久 $0（MIT 开源不打码行号）；PR 自动锁门、每日实时投毒哨兵与可交差审计报告仅需 $19/月起。

- 零源码上传
- 18 条 AI/RLS/MCP 红线
- 砍掉 66% 依赖噪音

```sh
npx -y @archray/cli check . --fail-on p0
```

MIT 开源 · 100% 本地确定性运行 · CI 零大模型 API Key · 适配 Claude Code / Cursor / Codex 
 观看 28 秒产品演示 →

## AI 3 天写完代码，但这 3 颗雷足以毁掉上线。

纯画图工具不查安全，传统漏洞扫描器又用几百条不可达红字让人麻木。ArchRay 把 18 条 AI 安全红线焊在真实代码拓扑上。

### 18 条确定性红线：RLS、密钥与插件投毒

跨迁移重放核验 Supabase public 表漏开 RLS、拦截前端前缀密钥与生产写引信暴露，并扫描 SKILL.md / .mcp.json 中的零宽隐写与未锁 SHA 远程投毒。

### 用真实代码拓扑砍掉 66% 假警报

先计算 L0–L9 公网暴露路径，精准区分「公网真能打进来的致命洞」与「构建期死代码」，把 5,025 个依赖告警收敛成 9 个真 P0。

### 支持老债冻结与盖章级审计报告

毫秒级确定性运行，老项目用 --baseline 冻结历史包袱（只拦新引入的雷），一键输出 GitHub 原生 SARIF 2.1.0 与可直接打印 PDF 交差的审计报告。

## 本地排雷不打码永久 $0 MIT。只有上线锁门与交差时，才按需订阅。

### 本地单次排雷拍桌器

免注册不打码 · 完整露出 file:line · 商用友好

- 完整 18 条 AI/RLS/密钥/爆炸半径规则（精确到行号，绝不打码）
- 架构暴露层依赖降噪 + 本地 SARIF 2.1.0 输出
- 附赠离线 2D/3D 爆炸半径与架构拓扑视图
- 本地 Stdio MCP（6 工具）直连 Claude Code / Cursor / Codex

### Security Guard Pro

年付省 35% · Stripe 客户门户随时一键取消

- 守护最多 5 个仓库，GitHub Action PR 自动阻断合并
- 每日核验实时 MCP/Skill 投毒黑名单与 OSV MAL-* 恶意包库
- 72 小时 CI 离线宽限 + CISA KEV 分支最小安全升级剧本
- 可交付签名 HTML/PDF 审计报告 + 邮件/飞书/钉钉/Slack 告警

### 团队与甲方交付合规底座

全团队 25 仓一口价（对比 Snyk 10 人年费约 $12,000）

- 守护最多 25 个仓库（50+ 可定制）+ 团队共享 Key
- --baseline 老债基线冻结（只拦新 PR 捅出的雷）
- 甲方交付级合规包（签名 HTML/PDF + SARIF + 清洁 SBOM）
- 极严零元数据隐私模式 + 优先新栈情报响应

## 免费版绝不阉割行号，付费版接住上线与交差。

我们拒绝“扫出漏洞却打码隐藏行号”的套路。本地手动排雷 永久 $0 MIT 全功能开放 。

当项目正式上线或要给甲方交付时，开通 Pro（$19/月）或 Team（$39/月） ，换取个人手动跑一次替代不了的「PR 自动锁门 + 每日实时投毒免疫 + 盖章级审计报告」。

支持 14 天无理由全额退款 ，并在 Stripe 客户门户随时一键取消自动续费。

付款后数秒内发送 Key 至邮箱，忘记 Key 可在 /zh/pro/ 自助找回。 [管理订阅](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00)

## 每日自动核验的高危漏洞与 MCP/Skill 投毒情报。

由 mcp.archray.dev/v1/feed.json 每日动态喂数，直观对比为何上线项目需要云端动态快照，而不是只跑一次去年的静态老规则。

## 可视化爆炸半径与 2D/3D 架构拓扑沙盒。

无需安装即可点击体验 FreshMart Commerce（5 层 16 模块 19 条有向边）。每次 MIT 本地扫描均可导出离线单文件视图，看清漏洞为什么真能打进来。

拖拽旋转 · 点击任意节点查看源码 file:line 证据 · 100% 离线运行

## 从 Day 0 立架构规矩到 Day 2 锁上线安全门。

## 研发团队把 PR 门锁上之前最常问的 6 个问题。

**ArchRay** 是面向 AI 编程时代的零源码上传上线安全与 PR 门禁，融合 18 条确定性安全规则、架构暴露层依赖降噪与附赠的 MIT 离线 2D/3D 拓扑视图。

### ArchRay 会不会上传源码，或者要求在 CI 里配置大模型 API Key？

绝对不会。18 条 AI/RLS/MCP/爆炸半径规则、锁文件解析以及 2D/3D 架构图 100% 在本机或 CI Runner 确定性运行，CI 内零大模型 API Key、零源码上传。

### 免费版（MIT）和 Pro（$19/月）/ Team（$39/月）到底差在哪里？

免费 MIT 版完整开放单次本地排雷（精确到 file:line 绝不打码）、SARIF 输出、本地 MCP 与 2D/3D 视图。Pro 与 Team 解锁每日实时 MCP/Skill 投毒黑名单与 OSV MAL-* 恶意包库、5–25 仓自动化 PR 阻断、72 小时离线宽限、--baseline 老债冻结与可交付签名 PDF/HTML 审计报告。

### 老项目历史遗留问题很多，接入 --baseline 会不会直接卡死所有 PR？

不会。首次接入运行一次 archray check --save-baseline 即可把存量老债冻结进 .archray/baseline.json；之后 CI 跑 --baseline 只对新引入的 P0/超阈值漏洞返回退出码 1。

### ArchRay 和 Archify、Snyk / Dependabot 有什么区别或互补？

Archify 只画架构图不做安全门禁；Snyk 和 Dependabot 常给出几百条构建期不可达警报，却漏掉 Supabase RLS 裸奔和 SKILL.md/.mcp.json 投毒。ArchRay 专抓 AI 时代新盲区，并用真实代码拓扑砍掉 66% 无效依赖噪音。

### CI Runner 断网怎么办？ArchRay 会不会自动 git push 改我代码？

已校验的 Pro/Team Key 会在本地缓存快照并享有 72 小时离线宽限期。ArchRay 对你的仓库严格只读，绝不会未经确认自动修改代码或执行 git push。

### Stripe 订阅、自助找回 Key 和 14 天退款怎么操作？

支持通过 Stripe 客户门户随时一键取消自动续费订阅。Key 由 alerts@archray.dev 秒发，遗忘可在 /zh/pro/ 免密自助找回，并享 14 天无理由全额退款。

## 锁紧 门禁 ， 放心上线 AI 代码。

10 秒跑完 $0 MIT 本地排雷；上线后用 Pro 接管每日实时投毒巡检与 PR 阻断。
