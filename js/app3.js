/* app3.js - Ujian Saringan (diagnostik) + Laluan Belajar Peribadi */
(function () {
  var A = window.A, S = A.S, $ = A.$;
  var LVN = ['', 'Mudah', 'Sederhana', 'Susah'];
  var pc = function (a, b) { return b ? Math.round(a / b * 100) : null; };
  var cls = function (p) { return p == null ? '' : p < 50 ? 'r' : p < 70 ? 'a' : 'g'; };

  // ---------- penguasaan ----------
  function mastery(id, L) { // 10 percubaan terakhir tahap L (latihan sahaja)
    var a = S.log.filter(function (e) { return e.s === id && e.L === L && e.src === 'lat'; }).slice(-10);
    if (a.length < 5) return { n: a.length, acc: null, ok: false };
    var acc = pc(a.filter(function (e) { return e.ok; }).length, a.length); return { n: a.length, acc: acc, ok: acc >= 80 };
  }
  function attempts(id, L) { return S.log.filter(function (e) { return e.s === id && e.L === L && e.src === 'lat'; }).length; }
  function stepOf(s) { // langkah seterusnya untuk satu subtopik
    if (!S.done[s.id]) return { k: 'belajar', txt: 'Tonton video dan baca penerangan', L: 0 };
    if (!mastery(s.id, 1).ok) return { k: 'lat', txt: 'Latihan tahap Mudah (cuba capai 80%)', L: 1 };
    if (!mastery(s.id, 2).ok) return { k: 'lat', txt: 'Latihan tahap Sederhana (cuba capai 80%)', L: 2 };
    return { k: 'siap', txt: 'Selesai', L: 0 };
  }
  // ---------- saringan ----------
  A.views.saring = function (x) {
    if (x === 'hasil') return result();
    var y = S.tahun, n = 0;
    CURRICULUM[y].forEach(function () { n++; });
    var total = diagItems(y, 1).length;
    A.render('<h2 class="pt">🧪 Ujian Saringan</h2><div class="card"><p>Ujian pendek <b>' + total + ' soalan</b> untuk tahu <b>di mana anda berada</b>. Ia merangkumi topik Tahun ' + y + (y > 1 ? ' dan asas daripada tahun sebelumnya' : '') + '.</p><ul class="rules"><li>Tiada markah gagal. Ini bukan peperiksaan.</li><li>Jawab sedaya upaya. Jika tidak tahu, cuba juga.</li><li>Selepas itu, laman akan menyusun <b>laluan belajar</b> khas untuk anda.</li></ul>' + (S.diag ? '<p class="mut">Saringan terakhir: ' + new Date(S.diag.date).toLocaleDateString('ms-MY') + ' (Tahun ' + S.diag.y + ')</p>' : '') + '<div class="cta"><button class="btn big" data-act="saringStart">▶️ Mula saringan</button>' + (S.diag ? '<a class="btn ghost" href="#/saring/hasil">Lihat keputusan lalu</a>' : '') + '<a class="btn ghost" href="#/laluan">🧭 Laluan saya</a></div></div>');
  };
  function diagItems(y, seed) {
    var out = [], rnd = seed || Math.floor(Math.random() * 1e6);
    function pick(yr, ui, L, k) { var u = CURRICULUM[yr][ui], s = u.subs[(rnd + k + ui * 7) % u.subs.length]; out.push({ id: s.id, L: L, i: 200 + ((rnd + k * 13) % 40) }); }
    CURRICULUM[y].forEach(function (u, ui) { pick(y, ui, y === 1 ? 1 : 2, 1); });
    if (y === 1) { [0, 1, 2].forEach(function (ui) { pick(1, ui, 2, 5); }); }
    if (y >= 2) CURRICULUM[y - 1].forEach(function (u, ui) { pick(y - 1, ui, 1, 3); });
    if (y >= 3) [0, 1].forEach(function (ui) { pick(y - 2, ui, 1, 4); });
    return out;
  }
  A.act.saringStart = function () {
    var items = diagItems(S.tahun), key = 'lat|saring|1';
    var go = function () { S.sess[key] = { type: 'saring', id: 'saring', L: 1, items: items, idx: 0, res: [], t0: Date.now(), y: S.tahun }; A.save(); A.go('#/latihan/main/' + key); };
    if (S.sess[key] && S.sess[key].idx > 0) A.confirm('Ada saringan yang belum selesai. Mula baru?', go, function () { A.go('#/latihan/main/' + key); }); else go();
  };
  A.finishSaring = function (key) {
    var s = S.sess[key]; if (!s || !s.res.length) { delete S.sess[key]; A.save(); return A.go('#/saring'); }
    var rs = s.res.map(function (r, i) { var sub = CURRICULUM.find(s.items[i].id); return { id: sub.id, y: sub.y, u: sub.ui, L: s.items[i].L, ok: r.ok, v: r.v, i: s.items[i].i }; });
    S.diag = { date: Date.now(), y: s.y, rs: rs }; delete S.sess[key]; A.save(); A.sfx('win'); A.go('#/saring/hasil');
  };
  function result() {
    var D = S.diag; if (!D) return A.go('#/saring');
    var by = {}; D.rs.forEach(function (r) { var o = by[r.y] || (by[r.y] = { n: 0, ok: 0, u: {} }); o.n++; o.ok += r.ok; var k = r.u, uu = o.u[k] || (o.u[k] = { n: 0, ok: 0 }); uu.n++; uu.ok += r.ok; });
    var years = Object.keys(by).map(Number).sort(function (a, b) { return a - b; }), h = '<h2 class="pt">🧪 Keputusan Saringan</h2>', gapY = null;
    years.forEach(function (yr) { var o = by[yr], p = pc(o.ok, o.n); if (yr < D.y && p < 60 && gapY == null) gapY = yr; });
    var tot = D.rs.reduce(function (a, r) { return a + r.ok; }, 0), pt = pc(tot, D.rs.length);
    var msg = gapY ? 'Asas daripada <b>Tahun ' + gapY + '</b> belum kukuh. Laluan anda akan <b>bermula dari asas itu</b>, kemudian naik ke Tahun ' + D.y + '. Ini cara paling cepat untuk menjadi kuat.' : pt >= 75 ? 'Asas anda kukuh. Fokus pada topik berwarna merah di bawah, kemudian cabar diri dengan tahap Sederhana dan Susah.' : 'Beberapa topik Tahun ' + D.y + ' perlu diperkukuh. Ikut laluan belajar di bawah, sedikit demi sedikit.';
    h += '<div class="card result"><div class="stars">' + (pt >= 75 ? '🌟' : pt >= 50 ? '⭐' : '🌱') + '</div><h2>' + tot + ' / ' + D.rs.length + ' betul</h2><p>' + msg + '</p><div class="cta"><a class="btn big" href="#/laluan">🧭 Mulakan laluan saya</a></div></div>';
    years.slice().reverse().forEach(function (yr) {
      var o = by[yr]; h += '<div class="card"><h3>Tahun ' + yr + (yr === D.y ? ' <small class="mut">(tahun semasa)</small>' : ' <small class="mut">(asas)</small>') + '</h3>' + Object.keys(o.u).map(function (k) { var u = o.u[k], p = pc(u.ok, u.n), name = CURRICULUM[yr][k].t; return '<div class="prow"><span>' + name + '</span><div class="bar ' + (p < 50 ? 'r' : p < 70 ? 'a' : 'g') + '"><i style="width:' + (p || 0) + '%"></i></div><b>' + (p === 100 ? '✅' : p === 0 ? '❌' : '➖') + ' ' + u.ok + '/' + u.n + '</b></div>'; }).join('') + '</div>';
    });
    h += reviewHTML(D) + '<p class="mut">Setiap unit hanya diuji dengan 1–2 soalan, jadi ini ialah petunjuk awal. Laluan dan analisis akan menjadi lebih tepat apabila anda berlatih.</p>'; A.render(h);
  }

  function reviewHTML(D) {
    var h = '<h3>Semakan dan penerangan setiap soalan</h3><p class="mut">Buka setiap soalan untuk melihat jalan kira penuh. Untuk soalan yang salah, ada penerangan mengapa jawapan anda tidak tepat dan apa yang perlu dipelajari.</p>';
    D.rs.forEach(function (r, n) {
      if (r.i == null) return; var sub = CURRICULUM.find(r.id), q = A.mkQ({ id: r.id, L: r.L, i: r.i }), L = LESSONS[sub.k], g = r.ok ? null : A.grade(q, r.v);
      h += '<details class="rv ' + (r.ok ? 'good' : 'bad') + '"><summary>' + (r.ok ? '✅' : '❌') + ' Soalan ' + (n + 1) + ' · Tahun ' + r.y + ' · ' + sub.n + '</summary><div class="qtext">' + q.q + '</div>' +
        (r.ok ? '<div class="fb good">Betul! Jawapan anda: <b>' + A.mine(q, r.v) + '</b>. Baca jalan kira untuk pastikan anda faham mengapa ia betul.</div>' : '<div class="fb bad"><b>Mengapa jawapan anda tidak tepat?</b><br>' + (g.msg ? g.msg + '<br>' : '') + 'Jawapan anda: <b>' + (r.v === '' ? 'tidak dijawab' : A.mine(q, r.v)) + '</b>. Jawapan betul: <b>' + U.ansText(q) + '</b>.<br><b>Kesilapan lazim topik ini:</b> ' + L.silap + '<br><b>Tip:</b> ' + L.tip + '</div>') +
        A.working(q) + (r.ok ? '' : '<a class="btn sm" href="#/belajar/' + sub.id + '">📖 Belajar topik ini</a> <button class="btn sm ok" data-act="pathq" data-id="' + sub.id + '" data-L="1">✏️ Cuba 5 soalan</button>') + '</details>';
    });
    return h;
  }
  function whyHTML(x) {
    if (!S.diag) return ''; var ws = S.diag.rs.filter(function (r) { return r.id === x.s.id && !r.ok && r.i != null; }); if (!ws.length) return '';
    var r = ws[0], q = A.mkQ({ id: r.id, L: r.L, i: r.i });
    return '<details class="rv bad"><summary>🔎 Mengapa topik ini dipilih?</summary><p>Dalam ujian saringan, anda tersilap soalan ini:</p><div class="qtext">' + q.q + '</div><div class="fb bad">Jawapan anda: <b>' + (r.v === '' ? 'tidak dijawab' : A.mine(q, r.v)) + '</b>. Jawapan betul: <b>' + U.ansText(q) + '</b>.</div>' + A.working(q) + '</details>';
  }

  // ---------- laluan ----------
  function buildPath() {
    var y = S.tahun, seen = {}, list = [], add = function (s, why) { if (s && !seen[s.id]) { seen[s.id] = 1; list.push({ s: s, why: why }); } };
    if (S.diag && S.diag.y === y) {
      var wrong = S.diag.rs.filter(function (r) { return !r.ok; }).sort(function (a, b) { return a.y - b.y || a.u - b.u; });
      wrong.forEach(function (r) { add(CURRICULUM.find(r.id), 'Saringan: soalan salah'); });
      wrong.forEach(function (r) { CURRICULUM[r.y][r.u].subs.forEach(function (s) { add(s, 'Dalam unit yang lemah'); }); });
    }
    var m = A.stats(function (e) { return true; }), wk = [];
    Object.keys(m).forEach(function (id) { var o = m[id]; if (o.n >= 3 && pc(o.ok, o.n) < 70) wk.push({ id: id, p: pc(o.ok, o.n) }); });
    wk.sort(function (a, b) { return a.p - b.p; }).forEach(function (w) { add(CURRICULUM.find(w.id), 'Ketepatan rendah (' + w.p + '%)'); });
    CURRICULUM.all(y).forEach(function (s) { add(s, 'Mengikut urutan Tahun ' + y); });
    return list.map(function (x) { x.step = stepOf(x.s); return x; });
  }
  A.pathStats = function () { var p = buildPath(); return { all: p, todo: p.filter(function (x) { return x.step.k !== 'siap'; }), done: p.filter(function (x) { return x.step.k === 'siap'; }) }; };
  function stepsHTML(x) {
    var s = x.s, d = !!S.done[s.id], m1 = mastery(s.id, 1), m2 = mastery(s.id, 2);
    var row = function (ok, t, b) { return '<div class="mstep' + (ok ? ' ok' : '') + '"><span>' + (ok ? '✅' : '⬜') + ' ' + t + '</span>' + (ok ? '' : b || '') + '</div>'; };
    return row(d, '1. Belajar: video dan penerangan', '<a class="btn sm" href="#/belajar/' + s.id + '">📖 Belajar</a>') +
      row(m1.ok, '2. Latihan Mudah ' + (m1.acc != null ? '(' + m1.acc + '%)' : '(5 soalan)'), '<button class="btn sm ok" data-act="pathq" data-id="' + s.id + '" data-L="1">✏️ Cuba 5 soalan</button>') +
      row(m2.ok, '3. Latihan Sederhana ' + (m2.acc != null ? '(' + m2.acc + '%)' : '(5 soalan)'), '<button class="btn sm ok" data-act="pathq" data-id="' + s.id + '" data-L="2">✏️ Cuba 5 soalan</button>');
  }
  A.act.pathq = function (t) {
    var id = t.getAttribute('data-id'), L = +t.getAttribute('data-L'), off = attempts(id, L), items = [];
    for (var i = 0; i < 5; i++) items.push({ id: id, L: L, i: off + i });
    A.startSess({ type: 'lat', id: id, L: L, items: items, idx: 0, res: [], t0: Date.now(), y: CURRICULUM.find(id).y, path: 1 });
  };
  A.views.laluan = function () {
    var P = A.pathStats(), y = S.tahun, h = '<h2 class="pt">🧭 Laluan Belajar Saya</h2><p class="mut">Tahun ' + y + ' · ' + P.done.length + ' / ' + P.all.length + ' topik selesai</p><div class="bar"><i style="width:' + pc(P.done.length, P.all.length) + '%"></i></div>';
    if (!S.diag || S.diag.y !== y) h += '<div class="card resume"><b>Belum buat saringan.</b> Ujian pendek ini membantu laman tahu di mana anda perlu mula.<div class="cta"><a class="btn" href="#/saring">🧪 Buat saringan</a></div></div>';
    if (!P.todo.length) h += '<div class="card result"><div class="stars">🏆</div><h2>Hebat! Semua topik Tahun ' + y + ' selesai.</h2><p>Cuba tahap Susah atau kertas UPSA/UASA.</p><div class="cta"><a class="btn" href="#/upsa">📝 UPSA/UASA</a></div></div>';
    else {
      var x = P.todo[0];
      h += '<div class="card mission"><span class="crumb">🎯 Misi hari ini · ' + x.why + '</span><h3>' + x.s.n + '</h3><small class="mut">Tahun ' + x.s.y + ' · ' + x.s.unit + '</small><div class="msteps">' + stepsHTML(x) + '</div>' + whyHTML(x) + '<p class="mut">Kenapa tiga langkah? Video menerangkan konsep, tahap Mudah memastikan anda faham asas, dan tahap Sederhana menyediakan anda untuk soalan peperiksaan. Selesaikan langkah ini, dan topik seterusnya akan dibuka. 10–15 minit sudah cukup.</p></div>';
      h += '<h3>Seterusnya</h3>' + P.todo.slice(1, 8).map(function (z, i) { return '<div class="card pnext"><b>' + (i + 2) + '. ' + z.s.n + '</b><small class="mut"> Tahun ' + z.s.y + ' · ' + z.why + '</small><div>' + z.step.txt + '</div></div>'; }).join('');
      if (P.todo.length > 8) h += '<p class="mut">…dan ' + (P.todo.length - 8) + ' topik lagi.</p>';
    }
    if (P.done.length) h += '<details class="rv good"><summary>✅ Topik selesai (' + P.done.length + ')</summary>' + P.done.map(function (z) { return '<div>• ' + z.s.n + '</div>'; }).join('') + '</details>';
    h += '<p class="mut">Topik dianggap <b>selesai</b> apabila video sudah ditonton dan 80% betul pada tahap Mudah dan Sederhana (10 percubaan terakhir, sekurang-kurangnya 5 soalan).</p>';
    A.render(h);
  };
  A.missionCard = function () {
    var P = A.pathStats(), x = P.todo[0]; if (!x) return '';
    return '<div class="card mission"><span class="crumb">🎯 Misi hari ini</span><h3>' + x.s.n + '</h3><div>' + x.step.txt + '</div><div class="cta"><a class="btn big" href="#/laluan">🧭 Buka laluan</a>' + ((!S.diag || S.diag.y !== S.tahun) ? '<a class="btn ghost" href="#/saring">🧪 Buat saringan dahulu</a>' : '') + '</div></div>';
  };
})();
