# langchain-core ARC-2026-0121 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/langchain/arc-2026-0121/
- **Summary**: LangChain Core 的 dumps/dumpd 未转义用户可控字典中的内部 lc 键，经 load/loads 可注入任意对象并提取环境变量密钥。升级到 0.3.81 或 1.2.5，并禁止不可信输入直接进入序列化边界。 紧急度 P0_URGENT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

LangChain Core 的 dumps/dumpd 未转义用户可控字典中的内部 lc 键，经 load/loads 可注入任意对象并提取环境变量密钥。升级到 0.3.81 或 1.2.5，并禁止不可信输入直接进入序列化边界。

LangChain Core 的 dumps/dumpd 未转义用户可控字典中的内部 lc 键，经 load/loads 可注入任意对象并提取环境变量密钥。升级到 0.3.81 或 1.2.5，并禁止不可信输入直接进入序列化边界。

→ 0.3.81 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `0.x` | `<0.3.81` | `0.3.81` | low |
| `1.x` | `>=1.0.0 <1.2.5` | `1.2.5` | low |

## 漏洞信号

- CVE-2025-68664
- GHSA-c67j-w6g6-q2cm
- EPSS 44.13%

## 官方一手来源

- [https://github.com/advisories/GHSA-c67j-w6g6-q2cm](https://github.com/advisories/GHSA-c67j-w6g6-q2cm)
- [https://github.com/langchain-ai/langchain/security/advisories/GHSA-c67j-w6g6-q2cm](https://github.com/langchain-ai/langchain/security/advisories/GHSA-c67j-w6g6-q2cm)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
