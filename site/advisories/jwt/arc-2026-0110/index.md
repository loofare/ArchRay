# jws ARC-2026-0110 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/jwt/arc-2026-0110/
- **Summary**: The jws HMAC verification flaw lets attackers forge tokens that pass validation, impersonating users. Because jsonwebtoken and similar auth libraries depend on it, upgra…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

The jws HMAC verification flaw lets attackers forge tokens that pass validation, impersonating users. Because jsonwebtoken and similar auth libraries depend on it, upgrade to 3.2.3/4.0.1 and rotate signing keys.

The jws HMAC verification flaw lets attackers forge tokens that pass validation, impersonating users. Because jsonwebtoken and similar auth libraries depend on it, upgrade to 3.2.3/4.0.1 and rotate signing keys.

→ 3.2.3 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `3.x` | `>=3.0.0 <3.2.3` | `3.2.3` | low |
| `4.x` | `>=4.0.0 <4.0.1` | `4.0.1` | low |

## Vulnerability signals

- CVE-2025-65945
- GHSA-869p-cjfg-cm3x
- EPSS 0.23%

## Official primary sources

- [https://github.com/auth0/node-jws/security/advisories/GHSA-869p-cjfg-cm3x](https://github.com/auth0/node-jws/security/advisories/GHSA-869p-cjfg-cm3x)
- [https://osv.dev/vulnerability/GHSA-869p-cjfg-cm3x](https://osv.dev/vulnerability/GHSA-869p-cjfg-cm3x)
- [https://nvd.nist.gov/vuln/detail/CVE-2025-65945](https://nvd.nist.gov/vuln/detail/CVE-2025-65945)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
