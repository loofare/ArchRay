# Publica código creado por IA sin datos expuestos ni skills maliciosas.

- **Canonical URL**: https://archray.dev/es/pro/
- **Summary**: Publica código creado por IA sin datos expuestos ni skills maliciosas. MIT $0, Pro ($19/mes, $149/año, $0,41/día) y Team ($39/mes, $299/año, 25 repos fijos).
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

CLI MIT local y mapas 3D/2D gratis para siempre sin ocultar file:line. Pro ($0,41/día) y Team añaden bloqueo de PRs, --baseline, feeds MCP/Skill actualizados e informes HTML/PDF firmados.

- Sin subir código · Cero API Key LLM en CI
- Puerta PR + informes SARIF / HTML
- Cancela cuando quieras · Reembolso 14 días

## Planes y precios

### Free

$0 · MIT open source

Mapas 3D/2D locales, 18 reglas base, CLI check y Stdio MCP. Gratis para uso interno.

- Visor 3D/2D local y puntuación de salud (MIT)
- CLI check (18 reglas, file:line sin censura)
- Stdio MCP local (6 herramientas) y SARIF 2.1.0
- 1 proyecto de prueba en resumen semanal

### Pro

$19/mes · o $149/año ($0,41/día · ahorra 35 %)

Hasta 5 repos: puerta CI de PRs, inteligencia cloud MCP/Skill, 72h offline e informes HTML/PDF firmados.

- Hasta 5 repositorios protegidos
- Inteligencia cloud actualizada + reglas MCP/Skill
- 72h de gracia offline + informes HTML/PDF firmados
- Alerta P0 inmediata + Slack/Feishu/DingTalk

Suscripción Stripe (Visa · Mastercard · JCB · Apple/Google Pay) · Cancela cuando quieras · Reembolso 14 días · Embertide Studio

### Team & Enterprise

$39/mes · o $299/año (25 repos fijos, sin tasa por usuario)

Hasta 25 repos fijos: congelación --baseline de deuda antigua, paquete de informes HTML/PDF firmados, SBOM sync y modo estricto.

- Hasta 25 repos fijos (sin tasa por usuario)
- Congelación --baseline + paquete de auditoría firmado
- Modo estricto sin metadatos
- Claves compartidas y triaje prioritario

Suscripción Stripe (Visa · Mastercard · JCB · Apple/Google Pay) · Cancela cuando quieras · Reembolso 14 días · Embertide Studio

Suscripciones renovables cancelables en cualquier momento desde el Portal de Stripe (35 % de ahorro anual). Clave API al instante por correo. Gestión en el [Portal de clientes de Stripe](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00) · Legal: [Términos](https://archray.dev/legal/terms/) · [Privacidad](https://archray.dev/legal/privacy/) · [Reembolsos](https://archray.dev/legal/refund/).

## Preguntas frecuentes antes de suscribirte

### ¿Puedo cancelar mi suscripción Pro o Team en cualquier momento?

Sí. Tanto los planes mensuales ($19 Pro / $39 Team) como anuales ($149 Pro / $299 Team) se cancelan al instante en el Portal de Stripe.

### ¿La puerta CI requiere una API Key de LLM o subir mi código?

Nunca. Las 18 reglas AI/MCP/RLS y el análisis de lockfiles se ejecutan 100 % en tu runner local sin llamadas LLM ni subida de código.

### ¿Qué ocurre si el runner CI pierde conexión con mcp.archray.dev?

Las claves Pro/Team cachean localmente la última instantánea de amenazas con una ventana de gracia offline de 72 horas.

### ¿Cómo solicito el reembolso completo de 14 días?

Escribe a pro@archray.dev dentro de los 14 días posteriores al cargo inicial y emitiremos el 100 % del reembolso por Stripe en 2 días hábiles.

## Cuatro formas de integrar

### CLI Puerta de Seguridad PR / CI (Sin LLM Key)

```sh
npx -y @archray/cli check --fail-on p0 --format sarif
```

### Stdio local y Remote HTTP MCP

```sh
npx -y @archray/mcp
```

MCP local: `npx -y @archray/mcp` · Remote MCP: `https://mcp.archray.dev/mcp` · También en [Glama Connector](https://glama.ai/mcp/connectors/io.github.loofare/archray) (`io.github.loofare/archray`).

### GitHub Action Puerta PR (SARIF + Informe HTML)

```sh
- uses: loofare/ArchRay@v0.8.0
  with:
    mode: check
    fail-on: p0
    sarif-file: archray-results.sarif
    report-file: archray-report.html
    api-key: ${{ secrets.ARCHRAY_API_KEY }}
```

La ruta secundaria heredada `loofare/ArchRay/actions/sbom-sync@v0.7.1` sigue siendo compatible.

## Dos modos de privacidad. Sin subir código.

| Datos | standard | strict |
| --- | --- | --- |
| Nombre del paquete + versión | ✓ | ✓ |
| Ámbito / capa / exposición | ✓ | – |
| Código fuente, rutas, .env, secretos | – | – |
| Nombres de paquetes / registros privados | – | – |

Los correos en modo estricto no adivinan rutas; muestran un comando local como `archray audit . --advisory ARC-2026-0110 --prompt`.

## ¿Perdiste tu API Key? Recupérala por correo

Introduce el correo usado en el pago. Si tienes una suscripción Pro o Team activa, reenviaremos tu clave y enlace del portal desde alerts@archray.dev.

¿Necesitas cambiar de tarjeta, descargar facturas o cancelar? Abre el [Portal de clientes de Stripe](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00).

## Empresa y alianzas

¿Necesitas más de 50 repositorios, hub privado autohospedado o reglas personalizadas? Cuéntanos tu stack.

- Email: [pro@archray.dev](mailto:pro@archray.dev)
- GitHub Discussions: [github.com/loofare/ArchRay/discussions](https://github.com/loofare/ArchRay/discussions)

La base local gratuita sigue siendo totalmente usable sin cuenta ni tarjeta.
