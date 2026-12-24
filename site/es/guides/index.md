# Guías y Referencia Técnica de ArchRay

- **Canonical URL**: https://archray.dev/es/guides/
- **Summary**: Guías oficiales de ArchRay: puerta de seguridad PR para Claude Code, Cursor y MCP, auditoría Supabase RLS, comparativa Snyk y mapas 3D/2D offline.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Guías prácticas para bloquear brechas en código IA y servidores MCP, auditar Supabase RLS, comparar herramientas y generar mapas 3D/2D offline.

Las 17 guías clave en un solo lugar (los artículos extensos enlazan a la versión completa con etiqueta EN). Prueba npx -y @archray/cli check o la sandbox 3D en 30 segundos.

Recursos directos: [Sandbox 3D en vivo](https://archray.dev/demo) · [Avisos de seguridad](https://archray.dev/es/advisories/) · [Planes Pro](https://archray.dev/es/pro/) · [Graph v2 Schema](https://archray.dev/schema/v2/graph.json)

## Flujos Principales y Onboarding

- [Generar un diagrama de arquitectura 3D/2D desde códigoEN De un repositorio real a un HTML offline único con evidencia sourcePaths. Arquitectura base2026-12-10 Leer →](https://archray.dev/guides/generate-architecture-diagram-from-codebase/)
- [Onboarding, puntos calientes y planificación de migraciónEN Usa el Health Score 0–100 y prompts de reemplazo Passport → Clerk. Arquitectura base2026-12-10 Leer →](https://archray.dev/guides/codebase-onboarding-health-migration/)
- [Auditoría offline y benchmarks en monoreposEN Benchmarks reales sobre cal.com (7.712 archivos analizados en 196 ms). Arquitectura base2026-12-10 Leer →](https://archray.dev/guides/offline-codebase-architecture-audit/)

## Comparativas de Seguridad y Diagramas

- [ArchRay vs Snyk, Dependabot y Semgrep (Puerta PR para Código IA)EN 66 % menos ruido CVE, detección de Supabase RLS y MCP envenenados sin subir código. Comparativa2026-12-24 Leer →](https://archray.dev/compare/snyk-dependabot-semgrep/)
- [ArchRay vs Mermaid, Structurizr, Eraser y Draw.io Comparativa de evidencia en código, layout ELK determinista y modo offline. Comparativa2026-12-24 Leer →](https://archray.dev/es/compare/mermaid-structurizr-eraser/)
- [ArchRay vs PlantUML, D2 e IcePanelEN Cuándo elegir DSL de texto, C4 en la nube o extracción con agentes IA. Comparativa2026-12-24 Leer →](https://archray.dev/compare/plantuml-d2-icepanel/)

## Guías para Agentes de Código IA

- [Guía de diagramas en Claude Code (/archray)EN Instala el skill /archray y filtra capas L0–L9 en segundos. Arquitectura base2026-12-10 Leer →](https://archray.dev/guides/claude-code-architecture-diagram/)
- [Visualización de código en Cursor (/archray)EN Reglas MDC y comandos slash para entender repositorios grandes. Arquitectura base2026-12-10 Leer →](https://archray.dev/guides/cursor-codebase-visualization/)
- [Integración con Codex, Pi y AntigravityEN Mismo esquema Graph v2 y validación en los cinco hosts compatibles. Arquitectura base2026-12-10 Leer →](https://archray.dev/guides/codex-pi-antigravity/)

## Especificaciones, Esquemas y Versiones

- [Capas canónicas (L0–L9), 19 tipos de nodo y Graph v2EN Referencia completa de taxonomía, 14 protocolos y 4 estilos visuales. Specs y versiones2026-12-10 Leer →](https://archray.dev/guides/architecture-layers-reference/)
- [Historial de cambios (v0.8.0) y compatibilidadEN Puerta PR CLI (18 reglas AI/MCP/RLS), SARIF 2.1.0 y validación estricta UTF-8. Specs y versiones2026-12-24 Leer →](https://archray.dev/changelog/)

## Seguridad, MCP y Guardia Continua

- [Auditoría de Seguridad Claude Code, Cursor y MCP (19 repos OSS medidos)EN Bloquea inyección en SKILL.md, paquetes MCP sin fijar y claves filtradas en CI. Seguridad2026-12-24 Leer →](https://archray.dev/guides/claude-code-cursor-mcp-security/)
- [Detectar tablas Supabase sin RLS y fugas service_role en CIEN Reproduce migraciones SQL localmente antes de fusionar un Pull Request. Seguridad2026-12-24 Leer →](https://archray.dev/guides/supabase-rls-security-audit/)
- [Auditoría de actualizaciones con contexto de arquitecturaEN Reduce 66 % de falsos positivos y fija versiones mínimas seguras. Seguridad2026-12-10 Leer →](https://archray.dev/guides/architecture-aware-security-upgrade/)
- [Configuración de Local Stdio y Remote HTTP MCPEN Conecta @archray/mcp en local y mcp.archray.dev para Pro/Team. Seguridad2026-12-10 Leer →](https://archray.dev/guides/local-remote-mcp-setup/)
- [Guardia continua SBOM en 5 líneas de GitHub ActionEN Alertas P0 al instante y resúmenes semanales sin subir código fuente. Seguridad2026-12-10 Leer →](https://archray.dev/guides/ci-sbom-continuous-guard/)
- [Barreras IA para actualizar dependencias sin riesgosEN Prompts acotados que prohíben git push, npm publish y acceso a secretos. Seguridad2026-12-10 Leer →](https://archray.dev/guides/ai-dependency-upgrade-guardrails/)
