# next ARC-2026-0101 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/nextjs/arc-2026-0101/
- **Summary**: A Next.js middleware authorization bypass lets crafted requests skip login and permission checks by impersonating internal subrequests. Exploitation is simple and observ…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

A Next.js middleware authorization bypass lets crafted requests skip login and permission checks by impersonating internal subrequests. Exploitation is simple and observed in the wild; upgrade public deployments to the fixed release for your branch and strip the spoofed header at the edge.

A Next.js middleware authorization bypass lets crafted requests skip login and permission checks by impersonating internal subrequests. Exploitation is simple and observed in the wild; upgrade public deployments to the fixed release for your branch and strip the spoofed header at the edge.

→ 15.2.3 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `15.x` | `>=15.0.0 <15.2.3` | `15.2.3` | low |
| `14.x` | `>=14.0.0 <14.2.25` | `14.2.25` | low |
| `13.x` | `>=13.0.0 <13.5.9` | `13.5.9` | medium (EOL) |
| `12.x` | `>=12.0.0 <12.3.5` | `12.3.5` | medium (EOL) |

## Vulnerability signals

- CVE-2025-29927
- GHSA-f82v-jwr5-mffw
- EPSS 99.22%

## Official primary sources

- [https://github.com/vercel/next.js/security/advisories/GHSA-f82v-jwr5-mffw](https://github.com/vercel/next.js/security/advisories/GHSA-f82v-jwr5-mffw)
- [https://osv.dev/vulnerability/GHSA-f82v-jwr5-mffw](https://osv.dev/vulnerability/GHSA-f82v-jwr5-mffw)
- [https://nvd.nist.gov/vuln/detail/CVE-2025-29927](https://nvd.nist.gov/vuln/detail/CVE-2025-29927)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
