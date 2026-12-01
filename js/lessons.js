/* lessons.js - penerangan setiap topik (bahasa mudah untuk murid) */
(function (root) {
  var L = {};
  function add(k, t, kon, lang, tip, silap, vis) { L[k] = { k: k, t: t, kon: kon, lang: lang, tip: tip, silap: silap, vis: vis || '' }; }

  // ---------- NOMBOR ----------
  add('nilai', 'Nilai Tempat dan Nilai Digit',
    'Setiap digit dalam sesuatu nombor ada <b>"rumah"</b> sendiri, dipanggil <b>nilai tempat</b>: sa, puluh, ratus, ribu dan seterusnya. Digit yang sama boleh bernilai berbeza bergantung pada rumahnya. Dalam nombor 352, digit 5 tinggal di rumah <b>puluh</b>, jadi nilainya 50, bukan 5.',
    ['Tulis nombor dalam jadual nilai tempat (dari kanan: sa, puluh, ratus, ribu ...).', 'Cari rumah (lajur) bagi digit yang ditanya.', 'Nilai digit = digit &times; nilai lajur (sa = 1, puluh = 10, ratus = 100, ribu = 1 000).', 'Tulis jawapan dengan bilangan sifar yang betul.'],
    'Bilang berapa angka di sebelah <b>kanan</b> digit itu. Itulah bilangan sifar yang perlu diletak. Digit 5 dalam 457 ada 1 angka di kanannya, jadi nilainya 50.',
    'Menulis nilai digit sebagai digit sahaja (5, bukan 50). Atau mengira digit di lajur yang salah.', 'pv');
  add('sebut', 'Membaca dan Menulis Nombor',
    'Untuk membaca nombor besar, bahagikan nombor kepada <b>kumpulan tiga digit</b> dari kanan. Baca kumpulan paling kiri dahulu dan sebut nama kumpulan itu (ribu atau juta), kemudian baca kumpulan seterusnya.',
    ['Beri ruang selepas setiap tiga digit dari kanan. Contoh: 45&nbsp;306 ialah kumpulan "45" dan "306".', 'Baca kumpulan kiri dan tambah nama kumpulan: "empat puluh lima <b>ribu</b>".', 'Baca kumpulan kanan: "tiga ratus enam".', 'Untuk menulis dalam angka, pecahkan ayat kepada bahagian-bahagian dan letak <b>0</b> bagi tempat yang tidak disebut.'],
    'Perkataan "sifar" tidak disebut dalam nombor. "Tiga ribu lima" bermaksud 3&nbsp;005: lajur ratus dan puluh kosong, jadi isi dengan 0.',
    'Terlupa menulis sifar. "Dua ribu tujuh" ditulis 207 (salah). Yang betul ialah 2&nbsp;007.', 'pv');
  add('banding', 'Membanding dan Menyusun Nombor',
    'Untuk membandingkan nombor, mulakan dari digit paling <b>kiri</b> kerana nilainya paling besar. Nombor yang mempunyai lebih banyak digit adalah lebih besar. Jika digit kiri sama, bandingkan digit seterusnya.',
    ['Bilang bilangan digit. Lebih banyak digit bermakna lebih besar.', 'Jika bilangan digit sama, bandingkan digit paling kiri.', 'Jika sama, bandingkan digit kedua, kemudian ketiga, dan seterusnya.', 'Susun dari kecil ke besar (menaik) atau besar ke kecil (menurun).'],
    'Seperti perlumbaan: pelari di hadapan (digit kiri) menentukan pemenang. Hanya jika seri, lihat pelari di belakangnya.',
    'Membandingkan digit paling kanan dahulu. Contoh: 3&nbsp;951 dengan 3&nbsp;960, bandingkan 5 dengan 6 dahulu.');
  add('ganjil', 'Nombor Ganjil dan Genap',
    'Nombor <b>genap</b> boleh dibahagi sama rata kepada dua kumpulan tanpa baki. Nombor <b>ganjil</b> tinggal satu baki. Untuk tahu, lihat <b>angka terakhir</b> sahaja.',
    ['Lihat angka paling kanan.', 'Jika 0, 2, 4, 6 atau 8, nombor itu <b>genap</b>.', 'Jika 1, 3, 5, 7 atau 9, nombor itu <b>ganjil</b>.'],
    'Genap: 2, 4, 6, 8, 10 (berpasangan). Ganjil: 1, 3, 5, 7, 9 (ada seorang tak berpasangan).',
    'Melihat angka pertama dan bukan angka terakhir.');
  add('bundar', 'Membundar Nombor',
    'Membundar ialah menukar nombor kepada nombor yang <b>hampir</b> dan lebih mudah, seperti puluh, ratus atau ribu terdekat. Kita lihat digit tepat di sebelah kanan lajur yang diminta.',
    ['Tentukan lajur yang diminta (puluh, ratus, ribu ...).', 'Lihat digit tepat di sebelah <b>kanannya</b>.', 'Jika digit itu <b>5, 6, 7, 8, 9</b>, naikkan digit lajur itu sebanyak 1.', 'Jika digit itu <b>0, 1, 2, 3, 4</b>, digit lajur itu kekal.', 'Tukar semua digit di sebelah kanan menjadi sifar.'],
    'Ingat: <b>"Lima ke atas, naik. Empat ke bawah, kekal."</b>',
    'Melihat digit yang salah. Hanya digit yang <b>betul-betul bersebelahan</b> di kanan yang menentukan.');
  add('pola', 'Pola Nombor',
    'Pola nombor ialah susunan nombor yang mengikut <b>peraturan tetap</b>, contohnya tambah 5 setiap kali atau didarab 2 setiap kali. Cari peraturan itu dahulu, kemudian gunakannya.',
    ['Pilih dua nombor yang bersebelahan.', 'Tolak nombor kecil daripada nombor besar untuk dapat <b>beza</b>.', 'Jika beza sentiasa sama, polanya ialah tambah atau tolak beza itu.', 'Jika nombor sentiasa didarab, bahagi dua nombor berturutan untuk dapat pendarab.', 'Gunakan peraturan itu untuk mencari nombor yang hilang, dan semak.'],
    'Cuba beberapa pasangan nombor. Jika beza sama bagi semua, anda sudah jumpa polanya.',
    'Hanya melihat satu pasangan. Pola mesti benar untuk semua pasangan.');
  add('faktor', 'Faktor, Gandaan dan Nombor Perdana',
    '<b>Faktor</b> ialah nombor yang boleh membahagi sesuatu nombor dengan tepat. <b>Gandaan</b> ialah hasil darab nombor itu dengan 1, 2, 3, ... <b>Nombor perdana</b> hanya ada dua faktor (1 dan dirinya sendiri), manakala nombor <b>gubahan</b> ada lebih daripada dua faktor.',
    ['Faktor: cari pasangan darab. 12 = 1&times;12 = 2&times;6 = 3&times;4, jadi faktor 12 ialah 1, 2, 3, 4, 6, 12.', 'Gandaan: ikut sifir. Gandaan 4 ialah 4, 8, 12, 16 ...', '<b>FSTB</b>: senaraikan faktor kedua-dua nombor, pilih yang sama dan <b>terbesar</b>.', '<b>GSTK</b>: senaraikan gandaan kedua-dua nombor, pilih yang sama dan <b>terkecil</b>.', 'Perdana: tepat dua faktor.'],
    '1 bukan nombor perdana dan bukan gubahan. 2 ialah satu-satunya nombor perdana yang genap.',
    'Menyangka 1 ialah nombor perdana. Atau mengelirukan FSTB (faktor, terbesar) dengan GSTK (gandaan, terkecil).');

  // ---------- OPERASI ----------
  add('tambah', 'Tambah',
    'Tambah ialah <b>menggabungkan</b> dua atau lebih kumpulan untuk mendapat jumlah. Susun nombor <b>menegak</b> supaya sa di bawah sa, puluh di bawah puluh. Kira dari <b>kanan ke kiri</b>. Jika jumlah satu lajur 10 atau lebih, kita <b>kumpul semula</b>: tulis digit sa dan bawa digit puluh ke lajur sebelah.',
    ['Susun nombor menegak mengikut nilai tempat.', 'Tambah lajur sa. Tulis digit sa jawapan.', 'Jika jumlah 10 atau lebih, <b>kumpul semula</b>: bawa 1 ke lajur puluh.', 'Tambah lajur puluh bersama angka yang dibawa. Ulang untuk lajur seterusnya.', 'Semak dengan menolak salah satu nombor daripada jumlah.'],
    'Bayangkan 10 biji guli (sa) boleh ditukar menjadi 1 bungkus (puluh). Itulah kumpul semula.',
    'Terlupa menambah angka yang dibawa, atau tidak menyusun lajur dengan betul.');
  add('tolak', 'Tolak',
    'Tolak ialah <b>mengambil sebahagian</b> daripada satu kumpulan atau mencari <b>beza</b>. Susun menegak dengan nombor besar di atas. Kira dari kanan. Jika digit atas lebih kecil daripada digit bawah, <b>pinjam</b> 1 dari lajur sebelah kiri: 1 puluh menjadi 10 sa.',
    ['Susun menegak, nombor yang lebih besar di atas.', 'Tolak lajur sa. Jika digit atas lebih kecil, <b>pinjam</b> 1 dari lajur puluh.', 'Lajur yang dipinjam berkurang 1.', 'Teruskan ke lajur seterusnya.', 'Semak dengan menambah jawapan dan nombor yang ditolak.'],
    'Jika digit atas ialah 0 dan perlu pinjam, pinjam dari lajur seterusnya yang bukan 0. Lajur 0 menjadi 9 (contoh 5&nbsp;003 &minus; 1&nbsp;275).',
    'Menolak digit kecil daripada digit besar walaupun digit besar berada di bawah. Digit atas <b>sentiasa</b> ditolak dengan digit bawah.');
  add('darab', 'Darab',
    'Darab ialah <b>tambah berulang</b> yang pantas. 4 &times; 3 bermaksud 3 kumpulan 4 (4 + 4 + 4). Untuk nombor besar, darab setiap digit dari kanan dan <b>kumpul semula</b>. Untuk darab dengan 10, 100 dan 1&nbsp;000, tambah 1, 2 dan 3 sifar di belakang.',
    ['Darab digit sa dengan pendarab. Tulis digit sa, bawa digit puluh.', 'Darab digit puluh dan tambah angka yang dibawa.', 'Ulang sehingga semua digit selesai.', 'Jika pendarab dua digit, darab dengan digit sa dahulu, kemudian dengan digit puluh (tambah satu sifar), lalu <b>tambah</b> kedua-dua hasil.', 'Semak dengan bahagi.'],
    'Darab 10: tambah 1 sifar. Darab 100: tambah 2 sifar. Darab 1&nbsp;000: tambah 3 sifar.',
    'Terlupa tambah angka kumpul semula. Atau terlupa meletakkan sifar apabila mendarab dengan digit puluh.');
  add('bahagi', 'Bahagi',
    'Bahagi ialah <b>mengagih sama banyak</b> atau mencari berapa kumpulan. Ia songsangan darab. Gunakan <b>bahagi panjang</b> dengan langkah <b>B-D-T-T</b>: <b>B</b>ahagi, <b>D</b>arab, <b>T</b>olak, <b>T</b>urunkan.',
    ['<b>B</b>ahagi: bahagikan digit kiri dengan pembahagi.', '<b>D</b>arab: darab hasil bahagi dengan pembahagi.', '<b>T</b>olak: tolak hasil darab daripada nombor asal untuk dapat baki.', '<b>T</b>urunkan: turunkan digit seterusnya dan ulang.', 'Baki mesti <b>kurang</b> daripada pembahagi. Semak: hasil bahagi &times; pembahagi + baki = nombor asal.'],
    'Bahagi 10, 100, 1&nbsp;000: buang 1, 2, 3 sifar dari belakang (jika nombor itu berakhir dengan sifar).',
    'Lupa menulis 0 dalam hasil bahagi apabila nombor yang diturunkan terlalu kecil untuk dibahagi.');
  add('sifir', 'Sifir (Fakta Darab dan Bahagi)',
    'Sifir ialah jadual darab. Sifir 5 hanyalah <b>melompat 5</b> setiap kali: 5, 10, 15, 20... Jika anda hafal sifir, darab dan bahagi menjadi sangat mudah. Bahagi pula ialah songsangan sifir: 35 &divide; 5 bermaksud "5 darab berapa sama dengan 35?".',
    ['Bilang melompat mengikut sifir yang diminta.', 'Untuk bahagi, tanya: "Pembahagi darab berapa = nombor ini?"', 'Hafal sifir sedikit demi sedikit setiap hari (bahagian Sifir dalam laman ini).'],
    'Sifir 9: jumlah digit hasil darab sentiasa 9 (9&times;4 = 36, 3 + 6 = 9). Sifir 10: tambah satu sifar.',
    'Mengelirukan sifir yang hampir sama, seperti 6&times;7 dengan 6&times;8. Ulang kuiz kilat setiap hari.');
  add('gabung', 'Operasi Bergabung',
    'Apabila ada lebih daripada satu operasi dalam satu ayat matematik, kita mesti ikut <b>urutan</b>: (1) kira dalam <b>kurungan</b>, (2) <b>darab dan bahagi</b> (kiri ke kanan), (3) <b>tambah dan tolak</b> (kiri ke kanan).',
    ['Garis bawah operasi yang perlu dibuat dahulu.', 'Kira dalam kurungan.', 'Kira darab dan bahagi dari kiri ke kanan.', 'Akhir sekali tambah dan tolak dari kiri ke kanan.', 'Tulis semula ayat matematik selepas setiap langkah supaya tidak tersilap.'],
    'Singkatan: <b>K-D-B-T-T</b> (Kurungan, Darab/Bahagi, Tambah/Tolak). 3 + 4 &times; 2 = 3 + 8 = 11, bukan 14.',
    'Mengira dari kiri ke kanan sahaja tanpa memberi keutamaan kepada darab/bahagi.');
  add('anu', 'Mencari Nilai yang Hilang (Anu)',
    'Kadangkala satu nombor dalam ayat matematik hilang (ditanda dengan kotak atau huruf). Untuk mencarinya, gunakan <b>operasi songsang</b>: songsang tambah ialah tolak, songsang darab ialah bahagi.',
    ['Kenal pasti operasi dalam ayat matematik.', 'Pindahkan nombor yang diketahui ke sebelah lagi dengan operasi songsang.', 'Jika ada dua langkah, songsangkan dari <b>belakang ke depan</b>.', 'Semak dengan memasukkan jawapan ke dalam ayat asal.'],
    'Fikir seperti kotak ajaib: apa yang masuk dalam kotak supaya ayat matematik itu benar?',
    'Menggunakan operasi yang sama (bukan songsangnya). Contoh: ? + 5 = 12, jawapan 17 (salah). Yang betul ialah 12 &minus; 5 = 7.');
  add('masalah', 'Penyelesaian Masalah (Soalan Cerita)',
    'Soalan cerita boleh diselesaikan dengan langkah <b>Polya</b>: <b>Faham</b> soalan, <b>Rancang</b> operasi, <b>Selesai</b> pengiraan dan <b>Semak</b> jawapan. Kata kunci membantu memilih operasi.',
    ['<b>Faham</b>: tulis apa yang <b>diberi</b> dan apa yang <b>dicari</b>.', '<b>Rancang</b>: pilih operasi. <b>Jumlah, semua, bersama</b> &rarr; tambah. <b>Baki, tinggal, beza, lebih</b> &rarr; tolak. <b>Setiap, kumpulan sama banyak</b> &rarr; darab. <b>Diagih sama banyak</b> &rarr; bahagi.', '<b>Selesai</b>: tulis ayat matematik dan kira satu langkah demi satu langkah.', '<b>Semak</b>: adakah jawapan masuk akal? Guna operasi songsang.', 'Tulis jawapan dengan <b>unit</b> (biji, RM, cm ...).'],
    'Lukis gambar rajah atau garis nombor ringkas untuk membantu anda faham cerita.',
    'Terus mengira tanpa membaca soalan sepenuhnya. Atau lupa menulis unit pada jawapan.');

  // ---------- PECAHAN ----------
  add('pecahan', 'Pecahan: Mengenal dan Mewakilkan',
    'Pecahan menunjukkan <b>sebahagian daripada satu keseluruhan</b> yang dibahagi kepada bahagian <b>sama besar</b>. Nombor bawah (<b>penyebut</b>) ialah jumlah bahagian yang sama. Nombor atas (<b>pengangka</b>) ialah bahagian yang kita ambil atau lorek.',
    ['Kira semua bahagian yang <b>sama besar</b> &rarr; ini penyebut.', 'Kira bahagian yang berlorek &rarr; ini pengangka.', 'Tulis pengangka di atas, penyebut di bawah.', 'Jika pengangka lebih besar daripada penyebut, ia <b>pecahan tak wajar</b> (lebih daripada 1 keseluruhan).'],
    'Bayangkan sebiji piza: penyebut ialah jumlah keratan, pengangka ialah keratan yang anda makan.',
    'Mengira bahagian yang tidak sama besar sebagai penyebut. Semua bahagian mesti sama besar.', 'frac');
  add('pecEq', 'Pecahan Setara dan Bentuk Termudah',
    '<b>Pecahan setara</b> ialah pecahan yang kelihatan berbeza tetapi bernilai sama, contohnya &frac12; = <sup>2</sup>&frasl;<sub>4</sub>. Kita dapat dengan mendarab atau membahagi pengangka dan penyebut dengan nombor yang <b>sama</b>. Bentuk <b>termudah</b> ialah pecahan yang tidak boleh dibahagi lagi.',
    ['Setara: darab (atau bahagi) pengangka dan penyebut dengan <b>nombor yang sama</b>.', 'Termudah: cari faktor sepunya terbesar bagi pengangka dan penyebut.', 'Bahagi kedua-duanya dengan faktor itu.', 'Semak: tiada nombor lain (selain 1) yang boleh membahagi kedua-duanya.'],
    'Apa sahaja yang anda buat pada nombor atas, buat juga pada nombor bawah.',
    'Hanya mendarab atau membahagi penyebut sahaja (nilai pecahan berubah).');
  add('pecBanding', 'Membanding Pecahan',
    'Untuk membandingkan pecahan, <b>samakan penyebut</b> dahulu. Selepas itu, pecahan yang pengangkanya lebih besar adalah lebih besar. Jika pengangka sama, pecahan dengan penyebut <b>lebih kecil</b> adalah lebih besar.',
    ['Cari penyebut sepunya (GSTK bagi kedua-dua penyebut).', 'Tukar kedua-dua pecahan kepada penyebut itu.', 'Bandingkan pengangka.'],
    'Penyebut besar bermakna keratan lebih kecil. &frac12; piza lebih besar daripada &frac18; piza.',
    'Menyangka penyebut lebih besar bermakna pecahan lebih besar.', 'frac');
  add('pecAS', 'Tambah dan Tolak Pecahan',
    'Hanya pecahan yang mempunyai <b>penyebut sama</b> boleh ditambah atau ditolak terus. Jika penyebut berbeza, <b>samakan</b> dahulu. Apabila menambah atau menolak, hanya <b>pengangka</b> berubah, penyebut kekal.',
    ['Jika perlu, tukar nombor bercampur kepada pecahan tak wajar.', 'Samakan penyebut menggunakan GSTK.', 'Tambah atau tolak pengangka sahaja. Penyebut kekal.', 'Permudahkan hasil dan tukar kepada nombor bercampur jika tak wajar.'],
    '&frac14; + &frac14; = <sup>2</sup>&frasl;<sub>4</sub>, bukan <sup>2</sup>&frasl;<sub>8</sub>. Penyebut tidak ditambah!',
    'Menambah penyebut sekali dengan pengangka (<sup>1</sup>&frasl;<sub>3</sub> + <sup>1</sup>&frasl;<sub>3</sub> = <sup>2</sup>&frasl;<sub>6</sub> adalah salah).');
  add('pecMul', 'Darab Pecahan',
    'Mendarab pecahan lebih mudah daripada menambah: darab <b>pengangka dengan pengangka</b> dan <b>penyebut dengan penyebut</b>. Nombor bulat boleh ditulis sebagai pecahan dengan penyebut 1. Permudahkan jawapan di akhir.',
    ['Tukar nombor bulat atau nombor bercampur kepada pecahan.', 'Darab pengangka dengan pengangka.', 'Darab penyebut dengan penyebut.', 'Permudahkan, dan tukar kepada nombor bercampur jika perlu.'],
    '"Daripada" dalam soalan pecahan bermaksud <b>darab</b>. &frac12; daripada 8 = &frac12; &times; 8 = 4.',
    'Menyamakan penyebut sebelum mendarab (tidak perlu).');
  add('pecDiv', 'Bahagi Pecahan',
    'Untuk membahagi dengan pecahan, tukar &divide; menjadi &times; dan <b>terbalikkan</b> pecahan kedua (tukar tempat pengangka dengan penyebut).',
    ['Tulis semula: pecahan pertama kekal.', 'Tukar &divide; kepada &times;.', 'Terbalikkan pecahan kedua.', 'Darab seperti biasa dan permudahkan.'],
    '"Kekal, Tukar, Terbalik" (KTT).',
    'Terbalikkan pecahan pertama, bukannya pecahan kedua.');
  add('pecOf', 'Pecahan daripada Kuantiti',
    'Untuk mencari pecahan daripada suatu kuantiti: <b>bahagi</b> kuantiti dengan <b>penyebut</b> untuk dapat 1 bahagian, kemudian <b>darab</b> dengan <b>pengangka</b>.',
    ['Bahagi jumlah dengan penyebut &rarr; nilai 1 bahagian.', 'Darab dengan pengangka &rarr; nilai bahagian yang dimaksudkan.', 'Untuk "baki", tolak daripada jumlah atau guna 1 &minus; pecahan itu.'],
    '<sup>3</sup>&frasl;<sub>4</sub> daripada 20: 20 &divide; 4 = 5, kemudian 5 &times; 3 = 15.',
    'Mendarab dengan penyebut dan bukannya membahagi.');
  add('pecMix', 'Nombor Bercampur dan Pecahan Tak Wajar',
    '<b>Nombor bercampur</b> terdiri daripada nombor bulat dan pecahan (cth. 2&frac14;). <b>Pecahan tak wajar</b> mempunyai pengangka lebih besar daripada penyebut (cth. <sup>9</sup>&frasl;<sub>4</sub>). Kedua-duanya boleh ditukar antara satu sama lain.',
    ['Bercampur &rarr; tak wajar: nombor bulat &times; penyebut + pengangka, atas penyebut sama.', 'Tak wajar &rarr; bercampur: bahagi pengangka dengan penyebut. Hasil bahagi = nombor bulat, baki = pengangka.'],
    '2&frac14;: 2 &times; 4 = 8, 8 + 1 = 9, jadi <sup>9</sup>&frasl;<sub>4</sub>.',
    'Lupa menambah pengangka selepas mendarab nombor bulat dengan penyebut.', 'frac');

  // ---------- PERPULUHAN / PERATUS ----------
  add('perp', 'Nilai Tempat Perpuluhan',
    'Titik perpuluhan memisahkan nombor bulat dengan bahagian yang lebih kecil daripada 1. Di sebelah kanan titik: <b>persepuluh</b> (0.1), <b>perseratus</b> (0.01) dan <b>perseribu</b> (0.001).',
    ['Cari titik perpuluhan.', 'Digit pertama selepas titik ialah persepuluh, kedua perseratus, ketiga perseribu.', 'Nilai digit = digit &divide; 10, 100 atau 1&nbsp;000 mengikut tempatnya.'],
    '0.3 dibaca "sifar perpuluhan tiga" dan bermaksud 3 persepuluh, iaitu <sup>3</sup>&frasl;<sub>10</sub>.',
    'Mengira digit selepas titik seolah-olah ia ratus atau puluh.', 'pv');
  add('perpAS', 'Tambah dan Tolak Perpuluhan',
    'Menambah dan menolak perpuluhan sama seperti nombor bulat, tetapi titik perpuluhan mesti <b>sebaris menegak</b>. Tambah sifar di hujung jika tempat perpuluhan tidak sama.',
    ['Susun nombor supaya titik perpuluhan sebaris.', 'Tambah sifar di hujung supaya tempat perpuluhan sama (7.5 = 7.50).', 'Tambah atau tolak seperti nombor bulat.', 'Letak titik perpuluhan di bawah titik-titik tadi.'],
    'Wang ialah perpuluhan: RM5.50 &plusmn; RM2.25, titik sebaris dan sen di bawah sen.',
    'Menyusun nombor dari kanan tanpa melihat titik perpuluhan.');
  add('perpMD', 'Darab dan Bahagi Perpuluhan',
    'Mendarab dengan 10, 100 atau 1&nbsp;000 hanya <b>menganjakkan titik perpuluhan ke kanan</b>. Membahagi dengan 10, 100 atau 1&nbsp;000 menganjakkan titik ke <b>kiri</b>. Untuk darab atau bahagi dengan nombor bulat, abaikan titik, kira, kemudian letak titik semula.',
    ['&times; 10 / 100 / 1&nbsp;000: titik ke kanan 1 / 2 / 3 tempat.', '&divide; 10 / 100 / 1&nbsp;000: titik ke kiri 1 / 2 / 3 tempat.', 'Darab dengan satu digit: buang titik, darab, letak titik dengan bilangan tempat perpuluhan sama.', 'Bahagi dengan satu digit: bahagi seperti biasa, titik hasil di atas titik asal.'],
    'Jika tempat tidak cukup semasa anjak titik, tambah sifar.',
    'Menganjak titik ke arah yang salah.');
  add('perpBundar', 'Membundar Perpuluhan',
    'Membundar perpuluhan menggunakan peraturan yang sama dengan nombor bulat. Lihat digit <b>selepas</b> tempat perpuluhan yang diminta.',
    ['Kira tempat perpuluhan yang diminta.', 'Lihat digit seterusnya. 5 ke atas &rarr; naik. 4 ke bawah &rarr; kekal.', 'Buang digit selepasnya.'],
    '3.456 kepada 2 tempat perpuluhan: digit seterusnya 6, jadi 3.46.',
    'Menaikkan digit apabila digit seterusnya hanya 4 atau kurang.');
  add('tukar', 'Pecahan, Perpuluhan dan Peratus',
    'Pecahan, perpuluhan dan peratus ialah tiga cara menulis <b>nilai yang sama</b>. Peratus bermaksud "<b>per 100</b>". 50% = <sup>50</sup>&frasl;<sub>100</sub> = 0.5 = &frac12;.',
    ['Pecahan &rarr; peratus: jadikan penyebut 100, atau darab dengan 100%.', 'Peratus &rarr; perpuluhan: bahagi dengan 100 (titik ke kiri 2 tempat).', 'Perpuluhan &rarr; peratus: darab dengan 100 (titik ke kanan 2 tempat).', 'Peratus &rarr; pecahan: letak atas 100 dan permudahkan.'],
    'Hafal: 50% = &frac12;, 25% = &frac14;, 75% = &frac34;, 10% = <sup>1</sup>&frasl;<sub>10</sub>, 20% = &frac15;.',
    'Menulis 0.5 sebagai 5% (sepatutnya 50%).');
  add('peratus', 'Peratus daripada Kuantiti',
    'Untuk mencari peratus daripada suatu kuantiti, tukar peratus kepada pecahan per 100, kemudian darab dengan kuantiti. Untuk mencari peratus sesuatu bahagian: <b>bahagian &divide; jumlah &times; 100</b>.',
    ['P% daripada N: bahagi N dengan 100, kemudian darab dengan P.', 'Peratus markah: markah &divide; jumlah markah &times; 100%.', 'Mencari jumlah: jika P% ialah X, maka 1% = X &divide; P, dan 100% = (X &divide; P) &times; 100.'],
    '10% = bahagi 10. 50% = separuh. 25% = suku. Guna untuk anggaran pantas.',
    'Lupa membahagi dengan 100.');

  // ---------- WANG ----------
  add('wang1', 'Mengenal Wang',
    'Wang Malaysia terdiri daripada <b>sen</b> (syiling) dan <b>ringgit</b> (wang kertas). 100 sen = RM1. Untuk mengira jumlah wang, darab bilangan keping dengan nilainya dan tambahkan.',
    ['Kenal nilai setiap syiling dan wang kertas.', 'Darab bilangan keping dengan nilainya.', 'Tambah semua jumlah.', '100 sen = RM1. Tukar sen kepada ringgit bila perlu.'],
    'Susun wang kertas besar dahulu, kemudian syiling, supaya mudah dikira.',
    'Mencampur sen dan ringgit tanpa menukar unit.');
  add('wangOps', 'Operasi Wang',
    'Wang ditulis seperti perpuluhan: RM12.50. Apabila menambah dan menolak, <b>titik perpuluhan mesti sebaris</b>. Baki wang = wang yang dibayar tolak jumlah harga.',
    ['Tulis semua wang dengan 2 tempat perpuluhan (RM5 = RM5.00).', 'Susun titik perpuluhan menegak.', 'Tambah atau tolak seperti nombor bulat.', 'Baki = wang dibayar &minus; jumlah harga.'],
    'Untuk darab: harga satu &times; bilangan. Untuk bahagi: jumlah &divide; bilangan orang.',
    'Menyusun sen dengan ringgit (titik perpuluhan tidak sebaris).');
  add('wangBiz', 'Untung, Rugi dan Diskaun',
    '<b>Untung</b> ialah apabila harga jual lebih tinggi daripada harga kos. <b>Rugi</b> ialah apabila harga jual lebih rendah. <b>Diskaun</b> ialah potongan harga.',
    ['Untung = harga jual &minus; harga kos.', 'Rugi = harga kos &minus; harga jual.', 'Diskaun = peratus diskaun &times; harga asal.', 'Harga bayar = harga asal &minus; diskaun.'],
    'Kos = modal. Jual = apa yang pelanggan bayar. Untung jika jual lebih besar.',
    'Menolak dengan susunan terbalik (kos tolak jual bagi untung).');
  add('wangSave', 'Simpanan',
    'Menyimpan wang sedikit demi sedikit menjadi banyak. Jumlah simpanan = simpanan setiap kali &times; bilangan kali. Untuk tahu berapa lama, bahagi sasaran dengan simpanan setiap kali.',
    ['Simpanan seminggu &times; bilangan minggu = jumlah.', 'Sasaran &divide; simpanan seminggu = bilangan minggu.', 'Jika ada baki, perlu satu minggu lagi (bundarkan ke atas).'],
    'Menyimpan RM2 sehari bermakna RM14 seminggu.',
    'Membundarkan ke bawah apabila ada baki (simpanan belum cukup).');

  // ---------- MASA ----------
  add('jam', 'Membaca Jam',
    'Jam mempunyai dua jarum. <b>Jarum pendek</b> menunjukkan <b>jam</b>. <b>Jarum panjang</b> menunjukkan <b>minit</b>. Setiap nombor pada jam bernilai <b>5 minit</b>. 1 jam = 60 minit.',
    ['Lihat jarum pendek: ia menunjuk nombor jam (atau antara dua nombor).', 'Lihat jarum panjang: nombor &times; 5 = minit.', 'Jarum panjang di 12 = tepat. Di 6 = 30 minit (separuh jam). Di 3 = 15 minit. Di 9 = 45 minit.', 'Tulis jam dahulu, kemudian minit: 3:45.'],
    'Jarum panjang di 6 ialah "separuh jam". Jarum di 3 dan 9 ialah "suku jam".',
    'Menyangka jarum pendek ialah minit. Atau lupa mendarab nombor dengan 5.', 'clock');
  add('masaTukar', 'Menukar Unit Masa',
    'Unit masa ada hubungan tetap: 1 minit = 60 saat, 1 jam = 60 minit, 1 hari = 24 jam, 1 minggu = 7 hari, 1 tahun = 12 bulan, 1 dekad = 10 tahun, 1 abad = 100 tahun. <b>Besar ke kecil: darab. Kecil ke besar: bahagi.</b>',
    ['Ketahui hubungan antara dua unit.', 'Besar &rarr; kecil: <b>darab</b>.', 'Kecil &rarr; besar: <b>bahagi</b>; baki ialah unit kecil.'],
    'Fikir: 1 jam ada banyak minit, jadi jam ke minit = darab (nombor jadi lebih besar).',
    'Membahagi apabila patut mendarab.');
  add('tempoh', 'Tempoh Masa',
    'Tempoh masa ialah <b>berapa lama</b> sesuatu berlangsung. Tempoh = waktu tamat &minus; waktu mula. Garis nombor membantu: lompat dari waktu mula ke jam penuh, kemudian ke waktu tamat.',
    ['Tulis waktu mula dan waktu tamat.', 'Lompat ke jam penuh yang terdekat (kira minit).', 'Lompat jam penuh seterusnya.', 'Tambah minit baki. Tukar ke jam dan minit.'],
    'Untuk mencari waktu tamat, tambah tempoh pada waktu mula. Jika minit 60 atau lebih, jam bertambah 1.',
    'Menolak minit seperti nombor biasa (60 minit = 1 jam, bukan 100).');
  add('masa24', 'Sistem 12 Jam dan 24 Jam',
    'Sistem 12 jam menggunakan pagi dan petang. Sistem 24 jam menggunakan nombor 0000 hingga 2359 tanpa pagi/petang. Waktu <b>petang</b> dalam 24 jam ialah jam + 12.',
    ['12 jam &rarr; 24 jam: pagi, jam kekal. Petang, <b>tambah 12</b>.', '24 jam &rarr; 12 jam: jika 13 ke atas, <b>tolak 12</b> (petang).', 'Tulis jam dan minit dengan 4 digit dalam 24 jam, cth. 0715, 1530.'],
    '3:30 petang: 3 + 12 = 15, jadi 1530.',
    'Menambah 12 pada waktu pagi.');
  add('zon', 'Zon Masa',
    'Bumi dibahagi kepada zon masa. Malaysia berada di <b>GMT+8</b>. Negara di <b>timur</b> menerima matahari lebih awal, jadi waktunya <b>lebih awal ke depan</b>. Negara di <b>barat</b> waktunya <b>lebih lewat</b>.',
    ['Cari beza GMT antara dua tempat.', 'Ke timur (nombor GMT lebih besar): <b>tambah</b> beza.', 'Ke barat (nombor GMT lebih kecil): <b>tolak</b> beza.', 'Semak jika tarikh berubah.'],
    'Tokyo GMT+9: 1 jam lebih awal daripada Malaysia. London GMT+0: 8 jam lewat.',
    'Menambah beza apabila patut menolak.');

  // ---------- UKURAN ----------
  add('ukurNon', 'Ukuran Menggunakan Unit Bukan Piawai',
    'Sebelum menggunakan meter atau kilogram, kita boleh mengukur dengan benda biasa seperti <b>klip kertas</b>, <b>biji guli</b> atau <b>cawan</b>. Bilangan unit yang lebih banyak bermakna ukuran lebih besar.',
    ['Pastikan unit yang digunakan sama.', 'Bilang bilangan unit.', 'Untuk beza, tolak. Untuk jumlah, tambah.'],
    'Mulakan mengukur dari hujung yang sama dan jangan tinggalkan ruang antara unit.',
    'Menggunakan unit yang berbeza dan membandingkannya.');
  add('unit', 'Menukar Unit Ukuran',
    'Panjang: 1 cm = 10 mm, 1 m = 100 cm, 1 km = 1&nbsp;000 m. Jisim: 1 kg = 1&nbsp;000 g. Isi padu cecair: 1 l = 1&nbsp;000 ml. <b>Besar ke kecil: darab. Kecil ke besar: bahagi.</b>',
    ['Tulis hubungan antara dua unit.', 'Unit besar &rarr; unit kecil: <b>darab</b>.', 'Unit kecil &rarr; unit besar: <b>bahagi</b>.', 'Untuk ukuran campuran (3 m 45 cm), tukar bahagian besar dahulu kemudian tambah bahagian kecil.', 'Bagi perpuluhan, 2.5 km = 2.5 &times; 1&nbsp;000 m = 2&nbsp;500 m.'],
    '"k" (kilo) bermaksud 1&nbsp;000. "m" (mili) bermaksud 1/1&nbsp;000. Sebab itu 1 kg = 1&nbsp;000 g.',
    'Mendarab apabila patut membahagi, terutama bagi menukar unit kecil ke unit besar.');
  add('ukurOps', 'Operasi dengan Ukuran',
    'Apabila menambah, menolak, mendarab atau membahagi ukuran bercampur (contoh 2 kg 350 g), <b>tukar semuanya kepada unit kecil</b> dahulu, kira, kemudian tukar semula.',
    ['Tukar ukuran kepada unit kecil.', 'Tambah / tolak / darab / bahagi seperti nombor biasa.', 'Tukar semula: bahagi dengan hubungan unit. Hasil bahagi = unit besar, baki = unit kecil.'],
    'Atau susun menegak: kira unit kecil dahulu, kemudian unit besar. Jangan lupa kumpul semula atau pinjam.',
    'Menambah unit yang berbeza secara langsung (kg dengan g).');
  add('ukurMasalah', 'Masalah Ukuran dan Sukatan',
    'Dalam masalah cerita tentang ukuran, pastikan semua ukuran dalam <b>unit yang sama</b> sebelum mengira. Kemudian ikut langkah Polya.',
    ['Baca soalan, tandakan ukuran.', 'Tukar semua kepada unit yang sama.', 'Pilih operasi dan kira.', 'Tulis jawapan dengan unit yang diminta.'],
    'Lihat unit yang diminta di hujung soalan. Itu unit jawapan anda.',
    'Mencampur unit berbeza dalam satu pengiraan.');

  // ---------- RUANG ----------
  add('bentuk2d', 'Bentuk 2D',
    'Bentuk 2D ialah bentuk rata. <b>Segi tiga</b> ada 3 sisi. <b>Segi empat sama</b> ada 4 sisi sama panjang. <b>Segi empat tepat</b> ada 4 sisi (sisi bertentangan sama panjang). <b>Bulatan</b> tiada sisi lurus. Segi lima 5 sisi, segi enam 6 sisi, segi lapan 8 sisi.',
    ['Bilang bilangan sisi lurus.', 'Periksa sama ada sisi sama panjang.', 'Padankan dengan nama bentuk.'],
    'Tandakan satu sisi dahulu semasa membilang supaya tidak terlepas atau terkira dua kali.',
    'Mengelirukan segi empat sama dengan segi empat tepat.', 'shape');
  add('bentuk3d', 'Bentuk 3D',
    'Bentuk 3D ialah pepejal. <b>Kubus</b> (dadu), <b>kuboid</b> (kotak), <b>silinder</b> (tin), <b>kon</b> (topi parti), <b>sfera</b> (bola), <b>prisma</b> dan <b>piramid</b>. Ia ada <b>muka</b>, <b>tepi</b> dan <b>bucu</b>.',
    ['<b>Muka</b>: permukaan pepejal.', '<b>Tepi</b>: garis di mana dua muka bertemu.', '<b>Bucu</b>: titik di mana tepi-tepi bertemu.', 'Kubus dan kuboid: 6 muka, 12 tepi, 8 bucu.'],
    'Pegang objek sebenar (dadu, kotak, tin) untuk mengira muka, tepi dan bucu.',
    'Mengira muka dalaman atau terlepas pandang bahagian belakang.');
  add('perim', 'Perimeter',
    '<b>Perimeter</b> ialah jarak mengelilingi sesuatu bentuk, iaitu jumlah panjang <b>semua sisi</b>. Bayangkan memagari sebuah kebun: perimeter ialah panjang pagar yang diperlukan.',
    ['Segi empat sama: 4 &times; sisi.', 'Segi empat tepat: 2 &times; (panjang + lebar).', 'Bentuk gabungan: tambah <b>semua</b> sisi luar.', 'Tulis unit panjang (cm, m).'],
    'Pada bentuk "L", perimeter sama dengan segi empat tepat yang membalutnya.',
    'Terlupa menambah sisi yang tidak berlabel, atau menggunakan unit persegi untuk perimeter.');
  add('luas', 'Luas',
    '<b>Luas</b> ialah ruang di dalam sesuatu bentuk 2D, diukur dalam unit <b>persegi</b> (cm&sup2;, m&sup2;). Bayangkan berapa banyak petak 1 cm &times; 1 cm yang boleh muat dalam bentuk itu.',
    ['Segi empat sama: sisi &times; sisi.', 'Segi empat tepat: panjang &times; lebar.', 'Segi tiga: &frac12; &times; tapak &times; tinggi.', 'Bentuk gabungan: pecahkan kepada bentuk mudah dan tambah, atau tolak bahagian yang dibuang.'],
    'Perimeter guna unit biasa (cm). Luas guna unit persegi (cm&sup2;).',
    'Mengelirukan perimeter dengan luas.');
  add('isipadu', 'Isi Padu',
    '<b>Isi padu</b> ialah ruang yang diisi oleh pepejal, diukur dalam unit <b>padu</b> (cm&sup3;). Kuboid: panjang &times; lebar &times; tinggi. Kubus: sisi &times; sisi &times; sisi. 1 l = 1&nbsp;000 cm&sup3;.',
    ['Kuboid: P &times; L &times; T.', 'Kubus: sisi &times; sisi &times; sisi.', 'Tukar cm&sup3; ke liter: bahagi dengan 1&nbsp;000.'],
    'Darab dua nombor dahulu, kemudian darab dengan nombor ketiga.',
    'Menulis unit sebagai cm atau cm&sup2; dan bukan cm&sup3;.');
  add('sudut', 'Sudut',
    'Sudut diukur dalam <b>darjah</b>. Satu pusingan penuh = 360&deg;, garis lurus = 180&deg;, sudut tegak = 90&deg;. Jumlah sudut dalam segitiga = 180&deg;. Jumlah sudut pedalaman poligon = (bilangan sisi &minus; 2) &times; 180&deg;.',
    ['Garis lurus: dua sudut berjumlah 180&deg;.', 'Segitiga: tiga sudut berjumlah 180&deg;.', 'Poligon: (n &minus; 2) &times; 180&deg;.', 'Poligon sekata: bahagi jumlah dengan n untuk satu sudut.'],
    'Segi empat: (4 &minus; 2) &times; 180&deg; = 360&deg;.',
    'Menggunakan n dan bukannya (n &minus; 2).');
  add('bulatan', 'Bulatan',
    'Bulatan mempunyai <b>jejari</b> (pusat ke tepi) dan <b>diameter</b> (merentas pusat, dua kali jejari). <b>Lilitan</b> = &pi; &times; diameter. <b>Luas</b> = &pi; &times; jejari &times; jejari. Guna &pi; = <sup>22</sup>&frasl;<sub>7</sub> apabila jejari gandaan 7.',
    ['Diameter = 2 &times; jejari.', 'Lilitan = <sup>22</sup>&frasl;<sub>7</sub> &times; diameter.', 'Luas = <sup>22</sup>&frasl;<sub>7</sub> &times; j &times; j.', 'Bahagi dengan 7 dahulu supaya kiraan mudah.'],
    'Jika jejari 14 cm, bahagi 14 &divide; 7 = 2 dahulu, kemudian darab 22.',
    'Menggunakan jejari dalam rumus lilitan tanpa menukar kepada diameter.');
  add('koord', 'Koordinat',
    'Koordinat ialah cara menyatakan <b>kedudukan</b> titik pada grid dengan sepasang nombor (x, y). Nombor pertama <b>(x)</b> ialah jarak <b>mengufuk</b> (ke kanan). Nombor kedua <b>(y)</b> ialah jarak <b>mencancang</b> (ke atas).',
    ['Mula dari asalan (0, 0).', 'Bergerak ke <b>kanan</b> sebanyak x.', 'Bergerak ke <b>atas</b> sebanyak y.', 'Tulis (x, y).'],
    '<b>"Jalan dulu, baru panjat tangga."</b> Ke kanan dahulu, kemudian ke atas.',
    'Menukar tempat x dan y.', 'grid');
  add('nisbah', 'Nisbah dan Kadaran',
    '<b>Nisbah</b> membandingkan dua kuantiti, ditulis a : b. Nisbah termudah diperoleh dengan membahagi kedua-dua sebutan dengan faktor sepunya terbesar. <b>Kadaran</b> ialah dua nisbah yang sama nilai.',
    ['Termudah: bahagi kedua-dua sebutan dengan FSTB.', 'Nisbah setara: darab atau bahagi kedua-dua sebutan dengan nombor sama.', 'Mengagih mengikut nisbah: jumlahkan nisbah, bahagi jumlah untuk dapat 1 bahagian, darab dengan setiap sebutan.'],
    'Nisbah 2 : 3 bermaksud setiap 2 bahagian pertama ada 3 bahagian kedua.',
    'Menambah (bukan mendarab) nombor yang sama pada kedua-dua sebutan.');

  // ---------- DATA ----------
  add('data', 'Data: Pictograf dan Carta Palang',
    '<b>Pictograf</b> menggunakan gambar untuk mewakili data. <b>Carta palang</b> menggunakan palang; tinggi palang menunjukkan nilai. Sentiasa baca <b>tajuk</b>, <b>skala</b> dan <b>kekunci</b> (apa yang diwakili satu gambar).',
    ['Baca tajuk dan kekunci/skala.', 'Cari kategori yang ditanya.', 'Baca nilainya (bilang gambar &times; nilai satu gambar, atau baca skala).', 'Tambah atau tolak jika diminta jumlah atau beza.'],
    'Untuk carta palang, gunakan pembaris di hujung palang supaya tepat membaca skala.',
    'Menganggap satu gambar bernilai 1 padahal kekunci menyatakan nilai lain.');
  add('pie', 'Carta Pai',
    'Carta pai membahagikan bulatan kepada sektor. Setiap sektor mewakili peratus daripada <b>keseluruhan (100%)</b>. Untuk mencari bilangan, ambil peratus sektor daripada jumlah.',
    ['Jumlah semua sektor ialah 100%.', 'Bilangan = peratus sektor &times; jumlah keseluruhan.', 'Jika satu peratus hilang, 100% tolak jumlah peratus yang lain.'],
    '50% ialah separuh bulatan, 25% ialah suku bulatan.',
    'Lupa bahawa jumlah peratus mesti 100.');
  add('stats', 'Min, Median, Mod dan Julat',
    '<b>Min</b> (purata) = jumlah data &divide; bilangan data. <b>Median</b> = nilai tengah selepas disusun. <b>Mod</b> = nilai paling kerap. <b>Julat</b> = terbesar &minus; terkecil.',
    ['Min: tambah semua, bahagi dengan bilangan data.', 'Median: <b>susun dahulu</b>, ambil nilai tengah (jika dua nilai tengah, ambil puratanya).', 'Mod: bilang kekerapan, pilih yang paling banyak.', 'Julat: nilai terbesar tolak nilai terkecil.'],
    'Median seperti garis tengah jalan raya. Mod seperti orang paling ramai memilih satu warna.',
    'Mengira median tanpa menyusun data dahulu.');
  root.LESSONS = L;
})(typeof window !== 'undefined' ? window : globalThis);
