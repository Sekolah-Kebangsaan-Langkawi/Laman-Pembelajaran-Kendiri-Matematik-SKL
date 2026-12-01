/* app2.js - sifir, permainan, UPSA/UASA, analisis, guru, profil */
(function () {
  var A = window.A, S = A.S, $ = A.$, $$ = A.$$;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var LV = ['', 'Mudah', 'Sederhana', 'Susah'];
  var rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  S.sifirStat = S.sifirStat || {};
  function sifirRec(a, b, ok) { var k = a + 'x' + b, o = S.sifirStat[k] || (S.sifirStat[k] = { n: 0, ok: 0 }); o.n++; o.ok += ok ? 1 : 0; }

  // =============== SIFIR ===============
  var TRICK = {
    2: 'Darab 2 = <b>gandakan</b> nombor (2 × 7 = 7 + 7 = 14). Hasilnya sentiasa nombor <b>genap</b>.',
    3: '3 × n = n + n + n. Jumlah digit hasil darab 3 boleh dibahagi 3 (3 × 7 = 21, 2 + 1 = 3).',
    4: 'Darab 4 = <b>gandakan dua kali</b>. 4 × 6: 6 → 12 → 24.',
    5: 'Hasil darab 5 berakhir <b>0 atau 5</b>. 5 × n = separuh daripada 10 × n. (5 × 8: 10 × 8 = 80, separuh = 40).',
    6: '6 × n = 5 × n + n. (6 × 7 = 35 + 7 = 42). Hasilnya sentiasa genap.',
    7: 'Hafal yang susah: <b>7 × 7 = 49</b>, <b>7 × 8 = 56</b> (ingat 5-6-7-8: 56 = 7 × 8). 7 × n = 5 × n + 2 × n.',
    8: 'Darab 8 = <b>gandakan tiga kali</b>. 8 × 6: 6 → 12 → 24 → 48.',
    9: '<b>Helah jari:</b> lipat jari ke-n; jari di kiri = puluh, di kanan = sa. Atau 9 × n = 10 × n − n (9 × 6 = 60 − 6 = 54). Jumlah digit hasil = 9.',
    10: 'Tambah <b>satu sifar</b> di hujung nombor.',
    11: 'Untuk 1 hingga 9, <b>ulang digit</b> (11 × 4 = 44). Atau 11 × n = 10 × n + n.',
    12: '12 × n = 10 × n + 2 × n. (12 × 7 = 70 + 14 = 84).'
  };
  var QZ = null;
  A.views.sifir = function (tab, n) {
    tab = tab || 'jadual'; n = +n || 2;
    var h = '<h2 class="pt">✖️ Sifir</h2><div class="tabs">' + [['jadual', 'Jadual'], ['helah', 'Helah ingat'], ['kuiz', 'Kuiz kilat'], ['lemah', 'Sifir saya']].map(function (t) { return '<a class="tab' + (tab === t[0] ? ' on' : '') + '" href="#/sifir/' + t[0] + '">' + t[1] + '</a>'; }).join('') + '</div>';
    if (tab === 'jadual' || tab === 'helah') {
      h += '<div class="numpick">' + [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (i) { return '<a class="chip c' + (i % 6) + (i === n ? ' on' : '') + '" href="#/sifir/' + tab + '/' + i + '">' + i + '</a>'; }).join('') + '</div>';
      h += '<div class="card sf"><h3>Sifir ' + n + '</h3><div class="skip">Lompat ' + n + ': ' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (k) { return '<b>' + n * k + '</b>'; }).join(' → ') + '</div>';
      if (tab === 'jadual') {
        h += '<div class="sfgrid" id="sfg">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (k) { return '<div class="sfr c' + (k % 6) + '"><span>' + n + ' × ' + k + ' =</span><b class="sfa">' + n * k + '</b></div>'; }).join('') + '</div><button class="btn ghost" data-act="sfhide">🙈 Sorokkan jawapan (uji ingatan)</button> <button class="btn ghost" data-act="sfshow">👀 Tunjuk semua</button><p class="mut">Tekan jawapan yang tersorok untuk lihat.</p>';
      } else h += '<div class="box3"><h4>⭐ Helah sifir ' + n + '</h4><p class="vt">' + TRICK[n] + '</p></div><div class="box1"><h4>Cara hafal</h4><ol class="steps big"><li>Baca sifir dengan kuat sambil melompat jari.</li><li>Tutup jawapan, cuba sebut dari ingatan.</li><li>Semak dan ulang yang salah.</li><li>Buat kuiz kilat setiap hari, 5 minit sahaja.</li></ol></div>';
      h += '<a class="btn big" href="#/sifir/kuiz/' + n + '">⚡ Kuiz sifir ' + n + '</a></div>';
      return A.render(h);
    }
    if (tab === 'lemah') {
      var ks = Object.keys(S.sifirStat).map(function (k) { var o = S.sifirStat[k]; return { k: k.replace('x', ' × '), n: o.n, acc: Math.round(o.ok / o.n * 100) }; }).filter(function (o) { return o.n >= 2 && o.acc < 70; }).sort(function (a, b) { return a.acc - b.acc; }).slice(0, 24);
      h += '<div class="card"><h3>Sifir yang perlu dihafal semula</h3>' + (ks.length ? '<div class="chips">' + ks.map(function (o) { return '<span class="chip bad">' + o.k + ' <small>' + o.acc + '%</small></span>'; }).join('') + '</div>' : '<p class="mut">Belum ada data yang cukup. Buat kuiz kilat atau permainan sifir dahulu.</p>') + '</div>';
      return A.render(h);
    }
    // kuiz
    QZ = { tables: n >= 2 && n <= 12 && location.hash.split('/')[3] ? [n] : [2, 3, 4, 5, 6, 7, 8, 9, 10], i: 0, ok: 0, n: 12, bad: [] };
    h += '<div class="card"><h3>⚡ Kuiz kilat sifir</h3><div class="numpick"><a class="chip' + (QZ.tables.length > 1 ? ' on' : '') + '" href="#/sifir/kuiz">Semua 2–10</a>' + [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (i) { return '<a class="chip c' + (i % 6) + (QZ.tables.length === 1 && QZ.tables[0] === i ? ' on' : '') + '" href="#/sifir/kuiz/' + i + '">' + i + '</a>'; }).join('') + '</div><div id="qz"></div></div>';
    A.render(h); qzNext();
  };
  A.act.sfhide = function () { $$('.sfa').forEach(function (e) { e.classList.add('hid'); e.onclick = function () { e.classList.remove('hid'); }; }); };
  A.act.sfshow = function () { $$('.sfa').forEach(function (e) { e.classList.remove('hid'); }); };
  function qzNext() {
    var z = QZ, box = $('#qz'); if (!box) return;
    if (z.i >= z.n) { var pct = Math.round(z.ok / z.n * 100); A.sfx(pct >= 60 ? 'win' : 'no'); box.innerHTML = '<div class="result"><div class="stars">' + (pct >= 90 ? '⭐⭐⭐' : pct >= 70 ? '⭐⭐' : '⭐') + '</div><h2>' + z.ok + ' / ' + z.n + '</h2>' + (z.bad.length ? '<p>Ulang sifir ini: <b>' + z.bad.join(', ') + '</b></p>' : '<p>Sempurna! 🎉</p>') + '<button class="btn" data-act="qzagain">🔁 Main lagi</button></div>'; return; }
    var t = z.tables[rnd(0, z.tables.length - 1)], k = rnd(1, 12), div = Math.random() < .3;
    z.cur = { a: t, b: k, div: div, t0: Date.now(), ans: div ? k : t * k };
    box.innerHTML = '<div class="bar"><i style="width:' + z.i / z.n * 100 + '%"></i></div><div class="qmeta">Soalan ' + (z.i + 1) + ' / ' + z.n + '</div><div class="bigq">' + (div ? (t * k) + ' ÷ ' + t : t + ' × ' + k) + ' = ?</div><div class="ans"><input id="ans" inputmode="numeric" autocomplete="off"></div><div id="fb"></div><button class="btn big" data-act="qzchk">Semak</button>';
    $('#ans').focus();
  }
  A.act.qzagain = function () { QZ.i = 0; QZ.ok = 0; QZ.bad = []; qzNext(); };
  A.act.qzchk = function () {
    var z = QZ, c = z.cur, v = parseInt($('#ans').value, 10); if (isNaN(v) || c.done) return; c.done = true; var ok = v === c.ans;
    sifirRec(c.a, c.div ? c.b : c.b, ok); A.log({ y: S.tahun, s: 'sifir', L: 1, ok: ok ? 1 : 0, ms: Date.now() - c.t0, k: 'sifir', src: 'sifir', xp: ok ? 1 : 0 });
    if (ok) z.ok++; else z.bad.push(c.div ? (c.a * c.b) + '÷' + c.a : c.a + '×' + c.b); A.sfx(ok ? 'ok' : 'no');
    $('#fb').innerHTML = '<div class="fb ' + (ok ? 'good' : 'bad') + '">' + (ok ? '🎉 Betul!' : 'Jawapan betul: <b>' + c.ans + '</b>' + (c.div ? ' (kerana ' + c.a + ' × ' + c.b + ' = ' + c.a * c.b + ')' : '')) + '</div>';
    z.i++; setTimeout(qzNext, ok ? 600 : 1800);
  };

  // =============== PERMAINAN ===============
  var GT = null;
  A.gameStop = function () { if (GT) { clearInterval(GT); clearTimeout(GT); GT = null; } };
  function gameEnd(name, score, label, xp) {
    var g = S.games[name] || (S.games[name] = { best: 0, plays: 0, tot: 0 }); g.plays++; g.tot += score; var nb = score > g.best; if (nb) g.best = score; S.xp += xp || 0; A.save(); A.sfx('win');
    return '<div class="card result"><div class="stars">🏆</div><h2>' + score + ' ' + label + '</h2><p>' + (nb ? '🎉 Rekod baharu!' : 'Rekod terbaik: ' + g.best) + ' · +' + (xp || 0) + ' mata</p><div class="cta"><button class="btn" data-act="gplay" data-g="' + name + '">🔁 Main lagi</button><a class="btn ghost" href="#/main">Senarai permainan</a></div></div>';
  }
  var GAMES = [['kilat', '⚡', 'Kilat Sifir', 'Jawab sebanyak mungkin dalam 60 saat!'], ['belon', '🎈', 'Letupkan Belon', 'Letupkan belon yang betul. Jaga 3 nyawa!'], ['kad', '🃏', 'Padan Kad Memori', 'Padankan soalan dengan jawapan.'], ['kedai', '🛒', 'Kedai Pak Mat', 'Kira baki duit pelanggan.'], ['jam', '🕵️', 'Jam Detektif', 'Baca jam dan pilih waktu yang betul.']];
  A.views.main = function (g) {
    if (g) return A.act.gplay({ getAttribute: function () { return g; } });
    A.render('<h2 class="pt">🎮 Permainan</h2><p class="mut">Main sambil belajar. Mata permainan menambah pangkat anda!</p><div class="tiles">' + GAMES.map(function (x, i) { var b = S.games[x[0]]; return '<button class="tile c' + (i + 1) + '" data-act="gplay" data-g="' + x[0] + '"><span class="ti">' + x[1] + '</span><b>' + x[2] + '</b><small>' + x[3] + (b ? '<br>Terbaik: ' + b.best : '') + '</small></button>'; }).join('') + '</div>');
  };
  A.act.gplay = function (t) { A.gameStop(); var g = t.getAttribute('data-g'); ({ kilat: gKilat, belon: gBelon, kad: gKad, kedai: gKedai, jam: gJam })[g](); };
  function gHead(title, extra) { return '<a class="back" href="#/main">← Permainan</a><h2 class="pt">' + title + '</h2>' + (extra || ''); }
  function opts4(ans, near) { var s = [ans]; var tries = 0; while (s.length < 4 && tries++ < 60) { var w = ans + rnd(-near, near); if (w >= 0 && s.indexOf(w) < 0) s.push(w); } while (s.length < 4) s.push(ans + s.length + 10); return shuf(s); }

  function gKilat() {
    var tabs = S.tahun <= 2 ? [2, 3, 4, 5, 10] : S.tahun <= 3 ? [2, 3, 4, 5, 6, 7, 8, 9, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], sc = 0, combo = 0, left = 60, cur;
    A.render(gHead('⚡ Kilat Sifir') + '<div class="card gm"><div class="gtop"><span>⏱ <b id="gt">60</b>s</span><span>⭐ <b id="gs">0</b></span><span>🔥 <b id="gc">0</b></span></div><div class="bigq" id="gq"></div><div class="opts" id="go"></div></div>');
    function nx() { var a = tabs[rnd(0, tabs.length - 1)], b = rnd(1, 12); cur = { a: a, b: b, ans: a * b }; $('#gq').textContent = a + ' × ' + b + ' = ?'; $('#go').innerHTML = opts4(cur.ans, Math.max(6, a)).map(function (o) { return '<button class="opt" data-act="gk" data-v="' + o + '">' + o + '</button>'; }).join(''); }
    A.act.gk = function (b) { var ok = +b.getAttribute('data-v') === cur.ans; sifirRec(cur.a, cur.b, ok); A.log({ y: S.tahun, s: 'game:kilat', L: 1, ok: ok ? 1 : 0, k: 'sifir', src: 'game', xp: 0 }); if (ok) { combo++; sc += 1 + (combo >= 5 ? 1 : 0); A.sfx('ok'); } else { combo = 0; A.sfx('no'); left = Math.max(0, left - 2); } $('#gs').textContent = sc; $('#gc').textContent = combo; nx(); };
    nx(); GT = setInterval(function () { left--; $('#gt').textContent = Math.max(0, left); if (left <= 0) { A.gameStop(); $('#app').innerHTML = gHead('⚡ Kilat Sifir') + gameEnd('kilat', sc, 'mata', Math.ceil(sc / 3)); } }, 1000);
  }

  function gBelon() {
    var lives = 3, round = 0, sc = 0, N = 10, cur, y = S.tahun;
    function mk() { var t = Math.random(); if (y >= 3 && t < .5) { var a = rnd(2, y >= 4 ? 12 : 9), b = rnd(2, y >= 4 ? 12 : 9); return { q: a + ' × ' + b, ans: a * b, near: 8 }; } var mx = y <= 1 ? 20 : y === 2 ? 100 : 500, a2 = rnd(5, mx), b2 = rnd(1, Math.min(a2, mx)); return Math.random() < .5 ? { q: a2 + ' + ' + b2, ans: a2 + b2, near: Math.max(4, Math.round(mx / 10)) } : { q: a2 + ' − ' + b2, ans: a2 - b2, near: Math.max(4, Math.round(mx / 10)) }; }
    function draw() {
      if (lives <= 0 || round >= N) { A.gameStop(); $('#app').innerHTML = gHead('🎈 Letupkan Belon') + gameEnd('belon', sc, 'mata', sc); return; }
      cur = mk(); var cols = ['#ff6b6b', '#4dabf7', '#51cf66', '#fcc419', '#b197fc', '#ff922b'];
      $('#app').innerHTML = gHead('🎈 Letupkan Belon') + '<div class="card gm"><div class="gtop"><span>❤️ ' + '❤️'.repeat(lives - 1) + '</span><span>Pusingan ' + (round + 1) + '/' + N + '</span><span>⭐ ' + sc + '</span></div><div class="bigq">' + cur.q + ' = ?</div><div class="balloons">' + opts4(cur.ans, cur.near).map(function (o, i) { return '<button class="balloon" style="background:' + cols[i] + ';animation-delay:' + i * .3 + 's" data-act="gb" data-v="' + o + '"><span>' + o + '</span></button>'; }).join('') + '</div></div>';
    }
    A.act.gb = function (b) { var ok = +b.getAttribute('data-v') === cur.ans; A.log({ y: y, s: 'game:belon', L: 1, ok: ok ? 1 : 0, k: 'operasi', src: 'game', xp: 0 }); if (ok) { sc++; A.sfx('pop'); b.classList.add('pop'); } else { lives--; A.sfx('no'); b.classList.add('shake'); } round++; setTimeout(draw, 450); };
    draw();
  }

  function gKad() {
    var y = S.tahun, pairs = [], seen = {};
    while (pairs.length < 8) { var a, b, q, an; if (y <= 1) { a = rnd(1, 9); b = rnd(1, 9); q = a + ' + ' + b; an = a + b; } else if (y === 2) { a = rnd(2, 5); b = rnd(1, 10); q = a + ' × ' + b; an = a * b; } else { a = rnd(2, y >= 4 ? 12 : 9); b = rnd(2, y >= 4 ? 12 : 9); q = a + ' × ' + b; an = a * b; } if (seen[an]) continue; seen[an] = 1; pairs.push([q, an]); }
    var cards = []; pairs.forEach(function (p, i) { cards.push({ id: i, t: p[0] }); cards.push({ id: i, t: String(p[1]) }); }); cards = shuf(cards);
    var open = [], moves = 0, found = 0, lock = false, t0 = Date.now();
    A.render(gHead('🃏 Padan Kad Memori') + '<div class="card gm"><div class="gtop"><span>Langkah: <b id="mv">0</b></span><span>Padan: <b id="fd">0</b>/8</span></div><div class="kads" id="kads">' + cards.map(function (c, i) { return '<button class="kad" data-act="gc" data-i="' + i + '"><span class="f">?</span><span class="b">' + c.t + '</span></button>'; }).join('') + '</div></div>');
    A.act.gc = function (b) {
      var i = +b.getAttribute('data-i'); if (lock || b.classList.contains('up') || b.classList.contains('ok')) return; b.classList.add('up'); open.push(i); A.sfx('pop');
      if (open.length === 2) { moves++; $('#mv').textContent = moves; lock = true; var c1 = cards[open[0]], c2 = cards[open[1]], bs = $$('.kad');
        if (c1.id === c2.id) { setTimeout(function () { open.forEach(function (j) { bs[j].classList.add('ok'); }); found++; $('#fd').textContent = found; open = []; lock = false; A.sfx('ok'); if (found === 8) { var sc = Math.max(1, 30 - moves); $('#app').innerHTML = gHead('🃏 Padan Kad Memori') + gameEnd('kad', sc, 'mata (' + moves + ' langkah)', Math.ceil(sc / 3)); } }, 450); }
        else setTimeout(function () { open.forEach(function (j) { bs[j].classList.remove('up'); }); open = []; lock = false; }, 900); }
    };
  }

  function gKedai() {
    var y = S.tahun, N = 8, i = 0, sc = 0, cur, ITEMS = [['🍬', 'gula-gula'], ['🍪', 'biskut'], ['🥛', 'susu'], ['🍌', 'pisang'], ['🍞', 'roti'], ['✏️', 'pensil'], ['📒', 'buku'], ['🧃', 'jus']];
    function nx() {
      if (i >= N) { $('#app').innerHTML = gHead('🛒 Kedai Pak Mat') + gameEnd('kedai', sc, 'daripada ' + N + ' betul', sc * 2); return; }
      var mxP = y <= 2 ? 900 : y <= 4 ? 4000 : 9000, step = y <= 2 ? 50 : 5, price = rnd(2, mxP / step) * step, pays = y <= 2 ? [1000] : [1000, 2000, 5000, 10000], pay = 0; pays.forEach(function (p) { if (!pay && p > price) pay = p; }); if (!pay) pay = 10000;
      var it = ITEMS[rnd(0, 7)], cnt = y >= 3 ? rnd(1, 3) : 1, tot = price * cnt; if (tot >= pay) { cnt = 1; tot = price; }
      cur = { tot: tot, pay: pay, ans: (pay - tot) / 100, it: it, cnt: cnt, price: price };
      $('#app').innerHTML = gHead('🛒 Kedai Pak Mat') + '<div class="card gm"><div class="gtop"><span>Pelanggan ' + (i + 1) + '/' + N + '</span><span>⭐ ' + sc + '</span></div><div class="shop"><div class="cust">🧒</div><div class="bubble">' + (cnt > 1 ? cnt + ' × ' : '') + it[0] + ' ' + it[1] + ' <b>' + U.RM(price) + '</b>' + (cnt > 1 ? ' setiap satu. Jumlah: <b>' + U.RM(tot) + '</b>' : '') + '.<br>Saya bayar <b>' + U.RM(pay) + '</b>.</div></div><p>Berapakah baki yang perlu dipulangkan? (RM)</p><div class="ans"><span class="unit">RM</span><input id="ans" inputmode="decimal" autocomplete="off"></div><div id="fb"></div><button class="btn big" id="kb" data-act="gkd">Semak</button></div>'; $('#ans').focus();
    }
    A.act.gkd = function () { var b = $('#kb'); if (b.getAttribute('data-done')) { i++; return nx(); } var p = U.parse($('#ans').value); if (!p || p.k === 'c') return; var ok = Math.abs(p.v - cur.ans) < 0.001; A.log({ y: y, s: 'game:kedai', L: 1, ok: ok ? 1 : 0, k: 'wang', src: 'game', xp: 0 }); if (ok) sc++; A.sfx(ok ? 'ok' : 'no'); $('#fb').innerHTML = '<div class="fb ' + (ok ? 'good' : 'bad') + '">' + (ok ? '🎉 Betul!' : 'Belum tepat.') + '</div><div class="jk"><ol class="steps"><li>Jumlah harga = ' + U.RM(cur.tot) + '.</li><li>Baki = ' + U.RM(cur.pay) + ' − ' + U.RM(cur.tot) + ' = <b>' + U.RM(cur.pay - cur.tot) + '</b>.</li></ol></div>'; b.textContent = 'Pelanggan seterusnya ➜'; b.setAttribute('data-done', 1); $('#ans').disabled = true; };
    nx();
  }

  function gJam() {
    var y = S.tahun, N = 10, i = 0, sc = 0, cur, step = y <= 1 ? [0, 30] : y <= 2 ? [0, 15, 30, 45] : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
    var fm = function (h, m) { return h + ':' + (m < 10 ? '0' : '') + m; };
    function nx() {
      if (i >= N) { $('#app').innerHTML = gHead('🕵️ Jam Detektif') + gameEnd('jam', sc, 'daripada ' + N + ' betul', sc * 2); return; }
      var h = rnd(1, 12), m = step[rnd(0, step.length - 1)], os = [fm(h, m)];
      while (os.length < 4) { var h2 = Math.random() < .5 ? h : rnd(1, 12), m2 = Math.random() < .5 ? m : step[rnd(0, step.length - 1)], s = fm(h2, m2); if (os.indexOf(s) < 0) os.push(s); }
      cur = { ans: fm(h, m), os: shuf(os) };
      $('#app').innerHTML = gHead('🕵️ Jam Detektif') + '<div class="card gm"><div class="gtop"><span>Kes ' + (i + 1) + '/' + N + '</span><span>⭐ ' + sc + '</span></div><div class="figs">' + U.clockSVG(h, m) + '</div><p class="bigq sm">Pukul berapa?</p><div class="opts">' + cur.os.map(function (o) { return '<button class="opt" data-act="gj" data-v="' + o + '">' + o + '</button>'; }).join('') + '</div></div>';
    }
    A.act.gj = function (b) { var ok = b.getAttribute('data-v') === cur.ans; A.log({ y: y, s: 'game:jam', L: 1, ok: ok ? 1 : 0, k: 'masa', src: 'game', xp: 0 }); if (ok) sc++; A.sfx(ok ? 'ok' : 'no'); b.classList.add(ok ? 'right' : 'wrong'); $$('.opt').forEach(function (o) { if (o.getAttribute('data-v') === cur.ans) o.classList.add('right'); o.disabled = true; }); i++; setTimeout(nx, ok ? 500 : 1300); };
    nx();
  }

  // =============== UPSA / UASA ===============
  function exKey(y, j, s) { return 'ex|' + y + '|' + j + '|' + s; }
  var EX = null, EXT = null;
  A.examStop = function () { clearInterval(EXT); EXT = null; if (EX && EX.s && S.sess[EX.key]) A.save(); };
  function jsuTable(P) {
    var J = EXAM.jsu(P), h = '<div class="tblwrap"><table class="jsu"><tr><th>Unit / Topik</th><th>No. soalan</th><th>Rendah</th><th>Sederhana</th><th>Tinggi</th><th>Markah</th></tr>';
    J.rows.forEach(function (r) { h += '<tr><td>' + r.unit + '</td><td>' + r.nos.join(', ') + '</td><td>' + (r.R || '') + '</td><td>' + (r.S || '') + '</td><td>' + (r.T || '') + '</td><td><b>' + r.m + '</b></td></tr>'; });
    h += '<tr class="tot"><td>Jumlah</td><td></td><td>' + J.tot.R + ' (' + Math.round(J.tot.R / J.tot.m * 100) + '%)</td><td>' + J.tot.S + ' (' + Math.round(J.tot.S / J.tot.m * 100) + '%)</td><td>' + J.tot.T + ' (' + Math.round(J.tot.T / J.tot.m * 100) + '%)</td><td>' + J.tot.m + '</td></tr></table></div>';
    return h;
  }
  A.views.upsa = function (a, b, c, d) {
    var y = S.tahun;
    if (a === 'set') return examIntro(y, b, +c);
    if (a === 'main') return examRun(b);
    if (a === 'hasil') return examResult(b);
    if (a === 'cetak') return examPrint(+b, c, +d, location.hash.indexOf('kunci') > 0);
    var jenis = a === 'UASA' ? 'UASA' : 'UPSA', info = EXAM.info(y);
    var h = '<h2 class="pt">📝 UPSA &amp; UASA — Tahun ' + y + '</h2><div class="tabs"><a class="tab' + (jenis === 'UPSA' ? ' on' : '') + '" href="#/upsa/UPSA">UPSA (pertengahan tahun)</a><a class="tab' + (jenis === 'UASA' ? ' on' : '') + '" href="#/upsa/UASA">UASA (akhir tahun)</a></div>' +
      '<div class="card"><h3>Format</h3><p>' + info.fmt + '</p><p><b>Masa:</b> ' + info.minutes + ' minit &nbsp; <b>Jumlah:</b> ' + info.total + ' markah</p><p class="mut"><b>Cakupan ' + jenis + ':</b> ' + EXAM.coverage(y, jenis).join(' · ') + '</p></div><div class="setgrid">';
    for (var s = 1; s <= 10; s++) { var k = exKey(y, jenis, s), r = S.ex[k], ip = S.sess[k]; h += '<a class="setb' + (r ? ' done' : '') + '" href="#/upsa/set/' + jenis + '/' + s + '"><b>Set ' + s + '</b>' + (ip ? '<small>⏯ sedang dijawab</small>' : r ? '<small>' + r.score + '/' + r.total + '</small>' : '<small>belum cuba</small>') + '</a>'; }
    h += '</div><p class="mut">Soalan setiap set sentiasa sama, jadi anda boleh mengulang dan melihat kemajuan. Format dan JSU di sini ialah <b>model cadangan</b>; sila selaraskan dengan JSU rasmi panitia / sekolah.</p>';
    A.render(h);
  };
  function examIntro(y, jenis, set) {
    var P = EXAM.build(y, jenis, set), k = exKey(y, jenis, set), r = S.ex[k], ip = S.sess[k];
    A.render('<a class="back" href="#/upsa/' + jenis + '">← Senarai set</a><div class="card"><h2>' + jenis + ' Matematik Tahun ' + y + ' · Set ' + set + '</h2><p>' + P.fmt + '</p><p><b>Masa:</b> ' + P.minutes + ' minit · <b>Markah:</b> ' + P.total + '</p>' +
      '<ul class="rules"><li>Tiada petunjuk. Jawab seperti peperiksaan sebenar.</li><li>Tulis langkah kerja di <b>ruang kertas kerja</b> (markah kaedah).</li><li>Anda boleh <b>jeda</b> dan sambung kemudian.</li><li>Selepas hantar, jalan kira penuh akan ditunjukkan untuk setiap soalan.</li></ul>' +
      (r ? '<p class="fb good">Keputusan terakhir: <b>' + r.score + '/' + r.total + '</b></p>' : '') +
      '<div class="cta">' + (ip ? '<button class="btn big" data-act="resume" data-k="' + k + '">⏯ Sambung</button>' : '') + '<button class="btn ' + (ip ? 'ghost' : 'big') + '" data-act="exstart" data-y="' + y + '" data-j="' + jenis + '" data-s="' + set + '">' + (ip ? 'Mula baru' : '▶️ Mula menjawab') + '</button><a class="btn ghost" href="#/upsa/cetak/' + y + '/' + jenis + '/' + set + '">🖨 Cetak kertas</a>' + (r ? '<a class="btn ghost" href="#/upsa/hasil/' + k + '">Lihat keputusan</a>' : '') + '</div></div><h3>JSU model (dikira daripada kertas ini)</h3>' + jsuTable(P) + '<p class="mut">Rendah:Sederhana:Tinggi dalam model ini hampir 5:3:2. Untuk pentaksiran rasmi, gunakan JSU yang ditetapkan sekolah.</p>');
  }
  A.act.exstart = function (t) {
    var y = +t.getAttribute('data-y'), j = t.getAttribute('data-j'), s = +t.getAttribute('data-s'), k = exKey(y, j, s), P = EXAM.build(y, j, s);
    var go = function () { S.sess[k] = { type: 'ex', y: y, jenis: j, set: s, idx: 0, ans: {}, ws: {}, left: P.minutes * 60, page: 0 }; A.save(); A.go('#/upsa/main/' + k); };
    if (S.sess[k]) A.confirm('Buang sesi lama dan mula baru?', go); else go();
  };
  function pagesOf(P) {
    var pg = [], A_ = P.items.map(function (it, i) { return i; }).filter(function (i) { return P.items[i].part === 'A'; }), B_ = P.items.map(function (it, i) { return i; }).filter(function (i) { return P.items[i].part === 'B'; });
    if (P.y >= 4) { A_.forEach(function (i) { pg.push([i]); }); var grp = {}; B_.forEach(function (i) { var n = P.items[i].no; (grp[n] = grp[n] || []).push(i); }); Object.keys(grp).forEach(function (n) { pg.push(grp[n]); }); }
    else { for (var i = 0; i < A_.length; i += 5) pg.push(A_.slice(i, i + 5)); for (var j = 0; j < B_.length; j += 2) pg.push(B_.slice(j, j + 2)); }
    return pg;
  }
  function exInput(q, idx, val) {
    if (q.a.t === 'mc') return '<div class="mcs">' + q.mc.map(function (o, i) { return '<button class="mc' + (String(val) === String(i) ? ' sel' : '') + '" data-act="exmc" data-x="' + idx + '" data-o="' + i + '"><b>' + 'ABCD'[i] + '</b><span>' + o + '</span></button>'; }).join('') + '</div>';
    var ph = { n: 'Jawapan', f: 'cth. 3/4 atau 2 1/2', time: 'cth. 3:45', xy: 'cth. 3,4', ratio: 'cth. 2:3', qr: 'cth. 12 baki 3', pair: 'cth. 3 250' }[q.a.t] || 'Jawapan';
    return '<div class="ans"><input class="exi" data-x="' + idx + '" inputmode="' + (q.a.t === 'n' ? 'decimal' : 'text') + '" placeholder="' + ph + '" autocomplete="off" value="' + esc(val || '') + '">' + (q.unit ? '<span class="unit">' + q.unit + '</span>' : '') + '</div>' +
      '<details class="ws"' + ((EX.s.ws[idx]) ? ' open' : '') + '><summary>✍️ Ruang kertas kerja</summary><textarea class="exw" data-x="' + idx + '" rows="4" placeholder="Tulis langkah kerja di sini...">' + esc(EX.s.ws[idx] || '') + '</textarea></details>';
  }
  document.addEventListener('input', function (e) { var t = e.target; if (!EX) return; if (t.classList.contains('exi')) { EX.s.ans[t.getAttribute('data-x')] = t.value; EX.dirty = 1; } else if (t.classList.contains('exw')) { EX.s.ws[t.getAttribute('data-x')] = t.value; EX.dirty = 1; } });
  A.act.exmc = function (t) { var x = t.getAttribute('data-x'); EX.s.ans[x] = t.getAttribute('data-o'); $$('[data-x="' + x + '"].mc').forEach(function (b) { b.classList.toggle('sel', b === t); }); A.save(); };
  function fmtT(sec) { sec = Math.max(0, sec); var m = Math.floor(sec / 60), s = sec % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
  function examRun(key) {
    var s = S.sess[key]; if (!s) return A.go('#/upsa');
    var P = EXAM.build(s.y, s.jenis, s.set); EX = { s: s, P: P, key: key }; var pg = pagesOf(P); s.page = Math.min(s.page || 0, pg.length - 1);
    var items = pg[s.page], first = P.items[items[0]], h = '<div class="exbar"><button class="btn sm ghost" data-act="expause">⏸ Jeda</button><b id="extm">⏱ ' + fmtT(s.left) + '</b><button class="btn sm ok" data-act="exsubmit">Hantar ✔</button></div>';
    h += '<div class="expages">' + pg.map(function (p, i) { var done = p.every(function (ix) { return s.ans[ix] != null && s.ans[ix] !== ''; }); return '<button class="pgb' + (i === s.page ? ' on' : '') + (done ? ' dn' : '') + '" data-act="expage" data-p="' + i + '">' + (P.items[p[0]].part + (P.y >= 4 && P.items[p[0]].part === 'B' ? P.items[p[0]].no : P.items[p[0]].no)) + '</button>'; }).join('') + '</div>';
    h += '<div class="card exq"><div class="sechd">' + (first.part === 'A' ? 'Bahagian A' : 'Bahagian B') + '</div>';
    if (P.y >= 4 && first.part === 'B') h += '<h3>Soalan ' + first.no + ' <small>[12 markah]</small></h3><p class="mut">Tema: ' + first.unit + '</p>';
    items.forEach(function (ix) { var it = P.items[ix], q = A.mkExQ(it); h += '<div class="exitem"><div class="exno">' + (it.lbl ? it.lbl : it.no + '.') + ' <span class="mk">[' + it.marks + ' markah]</span></div><div class="qtext">' + q.q + '</div>' + exInput(q, ix, s.ans[ix]) + '</div>'; });
    h += '<div class="qbtns">' + (s.page > 0 ? '<button class="btn ghost" data-act="expage" data-p="' + (s.page - 1) + '">⬅ Sebelum</button>' : '<span></span>') + (s.page < pg.length - 1 ? '<button class="btn" data-act="expage" data-p="' + (s.page + 1) + '">Seterusnya ➜</button>' : '<button class="btn ok" data-act="exsubmit">Hantar ✔</button>') + '</div></div>';
    A.render(h); examTick(true);
    A.examStop(); EXT = setInterval(function () { s.left--; if (s.left % 10 === 0) A.save(); var e = $('#extm'); if (e) e.textContent = '⏱ ' + fmtT(s.left) + (s.left < 300 ? ' ⚠️' : ''); if (s.left <= 0) { A.examStop(); A.act.exsubmit(null, true); } }, 1000);
  }
  function examTick() { }
  A.mkExQ = function (it) { return it.q; };
  A.act.expage = function (t) { EX.s.page = +t.getAttribute('data-p'); A.save(); examRun(EX.key); };
  A.act.expause = function () { A.examStop(); A.save(); A.go('#/'); };
  A.act.exsubmit = function (t, force) {
    var s = EX.s, P = EX.P, un = P.items.filter(function (it, i) { return s.ans[i] == null || s.ans[i] === ''; }).length;
    if (force !== true) return A.confirm(un ? 'Masih ada ' + un + ' soalan belum dijawab. Hantar sekarang?' : 'Hantar jawapan sekarang?', function () { A.act.exsubmit(null, true); });
    A.examStop(); var key = EX.key, per = [];
    P.items.forEach(function (it, i) { var v = s.ans[i], r = (v == null || v === '') ? { ok: false } : U.check(it.q, v); per.push({ ok: r.ok ? 1 : 0, v: v == null ? '' : String(v), m: 0 }); A.log({ y: s.y, s: it.subId, L: it.lvl, ok: r.ok ? 1 : 0, ms: 0, h: 0, k: it.q.skill, e: r.ok ? '' : (v == null || v === '' ? 'tidak dijawab' : A.errCode(Object.assign({}, r, A.grade(it.q, v)))), src: 'ex', i: i, v: v == null ? '' : String(v).slice(0, 60), xk: key, xp: r.ok ? it.marks : 0 }); });
    S.ex[key] = { y: s.y, jenis: s.jenis, set: s.set, per: per, ws: s.ws, date: Date.now(), total: P.total, score: 0, used: P.minutes * 60 - s.left };
    S.ex[key].score = per.reduce(function (a, p, i) { return a + (p.ok ? P.items[i].marks : 0); }, 0);
    delete S.sess[key]; A.save(); A.sfx('win'); A.go('#/upsa/hasil/' + key);
  };
  function examScore(P, R) { return R.per.reduce(function (a, p, i) { return a + (p.ok ? P.items[i].marks : Math.min(p.m || 0, P.items[i].marks - 1)); }, 0); }
  function examResult(key) {
    var R = S.ex[key]; if (!R) return A.go('#/upsa'); var P = EXAM.build(R.y, R.jenis, R.set);
    R.score = examScore(P, R); A.save();
    var byU = {}, byC = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
    P.items.forEach(function (it, i) { var got = R.per[i].ok ? it.marks : Math.min(R.per[i].m || 0, it.marks - 1), o = byU[it.unit] || (byU[it.unit] = [0, 0, it.subId]); o[0] += got; o[1] += it.marks; byC[it.lvl][0] += got; byC[it.lvl][1] += it.marks; });
    var pct = Math.round(R.score / R.total * 100), msg = pct >= 80 ? 'Cemerlang! Teruskan usaha.' : pct >= 60 ? 'Baik. Beberapa topik masih perlu diperkukuh.' : pct >= 40 ? 'Anda sedang membaik. Fokus pada topik berwarna merah di bawah.' : 'Jangan risau. Mulakan dengan topik paling lemah dan belajar dari penerangan serta video.';
    var h = '<div class="card result"><div class="stars">' + (pct >= 80 ? '🏆' : pct >= 60 ? '⭐⭐' : '⭐') + '</div><h2 id="sc">' + R.score + ' / ' + R.total + ' (' + pct + '%)</h2><p>' + R.jenis + ' Tahun ' + R.y + ' · Set ' + R.set + ' · ' + msg + '</p><div class="cta"><a class="btn" href="#/upsa/' + R.jenis + '">Set lain</a><a class="btn ghost" href="#/upsa/cetak/' + R.y + '/' + R.jenis + '/' + R.set + '/kunci">🖨 Cetak skema</a><a class="btn ghost" href="#/analisis">📊 Analisis</a></div></div>';
    h += '<div class="card"><h3>Prestasi mengikut topik</h3>' + Object.keys(byU).map(function (u) { var o = byU[u], p = Math.round(o[0] / o[1] * 100); return '<div class="prow"><span>' + u + '</span><div class="bar ' + (p < 50 ? 'r' : p < 70 ? 'a' : 'g') + '"><i style="width:' + p + '%"></i></div><b>' + o[0] + '/' + o[1] + '</b></div>'; }).join('') + '<h3>Mengikut aras kognitif</h3>' + [1, 2, 3].map(function (l) { var o = byC[l], p = o[1] ? Math.round(o[0] / o[1] * 100) : 0; return '<div class="prow"><span>' + ['', 'Rendah', 'Sederhana', 'Tinggi'][l] + '</span><div class="bar ' + (p < 50 ? 'r' : p < 70 ? 'a' : 'g') + '"><i style="width:' + p + '%"></i></div><b>' + o[0] + '/' + o[1] + '</b></div>'; }).join('') + '</div>';
    h += '<h3>Semakan setiap soalan</h3><p class="mut">Jika jawapan akhir salah tetapi langkah kerja anda betul, pilih <b>markah kaedah</b> (minta guru atau ibu bapa semak ruang kerja anda).</p>';
    P.items.forEach(function (it, i) {
      var r = R.per[i], q = it.q, mm = it.marks > 1 && !r.ok ? '<label class="selm">Markah kaedah: <select data-act="exm" data-k="' + key + '" data-i="' + i + '">' + Array.apply(null, Array(it.marks)).map(function (_, n) { return '<option' + ((r.m || 0) === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select> / ' + (it.marks - 1) + '</label>' : '';
      h += '<details class="rv ' + (r.ok ? 'good' : 'bad') + '"><summary>' + (r.ok ? '✅' : '❌') + ' ' + (it.lbl ? 'S' + it.no + it.lbl : 'S' + it.no) + ' <small>[' + it.marks + 'm · ' + it.cog + ']</small> · jawapan anda: <b>' + (r.v === '' ? 'tidak dijawab' : q.a.t === 'mc' ? q.mc[+r.v] : esc(r.v)) + '</b></summary><div class="qtext">' + q.q + '</div>' + (R.ws && R.ws[i] ? '<div class="wsv"><b>Kertas kerja anda:</b><pre>' + esc(R.ws[i]) + '</pre></div>' : '') + A.working(q) + mm + '</details>';
    });
    A.render(h); history.replaceState(null, '', '#/upsa/hasil/' + key);
  }
  document.addEventListener('change', function (e) { var t = e.target; if (t.getAttribute && t.getAttribute('data-act') === 'exm') { var R = S.ex[t.getAttribute('data-k')]; R.per[+t.getAttribute('data-i')].m = +t.value; var P = EXAM.build(R.y, R.jenis, R.set); R.score = examScore(P, R); A.save(); var sc = $('#sc'); if (sc) sc.textContent = R.score + ' / ' + R.total + ' (' + Math.round(R.score / R.total * 100) + '%)'; } });
  function examPrint(y, jenis, set, kunci) {
    var P = EXAM.build(y, jenis, set), no = 0;
    var h = '<div class="noprint"><a class="back" href="#/upsa/set/' + jenis + '/' + set + '">← Kembali</a> <button class="btn" onclick="window.print()">🖨 Cetak</button> <a class="btn ghost" href="#/upsa/cetak/' + y + '/' + jenis + '/' + set + (kunci ? '' : '/kunci') + '">' + (kunci ? 'Papar kertas sahaja' : 'Papar skema jawapan') + '</a></div><div class="paper"><h2>' + jenis + ' MATEMATIK TAHUN ' + y + (kunci ? ' — SKEMA JAWAPAN' : '') + '</h2><p>SK Langkawi · Set ' + set + ' · Masa: ' + P.minutes + ' minit · ' + P.total + ' markah</p><p>Nama: ______________________ Kelas: ________</p>';
    P.sections.forEach(function (sec) {
      h += '<h3>' + sec.name + '</h3><p><i>' + sec.note + '</i></p>';
      (sec.items || []).forEach(function (it) { h += pItem(it, kunci); });
      (sec.groups || []).forEach(function (g) { h += '<div class="pgrp"><b>Soalan ' + g.no + ' [12 markah]</b>' + g.parts.map(function (it) { return pItem(it, kunci); }).join('') + '</div>'; });
    });
    A.render(h + '</div>');
    function pItem(it, k) { var q = it.q; return '<div class="pit"><div><b>' + (it.lbl ? it.lbl : it.no + '.') + '</b> <span class="mk">[' + it.marks + 'm]</span></div><div class="qtext">' + q.q + '</div>' + (q.a.t === 'mc' ? '<div class="pmc">' + q.mc.map(function (o, i) { return '<span>' + 'ABCD'[i] + '. ' + o + '</span>'; }).join('') + '</div>' : (k ? '' : '<div class="pline">Jawapan: _____________________</div>')) + (k ? '<div class="pkey"><b>Jawapan: ' + U.ansText(q) + '</b><ol>' + q.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol></div>' : '') + '</div>'; }
  }

  // =============== ANALISIS ===============
  function aggregate(log, y) {
    var A_ = { n: 0, ok: 0, ms: 0, msN: 0, h: 0, by: {}, lv: { 1: [0, 0], 2: [0, 0], 3: [0, 0] }, sk: {}, err: {}, day: {} };
    log.forEach(function (e) {
      if (y && e.y !== y && /^t\d/.test(e.s || '')) return; var isT = /^t\d/.test(e.s || '') || e.s === 'sifir' || /^game/.test(e.s || '');
      A_.n++; A_.ok += e.ok ? 1 : 0; if (e.ms) { A_.ms += e.ms; A_.msN++; } A_.h += e.h ? 1 : 0;
      var d = new Date(e.t).toISOString().slice(0, 10), dd = A_.day[d] || (A_.day[d] = [0, 0]); dd[0]++; dd[1] += e.ok ? 1 : 0;
      if (e.k) { var sk = A_.sk[e.k] || (A_.sk[e.k] = [0, 0]); sk[0]++; sk[1] += e.ok ? 1 : 0; }
      if (/^t\d/.test(e.s || '')) { var o = A_.by[e.s] || (A_.by[e.s] = { n: 0, ok: 0, ms: 0, msN: 0, h: 0, er: {}, lv: { 1: [0, 0], 2: [0, 0], 3: [0, 0] } }); o.n++; o.ok += e.ok ? 1 : 0; if (e.ms) { o.ms += e.ms; o.msN++; } o.h += e.h ? 1 : 0; if (e.L) { o.lv[e.L][0]++; o.lv[e.L][1] += e.ok ? 1 : 0; A_.lv[e.L][0]++; A_.lv[e.L][1] += e.ok ? 1 : 0; } if (!e.ok && e.e) { o.er[e.e] = (o.er[e.e] || 0) + 1; A_.err[e.e] = (A_.err[e.e] || 0) + 1; } }
    });
    return A_;
  }
  A.aggregate = aggregate;
  var SKL = { tambah: 'Tambah', tolak: 'Tolak', darab: 'Darab', bahagi: 'Bahagi', sifir: 'Sifir', nilai: 'Nilai tempat', pecahan: 'Pecahan', perpuluhan: 'Perpuluhan', peratus: 'Peratus', wang: 'Wang', masa: 'Masa', ukuran: 'Ukuran', ruang: 'Ruang', koordinat: 'Koordinat', data: 'Data', umum: 'Penyelesaian masalah', operasi: 'Operasi asas' };
  var pc = function (a, b) { return b ? Math.round(a / b * 100) : null; };
  var cls = function (p) { return p == null ? '' : p < 50 ? 'r' : p < 70 ? 'a' : 'g'; };
  function barRow(lab, p, right) { return '<div class="prow"><span>' + lab + '</span><div class="bar ' + cls(p) + '"><i style="width:' + (p || 0) + '%"></i></div><b>' + right + '</b></div>'; }
  function topicTable(by, y) {
    var h = '';
    CURRICULUM[y].forEach(function (u) {
      var rows = u.subs.map(function (s) { var o = by[s.id]; return { s: s, o: o, p: o ? pc(o.ok, o.n) : null }; });
      h += '<div class="card"><h3>' + u.ico + ' ' + u.t + '</h3>' + rows.map(function (r) { return r.o ? barRow('<a href="#/belajar/' + r.s.id + '">' + r.s.n + '</a>', r.p, r.p + '% <small>(' + r.o.n + ')</small>') : '<div class="prow na"><span>' + r.s.n + '</span><em>belum dicuba</em></div>'; }).join('') + '</div>';
    });
    return h;
  }
  function diagnose(s, o) {
    var p = pc(o.ok, o.n), msg = [], ers = Object.keys(o.er).sort(function (a, b) { return o.er[b] - o.er[a]; }).slice(0, 2);
    if (p < 40) msg.push('Konsep asas belum dikuasai. Mulakan dengan <b>penerangan dan video</b>, kemudian latihan tahap <b>Mudah</b>.');
    else if (p < 70) msg.push('Konsep sudah ada tetapi masih tersilap. Ulang latihan <b>Mudah</b> hingga 80% sebelum ke <b>Sederhana</b>.');
    if (o.h / o.n > .4) msg.push('Banyak menggunakan petunjuk: pelajar masih bergantung pada bantuan.');
    if (o.msN && o.ms / o.msN > 90000) msg.push('Menjawab perlahan: perlukan lebih latihan kelancaran (terutama fakta sifir).');
    if (ers.length) msg.push('Kesilapan paling kerap: ' + ers.map(function (e) { return '<i>' + esc(e) + '</i> (' + o.er[e] + '×)'; }).join('; '));
    return msg;
  }
  function trendHTML(day) {
    var ks = Object.keys(day).sort().slice(-14); if (!ks.length) return '';
    return '<div class="trend">' + ks.map(function (k) { var p = pc(day[k][1], day[k][0]); return '<div class="tb"><div class="tcol"><i class="' + cls(p) + '" style="height:' + p + '%"></i></div><small>' + k.slice(8) + '/' + k.slice(5, 7) + '</small><small>' + day[k][0] + '</small></div>'; }).join('') + '</div><small class="mut">Peratus betul setiap hari (bilangan soalan di bawah tarikh).</small>';
  }
  A.views.analisis = function (scope) {
    var y = S.tahun, all = scope === 'semua', ag = aggregate(S.log, all ? 0 : y);
    var h = '<h2 class="pt">📊 Analisis Kelemahan</h2><div class="tabs"><a class="tab' + (!all ? ' on' : '') + '" href="#/analisis">Tahun ' + y + '</a><a class="tab' + (all ? ' on' : '') + '" href="#/analisis/semua">Semua tahun</a></div>';
    if (!ag.n) return A.render(h + '<div class="card"><p>Belum ada data. Buat <a href="#/latihan">latihan</a>, <a href="#/sifir">sifir</a> atau <a href="#/upsa">UPSA/UASA</a> dahulu. Selepas itu analisis lengkap akan muncul di sini.</p></div>');
    var acc = pc(ag.ok, ag.n), tmean = ag.msN ? Math.round(ag.ms / ag.msN / 1000) : 0;
    var weakList = Object.keys(ag.by).map(function (id) { var o = ag.by[id]; return { s: CURRICULUM.find(id), o: o, p: pc(o.ok, o.n) }; }).filter(function (w) { return w.o.n >= 3 && w.p < 70; }).sort(function (a, b) { return a.p - b.p; });
    var strong = Object.keys(ag.by).map(function (id) { var o = ag.by[id]; return { s: CURRICULUM.find(id), p: pc(o.ok, o.n), n: o.n }; }).filter(function (w) { return w.n >= 5 && w.p >= 85; }).sort(function (a, b) { return b.p - a.p; }).slice(0, 4);
    h += '<div class="card"><div class="kpis"><div><b>' + ag.n + '</b><small>soalan dijawab</small></div><div><b class="' + cls(acc) + '">' + acc + '%</b><small>betul</small></div><div><b>' + (tmean || '-') + (tmean ? 's' : '') + '</b><small>purata masa/soalan</small></div><div><b>' + pc(ag.h, ag.n) + '%</b><small>guna petunjuk</small></div><div><b>' + S.xp + '</b><small>mata</small></div></div>' +
      '<p class="insight">' + (weakList.length ? '🎯 Topik paling lemah: <b>' + weakList.slice(0, 3).map(function (w) { return w.s.n + ' (' + w.p + '%)'; }).join('; ') + '</b>. Mulakan di sini.' : acc >= 70 ? '👍 Prestasi baik secara keseluruhan. Cuba tahap lebih tinggi.' : 'Teruskan berlatih supaya analisis lebih tepat (sekurang-kurangnya 3 soalan setiap topik).') + (strong.length ? '<br>💪 Topik kuat: ' + strong.map(function (w) { return w.s.n; }).join(', ') + '.' : '') + '</p></div>';
    if (weakList.length) {
      h += '<h3>🎯 Perlu penekanan</h3>';
      weakList.slice(0, 6).forEach(function (w) {
        var lvl = w.p < 40 ? 1 : 2; h += '<div class="card weak"><div class="whead"><b>' + w.s.n + '</b><span class="pill ' + cls(w.p) + '">' + w.p + '%</span></div><small class="mut">Tahun ' + w.s.y + ' · ' + w.s.unit + ' · ' + w.o.n + ' soalan</small><ul>' + diagnose(w.s, w.o).map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul><div class="cta"><a class="btn sm" href="#/belajar/' + w.s.id + '">📖 Belajar semula</a><button class="btn sm ok" data-act="start" data-id="' + w.s.id + '" data-L="' + lvl + '">✏️ Latihan ' + LV[lvl] + '</button></div></div>';
      });
      h += '<div class="cta"><button class="btn big" data-act="remedial">🩺 Mulakan latihan pemulihan (campuran topik lemah)</button></div>';
    }
    h += '<div class="grid2"><div class="card"><h3>Mengikut tahap</h3>' + [1, 2, 3].map(function (l) { var o = ag.lv[l]; return barRow(LV[l], pc(o[1], o[0]), o[0] ? pc(o[1], o[0]) + '% <small>(' + o[0] + ')</small>' : '-'); }).join('') + '<small class="mut">Jika Mudah tinggi tetapi Susah rendah, perlukan latihan KBAT dan soalan berayat.</small></div>' +
      '<div class="card"><h3>Mengikut kemahiran</h3>' + Object.keys(ag.sk).sort(function (a, b) { return pc(ag.sk[a][1], ag.sk[a][0]) - pc(ag.sk[b][1], ag.sk[b][0]); }).map(function (k) { var o = ag.sk[k]; return barRow(SKL[k] || k, pc(o[1], o[0]), pc(o[1], o[0]) + '% <small>(' + o[0] + ')</small>'); }).join('') + '</div></div>';
    var errs = Object.keys(ag.err).sort(function (a, b) { return ag.err[b] - ag.err[a]; }).slice(0, 6);
    if (errs.length) h += '<div class="card"><h3>🔍 Kesilapan yang kerap berulang</h3><ol>' + errs.map(function (e) { return '<li>' + esc(e) + ' <b>(' + ag.err[e] + '×)</b></li>'; }).join('') + '</ol></div>';
    var sk = Object.keys(S.sifirStat).map(function (k) { var o = S.sifirStat[k]; return { k: k.replace('x', ' × '), n: o.n, p: pc(o.ok, o.n) }; }).filter(function (o) { return o.n >= 2 && o.p < 70; }).sort(function (a, b) { return a.p - b.p; }).slice(0, 12);
    if (sk.length) h += '<div class="card"><h3>✖️ Fakta sifir yang lemah</h3><div class="chips">' + sk.map(function (o) { return '<span class="chip bad">' + o.k + ' <small>' + o.p + '%</small></span>'; }).join('') + '</div><a class="btn sm" href="#/sifir/kuiz">Latih sifir</a></div>';
    h += '<div class="card"><h3>📈 Trend 14 hari terakhir</h3>' + trendHTML(ag.day) + '</div>';
    var exs = Object.keys(S.ex).map(function (k) { return S.ex[k]; }).filter(function (r) { return all || r.y === y; }).sort(function (a, b) { return b.date - a.date; });
    if (exs.length) h += '<div class="card"><h3>📝 Keputusan UPSA / UASA</h3><div class="tblwrap"><table class="jsu"><tr><th>Tahun</th><th>Jenis</th><th>Set</th><th>Markah</th><th>%</th></tr>' + exs.map(function (r) { return '<tr><td>' + r.y + '</td><td>' + r.jenis + '</td><td>' + r.set + '</td><td>' + r.score + '/' + r.total + '</td><td>' + Math.round(r.score / r.total * 100) + '%</td></tr>'; }).join('') + '</table></div></div>';
    var gs = Object.keys(S.games); if (gs.length) h += '<div class="card"><h3>🎮 Permainan</h3>' + gs.map(function (g) { var x = S.games[g]; return '<div class="prow"><span>' + (GAMES.filter(function (q) { return q[0] === g; })[0] || [0, 0, g])[2] + '</span><b>Terbaik ' + x.best + ' · ' + x.plays + ' kali</b></div>'; }).join('') + '</div>';
    if (!all) h += '<h3>Prestasi setiap topik (Tahun ' + y + ')</h3>' + topicTable(ag.by, y);
    h += '<div class="card noprint"><h3>Laporan</h3><p class="mut">Nama dan kelas dipaparkan pada laporan cetakan.</p><div class="cta"><button class="btn" onclick="window.print()">🖨 Cetak laporan</button><button class="btn ghost" data-act="exportData">⬇ Muat turun data murid (untuk guru)</button></div></div>';
    A.render('<div class="printhead"><b>Laporan Matematik — ' + esc(S.nama || 'Murid') + ' ' + esc(S.kelas) + '</b> · ' + new Date().toLocaleDateString('ms-MY') + '</div>' + h);
  };
  A.act.remedial = function () {
    var ag = aggregate(S.log, S.tahun), w = Object.keys(ag.by).map(function (id) { return { id: id, p: pc(ag.by[id].ok, ag.by[id].n), n: ag.by[id].n }; }).filter(function (x) { return x.n >= 3 && x.p < 70; }).sort(function (a, b) { return a.p - b.p; }).slice(0, 4), items = [];
    if (!w.length) return;
    for (var i = 0; i < 20; i++) { var x = w[i % w.length]; items.push({ id: x.id, L: x.p < 40 ? 1 : 2, i: 60 + i }); }
    A.startSess({ type: 'lat', id: 'mix', L: 1, items: items, idx: 0, res: [], t0: Date.now(), y: S.tahun });
  };
  A.act.exportData = function () {
    var o = { v: 1, nama: S.nama, kelas: S.kelas, tahun: S.tahun, log: S.log, ex: S.ex, sifirStat: S.sifirStat, xp: S.xp, tarikh: new Date().toISOString() };
    var b = new Blob([JSON.stringify(o)], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'matematik-' + (S.nama || 'murid').replace(/\W+/g, '_') + '.json'; document.body.appendChild(a); a.click(); a.remove();
  };

  // =============== GURU (gabung laporan murid) ===============
  var GURU = [];
  A.views.guru = function (yy) {
    var y = +yy || S.tahun;
    var h = '<h2 class="pt">👩‍🏫 Ruang Guru</h2><div class="card"><p>Analisis disimpan pada peranti murid. Untuk melihat kelemahan <b>seluruh kelas</b>: minta murid tekan <b>Analisis → Muat turun data murid</b>, kemudian pilih semua fail di sini. Data diproses dalam pelayar anda sahaja dan tidak dihantar ke mana-mana.</p><input type="file" id="gf" accept=".json" multiple><p class="mut">Tahun yang dianalisis:</p><div class="yrs">' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<a class="yr' + (n === y ? ' on' : '') + '" href="#/guru/' + n + '">T' + n + '</a>'; }).join('') + '</div></div><div id="gout"></div>';
    A.render(h); $('#gf').onchange = function (e) { var fs = [].slice.call(e.target.files), left = fs.length; GURU = []; fs.forEach(function (f) { var r = new FileReader(); r.onload = function () { try { var o = JSON.parse(r.result); if (o && o.log) GURU.push(o); } catch (x) { } if (--left === 0) guruShow(y); }; r.readAsText(f); }); };
    if (GURU.length) guruShow(y);
  };
  function guruShow(y) {
    var out = $('#gout'); if (!GURU.length) { out.innerHTML = '<div class="card">Tiada fail sah.</div>'; return; }
    var rows = GURU.map(function (o) { var ag = aggregate(o.log, y); return { nama: o.nama || '(tanpa nama)', kelas: o.kelas || '', ag: ag, p: pc(ag.ok, ag.n) }; });
    var by = {}; rows.forEach(function (r) { for (var id in r.ag.by) { var o = r.ag.by[id], x = by[id] || (by[id] = { n: 0, ok: 0, weak: 0, pupils: 0 }); x.n += o.n; x.ok += o.ok; x.pupils++; if (o.n >= 3 && pc(o.ok, o.n) < 60) x.weak++; } });
    var tl = Object.keys(by).map(function (id) { return { s: CURRICULUM.find(id), p: pc(by[id].ok, by[id].n), x: by[id] }; }).sort(function (a, b) { return a.p - b.p; });
    var h = '<div class="card"><h3>Murid (' + rows.length + ')</h3><div class="tblwrap"><table class="jsu"><tr><th>Nama</th><th>Kelas</th><th>Soalan</th><th>% betul</th></tr>' + rows.map(function (r) { return '<tr><td>' + esc(r.nama) + '</td><td>' + esc(r.kelas) + '</td><td>' + r.ag.n + '</td><td class="' + cls(r.p) + '">' + (r.p == null ? '-' : r.p + '%') + '</td></tr>'; }).join('') + '</table></div></div>';
    h += '<div class="card"><h3>Topik paling lemah (kelas) — perlu ditekankan</h3>' + (tl.length ? '<div class="tblwrap"><table class="jsu"><tr><th>Topik</th><th>% betul</th><th>Murid lemah</th><th>Soalan</th></tr>' + tl.slice(0, 15).map(function (t) { return '<tr><td>' + t.s.unit + ' › ' + t.s.n + '</td><td class="' + cls(t.p) + '"><b>' + t.p + '%</b></td><td>' + t.x.weak + ' / ' + t.x.pupils + '</td><td>' + t.x.n + '</td></tr>'; }).join('') + '</table></div>' : '<p>Tiada data untuk Tahun ' + y + '.</p>') + '</div>';
    out.innerHTML = h;
  }

  // =============== PROFIL ===============
  A.views.profil = function () {
    A.render('<h2 class="pt">⚙️ Profil &amp; tetapan</h2><div class="card"><label>Nama murid<br><input id="pn" value="' + esc(S.nama) + '" placeholder="Nama (pilihan)"></label><label>Kelas<br><input id="pk" value="' + esc(S.kelas) + '" placeholder="cth. 4 Bestari"></label><button class="btn" data-act="saveProfil">Simpan</button></div><div class="card"><label class="tg"><input type="checkbox" id="psfx"' + (S.sfx ? ' checked' : '') + '> Bunyi kesan (betul / salah)</label><label class="tg"><input type="checkbox" id="pmu"' + (S.music ? ' checked' : '') + '> Muzik latar</label></div><div class="card"><h3>🔊 Suara pencerita</h3><p class="mut">Pilih suara untuk video penerangan. Pilih suara <b>Melayu</b> atau <b>Indonesia</b> supaya sebutan betul. Suara bahasa lain akan berloghat asing.</p><div id="vlist"></div></div><div class="card"><p class="mut">Data kemajuan disimpan dalam pelayar ini sahaja.</p><button class="btn ghost" data-act="wipe">🗑 Padam semua data saya</button></div><div class="card"><a class="btn ghost" href="#/guru">👩‍🏫 Ruang Guru</a></div>'); A.fillVoices();
    $('#psfx').onchange = function () { S.sfx = this.checked; A.save(); }; $('#pmu').onchange = function () { A.music(this.checked); };
  };
  A.act.saveProfil = function () { S.nama = $('#pn').value.trim().slice(0, 40); S.kelas = $('#pk').value.trim().slice(0, 20); A.save(); A.alert('Disimpan.'); };
  A.act.wipe = function () { A.confirm('Padam SEMUA data kemajuan pada peranti ini?', function () { try { localStorage.removeItem('mtk-sk-langkawi-v1'); } catch (e) { } A.S.log = []; A.S.sess = {}; A.S.ex = {}; A.S.games = {}; A.S.done = {}; A.S.xp = 0; A.S.sifirStat = {}; A.save(); A.go('#/'); A.route(); }); };

  // =============== MULA ===============
  A.act.menu = function () { $('#navwrap').classList.toggle('open'); };
  A.act.music = function () { A.music(!S.music); };
  window.addEventListener('DOMContentLoaded', function () {
    var ys = $('#yrSel'); ys.innerHTML = [1, 2, 3, 4, 5, 6].map(function (n) { return '<option value="' + n + '">Tahun ' + n + '</option>'; }).join(''); ys.value = S.tahun;
    ys.onchange = function () { S.tahun = +this.value; A.save(); A.route(); };
    $('#portal').href = A.OBOR; if (S.music) { document.body.addEventListener('click', function f() { A.music(true); document.body.removeEventListener('click', f); }); $('#btnMusic').classList.add('on'); }
    A.route();
  });

  A.fillVoices = function () {
    var box = document.getElementById('vlist'); if (!box) return;
    if (!('speechSynthesis' in window)) { box.innerHTML = '<p class="mut">Pelayar ini tidak menyokong suara.</p>'; return; }
    var vs = speechSynthesis.getVoices();
    if (!vs.length) { box.innerHTML = '<p class="mut">Memuatkan senarai suara…</p>'; speechSynthesis.onvoiceschanged = function () { A.fillVoices(); }; setTimeout(function () { var b = document.getElementById('vlist'); if (b && !speechSynthesis.getVoices().length) b.innerHTML = '<p class="mut">Tiada suara ditemui pada peranti ini. Pasang suara dalam tetapan telefon (Text-to-speech), kemudian buka semula laman ini.</p>'; }, 2000); return; }
    var rank = function (x) { return /^ms([-_]|$)/i.test(x.lang) ? 0 : /^id([-_]|$)/i.test(x.lang) ? 1 : 2; };
    var list = vs.slice().sort(function (a, b) { return rank(a) - rank(b) || a.name.localeCompare(b.name); });
    var cur = A.malayVoice(), curURI = S.voice && vs.some(function (x) { return x.voiceURI === S.voice; }) ? S.voice : '';
    var h = '<label>Suara<br><select id="vsel"><option value="">Automatik (Melayu / Indonesia)</option>' + list.map(function (x) { var r = rank(x); return '<option value="' + esc(x.voiceURI) + '"' + (x.voiceURI === curURI ? ' selected' : '') + '>' + (r === 0 ? '⭐ Melayu · ' : r === 1 ? '⭐ Indonesia · ' : '') + esc(x.name) + ' (' + esc(x.lang) + ')</option>'; }).join('') + '</select></label>';
    h += '<p class="mut"><small>' + (cur ? 'Suara digunakan sekarang: <b>' + esc(cur.name) + '</b> (' + esc(cur.lang) + ')' : 'Belum ada suara Melayu/Indonesia. Pilih satu suara di atas, atau pasang suara Melayu dalam tetapan telefon.') + '</small></p><button class="btn ghost" data-act="testVoice">▶️ Cuba suara</button>';
    box.innerHTML = h;
    document.getElementById('vsel').onchange = function () { S.voice = this.value; A.save(); A.fillVoices(); };
  };
  A.act.testVoice = function () {
    if (!('speechSynthesis' in window)) return;
    var v = A.malayVoice(); if (!v) { var sel = document.getElementById('vsel'); return A.alert('Pilih satu suara dahulu.'); }
    speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance('Hai kawan! Hari ini kita belajar Matematik. Jom!'); u.voice = v; u.lang = v.lang; u.rate = .85; speechSynthesis.speak(u);
  };
})();
