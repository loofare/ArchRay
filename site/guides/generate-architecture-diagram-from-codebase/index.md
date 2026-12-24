# Generate an Architecture Diagram From a Codebase

- **Canonical URL**: https://archray.dev/guides/generate-architecture-diagram-from-codebase/
- **Summary**: How to automatically generate an accurate, layered 3D and 2D architecture diagram directly from repository source code using ArchRay and AI coding agents.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Most diagram generators ask you to describe your architecture in a chat box. ArchRay flips the workflow: your coding agent inspects real source files first, cites paths, and compiles deterministic 3D/2D geometry offline.

To generate an architecture diagram directly from your codebase, install ArchRay into the repository root (`sh -s -- . all`), open a fresh AI coding session (Claude Code, Cursor, Codex, Pi, or Antigravity), and run `/archray`. Your agent maps real modules, edges, and flows into `.archray/graph.json`, then ArchRay validates and builds an offline `.archray/index.html` viewer.

## 1. The Four-Stage Source-to-Map Pipeline

Generating an architecture diagram from a codebase fails when an LLM tries to guess topology and hand-draw coordinates in one shot. ArchRay splits semantic reading from layout calculation:

- Stage 1 — Real Repo Inspection: Your AI coding agent reads package manifests, entrypoints, route tables, ORM schemas, and queue consumers.
- Stage 2 — Evidence-Backed JSON (`.archray/graph.json`): Every module declares a canonical `layer` (`L0–L9`), `kind`, `techStack`, and verified `sourcePaths`; unconfirmed guesses are quarantined.
- Stage 3 — Deterministic Validation & ELK Layout: TypeBox verifies unique IDs, flow step references, bilingual parity, and UTF-8 integrity before ELK computes non-overlapping coordinates.
- Stage 4 — Portable Offline Viewer (`.archray/index.html`): Emits a single HTML file working over `file://` with 3D Spatial Atrium, Isometric Flat, and 2D Bento views.

## 2. Step-by-Step Commands From Zero to First Map

Requirements are minimal: Node.js 20+, `curl`, and `tar` (Windows users run inside Git Bash or WSL). Nothing in your application `src/` or `package.json` is altered.

```sh
# 1. Install into target repo root (replace 'all' with claude, cursor, etc.):
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . all

# 2. Start a fresh AI session and run:
/archray

# 3. Slice specific layers offline without extra LLM calls:
./.archray/archray build .archray/graph.json --layers frontend,service,data --force
```

## 3. Real Repositories Tested End-to-End

ArchRay has been benchmarked across library, frontend SaaS, Express+Prisma backend, and 7,712-file monorepo codebases using real source files rather than synthetic stubs:

| Repository | Codebase Profile | Generated Graph Scale | Measured Highlights |
| --- | --- | --- | --- |
| calcom/cal.com (ae027bb) | 7,712 tracked files (Next.js + tRPC + Prisma monorepo) | 33 modules · 75 edges · 7 layers · 3 flows | 196ms Node ELK layout · 240ms first scene · 60fps orbit |
| FreshMart Commerce (Demo) | Modular monolith + BullMQ + Python AI + Postgres/ES | 16 modules · 19 edges · 5 layers · 1 flow | Exposes 6.2k LOC sync lock & Passport → Clerk diff |
| nextjs/saas-starter (6e33e58) | 43 source files (App Router + Drizzle/PG + Stripe) | 13 modules · 20 edges · 6 layers · 3 flows | 0.03s CLI build · 22 KB graph · 2.1 MB HTML |
| RealWorld Express API (30b68e1) | 49 files (Nx + Express + Prisma + Jest) | 10 modules · 18 edges · 4 layers · 3 flows | 0.03s build · detects hardcoded JWT_SECRET fallback |
| sindresorhus/p-limit (a8a6fbe) | Focused async concurrency utility library | 10 modules · 14 edges · 3 flows | 0.03s validate · 0.04s build · 2.1 MB HTML |

## Frequently Asked Questions

### Does ArchRay scan every single file into its own box on large repositories?

No. Generating thousands of file-level boxes creates unreadable graphs. ArchRay guides your coding agent to model architectural modules and subpackages with `parent` grouping, auto-collapsing 3+ child clusters with `+N` badges at overview zoom.

### Can I generate an architecture diagram for a library or CLI, not just web apps?

Yes. As verified on `sindresorhus/p-limit`, you only declare the architectural layers that actually exist in your repository and map public APIs, queues, contracts, and tooling accurately.

### How do I keep the diagram accurate as code evolves?

Commit `.archray/graph.json` alongside your code. After major refactors, re-run `/archray` in your coding agent to update modules and `sourcePaths`, then rebuild `.archray/index.html` locally.

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
