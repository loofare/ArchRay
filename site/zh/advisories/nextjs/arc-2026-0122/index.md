# next ARC-2026-0122 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/nextjs/arc-2026-0122/
- **Summary**: Next.js Image Optimization 在 glibc Linux 上处理恶意 SVG 可触发上游图像库内存漏洞，导致未鉴权远程代码执行。升级到 15.5.28 或 16.4.1，并确保 sharp >=0.35.5 或关闭 dangerouslyAllowSVG。 紧急度 P0_URGENT；查看分支最小安全版本、CVE…
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Next.js Image Optimization 在 glibc Linux 上处理恶意 SVG 可触发上游图像库内存漏洞，导致未鉴权远程代码执行。升级到 15.5.28 或 16.4.1，并确保 sharp >=0.35.5 或关闭 dangerouslyAllowSVG。

Next.js Image Optimization 在 glibc Linux 上处理恶意 SVG 可触发上游图像库内存漏洞，导致未鉴权远程代码执行。升级到 15.5.28 或 16.4.1，并确保 sharp >=0.35.5 或关闭 dangerouslyAllowSVG。

→ 15.5.28 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `15.x` | `>=10.0.0 <=15.5.27` | `15.5.28` | low |
| `16.x` | `>=16.0.0 <=16.4.0` | `16.4.1` | low |

## 漏洞信号

- GHSA-2464-fhr4-w9xw

## 官方一手来源

- [https://github.com/advisories/GHSA-2464-fhr4-w9xw](https://github.com/advisories/GHSA-2464-fhr4-w9xw)
- [https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw](https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
