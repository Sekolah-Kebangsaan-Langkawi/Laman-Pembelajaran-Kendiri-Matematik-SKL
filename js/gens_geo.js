/* gens_geo.js - masa, ukuran, ruang, koordinat, data */
(function (root) {
  var U = root.U, G = root.G, H = G.H, A = H.A, Q = H.Q, MC = H.MC, rd = H.rd, nm = H.nm, pre = H.pre;
  var N = U.N, F = U.fr, gcd = U.gcd;
  function t2(h, m) { return h + ':' + (m < 10 ? '0' : '') + m; }
  function tstr(h24, m) { var h = h24 % 12 || 12; return h + ':' + (m < 10 ? '0' : '') + m + (h24 < 12 ? ' pagi' : ' petang'); }
  function figs(arr) { return '<div class="figs">' + arr.join('') + '</div>'; }

  // ---------- masa ----------
  G.clock = function (r, L, p) {
    var grains = p.grain || [[0, 30], [0, 15, 30, 45], [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55], null];
    var gi = Math.min(L - 1 + (p.lv || 0), grains.length - 1), g = grains[gi], h = r.int(1, 12), m = g ? r.pick(g) : r.int(0, 59);
    var name = m === 0 ? h + ' tepat' : m === 30 ? 'separuh jam selepas ' + h : m === 15 ? 'suku jam selepas ' + h : m === 45 ? 'suku jam sebelum ' + (h % 12 + 1) : '';
    var st = ['Lihat <b>jarum pendek</b> (merah) untuk <b>jam</b>: ia menunjuk antara ' + h + ' dan ' + (h % 12 + 1) + (m === 0 ? ' (tepat pada ' + h + ')' : '') + '. Jam = <b>' + h + '</b>.',
      'Lihat <b>jarum panjang</b> (biru) untuk <b>minit</b>. Jarum menunjuk nombor <b>' + (m / 5) + '</b>' + (m % 5 ? ' dan ' + (m % 5) + ' garisan selepasnya' : '') + '. Setiap nombor = 5 minit.',
      'Minit = ' + (m % 5 ? Math.floor(m / 5) + ' &times; 5 + ' + (m % 5) : (m / 5) + ' &times; 5') + ' = <b>' + m + '</b>.',
      'Waktu = <b>' + t2(h, m) + '</b>.'];
    if (m === 0) st.splice(2, 1, 'Jarum panjang menunjuk 12, maka minit = 0 (tepat).');
    if (m === 30) st.splice(2, 1, 'Jarum panjang menunjuk 6 &rarr; 6 &times; 5 = 30 minit, iaitu <b>separuh jam</b>.');
    return Q('Pukul berapakah pada jam ini? (tulis seperti <i>' + t2(r.int(1, 12), 0) + '</i> atau <i>3:30</i>)' + figs([U.clockSVG(h, m)]), A.time(h, m), st, { skill: 'masa', hint: 'Jarum pendek = jam. Jarum panjang = minit (setiap nombor 5 minit).', clock: { h: h, m: m } });
  };

  var TU = { jm: ['jam', 'minit', 60], ms: ['minit', 'saat', 60], hj: ['hari', 'jam', 24], mh: ['minggu', 'hari', 7], tb: ['tahun', 'bulan', 12], at: ['abad', 'tahun', 100], dt: ['dekad', 'tahun', 10] };
  G.timeConv = function (r, L, p) {
    var key = r.pick(p.kinds || ['jm', 'mh', 'tb', 'hj']), u = TU[key], f = u[2], big = u[0], small = u[1], k = r.int(2, L === 1 ? 5 : 9);
    var kind = r.pick(L === 1 ? ['up'] : L === 2 ? ['up', 'down'] : ['mix', 'down', 'mixdown']);
    if (kind === 'up') return Q('<b class="big">' + k + ' ' + big + ' = <span class="box">?</span> ' + small + '</b>', A.n(k * f), ['1 ' + big + ' = ' + f + ' ' + small + '.', 'Tukar unit besar kepada unit kecil: <b>darab</b> dengan ' + f + '.', k + ' &times; ' + f + ' = <b>' + (k * f) + '</b> ' + small + '.'], { skill: 'masa', unit: small, hint: '1 ' + big + ' = ' + f + ' ' + small + '. Besar ke kecil: darab.' });
    if (kind === 'down') { var n = k * f; return Q('<b class="big">' + n + ' ' + small + ' = <span class="box">?</span> ' + big + '</b>', A.n(k), ['1 ' + big + ' = ' + f + ' ' + small + '.', 'Tukar unit kecil kepada unit besar: <b>bahagi</b> dengan ' + f + '.', n + ' &divide; ' + f + ' = <b>' + k + '</b> ' + big + '.'], { skill: 'masa', unit: big, hint: 'Kecil ke besar: bahagi.' }); }
    var rm = r.int(1, f - 1);
    if (kind === 'mix') return Q('<b class="big">' + k + ' ' + big + ' ' + rm + ' ' + small + ' = <span class="box">?</span> ' + small + '</b>', A.n(k * f + rm), ['Tukar ' + k + ' ' + big + ' kepada ' + small + ': ' + k + ' &times; ' + f + ' = ' + (k * f) + '.', 'Tambah baki ' + rm + ' ' + small + ': ' + (k * f) + ' + ' + rm + ' = <b>' + (k * f + rm) + '</b> ' + small + '.'], { skill: 'masa', unit: small, hint: 'Tukar unit besar dahulu, kemudian tambah unit kecil.' });
    var tot = k * f + rm;
    return Q('<b class="big">' + tot + ' ' + small + ' = <span class="box">?</span> ' + big + ' <span class="box">?</span> ' + small + '</b><br>(tulis dua nombor, cth. <i>2 15</i>)', { t: 'pair', v: [k, rm], u: [big, small] }, ['Bahagi ' + tot + ' dengan ' + f + ': ' + tot + ' &divide; ' + f + ' = ' + k + ' baki ' + rm + '.', 'Hasil bahagi ialah ' + big + ' (' + k + '), baki ialah ' + small + ' (' + rm + ').', 'Jawapan: <b>' + k + ' ' + big + ' ' + rm + ' ' + small + '</b>.'], { skill: 'masa', hint: 'Bahagi dengan ' + f + '. Hasil bahagi = unit besar, baki = unit kecil.' });
  };

  G.timeSpan = function (r, L, p) {
    var h1 = r.int(6, 10), m1 = r.pick(L === 1 ? [0, 30] : [0, 10, 15, 20, 30, 40, 45]), dur = L === 1 ? r.pick([30, 60, 90]) : r.int(2, 14) * 10 + (L === 3 ? r.pick([0, 5]) : 0), tot = h1 * 60 + m1 + dur, h2 = Math.floor(tot / 60), m2 = tot % 60, P = nm(r, 1)[0];
    var ask = L === 3 ? r.pick(['dur', 'end', 'durhm']) : r.pick(['dur', 'end']), act = r.pick(['kelas Matematik', 'perlawanan bola sepak', 'kenduri', 'lawatan ke zoo']);
    if (ask === 'end') return Q(act.charAt(0).toUpperCase() + act.slice(1) + ' bermula pada <b>' + tstr(h1, m1) + '</b> dan berlangsung selama ' + (dur >= 60 ? Math.floor(dur / 60) + ' jam ' + (dur % 60 ? dur % 60 + ' minit' : '') : dur + ' minit') + '. Pukul berapakah ia tamat? (tulis jam dan minit, cth. <i>10:15</i>)', A.time(h2 % 12 || 12, m2), ['Waktu mula = ' + t2(h1, m1) + '. Tempoh = ' + dur + ' minit.', 'Tambah jam dahulu: ' + Math.floor(dur / 60) + ' jam &rarr; ' + t2(h1 + Math.floor(dur / 60), m1) + '.', 'Tambah minit baki ' + (dur % 60) + ' minit: ' + m1 + ' + ' + (dur % 60) + ' = ' + (m1 + dur % 60) + (m1 + dur % 60 >= 60 ? ' (60 minit = 1 jam, jadi jam bertambah 1)' : '') + '.', 'Waktu tamat = <b>' + t2(h2 % 12 || 12, m2) + (h2 >= 12 ? ' petang' : ' pagi') + '</b>.'], { skill: 'masa', hint: 'Tambah jam dahulu, kemudian minit. Jika minit 60 atau lebih, tukar kepada jam.' });
    var hrs = Math.floor(dur / 60), mn = dur % 60;
    var steps = ['Waktu mula = ' + t2(h1, m1) + ' (' + (h1 < 12 ? 'pagi' : 'petang') + '). Waktu tamat = ' + t2(h2 % 12 || 12, m2) + '.', 'Gunakan garis nombor: dari ' + t2(h1, m1) + ' ke ' + t2(h1 + (m1 ? 1 : 0), 0) + (m1 ? ' ialah ' + (60 - m1) + ' minit.' : ' (sudah tepat).')];
    steps.push('Kemudian ke ' + t2(h2, 0) + ' tambah jam penuh, dan akhir sekali ' + m2 + ' minit.');
    steps.push('Kaedah mudah: tukar kedua-dua waktu kepada minit sejak tengah malam: ' + (h2 * 60 + m2) + ' &minus; ' + (h1 * 60 + m1) + ' = <b>' + dur + ' minit</b>.');
    if (ask === 'durhm') { steps.push(dur + ' minit = ' + hrs + ' jam ' + mn + ' minit.'); return Q(act.charAt(0).toUpperCase() + act.slice(1) + ' bermula pada <b>' + tstr(h1, m1) + '</b> dan tamat pada <b>' + tstr(h2, m2) + '</b>. Berapakah tempohnya dalam jam dan minit? (cth. <i>2 30</i>)', { t: 'pair', v: [hrs, mn], u: ['jam', 'minit'] }, steps, { skill: 'masa', hint: 'Tolak waktu mula daripada waktu tamat.' }); }
    return Q(act.charAt(0).toUpperCase() + act.slice(1) + ' bermula pada <b>' + tstr(h1, m1) + '</b> dan tamat pada <b>' + tstr(h2, m2) + '</b>. Berapa minitkah tempohnya?', A.n(dur), steps, { skill: 'masa', unit: 'minit', hint: 'Tolak waktu mula daripada waktu tamat (guna minit).' });
  };

  G.time24 = function (r, L, p) {
    var h = r.int(1, 11), m = r.pick([0, 5, 10, 15, 20, 30, 40, 45, 50]), pm = r.chance(.5), to24 = r.chance(.5);
    if (to24) { var h24 = pm ? h + 12 : h; return Q('Tukarkan <b>' + t2(h, m) + ' ' + (pm ? 'petang' : 'pagi') + '</b> kepada sistem <b>24 jam</b>. (cth. <i>1545</i>)', A.time(h24, m), [pm ? 'Waktu petang: <b>tambah 12</b> kepada jam. ' + h + ' + 12 = ' + h24 + '.' : 'Waktu pagi: jam kekal sama.', 'Tulis dengan 4 digit: ' + String(h24).padStart(2, '0') + String(m).padStart(2, '0') + ' (' + String(h24).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ' jam).'], { skill: 'masa', hint: 'Petang: tambah 12 jam. Pagi: jam sama.' }); }
    var h24b = pm ? h + 12 : h;
    return Q('Tukarkan <b>' + String(h24b).padStart(2, '0') + String(m).padStart(2, '0') + ' jam</b> kepada sistem <b>12 jam</b>. (tulis jam dan minit sahaja, cth. <i>3:45</i>)', A.time(h, m), [h24b >= 13 ? 'Jam lebih daripada 12: <b>tolak 12</b>. ' + h24b + ' &minus; 12 = ' + h + ' (waktu petang).' : 'Jam kurang daripada 12: waktu pagi, jam kekal ' + h + '.', 'Jawapan: <b>' + t2(h, m) + ' ' + (pm ? 'petang' : 'pagi') + '</b>.'], { skill: 'masa', hint: 'Jika jam 13 ke atas, tolak 12.' });
  };

  var ZONES = [['Kuala Lumpur', 8], ['Jakarta', 7], ['Tokyo', 9], ['London', 0], ['Dubai', 4], ['Sydney', 10], ['Riyadh', 3], ['Auckland', 12], ['New York', -5]];
  G.tz = function (r, L, p) {
    var a = ZONES[0], b = r.pick(ZONES.slice(1)), diff = b[1] - a[1], h, m = r.pick([0, 15, 30, 45]);
    do { h = r.int(0, 23); } while (h + diff < 0 || h + diff > 23 || (diff === 0));
    var h2 = h + diff, s = function (x) { return String(x).padStart(2, '0'); };
    return Q('Pada pukul <b>' + s(h) + s(m) + '</b> di Kuala Lumpur (GMT+8), pukul berapakah di <b>' + b[0] + '</b> (GMT' + (b[1] >= 0 ? '+' : '') + b[1] + ')? Guna sistem 24 jam, cth. <i>1530</i>.<br><small>(Abaikan waktu jimat siang.)</small>', A.time(h2, m), [
      'Kuala Lumpur GMT+8. ' + b[0] + ' GMT' + (b[1] >= 0 ? '+' : '') + b[1] + '.', 'Beza masa = |8 &minus; (' + b[1] + ')| = <b>' + Math.abs(diff) + ' jam</b>.',
      b[0] + ' berada di ' + (diff > 0 ? 'timur' : 'barat') + ' Kuala Lumpur, jadi waktunya ' + (diff > 0 ? '<b>lebih awal ke depan</b> &rarr; tambah ' + diff : '<b>lebih lewat ke belakang</b> &rarr; tolak ' + Math.abs(diff)) + ' jam.', s(h) + ':' + s(m) + (diff > 0 ? ' + ' : ' &minus; ') + Math.abs(diff) + ' jam = <b>' + s(h2) + ':' + s(m) + '</b>.'], { skill: 'masa', kbat: true, hint: 'Ke timur: tambah beza jam. Ke barat: tolak beza jam.' });
  };

  // ---------- ukuran ----------
  var MF = { len: [['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10]], mass: [['kg', 'g', 1000]], vol: [['l', 'ml', 1000]] };
  var FAMNAME = { len: 'panjang', mass: 'jisim', vol: 'isi padu cecair' };
  G.unit = function (r, L, p) {
    var fam = r.pick(p.fam || ['len', 'mass', 'vol']), pair = r.pick(MF[fam].filter(function (x) { return !p.units || p.units.indexOf(x[0] + x[1]) >= 0; }) || MF[fam]); if (!pair) pair = MF[fam][0];
    var big = pair[0], small = pair[1], f = pair[2], k = r.int(2, L === 1 ? 9 : 40), kind = r.pick(L === 1 ? ['up', 'down'] : ['up', 'down', 'mix', 'mixdown']);
    if (p.dec && L === 3 && r.chance(.6)) { var dv = r.pick([0.5, 1.5, 2.5, 3.25, 0.75, 4.2, 0.25]); return Q('<b class="big">' + dv + ' ' + big + ' = <span class="box">?</span> ' + small + '</b>', A.n(dv * f), ['1 ' + big + ' = ' + f + ' ' + small + '.', 'Darab dengan ' + f + ': ' + dv + ' &times; ' + f + ' = <b>' + N(dv * f) + '</b> ' + small + '.'], { skill: 'ukuran', unit: small, hint: '1 ' + big + ' = ' + f + ' ' + small + '.' }); }
    if (kind === 'up') return Q('<b class="big">' + k + ' ' + big + ' = <span class="box">?</span> ' + small + '</b>', A.n(k * f), ['1 ' + big + ' = ' + N(f) + ' ' + small + '.', 'Tukar unit besar kepada unit kecil: <b>darab</b> dengan ' + N(f) + '.', k + ' &times; ' + N(f) + ' = <b>' + N(k * f) + '</b> ' + small + '.'], { skill: 'ukuran', unit: small, hint: 'Besar ke kecil: darab.' });
    if (kind === 'down') { var n = k * f; return Q('<b class="big">' + N(n) + ' ' + small + ' = <span class="box">?</span> ' + big + '</b>', A.n(k), ['1 ' + big + ' = ' + N(f) + ' ' + small + '.', 'Tukar unit kecil kepada unit besar: <b>bahagi</b> dengan ' + N(f) + '.', N(n) + ' &divide; ' + N(f) + ' = <b>' + k + '</b> ' + big + '.'], { skill: 'ukuran', unit: big, hint: 'Kecil ke besar: bahagi.' }); }
    var rm = r.int(1, f - 1); if (f === 1000) rm = r.int(1, 99) * 5;
    if (kind === 'mix') return Q('<b class="big">' + k + ' ' + big + ' ' + rm + ' ' + small + ' = <span class="box">?</span> ' + small + '</b>', A.n(k * f + rm), ['Tukar ' + k + ' ' + big + ': ' + k + ' &times; ' + N(f) + ' = ' + N(k * f) + ' ' + small + '.', 'Tambah ' + rm + ' ' + small + ': ' + N(k * f) + ' + ' + rm + ' = <b>' + N(k * f + rm) + '</b> ' + small + '.'], { skill: 'ukuran', unit: small, hint: 'Tukar unit besar dahulu, kemudian tambah.' });
    var tot = k * f + rm;
    return Q('<b class="big">' + N(tot) + ' ' + small + ' = <span class="box">?</span> ' + big + ' <span class="box">?</span> ' + small + '</b><br>(tulis dua nombor, cth. <i>3 250</i>)', { t: 'pair', v: [k, rm], u: [big, small] }, ['Bahagi ' + N(tot) + ' dengan ' + N(f) + ': ' + N(tot) + ' &divide; ' + N(f) + ' = ' + k + ' baki ' + rm + '.', 'Hasil bahagi = ' + big + ' (' + k + '). Baki = ' + small + ' (' + rm + ').', 'Jawapan: <b>' + k + ' ' + big + ' ' + rm + ' ' + small + '</b>.'], { skill: 'ukuran', hint: 'Bahagi dengan ' + N(f) + ': hasil bahagi = unit besar, baki = unit kecil.' });
  };

  var CF = [['m', 'cm', 100, 'len'], ['km', 'm', 1000, 'len'], ['kg', 'g', 1000, 'mass'], ['l', 'ml', 1000, 'vol'], ['jam', 'minit', 60, 'time']];
  G.measOp = function (r, L, p) {
    var fam = r.pick(p.fam || ['m', 'kg', 'l']), c = CF.filter(function (x) { return x[0] === fam; })[0], big = c[0], small = c[1], f = c[2];
    var ops = p.ops || ['+', '-'], op = r.pick(L === 3 ? ops : ops.filter(function (o) { return o === '+' || o === '-'; })); if (!op) op = '+';
    function mk() { var b = r.int(1, 9), s = f === 60 ? r.int(5, 55) : r.int(1, f / 5 - 1) * 5 + (f === 100 ? 0 : 0); return [b, s]; }
    var x = mk(), y = mk(), xs = x[0] * f + x[1], ys = y[0] * f + y[1];
    if (L === 1 && op === '+') { // tanpa kumpul semula
      y[1] = Math.max(0, Math.min(y[1], f - 1 - x[1])) || 0; y[1] = Math.floor(y[1] / 5) * 5; ys = y[0] * f + y[1];
    }
    if (op === '-') { if (xs <= ys) { var t = x; x = y; y = t; xs = x[0] * f + x[1]; ys = y[0] * f + y[1]; } if (xs === ys) { x[0]++; xs += f; } }
    var res, steps = [], q;
    function pr(v) { return Math.floor(v / f) + ' ' + big + (v % f ? ' ' + (v % f) + ' ' + small : ''); }
    function show(v) { return v[0] + ' ' + big + ' ' + v[1] + ' ' + small; }
    if (op === '+' || op === '-') {
      res = op === '+' ? xs + ys : xs - ys;
      steps = ['Tukar kedua-dua ukuran kepada unit kecil (' + small + '): ' + show(x) + ' = ' + x[0] + ' &times; ' + f + ' + ' + x[1] + ' = <b>' + N(xs) + '</b> ' + small + '; ' + show(y) + ' = <b>' + N(ys) + '</b> ' + small + '.',
        (op === '+' ? 'Tambah' : 'Tolak') + ': ' + N(xs) + (op === '+' ? ' + ' : ' &minus; ') + N(ys) + ' = ' + N(res) + ' ' + small + '.', 'Tukar semula: ' + N(res) + ' &divide; ' + f + ' = ' + Math.floor(res / f) + ' baki ' + (res % f) + ' &rarr; <b>' + pr(res) + '</b>.',
        '<b>Cara lain (menegak):</b> kira ' + small + ' dahulu, kemudian ' + big + '. Jika ' + small + ' ≥ ' + f + ', tukar kepada 1 ' + big + '; jika tidak cukup, pinjam 1 ' + big + ' (= ' + f + ' ' + small + ').'];
      q = '<b class="big">' + show(x) + (op === '+' ? ' + ' : ' &minus; ') + show(y) + ' = ?</b><br>(tulis dua nombor, cth. <i>' + Math.floor(res / f) + ' ' + (res % f) + '</i>)';
      return Q(q, { t: 'pair', v: [Math.floor(res / f), res % f], u: [big, small] }, steps, { skill: 'ukuran', hint: 'Tukar kepada unit kecil, tambah/tolak, kemudian tukar semula.' });
    }
    var k = r.int(2, 9);
    if (op === '*') { res = xs * k; steps = ['Tukar kepada unit kecil: ' + show(x) + ' = ' + N(xs) + ' ' + small + '.', 'Darab: ' + N(xs) + ' &times; ' + k + ' = ' + N(res) + ' ' + small + '.', 'Tukar semula: ' + N(res) + ' &divide; ' + f + ' = ' + Math.floor(res / f) + ' baki ' + (res % f) + ' &rarr; <b>' + pr(res) + '</b>.']; return Q('<b class="big">' + show(x) + ' &times; ' + k + ' = ?</b><br>(tulis dua nombor)', { t: 'pair', v: [Math.floor(res / f), res % f], u: [big, small] }, steps, { skill: 'ukuran', hint: 'Tukar kepada unit kecil, darab, tukar semula.' }); }
    var qv = r.int(1, 9) * (f === 60 ? 5 : f / 20), tot = qv * k; if (f === 60) tot = qv * k;
    steps = ['Tukar kepada unit kecil: ' + pr(tot) + ' = ' + N(tot) + ' ' + small + '.', 'Bahagi: ' + N(tot) + ' &divide; ' + k + ' = ' + N(qv) + ' ' + small + '.', 'Tukar semula: ' + N(qv) + ' &divide; ' + f + ' = ' + Math.floor(qv / f) + ' baki ' + (qv % f) + ' &rarr; <b>' + pr(qv) + '</b>.'];
    return Q('<b class="big">' + pr(tot) + ' &divide; ' + k + ' = ?</b><br>(tulis dua nombor)', { t: 'pair', v: [Math.floor(qv / f), qv % f], u: [big, small] }, steps, { skill: 'ukuran', hint: 'Tukar kepada unit kecil, bahagi, tukar semula.' });
  };

  G.measStory = function (r, L, p) {
    var c = r.pick(CF.filter(function (x) { return x[3] !== 'time' && (!p.cf || p.cf.indexOf(x[0]) >= 0); })), big = c[0], small = c[1], f = c[2], P = nm(r, 2), obj = { len: ['tali', 'kain', 'reben'], mass: ['beras', 'tepung', 'gula'], vol: ['air', 'jus', 'minyak masak'] }[c[3]][r.int(0, 2)];
    var a = r.int(1, 9) * f + r.int(1, f / 5 - 1) * 5, b = r.int(1, 7) * (f / 5), kind = r.pick(L === 1 ? ['diff'] : ['diff', 'sum', 'mul', 'div']), qty = c[3] === 'len' ? 'panjang' : c[3] === 'mass' ? 'jisim' : 'isi padu';
    var ans, st, q;
    if (kind === 'diff') { if (b >= a) b = Math.floor(a / 2); ans = a - b; q = P[0] + ' mempunyai ' + obj + ' ' + qty + ' ' + Math.floor(a / f) + ' ' + big + ' ' + (a % f) + ' ' + small + '. Dia menggunakan ' + b + ' ' + small + '. Berapakah baki dalam ' + small + '?'; st = ['Tukar kepada ' + small + ': ' + Math.floor(a / f) + ' ' + big + ' ' + (a % f) + ' ' + small + ' = ' + N(a) + ' ' + small + '.', 'Baki = ' + N(a) + ' &minus; ' + b + ' = <b>' + N(ans) + '</b> ' + small + '.']; }
    else if (kind === 'sum') { ans = a + b; q = P[0] + ' ada ' + obj + ' ' + N(a) + ' ' + small + ' dan ' + P[1] + ' ada ' + b + ' ' + small + '. Berapakah jumlah dalam ' + small + '?'; st = ['Kedua-dua sudah dalam ' + small + '. Tambah: ' + N(a) + ' + ' + b + ' = <b>' + N(ans) + '</b> ' + small + '.']; }
    else if (kind === 'mul') { var k = r.int(2, 9), u = r.int(2, 9) * (f / 10); ans = u * k; q = 'Setiap bungkusan ' + obj + ' mempunyai ' + qty + ' ' + N(u) + ' ' + small + '. Berapakah jumlah ' + qty + ' ' + k + ' bungkusan dalam ' + small + '?'; st = ['Jumlah = ' + N(u) + ' &times; ' + k + ' = <b>' + N(ans) + '</b> ' + small + '.']; }
    else { var k2 = r.int(2, 9), u2 = r.int(2, 9) * (f / 10); ans = u2; q = N(u2 * k2) + ' ' + small + ' ' + obj + ' dibahagikan sama banyak kepada ' + k2 + ' bekas. Berapakah ' + qty + ' ' + obj + ' dalam setiap bekas dalam ' + small + '?'; st = ['Bahagi: ' + N(u2 * k2) + ' &divide; ' + k2 + ' = <b>' + N(ans) + '</b> ' + small + '.']; }
    return Q(q, A.n(ans), ['<b>Faham soalan:</b> semua ukuran perlu dalam unit yang sama (' + small + ').'].concat(st), { skill: 'ukuran', unit: small, kbat: L === 3, hint: 'Tukar semua ukuran kepada unit yang sama sebelum mengira.' });
  };

  G.nonstd = function (r, L, p) {
    var kinds = [['panjang', 'klip kertas', 'pensel', 'pemadam', 'lebih panjang'], ['jisim', 'biji guli', 'epal', 'oren', 'lebih berat'], ['isi padu', 'cawan', 'jag', 'botol', 'lebih banyak muat']], k = r.pick(kinds), a = r.int(4, 15), b = r.int(1, a - 2);
    var ask = r.pick(['diff', 'sum']);
    if (ask === 'diff') return Q(k[0][0].toUpperCase() + k[0].slice(1) + ' ' + k[2] + ' ialah <b>' + a + ' ' + k[1] + '</b>. ' + k[3][0].toUpperCase() + k[3].slice(1) + ' ialah <b>' + b + ' ' + k[1] + '</b>. Berapa ' + k[1] + ' ' + k[2] + ' ' + k[4] + ' daripada ' + k[3] + '?', A.n(a - b), ['Bandingkan: ' + a + ' ' + k[1] + ' lebih daripada ' + b + ' ' + k[1] + '.', 'Beza = ' + a + ' &minus; ' + b + ' = <b>' + (a - b) + '</b> ' + k[1] + '.'], { skill: 'ukuran', unit: k[1], hint: 'Tolak nombor yang kecil daripada yang besar.' });
    return Q(k[0][0].toUpperCase() + k[0].slice(1) + ' ' + k[2] + ' ialah <b>' + a + ' ' + k[1] + '</b> dan ' + k[3] + ' ialah <b>' + b + ' ' + k[1] + '</b>. Berapakah jumlah ukuran kedua-duanya?', A.n(a + b), ['Jumlah = tambah kedua-dua ukuran.', a + ' + ' + b + ' = <b>' + (a + b) + '</b> ' + k[1] + '.'], { skill: 'ukuran', unit: k[1], hint: 'Tambah kedua-dua nombor.' });
  };

  // ---------- ruang ----------
  function poly(n, cx, cy, rr, rot) { var pts = []; for (var i = 0; i < n; i++) { var a = rot + i * 2 * Math.PI / n; pts.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); } return pts.join(' '); }
  G.shape2d = function (r, L, p) {
    var list = p.shapes || ['segi tiga', 'segi empat sama', 'segi empat tepat', 'bulatan'], nm_ = r.pick(list), col = r.pick(['#4cc9f0', '#f72585', '#ffbe0b', '#80ed99']), s;
    var sides = { 'segi tiga': 3, 'segi empat sama': 4, 'segi empat tepat': 4, 'segi lima': 5, 'segi enam': 6, 'segi lapan': 8, 'bulatan': 0 };
    if (nm_ === 'segi tiga') s = '<polygon points="60,10 110,100 10,100" fill="' + col + '" stroke="#333" stroke-width="3"/>';
    else if (nm_ === 'segi empat sama') s = '<rect x="20" y="20" width="80" height="80" fill="' + col + '" stroke="#333" stroke-width="3"/>';
    else if (nm_ === 'segi empat tepat') s = '<rect x="8" y="30" width="104" height="60" fill="' + col + '" stroke="#333" stroke-width="3"/>';
    else if (nm_ === 'bulatan') s = '<circle cx="60" cy="60" r="48" fill="' + col + '" stroke="#333" stroke-width="3"/>';
    else s = '<polygon points="' + poly(sides[nm_], 60, 60, 50, -Math.PI / 2) + '" fill="' + col + '" stroke="#333" stroke-width="3"/>';
    var fig = figs([U.svg(120, 120, s, 'shape')]);
    var kind = L === 1 ? 'name' : r.pick(['name', 'sides']);
    if (kind === 'sides' && nm_ !== 'bulatan') return Q('Berapakah bilangan sisi bagi bentuk ini?' + fig, A.n(sides[nm_]), ['Bilang sisi lurus pada bentuk itu satu demi satu.', 'Bentuk ini ialah <b>' + nm_ + '</b> dan ia mempunyai <b>' + sides[nm_] + '</b> sisi.'], { skill: 'ruang', hint: 'Tandakan satu sisi dahulu, kemudian bilang semua sisi.' });
    var wr = r.shuf(list.filter(function (x) { return x !== nm_; })).slice(0, 3);
    var tip = { 'segi tiga': '3 sisi lurus dan 3 bucu.', 'segi empat sama': '4 sisi lurus yang <b>sama panjang</b>.', 'segi empat tepat': '4 sisi; sisi bertentangan sama panjang tetapi sisi bersebelahan tidak sama.', 'bulatan': 'tiada sisi lurus, hanya satu garis melengkung.', 'segi lima': '5 sisi lurus.', 'segi enam': '6 sisi lurus.', 'segi lapan': '8 sisi lurus.' };
    return MC(r, 'Namakan bentuk ini.' + fig, nm_, wr, ['Perhatikan sisi dan bucu bentuk itu.', 'Ciri: ' + tip[nm_], 'Jawapan: <b>' + nm_ + '</b>.'], { skill: 'ruang', hint: 'Bilang bilangan sisi lurus. Adakah semua sisi sama panjang?' });
  };

  var SOLIDS = { kubus: [6, 12, 8, 'dadu'], kuboid: [6, 12, 8, 'kotak kasut'], 'prisma segi tiga': [5, 9, 6, 'bungkusan coklat segi tiga'], 'piramid': [5, 8, 5, 'piramid di Mesir'], silinder: [3, 2, 0, 'tin susu'], kon: [2, 1, 1, 'topi parti'], sfera: [1, 0, 0, 'bola sepak'] };
  G.solid = function (r, L, p) {
    var ks = p.solids || ['kubus', 'kuboid', 'silinder', 'kon', 'sfera'], s = r.pick(ks), kind = (p.prop && L >= 2 && r.chance(.7)) ? 'prop' : 'obj', S = SOLIDS[s];
    if (kind === 'prop') {
      var which = r.pick(['muka', 'tepi', 'bucu']), ok = S[which === 'muka' ? 0 : which === 'tepi' ? 1 : 2];
      if (['silinder', 'kon', 'sfera'].indexOf(s) >= 0) { which = 'muka'; ok = S[0]; }
      return Q('Berapakah bilangan <b>' + which + '</b> pada <b>' + s + '</b>?', A.n(ok), [which === 'muka' ? '<b>Muka</b> ialah permukaan rata atau melengkung pada pepejal.' : which === 'tepi' ? '<b>Tepi</b> ialah garis di mana dua muka bertemu.' : '<b>Bucu</b> ialah titik di mana tepi-tepi bertemu.', 'Bayangkan atau pegang ' + S[3] + ' dan bilang satu demi satu.', s + ' mempunyai <b>' + ok + '</b> ' + which + '.'], { skill: 'ruang', hint: 'Bilang dengan menandakan setiap ' + which + ' supaya tidak terlepas.' });
    }
    var wr = r.shuf(Object.keys(SOLIDS).filter(function (x) { return x !== s && ks.indexOf(x) >= 0; })).slice(0, 3);
    return MC(r, 'Sebuah <b>' + S[3] + '</b> berbentuk ...', s, wr, ['Perhatikan bentuk ' + S[3] + ' dalam kehidupan harian.', S[3] + ' berbentuk <b>' + s + '</b>.'], { skill: 'ruang', hint: 'Bayangkan rupa ' + S[3] + '.' });
  };

  function rectSVG(w, h, lw, lh) { var sc = 130 / Math.max(w, h), W = w * sc, Hh = h * sc, x0 = 30, y0 = 18; return U.svg(200, Hh + 52, '<rect x="' + x0 + '" y="' + y0 + '" width="' + W.toFixed(1) + '" height="' + Hh.toFixed(1) + '" fill="#ffe08a" stroke="#333" stroke-width="3"/><text x="' + (x0 + W / 2).toFixed(1) + '" y="' + (y0 + Hh + 18).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="700">' + lw + '</text><text x="' + (x0 + W + 6).toFixed(1) + '" y="' + (y0 + Hh / 2 + 4).toFixed(1) + '" font-size="13" font-weight="700">' + lh + '</text>', 'rect'); }
  function lSVG(W, Hh, a, b, u) {
    var sc = 120 / Math.max(W, Hh), x0 = 20, y0 = 16, X = function (v) { return (x0 + v * sc).toFixed(1); }, Y = function (v) { return (y0 + v * sc).toFixed(1); };
    var pts = [[0, 0], [W - a, 0], [W - a, b], [W, b], [W, Hh], [0, Hh]].map(function (q) { return X(q[0]) + ',' + Y(q[1]); }).join(' ');
    var t = function (x, y, s, anc) { return '<text x="' + x + '" y="' + y + '" font-size="12" font-weight="700" text-anchor="' + (anc || 'middle') + '">' + s + ' ' + u + '</text>'; };
    return U.svg(220, Hh * sc + 50, '<polygon points="' + pts + '" fill="#a0e7e5" stroke="#333" stroke-width="3"/>' + t(X(W / 2), Y(Hh) + 16, W) + t(X(0) - 4, Y(Hh / 2), Hh, 'end') + t(X((W - a) / 2), Y(0) - 4, W - a) + t(X(W - a) + 4, Y(b / 2) + 4, b, 'start') + t(X(W - a / 2), Y(b) - 4, a) + t(X(W) + 4, Y((Hh + b) / 2), Hh - b, 'start'), 'lshape');
  }
  G.perim = function (r, L, p) {
    var u = p.u || 'cm', kinds = p.kinds || ['rect', 'sq'], kind = r.pick(L === 3 ? kinds.concat(kinds.filter(function (x) { return x === 'L' || x === 'miss'; })) : kinds);
    var mx = L === 1 ? 12 : L === 2 ? 30 : 60;
    if (kind === 'sq') { var s = r.int(2, mx); return Q('Hitung perimeter sebuah segi empat sama yang sisinya <b>' + s + ' ' + u + '</b>.' + figs([rectSVG(1, 1, s + ' ' + u, s + ' ' + u)]), A.n(4 * s), ['Perimeter ialah <b>jumlah panjang semua sisi</b> (jarak mengelilingi bentuk).', 'Segi empat sama ada 4 sisi yang sama: ' + [s, s, s, s].join(' + ') + ' = ' + 4 * s + '.', 'Atau 4 &times; ' + s + ' = <b>' + 4 * s + '</b> ' + u + '.'], { skill: 'perimeter', unit: u, hint: 'Perimeter = 4 &times; panjang sisi.' }); }
    if (kind === 'rect') { var l = r.int(3, mx), w = r.int(2, l - 1 > 2 ? l - 1 : 3); return Q('Hitung perimeter segi empat tepat yang berukuran panjang <b>' + l + ' ' + u + '</b> dan lebar <b>' + w + ' ' + u + '</b>.' + figs([rectSVG(l, w, l + ' ' + u, w + ' ' + u)]), A.n(2 * (l + w)), ['Segi empat tepat ada 2 panjang dan 2 lebar.', 'Perimeter = ' + l + ' + ' + w + ' + ' + l + ' + ' + w + ' = ' + 2 * (l + w) + '.', 'Rumus: 2 &times; (panjang + lebar) = 2 &times; (' + l + ' + ' + w + ') = 2 &times; ' + (l + w) + ' = <b>' + 2 * (l + w) + '</b> ' + u + '.'], { skill: 'perimeter', unit: u, hint: 'Perimeter = 2 &times; (panjang + lebar).' }); }
    if (kind === 'miss') { var l2 = r.int(5, mx), w2 = r.int(3, l2 - 1), per = 2 * (l2 + w2); return Q('Perimeter sebuah segi empat tepat ialah <b>' + per + ' ' + u + '</b>. Panjangnya ialah <b>' + l2 + ' ' + u + '</b>. Berapakah lebarnya?', A.n(w2), ['Perimeter = 2 &times; (panjang + lebar) &rarr; ' + per + ' = 2 &times; (' + l2 + ' + lebar).', 'Panjang + lebar = ' + per + ' &divide; 2 = ' + per / 2 + '.', 'Lebar = ' + per / 2 + ' &minus; ' + l2 + ' = <b>' + w2 + '</b> ' + u + '.', 'Semak: 2 &times; (' + l2 + ' + ' + w2 + ') = ' + per + ' &#10003;'], { skill: 'perimeter', unit: u, kbat: true, hint: 'Bahagi perimeter dengan 2, kemudian tolak panjang.' }); }
    var W = r.int(8, 20), Hh = r.int(8, 20), a = r.int(2, W - 3), b = r.int(2, Hh - 3);
    return Q('Rajah menunjukkan sebuah bentuk gabungan. Hitung perimeternya.' + figs([lSVG(W, Hh, a, b, u)]), A.n(2 * (W + Hh)), ['Perimeter = jumlah semua sisi luar: ' + [W, Hh, W - a, b, a, Hh - b].join(' + ') + '.', '= <b>' + 2 * (W + Hh) + '</b> ' + u + '.', '<b>Cara pantas:</b> perimeter bentuk "L" sama dengan segi empat tepat luar: 2 &times; (' + W + ' + ' + Hh + ') = ' + 2 * (W + Hh) + ' ' + u + '.'], { skill: 'perimeter', unit: u, kbat: true, hint: 'Tambah semua sisi luar. Ada trik: anjakkan sisi ke tepi segi empat tepat luar.' });
  };

  G.area = function (r, L, p) {
    var u = p.u || 'cm', kinds = p.kinds || ['rect', 'sq'], kind = r.pick(kinds), mx = L === 1 ? 10 : L === 2 ? 20 : 40, u2 = u + '<sup>2</sup>';
    if (kind === 'sq') { var s = r.int(2, mx); return Q('Hitung luas segi empat sama yang sisinya <b>' + s + ' ' + u + '</b>.' + figs([rectSVG(1, 1, s + ' ' + u, s + ' ' + u)]), A.n(s * s), ['Luas ialah ruang di dalam bentuk. Unit luas: ' + u2 + '.', 'Luas segi empat sama = sisi &times; sisi = ' + s + ' &times; ' + s + ' = <b>' + s * s + '</b> ' + u2 + '.'], { skill: 'luas', unit: u + '²', hint: 'Luas = sisi &times; sisi.' }); }
    if (kind === 'rect') { var l = r.int(3, mx), w = r.int(2, mx > 5 ? mx - 1 : 5); return Q('Hitung luas segi empat tepat yang berukuran panjang <b>' + l + ' ' + u + '</b> dan lebar <b>' + w + ' ' + u + '</b>.' + figs([rectSVG(l, w, l + ' ' + u, w + ' ' + u)]), A.n(l * w), ['Luas = panjang &times; lebar.', l + ' &times; ' + w + ' = <b>' + l * w + '</b> ' + u2 + '.', 'Ingat: luas ditulis dengan unit persegi (' + u2 + '), bukan ' + u + '.'], { skill: 'luas', unit: u + '²', hint: 'Luas = panjang &times; lebar.' }); }
    if (kind === 'tri') { var b = r.int(2, 12) * 2, h = r.int(3, 15); return Q('Hitung luas segitiga yang tapaknya <b>' + b + ' ' + u + '</b> dan tingginya <b>' + h + ' ' + u + '</b>.' + figs([U.svg(180, 120, '<polygon points="20,100 160,100 70,15" fill="#ffd6a5" stroke="#333" stroke-width="3"/><line x1="70" y1="15" x2="70" y2="100" stroke="#c1121f" stroke-dasharray="5 4" stroke-width="2"/><text x="90" y="116" font-size="12" font-weight="700">tapak ' + b + ' ' + u + '</text><text x="74" y="62" font-size="12" font-weight="700" fill="#c1121f">tinggi ' + h + '</text>', 'tri')]), A.n(b * h / 2), ['Luas segitiga = &frac12; &times; tapak &times; tinggi.', '= &frac12; &times; ' + b + ' &times; ' + h + '.', b + ' &times; ' + h + ' = ' + b * h + '; kemudian &divide; 2 = <b>' + b * h / 2 + '</b> ' + u2 + '.', 'Segitiga ialah separuh daripada segi empat tepat yang sama tapak dan tinggi.'], { skill: 'luas', unit: u + '²', hint: 'Tapak &times; tinggi &divide; 2.' }); }
    var W = r.int(8, 18), Hh = r.int(8, 18), a = r.int(2, W - 3), b2 = r.int(2, Hh - 3), tot = W * Hh - a * b2;
    return Q('Hitung luas bentuk gabungan dalam rajah.' + figs([lSVG(W, Hh, a, b2, u)]), A.n(tot), ['<b>Cara:</b> Anggap bentuk itu segi empat tepat besar yang dibuang satu segi empat tepat kecil.', 'Segi empat tepat besar = ' + W + ' &times; ' + Hh + ' = ' + W * Hh + ' ' + u2 + '.', 'Bahagian yang dibuang = ' + a + ' &times; ' + b2 + ' = ' + a * b2 + ' ' + u2 + '.', 'Luas = ' + W * Hh + ' &minus; ' + a * b2 + ' = <b>' + tot + '</b> ' + u2 + '.'], { skill: 'luas', unit: u + '²', kbat: true, hint: 'Luas besar tolak luas yang dibuang.' });
  };

  G.volume = function (r, L, p) {
    var kind = r.pick(p.kinds || ['cuboid', 'cube']), u = 'cm';
    if (kind === 'cube') { var s = r.int(2, L === 1 ? 5 : 9); return Q('Hitung isi padu sebuah kubus yang sisinya <b>' + s + ' ' + u + '</b>.', A.n(s * s * s), ['Isi padu ialah ruang yang diisi oleh pepejal. Unit: cm<sup>3</sup>.', 'Isi padu kubus = sisi &times; sisi &times; sisi = ' + s + ' &times; ' + s + ' &times; ' + s + '.', s + ' &times; ' + s + ' = ' + s * s + '; ' + s * s + ' &times; ' + s + ' = <b>' + s * s * s + '</b> cm<sup>3</sup>.'], { skill: 'isipadu', unit: 'cm³', hint: 'Sisi &times; sisi &times; sisi.' }); }
    var l = r.int(3, L === 1 ? 8 : 15), w = r.int(2, 9), h = r.int(2, 9);
    if (kind === 'liq') { l = r.pick([10, 20, 25, 50]); w = r.pick([10, 20]); h = r.pick([10, 20, 30]); var vol = l * w * h; return Q('Sebuah bekas berbentuk kuboid berukuran <b>' + l + ' cm &times; ' + w + ' cm &times; ' + h + ' cm</b> diisi penuh dengan air. Berapa liter air yang boleh dimuatkan? (1 l = 1 000 cm<sup>3</sup>)', A.n(vol / 1000), ['<b>Langkah 1:</b> Isi padu = panjang &times; lebar &times; tinggi = ' + l + ' &times; ' + w + ' &times; ' + h + ' = ' + N(vol) + ' cm<sup>3</sup>.', '<b>Langkah 2:</b> 1 l = 1 000 cm<sup>3</sup>, jadi bahagi dengan 1 000.', N(vol) + ' &divide; 1 000 = <b>' + U.Dt(vol / 1000) + '</b> l.'], { skill: 'isipadu', unit: 'l', kbat: true, hint: 'Cari isi padu dalam cm³, kemudian bahagi 1 000 untuk dapat liter.' }); }
    return Q('Hitung isi padu kuboid berukuran panjang <b>' + l + ' cm</b>, lebar <b>' + w + ' cm</b> dan tinggi <b>' + h + ' cm</b>.', A.n(l * w * h), ['Isi padu kuboid = panjang &times; lebar &times; tinggi.', l + ' &times; ' + w + ' = ' + l * w + '.', l * w + ' &times; ' + h + ' = <b>' + l * w * h + '</b> cm<sup>3</sup>.'], { skill: 'isipadu', unit: 'cm³', hint: 'Panjang &times; lebar &times; tinggi.' });
  };

  G.angle = function (r, L, p) {
    var kind = r.pick(p.kinds || ['line', 'tri', 'sumInt', 'regInt']);
    if (kind === 'line') { var x = r.int(2, 16) * 10; return Q('Dua sudut berada pada satu garis lurus. Satu sudut ialah <b>' + x + '&deg;</b>. Berapakah sudut yang satu lagi?', A.n(180 - x), ['Sudut pada garis lurus berjumlah <b>180&deg;</b>.', 'Sudut lagi = 180&deg; &minus; ' + x + '&deg; = <b>' + (180 - x) + '&deg;</b>.'], { skill: 'sudut', unit: '°', hint: 'Sudut pada garis lurus = 180&deg;.' }); }
    if (kind === 'tri') { var a = r.int(3, 10) * 10, b = r.int(3, 10) * 10; if (a + b >= 170) { a = 50; b = 60; } return Q('Dua sudut sebuah segitiga ialah <b>' + a + '&deg;</b> dan <b>' + b + '&deg;</b>. Berapakah sudut ketiga?', A.n(180 - a - b), ['Jumlah ketiga-tiga sudut segitiga = <b>180&deg;</b>.', a + '&deg; + ' + b + '&deg; = ' + (a + b) + '&deg;.', 'Sudut ketiga = 180&deg; &minus; ' + (a + b) + '&deg; = <b>' + (180 - a - b) + '&deg;</b>.'], { skill: 'sudut', unit: '°', hint: 'Jumlah sudut segitiga = 180&deg;.' }); }
    var n = r.pick(kind === 'regInt' ? [3, 4, 6, 8, 5, 10] : [5, 6, 8, 4, 7, 9]), names = { 3: 'segitiga', 4: 'segi empat', 5: 'pentagon (segi lima)', 6: 'heksagon (segi enam)', 7: 'heptagon (segi tujuh)', 8: 'oktagon (segi lapan)', 9: 'nonagon (segi sembilan)', 10: 'dekagon (segi sepuluh)' };
    var sum = (n - 2) * 180;
    if (kind === 'sumInt') return Q('Hitung jumlah sudut pedalaman sebuah <b>' + names[n] + '</b>.', A.n(sum), ['Bahagikan poligon kepada segitiga dari satu bucu: ada <b>' + (n - 2) + '</b> segitiga (n &minus; 2 = ' + n + ' &minus; 2).', 'Setiap segitiga berjumlah 180&deg;. Jumlah = ' + (n - 2) + ' &times; 180&deg; = <b>' + sum + '&deg;</b>.'], { skill: 'sudut', unit: '°', hint: '(bilangan sisi &minus; 2) &times; 180&deg;.' });
    return Q('Hitung nilai <b>satu sudut pedalaman</b> bagi sebuah <b>' + names[n] + ' sekata</b>.', A.n(sum / n), ['Jumlah sudut pedalaman = (' + n + ' &minus; 2) &times; 180&deg; = ' + sum + '&deg;.', 'Poligon sekata mempunyai semua sudut sama besar. Satu sudut = ' + sum + '&deg; &divide; ' + n + ' = <b>' + sum / n + '&deg;</b>.'], { skill: 'sudut', unit: '°', kbat: true, hint: 'Cari jumlah sudut dahulu, kemudian bahagi dengan bilangan sisi.' });
  };

  G.circle = function (r, L, p) {
    var rad = r.int(1, 6) * 7, kind = r.pick(['circ', 'area', 'circD']);
    if (kind === 'circ') return Q('Jejari sebuah bulatan ialah <b>' + rad + ' cm</b>. Hitung lilitannya. (guna &pi; = <sup>22</sup>&frasl;<sub>7</sub>)', A.n(2 * 22 * rad / 7), ['Diameter = 2 &times; jejari = 2 &times; ' + rad + ' = ' + 2 * rad + ' cm.', 'Lilitan = &pi; &times; diameter = <sup>22</sup>&frasl;<sub>7</sub> &times; ' + 2 * rad + '.', rad * 2 + ' &divide; 7 = ' + rad * 2 / 7 + '; ' + rad * 2 / 7 + ' &times; 22 = <b>' + 22 * 2 * rad / 7 + '</b> cm.'], { skill: 'bulatan', unit: 'cm', hint: 'Lilitan = &pi; &times; diameter. Bahagi 7 dahulu kerana jejari gandaan 7.' });
    if (kind === 'circD') { var d = rad * 2; return Q('Diameter sebuah bulatan ialah <b>' + d + ' cm</b>. Hitung lilitannya. (guna &pi; = <sup>22</sup>&frasl;<sub>7</sub>)', A.n(22 * d / 7), ['Lilitan = &pi; &times; diameter = <sup>22</sup>&frasl;<sub>7</sub> &times; ' + d + '.', d + ' &divide; 7 = ' + d / 7 + '; ' + d / 7 + ' &times; 22 = <b>' + 22 * d / 7 + '</b> cm.'], { skill: 'bulatan', unit: 'cm', hint: 'Lilitan = &pi; &times; diameter.' }); }
    return Q('Jejari sebuah bulatan ialah <b>' + rad + ' cm</b>. Hitung luasnya. (guna &pi; = <sup>22</sup>&frasl;<sub>7</sub>)', A.n(22 * rad * rad / 7), ['Luas bulatan = &pi; &times; jejari &times; jejari.', '= <sup>22</sup>&frasl;<sub>7</sub> &times; ' + rad + ' &times; ' + rad + '.', rad + ' &divide; 7 = ' + rad / 7 + '. Maka ' + 22 + ' &times; ' + rad / 7 + ' &times; ' + rad + ' = <b>' + 22 * rad * rad / 7 + '</b> cm<sup>2</sup>.'], { skill: 'bulatan', unit: 'cm²', kbat: true, hint: 'Luas = &pi;j&sup2;.' });
  };

  // ---------- koordinat ----------
  function grid(pts, mx) {
    mx = mx || 10; var S = 20, M = 26, W = M + mx * S + 12, s = '';
    for (var i = 0; i <= mx; i++) { s += '<line x1="' + (M + i * S) + '" y1="' + M * 0.3 + '" x2="' + (M + i * S) + '" y2="' + (M + mx * S - M * 0.3 + M * 0.3) + '" stroke="#cfd8e3"/><line x1="' + M + '" y1="' + (M * 0.3 + i * S) + '" x2="' + (M + mx * S) + '" y2="' + (M * 0.3 + i * S) + '" stroke="#cfd8e3"/>'; }
    var by = M * 0.3 + mx * S;
    s += '<line x1="' + M + '" y1="' + by + '" x2="' + (M + mx * S + 8) + '" y2="' + by + '" stroke="#333" stroke-width="2"/><line x1="' + M + '" y1="' + by + '" x2="' + M + '" y2="' + (M * 0.3 - 8) + '" stroke="#333" stroke-width="2"/>';
    for (i = 0; i <= mx; i++) { s += '<text x="' + (M + i * S) + '" y="' + (by + 14) + '" font-size="10" text-anchor="middle">' + i + '</text>'; if (i) s += '<text x="' + (M - 8) + '" y="' + (by - i * S + 3) + '" font-size="10" text-anchor="end">' + i + '</text>'; }
    pts.forEach(function (pt) { var cx = M + pt.x * S, cy = by - pt.y * S; s += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + (pt.c || '#e63946') + '"/><text x="' + (cx + 7) + '" y="' + (cy - 6) + '" font-size="13" font-weight="700" fill="#111">' + pt.l + '</text>'; });
    return U.svg(W, by + 22, s, 'grid');
  }
  G.coord = function (r, L, p) {
    var mx = p.max || 10, kind = r.pick(p.kinds || ['read', 'dist', 'plot']), x = r.int(1, mx), y = r.int(1, mx);
    if (kind === 'read') return Q('Nyatakan koordinat titik <b>P</b>. (tulis seperti <i>3, 5</i>; ingat: <b>mengufuk dahulu</b>, kemudian mencancang)' + figs([grid([{ x: x, y: y, l: 'P' }], mx)]), A.xy(x, y), ['Koordinat ditulis <b>(x, y)</b>: x = jarak <b>mengufuk</b> (mendatar) dari asalan, y = jarak <b>mencancang</b> (menegak).', 'Dari asalan (0, 0) bergerak ke kanan <b>' + x + '</b> unit.', 'Kemudian bergerak ke atas <b>' + y + '</b> unit sampai titik P.', 'Koordinat P = <b>(' + x + ', ' + y + ')</b>.'], { skill: 'koordinat', hint: 'Ke kanan dahulu (x), kemudian ke atas (y). "Jalan dulu, baru panjat tangga."' });
    if (kind === 'plot') { var cand = [[x, y]]; while (cand.length < 4) { var a = r.int(1, mx), b = r.int(1, mx); if (!cand.some(function (c) { return c[0] === a && c[1] === b; })) cand.push([a, b]); } var tgt = r.int(0, 3), lab = ['A', 'B', 'C', 'D'], sh = r.shuf(cand), t = sh[tgt]; var pts = sh.map(function (c, i) { return { x: c[0], y: c[1], l: lab[i] }; }); return MC(r, 'Titik manakah mempunyai koordinat <b>(' + t[0] + ', ' + t[1] + ')</b>?' + figs([grid(pts, mx)]), lab[tgt], lab.filter(function (l) { return l !== lab[tgt]; }), ['Mula di asalan (0, 0). Bergerak ke kanan ' + t[0] + ' unit, kemudian ke atas ' + t[1] + ' unit.', 'Titik yang ditemui ialah <b>' + lab[tgt] + '</b>.'], { skill: 'koordinat', hint: 'Ke kanan dahulu (x), kemudian ke atas (y).' }); }
    var horiz = r.chance(.5), y2 = r.int(1, mx), x1 = r.int(1, mx - 2), x2 = r.int(x1 + 1, mx), P1 = { x: x1, y: y2, l: 'A' }, P2 = { x: x2, y: y2, l: 'B' };
    if (!horiz) { P1 = { x: y2, y: x1, l: 'A' }; P2 = { x: y2, y: x2, l: 'B' }; }
    return Q('Cari jarak ' + (horiz ? 'mengufuk' : 'mencancang') + ' antara titik <b>A (' + P1.x + ', ' + P1.y + ')</b> dengan titik <b>B (' + P2.x + ', ' + P2.y + ')</b>, dalam unit.' + figs([grid([P1, P2], mx)]), A.n(x2 - x1), ['Kedua-dua titik mempunyai ' + (horiz ? 'nilai y yang sama (' + y2 + ')' : 'nilai x yang sama (' + y2 + ')') + ', jadi jaraknya ' + (horiz ? 'mengufuk' : 'mencancang') + '.', 'Tolak ' + (horiz ? 'nilai x' : 'nilai y') + ': ' + x2 + ' &minus; ' + x1 + ' = <b>' + (x2 - x1) + '</b> unit.'], { skill: 'koordinat', unit: 'unit', hint: 'Tolak koordinat yang berbeza (besar tolak kecil).' });
  };

  // ---------- data ----------
  var ICONS = ['🍎', '🍌', '🍇', '🍊', '🍉', '🍓'];
  G.pict = function (r, L, p) {
    var k = r.pick(L === 1 ? [1, 2] : [2, 5, 10]), cats = r.shuf(['Ali', 'Siti', 'Mei Ling', 'Muthu', 'Farah']).slice(0, 4), ic = r.pick(ICONS), vals = cats.map(function () { return r.int(1, 7); });
    var half = L === 3 && k % 2 === 0, halves = vals.map(function () { return half && r.chance(.5); });
    var tab = '<table class="pict"><tr><th>Murid</th><th>Bilangan ' + ic + '</th></tr>' + cats.map(function (c, i) { return '<tr><td>' + c + '</td><td>' + new Array(vals[i] + 1).join(ic) + (halves[i] ? '<span class="half">' + ic + '</span>' : '') + '</td></tr>'; }).join('') + '</table><div class="note">' + ic + ' mewakili <b>' + k + '</b> biji' + (half ? ' (separuh ' + ic + ' = ' + k / 2 + ' biji)' : '') + '</div>';
    var tot = vals.map(function (v, i) { return v * k + (halves[i] ? k / 2 : 0); });
    var kind = r.pick(['read', 'sum', 'diff']), i1 = r.int(0, 3), i2 = (i1 + r.int(1, 3)) % 4;
    if (kind === 'read') return Q('Berapakah bilangan buah yang dimiliki oleh <b>' + cats[i1] + '</b>?' + tab, A.n(tot[i1]), ['Satu ' + ic + ' = ' + k + ' biji.', 'Bilang ' + ic + ' bagi ' + cats[i1] + ': ' + vals[i1] + (halves[i1] ? ' dan separuh' : '') + '.', vals[i1] + ' &times; ' + k + (halves[i1] ? ' + ' + k / 2 : '') + ' = <b>' + tot[i1] + '</b> biji.'], { skill: 'data', unit: 'biji', hint: 'Bilang ikon, darab dengan nilai satu ikon.' });
    if (kind === 'sum') return Q('Berapakah jumlah buah yang dimiliki oleh <b>' + cats[i1] + '</b> dan <b>' + cats[i2] + '</b>?' + tab, A.n(tot[i1] + tot[i2]), ['Cari bilangan setiap murid: ' + cats[i1] + ' = ' + tot[i1] + '; ' + cats[i2] + ' = ' + tot[i2] + '.', 'Jumlah = ' + tot[i1] + ' + ' + tot[i2] + ' = <b>' + (tot[i1] + tot[i2]) + '</b> biji.'], { skill: 'data', unit: 'biji', hint: 'Tukar ikon kepada nombor dahulu.' });
    return Q('<b>' + cats[i1] + '</b> mempunyai berapa biji lebih banyak (atau kurang) daripada <b>' + cats[i2] + '</b>? (tulis beza positif)' + tab, A.n(Math.abs(tot[i1] - tot[i2])), ['' + cats[i1] + ' = ' + tot[i1] + ' biji; ' + cats[i2] + ' = ' + tot[i2] + ' biji.', 'Beza = besar &minus; kecil = ' + Math.max(tot[i1], tot[i2]) + ' &minus; ' + Math.min(tot[i1], tot[i2]) + ' = <b>' + Math.abs(tot[i1] - tot[i2]) + '</b> biji.'], { skill: 'data', unit: 'biji', hint: 'Tolak nombor kecil daripada yang besar.' });
  };

  function barSVG(labels, vals, ymax, step, title) {
    var W = 260, Hh = 170, L0 = 36, B = 140, sc = (B - 14) / ymax, s = '', bw = Math.min(36, (W - L0 - 10) / labels.length - 10), cols = ['#4361ee', '#f72585', '#4cc9f0', '#ffb703', '#2ec4b6', '#9d4edd'];
    for (var y = 0; y <= ymax; y += step) s += '<line x1="' + L0 + '" y1="' + (B - y * sc).toFixed(1) + '" x2="' + (W - 6) + '" y2="' + (B - y * sc).toFixed(1) + '" stroke="#dde3ec"/><text x="' + (L0 - 5) + '" y="' + (B - y * sc + 3).toFixed(1) + '" font-size="10" text-anchor="end">' + y + '</text>';
    s += '<line x1="' + L0 + '" y1="' + B + '" x2="' + (W - 6) + '" y2="' + B + '" stroke="#333" stroke-width="2"/><line x1="' + L0 + '" y1="6" x2="' + L0 + '" y2="' + B + '" stroke="#333" stroke-width="2"/>';
    labels.forEach(function (l, i) { var x = L0 + 10 + i * ((W - L0 - 16) / labels.length), h = vals[i] * sc; s += '<rect x="' + x.toFixed(1) + '" y="' + (B - h).toFixed(1) + '" width="' + bw + '" height="' + h.toFixed(1) + '" fill="' + cols[i % cols.length] + '"/><text x="' + (x + bw / 2).toFixed(1) + '" y="' + (B + 13) + '" font-size="10" text-anchor="middle">' + l + '</text>'; });
    s += '<text x="' + (W / 2) + '" y="' + (Hh - 4) + '" font-size="11" text-anchor="middle" font-weight="700">' + (title || '') + '</text>';
    return U.svg(W, Hh, s, 'bar');
  }
  G.bar = function (r, L, p) {
    var pool = r.pick([['Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat'], ['Epal', 'Oren', 'Pisang', 'Anggur'], ['Bola', 'Badminton', 'Renang', 'Silat', 'Catur']]), n = pool.length, st = r.pick([5, 10]), vals = pool.map(function () { return st * r.int(1, 8) }), ymax = Math.max.apply(null, vals) + st;
    ymax = Math.ceil(ymax / st) * st; var title = pool[0] === 'Isnin' ? 'Bilangan pengunjung perpustakaan' : pool[0] === 'Epal' ? 'Buah kegemaran murid' : 'Sukan kegemaran murid', fig = figs([barSVG(pool, vals, ymax, st, title)]);
    var kind = r.pick(L === 1 ? ['read', 'max'] : p.mean ? ['read', 'sum', 'diff', 'mean'] : ['read', 'sum', 'diff']), i = r.int(0, n - 1), j = (i + r.int(1, n - 1)) % n, tot = vals.reduce(function (a, b) { return a + b; }, 0);
    if (kind === 'read') return Q('Berapakah nilai bagi <b>' + pool[i] + '</b>?' + fig, A.n(vals[i]), ['Cari palang <b>' + pool[i] + '</b> pada paksi mengufuk.', 'Ikut hujung atas palang itu ke kiri sehingga bertemu paksi nilai. Skala: setiap garisan = ' + st + '.', 'Nilai = <b>' + vals[i] + '</b>.'], { skill: 'data', hint: 'Lihat hujung palang dan baca skala di sebelah kiri.' });
    if (kind === 'max') { var mi = vals.indexOf(Math.max.apply(null, vals)); return Q('Berapakah nilai yang <b>tertinggi</b> dalam carta ini?' + fig, A.n(vals[mi]), ['Cari palang yang paling tinggi: <b>' + pool[mi] + '</b>.', 'Nilainya ialah <b>' + vals[mi] + '</b>.'], { skill: 'data', hint: 'Palang paling tinggi = nilai terbesar.' }); }
    if (kind === 'sum') return Q('Berapakah jumlah bagi <b>' + pool[i] + '</b> dan <b>' + pool[j] + '</b>?' + fig, A.n(vals[i] + vals[j]), [pool[i] + ' = ' + vals[i] + '; ' + pool[j] + ' = ' + vals[j] + '.', 'Jumlah = ' + vals[i] + ' + ' + vals[j] + ' = <b>' + (vals[i] + vals[j]) + '</b>.'], { skill: 'data', hint: 'Baca kedua-dua palang, kemudian tambah.' });
    if (kind === 'diff') return Q('Berapakah beza antara <b>' + pool[i] + '</b> dengan <b>' + pool[j] + '</b>? (tulis beza positif)' + fig, A.n(Math.abs(vals[i] - vals[j])), [pool[i] + ' = ' + vals[i] + '; ' + pool[j] + ' = ' + vals[j] + '.', 'Beza = ' + Math.max(vals[i], vals[j]) + ' &minus; ' + Math.min(vals[i], vals[j]) + ' = <b>' + Math.abs(vals[i] - vals[j]) + '</b>.'], { skill: 'data', hint: 'Besar tolak kecil.' });
    var adj = vals.slice(); var sum = adj.reduce(function (a, b) { return a + b; }, 0); var rem = sum % n; if (rem) { adj[0] += n - rem; } ymax = Math.ceil((Math.max.apply(null, adj) + st) / st) * st; var sum2 = adj.reduce(function (a, b) { return a + b; }, 0);
    return Q('Cari <b>min</b> (purata) bagi data dalam carta palang ini.' + figs([barSVG(pool, adj, ymax, st, title)]), A.n(sum2 / n), ['Baca semua nilai: ' + adj.join(', ') + '.', 'Jumlah semua nilai = ' + adj.join(' + ') + ' = ' + sum2 + '.', 'Min = jumlah &divide; bilangan data = ' + sum2 + ' &divide; ' + n + ' = <b>' + sum2 / n + '</b>.'], { skill: 'data', kbat: true, hint: 'Min = jumlah semua nilai &divide; bilangan nilai.' });
  };

  var PCOL = ['#4361ee', '#f72585', '#4cc9f0', '#ffb703', '#2ec4b6'];
  function pieSVG(labels, pcs, hid) {
    var s = '', a0 = -Math.PI / 2, cx = 70, cy = 70, rr = 62;
    pcs.forEach(function (pc, i) { var a1 = a0 + pc / 100 * 2 * Math.PI, x0 = cx + rr * Math.cos(a0), y0 = cy + rr * Math.sin(a0), x1 = cx + rr * Math.cos(a1), y1 = cy + rr * Math.sin(a1); s += '<path d="M' + cx + ',' + cy + ' L' + x0.toFixed(1) + ',' + y0.toFixed(1) + ' A' + rr + ',' + rr + ' 0 ' + (pc > 50 ? 1 : 0) + ' 1 ' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Z" fill="' + PCOL[i] + '" stroke="#fff" stroke-width="2"/>'; var am = (a0 + a1) / 2; s += '<text x="' + (cx + rr * .62 * Math.cos(am)).toFixed(1) + '" y="' + (cy + rr * .62 * Math.sin(am) + 4).toFixed(1) + '" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">' + (hid === i ? '?' : pc + '%') + '</text>'; a0 = a1; });
    labels.forEach(function (l, i) { s += '<rect x="150" y="' + (24 + i * 20) + '" width="12" height="12" fill="' + PCOL[i] + '"/><text x="168" y="' + (34 + i * 20) + '" font-size="12">' + l + '</text>'; });
    return U.svg(250, 140, s, 'pie');
  }
  G.pie = function (r, L, p) {
    var sets = [[10, 20, 30, 40], [25, 25, 50], [10, 15, 25, 50], [20, 30, 50], [5, 15, 30, 50], [10, 20, 20, 50]], pcs = r.pick(sets).slice(), labels = r.shuf(['Nasi', 'Roti', 'Mi', 'Kuih', 'Bubur']).slice(0, pcs.length), T = r.pick([40, 80, 100, 120, 200, 400]), kind = L === 1 ? 'of' : r.pick(['of', 'of', 'miss']), idx = r.int(0, pcs.length - 1);
    if (kind === 'miss' && pcs.length > 2) { var hide = pcs.length - 1, sh = pcs.slice(0, hide), sum = sh.reduce(function (a, b) { return a + b; }, 0); return Q('Carta pai menunjukkan makanan kegemaran murid. Peratus bagi <b>' + labels[hide] + '</b> tidak dipaparkan. Berapakah peratusnya?' + figs([pieSVG(labels, pcs.slice(0, hide).concat([100 - sum]), hide)]), A.n(100 - sum), ['Jumlah semua sektor dalam carta pai = <b>100%</b>.', 'Tambah peratus yang diketahui: ' + sh.join(' + ') + ' = ' + sum + '%.', 'Peratus ' + labels[hide] + ' = 100% &minus; ' + sum + '% = <b>' + (100 - sum) + '%</b>.'], { skill: 'data', unit: '%', hint: 'Jumlah carta pai = 100%.' }); }
    var v = T * pcs[idx] / 100;
    return Q('Carta pai menunjukkan makanan kegemaran <b>' + T + ' orang murid</b>. Berapa orangkah yang memilih <b>' + labels[idx] + '</b>?' + figs([pieSVG(labels, pcs)]), A.n(v), ['Sektor <b>' + labels[idx] + '</b> = ' + pcs[idx] + '% daripada jumlah murid.', pcs[idx] + '% daripada ' + T + ' = ' + F(pcs[idx], 100) + ' &times; ' + T + '.', T + ' &divide; 100 = ' + T / 100 + '; ' + T / 100 + ' &times; ' + pcs[idx] + ' = <b>' + v + '</b> orang.'], { skill: 'data', unit: 'orang', hint: 'Cari peratus sektor itu daripada jumlah murid.' });
  };

  G.stats = function (r, L, p) {
    var kind = r.pick(p.kinds || ['mean', 'median', 'mode', 'range']), n = r.pick(L === 1 ? [5] : [5, 6, 7]), arr = [], i;
    if (kind === 'mean') { for (i = 0; i < n; i++) arr.push(r.int(2, 30)); var rm = arr.reduce(function (a, b) { return a + b; }, 0) % n; if (rm) arr[0] += n - rm; var s = arr.reduce(function (a, b) { return a + b; }, 0); return Q('Cari <b>min</b> bagi data berikut: <b class="big">' + arr.join(', ') + '</b>', A.n(s / n), ['Min (purata) = jumlah semua data &divide; bilangan data.', 'Jumlah = ' + arr.join(' + ') + ' = ' + s + '.', 'Bilangan data = ' + n + '.', 'Min = ' + s + ' &divide; ' + n + ' = <b>' + s / n + '</b>.'], { skill: 'data', hint: 'Tambah semua, bahagi dengan bilangan data.' }); }
    if (kind === 'median') { for (i = 0; i < n; i++) arr.push(r.int(2, 40)); var so = arr.slice().sort(function (a, b) { return a - b; }), med = n % 2 ? so[(n - 1) / 2] : (so[n / 2 - 1] + so[n / 2]) / 2; return Q('Cari <b>median</b> bagi data berikut: <b class="big">' + arr.join(', ') + '</b>', A.n(med), ['Median ialah nilai <b>di tengah</b> apabila data disusun dari kecil ke besar.', 'Susun: ' + so.join(', ') + '.', n % 2 ? 'Bilangan data ' + n + ' (ganjil). Nilai tengah ialah yang ke-' + (n + 1) / 2 + ' = <b>' + med + '</b>.' : 'Bilangan data ' + n + ' (genap). Dua nilai tengah ialah ' + so[n / 2 - 1] + ' dan ' + so[n / 2] + '. Median = (' + so[n / 2 - 1] + ' + ' + so[n / 2] + ') &divide; 2 = <b>' + med + '</b>.'], { skill: 'data', hint: 'Susun dahulu! Kemudian ambil nilai tengah.' }); }
    if (kind === 'mode') { var m = r.int(3, 20), others = []; while (others.length < n - 3) { var x = r.int(2, 25); if (x !== m && others.indexOf(x) < 0) others.push(x); } arr = r.shuf([m, m, m].concat(others)); return Q('Cari <b>mod</b> bagi data berikut: <b class="big">' + arr.join(', ') + '</b>', A.n(m), ['Mod ialah nilai yang <b>paling kerap</b> muncul.', 'Bilang: ' + Array.from(new Set(arr)).map(function (v) { return v + ' muncul ' + arr.filter(function (z) { return z === v; }).length + ' kali'; }).join('; ') + '.', 'Mod = <b>' + m + '</b>.'], { skill: 'data', hint: 'Cari nombor yang paling banyak berulang.' }); }
    for (i = 0; i < n; i++) arr.push(r.int(2, 60)); var mxv = Math.max.apply(null, arr), mnv = Math.min.apply(null, arr);
    return Q('Cari <b>julat</b> bagi data berikut: <b class="big">' + arr.join(', ') + '</b>', A.n(mxv - mnv), ['Julat = nilai terbesar &minus; nilai terkecil.', 'Terbesar = ' + mxv + '; terkecil = ' + mnv + '.', 'Julat = ' + mxv + ' &minus; ' + mnv + ' = <b>' + (mxv - mnv) + '</b>.'], { skill: 'data', hint: 'Besar tolak kecil.' });
  };
})(typeof window !== 'undefined' ? window : globalThis);
