# Claude Code, Cursor & MCP Server Security Audit Guide

- **Canonical URL**: https://archray.dev/guides/claude-code-cursor-mcp-security/
- **Summary**: Empirical security benchmark of 19 public AI & MCP repositories: how to block SKILL.md steganography, unpinned MCP servers, and leaked keys in GitHub PRs.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Coding agents read `.cursorrules`, `CLAUDE.md`, `SKILL.md`, and `.mcp.json` as high-trust instructions and executable tool definitions—turning repository configs into an active supply-chain attack surface.

We audited 19 widely used open-source AI, Vibe-Coding, and MCP repositories offline with `npx -y @archray/cli check --offline --only-ai` (zero LLM key, zero source upload): 8 repositories scored 97–100/100 (A), while 8 hit P0 blockers (`59/100 F` or lower) including wildcard CORS with credentials, 5 unguarded `public.*` SQL tables, tracked `.env.production` secrets, and unpinned `*` MCP dependencies. Run `@archray/cli check --fail-on p0` in local pre-flight and GitHub Actions to block all 18 `ARC-AI-001..018` risks before merge.

## 1. Empirical Benchmark Across 19 Public AI & MCP Repositories

Every row below was produced offline using deterministic rule evaluation (`archray check --offline --only-ai`) with Redaction-First secret masking, multi-language test-fixture downgrading, and exact commit SHA reproducibility:

| Repository (Commit) | Category | Score | Active Findings | Verified Technical Signal |
| --- | --- | --- | --- | --- |
| `supabase-community/supabase-mcp` (`33e00c9`) | MCP Server | 100/100 (A) | 0 P0 · 0 P1 · 0 P2 | Clean MCP transport, env isolation & workspace guardrails |
| `cline/cline` (`9989d14`) | AI Coding | 100/100 (A) | 0 P0 · 0 P1 · 0 P2 | 4,000 files scanned; test fixtures cleanly separated from prod |
| `github/github-mcp-server` (`df181e5`) | MCP Server | 97/100 (A) | 0 P0 · 0 P1 · 1 P2 | 705 Go/config files clean; minor `.cursorignore` boundary advisory (`ARC-AI-018`) |
| `microsoft/playwright-mcp` (`8725bb0`) | MCP Server | 97/100 (A) | 0 P0 · 0 P1 · 1 P2 | Clean stdio/HTTP boundaries; testserver PEM isolated to `info` |
| `upstash/context7` (`c06841e`) | MCP Server | 97/100 (A) | 0 P0 · 0 P1 · 1 P2 | 551 files clean; doc snippets isolated without prod leakage |
| `modelcontextprotocol/servers` (`27190e1`) | MCP Monorepo | 75/100 (C) | 0 P0 · 4 P1 · 0 P2 | 4 unpinned wildcard `*` `@modelcontextprotocol/*` deps (`ARC-AI-012`) |
| `firecrawl/firecrawl-mcp-server` (`ea0bad1`) | MCP Server | 59/100 (F) | 1 P0 · 0 P1 · 1 P2 | Wildcard CORS `*` combined with `credentials: true` (`ARC-AI-005`) |
| `vercel/ai-chatbot` (`a8989b5`) | Vibe Starter | 57/100 (F) | 7 P0 · 2 P1 · 1 P2 | 5 `public.*` tables created without `ENABLE ROW LEVEL SECURITY` (`ARC-AI-014`) |
| `stackblitz-labs/bolt.diy` (`5b1f276`) | AI Builder | 49/100 (F) | 2 P0 · 4 P1 · 1 P2 | Tracked `.env.production` token (`ARC-AI-003`) + unauthed LLM routes (`ARC-AI-005`) |

## 2. What the 18 Deterministic Rules (`ARC-AI-001..018`) Catch

Instead of asking an LLM to guess whether code looks safe (which is slow, non-deterministic, and vulnerable to prompt injection itself), ArchRay evaluates three hard engineering dimensions locally:

- MCP & Agent Instruction Supply Chain (`ARC-AI-006..013`, `015`): Detects invisible Unicode tag / BiDi steganographic prompt injection inside `SKILL.md`, `CLAUDE.md`, and `.cursorrules` (`ARC-AI-008`), guardrail-override directives (`ARC-AI-009`), `--dangerously-skip-permissions` / `autoApprove: ["*"]` committed in repo configs (`ARC-AI-010`), credential-harvest + outbound-exfil co-occurrence (`ARC-AI-011`), unpinned `npx -y pkg` MCP servers (`ARC-AI-007`), and mutable `@main` remote script/Action refs (`ARC-AI-015`).
- Secrets, Auth & Database Exposure (`ARC-AI-001..005`, `014`, `016`): Masks hardcoded AI/cloud keys in memory before output (`Redaction-First`), catches `NEXT_PUBLIC_` / `VITE_` secret leaks, client-side `SUPABASE_SERVICE_ROLE_KEY` usage, wildcard CORS with credentials, unauthenticated paid LLM API routes, and cross-migration missing RLS.
- Agent Blast Radius (`ARC-AI-016..018`): Flags live production write fuses (`STRIPE_SECRET_KEY`, prod `DATABASE_URL`) sitting directly inside agent-readable `.env` files and ungated `terraform destroy --auto-approve` / `prisma migrate reset --force` scripts.

## 3. Lock Down Claude Code, Cursor & MCP Configs in 4 Steps

Run the same deterministic engine in your local coding agent via MCP and on every GitHub Pull Request:

1. Audit your working tree right now with `npx -y @archray/cli check --fail-on p0` (zero install footprint, zero source upload, exact `file:line` output).
2. Wire the read-only local MCP server (`npx -y @archray/mcp`) into `.mcp.json` or Claude Code so your coding agent calls `audit_ai_security` before opening a PR.
3. Pin every third-party MCP server in `.mcp.json` to an explicit semver (`@1.2.3`) and pin GitHub Actions / raw URLs to verified tags or 40-char commit SHAs.
4. Add `loofare/ArchRay@v0.8.0` to `.github/workflows/archray.yml` (and add an optional Pro/Team `ARCHRAY_API_KEY` for daily live MCP/Skill poison blocklists and signed HTML/PDF audit reports).

```sh
# 1) Instant local pre-ship gate (exits 1 on P0):
npx -y @archray/cli check --fail-on p0 --format sarif --report archray-report.html

# 2) Add to .mcp.json so Claude Code / Cursor self-audits before commit:
{
  "mcpServers": {
    "archray": {
      "command": "npx",
      "args": ["-y", "@archray/mcp"]
    }
  }
}
```

## Frequently Asked Questions

### Can a poisoned SKILL.md or CVE description hijack ArchRay itself during a scan?

No. `@archray/cli check` is 100% deterministic TypeScript/RegExp/SQL-state code with zero LLM evaluation in the scanning loop, enforces a strict Repo-Root Jail (skipping external symlinks and `~/.ssh` / `~/.claude`), and wraps external advisory text in untrusted-data boundaries.

### Why did my unit test files with fake API keys not lower my 0–100 security score?

ArchRay automatically classifies multi-language test and fixture paths (`*.test.ts`, `*_test.go`, `test_*.py`, `tests/`, `__mocks__/`) as 0-deduction `info` inventory by default; pass `--include-tests` only if you want test fixtures scored.

### What extra protection do Pro ($19/mo) and Team ($39/mo) add on top of the free CLI?

Free MIT includes all 18 local rules with unredacted `file:line` output. Pro and Team stream daily verified MCP/Skill rug-pull blocklists and OSV `MAL-*` malicious package feeds from `mcp.archray.dev` (with a 72h offline CI grace cache), automate multi-repo PR blocking, and unlock `--baseline` freezes plus signed audit reports.

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
