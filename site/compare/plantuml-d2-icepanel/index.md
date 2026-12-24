# ArchRay vs PlantUML, D2 & IcePanel

- **Canonical URL**: https://archray.dev/compare/plantuml-d2-icepanel/
- **Summary**: Compare ArchRay, PlantUML, D2 and IcePanel on source extraction, 196ms ELK layout, 66% CVE triage, offline HTML delivery and Open-Core pricing.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

PlantUML and D2 give crisp hand-written syntax, while IcePanel hosts collaborative C4 models. Here is how each fits alongside source-backed ArchRay maps.

Choose by concrete scenario: Need CI UML or .puml specification docs -> Choose PlantUML. Need clean hand-written declarative system diagrams -> Choose D2. Need a hosted multi-team C4 modeling registry -> Choose IcePanel. Need source-backed 3D/2D maps from real code (7,712 tracked files -> 33 modules / 75 edges / 7 layers in 196ms ELK local layout), zero source upload offline HTML, 66% CVE noise filtering (5,025 deps -> 710 OSV -> 9 reachable P0), and $0 MIT local forever free (Pro $19/mo or $149/yr) -> Choose ArchRay.

## Feature Matrix: ArchRay vs PlantUML vs D2 vs IcePanel

PlantUML, D2, and IcePanel solve hand-authored documentation and collaborative C4 modeling from distinct angles. ArchRay focuses on source-code extraction and deterministic offline maps so views reflect real repository files.

| Dimension | ArchRay (v0.8.0) | PlantUML / C4-PlantUML | D2 (Terrastruct) | IcePanel |
| --- | --- | --- | --- | --- |
| Primary Input | AI agent reads real source into Graph v2 JSON | Hand-authored .puml text DSL | Hand-authored .d2 text DSL | Hosted visual C4 editor |
| Verified Monorepo Scale | calcom/cal.com: 7,712 tracked files -> 33 modules / 75 edges / 7 layers in 196ms ELK | Graphviz dot/Smetana per file | Dagre / ELK / TALA per script | Manual canvas + auto-assist |
| Source File Citations | Built-in sourcePaths & file:line evidence | Optional manual URL links | Optional manual links | Manual repo links / sync integrations |
| Interactive Layer Slicing | L0–L9 single & comma combos + 1-hop dimming | Separate .puml files | Separate layers/scenarios in DSL | Interactive C4 zoom levels |
| Dependency Risk Triage | 66% noise filtered: 5,025 deps -> 710 OSV -> 9 reachable P0 | None | None | None |
| Runtime Dependencies | Node.js 20+ CLI -> offline single-file HTML | Java + Graphviz (or server) | Go CLI binary / SVG export | Cloud SaaS web app |
| Data Residency | Zero source upload · 100% local files (.archray/) | Local or public PlantUML server | Local CLI or Terrastruct Cloud | Hosted SaaS (enterprise tiers) |
| Open-Core Pricing | $0 MIT local forever free · Pro $19/mo ($149/yr) | GPL / EPL / MIT variants | MPL-2.0 (TALA paid) | Freemium / Paid per editor |

## Choose by Concrete Engineering Scenario

Matching the tool to your actual input avoids forcing a specification DSL or SaaS editor into the wrong job:

- Need formal UML sequence, class, or component specs inside Java/CI doc pipelines -> Choose PlantUML.
- Need readable hand-authored declarative system sketches with SVG/PNG CLI output -> Choose D2.
- Need a hosted multi-team C4 architecture registry maintained over months -> Choose IcePanel.
- Need fast hand-drawn early whiteboarding before code exists -> Choose Excalidraw (or Mermaid for tiny PR markdown blocks).
- Need real-code 3D/2D architecture maps (calcom/cal.com 7,712 tracked files -> 33 modules / 75 edges / 7 layers, 196ms ELK local layout), offline single-file HTML with zero source upload, 66% CVE noise filtering (5,025 dependencies -> 710 raw OSV matches -> 9 reachable P0), and Open-Core pricing ($0 MIT local forever free, Pro $19/mo or $149/yr) -> Choose ArchRay.

## Generate a Local 2D Bento + 3D Map Alongside Your Docs

You do not need to rip out PlantUML or D2 documentation to adopt ArchRay—keep `.archray/` scoped in the repository root and export full-bounds PNGs whenever docs need an updated system view.

```sh
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . claude
# After /archray builds .archray/graph.json:
./.archray/archray build .archray/graph.json --style paper --force --no-open
```

## Frequently Asked Questions

### Can ArchRay export clean 2D flat boxes similar to D2 or C4-PlantUML?

Yes. Every ArchRay HTML viewer includes both `3D Spatial Atrium` and `2D Bento Map` projections on the top bar, plus a high-contrast `paper` theme tailored for documentation and printing.

### Does ArchRay require Java or Graphviz like PlantUML?

No. ArchRay bundles ELK in pure JavaScript/TypeScript inside `.archray/tool` and requires only Node.js 20+.

### How does ArchRay keep diagrams from going stale compared to IcePanel?

Every node records repository `sourcePaths`. When modules change, you re-run `/archray` in your coding agent to re-verify paths against current source rather than manually dragging stale SaaS boxes.

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
