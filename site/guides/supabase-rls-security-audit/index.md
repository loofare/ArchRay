# How to Catch Disabled Supabase RLS & service_role Leaks in CI

- **Canonical URL**: https://archray.dev/guides/supabase-rls-security-audit/
- **Summary**: Catch disabled Supabase Row Level Security (RLS) tables, permissive USING (true) policies, and client-exposed service_role keys locally or in GitHub Actions.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

When AI coding assistants scaffold new PostgreSQL tables in `migrations/*.sql`, they routinely emit `CREATE TABLE public.*` without `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`—exposing every row through the public PostgREST `anon` key the moment the migration deploys.

Single-file regex linters miss Supabase RLS bugs because tables are created in `0001_init.sql` and locked down (or accidentally disabled) in `0005_auth.sql`. Run `npx -y @archray/cli check --fail-on p0` locally or via `loofare/ArchRay@v0.8.0` in GitHub Actions to replay every SQL migration in deterministic order (`ARC-AI-014`) and scan frontend bundles for `SUPABASE_SERVICE_ROLE_KEY` or `service_role` JWTs (`ARC-AI-002` / `ARC-AI-004`) with zero database connection and zero source upload.

## 1. Four Supabase Failure Modes That Break AI-Built Apps

In our Batch-1 audit of 19 public AI repositories, `vercel/ai-chatbot` (`a8989b5`) triggered 5 immediate P0 blockers (`public.user`, `public.chat`, `public.message_v2`, `public.vote_v2`, and `public.document`) where tables were created in `public` without enabling RLS. ArchRay checks all four failure modes statically before code reaches production:

| Rule ID & Severity | Failure Pattern in Repo | What Happens in Production | Deterministic Fix Required |
| --- | --- | --- | --- |
| [object Object] | `CREATE TABLE public.orders` with no matching `ENABLE ROW LEVEL SECURITY` across migrations | Anyone with `NEXT_PUBLIC_SUPABASE_ANON_KEY` can read/write all rows via PostgREST | Add `ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;` + scoped policies |
| [object Object] | `CREATE POLICY ... FOR ALL TO anon USING (true)` on `public.*` write operations | RLS checkbox appears green, yet anonymous callers can mutate or wipe records | Scope `TO authenticated` and enforce `USING (auth.uid() = user_id)` |
| `ARC-AI-014` (P1) | `ENABLE ROW LEVEL SECURITY` present, but `0` `CREATE POLICY` statements exist | All client `anon`/`authenticated` queries silently return empty sets, tempting devs to use `service_role` | Add explicit `SELECT`/`INSERT`/`UPDATE` ownership policies |
| [object Object] | `NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY` or literal `role: "service_role"` JWT in `.tsx`/client code | Bypasses 100% of RLS policies across the entire Supabase project from any browser | Keep `service_role` strictly on server routes via unprefixed env vars |

## 2. Why Cross-Migration SQL Replay Beats Single-File Grep

Real teams create tables in early migrations and add or alter policies weeks later across `supabase/migrations/`, `drizzle/`, or `prisma/migrations/`. A naive grep either floods you with false alarms on `001_tables.sql` (even though `002_rls.sql` already enabled RLS) or misses a later `DISABLE ROW LEVEL SECURITY` debugging statement.

- ArchRay sorts all tracked `.sql` migration files lexicographically and replays `CREATE TABLE`, `ALTER TABLE ... ENABLE/DISABLE ROW LEVEL SECURITY`, and `CREATE POLICY` state per normalized `public. `.
- Internal schemas (`auth.*`, `storage.*`, `realtime.*`, `pg_*`) and documentation/test fixtures (`docs/`, `tests/`) are automatically excluded so clean projects score 100/100.
- No live Supabase database credentials or network access are required in CI—keeping production `DATABASE_URL` completely out of pull-request runners.

## 3. Block Unprotected Supabase Tables on Every PR in 4 Steps

Wire the check into your local workflow and GitHub Actions so no AI-generated migration can merge without RLS:

1. Run `npx -y @archray/cli check --only-ai --fail-on p0` in your repo root to replay all existing SQL migrations and inspect `capability_ingredients.database_migrations` counts.
2. For every flagged `public.*` table, add `ALTER TABLE public. ENABLE ROW LEVEL SECURITY;` and explicit `auth.uid()` policies in a new migration file.
3. Verify client components only import `NEXT_PUBLIC_SUPABASE_ANON_KEY` (never `SUPABASE_SERVICE_ROLE_KEY`), then re-run `archray check` until `P0 = 0`.
4. Commit `.github/workflows/archray.yml` with `loofare/ArchRay@v0.8.0` so future pull requests from developers or coding agents fail fast (`exit 1`) if a new table omits RLS.

```sh
-- supabase/migrations/20261224_enable_orders_rls.sql
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users_manage_own_orders"
  ON public.orders
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

# Verify locally across all migrations (exits 0 when clean):
npx -y @archray/cli check --only-ai --fail-on p0
```

## Frequently Asked Questions

### Does ArchRay need my Supabase database password or service_role key to check RLS?

Never. ArchRay replays your repository `.sql` migration files and scans TypeScript/JavaScript source locally—never ask a CI scanner to hold your production `service_role` key.

### What if I use Drizzle or Prisma without exposing Supabase PostgREST to the browser?

Even if your app queries Postgres through a server ORM today, Supabase projects enable the public Data API (`anon` key) on `public` schema tables by default unless disabled or protected by RLS. Enabling RLS on `public.*` tables closes that backdoor permanently.

### Can I freeze legacy internal tables while enforcing RLS on all new PR tables?

Yes. Run `npx -y @archray/cli check --save-baseline` once to record existing legacy tables in `.archray/baseline.json`, then run `--baseline --fail-on p0` in CI to block any new unprotected table.

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
