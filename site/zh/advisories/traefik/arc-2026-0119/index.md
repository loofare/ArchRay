# traefik ARC-2026-0119 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/traefik/arc-2026-0119/
- **Summary**: Traefik 的路径规范化缺陷可让特制 URL 绕过路由上配置的鉴权或限流中间件。升级到 3.6.3/2.11.32，并在边缘层拒绝编码路径穿越。 紧急度 P1_IMPORTANT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0119)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Traefik 的路径规范化缺陷可让特制 URL 绕过路由上配置的鉴权或限流中间件。升级到 3.6.3/2.11.32，并在边缘层拒绝编码路径穿越。

Traefik 的路径规范化缺陷可让特制 URL 绕过路由上配置的鉴权或限流中间件。升级到 3.6.3/2.11.32，并在边缘层拒绝编码路径穿越。

→ 3.6.3 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `v3` | `>=3.0.0 <3.6.3` | `3.6.3` | low |
| `v2` | `>=2.0.0 <2.11.32` | `2.11.32` | low |
| `v1` | `<=1.7.34` | `2.11.32` | high（EOL） |

## 漏洞信号

- CVE-2025-66490
- GHSA-gm3x-23wp-hc2c
- EPSS 0.47%

## 官方一手来源

- [https://github.com/traefik/traefik/security/advisories/GHSA-gm3x-23wp-hc2c](https://github.com/traefik/traefik/security/advisories/GHSA-gm3x-23wp-hc2c)
- [https://osv.dev/vulnerability/GHSA-gm3x-23wp-hc2c](https://osv.dev/vulnerability/GHSA-gm3x-23wp-hc2c)
- [https://nvd.nist.gov/vuln/detail/CVE-2025-66490](https://nvd.nist.gov/vuln/detail/CVE-2025-66490)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
