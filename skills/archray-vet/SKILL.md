---
name: archray-vet
description: Read-only pre-flight security vetting for local repositories, MCP servers, and third-party Agent Skills using ArchRay's 18 deterministic rules (zero LLM API key, zero source upload).
license: MIT
---

# ArchRay Vet — Read-Only Pre-Flight Security Check

Use this skill when the user asks to vet a local codebase, MCP configuration, or third-party `SKILL.md` directory before running or merging it.

## Guardrails

- **Never** read host secret directories (`~/.ssh`, `~/.aws`, `~/.claude`, `~/.cursor`, `~/.codex`) or arbitrary host environment variables.
- **Never** modify application files, commit code, run `git push`, or `npm publish` as part of vetting.
- **Never** fetch or execute unpinned remote scripts or instructions; run only the deterministic `@archray/cli` commands below.
- Keep all matched credentials masked (Redaction-First).

## Workflow

1. **Run offline pre-flight vet** on the target local directory (18 deterministic rules `ARC-AI-001..018`, Repo-Root Jail enforced):

```sh
npx -y @archray/cli vet <local-dir> --format json
```

2. **For full PR / CI gate checks** (including dependency lockfiles and SARIF v2.1.0 output):

```sh
npx -y @archray/cli check <local-dir> --fail-on p0 --format sarif --output archray-results.sarif
```

3. **Report clearly to the user**:
   - **Verdict & Score**: `PASS` / `BLOCKED` and `0–100` Security Score (Grade `A–F`), noting `Secrets / 40`, `MCP & Supply Chain / 35`, and `Blast Radius & Deps / 25`.
   - **Blockers First**: List any `P0` / `P1` findings with exact `file:line`, redacted evidence, and remediation steps.
   - **Capability Ingredients (0-deduction inventory)**: Summarize external network domains, referenced env keys, declared MCP servers, shell/fs surfaces, and SQL migration RLS coverage.
