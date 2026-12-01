/* exam.js - penjana kertas UPSA / UASA (10 set setiap jenis setiap tahun) + JSU cadangan */
(function (root) {
  var E = {};
  var COG = { 1: 'Rendah', 2: 'Sederhana', 3: 'Tinggi' };

  E.info = function (y) {
    if (y >= 4) return {
      fmt: 'Satu kertas subjektif (analitik). Bahagian A: 13 soalan (26 markah). Bahagian B: 2 soalan berstruktur, setiap satu 12 markah (24 markah). Jumlah 50 markah.',
      minutes: 75, total: 50, kind: 'upsa46'
    };
    return {
      fmt: 'Contoh format sekolah. Bahagian A: 20 soalan objektif (20 markah). Bahagian B: 10 soalan subjektif (30 markah). Jumlah 50 markah.',
      minutes: 60, total: 50, kind: 'upsa13'
    };
  };

  function poolUnits(y, jenis) {
    var n = CURRICULUM[y].length, half = Math.ceil(n / 2);
    return CURRICULUM[y].filter(function (u) { return jenis === 'UASA' ? true : u.i < half; });
  }
  E.coverage = function (y, jenis) { return poolUnits(y, jenis).map(function (u) { return u.t; }); };

  function gen(sub, L, seed) {
    for (var t = 0; t < 30; t++) {
      var r = U.rng(seed + '#' + t), g = sub.g[Math.floor(r.n() * sub.g.length)];
      var q = G[g[0]](r, L, g[1]);
      if (q && q.a && q.steps && q.steps.length) return { q: q, tries: t };
    }
    return null;
  }
  function genSimple(sub, L, seed, want) { // utk objektif: perlu jenis n atau mc
    for (var t = 0; t < 60; t++) {
      var r = U.rng(seed + '#' + t), g = sub.g[Math.floor(r.n() * sub.g.length)];
      var q = G[g[0]](r, L, g[1]);
      if (q && q.a && (q.a.t === 'n' || q.a.t === 'mc')) return { q: want ? toMC(q, r) : q, sub: sub };
    }
    return null;
  }
  function plain(h) { return String(h).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' '); }
  function toMC(q, r) {
    if (q.a.t === 'mc') return q;
    var v = q.a.v, unit = q.unit ? ' ' + q.unit : '', dec = !Number.isInteger(v), fx = q.fix;
    function fmt(x) { return (fx ? x.toFixed(fx) : (dec ? U.Dt(x) : U.N(x))) + unit; }
    var ws = [];
    (q.err || []).forEach(function (e) { ws.push(e.v); });
    var cand = [v + 1, v - 1, v + 10, v - 10, v * 10, v + 100, v - 100, v * 2, Math.round(v / 2)];
    cand = r.shuf(cand);
    cand.forEach(function (c) { if (c > 0 && c !== v && ws.indexOf(c) < 0) ws.push(c); });
    var opts = [v]; ws.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0 && w >= 0) opts.push(w); });
    var sh = r.shuf(opts), texts = sh.map(fmt);
    var out = {}; for (var k in q) out[k] = q[k];
    out.a = { t: 'mc', i: sh.indexOf(v) }; out.mc = texts; out.err = [];
    return out;
  }

  // ----------- bina kertas -----------
  E.build = function (y, jenis, set) {
    var info = E.info(y), r = U.rng('paper|' + y + '|' + jenis + '|' + set), units = poolUnits(y, jenis);
    var P = { y: y, jenis: jenis, set: set, minutes: info.minutes, total: info.total, fmt: info.fmt, sections: [], items: [] };
    var seedBase = 'ex|' + y + '|' + jenis + '|' + set + '|';
    var no = 0;
    function subsOf(u) { return u.subs; }
    function pickSub(ui, k) { var u = units[ui % units.length], ss = subsOf(u); return { u: u, s: ss[(k + Math.floor(r.n() * ss.length)) % ss.length] }; }

    if (y >= 4) {
      // Bahagian A: 13 soalan
      var plan = [[1, 1], [1, 1], [1, 1], [2, 1], [2, 1], [2, 1], [2, 1], [2, 1], [2, 2], [2, 2], [3, 2], [3, 2], [3, 3]];
      // [markah, tahap]
      var ord = r.shuf(units.map(function (u, i) { return i; }));
      var counts = (units.length >= 8 ? [3, 3, 1, 1, 2, 1, 1, 1] : null);
      var secA = { name: 'Bahagian A', note: 'Jawab semua soalan. (26 markah)', items: [] };
      var ui = 0;
      plan.forEach(function (pl, i) {
        var uIdx = i < 3 ? 0 : ord[(i) % ord.length];
        if (jenis === 'UASA' && counts) { /* sebaran ikut kiraan unit */ uIdx = (function () { var acc = 0; for (var j = 0; j < counts.length; j++) { acc += counts[j]; if (i < acc) return j; } return counts.length - 1; })(); }
        else if (i >= 3) uIdx = i % units.length;
        var pk = pickSub(uIdx, i), res = gen(pk.s, pl[1], seedBase + 'A' + i);
        no++;
        var it = { no: no, part: 'A', marks: pl[0], lvl: pl[1], cog: COG[pl[1]], subId: pk.s.id, unit: pk.u.t, sub: pk.s.n, q: res.q };
        secA.items.push(it); P.items.push(it);
      });
      P.sections.push(secA);
      // Bahagian B: 2 soalan x 12 markah (2+3+3+4)
      var secB = { name: 'Bahagian B', note: 'Jawab semua soalan. Tunjukkan langkah kerja anda. (24 markah)', groups: [] };
      var cand = units.filter(function (u) { return u.i !== 0 && u.subs.length >= 2; });
      if (cand.length < 2) cand = units.slice();
      cand = r.shuf(cand);
      var partPlan = [[2, 1], [3, 1], [3, 2], [4, 3]], lbl = ['(a)', '(b)', '(c)', '(d)'];
      for (var gI = 0; gI < 2; gI++) {
        var u = cand[gI % cand.length], ss = r.shuf(u.subs), no2 = ++no, grp = { no: no2, marks: 12, theme: u.t, parts: [] };
        partPlan.forEach(function (pp, pi) {
          var s = ss[pi % ss.length], res = gen(s, pp[1], seedBase + 'B' + gI + pi);
          var it = { no: no2, lbl: lbl[pi], part: 'B', marks: pp[0], lvl: pp[1], cog: COG[pp[1]], subId: s.id, unit: u.t, sub: s.n, q: res.q };
          grp.parts.push(it); P.items.push(it);
        });
        secB.groups.push(grp);
      }
      P.sections.push(secB);
    } else {
      var secA2 = { name: 'Bahagian A', note: 'Pilih satu jawapan yang betul. (20 markah)', items: [] };
      var lv = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 3];
      lv.forEach(function (L, i) {
        var res = null, tries = 0;
        while (!res && tries < 8) { var pk = pickSub(i + tries, i); res = genSimple(pk.s, L, seedBase + 'A' + i + '_' + tries, true); tries++; }
        no++;
        var it = { no: no, part: 'A', marks: 1, lvl: L, cog: COG[L], subId: res.sub.id, unit: pk.u.t, sub: res.sub.n, q: res.q };
        secA2.items.push(it); P.items.push(it);
      });
      P.sections.push(secA2);
      var secB2 = { name: 'Bahagian B', note: 'Jawab semua soalan. Tunjukkan langkah kerja. (30 markah)', items: [] };
      var lv2 = [1, 1, 1, 1, 2, 2, 2, 2, 3, 3];
      lv2.forEach(function (L, i) {
        var pk = pickSub(i * 2 + 1, i), res = gen(pk.s, L, seedBase + 'B' + i);
        no++;
        var it = { no: no, part: 'B', marks: 3, lvl: L, cog: COG[L], subId: pk.s.id, unit: pk.u.t, sub: pk.s.n, q: res.q };
        secB2.items.push(it); P.items.push(it);
      });
      P.sections.push(secB2);
    }
    P.total = P.items.reduce(function (a, b) { return a + b.marks; }, 0);
    return P;
  };

  // ----------- JSU (dikira daripada kertas sebenar) -----------
  E.jsu = function (P) {
    var rows = {}, order = [];
    P.items.forEach(function (it) {
      if (!rows[it.unit]) { rows[it.unit] = { unit: it.unit, R: 0, S: 0, T: 0, n: 0, m: 0, nos: [] }; order.push(it.unit); }
      var rr = rows[it.unit], k = it.lvl === 1 ? 'R' : it.lvl === 2 ? 'S' : 'T';
      rr[k] += it.marks; rr.n++; rr.m += it.marks; rr.nos.push(it.no + (it.lbl || ''));
    });
    var list = order.map(function (u) { return rows[u]; });
    var tot = list.reduce(function (a, r) { a.R += r.R; a.S += r.S; a.T += r.T; a.m += r.m; return a; }, { R: 0, S: 0, T: 0, m: 0 });
    return { rows: list, tot: tot };
  };

  E.keys = function () { var a = []; for (var y = 1; y <= 6; y++) ['UPSA', 'UASA'].forEach(function (j) { for (var s = 1; s <= 10; s++) a.push(y + '|' + j + '|' + s); }); return a; };
  root.EXAM = E;
})(typeof window !== 'undefined' ? window : globalThis);
