# Ship AI-built code without exposed data or poisoned skills.

- **Canonical URL**: https://archray.dev/pro/
- **Summary**: Ship AI-built code without exposed data or poisoned skills. Free MIT ($0), Pro ($19/mo or $149/yr, $0.41/day) & Team ($39/mo or $299/yr, 25 repos flat).
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Local MIT CLI & 3D/2D maps stay $0 forever with unredacted file:line output. Pro ($0.41/day) & Team unlock PR merge blocking, --baseline debt freeze, live MCP/Skill feeds & signed HTML/PDF audit reports.

- No source upload · Zero CI LLM key
- PR Gate + SARIF / HTML reports
- Cancel anytime · 14-day refund

## Plans & pricing

### Free

$0 · MIT open source

Unredacted file:line CLI check (18 baseline rules), 3D/2D maps & local Stdio MCP. Free for commercial use.

- Local 3D/2D viewer & health score (MIT)
- CLI check (18 rules, unredacted file:line)
- Local Stdio MCP (6 tools) & SARIF 2.1.0 output
- 1 trial project on weekly public digest

### Pro

$19/mo · or $149/yr ($0.41/day · save 35%)

Up to 5 repos: automated PR merge gate, fresh cloud MCP/Skill poison feeds, 72h offline grace & signed HTML/PDF reports.

- Up to 5 guarded repositories
- Fresh cloud threat intel + MCP/Skill poison feeds
- 72h offline CI grace + signed HTML/PDF reports
- Instant P0 email + Slack/Feishu/DingTalk webhooks

Stripe auto-renewing subscription (Visa · Mastercard · JCB · Apple/Google Pay) · Cancel anytime · 14-day refund · Embertide Studio

### Team & Enterprise

$39/mo · or $299/yr (25 repos flat, no per-seat tax)

Up to 25 repos flat: --baseline legacy-debt freeze, signed HTML/PDF audit report pack, SBOM sync & strict zero-metadata mode.

- Up to 25 guarded repos flat (no per-seat tax)
- --baseline legacy-debt freeze + signed audit pack
- Strict zero-metadata privacy mode
- Shared team keys & priority triage

Stripe auto-renewing subscription (Visa · Mastercard · JCB · Apple/Google Pay) · Cancel anytime · 14-day refund · Embertide Studio

Cancel-anytime Stripe auto-renewing subscriptions (annual saves 35%). API key arrives by email in seconds; manage billing anytime via the [Stripe Customer Portal](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00) · 14-day refund policy: [Terms](https://archray.dev/legal/terms/) · [Privacy](https://archray.dev/legal/privacy/) · [Refunds](https://archray.dev/legal/refund/).

## Frequently asked questions before subscribing

### Can I cancel my Pro or Team subscription anytime?

Yes. Both monthly ($19 Pro / $39 Team) and annual ($149 Pro / $299 Team) plans are cancel-anytime subscriptions managed in the Stripe Customer Portal, keeping access until period end.

### Does the CI PR gate require an LLM API key or upload source code?

Never. All 18 AI/MCP/Supabase/Blast-Radius rules and lockfile parsing run 100% locally in your runner with zero LLM calls and zero source code upload.

### What happens if my CI runner loses access to mcp.archray.dev?

Verified Pro/Team keys cache the latest threat intel and MCP/Skill poison snapshot locally with a 72-hour offline grace window before falling back to baseline rules.

### How does the 14-day no-questions-asked refund work?

Email pro@archray.dev within 14 calendar days of your initial charge from your checkout email and we will issue a 100% refund via Stripe within 2 business days.

## Four ways to integrate

### PR / CI Security Gate CLI (Zero LLM Key)

```sh
npx -y @archray/cli check --fail-on p0 --format sarif
```

### Local Stdio & Remote HTTP MCP

```sh
npx -y @archray/mcp
```

Local MCP: `npx -y @archray/mcp` · Remote MCP: `https://mcp.archray.dev/mcp` · Also on [Glama Connector](https://glama.ai/mcp/connectors/io.github.loofare/archray) (`io.github.loofare/archray`).

### GitHub Action PR Gate (SARIF + HTML Report)

```sh
- uses: loofare/ArchRay@v0.8.0
  with:
    mode: check
    fail-on: p0
    sarif-file: archray-results.sarif
    report-file: archray-report.html
    api-key: ${{ secrets.ARCHRAY_API_KEY }}
```

The legacy subpath `loofare/ArchRay/actions/sbom-sync@v0.7.1` remains supported.

## Two privacy modes. Zero source upload.

| Data | standard | strict |
| --- | --- | --- |
| Package name + version | ✓ | ✓ |
| Scope / layer / exposure | ✓ | – |
| Source code, paths, .env, secrets | – | – |
| Private package names / registries | – | – |

Strict-mode emails never guess paths. They print a local command such as `archray audit . --advisory ARC-2026-0110 --prompt`.

## Lost your API key? Recover it by email

Enter the checkout email you used on Stripe. If an active Pro or Team subscription exists, we will email your key and portal link from alerts@archray.dev.

Need to update a card, download invoices, or cancel anytime? Open the [Stripe Customer Portal](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00).

## Enterprise & partnership

Need 50+ repositories, private self-hosted intelligence hubs, custom security policies or architecture deep-dives? Tell us your stack and constraints.

- Email: [pro@archray.dev](mailto:pro@archray.dev)
- GitHub Discussions: [github.com/loofare/ArchRay/discussions](https://github.com/loofare/ArchRay/discussions)

The free local base remains fully usable without an account or credit card.
