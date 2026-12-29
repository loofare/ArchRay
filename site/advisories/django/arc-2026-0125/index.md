# django ARC-2026-0125 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/django/arc-2026-0125/
- **Summary**: Django's range and in lookups are vulnerable to SQL injection in queries involving aliases or key transforms containing percent signs (requiring more than two RHS values…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Django's range and in lookups are vulnerable to SQL injection in queries involving aliases or key transforms containing percent signs (requiring more than two RHS values for __range, or a bilateral transform for __in). Affected branches are 5.2 (<5.2.20), 6.0 (<6.0.11), and 6.1 (<6.1.4); older unsupported series (5.1.x, 5.0.x, 4.2.x) were not evaluated and may also be affected. Upgrade to 5.2.20 / 6.0.11 / 6.1.4 and note that range lookups now strictly require exactly two boundary values.

Django's range and in lookups are vulnerable to SQL injection in queries involving aliases or key transforms containing percent signs (requiring more than two RHS values for __range, or a bilateral transform for __in). Affected branches are 5.2 (<5.2.20), 6.0 (<6.0.11), and 6.1 (<6.1.4); older unsupported series (5.1.x, 5.0.x, 4.2.x) were not evaluated and may also be affected. Upgrade to 5.2.20 / 6.0.11 / 6.1.4 and note that range lookups now strictly require exactly two boundary values.

→ 5.2.20 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `5.2.x` | `>=5.2 <5.2.20` | `5.2.20` | low |
| `6.0.x` | `>=6.0 <6.0.11` | `6.0.11` | low |
| `6.1.x` | `>=6.1 <6.1.4` | `6.1.4` | low |

## Vulnerability signals

- CVE-2026-132092
- GHSA-c7wh-8726-4mmj
- EPSS 1.94%

## Official primary sources

- [https://www.djangoproject.com/weblog/2026/dec/02/security-releases/](https://www.djangoproject.com/weblog/2026/dec/02/security-releases/)
- [https://github.com/advisories/GHSA-c7wh-8726-4mmj](https://github.com/advisories/GHSA-c7wh-8726-4mmj)
- [https://osv.dev/vulnerability/GHSA-c7wh-8726-4mmj](https://osv.dev/vulnerability/GHSA-c7wh-8726-4mmj)
- [https://nvd.nist.gov/vuln/detail/CVE-2026-132092](https://nvd.nist.gov/vuln/detail/CVE-2026-132092)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
