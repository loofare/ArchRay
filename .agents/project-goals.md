# Project Goals — ArchRay

> How we measure success for `ArchRay` (public MIT CLI/MCP + `archray.dev`) and its commercial cloud intelligence counterpart `archray-hub` (`mcp.archray.dev`).
> Aligned with Portfolio Command Center G1 (`/Users/loofare/project/idea/.agents/project-goals.md`, 70% primary product focus).
> Updated: 2026-12-29

## 1. Project-Level Success Criteria

- **Primary Outcome:** Convert local zero-upload AI code / MCP supply-chain / Supabase RLS / reachable-CVE security diagnostics (`@archray/cli` + `@archray/mcp`) and verified empirical benchmarks into real developer adoption, organic commercial search traffic, and paid `Pro` / `Team` conversions before the **`2027-01-20` 30-Day Hard Decision Gate**.
- **Success Metrics:**
  | ID | Metric | Baseline (Measured `2026-12-29`) | Target (`2027-01-20` Gate) | Verification / Eval |
  | :- | :----- | :------------------------------- | :------------------------- | :------------------ |
  | A1 | Paid commercial conversions (`Pro` `$19/mo` / `1-Year Pass` / `Team` `$39/mo`) | `0` external Stripe paid events (`1` internal `env-pro`, `2` guarded projects in D1 `archray-guard`) | `>= 1` real external Stripe subscription or qualified team inquiry | `cd /Users/loofare/project/archray-hub/hub && npx wrangler d1 execute archray-guard --remote --json --command "SELECT COUNT(*) AS paid_events FROM stripe_events;"` |
  | A2 | High-intent commercial SEO rankings & GSC traction (US Mobile) | `8/8` core + v0.8.0 commercial pages indexed in GSC (`dependabot vs snyk` `#53.0`); `117` pages passing `check:seo` (`0` errors); OpenSEO weekly US Mobile tracker `1c8fb35a-8c54-4c52-8fbd-a9de436e690f` active (`14` keywords, `<= 80` credits/check; initial baseline `2026-12-29T15:24Z`: `0/14` in Top-30) | `>= 3` tracked commercial security queries in Google US Mobile Top-20 (`dependabot vs snyk`, `snyk alternatives`, `semgrep vs snyk`, `claude code security`, `mcp server security`, `supabase rls`) | OpenSEO `get_rank_tracker` (`projectId: c81c45d8-e381-4d36-93ed-8caf14d7e73a`, `trackerId: 1c8fb35a-8c54-4c52-8fbd-a9de436e690f`) + `get_search_console_performance` |
  | A3 | Off-site empirical distribution & third-party AI citations (GEO) | `3/3` branded ChatGPT citations; `v0.8.1` zero-false-positive benchmark + launch pack prepared (`archray-hub/docs/launch-pack-2027-01.md`) | `Show HN` + 6 Reddit subreddit empirical launches + 5 Google Page-1 Reddit replies + `@davidyinai` Thread + 3–5 min English YouTube walkthrough shipped in `2027-01-05` post-holiday window | `human-eval` (published post URLs, HN/Reddit engagement, YouTube transcript verification, OpenSEO AI visibility) |
  | A4 | Zero-false-positive CLI/MCP engine precision (`@archray/cli` & `@archray/mcp`) | `v0.8.1` prepared locally (`91/91` core tests PASS, `0` sensitive leaks; 19/19 active benchmark repos scanned: `14` scored `97–100 A`, `4` P0 repos / `1` P1 repo = `7` findings 100% line-audited true positives); tarballs smoke-tested, awaiting David approval for `npm publish` | `0` unverified/disputable `P0`/`P1` findings across the 19-repo public benchmark (`100%` line-verified true positives) + `@archray/cli@0.8.1` & `@archray/mcp@0.8.1` live on npm | `npm run typecheck && npm test && node scripts/package-npm-cli.mjs && node scripts/package-npm-mcp.mjs` + `node /Users/loofare/project/archray-hub/scripts/batch-scan-repos.mjs` |
  | A5 | Curated vulnerability hub hygiene (`archray-hub` & `mcp.archray.dev`) | `24` verified advisory cards (`ARC-2026-0101`..`0123`, `0125`), `0` verification errors/warnings, `mcp.archray.dev/health` `200 OK` with `X-Robots-Tag: noindex, nofollow`, `archray.dev/advisories/...` `200 OK` | `100%` `verify --all` PASS, `0` public `404` advisory URLs, `0` private playbook leaks in `site/` | `curl -sf https://mcp.archray.dev/health && cd /Users/loofare/project/archray-hub && npm run hub -- verify --all` |

- **Hard Guardrails (Do Not Regress):**
  - **Static Template & `<lastmod>` Freeze through `2027-01-28`:** NEVER modify homepage, `/pro/`, guide pages, or comparison pages' HTML structure, Title/H1, or existing `<lastmod>` dates (daily security advisory card additions excepted) to protect Google's post-release re-ranking window.
  - **Zero Source-Code Upload & Redaction-First:** `archray check` / `archray audit` / `@archray/mcp` MUST remain 100% local for source inspection, mask all matched secrets in memory (`maskSecret` / `redactText`), and enforce Repo-Root Jail against external symlinks.
  - **Open-Core Plan A Boundary:** NEVER leak `upgrade_playbook`, `agent_prompt_template`, local filesystem paths, or secrets into `site/` or public MIT repo files (`npm run check:sensitive` MUST pass with `0` hits).
  - **Search Isolation on API/MCP:** `mcp.archray.dev` and machine-only `*.md` twins MUST continue returning `X-Robots-Tag: noindex, nofollow`.
  - **100% Real-Human Community Compliance:** Zero automated posting bots or unsolicited DM spam on HN, Reddit, or X; every benchmark finding cited publicly MUST have an audited `commit + file:line` permalink.

- **Explicit Non-Goals (Current Phase through `2027-01-20`):**
  - **No `archray.dev` visual redesigns, template refactors, or bulk programmatic page expansion** (keep static pages frozen except incremental verified security advisories).
  - **No `$19–$29` one-off individual scan SKU or prompt/`CLAUDE.md` template packs** (protect Pro/Team recurring SaaS positioning).
  - **No TikTok channel or short-form consumer vertical promo** (target buyers are desktop engineers searching Google, YouTube, Reddit, HN, and GitHub).
  - **No speculative new scanner rules before validating `v0.8.1` adoption & paid conversion** — focus strictly on precision (zero false positives) and off-site empirical distribution.

## 2. Subsystem Scorecards

### Deterministic AI & Architecture Engine (`core/src/ai-security.ts`, `core/src/advisory.ts`, `cli/src/`)
- **Responsibility:** 18 deterministic AI/MCP/Supabase/supply-chain rules (`ARC-AI-001..018`), lockfile & OSV reachability audit, blast-radius `impactOf`, SARIF 2.1.0 / Markdown / HTML reporting, and standalone npm packages (`@archray/cli`, `@archray/mcp`).
- **Success Metric(s):** `91/91` core unit tests PASS; `0` TypeScript errors; standalone CLI & MCP tarball smoke tests PASS; `0` disputable false positives on the 19-repo offline benchmark.
- **Baseline → Target:** `v0.8.0` live on npm (had 3 classes of context false positives on `modelcontextprotocol/servers`, `anything-llm`, and non-Supabase ORMs) → `v0.8.1` verified locally & published after David confirmation with `0` false positives across all 19 benchmark repos.
- **How to Verify (Eval):** `npm run typecheck && npm test && npm run build:cli && node scripts/package-npm-cli.mjs && node scripts/package-npm-mcp.mjs`
- **Guardrail:** `core/` MUST remain 100% browser-safe (zero `node:*` imports); `Redaction-First` and `Repo-Root Jail` tests MUST pass.

### Public Website & 6-Language SEO/GEO Surface (`site/`, `scripts/gen-*.mjs`, `worker.mjs`)
- **Responsibility:** Public decision layer, 6-language comparison/guide pages, `/pro/` Stripe checkout funnel, and bilingual advisory pages (`archray.dev`).
- **Success Metric(s):** `check:seo` `0` errors across `117` pages / `48` locale groups; `check:sensitive` `0` leaks; `>= 3` tracked commercial security queries in Google US Mobile Top-20 by `2027-01-20`.
- **Baseline → Target:** `8/8` inspected URLs indexed in GSC (all 6 `12-24` commercial pages indexed within 2h; `dependabot vs snyk` `#53.0`), `14`-keyword weekly OpenSEO tracker running → Top-20 commercial rankings + inbound Free→Pro conversions driven by `2027-01-05` off-site launches.
- **How to Verify (Eval):** `npm run check:seo && npm run check:sensitive` + OpenSEO `get_rank_tracker` (`1c8fb35a-8c54-4c52-8fbd-a9de436e690f`).
- **Guardrail:** Strict static-template & `<lastmod>` freeze through `2027-01-28`; zero `upgrade_playbook` / `agent_prompt_template` exposure.

### Private Security Intelligence Hub & Cloud Guard (`/Users/loofare/project/archray-hub`)
- **Responsibility:** Curated multi-branch vulnerability cards (`ARC-*`), daily ingest + DeepSeek maker-checker review, Cloudflare KV snapshot distribution, D1 Guard patrol, Stripe 6-event billing, and remote HTTP MCP (`mcp.archray.dev`).
- **Success Metric(s):** `51/51` hub tests PASS; `verify --all` `0` errors; `hub-sync-kv.yml` green on every advisory merge; `>= 1` real Stripe paid event in D1 `archray-guard`.
- **Baseline → Target:** `24` curated cards live in KV (including `ARC-2026-0125` Django `P1_IMPORTANT`), `0` external paid events → `>= 1` external Pro/Team subscription and `0` false-positive P0 Guard alerts.
- **How to Verify (Eval):** `cd /Users/loofare/project/archray-hub && npm run typecheck && npm test && npm run hub -- verify --all && curl -sf https://mcp.archray.dev/health`
- **Guardrail:** P0 restraint (`in_cisa_kev` or public RCE/auth-bypass only); never let `public_exposure_sensitive: true` silently re-escalate conditional P1 advisories to P0; sync stripped public cards to `ArchRay` whenever new `ARC-*` cards publish so `archray.dev/advisories/...` never 404s.
