# postgresql ARC-2026-0118 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/postgresql/arc-2026-0118/
- **Summary**: PostgreSQL client escaping functions could be exploited for SQL injection via invalid multibyte encodings. Upgrade to 17.3/16.7/15.11/14.16/13.19 and use parameterized q…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

PostgreSQL client escaping functions could be exploited for SQL injection via invalid multibyte encodings. Upgrade to 17.3/16.7/15.11/14.16/13.19 and use parameterized queries.

PostgreSQL client escaping functions could be exploited for SQL injection via invalid multibyte encodings. Upgrade to 17.3/16.7/15.11/14.16/13.19 and use parameterized queries.

→ 17.3 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `17.x` | `>=17.0 <17.3` | `17.3` | low |
| `16.x` | `>=16.0 <16.7` | `16.7` | low |
| `15.x` | `>=15.0 <15.11` | `15.11` | low |
| `14.x` | `>=14.0 <14.16` | `14.16` | low |
| `13.x` | `>=13.0 <13.19` | `13.19` | medium (EOL) |

## Vulnerability signals

- CVE-2025-1094
- EPSS 85.36%

## Official primary sources

- [https://www.postgresql.org/support/security/CVE-2025-1094/](https://www.postgresql.org/support/security/CVE-2025-1094/)
- [https://nvd.nist.gov/vuln/detail/CVE-2025-1094](https://nvd.nist.gov/vuln/detail/CVE-2025-1094)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
