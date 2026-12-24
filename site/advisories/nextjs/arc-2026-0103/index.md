# next ARC-2026-0103 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/nextjs/arc-2026-0103/
- **Summary**: Malformed RSC requests can exhaust Next.js server resources, causing denial of service. Patch to the fixed release for your branch and enforce request-size and rate limi…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Malformed RSC requests can exhaust Next.js server resources, causing denial of service. Patch to the fixed release for your branch and enforce request-size and rate limits for RSC traffic at the edge.

Malformed RSC requests can exhaust Next.js server resources, causing denial of service. Patch to the fixed release for your branch and enforce request-size and rate limits for RSC traffic at the edge.

→ 15.5.10 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `15.5.x` | `>=15.5.1-canary.0 <15.5.10` | `15.5.10` | low |
| `15.6 canary` | `>=15.6.0-canary.0 <15.6.0-canary.61` | `15.6.0-canary.61` | medium |
| `16.0.x` | `>=16.0.0-beta.0 <16.0.11` | `16.0.11` | low |
| `16.1.x` | `>=16.1.0-canary.0 <16.1.5` | `16.1.5` | low |

## Vulnerability signals

- CVE-2026-23864
- GHSA-h25m-26qc-wcjf
- EPSS 2.58%

## Official primary sources

- [https://github.com/vercel/next.js/security/advisories/GHSA-h25m-26qc-wcjf](https://github.com/vercel/next.js/security/advisories/GHSA-h25m-26qc-wcjf)
- [https://osv.dev/vulnerability/GHSA-h25m-26qc-wcjf](https://osv.dev/vulnerability/GHSA-h25m-26qc-wcjf)
- [https://nvd.nist.gov/vuln/detail/CVE-2026-23864](https://nvd.nist.gov/vuln/detail/CVE-2026-23864)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
