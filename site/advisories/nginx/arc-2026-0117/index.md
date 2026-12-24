# nginx ARC-2026-0117 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/nginx/arc-2026-0117/
- **Summary**: NGINX could skip client-certificate verification when reusing TLS 1.3 sessions, affecting mTLS-protected sites. Upgrade to 1.26.3/1.27.4, or temporarily disable TLS 1.3…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

NGINX could skip client-certificate verification when reusing TLS 1.3 sessions, affecting mTLS-protected sites. Upgrade to 1.26.3/1.27.4, or temporarily disable TLS 1.3 session reuse.

NGINX could skip client-certificate verification when reusing TLS 1.3 sessions, affecting mTLS-protected sites. Upgrade to 1.26.3/1.27.4, or temporarily disable TLS 1.3 session reuse.

→ 1.26.3 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `1.26.x stable` | `>=1.26.0 <1.26.3` | `1.26.3` | low |
| `1.27.x mainline` | `>=1.27.0 <1.27.4` | `1.27.4` | low |
| `<=1.25.x` | `>=1.11.4 <1.26.3` | `1.26.3` | medium (EOL) |

## Vulnerability signals

- CVE-2025-23419
- EPSS 2.79%

## Official primary sources

- [https://nginx.org/en/security_advisories.html](https://nginx.org/en/security_advisories.html)
- [https://nvd.nist.gov/vuln/detail/CVE-2025-23419](https://nvd.nist.gov/vuln/detail/CVE-2025-23419)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
