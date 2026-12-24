# express ARC-2026-0105 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/express/arc-2026-0105/
- **Summary**: Express 在解析特制 URL 时可能把用户重定向到外部站点，攻击者可借此进行钓鱼或窃取 OAuth 授权码。升级到 4.19.2，并限制重定向目标为可信域名。 紧急度 P1_IMPORTANT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0105)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Express 在解析特制 URL 时可能把用户重定向到外部站点，攻击者可借此进行钓鱼或窃取 OAuth 授权码。升级到 4.19.2，并限制重定向目标为可信域名。

Express 在解析特制 URL 时可能把用户重定向到外部站点，攻击者可借此进行钓鱼或窃取 OAuth 授权码。升级到 4.19.2，并限制重定向目标为可信域名。

→ 4.19.2 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `4.x` | `>=4.0.0 <4.19.2` | `4.19.2` | low |
| `5.0.0-beta` | `>=5.0.0-alpha.1 <5.0.0-beta.3` | `5.0.0-beta.3` | high |

## 漏洞信号

- CVE-2024-29041
- GHSA-rv95-896h-c2vc
- EPSS 0.79%

## 官方一手来源

- [https://github.com/expressjs/express/security/advisories/GHSA-rv95-896h-c2vc](https://github.com/expressjs/express/security/advisories/GHSA-rv95-896h-c2vc)
- [https://osv.dev/vulnerability/GHSA-rv95-896h-c2vc](https://osv.dev/vulnerability/GHSA-rv95-896h-c2vc)
- [https://nvd.nist.gov/vuln/detail/CVE-2024-29041](https://nvd.nist.gov/vuln/detail/CVE-2024-29041)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
