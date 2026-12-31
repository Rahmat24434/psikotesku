// Soal kata: melengkapi kalimat, kata yang tidak sekelompok, dan persamaan dua kata.
const KALIMAT = [
  ['Setiap segitiga pasti mempunyai ...', ['tiga sudut', 'sudut siku-siku', 'sisi yang sama panjang', 'garis lengkung', 'empat titik'], 'Segitiga selalu punya tiga sudut. Sudut siku-siku dan sisi sama panjang hanya ada di sebagian segitiga.'],
  ['Paman adalah saudara laki-laki dari ...', ['ayah atau ibu', 'kakek', 'sepupu', 'anak', 'menantu'], 'Paman adalah adik atau kakak laki-laki ayah atau ibu.'],
  ['Gerhana matahari terjadi ketika bulan berada di antara ...', ['matahari dan bumi', 'bumi dan Mars', 'bumi dan Venus', 'matahari dan Venus', 'matahari dan Mars'], 'Bulan menutupi cahaya matahari yang menuju bumi.'],
  ['Satu windu sama dengan ... tahun.', ['8', '5', '10', '12', '25'], 'Windu adalah kurun delapan tahun.'],
  ['Orang yang selalu menunda pekerjaannya biasanya akan ...', ['dikejar tenggat', 'selesai lebih awal', 'kekurangan pekerjaan', 'menghemat waktu', 'dipuji rekannya'], 'Pekerjaan yang ditunda menumpuk dan harus dikejar menjelang tenggat.'],
  ['Pada tekanan biasa, air yang dipanaskan sampai 100 °C akan ...', ['mendidih', 'membeku', 'mencair', 'mengembun', 'mengendap'], 'Titik didih air pada tekanan biasa adalah 100 °C.'],
  ['Barang yang dibuat untuk dijual ke luar negeri disebut barang ...', ['ekspor', 'impor', 'sitaan', 'bekas', 'titipan'], 'Ekspor berarti menjual ke luar negeri, impor membeli dari luar negeri.'],
  ['Semakin tinggi suatu tempat dari permukaan laut, suhu udaranya umumnya semakin ...', ['rendah', 'tinggi', 'stabil', 'panas', 'gersang'], 'Suhu turun sekitar 0,6 °C setiap naik 100 meter.'],
  ['Catatan tentang jalannya rapat disebut ...', ['notula', 'proposal', 'kuitansi', 'agenda', 'undangan'], 'Notula adalah catatan jalannya rapat beserta keputusannya.'],
  ['Saat Eropa mengalami musim panas, Australia mengalami musim ...', ['dingin', 'panas', 'semi', 'gugur', 'hujan'], 'Belahan bumi utara dan selatan mengalami musim yang berlawanan.'],
  ['Angka Romawi XL bernilai ...', ['40', '60', '90', '45', '110'], 'X sebelum L berarti 50 dikurangi 10.'],
  ['Pihak yang memberi pinjaman uang disebut ...', ['kreditur', 'debitur', 'nasabah', 'penjamin', 'auditor'], 'Kreditur memberi pinjaman, debitur menerimanya.'],
  ['Jarak terpendek antara dua titik adalah ...', ['garis lurus', 'garis lengkung', 'setengah lingkaran', 'garis patah', 'busur'], 'Lintasan lain selalu lebih panjang daripada garis lurus.'],
  ['Pemimpin yang meminta pendapat anggotanya sebelum memutuskan disebut pemimpin yang ...', ['demokratis', 'otoriter', 'pasif', 'acuh', 'kaku'], 'Demokratis berarti melibatkan anggota dalam keputusan.'],
  ['Di antara pilihan ini, hewan yang paling mirip dengan kuda adalah ...', ['keledai', 'anjing', 'gajah', 'rusa', 'harimau'], 'Kuda dan keledai satu keluarga.'],
  ['Benda yang tenggelam di air mempunyai massa jenis yang ... daripada air.', ['lebih besar', 'lebih kecil', 'sama besar', 'lebih ringan', 'lebih rendah'], 'Benda tenggelam bila massa jenisnya lebih besar daripada zat cairnya.'],
  ['Surat yang isinya hanya boleh diketahui orang tertentu disebut surat ...', ['rahasia', 'terbuka', 'edaran', 'pengantar', 'kuasa'], 'Isi surat rahasia dibatasi untuk pihak yang berhak.'],
  ['Satu tahun kabisat mempunyai ... hari.', ['366', '365', '364', '360', '367'], 'Pada tahun kabisat, Februari punya 29 hari.'],
  ['Kompas dipakai untuk mengetahui ...', ['arah', 'ketinggian', 'waktu', 'kecepatan', 'suhu'], 'Jarum kompas menunjuk arah utara dan selatan.'],
  ['Bila hari ini Rabu, sepuluh hari lagi adalah hari ...', ['Sabtu', 'Jumat', 'Minggu', 'Senin', 'Kamis'], 'Sepuluh hari sama dengan satu minggu lebih tiga hari. Rabu ditambah tiga hari adalah Sabtu.'],
  ['Kapal berlayar di laut, kereta api berjalan di atas ...', ['rel', 'aspal', 'stasiun', 'roda', 'gerbong'], 'Rel adalah jalur kereta api.'],
  ['Daun berwarna hijau karena mengandung ...', ['klorofil', 'karoten', 'glukosa', 'oksigen', 'pati'], 'Klorofil adalah zat hijau daun.'],
  ['Pernyataan yang masih harus dibuktikan kebenarannya disebut ...', ['hipotesis', 'bukti', 'fakta', 'kesimpulan', 'keputusan'], 'Hipotesis adalah dugaan sementara yang perlu diuji.'],
  ['Sebuah usaha disebut rugi bila ...', ['biayanya lebih besar daripada pendapatannya', 'pendapatannya lebih besar daripada biayanya', 'belum punya cabang', 'pembelinya sedikit', 'karyawannya berkurang'], 'Rugi berarti biaya melebihi pendapatan.'],
  ['Hasil kali dua bilangan negatif selalu ...', ['positif', 'negatif', 'nol', 'ganjil', 'pecahan'], 'Negatif dikali negatif sama dengan positif.'],
  ['Dibandingkan Jakarta, waktu di Jayapura ...', ['dua jam lebih cepat', 'dua jam lebih lambat', 'satu jam lebih cepat', 'satu jam lebih lambat', 'sama'], 'Jayapura memakai WIT (UTC+9), Jakarta memakai WIB (UTC+7).'],
  ['Alat untuk mengukur tekanan darah disebut ...', ['tensimeter', 'termometer', 'barometer', 'stetoskop', 'spidometer'], 'Tensimeter mengukur tekanan darah, termometer mengukur suhu.'],
  ['Kebiasaan yang diwariskan turun-temurun dalam masyarakat disebut ...', ['tradisi', 'mode', 'inovasi', 'hobi', 'tren'], 'Tradisi diteruskan dari generasi ke generasi.'],
  ['Orang yang menguasai banyak bahasa disebut ...', ['poliglot', 'orator', 'editor', 'pustakawan', 'novelis'], 'Poliglot berarti orang yang menguasai beberapa bahasa.'],
  ['Untuk mengambil keputusan yang baik, yang pertama-tama dibutuhkan adalah ...', ['informasi yang benar', 'keberuntungan', 'modal besar', 'persetujuan semua orang', 'waktu luang'], 'Keputusan yang baik berpijak pada informasi yang benar.'],
  ['Dua garis sejajar tidak akan pernah ...', ['berpotongan', 'memanjang', 'berjarak', 'lurus', 'sama panjang'], 'Jarak dua garis sejajar selalu tetap, jadi tidak pernah bertemu.'],
  ['Ruangan disebut kedap suara bila suara di dalamnya ...', ['tidak terdengar dari luar', 'terdengar lebih keras', 'terus bergema', 'berubah nada', 'terdengar dari jauh'], 'Kedap suara berarti suara tidak menembus dindingnya.'],
  ['Bila persediaan tetap, harga barang cenderung naik ketika permintaannya ...', ['bertambah', 'berkurang', 'berhenti', 'tetap', 'menurun'], 'Permintaan yang bertambah pada persediaan tetap mendorong harga naik.'],
  ['Pukul 13.45 sama dengan pukul ...', ['dua kurang seperempat', 'satu lewat seperempat', 'dua lewat seperempat', 'satu kurang seperempat', 'setengah dua'], 'Seperempat jam lagi menuju pukul 14.00.'],
  ['Anak dari saudara kandung ayahmu adalah ...', ['sepupumu', 'keponakanmu', 'pamanmu', 'iparmu', 'cucumu'], 'Anak paman atau bibi adalah sepupu.'],
  ['Keponakan adalah anak dari ...', ['saudara kandung', 'paman', 'kakek', 'mertua', 'anak'], 'Anak kakak atau adik disebut keponakan.'],
  ['Benua terluas di dunia adalah ...', ['Asia', 'Afrika', 'Eropa', 'Australia', 'Antartika'], 'Asia mencakup hampir sepertiga daratan bumi.'],
  ['Sepersepuluh meter sama dengan ...', ['10 sentimeter', '1 sentimeter', '100 sentimeter', '1 milimeter', '10 milimeter'], 'Satu meter 100 sentimeter, sepersepuluhnya 10 sentimeter.'],
  ['Peribahasa "sedikit demi sedikit, lama-lama menjadi bukit" mengajarkan untuk ...', ['tekun mengumpulkan', 'bekerja sama', 'berani mengambil risiko', 'berhati-hati berbicara', 'menghormati orang tua'], 'Usaha kecil yang terus-menerus akan membuahkan hasil besar.'],
  ['Peribahasa "tong kosong nyaring bunyinya" menggambarkan orang yang ...', ['banyak bicara tetapi sedikit ilmunya', 'pandai menyanyi', 'suka membantu', 'pendiam tetapi cerdas', 'cepat marah'], 'Tong yang kosong berbunyi keras, seperti orang yang banyak bicara tanpa isi.'],
  ['Bilangan prima hanya habis dibagi 1 dan ...', ['bilangan itu sendiri', '2', '10', 'bilangan ganjil', 'nol'], 'Itulah pengertian bilangan prima.'],
  ['Kesimpulan yang ditarik dari kasus-kasus khusus menuju hal umum disebut ...', ['induksi', 'deduksi', 'kutipan', 'definisi', 'klasifikasi'], 'Induksi bergerak dari khusus ke umum, deduksi sebaliknya.'],
];
export function soalKalimat(r) {
  const [t, o, j] = r.pilih(KALIMAT), opsi = r.kocok(o);
  return { tanya: t, opsi, kunci: opsi.indexOf(o[0]), jelas: `Jawabannya ${o[0]}. ${j}`, jenis: 'Melengkapi kalimat' };
}

// ---------------------------------------------------------------- kata yang tidak sekelompok
const K = {
  buah: ['buah', 'apel jeruk mangga pisang salak rambutan durian pepaya nanas'], sayur: ['sayuran', 'bayam kangkung wortel kubis sawi buncis brokoli terung'],
  mamalia: ['mamalia', 'kucing kuda gajah sapi kambing rusa harimau kelinci'], burung: ['burung', 'merpati elang kakatua pipit kutilang bangau jalak'], ikan: ['ikan', 'lele gurami tongkol bandeng nila kakap tuna'], serangga: ['serangga', 'semut lebah capung belalang kupu-kupu jangkrik nyamuk'],
  tiup: ['alat musik tiup', 'seruling terompet harmonika klarinet saksofon trombon'], petik: ['alat musik petik', 'gitar harpa kecapi ukulele sasando mandolin'], pukul: ['alat musik pukul', 'gendang gong rebana gambang tifa kolintang'],
  logam: ['logam', 'besi emas perak tembaga timah nikel aluminium'], batu: ['batuan', 'marmer granit andesit basal pualam'], kain: ['kain', 'katun sutra wol linen denim satin'],
  perabot: ['perabot rumah', 'meja kursi lemari ranjang rak sofa'], dapur: ['alat memasak', 'panci wajan kukusan spatula talenan parutan'], tukang: ['alat pertukangan', 'palu gergaji obeng tang bor pahat'], tulis: ['alat tulis', 'pensil pulpen spidol krayon kapur'],
  darat: ['kendaraan darat', 'bus truk sepeda becak kereta motor'], air: ['kendaraan air', 'perahu kapal sampan feri rakit kano'], sehat: ['tenaga kesehatan', 'dokter perawat bidan apoteker fisioterapis'], hukum: ['profesi hukum', 'hakim jaksa pengacara notaris panitera'],
  panjang: ['satuan panjang', 'meter kilometer sentimeter inci mil milimeter'], massa: ['satuan massa', 'gram kilogram ton ons kuintal miligram'], waktu: ['satuan waktu', 'detik menit jam hari minggu abad'],
  planet: ['planet', 'Merkurius Venus Mars Jupiter Saturnus Uranus Neptunus'], bintang: ['bintang', 'Matahari Sirius Vega Antares Betelgeuse'], rasa: ['rasa di lidah', 'manis asam asin pahit gurih'], raba: ['sifat permukaan', 'kasar halus licin bergelombang rata'],
  emosi: ['perasaan', 'marah sedih gembira takut kecewa cemas'], sifat: ['sifat seseorang', 'jujur rajin ramah sabar dermawan teliti'], datar: ['bangun datar', 'persegi segitiga lingkaran trapesium elips'], ruang: ['bangun ruang', 'kubus balok tabung kerucut limas bola'],
  bola: ['olahraga bola', 'voli basket futsal tenis sofbol'], tarung: ['olahraga bela diri', 'karate silat judo taekwondo tinju gulat'], ipa: ['ilmu alam', 'fisika kimia biologi astronomi geologi'], ips: ['ilmu sosial', 'sosiologi ekonomi sejarah antropologi politik'],
  wajah: ['bagian wajah', 'mata hidung mulut dahi dagu pipi'], kaki: ['bagian kaki', 'lutut betis tumit paha tungkai'], jawa: ['kota di Pulau Jawa', 'Bandung Semarang Surabaya Yogyakarta Malang Bogor'], sumatra: ['kota di Pulau Sumatra', 'Medan Padang Palembang Pekanbaru Jambi Bengkulu'],
  minuman: ['minuman', 'teh kopi susu sirup limun'], bumbu: ['bumbu dapur', 'merica ketumbar kunyit jahe lengkuas kencur'], pakaian: ['pakaian', 'kemeja celana rok jaket kaus'], perhiasan: ['perhiasan', 'gelang kalung cincin anting bros'],
  air2: ['perairan', 'sungai danau laut selat teluk'], darat2: ['bentuk daratan', 'gunung bukit lembah dataran pegunungan'], cuaca: ['keadaan cuaca', 'hujan cerah berawan mendung berkabut'], gerak: ['gerakan berpindah', 'berjalan berlari melompat merangkak berenang'], diam: ['sikap badan diam', 'duduk berdiri berbaring jongkok tiarap'],
};
const DEKAT = [['buah', 'sayur'], ['mamalia', 'burung'], ['mamalia', 'ikan'], ['burung', 'serangga'], ['ikan', 'serangga'], ['tiup', 'petik'], ['petik', 'pukul'], ['tiup', 'pukul'], ['logam', 'batu'], ['kain', 'logam'], ['perabot', 'dapur'], ['dapur', 'tukang'], ['tukang', 'tulis'], ['darat', 'air'], ['sehat', 'hukum'], ['panjang', 'massa'], ['massa', 'waktu'], ['panjang', 'waktu'], ['planet', 'bintang'], ['rasa', 'raba'], ['emosi', 'sifat'], ['datar', 'ruang'], ['bola', 'tarung'], ['ipa', 'ips'], ['wajah', 'kaki'], ['jawa', 'sumatra'], ['minuman', 'bumbu'], ['pakaian', 'perhiasan'], ['air2', 'darat2'], ['gerak', 'diam'], ['cuaca', 'emosi'], ['bumbu', 'sayur']];
export function soalKelompok(r) {
  let [a, b] = r.pilih(DEKAT); if (r() < 0.5) [a, b] = [b, a];
  const [na, wa] = K[a], [nb, wb] = K[b], beda = r.pilih(wb.split(' ')), opsi = r.kocok([beda, ...r.kocok(wa.split(' ')).slice(0, 4)]);
  return { tanya: 'Kata mana yang tidak sekelompok dengan empat kata lainnya?', opsi, kunci: opsi.indexOf(beda), jelas: `Empat kata termasuk ${na}, sedangkan ${beda} termasuk ${nb}.`, pembeda: a + beda, jenis: 'Kata yang tidak sekelompok' };
}

// ---------------------------------------------------------------- persamaan dua kata
// angka terakhir: kelompok makna yang mirip, tidak dipasang bersama sebagai pengecoh
const SAMA = [
  ['mawar', 'melati', 'bunga', 1], ['mata', 'telinga', 'alat indra', 2], ['kamera', 'kacamata', 'benda yang memakai lensa', 3], ['lambung', 'usus', 'organ pencernaan', 2], ['banyak', 'sedikit', 'ukuran jumlah', 4], ['telur', 'benih', 'calon makhluk hidup baru', 5],
  ['bendera', 'lencana', 'tanda pengenal', 6], ['gempa', 'banjir', 'bencana alam', 7], ['sabun', 'detergen', 'bahan pembersih', 8], ['rupiah', 'ringgit', 'mata uang', 9], ['pagar', 'dinding', 'pembatas', 10], ['sungai', 'danau', 'perairan darat', 11], ['sendok', 'garpu', 'alat makan', 12],
  ['puisi', 'novel', 'karya sastra', 13], ['gaji', 'upah', 'imbalan kerja', 9], ['kunci', 'gembok', 'pengaman', 10], ['padi', 'jagung', 'tanaman pangan', 1], ['paru-paru', 'insang', 'alat pernapasan', 2], ['jam', 'kalender', 'penunjuk waktu', 14], ['panas', 'dingin', 'keadaan suhu', 4], ['mobil', 'sepeda', 'kendaraan', 15],
  ['hadiah', 'hukuman', 'balasan atas perbuatan', 9], ['atap', 'payung', 'pelindung dari hujan', 10], ['lari', 'renang', 'cabang olahraga', 16], ['guru', 'dosen', 'pendidik', 17], ['aki', 'baterai', 'penyimpan listrik', 18], ['madu', 'sirup', 'cairan manis', 19], ['batu bara', 'bensin', 'bahan bakar', 18],
  ['peta', 'denah', 'gambar letak tempat', 13], ['koran', 'radio', 'media informasi', 13], ['es', 'uap', 'wujud air', 11], ['timbangan', 'penggaris', 'alat ukur', 14], ['segitiga', 'lingkaran', 'bangun datar', 20], ['pajak', 'retribusi', 'pungutan resmi', 9], ['pasar', 'toko', 'tempat jual beli', 21], ['botol', 'ember', 'wadah', 12],
  ['lampu', 'lilin', 'sumber penerangan', 18], ['berbisik', 'berteriak', 'cara bersuara', 22], ['jembatan', 'terowongan', 'sarana perlintasan', 15], ['kakek', 'cucu', 'anggota keluarga', 17], ['oksigen', 'nitrogen', 'gas', 11], ['rumah sakit', 'puskesmas', 'tempat layanan kesehatan', 21], ['kursi', 'bangku', 'tempat duduk', 12], ['Januari', 'Maret', 'bulan berumur 31 hari', 14], ['hakim', 'wasit', 'pemberi keputusan', 17], ['email', 'surat', 'sarana mengirim pesan', 13], ['kepompong', 'berudu', 'tahap pertumbuhan hewan', 5],
];
export function soalPersamaan(r) {
  const x = r.pilih(SAMA), g = new Set([x[3]]), lain = [];
  for (const y of r.kocok(SAMA)) { if (lain.length === 4) break; if (g.has(y[3])) continue; g.add(y[3]); lain.push(y[2]); }
  const opsi = r.kocok([x[2], ...lain]);
  return { tanya: `Apa persamaan <b>${x[0].toUpperCase()}</b> dan <b>${x[1].toUpperCase()}</b>?`, opsi, kunci: opsi.indexOf(x[2]), jelas: `${x[0][0].toUpperCase() + x[0].slice(1)} dan ${x[1]} sama-sama ${x[2]}.`, jenis: 'Persamaan dua kata' };
}
export const JUMLAH_BANK = { kalimat: KALIMAT.length, persamaan: SAMA.length, kelompok: DEKAT.length * 2 };
