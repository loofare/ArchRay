/* ArchRay v076 homepage controller: hero parallax, sandbox lenses, sticky story, film, commands, lang bar. */
(function () {
  'use strict';
  var rm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initHeroVisual() {
    var visual = document.querySelector('.visual');
    if (visual) {
      visual.querySelectorAll('.frame').forEach(function (frame) {
        frame.addEventListener('click', function () {
          var target = document.getElementById('liveSandbox');
          if (target) target.scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'start' });
        });
      });
    }
    if (!visual || rm) return;
    var raf = 0;
    function tick() {
      raf = 0;
      var y = window.scrollY || 0;
      if (y < window.innerHeight * 1.2) {
        visual.style.setProperty('--y', y.toFixed(0));
      }
    }
    window.addEventListener('scroll', function () {
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    tick();
  }

  function initLenses() {
    var frame = document.getElementById('demoFrame');
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-lens]'));
    if (!frame || !tabs.length) return;
    var base = frame.getAttribute('data-demo-base') || '/demo';
    var locale = frame.getAttribute('data-locale') || 'en';
    var LENS_MAP = {
      '3d': { projection: '3d', lens: 'topology' },
      '2d': { projection: '2d', lens: 'topology' },
      'health': { projection: '3d', lens: 'health' },
      'replace': { projection: '3d', lens: 'replaceability' }
    };
    function setLens(lens) {
      var spec = LENS_MAP[lens] || LENS_MAP['3d'];
      tabs.forEach(function (tab) {
        var active = tab.getAttribute('data-lens') === lens;
        tab.classList.toggle('is-active', active);
        tab.classList.toggle('on', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      var url = new URL(base, location.origin);
      url.searchParams.set('locale', locale === 'zh-CN' ? 'zh-CN' : 'en');
      url.searchParams.set('projection', spec.projection);
      url.searchParams.set('lens', spec.lens);
      frame.src = url.pathname + url.search;
      try {
        frame.contentWindow.postMessage({ type: 'archray:lens', lens: spec.lens, projection: spec.projection }, location.origin);
      } catch (e) { /* ignore */ }
    }
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { setLens(tab.getAttribute('data-lens')); });
    });
  }

  function initStory() {
    var story = document.querySelector('.story');
    if (!story) return;
    var steps = Array.prototype.slice.call(story.querySelectorAll('.st'));
    var frames = Array.prototype.slice.call(story.querySelectorAll('.sf'));
    var tabs = Array.prototype.slice.call(story.querySelectorAll('.stage-tabs button'));
    var rail = story.querySelector('.rail');
    if (!steps.length || !frames.length) return;

    function setActive(index) {
      if (index < 0 || index >= steps.length) return;
      steps.forEach(function (el, k) { el.classList.toggle('on', k === index); });
      frames.forEach(function (el, k) {
        el.classList.toggle('on', k === index);
        el.classList.toggle('past', k < index);
        if (k === index) {
          var v = el.querySelector('video');
          if (v && v.paused) {
            var p = v.play();
            if (p && p.catch) p.catch(function () {});
          }
        }
      });
      tabs.forEach(function (btn, k) {
        var active = k === index;
        btn.classList.toggle('on', active);
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }

    function jumpTo(index) {
      setActive(index);
      if (steps[index]) steps[index].scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'center' });
    }

    steps.forEach(function (step, i) {
      step.addEventListener('click', function (ev) {
        if (ev.target.closest('a,button,summary')) return;
        if (typeof matchMedia === 'function' && matchMedia('(min-width:901px)').matches) jumpTo(i);
      });
    });
    tabs.forEach(function (btn, i) {
      btn.addEventListener('click', function () { jumpTo(i); });
    });

    if (typeof IntersectionObserver === 'function') {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(steps.indexOf(entry.target));
        });
      }, { rootMargin: '-46% 0px -50% 0px' });
      steps.forEach(function (s) { io.observe(s); });
    }

    if (rail) {
      var raf = 0;
      function upd() {
        raf = 0;
        var r = rail.getBoundingClientRect();
        var progress = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - r.top) / Math.max(1, r.height)));
        rail.style.setProperty('--p', progress.toFixed(3));
      }
      window.addEventListener('scroll', function () {
        if (!raf) raf = requestAnimationFrame(upd);
      }, { passive: true });
      upd();
    }
  }

  function initFilm() {
    var modal = document.querySelector('[data-film-modal]');
    if (!modal) return;
    var video = modal.querySelector('video');
    function open() {
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (video) {
        video.currentTime = 0;
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      }
    }
    function close() {
      modal.hidden = true;
      document.body.style.overflow = '';
      if (video) video.pause();
    }
    document.querySelectorAll('[data-open-film]').forEach(function (btn) { btn.addEventListener('click', open); });
    modal.querySelectorAll('[data-close-film]').forEach(function (btn) { btn.addEventListener('click', close); });
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close(); });
  }

  function initCommands() {
    var text = document.getElementById('cmdText');
    var copy = document.querySelector('[data-copy-cmd]');
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-cmd]'));
    if (!text) return;
    var commands = {
      cli: 'npx -y @archray/cli check . --fail-on p0',
      action: '- uses: loofare/ArchRay@v0.8.0\n  with:\n    mode: check\n    fail-on: p0\n    report-file: archray-report.html\n    api-key: ${{ secrets.ARCHRAY_API_KEY }}',
      mcp: 'npx -y @archray/mcp'
    };
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-cmd');
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        text.textContent = commands[key] || commands.cli;
        if (copy) copy.textContent = copy.getAttribute('data-label') || 'Copy';
      });
    });
    if (!copy) return;
    copy.addEventListener('click', function () {
      var value = text.textContent || '';
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(value).catch(function () {});
      copy.textContent = copy.getAttribute('data-copied') || 'Copied';
      setTimeout(function () { copy.textContent = copy.getAttribute('data-label') || 'Copy'; }, 1500);
    });
  }

  function initLangBar() {
    var bar = document.getElementById('lbar');
    if (!bar) return;
    try {
      if (/(?:^|;\s*)archray_lang=[a-z]{2}/.test(document.cookie)) return;
      var T = {
        zh: { msg: '这个页面也有简体中文版。', go: '切换到简体中文', stay: '留在英文' },
        ja: { msg: 'このページには日本語版もあります。', go: '日本語に切り替える', stay: '英語のまま' },
        ko: { msg: '이 페이지는 한국어 버전도 있습니다.', go: '한국어로 전환', stay: '영어로 유지' },
        de: { msg: 'Diese Seite ist auch auf Deutsch verfügbar.', go: 'Zu Deutsch wechseln', stay: 'Auf Englisch bleiben' },
        es: { msg: 'Esta página también está disponible en español.', go: 'Cambiar a español', stay: 'Seguir en inglés' }
      };
      var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
      var first = String(list[0] || '').slice(0, 2).toLowerCase();
      if (!T[first]) return;
      var setCookie = function (v) { document.cookie = 'archray_lang=' + v + ';path=/;max-age=31536000;samesite=lax'; };
      bar.lang = first;
      var msg = document.getElementById('lbar-msg');
      var go = document.getElementById('lbar-go');
      var stay = document.getElementById('lbar-stay');
      if (!msg || !go || !stay) return;
      msg.textContent = T[first].msg;
      go.textContent = T[first].go;
      stay.textContent = T[first].stay;
      go.addEventListener('click', function () { setCookie(first); location.href = '/' + first + '/'; });
      stay.addEventListener('click', function () { setCookie('en'); bar.hidden = true; bar.remove(); });
      bar.hidden = false;
    } catch (e) { /* ignore */ }
  }

  function boot() {
    initHeroVisual();
    initLenses();
    initStory();
    initFilm();
    initCommands();
    initLangBar();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
