/* topics.js - CURRICULUM Tahun 1-6 (DSKP KSSR Semakan 2017): unit -> subtopik -> penjana soalan */
(function (root) {
  var C = {};
  function S(k, n, g) { return { k: k, n: n, g: g }; }
  function U_(t, ico, subs) { return { t: t, ico: ico, subs: subs }; }
  var n = function (o) { return ['add', o]; };

  // ===== TAHUN 1 =====
  C[1] = [
    U_('Nombor hingga 100', '🔢', [
      S('nilai', 'Nilai tempat (puluh dan sa)', [['val', { d: 2 }]]),
      S('sebut', 'Membaca dan menulis nombor', [['words2num', { d: 2 }], ['num2words', { d: 2 }]]),
      S('banding', 'Membanding nombor', [['cmp', { d: 2 }]]),
      S('ganjil', 'Ganjil dan genap', [['oddeven', { max: 100 }]]),
      S('pola', 'Pola nombor', [['pattern', { max: 50 }]])]),
    U_('Tambah hingga 100', '➕', [
      S('tambah', 'Tambah dalam lingkungan 100', [['add', { d: 2, max: 100, nt: 2 }]]),
      S('masalah', 'Masalah tambah', [['story', { ops: '+', d: 2, max: 100 }]])]),
    U_('Tolak hingga 100', '➖', [
      S('tolak', 'Tolak dalam lingkungan 100', [['sub', { d: 2, max: 100 }]]),
      S('masalah', 'Masalah tolak', [['story', { ops: '-', d: 2, max: 100 }]]),
      S('anu', 'Nombor yang hilang', [['anu', { max: 50 }]])]),
    U_('Wang hingga RM100', '💰', [
      S('wang1', 'Mengenal syiling dan wang kertas', [['coins', {}]]),
      S('wangOps', 'Tambah dan tolak wang', [['money', { kinds: ['add', 'sub'], hi: 50 }]])]),
    U_('Masa dan Waktu', '🕒', [
      S('jam', 'Membaca jam', [['clock', {}]]),
      S('masaTukar', 'Hari, minggu dan bulan', [['timeConv', { kinds: ['mh'] }]])]),
    U_('Ukuran dan Sukatan', '📏', [
      S('ukurNon', 'Panjang, jisim dan isi padu (unit bukan piawai)', [['nonstd', {}]])]),
    U_('Ruang', '🔷', [
      S('bentuk2d', 'Bentuk 2D', [['shape2d', { shapes: ['segi tiga', 'segi empat sama', 'segi empat tepat', 'bulatan'] }]]),
      S('bentuk3d', 'Bentuk 3D', [['solid', { solids: ['kubus', 'kuboid', 'silinder', 'kon', 'sfera'] }]])])
  ];

  // ===== TAHUN 2 =====
  C[2] = [
    U_('Nombor hingga 1 000', '🔢', [
      S('nilai', 'Nilai tempat', [['val', { d: 3 }]]),
      S('sebut', 'Membaca dan menulis nombor', [['words2num', { d: 3 }], ['num2words', { d: 3 }]]),
      S('banding', 'Membanding dan menyusun', [['cmp', { d: 3 }]]),
      S('bundar', 'Membundar', [['round', { to: [10, 100], d: 3 }]]),
      S('ganjil', 'Ganjil dan genap', [['oddeven', { max: 1000 }]]),
      S('pola', 'Pola nombor', [['pattern', { max: 200 }]])]),
    U_('Tambah dan Tolak', '➕', [
      S('tambah', 'Tambah hingga 1 000', [['add', { d: 3, max: 1000, nt: 2 }]]),
      S('tolak', 'Tolak hingga 1 000', [['sub', { d: 3, max: 1000 }]]),
      S('masalah', 'Masalah tambah dan tolak', [['story', { ops: '+-', d: 3, max: 1000 }]])]),
    U_('Darab dan Bahagi', '✖️', [
      S('sifir', 'Sifir 2, 3, 4, 5 dan 10', [['sifir', { tables: [2, 3, 4, 5, 10] }]]),
      S('darab', 'Darab', [['mul', { by: ['one'], d: 2, maxb: 5 }]]),
      S('bahagi', 'Bahagi', [['div', { by: ['one'], d: 2, maxb: 5 }]]),
      S('masalah', 'Masalah darab dan bahagi', [['story', { ops: '*/', d: 2, max: 50 }]])]),
    U_('Pecahan dan Perpuluhan', '🍕', [
      S('pecahan', 'Mengenal pecahan', [['fracRead', { dmax: 4 }]]),
      S('pecEq', 'Pecahan setara', [['fracEq', {}]])]),
    U_('Wang hingga RM1 000', '💰', [
      S('wang1', 'Mengenal wang', [['coins', {}]]),
      S('wangOps', 'Tambah dan tolak wang', [['money', { kinds: ['add', 'sub', 'change'], hi: 200 }]])]),
    U_('Masa dan Waktu', '🕒', [
      S('jam', 'Membaca jam', [['clock', {}]]),
      S('masaTukar', 'Menukar unit masa', [['timeConv', { kinds: ['jm', 'mh', 'tb'] }]])]),
    U_('Ukuran dan Sukatan', '📏', [
      S('unit', 'Panjang, jisim dan isi padu cecair', [['unit', { fam: ['len', 'mass', 'vol'], units: ['mcm', 'kgg', 'lml'] }]])]),
    U_('Ruang', '🔷', [
      S('bentuk2d', 'Bentuk 2D', [['shape2d', { shapes: ['segi tiga', 'segi empat sama', 'segi empat tepat', 'bulatan', 'segi lima', 'segi enam'] }]]),
      S('bentuk3d', 'Bentuk 3D', [['solid', { solids: ['kubus', 'kuboid', 'silinder', 'kon', 'sfera', 'prisma segi tiga', 'piramid'] }]])])
  ];

  // ===== TAHUN 3 =====
  C[3] = [
    U_('Nombor hingga 10 000', '🔢', [
      S('nilai', 'Nilai tempat', [['val', { d: 4 }]]),
      S('sebut', 'Membaca dan menulis nombor', [['words2num', { d: 4 }], ['num2words', { d: 4 }]]),
      S('banding', 'Membanding dan menyusun', [['cmp', { d: 4 }]]),
      S('bundar', 'Membundar', [['round', { to: [10, 100, 1000], d: 4 }]]),
      S('pola', 'Pola nombor', [['pattern', { max: 1000 }]])]),
    U_('Operasi Asas', '🧮', [
      S('tambah', 'Tambah', [['add', { d: 4, max: 10000 }]]),
      S('tolak', 'Tolak', [['sub', { d: 4, max: 10000 }]]),
      S('sifir', 'Sifir 6, 7, 8 dan 9', [['sifir', { tables: [6, 7, 8, 9, 2, 3, 4, 5, 10] }]]),
      S('darab', 'Darab', [['mul', { by: ['one', 'p10'], d: 3, maxb: 9 }]]),
      S('bahagi', 'Bahagi', [['div', { by: ['one', 'p10'], d: 3, maxb: 9, rem: true }]]),
      S('gabung', 'Operasi bergabung', [['comb', { kinds: ['as', 'md'] }]]),
      S('anu', 'Nilai yang hilang', [['anu', { max: 200 }]]),
      S('masalah', 'Penyelesaian masalah', [['story', { ops: '+-*/', d: 3, max: 1000 }]])]),
    U_('Pecahan, Perpuluhan dan Peratus', '🍕', [
      S('pecahan', 'Mengenal pecahan', [['fracRead', { dmax: 10 }]]),
      S('pecEq', 'Pecahan setara dan termudah', [['fracEq', {}], ['fracSimp', {}]]),
      S('pecAS', 'Tambah dan tolak pecahan (penyebut sama)', [['fracAS', { same: true }]]),
      S('pecOf', 'Pecahan daripada kuantiti', [['fracOf', {}]]),
      S('perp', 'Mengenal perpuluhan', [['decVal', { dp: 1 }]])]),
    U_('Wang hingga RM10 000', '💰', [
      S('wangOps', 'Operasi wang', [['money', { kinds: ['add', 'sub', 'mul', 'div', 'change'], hi: 1000 }]]),
      S('wangSave', 'Simpanan', [['save', {}]])]),
    U_('Masa dan Waktu', '🕒', [
      S('jam', 'Membaca jam (minit)', [['clock', { lv: 1 }]]),
      S('masaTukar', 'Menukar unit masa', [['timeConv', { kinds: ['jm', 'ms', 'hj', 'mh', 'tb'] }]]),
      S('tempoh', 'Tempoh masa', [['timeSpan', {}]])]),
    U_('Ukuran dan Sukatan', '📏', [
      S('unit', 'Menukar unit', [['unit', { fam: ['len', 'mass', 'vol'] }]]),
      S('ukurOps', 'Operasi dengan ukuran', [['measOp', { fam: ['m', 'kg', 'l'], ops: ['+', '-', '*', '/'] }]])]),
    U_('Ruang', '🔷', [
      S('bentuk2d', 'Bentuk 2D', [['shape2d', {}]]),
      S('bentuk3d', 'Bentuk 3D', [['solid', { prop: true }]]),
      S('perim', 'Perimeter', [['perim', { kinds: ['rect', 'sq'] }]])]),
    U_('Koordinat dan Data', '📊', [
      S('koord', 'Koordinat', [['coord', { max: 6 }]]),
      S('data', 'Pictograf dan carta palang', [['pict', {}], ['bar', {}]])])
  ];

  // ===== TAHUN 4 =====
  C[4] = [
    U_('Nombor hingga 100 000', '🔢', [
      S('nilai', 'Nilai tempat', [['val', { d: 5 }]]),
      S('sebut', 'Membaca dan menulis nombor', [['words2num', { d: 5 }], ['num2words', { d: 5 }]]),
      S('banding', 'Membanding dan menyusun', [['cmp', { d: 5 }]]),
      S('bundar', 'Membundar', [['round', { to: [10, 100, 1000, 10000], d: 5 }]]),
      S('pola', 'Pola nombor', [['pattern', { max: 10000 }]]),
      S('faktor', 'Nombor perdana dan gubahan', [['prime', {}]])]),
    U_('Operasi Asas', '🧮', [
      S('tambah', 'Tambah', [['add', { d: 5, max: 100000 }]]),
      S('tolak', 'Tolak', [['sub', { d: 5, max: 100000 }]]),
      S('darab', 'Darab', [['mul', { by: ['one', 'two', 'p10'], d: 4, maxb: 99, cap: 100000 }]]),
      S('bahagi', 'Bahagi', [['div', { by: ['one', 'two', 'p10'], d: 4, maxb: 99, rem: true, cap: 100000 }]]),
      S('gabung', 'Operasi bergabung', [['comb', { kinds: ['as', 'md', 'mix'] }]]),
      S('anu', 'Nilai yang hilang', [['anu', { max: 1000 }]]),
      S('masalah', 'Penyelesaian masalah', [['story', { ops: '+-*/', d: 4, max: 10000 }]])]),
    U_('Pecahan, Perpuluhan dan Peratus', '🍕', [
      S('pecEq', 'Pecahan setara dan termudah', [['fracEq', {}], ['fracSimp', {}]]),
      S('pecMix', 'Nombor bercampur dan pecahan tak wajar', [['mixImp', {}]]),
      S('pecAS', 'Tambah dan tolak pecahan', [['fracAS', { mixed: true }]]),
      S('pecOf', 'Pecahan daripada kuantiti', [['fracOf', {}]]),
      S('perp', 'Perpuluhan dan nilai tempat', [['decVal', { dp: 2 }]]),
      S('perpAS', 'Tambah dan tolak perpuluhan', [['decAS', { dp: 2 }]]),
      S('tukar', 'Pecahan, perpuluhan dan peratus', [['conv', {}]]),
      S('peratus', 'Peratus daripada kuantiti', [['pct', { kinds: ['of'] }]])]),
    U_('Wang hingga RM1 000 000', '💰', [
      S('wangOps', 'Operasi wang', [['money', { kinds: ['add', 'sub', 'mul', 'div', 'change'], hi: 10000 }]]),
      S('wangSave', 'Simpanan dan pelaburan', [['save', {}]])]),
    U_('Masa dan Waktu', '🕒', [
      S('masaTukar', 'Menukar unit masa', [['timeConv', { kinds: ['jm', 'ms', 'hj', 'mh', 'tb'] }]]),
      S('tempoh', 'Tempoh masa', [['timeSpan', {}]]),
      S('masa24', 'Sistem 12 jam dan 24 jam', [['time24', {}]])]),
    U_('Ukuran dan Sukatan', '📏', [
      S('unit', 'Menukar unit', [['unit', { dec: true }]]),
      S('ukurOps', 'Operasi dengan ukuran', [['measOp', { fam: ['m', 'km', 'kg', 'l'], ops: ['+', '-', '*', '/'] }]]),
      S('ukurMasalah', 'Masalah ukuran', [['measStory', {}]])]),
    U_('Ruang', '🔷', [
      S('perim', 'Perimeter', [['perim', { kinds: ['rect', 'sq', 'L', 'miss'] }]]),
      S('luas', 'Luas', [['area', { kinds: ['rect', 'sq'] }]]),
      S('isipadu', 'Isi padu', [['volume', { kinds: ['cuboid', 'cube', 'liq'] }]])]),
    U_('Koordinat dan Data', '📊', [
      S('koord', 'Koordinat', [['coord', { max: 10 }]]),
      S('data', 'Carta palang dan pictograf', [['pict', {}], ['bar', {}]])])
  ];

  // ===== TAHUN 5 =====
  C[5] = [
    U_('Nombor hingga 1 000 000', '🔢', [
      S('nilai', 'Nilai tempat', [['val', { d: 6 }]]),
      S('sebut', 'Membaca dan menulis nombor', [['words2num', { d: 6 }], ['num2words', { d: 6 }]]),
      S('bundar', 'Membundar', [['round', { to: [10, 100, 1000, 10000, 100000], d: 6 }]]),
      S('pola', 'Pola nombor', [['pattern', { max: 100000 }]]),
      S('faktor', 'Nombor perdana, gubahan dan FSTB/GSTK', [['prime', {}], ['fsg', {}]])]),
    U_('Operasi Asas', '🧮', [
      S('tambah', 'Tambah', [['add', { d: 6, max: 1000000 }]]),
      S('tolak', 'Tolak', [['sub', { d: 6, max: 1000000 }]]),
      S('darab', 'Darab', [['mul', { by: ['one', 'two', 'p10'], d: 5, maxb: 999, cap: 1000000 }]]),
      S('bahagi', 'Bahagi', [['div', { by: ['one', 'two', 'p10'], d: 5, maxb: 99, rem: true, cap: 1000000 }]]),
      S('gabung', 'Operasi bergabung', [['comb', { kinds: ['as', 'md', 'mix', 'br'] }]]),
      S('masalah', 'Penyelesaian masalah', [['story', { ops: '+-*/', d: 5, max: 100000 }]])]),
    U_('Pecahan, Perpuluhan dan Peratus', '🍕', [
      S('pecAS', 'Tambah dan tolak pecahan', [['fracAS', { mixed: true }]]),
      S('pecMul', 'Darab pecahan', [['fracMul', { kinds: ['whole', 'frac', 'mixed'] }]]),
      S('pecOf', 'Pecahan daripada kuantiti', [['fracOf', {}]]),
      S('perpAS', 'Tambah dan tolak perpuluhan', [['decAS', { dp: 3 }]]),
      S('perpMD', 'Darab dan bahagi perpuluhan', [['decMD', { dp: 3 }]]),
      S('perpBundar', 'Membundar perpuluhan', [['decRound', {}]]),
      S('tukar', 'Pecahan, perpuluhan dan peratus', [['conv', {}]]),
      S('peratus', 'Peratus', [['pct', { kinds: ['of', 'part', 'whole'] }]])]),
    U_('Wang', '💰', [
      S('wangOps', 'Operasi wang', [['money', { kinds: ['add', 'sub', 'mul', 'div', 'change'], hi: 100000 }]]),
      S('wangBiz', 'Untung, rugi dan diskaun', [['biz', { kinds: ['profit', 'loss', 'disc'] }]]),
      S('wangSave', 'Simpanan', [['save', {}]])]),
    U_('Masa dan Waktu', '🕒', [
      S('masaTukar', 'Menukar unit masa', [['timeConv', { kinds: ['jm', 'ms', 'hj', 'tb', 'at', 'dt'] }]]),
      S('tempoh', 'Tempoh masa', [['timeSpan', {}]]),
      S('masa24', 'Sistem 24 jam', [['time24', {}]])]),
    U_('Ukuran dan Sukatan', '📏', [
      S('unit', 'Menukar unit', [['unit', { dec: true }]]),
      S('ukurOps', 'Operasi dengan ukuran', [['measOp', { fam: ['m', 'km', 'kg', 'l'], ops: ['+', '-', '*', '/'] }]]),
      S('ukurMasalah', 'Masalah ukuran', [['measStory', {}]])]),
    U_('Ruang', '🔷', [
      S('perim', 'Perimeter', [['perim', { kinds: ['rect', 'sq', 'L', 'miss'] }]]),
      S('luas', 'Luas', [['area', { kinds: ['rect', 'sq', 'L'] }]]),
      S('isipadu', 'Isi padu', [['volume', { kinds: ['cuboid', 'cube', 'liq'] }]])]),
    U_('Koordinat, Nisbah dan Data', '📊', [
      S('koord', 'Koordinat', [['coord', { max: 10 }]]),
      S('nisbah', 'Nisbah dan kadaran', [['ratio', {}]]),
      S('data', 'Pengurusan data', [['pict', {}], ['bar', { mean: true }], ['pie', {}]])])
  ];

  // ===== TAHUN 6 =====
  C[6] = [
    U_('Nombor hingga 10 000 000', '🔢', [
      S('nilai', 'Nilai tempat', [['val', { d: 7 }]]),
      S('sebut', 'Membaca dan menulis nombor', [['words2num', { d: 7 }], ['num2words', { d: 7 }]]),
      S('bundar', 'Membundar', [['round', { to: [10, 100, 1000, 10000, 100000, 1000000], d: 7 }]]),
      S('pola', 'Pola nombor', [['pattern', { max: 1000000 }]]),
      S('faktor', 'Nombor perdana, gubahan, FSTB dan GSTK', [['prime', {}], ['fsg', {}]])]),
    U_('Operasi Asas', '🧮', [
      S('tambah', 'Tambah', [['add', { d: 7, max: 10000000 }]]),
      S('tolak', 'Tolak', [['sub', { d: 7, max: 10000000 }]]),
      S('darab', 'Darab', [['mul', { by: ['one', 'two', 'p10'], d: 5, maxb: 999, cap: 10000000 }]]),
      S('bahagi', 'Bahagi', [['div', { by: ['one', 'two', 'p10'], d: 6, maxb: 999, rem: true, cap: 10000000 }]]),
      S('gabung', 'Operasi bergabung', [['comb', { kinds: ['as', 'md', 'mix', 'br'] }]]),
      S('masalah', 'Penyelesaian masalah', [['story', { ops: '+-*/', d: 6, max: 1000000 }]])]),
    U_('Pecahan, Perpuluhan dan Peratus', '🍕', [
      S('pecAS', 'Tambah dan tolak pecahan', [['fracAS', { mixed: true }]]),
      S('pecMul', 'Darab pecahan', [['fracMul', { kinds: ['whole', 'frac', 'mixed'] }]]),
      S('pecDiv', 'Bahagi pecahan', [['fracDiv', { kinds: ['whole', 'frac', 'wf'] }]]),
      S('perpMD', 'Darab dan bahagi perpuluhan', [['decMD', { dp: 3 }]]),
      S('tukar', 'Pecahan, perpuluhan dan peratus', [['conv', {}]]),
      S('peratus', 'Peratus', [['pct', { kinds: ['of', 'part', 'whole'] }]])]),
    U_('Wang', '💰', [
      S('wangOps', 'Operasi wang', [['money', { kinds: ['add', 'sub', 'mul', 'div', 'change'], hi: 1000000 }]]),
      S('wangBiz', 'Untung, rugi dan diskaun', [['biz', { kinds: ['profit', 'loss', 'disc'] }]]),
      S('wangSave', 'Simpanan dan pelaburan', [['save', {}]])]),
    U_('Masa dan Waktu', '🕒', [
      S('masaTukar', 'Menukar unit masa', [['timeConv', { kinds: ['jm', 'ms', 'hj', 'tb', 'at', 'dt'] }]]),
      S('tempoh', 'Tempoh masa', [['timeSpan', {}]]),
      S('zon', 'Zon masa', [['tz', {}]])]),
    U_('Ukuran dan Sukatan', '📏', [
      S('unit', 'Menukar unit', [['unit', { dec: true }]]),
      S('ukurOps', 'Operasi dengan ukuran', [['measOp', { fam: ['m', 'km', 'kg', 'l'], ops: ['+', '-', '*', '/'] }]]),
      S('ukurMasalah', 'Masalah ukuran', [['measStory', {}]])]),
    U_('Ruang', '🔷', [
      S('sudut', 'Sudut dan poligon', [['angle', {}]]),
      S('luas', 'Luas', [['area', { kinds: ['rect', 'sq', 'tri', 'L'] }]]),
      S('isipadu', 'Isi padu', [['volume', { kinds: ['cuboid', 'cube', 'liq'] }]]),
      S('bulatan', 'Bulatan', [['circle', {}]])]),
    U_('Koordinat, Nisbah dan Kadaran', '📍', [
      S('koord', 'Koordinat', [['coord', { max: 10 }]]),
      S('nisbah', 'Nisbah dan kadaran', [['ratio', {}]])]),
    U_('Pengurusan Data', '📊', [
      S('data', 'Carta dan data', [['pict', {}], ['bar', { mean: true }]]),
      S('pie', 'Carta pai', [['pie', {}]]),
      S('stats', 'Min, median, mod dan julat', [['stats', {}]])])
  ];

  // beri id unik dan sambung ke LESSONS
  for (var y = 1; y <= 6; y++) {
    C[y].forEach(function (u, ui) {
      u.i = ui;
      u.subs.forEach(function (s, si) { s.id = 't' + y + 'u' + ui + 's' + si; s.y = y; s.ui = ui; s.unit = u.t; });
    });
  }
  C.find = function (id) {
    var m = /^t(\d)u(\d+)s(\d+)$/.exec(id); if (!m) return null; var u = C[+m[1]][+m[2]]; return u && u.subs[+m[3]] || null;
  };
  C.all = function (y) { var a = []; C[y].forEach(function (u) { u.subs.forEach(function (s) { a.push(s); }); }); return a; };
  root.CURRICULUM = C;
})(typeof window !== 'undefined' ? window : globalThis);
