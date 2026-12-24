# next ARC-2026-0122 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/nextjs/arc-2026-0122/
- **Summary**: Next.js Image Optimization on glibc Linux can trigger an upstream image-library memory flaw when processing malicious SVG, leading to unauthenticated remote code executi…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Next.js Image Optimization on glibc Linux can trigger an upstream image-library memory flaw when processing malicious SVG, leading to unauthenticated remote code execution. Upgrade to 15.5.28 or 16.4.1 and ensure sharp >=0.35.5 or disable dangerouslyAllowSVG.

Next.js Image Optimization on glibc Linux can trigger an upstream image-library memory flaw when processing malicious SVG, leading to unauthenticated remote code execution. Upgrade to 15.5.28 or 16.4.1 and ensure sharp >=0.35.5 or disable dangerouslyAllowSVG.

→ 15.5.28 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `15.x` | `>=10.0.0 <=15.5.27` | `15.5.28` | low |
| `16.x` | `>=16.0.0 <=16.4.0` | `16.4.1` | low |

## Vulnerability signals

- GHSA-2464-fhr4-w9xw

## Official primary sources

- [https://github.com/advisories/GHSA-2464-fhr4-w9xw](https://github.com/advisories/GHSA-2464-fhr4-w9xw)
- [https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw](https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
