/**
 * Signed-Grade Deliverable Audit Reports (Markdown & print-to-PDF HTML) for `archray check`.
 * All findings are strictly Redaction-First before reaching this layer.
 */
import { createHash } from 'node:crypto';
import type { CheckResult } from './check';

function escHtml(s: string): string {
  return String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function computeReportSha256(result: CheckResult): string {
  const payload = {
    checked_at: result.checked_at,
    repo_digest: result.repo_digest,
    snapshot_version: result.license.snapshot_version ?? 'local',
    snapshot_sha256: result.license.snapshot_sha256 ?? 'none',
    score: result.security_score.total,
    counts: result.counts,
    baseline_exempted: result.baseline?.exempted_count ?? 0,
    ai_rules: result.ai_findings.map((f) => `${f.rule_id}:${f.file}:${f.line}:${f.severity}`),
    dep_rules: result.dependency_findings.map((d) => `${d.advisory?.advisory_id ?? d.vuln_id}:${d.component.name}@${d.component.version}`),
  };
  return createHash('sha256').update(JSON.stringify(payload)).digest('hex');
}

export function renderMarkdownReport(result: CheckResult): string {
  const s = result.security_score;
  const reportSha = computeReportSha256(result);
  const lines: string[] = [
    `# ArchRay Signed Security & Supply-Chain Audit Report`,
    '',
    `- **Verdict**: ${result.gate.passed ? 'PASS' : 'BLOCKED'} (Exit Code \`${result.gate.exit_code}\`, Fail-On: \`${result.gate.fail_on}\`)`,
    `- **Security Score**: **${s.total} / 100** (Grade **${s.grade}**${s.capped_by_p0 ? ' · capped at 59 by P0 blocker' : ''})`,
    `- **Active Findings**: **${result.counts.p0} P0** · **${result.counts.p1} P1** · **${result.counts.p2} P2** (${result.counts.total} total)`,
    `- **Files Scanned**: ${result.files_scanned} (${result.duration_ms} ms) · **License**: \`${result.license.mode}\` (\`${result.license.tier}\`)`,
    `- **Checked At**: ${result.checked_at}`,
    `- **Repository Digest (SHA-256)**: \`${result.repo_digest}\``,
    `- **Intel Snapshot**: \`${result.license.snapshot_version ?? 'bundled-baseline'}\` (SHA-256: \`${result.license.snapshot_sha256 ?? 'n/a'}\`)`,
    `- **Report Attestation Hash (SHA-256)**: \`${reportSha}\``,
  ];

  if (result.baseline) {
    lines.push(
      `- **Baseline Legacy Freeze**: ${result.baseline.enabled ? `ACTIVE (\`${result.baseline.path}\`) · **${result.baseline.exempted_count} exempted** (${result.baseline.exempted_p0} P0, ${result.baseline.exempted_p1} P1, ${result.baseline.exempted_p2} P2)` : `SAVED (\`${result.baseline.path}\`, ${result.baseline.saved_entries ?? 0} entries)`}`,
    );
  }

  lines.push(
    '',
    `## Dimension Breakdown`,
    '',
    `| Dimension | Score | Max |`,
    `| --- | ---: | ---: |`,
    `| Secrets & Auth | ${s.dimensions.secrets_and_auth.score} | ${s.dimensions.secrets_and_auth.max} |`,
    `| MCP & Agent Supply Chain | ${s.dimensions.mcp_and_agent_supply_chain.score} | ${s.dimensions.mcp_and_agent_supply_chain.max} |`,
    `| Dependency & Blast Radius | ${s.dimensions.dependency_and_blast_radius.score} | ${s.dimensions.dependency_and_blast_radius.max} |`,
    '',
  );

  if (result.gate.reasons.length) {
    lines.push(`## Gate Blockers`, '');
    for (const r of result.gate.reasons) lines.push(`- ${r}`);
    lines.push('');
  }

  lines.push(`## AI & Vibe-Coding Security Findings (${result.ai_findings.length})`, '');
  if (!result.ai_findings.length) {
    lines.push('No active AI/MCP/Auth/Blast-Radius findings detected.', '');
  } else {
    lines.push(`| Severity | Rule | Location | Summary | Remediation |`);
    lines.push(`| --- | --- | --- | --- | --- |`);
    for (const f of result.ai_findings) {
      const loc = `\`${f.file}:${f.line}\``;
      lines.push(`| **${f.severity}** | \`${f.rule_id}\` | ${loc} | ${f.message.replace(/\|/g, '\\|')} | ${f.remediation.replace(/\|/g, '\\|')} |`);
    }
    lines.push('');
  }

  if (result.dependency_findings.length) {
    lines.push(`## Dependency & Middleware Findings (${result.dependency_findings.length})`, '');
    lines.push(`| Urgency | Component | Advisory / CVE | Minimal Safe Version |`);
    lines.push(`| --- | --- | --- | --- |`);
    for (const d of result.dependency_findings.slice(0, 50)) {
      lines.push(`| ${d.urgency} | \`${d.component.ecosystem}:${d.component.name}@${d.component.version}\` | \`${d.advisory?.advisory_id ?? d.vuln_id}\` | ${d.minimal_safe_version ?? '—'} |`);
    }
    lines.push('');
  }

  const cap = result.capability_ingredients;
  lines.push(
    `## Capability Ingredients (0-Deduction Inventory)`,
    '',
    `- **Known-Safe API Domains**: ${cap.network_domains.known_safe.join(', ') || 'none'}`,
    `- **External Network Domains**: ${cap.network_domains.external.join(', ') || 'none'}`,
    `- **Env Keys Referenced**: ${cap.env_keys_referenced.join(', ') || 'none'}`,
    `- **AI Instruction Files**: ${cap.ai_instruction_files.join(', ') || 'none'}`,
    `- **MCP Servers Declared**: ${cap.mcp_servers.length}`,
    `- **SQL Migrations**: ${cap.database_migrations.files} files · ${cap.database_migrations.tables_created} tables · ${cap.database_migrations.rls_enabled} RLS enabled · ${cap.database_migrations.policies_defined} policies`,
    '',
    `---`,
    `*Verified locally by [ArchRay v0.8.0](https://archray.dev/) — Zero-Upload AI Code, MCP Supply-Chain & Architecture Security Gate (\`npx -y @archray/cli check --fail-on p0\`).*`,
    '',
  );

  return lines.join('\n');
}

export function renderHtmlReport(result: CheckResult): string {
  const s = result.security_score;
  const cap = result.capability_ingredients;
  const reportSha = computeReportSha256(result);
  const badgeColor = result.gate.passed ? '#166534' : '#991b1b';
  const badgeBg = result.gate.passed ? '#dcfce7' : '#fee2e2';

  const aiRows = result.ai_findings.map((f) => {
    const sevCls = f.severity === 'P0' ? 'p0' : f.severity === 'P1' ? 'p1' : f.severity === 'P2' ? 'p2' : 'info';
    return `<tr>
      <td><span class="sev ${sevCls}">${escHtml(f.severity)}</span></td>
      <td><code>${escHtml(f.rule_id)}</code></td>
      <td><code>${escHtml(f.file)}:${f.line}</code></td>
      <td><strong>${escHtml(f.message)}</strong><br /><small>${escHtml(f.evidence.snippet)}</small></td>
      <td>${escHtml(f.remediation)}</td>
    </tr>`;
  }).join('\n');

  const depRows = result.dependency_findings.slice(0, 50).map((d) => {
    const sevCls = d.urgency === 'P0_URGENT' ? 'p0' : d.urgency === 'P1_IMPORTANT' ? 'p1' : 'p2';
    return `<tr>
      <td><span class="sev ${sevCls}">${escHtml(d.urgency)}</span></td>
      <td><code>${escHtml(d.component.ecosystem)}:${escHtml(d.component.name)}@${escHtml(d.component.version)}</code></td>
      <td><code>${escHtml(d.advisory?.advisory_id ?? d.vuln_id)}</code></td>
      <td><code>${escHtml(d.minimal_safe_version ?? '—')}</code></td>
    </tr>`;
  }).join('\n');

  const baselineHtml = result.baseline
    ? `<div class="attest-row"><span>Baseline Freeze</span><code>${result.baseline.enabled ? `ACTIVE (${result.baseline.path}) · ${result.baseline.exempted_count} exempted (${result.baseline.exempted_p0} P0, ${result.baseline.exempted_p1} P1, ${result.baseline.exempted_p2} P2)` : `SAVED (${result.baseline.path}, ${result.baseline.saved_entries ?? 0} entries)`}</code></div>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>ArchRay Signed Security Audit Report</title>
<style>
  :root { color-scheme: light; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
  body { margin: 0; padding: 32px 20px; background: #faf8f5; color: #1c1917; line-height: 1.5; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .wrap { max-width: 1040px; margin: 0 auto; background: #fff; border: 1.5px solid #17130c; border-radius: 14px; padding: 28px 32px; box-shadow: 6px 6px 0 rgba(23,19,12,.12); }
  header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; border-bottom: 2px solid #17130c; padding-bottom: 18px; }
  .kicker { font-size: 11px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #57534e; margin-bottom: 4px; }
  h1 { margin: 0; font-size: 22px; }
  .meta { color: #57534e; font-size: 13px; margin-top: 4px; }
  .verdict { font-weight: 800; padding: 9px 16px; border-radius: 999px; background: ${badgeBg}; color: ${badgeColor}; border: 1.5px solid ${badgeColor}; font-size: 14px; }
  .attest { margin: 18px 0; padding: 14px 16px; border: 1.5px dashed #a8a29e; border-radius: 10px; background: #fcfbf9; display: grid; gap: 6px; font-size: 12.5px; }
  .attest-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
  .attest-row span { color: #57534e; font-weight: 700; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; margin: 20px 0; }
  .card { border: 1.5px solid #e7e5e4; border-radius: 10px; padding: 14px 16px; background: #fcfbf9; break-inside: avoid; }
  .card b { display: block; font-size: 24px; margin-top: 4px; }
  .card span { font-size: 12px; color: #78716c; text-transform: uppercase; letter-spacing: .04em; }
  h2 { font-size: 17px; margin: 26px 0 10px; break-after: avoid; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 12px; }
  th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #e7e5e4; vertical-align: top; }
  th { background: #f5f5f4; font-weight: 700; }
  tr { break-inside: avoid; }
  code { background: #f5f5f4; padding: 2px 5px; border-radius: 4px; font-size: 12px; word-break: break-all; }
  .sev { display: inline-block; padding: 2px 8px; border-radius: 999px; font-weight: 700; font-size: 11px; }
  .sev.p0 { background: #fee2e2; color: #991b1b; }
  .sev.p1 { background: #fef3c7; color: #92400e; }
  .sev.p2 { background: #e0f2fe; color: #075985; }
  .sev.info { background: #f5f5f4; color: #57534e; }
  small { color: #57534e; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; display: inline-block; margin-top: 4px; }
  footer { margin-top: 28px; font-size: 12px; color: #78716c; border-top: 1.5px solid #e7e5e4; padding-top: 12px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
  @page { size: A4; margin: 14mm; }
  @media print { body { background: #fff; padding: 0; } .wrap { border: 1px solid #17130c; box-shadow: none; } }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <div class="kicker">ARCHRAY ZERO-UPLOAD SECURITY ATTESTATION</div>
      <h1>ArchRay Security &amp; Supply-Chain Audit Report</h1>
      <div class="meta">Checked ${escHtml(result.checked_at)} · ${result.files_scanned} files (${result.duration_ms} ms) · Mode: ${escHtml(result.license.mode)} (${escHtml(result.license.tier)})</div>
    </div>
    <div class="verdict">${result.gate.passed ? 'PASS' : 'BLOCKED'} · ${s.total}/100 (${escHtml(s.grade)})</div>
  </header>
  <section class="attest">
    <div class="attest-row"><span>Repository Digest (SHA-256)</span><code>${escHtml(result.repo_digest)}</code></div>
    <div class="attest-row"><span>Intel Snapshot Version &amp; SHA-256</span><code>${escHtml(result.license.snapshot_version ?? 'bundled-baseline')} · ${escHtml(result.license.snapshot_sha256 ?? 'n/a')}</code></div>
    <div class="attest-row"><span>Report Attestation Hash (SHA-256)</span><code>${escHtml(reportSha)}</code></div>
    ${baselineHtml}
  </section>
  <section class="grid">
    <div class="card"><span>Security Score</span><b>${s.total} / 100 (${escHtml(s.grade)})</b></div>
    <div class="card"><span>Secrets &amp; Auth</span><b>${s.dimensions.secrets_and_auth.score} / 40</b></div>
    <div class="card"><span>MCP &amp; Supply Chain</span><b>${s.dimensions.mcp_and_agent_supply_chain.score} / 35</b></div>
    <div class="card"><span>Blast Radius &amp; Deps</span><b>${s.dimensions.dependency_and_blast_radius.score} / 25</b></div>
  </section>
  <h2>AI &amp; Vibe-Coding Findings (${result.counts.p0} P0 · ${result.counts.p1} P1 · ${result.counts.p2} P2)</h2>
  ${result.ai_findings.length
    ? `<table><thead><tr><th>Severity</th><th>Rule</th><th>Location</th><th>Finding</th><th>Remediation</th></tr></thead><tbody>${aiRows}</tbody></table>`
    : `<p>Zero active AI/MCP/Auth/Blast-Radius findings detected.</p>`}
  <h2>Dependency &amp; Middleware Findings (${result.dependency_findings.length})</h2>
  ${result.dependency_findings.length
    ? `<table><thead><tr><th>Urgency</th><th>Component</th><th>Advisory / CVE</th><th>Minimal Safe Version</th></tr></thead><tbody>${depRows}</tbody></table>`
    : `<p>Zero reachable dependency or middleware findings detected.</p>`}
  <h2>Capability Ingredients (0-Deduction Inventory)</h2>
  <ul>
    <li><strong>Known-Safe API Domains:</strong> ${escHtml(cap.network_domains.known_safe.join(', ') || 'none')}</li>
    <li><strong>External Domains:</strong> ${escHtml(cap.network_domains.external.join(', ') || 'none')}</li>
    <li><strong>Env Keys Referenced:</strong> ${escHtml(cap.env_keys_referenced.join(', ') || 'none')}</li>
    <li><strong>AI Instruction Files:</strong> ${escHtml(cap.ai_instruction_files.join(', ') || 'none')}</li>
    <li><strong>MCP Servers Declared:</strong> ${cap.mcp_servers.length}</li>
    <li><strong>SQL Migrations:</strong> ${cap.database_migrations.files} files · ${cap.database_migrations.tables_created} tables · ${cap.database_migrations.rls_enabled} RLS enabled · ${cap.database_migrations.policies_defined} policies</li>
  </ul>
  <footer>
    <span>Verified locally by <a href="https://archray.dev/">ArchRay v0.8.0</a> · Zero-Upload AI Code, MCP &amp; Architecture Security Gate (Redaction-First).</span>
    <span><code>npx -y @archray/cli check --fail-on p0</code> · Print / Save as PDF ready</span>
  </footer>
</div>
</body>
</html>`;
}
