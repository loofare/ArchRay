# body-parser ARC-2026-0109 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/express/arc-2026-0109/
- **Summary**: body-parser 解析 URL 编码表单时可能被恶意参数拖垮。Express 应用通常自动受影响，升级到 1.20.3 并在网关限制请求体大小。 紧急度 P1_IMPORTANT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0109)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

body-parser 解析 URL 编码表单时可能被恶意参数拖垮。Express 应用通常自动受影响，升级到 1.20.3 并在网关限制请求体大小。

body-parser 解析 URL 编码表单时可能被恶意参数拖垮。Express 应用通常自动受影响，升级到 1.20.3 并在网关限制请求体大小。

→ 1.20.3 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `1.x` | `>=1.0.0 <1.20.3` | `1.20.3` | low |

## 漏洞信号

- CVE-2024-45590
- GHSA-qwcr-r2fm-qrc7
- EPSS 0.96%

## 官方一手来源

- [https://github.com/expressjs/body-parser/security/advisories/GHSA-qwcr-r2fm-qrc7](https://github.com/expressjs/body-parser/security/advisories/GHSA-qwcr-r2fm-qrc7)
- [https://osv.dev/vulnerability/GHSA-qwcr-r2fm-qrc7](https://osv.dev/vulnerability/GHSA-qwcr-r2fm-qrc7)
- [https://nvd.nist.gov/vuln/detail/CVE-2024-45590](https://nvd.nist.gov/vuln/detail/CVE-2024-45590)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
