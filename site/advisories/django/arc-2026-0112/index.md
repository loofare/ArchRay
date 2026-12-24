# django ARC-2026-0112 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/django/arc-2026-0112/
- **Summary**: Django GeoDjango could write files and make server-side requests through crafted spatial queries, requiring an authenticated user and GIS features. Upgrade to 5.2.17/6.0…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Django GeoDjango could write files and make server-side requests through crafted spatial queries, requiring an authenticated user and GIS features. Upgrade to 5.2.17/6.0.8; 4.2 is end-of-life.

Django GeoDjango could write files and make server-side requests through crafted spatial queries, requiring an authenticated user and GIS features. Upgrade to 5.2.17/6.0.8; 4.2 is end-of-life.

→ 5.2.17 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `5.2.x` | `>=5.2.0 <5.2.17` | `5.2.17` | low |
| `6.0.x` | `>=6.0a1 <6.0.8` | `6.0.8` | low |
| `4.2.x` | `>=4.2.0 <5.2.17` | `5.2.17` | high (EOL) |

## Vulnerability signals

- CVE-2026-15307
- GHSA-wvqv-fj8w-qmhm
- EPSS 1.13%

## Official primary sources

- [https://github.com/advisories/GHSA-wvqv-fj8w-qmhm](https://github.com/advisories/GHSA-wvqv-fj8w-qmhm)
- [https://osv.dev/vulnerability/GHSA-wvqv-fj8w-qmhm](https://osv.dev/vulnerability/GHSA-wvqv-fj8w-qmhm)
- [https://nvd.nist.gov/vuln/detail/CVE-2026-15307](https://nvd.nist.gov/vuln/detail/CVE-2026-15307)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
