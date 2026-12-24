import {
  chmodSync, closeSync, cpSync, existsSync, linkSync, lstatSync, mkdirSync, openSync, readdirSync, readFileSync, realpathSync, renameSync, rmSync, statSync, unlinkSync, writeFileSync,
} from 'node:fs';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, spawnSync } from 'node:child_process';
import { validateGraph, validateView } from '../../core/src/validate';
import { migrateV1 } from '../../core/src/migrate';
import { graphLayers, parseGraphLayers } from '../../core/src/layers';
import type { ArchGraph, ViewState } from '../../core/src/schema';
import { indexGraph } from '../../core/src/graph';
import { renderUpgradePrompt } from '../../core/src/advisory';
import { scanDependencies } from './scan/lockfiles';
import { scanMiddleware } from './scan/middleware';
import { buildSkeletonGraph, loadProjectGraph, mapScan } from './scan/mapper';
import { auditProject } from './scan/audit';
import { scanAiSecurity } from './scan/ai-security';
import { runCheck, type FailOnLevel } from './scan/check';
import { buildSarifReport } from './scan/sarif';
import { renderHtmlReport, renderMarkdownReport } from './scan/report';
import { watchProject, type WatchWebhook } from './scan/watch';
import { startStdioServer } from './mcp/server';
import {
  AGENTS, detectAgents, readInstallManifest, resolveAgents, runUpdate, uninstallProject,
  writeInstallManifest, writeWrappers, wrapperFiles, type Agent,
} from './update';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
declare const __ARCHRAY_VERSION__: string;
const VERSION = typeof __ARCHRAY_VERSION__ === 'string' ? __ARCHRAY_VERSION__ : 'dev';

const HELP = `ArchRay v${VERSION}

Usage: archray <command> [options]

  validate [graph]          check a v2 graph (default .archray/graph.json)
  build [graph] [options]   build a single-file HTML view
  check [dir] [options]     PR/CI security & supply-chain gate (18 AI rules + deps, zero LLM key)
  vet <dir> [options]       offline local-dir / skill / MCP pre-flight security vet
  scan [dir] [options]      deterministic dependency/middleware scan
  audit [dir] [options]     architecture-aware security upgrade audit
  watch [dir] [options]     sanitized SBOM registration/refresh for the hub guard
  mcp                       start the local stdio MCP server (6 architecture & security tools)
  migrate <v1.json>         convert a v1 graph to v2 (original kept)
  schema [graph|view]       print a JSON schema
  init [options]            write .archray templates for your AI agent
  install [options]         vendor the tool into a project and install commands
  update [--check]          update this installed project to the latest release
  uninstall [--purge]       remove ArchRay from this project
  doctor                    check the packaged files and Node version
  version                   print the CLI version

build options:
  --input <file>            graph to render (default .archray/graph.json)
  --output <file>           HTML output (default .archray/index.html)
  --view <file>             view.json to embed (language, theme, projection, camera)
  --layers <list>           focus architecture layers, e.g. frontend,data (or all)
  --style <name>            tech | blueprint | glass | paper (default tech)
  --lang <locale>           view language, e.g. zh-CN or en
  --motion <mode>           full | calm | off (default full; calm for reduced motion)
  --no-open                 do not launch a browser
  --force                   replace an existing output file

init options:
  --target <dir>            project directory (default .)
  --agent <name>            none | claude | cursor | antigravity | pi | codex | all | auto;
                            installs skills and slash commands (default none; comma lists accepted)
  --cli <path>              CLI path written into commands (default: this package)

install options:
  --target <dir>            project directory (default .)
  --agent <name>            claude | cursor | antigravity | pi | codex | all | auto (default claude)
  --force                   update the vendored tool and refresh registered host files

update options:
  --check                   only report the available version
  --manifest <url|path>     release manifest (or ARCHRAY_UPDATE_MANIFEST)
  --target <dir>            project directory (default: parent of this tool)
  --agent <name>            fallback host selection when no install manifest exists;
                            all registered hosts are refreshed
  --force                   reinstall the same version, or the manifest version if older

uninstall options:
  --purge                   remove ALL .archray data, including graph/view/index; cannot be combined with --agent
  --dry-run                 list files without deleting (recommended first)
  --agent <name>            remove only these hosts (default: installed manifest/detection)

scan options:
  --json                    machine-readable component/module summary
  --write-skeleton <file>   write the generated v2 skeleton graph

mcp:
  Runs a local, read-only MCP server over stdio. Add it to your agent's MCP config;
  stdout carries JSON-RPC only, diagnostics go to stderr.

audit options:
  --json                    full AuditReport with decision cards and AI prompts
  --offline                 use the 24h OSV cache only (no network)
  --include-dev             include development/build dependencies
  --privacy <standard|strict>  hub payload whitelist (default standard)
  --advisories <file>       local advisory-card JSON (offline friendly)
  --hub <url>               optional Phase 2B matching hub (ARCHRAY_HUB_URL)
  --advisory <ARC-id>       focus one advisory; with --prompt print the local AI repair package
  --prompt                  print only the copy-ready AI repair package (strict-mode local command)

check / vet options:
  --fail-on <p0|p1|p2|none> exit 1 when findings reach threshold (default p0)
  --min-score <0-100>       exit 1 when security score falls below threshold
  --format <text|json|sarif|markdown|html>  output format (default text)
  --output <file>           write primary formatted output to file
  --sarif <file>            additionally export SARIF v2.1.0 to file
  --report <file>           additionally export deliverable .html or .md report
  --only-ai                 run the 18 deterministic AI/MCP/RLS/Blast-Radius rules only
  --include-tests           score test files as P1 instead of 0-deduction info
  --save-baseline [file]    freeze existing findings (default .archray/baseline.json)
  --baseline [file]         ignore baselined legacy findings; exit 1 only on new issues
  --offline                 offline mode (uses 72h cached Pro intel or free baseline)
  --api-key <key>           Pro/Team license key (or ARCHRAY_API_KEY)
  --hub <url>               hub URL (default https://mcp.archray.dev)
  --cache-dir <dir>         override cache directory

watch options:
  --hub <url>               hub URL (ARCHRAY_HUB_URL)
  --api-key <key>           pro API key (ARCHRAY_API_KEY)
  --name <project>          project name shown in guard emails
  --project-id <id>         idempotent project id
  --privacy <standard|strict>  hub payload whitelist (default standard)
  --email <a,b>             notification recipients
  --webhook <type=url>      slack|feishu|dingtalk|generic
  --monthly                 enable monthly clean report
  --dry-run                 print the exact sanitized payload, no network
  --json                    machine-readable result

migrate / schema options:
  --output <file>           write to a file instead of stdout / default path
  --force                   replace an existing output file

First run:
  1. ./.archray/archray doctor
  2. In your AI session, run /archray ($archray on Codex) to inspect real source and write .archray/graph.json
  3. ./.archray/archray validate .archray/graph.json
  4. ./.archray/archray build .archray/graph.json --force --no-open
     then open .archray/index.html in a browser
`;

interface Args {
  command: string | undefined;
  positional: string[];
  flags: Record<string, string | boolean>;
}

function parseArgs(argv: string[]): Args {
  const args = [...argv];
  const command = args.shift();
  const flags: Record<string, string | boolean> = {};
  const positional: string[] = [];
  while (args.length) {
    const arg = args.shift()!;
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const next = args[0];
      flags[key] = next && !next.startsWith('--') ? args.shift()! : true;
    } else {
      positional.push(arg);
    }
  }
  return { command, positional, flags };
}

const flag = (args: Args, key: string, fallback: string) =>
  typeof args.flags[key] === 'string' ? (args.flags[key] as string) : fallback;
const has = (args: Args, key: string) => args.flags[key] !== undefined;

function decodeJsonBuffer(buf: Buffer, path: string): string {
  if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
    return new TextDecoder('utf-8', { fatal: true }).decode(buf.subarray(3));
  }
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe) {
    return buf.subarray(2).toString('utf16le');
  }
  if (buf.length >= 2 && buf[0] === 0xfe && buf[1] === 0xff) {
    const swapped = Buffer.from(buf.subarray(2));
    swapped.swap16();
    return swapped.toString('utf16le');
  }
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buf);
  } catch (utfErr: any) {
    try {
      const text = new TextDecoder('gb18030', { fatal: true }).decode(buf);
      console.error(`warning: ${path} is not valid UTF-8; decoded as GB18030. Save .archray/graph.json as UTF-8 (no BOM).`);
      return text;
    } catch {
      throw new Error(`Cannot decode ${path} as UTF-8 or GB18030 (${utfErr?.message ?? 'invalid bytes'}); rewrite the file as UTF-8 without BOM.`);
    }
  }
}

function readJson(path: string): any {
  if (!existsSync(path)) {
    throw new Error(
      `Cannot read ${path}: file not found.\n` +
      `Run /archray in your AI session (or "archray init" from a source checkout) to write the graph, or pass the correct path.`,
    );
  }
  try {
    return JSON.parse(decodeJsonBuffer(readFileSync(path), path));
  } catch (e: any) {
    throw new Error(`Cannot read ${path}: ${e.message}`);
  }
}

function assertValid(value: unknown, view = false): any {
  const result = view ? validateView(value) : validateGraph(value);
  if (!result.ok) throw new Error(result.errors.map((e) => `${e.path}: ${e.message}`).join('\n'));
  return value;
}

/** Real path of a file, resolving symlinked parent directories for not-yet-created outputs. */
function identity(path: string): string {
  const absolute = resolve(path);
  if (existsSync(absolute)) return realpathSync(absolute);
  return resolve(identity(dirname(absolute)), absolute.slice(dirname(absolute).length + 1));
}

/** Refuse to write over the input, through a symlink, or over an existing file without --force. */
function guard(path: string, input: string | undefined, args: Args): void {
  const sameAlias = input && (identity(path) === identity(input) ||
    (existsSync(path) && existsSync(input) && statSync(path).ino === statSync(input).ino && statSync(path).dev === statSync(input).dev));
  if (sameAlias) throw new Error(`Refusing to write output over its input: ${path}.\nChoose a different --output.`);

  let present = false;
  try {
    const stat = lstatSync(path);
    present = true;
    if (stat.isSymbolicLink()) throw new Error(`Refusing to write through a symbolic link: ${path}.\nChoose a real file path.`);
  } catch (e: any) {
    if (e.code !== 'ENOENT') throw e;
  }
  if (present && !has(args, 'force')) {
    throw new Error(`${path} already exists.\nRe-run with --force to replace it, or choose another --output.`);
  }
}

/** Validate a new install-time path before any directory/file is created. */
function guardInstallPath(path: string, targetRoot: string, protectedPaths: string[], args: Args, allowExisting = false): void {
  const abs = resolve(path);
  const parentReal = identity(dirname(abs));
  const rootReal = identity(targetRoot);
  const rel = relative(rootReal, parentReal);
  if (rel.startsWith(`..${sep}`) || isAbsolute(rel)) {
    throw new Error(`Refusing install path outside the project: ${abs}`);
  }
  try {
    if (lstatSync(abs).isSymbolicLink()) throw new Error(`Refusing symbolic-link install path: ${abs}`);
  } catch (e: any) {
    if (e.code !== 'ENOENT') throw e;
  }
  for (const protectedPath of protectedPaths) {
    if (!existsSync(protectedPath)) continue;
    if (identity(abs) === identity(protectedPath)) throw new Error(`Refusing install path over user data: ${abs}`);
    try {
      if (existsSync(abs) && statSync(abs).ino === statSync(protectedPath).ino && statSync(abs).dev === statSync(protectedPath).dev) {
        throw new Error(`Refusing install path over user data: ${abs}`);
      }
    } catch (e: any) {
      if (e.code !== 'ENOENT') throw e;
    }
  }
  if (!allowExisting) guard(abs, undefined, args);
}

/** Write atomically via a same-directory temporary file; never leave a partial output. */
function writeOutput(path: string, data: string, args: Args, input?: string, quiet = false): void {
  const target = resolve(path);
  guard(target, input, args);
  mkdirSync(dirname(target), { recursive: true });
  const temp = `${target}.tmp-${process.pid}-${Math.random().toString(36).slice(2)}`;
  try {
    const fd = openSync(temp, 'wx');
    try {
      writeFileSync(fd, data, 'utf8');
    } finally {
      closeSync(fd);
    }
    if (has(args, 'force')) {
      guard(target, input, args);
      renameSync(temp, target);
    } else {
      // link() fails if the target appeared meanwhile, preserving the no-overwrite promise.
      linkSync(temp, target);
      unlinkSync(temp);
    }
  } finally {
    if (existsSync(temp)) unlinkSync(temp);
  }
  if (!quiet) console.log(target);
}

const json = (value: unknown) => JSON.stringify(value, null, 2) + '\n';

function cmdDoctor(): void {
  const checks: [string, string][] = [
    ['cli bundle', 'cli/bin/archray.mjs'],
    ['viewer template', 'viewer/dist/viewer.html'],
    ...CORE_TEMPLATES.map(([source]) => [`template ${source}`, source] as [string, string]),
    ...COMMAND_FILES.map(([source]) => [`command ${source}`, source] as [string, string]),
  ];
  let ok = Number(process.versions.node.split('.')[0]) >= 20;
  console.log(`archray ${VERSION} · node ${process.version}${ok ? '' : ' (Node 20+ required)'}`);
  for (const [label, file] of checks) {
    const path = resolve(root, file);
    const exists = existsSync(path);
    if (!exists) ok = false;
    console.log(`${exists ? 'ok  ' : 'MISS'} ${label}: ${path}`);
  }
  const hasTar = !spawnSync('tar', ['--version'], { stdio: 'ignore' }).error;
  console.log(`${hasTar ? 'ok  ' : 'WARN'} system tar: ${hasTar ? 'available' : 'missing (required for archray update)'}`);
  if (!ok) console.log('Missing files: re-extract the release package or rebuild with npm run build.');
  if (!ok) process.exitCode = 1;
}

function cmdVersion(): void {
  console.log(`archray ${VERSION}`);
}

function cmdValidate(args: Args): void {
  const path = args.positional[0] ?? '.archray/graph.json';
  const result = validateGraph(readJson(path));
  if (!result.ok) throw new Error(result.errors.map((e) => `${e.path}: ${e.message}`).join('\n'));
  for (const w of result.warnings) console.error(`warning: ${w.path}: ${w.message}`);
  console.log(`Valid v2 graph: ${path}`);
}

function cmdSchema(args: Args): void {
  const kind = args.positional[0] === 'view' ? 'view' : 'graph';
  const data = readFileSync(resolve(root, `schema/${kind}.schema.json`), 'utf8');
  if (has(args, 'output')) writeOutput(flag(args, 'output', ''), data, args);
  else process.stdout.write(data);
}

const CORE_TEMPLATES: [string, string][] = [
  ['schema/graph.schema.json', '.archray/graph.schema.json'],
  ['schema/view.schema.json', '.archray/view.schema.json'],
  ['skill/SKILL.md', '.archray/SKILL.md'],
  ['knowledge/tech.json', '.archray/tech.json'],
];

const COMMAND_FILES: [string, string][] = [
  ['commands/archray.md', 'archray.md'],
  ['commands/archray/frontend.md', 'frontend.md'],
  ['commands/archray/backend.md', 'backend.md'],
  ['commands/archray/data.md', 'data.md'],
  ['commands/archray/network.md', 'network.md'],
  ['commands/archray/security.md', 'security.md'],
  ['commands/archray/full.md', 'full.md'],
];

/** Files init writes for one target/agent; shared by init, install and doctor. */
function planInit(target: string, agents: string[], cliPath: string): { path: string; data: string }[] {
  const files: [string, string][] = [...CORE_TEMPLATES];
  const integrations: [string, string][] = [
    ['claude', '.claude/skills/archray/SKILL.md'],
    ['cursor', '.cursor/rules/archray.mdc'],
    ['antigravity', '.agent/skills/archray/SKILL.md'],
    ['pi', '.agents/skills/archray/SKILL.md'],
    ['codex', '.agents/skills/archray/SKILL.md'],
  ];
  const wanted = new Set(agents);
  const all = wanted.has('all');
  const added = new Set<string>();
  for (const [id, destination] of integrations) {
    if ((all || wanted.has(id)) && !added.has(destination)) {
      files.push(['skill/SKILL.md', destination]);
      added.add(destination);
    }
  }

  // Slash commands: `/archray` plus focused presets. Claude namespaces subdirectories;
  // other hosts get flat `archray-<preset>.md` files.
  const addCommands = (base: string, flat: boolean) => {
    for (const [source, name] of COMMAND_FILES) {
      const destination = name === 'archray.md' ? `${base}/archray.md` : flat ? `${base}/archray-${name}` : `${base}/archray/${name}`;
      files.push([source, destination]);
    }
  };
  if (all || wanted.has('claude')) addCommands('.claude/commands', false);
  if (all || wanted.has('cursor')) addCommands('.cursor/commands', true);
  if (all || wanted.has('antigravity')) addCommands('.agent/commands', true);

  // Pi prompt templates become `/archray` and `/archray-<preset>` commands.
  if (all || wanted.has('pi')) {
    for (const [source, name] of COMMAND_FILES) {
      files.push([source, name === 'archray.md' ? '.pi/prompts/archray.md' : `.pi/prompts/archray-${name}`]);
    }
  }

  return files.map(([source, destination]) => ({
    path: resolve(target, destination),
    data: readFileSync(resolve(root, source), 'utf8').replaceAll('__ARCHRAY_CLI__', cliPath),
  }));
}

function cmdInit(args: Args): void {
  const target = resolve(flag(args, 'target', '.'));
  const agentRaw = flag(args, 'agent', 'none');
  const agents = agentRaw === 'none' ? [] : resolveAgents(target, agentRaw);

  const cliPath = has(args, 'cli') ? flag(args, 'cli', '') : resolve(root, 'cli/bin/archray.mjs');
  const planned = planInit(target, agents, cliPath);
  const rootReal = identity(target);
  const protectedPaths = ['graph.json', 'view.json', 'index.html'].map((name) => resolve(target, '.archray', name));
  // Preflight every destination before writing so a conflict cannot leave a half-written init.
  for (const file of planned) guardInstallPath(file.path, rootReal, protectedPaths, args);
  for (const file of planned) writeOutput(file.path, file.data, args);
}

function cmdInstall(args: Args): void {
  if (Number(process.versions.node.split('.')[0]) < 20) {
    throw new Error(`Node 20+ is required (running ${process.version}).`);
  }
  const target = resolve(flag(args, 'target', '.'));
  const agentRaw = flag(args, 'agent', 'claude');
  if (agentRaw === 'none') throw new Error('install needs at least one host; use claude, cursor, antigravity, pi, codex, all or auto.');
  const requested = resolveAgents(target, agentRaw);
  const existing = readInstallManifest(target)?.agents ?? detectAgents(target);
  const agents = [...new Set([...existing, ...requested])];

  const archrayDir = resolve(target, '.archray');
  const toolDir = resolve(archrayDir, 'tool');
  const ignoreFile = resolve(archrayDir, '.gitignore');
  const isLink = (path: string) => {
    try { return lstatSync(path).isSymbolicLink(); } catch { return false; }
  };
  // Never follow a symlinked install path: writes/removals under it could touch files outside the project.
  for (const path of [archrayDir, toolDir, ignoreFile]) {
    if (isLink(path)) throw new Error(`Refusing symbolic-link install path: ${path}`);
  }
  const rootReal = realpathSync(target);
  const protectedPaths = ['graph.json', 'view.json', 'index.html'].map((name) => resolve(archrayDir, name));
  guardInstallPath(ignoreFile, rootReal, protectedPaths, args, true);

  const cliPath = '.archray/tool/cli/bin/archray.mjs';
  const planned = planInit(target, agents, cliPath);
  const extraPaths = [...wrapperFiles(target).map((w) => w.path), resolve(archrayDir, 'install.json')];
  for (const file of planned) guardInstallPath(file.path, rootReal, protectedPaths, args);
  for (const path of extraPaths) guardInstallPath(path, rootReal, protectedPaths, args);
  if (existsSync(toolDir) && !has(args, 'force')) {
    throw new Error(`${toolDir} already exists.\nRe-run with --force to update the vendored tool.`);
  }

  const createdDirs: string[] = [];
  const ensureDir = (dir: string) => {
    const abs = resolve(dir);
    const missing: string[] = [];
    let cur = abs;
    while (!existsSync(cur)) {
      missing.push(cur);
      const parent = dirname(cur);
      if (parent === cur) break;
      cur = parent;
    }
    if (missing.length) {
      mkdirSync(abs, { recursive: true });
      createdDirs.push(...missing.reverse());
    }
  };
  ensureDir(archrayDir);
  const stage = resolve(archrayDir, `.tool-stage-${process.pid}-${Date.now()}`);
  mkdirSync(stage, { recursive: true });
  const snapshots = new Map<string, { existed: boolean; data?: Buffer; mode?: number }>();
  const snapshot = (path: string) => {
    if (!snapshots.has(path)) {
      snapshots.set(
        path,
        existsSync(path)
          ? { existed: true, data: readFileSync(path), mode: lstatSync(path).mode & 0o777 }
          : { existed: false },
      );
    }
  };
  const restore = () => {
    for (const [path, before] of [...snapshots].reverse()) {
      if (before.existed) {
        writeFileSync(path, before.data!);
        if (before.mode !== undefined) chmodSync(path, before.mode);
      } else if (existsSync(path)) {
        unlinkSync(path);
      }
    }
    for (const dir of [...new Set(createdDirs)].reverse()) {
      try {
        if (!isLink(dir) && lstatSync(dir).isDirectory() && readdirSync(dir).length === 0) {
          rmSync(dir, { recursive: true, force: true });
        }
      } catch { /* best effort */ }
    }
  };
  const toolBackup = resolve(archrayDir, `.tool-old-${process.pid}-${Date.now()}`);
  const hadTool = existsSync(toolDir);

  try {
    for (const dir of ['cli', 'schema', 'skill', 'commands', 'knowledge', 'viewer']) {
      const source = resolve(root, dir);
      if (!existsSync(source)) throw new Error(`Missing package directory: ${source}`);
      cpSync(source, resolve(stage, dir), { recursive: true });
    }
    for (const file of planned) {
      ensureDir(dirname(file.path));
      snapshot(file.path);
      writeOutput(file.path, file.data, args, undefined, true);
    }
    for (const wrapper of wrapperFiles(target)) {
      snapshot(wrapper.path);
      writeFileSync(wrapper.path, wrapper.data, { mode: wrapper.mode });
      chmodSync(wrapper.path, wrapper.mode);
    }
    const manifestPath = resolve(archrayDir, 'install.json');
    snapshot(manifestPath);
    writeInstallManifest(target, VERSION, agents as Agent[]);

    snapshot(ignoreFile);
    const existing = existsSync(ignoreFile) ? readFileSync(ignoreFile, 'utf8') : '';
    const eol = existing.includes('\r\n') ? '\r\n' : '\n';
    if (!existing.split(/\r?\n/).some((line) => line.trim() === 'tool/')) {
      const prefix = existing.length === 0 || existing.endsWith('\n') ? existing : `${existing}${eol}`;
      writeFileSync(ignoreFile, `${prefix}tool/${eol}`);
    }

    if (hadTool) renameSync(toolDir, toolBackup);
    try {
      renameSync(stage, toolDir);
    } catch (error) {
      if (hadTool) renameSync(toolBackup, toolDir);
      throw error;
    }
  } catch (error) {
    // Clean stage first so newly created parent dirs are empty when restore() runs.
    if (existsSync(stage)) rmSync(stage, { recursive: true, force: true });
    if (existsSync(toolBackup)) {
      if (existsSync(toolDir)) rmSync(toolDir, { recursive: true, force: true });
      renameSync(toolBackup, toolDir);
    } else if (!hadTool && existsSync(toolDir)) {
      rmSync(toolDir, { recursive: true, force: true });
    }
    restore();
    throw error;
  } finally {
    if (existsSync(stage)) rmSync(stage, { recursive: true, force: true });
  }

  if (hadTool) rmSync(toolBackup, { recursive: true, force: true });
  console.log(`Installed ArchRay v${VERSION} into ${target}`);
  const entry: Record<string, string> = {
    claude: '/archray', cursor: '/archray', antigravity: '/archray', pi: '/archray (or /skill:archray)', codex: '$archray or /skills',
  };
  for (const agent of agents) console.log(`  ${agent}: ${entry[agent] ?? agent}`);
  console.log('Next: open a new AI session in this repository and use the entry above.');
  console.log('Short command: ./.archray/archray help | version | doctor | update --check');
  if (process.platform === 'win32') console.log(String.raw`Windows: .\.archray\archray.cmd help`);
  console.log('If this host does not show the command, reload the window/session.');
}

async function cmdUpdate(args: Args): Promise<void> {
  const target = resolve(flag(args, 'target', resolve(root, '../..')));
  if (!existsSync(resolve(target, '.archray/tool/cli/bin/archray.mjs'))) {
    throw new Error('update must run from an installed project (.archray/tool).\nUse the installed wrapper: .archray/archray update');
  }
  await runUpdate({
    target,
    currentVersion: VERSION,
    check: has(args, 'check'),
    force: has(args, 'force'),
    manifest: flag(args, 'manifest', process.env.ARCHRAY_UPDATE_MANIFEST ?? 'https://github.com/loofare/ArchRay/releases/latest/download/latest.json'),
    ...(typeof args.flags.agent === 'string' ? { agent: args.flags.agent } : {}),
  });
}

function cmdUninstall(args: Args): void {
  if (has(args, 'purge') && typeof args.flags.agent === 'string') {
    throw new Error('--purge removes all ArchRay data and cannot be combined with --agent.\nRun uninstall --agent <host> to remove one host, or uninstall --purge for a full removal.');
  }
  const target = resolve(flag(args, 'target', resolve(root, '../..')));
  if (!existsSync(resolve(target, '.archray/tool/cli/bin/archray.mjs'))) {
    throw new Error('uninstall must run from an installed project (.archray/tool).\nUse the installed wrapper: .archray/archray uninstall');
  }
  uninstallProject(target, {
    purge: has(args, 'purge'),
    dry: has(args, 'dry-run'),
    ...(typeof args.flags.agent === 'string' ? { agent: args.flags.agent } : {}),
  });
}

async function cmdScan(args: Args): Promise<void> {
  const dir = resolve(args.positional[0] ?? '.');
  const scan = scanDependencies(dir);
  scan.middleware = scanMiddleware(dir);
  const loaded = loadProjectGraph(dir, scan);
  const mapped = mapScan(loaded.graph, scan, dir);
  const skeletonArg = has(args, 'write-skeleton') ? flag(args, 'write-skeleton', '') : undefined;
  if (has(args, 'write-skeleton') && !skeletonArg) throw new Error('--write-skeleton needs a file path.');
  const skeletonPath = skeletonArg ? resolve(skeletonArg) : undefined;
  if (skeletonPath) {
    const skeleton = buildSkeletonGraph(dir, scan, { writeCache: false });
    mkdirSync(dirname(skeletonPath), { recursive: true });
    writeFileSync(skeletonPath, json(skeleton));
  }
  if (has(args, 'json')) {
    process.stdout.write(json({
      project: dir,
      scannedAt: mapped.scannedAt,
      lockfiles: mapped.lockfiles,
      manifests: mapped.manifests,
      workspaces: mapped.workspaces.map((w) => w.path),
      graph: { source: loaded.source, path: loaded.path, nodes: loaded.graph.nodes.length, edges: loaded.graph.edges.length },
      components: mapped.components,
      middleware: mapped.middleware,
      modules: mapped.modules,
      warnings: mapped.warnings,
    }));
    return;
  }
  const scope = (s: string) => mapped.components.filter((c) => c.scope === s).length;
  const unpinned = mapped.middleware.filter((m) => m.unpinned_tag).length;
  console.log(`ArchRay scan · ${dir}`);
  console.log(`  packages: ${mapped.components.length} (production ${scope('production')}, development ${scope('development')}, unknown ${scope('unknown')})`);
  console.log(`  lockfiles: ${mapped.lockfiles.join(', ') || 'none'} · manifests: ${mapped.manifests.length}`);
  console.log(`  workspaces: ${mapped.workspaces.length} · middleware images: ${mapped.middleware.length} (${unpinned} unpinned)`);
  console.log(`  modules mapped: ${mapped.modules.length} · graph: ${loaded.source}${loaded.path ? ` (${loaded.path})` : ''}`);
  if (mapped.warnings.length) console.error(`  warnings: ${mapped.warnings.length} (run with --json for details)`);
  if (skeletonPath) console.log(`  skeleton: ${skeletonPath}`);
}

async function cmdAudit(args: Args): Promise<void> {
  const dir = resolve(args.positional[0] ?? '.');
  const privacyRaw = flag(args, 'privacy', 'standard');
  if (privacyRaw !== 'standard' && privacyRaw !== 'strict') throw new Error('--privacy must be standard or strict.');
  const hub = typeof args.flags.hub === 'string' ? args.flags.hub : process.env.ARCHRAY_HUB_URL;
  const run = await auditProject(dir, {
    offline: has(args, 'offline'),
    includeDev: has(args, 'include-dev'),
    privacy: privacyRaw,
    ...(typeof args.flags.advisories === 'string' ? { advisories: args.flags.advisories } : {}),
    ...(hub ? { hubUrl: hub } : {}),
  });
  const locale = run.graph.meta.defaultLocale ?? run.graph.meta.locales[0] ?? 'en';
  const idx = indexGraph(run.graph);
  let enriched = run.report.findings.map((f) => ({
    ...f,
    decision_prompt: renderUpgradePrompt(f, idx, locale),
  }));
  const advisoryId = flag(args, 'advisory', '');
  if (advisoryId) {
    const target = enriched.find((f) => f.advisory?.advisory_id === advisoryId);
    if (!target) throw new Error(`Advisory ${advisoryId} did not match any finding in this project.\nUse --advisories <file> or --hub <url> to supply the card.`);
    if (has(args, 'prompt')) {
      process.stdout.write(renderUpgradePrompt(target, idx, 'zh-CN') + '\n');
      return;
    }
    enriched = [target];
  }
  const ai = scanAiSecurity(dir);
  if (has(args, 'json')) {
    process.stdout.write(json({ ...run.report, graph_source: run.graphSource, findings: enriched, ai_security: ai }));
    return;
  }
  const c = run.report.counts;
  const top = enriched.slice(0, 8);
  console.log(`ArchRay audit · ${dir}`);
  console.log(`  graph: ${run.graphSource} · privacy: ${run.report.privacy_mode} · network: ${run.report.security_baseline.network ? 'yes' : 'offline'}`);
  console.log(`  baseline: ${run.report.security_baseline.packages_scanned} packages · ${run.report.security_baseline.osv_entries} OSV entries · cache ${run.report.security_baseline.cache}`);
  console.log(`  findings: P0 ${c.P0_URGENT} · P1 ${c.P1_IMPORTANT} · P2 ${c.P2_LOW} · total ${c.total}`);
  console.log(`  ai-security: ${ai.security_score.total}/100 (${ai.security_score.grade}) · P0 ${ai.counts.p0} · P1 ${ai.counts.p1} · P2 ${ai.counts.p2}`);
  for (const f of top) {
    console.log(`  ${f.urgency.padEnd(11)} ${f.component.ecosystem}:${f.component.name}@${f.component.version} ${f.vuln_id}${f.minimal_safe_version ? ` -> ${f.minimal_safe_version}` : ''}${f.module_id ? ` @ ${f.module_id}` : ''}`);
  }
  if (run.report.warnings.length) console.error(`  warnings: ${run.report.warnings.length} (run with --json for details)`);
}

async function cmdCheck(args: Args, defaults: { onlyAi?: boolean; offline?: boolean } = {}): Promise<void> {
  const dir = resolve(args.positional[0] ?? '.');
  const failOnRaw = flag(args, 'fail-on', 'p0').toLowerCase();
  if (failOnRaw !== 'p0' && failOnRaw !== 'p1' && failOnRaw !== 'p2' && failOnRaw !== 'none') {
    throw new Error('--fail-on must be p0, p1, p2, or none.');
  }
  const formatRaw = has(args, 'json') ? 'json' : flag(args, 'format', 'text').toLowerCase();
  if (!['text', 'json', 'sarif', 'markdown', 'md', 'html'].includes(formatRaw)) {
    throw new Error('--format must be text, json, sarif, markdown, or html.');
  }
  const minScoreRaw = typeof args.flags['min-score'] === 'string' ? Number(args.flags['min-score']) : undefined;
  if (minScoreRaw !== undefined && (!Number.isFinite(minScoreRaw) || minScoreRaw < 0 || minScoreRaw > 100)) {
    throw new Error('--min-score must be a number between 0 and 100.');
  }
  const privacyRaw = flag(args, 'privacy', 'standard');
  if (privacyRaw !== 'standard' && privacyRaw !== 'strict') throw new Error('--privacy must be standard or strict.');

  const resolveBaselineArg = (key: string): string | undefined => {
    const val = args.flags[key];
    if (val === undefined) return undefined;
    if (val === true) return '.archray/baseline.json';
    const trimmed = String(val).trim();
    if (!trimmed) return '.archray/baseline.json';
    return trimmed;
  };
  const saveBaselinePath = resolveBaselineArg('save-baseline');
  const baselinePath = resolveBaselineArg('baseline');

  const result = await runCheck(dir, {
    failOn: failOnRaw as FailOnLevel,
    ...(minScoreRaw !== undefined ? { minScore: minScoreRaw } : {}),
    offline: defaults.offline || has(args, 'offline'),
    onlyAi: defaults.onlyAi || has(args, 'only-ai'),
    includeDev: has(args, 'include-dev'),
    includeTests: has(args, 'include-tests'),
    privacy: privacyRaw,
    ...(saveBaselinePath ? { saveBaselinePath } : {}),
    ...(baselinePath ? { baselinePath } : {}),
    ...(typeof args.flags.advisories === 'string' ? { advisories: args.flags.advisories } : {}),
    ...(typeof args.flags.hub === 'string' ? { hubUrl: args.flags.hub } : {}),
    ...(typeof args.flags['api-key'] === 'string' ? { apiKey: args.flags['api-key'] } : {}),
    ...(typeof args.flags['cache-dir'] === 'string' ? { cacheDir: args.flags['cache-dir'] } : {}),
  });

  if (typeof args.flags.sarif === 'string' && args.flags.sarif.trim()) {
    const sarifOut = resolve(args.flags.sarif.trim());
    mkdirSync(dirname(sarifOut), { recursive: true });
    writeFileSync(sarifOut, json(buildSarifReport(result)));
  }
  if (typeof args.flags.report === 'string' && args.flags.report.trim()) {
    const repOut = resolve(args.flags.report.trim());
    mkdirSync(dirname(repOut), { recursive: true });
    const body = repOut.toLowerCase().endsWith('.md') || repOut.toLowerCase().endsWith('.markdown')
      ? renderMarkdownReport(result)
      : renderHtmlReport(result);
    writeFileSync(repOut, body);
  }

  let primaryOut: string;
  if (formatRaw === 'json') {
    primaryOut = json(result);
  } else if (formatRaw === 'sarif') {
    primaryOut = json(buildSarifReport(result));
  } else if (formatRaw === 'markdown' || formatRaw === 'md') {
    primaryOut = renderMarkdownReport(result);
  } else if (formatRaw === 'html') {
    primaryOut = renderHtmlReport(result);
  } else {
    const s = result.security_score;
    const lines = [
      `ArchRay check · ${result.project}`,
      `  verdict: ${result.gate.passed ? 'PASS' : 'BLOCKED'} (exit ${result.gate.exit_code}, fail-on ${result.gate.fail_on})`,
      `  score:   ${s.total}/100 (${s.grade}) · Secrets ${s.dimensions.secrets_and_auth.score}/40 · MCP/Supply ${s.dimensions.mcp_and_agent_supply_chain.score}/35 · Blast/Deps ${s.dimensions.dependency_and_blast_radius.score}/25`,
      `  counts:  P0 ${result.counts.p0} · P1 ${result.counts.p1} · P2 ${result.counts.p2} (${result.files_scanned} files, ${result.duration_ms}ms)`,
      `  license: ${result.license.mode} (${result.license.tier})`,
      ...(result.baseline ? [`  baseline: ${result.baseline.enabled ? `active (${result.baseline.path}) · exempted ${result.baseline.exempted_count}` : `saved (${result.baseline.path}, ${result.baseline.saved_entries ?? 0} entries)`}`] : []),
    ];
    for (const f of result.ai_findings.slice(0, 12)) {
      lines.push(`  [${f.severity}] ${f.rule_id} ${f.file}:${f.line} — ${f.message}`);
    }
    for (const d of result.dependency_findings.slice(0, 6)) {
      lines.push(`  [${d.urgency}] ${d.component.ecosystem}:${d.component.name}@${d.component.version} ${d.vuln_id}${d.minimal_safe_version ? ` -> ${d.minimal_safe_version}` : ''}`);
    }
    if (!result.gate.passed) {
      lines.push(`  gate-reasons: ${result.gate.reasons.join(' | ')}`);
    }
    primaryOut = lines.join('\n') + '\n';
  }

  if (typeof args.flags.output === 'string' && args.flags.output.trim()) {
    const outPath = resolve(args.flags.output.trim());
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, primaryOut);
  } else {
    process.stdout.write(primaryOut);
  }
  process.exitCode = result.gate.exit_code;
}

async function cmdWatch(args: Args): Promise<void> {
  const dir = resolve(args.positional[0] ?? '.');
  const privacyRaw = flag(args, 'privacy', 'standard');
  if (privacyRaw !== 'standard' && privacyRaw !== 'strict') throw new Error('--privacy must be standard or strict.');
  const webhookRaw = typeof args.flags.webhook === 'string' ? args.flags.webhook : '';
  const webhooks: WatchWebhook[] = [];
  if (webhookRaw) {
    for (const part of webhookRaw.split(',')) {
      const [type, ...rest] = part.split('=');
      const url = rest.join('=');
      if (!type || !url || !['slack', 'feishu', 'dingtalk', 'generic'].includes(type)) {
        throw new Error('--webhook must be slack=https://..., feishu=https://..., dingtalk=... or generic=...');
      }
      webhooks.push({ type: type as WatchWebhook['type'], url });
    }
  }
  const emailsRaw = flag(args, 'email', '');
  const result = await watchProject(dir, {
    ...(typeof args.flags.hub === 'string' ? { hubUrl: args.flags.hub } : {}),
    ...(typeof args.flags['api-key'] === 'string' ? { apiKey: args.flags['api-key'] } : {}),
    ...(typeof args.flags.name === 'string' ? { name: args.flags.name } : {}),
    ...(typeof args.flags['project-id'] === 'string' ? { projectId: args.flags['project-id'] } : {}),
    privacyMode: privacyRaw,
    ...(emailsRaw ? { emails: emailsRaw.split(',').map((x) => x.trim()).filter(Boolean) } : {}),
    ...(webhooks.length ? { webhooks } : {}),
    p0Instant: true,
    p1Weekly: true,
    monthlyCleanReport: has(args, 'monthly'),
    dryRun: has(args, 'dry-run'),
  });
  if (has(args, 'json')) {
    process.stdout.write(json(result));
    return;
  }
  if (result.dryRun) {
    console.log(`ArchRay watch · ${dir} (dry-run, no network)`);
    console.log(`  components: ${result.components} · middleware: ${result.middleware} · graph: ${result.graphSource}`);
    console.log(JSON.stringify(result.payload, null, 2));
    return;
  }
  console.log(`ArchRay watch · ${dir}`);
  console.log(`  project: ${result.projectId ?? result.payload.name} · components: ${result.components} · middleware: ${result.middleware}`);
  console.log(`  hub: ${result.hubUrl} · status: ${result.status}`);
  if (result.warnings.length) console.error(`  warnings: ${result.warnings.length}`);
}

function cmdMigrate(args: Args): void {
  const path = args.positional[0];
  if (!path) {
    throw new Error('migrate needs a v1 graph file.\nExample: archray migrate old.graph.json --output .archray/graph.v2.json');
  }
  const graph = assertValid(migrateV1(readJson(path)));
  writeOutput(flag(args, 'output', '.archray/graph.v2.json'), json(graph), args, path);
}

function cmdBuild(args: Args): void {
  const input = flag(args, 'input', args.positional[0] ?? '.archray/graph.json');
  const output = flag(args, 'output', '.archray/index.html');
  guard(output, input, args);

  const graph = assertValid(readJson(input)) as ArchGraph;
  const viewPath = has(args, 'view') ? flag(args, 'view', '') : undefined;
  const view = viewPath ? (assertValid(readJson(viewPath), true) as ViewState) : undefined;
  if (viewPath && identity(output) === identity(viewPath)) {
    throw new Error(`Refusing to write output over the view input: ${output}.\nChoose a different --output.`);
  }

  const layerArg = has(args, 'layers') ? flag(args, 'layers', '') : undefined;
  let layers: string[] = [];
  if (layerArg !== undefined) {
    const parsed = parseGraphLayers(graph, layerArg);
    if (parsed.unknown.length) {
      throw new Error(
        `Unknown layer: ${parsed.unknown.join(', ')}.\n` +
        `This graph has: ${graphLayers(graph).join(', ')}.\n` +
        `Omit --layers to show all layers; aliases such as 前端, 数据 also work.`,
      );
    }
    layers = parsed.layers;
    if (!layers.length) console.error('Layer filter is empty; showing all layers.');
  }
  const styleKey = has(args, 'style') ? flag(args, 'style', '').toLowerCase() : undefined;
  const STYLES: Record<string, string> = {
    tech: 'midnight', dark: 'midnight', midnight: 'midnight', blueprint: 'blueprint', glass: 'glass', paper: 'paper', light: 'paper',
  };
  const theme = styleKey === undefined ? undefined : STYLES[styleKey];
  if (styleKey !== undefined && !theme) {
    throw new Error(`Unknown style: ${styleKey}.\nUse tech, blueprint, glass or paper.`);
  }
  const langArg = has(args, 'lang') ? flag(args, 'lang', '') : undefined;
  let locale: string | undefined;
  if (langArg !== undefined) {
    if (!graph.meta.locales.includes(langArg)) {
      throw new Error(`Language ${langArg} is not in this graph (${graph.meta.locales.join(', ')}).`);
    }
    locale = langArg;
  }

  const motionArg = has(args, 'motion') ? flag(args, 'motion', '').toLowerCase() : undefined;
  const MOTIONS = ['full', 'calm', 'off'] as const;
  if (motionArg !== undefined && !(MOTIONS as readonly string[]).includes(motionArg)) {
    throw new Error(`Unknown motion: ${motionArg}.\nUse full, calm or off.`);
  }
  const motion = motionArg as ViewState['motion'] | undefined;

  const merged: ViewState | undefined = view || layerArg !== undefined || theme !== undefined || locale !== undefined || motion !== undefined
    ? {
        ...(view ?? { viewVersion: '1' as const }),
        ...(layerArg !== undefined ? { layers } : {}),
        ...(theme ? { theme: theme as ViewState['theme'] } : {}),
        ...(locale ? { locale } : {}),
        ...(motion ? { motion } : {}),
      }
    : undefined;
  if (merged) assertValid(merged, true);

  const viewerPath = resolve(root, 'viewer/dist/viewer.html');
  if (!existsSync(viewerPath)) {
    throw new Error(`Viewer build not found: ${viewerPath}.\nRun "npm run build" in the ArchRay checkout first.`);
  }
  let html = readFileSync(viewerPath, 'utf8');
  const embed = (value: unknown) => JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
    .replace(/[\u007f-\uffff]/g, (ch) => '\\u' + ch.charCodeAt(0).toString(16).padStart(4, '0'));
  const name = graph.meta.name;
  const title = typeof name === 'string' ? name : Object.values(name)[0] ?? 'ArchRay';
  const escapedTitle = String(title).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // Replacement callbacks keep $&, $` and $' in user text literal instead of treating them as patterns.
  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapedTitle} — ArchRay</title>`);
  html = html.replace('</head>', () => `<script>window.__ARCHRAY_DATA__=${embed(graph)};${merged ? `window.__ARCHRAY_VIEW__=${embed(merged)};` : ''}</script></head>`);
  writeOutput(output, html, args, input);

  if (!has(args, 'no-open')) openInBrowser(resolve(output));
}

function openInBrowser(path: string): void {
  const opener = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'explorer' : 'xdg-open';
  const child = spawn(opener, [path], { stdio: 'ignore', detached: true });
  child.on('error', (e) => console.error(`Open manually: ${path} (${e.message})`));
  child.unref();
}

async function main(argv: string[]): Promise<void> {
  const args = parseArgs(argv);
  switch (args.command) {
    case undefined:
    case 'version':
      cmdVersion();
      break;
    case 'doctor':
      cmdDoctor();
      break;
    case 'help':
    case '--help':
    case '-h':
      process.stdout.write(HELP);
      break;
    case 'validate':
      cmdValidate(args);
      break;
    case 'schema':
      cmdSchema(args);
      break;
    case 'init':
      cmdInit(args);
      break;
    case 'install':
      cmdInstall(args);
      break;
    case 'update':
      await cmdUpdate(args);
      break;
    case 'uninstall':
      cmdUninstall(args);
      break;
    case 'scan':
      await cmdScan(args);
      break;
    case 'audit':
      await cmdAudit(args);
      break;
    case 'check':
      await cmdCheck(args);
      break;
    case 'vet':
      await cmdCheck(args, { onlyAi: true, offline: true });
      break;
    case 'watch':
      await cmdWatch(args);
      break;
    case 'mcp':
      startStdioServer();
      break;
    case 'migrate':
      cmdMigrate(args);
      break;
    case 'build':
      cmdBuild(args);
      break;
    default:
      throw new Error(`Unknown command: ${args.command}.\nRun "archray help" to see available commands.`);
  }
}

process.stdout.on('error', (e: NodeJS.ErrnoException) => {
  if (e.code === 'EPIPE') process.exit(0);
});

main(process.argv.slice(2)).catch((e: any) => {
  console.error(e.message);
  process.exitCode = 1;
});
