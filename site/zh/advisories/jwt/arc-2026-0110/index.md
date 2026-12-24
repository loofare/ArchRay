# jws ARC-2026-0110 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/jwt/arc-2026-0110/
- **Summary**: JWT 底层库 jws 的 HMAC 验签可被绕过，攻击者能伪造 token 冒充任意用户。该库被 jsonwebtoken 等常用认证库依赖，应优先升级到 3.2.3/4.0.1，并轮换签名密钥。 紧急度 P0_URGENT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0110)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

JWT 底层库 jws 的 HMAC 验签可被绕过，攻击者能伪造 token 冒充任意用户。该库被 jsonwebtoken 等常用认证库依赖，应优先升级到 3.2.3/4.0.1，并轮换签名密钥。

JWT 底层库 jws 的 HMAC 验签可被绕过，攻击者能伪造 token 冒充任意用户。该库被 jsonwebtoken 等常用认证库依赖，应优先升级到 3.2.3/4.0.1，并轮换签名密钥。

→ 3.2.3 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `3.x` | `>=3.0.0 <3.2.3` | `3.2.3` | low |
| `4.x` | `>=4.0.0 <4.0.1` | `4.0.1` | low |

## 漏洞信号

- CVE-2025-65945
- GHSA-869p-cjfg-cm3x
- EPSS 0.23%

## 官方一手来源

- [https://github.com/auth0/node-jws/security/advisories/GHSA-869p-cjfg-cm3x](https://github.com/auth0/node-jws/security/advisories/GHSA-869p-cjfg-cm3x)
- [https://osv.dev/vulnerability/GHSA-869p-cjfg-cm3x](https://osv.dev/vulnerability/GHSA-869p-cjfg-cm3x)
- [https://nvd.nist.gov/vuln/detail/CVE-2025-65945](https://nvd.nist.gov/vuln/detail/CVE-2025-65945)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
