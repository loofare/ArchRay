# ArchRay Leitfäden & Technische Referenz

- **Canonical URL**: https://archray.dev/de/guides/
- **Summary**: ArchRay Leitfäden: 3D/2D-Architekturkarten aus echtem Code, Claude Code/Cursor/MCP-Security-Gate, Supabase-RLS-Prüfung und Snyk-Vergleich.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Praxisnahe Anleitungen für Offline-3D/2D-Architekturkarten, KI-Code- & MCP-PR-Security-Gates, Tool-Vergleiche und expositionsbewusste Sicherheitsaudits.

Alle 17 Leitfäden im Überblick (Vertiefungsartikel verlinken mit EN-Badge auf die englische Vollversion). Starten Sie direkt über npx -y @archray/cli check oder die Live-Sandbox.

Direkte Ressourcen: [Live-3D-Sandbox](https://archray.dev/demo) · [Sicherheitslage](https://archray.dev/de/advisories/) · [Pro-Pläne](https://archray.dev/de/pro/) · [Graph v2 Schema](https://archray.dev/schema/v2/graph.json)

## Kern-Workflows & Onboarding

- [Architekturdiagramm aus Codebasis erzeugen (3D/2D)EN Vom Repository zu einer offline nutzbaren HTML-Karte mit sourcePaths-Nachweisen. Kernarchitektur2026-12-10 Lesen →](https://archray.dev/guides/generate-architecture-diagram-from-codebase/)
- [Codebase-Onboarding, Hotspots & MigrationsplanungEN 0–100 Health Score sowie fertige Passport-zu-Clerk-Migrations-Prompts. Kernarchitektur2026-12-10 Lesen →](https://archray.dev/guides/codebase-onboarding-health-migration/)
- [Offline-Architekturaudit & Monorepo-BenchmarksEN Reale Messwerte von cal.com (7.712 Dateien in 196 ms lokal analysiert). Kernarchitektur2026-12-10 Lesen →](https://archray.dev/guides/offline-codebase-architecture-audit/)

## Vergleich von Security- & Diagramm-Tools

- [ArchRay vs Snyk, Dependabot & Semgrep (KI-Code PR Security Gate)EN 66 % weniger CVE-Rauschen, Supabase-RLS- & MCP-Poisoning-Schutz ohne Code-Upload. Vergleich2026-12-24 Lesen →](https://archray.dev/compare/snyk-dependabot-semgrep/)
- [ArchRay vs Mermaid, Structurizr, Eraser & Draw.io Quellcode-Nachweise, deterministisches ELK-Layout und Offline-Betrieb. Vergleich2026-12-24 Lesen →](https://archray.dev/de/compare/mermaid-structurizr-eraser/)
- [ArchRay vs PlantUML, D2 & IcePanelEN Wann Text-DSL oder Cloud-C4 besser passt und wo ArchRay punktet. Vergleich2026-12-24 Lesen →](https://archray.dev/compare/plantuml-d2-icepanel/)

## Playbooks für AI-Coding-Agents

- [Claude Code Architekturdiagramm-Guide (/archray)EN /archray Skill einrichten und L0–L9-Layer gezielt schneiden. Kernarchitektur2026-12-10 Lesen →](https://archray.dev/guides/claude-code-architecture-diagram/)
- [Cursor Codebase-Visualisierung (/archray)EN MDC-Regeln und Slash-Befehle für schnelle Monorepo-Übersicht. Kernarchitektur2026-12-10 Lesen →](https://archray.dev/guides/cursor-codebase-visualization/)
- [Codex, Pi & Antigravity IntegrationEN Einheitliches Graph-v2-Format über alle fünf Coding-Hosts. Kernarchitektur2026-12-10 Lesen →](https://archray.dev/guides/codex-pi-antigravity/)

## Spezifikationen, Schemas & Releases

- [Kanonische Layer (L0–L9), 19 Node-Typen & Graph v2EN Referenz für Layer-Taxonomie, 14 Protokolle und vier visuelle Stile. Specs & Releases2026-12-10 Lesen →](https://archray.dev/guides/architecture-layers-reference/)
- [ArchRay Changelog (v0.8.0) & Host-KompatibilitätEN CLI PR-Security-Gate (18 KI/MCP/RLS-Regeln), SARIF 2.1.0 und strikte UTF-8-Prüfung. Specs & Releases2026-12-24 Lesen →](https://archray.dev/changelog/)

## Security, MCP & Continuous Guard

- [Claude Code, Cursor & MCP-Server Security Audit (19 OSS-Repos gemessen)EN SKILL.md-Prompt-Injection, ungepinnte MCP-Pakete und geleakte Keys in CI blockieren. Sicherheit2026-12-24 Lesen →](https://archray.dev/guides/claude-code-cursor-mcp-security/)
- [Fehlende Supabase-RLS & service_role-Leaks in CI erkennenEN SQL-Migrationen lokal abspielen und ungeschützte public-Tabellen vor dem Merge stoppen. Sicherheit2026-12-24 Lesen →](https://archray.dev/guides/supabase-rls-security-audit/)
- [Architekturbewusstes Security-Upgrade-AuditEN 66 % weniger Fehlalarme dank Expositions-Triage und Blast Radius. Sicherheit2026-12-10 Lesen →](https://archray.dev/guides/architecture-aware-security-upgrade/)
- [Local Stdio & Remote HTTP MCP einrichtenEN @archray/mcp lokal und mcp.archray.dev für Pro/Team konfigurieren. Sicherheit2026-12-10 Lesen →](https://archray.dev/guides/local-remote-mcp-setup/)
- [5-Zeilen-GitHub-Action SBOM GuardEN Tägliche P0-Alarme und wöchentliche Digests ohne Quellcode-Upload. Sicherheit2026-12-10 Lesen →](https://archray.dev/guides/ci-sbom-continuous-guard/)
- [KI-Leitplanken für Dependency-UpgradesEN Sichere Patch-Prompts ohne git push, Secrets-Zugriff oder Blind-Updates. Sicherheit2026-12-10 Lesen →](https://archray.dev/guides/ai-dependency-upgrade-guardrails/)
