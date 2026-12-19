// lafygit.github.io: language, copy, and the tiles' motion. No dependencies.
(function () {
  'use strict';
  var root = document.documentElement;

  // Language: English or Arabic, remembered on this device.
  var lang = document.getElementById('lang');
  if (lang) lang.addEventListener('click', function () {
    var next = root.lang === 'ar' ? 'en' : 'ar';
    root.lang = next;
    root.dir = next === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('lang', next); } catch (e) {}
    if (/[?&]lang=/.test(location.search)) {
      var u = new URL(location.href);
      u.searchParams.set('lang', next);
      history.replaceState(null, '', u);
    }
  });

  // Copy the email address, with a fallback for browsers without the clipboard API.
  var copy = document.getElementById('copyMail');
  if (copy) copy.addEventListener('click', function () {
    var addr = 'lafyalmutlaq@gmail.com';
    var done = function () {
      copy.classList.add('done');
      clearTimeout(copy._t);
      copy._t = setTimeout(function () { copy.classList.remove('done'); }, 1800);
    };
    var fallback = function () {
      var t = document.createElement('textarea');
      t.value = addr; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(t);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(addr).then(done, fallback);
    else fallback();
  });

  // Motion. With reduced motion every tile keeps its finished frame and nothing below runs.
  if (root.classList.contains('still') || !('IntersectionObserver' in window)) return;

  // The full stop: it walks through the nine apps' colours, and takes the colour of any icon you point at.
  var dots = [].slice.call(document.querySelectorAll('.dot'));
  var icons = [].slice.call(document.querySelectorAll('.icons a[data-dot]'));
  var colours = icons.map(function (a) { return a.getAttribute('data-dot'); });
  var di = colours.indexOf(getComputedStyle(root).getPropertyValue('--dot').trim()), held = false;
  function setDot(c) {
    root.style.setProperty('--dot', c);
    dots.forEach(function (d) { d.classList.remove('pop'); void d.offsetWidth; d.classList.add('pop'); });
  }
  setInterval(function () {
    if (held || document.hidden || !colours.length) return;
    di = (di + 1) % colours.length;
    setDot(colours[di]);
  }, 2200);
  icons.forEach(function (a, i) {
    var on = function () { held = true; di = i; setDot(colours[i]); };
    var off = function () { held = false; };
    a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
    a.addEventListener('mouseleave', off); a.addEventListener('blur', off);
  });

  // Tiles lean a few degrees toward the pointer.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    [].slice.call(document.querySelectorAll('.apps a')).forEach(function (a) {
      var tile = a.querySelector('.tile'), raf = 0;
      a.addEventListener('pointermove', function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          var r = tile.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
          tile.style.setProperty('--ry', (x * 5).toFixed(2) + 'deg');
          tile.style.setProperty('--rx', (y * -4).toFixed(2) + 'deg');
        });
      });
      a.addEventListener('pointerleave', function () { tile.style.removeProperty('--rx'); tile.style.removeProperty('--ry'); });
    });
  }

  // Sudoku Squads' Welcome demo: the app's own claim order (GIV shuffled with mulberry32, seed 11),
  // one cell every 620 ms, squads by k % 5, and an eight-step pause before the board clears.
  var ORDER = [57, 15, 17, 75, 43, 2, 24, 69, 50, 63, 73, 54, 34, 7, 65, 5, 72, 74, 23, 3, 56, 51, 11, 48, 32, 33, 18, 59, 28, 70, 64, 21, 22, 16, 10, 8, 58, 40, 26, 52, 30, 29, 77, 37, 6, 38, 62, 46, 47, 78, 42];
  function sudoku(tile) {
    var cells = tile.querySelectorAll('.su-map i');
    var countA = tile.querySelector('.su-a b'), countB = tile.querySelector('.su-b b');
    var n = Math.round(ORDER.length * 0.55);
    function paint() {
      var a = 0, b = 0;
      for (var k = 0; k < ORDER.length; k++) {
        var cell = cells[ORDER[k]];
        var want = k < n ? ([0, 1, 3].indexOf(k % 5) >= 0 ? 'a' : 'b') : '';
        if (want === 'a') a++; else if (want === 'b') b++;
        var has = cell.classList.contains('a') ? 'a' : cell.classList.contains('b') ? 'b' : '';
        if (want !== has) cell.className = want ? want + ' pop' : '';
      }
      countA.textContent = a;
      countB.textContent = b;
    }
    return function tick() { n = (n + 1) % (ORDER.length + 8); paint(); };
  }

  var items = [].slice.call(document.querySelectorAll('[data-live]'));
  items.forEach(function (el) {
    el._loop = parseInt(el.getAttribute('data-loop') || '0', 10);
    if (el.hasAttribute('data-sudoku')) el._tick = sudoku(el);
    var card = el.closest('a');
    if (card && el._loop) {
      // Pointing at a card plays its intro again.
      card.addEventListener('mouseenter', function () {
        if (Date.now() - (el._ran || 0) > 1200) { replay(el); restart(el); }
      });
    }
  });

  function replay(el) {
    el.classList.remove('run');
    void el.offsetWidth; // restart the CSS animations
    el.classList.add('run');
    el._ran = Date.now();
  }
  function start(el) {
    if (el._loop && !el._loopT) el._loopT = setInterval(function () { replay(el); }, el._loop);
    if (el._tick && !el._tickT) el._tickT = setInterval(el._tick, 620);
  }
  function stop(el) {
    clearInterval(el._loopT); el._loopT = null;
    clearInterval(el._tickT); el._tickT = null;
  }
  function restart(el) { clearInterval(el._loopT); el._loopT = null; if (el.classList.contains('live')) start(el); }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var el = e.target;
      if (e.isIntersecting) {
        el.classList.add('live');
        if (!el._seen) { el._seen = true; if (el._loop) replay(el); }
        if (!document.hidden) start(el);
      } else {
        el.classList.remove('live');
        stop(el);
      }
    });
  }, { threshold: 0.25 });
  items.forEach(function (el) { io.observe(el); });

  // Nothing ticks in a background tab.
  document.addEventListener('visibilitychange', function () {
    items.forEach(function (el) {
      if (document.hidden) stop(el);
      else if (el.classList.contains('live')) start(el);
    });
  });
})();
