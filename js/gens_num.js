/* gens_num.js - penjana soalan: nombor, operasi asas, operasi bergabung, anu, masalah cerita */
(function (root) {
  var U = root.U, G = root.G = root.G || {};
  var N = U.N, NB = ' ';
  var names = ['Ali', 'Abu', 'Siti', 'Aminah', 'Mei Ling', 'Muthu', 'Kumar', 'Farah', 'Daniel', 'Aisyah', 'Ah Seng', 'Devi', 'Hakim', 'Nurul', 'Jasmine', 'Zul', 'Hui Min', 'Raju', 'Balqis', 'Haziq'];
  var items = ['biji guli', 'keping kad', 'batang pensel', 'buah buku', 'biji epal', 'kuntum bunga', 'ekor ikan', 'helai kertas', 'biji kuih', 'batang pen', 'biji oren', 'keping setem'];
  function rd(r, d) { return r.int(Math.pow(10, d - 1), Math.pow(10, d) - 1); }
  function nm(r, n) { return r.shuf(names).slice(0, n); }
  var A = {
    n: function (v) { return { t: 'n', v: v }; },
    f: function (n, d, simp) { return { t: 'f', v: n / d, n: n, d: d, simp: !!simp }; },
    time: function (h, m) { return { t: 'time', h: h, m: m }; },
    xy: function (x, y) { return { t: 'xy', x: x, y: y }; },
    ratio: function (a, b) { return { t: 'ratio', p: [a, b] }; },
    qr: function (q, r) { return { t: 'qr', q: q, r: r }; }
  };
  function Q(q, a, steps, o) {
    var x = { q: q, a: a, steps: steps, skill: 'umum', unit: '', hint: 'Baca soalan dua kali. Tulis apa yang diberi dan apa yang dicari.' };
    for (var k in o) x[k] = o[k];
    return x;
  }
  function MC(r, q, correct, wrongs, steps, o) {
    var opts = [correct].concat(wrongs.filter(function (w) { return w !== correct; }));
    var seen = {}, uniq = [];
    opts.forEach(function (x) { if (!seen[x]) { seen[x] = 1; uniq.push(x); } });
    var sh = r.shuf(uniq);
    var x = Q(q, { t: 'mc', i: sh.indexOf(correct) }, steps, o);
    x.mc = sh; return x;
  }
  G.H = { A: A, Q: Q, MC: MC, rd: rd, nm: nm, names: names, items: items };
  function markNum(s, idxs) {
    var out = '';
    for (var k = 0; k < s.length; k++) {
      var rem = s.length - k;
      if (k > 0 && rem % 3 === 0 && s.length >= 4) out += NB;
      out += idxs.indexOf(k) >= 0 ? '<u class="mk">' + s[k] + '</u>' : s[k];
    }
    return out;
  }
  var PLACE = ['sa', 'puluh', 'ratus', 'ribu', 'puluh ribu', 'ratus ribu', 'juta'];
  function ev(x, op, y) { return op === '+' ? x + y : op === '-' ? x - y : op === '*' ? x * y : x / y; }
  var SYM = { '+': '+', '-': '&minus;', '*': '&times;', '/': '&divide;' };
  function carryCount(nums) {
    var D = nums.map(function (n) { return String(n).split('').reverse().map(Number); }), c = 0, k = 0, i;
    for (i = 0; i < 8; i++) { var s = c; D.forEach(function (d) { s += d[i] || 0; }); c = Math.floor(s / 10); if (c) k++; }
    return k;
  }
  function borrowCount(a, b) {
    var A_ = String(a).split('').reverse().map(Number), B_ = String(b).split('').reverse().map(Number), br = 0, k = 0;
    for (var i = 0; i < A_.length; i++) { var cur = A_[i] - br, bd = B_[i] || 0; if (cur < bd) { br = 1; k++; } else br = 0; }
    return k;
  }

  // ---------- nilai tempat, nilai digit ----------
  G.val = function (r, L, p) {
    var d = p.d || 4, dd = Math.max(2, d - (L === 1 ? 1 : 0)), n, s, idxs;
    do { n = rd(r, dd); s = String(n); idxs = []; for (var i = 0; i < s.length; i++) if (s[i] !== '0') idxs.push(i); } while (idxs.length < 2);
    var hdr = U.vt([{ s: n }]);
    if (L < 3) {
      var i1 = r.pick(idxs), dg = +s[i1], pos = s.length - 1 - i1, val = dg * Math.pow(10, pos);
      return Q('Nyatakan nilai digit bergaris dalam nombor <b class="big">' + markNum(s, [i1]) + '</b>.', A.n(val), [
        'Tulis nombor dalam jadual nilai tempat (Sa = sa, P = puluh, R = ratus, Rb = ribu, PRb = puluh ribu, RRb = ratus ribu, J = juta):' + hdr,
        'Digit <b>' + dg + '</b> berada di lajur <b>' + PLACE[pos] + '</b>' + (pos ? ' (ada ' + pos + ' angka di sebelah kanannya)' : '') + '.',
        'Nilai digit = digit &times; nilai lajur = ' + dg + ' &times; ' + N(Math.pow(10, pos)) + ' = <b>' + N(val) + '</b>.'
      ], { skill: 'nilaitempat', hint: 'Lihat berapa angka di sebelah kanan digit itu. Itulah bilangan sifar yang perlu ditambah.' });
    }
    var two = r.shuf(idxs).slice(0, 2), vs = two.map(function (i) { return +s[i] * Math.pow(10, s.length - 1 - i); });
    return Q('Cari hasil tambah nilai bagi dua digit bergaris dalam nombor <b class="big">' + markNum(s, two) + '</b>.', A.n(vs[0] + vs[1]), [
      'Tulis dalam jadual nilai tempat:' + hdr,
      'Digit bergaris pertama ialah ' + s[two[0]] + ' di lajur ' + PLACE[s.length - 1 - two[0]] + ' &rarr; nilai = <b>' + N(vs[0]) + '</b>.',
      'Digit bergaris kedua ialah ' + s[two[1]] + ' di lajur ' + PLACE[s.length - 1 - two[1]] + ' &rarr; nilai = <b>' + N(vs[1]) + '</b>.',
      'Hasil tambah = ' + N(vs[0]) + ' + ' + N(vs[1]) + ' = <b>' + N(vs[0] + vs[1]) + '</b>.'
    ], { skill: 'nilaitempat', hint: 'Cari nilai setiap digit bergaris dahulu, kemudian tambahkan.' });
  };

  G.words2num = function (r, L, p) {
    var d = p.d || 4, dd = Math.max(2, d - (L === 1 ? 1 : 0)), n;
    do { n = rd(r, dd); } while (String(n).replace(/0/g, '').length < 2);
    var s = String(n), parts = [];
    for (var i = 0; i < s.length; i++) if (s[i] !== '0') parts.push(N(+s[i] * Math.pow(10, s.length - 1 - i)));
    return Q('Tulis <b class="big">' + U.words(n) + '</b> dalam angka.', A.n(n), [
      'Pecahkan ayat kepada bahagian nilai tempat.',
      'Setiap bahagian ditulis sebagai nombor: ' + parts.join(' + ') + '.',
      'Jika sesuatu nilai tempat tidak disebut (cth. tiada "puluh"), tulis <b>0</b> pada tempat itu.',
      'Jawapan: ' + parts.join(' + ') + ' = <b>' + N(n) + '</b>.'
    ], { skill: 'sebut', hint: 'Tulis ribu, ratus, puluh dan sa satu demi satu. Tempat yang tidak disebut ialah 0.' });
  };

  G.num2words = function (r, L, p) {
    var d = p.d || 4, dd = Math.max(2, d - (L === 1 ? 1 : 0)), n = rd(r, dd), s = String(n), wr = [];
    var tries = 0;
    while (wr.length < 3 && tries++ < 50) {
      var a = s.split(''), i = r.int(0, s.length - 1), j = r.int(0, s.length - 1);
      if (r.chance(.5) && i !== j) { var t = a[i]; a[i] = a[j]; a[j] = t; } else { a[i] = String((+a[i] + r.int(1, 8)) % 10); }
      if (a[0] === '0') continue;
      var m = parseInt(a.join(''), 10);
      if (m !== n && wr.indexOf(U.words(m)) < 0) wr.push(U.words(m));
    }
    var c = U.words(n);
    return MC(r, 'Nombor <b class="big">' + N(n) + '</b> disebut sebagai ...', c, wr, [
      'Baca nombor dari kiri ke kanan mengikut nilai tempat.',
      'Setiap digit ada nilai: ' + s.split('').map(function (x, k) { return x + ' (' + PLACE[s.length - 1 - k] + ')'; }).join(', ') + '.',
      'Jadi nombor itu disebut: <b>' + c + '</b>.'
    ], { skill: 'sebut', hint: 'Sebut nilai tempat paling kiri dahulu, contohnya "... ribu ... ratus ...".' });
  };

  G.expand = function (r, L, p) {
    var d = p.d || 4, dd = Math.max(2, d - (L === 1 ? 1 : 0)), n;
    do { n = rd(r, dd); } while (String(n).replace(/0/g, '').length < 3);
    var s = String(n), parts = [], idx = [];
    for (var i = 0; i < s.length; i++) if (s[i] !== '0') { parts.push(+s[i] * Math.pow(10, s.length - 1 - i)); idx.push(i); }
    if (L === 1 || r.chance(.5) && L === 2) {
      return Q('Tulis nombor bagi <b class="big">' + parts.map(N).join(' + ') + '</b>.', A.n(n), [
        'Tambah semua nilai digit: ' + parts.map(N).join(' + ') + '.',
        'Setiap nilai berada pada lajur yang berbeza, jadi tulis digit pada lajur masing-masing dan beri 0 pada lajur kosong.',
        'Jawapan = <b>' + N(n) + '</b>.'
      ], { skill: 'nilaitempat', hint: 'Letakkan setiap nilai pada lajur nilai tempatnya.' });
    }
    var k = r.int(0, parts.length - 1), miss = parts[k];
    var disp = parts.map(function (x, j) { return j === k ? '<span class="box">?</span>' : N(x); }).join(' + ');
    return Q('<b class="big">' + N(n) + ' = ' + disp + '</b><br>Berapakah nilai yang hilang?', A.n(miss), [
      'Pecahkan ' + N(n) + ' mengikut nilai tempat: ' + parts.map(N).join(' + ') + '.',
      'Bandingkan dengan soalan. Nilai yang tiada ialah <b>' + N(miss) + '</b>.'
    ], { skill: 'nilaitempat', hint: 'Pecahkan nombor itu mengikut nilai tempat dahulu.' });
  };

  G.cmp = function (r, L, p) {
    var d = p.d || 4, dd = Math.max(2, d - (L === 1 ? 1 : 0)), k = L === 1 ? 3 : 4, set = {}, arr = [], base;
    if (L === 3) { base = Math.floor(rd(r, dd) / 100) * 100; while (arr.length < k) { var x = base + r.int(0, 99); if (!set[x]) { set[x] = 1; arr.push(x); } } }
    else while (arr.length < k) { var y = rd(r, dd); if (!set[y]) { set[y] = 1; arr.push(y); } }
    var kind = r.pick(L === 1 ? ['terbesar', 'terkecil'] : ['terbesar', 'terkecil', 'kedua terbesar', 'kedua terkecil']);
    var asc = arr.slice().sort(function (a, b) { return a - b; }), ans;
    ans = kind === 'terbesar' ? asc[k - 1] : kind === 'terkecil' ? asc[0] : kind === 'kedua terbesar' ? asc[k - 2] : asc[1];
    return Q('Antara nombor berikut, yang manakah nombor <b>' + kind + '</b>?<br><b class="big">' + arr.map(N).join(' &nbsp; ') + '</b>', A.n(ans), [
      'Bandingkan nombor dari digit paling kiri (nilai tempat paling besar). Jika sama, bandingkan digit seterusnya.',
      'Susun dari paling kecil ke paling besar: <b>' + asc.map(N).join(' &lt; ') + '</b>.',
      'Nombor ' + kind + ' ialah <b>' + N(ans) + '</b>.'
    ], { skill: 'banding', hint: 'Susun nombor dahulu dari kecil ke besar, kemudian pilih yang diminta.' });
  };

  G.round = function (r, L, p) {
    var tos = p.to || [10, 100], to = r.pick(L === 1 ? tos.slice(0, 1) : tos), d = p.d || 4;
    var n; do { n = rd(r, Math.max(String(to).length + 1, d)); } while (n % to === 0);
    var nxt = Math.floor(n / (to / 10)) % 10, fl = Math.floor(n / to) * to, ans = nxt >= 5 ? fl + to : fl;
    var nmP = PLACE[String(to).length - 1];
    return Q('Bundarkan <b class="big">' + N(n) + '</b> kepada ' + nmP + ' yang terdekat.', A.n(ans), [
      'Cari lajur ' + nmP + '. Lihat digit di <b>sebelah kanannya</b>, iaitu <b>' + nxt + '</b>.',
      nxt >= 5 ? 'Digit ' + nxt + ' ialah 5 atau lebih, jadi digit di lajur ' + nmP + ' <b>dinaikkan 1</b>.' : 'Digit ' + nxt + ' kurang daripada 5, jadi digit di lajur ' + nmP + ' <b>kekal sama</b>.',
      'Semua digit di sebelah kanan ditukar menjadi sifar.',
      N(n) + ' &asymp; <b>' + N(ans) + '</b>'
    ], { skill: 'bundar', hint: 'Digit sebelah kanan 5, 6, 7, 8, 9 &rarr; naik. Digit 0, 1, 2, 3, 4 &rarr; kekal.', err: nxt >= 5 ? [{ v: fl, msg: 'Digit ' + nxt + ' ialah 5 ke atas, jadi perlu dinaikkan 1.' }] : [{ v: fl + to, msg: 'Digit ' + nxt + ' kurang daripada 5, jadi tidak perlu naik.' }] });
  };

  G.pattern = function (r, L, p) {
    var mx = p.max || 100, a, st, seq = [], desc, ans, steps, len = 6, k, hint;
    if (L === 3 && (p.mul !== false) && r.chance(.4)) {
      a = r.int(1, 5); st = r.int(2, 3);
      for (var i = 0; i < len; i++) seq.push(a * Math.pow(st, i));
      k = r.int(3, 5); ans = seq[k]; desc = 'darab ' + st;
      var shown = seq.map(function (x, j) { return j === k ? '<span class="box">?</span>' : N(x); }).join(', ');
      return Q('Lengkapkan pola nombor.<br><b class="big">' + shown + '</b>', A.n(ans), [
        'Lihat hubungan antara dua nombor berturutan: ' + N(seq[1]) + ' &divide; ' + N(seq[0]) + ' = ' + st + '.',
        'Pola: <b>setiap nombor didarab dengan ' + st + '</b>.',
        'Nombor yang hilang = ' + N(seq[k - 1]) + ' &times; ' + st + ' = <b>' + N(ans) + '</b>.'
      ], { skill: 'pola', hint: 'Bahagi dua nombor berturutan untuk cari pendarab.' });
    }
    var stepOptions = L === 1 ? [2, 5, 10] : L === 2 ? [3, 4, 6, 7, 8, 9, 11, 12, 15, 20, 25] : [13, 14, 17, 25, 50, 75, 100, 125, 250];
    st = r.pick(stepOptions); if (st * 6 > mx) st = Math.max(1, Math.floor(mx / 8));
    var sign = (L === 1 || r.chance(.5)) ? 1 : -1;
    a = sign === 1 ? r.int(0, Math.max(1, Math.floor(mx / 4))) : r.int(Math.min(mx, st * 7), mx);
    for (i = 0; i < len; i++) seq.push(a + sign * st * i);
    if (seq[len - 1] < 0) { sign = 1; seq = []; for (i = 0; i < len; i++) seq.push(a + st * i); }
    k = r.int(2, 5); ans = seq[k];
    var sh = seq.map(function (x, j) { return j === k ? '<span class="box">?</span>' : N(x); }).join(', ');
    var sg = seq[1] > seq[0] ? 1 : -1;
    return Q('Lengkapkan pola nombor.<br><b class="big">' + sh + '</b>', A.n(ans), [
      'Cari beza antara dua nombor berturutan: ' + N(seq[1]) + ' ' + (sg > 0 ? '&minus; ' + N(seq[0]) : '&minus; ' + N(seq[0])) + ' = ' + (sg * st > 0 ? '+' : '&minus;') + st + '.',
      'Pola: <b>' + (sg > 0 ? 'tambah ' : 'tolak ') + st + '</b> setiap kali.',
      'Nombor yang hilang = ' + N(seq[k - 1]) + (sg > 0 ? ' + ' : ' &minus; ') + st + ' = <b>' + N(ans) + '</b>.',
      'Semak: nombor selepasnya ' + N(seq[k + 1] !== undefined ? seq[k + 1] : ans + sg * st) + ' = ' + N(ans) + (sg > 0 ? ' + ' : ' &minus; ') + st + ' &#10003;'
    ], { skill: 'pola', hint: 'Tolak dua nombor yang bersebelahan untuk dapat beza (pola).' });
  };

  G.oddeven = function (r, L, p) {
    var mx = p.max || 100, even = r.chance(.5), ans, wr = [], s = {};
    ans = r.int(1, mx); while ((ans % 2 === 0) !== even) ans = r.int(1, mx);
    while (wr.length < 3) { var x = r.int(1, mx); if (((x % 2 === 0) !== even) === false && !s[x] && x !== ans) { s[x] = 1; wr.push(N(x)); } }
    return MC(r, 'Antara nombor berikut, yang manakah nombor <b>' + (even ? 'genap' : 'ganjil') + '</b>?', N(ans), wr, [
      'Nombor genap berakhir dengan 0, 2, 4, 6 atau 8. Nombor ganjil berakhir dengan 1, 3, 5, 7 atau 9.',
      'Lihat angka terakhir setiap pilihan. Nombor <b>' + N(ans) + '</b> berakhir dengan ' + (ans % 10) + ', maka ia nombor ' + (even ? 'genap' : 'ganjil') + '.'
    ], { skill: 'nilaitempat', hint: 'Lihat angka paling kanan sahaja.' });
  };

  var PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
  G.prime = function (r, L, p) {
    var prime = r.chance(.5), comp = [], c, s = {};
    for (c = 4; c < 50; c++) if (PR.indexOf(c) < 0) comp.push(c);
    var ans, wr = [];
    if (prime) { ans = r.pick(PR.filter(function (x) { return x > 4; })); wr = r.shuf(comp).slice(0, 3); }
    else { ans = r.pick(comp); wr = r.shuf(PR).slice(0, 3); }
    function fcts(n) { var f = []; for (var i = 1; i <= n; i++) if (n % i === 0) f.push(i); return f; }
    var st = [(prime ? 'Nombor perdana hanya mempunyai <b>2 faktor</b>: 1 dan nombor itu sendiri.' : 'Nombor gubahan mempunyai <b>lebih daripada 2 faktor</b>.')];
    [ans].concat(wr).forEach(function (x) { st.push('Faktor bagi ' + x + ': ' + fcts(x).join(', ') + ' &rarr; ' + (fcts(x).length === 2 ? 'perdana' : 'gubahan') + '.'); });
    st.push('Jawapan: <b>' + ans + '</b>.');
    return MC(r, 'Antara nombor berikut, yang manakah nombor <b>' + (prime ? 'perdana' : 'gubahan') + '</b>?', String(ans), wr.map(String), st, { skill: 'faktor', hint: 'Senaraikan semua faktor. Perdana: tepat 2 faktor.' });
  };

  G.fsg = function (r, L, p) {
    var pairs = [[4, 6], [6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18], [4, 10], [6, 10], [8, 20], [12, 16], [15, 20], [18, 24], [14, 21]], pr = r.pick(pairs), a = pr[0], b = pr[1], g = U.gcd(a, b), l = U.lcm(a, b), gq = r.chance(.5);
    function mult(n, k) { var o = []; for (var i = 1; i <= k; i++) o.push(n * i); return o; }
    function fct(n) { var f = []; for (var i = 1; i <= n; i++) if (n % i === 0) f.push(i); return f; }
    if (gq) return Q('Cari <b>gandaan sepunya terkecil</b> (GSTK) bagi <b>' + a + '</b> dan <b>' + b + '</b>.', A.n(l), [
      'Tulis gandaan ' + a + ': ' + mult(a, Math.ceil(l / a) + 1).join(', ') + '.',
      'Tulis gandaan ' + b + ': ' + mult(b, Math.ceil(l / b) + 1).join(', ') + '.',
      'Gandaan yang sama (sepunya) yang paling kecil ialah <b>' + l + '</b>.'
    ], { skill: 'faktor', hint: 'Senaraikan gandaan kedua-dua nombor sehingga jumpa yang sama.' });
    return Q('Cari <b>faktor sepunya terbesar</b> (FSTB) bagi <b>' + a + '</b> dan <b>' + b + '</b>.', A.n(g), [
      'Faktor bagi ' + a + ': ' + fct(a).join(', ') + '.',
      'Faktor bagi ' + b + ': ' + fct(b).join(', ') + '.',
      'Faktor yang sama (sepunya): ' + fct(a).filter(function (x) { return b % x === 0; }).join(', ') + '.',
      'Yang paling besar ialah <b>' + g + '</b>.'
    ], { skill: 'faktor', hint: 'Senaraikan semua faktor kedua-dua nombor, kemudian pilih yang sama dan terbesar.' });
  };

  // ---------- operasi asas ----------
  function pickNums(r, L, p, nt) {
    var d = p.d || 3, dd = L === 1 ? Math.max(1, d - 1) : d, max = p.max, tries = 0, nums;
    if (max) dd = String(max).length;
    for (; tries < 3000; tries++) {
      nums = []; for (var i = 0; i < nt; i++) nums.push(max ? r.int(p.min || 1, max) : rd(r, dd));
      var s = nums.reduce(function (x, y) { return x + y; }, 0);
      if (max && s > max) continue;
      var c = carryCount(nums);
      if (L === 1 && c === 0) return nums;
      if (L === 2 && c >= 1) return nums;
      if (L === 3 && (c >= 2 || nt === 3 && c >= 1)) return nums;
    }
    return nums;
  }
  G.add = function (r, L, p) {
    var nt = p.nt || 2; if (L === 3 && !p.max && p.nt3 !== false && r.chance(.5)) nt = 3;
    var nums = pickNums(r, L, p, nt), res = nums.reduce(function (x, y) { return x + y; }, 0);
    var w = U.addWork(nums), forms = [nums.map(N).join(' + ') + ' = ?', 'Hitung hasil tambah ' + nums.map(N).join(', ') + '.', 'Cari jumlah ' + nums.map(N).join(' dan ') + '.'];
    var nc = nums.map(function (n) { return String(n).split('').reverse().map(Number); }), nocarry = '', mxl = Math.max.apply(null, nums.map(function (n) { return String(n).length; }));
    for (var i = mxl - 1; i >= 0; i--) { var s = 0; nc.forEach(function (d) { s += d[i] || 0; }); nocarry += (s % 10); }
    var err = [];
    if (parseInt(nocarry, 10) !== res) err.push({ v: parseInt(nocarry, 10), msg: 'Awak mungkin terlupa <b>kumpul semula</b>. Jika jumlah satu lajur 10 atau lebih, tulis digit sa dan bawa digit puluh ke lajur sebelah.' });
    var steps = ['Susun nombor <b>menegak</b>. Pastikan sa di bawah sa, puluh di bawah puluh, dan seterusnya.', w.table].concat(w.steps);
    steps.push('Jawapan: ' + nums.map(N).join(' + ') + ' = <b>' + N(res) + '</b>.');
    steps.push('<b>Semak:</b> ' + N(res) + ' &minus; ' + N(nums[nums.length - 1]) + ' = ' + N(res - nums[nums.length - 1]) + (nt === 2 ? ' (sama dengan nombor pertama &#10003;)' : '') + '.');
    return Q('<b class="big">' + r.pick(forms) + '</b>', A.n(res), steps, { skill: 'tambah', err: err, hint: 'Mula dari lajur sa (paling kanan). Jika jumlah 10 atau lebih, kumpul semula.' });
  };

  G.sub = function (r, L, p) {
    var d = p.d || 3, dd = L === 1 ? Math.max(1, d - 1) : d, max = p.max, a, b, tries = 0;
    if (max) dd = String(max).length;
    for (; tries < 4000; tries++) {
      a = max ? r.int(p.min || 10, max) : rd(r, dd);
      if (L === 3 && !max && dd >= 3) { var sa = String(a).split(''); sa[1] = '0'; if (dd >= 4 && r.chance(.6)) sa[2] = '0'; a = parseInt(sa.join(''), 10); }
      b = max ? r.int(1, a - 1) : r.int(Math.max(1, Math.pow(10, Math.max(0, dd - 2))), Math.max(2, a - 1));
      if (a <= b) continue;
      var c = borrowCount(a, b);
      if (L === 1 && c === 0) break;
      if (L === 2 && c >= 1) break;
      if (L === 3 && c >= 2) break;
    }
    if (a <= b) { a = 100; b = 37; }
    var w = U.subWork(a, b), res = a - b;
    var A_ = String(a).split('').reverse().map(Number), B_ = String(b).split('').reverse().map(Number), rev = '';
    for (var i = A_.length - 1; i >= 0; i--) rev += Math.abs(A_[i] - (B_[i] || 0));
    var err = []; if (parseInt(rev, 10) !== res) err.push({ v: parseInt(rev, 10), msg: 'Awak mungkin menolak digit kecil daripada digit besar dalam satu lajur. Digit <b>atas</b> mesti ditolak dengan digit <b>bawah</b>; jika tidak cukup, <b>pinjam</b> dari lajur sebelah.' });
    var steps = ['Susun nombor <b>menegak</b>. Nombor yang lebih besar di atas.', w.table].concat(w.steps);
    steps.push('Jawapan: ' + N(a) + ' &minus; ' + N(b) + ' = <b>' + N(res) + '</b>.');
    steps.push('<b>Semak dengan tambah:</b> ' + N(res) + ' + ' + N(b) + ' = ' + N(res + b) + ' &#10003;');
    return Q('<b class="big">' + r.pick([N(a) + ' &minus; ' + N(b) + ' = ?', 'Hitung ' + N(a) + ' tolak ' + N(b) + '.', 'Cari beza antara ' + N(a) + ' dengan ' + N(b) + '.']) + '</b>', A.n(res), steps, { skill: 'tolak', err: err, hint: 'Jika digit atas lebih kecil, pinjam 1 dari lajur sebelah kiri (jadi 10 di lajur ini).' });
  };

  G.mul = function (r, L, p) {
    var d = p.d || 3, modes = p.by || ['one'], mode = r.pick(modes), a, b;
    var dd = L === 1 ? Math.max(1, d - 1) : d;
    if (mode === 'p10') { b = r.pick([10, 100, 1000].slice(0, p.p10 || 3)); a = rd(r, Math.max(1, Math.min(dd, 3))); }
    else if (mode === 'two') { b = r.int(11, 99); a = rd(r, Math.max(2, dd)); }
    else { b = r.int(2, Math.min(p.maxb || 9, L === 1 ? 5 : 9)); a = rd(r, dd); }
    if (p.cap) { while (a * b > p.cap && a > 2) a = Math.max(2, Math.floor(a / 10)); }
    var w = U.mulWork(a, b), res = a * b, err = [];
    if (mode === 'one') {
      var nc = ''; String(a).split('').forEach(function (x) { nc += (+x * b) % 10; });
      if (parseInt(nc, 10) !== res) err.push({ v: parseInt(nc, 10), msg: 'Awak mungkin terlupa menambah angka <b>kumpul semula</b> pada lajur seterusnya.' });
    }
    var steps = [];
    if (mode === 'one') steps.push('Darab setiap digit dari kanan ke kiri, dan tambah angka kumpul semula.');
    if (w.table) steps.push(w.table);
    steps = steps.concat(w.steps);
    steps.push('Jawapan: ' + N(a) + ' &times; ' + N(b) + ' = <b>' + N(res) + '</b>.');
    steps.push('<b>Semak dengan bahagi:</b> ' + N(res) + ' &divide; ' + N(b) + ' = ' + N(a) + ' &#10003;');
    return Q('<b class="big">' + r.pick([N(a) + ' &times; ' + N(b) + ' = ?', 'Hitung ' + N(a) + ' darab ' + N(b) + '.']) + '</b>', A.n(res), steps, { skill: 'darab', err: err, hint: mode === 'p10' ? 'Darab dengan 10/100/1000: tambah 1/2/3 sifar di belakang.' : 'Darab dari lajur sa. Jangan lupa angka kumpul semula.' });
  };

  G.div = function (r, L, p) {
    var d = p.d || 3, modes = p.by || ['one'], mode = r.pick(modes), b, q, rem = 0, a;
    var qd = Math.max(1, d - 1 - (L === 1 ? 1 : 0));
    if (mode === 'p10') { b = r.pick([10, 100, 1000].slice(0, p.p10 || 3)); q = rd(r, Math.max(1, Math.min(qd + 1, 3))); a = q * b; }
    else if (mode === 'two') { b = r.int(11, 40); q = rd(r, Math.max(1, Math.min(qd, 3))); a = q * b; }
    else { b = r.int(2, Math.min(p.maxb || 9, L === 1 ? 5 : 9)); q = rd(r, qd + (b > 5 ? 0 : 1)); a = q * b; }
    if (p.cap) { while (a + b > p.cap && q > 2) { q = Math.max(2, Math.floor(q / 10)); a = q * b; } }
    var withRem = !!p.rem && L >= 2 && mode !== 'p10' && r.chance(.6);
    if (withRem) { rem = r.int(1, b - 1); a += rem; }
    var w = U.divWork(a, b);
    var steps = w.steps;
    if (withRem) return Q('<b class="big">' + N(a) + ' &divide; ' + b + ' = ?</b><br>Tulis hasil bahagi dan baki. (contoh: <i>125 baki 3</i>)', A.qr(q, rem), steps, { skill: 'bahagi', hint: 'Bahagi panjang: bahagi, darab, tolak, turunkan. Baki mesti kurang daripada pembahagi.' });
    return Q('<b class="big">' + r.pick([N(a) + ' &divide; ' + N(b) + ' = ?', 'Hitung ' + N(a) + ' bahagi ' + N(b) + '.']) + '</b>', A.n(q), steps, { skill: 'bahagi', hint: mode === 'p10' ? 'Bahagi dengan 10/100/1000: buang 1/2/3 sifar dari belakang.' : 'Bahagi panjang: bahagi, darab, tolak, turunkan angka seterusnya.' });
  };

  G.sifir = function (r, L, p) {
    var tb = p.tables || [2, 3, 4, 5, 10], t = r.pick(tb), k = r.int(1, p.upto || 10), kind = L === 1 ? 'mul' : r.pick(['mul', 'miss', 'div']);
    function chain(n, up) { var o = []; for (var i = 1; i <= up; i++) o.push(n * i); return o.join(', '); }
    var pr = t * k;
    if (kind === 'mul') return Q('<b class="big">' + t + ' &times; ' + k + ' = ?</b>', A.n(pr), [
      'Sifir ' + t + ' ialah melompat ' + t + ' setiap kali: ' + chain(t, Math.max(k, 3)) + '.',
      'Lompatan ke-' + k + ' ialah <b>' + pr + '</b>.',
      'Tambah berulang: ' + new Array(k).fill(t).join(' + ') + ' = <b>' + pr + '</b>.'
    ], { skill: 'sifir', hint: 'Bilang melompat ' + t + ' sebanyak ' + k + ' kali.' });
    if (kind === 'miss') return Q('<b class="big"><span class="box">?</span> &times; ' + t + ' = ' + pr + '</b>', A.n(k), [
      'Cari nombor yang jika didarab ' + t + ' memberi ' + pr + '.',
      'Gunakan sifar ' + t + ': ' + chain(t, 10) + '.',
      pr + ' berada pada lompatan ke-<b>' + k + '</b>.',
      'Semak: ' + k + ' &times; ' + t + ' = ' + pr + ' &#10003;'
    ], { skill: 'sifir', hint: 'Bahagi ' + pr + ' dengan ' + t + '.' });
    return Q('<b class="big">' + pr + ' &divide; ' + t + ' = ?</b>', A.n(k), [
      'Bahagi ialah songsangan darab. Tanya: ' + t + ' &times; berapa = ' + pr + '?',
      'Dalam sifar ' + t + ': ' + chain(t, 10) + '. ' + pr + ' ialah lompatan ke-<b>' + k + '</b>.',
      'Maka ' + pr + ' &divide; ' + t + ' = <b>' + k + '</b>.'
    ], { skill: 'sifir', hint: 'Fikir: ' + t + ' darab berapa sama dengan ' + pr + '?' });
  };

  // ---------- operasi bergabung ----------
  function evalSteps(tokens) {
    var t = tokens.slice(), out = [];
    function show() { return t.map(function (x) { return typeof x === 'number' ? N(x) : x === '-' ? '&minus;' : x === '*' ? '&times;' : x === '/' ? '&divide;' : x; }).join(' '); }
    function reduceRange(lo, hi) {
      while (hi - lo > 0) {
        var k = -1, i;
        for (i = lo + 1; i <= hi; i += 2) if (t[i] === '*' || t[i] === '/') { k = i; break; }
        if (k < 0) k = lo + 1;
        var a = t[k - 1], op = t[k], b = t[k + 1], v = ev(a, op, b);
        t.splice(k - 1, 3, v); hi -= 2;
        out.push(N(a) + ' ' + SYM[op] + ' ' + N(b) + ' = <b>' + N(v) + '</b> &rarr; ' + show());
      }
    }
    while (t.indexOf('(') >= 0) {
      var o = t.lastIndexOf('('), c = t.indexOf(')', o);
      out.push('Selesaikan <b>dalam kurungan</b> dahulu.');
      reduceRange(o + 1, c - 1);
      t.splice(o, 3, t[o + 1]);
      out.push('Buang kurungan: ' + show());
    }
    reduceRange(0, t.length - 1);
    return { steps: out, res: t[0] };
  }
  G.comb = function (r, L, p) {
    var kind = r.pick(p.kinds || ['as']), tk, a, b, c, d, k;
    var big = L === 1 ? 20 : L === 2 ? 80 : 300;
    if (kind === 'as') {
      a = r.int(big, big * 3); b = r.int(10, big * 2); c = r.int(5, Math.min(a + b - 1, big * 2));
      tk = L === 3 ? [a + b, '-', c, '+', r.int(10, big)] : r.chance(.5) ? [a, '+', b, '-', c] : [a + b, '-', c, '+', r.int(5, big)];
      if (L === 3) { d = r.int(10, 60); tk = [a, '-', Math.min(b, a - 5), '+', c, '-', d]; if (a - Math.min(b, a - 5) + c - d < 0) tk = [a, '+', b, '-', c]; }
      else if (tk[0] - tk[2] < 0) tk = [a, '+', b, '-', c];
    } else if (kind === 'md') {
      c = r.int(2, 9); k = r.int(2, L === 1 ? 6 : 12); b = c * k; a = r.int(2, L === 1 ? 6 : 15);
      tk = r.chance(.5) ? [a, '*', b, '/', c] : [b, '/', c, '*', a];
    } else if (kind === 'mix') {
      c = r.int(2, 9); k = r.int(2, 9); b = c * k; a = r.int(L === 1 ? 5 : 20, L === 1 ? 20 : 200);
      var v = r.int(0, 3);
      if (v === 0) tk = [a, '+', k, '*', c];
      else if (v === 1) tk = [a + k * c, '-', k, '*', c];
      else if (v === 2) tk = [a, '+', b, '/', c];
      else tk = [a + b / c, '-', b, '/', c];
      if (L === 3) tk = tk.concat(['+', r.int(5, 40)]);
    } else {
      c = r.int(2, 9); k = r.int(2, 12); a = r.int(2, 20); b = c * k - a; if (b <= 0) { b = c * k; a = c * (k + 1); }
      var w = r.int(0, 4);
      if (w === 0) tk = ['(', a, '+', b, ')', '*', c];
      else if (w === 1) tk = ['(', a + b, '-', b, ')', '*', c];
      else if (w === 2) tk = ['(', a, '+', b, ')', '/', c];
      else if (w === 3) tk = [c, '*', '(', a, '+', b, ')'];
      else tk = [r.int(50, 150), '-', '(', a, '+', b, ')'];
      if (w === 2 && (a + b) % c) tk = ['(', a, '+', b, ')', '*', c];
      if (w === 4 && tk[0] - (a + b) < 0) tk[0] = a + b + r.int(5, 50);
      if (L === 3) tk = tk.concat(['+', r.int(5, 40)]);
    }
    var qe = tk.map(function (x) { return typeof x === 'number' ? N(x) : x === '-' ? '&minus;' : x === '*' ? '&times;' : x === '/' ? '&divide;' : x; }).join(' ');
    var e = evalSteps(tk), steps = ['Ingat <b>urutan operasi</b>: (1) kurungan, (2) darab / bahagi (kiri ke kanan), (3) tambah / tolak (kiri ke kanan).', 'Soalan: ' + qe].concat(e.steps);
    steps.push('Jawapan: <b>' + N(e.res) + '</b>.');
    var wrongOrder = null;
    return Q('<b class="big">' + qe + ' = ?</b>', A.n(e.res), steps, { skill: 'gabung', hint: 'Kurungan dahulu, kemudian darab/bahagi, akhir sekali tambah/tolak.' });
  };

  // ---------- anu ----------
  G.anu = function (r, L, p) {
    var sym = p.letter ? '<i>n</i>' : '<span class="box">?</span>', mx = p.max || 100, a, b, x, kind = r.pick(L === 1 ? ['add', 'sub', 'mul'] : L === 2 ? ['add', 'sub1', 'sub2', 'mul', 'div'] : ['add', 'sub1', 'two', 'two2', 'div']);
    if (L === 1) mx = Math.min(mx, 50);
    if (kind === 'add') { x = r.int(2, mx); a = r.int(2, mx); b = x + a; return Q('<b class="big">' + sym + ' + ' + N(a) + ' = ' + N(b) + '</b><br>Cari nilai ' + (p.letter ? '<i>n</i>' : 'yang hilang') + '.', A.n(x), ['Tambah ialah songsangan tolak.', sym + ' = ' + N(b) + ' &minus; ' + N(a), sym + ' = <b>' + N(x) + '</b>', 'Semak: ' + N(x) + ' + ' + N(a) + ' = ' + N(b) + ' &#10003;'], { skill: 'anu', hint: 'Tolak nombor yang diberi daripada jumlah.' }); }
    if (kind === 'sub1') { a = r.int(2, mx); b = r.int(2, mx); x = a + b; return Q('<b class="big">' + sym + ' &minus; ' + N(a) + ' = ' + N(b) + '</b><br>Cari nilai ' + (p.letter ? '<i>n</i>' : 'yang hilang') + '.', A.n(x), ['Nombor asal dikurangkan, jadi untuk cari nombor asal kita <b>tambah</b>.', sym + ' = ' + N(b) + ' + ' + N(a), sym + ' = <b>' + N(x) + '</b>', 'Semak: ' + N(x) + ' &minus; ' + N(a) + ' = ' + N(b) + ' &#10003;'], { skill: 'anu', hint: 'Songsangan tolak ialah tambah.' }); }
    if (kind === 'sub' || kind === 'sub2') { a = r.int(10, mx); x = r.int(1, a - 1); b = a - x; return Q('<b class="big">' + N(a) + ' &minus; ' + sym + ' = ' + N(b) + '</b><br>Cari nilai ' + (p.letter ? '<i>n</i>' : 'yang hilang') + '.', A.n(x), ['Nombor yang ditolak = nombor asal &minus; hasil.', sym + ' = ' + N(a) + ' &minus; ' + N(b), sym + ' = <b>' + N(x) + '</b>', 'Semak: ' + N(a) + ' &minus; ' + N(x) + ' = ' + N(b) + ' &#10003;'], { skill: 'anu', hint: 'Nombor yang ditolak = nombor asal tolak hasil.' }); }
    if (kind === 'mul') { a = r.int(2, 9); x = r.int(2, Math.max(3, Math.floor(mx / 9))); b = a * x; return Q('<b class="big">' + sym + ' &times; ' + a + ' = ' + N(b) + '</b><br>Cari nilai ' + (p.letter ? '<i>n</i>' : 'yang hilang') + '.', A.n(x), ['Darab ialah songsangan bahagi.', sym + ' = ' + N(b) + ' &divide; ' + a, sym + ' = <b>' + N(x) + '</b>', 'Semak: ' + N(x) + ' &times; ' + a + ' = ' + N(b) + ' &#10003;'], { skill: 'anu', hint: 'Bahagi hasil dengan pendarab.' }); }
    if (kind === 'div') { a = r.int(2, 9); x = r.int(2, 12) * a; b = x / a; return Q('<b class="big">' + sym + ' &divide; ' + a + ' = ' + N(b) + '</b><br>Cari nilai ' + (p.letter ? '<i>n</i>' : 'yang hilang') + '.', A.n(x), ['Bahagi ialah songsangan darab.', sym + ' = ' + N(b) + ' &times; ' + a, sym + ' = <b>' + N(x) + '</b>', 'Semak: ' + N(x) + ' &divide; ' + a + ' = ' + N(b) + ' &#10003;'], { skill: 'anu', hint: 'Darab hasil dengan pembahagi.' }); }
    if (kind === 'two') { a = r.int(2, 9); x = r.int(2, 15); var c = r.int(1, 30); b = a * x + c; return Q('<b class="big">' + a + ' &times; ' + sym + ' + ' + c + ' = ' + N(b) + '</b><br>Cari nilai ' + (p.letter ? '<i>n</i>' : 'yang hilang') + '.', A.n(x), ['Selesaikan dua langkah, <b>songsangkan</b> dari akhir.', 'Langkah 1: buang + ' + c + ' dengan menolak: ' + N(b) + ' &minus; ' + c + ' = ' + N(b - c), 'Langkah 2: buang &times; ' + a + ' dengan membahagi: ' + N(b - c) + ' &divide; ' + a + ' = <b>' + N(x) + '</b>', 'Semak: ' + a + ' &times; ' + x + ' + ' + c + ' = ' + N(b) + ' &#10003;'], { skill: 'anu', hint: 'Tolak dahulu, kemudian bahagi.' }); }
    a = r.int(2, 9); x = r.int(2, 15); c = r.int(1, Math.min(30, a * x - 1)); b = a * x - c;
    return Q('<b class="big">' + a + ' &times; ' + sym + ' &minus; ' + c + ' = ' + N(b) + '</b><br>Cari nilai ' + (p.letter ? '<i>n</i>' : 'yang hilang') + '.', A.n(x), ['Selesaikan dua langkah, <b>songsangkan</b> dari akhir.', 'Langkah 1: buang &minus; ' + c + ' dengan menambah: ' + N(b) + ' + ' + c + ' = ' + N(b + c), 'Langkah 2: buang &times; ' + a + ' dengan membahagi: ' + N(b + c) + ' &divide; ' + a + ' = <b>' + N(x) + '</b>', 'Semak: ' + a + ' &times; ' + x + ' &minus; ' + c + ' = ' + N(b) + ' &#10003;'], { skill: 'anu', hint: 'Tambah dahulu, kemudian bahagi.' });
  };

  // ---------- masalah cerita ----------
  function opStep(x, op, y) {
    var v = ev(x, op, y), det = '';
    if (op === '+') det = U.addWork([x, y]).table;
    else if (op === '-') det = U.subWork(x, y).table;
    else if (op === '*') { var m = U.mulWork(x, y); det = (m.table || '') + '<ul class="mini">' + m.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>'; }
    else { var dv = U.divWork(x, y); det = '<ul class="mini">' + dv.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>'; }
    return { v: v, det: '<details><summary>Lihat kiraan menegak</summary>' + det + '</details>' };
  }
  G.story = function (r, L, p) {
    var d = p.d || 3, ops = p.ops || '+-', mx = p.max, it = r.pick(items), P = nm(r, 3), A1 = P[0], B1 = P[1], C1 = P[2];
    var lo = mx ? 5 : Math.pow(10, Math.max(0, d - 2)), hi = mx ? Math.floor(mx / 2) : Math.pow(10, d) - 1;
    function n1() { return r.int(lo, hi); }
    function has(s) { return s.split('').every(function (c) { return ops.indexOf(c) >= 0; }); }
    var T = [];
    T.push({ ops: '+', L: [1, 2], f: function () { var a = n1(), b = n1(); return { text: A1 + ' ada ' + N(a) + ' ' + it + '. ' + B1 + ' ada ' + N(b) + ' ' + it + '. Berapakah jumlah ' + it + ' mereka?', given: [A1 + ': ' + N(a), B1 + ': ' + N(b)], find: 'jumlah ' + it, plan: 'Jumlah &rarr; guna <b>tambah</b>.', calc: [['Jumlah ' + it, a, '+', b]], unit: it }; } });
    T.push({ ops: '-', L: [1, 2], f: function () { var a = r.int(Math.max(lo, 10), hi + lo), b = r.int(1, a - 1); if (mx) { a = r.int(10, mx); b = r.int(1, a - 1); } return { text: A1 + ' ada ' + N(a) + ' ' + it + '. Dia memberi ' + N(b) + ' ' + it + ' kepada ' + B1 + '. Berapakah baki ' + it + ' ' + A1 + '?', given: ['Ada: ' + N(a), 'Diberi: ' + N(b)], find: 'baki ' + it, plan: 'Baki &rarr; guna <b>tolak</b>.', calc: [['Baki ' + it, a, '-', b]], unit: it }; } });
    T.push({ ops: '*', L: [1, 2], f: function () { var a = r.int(2, Math.max(5, Math.min(hi, 200))), b = r.int(2, 9); return { text: 'Sebuah kotak mengandungi ' + N(a) + ' ' + it + '. Berapakah jumlah ' + it + ' dalam ' + b + ' kotak yang sama?', given: ['1 kotak = ' + N(a), 'Bilangan kotak = ' + b], find: 'jumlah ' + it, plan: 'Kumpulan yang sama banyak &rarr; guna <b>darab</b>.', calc: [['Jumlah ' + it, a, '*', b]], unit: it }; } });
    T.push({ ops: '/', L: [1, 2], f: function () { var b = r.int(2, 9), q = r.int(2, Math.max(5, Math.min(Math.floor(hi / 9), 120))); return { text: N(b * q) + ' ' + it + ' diagihkan sama banyak kepada ' + b + ' orang murid. Berapakah bahagian setiap murid?', given: ['Jumlah = ' + N(b * q), 'Bilangan murid = ' + b], find: 'bahagian setiap murid', plan: 'Agihan sama banyak &rarr; guna <b>bahagi</b>.', calc: [['Bahagian setiap murid', b * q, '/', b]], unit: it }; } });
    T.push({ ops: '+', L: [1, 2], f: function () { var a = n1(), b = n1(), c = n1(); return { text: A1 + ' ada ' + N(a) + ' ' + it + ', ' + B1 + ' ada ' + N(b) + ' dan ' + C1 + ' ada ' + N(c) + '. Berapakah jumlah ' + it + ' mereka bertiga?', given: [A1 + ': ' + N(a), B1 + ': ' + N(b), C1 + ': ' + N(c)], find: 'jumlah ' + it, plan: 'Jumlah tiga kumpulan &rarr; <b>tambah</b> dua kali.', calc: [['Jumlah ' + A1 + ' dan ' + B1, a, '+', b], ['Jumlah semua', a + b, '+', c]], unit: it }; } });
    T.push({ ops: '+-', L: [2, 3], f: function () { var a = n1() + lo, b = n1(), c = r.int(1, a + b - 1); if (mx) { a = r.int(10, Math.floor(mx / 2)); b = r.int(5, Math.floor(mx / 2)); c = r.int(1, a + b - 1); } return { text: A1 + ' ada ' + N(a) + ' ' + it + '. Dia membeli ' + N(b) + ' lagi, kemudian memberikan ' + N(c) + ' kepada adiknya. Berapakah ' + it + ' yang tinggal?', given: ['Ada: ' + N(a), 'Beli: ' + N(b), 'Beri: ' + N(c)], find: it + ' yang tinggal', plan: 'Dua langkah: <b>tambah</b> (beli) kemudian <b>tolak</b> (beri).', calc: [['Selepas membeli', a, '+', b], ['Yang tinggal', a + b, '-', c]], unit: it }; } });
    T.push({ ops: '*-', L: [2, 3], f: function () { var a = r.int(3, 40), b = r.int(2, 9), c = r.int(1, a * b - 1); return { text: A1 + ' membeli ' + b + ' kotak ' + it + '. Setiap kotak ada ' + a + ' ' + it + '. Dia menggunakan ' + N(c) + ' ' + it + '. Berapakah baki ' + it + '?', given: ['Kotak = ' + b, 'Setiap kotak = ' + a, 'Guna = ' + N(c)], find: 'baki ' + it, plan: 'Cari jumlah dengan <b>darab</b>, kemudian <b>tolak</b> yang digunakan.', calc: [['Jumlah ' + it, a, '*', b], ['Baki', a * b, '-', c]], unit: it }; } });
    T.push({ ops: '/-', L: [2, 3], f: function () { var b = r.int(2, 9), q = r.int(5, 60), c = r.int(1, q - 1); return { text: N(b * q) + ' ' + it + ' dimasukkan sama banyak ke dalam ' + b + ' beg. ' + A1 + ' mengambil ' + c + ' ' + it + ' daripada satu beg. Berapakah baki dalam beg itu?', given: ['Jumlah = ' + N(b * q), 'Beg = ' + b, 'Diambil = ' + c], find: 'baki dalam satu beg', plan: '<b>Bahagi</b> untuk cari isi satu beg, kemudian <b>tolak</b>.', calc: [['Isi satu beg', b * q, '/', b], ['Baki dalam beg', q, '-', c]], unit: it }; } });
    T.push({ ops: '-', L: [2, 3], f: function () { var a = r.int(Math.max(lo, 20), hi + lo), b = r.int(5, a - 1); if (mx) { a = r.int(20, mx); b = r.int(5, a - 1); } return { text: A1 + ' ada ' + N(a) + ' ' + it + ', ' + B1 + ' ada ' + N(b) + ' ' + it + '. Berapakah lebihnya ' + it + ' ' + A1 + ' berbanding ' + B1 + '?', given: [A1 + ': ' + N(a), B1 + ': ' + N(b)], find: 'beza ' + it, plan: 'Beza &rarr; guna <b>tolak</b> (besar tolak kecil).', calc: [['Beza', a, '-', b]], unit: it }; } });
    T.push({ ops: '+', L: [3, 3], f: function () { var a = n1(), b = r.int(5, Math.max(10, Math.floor(hi / 3))); return { text: A1 + ' ada ' + N(a) + ' ' + it + '. ' + B1 + ' ada ' + N(b) + ' ' + it + ' <b>lebih banyak</b> daripada ' + A1 + '. Berapakah jumlah ' + it + ' mereka berdua?', given: [A1 + ': ' + N(a), B1 + ' = ' + A1 + ' + ' + N(b)], find: 'jumlah berdua', plan: 'Cari ' + B1 + ' dahulu (tambah), kemudian jumlahkan kedua-duanya.', calc: [['Kepunyaan ' + B1, a, '+', b], ['Jumlah mereka berdua', a, '+', a + b]], unit: it }; } });
    T.push({ ops: '*+', L: [3, 3], f: function () { var a = r.int(3, 30), b = r.int(2, 9), c = r.int(2, 9), e = r.int(3, 30); return { text: A1 + ' membeli ' + b + ' kotak ' + it + ', setiap kotak ' + a + ' ' + it + '. ' + B1 + ' membeli ' + c + ' kotak yang sama. Berapakah jumlah ' + it + ' yang dibeli mereka?', given: ['Setiap kotak = ' + a, A1 + ': ' + b + ' kotak', B1 + ': ' + c + ' kotak'], find: 'jumlah ' + it, plan: 'Cari jumlah kotak (tambah), kemudian <b>darab</b> dengan isi satu kotak.', calc: [['Jumlah kotak', b, '+', c], ['Jumlah ' + it, b + c, '*', a]], unit: it }; } });
    T.push({ ops: '/+', L: [3, 3], f: function () { var b = r.int(2, 9), q = r.int(5, 40), c = r.int(5, 60); return { text: N(b * q) + ' ' + it + ' dibahagikan sama banyak kepada ' + b + ' bakul. ' + A1 + ' menambah ' + c + ' ' + it + ' ke dalam setiap bakul. Berapakah bilangan ' + it + ' dalam satu bakul sekarang?', given: ['Jumlah = ' + N(b * q), 'Bakul = ' + b, 'Tambah setiap bakul = ' + c], find: 'isi satu bakul sekarang', plan: '<b>Bahagi</b> dahulu, kemudian <b>tambah</b>.', calc: [['Isi asal satu bakul', b * q, '/', b], ['Isi sekarang', q, '+', c]], unit: it }; } });
    var ok = T.filter(function (t) { return has(t.ops) && L >= t.L[0] && L <= t.L[1]; });
    if (!ok.length) ok = T.filter(function (t) { return has(t.ops); });
    var t = r.pick(ok).f(), steps = [], prev, last;
    steps.push('<b>Faham soalan.</b> Diberi: ' + t.given.join('; ') + '. Dicari: ' + t.find + '.');
    steps.push('<b>Rancang.</b> ' + t.plan);
    t.calc.forEach(function (c, i) {
      var o = opStep(c[1], c[2], c[3]); last = o.v;
      steps.push('<b>Langkah ' + (i + 1) + ': ' + c[0] + '</b><br>' + N(c[1]) + ' ' + SYM[c[2]] + ' ' + N(c[3]) + ' = <b>' + N(o.v) + '</b>' + o.det);
    });
    steps.push('<b>Jawapan:</b> ' + N(last) + ' ' + t.unit + '.');
    steps.push('<b>Semak:</b> Adakah jawapan masuk akal? Baca semula soalan dan semak dengan operasi songsang.');
    return Q(t.text, A.n(last), steps, { skill: 'masalah', unit: t.unit, kbat: L === 3, hint: 'Tulis apa yang diberi, apa yang dicari, kemudian pilih operasi: tambah (jumlah), tolak (baki/beza), darab (kumpulan sama), bahagi (agih sama).' });
  };
})(typeof window !== 'undefined' ? window : globalThis);
