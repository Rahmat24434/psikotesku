// Soal situasi: nilai AKHLAK BUMN, kelincahan belajar (learning agility), dan sikap berkendara.
// Ditulis sendiri untuk latihan, bukan dari alat tes resmi. Baris: situasi | pilihan terbaik | tiga pilihan lain | alasan.
import { PABRIK, PERBANKAN, TOKO, KANTOR } from './situasi-kerja.js?v=56c909ffbe';
const AKHLAK = {
  Amanah: [
    'Kamu menemukan kelebihan bayar Rp2 juta dari perusahaan ke rekeningmu.|Melaporkannya ke bagian keuangan dan mengembalikannya|Menunggu sampai bagian keuangan menyadari dan menagihnya|Menganggapnya sebagai bonus|Bertanya kepada rekan apakah mereka juga menerimanya|Amanah berarti memegang kepercayaan. Hak perusahaan dikembalikan tanpa menunggu diminta.',
    'Tenggat laporan besok pagi, tetapi satu data belum bisa dipastikan.|Memberi tahu atasan bagian yang belum pasti dan rencana melengkapinya|Mengisinya dengan perkiraan yang masuk akal supaya laporan terlihat lengkap|Mengirim laporan tanpa menyebut kekurangannya|Meminta tenggat diundur tanpa alasan|Janji ditepati dan kekurangan disampaikan secara terbuka.',
    'Pemasok lama menawarkan tiket konser menjelang pemilihan vendor.|Menolak dengan sopan dan melaporkannya sesuai aturan gratifikasi|Menerima karena hubungan sudah lama|Menerima lalu memberikannya kepada keluarga|Menerimanya setelah pemilihan vendor selesai supaya tidak memengaruhi penilaian|Pemberian yang berkaitan dengan jabatan menimbulkan benturan kepentingan.',
    'Kamu salah memasukkan jumlah pesanan dan barang sudah dikirim.|Mengakui kesalahan, menghubungi pelanggan, dan memperbaikinya|Menunggu pelanggan mengeluh|Menyalahkan sistem|Meminta rekan menjelaskan kepada pelanggan bahwa sistemnya sedang bermasalah|Tanggung jawab atas tugas dan keputusan sendiri adalah inti amanah.',
    'Rekan meminta kata sandi akunmu supaya pekerjaannya cepat selesai.|Menolak dan membantunya lewat jalur akses yang resmi|Memberikannya karena ia teman dekat|Memberikannya karena mendesak, lalu mengganti kata sandi keesokan harinya|Mengetikkan kata sandi di komputernya|Akun adalah tanggung jawab pribadi. Bantuan diberikan tanpa melanggar aturan keamanan.',
    'Kamu melihat aset kantor sering dipakai untuk urusan pribadi oleh beberapa orang.|Mengingatkan dengan baik dan melaporkannya bila terus terjadi|Ikut memakainya|Menyindirnya di grup percakapan supaya semua orang ikut tahu|Mengabaikannya karena bukan asetmu|Menjaga aset perusahaan adalah kewajiban semua karyawan.',
  ],
  Kompeten: [
    'Perusahaan memakai perangkat lunak baru yang belum kamu kuasai.|Mempelajarinya lewat pelatihan dan mencoba pada data contoh|Tetap memakai cara lama diam-diam|Meminta rekan yang sudah bisa untuk mengerjakan bagianmu setiap kali|Meminta dipindah ke bagian lain|Belajar terus-menerus meningkatkan kompetensi diri menghadapi perubahan.',
    'Rekan baru kesulitan memahami prosedur yang kamu kuasai.|Mengajarinya dan membuat catatan langkah singkat|Menyuruhnya membaca sendiri|Mengerjakan tugasnya sampai selesai supaya pekerjaan tim tidak terlambat|Melaporkan bahwa ia tidak mampu|Kompeten juga berarti membantu orang lain belajar.',
    'Hasil kerjamu mendapat kritik yang rinci dari atasan.|Mencatat masukan, memperbaiki, dan meminta penilaian ulang|Menjelaskan bahwa waktunya terlalu singkat untuk hasil yang lebih baik|Memperbaiki sebagian yang mudah saja|Mendiamkannya karena sudah selesai|Kritik dipakai untuk memberi hasil dengan mutu terbaik.',
    'Pekerjaanmu selesai lebih cepat dari target.|Memeriksa mutunya lalu menawarkan bantuan atau mengerjakan perbaikan|Memakai sisa waktunya untuk urusan sendiri karena target sudah tercapai|Memperlambat pekerjaan berikutnya|Menyimpan hasilnya tanpa memberi tahu|Dorongan memberi hasil terbaik tidak berhenti ketika target tercapai.',
    'Kamu diminta mempresentasikan topik di luar bidangmu tiga hari lagi.|Menyusun rencana belajar, bertanya kepada ahlinya, dan berlatih|Menolak karena bukan bidangmu|Memakai salindia milik orang lain dan membacanya apa adanya di depan peserta|Berharap tidak ada yang bertanya|Tantangan baru dijawab dengan persiapan dan kemauan belajar.',
    'Sertifikasi keahlianmu akan habis masa berlakunya enam bulan lagi.|Menjadwalkan pembaruan dan belajar dari sekarang|Menunggu surat peringatan|Menganggap pengalaman bertahun-tahun sudah cukup menggantikan sertifikat|Meminta kantor yang mengurus semuanya|Menjaga kemampuan tetap mutakhir adalah tanggung jawab pribadi.',
  ],
  Harmonis: [
    'Rekan dari daerah lain dijadikan bahan bercanda karena logatnya.|Menghentikan candaan itu dengan sopan dan mengajak saling menghargai|Ikut tertawa supaya tidak dianggap kaku|Diam saja karena rekan itu tidak terlihat keberatan dengan candaannya|Menyuruh rekan itu mengubah logatnya|Harmonis berarti menghargai setiap orang apa pun latar belakangnya.',
    'Tim lintas usia sering salah paham: yang muda memakai pesan singkat, yang senior memilih rapat.|Menyepakati cara komunikasi yang nyaman bagi semua|Mewajibkan semua memakai pesan singkat|Membuat dua grup terpisah supaya masing-masing merasa nyaman|Membiarkan masing-masing memakai caranya|Lingkungan kerja yang kondusif dibangun dengan kesepakatan bersama.',
    'Rekan satu tim terlihat murung dan hasil kerjanya turun.|Menanyakan kabarnya secara pribadi dan menawarkan bantuan|Menegurnya di depan tim|Menceritakannya kepada rekan lain|Membagikan tugasnya kepada anggota lain tanpa memberi tahu alasannya|Kepedulian ditunjukkan dengan cara yang menjaga perasaan orang.',
    'Dua anggota tim berselisih dan suasana kerja menjadi tegang.|Mempertemukan keduanya untuk mencari jalan tengah|Memihak yang lebih senior|Meminta salah satunya pindah|Memberi waktu sampai keduanya berbaikan dengan sendirinya|Perselisihan diselesaikan dengan mendengar kedua pihak.',
    'Jadwal lembur bertepatan dengan hari ibadah seorang rekan.|Menawarkan bertukar jadwal dengannya|Memintanya mengalah kali ini dan berjanji menggantinya lain waktu|Melaporkannya sebagai tidak disiplin|Membiarkannya mencari pengganti sendiri|Menghargai perbedaan diwujudkan dalam tindakan nyata.',
    'Usulmu tidak dipilih dalam rapat.|Menerima keputusan dan membantu menjalankan usul yang dipilih|Menjalankannya setengah hati|Mengulang usulmu di luar rapat supaya makin banyak orang yang mendukung|Menolak ikut dalam pekerjaan itu|Suasana tim terjaga bila keputusan bersama dijalankan bersama.',
  ],
  Loyal: [
    'Seorang kenalan meminta informasi harga penawaran perusahaan sebelum lelang.|Menolak karena informasi itu rahasia|Memberi kisarannya saja|Memberikannya setelah ia berjanji tidak memberi tahu siapa pun|Mengarahkannya bertanya kepada rekan lain|Loyal berarti menjaga kepentingan dan rahasia perusahaan.',
    'Teman mengunggah kabar buruk tentang perusahaan yang tidak benar.|Menjelaskan fakta dari sumber resmi dan memberi tahu bagian humas|Ikut berkomentar marah|Membagikannya dengan komentar supaya perusahaan segera memberi penjelasan|Memutus pertemanan|Nama baik perusahaan dijaga dengan fakta dan lewat saluran yang tepat.',
    'Perusahaan sedang sulit dan meminta penghematan di semua bagian.|Mencari cara menghemat di pekerjaanmu tanpa menurunkan mutu|Mengeluh kepada rekan|Menunggu bagian lain memulai lebih dulu karena bagianmu sudah hemat|Menghemat hanya bila diperiksa|Rela berkorban demi tujuan yang lebih besar termasuk sikap loyal.',
    'Kamu diminta mewakili perusahaan pada kegiatan sosial di hari libur.|Hadir dan mengerjakan tugas dengan baik|Hadir sebentar lalu pulang|Menolak karena bukan jam kerja|Menanyakan bayaran tambahannya lebih dulu sebelum memutuskan hadir|Dedikasi terlihat saat membantu perusahaan bermanfaat bagi masyarakat.',
    'Atasan memberi perintah yang melanggar aturan perusahaan.|Menyampaikan keberatan dengan alasan yang jelas dan menawarkan cara yang benar|Menjalankannya karena tanggung jawabnya ada pada atasan yang memberi perintah|Menolak tanpa penjelasan|Menyebarkannya di media sosial|Loyal kepada perusahaan dan negara berarti patuh pada aturan, bukan pada perintah yang salah.',
    'Pesaing menawarkan gaji lebih tinggi bila kamu membawa daftar pelanggan.|Menolak dan menjaga data pelanggan|Membawa sebagian daftarnya yang menurutmu tidak terlalu penting|Meminta waktu untuk menimbangnya|Menawarkan daftar itu dengan harga lebih tinggi|Data pelanggan adalah kepercayaan yang harus dijaga.',
  ],
  Adaptif: [
    'Aturan kerja berubah mendadak dan prosesmu harus disusun ulang.|Mempelajari aturan baru dan menyesuaikan prosesnya segera|Menunggu bagian lain memberi contoh supaya tidak salah langkah|Memakai cara lama sampai ditegur|Mengeluh dalam rapat|Adaptif berarti cepat menyesuaikan diri untuk menjadi lebih baik.',
    'Pelanggan beralih memesan lewat aplikasi, sedangkan bagianmu masih memakai formulir kertas.|Mengusulkan layanan digital dan membantu mencobanya|Mempertahankan formulir kertas karena pelanggan lama sudah terbiasa|Menunggu perintah pusat|Menyalahkan pelanggan yang tidak sabar|Perubahan dijawab dengan inovasi dan tindakan proaktif.',
    'Cara baru yang kamu coba gagal pada percobaan pertama.|Mencari penyebabnya, memperbaiki, lalu mencoba lagi|Kembali ke cara lama karena hasilnya sudah pasti dan tidak berisiko|Menyembunyikan kegagalannya|Menyalahkan alatnya|Kegagalan kecil dalam mencoba adalah bahan belajar.',
    'Kamu dipindahkan ke unit yang budaya kerjanya berbeda.|Mengamati, bertanya, dan menyesuaikan diri sambil memberi yang terbaik|Mengajak unit baru mengikuti kebiasaan unit lama yang menurutmu lebih baik|Bekerja sendiri supaya tidak repot|Meminta kembali ke unit lama|Terbuka pada lingkungan baru mempercepat penyesuaian.',
    'Proyekmu tertunda karena bahan baku terlambat.|Menyusun urutan kerja baru dan mengerjakan bagian yang bisa berjalan|Menghentikan semua pekerjaan|Menunggu bahan baku datang karena keterlambatan itu bukan kesalahanmu|Menuntut pemasok lewat media sosial|Orang yang adaptif segera mencari pilihan lain saat keadaan berubah.',
    'Rekan muda mengusulkan cara yang belum pernah dipakai.|Mendengarkan dan mencobanya dalam skala kecil|Menolak karena belum terbukti|Menertawakan usulnya|Memintanya menunggu sampai lebih berpengalaman supaya usulnya lebih matang|Gagasan baru diuji dulu, bukan ditolak karena asalnya.',
  ],
  Kolaboratif: [
    'Bagian lain meminta data yang mereka butuhkan untuk proyek bersama.|Memberikannya dalam format yang mudah dipakai dan menjelaskan isinya|Meminta surat resmi walaupun aturannya tidak mewajibkan|Memberi sebagian data saja|Mengirim data mentah seluruhnya dan membiarkan mereka mengolahnya sendiri|Kolaboratif berarti memberi kesempatan dan membuka jalan bagi kerja sama.',
    'Dalam proyek gabungan, satu tim merasa paling banyak bekerja.|Membahas ulang pembagian peran secara terbuka|Meminta mereka bertahan karena proyeknya sebentar lagi selesai|Mengurangi peran tim lain|Melaporkannya kepada direksi|Pembagian peran yang jelas menjaga kerja sama tetap sehat.',
    'Kamu punya kenalan ahli yang bisa membantu masalah tim lain.|Menghubungkan mereka dan ikut memantau hasilnya|Menunggu tim itu meminta bantuan supaya tidak dianggap mencampuri urusan|Menyimpannya sebagai keunggulan pribadi|Meminta imbalan lebih dulu|Menggerakkan sumber daya untuk tujuan bersama adalah wujud kolaborasi.',
    'Anggota tim yang pendiam jarang berpendapat dalam rapat.|Menanyakan pendapatnya dan memberi waktu menjawab|Menganggapnya setuju karena ia tidak menyampaikan keberatan|Tidak mengundangnya lagi|Menunjuknya menjadi ketua tanpa bertanya|Kontribusi semua orang dibutuhkan untuk hasil terbaik.',
    'Timmu berhasil dan namamu paling sering disebut.|Menyebutkan peran setiap anggota tim|Menerimanya karena sebagai ketua kamu memang bekerja paling banyak|Diam saja|Mengatakan bahwa keberhasilan itu kebetulan|Penghargaan dibagi supaya kerja sama berikutnya makin kuat.',
    'Dua bagian memakai data pelanggan yang berbeda sehingga laporannya tidak cocok.|Mengajak keduanya menyepakati satu sumber data|Memakai data bagianmu saja karena paling sering diperbarui|Membuat laporan ketiga|Menunggu salah satu mengalah|Bekerja bersama menghasilkan nilai yang lebih besar daripada bekerja sendiri-sendiri.',
  ],
};
const AGILITY = {
  'Kelincahan berpikir': [
    'Kamu menghadapi masalah yang belum pernah terjadi dan tidak ada panduannya.|Memecahnya menjadi bagian kecil dan mencari pola dari masalah serupa|Menunggu ada yang membuat panduan|Memilih cara pertama yang terpikir|Menyerahkannya kepada atasan karena belum ada panduan yang bisa diikuti|Orang yang lincah berpikir nyaman dengan masalah rumit dan mencari sudut pandang baru.',
    'Dua laporan memberi kesimpulan yang berlawanan.|Memeriksa asal data dan asumsi masing-masing|Memilih laporan yang lebih tebal|Mengambil rata-rata keduanya supaya tidak memihak salah satu|Memakai yang sesuai pendapatmu|Bertanya “mengapa berbeda” lebih berguna daripada memilih cepat.',
    'Usul solusimu ditolak karena terlalu mahal.|Mencari versi yang lebih murah dengan manfaat yang mirip|Mengajukan usul yang sama bulan depan ketika anggarannya mungkin sudah ada|Menghentikan pencarian solusi|Menyalahkan bagian anggaran|Keterbatasan dipakai sebagai syarat baru untuk berpikir ulang.',
  ],
  'Kelincahan dengan orang': [
    'Rekan kerjamu tersinggung oleh pesan singkat yang kamu kirim.|Meminta maaf dan menjelaskan maksudmu secara langsung|Menunggu ia melupakannya|Mengirim pesan yang lebih panjang untuk menjelaskan bahwa ia salah paham|Menyebutnya terlalu perasa|Memahami dampak ucapan pada orang lain memperbaiki hubungan kerja.',
    'Kamu bekerja dengan orang yang gayanya bertolak belakang denganmu.|Mencari tahu cara kerjanya dan membagi tugas sesuai kekuatan|Memintanya mengikuti cara kerjamu supaya hasilnya seragam dan cepat|Menghindari berbicara dengannya|Mengerjakan semuanya sendiri|Menyesuaikan cara berkomunikasi membuka kerja sama yang baik.',
  ],
  'Kelincahan menghadapi perubahan': [
    'Ada peluang mencoba proyek percontohan yang hasilnya belum pasti.|Menawarkan diri dan menyusun rencana uji coba|Menolak karena berisiko|Menunggu orang lain mencobanya dulu supaya kamu tahu hasilnya|Menerima tetapi tidak menyusun rencana|Rasa ingin tahu dan keberanian mencoba dengan terukur adalah ciri orang yang lincah belajar.',
    'Separuh rencana kerjamu dibatalkan karena perubahan strategi.|Mencari tahu arah barunya dan menata ulang prioritas|Tetap menyelesaikan rencana lama karena sudah banyak waktu yang terpakai|Berhenti bekerja sampai ada kejelasan|Mengeluh kepada tim|Perubahan arah direspons dengan menata ulang, bukan bertahan pada rencana lama.',
  ],
  'Kelincahan mencapai hasil': [
    'Target dinaikkan padahal jumlah tim tetap.|Meninjau cara kerja dan menghapus langkah yang tidak perlu|Meminta semua anggota lembur setiap hari sampai target tercapai|Menyatakan target tidak mungkin|Menurunkan mutu supaya cepat|Hasil dicapai dengan memperbaiki cara kerja, bukan sekadar menambah jam.',
    'Pekerjaan pertama kali di bidang baru harus selesai dalam sebulan.|Menetapkan hasil antara tiap pekan dan meminta masukan lebih awal|Mengerjakannya sendirian sampai selesai|Menunggu semua informasi lengkap sebelum mulai supaya tidak salah arah|Meniru pekerjaan lama tanpa menyesuaikan|Target kecil dan masukan cepat menjaga pekerjaan tetap di jalurnya.',
  ],
  'Kesadaran diri': [
    'Kamu mendapat umpan balik bahwa kamu sering memotong pembicaraan.|Berterima kasih, lalu meminta rekan mengingatkan saat terjadi lagi|Menjelaskan bahwa kamu hanya bersemangat dan tidak bermaksud memotong|Mencari contoh orang lain yang lebih parah|Diam selama rapat berikutnya|Mengenali kelemahan dan meminta bantuan memperbaikinya adalah tanda kesadaran diri.',
    'Setelah proyek selesai, hasilnya bagus tetapi prosesnya kacau.|Membahas pelajaran yang diambil dan mencatatnya untuk proyek berikutnya|Merayakan lalu melupakannya|Mencari siapa yang menyebabkan kekacauan supaya tidak terulang|Menganggapnya wajar|Refleksi membuat pengalaman berubah menjadi kemampuan.',
  ],
};
const BERKENDARA = {
  'Mengendalikan emosi': [
    'Pengendara lain menyalip dan memotong jalurmu dengan kasar.|Mengurangi kecepatan dan menjaga jarak|Menyusulnya dan membunyikan klakson panjang sebagai peringatan|Memotong balik jalurnya|Berteriak dari kendaraan|Membalas menambah risiko. Menjaga jarak membuatmu aman dari pengendara yang ceroboh.',
    'Kamu terlambat ke tempat kerja dan jalanan macet.|Memberi kabar bahwa kamu terlambat dan tetap mengikuti antrean|Naik ke trotoar|Melawan arus sebentar|Menerobos lampu kuning yang hampir merah|Terlambat bisa diperbaiki, kecelakaan belum tentu.',
    'Kendaraan di belakangmu terus membunyikan klakson.|Tetap tenang dan memberi jalan bila aman|Mengerem pelan-pelan beberapa kali supaya ia menjaga jarak|Sengaja memperlambat laju|Turun dan menegurnya di tengah jalan|Memberi jalan menghilangkan masalah tanpa menambah bahaya.',
    'Kamu baru saja bertengkar dan harus menyetir.|Menenangkan diri dulu sebelum berangkat|Langsung berangkat supaya cepat lupa|Menyetir sambil menelepon untuk menyelesaikannya|Ngebut untuk melepas kesal|Emosi yang tinggi menurunkan perhatian dan memperlambat reaksi.',
    'Seseorang menyenggol kendaraanmu sampai lecet di tempat parkir.|Memotret keadaan, bertukar kontak, dan membicarakannya dengan tenang|Membalas menyenggol|Memaksa ganti rugi di tempat dengan ancaman|Mengunci kendaraannya|Bukti dan pembicaraan yang tenang menyelesaikan masalah lebih cepat.',
  ],
  'Perhatian dan kehati-hatian': [
    'Ponselmu berdering saat kamu berkendara.|Mengabaikannya atau menepi di tempat aman untuk menjawab|Menjawab dengan satu tangan|Menjawab lewat pesan singkat|Membacanya saat jalan lurus|Mata lepas dari jalan beberapa detik saja sudah berarti puluhan meter tanpa pengawasan.',
    'Hujan turun deras dan jarak pandang pendek.|Menyalakan lampu, mengurangi kecepatan, dan menambah jarak|Menyalakan lampu hazard sambil tetap melaju kencang|Mengikuti kendaraan depan dari dekat|Berhenti mendadak di lajur jalan|Jalan basah membuat jarak pengereman lebih panjang. Lampu hazard dipakai saat berhenti darurat.',
    'Kamu mengantuk di tengah perjalanan jauh.|Beristirahat di tempat aman selama 15 sampai 30 menit|Membuka jendela dan terus melaju|Mempercepat laju supaya cepat sampai|Menyalakan musik keras|Kantuk hanya bisa diatasi dengan tidur atau istirahat.',
    'Anak-anak bermain bola di pinggir jalan permukiman.|Mengurangi kecepatan dan bersiap mengerem|Membunyikan klakson lalu mempercepat|Tetap melaju karena mereka di pinggir|Menyalakan lampu jauh|Anak bisa berlari ke jalan sewaktu-waktu, terutama saat mengejar bola.',
    'Kamu akan berbelok ke kiri dan ada sepeda di sebelah kirimu.|Menunggu sepeda lewat, memberi lampu isyarat, lalu berbelok|Berbelok cepat sebelum sepeda sampai|Membunyikan klakson supaya sepeda berhenti|Berbelok tanpa isyarat|Pesepeda sering berada di titik buta. Utamakan pengguna jalan yang lebih lemah.',
    'Lampu lalu lintas berubah kuning saat kamu masih agak jauh.|Mengurangi kecepatan dan bersiap berhenti|Mempercepat laju supaya tidak menghambat kendaraan di belakang|Mengikuti kendaraan depan apa pun yang terjadi|Berhenti mendadak di tengah persimpangan|Kuning berarti bersiap berhenti kecuali kendaraan sudah terlalu dekat untuk berhenti dengan aman.',
  ],
  'Tanggung jawab': [
    'Teman mengajakmu pulang berkendara setelah ia minum minuman keras.|Menolak dan mencari kendaraan lain untuk kalian berdua|Ikut karena jaraknya dekat dan ia mengaku masih sanggup|Membiarkannya pulang sendiri|Memintanya menyetir pelan-pelan|Alkohol memperlambat reaksi dan mengaburkan penilaian. Mencegahnya berkendara menyelamatkan orang lain juga.',
    'Penumpangmu tidak mau memakai sabuk pengaman atau helm.|Tidak berangkat sebelum ia memakainya|Berangkat pelan-pelan|Memintanya memakai hanya di jalan besar yang banyak polisinya|Membiarkannya karena itu pilihannya|Pengemudi bertanggung jawab atas keselamatan penumpang.',
    'Kamu menyaksikan kecelakaan dan belum ada yang menolong.|Mengamankan lokasi, memanggil bantuan darurat, dan menolong sesuai kemampuan|Merekam untuk media sosial|Terus melaju karena takut repot|Langsung memindahkan korban tanpa memeriksa keadaannya|Lokasi yang aman dan bantuan medis didahulukan. Memindahkan korban sembarangan bisa memperparah cedera.',
    'Rem kendaraanmu terasa tidak pakem.|Memeriksakannya sebelum dipakai lagi|Memakainya dengan kecepatan rendah sampai ada waktu ke bengkel|Mengandalkan rem tangan|Menunggu jadwal servis bulan depan|Kendaraan yang tidak laik jalan membahayakan semua orang.',
    'Anakmu yang berusia 13 tahun ingin mengendarai motor ke sekolah.|Menolak dan mengantar atau mencarikan angkutan|Mengizinkan asal memakai helm|Mengizinkan di jalan kecil saja|Mengizinkan bila berboncengan|SIM C baru bisa dimiliki pada usia 17 tahun. Kemampuan dan penilaian anak belum cukup untuk jalan raya.',
  ],
  'Menghargai pengguna jalan lain': [
    'Ambulans dengan sirene mendekat dari belakang.|Menepi dan memberi jalan|Mempercepat laju di depannya sampai menemukan tempat yang lebar|Mengikutinya dari belakang supaya cepat|Berhenti di tengah lajur|Kendaraan darurat mendapat hak utama. Mengikutinya berbahaya dan melanggar aturan.',
    'Pejalan kaki sudah mulai menyeberang di zebra cross.|Berhenti sampai ia selesai menyeberang|Melewati di depannya dengan cepat|Membunyikan klakson supaya ia bergegas|Berhenti tepat di atas zebra cross|Pejalan kaki didahulukan di tempat penyeberangan.',
    'Di jalan sempit, kendaraan dari arah berlawanan sudah lebih dulu masuk.|Menunggu di tempat yang lebih lebar|Tetap maju karena jalanmu lebih lurus|Menyalakan lampu jauh supaya ia mundur|Masuk bersamaan dan menyerempet tepi|Memberi kesempatan kepada yang lebih dulu masuk mencegah kebuntuan.',
    'Kamu berhenti di persimpangan yang macet dan lampumu baru saja hijau.|Menunggu sampai ada ruang di seberang sebelum maju|Maju sampai ke tengah persimpangan|Membunyikan klakson terus-menerus|Mengambil jalur kanan|Berhenti di tengah persimpangan mengunci arus dari semua arah.',
    'Malam hari kamu berpapasan dengan kendaraan lain di jalan gelap.|Mengubah lampu jauh menjadi lampu dekat|Tetap memakai lampu jauh supaya jelas|Mematikan lampu sebentar|Menyalakan lampu hazard|Lampu jauh menyilaukan pengemudi lain dan bisa menyebabkan kecelakaan.',
  ],
};
export const BANK_SITUASI = { akhlak: AKHLAK, agility: AGILITY, berkendara: BERKENDARA, pabrik: PABRIK, perbankan: PERBANKAN, toko: TOKO, kantor: KANTOR };
export const jumlahSituasi = (k) => Object.values(BANK_SITUASI[k]).reduce((a, x) => a + x.length, 0);
const aman = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Soal dibagi rata antar aspek supaya setiap nilai muncul.
export function susunSituasi(r, bank, n) {
  const B = bank === 'bumn' ? { ...AKHLAK, ...AGILITY } : BANK_SITUASI[bank], tumpuk = Object.entries(B).map(([k, v]) => [k, r.kocok(v)]), out = [];
  while (out.length < n && tumpuk.some(([, v]) => v.length)) for (const [k, v] of r.kocok(tumpuk)) if (v.length && out.length < n) { const [t, b, a, c, d, p] = v.pop().split('|'), o = r.kocok([b, a, c, d]); out.push({ tanya: `<span class="fig-teks">${aman(t)}</span>Apa yang sebaiknya kamu lakukan?`, opsi: o, kunci: o.indexOf(b), jelas: `<b>${k}.</b> ${aman(p)}`, aspek: k, jenis: k }); }
  return r.kocok(out);
}
// Rekap jawaban per aspek, dipakai di halaman hasil.
export function rekapSituasi(h) { const m = {}; h.soal.forEach((s, i) => { const x = m[s.aspek] = m[s.aspek] || [0, 0]; x[1]++; if (h.jawab[i] === s.kunci) x[0]++; }); return Object.entries(m).map(([k, [b, n]]) => [k, b, n]).sort((a, b) => a[1] / a[2] - b[1] / b[2]); }
