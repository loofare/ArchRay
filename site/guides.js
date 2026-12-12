/* ==========================================================================
   ArchRay Shared Controller — Floating Pill Header, Theme, Nav, Lang, Share
   ========================================================================== */
(function () {
  'use strict';

  function langCode() {
    return (document.documentElement.lang || 'en').slice(0, 2);
  }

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
      var labels = {
        zh: ['深色', '浅色'],
        ja: ['ダーク', 'ライト'],
        ko: ['다크', '라이트'],
        de: ['Dunkel', 'Hell'],
        es: ['Oscuro', 'Claro']
      };
      var pair = labels[langCode()] || ['Dark', 'Light'];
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
      if (window.innerWidth > 960) close();
    });
  }

  function initCopyButtons() {
    var code = langCode();
    var labels = {
      zh: ['复制', '已复制 ✓'],
      ja: ['コピー', 'コピー済み ✓'],
      ko: ['복사', '복사됨 ✓'],
      de: ['Kopieren', 'Kopiert ✓'],
      es: ['Copiar', 'Copiado ✓']
    };
    var pair = labels[code] || ['Copy', 'Copied ✓'];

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
        btn.textContent = pair[1];
        setTimeout(function () {
          btn.textContent = pair[0];
        }, 1500);
      });
    });
  }

  function initScrollHeader() {
    var header = document.getElementById('siteHeader') || document.querySelector('.site-header');
    var bar = document.getElementById('scrollProgressBar');
    var navBar = header ? header.querySelector('.nav-bar') : null;
    if (!header && !bar) return;
    var pending = false;

    function update() {
      var scrollY = window.scrollY || window.pageYOffset || 0;
      var doc = document.documentElement;
      var max = Math.max(1, doc.scrollHeight - window.innerHeight);
      var p = Math.max(0, Math.min(1, scrollY / max));
      if (header) header.classList.toggle('is-scrolled', scrollY > 24);
      if (navBar) navBar.style.setProperty('--p', p.toFixed(4));
      if (bar) {
        bar.style.setProperty('--p', p.toFixed(4));
        bar.style.setProperty('--scroll-progress', p.toFixed(4));
      }
    }

    window.addEventListener('scroll', function () {
      if (pending) return;
      pending = true;
      requestAnimationFrame(function () {
        pending = false;
        update();
      });
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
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

  function initShare() {
    var trigger = document.getElementById('shareToggle');
    if (!trigger) return;
    var code = langCode();
    var shareI18n = {
      en: { copy: 'Copy link', copied: 'Link copied', sys: 'System share', close: 'Close dialog', hint: 'Only the clean public URL is shared — never local paths, secrets or private repo data.' },
      zh: { copy: '复制链接', copied: '链接已复制', sys: '系统分享', close: '关闭弹窗', hint: '分享的是干净链接，不包含本地路径、密钥或私有项目信息。' },
      ja: { copy: 'リンクをコピー', copied: 'コピーしました', sys: '共有する', close: '閉じる', hint: '公開URLのみを共有します。ローカルパスや秘密情報は含まれません。' },
      ko: { copy: '링크 복사', copied: '링크 복사됨', sys: '시스템 공유', close: '닫기', hint: '공개 URL만 공유되며 로컬 경로나 비밀 정보는 포함되지 않습니다.' },
      de: { copy: 'Link kopieren', copied: 'Link kopiert', sys: 'System-Teilen', close: 'Schließen', hint: 'Es wird nur die öffentliche URL geteilt — niemals lokale Pfade oder Secrets.' },
      es: { copy: 'Copiar enlace', copied: 'Enlace copiado', sys: 'Compartir', close: 'Cerrar', hint: 'Solo se comparte la URL pública, nunca rutas locales ni secretos.' }
    };
    var t = shareI18n[code] || shareI18n.en;

    var dialog = document.getElementById('pageShareDialog');
    if (!dialog) {
      dialog = document.createElement('div');
      dialog.id = 'pageShareDialog';
      dialog.className = 'page-share-backdrop';
      dialog.hidden = true;
      dialog.innerHTML = [
        '<div class="page-share-dialog" role="dialog" aria-modal="true" aria-labelledby="pageShareTitle">',
        '  <div class="page-share-head">',
        '    <div><p class="page-share-kicker">ArchRay</p><h2 id="pageShareTitle">Share</h2></div>',
        '    <button type="button" class="page-share-close" data-share-close aria-label="' + t.close + '">×</button>',
        '  </div>',
        '  <div class="page-share-url"><input type="text" readonly data-share-url aria-label="URL" /><button type="button" data-share-copy>' + t.copy + '</button></div>',
        '  <div class="page-share-actions">',
        '    <button type="button" data-share-native hidden>' + t.sys + '</button>',
        '    <a data-share-x href="#" target="_blank" rel="noopener noreferrer">X</a>',
        '    <a data-share-li href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>',
        '  </div>',
        '  <p class="page-share-status" data-share-status aria-live="polite"></p>',
        '  <p class="page-share-hint">' + t.hint + '</p>',
        '</div>'
      ].join('');
      document.body.appendChild(dialog);
    }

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
      var done = function () { say(t.copied); };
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

  function boot() {
    initTheme();
    initNav();
    initLangMenu();
    initCopyButtons();
    initScrollHeader();
    initShare();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
