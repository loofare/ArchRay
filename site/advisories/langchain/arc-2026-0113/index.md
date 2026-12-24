# langchain-core ARC-2026-0113 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/langchain/arc-2026-0113/
- **Summary**: LangChain prompt templates could be exploited through crafted input to evaluate unexpected expressions and leak secrets. Upgrade langchain-core to 0.3.80/1.0.7 and never…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

LangChain prompt templates could be exploited through crafted input to evaluate unexpected expressions and leak secrets. Upgrade langchain-core to 0.3.80/1.0.7 and never treat user input as a template.

LangChain prompt templates could be exploited through crafted input to evaluate unexpected expressions and leak secrets. Upgrade langchain-core to 0.3.80/1.0.7 and never treat user input as a template.

→ 0.3.80 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `0.3.x` | `>=0.3.0 <0.3.80` | `0.3.80` | low |
| `1.0.x` | `>=1.0.0 <1.0.7` | `1.0.7` | low |

## Vulnerability signals

- CVE-2025-65106
- GHSA-6qv9-48xg-fc7f
- EPSS 0.53%

## Official primary sources

- [https://github.com/langchain-ai/langchain/security/advisories/GHSA-6qv9-48xg-fc7f](https://github.com/langchain-ai/langchain/security/advisories/GHSA-6qv9-48xg-fc7f)
- [https://osv.dev/vulnerability/GHSA-6qv9-48xg-fc7f](https://osv.dev/vulnerability/GHSA-6qv9-48xg-fc7f)
- [https://nvd.nist.gov/vuln/detail/CVE-2025-65106](https://nvd.nist.gov/vuln/detail/CVE-2025-65106)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
