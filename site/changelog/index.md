# ArchRay Changelog (v0.8.0) & Compatibility

- **Canonical URL**: https://archray.dev/changelog/
- **Summary**: ArchRay release history from v0.4.0 to v0.8.0: zero-upload PR security gate, 18 AI/MCP/RLS rules, SARIF 2.1.0, 3D Atrium, and verified host matrix.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Transparent release timeline, verified multi-host compatibility boundaries, and zero-loss upgrade paths from v0.4.0 through v0.8.0.

ArchRay v0.8.0 (released 2026-12-24) ships the zero-upload PR & CI security gate (`npx -y @archray/cli check --fail-on p0 --format sarif` and GitHub Action `loofare/ArchRay@v0.8.0`), 18 deterministic AI/MCP/Supabase RLS security rules (`ARC-AI-001..018`), `--save-baseline` / `--baseline` legacy debt freezes, signed HTML/PDF audit reports, and `audit_ai_security` in `@archray/mcp`.

## 1. Release Timeline (v0.4.0 – v0.8.0)

Every release below ships deterministic schemas, zero-upload local execution, and GitHub Release SHA-256 checksums:

| Version | Release Date | Key Changes |
| --- | --- | --- |
| v0.8.0 | 2026-12-24 | Zero-LLM-key CLI & GitHub Action PR security gate (`@archray/cli check`), 18 deterministic AI/MCP/Supabase RLS rules (`ARC-AI-001..018`), SARIF 2.1.0, `--baseline` debt freeze, signed HTML/PDF reports, and `audit_ai_security` MCP tool |
| v0.7.1 | 2026-11-19 | 3D Spatial Atrium 4-quadrant default view, smooth 2D Bento curves + adaptive reflow, draggable overview cards, full-bounds PNG + offline QR poster, strict UTF-8 without BOM & GB18030/UTF-16 decoding |
| v0.5.1 | 2026-11-18 | Fixed tilted label readability across zoom, `http:`/`https:` link restriction, HTTPS-to-HTTP downgrade protection in `update`, tar entry inspection, rollback hardening, CI across Ubuntu/macOS/Windows |
| v0.5.0 | 2026-11-18 | Added `./.archray/archray update [--check]`, `uninstall [--purge]`, one-line bootstrap installer, floor/iso navigation, Health & Replaceability overviews |
| v0.4.0 | 2026-11-17 | Multi-host install across 5 AI coding agents (`--agent all`), 212 tech hints, 167 brand icons, calcom/cal.com 33-node monorepo validation, readable zoom for 25+ modules |

## 2. Honest AI Coding Host Verification Matrix

File presence alone does not guarantee live model execution inside an external IDE. ArchRay documents the exact scope verified per host:

| Host | Flag | Installed Paths | Verification Boundary |
| --- | --- | --- | --- |
| Pi | --agent pi | .agents/skills/archray/SKILL.md + .pi/prompts/archray*.md | Live RPC verified via `pi --mode rpc get_commands` (listed all 7 prompts + `skill:archray`) |
| Claude Code | --agent claude | .claude/skills/archray/SKILL.md + .claude/commands/archray*.md | File layout, slash command syntax & CLI packaging verified; host IDE not launched in CI |
| Cursor | --agent cursor | .cursor/rules/archray.mdc + .cursor/commands/archray*.md | File layout & MDC rule syntax verified; host IDE not launched in CI |
| Codex | --agent codex | .agents/skills/archray/SKILL.md | Matches official `.agents/skills` & `$archray` spec; host CLI not launched in CI |
| Antigravity | --agent antigravity | .agent/skills/archray/SKILL.md + .agent/commands/archray*.md | File layout verified; `.agent/commands` support depends on host version |

## 3. Upgrading Without Losing Existing Maps

All v0.5.x installations upgrade in place using SHA-256 verification while preserving `.archray/graph.json`, `view.json`, and `index.html`. If upgrading from v0.4.0 or earlier, run the bootstrap script once with `--force`:

```sh
# From v0.5.x:
./.archray/archray update --check
./.archray/archray update

# One-time upgrade from v0.4.0 or earlier:
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . auto --force

# Rebuild existing graph with v0.6.0 viewer:
./.archray/archray build .archray/graph.json --force
```

## Frequently Asked Questions

### How does v0.6.0 prevent Chinese labels from turning into ??? on Windows?

CLI reading auto-decodes UTF-8 BOM, UTF-16 LE/BE BOM, and GB18030; `validate` rejects lone `?` placeholders and `U+FFFD`; HTML embedding escapes non-ASCII as `\uXXXX`; and `SKILL.md` forbids PowerShell default ANSI redirection.

### Does `archray update` verify downloaded release archives?

Yes. `update` enforces HTTPS (rejecting downgrade redirects hop-by-hop), checks `latest.json` SHA-256 digests, and validates `tar` paths and entry types before extraction.

### What if my old graph.json already contains ??? corruption?

Delete the corrupted `.archray/graph.json` and re-run `/archray` in your coding agent under v0.6.0 so fresh UTF-8 without BOM labels are written cleanly.

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
