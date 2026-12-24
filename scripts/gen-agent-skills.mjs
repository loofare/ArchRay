#!/usr/bin/env node
/**
 * Generate static Agent Skills, MCP, and Marketplace discovery endpoints on archray.dev:
 *   - site/skill.md
 *   - site/.well-known/agent-skills/index.json (Discovery v0.2.0 + exact sha256 digest)
 *   - site/.well-known/mcp.json
 *   - site/.well-known/mcp/server-card.json (MCP Registry 2025-12-11 schema)
 *   - site/api/v1/marketplace/{claude,codex,cursor}.json (pinned 40-char commit SHA)
 *
 * Run: npm run gen:skills
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');
const SRC_SKILL = path.join(ROOT, 'skill', 'SKILL.md');
const OUT_SKILL = path.join(SITE, 'skill.md');
const OUT_INDEX = path.join(SITE, '.well-known', 'agent-skills', 'index.json');
const OUT_MCP_JSON = path.join(SITE, '.well-known', 'mcp.json');
const OUT_SERVER_CARD = path.join(SITE, '.well-known', 'mcp', 'server-card.json');
const MARKETPLACE_DIR = path.join(SITE, 'api', 'v1', 'marketplace');

const ORIGIN = 'https://archray.dev';
const REMOTE_MCP_URL = 'https://mcp.archray.dev/mcp';
const DISCOVERY_SCHEMA = 'https://schemas.agentskills.io/discovery/0.2.0/schema.json';
const MCP_SERVER_SCHEMA = 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json';
const INSTALLED_CLI_PATH = '.archray/tool/cli/bin/archray.mjs';
const FALLBACK_SKILL_SHA = '3e6dcd432044089ddaa52f10d074e31654eb9a2d';

const pkg = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const serverMeta = JSON.parse(readFileSync(path.join(ROOT, 'server.json'), 'utf8'));
const VERSION = pkg.version || serverMeta.version || '0.7.1';

function resolvePinnedSkillSha() {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%H', '--', 'skill/SKILL.md'], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim();
    if (/^[0-9a-f]{40}$/.test(out)) return out;
  } catch {
    // Fall back to the last verified commit SHA when built outside a git checkout.
  }
  return FALLBACK_SKILL_SHA;
}

function writeJson(filePath, data) {
  mkdirSync(path.dirname(filePath), { recursive: true });
  writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function parseFrontmatter(raw) {
  const normalized = raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    throw new Error('skill/SKILL.md is missing valid YAML frontmatter');
  }
  const fields = {};
  for (const line of match[1].split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
    fields[key] = val;
  }
  return { fields, body: match[2] };
}

// 1. Generate site/skill.md and site/.well-known/agent-skills/index.json
const rawSource = readFileSync(SRC_SKILL, 'utf8');
const { fields, body } = parseFrontmatter(rawSource);

const name = fields.name;
const description = fields.description;
if (name !== 'archray') {
  throw new Error(`Expected skill name "archray", got "${name || ''}"`);
}
if (!description) {
  throw new Error('skill/SKILL.md frontmatter is missing "description"');
}

const setupSection = [
  '## Setup (via `npx skills add https://archray.dev`)',
  '',
  '- **PR / Pre-Launch Security Gate (18 deterministic rules, zero LLM key)**: run `npx -y @archray/cli check . --fail-on p0`.',
  '- **Zero-install Local MCP** (Claude Code, Cursor, Codex, Antigravity, Pi): run `npx -y @archray/mcp`.',
  `- **Offline CLI, 3D/2D viewer & schemas** (\`${INSTALLED_CLI_PATH}\`): run \`npx -y @archray/cli init --target . --agent all\`.`,
  '- **Safety Guardrails**: Never read `.env`, `~/.ssh`, `~/.aws`, or secrets; never run `git push` without explicit user approval.',
  ''
].join('\n');

const h1Regex = /^(# .+\n+)/;
if (!h1Regex.test(body.trimStart())) {
  throw new Error('skill/SKILL.md body must start with an H1 heading');
}

const resolvedBody = body
  .trimStart()
  .replace(h1Regex, `$1${setupSection}\n`)
  .replaceAll('__ARCHRAY_CLI__', INSTALLED_CLI_PATH)
  .trimEnd();

if (resolvedBody.includes('__ARCHRAY_CLI__')) {
  throw new Error('Unresolved __ARCHRAY_CLI__ placeholder remained in generated site/skill.md');
}

const publicSkill = [
  '---',
  `name: ${name}`,
  `description: ${description}`,
  'license: MIT',
  '---',
  '',
  resolvedBody,
  ''
].join('\n');

const skillBytes = Buffer.from(publicSkill, 'utf8');
const digest = `sha256:${createHash('sha256').update(skillBytes).digest('hex')}`;

mkdirSync(path.dirname(OUT_INDEX), { recursive: true });
writeFileSync(OUT_SKILL, skillBytes);

writeJson(OUT_INDEX, {
  $schema: DISCOVERY_SCHEMA,
  skills: [
    {
      name,
      type: 'skill-md',
      description,
      url: `${ORIGIN}/skill.md`,
      digest
    }
  ]
});

// 2. Generate site/.well-known/mcp.json & site/.well-known/mcp/server-card.json
const localTools = [
  {
    name: 'get_architecture',
    description: 'Read a repository architecture graph (.archray/graph.json or deterministic measured skeleton) with modules, dependencies, source paths and flows.'
  },
  {
    name: 'get_impact',
    description: 'Compute the deterministic blast radius of replacing or changing a module: direct neighbors, transitive upstream callers, contracts and affected user flows.'
  },
  {
    name: 'list_structure_issues',
    description: 'List static architecture health hotspots, coupling findings and low-replaceability lock-in modules backed by repository file evidence.'
  },
  {
    name: 'audit_dependencies',
    description: 'Run an architecture-aware dependency security audit combining lockfiles, exposure triage (P0/P1/P2), EOL middleware checks and bounded AI upgrade prompts.'
  },
  {
    name: 'audit_ai_security',
    description: 'Run 18 deterministic AI & Vibe-Coding security rules (ARC-AI-001..018) with Redaction-First masking and Repo-Root Jail for secrets, RLS, MCP/Skill supply chain and blast radius.'
  },
  {
    name: 'render_diagram',
    description: 'Build an offline single-file interactive 3D Spatial Atrium and 2D Bento HTML architecture diagram (.archray/index.html) without uploading source code.'
  }
];

const remoteTools = [
  {
    name: 'check_upgrade_advisories',
    description: 'Match sanitized public dependency components (ecosystem, name, version) against curated ArchRay advisories, KEV/EPSS signals and EOL branches.'
  },
  {
    name: 'get_upgrade_playbook',
    description: 'Return branch-level minimum safe versions and, for authenticated Pro/Team callers, curated upgrade playbooks and guardrailed AI prompt templates.'
  },
  {
    name: 'get_ecosystem_briefing',
    description: 'Public, free daily briefing of recent curated security advisories across npm, PyPI and Docker with canonical archray.dev advisory URLs.'
  }
];

const allToolNames = [...localTools, ...remoteTools].map((t) => t.name);

writeJson(OUT_MCP_JSON, {
  schema_version: '1.0',
  name: 'archray-mcp',
  description: 'Local-first 3D/2D codebase architecture maps, 0-100 health scores, blast-radius impact, and exposure-aware security upgrade advisories from archray.dev (zero source upload).',
  transports: [
    {
      type: 'stdio',
      command: 'npx',
      args: ['-y', '@archray/mcp']
    },
    {
      type: 'streamable-http',
      url: REMOTE_MCP_URL
    }
  ],
  registry: serverMeta.name || 'io.github.loofare/archray',
  repository: 'https://github.com/loofare/ArchRay',
  llms_txt: `${ORIGIN}/llms.txt`,
  server_card: `${ORIGIN}/.well-known/mcp/server-card.json`,
  tools: allToolNames
});

writeJson(OUT_SERVER_CARD, {
  $schema: MCP_SERVER_SCHEMA,
  name: serverMeta.name || 'io.github.loofare/archray',
  title: 'ArchRay',
  description: 'Local-first 3D/2D codebase architecture visualiser, 0-100 health scorer, and exposure-aware dependency security guard for Claude Code, Cursor, Codex, Antigravity, and Pi. Runs locally with zero source upload and pairs with optional Remote HTTP MCP playbooks.',
  version: VERSION,
  websiteUrl: `${ORIGIN}/`,
  documentationUrl: `${ORIGIN}/guides/local-remote-mcp-setup/`,
  icons: [
    {
      src: `${ORIGIN}/favicon.svg`,
      mimeType: 'image/svg+xml',
      sizes: ['any']
    }
  ],
  authentication: {
    required: false,
    optionalBearerFor: ['pro_playbooks', 'guard_patrol']
  },
  packages: [
    {
      registryType: 'npm',
      identifier: '@archray/mcp',
      version: VERSION,
      transport: {
        type: 'stdio'
      }
    }
  ],
  remotes: [
    {
      type: 'streamable-http',
      url: REMOTE_MCP_URL
    }
  ],
  capabilities: {
    tools: [...localTools, ...remoteTools]
  }
});

// 3. Generate site/api/v1/marketplace/{claude,codex,cursor}.json (pinned 40-char Git Commit SHA)
const pinnedSha = resolvePinnedSkillSha();
const claudeCursorManifest = {
  name: 'archray-skills',
  description: 'Official ArchRay local-first 3D/2D codebase architecture visualiser, health scorer, and exposure-aware dependency security audit skill for AI coding agents. Pinned to the verified public commit.',
  owner: {
    name: 'ArchRay',
    url: ORIGIN
  },
  plugins: [
    {
      name: 'archray',
      source: {
        source: 'git-subdir',
        url: 'https://github.com/loofare/ArchRay.git',
        path: 'skill',
        sha: pinnedSha
      },
      description,
      version: VERSION,
      author: {
        name: 'David Yin'
      },
      homepage: `${ORIGIN}/guides/local-remote-mcp-setup/`,
      repository: 'https://github.com/loofare/ArchRay',
      license: 'MIT',
      category: 'architecture'
    }
  ]
};

const codexManifest = {
  name: 'archray-skills',
  interface: {
    displayName: 'ArchRay'
  },
  plugins: [
    {
      name: 'archray',
      source: {
        source: 'git-subdir',
        url: 'https://github.com/loofare/ArchRay.git',
        path: './skill',
        sha: pinnedSha
      },
      policy: {
        installation: 'AVAILABLE',
        authentication: 'NONE'
      },
      category: 'Architecture'
    }
  ]
};

writeJson(path.join(MARKETPLACE_DIR, 'claude.json'), claudeCursorManifest);
writeJson(path.join(MARKETPLACE_DIR, 'cursor.json'), claudeCursorManifest);
writeJson(path.join(MARKETPLACE_DIR, 'codex.json'), codexManifest);

console.log(
  `gen-agent-skills: wrote site/skill.md (${skillBytes.length} bytes, ${digest}), .well-known/agent-skills/index.json, .well-known/mcp.json, .well-known/mcp/server-card.json & api/v1/marketplace/{claude,codex,cursor}.json (sha ${pinnedSha.slice(0, 10)})`
);
