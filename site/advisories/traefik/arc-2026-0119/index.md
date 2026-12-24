# traefik ARC-2026-0119 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/traefik/arc-2026-0119/
- **Summary**: Traefik path-normalization flaws let crafted URLs bypass middleware such as auth or rate limiting. Upgrade to 3.6.3/2.11.32 and reject encoded path traversal at the edge…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Traefik path-normalization flaws let crafted URLs bypass middleware such as auth or rate limiting. Upgrade to 3.6.3/2.11.32 and reject encoded path traversal at the edge.

Traefik path-normalization flaws let crafted URLs bypass middleware such as auth or rate limiting. Upgrade to 3.6.3/2.11.32 and reject encoded path traversal at the edge.

→ 3.6.3 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `v3` | `>=3.0.0 <3.6.3` | `3.6.3` | low |
| `v2` | `>=2.0.0 <2.11.32` | `2.11.32` | low |
| `v1` | `<=1.7.34` | `2.11.32` | high (EOL) |

## Vulnerability signals

- CVE-2025-66490
- GHSA-gm3x-23wp-hc2c
- EPSS 0.47%

## Official primary sources

- [https://github.com/traefik/traefik/security/advisories/GHSA-gm3x-23wp-hc2c](https://github.com/traefik/traefik/security/advisories/GHSA-gm3x-23wp-hc2c)
- [https://osv.dev/vulnerability/GHSA-gm3x-23wp-hc2c](https://osv.dev/vulnerability/GHSA-gm3x-23wp-hc2c)
- [https://nvd.nist.gov/vuln/detail/CVE-2025-66490](https://nvd.nist.gov/vuln/detail/CVE-2025-66490)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
