# drizzle-orm ARC-2026-0107 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/drizzle/arc-2026-0107/
- **Summary**: Drizzle ORM could be tricked into SQL injection when dynamic table or column names contain user input. Upgrade to 0.45.2 and replace dynamic identifiers with allowlisted…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Drizzle ORM could be tricked into SQL injection when dynamic table or column names contain user input. Upgrade to 0.45.2 and replace dynamic identifiers with allowlisted mappings.

Drizzle ORM could be tricked into SQL injection when dynamic table or column names contain user input. Upgrade to 0.45.2 and replace dynamic identifiers with allowlisted mappings.

→ 0.45.2 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `0.x` | `>=0.0.0 <0.45.2` | `0.45.2` | medium |
| `1.0.0-beta` | `>=1.0.0-beta.2 <1.0.0-beta.20` | `1.0.0-beta.20` | high |

## Vulnerability signals

- CVE-2026-39356
- GHSA-gpj5-g38j-94v9
- EPSS 0.44%

## Official primary sources

- [https://github.com/drizzle-team/drizzle-orm/security/advisories/GHSA-gpj5-g38j-94v9](https://github.com/drizzle-team/drizzle-orm/security/advisories/GHSA-gpj5-g38j-94v9)
- [https://osv.dev/vulnerability/GHSA-gpj5-g38j-94v9](https://osv.dev/vulnerability/GHSA-gpj5-g38j-94v9)
- [https://nvd.nist.gov/vuln/detail/CVE-2026-39356](https://nvd.nist.gov/vuln/detail/CVE-2026-39356)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
