# 别让 AI 写的代码带病上线。

- **Canonical URL**: https://archray.dev/zh/pro/
- **Summary**: 别让 AI 写的代码带病上线。本地 MIT 永久 $0 不打码；Pro（$19/月或 $149/年，约 $0.41/天）与 Team（$39/月或 $299/年，25 仓不按人头罚钱）解锁 PR 门禁与签名报告。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

本地 MIT CLI 与 3D/2D 视图永久 $0 不阉割行号；Pro（$0.41/天）与 Team 解锁自动化 PR 锁门、--baseline 老债基线冻结、实时 MCP/Skill 投毒哨兵与签名级 HTML/PDF 审计报告。

- 零源码上传 · CI 零大模型 Key
- PR 门禁 + SARIF / HTML 报告
- 随时取消 · 14 天无理由退款

## 价格与套餐

### Free

$0 · MIT 永久开源

本地 3D/2D 架构图、18 条本地规则（不打码完整行号）、CLI 扫描与 Stdio MCP，允许企业内部免费使用。

- 本地 3D/2D 视图与健康度评分（MIT）
- CLI check（18 条本地规则 · 完整 file:line 不打码）
- 本地 Stdio MCP（6 工具）与 SARIF 2.1.0 输出
- 1 个试用项目周报巡检

### Pro

$19/月 · 或 $149/年（约 $0.41/天 · 省 35%）

最多 5 仓：PR 级自动阻断门禁、最新云端 MCP/Skill 投毒库、72h 离线宽限与可打印 PDF 审计报告。

- 最多 5 个守护仓库
- 最新云端威胁情报 + MCP/Skill 投毒库
- 72 小时离线 CI 宽限 + 签名级 HTML/PDF 报告
- P0 即时邮件 + 飞书/钉钉/Slack Webhook

Stripe 自动续费订阅（Visa / Mastercard / JCB / Apple Pay / Google Pay）· 随时一键取消 · 14 天无理由退款 · 账单抬头 Embertide Studio

### 团队与企业

$39/月 · 或 $299/年（25 仓不按人头罚钱）

最多 25 仓扁平配额：--baseline 老债基线冻结、签名级 HTML/PDF 交付报告包、SBOM 同步与极严零元数据模式。

- 最多 25 个仓库（不按人头收费）
- --baseline 老债基线冻结 + 交付级审计报告包
- 极严零元数据隐私模式
- 团队共享 Key 与优先新栈情报响应

Stripe 自动续费订阅（Visa / Mastercard / JCB / Apple Pay / Google Pay）· 随时一键取消 · 14 天无理由退款 · 账单抬头 Embertide Studio

Stripe 自动续费订阅随时可在客户门户一键取消（按年订阅省 35%）。付款后秒发专属 API Key 至下单邮箱，管理账单与发票： [Stripe 客户门户](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00) · 相关条款： [服务条款](https://archray.dev/zh/legal/terms/) · [隐私政策](https://archray.dev/zh/legal/privacy/) · [14 天退款政策](https://archray.dev/zh/legal/refund/).

## 订阅前常见问题

### Pro 和 Team 订阅可以随时取消吗？

可以。月付（Pro $19/月、Team $39/月）与年付（Pro $149/年、Team $299/年）均支持随时在 Stripe 客户门户一键取消，已付费周期内权益完整保留。

### CI PR 门禁需要配置大模型 API Key 或上传源码吗？

不需要。18 条 AI/MCP/Supabase/爆炸半径规则与锁文件扫描 100% 在本地/Runner 确定性执行，零大模型调用、绝不上传源码。

### CI Runner 断网或中台暂时不可达怎么办？

已校验的 Pro/Team Key 会在本地缓存最新威胁情报与 MCP/Skill 投毒快照，并享有 72 小时离线宽限期。

### 14 天无理由全额退款怎么申请？

首次扣款后 14 个自然日内使用下单邮箱致信 pro@archray.dev，我们会在 2 个工作日内通过 Stripe 原路退还 100% 款项。

## 四端极速接入

### PR / CI 安全门禁 CLI（零大模型 Key）

```sh
npx -y @archray/cli check --fail-on p0 --format sarif
```

### 本地 Stdio 与云端 Remote MCP

```sh
npx -y @archray/mcp
```

本地 MCP：`npx -y @archray/mcp` · 云端 MCP：`https://mcp.archray.dev/mcp` · 亦可通过 [Glama Connector](https://glama.ai/mcp/connectors/io.github.loofare/archray) 接入（`io.github.loofare/archray`）。

### GitHub Action PR 门禁（SARIF + HTML 报告）

```sh
- uses: loofare/ArchRay@v0.8.0
  with:
    mode: check
    fail-on: p0
    sarif-file: archray-results.sarif
    report-file: archray-report.html
    api-key: ${{ secrets.ARCHRAY_API_KEY }}
```

旧的子路径 `loofare/ArchRay/actions/sbom-sync@v0.7.1` 继续兼容。

## 两档隐私承诺，零源码上传。

| 数据 | standard | strict |
| --- | --- | --- |
| 包名与版本 | ✓ | ✓ |
| 作用域 / 层级 / 暴露面 | ✓ | – |
| 源码、路径、.env、密钥 | – | – |
| 私有包名 / 私有 registry | – | – |

极严模式邮件不猜测项目路径，只输出本地命令，例如 `archray audit . --advisory ARC-2026-0110 --prompt`.

## 忘记或丢失 API Key？输入邮箱秒找回

输入开通 Stripe 订阅时的下单邮箱，系统将通过 alerts@archray.dev 重发有效 API Key 与账单管理链接。

需要更换银行卡、下载发票或随时取消订阅？请访问 [Stripe 客户门户](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00).

## 企业定制与私有化部署

如需 50+ 仓库配额、私有情报中台、定制安全规则或架构与供应链深度诊断，欢迎发邮件说明技术栈与约束。

- 邮件：[pro@archray.dev](mailto:pro@archray.dev)
- GitHub Discussions：[github.com/loofare/ArchRay/discussions](https://github.com/loofare/ArchRay/discussions)

免费本地底座无需注册账号或绑定银行卡即可完整使用。
