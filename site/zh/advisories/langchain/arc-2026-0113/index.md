# langchain-core ARC-2026-0113 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/langchain/arc-2026-0113/
- **Summary**: LangChain 的提示词模板可被恶意输入触发模板注入，进而读取密钥或执行非预期逻辑。升级 langchain-core 到 0.3.80/1.0.7，并避免把用户输入直接当模板。 紧急度 P1_IMPORTANT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0113)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

LangChain 的提示词模板可被恶意输入触发模板注入，进而读取密钥或执行非预期逻辑。升级 langchain-core 到 0.3.80/1.0.7，并避免把用户输入直接当模板。

LangChain 的提示词模板可被恶意输入触发模板注入，进而读取密钥或执行非预期逻辑。升级 langchain-core 到 0.3.80/1.0.7，并避免把用户输入直接当模板。

→ 0.3.80 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `0.3.x` | `>=0.3.0 <0.3.80` | `0.3.80` | low |
| `1.0.x` | `>=1.0.0 <1.0.7` | `1.0.7` | low |

## 漏洞信号

- CVE-2025-65106
- GHSA-6qv9-48xg-fc7f
- EPSS 0.53%

## 官方一手来源

- [https://github.com/langchain-ai/langchain/security/advisories/GHSA-6qv9-48xg-fc7f](https://github.com/langchain-ai/langchain/security/advisories/GHSA-6qv9-48xg-fc7f)
- [https://osv.dev/vulnerability/GHSA-6qv9-48xg-fc7f](https://osv.dev/vulnerability/GHSA-6qv9-48xg-fc7f)
- [https://nvd.nist.gov/vuln/detail/CVE-2025-65106](https://nvd.nist.gov/vuln/detail/CVE-2025-65106)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
