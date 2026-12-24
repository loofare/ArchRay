# next ARC-2026-0102 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/nextjs/arc-2026-0102/
- **Summary**: Next.js 的 React Server Components 实现存在拒绝服务缺陷，特制请求可让服务端长时间占用资源。该问题不影响数据机密性，但可造成公网服务不可用，建议按分支升级到修复版本并限制 RSC 端点并发。 紧急度 P1_IMPORTANT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Next.js 的 React Server Components 实现存在拒绝服务缺陷，特制请求可让服务端长时间占用资源。该问题不影响数据机密性，但可造成公网服务不可用，建议按分支升级到修复版本并限制 RSC 端点并发。

Next.js 的 React Server Components 实现存在拒绝服务缺陷，特制请求可让服务端长时间占用资源。该问题不影响数据机密性，但可造成公网服务不可用，建议按分支升级到修复版本并限制 RSC 端点并发。

→ 15.5.9 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `15.5.x` | `>=15.5.8 <15.5.9` | `15.5.9` | low |
| `15.6 canary` | `>=15.6.0-canary.59 <15.6.0-canary.60` | `15.6.0-canary.60` | medium |
| `16.0.x` | `>=16.0.9 <16.0.10` | `16.0.10` | low |
| `14.2.x` | `>=14.2.0 <14.2.35` | `14.2.35` | medium（EOL） |

## 漏洞信号

- GHSA-5j59-xgg2-r9c4

## 官方一手来源

- [https://github.com/vercel/next.js/security/advisories/GHSA-5j59-xgg2-r9c4](https://github.com/vercel/next.js/security/advisories/GHSA-5j59-xgg2-r9c4)
- [https://osv.dev/vulnerability/GHSA-5j59-xgg2-r9c4](https://osv.dev/vulnerability/GHSA-5j59-xgg2-r9c4)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
