# mcp ARC-2026-0115 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/mcp-sdk/arc-2026-0115/
- **Summary**: A session-validation flaw in the MCP Python SDK could let attackers hijack sessions and invoke tools they are not authorized to use. Upgrade to 1.27.2 and bind every ses…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

A session-validation flaw in the MCP Python SDK could let attackers hijack sessions and invoke tools they are not authorized to use. Upgrade to 1.27.2 and bind every session to an authenticated principal.

A session-validation flaw in the MCP Python SDK could let attackers hijack sessions and invoke tools they are not authorized to use. Upgrade to 1.27.2 and bind every session to an authenticated principal.

→ 1.27.2 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `1.x` | `>=1.0.0 <1.27.2` | `1.27.2` | low |

## Vulnerability signals

- CVE-2026-52869
- GHSA-jpw9-pfvf-9f58
- EPSS 0.32%

## Official primary sources

- [https://github.com/modelcontextprotocol/python-sdk/security/advisories/GHSA-jpw9-pfvf-9f58](https://github.com/modelcontextprotocol/python-sdk/security/advisories/GHSA-jpw9-pfvf-9f58)
- [https://osv.dev/vulnerability/GHSA-jpw9-pfvf-9f58](https://osv.dev/vulnerability/GHSA-jpw9-pfvf-9f58)
- [https://nvd.nist.gov/vuln/detail/CVE-2026-52869](https://nvd.nist.gov/vuln/detail/CVE-2026-52869)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
