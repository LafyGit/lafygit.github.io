// The crew: small builders drawn and animated in code. No video, no sprite sheet.
// Each one is a jointed figure: feet plant while the body travels, knees and elbows bend to reach,
// and whatever they carry hangs, tips and swings with its own weight.
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', root = document.documentElement, TAU = Math.PI * 2;
  var STILL = root.classList.contains('still') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var uid = 0;
  function S(t, a, p) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ease(t) { return t * t * (3 - 2 * t); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function n(v) { return Math.round(v * 100) / 100; }

  // Three different people, not one figure in three colours.
  var CAST = [
    { col: '#ef7a4d', dark: '#b94a25', vest: '#f6d13c', hat: '#ffffff', hatD: '#cfd4da', pants: '#33405c', w: 17, h: 36, leg: 17, brow: 1 },   // round, steady
    { col: '#38ad86', dark: '#1d775a', vest: '#ff8a3c', hat: '#ffcf45', hatD: '#dd9f1c', pants: '#4a3a5e', w: 14, h: 47, leg: 21, brow: -1 },  // tall
    { col: '#6a8fe6', dark: '#3b5db3', vest: '#ffdf57', hat: '#f0554a', hatD: '#b93229', pants: '#2c3b4c', w: 14, h: 29, leg: 13, brow: 0 },   // small, quick
    { col: '#e58ab0', dark: '#ae5078', vest: '#58c7c0', hat: '#ffcf45', hatD: '#dd9f1c', pants: '#3c3a55', w: 16, h: 40, leg: 18, brow: 0 },
  ];

  function Man(o, back, mid, front) {
    var w = o.w, h = o.h, id = 'cw' + (++uid);
    this.o = o; this.hatA = 0; this.hatV = 0; this.blink = rnd(1, 4); this.lid = 1; this.lx = 0; this.ly = 0; this.happy = 0;
    var limb = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    function L(p, c, sw) { return S('path', Object.assign({ stroke: c, 'stroke-width': sw }, limb), p); }
    function boot(p) { return S('path', { d: 'M-4.6-8.500h7.200c.4 3.100 1.900 4.200 5.200 4.700 3 .5 4 1.900 4 4.300H-5c-.8-2.800-.6-5.800.4-9z', fill: '#5b3a24' }, p); }
    function glove(p) { var g = S('g', {}, p); S('circle', { r: 4.6, fill: '#fff4dc' }, g); S('circle', { cx: 2.8, cy: -3, r: 2.1, fill: '#fff4dc' }, g); return g; }
    this.armB = L(back, o.dark, 5.4); this.gB = glove(back);
    this.legB = L(back, o.pants, 7); this.bB = boot(back);
    var b = this.body = S('g', {}, mid);
    var d = 'M' + -w + ' ' + n(-h * .46) + 'C' + -w + ' ' + n(-h * 1.1) + ' ' + w + ' ' + n(-h * 1.1) + ' ' + w + ' ' + n(-h * .46) + 'C' + w + ' ' + n(h * .13) + ' ' + -w + ' ' + n(h * .13) + ' ' + -w + ' ' + n(-h * .46) + 'Z';
    S('path', { d: d }, S('clipPath', { id: id }, b));
    S('path', { d: d, fill: o.col }, b);
    var c = S('g', { 'clip-path': 'url(#' + id + ')' }, b);
    S('rect', { x: -w, y: n(-h * .43), width: w * 2, height: h, fill: o.vest }, c);                                  // hi-vis vest
    S('path', { d: 'M' + n(w * .02) + ' ' + n(-h * .45) + 'L' + n(w * .42) + ' ' + n(-h * .16) + 'L' + n(w * .82) + ' ' + n(-h * .45) + 'Z', fill: o.col }, c);
    S('rect', { x: -w, y: n(-h * .27), width: w * 2, height: 3.4, fill: '#fff', opacity: .9 }, c);
    S('rect', { x: -w, y: -5.6, width: w * 2, height: 9, fill: '#6b452b' }, c);                                      // tool belt
    S('rect', { x: n(-w * .62), y: -8, width: 7.5, height: 8.5, rx: 1.6, fill: '#855837' }, c);
    S('ellipse', { cx: -w * 1.02, cy: n(-h * .4), rx: w * .72, ry: h * .72, fill: o.dark, opacity: .2 }, c);         // form shadow
    S('ellipse', { cx: w * .3, cy: n(-h * .83), rx: w * .5, ry: 3.6, fill: '#fff', opacity: .25 }, c);
    var f = this.face = S('g', {}, b), ey = -h * .6;
    S('ellipse', { cx: -7.6, cy: ey + 7.2, rx: 2.8, ry: 1.8, fill: '#ff5f4a', opacity: .35 }, f); S('ellipse', { cx: 9.4, cy: ey + 7.2, rx: 2.8, ry: 1.8, fill: '#ff5f4a', opacity: .35 }, f);
    this.eyes = S('g', {}, f); this.eyY = ey;
    var e1 = S('g', {}, this.eyes), pr = [];
    [-4.6, 6.4].forEach(function (x) { S('ellipse', { cx: x, cy: 0, rx: 4.7, ry: 5.6, fill: '#fff' }, e1); var p = S('g', {}, e1); S('circle', { cx: x, cy: 0, r: 2.7, fill: '#23232a' }, p); S('circle', { cx: x + 1, cy: -1.100, r: .9, fill: '#fff' }, p); pr.push(p); });
    this.pup = pr;
    this.mouth = S('path', { fill: 'none', stroke: '#23232a', 'stroke-width': 1.7, 'stroke-linecap': 'round' }, f);
    this.brow = S('path', { d: 'M-8 ' + n(ey - 7.4) + 'l6 ' + -o.brow * 1.200 + 'M3.800 ' + n(ey - 7.4 - o.brow * 1.200) + 'l6 ' + o.brow * 1.200, stroke: o.dark, 'stroke-width': 1.900, 'stroke-linecap': 'round', fill: 'none' }, f);
    var hw = w * .93, t = this.hat = S('g', {}, b); this.hatY = -h * .8;
    S('path', { d: 'M' + n(-hw) + ' 0A' + n(hw) + ' ' + n(hw * .98) + ' 0 0 1 ' + n(hw) + ' 0Z', fill: o.hat }, t);
    S('path', { d: 'M' + n(-hw) + ' 0A' + n(hw) + ' ' + n(hw * .98) + ' 0 0 1 ' + n(-hw * .25) + ' ' + n(-hw * .95) + 'Q' + n(-hw * .55) + ' ' + n(-hw * .4) + ' ' + n(-hw * .5) + ' 0Z', fill: o.hatD, opacity: .55 }, t);
    S('path', { d: 'M-2.600 ' + n(-hw * 1.02) + 'q2.600-1.800 5.200 0V-1h-5.200z', fill: o.hatD }, t);
    S('rect', { x: n(-hw - 2.500), y: -2.400, width: n(hw * 2 + 9), height: 4.600, rx: 2.300, fill: o.hatD }, t);
    this.legF = L(front, o.pants, 7); this.bF = boot(front);
    this.front = front;
    this.armF = null; var self = this;
    this.arms = function (layer, under) { self.armF = L(under || layer, under ? o.dark : o.col, 5.600); self.gF = glove(layer); };
  }
  function bend(ax, ay, bx, by, l, dir) { // the joint between two equal bones of length l
    var dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy), l * 1.998) || .01, hgt = Math.sqrt(Math.max(0, l * l - d * d / 4));
    return [(ax + bx) / 2 - dy / d * hgt * dir, (ay + by) / 2 + dx / d * hgt * dir];
  }
  function noodle(el, ax, ay, bx, by, l, dir) {
    var k = bend(ax, ay, bx, by, l, dir), cx = 2 * k[0] - (ax + bx) / 2, cy = 2 * k[1] - (ay + by) / 2;
    el.setAttribute('d', 'M' + n(ax) + ' ' + n(ay) + 'Q' + n(cx) + ' ' + n(cy) + ' ' + n(bx) + ' ' + n(by));
  }
  function at(el, x, y, r, s) { el.setAttribute('transform', 'translate(' + n(x) + ' ' + n(y) + ')' + (r ? 'rotate(' + n(r) + ')' : '') + (s ? 'scale(' + s + ')' : '')); }

  function lift(f) { var r = f[2] * Math.PI / 180, s = Math.sin(r); return -Math.max(0, 6.6 * s, -5 * s); }

  // p: x, hip (height of the hips), lean, squash, feet [[x,y,rot],[x,y,rot]], hands [[x,y],[x,y]] front then back
  Man.prototype.pose = function (p, dt) {
    var o = this.o, a = p.lean * Math.PI / 180, sy = 1 - (p.squash || 0), sx = 1 + (p.squash || 0) * .7, ca = Math.cos(a), sa = Math.sin(a), hx = p.x, hy = -p.hip;
    function out(x, y) { x *= sx; y *= sy; return [hx + x * ca - y * sa, hy + x * sa + y * ca]; }
    this.body.setAttribute('transform', 'translate(' + n(hx) + ' ' + n(hy) + ')rotate(' + n(p.lean) + ')scale(' + n(sx) + ' ' + n(sy) + ')');
    var hF = out(3.500, -2.500), hB = out(-3.500, -2.500), f = p.feet, l = o.leg * .56; if (!p.dangle) f.forEach(function (q) { q[1] = Math.min(q[1], 0) + lift(q); });
    noodle(this.legF, hF[0], hF[1], f[0][0], f[0][1] - 6.500, l, -1); at(this.bF, f[0][0], f[0][1], f[0][2]);
    noodle(this.legB, hB[0], hB[1], f[1][0], f[1][1] - 6.500, l, -1); at(this.bB, f[1][0], f[1][1], f[1][2]);
    var sF = this.shF = out(o.w * .84, -o.h * .34), sB = this.shB = out(-o.w * .8, -o.h * .34), H = p.hands, al = o.h * .3 + 7;
    function reach(s, h) { var dx = h[0] - s[0], dy = h[1] - s[1], d = Math.hypot(dx, dy), m = al * 1.99; return d > m ? [s[0] + dx / d * m, s[1] + dy / d * m] : h; }
    var gf = reach(sF, H[0]), gb = reach(sB, H[1]); this.hF = gf;
    function slack(s, h) { var d = Math.hypot(h[0] - s[0], h[1] - s[1]); return Math.max(d * .505, Math.min(al, d * .56 + 2.5)); } // a short reach bends a little, it doesn't loop
    noodle(this.armF, sF[0], sF[1], gf[0], gf[1], slack(sF, gf), p.elbow || 1); at(this.gF, gf[0], gf[1], 0);
    noodle(this.armB, sB[0], sB[1], gb[0], gb[1], slack(sB, gb), p.elbowB || p.elbow || 1); at(this.gB, gb[0], gb[1], 0);
    // The hard hat sits loose, so it lags behind the head.
    if (dt) { var hv = ((this.py === undefined ? hy : this.py) - hy) / dt; this.py = hy; this.hatV += (-this.hatA * 260 - this.hatV * 13 + clamp(hv, -90, 90) * 5) * dt; this.hatA = clamp(this.hatA + this.hatV * dt, -1.500, 7); }
    at(this.hat, 1.500, this.hatY - Math.max(0, this.hatA), -4 + this.hatA * 1.600);
    // Eyes: follow the look target, blink now and then.
    if (dt) { this.blink -= dt; if (this.blink < -.13) this.blink = rnd(1.600, 5); this.lx += (clamp(p.look[0], -1, 1) - this.lx) * Math.min(1, dt * 9); this.ly += (clamp(p.look[1], -1, 1) - this.ly) * Math.min(1, dt * 9); this.happy += ((p.happy || 0) - this.happy) * Math.min(1, dt * 8); }
    else { this.lx = p.look[0]; this.ly = p.look[1]; this.happy = p.happy || 0; }
    this.face.setAttribute('transform', 'translate(' + n(o.w * .16 + this.lx * 1.800) + ' ' + n(this.ly) + ')');
    this.eyes.setAttribute('transform', 'translate(0 ' + n(this.eyY) + ')scale(' + (p.shock ? 1.140 : 1) + ' ' + (p.shock ? 1.200 : this.blink < 0 ? .1 : 1) + ')');
    for (var i = 0; i < 2; i++) at(this.pup[i], this.lx * 1.700, this.ly * 2.200, 0);
    var my = -o.h * .6 + 9.500, s = 1.300 + this.happy * 2.200; this.mouth.setAttribute('d', 'M' + n(-2.400 - this.happy) + ' ' + n(my) + 'q' + n(3.300 + this.happy) + ' ' + n(s) + ' ' + n(6.600 + this.happy * 2) + ' 0');
    this.brow.setAttribute('transform', 'translate(0 ' + n(-this.happy * 1.800 - (p.shock ? 3 : 0)) + ')');
  };

  // Walk cycle: a foot on the ground travels back exactly as fast as the body goes forward, so it never slides.
  function step(ph, D, lift) {
    var f = ph - Math.floor(ph), u;
    if (f < .6) { u = f / .6; return [D * .3 * (1 - 2 * u), 0, u < .16 ? -20 * (1 - u / .16) : u > .74 ? 34 * (u - .74) / .26 : 0]; }
    u = (f - .6) / .4; return [D * .3 * (-1 + 2 * ease(u)), -lift * Math.sin(Math.PI * Math.pow(u, .85)), lerp(34, -20, ease(u))];
  }
  function Spring(k, c) { this.k = k; this.c = c; this.x = 0; this.v = 0; }
  Spring.prototype.go = function (f, dt) { this.v += (-this.k * this.x - this.c * this.v + f) * dt; this.x += this.v * dt; return this.x; };

  var ptr = { x: 0, y: 0, t: -1e9 };
  addEventListener('pointermove', function (e) { ptr.x = e.clientX; ptr.y = e.clientY; ptr.t = performance.now(); }, { passive: true });

  function icon(p, id, s) { var g = S('g', {}, p), im = S('image', { x: -s / 2, y: -s / 2, width: s, height: s, 'clip-path': 'url(#cwIcon)' }, g); g._im = im; g._set = function (a) { im.setAttribute('href', 'assets/apps/icon-' + a + '.webp'); }; g._set(id); return g; }

  // A group that crosses the floor together.
  function Group(sc, kind, cast, loads) {
    var g = this.g = S('g', { 'class': 'cw-g' }, sc.stage), me = this;
    this.sc = sc; this.kind = kind; this.x = 0; this.v = 0; this.a = 0; this.ph = Math.random(); this.jy = 0; this.jv = 0; this.wait = rnd(4, 10); this.rest = 0; this.loads = []; this.sp = []; this.t = Math.random() * 9;
    var shadow = this.sh = [], back = S('g', {}, g);
    this.len = kind === 'duo' ? 132 : kind === 'cart' ? 86 : 44; this.D = [34, 38, 27, 34][cast[0]]; this.vmax = 36;
    this.men = cast.map(function (c) { shadow.push(S('ellipse', { ry: 2.200, fill: '#000', opacity: .13 }, back)); var b = S('g', {}, g), m = S('g', {}, g), f = S('g', {}, g); return new Man(CAST[c], b, m, f); });
    if (kind === 'duo') {
      this.pole = S('path', { stroke: '#a8713f', 'stroke-width': 5, 'stroke-linecap': 'round', fill: 'none' }, back);
      this.hang = S('g', {}, back); this.rope = S('path', { d: 'M0 0L-12 9M0 0L12 9', stroke: '#6b452b', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' }, this.hang);
      this.loads.push(icon(this.hang, loads[0], 31)); at(this.loads[0], 0, 21.5, 0); this.sw = { a: .12, v: 0 };
    } else if (kind === 'cart') {
      var c = this.cart = S('g', {}, g);
      S('path', { d: 'M-25-13L-32-25q-2-4-7.500-4', stroke: '#c8412f', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, c); S('rect', { x: -28, y: -15.500, width: 56, height: 5, rx: 2.500, fill: '#c8412f' }, c);
      this.wh = [-17, 17].map(function (x) { var w = S('g', {}, c); S('circle', { r: 6.500, fill: '#2b2b30' }, w); S('circle', { r: 2.600, fill: '#d9d4c8' }, w); S('path', { d: 'M0-5V5M-5 0H5', stroke: '#6d6d74', 'stroke-width': 1.200 }, w); w._x = x; return w; });
      this.loads.push(icon(c, loads[0], 34), icon(c, loads[1], 26)); this.sp.push(new Spring(120, 7), new Spring(90, 5), new Spring(70, 4));
    } else { this.loads.push(icon(g, loads[0], 36)); this.sp.push(new Spring(75, 4.500)); }
    this.ly = 0; this.lv = 0;
    this.men.forEach(function (m) { m.arms(S('g', {}, g), kind === 'solo' ? m.legB.parentNode : null); });
    this.sway = new Spring(70, 9); this.B = 0; this.rx = 0; this.De = this.D;
    g.addEventListener('click', function () { me.hop(); });
  }
  Group.prototype.hop = function () { if (this.jy < 0) return; this.jv = -165; this.lv = -250; this.rest = Math.max(this.rest, 1.300); this.cheer = 1.600; if (this.sw) this.sw.v += 5; this.sp.forEach(function (s) { s.v += 160; }); };
  Group.prototype.step = function (dt, target) {
    this.t += dt; this.wait -= dt; if (this.cheer) this.cheer = Math.max(0, this.cheer - dt);
    // They stand on the names belt. v is their speed over the belt, so the belt carries them, and they walk, trot or run to hold their pace.
    var B = this.sc.belt || 0, aB = dt ? clamp((B - this.B) / dt, -900, 900) : 0, v0 = this.v, want = target - B; this.B = B;
    if (Math.abs(B) > 130) this.rest = 0;
    if (this.rest > 0) { this.rest -= dt; want = 0; if (this.rest <= 0) this.wait = rnd(7, 14); } else if (this.wait < 0) this.rest = rnd(1.400, 2.600);
    this.v += clamp(clamp(want, -70, 135) - this.v, -190 * dt, 170 * dt); this.a = dt ? (this.v - v0) / dt + aB * .6 : 0;
    this.x += (this.v + B) * dt; this.rx += this.v * dt; this.run = clamp((Math.abs(this.v) - 60) / 75, 0, 1); this.De = this.D * (1 + this.run * .75); this.ph += this.v * dt / this.De;
    this.sway.go(-aB * .75, dt); this.shock = Math.max(0, (this.shock || 0) - dt); if (Math.abs(aB) > 850 && Math.abs(B) > 330 && !this.shock) { this.shock = .9; this.jv = -95; this.lv = -120; }
    if (this.jv || this.jy < 0) { this.jv += 620 * dt; this.jy += this.jv * dt; if (this.jy >= 0) { this.jy = 0; this.jv = 0; this.land = .22; } }
    if (this.land) this.land = Math.max(0, this.land - dt);
    if (this.lv || this.ly < 0) { this.lv += 760 * dt; this.ly += this.lv * dt; if (this.ly >= 0) { this.ly = 0; this.lv = this.lv > 110 ? -this.lv * .32 : 0; } }
    this.draw(dt);
  };
  Group.prototype.look = function (m, ox) {
    var now = performance.now(), sc = this.sc;
    if (this.cheer) return [0, -.3];
    if (now - ptr.t < 2500 && sc.box) { var dx = (ptr.x - sc.box.left) - (sc.rtl ? sc.W - (this.x + ox) * sc.k : (this.x + ox) * sc.k), dy = ptr.y - (sc.box.bottom - 45 * sc.k), d = Math.hypot(dx, dy); if (d < 420) return [dx / (d + 30) * (sc.rtl ? -1 : 1), dy / (d + 30)]; }
    if (this.rest > 0) return [Math.sin(this.t * 1.300) > 0 ? -.1 : .7, .15];
    return [.75, Math.sin(this.t * .7) * .2];
  };
  Group.prototype.draw = function (dt) {
    var me = this, w = clamp(Math.abs(this.v) / 14, 0, 1), sq = this.land ? Math.sin(this.land / .22 * Math.PI) * .16 : this.jy < 0 ? -.05 : 0, tops = [];
    this.g.setAttribute('transform', 'translate(' + n(this.x) + ' 0)');
    function walk(m, i, ox, lean) {
      var run = me.run || 0, o = m.o, ph = me.ph + i * .23, q = o.leg / 17 * .35 + .65, D = me.De * q, up = 6.500 + run * 5, a = step(ph / q, D, up), b = step(ph / q + .5, D, up), bob = (1.500 + run * 1.500) * Math.cos(2 * TAU * (ph / q - .3)) * w;
      lean += run * 9 * (me.v < 0 ? -1 : 1) + clamp(me.sway.x, -20, 20);
      var tuck = me.jy < 0 ? me.jy * .82 : 0, breathe = Math.sin(me.t * 2.600 + i) * .5 * (1 - w);
      var F = [[ox + lerp(5.500, a[0], w), lerp(0, a[1], w) + tuck, lerp(0, a[2], w) + (me.jy < 0 ? 18 : 0)], [ox + lerp(-5.500, b[0], w), lerp(0, b[1], w) + tuck, lerp(0, b[2], w) + (me.jy < 0 ? 18 : 0)]];
      var hip = o.leg + 4 + bob + breathe - me.jy - sq * 22;
      return { x: ox, hip: hip, lean: lean + Math.sin(ph / q * TAU) * 1.200 * w, squash: sq + bob * -.006, feet: F, look: me.look(m, ox), happy: me.cheer || me.rest > 0 ? 1 : .15, shock: me.shock > 0 ? 1 : 0, top: hip + o.h };
    }
    this.men.forEach(function (m, i) { var ox = me.kind === 'duo' ? (i ? 88 : 0) : 0; me.sh[i].setAttribute('cx', ox); me.sh[i].setAttribute('rx', n(m.o.w * (1 + me.jy * .008))); });
    var p, q, m = this.men[0];
    if (this.kind === 'solo') {
      p = walk(m, 0, 0, 3 * w);
      var tip = this.sp[0].go(-this.a * .9 + Math.sin(this.ph * TAU) * 26 * w, dt || 0), y = -(p.top + 27) + this.ly, r = tip * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
      var grab = this.ly < -4; // thrown: hands stay up, ready to catch
      p.hands = [-1, 1].map(function (d) { d = -d; return [2 + d * 15 * c - 14 * s, (grab ? -(p.top + 16) : y + d * 15 * s + 15 * c)]; }); p.elbow = -1; p.elbowB = 1;
      at(this.loads[0], 2, y, tip + (grab ? this.ly * 1.200 : 0)); m.pose(p, dt);
    } else if (this.kind === 'cart') {
      p = walk(m, 0, 0, 9 * w + 1); var cx = 65, bump = (Math.sin(this.rx * .19) > .93 ? 1.500 : 0) * w; at(this.cart, cx, -bump + Math.min(0, this.jy * .25), this.jy * .12);
      p.hands = [[cx - 40, -29 + Math.min(0, this.jy * .3)], [cx - 36, -27.500 + Math.min(0, this.jy * .3)]]; p.elbow = 1; p.elbowB = 1;
      this.wh.forEach(function (wl) { at(wl, wl._x, -6.500, me.rx / 6.500 * 180 / Math.PI % 360); });
      var t1 = this.sp[0].go(-this.a * .35 + bump * 60, dt || 0), t2 = this.sp[1].go(-this.a * .7 + bump * 110, dt || 0);
      at(this.loads[0], 0 + t1 * .25, -33 + this.ly * .45, t1); at(this.loads[1], -3 + t1 * .6 + t2 * .5, -63.500 + this.ly, t1 + t2); m.pose(p, dt);
    } else {
      var A = walk(m, 0, 0, 2 * w), B = walk(this.men[1], 1, 88, 2 * w), ya = -(A.hip + m.o.h * .44), yb = -(B.hip + this.men[1].o.h * .45);
      A.hands = [[23, ya + 1], [-20, -(A.hip - 1)]]; B.hands = [[88 + 23, yb + 2], [88 - 21, yb + 2]]; A.elbow = B.elbow = 1; B.elbowB = -1;
      if (dt) { this.sw.v += (-(400 / 34) * Math.sin(this.sw.a) * 2.300 - this.sw.v * .55 - this.a / 34 * 1.300 + Math.cos(this.ph * TAU * 2) * 1.500 * w) * dt; this.sw.a = clamp(this.sw.a + this.sw.v * dt, -1.150, 1.150); }
      var mx = 45, mv = (ya + yb) / 2 + 2.500 + Math.abs(this.sw.v) * .3; // the pole gives a little under the weight
      this.pole.setAttribute('d', 'M-14 ' + n(ya - 1.500) + 'Q' + mx + ' ' + n(mv + 5) + ' 116 ' + n(yb - 1.500)); at(this.hang, mx, mv + .5, this.sw.a * 57.300); m.pose(A, dt); this.men[1].pose(B, dt);
    }
  };

  function svgIn(el, w, h) { var s = S('svg', { width: w, height: h, 'aria-hidden': 'true', overflow: 'visible' }); s.style.cssText = 'display:block;overflow:visible'; S('rect', { width: 1, height: 1, rx: .23 }, S('clipPath', { id: 'cwIcon', clipPathUnits: 'objectBoundingBox' }, s)); el.appendChild(s); return s; }
  var scenes = [];
  function run(sc) {
    scenes.push(sc); if (STILL || !('IntersectionObserver' in window)) { sc.draw(0); return; }
    new IntersectionObserver(function (es) { sc.on = es[es.length - 1].isIntersecting; }).observe(sc.el); sc.draw(0);
  }

  // 1. The floor under the intro.
  function Floor(el) {
    var apps = (el.getAttribute('data-apps') || '').split(' '), next = 0, H = 150; this.el = el; this.rtl = root.dir === 'rtl';
    function take() { return apps[next++ % apps.length]; }
    this.svg = svgIn(el, 10, H); this.stage = S('g', {}, this.svg); this.take = take; this.H = H; this.size();
    this.gr = [new Group(this, 'cart', [0], [take(), take()]), new Group(this, 'solo', [2], [take()]), new Group(this, 'duo', [1, 3], [take()])];
    var me = this, span = this.W / this.k; [.68, .4, .04].forEach(function (f, i) { me.gr[i].x = span * f; }); if (this.W < 640) { this.gr[2].x = -150; this.gr[1].x = span * .22; this.gr[0].x = span * .52; }
    addEventListener('resize', function () { me.size(); });
    new MutationObserver(function () { me.size(); me.draw(0); }).observe(root, { attributes: true, attributeFilter: ['dir'] });
  }
  Floor.prototype.size = function () { this.W = this.el.clientWidth || 1200; this.k = this.W < 640 ? .92 : 1.280; this.rtl = root.dir === 'rtl'; this.svg.setAttribute('width', this.W); this.stage.setAttribute('transform', this.rtl ? 'translate(' + this.W + ' ' + this.H + ')scale(' + -this.k + ' ' + this.k + ')' : 'translate(0 ' + this.H + ')scale(' + this.k + ')'); var f = this.rtl ? 'scale(-1 1)' : ''; (this.gr || []).forEach(function (g) { g.loads.forEach(function (l) { l._im.setAttribute('transform', f); }); }); };
  Floor.prototype.draw = function (dt) {
    var me = this, G = this.gr, span = this.W / this.k; this.belt = dt && window.lafyBelt ? clamp(window.lafyBelt.v, -1500, 1500) / this.k * (this.rtl ? -1 : 1) : 0; this.box = this.el.getBoundingClientRect(); if (this.box.width) this.box = { left: this.box.left, bottom: this.box.bottom };
    if (!this._f) { this._f = 1; this.size(); }
    G.forEach(function (g, i) {
      if (!dt) { g.v = STILL ? 0 : g.vmax; g.draw(0); return; }
      var ahead = null, k; for (k = 0; k < G.length; k++) if (G[k] !== g && G[k].x > g.x && (!ahead || G[k].x < ahead.x)) ahead = G[k];
      var room = ahead ? ahead.x - g.x - g.len - 34 : 1e4; g.step(dt, clamp(room * .8, 0, g.vmax)); // nobody walks into the one in front
      var vw = g.v + me.belt;
      if (vw < 0 && g.x + g.len < -190) { var mx = span; G.forEach(function (o) { if (o !== g) mx = Math.max(mx, o.x + o.len); }); g.x = mx + 50; } // swept off one end, back on at the other
      if (vw > 0 && g.x > span + 60) { var min = 0; G.forEach(function (o) { if (o !== g) min = Math.min(min, o.x); }); g.x = Math.min(-g.len - 40, min - g.len - 60); g.loads.forEach(function (l) { l._set(me.take()); }); }
    });
  };

  // 2. A single builder on a job: hammering, sitting, waving, carrying.
  function Solo(el) {
    this.el = el; this.job = el.getAttribute('data-job'); var c = +el.getAttribute('data-c') || 0, load = el.getAttribute('data-load'), W = this.job === 'duo' ? 150 : 92, H = 112, k = +el.getAttribute('data-k') || 1; this.t = Math.random() * 3; this.hit = 0; this.x = 0; this.rest = 0;
    this.svg = svgIn(el, W * k, H * k); var fl = el.hasAttribute('data-flip'), g = this.stage = S('g', { transform: 'translate(' + (this.job === 'duo' ? 30 : fl ? 40 : 44) * k + ' ' + H * k + ')scale(' + (fl ? -k : k) + ' ' + k + ')' }, this.svg);
    if (this.job === 'solo' || this.job === 'duo' || this.job === 'cart') { this.gr = new Group({ stage: g, W: 0, k: 1 }, this.job, this.job === 'duo' ? [c, (c + 2) % 4] : [c], [load || 'outbid', 'footies']); if (fl) this.gr.loads.forEach(function (l) { l._im.setAttribute('transform', 'scale(-1 1)'); }); return; }
    if (this.job !== 'sit') S('ellipse', { rx: CAST[c].w, ry: 2.200, fill: '#000', opacity: .13 }, g);
    var b = S('g', {}, g), m = S('g', {}, g), f = S('g', {}, g); this.m = new Man(CAST[c], b, m, f);
    if (this.job === 'hammer') { var h = this.ham = S('g', {}, g); S('rect', { x: -2, y: -30, width: 4, height: 32, rx: 2, fill: '#a8713f' }, h); S('path', { d: 'M-6-37h15q3 0 3 3v5q0 3-3 3H-6q-4-5.500 0-11z', fill: '#4a4c55' }, h); this.sparks = S('path', { stroke: '#f0a91a', 'stroke-width': 2.600, 'stroke-linecap': 'round', fill: 'none', opacity: 0 }, g); }
    this.m.arms(S('g', {}, g)); var me = this;
    el.addEventListener('click', function () { me.cheer = 1.800; });
  }
  Solo.prototype.lookAt = function () {
    var b = this.el.getBoundingClientRect(), fl = this.el.hasAttribute('data-flip') ? -1 : 1;
    if (performance.now() - ptr.t < 2500) { var dx = ptr.x - (b.left + b.width / 2), dy = ptr.y - (b.top + b.height * .45), d = Math.hypot(dx, dy); if (d < 520) return [dx / (d + 30) * fl, dy / (d + 30)]; }
    return null;
  };
  Solo.prototype.draw = function (dt) {
    if (this.gr) { this.gr.v = 0; this.gr.rest = 1; this.gr.t += dt; this.gr.draw(dt); return; }
    var m = this.m, o = m.o, L = o.leg, p; this.t += dt; if (this.cheer) this.cheer = Math.max(0, this.cheer - dt); var t = this.t, look = this.lookAt();
    if (this.job === 'hammer') {
      var T = 1.150, cyc = Math.floor(t / T) % 6, u = t / T % 1, ang, rest = cyc > 3 || this.cheer; // four hits, then a breather
      if (rest) ang = lerp(-20, -14, Math.sin(t * 2)); else ang = u < .52 ? lerp(38, -96, ease(u / .52)) : u < .62 ? -96 - Math.sin((u - .52) / .1 * Math.PI) * 6 : u < .7 ? lerp(-96, 62, Math.pow((u - .62) / .08, 1.600)) : u < .82 ? lerp(62, 46, (u - .7) / .12) : lerp(46, 38, (u - .82) / .18);
      if (!dt) ang = -58; var up = clamp((-ang + 40) / 130, 0, 1), hx = 17 + Math.sin(up * 2.400) * 4, hy = -(L + o.h * .3 + up * 27);
      if (dt && !rest && u >= .69 && this.last < .69) { this.hit = 1; var tg = this.el.previousElementSibling && this.el.previousElementSibling.lastElementChild; if (tg && tg.animate) tg.animate([{ transform: 'none' }, { transform: 'scale(1.14,.8) translateY(3px)' }, { transform: 'scale(.95,1.07)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); }
      this.last = u; this.hit = Math.max(0, this.hit - dt * 4.500); var hb = 1 - this.hit, r0 = 5 + hb * 7, r1 = r0 + 5 * this.hit;
      p = { x: 0, hip: L + 4 - (1 - up) * 2 + (rest ? Math.sin(t * 3) * .5 : 0), lean: rest ? -2 : lerp(13, -9, up), squash: (1 - up) * .05, feet: [[8, 0, 0], [-8, 0, 0]], look: look || (rest ? [.2, -.1] : [.8, .8]), happy: rest || !dt ? 1 : 0, hands: [[hx, hy], rest && dt ? [2, -(L + o.h * .86)] : [-12, -(L + 5)]], elbow: 1, elbowB: rest && dt ? -1 : 1 };
      m.pose(p, dt); at(this.ham, m.hF[0], m.hF[1], ang);
      var d = ''; for (var i = 0; i < 5; i++) { var q = (-160 + i * 35) * Math.PI / 180; d += 'M' + n(47 + Math.cos(q) * r0) + ' ' + n(-20 + Math.sin(q) * r0) + 'L' + n(47 + Math.cos(q) * r1) + ' ' + n(-20 + Math.sin(q) * r1); } this.sparks.setAttribute('d', d); this.sparks.setAttribute('opacity', this.hit > .02 ? 1 : 0);
    } else {
      var sit = this.job === 'sit', c2 = t % 6, wave = this.cheer || this.excited || c2 < 2.200 || !dt, wv = Math.sin(t * (this.excited ? 15 : 10)) * 9, hop = this.excited ? Math.abs(Math.sin(t * 7)) * 4 : 0, hipY = sit ? 3 : L + 4;
      p = { dangle: sit, x: 0, hip: hipY + hop + Math.sin(t * 2.200) * .6, lean: Math.sin(t * 1.100) * 2.500 + (wave ? -4 : 0), squash: Math.sin(t * 2.200) * .012, look: look || (wave ? [.1, -.05] : [.6, .7]), happy: wave ? 1 : .3, elbow: -1, elbowB: 1,
        feet: sit ? [[7 + Math.sin(t * 2.600) * 5, L + 6, -Math.sin(t * 2.600) * 16], [-7 + Math.sin(t * 2.600 + 2) * 5, L + 6, -Math.sin(t * 2.600 + 2) * 16]] : [[7, 0, 0], [-7, 0, 0]],
        hands: [wave ? [o.w + 13 + (dt ? wv : 3), -(hipY + o.h * .95)] : [o.w + 3, -(hipY - (sit ? 3 : -4))], [-o.w - 4, -(hipY - (sit ? 3 : -4))]] };
      if (wave) p.elbow = -1; m.pose(p, dt);
    }
  };

  [].forEach.call(document.querySelectorAll('.crew'), function (e) { run(new Floor(e)); });
  [].forEach.call(document.querySelectorAll('[data-job]'), function (e) { var s = new Solo(e); e._crew = s; run(s); });
  var slot = document.querySelector('.slot'), sitter = document.querySelector('[data-job="sit"]');
  if (slot && sitter) ['pointerenter', 'pointerleave', 'focus', 'blur'].forEach(function (t, i) { slot.addEventListener(t, function () { sitter._crew.excited = i % 2 === 0; }); });
  if (STILL) return;
  var last = performance.now();
  (function tick(now) {
    var dt = Math.min(.04, Math.max(0, (now - last) / 1000)); last = now;
    if (dt && !document.hidden) for (var i = 0; i < scenes.length; i++) if (scenes[i].on) scenes[i].draw(dt);
    requestAnimationFrame(tick);
  })(last);
})();
