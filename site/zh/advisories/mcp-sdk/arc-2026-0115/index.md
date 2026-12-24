# mcp ARC-2026-0115 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/mcp-sdk/arc-2026-0115/
- **Summary**: MCP Python SDK 的会话校验存在缺陷，攻击者可能劫持会话并调用本无权使用的工具。MCP 服务通常连接高权限系统，应尽快升级到 1.27.2 并强制会话绑定身份。 紧急度 P0_URGENT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0115)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

MCP Python SDK 的会话校验存在缺陷，攻击者可能劫持会话并调用本无权使用的工具。MCP 服务通常连接高权限系统，应尽快升级到 1.27.2 并强制会话绑定身份。

MCP Python SDK 的会话校验存在缺陷，攻击者可能劫持会话并调用本无权使用的工具。MCP 服务通常连接高权限系统，应尽快升级到 1.27.2 并强制会话绑定身份。

→ 1.27.2 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `1.x` | `>=1.0.0 <1.27.2` | `1.27.2` | low |

## 漏洞信号

- CVE-2026-52869
- GHSA-jpw9-pfvf-9f58
- EPSS 0.32%

## 官方一手来源

- [https://github.com/modelcontextprotocol/python-sdk/security/advisories/GHSA-jpw9-pfvf-9f58](https://github.com/modelcontextprotocol/python-sdk/security/advisories/GHSA-jpw9-pfvf-9f58)
- [https://osv.dev/vulnerability/GHSA-jpw9-pfvf-9f58](https://osv.dev/vulnerability/GHSA-jpw9-pfvf-9f58)
- [https://nvd.nist.gov/vuln/detail/CVE-2026-52869](https://nvd.nist.gov/vuln/detail/CVE-2026-52869)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
