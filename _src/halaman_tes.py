"""Halaman tes tambahan Psikotesku. Dipanggil dari build.py lewat buat(H), H berisi pembantu dari build.py."""
import json, os

KEPRIBADIAN = [("tes-16-kepribadian/", "Tes 16 tipe kepribadian", "40 pilihan yang menghasilkan kode empat huruf seperti ISTJ atau ENFP.", "Sekitar 6 menit"),
               ("tes-disc/", "Tes DISC", "Gaya kerja dominan, pengaruh, stabil, dan cermat, lengkap dengan tabel paling dan kurang.", "Sekitar 7 menit"),
               ("tes-temperamen/", "Tes 4 temperamen", "Sanguinis, koleris, melankolis, atau plegmatis: mana yang paling kuat.", "Sekitar 4 menit"),
               ("tes-gaya-kerja/", "Tes gaya kerja (PAPI, EPPS)", "50 pasangan pernyataan seperti di seleksi kerja, dengan cek konsistensi.", "Sekitar 9 menit"),
               ("tes-big-five/", "Tes Big Five", "Lima sisi kepribadian yang dipakai di penelitian psikologi.", "Sekitar 7 menit"),
               ("tes-minat-karier/", "Tes minat karier dan jurusan", "48 kegiatan, hasilnya kode minat, jurusan kuliah, SMK, dan pekerjaan.", "Sekitar 5 menit"),
               ("tes-gaya-belajar/", "Tes gaya belajar", "Visual, auditori, atau kinestetik, dengan tips belajar.", "Sekitar 3 menit")]
CATATAN_K = '<p class="catatan">Hasil ini untuk mengenal diri dan berlatih, bukan diagnosis dan bukan pengganti tes resmi. Alat tes yang dipakai perusahaan dibakukan, dan hasilnya dibaca psikolog bersama wawancara.</p>'


def buat(H):
    ruang, kartu, faq, riwayat, CAT, daftar_tes, h_pg, CARA_PG = (H[k] for k in ("ruang", "kartu", "faq", "riwayat_html", "CATATAN", "daftar_tes", "h_pg", "CARA_PG"))
    contoh = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "contoh.json"), encoding="utf-8"))
    lain = lambda akar, s: f'<section><h2>Latihan lain</h2>{daftar_tes(akar, s)}</section>'
    ul = lambda *x: "<ul>" + "".join(f"<li>{i}</li>" for i in x) + "</ul>"
    tabel = lambda kepala, baris: '<div class="tabel-wadah"><table class="riwayat"><thead><tr>' + "".join(f"<th>{k}</th>" for k in kepala) + "</tr></thead><tbody>" + "".join("<tr>" + "".join(f"<td>{c}</td>" for c in b) + "</tr>" for b in baris) + "</tbody></table></div>"

    def hal(tes, slug, judul, desk, h1, lede, cara, peng, isi, suara=False, catatan=CAT):
        def fn(akar):
            return {"slug": slug, "judul": judul + " | Psikotesku", "desk": desk, "jenis": "alat", "alat": ruang(tes, h1, lede, cara, peng, suara=suara),
                    "isi": riwayat() + (isi(akar) if callable(isi) else isi) + catatan + lain(akar, slug)}
        fn.__name__ = "h_" + tes
        return fn

    # ------------------------------------------------------------ gambar dan ruang
    def isi_gambar(akar):
        return f"""<section><h2>Contoh soal dan pembahasan</h2>{contoh['gambar']}</section>
<section><h2>Empat jenis soal gambar</h2>
<p>Pilihan jenis soal di atas mengikuti susunan yang lazim di tes CFIT (Culture Fair Intelligence Test) karya Raymond B. Cattell. Tes ini memakai gambar supaya tidak bergantung pada bahasa.</p>
{ul("<b>Deret gambar.</b> Beberapa gambar berubah menurut aturan. Kamu memilih gambar berikutnya.", "<b>Gambar yang berbeda.</b> Empat gambar mengikuti satu aturan, satu gambar tidak.", "<b>Matriks.</b> Kotak 3 × 3 dengan satu kotak kosong. Aturannya berlaku menurut baris, kolom, atau keduanya.", "<b>Letak titik (topologi).</b> Contoh menunjukkan titik di dalam bangun tertentu dan di luar bangun lain. Kamu mencari gambar yang punya daerah dengan keadaan sama.")}</section>
<section><h2>Cara cepat menemukan aturannya</h2>
{ul("Periksa satu unsur pada satu waktu: bentuk, jumlah, warna, ukuran, arah putar, lalu letak.", "Bila ada dua benda di satu gambar, ikuti gerak masing-masing secara terpisah.", "Coret pilihan yang salah satu unsurnya sudah pasti keliru. Sering kali tersisa dua pilihan saja.", "Pada matriks, uji aturanmu di baris pertama dan kedua dulu sebelum memakainya di baris ketiga.", "Jangan berhenti lebih dari satu menit di satu soal. Lompati dan kembali bila waktu tersisa.")}</section>
<section><h2>Pertanyaan umum</h2>{faq([("Apakah soalnya sama dengan tes CFIT atau tes Raven?", "Tidak. Semua gambar dibuat acak oleh program. Yang sama adalah jenis penalarannya, jadi kamu berlatih cara berpikirnya, bukan menghafal jawabannya."), ("Berapa soal di tes sungguhan?", "Berbeda di tiap alat tes. Umumnya waktunya sangat singkat, hanya beberapa menit untuk belasan soal, sehingga kecepatan ikut menentukan."), ("Bagaimana kalau selalu bingung di soal putaran?", f'Latih khusus putaran dan cermin di <a href="{akar}tes-spasial/">tes spasial</a>, lalu kembali ke sini.')])}</section>"""

    def isi_ruang(akar):
        return f"""<section><h2>Contoh soal dan pembahasan</h2>{contoh['spasial']}</section>
<section><h2>Sebelas jaring-jaring kubus</h2><p>Hanya ada sebelas bentuk jaring-jaring kubus. Bentuk lain adalah salah satu dari ini yang diputar atau dicerminkan.</p>{contoh['jaring']}
<p>Cara cepat mencari sisi yang berhadapan: pada tiga persegi yang berderet lurus, persegi pertama dan ketiga selalu berhadapan. Persegi yang bersebelahan di jaring-jaring tidak mungkin berhadapan.</p></section>
<section><h2>Tips tiap jenis soal</h2>
{ul("<b>Putaran dan cermin.</b> Pilih satu ciri, misalnya kaki pendek di sebelah kanan, lalu ikuti ciri itu saat gambar diputar. Bila berpindah sisi, berarti cermin.", "<b>Mencocokkan kubus.</b> Cari dua lambang yang sama, lalu periksa apakah letak dan arahnya masih cocok setelah kubus digulingkan.", "<b>Menghitung kubus.</b> Hitung per lapis dari bawah, atau per tiang. Kubus di bawah tumpukan pasti ada walaupun tidak terlihat.", "<b>Potongan bangun.</b> Lihat sudut siku-siku dan sisi lengkung lebih dulu. Keduanya paling cepat menyingkirkan pilihan yang salah.")}</section>
<section><h2>Pertanyaan umum</h2>{faq([("Tes spasial dipakai untuk apa?", "Untuk melihat kemampuan membayangkan benda di ruang, yang dibutuhkan misalnya di teknik, arsitektur, desain, penerbangan, dan pekerjaan lapangan."), ("Apakah ada di tes IST?", f'Ada. Subtes FA berisi potongan bangun dan subtes WU berisi kubus. Coba keduanya berurutan di <a href="{akar}tes-ist/">latihan tes IST</a>.'), ("Apakah kemampuan ini bisa dilatih?", "Bisa. Latihan singkat dan rutin membuat matamu lebih cepat mengenali putaran, lipatan, dan tumpukan.")])}</section>"""

    def isi_cerita(akar):
        return f"""<section><h2>Contoh soal dan pembahasan</h2>{contoh['cerita']}</section>
<section><h2>Rumus yang sering dipakai</h2>
{tabel(["Jenis soal", "Cara menghitung"], [["Kecepatan", "Jarak dibagi waktu"], ["Berpapasan", "Jarak dibagi jumlah kedua kecepatan"], ["Bekerja bersama", "1 dibagi (1/a + 1/b)"], ["Jumlah pekerja berubah", "Orang × hari semula, dibagi jumlah orang yang baru"], ["Persen naik atau turun", "Selisih dibagi nilai awal, kali 100%"], ["Rata-rata baru", "Jumlah semua nilai dibagi banyaknya nilai"], ["Skala peta", "Jarak pada peta × angka skala"], ["Berkedip atau bertemu bersama lagi", "KPK dari kedua selang waktu"]])}</section>
<section><h2>Tips mengerjakan</h2>
{ul("Baca pertanyaannya dulu, baru ceritanya, supaya tahu angka mana yang penting.", "Tulis satuannya. Banyak jawaban salah karena menit tercampur dengan jam.", "Pada soal persen, pembaginya selalu nilai awal, bukan nilai akhir.", "Pada tabel, tunjuk baris dan kolomnya dengan jari atau pensil supaya tidak salah baca.")}</section>"""

    def isi_hafalan(akar):
        return f"""<section><h2>Dua jenis latihan</h2>
<p><b>Hafalan kata</b> mirip subtes ME pada tes IST. Kamu mendapat waktu untuk menghafal kata-kata dalam beberapa kelompok, lalu ditanya kelompok dari kata yang berawalan huruf tertentu. Karena yang ditanya hanya huruf awalnya, kamu benar-benar harus ingat katanya.</p>
<p><b>Rentang angka</b> menampilkan angka satu per satu. Kamu mengetik ulang berurutan atau dari belakang. Panjangnya bertambah sampai kamu salah dua kali.</p></section>
<section><h2>Cara menghafal lebih cepat</h2>
{ul("Hafalkan huruf awalnya sebagai satu rangkaian per kelompok, misalnya bunga: K, M, D, S.", "Buat cerita pendek yang menghubungkan kata-kata satu kelompok. Cerita yang lucu lebih mudah diingat.", "Ulangi dari ingatan, jangan hanya membaca berulang. Tutup mata dan sebutkan satu kelompok.", "Pecah angka panjang menjadi potongan dua atau tiga angka, seperti nomor telepon.", "Sisakan 20 detik terakhir untuk mengulang kelompok yang paling sulit.")}</section>
<section><h2>Pertanyaan umum</h2>{faq([("Berapa lama waktu menghafal di tes IST?", "Umumnya 3 menit untuk menghafal dan 6 menit untuk menjawab 20 soal. Pilihan 20 kata di sini memakai waktu yang sama."), ("Bolehkah mencatat saat menghafal?", "Tidak. Pada tes sungguhan lembar hafalan dikumpulkan sebelum soal dibagikan.")])}</section>"""

    # ------------------------------------------------------------ paket lengkap
    IST = [("SE", "Melengkapi kalimat", "Pengetahuan umum dan nalar bahasa", "20 soal", "6 menit"), ("WA", "Kata yang tidak sekelompok", "Memahami makna kata", "20 soal", "6 menit"), ("AN", "Hubungan kata", "Menghubungkan dua hal", "20 soal", "7 menit"), ("GE", "Persamaan dua kata", "Mencari konsep umum", "16 soal", "8 menit"), ("RA", "Hitungan soal cerita", "Berhitung praktis", "20 soal", "10 menit"), ("ZR", "Deret angka", "Berhitung dengan pola", "20 soal", "10 menit"), ("FA", "Potongan bangun", "Membayangkan bentuk utuh", "20 soal", "7 menit"), ("WU", "Kubus", "Membayangkan ruang", "20 soal", "9 menit"), ("ME", "Hafalan kata", "Daya ingat", "20 soal", "3 + 6 menit")]

    def isi_ist(akar):
        return f"""<section><h2>Sembilan subtes IST</h2>
<p>IST (Intelligenz Struktur Test) disusun Rudolf Amthauer di Jerman pada 1953 dan banyak dipakai di Indonesia untuk seleksi kerja serta penjurusan. Bentuk yang lazim berisi 176 soal dalam sembilan subtes, masing-masing dengan batas waktu sendiri.</p>
{tabel(["Kode", "Isi", "Yang dilihat", "Soal", "Waktu"], IST)}
<p class="kecil">Jumlah soal dan waktu mengikuti yang umum disebut di bahan kuliah psikologi. Paket Penuh di sini memakai susunan yang sama dengan soal buatan sendiri.</p></section>
<section><h2>Tips mengerjakan</h2>
{ul("Waktu setiap subtes ketat dan tidak bisa dipindah ke subtes lain. Isi semua nomor sebelum waktunya habis.", "Subtes GE pada tes asli dijawab dengan menulis satu kata. Biasakan menyebut kata umum yang paling tepat, bukan yang terlalu luas.", "Untuk FA dan WU, jangan memutar kertas terlalu lama. Cari satu ciri yang paling khas.", "Istirahat cukup malam sebelumnya. Hampir satu setengah jam berpikir tanpa jeda sangat menguras tenaga.")}</section>
<section><h2>Pertanyaan umum</h2>{faq([("Apakah hasil di sini berupa skor IQ?", "Tidak. Hasilnya persentase jawaban benar di tiap subtes, berguna untuk melihat bagian mana yang perlu dilatih. Skor IST resmi memakai tabel norma dan hanya boleh dibaca psikolog."), ("Apakah soalnya soal IST asli?", "Bukan. Semua soal ditulis atau dibuat acak untuk latihan. Soal asli dilindungi dan tidak boleh disebarkan."), ("Paket mana yang sebaiknya dipilih?", "Mulai dari Singkat untuk mengenal kesembilan bentuk soal, lanjut ke Setengah, lalu Penuh beberapa hari sebelum tes.")])}</section>"""

    def isi_iq(akar):
        return f"""<section><h2>Apa yang diukur tes IQ</h2>
<p>Tes IQ mengukur kemampuan bernalar: melihat pola pada gambar dan angka, memahami hubungan kata, menarik kesimpulan, dan membayangkan ruang. Latihan di halaman ini memuat kelima bagian itu dengan waktu yang ketat.</p></section>
<section><h2>Mengapa di sini tidak ada angka IQ</h2>
<p>Skor IQ bukan persentase jawaban benar. Skor itu didapat dengan membandingkan hasilmu terhadap kelompok besar orang seumurmu yang mengerjakan soal yang sama. Rata-ratanya dibuat 100 dengan simpangan baku 15, sehingga sekitar 68 dari 100 orang berada di antara 85 dan 115.</p>
<p>Tes gratis di internet, termasuk halaman ini, tidak punya data pembanding seperti itu. Angka IQ yang muncul dari tes semacam itu hanya tebakan, jadi kami tidak menampilkannya. Bila membutuhkan hasil resmi, misalnya untuk sekolah atau Mensa, datanglah ke biro psikologi, rumah sakit, atau fakultas psikologi.</p>
{tabel(["Rentang skor", "Sebutan yang sering dipakai", "Perkiraan bagian penduduk"], [["130 ke atas", "Sangat tinggi", "2%"], ["115 sampai 129", "Di atas rata-rata", "14%"], ["85 sampai 114", "Rata-rata", "68%"], ["70 sampai 84", "Di bawah rata-rata", "14%"], ["Di bawah 70", "Sangat rendah", "2%"]])}</section>
<section><h2>Cara memakai latihan ini</h2>
{ul("Kerjakan sekali tanpa persiapan, lalu lihat bagian dengan nilai terendah.", "Latih bagian itu lewat halaman latihannya masing-masing selama beberapa hari.", "Ulangi latihan tes IQ. Soalnya selalu baru, jadi kenaikan nilaimu berasal dari kemampuan, bukan hafalan.")}</section>
<section><h2>Pertanyaan umum</h2>{faq([("Apakah IQ bisa naik karena latihan?", "Latihan membuatmu terbiasa dengan bentuk soal dan waktunya, sehingga skor tes biasanya naik sedikit. Itu tidak sama dengan naiknya kecerdasan secara umum."), ("Apakah tes ini cocok untuk anak?", "Soalnya disusun untuk remaja dan dewasa. Tes kecerdasan anak memakai alat dan pembanding yang berbeda menurut umur."), ("Apakah jawaban saya dikirim ke server?", "Tidak. Semua dihitung di perangkatmu.")])}</section>"""

    # ------------------------------------------------------------ konsentrasi, reaksi, buta warna
    isi_kons = f"""<section><h2>Empat latihan konsentrasi</h2>
{ul("<b>Tabel Schulte.</b> Ketuk angka berurutan secepatnya. Namanya dari psikiater Jerman Walter Schulte dan sering dipakai untuk melatih jangkauan pandangan.", "<b>Warna kata (Stroop).</b> Kata MERAH bisa saja dicetak biru, dan yang dipilih adalah warna hurufnya. Kamu berlatih menahan dorongan membaca.", "<b>Titik empat (Bourdon).</b> Tandai semua kelompok berisi empat titik. Bentuk ini dipakai di sebagian psikotes untuk melihat ketelitian dan kestabilan kerja.")}</section>
<section><h2>Supaya konsentrasi terjaga</h2>
{ul("Matikan notifikasi dan letakkan ponsel lain jauh dari meja.", "Berlatih singkat tetapi setiap hari. Lima menit lebih berguna daripada satu jam seminggu sekali.", "Kalau mata lelah, lihat benda jauh selama 20 detik sebelum melanjutkan.", "Jangan mengejar rekor saat mengantuk. Kurang tidur adalah penyebab paling umum hasil yang turun.")}</section>
<section><h2>Pertanyaan umum</h2>{faq([("Berapa waktu yang bagus untuk tabel Schulte 5 × 5?", "Patokan yang sering dipakai untuk orang dewasa sekitar 30 sampai 45 detik. Setelah rutin berlatih, banyak orang turun di bawah 30 detik."), ("Apakah tes ini bisa menunjukkan ADHD?", "Tidak. ADHD hanya bisa ditegakkan dokter atau psikolog lewat pemeriksaan lengkap.")])}</section>"""
    isi_reaksi = f"""<section><h2>Berapa waktu reaksi yang wajar</h2>
<p>Orang dewasa umumnya membutuhkan sekitar 200 sampai 300 milidetik untuk menanggapi cahaya, dan sedikit lebih cepat untuk bunyi. Umur, kurang tidur, dan alkohol membuatnya lebih lambat.</p>
<p>Layar dan perangkat juga menambah jeda. Ponsel, layar 60 Hz, atau tetikus nirkabel bisa menambah 20 sampai 100 milidetik, jadi bandingkan hasilmu dari perangkat yang sama.</p></section>
<section><h2>Di mana kecepatan reaksi diperiksa</h2>
{ul("Seleksi pengemudi, masinis, pilot, dan operator alat berat.", "Atlet, misalnya pelari jarak pendek dan penjaga gawang.", "Pemain gim yang ingin membandingkan perangkatnya.")}</section>"""

    def isi_warna(akar):
        return f"""<section><h2>Sebelum mulai</h2>
{ul("Naikkan kecerahan layar dan matikan mode malam atau penyaring cahaya biru.", "Pegang ponsel sejauh lengan, di ruangan yang terang tetapi layarnya tidak silau.", "Lepas kacamata berwarna. Kacamata baca atau minus tetap dipakai.", "Jawab dalam tiga sampai lima detik. Kalau tidak terlihat angka, tekan Tidak terlihat angka.")}</section>
<section><h2>Jenis buta warna</h2>
{tabel(["Jenis", "Yang sulit dibedakan", "Seberapa sering"], [["Protan", "Merah dan hijau, merah tampak lebih gelap", "Sering, terutama pada pria"], ["Deutan", "Merah dan hijau", "Paling sering, terutama pada pria"], ["Tritan", "Biru dan kuning", "Jarang"], ["Buta warna total", "Semua warna tampak abu-abu", "Sangat jarang"]])}
<p>Kesulitan merah-hijau biasanya bawaan dan diturunkan lewat kromosom X, sehingga jauh lebih sering dialami pria, sekitar 1 dari 12, dibanding wanita, sekitar 1 dari 200. Menurut <a href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness" rel="noopener" target="_blank">National Eye Institute</a>, belum ada obat untuk buta warna bawaan, tetapi kacamata atau lensa khusus bisa membantu membedakan warna. Sebagian penyakit mata dan obat juga bisa mengubah penglihatan warna, jadi perubahan yang baru terasa perlu diperiksakan.</p></section>
<section><h2>Tes resmi untuk sekolah dan pekerjaan</h2>
<p>Surat keterangan tidak buta warna diterbitkan dokter setelah pemeriksaan, umumnya dengan buku Ishihara, di puskesmas, klinik, atau rumah sakit. Hasil latihan di layar tidak bisa dipakai sebagai gantinya. Syaratnya berbeda di setiap sekolah, kampus, dan instansi, jadi baca pengumuman resminya.</p></section>
<section><h2>Pertanyaan umum</h2>{faq([("Apakah pelatnya sama dengan buku Ishihara?", "Tidak. Pelat di sini dibuat acak oleh program setiap kali latihan, jadi tidak bisa dihafal. Cara kerjanya serupa: angka hanya berbeda warna, bukan terang gelapnya."), ("Mengapa hasilnya berbeda di ponsel dan laptop?", "Setiap layar menampilkan warna sedikit berbeda. Karena itu hasil di layar hanya petunjuk awal."), ("Bisakah buta warna dilatih supaya sembuh?", "Buta warna bawaan tidak hilang karena latihan. Menghafal pelat hanya menutupi masalah yang bisa berbahaya di pekerjaan tertentu.")])}</section>"""

    def isi_menggambar(akar):
        return f"""<section><h2>Tiga tes menggambar yang sering dijumpai</h2>
{tabel(["Tes", "Perintah umum", "Kertas"], [["DAP (Draw a Person)", "Gambar satu orang lengkap, lalu tulis nama, umur, dan kegiatannya", "HVS berdiri"], ["BAUM (tes pohon)", "Gambar pohon berkayu, bukan pohon kelapa, pisang, bambu, atau perdu", "HVS berdiri"], ["HTP (House, Tree, Person)", "Gambar rumah, pohon, dan orang dalam satu kertas", "HVS mendatar"]])}</section>
<section><h2>Tips menggambar</h2>
{ul("Dengarkan larangannya. Menggambar pohon yang dilarang adalah kesalahan yang paling sering terjadi.", "Gambar orang secara utuh dari kepala sampai kaki, bukan hanya wajah dan bukan orang lidi.", "Beri kegiatan yang jelas, misalnya guru yang mengajar atau petani yang mencangkul.", "Letakkan gambar di tengah dengan ukuran sedang, kira-kira dua pertiga tinggi kertas.", "Tarik garis dengan yakin. Garis yang putus-putus dan terlalu banyak dihapus membuat gambar tampak ragu.", "Untuk pohon, gambar akar, batang dua garis, dahan, ranting, dan daun.")}</section>
<section><h2>Pertanyaan umum</h2>{faq([("Harus pandai menggambar?", "Tidak. Yang dilihat kelengkapan dan kesesuaian dengan perintah, bukan keindahannya."), ("Apakah gambar bisa membaca kepribadian?", "Penafsiran gambar masih diperdebatkan. Penelitian menunjukkan ketepatannya terbatas bila dipakai sendiri, sehingga psikolog memakainya bersama tes lain dan wawancara."), ("Apa bedanya dengan tes Wartegg?", f'Tes Wartegg memberi delapan kotak bertanda yang harus dilanjutkan. Latihannya ada di <a href="{akar}tes-wartegg/">halaman tes Wartegg</a>.')])}</section>"""

    # ------------------------------------------------------------ kepribadian
    CARA_K = ["Pilih jawaban yang paling menggambarkan dirimu sehari-hari, bukan yang terdengar paling bagus.", "Jawab spontan. Jawaban pertama biasanya yang paling jujur.", "Kamu bisa kembali ke pernyataan sebelumnya. Tidak ada batas waktu dan tidak ada jawaban yang salah."]
    TIPE = [("ISTJ", "Penjaga keteraturan"), ("ISFJ", "Penopang yang setia"), ("INFJ", "Pendengar berwawasan"), ("INTJ", "Perancang strategi"), ("ISTP", "Pemecah masalah praktis"), ("ISFP", "Pekarya yang hangat"), ("INFP", "Penjaga nilai"), ("INTP", "Penelaah gagasan"), ("ESTP", "Penggerak lapangan"), ("ESFP", "Penyemangat suasana"), ("ENFP", "Pembuka peluang"), ("ENTP", "Penantang gagasan"), ("ESTJ", "Pengatur pekerjaan"), ("ESFJ", "Perekat tim"), ("ENFJ", "Pembimbing"), ("ENTJ", "Pemimpin bertujuan")]
    isi_16 = f"""<section><h2>Arti empat hurufnya</h2>
{tabel(["Pasangan", "Pertanyaannya", "Huruf"], [["Ekstrover atau introver", "Dari mana kamu mendapat tenaga?", "E atau I"], ["Fakta atau gagasan", "Informasi seperti apa yang kamu percaya?", "S atau N"], ["Logika atau perasaan", "Bagaimana kamu memutuskan?", "T atau F"], ["Terencana atau luwes", "Bagaimana kamu mengatur hidup?", "J atau P"]])}</section>
<section><h2>Enam belas tipe</h2>{tabel(["Kode", "Julukan di sini"], TIPE)}</section>
<section><h2>Hubungannya dengan MBTI</h2>
<p>Pembagian ini berasal dari gagasan Carl Jung yang dikembangkan Katharine Cook Briggs dan Isabel Briggs Myers menjadi alat tes MBTI. MBTI adalah merek dagang milik The Myers &amp; Briggs Foundation. Tes di halaman ini memakai pernyataan buatan sendiri dan tidak berhubungan dengan pemilik merek itu.</p>
<p>Para peneliti mengkritik pembagian 16 tipe karena sifat manusia sebenarnya bertingkat, bukan terbelah dua, dan hasilnya bisa berubah saat tes diulang. Pemilik MBTI sendiri tidak menganjurkan alatnya dipakai untuk menyaring pelamar. Pakai hasilnya untuk mengenal diri dan membuka obrolan, bukan untuk menilai orang.</p></section>
<section><h2>Pertanyaan umum</h2>{faq([("Mengapa hasil saya berubah dari tes sebelumnya?", "Bila nilaimu di satu pasangan mendekati tengah, misalnya 50 banding 50, satu jawaban saja bisa mengubah hurufnya. Lihat persentasenya, bukan hanya hurufnya."), ("Tipe mana yang paling bagus?", "Tidak ada. Setiap tipe punya kekuatan dan hal yang perlu dijaga."), ("Apakah cocok untuk memilih jurusan?", "Sebagai bahan pertimbangan boleh. Untuk jurusan, tes minat karier biasanya lebih langsung membantu.")])}</section>"""
    isi_disc = f"""<section><h2>Arti D, I, S, dan C</h2>
{tabel(["Gaya", "Ciri", "Nyaman dengan", "Kurang nyaman dengan"], [["D, dominan", "Tegas, cepat, mengejar hasil", "Tantangan dan wewenang", "Dihambat rincian"], ["I, pengaruh", "Ramah, bersemangat, meyakinkan", "Bertemu banyak orang", "Bekerja sendirian"], ["S, stabil", "Sabar, setia, konsisten", "Suasana rukun", "Perubahan mendadak"], ["C, cermat", "Teliti, sistematis, berhati-hati", "Data dan aturan jelas", "Pekerjaan asal cepat"]])}
<p>Model DISC berasal dari buku William Moulton Marston, <i>Emotions of Normal People</i>, yang terbit pada 1928. Banyak perusahaan memakainya untuk membahas gaya kerja dan penempatan.</p></section>
<section><h2>Cara mengisi kolom P dan K</h2>
{ul("P untuk pernyataan yang paling menggambarkan dirimu, K untuk yang paling tidak menggambarkan dirimu.", "Dalam satu kelompok kadang semuanya terasa cocok. Pilih saja yang paling dulu terlintas.", "Bayangkan dirimu di tempat kerja atau sekolah, bukan di rumah, supaya jawabannya konsisten.")}</section>
<section><h2>Pertanyaan umum</h2>{faq([("Apa arti selisih?", "Selisih adalah jumlah Paling dikurangi jumlah Kurang. Angka positif berarti gaya itu lebih sering kamu pilih sebagai dirimu."), ("Hasil seperti apa yang dicari perusahaan?", "Bergantung pada jabatannya. Tenaga penjualan sering dicari yang D atau I tinggi, sedangkan staf keuangan atau mutu yang C tinggi. Jawaban yang dibuat-buat justru membuatmu ditempatkan di pekerjaan yang tidak cocok."), ("Apakah gaya seseorang bisa berubah?", "Gaya yang ditampilkan bisa menyesuaikan pekerjaan. Kecenderungan dasarnya biasanya lebih menetap.")])}</section>"""
    isi_temp = f"""<section><h2>Empat temperamen</h2>
{tabel(["Temperamen", "Ciri utama", "Perlu dijaga"], [["Sanguinis", "Ceria, suka bergaul, spontan", "Mudah teralih dan lupa janji"], ["Koleris", "Tegas, mandiri, mengejar hasil", "Tidak sabaran dan suka memerintah"], ["Melankolis", "Teliti, mendalam, terencana", "Terlalu keras pada diri sendiri"], ["Plegmatis", "Tenang, sabar, cinta damai", "Menunda dan menghindari masalah"]])}
<p>Gagasan ini berasal dari Yunani kuno, dari Hippokrates dan Galenus, yang mengaitkan sifat manusia dengan empat cairan tubuh. Dasar kedokterannya sudah lama ditinggalkan, tetapi keempat namanya tetap dipakai sebagai cara mudah membicarakan sifat orang.</p></section>
<section><h2>Pertanyaan umum</h2>{faq([("Bisakah punya dua temperamen?", "Bisa, dan itu yang paling sering. Lihat dua persentase teratasmu, misalnya sanguinis dengan koleris."), ("Apa bedanya dengan DISC?", "Keduanya mirip. DISC memakai empat gaya untuk membahas pekerjaan, sedangkan temperamen dipakai untuk membahas sifat sehari-hari.")])}</section>"""
    isi_gk = f"""<section><h2>Mirip tes PAPI dan EPPS</h2>
<p>Banyak seleksi kerja memakai kuesioner pilihan paksa: dua pernyataan yang sama-sama terdengar baik, dan kamu harus memilih satu. PAPI Kostick berisi 90 pasangan pernyataan tentang peran dan kebutuhan kerja. EPPS (Edwards Personal Preference Schedule) berisi 225 pasangan tentang 15 kebutuhan. Latihan ini memakai bentuk yang sama dengan pernyataan buatan sendiri, dan sepuluh aspek yang sering ditanyakan.</p></section>
<section><h2>Sepuluh aspek di latihan ini</h2>
{tabel(["Aspek", "Yang digambarkan"], [["Memimpin", "Dorongan mengarahkan orang dan memutuskan"], ["Kerja keras", "Ketekunan dan daya tahan"], ["Teratur", "Kebiasaan merencanakan"], ["Kerja sama", "Kebutuhan bekerja bersama"], ["Mandiri", "Bekerja tanpa banyak arahan"], ["Teliti", "Perhatian pada rincian"], ["Gagasan baru", "Keterbukaan pada perubahan"], ["Prestasi", "Keinginan mencapai target"], ["Tenang", "Pengendalian diri"], ["Patuh aturan", "Kedisiplinan"]])}</section>
<section><h2>Tips menghadapi tes kepribadian kerja</h2>
{ul("Jawab apa adanya. Lima pasangan di latihan ini muncul dua kali, seperti pada tes sungguhan, untuk melihat konsistensimu.", "Baca uraian jabatan yang dilamar supaya kamu tahu apakah pekerjaan itu memang cocok denganmu.", "Jangan terlalu lama menimbang. Sepuluh detik per pasangan sudah cukup.", "Isi semua nomor. Nomor kosong membuat hasilnya sulit dibaca.")}</section>"""
    isi_b5 = f"""<section><h2>Lima faktornya</h2>
{tabel(["Faktor", "Bila tinggi", "Bila rendah"], [["Keterbukaan", "Ingin tahu dan imajinatif", "Praktis dan suka yang sudah dikenal"], ["Kesungguhan", "Teratur dan tekun", "Santai dan spontan"], ["Ekstraversi", "Suka bergaul dan bersemangat", "Tenang dan suka sendiri"], ["Keramahan", "Peduli dan mudah bekerja sama", "Kritis dan suka bersaing"], ["Ketenangan emosi", "Stabil dan jarang cemas", "Peka dan mudah khawatir"]])}
<p>Dalam bahasa Inggris model ini dikenal dengan singkatan OCEAN. Pernyataannya disusun dengan mengacu pada IPIP (International Personality Item Pool), kumpulan pernyataan yang bebas dipakai umum.</p></section>
<section><h2>Pertanyaan umum</h2>{faq([("Apa bedanya dengan 16 tipe?", "Big Five memberi angka di lima sisi, bukan memasukkanmu ke satu kotak. Karena itu model ini lebih banyak dipakai peneliti."), ("Apakah skor bisa berubah?", "Bisa sedikit, terutama karena umur dan pengalaman. Perubahannya biasanya pelan.")])}</section>"""
    isi_minat = f"""<section><h2>Enam jenis minat</h2>
{tabel(["Kode", "Minat", "Contoh pekerjaan"], [["R", "Realistis: alat, mesin, alam", "Teknisi, petani, surveyor"], ["I", "Investigatif: meneliti, menganalisis", "Dokter, programmer, peneliti"], ["A", "Artistik: mencipta karya", "Desainer, penulis, musisi"], ["S", "Sosial: membantu dan mengajar", "Guru, perawat, konselor"], ["E", "Berwirausaha: memimpin, meyakinkan", "Manajer, pengacara, pedagang"], ["C", "Konvensional: data dan ketertiban", "Akuntan, staf administrasi, bankir"]])}
<p>Enam kelompok ini dikenal sebagai kode RIASEC dari psikolog John L. Holland, dan dipakai luas untuk bimbingan karier di sekolah.</p></section>
<section><h2>Memilih jurusan setelah tahu kode minat</h2>
{ul("Mulai dari dua huruf teratas. Jurusan yang memadukan keduanya biasanya lebih betah dijalani.", "Cocokkan dengan nilai rapor. Minat tinggi dengan nilai rendah berarti kamu perlu usaha lebih, bukan berarti harus menyerah.", "Tanyakan isi kuliahnya kepada kakak kelas. Nama jurusan sering menipu.", "Cek biaya, lokasi, dan peluang kerja, lalu bicarakan dengan orang tua dan guru BK.")}</section>
<section><h2>Pertanyaan umum</h2>{faq([("Apakah ini tes bakat?", "Bukan. Tes ini melihat kesukaan. Bakat dilihat dari tes kemampuan seperti tes numerik, verbal, dan spasial."), ("Kode saya semuanya hampir sama, bagaimana?", "Itu wajar bila kamu suka banyak hal atau belum banyak mencoba. Ikuti kegiatan yang berbeda selama beberapa bulan, lalu ulangi tesnya.")])}</section>"""
    isi_gb = f"""<section><h2>Tiga kebiasaan belajar</h2>
{tabel(["Gaya", "Ciri", "Yang bisa dicoba"], [["Visual", "Mudah ingat gambar dan tulisan", "Peta konsep, warna, video"], ["Auditori", "Mudah ingat suara dan penjelasan", "Diskusi, membaca keras, rekaman"], ["Kinestetik", "Mudah ingat lewat gerakan dan praktik", "Latihan soal, peragaan, percobaan"]])}</section>
<section><h2>Yang perlu diketahui guru dan orang tua</h2>
<p>Tes gaya belajar sering dipakai sebagai asesmen awal di kelas. Manfaatnya untuk mengenal kebiasaan siswa dan membuka obrolan. Namun, penelitian belum menemukan bukti bahwa hasil belajar meningkat bila siswa hanya diajar sesuai gayanya. Cara yang lebih terbukti adalah latihan mengingat, belajar bertahap di beberapa hari, dan menggabungkan gambar, suara, serta praktik.</p></section>
<section><h2>Pertanyaan umum</h2>{faq([("Bolehkah dipakai untuk satu kelas?", "Boleh. Bagikan tautan halaman ini kepada siswa, lalu minta mereka mengirim hasilnya lewat tombol Bagikan hasil."), ("Apakah gaya belajar bisa berubah?", "Bisa. Kebiasaan belajar mengikuti mata pelajaran, guru, dan kebutuhan.")])}</section>"""

    def h_kepribadian(akar):
        kartu_k = '<ul class="daftar-tes">' + "".join(f'<li><a href="{akar}{s}"><b>{n}</b><span>{d}</span><small>{w}</small></a></li>' for s, n, d, w in KEPRIBADIAN) + "</ul>"
        isi = f"""<section class="isi-lebar"><h2>Pilih tesnya</h2>{kartu_k}</section>
<section><h2>Mana yang harus dicoba dulu</h2>
{tabel(["Tujuanmu", "Tes yang cocok"], [["Berlatih untuk seleksi kerja", f'<a href="{akar}tes-gaya-kerja/">Gaya kerja</a> dan <a href="{akar}tes-disc/">DISC</a>'], ["Memilih jurusan atau pekerjaan", f'<a href="{akar}tes-minat-karier/">Minat karier</a>'], ["Mengenal diri dengan cepat", f'<a href="{akar}tes-temperamen/">4 temperamen</a> atau <a href="{akar}tes-16-kepribadian/">16 tipe</a>'], ["Hasil yang paling dekat dengan penelitian", f'<a href="{akar}tes-big-five/">Big Five</a>'], ["Asesmen awal di kelas", f'<a href="{akar}tes-gaya-belajar/">Gaya belajar</a> dan <a href="{akar}tes-kecerdasan-majemuk/">kecerdasan majemuk</a>'], ["Wawancara calon pemimpin tim", f'<a href="{akar}tes-gaya-kepemimpinan/">Gaya kepemimpinan</a> dan <a href="{akar}tes-kecerdasan-emosi/">kecerdasan emosi</a>'], ["Obrolan ringan dengan teman atau pasangan", f'<a href="{akar}tes-enneagram/">Enneagram</a>, <a href="{akar}tes-introvert-ekstrovert/">introver ekstrover</a>, dan <a href="{akar}tes-bahasa-kasih/">bahasa kasih</a>']])}</section>
<section><h2>Tips menjawab tes kepribadian saat melamar kerja</h2>
{ul("Jawab jujur dan konsisten. Tes yang baik mengulang pertanyaan serupa dengan kalimat berbeda.", "Hindari selalu memilih jawaban di tengah. Hasilnya jadi sulit dibaca.", "Bayangkan dirimu di tempat kerja saat menjawab.", "Tidak ada kunci jawaban. Yang dicari adalah kecocokan dengan jabatan, bukan kepribadian yang sempurna.")}</section>{CATATAN_K}"""
        return {"slug": "tes-kepribadian/", "judul": "Tes Kepribadian Online Gratis: 16 Tipe, DISC, Enneagram | Psikotesku", "desk": f"{len(KEPRIBADIAN)} tes kepribadian online gratis dalam bahasa Indonesia: 16 tipe, DISC, enneagram, temperamen, Big Five, dan lainnya. Hasil langsung keluar, tanpa daftar.",
                "jenis": "artikel", "alat": H["kepala_artikel"]("Tes kepribadian online", f"{len(KEPRIBADIAN)} tes singkat untuk mengenal diri, memilih jurusan, dan berlatih sebelum seleksi kerja. Hasilnya langsung keluar dan hanya tersimpan di perangkatmu."), "isi": isi}

    def h_lembar(akar):
        alat = f"""
<section class="ruang-tes" aria-labelledby="judul">
  <div class="di-luar-tes"><h1 id="judul">Lembar tes Kraepelin untuk dicetak</h1><p class="lede">Buat lembar angka acak lengkap dengan kunci jawaban, lalu cetak di kertas A4 atau simpan sebagai PDF.</p></div>
  <div class="lembar-atur">
    {kartu("Jenis lembar", [("lembar-jenis", "kraepelin", "Kraepelin", "40 kolom, 28 angka per kolom"), ("lembar-jenis", "pauli", "Pauli", "20 kolom, 28 angka per kolom")], "kraepelin")}
    <div class="isian-kecil"><label>Jumlah halaman<input id="lembar-hal" type="number" min="1" max="5" value="1" inputmode="numeric"></label><label>Kode lembar<input id="lembar-kode" type="number" min="1" max="9999" value="1" inputmode="numeric"></label></div>
    <label class="centang"><input type="checkbox" id="lembar-kunci"> Sertakan kunci jawaban</label>
    <div class="deret"><button type="button" class="tombol tombol-utama" id="lembar-cetak">Cetak atau simpan PDF</button><button type="button" class="tombol" id="lembar-baru">Buat angka baru</button></div>
  </div>
  <div id="lembar-hasil"></div>
</section>"""
        isi = f"""<section><h2>Cara mencetak</h2><ol><li>Pilih jenis lembar dan jumlah halaman.</li><li>Tekan Cetak atau simpan PDF. Di jendela cetak, pilih kertas A4 dengan arah mendatar (landscape) dan margin tidak ada atau minimum.</li><li>Untuk menyimpan sebagai PDF, ganti tujuan pencetak menjadi Simpan sebagai PDF.</li><li>Catat kode lembarnya. Dengan kode yang sama, lembar dan kuncinya bisa dibuka lagi kapan saja.</li></ol></section>
<section><h2>Cara memakai lembarnya</h2>
{ul("Jumlahkan dua angka yang berdekatan dan tulis angka terakhir hasilnya di antara keduanya. Contoh: 7 dan 8, tulis 5.", "Kraepelin dikerjakan dari bawah ke atas. Pindah ke kolom sebelah kanan setiap 15 sampai 30 detik memakai penghitung waktu.", "Pauli dikerjakan dari atas ke bawah tanpa pindah kolom sebelum habis. Buat garis setiap 3 menit.", "Setelah selesai, hitung jumlah jawaban di setiap kolom dan gambar grafiknya.")}
<p>Ingin latihan dengan aba-aba otomatis dan grafik langsung? Pakai <a href="{akar}tes-kraepelin/">tes Kraepelin online</a> atau <a href="{akar}tes-pauli/">tes Pauli online</a>.</p></section>{CAT}{lain(akar, "lembar-kraepelin/")}"""
        return {"slug": "lembar-kraepelin/", "judul": "Soal Tes Kraepelin PDF: Lembar Siap Cetak dan Kuncinya | Psikotesku", "desk": "Buat lembar soal tes Kraepelin dan Pauli untuk dicetak atau disimpan sebagai PDF, dengan angka acak dan kunci jawaban. Gratis, ukuran A4.",
                "jenis": "alat", "alat": alat, "isi": isi, "badan": "cetak-lembar"}

    P = lambda n, m, *a: ("paket", f"{n}x{m}", f"{n} soal", f"{m} menit")
    return [
        h_pg("gambar", "tes-gambar/", "Tes Gambar Psikotes Online: Deret Gambar, Matriks, CFIT | Psikotesku", "Latihan tes gambar", "Deret gambar, gambar yang berbeda, matriks, dan letak titik seperti di tes CFIT. Gambarnya dibuat acak, jadi soalnya selalu baru.",
             "Latihan tes gambar psikotes gratis: deret gambar, matriks 3 × 3, gambar yang berbeda, dan topologi gaya CFIT, dengan waktu dan pembahasan.", CARA_PG, [P(12, 6), P(24, 12), P(6, 3)], isi_gambar,
             mode=[("campuran", "Campuran"), ("deret", "Deret gambar"), ("beda", "Gambar yang berbeda"), ("matriks", "Matriks 3 × 3"), ("topologi", "Letak titik (topologi)")]),
        h_pg("ruang", "tes-spasial/", "Tes Spasial Online: Jaring-Jaring Kubus, Putaran, Hitung Kubus | Psikotesku", "Latihan tes spasial", "Bayangkan bangun diputar, dilipat, digulingkan, dan disusun. Lengkap dengan soal kubus dan potongan bangun gaya IST.",
             "Latihan tes spasial psikotes: jaring-jaring kubus, putaran dan cermin, mencocokkan kubus, menghitung kubus, dan potongan bangun, dengan pembahasan.", CARA_PG, [P(10, 6), P(20, 12)], isi_ruang,
             mode=[("campuran", "Campuran"), ("putar", "Putaran dan cermin"), ("jaring", "Jaring-jaring kubus"), ("kubus", "Mencocokkan kubus"), ("hitung", "Menghitung kubus"), ("potongan", "Potongan bangun")]),
        h_pg("cerita", "soal-cerita/", "Soal Cerita Psikotes dan Membaca Tabel dengan Pembahasan | Psikotesku", "Latihan soal cerita", "Kecepatan, diskon, perbandingan, umur, kerja bersama, serta membaca tabel dan grafik. Kertas buram boleh dipakai.",
             "Latihan soal cerita psikotes dan tes numerik: kecepatan, diskon, perbandingan, tabel, dan grafik. Soal acak berwaktu dengan pembahasan langkah demi langkah.", CARA_PG, [P(10, 8), P(20, 16)], isi_cerita,
             mode=[("campuran", "Campuran"), ("cerita", "Soal cerita"), ("tabel", "Tabel dan grafik")]),
        hal("hafalan", "tes-hafalan/", "Tes Hafalan dan Daya Ingat Online: Kata dan Angka", "Latihan tes hafalan psikotes: hafalkan 20 kata dalam 3 menit seperti subtes ME di IST, atau uji rentang angka maju dan mundur. Gratis tanpa daftar.",
            "Tes hafalan online", "Hafalkan kata dalam kelompok seperti subtes ME, atau uji berapa angka yang bisa kamu ingat.",
            ["Pilih jenis latihannya, lalu tekan Mulai.", "Pada hafalan kata, pakai waktu menghafal sepenuhnya. Daftarnya tidak muncul lagi saat menjawab.", "Pada rentang angka, perhatikan angka yang muncul satu per satu, lalu ketik ulang."],
            kartu("Jenis latihan", [("macam", "kata-20", "20 kata", "3 menit menghafal, 6 menit menjawab"), ("macam", "kata-12", "12 kata", "1,5 menit menghafal, 3 menit menjawab"), ("macam", "angka-maju", "Rentang angka", "Ketik berurutan"), ("macam", "angka-balik", "Rentang angka terbalik", "Ketik dari belakang")], "kata-20"), isi_hafalan),
        hal("ist", "tes-ist/", "Latihan Tes IST Online: 9 Subtes SE sampai ME", "Latihan tes IST online gratis dengan sembilan subtes: SE, WA, AN, GE, RA, ZR, FA, WU, dan ME. Ada batas waktu, profil hasil, dan pembahasan.",
            "Latihan tes IST online", "Sembilan subtes berurutan dengan waktu masing-masing: kalimat, kata, hitungan, deret, bangun, kubus, dan hafalan. Hasilnya berupa profil dan pembahasan.",
            ["Kerjakan kesembilan subtes berurutan. Waktu setiap subtes berjalan sendiri.", "Di antara subtes ada jeda. Waktu baru berjalan setelah kamu menekan Mulai.", "Siapkan kertas buram untuk hitungan dan cari tempat yang tenang.", "Di akhir ada profil sembilan subtes, saran latihan, dan pembahasan."],
            kartu("Paket", [("jenis-sim", "ist-singkat", "Singkat", "5 soal per subtes, sekitar 20 menit"), ("jenis-sim", "ist-setengah", "Setengah", "10 soal per subtes, sekitar 36 menit"), ("jenis-sim", "ist-penuh", "Penuh", "176 soal, sekitar 72 menit")], "ist-singkat"), isi_ist),
        hal("iq", "tes-iq/", "Tes IQ Online Gratis: Latihan 40 Soal dengan Pembahasan", "Latihan tes IQ online gratis: 40 soal gambar, angka, kata, logika, dan ruang dengan waktu dan pembahasan. Penjelasan jujur tentang arti skor IQ.",
            "Latihan tes IQ online", "Empat puluh soal penalaran gambar, angka, kata, logika, dan ruang. Hasilnya kekuatan di lima bagian, bukan angka IQ tebakan.",
            ["Kerjakan lima bagian berurutan dengan waktu masing-masing.", "Bila ragu, singkirkan pilihan yang pasti salah lalu tebak. Jawaban salah tidak mengurangi nilai.", "Setelah selesai, lihat nilai tiap bagian dan pembahasannya."],
            kartu("Paket", [("jenis-sim", "iq-lengkap", "Lengkap", "40 soal, sekitar 22 menit"), ("jenis-sim", "iq-singkat", "Singkat", "20 soal, sekitar 11 menit")], "iq-lengkap"), isi_iq),
        hal("konsentrasi", "tes-konsentrasi/", "Tes Konsentrasi Online: Tabel Schulte, Stroop, Titik Empat", "Tes konsentrasi online gratis: tabel Schulte 3 × 3 sampai 7 × 7, tes warna kata Stroop, dan tes titik empat Bourdon. Lihat waktu dan ketepatanmu.",
            "Tes konsentrasi online", "Tabel Schulte, warna kata, dan titik empat. Pilih satu, kerjakan satu sampai lima menit, lalu bandingkan hasilmu setiap hari.",
            ["Tabel Schulte: ketuk angka 1, 2, 3, dan seterusnya sampai habis.", "Warna kata: pilih warna hurufnya, bukan arti katanya.", "Titik empat: tandai semua kelompok yang berisi tepat empat titik, lalu lanjut ke baris berikutnya."],
            kartu("Pilih latihan", [("macam", "schulte-5", "Schulte 5 × 5", "25 angka, ukuran standar"), ("macam", "schulte-3", "Schulte 3 × 3", "9 angka, pemanasan"), ("macam", "schulte-4", "Schulte 4 × 4", "16 angka"), ("macam", "schulte-7", "Schulte 7 × 7", "49 angka, sulit"), ("macam", "stroop-40", "Warna kata", "40 kata"), ("macam", "titik-2", "Titik empat", "2 menit"), ("macam", "titik-5", "Titik empat panjang", "5 menit")], "schulte-5"), isi_kons),
        hal("reaksi", "tes-reaksi/", "Tes Kecepatan Reaksi Online dalam Milidetik", "Ukur kecepatan reaksimu dalam milidetik terhadap warna atau bunyi. Lima atau sepuluh percobaan, lengkap dengan rata-rata, tercepat, dan terlambat.",
            "Tes kecepatan reaksi", "Ketuk secepatnya saat warna berubah atau bunyi terdengar. Hasilnya rata-rata dalam milidetik.",
            ["Ketuk bidang untuk memulai, lalu tunggu.", "Begitu warnanya menjadi hijau atau bunyi terdengar, ketuk secepatnya.", "Ketukan yang terlalu cepat tidak dihitung dan percobaannya diulang."],
            kartu("Tanda", [("rangsang", "cahaya", "Warna", "Bidang berubah menjadi hijau"), ("rangsang", "bunyi", "Bunyi", "Nada pendek, nyalakan suara")], "cahaya") + kartu("Percobaan", [("kali", "5", "5 kali", "Cepat"), ("kali", "10", "10 kali", "Lebih akurat")], "5"), isi_reaksi),
        hal("butawarna", "tes-buta-warna/", "Tes Buta Warna Online: 12 Pelat Titik Acak", "Tes buta warna online gratis dengan 12 pelat titik warna yang dibuat acak untuk merah-hijau dan biru-kuning. Penyaringan awal, bukan pengganti tes Ishihara di dokter.",
            "Tes buta warna online", "Dua belas pelat titik warna untuk melihat apakah kamu sulit membedakan merah-hijau atau biru-kuning. Ini penyaringan awal, bukan diagnosis.",
            ["Lihat pelat, lalu ketik angka yang kamu lihat.", "Bila tidak ada angka yang terlihat, tekan Tidak terlihat angka. Memang ada pelat yang kosong.", "Jawab dalam beberapa detik saja, jangan ditebak."], "", isi_warna, catatan=""),
        hal("menggambar", "tes-gambar-orang-pohon/", "Tes Menggambar Orang dan Pohon (DAP, BAUM, HTP) Online", "Latihan tes menggambar psikotes di HP: gambar orang, pohon, atau rumah-pohon-orang. Ada pengingat waktu, daftar periksa, dan tips, lalu unduh gambarnya.",
            "Tes menggambar orang, pohon, dan rumah", "Latihan DAP, BAUM, dan HTP langsung di layar. Setelah selesai, periksa kelengkapannya dan unduh gambarmu.",
            ["Pilih jenis gambar dan waktunya, lalu baca perintahnya sampai selesai.", "Gambar dengan jari, pena, atau tetikus. Ada pilihan ketebalan dan penghapus.", "Setelah selesai, cocokkan gambarmu dengan daftar periksa."],
            kartu("Jenis gambar", [("gambar", "orang", "Orang (DAP)", "Satu orang lengkap"), ("gambar", "pohon", "Pohon (BAUM)", "Satu pohon berkayu"), ("gambar", "htp", "Rumah, pohon, orang (HTP)", "Dalam satu kertas mendatar")], "orang") + kartu("Waktu", [("waktu", "0", "Bebas", "Tanpa batas waktu"), ("waktu", "10", "10 menit", "Mendekati suasana tes"), ("waktu", "15", "15 menit", "Untuk HTP")], "0"), isi_menggambar),
        h_kepribadian,
        hal("tipe16", "tes-16-kepribadian/", "Tes 16 Tipe Kepribadian Gratis Bahasa Indonesia (Mirip MBTI)", "Tes 16 tipe kepribadian gratis dalam bahasa Indonesia. 40 pilihan singkat, hasil kode seperti INFJ atau ESTP dengan persentase, kekuatan, dan pekerjaan yang cocok.",
            "Tes 16 tipe kepribadian", "Empat puluh pilihan singkat untuk melihat kecenderunganmu, dari introver atau ekstrover sampai terencana atau luwes.", CARA_K, "", isi_16, catatan=CATATAN_K),
        hal("disc", "tes-disc/", "Tes DISC Online Gratis Bahasa Indonesia dan Artinya", "Tes DISC online gratis: 24 kelompok pernyataan dengan pilihan paling dan kurang. Lihat pola D, I, S, C, kekuatan, dan cara kerja yang cocok untukmu.",
            "Tes DISC online", "Dua puluh empat kelompok pernyataan. Pilih satu yang paling dan satu yang kurang menggambarkan dirimu.", ["Di setiap kelompok ada empat pernyataan.", "Tekan P untuk yang paling menggambarkan dirimu dan K untuk yang kurang.", "Kelompok berikutnya muncul setelah keduanya dipilih."], "", isi_disc, catatan=CATATAN_K),
        hal("temperamen", "tes-temperamen/", "Tes 4 Temperamen: Sanguinis, Koleris, Melankolis, Plegmatis", "Tes kepribadian sanguinis, koleris, melankolis, dan plegmatis. 20 pertanyaan sehari-hari, hasil persentase keempatnya, kekuatan, dan hal yang perlu dijaga.",
            "Tes 4 temperamen", "Dua puluh pertanyaan sehari-hari untuk melihat apakah kamu lebih sanguinis, koleris, melankolis, atau plegmatis.", CARA_K, "", isi_temp, catatan=CATATAN_K),
        hal("gayakerja", "tes-gaya-kerja/", "Latihan Tes Kepribadian Kerja Mirip PAPI Kostick dan EPPS", "Latihan tes kepribadian kerja dengan 50 pasangan pernyataan seperti PAPI Kostick dan EPPS. Hasil sepuluh aspek gaya kerja dan cek konsistensi jawaban.",
            "Tes gaya kerja", "Lima puluh pasangan pernyataan seperti di seleksi kerja. Hasilnya sepuluh aspek gaya kerja dan konsistensi jawabanmu.", ["Setiap nomor berisi dua pernyataan. Pilih satu yang lebih menggambarkan dirimu.", "Bila keduanya cocok atau keduanya tidak cocok, tetap pilih satu yang lebih dekat.", "Beberapa pasangan muncul lagi untuk melihat konsistensi."], "", isi_gk, catatan=CATATAN_K),
        hal("bigfive", "tes-big-five/", "Tes Big Five Bahasa Indonesia (OCEAN) Gratis 50 Soal", "Tes kepribadian Big Five atau OCEAN dalam bahasa Indonesia. 50 pernyataan, hasil lima faktor: keterbukaan, kesungguhan, ekstraversi, keramahan, dan ketenangan emosi.",
            "Tes Big Five", "Lima puluh pernyataan tentang kebiasaanmu. Hasilnya lima angka yang dipakai peneliti untuk menggambarkan kepribadian.", ["Baca pernyataannya, lalu pilih seberapa sesuai dengan dirimu.", "Gambarkan dirimu yang sekarang, bukan yang kamu inginkan.", "Tidak ada batas waktu dan tidak ada jawaban yang salah."], "", isi_b5, catatan=CATATAN_K),
        hal("minat", "tes-minat-karier/", "Tes Minat Bakat Online: Cari Jurusan dan Karier (RIASEC)", "Tes minat karier gratis untuk memilih jurusan kuliah, SMK, dan pekerjaan. 48 kegiatan, hasil kode RIASEC lengkap dengan saran jurusan dan contoh pekerjaan.",
            "Tes minat karier dan jurusan", "Pilih suka atau tidak suka untuk 48 kegiatan. Hasilnya kode minat, saran jurusan, dan contoh pekerjaan.", ["Bayangkan dirimu mengerjakan kegiatan itu, lalu pilih suka, biasa saja, atau tidak suka.", "Jangan pikirkan gaji atau gengsinya dulu, dan jangan khawatir bila belum bisa.", "Setelah selesai, lihat tiga minat teratasmu beserta jurusannya."], "", isi_minat, catatan=CATATAN_K),
        hal("gayabelajar", "tes-gaya-belajar/", "Tes Gaya Belajar Siswa: Visual, Auditori, Kinestetik", "Tes gaya belajar gratis untuk siswa dan guru: visual, auditori, atau kinestetik. 16 pertanyaan, hasil persentase, tips belajar, dan cocok untuk asesmen awal kelas.",
            "Tes gaya belajar", "Enam belas pertanyaan singkat untuk mengenali kebiasaan belajarmu, lengkap dengan tips yang bisa langsung dicoba.", CARA_K, "", isi_gb, catatan=""),
        h_lembar,
    ]
