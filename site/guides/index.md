# ArchRay Guides & Technical Reference

- **Canonical URL**: https://archray.dev/guides/
- **Summary**: Step-by-step ArchRay playbooks for Claude Code, Cursor, MCP & Supabase RLS security gates, Snyk/Mermaid comparisons, monorepo benchmarks, and Graph v2 specs.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Practical playbooks for turning real repository source code into deterministic, offline 3D and 2D architecture maps across five AI coding agents.

Every guide here documents real commands, host file paths, and measured benchmarks from ArchRay v0.8.0. Use these playbooks to generate architecture diagrams from source code, onboard onto legacy repos, compare ArchRay against Mermaid, Structurizr, PlantUML, and D2, or inspect the Graph v2 schema.

Direct resources: [Graph v2 JSON Schema](https://archray.dev/schema/v2/graph.json) · [View v1 JSON Schema](https://archray.dev/schema/v2/view.json) · [Live 3D FreshMart Sandbox](https://archray.dev/demo)

## Core Workflows & Onboarding

- [Generate an Architecture Diagram From a Codebase (Source to 3D/2D) End-to-end codebase-to-architecture workflow with real file:line citations, C4 hierarchical grouping, and verified repo metrics. Core architecture2026-12-24 Read →](https://archray.dev/guides/generate-architecture-diagram-from-codebase/)
- [Codebase Onboarding, Health Hotspots & Migration Planning Audit unfamiliar repositories with 3 inspection lenses, measured vs ≈ estimates, and Passport-to-Clerk replaceability diffs. Core architecture2026-12-24 Read →](https://archray.dev/guides/codebase-onboarding-health-migration/)
- [Offline Codebase Architecture Audit & Monorepo Benchmarks How ArchRay handles 7,712-file monorepos (calcom/cal.com in 196ms), zero-upload security, and Windows UTF-8 safety. Core architecture2026-12-24 Read →](https://archray.dev/guides/offline-codebase-architecture-audit/)

## Security & Architecture Tool Comparisons

- [ArchRay vs Snyk, Dependabot & Semgrep: AI Code & PR Security Gate Neutral scenario matrix comparing reachable CVE noise filtering (66% cut), Supabase RLS checks, MCP/Skill poisoning defense, and pricing. Security2026-12-24 Read →](https://archray.dev/compare/snyk-dependabot-semgrep/)
- [ArchRay vs Mermaid, Structurizr, Eraser & Draw.io Direct feature matrix comparing source truth, ELK layout determinism, 3D/2D views, file:line evidence, and offline security. Security2026-12-24 Read →](https://archray.dev/compare/mermaid-structurizr-eraser/)
- [ArchRay vs PlantUML, D2 & IcePanel Compare text-first diagram DSLs (PlantUML, D2) and hosted C4 workspaces (IcePanel) against source-backed offline ArchRay maps. Security2026-12-24 Read →](https://archray.dev/compare/plantuml-d2-icepanel/)

## AI Coding Agent Playbooks

- [Claude Code Architecture Diagram Guide (/archray) Install ArchRay into .claude/skills and .claude/commands, slice layers without re-scanning, and verify source citations. Core architecture2026-12-24 Read →](https://archray.dev/guides/claude-code-architecture-diagram/)
- [Cursor Codebase Visualization Guide (/archray) Wire .cursor/rules/archray.mdc and slash commands to explore large repositories visually in 3D and 2D Bento views. Core architecture2026-12-24 Read →](https://archray.dev/guides/cursor-codebase-visualization/)
- [Codex, Pi & Antigravity Integration Guide Use $archray in Codex, /skill:archray in Pi, or unified --agent all multi-host setup across teams. Core architecture2026-12-24 Read →](https://archray.dev/guides/codex-pi-antigravity/)

## Specifications, Schemas & Releases

- [Canonical Layers (L0–L9), 19 Node Kinds & Graph v2 Reference Complete lookup for all 10 layers, 19 node kinds, 14 edge protocols, 167 logos, 212 hints, and CLI subcommands. Specs & releases2026-12-24 Read →](https://archray.dev/guides/architecture-layers-reference/)
- [ArchRay Changelog (v0.8.0) & Host Compatibility Release history from v0.4.0 to v0.8.0 (PR security gate, 18 AI/MCP/RLS rules, SARIF 2.1.0, Windows UTF-8 protection, and host matrix). Specs & releases2026-12-24 Read →](https://archray.dev/changelog/)

## Security, MCP & Continuous Guard

- [Claude Code, Cursor & MCP Server Security Audit (19-Repo Benchmark) Empirical audit of 19 OSS AI & MCP repos: block SKILL.md steganography, unpinned MCP servers, and leaked keys in GitHub PRs. Security2026-12-24 Read →](https://archray.dev/guides/claude-code-cursor-mcp-security/)
- [Supabase RLS & service_role CI Security Check Guide Replay SQL migrations locally or in GitHub Actions to catch public tables with disabled RLS and client-exposed service_role keys. Security2026-12-24 Read →](https://archray.dev/guides/supabase-rls-security-audit/)
- [Architecture-Aware Security Upgrade Audit Turn OSV noise into a small verified queue with impactOf blast radius and branch-level minimum safe versions. Security2026-12-09 Read →](https://archray.dev/guides/architecture-aware-security-upgrade/)
- [Local & Remote MCP Setup Connect Claude Code, Cursor and Codex through Local Stdio MCP or the shared Remote HTTP hub. MCP2026-12-09 Read →](https://archray.dev/guides/local-remote-mcp-setup/)
- [5-Line CI SBOM Continuous Guard Ship a five-line GitHub Action that scans, sanitizes and refreshes a guarded project without source upload. CI2026-12-09 Read →](https://archray.dev/guides/ci-sbom-continuous-guard/)
- [AI Dependency Upgrade Guardrails Give coding agents an exact branch, safe version, blast radius and stop conditions instead of a vague upgrade prompt. AI2026-12-09 Read →](https://archray.dev/guides/ai-dependency-upgrade-guardrails/)
