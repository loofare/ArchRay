# astro ARC-2026-0123 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/astro/arc-2026-0123/
- **Summary**: Astro 默认 Sharp 图像服务底层 libheif 优化恶意 AVIF 图片可触发远程代码执行，CVSS 9.8。升级到 7.2.8，并确保 sharp >=0.35.4 或关闭不可信远程图片优化。 紧急度 P0_URGENT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0123)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Astro 默认 Sharp 图像服务底层 libheif 优化恶意 AVIF 图片可触发远程代码执行，CVSS 9.8。升级到 7.2.8，并确保 sharp >=0.35.4 或关闭不可信远程图片优化。

Astro 默认 Sharp 图像服务底层 libheif 优化恶意 AVIF 图片可触发远程代码执行，CVSS 9.8。升级到 7.2.8，并确保 sharp >=0.35.4 或关闭不可信远程图片优化。

→ 7.2.8 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `7.x` | `<7.2.8` | `7.2.8` | low |

## 漏洞信号

- GHSA-26w7-cxv4-gfx2

## 官方一手来源

- [https://github.com/advisories/GHSA-26w7-cxv4-gfx2](https://github.com/advisories/GHSA-26w7-cxv4-gfx2)
- [https://github.com/withastro/astro/security/advisories/GHSA-26w7-cxv4-gfx2](https://github.com/withastro/astro/security/advisories/GHSA-26w7-cxv4-gfx2)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
