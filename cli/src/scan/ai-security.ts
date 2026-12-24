/**
 * Local filesystem walker for deterministic AI & Vibe-Coding security scanning.
 *
 * Security engineering invariants:
 * - Repo-Root Jail: resolves projectPath via realpathSync and strictly rejects any
 *   symlink whose realpath escapes outside rootReal. Never reads ~/.claude, ~/.ssh, etc.
 * - Redaction-First: delegates immediately to evaluateAiSecurity() which masks secrets in memory.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, lstatSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import {
  evaluateAiSecurity,
  type AiSecurityEvaluation,
  type AiSecurityFileInput,
  type McpThreatIntel,
} from '../../../core/src/ai-security';

const SKIP_DIRS = new Set([
  '.git',
  'node_modules',
  'dist',
  'build',
  '.next',
  '.nuxt',
  '.venv',
  'venv',
  '__pycache__',
  'target',
  'vendor',
  '.turbo',
  '.cache',
  'coverage',
  '.archray',
]);

const SKIP_EXT_RE = /\.(?:png|jpe?g|gif|webp|ico|bmp|svg|woff2?|ttf|eot|otf|pdf|zip|tar|gz|tgz|7z|rar|mp4|webm|mov|mp3|wav|ogg|wasm|node|so|dylib|dll|exe|bin|lock)$/i;

export interface ScanAiSecurityOptions {
  maxFiles?: number;
  maxFileBytes?: number;
  intel?: McpThreatIntel;
  depCounts?: { p0: number; p1: number; p2: number };
  includeTests?: boolean;
}

export interface AiSecurityScanResult extends AiSecurityEvaluation {
  project_path: string;
  repo_digest: string;
  files_scanned: number;
  jail_skipped_symlinks: number;
  skipped_large_or_binary: number;
  duration_ms: number;
  warnings: string[];
}

function isInsideRoot(rootReal: string, candidateReal: string): boolean {
  return candidateReal === rootReal || candidateReal.startsWith(rootReal + sep);
}

function gitTrackedFiles(rootReal: string): Set<string> {
  if (!existsSync(join(rootReal, '.git'))) return new Set();
  try {
    const out = execFileSync('git', ['ls-files', '-z'], {
      cwd: rootReal,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 3000,
    });
    return new Set(out.split('\0').filter(Boolean));
  } catch {
    return new Set();
  }
}

export function scanAiSecurity(
  projectPath: string,
  opts: ScanAiSecurityOptions = {},
): AiSecurityScanResult {
  const started = Date.now();
  const rootResolved = resolve(projectPath);
  const rootReal = realpathSync(rootResolved);
  const maxFiles = Math.max(1, opts.maxFiles ?? 4000);
  const maxFileBytes = Math.max(1024, opts.maxFileBytes ?? 512 * 1024);
  const tracked = gitTrackedFiles(rootReal);

  const files: AiSecurityFileInput[] = [];
  const warnings: string[] = [];
  let jailSkippedSymlinks = 0;
  let skippedLargeOrBinary = 0;

  function walk(dirReal: string): void {
    if (files.length >= maxFiles) return;
    let entries;
    try {
      entries = readdirSync(dirReal, { withFileTypes: true });
    } catch {
      return;
    }
    entries.sort((a, b) => a.name.localeCompare(b.name));

    for (const entry of entries) {
      if (files.length >= maxFiles) break;
      const fullPath = join(dirReal, entry.name);
      let lst;
      try {
        lst = lstatSync(fullPath);
      } catch {
        continue;
      }

      let targetReal = fullPath;
      if (lst.isSymbolicLink()) {
        try {
          targetReal = realpathSync(fullPath);
        } catch {
          jailSkippedSymlinks += 1;
          continue;
        }
        if (!isInsideRoot(rootReal, targetReal)) {
          jailSkippedSymlinks += 1;
          warnings.push(`Repo-Root Jail skipped external symlink: ${relative(rootReal, fullPath).replaceAll(sep, '/')}`);
          continue;
        }
        try {
          lst = lstatSync(targetReal);
        } catch {
          continue;
        }
      }

      if (lst.isDirectory()) {
        if (SKIP_DIRS.has(entry.name)) continue;
        walk(targetReal);
        continue;
      }
      if (!lst.isFile()) continue;

      const rel = relative(rootReal, fullPath).replaceAll(sep, '/');
      if (SKIP_EXT_RE.test(entry.name) && entry.name !== 'package-lock.json') continue;
      if (lst.size > maxFileBytes) {
        skippedLargeOrBinary += 1;
        continue;
      }

      let buf: Buffer;
      try {
        buf = readFileSync(targetReal);
      } catch {
        continue;
      }
      if (buf.includes(0)) {
        skippedLargeOrBinary += 1;
        continue;
      }
      files.push({
        path: rel,
        content: buf.toString('utf8'),
        trackedInGit: tracked.has(rel),
      });
    }
  }

  walk(rootReal);

  const evaluation = evaluateAiSecurity(files, {
    ...(opts.intel ? { intel: opts.intel } : {}),
    ...(opts.depCounts ? { depCounts: opts.depCounts } : {}),
    ...(opts.includeTests !== undefined ? { includeTests: opts.includeTests } : {}),
  });

  if (files.length >= maxFiles) {
    warnings.push(`File scan capped at ${maxFiles} files.`);
  }

  const repoDigestHash = createHash('sha256');
  for (const f of files) {
    repoDigestHash.update(`${f.path}:${Buffer.byteLength(f.content, 'utf8')}\n`);
  }

  return {
    ...evaluation,
    project_path: rootReal,
    repo_digest: repoDigestHash.digest('hex'),
    files_scanned: files.length,
    jail_skipped_symlinks: jailSkippedSymlinks,
    skipped_large_or_binary: skippedLargeOrBinary,
    duration_ms: Date.now() - started,
    warnings,
  };
}
