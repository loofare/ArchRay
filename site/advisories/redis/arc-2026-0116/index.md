# redis ARC-2026-0116 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/redis/arc-2026-0116/
- **Summary**: A use-after-free in Redis Lua scripting can lead to remote code execution, with public exploit details available. Upgrade to 8.2.2/8.0.4/7.4.6/7.2.11/6.2.20 and restrict…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

A use-after-free in Redis Lua scripting can lead to remote code execution, with public exploit details available. Upgrade to 8.2.2/8.0.4/7.4.6/7.2.11/6.2.20 and restrict scripting privileges.

A use-after-free in Redis Lua scripting can lead to remote code execution, with public exploit details available. Upgrade to 8.2.2/8.0.4/7.4.6/7.2.11/6.2.20 and restrict scripting privileges.

→ 8.2.2 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `8.2.x` | `>=8.2.0 <8.2.2` | `8.2.2` | low |
| `8.0.x` | `>=8.0.0 <8.0.4` | `8.0.4` | low |
| `7.4.x` | `>=7.4.0 <7.4.6` | `7.4.6` | low |
| `7.2.x` | `>=7.2.0 <7.2.11` | `7.2.11` | low |
| `6.2.x` | `>=6.2.0 <6.2.20` | `6.2.20` | medium (EOL) |

## Vulnerability signals

- CVE-2025-49844
- EPSS 80.79%

## Official primary sources

- [https://redis.io/blog/security-advisory-cve-2025-49844/](https://redis.io/blog/security-advisory-cve-2025-49844/)
- [https://github.com/redis/redis/releases/tag/8.2.2](https://github.com/redis/redis/releases/tag/8.2.2)
- [https://nvd.nist.gov/vuln/detail/CVE-2025-49844](https://nvd.nist.gov/vuln/detail/CVE-2025-49844)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
