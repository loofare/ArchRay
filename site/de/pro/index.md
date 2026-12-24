# KI-Code ohne geleakte Daten oder manipulierte Skills ausliefern.

- **Canonical URL**: https://archray.dev/de/pro/
- **Summary**: KI-Code ohne geleakte Daten oder manipulierte Skills ausliefern. MIT $0, Pro ($19/Mo, $149/Jahr, $0,41/Tag) & Team ($39/Mo, $299/Jahr, 25 Repos pauschal).
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Lokale MIT-CLI & 3D/2D-Karten bleiben dauerhaft $0 mit vollen file:line-Details. Pro ($0,41/Tag) & Team liefern PR-Merge-Blockierung, --baseline Schulden-Freeze, frische MCP/Skill-Feeds & signierte HTML/PDF-Audit-Berichte.

- Kein Upload · Kein CI-LLM-Key
- PR-Gate + SARIF / HTML-Berichte
- Jederzeit kündbar · 14 Tage Geld-zurück

## Pläne & Preise

### Free

$0 · MIT Open Source

Lokale 3D/2D-Karten, 18 Basisregeln, CLI check & Stdio-MCP. Kostenlos für interne Teamnutzung.

- Lokaler 3D/2D-Viewer & Health Score (MIT)
- CLI check (18 Regeln, volle file:line-Details)
- Lokales Stdio-MCP (6 Tools) & SARIF 2.1.0
- 1 Testprojekt im wöchentlichen Digest

### Pro

$19/Mo · oder $149/Jahr ($0,41/Tag · 35 % sparen)

Bis zu 5 Repos: PR-CI-Gate, aktuelle Cloud-MCP/Skill-Threat-Intel, 72h Offline-Kulanz & HTML/PDF-Berichte.

- Bis zu 5 geschützte Repositories
- Aktuelle Cloud-Threat-Intel + MCP/Skill-Regeln
- 72h Offline-Kulanz + signierte HTML/PDF-Berichte
- P0 sofort per E-Mail + Slack/Feishu/DingTalk

Stripe-Abo (Visa · Mastercard · JCB · Apple/Google Pay) · Jederzeit kündbar · 14 Tage Erstattung · Embertide Studio

### Team & Enterprise

$39/Mo · oder $299/Jahr (25 Repos pauschal, ohne Sitzsteuer)

Bis zu 25 Repos pauschal: --baseline Schulden-Freeze, signiertes HTML/PDF-Audit-Paket, SBOM-Sync & strikter Modus.

- Bis zu 25 Repos pauschal (ohne Sitzsteuer)
- --baseline Schulden-Freeze + signiertes Audit-Paket
- Strikter Zero-Metadata-Modus
- Team-Keys & bevorzugte Triage

Stripe-Abo (Visa · Mastercard · JCB · Apple/Google Pay) · Jederzeit kündbar · 14 Tage Erstattung · Embertide Studio

Jederzeit im Stripe-Kundenportal kündbare Abos (jährlich 35 % Ersparnis). API-Key sofort per E-Mail. Verwaltung im [Stripe-Kundenportal](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00) · Rechtliches: [AGB](https://archray.dev/legal/terms/) · [Datenschutz](https://archray.dev/legal/privacy/) · [14-Tage-Erstattung](https://archray.dev/legal/refund/).

## Häufige Fragen zum Kauf

### Kann ich Pro oder Team jederzeit kündigen?

Ja. Sowohl Monats- ($19 Pro / $39 Team) als auch Jahresabos ($149 Pro / $299 Team) lassen sich jederzeit im Stripe-Kundenportal kündigen.

### Braucht das CI-Gate einen LLM-API-Key oder Quellcode-Upload?

Nein. Alle 18 AI/MCP/RLS-Regeln und Lockfile-Checks laufen zu 100 % lokal im Runner ohne LLM-Aufrufe oder Quellcode-Upload.

### Was passiert, wenn der CI-Runner offline ist?

Verifizierte Pro/Team-Keys cachen das aktuelle Threat-Intel-Snapshot lokal mit 72 Stunden Offline-Kulanzzeit.

### Wie funktioniert die 14-Tage-Geld-zurück-Garantie?

Schreiben Sie innerhalb von 14 Kalendertagen an pro@archray.dev; wir erstatten binnen 2 Werktagen zu 100 % über Stripe.

## Vier Integrationswege

### PR / CI Security-Gate CLI (ohne LLM-Key)

```sh
npx -y @archray/cli check --fail-on p0 --format sarif
```

### Lokales Stdio & Remote HTTP MCP

```sh
npx -y @archray/mcp
```

Lokales MCP: `npx -y @archray/mcp` · Remote MCP: `https://mcp.archray.dev/mcp` · Auch über [Glama Connector](https://glama.ai/mcp/connectors/io.github.loofare/archray) (`io.github.loofare/archray`).

### GitHub Action PR-Gate (SARIF + HTML-Bericht)

```sh
- uses: loofare/ArchRay@v0.8.0
  with:
    mode: check
    fail-on: p0
    sarif-file: archray-results.sarif
    report-file: archray-report.html
    api-key: ${{ secrets.ARCHRAY_API_KEY }}
```

Der alte Unterpfad `loofare/ArchRay/actions/sbom-sync@v0.7.1` bleibt unterstützt.

## Zwei Datenschutzmodi. Kein Quellcode-Upload.

| Daten | standard | strict |
| --- | --- | --- |
| Paketname + Version | ✓ | ✓ |
| Scope / Layer / Exposition | ✓ | – |
| Quellcode, Pfade, .env, Secrets | – | – |
| Private Paketnamen / Registries | – | – |

E-Mails im strikten Modus raten keine Pfade, sondern geben einen lokalen Befehl aus wie `archray audit . --advisory ARC-2026-0110 --prompt`.

## API-Key verloren? Per E-Mail wiederherstellen

Geben Sie Ihre Checkout-E-Mail-Adresse ein. Bei aktivem Pro- oder Team-Abo senden wir Key und Portal-Link erneut über alerts@archray.dev.

Karte ändern, Rechnungen laden oder jederzeit kündigen im [Stripe-Kundenportal](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00).

## Enterprise & Partnerschaft

Benötigen Sie 50+ Repositories, private Self-Hosted-Hubs oder individuelle Sicherheitsregeln? Schreiben Sie uns Ihren Stack.

- E-Mail: [pro@archray.dev](mailto:pro@archray.dev)
- GitHub Discussions: [github.com/loofare/ArchRay/discussions](https://github.com/loofare/ArchRay/discussions)

Die kostenlose lokale Basis bleibt ohne Konto und ohne Kreditkarte voll nutzbar.
