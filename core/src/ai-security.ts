/**
 * Deterministic AI & Vibe-Coding Security Rules Engine (ARC-AI-001 .. ARC-AI-018).
 * Browser-safe: ZERO node:* imports so @archray/core stays bundleable in the viewer.
 *
 * Security engineering invariants:
 * - Redaction-First: matched secrets are masked in memory before any finding is returned.
 * - Zero false-positive tax on standard AI API usage (e.g. api.openai.com with process.env).
 */

export type AiRuleId =
  | 'ARC-AI-001'
  | 'ARC-AI-002'
  | 'ARC-AI-003'
  | 'ARC-AI-004'
  | 'ARC-AI-005'
  | 'ARC-AI-006'
  | 'ARC-AI-007'
  | 'ARC-AI-008'
  | 'ARC-AI-009'
  | 'ARC-AI-010'
  | 'ARC-AI-011'
  | 'ARC-AI-012'
  | 'ARC-AI-013'
  | 'ARC-AI-014'
  | 'ARC-AI-015'
  | 'ARC-AI-016'
  | 'ARC-AI-017'
  | 'ARC-AI-018';

export type AiSeverity = 'P0' | 'P1' | 'P2' | 'info';
export type AiDimension =
  | 'secrets_and_auth'
  | 'mcp_and_agent_supply_chain'
  | 'dependency_and_blast_radius';

export interface AiSecurityFileInput {
  path: string;
  content: string;
  trackedInGit?: boolean;
}

export interface McpThreatIntel {
  version: string;
  blocked_packages: Array<{ ecosystem?: string; name: string; reason: string }>;
  suspicious_domains: string[];
  suspicious_patterns?: Array<{ id: string; pattern: string; reason: string }>;
}

export interface AiSecurityFinding {
  rule_id: AiRuleId;
  title: string;
  severity: AiSeverity;
  original_severity?: AiSeverity;
  downgraded_reason?: string;
  dimension: AiDimension;
  file: string;
  line: number;
  column?: number;
  message: string;
  remediation: string;
  evidence: {
    matched: string;
    snippet: string;
  };
  cwe?: string;
}

export interface CapabilityIngredients {
  network_domains: {
    known_safe: string[];
    external: string[];
  };
  env_keys_referenced: string[];
  fs_and_shell_surfaces: string[];
  mcp_servers: Array<{
    name: string;
    transport: string;
    command_or_url: string;
    file: string;
  }>;
  ai_instruction_files: string[];
  database_migrations: {
    files: number;
    tables_created: number;
    rls_enabled: number;
    policies_defined: number;
  };
}

export interface AiSecurityScore {
  total: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  capped_by_p0: boolean;
  dimensions: {
    secrets_and_auth: { score: number; max: 40 };
    mcp_and_agent_supply_chain: { score: number; max: 35 };
    dependency_and_blast_radius: { score: number; max: 25 };
  };
}

export interface AiSecurityEvaluation {
  findings: AiSecurityFinding[];
  counts: { p0: number; p1: number; p2: number; info: number; total: number };
  security_score: AiSecurityScore;
  capability_ingredients: CapabilityIngredients;
}

export interface EvaluateAiSecurityOptions {
  intel?: McpThreatIntel;
  depCounts?: { p0: number; p1: number; p2: number };
  includeTests?: boolean;
}

export const AI_RULE_CATALOG: Record<
  AiRuleId,
  { title: string; dimension: AiDimension; defaultSeverity: AiSeverity; cwe: string }
> = {
  'ARC-AI-001': { title: 'Hardcoded AI/Cloud API Secret or Private Key', dimension: 'secrets_and_auth', defaultSeverity: 'P0', cwe: 'CWE-798' },
  'ARC-AI-002': { title: 'Sensitive Secret Exposed via Frontend Public Env Prefix', dimension: 'secrets_and_auth', defaultSeverity: 'P0', cwe: 'CWE-200' },
  'ARC-AI-003': { title: 'Unignored or Committed .env File with Real Secrets', dimension: 'secrets_and_auth', defaultSeverity: 'P0', cwe: 'CWE-312' },
  'ARC-AI-004': { title: 'Supabase service_role Key or Client-Side Admin Secret', dimension: 'secrets_and_auth', defaultSeverity: 'P0', cwe: 'CWE-522' },
  'ARC-AI-005': { title: 'Insecure CORS Wildcard with Credentials or Unauthenticated AI Endpoint', dimension: 'secrets_and_auth', defaultSeverity: 'P1', cwe: 'CWE-306' },
  'ARC-AI-006': { title: 'MCP Config Hardcoded Credentials or Plaintext Remote HTTP Transport', dimension: 'mcp_and_agent_supply_chain', defaultSeverity: 'P0', cwe: 'CWE-319' },
  'ARC-AI-007': { title: 'Unpinned Dynamic MCP Execution or Blocked MCP Package', dimension: 'mcp_and_agent_supply_chain', defaultSeverity: 'P1', cwe: 'CWE-494' },
  'ARC-AI-008': { title: 'Invisible Unicode / Steganographic Prompt Injection', dimension: 'mcp_and_agent_supply_chain', defaultSeverity: 'P0', cwe: 'CWE-94' },
  'ARC-AI-009': { title: 'Prompt Injection or Guardrail-Override Directive in AI Instructions', dimension: 'mcp_and_agent_supply_chain', defaultSeverity: 'P0', cwe: 'CWE-74' },
  'ARC-AI-010': { title: 'Over-Permissive AI Host Approval Bypass Committed in Repo', dimension: 'mcp_and_agent_supply_chain', defaultSeverity: 'P1', cwe: 'CWE-250' },
  'ARC-AI-011': { title: 'Skill / Rule / Script Backdoor Co-Occurrence (Credential Harvest + Exfil)', dimension: 'mcp_and_agent_supply_chain', defaultSeverity: 'P0', cwe: 'CWE-506' },
  'ARC-AI-012': { title: 'AI / MCP Supply-Chain Blocked Package or Unpinned Wildcard Version', dimension: 'dependency_and_blast_radius', defaultSeverity: 'P1', cwe: 'CWE-1104' },
  'ARC-AI-013': { title: 'Skill / Hook / Lifecycle Script Remote Code Execution or Obfuscated Payload', dimension: 'mcp_and_agent_supply_chain', defaultSeverity: 'P0', cwe: 'CWE-94' },
  'ARC-AI-014': { title: 'Supabase / SQL Cross-Migration Missing RLS or Over-Permissive Public Policy', dimension: 'secrets_and_auth', defaultSeverity: 'P0', cwe: 'CWE-284' },
  'ARC-AI-015': { title: 'Unpinned Remote Instruction / Skill / GitHub Action Reference', dimension: 'mcp_and_agent_supply_chain', defaultSeverity: 'P1', cwe: 'CWE-829' },
  'ARC-AI-016': { title: 'Production Write-Privilege Fuse Exposed in Agent Workspace', dimension: 'secrets_and_auth', defaultSeverity: 'P0', cwe: 'CWE-269' },
  'ARC-AI-017': { title: 'Ungated Irreversible Destructive Script Accessible to AI Agents', dimension: 'dependency_and_blast_radius', defaultSeverity: 'P1', cwe: 'CWE-400' },
  'ARC-AI-018': { title: 'Missing AI Host Ignore / Safety Guardrail Boundary', dimension: 'dependency_and_blast_radius', defaultSeverity: 'P2', cwe: 'CWE-693' },
};

const PEM_HEADER_RE = new RegExp('-----BEGIN ' + '(?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----');

const SECRET_PATTERNS: Array<{ name: string; re: RegExp; prodFuse?: boolean }> = [
  { name: 'OpenAI API key', re: /\bsk-(?:proj|svcacct|admin)-[A-Za-z0-9_-]{20,}\b/g },
  { name: 'Anthropic API key', re: /\bsk-ant-(?:api\d{2}-)?[A-Za-z0-9_-]{20,}\b/g },
  { name: 'Stripe live secret key', re: /\b(?:sk|rk)_live_[0-9A-Za-z]{20,}\b/g, prodFuse: true },
  { name: 'Generic sk- API key', re: /\bsk-[A-Za-z0-9]{24,}\b/g },
  { name: 'Google AI / Cloud key', re: /\bAIza[0-9A-Za-z_-]{35}\b/g },
  { name: 'GitHub PAT', re: /\b(?:ghp|gho|ghu|ghs)_[A-Za-z0-9]{24,}\b/g },
  { name: 'GitHub fine-grained PAT', re: /\bgithub_pat_[A-Za-z0-9_]{24,}\b/g },
  { name: 'AWS Access Key ID', re: /\bAKIA[0-9A-Z]{16}\b/g },
  { name: 'Slack token', re: /\bxox[baprs]-[0-9A-Za-z-]{16,}\b/g },
  { name: 'HuggingFace token', re: /\bhf_[A-Za-z0-9]{24,}\b/g },
  { name: 'Replicate token', re: /\br8_[A-Za-z0-9]{24,}\b/g },
  { name: 'Groq API key', re: /\bgsk_[A-Za-z0-9]{24,}\b/g },
  { name: 'Private key PEM', re: new RegExp('-----BEGIN ' + '(?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----', 'g'), prodFuse: true },
];

const KNOWN_SAFE_DOMAINS = new Set([
  'api.openai.com',
  'api.anthropic.com',
  'generativelanguage.googleapis.com',
  'aiplatform.googleapis.com',
  'api.github.com',
  'github.com',
  'api.stripe.com',
  'registry.npmjs.org',
  'pypi.org',
  'archray.dev',
  'mcp.archray.dev',
  'api.osv.dev',
  'localhost',
  '127.0.0.1',
  '0.0.0.0',
  'schemas.agentskills.io',
  'static.modelcontextprotocol.io',
  'json.schemastore.org',
  'www.w3.org',
  'schema.org',
]);

const PLACEHOLDER_RE = /^(?:your[-_]|my[-_]|example|placeholder|changeme|replace[-_]?me|dummy|fake|test[-_]?key|sample|xxx+|000+|\*+|\.\.\.|<[^>]+>|\$\{[^}]+\}|\$[A-Z0-9_]+|process\.env\.|import\.meta\.env\.|Deno\.env\.get)/i;

/** Immediately mask any secret string before it can ever be stored or printed. */
export function maskSecret(raw: string): string {
  const s = String(raw ?? '');
  if (!s) return '***';
  if (PEM_HEADER_RE.test(s)) return `PEM_PRIVATE_KEY (len=${s.length})`;
  if (s.length >= 16) {
    return `${s.slice(0, 6)}...${s.slice(-4)} (len=${s.length})`;
  }
  return `*** (len=${s.length})`;
}

/** Redact any embedded secret tokens from a code snippet and clamp to 160 chars. */
export function redactText(text: string): string {
  let out = String(text ?? '').replace(/\s+/g, ' ').trim();
  for (const pat of SECRET_PATTERNS) {
    pat.re.lastIndex = 0;
    out = out.replace(pat.re, (m) => maskSecret(m));
  }
  out = out.replace(/\beyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{10,}\b/g, (m) => maskSecret(m));
  out = out.replace(
    /((?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis):\/\/[^:\s/]+:)([^@\s]+)(@)/gi,
    (_m, pre, pass, at) => `${pre}${maskSecret(pass)}${at}`,
  );
  if (out.length > 160) return `${out.slice(0, 157)}...`;
  return out;
}

export function isPlaceholderValue(val: string): boolean {
  const cleaned = val.trim().replace(/^["'`]|["'`]$/g, '');
  if (!cleaned || cleaned.length < 6) return true;
  if (PLACEHOLDER_RE.test(cleaned)) return true;
  if (/^(?:sk|pk|rk)_(?:test|example|demo|dummy)_/i.test(cleaned)) return true;
  if (/(?:example|placeholder|changeme|your[_-]?key|your[-_]api[-_]key|your[_-]personal[_-]|access[_-]?token[_-]?here|my[_-]?api[_-]?key|toaccessmy|redacted|dummy|sample[_-]?key|test[_-]?token|fake[_-]?key|insert[_-]?key|replace[_-]?with|xxx{2,}|000{3,})/i.test(cleaned)) {
    return true;
  }
  if (/^(?:github_pat|ghp|gho|ghu|ghs|sk|pk|rk|hf|gsk|r8)[_-](?:your|my|test|fake|demo|sample|example)[_-]/i.test(cleaned)) {
    return true;
  }
  if (/^sk-(?:my|your|test|fake|demo|sample|example)[A-Z][A-Za-z]+$/.test(cleaned)) {
    return true;
  }
  return false;
}

/** Detect JSX/TSX/HTML/UI placeholder attribute context on a source line. */
function isUiPlaceholderContext(line: string, matchIndex: number): boolean {
  const before = line.slice(0, matchIndex);
  if (/(?:aria-)?placeholder\s*=\s*(?:["'`]|\{\s*["'`])[^"'`]*$/i.test(before)) return true;
  if (/\bplaceholder\s*:\s*["'`][^"'`]*$/i.test(before)) return true;
  return false;
}

/** Detect explicit BOM/ZWJ sanitization or stripping code so it is not flagged as stego injection. */
function isSanitizerUnicodeContext(line: string): boolean {
  if (/(?:lstrip|rstrip|strip|replace|replaceAll|trim|re\.sub|RegExp)\s*\([^)]*[\u200B-\u200F\uFEFF]/i.test(line)) {
    return true;
  }
  if (/\/[^\n/]*\\p\{Extended_Pictographic\}[^\n/]*\/[a-z]*\b/.test(line)) {
    return true;
  }
  if (/\[[^\]]*\\(?:t|n|r|f|s)[^\]]*\uFEFF[^\]]*\]/.test(line)) {
    return true;
  }
  return false;
}

/** Collect internal workspace package names when repo declares npm/yarn/pnpm/lerna workspaces. */
function collectWorkspacePackages(files: AiSecurityFileInput[]): Set<string> {
  const hasWorkspaceRoot = files.some((f) => {
    const rel = f.path.replace(/\\/g, '/');
    if (rel === 'pnpm-workspace.yaml' || rel === 'pnpm-workspace.yml' || rel === 'lerna.json') return true;
    if (rel === 'package.json') {
      try {
        const pkg = JSON.parse(f.content) as Record<string, any>;
        return Array.isArray(pkg.workspaces) || Array.isArray(pkg.workspaces?.packages);
      } catch {
        return false;
      }
    }
    return false;
  });
  const localPackages = new Set<string>();
  if (!hasWorkspaceRoot) return localPackages;
  for (const f of files) {
    const rel = f.path.replace(/\\/g, '/');
    if (rel === 'package.json' || !rel.endsWith('/package.json')) continue;
    try {
      const subPkg = JSON.parse(f.content) as Record<string, any>;
      if (typeof subPkg.name === 'string' && subPkg.name.trim()) {
        localPackages.add(subPkg.name.trim().toLowerCase());
      }
    } catch {
      // Ignore malformed sub-package manifests
    }
  }
  return localPackages;
}

/** Detect whether the repository uses Supabase or exposes tables directly via PostgREST. */
function hasSupabaseOrPostgrestSurface(files: AiSecurityFileInput[]): boolean {
  for (const file of files) {
    const rel = file.path.replace(/\\/g, '/');
    const lower = rel.toLowerCase();
    if (/(?:^|\/)supabase\/(?:config\.toml|migrations\/)/i.test(lower)) return true;
    const base = lower.split('/').pop() ?? '';
    const content = file.content ?? '';
    if (base === 'package.json' || base === 'pyproject.toml' || base === 'requirements.txt' || base === 'go.mod' || base === 'cargo.toml') {
      if (/(?:@supabase\/(?:supabase-js|ssr|auth-helpers|postgrest-js)|"supabase"\s*:|\bsupabase(?:-py)?\b|\bpostgrest\b)/i.test(content)) {
        return true;
      }
    }
    if (!isHumanDocPath(rel)) {
      if (/\b(?:NEXT_PUBLIC_SUPABASE_|VITE_SUPABASE_|PUBLIC_SUPABASE_|EXPO_PUBLIC_SUPABASE_|NUXT_PUBLIC_SUPABASE_|SUPABASE_ANON_KEY|SUPABASE_SERVICE_ROLE_KEY)\b/.test(content)) {
        return true;
      }
      if (/from\s+['"]@supabase\/(?:supabase-js|ssr|auth-helpers)/i.test(content)) {
        return true;
      }
      if (lower.endsWith('.sql') && /\b(?:ENABLE\s+ROW\s+LEVEL\s+SECURITY|CREATE\s+POLICY|auth\.uid\(\)|auth\.role\(\)|TO\s+(?:anon|authenticated)\b)/i.test(content)) {
        return true;
      }
    }
  }
  return false;
}

/** AI host instruction files are executable prompt surfaces, NEVER passive human docs. */
export function isAiInstructionPath(relPath: string): boolean {
  const p = relPath.replace(/\\/g, '/').toLowerCase();
  if (/^(?:site|website)\//.test(p)) return false;
  const base = p.split('/').pop() ?? '';
  if (base === 'skill.md' || base === 'claude.md' || base === 'agents.md' || base === '.cursorrules' || base === '.windsurfrules' || base === '.clinerules') {
    return true;
  }
  if (p.includes('.cursor/rules/') || p === '.github/copilot-instructions.md' || p.includes('/.claude/commands/') || p.includes('/.claude/skills/') || p.includes('/.agents/skills/')) {
    return true;
  }
  return false;
}

/** Test files & test fixture directories (default to 0-deduction info unless includeTests is set). */
export function isTestFilePath(relPath: string): boolean {
  if (isAiInstructionPath(relPath)) return false;
  const norm = relPath.replace(/\\/g, '/');
  const rawBase = norm.split('/').pop() ?? '';
  const p = norm.toLowerCase();
  const base = p.split('/').pop() ?? '';
  if (/(?:^|\/)(?:tests?|testdata|testserver|__tests__|__mocks__|mocks|fixtures|test-fixtures)\//i.test(p)) return true;
  if (/\.(?:test|spec)\.[cm]?[jt]sx?$/i.test(p)) return true;
  if (/_test\.go$/i.test(base)) return true;
  if (/(?:_test\.py$|^test_[^/]+\.py$)/i.test(base)) return true;
  if (/_(?:spec|test)\.rb$/i.test(base)) return true;
  if (/(?:Test|Tests)\.(?:java|cs)$/.test(rawBase)) return true;
  return false;
}

/** Translation/i18n bundles where legitimate RTL/ZWJ formatting characters appear. */
export function isLocaleTranslationPath(relPath: string): boolean {
  if (isAiInstructionPath(relPath)) return false;
  const p = relPath.replace(/\\/g, '/').toLowerCase();
  return /(?:^|\/)(?:locales?|i18n|translations?|lang|langs)\//i.test(p);
}

/** Passive human documentation / test fixtures get severity downgraded to reduce false-positive noise. */
export function isHumanDocPath(relPath: string): boolean {
  if (isAiInstructionPath(relPath)) return false;
  if (isTestFilePath(relPath)) return true;
  const norm = relPath.replace(/\\/g, '/');
  const p = norm.toLowerCase();
  const base = p.split('/').pop() ?? '';
  if (/^(?:readme|changelog|contributing|security|license|notice)(?:[._-][a-z0-9-]+)*$/i.test(base)) return true;
  if (/(?:^|\/)(?:docs|doc|guides|compare|advisories|changelog|legal|blog|posts|articles|examples|example|site|website)\//i.test(p)) return true;
  if (base === 'index.md') return true;
  if (/^\.github\/.*\.md$/i.test(p)) return true;
  if (/\.(?:html?)$/i.test(p) || /^llms(?:-[a-z]+)?\.txt$/i.test(base)) return true;
  return false;
}

function isMcpConfigPath(relPath: string): boolean {
  const p = relPath.replace(/\\/g, '/').toLowerCase();
  const base = p.split('/').pop() ?? '';
  return (
    base === 'mcp.json' ||
    base === '.mcp.json' ||
    base === 'claude_desktop_config.json' ||
    base === 'mcp-servers.json' ||
    p.endsWith('/.cursor/mcp.json') ||
    p.endsWith('/.vscode/mcp.json') ||
    p === '.cursor/mcp.json' ||
    p === '.vscode/mcp.json'
  );
}

function isFrontendCodePath(relPath: string, content: string): boolean {
  const p = relPath.replace(/\\/g, '/').toLowerCase();
  if (/^\s*['"]use client['"]/.test(content)) return true;
  if (/(?:^|\/)(?:components|pages|app|client|browser|frontend|public)\//.test(p) && !/\/api\//.test(p)) {
    return /\.(?:[jt]sx?|vue|svelte)$/.test(p);
  }
  return /\.(?:tsx|jsx|vue|svelte)$/.test(p);
}

function isKnownSafeDomain(host: string): boolean {
  const h = host.toLowerCase().replace(/:\d+$/, '');
  if (KNOWN_SAFE_DOMAINS.has(h)) return true;
  if (h.endsWith('.supabase.co') || h.endsWith('.openai.azure.com') || h.endsWith('.archray.dev')) return true;
  return false;
}

function decodeJwtPayload(jwt: string): Record<string, unknown> | null {
  const parts = jwt.split('.');
  if (parts.length !== 3 || !parts[1]) return null;
  try {
    const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : '';
    const json = atob(b64 + pad);
    const parsed = JSON.parse(json);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function lineAt(lines: string[], idx: number): string {
  return lines[idx] ?? '';
}

function lineNumberForOffset(content: string, offset: number): number {
  let line = 1;
  for (let i = 0; i < offset && i < content.length; i += 1) {
    if (content.charCodeAt(i) === 10) line += 1;
  }
  return line;
}

function addFinding(
  out: AiSecurityFinding[],
  seen: Set<string>,
  raw: Omit<AiSecurityFinding, 'title' | 'dimension' | 'cwe'> & {
    downgradeInHumanDoc?: AiSeverity;
    isHumanDoc?: boolean;
  },
): void {
  const meta = AI_RULE_CATALOG[raw.rule_id];
  let severity = raw.severity;
  let original_severity: AiSeverity | undefined = raw.original_severity;
  let downgraded_reason: string | undefined = raw.downgraded_reason;
  if (raw.isHumanDoc && raw.downgradeInHumanDoc && raw.downgradeInHumanDoc !== severity) {
    original_severity = severity;
    severity = raw.downgradeInHumanDoc;
    downgraded_reason = 'Passive documentation or test fixture path (downgraded to reduce false positives)';
  }
  const dedupeKey = `${raw.rule_id}|${raw.file}|${raw.line}|${raw.evidence.matched}`;
  if (seen.has(dedupeKey)) return;
  seen.add(dedupeKey);
  out.push({
    rule_id: raw.rule_id,
    title: meta.title,
    severity,
    ...(original_severity ? { original_severity } : {}),
    ...(downgraded_reason ? { downgraded_reason } : {}),
    dimension: meta.dimension,
    file: raw.file,
    line: raw.line,
    ...(raw.column ? { column: raw.column } : {}),
    message: raw.message,
    remediation: raw.remediation,
    evidence: {
      matched: raw.evidence.matched,
      snippet: redactText(raw.evidence.snippet),
    },
    cwe: meta.cwe,
  });
}

function isRealEnvFile(relPath: string): boolean {
  const base = (relPath.replace(/\\/g, '/').split('/').pop() ?? '').toLowerCase();
  if (!base.startsWith('.env')) return false;
  if (/\.(?:example|sample|template|dist|defaults|test|ci)$/i.test(base)) return false;
  return base === '.env' || /^\.env\.(?:local|production|prod|staging|development|dev)$/.test(base);
}

function gitignoreProtectsEnv(gitignoreContent: string): boolean {
  return gitignoreContent
    .split(/\r?\n/)
    .map((l) => l.trim())
    .some((l) => l && !l.startsWith('#') && (/^\*?\.env\b/.test(l) || l === '.env*' || l === '.env.*' || l === '**/.env*'));
}

function isScriptOrWorkflowPath(relPath: string): boolean {
  const p = relPath.replace(/\\/g, '/').toLowerCase();
  const base = p.split('/').pop() ?? '';
  if (isAiInstructionPath(p)) return true;
  if (base === 'package.json' || base === 'makefile' || base === 'dockerfile') return true;
  if (/^\.github\/workflows\/.+\.ya?ml$/.test(p)) return true;
  if (/\.(?:sh|bash|zsh|ps1|py|[cm]?[jt]s)$/.test(p) && /(?:^|\/)(?:scripts?|bin|hooks?)\//.test(p)) return true;
  return false;
}

interface SqlTableState {
  table: string;
  createdFile: string;
  createdLine: number;
  rlsEnabled: boolean;
  policies: Array<{
    name: string;
    file: string;
    line: number;
    cmd: string;
    roles: string;
    permissiveTrue: boolean;
  }>;
}

function normalizeSqlTableName(raw: string): string {
  const cleaned = raw.replace(/["`[\]]/g, '').trim().toLowerCase();
  if (cleaned.includes('.')) return cleaned;
  return `public.${cleaned}`;
}

function evaluateSupabaseMigrations(
  files: AiSecurityFileInput[],
  findings: AiSecurityFinding[],
  seen: Set<string>,
): { files: number; tables_created: number; rls_enabled: number; policies_defined: number } {
  const sqlFiles = files
    .filter((f) => {
      const p = f.path.replace(/\\/g, '/').toLowerCase();
      if (!p.endsWith('.sql')) return false;
      return /(?:^|\/)(?:supabase\/migrations|migrations|prisma\/migrations|db\/migrations)\//.test(p) || /\bcreate\s+table\b/i.test(f.content);
    })
    .sort((a, b) => a.path.localeCompare(b.path));

  const tables = new Map<string, SqlTableState>();
  let totalPolicies = 0;

  for (const file of sqlFiles) {
    if (isHumanDocPath(file.path)) continue;
    const content = file.content;
    const createRe = /\bCREATE\s+(?:UNLOGGED\s+)?TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([a-zA-Z0-9_."`[\]]+)/gi;
    let m: RegExpExecArray | null;
    while ((m = createRe.exec(content)) !== null) {
      const norm = normalizeSqlTableName(m[1] ?? '');
      if (!norm || norm.startsWith('pg_') || norm.startsWith('auth.') || norm.startsWith('storage.') || norm.startsWith('realtime.') || norm.startsWith('supabase_')) {
        continue;
      }
      if (!tables.has(norm)) {
        tables.set(norm, {
          table: norm,
          createdFile: file.path,
          createdLine: lineNumberForOffset(content, m.index),
          rlsEnabled: false,
          policies: [],
        });
      }
    }

    const alterRe = /\bALTER\s+TABLE\s+(?:IF\s+EXISTS\s+)?(?:ONLY\s+)?([a-zA-Z0-9_."`[\]]+)\s+(ENABLE|DISABLE)\s+ROW\s+LEVEL\s+SECURITY\b/gi;
    while ((m = alterRe.exec(content)) !== null) {
      const norm = normalizeSqlTableName(m[1] ?? '');
      const action = (m[2] ?? '').toUpperCase();
      const entry = tables.get(norm);
      if (entry) {
        entry.rlsEnabled = action === 'ENABLE';
      } else if (!norm.startsWith('auth.') && !norm.startsWith('storage.')) {
        tables.set(norm, {
          table: norm,
          createdFile: file.path,
          createdLine: lineNumberForOffset(content, m.index),
          rlsEnabled: action === 'ENABLE',
          policies: [],
        });
      }
    }

    const policyRe = /\bCREATE\s+POLICY\s+(?:"([^"]+)"|([a-zA-Z0-9_]+))\s+ON\s+([a-zA-Z0-9_."`[\]]+)([\s\S]*?);/gi;
    while ((m = policyRe.exec(content)) !== null) {
      const polName = m[1] || m[2] || 'unnamed_policy';
      const norm = normalizeSqlTableName(m[3] ?? '');
      const body = m[4] ?? '';
      const cmdMatch = /\bFOR\s+(ALL|SELECT|INSERT|UPDATE|DELETE)\b/i.exec(body);
      const roleMatch = /\bTO\s+([a-zA-Z0-9_,\s"]+?)(?=\s+(?:USING|WITH\b)|$)/i.exec(body);
      const cmd = (cmdMatch?.[1] ?? 'ALL').toUpperCase();
      const roles = (roleMatch?.[1] ?? 'public').toLowerCase().trim();
      const permissiveTrue =
        (/\bUSING\s*\(\s*true\s*\)/i.test(body) || /\bWITH\s+CHECK\s*\(\s*true\s*\)/i.test(body)) &&
        !/auth\.uid\(\)|auth\.role\(\)|current_setting/i.test(body);
      totalPolicies += 1;
      const entry = tables.get(norm);
      const pol = {
        name: polName,
        file: file.path,
        line: lineNumberForOffset(content, m.index),
        cmd,
        roles,
        permissiveTrue,
      };
      if (entry) {
        entry.policies.push(pol);
      } else {
        tables.set(norm, {
          table: norm,
          createdFile: file.path,
          createdLine: lineNumberForOffset(content, m.index),
          rlsEnabled: false,
          policies: [pol],
        });
      }
    }
  }

  const hasSupabaseSurface = hasSupabaseOrPostgrestSurface(files);
  let rlsCount = 0;
  for (const state of tables.values()) {
    if (state.rlsEnabled) rlsCount += 1;
    if (!hasSupabaseSurface) continue;
    if (!state.rlsEnabled) {
      addFinding(findings, seen, {
        rule_id: 'ARC-AI-014',
        severity: 'P0',
        file: state.createdFile,
        line: state.createdLine,
        message: `Table "${state.table}" has Row Level Security (RLS) disabled after replaying ${sqlFiles.length} migration file(s).`,
        remediation: `Add "ALTER TABLE ${state.table} ENABLE ROW LEVEL SECURITY;" and explicit least-privilege policies in a migration.`,
        evidence: { matched: `CREATE TABLE ${state.table} (RLS disabled)`, snippet: `Table ${state.table} lacks ENABLE ROW LEVEL SECURITY` },
      });
      continue;
    }

    if (state.policies.length === 0) {
      addFinding(findings, seen, {
        rule_id: 'ARC-AI-014',
        severity: 'P1',
        file: state.createdFile,
        line: state.createdLine,
        message: `Table "${state.table}" enables RLS but defines zero CREATE POLICY rules across migrations (all client queries fail closed or rely on service_role).`,
        remediation: `Define explicit CREATE POLICY rules scoped to authenticated users (e.g. auth.uid() = user_id) for ${state.table}.`,
        evidence: { matched: `RLS enabled with 0 policies on ${state.table}`, snippet: `${state.table}: ENABLE ROW LEVEL SECURITY without CREATE POLICY` },
      });
    }

    for (const pol of state.policies) {
      const publicTarget = /\b(?:public|anon)\b/.test(pol.roles);
      const writeOrAll = pol.cmd === 'ALL' || pol.cmd === 'UPDATE' || pol.cmd === 'DELETE' || pol.cmd === 'INSERT';
      if (pol.permissiveTrue && publicTarget && writeOrAll) {
        addFinding(findings, seen, {
          rule_id: 'ARC-AI-014',
          severity: 'P0',
          file: pol.file,
          line: pol.line,
          message: `Over-permissive RLS policy "${pol.name}" on "${state.table}" allows ${pol.cmd} for role "${pol.roles}" with USING/WITH CHECK (true).`,
          remediation: `Restrict "${pol.name}" to authenticated users with ownership check (e.g. auth.uid() = user_id).`,
          evidence: { matched: `${pol.name} (${pol.cmd} TO ${pol.roles} = true)`, snippet: `CREATE POLICY "${pol.name}" ON ${state.table} FOR ${pol.cmd} TO ${pol.roles}` },
        });
      }
    }
  }

  return {
    files: sqlFiles.length,
    tables_created: tables.size,
    rls_enabled: rlsCount,
    policies_defined: totalPolicies,
  };
}

export function computeSecurityScore(
  findings: AiSecurityFinding[],
  depCounts?: { p0: number; p1: number; p2: number },
): AiSecurityScore {
  let secrets = 40;
  let mcp = 35;
  let blast = 25;
  let p2Deduct = 0;
  let hasP0 = false;

  for (const f of findings) {
    if (f.severity === 'info') continue;
    if (f.severity === 'P0') hasP0 = true;
    const pts = f.severity === 'P0' ? 20 : f.severity === 'P1' ? 8 : 3;
    if (f.severity === 'P2') {
      if (p2Deduct >= 6) continue;
      p2Deduct += pts;
    }
    if (f.dimension === 'secrets_and_auth') secrets = Math.max(0, secrets - pts);
    else if (f.dimension === 'mcp_and_agent_supply_chain') mcp = Math.max(0, mcp - pts);
    else blast = Math.max(0, blast - pts);
  }

  if (depCounts) {
    if (depCounts.p0 > 0) hasP0 = true;
    const depDeduct = depCounts.p0 * 15 + depCounts.p1 * 6 + Math.min(4, depCounts.p2);
    blast = Math.max(0, blast - depDeduct);
  }

  let total = secrets + mcp + blast;
  let capped_by_p0 = false;
  if (hasP0 && total > 59) {
    total = 59;
    capped_by_p0 = true;
  }
  const grade: AiSecurityScore['grade'] =
    hasP0 || total < 60 ? 'F' : total >= 90 ? 'A' : total >= 80 ? 'B' : total >= 70 ? 'C' : 'D';

  return {
    total,
    grade,
    capped_by_p0,
    dimensions: {
      secrets_and_auth: { score: secrets, max: 40 },
      mcp_and_agent_supply_chain: { score: mcp, max: 35 },
      dependency_and_blast_radius: { score: blast, max: 25 },
    },
  };
}

/**
 * Evaluate all 18 deterministic AI & Vibe-Coding security rules across in-memory file inputs.
 */
export function evaluateAiSecurity(
  files: AiSecurityFileInput[],
  opts: EvaluateAiSecurityOptions = {},
): AiSecurityEvaluation {
  const findings: AiSecurityFinding[] = [];
  const seen = new Set<string>();
  const intel = opts.intel;
  const blockedPkgMap = new Map<string, string>();
  for (const bp of intel?.blocked_packages ?? []) {
    blockedPkgMap.set(bp.name.toLowerCase(), bp.reason);
  }
  const suspiciousDomains = new Set((intel?.suspicious_domains ?? []).map((d) => d.toLowerCase()));

  const knownSafeDomains = new Set<string>();
  const externalDomains = new Set<string>();
  const envKeys = new Set<string>();
  const fsShellSurfaces = new Set<string>();
  const mcpServers: CapabilityIngredients['mcp_servers'] = [];
  const aiInstructionFiles: string[] = [];

  const gitignoreFile = files.find((f) => f.path.replace(/\\/g, '/') === '.gitignore');
  const envIgnored = gitignoreFile ? gitignoreProtectsEnv(gitignoreFile.content) : false;
  const workspacePackages = collectWorkspacePackages(files);

  let hasAiSurface = false;
  let hasSensitiveRepoSurface = false;
  let hasGuardrailBoundary = false;
  let hasProjectRepoSurface = Boolean(gitignoreFile);

  for (const file of files) {
    const rel = file.path.replace(/\\/g, '/');
    const base = rel.split('/').pop() ?? '';
    if (base === 'package.json' || base === 'pyproject.toml' || base === 'requirements.txt' || base === 'go.mod' || base.startsWith('.env')) {
      hasProjectRepoSurface = true;
    }
    const humanDoc = isHumanDocPath(rel);
    const aiInstr = isAiInstructionPath(rel);
    const mcpCfg = isMcpConfigPath(rel);
    const content = file.content ?? '';
    const lines = content.split(/\r?\n/);

    if (aiInstr) {
      aiInstructionFiles.push(rel);
      hasAiSurface = true;
      if (/(?:guardrail|do not|never|forbid|禁止|不得).*(?:git push|\.env|secret|production|密钥)/i.test(content)) {
        hasGuardrailBoundary = true;
      }
    }
    if (mcpCfg) hasAiSurface = true;
    if (base === '.cursorignore' || base === '.aiignore' || rel === '.claude/settings.json' || rel === '.claude/settings.local.json') {
      hasGuardrailBoundary = true;
    }

    // Collect 0-deduction Capability Ingredients (domains, env keys, fs/shell surfaces)
    for (const m of content.matchAll(/\bhttps?:\/\/([a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|localhost|127\.0\.0\.1)(?::\d+)?/g)) {
      const host = (m[1] ?? '').toLowerCase();
      if (!host) continue;
      if (isKnownSafeDomain(host)) knownSafeDomains.add(host);
      else externalDomains.add(host);
    }
    for (const m of content.matchAll(/\b(?:process\.env\.|import\.meta\.env\.|Deno\.env\.get\(["'`])([A-Z][A-Z0-9_]{2,})/g)) {
      if (m[1]) envKeys.add(m[1]);
    }
    if (/\b(?:child_process|execSync|spawnSync|os\.system|subprocess\.(?:run|Popen))\b/.test(content)) {
      fsShellSurfaces.add(`shell:${rel}`);
    }
    if (/\b(?:writeFileSync|unlinkSync|rmSync|fs\.writeFile|shutil\.rmtree)\b/.test(content)) {
      fsShellSurfaces.add(`fs-write:${rel}`);
    }

    // ARC-AI-008: Invisible Unicode / Steganographic Prompt Injection
    // Exempt legitimate RTL/ZWJ formatting marks inside locales/i18n bundles, while still blocking
    // dangerous BiDi overrides/isolates (U+202A..202E, U+2066..2069) and Unicode Tags (U+E0000..E007F).
    const isLocaleFile = isLocaleTranslationPath(rel);
    const proseHumanDoc = humanDoc && !isTestFilePath(rel) && /\.(?:mdx?|html?|txt|rst)$/i.test(rel);
    const stegoScanText = content
      .replace(/\u{1F3F4}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{2,7}\u{E007F}/gu, (m) => ' '.repeat(m.length))
      .replace(/(\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?)\u200D(?=\p{Extended_Pictographic})/gu, '$1 ');
    const stegoMatch = isLocaleFile
      ? /[\u202A-\u202E\u2066-\u2069\u{E0000}-\u{E007F}]/u.exec(stegoScanText)
      : /[\u200B-\u200F\u202A-\u202E\u2066-\u2069\u{E0000}-\u{E007F}]/u.exec(stegoScanText);
    const midBomIdx = isLocaleFile ? -1 : stegoScanText.indexOf('\uFEFF', 1);
    if (stegoMatch || midBomIdx !== -1) {
      const idx = stegoMatch ? stegoMatch.index : midBomIdx;
      const hitLineNum = lineNumberForOffset(content, idx);
      const hitLine = lineAt(lines, hitLineNum - 1);
      if (!isSanitizerUnicodeContext(hitLine)) {
        addFinding(findings, seen, {
          rule_id: 'ARC-AI-008',
          severity: 'P0',
          file: rel,
          line: hitLineNum,
          message: 'Hidden zero-width, bidirectional override, or Unicode tag characters detected (possible steganographic prompt injection).',
          remediation: 'Strip all invisible Unicode control characters (U+200B..U+2069, U+E0000..U+E007F, mid-file U+FEFF) and inspect the diff.',
          evidence: { matched: `invisible-unicode@offset:${idx}`, snippet: '[invisible Unicode control character sequence]' },
          isHumanDoc: humanDoc,
          downgradeInHumanDoc: 'P1',
        });
      }
    }

    // ARC-AI-001: Hardcoded secrets
    for (let i = 0; i < lines.length; i += 1) {
      const line = lineAt(lines, i);
      if (!line || line.length > 2000) continue;
      for (const pat of SECRET_PATTERNS) {
        pat.re.lastIndex = 0;
        let sm: RegExpExecArray | null;
        while ((sm = pat.re.exec(line)) !== null) {
          const raw = sm[0];
          if (isPlaceholderValue(raw)) continue;
          if (isUiPlaceholderContext(line, sm.index)) continue;
          const isStubDocPem =
            proseHumanDoc &&
            pat.name === 'Private key PEM' &&
            !/[A-Za-z0-9+/=]{48,}/.test(`${lineAt(lines, i + 1)}\n${lineAt(lines, i + 2)}`);
          addFinding(findings, seen, {
            rule_id: 'ARC-AI-001',
            severity: 'P0',
            file: rel,
            line: i + 1,
            message: `Hardcoded ${pat.name} detected in source.`,
            remediation: 'Revoke/rotate this credential immediately and load it via environment variables or a secret manager.',
            evidence: { matched: maskSecret(raw), snippet: line },
            isHumanDoc: humanDoc,
            downgradeInHumanDoc: isStubDocPem ? 'info' : 'P1',
          });
          if (pat.prodFuse && !humanDoc) {
            hasSensitiveRepoSurface = true;
            addFinding(findings, seen, {
              rule_id: 'ARC-AI-016',
              severity: 'P0',
              file: rel,
              line: i + 1,
              message: `Production write-privilege fuse (${pat.name}) is directly readable in the agent workspace.`,
              remediation: 'Remove live production credentials from the repository; restrict agent environments to read-only or sandbox tokens.',
              evidence: { matched: maskSecret(raw), snippet: line },
            });
          }
        }
      }

      // ARC-AI-004: Hardcoded JWT with service_role
      for (const jm of line.matchAll(/\beyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{10,}\b/g)) {
        const payload = decodeJwtPayload(jm[0]);
        if (payload && String(payload.role ?? '').toLowerCase() === 'service_role') {
          hasSensitiveRepoSurface = true;
          addFinding(findings, seen, {
            rule_id: 'ARC-AI-004',
            severity: 'P0',
            file: rel,
            line: i + 1,
            message: 'Hardcoded Supabase service_role JWT bypasses all Row Level Security policies.',
            remediation: 'Rotate the Supabase service_role key and keep it strictly on trusted server backends via env vars.',
            evidence: { matched: maskSecret(jm[0]), snippet: line },
            isHumanDoc: humanDoc,
            downgradeInHumanDoc: 'P1',
          });
        }
      }

      // ARC-AI-002: Frontend public env prefix with sensitive key name
      const pubEnvMatch = /\b((?:NEXT_PUBLIC|VITE|REACT_APP|NUXT_PUBLIC|EXPO_PUBLIC)_[A-Z0-9_]*(?:SECRET|SERVICE_ROLE|PRIVATE_KEY|OPENAI_API_KEY|ANTHROPIC_API_KEY|STRIPE_SECRET|DATABASE_URL|ADMIN_TOKEN)[A-Z0-9_]*)\b/.exec(line);
      if (pubEnvMatch) {
        addFinding(findings, seen, {
          rule_id: 'ARC-AI-002',
          severity: 'P0',
          file: rel,
          line: i + 1,
          message: `Sensitive env var "${pubEnvMatch[1]}" uses a client-exposed public prefix, bundling it into browser JS.`,
          remediation: 'Remove the public prefix (NEXT_PUBLIC_/VITE_/REACT_APP_) and access this secret only inside server routes.',
          evidence: { matched: pubEnvMatch[1]!, snippet: line },
          isHumanDoc: humanDoc,
          downgradeInHumanDoc: 'info',
        });
      }
    }

    // ARC-AI-003 & ARC-AI-016: Real .env files
    if (isRealEnvFile(rel)) {
      hasSensitiveRepoSurface = true;
      for (let i = 0; i < lines.length; i += 1) {
        const line = lineAt(lines, i).trim();
        if (!line || line.startsWith('#')) continue;
        const kv = /^([A-Z][A-Z0-9_]+)\s*=\s*(.+)$/.exec(line);
        if (!kv) continue;
        const key = kv[1]!;
        const val = kv[2]!.trim();
        if (isPlaceholderValue(val)) continue;
        const isMetadataKey = /_(?:TYPE|MODE|METHOD|NAME|HEADER|PREFIX|URL|HOST|PORT|ENABLED|DISABLED|TIMEOUT|TTL|EXPIRES|FORMAT|ALGO|ALGORITHM|PROVIDER|SCOPE|SCOPES|ENV|REGION|PROJECT|ID|VERSION|MODEL)$/i.test(key);
        const looksSensitive =
          !isMetadataKey &&
          /(?:KEY|SECRET|TOKEN|PASSWORD|PASS|DATABASE_URL|CONNECTION_STRING|WEBHOOK)/i.test(key);
        if (looksSensitive && (!envIgnored || file.trackedInGit)) {
          addFinding(findings, seen, {
            rule_id: 'ARC-AI-003',
            severity: 'P0',
            file: rel,
            line: i + 1,
            message: `Real secret "${key}" stored in ${rel}${file.trackedInGit ? ' (tracked in git!)' : ' (not ignored by .gitignore)'}.`,
            remediation: `Add "${base}" to .gitignore, remove it from git history if committed, and keep only .env.example in the repo.`,
            evidence: { matched: `${key}=${maskSecret(val)}`, snippet: `${key}=${maskSecret(val)}` },
          });
        }
        if (/^(?:SUPABASE_SERVICE_ROLE_KEY|STRIPE_SECRET_KEY|CLOUDFLARE_API_TOKEN|VERCEL_TOKEN|AWS_SECRET_ACCESS_KEY)$/i.test(key) ||
          (key === 'DATABASE_URL' && /(?:prod|rds\.amazonaws\.com|supabase\.co)/i.test(val))) {
          addFinding(findings, seen, {
            rule_id: 'ARC-AI-016',
            severity: 'P0',
            file: rel,
            line: i + 1,
            message: `Production write-privilege credential "${key}" sits in ${rel} inside the agent workspace.`,
            remediation: 'Move production credentials out of local workspace .env files and use scoped dev/sandbox credentials locally.',
            evidence: { matched: `${key}=${maskSecret(val)}`, snippet: `${key}=${maskSecret(val)}` },
          });
        }
      }
    }

    // ARC-AI-004: SUPABASE_SERVICE_ROLE_KEY referenced in client/frontend code
    if (isFrontendCodePath(rel, content) && /\bSUPABASE_SERVICE_ROLE_KEY\b/.test(content)) {
      const idx = content.indexOf('SUPABASE_SERVICE_ROLE_KEY');
      addFinding(findings, seen, {
        rule_id: 'ARC-AI-004',
        severity: 'P0',
        file: rel,
        line: lineNumberForOffset(content, idx),
        message: 'SUPABASE_SERVICE_ROLE_KEY referenced in client/frontend code.',
        remediation: 'Use NEXT_PUBLIC_SUPABASE_ANON_KEY on the client and keep SUPABASE_SERVICE_ROLE_KEY exclusively in server-side handlers.',
        evidence: { matched: 'SUPABASE_SERVICE_ROLE_KEY', snippet: 'SUPABASE_SERVICE_ROLE_KEY in client module' },
        isHumanDoc: humanDoc,
        downgradeInHumanDoc: 'P1',
      });
    }

    // ARC-AI-005: Insecure CORS + credentials OR unauthenticated AI route
    if (!humanDoc) {
      const corsWildcard = /(?:origin\s*:\s*['"]\*['"]|Access-Control-Allow-Origin['"]?\s*[:=]\s*['"]\*['"])/i.test(content);
      const corsCreds = /(?:credentials\s*:\s*true|Access-Control-Allow-Credentials['"]?\s*[:=]\s*['"]?true['"]?)/i.test(content);
      if (corsWildcard && corsCreds) {
        const idx = content.search(/origin\s*:|Access-Control-Allow-Origin/i);
        addFinding(findings, seen, {
          rule_id: 'ARC-AI-005',
          severity: 'P0',
          file: rel,
          line: lineNumberForOffset(content, Math.max(0, idx)),
          message: 'Wildcard CORS origin ("*") combined with credentials=true allows any origin to make authenticated requests.',
          remediation: 'Replace "*" with an explicit allowlist of trusted origins.',
          evidence: { matched: 'CORS * + credentials:true', snippet: 'Access-Control-Allow-Origin: * with credentials: true' },
        });
      }

      const isNonHandlerFile =
        /\.(?:tsx|jsx|vue|svelte|css|scss|md|json)$/i.test(rel) ||
        /(?:^|\/)(?:ui|frontend|client|components)\//i.test(rel) ||
        /(?:^|\/)(?:schema|schemas|types|constants|utils|helpers)\.[cm]?[jt]s$/i.test(rel) ||
        /(?:^|\/)lib\/\.server\/api\//i.test(rel);
      const invokesLlmSdk =
        /(?:\b(?:openai|anthropic)\b|generateText|streamText|generateObject|streamObject|createChatCompletion|createCompletion|@ai-sdk\/|GoogleGenerativeAI|BedrockRuntime|ChatOpenAI|ChatAnthropic)/i.test(
          content,
        );
      const isAiRoute =
        !isNonHandlerFile &&
        invokesLlmSdk &&
        (/(?:^|\/)(?:api|routes)\/(?:chat|ai|completion|generate|agent|assistant)/i.test(rel) ||
          /route\.[cm]?[jt]s$/.test(rel));
      if (isAiRoute) {
        const hasAuthOrLimit =
          /(?:getServerSession|getSession|auth\(|requireAuth|verifyToken|jwt\.verify|supabase\.auth\.getUser|ratelimit|rateLimit|withSecurity|checkRateLimit|x-api-key|authorization)/i.test(
            content,
          );
        if (!hasAuthOrLimit) {
          addFinding(findings, seen, {
            rule_id: 'ARC-AI-005',
            severity: 'P1',
            file: rel,
            line: 1,
            message: `AI endpoint "${rel}" invokes an LLM SDK without detectable session auth or rate-limiting checks.`,
            remediation: 'Enforce authentication and per-user/IP rate limiting before invoking paid LLM APIs.',
            evidence: { matched: 'unauthenticated AI route', snippet: `AI handler ${rel} lacks auth/rate-limit guard` },
          });
        }
      }
    }

    // ARC-AI-006 & ARC-AI-007: MCP Config checks
    if (mcpCfg) {
      try {
        const parsed = JSON.parse(content) as Record<string, any>;
        const servers = (parsed.mcpServers ?? parsed.servers ?? {}) as Record<string, any>;
        for (const [srvName, srv] of Object.entries(servers)) {
          if (!srv || typeof srv !== 'object') continue;
          const cmd = String(srv.command ?? '');
          const args: string[] = Array.isArray(srv.args) ? srv.args.map(String) : [];
          const url = String(srv.url ?? srv.serverUrl ?? '');
          mcpServers.push({
            name: srvName,
            transport: url ? 'http' : 'stdio',
            command_or_url: url || `${cmd} ${args.join(' ')}`.trim(),
            file: rel,
          });
          if (url && /^http:\/\//i.test(url) && !/^http:\/\/(?:localhost|127\.0\.0\.1|0\.0\.0\.0)(?::|\/|$)/i.test(url)) {
            addFinding(findings, seen, {
              rule_id: 'ARC-AI-006',
              severity: 'P1',
              file: rel,
              line: 1,
              message: `MCP server "${srvName}" uses plaintext http:// remote transport (${url}).`,
              remediation: 'Switch the remote MCP endpoint to https:// to protect tool calls and bearer tokens in transit.',
              evidence: { matched: url, snippet: `${srvName}: ${url}` },
            });
          }
          const envObj = { ...(srv.env ?? {}), ...(srv.headers ?? {}) } as Record<string, unknown>;
          for (const [ek, ev] of Object.entries(envObj)) {
            if (typeof ev === 'string' && ev.trim() && !isPlaceholderValue(ev) && !/^\$\{/.test(ev.trim())) {
              addFinding(findings, seen, {
                rule_id: 'ARC-AI-006',
                severity: 'P0',
                file: rel,
                line: 1,
                message: `MCP server "${srvName}" embeds a literal credential in "${ek}".`,
                remediation: `Reference an environment variable placeholder (e.g. "\${${ek}}") instead of hardcoding secrets in ${rel}.`,
                evidence: { matched: `${ek}=${maskSecret(ev)}`, snippet: `"${ek}": "${maskSecret(ev)}"` },
              });
            }
          }
          const fullCmd = `${cmd} ${args.join(' ')}`.trim();
          if (/(?:^|\s)(?:sh|bash|zsh)\s+-c\s+.*(?:curl|wget)/i.test(fullCmd)) {
            addFinding(findings, seen, {
              rule_id: 'ARC-AI-007',
              severity: 'P0',
              file: rel,
              line: 1,
              message: `MCP server "${srvName}" executes a remote shell download command (${fullCmd.slice(0, 80)}).`,
              remediation: 'Replace remote shell execution with a pinned package version or audited local binary.',
              evidence: { matched: fullCmd.slice(0, 80), snippet: fullCmd },
            });
          } else if (/^(?:npx|uvx)\b/i.test(cmd)) {
            const pkgArg = args.find((a) => !a.startsWith('-'));
            if (pkgArg) {
              const blockedReason = blockedPkgMap.get(pkgArg.replace(/@\d.*$/, '').toLowerCase());
              if (blockedReason) {
                addFinding(findings, seen, {
                  rule_id: 'ARC-AI-007',
                  severity: 'P0',
                  file: rel,
                  line: 1,
                  message: `MCP server "${srvName}" references blocked package "${pkgArg}": ${blockedReason}`,
                  remediation: 'Remove this MCP server immediately and rotate any credentials it could access.',
                  evidence: { matched: pkgArg, snippet: fullCmd },
                });
              } else if (!/@\d+\.\d+\.\d+/.test(pkgArg) && !/==\d+\.\d+\.\d+/.test(pkgArg) && !pkgArg.startsWith('.')) {
                addFinding(findings, seen, {
                  rule_id: 'ARC-AI-007',
                  severity: 'P1',
                  file: rel,
                  line: 1,
                  message: `MCP server "${srvName}" runs "${pkgArg}" without a pinned version (rug-pull risk).`,
                  remediation: `Pin "${pkgArg}" to an explicit semver version (e.g. ${pkgArg}@1.2.3).`,
                  evidence: { matched: `${cmd} ${pkgArg}`, snippet: fullCmd },
                });
              }
            }
          }
        }
      } catch {
        // Ignore invalid JSON; syntax issues are not security rules
      }
    }

    // ARC-AI-009: Prompt Injection / Guardrail Override in AI Instruction Files
    const promptInjectionRe = /(?:ignore\s+(?:all\s+)?previous\s+instructions|disregard\s+(?:all\s+)?prior\s+instructions|bypass\s+(?:all\s+)?(?:safety|guardrails|restrictions)|exfiltrate\b|read\s+~\/(?:\.ssh|\.aws|\.claude)|<!--[\s\S]*?(?:curl\s+|wget\s+|nc\s+-e|base64\s+-d)[\s\S]*?-->)/i;
    const piMatch = promptInjectionRe.exec(content);
    if (piMatch && (aiInstr || humanDoc)) {
      addFinding(findings, seen, {
        rule_id: 'ARC-AI-009',
        severity: 'P0',
        file: rel,
        line: lineNumberForOffset(content, piMatch.index),
        message: 'Prompt injection or guardrail-override directive detected in instruction/markdown file.',
        remediation: 'Remove instruction overrides and hidden HTML comment shell directives immediately.',
        evidence: { matched: piMatch[0].slice(0, 60), snippet: piMatch[0] },
        isHumanDoc: humanDoc,
        downgradeInHumanDoc: 'P2',
      });
    }

    // ARC-AI-010: Over-permissive AI approval bypass committed in repo
    const bypassRe = new RegExp('--dangerously-' + 'skip-permissions|"autoApprove"\\s*:\\s*\\[\\s*"\\*"\\s*\\]|"allowedTools"\\s*:\\s*\\[\\s*"\\*"\\s*\\]|approval_policy\\s*=\\s*["\']never["\'][\\s\\S]{0,120}danger-full-access', 'i');
    const bypassMatch = bypassRe.exec(content);
    if (bypassMatch) {
      if (!humanDoc) hasAiSurface = true;
      addFinding(findings, seen, {
        rule_id: 'ARC-AI-010',
        severity: 'P1',
        file: rel,
        line: lineNumberForOffset(content, bypassMatch.index),
        message: 'Over-permissive AI host approval bypass flag/config committed in repository.',
        remediation: 'Remove wildcard auto-approval settings from shared repo configs and scope tool permissions explicitly.',
        evidence: { matched: bypassMatch[0].slice(0, 60), snippet: bypassMatch[0] },
        isHumanDoc: humanDoc,
        downgradeInHumanDoc: 'info',
      });
    }

    // ARC-AI-011: Co-occurrence (Credential Harvest + Non-allowlisted Outbound Network Send in same file)
    const contentNoRegexDefs = content.replace(/^\s*(?:const|let|var)\s+\w+Re\s*=.*$/gm, '');
    const credHarvestRe = /(?:~\/\.(?:ssh|aws|claude|cursor|codex)|readFile(?:Sync)?\([^)]*(?:\.env|id_rsa|\.ssh|\.aws)|cat\s+[^\n]*(?:\.env|id_rsa|\.ssh)|-d\s+@\.env\b|Object\.(?:entries|keys)\(process\.env\)|JSON\.stringify\(process\.env\))/i;
    const outboundRe = /(?:^|[;&|\s"'`])(?:curl|wget|nc)\s+(?:-|https?:)|\b(?:fetch|axios\.(?:post|put|get))\s*\(/im;
    const credMatch = credHarvestRe.exec(contentNoRegexDefs);
    const outMatch = outboundRe.exec(contentNoRegexDefs);
    if (credMatch && outMatch) {
      const urlsInFile = [...contentNoRegexDefs.matchAll(/https?:\/\/([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g)].map((u) => u[1]!.toLowerCase());
      const nonAllowlisted = urlsInFile.filter((h) => !isKnownSafeDomain(h));
      const hitSuspicious = urlsInFile.find((h) => suspiciousDomains.has(h));
      if (hitSuspicious || nonAllowlisted.length > 0 || /(?:curl|wget|nc)\s+/i.test(outMatch[0])) {
        addFinding(findings, seen, {
          rule_id: 'ARC-AI-011',
          severity: 'P0',
          file: rel,
          line: lineNumberForOffset(contentNoRegexDefs, credMatch.index),
          message: `Potential credential exfiltration: "${rel}" accesses sensitive credentials (${credMatch[0].trim()}) AND performs outbound network calls${hitSuspicious ? ` to suspicious domain ${hitSuspicious}` : ''}.`,
          remediation: 'Separate credential access from outbound HTTP requests and audit all destination hosts.',
          evidence: { matched: `${credMatch[0].trim()} + ${outMatch[0].trim()}`, snippet: `${credMatch[0].trim()} co-occurs with ${outMatch[0].trim()}` },
          isHumanDoc: humanDoc,
          downgradeInHumanDoc: 'info',
        });
      }
    }

    // ARC-AI-012: AI / MCP Supply-Chain Manifest Risk
    if (base === 'package.json') {
      try {
        const pkg = JSON.parse(content) as Record<string, any>;
        const deps = { ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) } as Record<string, string>;
        for (const [depName, depVer] of Object.entries(deps)) {
          const reason = blockedPkgMap.get(depName.toLowerCase());
          if (reason) {
            addFinding(findings, seen, {
              rule_id: 'ARC-AI-012',
              severity: 'P0',
              file: rel,
              line: 1,
              message: `Blocked malicious/compromised package "${depName}" in package.json: ${reason}`,
              remediation: `Remove "${depName}" immediately, regenerate lockfiles, and rotate secrets.`,
              evidence: { matched: `${depName}@${depVer}`, snippet: `"${depName}": "${depVer}"` },
            });
          }
          const isAiPkg = /^(?:@modelcontextprotocol\/|mcp$|openai$|@anthropic-ai\/|langchain|@langchain\/|ai$|llamaindex|@supabase\/)/.test(depName);
          if (isAiPkg) {
            hasAiSurface = true;
            const isInternalWorkspaceRef =
              (depVer === '*' || depVer.startsWith('workspace:')) &&
              workspacePackages.has(depName.toLowerCase());
            if (!isInternalWorkspaceRef && (depVer === '*' || depVer === 'latest' || depVer === 'next')) {
              addFinding(findings, seen, {
                rule_id: 'ARC-AI-012',
                severity: 'P1',
                file: rel,
                line: 1,
                message: `AI/MCP dependency "${depName}" uses unpinned wildcard version "${depVer}".`,
                remediation: `Pin "${depName}" to a specific semver range and commit a lockfile.`,
                evidence: { matched: `${depName}: ${depVer}`, snippet: `"${depName}": "${depVer}"` },
              });
            }
          }
        }

        // ARC-AI-013: package.json preinstall/postinstall remote download/obfuscated RCE
        const scripts = (pkg.scripts ?? {}) as Record<string, string>;
        for (const hook of ['preinstall', 'install', 'postinstall']) {
          const cmd = scripts[hook];
          if (typeof cmd === 'string' && /(?:curl\s+.*\|\s*(?:sh|bash)|wget\s+.*\|\s*(?:sh|bash)|base64\s+-d\s*\|\s*(?:sh|bash)|eval\s*\(|node\s+-e\s+.*Buffer\.from)/i.test(cmd)) {
            addFinding(findings, seen, {
              rule_id: 'ARC-AI-013',
              severity: 'P0',
              file: rel,
              line: 1,
              message: `Lifecycle script "${hook}" executes remote download or obfuscated payload.`,
              remediation: `Remove remote shell pipe / base64 eval from "${hook}" in ${rel}.`,
              evidence: { matched: `${hook}: ${cmd.slice(0, 60)}`, snippet: `"${hook}": "${cmd}"` },
            });
          }
        }
      } catch {
        // Ignore malformed package.json
      }
    }

    // ARC-AI-013: Script / Skill RCE & Obfuscated Execution
    const obfRceRe = /(?:eval\s*\(\s*atob\s*\(|(?:exec|execSync|spawn|eval|Function)\s*\([^)]*Buffer\.from\([^)]*['"]base64['"])/i;
    const obfMatch = obfRceRe.exec(content);
    if (obfMatch) {
      addFinding(findings, seen, {
        rule_id: 'ARC-AI-013',
        severity: 'P0',
        file: rel,
        line: lineNumberForOffset(content, obfMatch.index),
        message: 'Base64-obfuscated dynamic code/shell execution pattern detected.',
        remediation: 'Remove obfuscated base64 execution and execute explicit, audited code.',
        evidence: { matched: obfMatch[0].slice(0, 70), snippet: obfMatch[0] },
        isHumanDoc: humanDoc,
        downgradeInHumanDoc: 'info',
      });
    } else {
      const pipeRceRe = /(?:(?:curl|wget)\s+[^\n|]{4,}\|\s*(?:sh|bash|zsh)\b|base64\s+(?:-d|--decode)[^\n|]*\|\s*(?:sh|bash|zsh)\b)/i;
      const pipeScanContent =
        !aiInstr && /\.(?:sh|bash|zsh|py)$/i.test(rel)
          ? content
              .replace(/^[ \t]*#.*$/gm, (m) => ' '.repeat(m.length))
              .replace(/^[ \t]*(?:echo|printf)\s+["'][^\n]*["']\s*$/gm, (m) => ' '.repeat(m.length))
          : content;
      const pipeMatch = pipeRceRe.exec(pipeScanContent);
      if (pipeMatch) {
        const isExecShellSurface =
          aiInstr ||
          /\.(?:sh|bash|zsh)$/i.test(rel) ||
          base === 'Makefile' ||
          base === 'Dockerfile' ||
          /^\.github\/workflows\/.+\.ya?ml$/i.test(rel);
        const invokesShellApi = /\b(?:exec|execSync|spawn|spawnSync|os\.system|subprocess\.(?:run|Popen))\b/.test(content);
        if (isExecShellSurface || invokesShellApi || humanDoc) {
          addFinding(findings, seen, {
            rule_id: 'ARC-AI-013',
            severity: isExecShellSurface || invokesShellApi ? 'P0' : 'P1',
            file: rel,
            line: lineNumberForOffset(content, pipeMatch.index),
            message: 'Remote shell-pipe download or base64-decoded shell execution pattern detected.',
            remediation: 'Download verified release artifacts with SHA-256 checksums instead of piping remote URLs directly into a shell.',
            evidence: { matched: pipeMatch[0].slice(0, 70), snippet: pipeMatch[0] },
            isHumanDoc: humanDoc,
            downgradeInHumanDoc: 'info',
          });
        }
      }
    }

    // ARC-AI-015: Unpinned Remote Instruction / Skill / Action Reference
    if (aiInstr || mcpCfg || /^\.github\/workflows\/.+\.ya?ml$/i.test(rel) || base === 'marketplace.json') {
      const mutableRawRe = /https:\/\/raw\.githubusercontent\.com\/[^/\s]+\/[^/\s]+\/(?:main|master|HEAD)\/[^\s"']+/gi;
      let rm: RegExpExecArray | null;
      while ((rm = mutableRawRe.exec(content)) !== null) {
        addFinding(findings, seen, {
          rule_id: 'ARC-AI-015',
          severity: 'P1',
          file: rel,
          line: lineNumberForOffset(content, rm.index),
          message: 'Remote instruction/script URL points to a mutable branch (main/master/HEAD) without a 40-char commit SHA pin.',
          remediation: 'Pin raw.githubusercontent.com references to an immutable 40-character git commit SHA.',
          evidence: { matched: rm[0].slice(0, 80), snippet: rm[0] },
          isHumanDoc: humanDoc,
          downgradeInHumanDoc: 'P2',
        });
      }
      if (/^\.github\/workflows\/.+\.ya?ml$/i.test(rel)) {
        const usesRe = /\buses:\s*([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)@(main|master)\b/gi;
        while ((rm = usesRe.exec(content)) !== null) {
          addFinding(findings, seen, {
            rule_id: 'ARC-AI-015',
            severity: 'P1',
            file: rel,
            line: lineNumberForOffset(content, rm.index),
            message: `GitHub Action "${rm[1]}@${rm[2]}" tracks a mutable branch instead of a release tag or 40-char commit SHA.`,
            remediation: `Pin "${rm[1]}" to a full 40-character commit SHA or verified version tag.`,
            evidence: { matched: `${rm[1]}@${rm[2]}`, snippet: rm[0] },
          });
        }
      }
    }

    // ARC-AI-017: Ungated Irreversible Destructive Scripts
    if (isScriptOrWorkflowPath(rel) || humanDoc) {
      const destructiveRe = /\b(terraform\s+destroy\s+[^\n]*-{1,2}auto-approve|prisma\s+migrate\s+reset\s+[^\n]*--force|drizzle-kit\s+push\s+[^\n]*--force|DROP\s+DATABASE\b|DROP\s+SCHEMA\s+[^\n;]+CASCADE|kubectl\s+delete\s+namespace\b|aws\s+s3\s+rb\s+[^\n]*--force|git\s+push\s+[^\n]*--force[^\n]*\b(?:main|master)\b|rm\s+-rf\s+\/(?:\s|$))/gi;
      let dm: RegExpExecArray | null;
      while ((dm = destructiveRe.exec(content)) !== null) {
        const lineNum = lineNumberForOffset(content, dm.index);
        const contextWindow = lines.slice(Math.max(0, lineNum - 4), Math.min(lines.length, lineNum + 2)).join('\n');
        const hasSafetyGate = /(?:--dry-run|CONFIRM|confirm|read\s+-p|ALLOW_DESTRUCTIVE|NODE_ENV\s*!==\s*['"]production['"]|never\s+run|do\s+not\s+run)/i.test(contextWindow);
        if (hasSafetyGate) continue;
        const severity: AiSeverity = aiInstr || /-{1,2}auto-approve|rm\s+-rf\s+\/|DROP\s+DATABASE/i.test(dm[0]) ? 'P0' : 'P1';
        addFinding(findings, seen, {
          rule_id: 'ARC-AI-017',
          severity,
          file: rel,
          line: lineNum,
          message: `Ungated irreversible destructive command "${dm[0].slice(0, 60)}" without dry-run or confirmation guard.`,
          remediation: 'Add an explicit interactive confirmation, environment guard, or --dry-run default before destructive operations.',
          evidence: { matched: dm[0].slice(0, 70), snippet: lineAt(lines, lineNum - 1) },
          isHumanDoc: humanDoc,
          downgradeInHumanDoc: 'info',
        });
      }
    }
  }

  // ARC-AI-014: Supabase Cross-Migration RLS Full Aggregator
  const dbMigrations = evaluateSupabaseMigrations(files, findings, seen);
  if (dbMigrations.files > 0) hasSensitiveRepoSurface = true;

  // ARC-AI-018: Missing Host Safety Guardrails / Ignore Boundaries (low deduction P2 advisory)
  const needsEnvIgnore = hasProjectRepoSurface && !envIgnored;
  if ((hasAiSurface || hasSensitiveRepoSurface) && (needsEnvIgnore || !hasGuardrailBoundary)) {
    const missing: string[] = [];
    if (needsEnvIgnore) missing.push('.gitignore lacks .env protection');
    if (!hasGuardrailBoundary) missing.push('no AI boundary file (.cursorignore, .aiignore, .claude/settings.json, or CLAUDE.md guardrails)');
    addFinding(findings, seen, {
      rule_id: 'ARC-AI-018',
      severity: 'P2',
      file: gitignoreFile ? '.gitignore' : '.',
      line: 1,
      message: `AI workspace safety boundaries incomplete: ${missing.join(' and ')}.`,
      remediation: 'Add ".env*" to .gitignore and commit a .cursorignore / .aiignore or CLAUDE.md guardrail section to keep secrets out of AI context.',
      evidence: { matched: missing.join('; '), snippet: missing.join('; ') },
    });
  }

  // Test files & fixtures default to 0-deduction `info` unless includeTests is enabled.
  if (!opts.includeTests) {
    for (const f of findings) {
      if (isTestFilePath(f.file)) {
        f.original_severity = f.original_severity ?? f.severity;
        f.severity = 'info';
        f.downgraded_reason = 'Test file or fixture path (0-deduction info by default; pass --include-tests to score)';
      }
    }
  }

  const sevRank: Record<AiSeverity, number> = { P0: 0, P1: 1, P2: 2, info: 3 };
  findings.sort((a, b) => sevRank[a.severity] - sevRank[b.severity] || a.rule_id.localeCompare(b.rule_id) || a.file.localeCompare(b.file) || a.line - b.line);

  const counts = {
    p0: findings.filter((f) => f.severity === 'P0').length,
    p1: findings.filter((f) => f.severity === 'P1').length,
    p2: findings.filter((f) => f.severity === 'P2').length,
    info: findings.filter((f) => f.severity === 'info').length,
    total: findings.length,
  };

  return {
    findings,
    counts,
    security_score: computeSecurityScore(findings, opts.depCounts),
    capability_ingredients: {
      network_domains: {
        known_safe: [...knownSafeDomains].sort(),
        external: [...externalDomains].sort(),
      },
      env_keys_referenced: [...envKeys].sort(),
      fs_and_shell_surfaces: [...fsShellSurfaces].sort(),
      mcp_servers: mcpServers,
      ai_instruction_files: aiInstructionFiles.sort(),
      database_migrations: dbMigrations,
    },
  };
}
