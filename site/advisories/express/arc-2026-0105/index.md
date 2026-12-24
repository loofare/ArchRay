# express ARC-2026-0105 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/express/arc-2026-0105/
- **Summary**: Crafted URLs could make Express redirect users to attacker-controlled sites, enabling phishing and OAuth code theft. Upgrade to 4.19.2 and restrict redirect targets to t…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Crafted URLs could make Express redirect users to attacker-controlled sites, enabling phishing and OAuth code theft. Upgrade to 4.19.2 and restrict redirect targets to trusted origins.

Crafted URLs could make Express redirect users to attacker-controlled sites, enabling phishing and OAuth code theft. Upgrade to 4.19.2 and restrict redirect targets to trusted origins.

→ 4.19.2 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `4.x` | `>=4.0.0 <4.19.2` | `4.19.2` | low |
| `5.0.0-beta` | `>=5.0.0-alpha.1 <5.0.0-beta.3` | `5.0.0-beta.3` | high |

## Vulnerability signals

- CVE-2024-29041
- GHSA-rv95-896h-c2vc
- EPSS 0.79%

## Official primary sources

- [https://github.com/expressjs/express/security/advisories/GHSA-rv95-896h-c2vc](https://github.com/expressjs/express/security/advisories/GHSA-rv95-896h-c2vc)
- [https://osv.dev/vulnerability/GHSA-rv95-896h-c2vc](https://osv.dev/vulnerability/GHSA-rv95-896h-c2vc)
- [https://nvd.nist.gov/vuln/detail/CVE-2024-29041](https://nvd.nist.gov/vuln/detail/CVE-2024-29041)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
