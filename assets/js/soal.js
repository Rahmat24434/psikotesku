// Pembuat soal: deret angka, hitungan cepat, verbal (sinonim, antonim, analogi), dan ketelitian.
// Setiap soal: { tanya, opsi: [..], kunci: indeks, jelas }.
import { angka } from './acak.js?v=829d08ebc1';

const fmt = (n) => (Number.isInteger(n) ? angka(n, 0) : angka(n, 2));
function susunOpsi(r, benar, calon, n = 5) {
  const set = new Set([benar]);
  for (const c of r.kocok(calon)) { if (set.size >= n) break; if (Number.isFinite(c) && c >= 0 && c !== benar && Number.isInteger(c * 100)) set.add(c); }
  let x = 1;
  while (set.size < n) { const c = benar + (r() < 0.5 ? -x : x); if (c >= 0) set.add(c); x++; }
  const opsi = r.kocok([...set]);
  return { opsi: opsi.map(fmt), kunci: opsi.indexOf(benar) };
}

// ---------------------------------------------------------------- deret angka
const POLA_DERET = [
  (r) => { const naik = r() < 0.7, d = r.int(2, 14), a = naik ? r.int(1, 40) : r.int(90, 160); const dd = naik ? d : -d;
    const t = Array.from({ length: 7 }, (_, i) => a + dd * i); return { t, jelas: `Setiap suku ${naik ? 'ditambah' : 'dikurangi'} ${d}.` }; },
  (r) => { const k = r.pilih([2, 2, 3]), a = r.int(1, k === 2 ? 6 : 3), n = k === 2 ? 7 : 6; const t = Array.from({ length: n }, (_, i) => a * k ** i);
    return { t, jelas: `Setiap suku dikali ${k}.` }; },
  (r) => { const a = r.int(1, 25), d0 = r.int(1, 5), k = r.int(1, 3); const t = [a]; for (let i = 0; i < 6; i++) t.push(t[i] + d0 + k * i);
    return { t, jelas: `Selisihnya ${[0, 1, 2].map((i) => d0 + k * i).join(', ')}, dan seterusnya: selalu bertambah ${k}.` }; },
  (r) => { const a1 = r.int(1, 20), d1 = r.int(2, 9), a2 = r.int(20, 60), d2 = -r.int(1, 6); const t = [];
    for (let i = 0; i < 7; i++) t.push(i % 2 === 0 ? a1 + d1 * (i / 2) : a2 + d2 * ((i - 1) / 2));
    return { t, jelas: `Ada dua deret yang bergantian. Suku ke-1, 3, 5, dan 7 bertambah ${d1}; suku ke-2, 4, dan 6 berkurang ${-d2}.` }; },
  (r) => { const s = r.int(2, 9), c = r.pilih([0, 0, 1, -1, 2]); const t = Array.from({ length: 6 }, (_, i) => (s + i) ** 2 + c);
    return { t, jelas: `Bilangan kuadrat ${s}², ${s + 1}², ${s + 2}², dan seterusnya${c ? (c > 0 ? ', masing-masing ditambah ' + c : ', masing-masing dikurangi ' + -c) : ''}.` }; },
  (r) => { const a = r.int(1, 6), b = r.int(a, a + 6); const t = [a, b]; while (t.length < 8) t.push(t[t.length - 1] + t[t.length - 2]);
    return { t, jelas: 'Setiap suku adalah jumlah dua suku sebelumnya.' }; },
  (r) => { const a = r.int(1, 5), c = r.pilih([1, -1, 2, 3]); const t = [a]; for (let i = 0; i < 5; i++) t.push(t[i] * 2 + c);
    return { t, jelas: `Setiap suku dikali 2 lalu ${c > 0 ? 'ditambah ' + c : 'dikurangi ' + -c}.` }; },
  (r) => { const a = r.int(2, 12), p = r.int(2, 6); const t = [a]; for (let i = 0; i < 6; i++) t.push(i % 2 === 0 ? t[i] + p : t[i] * 2);
    return { t, jelas: `Polanya bergantian: tambah ${p}, lalu kali 2.` }; },
];
const NAMA_DERET = ['Selisih tetap', 'Kali tetap', 'Selisih bertingkat', 'Dua deret bergantian', 'Bilangan kuadrat', 'Jumlah dua suku', 'Kali lalu tambah', 'Tambah dan kali bergantian'];
export function soalDeret(r, mode) {
  const tetap = NAMA_DERET.indexOf(mode);
  for (;;) {
    const pola = tetap >= 0 ? tetap : r.int(0, POLA_DERET.length - 1), { t, jelas } = POLA_DERET[pola](r);
    const tampil = t.slice(0, -1), benar = t[t.length - 1];
    if (benar < 0 || benar > 9999 || tampil.some((x) => x < 0)) continue;
    const d = t[t.length - 1] - t[t.length - 2];
    const { opsi, kunci } = susunOpsi(r, benar, [benar + 1, benar - 1, benar + 2, benar - 2, t[t.length - 2] + (t[t.length - 2] - t[t.length - 3]), benar + d, benar - d, benar + 10, benar - 10]);
    return { tanya: tampil.map(fmt).join(', ') + ', ...', angkaBesar: true, opsi, kunci, jelas: jelas + ' Jawabannya ' + fmt(benar) + '.', jenis: NAMA_DERET[pola] };
  }
}

// ---------------------------------------------------------------- hitungan cepat
const POLA_HITUNG = [
  (r) => { const a = r.int(120, 899), b = r.int(120, 899); return { tanya: `${fmt(a)} + ${fmt(b)}`, v: a + b, salah: [a + b + 10, a + b - 10, a + b + 100] }; },
  (r) => { const a = r.int(400, 999), b = r.int(110, a - 50); return { tanya: `${fmt(a)} − ${fmt(b)}`, v: a - b, salah: [a - b + 10, a - b - 10, b - a + 2 * (a - b)] }; },
  (r) => { const a = r.int(12, 89), b = r.int(3, 9); return { tanya: `${a} × ${b}`, v: a * b, salah: [a * b + b, a * b - b, a * (b + 1)] }; },
  (r) => { const a = r.int(11, 25), b = r.int(11, 19); return { tanya: `${a} × ${b}`, v: a * b, salah: [a * b + 10, a * b - 10, a * b + a] }; },
  (r) => { const b = r.int(3, 12), q = r.int(6, 45); return { tanya: `${fmt(b * q)} : ${b}`, v: q, salah: [q + 1, q - 1, q + b] }; },
  (r) => { const p = r.pilih([10, 15, 20, 25, 30, 40, 50, 75]), y = r.int(2, 30) * 20; return { tanya: `${p}% dari ${fmt(y)}`, v: (p * y) / 100, salah: [(p * y) / 100 + 10, (p * y) / 10, y - (p * y) / 100] }; },
  (r) => { const d = r.pilih([2, 3, 4, 5, 8]), n = r.int(1, d - 1), y = d * r.int(3, 30); return { tanya: `${n}/${d} dari ${fmt(y)}`, v: (n * y) / d, salah: [y / d, (n * y) / d + n, y - (n * y) / d] }; },
  (r) => { const k = r.pilih([0.5, 1.5, 0.25, 2.5]), y = r.int(2, 40) * 4; return { tanya: `${angka(k, 2)} × ${y}`, v: k * y, salah: [k * y + 1, k * y * 2, y + k] }; },
  (r) => { const a = r.int(5, 30), b = r.int(2, 9), c = r.int(2, 9); return { tanya: `${a} + ${b} × ${c}`, v: a + b * c, salah: [(a + b) * c, a + b + c, a * b + c] }; },
];
const NAMA_HITUNG = ['Penjumlahan', 'Pengurangan', 'Perkalian', 'Perkalian dua angka', 'Pembagian', 'Persen', 'Pecahan', 'Desimal', 'Urutan operasi'];
export function soalHitung(r, mode) {
  const tetap = NAMA_HITUNG.indexOf(mode);
  for (;;) {
    const pola = tetap >= 0 ? tetap : r.int(0, POLA_HITUNG.length - 1), x = POLA_HITUNG[pola](r);
    if (!Number.isInteger(x.v * 100) || x.v < 0) continue;
    const { opsi, kunci } = susunOpsi(r, x.v, [...x.salah, x.v + 1, x.v - 1, x.v + 2]);
    return { tanya: x.tanya + ' = ...', angkaBesar: true, opsi, kunci, jelas: `${x.tanya} = ${fmt(x.v)}.` + (x.tanya.includes('+') && x.tanya.includes('×') ? ' Perkalian dikerjakan lebih dulu daripada penjumlahan.' : ''), jenis: NAMA_HITUNG[pola] };
  }
}

// ---------------------------------------------------------------- verbal
export const SINONIM = [
  ['abadi', 'kekal'], ['akurat', 'tepat'], ['bahtera', 'kapal'], ['baku', 'standar'], ['canggung', 'kaku'], ['cendekiawan', 'intelektual'],
  ['dahaga', 'haus'], ['deviasi', 'penyimpangan'], ['elegan', 'anggun'], ['estimasi', 'perkiraan'], ['evaluasi', 'penilaian'], ['fiktif', 'rekaan'],
  ['gigih', 'tekun'], ['hipotesis', 'dugaan'], ['ilustrasi', 'gambaran'], ['imitasi', 'tiruan'], ['jemu', 'bosan'], ['kampiun', 'juara'],
  ['konklusi', 'kesimpulan'], ['kontemporer', 'masa kini'], ['mahir', 'terampil'], ['mufakat', 'sepakat'], ['niscaya', 'pasti'], ['nisbi', 'relatif'],
  ['prolog', 'pendahuluan'], ['rasional', 'masuk akal'], ['relevan', 'berkaitan'], ['renovasi', 'pemugaran'], ['sinopsis', 'ringkasan'], ['skeptis', 'ragu-ragu'],
  ['spontan', 'serta-merta'], ['tangguh', 'kuat'], ['tenggat', 'batas waktu'], ['urgen', 'mendesak'], ['vakum', 'kosong'], ['wahana', 'sarana'],
  ['sejahtera', 'makmur'], ['santun', 'sopan'], ['mutakhir', 'terbaru'], ['kendala', 'hambatan'],
  ['adaptasi', 'penyesuaian'], ['ambigu', 'bermakna ganda'], ['andal', 'dapat dipercaya'], ['anomali', 'ketidakwajaran'], ['aset', 'kekayaan'], ['autentik', 'asli'], ['bias', 'berat sebelah'], ['bonafide', 'tepercaya'],
  ['cakap', 'mampu'], ['cermat', 'teliti'], ['dampak', 'akibat'], ['degradasi', 'penurunan'], ['dialog', 'percakapan'], ['diskrepansi', 'ketidakcocokan'], ['dominan', 'berpengaruh besar'], ['efektif', 'berhasil guna'],
  ['efisien', 'berdaya guna'], ['ekspansi', 'perluasan'], ['eksploitasi', 'pemerasan'], ['fleksibel', 'lentur'], ['frustrasi', 'putus asa'], ['fundamental', 'mendasar'], ['geram', 'marah'], ['hampa', 'tak berisi'],
  ['harmonis', 'selaras'], ['imbas', 'pengaruh'], ['impresif', 'mengesankan'], ['indikasi', 'petunjuk'], ['insentif', 'perangsang kerja'], ['interupsi', 'penyelaan'], ['intuisi', 'bisikan hati'], ['jangkar', 'sauh'],
  ['kapabel', 'sanggup'], ['kolaborasi', 'kerja sama'], ['komitmen', 'keterikatan'], ['kompensasi', 'ganti rugi'], ['kompetisi', 'persaingan'], ['konsisten', 'ajek'], ['konstan', 'tidak berubah'], ['krusial', 'sangat penting'],
  ['legal', 'sah'], ['logis', 'dapat diterima nalar'], ['mandiri', 'berdikari'], ['manipulasi', 'kecurangan'], ['mediasi', 'penengahan'], ['mediator', 'penengah'], ['mobilitas', 'pergerakan'], ['motif', 'alasan'],
  ['netral', 'tidak memihak'], ['norma', 'kaidah'], ['oase', 'sumber air di gurun'], ['opsi', 'pilihan'], ['orientasi', 'peninjauan arah'], ['otonom', 'mengatur diri sendiri'], ['paradoks', 'pertentangan'], ['partisipasi', 'keikutsertaan'],
  ['pailit', 'bangkrut'], ['peka', 'sensitif'], ['prediksi', 'ramalan'], ['prestise', 'gengsi'], ['prioritas', 'yang didahulukan'], ['probabilitas', 'peluang'], ['proporsional', 'seimbang'], ['ratifikasi', 'pengesahan'],
  ['refleksi', 'cerminan'], ['reputasi', 'nama baik'], ['revisi', 'perbaikan'], ['saksama', 'penuh perhatian'], ['sangsi', 'bimbang'], ['sanksi', 'hukuman'], ['signifikan', 'berarti'], ['simultan', 'serentak'],
  ['solidaritas', 'kesetiakawanan'], ['spesifik', 'khusus'], ['stagnan', 'mandek'], ['substansi', 'pokok isi'], ['swasembada', 'mencukupi kebutuhan sendiri'], ['tabiat', 'watak'], ['tendensi', 'kecenderungan'], ['toleransi', 'tenggang rasa'],
  ['tangkas', 'cekatan'], ['universal', 'umum'], ['upaya', 'ikhtiar'], ['valid', 'sahih'], ['variasi', 'keragaman'], ['verifikasi', 'pemeriksaan kebenaran'], ['visi', 'pandangan ke depan'], ['wabah', 'epidemi'], ['zona', 'wilayah'],
];
export const ANTONIM = [
  ['abstrak', 'konkret'], ['agresif', 'pasif'], ['amatir', 'profesional'], ['apatis', 'peduli'], ['artifisial', 'alami'], ['boros', 'hemat'],
  ['defisit', 'surplus'], ['dinamis', 'statis'], ['eksklusif', 'inklusif'], ['ekspor', 'impor'], ['formal', 'informal'], ['heterogen', 'homogen'],
  ['implisit', 'eksplisit'], ['inferior', 'superior'], ['kontra', 'pro'], ['labil', 'stabil'], ['makro', 'mikro'], ['mayoritas', 'minoritas'],
  ['maksimal', 'minimal'], ['moderat', 'ekstrem'], ['objektif', 'subjektif'], ['optimis', 'pesimis'], ['permanen', 'sementara'], ['positif', 'negatif'],
  ['prolog', 'epilog'], ['relatif', 'mutlak'], ['vertikal', 'horizontal'], ['ilegal', 'legal'], ['kreditur', 'debitur'], ['emigrasi', 'imigrasi'],
  ['antipati', 'simpati'], ['sukarela', 'terpaksa'], ['hulu', 'hilir'], ['pasang', 'surut'],
  ['absen', 'hadir'], ['akut', 'kronis'], ['akselerasi', 'perlambatan'], ['asli', 'palsu'], ['awam', 'ahli'], ['berani', 'penakut'], ['canggih', 'sederhana'], ['cepat', 'lambat'],
  ['deduktif', 'induktif'], ['deflasi', 'inflasi'], ['depresiasi', 'apresiasi'], ['diterima', 'ditolak'], ['divergen', 'konvergen'], ['ekstern', 'intern'], ['feminin', 'maskulin'], ['fiksi', 'fakta'],
  ['gagal', 'berhasil'], ['gemuk', 'kurus'], ['gegabah', 'berhati-hati'], ['gelap', 'terang'], ['global', 'lokal'], ['hemat', 'royal'], ['individual', 'kolektif'], ['jinak', 'liar'],
  ['kasar', 'halus'], ['kompleks', 'simpel'], ['konservatif', 'progresif'], ['kuantitas', 'kualitas'], ['langka', 'melimpah'], ['lancar', 'tersendat'], ['lugas', 'berbelit-belit'], ['maju', 'mundur'],
  ['modern', 'tradisional'], ['mudah', 'sukar'], ['muram', 'ceria'], ['nomaden', 'menetap'], ['otoriter', 'demokratis'], ['otentik', 'tiruan'], ['pandai', 'bodoh'], ['panjang', 'pendek'],
  ['pelit', 'dermawan'], ['prematur', 'matang'], ['produsen', 'konsumen'], ['rapat', 'renggang'], ['rapuh', 'kokoh'], ['ramai', 'sunyi'], ['rumit', 'mudah dipahami'],
  ['segar', 'layu'], ['sekuler', 'keagamaan'], ['fana', 'kekal'], ['serasi', 'janggal'], ['sinkron', 'tidak serempak'], ['sombong', 'rendah hati'], ['sporadis', 'terus-menerus'], ['subur', 'gersang'],
  ['tajam', 'tumpul'], ['tentatif', 'pasti'], ['teoretis', 'praktis'], ['terbuka', 'tertutup'], ['terpencar', 'terkumpul'], ['tunggal', 'jamak'], ['utopis', 'realistis'], ['vokal', 'pendiam'],
];
export const ANALOGI = [
  ['dokter', 'pasien', 'guru', 'murid', 'orang yang dilayani'], ['pena', 'menulis', 'pisau', 'memotong', 'alat dan gunanya'],
  ['petani', 'sawah', 'nelayan', 'laut', 'tempat bekerja'], ['kaki', 'sepatu', 'tangan', 'sarung tangan', 'bagian tubuh dan pelindungnya'],
  ['api', 'panas', 'es', 'dingin', 'benda dan sifatnya'], ['kuda', 'kandang', 'burung', 'sangkar', 'hewan dan tempatnya'],
  ['air', 'haus', 'makanan', 'lapar', 'penawar dan keadaannya'], ['mata', 'melihat', 'telinga', 'mendengar', 'indra dan fungsinya'],
  ['jam', 'waktu', 'termometer', 'suhu', 'alat dan yang diukurnya'], ['pelukis', 'lukisan', 'penulis', 'buku', 'pembuat dan karyanya'],
  ['ulat', 'kupu-kupu', 'berudu', 'katak', 'bentuk awal dan dewasanya'], ['kayu', 'meja', 'benang', 'kain', 'bahan dan hasilnya'],
  ['bulan', 'malam', 'matahari', 'siang', 'benda langit dan waktunya'], ['roda', 'mobil', 'sayap', 'pesawat', 'bagian dan kendaraannya'],
  ['sutradara', 'film', 'dalang', 'wayang', 'pengendali dan pertunjukannya'], ['tikus', 'kucing', 'rusa', 'harimau', 'mangsa dan pemangsanya'],
  ['haus', 'minum', 'lelah', 'istirahat', 'keadaan dan penawarnya'], ['celsius', 'suhu', 'kilogram', 'massa', 'satuan dan besarannya'],
  ['buku', 'perpustakaan', 'lukisan', 'galeri', 'benda dan tempat menyimpannya'], ['pilot', 'pesawat', 'nakhoda', 'kapal', 'pengemudi dan kendaraannya'],
  ['gunting', 'kertas', 'gergaji', 'kayu', 'alat dan yang dipotongnya'], ['singa', 'karnivora', 'sapi', 'herbivora', 'hewan dan golongan makanannya'],
  ['padi', 'petani', 'patung', 'pematung', 'hasil dan orang yang menghasilkannya'], ['kepala', 'topi', 'jari', 'cincin', 'bagian tubuh dan yang dikenakan'], ['ayam', 'telur', 'sapi perah', 'susu', 'hewan dan hasilnya'], ['mobil', 'garasi', 'pesawat terbang', 'hanggar', 'kendaraan dan tempat menyimpannya'],
  ['surat kabar', 'redaktur', 'sekolah', 'kepala sekolah', 'lembaga dan pemimpinnya'], ['lapar', 'makan', 'mengantuk', 'tidur', 'keadaan dan tindakan yang mengatasinya'], ['gelap', 'lampu', 'gerah', 'kipas angin', 'keadaan dan alat yang mengatasinya'], ['Jepang', 'yen', 'Thailand', 'baht', 'negara dan mata uangnya'],
  ['kucing', 'mengeong', 'kambing', 'mengembik', 'hewan dan suaranya'], ['kaca', 'pecah', 'kertas', 'sobek', 'benda dan cara rusaknya'], ['tembakau', 'rokok', 'gandum', 'roti', 'bahan dan hasil olahannya'],
  ['bola', 'tendang', 'kok', 'pukul', 'benda dan cara memainkannya'], ['gitar', 'dipetik', 'biola', 'digesek', 'alat musik dan cara memainkannya'], ['Merapi', 'gunung', 'Kapuas', 'sungai', 'nama dan jenisnya'], ['stasiun', 'kereta api', 'terminal', 'bus', 'tempat dan kendaraannya'],
  ['hakim', 'pengadilan', 'apoteker', 'apotek', 'pekerjaan dan tempatnya'], ['sepatu', 'pasang', 'telur', 'butir', 'benda dan kata bilangannya'], ['awal', 'akhir', 'terbit', 'terbenam', 'dua kata yang berlawanan'], ['besar', 'raksasa', 'dingin', 'membeku', 'sifat dan tingkat yang lebih kuat'],
  ['tangan', 'jari tangan', 'pohon', 'ranting', 'keseluruhan dan bagian ujungnya'], ['buku', 'halaman', 'rumah', 'ruangan', 'keseluruhan dan bagiannya'], ['hujan', 'banjir', 'kemarau panjang', 'kekeringan', 'penyebab dan akibatnya'], ['rajin', 'berhasil', 'ceroboh', 'gagal', 'sikap dan akibatnya'],
  ['kulit', 'pisang', 'cangkang', 'kerang', 'pelindung dan isinya'], ['kereta kuda', 'kuda', 'layang-layang', 'angin', 'benda dan penggeraknya'], ['tinta', 'pulpen', 'bensin', 'sepeda motor', 'isi yang membuat benda bekerja'], ['kompor', 'memasak', 'mesin jahit', 'menjahit baju', 'alat dan kegiatannya'],
  ['sekretaris', 'organisasi', 'panitera', 'pengadilan negeri', 'pencatat dan lembaganya'], ['kiper', 'gawang', 'satpam', 'gedung', 'penjaga dan yang dijaga'], ['naskah', 'pengarang', 'lagu', 'komponis', 'karya dan penciptanya'], ['fosil', 'paleontologi', 'gempa bumi', 'seismologi', 'objek dan ilmunya'],
  ['jantung', 'memompa darah', 'paru-paru', 'bernapas', 'organ dan kerjanya'], ['bayi', 'dewasa', 'tunas', 'pohon besar', 'tahap awal dan akhirnya'], ['pasien', 'sembuh', 'pelajar', 'lulus', 'orang dan tujuannya'], ['meteran', 'panjang benda', 'timbangan', 'berat benda', 'alat dan yang diukurnya'],
  ['nasabah', 'bank', 'penumpang', 'maskapai', 'pengguna dan penyedia jasanya'], ['arang', 'hitam', 'kapas', 'putih', 'benda dan warnanya'], ['garam', 'asin', 'empedu', 'pahit', 'benda dan rasanya'],
];
// Kata yang jawabannya berdekatan maknanya tidak dipasang sebagai pengecoh satu sama lain.
const DEKAT = `deviasi anomali diskrepansi paradoks|estimasi prediksi hipotesis probabilitas|cakap kapabel mahir tangkas andal|urgen krusial prioritas signifikan dominan fundamental|efektif efisien|konsisten konstan stagnan abadi|dampak imbas dominan
rasional logis|skeptis sangsi|akurat valid autentik niscaya cermat saksama legal|mediasi mediator netral|vakum hampa|kolaborasi partisipasi solidaritas mufakat|indikasi refleksi ilustrasi|andal bonafide tangguh|imitasi manipulasi fiktif|evaluasi revisi verifikasi renovasi
harmonis proporsional|norma baku|fundamental substansi krusial|motif insentif|visi orientasi prediksi|simultan spontan|toleransi solidaritas santun|otonom mandiri swasembada|kontemporer mutakhir|mufakat ratifikasi legal|paradoks kompetisi|relevan komitmen|elegan santun impresif|gigih tangguh|frustrasi jemu geram|tabiat tendensi motif|intuisi hipotesis|sinopsis substansi konklusi|peka saksama
relatif tentatif|abstrak utopis teoretis|boros hemat pelit|permanen fana nomaden labil akut dinamis sporadis|kompleks canggih rumit mudah|gelap muram|agresif vokal berani gegabah|akselerasi cepat lancar maju|sinkron serasi|individual tunggal terpencar divergen eksklusif heterogen terbuka|asli otentik artifisial fiksi
konservatif modern maju canggih|awam amatir pandai|langka defisit subur|rapuh labil|apatis antipati|global makro mayoritas|segar subur|ramai vokal|optimis utopis|positif pro kontra`.split(/[|\n]/).map((x) => x.split(' '));
const berdekatan = (a, b) => DEKAT.some((d) => d.includes(a) && d.includes(b));
function soalPasangan(r, bank, jenis) {
  const [kata, kunciKata] = r.pilih(bank);
  const lain = r.kocok(bank.filter(([k]) => k !== kata && !berdekatan(k, kata)).map(([, x]) => x)).slice(0, 4);
  const opsi = r.kocok([kunciKata, ...lain]);
  return { tanya: `${jenis === 'sinonim' ? 'Persamaan kata' : 'Lawan kata'} <b>${kata.toUpperCase()}</b> adalah ...`, opsi, kunci: opsi.indexOf(kunciKata),
    jelas: `${jenis === 'sinonim' ? 'Sinonim' : 'Antonim'} dari ${kata} adalah ${kunciKata}.`, jenis: jenis === 'sinonim' ? 'Sinonim' : 'Antonim' };
}
const ANALOGI_DEKAT = [['haus', 'lapar', 'gelap'], ['api', 'besar'], ['celsius', 'meteran', 'jam'], ['tangan', 'bayi', 'buku'], ['kiper', 'buku', 'sekretaris', 'hakim'], ['pelukis', 'naskah', 'padi']];
export function soalVerbal(r, mode = 'campuran') {
  const m = mode === 'campuran' ? r.pilih(['sinonim', 'antonim', 'analogi']) : mode;
  if (m === 'sinonim') return soalPasangan(r, SINONIM, 'sinonim');
  if (m === 'antonim') return soalPasangan(r, ANTONIM, 'antonim');
  const [a, b, c, d, rel] = r.pilih(ANALOGI);
  const mirip = (x) => ANALOGI_DEKAT.some((g) => g.includes(x[0]) && g.includes(a));
  const lain = r.kocok(ANALOGI.filter((x) => x[3] !== d && !mirip(x)).map((x) => x[3])).slice(0, 4);
  const opsi = r.kocok([d, ...lain]);
  return { tanya: `${a.toUpperCase()} : ${b.toUpperCase()} = ${c.toUpperCase()} : ...`, opsi, kunci: opsi.indexOf(d), jelas: `Hubungannya: ${rel}. ${a} : ${b} sama dengan ${c} : ${d}.`, jenis: 'Analogi' };
}

// ---------------------------------------------------------------- ketelitian (sama atau beda)
const NAMA_DEPAN = ['Ahmad', 'Siti', 'Budi', 'Dewi', 'Rizky', 'Nur', 'Agus', 'Rina', 'Hendra', 'Fitri', 'Yusuf', 'Lestari', 'Andi', 'Maya', 'Bayu'];
const NAMA_BELAKANG = ['Fauzi', 'Rahmawati', 'Santoso', 'Saputra', 'Hidayat', 'Wulandari', 'Pratama', 'Kurniawan', 'Permata', 'Setiawan', 'Maharani', 'Nugroho'];
const JALAN = ['Kenanga', 'Merdeka', 'Veteran', 'Pahlawan', 'Melati', 'Sudirman', 'Kartini', 'Diponegoro', 'Cempaka', 'Gatot Subroto'];
const MIRIP = { 0: '8', 1: '7', 3: '8', 5: '6', 6: '9', 8: '3', 9: '6', 2: '5', 4: '1', 7: '1', a: 'o', o: 'a', e: 'c', c: 'e', i: 'l', l: 'i', n: 'm', m: 'n', u: 'v', r: 'n', h: 'n', t: 'f', s: 'z' };
function digit(r, n) { let s = String(r.int(1, 9)); for (let i = 1; i < n; i++) s += r.int(0, 9); return s; }
const BUAT_TELITI = [
  (r) => digit(r, r.int(6, 9)),
  (r) => `${r.pilih(['KTP', 'NPWP', 'INV', 'PO', 'SPK', 'NIK'])}-${digit(r, 4)}-${String.fromCharCode(65 + r.int(0, 25))}${String.fromCharCode(65 + r.int(0, 25))}`,
  (r) => `${r.pilih(NAMA_DEPAN)} ${r.pilih(NAMA_BELAKANG)}`,
  (r) => `Jl. ${r.pilih(JALAN)} No. ${r.int(1, 120)} RT ${String(r.int(1, 15)).padStart(2, '0')}`,
  (r) => `${digit(r, 4)} ${digit(r, 4)} ${digit(r, 4)}`,
];
function ubahSedikit(r, s) {
  for (let coba = 0; coba < 20; coba++) {
    const cara = r.int(0, 2), i = r.int(0, s.length - 1), ch = s[i];
    const n2 = s[i + 1] || '', samaJenis = (/[0-9]/.test(ch) && /[0-9]/.test(n2)) || (/[a-z]/.test(ch) && /[a-z]/.test(n2)) || (/[A-Z]/.test(ch) && /[A-Z]/.test(n2));
    if (cara === 0 && samaJenis && ch !== n2) return s.slice(0, i) + n2 + ch + s.slice(i + 2);
    if (cara === 1 && MIRIP[ch.toLowerCase()] !== undefined) { const g = MIRIP[ch.toLowerCase()]; return s.slice(0, i) + (ch === ch.toUpperCase() && /[a-z]/i.test(ch) ? g.toUpperCase() : g) + s.slice(i + 1); }
    if (cara === 2 && /[0-9]/.test(ch)) { let g = String((Number(ch) + r.int(1, 8)) % 10); return s.slice(0, i) + g + s.slice(i + 1); }
  }
  return s + '1';
}
export function soalTeliti(r) {
  const a = r.pilih(BUAT_TELITI)(r), sama = r() < 0.5;
  const b = sama ? a : ubahSedikit(r, a);
  return { kiri: a, kanan: b, sama: a === b };
}
