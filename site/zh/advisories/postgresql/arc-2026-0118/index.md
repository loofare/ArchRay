# postgresql ARC-2026-0118 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/postgresql/arc-2026-0118/
- **Summary**: PostgreSQL 的客户端转义函数在非法编码输入下可能被注入 SQL，影响使用 psql/libpq 拼接查询的应用。升级到 17.3/16.7/15.11/14.16/13.19，并改用参数化查询。 紧急度 P1_IMPORTANT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0118)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

PostgreSQL 的客户端转义函数在非法编码输入下可能被注入 SQL，影响使用 psql/libpq 拼接查询的应用。升级到 17.3/16.7/15.11/14.16/13.19，并改用参数化查询。

PostgreSQL 的客户端转义函数在非法编码输入下可能被注入 SQL，影响使用 psql/libpq 拼接查询的应用。升级到 17.3/16.7/15.11/14.16/13.19，并改用参数化查询。

→ 17.3 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `17.x` | `>=17.0 <17.3` | `17.3` | low |
| `16.x` | `>=16.0 <16.7` | `16.7` | low |
| `15.x` | `>=15.0 <15.11` | `15.11` | low |
| `14.x` | `>=14.0 <14.16` | `14.16` | low |
| `13.x` | `>=13.0 <13.19` | `13.19` | medium（EOL） |

## 漏洞信号

- CVE-2025-1094
- EPSS 85.36%

## 官方一手来源

- [https://www.postgresql.org/support/security/CVE-2025-1094/](https://www.postgresql.org/support/security/CVE-2025-1094/)
- [https://nvd.nist.gov/vuln/detail/CVE-2025-1094](https://nvd.nist.gov/vuln/detail/CVE-2025-1094)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
