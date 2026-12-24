# torch ARC-2026-0114 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/pytorch/arc-2026-0114/
- **Summary**: Malicious PyTorch checkpoints could escape the weights_only unpickler and execute code. Because models are often downloaded or user-supplied, upgrade to 2.10.0 and load…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Malicious PyTorch checkpoints could escape the weights_only unpickler and execute code. Because models are often downloaded or user-supplied, upgrade to 2.10.0 and load only trusted or safetensors-format weights.

Malicious PyTorch checkpoints could escape the weights_only unpickler and execute code. Because models are often downloaded or user-supplied, upgrade to 2.10.0 and load only trusted or safetensors-format weights.

→ 2.10.0 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `2.x` | `>=2.0.0 <2.10.0` | `2.10.0` | medium |

## Vulnerability signals

- CVE-2026-24747
- GHSA-63cw-57p8-fm3p
- EPSS 0.80%

## Official primary sources

- [https://github.com/pytorch/pytorch/security/advisories/GHSA-63cw-57p8-fm3p](https://github.com/pytorch/pytorch/security/advisories/GHSA-63cw-57p8-fm3p)
- [https://osv.dev/vulnerability/GHSA-63cw-57p8-fm3p](https://osv.dev/vulnerability/GHSA-63cw-57p8-fm3p)
- [https://nvd.nist.gov/vuln/detail/CVE-2026-24747](https://nvd.nist.gov/vuln/detail/CVE-2026-24747)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
