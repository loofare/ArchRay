# python-multipart ARC-2026-0111 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/fastapi/arc-2026-0111/
- **Summary**: FastAPI 处理表单上传时依赖的 python-multipart 存在正则拒绝服务，特制 Content-Type 头可让服务卡死。升级 python-multipart 到 0.0.7 与 FastAPI 到 0.109.1 以上即可修复。 紧急度 P1_IMPORTANT；查看分支最小安全版本、CVE/GHSA 信号与官方来源…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

FastAPI 处理表单上传时依赖的 python-multipart 存在正则拒绝服务，特制 Content-Type 头可让服务卡死。升级 python-multipart 到 0.0.7 与 FastAPI 到 0.109.1 以上即可修复。

FastAPI 处理表单上传时依赖的 python-multipart 存在正则拒绝服务，特制 Content-Type 头可让服务卡死。升级 python-multipart 到 0.0.7 与 FastAPI 到 0.109.1 以上即可修复。

→ 0.0.7 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `0.0.x` | `>=0.0.0 <0.0.7` | `0.0.7` | low |

## 漏洞信号

- CVE-2024-24762
- GHSA-2jv5-9r88-3w3p
- EPSS 1.52%

## 官方一手来源

- [https://github.com/advisories/GHSA-2jv5-9r88-3w3p](https://github.com/advisories/GHSA-2jv5-9r88-3w3p)
- [https://osv.dev/vulnerability/GHSA-2jv5-9r88-3w3p](https://osv.dev/vulnerability/GHSA-2jv5-9r88-3w3p)
- [https://nvd.nist.gov/vuln/detail/CVE-2024-24762](https://nvd.nist.gov/vuln/detail/CVE-2024-24762)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
