# drizzle-orm ARC-2026-0107 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/drizzle/arc-2026-0107/
- **Summary**: Drizzle ORM 在拼接动态表名或列名时可能被注入 SQL。虽然利用前提是应用把用户输入当作标识符，但后果严重。升级到 0.45.2，并改用白名单映射动态标识符。 紧急度 P1_IMPORTANT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0107)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Drizzle ORM 在拼接动态表名或列名时可能被注入 SQL。虽然利用前提是应用把用户输入当作标识符，但后果严重。升级到 0.45.2，并改用白名单映射动态标识符。

Drizzle ORM 在拼接动态表名或列名时可能被注入 SQL。虽然利用前提是应用把用户输入当作标识符，但后果严重。升级到 0.45.2，并改用白名单映射动态标识符。

→ 0.45.2 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `0.x` | `>=0.0.0 <0.45.2` | `0.45.2` | medium |
| `1.0.0-beta` | `>=1.0.0-beta.2 <1.0.0-beta.20` | `1.0.0-beta.20` | high |

## 漏洞信号

- CVE-2026-39356
- GHSA-gpj5-g38j-94v9
- EPSS 0.44%

## 官方一手来源

- [https://github.com/drizzle-team/drizzle-orm/security/advisories/GHSA-gpj5-g38j-94v9](https://github.com/drizzle-team/drizzle-orm/security/advisories/GHSA-gpj5-g38j-94v9)
- [https://osv.dev/vulnerability/GHSA-gpj5-g38j-94v9](https://osv.dev/vulnerability/GHSA-gpj5-g38j-94v9)
- [https://nvd.nist.gov/vuln/detail/CVE-2026-39356](https://nvd.nist.gov/vuln/detail/CVE-2026-39356)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
