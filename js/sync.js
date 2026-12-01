/* sync.js - simpan jawapan murid ke pangkalan data kelas (Supabase) + Ruang Guru dalam talian */
(function () {
  var A = window.A, S = A.S, $ = A.$;
  var CFG = A.CFG = { url: 'https://pqydwortuesdwaklnyeg.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBxeWR3b3J0dWVzZHdha2xueWVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQyNzYzNjksImV4cCI6MjEwOTg1MjM2OX0.lFobWI0K2HfIaXkgfzN9xUhys94-21ybv19kS3tAgG8' };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var pc = function (a, b) { return b ? Math.round(a / b * 100) : null; };
  var cls = function (p) { return p == null ? '' : p < 50 ? 'r' : p < 70 ? 'a' : 'g'; };
  var NETERR = 'Tidak dapat menyambung ke pangkalan data. Semak sambungan internet. (Dalam artifak Claude, sambungan keluar disekat; ia berfungsi apabila laman dibuka di GitHub Pages.)';
  function rpc(fn, body) {
    return fetch(CFG.url + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: CFG.key, Authorization: 'Bearer ' + CFG.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); }).then(function (j) { if (j && j.code && j.message) throw new Error(j.message); return j; });
  }
  S.sync = S.sync || { t: 0 };

  // ---------- hantar ----------
  var busy = false, tm = null;
  A.syncNow = function () {
    if (S.sekolah !== 'sk' || !S.kod || !S.nama || busy) return Promise.resolve(null);
    busy = true; var t0 = S.sync.t || 0, rows = S.log.filter(function (e) { return e.t >= t0 && e.s; }).slice(0, 500);
    var rek = rows.map(function (e) { return { t: e.t, y: e.y, s: e.s, l: e.L, ok: e.ok ? 1 : 0, ms: e.ms || 0, h: e.h ? 1 : 0, k: e.k, e: e.e, src: e.src, i: e.i == null ? -1 : e.i, v: e.v, xk: e.xk }; });
    var ex = {}; for (var k in S.ex) ex[k] = S.ex[k];
    return rpc('mtk_hantar', { p_kod: S.kod, p_murid: S.nama, p_kelas: S.kelas || '', p_tahun: S.tahun, p_xp: S.xp, p_ex: ex, p_diag: S.diag || null, p_sifir: S.sifirStat || null, p_rek: rek })
      .then(function (j) {
        busy = false;
        if (!j || !j.ok) { S.sync.ok = false; S.sync.msg = (j && j.m) || 'Gagal menghantar.'; A.save(); return j; }
        if (rows.length) S.sync.t = rows[rows.length - 1].t;
        S.sync.ok = true; S.sync.msg = ''; S.sync.at = Date.now(); A.save();
        if (S.log.filter(function (e) { return e.t > S.sync.t; }).length) A.syncSoon(500);
        return j;
      }).catch(function () { busy = false; S.sync.ok = false; S.sync.msg = NETERR; A.save(); return null; });
  };
  A.syncSoon = function (ms) { if (S.sekolah !== 'sk' || !S.kod) return; clearTimeout(tm); tm = setTimeout(A.syncNow, ms || 6000); };
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && S.kod) A.syncNow(); });

  // ---------- profil: sambung ke kelas ----------
  var prof = A.views.profil;
  A.views.profil = function () {
    prof();
    var st = S.sync || {}, sk = S.sekolah === 'sk', h = '<div class="card"><h3>🏫 Sekolah</h3><p>Adakah anda murid <b>SK Langkawi</b>?</p><div class="cta"><button class="btn' + (sk ? '' : ' ghost') + '" data-act="setSek" data-v="sk">Ya, murid SK Langkawi</button><button class="btn' + (S.sekolah === 'lain' ? '' : ' ghost') + '" data-act="setSek" data-v="lain">Bukan murid SK Langkawi</button></div></div>' +
      (!sk ? '<div class="card"><p class="mut">' + (S.sekolah === 'lain' ? 'Data anda hanya disimpan pada peranti ini dan <b>tidak dihantar kepada sesiapa</b>. Anda masih boleh menggunakan semua ciri laman ini dengan percuma.' : 'Sila pilih di atas. Hanya murid SK Langkawi boleh menghantar jawapan kepada guru.') + '</p></div>' : '<div class="card"><h3>👩‍🏫 Hantar jawapan kepada guru</h3>' +
      (S.kod ? '<p>Disambung ke kelas <b>' + esc(S.kod) + '</b> sebagai <b>' + esc(S.nama) + '</b>.</p><p class="' + (st.ok === false ? 'fb bad' : 'fb good') + '">' + (st.ok === false ? '⚠️ ' + esc(st.msg) : st.at ? '✅ Disegerak ' + new Date(st.at).toLocaleString('ms-MY') : '⏳ Menunggu jawapan pertama.') + '</p><div class="cta"><button class="btn" data-act="syncNow">🔄 Hantar sekarang</button><button class="btn ghost" data-act="kelasPutus">Putuskan sambungan</button></div>'
        : '<p>Cikgu akan beri <b>kod kelas</b>. Masukkan kod itu dan nama anda supaya cikgu boleh melihat jawapan dan membantu anda.</p><label>Kod kelas<br><input id="kk" placeholder="cth. 4BESTARI"></label><div class="cta"><button class="btn" data-act="kelasSambung">Sambung ke kelas</button></div>') +
      '<p class="mut"><small>Yang dihantar kepada guru: nama, kelas, soalan yang dijawab, jawapan anda, markah dan masa. Jika ada murid sama nama dalam kelas, tambah nombor giliran pada nama (cth. <i>Aina 12</i>). Jawapan hanya dilihat oleh guru yang ada kata laluan.</small></p></div>');
    $('#app').insertAdjacentHTML('beforeend', h);
  };
  A.act.setSek = function (t) {
    var v = t.getAttribute('data-v');
    var apply = function () { S.sekolah = v; if (v !== 'sk') { S.kod = ''; } A.save(); A.route(); };
    if (v === 'lain' && S.kod) A.confirm('Anda akan diputuskan daripada kelas ' + esc(S.kod) + ' dan jawapan baharu tidak dihantar lagi. Teruskan?', apply); else apply();
  };
  A.act.sekYa = function () { S.sekolah = 'sk'; A.save(); A.go('#/profil'); A.route(); };
  A.act.sekTidak = function () { S.sekolah = 'lain'; A.save(); };
  A.act.kelasSambung = function () {
    if (S.sekolah !== 'sk') return A.alert('Hanya murid SK Langkawi boleh menyambung ke kelas.');
    var kod = ($('#kk').value || '').trim().toUpperCase(), nm = ($('#pn').value || S.nama || '').trim();
    if (!nm) return A.alert('Sila isi <b>nama</b> anda di atas dan tekan Simpan dahulu.');
    if (!kod) return A.alert('Sila isi kod kelas.');
    S.nama = nm.slice(0, 40); S.kelas = ($('#pk').value || S.kelas || '').trim().slice(0, 20); S.kod = kod; S.sync = { t: 0 }; A.save();
    A.syncNow().then(function (j) {
      if (j && j.ok) { A.alert('Berjaya disambung ke kelas ' + esc(kod) + '. Semua jawapan lama anda turut dihantar.'); A.route(); }
      else { var m = (j && j.m) || (S.sync && S.sync.msg) || NETERR; S.kod = ''; A.save(); A.alert(esc(m)); }
    });
  };
  A.act.syncNow = function () { A.syncNow().then(function () { A.route(); }); };
  A.act.kelasPutus = function () { A.confirm('Putuskan sambungan? Jawapan baharu tidak lagi dihantar kepada guru (data lama kekal pada guru).', function () { S.kod = ''; A.save(); A.route(); }); };

  // ---------- soalan pilihan sekolah (kali pertama) ----------
  window.addEventListener('load', function () {
    setTimeout(function () { if (S.sekolah == null && !document.getElementById('dlg').classList.contains('open')) A.dlg('<b>Adakah anda murid SK Langkawi?</b><br><small>Hanya murid SK Langkawi boleh menghantar jawapan kepada guru. Jika bukan, semua data kekal pada peranti anda sahaja.</small>', [['Ya, murid SK Langkawi', A.act.sekYa], ['Bukan murid SK Langkawi', A.act.sekTidak, 'ghost']]); }, 600);
  });

  // ---------- Ruang Guru ----------
  var GURU = [], CRED = null, NAMA = '';
  function rowsToLog(rek, nm) { return rek.filter(function (r) { return r[0] === nm; }).map(function (r) { return { t: r[1], y: r[2], s: r[3], L: r[4], ok: r[5], ms: r[6], h: r[7], k: r[8], e: r[9], src: r[10], i: r[11], v: r[12], xk: r[13] }; }); }
  A.views.guru = function (yy) {
    var y = +yy || S.tahun;
    A.render('<h2 class="pt">👩‍🏫 Ruang Guru</h2><div class="card"><h3>Kelas dalam talian</h3><p class="mut">Murid yang menyambung dengan kod kelas akan menghantar jawapan secara automatik.</p><label>Kod kelas<br><input id="gk" value="' + esc(CRED ? CRED.kod : '') + '" placeholder="cth. 4BESTARI"></label><label>Kata laluan guru<br><input id="gp" type="password" value="' + esc(CRED ? CRED.pass : '') + '"></label><div class="cta"><button class="btn big" data-act="guruMuat">📥 Muat data kelas</button></div>' +
      '<details class="rv"><summary>➕ Cipta kelas baharu (sekali sahaja)</summary><label>Kod kelas (4–20 huruf/nombor, beri kepada murid)<br><input id="nk" placeholder="cth. 4BESTARI"></label><label>Nama kelas<br><input id="nn" placeholder="cth. 4 Bestari"></label><label>Kata laluan guru (sekurang-kurangnya 6 aksara; <b>jangan hilang</b>)<br><input id="np" type="password"></label><button class="btn ok" data-act="guruCipta">Cipta kelas</button></details></div>' +
      '<div class="card"><h3>Atau gabung fail murid</h3><input type="file" id="gf" accept=".json" multiple></div><div class="yrs">' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<a class="yr' + (n === y ? ' on' : '') + '" href="#/guru/' + n + '">T' + n + '</a>'; }).join('') + '</div><div id="gout"></div>');
    $('#gf').onchange = function (e) { var fs = [].slice.call(e.target.files), left = fs.length; GURU = []; fs.forEach(function (f) { var r = new FileReader(); r.onload = function () { try { var o = JSON.parse(r.result); if (o && o.log) GURU.push({ nama: o.nama || '(tanpa nama)', kelas: o.kelas || '', log: o.log, ex: o.ex || {}, xp: o.xp }); } catch (x) { } if (--left === 0) show(y); }; r.readAsText(f); }); };
    if (GURU.length) show(y);
  };
  A.act.guruCipta = function () {
    var kod = $('#nk').value.trim().toUpperCase(), nama = $('#nn').value.trim(), p = $('#np').value;
    rpc('mtk_daftar', { p_kod: kod, p_nama: nama, p_pass: p }).then(function (j) {
      if (j && j.ok) { $('#gk').value = j.kod; $('#gp').value = p; A.alert('Kelas <b>' + esc(j.kod) + '</b> berjaya dicipta. Beri kod ini kepada murid (Profil → Hantar jawapan kepada guru). Simpan kata laluan guru dengan selamat.'); }
      else A.alert(esc((j && j.m) || 'Gagal.'));
    }).catch(function () { A.alert(esc(NETERR)); });
  };
  A.act.guruMuat = function () {
    var kod = $('#gk').value.trim().toUpperCase(), pass = $('#gp').value;
    rpc('mtk_guru', { p_kod: kod, p_pass: pass }).then(function (j) {
      if (!j || !j.ok) return A.alert(esc((j && j.m) || 'Gagal.'));
      CRED = { kod: kod, pass: pass }; NAMA = j.nama;
      GURU = j.murid.map(function (m) { return { nama: m.murid, kelas: m.kelas, log: rowsToLog(j.rek, m.murid), ex: m.ex || {}, xp: m.xp, diag: m.diag, upd: m.updated_at }; });
      if (!GURU.length) $('#gout').innerHTML = '<div class="card">Kelas ' + esc(j.nama) + ' belum ada murid yang menghantar jawapan.</div>'; else show(+(location.hash.split('/')[2]) || S.tahun);
    }).catch(function () { A.alert(esc(NETERR)); });
  };
  function show(y) {
    var out = $('#gout'); if (!GURU.length) { out.innerHTML = '<div class="card">Tiada data.</div>'; return; }
    var rows = GURU.map(function (o, i) { var ag = A.aggregate(o.log, y); return { i: i, nama: o.nama, kelas: o.kelas, ag: ag, p: pc(ag.ok, ag.n), upd: o.upd }; });
    var by = {}; rows.forEach(function (r) { for (var id in r.ag.by) { var o = r.ag.by[id], x = by[id] || (by[id] = { n: 0, ok: 0, weak: 0, pupils: 0 }); x.n += o.n; x.ok += o.ok; x.pupils++; if (o.n >= 3 && pc(o.ok, o.n) < 60) x.weak++; } });
    var tl = Object.keys(by).map(function (id) { return { s: CURRICULUM.find(id), p: pc(by[id].ok, by[id].n), x: by[id] }; }).sort(function (a, b) { return a.p - b.p; });
    var h = '<div class="card"><h3>' + (NAMA ? esc(NAMA) + ' · ' : '') + 'Murid (' + rows.length + ') · Tahun ' + y + '</h3><p class="mut">Tekan nama murid untuk lihat jawapan sebenar mereka.</p><div class="tblwrap"><table class="jsu"><tr><th>Nama</th><th>Kelas</th><th>Soalan</th><th>% betul</th><th>Terakhir</th></tr>' + rows.map(function (r) { var last = GURU[r.i].log.length ? new Date(Math.max.apply(null, GURU[r.i].log.map(function (e) { return e.t; }))).toLocaleDateString('ms-MY') : '-'; return '<tr><td><a href="#" data-act="gpupil" data-i="' + r.i + '">' + esc(r.nama) + '</a></td><td>' + esc(r.kelas) + '</td><td>' + r.ag.n + '</td><td class="' + cls(r.p) + '">' + (r.p == null ? '-' : r.p + '%') + '</td><td>' + last + '</td></tr>'; }).join('') + '</table></div></div>';
    h += '<div class="card"><h3>Topik paling lemah (kelas): perlu ditekankan</h3>' + (tl.length ? '<div class="tblwrap"><table class="jsu"><tr><th>Topik</th><th>% betul</th><th>Murid lemah</th><th>Soalan</th></tr>' + tl.slice(0, 15).map(function (t) { return '<tr><td>' + t.s.unit + ' › ' + t.s.n + '</td><td class="' + cls(t.p) + '"><b>' + t.p + '%</b></td><td>' + t.x.weak + ' / ' + t.x.pupils + '</td><td>' + t.x.n + '</td></tr>'; }).join('') + '</table></div>' : '<p>Tiada data untuk Tahun ' + y + '.</p>') + '</div>';
    h += '<div class="card noprint"><h3>⬇ Muat turun</h3><p class="mut">CSV boleh dibuka dalam Excel. Untuk PDF, tekan Cetak dan pilih <b>Simpan sebagai PDF</b>.</p><div class="cta"><button class="btn" data-act="gcsvKelas">📄 Rumusan kelas (CSV)</button><button class="btn ghost" data-act="gcsvJawab">📄 Semua jawapan murid (CSV)</button><button class="btn ghost" data-act="gprint">🖨 Cetak / PDF rumusan kelas</button></div></div>';
    if (CRED) h += '<div class="card"><h3>Pengurusan data</h3><p class="mut">Padam data jika murid berpindah atau tahun persekolahan tamat.</p><button class="btn ghost" data-act="gpadamKelas">🗑 Padam seluruh kelas</button></div>';
    out.innerHTML = h;
  }
  var papers = {};
  function qOf(e) {
    if (e.xk && e.i >= 0) { var p = e.xk.split('|'); var k = e.xk; var P = papers[k] || (papers[k] = EXAM.build(+p[1], p[2], +p[3])); return P.items[e.i] ? P.items[e.i].q : null; }
    if (/^t\d/.test(e.s) && e.i != null && e.i >= 0 && e.L) return A.mkQ({ id: e.s, L: e.L, i: e.i });
    return null;
  }
  A.act.gpupil = function (t) {
    var o = GURU[+t.getAttribute('data-i')], ag = A.aggregate(o.log, 0), ents = o.log.filter(function (e) { return e.v != null && (e.xk || (e.i != null && e.i >= 0)); }).sort(function (a, b) { return b.t - a.t; }).slice(0, 150);
    var weak = Object.keys(ag.by).map(function (id) { var x = ag.by[id]; return { s: CURRICULUM.find(id), p: pc(x.ok, x.n), n: x.n }; }).filter(function (w) { return w.n >= 3 && w.p < 70; }).sort(function (a, b) { return a.p - b.p; }).slice(0, 8);
    var h = '<a class="back" href="#" data-act="gback">← Senarai murid</a><h2>' + esc(o.nama) + ' <small class="mut">' + esc(o.kelas) + '</small></h2><div class="card"><div class="kpis"><div><b>' + ag.n + '</b><small>soalan</small></div><div><b class="' + cls(pc(ag.ok, ag.n)) + '">' + (pc(ag.ok, ag.n) == null ? '-' : pc(ag.ok, ag.n) + '%') + '</b><small>betul</small></div><div><b>' + (o.xp || 0) + '</b><small>mata</small></div></div></div>';
    h += '<div class="card"><h3>Topik lemah murid ini</h3>' + (weak.length ? weak.map(function (w) { return '<div class="prow"><span>Tahun ' + w.s.y + ' · ' + w.s.n + '</span><div class="bar ' + cls(w.p) + '"><i style="width:' + w.p + '%"></i></div><b>' + w.p + '%</b></div>'; }).join('') : '<p class="mut">Tiada topik lemah yang jelas (perlukan sekurang-kurangnya 3 soalan setiap topik).</p>') + '</div>';
    var exs = Object.keys(o.ex || {}).map(function (k) { return o.ex[k]; });
    if (exs.length) h += '<div class="card"><h3>UPSA / UASA</h3><div class="tblwrap"><table class="jsu"><tr><th>Tahun</th><th>Jenis</th><th>Set</th><th>Markah</th></tr>' + exs.map(function (r) { return '<tr><td>' + r.y + '</td><td>' + r.jenis + '</td><td>' + r.set + '</td><td>' + r.score + '/' + r.total + '</td></tr>'; }).join('') + '</table></div></div>';
    h += '<h3>Jawapan murid (150 terkini)</h3><div class="cta"><button class="btn sm ghost" data-act="gfilter" data-f="all">Semua</button><button class="btn sm ghost" data-act="gfilter" data-f="bad">Salah sahaja</button></div><div id="gans">';
    ents.forEach(function (e) {
      var q; try { q = qOf(e); } catch (x) { q = null; } if (!q) return; var sub = CURRICULUM.find(e.s), nm = sub ? sub.n : e.s;
      h += '<details class="rv ' + (e.ok ? 'good' : 'bad') + '" data-ok="' + (e.ok ? 1 : 0) + '"><summary>' + (e.ok ? '✅' : '❌') + ' ' + new Date(e.t).toLocaleDateString('ms-MY') + ' · ' + esc(nm) + ' · ' + (e.src === 'ex' ? 'UPSA/UASA' : e.src === 'saring' ? 'Saringan' : 'Latihan') + ' · jawapan: <b>' + (e.v === '' ? 'tidak dijawab' : esc(A.mine(q, e.v))) + '</b></summary><div class="qtext">' + q.q + '</div><div class="cmp">Jawapan murid: <b>' + (e.v === '' ? 'tidak dijawab' : esc(A.mine(q, e.v))) + '</b> · Jawapan betul: <b>' + U.ansText(q) + '</b>' + (e.e ? '<br>Jenis silap: ' + esc(e.e) : '') + '</div>' + A.working(q) + '</details>';
    });
    A.render(h + '</div><div class="card noprint"><h3>⬇ Muat turun murid ini</h3><div class="cta"><button class="btn" data-act="gcsvMurid" data-i="' + t.getAttribute('data-i') + '">📄 Jawapan murid (CSV)</button><button class="btn ghost" data-act="gprint">🖨 Cetak / PDF rumusan murid</button></div></div><p class="mut">Hanya soalan yang dijawab selepas kemas kini ini menyimpan jawapan sebenar murid.</p>' + (CRED ? '<div class="card"><button class="btn ghost" data-act="gpadam" data-i="' + t.getAttribute('data-i') + '">🗑 Padam data murid ini</button></div>' : ''));
  };

  function csvCell(v) { v = v == null ? '' : String(v); return /[",\n;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function csvSave(name, rows) {
    var txt = '﻿' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
    var url = URL.createObjectURL(new Blob([txt], { type: 'text/csv;charset=utf-8' })), a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
  }
  function fname(x) { return String(x || 'kelas').replace(/[^A-Za-z0-9-]+/g, '_'); }
  function answerRows(o) {
    var out = [];
    o.log.filter(function (e) { return e.v != null && (e.xk || (e.i != null && e.i >= 0)); }).sort(function (a, b) { return a.t - b.t; }).forEach(function (e) {
      var q; try { q = qOf(e); } catch (x) { q = null; } if (!q) return; var sub = CURRICULUM.find(e.s);
      var ans = e.v === '' ? 'tidak dijawab' : A.plain(A.mine(q, e.v)), tepat = ''; try { tepat = A.plain(U.ansText(q)); } catch (x) { }
      out.push([o.nama, o.kelas, new Date(e.t).toLocaleDateString('ms-MY'), 'Tahun ' + (sub ? sub.y : e.y), sub ? sub.unit + ' > ' + sub.n : e.s, e.src === 'ex' ? 'UPSA/UASA' : e.src === 'saring' ? 'Saringan' : 'Latihan', e.ok ? 'Betul' : 'Salah', ans, tepat]);
    }); return out;
  }
  var AH = ['Nama', 'Kelas', 'Tarikh', 'Tahun', 'Topik', 'Sumber', 'Keputusan', 'Jawapan murid', 'Jawapan betul'];
  A.act.gcsvKelas = function () {
    var rows = [['Nama', 'Kelas', 'Soalan dijawab', 'Betul', '% betul', 'Topik lemah (kurang 60%)', 'UPSA/UASA', 'Aktiviti terakhir']];
    GURU.forEach(function (o) {
      var ag = A.aggregate(o.log, 0), weak = Object.keys(ag.by).map(function (id) { var x = ag.by[id]; return { s: CURRICULUM.find(id), p: pc(x.ok, x.n), n: x.n }; }).filter(function (w) { return w.s && w.n >= 3 && w.p < 60; }).sort(function (a, b) { return a.p - b.p; }).slice(0, 5).map(function (w) { return 'T' + w.s.y + ' ' + w.s.n + ' (' + w.p + '%)'; }).join('; ');
      var ex = Object.keys(o.ex || {}).map(function (k) { var r = o.ex[k]; return 'T' + r.y + ' ' + r.jenis + ' set ' + r.set + ': ' + r.score + '/' + r.total; }).join('; ');
      var last = o.log.length ? new Date(Math.max.apply(null, o.log.map(function (e) { return e.t; }))).toLocaleDateString('ms-MY') : '';
      rows.push([o.nama, o.kelas, ag.n, ag.ok, pc(ag.ok, ag.n) == null ? '' : pc(ag.ok, ag.n), weak, ex, last]);
    });
    csvSave('rumusan_' + fname(CRED && CRED.kod) + '.csv', rows);
  };
  A.act.gcsvJawab = function () { var rows = [AH]; GURU.forEach(function (o) { rows = rows.concat(answerRows(o)); }); csvSave('jawapan_' + fname(CRED && CRED.kod) + '.csv', rows); };
  A.act.gcsvMurid = function (t) { var o = GURU[+t.getAttribute('data-i')]; csvSave('jawapan_' + fname(o.nama) + '.csv', [AH].concat(answerRows(o))); };
  A.act.gprint = function () { window.print(); };
  A.act.gback = function () { A.route(); };
  A.act.gfilter = function (t) { var f = t.getAttribute('data-f'); [].forEach.call(document.querySelectorAll('#gans details'), function (d) { d.style.display = (f === 'bad' && d.getAttribute('data-ok') === '1') ? 'none' : ''; }); };
  A.act.gpadam = function (t) { var o = GURU[+t.getAttribute('data-i')]; A.confirm('Padam semua data ' + esc(o.nama) + ' daripada pangkalan data? Tindakan ini tidak boleh dibatalkan.', function () { rpc('mtk_guru_padam', { p_kod: CRED.kod, p_pass: CRED.pass, p_murid: o.nama }).then(function (j) { if (j && j.ok) { GURU.splice(+t.getAttribute('data-i'), 1); A.route(); } else A.alert(esc((j && j.m) || 'Gagal.')); }).catch(function () { A.alert(esc(NETERR)); }); }); };
  A.act.gpadamKelas = function () { A.confirm('Padam <b>seluruh kelas ' + esc(CRED.kod) + '</b> dan semua data murid? Tindakan ini tidak boleh dibatalkan.', function () { rpc('mtk_guru_padam', { p_kod: CRED.kod, p_pass: CRED.pass, p_murid: null }).then(function (j) { if (j && j.ok) { GURU = []; CRED = null; A.route(); } else A.alert(esc((j && j.m) || 'Gagal.')); }).catch(function () { A.alert(esc(NETERR)); }); }); };
})();
