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
      document.dispatchEvent(new CustomEvent('lafy:copied'));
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

  // The stage: one app plays at a time. Its icon in the row, a link to #app, or a hero icon brings it on.
  var picks = [].slice.call(document.querySelectorAll('.picker button')), stageItems = [].slice.call(document.querySelectorAll('.apps > li'));
  function stage(id, scroll) {
    var li = document.getElementById(id), b = picks.filter(function (x) { return x.getAttribute('data-app') === id; })[0];
    if (!li || !b) return false;
    if (!li.classList.contains('on')) {
      stageItems.forEach(function (x) { x.classList.toggle('on', x === li); });
      picks.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var r = b.getBoundingClientRect(), l = li.getBoundingClientRect();
      li.style.setProperty('--ox', (r.left + r.width / 2 - l.left).toFixed(0) + 'px');
    }
    var row = b.parentNode; // keep the chosen icon in view on phones, without moving the page
    row.scrollBy({ left: b.getBoundingClientRect().left - row.getBoundingClientRect().left - (row.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
    if (scroll) document.getElementById('appsH').scrollIntoView({ behavior: root.classList.contains('still') ? 'auto' : 'smooth' });
    return true;
  }
  // Once an app has arrived, tell the watchers to look again so its bots, clocks and loops start.
  stageItems.forEach(function (li) {
    li.addEventListener('animationend', function (e) { if (e.target === li) window.dispatchEvent(new Event('stage')); });
  });
  picks.forEach(function (b) { b.addEventListener('click', function () { stage(b.getAttribute('data-app')); }); });
  [].forEach.call(document.querySelectorAll('.intro a[href^="#"]'), function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').slice(1);
      if (stage(id, true)) { e.preventDefault(); try { history.replaceState(null, '', '#' + id); } catch (x) {} }
    });
  });
  function fromHash() { var id = location.hash.slice(1); if (id) stage(id, true); }
  window.addEventListener('hashchange', fromHash); fromHash();

  // App tiles: flip through each app's screens with the arrows, the dots or a swipe.
  var devs = [].slice.call(document.querySelectorAll('[data-dev]'));
  devs.forEach(function (t) {
    var n = t.querySelector('.track').children.length, caps = t.querySelectorAll('.caps b'), dots = t.querySelectorAll('.dots i'), ths = t.parentNode.querySelectorAll('.th');
    [].forEach.call(ths, function (b, j) { b.addEventListener('click', function () { t._go(j, true); }); });
    t._k = 0; t._touched = 0;
    t._go = function (i, user) {
      t._k = (i + n) % n; t.style.setProperty('--k', t._k);
      [].forEach.call(caps, function (c, j) { c.classList.toggle('on', j === t._k); });
      [].forEach.call(dots, function (d, j) { d.classList.toggle('on', j === t._k); });
      t.classList.toggle('at-demo', t._k === 0);
      [].forEach.call(ths, function (b, j) { b.classList.toggle('on', j === t._k); });
      if (user) t._touched = Date.now();
    };
    t.querySelector('.prev').addEventListener('click', function () { t._go(t._k - 1, true); });
    t.querySelector('.next').addEventListener('click', function () { t._go(t._k + 1, true); });
    // Swipe sideways on the phone to change screens. Taps go to the demo inside.
    var ph = t.querySelector('.phone'), x0 = null, y0 = 0;
    ph.addEventListener('pointerdown', function (e) { x0 = e.target.closest('input, .xft-sug') ? null : e.clientX; y0 = e.clientY; });
    ph.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5) t._go(t._k + (dx < 0 ? 1 : -1), true);
    });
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

  // ── Play layer ──
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Confetti in the nine colours, from wherever you clicked.
  var cv = document.querySelector('.burst'), cx = cv && cv.getContext('2d'), parts = [], spinning = false;
  function burst(x, y, n) {
    if (!cx) return;
    var dpr = Math.min(devicePixelRatio || 1, 2);
    if (cv.width !== innerWidth * dpr) { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    for (var i = 0; i < (n || 46); i++) {
      var a = Math.random() * Math.PI * 2, sp = 3 + Math.random() * 7;
      parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 5, r: 3 + Math.random() * 6, c: colours[i % colours.length], life: 0 });
    }
    if (!spinning) { spinning = true; requestAnimationFrame(step); }
  }
  function step() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(function (p) { return p.life < 150 && p.y < innerHeight + 40; });
    parts.forEach(function (p) {
      p.life++; p.vy += .32; p.vx *= .985; p.x += p.vx; p.y += p.vy;
      if (p.y > innerHeight - p.r && p.vy > 0) { p.y = innerHeight - p.r; p.vy *= -.55; p.vx *= .8; }
      cx.globalAlpha = Math.max(0, 1 - p.life / 150);
      cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill();
    });
    if (parts.length) requestAnimationFrame(step); else { spinning = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  dots.forEach(function (d) {
    d.addEventListener('click', function () {
      var r = d.getBoundingClientRect();
      di = (di + 1) % colours.length; setDot(colours[di]);
      burst(r.left + r.width / 2, r.top + r.height / 2, 60);
    });
  });
  document.addEventListener('lafy:copied', function () {
    var r = copy.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 36);
  });


  // Jumping to an app from the top rings its tile and replays its intro.
  icons.forEach(function (a) {
    a.addEventListener('click', function () {
      var li = document.querySelector(a.getAttribute('href'));
      if (!li) return;
      setTimeout(function () {
        li.classList.remove('ping'); void li.offsetWidth; li.classList.add('ping');
        var t = li.querySelector('.tile'); if (t && t._loop) { replay(t); restart(t); }
      }, 550);
    });
  });

  // Scroll: progress bar, the hero's icons scattering, and the wordmark band.
  var intro = document.querySelector('.intro'), track = document.querySelector('.band-track'), run = document.querySelector('.band-run');
  icons.forEach(function (a, i) {
    var col = i % 3 - 1, row = Math.floor(i / 3) - 1;
    a.style.setProperty('--px', (col * 48 + (i % 2 ? 16 : -12)).toFixed(0));
    a.style.setProperty('--py', (row * 34 + 30 + i * 5).toFixed(0));
    a.style.setProperty('--pr', ((i % 2 ? 1 : -1) * (8 + i * 2)).toFixed(0));
  });
  var lastY = scrollY, skew = 0, drift = 0, lastT = performance.now(), bandOn = false;
  function frame(t) {
    var y = scrollY, dt = Math.min(64, t - lastT); lastT = t;
    var max = document.documentElement.scrollHeight - innerHeight;
    root.style.setProperty('--sp', max > 0 ? (y / max).toFixed(4) : 0);
    if (intro) intro.style.setProperty('--hp', Math.min(1, Math.max(0, y / (intro.offsetHeight + intro.offsetTop))).toFixed(3));
    var v = y - lastY; lastY = y;
    skew += (Math.max(-9, Math.min(9, v * .35)) - skew) * .18;
    if (bandOn && run) {
      drift += dt * .025;
      var w = run.offsetWidth, x = -((y * .55 + drift) % w);
      track.style.setProperty('--bx', x.toFixed(1) + 'px');
      track.style.setProperty('--bs', (-skew).toFixed(2) + 'deg');
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  if (track) new IntersectionObserver(function (e) { bandOn = e[0].isIntersecting; }).observe(track);

  // Pointer: the follower dot, the light on the tiles, a magnetic WhatsApp button.
  if (fine) {
    var cur = document.querySelector('.cur'), mx = -200, my = -200, fx = -200, fy = -200;
    function ink(hex) {
      var n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255;
      return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#000' : '#fff';
    }
    addEventListener('pointermove', function (e) {
      mx = e.clientX; my = e.clientY; cur.classList.add('on');
      var card = e.target.closest && e.target.closest('.apps .meta');
      if (card) {
        var c = card.getAttribute('data-c');
        cur.className = 'cur on tile'; cur.style.setProperty('--cc', c); cur.style.setProperty('--ct', ink(c));
      } else {
        cur.className = 'cur on' + (e.target.closest && e.target.closest('a, button, .dot, .band') ? ' link' : '');
        cur.style.removeProperty('--cc');
      }
    }, { passive: true });
    document.addEventListener('pointerleave', function () { cur.classList.remove('on'); });
    (function follow() {
      fx += (mx - fx) * .22; fy += (my - fy) * .22;
      cur.style.setProperty('--cx', fx.toFixed(1) + 'px'); cur.style.setProperty('--cy', fy.toFixed(1) + 'px');
      requestAnimationFrame(follow);
    })();
    [].slice.call(document.querySelectorAll('.apps > li')).forEach(function (a) {
      var tile = a.querySelector('.tile'); if (!tile) return;
      a.addEventListener('pointermove', function (e) {
        var r = tile.getBoundingClientRect();
        tile.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        tile.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
    });
    var btn = document.querySelector('.btn');
    if (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.translate = ((e.clientX - r.left - r.width / 2) * .22).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * .3).toFixed(1) + 'px';
      });
      btn.addEventListener('pointerleave', function () { btn.style.translate = ''; });
    }
  }

  var dock = document.querySelector('.dock');
  if (dock) new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { dock.classList.add('live'); o.disconnect(); } }, { threshold: .3 }).observe(dock);
  var slot = document.querySelector('.slot');
  if (slot) slot.addEventListener('click', function () { var r = slot.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.width / 2, 40); });


  // Tiles and specimens play while they're on screen, and stop when they leave.
  var items = [].slice.call(document.querySelectorAll('[data-live]'));
  items.forEach(function (el) {
    el._loop = parseInt(el.getAttribute('data-loop') || '0', 10);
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
  function start(el) { if (el._loop && !el._loopT) el._loopT = setInterval(function () { replay(el); }, el._loop); }
  function stop(el) { clearInterval(el._loopT); el._loopT = null; }
  function restart(el) { stop(el); if (el.classList.contains('live')) start(el); }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var el = e.target;
      if (e.isIntersecting) {
        el.classList.add('live');
        if (!el._seen) { el._seen = true; if (el._loop || el.hasAttribute('data-intro')) replay(el); }
        if (!document.hidden) start(el);
      } else { el.classList.remove('live'); stop(el); }
    });
  }, { threshold: 0.25 });
  items.forEach(function (el) { io.observe(el); });
  window.addEventListener('stage', function () { items.forEach(function (el) { if (el.closest('.apps')) { io.unobserve(el); io.observe(el); } }); });
  // Nothing ticks in a background tab.
  document.addEventListener('visibilitychange', function () {
    items.forEach(function (el) { if (document.hidden) stop(el); else if (el.classList.contains('live')) start(el); });
  });

  // The crew: each trip across brings a different app. Tap one and it hops.
  var loads = picks.map(function (b) { return b.getAttribute('data-app'); });
  [].forEach.call(document.querySelectorAll('.crew .bd'), function (w, n) {
    var img = w.querySelector('.load'), k = n * 3;
    w.addEventListener('animationiteration', function (e) { if (e.target === w) { k = (k + 1) % loads.length; img.src = 'assets/apps/icon-' + loads[k] + '.webp'; } });
    w.addEventListener('click', function () { w.classList.remove('hop'); void w.offsetWidth; w.classList.add('hop'); });
    w.addEventListener('animationend', function () { w.classList.remove('hop'); });
  });
})();
