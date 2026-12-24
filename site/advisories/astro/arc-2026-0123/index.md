# astro ARC-2026-0123 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/astro/arc-2026-0123/
- **Summary**: Astro's default Sharp image service can trigger remote code execution through libheif when optimizing a malicious AVIF image (CVSS 9.8). Upgrade to 7.2.8 and ensure shar…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Astro's default Sharp image service can trigger remote code execution through libheif when optimizing a malicious AVIF image (CVSS 9.8). Upgrade to 7.2.8 and ensure sharp >=0.35.4 or disable remote optimization for untrusted images.

Astro's default Sharp image service can trigger remote code execution through libheif when optimizing a malicious AVIF image (CVSS 9.8). Upgrade to 7.2.8 and ensure sharp >=0.35.4 or disable remote optimization for untrusted images.

→ 7.2.8 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `7.x` | `<7.2.8` | `7.2.8` | low |

## Vulnerability signals

- GHSA-26w7-cxv4-gfx2

## Official primary sources

- [https://github.com/advisories/GHSA-26w7-cxv4-gfx2](https://github.com/advisories/GHSA-26w7-cxv4-gfx2)
- [https://github.com/withastro/astro/security/advisories/GHSA-26w7-cxv4-gfx2](https://github.com/withastro/astro/security/advisories/GHSA-26w7-cxv4-gfx2)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
