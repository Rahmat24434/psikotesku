// Isi kuesioner kepribadian, minat, dan gaya belajar. Semua pernyataan ditulis sendiri untuk latihan, bukan dari alat tes resmi.
// Butir Big Five memakai gagasan pernyataan IPIP, yang bebas dipakai umum, dengan terjemahan sendiri.
import { el } from './acak.js?v=829d08ebc1';
import { kepalaHasil, batang, kutub, senarai } from './kuesioner.js?v=dec830c073';
const dua = (r, a, b) => ({ jenis: 'dua', opsi: r() < 0.5 ? [a, b] : [b, a] });
const jumlahkan = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };
const persen = (o, ks) => { const t = ks.reduce((a, k) => a + (o[k] || 0), 0) || 1, p = ks.map((k) => Math.round(((o[k] || 0) / t) * 100)); const s = 100 - p.reduce((a, b) => a + b, 0); if (s) p[p.indexOf(Math.max(...p))] += s; return p; };

// ================================================================ 16 tipe
const DIM = {
  EI: [['Setelah seharian bertemu banyak orang, saya merasa bersemangat', 'Setelah seharian bertemu banyak orang, saya butuh waktu sendiri'], ['Saya lebih mudah berpikir sambil berbicara', 'Saya memikirkan dulu, baru berbicara'], ['Di acara baru, saya menyapa orang lebih dulu', 'Di acara baru, saya menunggu disapa'], ['Saya senang bekerja di ruangan yang ramai', 'Saya bekerja lebih baik di tempat yang tenang'], ['Teman saya banyak dan dari berbagai kalangan', 'Teman dekat saya sedikit tetapi akrab'], ['Akhir pekan paling menyenangkan bila ada acara bersama', 'Akhir pekan paling menyenangkan bila bisa santai di rumah'], ['Kabar baik langsung saya ceritakan kepada banyak orang', 'Kabar baik saya ceritakan kepada beberapa orang saja'], ['Saya nyaman menjadi pusat perhatian', 'Saya lebih nyaman bekerja di balik layar'], ['Saya lebih suka menelepon', 'Saya lebih suka mengirim pesan'], ['Dalam rapat, saya sering berbicara lebih dulu', 'Dalam rapat, saya mendengarkan sampai jelas dulu']],
  SN: [['Saya percaya pada cara yang sudah terbukti', 'Saya percaya pada gagasan yang belum pernah dicoba'], ['Saya memperhatikan rincian dan angka', 'Saya memperhatikan gambaran besarnya'], ['Saya suka petunjuk langkah demi langkah', 'Saya suka menemukan caranya sendiri'], ['Saya senang membicarakan hal nyata sehari-hari', 'Saya senang membicarakan kemungkinan di masa depan'], ['Saya mengingat kejadian persis seperti adanya', 'Saya lebih ingat kesan dan maknanya'], ['Saya belajar paling cepat lewat praktik', 'Saya belajar paling cepat setelah memahami konsepnya'], ['Saat membeli barang, saya melihat kegunaannya', 'Saat membeli barang, saya tertarik pada keunikannya'], ['Masalah saya selesaikan dengan cara yang biasa dipakai', 'Masalah saya selesaikan dengan mencoba cara baru'], ['Orang menyebut saya realistis', 'Orang menyebut saya penuh ide'], ['Laporan saya penuh data yang lengkap', 'Laporan saya menonjolkan gagasan utamanya']],
  TF: [['Saya memutuskan berdasarkan alasan yang logis', 'Saya memutuskan dengan menimbang perasaan orang'], ['Kritik yang jujur lebih penting daripada kata yang manis', 'Menjaga perasaan lebih penting saat memberi kritik'], ['Aturan harus berlaku sama untuk semua orang', 'Aturan boleh dilonggarkan bila keadaannya khusus'], ['Saat teman bercerita masalah, saya menawarkan jalan keluar', 'Saat teman bercerita masalah, saya mendengarkan dan menemani'], ['Saya tetap santai saat berdebat', 'Saya tidak nyaman bila ada perdebatan'], ['Saya bangga bila dianggap ahli', 'Saya bangga bila dianggap peduli'], ['Usulan saya nilai dari untung ruginya', 'Usulan saya nilai dari dampaknya bagi orang'], ['Saya mudah menolak permintaan yang tidak masuk akal', 'Saya sulit menolak permintaan teman'], ['Bersikap adil lebih utama daripada berbelas kasihan', 'Berbelas kasihan lebih utama daripada bersikap kaku'], ['Saya mencari celah dalam rencana supaya rencananya kuat', 'Saya mencari hal baik dalam rencana supaya tim semangat']],
  JP: [['Saya membuat daftar tugas dan mengikutinya', 'Saya mengerjakan yang terasa paling penting saat itu'], ['Pekerjaan saya selesai jauh sebelum tenggat', 'Saya bekerja paling baik menjelang tenggat'], ['Saya merencanakan liburan dengan rinci', 'Saya suka liburan yang mengalir saja'], ['Meja kerja saya rapi dan teratur', 'Meja kerja saya berantakan, tetapi saya tahu letaknya'], ['Saya gelisah bila rencana berubah mendadak', 'Perubahan mendadak terasa menyenangkan'], ['Saya lega setelah keputusan diambil', 'Saya suka membuka pilihan selama mungkin'], ['Saya menyelesaikan satu hal sebelum memulai yang lain', 'Saya mengerjakan beberapa hal sekaligus'], ['Saya datang lebih awal dari waktu janji', 'Saya sering datang di menit terakhir'], ['Jadwal yang tetap membuat saya nyaman', 'Jadwal yang tetap membuat saya bosan'], ['Saya membaca petunjuk sampai selesai sebelum mulai', 'Saya langsung mulai dan belajar sambil jalan']],
};
const NAMA_DIM = { E: 'Ekstrover', I: 'Introver', S: 'Fakta (sensing)', N: 'Gagasan (intuition)', T: 'Logika (thinking)', F: 'Perasaan (feeling)', J: 'Terencana (judging)', P: 'Luwes (perceiving)' };
const TIPE = {
  ISTJ: ['Penjaga keteraturan', 'Tenang, teliti, dan bisa diandalkan. Kamu bekerja menurut fakta dan aturan yang jelas, lalu menyelesaikan apa yang sudah dijanjikan.', ['Rapi mengelola data dan jadwal', 'Konsisten dari awal sampai akhir', 'Bertanggung jawab tanpa perlu diawasi'], ['Beri kesempatan pada cara baru walaupun cara lama masih jalan', 'Sampaikan penghargaan kepada rekan, tidak cukup dalam hati'], 'akuntan, auditor, staf administrasi, analis data, teknisi, pengelola logistik'],
  ISFJ: ['Penopang yang setia', 'Hangat, sabar, dan peka pada kebutuhan orang lain. Kamu lebih suka membantu dengan tindakan nyata daripada banyak bicara.', ['Telaten merawat orang dan pekerjaan', 'Ingat hal kecil tentang orang lain', 'Setia pada tim dan janji'], ['Belajar menolak permintaan yang berlebihan', 'Ceritakan bebanmu sebelum menumpuk'], 'perawat, guru, staf layanan pelanggan, pustakawan, ahli gizi, administrasi'],
  INFJ: ['Pendengar berwawasan', 'Pendiam tetapi punya arah yang kuat. Kamu memahami orang secara mendalam dan ingin pekerjaanmu berarti bagi orang lain.', ['Mudah memahami perasaan orang', 'Berpikir jauh ke depan', 'Teguh pada nilai yang diyakini'], ['Jangan menunggu semuanya sempurna', 'Sisihkan waktu untuk dirimu sendiri'], 'konselor, guru, penulis, pengembang SDM, peneliti sosial, psikolog'],
  INTJ: ['Perancang strategi', 'Mandiri dan suka menyusun rencana jangka panjang. Kamu cepat melihat pola dan ingin sistem bekerja lebih baik.', ['Melihat masalah secara utuh', 'Tekun mengejar tujuan', 'Berani mengusulkan perubahan'], ['Jelaskan alasanmu dengan bahasa yang mudah', 'Dengarkan masukan sebelum menutup pembahasan'], 'analis sistem, insinyur, peneliti, perencana, konsultan, pengembang perangkat lunak'],
  ISTP: ['Pemecah masalah praktis', 'Tenang, cekatan, dan suka tahu cara kerja sesuatu. Kamu paling hidup saat ada masalah nyata yang harus dibereskan.', ['Tenang saat keadaan genting', 'Terampil memakai alat', 'Mencari cara paling sederhana'], ['Beri kabar kepada tim tentang kemajuanmu', 'Selesaikan juga bagian yang membosankan'], 'mekanik, teknisi, operator mesin, pilot, analis forensik, programmer'],
  ISFP: ['Pekarya yang hangat', 'Lembut, terbuka, dan menikmati keindahan. Kamu menunjukkan diri lewat karya dan perbuatan, bukan lewat kata-kata.', ['Peka pada warna, bentuk, dan suasana', 'Mudah menyesuaikan diri', 'Menghargai perbedaan'], ['Rencanakan langkah lebih awal', 'Berani menyampaikan pendapat yang berbeda'], 'desainer, fotografer, juru masak, fisioterapis, perajin, penata taman'],
  INFP: ['Penjaga nilai', 'Idealis dan penuh empati. Kamu ingin pekerjaan yang sejalan dengan hati, dan punya dunia gagasan yang kaya.', ['Kreatif mengungkapkan gagasan', 'Tulus membantu orang', 'Setia pada prinsip'], ['Pecah cita-cita besar menjadi langkah kecil', 'Jangan menganggap semua kritik bersifat pribadi'], 'penulis, penerjemah, konselor, editor, pekerja sosial, guru'],
  INTP: ['Penelaah gagasan', 'Ingin tahu dan suka membongkar sebuah persoalan sampai ke dasarnya. Kamu menikmati kebebasan berpikir.', ['Analisis yang tajam', 'Menemukan kesalahan logika', 'Terbuka pada teori baru'], ['Tentukan batas waktu supaya gagasan jadi hasil', 'Perhatikan juga perasaan lawan bicara'], 'programmer, peneliti, analis data, arsitek, dosen, perancang sistem'],
  ESTP: ['Penggerak lapangan', 'Berani, cepat tanggap, dan suka bertindak langsung. Kamu belajar paling cepat dengan mencoba.', ['Cepat membaca keadaan', 'Pandai bernegosiasi', 'Tidak takut mencoba'], ['Pertimbangkan akibat jangka panjang', 'Selesaikan yang sudah dimulai'], 'tenaga penjualan, wirausaha, petugas darurat, pengawas proyek, atlet, penyelenggara acara'],
  ESFP: ['Penyemangat suasana', 'Ceria, spontan, dan mudah akrab. Kamu membuat orang di sekitarmu merasa diterima.', ['Menghidupkan suasana', 'Peka pada kebutuhan orang', 'Praktis dan cekatan'], ['Buat rencana keuangan dan jadwal sederhana', 'Hadapi masalah yang tidak menyenangkan lebih awal'], 'pemandu wisata, presenter, guru TK, humas, awak kabin, penata acara'],
  ENFP: ['Pembuka peluang', 'Antusias dan penuh ide. Kamu senang menghubungkan orang dan melihat kemungkinan di mana-mana.', ['Menularkan semangat', 'Kreatif dan cepat menghubungkan gagasan', 'Mudah membangun hubungan'], ['Pilih sedikit prioritas dan tuntaskan', 'Catat rincian supaya tidak terlewat'], 'pemasar, jurnalis, pelatih, pembuat konten, pengembang SDM, wirausaha'],
  ENTP: ['Penantang gagasan', 'Cerdik, suka berdebat, dan tidak betah dengan jawaban "dari dulu memang begitu".', ['Cepat menemukan peluang', 'Lihai menyusun argumen', 'Berani mencoba yang baru'], ['Bedakan berdebat dengan menyerang', 'Dampingi ide sampai selesai dikerjakan'], 'wirausaha, pengacara, konsultan, pengembang produk, periklanan, peneliti pasar'],
  ESTJ: ['Pengatur pekerjaan', 'Tegas, praktis, dan suka hasil yang jelas. Kamu pandai membagi tugas dan memastikan semuanya selesai.', ['Mengatur orang dan sumber daya', 'Memegang komitmen', 'Berani mengambil keputusan'], ['Beri ruang untuk cara kerja yang berbeda', 'Dengarkan alasan di balik kesalahan'], 'manajer operasional, pengawas, kepala proyek, perbankan, administrasi pemerintahan, perwira'],
  ESFJ: ['Perekat tim', 'Ramah, peduli, dan suka keteraturan. Kamu menjaga supaya semua orang merasa dilibatkan.', ['Membangun kerja sama', 'Teratur dan bertanggung jawab', 'Peka pada suasana kelompok'], ['Tidak semua orang harus dibuat senang', 'Terima perubahan sedikit demi sedikit'], 'staf SDM, guru, perawat, layanan pelanggan, humas, penyelenggara acara'],
  ENFJ: ['Pembimbing', 'Hangat dan pandai menggerakkan orang. Kamu senang melihat orang lain berkembang.', ['Mendorong orang mencapai potensinya', 'Pandai berbicara dan mendengarkan', 'Terencana'], ['Jangan menanggung masalah semua orang', 'Berani menyampaikan hal yang tidak enak didengar'], 'guru, pelatih, manajer tim, konselor, penyuluh, pengembang SDM'],
  ENTJ: ['Pemimpin bertujuan', 'Percaya diri, cepat memutuskan, dan suka menyusun strategi. Kamu ingin tujuan besar tercapai.', ['Melihat arah jangka panjang', 'Tegas dan terorganisasi', 'Memacu tim mencapai target'], ['Beri waktu bagi orang lain untuk mengikuti', 'Rayakan proses, bukan hanya hasil'], 'manajer, konsultan, wirausaha, pengacara, perencana bisnis, direktur'],
};
export const TIPE16 = {
  id: 'tipe16', nama: 'Tes 16 tipe kepribadian',
  susun: (r) => { const o = Object.entries(DIM).flatMap(([d, xs]) => xs.map(([a, b]) => dua(r, { t: a, k: d[0] }, { t: b, k: d[1] }))); return r.kocok(o); },
  hasil(w, { butir, jawab }) {
    const s = {}; butir.forEach((b, i) => jumlahkan(s, b.opsi[jawab[i]].k));
    const kode = ['EI', 'SN', 'TF', 'JP'].map((d) => ((s[d[0]] || 0) >= (s[d[1]] || 0) ? d[0] : d[1])).join(''), [jl, ket, kuat, jaga, kerja] = TIPE[kode];
    const tipis = ['EI', 'SN', 'TF', 'JP'].filter((d) => Math.abs((s[d[0]] || 0) - (s[d[1]] || 0)) <= 2);
    w.replaceChildren(...[kepalaHasil(`${kode}: ${jl}`), el('p', { class: 'lede' }, ket), kutub(['EI', 'SN', 'TF', 'JP'].map((d) => { const [a, b] = persen(s, [d[0], d[1]]); return [NAMA_DIM[d[0]], a, NAMA_DIM[d[1]], b]; })),
      el('div', { class: 'dua-kolom' }, senarai('Kekuatanmu', kuat), senarai('Yang perlu dijaga', jaga)), el('h3', {}, 'Pekerjaan yang sering cocok'), el('p', {}, kerja[0].toUpperCase() + kerja.slice(1) + '. Ini hanya gambaran. Orang dengan tipe apa pun bisa berhasil di pekerjaan mana pun.'),
      tipis.length ? el('p', { class: 'kecil' }, `Selisih di ${tipis.map((d) => `${NAMA_DIM[d[0]].split(' ')[0].toLowerCase()} dan ${NAMA_DIM[d[1]].split(' ')[0].toLowerCase()}`).join(', serta ')} tipis, jadi hurufnya bisa berubah bila kamu mengulang tes.`) : null].filter(Boolean));
    return { sesi: kode, utama: kode, label: jl, rincian: ['EI', 'SN', 'TF', 'JP'].slice(0, 3).map((d) => { const m = (s[d[0]] || 0) >= (s[d[1]] || 0) ? d[0] : d[1]; return [Math.max(...persen(s, [d[0], d[1]])) + '%', NAMA_DIM[m].split(' ')[0].toLowerCase()]; }), ringkas: `${kode} (${jl})` };
  },
};

// ================================================================ empat temperamen
const TEMP = [
  ['Saat berkenalan dengan orang baru, saya biasanya ...', 'cepat akrab dan banyak bercerita', 'langsung ke pokok pembicaraan', 'mengamati dulu sebelum membuka diri', 'ramah, tetapi lebih banyak mendengarkan'],
  ['Saat mendapat tugas besar, saya ...', 'mengajak teman supaya lebih seru', 'segera menentukan target dan mulai', 'menyusun rencana yang rinci', 'mengerjakannya pelan tetapi pasti'],
  ['Saat ada masalah, saya ...', 'berusaha mencairkan suasana', 'mengambil alih dan mencari jalan keluar', 'mencari penyebabnya sampai tuntas', 'menenangkan semua orang dulu'],
  ['Yang paling mengganggu saya adalah ...', 'suasana yang membosankan', 'pekerjaan yang lambat', 'hasil yang asal-asalan', 'pertengkaran'],
  ['Teman menyebut saya ...', 'ceria', 'tegas', 'teliti', 'sabar'],
  ['Kelemahan yang sering saya dengar tentang diri saya ...', 'suka lupa', 'tidak sabaran', 'terlalu banyak pertimbangan', 'terlalu santai'],
  ['Saat rapat, saya ...', 'melontarkan banyak ide spontan', 'mendorong supaya cepat diputuskan', 'menanyakan data dan rinciannya', 'mencari titik temu'],
  ['Saat marah, saya ...', 'meledak sebentar lalu lupa', 'mengatakannya langsung', 'diam dan memikirkannya lama', 'menghindar supaya tidak ribut'],
  ['Saat libur, saya memilih ...', 'berkumpul dengan banyak teman', 'melakukan kegiatan yang menantang', 'menekuni hobi sendirian', 'beristirahat di rumah'],
  ['Cara saya berbelanja ...', 'membeli yang menarik perhatian', 'tahu yang dicari, beli, lalu pulang', 'membandingkan harga dan mutu', 'membeli yang biasa dipakai'],
  ['Dalam kelompok, saya sering menjadi ...', 'penghidup suasana', 'pengambil keputusan', 'pemeriksa mutu', 'penengah'],
  ['Saat dipuji, saya ...', 'senang dan bercerita lebih banyak', 'merasa itu memang hasil kerja saya', 'memikirkan apa yang masih kurang', 'tersenyum dan berterima kasih'],
  ['Kamar atau meja saya ...', 'penuh warna dan barang kenangan', 'seperlunya supaya cepat dipakai', 'tertata menurut tempatnya', 'yang penting nyaman'],
  ['Saat terjadi perubahan mendadak, saya ...', 'menganggapnya petualangan', 'langsung menyusun langkah baru', 'cemas karena rencana buyar', 'menyesuaikan pelan-pelan'],
  ['Saya paling bersemangat bila ...', 'mendapat perhatian dan tepuk tangan', 'mencapai target', 'hasilnya sempurna', 'semua orang rukun'],
  ['Cara saya berbicara ...', 'ekspresif dan banyak cerita', 'singkat dan jelas', 'hati-hati memilih kata', 'tenang dan pelan'],
  ['Saat ada janji bertemu, saya ...', 'kadang terlambat karena mengobrol dulu', 'tepat waktu dan ingin langsung mulai', 'datang lebih awal supaya siap', 'santai, asal tidak terlalu terlambat'],
  ['Saat teman sedih, saya ...', 'menghiburnya supaya tertawa', 'memberi saran yang harus dilakukan', 'ikut merasakan dan memikirkannya', 'menemaninya tanpa banyak bicara'],
  ['Saat bermain gim, saya ...', 'bermain demi serunya', 'bermain untuk menang', 'mempelajari strateginya', 'bermain untuk mengisi waktu'],
  ['Yang saya cari dari pekerjaan ...', 'suasana yang menyenangkan', 'tantangan dan kewenangan', 'kesempatan bekerja dengan mutu tinggi', 'ketenangan dan kestabilan'],
];
const TM = {
  S: ['Sanguinis', 'Ceria, mudah bergaul, dan penuh semangat. Kamu cepat akrab dan membuat suasana jadi hidup.', ['Pandai mencairkan suasana', 'Optimis dan mudah memaafkan', 'Berani tampil di depan orang'], ['Mudah teralih, jadi catat janji dan tenggat', 'Dengarkan sampai selesai sebelum menanggapi']],
  K: ['Koleris', 'Tegas, mandiri, dan berorientasi hasil. Kamu suka memimpin dan cepat mengambil keputusan.', ['Berani mengambil keputusan', 'Gigih mengejar target', 'Percaya diri menghadapi masalah'], ['Kurangi nada memerintah', 'Beri waktu bagi orang yang bekerja lebih pelan']],
  M: ['Melankolis', 'Teliti, mendalam, dan menjunjung mutu. Kamu memikirkan sesuatu sampai ke rinciannya.', ['Teliti dan terencana', 'Peka dan setia pada teman', 'Hasil kerja rapi'], ['Jangan terlalu keras pada diri sendiri', 'Tetapkan batas waktu untuk menimbang']],
  P: ['Plegmatis', 'Tenang, sabar, dan cinta damai. Kamu menjadi penengah yang membuat orang merasa nyaman.', ['Tenang di tengah tekanan', 'Pendengar yang baik', 'Mudah bekerja sama'], ['Berani menyampaikan keberatan', 'Mulai lebih awal, jangan menunda']],
};
export const TEMPERAMEN = {
  id: 'temperamen', nama: 'Tes 4 temperamen',
  susun: (r) => r.kocok(TEMP.map(([q, s, k, m, p]) => ({ jenis: 'empat', tanya: q, opsi: r.kocok([{ t: s, k: 'S' }, { t: k, k: 'K' }, { t: m, k: 'M' }, { t: p, k: 'P' }]) }))),
  hasil(w, { butir, jawab }) {
    const s = {}; butir.forEach((b, i) => jumlahkan(s, b.opsi[jawab[i]].k)); const ks = ['S', 'K', 'M', 'P'], p = persen(s, ks), u = ks.map((k, i) => [k, p[i]]).sort((a, b) => b[1] - a[1]), [a, b] = u, A = TM[a[0]], C = TM[b[0]], ganda = b[1] >= 25;
    w.replaceChildren(kepalaHasil(ganda ? `${A[0]} dengan ${C[0].toLowerCase()}` : A[0]), el('p', { class: 'lede' }, A[1]), batang(u.map(([k, v], i) => [TM[k][0], v, '', i === 0])), el('div', { class: 'dua-kolom' }, senarai('Kekuatanmu', A[2]), senarai('Yang perlu dijaga', A[3])),
      el('h3', {}, `Sisi keduamu: ${C[0].toLowerCase()}`), el('p', {}, C[1] + ' Hampir semua orang adalah campuran beberapa temperamen, jadi baca juga bagian ini.'));
    return { sesi: A[0], utama: A[0], label: `${a[1]}%, lalu ${C[0].toLowerCase()} ${b[1]}%`, rincian: u.slice(0, 3).map(([k, v]) => [v + '%', TM[k][0].toLowerCase()]), ringkas: `${A[0].toLowerCase()} ${a[1]}%, ${C[0].toLowerCase()} ${b[1]}%` };
  },
};

// ================================================================ DISC
const DISC_B = `Berani mengambil keputusan|Mudah bergaul|Sabar|Teliti
Suka tantangan|Penuh semangat|Setia|Mengikuti prosedur
Langsung pada tujuan|Pandai meyakinkan orang|Pendengar yang baik|Mengutamakan ketepatan
Ingin menang|Suka bercanda|Tenang|Berhati-hati
Tegas|Ramah|Mudah diajak bekerja sama|Rapi
Cepat bertindak|Spontan|Konsisten|Banyak pertimbangan
Berani berbeda pendapat|Senang tampil|Menghindari pertengkaran|Menuntut bukti
Mandiri|Hangat|Suka membantu|Terencana
Mengutamakan hasil|Mengutamakan hubungan|Mengutamakan kerukunan|Mengutamakan mutu
Memimpin|Menginspirasi|Mendukung|Menganalisis
Percaya diri|Optimis|Rendah hati|Kritis
Tidak suka menunggu|Tidak suka sendirian|Tidak suka perubahan mendadak|Tidak suka kesalahan
Kuat pendirian|Ekspresif|Pengertian|Objektif
Berani menanggung risiko|Berani tampil beda|Berjalan stabil|Memeriksa ulang
Suka bersaing|Antusias|Bisa diandalkan|Sistematis
Menentukan arah|Membangun suasana|Menjaga kekompakan|Menjaga standar
Blak-blakan|Banyak cerita|Bicara lembut|Bicara seperlunya
Mengejar target|Mencari pengakuan|Mencari ketenangan|Mencari kepastian
Pantang menyerah|Mudah akrab di keramaian|Telaten|Cermat menghitung
Suka kewenangan|Suka kebebasan|Suka kebersamaan|Suka keteraturan
Mengambil inisiatif|Mengajak orang lain|Mengikuti kesepakatan|Mengikuti aturan
Melihat hasil akhirnya|Melihat orangnya|Melihat prosesnya|Melihat rinciannya
Berterus terang|Murah senyum|Tidak banyak menuntut|Tidak gegabah
Menyukai kendali|Menyukai pujian|Menyukai suasana akrab|Menyukai fakta`.split('\n').map((b) => b.split('|'));
const DC = {
  D: ['Dominan', 'Kamu bergerak cepat menuju hasil, berani memutuskan, dan nyaman dengan tantangan.', ['Memulai dan memimpin', 'Mengambil keputusan sulit', 'Bekerja dengan target jelas'], ['Jelaskan alasan, bukan hanya perintah', 'Perhatikan rincian sebelum bertindak'], 'Bicara langsung pada intinya, beri pilihan, dan tunjukkan hasilnya.'],
  I: ['Pengaruh', 'Kamu mudah bergaul, bersemangat, dan pandai meyakinkan orang lewat hubungan yang hangat.', ['Membangun jaringan', 'Menyemangati tim', 'Menyampaikan ide'], ['Tuliskan rencana dan tenggat', 'Tahan diri untuk tidak menjanjikan terlalu banyak'], 'Mulai dengan obrolan ringan, beri apresiasi, dan sisakan ruang untuk ide.'],
  S: ['Stabil', 'Kamu sabar, setia, dan menjaga supaya tim tetap rukun. Kamu bekerja konsisten walaupun tidak disorot.', ['Menjaga hubungan baik', 'Bekerja konsisten', 'Mendengarkan'], ['Sampaikan keberatan sebelum terlambat', 'Latih diri menghadapi perubahan'], 'Beri waktu menyesuaikan diri, bicara dengan tenang, dan jelaskan perubahan lebih awal.'],
  C: ['Cermat', 'Kamu teliti, sistematis, dan ingin segala sesuatu benar. Keputusanmu berdasar data.', ['Menganalisis', 'Menjaga mutu', 'Menyusun prosedur'], ['Tetapkan batas waktu menganalisis', 'Sampaikan kritik dengan lebih hangat'], 'Siapkan data, jelaskan rinciannya, dan beri waktu untuk memeriksa.'],
};
export const DISC = {
  id: 'disc', nama: 'Tes DISC',
  susun: (r) => r.kocok(DISC_B).map((b) => ({ jenis: 'pk', opsi: r.kocok(b.map((t, i) => ({ t, k: 'DISC'[i] }))) })),
  hasil(w, { butir, jawab }) {
    const p = {}, k = {}; butir.forEach((b, i) => { jumlahkan(p, b.opsi[jawab[i].p].k); jumlahkan(k, b.opsi[jawab[i].k].k); }); const ks = ['D', 'I', 'S', 'C'], sel = ks.map((x) => [x, (p[x] || 0) - (k[x] || 0)]).sort((a, b) => b[1] - a[1]), A = DC[sel[0][0]], C = DC[sel[1][0]], ganda = sel[1][1] > 0;
    const kode = sel[0][0] + (ganda ? sel[1][0] : '');
    w.replaceChildren(kepalaHasil(`Pola ${kode}: ${A[0]}${ganda ? ' dan ' + C[0].toLowerCase() : ''}`), el('p', { class: 'lede' }, A[1] + (ganda ? ' ' + C[1] : '')),
      el('div', { class: 'tabel-wadah' }, el('table', { class: 'riwayat' }, el('thead', {}, el('tr', {}, el('th', {}, 'Gaya'), el('th', {}, 'Paling'), el('th', {}, 'Kurang'), el('th', {}, 'Selisih'))), el('tbody', {}, ...ks.map((x) => el('tr', {}, el('td', {}, `${x} (${DC[x][0].toLowerCase()})`), el('td', {}, String(p[x] || 0)), el('td', {}, String(k[x] || 0)), el('td', {}, String((p[x] || 0) - (k[x] || 0)))))))),
      batang(ks.map((x) => [`${x} ${DC[x][0]}`, Math.round((((p[x] || 0) - (k[x] || 0) + 24) / 48) * 100), '', x === sel[0][0]])),
      el('div', { class: 'dua-kolom' }, senarai('Kekuatanmu', [...A[2], ...(ganda ? C[2].slice(0, 1) : [])]), senarai('Yang perlu dijaga', [...A[3], ...(ganda ? C[3].slice(0, 1) : [])])), el('h3', {}, 'Cara orang lain bekerja denganmu'), el('p', {}, A[4]),
      el('p', { class: 'kecil' }, 'Kolom Paling sering dibaca sebagai gaya yang ingin kamu tampilkan, kolom Kurang sebagai sisi yang kamu hindari, dan selisihnya sebagai gambaran umum.'));
    return { sesi: kode, utama: kode, label: A[0] + (ganda ? ' dan ' + C[0].toLowerCase() : ''), rincian: sel.slice(0, 3).map(([x, v]) => [(v > 0 ? '+' : '') + v, DC[x][0].toLowerCase()]), ringkas: `pola ${kode} (${A[0].toLowerCase()}${ganda ? ' dan ' + C[0].toLowerCase() : ''})` };
  },
};

// ================================================================ gaya kerja (45 pasangan, gaya PAPI dan EPPS)
const GAYA = {
  L: ['Memimpin', 'Dorongan mengarahkan orang dan mengambil keputusan', `Saya senang mengarahkan pekerjaan orang lain|Saya nyaman mengambil keputusan untuk kelompok|Saya sering diminta menjadi ketua|Saya berani menegur anggota yang lalai|Saya suka membagi tugas kepada tim|Saya siap menanggung akibat keputusan tim|Saya maju saat tidak ada yang memimpin|Saya senang membimbing orang baru|Saya ingin pendapat saya menentukan arah kelompok`],
  G: ['Kerja keras', 'Ketekunan dan daya tahan mengerjakan tugas', `Saya tetap bekerja walaupun sudah lelah|Saya rela menambah jam kerja supaya tugas selesai|Saya sulit berhenti sebelum pekerjaan beres|Saya mengerjakan tugas berat tanpa mengeluh|Saya tetap tekun pada pekerjaan yang membosankan|Saya lebih suka sibuk daripada menganggur|Saya mencoba lagi setelah gagal|Saya mengerahkan tenaga penuh untuk setiap tugas|Saya terbiasa bekerja dengan tempo cepat`],
  O: ['Teratur', 'Kebiasaan merencanakan dan menata pekerjaan', `Saya menyusun rencana sebelum mulai bekerja|Saya menyimpan barang di tempat yang tetap|Saya mencatat jadwal dengan rapi|Saya mengerjakan tugas sesuai urutan|Saya tidak suka tempat kerja yang berantakan|Saya membagi pekerjaan besar menjadi langkah kecil|Saya menyiapkan perlengkapan sehari sebelumnya|Saya punya kebiasaan kerja yang tetap|Saya menata berkas supaya mudah dicari`],
  T: ['Kerja sama', 'Kebutuhan bekerja bersama dan menjaga hubungan', `Saya lebih suka bekerja dalam kelompok|Saya senang membantu rekan yang kesulitan|Saya menjaga hubungan baik dengan semua rekan|Saya mendahulukan kepentingan tim|Saya mau mendengarkan pendapat yang berbeda|Saya berbagi informasi dengan rekan|Saya nyaman bila suasana tim akrab|Saya mengajak rekan yang pendiam ikut berbicara|Saya ikut senang atas keberhasilan rekan`],
  M: ['Mandiri', 'Kemampuan bekerja tanpa banyak arahan', `Saya bisa bekerja tanpa banyak diarahkan|Saya menentukan sendiri cara mengerjakan tugas|Saya mencari jawaban sendiri sebelum bertanya|Saya tidak mudah terpengaruh pendapat orang|Saya nyaman mengerjakan tugas sendirian|Saya memulai tanpa menunggu perintah|Saya mengandalkan kemampuan sendiri|Saya tidak suka diawasi terlalu ketat|Saya bertanggung jawab atas pilihan sendiri`],
  D: ['Teliti', 'Perhatian pada rincian dan ketepatan', `Saya memeriksa ulang pekerjaan sebelum diserahkan|Saya cepat melihat kesalahan kecil|Saya membaca petunjuk sampai selesai|Saya menghitung dua kali supaya pasti|Saya tidak puas bila masih ada yang kurang tepat|Saya memperhatikan hal kecil yang sering terlewat|Saya mencocokkan data dengan sumbernya|Saya memilih pelan asal hasilnya benar|Saya membuat catatan yang lengkap`],
  I: ['Gagasan baru', 'Keterbukaan pada perubahan dan cara baru', `Saya suka mencoba cara kerja yang baru|Saya sering punya ide yang tidak terpikirkan orang lain|Saya cepat bosan dengan cara yang sama|Saya senang belajar hal yang belum pernah saya coba|Saya menikmati pekerjaan yang berubah-ubah|Saya suka memperbaiki cara kerja yang sudah ada|Saya tertarik pada teknologi baru|Saya senang mencari jalan keluar yang tidak biasa|Saya menyambut perubahan dengan senang hati`],
  A: ['Prestasi', 'Keinginan mencapai target dan berkembang', `Saya menetapkan target yang tinggi|Saya ingin hasil kerja saya lebih baik daripada orang lain|Saya terpacu oleh persaingan|Saya mengukur kemajuan saya sendiri|Saya ingin terus naik jabatan|Saya menyukai tugas yang menantang|Saya kecewa bila hasil saya biasa saja|Saya terus belajar supaya lebih ahli|Saya bangga bila melampaui target`],
  E: ['Tenang', 'Pengendalian diri saat menghadapi tekanan', `Saya tetap tenang di bawah tekanan|Saya tidak mudah tersinggung|Saya berpikir dulu sebelum menanggapi kritik|Saya bisa menahan marah|Saya cepat pulih setelah kecewa|Saya tidak panik saat ada masalah mendadak|Saya menerima kritik dengan lapang dada|Saya sabar menghadapi orang yang sulit|Saya tidak membawa masalah pribadi ke tempat kerja`],
  R: ['Patuh aturan', 'Kedisiplinan mengikuti prosedur dan janji', `Saya mengikuti prosedur walaupun tidak diawasi|Saya datang tepat waktu|Saya menghormati keputusan atasan|Saya meminta izin sebelum mengubah cara kerja|Saya tidak suka jalan pintas yang melanggar aturan|Saya melaporkan pekerjaan sesuai yang diminta|Saya mematuhi aturan keselamatan kerja|Saya menepati janji kepada siapa pun|Saya menjaga rahasia yang dipercayakan kepada saya`],
};
export const GAYA_KERJA = {
  id: 'gayakerja', nama: 'Tes gaya kerja',
  susun(r) {
    const ks = Object.keys(GAYA), kal = {}; for (const k of ks) kal[k] = r.kocok(GAYA[k][2].split('|')); const o = [];
    for (let i = 0; i < 10; i++) for (let j = i + 1; j < 10; j++) o.push(dua(r, { t: kal[ks[i]].pop(), k: ks[i] }, { t: kal[ks[j]].pop(), k: ks[j] }));
    const u = r.kocok(o), ulang = u.slice(0, 20).filter((_, i) => i % 4 === 0).map((b) => ({ ...b, opsi: [b.opsi[1], b.opsi[0]], ulang: b }));
    return [...u, ...r.kocok(ulang)];
  },
  hasil(w, { butir, jawab }) {
    const s = {}; let sama = 0, nu = 0; butir.forEach((b, i) => { const p = b.opsi[jawab[i]]; if (b.ulang) { nu++; const j = butir.indexOf(b.ulang); if (b.ulang.opsi[jawab[j]].t === p.t) sama++; } else jumlahkan(s, p.k); });
    const u = Object.keys(GAYA).map((k) => [k, s[k] || 0]).sort((a, b) => b[1] - a[1]);
    w.replaceChildren(kepalaHasil(`Paling menonjol: ${GAYA[u[0][0]][0].toLowerCase()} dan ${GAYA[u[1][0]][0].toLowerCase()}`), batang(u.map(([k, v], i) => [GAYA[k][0], v, GAYA[k][1], i < 3]), { maks: 9, akhiran: '/9' }),
      el('p', {}, `Konsistensi jawaban: ${sama} dari ${nu} pasangan yang diulang dijawab sama. ` + (sama >= nu - 1 ? 'Jawabanmu konsisten.' : 'Beberapa jawabanmu berubah. Pada tes sungguhan, jawaban yang berubah-ubah bisa dibaca sebagai kurang jujur atau terburu-buru.')),
      el('h3', {}, 'Cara membaca hasilnya'), el('ul', {}, el('li', {}, 'Angka tinggi berarti kamu sering memilih pernyataan dari aspek itu, bukan berarti kamu lebih hebat.'), el('li', {}, 'Karena harus memilih satu dari dua, tidak mungkin semua aspek tinggi. Wajar bila ada yang rendah.'), el('li', {}, 'Perusahaan mencocokkan pola ini dengan jabatan yang dilamar. Pola untuk staf keuangan berbeda dengan pola untuk tenaga penjualan.')));
    return { sesi: GAYA[u[0][0]][0], utama: GAYA[u[0][0]][0], label: `lalu ${GAYA[u[1][0]][0].toLowerCase()} dan ${GAYA[u[2][0]][0].toLowerCase()}`, rincian: u.slice(0, 3).map(([k, v]) => [v + '/9', GAYA[k][0].toLowerCase()]), ringkas: `gaya kerja paling menonjol ${u.slice(0, 3).map(([k]) => GAYA[k][0].toLowerCase()).join(', ')}` };
  },
};

// ================================================================ minat karier (RIASEC)
const MINAT = {
  R: ['Realistis', 'Suka bekerja dengan alat, mesin, tanaman, hewan, atau di luar ruangan.', 'Memperbaiki sepeda motor|Membuat perabot dari kayu|Mengoperasikan mesin|Merawat tanaman atau ternak|Memasang instalasi listrik|Mengemudikan kendaraan besar|Mengukur tanah atau bangunan|Bekerja di luar ruangan', 'Teknik mesin, teknik sipil, teknik elektro, kehutanan, pertanian, peternakan, geodesi', 'Teknik kendaraan ringan, teknik pengelasan, teknik instalasi listrik, agribisnis'],
  I: ['Investigatif', 'Suka mengamati, meneliti, menganalisis, dan memecahkan persoalan.', 'Melakukan percobaan di laboratorium|Membaca artikel sains|Memecahkan soal matematika yang sulit|Mencari penyebab suatu penyakit|Menulis program komputer|Menganalisis data hasil survei|Mengamati bintang atau perilaku hewan|Menyelidiki mengapa sebuah alat rusak', 'Kedokteran, farmasi, matematika, statistika, ilmu komputer, biologi, fisika', 'Rekayasa perangkat lunak, analis kimia, farmasi, teknik komputer dan jaringan'],
  A: ['Artistik', 'Suka mencipta dan mengungkapkan gagasan lewat karya.', 'Menggambar atau melukis|Menulis cerita|Memainkan alat musik|Mendesain poster|Memotret atau membuat video|Bermain teater|Menata ruangan supaya indah|Merancang pakaian', 'Desain komunikasi visual, arsitektur, desain interior, sastra, film dan televisi, seni musik', 'Multimedia, tata busana, animasi, seni rupa, broadcasting'],
  S: ['Sosial', 'Suka membantu, mengajar, merawat, dan bekerja dengan orang.', 'Mengajar adik atau teman|Merawat orang sakit|Mendengarkan cerita teman yang sedih|Menjadi relawan bencana|Mendampingi anak berkebutuhan khusus|Memberi penyuluhan kesehatan|Mendamaikan orang yang berselisih|Melatih kelompok pramuka atau olahraga', 'Pendidikan, psikologi, keperawatan, kebidanan, kesejahteraan sosial, kesehatan masyarakat', 'Keperawatan, perhotelan, pekerjaan sosial, tata kecantikan'],
  E: ['Berwirausaha', 'Suka memimpin, meyakinkan orang, dan mengejar tujuan usaha.', 'Menjual barang|Memimpin rapat|Memulai usaha sendiri|Meyakinkan orang menerima sebuah ide|Mengatur acara besar|Menawar harga|Berpidato di depan umum|Menyusun strategi pemasaran', 'Manajemen, hukum, ilmu komunikasi, hubungan internasional, bisnis, administrasi niaga', 'Pemasaran, bisnis daring, usaha perjalanan wisata, perhotelan'],
  C: ['Konvensional', 'Suka bekerja teratur dengan data, angka, dan dokumen.', 'Mencatat pemasukan dan pengeluaran|Mengarsipkan surat|Mengisi formulir dengan rapi|Membuat tabel di komputer|Memeriksa laporan keuangan|Menyusun jadwal kegiatan|Mengelola persediaan barang|Mengetik dan merapikan dokumen', 'Akuntansi, perpajakan, administrasi publik, ilmu perpustakaan, perbankan, aktuaria', 'Akuntansi, otomatisasi perkantoran, perbankan, logistik'],
};
const PASANG_KERJA = { IR: 'insinyur, ahli geologi, teknisi laboratorium, pilot', AR: 'arsitek, desainer produk, juru masak, penata cahaya', RS: 'fisioterapis, guru olahraga, pemadam kebakaran, polisi', ER: 'kontraktor, pemilik bengkel, pengawas proyek, petani wirausaha', CR: 'surveyor, pengendali mutu, operator gudang, juru gambar teknik', AI: 'desainer antarmuka, arsitek, peneliti budaya, penulis sains', IS: 'dokter, psikolog, apoteker, dosen', EI: 'konsultan, manajer produk, analis bisnis, pengacara paten', CI: 'analis data, aktuaris, auditor sistem, ahli statistik', AS: 'guru seni, terapis wicara, penerjemah, pemandu museum', AE: 'praktisi periklanan, sutradara, pembuat konten, penata acara', AC: 'editor, desainer percetakan, kurator arsip, penata letak', ES: 'staf SDM, humas, manajer hotel, penyuluh', CS: 'administrasi rumah sakit, pustakawan, petugas pelayanan, staf kepegawaian', CE: 'manajer bank, akuntan publik, pejabat pengadaan, analis kredit' };
export const MINAT_KARIER = {
  id: 'minat', nama: 'Tes minat karier',
  susun: (r) => r.kocok(Object.entries(MINAT).flatMap(([k, v]) => v[2].split('|').map((t) => ({ jenis: 'skala', tanya: t, k, opsi: [{ t: 'Tidak suka' }, { t: 'Biasa saja' }, { t: 'Suka' }] })))),
  hasil(w, { butir, jawab }) {
    const s = {}; butir.forEach((b, i) => jumlahkan(s, b.k, jawab[i])); const u = Object.keys(MINAT).map((k) => [k, Math.round(((s[k] || 0) / 16) * 100)]).sort((a, b) => b[1] - a[1]), kode = u.slice(0, 3).map((x) => x[0]).join(''), [a, b, c] = u.map((x) => MINAT[x[0]]), ps = PASANG_KERJA[[u[0][0], u[1][0]].sort().join('')];
    w.replaceChildren(...[kepalaHasil(`Kode minatmu: ${kode}`), el('p', { class: 'lede' }, `${a[0]}, ${b[0].toLowerCase()}, dan ${c[0].toLowerCase()}. ${a[1]} ${b[1]}`), batang(u.map(([k, v], i) => [`${k} ${MINAT[k][0]}`, v, MINAT[k][1], i < 3])), el('h3', {}, 'Pekerjaan yang memadukan dua minat teratasmu'), el('p', {}, ps[0].toUpperCase() + ps.slice(1) + '.'),
      el('h3', {}, 'Jurusan yang bisa kamu pertimbangkan'), el('div', { class: 'tabel-wadah' }, el('table', { class: 'riwayat' }, el('thead', {}, el('tr', {}, el('th', {}, 'Minat'), el('th', {}, 'Kuliah'), el('th', {}, 'SMK'))), el('tbody', {}, ...u.slice(0, 3).map(([k]) => el('tr', {}, el('td', {}, MINAT[k][0]), el('td', {}, MINAT[k][3]), el('td', {}, MINAT[k][4])))))),
      u[0][1] - u[5][1] < 20 ? el('p', { class: 'kecil' }, 'Nilai keenam minatmu berdekatan. Coba kegiatan nyata seperti magang, ekstrakurikuler, atau kursus singkat untuk melihat mana yang paling kamu nikmati.') : null, el('p', { class: 'kecil' }, 'Minat berbeda dengan kemampuan. Gabungkan hasil ini dengan nilai pelajaran, kondisi keluarga, dan saran guru BK sebelum memilih.')].filter(Boolean));
    return { sesi: kode, utama: kode, label: `${a[0].toLowerCase()}, ${b[0].toLowerCase()}, ${c[0].toLowerCase()}`, rincian: u.slice(0, 3).map(([k, v]) => [v + '%', MINAT[k][0].toLowerCase()]), ringkas: `kode minat ${kode} (${a[0].toLowerCase()}, ${b[0].toLowerCase()}, ${c[0].toLowerCase()})` };
  },
};

// ================================================================ gaya belajar
const VAK = [
  ['Saat menghafal, saya paling cepat ingat bila ...', 'melihat catatan berwarna atau gambar', 'mengucapkannya keras-keras', 'menulisnya berulang atau sambil bergerak'], ['Saat mencari alamat, saya lebih suka ...', 'melihat peta', 'mendengar petunjuk orang', 'langsung berangkat dan mencoba jalannya'], ['Saat pelajaran berlangsung, saya paling terganggu oleh ...', 'tulisan yang berantakan', 'suara berisik', 'duduk terlalu lama'],
  ['Saat memakai alat baru, saya ...', 'melihat gambar petunjuknya', 'meminta orang menjelaskan', 'langsung mencobanya'], ['Waktu luang saya isi dengan ...', 'menonton atau membaca komik', 'mendengarkan musik atau siniar', 'olahraga atau membuat sesuatu'], ['Saya paling mudah mengingat ...', 'wajah orang', 'nama dan suara orang', 'kegiatan yang dilakukan bersama'],
  ['Saat berbicara di telepon, saya ...', 'mencoret-coret kertas', 'menikmati obrolannya', 'berjalan mondar-mandir'], ['Saat ragu cara menulis sebuah kata, saya ...', 'membayangkan tulisannya', 'mengucapkan bunyinya', 'menuliskannya dulu'], ['Tugas yang paling saya suka ...', 'membuat poster atau peta konsep', 'diskusi atau presentasi', 'praktik atau percobaan'],
  ['Saat membaca cerita, saya ...', 'membayangkan adegannya', 'menikmati percakapannya', 'suka bagian yang banyak aksinya'], ['Cara saya menjelaskan sesuatu kepada teman ...', 'menggambarkannya', 'menceritakannya', 'memperagakannya'], ['Saat menunggu lama, saya ...', 'melihat-lihat sekeliling', 'mengobrol', 'tidak bisa diam'],
  ['Saya tahu seseorang sedang marah dari ...', 'raut wajahnya', 'nada suaranya', 'gerak tubuhnya'], ['Saat ulangan, saya mengingat jawaban dengan ...', 'membayangkan halaman bukunya', 'mengingat penjelasan guru', 'mengingat saat mengerjakan latihannya'], ['Saat memasak resep baru, saya ...', 'mengikuti foto atau video langkahnya', 'mendengarkan arahan orang lain', 'mengira-ngira sambil mencicipi'], ['Kalimat yang sering saya ucapkan ...', '"Coba lihat"', '"Coba dengar"', '"Sini, saya coba"'],
];
const VB = {
  V: ['Visual', 'Kamu terbantu oleh gambar, warna, dan tulisan yang tertata.', ['Buat peta konsep, bagan, atau tabel', 'Pakai warna berbeda untuk tiap topik', 'Tonton video penjelasan sebelum membaca buku', 'Tempel rangkuman di dinding kamar']],
  A: ['Auditori', 'Kamu terbantu oleh suara, penjelasan lisan, dan diskusi.', ['Baca catatan dengan suara keras', 'Rekam rangkuman lalu dengarkan lagi', 'Belajar dengan tanya jawab bersama teman', 'Jelaskan materi seolah kamu gurunya']],
  K: ['Kinestetik', 'Kamu terbantu oleh gerakan, praktik, dan contoh nyata.', ['Kerjakan soal latihan sejak awal, jangan hanya membaca', 'Belajar 25 menit lalu bergerak 5 menit', 'Pakai benda nyata atau peragaan', 'Tulis tangan rangkumanmu']],
};
export const GAYA_BELAJAR = {
  id: 'gayabelajar', nama: 'Tes gaya belajar',
  susun: (r) => r.kocok(VAK.map(([q, v, a, k]) => ({ jenis: 'tiga', tanya: q, opsi: r.kocok([{ t: v, k: 'V' }, { t: a, k: 'A' }, { t: k, k: 'K' }]) }))),
  hasil(w, { butir, jawab }) {
    const s = {}; butir.forEach((b, i) => jumlahkan(s, b.opsi[jawab[i]].k)); const ks = ['V', 'A', 'K'], p = persen(s, ks), u = ks.map((k, i) => [k, p[i]]).sort((a, b) => b[1] - a[1]), A = VB[u[0][0]], C = VB[u[1][0]], campur = u[0][1] - u[1][1] <= 7;
    w.replaceChildren(kepalaHasil(campur ? `${A[0]} dan ${C[0].toLowerCase()} seimbang` : A[0]), el('p', { class: 'lede' }, A[1] + (campur ? ' ' + C[1] : '')), batang(u.map(([k, v], i) => [VB[k][0], v, '', i === 0])), el('div', { class: 'dua-kolom' }, senarai(`Tips untuk ${A[0].toLowerCase()}`, A[2]), senarai(`Tambahkan juga cara ${C[0].toLowerCase()}`, C[2])),
      el('p', { class: 'catatan' }, 'Hasil ini menggambarkan kebiasaanmu, bukan batas kemampuanmu. Penelitian belum menemukan bukti bahwa belajar jadi lebih berhasil bila hanya memakai satu gaya. Menggabungkan membaca, mendengar, menulis, dan mengerjakan soal lebih membantu.'));
    return { sesi: A[0], utama: A[0], label: `${u[0][1]}% dari jawabanmu`, rincian: u.map(([k, v]) => [v + '%', VB[k][0].toLowerCase()]), ringkas: `${A[0].toLowerCase()} ${u[0][1]}%, ${C[0].toLowerCase()} ${u[1][1]}%` };
  },
};

// ================================================================ Big Five
const LIMA = {
  E: ['Ekstraversi', 'Senang bergaul, banyak bicara, dan bersemangat di tengah orang', 'Lebih suka suasana tenang dan sedikit bicara', '+Saya menghidupkan suasana di sebuah acara|+Saya nyaman berada di antara banyak orang|+Saya memulai percakapan|+Saya mengobrol dengan banyak orang berbeda di acara|+Saya tidak keberatan menjadi pusat perhatian|-Saya tidak banyak bicara|-Saya lebih suka di belakang|-Saya jarang punya bahan pembicaraan|-Saya tidak suka menarik perhatian|-Saya diam di antara orang yang belum dikenal'],
  A: ['Keramahan', 'Peduli, mudah percaya, dan suka bekerja sama', 'Lebih kritis, blak-blakan, dan suka bersaing', '+Saya tertarik pada kehidupan orang lain|+Saya ikut merasakan perasaan orang lain|+Hati saya mudah tersentuh|+Saya meluangkan waktu untuk orang lain|+Saya membuat orang merasa nyaman|+Saya cepat tahu bila seseorang sedang sedih|-Saya kurang memikirkan orang lain|-Saya suka menyindir orang|-Saya tidak tertarik pada masalah orang lain|-Saya sulit dekat dengan orang'],
  C: ['Kesungguhan', 'Teratur, tekun, dan memegang rencana', 'Lebih santai, spontan, dan tidak terikat jadwal', '+Saya selalu siap sebelum mulai|+Saya memperhatikan rincian|+Tugas saya kerjakan segera|+Saya suka keteraturan|+Saya mengikuti jadwal|+Saya cermat dalam bekerja|-Barang saya berserakan|-Pekerjaan saya sering kacau|-Saya sering lupa mengembalikan barang ke tempatnya|-Saya menghindari kewajiban'],
  N: ['Ketenangan emosi', 'Tenang, jarang cemas, dan cepat pulih dari tekanan', 'Lebih peka, mudah khawatir, dan suasana hatinya cepat berubah', '+Saya santai hampir sepanjang waktu|+Saya jarang merasa murung|-Saya mudah tertekan|-Saya sering khawatir|-Saya mudah terganggu|-Saya mudah kesal|-Suasana hati saya sering berubah|-Saya cepat panik|-Saya gampang tersinggung|-Saya sering merasa sedih'],
  O: ['Keterbukaan', 'Ingin tahu, imajinatif, dan suka gagasan baru', 'Lebih suka hal yang nyata, praktis, dan sudah dikenal', '+Kosakata saya luas|+Imajinasi saya hidup|+Saya punya gagasan yang bagus|+Saya cepat memahami sesuatu|+Saya suka merenungkan banyak hal|+Kepala saya penuh ide|+Saya menikmati karya seni|-Saya sulit memahami gagasan yang abstrak|-Saya tidak tertarik pada teori|-Imajinasi saya kurang'],
};
export const BIG_FIVE = {
  id: 'bigfive', nama: 'Tes Big Five',
  susun: (r) => r.kocok(Object.entries(LIMA).flatMap(([k, v]) => v[3].split('|').map((t) => ({ jenis: 'skala', tanya: t.slice(1), k, balik: t[0] === '-', opsi: ['Sangat tidak sesuai', 'Tidak sesuai', 'Di tengah-tengah', 'Sesuai', 'Sangat sesuai'].map((x) => ({ t: x })) })))),
  hasil(w, { butir, jawab }) {
    const s = {}; butir.forEach((b, i) => jumlahkan(s, b.k, b.balik ? 4 - jawab[i] : jawab[i])); const ks = Object.keys(LIMA), v = ks.map((k) => [k, Math.round(((s[k] || 0) / 40) * 100)]), u = v.slice().sort((a, b) => Math.abs(b[1] - 50) - Math.abs(a[1] - 50));
    const taraf = (x) => (x >= 67 ? 'tinggi' : x >= 45 ? 'sedang' : 'rendah');
    w.replaceChildren(kepalaHasil('Lima sisi kepribadianmu'), batang(v.map(([k, x]) => [LIMA[k][0], x, `${taraf(x)[0].toUpperCase() + taraf(x).slice(1)}. ${x >= 50 ? LIMA[k][1] : LIMA[k][2]}`, false])), el('h3', {}, 'Yang paling khas darimu'), el('ul', {}, ...u.slice(0, 2).map(([k, x]) => el('li', {}, el('b', {}, `${LIMA[k][0]} ${taraf(x)}. `), x >= 50 ? LIMA[k][1] + '.' : LIMA[k][2] + '.'))),
      el('p', { class: 'kecil' }, 'Angka adalah letak jawabanmu dari 0 sampai 100, bukan perbandingan dengan orang lain. Tidak ada angka yang baik atau buruk. Model lima faktor banyak dipakai dalam penelitian psikologi.'));
    return { sesi: `${LIMA[u[0][0]][0]} ${taraf(u[0][1])}`, utama: String(u[0][1]), label: `${LIMA[u[0][0]][0].toLowerCase()}, sisi yang paling khas`, rincian: v.filter(([k]) => k !== u[0][0]).slice(0, 3).map(([k, x]) => [String(x), LIMA[k][0].toLowerCase()]), ringkas: v.map(([k, x]) => `${LIMA[k][0].toLowerCase()} ${x}`).join(', ') };
  },
};
export const SEMUA = { tipe16: TIPE16, temperamen: TEMPERAMEN, disc: DISC, gayakerja: GAYA_KERJA, minat: MINAT_KARIER, gayabelajar: GAYA_BELAJAR, bigfive: BIG_FIVE };
