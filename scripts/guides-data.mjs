/**
 * Bilingual editorial guide, comparison, and changelog definitions for ArchRay.
 * Imported by scripts/gen-guides.mjs to emit all 22 HTML pages, Atom feeds,
 * sitemap.xml, and llms*.txt.
 */
import { BRAND_ICON_COUNT, FIRST_PUBLISHED, TECH_HINT_COUNT, TODAY, VERSION } from './seo-schema.mjs';

export const LASTMOD = TODAY;
export const RELEASE_TODAY = '2026-12-24';
export const DEMO_LASTMOD = '2026-11-30';
export const INSTALL_CMD_BASE = 'curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . ';

export const PAIRS = [
  { key: 'guides-hub', en: '/guides/', zh: '/zh/guides/', priority: '0.85', lastmod: RELEASE_TODAY },
  { key: 'compare-snyk-dependabot', en: '/compare/snyk-dependabot-semgrep/', zh: '/zh/compare/snyk-dependabot-semgrep/', priority: '0.92', lastmod: RELEASE_TODAY },
  { key: 'compare', en: '/compare/mermaid-structurizr-eraser/', zh: '/zh/compare/mermaid-structurizr-eraser/', priority: '0.90', lastmod: RELEASE_TODAY },
  { key: 'compare-plantuml-d2', en: '/compare/plantuml-d2-icepanel/', zh: '/zh/compare/plantuml-d2-icepanel/', priority: '0.85', lastmod: RELEASE_TODAY },
  { key: 'claude-cursor-mcp-security', en: '/guides/claude-code-cursor-mcp-security/', zh: '/zh/guides/claude-code-cursor-mcp-security/', priority: '0.92', lastmod: RELEASE_TODAY },
  { key: 'supabase-rls-audit', en: '/guides/supabase-rls-security-audit/', zh: '/zh/guides/supabase-rls-security-audit/', priority: '0.92', lastmod: RELEASE_TODAY },
  { key: 'codebase-diagram', en: '/guides/generate-architecture-diagram-from-codebase/', zh: '/zh/guides/generate-architecture-diagram-from-codebase/', priority: '0.90', lastmod: LASTMOD },
  { key: 'onboarding-health', en: '/guides/codebase-onboarding-health-migration/', zh: '/zh/guides/codebase-onboarding-health-migration/', priority: '0.85', lastmod: LASTMOD },
  { key: 'claude', en: '/guides/claude-code-architecture-diagram/', zh: '/zh/guides/claude-code-architecture-diagram/', priority: '0.85', lastmod: LASTMOD },
  { key: 'cursor', en: '/guides/cursor-codebase-visualization/', zh: '/zh/guides/cursor-codebase-visualization/', priority: '0.85', lastmod: LASTMOD },
  { key: 'multi-host', en: '/guides/codex-pi-antigravity/', zh: '/zh/guides/codex-pi-antigravity/', priority: '0.80', lastmod: LASTMOD },
  { key: 'audit', en: '/guides/offline-codebase-architecture-audit/', zh: '/zh/guides/offline-codebase-architecture-audit/', priority: '0.85', lastmod: LASTMOD },
  { key: 'reference', en: '/guides/architecture-layers-reference/', zh: '/zh/guides/architecture-layers-reference/', priority: '0.85', lastmod: LASTMOD },
  { key: 'changelog', en: '/changelog/', zh: '/zh/changelog/', priority: '0.80', lastmod: RELEASE_TODAY },
  { key: 'security-upgrade', en: '/guides/architecture-aware-security-upgrade/', zh: '/zh/guides/architecture-aware-security-upgrade/', priority: '0.9', lastmod: LASTMOD },
  { key: 'mcp-setup', en: '/guides/local-remote-mcp-setup/', zh: '/zh/guides/local-remote-mcp-setup/', priority: '0.9', lastmod: LASTMOD },
  { key: 'ci-sbom-guard', en: '/guides/ci-sbom-continuous-guard/', zh: '/zh/guides/ci-sbom-continuous-guard/', priority: '0.85', lastmod: LASTMOD },
  { key: 'ai-upgrade-guardrails', en: '/guides/ai-dependency-upgrade-guardrails/', zh: '/zh/guides/ai-dependency-upgrade-guardrails/', priority: '0.85', lastmod: LASTMOD }
];

export const PAIR_BY_KEY = Object.fromEntries(PAIRS.map((p) => [p.key, p]));

const FIG_3D_EN = {
  src: '/images/demo-3d-en.webp',
  width: 1400,
  height: 840,
  alt: 'ArchRay 3D Spatial Atrium interactive architecture map of FreshMart Commerce (5 layers, 16 modules, 19 directed edges)',
  caption: 'ArchRay 3D Spatial Atrium rendering FreshMart Commerce (5 canonical layers, 16 modules, 19 directed edges) in an offline single-file HTML viewer.'
};
const FIG_3D_ZH = {
  src: '/images/demo-3d-zh.webp',
  width: 1400,
  height: 840,
  alt: 'ArchRay 3D 空间全景架构图实景截图：鲜集电商（5 层、16 个模块、19 条有向边）',
  caption: 'ArchRay 3D 空间全景实机视图：鲜集电商（5 个架构层、16 个模块、19 条边）在离线单文件 HTML 中的实际渲染效果。'
};
const FIG_2D_EN = {
  src: '/images/demo-2d-en.webp',
  width: 1400,
  height: 840,
  alt: 'ArchRay 2D Bento Map view with curved Bezier conduits, layer containment, and minimap',
  caption: 'ArchRay 2D Bento Map view: deterministic ELK containment layers, smooth Bezier routing, and interactive minimap.'
};
const FIG_2D_ZH = {
  src: '/images/demo-2d-zh.webp',
  width: 1400,
  height: 840,
  alt: 'ArchRay 2D Bento 圆弧版图：分层嵌套容器、平滑贝塞尔连线与实时缩略图导航',
  caption: 'ArchRay 2D Bento 版图：ELK 确定性容器嵌套、平滑贝塞尔连线与右下角实时缩略图。'
};
const FIG_HEALTH_EN = {
  src: '/images/demo-health-en.webp',
  width: 1400,
  height: 840,
  alt: 'ArchRay Health Hotspots lens highlighting the 6,200 LOC order.service.ts critical hotspot and measured vs estimate provenance',
  caption: 'Health Hotspots lens: surfaces the 6,200 LOC order.service.ts bottleneck with explicit measured vs ≈ estimated labels.'
};
const FIG_HEALTH_ZH = {
  src: '/images/demo-health-zh.webp',
  width: 1400,
  height: 840,
  alt: 'ArchRay 健康度热点透镜：高亮 order.service.ts 6,200 行严重热点并区分实测与静态估算值',
  caption: '健康度热点视图：可拖拽总览面板直达 6,200 行 order.service.ts 严重热点，并清晰区隔实测与 ≈ 静态估算值。'
};
const FIG_REPLACE_EN = {
  src: '/images/demo-replace-en.webp',
  width: 1400,
  height: 840,
  alt: 'ArchRay Replaceability lens previewing Passport to Clerk migration diff and AI migration prompt',
  caption: 'Replaceability lens: compares Passport to Clerk and Keycloak options with downstream diff preview and copyable AI migration prompts.'
};
const FIG_REPLACE_ZH = {
  src: '/images/demo-replace-zh.webp',
  width: 1400,
  height: 840,
  alt: 'ArchRay 可替代性平替透镜：预览 Passport 迁移至 Clerk 的拓扑差异与 AI 迁移提示词',
  caption: '可替代性评估视图：对比 Passport → Clerk 与 Keycloak 的工作量及风险，并支持一键复制 AI 迁移 Prompt。'
};
const FIG_PIPELINE_EN = {
  src: '/images/pipeline-en-light.svg',
  width: 1120,
  height: 242,
  alt: 'ArchRay 4-stage pipeline: Real Source Repo -> AI Coding Agent (/archray) -> Deterministic ELK -> Offline Single HTML',
  caption: 'ArchRay decouples source reading (inside your AI coding agent) from deterministic ELK geometric layout and single-file HTML compilation.'
};
const FIG_PIPELINE_ZH = {
  src: '/images/pipeline-zh-light.svg',
  width: 1120,
  height: 242,
  alt: 'ArchRay 四阶段工作流：真实仓库源码 -> AI 编程助手 (/archray) -> 确定性 ELK 布局 -> 离线单文件 HTML',
  caption: 'ArchRay 四阶段架构：AI 负责真实源码取证并写入 .archray/graph.json，ELK 与查看器引擎离线计算确定性 3D/2D 视图。'
};
const FIG_LAYERS_EN = {
  src: '/images/layers-en-light.svg',
  width: 1120,
  height: 388,
  alt: 'ArchRay L0-L9 Spatial 4-Quadrant Zoning & CLI Layer Slicing (--layers)',
  caption: 'L0–L9 four-quadrant 3D spatial zoning: client/edge ingress, central service spine, async/AI left wing (-X), external SaaS orbit (+X), and storage/infra plinth.'
};
const FIG_LAYERS_ZH = {
  src: '/images/layers-zh-light.svg',
  width: 1120,
  height: 388,
  alt: 'ArchRay L0-L9 空间四象限拓扑分层规范与 --layers 参数切片示意',
  caption: 'L0–L9 空间四象限拓扑分层：顶部客户端与边缘接入、中央服务主轴、左侧异步/AI 翼 (-X)、右侧外部 SaaS 轨 (+X) 与底层存储基座。'
};

export const PAGES = [
  /* 1. GUIDES HUB — EN */
  {
    pairKey: 'guides-hub',
    lang: 'en',
    kind: 'hub',
    section: 'Guides Hub',
    keywords: 'ArchRay guides, codebase architecture diagram, Claude Code, Cursor, Codex, Mermaid comparison, Graph v2',
    datePublished: FIRST_PUBLISHED,
    dateModified: RELEASE_TODAY,
    title: 'ArchRay Guides — Architecture Maps, Comparisons & Specs',
    description: 'Step-by-step ArchRay playbooks for Claude Code, Cursor, MCP & Supabase RLS security gates, Snyk/Mermaid comparisons, monorepo benchmarks, and Graph v2 specs.',
    h1: 'ArchRay Guides & Technical Reference',
    lead: 'Practical playbooks for turning real repository source code into deterministic, offline 3D and 2D architecture maps across five AI coding agents.',
    tldr: `Every guide here documents real commands, host file paths, and measured benchmarks from ArchRay v${VERSION}. Use these playbooks to generate architecture diagrams from source code, onboard onto legacy repos, compare ArchRay against Mermaid, Structurizr, PlantUML, and D2, or inspect the Graph v2 schema.`,
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Guides' }],
    sections: [
      {
        heading: 'Core Workflows & Onboarding',
        rows: [
          {
            title: 'Generate an Architecture Diagram From a Codebase (Source to 3D/2D)',
            href: '/guides/generate-architecture-diagram-from-codebase/',
            desc: 'End-to-end codebase-to-architecture workflow with real file:line citations, C4 hierarchical grouping, and verified repo metrics.'
          },
          {
            title: 'Codebase Onboarding, Health Hotspots & Migration Planning',
            href: '/guides/codebase-onboarding-health-migration/',
            desc: 'Audit unfamiliar repositories with 3 inspection lenses, measured vs ≈ estimates, and Passport-to-Clerk replaceability diffs.'
          },
          {
            title: 'Offline Codebase Architecture Audit & Monorepo Benchmarks',
            href: '/guides/offline-codebase-architecture-audit/',
            desc: 'How ArchRay handles 7,712-file monorepos (calcom/cal.com in 196ms), zero-upload security, and Windows UTF-8 safety.'
          }
        ]
      },
      {
        heading: 'Security & Architecture Tool Comparisons',
        rows: [
          {
            title: 'ArchRay vs Snyk, Dependabot & Semgrep: AI Code & PR Security Gate',
            href: '/compare/snyk-dependabot-semgrep/',
            desc: 'Neutral scenario matrix comparing reachable CVE noise filtering (66% cut), Supabase RLS checks, MCP/Skill poisoning defense, and pricing.',
            date: RELEASE_TODAY
          },
          {
            title: 'ArchRay vs Mermaid, Structurizr, Eraser & Draw.io',
            href: '/compare/mermaid-structurizr-eraser/',
            desc: 'Direct feature matrix comparing source truth, ELK layout determinism, 3D/2D views, file:line evidence, and offline security.',
            date: RELEASE_TODAY
          },
          {
            title: 'ArchRay vs PlantUML, D2 & IcePanel',
            href: '/compare/plantuml-d2-icepanel/',
            desc: 'Compare text-first diagram DSLs (PlantUML, D2) and hosted C4 workspaces (IcePanel) against source-backed offline ArchRay maps.',
            date: RELEASE_TODAY
          }
        ]
      },
      {
        heading: 'AI Coding Agent Playbooks',
        rows: [
          {
            title: 'Claude Code Architecture Diagram Guide (/archray)',
            href: '/guides/claude-code-architecture-diagram/',
            desc: 'Install ArchRay into .claude/skills and .claude/commands, slice layers without re-scanning, and verify source citations.'
          },
          {
            title: 'Cursor Codebase Visualization Guide (/archray)',
            href: '/guides/cursor-codebase-visualization/',
            desc: 'Wire .cursor/rules/archray.mdc and slash commands to explore large repositories visually in 3D and 2D Bento views.'
          },
          {
            title: 'Codex, Pi & Antigravity Integration Guide',
            href: '/guides/codex-pi-antigravity/',
            desc: 'Use $archray in Codex, /skill:archray in Pi, or unified --agent all multi-host setup across teams.'
          }
        ]
      },
      {
        heading: 'Specifications, Schemas & Releases',
        rows: [
          {
            title: 'Canonical Layers (L0–L9), 19 Node Kinds & Graph v2 Reference',
            href: '/guides/architecture-layers-reference/',
            desc: `Complete lookup for all 10 layers, 19 node kinds, 14 edge protocols, ${BRAND_ICON_COUNT} logos, ${TECH_HINT_COUNT} hints, and CLI subcommands.`
          },
          {
            title: `ArchRay Changelog (v${VERSION}) & Host Compatibility`,
            href: '/changelog/',
            desc: 'Release history from v0.4.0 to v0.8.0 (PR security gate, 18 AI/MCP/RLS rules, SARIF 2.1.0, Windows UTF-8 protection, and host matrix).',
            date: RELEASE_TODAY
          }
        ]
      },
      {
        heading: 'Security, MCP & Continuous Guard',
        rows: [
          { title: 'Claude Code, Cursor & MCP Server Security Audit (19-Repo Benchmark)', href: '/guides/claude-code-cursor-mcp-security/', desc: 'Empirical audit of 19 OSS AI & MCP repos: block SKILL.md steganography, unpinned MCP servers, and leaked keys in GitHub PRs.', category: 'Security', date: RELEASE_TODAY },
          { title: 'Supabase RLS & service_role CI Security Check Guide', href: '/guides/supabase-rls-security-audit/', desc: 'Replay SQL migrations locally or in GitHub Actions to catch public tables with disabled RLS and client-exposed service_role keys.', category: 'Security', date: RELEASE_TODAY },
          { title: 'Architecture-Aware Security Upgrade Audit', href: '/guides/architecture-aware-security-upgrade/', desc: 'Turn OSV noise into a small verified queue with impactOf blast radius and branch-level minimum safe versions.', category: 'Security', date: '2026-12-09' },
          { title: 'Local & Remote MCP Setup', href: '/guides/local-remote-mcp-setup/', desc: 'Connect Claude Code, Cursor and Codex through Local Stdio MCP or the shared Remote HTTP hub.', category: 'MCP', date: '2026-12-09' },
          { title: '5-Line CI SBOM Continuous Guard', href: '/guides/ci-sbom-continuous-guard/', desc: 'Ship a five-line GitHub Action that scans, sanitizes and refreshes a guarded project without source upload.', category: 'CI', date: '2026-12-09' },
          { title: 'AI Dependency Upgrade Guardrails', href: '/guides/ai-dependency-upgrade-guardrails/', desc: 'Give coding agents an exact branch, safe version, blast radius and stop conditions instead of a vague upgrade prompt.', category: 'AI', date: '2026-12-09' }
        ]
      }
    ],
    extraLinks: [
      { label: 'Graph v2 JSON Schema', href: '/schema/v2/graph.json' },
      { label: 'View v1 JSON Schema', href: '/schema/v2/view.json' },
      { label: 'Live 3D FreshMart Sandbox', href: '/demo' }
    ]
  },

  /* 1. GUIDES HUB — ZH */
  {
    pairKey: 'guides-hub',
    lang: 'zh-CN',
    kind: 'hub',
    section: '中文指南合集',
    keywords: 'ArchRay 指南, 源码生成架构图, 代码库可视化, Claude Code, Cursor, Codex, Mermaid 对比',
    datePublished: FIRST_PUBLISHED,
    dateModified: RELEASE_TODAY,
    title: 'ArchRay 指南与对比 — 源码架构图、AI 宿主教程与参考',
    description: `ArchRay v${VERSION} 完整中文指南：Claude Code/Cursor/MCP 安全门禁、Supabase RLS 检测、Snyk/Mermaid 对比、源码架构图与十层规范。`,
    h1: 'ArchRay 中文指南与技术参考',
    lead: '将真实仓库源码转化为可分层、可交互、100% 离线分享的 3D 与 2D 空间架构图——涵盖核心工作流、五大 AI 编程助手集成、工具对比与版本规范。',
    tldr: `本专栏汇总 ArchRay v${VERSION} 已验证的真实安装命令、宿主配置文件路径、L0–L9 分层规范与大型 Monorepo 实测数据。你可以按需查阅源码出图指南、老项目接手与平替评估、Mermaid / Structurizr / PlantUML / D2 选型对比或完整更新日志。`,
    crumbs: [{ label: '首页', href: '/zh/' }, { label: '指南' }],
    sections: [
      {
        heading: '核心工作流与工程实践',
        rows: [
          {
            title: '如何从真实仓库源码自动生成 3D/2D 架构图',
            href: '/zh/guides/generate-architecture-diagram-from-codebase/',
            desc: '完整演示从代码库扫描、file:line 证据绑定、C4 分层聚合到离线单文件 HTML 构建的端到端流程。'
          },
          {
            title: '接手陌生/遗留代码库：三透镜透视、健康度热点与平替规划',
            href: '/zh/guides/codebase-onboarding-health-migration/',
            desc: '结合 FreshMart 6,200 行订单锁热点与 Passport → Clerk 迁移示例，讲解如何快速摸底遗留系统。'
          },
          {
            title: '大型 Monorepo 离线架构审计与编码安全实践',
            href: '/zh/guides/offline-codebase-architecture-audit/',
            desc: '实测 calcom/cal.com（7,712 文件 / 196ms ELK 布局）、实测值与 ≈ 估算边界，以及 v0.6.0 Windows 中文无乱码保障。'
          }
        ]
      },
      {
        heading: '安全门禁与架构工具横向对比',
        rows: [
          {
            title: 'ArchRay 对比 Snyk、Dependabot 与 Semgrep：AI 代码 PR 安全门禁选型',
            href: '/zh/compare/snyk-dependabot-semgrep/',
            desc: '从 66% 依赖假警报过滤、Supabase RLS 裸奔检测、MCP/Skill 投毒拦截到不按人头收费的客观分流对照。',
            date: RELEASE_TODAY
          },
          {
            title: 'ArchRay 对比 Mermaid、Structurizr、Eraser 与 Excalidraw',
            href: '/zh/compare/mermaid-structurizr-eraser/',
            desc: '从源码真实性、确定性排版、3D/2D 视图、文件行号证据到零上传离线交付的 8 项全维度对比矩阵。',
            date: RELEASE_TODAY
          },
          {
            title: 'ArchRay 对比 PlantUML、D2 与 IcePanel',
            href: '/zh/compare/plantuml-d2-icepanel/',
            desc: '深入对比文本 DSL 绘图工具（PlantUML / C4-PlantUML、D2）与云端 C4 平台（IcePanel）的定位差异与选型建议。',
            date: RELEASE_TODAY
          }
        ]
      },
      {
        heading: 'AI 编程助手集成教程',
        rows: [
          {
            title: 'Claude Code 生成 3D 架构图实战（/archray）',
            href: '/zh/guides/claude-code-architecture-diagram/',
            desc: '一键安装到 .claude/skills 与 .claude/commands，使用分层切片与跨端组合深入理解陌生仓库。'
          },
          {
            title: 'Cursor 代码库空间可视化指南',
            href: '/zh/guides/cursor-codebase-visualization/',
            desc: '配置 .cursor/rules/archray.mdc 与快捷指令，在本地秒级生成可旋转、可排查热点的交互式架构图。'
          },
          {
            title: 'Codex、Pi 与 Antigravity 多宿主协同指南',
            href: '/zh/guides/codex-pi-antigravity/',
            desc: '适配 Codex 的 $archray 技能触发、Pi 提示模板及多助手 --agent all 团队统一部署方案。'
          }
        ]
      },
      {
        heading: '规范、Schema 与更新日志',
        rows: [
          {
            title: 'L0–L9 十层架构、19 种节点类型与 Graph v2 参考',
            href: '/zh/guides/architecture-layers-reference/',
            desc: `完整查阅 10 个规范架构层、中英文斜杠别名、14 种协议、${BRAND_ICON_COUNT} 枚徽标、${TECH_HINT_COUNT} 条技术提示与全部 CLI 参数。`
          },
          {
            title: `ArchRay 更新日志（v${VERSION}）与宿主兼容性矩阵`,
            href: '/zh/changelog/',
            desc: '汇总 v0.4.0 至 v0.8.0 版本演进（PR 安全门禁、18 条 AI/MCP/RLS 规则、SARIF 2.1.0、Windows 无乱码保护与宿主兼容边界）。',
            date: RELEASE_TODAY
          }
        ]
      },
      {
        heading: '安全升级、MCP 与持续守护',
        rows: [
          { title: 'Claude Code、Cursor 与 MCP 安全门禁（19 个开源仓实测）', href: '/zh/guides/claude-code-cursor-mcp-security/', desc: '基于 19 个知名 AI/MCP 仓库离线实测：在本地与 GitHub PR 自动拦截 SKILL.md 隐写投毒、未锁依赖与泄露密钥。', category: '安全门禁', date: RELEASE_TODAY },
          { title: 'Supabase RLS 裸奔与 service_role 泄露 CI 检测指南', href: '/zh/guides/supabase-rls-security-audit/', desc: '跨 SQL 迁移文件回放检测漏开 RLS 的 public 数据表、过宽策略与前端暴露的 service_role 密钥。', category: '安全门禁', date: RELEASE_TODAY },
          { title: '架构感知的安全升级审计', href: '/zh/guides/architecture-aware-security-upgrade/', desc: '用 impactOf 爆炸半径与分支最小安全版本，把 OSV 噪音收敛成少量已验证决策。', category: '安全升级', date: '2026-12-09' },
          { title: 'Local 与 Remote MCP 接入指南', href: '/zh/guides/local-remote-mcp-setup/', desc: 'Claude Code、Cursor、Codex 的 Local Stdio 与共享 Remote HTTP 接入方式。', category: 'MCP', date: '2026-12-09' },
          { title: '5 行 CI SBOM 持续守护', href: '/zh/guides/ci-sbom-continuous-guard/', desc: '五行 GitHub Action 完成扫描、脱敏与项目刷新，零源码上传。', category: 'CI', date: '2026-12-09' },
          { title: 'AI 依赖升级防越界护栏', href: '/zh/guides/ai-dependency-upgrade-guardrails/', desc: '给编码 Agent 精确分支、安全版本、爆炸半径与明确停止条件。', category: 'AI', date: '2026-12-09' }
        ]
      }
    ],
    extraLinks: [
      { label: 'Graph v2 JSON Schema', href: '/schema/v2/graph.json' },
      { label: 'View v1 JSON Schema', href: '/schema/v2/view.json' },
      { label: '在线 3D 沙盒（FreshMart）', href: '/demo?locale=zh-CN' }
    ]
  },

  /* 2. COMPARISON FLAGSHIP — EN */
  {
    pairKey: 'compare',
    lang: 'en',
    kind: 'article',
    section: 'Tool Comparisons',
    keywords: 'ArchRay vs Mermaid, ArchRay vs Structurizr, ArchRay vs Eraser, Draw.io alternative, AI architecture diagram comparison',
    datePublished: FIRST_PUBLISHED,
    dateModified: RELEASE_TODAY,
    title: 'ArchRay vs Mermaid, Structurizr & Eraser (Comparison)',
    description: 'Compare ArchRay, Mermaid, Structurizr, Eraser and Excalidraw on source truth, 196ms ELK layout, 66% CVE triage, and Open-Core pricing.',
    h1: 'ArchRay vs Mermaid, Structurizr & Eraser',
    lead: 'Each diagramming tool fits a different stage of engineering work: lightweight PR sketches, manual C4 governance, freehand whiteboarding, or source-verified codebase mapping.',
    tldr: 'Choose by concrete scenario: Need quick inline PR sequence sketches -> Choose Mermaid. Need formal hand-governed C4 models -> Choose Structurizr. Need cloud AI whiteboarding -> Choose Eraser. Need freehand greenfield sketching -> Choose Excalidraw. Need your AI coding agent to verify real source code (7,712 tracked files -> 33 modules, 75 edges, 7 layers in 196ms ELK local layout), filter 66% of dependency noise (5,025 dependencies -> 710 raw OSV matches -> 9 reachable P0), and deliver an offline single-file HTML map at $0 MIT forever free (Pro $19/mo or $149/yr) -> Choose ArchRay.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }, { label: 'ArchRay vs Mermaid, Structurizr & Eraser' }],
    blocks: [
      {
        id: 'matrix',
        heading: 'Side-by-Side Architecture Tool Matrix',
        paragraphs: [
          'Generic AI diagram prompts ask one model to guess module names and pixel coordinates at once. ArchRay separates semantic source verification (done inside your coding agent) from deterministic geometric layout (done locally by ELK at 196ms on 7,712-file monorepos).'
        ],
        figure: FIG_3D_EN,
        table: {
          caption: `Comparison across ArchRay v${VERSION}, Mermaid, Structurizr DSL, Eraser / DiagramGPT, and Excalidraw / Draw.io.`,
          headers: ['Capability', `ArchRay (v${VERSION})`, 'Mermaid', 'Structurizr DSL', 'Eraser / DiagramGPT', 'Excalidraw / Draw.io'],
          rows: [
            ['Source Evidence', { text: 'Verified sourcePaths & file:line citations in graph.json', strong: true }, 'Manual / unverified text', 'Manual DSL declarations', 'Optional prompt upload / opaque', 'Manual shapes'],
            ['Verified Monorepo Scale', { text: 'calcom/cal.com: 7,712 tracked files -> 33 modules / 75 edges / 7 layers in 196ms ELK', strong: true }, 'Tangles past ~15 nodes', 'Manual or auto-layout per view', 'Cloud layout engine', 'Manual drag & align'],
            ['AI Coding Integration', { text: 'Native Skill + /archray for 5 AI hosts', strong: true }, 'Generic text generation', 'External DSL scripting', 'Web chat UI / IDE plugin', 'Manual or ad-hoc AI plugins'],
            ['Layer Slicing & Filtering', { text: 'L0–L9 single layers + comma combos w/ 1-hop context', strong: true }, 'Separate files required', 'Explicit view scopes in DSL', 'Single flat canvas per diagram', 'Separate pages / layers'],
            ['Dependency Risk Triage', { text: '66% noise filtered: 5,025 deps -> 710 raw OSV -> 9 reachable P0', strong: true }, 'None', 'None', 'None', 'None'],
            ['Tech Logos & Silhouettes', { text: `${BRAND_ICON_COUNT} embedded vector logos + semantic 3D shapes`, strong: true }, 'Generic rectangles', 'Custom themes required', 'Built-in cloud icon library', 'Manual icon packs'],
            ['Offline Privacy', { text: 'Zero source upload · offline single-file HTML (file://)', strong: true }, 'Local via Markdown preview / CLI', 'Requires local Docker/Lite server or Cloud', 'Requires SaaS server', 'Local file or web storage'],
            ['Open-Core Pricing', { text: '$0 MIT local forever free · Pro $19/mo ($149/yr)', strong: true }, 'MIT Open Source', 'Apache 2.0 DSL / paid Cloud tiers', 'Freemium SaaS subscription', 'Open source / freemium']
          ]
        }
      },
      {
        id: 'scenario-routing',
        heading: 'Choose by Concrete Engineering Scenario',
        paragraphs: [
          'Picking a diagramming tool comes down to what inputs you already have and where the diagram must live:'
        ],
        bullets: [
          'Need quick inline 5-step sequence diagrams inside PR descriptions or Markdown READMEs -> Choose Mermaid.',
          'Need enterprise-wide manually governed C4 System Context & Container models -> Choose Structurizr.',
          'Need hosted cloud diagramming with interactive team whiteboarding -> Choose Eraser.',
          'Need freehand brainstorming boxes when zero source code exists yet -> Choose Excalidraw.',
          'Need source-verified 3D/2D maps from real repos (7,712 tracked files -> 33 modules / 75 edges / 7 layers, 196ms deterministic ELK local layout), offline single-file HTML with zero source upload, plus 66% dependency noise filtering (5,025 dependencies -> 710 raw OSV matches -> 9 reachable P0) and Open-Core pricing ($0 MIT local forever free, Pro $19/mo or $149/yr) -> Choose ArchRay.'
        ]
      },
      {
        id: 'why-raw-mermaid-breaks',
        heading: 'Why Semantic Separation Matters Past 15 Nodes',
        paragraphs: [
          'When an LLM writes diagram syntax or raw SVG directly for a multi-service repository, edges are often guessed from folder names, client/queue/database layers collide on one plane, and every regeneration scrambles layout coordinates.',
          'ArchRay keeps `.archray/graph.json` strictly semantic and schema-validated via TypeBox while ELK computes non-overlapping coordinates locally in milliseconds.'
        ],
        bullets: [
          'Auditable provenance: metrics carry explicit `origin: "measured"` vs estimated (`≈`) markers instead of unverified guesses.',
          'Auto-collapsed hierarchy: dense subpackages collapse into `+N` badges at overview zoom while preserving parent/child drill-down.',
          'Zero upload guarantee: HTML outputs run locally over `file://` without calling external SaaS APIs.'
        ]
      },
      {
        id: 'install-switch',
        heading: 'Try ArchRay on Your Own Repository in 30 Seconds',
        paragraphs: [
          'Install ArchRay cleanly into `.archray/tool` without modifying any application source files, then compare the interactive output directly against your existing diagrams.'
        ],
        code: {
          label: 'Install for Claude Code, Cursor, or all supported hosts',
          body: `${INSTALL_CMD_BASE}all\n# Inside a fresh coding agent session:\n/archray\n# Or slice specific layers after initial generation:\n./.archray/archray build .archray/graph.json --layers frontend,backend,data --style blueprint --force`
        }
      }
    ],
    faqs: [
      {
        q: 'Can ArchRay replace Mermaid inside Markdown pull requests?',
        a: 'They serve complementary jobs. Keep Mermaid for tiny inline PR sequence flows, and attach an ArchRay full-canvas PNG export or `.archray/index.html` artifact when reviewing whole-service architecture, cross-layer dependencies, or migration plans.'
      },
      {
        q: 'Does ArchRay support C4-style hierarchical drill-down like Structurizr?',
        a: 'Yes. ArchRay Graph v2 models flat nodes with `parent` references so complex domains group cleanly, auto-collapse with `+N` badges at overview zoom, and expand interactively without writing C4 DSL by hand.'
      },
      {
        q: 'Why does ArchRay produce both 3D Spatial Atrium and 2D Bento maps?',
        a: '3D Spatial Atrium separates Client/Edge, Central Services, Async/AI Left Wing (-X), External SaaS Right Orbit (+X), and Data/Infra Plinth vertically so deep cross-layer paths stand out. Switching to 2D Bento flattens the exact same verified graph into clean print-ready containment boxes.'
      },
      {
        q: 'Does ArchRay upload source code to archray.dev or any SaaS server?',
        a: 'Never. Analysis occurs exclusively inside the AI coding session you already authorize. CLI `build` runs offline and produces a self-contained HTML file that works over `file://`.'
      },
      {
        q: 'How is ArchRay priced compared to hosted diagram tools?',
        a: 'The local CLI (18 AI/MCP/RLS rules), 3D/2D viewer, health scoring, and local Stdio MCP are $0 MIT open source and forever free for commercial internal use. Optional cloud Security Guard Pro ($19/mo or $149/yr, cancel anytime) and Team ($39/mo or $299/yr, up to 25 repos flat) add automated PR gates, live MCP/Skill poison feeds, and signed audit reports.'
      }
    ],
    related: ['compare-plantuml-d2', 'codebase-diagram', 'claude', 'audit']
  },

  /* 2. COMPARISON FLAGSHIP — ZH */
  {
    pairKey: 'compare',
    lang: 'zh-CN',
    kind: 'article',
    section: '工具选型对比',
    keywords: 'ArchRay 对比 Mermaid, ArchRay 对比 Structurizr, ArchRay 对比 Eraser, 代码生成架构图对比',
    datePublished: FIRST_PUBLISHED,
    dateModified: RELEASE_TODAY,
    title: 'ArchRay 对比 Mermaid、Structurizr 与 Eraser：源码架构图选型',
    description: '对比 ArchRay、Mermaid、Structurizr、Eraser 与 Excalidraw：7,712 文件 196ms ELK 本地排版、66% 依赖误报过滤、零源码上传与 $0 MIT / Pro $19 月付方案。',
    h1: 'ArchRay 对比 Mermaid、Structurizr 与 Eraser',
    lead: '不同绘图工具适合不同研发环节：轻量文档流程图、纯手工 C4 模型治理、自由涂鸦草图，还是带真实源码证据的离线架构透视。下面给出清晰客观的分流建议。',
    tldr: '按明确工程场景分流：需要在 PR 描述或 README 插入 5 步小流程图 -> 直接选 Mermaid；需要企业级纯手工 C4 架构治理模型 -> 直接选 Structurizr；需要云端 AI 白板协作 -> 直接选 Eraser；需要零源码前期自由涂鸦 -> 直接选 Excalidraw；需要 AI 编程助手直读真实源码（实测 calcom/cal.com 7,712 个跟踪文件 -> 33 模块 / 75 边 / 7 层，196ms 确定性 ELK 本地布局）、零源码上传离线单文件 HTML、并按架构暴露面过滤 66% 依赖误报（5,025 依赖 -> 710 原始 OSV 命中 -> 9 条公网可达 P0）与 Open-Core 定价（$0 MIT 本地永久免费，Pro $19/月 或 $149/年）-> 直接选 ArchRay。',
    crumbs: [{ label: '首页', href: '/zh/' }, { label: '指南', href: '/zh/guides/' }, { label: 'Mermaid / Structurizr 对比' }],
    blocks: [
      {
        id: 'matrix',
        heading: '核心能力对比矩阵',
        paragraphs: [
          '传统 AI 制图把“理解代码语义”和“画框算坐标”混在一起，导致复杂项目一画就乱。ArchRay 将工作严格拆为两段：AI 只输出经过源码核验的 `.archray/graph.json`，坐标计算、端口走线与 3D/2D 投影全部交给离线确定性引擎完成（7,712 文件仅需 196ms）。'
        ],
        figure: FIG_3D_ZH,
        table: {
          caption: `ArchRay v${VERSION} 与 Mermaid、Structurizr DSL、Eraser / DiagramGPT 及 Excalidraw / Draw.io 的客观对比。`,
          headers: ['对比维度', `ArchRay (v${VERSION})`, 'Mermaid', 'Structurizr DSL', 'Eraser / DiagramGPT', 'Excalidraw / Draw.io'],
          rows: [
            ['源码证据链', { text: '强制记录 sourcePaths 与文件行号依据', strong: true }, '手写文本，无代码绑定', '手工维护 DSL 模型', '部分依赖提示词或云端解析', '纯手工连线'],
            ['大仓库实测规模', { text: 'calcom/cal.com 7,712 文件 -> 33 模块 / 75 边 / 7 层 · 196ms ELK', strong: true }, '超过 15 个节点易交叉缠绕', '按视图自动排版或手调', '云端布局引擎', '人工拖拽对齐'],
            ['AI 编程助手集成', { text: '原生适配 5 大宿主（/archray 与 $archray）', strong: true }, '大模型通用输出文本', '需人工编写 DSL', '独立网页或 IDE 插件', '手绘或零散插件'],
            ['按层切片查看', { text: '支持 L0–L9 单层或逗号组合 + 一跳上下游', strong: true }, '需拆分多个代码块', '需提前定义 View 作用域', '单一平面视图', '需切换画布或手动隐藏'],
            ['依赖漏洞降噪', { text: '过滤 66% 误报：5,025 依赖 -> 710 OSV -> 9 公网可达 P0', strong: true }, '无', '无', '无', '无'],
            ['技术栈与体块识别', { text: `内嵌 ${BRAND_ICON_COUNT} 枚矢量徽标与语义 3D 体块`, strong: true }, '同质普通矩形', '需自配样式主题', '云端图标库', '手动粘贴图标'],
            ['离线隐私与交付', { text: '零源码上传 · 单文件 HTML (file:// 直接打开)', strong: true }, '依赖 Markdown 渲染器或 CLI', '依赖本地容器或云服务', '强制走 SaaS 云服务', '本地文件或云盘'],
            ['Open-Core 定价', { text: '$0 MIT 本地永久免费 · Pro $19/月 ($149/年)', strong: true }, 'MIT 开源', 'DSL 开源 / 云端收费', 'SaaS 订阅制', '开源 / 商业版']
          ]
        }
      },
      {
        id: 'scenario-routing',
        heading: '按明确工程场景分流选型',
        paragraphs: [
          '没有哪款工具适合所有阶段，按真实工程输入与交付场景选择最稳妥：'
        ],
        bullets: [
          '需要在 PR 描述或 README 插入 5 步轻量流程图 -> 直接选 Mermaid。',
          '需要企业级纯手工 C4 模型治理与团队协同视图 -> 直接选 Structurizr。',
          '需要云端多人实时白板与 AI 协同草图 -> 直接选 Eraser。',
          '需要零源码前期头脑风暴与自由手绘草图 -> 直接选 Excalidraw。',
          '需要基于真实仓库源码出图（calcom/cal.com 7,712 个跟踪文件 -> 33 模块 / 75 边 / 7 层，196ms 确定性 ELK 本地布局）、零源码上传离线单文件 HTML、并过滤 66% 依赖误报（5,025 依赖 -> 710 原始 OSV 命中 -> 9 条公网可达 P0）与 Open-Core 透明定价（$0 MIT 本地永久免费，Pro $19/月 或 $149/年）-> 直接选 ArchRay。'
        ]
      },
      {
        id: 'why-mermaid-fails',
        heading: '为什么事实与几何解耦能避免大图失真？',
        paragraphs: [
          '让大模型直接生成图表代码或 SVG 时，模型常凭目录名臆测依赖，且前端、网关、队列与数据库挤在同一平面极易穿线；每次重绘节点坐标都会随机漂移。',
          'ArchRay 通过 TypeBox 严格校验 `.archray/graph.json`，并在本地运行 ELK 布局引擎计算确定性端口坐标与 `+N` 子包折叠。'
        ],
        bullets: [
          '诚实证据口径：区分 `origin: "measured"` 实测指标与 `≈` 静态估算值。',
          '一次扫描、按层切片：随时切换 `/archray:frontend`、`backend,data` 等分层组合，无需重复消耗大模型 Token。',
          '绝对本地离线：生成单文件 `.archray/index.html` 可直接在内网或 `file://` 打开。'
        ]
      },
      {
        id: 'try-cmd',
        heading: '30 秒装入当前项目实测对比',
        paragraphs: [
          '所有工具文件全部自包含隔离在 `.archray/tool` 内，零污染业务源码，支持随时一条命令干净卸载：'
        ],
        code: {
          label: '安装全宿主并一键切换蓝色蓝图（Blueprint）视图',
          body: `${INSTALL_CMD_BASE}all\n# 重开 AI 会话并输入：\n/archray\n# 随时免重新扫描代码，仅切换配色或分层切片：\n./.archray/archray build .archray/graph.json --layers frontend,backend,data --style blueprint --force`
        }
      }
    ],
    faqs: [
      {
        q: 'ArchRay 生成的结果能嵌入 Confluence、飞书或设计文档吗？',
        a: '可以。点击架构图顶部工具栏的“整图 PNG”可导出不裁切画布外沿的高清全景图（2x 分辨率、最高 9000px 上限），或导出带开源溯源二维码的分享海报直接贴入文档。'
      },
      {
        q: 'ArchRay 的 graph.json 适合提交进 Git 仓库吗？',
        a: '非常适合。推荐提交 `.archray/graph.json` 与 `view.json` 方便团队同步代码演进中的架构变更与健康度发现，离线单文件 HTML 可随时按需本地重构。'
      },
      {
        q: '为什么 3D 全景和 2D Bento 使用同一份数据时能严格一致？',
        a: '两种投影渲染同一份验证通过的 `graph.json` 语义节点和连线，仅改变布局与投影算法。三维视图把异步翼（-X）、外部 SaaS 轨（+X）和底层存储圆柱拉开空间层次；2D Bento 则适合印刷与平面嵌套审查。'
      },
      {
        q: 'ArchRay 的免费边界与付费方案是怎么划分的？',
        a: '本地 CLI（含 18 条 AI/MCP/RLS 安全规则）、3D/2D 离线视图、健康度评分与本地 Stdio MCP 采用 MIT 协议，个人与公司内部 $0 永久免费商用；PR 自动阻断门禁、实时云端投毒库与签名级审计报告属 Pro（$19/月或 $149/年，随时可取消）与 Team（$39/月或 $299/年，25 仓一口价）。'
      }
    ],
    related: ['compare-plantuml-d2', 'codebase-diagram', 'claude', 'audit']
  },

  /* 3. COMPARISON PLANTUML / D2 / ICEPANEL — EN */
  {
    pairKey: 'compare-plantuml-d2',
    lang: 'en',
    kind: 'article',
    section: 'Tool Comparisons',
    keywords: 'ArchRay vs PlantUML, ArchRay vs D2, ArchRay vs IcePanel, C4-PlantUML alternative, Terrastruct D2 comparison',
    datePublished: LASTMOD,
    dateModified: RELEASE_TODAY,
    title: 'ArchRay vs PlantUML, D2 & IcePanel (Comparison)',
    description: 'Compare ArchRay, PlantUML, D2 and IcePanel on source extraction, 196ms ELK layout, 66% CVE triage, offline HTML delivery and Open-Core pricing.',
    h1: 'ArchRay vs PlantUML, D2 & IcePanel',
    lead: 'PlantUML and D2 give crisp hand-written syntax, while IcePanel hosts collaborative C4 models. Here is how each fits alongside source-backed ArchRay maps.',
    tldr: 'Choose by concrete scenario: Need CI UML or .puml specification docs -> Choose PlantUML. Need clean hand-written declarative system diagrams -> Choose D2. Need a hosted multi-team C4 modeling registry -> Choose IcePanel. Need source-backed 3D/2D maps from real code (7,712 tracked files -> 33 modules / 75 edges / 7 layers in 196ms ELK local layout), zero source upload offline HTML, 66% CVE noise filtering (5,025 deps -> 710 OSV -> 9 reachable P0), and $0 MIT local forever free (Pro $19/mo or $149/yr) -> Choose ArchRay.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }, { label: 'ArchRay vs PlantUML, D2 & IcePanel' }],
    blocks: [
      {
        id: 'matrix',
        heading: 'Feature Matrix: ArchRay vs PlantUML vs D2 vs IcePanel',
        paragraphs: [
          'PlantUML, D2, and IcePanel solve hand-authored documentation and collaborative C4 modeling from distinct angles. ArchRay focuses on source-code extraction and deterministic offline maps so views reflect real repository files.'
        ],
        figure: FIG_2D_EN,
        table: {
          caption: `Comparison across ArchRay v${VERSION}, PlantUML / C4-PlantUML, D2, and IcePanel.`,
          headers: ['Dimension', `ArchRay (v${VERSION})`, 'PlantUML / C4-PlantUML', 'D2 (Terrastruct)', 'IcePanel'],
          rows: [
            ['Primary Input', { text: 'AI agent reads real source into Graph v2 JSON', strong: true }, 'Hand-authored .puml text DSL', 'Hand-authored .d2 text DSL', 'Hosted visual C4 editor'],
            ['Verified Monorepo Scale', { text: 'calcom/cal.com: 7,712 tracked files -> 33 modules / 75 edges / 7 layers in 196ms ELK', strong: true }, 'Graphviz dot/Smetana per file', 'Dagre / ELK / TALA per script', 'Manual canvas + auto-assist'],
            ['Source File Citations', { text: 'Built-in sourcePaths & file:line evidence', strong: true }, 'Optional manual URL links', 'Optional manual links', 'Manual repo links / sync integrations'],
            ['Interactive Layer Slicing', { text: 'L0–L9 single & comma combos + 1-hop dimming', strong: true }, 'Separate .puml files', 'Separate layers/scenarios in DSL', 'Interactive C4 zoom levels'],
            ['Dependency Risk Triage', { text: '66% noise filtered: 5,025 deps -> 710 OSV -> 9 reachable P0', strong: true }, 'None', 'None', 'None'],
            ['Runtime Dependencies', { text: 'Node.js 20+ CLI -> offline single-file HTML', strong: true }, 'Java + Graphviz (or server)', 'Go CLI binary / SVG export', 'Cloud SaaS web app'],
            ['Data Residency', { text: 'Zero source upload · 100% local files (.archray/)', strong: true }, 'Local or public PlantUML server', 'Local CLI or Terrastruct Cloud', 'Hosted SaaS (enterprise tiers)'],
            ['Open-Core Pricing', { text: '$0 MIT local forever free · Pro $19/mo ($149/yr)', strong: true }, 'GPL / EPL / MIT variants', 'MPL-2.0 (TALA paid)', 'Freemium / Paid per editor']
          ]
        }
      },
      {
        id: 'differences',
        heading: 'Choose by Concrete Engineering Scenario',
        paragraphs: [
          'Matching the tool to your actual input avoids forcing a specification DSL or SaaS editor into the wrong job:'
        ],
        bullets: [
          'Need formal UML sequence, class, or component specs inside Java/CI doc pipelines -> Choose PlantUML.',
          'Need readable hand-authored declarative system sketches with SVG/PNG CLI output -> Choose D2.',
          'Need a hosted multi-team C4 architecture registry maintained over months -> Choose IcePanel.',
          'Need fast hand-drawn early whiteboarding before code exists -> Choose Excalidraw (or Mermaid for tiny PR markdown blocks).',
          'Need real-code 3D/2D architecture maps (calcom/cal.com 7,712 tracked files -> 33 modules / 75 edges / 7 layers, 196ms ELK local layout), offline single-file HTML with zero source upload, 66% CVE noise filtering (5,025 dependencies -> 710 raw OSV matches -> 9 reachable P0), and Open-Core pricing ($0 MIT local forever free, Pro $19/mo or $149/yr) -> Choose ArchRay.'
        ]
      },
      {
        id: 'migrate-command',
        heading: 'Generate a Local 2D Bento + 3D Map Alongside Your Docs',
        paragraphs: [
          'You do not need to rip out PlantUML or D2 documentation to adopt ArchRay—keep `.archray/` scoped in the repository root and export full-bounds PNGs whenever docs need an updated system view.'
        ],
        code: {
          label: 'Install & render 2D Bento or Blueprint theme locally',
          body: `${INSTALL_CMD_BASE}claude\n# After /archray builds .archray/graph.json:\n./.archray/archray build .archray/graph.json --style paper --force --no-open`
        }
      }
    ],
    faqs: [
      {
        q: 'Can ArchRay export clean 2D flat boxes similar to D2 or C4-PlantUML?',
        a: 'Yes. Every ArchRay HTML viewer includes both `3D Spatial Atrium` and `2D Bento Map` projections on the top bar, plus a high-contrast `paper` theme tailored for documentation and printing.'
      },
      {
        q: 'Does ArchRay require Java or Graphviz like PlantUML?',
        a: 'No. ArchRay bundles ELK in pure JavaScript/TypeScript inside `.archray/tool` and requires only Node.js 20+.'
      },
      {
        q: 'How does ArchRay keep diagrams from going stale compared to IcePanel?',
        a: 'Every node records repository `sourcePaths`. When modules change, you re-run `/archray` in your coding agent to re-verify paths against current source rather than manually dragging stale SaaS boxes.'
      }
    ],
    related: ['compare', 'codebase-diagram', 'reference', 'audit']
  },

  /* 3. COMPARISON PLANTUML / D2 / ICEPANEL — ZH */
  {
    pairKey: 'compare-plantuml-d2',
    lang: 'zh-CN',
    kind: 'article',
    section: '工具选型对比',
    keywords: 'ArchRay 对比 PlantUML, ArchRay 对比 D2, ArchRay 对比 IcePanel, C4 架构图工具对比',
    datePublished: LASTMOD,
    dateModified: RELEASE_TODAY,
    title: 'ArchRay 对比 PlantUML、D2 与 IcePanel：选型指南',
    description: '对比 ArchRay、PlantUML、D2 与 IcePanel：7,712 文件 196ms ELK 布局、66% 漏洞降噪、零源码上传与 $0 MIT / Pro $19 月付方案。',
    h1: 'ArchRay 对比 PlantUML、D2 与 IcePanel',
    lead: 'PlantUML 与 D2 是清晰的手写绘图语言，IcePanel 主打云端协作 C4 建模；当你需要从现有源码自动取证并离线交互透视时，ArchRay 聚焦完全不同的工程痛点。',
    tldr: '按明确工程场景分流：需要文档流水线维护 .puml 与 UML 时序图 -> 直接选 PlantUML；需要手写简洁声明式系统架构草图 -> 直接选 D2；需要多人云端协作维护长期 C4 模型库 -> 直接选 IcePanel；需要基于真实源码出图（calcom/cal.com 7,712 个跟踪文件 -> 33 模块 / 75 边 / 7 层，196ms 确定性 ELK 本地布局）、零源码上传离线单文件 HTML、并过滤 66% 依赖误报（5,025 依赖 -> 710 原始 OSV 命中 -> 9 条公网可达 P0）与 Open-Core 定价（$0 MIT 本地永久免费，Pro $19/月 或 $149/年）-> 直接选 ArchRay。',
    crumbs: [{ label: '首页', href: '/zh/' }, { label: '指南', href: '/zh/guides/' }, { label: 'PlantUML / D2 / IcePanel 对比' }],
    blocks: [
      {
        id: 'matrix',
        heading: '四款工具核心能力对照表',
        paragraphs: [
          '文本 DSL 工具解决的是“怎么用代码描述图”，而 ArchRay 解决的是“怎么让图忠实于现有仓库源码，并在大图下依然可读、可查、可离线交付”。'
        ],
        figure: FIG_2D_ZH,
        table: {
          caption: `ArchRay v${VERSION} 与 PlantUML / C4-PlantUML、D2、IcePanel 的能力对照。`,
          headers: ['能力维度', `ArchRay (v${VERSION})`, 'PlantUML / C4-PlantUML', 'D2 (Terrastruct)', 'IcePanel'],
          rows: [
            ['数据来源', { text: 'AI 直读真实源码生成 Graph v2 JSON', strong: true }, '手工编写 .puml 文本 DSL', '手工编写 .d2 文本 DSL', '网页端拖拽 C4 建模'],
            ['实测大仓能力', { text: 'calcom/cal.com 7,712 文件 -> 33 模块 / 75 边 / 7 层 · 196ms ELK', strong: true }, '依赖 Graphviz 按文件渲染', 'Dagre / ELK / TALA 按脚本渲染', '人工画布 + 辅助对齐'],
            ['源码路径证据', { text: '强制绑定 sourcePaths 与文件行号', strong: true }, '需手工写超链接注释', '需手工维护链接', '手工关联仓库链接'],
            ['分层交互过滤', { text: 'L0–L9 单层及逗号组合 + 一跳上下文', strong: true }, '需拆分成多个 .puml 文件', '需在 DSL 里编写多份 layers', '支持 C4 层级下钻'],
            ['依赖漏洞降噪', { text: '过滤 66% 误报：5,025 依赖 -> 710 OSV -> 9 公网可达 P0', strong: true }, '无', '无', '无'],
            ['本地运行环境', { text: '仅需 Node.js 20+，输出单文件 HTML', strong: true }, '需 Java + Graphviz 或远端服务', 'Go 单二进制 CLI / SVG', '依赖浏览器 SaaS 平台'],
            ['数据隐私边界', { text: '零源码上传 · 100% 本地构建', strong: true }, '本地或自建/公共渲染服务', '本地 CLI 或云端渲染', 'SaaS 云端托管'],
            ['Open-Core 定价', { text: '$0 MIT 本地永久免费 · Pro $19/月 ($149/年)', strong: true }, 'GPL / EPL / MIT 变体', 'MPL-2.0（TALA 引擎收费）', '按席位付费 SaaS']
          ]
        }
      },
      {
        id: 'differences',
        heading: '按明确工程场景分流选型',
        paragraphs: [
          '选型的关键是匹配研发阶段的真实输入与交付约束：'
        ],
        bullets: [
          '需要在 CI 文档流水线维护 .puml 时序图、类图与组件图 -> 直接选 PlantUML。',
          '需要工程师手写清晰现代的声明式系统草图 -> 直接选 D2。',
          '需要跨团队长期在云端共同维护标准 C4 模型资产 -> 直接选 IcePanel。',
          '需要在 PR 中写几行小流程图或零源码前期画草图 -> 直接选 Mermaid 或 Excalidraw。',
          '需要从真实源码取证出图（calcom/cal.com 7,712 个跟踪文件 -> 33 模块 / 75 边 / 7 层，196ms 确定性 ELK 本地布局）、零源码上传离线单文件 HTML、过滤 66% 依赖误报（5,025 依赖 -> 710 原始 OSV 命中 -> 9 条公网可达 P0）与 Open-Core 透明定价（$0 MIT 本地永久免费，Pro $19/月 或 $149/年）-> 直接选 ArchRay。'
        ]
      },
      {
        id: 'migrate-command',
        heading: '配合打印白底主题输出文档插图',
        paragraphs: [
          '即使团队主要使用 Markdown 或 Wiki，也可以在根目录装入 ArchRay 后用 `--style paper` 生成高对比度白底 2D Bento 视图并导出高清整图 PNG。'
        ],
        code: {
          label: '安装并生成高对比白底 Paper 风格架构图',
          body: `${INSTALL_CMD_BASE}claude\n# 在 AI 会话运行 /archray 后，使用 paper 风格重构：\n./.archray/archray build .archray/graph.json --style paper --force --no-open`
        }
      }
    ],
    faqs: [
      {
        q: 'ArchRay 支持像 D2 或 C4-PlantUML 一样的平面方框视图吗？',
        a: '支持。打开任意 ArchRay 生成的 HTML 文件，顶部即可在 `3D 空间全景` 与 `2D Bento 版图` 间一键切换，还可搭配 `paper` 白底主题直接导出整图 PNG 贴入技术文档。'
      },
      {
        q: '使用 ArchRay 需要像 PlantUML 一样安装 Java 和 Graphviz 吗？',
        a: '不需要。ArchRay 的 ELK 布局引擎已直接封装在 `.archray/tool` 内，本地仅需 Node.js 20+ 即可离线编译。'
      },
      {
        q: '如何避免架构图和代码演进脱节？',
        a: '每个模块都记录了真实的 `sourcePaths`。代码重构后只需在 AI 会话重跑 `/archray` 核对源码更新 `.archray/graph.json`，不必人工逐个拖动框线。'
      }
    ],
    related: ['compare', 'codebase-diagram', 'reference', 'audit']
  },

  /* 4. GENERATE ARCHITECTURE DIAGRAM FROM CODEBASE — EN */
  {
    pairKey: 'codebase-diagram',
    lang: 'en',
    kind: 'article',
    section: 'Core Workflows',
    keywords: 'generate architecture diagram from codebase, codebase to architecture diagram, source code architecture map, AI codebase visualization',
    datePublished: LASTMOD,
    dateModified: LASTMOD,
    title: 'Generate an Architecture Diagram From a Codebase',
    description: 'How to automatically generate an accurate, layered 3D and 2D architecture diagram directly from repository source code using ArchRay and AI coding agents.',
    h1: 'Generate an Architecture Diagram From a Codebase',
    lead: 'Most diagram generators ask you to describe your architecture in a chat box. ArchRay flips the workflow: your coding agent inspects real source files first, cites paths, and compiles deterministic 3D/2D geometry offline.',
    tldr: 'To generate an architecture diagram directly from your codebase, install ArchRay into the repository root (`sh -s -- . all`), open a fresh AI coding session (Claude Code, Cursor, Codex, Pi, or Antigravity), and run `/archray`. Your agent maps real modules, edges, and flows into `.archray/graph.json`, then ArchRay validates and builds an offline `.archray/index.html` viewer.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }, { label: 'Codebase to Architecture Diagram' }],
    howTo: {
      name: 'Generate an architecture diagram directly from repository source code',
      totalTime: 'PT3M',
      steps: [
        { name: 'Bootstrap ArchRay in the repository root', text: 'Run `install.sh` targeting your AI host (`claude`, `cursor`, `antigravity`, `pi`, `codex`, or `all`).' },
        { name: 'Run /archray in a fresh coding-agent session', text: 'Let your AI agent read entrypoints, routers, schemas, queues, and dependencies into `.archray/graph.json` with verified `sourcePaths`.' },
        { name: 'Validate schema & build single-file HTML', text: 'CLI runs TypeBox validation, UTF-8 integrity checks, and ELK layout to emit `.archray/index.html`.' },
        { name: 'Slice layers and export artifacts', text: 'Use `--layers`, `--style`, or toolbar exports for unclipped PNGs, QR posters, and `view.json` presets.' }
      ]
    },
    blocks: [
      {
        id: 'pipeline',
        heading: '1. The Four-Stage Source-to-Map Pipeline',
        paragraphs: [
          'Generating an architecture diagram from a codebase fails when an LLM tries to guess topology and hand-draw coordinates in one shot. ArchRay splits semantic reading from layout calculation:'
        ],
        figure: FIG_PIPELINE_EN,
        bullets: [
          'Stage 1 — Real Repo Inspection: Your AI coding agent reads package manifests, entrypoints, route tables, ORM schemas, and queue consumers.',
          'Stage 2 — Evidence-Backed JSON (`.archray/graph.json`): Every module declares a canonical `layer` (`L0–L9`), `kind`, `techStack`, and verified `sourcePaths`; unconfirmed guesses are quarantined.',
          'Stage 3 — Deterministic Validation & ELK Layout: TypeBox verifies unique IDs, flow step references, bilingual parity, and UTF-8 integrity before ELK computes non-overlapping coordinates.',
          'Stage 4 — Portable Offline Viewer (`.archray/index.html`): Emits a single HTML file working over `file://` with 3D Spatial Atrium, Isometric Flat, and 2D Bento views.'
        ]
      },
      {
        id: 'install-run',
        heading: '2. Step-by-Step Commands From Zero to First Map',
        paragraphs: [
          'Requirements are minimal: Node.js 20+, `curl`, and `tar` (Windows users run inside Git Bash or WSL). Nothing in your application `src/` or `package.json` is altered.'
        ],
        code: {
          label: 'Install, inspect, validate, and slice layers',
          body: `# 1. Install into target repo root (replace 'all' with claude, cursor, etc.):\n${INSTALL_CMD_BASE}all\n\n# 2. Start a fresh AI session and run:\n/archray\n\n# 3. Slice specific layers offline without extra LLM calls:\n./.archray/archray build .archray/graph.json --layers frontend,service,data --force`
        }
      },
      {
        id: 'verified-repos',
        heading: '3. Real Repositories Tested End-to-End',
        paragraphs: [
          'ArchRay has been benchmarked across library, frontend SaaS, Express+Prisma backend, and 7,712-file monorepo codebases using real source files rather than synthetic stubs:'
        ],
        table: {
          caption: 'Verified repositories mapped from real source code in ArchRay trials.',
          headers: ['Repository', 'Codebase Profile', 'Generated Graph Scale', 'Measured Highlights'],
          rows: [
            ['calcom/cal.com (ae027bb)', '7,712 tracked files (Next.js + tRPC + Prisma monorepo)', '33 modules · 75 edges · 7 layers · 3 flows', { text: '196ms Node ELK layout · 240ms first scene · 60fps orbit', strong: true }],
            ['FreshMart Commerce (Demo)', 'Modular monolith + BullMQ + Python AI + Postgres/ES', '16 modules · 19 edges · 5 layers · 1 flow', 'Exposes 6.2k LOC sync lock & Passport → Clerk diff'],
            ['nextjs/saas-starter (6e33e58)', '43 source files (App Router + Drizzle/PG + Stripe)', '13 modules · 20 edges · 6 layers · 3 flows', '0.03s CLI build · 22 KB graph · 2.1 MB HTML'],
            ['RealWorld Express API (30b68e1)', '49 files (Nx + Express + Prisma + Jest)', '10 modules · 18 edges · 4 layers · 3 flows', '0.03s build · detects hardcoded JWT_SECRET fallback'],
            ['sindresorhus/p-limit (a8a6fbe)', 'Focused async concurrency utility library', '10 modules · 14 edges · 3 flows', '0.03s validate · 0.04s build · 2.1 MB HTML']
          ]
        }
      }
    ],
    faqs: [
      {
        q: 'Does ArchRay scan every single file into its own box on large repositories?',
        a: 'No. Generating thousands of file-level boxes creates unreadable graphs. ArchRay guides your coding agent to model architectural modules and subpackages with `parent` grouping, auto-collapsing 3+ child clusters with `+N` badges at overview zoom.'
      },
      {
        q: 'Can I generate an architecture diagram for a library or CLI, not just web apps?',
        a: 'Yes. As verified on `sindresorhus/p-limit`, you only declare the architectural layers that actually exist in your repository and map public APIs, queues, contracts, and tooling accurately.'
      },
      {
        q: 'How do I keep the diagram accurate as code evolves?',
        a: 'Commit `.archray/graph.json` alongside your code. After major refactors, re-run `/archray` in your coding agent to update modules and `sourcePaths`, then rebuild `.archray/index.html` locally.'
      }
    ],
    related: ['onboarding-health', 'compare', 'audit', 'reference']
  },

  /* 4. GENERATE ARCHITECTURE DIAGRAM FROM CODEBASE — ZH */
  {
    pairKey: 'codebase-diagram',
    lang: 'zh-CN',
    kind: 'article',
    section: '核心工作流',
    keywords: '源码生成架构图, 代码库自动生成架构图, AI 生成架构图, 代码可视化工具',
    datePublished: LASTMOD,
    dateModified: LASTMOD,
    title: '如何从真实仓库源码自动生成 3D/2D 架构图',
    description: '手把手教你用 ArchRay 让 Claude Code、Cursor 或 Codex 通读真实代码库，产出带文件路径与行号证据的离线 3D 空间与 2D Bento 架构图。',
    h1: '如何从真实仓库源码自动生成 3D/2D 架构图',
    lead: '大多数画图工具要求你先用文字描述系统长什么样；ArchRay 则反过来——让 AI 编程助手先通读真实源码取证，再由离线确定性引擎算出清爽不乱线的三维与二维图谱。',
    tldr: '在项目根目录运行一次安装脚本（`sh -s -- . all`），重开 AI 编程会话执行 `/archray`，助手会提取经源码核验的模块、连线与主链路到 `.archray/graph.json`，随后本地 CLI 通过 TypeBox 校验与 ELK 确定性布局生成可离线双击打开的 `.archray/index.html`。',
    crumbs: [{ label: '首页', href: '/zh/' }, { label: '指南', href: '/zh/guides/' }, { label: '源码自动生成架构图' }],
    howTo: {
      name: '从真实仓库源码自动生成离线 3D 架构图',
      totalTime: 'PT3M',
      steps: [
        { name: '在仓库根目录安装 ArchRay', text: '运行 `install.sh` 并指定目标 AI 宿主（`claude`、`cursor`、`antigravity`、`pi`、`codex` 或 `all`）。' },
        { name: '在新会话中执行 /archray 源码取证', text: '让 AI 阅读入口文件、路由、ORM Schema、队列与三方调用，生成带 `sourcePaths` 证据的 `.archray/graph.json`。' },
        { name: '自动校验并构建单文件 HTML', text: 'CLI 执行 TypeBox Schema 校验、UTF-8 编码检查与 ELK 确定性排版，输出 `.archray/index.html`。' },
        { name: '按层切片与团队交付', text: '通过 `--layers`、`--style` 切换视角，或导出无裁切全景 PNG 与离线二维码海报。' }
      ]
    },
    blocks: [
      {
        id: 'pipeline',
        heading: '1. 源码到图谱的四阶段解耦流程',
        paragraphs: [
          '让大模型直接写 SVG 或 Mermaid 之所以容易失真，是因为把“语义理解”和“几何算坐标”耦合在了一起。ArchRay 把整条链路拆解为四个可审计阶段：'
        ],
        figure: FIG_PIPELINE_ZH,
        bullets: [
          '第一阶段 · 真实源码通读：AI 助手在本地会话中核对包清单、路由入口、数据库 Schema 与异步消费者代码。',
          '第二阶段 · 语义图谱落盘（`.archray/graph.json`）：每个节点必须归属规范层（`L0–L9`）、节点 `kind`、技术栈与真实 `sourcePaths`，未核实依赖隔离记录。',
          '第三阶段 · 确定性校验与 ELK 排版：TypeBox 校验全局唯一 ID、双语完整性与 UTF-8 无乱码，ELK 自动完成多端口路由与高密子包 `+N` 折叠。',
          '第四阶段 · 零网络离线单文件交付（`.archray/index.html`）：内嵌全部渲染器与品牌图标，支持 `file://` 直接打开并切换 3D 全景 / 等轴 / 2D Bento。'
        ]
      },
      {
        id: 'install-run',
        heading: '2. 从零到第一张架构图的完整命令',
        paragraphs: [
          '只需 Node.js 20+、`curl` 与 `tar`（Windows 请在 Git Bash 或 WSL 中运行），绝不改动业务 `src/` 或项目依赖配置：'
        ],
        code: {
          label: '安装、全库取证与零 Token 按层重渲染',
          body: `# 1. 在目标仓库根目录一键安装（可将 all 替换为 claude / cursor 等）：\n${INSTALL_CMD_BASE}all\n\n# 2. 开启新 AI 编程会话并输入：\n/archray\n\n# 3. 之后无需再扫描代码，本地秒级按层切片：\n./.archray/archray build .archray/graph.json --layers frontend,service,data --force`
        }
      },
      {
        id: 'verified-repos',
        heading: '3. 五类真实开源仓库端到端实测',
        paragraphs: [
          '我们在基础工具库、Next.js SaaS、Express+Prisma 后端以及超过七千文件的 Monorepo 上实测了完整流程：'
        ],
        table: {
          caption: 'ArchRay 在真实开源与示例仓库中的端到端建图与性能实测记录。',
          headers: ['实测仓库', '仓库技术画像', '生成图谱规模', '实测性能与亮点'],
          rows: [
            ['calcom/cal.com (ae027bb)', '7,712 个跟踪文件（Next.js + tRPC + Prisma 大仓）', '33 模块 · 75 边 · 7 层 · 3 链路', { text: 'ELK 布局 196ms · 首屏 240ms · 60fps 流畅交互', strong: true }],
            ['FreshMart Commerce（官网沙盒）', '模块化单体 + BullMQ + Python AI + PG/ES', '16 模块 · 19 边 · 5 层 · 1 链路', '定位 6,200 行订单同步锁与 Passport → Clerk 平替'],
            ['nextjs/saas-starter (6e33e58)', '43 个源文件（App Router + Drizzle + Stripe）', '13 模块 · 20 边 · 6 层 · 3 链路', '构建 0.03s · 图谱 22 KB · HTML 2.1 MB'],
            ['RealWorld Express API (30b68e1)', '49 个文件（Nx + Express + Prisma + Jest）', '10 模块 · 18 边 · 4 层 · 3 链路', '构建 0.03s · 自动捕获硬编码 JWT_SECRET 风险'],
            ['sindresorhus/p-limit (a8a6fbe)', '轻量异步并发控制基础库', '10 模块 · 14 边 · 3 链路', '校验 0.03s · 构建 0.04s · HTML 2.1 MB']
          ]
        }
      }
    ],
    faqs: [
      {
        q: '大型仓库会把几千个文件全画成小方块吗？',
        a: '不会。ArchRay 指导 AI 按业务模块与子包层级建模，通过 `parent` 字段分组，并在模块数达到 18 个及以上且包含 3 个以上子模块时自动折叠为 `+N` 卡片，避免视觉过载。'
      },
      {
        q: '非 Web 项目的纯工具库或 CLI 工具也能用 ArchRay 吗？',
        a: '完全可以。如 `sindresorhus/p-limit` 实测所示，只需声明仓库实际存在的层级（如公开 API、队列状态、契约与测试工具链），无需硬凑十层。'
      },
      {
        q: '项目迭代后怎么保持架构图同步更新？',
        a: '建议把 `.archray/graph.json` 提交进 Git。大重构后在 AI 会话重跑 `/archray` 刷新模块与 `sourcePaths`，再用本地 CLI 重建单文件 HTML 即可。'
      }
    ],
    related: ['onboarding-health', 'compare', 'audit', 'reference']
  },

  /* 5. CODEBASE ONBOARDING, HEALTH & MIGRATION — EN */
  {
    pairKey: 'onboarding-health',
    lang: 'en',
    kind: 'article',
    section: 'Core Workflows',
    keywords: 'legacy codebase onboarding, architecture health hotspots, software migration planning, Passport to Clerk migration',
    datePublished: LASTMOD,
    dateModified: LASTMOD,
    title: 'Codebase Onboarding, Health Hotspots & Migration Guide',
    description: 'Use ArchRay Topology, Health Hotspots, and Replaceability lenses to onboard onto unfamiliar repositories, audit coupling risks, and plan migrations.',
    h1: 'Codebase Onboarding, Health Hotspots & Migration Planning',
    lead: 'Understanding a new or legacy repository requires more than boxes and arrows—you need to see execution flows, coupling hotspots with verified line counts, and realistic replacement paths.',
    tldr: 'ArchRay equips one `.archray/graph.json` with three analytical lenses: **Topology** (L0–L9 layers and Flows), **Health Hotspots** (separating `measured` metrics from `≈` static estimates), and **Replaceability** (effort/risk diff preview plus copyable AI migration prompts). Inspect them interactively in `/demo` or on your own repo.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }, { label: 'Onboarding, Health & Migration' }],
    howTo: {
      name: 'Audit an unfamiliar repository in 3 lenses with ArchRay',
      totalTime: 'PT4M',
      steps: [
        { name: 'Orient with Topology & Flows', text: 'Start in 3D Spatial Atrium to separate ingress, central services, async/AI wings, external SaaS, and data stores, then step through core Flows.' },
        { name: 'Switch to the Health Hotspots lens', text: 'Open the draggable Health Overview panel to inspect critical bottlenecks and verify whether metrics are `measured` or `≈` estimated.' },
        { name: 'Evaluate Replaceability & copy migration prompts', text: 'Click a high-replaceability module (such as Passport Auth or Redis) to preview target architecture diffs and copy an AI migration prompt.' }
      ]
    },
    blocks: [
      {
        id: 'three-lenses',
        heading: '1. Three Diagnostic Lenses on One Verified Graph',
        paragraphs: [
          'When onboarding onto an unfamiliar codebase, engineers answer three questions in sequence: "How does traffic flow?", "Where is the tech debt or risk?", and "What can we safely swap or modernize?" ArchRay maps all three onto the exact same verified topology:'
        ],
        figure: FIG_HEALTH_EN,
        table: {
          caption: 'ArchRay viewer lenses and what each surfaces during codebase onboarding.',
          headers: ['Lens', 'Primary Signal', 'Provenance & Guardrail'],
          rows: [
            ['Topology', 'L0–L9 spatial layers, `+N` grouped subpackages, and step-by-step Flows', 'Every node links to repository `sourcePaths`; unverified claims are isolated'],
            ['Health Hotspots', 'Draggable Health Overview score, layer health breakdown, and critical/warn hotspots', { text: 'Distinguishes `origin: "measured"` (verbatim) from `estimated` (`≈` prefix)', strong: true }],
            ['Replaceability', 'High/medium/low replaceability rating, lock-in notes, drop-in/managed options, and diff preview', 'Read-only scenario preview; new target IDs never fabricate current-source prompts']
          ]
        }
      },
      {
        id: 'real-findings',
        heading: '2. Real Hotspots & Security Findings Surfaced in Practice',
        paragraphs: [
          'Because coding agents inspect actual implementation files rather than README marketing prose, ArchRay surfaces concrete architectural risks directly inside the graph:'
        ],
        bullets: [
          'FreshMart `order.service.ts` (`6,200` LOC, `measured`): Flagged as a critical hotspot because synchronous stock reservation and payment calls couple checkout latency directly to downstream adapters.',
          'FreshMart `Recommender` & `Elasticsearch`: Flagged with `warn` severity for uncached per-request embedding calls and `<15%` cluster utilization.',
          'RealWorld Express API (`30b68e1`): Flagged a `critical` finding on `Auth & JWT` after reading the real fallback secret literal `superSecret` when `JWT_SECRET` is unset.'
        ]
      },
      {
        id: 'replaceability-migration',
        heading: '3. Previewing Migrations & Handing Off Artifacts',
        paragraphs: [
          'Under the Replaceability lens, modules annotated with `alternatives` let architects compare `drop-in` OSS alternatives (e.g., Redis → Valkey/Dragonfly, Passport → Keycloak) against `managed` options (e.g., Passport → Clerk) before writing a line of refactor code:'
        ],
        figure: FIG_REPLACE_EN,
        code: {
          label: 'Open specific lenses directly or export view.json / PNG / QR',
          body: `# Jump straight to Health or Replaceability via URL params or CLI view:\nhttps://archray.dev/demo?projection=3d&lens=health\nhttps://archray.dev/demo?projection=3d&lens=replaceability\n\n# Locally slice backend + data with Blueprint styling:\n./.archray/archray build .archray/graph.json --layers service,data --style blueprint --force`
        }
      }
    ],
    faqs: [
      {
        q: 'Why does the Health Overview score carry an ≈ indicator?',
        a: 'ArchRay separates directly counted facts (`origin: "measured"`, such as file/LOC counts) from heuristic complexity or health scoring (`origin: "estimated"`, prefixed with `≈`) so teams never confuse static source review with live APM telemetry.'
      },
      {
        q: 'Does previewing a Clerk or Keycloak replacement modify my source code?',
        a: 'No. Scenario previews run purely in memory on a cloned view of `graph.json`. You review downstream edge impact first, then optionally copy the generated migration prompt back into your coding agent.'
      },
      {
        q: 'Can I save a specific camera angle and lens state for onboarding teammates?',
        a: 'Yes. Export `view.json` from the viewer top bar to save camera position, zoom, rotation, active lens, selected layers, and theme, or export an unclipped full-bounds PNG / offline QR share poster.'
      }
    ],
    related: ['codebase-diagram', 'audit', 'compare', 'reference']
  },

  /* 5. CODEBASE ONBOARDING, HEALTH & MIGRATION — ZH */
  {
    pairKey: 'onboarding-health',
    lang: 'zh-CN',
    kind: 'article',
    section: '核心工作流',
    keywords: '接手老代码库, 代码健康度热点, 架构重构评估, 技术债可视化, 可替代性平替',
    datePublished: LASTMOD,
    dateModified: LASTMOD,
    title: '接手陌生代码库：三透镜透视、健康度热点与平替规划',
    description: '如何利用 ArchRay 的拓扑、健康度热点与可替代性三大透镜快速摸底陌生或遗留代码库，区分实测与静态估算并安全规划组件迁移。',
    h1: '接手陌生代码库：健康度热点与平替规划指南',
    lead: '接手老项目最怕“只见框线不见病灶”。ArchRay 在同一份经过源码验证的图谱上叠加拓扑、健康度热点与可替代性三重视角，让交接摸底、重构排期与组件平替有据可依。',
    tldr: 'ArchRay 基于同一份 `.archray/graph.json` 提供三种分析透镜：**拓扑视角**（L0–L9 分层与核心链路 Flow）、**健康度视角**（可拖拽总览面板，严格区分实测值与 `≈` 估算值）以及**可替代性视角**（工作量/风险评估、拓扑 diff 预览与一键复制 AI 迁移 Prompt）。',
    crumbs: [{ label: '首页', href: '/zh/' }, { label: '指南', href: '/zh/guides/' }, { label: '接手仓库与热点平替' }],
    howTo: {
      name: '使用 ArchRay 三重透镜快速审查陌生代码库',
      totalTime: 'PT4M',
      steps: [
        { name: '用拓扑视角摸清分层与主链路', text: '先在 3D 空间全景厘清客户端、核心服务、异步/AI 侧翼、外部 SaaS 与存储底座，再按步骤高亮关键业务 Flow。' },
        { name: '切到健康度透镜定位风险热点', text: '查看总览评分与热点榜单，核对哪些指标属于源码实测（`measured`）、哪些属于静态估算（`≈`）。' },
        { name: '在可替代性透镜评估迁移成本', text: '点击高可替代模块（如自研鉴权或缓存），预览替换目标差异并复制迁移提示词交回 AI 执行重构。' }
      ]
    },
    blocks: [
      {
        id: 'three-lenses',
        heading: '1. 一份图谱数据，三种深度审查透镜',
        paragraphs: [
          '面对几万行陌生代码，研发通常要连续回答三个问题：“请求怎么流转？”、“哪里最脆弱耦合最重？”、“哪些三方或老组件值得平替？”。ArchRay 将三类答案统一收敛到一个文件内：'
        ],
        figure: FIG_HEALTH_ZH,
        table: {
          caption: 'ArchRay 三大核心分析透镜的观察重点与数据诚实边界。',
          headers: ['分析透镜', '核心呈现内容', '证据与诚实口径'],
          rows: [
            ['拓扑视角 (Topology)', 'L0–L9 十层空间分区、`+N` 子模块折叠、分步业务 Flow 高亮', '节点强制关联 `sourcePaths`，未证实关系隔离在未知项清单'],
            ['健康度热点 (Health)', '可拖拽健康度总览卡片、按层健康分布、严重/警告热点清单', { text: '严格区隔 `measured`（源码实测）与 `estimated`（UI 标注 `≈`）', strong: true }],
            ['可替代性 (Replaceability)', '高/中/低可替代评级、耦合点说明、开源平替/托管方案与拓扑 Diff', '仅在内存克隆视图中预览替换差异，绝不直接改动业务源码']
          ]
        }
      },
      {
        id: 'real-findings',
        heading: '2. 真实样本中被揪出的热点与安全隐患',
        paragraphs: [
          '正因为 AI 读的是具体实现文件而非 README 简介，健康度透镜能直观暴露藏在代码深处的结构隐患：'
        ],
        bullets: [
          'FreshMart `order.service.ts`（`6,200` 行，实测 `measured`）：被标为严重热点——订单服务在同步链路内直接耦合库存锁与支付扣款，极易成为吞吐瓶颈。',
          'FreshMart 推荐引擎与 Elasticsearch：分别因“每次请求实时算向量无缓存”及“3 节点集群利用率不足 15%”被标为 `warn` 警告。',
          'RealWorld Express API（`30b68e1`）实测：在审查 `Auth & JWT` 源码时直接捕获“环境变量 `JWT_SECRET` 缺失时回退到硬编码字面量 `superSecret`”的严重风险。'
        ]
      },
      {
        id: 'replaceability-migration',
        heading: '3. 预览平替方案并导出团队交接产物',
        paragraphs: [
          '在可替代性视角下，标注了 `alternatives` 的节点支持一键对比自托管开源方案（如 Redis → Valkey / Dragonfly、Passport → Keycloak）与托管 SaaS（如 Passport → Clerk），确认上下游影响后再复制迁移 Prompt：'
        ],
        figure: FIG_REPLACE_ZH,
        code: {
          label: '直达健康度 / 可替代性视图链接与本地按层切片命令',
          body: `# 通过 URL 参数直达沙盒指定透镜（支持中英文）：\nhttps://archray.dev/demo?locale=zh-CN&projection=3d&lens=health\nhttps://archray.dev/demo?locale=zh-CN&projection=3d&lens=replaceability\n\n# 本地仅保留服务与数据层并切换蓝图主题：\n./.archray/archray build .archray/graph.json --layers service,data --style blueprint --force`
        }
      }
    ],
    faqs: [
      {
        q: '为什么健康度总览旁边会出现 ≈ 符号？',
        a: 'ArchRay 严格把代码统计出的真实数值（`origin: "measured"`，如文件数、代码行数）与静态推导的复杂度/健康评分（`origin: "estimated"`，带 `≈` 前缀）分开标注，避免把静态评估误当成线上 APM 监控。'
      },
      {
        q: '点击“预览目标”对比 Clerk 或 Keycloak 会修改我的本地文件吗？',
        a: '完全不会。方案预览只在浏览器内存中对图谱副本执行安全 Patch 演算；确认方案可行后，再由你主动复制迁移 Prompt 发给 AI 编程助手修改代码。'
      },
      {
        q: '调好的视角、缩放与隐藏层怎么发给新同事交接？',
        a: '可在顶部工具栏导出 `view.json`（保存相机坐标、旋转角度、透镜与层筛选状态），或直接导出无裁切全画幅 PNG 与离线二维码海报。'
      }
    ],
    related: ['codebase-diagram', 'audit', 'compare', 'reference']
  },

  /* 6. CLAUDE CODE PLAYBOOK — EN */
  {
    pairKey: 'claude',
    lang: 'en',
    kind: 'article',
    section: 'AI Coding Agent Playbooks',
    keywords: 'Claude Code architecture diagram, /archray Claude Code skill, Claude Code codebase map, Claude Code slash command',
    datePublished: FIRST_PUBLISHED,
    dateModified: LASTMOD,
    title: 'Claude Code Architecture Diagram Guide (/archray Skill)',
    description: 'Install ArchRay into Claude Code to inspect repository source code and generate interactive 3D/2D offline HTML architecture maps via /archray.',
    h1: 'Claude Code Architecture Diagram Guide',
    lead: 'Turn Claude Code from a text-first coding assistant into an evidence-backed spatial architect with a single `/archray` slash command.',
    tldr: 'Install ArchRay targeting Claude Code once in your repo root (`sh -s -- . claude`), start a fresh Claude Code session, and run `/archray`. Claude reads real source files into `.archray/graph.json`, runs deterministic validation and ELK layout, and emits a zero-dependency `.archray/index.html` you can slice by layer (`/archray:frontend`, `/archray backend,data`) without re-scanning.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }, { label: 'Claude Code Architecture Diagram' }],
    howTo: {
      name: 'Generate an architecture diagram in Claude Code with ArchRay',
      totalTime: 'PT2M',
      steps: [
        { name: 'Install ArchRay with the claude host target', text: 'Run `install.sh` in your repository root with `. claude` to install `.claude/skills/archray/` and `.claude/commands/` alongside `.archray/tool`.' },
        { name: 'Open a fresh Claude Code session and run /archray', text: 'Restart or open a new Claude Code terminal so newly installed slash commands register, then type `/archray`.' },
        { name: 'Inspect slices, health hotspots, and export PNG/HTML', text: 'Open `.archray/index.html` locally in your browser or run layer slices such as `/archray frontend,backend` without re-analyzing source.' }
      ]
    },
    blocks: [
      {
        id: 'install',
        heading: '1. Install ArchRay for Claude Code',
        paragraphs: [
          'Run the self-contained installer from the root directory of the repository you want to map. Node.js 20+, `curl`, and `tar` are required (on Windows, use Git Bash or WSL). Application source code is never modified.'
        ],
        figure: FIG_PIPELINE_EN,
        code: {
          label: 'Run in target repository root',
          body: `${INSTALL_CMD_BASE}claude`
        },
        table: {
          caption: 'Files created inside the target repository when installing ArchRay for Claude Code.',
          headers: ['Artifact Created', 'Purpose', 'Source Code Touched?'],
          rows: [
            ['.claude/skills/archray/', 'Claude Code skill rules & v2 schema prompt', 'No'],
            ['.claude/commands/archray*.md', 'Slash presets (/archray, /archray:frontend, etc.)', 'No'],
            ['.archray/tool/ & .archray/archray', 'Self-contained CLI, ELK engine & viewer bundle', 'No'],
            ['.archray/graph.json & index.html', 'Generated graph facts & offline HTML (after /archray)', 'No']
          ]
        }
      },
      {
        id: 'commands',
        heading: '2. Available Claude Code Slash Commands',
        paragraphs: [
          'Open a new Claude Code session after installation so `.claude/commands/` is discovered cleanly. Type `/archray` for the full 10-layer map, or slice straight into specific subsystems once `.archray/graph.json` exists.'
        ],
        table: {
          caption: 'Claude Code slash commands and canonical L0–L9 layer mappings.',
          headers: ['Slash Command', 'Canonical Layers Highlighted', 'When to Use'],
          rows: [
            ['/archray or /archray:full', 'All present layers (L0–L9)', 'Initial full-repository onboarding & architecture review'],
            ['/archray:frontend', 'client (L0)', 'Web SPA/SSR, mobile, and desktop UI surfaces + 1-hop APIs'],
            ['/archray:backend', 'service + async (L3 + L4)', 'Core domain services, RPC handlers, queues & background workers'],
            ['/archray:data', 'data (L5)', 'PostgreSQL, Redis caches, search indices & object stores'],
            ['/archray:network', 'edge + gateway (L1 + L2)', 'CDN, WAF, reverse proxies & ingress gateway routing'],
            ['/archray:security', 'gateway (L2)', 'OAuth/OIDC auth boundaries, JWT guards & rate limiting'],
            ['/archray frontend,backend', 'Comma-separated custom combo', 'Trace end-to-end feature calls while dimming peripheral infra']
          ]
        }
      },
      {
        id: 'tips',
        heading: '3. Best Practices & Windows UTF-8 Reliability',
        paragraphs: [
          'Because Claude Code inspects real files before generating `.archray/graph.json`, results improve significantly when you verify two habits:'
        ],
        bullets: [
          'Always verify with `./.archray/archray doctor` if Claude cannot find the CLI binary after moving folders.',
          'On Windows PowerShell, avoid piping JSON through `Out-File` or `Set-Content` without UTF-8 encoding; ArchRay v0.6.0 guides Claude to use native UTF-8 file writes without BOM and automatically flags any accidental `?` placeholder corruption during `validate`.',
          'Re-style offline at zero LLM token cost: run `./.archray/archray build .archray/graph.json --style blueprint --lang en --force` in your terminal to switch between `tech`, `blueprint`, `glass`, and `paper` themes.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Do I have to re-install ArchRay for every repository?',
        a: 'Install once per target repository root so `.archray/` and `.claude/` stay scoped cleanly to that repo without polluting global Node modules or unrelated projects.'
      },
      {
        q: 'Why must I open a new Claude Code session after running install.sh?',
        a: 'Claude Code scans `.claude/commands/` and skills when starting a session. Opening a fresh session guarantees `/archray` and its preset variants appear in autocomplete.'
      },
      {
        q: 'Does `/archray frontend,data` re-read the entire codebase with tokens?',
        a: 'Once `.archray/graph.json` is built, slicing layers runs deterministically in seconds through `./.archray/archray build --layers ...`—no extra full-repo re-scan required.'
      },
      {
        q: 'How do I remove ArchRay from a repository cleanly?',
        a: 'Run `./.archray/archray uninstall --dry-run` to inspect all host files to remove, then `uninstall` (keeps your generated maps) or `uninstall --purge` (removes `.archray/` completely).'
      }
    ],
    related: ['codebase-diagram', 'compare', 'cursor', 'audit']
  },

  /* 6. CLAUDE CODE PLAYBOOK — ZH */
  {
    pairKey: 'claude',
    lang: 'zh-CN',
    kind: 'article',
    section: 'AI 宿主教程',
    keywords: 'Claude Code 架构图, /archray, Claude Code Skill, 代码库可视化教程',
    datePublished: FIRST_PUBLISHED,
    dateModified: LASTMOD,
    title: 'Claude Code 生成 3D 架构图实战教程（/archray）',
    description: '在 Claude Code 中一键安装 ArchRay Skill 与斜杠命令，读取真实仓库源码并生成带文件行号证据、支持 L0–L9 分层切片的离线 3D 架构图。',
    h1: 'Claude Code 生成 3D 架构图实战教程',
    lead: '在仓库根目录安装一次 ArchRay，让 Claude Code 从纯文本问答升级为“先读真实源码证据、再生成可旋转立体架构图”的工程助手。',
    tldr: '在项目根目录运行针对 `claude` 的 `install.sh` 安装脚本后，重开一次 Claude Code 会话输入 `/archray`，Claude 会核查仓库代码、写入带源码证据的 `.archray/graph.json`，再由确定性引擎构建零依赖的 `.archray/index.html` 单文件视图。后续可通过 `/archray:frontend` 或 `/archray frontend,data` 秒级按层切片。',
    crumbs: [{ label: '首页', href: '/zh/' }, { label: '指南', href: '/zh/guides/' }, { label: 'Claude Code 教程' }],
    howTo: {
      name: '在 Claude Code 中使用 ArchRay 生成架构图',
      totalTime: 'PT2M',
      steps: [
        { name: '安装 claude 宿主集成', text: '在目标项目根目录执行 `install.sh`（参数为 `. claude`），自动部署 `.claude/skills/archray/`、`.claude/commands/` 与 `.archray/tool`。' },
        { name: '重开 Claude Code 会话并执行 /archray', text: '开启全新终端会话使命令列表生效，输入 `/archray` 触发源码架构审查与构建。' },
        { name: '离线打开并按层切片探索', text: '双击打开 `.archray/index.html`，或使用 `/archray:backend`、`/archray frontend,data` 组合聚焦关键链路。' }
      ]
    },
    blocks: [
      {
        id: 'install',
        heading: '1. 一键安装到 Claude Code 仓库目录',
        paragraphs: [
          '在目标仓库根目录执行下方命令（需 Node.js 20+、`curl` 与 `tar`；Windows 用户建议在 Git Bash 或 WSL 内执行）。整个过程完全隔离在 `.archray/` 与 `.claude/` 目录，不会修改一行应用业务源码。'
        ],
        figure: FIG_PIPELINE_ZH,
        code: {
          label: '在目标项目根目录运行',
          body: `${INSTALL_CMD_BASE}claude`
        },
        table: {
          caption: '为 Claude Code 安装 ArchRay 时写入仓库的文件清单。',
          headers: ['写入文件/目录', '作用说明', '修改业务源码？'],
          rows: [
            ['.claude/skills/archray/', 'Claude Code Skill 规范与 v2 Schema 约束', '否'],
            ['.claude/commands/archray*.md', '预置斜杠命令（/archray、/archray:frontend 等）', '否'],
            ['.archray/tool/ 与 .archray/archray', '离线 CLI 封装、ELK 排版引擎与前端查看器', '否'],
            ['.archray/graph.json 与 index.html', '执行 /archray 后生成的语义图与离线单文件图谱', '否']
          ]
        }
      },
      {
        id: 'commands',
        heading: '2. 常用 Claude Code 斜杠命令速查',
        paragraphs: [
          '安装完毕请重启或新开一个 Claude Code 会话以确保命令清单被加载。首次全库分析只需跑一次 `/archray`，后续切层无需浪费 Token 重新扫描整库。'
        ],
        table: {
          caption: 'Claude Code 预置斜杠命令与对应的 L0–L9 架构层范围。',
          headers: ['斜杠命令', '高亮涵盖层', '适用研发场景'],
          rows: [
            ['/archray 或 /archray:full', '全部存在的层 (L0–L9)', '新接手项目全景摸底、全栈架构评审'],
            ['/archray:frontend', 'client (L0)', '排查前端页面、移动客户端及一跳直连接口'],
            ['/archray:backend', 'service + async (L3 + L4)', '聚焦核心领域服务、RPC 链路与异步队列'],
            ['/archray:data', 'data (L5)', '数据库扇入分析、Redis 缓存与对象存储依赖'],
            ['/archray:network', 'edge + gateway (L1 + L2)', 'CDN、WAF 与反向代理入口流量汇聚审查'],
            ['/archray:security', 'gateway (L2)', 'OAuth/OIDC 鉴权、JWT 校验与限流边界审计'],
            ['/archray frontend,backend', '逗号拼接多层自由组合', '前后端联调，其它基础设施层保留半透明上下文']
          ]
        }
      },
      {
        id: 'best-practices',
        heading: '3. 工程最佳实践与无损升级',
        paragraphs: [
          '为了确保生成质量与团队协作效率，推荐搭配以下命令习惯：'
        ],
        bullets: [
          '零 Token 切换视觉皮肤：已在本地生成 `graph.json` 后，可直接执行 `./.archray/archray build .archray/graph.json --style blueprint --lang zh-CN --force` 秒换蓝图、极光玻璃或纸质风格。',
          '排查问号乱码问题（v0.6.0+）：Windows 用户已内置 UTF-8 无 BOM 强制校验与 GB18030/UTF-16 解码兜底，避免旧版 PowerShell 重定向导致的中文变成 `???`。',
          '保留成果安全升级：执行 `./.archray/archray update` 会通过 SHA-256 校验更新工具链，完整保留你原有的 `graph.json`、`view.json` 与导出页面。'
        ]
      }
    ],
    faqs: [
      {
        q: '为什么刚跑完 install.sh，在原有 Claude 会话里输入 /archray 没提示？',
        a: 'Claude Code 会在会话启动时索引 `.claude/commands/` 与 skills。重开一次 Claude Code 会话即可在斜杠菜单看到 `/archray` 及所有分层预设命令。'
      },
      {
        q: '切换 `/archray:data` 或更换风格会重新消耗大模型读取全库吗？',
        a: '不会。语义事实一旦写入 `.archray/graph.json`，按层过滤和样式重构全部由本地 CLI 确定性引擎秒级重渲染完成。'
      },
      {
        q: '双语仓库的中英文切换只翻译层名不翻译模块怎么办？',
        a: 'v0.6.0 Skill 已强化双语字段覆盖率检查；如发现缺漏，只需让 Claude 对照 `meta.locales` 补全 nodes/edges/flows 的双语对象并重新 `validate` + `build` 即可。'
      },
      {
        q: '不再需要时如何彻底清除 ArchRay？',
        a: '先执行 `./.archray/archray uninstall --dry-run` 预览清理清单，确认后运行 `uninstall` 保留图谱产物，或加 `--purge` 连同 `.archray` 目录一并清除。'
      }
    ],
    related: ['codebase-diagram', 'compare', 'cursor', 'audit']
  },

  /* 7. CURSOR PLAYBOOK — EN */
  {
    pairKey: 'cursor',
    lang: 'en',
    kind: 'article',
    section: 'AI Coding Agent Playbooks',
    keywords: 'Cursor codebase visualization, Cursor architecture diagram, .cursor/rules archray.mdc, Cursor Composer map',
    datePublished: FIRST_PUBLISHED,
    dateModified: LASTMOD,
    title: 'Cursor Codebase Visualization Guide (ArchRay)',
    description: 'Add ArchRay to Cursor via .cursor/rules and slash commands to map unfamiliar repositories into interactive 3D/2D architecture diagrams with source citations.',
    h1: 'Cursor Codebase Visualization Guide',
    lead: 'Give Cursor Composer and Agent a deterministic architecture lens: map real modules, inspect coupling hotspots, and export shareable offline HTML maps.',
    tldr: 'Install ArchRay with `sh -s -- . cursor` to add `.cursor/rules/archray.mdc` and slash commands (`/archray`, `/archray-frontend`, `/archray-backend`, `/archray-data`). When triggered in a fresh Cursor Agent session, Cursor extracts verified repository facts into `.archray/graph.json` and builds a self-contained 3D/2D `.archray/index.html` viewer.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }, { label: 'Cursor Codebase Visualization' }],
    howTo: {
      name: 'Visualize a codebase inside Cursor using ArchRay',
      totalTime: 'PT2M',
      steps: [
        { name: 'Install the Cursor host integration', text: 'Run `install.sh` with `. cursor` (or `. claude,cursor`) from the repository root.' },
        { name: 'Start a new Cursor chat/Agent session and run /archray', text: 'Use `/archray` or ask Cursor in natural language: "Use archray to inspect source code and build a 3D map".' },
        { name: 'Inspect 3D Spatial Atrium or 2D Bento view offline', text: 'Open `.archray/index.html` directly or re-slice layers using `./.archray/archray build --layers ...`.' }
      ]
    },
    blocks: [
      {
        id: 'setup',
        heading: '1. Install ArchRay Rules & Commands in Cursor',
        paragraphs: [
          'Running the bootstrap script with `cursor` (or `claude,cursor` if your team uses both) drops a dedicated Cursor rule file alongside isolated CLI binaries in `.archray/tool`.'
        ],
        figure: FIG_2D_EN,
        code: {
          label: 'Install for Cursor (or multi-host claude,cursor)',
          body: `${INSTALL_CMD_BASE}cursor\n# Using multiple hosts in one repo:\n${INSTALL_CMD_BASE}claude,cursor`
        },
        table: {
          caption: 'Host integration files installed for Cursor repositories.',
          headers: ['Host File / Folder', 'What It Provides Inside Cursor'],
          rows: [
            ['.cursor/rules/archray.mdc', 'Always-available project rule guiding Cursor Agent to read real files & produce Graph v2 JSON'],
            ['.cursor/commands/archray*.md', 'Slash command entry `/archray` plus layer variants (`/archray-frontend`, `/archray-backend`, `/archray-data`)'],
            ['.archray/tool/schema/graph.schema.json', 'TypeBox JSON schema ensuring every generated node, edge, and flow is valid']
          ]
        }
      },
      {
        id: 'workflow',
        heading: '2. Cursor Prompts & Deterministic Slicing Workflow',
        paragraphs: [
          'Notice Cursor separates preset commands with a hyphen (`/archray-frontend`) rather than a colon, or accepts natural language requests anywhere in Agent mode because `.cursor/rules/archray.mdc` stays indexed inside the workspace.'
        ],
        code: {
          label: 'Trigger inside Cursor Agent / Chat & re-slice locally',
          body: `# Full system discovery in Cursor chat:\n/archray\n\n# Focused frontend slice in Cursor:\n/archray-frontend\n\n# Instant offline re-theme or custom cross-layer combo via terminal:\n./.archray/archray build .archray/graph.json --layers frontend,gateway,data --style glass --force --no-open`
        }
      },
      {
        id: 'why-cursor-users',
        heading: '3. Why Cursor Teams Pair Composer with ArchRay',
        paragraphs: [
          'During refactors or onboarding onto monorepos, raw chat summaries scroll out of context quickly. ArchRay anchors every module to real `sourcePaths` and surfaces replaceability trade-offs right beside the 3D diagram:'
        ],
        bullets: [
          'Inspect health hotspots (e.g., 6,200-LOC sync locks or hardcoded fallback secrets) visually rather than hunting across grep tabs.',
          'Preview drop-in or managed service replacements and copy ready-to-paste migration prompts back into Cursor Composer.',
          'Share an interactive `.archray/index.html` or unclipped PNG in Slack/Confluence with colleagues who do not have Cursor open.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Can Claude Code and Cursor share the same .archray installation?',
        a: 'Yes. Install with `sh -s -- . claude,cursor` (or `--agent all`). Both hosts write into `.archray/graph.json` using identical Graph v2 semantics and share `.archray/tool`.'
      },
      {
        q: 'Does ArchRay add external MCP servers or slow down Cursor indexing?',
        a: 'No MCP background server is needed. `.cursor/rules/archray.mdc` is lightweight Markdown and the viewer CLI only runs when building or validating `.archray/graph.json`.'
      },
      {
        q: 'What if `/archray-frontend` runs on a backend-only repository without a client layer?',
        a: 'ArchRay preset instructions fall back cleanly to the layers that actually exist in `.archray/graph.json` and explain which requested layer is absent.'
      }
    ],
    related: ['onboarding-health', 'claude', 'compare', 'reference']
  },

  /* 7. CURSOR PLAYBOOK — ZH */
  {
    pairKey: 'cursor',
    lang: 'zh-CN',
    kind: 'article',
    section: 'AI 宿主教程',
    keywords: 'Cursor 代码可视化, Cursor 生成架构图, .cursor/rules archray.mdc, Cursor 代码库分析',
    datePublished: FIRST_PUBLISHED,
    dateModified: LASTMOD,
    title: 'Cursor 代码库空间可视化指南（ArchRay 集成实战）',
    description: '在 Cursor 中安装 ArchRay 的 .cursor/rules 规则与斜杠指令，让 Agent 基于源码证据构建 3D 立体与 2D Bento 离线架构图。',
    h1: 'Cursor 代码库空间可视化指南',
    lead: '给 Cursor Composer 和 Agent 装上一副“空间架构透视镜”：直读代码依赖、标出耦合热点、并导出可脱离 IDE 分享的单文件交互架构图。',
    tldr: '在仓库根目录执行 `sh -s -- . cursor`，会自动写入 `.cursor/rules/archray.mdc` 与斜杠命令（`/archray`、`/archray-frontend`、`/archray-backend`、`/archray-data`）。新开 Cursor 会话触发后，即可生成带源码依据的 `.archray/graph.json` 与离线 3D/2D `.archray/index.html`。',
    crumbs: [{ label: '首页', href: '/zh/' }, { label: '指南', href: '/zh/guides/' }, { label: 'Cursor 可视化教程' }],
    howTo: {
      name: '在 Cursor 中配置 ArchRay 可视化仓库架构',
      totalTime: 'PT2M',
      steps: [
        { name: '安装 Cursor 宿主规则与命令', text: '在项目根目录运行 `install.sh`，参数传入 `. cursor`（或 `. claude,cursor` 团队双宿主）。' },
        { name: '在 Cursor Agent 对话中输入 /archray', text: '使用 `/archray` 或直接说“用 archray 检查源码并生成 3D 架构图”。' },
        { name: '打开离线视图或按层快速过滤', text: '浏览器打开 `.archray/index.html`，或运行 `./.archray/archray build --layers ...` 切换分层与样式。' }
      ]
    },
    blocks: [
      {
        id: 'setup',
        heading: '1. 一键写入 Cursor 规则与快捷命令',
        paragraphs: [
          '如果团队成员混用 Claude Code 和 Cursor，安装时可直接用逗号拼接（`claude,cursor`），两套宿主共用同一份 `.archray/tool` 与语义规范：'
        ],
        figure: FIG_2D_ZH,
        code: {
          label: '安装 Cursor（或 Claude + Cursor 协同）',
          body: `${INSTALL_CMD_BASE}cursor\n# 多宿主共用一份仓库图谱：\n${INSTALL_CMD_BASE}claude,cursor`
        },
        table: {
          caption: '为 Cursor 安装 ArchRay 后生成的宿主页与 Schema 文件清单。',
          headers: ['写入宿主路径', '在 Cursor 中的作用'],
          rows: [
            ['.cursor/rules/archray.mdc', '持久化工程规则，规范 Agent 先核验真实源码再写入 Graph v2 JSON'],
            ['.cursor/commands/archray*.md', '提供 `/archray` 与分层短命令（`/archray-frontend`、`/archray-backend`、`/archray-data`）'],
            ['.archray/tool/schema/graph.schema.json', 'TypeBox 强校验契约，彻底拦截无效节点、断边和坐标幻觉']
          ]
        }
      },
      {
        id: 'workflow',
        heading: '2. Cursor 触发语法与局部切片工作流',
        paragraphs: [
          '注意 Cursor 预置命令使用短横线连接（如 `/archray-frontend`）；也可直接在 Composer / Agent 里用中文自然语言触发，因为 `.cursor/rules/archray.mdc` 已纳入工作区规则：'
        ],
        code: {
          label: '在 Cursor 中触发与本地终端秒切皮肤',
          body: `# 在 Cursor 对话框输入：\n/archray\n\n# 只审视前端及其一跳关联接口：\n/archray-frontend\n\n# 零 Token 消耗切换极光玻璃（Glass）主题与跨层切片：\n./.archray/archray build .archray/graph.json --layers frontend,gateway,data --style glass --force --no-open`
        }
      },
      {
        id: 'why-cursor',
        heading: '3. 为什么 Cursor 重度用户喜欢配合 ArchRay？',
        paragraphs: [
          '重构老项目或跨模块排错时，纯文本对话很快会被上下滚动淹没。ArchRay 为 Cursor 补充了持久化空间地图：'
        ],
        bullets: [
          '直观定位热点：用健康度视图把 6,200 行同步锁或硬编码密钥风险直接亮在模块卡片上，不必来回翻 grep 标签页。',
          '平替方案直连 Composer：在可替代性面板比较完工作量与风险后，直接把迁移 Prompt 复制回 Cursor 让 Agent 执行改动。',
          '跨部门无障碍分享：导出 `.archray/index.html` 或高清整图 PNG 发给产品、运维或未打开 Cursor 的同事。'
        ]
      }
    ],
    faqs: [
      {
        q: 'Claude Code 和 Cursor 可以在同一个仓库共存吗？',
        a: '可以。安装时传入 `claude,cursor` 或 `all`，两者生成和消费同一份 `.archray/graph.json`，图谱格式完全通用。'
      },
      {
        q: 'ArchRay 会拖慢 Cursor 的代码库索引或常驻后台进程吗？',
        a: '不会。ArchRay 不需要启动常驻 MCP Server，规则文件只是轻量 Markdown，CLI 仅在构建或校验图谱时按需执行毫秒级计算。'
      },
      {
        q: '纯后端仓库执行 `/archray-frontend` 会直接报错中断吗？',
        a: '不会卡死。预设指令检测到仓库缺少对应层时，会自动回退到真实存在的层重建图谱，并向你说明哪些层在当前项目不存在。'
      }
    ],
    related: ['onboarding-health', 'claude', 'compare', 'reference']
  },

  /* 8. CODEX, PI & ANTIGRAVITY PLAYBOOK — EN */
  {
    pairKey: 'multi-host',
    lang: 'en',
    kind: 'article',
    section: 'AI Coding Agent Playbooks',
    keywords: 'Codex architecture diagram, $archray Codex skill, Pi /skill:archray, Antigravity architecture map',
    datePublished: FIRST_PUBLISHED,
    dateModified: LASTMOD,
    title: 'Codex, Pi & Antigravity Architecture Guide (ArchRay)',
    description: 'Configure ArchRay across OpenAI Codex ($archray), Pi (/skill:archray), and Antigravity agent skills with one unified installer.',
    h1: 'Codex, Pi & Antigravity Integration Guide',
    lead: 'Standardize codebase architecture maps across engineering teams using OpenAI Codex, Pi, Antigravity, Claude Code, and Cursor with one self-contained `.archray/` installation.',
    tldr: 'Pass `codex`, `pi`, `antigravity`, or `all` to `install.sh`. ArchRay writes native host adapters (`.agents/skills/archray/SKILL.md` for Codex & Pi, `.pi/prompts/` for Pi, and `.agent/skills/archray/` for Antigravity) while keeping `.archray/graph.json`, `doctor`, `update`, and `uninstall` identical across every tool.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }, { label: 'Codex, Pi & Antigravity' }],
    howTo: {
      name: 'Configure ArchRay across Codex, Pi, and Antigravity',
      totalTime: 'PT2M',
      steps: [
        { name: 'Install multi-host adapters in repo root', text: 'Run `install.sh` with `. codex,pi,antigravity` or `. all` to write native skill and prompt files for every host.' },
        { name: 'Trigger ArchRay in your chosen coding agent', text: 'Run `$archray` in Codex, `/archray` or `/skill:archray` in Pi, or invoke the `archray` skill in Antigravity.' },
        { name: 'Maintain offline with update and uninstall', text: 'Use `./.archray/archray update --check` and `update` to upgrade tools cleanly while preserving `graph.json` and `view.json`.' }
      ]
    },
    blocks: [
      {
        id: 'hosts',
        heading: '1. Native Triggers & File Paths Across 5 Hosts',
        paragraphs: [
          'Each AI coding environment expects skills and prompts in its own convention. ArchRay installs clean, non-overlapping files for whichever hosts your team specifies:'
        ],
        figure: FIG_PIPELINE_EN,
        table: {
          caption: 'Multi-host install arguments, session triggers, adapter paths, and verification status.',
          headers: ['AI Coding Host', 'Installer Flag', 'Session Trigger', 'Adapter Files Written', 'Verification Status'],
          rows: [
            ['Codex', 'codex', '$archray or /skills', '.agents/skills/archray/SKILL.md', 'Matches Codex .agents/skills spec'],
            ['Pi', 'pi', '/archray, /archray-frontend, /skill:archray', '.agents/skills/archray/ & .pi/prompts/', 'Live-verified via `pi --mode rpc get_commands` (7 prompts + skill)'],
            ['Antigravity', 'antigravity', '/archray or Skill trigger', '.agent/skills/archray/ & .agent/commands/', 'File layout verified (.agent/commands depends on host version)'],
            ['Claude Code', 'claude', '/archray, /archray:frontend', '.claude/skills/archray/ & .claude/commands/', 'File layout & command format verified'],
            ['Cursor', 'cursor', '/archray, /archray-frontend', '.cursor/rules/archray.mdc & .cursor/commands/', 'File layout & MDC rule format verified']
          ]
        }
      },
      {
        id: 'install',
        heading: '2. Single-Host or Team-Wide (`all`) Install',
        paragraphs: [
          'Target one host, a comma-separated list, or `all` in the repository root. All binaries and schemas remain isolated in `.archray/tool` (with `tool/` automatically added to `.archray/.gitignore`).'
        ],
        code: {
          label: 'Install Codex, Pi, Antigravity, or all 5 hosts',
          body: `# Install a specific subset:\n${INSTALL_CMD_BASE}codex\n${INSTALL_CMD_BASE}codex,pi,antigravity\n\n# Or install all five supported hosts at once:\n${INSTALL_CMD_BASE}all`
        }
      },
      {
        id: 'maint',
        heading: '3. Self-Contained Maintenance: Doctor, Update & Uninstall',
        paragraphs: [
          'Every ArchRay installation ships `.archray/archray` (and `.archray\\archray.cmd` on Windows) so teams never pollute global npm bins:'
        ],
        code: {
          label: 'In-repo maintenance commands',
          body: `./.archray/archray doctor              # Verify Node 20+, schemas, and 167 brand icons\n./.archray/archray update --check      # Read-only release version check\n./.archray/archray update              # SHA-256 verified update (keeps graph/view/HTML)\n\n./.archray/archray uninstall --dry-run # Preview exact files to remove\n./.archray/archray uninstall           # Remove tool & adapters, keep generated maps\n./.archray/archray uninstall --purge   # Remove .archray/ completely`
        }
      }
    ],
    faqs: [
      {
        q: 'How do I invoke ArchRay inside Codex CLI or Codex IDE?',
        a: 'Open a new Codex session inside the repository root and type `$archray` or open `/skills` and pick `archray`. Codex automatically follows `.agents/skills/archray/SKILL.md`.'
      },
      {
        q: 'Does Pi support layer preset prompts out of the box?',
        a: 'Yes. Installing with `pi` adds prompt templates under `.pi/prompts/` alongside `.agents/skills/archray/` so both `/archray` and `/skill:archray` work cleanly—verified via `pi --mode rpc get_commands`.'
      },
      {
        q: 'Will running update overwrite my curated graph.json or view.json?',
        a: 'No. Both `update` and default `uninstall` preserve `.archray/graph.json`, `view.json`, and your built `index.html`. Only `uninstall --purge` deletes user-generated maps.'
      },
      {
        q: 'Can I still build views manually from existing JSON without an AI host?',
        a: 'Yes. Once `.archray/graph.json` exists, run `./.archray/archray validate` and `./.archray/archray build` directly offline with zero AI agent or network connection.'
      }
    ],
    related: ['codebase-diagram', 'compare', 'claude', 'changelog']
  },

  /* 8. CODEX, PI & ANTIGRAVITY PLAYBOOK — ZH */
  {
    pairKey: 'multi-host',
    lang: 'zh-CN',
    kind: 'article',
    section: 'AI 宿主教程',
    keywords: 'Codex 架构图, $archray Codex, Pi /skill:archray, Antigravity Skill 教程',
    datePublished: FIRST_PUBLISHED,
    dateModified: LASTMOD,
    title: 'Codex、Pi 与 Antigravity 多 AI 宿主接入指南',
    description: '一文掌握 OpenAI Codex（$archray）、Pi（/skill:archray）与 Antigravity 的 ArchRay 安装部署、SHA-256 在线检查更新与安全卸载命令。',
    h1: 'Codex、Pi 与 Antigravity 集成指南',
    lead: '当团队同时使用 Codex CLI、Pi、Antigravity、Claude Code 与 Cursor 时，ArchRay 用统一安装器让所有宿主生成完全一致的 Graph v2 立体架构图。',
    tldr: '运行 `install.sh` 时传入 `codex`、`pi`、`antigravity` 或 `all`，即可按各助手规范写入原生入口（Codex 用 `$archray` 或 `/skills`，Pi 用 `/archray` 或 `/skill:archray`，Antigravity 自动发现 `.agent/skills/archray/`），全员共享同一份 `.archray/graph.json` 规范。',
    crumbs: [{ label: '首页', href: '/zh/' }, { label: '指南', href: '/zh/guides/' }, { label: 'Codex / Pi / Antigravity' }],
    howTo: {
      name: '为 Codex、Pi 与 Antigravity 部署 ArchRay 多宿主支持',
      totalTime: 'PT2M',
      steps: [
        { name: '执行多宿主统一安装', text: '在仓库根目录传入 `. codex,pi,antigravity` 或 `. all`，自动写入各宿主的 Skill 与命令入口。' },
        { name: '在对应 AI 助手内触发建图', text: 'Codex 输入 `$archray`，Pi 输入 `/archray` 或 `/skill:archray`，Antigravity 按 Skill 或命令触发。' },
        { name: '使用项目内 CLI 升级与卸载', text: '通过 `./.archray/archray update` 安全更新工具链，图谱产物默认完整保留。' }
      ]
    },
    blocks: [
      {
        id: 'hosts',
        heading: '1. 五大 AI 宿主触发语法、路径与实测口径',
        paragraphs: [
          '不同编程助手读取技能与命令的目录约定不同，ArchRay 安装器已全部自动适配，并在文档中如实标注本轮实机验证范围：'
        ],
        figure: FIG_PIPELINE_ZH,
        table: {
          caption: '五大 AI 编程宿主的安装参数、触发入口、写入路径与实测状态。',
          headers: ['AI 宿主', '安装参数', '会话触发命令', '写入宿主路径', '验证口径'],
          rows: [
            ['Codex', 'codex', '$archray 或 /skills', '.agents/skills/archray/SKILL.md', '对齐官方 .agents/skills 规范'],
            ['Pi', 'pi', '/archray、/archray-frontend、/skill:archray', '.agents/skills/archray/ 与 .pi/prompts/', '实机验证：`pi --mode rpc get_commands` 列出全部 7 个 prompt 与 skill'],
            ['Antigravity', 'antigravity', '/archray 或自动 Skill 匹配', '.agent/skills/archray/ 与 .agent/commands/', '文件布局已验（命令目录随宿主版本而定）'],
            ['Claude Code', 'claude', '/archray、/archray:frontend', '.claude/skills/archray/ 与 .claude/commands/', '文件布局与命令格式已验'],
            ['Cursor', 'cursor', '/archray、/archray-frontend', '.cursor/rules/archray.mdc 与 .cursor/commands/', '文件布局与规则格式已验']
          ]
        }
      },
      {
        id: 'install',
        heading: '2. 单独安装或全宿主一键部署',
        paragraphs: [
          '支持单宿主安装、逗号多选安装，或传入 `all` 一次性为所有五大助手部署适配器：'
        ],
        code: {
          label: '安装 Codex / Pi / Antigravity / 全宿主',
          body: `# 指定单一或多宿主：\n${INSTALL_CMD_BASE}codex\n${INSTALL_CMD_BASE}codex,pi,antigravity\n\n# 全宿主一次安装：\n${INSTALL_CMD_BASE}all`
        }
      },
      {
        id: 'maint',
        heading: '3. 自包含检查更新、SHA-256 升级与卸载',
        paragraphs: [
          '从 v0.5.0 起，项目内 `.archray/archray`（Windows 下生成 `.archray\\archray.cmd`）内置完整维护命令，升级和默认卸载均保留用户的架构成果：'
        ],
        code: {
          label: '项目内维护指令（不污染全局 Node）',
          body: `./.archray/archray update --check   # 只读检查最新 Release，不改动文件\n./.archray/archray update           # 校验 SHA-256 并升级 CLI/Skill（保留 graph/view/HTML）\n\n./.archray/archray uninstall --dry-run  # 预览将被删除的适配器清单\n./.archray/archray uninstall            # 移除工具和宿主配置（保留已有图谱）\n./.archray/archray uninstall --purge    # 连同 .archray/ 产物一并彻底清除`
        }
      }
    ],
    faqs: [
      {
        q: '在 Codex 里输入 /archray 没反应怎么办？',
        a: 'Codex 原生技能调用使用 `$archray` 前缀或运行 `/skills` 选择 `archray`，也可直接用自然语言“使用 archray Skill 检查源码并构建架构图”。'
      },
      {
        q: 'Antigravity 如何触发 ArchRay？',
        a: '安装参数使用 `antigravity` 会写入 `.agent/skills/archray/` 与 `.agent/commands/`，重开会话即可按命令或 Skill 描述触发。'
      },
      {
        q: '执行 update 会覆盖我辛辛苦苦标注的 graph.json 吗？',
        a: '绝对不会。`update` 只更新工具链、Skill 与查看器模板，严格保留 `.archray/graph.json`、`view.json` 与 `index.html`。'
      },
      {
        q: 'v0.4 或更早版本如何升级到 v0.6.0？',
        a: 'v0.4.0 及更早版本尚未内置自升级命令，只需在项目根目录重新运行一次最新版 `install.sh`（可带 `. auto --force` 参数），之后即可永久享受 `.archray/archray update`。'
      }
    ],
    related: ['codebase-diagram', 'compare', 'claude', 'changelog']
  },

  /* 9. OFFLINE AUDIT & BENCHMARKS — EN */
  {
    pairKey: 'audit',
    lang: 'en',
    kind: 'article',
    section: 'Engineering & Privacy',
    keywords: 'offline architecture diagram, monorepo visualization benchmark, cal.com architecture, zero upload codebase audit, Windows UTF-8 BOM',
    datePublished: FIRST_PUBLISHED,
    dateModified: LASTMOD,
    title: 'Offline Codebase Architecture Audit & Benchmarks',
    description: 'How ArchRay maps 7,712-file monorepos (cal.com in 196ms) fully offline with zero source upload, measured vs estimate labels, and Windows UTF-8 safety.',
    h1: 'Offline Codebase Architecture Audit & Real Benchmarks',
    lead: 'Inspecting enterprise repositories requires two non-negotiable guarantees: private source never touches external diagram servers, and large monorepos do not collapse into unreadable spiderwebs.',
    tldr: 'ArchRay runs layout and single-file HTML compilation 100% locally inside `.archray/tool` with zero telemetry and zero code upload. On the real `calcom/cal.com` monorepo (7,712 tracked files), ArchRay distilled 33 architectural modules and 75 edges across 7 layers in a 196ms ELK layout, separating `measured` facts from `≈` estimates and enforcing UTF-8 without BOM.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }, { label: 'Offline Audit & Benchmarks' }],
    blocks: [
      {
        id: 'benchmarks',
        heading: '1. Measured Real-Repository Benchmarks',
        paragraphs: [
          'Every benchmark below was tested against real repository code rather than synthetic toy stubs. Dense clusters auto-collapse with `+N` badges at overview zoom and expand on demand:'
        ],
        figure: FIG_HEALTH_EN,
        table: {
          caption: 'Real repository scale, ELK layout speed, and verified architectural findings.',
          headers: ['Repository Tested', 'Scale & Modules', 'Layout & Build Performance', 'Verified Findings Highlight'],
          rows: [
            ['calcom/cal.com (commit ae027bb)', '7,712 tracked files → 33 modules · 75 edges · 7 layers', { text: '196ms Node ELK computeLayout · 240ms scene · 60fps orbit', strong: true }, 'Dense subpackages collapsed cleanly (+N) with ~17.1 MB JS heap'],
            ['FreshMart Commerce (Live Sandbox)', '16 modules · 19 edges · 5 layers · 1 Checkout flow', 'Instant local single-file HTML', 'Identifies 6.2k LOC order lock hotspot & Passport → Clerk migration scenario'],
            ['nextjs/saas-starter & RealWorld', '43–49 source files', '0.03s CLI build · 2.1 MB HTML', 'Maps App Router, Prisma & Stripe flows; flags JWT_SECRET fallback risk'],
            ['sindresorhus/p-limit (a8a6fbe)', '10 modules · 14 edges · 3 flows', '0.03s validate · 0.04s build', 'Confirms ArchRay works cleanly on focused libraries without web layers']
          ]
        }
      },
      {
        id: 'security',
        heading: '2. Zero-Upload Privacy Boundary',
        paragraphs: [
          'Traditional SaaS diagram tools upload repository metadata or prompt payloads to hosted web renderers before returning SVG screenshots. ArchRay keeps the entire rendering pipeline offline:'
        ],
        bullets: [
          'Zero telemetry & zero SaaS backend: archray.dev hosts only static marketing pages, documentation, schemas, and the FreshMart sandbox.',
          'Your AI coding session only reads files you authorize under your existing model provider policy.',
          '`.archray/index.html` embeds React, the 3D spatial & 2D Bento renderers, 167 vector tech logos, and the QR poster generator in one portable file that works over `file://` in air-gapped environments.',
          'Only explicit `./.archray/archray update` queries GitHub Releases read-only to check `latest.json` and verify SHA-256 (rejecting HTTPS-to-HTTP downgrade redirects).'
        ]
      },
      {
        id: 'provenance',
        heading: '3. Measured Facts vs ≈ Static Estimates & UTF-8 Safety',
        paragraphs: [
          'ArchRay forbids presenting guessed LLM numbers as live production telemetry. Schema fields explicitly annotate each metric’s `origin` (`measured` vs `estimated`, rendered with an `≈` indicator in the UI).',
          'Starting in v0.6.0, ArchRay also hardens cross-platform CJK reliability: CLI validation detects `?` placeholder or `U+FFFD` replacement character corruption, supports decoding GB18030 and UTF-16 inputs cleanly, and requires UTF-8 without BOM output when coding agents write `.archray/graph.json` on Windows.'
        ],
        code: {
          label: 'Audit & export commands after AI graph generation',
          body: `./.archray/archray validate .archray/graph.json\n./.archray/archray build .archray/graph.json --force --no-open\n# Open .archray/index.html -> Export unclipped full-bounds PNG (2x, 9000px cap) or offline QR poster`
        }
      }
    ],
    faqs: [
      {
        q: 'Does ArchRay replace APM tools like Datadog, OpenTelemetry, or Prometheus?',
        a: 'No. ArchRay explicitly distinguishes static repository evidence from runtime monitoring. It inspects repository architecture, file dependencies, and migration options without deploying runtime agents.'
      },
      {
        q: 'Why does the Health Overview panel distinguish measured vs ≈ metrics?',
        a: 'Exact values counted directly from files (like module file count or measured LOC) show verbatim; inferred or sampled complexity/risk heuristics display an `≈` prefix and provenance note so engineers know what to verify.'
      },
      {
        q: 'How does unclipped PNG export avoid chopping off wide layers?',
        a: 'Instead of screenshotting only the current browser viewport, ArchRay re-projects the full 3D or 2D world-space bounding envelope (`getBBox()`) cleanly into an offscreen canvas at up to 2x resolution (9000px cap).'
      },
      {
        q: 'What does `validate` check beyond JSON syntax?',
        a: 'TypeBox schema validation verifies globally unique node IDs, resolvable edge source/target endpoints, flow steps, bilingual locale coverage when multiple locales are declared, and UTF-8 encoding integrity (catching `???` corruption).'
      }
    ],
    related: ['onboarding-health', 'codebase-diagram', 'compare', 'reference']
  },

  /* 9. OFFLINE AUDIT & BENCHMARKS — ZH */
  {
    pairKey: 'audit',
    lang: 'zh-CN',
    kind: 'article',
    section: '工程与隐私',
    keywords: '离线架构图, Monorepo 架构可视化, cal.com 基准测试, 零上传代码分析, Windows 中文乱码',
    datePublished: FIRST_PUBLISHED,
    dateModified: LASTMOD,
    title: '大型 Monorepo 离线架构审计与实测基准（零源码外传）',
    description: '深入解析 ArchRay 如何在完全离线零上传条件下处理 7,712 文件大型 Monorepo（calcom/cal.com 196ms 排版）、实测与 ≈ 估算边界以及 v0.6.0 Windows UTF-8 乱码防护。',
    h1: '大型 Monorepo 离线架构审计与实测基准',
    lead: '企业代码架构审查有两条底线：私有源码不能传给第三方画图 SaaS，面对几千个文件的 Monorepo 也不能铺成一团毫无层次的蜘蛛网。',
    tldr: 'ArchRay 在 `.archray/tool` 内完全本地离线完成图谱校验与单文件 HTML 构建，零遥测、零服务器外传。在真实开源大仓 `calcom/cal.com`（7,712 个跟踪文件）实测中，ArchRay 将架构收敛为 33 个核心模块、75 条边与 7 层，ELK 确定性布局仅耗时 196ms，同时清晰标出实测值与 `≈` 静态估算值并强制 UTF-8 无 BOM 校验。',
    crumbs: [{ label: '首页', href: '/zh/' }, { label: '指南', href: '/zh/guides/' }, { label: '离线审计与基准' }],
    blocks: [
      {
        id: 'benchmarks',
        heading: '1. 真实工程仓库实测数据',
        paragraphs: [
          '以下基准均直接采集自真实工程仓库，而非拼接假图。高密子包在全景视角会自动折叠显示 `+N` 标记，需要时可单点或分层下钻：'
        ],
        figure: FIG_HEALTH_ZH,
        table: {
          caption: '真实工程仓库的图谱规模、ELK 布局耗时与浏览器实测表现。',
          headers: ['实测仓库', '架构体量与模块数', '布局与构建耗时', '关键工程发现'],
          rows: [
            ['calcom/cal.com (commit ae027bb)', '7,712 跟踪文件 → 33 模块 · 75 边 · 7 层', { text: 'ELK 布局 196ms · 首屏 240ms · 60fps 交互', strong: true }, '高密子包默认 +N 自动折叠，JS 堆内存约 17.1MB'],
            ['FreshMart Commerce（官网在线沙盒）', '16 模块 · 19 边 · 5 层 · Checkout 6 步链路', '本地毫秒级单文件交付', '精确定位 6,200 行订单同步锁热点并生成 Passport → Clerk 迁移方案'],
            ['SaaS Starter & RealWorld', '43–49 源文件', '0.03s CLI 快速构建 · 2.1 MB HTML', '清晰串起 App Router、Prisma、Stripe，并揪出硬编码 JWT_SECRET 回退风险'],
            ['sindresorhus/p-limit (a8a6fbe)', '10 模块 · 14 边 · 3 链路', '校验 0.03s · 构建 0.04s', '验证纯工具库无需硬凑 Web 分层也能完整出图']
          ]
        }
      },
      {
        id: 'privacy',
        heading: '2. 100% 离线零外传安全边界',
        paragraphs: [
          '在线 AI 画图平台通常需要把源码目录、接口关系传到平台云端再生成图片。ArchRay 彻底切断云端画图链路：'
        ],
        bullets: [
          '官网零代码存储：archray.dev 本身是纯静态网站，没有任何接收源码或架构图谱的后端接口。',
          '会话边界透明：源码审查仅发生在你主动授权使用的 AI 编程助手（如 Claude Code、Cursor、Codex）本地会话中。',
          '纯本地便携交付：生成的 `.archray/index.html` 内嵌查看器、167 枚技术栈徽标及离线二维码海报生成器，内网隔离电脑也可通过 `file://` 直接打开。',
          '仅在人为运行 `./.archray/archray update` 时只读连接 GitHub Releases 校验 SHA-256（逐跳拒绝 HTTPS 降级 HTTP 重定向）。'
        ]
      },
      {
        id: 'utf8-provenance',
        heading: '3. 实测与 ≈ 估算严格区隔 + v0.6.0 Windows 乱码防护',
        paragraphs: [
          'ArchRay 拒绝用大模型猜的数字冒充监控指标。Graph v2 规范要求指标必须标注 `origin: "measured"`（实测）或 `estimated`（前端以 `≈` 前缀高亮呈现），不虚构 QPS、延时或运行时调用统计。',
          '同时自 v0.6.0 起，针对 Windows 环境下容易出现的中文变 `???` 问题，CLI 在 `validate` 阶段新增“孤立问号占位与 U+FFFD 替换符”检测、支持自动解码 GB18030/UTF-16 编码文件，并在 Skill 规范中禁止用 PowerShell 默认编码重定向写入中文 JSON。'
        ],
        code: {
          label: '生成后本地离线校验与重建命令',
          body: `./.archray/archray validate .archray/graph.json\n./.archray/archray build .archray/graph.json --force --no-open`
        }
      }
    ],
    faqs: [
      {
        q: 'ArchRay 能代替 Prometheus / OpenTelemetry 等生产可观测平台吗？',
        a: '不能。ArchRay 定位是静态源码与仓库结构可视化分析，不会向线上业务注入 APM 探针，也不会抓取生产真实 QPS/延迟数据。'
      },
      {
        q: '导出的高清整图 PNG 会不会像浏览器截图那样把两边切掉？',
        a: '不会。ArchRay 的整图 PNG 导出会根据所有节点和楼层的完整三维/二维世界坐标包围盒（`getBBox()`）以最高 2x 分辨率（9000px 上限）离屏重绘，无论仓库多宽都能完整保留。'
      },
      {
        q: '`validate` 命令除了 JSON 格式还校验哪些规则？',
        a: '会基于 TypeBox 校验节点 ID 全局唯一性、边端点与流步骤引用完整性、双语仓库下所有字段的多语言对齐度，以及 UTF-8 无 BOM 与乱码损坏检查。'
      },
      {
        q: '如何验证我手里生成的旧图是安全可靠的？',
        a: '可以在查看器右侧检查每个节点附带的 `sourcePaths` 文件路径，并用本地 `./.archray/archray validate .archray/graph.json` 复核引用一致性；未核实代码只靠文字描述生成的内容会被列为未知项。'
      }
    ],
    related: ['onboarding-health', 'codebase-diagram', 'compare', 'reference']
  },

  /* 10. ARCHITECTURE LAYERS & GRAPH V2 REFERENCE — EN */
  {
    pairKey: 'reference',
    lang: 'en',
    kind: 'article',
    section: 'Specifications & Reference',
    keywords: 'ArchRay L0-L9 layers, Graph v2 schema, ArchRay CLI flags, 19 node kinds, 14 protocols, view.json',
    datePublished: FIRST_PUBLISHED,
    dateModified: LASTMOD,
    title: 'ArchRay Reference: L0–L9 Layers, Node Kinds & CLI',
    description: `Complete ArchRay Graph v2 specification reference: 10 canonical layers (L0–L9), 19 node kinds, 14 edge protocols, ${BRAND_ICON_COUNT} brand icons, and every CLI flag.`,
    h1: 'L0–L9 Layers, Node Kinds & Graph v2 Reference',
    lead: 'Technical lookup for ArchRay’s canonical 10-layer taxonomy, deterministic 3D spatial zoning, node kinds, edge protocols, themes, JSON schemas, and CLI subcommands.',
    tldr: `ArchRay Graph v2 organizes architecture into 10 canonical layers (\`client\`, \`edge\`, \`gateway\`, \`service\`, \`async\`, \`data\`, \`ai\`, \`external\`, \`platform\`, \`observability\`), 19 node kinds, and 14 edge protocols rendered across 4 visual themes (\`tech\`, \`blueprint\`, \`glass\`, \`paper\`) with ${BRAND_ICON_COUNT} embedded vector logos and ${TECH_HINT_COUNT} technology classification hints.`,
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }, { label: 'Layers & CLI Reference' }],
    blocks: [
      {
        id: 'layers',
        heading: '1. The 10 Canonical Architectural Layers (L0–L9)',
        paragraphs: [
          'Assigning a node to a canonical layer places it in a deterministic 3D zone (and clean Bento row in 2D) while unlocking single-layer and comma-separated CLI filtering with English or Chinese aliases:'
        ],
        figure: FIG_LAYERS_EN,
        table: {
          caption: 'Canonical L0–L9 layers, bilingual CLI/slash aliases, 3D spatial roles, and representative technologies.',
          headers: ['Band', 'Canonical ID', 'CLI / Slash Aliases', '3D Spatial Role & Silhouette', 'Representative Tech'],
          rows: [
            ['L0', 'client', 'frontend, client, 前端, 客户端', 'Top Atrium · Tilted Screen Slab', 'Next.js, Vue 3, React Native, Electron'],
            ['L1', 'edge', 'network, edge, 网络, 边缘', 'Upper Ingress Buffer · Wide Slab', 'Cloudflare, Nginx, Envoy, Traefik'],
            ['L2', 'gateway', 'security, gateway, 网关, 鉴权', 'Auth Hub · Gateway Prism', 'Kong, Better Auth, Clerk, Keycloak'],
            ['L3', 'service', 'service, backend, 后端, 服务', 'Central Spine · Rounded Service Slab', 'NestJS, FastAPI, Spring Boot, Go'],
            ['L4', 'async', 'async, worker, 异步, 队列', 'Left Wing (-X) · Capsule Worker', 'Kafka, BullMQ, Socket.IO, Celery'],
            ['L5', 'data', 'data, db, 数据, 存储', 'Storage Plinth · Segmented Cylinder', 'PostgreSQL, Redis, Elasticsearch, S3'],
            ['L6', 'ai', 'ai, model, AI, 智能', 'AI Wing (-X) · Inference Core', 'Gemini, Claude, Qdrant, pgvector'],
            ['L7', 'external', 'external, saas, 外部, 三方', 'Right Orbit (+X) · Dashed Satellite', 'Stripe, Resend, Twilio, OAuth SaaS'],
            ['L8', 'platform', 'platform, infra, 平台, 运维', 'Infra Base · Foundation Plate', 'Docker, Kubernetes, Terraform, Actions'],
            ['L9', 'observability', 'observability, obs, 可观测, 监控', 'Telemetry Base · Plane', 'OpenTelemetry, Prometheus, Grafana, Sentry']
          ]
        }
      },
      {
        id: 'kinds-protocols',
        heading: '2. 19 Known Node Kinds & 14 Protocols',
        paragraphs: [
          `Known technologies (${TECH_HINT_COUNT} entries in \`knowledge/tech.json\`) resolve automatically against ${BRAND_ICON_COUNT} embedded vector brand logos; unknown or custom components fall back crisply to role-based kind silhouettes:`
        ],
        bullets: [
          '19 known node kinds: `client`, `cli`, `gateway`, `service`, `worker`, `function`, `library`, `module`, `database`, `cache`, `queue`, `storage`, `search`, `external-api`, `ai-model`, `config`, `group`, `saas`, `archive` (custom strings also permitted).',
          '14 known edge protocols: `http`, `grpc`, `graphql`, `ws`, `sse`, `amqp`, `kafka`, `sql`, `redis`, `ipc`, `import`, `fs`, `llm`, `event`.',
          '4 visual themes (`--style`): `tech` (default deep studio), `blueprint` (architectural cyan), `glass` (translucent frost), `paper` (high-contrast print light).',
          '3 motion presets (`--motion`): `full`, `calm`, `off` (respecting `prefers-reduced-motion`).'
        ]
      },
      {
        id: 'schema-example',
        heading: '3. Minimal Graph v2 JSON Example',
        paragraphs: [
          'AI coding agents write semantic facts only—zero pixel coordinates are ever authored by hand in `.archray/graph.json`. Published JSON Schema contracts are hosted at `archray.dev/schema/v2/graph.json` and `archray.dev/schema/v2/view.json`:'
        ],
        code: {
          label: 'Minimal bilingual v2 node & edge structure (.archray/graph.json)',
          body: `{\n  "schemaVersion": "2.0",\n  "meta": { "name": { "en": "Acme App", "zh-CN": "Acme 应用" }, "locales": ["en", "zh-CN"], "generatedAt": "2026-11-20T00:00:00Z" },\n  "layers": [\n    { "id": "client", "name": { "en": "Client", "zh-CN": "客户端" }, "order": 0 },\n    { "id": "service", "name": { "en": "Services", "zh-CN": "业务服务" }, "order": 3 },\n    { "id": "data", "name": { "en": "Data", "zh-CN": "数据存储" }, "order": 5 }\n  ],\n  "nodes": [\n    { "id": "web", "layer": "client", "kind": "client", "name": { "en": "Web App", "zh-CN": "Web 前端" }, "sourcePaths": ["apps/web/src/app/page.tsx"] },\n    { "id": "api", "layer": "service", "kind": "service", "name": { "en": "Order API", "zh-CN": "订单服务" }, "sourcePaths": ["apps/api/src/order.ts"] },\n    { "id": "pg", "layer": "data", "kind": "database", "name": { "en": "PostgreSQL", "zh-CN": "PostgreSQL 主库" }, "techStack": ["PostgreSQL"], "sourcePaths": ["prisma/schema.prisma"] }\n  ],\n  "edges": [\n    { "id": "e1", "source": "web", "target": "api", "protocol": "http" },\n    { "id": "e2", "source": "api", "target": "pg", "protocol": "sql" }\n  ]\n}`
        }
      },
      {
        id: 'cli-ref',
        heading: '4. Complete CLI Command Reference',
        paragraphs: [
          'Run from the target repository root using `./.archray/archray` (or `.archray\\archray.cmd` on Windows):'
        ],
        table: {
          caption: 'All ArchRay CLI subcommands and primary options.',
          headers: ['Command', 'Purpose & Key Flags'],
          rows: [
            ['./.archray/archray doctor', 'Verify Node.js 20+, bundled assets, schemas & icon packs'],
            ['./.archray/archray validate .archray/graph.json', 'Validate TypeBox schema, unique IDs, locale parity & UTF-8 integrity'],
            ['./.archray/archray build <graph.json> [flags]', 'Compile single-file HTML (--layers, --style, --lang, --motion, --output, --force, --no-open)'],
            ['./.archray/archray update [--check]', 'Read-only check or SHA-256 verified tool update preserving graph/view/index'],
            ['./.archray/archray uninstall [--dry-run] [--purge]', 'Preview or cleanly remove adapters and optionally `.archray/` artifacts']
          ]
        }
      }
    ],
    extraLinks: [
      { label: 'Published Graph v2 Schema JSON', href: '/schema/v2/graph.json' },
      { label: 'Published View v1 Schema JSON', href: '/schema/v2/view.json' }
    ],
    faqs: [
      {
        q: 'Do I have to use all 10 canonical layers on every repository?',
        a: 'No. Recommended maps declare 3–6 layers that actually exist in your repository (e.g., FreshMart declares 5 layers), while the CLI still maps nodes accurately into the L0–L9 taxonomy.'
      },
      {
        q: 'How are child modules grouped under a parent node?',
        a: 'Set `parent: "<parent-id>"` on child nodes inside the flat `nodes` array with globally unique IDs (e.g., `order/repo`). At overview zoom they auto-collapse cleanly into `+N` badges.'
      },
      {
        q: 'Can I save a customized camera angle and filter state?',
        a: 'Yes. Use `view.json` import/export right inside the viewer top bar to save or share exact layer toggles, lens modes, theme selection, and camera coordinates.'
      },
      {
        q: 'How many brand icons ship offline inside each built HTML file?',
        a: `${BRAND_ICON_COUNT} vector brand icons derived from \`@iconify-json/logos\` paired with ${TECH_HINT_COUNT} technology classification rules in \`knowledge/tech.json\`—loaded with zero CDN calls.`
      }
    ],
    related: ['codebase-diagram', 'compare', 'audit', 'changelog']
  },

  /* 10. ARCHITECTURE LAYERS & GRAPH V2 REFERENCE — ZH */
  {
    pairKey: 'reference',
    lang: 'zh-CN',
    kind: 'article',
    section: '规范与参考',
    keywords: 'ArchRay L0-L9 分层, Graph v2 Schema, CLI 参数参考, 19 种节点类型, 14 种协议',
    datePublished: FIRST_PUBLISHED,
    dateModified: LASTMOD,
    title: 'ArchRay 技术参考：L0–L9 架构层、节点类型、协议与 CLI',
    description: `ArchRay Graph v2 规范完全参考：L0–L9 十个标准架构层、3D 象限分区规则、19 种节点类型、14 种协议、${BRAND_ICON_COUNT} 枚品牌徽标、4 套主题与全部 CLI 参数。`,
    h1: 'L0–L9 十层架构、节点类型与 CLI 技术参考',
    lead: '面向架构师与研发工具团队的 ArchRay Graph v2 技术词典：完整收录十层分层语义、三维空间分区、中英文别名、JSON Schema 与命令行全参数。',
    tldr: `ArchRay Graph v2 定义了 10 个规范架构层（\`client\` 至 \`observability\`）、19 种节点类型（\`kind\`）与 14 种已知连接协议，支持 \`tech\`/\`blueprint\`/\`glass\`/\`paper\` 四套皮肤，内置 ${TECH_HINT_COUNT} 条技术栈识别提示与 ${BRAND_ICON_COUNT} 枚离线矢量品牌徽标。`,
    crumbs: [{ label: '首页', href: '/zh/' }, { label: '指南', href: '/zh/guides/' }, { label: '十层架构与 CLI 参考' }],
    blocks: [
      {
        id: 'layers',
        heading: '1. L0–L9 十个规范架构层与 3D 空间象限',
        paragraphs: [
          '每个模块归属的 canonical layer 不仅决定三维空间纵深与体块形态，还直接绑定斜杠命令和 CLI `--layers` 的中英文别名筛选：'
        ],
        figure: FIG_LAYERS_ZH,
        table: {
          caption: 'L0–L9 规范架构层 ID、可用中英文别名、3D 空间定位与典型技术栈。',
          headers: ['层级', '标准层 ID', '可用中英文别名', '3D 空间分区与体块造型', '典型技术栈示例'],
          rows: [
            ['L0', 'client', 'frontend, client, 前端, 客户端', '顶层入口 · 倾斜屏幕薄板', 'Next.js, Vue 3, React Native, Electron'],
            ['L1', 'edge', 'network, edge, 网络, 边缘', '上层接入缓冲 · 宽幅接入层板', 'Cloudflare, Nginx, Envoy, Traefik'],
            ['L2', 'gateway', 'security, gateway, 网关, 鉴权', '鉴权枢纽 · 网关分流棱台', 'Kong, Better Auth, Clerk, Keycloak'],
            ['L3', 'service', 'service, backend, 后端, 服务', '中央主塔 · 圆角核心方台', 'NestJS, FastAPI, Spring Boot, Go'],
            ['L4', 'async', 'async, worker, 异步, 队列', '左侧任务翼 (-X) · 胶囊任务体', 'Kafka, BullMQ, Socket.IO, Celery'],
            ['L5', 'data', 'data, db, 数据, 存储', '核心存储底座 · 三段存储圆柱', 'PostgreSQL, Redis, Elasticsearch, S3'],
            ['L6', 'ai', 'ai, model, AI, 智能', '智能侧翼 (-X) · 推理核心体', 'Gemini, Claude, Qdrant, pgvector'],
            ['L7', 'external', 'external, saas, 外部, 三方', '右侧独立轨 (+X) · 虚线外部边界', 'Stripe, Resend, Twilio, OAuth SaaS'],
            ['L8', 'platform', 'platform, infra, 平台, 运维', '底层地基 · 基础设施宽台', 'Docker, Kubernetes, Terraform, Actions'],
            ['L9', 'observability', 'observability, obs, 可观测, 监控', '底层遥测面 · 遥测追踪平面', 'OpenTelemetry, Prometheus, Grafana, Sentry']
          ]
        }
      },
      {
        id: 'kinds-protocols',
        heading: '2. 19 种节点类型（kind）与 14 种连线协议',
        paragraphs: [
          `${TECH_HINT_COUNT} 条分类提示会优先匹配 ${BRAND_ICON_COUNT} 枚内嵌矢量徽标；如未识别到特定产品徽标，会自动匹配对应角色的三维体块图标：`
        ],
        bullets: [
          '19 种已知节点 `kind`：`client`、`cli`、`gateway`、`service`、`worker`、`function`、`library`、`module`、`database`、`cache`、`queue`、`storage`、`search`、`external-api`、`ai-model`、`config`、`group`、`saas`、`archive`（也允许自定义字符串）。',
          '14 种已知连接协议：`http`、`grpc`、`graphql`、`ws`、`sse`、`amqp`、`kafka`、`sql`、`redis`、`ipc`、`import`、`fs`、`llm`、`event`。',
          '4 套视觉主题（`--style`）：`tech`（科技深空，默认）、`blueprint`（架构蓝图）、`glass`（极光磨砂）、`paper`（高对比打印白底）。',
          '3 档动效控制（`--motion`）：`full`、`calm`、`off`（遵循系统减弱动效偏好）。'
        ]
      },
      {
        id: 'schema-example',
        heading: '3. Graph v2 极简双语 JSON 示例',
        paragraphs: [
          '`.archray/graph.json` 严格禁止大模型写入像素坐标，仅表达节点、父子层级与连线关系；已发布的 JSON Schema 契约位于 `archray.dev/schema/v2/graph.json` 与 `archray.dev/schema/v2/view.json`：'
        ],
        code: {
          label: '最小双语 v2 图谱结构（.archray/graph.json）',
          body: `{\n  "schemaVersion": "2.0",\n  "meta": { "name": { "zh-CN": "Acme 系统", "en": "Acme App" }, "locales": ["zh-CN", "en"], "generatedAt": "2026-11-20T00:00:00Z" },\n  "layers": [\n    { "id": "client", "name": { "zh-CN": "客户端", "en": "Client" }, "order": 0 },\n    { "id": "service", "name": { "zh-CN": "核心服务", "en": "Services" }, "order": 3 },\n    { "id": "data", "name": { "zh-CN": "数据存储", "en": "Data" }, "order": 5 }\n  ],\n  "nodes": [\n    { "id": "web", "layer": "client", "kind": "client", "name": { "zh-CN": "Web 控制台", "en": "Web App" }, "sourcePaths": ["apps/web/src/app/page.tsx"] },\n    { "id": "api", "layer": "service", "kind": "service", "name": { "zh-CN": "订单服务", "en": "Order API" }, "sourcePaths": ["apps/api/src/order.ts"] },\n    { "id": "pg", "layer": "data", "kind": "database", "name": { "zh-CN": "PostgreSQL 主库", "en": "PostgreSQL" }, "techStack": ["PostgreSQL"], "sourcePaths": ["prisma/schema.prisma"] }\n  ],\n  "edges": [\n    { "id": "e1", "source": "web", "target": "api", "protocol": "http" },\n    { "id": "e2", "source": "api", "target": "pg", "protocol": "sql" }\n  ]\n}`
        }
      },
      {
        id: 'cli-ref',
        heading: '4. 全部 CLI 子命令速查',
        paragraphs: [
          '在项目根目录直接调用 `./.archray/archray`（Windows 下使用 `.archray\\archray.cmd`）：'
        ],
        table: {
          caption: 'ArchRay CLI 全部子命令与核心参数说明。',
          headers: ['CLI 命令', '功能与常用选项'],
          rows: [
            ['./.archray/archray doctor', '检查 Node.js 20+、内嵌 Schema、查看器与图标资源完整性'],
            ['./.archray/archray validate .archray/graph.json', 'TypeBox 校验、唯一 ID 冲突检测、双语完整度与 UTF-8 无乱码检测'],
            ['./.archray/archray build <json> [选项]', '离线构建单文件 HTML（支持 --layers、--style、--lang、--motion、--output、--force、--no-open）'],
            ['./.archray/archray update [--check]', '只读检查新版本或 SHA-256 校验更新工具链（保留现有图谱成果）'],
            ['./.archray/archray uninstall [--dry-run] [--purge]', '预览或卸载适配器与命令文件，加 --purge 清除全部产物']
          ]
        }
      }
    ],
    extraLinks: [
      { label: '已发布的 Graph v2 Schema JSON', href: '/schema/v2/graph.json' },
      { label: '已发布的 View v1 Schema JSON', href: '/schema/v2/view.json' }
    ],
    faqs: [
      {
        q: '每个仓库必须把 10 层全部填满吗？',
        a: '不需要。建议按仓库真实复杂度只声明 3–6 个实际存在的层（例如官网在线沙盒 FreshMart 只使用了 5 层），同时每层归属会自动匹配十层布局规则。'
      },
      {
        q: '子模块怎么归属到父节点实现自动折叠？',
        a: '在平铺 `nodes` 数组中为子节点填写 `parent: "<父节点ID>"`，确保全库节点 ID 唯一（例如 `order/repo`），缩放到全景比例时引擎会自动折叠显示 `+N` 数量标记。'
      },
      {
        q: '自定义调好的 3D 角度、隐藏层与筛选状态如何发给别人？',
        a: '点击画布顶部工具栏导出 `view.json` 并发送，对方在你导出的同一份 `index.html` 中导入该 `view.json` 即可还原完全相同的视角与高亮状态。'
      },
      {
        q: '内嵌的 167 枚技术栈品牌图标会走外部 CDN 请求吗？',
        a: `绝对不会。全部 ${BRAND_ICON_COUNT} 枚 SVG 图标源自构建期封装的离线图标包并匹配 ${TECH_HINT_COUNT} 条技术提示，生成的单文件 HTML 断网环境下照常高清展示。`
      }
    ],
    related: ['codebase-diagram', 'compare', 'audit', 'changelog']
  },

  /* 11. CHANGELOG & HOST COMPATIBILITY — EN */
  {
    pairKey: 'changelog',
    lang: 'en',
    kind: 'article',
    section: 'Releases & Compatibility',
    keywords: 'ArchRay changelog, ArchRay v0.8.0, @archray/cli check, AI security gate release notes, AI host compatibility',
    datePublished: FIRST_PUBLISHED,
    dateModified: RELEASE_TODAY,
    title: `ArchRay Changelog (v${VERSION}) & Host Compatibility`,
    description: `ArchRay release history from v0.4.0 to v${VERSION}: zero-upload PR security gate, 18 AI/MCP/RLS rules, SARIF 2.1.0, 3D Atrium, and verified host matrix.`,
    h1: `ArchRay Changelog (v${VERSION}) & Compatibility`,
    lead: 'Transparent release timeline, verified multi-host compatibility boundaries, and zero-loss upgrade paths from v0.4.0 through v0.8.0.',
    tldr: `ArchRay v${VERSION} (released 2026-12-24) ships the zero-upload PR & CI security gate (\`npx -y @archray/cli check --fail-on p0 --format sarif\` and GitHub Action \`loofare/ArchRay@v0.8.0\`), 18 deterministic AI/MCP/Supabase RLS security rules (\`ARC-AI-001..018\`), \`--save-baseline\` / \`--baseline\` legacy debt freezes, signed HTML/PDF audit reports, and \`audit_ai_security\` in \`@archray/mcp\`.`,
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }, { label: 'Changelog & Compatibility' }],
    blocks: [
      {
        id: 'releases',
        heading: '1. Release Timeline (v0.4.0 – v0.8.0)',
        paragraphs: [
          'Every release below ships deterministic schemas, zero-upload local execution, and GitHub Release SHA-256 checksums:'
        ],
        table: {
          caption: 'ArchRay release milestones and key capabilities.',
          headers: ['Version', 'Release Date', 'Key Changes'],
          rows: [
            [`v${VERSION}`, '2026-12-24', { text: 'Zero-LLM-key CLI & GitHub Action PR security gate (`@archray/cli check`), 18 deterministic AI/MCP/Supabase RLS rules (`ARC-AI-001..018`), SARIF 2.1.0, `--baseline` debt freeze, signed HTML/PDF reports, and `audit_ai_security` MCP tool', strong: true }],
            ['v0.7.1', '2026-11-19', '3D Spatial Atrium 4-quadrant default view, smooth 2D Bento curves + adaptive reflow, draggable overview cards, full-bounds PNG + offline QR poster, strict UTF-8 without BOM & GB18030/UTF-16 decoding'],
            ['v0.5.1', '2026-11-18', 'Fixed tilted label readability across zoom, `http:`/`https:` link restriction, HTTPS-to-HTTP downgrade protection in `update`, tar entry inspection, rollback hardening, CI across Ubuntu/macOS/Windows'],
            ['v0.5.0', '2026-11-18', 'Added `./.archray/archray update [--check]`, `uninstall [--purge]`, one-line bootstrap installer, floor/iso navigation, Health & Replaceability overviews'],
            ['v0.4.0', '2026-11-17', `Multi-host install across 5 AI coding agents (\`--agent all\`), ${TECH_HINT_COUNT} tech hints, ${BRAND_ICON_COUNT} brand icons, calcom/cal.com 33-node monorepo validation, readable zoom for 25+ modules`]
          ]
        }
      },
      {
        id: 'compatibility',
        heading: '2. Honest AI Coding Host Verification Matrix',
        paragraphs: [
          'File presence alone does not guarantee live model execution inside an external IDE. ArchRay documents the exact scope verified per host:'
        ],
        table: {
          caption: 'Verified installation paths and live testing boundaries across all 5 AI coding hosts.',
          headers: ['Host', 'Flag', 'Installed Paths', 'Verification Boundary'],
          rows: [
            ['Pi', '--agent pi', '.agents/skills/archray/SKILL.md + .pi/prompts/archray*.md', { text: 'Live RPC verified via `pi --mode rpc get_commands` (listed all 7 prompts + `skill:archray`)', strong: true }],
            ['Claude Code', '--agent claude', '.claude/skills/archray/SKILL.md + .claude/commands/archray*.md', 'File layout, slash command syntax & CLI packaging verified; host IDE not launched in CI'],
            ['Cursor', '--agent cursor', '.cursor/rules/archray.mdc + .cursor/commands/archray*.md', 'File layout & MDC rule syntax verified; host IDE not launched in CI'],
            ['Codex', '--agent codex', '.agents/skills/archray/SKILL.md', 'Matches official `.agents/skills` & `$archray` spec; host CLI not launched in CI'],
            ['Antigravity', '--agent antigravity', '.agent/skills/archray/SKILL.md + .agent/commands/archray*.md', 'File layout verified; `.agent/commands` support depends on host version']
          ]
        }
      },
      {
        id: 'upgrade',
        heading: '3. Upgrading Without Losing Existing Maps',
        paragraphs: [
          'All v0.5.x installations upgrade in place using SHA-256 verification while preserving `.archray/graph.json`, `view.json`, and `index.html`. If upgrading from v0.4.0 or earlier, run the bootstrap script once with `--force`:'
        ],
        code: {
          label: 'Upgrade from v0.5.x or v0.4.0+',
          body: `# From v0.5.x:\n./.archray/archray update --check\n./.archray/archray update\n\n# One-time upgrade from v0.4.0 or earlier:\ncurl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . auto --force\n\n# Rebuild existing graph with v0.6.0 viewer:\n./.archray/archray build .archray/graph.json --force`
        }
      }
    ],
    faqs: [
      {
        q: 'How does v0.6.0 prevent Chinese labels from turning into ??? on Windows?',
        a: 'CLI reading auto-decodes UTF-8 BOM, UTF-16 LE/BE BOM, and GB18030; `validate` rejects lone `?` placeholders and `U+FFFD`; HTML embedding escapes non-ASCII as `\\uXXXX`; and `SKILL.md` forbids PowerShell default ANSI redirection.'
      },
      {
        q: 'Does `archray update` verify downloaded release archives?',
        a: 'Yes. `update` enforces HTTPS (rejecting downgrade redirects hop-by-hop), checks `latest.json` SHA-256 digests, and validates `tar` paths and entry types before extraction.'
      },
      {
        q: 'What if my old graph.json already contains ??? corruption?',
        a: 'Delete the corrupted `.archray/graph.json` and re-run `/archray` in your coding agent under v0.6.0 so fresh UTF-8 without BOM labels are written cleanly.'
      }
    ],
    related: ['multi-host', 'audit', 'reference', 'codebase-diagram']
  },

  /* 11. CHANGELOG & HOST COMPATIBILITY — ZH */
  {
    pairKey: 'changelog',
    lang: 'zh-CN',
    kind: 'article',
    section: '版本与兼容性',
    keywords: 'ArchRay 更新日志, ArchRay v0.8.0, @archray/cli check, PR 安全门禁, AI 宿主兼容性矩阵',
    datePublished: FIRST_PUBLISHED,
    dateModified: RELEASE_TODAY,
    title: `ArchRay 更新日志（v${VERSION}）与宿主兼容性矩阵`,
    description: `ArchRay 从 v0.4.0 到 v${VERSION} 的完整演进：零上传 PR 安全门禁、18 条 AI/MCP/RLS 规则、SARIF 2.1.0、Windows UTF-8 防护与宿主兼容边界。`,
    h1: `ArchRay 更新日志（v${VERSION}）与宿主兼容性`,
    lead: '完整记录从 v0.4.0 到 v0.8.0 的版本变更、PR 安全门禁与老债基线冻结机制、Windows 跨编码乱码防护，以及五大 AI 宿主的真实验证口径。',
    tldr: `ArchRay v${VERSION}（2026-12-24 发布）正式推出零源码上传、零大模型 API Key 的 PR 安全门禁（\`npx -y @archray/cli check --fail-on p0 --format sarif\` 与 GitHub Action \`loofare/ArchRay@v0.8.0\`）、18 条 AI/MCP/Supabase RLS 确定性安全规则（\`ARC-AI-001..018\`）、\`--baseline\` 老债基线冻结、签名级 HTML/PDF 审计报告，以及 \`@archray/mcp\` \`audit_ai_security\` 工具。`,
    crumbs: [{ label: '首页', href: '/zh/' }, { label: '指南', href: '/zh/guides/' }, { label: '更新日志与兼容性' }],
    blocks: [
      {
        id: 'releases',
        heading: '1. 版本演进历史（v0.4.0 – v0.8.0）',
        paragraphs: [
          '每个正式版本均同步发布确定性 Schema、零源码上传本地引擎与 GitHub Release SHA-256 校验清单：'
        ],
        table: {
          caption: 'ArchRay 各版本发布日期与核心工程改进摘要。',
          headers: ['版本号', '发布日期', '核心变更摘要'],
          rows: [
            [`v${VERSION}`, '2026-12-24', { text: '新增零大模型 Key 的 CLI 与 GitHub Action PR 安全门禁（`@archray/cli check`）、18 条 AI/MCP/Supabase RLS 确定性规则（`ARC-AI-001..018`）、SARIF 2.1.0、`--baseline` 老债冻结、签名级 HTML/PDF 报告及 `audit_ai_security` MCP 工具', strong: true }],
            ['v0.7.1', '2026-11-19', 'Style B 3D 空间全景默认视图、2D Bento 圆弧曲线与超宽折行、可拖拽总览面板、无裁切整图 PNG + 离线二维码海报、UTF-8 无 BOM 强制校验与 GB18030/UTF-16 解码兜底'],
            ['v0.5.1', '2026-11-18', '修复缩放下标签可读性、详情外链限制 http/https、自更新拒绝 HTTPS 降级重定向、tar 路径安全预检、安装失败回滚加固、Ubuntu/macOS/Windows 三端 CI'],
            ['v0.5.0', '2026-11-18', '新增 `./.archray/archray update [--check]` 与 `uninstall [--purge]`、一行引导安装脚本、楼层/等轴视图导航、健康度与可替代性总览'],
            ['v0.4.0', '2026-11-17', `支持五大 AI 宿主（\`--agent all\`）、${TECH_HINT_COUNT} 条技术提示、${BRAND_ICON_COUNT} 枚品牌图标、calcom/cal.com 33 节点大图验证与 25+ 模块可读缩放`]
          ]
        }
      },
      {
        id: 'compatibility',
        heading: '2. 五大 AI 宿主真实验证口径',
        paragraphs: [
          '文件写入成功不等于所有外部 IDE 都完成了真实模型回合实测。以下如实列出每个宿主的安装路径与验证边界：'
        ],
        table: {
          caption: '五大 AI 编程助手的写入位置与真实测试覆盖范围。',
          headers: ['AI 宿主', '安装参数', '写入仓库位置', '真实测试边界'],
          rows: [
            ['Pi', '--agent pi', '.agents/skills/archray/SKILL.md + .pi/prompts/archray*.md', { text: '实机验证：`pi --mode rpc get_commands` 完整列出 7 个 prompt 与 `skill:archray`', strong: true }],
            ['Claude Code', '--agent claude', '.claude/skills/archray/SKILL.md + .claude/commands/archray*.md', '文件布局、命令格式与打包回归已验；未在测试机拉起宿主 IDE'],
            ['Cursor', '--agent cursor', '.cursor/rules/archray.mdc + .cursor/commands/archray*.md', '文件布局与 MDC 规则格式已验；未在测试机拉起宿主 IDE'],
            ['Codex', '--agent codex', '.agents/skills/archray/SKILL.md', '对齐官方 `.agents/skills` 与 `$archray` 规范；未在测试机拉起 CLI'],
            ['Antigravity', '--agent antigravity', '.agent/skills/archray/SKILL.md + .agent/commands/archray*.md', '文件布局已验；`.agent/commands` 目录兼容性取决于宿主版本']
          ]
        }
      },
      {
        id: 'upgrade',
        heading: '3. 无损升级指南（保留现有图谱与视角）',
        paragraphs: [
          'v0.5.x 安装过的仓库可直接使用内置 `update` 校验 SHA-256 升级；v0.4.0 及更早版本只需重新运行一次新版 `install.sh`（带 `--force`）：'
        ],
        code: {
          label: '升级到 v0.6.0 并重建已有图谱',
          body: `# 从 v0.5.x 升级：\n./.archray/archray update --check\n./.archray/archray update\n\n# 从 v0.4.0 或更早版本一次性升级：\ncurl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . auto --force\n\n# 使用 v0.6.0 查看器重新编译现有 graph.json：\n./.archray/archray build .archray/graph.json --force`
        }
      }
    ],
    faqs: [
      {
        q: 'v0.6.0 是如何根治 Windows 下中文架构图变成 ??? 问号乱码的？',
        a: 'CLI 读取时自动兼容 UTF-8 BOM、UTF-16 LE/BE BOM 与 GB18030 中文解码；`validate` 主动拦截 `????` 与 `\\uFFFD` 损坏；HTML 数据内嵌使用 `\\uXXXX` 转义；Skill 严禁使用 PowerShell 默认编码重定向写盘。'
      },
      {
        q: '执行 `archray update` 时如何保证下载包没被篡改？',
        a: '更新器强制走 HTTPS 并逐跳拒绝降级为 HTTP 的重定向，读取 `latest.json` 后校验压缩包 SHA-256 摘要，解压前预检所有 `tar` 条目路径。'
      },
      {
        q: '旧版生成的 graph.json 里已经出现 ??? 问号怎么修复？',
        a: '请先删除已经损坏的 `.archray/graph.json`，升级到 v0.6.0 后在 AI 编程助手里重新运行 `/archray` 重新以无 BOM UTF-8 生成。'
      }
    ],
    related: ['multi-host', 'audit', 'reference', 'codebase-diagram']
  }
,
{
  "pairKey": "security-upgrade",
  "lang": "en",
  "kind": "article",
  "section": "Security & MCP",
  "keywords": "Architecture-Aware Security Upgrade Audit",
  "datePublished": "2026-12-09",
  "dateModified": "2026-12-09",
  "title": "Architecture-Aware Security Upgrade Audit",
  "description": "Use OSV, impactOf blast radius and branch-level minimum safe versions to turn noisy dependency alerts into a small, verified upgrade queue.",
  "h1": "Architecture-Aware Security Upgrade Audit",
  "lead": "Raw vulnerability feeds are noisy. ArchRay joins each finding to the module that imports it, then shows direct neighbours, upstream callers, contracts and flows before any upgrade starts.",
  "tldr": "Run `archray scan` and `archray audit`; keep only findings with a reachable production path and a known fixed version. Use impactOf to decide the blast radius, then ask the local agent for a minimal patch and verification steps.",
  "crumbs": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/guides/"
    },
    {
      "label": "Security upgrade"
    }
  ],
  "blocks": [
    {
      "id": "noise",
      "heading": "1. Measure the real signal, not the alert count",
      "paragraphs": [
        "A package can be present in a lockfile without being reachable from a production entrypoint. ArchRay records the importing module, attribution chain and exposure before assigning urgency."
      ],
      "table": {
        "caption": "A practical audit funnel.",
        "headers": [
          "Stage",
          "Question",
          "Decision"
        ],
        "rows": [
          [
            "Raw OSV entries",
            "Is the package installed?",
            "Keep for inventory"
          ],
          [
            "Production reachability",
            "Is it imported by a prod entrypoint?",
            "Drop dev-only noise"
          ],
          [
            "Graph ownership",
            "Which module owns the import?",
            "Assign a layer and owner"
          ],
          [
            "Fixed version",
            "Is a safe branch known?",
            "Create an actionable finding"
          ]
        ]
      }
    },
    {
      "id": "blast",
      "heading": "2. Read the blast radius before editing",
      "paragraphs": [
        "impactOf returns the module, direct neighbours, upstream callers, must-keep contracts and affected business flows. A major upgrade that touches a gateway contract is a different decision from a patch in a leaf library."
      ],
      "bullets": [
        "Use `mustKeep` as the review checklist for API shape and protocol contracts.",
        "Upgrade the narrowest branch first; keep lockfile duplicates visible.",
        "For strict environments, print the local command instead of uploading project metadata."
      ]
    },
    {
      "id": "run",
      "heading": "3. Produce a minimal, reviewable package",
      "paragraphs": [
        "The local agent receives the installed version, minimum safe version, branch path and guardrails. It must not publish, push or touch production."
      ],
      "code": {
        "label": "Local audit and prompt",
        "body": "# 1) Scan and audit locally (no source upload)\narchray scan . --json\narchray audit . --offline --advisories docs/phase0/sample-advisories.json\n\n# 2) Ask for one card's copy-ready repair package\narchray audit . --advisory ARC-2026-0110 --prompt\n"
      }
    }
  ],
  "faqs": [
    {
      "q": "Does ArchRay replace OSV or Dependabot?",
      "a": "No. It uses OSV/KEV/EPSS as signals, then adds repository ownership, reachability and architecture impact so a human can prioritise."
    },
    {
      "q": "What does 66% noise reduction mean?",
      "a": "It is the measured P2 share in the Phase 0 benchmark after scope, attribution and reachability filters — not a guarantee for every repository."
    }
  ],
  "related": [
    "mcp-setup",
    "ci-sbom-guard",
    "ai-upgrade-guardrails"
  ]
},
{
  "pairKey": "security-upgrade",
  "lang": "zh-CN",
  "kind": "article",
  "section": "Security & MCP",
  "keywords": "架构感知的安全升级审计",
  "datePublished": "2026-12-09",
  "dateModified": "2026-12-09",
  "title": "架构感知的安全升级审计",
  "description": "用 OSV、impactOf 爆炸半径与分支最小安全版本，把嘈杂的依赖告警收敛成少量、可验证的升级决策。",
  "h1": "架构感知的安全升级审计",
  "lead": "原始漏洞源只回答“有没有”，不回答“是否真的能被打到”。ArchRay 把每条告警接到真实导入模块，再展示直连邻居、上游调用方、必须保持的契约与业务流。",
  "tldr": "运行 `archray scan` 与 `archray audit`，只保留可达生产路径且已知修复版本的发现；用 impactOf 判断影响面，再让本地 Agent 给出最小补丁与验证步骤。",
  "crumbs": [
    {
      "label": "首页",
      "href": "/zh/"
    },
    {
      "label": "指南",
      "href": "/zh/guides/"
    },
    {
      "label": "安全升级"
    }
  ],
  "blocks": [
    {
      "id": "noise",
      "heading": "1. 先度量真实信号，而不是告警数量",
      "paragraphs": [
        "锁文件里存在并不等于生产可达。ArchRay 在定级前记录导入模块、归因链与暴露面。"
      ],
      "table": {
        "caption": "实用的审计漏斗。",
        "headers": [
          "阶段",
          "问题",
          "决策"
        ],
        "rows": [
          [
            "原始 OSV 条目",
            "包是否安装？",
            "保留为清单"
          ],
          [
            "生产可达性",
            "是否被生产入口导入？",
            "移除纯开发噪音"
          ],
          [
            "图谱归属",
            "哪个模块拥有该导入？",
            "绑定层级与负责人"
          ],
          [
            "修复版本",
            "是否已知安全分支？",
            "生成可行动项"
          ]
        ]
      }
    },
    {
      "id": "blast",
      "heading": "2. 修改前先读爆炸半径",
      "paragraphs": [
        "impactOf 会返回模块、直连邻居、上游调用方、必须保持的契约和受影响业务流。触碰网关契约的大版本升级，与叶子依赖的补丁完全不是同一种决策。"
      ],
      "bullets": [
        "把 `mustKeep` 当作 API 形状与协议契约的复核清单。",
        "优先升级最窄的分支，并保持锁文件重复实例可见。",
        "极严环境直接输出本地命令，不上传项目元数据。"
      ]
    },
    {
      "id": "run",
      "heading": "3. 生成最小可审阅任务包",
      "paragraphs": [
        "本地 Agent 会拿到已安装版本、最小安全版本、分支路径与防越界护栏，不得发布、推送或触碰生产。"
      ],
      "code": {
        "label": "本地审计与提示词",
        "body": "# 1) Scan and audit locally (no source upload)\narchray scan . --json\narchray audit . --offline --advisories docs/phase0/sample-advisories.json\n\n# 2) Ask for one card's copy-ready repair package\narchray audit . --advisory ARC-2026-0110 --prompt\n"
      }
    }
  ],
  "faqs": [
    {
      "q": "ArchRay 会替代 OSV 或 Dependabot 吗？",
      "a": "不会。它把 OSV/KEV/EPSS 当作信号，再叠加仓库归属、可达性与架构影响，帮助人做优先级。"
    },
    {
      "q": "66% 降噪是什么口径？",
      "a": "这是 Phase 0 基准在 scope、归因与可达性过滤后测得的 P2 占比，不代表每个仓库都恰好相同。"
    }
  ],
  "related": [
    "mcp-setup",
    "ci-sbom-guard",
    "ai-upgrade-guardrails"
  ]
},
{
  "pairKey": "mcp-setup",
  "lang": "en",
  "kind": "article",
  "section": "Security & MCP",
  "keywords": "Local & Remote MCP Setup for ArchRay",
  "datePublished": "2026-12-09",
  "dateModified": "2026-12-09",
  "title": "Local & Remote MCP Setup for ArchRay",
  "description": "Connect ArchRay through Local Stdio MCP for private graph queries or Remote HTTP MCP for a shared, continuously updated advisory hub.",
  "h1": "Local and Remote MCP Setup",
  "lead": "Two transports, one vocabulary: inspect architecture and impact locally, or query the verified advisory hub remotely without uploading source.",
  "tldr": "Add the Local Stdio MCP for private repository queries. Add Remote HTTP MCP when you want the shared hub and ready-made upgrade playbooks. Both use explicit project paths and sanitized payloads.",
  "crumbs": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/guides/"
    },
    {
      "label": "MCP setup"
    }
  ],
  "blocks": [
    {
      "id": "local",
      "heading": "1. Local Stdio MCP",
      "paragraphs": [
        "The local server runs as a child process and reads the repository on your machine. It exposes five tools: architecture, impact, structure issues, dependency audit and diagram rendering."
      ],
      "code": {
        "label": "Start the local server",
        "body": "# Local stdio MCP (inside the repo)\nnpx -y @archray/mcp\n\n# Remote HTTP MCP\n# https://mcp.archray.dev\n"
      }
    },
    {
      "id": "remote",
      "heading": "2. Remote HTTP MCP",
      "paragraphs": [
        "The remote endpoint serves the same decision vocabulary from the hub snapshot. It never needs source paths; public tier returns the decision layer, Pro keys unlock the playbook and agent prompt."
      ],
      "table": {
        "caption": "Choose the transport by privacy and sharing needs.",
        "headers": [
          "Need",
          "Local Stdio",
          "Remote HTTP"
        ],
        "rows": [
          [
            "Private source graph",
            "Yes",
            "No source upload"
          ],
          [
            "Shared verified advisories",
            "Local card file",
            "Yes"
          ],
          [
            "AI client setup",
            "Command + project path",
            "URL + API key"
          ]
        ]
      }
    },
    {
      "id": "hosts",
      "heading": "3. Claude Code, Cursor and Codex",
      "paragraphs": [
        "Point the host at the MCP server once, then ask for an architecture summary or impact query in natural language. Keep project_path explicit so a session cannot inspect the wrong repository."
      ],
      "bullets": [
        "Claude Code: add the stdio command to the project MCP configuration.",
        "Cursor: register the same command in the MCP settings and restart the workspace.",
        "Codex: use the stdio server through the project MCP block; keep keys in environment variables."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Does Remote MCP receive my source code?",
      "a": "No. The remote call sends only sanitized package inventory; rendering and graph impact stay local."
    },
    {
      "q": "Which transport should a team start with?",
      "a": "Start Local Stdio for private graph work. Add Remote HTTP when the team needs a shared, continuously updated advisory feed."
    }
  ],
  "related": [
    "security-upgrade",
    "ci-sbom-guard"
  ]
},
{
  "pairKey": "mcp-setup",
  "lang": "zh-CN",
  "kind": "article",
  "section": "Security & MCP",
  "keywords": "Local 与 Remote MCP 接入指南",
  "datePublished": "2026-12-09",
  "dateModified": "2026-12-09",
  "title": "Local 与 Remote MCP 接入指南",
  "description": "用 Local Stdio MCP 查询私有图谱，或用 Remote HTTP MCP 共享持续更新的情报中台；两种传输共用一套决策语言。",
  "h1": "Local 与 Remote MCP 接入",
  "lead": "两种传输，一套词汇：本地查架构与影响，远程查已核验情报；无论哪种都不上传源码。",
  "tldr": "需要私有仓库图谱时接入 Local Stdio MCP；需要共享中台与现成升级 playbook 时接入 Remote HTTP MCP。两者都要求显式 project_path，并只发送脱敏载荷。",
  "crumbs": [
    {
      "label": "首页",
      "href": "/zh/"
    },
    {
      "label": "指南",
      "href": "/zh/guides/"
    },
    {
      "label": "MCP 接入"
    }
  ],
  "blocks": [
    {
      "id": "local",
      "heading": "1. Local Stdio MCP",
      "paragraphs": [
        "本地服务作为子进程运行，源码始终留在本机。它提供五个工具：架构、影响面、结构问题、依赖审计与图谱渲染。"
      ],
      "code": {
        "label": "启动本地服务",
        "body": "# Local stdio MCP (inside the repo)\nnpx -y @archray/mcp\n\n# Remote HTTP MCP\n# https://mcp.archray.dev\n"
      }
    },
    {
      "id": "remote",
      "heading": "2. Remote HTTP MCP",
      "paragraphs": [
        "远程端点从中台快照返回同一套决策词汇。它不需要源码路径；公开层返回决策信息，Pro Key 解锁 playbook 与 Agent 提示词。"
      ],
      "table": {
        "caption": "按隐私与共享需求选择传输。",
        "headers": [
          "需求",
          "Local Stdio",
          "Remote HTTP"
        ],
        "rows": [
          [
            "私有源码图谱",
            "支持",
            "不上传源码"
          ],
          [
            "共享已核验情报",
            "本地卡片文件",
            "支持"
          ],
          [
            "AI 客户端接入",
            "命令 + 项目路径",
            "URL + API Key"
          ]
        ]
      }
    },
    {
      "id": "hosts",
      "heading": "3. Claude Code、Cursor 与 Codex",
      "paragraphs": [
        "在宿主里注册一次 MCP 服务，然后用自然语言请求架构摘要或影响面。始终显式传 project_path，避免会话读错仓库。"
      ],
      "bullets": [
        "Claude Code：把 stdio 命令加入项目 MCP 配置。",
        "Cursor：在 MCP 设置里注册同一命令并重启工作区。",
        "Codex：通过项目 MCP 块使用 stdio 服务，密钥放在环境变量。"
      ]
    }
  ],
  "faqs": [
    {
      "q": "Remote MCP 会收到我的源码吗？",
      "a": "不会。远程调用只发送脱敏包清单，渲染与图谱影响计算都留在本地。"
    },
    {
      "q": "团队应该先接哪种？",
      "a": "先用 Local Stdio 做私有图谱；需要共享持续更新的情报源时再接 Remote HTTP。"
    }
  ],
  "related": [
    "security-upgrade",
    "ci-sbom-guard"
  ]
},
{
  "pairKey": "ci-sbom-guard",
  "lang": "en",
  "kind": "article",
  "section": "Security & MCP",
  "keywords": "5-Line CI SBOM Continuous Guard",
  "datePublished": "2026-12-09",
  "dateModified": "2026-12-09",
  "title": "5-Line CI SBOM Continuous Guard",
  "description": "Add a five-line GitHub Action that scans a lockfile, strips private metadata and refreshes the guarded project so P0 advisories arrive before an upgrade sprint.",
  "h1": "5-Line CI SBOM Continuous Guard",
  "lead": "Continuous guard should not require uploading source. The Action reuses the same scanner and sanitizer as the CLI, then refreshes one project record on every main-branch build or schedule.",
  "tldr": "Add `loofare/archray/actions/sbom-sync@main` with a repository secret. Choose standard for layer/exposure context or strict for package names and versions only. P0 goes out immediately; P1 is collected into the weekly report.",
  "crumbs": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/guides/"
    },
    {
      "label": "CI SBOM guard"
    }
  ],
  "blocks": [
    {
      "id": "action",
      "heading": "1. The five-line Action",
      "paragraphs": [
        "The Action delegates to the local CLI, so the scan and sanitization logic stays identical to a developer running `archray watch` by hand."
      ],
      "code": {
        "label": "GitHub Actions",
        "body": "- uses: loofare/archray/actions/sbom-sync@main\n  with:\n    hub-url: https://mcp.archray.dev\n    api-key: ${{ secrets.ARCHRAY_API_KEY }}\n    project-name: ${{ github.repository }}"
      }
    },
    {
      "id": "privacy",
      "heading": "2. Standard versus strict",
      "paragraphs": [
        "Standard sends sanitized package name, version, scope, layer category and exposure booleans. Strict sends only ecosystem, name and version. Source paths, private packages and secrets never leave the runner."
      ],
      "table": {
        "caption": "What leaves the CI runner.",
        "headers": [
          "Field",
          "standard",
          "strict"
        ],
        "rows": [
          [
            "package + version",
            "Yes",
            "Yes"
          ],
          [
            "scope / layer / exposure",
            "Yes",
            "No"
          ],
          [
            "source code / paths / secrets",
            "Never",
            "Never"
          ],
          [
            "private packages",
            "Never",
            "Never"
          ]
        ]
      }
    },
    {
      "id": "tiers",
      "heading": "3. P0 instant, P1 weekly, P2 silent",
      "paragraphs": [
        "The guard deduplicates alerts by card, package and version. A P1 that becomes P0 re-triggers. A clean project only receives the optional monthly health report."
      ],
      "bullets": [
        "P0: email plus Slack/Feishu/DingTalk webhook within the patrol window.",
        "P1: one weekly digest; no repeated daily noise.",
        "P2: counted but never pushed."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Does the Action upload the lockfile?",
      "a": "No. It uploads only the sanitized component list produced by the shared CLI sanitizer."
    },
    {
      "q": "Can the job run on a schedule?",
      "a": "Yes. Run it on main-branch pushes and a daily cron; the hub deduplicates repeated project updates."
    }
  ],
  "related": [
    "mcp-setup",
    "security-upgrade"
  ]
},
{
  "pairKey": "ci-sbom-guard",
  "lang": "zh-CN",
  "kind": "article",
  "section": "Security & MCP",
  "keywords": "5 行 CI SBOM 持续守护",
  "datePublished": "2026-12-09",
  "dateModified": "2026-12-09",
  "title": "5 行 CI SBOM 持续守护",
  "description": "用五行 GitHub Action 扫描锁文件、剥离私有元数据并刷新受守护项目，让 P0 情报在升级冲刺前抵达。",
  "h1": "5 行 CI SBOM 持续守护",
  "lead": "持续守护不应以上传源码为代价。Action 复用与 CLI 相同的扫描与脱敏逻辑，在主干构建或定时任务中刷新一条项目记录。",
  "tldr": "加入 `loofare/archray/actions/sbom-sync@main` 并配置仓库 Secret。standard 带层级/暴露面，strict 只发包名与版本；P0 即时发送，P1 汇总为周报。",
  "crumbs": [
    {
      "label": "首页",
      "href": "/zh/"
    },
    {
      "label": "指南",
      "href": "/zh/guides/"
    },
    {
      "label": "CI 持续守护"
    }
  ],
  "blocks": [
    {
      "id": "action",
      "heading": "1. 五行 Action",
      "paragraphs": [
        "Action 委托本地 CLI 执行，扫描与脱敏逻辑和开发者手跑 `archray watch` 完全一致。"
      ],
      "code": {
        "label": "GitHub Actions",
        "body": "- uses: loofare/archray/actions/sbom-sync@main\n  with:\n    hub-url: https://mcp.archray.dev\n    api-key: ${{ secrets.ARCHRAY_API_KEY }}\n    project-name: ${{ github.repository }}"
      }
    },
    {
      "id": "privacy",
      "heading": "2. standard 与 strict",
      "paragraphs": [
        "standard 发送脱敏后的包名、版本、作用域、层级与暴露面布尔值；strict 只发送生态、包名、版本。源码路径、私有包与密钥永不离开 Runner。"
      ],
      "table": {
        "caption": "离开 CI Runner 的字段。",
        "headers": [
          "字段",
          "standard",
          "strict"
        ],
        "rows": [
          [
            "包名 + 版本",
            "是",
            "是"
          ],
          [
            "作用域/层级/暴露面",
            "是",
            "否"
          ],
          [
            "源码/路径/密钥",
            "永不",
            "永不"
          ],
          [
            "私有包",
            "永不",
            "永不"
          ]
        ]
      }
    },
    {
      "id": "tiers",
      "heading": "3. P0 即时、P1 周报、P2 静默",
      "paragraphs": [
        "守护引擎按情报卡、包、版本去重。P1 升级为 P0 会重新触发；完全干净的项目只收可选的月度健康报。"
      ],
      "bullets": [
        "P0：巡检窗口内即时邮件 + Slack/飞书/钉钉 Webhook。",
        "P1：每周一次汇总，不产生每日噪音。",
        "P2：只计数，不推送。"
      ]
    }
  ],
  "faqs": [
    {
      "q": "Action 会上传锁文件吗？",
      "a": "不会。只上传共享 CLI 脱敏器生成的组件清单。"
    },
    {
      "q": "可以定时跑吗？",
      "a": "可以。主干推送加每日 cron；中台会按项目幂等更新并去重。"
    }
  ],
  "related": [
    "mcp-setup",
    "security-upgrade"
  ]
},
{
  "pairKey": "ai-upgrade-guardrails",
  "lang": "en",
  "kind": "article",
  "section": "Security & MCP",
  "keywords": "AI Dependency Upgrade Guardrails",
  "datePublished": "2026-12-09",
  "dateModified": "2026-12-09",
  "title": "AI Dependency Upgrade Guardrails",
  "description": "Give coding agents a deterministic package: exact branch, safe version, real blast radius and stop conditions instead of a vague upgrade prompt.",
  "h1": "AI Dependency Upgrade Guardrails",
  "lead": "An agent needs a bounded task, not a wish. ArchRay renders a package with the installed version, fixed version, architecture impact, breaking hints, verification steps and explicit stop conditions.",
  "tldr": "Use the local prompt when you already have a card. Paste it into Claude Code, Cursor, Codex or any agent; require a plan first, then the smallest patch, then test and lockfile verification.",
  "crumbs": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/guides/"
    },
    {
      "label": "AI guardrails"
    }
  ],
  "blocks": [
    {
      "id": "anatomy",
      "heading": "1. What a repair package contains",
      "paragraphs": [
        "The package is generated from the same verified card and graph that produced the finding. It names the exact installed version and exact safe version; there is no “upgrade to latest” shortcut."
      ],
      "table": {
        "caption": "Repair package anatomy.",
        "headers": [
          "Section",
          "Purpose"
        ],
        "rows": [
          [
            "Decision card",
            "urgency, evidence, fixed version, branch EOL"
          ],
          [
            "Architecture impact",
            "direct, upstream, mustKeep, flows"
          ],
          [
            "Upgrade path",
            "affected range → minimum safe version"
          ],
          [
            "Guardrails",
            "no push, no publish, no production, no secrets"
          ],
          [
            "Verification",
            "tests, lockfile consistency, smoke checks"
          ]
        ]
      }
    },
    {
      "id": "prompt",
      "heading": "2. Run it locally",
      "paragraphs": [
        "The strict command needs only the advisory id and the local card file. It prints the package without sending project metadata anywhere."
      ],
      "code": {
        "label": "Strict local prompt",
        "body": "# 1) Scan and audit locally (no source upload)\narchray scan . --json\narchray audit . --offline --advisories docs/phase0/sample-advisories.json\n\n# 2) Ask for one card's copy-ready repair package\narchray audit . --advisory ARC-2026-0110 --prompt\n"
      }
    },
    {
      "id": "review",
      "heading": "3. Review the agent, not just the diff",
      "paragraphs": [
        "Require the agent to restate the affected module, the contract it must preserve and the rollback path. A patch that changes unrelated files or hides a second lockfile copy is a failed repair."
      ],
      "bullets": [
        "Reject upgrades that silently change major branches.",
        "Require explicit lockfile consistency checks.",
        "Keep the generated package with the pull request for auditability."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Can an agent run this without a hub account?",
      "a": "Yes. Use `archray audit --offline --advisories <file> --advisory <id> --prompt` and the package is rendered entirely locally."
    },
    {
      "q": "Does the prompt guarantee a safe upgrade?",
      "a": "No. It bounds the task and exposes the evidence; tests and human review still decide whether the change is safe."
    }
  ],
  "related": [
    "security-upgrade",
    "mcp-setup"
  ]
},
{
  "pairKey": "ai-upgrade-guardrails",
  "lang": "zh-CN",
  "kind": "article",
  "section": "Security & MCP",
  "keywords": "AI 依赖升级防越界护栏",
  "datePublished": "2026-12-09",
  "dateModified": "2026-12-09",
  "title": "AI 依赖升级防越界护栏",
  "description": "给编码 Agent 一个确定性的修复任务包：精确分支、最小安全版本、真实爆炸半径与明确边界，而不是一句模糊的“升级依赖”。",
  "h1": "AI 依赖升级防越界护栏",
  "lead": "Agent 需要的是有边界的任务，不是愿望。ArchRay 把已安装版本、修复版本、架构影响、避坑提示、验证步骤与停止条件渲染成任务包。",
  "tldr": "已有情报卡时使用本地提示词；粘贴到 Claude Code、Cursor、Codex 或任意 Agent，要求先给计划、再做最小补丁、最后跑测试与锁文件核验。",
  "crumbs": [
    {
      "label": "首页",
      "href": "/zh/"
    },
    {
      "label": "指南",
      "href": "/zh/guides/"
    },
    {
      "label": "AI 护栏"
    }
  ],
  "blocks": [
    {
      "id": "anatomy",
      "heading": "1. 修复任务包包含什么",
      "paragraphs": [
        "任务包由生成发现所依据的同一张已核验情报卡与图谱生成，明确写清已安装版本与精确安全版本，不存在“升到最新”的捷径。"
      ],
      "table": {
        "caption": "修复任务包结构。",
        "headers": [
          "区块",
          "用途"
        ],
        "rows": [
          [
            "决策卡",
            "紧急度、证据、修复版本、分支 EOL"
          ],
          [
            "架构影响",
            "direct、upstream、mustKeep、flows"
          ],
          [
            "升级路径",
            "受影响范围 → 最小安全版本"
          ],
          [
            "护栏",
            "禁止推送、发布、生产操作与密钥访问"
          ],
          [
            "验证",
            "测试、锁文件一致性、冒烟检查"
          ]
        ]
      }
    },
    {
      "id": "prompt",
      "heading": "2. 本地运行",
      "paragraphs": [
        "极严命令只需要情报 ID 与本地卡文件，直接打印任务包，不发送任何项目元数据。"
      ],
      "code": {
        "label": "极严本地提示词",
        "body": "# 1) Scan and audit locally (no source upload)\narchray scan . --json\narchray audit . --offline --advisories docs/phase0/sample-advisories.json\n\n# 2) Ask for one card's copy-ready repair package\narchray audit . --advisory ARC-2026-0110 --prompt\n"
      }
    },
    {
      "id": "review",
      "heading": "3. 审 Agent，不只审 diff",
      "paragraphs": [
        "要求 Agent 复述受影响模块、必须保持的契约与回滚路径。改动无关文件或隐藏第二份锁文件副本的补丁，视为失败修复。"
      ],
      "bullets": [
        "拒绝悄悄跨大版本的升级。",
        "要求显式锁文件一致性核验。",
        "把生成的任务包与 PR 放在一起，便于审计。"
      ]
    }
  ],
  "faqs": [
    {
      "q": "没有中台账号也能运行吗？",
      "a": "可以。使用 `archray audit --offline --advisories <file> --advisory <id> --prompt`，任务包完全在本地渲染。"
    },
    {
      "q": "这个提示词能保证升级安全吗？",
      "a": "不能。它负责限定任务与暴露证据；是否安全仍由测试和人工复核决定。"
    }
  ],
  "related": [
    "security-upgrade",
    "mcp-setup"
  ]
},

  /* 16. ARCHRAY VS SNYK, DEPENDABOT & SEMGREP — EN */
  {
    pairKey: 'compare-snyk-dependabot',
    lang: 'en',
    kind: 'article',
    section: 'Security Comparisons',
    keywords: 'Snyk alternative, Dependabot alternative, Snyk vs Dependabot, Semgrep vs Snyk, AI code security gate, reachable vulnerabilities',
    datePublished: RELEASE_TODAY,
    dateModified: RELEASE_TODAY,
    title: 'ArchRay vs Snyk, Dependabot & Semgrep: PR Security Gate',
    description: 'Compare Snyk, GitHub Dependabot, Semgrep, and ArchRay on reachable CVE noise filtering (66% cut), Supabase RLS checks, MCP skill poisoning, and pricing.',
    h1: 'ArchRay vs Snyk, Dependabot & Semgrep',
    lead: 'Traditional dependency and SAST tools were built before AI coding agents began writing SQL migrations, bundling frontend secrets, and installing community MCP servers and SKILL.md rules.',
    tldr: 'Choose by concrete engineering workload: Need free automated dependency bump PRs on GitHub -> Keep Dependabot enabled. Need enterprise multi-language custom AST SAST policies -> Choose Semgrep. Need full enterprise container/IaC compliance suites -> Choose Snyk. Need a zero-upload PR security gate for AI-built codebases that catches disabled Supabase RLS, leaked keys, poisoned `SKILL.md`/`.mcp.json` plugins, and cuts 66% of unreachable CVE noise without per-seat pricing ($0 MIT local forever free; Pro $19/mo or Team $39/mo for 25 repos flat) -> Choose ArchRay.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }, { label: 'ArchRay vs Snyk, Dependabot & Semgrep' }],
    blocks: [
      {
        id: 'matrix',
        heading: '1. Capability & Pricing Matrix (2027 Verified)',
        paragraphs: [
          'Dependabot and Snyk excel at matching lockfiles against public CVE feeds, while Semgrep excels at language-specific AST patterns. ArchRay closes the three blind spots that break AI-generated repositories right before launch: cross-migration Supabase RLS gaps, MCP/Skill prompt-injection supply-chain poisoning, and alert fatigue from unreachable build-time CVEs.'
        ],
        table: {
          caption: `Objective feature and pricing matrix comparing ArchRay v${VERSION}, Snyk, GitHub Dependabot, and Semgrep.`,
          headers: ['Dimension', `ArchRay (v${VERSION})`, 'Snyk Open Source / Code', 'GitHub Dependabot', 'Semgrep'],
          rows: [
            ['Source Code Residency', { text: '100% local / CI runner (zero source upload)', strong: true }, 'Cloud SaaS analysis by default', 'GitHub-hosted manifest scan', 'Local CLI + Cloud rules/dashboard'],
            ['CVE Noise Filtering', { text: '66% noise cut via L0–L9 exposure & prod reachability (5,025 deps -> 710 OSV -> 9 P0)', strong: true }, 'Reachability on paid tiers', 'Flat lockfile matching (high volume)', 'Supply Chain reachability (paid)'],
            ['Supabase Cross-Migration RLS', { text: 'Built-in SQL replay (`ARC-AI-014` catches disabled RLS & `USING (true)`)', strong: true }, 'Not covered', 'Not covered', 'Custom SQL regex only (no cross-file replay)'],
            ['MCP & Agent Skill Poisoning', { text: 'Built-in (`ARC-AI-006..015`: `SKILL.md` stego, `.mcp.json` creds, unpinned `*`)', strong: true }, 'Separate experimental scripts', 'Not covered', 'Requires custom community rules'],
            ['Legacy Debt Freeze (`--baseline`)', { text: '1 command (`--save-baseline` blocks only new PR regressions)', strong: true }, 'Ignore rules in cloud UI', 'Dismiss per alert in GitHub UI', 'Baseline branch diffing'],
            ['Deliverable Audit Reports', { text: 'Signed self-contained HTML/PDF + SARIF 2.1.0', strong: true }, 'Enterprise PDF/dashboard reports', 'GitHub Security tab only', 'Cloud dashboard + SARIF'],
            ['Team Pricing (10 devs / 25 repos)', { text: '$0 MIT local · Pro $19/mo (5 repos) · Team $39/mo ($299/yr flat, no seat tax)', strong: true }, 'Per-contributing-developer seat pricing', '$0 for public & basic Dependabot; GHAS per committer', 'Free OSS CLI; paid per-contributor cloud']
          ]
        }
      },
      {
        id: 'scenario-routing',
        heading: '2. When to Keep Snyk, Dependabot, or Semgrep (and How to Pair Them)',
        paragraphs: [
          'Security gates work best when layered without overlapping seat taxes or noisy duplicate PR comments:'
        ],
        bullets: [
          'Keep GitHub Dependabot turned on for automated patch PR generation, and let `loofare/ArchRay@v0.8.0` triage which CVEs actually sit on a public L0–L3 entrypoint.',
          'Choose Semgrep when a dedicated AppSec team writes custom intra-procedural AST taint rules across Java, Go, or Python services.',
          'Choose Snyk when enterprise procurement requires a single vendor covering container base images, Terraform IaC, and FedRAMP/SOC2 governance dashboards.',
          'Add ArchRay when shipping fast with Claude Code, Cursor, or Codex and you need a zero-LLM-key PR gate that blocks exposed Supabase tables, leaked `NEXT_PUBLIC_` / `service_role` secrets, and poisoned `.mcp.json` / `SKILL.md` configs at a flat repo price.'
        ]
      },
      {
        id: 'setup-steps',
        heading: '3. Replace Alert Fatigue With a 4-Step Zero-Upload PR Gate',
        paragraphs: [
          'Adopting ArchRay on an existing repository takes under two minutes without stalling active feature branches on year-old technical debt:'
        ],
        steps: [
          'Run `npx -y @archray/cli check --fail-on p0` locally once to inspect unredacted `file:line` blockers across all 18 AI/MCP/RLS rules and lockfile advisories.',
          'If legacy findings cannot be fixed today, run `npx -y @archray/cli check --save-baseline` and commit `.archray/baseline.json` so CI only blocks newly introduced regressions.',
          'Add `.github/workflows/archray.yml` using `loofare/ArchRay@v0.8.0` with `fail-on: p0` and upload `archray-results.sarif` to GitHub Code Scanning.',
          'Optional: attach `ARCHRAY_API_KEY` (Pro $19/mo or Team $39/mo) to unlock daily live MCP/Skill poison feeds, OSV `MAL-*` malicious package blocklists, 72h offline CI grace, and signed HTML/PDF audit reports.'
        ],
        code: {
          label: '.github/workflows/archray.yml (Zero LLM API key · SARIF + HTML report)',
          body: `name: ArchRay PR Security Gate\non: [pull_request]\njobs:\n  security-gate:\n    runs-on: ubuntu-latest\n    permissions:\n      contents: read\n      security-events: write\n    steps:\n      - uses: actions/checkout@v4\n      - uses: loofare/ArchRay@v0.8.0\n        with:\n          mode: check\n          fail-on: p0\n          baseline-file: .archray/baseline.json\n          sarif-file: archray-results.sarif\n          report-file: archray-report.html\n          api-key: \${{ secrets.ARCHRAY_API_KEY }}`
        }
      }
    ],
    faqs: [
      {
        q: 'Does ArchRay upload my proprietary source code or require an OpenAI/Anthropic key in CI?',
        a: 'Never. All 18 deterministic AI/MCP/RLS rules and lockfile reachability checks execute 100% locally inside your terminal or GitHub Actions runner with zero LLM API calls and zero source upload.'
      },
      {
        q: 'Why does ArchRay charge per repository cap ($19/mo for 5 repos, $39/mo for 25 repos) instead of per developer seat?',
        a: 'Per-seat security pricing punishes teams for adding contributors or using AI coding agents. Flat repository tiers let every developer and coding agent run unlimited checks without seat-count friction.'
      },
      {
        q: 'Can I use the free MIT CLI forever without creating an account?',
        a: 'Yes. `@archray/cli` and `@archray/mcp` are MIT-licensed with unredacted `file:line` output, 18 baseline rules, SARIF 2.1.0 export, and offline 3D/2D architecture maps at $0 forever.'
      }
    ],
    related: ['claude-cursor-mcp-security', 'supabase-rls-audit', 'security-upgrade', 'ci-sbom-guard']
  },

  /* 16. ARCHRAY VS SNYK, DEPENDABOT & SEMGREP — ZH */
  {
    pairKey: 'compare-snyk-dependabot',
    lang: 'zh-CN',
    kind: 'article',
    section: '安全工具选型对比',
    keywords: 'Snyk 平替, Dependabot 对比, Snyk vs Dependabot, Semgrep 对比, AI 代码安全门禁, 依赖误报降噪',
    datePublished: RELEASE_TODAY,
    dateModified: RELEASE_TODAY,
    title: 'ArchRay 对比 Snyk、Dependabot 与 Semgrep 选型',
    description: '客观对比 Snyk、GitHub Dependabot、Semgrep 与 ArchRay：66% 依赖误报降噪、Supabase RLS 漏开检测、MCP/Skill 投毒拦截与零源码上传价格对照。',
    h1: 'ArchRay 对比 Snyk、Dependabot 与 Semgrep',
    lead: '传统依赖扫描与 SAST 工具诞生于 AI 辅助编程之前，难以覆盖 AI 自动写 SQL 迁移漏开 RLS、前端打包泄露密钥，以及第三方 MCP Server 与 SKILL.md 提示词隐写投毒等新盲区。',
    tldr: '按明确研发场景分流：需要免费自动提依赖升级 PR -> 保留 GitHub Dependabot；需要安全团队编写跨语言自定义 AST 污点规则 -> 选 Semgrep；需要大型企业容器与 IaC 合规大盘 -> 选 Snyk；需要零源码上传、CI 零大模型 Key，一键拦截 Supabase RLS 裸奔、泄露密钥、投毒 `SKILL.md`/`.mcp.json` 并砍掉 66% 不可达 CVE 假警报，且不按人头收费（本地 MIT 永久 $0，Pro $19/月守 5 仓，Team $39/月守 25 仓）-> 选 ArchRay。',
    crumbs: [{ label: '首页', href: '/zh/' }, { label: '指南', href: '/zh/guides/' }, { label: '对比 Snyk / Dependabot / Semgrep' }],
    blocks: [
      {
        id: 'matrix',
        heading: '1. 核心能力与计费模式对照表（2027 核验）',
        paragraphs: [
          'Dependabot 与 Snyk 擅长对比锁文件与公开 CVE 库，Semgrep 擅长自定义语法树规则；ArchRay 专门补齐 AI 高速写代码项目上线前最致命的三大盲区：跨迁移文件的 Supabase RLS 漏开、MCP/Skill 供应链投毒，以及几百条构建期不可达依赖红字导致的告警麻木。'
        ],
        table: {
          caption: `ArchRay v${VERSION} 与 Snyk、GitHub Dependabot、Semgrep 的客观能力与成本对照。`,
          headers: ['对比维度', `ArchRay (v${VERSION})`, 'Snyk Open Source / Code', 'GitHub Dependabot', 'Semgrep'],
          rows: [
            ['源码隐私边界', { text: '100% 本地 / CI Runner 运行（零源码上传）', strong: true }, '默认上传云端 SaaS 分析', 'GitHub 云端解析依赖清单', '本地 CLI + 云端规则后台'],
            ['CVE 假警报降噪', { text: '基于 L0–L9 暴露层砍掉 66% 噪音（5,025 依赖 -> 710 OSV -> 9 可达 P0）', strong: true }, '高阶付费版支持可达性', '平铺匹配锁文件（告警量大）', '付费供应链版支持可达性'],
            ['Supabase 跨迁移 RLS 检测', { text: '原生内置 SQL 回放（`ARC-AI-014` 抓漏开 RLS 与 `USING (true)`）', strong: true }, '不支持', '不支持', '仅单文件正则，无跨迁移状态聚合'],
            ['MCP 与 Skill 插件投毒检测', { text: '原生内置（`ARC-AI-006..015`：`SKILL.md` 隐写、未锁 `*`、明文凭证）', strong: true }, '需额外独立实验脚本', '不支持', '需自行编写维护社区规则'],
            ['历史老债冻结（`--baseline`）', { text: '一行 `--save-baseline` 冻结存量，CI 仅拦新 PR 新增风险', strong: true }, '云端后台逐条点忽略', 'GitHub 界面逐条关闭', '支持基线分支对比'],
            ['甲方/老板交付级报告', { text: '带 SHA-256 签名的单文件 HTML/PDF + SARIF 2.1.0', strong: true }, '企业版 PDF / 控制台报表', '仅 GitHub Security 页签', '云端面板 + SARIF'],
            ['10 人团队 / 25 仓年成本', { text: '本地 MIT $0 · Pro $149/年 (5 仓) · Team $299/年 (25 仓一口价不按人头)', strong: true }, '按活跃提交开发者人头计费', '基础免费，GHAS 按提交者席位收费', '开源 CLI 免费，商业版按提交者计费']
          ]
        }
      },
      {
        id: 'scenario-routing',
        heading: '2. 什么时候保留现有工具、什么时候组合接入 ArchRay？',
        paragraphs: [
          '最稳妥的工程实践是让各工具各司其职，避免重复购买昂贵的按人头席位：'
        ],
        bullets: [
          '继续保留免费的 GitHub Dependabot 自动生成补丁 PR，同时用 `loofare/ArchRay@v0.8.0` 判断哪些漏洞真正处于 L0–L3 公网可达入口。',
          '当专职安全团队需要针对 Java/Go/Python 编写复杂跨函数污点追踪规则时，选用 Semgrep。',
          '当大型集团采购要求单一供应商覆盖容器镜像、Terraform IaC 与合规审计大盘时，选用 Snyk。',
          '当团队大量使用 Claude Code、Cursor、Codex 提速交付，需要在每次合并 PR 前零上传锁死 Supabase 裸奔表、泄露密钥与投毒 MCP/Skill 插件时，直接接入 ArchRay。'
        ]
      },
      {
        id: 'setup-steps',
        heading: '3. 四步在现有仓库落地零上传 PR 安全门禁',
        paragraphs: [
          '老项目无需先清完所有历史警告即可在 2 分钟内平滑锁门：'
        ],
        steps: [
          '在项目根目录执行 `npx -y @archray/cli check --fail-on p0`，本地直接查看完整不打码的 `file:line` P0/P1 风险定位。',
          '若存在暂不修改的历史技术债，执行 `npx -y @archray/cli check --save-baseline` 生成并提交 `.archray/baseline.json`，后续 CI 仅在新 PR 捅出新雷时返回退出码 `1`。',
          '新建 `.github/workflows/archray.yml` 接入 `loofare/ArchRay@v0.8.0`，自动生成 GitHub 原生 SARIF 2.1.0 与可归档 HTML 报告。',
          '按需配置 `ARCHRAY_API_KEY`（Pro $19/月或 Team $39/月），实时拉取每日核验的 MCP/Skill 热更投毒黑名单与 OSV `MAL-*` 恶意包快照（含 72 小时 CI 断网宽限）。'
        ],
        code: {
          label: '.github/workflows/archray.yml（零大模型 Key · 自动输出 SARIF 与交付报告）',
          body: `name: ArchRay PR Security Gate\non: [pull_request]\njobs:\n  security-gate:\n    runs-on: ubuntu-latest\n    permissions:\n      contents: read\n      security-events: write\n    steps:\n      - uses: actions/checkout@v4\n      - uses: loofare/ArchRay@v0.8.0\n        with:\n          mode: check\n          fail-on: p0\n          baseline-file: .archray/baseline.json\n          sarif-file: archray-results.sarif\n          report-file: archray-report.html\n          api-key: \${{ secrets.ARCHRAY_API_KEY }}`
        }
      }
    ],
    faqs: [
      {
        q: 'CI 运行 ArchRay 需要配置 OpenAI/Claude API Key 或上传业务源码吗？',
        a: '完全不需要。18 条 AI/MCP/RLS 规则与锁文件暴露面分析 100% 在本地终端或你自己的 GitHub Runner 内确定性执行，零大模型调用、绝不上传源码。'
      },
      {
        q: '为什么 ArchRay 按仓库配额（5 仓 $19/月、25 仓 $39/月）而不是按开发者人头收费？',
        a: 'AI 时代团队协作者与自动化 Agent 账号众多，按人头收费会迫使团队把部分成员排除在安全检查之外。按仓库一口价让全员与所有 PR 都能无顾虑开启门禁。'
      },
      {
        q: '免费 MIT 版会像部分商业扫描器那样把漏洞行号打码隐藏吗？',
        a: '绝不打码。免费版永久提供完整精确到 `file:line` 的 18 条本地规则检测、SARIF 2.1.0 导出与离线 3D/2D 架构视图；付费版仅针对实时动态投毒情报、多仓自动化巡检与交付级签名报告收费。'
      }
    ],
    related: ['claude-cursor-mcp-security', 'supabase-rls-audit', 'security-upgrade', 'ci-sbom-guard']
  },

  /* 17. CLAUDE CODE, CURSOR & MCP SECURITY AUDIT (19-REPO BENCHMARK) — EN */
  {
    pairKey: 'claude-cursor-mcp-security',
    lang: 'en',
    kind: 'article',
    section: 'AI & MCP Security',
    keywords: 'Claude Code security, Cursor security, MCP server security, Model Context Protocol security, AI code security scanner, vibe coding security, SKILL.md prompt injection',
    datePublished: RELEASE_TODAY,
    dateModified: RELEASE_TODAY,
    title: 'Claude Code, Cursor & MCP Security Gate (19-Repo Audit)',
    description: 'Empirical security benchmark of 19 public AI & MCP repositories: how to block SKILL.md steganography, unpinned MCP servers, and leaked keys in GitHub PRs.',
    h1: 'Claude Code, Cursor & MCP Server Security Audit Guide',
    lead: 'Coding agents read `.cursorrules`, `CLAUDE.md`, `SKILL.md`, and `.mcp.json` as high-trust instructions and executable tool definitions—turning repository configs into an active supply-chain attack surface.',
    tldr: 'We audited 19 widely used open-source AI, Vibe-Coding, and MCP repositories offline with `npx -y @archray/cli check --offline --only-ai` (zero LLM key, zero source upload): 8 repositories scored 97–100/100 (A), while 8 hit P0 blockers (`59/100 F` or lower) including wildcard CORS with credentials, 5 unguarded `public.*` SQL tables, tracked `.env.production` secrets, and unpinned `*` MCP dependencies. Run `@archray/cli check --fail-on p0` in local pre-flight and GitHub Actions to block all 18 `ARC-AI-001..018` risks before merge.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }, { label: 'Claude Code, Cursor & MCP Security' }],
    blocks: [
      {
        id: 'benchmark',
        heading: '1. Empirical Benchmark Across 19 Public AI & MCP Repositories',
        paragraphs: [
          'Every row below was produced offline using deterministic rule evaluation (`archray check --offline --only-ai`) with Redaction-First secret masking, multi-language test-fixture downgrading, and exact commit SHA reproducibility:'
        ],
        table: {
          caption: 'Sampled results from the ArchRay 2027 Batch-1 offline security benchmark (19 public repositories).',
          headers: ['Repository (Commit)', 'Category', 'Score', 'Active Findings', 'Verified Technical Signal'],
          rows: [
            ['`supabase-community/supabase-mcp` (`33e00c9`)', 'MCP Server', { text: '100/100 (A)', strong: true }, '0 P0 · 0 P1 · 0 P2', 'Clean MCP transport, env isolation & workspace guardrails'],
            ['`cline/cline` (`9989d14`)', 'AI Coding', { text: '100/100 (A)', strong: true }, '0 P0 · 0 P1 · 0 P2', '4,000 files scanned; test fixtures cleanly separated from prod'],
            ['`github/github-mcp-server` (`df181e5`)', 'MCP Server', { text: '97/100 (A)', strong: true }, '0 P0 · 0 P1 · 1 P2', '705 Go/config files clean; minor `.cursorignore` boundary advisory (`ARC-AI-018`)'],
            ['`microsoft/playwright-mcp` (`8725bb0`)', 'MCP Server', { text: '97/100 (A)', strong: true }, '0 P0 · 0 P1 · 1 P2', 'Clean stdio/HTTP boundaries; testserver PEM isolated to `info`'],
            ['`upstash/context7` (`c06841e`)', 'MCP Server', { text: '97/100 (A)', strong: true }, '0 P0 · 0 P1 · 1 P2', '551 files clean; doc snippets isolated without prod leakage'],
            ['`modelcontextprotocol/servers` (`27190e1`)', 'MCP Monorepo', '75/100 (C)', '0 P0 · 4 P1 · 0 P2', '4 unpinned wildcard `*` `@modelcontextprotocol/*` deps (`ARC-AI-012`)'],
            ['`firecrawl/firecrawl-mcp-server` (`ea0bad1`)', 'MCP Server', '59/100 (F)', '1 P0 · 0 P1 · 1 P2', 'Wildcard CORS `*` combined with `credentials: true` (`ARC-AI-005`)'],
            ['`vercel/ai-chatbot` (`a8989b5`)', 'Vibe Starter', '57/100 (F)', '7 P0 · 2 P1 · 1 P2', '5 `public.*` tables created without `ENABLE ROW LEVEL SECURITY` (`ARC-AI-014`)'],
            ['`stackblitz-labs/bolt.diy` (`5b1f276`)', 'AI Builder', '49/100 (F)', '2 P0 · 4 P1 · 1 P2', 'Tracked `.env.production` token (`ARC-AI-003`) + unauthed LLM routes (`ARC-AI-005`)']
          ]
        }
      },
      {
        id: 'threat-taxonomy',
        heading: '2. What the 18 Deterministic Rules (`ARC-AI-001..018`) Catch',
        paragraphs: [
          'Instead of asking an LLM to guess whether code looks safe (which is slow, non-deterministic, and vulnerable to prompt injection itself), ArchRay evaluates three hard engineering dimensions locally:'
        ],
        bullets: [
          'MCP & Agent Instruction Supply Chain (`ARC-AI-006..013`, `015`): Detects invisible Unicode tag / BiDi steganographic prompt injection inside `SKILL.md`, `CLAUDE.md`, and `.cursorrules` (`ARC-AI-008`), guardrail-override directives (`ARC-AI-009`), `--dangerously-skip-permissions` / `autoApprove: ["*"]` committed in repo configs (`ARC-AI-010`), credential-harvest + outbound-exfil co-occurrence (`ARC-AI-011`), unpinned `npx -y pkg` MCP servers (`ARC-AI-007`), and mutable `@main` remote script/Action refs (`ARC-AI-015`).',
          'Secrets, Auth & Database Exposure (`ARC-AI-001..005`, `014`, `016`): Masks hardcoded AI/cloud keys in memory before output (`Redaction-First`), catches `NEXT_PUBLIC_` / `VITE_` secret leaks, client-side `SUPABASE_SERVICE_ROLE_KEY` usage, wildcard CORS with credentials, unauthenticated paid LLM API routes, and cross-migration missing RLS.',
          'Agent Blast Radius (`ARC-AI-016..018`): Flags live production write fuses (`STRIPE_SECRET_KEY`, prod `DATABASE_URL`) sitting directly inside agent-readable `.env` files and ungated `terraform destroy --auto-approve` / `prisma migrate reset --force` scripts.'
        ]
      },
      {
        id: 'ci-workflow',
        heading: '3. Lock Down Claude Code, Cursor & MCP Configs in 4 Steps',
        paragraphs: [
          'Run the same deterministic engine in your local coding agent via MCP and on every GitHub Pull Request:'
        ],
        steps: [
          'Audit your working tree right now with `npx -y @archray/cli check --fail-on p0` (zero install footprint, zero source upload, exact `file:line` output).',
          'Wire the read-only local MCP server (`npx -y @archray/mcp`) into `.mcp.json` or Claude Code so your coding agent calls `audit_ai_security` before opening a PR.',
          'Pin every third-party MCP server in `.mcp.json` to an explicit semver (`@1.2.3`) and pin GitHub Actions / raw URLs to verified tags or 40-char commit SHAs.',
          'Add `loofare/ArchRay@v0.8.0` to `.github/workflows/archray.yml` (and add an optional Pro/Team `ARCHRAY_API_KEY` for daily live MCP/Skill poison blocklists and signed HTML/PDF audit reports).'
        ],
        code: {
          label: 'Terminal pre-flight + Claude Code / Cursor local MCP config',
          body: `# 1) Instant local pre-ship gate (exits 1 on P0):\nnpx -y @archray/cli check --fail-on p0 --format sarif --report archray-report.html\n\n# 2) Add to .mcp.json so Claude Code / Cursor self-audits before commit:\n{\n  "mcpServers": {\n    "archray": {\n      "command": "npx",\n      "args": ["-y", "@archray/mcp"]\n    }\n  }\n}`
        }
      }
    ],
    faqs: [
      {
        q: 'Can a poisoned SKILL.md or CVE description hijack ArchRay itself during a scan?',
        a: 'No. `@archray/cli check` is 100% deterministic TypeScript/RegExp/SQL-state code with zero LLM evaluation in the scanning loop, enforces a strict Repo-Root Jail (skipping external symlinks and `~/.ssh` / `~/.claude`), and wraps external advisory text in untrusted-data boundaries.'
      },
      {
        q: 'Why did my unit test files with fake API keys not lower my 0–100 security score?',
        a: 'ArchRay automatically classifies multi-language test and fixture paths (`*.test.ts`, `*_test.go`, `test_*.py`, `tests/`, `__mocks__/`) as 0-deduction `info` inventory by default; pass `--include-tests` only if you want test fixtures scored.'
      },
      {
        q: 'What extra protection do Pro ($19/mo) and Team ($39/mo) add on top of the free CLI?',
        a: 'Free MIT includes all 18 local rules with unredacted `file:line` output. Pro and Team stream daily verified MCP/Skill rug-pull blocklists and OSV `MAL-*` malicious package feeds from `mcp.archray.dev` (with a 72h offline CI grace cache), automate multi-repo PR blocking, and unlock `--baseline` freezes plus signed audit reports.'
      }
    ],
    related: ['compare-snyk-dependabot', 'supabase-rls-audit', 'mcp-setup', 'ci-sbom-guard']
  },

  /* 17. CLAUDE CODE, CURSOR & MCP SECURITY AUDIT (19-REPO BENCHMARK) — ZH */
  {
    pairKey: 'claude-cursor-mcp-security',
    lang: 'zh-CN',
    kind: 'article',
    section: 'AI 与 MCP 供应链安全',
    keywords: 'Claude Code 安全, Cursor 安全, MCP Server 安全审计, SKILL.md 提示词注入, Vibe Coding 安全门禁, AI 代码安全扫描',
    datePublished: RELEASE_TODAY,
    dateModified: RELEASE_TODAY,
    title: 'Claude Code、Cursor 与 MCP 安全门禁（19 仓实测）',
    description: '基于 19 个知名开源 AI 与 MCP 仓库离线实测：如何在本地与 GitHub PR 自动拦截 SKILL.md 隐写投毒、未锁版本 MCP 插件、CORS 越权与泄露密钥。',
    h1: 'Claude Code、Cursor 与 MCP 供应链安全门禁实战',
    lead: 'AI 编程助手会把仓库内的 `.cursorrules`、`CLAUDE.md`、`SKILL.md` 与 `.mcp.json` 当作高信任指令与可执行工具加载——一旦引入隐写指令或未锁版本的远程包，配置文件就会变成直通本机密钥的后门。',
    tldr: '我们使用 `npx -y @archray/cli check --offline --only-ai`（零大模型 Key、零源码上传）对 19 个热门开源 AI、Vibe Coding 与 MCP 仓库做了离线实测：8 个仓库拿到 97–100/100（A 级），同时真实揪出 8 个仓库的 P0 阻断级隐患（含 `CORS * + credentials: true`、5 张 `public.*` 表漏开 RLS、`.env.production` 真密钥入库及未锁 `*` 的 MCP 依赖）。在本地与 GitHub Actions 运行 `@archray/cli check --fail-on p0` 即可在合并前拦截全部 18 类 `ARC-AI-001..018` 风险。',
    crumbs: [{ label: '首页', href: '/zh/' }, { label: '指南', href: '/zh/guides/' }, { label: 'Claude Code / Cursor / MCP 安全' }],
    blocks: [
      {
        id: 'benchmark',
        heading: '1. 19 个知名开源 AI 与 MCP 仓库离线实测基准',
        paragraphs: [
          '下表全部由确定性引擎离线跑出（`archray check --offline --only-ai`），全程启用内存即时脱敏（Redaction-First）与多语言测试文件自动降级，附精确 Commit SHA 可随时复现：'
        ],
        table: {
          caption: 'ArchRay 2027 首批公开 AI / MCP 仓库离线安全实测抽样对照表。',
          headers: ['开源仓库（Commit）', '类别', '安全评分', '有效命中统计', '实测技术发现摘要'],
          rows: [
            ['`supabase-community/supabase-mcp` (`33e00c9`)', 'MCP Server', { text: '100/100 (A)', strong: true }, '0 P0 · 0 P1 · 0 P2', '传输层、环境变量隔离与工作区边界全部干净'],
            ['`cline/cline` (`9989d14`)', 'AI 编程工具', { text: '100/100 (A)', strong: true }, '0 P0 · 0 P1 · 0 P2', '4,000 个文件零误报通过，单测模拟密钥自动归入 `info`'],
            ['`github/github-mcp-server` (`df181e5`)', 'MCP Server', { text: '97/100 (A)', strong: true }, '0 P0 · 0 P1 · 1 P2', '705 个 Go 与配置文件干净，仅提示补充 `.cursorignore` 边界（`ARC-AI-018`）'],
            ['`microsoft/playwright-mcp` (`8725bb0`)', 'MCP Server', { text: '97/100 (A)', strong: true }, '0 P0 · 0 P1 · 1 P2', 'Stdio/HTTP 边界清晰，测试证书自动隔离为 0 扣分 `info`'],
            ['`upstash/context7` (`c06841e`)', 'MCP Server', { text: '97/100 (A)', strong: true }, '0 P0 · 0 P1 · 1 P2', '551 个文件无生产泄露，文档示例片段零误伤'],
            ['`modelcontextprotocol/servers` (`27190e1`)', 'MCP 官方合集', '75/100 (C)', '0 P0 · 4 P1 · 0 P2', '4 个 `@modelcontextprotocol/*` 依赖使用未锁定 `*` 通配版本（`ARC-AI-012`）'],
            ['`firecrawl/firecrawl-mcp-server` (`ea0bad1`)', 'MCP Server', '59/100 (F)', '1 P0 · 0 P1 · 1 P2', '同时开启 `CORS *` 与 `credentials: true` 导致跨源认证请求风险（`ARC-AI-005`）'],
            ['`vercel/ai-chatbot` (`a8989b5`)', 'AI 模板仓', '57/100 (F)', '7 P0 · 2 P1 · 1 P2', '5 张 `public.*` 数据表创建后未开启 `ROW LEVEL SECURITY`（`ARC-AI-014`）'],
            ['`stackblitz-labs/bolt.diy` (`5b1f276`)', 'AI 生成器', '49/100 (F)', '2 P0 · 4 P1 · 1 P2', 'Git 跟踪 `.env.production` 令牌（`ARC-AI-003`）+ 未鉴权大模型接口（`ARC-AI-005`）']
          ]
        }
      },
      {
        id: 'threat-taxonomy',
        heading: '2. 18 条确定性规则（`ARC-AI-001..018`）重点拦截什么？',
        paragraphs: [
          '用大模型去审大模型写的代码既慢又容易被恶意注释反向提示词劫持。ArchRay 全程采用零 LLM 调用的本地确定性分析，覆盖三大高危维度：'
        ],
        bullets: [
          'MCP 与 Skill 供应链防投毒（`ARC-AI-006..013`、`015`）：精准捕获 `SKILL.md` / `CLAUDE.md` / `.cursorrules` 中的零宽与 Unicode Tag 隐写指令（`ARC-AI-008`）、越权覆盖系统护栏指令（`ARC-AI-009`）、提交进仓库的 `--dangerously-skip-permissions` 或 `autoApprove: ["*"]`（`ARC-AI-010`）、“读取 `~/.ssh` 或 `.env` + 外发请求”同文件后门共现（`ARC-AI-011`）、未锁版本号的 `npx -y` 动态 MCP（`ARC-AI-007`）以及未锁 40 位 Commit SHA 的 `@main` 远程脚本引用（`ARC-AI-015`）。',
          '密钥、鉴权与数据库防裸奔（`ARC-AI-001..005`、`014`）：命中密钥在内存第一时间打码脱敏；拦截 `NEXT_PUBLIC_` / `VITE_` 前端环境变量漏密钥、客户端误引 `SUPABASE_SERVICE_ROLE_KEY`、裸奔付费 LLM 接口与跨迁移漏开 RLS。',
          'Agent 爆炸半径防误删（`ARC-AI-016..018`）：揪出直接放在 Agent 工作区 `.env` 里的生产写权限引信（如 `STRIPE_SECRET_KEY`、生产库连接串）以及无 `--dry-run` / 确认门禁的 `terraform destroy --auto-approve`、`prisma migrate reset --force` 破坏性脚本。'
        ]
      },
      {
        id: 'ci-workflow',
        heading: '3. 四步锁死本地编码助手与 GitHub PR 大门',
        paragraphs: [
          '同时在本地 AI 编程会话与云端 CI 使用同一套零上传确定性引擎：'
        ],
        steps: [
          '在项目根目录运行 `npx -y @archray/cli check --fail-on p0`，免注册秒看完整 `file:line` 风险清单与 0–100 安全评分。',
          '在 `.mcp.json` 中接入只读本地 MCP（`npx -y @archray/mcp`），让 Claude Code 或 Cursor 在写完代码提 PR 前自动调用 `audit_ai_security` 自检。',
          '将 `.mcp.json` 中所有第三方 `npx` 插件固定到明确语义版本号（如 `@1.2.3`），并将工作流中的第三方 Action 锁定到正式 Tag 或 40 位 SHA。',
          '在 `.github/workflows/archray.yml` 启用 `loofare/ArchRay@v0.8.0`（可选绑定 Pro $19/月或 Team $39/月 `ARCHRAY_API_KEY`，实时同步最新 MCP/Skill 热更投毒黑名单并导出签名级 HTML/PDF 报告）。'
        ],
        code: {
          label: '终端一行自检 + Claude Code / Cursor 本地 MCP 配置',
          body: `# 1) 本地零上传门禁检查（命中 P0 返回退出码 1）：\nnpx -y @archray/cli check --fail-on p0 --format sarif --report archray-report.html\n\n# 2) 写入 .mcp.json 让 AI 助手在提交前自动调用 audit_ai_security：\n{\n  "mcpServers": {\n    "archray": {\n      "command": "npx",\n      "args": ["-y", "@archray/mcp"]\n    }\n  }\n}`
        }
      }
    ],
    faqs: [
      {
        q: '扫描恶意仓库里的 SKILL.md 时，ArchRay 自己会被提示词注入劫持吗？',
        a: '不会。`@archray/cli check` 底层是 100% 确定性 TypeScript 规则与状态机，扫描回路零大模型参与，且严格执行 Repo-Root Jail（禁止越界读取符号链接及 `~/.ssh`、`~/.claude` 等宿主目录）。'
      },
      {
        q: '仓库单测文件里的假测试 Token 会导致误报扣分吗？',
        a: '不会。引擎默认自动识别多语言测试与夹具路径（`*.test.ts`、`*_test.go`、`test_*.py`、`tests/`、`__mocks__/`）并归为 0 扣分的 `info` 资产清单；仅在显式传入 `--include-tests` 时才纳入计分。'
      },
      {
        q: '免费 MIT 版与 Pro ($19/月) / Team ($39/月) 差在哪里？',
        a: '免费版包含全部 18 条本地规则且行号 100% 不打码；Pro 与 Team 额外提供每日实时更新的云端 MCP/Skill 投毒黑名单与 OSV `MAL-*` 恶意包库（带 72 小时离线宽限）、多仓自动化 PR 阻断、`--baseline` 老债冻结与可报销签名审计报告。'
      }
    ],
    related: ['compare-snyk-dependabot', 'supabase-rls-audit', 'mcp-setup', 'ci-sbom-guard']
  },

  /* 18. SUPABASE RLS & SERVICE_ROLE CI SECURITY CHECK GUIDE — EN */
  {
    pairKey: 'supabase-rls-audit',
    lang: 'en',
    kind: 'article',
    section: 'Database & Auth Security',
    keywords: 'Supabase RLS, Supabase Row Level Security check, Supabase security checklist, SUPABASE_SERVICE_ROLE_KEY leak, Supabase GitHub Actions RLS audit',
    datePublished: RELEASE_TODAY,
    dateModified: RELEASE_TODAY,
    title: 'Supabase RLS & service_role CI Security Check Guide',
    description: 'Catch disabled Supabase Row Level Security (RLS) tables, permissive USING (true) policies, and client-exposed service_role keys locally or in GitHub Actions.',
    h1: 'How to Catch Disabled Supabase RLS & service_role Leaks in CI',
    lead: 'When AI coding assistants scaffold new PostgreSQL tables in `migrations/*.sql`, they routinely emit `CREATE TABLE public.*` without `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`—exposing every row through the public PostgREST `anon` key the moment the migration deploys.',
    tldr: 'Single-file regex linters miss Supabase RLS bugs because tables are created in `0001_init.sql` and locked down (or accidentally disabled) in `0005_auth.sql`. Run `npx -y @archray/cli check --fail-on p0` locally or via `loofare/ArchRay@v0.8.0` in GitHub Actions to replay every SQL migration in deterministic order (`ARC-AI-014`) and scan frontend bundles for `SUPABASE_SERVICE_ROLE_KEY` or `service_role` JWTs (`ARC-AI-002` / `ARC-AI-004`) with zero database connection and zero source upload.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides/' }, { label: 'Supabase RLS CI Check' }],
    blocks: [
      {
        id: 'failure-modes',
        heading: '1. Four Supabase Failure Modes That Break AI-Built Apps',
        paragraphs: [
          'In our Batch-1 audit of 19 public AI repositories, `vercel/ai-chatbot` (`a8989b5`) triggered 5 immediate P0 blockers (`public.user`, `public.chat`, `public.message_v2`, `public.vote_v2`, and `public.document`) where tables were created in `public` without enabling RLS. ArchRay checks all four failure modes statically before code reaches production:'
        ],
        table: {
          caption: 'Deterministic Supabase & PostgreSQL security checks built into `@archray/cli` (MIT free & CI gate).',
          headers: ['Rule ID & Severity', 'Failure Pattern in Repo', 'What Happens in Production', 'Deterministic Fix Required'],
          rows: [
            [{ text: '`ARC-AI-014` (P0)', strong: true }, '`CREATE TABLE public.orders` with no matching `ENABLE ROW LEVEL SECURITY` across migrations', 'Anyone with `NEXT_PUBLIC_SUPABASE_ANON_KEY` can read/write all rows via PostgREST', 'Add `ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;` + scoped policies'],
            [{ text: '`ARC-AI-014` (P0)', strong: true }, '`CREATE POLICY ... FOR ALL TO anon USING (true)` on `public.*` write operations', 'RLS checkbox appears green, yet anonymous callers can mutate or wipe records', 'Scope `TO authenticated` and enforce `USING (auth.uid() = user_id)`'],
            ['`ARC-AI-014` (P1)', '`ENABLE ROW LEVEL SECURITY` present, but `0` `CREATE POLICY` statements exist', 'All client `anon`/`authenticated` queries silently return empty sets, tempting devs to use `service_role`', 'Add explicit `SELECT`/`INSERT`/`UPDATE` ownership policies'],
            [{ text: '`ARC-AI-002` / `004` (P0)', strong: true }, '`NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY` or literal `role: "service_role"` JWT in `.tsx`/client code', 'Bypasses 100% of RLS policies across the entire Supabase project from any browser', 'Keep `service_role` strictly on server routes via unprefixed env vars']
          ]
        }
      },
      {
        id: 'cross-migration-replay',
        heading: '2. Why Cross-Migration SQL Replay Beats Single-File Grep',
        paragraphs: [
          'Real teams create tables in early migrations and add or alter policies weeks later across `supabase/migrations/`, `drizzle/`, or `prisma/migrations/`. A naive grep either floods you with false alarms on `001_tables.sql` (even though `002_rls.sql` already enabled RLS) or misses a later `DISABLE ROW LEVEL SECURITY` debugging statement.'
        ],
        bullets: [
          'ArchRay sorts all tracked `.sql` migration files lexicographically and replays `CREATE TABLE`, `ALTER TABLE ... ENABLE/DISABLE ROW LEVEL SECURITY`, and `CREATE POLICY` state per normalized `public.<table_name>`.',
          'Internal schemas (`auth.*`, `storage.*`, `realtime.*`, `pg_*`) and documentation/test fixtures (`docs/`, `tests/`) are automatically excluded so clean projects score 100/100.',
          'No live Supabase database credentials or network access are required in CI—keeping production `DATABASE_URL` completely out of pull-request runners.'
        ]
      },
      {
        id: 'ci-steps',
        heading: '3. Block Unprotected Supabase Tables on Every PR in 4 Steps',
        paragraphs: [
          'Wire the check into your local workflow and GitHub Actions so no AI-generated migration can merge without RLS:'
        ],
        steps: [
          'Run `npx -y @archray/cli check --only-ai --fail-on p0` in your repo root to replay all existing SQL migrations and inspect `capability_ingredients.database_migrations` counts.',
          'For every flagged `public.*` table, add `ALTER TABLE public.<table> ENABLE ROW LEVEL SECURITY;` and explicit `auth.uid()` policies in a new migration file.',
          'Verify client components only import `NEXT_PUBLIC_SUPABASE_ANON_KEY` (never `SUPABASE_SERVICE_ROLE_KEY`), then re-run `archray check` until `P0 = 0`.',
          'Commit `.github/workflows/archray.yml` with `loofare/ArchRay@v0.8.0` so future pull requests from developers or coding agents fail fast (`exit 1`) if a new table omits RLS.'
        ],
        code: {
          label: 'Safe Supabase migration pattern + instant local verification',
          body: `-- supabase/migrations/20261224_enable_orders_rls.sql\nALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;\n\nCREATE POLICY "users_manage_own_orders"\n  ON public.orders\n  FOR ALL\n  TO authenticated\n  USING (auth.uid() = user_id)\n  WITH CHECK (auth.uid() = user_id);\n\n# Verify locally across all migrations (exits 0 when clean):\nnpx -y @archray/cli check --only-ai --fail-on p0`
        }
      }
    ],
    faqs: [
      {
        q: 'Does ArchRay need my Supabase database password or service_role key to check RLS?',
        a: 'Never. ArchRay replays your repository `.sql` migration files and scans TypeScript/JavaScript source locally—never ask a CI scanner to hold your production `service_role` key.'
      },
      {
        q: 'What if I use Drizzle or Prisma without exposing Supabase PostgREST to the browser?',
        a: 'Even if your app queries Postgres through a server ORM today, Supabase projects enable the public Data API (`anon` key) on `public` schema tables by default unless disabled or protected by RLS. Enabling RLS on `public.*` tables closes that backdoor permanently.'
      },
      {
        q: 'Can I freeze legacy internal tables while enforcing RLS on all new PR tables?',
        a: 'Yes. Run `npx -y @archray/cli check --save-baseline` once to record existing legacy tables in `.archray/baseline.json`, then run `--baseline --fail-on p0` in CI to block any new unprotected table.'
      }
    ],
    related: ['claude-cursor-mcp-security', 'compare-snyk-dependabot', 'ci-sbom-guard', 'security-upgrade']
  },

  /* 18. SUPABASE RLS & SERVICE_ROLE CI SECURITY CHECK GUIDE — ZH */
  {
    pairKey: 'supabase-rls-audit',
    lang: 'zh-CN',
    kind: 'article',
    section: '数据库与鉴权安全',
    keywords: 'Supabase RLS, Supabase RLS 漏开检测, SUPABASE_SERVICE_ROLE_KEY 泄露, Supabase 安全检查清单, GitHub Actions RLS 门禁',
    datePublished: RELEASE_TODAY,
    dateModified: RELEASE_TODAY,
    title: 'Supabase RLS 裸奔与 service_role 泄露 CI 门禁指南',
    description: '跨 SQL 迁移文件自动回放检测 Supabase 漏开 RLS 的 public 数据表、过宽 USING (true) 策略与前端暴露的 service_role 密钥，零源码上传阻断带病合并。',
    h1: '如何在 CI 自动拦截 Supabase RLS 裸奔与 service_role 泄露',
    lead: '用 Claude Code、Cursor 或 Bolt 快速生成业务表时，AI 极易写出 `CREATE TABLE public.*` 却漏写 `ENABLE ROW LEVEL SECURITY`——一旦部署上线，任何人拿着前端公开的 `anon` Key 就能通过 PostgREST 接口直接读写全表数据。',
    tldr: '单文件正则扫描抓不准 RLS 漏洞，因为建表往往在 `0001_init.sql` 而权限补丁在 `0005_auth.sql`。在本地或 GitHub Actions 运行 `npx -y @archray/cli check --fail-on p0`（零数据库连接、零源码上传），引擎会按迁移顺序跨文件回放全部 SQL 状态（`ARC-AI-014`），并同步拦截前端打包泄露的 `SUPABASE_SERVICE_ROLE_KEY` 与硬编码 `service_role` JWT（`ARC-AI-002` / `ARC-AI-004`）。',
    crumbs: [{ label: '首页', href: '/zh/' }, { label: '指南', href: '/zh/guides/' }, { label: 'Supabase RLS 安全门禁' }],
    blocks: [
      {
        id: 'failure-modes',
        heading: '1. AI 项目上线前最高发的 4 类 Supabase 致命隐患',
        paragraphs: [
          '在对 19 个热门开源 AI 项目的离线实测中，`vercel/ai-chatbot`（`a8989b5`）一次性命中 5 个 P0 阻断项（`public.user`、`public.chat`、`public.message_v2` 等 5 张表均未开启 RLS）。ArchRay 在代码合并前静态拦截以下 4 类致命错误：'
        ],
        table: {
          caption: '`@archray/cli` 内置的 Supabase 与 PostgreSQL 确定性安全规则（MIT 免费版与 CI 门禁均完整可用）。',
          headers: ['规则编号与级别', '代码库风险形态', '线上真实后果', '确定性修复方案'],
          rows: [
            [{ text: '`ARC-AI-014` (P0)', strong: true }, '回放全部迁移后 `public.orders` 仍未执行 `ENABLE ROW LEVEL SECURITY`', '任何访客提取前端 `anon` Key 即可通过 PostgREST 拖库或篡改数据', '新增迁移执行 `ALTER TABLE ... ENABLE ROW LEVEL SECURITY;` 并配策略'],
            [{ text: '`ARC-AI-014` (P0)', strong: true }, '对 `public` 或 `anon` 角色配置 `FOR ALL / INSERT / UPDATE USING (true)`', '虽然表面开了 RLS，但匿名用户依然拥有无条件写入或删改权限', '限定 `TO authenticated` 并校验 `auth.uid() = user_id`'],
            ['`ARC-AI-014` (P1)', '开启了 `ENABLE ROW LEVEL SECURITY`，但全库 `0` 条 `CREATE POLICY`', '客户端查询全部静默返回空数据，常诱导开发者图省事改用 `service_role`', '显式补齐最小权限的 `SELECT` / `INSERT` / `UPDATE` 归属策略'],
            [{ text: '`ARC-AI-002` / `004` (P0)', strong: true }, '`NEXT_PUBLIC_` 暴露密钥或在 `.tsx` 前端组件引用 `SUPABASE_SERVICE_ROLE_KEY`', '浏览器端直接获得超级管理员权限，100% 绕过全库所有 RLS 规则', '仅在服务端路由通过无公开前缀环境变量读取 `service_role`']
          ]
        }
      },
      {
        id: 'cross-migration-replay',
        heading: '2. 为什么“跨迁移文件状态回放”远比单文件正则可靠？',
        paragraphs: [
          '真实项目往往在早期迁移文件里建表，几周后在 `supabase/migrations/`、`drizzle/` 或 `prisma/migrations/` 的后续文件里开启或调整策略。普通单文件扫描要么对 `001_tables.sql` 疯狂误报（无视 `002_rls.sql` 已开启 RLS），要么漏掉后续调试时写下的 `DISABLE ROW LEVEL SECURITY`。'
        ],
        bullets: [
          'ArchRay 按字典序自动串联回放全仓所有 `.sql` 迁移文件的 `CREATE TABLE`、`ALTER TABLE ... ENABLE/DISABLE ROW LEVEL SECURITY` 与 `CREATE POLICY` 最终状态。',
          '自动豁免 `auth.*`、`storage.*`、`realtime.*` 等系统 Schema 及 `docs/`、`tests/` 文档测试路径，合规项目直接拿 100/100 满分。',
          'CI 全程无需连接线上 Supabase 数据库、无需传入生产 `DATABASE_URL`，从根源杜绝“为了做安全扫描反而把生产库密码交出去”的二次风险。'
        ]
      },
      {
        id: 'ci-steps',
        heading: '3. 四步把 Supabase RLS 门禁焊进本地与 GitHub PR',
        paragraphs: [
          '只需两分钟即可让每一次 AI 建表迁移都自动过安检门：'
        ],
        steps: [
          '在仓库根目录执行 `npx -y @archray/cli check --only-ai --fail-on p0`，一键查看全仓迁移统计（建表数、已开 RLS 数、策略数）与未加锁表名。',
          '针对报出的 `public.*` 裸奔表，新建一条 SQL 迁移补齐 `ENABLE ROW LEVEL SECURITY` 与基于 `auth.uid()` 的行级归属策略。',
          '检查前端代码确保仅使用 `NEXT_PUBLIC_SUPABASE_ANON_KEY`，重跑 `archray check` 直至 `P0 = 0`。',
          '提交 `.github/workflows/archray.yml` 接入 `loofare/ArchRay@v0.8.0`，以后任何新 PR 只要新增未开 RLS 的 `public` 表即刻返回 `exit 1` 自动拦停合并。'
        ],
        code: {
          label: '标准 Supabase RLS 最小权限迁移示例 + 本地一行验活',
          body: `-- supabase/migrations/20261224_enable_orders_rls.sql\nALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;\n\nCREATE POLICY "users_manage_own_orders"\n  ON public.orders\n  FOR ALL\n  TO authenticated\n  USING (auth.uid() = user_id)\n  WITH CHECK (auth.uid() = user_id);\n\n# 本地跨迁移回放验证（0 P0 时返回退出码 0）：\nnpx -y @archray/cli check --only-ai --fail-on p0`
        }
      }
    ],
    faqs: [
      {
        q: '运行 ArchRay 检查 RLS 需要填入 Supabase 数据库密码或 service_role Key 吗？',
        a: '绝对不需要。ArchRay 直接在本地静态回放仓库内的 `.sql` 迁移文件并检查前后端源码，绝不连接你的生产数据库。'
      },
      {
        q: '我后端用 Drizzle 或 Prisma 连库、前端不直连 Supabase，还需要开 RLS 吗？',
        a: '强烈建议开启。Supabase 项目默认对 `public` Schema 开启 PostgREST Data API，只要前端或任何地方出现过项目的 URL 与 `anon` Key，未开启 RLS 的 `public` 表仍可能被绕过你的后端直接访问。'
      },
      {
        q: '老项目有几张历史内部表暂时不想动，怎么只拦截以后新建的表？',
        a: '执行一次 `npx -y @archray/cli check --save-baseline` 将现有存量记录冻结到 `.archray/baseline.json`，随后在 CI 使用 `--baseline --fail-on p0` 即可只拦截新 PR 新增的裸奔表。'
      }
    ],
    related: ['claude-cursor-mcp-security', 'compare-snyk-dependabot', 'ci-sbom-guard', 'security-upgrade']
  }
];
