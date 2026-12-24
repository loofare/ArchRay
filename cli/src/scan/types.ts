import type { ScannedComponent, MiddlewareFinding, SecurityFinding, Urgency } from '../../../core/src/advisory';
import type { ArchGraph } from '../../../core/src/schema';

/** A package declared by a manifest (package.json / pyproject / requirements). */
export interface WorkspaceInfo {
  /** Repo-relative directory, `.` for the root. */
  path: string;
  name: string;
  private: boolean;
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
}

export interface ModuleMapping {
  moduleId: string;
  packageNames: string[];
  directPackageNames: string[];
  sourceFiles: string[];
}

export interface ScanResult {
  projectPath: string;
  scannedAt: string;
  lockfiles: string[];
  manifests: string[];
  workspaces: WorkspaceInfo[];
  components: ScannedComponent[];
  middleware: MiddlewareFinding[];
  modules: ModuleMapping[];
  warnings: string[];
}

export interface OsvRangeEvent {
  introduced?: string;
  fixed?: string;
  last_affected?: string;
  limit?: string;
}

export interface OsvAffected {
  package?: { ecosystem?: string; name?: string };
  ranges?: { type?: string; events?: OsvRangeEvent[] }[];
  versions?: string[];
  database_specific?: { severity?: string; [key: string]: unknown };
  ecosystem_specific?: Record<string, unknown>;
}

export interface OsvVuln {
  id: string;
  summary?: string;
  details?: string;
  aliases?: string[];
  modified?: string;
  published?: string;
  severity?: { type?: string; score?: string }[];
  affected?: OsvAffected[];
  database_specific?: { severity?: string; cwe_ids?: string[]; github_reviewed?: boolean; [key: string]: unknown };
  references?: { type?: string; url?: string }[];
}

export interface OsvQueryBatchResult {
  vulns?: { id: string; modified?: string }[];
}

export interface AuditBaseline {
  packages_scanned: number;
  osv_entries: number;
  unique_advisories: number;
  cache: 'fresh' | 'stale' | 'offline' | 'missing';
  network: boolean;
}

export interface AuditCounts {
  P0_URGENT: number;
  P1_IMPORTANT: number;
  P2_LOW: number;
  total: number;
}

export interface AuditReport {
  security_baseline: AuditBaseline;
  counts: AuditCounts;
  findings: SecurityFinding[];
  middleware_hygiene: MiddlewareFinding[];
  privacy_mode: 'standard' | 'strict';
  checked_at: string;
  graph_source: 'existing' | 'skeleton';
  warnings: string[];
}

export interface ScanOptions {
  includeDev?: boolean;
  maxFiles?: number;
}

export interface AuditOptions extends ScanOptions {
  offline?: boolean;
  includeDev?: boolean;
  privacy?: 'standard' | 'strict';
  advisories?: string;
  extraCards?: import('../../../core/src/advisory').AdvisoryCard[];
  hubUrl?: string;
  apiKey?: string;
  cacheDir?: string;
  graphPath?: string;
}

export interface LoadedGraph {
  graph: ArchGraph;
  source: 'existing' | 'skeleton';
  path?: string;
}

export type { ScannedComponent, MiddlewareFinding, SecurityFinding, Urgency };
