# Codex, Pi & Antigravity Integration Guide

- **Canonical URL**: https://archray.dev/guides/codex-pi-antigravity/
- **Summary**: Configure ArchRay across OpenAI Codex ($archray), Pi (/skill:archray), and Antigravity agent skills with one unified installer.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Standardize codebase architecture maps across engineering teams using OpenAI Codex, Pi, Antigravity, Claude Code, and Cursor with one self-contained `.archray/` installation.

Pass `codex`, `pi`, `antigravity`, or `all` to `install.sh`. ArchRay writes native host adapters (`.agents/skills/archray/SKILL.md` for Codex & Pi, `.pi/prompts/` for Pi, and `.agent/skills/archray/` for Antigravity) while keeping `.archray/graph.json`, `doctor`, `update`, and `uninstall` identical across every tool.

## 1. Native Triggers & File Paths Across 5 Hosts

Each AI coding environment expects skills and prompts in its own convention. ArchRay installs clean, non-overlapping files for whichever hosts your team specifies:

| AI Coding Host | Installer Flag | Session Trigger | Adapter Files Written | Verification Status |
| --- | --- | --- | --- | --- |
| Codex | codex | $archray or /skills | .agents/skills/archray/SKILL.md | Matches Codex .agents/skills spec |
| Pi | pi | /archray, /archray-frontend, /skill:archray | .agents/skills/archray/ & .pi/prompts/ | Live-verified via `pi --mode rpc get_commands` (7 prompts + skill) |
| Antigravity | antigravity | /archray or Skill trigger | .agent/skills/archray/ & .agent/commands/ | File layout verified (.agent/commands depends on host version) |
| Claude Code | claude | /archray, /archray:frontend | .claude/skills/archray/ & .claude/commands/ | File layout & command format verified |
| Cursor | cursor | /archray, /archray-frontend | .cursor/rules/archray.mdc & .cursor/commands/ | File layout & MDC rule format verified |

## 2. Single-Host or Team-Wide (`all`) Install

Target one host, a comma-separated list, or `all` in the repository root. All binaries and schemas remain isolated in `.archray/tool` (with `tool/` automatically added to `.archray/.gitignore`).

```sh
# Install a specific subset:
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . codex
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . codex,pi,antigravity

# Or install all five supported hosts at once:
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . all
```

## 3. Self-Contained Maintenance: Doctor, Update & Uninstall

Every ArchRay installation ships `.archray/archray` (and `.archray\archray.cmd` on Windows) so teams never pollute global npm bins:

```sh
./.archray/archray doctor              # Verify Node 20+, schemas, and 167 brand icons
./.archray/archray update --check      # Read-only release version check
./.archray/archray update              # SHA-256 verified update (keeps graph/view/HTML)

./.archray/archray uninstall --dry-run # Preview exact files to remove
./.archray/archray uninstall           # Remove tool & adapters, keep generated maps
./.archray/archray uninstall --purge   # Remove .archray/ completely
```

## Frequently Asked Questions

### How do I invoke ArchRay inside Codex CLI or Codex IDE?

Open a new Codex session inside the repository root and type `$archray` or open `/skills` and pick `archray`. Codex automatically follows `.agents/skills/archray/SKILL.md`.

### Does Pi support layer preset prompts out of the box?

Yes. Installing with `pi` adds prompt templates under `.pi/prompts/` alongside `.agents/skills/archray/` so both `/archray` and `/skill:archray` work cleanly—verified via `pi --mode rpc get_commands`.

### Will running update overwrite my curated graph.json or view.json?

No. Both `update` and default `uninstall` preserve `.archray/graph.json`, `view.json`, and your built `index.html`. Only `uninstall --purge` deletes user-generated maps.

### Can I still build views manually from existing JSON without an AI host?

Yes. Once `.archray/graph.json` exists, run `./.archray/archray validate` and `./.archray/archray build` directly offline with zero AI agent or network connection.

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
