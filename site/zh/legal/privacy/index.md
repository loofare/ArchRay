# 隐私政策

- **Canonical URL**: https://archray.dev/zh/legal/privacy/
- **Summary**: ArchRay 隐私保护说明：零源码上传、仅同步脱敏包名与版本清单、Stripe 支付数据隔离及数据删除权利。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

最后更新：2026-12-24 · 联系邮箱：pro@archray.dev

## 1. 零源码上传承诺

ArchRay 本地架构扫描与健康度评分 100% 在本机完成。云端情报中台（mcp.archray.dev）在接口层严格拦截包含源码、本机文件路径、.env 或密钥字段的请求。

## 2. 付费订阅收集的最小必要信息

通过 Stripe 订阅后，我们仅在受保护的存储中保存：你的订阅邮箱、Stripe 客户与订阅 ID、套餐级别、API Key 的 SHA-256 哈希值（不存明文），以及你主动登记用于巡检的脱敏依赖清单（生态、包名、版本及可选暴露面标记）。

## 3. 支付与邮件基础设施

银行卡与支付信息完全由 Stripe 托管处理，ArchRay 绝不接触或存储任何卡号信息。密钥交付与高危漏洞告警邮件由 alerts@archray.dev 通过 Cloudflare Email Sending（或 Resend 备用通道）发出。

## 4. 数据保留与删除权

你可以随时通过 API 删除已登记的守护项目，或使用订阅邮箱致信 pro@archray.dev 申请彻底删除账号及相关巡检记录。

订阅管理与发票下载： [Stripe 客户门户](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00) · [返回 Pro 方案页](https://archray.dev/zh/pro/)
