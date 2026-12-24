# torch ARC-2026-0114 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/pytorch/arc-2026-0114/
- **Summary**: PyTorch 加载模型时即使开启 weights_only 也可能被恶意 checkpoint 突破并执行代码。模型文件常来自外部，风险极高；升级到 2.10.0，并只加载可信来源或 safetensors 格式。 紧急度 P0_URGENT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0114)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

PyTorch 加载模型时即使开启 weights_only 也可能被恶意 checkpoint 突破并执行代码。模型文件常来自外部，风险极高；升级到 2.10.0，并只加载可信来源或 safetensors 格式。

PyTorch 加载模型时即使开启 weights_only 也可能被恶意 checkpoint 突破并执行代码。模型文件常来自外部，风险极高；升级到 2.10.0，并只加载可信来源或 safetensors 格式。

→ 2.10.0 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `2.x` | `>=2.0.0 <2.10.0` | `2.10.0` | medium |

## 漏洞信号

- CVE-2026-24747
- GHSA-63cw-57p8-fm3p
- EPSS 0.80%

## 官方一手来源

- [https://github.com/pytorch/pytorch/security/advisories/GHSA-63cw-57p8-fm3p](https://github.com/pytorch/pytorch/security/advisories/GHSA-63cw-57p8-fm3p)
- [https://osv.dev/vulnerability/GHSA-63cw-57p8-fm3p](https://osv.dev/vulnerability/GHSA-63cw-57p8-fm3p)
- [https://nvd.nist.gov/vuln/detail/CVE-2026-24747](https://nvd.nist.gov/vuln/detail/CVE-2026-24747)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
