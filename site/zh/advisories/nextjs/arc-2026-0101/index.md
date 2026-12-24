# next ARC-2026-0101 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/nextjs/arc-2026-0101/
- **Summary**: Next.js 的 middleware 存在鉴权绕过：攻击者通过特制请求头可让 middleware 误以为请求来自内部，从而跳过登录检查。该漏洞利用简单且已有活跃利用，公网应用应尽快升级到对应分支的安全版本，并在网关层剥离相关请求头。 紧急度 P0_URGENT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Next.js 的 middleware 存在鉴权绕过：攻击者通过特制请求头可让 middleware 误以为请求来自内部，从而跳过登录检查。该漏洞利用简单且已有活跃利用，公网应用应尽快升级到对应分支的安全版本，并在网关层剥离相关请求头。

Next.js 的 middleware 存在鉴权绕过：攻击者通过特制请求头可让 middleware 误以为请求来自内部，从而跳过登录检查。该漏洞利用简单且已有活跃利用，公网应用应尽快升级到对应分支的安全版本，并在网关层剥离相关请求头。

→ 15.2.3 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `15.x` | `>=15.0.0 <15.2.3` | `15.2.3` | low |
| `14.x` | `>=14.0.0 <14.2.25` | `14.2.25` | low |
| `13.x` | `>=13.0.0 <13.5.9` | `13.5.9` | medium（EOL） |
| `12.x` | `>=12.0.0 <12.3.5` | `12.3.5` | medium（EOL） |

## 漏洞信号

- CVE-2025-29927
- GHSA-f82v-jwr5-mffw
- EPSS 99.22%

## 官方一手来源

- [https://github.com/vercel/next.js/security/advisories/GHSA-f82v-jwr5-mffw](https://github.com/vercel/next.js/security/advisories/GHSA-f82v-jwr5-mffw)
- [https://osv.dev/vulnerability/GHSA-f82v-jwr5-mffw](https://osv.dev/vulnerability/GHSA-f82v-jwr5-mffw)
- [https://nvd.nist.gov/vuln/detail/CVE-2025-29927](https://nvd.nist.gov/vuln/detail/CVE-2025-29927)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
