# axios ARC-2026-0106 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/axios/arc-2026-0106/
- **Summary**: Axios 的认证信息处理存在缺陷，特定网络位置下的攻击者可能绕过认证或篡改请求。升级到 1.15.1 可修复该问题，建议直接使用 1.16.0 以覆盖同期的中间人漏洞。 紧急度 P1_IMPORTANT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0106)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Axios 的认证信息处理存在缺陷，特定网络位置下的攻击者可能绕过认证或篡改请求。升级到 1.15.1 可修复该问题，建议直接使用 1.16.0 以覆盖同期的中间人漏洞。

Axios 的认证信息处理存在缺陷，特定网络位置下的攻击者可能绕过认证或篡改请求。升级到 1.15.1 可修复该问题，建议直接使用 1.16.0 以覆盖同期的中间人漏洞。

→ 1.15.1 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `1.x` | `>=1.0.0 <1.15.1` | `1.15.1` | low |
| `0.x` | `>=0.0.0 <0.31.1` | `0.31.1` | medium（EOL） |

## 漏洞信号

- CVE-2026-42041
- GHSA-w9j2-pvgh-6h63
- EPSS 0.62%

## 官方一手来源

- [https://github.com/axios/axios/security/advisories/GHSA-w9j2-pvgh-6h63](https://github.com/axios/axios/security/advisories/GHSA-w9j2-pvgh-6h63)
- [https://osv.dev/vulnerability/GHSA-w9j2-pvgh-6h63](https://osv.dev/vulnerability/GHSA-w9j2-pvgh-6h63)
- [https://nvd.nist.gov/vuln/detail/CVE-2026-42041](https://nvd.nist.gov/vuln/detail/CVE-2026-42041)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
