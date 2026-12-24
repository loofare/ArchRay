# redis ARC-2026-0116 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/redis/arc-2026-0116/
- **Summary**: Redis 的 Lua 引擎存在可导致远程代码执行的释放后使用漏洞，公开利用细节已出现。升级到 8.2.2/8.0.4/7.4.6/7.2.11/6.2.20，并禁用不必要的脚本权限。 紧急度 P0_URGENT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0116)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Redis 的 Lua 引擎存在可导致远程代码执行的释放后使用漏洞，公开利用细节已出现。升级到 8.2.2/8.0.4/7.4.6/7.2.11/6.2.20，并禁用不必要的脚本权限。

Redis 的 Lua 引擎存在可导致远程代码执行的释放后使用漏洞，公开利用细节已出现。升级到 8.2.2/8.0.4/7.4.6/7.2.11/6.2.20，并禁用不必要的脚本权限。

→ 8.2.2 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `8.2.x` | `>=8.2.0 <8.2.2` | `8.2.2` | low |
| `8.0.x` | `>=8.0.0 <8.0.4` | `8.0.4` | low |
| `7.4.x` | `>=7.4.0 <7.4.6` | `7.4.6` | low |
| `7.2.x` | `>=7.2.0 <7.2.11` | `7.2.11` | low |
| `6.2.x` | `>=6.2.0 <6.2.20` | `6.2.20` | medium（EOL） |

## 漏洞信号

- CVE-2025-49844
- EPSS 80.79%

## 官方一手来源

- [https://redis.io/blog/security-advisory-cve-2025-49844/](https://redis.io/blog/security-advisory-cve-2025-49844/)
- [https://github.com/redis/redis/releases/tag/8.2.2](https://github.com/redis/redis/releases/tag/8.2.2)
- [https://nvd.nist.gov/vuln/detail/CVE-2025-49844](https://nvd.nist.gov/vuln/detail/CVE-2025-49844)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
