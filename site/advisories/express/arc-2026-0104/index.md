# express ARC-2026-0104 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/express/arc-2026-0104/
- **Summary**: Express failed to encode user input in redirect responses, enabling reflected XSS. Upgrade to 4.20.0 and validate redirect targets against an allowlist. Urgency P1_IMPOR…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Express failed to encode user input in redirect responses, enabling reflected XSS. Upgrade to 4.20.0 and validate redirect targets against an allowlist.

Express failed to encode user input in redirect responses, enabling reflected XSS. Upgrade to 4.20.0 and validate redirect targets against an allowlist.

→ 4.20.0 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `4.x` | `>=4.0.0 <4.20.0` | `4.20.0` | low |
| `5.x` | `>=5.0.0-alpha.1 <5.0.0` | `5.0.0` | high |

## Vulnerability signals

- CVE-2024-43796
- GHSA-qw6h-vgh9-j6wx
- EPSS 0.49%

## Official primary sources

- [https://github.com/expressjs/express/security/advisories/GHSA-qw6h-vgh9-j6wx](https://github.com/expressjs/express/security/advisories/GHSA-qw6h-vgh9-j6wx)
- [https://osv.dev/vulnerability/GHSA-qw6h-vgh9-j6wx](https://osv.dev/vulnerability/GHSA-qw6h-vgh9-j6wx)
- [https://nvd.nist.gov/vuln/detail/CVE-2024-43796](https://nvd.nist.gov/vuln/detail/CVE-2024-43796)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
