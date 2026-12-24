# 如何在 CI 自动拦截 Supabase RLS 裸奔与 service_role 泄露

- **Canonical URL**: https://archray.dev/zh/guides/supabase-rls-security-audit/
- **Summary**: 跨 SQL 迁移文件自动回放检测 Supabase 漏开 RLS 的 public 数据表、过宽 USING (true) 策略与前端暴露的 service_role 密钥，零源码上传阻断带病合并。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

用 Claude Code、Cursor 或 Bolt 快速生成业务表时，AI 极易写出 `CREATE TABLE public.*` 却漏写 `ENABLE ROW LEVEL SECURITY`——一旦部署上线，任何人拿着前端公开的 `anon` Key 就能通过 PostgREST 接口直接读写全表数据。

单文件正则扫描抓不准 RLS 漏洞，因为建表往往在 `0001_init.sql` 而权限补丁在 `0005_auth.sql`。在本地或 GitHub Actions 运行 `npx -y @archray/cli check --fail-on p0`（零数据库连接、零源码上传），引擎会按迁移顺序跨文件回放全部 SQL 状态（`ARC-AI-014`），并同步拦截前端打包泄露的 `SUPABASE_SERVICE_ROLE_KEY` 与硬编码 `service_role` JWT（`ARC-AI-002` / `ARC-AI-004`）。

## 1. AI 项目上线前最高发的 4 类 Supabase 致命隐患

在对 19 个热门开源 AI 项目的离线实测中，`vercel/ai-chatbot`（`a8989b5`）一次性命中 5 个 P0 阻断项（`public.user`、`public.chat`、`public.message_v2` 等 5 张表均未开启 RLS）。ArchRay 在代码合并前静态拦截以下 4 类致命错误：

| 规则编号与级别 | 代码库风险形态 | 线上真实后果 | 确定性修复方案 |
| --- | --- | --- | --- |
| [object Object] | 回放全部迁移后 `public.orders` 仍未执行 `ENABLE ROW LEVEL SECURITY` | 任何访客提取前端 `anon` Key 即可通过 PostgREST 拖库或篡改数据 | 新增迁移执行 `ALTER TABLE ... ENABLE ROW LEVEL SECURITY;` 并配策略 |
| [object Object] | 对 `public` 或 `anon` 角色配置 `FOR ALL / INSERT / UPDATE USING (true)` | 虽然表面开了 RLS，但匿名用户依然拥有无条件写入或删改权限 | 限定 `TO authenticated` 并校验 `auth.uid() = user_id` |
| `ARC-AI-014` (P1) | 开启了 `ENABLE ROW LEVEL SECURITY`，但全库 `0` 条 `CREATE POLICY` | 客户端查询全部静默返回空数据，常诱导开发者图省事改用 `service_role` | 显式补齐最小权限的 `SELECT` / `INSERT` / `UPDATE` 归属策略 |
| [object Object] | `NEXT_PUBLIC_` 暴露密钥或在 `.tsx` 前端组件引用 `SUPABASE_SERVICE_ROLE_KEY` | 浏览器端直接获得超级管理员权限，100% 绕过全库所有 RLS 规则 | 仅在服务端路由通过无公开前缀环境变量读取 `service_role` |

## 2. 为什么“跨迁移文件状态回放”远比单文件正则可靠？

真实项目往往在早期迁移文件里建表，几周后在 `supabase/migrations/`、`drizzle/` 或 `prisma/migrations/` 的后续文件里开启或调整策略。普通单文件扫描要么对 `001_tables.sql` 疯狂误报（无视 `002_rls.sql` 已开启 RLS），要么漏掉后续调试时写下的 `DISABLE ROW LEVEL SECURITY`。

- ArchRay 按字典序自动串联回放全仓所有 `.sql` 迁移文件的 `CREATE TABLE`、`ALTER TABLE ... ENABLE/DISABLE ROW LEVEL SECURITY` 与 `CREATE POLICY` 最终状态。
- 自动豁免 `auth.*`、`storage.*`、`realtime.*` 等系统 Schema 及 `docs/`、`tests/` 文档测试路径，合规项目直接拿 100/100 满分。
- CI 全程无需连接线上 Supabase 数据库、无需传入生产 `DATABASE_URL`，从根源杜绝“为了做安全扫描反而把生产库密码交出去”的二次风险。

## 3. 四步把 Supabase RLS 门禁焊进本地与 GitHub PR

只需两分钟即可让每一次 AI 建表迁移都自动过安检门：

1. 在仓库根目录执行 `npx -y @archray/cli check --only-ai --fail-on p0`，一键查看全仓迁移统计（建表数、已开 RLS 数、策略数）与未加锁表名。
2. 针对报出的 `public.*` 裸奔表，新建一条 SQL 迁移补齐 `ENABLE ROW LEVEL SECURITY` 与基于 `auth.uid()` 的行级归属策略。
3. 检查前端代码确保仅使用 `NEXT_PUBLIC_SUPABASE_ANON_KEY`，重跑 `archray check` 直至 `P0 = 0`。
4. 提交 `.github/workflows/archray.yml` 接入 `loofare/ArchRay@v0.8.0`，以后任何新 PR 只要新增未开 RLS 的 `public` 表即刻返回 `exit 1` 自动拦停合并。

```sh
-- supabase/migrations/20261224_enable_orders_rls.sql
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users_manage_own_orders"
  ON public.orders
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

# 本地跨迁移回放验证（0 P0 时返回退出码 0）：
npx -y @archray/cli check --only-ai --fail-on p0
```

## 常见问题

### 运行 ArchRay 检查 RLS 需要填入 Supabase 数据库密码或 service_role Key 吗？

绝对不需要。ArchRay 直接在本地静态回放仓库内的 `.sql` 迁移文件并检查前后端源码，绝不连接你的生产数据库。

### 我后端用 Drizzle 或 Prisma 连库、前端不直连 Supabase，还需要开 RLS 吗？

强烈建议开启。Supabase 项目默认对 `public` Schema 开启 PostgREST Data API，只要前端或任何地方出现过项目的 URL 与 `anon` Key，未开启 RLS 的 `public` 表仍可能被绕过你的后端直接访问。

### 老项目有几张历史内部表暂时不想动，怎么只拦截以后新建的表？

执行一次 `npx -y @archray/cli check --save-baseline` 将现有存量记录冻结到 `.archray/baseline.json`，随后在 CI 使用 `--baseline --fail-on p0` 即可只拦截新 PR 新增的裸奔表。

## 30 秒装入你的仓库实测

纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。

## 继续阅读相关指南
