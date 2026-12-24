# axios ARC-2026-0106 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/axios/arc-2026-0106/
- **Summary**: Axios mishandles authentication data in some configurations, letting a network-positioned attacker bypass auth or tamper with requests. Upgrade to 1.15.1, or 1.16.0 to a…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Axios mishandles authentication data in some configurations, letting a network-positioned attacker bypass auth or tamper with requests. Upgrade to 1.15.1, or 1.16.0 to also cover the related MitM flaw.

Axios mishandles authentication data in some configurations, letting a network-positioned attacker bypass auth or tamper with requests. Upgrade to 1.15.1, or 1.16.0 to also cover the related MitM flaw.

→ 1.15.1 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `1.x` | `>=1.0.0 <1.15.1` | `1.15.1` | low |
| `0.x` | `>=0.0.0 <0.31.1` | `0.31.1` | medium (EOL) |

## Vulnerability signals

- CVE-2026-42041
- GHSA-w9j2-pvgh-6h63
- EPSS 0.62%

## Official primary sources

- [https://github.com/axios/axios/security/advisories/GHSA-w9j2-pvgh-6h63](https://github.com/axios/axios/security/advisories/GHSA-w9j2-pvgh-6h63)
- [https://osv.dev/vulnerability/GHSA-w9j2-pvgh-6h63](https://osv.dev/vulnerability/GHSA-w9j2-pvgh-6h63)
- [https://nvd.nist.gov/vuln/detail/CVE-2026-42041](https://nvd.nist.gov/vuln/detail/CVE-2026-42041)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
