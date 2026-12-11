/* ==========================================================================
   ArchRay Guides Controller — Theme Toggle, Mobile Nav, Copy Code & Scroll Bar
   ========================================================================== */
(function () {
  'use strict';

  function initTheme() {
    var root = document.documentElement;
    var btn = document.getElementById('themeToggle');
    var stored = null;
    try {
      stored = localStorage.getItem('archray-theme');
    } catch {
      stored = null;
    }
    var theme = stored === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', theme);

    function syncLabel() {
      if (!btn) return;
      var lbl = btn.querySelector('[data-theme-label]');
      if (!lbl) return;
      var lang = root.lang || 'en';
      var labels = { zh: ['深色', '浅色'], ja: ['ダーク', 'ライト'], ko: ['다크', '라이트'], de: ['Dunkel', 'Hell'], es: ['Oscuro', 'Claro'] };
      var pair = labels[lang.slice(0, 2)] || ['Dark', 'Light'];
      lbl.textContent = theme === 'light' ? pair[0] : pair[1];
    }

    syncLabel();
    if (btn) {
      btn.addEventListener('click', function () {
        theme = theme === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', theme);
        try {
          localStorage.setItem('archray-theme', theme);
        } catch {
          // ignore storage errors
        }
        syncLabel();
      });
    }
  }

  function initNav() {
    var toggle = document.getElementById('navToggle');
    var menu = document.getElementById('primaryNav');
    if (!toggle || !menu) return;

    function close() {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !menu.classList.contains('is-open');
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', close);
    });

    document.addEventListener('click', function (e) {
      if (!menu.classList.contains('is-open')) return;
      if (!menu.contains(e.target) && !toggle.contains(e.target)) close();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1240) close();
    });
  }

  function initCopyButtons() {
    var isZh = document.documentElement.lang === 'zh-CN';
    var copiedLabel = isZh ? '已复制 ✓' : 'Copied ✓';
    var copyLabel = isZh ? '复制' : 'Copy';

    document.querySelectorAll('[data-copy-code]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var block = btn.closest('.code-block');
        var codeEl = block ? block.querySelector('pre code') : null;
        if (!codeEl) return;
        var raw = (codeEl.textContent || '').trim();
        var cleaned = raw.replace(/^\$\s+/gm, '');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(cleaned).catch(function () {});
        }
        btn.textContent = copiedLabel;
        setTimeout(function () {
          btn.textContent = copyLabel;
        }, 1500);
      });
    });
  }

  function initScrollBar() {
    var bar = document.getElementById('scrollProgressBar');
    if (!bar) return;
    var pending = false;

    function update() {
      var scrollY = window.scrollY || window.pageYOffset || 0;
      var doc = document.documentElement;
      var max = Math.max(1, doc.scrollHeight - window.innerHeight);
      var p = Math.max(0, Math.min(1, scrollY / max));
      bar.style.setProperty('--scroll-progress', p.toFixed(4));
    }

    window.addEventListener('scroll', function () {
      if (pending) return;
      pending = true;
      requestAnimationFrame(function () {
        pending = false;
        update();
      });
    }, { passive: true });
    update();
  }

  function initLangMenu() {
    var root = document.querySelector('[data-lang-menu]');
    if (!root) return;
    var trigger = root.querySelector('[data-lang-trigger]');
    var pop = root.querySelector('[data-lang-pop]');
    if (!trigger || !pop) return;
    function close() {
      pop.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
    }
    function open() {
      pop.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      var first = pop.querySelector('a');
      if (first) first.focus();
    }
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      if (pop.hidden) open(); else close();
    });
    pop.addEventListener('click', function (e) {
      if (e.target.closest('a')) close();
      e.stopPropagation();
    });
    document.addEventListener('click', function (e) {
      if (!root.contains(e.target)) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initTheme();
      initNav();
      initLangMenu();
      initCopyButtons();
      initScrollBar();
    });
  } else {
    initTheme();
    initNav();
    initLangMenu();
    initCopyButtons();
    initScrollBar();
  }
})();

/* ==========================================================================
   v072 — universal page share dialog for generated content pages
   ========================================================================== */
(function () {
  'use strict';


  function initShare() {
    var trigger = document.getElementById('shareToggle');
    if (!trigger) return;

    var dialog = document.getElementById('pageShareDialog');
    if (!dialog) {
      dialog = document.createElement('div');
      dialog.id = 'pageShareDialog';
      dialog.className = 'page-share-backdrop';
      dialog.hidden = true;
      dialog.innerHTML = [
        '<div class="page-share-dialog" role="dialog" aria-modal="true" aria-labelledby="pageShareTitle">',
        '  <div class="page-share-head">',
        '    <div><p class="page-share-kicker">ArchRay</p><h2 id="pageShareTitle">分享此页</h2></div>',
        '    <button type="button" class="page-share-close" data-share-close aria-label="关闭共享弹窗">×</button>',
        '  </div>',
        '  <div class="page-share-url"><input type="text" readonly data-share-url aria-label="当前页面链接" /><button type="button" data-share-copy>复制链接</button></div>',
        '  <div class="page-share-actions">',
        '    <button type="button" data-share-native hidden>系统分享</button>',
        '    <a data-share-x href="#" target="_blank" rel="noopener noreferrer">X</a>',
        '    <a data-share-li href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>',
        '    <a href="/#top">首页二维码海报</a>',
        '  </div>',
        '  <p class="page-share-status" data-share-status aria-live="polite"></p>',
        '  <p class="page-share-hint">分享的是干净链接，不包含本地路径、密钥或私有项目信息。</p>',
        '</div>'
      ].join('');
      document.body.appendChild(dialog);
    }

    var isZh = document.documentElement.lang === 'zh-CN';
    var input = dialog.querySelector('[data-share-url]');
    var status = dialog.querySelector('[data-share-status]');
    var nativeBtn = dialog.querySelector('[data-share-native]');
    var cleanUrl = location.origin + location.pathname + location.search;
    var title = document.title;

    dialog.querySelector('#pageShareTitle').textContent = title;
    input.value = cleanUrl;
    dialog.querySelector('[data-share-x]').href = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(cleanUrl) + '&text=' + encodeURIComponent(title);
    dialog.querySelector('[data-share-li]').href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(cleanUrl);
    if (navigator.share) nativeBtn.hidden = false;

    function open() {
      dialog.hidden = false;
      document.body.style.overflow = 'hidden';
      input.focus();
      input.select();
    }
    function close() {
      dialog.hidden = true;
      document.body.style.overflow = '';
      trigger.focus();
    }
    function say(text) { status.textContent = text; }

    trigger.addEventListener('click', open);
    dialog.querySelector('[data-share-close]').addEventListener('click', close);
    dialog.addEventListener('click', function (event) { if (event.target === dialog) close(); });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape' && !dialog.hidden) close(); });

    dialog.querySelector('[data-share-copy]').addEventListener('click', function () {
      var done = function () { say(isZh ? '链接已复制' : 'Link copied'); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cleanUrl).then(done).catch(function () { input.select(); document.execCommand('copy'); done(); });
      } else {
        input.select();
        document.execCommand('copy');
        done();
      }
    });

    nativeBtn.addEventListener('click', function () {
      if (!navigator.share) return;
      navigator.share({ title: title, url: cleanUrl }).catch(function () {});
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initShare);
  else initShare();
})();
