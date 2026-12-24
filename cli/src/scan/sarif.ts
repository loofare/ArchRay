/**
 * SARIF v2.1.0 serializer for `archray check --format sarif`.
 * Compatible with GitHub Code Scanning (`github/codeql-action/upload-sarif@v3`).
 */
import { AI_RULE_CATALOG } from '../../../core/src/ai-security';
import type { CheckResult } from './check';

declare const __ARCHRAY_VERSION__: string;
const SARIF_TOOL_VERSION = typeof __ARCHRAY_VERSION__ === 'string' ? __ARCHRAY_VERSION__ : '0.7.1';

function sarifLevel(sev: string): 'error' | 'warning' | 'note' {
  if (sev === 'P0' || sev === 'P0_URGENT') return 'error';
  if (sev === 'P1' || sev === 'P1_IMPORTANT') return 'warning';
  return 'note';
}

export function buildSarifReport(result: CheckResult): Record<string, unknown> {
  const rulesMap = new Map<string, Record<string, unknown>>();
  const results: Array<Record<string, unknown>> = [];

  for (const f of result.ai_findings) {
    if (!rulesMap.has(f.rule_id)) {
      const meta = AI_RULE_CATALOG[f.rule_id];
      rulesMap.set(f.rule_id, {
        id: f.rule_id,
        name: meta.title,
        shortDescription: { text: meta.title },
        fullDescription: { text: `${meta.title} (${meta.dimension})` },
        helpUri: 'https://archray.dev/pro/',
        properties: {
          tags: ['security', 'ai-security', meta.dimension, ...(f.cwe ? [f.cwe] : [])],
          'security-severity': f.severity === 'P0' ? '9.0' : f.severity === 'P1' ? '6.5' : '3.0',
        },
      });
    }
    results.push({
      ruleId: f.rule_id,
      level: sarifLevel(f.severity),
      message: {
        text: `${f.message} Remediation: ${f.remediation} (Evidence: ${f.evidence.matched})`,
      },
      locations: [
        {
          physicalLocation: {
            artifactLocation: {
              uri: f.file === '.' ? 'package.json' : f.file.replace(/^\.\//, ''),
              uriBaseId: '%SRCROOT%',
            },
            region: {
              startLine: Math.max(1, f.line || 1),
            },
          },
        },
      ],
      properties: {
        archray_severity: f.severity,
        dimension: f.dimension,
        snippet: f.evidence.snippet,
      },
    });
  }

  for (const d of result.dependency_findings) {
    const ruleId = d.advisory?.advisory_id ?? d.vuln_id;
    if (!rulesMap.has(ruleId)) {
      rulesMap.set(ruleId, {
        id: ruleId,
        name: `${d.component.ecosystem}:${d.component.name} ${ruleId}`,
        shortDescription: { text: d.summary || `${d.component.name} vulnerability ${ruleId}` },
        helpUri: d.advisory
          ? `https://archray.dev/advisories/${encodeURIComponent(d.advisory.component.tech_id)}/${d.advisory.advisory_id.toLowerCase()}/`
          : 'https://archray.dev/advisories/',
        properties: {
          tags: ['security', 'dependency', d.component.ecosystem],
          'security-severity': d.urgency === 'P0_URGENT' ? '9.0' : d.urgency === 'P1_IMPORTANT' ? '6.0' : '2.5',
        },
      });
    }
    const manifestHint = d.component.ecosystem === 'PyPI'
      ? 'requirements.txt'
      : d.component.ecosystem === 'Docker'
        ? 'Dockerfile'
        : 'package.json';
    results.push({
      ruleId,
      level: sarifLevel(d.urgency),
      message: {
        text: `${d.component.ecosystem}:${d.component.name}@${d.component.version} (${d.urgency})${d.minimal_safe_version ? ` -> upgrade to ${d.minimal_safe_version}` : ''}`,
      },
      locations: [
        {
          physicalLocation: {
            artifactLocation: { uri: manifestHint, uriBaseId: '%SRCROOT%' },
            region: { startLine: 1 },
          },
        },
      ],
    });
  }

  return {
    $schema: 'https://raw.githubusercontent.com/oasis-tcs/sarif-spec/main/sarif-2.1/schema/sarif-schema-2.1.0.json',
    version: '2.1.0',
    runs: [
      {
        tool: {
          driver: {
            name: 'ArchRay',
            semanticVersion: SARIF_TOOL_VERSION,
            informationUri: 'https://archray.dev',
            rules: [...rulesMap.values()],
          },
        },
        results,
        properties: {
          security_score: result.security_score,
          gate: result.gate,
          license_mode: result.license.mode,
        },
      },
    ],
  };
}
