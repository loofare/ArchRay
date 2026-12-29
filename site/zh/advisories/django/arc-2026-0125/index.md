# django ARC-2026-0125 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/django/arc-2026-0125/
- **Summary**: Django 的 range 与 in 查找在查询涉及包含百分号（%）的别名或键转换（且 __range 误传超过两个值或 __in 配合 bilateral transform）时存在 SQL 注入漏洞。受影响版本为 5.2（<5.2.20）、6.0（<6.0.11）和 6.1（<6.1.4）；更早的不受支持系列（5.1.x、5.0.…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Django 的 range 与 in 查找在查询涉及包含百分号（%）的别名或键转换（且 __range 误传超过两个值或 __in 配合 bilateral transform）时存在 SQL 注入漏洞。受影响版本为 5.2（<5.2.20）、6.0（<6.0.11）和 6.1（<6.1.4）；更早的不受支持系列（5.1.x、5.0.x、4.2.x）未经评估，也可能受影响。请升级至对应分支的 5.2.20 / 6.0.11 / 6.1.4，并注意升级后 range 查询必须恰好传入两个边界值。

Django 的 range 与 in 查找在查询涉及包含百分号（%）的别名或键转换（且 __range 误传超过两个值或 __in 配合 bilateral transform）时存在 SQL 注入漏洞。受影响版本为 5.2（<5.2.20）、6.0（<6.0.11）和 6.1（<6.1.4）；更早的不受支持系列（5.1.x、5.0.x、4.2.x）未经评估，也可能受影响。请升级至对应分支的 5.2.20 / 6.0.11 / 6.1.4，并注意升级后 range 查询必须恰好传入两个边界值。

→ 5.2.20 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `5.2.x` | `>=5.2 <5.2.20` | `5.2.20` | low |
| `6.0.x` | `>=6.0 <6.0.11` | `6.0.11` | low |
| `6.1.x` | `>=6.1 <6.1.4` | `6.1.4` | low |

## 漏洞信号

- CVE-2026-132092
- GHSA-c7wh-8726-4mmj
- EPSS 1.94%

## 官方一手来源

- [https://www.djangoproject.com/weblog/2026/dec/02/security-releases/](https://www.djangoproject.com/weblog/2026/dec/02/security-releases/)
- [https://github.com/advisories/GHSA-c7wh-8726-4mmj](https://github.com/advisories/GHSA-c7wh-8726-4mmj)
- [https://osv.dev/vulnerability/GHSA-c7wh-8726-4mmj](https://osv.dev/vulnerability/GHSA-c7wh-8726-4mmj)
- [https://nvd.nist.gov/vuln/detail/CVE-2026-132092](https://nvd.nist.gov/vuln/detail/CVE-2026-132092)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
