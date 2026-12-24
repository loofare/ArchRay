# esbuild ARC-2026-0108 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/vite/arc-2026-0108/
- **Summary**: esbuild dev servers allowed any website to read local project files cross-origin, exposing developer machines. Upgrade to 0.25.0 and never bind dev servers to public int…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

esbuild dev servers allowed any website to read local project files cross-origin, exposing developer machines. Upgrade to 0.25.0 and never bind dev servers to public interfaces.

esbuild dev servers allowed any website to read local project files cross-origin, exposing developer machines. Upgrade to 0.25.0 and never bind dev servers to public interfaces.

→ 0.25.0 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `0.x` | `>=0.0.0 <0.25.0` | `0.25.0` | low |

## Vulnerability signals

- GHSA-67mh-4wv8-2f99

## Official primary sources

- [https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99](https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99)
- [https://osv.dev/vulnerability/GHSA-67mh-4wv8-2f99](https://osv.dev/vulnerability/GHSA-67mh-4wv8-2f99)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
