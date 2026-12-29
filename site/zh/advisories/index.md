# 安全升级情报

- **Canonical URL**: https://archray.dev/zh/advisories/
- **Summary**: ArchRay 已核验的 npm、PyPI 与 Docker 安全升级情报：P0/P1/P2 紧急度、分支最小安全版本、CVE/GHSA/KEV/EPSS 信号与官方来源。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

ArchRay 已核验的 npm、PyPI 与 Docker 安全升级情报：P0/P1/P2 紧急度、分支最小安全版本、CVE/GHSA/KEV/EPSS 信号与官方来源。

- [P0 · 紧急 npm → 15.2.3 查看 → next · ARC-2026-0101 Next.js 的 middleware 存在鉴权绕过：攻击者通过特制请求头可让 middleware 误以为请求来自内部，从而跳过登录检查。该漏洞利用简单且已有活跃利用，公网应用应尽快升级到对应分支的安全版本，并在网关层剥离相关请求头。 CVE-2025-29927 · GHSA-f82v-jwr5-mffw核验于 2026-12-09](https://archray.dev/zh/advisories/nextjs/arc-2026-0101/)
- [P1 · 重要 npm → 15.5.9 查看 → next · ARC-2026-0102 Next.js 的 React Server Components 实现存在拒绝服务缺陷，特制请求可让服务端长时间占用资源。该问题不影响数据机密性，但可造成公网服务不可用，建议按分支升级到修复版本并限制 RSC 端点并发。 GHSA-5j59-xgg2-r9c4核验于 2026-12-09](https://archray.dev/zh/advisories/nextjs/arc-2026-0102/)
- [P1 · 重要 npm → 15.5.10 查看 → next · ARC-2026-0103 Next.js 的 RSC 请求处理存在拒绝服务漏洞，攻击者可让服务端处理畸形负载并耗尽资源。建议升级到对应分支的修复版本，并在边缘层限制 RSC 请求大小与速率。 CVE-2026-23864 · GHSA-h25m-26qc-wcjf核验于 2026-12-09](https://archray.dev/zh/advisories/nextjs/arc-2026-0103/)
- [P1 · 重要 npm → 4.20.0 查看 → express · ARC-2026-0104 Express 的重定向响应没有正确编码用户输入，攻击者可构造链接在受害者浏览器执行脚本。升级到 4.20.0 即可修复，同时对重定向目标做白名单校验。 CVE-2024-43796 · GHSA-qw6h-vgh9-j6wx核验于 2026-12-09](https://archray.dev/zh/advisories/express/arc-2026-0104/)
- [P1 · 重要 npm → 4.19.2 查看 → express · ARC-2026-0105 Express 在解析特制 URL 时可能把用户重定向到外部站点，攻击者可借此进行钓鱼或窃取 OAuth 授权码。升级到 4.19.2，并限制重定向目标为可信域名。 CVE-2024-29041 · GHSA-rv95-896h-c2vc核验于 2026-12-09](https://archray.dev/zh/advisories/express/arc-2026-0105/)
- [P1 · 重要 npm → 1.15.1 查看 → axios · ARC-2026-0106 Axios 的认证信息处理存在缺陷，特定网络位置下的攻击者可能绕过认证或篡改请求。升级到 1.15.1 可修复该问题，建议直接使用 1.16.0 以覆盖同期的中间人漏洞。 CVE-2026-42041 · GHSA-w9j2-pvgh-6h63核验于 2026-12-09](https://archray.dev/zh/advisories/axios/arc-2026-0106/)
- [P1 · 重要 npm → 0.45.2 查看 → drizzle-orm · ARC-2026-0107 Drizzle ORM 在拼接动态表名或列名时可能被注入 SQL。虽然利用前提是应用把用户输入当作标识符，但后果严重。升级到 0.45.2，并改用白名单映射动态标识符。 CVE-2026-39356 · GHSA-gpj5-g38j-94v9核验于 2026-12-09](https://archray.dev/zh/advisories/drizzle/arc-2026-0107/)
- [P2 · 低 npm → 0.25.0 查看 → esbuild · ARC-2026-0108 esbuild 开发服务器允许任意网页跨域读取本地源码，风险主要落在开发者机器。升级到 0.25.0，并确保开发服务器不监听公网地址。 GHSA-67mh-4wv8-2f99核验于 2026-12-09](https://archray.dev/zh/advisories/vite/arc-2026-0108/)
- [P1 · 重要 npm → 1.20.3 查看 → body-parser · ARC-2026-0109 body-parser 解析 URL 编码表单时可能被恶意参数拖垮。Express 应用通常自动受影响，升级到 1.20.3 并在网关限制请求体大小。 CVE-2024-45590 · GHSA-qwcr-r2fm-qrc7核验于 2026-12-09](https://archray.dev/zh/advisories/express/arc-2026-0109/)
- [P0 · 紧急 npm → 3.2.3 查看 → jws · ARC-2026-0110 JWT 底层库 jws 的 HMAC 验签可被绕过，攻击者能伪造 token 冒充任意用户。该库被 jsonwebtoken 等常用认证库依赖，应优先升级到 3.2.3/4.0.1，并轮换签名密钥。 CVE-2025-65945 · GHSA-869p-cjfg-cm3x核验于 2026-12-09](https://archray.dev/zh/advisories/jwt/arc-2026-0110/)
- [P1 · 重要 PyPI → 0.0.7 查看 → python-multipart · ARC-2026-0111 FastAPI 处理表单上传时依赖的 python-multipart 存在正则拒绝服务，特制 Content-Type 头可让服务卡死。升级 python-multipart 到 0.0.7 与 FastAPI 到 0.109.1 以上即可修复。 CVE-2024-24762 · GHSA-2jv5-9r88-3w3p核验于 2026-12-09](https://archray.dev/zh/advisories/fastapi/arc-2026-0111/)
- [P1 · 重要 PyPI → 5.2.17 查看 → django · ARC-2026-0112 Django 的 GeoDjango 组件在特定空间查询中可被利用写入文件或发起服务端请求，需已认证用户且启用 GIS。升级到 5.2.17/6.0.8，4.2 用户应尽快迁移。 CVE-2026-15307 · GHSA-wvqv-fj8w-qmhm核验于 2026-12-09](https://archray.dev/zh/advisories/django/arc-2026-0112/)
- [P1 · 重要 PyPI → 0.3.80 查看 → langchain-core · ARC-2026-0113 LangChain 的提示词模板可被恶意输入触发模板注入，进而读取密钥或执行非预期逻辑。升级 langchain-core 到 0.3.80/1.0.7，并避免把用户输入直接当模板。 CVE-2025-65106 · GHSA-6qv9-48xg-fc7f核验于 2026-12-09](https://archray.dev/zh/advisories/langchain/arc-2026-0113/)
- [P0 · 紧急 PyPI → 2.10.0 查看 → torch · ARC-2026-0114 PyTorch 加载模型时即使开启 weights_only 也可能被恶意 checkpoint 突破并执行代码。模型文件常来自外部，风险极高；升级到 2.10.0，并只加载可信来源或 safetensors 格式。 CVE-2026-24747 · GHSA-63cw-57p8-fm3p核验于 2026-12-09](https://archray.dev/zh/advisories/pytorch/arc-2026-0114/)
- [P0 · 紧急 PyPI → 1.27.2 查看 → mcp · ARC-2026-0115 MCP Python SDK 的会话校验存在缺陷，攻击者可能劫持会话并调用本无权使用的工具。MCP 服务通常连接高权限系统，应尽快升级到 1.27.2 并强制会话绑定身份。 CVE-2026-52869 · GHSA-jpw9-pfvf-9f58核验于 2026-12-09](https://archray.dev/zh/advisories/mcp-sdk/arc-2026-0115/)
- [P0 · 紧急 Docker → 8.2.2 查看 → redis · ARC-2026-0116 Redis 的 Lua 引擎存在可导致远程代码执行的释放后使用漏洞，公开利用细节已出现。升级到 8.2.2/8.0.4/7.4.6/7.2.11/6.2.20，并禁用不必要的脚本权限。 CVE-2025-49844核验于 2026-12-09](https://archray.dev/zh/advisories/redis/arc-2026-0116/)
- [P1 · 重要 Docker → 1.26.3 查看 → nginx · ARC-2026-0117 NGINX 在特定 TLS 1.3 会话复用场景下可能跳过客户端证书校验，影响启用了 mTLS 的站点。升级到 1.26.3/1.27.4；无法立即升级时可临时关闭 TLS 1.3 会话复用。 CVE-2025-23419核验于 2026-12-09](https://archray.dev/zh/advisories/nginx/arc-2026-0117/)
- [P1 · 重要 Docker → 17.3 查看 → postgresql · ARC-2026-0118 PostgreSQL 的客户端转义函数在非法编码输入下可能被注入 SQL，影响使用 psql/libpq 拼接查询的应用。升级到 17.3/16.7/15.11/14.16/13.19，并改用参数化查询。 CVE-2025-1094核验于 2026-12-09](https://archray.dev/zh/advisories/postgresql/arc-2026-0118/)
- [P1 · 重要 Docker → 3.6.3 查看 → traefik · ARC-2026-0119 Traefik 的路径规范化缺陷可让特制 URL 绕过路由上配置的鉴权或限流中间件。升级到 3.6.3/2.11.32，并在边缘层拒绝编码路径穿越。 CVE-2025-66490 · GHSA-gm3x-23wp-hc2c核验于 2026-12-09](https://archray.dev/zh/advisories/traefik/arc-2026-0119/)
- [P0 · 紧急 npm → 7.8.0 查看 → mongodb · ARC-2026-0120 MongoDB Node 驱动使用 mongodb+srv:// 时，恶意 DNS SRV 记录可把数据库流量重定向到攻击者主机；驱动按重定向后主机校验证书，TLS 不能阻断。升级到 7.8.0，或临时改用显式 mongodb:// 主机列表。 CVE-2026-126837 · GHSA-qmhq-mh7j-xr7c核验于 2026-12-10](https://archray.dev/zh/advisories/mongodb/arc-2026-0120/)
- [P0 · 紧急 PyPI → 0.3.81 查看 → langchain-core · ARC-2026-0121 LangChain Core 的 dumps/dumpd 未转义用户可控字典中的内部 lc 键，经 load/loads 可注入任意对象并提取环境变量密钥。升级到 0.3.81 或 1.2.5，并禁止不可信输入直接进入序列化边界。 CVE-2025-68664 · GHSA-c67j-w6g6-q2cm核验于 2026-12-10](https://archray.dev/zh/advisories/langchain/arc-2026-0121/)
- [P0 · 紧急 npm → 15.5.28 查看 → next · ARC-2026-0122 Next.js Image Optimization 在 glibc Linux 上处理恶意 SVG 可触发上游图像库内存漏洞，导致未鉴权远程代码执行。升级到 15.5.28 或 16.4.1，并确保 sharp >=0.35.5 或关闭 dangerouslyAllowSVG。 GHSA-2464-fhr4-w9xw核验于 2026-12-10](https://archray.dev/zh/advisories/nextjs/arc-2026-0122/)
- [P0 · 紧急 npm → 7.2.8 查看 → astro · ARC-2026-0123 Astro 默认 Sharp 图像服务底层 libheif 优化恶意 AVIF 图片可触发远程代码执行，CVSS 9.8。升级到 7.2.8，并确保 sharp >=0.35.4 或关闭不可信远程图片优化。 GHSA-26w7-cxv4-gfx2核验于 2026-12-10](https://archray.dev/zh/advisories/astro/arc-2026-0123/)
- [P1 · 重要 PyPI → 5.2.20 查看 → django · ARC-2026-0125 Django 的 range 与 in 查找在查询涉及包含百分号（%）的别名或键转换（且 __range 误传超过两个值或 __in 配合 bilateral transform）时存在 SQL 注入漏洞。受影响版本为 5.2（<5.2.20）、6.0（<6.0.11）和 6.1（<6.1.4）；更早的不受支持系列（5.1.x、5.0.x、4.2.x）未经评估，也可能受影响。请升级至对应分支的 5.2.20 / 6.0.11 / 6.1.4，并注意升级后 range 查询必须恰好传入两个边界值。 CVE-2026-132092 · GHSA-c7wh-8726-4mmj核验于 2026-12-29](https://archray.dev/zh/advisories/django/arc-2026-0125/)

没有匹配的情报，试试清除搜索或切换筛选。

## 一行 CLI 本地扫描 → Pro/Team PR 级安全门禁

零源码上传、零大模型 Key，本地运行 npx -y @archray/cli check --fail-on p0 扫描依赖与 18 条 AI 安全规则；订阅 Pro ($19/月) 或 Team ($39/月) 解锁 PR 门禁与最新威胁情报。
