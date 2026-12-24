# mongodb ARC-2026-0120 security upgrade advisory

- **Canonical URL**: https://archray.dev/advisories/mongodb/arc-2026-0120/
- **Summary**: The MongoDB Node driver trusts malicious DNS SRV targets for mongodb+srv://, redirecting database traffic to an attacker host; TLS follows the redirected host and does n…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

The MongoDB Node driver trusts malicious DNS SRV targets for mongodb+srv://, redirecting database traffic to an attacker host; TLS follows the redirected host and does not block it. Upgrade to 7.8.0, or temporarily use an explicit mongodb:// host list.

The MongoDB Node driver trusts malicious DNS SRV targets for mongodb+srv://, redirecting database traffic to an attacker host; TLS follows the redirected host and does not block it. Upgrade to 7.8.0, or temporarily use an explicit mongodb:// host list.

→ 7.8.0 is the minimum safe version on the first branch; confirm your installed branch below.

## Minimum safe versions by branch

The table comes from the verified ArchRay advisory card. Confirm against the installed version and official release notes.

| Branch | Affected range | Minimum safe version | Breaking risk |
| --- | --- | --- | --- |
| `7.x` | `>=3.3.3 <7.8.0` | `7.8.0` | medium |

## Vulnerability signals

- CVE-2026-126837
- GHSA-qmhq-mh7j-xr7c
- EPSS 0.24%

## Official primary sources

- [https://github.com/advisories/GHSA-qmhq-mh7j-xr7c](https://github.com/advisories/GHSA-qmhq-mh7j-xr7c)
- [https://github.com/mongodb/node-mongodb-native/security/advisories/GHSA-qmhq-mh7j-xr7c](https://github.com/mongodb/node-mongodb-native/security/advisories/GHSA-qmhq-mh7j-xr7c)

## 1-line local CLI scan → Pro/Team PR security gate

Zero LLM API key, zero source upload: check this CVE plus 18 AI/MCP/RLS/Blast-Radius rules locally or in CI, then unlock fresh threat intel and PR blocking with Pro ($19/mo) or Team ($39/mo).

```sh
npx -y @archray/cli check --fail-on p0
```
