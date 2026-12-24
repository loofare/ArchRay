# ArchRay 对比 Snyk、Dependabot 与 Semgrep

- **Canonical URL**: https://archray.dev/zh/compare/snyk-dependabot-semgrep/
- **Summary**: 客观对比 Snyk、GitHub Dependabot、Semgrep 与 ArchRay：66% 依赖误报降噪、Supabase RLS 漏开检测、MCP/Skill 投毒拦截与零源码上传价格对照。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

传统依赖扫描与 SAST 工具诞生于 AI 辅助编程之前，难以覆盖 AI 自动写 SQL 迁移漏开 RLS、前端打包泄露密钥，以及第三方 MCP Server 与 SKILL.md 提示词隐写投毒等新盲区。

按明确研发场景分流：需要免费自动提依赖升级 PR -> 保留 GitHub Dependabot；需要安全团队编写跨语言自定义 AST 污点规则 -> 选 Semgrep；需要大型企业容器与 IaC 合规大盘 -> 选 Snyk；需要零源码上传、CI 零大模型 Key，一键拦截 Supabase RLS 裸奔、泄露密钥、投毒 `SKILL.md`/`.mcp.json` 并砍掉 66% 不可达 CVE 假警报，且不按人头收费（本地 MIT 永久 $0，Pro $19/月守 5 仓，Team $39/月守 25 仓）-> 选 ArchRay。

## 1. 核心能力与计费模式对照表（2027 核验）

Dependabot 与 Snyk 擅长对比锁文件与公开 CVE 库，Semgrep 擅长自定义语法树规则；ArchRay 专门补齐 AI 高速写代码项目上线前最致命的三大盲区：跨迁移文件的 Supabase RLS 漏开、MCP/Skill 供应链投毒，以及几百条构建期不可达依赖红字导致的告警麻木。

| 对比维度 | ArchRay (v0.8.0) | Snyk Open Source / Code | GitHub Dependabot | Semgrep |
| --- | --- | --- | --- | --- |
| 源码隐私边界 | 100% 本地 / CI Runner 运行（零源码上传） | 默认上传云端 SaaS 分析 | GitHub 云端解析依赖清单 | 本地 CLI + 云端规则后台 |
| CVE 假警报降噪 | 基于 L0–L9 暴露层砍掉 66% 噪音（5,025 依赖 -> 710 OSV -> 9 可达 P0） | 高阶付费版支持可达性 | 平铺匹配锁文件（告警量大） | 付费供应链版支持可达性 |
| Supabase 跨迁移 RLS 检测 | 原生内置 SQL 回放（`ARC-AI-014` 抓漏开 RLS 与 `USING (true)`） | 不支持 | 不支持 | 仅单文件正则，无跨迁移状态聚合 |
| MCP 与 Skill 插件投毒检测 | 原生内置（`ARC-AI-006..015`：`SKILL.md` 隐写、未锁 `*`、明文凭证） | 需额外独立实验脚本 | 不支持 | 需自行编写维护社区规则 |
| 历史老债冻结（`--baseline`） | 一行 `--save-baseline` 冻结存量，CI 仅拦新 PR 新增风险 | 云端后台逐条点忽略 | GitHub 界面逐条关闭 | 支持基线分支对比 |
| 甲方/老板交付级报告 | 带 SHA-256 签名的单文件 HTML/PDF + SARIF 2.1.0 | 企业版 PDF / 控制台报表 | 仅 GitHub Security 页签 | 云端面板 + SARIF |
| 10 人团队 / 25 仓年成本 | 本地 MIT $0 · Pro $149/年 (5 仓) · Team $299/年 (25 仓一口价不按人头) | 按活跃提交开发者人头计费 | 基础免费，GHAS 按提交者席位收费 | 开源 CLI 免费，商业版按提交者计费 |

## 2. 什么时候保留现有工具、什么时候组合接入 ArchRay？

最稳妥的工程实践是让各工具各司其职，避免重复购买昂贵的按人头席位：

- 继续保留免费的 GitHub Dependabot 自动生成补丁 PR，同时用 `loofare/ArchRay@v0.8.0` 判断哪些漏洞真正处于 L0–L3 公网可达入口。
- 当专职安全团队需要针对 Java/Go/Python 编写复杂跨函数污点追踪规则时，选用 Semgrep。
- 当大型集团采购要求单一供应商覆盖容器镜像、Terraform IaC 与合规审计大盘时，选用 Snyk。
- 当团队大量使用 Claude Code、Cursor、Codex 提速交付，需要在每次合并 PR 前零上传锁死 Supabase 裸奔表、泄露密钥与投毒 MCP/Skill 插件时，直接接入 ArchRay。

## 3. 四步在现有仓库落地零上传 PR 安全门禁

老项目无需先清完所有历史警告即可在 2 分钟内平滑锁门：

1. 在项目根目录执行 `npx -y @archray/cli check --fail-on p0`，本地直接查看完整不打码的 `file:line` P0/P1 风险定位。
2. 若存在暂不修改的历史技术债，执行 `npx -y @archray/cli check --save-baseline` 生成并提交 `.archray/baseline.json`，后续 CI 仅在新 PR 捅出新雷时返回退出码 `1`。
3. 新建 `.github/workflows/archray.yml` 接入 `loofare/ArchRay@v0.8.0`，自动生成 GitHub 原生 SARIF 2.1.0 与可归档 HTML 报告。
4. 按需配置 `ARCHRAY_API_KEY`（Pro $19/月或 Team $39/月），实时拉取每日核验的 MCP/Skill 热更投毒黑名单与 OSV `MAL-*` 恶意包快照（含 72 小时 CI 断网宽限）。

```sh
name: ArchRay PR Security Gate
on: [pull_request]
jobs:
  security-gate:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      security-events: write
    steps:
      - uses: actions/checkout@v4
      - uses: loofare/ArchRay@v0.8.0
        with:
          mode: check
          fail-on: p0
          baseline-file: .archray/baseline.json
          sarif-file: archray-results.sarif
          report-file: archray-report.html
          api-key: ${{ secrets.ARCHRAY_API_KEY }}
```

## 常见问题

### CI 运行 ArchRay 需要配置 OpenAI/Claude API Key 或上传业务源码吗？

完全不需要。18 条 AI/MCP/RLS 规则与锁文件暴露面分析 100% 在本地终端或你自己的 GitHub Runner 内确定性执行，零大模型调用、绝不上传源码。

### 为什么 ArchRay 按仓库配额（5 仓 $19/月、25 仓 $39/月）而不是按开发者人头收费？

AI 时代团队协作者与自动化 Agent 账号众多，按人头收费会迫使团队把部分成员排除在安全检查之外。按仓库一口价让全员与所有 PR 都能无顾虑开启门禁。

### 免费 MIT 版会像部分商业扫描器那样把漏洞行号打码隐藏吗？

绝不打码。免费版永久提供完整精确到 `file:line` 的 18 条本地规则检测、SARIF 2.1.0 导出与离线 3D/2D 架构视图；付费版仅针对实时动态投毒情报、多仓自动化巡检与交付级签名报告收费。

## 30 秒装入你的仓库实测

纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。

## 继续阅读相关指南
