# ArchRay vs Snyk, Dependabot & Semgrep

- **Canonical URL**: https://archray.dev/compare/snyk-dependabot-semgrep/
- **Summary**: Compare Snyk, GitHub Dependabot, Semgrep, and ArchRay on reachable CVE noise filtering (66% cut), Supabase RLS checks, MCP skill poisoning, and pricing.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Traditional dependency and SAST tools were built before AI coding agents began writing SQL migrations, bundling frontend secrets, and installing community MCP servers and SKILL.md rules.

Choose by concrete engineering workload: Need free automated dependency bump PRs on GitHub -> Keep Dependabot enabled. Need enterprise multi-language custom AST SAST policies -> Choose Semgrep. Need full enterprise container/IaC compliance suites -> Choose Snyk. Need a zero-upload PR security gate for AI-built codebases that catches disabled Supabase RLS, leaked keys, poisoned `SKILL.md`/`.mcp.json` plugins, and cuts 66% of unreachable CVE noise without per-seat pricing ($0 MIT local forever free; Pro $19/mo or Team $39/mo for 25 repos flat) -> Choose ArchRay.

## 1. Capability & Pricing Matrix (2027 Verified)

Dependabot and Snyk excel at matching lockfiles against public CVE feeds, while Semgrep excels at language-specific AST patterns. ArchRay closes the three blind spots that break AI-generated repositories right before launch: cross-migration Supabase RLS gaps, MCP/Skill prompt-injection supply-chain poisoning, and alert fatigue from unreachable build-time CVEs.

| Dimension | ArchRay (v0.8.0) | Snyk Open Source / Code | GitHub Dependabot | Semgrep |
| --- | --- | --- | --- | --- |
| Source Code Residency | 100% local / CI runner (zero source upload) | Cloud SaaS analysis by default | GitHub-hosted manifest scan | Local CLI + Cloud rules/dashboard |
| CVE Noise Filtering | 66% noise cut via L0–L9 exposure & prod reachability (5,025 deps -> 710 OSV -> 9 P0) | Reachability on paid tiers | Flat lockfile matching (high volume) | Supply Chain reachability (paid) |
| Supabase Cross-Migration RLS | Built-in SQL replay (`ARC-AI-014` catches disabled RLS & `USING (true)`) | Not covered | Not covered | Custom SQL regex only (no cross-file replay) |
| MCP & Agent Skill Poisoning | Built-in (`ARC-AI-006..015`: `SKILL.md` stego, `.mcp.json` creds, unpinned `*`) | Separate experimental scripts | Not covered | Requires custom community rules |
| Legacy Debt Freeze (`--baseline`) | 1 command (`--save-baseline` blocks only new PR regressions) | Ignore rules in cloud UI | Dismiss per alert in GitHub UI | Baseline branch diffing |
| Deliverable Audit Reports | Signed self-contained HTML/PDF + SARIF 2.1.0 | Enterprise PDF/dashboard reports | GitHub Security tab only | Cloud dashboard + SARIF |
| Team Pricing (10 devs / 25 repos) | $0 MIT local · Pro $19/mo (5 repos) · Team $39/mo ($299/yr flat, no seat tax) | Per-contributing-developer seat pricing | $0 for public & basic Dependabot; GHAS per committer | Free OSS CLI; paid per-contributor cloud |

## 2. When to Keep Snyk, Dependabot, or Semgrep (and How to Pair Them)

Security gates work best when layered without overlapping seat taxes or noisy duplicate PR comments:

- Keep GitHub Dependabot turned on for automated patch PR generation, and let `loofare/ArchRay@v0.8.0` triage which CVEs actually sit on a public L0–L3 entrypoint.
- Choose Semgrep when a dedicated AppSec team writes custom intra-procedural AST taint rules across Java, Go, or Python services.
- Choose Snyk when enterprise procurement requires a single vendor covering container base images, Terraform IaC, and FedRAMP/SOC2 governance dashboards.
- Add ArchRay when shipping fast with Claude Code, Cursor, or Codex and you need a zero-LLM-key PR gate that blocks exposed Supabase tables, leaked `NEXT_PUBLIC_` / `service_role` secrets, and poisoned `.mcp.json` / `SKILL.md` configs at a flat repo price.

## 3. Replace Alert Fatigue With a 4-Step Zero-Upload PR Gate

Adopting ArchRay on an existing repository takes under two minutes without stalling active feature branches on year-old technical debt:

1. Run `npx -y @archray/cli check --fail-on p0` locally once to inspect unredacted `file:line` blockers across all 18 AI/MCP/RLS rules and lockfile advisories.
2. If legacy findings cannot be fixed today, run `npx -y @archray/cli check --save-baseline` and commit `.archray/baseline.json` so CI only blocks newly introduced regressions.
3. Add `.github/workflows/archray.yml` using `loofare/ArchRay@v0.8.0` with `fail-on: p0` and upload `archray-results.sarif` to GitHub Code Scanning.
4. Optional: attach `ARCHRAY_API_KEY` (Pro $19/mo or Team $39/mo) to unlock daily live MCP/Skill poison feeds, OSV `MAL-*` malicious package blocklists, 72h offline CI grace, and signed HTML/PDF audit reports.

```sh
name: ArchRay PR Security Gate
on: [pull_request]
jobs:
  security-gate:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      security-events: write
    steps:
      - uses: actions/checkout@v4
      - uses: loofare/ArchRay@v0.8.0
        with:
          mode: check
          fail-on: p0
          baseline-file: .archray/baseline.json
          sarif-file: archray-results.sarif
          report-file: archray-report.html
          api-key: ${{ secrets.ARCHRAY_API_KEY }}
```

## Frequently Asked Questions

### Does ArchRay upload my proprietary source code or require an OpenAI/Anthropic key in CI?

Never. All 18 deterministic AI/MCP/RLS rules and lockfile reachability checks execute 100% locally inside your terminal or GitHub Actions runner with zero LLM API calls and zero source upload.

### Why does ArchRay charge per repository cap ($19/mo for 5 repos, $39/mo for 25 repos) instead of per developer seat?

Per-seat security pricing punishes teams for adding contributors or using AI coding agents. Flat repository tiers let every developer and coding agent run unlimited checks without seat-count friction.

### Can I use the free MIT CLI forever without creating an account?

Yes. `@archray/cli` and `@archray/mcp` are MIT-licensed with unredacted `file:line` output, 18 baseline rules, SARIF 2.1.0 export, and offline 3D/2D architecture maps at $0 forever.

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
