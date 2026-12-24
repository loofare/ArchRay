# django ARC-2026-0112 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/django/arc-2026-0112/
- **Summary**: Django 的 GeoDjango 组件在特定空间查询中可被利用写入文件或发起服务端请求，需已认证用户且启用 GIS。升级到 5.2.17/6.0.8，4.2 用户应尽快迁移。 紧急度 P1_IMPORTANT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0112)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Django 的 GeoDjango 组件在特定空间查询中可被利用写入文件或发起服务端请求，需已认证用户且启用 GIS。升级到 5.2.17/6.0.8，4.2 用户应尽快迁移。

Django 的 GeoDjango 组件在特定空间查询中可被利用写入文件或发起服务端请求，需已认证用户且启用 GIS。升级到 5.2.17/6.0.8，4.2 用户应尽快迁移。

→ 5.2.17 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `5.2.x` | `>=5.2.0 <5.2.17` | `5.2.17` | low |
| `6.0.x` | `>=6.0a1 <6.0.8` | `6.0.8` | low |
| `4.2.x` | `>=4.2.0 <5.2.17` | `5.2.17` | high（EOL） |

## 漏洞信号

- CVE-2026-15307
- GHSA-wvqv-fj8w-qmhm
- EPSS 1.13%

## 官方一手来源

- [https://github.com/advisories/GHSA-wvqv-fj8w-qmhm](https://github.com/advisories/GHSA-wvqv-fj8w-qmhm)
- [https://osv.dev/vulnerability/GHSA-wvqv-fj8w-qmhm](https://osv.dev/vulnerability/GHSA-wvqv-fj8w-qmhm)
- [https://nvd.nist.gov/vuln/detail/CVE-2026-15307](https://nvd.nist.gov/vuln/detail/CVE-2026-15307)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
