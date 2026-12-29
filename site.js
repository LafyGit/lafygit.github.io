// lafygit.github.io: language, copy, and the tiles' motion. No dependencies.
(function () {
  'use strict';
  var root = document.documentElement;

  // Each language has its own title and description for the browser tab and for sharing.
  var TITLE = { en: 'Lafy AlMutlaq | Websites, stores and apps', ar: 'لافي المطلق | مواقع ومتاجر وتطبيقات' };
  var ABOUT = { en: 'I design and build websites, online stores and apps that look like your business, not like a template. Nine apps on the App Store. Message me on WhatsApp.', ar: 'أصمم وأبني مواقع ومتاجر وتطبيقات تشبه شغلك أنت، مو قوالب جاهزة. لي تسعة تطبيقات على App Store. كلمني على واتساب.' };
  // The WhatsApp buttons open with a first message already written, in the language on screen.
  var HELLO = { en: 'Hi Lafy, I saw your portfolio and I have a project in mind.', ar: 'هلا لافي، شفت أعمالك وعندي مشروع.' };
  function speak() {
    var l = root.lang === 'ar' ? 'ar' : 'en';
    document.title = TITLE[l];
    document.querySelector('meta[name="description"]').setAttribute('content', ABOUT[l]);
    [].forEach.call(document.querySelectorAll('[data-ar]'), function (e) { // labels only a screen reader says
      var k = e.tagName === 'IMG' ? 'alt' : 'aria-label'; e._en = e._en || e.getAttribute(k); e.setAttribute(k, l === 'ar' ? e.getAttribute('data-ar') : e._en);
    });
    [].forEach.call(document.querySelectorAll('[data-wa]'), function (a) { a.href = 'https://wa.me/966508038999?text=' + encodeURIComponent(HELLO[l]); });
  }
  speak();

  // Language: English or Arabic, remembered on this device. The button up top and the one under Websites both switch it.
  [].forEach.call(document.querySelectorAll('.lang, .swap'), function (b) {
    b.addEventListener('click', function () {
      var next = root.lang === 'ar' ? 'en' : 'ar', y = b.getBoundingClientRect().top;
      root.lang = next;
      root.dir = next === 'ar' ? 'rtl' : 'ltr';
      speak();
      scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); // what you tapped stays under your finger
      try { localStorage.setItem('lang', next); } catch (e) {}
      if (/[?&]lang=/.test(location.search)) {
        var u = new URL(location.href);
        u.searchParams.set('lang', next);
        history.replaceState(null, '', u);
      }
    });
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
  // The scramble. All nine logos leave the row, pile up in the middle of the stage, shuffle like tiles,
  // then the chosen one lands as the new app's icon while the rest fly home.
  var endScramble = null;
  function scramble(li, b, swap) {
    if (endScramble) endScramble();
    var row = b.parentNode, old = document.querySelector('.apps > li.on'), box = old.getBoundingClientRect(), swapped = false, anims = [], flies = [], over = false;
    var cx = box.left + box.width / 2, cy = Math.min(box.top + box.height * .42, innerHeight * .62), y0 = scrollY;
    function done() {
      if (over) return; over = true; endScramble = null;
      if (!swapped) { swapped = true; swap(); }
      anims.forEach(function (a) { a.cancel(); }); flies.forEach(function (f) { f.remove(); });
      row.classList.remove('busy'); li.classList.remove('landing');
    }
    endScramble = done; li.classList.add('landing');
    picks.forEach(function (p, i) {
      var im = p.querySelector('img'), r = im.getBoundingClientRect(), f = im.cloneNode(); f.className = 'fly'; f.removeAttribute('style'); f.alt = '';
      f.style.width = f.style.height = r.width + 'px'; document.body.appendChild(f); flies.push(f);
      var x = r.left, y = r.top, h = r.width / 2, hero = p === b, turn = i / picks.length * Math.PI * 2, s1 = 84 / r.width;
      function at(px, py, rot, s) { return 'translate(' + (px - h).toFixed(1) + 'px,' + (py - h).toFixed(1) + 'px) rotate(' + rot.toFixed(1) + 'deg) scale(' + s.toFixed(3) + ')'; }
      var home = at(x + h, y + h, 0, 1), k = [{ transform: home, offset: 0, easing: 'cubic-bezier(.5,0,.3,1)' }], R = 92, n;
      for (n = 0; n < 4; n++) { // four quick beats of shuffling around the pile
        var a = turn + n * 2.250 * (i % 2 ? 1 : -1), rr = n === 3 ? 10 : R * (n % 2 ? .45 : 1) * (.75 + (i * 37 % 10) / 20);
        k.push({ transform: at(cx + Math.cos(a) * rr * 1.350, cy + Math.sin(a) * rr * .8, (i * 53 + n * 71) % 60 - 30, s1), offset: .3 + n * .1, easing: 'cubic-bezier(.45,0,.4,1)' });
      }
      f.style.zIndex = hero ? 80 : 60 + (i * 7 % 9);
      if (!hero) { k.push({ transform: home, offset: 1 }); anims.push(f.animate(k, { duration: 1500, fill: 'both', delay: i * 14 })); }
      else {
        k.push({ transform: at(cx, cy, 0, 128 / r.width), offset: .72, easing: 'cubic-bezier(.5,0,.2,1)' }); k.push({ transform: at(cx, cy, 0, 128 / r.width), offset: 1 });
        anims.push(f.animate(k, { duration: 1300, fill: 'both' }));
        setTimeout(function () { // open the stage from under the pile
          if (over) return; swapped = true; var l = old.getBoundingClientRect(); swap((cx - l.left).toFixed(0) + 'px'); li.style.setProperty('--oy', (cy - l.top).toFixed(0) + 'px');
          requestAnimationFrame(function () {
            if (over) return; var t = li.querySelector('.big').getBoundingClientRect(), tx = t.left + t.width / 2, ty = t.top + t.height / 2;
            var land = f.animate([{ transform: at(cx, cy, 0, 128 / r.width) }, { transform: at((cx + tx) / 2, Math.min(cy, ty) - 70, -14, 118 / r.width), offset: .5 }, { transform: at(tx, ty, 0, t.width / r.width) }], { duration: 560, delay: 60, fill: 'both', easing: 'cubic-bezier(.4,0,.2,1)' });
            anims.push(land); land.onfinish = function () { li.classList.remove('landing'); f.style.opacity = 0; };
          });
        }, 900);
      }
    });
    row.classList.add('busy');
    setTimeout(done, 1700);
    addEventListener('scroll', function moved() { if (Math.abs(scrollY - y0) > 60) { removeEventListener('scroll', moved); done(); } else if (over) removeEventListener('scroll', moved); }, { passive: true });
  }
  function stage(id, scroll) {
    var li = document.getElementById(id), b = picks.filter(function (x) { return x.getAttribute('data-app') === id; })[0];
    if (!li || !b) return false;
    if (!li.classList.contains('on')) {
      var swap = function (ox) {
        stageItems.forEach(function (x) { x.classList.toggle('on', x === li); });
        picks.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var r = b.getBoundingClientRect(), l = li.getBoundingClientRect();
        li.style.setProperty('--ox', ox === undefined ? (r.left + r.width / 2 - l.left).toFixed(0) + 'px' : ox);
      };
      if (scroll || root.classList.contains('still') || !b.animate) { if (endScramble) endScramble(); swap(); } else scramble(li, b, swap);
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
  // Each game's own pieces drift behind it and lean away from the pointer.
  var BITS = { outbid: ['dm Archivo', '$ ? $5 $ BID ? $20 $'], footies: ['dm Barlow', '7 10 FT 9 1 11 GOAL 4'], lummiku: ['dm Baloo', '8 13 5 1 12 7 3 10'], jadhr: ['dm Cairo', 'ج ذ ر ك ت ب د س'], kriller: ['dm VT323', '30m ROAR 90m +4 150m ~ 60m ~'], 'sudoku-squads': ['dm Space Mono', '9 4 7 1 5 3 8 2'], mishwar: ['dm Lalezar', 'خالي العمر جدي الدوام خالي العمر جدي سالفة'], 'pocket-heist': ['dm Fraunces', '14 No. 14 Bird 15 Fox 16 14'], kooratna: ['dm Lalezar', 'صافرة ٩ ١٠ كورتنا ٧ ١١ مجلس ٤'] };
  stageItems.forEach(function (li) {
    var d = BITS[li.id], box = document.createElement('div'); if (!d) return; box.className = 'bits'; box.setAttribute('aria-hidden', 'true'); box.style.fontFamily = '"' + d[0] + '"';
    d[1].split(' ').forEach(function (w, i) {
      var e = document.createElement('i'), n = document.createElement('b'); n.textContent = w; e.appendChild(n);
      e.style.cssText = 'left:' + ((i * 37 + 4) % 62) + '%;top:' + ((i * 53 + 3) % 86) + '%;font-size:' + (46 + (i * 29) % 78) + 'px;--z:' + (8 + i * 5 % 22) + ';--t:' + (5 + i % 4 * 1.300) + 's'; n.style.animationDelay = -i * 1.700 + 's'; box.appendChild(e);
    });
    li.insertBefore(box, li.firstChild);
    li.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var r = li.getBoundingClientRect(); box.style.setProperty('--mx', (-(e.clientX - r.left) / r.width + .5).toFixed(2)); box.style.setProperty('--my', (-(e.clientY - r.top) / r.height + .5).toFixed(2)); });
  });
  picks.forEach(function (b, i) { b.style.setProperty('--i', i); });
  if (picks[0] && 'IntersectionObserver' in window) { var rowEl = picks[0].parentNode, once = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { once.disconnect(); rowEl.classList.add('deal'); setTimeout(function () { rowEl.classList.remove('deal'); }, 1500); } }, { threshold: .4 }); once.observe(rowEl); }
  function fromHash() { var id = location.hash.slice(1); if (id) stage(id, true); }
  window.addEventListener('hashchange', fromHash); fromHash();

  // Two fingers sideways on a trackpad (or a sideways wheel). The thing under the pointer follows the fingers, and vertical scrolling is left alone.
  // o.move(dx) runs for every step. With o.start / o.end it is one step per swipe: the glide after the fingers lift is recognised and ignored.
  window.lafySwipe = function (el, o) {
    var g = null, timer = 0;
    function finish() { if (g && g.x && !g.done && o.end) o.end(g.v > 0 ? 1 : -1); g = null; }
    function begin(m) { g.done = false; g.peak = m; g.fall = 0; g.last = m; g.v = 0; if (o.start) o.start(); }
    el.addEventListener('wheel', function (e) {
      if (e.ctrlKey) return; var u = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerWidth : 1, x = e.deltaX * u, y = e.deltaY * u; if (e.shiftKey && !x) { x = y; y = 0; } var m = Math.abs(x);
      clearTimeout(timer); timer = setTimeout(finish, 110);
      if (!g) g = { x: false };
      if (!g.x) { if (m < 1 || m <= Math.abs(y) * 1.15) return; g.x = true; begin(m); }
      if (e.cancelable) e.preventDefault(); if (!m) return;
      if (g.done) { if (m > g.low * 1.5 + 5) begin(m); else { g.low = Math.min(g.low, m); return; } }
      g.v = g.v * .55 + x * .45; g.peak = Math.max(g.peak, m); g.fall = m < g.last ? g.fall + 1 : m > g.last ? 0 : g.fall; g.last = m; o.move(x);
      if (o.end && g.peak > 10 && g.fall >= 4 && m < g.peak * .6) { g.done = true; g.low = m; o.end(g.v > 0 ? 1 : -1); }
    }, { passive: false });
  };

  // App stages: the game, then the app's screens. Swipe or drag them and they follow your finger; arrows, dots and thumbnails work too.
  var devs = [].slice.call(document.querySelectorAll('[data-dev]'));
  devs.forEach(function (t) {
    var els = [].slice.call(t.querySelector('.track').children), n = els.length, caps = t.querySelectorAll('.caps b'), dots = t.querySelectorAll('.dots i'), ths = t.parentNode.querySelectorAll('.th'), ph = t.querySelector('.phone');
    t._k = 0; t._touched = 0;
    function lay(pos) {
      els.forEach(function (el, j) { var o = j - pos; el.style.setProperty('--o', o.toFixed(3)); el.style.setProperty('--n1', Math.min(2.2, Math.abs(o)).toFixed(3)); if (!j) el.style.setProperty('--a', Math.min(1, Math.max(0, pos)).toFixed(3)); if (Math.abs(o) < .5) el.setAttribute('data-now', ''); else el.removeAttribute('data-now'); });
      var k = Math.max(0, Math.min(n - 1, Math.round(pos)));
      [[caps, 1], [dots, 1], [ths, 1]].forEach(function (l) { [].forEach.call(l[0], function (c, j) { c.classList.toggle('on', j === k); }); });
      t.classList.toggle('at-demo', pos < .02);
    }
    t._go = function (i, user) { t._k = (i + n) % n; t.style.setProperty('--k', t._k); lay(t._k); if (user) t._touched = Date.now(); };
    [].forEach.call(ths, function (b, j) { b.addEventListener('click', function () { t._go(j, true); }); });
    t.querySelector('.prev').addEventListener('click', function () { t._go(t._k - 1, true); });
    t.querySelector('.next').addEventListener('click', function () { t._go(t._k + 1, true); });
    els.slice(1).forEach(function (im, j) { im.addEventListener('click', function () { t._go(j + 1 === t._k ? t._k + 1 : j + 1, true); }); });
    var d = null, block = 0;
    ph.addEventListener('pointerdown', function (e) { if (e.button || e.target.closest('input, .xft-sug')) return; d = { id: e.pointerId, x: e.clientX, y: e.clientY, k: t._k, pos: t._k, lx: e.clientX, lt: e.timeStamp, v: 0, on: false }; });
    ph.addEventListener('pointermove', function (e) {
      if (!d || e.pointerId !== d.id) return; var dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.on) { if (Math.abs(dx) < 9) return; if (Math.abs(dx) < Math.abs(dy) * 1.2) { d = null; return; } d.on = true; d.x = e.clientX; dx = 0; t.classList.add('dragging'); try { ph.setPointerCapture(d.id); } catch (x) {} }
      var w = t._k || d.k ? els[Math.max(1, d.k)].offsetWidth * (t.classList.contains('land') ? .7 : .75) : t.offsetWidth * .6, p = d.k - dx / w; if (p < 0) p *= .25; if (p > n - 1) p = n - 1 + (p - n + 1) * .25;
      d.v = d.v * .6 + (e.clientX - d.lx) / Math.max(1, e.timeStamp - d.lt) * .4; d.lx = e.clientX; d.lt = e.timeStamp; d.pos = p; lay(p);
    });
    function up(e) {
      if (!d || e.pointerId !== d.id) return; var g = d; d = null; if (!g.on) return; block = Date.now(); t.classList.remove('dragging'); void t.offsetWidth;
      var k = Math.round(g.pos); if (e.type === 'pointerup' && Math.abs(g.v) > .25 && k === g.k) k += g.v < 0 ? 1 : -1; t._go(Math.max(0, Math.min(n - 1, k)), true);
    }
    ph.addEventListener('pointerup', up); ph.addEventListener('pointercancel', up); ph.addEventListener('lostpointercapture', function (e) { if (e.target === ph) up(e); }); // a finger's first target also lets go; ignore that one
    ph.addEventListener('click', function (e) { if (Date.now() - block < 350) { e.stopPropagation(); e.preventDefault(); } }, true);
    var wh = null; window.lafySwipe(t.closest('.apps > li') || ph, {
      start: function () { wh = { k: t._k, pos: t._k }; t.classList.add('dragging'); },
      move: function (dx) { wh.pos = Math.max(wh.k - 1, Math.min(wh.k + 1, wh.pos + dx / 330)); var p = wh.pos; lay(p < 0 ? p * .25 : p > n - 1 ? n - 1 + (p - n + 1) * .25 : p); },
      end: function (dir) { var by = wh.pos - wh.k; t.classList.remove('dragging'); void t.offsetWidth; t._go(Math.max(0, Math.min(n - 1, wh.k + (Math.abs(by) > .5 || Math.abs(by) > .07 && Math.sign(by) === dir ? Math.sign(by) : 0))), true); }
    });
    t._go(0);
  });

  // Motion. With reduced motion every tile keeps its finished frame and nothing below runs.
  // The names strip runs by itself and with the scroll. It can also be dragged, thrown, or tapped to open an app.
  var band = document.querySelector('.band'), track = document.querySelector('.band-track'), run = document.querySelector('.band-run'), drift = 0, fling = 0, grab = null, pushed = -1e4;
  function place(y) { var w = run.offsetWidth; if (w) track.style.setProperty('--bx', (-(((y * .55 + drift) % w + w) % w)).toFixed(1) + 'px'); }
  if (band) {
    band.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      grab = { id: e.pointerId, x: e.clientX, seen: e.clientX, from: e.clientX, v: 0, cell: e.target.closest('.cell') }; fling = 0;
      band.setPointerCapture(e.pointerId); band.classList.add('held');
    });
    band.addEventListener('pointermove', function (e) {
      if (!grab || e.pointerId !== grab.id) return;
      drift -= e.clientX - grab.x; grab.x = e.clientX; if (Math.abs(grab.x - grab.from) > 6) grab.moved = true; place(scrollY);
    });
    var drop = function (e) {
      if (!grab || e.pointerId !== grab.id) return;
      var g = grab; grab = null; band.classList.remove('held'); fling = Math.max(-2600, Math.min(2600, g.v));
      if (e.type === 'pointerup' && !g.moved && g.cell) stage(g.cell.getAttribute('data-app'), true);
    };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { band.addEventListener(n, function (e) { if (n !== 'lostpointercapture' || e.target === band) drop(e); }); });
    window.lafySwipe(band, { move: function (dx) { drift += dx; fling = 0; pushed = performance.now(); place(scrollY); } });
    band.addEventListener('dragstart', function (e) { e.preventDefault(); });
  }

  if (root.classList.contains('still') || !('IntersectionObserver' in window)) return;

  // The full stop: it walks through the nine apps' colours, and takes the colour of any icon you point at.
  var dots = [].slice.call(document.querySelectorAll('.dot'));
  var icons = [].slice.call(document.querySelectorAll('.picker button[data-app]'));
  var colours = icons.map(function (a) { return a.style.getPropertyValue('--c').trim(); });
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


  // Scroll: progress bar, the hero's icons scattering, and the wordmark band.
  var intro = document.querySelector('.intro');
  var lastY = scrollY, skew = 0, lastT = performance.now(), bandOn = false;
  function frame(t) {
    var y = scrollY, dt = Math.min(64, t - lastT); lastT = t;
    var max = document.documentElement.scrollHeight - innerHeight;
    root.style.setProperty('--sp', max > 0 ? (y / max).toFixed(4) : 0);
    if (intro) intro.style.setProperty('--hp', Math.min(1, Math.max(0, y / (intro.offsetHeight + intro.offsetTop))).toFixed(3));
    var v = y - lastY; lastY = y;
    skew += (Math.max(-9, Math.min(9, v * .35)) - skew) * .18;
    if (bandOn && run) {
      if (!grab) { drift += dt * .045 * Math.max(0, Math.min(1, (t - pushed - 160) / 700)) - fling * dt / 1000; fling *= Math.exp(-dt / 650); }
      else { grab.v += ((grab.x - grab.seen) / dt * 1000 - grab.v) * Math.min(1, dt / 45); grab.seen = grab.x; }
      place(y);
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
    [].forEach.call(document.querySelectorAll('.btn'), function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.translate = ((e.clientX - r.left - r.width / 2) * .22).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * .3).toFixed(1) + 'px';
      });
      btn.addEventListener('pointerleave', function () { btn.style.translate = ''; });
    });
  }

  [].forEach.call(document.querySelectorAll('.dock, .steps'), function (d) {
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { d.classList.add('live'); o.disconnect(); } }, { threshold: .3 }).observe(d);
  });
  // The certificate: stamp, splash, tick, words, then the number rolls in like a counter. Tapping the stamp repeats the stamp.
  var lic = document.querySelector('.lic');
  if (lic) {
    var sealB = lic.querySelector('.seal-b'), rays = '';
    for (var ray = 0; ray < 12; ray++) rays += '<path pathLength="1" d="M50 24V8" transform="rotate(' + (ray * 30 + 15) + ' 50 50)"/>';
    sealB.insertAdjacentHTML('afterbegin', '<svg class="splash" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="24"/>' + rays + '</svg>');
    sealB.disabled = false;
    sealB.addEventListener('click', function () { lic.classList.remove('hit', 'again'); void lic.offsetWidth; lic.classList.add('again'); });
    lic.classList.add('wait');
    new IntersectionObserver(function (e) {
      var on = e[0].isIntersecting; lic.classList.toggle('on', on);
      if (!on || !lic.classList.contains('wait')) return;
      lic.classList.remove('wait'); lic.classList.add('live', 'hit');
      rollIn(lic.querySelector('.num'), 640, function () { lic.classList.remove('live'); });
    }, { threshold: .55 }).observe(lic);
  }
  function rollIn(el, delay, done) { // each digit is a small reel; the real text stays in place underneath, so nothing shifts
    var txt = el.textContent, i = 0, last = null;
    el.innerHTML = txt.replace(/\d/g, function (n) {
      var reel = '', from = 9 + i; for (var c = from; c > 0; c--) reel += '<b>' + ((+n + 10 * 3 - c) % 10) + '</b>'; i++;
      return '<span class="d">' + n + '<i class="reel" aria-hidden="true">' + reel + '<b>' + n + '</b></i></span>';
    });
    [].forEach.call(el.querySelectorAll('.reel'), function (r, k) {
      var n = r.children.length;
      last = r.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(' + (-(n - 1) / n * 100) + '%)' }], { duration: 620 + k * 90, delay: delay, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'both' });
    });
    if (last) last.onfinish = function () { el.textContent = txt; done(); };
  }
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

})();
