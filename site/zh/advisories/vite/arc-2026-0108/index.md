# esbuild ARC-2026-0108 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/vite/arc-2026-0108/
- **Summary**: esbuild 开发服务器允许任意网页跨域读取本地源码，风险主要落在开发者机器。升级到 0.25.0，并确保开发服务器不监听公网地址。 紧急度 P2_LOW；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0108)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

esbuild 开发服务器允许任意网页跨域读取本地源码，风险主要落在开发者机器。升级到 0.25.0，并确保开发服务器不监听公网地址。

esbuild 开发服务器允许任意网页跨域读取本地源码，风险主要落在开发者机器。升级到 0.25.0，并确保开发服务器不监听公网地址。

→ 0.25.0 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `0.x` | `>=0.0.0 <0.25.0` | `0.25.0` | low |

## 漏洞信号

- GHSA-67mh-4wv8-2f99

## 官方一手来源

- [https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99](https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99)
- [https://osv.dev/vulnerability/GHSA-67mh-4wv8-2f99](https://osv.dev/vulnerability/GHSA-67mh-4wv8-2f99)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
