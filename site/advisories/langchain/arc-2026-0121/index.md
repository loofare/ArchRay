# langchain-core ARC-2026-0121 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/langchain/arc-2026-0121/
- **Summary**: LangChain Core dumps/dumpd does not escape an internal lc key in user-controlled dictionaries, allowing arbitrary object injection through load/loads and environment sec…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

LangChain Core dumps/dumpd does not escape an internal lc key in user-controlled dictionaries, allowing arbitrary object injection through load/loads and environment secret extraction. Upgrade to 0.3.81 or 1.2.5 and keep untrusted input out of the serialization boundary.

LangChain Core dumps/dumpd does not escape an internal lc key in user-controlled dictionaries, allowing arbitrary object injection through load/loads and environment secret extraction. Upgrade to 0.3.81 or 1.2.5 and keep untrusted input out of the serialization boundary.

→ 0.3.81 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `0.x` | `<0.3.81` | `0.3.81` | low |
| `1.x` | `>=1.0.0 <1.2.5` | `1.2.5` | low |

## Vulnerability signals

- CVE-2025-68664
- GHSA-c67j-w6g6-q2cm
- EPSS 44.13%

## Official primary sources

- [https://github.com/advisories/GHSA-c67j-w6g6-q2cm](https://github.com/advisories/GHSA-c67j-w6g6-q2cm)
- [https://github.com/langchain-ai/langchain/security/advisories/GHSA-c67j-w6g6-q2cm](https://github.com/langchain-ai/langchain/security/advisories/GHSA-c67j-w6g6-q2cm)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
