/* ArchRay advisories live hydration — zero dependencies (v073).
 * Two isolated branches: the homepage highlights (#homeAdvList) never insert
 * banners or <li> elements; the advisories page (#advList) keeps search,
 * filters, live rows and the restrained editorial spotlight.
 */
(function () {
  'use strict';

  function esc(value) {
    return String(value == null ? '' : value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function sev(urgency) {
    return urgency === 'P0_URGENT' ? 'is-p0' : urgency === 'P1_IMPORTANT' ? 'is-p1' : 'is-p2';
  }
  function sevLabel(urgency) {
    return urgency === 'P0_URGENT' ? 'P0 · URGENT' : urgency === 'P1_IMPORTANT' ? 'P1 · IMPORTANT' : 'P2 · LOW';
  }
  function safeVersion(item) {
    return (item.version_guidance && item.version_guidance[0] && item.version_guidance[0].minimal_safe_version) || '—';
  }
  function sortItems(items) {
    var rank = { P0_URGENT: 0, P1_IMPORTANT: 1, P2_LOW: 2 };
    return items.slice().sort(function (a, b) {
      var ap = a.urgent_pinned ? 1 : 0;
      var bp = b.urgent_pinned ? 1 : 0;
      if (ap !== bp) return bp - ap;
      var ar = rank[a.urgency] == null ? 9 : rank[a.urgency];
      var br = rank[b.urgency] == null ? 9 : rank[b.urgency];
      if (ar !== br) return ar - br;
      return String(b.verified_at || '').localeCompare(String(a.verified_at || ''));
    });
  }
  function feedConfig(el) {
    var primary = el.getAttribute('data-live-feed') || 'https://mcp.archray.dev/v1/feed.json';
    var fallback = el.getAttribute('data-fallback-feed') || '/advisories/feed.json';
    try {
      var override = new URLSearchParams(location.search).get('feed');
      if (override) { primary = override; fallback = override; }
    } catch (e) { /* ignore */ }
    return { primary: primary, fallback: fallback };
  }
  function fetchWithTimeout(url, timeoutMs) {
    if (!url) return Promise.reject(new Error('no feed'));
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, timeoutMs || 4000);
    return fetch(url, { headers: { accept: 'application/json' }, signal: controller ? controller.signal : undefined }).then(function (res) {
      clearTimeout(timer);
      if (!res.ok) throw new Error('feed status ' + res.status);
      return res.json();
    }).catch(function (err) { clearTimeout(timer); throw err; });
  }

  function drawer(item, isZh) {
    var old = document.getElementById('advLiveDrawer');
    if (old) old.remove();
    function versionTable() {
      var rows = (item.version_guidance || []).map(function (g) {
        return '<tr><th scope="row"><code>' + esc(g.branch) + '</code></th><td><code>' + esc(g.affected_range) + '</code></td><td><strong>' + esc(g.minimal_safe_version) + '</strong></td><td>' + esc(g.breaking_change_risk) + (g.branch_eol ? ' (EOL)' : '') + '</td></tr>';
      }).join('');
      return '<div class="table-scroll"><table class="spec-table"><thead><tr><th>' + (isZh ? '分支' : 'Branch') + '</th><th>' + (isZh ? '受影响范围' : 'Affected') + '</th><th>' + (isZh ? '最小安全版本' : 'Minimum safe') + '</th><th>' + (isZh ? '风险' : 'Risk') + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    }
    var sig = [].concat(item.signals && item.signals.cve_ids || [], item.signals && item.signals.ghsa_ids || []).map(function (x) { return '<span class="eco-badge">' + esc(x) + '</span>'; }).join(' ');
    var sources = (item.sources || []).map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.url) + '</a></li>'; }).join('');
    var host = document.createElement('div');
    host.id = 'advLiveDrawer';
    host.className = 'adv-drawer-backdrop';
    host.innerHTML = '<aside class="adv-drawer" role="dialog" aria-modal="true" aria-labelledby="advDrawerTitle">' +
      '<div class="adv-drawer-head"><div><span class="sev-badge ' + sev(item.urgency) + '">' + sevLabel(item.urgency) + '</span> <span class="eco-badge">' + esc(item.component.ecosystem) + '</span></div><button type="button" class="adv-drawer-close" aria-label="' + (isZh ? '关闭' : 'Close') + '">×</button></div>' +
      '<h2 id="advDrawerTitle">' + esc(item.component.name) + ' · ' + esc(item.advisory_id) + '</h2>' +
      '<p class="guide-lead">' + esc(item.public_summary[isZh ? 'zh-CN' : 'en']) + '</p>' +
      '<h3>' + (isZh ? '分支最小安全版本' : 'Minimum safe versions') + '</h3>' + versionTable() +
      '<h3>' + (isZh ? '漏洞信号' : 'Signals') + '</h3><p>' + (sig || (isZh ? '暂无公开 CVE/GHSA' : 'No public CVE/GHSA')) + '</p>' +
      '<h3>' + (isZh ? '本地验证命令' : 'Local verification') + '</h3><div class="code-block"><div class="code-head"><span>terminal</span></div><pre><code>archray audit . --advisory ' + esc(item.advisory_id) + ' --prompt</code></pre></div>' +
      '<h3>' + (isZh ? '官方一手来源' : 'Official sources') + '</h3><ul class="source-list">' + sources + '</ul>' +
      '<p class="adv-drawer-note">' + (isZh ? '实时插播：该卡尚未生成静态详情页，先在此阅读公开决策层。' : 'Live insertion: no static detail page yet; this drawer exposes the public decision layer.') + '</p></aside>';
    document.body.appendChild(host);
    document.body.style.overflow = 'hidden';
    host.addEventListener('click', function (e) { if (e.target === host) close(); });
    host.querySelector('.adv-drawer-close').addEventListener('click', close);
    document.addEventListener('keydown', function escClose(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', escClose); } });
    function close() { host.remove(); document.body.style.overflow = ''; }
  }

  /* ---------------- homepage: highlight cards only ---------------- */
  function initHome() {
    var list = document.getElementById('homeAdvList');
    if (!list) return;
    var isZh = (list.getAttribute('data-locale') || document.documentElement.lang) === 'zh-CN';
    var config = feedConfig(list);

    function apply(feed) {
      if (!feed || !Array.isArray(feed.items) || !feed.items.length) return;
      var picks = sortItems(feed.items).slice(0, 3);
      if (!picks.length) return;
      list.innerHTML = picks.map(function (item) {
        var summary = item.public_summary && item.public_summary[isZh ? 'zh-CN' : 'en'] || '';
        var href = item.has_static_page === false ? '#' : (isZh ? item.path_zh : item.path_en) || '#';
        return '<a class="home-adv-card" data-advisory="' + esc(item.advisory_id) + '" href="' + esc(href) + '">' +
          '<span class="sev-badge ' + sev(item.urgency) + '">' + sevLabel(item.urgency) + '</span>' +
          '<span class="eco-badge">' + esc(item.component.ecosystem) + '</span>' +
          '<strong>' + esc(item.component.name) + ' · ' + esc(item.advisory_id) + '</strong>' +
          '<span class="home-adv-copy">' + esc(summary) + '</span>' +
          '<span class="ver-badge">→ ' + esc(safeVersion(item)) + '</span></a>';
      }).join('');
      Array.prototype.slice.call(list.querySelectorAll('.home-adv-card')).forEach(function (anchor, index) {
        var item = picks[index];
        if (item.has_static_page === false) {
          anchor.addEventListener('click', function (e) { e.preventDefault(); drawer(item, isZh); });
        }
      });
    }

    fetchWithTimeout(config.primary, 4000).then(apply).catch(function () {
      fetchWithTimeout(config.fallback, 2500).then(apply).catch(function () { /* keep static cards */ });
    });
  }

  /* ---------------- advisories page: search, filters, live rows, spotlight ---------------- */
  function initAdvisories() {
    var list = document.getElementById('advList');
    if (!list) return;
    var isZh = (list.getAttribute('data-locale') || document.documentElement.lang) === 'zh-CN';
    var empty = document.getElementById('advEmpty');
    var search = document.getElementById('advSearch');
    var filters = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
    var staticUpdated = list.getAttribute('data-static-updated') || '';
    var staticIds = new Set();

    Array.prototype.slice.call(list.querySelectorAll('[data-advisory]')).forEach(function (item) {
      var id = item.getAttribute('data-advisory');
      if (id) staticIds.add(id);
      item.setAttribute('data-search', (item.getAttribute('data-search') || '') + ' ' + (item.textContent || '').toLowerCase());
    });

    function matches(item) {
      var query = (search && search.value || '').trim().toLowerCase();
      if (query && (item.getAttribute('data-search') || '').indexOf(query) < 0) return false;
      var active = filters.filter(function (b) { return b.classList.contains('is-active'); })[0];
      var filter = active ? active.getAttribute('data-filter') : 'all';
      if (filter === 'all') return true;
      return item.getAttribute('data-urgency') === filter || item.getAttribute('data-eco') === filter;
    }

    function apply() {
      var visible = 0;
      Array.prototype.slice.call(list.querySelectorAll('.adv-item')).forEach(function (item) {
        var ok = matches(item);
        item.hidden = !ok;
        if (ok) visible += 1;
      });
      if (empty) empty.hidden = visible !== 0;
    }

    filters.forEach(function (button) {
      button.addEventListener('click', function () {
        filters.forEach(function (b) { b.classList.toggle('is-active', b === button); b.setAttribute('aria-pressed', b === button ? 'true' : 'false'); });
        apply();
      });
    });
    if (search) search.addEventListener('input', apply);

    function addRow(item, pinned) {
      var urgency = item.urgency || 'P2_LOW';
      var summary = item.public_summary && item.public_summary[isZh ? 'zh-CN' : 'en'] || '';
      var safe = safeVersion(item);
      var ids = [].concat(item.signals && item.signals.cve_ids || [], item.signals && item.signals.ghsa_ids || []).slice(0, 2).join(' · ');
      var href = item.has_static_page === false ? '#' : (isZh ? item.path_zh : item.path_en) || '#';
      var li = document.createElement('li');
      li.className = 'adv-item';
      li.setAttribute('data-urgency', sevLabel(urgency).slice(0, 2).toLowerCase());
      li.setAttribute('data-eco', String(item.component.ecosystem || '').toLowerCase());
      li.setAttribute('data-advisory', item.advisory_id);
      li.setAttribute('data-search', [item.component.name, item.advisory_id, ids, summary].join(' ').toLowerCase());
      li.innerHTML = '<a class="adv-row" href="' + esc(href) + '"' + (pinned ? ' data-urgent-pinned="true"' : '') + '>' +
        '<div class="adv-row-head"><span class="sev-badge ' + sev(urgency) + '">' + sevLabel(urgency) + '</span><span class="eco-badge">' + esc(item.component.ecosystem) + '</span><span class="ver-badge">→ ' + esc(safe) + '</span><span class="adv-row-arrow">' + (isZh ? '查看 →' : 'View →') + '</span></div>' +
        '<h2 class="adv-row-title">' + esc(item.component.name) + ' · ' + esc(item.advisory_id) + '</h2><p class="adv-row-summary">' + esc(summary) + '</p><div class="adv-row-meta"><span>' + esc(ids) + '</span><span>' + (isZh ? '实时' : 'Live') + '</span></div></a>';
      var anchor = li.querySelector('a');
      if (item.has_static_page === false) {
        anchor.addEventListener('click', function (e) { e.preventDefault(); drawer(item, isZh); });
      }
      list.insertBefore(li, list.firstChild);
      anchor.querySelectorAll('*').forEach(function (el) { el.setAttribute('data-live', '1'); });
    }

    function banner(item) {
      if (document.getElementById('advUrgentBanner')) return;
      var el = document.createElement('div');
      el.id = 'advUrgentBanner';
      el.className = 'adv-spotlight';
      var href = item.has_static_page === false ? '#' : (isZh ? item.path_zh : item.path_en) || '#';
      el.innerHTML = '<span class="sev-badge is-p0">P0</span>' +
        '<span class="adv-spotlight-label">' + (isZh ? '最新置顶' : 'Pinned') + '</span>' +
        '<span class="adv-spotlight-text">' + esc(item.component.name) + ' (' + esc(item.advisory_id) + ') · ' + (isZh ? '最小安全版 ' : 'min safe ') + esc(safeVersion(item)) + '</span>' +
        '<a class="adv-spotlight-link" href="' + esc(href) + '">' + (isZh ? '查看详情 →' : 'Read advisory →') + '</a>' +
        '<button type="button" class="adv-spotlight-close" aria-label="' + (isZh ? '关闭' : 'Dismiss') + '">×</button>';
      var freshness = document.querySelector('.adv-freshness');
      if (freshness) {
        freshness.insertAdjacentElement('afterend', el);
      } else {
        var anchor = document.getElementById('advList');
        if (!anchor || !anchor.parentNode) return;
        anchor.parentNode.insertBefore(el, anchor);
      }
      el.querySelector('.adv-spotlight-close').addEventListener('click', function () { el.remove(); });
      if (item.has_static_page === false) {
        el.querySelector('.adv-spotlight-link').addEventListener('click', function (e) { e.preventDefault(); drawer(item, isZh); });
      }
    }

    function refreshStats(feed) {
      var values = [feed.total, feed.p0_count, feed.p1_count, (feed.ecosystems || []).length];
      document.querySelectorAll('.adv-stat strong').forEach(function (el, i) { if (values[i] != null) el.textContent = values[i]; });
      var date = document.querySelector('.adv-freshness-date');
      if (date && feed.updated_at) date.textContent = (isZh ? '最近更新 ' : 'Updated ') + String(feed.updated_at).slice(0, 10);
    }

    var config = feedConfig(list);

    function applyFeed(feed) {
      if (!feed || !feed.items) return;
      refreshStats(feed);
      var fresh = feed.items.filter(function (item) { return (item.urgency === 'P0_URGENT' || item.urgency === 'P1_IMPORTANT') && !staticIds.has(item.advisory_id); }).slice(0, 3);
      fresh.reverse().forEach(function (item) { addRow(item, item.urgency === 'P0_URGENT' && item.urgent_pinned); });
      var pinned = feed.items.filter(function (item) {
        return item.urgency === 'P0_URGENT'
          && (item.urgent_pinned || String(item.verified_at || '') > staticUpdated)
          && !staticIds.has(item.advisory_id);
      });
      pinned.slice(0, 1).forEach(banner);
      apply();
    }

    fetchWithTimeout(config.primary, 4000).then(applyFeed).catch(function () {
      fetchWithTimeout(config.fallback, 2500).then(applyFeed).catch(function () { /* static list remains usable offline */ });
    });
    apply();
  }

  function boot() {
    initHome();
    initAdvisories();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
