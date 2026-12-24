# Cursor Codebase Visualization Guide

- **Canonical URL**: https://archray.dev/guides/cursor-codebase-visualization/
- **Summary**: Add ArchRay to Cursor via .cursor/rules and slash commands to map unfamiliar repositories into interactive 3D/2D architecture diagrams with source citations.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Give Cursor Composer and Agent a deterministic architecture lens: map real modules, inspect coupling hotspots, and export shareable offline HTML maps.

Install ArchRay with `sh -s -- . cursor` to add `.cursor/rules/archray.mdc` and slash commands (`/archray`, `/archray-frontend`, `/archray-backend`, `/archray-data`). When triggered in a fresh Cursor Agent session, Cursor extracts verified repository facts into `.archray/graph.json` and builds a self-contained 3D/2D `.archray/index.html` viewer.

## 1. Install ArchRay Rules & Commands in Cursor

Running the bootstrap script with `cursor` (or `claude,cursor` if your team uses both) drops a dedicated Cursor rule file alongside isolated CLI binaries in `.archray/tool`.

| Host File / Folder | What It Provides Inside Cursor |
| --- | --- |
| .cursor/rules/archray.mdc | Always-available project rule guiding Cursor Agent to read real files & produce Graph v2 JSON |
| .cursor/commands/archray*.md | Slash command entry `/archray` plus layer variants (`/archray-frontend`, `/archray-backend`, `/archray-data`) |
| .archray/tool/schema/graph.schema.json | TypeBox JSON schema ensuring every generated node, edge, and flow is valid |

```sh
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . cursor
# Using multiple hosts in one repo:
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . claude,cursor
```

## 2. Cursor Prompts & Deterministic Slicing Workflow

Notice Cursor separates preset commands with a hyphen (`/archray-frontend`) rather than a colon, or accepts natural language requests anywhere in Agent mode because `.cursor/rules/archray.mdc` stays indexed inside the workspace.

```sh
# Full system discovery in Cursor chat:
/archray

# Focused frontend slice in Cursor:
/archray-frontend

# Instant offline re-theme or custom cross-layer combo via terminal:
./.archray/archray build .archray/graph.json --layers frontend,gateway,data --style glass --force --no-open
```

## 3. Why Cursor Teams Pair Composer with ArchRay

During refactors or onboarding onto monorepos, raw chat summaries scroll out of context quickly. ArchRay anchors every module to real `sourcePaths` and surfaces replaceability trade-offs right beside the 3D diagram:

- Inspect health hotspots (e.g., 6,200-LOC sync locks or hardcoded fallback secrets) visually rather than hunting across grep tabs.
- Preview drop-in or managed service replacements and copy ready-to-paste migration prompts back into Cursor Composer.
- Share an interactive `.archray/index.html` or unclipped PNG in Slack/Confluence with colleagues who do not have Cursor open.

## Frequently Asked Questions

### Can Claude Code and Cursor share the same .archray installation?

Yes. Install with `sh -s -- . claude,cursor` (or `--agent all`). Both hosts write into `.archray/graph.json` using identical Graph v2 semantics and share `.archray/tool`.

### Does ArchRay add external MCP servers or slow down Cursor indexing?

No MCP background server is needed. `.cursor/rules/archray.mdc` is lightweight Markdown and the viewer CLI only runs when building or validating `.archray/graph.json`.

### What if `/archray-frontend` runs on a backend-only repository without a client layer?

ArchRay preset instructions fall back cleanly to the layers that actually exist in `.archray/graph.json` and explain which requested layer is absent.

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
