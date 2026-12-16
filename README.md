<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/logo-mark-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/logo-mark-light.svg" />
  <img src="./docs/assets/readme/logo-mark-light.svg" alt="ArchRay" width="76" height="76" />
</picture>

<h1>ArchRay</h1>

<p><strong>See your real architecture. Catch real dependency risks.</strong><br />
Free, zero-upload 3D/2D architecture maps and health scores—paired with exposure-aware third-party vulnerability diagnosis and guardrailed AI repair commands.</p>

<p>
  <a href="https://github.com/loofare/ArchRay/releases/latest"><img src="https://img.shields.io/badge/version-v0.7.1-FFC93C?style=flat-square&labelColor=17130C" alt="Version v0.7.1" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-3CCB9A?style=flat-square&labelColor=17130C" alt="License MIT" /></a>
  <a href="https://www.npmjs.com/package/@archray/mcp"><img src="https://img.shields.io/npm/v/@archray/mcp?style=flat-square&label=npm%20%40archray%2Fmcp&labelColor=17130C&color=4AA8FF" alt="npm @archray/mcp" /></a>
  <a href="https://glama.ai/mcp/servers/loofare/ArchRay"><img src="https://img.shields.io/badge/MCP-Registry%20%2B%20Glama-2563EB?style=flat-square&labelColor=17130C" alt="MCP Registry & Glama" /></a>
  <a href="https://archray.dev/"><img src="https://img.shields.io/badge/website-archray.dev-FFC93C?style=flat-square&labelColor=17130C" alt="archray.dev" /></a>
</p>

<p>
  <strong>English</strong> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="https://archray.dev/ja/">日本語</a> ·
  <a href="https://archray.dev/ko/">한국어</a> ·
  <a href="https://archray.dev/de/">Deutsch</a> ·
  <a href="https://archray.dev/es/">Español</a>
</p>

<p>
  <a href="https://archray.dev/">Website</a> ·
  <a href="https://archray.dev/demo">Live 3D Sandbox</a> ·
  <a href="https://archray.dev/guides/">Guides</a> ·
  <a href="https://archray.dev/advisories/">Security Advisories (23 verified)</a> ·
  <a href="https://archray.dev/pro/">Pro &amp; Pricing</a> ·
  <a href="https://archray.dev/compare/mermaid-structurizr-eraser/">Compare Tools</a>
</p>

<br />

<a href="https://archray.dev/demo">
  <img src="./docs/assets/readme/screenshots/demo-3d-en.png" alt="ArchRay 3D Spatial Atrium Live Demo — FreshMart Commerce (5 layers, 16 modules, 19 directed edges)" width="100%" />
</a>

<p><sub>Captured live from <a href="https://archray.dev/demo">archray.dev/demo</a>: interactive 3D Spatial Atrium, 2D Bento map, Health Hotspots, and Replaceability views—click to explore live.</sub></p>

</div>

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-loofare-archray-08495a1f/badge.svg)](https://www.tensorblock.co/mcp/servers/github-loofare-archray-08495a1f)

---

## Three Core Pillars — One Local-First Workflow

<table>
  <tr>
    <td width="33%" valign="top">
      <p><img src="./docs/assets/readme/icons/ic-layers.svg" alt="" width="20" height="20" align="absmiddle" /> &nbsp;<strong>1. 3D / 2D Architecture Maps</strong><br /><code>FREE · MIT COMMERCIAL OK</code></p>
      <p>Deterministic ELK port routing renders real repository structure into a zero-network single-file <code>.archray/index.html</code> with <code>file:line</code> source evidence and <strong>167 embedded tech icons</strong>.</p>
    </td>
    <td width="33%" valign="top">
      <p><img src="./docs/assets/readme/icons/ic-health.svg" alt="" width="20" height="20" align="absmiddle" /> &nbsp;<strong>2. Health Score &amp; Replaceability</strong><br /><code>FREE · MIT COMMERCIAL OK</code></p>
      <p>0–100 architecture health scoring separates direct measurements (<code>measured</code>) from static estimates (<code>≈</code>), highlights coupling hotspots, and generates copyable AI migration prompts.</p>
    </td>
    <td width="34%" valign="top">
      <p><img src="./docs/assets/readme/icons/ic-evidence.svg" alt="" width="20" height="20" align="absmiddle" /> &nbsp;<strong>3. Third-Party Security Guard</strong><br /><code>CORE · PRO GUARD</code></p>
      <p>Silences <strong>66% of dependency alert noise</strong> by mapping packages onto real exposure layers (5,025 deps → 710 raw findings → 9 reachable P0s), delivering bounded AI patch packs with zero auto-push.</p>
    </td>
  </tr>
</table>

---

## How It Works: Separating Semantics from Deterministic Layout

LLMs excel at reading repository structure and control flow—but collapse into crossed edges when hand-authoring SVG coordinates or raw diagrams. ArchRay decouples semantic extraction from deterministic layout math:

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/pipeline-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/pipeline-en-light.svg" />
    <img src="./docs/assets/readme/pipeline-en-light.svg" alt="ArchRay 4-stage pipeline: Real Source Repo -> AI Coding Agent (/archray) -> Deterministic ELK -> Offline Single HTML" width="100%" />
  </picture>
</div>

---

## View Gallery: Four Inspection Lenses on One Verified Graph

Analyze source once into `.archray/graph.json`, then switch projections, health diagnostics, and shareable exports with zero extra LLM calls:

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://archray.dev/demo?locale=en&projection=2d&lens=topology">
        <img src="./docs/assets/readme/screenshots/demo-2d-en.png" alt="ArchRay 2D Bento Map View" width="100%" />
      </a>
      <br />
      <strong>2D Bento Map</strong><br />
      <sub>L0–L4 deterministic containment layers, adaptive reflow &amp; live minimap</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://archray.dev/demo?locale=en&projection=3d&lens=health">
        <img src="./docs/assets/readme/screenshots/demo-health-en.png" alt="ArchRay Health Hotspots Lens" width="100%" />
      </a>
      <br />
      <strong>Health Hotspots Lens</strong><br />
      <sub>Highlights critical hotspots (6.2k LOC sync lock) with measured vs <code>≈</code> labels</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <a href="https://archray.dev/demo?locale=en&projection=3d&lens=replaceability">
        <img src="./docs/assets/readme/screenshots/demo-replace-en.png" alt="ArchRay Replaceability & AI Migration Prompts" width="100%" />
      </a>
      <br />
      <strong>Replaceability &amp; Migration Prompts</strong><br />
      <sub>Compare Passport → Clerk / Keycloak options with downstream impact preview</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <a href="https://archray.dev/advisories/">
        <img src="./site/share-en.png" alt="ArchRay Unclipped PNG Export & Offline QR Poster" width="100%" />
      </a>
      <br />
      <strong>Unclipped PNG &amp; Offline QR Poster</strong><br />
      <sub>Full world-bounds PNG projection &amp; zero-network QR cards for team handoffs</sub>
    </td>
  </tr>
</table>

---

## 1. 30-Second Install & First Map

> **Requirements**: Node.js 20+, `curl`, and `tar` (on Windows, run inside Git Bash or WSL; emits `.archray\archray.cmd`).

### Option A — Instant MCP Server (`npx`, zero install)

```json
{
  "mcpServers": {
    "archray": {
      "command": "npx",
      "args": ["-y", "@archray/mcp"]
    }
  }
}
```

### Option B — Full Local CLI & Slash-Command Skill in Repository Root

```sh
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . claude
```

Replace `claude` with your AI host (comma-separated lists like `claude,cursor` or `all` are supported):

| AI Host | Argument | Session Trigger | Host Files Written |
|---|---|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/claude.svg" /><img src="./docs/assets/readme/icons/claude.svg" alt="Claude Code" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Claude Code** | `claude` | `/archray`, `/archray:frontend`, … | `.claude/skills/archray/`, `.claude/commands/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/cursor-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/icons/cursor-light.svg" /><img src="./docs/assets/readme/icons/cursor-light.svg" alt="Cursor" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Cursor** | `cursor` | `/archray`, `/archray-frontend`, … | `.cursor/rules/archray.mdc`, `.cursor/commands/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/antigravity.svg" /><img src="./docs/assets/readme/icons/antigravity.svg" alt="Antigravity" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Antigravity** | `antigravity` | `/archray` or Skill trigger | `.agent/skills/archray/`, `.agent/commands/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/pi.svg" /><img src="./docs/assets/readme/icons/pi.svg" alt="Pi" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Pi** | `pi` | `/archray`, `/archray-frontend`, `/skill:archray` | `.agents/skills/archray/`, `.pi/prompts/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/codex-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/icons/codex-light.svg" /><img src="./docs/assets/readme/icons/codex-light.svg" alt="Codex" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Codex** | `codex` | `$archray` or `/skills` | `.agents/skills/archray/SKILL.md` |

<details>
<summary>Prefer letting your AI coding assistant run setup? Paste this prompt</summary>

```text
Download https://github.com/loofare/ArchRay/releases/latest/download/install.sh to a temporary file, verify it succeeded, and run `sh <temp-file> . claude` from this repo root (replace claude with your host).
```

</details>

### Generate Your First Map

1. Open a fresh AI coding session in the repository.
2. Run `/archray` (`$archray` on Codex), or ask: **“Use archray to inspect source code and build a 3D map”**.
3. Open `.archray/index.html` directly in any browser.

---

## 2. Local & Remote MCP Server + Architecture-Aware Security Audit

ArchRay ships a zero-dependency **Local Stdio MCP Server** (`@archray/mcp` / `archray mcp`) and deterministic dependency/middleware scanner—giving coding agents real blast radius (`impactOf`) and exposure-aware security triage without uploading source code:

| MCP Tool | Purpose |
|---|---|
| `get_architecture` | Read `.archray/graph.json` or cold-start a deterministic `measured` skeleton graph |
| `get_impact` | Compute deterministic blast radius (`direct`, `upstream`, `mustKeep`, `flows`) by module or file path |
| `list_structure_issues` | Surface architecture health hotspots and lock-in risk with `file:line` evidence |
| `audit_dependencies` | Scan npm / pnpm / yarn, PyPI, and Docker middleware; triage P0 / P1 / P2 by layer exposure |
| `render_diagram` | Build an offline `.archray/index.html` and focus a module via `?select=<module_id>` |

**MCP Registry, Directory & Hosted Endpoint:**

[![ArchRay MCP server](https://glama.ai/mcp/servers/loofare/ArchRay/badges/score.svg)](https://glama.ai/mcp/servers/loofare/ArchRay)

- **npm**: [`@archray/mcp`](https://www.npmjs.com/package/@archray/mcp) (`npx -y @archray/mcp`)
- **Official MCP Registry**: `io.github.loofare/archray`
- **Glama**: [Server & Score](https://glama.ai/mcp/servers/loofare/ArchRay) · [MCP Inspector](https://glama.ai/mcp/inspector) · [Glama Connector](https://glama.ai/mcp/connectors/io.github.loofare/archray)
- **Hosted Remote HTTP MCP**: `https://mcp.archray.dev/mcp` (public catalog free; pass `ARCHRAY_HUB_KEY` for Pro playbooks & AI repair packs)
- **Live Verified Advisories**: [archray.dev/advisories](https://archray.dev/advisories/) (23 verified high-severity advisories across npm, PyPI & Docker, synced daily from 7 official security feeds)

**Local Security CLI Commands:**

```sh
./.archray/archray scan .                                      # Deterministic lockfile + Docker middleware scan
./.archray/archray audit . --offline                           # Architecture-aware P0/P1/P2 triage
./.archray/archray audit . --advisory ARC-2026-0110 --prompt   # Render local AI upgrade pack with real blast radius
./.archray/archray mcp                                         # Start Local Stdio MCP server
```

**5-Line GitHub Marketplace Action (Zero Source Upload):**

Add the root [`action.yml`](action.yml) (published on GitHub Marketplace; legacy subpath [`actions/sbom-sync/`](actions/sbom-sync/action.yml) remains supported) to sync sanitized public package versions with strict `standard` / `strict` privacy allowlists—zero source code, file paths, `.env`, or private scoped package names ever leave your runner:

```yaml
- uses: loofare/ArchRay@v0.7.1
  with:
    api-key: ${{ secrets.ARCHRAY_API_KEY }}
    project-name: ${{ github.repository }}
```

---

## 3. Open-Core Boundary & Security Guard Plans

The local ArchRay CLI, 3D/2D viewer, health scoring, and local Stdio MCP are **MIT-licensed and free forever for commercial internal use**. Hosted vulnerability intelligence, curated upgrade playbooks, daily automated SBOM patrols, and guardrailed AI repair packs are offered via optional cloud plans:

| Plan | Price | What's Included |
|---|---|---|
| **Free (MIT)** | **`$0` forever** | Local 3D/2D viewer & health score · Local Stdio MCP & CLI audit · Public advisories catalog · 1 trial project weekly digest |
| **Security Guard Pro** | **`$49/yr` Early Bird** *(or `$9/mo`)* | Up to **5 guarded repositories** · Instant P0 email + weekly P1 patrol · Remote MCP upgrade playbooks & guardrailed AI repair packs · Slack / Feishu / DingTalk webhooks |
| **Team & Enterprise** | **`$249/yr`** *(or `$29/mo`; 50+ custom)* | Up to **25 guarded repositories** · 5-line CI SBOM sync · Strict zero-metadata privacy mode · Shared team keys & priority triage · Optional private hub |

- Subscribe or compare plans: [archray.dev/pro](https://archray.dev/pro/) (instant API key delivered by email right after Stripe checkout · 14-day no-questions-asked refund guarantee).
- Compliance & billing: [Terms](https://archray.dev/legal/terms/) · [Privacy](https://archray.dev/legal/privacy/) · [Refund Policy](https://archray.dev/legal/refund/) · Contact: `pro@archray.dev`.

---

## 4. L0–L9 Spatial Layers & Instant Slicing

Once `.archray/graph.json` is generated, slice any single layer or comma-separated cross-layer path on demand—direct one-hop neighbors remain softly dimmed for context:

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/layers-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/layers-en-light.svg" />
    <img src="./docs/assets/readme/layers-en-light.svg" alt="ArchRay L0-L9 Spatial 4-Quadrant Zoning & CLI Layer Slicing" width="100%" />
  </picture>
</div>

| Goal | Slash Command / Args | What It Focuses |
|---|---|---|
| **View All (Default)** | `/archray` or `/archray:full` | All 10 architectural layers (`L0–L9`) |
| **Frontend** | `/archray:frontend` or `/archray frontend` | `L0 client` web apps, mobile & UI surfaces |
| **Backend + Async** | `/archray:backend` or `/archray backend` | `L3 service` domain APIs + `L4 async` queues/workers |
| **Data & Storage** | `/archray:data` or `/archray data` | `L5 data` SQL databases, Redis caches, search & S3 |
| **Network & Edge** | `/archray:network` or `/archray network` | `L1 edge` + `L2 gateway` CDN, WAF & ingress |
| **Security & Auth** | `/archray:security` or `/archray security` | `L2 gateway` OAuth/OIDC, JWT guards & rate limits |
| **Cross-Layer Combos** | `/archray frontend,backend`<br>`/archray backend,data`<br>`/archray ai,async,data` | Combine any layers with commas (EN & ZH aliases work) |
| **Theme & Locale** | `--style blueprint --lang en` | Themes: `tech` / `blueprint` / `glass` / `paper` |
| **Update / Uninstall** | `/archray update` / `/archray uninstall` | Safely keeps `graph.json`, `view.json`, and HTML |

---

## 5. Verified Monorepo Benchmarks & CLI Maintenance

Tested on real engineering repositories—confirming non-overlapping ELK layouts, `+N` auto-collapsing on dense monorepos, and UTF-8 without BOM enforcement:

| Benchmark Repository | Scale & Topology | Build / Layout Speed | Verified Highlights |
|---|---|---|---|
| **calcom/cal.com** (`ae027bb`) | `7,712` tracked files → `33` modules · `75` edges · `7` layers | **`196ms`** Node ELK layout | Dense packages fold (`+N`), 60fps 3D orbit |
| **FreshMart Commerce** (Live Demo) | `16` modules · `19` edges · `5` layers · Checkout flow | Instant single-file HTML | Surfaces 6.2k LOC lock hotspot & Clerk migration plan |
| **SaaS Starter & RealWorld** | `43–49` source files | **`0.03s`** CLI build | Maps App Router/Prisma/Stripe, flags `JWT_SECRET` fallback |

```sh
./.archray/archray doctor                                      # Check packaged assets & Node version
./.archray/archray validate .archray/graph.json                # Validate TypeBox schema, locales & UTF-8
./.archray/archray build .archray/graph.json --force --no-open # Rebuild single-file offline HTML
./.archray/archray update --check && ./.archray/archray update # Verify SHA-256 & update cleanly
./.archray/archray uninstall --dry-run                         # Preview clean removal
```

---

## 6. Privacy & Honest Boundaries

> [!NOTE]
> **100% Local · Zero Source Upload · Verifiable Provenance**
>
> - ArchRay CLI and generated `.archray/index.html` views run completely offline over `file://`; source code, file paths, `.env`, and secrets never leave your machine.
> - Not a live APM agent; `sourcePaths`, health findings, and replacement candidates are static review evidence to verify against source code.
> - Cloud Security Guard (opt-in) accepts sanitized package manifests (`ecosystem`, `name`, `version`, and optional exposure metadata) only and strictly rejects any payload containing code, file paths, or secrets.

See [Host Compatibility](docs/host-compatibility.md) · [Changelog](docs/changelog.md) · [Guides](https://archray.dev/guides/) · [Compare Tools](https://archray.dev/compare/mermaid-structurizr-eraser/) · [NOTICE](NOTICE) · [MIT License](LICENSE) · [archray.dev](https://archray.dev).
