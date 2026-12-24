# next ARC-2026-0102 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/nextjs/arc-2026-0102/
- **Summary**: A denial-of-service flaw in Next.js React Server Components handling lets crafted requests exhaust server resources. It does not expose data, but can take public sites d…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

A denial-of-service flaw in Next.js React Server Components handling lets crafted requests exhaust server resources. It does not expose data, but can take public sites down; upgrade to the fixed patch for your branch and cap RSC concurrency.

A denial-of-service flaw in Next.js React Server Components handling lets crafted requests exhaust server resources. It does not expose data, but can take public sites down; upgrade to the fixed patch for your branch and cap RSC concurrency.

→ 15.5.9 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `15.5.x` | `>=15.5.8 <15.5.9` | `15.5.9` | low |
| `15.6 canary` | `>=15.6.0-canary.59 <15.6.0-canary.60` | `15.6.0-canary.60` | medium |
| `16.0.x` | `>=16.0.9 <16.0.10` | `16.0.10` | low |
| `14.2.x` | `>=14.2.0 <14.2.35` | `14.2.35` | medium (EOL) |

## Vulnerability signals

- GHSA-5j59-xgg2-r9c4

## Official primary sources

- [https://github.com/vercel/next.js/security/advisories/GHSA-5j59-xgg2-r9c4](https://github.com/vercel/next.js/security/advisories/GHSA-5j59-xgg2-r9c4)
- [https://osv.dev/vulnerability/GHSA-5j59-xgg2-r9c4](https://osv.dev/vulnerability/GHSA-5j59-xgg2-r9c4)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
