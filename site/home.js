/* ArchRay v074 homepage controller: demo lenses, video switches, film, commands. */
(function () {
  'use strict';
  var lang = (document.documentElement.lang || 'en').slice(0, 2);
  var zh = lang === 'zh';
  var media = function (name) { return '/media/' + name + (zh ? '' : '-en'); };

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
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      var url = new URL(base, location.origin);
      url.searchParams.set('locale', locale === 'zh-CN' ? 'zh-CN' : 'en');
      url.searchParams.set('projection', spec.projection);
      url.searchParams.set('lens', spec.lens);
      frame.src = url.pathname + url.search;
      try { frame.contentWindow.postMessage({ type: 'archray:lens', lens: spec.lens, projection: spec.projection }, location.origin); } catch (e) { /* ignore */ }
    }
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { setLens(tab.getAttribute('data-lens')); });
    });
  }

  function swapVideo(video, source, poster, captionEl, caption) {
    if (!video || !source) return;
    source.src = media(poster) + '.mp4';
    video.poster = media(poster) + '.webp';
    video.load();
    var play = video.play();
    if (play && play.catch) play.catch(function () {});
    if (captionEl && caption) captionEl.textContent = caption;
  }

  function initChapters() {
    var c1Video = document.getElementById('c1Video');
    var c1Src = document.getElementById('c1Src');
    var c1Cap = document.querySelector('[data-c1-cap]');
    var c1Tabs = Array.prototype.slice.call(document.querySelectorAll('[data-c1]'));
    var c1Data = {
      arch: { media: 'loop-1-arch', cap: c1Cap ? c1Cap.getAttribute('data-arch') || '' : '' },
      health: { media: 'loop-2-health', cap: c1Cap ? c1Cap.getAttribute('data-health') || '' : '' }
    };
    c1Tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-c1');
        c1Tabs.forEach(function (t) { t.classList.toggle('is-active', t === tab); });
        swapVideo(c1Video, c1Src, c1Data[key].media, c1Cap, c1Data[key].cap);
      });
    });

    var c2Video = document.getElementById('c2Video');
    var c2Src = document.getElementById('c2Src');
    var c2Cap = document.querySelector('[data-c2-cap]');
    var c2Tabs = Array.prototype.slice.call(document.querySelectorAll('[data-c2]'));
    var c2Data = {
      triage: { media: 'loop-2-triage', cap: c2Cap ? c2Cap.getAttribute('data-triage') || '' : '' },
      fix: { media: 'loop-3-ai-fix', cap: c2Cap ? c2Cap.getAttribute('data-fix') || '' : '' }
    };
    c2Tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-c2');
        c2Tabs.forEach(function (t) { t.classList.toggle('is-active', t === tab); });
        swapVideo(c2Video, c2Src, c2Data[key].media, c2Cap, c2Data[key].cap);
      });
    });
  }

  function initFilm() {
    var modal = document.querySelector('[data-film-modal]');
    if (!modal) return;
    var video = modal.querySelector('video');
    function open() {
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (video) { video.currentTime = 0; var p = video.play(); if (p && p.catch) p.catch(function () {}); }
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
      mcp: 'npx -y @archray/mcp',
      cli: 'curl -fsSL https://archray.dev/install.sh | bash',
      action: '- uses: loofare/ArchRay@v0.7.1\n  with:\n    api-key: ${{ secrets.ARCHRAY_API_KEY }}\n    project-name: ${{ github.repository }}'
    };
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-cmd');
        tabs.forEach(function (t) { t.classList.toggle('is-active', t === tab); });
        text.textContent = commands[key] || commands.mcp;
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

  function boot() { initLenses(); initChapters(); initFilm(); initCommands(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
