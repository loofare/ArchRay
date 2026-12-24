# nginx ARC-2026-0117 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/nginx/arc-2026-0117/
- **Summary**: NGINX 在特定 TLS 1.3 会话复用场景下可能跳过客户端证书校验，影响启用了 mTLS 的站点。升级到 1.26.3/1.27.4；无法立即升级时可临时关闭 TLS 1.3 会话复用。 紧急度 P1_IMPORTANT；查看分支最小安全版本、CVE/GHSA 信号与官方来源。 (ARC-2026-0117)
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

NGINX 在特定 TLS 1.3 会话复用场景下可能跳过客户端证书校验，影响启用了 mTLS 的站点。升级到 1.26.3/1.27.4；无法立即升级时可临时关闭 TLS 1.3 会话复用。

NGINX 在特定 TLS 1.3 会话复用场景下可能跳过客户端证书校验，影响启用了 mTLS 的站点。升级到 1.26.3/1.27.4；无法立即升级时可临时关闭 TLS 1.3 会话复用。

→ 1.26.3 是当前分支的最小安全版本；请按实际安装分支核对下表。

## 分支最小安全版本

下表来自 ArchRay 已核验情报卡；请以实际安装版本和官方发布说明为准。

| 分支 | 受影响范围 | 最小安全版本 | 破坏性风险 |
| --- | --- | --- | --- |
| `1.26.x stable` | `>=1.26.0 <1.26.3` | `1.26.3` | low |
| `1.27.x mainline` | `>=1.27.0 <1.27.4` | `1.27.4` | low |
| `<=1.25.x` | `>=1.11.4 <1.26.3` | `1.26.3` | medium（EOL） |

## 漏洞信号

- CVE-2025-23419
- EPSS 2.79%

## 官方一手来源

- [https://nginx.org/en/security_advisories.html](https://nginx.org/en/security_advisories.html)
- [https://nvd.nist.gov/vuln/detail/CVE-2025-23419](https://nvd.nist.gov/vuln/detail/CVE-2025-23419)

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零大模型 Key、零源码上传：在本地或 CI 一行检查本漏洞 + 18 条 AI/MCP/RLS/爆炸半径规则；接入 Pro ($19/月) 或 Team ($39/月) 解锁实时投毒情报与 PR 阻断门禁。

```sh
npx -y @archray/cli check --fail-on p0
```
