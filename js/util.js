/* util.js - fungsi bantu: rawak berbenih, format nombor, pecahan, semakan jawapan, jadual kiraan menegak */
(function (root) {
  var U = {};

  // ---------- rawak berbenih (soalan sama untuk set sama) ----------
  U.hash = function (s) {
    var h = 2166136261;
    s = String(s);
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };
  U.rng = function (seed) {
    var a = (typeof seed === 'string' ? U.hash(seed) : seed) >>> 0;
    function n() {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    return {
      n: n,
      int: function (lo, hi) { return lo + Math.floor(n() * (hi - lo + 1)); },
      pick: function (arr) { return arr[Math.floor(n() * arr.length)]; },
      shuf: function (arr) { var b = arr.slice(); for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(n() * (i + 1)); var t = b[i]; b[i] = b[j]; b[j] = t; } return b; },
      chance: function (p) { return n() < p; }
    };
  };

  // ---------- format ----------
  var NB = ' ';
  U.N = function (x) {
    x = Math.round(x);
    var neg = x < 0; var s = String(Math.abs(x));
    if (s.length >= 4) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, NB);
    return (neg ? '−' : '') + s;
  };
  U.D = function (x, dp) { // perpuluhan tetap dp tempat
    var f = Math.pow(10, dp);
    var v = Math.round(x * f) / f;
    var s = Math.abs(v).toFixed(dp).split('.');
    return (v < 0 ? '−' : '') + U.N(+s[0]) + (s[1] ? '.' + s[1] : '');
  };
  U.Dt = function (x) { // buang sifar hujung
    var v = parseFloat((Math.round(x * 1e6) / 1e6).toFixed(6));
    var s = String(v).split('.');
    return (v < 0 ? '−' : '') + U.N(Math.abs(+s[0])) + (s[1] ? '.' + s[1] : '');
  };
  U.RM = function (sen) { return 'RM' + U.D(sen / 100, 2); };
  U.gcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; };
  U.lcm = function (a, b) { return a / U.gcd(a, b) * b; };
  U.fr = function (n, d) { return '<span class="fr"><span class="nu">' + n + '</span><span class="de">' + d + '</span></span>'; };
  U.mx = function (w, n, d) { return '<span class="mx">' + w + '</span>' + U.fr(n, d); };
  // paparan pecahan (dipermudah, nombor bercampur jika > 1)
  U.fshow = function (n, d) {
    var g = U.gcd(n, d); n /= g; d /= g;
    if (d === 1) return String(n);
    if (n > d) return U.mx(Math.floor(n / d), n % d, d);
    return U.fr(n, d);
  };
  U.ftxt = function (n, d) {
    var g = U.gcd(n, d); n /= g; d /= g;
    if (d === 1) return String(n);
    if (n > d) return Math.floor(n / d) + ' ' + (n % d) + '/' + d;
    return n + '/' + d;
  };
  U.num = function (v, dp) { return dp ? U.D(v, dp) : U.N(v); };

  // nombor dalam perkataan (BM)
  var UN = ['kosong', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan'];
  U.words = function w(n) {
    if (n < 10) return UN[n];
    if (n === 10) return 'sepuluh';
    if (n === 11) return 'sebelas';
    if (n < 20) return w(n - 10) + ' belas';
    if (n < 100) { var t = Math.floor(n / 10), r = n % 10; return w(t) + ' puluh' + (r ? ' ' + w(r) : ''); }
    if (n < 1000) { var h = Math.floor(n / 100), r2 = n % 100; return (h === 1 ? 'seratus' : w(h) + ' ratus') + (r2 ? ' ' + w(r2) : ''); }
    if (n < 1e6) { var k = Math.floor(n / 1000), r3 = n % 1000; return (k === 1 ? 'seribu' : w(k) + ' ribu') + (r3 ? ' ' + w(r3) : ''); }
    var m = Math.floor(n / 1e6), r4 = n % 1e6;
    return w(m) + ' juta' + (r4 ? ' ' + w(r4) : '');
  };

  // ---------- jawapan ----------
  // jenis a: n (nombor), f (pecahan), time, xy, ratio, txt, qr (hasil bahagi & baki), mc (indeks)
  U.parse = function (s) {
    s = String(s).replace(/ /g, ' ').replace(/[−–]/g, '-').toLowerCase();
    s = s.replace(/[^0-9.,\/: \-]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!s) return null;
    if (s.indexOf('/') >= 0) {
      var m = s.match(/^(?:(-?\d+)\s+)?(-?\d+)\s*\/\s*(\d+)$/);
      if (!m) return null;
      var w = m[1] ? parseInt(m[1], 10) : 0, n = parseInt(m[2], 10), d = parseInt(m[3], 10);
      if (!d) return null;
      var tn = w * d + n;
      return { k: 'f', v: tn / d, n: tn, d: d, fn: n };
    }
    if (s.indexOf(':') >= 0) return { k: 'c', parts: s.split(':').map(function (x) { return parseFloat(x.trim()); }) };
    var t = s.replace(/ /g, '');
    if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) t = t.replace(/,/g, '');
    else t = t.replace(',', '.');
    if (!/^-?\d*\.?\d+$/.test(t)) return null;
    var v = parseFloat(t);
    return isNaN(v) ? null : { k: 'n', v: v };
  };
  U.nums = function (s) { return (String(s).replace(/[−]/g, '-').match(/-?\d+(?:\.\d+)?/g) || []).map(Number); };

  U.check = function (q, s) {
    var a = q.a;
    if (s == null || String(s).trim() === '') return { ok: false, empty: true };
    var p, r;
    switch (a.t) {
      case 'mc': return { ok: Number(s) === a.i };
      case 'n':
        p = U.parse(s); if (!p || p.k === 'c') return { ok: false };
        r = { ok: Math.abs(p.v - a.v) < 1e-6 };
        if (!r.ok && q.err) { for (var i = 0; i < q.err.length; i++) if (Math.abs(q.err[i].v - p.v) < 1e-6) { r.err = q.err[i]; break; } }
        return r;
      case 'f':
        p = U.parse(s); if (!p || p.k === 'c') return { ok: false };
        if (Math.abs(p.v - a.v) > 1e-9) return { ok: false };
        if (a.form === 'improper' && !(p.k === 'f' && p.fn === p.n)) return { ok: false, notForm: true };
        if (a.form === 'mixed' && !(p.k === 'f' && p.fn !== p.n)) return { ok: false, notForm: true };
        if (a.simp && p.k === 'f') { var fnum = p.fn; if (fnum !== 0 && U.gcd(fnum, p.d) !== 1) return { ok: false, notSimp: true }; }
        if (a.simp && p.k === 'n' && !Number.isInteger(p.v)) return { ok: false };
        return { ok: true };
      case 'time':
        var m = String(s).match(/(\d{1,2})\s*[:.]?\s*(\d{2})?/);
        if (!m) return { ok: false };
        var hh = parseInt(m[1], 10), mm = m[2] ? parseInt(m[2], 10) : 0;
        if (m[1].length === 4) { hh = parseInt(m[1].slice(0, 2), 10); mm = parseInt(m[1].slice(2), 10); }
        return { ok: hh === a.h && mm === a.m };
      case 'xy':
        var nn = U.nums(s); return { ok: nn.length === 2 && nn[0] === a.x && nn[1] === a.y };
      case 'ratio':
        var rr = U.nums(String(s).replace(/:/g, ' ')); return { ok: rr.length === a.p.length && rr.every(function (x, i) { return x === a.p[i]; }) };
      case 'qr':
        var qq = U.nums(s); return { ok: qq.length === 2 && qq[0] === a.q && qq[1] === a.r };
      case 'pair':
        var pp = U.nums(s); return { ok: pp.length === a.v.length && pp.every(function (x, i) { return Math.abs(x - a.v[i]) < 1e-9; }) };
      case 'txt':
        var t = String(s).trim().toLowerCase(); return { ok: a.list.some(function (x) { return x.toLowerCase() === t; }) };
    }
    return { ok: false };
  };
  // teks jawapan betul untuk dipaparkan
  U.ansText = function (q) {
    var a = q.a, u = q.unit ? ' ' + q.unit : '';
    switch (a.t) {
      case 'mc': return q.mc[a.i];
      case 'n': return (q.fix ? U.D(a.v, q.fix) : (Number.isInteger(a.v) ? U.N(a.v) : U.Dt(a.v))) + u;
      case 'f': return (a.form === 'improper' ? U.fr(a.n, a.d) : U.fshow(a.n, a.d)) + u;
      case 'time': return a.h + ':' + (a.m < 10 ? '0' : '') + a.m + u;
      case 'xy': return '(' + a.x + ', ' + a.y + ')';
      case 'ratio': return a.p.join(' : ');
      case 'qr': return U.N(a.q) + ' baki ' + U.N(a.r);
      case 'pair': return a.v.map(function (x, i) { return U.Dt(x) + ' ' + a.u[i]; }).join(' ');
      case 'txt': return a.list[0];
    }
    return '';
  };

  // ---------- jadual kiraan menegak ----------
  var PN = ['Sa', 'P', 'R', 'Rb', 'PRb', 'RRb', 'J'];
  // rows: [{lab:'+', s:'345', cls:''}]
  U.vt = function (rows, extra) {
    var w = 0; rows.forEach(function (r) { w = Math.max(w, String(r.s).length); });
    var h = '<table class="vt"><tr class="hd"><td></td>';
    for (var c = w - 1; c >= 0; c--) h += '<td>' + (PN[c] || '') + '</td>';
    h += '</tr>';
    rows.forEach(function (r) {
      var s = String(r.s), pad = w - s.length;
      h += '<tr class="' + (r.cls || '') + '"><td class="op">' + (r.lab || '') + '</td>';
      for (var i = 0; i < w; i++) h += '<td>' + (i < pad ? '' : s[i - pad]) + '</td>';
      h += '</tr>';
    });
    return h + '</table>';
  };
  function digs(n) { return String(n).split('').map(Number); }
  U.PN = PN;

  // tambah menegak: nums = [a,b,(c)]
  U.addWork = function (nums) {
    var res = nums.reduce(function (x, y) { return x + y; }, 0);
    var w = String(res).length, steps = [], carry = 0, carries = [];
    var D = nums.map(function (n) { return digs(n).reverse(); });
    var out = [];
    for (var c = 0; c < w; c++) {
      var col = D.map(function (d) { return d[c] === undefined ? null : d[c]; }).filter(function (x) { return x !== null; });
      if (!col.length && !carry) break;
      var sum = col.reduce(function (x, y) { return x + y; }, 0) + carry;
      var expr = col.join(' + ') + (carry ? ' + ' + carry + ' (kumpul semula)' : '');
      var wr = sum % 10, nc = Math.floor(sum / 10);
      var txt = '<b>Lajur ' + PN[c] + ':</b> ' + expr + ' = ' + sum;
      if (nc) txt += ' &rarr; tulis <b>' + wr + '</b>, kumpul semula <b>' + nc + '</b> ke lajur ' + (PN[c + 1] || 'seterusnya');
      else txt += ' &rarr; tulis <b>' + wr + '</b>';
      if (!col.length) txt = '<b>Lajur ' + PN[c] + ':</b> turunkan angka kumpul semula <b>' + carry + '</b>';
      steps.push(txt);
      out.unshift(wr); carries[c] = carry; carry = nc;
    }
    if (carry) { steps.push('Tulis angka <b>' + carry + '</b> di lajur ' + PN[w - 1] + '.'); out.unshift(carry); }
    var rows = [];
    var cr = ''; // baris kumpul semula
    var rowsT = nums.map(function (n, i) { return { lab: i === nums.length - 1 ? '+' : '', s: n, cls: i === nums.length - 1 ? 'ul' : '' }; });
    rowsT.push({ lab: '', s: res, cls: 'ans' });
    return { res: res, steps: steps, table: U.vt(rowsT) };
  };

  // tolak menegak
  U.subWork = function (a, b) {
    var res = a - b, A = digs(a).reverse(), B = digs(b).reverse(), steps = [], borrow = 0;
    for (var c = 0; c < A.length; c++) {
      var ta = A[c], bd = B[c] === undefined ? 0 : B[c], P = PN[c], nx = PN[c + 1] || 'seterusnya';
      var cur = ta - borrow, txt = '<b>Lajur ' + P + ':</b> ';
      var nb = 0;
      if (borrow && ta === 0) { txt += 'angka 0 sudah dipinjam, jadi pinjam lagi 1 dari lajur ' + nx + ' &rarr; kini ada <b>9</b>. 9 &minus; ' + bd + ' = ' + (9 - bd); cur = 9; nb = 1; }
      else if (cur < bd) {
        txt += (borrow ? ta + ' sudah dipinjam 1, tinggal ' + cur + '. ' : '') + cur + ' kurang daripada ' + bd + ', pinjam 1 dari lajur ' + nx + ' (menjadi ' + (cur + 10) + '). ' + (cur + 10) + ' &minus; ' + bd + ' = <b>' + (cur + 10 - bd) + '</b>';
        cur += 10; nb = 1;
      } else {
        txt += (borrow ? ta + ' sudah dipinjam 1, tinggal ' + cur + '. ' : '') + cur + ' &minus; ' + bd + ' = <b>' + (cur - bd) + '</b>';
      }
      steps.push(txt); borrow = nb;
    }
    var rowsT = [{ lab: '', s: a }, { lab: '&minus;', s: b, cls: 'ul' }, { lab: '', s: res, cls: 'ans' }];
    return { res: res, steps: steps, table: U.vt(rowsT) };
  };

  // darab menegak (pengali 1 digit)
  U.mulOne = function (a, m) {
    var A = digs(a).reverse(), carry = 0, steps = [], out = [];
    for (var c = 0; c < A.length; c++) {
      var p = A[c] * m + carry, wr = p % 10, nc = Math.floor(p / 10);
      var txt = '<b>Lajur ' + PN[c] + ':</b> ' + A[c] + ' &times; ' + m + (carry ? ' + ' + carry + ' (kumpul semula)' : '') + ' = ' + p;
      txt += nc ? ' &rarr; tulis <b>' + wr + '</b>, kumpul semula <b>' + nc + '</b>' : ' &rarr; tulis <b>' + wr + '</b>';
      steps.push(txt); out.unshift(wr); carry = nc;
    }
    if (carry) { steps.push('Tulis angka <b>' + carry + '</b> di hadapan.'); out.unshift(carry); }
    return { res: a * m, steps: steps };
  };
  U.mulWork = function (a, b) {
    var steps = [], res = a * b;
    if (b === 10 || b === 100 || b === 1000) {
      var z = String(b).length - 1;
      steps.push('Darab dengan ' + U.N(b) + ': <b>tambah ' + z + ' sifar</b> di belakang nombor.');
      steps.push(U.N(a) + ' &times; ' + U.N(b) + ' = <b>' + U.N(res) + '</b>');
      return { res: res, steps: steps };
    }
    if (b < 10) {
      var m1 = U.mulOne(a, b);
      return { res: res, steps: m1.steps, table: null };
    }
    var tens = Math.floor(b / 10), ones = b % 10;
    var m2 = U.mulOne(a, ones), m3 = U.mulOne(a, tens);
    steps.push('Pecahkan pendarab: ' + b + ' = ' + (tens * 10) + ' + ' + ones + '. Darab ' + U.N(a) + ' dengan ' + ones + ' dahulu, kemudian dengan ' + (tens * 10) + '.');
    steps.push('<b>Langkah A:</b> ' + U.N(a) + ' &times; ' + ones + ' = <b>' + U.N(a * ones) + '</b>');
    m2.steps.forEach(function (x) { steps.push('&nbsp;&nbsp;&bull; ' + x); });
    steps.push('<b>Langkah B:</b> ' + U.N(a) + ' &times; ' + tens + ' = ' + U.N(a * tens) + ', kemudian &times; 10 (tambah satu sifar) = <b>' + U.N(a * tens * 10) + '</b>');
    m3.steps.forEach(function (x) { steps.push('&nbsp;&nbsp;&bull; ' + x); });
    steps.push('<b>Langkah C:</b> Tambah kedua-dua hasil: ' + U.N(a * ones) + ' + ' + U.N(a * tens * 10) + ' = <b>' + U.N(res) + '</b>');
    var tb = U.vt([{ lab: '', s: a }, { lab: '&times;', s: b, cls: 'ul' }, { lab: '', s: a * ones }, { lab: '+', s: a * tens * 10, cls: 'ul' }, { lab: '', s: res, cls: 'ans' }]);
    return { res: res, steps: steps, table: tb };
  };

  // bahagi panjang
  U.divWork = function (a, b) {
    var steps = [], q = Math.floor(a / b), rem = a % b;
    if ((b === 10 || b === 100 || b === 1000) && rem === 0) {
      var z = String(b).length - 1;
      steps.push('Bahagi dengan ' + U.N(b) + ': <b>buang ' + z + ' sifar</b> dari belakang nombor.');
      steps.push(U.N(a) + ' &divide; ' + U.N(b) + ' = <b>' + U.N(q) + '</b>');
      return { res: q, rem: 0, steps: steps };
    }
    var D = digs(a), cur = 0, started = false, qd = [], i, used = 0;
    steps.push('Gunakan bahagi panjang. Bahagikan ' + U.N(a) + ' dengan ' + b + ' bermula dari angka paling kiri.');
    for (i = 0; i < D.length; i++) {
      var dg = D[i];
      var prev = cur;
      cur = cur * 10 + dg;
      var pre = (i === 0 || !started && used === 0) ? 'Ambil ' : 'Turunkan ' + dg + ' &rarr; ';
      if (!started && cur < b) { steps.push('Ambil ' + cur + '. ' + cur + ' kurang daripada ' + b + ', jadi ambil angka seterusnya.'); continue; }
      var qdig = Math.floor(cur / b), rm = cur - qdig * b;
      var intro = started ? 'Turunkan <b>' + dg + '</b> &rarr; ' + cur + '. ' : 'Ambil ' + cur + '. ';
      if (qdig === 0) steps.push(intro + cur + ' &divide; ' + b + ' = 0 (kerana ' + cur + ' &lt; ' + b + '). Tulis <b>0</b> pada hasil bahagi. Baki ' + rm + '.');
      else steps.push(intro + cur + ' &divide; ' + b + ' = <b>' + qdig + '</b> (kerana ' + qdig + ' &times; ' + b + ' = ' + (qdig * b) + '). Baki ' + cur + ' &minus; ' + (qdig * b) + ' = ' + rm + '.');
      started = true; qd.push(qdig); cur = rm;
    }
    steps.push('Hasil bahagi = <b>' + U.N(q) + '</b>' + (rem ? ', baki = <b>' + rem + '</b>' : ', tiada baki') + '.');
    steps.push('<b>Semak:</b> ' + U.N(q) + ' &times; ' + b + (rem ? ' + ' + rem : '') + ' = ' + U.N(a) + ' &#10003;');
    return { res: q, rem: rem, steps: steps };
  };

  // ---------- SVG ----------
  U.svg = function (w, h, inner, cls) {
    return '<svg class="fig ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  };
  U.clockSVG = function (h, m) {
    var cx = 60, cy = 60, s = '<circle cx="60" cy="60" r="56" fill="#fff" stroke="#6c4bd8" stroke-width="4"/>';
    for (var i = 1; i <= 12; i++) {
      var a = i * Math.PI / 6;
      s += '<text x="' + (cx + 44 * Math.sin(a)).toFixed(1) + '" y="' + (cy - 44 * Math.cos(a) + 4).toFixed(1) + '" font-size="11" font-weight="700" text-anchor="middle" fill="#333">' + i + '</text>';
    }
    for (var k = 0; k < 60; k++) {
      var b = k * Math.PI / 30, r1 = k % 5 === 0 ? 51 : 53;
      s += '<line x1="' + (cx + r1 * Math.sin(b)).toFixed(1) + '" y1="' + (cy - r1 * Math.cos(b)).toFixed(1) + '" x2="' + (cx + 55 * Math.sin(b)).toFixed(1) + '" y2="' + (cy - 55 * Math.cos(b)).toFixed(1) + '" stroke="#888" stroke-width="' + (k % 5 === 0 ? 1.5 : .6) + '"/>';
    }
    var ha = ((h % 12) * 30 + m * 0.5) * Math.PI / 180, ma = m * 6 * Math.PI / 180;
    s += '<line x1="60" y1="60" x2="' + (cx + 26 * Math.sin(ha)).toFixed(1) + '" y2="' + (cy - 26 * Math.cos(ha)).toFixed(1) + '" stroke="#e8453c" stroke-width="5" stroke-linecap="round"/>';
    s += '<line x1="60" y1="60" x2="' + (cx + 40 * Math.sin(ma)).toFixed(1) + '" y2="' + (cy - 40 * Math.cos(ma)).toFixed(1) + '" stroke="#1d6fd8" stroke-width="3" stroke-linecap="round"/>';
    s += '<circle cx="60" cy="60" r="3.5" fill="#333"/>';
    return U.svg(120, 120, s, 'clock');
  };
  U.fracBar = function (n, d, col) {
    col = col || '#ff9f1c'; var w = 240, h = 44, s = '', pw = w / d;
    for (var i = 0; i < d; i++) s += '<rect x="' + (2 + i * (w - 4) / d).toFixed(1) + '" y="2" width="' + ((w - 4) / d).toFixed(1) + '" height="' + (h - 4) + '" fill="' + (i < n ? col : '#fff') + '" stroke="#333" stroke-width="2"/>';
    return U.svg(w, h, s, 'bar');
  };
  U.fracCircle = function (n, d, col) {
    col = col || '#ff9f1c'; var s = '', r = 48, cx = 52, cy = 52;
    if (d === 1) s = '<circle cx="52" cy="52" r="48" fill="' + (n ? col : '#fff') + '" stroke="#333" stroke-width="2"/>';
    else for (var i = 0; i < d; i++) {
      var a0 = i * 2 * Math.PI / d - Math.PI / 2, a1 = (i + 1) * 2 * Math.PI / d - Math.PI / 2;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      s += '<path d="M' + cx + ',' + cy + ' L' + x0.toFixed(1) + ',' + y0.toFixed(1) + ' A' + r + ',' + r + ' 0 0 1 ' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Z" fill="' + (i < n ? col : '#fff') + '" stroke="#333" stroke-width="2"/>';
    }
    return U.svg(104, 104, s, 'circ');
  };

  root.U = U;
  if (typeof module !== 'undefined') module.exports = U;
})(typeof window !== 'undefined' ? window : globalThis);
