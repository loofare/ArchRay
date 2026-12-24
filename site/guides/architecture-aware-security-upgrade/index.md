# Architecture-Aware Security Upgrade Audit

- **Canonical URL**: https://archray.dev/guides/architecture-aware-security-upgrade/
- **Summary**: Use OSV, impactOf blast radius and branch-level minimum safe versions to turn noisy dependency alerts into a small, verified upgrade queue.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Raw vulnerability feeds are noisy. ArchRay joins each finding to the module that imports it, then shows direct neighbours, upstream callers, contracts and flows before any upgrade starts.

Run `archray scan` and `archray audit`; keep only findings with a reachable production path and a known fixed version. Use impactOf to decide the blast radius, then ask the local agent for a minimal patch and verification steps.

## 1. Measure the real signal, not the alert count

A package can be present in a lockfile without being reachable from a production entrypoint. ArchRay records the importing module, attribution chain and exposure before assigning urgency.

| Stage | Question | Decision |
| --- | --- | --- |
| Raw OSV entries | Is the package installed? | Keep for inventory |
| Production reachability | Is it imported by a prod entrypoint? | Drop dev-only noise |
| Graph ownership | Which module owns the import? | Assign a layer and owner |
| Fixed version | Is a safe branch known? | Create an actionable finding |

## 2. Read the blast radius before editing

impactOf returns the module, direct neighbours, upstream callers, must-keep contracts and affected business flows. A major upgrade that touches a gateway contract is a different decision from a patch in a leaf library.

- Use `mustKeep` as the review checklist for API shape and protocol contracts.
- Upgrade the narrowest branch first; keep lockfile duplicates visible.
- For strict environments, print the local command instead of uploading project metadata.

## 3. Produce a minimal, reviewable package

The local agent receives the installed version, minimum safe version, branch path and guardrails. It must not publish, push or touch production.

```sh
# 1) Scan and audit locally (no source upload)
archray scan . --json
archray audit . --offline --advisories docs/phase0/sample-advisories.json

# 2) Ask for one card's copy-ready repair package
archray audit . --advisory ARC-2026-0110 --prompt
```

## Frequently Asked Questions

### Does ArchRay replace OSV or Dependabot?

No. It uses OSV/KEV/EPSS as signals, then adds repository ownership, reachability and architecture impact so a human can prioritise.

### What does 66% noise reduction mean?

It is the measured P2 share in the Phase 0 benchmark after scope, attribution and reachability filters — not a guarantee for every repository.

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
