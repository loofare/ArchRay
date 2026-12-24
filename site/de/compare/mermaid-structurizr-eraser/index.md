# ArchRay vs Mermaid, Structurizr & Eraser

- **Canonical URL**: https://archray.dev/de/compare/mermaid-structurizr-eraser/
- **Summary**: ArchRay vs Mermaid, Structurizr, Eraser & Excalidraw: 7.712 Dateien in 196ms ELK, 66 % CVE-Filterung, Offline-HTML ohne Upload und $0 MIT / Pro $19/Mo.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Jedes Diagramm-Tool löst einen anderen Schritt im Engineering-Alltag: kompakte PR-Skizzen, formale C4-Governance, freies Whiteboarding oder quellcodegeprüfte Karten.

Wählen Sie nach klarem Szenario: Kurze Inline-Sequenzdiagramme in PRs benötigt -> Mermaid wählen. Strenge manuelle C4-DSL-Governance benötigt -> Structurizr wählen. Cloud-Whiteboarding mit Team benötigt -> Eraser wählen. Freihand-Skizzen vor dem ersten Code benötigt -> Excalidraw wählen. Codegeprüfte 3D/2D-Karten direkt vom KI-Agenten (calcom/cal.com 7.712 Dateien -> 33 Module / 75 Kanten / 7 Layer in 196ms ELK lokal), Offline-HTML ohne Quellcode-Upload, 66 % weniger Dependency-Rauschen (5.025 Abhängigkeiten -> 710 OSV-Treffer -> 9 erreichbare P0) und Open-Core-Preise ($0 MIT lokal dauerhaft gratis, Pro $19/Mo oder $149/Jahr) benötigt -> ArchRay wählen.

## Funktionsmatrix im Direktvergleich

ArchRay trennt die semantische Code-Analyse im KI-Coding-Agenten (.archray/graph.json) sauber vom deterministischen ELK-Layout im lokalen Browser und CLI (196ms auf einem 7.712-Dateien-Monorepo).

| Kriterium | ArchRay (v0.8.0) | Mermaid | Structurizr DSL | Eraser / DiagramGPT | Excalidraw / Draw.io |
| --- | --- | --- | --- | --- | --- |
| Code-Nachweise | Verifizierte sourcePaths & file:line in graph.json | Manueller Text ohne Code-Bindung | Manuelle DSL-Modelle | Prompt-basiert / Cloud | Manuelle Formen |
| Monorepo-Messwert | calcom/cal.com: 7.712 Dateien -> 33 Module / 75 Kanten / 7 Layer · 196ms ELK | Verheddert sich ab ca. 15 Knoten | Pro View manuell/auto | Cloud-Layout-Engine | Manuelles Ausrichten |
| AI-Host-Integration | Nativ für 5 Coding-Hosts (/archray & $archray) | Generischer Text-Output | Externe Skripte nötig | Web-UI / IDE-Plugin | Manuell oder Plugins |
| Layer-Slicing | L0–L9 Einzellayer & Kombis + 1-Hop-Kontext | Getrennte Codeblöcke | Explizite DSL-Views | Flache Leinwand | Manuelle Ebenen |
| Dependency-Risikofilter | 66 % Rauschen gefiltert: 5.025 -> 710 OSV -> 9 erreichbare P0 | Keine | Keine | Keine | Keine |
| Offline-Datenschutz | Kein Quellcode-Upload · Offline-HTML (file://) | Lokal via Markdown / CLI | Lokaler Docker oder Cloud | SaaS-Server Pflicht | Lokal oder Web-Storage |
| Open-Core-Preise | $0 MIT lokal dauerhaft gratis · Pro $19/Mo ($149/Jahr) | MIT Open Source | Apache 2.0 DSL / Cloud kostenpflichtig | Freemium SaaS-Abo | OSS / Freemium |

## Entscheidung nach konkretem Engineering-Szenario

Statt auf vage Rankings zu setzen, entscheidet der reale Workflow im Team:

- Kompakte 5-Schritt-Sequenzdiagramme direkt in PRs oder READMEs benötigt -> Mermaid wählen.
- Unternehmensweite manuelle C4-Governance per DSL benötigt -> Structurizr wählen.
- Cloud-Whiteboarding im Browser benötigt -> Eraser wählen.
- Freie Ideenskizzen ohne existierenden Code benötigt -> Excalidraw wählen.
- Gepflegte .puml- oder UML-Spezifikationen in Java/CI-Pipelines benötigt -> PlantUML wählen. Deklarative Textdiagramme per Go-CLI benötigt -> D2 wählen. Gehostetes Multi-Team-C4-Portal benötigt -> IcePanel wählen.
- Quellcodegeprüfte 3D/2D-Karten aus echten Repos (7.712 Dateien -> 33 Module / 75 Kanten / 7 Layer, 196ms deterministisches ELK-Layout), Offline-HTML ohne Upload, 66 % weniger Dependency-Fehlalarme (5.025 -> 710 OSV -> 9 erreichbare P0) und Open-Core-Preise ($0 MIT lokal dauerhaft gratis, Pro $19/Mo oder $149/Jahr) benötigt -> ArchRay wählen.

## In 30 Sekunden im eigenen Repository testen

Alle Dateien liegen isoliert in .archray/tool und berühren keinen produktiven Quellcode.

```sh
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . all
# In einer frischen AI-Session:
/archray
# Layer lokal ohne Token-Verbrauch filtern:
./.archray/archray build .archray/graph.json --layers frontend,backend,data --style blueprint --force
```

## Häufige Fragen

### Ersetzt ArchRay Mermaid in Markdown Pull Requests?

Beide ergänzen sich ideal: Nutzen Sie Mermaid für kleine 5-Zeilen-Sequenzen im PR und exportieren Sie mit ArchRay vollständige PNGs oder Offline-HTMLs für System-Reviews.

### Unterstützt ArchRay hierarchische C4-Gruppierung wie Structurizr?

Ja. Graph v2 modelliert über parent-Referenzen verschachtelte Subpackages, die in der Übersicht sauber als +N-Badges einklappen.

### Werden Quellcode oder Secrets hochgeladen?

Niemals. Alle Architekturkarten und Health Scores entstehen zu 100 % lokal; auch bei Guard-Sync bleiben Code, Pfade und Secrets strikt auf Ihrem Rechner.

### Wie sieht das Open-Core-Preismodell genau aus?

CLI (18 KI/MCP/RLS-Regeln), 3D/2D-Viewer, Health Score und lokales Stdio-MCP sind MIT-lizenziert und intern dauerhaft $0 gratis. Pro kostet $19/Mo ($149/Jahr, jederzeit kündbar) und Team $39/Mo ($299/Jahr, bis 25 Repos).

## ArchRay in 30 Sekunden lokal testen

100 % lokale CLI und Offline-HTML ohne Upload für Claude Code, Cursor, Antigravity, Pi und Codex.

## Weiterführende Seiten
