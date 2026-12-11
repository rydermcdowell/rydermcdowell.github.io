/* Slide deck viewer: used by _includes/slide-deck.html */
(function () {
  if (window.__slideDeck) return;
  window.__slideDeck = true;

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var decks = [];

  function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement || null; }

  function setToggle(btn, paused) {
    if (!btn) return;
    btn.classList.toggle('is-paused', paused);
    btn.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
    btn.title = paused ? 'Play' : 'Pause';
  }
  function toggleFor(video) {
    var ctl = video.nextElementSibling;
    return ctl && ctl.classList.contains('sd-vctl') ? ctl.querySelector('[data-sd-toggle]') : null;
  }
  function warm(slide) {
    if (!slide) return;
    var img = slide.querySelector('img');
    if (img) {
      if (img.loading === 'lazy') img.loading = 'eager';
      // decode ahead of time so the slide appears instantly, without a blank frame
      if (img.decode) img.decode().catch(function () {});
    }
    slide.querySelectorAll('video').forEach(function (v) {
      if (v.preload !== 'auto') { v.preload = 'auto'; v.load(); }
    });
  }
  function playVideo(v) {
    v.preload = 'auto';
    var p = v.play();
    if (p && p.catch) p.catch(function () { setToggle(toggleFor(v), true); });
  }

  function init(root) {
    var stage = root.querySelector('[data-sd-stage]');
    var slides = Array.prototype.slice.call(root.querySelectorAll('[data-sd-slide]'));
    var n = slides.length;
    var prevBtn = root.querySelector('[data-sd-prev]');
    var nextBtn = root.querySelector('[data-sd-next]');
    var countEl = root.querySelector('[data-sd-count]');
    var bar = root.querySelector('[data-sd-progress]');
    var fsBtn = root.querySelector('[data-sd-fs]');
    var cur = -1;
    var deck = { root: root, go: go, step: step, toggleFs: toggleFs };
    decks.push(deck);

    root.querySelectorAll('video').forEach(function (v) {
      var t = toggleFor(v);
      v.addEventListener('play', function () { setToggle(t, false); });
      v.addEventListener('pause', function () { setToggle(t, true); });
    });

    function go(i, fromHash) {
      i = Math.max(0, Math.min(n - 1, i));
      if (i === cur) return;
      if (cur >= 0) {
        var old = slides[cur];
        old.classList.remove('is-active');
        old.setAttribute('aria-hidden', 'true');
        old.querySelectorAll('video').forEach(function (v) { v.pause(); });
      }
      cur = i;
      var s = slides[i];
      s.classList.add('is-active');
      s.removeAttribute('aria-hidden');
      s.querySelectorAll('video').forEach(function (v) {
        try { if (v.currentTime) v.currentTime = 0; } catch (e) {}
        if (reduceMotion) { v.preload = 'auto'; setToggle(toggleFor(v), true); }
        else playVideo(v);
      });
      warm(slides[i + 1]);
      warm(slides[i - 1]);
      countEl.textContent = (i + 1) + ' / ' + n;
      bar.style.width = ((i + 1) / n * 100) + '%';
      prevBtn.disabled = i === 0;
      nextBtn.disabled = i === n - 1;
      if (!fromHash && decks.length === 1 && window.history && history.replaceState) {
        history.replaceState(null, '', i === 0 ? location.pathname + location.search : '#slide-' + (i + 1));
      }
    }
    function step(d) { go(cur + d); }

    prevBtn.addEventListener('click', function () { step(-1); });
    nextBtn.addEventListener('click', function () { step(1); });

    // Click on the slide: left third goes back, the rest goes forward.
    stage.addEventListener('click', function (e) {
      if (e.target.closest('.sd-vctl')) return;
      if (e.target.closest('video')) {
        var v = e.target.closest('video');
        if (v.paused) playVideo(v); else v.pause();
        return;
      }
      var r = stage.getBoundingClientRect();
      step(e.clientX - r.left < r.width / 3 ? -1 : 1);
    });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sd-restart],[data-sd-toggle]');
      if (!b) return;
      var v = b.parentNode.previousElementSibling;
      if (b.hasAttribute('data-sd-restart')) { v.currentTime = 0; playVideo(v); }
      else if (v.paused) playVideo(v); else v.pause();
    });

    // Swipe on touch screens
    var tx = null, ty = 0;
    stage.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { tx = null; return; }
      tx = e.touches[0].clientX; ty = e.touches[0].clientY;
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
      tx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        step(dx < 0 ? 1 : -1);
        e.preventDefault();   // no click after a swipe
      }
    });

    // Full screen
    var canFs = !!(root.requestFullscreen || root.webkitRequestFullscreen);
    if (canFs) fsBtn.hidden = false;
    function toggleFs() {
      if (!canFs) return;
      if (fsElement() === root) {
        (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      } else {
        var req = root.requestFullscreen || root.webkitRequestFullscreen;
        var p = req.call(root);
        if (p && p.catch) p.catch(function () {});
      }
    }
    fsBtn.addEventListener('click', toggleFs);

    var idle;
    root.addEventListener('mousemove', function () {
      if (!root.classList.contains('is-fs')) return;
      root.classList.add('show-bar');
      root.classList.remove('hide-cursor');
      clearTimeout(idle);
      idle = setTimeout(function () { root.classList.remove('show-bar'); root.classList.add('hide-cursor'); }, 2000);
    });

    var m = decks.length === 1 && /^#slide-(\d+)$/.exec(location.hash);
    go(m ? parseInt(m[1], 10) - 1 : 0, true);
  }

  function onFsChange() {
    var el = fsElement();
    decks.forEach(function (d) {
      var on = el === d.root;
      d.root.classList.toggle('is-fs', on);
      if (!on) d.root.classList.remove('show-bar', 'hide-cursor');
      var b = d.root.querySelector('[data-sd-fs]');
      if (b) { b.setAttribute('aria-label', on ? 'Exit full screen' : 'Full screen'); b.title = on ? 'Exit full screen (F)' : 'Full screen (F)'; }
      if (on) d.root.focus({ preventScroll: true });
    });
  }
  document.addEventListener('fullscreenchange', onFsChange);
  document.addEventListener('webkitfullscreenchange', onFsChange);

  // Keyboard: ← → always work when the page has one deck; Space, PageUp/Down,
  // Home/End and F work when the deck has focus or is full screen.
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    var deck = null, focused = false;
    for (var i = 0; i < decks.length; i++) {
      var r = decks[i].root;
      if (fsElement() === r || r.contains(document.activeElement)) { deck = decks[i]; focused = true; break; }
    }
    if (!deck && decks.length === 1) {
      // only when the deck is on screen, so arrow keys elsewhere on the page are left alone
      var b = decks[0].root.getBoundingClientRect();
      if (b.bottom > 0 && b.top < window.innerHeight) deck = decks[0];
    }
    if (!deck) return;
    var onControl = t && t.closest && t.closest('button, a');
    var k = e.key;
    if (k === 'ArrowRight') deck.step(1);
    else if (k === 'ArrowLeft') deck.step(-1);
    else if (!focused) return;
    else if ((k === ' ' && !onControl) || k === 'PageDown') deck.step(e.shiftKey ? -1 : 1);
    else if (k === 'PageUp') deck.step(-1);
    else if (k === 'Home') deck.go(0);
    else if (k === 'End') deck.go(1e9);
    else if (k === 'f' || k === 'F') deck.toggleFs();
    else return;
    e.preventDefault();
  });

  window.addEventListener('hashchange', function () {
    var m = decks.length === 1 && /^#slide-(\d+)$/.exec(location.hash);
    if (m) decks[0].go(parseInt(m[1], 10) - 1, true);
  });

  function start() { document.querySelectorAll('[data-sd]').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
