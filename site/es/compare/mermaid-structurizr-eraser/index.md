# ArchRay vs Mermaid, Structurizr y Eraser

- **Canonical URL**: https://archray.dev/es/compare/mermaid-structurizr-eraser/
- **Summary**: Compara ArchRay, Mermaid, Structurizr, Eraser y Excalidraw: 7.712 archivos en 196ms ELK, 66 % menos ruido CVE, HTML offline sin subidas y $0 MIT / Pro $19/mes.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Cada herramienta destaca en una etapa distinta: bocetos rápidos en Markdown, gobernanza C4 manual, pizarras libres o mapas verificados desde código fuente real.

Elige según tu escenario: Necesitas flujos de secuencia breves en PR o README -> Elige Mermaid. Necesitas modelos C4 formales mantenidos a mano -> Elige Structurizr. Necesitas pizarra IA en la nube -> Elige Eraser. Necesitas bocetos libres antes de escribir código -> Elige Excalidraw. Necesitas mapas 3D/2D verificados desde código real (calcom/cal.com 7.712 archivos rastreados -> 33 módulos / 75 aristas / 7 capas en 196ms layout ELK local), HTML offline sin subir código, filtrar 66 % del ruido de dependencias (5.025 dependencias -> 710 OSV brutos -> 9 P0 alcanzables) y precios Open-Core ($0 MIT local gratis para siempre, Pro $19/mes o $149/año) -> Elige ArchRay.

## Matriz comparativa de capacidades

ArchRay separa la lectura semántica realizada por tu agente de IA (.archray/graph.json) del cálculo geométrico determinista con ELK en local (196ms en monorepos de 7.712 archivos).

| Capacidad | ArchRay (v0.8.0) | Mermaid | Structurizr DSL | Eraser / DiagramGPT | Excalidraw / Draw.io |
| --- | --- | --- | --- | --- | --- |
| Evidencia en código | sourcePaths y citas file:line en graph.json | Texto manual sin enlace real | Declaraciones DSL manuales | Inferencia por prompt / nube | Formas manuales |
| Escala verificada | calcom/cal.com: 7.712 archivos -> 33 módulos / 75 aristas / 7 capas · 196ms ELK | Se enreda tras >15 nodos | Manual o auto por vista | Motor en la nube | Arrastre manual |
| Integración IA | Nativo en 5 hosts (/archray y $archray) | Texto genérico | Scripts externos | UI web / extensión IDE | Manual o plugins sueltos |
| Filtro por capas | L0–L9 y combinaciones + 1 salto | Archivos separados | Vistas explícitas en DSL | Lienzo plano único | Páginas manuales |
| Triaje de dependencias | 66 % menos ruido: 5.025 deps -> 710 OSV -> 9 P0 alcanzables | Ninguno | Ninguno | Ninguno | Ninguno |
| Privacidad offline | Sin subir código · HTML único offline (file://) | Local vía Markdown / CLI | Docker local o nube | Servidor SaaS obligatorio | Archivo local o nube |
| Precios Open-Core | $0 MIT local gratis siempre · Pro $19/mes ($149/año) | MIT Open Source | Apache 2.0 DSL / Cloud de pago | Suscripción SaaS | OSS / freemium |

## Elige según tu escenario concreto de ingeniería

En lugar de depender de rankings arbitrarios, selecciona la herramienta que encaja con tu flujo real:

- Necesitas un diagrama de secuencia de 5 pasos dentro de un PR o README -> Elige Mermaid.
- Necesitas gobernanza C4 manual mantenida en DSL por arquitectos -> Elige Structurizr.
- Necesitas sesiones de pizarra colaborativa en la nube -> Elige Eraser.
- Necesitas bocetar ideas a mano alzada cuando aún no hay código -> Elige Excalidraw.
- Necesitas diagramas .puml o UML en pipelines Java/CI -> Elige PlantUML. Necesitas diagramas declarativos escritos a mano por CLI -> Elige D2. Necesitas un catálogo C4 alojado para varios equipos -> Elige IcePanel.
- Necesitas mapas 3D/2D verificados desde código real (7.712 archivos -> 33 módulos / 75 aristas / 7 capas, 196ms ELK determinista local), HTML único offline sin subir código, reducir 66 % de falsos positivos CVE (5.025 dependencias -> 710 OSV -> 9 P0 alcanzables) y precios Open-Core ($0 MIT local gratis siempre, Pro $19/mes o $149/año) -> Elige ArchRay.

## Pruébalo en tu propio repositorio en 30 segundos

Se instala de forma aislada dentro de .archray/tool sin tocar tu código fuente.

```sh
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . all
# En una sesión nueva de tu agente IA:
/archray
# Filtra capas offline sin gastar tokens:
./.archray/archray build .archray/graph.json --layers frontend,backend,data --style blueprint --force
```

## Preguntas frecuentes

### ¿Sustituye ArchRay a Mermaid dentro de los Pull Requests en Markdown?

Son complementarios: mantén Mermaid para pequeños flujos inline y adjunta un PNG o HTML único de ArchRay cuando revises la arquitectura completa o planes de migración.

### ¿Soporta ArchRay agrupación jerárquica C4 como Structurizr?

Sí. Graph v2 agrupa submódulos mediante referencias parent y los contrae automáticamente como insignias +N en vista general.

### ¿Se sube mi código fuente o mis secretos a algún servidor?

Nunca. Todo el análisis y generación HTML ocurre localmente sobre file://; incluso el modo Guard solo sincroniza nombres y versiones públicas.

### ¿Cuál es el límite gratuito frente a Pro?

La CLI (18 reglas AI/MCP/RLS), visor 3D/2D, Health Score y Stdio MCP tienen licencia MIT y son $0 gratis para uso comercial interno. Pro cuesta $19/mes ($149/año, cancelable en cualquier momento) y Team $39/mes ($299/año, hasta 25 repos).

## Prueba ArchRay en tu repositorio en 30 segundos

CLI 100 % local y HTML offline sin subir código para Claude Code, Cursor, Antigravity, Pi y Codex.

## Páginas relacionadas
