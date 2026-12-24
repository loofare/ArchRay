# python-multipart ARC-2026-0111 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/fastapi/arc-2026-0111/
- **Summary**: python-multipart, used by FastAPI for form uploads, had a ReDoS in Content-Type parsing that could stall the event loop. Upgrade python-multipart to 0.0.7 and FastAPI to…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

python-multipart, used by FastAPI for form uploads, had a ReDoS in Content-Type parsing that could stall the event loop. Upgrade python-multipart to 0.0.7 and FastAPI to 0.109.1 or later.

python-multipart, used by FastAPI for form uploads, had a ReDoS in Content-Type parsing that could stall the event loop. Upgrade python-multipart to 0.0.7 and FastAPI to 0.109.1 or later.

→ 0.0.7 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `0.0.x` | `>=0.0.0 <0.0.7` | `0.0.7` | low |

## Vulnerability signals

- CVE-2024-24762
- GHSA-2jv5-9r88-3w3p
- EPSS 1.52%

## Official primary sources

- [https://github.com/advisories/GHSA-2jv5-9r88-3w3p](https://github.com/advisories/GHSA-2jv5-9r88-3w3p)
- [https://osv.dev/vulnerability/GHSA-2jv5-9r88-3w3p](https://osv.dev/vulnerability/GHSA-2jv5-9r88-3w3p)
- [https://nvd.nist.gov/vuln/detail/CVE-2024-24762](https://nvd.nist.gov/vuln/detail/CVE-2024-24762)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
