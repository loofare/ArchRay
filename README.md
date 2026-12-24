<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/logo-mark-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/logo-mark-light.svg" />
  <img src="./docs/assets/readme/logo-mark-light.svg" alt="ArchRay" width="76" height="76" />
</picture>

<h1>ArchRay</h1>

<p><strong>Ship AI-built code without exposed data or poisoned skills.</strong><br />
100% zero-upload PR security gate &amp; deterministic CLI: catch unguarded Supabase RLS, leaked keys, poisoned MCP/Skill plugins, and reachable dependency CVEs in one command—cutting 66% alert noise with offline 3D/2D architecture maps included.</p>

<p>
  <a href="https://github.com/loofare/ArchRay/releases/latest"><img src="https://img.shields.io/badge/version-v0.8.0-FFC93C?style=flat-square&labelColor=17130C" alt="Version v0.8.0" /></a>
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
  <a href="https://archray.dev/advisories/">Security Advisories (23 verified)</a> ·
  <a href="https://archray.dev/pro/">Pro &amp; Pricing</a> ·
  <a href="https://archray.dev/demo">Live 3D Sandbox</a> ·
  <a href="https://archray.dev/guides/">Guides</a> ·
  <a href="https://archray.dev/compare/mermaid-structurizr-eraser/">Compare Tools</a>
</p>

</div>

---

## 1. One-Command PR Security Gate (Zero Source Upload · Zero CI LLM Key)

Run the deterministic scanner locally or in CI with unredacted `file:line` output, SARIF 2.1.0, `--baseline` legacy-debt freezing, and signed print-to-PDF HTML audit reports:

```sh
# 1. Instant PR / pre-launch check (exits 1 on P0 blockers)
npx -y @archray/cli check . --fail-on p0

# 2. Freeze existing legacy findings, block only newly introduced P0s, and emit signed report + SARIF
npx -y @archray/cli check . --save-baseline .archray/baseline.json --fail-on none
npx -y @archray/cli check . --baseline .archray/baseline.json --fail-on p0 --format sarif --report archray-report.html

# 3. Pre-flight vet an untrusted Skill / MCP server before installing
npx -y @archray/cli vet ./some-skill-or-mcp
```

**Zero-LLM-Key GitHub Marketplace Action (`action.yml`):**

```yaml
- uses: loofare/ArchRay@v0.8.0
  with:
    mode: check
    fail-on: p0
    baseline-file: .archray/baseline.json
    sarif-file: archray-results.sarif
    report-file: archray-report.html
    api-key: ${{ secrets.ARCHRAY_API_KEY }} # optional: unlocks live threat intel + 72h offline CI grace
```

> Legacy subpath [`actions/sbom-sync/`](actions/sbom-sync/action.yml) remains supported.

---

## 2. 18 Deterministic AI/MCP/RLS Rules + Real-Repo Benchmark

ArchRay combines **18 zero-LLM deterministic rules (`ARC-AI-001..018`)** with **architecture-layer reachability filtering** (`5,025` dependency instances → **66% noise silenced** → `9` public-reachable P0s):

- **AI & Backend Blind Spots (`ARC-AI-001..007, 014–015`)**: Cross-migration Supabase RLS replay (`CREATE TABLE` without `ENABLE ROW LEVEL SECURITY`), hardcoded secrets / `.env.production` tracked in git, wildcard CORS + `credentials: true`, unauthenticated LLM endpoints.
- **MCP & Skill Supply-Chain Poisoning (`ARC-AI-008..013`)**: Hidden Unicode Tag (`U+E0000..E007F`) & Bidi (`U+202E`) steganography, unpinned `*` MCP versions, unpinned remote instructions (`curl | sh`, unpinned commit SHAs), credential exfiltration (`~/.ssh`, `~/.claude`, `~/.cursor`).
- **Static Blast Radius (`ARC-AI-016..018`)**: Production write-credential fuses, ungated destructive scripts, missing workspace guardrails (`.cursorignore`, `.aiignore`), with **Redaction-First** memory masking and **Repo-Root Jail** enforcement.

**Batch-1 Offline Benchmark Highlights (19 Popular AI / MCP Repos · Zero LLM Key):**

| Repository | Score | P0 | P1 | Verified Real-World Findings |
|---|---|---|---|---|
| `supabase-community/supabase-mcp` | **100/100 (A)** | 0 | 0 | Clean baseline |
| `github/github-mcp-server` | **97/100 (A)** | 0 | 0 | Test fixtures cleanly excluded from P0 noise |
| `firecrawl/firecrawl-mcp-server` | **59/100 (F)** | 1 | 0 | `P0 ARC-AI-005` (`src/mcp/runtime.ts:1020`, CORS `*` + credentials) |
| `vercel/ai-chatbot` | **57/100 (F)** | 7 | 2 | `P0 ARC-AI-014` (`lib/db/migrations/0000_initial.sql`, RLS disabled) |
| `browser-use/browser-use` | **59/100 (F)** | 3 | 0 | `P0 ARC-AI-008` / `ARC-AI-013` |
| `stackblitz-labs/bolt.diy` | **49/100 (F)** | 2 | 4 | `P0 ARC-AI-001` (`.env.example:32`) + `P0 ARC-AI-003` (`.env.production:141`) |

---

## 3. Open-Core Pricing: `$0` MIT Base · `$19/mo` Pro · `$39/mo` Team

Local `@archray/cli`, unredacted `file:line` output, 3D/2D architecture maps, health scoring, and local Stdio MCP are **MIT-licensed and free forever for commercial internal use**:

| Plan | Price | What's Included |
|---|---|---|
| **Free (MIT)** | **`$0` forever** | Unredacted `file:line` CLI `check` (18 baseline rules) · SARIF 2.1.0 output · Offline 3D/2D viewer & health score · Local Stdio MCP (6 tools) · 1 trial project weekly digest |
| **Security Guard Pro** | **`$19/mo`** *(or **`$149/yr`**, `$0.41/day`)* | Up to **5 guarded repositories** · Fresh cloud threat intel + MCP/Skill poison feeds · **72h offline CI grace** & signed HTML/PDF audit reports · Instant P0 email + Slack / Feishu / DingTalk webhooks |
| **Team & Enterprise** | **`$39/mo`** *(or **`$299/yr`**, 25 repos flat)* | Up to **25 guarded repos flat (no per-seat tax)** · `--baseline` legacy-debt freeze + signed audit pack · PR-blocking GitHub Action + SBOM sync · Strict zero-metadata mode · Shared team keys |

- **Cancel-Anytime Billing**: Stripe auto-renewing subscriptions (cards / Apple Pay / Google Pay; `$19/mo` or `$149/yr` Pro · `$39/mo` or `$299/yr` Team) · 14-day no-questions-asked refund: [archray.dev/pro](https://archray.dev/pro/).
- Compliance & billing: [Terms](https://archray.dev/legal/terms/) · [Privacy](https://archray.dev/legal/privacy/) · [Refund Policy](https://archray.dev/legal/refund/) · Contact: `pro@archray.dev`.

---

## 4. Local & Remote MCP Server + Daily Verified Advisories

ArchRay ships a zero-dependency **Local Stdio MCP Server** (`@archray/mcp` / `archray mcp`) so coding agents get real blast radius (`impactOf`) and exposure-aware security triage without uploading source code:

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

| MCP Tool | Purpose |
|---|---|
| `get_architecture` | Read `.archray/graph.json` or cold-start a deterministic `measured` skeleton graph |
| `get_impact` | Compute deterministic blast radius (`direct`, `upstream`, `mustKeep`, `flows`) by module or file path |
| `list_structure_issues` | Surface architecture health hotspots and lock-in risk with `file:line` evidence |
| `audit_dependencies` | Scan npm / pnpm / yarn, PyPI, and Docker middleware; triage P0 / P1 / P2 by layer exposure |
| `audit_ai_security` | Run 18 deterministic AI/MCP/RLS/Blast-Radius rules (`ARC-AI-001..018`) with Redaction-First & Repo-Root Jail |
| `render_diagram` | Build an offline `.archray/index.html` and focus a module via `?select=<module_id>` |

[![ArchRay MCP server](https://glama.ai/mcp/servers/loofare/ArchRay/badges/score.svg)](https://glama.ai/mcp/servers/loofare/ArchRay)

- **npm**: [`@archray/mcp`](https://www.npmjs.com/package/@archray/mcp) (`npx -y @archray/mcp`) · **Official MCP Registry**: `io.github.loofare/archray`
- **Glama**: [Server & Score](https://glama.ai/mcp/servers/loofare/ArchRay) · [MCP Inspector](https://glama.ai/mcp/inspector) · [Glama Connector](https://glama.ai/mcp/connectors/io.github.loofare/archray)
- **Hosted Remote HTTP MCP**: `https://mcp.archray.dev/mcp` (public catalog free; pass `ARCHRAY_HUB_KEY` for Pro playbooks & AI repair packs)
- **Live Verified Advisories**: [archray.dev/advisories](https://archray.dev/advisories/) (23 verified high-severity advisories across npm, PyPI & Docker, synced daily from 7 official security feeds)

---

## 5. Included Free MIT Base: Visual Blast Radius & 3D/2D Architecture Maps

> **Requirements**: Node.js 20+, `curl`, and `tar` (on Windows, run inside Git Bash or WSL; emits `.archray\archray.cmd`).

Install the full local CLI + slash-command skill into your repository root to generate interactive single-file `.archray/index.html` 3D/2D maps:

```sh
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . claude
```

Replace `claude` with your AI host (`claude,cursor` or `all` supported):

| AI Host | Argument | Session Trigger | Host Files Written |
|---|---|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/claude.svg" /><img src="./docs/assets/readme/icons/claude.svg" alt="Claude Code" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Claude Code** | `claude` | `/archray`, `/archray:frontend`, … | `.claude/skills/archray/`, `.claude/commands/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/cursor-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/icons/cursor-light.svg" /><img src="./docs/assets/readme/icons/cursor-light.svg" alt="Cursor" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Cursor** | `cursor` | `/archray`, `/archray-frontend`, … | `.cursor/rules/archray.mdc`, `.cursor/commands/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/antigravity.svg" /><img src="./docs/assets/readme/icons/antigravity.svg" alt="Antigravity" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Antigravity** | `antigravity` | `/archray` or Skill trigger | `.agent/skills/archray/`, `.agent/commands/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/pi.svg" /><img src="./docs/assets/readme/icons/pi.svg" alt="Pi" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Pi** | `pi` | `/archray`, `/archray-frontend`, `/skill:archray` | `.agents/skills/archray/`, `.pi/prompts/` |
| <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/icons/codex-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/icons/codex-light.svg" /><img src="./docs/assets/readme/icons/codex-light.svg" alt="Codex" width="16" height="16" align="absmiddle" /></picture> &nbsp;**Codex** | `codex` | `$archray` or `/skills` | `.agents/skills/archray/SKILL.md` |

<a href="https://archray.dev/demo">
  <img src="./docs/assets/readme/screenshots/demo-3d-en.png" alt="ArchRay 3D Spatial Atrium Live Demo — FreshMart Commerce (5 layers, 16 modules, 19 directed edges)" width="100%" />
</a>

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

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/layers-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/layers-en-light.svg" />
    <img src="./docs/assets/readme/layers-en-light.svg" alt="ArchRay L0-L9 Spatial 4-Quadrant Zoning & CLI Layer Slicing" width="100%" />
  </picture>
</div>

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/pipeline-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/pipeline-en-light.svg" />
    <img src="./docs/assets/readme/pipeline-en-light.svg" alt="ArchRay 4-stage pipeline: Real Source Repo -> AI Coding Agent (/archray) -> Deterministic ELK -> Offline Single HTML" width="100%" />
  </picture>
</div>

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
