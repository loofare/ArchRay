# mongodb ARC-2026-0120 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/mongodb/arc-2026-0120/
- **Summary**: MongoDB Node 驱动使用 mongodb+srv:// 时，恶意 DNS SRV 记录可把数据库流量重定向到攻击者主机；驱动按重定向后主机校验证书，TLS 不能阻断。升级到 7.8.0，或临时改用显式 mongodb:// 主机列表。 紧急度 P0_URGENT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (AR…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

MongoDB Node 驱动使用 mongodb+srv:// 时，恶意 DNS SRV 记录可把数据库流量重定向到攻击者主机；驱动按重定向后主机校验证书，TLS 不能阻断。升级到 7.8.0，或临时改用显式 mongodb:// 主机列表。

MongoDB Node 驱动使用 mongodb+srv:// 时，恶意 DNS SRV 记录可把数据库流量重定向到攻击者主机；驱动按重定向后主机校验证书，TLS 不能阻断。升级到 7.8.0，或临时改用显式 mongodb:// 主机列表。

→ 7.8.0 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `7.x` | `>=3.3.3 <7.8.0` | `7.8.0` | medium |

## 漏洞信号

- CVE-2026-126837
- GHSA-qmhq-mh7j-xr7c
- EPSS 0.24%

## 官方一手来源

- [https://github.com/advisories/GHSA-qmhq-mh7j-xr7c](https://github.com/advisories/GHSA-qmhq-mh7j-xr7c)
- [https://github.com/mongodb/node-mongodb-native/security/advisories/GHSA-qmhq-mh7j-xr7c](https://github.com/mongodb/node-mongodb-native/security/advisories/GHSA-qmhq-mh7j-xr7c)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
