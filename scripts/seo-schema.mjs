#!/usr/bin/env node
/**
 * Unified Schema.org JSON-LD builder for all archray.dev pages.
 * Single source of truth for WebSite, Person, SoftwareApplication, WebPage,
 * CollectionPage, TechArticle, ItemList, BreadcrumbList, HowTo, and FAQPage.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const ORIGIN = 'https://archray.dev';
export const TODAY = '2026-11-30';
export const FIRST_PUBLISHED = '2026-11-17';

const pkg = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const tech = JSON.parse(readFileSync(path.join(ROOT, 'knowledge', 'tech.json'), 'utf8'));
const brandsSrc = readFileSync(path.join(ROOT, 'viewer', 'src', 'brands.generated.ts'), 'utf8');

export const VERSION = pkg.version;
export const TECH_HINT_COUNT = Array.isArray(tech.entries) ? tech.entries.length : 0;
export const BRAND_ICON_COUNT = (brandsSrc.match(/^\s*"id":\s*"/gm) || []).length;

/** Strip inline markdown backticks for plain-text structured data / feeds / meta. */
export function plainText(str) {
  return String(str ?? '').replace(/`([^`]+)`/g, '$1').trim();
}

export function baseEntities({ isZh = false, dateModified = TODAY, imageUrl } = {}) {
  const shareImg = imageUrl || (isZh ? `${ORIGIN}/share.png` : `${ORIGIN}/share-en.png`);
  return [
    {
      '@type': 'WebSite',
      '@id': `${ORIGIN}/#website`,
      url: `${ORIGIN}/`,
      name: 'ArchRay',
      description: isZh
        ? 'AI 优先的分层空间架构可视化工具：从真实仓库源码生成可分层、可交互、可离线分享的 3D/2D 单文件 HTML 架构图。'
        : 'AI-first layered architecture visualiser that turns real repository source into offline 3D/2D single-file HTML maps with file-and-line evidence.',
      inLanguage: isZh ? ['zh-CN', 'en'] : ['en', 'zh-CN'],
      publisher: { '@id': `${ORIGIN}/#person` }
    },
    {
      '@type': 'Person',
      '@id': `${ORIGIN}/#person`,
      name: 'David Yin',
      url: 'https://davidyin.dev',
      email: 'hello@archray.dev',
      sameAs: ['https://github.com/loofare']
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${ORIGIN}/#software`,
      name: 'ArchRay',
      description: isZh
        ? 'AI 优先的架构可视化工具，装入项目后在 Claude Code、Cursor、Antigravity、Pi 或 Codex 中读取真实源码并构建零依赖、离线单文件 3D/2D 架构图，每个模块与依赖均附带文件与行号证据。'
        : 'AI-first codebase architecture visualiser for Claude Code, Cursor, Antigravity, Pi, and Codex that builds offline single-file 3D/2D HTML architecture maps grounded in verified source paths.',
      applicationCategory: 'DeveloperApplication',
      applicationSubCategory: isZh ? '软件架构可视化与代码库分析' : 'Architecture visualization and codebase mapping',
      operatingSystem: 'macOS, Linux, Windows',
      softwareVersion: VERSION,
      softwareRequirements: 'Node.js 20+',
      datePublished: FIRST_PUBLISHED,
      dateModified,
      url: `${ORIGIN}/`,
      image: shareImg,
      screenshot: shareImg,
      downloadUrl: 'https://github.com/loofare/ArchRay/releases/latest',
      releaseNotes: `https://github.com/loofare/ArchRay/releases/tag/v${VERSION}`,
      codeRepository: 'https://github.com/loofare/ArchRay',
      license: 'https://opensource.org/license/mit',
      sameAs: ['https://github.com/loofare/ArchRay'],
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      },
      author: { '@id': `${ORIGIN}/#person` },
      featureList: isZh
        ? [
            'L0-L9 十层 3D 空间透视与 2D Bento 确定性架构图',
            '零依赖、零源码上传的离线单文件 HTML 交付',
            '源码路径、文件与行号证据链（区分实测与静态估算）',
            '架构健康度热点诊断与可替代性迁移 Prompt',
            '原生集成 Claude Code、Cursor、Antigravity、Pi 与 Codex',
            `离线内嵌 ${BRAND_ICON_COUNT} 枚矢量品牌徽标与 ${TECH_HINT_COUNT} 条技术识别提示`,
            '无裁切全景 PNG 与离线二维码海报导出',
            '项目内自包含更新（SHA-256 校验）与干净卸载'
          ]
        : [
            'L0-L9 layered 3D Spatial Atrium and 2D Bento architecture maps via deterministic ELK layout',
            'Zero-upload offline single-file HTML (.archray/index.html)',
            'Verified source paths and file:line evidence separating measured vs static estimates',
            'Architecture health hotspots and replaceability migration prompts',
            'Native integration for Claude Code, Cursor, Antigravity, Pi, and Codex',
            `Offline embedded ${BRAND_ICON_COUNT} vector brand logos and ${TECH_HINT_COUNT} tech classification hints`,
            'Unclipped full-bounds PNG export and offline QR share posters',
            'Self-contained in-project SHA-256 update and clean uninstall'
          ]
    }
  ];
}

export function buildHomeGraph({ lang, url, title, description, imageUrl, datePublished = FIRST_PUBLISHED, dateModified = TODAY, faqs }) {
  const isZh = lang === 'zh-CN';
  const pageId = `${url}#webpage`;
  const breadcrumbId = `${url}#breadcrumb`;
  const howtoId = `${url}#howto`;
  const faqId = `${url}#faq`;

  const crumbs = isZh
    ? [
        { '@type': 'ListItem', position: 1, name: 'ArchRay 中文首页', item: url }
      ]
    : [
        { '@type': 'ListItem', position: 1, name: 'ArchRay', item: url }
      ];

  const howTo = isZh
    ? {
        '@type': 'HowTo',
        '@id': howtoId,
        name: '如何使用 ArchRay 从真实源码生成离线 3D 架构图',
        description: '在项目根目录安装 ArchRay，在 AI 编程助手里运行 /archray，离线打开并分享生成的架构图。',
        inLanguage: 'zh-CN',
        totalTime: 'PT2M',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: '第一步：复制安装命令，在项目根目录运行',
            text: '运行 install.sh 安装命令并指定宿主（claude、cursor、antigravity、pi、codex 或 all），CLI 与 Skill 将自包含安装在 .archray/tool。'
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: '第二步：安装好后，在 AI 会话中输入 /archray',
            text: '开启新会话运行 /archray（Codex 使用 $archray），AI 会通读仓库源码、提取模块与依赖证据到 .archray/graph.json，并由引擎确定性构建单文件 HTML。'
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: '离线打开、按层切片并导出分享',
            text: '在任意浏览器通过 file:// 直接打开 .archray/index.html，按 L0-L9 层筛选、切换健康度或可替代性视图，或导出高清整图 PNG 与二维码海报。'
          }
        ]
      }
    : {
        '@type': 'HowTo',
        '@id': howtoId,
        name: 'How to generate an offline 3D architecture map from real source code with ArchRay',
        description: 'Install ArchRay into your repository root, run /archray in your AI coding agent, and open or share the self-contained single-file HTML view.',
        inLanguage: 'en',
        totalTime: 'PT2M',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Step 1: Copy install command & run in repo root',
            text: 'Run install.sh targeting your AI coding host (claude, cursor, antigravity, pi, codex, or all) to unpack the self-contained CLI and skill into .archray/tool.'
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Step 2: Once installed, run /archray in your AI session',
            text: 'Invoke /archray (or $archray on Codex) so your coding agent reads real source code into .archray/graph.json and triggers ArchRay deterministic validation and build.'
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Explore layers offline and share',
            text: 'Open .archray/index.html directly over file://, filter across L0-L9 layers, inspect health hotspots and replaceability options, or export full-bounds PNGs and offline QR posters.'
          }
        ]
      };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...baseEntities({ isZh, dateModified, imageUrl }),
      {
        '@type': 'WebPage',
        '@id': pageId,
        url,
        name: title,
        description,
        inLanguage: lang,
        datePublished,
        dateModified,
        isPartOf: { '@id': `${ORIGIN}/#website` },
        about: { '@id': `${ORIGIN}/#software` },
        breadcrumb: { '@id': breadcrumbId },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: imageUrl,
          width: 1200,
          height: 630
        },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.hero-lead', '.faq-item summary', '.faq-item p']
        },
        mainEntity: { '@id': faqId }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: crumbs
      },
      howTo,
      {
        '@type': 'FAQPage',
        '@id': faqId,
        inLanguage: lang,
        isPartOf: { '@id': pageId },
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: plainText(item.q),
          acceptedAnswer: { '@type': 'Answer', text: plainText(item.a) }
        }))
      }
    ]
  };
}

export function buildDemoGraph({ title, description, dateModified = TODAY } = {}) {
  const canonical = `${ORIGIN}/demo`;
  const pageId = `${canonical}#webpage`;
  const breadcrumbId = `${canonical}#breadcrumb`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...baseEntities({ isZh: false, dateModified, imageUrl: `${ORIGIN}/share-en.png` }),
      {
        '@type': 'WebPage',
        '@id': pageId,
        url: canonical,
        name: title,
        description,
        inLanguage: ['en', 'zh-CN'],
        datePublished: FIRST_PUBLISHED,
        dateModified,
        isPartOf: { '@id': `${ORIGIN}/#website` },
        about: { '@id': `${ORIGIN}/#software` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${ORIGIN}/share-en.png`,
          width: 1200,
          height: 630
        },
        breadcrumb: { '@id': breadcrumbId }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ArchRay', item: `${ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Live 3D Sandbox', item: canonical }
        ]
      }
    ]
  };
}

export function buildGuideGraph({
  page,
  canonicalUrl,
  crumbs,
  imageUrl,
  figureImages = [],
  wordCount = 0,
  datePublished = FIRST_PUBLISHED,
  dateModified = TODAY,
  itemList = []
}) {
  const isZh = page.lang === 'zh-CN';
  const webPageId = `${canonicalUrl}#webpage`;
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;
  const isHub = page.kind === 'hub';

  const graph = [
    ...baseEntities({ isZh, dateModified, imageUrl })
  ];

  const primaryImage = { '@type': 'ImageObject', url: imageUrl, width: 1200, height: 630 };
  const allImages = [
    primaryImage,
    ...figureImages.map((img) => ({
      '@type': 'ImageObject',
      url: `${ORIGIN}${img.src}`,
      width: img.width,
      height: img.height,
      caption: plainText(img.caption || img.alt)
    }))
  ];

  if (isHub) {
    const itemListId = `${canonicalUrl}#itemlist`;
    graph.push({
      '@type': 'CollectionPage',
      '@id': webPageId,
      url: canonicalUrl,
      name: plainText(page.title),
      headline: plainText(page.h1),
      description: plainText(page.description),
      inLanguage: page.lang,
      datePublished,
      dateModified,
      isPartOf: { '@id': `${ORIGIN}/#website` },
      about: { '@id': `${ORIGIN}/#software` },
      breadcrumb: { '@id': breadcrumbId },
      primaryImageOfPage: primaryImage,
      mainEntity: { '@id': itemListId },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.answer-box p']
      }
    });
    graph.push({
      '@type': 'ItemList',
      '@id': itemListId,
      name: plainText(page.h1),
      numberOfItems: itemList.length,
      itemListElement: itemList.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: plainText(item.title),
        description: plainText(item.desc),
        url: `${ORIGIN}${item.href}`
      }))
    });
  } else {
    const articleId = `${canonicalUrl}#article`;
    graph.push({
      '@type': 'WebPage',
      '@id': webPageId,
      url: canonicalUrl,
      name: plainText(page.title),
      description: plainText(page.description),
      inLanguage: page.lang,
      datePublished,
      dateModified,
      isPartOf: { '@id': `${ORIGIN}/#website` },
      about: { '@id': `${ORIGIN}/#software` },
      breadcrumb: { '@id': breadcrumbId },
      primaryImageOfPage: primaryImage,
      mainEntity: { '@id': articleId }
    });
    graph.push({
      '@type': 'TechArticle',
      '@id': articleId,
      url: canonicalUrl,
      headline: plainText(page.h1),
      name: plainText(page.title),
      description: plainText(page.description),
      inLanguage: page.lang,
      datePublished,
      dateModified,
      author: { '@id': `${ORIGIN}/#person` },
      publisher: { '@id': `${ORIGIN}/#person` },
      about: { '@id': `${ORIGIN}/#software` },
      isPartOf: { '@id': `${ORIGIN}/#website` },
      mainEntityOfPage: { '@id': webPageId },
      articleSection: page.section || (isZh ? '架构指南' : 'Architecture Guides'),
      keywords: page.keywords || '',
      wordCount,
      proficiencyLevel: page.proficiencyLevel || 'Beginner to Intermediate',
      dependencies: 'Node.js 20+',
      image: allImages,
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.answer-box p', '.guide-faq summary', '.guide-faq p']
      }
    });
  }

  graph.push({
    '@type': 'BreadcrumbList',
    '@id': breadcrumbId,
    itemListElement: crumbs.map((c, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: c.label,
      item: c.href ? `${ORIGIN}${c.href}` : canonicalUrl
    }))
  });

  if (page.howTo) {
    graph.push({
      '@type': 'HowTo',
      '@id': `${canonicalUrl}#howto`,
      name: plainText(page.howTo.name),
      inLanguage: page.lang,
      totalTime: page.howTo.totalTime,
      step: page.howTo.steps.map((s, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: plainText(s.name),
        text: plainText(s.text)
      }))
    });
  }

  if (page.faqs && page.faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      inLanguage: page.lang,
      isPartOf: { '@id': webPageId },
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: plainText(f.q),
        acceptedAnswer: { '@type': 'Answer', text: plainText(f.a) }
      }))
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
