# AI Dependency Upgrade Guardrails

- **Canonical URL**: https://archray.dev/guides/ai-dependency-upgrade-guardrails/
- **Summary**: Give coding agents a deterministic package: exact branch, safe version, real blast radius and stop conditions instead of a vague upgrade prompt.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

An agent needs a bounded task, not a wish. ArchRay renders a package with the installed version, fixed version, architecture impact, breaking hints, verification steps and explicit stop conditions.

Use the local prompt when you already have a card. Paste it into Claude Code, Cursor, Codex or any agent; require a plan first, then the smallest patch, then test and lockfile verification.

## 1. What a repair package contains

The package is generated from the same verified card and graph that produced the finding. It names the exact installed version and exact safe version; there is no “upgrade to latest” shortcut.

| Section | Purpose |
| --- | --- |
| Decision card | urgency, evidence, fixed version, branch EOL |
| Architecture impact | direct, upstream, mustKeep, flows |
| Upgrade path | affected range → minimum safe version |
| Guardrails | no push, no publish, no production, no secrets |
| Verification | tests, lockfile consistency, smoke checks |

## 2. Run it locally

The strict command needs only the advisory id and the local card file. It prints the package without sending project metadata anywhere.

```sh
# 1) Scan and audit locally (no source upload)
archray scan . --json
archray audit . --offline --advisories docs/phase0/sample-advisories.json

# 2) Ask for one card's copy-ready repair package
archray audit . --advisory ARC-2026-0110 --prompt
```

## 3. Review the agent, not just the diff

Require the agent to restate the affected module, the contract it must preserve and the rollback path. A patch that changes unrelated files or hides a second lockfile copy is a failed repair.

- Reject upgrades that silently change major branches.
- Require explicit lockfile consistency checks.
- Keep the generated package with the pull request for auditability.

## Frequently Asked Questions

### Can an agent run this without a hub account?

Yes. Use `archray audit --offline --advisories --advisory --prompt` and the package is rendered entirely locally.

### Does the prompt guarantee a safe upgrade?

No. It bounds the task and exposes the evidence; tests and human review still decide whether the change is safe.

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
