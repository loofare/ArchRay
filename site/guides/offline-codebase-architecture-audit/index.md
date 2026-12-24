# Offline Codebase Architecture Audit & Real Benchmarks

- **Canonical URL**: https://archray.dev/guides/offline-codebase-architecture-audit/
- **Summary**: How ArchRay maps 7,712-file monorepos (cal.com in 196ms) fully offline with zero source upload, measured vs estimate labels, and Windows UTF-8 safety.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Inspecting enterprise repositories requires two non-negotiable guarantees: private source never touches external diagram servers, and large monorepos do not collapse into unreadable spiderwebs.

ArchRay runs layout and single-file HTML compilation 100% locally inside `.archray/tool` with zero telemetry and zero code upload. On the real `calcom/cal.com` monorepo (7,712 tracked files), ArchRay distilled 33 architectural modules and 75 edges across 7 layers in a 196ms ELK layout, separating `measured` facts from `≈` estimates and enforcing UTF-8 without BOM.

## 1. Measured Real-Repository Benchmarks

Every benchmark below was tested against real repository code rather than synthetic toy stubs. Dense clusters auto-collapse with `+N` badges at overview zoom and expand on demand:

| Repository Tested | Scale & Modules | Layout & Build Performance | Verified Findings Highlight |
| --- | --- | --- | --- |
| calcom/cal.com (commit ae027bb) | 7,712 tracked files → 33 modules · 75 edges · 7 layers | 196ms Node ELK computeLayout · 240ms scene · 60fps orbit | Dense subpackages collapsed cleanly (+N) with ~17.1 MB JS heap |
| FreshMart Commerce (Live Sandbox) | 16 modules · 19 edges · 5 layers · 1 Checkout flow | Instant local single-file HTML | Identifies 6.2k LOC order lock hotspot & Passport → Clerk migration scenario |
| nextjs/saas-starter & RealWorld | 43–49 source files | 0.03s CLI build · 2.1 MB HTML | Maps App Router, Prisma & Stripe flows; flags JWT_SECRET fallback risk |
| sindresorhus/p-limit (a8a6fbe) | 10 modules · 14 edges · 3 flows | 0.03s validate · 0.04s build | Confirms ArchRay works cleanly on focused libraries without web layers |

## 2. Zero-Upload Privacy Boundary

Traditional SaaS diagram tools upload repository metadata or prompt payloads to hosted web renderers before returning SVG screenshots. ArchRay keeps the entire rendering pipeline offline:

- Zero telemetry & zero SaaS backend: archray.dev hosts only static marketing pages, documentation, schemas, and the FreshMart sandbox.
- Your AI coding session only reads files you authorize under your existing model provider policy.
- `.archray/index.html` embeds React, the 3D spatial & 2D Bento renderers, 167 vector tech logos, and the QR poster generator in one portable file that works over `file://` in air-gapped environments.
- Only explicit `./.archray/archray update` queries GitHub Releases read-only to check `latest.json` and verify SHA-256 (rejecting HTTPS-to-HTTP downgrade redirects).

## 3. Measured Facts vs ≈ Static Estimates & UTF-8 Safety

ArchRay forbids presenting guessed LLM numbers as live production telemetry. Schema fields explicitly annotate each metric’s `origin` (`measured` vs `estimated`, rendered with an `≈` indicator in the UI).

Starting in v0.6.0, ArchRay also hardens cross-platform CJK reliability: CLI validation detects `?` placeholder or `U+FFFD` replacement character corruption, supports decoding GB18030 and UTF-16 inputs cleanly, and requires UTF-8 without BOM output when coding agents write `.archray/graph.json` on Windows.

```sh
./.archray/archray validate .archray/graph.json
./.archray/archray build .archray/graph.json --force --no-open
# Open .archray/index.html -> Export unclipped full-bounds PNG (2x, 9000px cap) or offline QR poster
```

## Frequently Asked Questions

### Does ArchRay replace APM tools like Datadog, OpenTelemetry, or Prometheus?

No. ArchRay explicitly distinguishes static repository evidence from runtime monitoring. It inspects repository architecture, file dependencies, and migration options without deploying runtime agents.

### Why does the Health Overview panel distinguish measured vs ≈ metrics?

Exact values counted directly from files (like module file count or measured LOC) show verbatim; inferred or sampled complexity/risk heuristics display an `≈` prefix and provenance note so engineers know what to verify.

### How does unclipped PNG export avoid chopping off wide layers?

Instead of screenshotting only the current browser viewport, ArchRay re-projects the full 3D or 2D world-space bounding envelope (`getBBox()`) cleanly into an offscreen canvas at up to 2x resolution (9000px cap).

### What does `validate` check beyond JSON syntax?

TypeBox schema validation verifies globally unique node IDs, resolvable edge source/target endpoints, flow steps, bilingual locale coverage when multiple locales are declared, and UTF-8 encoding integrity (catching `???` corruption).

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
