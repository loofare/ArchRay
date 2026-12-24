# ArchRay vs Mermaid, Structurizr & Eraser

- **Canonical URL**: https://archray.dev/compare/mermaid-structurizr-eraser/
- **Summary**: Compare ArchRay, Mermaid, Structurizr, Eraser and Excalidraw on source truth, 196ms ELK layout, 66% CVE triage, and Open-Core pricing.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Each diagramming tool fits a different stage of engineering work: lightweight PR sketches, manual C4 governance, freehand whiteboarding, or source-verified codebase mapping.

Choose by concrete scenario: Need quick inline PR sequence sketches -> Choose Mermaid. Need formal hand-governed C4 models -> Choose Structurizr. Need cloud AI whiteboarding -> Choose Eraser. Need freehand greenfield sketching -> Choose Excalidraw. Need your AI coding agent to verify real source code (7,712 tracked files -> 33 modules, 75 edges, 7 layers in 196ms ELK local layout), filter 66% of dependency noise (5,025 dependencies -> 710 raw OSV matches -> 9 reachable P0), and deliver an offline single-file HTML map at $0 MIT forever free (Pro $19/mo or $149/yr) -> Choose ArchRay.

## Side-by-Side Architecture Tool Matrix

Generic AI diagram prompts ask one model to guess module names and pixel coordinates at once. ArchRay separates semantic source verification (done inside your coding agent) from deterministic geometric layout (done locally by ELK at 196ms on 7,712-file monorepos).

| Capability | ArchRay (v0.8.0) | Mermaid | Structurizr DSL | Eraser / DiagramGPT | Excalidraw / Draw.io |
| --- | --- | --- | --- | --- | --- |
| Source Evidence | Verified sourcePaths & file:line citations in graph.json | Manual / unverified text | Manual DSL declarations | Optional prompt upload / opaque | Manual shapes |
| Verified Monorepo Scale | calcom/cal.com: 7,712 tracked files -> 33 modules / 75 edges / 7 layers in 196ms ELK | Tangles past ~15 nodes | Manual or auto-layout per view | Cloud layout engine | Manual drag & align |
| AI Coding Integration | Native Skill + /archray for 5 AI hosts | Generic text generation | External DSL scripting | Web chat UI / IDE plugin | Manual or ad-hoc AI plugins |
| Layer Slicing & Filtering | L0–L9 single layers + comma combos w/ 1-hop context | Separate files required | Explicit view scopes in DSL | Single flat canvas per diagram | Separate pages / layers |
| Dependency Risk Triage | 66% noise filtered: 5,025 deps -> 710 raw OSV -> 9 reachable P0 | None | None | None | None |
| Tech Logos & Silhouettes | 167 embedded vector logos + semantic 3D shapes | Generic rectangles | Custom themes required | Built-in cloud icon library | Manual icon packs |
| Offline Privacy | Zero source upload · offline single-file HTML (file://) | Local via Markdown preview / CLI | Requires local Docker/Lite server or Cloud | Requires SaaS server | Local file or web storage |
| Open-Core Pricing | $0 MIT local forever free · Pro $19/mo ($149/yr) | MIT Open Source | Apache 2.0 DSL / paid Cloud tiers | Freemium SaaS subscription | Open source / freemium |

## Choose by Concrete Engineering Scenario

Picking a diagramming tool comes down to what inputs you already have and where the diagram must live:

- Need quick inline 5-step sequence diagrams inside PR descriptions or Markdown READMEs -> Choose Mermaid.
- Need enterprise-wide manually governed C4 System Context & Container models -> Choose Structurizr.
- Need hosted cloud diagramming with interactive team whiteboarding -> Choose Eraser.
- Need freehand brainstorming boxes when zero source code exists yet -> Choose Excalidraw.
- Need source-verified 3D/2D maps from real repos (7,712 tracked files -> 33 modules / 75 edges / 7 layers, 196ms deterministic ELK local layout), offline single-file HTML with zero source upload, plus 66% dependency noise filtering (5,025 dependencies -> 710 raw OSV matches -> 9 reachable P0) and Open-Core pricing ($0 MIT local forever free, Pro $19/mo or $149/yr) -> Choose ArchRay.

## Why Semantic Separation Matters Past 15 Nodes

When an LLM writes diagram syntax or raw SVG directly for a multi-service repository, edges are often guessed from folder names, client/queue/database layers collide on one plane, and every regeneration scrambles layout coordinates.

ArchRay keeps `.archray/graph.json` strictly semantic and schema-validated via TypeBox while ELK computes non-overlapping coordinates locally in milliseconds.

- Auditable provenance: metrics carry explicit `origin: "measured"` vs estimated (`≈`) markers instead of unverified guesses.
- Auto-collapsed hierarchy: dense subpackages collapse into `+N` badges at overview zoom while preserving parent/child drill-down.
- Zero upload guarantee: HTML outputs run locally over `file://` without calling external SaaS APIs.

## Try ArchRay on Your Own Repository in 30 Seconds

Install ArchRay cleanly into `.archray/tool` without modifying any application source files, then compare the interactive output directly against your existing diagrams.

```sh
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . all
# Inside a fresh coding agent session:
/archray
# Or slice specific layers after initial generation:
./.archray/archray build .archray/graph.json --layers frontend,backend,data --style blueprint --force
```

## Frequently Asked Questions

### Can ArchRay replace Mermaid inside Markdown pull requests?

They serve complementary jobs. Keep Mermaid for tiny inline PR sequence flows, and attach an ArchRay full-canvas PNG export or `.archray/index.html` artifact when reviewing whole-service architecture, cross-layer dependencies, or migration plans.

### Does ArchRay support C4-style hierarchical drill-down like Structurizr?

Yes. ArchRay Graph v2 models flat nodes with `parent` references so complex domains group cleanly, auto-collapse with `+N` badges at overview zoom, and expand interactively without writing C4 DSL by hand.

### Why does ArchRay produce both 3D Spatial Atrium and 2D Bento maps?

3D Spatial Atrium separates Client/Edge, Central Services, Async/AI Left Wing (-X), External SaaS Right Orbit (+X), and Data/Infra Plinth vertically so deep cross-layer paths stand out. Switching to 2D Bento flattens the exact same verified graph into clean print-ready containment boxes.

### Does ArchRay upload source code to archray.dev or any SaaS server?

Never. Analysis occurs exclusively inside the AI coding session you already authorize. CLI `build` runs offline and produces a self-contained HTML file that works over `file://`.

### How is ArchRay priced compared to hosted diagram tools?

The local CLI (18 AI/MCP/RLS rules), 3D/2D viewer, health scoring, and local Stdio MCP are $0 MIT open source and forever free for commercial internal use. Optional cloud Security Guard Pro ($19/mo or $149/yr, cancel anytime) and Team ($39/mo or $299/yr, up to 25 repos flat) add automated PR gates, live MCP/Skill poison feeds, and signed audit reports.

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
