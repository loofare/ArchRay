# body-parser ARC-2026-0109 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/express/arc-2026-0109/
- **Summary**: body-parser could be exhausted by malicious URL-encoded form payloads, affecting Express apps by default. Upgrade to 1.20.3 and cap request sizes at the edge. Urgency P1…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

body-parser could be exhausted by malicious URL-encoded form payloads, affecting Express apps by default. Upgrade to 1.20.3 and cap request sizes at the edge.

body-parser could be exhausted by malicious URL-encoded form payloads, affecting Express apps by default. Upgrade to 1.20.3 and cap request sizes at the edge.

→ 1.20.3 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `1.x` | `>=1.0.0 <1.20.3` | `1.20.3` | low |

## Vulnerability signals

- CVE-2024-45590
- GHSA-qwcr-r2fm-qrc7
- EPSS 0.96%

## Official primary sources

- [https://github.com/expressjs/body-parser/security/advisories/GHSA-qwcr-r2fm-qrc7](https://github.com/expressjs/body-parser/security/advisories/GHSA-qwcr-r2fm-qrc7)
- [https://osv.dev/vulnerability/GHSA-qwcr-r2fm-qrc7](https://osv.dev/vulnerability/GHSA-qwcr-r2fm-qrc7)
- [https://nvd.nist.gov/vuln/detail/CVE-2024-45590](https://nvd.nist.gov/vuln/detail/CVE-2024-45590)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
