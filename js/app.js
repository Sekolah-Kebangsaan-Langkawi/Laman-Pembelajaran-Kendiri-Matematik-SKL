/* app.js - teras: keadaan, penghala, belajar, video, latihan */
(function () {
  var OBOR = 'https://sekolah-kebangsaan-langkawi.github.io/LAMAN-PEMBELAJARAN-KENDIRI-SK-LANGKAWI/';
  var KEY = 'mtk-sk-langkawi-v1';
  var A = window.A = { views: {}, act: {}, OBOR: OBOR };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  A.$ = $; A.$$ = $$;
  A.plain = function (h) { return String(h).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&times;/g, '×').replace(/&divide;/g, '÷').replace(/&minus;/g, '−').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim(); };

  // ---------- keadaan ----------
  function defaults() { return { tahun: 1, nama: '', kelas: '', log: [], sess: {}, ex: {}, games: {}, done: {}, xp: 0, sfx: true, music: false, n: 20 }; }
  function load() { try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); var d = defaults(); for (var k in o) d[k] = o[k]; return d; } catch (e) { return defaults(); } }
  var S = A.S = load();
  A.save = function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
  A.log = function (e) {
    e.t = Date.now(); S.log.push(e); if (A.syncSoon) A.syncSoon(); if (S.log.length > 8000) S.log.splice(0, S.log.length - 8000);
    if (e.ok) S.xp += (e.xp != null ? e.xp : (e.L || 1)); A.save();
  };
  var RANKS = [[0, 'Murid Baharu'], [50, 'Perajurit Nombor'], [150, 'Pahlawan Nombor'], [350, 'Pendekar Matematik'], [700, 'Jaguh Matematik'], [1200, 'Raja Nombor']];
  A.rank = function () { var r = RANKS[0], nx = null; for (var i = 0; i < RANKS.length; i++) { if (S.xp >= RANKS[i][0]) { r = RANKS[i]; nx = RANKS[i + 1] || null; } } return { name: r[1], from: r[0], next: nx }; };

  // ---------- bunyi ----------
  var AC = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
  function tone(f, t0, d, type, vol) { var c = ac(); if (!c) return; var o = c.createOscillator(), g = c.createGain(); o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(vol || .12, c.currentTime + t0); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + t0 + d); o.connect(g); g.connect(c.destination); o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + d + .02); }
  A.sfx = function (k) {
    if (!S.sfx) return;
    if (k === 'ok') { tone(660, 0, .12, 'triangle'); tone(880, .1, .18, 'triangle'); }
    else if (k === 'no') { tone(220, 0, .22, 'sawtooth', .07); }
    else if (k === 'win') { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * .12, .2, 'triangle'); }); }
    else if (k === 'pop') { tone(500, 0, .08, 'square', .06); }
  };
  var musicT = null, mi = 0, PENT = [262, 294, 330, 392, 440, 523, 440, 392, 330, 294];
  A.music = function (on) {
    S.music = on; A.save(); clearInterval(musicT);
    if (on) { ac(); musicT = setInterval(function () { tone(PENT[mi++ % PENT.length], 0, .5, 'sine', .035); if (mi % 4 === 0) tone(PENT[(mi * 3) % PENT.length] / 2, 0, .9, 'triangle', .025); }, 520); }
    var b = $('#btnMusic'); if (b) b.classList.toggle('on', on);
  };

  // ---------- dialog dalam halaman (confirm/alert disekat dalam artifak) ----------
  A.dlg = function (msg, btns) {
    var d = document.getElementById('dlg'); d.innerHTML = '<div class="dbox"><p>' + msg + '</p><div class="cta">' + btns.map(function (b, i) { return '<button class="btn ' + (b[2] || '') + '" data-i="' + i + '">' + b[0] + '</button>'; }).join('') + '</div></div>'; d.classList.add('open');
    [].slice.call(d.querySelectorAll('button')).forEach(function (el) { el.onclick = function () { d.classList.remove('open'); var f = btns[+el.getAttribute('data-i')][1]; if (f) f(); }; });
  };
  A.confirm = function (m, yes, no) { A.dlg(m, [['Ya', yes], ['Batal', no, 'ghost']]); };
  A.alert = function (m) { A.dlg(m, [['OK']]); };

  // ---------- penghala ----------
  A.render = function (html) { var m = $('#app'); m.innerHTML = html; window.scrollTo(0, 0); };
  A.go = function (h) { if (location.hash === h) A.route(); else location.hash = h; };
  A.route = function () {
    A.stopTimers && A.stopTimers();
    var p = (location.hash || '#/').replace(/^#\/?/, '').split('/'), v = p[0] || 'utama';
    var f = A.views[v] || A.views.utama;
    $$('#nav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-v') === v || (v === 'utama' && a.getAttribute('data-v') === 'utama')); });
    $('#navwrap').classList.remove('open');
    f.apply(null, p.slice(1).map(decodeURIComponent));
  };
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]'); if (!t) return;
    var f = A.act[t.getAttribute('data-act')]; if (f) { e.preventDefault(); f(t, e); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target && e.target.id === 'ans') { var b = $('[data-act="semak"]'); if (b) b.click(); } });

  // ---------- soalan ----------
  A.mkQ = function (sp) { // sp: {id,L,i}
    var s = CURRICULUM.find(sp.id); var r = U.rng(sp.id + '|' + sp.L + '|' + sp.i), g = s.g[sp.i % s.g.length];
    return G[g[0]](r, sp.L, g[1]);
  };
  A.picked = null;
  A.inputHTML = function (q, val) {
    var a = q.a;
    if (a.t === 'mc') return '<div class="mcs">' + q.mc.map(function (o, i) { return '<button class="mc' + (A.picked === i ? ' sel' : '') + '" data-act="pickmc" data-i="' + i + '"><b>' + 'ABCD'[i] + '</b><span>' + o + '</span></button>'; }).join('') + '</div>';
    var ph = { n: 'Taip jawapan', f: 'cth. 3/4 atau 2 1/2', time: 'cth. 3:45', xy: 'cth. 3,4', ratio: 'cth. 2:3', qr: 'cth. 12 baki 3', pair: 'cth. 3 250' }[a.t] || 'Taip jawapan';
    return '<div class="ans"><input id="ans" type="text" inputmode="' + (a.t === 'n' ? 'decimal' : 'text') + '" autocomplete="off" autocapitalize="off" placeholder="' + ph + '" value="' + (val || '') + '">' + (q.unit ? '<span class="unit">' + q.unit + '</span>' : '') + '</div>';
  };
  A.act.pickmc = function (t) { A.picked = +t.getAttribute('data-i'); $$('.mc').forEach(function (b, i) { b.classList.toggle('sel', i === A.picked); }); };
  A.readAns = function (q) { if (q.a.t === 'mc') return A.picked == null ? '' : A.picked; var i = $('#ans'); return i ? i.value : ''; };
  A.grade = function (q, v) {
    var r = U.check(q, v), msg = '';
    if (!r.ok) { if (r.err) msg = r.err.msg; else if (r.notForm) msg = 'Nilainya betul, tetapi bukan dalam bentuk yang diminta (periksa: nombor bercampur atau pecahan tak wajar).'; else if (r.notSimp) msg = 'Nilainya betul, tetapi pecahan belum dalam <b>bentuk termudah</b>. Bahagi pengangka dan penyebut dengan faktor sepunya.'; }
    r.msg = msg; return r;
  };
  A.mine = function (q, v) { return q.a.t === 'mc' ? (q.mc[+v] != null ? q.mc[+v] : '-') : A.plain(String(v)); };
  A.compare = function (q, v) { return '<div class="cmp">Jawapan anda: <b>' + A.mine(q, v) + '</b> &nbsp;·&nbsp; Jawapan betul: <b>' + U.ansText(q) + '</b><br><small>Bandingkan jawapan anda dengan langkah di bawah. Cari langkah pertama yang berbeza. Di situlah silapnya.</small></div>'; };
  A.working = function (q) {
    return '<div class="jk"><h4>📝 Jalan kira</h4><ol class="steps">' + q.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol><div class="final">Jawapan: <b>' + U.ansText(q) + '</b></div></div>';
  };
  A.errCode = function (r) { return r.ok ? '' : (r.err ? A.plain(r.err.msg).slice(0, 70) : r.notForm ? 'Bentuk jawapan salah' : r.notSimp ? 'Tidak dalam bentuk termudah' : ''); };

  // ---------- Utama ----------
  var TIL = [['belajar', '📖', 'Belajar', 'Penerangan + video', 'c1'], ['latihan', '✏️', 'Latihan', 'Pilih mudah / sederhana / susah', 'c2'], ['sifir', '✖️', 'Sifir', 'Hafal dengan seronok', 'c3'], ['main', '🎮', 'Permainan', '5 permainan', 'c4'], ['upsa', '📝', 'UPSA & UASA', '10 set setiap jenis', 'c5'], ['analisis', '📊', 'Analisis', 'Di mana kelemahan saya?', 'c6']];
  A.views.utama = function () {
    var y = S.tahun, rk = A.rank(), tot = CURRICULUM.all(y).length, dn = CURRICULUM.all(y).filter(function (s) { return S.done[s.id]; }).length;
    var pct = rk.next ? Math.round((S.xp - rk.from) / (rk.next[0] - rk.from) * 100) : 100;
    var ss = Object.keys(S.sess).map(function (k) { return [k, S.sess[k]]; });
    var weak = A.weak(y).slice(0, 3);
    A.render(
      '<section class="hero"><div class="mascot">🦸</div><div><h1>Pahlawan Nombor!</h1><p>' + (S.nama ? 'Hai, <b>' + S.nama + '</b>! ' : 'Hai kawan! ') + 'Belajar Matematik dengan mudah, sedikit demi sedikit. Setiap soalan ada <b>jalan kira</b>.</p></div></section>' +
      '<div class="yrs">' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<button class="yr' + (n === y ? ' on' : '') + '" data-act="tahun" data-y="' + n + '">Tahun ' + n + '</button>'; }).join('') + '</div>' +
      (ss.length ? '<div class="card resume"><h3>⏯ Sambung semula</h3>' + ss.map(function (e) { return '<div class="rrow"><span>' + A.sessName(e[1]) + ' <small>(soalan ' + (e[1].idx + 1) + ')</small></span><button class="btn sm" data-act="resume" data-k="' + e[0] + '">Sambung</button><button class="btn sm ghost" data-act="dropSess" data-k="' + e[0] + '">Buang</button></div>'; }).join('') + '</div>' : '') +
      '<div class="tiles">' + TIL.map(function (t) { return '<a class="tile ' + t[4] + '" href="#/' + t[0] + '"><span class="ti">' + t[1] + '</span><b>' + t[2] + '</b><small>' + t[3] + '</small></a>'; }).join('') + '</div>' +
      '<div class="grid2"><div class="card"><h3>🏅 Pangkat anda</h3><div class="rank">' + rk.name + '</div><div class="bar"><i style="width:' + pct + '%"></i></div><small>' + S.xp + ' mata' + (rk.next ? ' · ' + (rk.next[0] - S.xp) + ' lagi untuk jadi ' + rk.next[1] : ' · pangkat tertinggi!') + '</small><p class="mut">Topik sudah difahami (Tahun ' + y + '): <b>' + dn + '/' + tot + '</b></p></div>' +
      '<div class="card"><h3>🎯 Perlu diperkukuh</h3>' + (weak.length ? weak.map(function (w) { return '<div class="wk"><span>' + w.sub.n + ' <small>(' + w.acc + '%)</small></span><a class="btn sm" href="#/belajar/' + w.sub.id + '">Belajar</a></div>'; }).join('') : '<p class="mut">Buat beberapa latihan dahulu. Selepas itu laman ini akan menunjukkan topik yang perlu ditekankan.</p>') + '<a class="lnk" href="#/analisis">Lihat analisis penuh →</a></div></div>' +
      (A.missionCard ? A.missionCard() : '') + '<div class="card tip"><b>Cara belajar yang baik:</b> 1) Baca penerangan dan tonton video. 2) Cuba latihan tahap <b>Mudah</b>. 3) Bila sudah 80% betul, naik ke <b>Sederhana</b>, kemudian <b>Susah</b>. Sedikit setiap hari lebih baik daripada banyak sekali sahaja.</div>');
  };
  A.act.tahun = function (t) { S.tahun = +t.getAttribute('data-y'); A.save(); $('#yrSel').value = S.tahun; A.route(); };
  A.sessName = function (s) {
    if (s.type === 'saring') return 'Ujian Saringan'; if (s.type === 'ex') return s.jenis + ' Tahun ' + s.y + ' Set ' + s.set;
    var sub = CURRICULUM.find(s.id); return 'Latihan: ' + (sub ? sub.n : 'Campuran') + ' (' + ['', 'Mudah', 'Sederhana', 'Susah'][s.L] + ')';
  };
  A.act.dropSess = function (t) { var k = t.getAttribute('data-k'); A.confirm('Buang sesi ini?', function () { delete S.sess[k]; A.save(); A.route(); }); };
  A.act.resume = function (t) { var k = t.getAttribute('data-k'), s = S.sess[k]; if (!s) return; A.go(s.type === 'ex' ? '#/upsa/main/' + k : '#/latihan/main/' + k); };

  // ---------- analisis ringkas (digunakan di Utama) ----------
  A.stats = function (filter) {
    var m = {};
    S.log.forEach(function (e) { if (!/^t\d/.test(e.s || '') || !filter(e)) return; var o = m[e.s] || (m[e.s] = { n: 0, ok: 0, ms: 0, h: 0 }); o.n++; o.ok += e.ok ? 1 : 0; o.ms += e.ms || 0; o.h += e.h ? 1 : 0; });
    return m;
  };
  A.weak = function (y) {
    var m = A.stats(function (e) { return e.y === y; }), out = [];
    for (var id in m) { var o = m[id]; if (o.n >= 3) { var acc = Math.round(o.ok / o.n * 100); if (acc < 70) out.push({ sub: CURRICULUM.find(id), n: o.n, acc: acc, ms: o.ms / o.n, h: o.h }); } }
    out.sort(function (a, b) { return a.acc - b.acc; }); return out;
  };

  // ---------- Belajar ----------
  A.views.belajar = function (id) {
    var y = S.tahun;
    if (id) return lessonPage(CURRICULUM.find(id));
    var h = '<h2 class="pt">📖 Belajar: Tahun ' + y + '</h2><p class="mut">Pilih topik. Setiap topik ada penerangan mudah, contoh dengan jalan kira, dan video penerangan.</p>';
    CURRICULUM[y].forEach(function (u) {
      h += '<div class="card unit"><h3>' + u.ico + ' ' + u.t + '</h3>' + u.subs.map(function (s) { return '<a class="sub' + (S.done[s.id] ? ' done' : '') + '" href="#/belajar/' + s.id + '"><span>' + (S.done[s.id] ? '✅' : '▶️') + ' ' + s.n + '</span><small>' + LESSONS[s.k].t + '</small></a>'; }).join('') + '</div>';
    });
    A.render(h);
  };
  var exSeed = 0;
  function exampleHTML(s, L, seed) {
    var r = U.rng('ctoh|' + s.id + '|' + L + '|' + seed), g = s.g[seed % s.g.length], q = G[g[0]](r, L, g[1]);
    return '<div class="ex"><span class="lvl l' + L + '">' + ['', 'Mudah', 'Sederhana', 'Susah'][L] + '</span><div class="qtext">' + q.q + (q.a.t === 'mc' ? '<ol type="A" class="mcl">' + q.mc.map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ol>' : '') + '</div>' + A.working(q) + '</div>';
  }
  function visHTML(v) {
    if (v === 'pv') return '<table class="pvt"><tr><th>Ribu</th><th>Ratus</th><th>Puluh</th><th>Sa</th></tr><tr><td>3</td><td>5</td><td>2</td><td>7</td></tr><tr><td>3 000</td><td>500</td><td>20</td><td>7</td></tr></table><small>3 527 = 3 000 + 500 + 20 + 7</small>';
    if (v === 'frac') return '<div class="figs">' + U.fracCircle(3, 4) + U.fracBar(3, 4) + '</div><small>3 daripada 4 bahagian sama besar = ' + U.fr(3, 4) + '</small>';
    if (v === 'clock') return '<div class="figs">' + U.clockSVG(3, 45) + '</div><small>Jarum pendek dekat 4, jarum panjang di 9 → 3:45 (suku jam sebelum 4)</small>';
    return '';
  }
  function lessonPage(s) {
    var L = LESSONS[s.k], y = s.y;
    A.render('<a class="back" href="#/belajar">← Senarai topik</a><div class="card lesson"><span class="crumb">' + s.unit + '</span><h2>' + L.t + '</h2><h3 class="sbn">' + s.n + '</h3>' +
      '<button class="btn big" data-act="video" data-id="' + s.id + '">🎬 Tonton video penerangan</button>' +
      '<div class="box1"><h4>💡 Apa itu?</h4><p>' + L.kon + '</p>' + visHTML(L.vis) + '</div>' +
      '<div class="box2"><h4>👣 Langkah demi langkah</h4><ol class="steps big">' + L.lang.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div>' +
      '<div class="box3"><h4>⭐ Tip ingatan</h4><p>' + L.tip + '</p></div>' +
      '<div class="box4"><h4>⚠️ Kesilapan yang biasa berlaku</h4><p>' + L.silap + '</p></div>' +
      '<h4>📌 Contoh dengan jalan kira</h4><div id="exs">' + exampleHTML(s, 1, 0) + exampleHTML(s, 2, 1) + '</div><button class="btn ghost" data-act="moreEx" data-id="' + s.id + '">🔁 Contoh lain</button>' +
      '<div class="cta"><button class="btn ok" data-act="done" data-id="' + s.id + '">✅ Saya sudah faham</button><a class="btn" href="#/latihan/' + s.id + '">✏️ Pergi ke latihan</a></div></div>');
  }
  A.act.moreEx = function (t) { var s = CURRICULUM.find(t.getAttribute('data-id')); exSeed += 2; $('#exs').innerHTML = exampleHTML(s, 1, exSeed) + exampleHTML(s, 2, exSeed + 1) + exampleHTML(s, 3, exSeed + 2); };
  A.act.done = function (t) { S.done[t.getAttribute('data-id')] = 1; S.xp += 2; A.save(); A.sfx('win'); t.textContent = '🎉 Bagus! Sekarang cuba latihan.'; };

  // ---------- Video penerangan (animasi dalam pelayar) ----------
  var V = { sc: [], i: 0, play: false, tts: false, tm: null, id: null };
  A.malayVoice = function () {
    var vs = speechSynthesis.getVoices();
    if (S.voice) { var pick = vs.filter(function (x) { return x.voiceURI === S.voice; })[0]; if (pick) return pick; }
    return vs.filter(function (x) { return /^ms([-_]|$)/i.test(x.lang); })[0] || vs.filter(function (x) { return /^id([-_]|$)/i.test(x.lang); })[0] || null;
  };
  function say(h) {
    var s = String(h).replace(/<span class="fr"><span class="nu">(\d+)<\/span><span class="de">(\d+)<\/span><\/span>/g, ' $1 per $2 ');
    s = A.plain(s).replace(/×/g, ' darab ').replace(/÷/g, ' bahagi ').replace(/−/g, ' tolak ').replace(/\+/g, ' tambah ').replace(/=/g, ' sama dengan ').replace(/\?/g, ' berapa ').replace(/(\d)\s*km\b/g, '$1 kilometer').replace(/(\d)\s*kg\b/g, '$1 kilogram').replace(/(\d)\s*ml\b/g, '$1 mililiter').replace(/(\d)\s*cm\b/g, '$1 sentimeter').replace(/(\d)\s*mm\b/g, '$1 milimeter').replace(/(\d)\s*g\b/g, '$1 gram').replace(/(\d)\s*l\b/g, '$1 liter').replace(/(\d)\s*m\b/g, '$1 meter').replace(/cm²/g, 'sentimeter persegi').replace(/cm³/g, 'sentimeter padu').replace(/%/g, ' peratus');
    return s;
  }
  function scenes(s) {
    var L = LESSONS[s.k], sc = [];
    sc.push({ h: L.t, b: '<div class="vbig">🎬</div><p class="vc">' + s.n + '</p>', say: 'Hai kawan! Hari ini kita belajar ' + L.t + '. Jom!' });
    sc.push({ h: 'Apa itu?', b: '<p class="vt">' + L.kon + '</p>' + visHTML(L.vis), say: L.kon });
    L.lang.forEach(function (x, i) {
      sc.push({ h: 'Langkah ' + (i + 1) + ' daripada ' + L.lang.length, b: '<ol class="steps big v">' + L.lang.map(function (y2, j) { return '<li class="' + (j === i ? 'cur' : j < i ? 'past' : 'fut') + '">' + y2 + '</li>'; }).join('') + '</ol>', say: 'Langkah ' + (i + 1) + '. ' + x });
    });
    [[1, 0], [2, 3]].forEach(function (ex, k) {
      var r = U.rng('vid|' + s.id + '|' + ex[0] + '|' + ex[1]), g = s.g[ex[1] % s.g.length], q = G[g[0]](r, ex[0], g[1]);
      var qh = '<div class="qtext">' + q.q + (q.a.t === 'mc' ? '<ol type="A" class="mcl">' + q.mc.map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ol>' : '') + '</div>';
      sc.push({ h: 'Contoh ' + (k + 1), b: qh, say: 'Contoh ' + (k + 1) + '. Baca soalan. ' + say(q.q) });
      q.steps.forEach(function (st, i) {
        sc.push({ h: 'Contoh ' + (k + 1) + ': jalan kira', b: qh + '<ol class="steps v">' + q.steps.slice(0, i + 1).map(function (z, j) { return '<li class="' + (j === i ? 'cur' : 'past') + '">' + z + '</li>'; }).join('') + '</ol>', say: 'Langkah ' + (i + 1) + '. ' + say(st) });
      });
      sc.push({ h: 'Jawapan', b: qh + '<div class="final big">Jawapan: <b>' + U.ansText(q) + '</b></div>', say: 'Jadi jawapannya ialah ' + say(U.ansText(q)) });
    });
    sc.push({ h: 'Tip ingatan', b: '<div class="vbig">⭐</div><p class="vt">' + L.tip + '</p>', say: 'Tip ingatan. ' + L.tip });
    sc.push({ h: 'Awas! Kesilapan biasa', b: '<div class="vbig">⚠️</div><p class="vt">' + L.silap + '</p>', say: 'Awas, kesilapan biasa. ' + L.silap });
    sc.push({ h: 'Cuba sendiri!', b: '<div class="vbig">✏️</div><p class="vc">Bagus! Sekarang masa untuk berlatih.</p><a class="btn big" href="#/latihan/' + s.id + '" data-act="vclose">Pergi ke latihan</a>', say: 'Bagus! Sekarang masa untuk berlatih. Tekan butang latihan.', end: true });
    return sc;
  }
  function vTime(sc) { return Math.min(22000, Math.max(5000, say(sc.say).length * 75)); }
  function vShow() {
    var sc = V.sc[V.i]; if (!sc) return;
    $('#vh').textContent = sc.h; $('#vb').innerHTML = sc.b; $('#vbar').style.width = (V.i + 1) / V.sc.length * 100 + '%'; $('#vcount').textContent = (V.i + 1) + '/' + V.sc.length;
    $('#vplay').textContent = V.play ? '⏸' : '▶️'; $('#vtts').classList.toggle('on', V.tts);
    clearTimeout(V.tm); if ('speechSynthesis' in window) speechSynthesis.cancel();
    if (!V.play) return;
    var next = function () { if (V.i < V.sc.length - 1) { V.i++; vShow(); } else { V.play = false; S.done[V.id] = 1; A.save(); vShow(); } };
    if (V.tts && 'speechSynthesis' in window) {
      var v = A.malayVoice();
      if (!v) { V.tts = false; $('#vtts').classList.remove('on'); A.alert('Peranti ini tidak mempunyai suara bahasa Melayu atau Indonesia, jadi suara dimatikan supaya tidak disebut dalam loghat Inggeris. Anda boleh pilih suara lain di Profil &gt; Suara pencerita, atau pasang suara Melayu/Indonesia dalam tetapan telefon (Text-to-speech), atau baca teks sahaja.'); V.tm = setTimeout(next, vTime(sc)); return; }
      var u = new SpeechSynthesisUtterance(say(sc.say)); u.voice = v; u.lang = v.lang; u.rate = .85;
      var idx = V.i; u.onend = function () { if (V.play && V.i === idx) V.tm = setTimeout(next, 900); };
      u.onerror = function () { if (V.play && V.i === idx) V.tm = setTimeout(next, vTime(sc)); };
      speechSynthesis.speak(u);
    } else V.tm = setTimeout(next, vTime(sc));
  }
  A.act.video = function (t) {
    var s = CURRICULUM.find(t.getAttribute('data-id')); V.sc = scenes(s); V.i = 0; V.play = true; V.id = s.id;
    $('#vid').classList.add('open'); document.body.classList.add('noscroll'); vShow();
  };
  A.act.vclose = function () { V.play = false; clearTimeout(V.tm); if ('speechSynthesis' in window) speechSynthesis.cancel(); $('#vid').classList.remove('open'); document.body.classList.remove('noscroll'); };
  A.act.vplay = function () { V.play = !V.play; if (V.play && V.i >= V.sc.length - 1) V.i = 0; vShow(); };
  A.act.vnext = function () { if (V.i < V.sc.length - 1) { V.i++; vShow(); } };
  A.act.vprev = function () { if (V.i > 0) { V.i--; vShow(); } };
  A.act.vtts = function () {
    V.tts = !V.tts; if (!V.tts) return vShow();
    if (!('speechSynthesis' in window)) { A.alert('Pelayar ini tidak menyokong suara.'); V.tts = false; return vShow(); }
    var done = false, go = function () { if (!done) { done = true; vShow(); } };
    if (speechSynthesis.getVoices().length) go(); else { speechSynthesis.onvoiceschanged = go; setTimeout(go, 1500); }
  };
  A.act.vjump = function (t, e) { var r = t.getBoundingClientRect(); V.i = Math.min(V.sc.length - 1, Math.floor((e.clientX - r.left) / r.width * V.sc.length)); vShow(); };
  A.stopTimers = function () { A.act.vclose(); if (A.gameStop) A.gameStop(); if (A.examStop) A.examStop(); };

  // ---------- Latihan ----------
  function bestAcc(id, L) { var n = 0, ok = 0; S.log.forEach(function (e) { if (e.s === id && e.L === L && e.src === 'lat') { n++; ok += e.ok ? 1 : 0; } }); return n ? Math.round(ok / n * 100) : null; }
  A.views.latihan = function (id, L, key) {
    if (id === 'main') return runSess(L);
    if (id === 'hasil') return A.latihanResult();
    var y = S.tahun, h = '<h2 class="pt">✏️ Latihan: Tahun ' + y + '</h2><p class="mut">Pilih tahap. Setiap tahap ada <b>50 soalan</b> dan setiap soalan ada jalan kira.</p>' +
      '<div class="card"><b>Bilangan soalan:</b> ' + [10, 20, 30, 50].map(function (n) { return '<button class="chip' + (S.n === n ? ' on' : '') + '" data-act="setn" data-n="' + n + '">' + n + '</button>'; }).join('') + '<div class="lvlhelp"><span class="lvl l1">Mudah</span> asas &amp; kiraan kecil · <span class="lvl l2">Sederhana</span> setara peperiksaan · <span class="lvl l3">Susah</span> KBAT &amp; nombor besar</div></div>';
    h += '<div class="card mixc"><h3>🎲 Campuran semua topik Tahun ' + y + '</h3>' + [1, 2, 3].map(function (l) { return '<button class="lv l' + l + '" data-act="startMix" data-L="' + l + '">' + ['', 'Mudah', 'Sederhana', 'Susah'][l] + '</button>'; }).join('') + '</div>';
    CURRICULUM[y].forEach(function (u) {
      h += '<div class="card unit"><h3>' + u.ico + ' ' + u.t + '</h3>' + u.subs.map(function (s) {
        return '<div class="lrow' + (id === s.id ? ' hl' : '') + '"><div class="ln"><b>' + s.n + '</b><a class="mini" href="#/belajar/' + s.id + '">📖 belajar</a></div><div class="lvs">' + [1, 2, 3].map(function (l) { var b = bestAcc(s.id, l); return '<button class="lv l' + l + '" data-act="start" data-id="' + s.id + '" data-L="' + l + '">' + ['', 'Mudah', 'Sederhana', 'Susah'][l] + (b != null ? '<small>' + b + '%</small>' : '') + '</button>'; }).join('') + '</div></div>';
      }).join('') + '</div>';
    });
    A.render(h);
    if (id) { var el = $('.hl'); if (el) el.scrollIntoView({ block: 'center' }); }
  };
  A.act.setn = function (t) { S.n = +t.getAttribute('data-n'); A.save(); A.route(); };
  A.startSess = function (sess) {
    var key = 'lat|' + (sess.id) + '|' + sess.L;
    var go = function () { S.sess[key] = sess; A.save(); A.go('#/latihan/main/' + key); };
    if (S.sess[key] && S.sess[key].idx > 0) A.confirm('Ada sesi yang belum selesai untuk topik ini. Mula baru dan buang sesi lama?', go, function () { A.go('#/latihan/main/' + key); }); else go();
  };
  A.act.start = function (t) {
    var id = t.getAttribute('data-id'), L = +t.getAttribute('data-L'), items = [];
    for (var i = 0; i < S.n; i++) items.push({ id: id, L: L, i: i });
    A.startSess({ type: 'lat', id: id, L: L, items: items, idx: 0, res: [], t0: Date.now(), y: CURRICULUM.find(id).y });
  };
  A.act.startMix = function (t) {
    var L = +t.getAttribute('data-L'), subs = CURRICULUM.all(S.tahun), items = [], r = U.rng('mix' + Date.now());
    for (var i = 0; i < S.n; i++) { var s = subs[i % subs.length]; items.push({ id: s.id, L: L, i: Math.floor(i / subs.length) + Math.floor(Math.random() * 30) }); }
    items = r.shuf(items);
    A.startSess({ type: 'lat', id: 'mix', L: L, items: items, idx: 0, res: [], t0: Date.now(), y: S.tahun });
  };
  var QT = 0, HINT = false, ANSWERED = false;
  function runSess(key) {
    var s = S.sess[key]; if (!s) return A.go('#/latihan');
    if (s.idx >= s.items.length) return finishSess(key);
    var it = s.items[s.idx], q = A.mkQ(it), sub = CURRICULUM.find(it.id); A.picked = null; HINT = false; ANSWERED = false; QT = Date.now();
    var pct = Math.round(s.idx / s.items.length * 100);
    A.render('<div class="qwrap"><div class="qtop"><button class="btn sm ghost" data-act="pause" data-k="' + key + '">⏸ Jeda</button><span class="lvl l' + it.L + '">' + ['', 'Mudah', 'Sederhana', 'Susah'][it.L] + (q.kbat ? ' · KBAT' : '') + '</span><button class="btn sm ghost" data-act="finish" data-k="' + key + '">🏁 Tamat</button></div>' +
      '<div class="bar"><i style="width:' + pct + '%"></i></div><div class="qmeta">Soalan <b>' + (s.idx + 1) + '</b> / ' + s.items.length + ' · ' + sub.n + '</div>' +
      '<div class="card qcard"><div class="qtext">' + q.q + '</div>' + A.inputHTML(q) + '<div id="hint" class="hintbox"></div><div id="fb"></div>' +
      '<div class="qbtns" id="qb"><button class="btn ghost" data-act="hint" data-k="' + key + '">💡 Petunjuk</button><button class="btn big" data-act="semak" data-k="' + key + '">Semak ✔</button></div></div></div>');
    var inp = $('#ans'); if (inp) inp.focus();
    A.cur = { q: q, it: it, key: key };
  }
  A.act.hint = function () { HINT = true; $('#hint').innerHTML = '💡 ' + A.cur.q.hint; };
  A.act.semak = function (t) {
    if (ANSWERED) return; var c = A.cur, v = A.readAns(c.q);
    if (v === '' || v == null) { $('#fb').innerHTML = '<div class="fb warn">Tulis jawapan dahulu ya.</div>'; return; }
    ANSWERED = true; var r = A.grade(c.q, v), ms = Date.now() - QT, s = S.sess[c.key];
    s.res.push({ ok: r.ok ? 1 : 0, v: String(v), h: HINT ? 1 : 0, ms: ms });
    A.log({ y: c.it.id === 'mix' ? S.tahun : CURRICULUM.find(c.it.id).y, s: c.it.id, L: c.it.L, ok: r.ok ? 1 : 0, ms: ms, h: HINT ? 1 : 0, k: c.q.skill, e: A.errCode(r), i: c.it.i, v: String(v).slice(0, 60), src: s.type === 'saring' ? 'saring' : 'lat' });
    A.sfx(r.ok ? 'ok' : 'no'); s.idx++; A.save();
    var last = s.idx >= s.items.length;
    $('#fb').innerHTML = '<div class="fb ' + (r.ok ? 'good' : 'bad') + '">' + (r.ok ? '🎉 <b>Betul!</b> Syabas!' : '🤔 <b>Belum tepat.</b> ' + (r.msg || 'Jangan risau, lihat jalan kira di bawah dan cuba faham langkahnya.') + A.compare(c.q, v)) + '</div>' + A.working(c.q);
    $$('.mc').forEach(function (b, i) { b.disabled = true; if (c.q.a.t === 'mc' && i === c.q.a.i) b.classList.add('right'); else if (b.classList.contains('sel')) b.classList.add('wrong'); });
    if ($('#ans')) $('#ans').disabled = true;
    $('#qb').innerHTML = '<button class="btn big" data-act="next" data-k="' + c.key + '">' + (last ? 'Lihat keputusan 🏁' : 'Soalan seterusnya ➜') + '</button>';
    $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  A.act.next = function (t) { runSess(t.getAttribute('data-k')); };
  A.act.pause = function () { A.go('#/'); };
  A.act.finish = function (t) { var k = t.getAttribute('data-k'); A.confirm('Tamatkan latihan dan lihat keputusan setakat ini?', function () { S.sess[k].items = S.sess[k].items.slice(0, S.sess[k].idx); finishSess(k); }); };
  function finishSess(key) {
    var s = S.sess[key]; if (!s) return A.go('#/latihan');
    if (s.type === 'saring') return A.finishSaring(key);
    if (!s.res.length) { delete S.sess[key]; A.save(); return A.go('#/latihan'); }
    var ok = s.res.filter(function (r) { return r.ok; }).length, n = s.res.length, pct = Math.round(ok / n * 100);
    S.last = { path: s.path, id: s.id, L: s.L, ok: ok, n: n, pct: pct, items: s.items.slice(0, n), res: s.res, y: s.y, ms: s.res.reduce(function (a, r) { return a + r.ms; }, 0) };
    delete S.sess[key]; A.save(); A.sfx(pct >= 60 ? 'win' : 'no'); A.latihanResult();
  }
  A.latihanResult = function () {
    var r = S.last; if (!r) return A.go('#/latihan');
    var stars = r.pct >= 90 ? 3 : r.pct >= 70 ? 2 : r.pct >= 40 ? 1 : 0, sub = r.id === 'mix' ? null : CURRICULUM.find(r.id);
    var msg = r.pct >= 80 ? 'Hebat! Anda sudah menguasai tahap ini.' : r.pct >= 60 ? 'Baik! Sedikit lagi. Ulang soalan yang salah.' : 'Jangan putus asa! Belajar semula penerangan dahulu, kemudian cuba tahap Mudah.';
    var h = '<div class="card result"><div class="stars">' + '⭐'.repeat(stars) + '☆'.repeat(3 - stars) + '</div><h2>' + r.ok + ' / ' + r.n + ' betul (' + r.pct + '%)</h2><p>' + msg + '</p><p class="mut">Masa: ' + Math.round(r.ms / 1000) + ' saat</p><div class="cta">';
    if (sub) { h += '<a class="btn" href="#/belajar/' + sub.id + '">📖 Belajar semula</a>'; if (r.pct >= 80 && r.L < 3) h += '<button class="btn ok" data-act="start" data-id="' + sub.id + '" data-L="' + (r.L + 1) + '">Tahap seterusnya ➜</button>'; h += '<button class="btn ghost" data-act="start" data-id="' + sub.id + '" data-L="' + r.L + '">🔁 Ulang</button>'; }
    else h += '<button class="btn ghost" data-act="startMix" data-L="' + r.L + '">🔁 Ulang campuran</button>';
    h += '<a class="btn ghost" href="#/laluan">🧭 Laluan saya</a><a class="btn ghost" href="#/analisis">📊 Analisis</a></div></div><h3>Semakan jawapan</h3>';
    r.items.forEach(function (it, i) { var q = A.mkQ(it), rs = r.res[i]; h += '<details class="rv ' + (rs.ok ? 'good' : 'bad') + '"><summary>' + (rs.ok ? '✅' : '❌') + ' Soalan ' + (i + 1) + ' · jawapan anda: <b>' + (q.a.t === 'mc' ? q.mc[+rs.v] : A.plain(rs.v)) + '</b></summary><div class="qtext">' + q.q + '</div>' + A.working(q) + '</details>'; });
    A.render(h); history.replaceState(null, '', '#/latihan/hasil');
  };
  window.addEventListener('hashchange', A.route);
})();
