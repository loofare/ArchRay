# 5-Line CI SBOM Continuous Guard

- **Canonical URL**: https://archray.dev/guides/ci-sbom-continuous-guard/
- **Summary**: Add a five-line GitHub Action that scans a lockfile, strips private metadata and refreshes the guarded project so P0 advisories arrive before an upgrade sprint.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Continuous guard should not require uploading source. The Action reuses the same scanner and sanitizer as the CLI, then refreshes one project record on every main-branch build or schedule.

Add `loofare/archray/actions/sbom-sync@main` with a repository secret. Choose standard for layer/exposure context or strict for package names and versions only. P0 goes out immediately; P1 is collected into the weekly report.

## 1. The five-line Action

The Action delegates to the local CLI, so the scan and sanitization logic stays identical to a developer running `archray watch` by hand.

```sh
- uses: loofare/archray/actions/sbom-sync@main
  with:
    hub-url: https://mcp.archray.dev
    api-key: ${{ secrets.ARCHRAY_API_KEY }}
    project-name: ${{ github.repository }}
```

## 2. Standard versus strict

Standard sends sanitized package name, version, scope, layer category and exposure booleans. Strict sends only ecosystem, name and version. Source paths, private packages and secrets never leave the runner.

| Field | standard | strict |
| --- | --- | --- |
| package + version | Yes | Yes |
| scope / layer / exposure | Yes | No |
| source code / paths / secrets | Never | Never |
| private packages | Never | Never |

## 3. P0 instant, P1 weekly, P2 silent

The guard deduplicates alerts by card, package and version. A P1 that becomes P0 re-triggers. A clean project only receives the optional monthly health report.

- P0: email plus Slack/Feishu/DingTalk webhook within the patrol window.
- P1: one weekly digest; no repeated daily noise.
- P2: counted but never pushed.

## Frequently Asked Questions

### Does the Action upload the lockfile?

No. It uploads only the sanitized component list produced by the shared CLI sanitizer.

### Can the job run on a schedule?

Yes. Run it on main-branch pushes and a daily cron; the hub deduplicates repeated project updates.

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
