/* gens_frac.js - pecahan, perpuluhan, peratus, wang, nisbah */
(function (root) {
  var U = root.U, G = root.G, H = G.H, A = H.A, Q = H.Q, MC = H.MC, rd = H.rd, nm = H.nm;
  var N = U.N, F = U.fr, gcd = U.gcd, lcm = U.lcm;
  function pre(rows) {
    var w = 0; rows.forEach(function (r) { w = Math.max(w, r.s.length); }); w += 1;
    var h = '<div class="vp">';
    rows.forEach(function (r) {
      h += (r.lab || '&nbsp;') + '&nbsp;' + new Array(w - r.s.length + 1).join('&nbsp;') + r.s + '<br>';
      if (r.cls === 'ul') h += '&nbsp;&nbsp;' + new Array(w + 1).join('&#9472;') + '<br>';
    });
    return h + '</div>';
  }
  function dstr(sc, dp) { // integer berskala -> rentetan perpuluhan dp tempat
    var s = String(Math.abs(sc)); while (s.length <= dp) s = '0' + s;
    return (sc < 0 ? '-' : '') + (dp ? s.slice(0, s.length - dp) + '.' + s.slice(s.length - dp) : s);
  }
  H.pre = pre; H.dstr = dstr;
  function figs(arr) { return '<div class="figs">' + arr.join('') + '</div>'; }
  function f(n, d) { return F(n, d); }

  // ---------- pecahan ----------
  G.fracRead = function (r, L, p) {
    var dmax = p.dmax || 8, d = r.int(2, L === 1 ? Math.min(dmax, 6) : dmax), shape = r.pick(['bar', 'circ']), col = r.pick(['#ff9f1c', '#2ec4b6', '#e71d36', '#7b2cbf']);
    var mk = shape === 'bar' ? U.fracBar : U.fracCircle;
    if (L === 3 && p.mixed) {
      var w = r.int(1, 3), n = r.int(1, d - 1), arr = [];
      for (var i = 0; i < w; i++) arr.push(mk(d, d, col)); arr.push(mk(n, d, col));
      return Q('Berapakah pecahan yang berlorek? Tulis sebagai nombor bercampur atau pecahan tak wajar.' + figs(arr), A.f(w * d + n, d, false), [
        'Setiap rajah dibahagi kepada <b>' + d + '</b> bahagian sama.',
        'Rajah penuh: ' + w + ' &times; ' + d + ' = ' + (w * d) + ' bahagian berlorek. Rajah terakhir: ' + n + ' bahagian.',
        'Jumlah bahagian berlorek = ' + (w * d) + ' + ' + n + ' = ' + (w * d + n) + ' &rarr; pecahan tak wajar ' + f(w * d + n, d) + ', atau nombor bercampur ' + U.mx(w, n, d) + '.'
      ], { skill: 'pecahan', hint: 'Bilang semua bahagian berlorek, letak di atas. Bilangan bahagian sama dalam satu rajah di bawah.' });
    }
    var n2 = r.int(1, d - 1);
    return Q('Berapakah pecahan yang berlorek?' + figs([mk(n2, d, col)]), A.f(n2, d, false), [
      'Kira jumlah bahagian yang <b>sama besar</b> dalam rajah: <b>' + d + '</b> &rarr; ini ialah <b>penyebut</b> (nombor bawah).',
      'Kira bahagian yang berlorek: <b>' + n2 + '</b> &rarr; ini ialah <b>pengangka</b> (nombor atas).',
      'Pecahan berlorek = ' + f(n2, d) + '.'
    ], { skill: 'pecahan', hint: 'Atas = bahagian berlorek. Bawah = semua bahagian yang sama besar.' });
  };

  G.fracEq = function (r, L, p) {
    var d = r.int(2, 6), n = r.int(1, d - 1), k = r.int(2, L === 1 ? 4 : 6);
    if (L === 3) return Q(f(n, d) + ' = ' + F(n * k, '<span class="box">?</span>') + '<br>Cari penyebut yang hilang.', A.n(d * k), [
      'Bandingkan pengangka: ' + n + ' &rarr; ' + (n * k) + '. Pengangka didarab dengan ' + (n * k) + ' &divide; ' + n + ' = <b>' + k + '</b>.',
      'Penyebut mesti didarab dengan nombor yang sama: ' + d + ' &times; ' + k + ' = <b>' + (d * k) + '</b>.'
    ], { skill: 'pecahan', hint: 'Cari dahulu pendarab pada pengangka, kemudian darab penyebut dengan nombor yang sama.' });
    return Q(f(n, d) + ' = ' + F('<span class="box">?</span>', d * k) + '<br>Cari pengangka yang hilang.', A.n(n * k), [
      'Bandingkan penyebut: ' + d + ' &rarr; ' + (d * k) + '. Penyebut didarab dengan ' + (d * k) + ' &divide; ' + d + ' = <b>' + k + '</b>.',
      'Pengangka mesti didarab dengan nombor yang sama: ' + n + ' &times; ' + k + ' = <b>' + (n * k) + '</b>.',
      'Maka ' + f(n, d) + ' = ' + f(n * k, d * k) + '.'
    ], { skill: 'pecahan', hint: 'Apa sahaja yang didarab pada penyebut, darab juga pada pengangka.' });
  };

  G.fracSimp = function (r, L, p) {
    var d, n, g, m, e;
    do { e = r.int(2, 9); m = r.int(1, e - 1); } while (gcd(m, e) !== 1);
    g = r.pick(L === 1 ? [2, 3, 5] : L === 2 ? [2, 3, 4, 5, 6] : [4, 6, 7, 8, 9, 12]); n = m * g; d = e * g;
    return Q('Tulis ' + f(n, d) + ' dalam <b>bentuk termudah</b>.', A.f(m, e, true), [
      'Cari satu nombor yang boleh membahagi pengangka (' + n + ') dan penyebut (' + d + ') dengan tepat. Faktor sepunya terbesar ialah <b>' + g + '</b>.',
      'Bahagi pengangka: ' + n + ' &divide; ' + g + ' = ' + m + '. Bahagi penyebut: ' + d + ' &divide; ' + g + ' = ' + e + '.',
      'Pecahan termudah = ' + f(m, e) + '. (Tiada nombor lain yang boleh membahagi ' + m + ' dan ' + e + ' serentak selain 1.)'
    ], { skill: 'pecahan', hint: 'Bahagi atas dan bawah dengan nombor yang sama sehingga tidak boleh dibahagi lagi.' });
  };

  G.fracCmp = function (r, L, p) {
    var d1, d2, n1, n2, kind = L === 1 ? r.pick(['sd', 'sn']) : 'dd', big = r.chance(.5), a, b, steps;
    if (kind === 'sd') { d1 = d2 = r.int(4, 10); n1 = r.int(1, d1 - 2); n2 = r.int(n1 + 1, d1 - 1); a = [n1, d1]; b = [n2, d2]; steps = ['Penyebut sama (' + d1 + '). Pecahan dengan <b>pengangka lebih besar</b> adalah lebih besar.', n2 + ' &gt; ' + n1 + ', maka ' + f(n2, d2) + ' &gt; ' + f(n1, d1) + '.']; }
    else if (kind === 'sn') { n1 = r.int(1, 4); d1 = r.int(n1 + 2, 8); d2 = r.int(d1 + 1, 10); a = [n1, d1]; b = [n1, d2]; steps = ['Pengangka sama (' + n1 + '). Pecahan dengan <b>penyebut lebih kecil</b> adalah lebih besar (bahagiannya lebih besar).', d1 + ' &lt; ' + d2 + ', maka ' + f(n1, d1) + ' &gt; ' + f(n1, d2) + '.']; }
    else {
      do { d1 = r.int(2, L === 2 ? 6 : 9); d2 = r.int(2, L === 2 ? 6 : 12); n1 = r.int(1, d1 - 1); n2 = r.int(1, d2 - 1); } while (d1 === d2 || n1 * d2 === n2 * d1);
      var D = lcm(d1, d2); a = [n1, d1]; b = [n2, d2];
      steps = ['Samakan penyebut. GSTK bagi ' + d1 + ' dan ' + d2 + ' = <b>' + D + '</b>.', f(n1, d1) + ' = ' + f(n1 * D / d1, D) + ' dan ' + f(n2, d2) + ' = ' + f(n2 * D / d2, D) + '.', 'Bandingkan pengangka: ' + (n1 * D / d1) + ' dan ' + (n2 * D / d2) + '.'];
    }
    var va = a[0] / a[1], vb = b[0] / b[1], ans = big ? (va > vb ? a : b) : (va > vb ? b : a);
    var oa = f(a[0], a[1]), ob = f(b[0], b[1]), o = r.chance(.5) ? [oa, ob] : [ob, oa];
    steps.push('Pecahan yang ' + (big ? 'lebih besar' : 'lebih kecil') + ' ialah ' + f(ans[0], ans[1]) + '.');
    var q = MC(r, 'Antara dua pecahan ini, yang manakah <b>' + (big ? 'lebih besar' : 'lebih kecil') + '</b>?', f(ans[0], ans[1]), [f(ans === a ? b[0] : a[0], ans === a ? b[1] : a[1])], steps, { skill: 'pecahan', hint: 'Samakan penyebut dahulu supaya mudah dibandingkan.' });
    return q;
  };

  G.fracAS = function (r, L, p) {
    var sub = p.op === '-' ? true : p.op === '+' ? false : r.chance(.5), mixed = p.mixed && L >= 2 && r.chance(L === 3 ? .75 : .4);
    var d1, d2, pairs, LL = p.same ? 1 : L;
    if (LL === 1) { d1 = d2 = r.pick([3, 4, 5, 6, 7, 8, 9, 10]); }
    else if (LL === 2) { d1 = r.pick([2, 3, 4, 5]); d2 = d1 * r.pick([2, 3]); if (r.chance(.5)) { var t = d1; d1 = d2; d2 = t; } }
    else { pairs = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 6], [6, 8], [4, 5], [3, 6], [5, 10], [4, 10], [6, 9]]; var pr = r.pick(pairs); d1 = pr[0]; d2 = pr[1]; if (r.chance(.5)) { var t2 = d1; d1 = d2; d2 = t2; } }
    var n1 = r.int(1, d1 - 1), n2 = r.int(1, d2 - 1), w1 = 0, w2 = 0;
    if (mixed) { w1 = r.int(1, 5); w2 = sub ? r.int(0, w1) : r.int(0, 4); }
    if (LL === 1 && !sub) { n2 = r.int(1, Math.max(1, d1 - n1)); if (p.proper === false) n2 = r.int(1, d1 - 1); }
    if (sub) {
      var v1 = (w1 * d1 + n1) / d1, v2 = (w2 * d2 + n2) / d2;
      if (v1 <= v2) { var s1 = [w1, n1, d1]; w1 = w2; n1 = n2; d1 = d2; w2 = s1[0]; n2 = s1[1]; d2 = s1[2]; v1 = (w1 * d1 + n1) / d1; v2 = (w2 * d2 + n2) / d2; if (Math.abs(v1 - v2) < 1e-9) { n1 = Math.min(d1 - 1, n1 + 1); } }
    }
    var D = lcm(d1, d2), k1 = D / d1, k2 = D / d2;
    var I1 = w1 * d1 + n1, I2 = w2 * d2 + n2, M1 = I1 * k1, M2 = I2 * k2, R = sub ? M1 - M2 : M1 + M2;
    if (R <= 0) { return G.fracAS(r, L, p); }
    function show(w, n, d) { return w ? U.mx(w, n, d) : f(n, d); }
    var sym = sub ? '&minus;' : '+', steps = [];
    steps.push('Soalan: ' + show(w1, n1, d1) + ' ' + sym + ' ' + show(w2, n2, d2));
    var cur1n = n1, cur2n = n2, c1 = d1, c2 = d2;
    if (mixed) {
      steps.push('Tukar nombor bercampur kepada <b>pecahan tak wajar</b>: ' + (w1 ? U.mx(w1, n1, d1) + ' = ' + f(I1, d1) + ' (' + w1 + ' &times; ' + d1 + ' + ' + n1 + ' = ' + I1 + ')' : f(n1, d1)) + (w2 ? '; ' + U.mx(w2, n2, d2) + ' = ' + f(I2, d2) + ' (' + w2 + ' &times; ' + d2 + ' + ' + n2 + ' = ' + I2 + ')' : '') + '.');
      cur1n = I1; cur2n = I2;
    }
    if (d1 !== d2) {
      steps.push('Penyebut berbeza. Cari <b>GSTK</b> bagi ' + d1 + ' dan ' + d2 + ' = <b>' + D + '</b>. Ini penyebut sepunya.');
      steps.push(f(cur1n, d1) + ' = ' + f(cur1n + '&times;' + k1, d1 + '&times;' + k1) + ' = ' + f(M1, D) + ' &nbsp; dan &nbsp; ' + f(cur2n, d2) + ' = ' + f(cur2n + '&times;' + k2, d2 + '&times;' + k2) + ' = ' + f(M2, D) + '.');
    } else steps.push('Penyebut sudah sama (' + D + '), jadi terus ' + (sub ? 'tolak' : 'tambah') + ' pengangka sahaja.');
    steps.push((sub ? 'Tolak' : 'Tambah') + ' pengangka, penyebut kekal: ' + f(M1, D) + ' ' + sym + ' ' + f(M2, D) + ' = ' + f(R, D) + '.');
    var g = gcd(R, D);
    if (g > 1) steps.push('Permudahkan: bahagi dengan ' + g + ' &rarr; ' + f(R / g, D / g) + '.');
    if (R / g > D / g && D / g > 1) steps.push('Tukar kepada nombor bercampur: ' + (R / g) + ' &divide; ' + (D / g) + ' = ' + Math.floor(R / D) + ' baki ' + ((R / g) % (D / g)) + ' &rarr; ' + U.mx(Math.floor(R / D), (R / g) % (D / g), D / g) + '.');
    steps.push('Jawapan: <b>' + U.fshow(R, D) + '</b>');
    return Q('<b class="big">' + show(w1, n1, d1) + ' ' + sym + ' ' + show(w2, n2, d2) + ' = ?</b><br>Tulis jawapan dalam bentuk termudah.', A.f(R, D, true), steps, { skill: 'pecahan', hint: 'Samakan penyebut dahulu. Selepas itu tambah/tolak pengangka sahaja.' });
  };

  G.fracMul = function (r, L, p) {
    var kind = r.pick(p.kinds || ['whole']), n1, d1, n2, d2, w, steps = [], q, R, D;
    if (kind === 'whole') {
      d1 = r.int(2, L === 1 ? 6 : 9); n1 = r.int(1, d1 - 1); w = r.int(2, L === 1 ? 6 : 12);
      R = n1 * w; D = d1; var g = gcd(R, D);
      steps = ['Tukar nombor bulat kepada pecahan: ' + w + ' = ' + f(w, 1) + '.', 'Darab pengangka dengan pengangka dan penyebut dengan penyebut: ' + f(n1 + '&times;' + w, d1 + '&times;1') + ' = ' + f(R, D) + '.'];
      if (g > 1) steps.push('Permudahkan: ' + f(R, D) + ' = ' + f(R / g, D / g) + '.');
      steps.push('Jawapan: <b>' + U.fshow(R, D) + '</b>');
      return Q('<b class="big">' + f(n1, d1) + ' &times; ' + w + ' = ?</b><br>Tulis dalam bentuk termudah.', A.f(R, D, true), steps, { skill: 'pecahan', hint: 'Darab pengangka dengan nombor bulat, penyebut kekal.' });
    }
    if (kind === 'frac') {
      d1 = r.int(2, 9); n1 = r.int(1, d1 - 1); d2 = r.int(2, 9); n2 = r.int(1, d2 - 1);
      R = n1 * n2; D = d1 * d2; var g2 = gcd(R, D);
      steps = ['Darab pengangka dengan pengangka: ' + n1 + ' &times; ' + n2 + ' = ' + R + '.', 'Darab penyebut dengan penyebut: ' + d1 + ' &times; ' + d2 + ' = ' + D + '.', 'Hasil: ' + f(R, D) + '.'];
      if (g2 > 1) steps.push('Permudahkan dengan ' + g2 + ': ' + f(R / g2, D / g2) + '.');
      steps.push('Jawapan: <b>' + U.fshow(R, D) + '</b>');
      return Q('<b class="big">' + f(n1, d1) + ' &times; ' + f(n2, d2) + ' = ?</b><br>Tulis dalam bentuk termudah.', A.f(R, D, true), steps, { skill: 'pecahan', hint: 'Atas darab atas, bawah darab bawah, kemudian permudahkan.' });
    }
    // mixed x whole/frac
    var w1 = r.int(1, 4); d1 = r.int(2, 6); n1 = r.int(1, d1 - 1); var I1 = w1 * d1 + n1; w = r.int(2, 8);
    R = I1 * w; D = d1; var g3 = gcd(R, D);
    steps = ['Tukar nombor bercampur kepada pecahan tak wajar: ' + U.mx(w1, n1, d1) + ' = ' + f(I1, d1) + '.', 'Darab dengan ' + w + ': ' + f(I1 + '&times;' + w, d1) + ' = ' + f(R, D) + '.'];
    if (g3 > 1) steps.push('Permudahkan: ' + f(R / g3, D / g3) + '.');
    steps.push('Jawapan: <b>' + U.fshow(R, D) + '</b>');
    return Q('<b class="big">' + U.mx(w1, n1, d1) + ' &times; ' + w + ' = ?</b><br>Tulis dalam bentuk termudah.', A.f(R, D, true), steps, { skill: 'pecahan', hint: 'Tukar nombor bercampur kepada pecahan tak wajar dahulu.' });
  };

  G.fracDiv = function (r, L, p) {
    var kind = r.pick(p.kinds || ['whole', 'frac']), n1, d1, n2, d2, w, R, D, steps;
    if (kind === 'whole') {
      d1 = r.int(2, 8); n1 = r.int(1, d1 - 1); w = r.int(2, 6); R = n1; D = d1 * w; var g = gcd(R, D);
      steps = ['Bahagi dengan nombor bulat = darab dengan <b>songsangannya</b>: ' + w + ' &rarr; ' + f(1, w) + '.', f(n1, d1) + ' &divide; ' + w + ' = ' + f(n1, d1) + ' &times; ' + f(1, w) + ' = ' + f(R, D) + '.'];
      if (g > 1) steps.push('Permudahkan: ' + f(R / g, D / g) + '.');
      steps.push('Jawapan: <b>' + U.fshow(R, D) + '</b>');
      return Q('<b class="big">' + f(n1, d1) + ' &divide; ' + w + ' = ?</b><br>Tulis dalam bentuk termudah.', A.f(R, D, true), steps, { skill: 'pecahan', hint: 'Tukar &divide; menjadi &times; dan terbalikkan nombor selepasnya.' });
    }
    if (kind === 'wf') {
      w = r.int(2, 8); d2 = r.int(2, 6); n2 = r.int(1, d2 - 1); R = w * d2; D = n2; var g4 = gcd(R, D);
      steps = ['Tukar &divide; menjadi &times; dan <b>terbalikkan</b> pecahan kedua: ' + f(n2, d2) + ' menjadi ' + f(d2, n2) + '.', w + ' &divide; ' + f(n2, d2) + ' = ' + w + ' &times; ' + f(d2, n2) + ' = ' + f(w + '&times;' + d2, n2) + ' = ' + f(R, D) + '.'];
      if (g4 > 1) steps.push('Permudahkan: ' + f(R / g4, D / g4) + '.');
      steps.push('Jawapan: <b>' + U.fshow(R, D) + '</b>');
      return Q('<b class="big">' + w + ' &divide; ' + f(n2, d2) + ' = ?</b><br>Tulis dalam bentuk termudah.', A.f(R, D, true), steps, { skill: 'pecahan', hint: 'Terbalikkan pecahan kedua dan darabkan.' });
    }
    d1 = r.int(2, 9); n1 = r.int(1, d1 - 1); d2 = r.int(2, 9); n2 = r.int(1, d2 - 1); R = n1 * d2; D = d1 * n2; var g5 = gcd(R, D);
    steps = ['Tukar &divide; menjadi &times; dan <b>terbalikkan</b> pecahan kedua: ' + f(n2, d2) + ' menjadi ' + f(d2, n2) + '.', f(n1, d1) + ' &divide; ' + f(n2, d2) + ' = ' + f(n1, d1) + ' &times; ' + f(d2, n2) + ' = ' + f(n1 + '&times;' + d2, d1 + '&times;' + n2) + ' = ' + f(R, D) + '.'];
    if (g5 > 1) steps.push('Permudahkan: ' + f(R / g5, D / g5) + '.');
    steps.push('Jawapan: <b>' + U.fshow(R, D) + '</b>');
    return Q('<b class="big">' + f(n1, d1) + ' &divide; ' + f(n2, d2) + ' = ?</b><br>Tulis dalam bentuk termudah.', A.f(R, D, true), steps, { skill: 'pecahan', hint: 'Terbalikkan pecahan kedua dan darabkan.' });
  };

  G.fracOf = function (r, L, p) {
    var d = r.int(2, L === 1 ? 5 : 10), n = r.int(1, d - 1), k = r.int(2, L === 1 ? 6 : 12), T = d * k, P = nm(r, 1)[0];
    var what = r.pick([['murid', 'memakai cermin mata'], ['biji kuih', 'dimakan'], ['batang pensel', 'berwarna merah'], ['ekor ikan', 'berwarna emas']]);
    if (L < 3) return Q('Daripada ' + T + ' ' + what[0] + ', ' + f(n, d) + ' ' + what[1] + '. Berapakah bilangan ' + what[0] + ' yang ' + what[1] + '?', A.n(n * k), [
      '<b>Faham:</b> Jumlah = ' + T + '. Pecahan = ' + f(n, d) + '. Cari bahagian "' + f(n, d) + ' daripada ' + T + '".',
      '<b>Langkah 1:</b> Bahagi jumlah dengan penyebut untuk dapat <b>1 bahagian</b>: ' + T + ' &divide; ' + d + ' = ' + k + '.',
      '<b>Langkah 2:</b> Darab dengan pengangka untuk dapat ' + n + ' bahagian: ' + k + ' &times; ' + n + ' = <b>' + (n * k) + '</b>.',
      '<b>Jawapan:</b> ' + (n * k) + ' ' + what[0] + '.'
    ], { skill: 'pecahan', unit: what[0], hint: 'Bahagi jumlah dengan penyebut, kemudian darab dengan pengangka.' });
    return Q('Daripada ' + T + ' ' + what[0] + ', ' + f(n, d) + ' ' + what[1] + '. Berapakah bilangan ' + what[0] + ' yang <b>tidak</b> ' + what[1] + '?', A.n((d - n) * k), [
      '<b>Cara 1:</b> Cari yang ' + what[1] + ': ' + T + ' &divide; ' + d + ' = ' + k + '; ' + k + ' &times; ' + n + ' = ' + (n * k) + '.',
      'Yang tidak ' + what[1] + ' = ' + T + ' &minus; ' + (n * k) + ' = <b>' + ((d - n) * k) + '</b>.',
      '<b>Cara 2 (lebih pantas):</b> Pecahan yang tidak = 1 &minus; ' + f(n, d) + ' = ' + f(d - n, d) + '. Maka ' + k + ' &times; ' + (d - n) + ' = <b>' + ((d - n) * k) + '</b>.'
    ], { skill: 'pecahan', kbat: true, unit: what[0], hint: 'Cari bahagian yang diberi, kemudian tolak daripada jumlah. Atau guna 1 tolak pecahan itu.' });
  };

  G.mixImp = function (r, L, p) {
    var d = r.int(2, 9), w = r.int(1, 8), n = r.int(1, d - 1), I = w * d + n, toImp = r.chance(.5);
    if (toImp) return Q('Tukar ' + U.mx(w, n, d) + ' kepada <b>pecahan tak wajar</b>. (tulis seperti <i>' + I + '/' + d + '</i>)', { t: 'f', v: I / d, n: I, d: d, simp: false, form: 'improper' }, [
      'Darab nombor bulat dengan penyebut: ' + w + ' &times; ' + d + ' = ' + (w * d) + '.',
      'Tambah pengangka: ' + (w * d) + ' + ' + n + ' = ' + I + '.',
      'Penyebut kekal ' + d + '. Jawapan: ' + f(I, d) + '.'
    ], { skill: 'pecahan', hint: 'Nombor bulat &times; penyebut + pengangka, atas penyebut yang sama.' });
    return Q('Tukar ' + f(I, d) + ' kepada <b>nombor bercampur</b>. (tulis seperti <i>' + w + ' ' + n + '/' + d + '</i>)', { t: 'f', v: I / d, n: I, d: d, simp: false, form: 'mixed' }, [
      'Bahagi pengangka dengan penyebut: ' + I + ' &divide; ' + d + ' = ' + w + ' baki ' + n + '.',
      'Hasil bahagi (' + w + ') ialah nombor bulat. Baki (' + n + ') menjadi pengangka. Penyebut kekal ' + d + '.',
      'Jawapan: ' + U.mx(w, n, d) + '.'
    ], { skill: 'pecahan', hint: 'Bahagi atas dengan bawah. Hasil bahagi = nombor bulat, baki = pengangka.' });
  };

  // ---------- perpuluhan ----------
  function markDec(s, idx) { return s.split('').map(function (c, i) { return i === idx ? '<u class="mk">' + c + '</u>' : c; }).join(''); }
  G.decVal = function (r, L, p) {
    var dp = p.dp || 3, ip = String(r.int(1, 99)), dpart = ''; for (var i = 0; i < dp; i++) dpart += r.int(i === dp - 1 ? 1 : 0, 9);
    var s = ip + '.' + dpart, cand = []; for (i = 0; i < s.length; i++) if (s[i] !== '0' && s[i] !== '.') cand.push(i);
    var k = r.pick(cand), dg = +s[k], pt = s.indexOf('.'), val, name;
    if (k < pt) { var pw = pt - 1 - k; val = dg * Math.pow(10, pw); name = ['sa', 'puluh', 'ratus'][pw]; }
    else { var pos = k - pt; val = dg / Math.pow(10, pos); name = ['', 'persepuluh', 'perseratus', 'perseribu'][pos]; }
    return Q('Nyatakan nilai digit bergaris dalam <b class="big">' + markDec(s, k) + '</b>.', A.n(val), [
      'Cari titik perpuluhan. Digit di <b>kiri</b> titik: sa, puluh, ratus. Digit di <b>kanan</b> titik: persepuluh, perseratus, perseribu.',
      'Digit <b>' + dg + '</b> berada di tempat <b>' + name + '</b>.',
      'Nilai = ' + dg + (k < pt ? ' &times; ' + N(Math.pow(10, pt - 1 - k)) : ' &divide; ' + N(Math.pow(10, k - pt))) + ' = <b>' + U.Dt(val) + '</b>.'
    ], { skill: 'nilaitempat', dp: Math.max(0, k - pt), hint: 'Digit pertama selepas titik ialah persepuluh (0.1), kedua perseratus (0.01), ketiga perseribu (0.001).' });
  };

  G.decAS = function (r, L, p) {
    var dp = p.dp || 2, sub = p.op === '-' ? true : p.op === '+' ? false : r.chance(.5), d1 = L === 1 ? dp : r.int(1, dp), d2 = L === 1 ? dp : r.int(1, dp), mxI = p.maxI || 50;
    var a = r.int(10, mxI * Math.pow(10, d1)), b = r.int(10, mxI * Math.pow(10, d2)), m = Math.max(d1, d2);
    var as = a * Math.pow(10, m - d1), bs = b * Math.pow(10, m - d2);
    if (sub && as <= bs) { var t = as; as = bs; bs = t; var t2 = d1; d1 = d2; d2 = t2; a = as / Math.pow(10, m - d1); b = bs / Math.pow(10, m - d2); }
    var res = sub ? as - bs : as + bs, sa = dstr(a, d1), sb = dstr(b, d2);
    var disp1 = dstr(as, m), disp2 = dstr(bs, m), rs = dstr(res, m);
    var sw = sub ? U.subWork(as, bs) : U.addWork([as, bs]);
    var steps = ['Susun nombor supaya <b>titik perpuluhan berada menegak</b> (sebaris). Jika tempat perpuluhan tidak sama, tambah sifar di hujung.',
      pre([{ s: disp1 }, { lab: sub ? '&minus;' : '+', s: disp2, cls: 'ul' }, { s: rs }]),
      (d1 !== d2 ? 'Perhatikan: ' + sa + ' ditulis ' + disp1 + ' dan ' + sb + ' ditulis ' + disp2 + ' (tambah sifar).<br>' : '') + 'Kira seperti nombor bulat tanpa titik: ' + N(as) + (sub ? ' &minus; ' : ' + ') + N(bs) + ' = ' + N(res) + '.' + '<details><summary>Lihat kiraan menegak</summary>' + sw.table + '</details>',
      'Letakkan titik perpuluhan di tempat yang sama (' + m + ' tempat perpuluhan dari kanan): <b>' + rs + '</b>.'];
    return Q('<b class="big">' + sa + (sub ? ' &minus; ' : ' + ') + sb + ' = ?</b>', A.n(res / Math.pow(10, m)), steps, { skill: 'perpuluhan', dp: m, hint: 'Sejajarkan titik perpuluhan, kemudian kira seperti nombor bulat.' });
  };

  G.decMD = function (r, L, p) {
    var kinds = p.kinds || ['m10', 'mI', 'd10', 'dI'], kind = r.pick(kinds), dp = r.int(1, p.dp || 2);
    if (kind === 'm10') {
      var a = r.int(11, 999), s = dstr(a, dp), k = r.pick([10, 100, 1000]), z = String(k).length - 1, res = a * k / Math.pow(10, dp);
      return Q('<b class="big">' + s + ' &times; ' + N(k) + ' = ?</b>', A.n(res), [
        'Darab dengan ' + N(k) + ': <b>alihkan titik perpuluhan ' + z + ' tempat ke kanan</b>.',
        s + ' &rarr; ' + U.Dt(res) + (res % 1 === 0 && dp < z ? ' (tambah sifar jika tempat tidak cukup)' : ''),
        'Jawapan: <b>' + U.Dt(res) + '</b>'
      ], { skill: 'perpuluhan', dp: 3, hint: 'Darab 10/100/1000: titik ke kanan 1/2/3 tempat.' });
    }
    if (kind === 'd10') {
      var a2 = r.int(11, 9999), k2 = r.pick([10, 100, 1000]), z2 = String(k2).length - 1, s2 = dstr(a2 * Math.pow(10, 0), dp), v2 = a2 / Math.pow(10, dp), res2 = v2 / k2;
      return Q('<b class="big">' + U.Dt(v2) + ' &divide; ' + N(k2) + ' = ?</b>', A.n(res2), [
        'Bahagi dengan ' + N(k2) + ': <b>alihkan titik perpuluhan ' + z2 + ' tempat ke kiri</b>.',
        U.Dt(v2) + ' &rarr; ' + U.Dt(res2) + ' (tambah sifar di hadapan jika perlu).',
        'Jawapan: <b>' + U.Dt(res2) + '</b>'
      ], { skill: 'perpuluhan', dp: 8, hint: 'Bahagi 10/100/1000: titik ke kiri 1/2/3 tempat.' });
    }
    if (kind === 'mI') {
      var b = r.int(2, 9), a3 = r.int(11, 500), s3 = dstr(a3, dp), res3 = a3 * b, m = U.mulWork(a3, b);
      return Q('<b class="big">' + s3 + ' &times; ' + b + ' = ?</b>', A.n(res3 / Math.pow(10, dp)), [
        'Abaikan titik perpuluhan dahulu: ' + N(a3) + ' &times; ' + b + ' = ' + N(res3) + '.',
        '<details><summary>Lihat kiraan darab</summary><ul class="mini">' + m.steps.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></details>',
        'Nombor asal ada <b>' + dp + '</b> tempat perpuluhan, jadi jawapan juga ada ' + dp + ' tempat perpuluhan.',
        'Jawapan: <b>' + dstr(res3, dp) + '</b>'
      ], { skill: 'perpuluhan', dp: dp, hint: 'Buang titik, darab, kemudian letak titik semula dengan bilangan tempat perpuluhan yang sama.' });
    }
    var bq = r.int(2, 9), q = r.int(11, 400), a4 = q * bq, s4 = dstr(a4, dp), dv = U.divWork(a4, bq);
    return Q('<b class="big">' + s4 + ' &divide; ' + bq + ' = ?</b>', A.n(q / Math.pow(10, dp)), [
      'Abaikan titik perpuluhan: ' + N(a4) + ' &divide; ' + bq + '.'].concat(dv.steps).concat(['Letakkan titik perpuluhan pada hasil bahagi di tempat yang sama dengan nombor asal (' + dp + ' tempat).', 'Jawapan: <b>' + dstr(q, dp) + '</b>']), { skill: 'perpuluhan', dp: dp, hint: 'Bahagi seperti nombor bulat. Titik hasil bahagi tepat di atas titik nombor asal.' });
  };

  G.decRound = function (r, L, p) {
    var dp = p.dp || 3, places = p.to || [1, 2], to = r.pick(places), v = r.int(1000, 99999) / Math.pow(10, dp), s = dstr(Math.round(v * Math.pow(10, dp)), dp);
    var sc = Math.round(v * Math.pow(10, dp)), digs = String(sc), pos = to, dg = Math.floor(sc / Math.pow(10, dp - to - 1)) % 10;
    var kept = Math.floor(sc / Math.pow(10, dp - to)), res = (dg >= 5 ? kept + 1 : kept) / Math.pow(10, to);
    return Q('Bundarkan <b class="big">' + s + '</b> kepada <b>' + to + ' tempat perpuluhan</b>.', A.n(res), [
      'Kira ' + to + ' tempat perpuluhan dari titik. Lihat digit <b>seterusnya</b> (di sebelah kanan): <b>' + dg + '</b>.',
      dg >= 5 ? 'Digit ' + dg + ' ialah 5 atau lebih, jadi digit terakhir yang dikekalkan <b>dinaikkan 1</b>.' : 'Digit ' + dg + ' kurang daripada 5, jadi digit yang dikekalkan <b>kekal</b>.',
      'Buang digit selepasnya. Jawapan: <b>' + res.toFixed(to) + '</b>'
    ], { skill: 'bundar', dp: to, hint: 'Lihat digit selepas tempat yang diminta: 5 ke atas naik, 4 ke bawah kekal.' });
  };

  // ---------- tukar pecahan / perpuluhan / peratus ----------
  G.conv = function (r, L, p) {
    var kind = r.pick(p.kinds || ['f2d', 'd2f', 'f2p', 'p2f', 'd2p', 'p2d']), D = r.pick(p.dens || [2, 4, 5, 10, 20, 25, 50]), n = r.int(1, D - 1);
    while (gcd(n, D) !== 1 && r.chance(.5)) n = r.int(1, D - 1);
    var k = 100 / D, dec = n * k / 100, pc = n * k, g = gcd(n, D);
    if (kind === 'f2d' && D === 10) return Q('Tukar ' + f(n, 10) + ' kepada perpuluhan.', A.n(dec), [
      f(n, 10) + ' dibaca <b>' + n + ' persepuluh</b>.',
      'Persepuluh ialah tempat <b>selepas titik perpuluhan</b>. Tulis ' + n + ' di tempat persepuluh: <b>0.' + n + '</b>.'
    ], { skill: 'tukar', dp: 3, hint: 'Persepuluh ialah digit pertama selepas titik perpuluhan.' });
    if (kind === 'f2d') return Q('Tukar ' + f(n, D) + ' kepada perpuluhan.', A.n(dec), [
      'Jadikan penyebut <b>100</b>: ' + D + ' &times; ' + k + ' = 100. Darab pengangka dengan ' + k + ' juga: ' + n + ' &times; ' + k + ' = ' + pc + '.',
      f(n, D) + ' = ' + f(pc, 100) + '.',
      f(pc, 100) + ' bermaksud ' + pc + ' perseratus = <b>' + U.Dt(dec) + '</b>.'
    ], { skill: 'tukar', dp: 3, hint: 'Cari nombor untuk darab penyebut supaya jadi 100.' });
    if (kind === 'd2f') return Q('Tukar <b>' + U.Dt(dec) + '</b> kepada pecahan dalam bentuk termudah.', A.f(n, D, true), [
      U.Dt(dec) + ' = ' + f(pc, 100) + ' (kerana ' + (String(dec).split('.')[1] || '').length + ' tempat perpuluhan).',
      'Permudahkan dengan membahagi atas dan bawah dengan ' + gcd(pc, 100) + ': ' + f(pc / gcd(pc, 100), 100 / gcd(pc, 100)) + '.',
      'Jawapan: <b>' + f(n, D) + '</b>.'
    ].map(function (s, i) { return s; }), { skill: 'tukar', hint: 'Tulis sebagai perseratus, kemudian permudahkan.' });
    if (kind === 'f2p') return Q('Tukar ' + f(n, D) + ' kepada peratus.', A.n(pc), [
      'Peratus bermaksud "per 100". Jadikan penyebut 100: ' + f(n, D) + ' = ' + f(pc, 100) + '.',
      f(pc, 100) + ' = <b>' + pc + '%</b>.',
      '<b>Cara lain:</b> ' + f(n, D) + ' &times; 100% = ' + (n * 100 / D) + '%.'
    ], { skill: 'tukar', unit: '%', hint: 'Darab pecahan dengan 100%.' });
    if (kind === 'p2f') return Q('Tukar <b>' + pc + '%</b> kepada pecahan dalam bentuk termudah.', A.f(n, D, true), [
      pc + '% = ' + f(pc, 100) + ' (peratus ialah per seratus).',
      'Permudahkan dengan ' + gcd(pc, 100) + ': ' + f(pc / gcd(pc, 100), 100 / gcd(pc, 100)) + '.',
      'Jawapan: <b>' + f(n, D) + '</b>.'
    ], { skill: 'tukar', hint: 'Letak peratus di atas 100, kemudian permudahkan.' });
    if (kind === 'd2p') return Q('Tukar <b>' + U.Dt(dec) + '</b> kepada peratus.', A.n(pc), [
      'Darab perpuluhan dengan 100: alihkan titik perpuluhan <b>2 tempat ke kanan</b>.',
      U.Dt(dec) + ' &times; 100 = <b>' + pc + '%</b>.'
    ], { skill: 'tukar', unit: '%', hint: 'Titik ke kanan 2 tempat, tulis %.' });
    return Q('Tukar <b>' + pc + '%</b> kepada perpuluhan.', A.n(dec), [
      'Bahagi peratus dengan 100: alihkan titik perpuluhan <b>2 tempat ke kiri</b>.',
      pc + ' &divide; 100 = <b>' + U.Dt(dec) + '</b>.'
    ], { skill: 'tukar', dp: 3, hint: 'Titik ke kiri 2 tempat.' });
  };

  G.pct = function (r, L, p) {
    var kind = r.pick(p.kinds || ['of', 'part']), P, base, res;
    if (kind === 'of') {
      P = r.pick(L === 1 ? [10, 50, 25] : [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80]); var g = gcd(P, 100), unit = 100 / g, base2 = unit * r.int(1, L === 3 ? 20 : 8); res = base2 * P / 100;
      var what = r.pick(['murid dalam sebuah kelas', 'RM', 'biji telur']), isRM = what === 'RM';
      return Q('Hitung <b>' + P + '%</b> daripada ' + (isRM ? 'RM' + N(base2) : N(base2) + ' ' + (what === 'RM' ? '' : what.split(' ')[0] === 'murid' ? 'murid' : 'biji telur')) + '.', A.n(res), [
        P + '% bermaksud ' + f(P, 100) + '.',
        P + '% daripada ' + N(base2) + ' = ' + f(P, 100) + ' &times; ' + N(base2) + '.',
        'Kira: ' + N(base2) + ' &divide; 100 = ' + U.Dt(base2 / 100) + ', kemudian &times; ' + P + ' = <b>' + U.Dt(res) + '</b>.',
        '<b>Cara mudah:</b> ' + (P === 50 ? '50% = separuh, ' + N(base2) + ' &divide; 2 = ' + U.Dt(res) : P === 25 ? '25% = suku, ' + N(base2) + ' &divide; 4 = ' + U.Dt(res) : P === 10 ? '10% = bahagi 10: ' + N(base2) + ' &divide; 10 = ' + U.Dt(res) : 'cari 10% dahulu (' + U.Dt(base2 / 10) + '), kemudian ubah suai untuk ' + P + '%.')
      ], { skill: 'peratus', dp: 2, unit: isRM ? '' : '', hint: 'Tukar peratus kepada pecahan per 100 dan darab dengan nilai asal.' });
    }
    if (kind === 'part') {
      var b = r.pick([4, 5, 10, 20, 25, 50]), a = r.int(1, b - 1); res = a * 100 / b;
      return Q('Ali menjawab dengan betul ' + a + ' daripada ' + b + ' soalan. Berapakah peratus soalan yang dijawab dengan betul?', A.n(res), [
        'Tulis sebagai pecahan: ' + f(a, b) + '.',
        'Tukar kepada peratus dengan mendarab 100%: ' + f(a, b) + ' &times; 100% = ' + (a * 100) + ' &divide; ' + b + ' = <b>' + res + '%</b>.',
        'Semak: ' + res + '% daripada ' + b + ' = ' + res + ' &divide; 100 &times; ' + b + ' = ' + a + ' &#10003;'
      ], { skill: 'peratus', unit: '%', hint: 'Bahagian &divide; jumlah &times; 100.' });
    }
    P = r.pick([10, 20, 25, 40, 50, 60, 75]); var gg = gcd(P, 100), total = (100 / gg) * r.int(2, 12), part = total * P / 100;
    return Q(P + '% daripada jumlah buku di sebuah perpustakaan kelas ialah ' + N(part) + ' buah. Berapakah jumlah buku di perpustakaan itu?', A.n(total), [
      P + '% bermaksud ' + P + ' daripada setiap 100. Jadi ' + P + '% = ' + N(part) + ' buku.',
      'Cari 1%: ' + N(part) + ' &divide; ' + P + ' = ' + U.Dt(part / P) + '.',
      'Cari 100%: ' + U.Dt(part / P) + ' &times; 100 = <b>' + N(total) + '</b>.',
      'Semak: ' + P + '% daripada ' + N(total) + ' = ' + N(part) + ' &#10003;'
    ], { skill: 'peratus', kbat: true, unit: 'buah', hint: 'Cari 1% dahulu dengan membahagi, kemudian darab 100.' });
  };

  // ---------- wang ----------
  G.coins = function (r, L, p) {
    var den = L === 1 ? [[10, 'sen'], [20, 'sen'], [50, 'sen']] : [[50, 'sen'], [100, 'RM1'], [500, 'RM5'], [1000, 'RM10']], pcs = [], tot = 0, parts = [];
    var pool = L === 1 ? [[5, 'syiling 5 sen'], [10, 'syiling 10 sen'], [20, 'syiling 20 sen'], [50, 'syiling 50 sen']] : [[100, 'not RM1'], [500, 'not RM5'], [1000, 'not RM10'], [5000, 'not RM50'], [200, 'not RM2']];
    var n = L === 1 ? 2 : 3, ch = r.shuf(pool).slice(0, n), st = [];
    ch.forEach(function (c) { var k = r.int(1, 4); tot += k * c[0]; parts.push(k + ' keping ' + c[1]); st.push(k + ' &times; ' + (c[0] >= 100 ? 'RM' + (c[0] / 100) : c[0] + ' sen') + ' = ' + (k * c[0] >= 100 ? U.RM(k * c[0]) : (k * c[0]) + ' sen')); });
    var P = nm(r, 1)[0];
    return Q(P + ' mempunyai ' + parts.join(', ') + '. Berapakah jumlah wang ' + P + '?<br>(Tulis jawapan dalam RM, cth. <i>1.40</i>)', A.n(tot / 100), [
      'Kira nilai setiap jenis wang: ' + st.join('; ') + '.',
      'Tambah semua dalam sen: ' + ch.map(function (c, i) { return ''; }).join('') + 'jumlah = ' + N(tot) + ' sen.',
      '100 sen = RM1. ' + N(tot) + ' sen = <b>' + U.RM(tot) + '</b>.'
    ], { skill: 'wang', fix: 2, hint: 'Darab bilangan keping dengan nilai setiap keping, kemudian tambah.' });
  };

  var GOODS = [['sebuah buku', 450], ['sebatang pensel', 120], ['sebuah pemadam', 90], ['seketul roti', 250], ['sebotol air', 180], ['sebuah penggaris', 160], ['sebungkus nasi lemak', 300], ['sebiji epal', 135], ['sebuah topi', 1250], ['sepasang kasut', 4950]];
  var MIDGOODS = [['sebuah beg sekolah', 8500], ['sepasang kasut', 12000], ['sebuah jam tangan', 15000]];
  var BIGGOODS = [['sebuah telefon', 85000], ['sebuah komputer riba', 250000], ['sebuah televisyen', 320000], ['sebuah peti sejuk', 180000]];
  function moneyAmt(r, L, hiRM) { // sen
    var step = L === 1 ? 100 : 5; var base = r.int(1, Math.max(2, hiRM)) * 100 + (L === 1 ? 0 : r.int(0, 19) * 5);
    return base;
  }
  G.money = function (r, L, p) {
    var hi = p.hi || 100, kind = r.pick(p.kinds || ['add', 'sub']), a = moneyAmt(r, L, hi), b = moneyAmt(r, L, hi), P = nm(r, 2);
    function rows(x, y, sym, res) { return pre([{ s: dstr(x, 2) }, { lab: sym, s: dstr(y, 2), cls: 'ul' }, { s: dstr(res, 2) }]); }
    if (kind === 'add') {
      var c = (L === 3 && r.chance(.5)) ? moneyAmt(r, L, hi) : 0, tot = a + b + c, list = [a, b].concat(c ? [c] : []);
      var rws = list.map(function (x, i) { return { lab: i === list.length - 1 ? '+' : '', s: dstr(x, 2), cls: i === list.length - 1 ? 'ul' : '' }; }); rws.push({ s: dstr(tot, 2) });
      return Q('<b class="big">' + list.map(U.RM).join(' + ') + ' = ?</b>', A.n(tot / 100), ['Susun wang menegak supaya <b>titik perpuluhan</b> sebaris (RM dengan RM, sen dengan sen).', pre(rws), 'Tambah seperti nombor bulat: ' + list.map(N).join(' + ') + ' sen = ' + N(tot) + ' sen.', 'Tukar ke RM: <b>' + U.RM(tot) + '</b>.'], { skill: 'wang', fix: 2, hint: 'Sejajarkan titik perpuluhan, kemudian tambah.' });
    }
    if (kind === 'sub') {
      var x = Math.max(a, b) + 100, y = Math.min(a, b), res = x - y;
      return Q('<b class="big">' + U.RM(x) + ' &minus; ' + U.RM(y) + ' = ?</b>', A.n(res / 100), ['Susun menegak dengan titik perpuluhan sebaris. Wang lebih besar di atas.', rows(x, y, '&minus;', res), 'Tolak seperti nombor bulat: ' + N(x) + ' &minus; ' + N(y) + ' = ' + N(res) + ' sen.', 'Jawapan: <b>' + U.RM(res) + '</b>.'], { skill: 'wang', fix: 2, hint: 'Pinjam dari lajur sebelah jika perlu.' });
    }
    if (kind === 'mul') {
      var u = moneyAmt(r, 2, Math.max(2, Math.floor(hi / 10))), k = r.int(2, L === 3 ? 12 : 9), tot2 = u * k, it = r.pick(u > 20000 ? BIGGOODS : u > 5000 ? MIDGOODS : GOODS);
      return Q(P[0] + ' membeli ' + k + ' ' + it[0].replace(/^se\w+ /, '') + '. Harga satu ialah ' + U.RM(u) + '. Berapakah jumlah yang perlu dibayar?', A.n(tot2 / 100), ['Harga 1 = ' + U.RM(u) + ' = ' + N(u) + ' sen. Bilangan = ' + k + '.', 'Jumlah = ' + N(u) + ' &times; ' + k + ' = ' + N(tot2) + ' sen.', 'Tukar ke RM: <b>' + U.RM(tot2) + '</b>.'], { skill: 'wang', fix: 2, hint: 'Darab harga satu dengan bilangan.' });
    }
    if (kind === 'div') {
      var k2 = r.int(2, 9), per = moneyAmt(r, 2, Math.max(2, Math.floor(hi / 10))), tot3 = per * k2;
      return Q(P[0] + ' mempunyai ' + U.RM(tot3) + '. Wang itu dibahagikan sama banyak kepada ' + k2 + ' orang. Berapakah bahagian seorang?', A.n(per / 100), ['Jumlah = ' + N(tot3) + ' sen. Bahagi sama banyak dengan ' + k2 + '.', N(tot3) + ' &divide; ' + k2 + ' = ' + N(per) + ' sen.', 'Tukar ke RM: <b>' + U.RM(per) + '</b>.'], { skill: 'wang', fix: 2, hint: 'Bahagi jumlah dengan bilangan orang.' });
    }
    // change
    var g1 = r.pick(GOODS), g2 = r.pick(GOODS.filter(function (g) { return g !== g1; })), p1 = g1[1] * (L === 3 ? r.int(1, 3) : 1), p2 = g2[1], paid = Math.ceil((p1 + p2) / 1000 + 1) * 1000, tot4 = p1 + p2;
    if (L === 3) { paid = Math.ceil((tot4) / 5000) * 5000 + (r.chance(.5) ? 5000 : 0); }
    var qty = p1 / g1[1];
    return Q(P[0] + ' membeli ' + (qty > 1 ? qty + ' ' + g1[0].replace(/^se\w+ /, '') + ' pada harga ' + U.RM(g1[1]) + ' setiap satu' : g1[0] + ' berharga ' + U.RM(p1)) + ' dan ' + g2[0] + ' berharga ' + U.RM(p2) + '. Dia membayar ' + U.RM(paid) + '. Berapakah baki wang yang diterima?', A.n((paid - tot4) / 100), [
      '<b>Langkah 1:</b> Cari jumlah harga. ' + (qty > 1 ? qty + ' &times; ' + N(g1[1]) + ' sen = ' + N(p1) + ' sen; ' : '') + N(p1) + ' + ' + N(p2) + ' = ' + N(tot4) + ' sen = ' + U.RM(tot4) + '.',
      '<b>Langkah 2:</b> Baki = wang dibayar &minus; jumlah harga.' + pre([{ s: dstr(paid, 2) }, { lab: '&minus;', s: dstr(tot4, 2), cls: 'ul' }, { s: dstr(paid - tot4, 2) }]),
      '<b>Jawapan:</b> ' + U.RM(paid - tot4) + '.'
    ], { skill: 'wang', fix: 2, kbat: L === 3, hint: 'Tambah semua harga dahulu. Kemudian tolak daripada wang yang dibayar.' });
  };

  G.biz = function (r, L, p) {
    var kind = r.pick(p.kinds || ['profit', 'loss', 'disc']), cost = r.int(10, 200) * 100 + r.pick([0, 500, 0, 0]), P = nm(r, 1)[0], it = r.pick(['beg sekolah', 'kasut', 'baju', 'kek', 'buku cerita', 'basikal mini']);
    if (kind === 'profit') {
      var gain = r.int(2, 60) * 100 + r.pick([0, 500]), sell = cost + gain;
      return Q(P + ' membeli sebuah ' + it + ' dengan harga ' + U.RM(cost) + ' dan menjualnya dengan harga ' + U.RM(sell) + '. Berapakah <b>untungnya</b>?', A.n(gain / 100), ['Harga kos = ' + U.RM(cost) + '. Harga jual = ' + U.RM(sell) + '.', 'Harga jual lebih besar daripada harga kos, maka ada <b>untung</b>.', 'Untung = harga jual &minus; harga kos = ' + U.RM(sell) + ' &minus; ' + U.RM(cost) + ' = <b>' + U.RM(gain) + '</b>.'], { skill: 'wang', fix: 2, hint: 'Untung = harga jual tolak harga kos.' });
    }
    if (kind === 'loss') {
      var ls = Math.min(cost - 100, r.int(2, 40) * 100), sell2 = cost - ls;
      return Q(P + ' membeli sebuah ' + it + ' dengan harga ' + U.RM(cost) + ' tetapi menjualnya dengan harga ' + U.RM(sell2) + '. Berapakah <b>ruginya</b>?', A.n(ls / 100), ['Harga kos = ' + U.RM(cost) + '. Harga jual = ' + U.RM(sell2) + '.', 'Harga jual kurang daripada harga kos, maka ada <b>rugi</b>.', 'Rugi = harga kos &minus; harga jual = ' + U.RM(cost) + ' &minus; ' + U.RM(sell2) + ' = <b>' + U.RM(ls) + '</b>.'], { skill: 'wang', fix: 2, hint: 'Rugi = harga kos tolak harga jual.' });
    }
    var pc = r.pick([10, 20, 25, 30, 40, 50]), orig = (100 / gcd(pc, 100)) * r.int(2, 12) * 100 / 1; orig = Math.round(orig / 100) * 100;
    var disc = orig * pc / 100, pay = orig - disc;
    return Q('Harga asal sebuah ' + it + ' ialah ' + U.RM(orig) + '. Kedai itu memberi diskaun <b>' + pc + '%</b>. Berapakah harga yang perlu dibayar?', A.n(pay / 100), [
      '<b>Langkah 1:</b> Cari diskaun. ' + pc + '% daripada ' + U.RM(orig) + ' = ' + f(pc, 100) + ' &times; ' + U.RM(orig) + ' = <b>' + U.RM(disc) + '</b>.',
      '<b>Langkah 2:</b> Harga bayar = harga asal &minus; diskaun = ' + U.RM(orig) + ' &minus; ' + U.RM(disc) + ' = <b>' + U.RM(pay) + '</b>.',
      '<b>Cara lain:</b> Bayar ' + (100 - pc) + '% daripada harga asal: ' + (100 - pc) + '% &times; ' + U.RM(orig) + ' = ' + U.RM(pay) + '.'
    ], { skill: 'peratus', fix: 2, kbat: true, hint: 'Kira diskaun dahulu, kemudian tolak daripada harga asal.' });
  };

  G.save = function (r, L, p) {
    var P = nm(r, 1)[0], wk = r.int(2, 12) * (L === 3 ? 4 : 1), per = r.pick([2, 3, 5, 8, 10, 15, 20]) * 100, tot = wk * per, goal = (L === 3 ? r.int(1, 4) : 0) * 100 * 100;
    if (L < 3) return Q(P + ' menyimpan ' + U.RM(per) + ' setiap minggu. Berapakah simpanannya selepas ' + wk + ' minggu?', A.n(tot / 100), ['Simpanan seminggu = ' + U.RM(per) + '. Bilangan minggu = ' + wk + '.', 'Jumlah = ' + N(per) + ' sen &times; ' + wk + ' = ' + N(tot) + ' sen.', 'Tukar ke RM: <b>' + U.RM(tot) + '</b>.'], { skill: 'wang', fix: 2, hint: 'Darab simpanan seminggu dengan bilangan minggu.' });
    var price = r.pick([60, 80, 120, 150, 200, 240]) * 100, per2 = r.pick([5, 10, 15, 20]) * 100, weeks = Math.ceil(price / per2);
    return Q(P + ' ingin membeli sebuah basikal berharga ' + U.RM(price) + '. Dia menyimpan ' + U.RM(per2) + ' setiap minggu. Berapa minggukah dia perlu menyimpan supaya cukup untuk membeli basikal itu?', A.n(weeks), ['Harga basikal = ' + U.RM(price) + '. Simpanan seminggu = ' + U.RM(per2) + '.', 'Bilangan minggu = harga &divide; simpanan seminggu = ' + N(price) + ' &divide; ' + N(per2) + ' = ' + U.Dt(price / per2) + '.', price % per2 ? 'Jawapan perlu cukup untuk membeli, maka <b>bundarkan ke atas</b> kepada <b>' + weeks + ' minggu</b>.' : 'Jawapan: <b>' + weeks + ' minggu</b>.'], { skill: 'wang', kbat: true, unit: 'minggu', hint: 'Bahagi harga dengan simpanan seminggu. Jika ada baki, perlu satu minggu lagi.' });
  };

  // ---------- nisbah ----------
  G.ratio = function (r, L, p) {
    var kind = r.pick(p.kinds || ['simp', 'share', 'prop']), a, b, g, m, e;
    if (kind === 'simp') {
      do { m = r.int(1, 9); e = r.int(1, 9); } while (gcd(m, e) !== 1 || m === e);
      g = r.int(2, 9); a = m * g; b = e * g;
      return Q('Tulis nisbah <b>' + a + ' : ' + b + '</b> dalam bentuk termudah.', A.ratio(m, e), ['Cari faktor sepunya terbesar bagi ' + a + ' dan ' + b + ' = <b>' + g + '</b>.', 'Bahagi kedua-dua sebutan dengan ' + g + ': ' + a + ' &divide; ' + g + ' = ' + m + ', ' + b + ' &divide; ' + g + ' = ' + e + '.', 'Nisbah termudah = <b>' + m + ' : ' + e + '</b>.'], { skill: 'nisbah', hint: 'Bahagi kedua-dua nombor dengan faktor sepunya terbesar. Tulis seperti 2:3.' });
    }
    if (kind === 'prop') {
      do { m = r.int(1, 9); e = r.int(1, 9); } while (gcd(m, e) !== 1 || m === e);
      var k = r.int(2, 9); a = m; b = e;
      return Q('<b class="big">' + a + ' : ' + b + ' = ' + (a * k) + ' : <span class="box">?</span></b><br>Cari nilai yang hilang.', A.n(b * k), ['Bandingkan sebutan pertama: ' + a + ' &rarr; ' + (a * k) + '. Didarab dengan <b>' + k + '</b>.', 'Sebutan kedua juga mesti didarab dengan ' + k + ': ' + b + ' &times; ' + k + ' = <b>' + (b * k) + '</b>.', 'Semak: ' + (a * k) + ' : ' + (b * k) + ' = ' + a + ' : ' + b + ' (bahagi ' + k + ') &#10003;'], { skill: 'nisbah', hint: 'Apa yang didarab pada satu sebutan mesti didarab pada sebutan satu lagi.' });
    }
    do { m = r.int(1, 7); e = r.int(1, 7); } while (gcd(m, e) !== 1 || m === e);
    var u = r.int(2, 12), T = (m + e) * u, P = nm(r, 2), big = r.chance(.5), ans = big ? Math.max(m, e) * u : Math.min(m, e) * u;
    return Q('Wang RM' + T + ' dibahagikan antara ' + P[0] + ' dan ' + P[1] + ' mengikut nisbah <b>' + m + ' : ' + e + '</b>. Berapakah bahagian ' + (big ? 'yang lebih besar' : 'yang lebih kecil') + '?', A.n(ans), [
      'Jumlah bahagian = ' + m + ' + ' + e + ' = <b>' + (m + e) + '</b>.',
      'Nilai 1 bahagian = ' + T + ' &divide; ' + (m + e) + ' = <b>' + u + '</b>.',
      P[0] + ' = ' + m + ' &times; ' + u + ' = ' + (m * u) + '; ' + P[1] + ' = ' + e + ' &times; ' + u + ' = ' + (e * u) + '.',
      'Bahagian ' + (big ? 'lebih besar' : 'lebih kecil') + ' = <b>RM' + ans + '</b>.',
      'Semak: ' + (m * u) + ' + ' + (e * u) + ' = ' + T + ' &#10003;'
    ], { skill: 'nisbah', kbat: true, hint: 'Jumlahkan nisbah dahulu, bahagi jumlah wang untuk dapat 1 bahagian.' });
  };
})(typeof window !== 'undefined' ? window : globalThis);
