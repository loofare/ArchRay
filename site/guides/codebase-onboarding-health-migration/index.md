# Codebase Onboarding, Health Hotspots & Migration Planning

- **Canonical URL**: https://archray.dev/guides/codebase-onboarding-health-migration/
- **Summary**: Use ArchRay Topology, Health Hotspots, and Replaceability lenses to onboard onto unfamiliar repositories, audit coupling risks, and plan migrations.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Understanding a new or legacy repository requires more than boxes and arrows—you need to see execution flows, coupling hotspots with verified line counts, and realistic replacement paths.

ArchRay equips one `.archray/graph.json` with three analytical lenses: **Topology** (L0–L9 layers and Flows), **Health Hotspots** (separating `measured` metrics from `≈` static estimates), and **Replaceability** (effort/risk diff preview plus copyable AI migration prompts). Inspect them interactively in `/demo` or on your own repo.

## 1. Three Diagnostic Lenses on One Verified Graph

When onboarding onto an unfamiliar codebase, engineers answer three questions in sequence: "How does traffic flow?", "Where is the tech debt or risk?", and "What can we safely swap or modernize?" ArchRay maps all three onto the exact same verified topology:

| Lens | Primary Signal | Provenance & Guardrail |
| --- | --- | --- |
| Topology | L0–L9 spatial layers, `+N` grouped subpackages, and step-by-step Flows | Every node links to repository `sourcePaths`; unverified claims are isolated |
| Health Hotspots | Draggable Health Overview score, layer health breakdown, and critical/warn hotspots | Distinguishes `origin: "measured"` (verbatim) from `estimated` (`≈` prefix) |
| Replaceability | High/medium/low replaceability rating, lock-in notes, drop-in/managed options, and diff preview | Read-only scenario preview; new target IDs never fabricate current-source prompts |

## 2. Real Hotspots & Security Findings Surfaced in Practice

Because coding agents inspect actual implementation files rather than README marketing prose, ArchRay surfaces concrete architectural risks directly inside the graph:

- FreshMart `order.service.ts` (`6,200` LOC, `measured`): Flagged as a critical hotspot because synchronous stock reservation and payment calls couple checkout latency directly to downstream adapters.
- FreshMart `Recommender` & `Elasticsearch`: Flagged with `warn` severity for uncached per-request embedding calls and `<15%` cluster utilization.
- RealWorld Express API (`30b68e1`): Flagged a `critical` finding on `Auth & JWT` after reading the real fallback secret literal `superSecret` when `JWT_SECRET` is unset.

## 3. Previewing Migrations & Handing Off Artifacts

Under the Replaceability lens, modules annotated with `alternatives` let architects compare `drop-in` OSS alternatives (e.g., Redis → Valkey/Dragonfly, Passport → Keycloak) against `managed` options (e.g., Passport → Clerk) before writing a line of refactor code:

```sh
# Jump straight to Health or Replaceability via URL params or CLI view:
https://archray.dev/demo?projection=3d&lens=health
https://archray.dev/demo?projection=3d&lens=replaceability

# Locally slice backend + data with Blueprint styling:
./.archray/archray build .archray/graph.json --layers service,data --style blueprint --force
```

## Frequently Asked Questions

### Why does the Health Overview score carry an ≈ indicator?

ArchRay separates directly counted facts (`origin: "measured"`, such as file/LOC counts) from heuristic complexity or health scoring (`origin: "estimated"`, prefixed with `≈`) so teams never confuse static source review with live APM telemetry.

### Does previewing a Clerk or Keycloak replacement modify my source code?

No. Scenario previews run purely in memory on a cloned view of `graph.json`. You review downstream edge impact first, then optionally copy the generated migration prompt back into your coding agent.

### Can I save a specific camera angle and lens state for onboarding teammates?

Yes. Export `view.json` from the viewer top bar to save camera position, zoom, rotation, active lens, selected layers, and theme, or export an unclipped full-bounds PNG / offline QR share poster.

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
