# express ARC-2026-0104 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/express/arc-2026-0104/
- **Summary**: Express 的重定向响应没有正确编码用户输入，攻击者可构造链接在受害者浏览器执行脚本。升级到 4.20.0 即可修复，同时对重定向目标做白名单校验。 紧急度 P1_IMPORTANT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0104)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Express 的重定向响应没有正确编码用户输入，攻击者可构造链接在受害者浏览器执行脚本。升级到 4.20.0 即可修复，同时对重定向目标做白名单校验。

Express 的重定向响应没有正确编码用户输入，攻击者可构造链接在受害者浏览器执行脚本。升级到 4.20.0 即可修复，同时对重定向目标做白名单校验。

→ 4.20.0 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `4.x` | `>=4.0.0 <4.20.0` | `4.20.0` | low |
| `5.x` | `>=5.0.0-alpha.1 <5.0.0` | `5.0.0` | high |

## 漏洞信号

- CVE-2024-43796
- GHSA-qw6h-vgh9-j6wx
- EPSS 0.49%

## 官方一手来源

- [https://github.com/expressjs/express/security/advisories/GHSA-qw6h-vgh9-j6wx](https://github.com/expressjs/express/security/advisories/GHSA-qw6h-vgh9-j6wx)
- [https://osv.dev/vulnerability/GHSA-qw6h-vgh9-j6wx](https://osv.dev/vulnerability/GHSA-qw6h-vgh9-j6wx)
- [https://nvd.nist.gov/vuln/detail/CVE-2024-43796](https://nvd.nist.gov/vuln/detail/CVE-2024-43796)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
