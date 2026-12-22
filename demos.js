// Small playable versions of each app, one per phone on the portfolio.
// Every word, puzzle and rule here comes from the app's own content files. Bots are always labelled.
(function () {
  'use strict';

  function h(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function tap(el, f) { el.addEventListener('click', function (e) { e.stopPropagation(); f(e); }); return el; }
  function btn(cls, txt, f) { var b = h('button', cls, txt); b.type = 'button'; return tap(b, f); }
  function bump(el, cls) { if (!el) return; cls = cls || 'bump'; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var AD = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AD[d]; }); }
  function tileOf(r) { return r.closest('.dev'); }
  // A demo is "on stage" when its phone is in view and showing the demo, not a screenshot.
  function onStage(r) { var t = tileOf(r); return !!t && !!t._seenNow && !(t._k > 0) && !document.hidden; }
  function every(ms, r, f) { return setInterval(function () { if (onStage(r)) f(); }, ms); }
  var D = {};

  /* ── KRILLER: the app's own prompt, box and bench: name one, and rarer answers sink deeper. ── */
  var KR = [ // demo word lists: the later the group, the rarer the answer (+1 to +4)
    ['Name a river in Asia.', 'a well-known one floats, a rare one sinks', ['ganges,ganga,yangtze,mekong,indus,yellow river,yellow', 'tigris,euphrates,brahmaputra,jordan,ob,amur,volga', 'irrawaddy,ayeyarwady,yamuna,pearl,pearl river,lena,yenisei,chao phraya,red river,kaveri,cauvery,godavari,krishna,narmada,syr darya,amu darya,jhelum,ravi,chenab,sutlej,han,han river', 'salween,irtysh,kolyma,ural,indigirka,tarim,karun,orkhon,kapuas,mahakam,padma,meghna,teesta,shinano,naktong,nakdong,yalu,tumen,selenga,ili,helmand,litani,orontes,yarmouk,zab,sepik,beas,tapti,mahanadi,jialing,songhua,sungari,min,tone,ishikari,rajang,kinabatangan,pasig,cagayan,vilyuy,aldan,angara']],
    ['Name a sea animal.', 'everyone says shark: try something stranger', ['shark,whale,dolphin,fish,octopus,turtle,sea turtle,crab,seal', 'jellyfish,squid,lobster,shrimp,penguin,seahorse,starfish,tuna,salmon,orca,killer whale,ray,stingray,eel,walrus,sea lion,clam,oyster,clownfish', 'krill,manatee,dugong,narwhal,beluga,barracuda,manta ray,sea urchin,urchin,sea otter,otter,swordfish,cuttlefish,anemone,sea anemone,coral,pufferfish,hammerhead,mussel,scallop,anglerfish,sardine,anchovy,cod,grouper,hamour', 'nautilus,blobfish,sea cucumber,coelacanth,axolotl,sea slug,nudibranch,isopod,lanternfish,vampire squid,sunfish,mola mola,porpoise,sea dragon,leafy seadragon,mantis shrimp,barnacle,plankton,copepod,hagfish,lamprey,wolffish,stonefish,lionfish,remora,sea sponge,sponge,siphonophore,limpet,abalone,conch,cowrie,sturgeon,gulper eel,oarfish,goblin shark']],
    ['Name a musical instrument.', 'the obvious ones barely move the needle', ['guitar,piano,drum,drums,violin,flute', 'trumpet,saxophone,cello,harp,keyboard,bass,clarinet,organ,ukulele,harmonica,bass guitar,tambourine', 'oud,trombone,tuba,banjo,viola,xylophone,accordion,bagpipes,oboe,recorder,mandolin,synthesizer,sitar,triangle,double bass,cymbals,french horn,maracas,lute,rebab,rababa,qanun,ney,daf,darbuka,tabla', 'bassoon,theremin,didgeridoo,kalimba,glockenspiel,marimba,zither,hurdy gurdy,harpsichord,erhu,koto,shamisen,balalaika,bouzouki,djembe,melodica,cor anglais,piccolo,vuvuzela,kazoo,gong,timpani,celesta,cajon,hang,handpan,lyre,concertina,ocarina,saz,santur,simsimiyya,mizmar,guzheng,pipa,euphonium,flugelhorn,vibraphone,cowbell,autoharp']],
  ];
  D.kriller = function (r) {
    var N = KR.length, depth, round, left, started, phase, best;
    var top = h('div', 'xkr-top'), dEl = h('b', 'xkr-depth'), cEl = h('b', 'xkr-clock'), tape = h('div', 'xkr-tape');
    top.append(dEl, cEl);
    var sea = h('div', 'xkr-sea'), layer = h('div', 'xkr-layer');
    [['most colour has', 'drained to blue', 9], ['THE TWILIGHT', 'ZONE', 20], ['lanternfish hide down', 'here by day', 30]].forEach(function (n, i) {
      var p = h('p', 'xkr-note xkr-n' + i); p.append(h('span', null, n[0]), h('span', null, n[1])); p.style.top = n[2] + 'em'; layer.append(p);
    });
    var krill = h('i', 'xkr-krill'), cable = h('i', 'xkr-cable');
    for (var b = 0; b < 9; b++) { var bu = h('i', 'xkr-bub'); bu.style.left = (8 + Math.random() * 84) + '%'; bu.style.animationDelay = (-Math.random() * 6).toFixed(2) + 's'; bu.style.animationDuration = (4 + Math.random() * 4).toFixed(2) + 's'; bu.style.setProperty('--s', (.25 + Math.random() * .45).toFixed(2) + 'em'); sea.append(bu); }
    sea.append(layer, cable, krill);
    var form = h('form', 'xkr-bar'), lab = h('span', 'xkr-lab'), ask = h('label', 'xkr-ask'), clue = h('p', 'xkr-clue'), sug = h('span', 'xkr-sug'), inp = h('input', 'xkr-in'), go = h('button', 'xkr-go');
    inp.id = 'xkr-in'; ask.htmlFor = 'xkr-in'; go.type = 'submit'; go.append(h('i', ''), 'Record'); clue.setAttribute('aria-live', 'polite');
    var skip = btn('xkr-skip', 'Skip prompt', function () { score(0, ''); }), mid = h('div', 'xkr-mid'); mid.append(sug, skip);
    inp.maxLength = 22; inp.autocomplete = 'off'; inp.spellcheck = false; inp.placeholder = 'Type one answer'; inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('autocorrect', 'off');
    form.append(lab, ask, clue, mid, inp, go);
    var res = h('div', 'xkr-res'), end = h('div', 'xkr-end');
    r.append(top, tape, sea, form, res, end);

    function norm(w) { return w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/^(the|a|an) /, '').replace(/ river$/, '').replace(/[^a-z ]/g, ' ').replace(/ +/g, ' ').trim(); }
    function far(a, c) { var d = [], i, j; for (i = 0; i <= a.length; i++) { d[i] = [i]; for (j = 1; j <= c.length; j++) d[i][j] = i ? Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === c[j - 1] ? 0 : 1)) : j; } return d[a.length][c.length]; }
    function find(w) { // exact, then a plural, then "did you mean"
      var hit = null, near = null, nd = 9, L = KR[round][2];
      L.forEach(function (g, k) { g.split(',').forEach(function (x) { var y = norm(x); if (y === w || y + 's' === w || y === w + 's') hit = [k + 1, x]; var d = far(y, w); if (d < nd) { nd = d; near = x; } }); });
      return hit || (nd <= (w.length > 5 ? 2 : 1) ? ['?', near] : null);
    }
    function clock() { cEl.textContent = '0:' + (left < 10 ? '0' : '') + left; cEl.classList.toggle('low', left < 6 && phase === 'ask'); }
    function sink() { dEl.textContent = 'DEPTH ' + depth + 'm'; layer.style.transform = 'translateY(' + (-depth / 14) + 'em)'; krill.style.top = cable.style.height = 'calc(' + (3 + depth / 40) + 'em)'; }
    function prompt() {
      phase = 'ask'; left = 25; inp.value = ''; sug.textContent = ''; form.hidden = false; res.hidden = true; lab.textContent = 'PROMPT ' + (round + 1) + ' OF ' + N; ask.textContent = KR[round][0]; clue.textContent = 'Tip: ' + KR[round][1] + '.'; clue.className = 'xkr-clue'; bump(ask, 'enter');
      [].forEach.call(tape.children, function (c, i) { c.classList.toggle('now', i === round); }); clock();
    }
    function score(pts, word) {
      phase = 'res'; var slot = tape.children[round]; slot.textContent = pts ? '◆◆◆◆'.slice(0, pts) : '—'; slot.className = pts ? 'got' : 'miss'; depth += pts * 25; if (pts && (!best || pts > best[0])) best = [pts, word]; bump(dEl); krill.classList.remove('drop'); void krill.offsetWidth; krill.classList.add('drop'); sink(); cEl.textContent = '–';
      res.textContent = ''; var c = h('div', 'xkr-rc'), a = h('div', 'xkr-rr'); a.append(h('b', '', pts ? word : 'No answer'), h('b', 'xkr-plus', '+' + pts)); c.append(h('span', 'xkr-lab', 'YOUR ANSWER'), a, h('p', '', pts === 4 ? 'Rare. +100m, as deep as one answer goes.' : pts === 3 ? 'Few people say that. +75m.' : pts === 2 ? 'Not bad. +50m.' : pts ? 'Everyone says that. Only +25m.' : 'No depth for this one.'));
      res.append(c, btn('xkr-nx', round === N - 1 ? 'See your tape' : 'Next prompt', function () { round++; if (round === N) finish(); else { prompt(); inp.focus({ preventScroll: true }); } })); form.hidden = true; res.hidden = false;
    }
    function finish() {
      phase = 'end'; res.hidden = true; end.textContent = ''; var card = h('div', 'xkr-card'); card.append(h('b', 'xkr-c1', 'KRILLER · DEMO TAPE'), h('span', 'xkr-c2', 'FINAL DEPTH'), h('b', 'xkr-c3', depth + 'm'), h('span', 'xkr-c2', best ? 'Deepest answer: ' + best[1] + ' +' + best[0] : 'No answers this time'));
      end.append(card, h('p', 'xkr-fin', 'The app has five new prompts every day. Points here are for the demo.'), btn('xkr-again', 'Dive again', reset)); end.classList.add('on');
    }
    function reset() { depth = 0; round = 0; started = false; best = null; tape.textContent = ''; tape.style.gridTemplateColumns = 'repeat(' + N + ',1fr)'; for (var i = 0; i < N; i++) tape.append(h('i')); end.classList.remove('on'); sink(); prompt(); }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); if (phase !== 'ask') return; var w = norm(inp.value); if (!w) { inp.focus(); return; } started = true;
      var f = find(w); sug.textContent = '';
      if (f && f[0] !== '?') { score(f[0], f[1].charAt(0).toUpperCase() + f[1].slice(1)); return; }
      bump(form, 'bad'); clue.className = 'xkr-clue no'; if (f) { clue.textContent = 'Close. Did you mean:'; sug.append(btn('xkr-s', f[1].charAt(0).toUpperCase() + f[1].slice(1) + '?', function () { inp.value = f[1]; form.requestSubmit ? form.requestSubmit() : go.click(); })); } else clue.textContent = 'Not on this demo’s list. Try another.';
    });
    inp.addEventListener('input', function () { started = true; });
    every(1000, r, function () { if (!started || phase !== 'ask') return; left--; clock(); if (left <= 0) score(0, ''); });
    reset();
  };

  /* ── Sudoku Squads: you and a labelled bot race for the empty cells. ── */
  D['sudoku-squads'] = function (r) {
    var sol, cells, sel, mine, bot, hearts, started, over;
    var head = h('div', 'xss-head'), you = h('b', 'xss-you'), them = h('b', 'xss-bot'), hp = h('span', 'xss-hearts');
    head.append(you, hp, them);
    var grid = h('div', 'xss-grid'), pad = h('div', 'xss-pad'), msg = h('p', 'xss-msg');
    for (var d = 1; d <= 9; d++) (function (d) { pad.append(btn('xss-k', String(d), function () { play(d); })); })(d);
    r.append(head, grid, msg, pad);

    function solution() {
      var digits = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
      var rows = [].concat.apply([], shuffle([0, 1, 2]).map(function (b) { return shuffle([0, 1, 2]).map(function (x) { return b * 3 + x; }); }));
      var cols = [].concat.apply([], shuffle([0, 1, 2]).map(function (b) { return shuffle([0, 1, 2]).map(function (x) { return b * 3 + x; }); }));
      var s = [];
      for (var i = 0; i < 81; i++) { var rr = rows[(i / 9) | 0], cc = cols[i % 9]; s.push(digits[(rr * 3 + ((rr / 3) | 0) + cc) % 9]); }
      return s;
    }
    function paint() {
      you.textContent = 'YOU ★ ' + mine; them.textContent = 'BOT ■ ' + bot;
      hp.textContent = '♥♥♥'.slice(0, hearts) + '♡♡♡'.slice(0, 3 - hearts);
    }
    function reset() {
      bump(grid, 'wave');
      sol = solution(); mine = 0; bot = 0; hearts = 3; started = false; over = false; sel = -1; grid.textContent = '';
      var open = shuffle(Array.apply(null, Array(81)).map(function (_, i) { return i; })).slice(0, 16);
      cells = sol.map(function (v, i) {
        var c = btn('xss-c', '', function () { pick(i); }); c.style.setProperty('--d', ((i % 9 + ((i / 9) | 0)) * 22) + 'ms');
        if (open.indexOf(i) < 0) { c.textContent = v; c.classList.add('given'); c.disabled = true; }
        else c.setAttribute('aria-label', 'Empty cell');
        grid.append(c); return c;
      });
      msg.textContent = 'Fill more cells than the bot: pick an empty cell, then a number.'; msg.className = 'xss-msg'; paint();
    }
    function empties() { return cells.map(function (c, i) { return i; }).filter(function (i) { return !cells[i].textContent; }); }
    function pick(i) {
      if (over) return; started = true; sel = i;
      cells.forEach(function (c, j) { c.classList.toggle('sel', j === i); });
    }
    function claim(i, who) {
      var c = cells[i]; c.textContent = sol[i]; c.disabled = true; c.classList.remove('sel'); c.classList.add(who);
      if (who === 'me') { mine++; bump(you); } else { bot++; bump(them); }
      if (sel === i) sel = -1;
      paint(); if (!empties().length) done();
    }
    function play(d) {
      if (over || sel < 0 || cells[sel].textContent) return;
      if (sol[sel] === d) claim(sel, 'me');
      else {
        var c = cells[sel]; c.classList.remove('bad'); void c.offsetWidth; c.classList.add('bad');
        hearts--; paint(); msg.textContent = 'Not ' + d + '. Hearts left: ' + hearts + '.';
        if (!hearts) { over = true; msg.textContent = 'Out of hearts. The bot takes the rest.'; var e = empties(); e.forEach(function (i) { claim(i, 'bt'); }); }
      }
    }
    function done() {
      over = true; msg.className = 'xss-msg end';
      msg.textContent = mine > bot ? 'Your squad wins ' + mine + '–' + bot + '!' : mine < bot ? 'The bot wins ' + bot + '–' + mine + '.' : 'A draw, ' + mine + '–' + bot + '.';
      msg.append(' ', btn('xss-again', 'Play again', reset));
    }
    every(2600, r, function () {
      if (!started || over) return;
      var e = empties().filter(function (i) { return i !== sel; });
      if (!e.length) return;
      var j = e[(Math.random() * e.length) | 0]; cells[j].classList.add('aim');
      setTimeout(function () { cells[j].classList.remove('aim'); if (!cells[j].textContent && !over) claim(j, 'bt'); }, 700);
    });
    reset();
  };

  /* ── مشوار العمر: three moments from the office storyline. ── */
  var MW = [
    { p: 'أول يوم دوام. عرفوني على الكل، وكل واحد يسألني نفس السؤال: "قريب مين؟"', c: [
      ['قلت: ما أحد', 'سكتوا، وحطوا مكتبي عند الطابعة.'],
      ['قلت: قريب المدير', 'بعد ساعة جا المدير يسلم علي: "قريبي من وين؟"'],
      ['قلت: خالي أبو فهد', 'الكل وقف، وجابوا لي قهوة. للحين ما أدري مين خالي.']] },
    { p: 'اجتماع ساعتين، كله عن: متى نسوي الاجتماع الجاي.', c: [
      ['اقترحت موعد', 'شكلوا لجنة تدرس الموعد، وأنا رئيسها.'],
      ['قلت: تخلص برسالة', 'سووا اجتماع يناقشون اقتراحي.']] },
    { p: 'كتبت رسالة أتطنز فيها على شكل المدير، وضغطت إرسال. طلعت في قروب الشغل كله.', c: [
      ['حذفتها بسرعة', 'نقلوني الأرشيف، بدون شباك.', 'المدير رد قبل الحذف: "كمّل، وش فيه شكلي؟" والكل كتب: "تم."'],
      ['قلت: جوالي مخترق', 'طلبوا يشوفون الجوال. الرسالة اللي قبلها كانت أقوى.'],
      ['استقلت قبل ما يردون', 'رجعت ثاني يوم. ما أحد قرأها.']] },
  ];
  D.mishwar = function (r) {
    var i = 0, sign = h('b', 'xmw-sign', 'الدوام'), card = h('div', 'xmw-card'), step = h('span', 'xmw-step');
    r.append(sign, step, card);
    function show() {
      var m = MW[i]; card.textContent = ''; bump(card, 'enter'); step.textContent = ar(i + 1) + ' من ' + ar(MW.length);
      card.append(h('p', 'xmw-p', m.p));
      var cs = h('div', 'xmw-cs');
      m.c.forEach(function (c) { cs.append(btn('xmw-c', c[0], function () { out(c); })); });
      card.append(cs);
    }
    function out(c) {
      card.textContent = ''; bump(card, 'flip');
      card.append(h('p', 'xmw-p xmw-said', c[0]));
      if (c[2]) card.append(h('p', 'xmw-story', c[2]));
      card.append(h('p', 'xmw-punch', c[1]));
      var last = i === MW.length - 1;
      card.append(btn('xmw-next', last ? 'من البداية' : 'كمّل', function () { i = last ? 0 : i + 1; show(); }));
    }
    show();
  };

  /* ── Pocket Heist: a real little job, in heist.js. It loads when its stage opens. ── */
  D['pocket-heist'] = function (r) {
    var asked = false, timer = setInterval(function () {
      if (asked || !tileOf(r)._seenNow || !r.offsetWidth) return; asked = true; clearInterval(timer);
      var s = document.createElement('script'); s.src = 'heist.js'; s.onload = function () { r._game = window.lafyHeist(r, function () { return onStage(r) && r.offsetWidth > 0; }); }; document.head.append(s);
    }, 250);
  };

  /* ── كورتنا: three questions from صافرة. ── */
  var KO = [
    ['من كان هداف دوري روشن السعودي في موسم 2023–24؟', ['ألكسندر ميتروفيتش', 'كريم بنزيما', 'كريستيانو رونالدو', 'ساديو ماني'], 2, 'أنهى كريستيانو رونالدو موسم 2023–24 هدافاً لدوري روشن بـ35 هدفاً مع النصر، وهو رقم قياسي لموسم واحد في الدوري السعودي.'],
    ['من سجّل هدف الفوز للمنتخب السعودي على الأرجنتين (2–1) في كأس العالم 2022؟', ['صالح الشهري', 'سالم الدوسري', 'فراس البريكان', 'سلطان الغنام'], 1, 'سجّل سالم الدوسري هدف الفوز في الدقيقة 53 بتسديدة رائعة من حافة المنطقة، بعد أن أدرك صالح الشهري التعادل في الدقيقة 48.'],
    ['إلى أي نادٍ سعودي انتقل البرازيلي نيمار قادماً من باريس سان جيرمان في صيف 2023؟', ['النصر', 'الأهلي', 'الهلال', 'الاتحاد'], 2, 'أعلن الهلال التعاقد مع نيمار في أغسطس 2023 قادماً من باريس سان جيرمان بعقد لموسمين.'],
  ];
  D.kooratna = function (r) {
    var i, score;
    var head = h('div', 'xko-head'), name = h('b', 'xko-name', 'صافرة'), pos = h('span', 'xko-pos');
    head.append(name, pos);
    var body = h('div', 'xko-body');
    r.append(head, body);
    function show() {
      var q = KO[i]; body.textContent = ''; pos.textContent = 'سؤال ' + ar(i + 1) + ' من ' + ar(KO.length);
      body.append(h('p', 'xko-q', q[0]));
      var opts = h('div', 'xko-opts');
      q[1].forEach(function (o, j) {
        opts.append(btn('xko-o', o, function () {
          [].forEach.call(opts.children, function (b, k) { b.disabled = true; if (k === q[2]) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
          if (j === q[2]) score++;
          body.append(h('p', 'xko-why', q[3]));
          var last = i === KO.length - 1;
          body.append(btn('xko-next', last ? 'النتيجة' : 'التالي', function () { if (last) end(); else { i++; show(); } }));
        }));
      });
      body.append(opts);
    }
    function end() {
      body.textContent = ''; pos.textContent = '';
      body.append(h('b', 'xko-score', ar(score) + ' من ' + ar(KO.length)), h('p', 'xko-q', score >= 2 ? 'فزت! هذي من أسئلة صافرة في كورتنا.' : 'المرة الجاية. هذي من أسئلة صافرة في كورتنا.'));
      body.append(btn('xko-next', 'العب مرة ثانية', start));
    }
    function start() { i = 0; score = 0; show(); }
    start();
  };

  /* ── Outbid: three automakers, $20 each, against a labelled bot. ── */
  var OB = ['Ferrari', 'Porsche', 'Mercedes-Benz', 'BMW', 'Lamborghini', 'Toyota', 'Rolls-Royce', 'Tesla', 'Audi', 'McLaren', 'Bugatti', 'Aston Martin', 'Lexus', 'Bentley', 'Ford', 'Nissan', 'Chevrolet', 'Hyundai', 'Kia', 'BYD'];
  D.outbid = function (r) {
    var items, k, bud, price, leader, worth, won, busy;
    var topic = h('p', 'xob-topic', 'AUTOMAKERS · OWN THE WHOLE COMPANY');
    var bar = h('div', 'xob-bar'), me = h('b', 'xob-me'), op = h('b', 'xob-op');
    bar.append(me, op);
    var card = h('div', 'xob-card'), acts = h('div', 'xob-acts'), log = h('p', 'xob-log');
    var note = h('p', 'xob-note', 'Demo bot. In the app, two friends bid on one phone.');
    r.append(topic, bar, card, log, acts, note);
    function paint() { me.textContent = 'YOU $' + bud[0]; op.textContent = 'BOT $' + bud[1]; me.classList.toggle('lead', leader === 0); op.classList.toggle('lead', leader === 1); }
    function hidden() {
      card.textContent = ''; card.className = 'xob-card';
      card.append(h('span', 'xob-n', 'ITEM ' + (k + 1) + ' OF 3'), h('b', 'xob-q', '?'));
      log.textContent = k ? '' : 'Three mystery carmakers, $20 each. Reveal one, then outbid the bot or back out.'; acts.textContent = '';
      acts.append(btn('xob-b main', 'Reveal', reveal));
    }
    function reveal() {
      price = 0; leader = -1; worth = 2 + ((Math.random() * 8) | 0);
      card.textContent = ''; card.className = 'xob-card open flip';
      card.append(h('span', 'xob-n', 'ITEM ' + (k + 1) + ' OF 3'), h('b', 'xob-item', items[k]), h('span', 'xob-price', 'BID $0'));
      log.textContent = 'You open. Bid or back out.'; actions(); paint();
    }
    function actions() {
      acts.textContent = '';
      [1, 3].forEach(function (s) { var b = btn('xob-b', '+$' + s, function () { bid(0, s); }); b.disabled = busy || price + s > bud[0]; acts.append(b); });
      acts.append(btn('xob-b out', 'Back out', function () { if (!busy) pass(0); }));
    }
    function bid(p, s) {
      price += s; leader = p; card.querySelector('.xob-price').textContent = 'BID $' + price; bump(card.querySelector('.xob-price'));
      log.textContent = (p ? 'Bot' : 'You') + ' bid $' + price + '.'; paint();
      if (p === 0) { busy = true; actions(); setTimeout(botTurn, 750); }
      else { busy = false; actions(); }
    }
    function botTurn() {
      if (price < worth && price + 1 <= bud[1]) bid(1, Math.random() < .3 && price + 2 <= bud[1] ? 2 : 1);
      else pass(1);
    }
    function pass(p) {
      busy = false;
      var winner = leader >= 0 ? leader : (p === 0 ? 1 : 0), cost = Math.max(price, 1);
      if (cost > bud[winner]) cost = bud[winner];
      bud[winner] -= cost; won[winner].push(items[k]);
      card.className = 'xob-card open sold ' + (winner ? 'p2' : 'p1');
      card.append(h('b', 'xob-stamp', 'SOLD'));
      card.querySelector('.xob-price').textContent = 'SOLD $' + cost;
      log.textContent = (p ? 'Bot backs out. ' : leader < 0 ? 'You back out. ' : 'You back out. ') + 'Sold to ' + (winner ? 'Bot' : 'you') + ' for $' + cost + '.';
      leader = -1; paint(); acts.textContent = '';
      acts.append(btn('xob-b main', k < 2 ? 'Next item' : 'Results', function () { k++; if (k < 3) hidden(); else results(); }));
    }
    function results() {
      card.textContent = ''; card.className = 'xob-card open';
      card.append(h('span', 'xob-n', 'YOUR GARAGE'), h('b', 'xob-list', won[0].join(', ') || 'Nothing'), h('span', 'xob-n', 'BOT’S GARAGE'), h('b', 'xob-list p2', won[1].join(', ') || 'Nothing'));
      log.textContent = 'You kept $' + bud[0] + '.'; acts.textContent = ''; acts.append(btn('xob-b main', 'New round', start));
    }
    function start() { items = shuffle(OB.slice()).slice(0, 3); k = 0; bud = [20, 20]; won = [[], []]; busy = false; leader = -1; paint(); hidden(); }
    start();
  };

  /* ── Lummiku: clear a rack with runs and groups. ── */
  var LM_GLYPH = ['●', '■', '◆', '▬'];
  D.lummiku = function (r) {
    var rack, sel;
    var head = h('div', 'xlm-head'); head.append(h('b', null, 'Clear your rack'), h('span', null, 'Runs: 3+ in a row, one colour. Groups: one number, different colours.'));
    var table = h('div', 'xlm-table'), msg = h('p', 'xlm-msg'), rackEl = h('div', 'xlm-rack'), acts = h('div', 'xlm-acts');
    var playB = btn('xlm-b main', 'Play set', play), clr = btn('xlm-b', 'Clear', function () { sel = []; paint(); });
    acts.append(clr, playB);
    r.append(head, table, msg, rackEl, acts);
    function tileEl(t, cls) { var e = h('span', 'xlm-t f' + t.f + (cls ? ' ' + cls : '')); e.append(h('b', null, String(t.n)), h('i', null, LM_GLYPH[t.f])); return e; }
    function deal() {
      var f = shuffle([0, 1, 2, 3]), s1 = 1 + ((Math.random() * 9) | 0), s2 = 1 + ((Math.random() * 10) | 0), g = 1 + ((Math.random() * 13) | 0);
      var t = [0, 1, 2].map(function (k) { return { n: s1 + k, f: f[0] }; })
        .concat([0, 1, 2].map(function (k) { return { n: s2 + k, f: f[1] }; }))
        .concat(shuffle([0, 1, 2, 3]).slice(0, 3).map(function (ff) { return { n: g, f: ff }; }));
      rack = shuffle(t); sel = []; table.textContent = ''; bump(rackEl, 'deal'); msg.textContent = 'Tap 3 or more tiles that make a set, then Play set.'; msg.className = 'xlm-msg'; paint();
    }
    function paint() {
      rackEl.textContent = '';
      rack.forEach(function (t, i) {
        var b = tileEl(t, sel.indexOf(i) >= 0 ? 'on' : ''); b.setAttribute('role', 'button'); b.tabIndex = 0; b.style.setProperty('--d', (i * 70) + 'ms');
        tap(b, function () { var k = sel.indexOf(i); if (k >= 0) sel.splice(k, 1); else sel.push(i); paint(); });
        b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } });
        rackEl.append(b);
      });
      playB.disabled = sel.length < 3;
      setTimeout(function () { rackEl.classList.remove('deal'); }, 900);
    }
    function check(ts) {
      var nums = ts.map(function (t) { return t.n; }), fams = ts.map(function (t) { return t.f; });
      var sameN = nums.every(function (n) { return n === nums[0]; });
      var diffF = fams.filter(function (f, i) { return fams.indexOf(f) === i; }).length === fams.length;
      if (sameN) return diffF && ts.length <= 4 ? 'group' : 'A group needs a different colour for each tile.';
      if (!fams.every(function (f) { return f === fams[0]; })) return 'Mixed colours: that’s not a run.';
      var s = nums.slice().sort(function (a, b) { return a - b; });
      for (var i = 1; i < s.length; i++) if (s[i] !== s[i - 1] + 1) return 'A run needs numbers in a row.';
      return 'run';
    }
    function play() {
      var ts = sel.map(function (i) { return rack[i]; }), k = check(ts);
      if (k !== 'run' && k !== 'group') { msg.textContent = k; msg.className = 'xlm-msg bad'; return; }
      ts.sort(function (a, b) { return a.n - b.n || a.f - b.f; });
      var set = h('div', 'xlm-set'); ts.forEach(function (t) { set.append(tileEl(t)); }); table.append(set);
      rack = rack.filter(function (_, i) { return sel.indexOf(i) < 0; }); sel = [];
      msg.className = 'xlm-msg'; msg.textContent = 'Nice ' + k + '.';
      if (!rack.length) { bump(table, 'party'); msg.textContent = 'Rack cleared!'; msg.className = 'xlm-msg win'; msg.append(' ', btn('xlm-b', 'Deal again', deal)); }
      paint();
    }
    deal();
  };

  /* ── Footies: Career Path with two real careers from the app's player data. ── */
  var FT = [
    ['Erling Haaland', [['Bryne', '2016–17'], ['Molde', '2017–19'], ['Red Bull Salzburg', '2019–20'], ['Borussia Dortmund', '2020–22'], ['Manchester City', '2022–']]],
    ['Cristiano Ronaldo', [['Sporting CP', '2002–03'], ['Manchester United', '2003–09'], ['Real Madrid', '2009–18'], ['Juventus', '2018–21'], ['Manchester United', '2021–22'], ['Al-Nassr', '2023–']]],
  ];
  var FT_POOL = ['Erling Haaland', 'Cristiano Ronaldo', 'Kylian Mbappé', 'Lionel Messi', 'Neymar', 'Karim Benzema', 'Robert Lewandowski', 'Mohamed Salah', 'Harry Kane', 'Kevin De Bruyne', 'Luka Modrić', 'Vinícius Júnior', 'Jude Bellingham', 'Zlatan Ibrahimović', 'Sadio Mané', 'Riyad Mahrez', 'Son Heung-min', 'Antoine Griezmann', 'Virgil van Dijk', 'Bukayo Saka'];
  D.footies = function (r) {
    var p = 0, shown, guesses, done;
    var head = h('div', 'xft-head'); head.append(h('b', 'xft-t', 'CAREER PATH'), h('span', 'xft-g'));
    var list = h('ol', 'xft-list'), box = h('div', 'xft-box'), inp = h('input', 'xft-in'), sug = h('div', 'xft-sug'), msg = h('p', 'xft-msg');
    inp.placeholder = 'Guess the player'; inp.autocomplete = 'off'; inp.spellcheck = false; inp.setAttribute('aria-label', 'Guess the player');
    box.append(inp, sug);
    r.append(head, list, msg, box);
    function norm(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
    function paint() {
      var steps = FT[p][1]; list.textContent = '';
      steps.forEach(function (s, i) {
        var li = h('li', i < shown ? 'on' + (i === shown - 1 ? ' new' : '') : '');
        li.append(h('b', null, i < shown ? s[0] : '?'), h('span', null, i < shown ? s[1] : ''));
        list.append(li);
      });
      head.querySelector('.xft-g').textContent = (6 - guesses.length) + ' GUESSES LEFT';
    }
    function suggest() {
      sug.textContent = ''; var q = norm(inp.value.trim()); if (!q || done) return;
      FT_POOL.filter(function (n) { return norm(n).indexOf(q) >= 0 && guesses.indexOf(n) < 0; }).slice(0, 4).forEach(function (n) {
        sug.append(btn('xft-s', n, function () { guess(n); }));
      });
    }
    function guess(n) {
      inp.value = ''; sug.textContent = ''; guesses.push(n);
      var ans = FT[p][0];
      if (n === ans) { done = true; shown = FT[p][1].length; msg.className = 'xft-msg win'; msg.textContent = n.toUpperCase() + ' ✓'; }
      else if (guesses.length >= 6) { done = true; shown = FT[p][1].length; msg.className = 'xft-msg lose'; msg.textContent = 'It was ' + ans + '.'; }
      else { bump(box, 'bad'); shown = Math.min(shown + 1, FT[p][1].length); msg.className = 'xft-msg'; msg.textContent = '✗ ' + n + ' · next club revealed'; }
      paint();
      if (done) { box.hidden = true; msg.append(' ', btn('xft-next', 'Next player', function () { p = (p + 1) % FT.length; start(); })); }
    }
    inp.addEventListener('input', suggest);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var f = sug.querySelector('button'); if (f) f.click(); } });
    function start() { shown = 1; guesses = []; done = false; box.hidden = false; msg.className = 'xft-msg'; msg.textContent = 'Which player had this career? Type a name. Each wrong guess shows the next club.'; paint(); }
    start();
  };

  /* ── جذر: find the root of the word. ── */
  var JD = [
    ['مكتبة', ['ك', 'ت', 'ب'], 'الكتابة والكتب', ['كَتَبَ', 'كِتاب', 'كاتِب', 'مَكتَب', 'مَكتوب'], ['وخَيرُ جَليسٍ في الزَّمانِ كِتابُ', 'المتنبّي']],
    ['مدرسة', ['د', 'ر', 'س'], 'الدراسة والتعلّم', ['دَرَسَ', 'دَرْس', 'مُدَرِّس', 'مَدرَسة', 'دِراسة']],
    ['ملعب', ['ل', 'ع', 'ب'], 'اللعب والتسلية', ['لَعِبَ', 'لُعبة', 'لاعِب', 'مَلعَب', 'لَعِب']],
  ];
  D.jadhr = function (r) {
    var p = 0, pick, done;
    var top = h('div', 'xjd-top'); top.append(h('b', 'xjd-mark', 'جذر.'), h('span', 'xjd-lvl', 'سهل'));
    var ask = h('p', 'xjd-ask', 'ما جذر هذه الكلمة؟'), seed = h('b', 'xjd-seed');
    var slots = h('div', 'xjd-slots'), keys = h('div', 'xjd-keys'), tools = h('div', 'xjd-tools'), out = h('div', 'xjd-out');
    var hint = h('p', 'xjd-hint');
    tools.append(btn('xjd-b', 'تلميح', function () { hint.textContent = JD[p][2]; }), btn('xjd-b', 'مسح', function () { if (!done) { pick = []; paint(); } }));
    var bg = h('div', 'xjd-bg'); r.append(bg, top, ask, seed, slots, hint, keys, tools, out);
    function paint() {
      var q = JD[p]; slots.textContent = ''; keys.textContent = '';
      if (seed.textContent !== q[0]) {
        seed.textContent = q[0]; bump(seed, 'enter'); bump(keys, 'deal'); setTimeout(function () { keys.classList.remove('deal'); }, 900);
        bg.textContent = ''; q[0].split('').forEach(function (ch, k) { var g = h('i', null, ch); g.style.setProperty('--k', k); bg.append(g); });
      }
      for (var i = 0; i < 3; i++) slots.append(h('span', 'xjd-s' + (pick[i] != null ? ' on' : '') + (done ? ' ok' : ''), pick[i] != null ? q[0][pick[i]] : ''));
      q[0].split('').forEach(function (ch, i) {
        var b = btn('xjd-k' + (pick.indexOf(i) >= 0 ? ' used' : ''), ch, function () { add(i); }); b.style.setProperty('--d', (i * 80) + 'ms');
        b.disabled = done || pick.indexOf(i) >= 0; keys.append(b);
      });
    }
    function add(i) {
      if (pick.length >= 3) return; pick.push(i); paint();
      if (pick.length === 3) {
        var q = JD[p], got = pick.map(function (k) { return q[0][k]; });
        if (got.join('') === q[1].join('')) win();
        else { slots.classList.remove('bad'); void slots.offsetWidth; slots.classList.add('bad'); hint.textContent = 'ليس هذا الجذر، حاول مرة أخرى.'; setTimeout(function () { pick = []; paint(); }, 650); }
      }
    }
    function win() {
      done = true; paint(); hint.textContent = ''; keys.hidden = true; tools.hidden = true;
      var q = JD[p]; out.textContent = '';
      out.append(h('b', 'xjd-fam-t', 'عائلة الكلمة'));
      var fam = h('div', 'xjd-fam'); q[3].forEach(function (w) { fam.append(h('span', null, w)); }); out.append(fam);
      if (q[4]) { var s = h('p', 'xjd-shahid'); s.append(h('span', null, q[4][0]), h('i', null, q[4][1])); out.append(s); }
      out.append(btn('xjd-next', 'الكلمة التالية', function () { p = (p + 1) % JD.length; start(); }));
    }
    function start() { pick = []; done = false; keys.hidden = false; tools.hidden = false; out.textContent = ''; hint.textContent = 'اختر الحروف الثلاثة الأصلية بالترتيب.'; paint(); }
    start();
  };

  // Bots and clocks only run while their phone is on screen.
  if ('IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target._seenNow = e.isIntersecting; }); }, { threshold: 0.4 });
    var watch = function () { [].forEach.call(document.querySelectorAll('[data-dev]'), function (t) { seen.unobserve(t); seen.observe(t); }); };
    watch(); window.addEventListener('stage', watch);
  }
  [].forEach.call(document.querySelectorAll('[data-demo]'), function (r) {
    var f = D[r.getAttribute('data-demo')]; if (!f) return;
    try { f(r, tileOf(r)); } catch (e) { r.closest('.slide').remove(); }
  });
})();
