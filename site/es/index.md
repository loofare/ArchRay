# Publica código IA sin exponer datos ni skills maliciosas.

- **Canonical URL**: https://archray.dev/es/
- **Summary**: Puerta PR sin subir código para código IA, Supabase RLS, claves expuestas, skills MCP maliciosas y CVEs alcanzables: 66 % menos ruido y mapas 3D incluidos.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Un solo comando local detecta Supabase RLS desactivado, claves filtradas, skills MCP envenenadas y CVEs alcanzables, reduciendo un 66 % el ruido mediante topología real. Gratis para siempre ($0 MIT) sin ocultar líneas; Pro $19/mes para bloqueo automático de PRs, feeds diarios e informes firmados.

- Sin subir código
- 18 reglas AI/RLS/MCP
- 66 % menos ruido CVE

```sh
npx -y @archray/cli check . --fail-on p0
```

MIT Open Source · 100 % local · Cero API Key LLM en CI · Claude Code, Cursor y Codex 
 Ver vídeo de 28s →

## La IA escribe código en 3 días. Estos 3 puntos ciegos arruinan el lanzamiento.

Las herramientas de diagramas no auditan seguridad y los escáneres clásicos saturan con alertas inalcanzables. ArchRay une 18 reglas deterministas con topología real.

### 18 reglas deterministas para apps creadas con IA

Reproduce migraciones SQL de Supabase para detectar RLS faltante, atrapa claves expuestas y analiza SKILL.md / .mcp.json contra esteganografía Unicode y cargas remotas sin SHA fijo.

### Silencia el 66 % del ruido de dependencias

Calcula rutas de exposición L0–L9 antes de evaluar lockfiles y middleware Docker, separando 9 P0 alcanzables de 5,025 alertas de compilación.

### Sin LLM Key en CI + congelación --baseline

Congela deuda heredada con --baseline para bloquear solo nuevos P0, exportando SARIF 2.1.0 e informes firmados listos para imprimir a PDF.

## El escaneo local completo sigue siendo $0 MIT. Paga solo al proteger producción.

### Puerta local previa al envío

Sin registro · file:line sin ocultar · uso comercial libre

- 18 reglas AI, RLS, Secretos y Radio de explosión (línea exacta)
- Reducción de ruido CVE por exposición + salida SARIF 2.1.0
- Visor offline 2D/3D de arquitectura y radio de explosión incluido
- Stdio MCP local (6 herramientas) para Claude Code, Cursor y Codex

### Security Guard Pro

Ahorra 35 % anual · cancela cuando quieras

- Hasta 5 repositorios con bloqueo automático de PR en GitHub Actions
- Feeds diarios MCP/Skill maliciosos y lista OSV MAL-*
- 72h de gracia offline en CI + playbooks CISA KEV por rama
- Informes PDF/HTML firmados + alertas Email/Slack/Feishu/DingTalk

### Equipo y entrega a clientes

25 repos tarifa plana (frente a ~$12k/año en Snyk)

- Hasta 25 repositorios (50+ a medida) con claves compartidas
- --baseline para congelar deuda antigua y frenar solo P0 nuevos
- Paquete de cumplimiento para clientes (PDF firmado + SARIF + SBOM)
- Modo estricto sin metadatos y triaje prioritario

## Núcleo gratuito sin censura. Puerta de equipo cancelable en cualquier momento.

Nunca ocultamos `file:line` tras un muro de pago. Ejecuta las 18 reglas locales gratis ($0 MIT) siempre que quieras.

Pasa a Pro ($19/mes) o Team ($39/mes) cuando necesites bloqueo automático de PRs, feeds diarios contra envenenamiento, `--baseline` e informes entregables.

Reembolso completo en 14 días y cancelación instantánea desde el Portal de Stripe.

Clave enviada por correo en segundos. Recuperación autoservicio en /es/pro/. [Gestionar plan](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00)

## CVEs y avisos de cadena de suministro verificados diariamente.

Actualizado desde mcp.archray.dev/v1/feed.json con 7 fuentes oficiales. Las páginas públicas muestran versiones seguras; los playbooks completos viven en Pro.

## Radio de explosión visual y sandbox 2D/3D.

Explora FreshMart Commerce (5 capas, 16 módulos, 19 aristas) sin instalar nada. Cada escaneo MIT incluye vista 2D/3D offline para verificar alcanzabilidad.

Arrastra para rotar · Haz clic en un nodo para ver file:line · 100 % offline

## Tres herramientas enfocadas desde la arquitectura Day 0 hasta la puerta Day 2.

## Dudas habituales antes de bloquear tus Pull Requests.

**ArchRay** es una puerta de seguridad PR sin subida de código para proyectos construidos con IA, combinando 18 reglas deterministas, un 66 % menos de ruido en dependencias y visor 2D/3D MIT incluido.

### ¿ArchRay sube mi código fuente o necesita una API Key de LLM en CI?

Nunca. Las 18 reglas AI/RLS/MCP, el análisis de lockfiles y los mapas 2D/3D se ejecutan 100 % en local o en tu runner CI sin llamadas LLM ni subida de código.

### ¿Qué incluye gratis MIT frente a Pro ($19/mes) y Team ($39/mes)?

MIT gratis ofrece el escaneo local completo sin ocultar file:line, SARIF, MCP local y mapas 2D/3D. Pro y Team añaden feeds diarios MCP/Skill maliciosos, listas OSV MAL-*, bloqueo PR en 5–25 repos, 72h de gracia offline, --baseline e informes PDF firmados.

### ¿Cómo evita --baseline que la deuda antigua bloquee repos existentes?

Ejecuta --save-baseline una vez para congelar hallazgos previos en .archray/baseline.json. Luego, --baseline en CI solo falla si se introducen nuevos P0.

### ¿En qué se diferencia ArchRay de Archify, Snyk o Dependabot?

Archify solo dibuja diagramas sin seguridad; Snyk/Dependabot generan cientos de alertas inalcanzables y pasan por alto RLS de Supabase o SKILL.md maliciosos. ArchRay cubre esos puntos ciegos y recorta el 66 % del ruido.

### ¿Qué pasa si el runner CI pierde conexión o hará git push automático?

Las claves Pro/Team cachean localmente con 72 horas de gracia offline. ArchRay es estrictamente de solo lectura y nunca ejecuta git push ni modifica código sin tu permiso.

### ¿Cómo funcionan las cancelaciones, recuperación de clave y reembolso de 14 días?

Cancela en cualquier momento desde el Portal de Stripe, recupera tu clave por correo en /es/pro/ y disfruta de reembolso del 100 % durante 14 días.

## Cierra la puerta . Publica código IA seguro.

Ejecuta el escaneo local $0 MIT en 10 segundos o activa la puerta PR automática con Pro.
