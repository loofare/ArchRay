# next ARC-2026-0103 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/nextjs/arc-2026-0103/
- **Summary**: Next.js 的 RSC 请求处理存在拒绝服务漏洞，攻击者可让服务端处理畸形负载并耗尽资源。建议升级到对应分支的修复版本，并在边缘层限制 RSC 请求大小与速率。 紧急度 P1_IMPORTANT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0103)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Next.js 的 RSC 请求处理存在拒绝服务漏洞，攻击者可让服务端处理畸形负载并耗尽资源。建议升级到对应分支的修复版本，并在边缘层限制 RSC 请求大小与速率。

Next.js 的 RSC 请求处理存在拒绝服务漏洞，攻击者可让服务端处理畸形负载并耗尽资源。建议升级到对应分支的修复版本，并在边缘层限制 RSC 请求大小与速率。

→ 15.5.10 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `15.5.x` | `>=15.5.1-canary.0 <15.5.10` | `15.5.10` | low |
| `15.6 canary` | `>=15.6.0-canary.0 <15.6.0-canary.61` | `15.6.0-canary.61` | medium |
| `16.0.x` | `>=16.0.0-beta.0 <16.0.11` | `16.0.11` | low |
| `16.1.x` | `>=16.1.0-canary.0 <16.1.5` | `16.1.5` | low |

## 漏洞信号

- CVE-2026-23864
- GHSA-h25m-26qc-wcjf
- EPSS 2.58%

## 官方一手来源

- [https://github.com/vercel/next.js/security/advisories/GHSA-h25m-26qc-wcjf](https://github.com/vercel/next.js/security/advisories/GHSA-h25m-26qc-wcjf)
- [https://osv.dev/vulnerability/GHSA-h25m-26qc-wcjf](https://osv.dev/vulnerability/GHSA-h25m-26qc-wcjf)
- [https://nvd.nist.gov/vuln/detail/CVE-2026-23864](https://nvd.nist.gov/vuln/detail/CVE-2026-23864)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
