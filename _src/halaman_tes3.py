"""Halaman gelombang ketiga Psikotesku (31 Desember 2026): program latihan harian, simulasi per tujuan, dan latihan keterampilan kerja.

Dipanggil dari build.py lewat buat3(H); H berisi pembantu dari build.py.
"""
import os
import re

JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "js")
BUKAN_BOCORAN = '<p class="catatan">Semua soal di sini ditulis atau dibuat acak oleh Psikotesku untuk latihan. Ini bukan bocoran dan bukan soal resmi dari perusahaan mana pun. Susunan tes setiap perusahaan bisa berbeda.</p>'


def daftar_jenis(nama):
    """Membaca daftar jenis soal dari kerja.js supaya pilihan di halaman selalu sama dengan pembuat soalnya."""
    s = open(os.path.join(JS, "kerja.js"), encoding="utf-8").read()
    isi = re.search(r"export const " + nama + r" = \{(.*?)\};", s, re.S).group(1)
    return [("campuran", "Campuran")] + re.findall(r"(\w+): '([^']+)'", isi)


def buat3(H):
    ruang, kartu, faq, riwayat, CAT, daftar_tes, h_pg, CARA_PG = (H[k] for k in ("ruang", "kartu", "faq", "riwayat_html", "CATATAN", "daftar_tes", "h_pg", "CARA_PG"))
    lain = lambda akar, s: f'<section><h2>Latihan lain</h2>{daftar_tes(akar, s)}</section>'
    ul = lambda *x: "<ul>" + "".join(f"<li>{i}</li>" for i in x) + "</ul>"
    tabel = lambda kepala, baris: '<div class="tabel-wadah"><table class="riwayat"><thead><tr>' + "".join(f"<th>{k}</th>" for k in kepala) + "</tr></thead><tbody>" + "".join("<tr>" + "".join(f"<td>{c}</td>" for c in b) + "</tr>" for b in baris) + "</tbody></table></div>"
    bag = lambda j, *x: f"<section><h2>{j}</h2>{''.join(x)}</section>"
    tanya = lambda *d: bag("Pertanyaan umum", faq(d))
    ajak = lambda akar, kunci, nama: f'<section class="berikut"><div><h3>Punya tanggal tes?</h3><p>Buat program latihan harian untuk {nama}. Isinya naik bertahap sampai hari tes.</p></div><a class="tombol tombol-utama" href="{akar}program-latihan/#u={kunci}">Buat program</a></section>'
    P = lambda n, m: ("paket", f"{n}x{m}", f"{n} soal", f"{m} menit")

    def tujuan(tes, slug, judul, desk, h1, lede, paket, isi, kunci, nama):
        def fn(akar):
            peng = kartu("Paket", [("jenis-sim", *p) for p in paket], paket[0][0])
            alat = ruang(tes, h1, lede, ["Kerjakan bagiannya berurutan. Setiap bagian punya waktu sendiri.", "Di antara bagian ada jeda. Waktu baru berjalan setelah kamu menekan Mulai.", "Siapkan kertas buram. Kalkulator tidak dipakai.", "Di akhir ada nilai tiap bagian, saran latihan, dan pembahasan semua soal."], peng, suara=True)
            return {"slug": slug, "judul": judul + " | Psikotesku", "desk": desk, "jenis": "alat", "alat": alat, "isi": riwayat() + ajak(akar, kunci, nama) + isi(akar) + BUKAN_BOCORAN + lain(akar, slug)}
        fn.__name__ = "h_" + tes
        return fn

    t = lambda akar, s, n: f'<a href="{akar}{s}">{n}</a>'

    # ------------------------------------------------------------ operator pabrik
    def isi_pabrik(a):
        return bag("Isi simulasi operator pabrik", tabel(["Bagian", "Lengkap", "Singkat"], [
            [t(a, "hitungan-cepat/", "Hitungan cepat"), "10 soal, 5 menit", "5 soal, 2,5 menit"], [t(a, "deret-angka/", "Deret angka"), "10 soal, 5 menit", "-"], [t(a, "tes-ketelitian/", "Ketelitian"), "3 menit", "1 menit"],
            [t(a, "tes-gambar/", "Gambar"), "8 soal, 4 menit", "-"], [t(a, "tes-mekanik/", "Mekanik"), "10 soal, 6 menit", "5 soal, 3 menit"], ["Situasi di pabrik", "8 soal, 5 menit", "4 soal, 2,5 menit"],
            [t(a, "tes-kraepelin/", "Kraepelin"), "40 lajur, 20 detik", "15 lajur, 20 detik"]])) + \
            bag("Yang dinilai dari calon operator", '<p>Pekerjaan operator berulang, berjalan mengikuti mesin, dan punya risiko. Karena itu tesnya biasanya lebih banyak mengukur ketelitian dan ketahanan daripada pengetahuan.</p>', ul(
                "<b>Tahan mengerjakan hal yang sama.</b> Dilihat dari tes koran: apakah jumlah jawabanmu tetap sampai lajur terakhir.", "<b>Teliti.</b> Membandingkan kode, angka, atau gambar yang hampir sama.", "<b>Paham kerja alat.</b> Arah putar gir, tuas, dan katrol sering muncul untuk bagian produksi dan perawatan.",
                "<b>Taat keselamatan.</b> Soal situasi menanyakan apa yang kamu lakukan saat ada bahaya atau target yang mepet.")) + \
            bag("Tips menjelang tes di pabrik", ul("Latih Kraepelin setiap hari, walaupun hanya lima menit. Ketahanan tidak bisa dikejar dalam semalam.", "Pada soal situasi, dahulukan keselamatan, lalu mutu, baru target. Melapor hampir selalu lebih tepat daripada menyelesaikan diam-diam.", "Ada pabrik yang menambahkan tes fisik, buta warna, atau kesehatan. " + f'Kamu bisa memeriksa penglihatan warnamu lewat {t(a, "tes-buta-warna/", "tes buta warna")}.', "Tanyakan sif dan lokasi kerja saat interview supaya kamu siap dengan jadwalnya.")) + \
            tanya(("Apakah lulusan SMA atau SMK soalnya sama?", "Umumnya sama. Lulusan SMK teknik kadang mendapat tambahan soal mekanik atau soal sesuai jurusan."), ("Berapa lajur Kraepelin di pabrik?", "Berbeda-beda. Yang banyak dipakai 40 sampai 50 lajur dengan 15 sampai 30 detik per lajur, jadi total sekitar 12 sampai 20 menit."), ("Bolehkah memakai kalkulator?", "Tidak. Latih hitungan dasar di kepala atau di kertas buram."))

    # ------------------------------------------------------------ bank
    def isi_bank(a):
        return bag("Isi simulasi bank", tabel(["Bagian", "Lengkap", "Singkat"], [
            [t(a, "tes-verbal/", "Verbal"), "12 soal, 5 menit", "6 soal, 2,5 menit"], [t(a, "soal-hitungan-bank/", "Hitungan bank"), "10 soal, 7 menit", "5 soal, 3,5 menit"], [t(a, "deret-angka/", "Deret angka"), "10 soal, 5 menit", "-"], [t(a, "tes-logika/", "Logika"), "10 soal, 6 menit", "5 soal, 3 menit"],
            [t(a, "tes-gambar/", "Gambar"), "6 soal, 3 menit", "-"], [t(a, "tes-ketelitian/", "Ketelitian"), "2 menit", "-"], ["Situasi di bank", "10 soal, 6 menit", "5 soal, 3 menit"], [t(a, "tes-kraepelin/", "Kraepelin"), "50 lajur, 15 detik", "20 lajur, 15 detik"]])) + \
            bag("Tahapan yang lazim di seleksi bank", "<p>Urutannya berbeda di tiap bank, tetapi pelamar teller, layanan nasabah, dan program pengembangan staf biasanya bertemu tahapan ini:</p>", "<ol><li>Seleksi berkas dan wawancara awal.</li><li>Tes kemampuan: verbal, kuantitatif, dan logika.</li><li>Tes koran dan tes kepribadian.</li><li>Diskusi kelompok atau simulasi melayani nasabah.</li><li>Wawancara akhir dan pemeriksaan kesehatan.</li></ol>") + \
            bag("Hitungan yang perlu dikuasai", ul("<b>Bunga deposito</b> = pokok × bunga setahun × lama hari ÷ 365. Di latihan ini lamanya dihitung per bulan.", "<b>Bunga setelah pajak</b> = bunga dikurangi pajak atas bunga itu, bukan atas pokoknya.", "<b>Kurs jual dan beli</b> dilihat dari sisi bank. Kamu membeli dolar memakai kurs jual.", "<b>Bunga tetap (flat)</b> dihitung dari pinjaman awal, jadi angsurannya sama setiap bulan.")) + \
            bag("Tips soal situasi di bank", ul("Kerahasiaan data nasabah tidak punya pengecualian, termasuk untuk keluarga dan rekan sendiri.", "Dahulukan prosedur ketika ada keraguan, tetapi sampaikan dengan sopan.", "Nasabah yang marah biasanya butuh didengar dan kepastian langkah, bukan janji.")) + \
            tanya(("Apakah harus lulusan ekonomi?", "Tidak selalu. Banyak bank menerima semua jurusan untuk teller dan layanan nasabah. Syaratnya selalu ada di lowongan resminya."), ("Apakah ada tes Kraepelin di bank?", "Sering ada, karena pekerjaan bank menuntut ketelitian angka. Latih sampai 50 lajur supaya tidak kaget."), ("Bagaimana menghindari lowongan bank palsu?", 'Seleksi bank tidak memungut biaya apa pun. Periksa pesan lowongannya lewat <a href="https://urusanku.id/loker/cek-loker-palsu/" target="_blank" rel="noopener">cek loker palsu</a>.'))

    # ------------------------------------------------------------ kasir dan pramuniaga
    def isi_ritel(a):
        return bag("Isi simulasi kasir dan pramuniaga", tabel(["Bagian", "Lengkap", "Singkat"], [
            [t(a, "soal-hitungan-kasir/", "Hitungan kasir"), "12 soal, 7 menit", "5 soal, 3 menit"], [t(a, "tes-logika/", "Logika"), "10 soal, 6 menit", "5 soal, 3 menit"], [t(a, "deret-angka/", "Deret angka"), "8 soal, 4 menit", "-"], [t(a, "tes-ketelitian/", "Ketelitian"), "2 menit", "1 menit"],
            ["Situasi di toko", "10 soal, 6 menit", "5 soal, 3 menit"], [t(a, "tes-pauli/", "Pauli"), "10 menit", "3 menit"]])) + \
            bag("Tes yang sering diceritakan pelamar minimarket", "<p>Pelamar jaringan minimarket dan toko swalayan sering bercerita bertemu soal logika, tes koran atau Pauli, serta menggambar pohon dan orang. Setelah itu ada wawancara singkat tentang sif, penempatan, dan kesiapan bekerja berdiri lama.</p>", f'<p>Bagian menggambar bisa dilatih di halaman {t(a, "tes-gambar-orang-pohon/", "menggambar orang dan pohon")} dan {t(a, "tes-wartegg/", "tes Wartegg")}.</p>') + \
            bag("Berhitung kembalian tanpa kalkulator", ul("Hitung maju dari harga ke uang yang diterima. Belanja 37.500 dibayar 50.000: 500 menjadi 38.000, 2.000 menjadi 40.000, 10.000 menjadi 50.000. Kembaliannya 12.500.", "Diskon 20% sama dengan membayar 80%. Untuk 45.000: 45.000 × 0,8 = 36.000.", "Diskon 20% + 10% bukan 30%. Yang kedua dihitung dari harga setelah diskon pertama, jadi totalnya 28%.", "Selisih kas = uang di laci dikurangi modal awal dan penjualan tunai.")) + \
            bag("Tips soal situasi di toko", ul("Pembeli yang sedang menunggu didahulukan daripada pekerjaan yang bisa ditunda.", "Selisih kas ditulis apa adanya. Menambal dengan uang sendiri menyembunyikan masalahnya.", "Hadapi orang yang mencurigakan dengan menyapa dan memberi tahu rekan, bukan dengan menuduh.")) + \
            tanya(("Apakah harus berpengalaman?", "Biasanya tidak untuk pramuniaga dan kasir pemula. Yang dicari ketelitian, kejujuran, dan kesiapan bekerja sif."), ("Apakah tes Pauli sama dengan Kraepelin?", f'Cara menghitungnya sama. Pauli dikerjakan dari atas ke bawah dalam satu deret panjang dengan aba-aba garis. Bandingkan di {t(a, "tes-pauli/", "halaman tes Pauli")}.'), ("Apakah ada biaya melamar?", "Tidak ada. Bila diminta membayar seragam, pelatihan, atau tiket lebih dulu, kemungkinan besar itu penipuan."))

    # ------------------------------------------------------------ staf admin
    def isi_admin(a):
        return bag("Isi simulasi staf admin", tabel(["Bagian", "Lengkap", "Singkat"], [
            [t(a, "tes-mengarsip/", "Mengarsip"), "10 soal, 6 menit", "5 soal, 3 menit"], [t(a, "soal-excel/", "Excel"), "10 soal, 6 menit", "5 soal, 3 menit"], [t(a, "tes-ketelitian/", "Ketelitian"), "3 menit", "1 menit"], [t(a, "tes-input-data/", "Input data"), "3 menit", "-"],
            [t(a, "hitungan-cepat/", "Hitungan cepat"), "10 soal, 5 menit", "-"], [t(a, "tes-verbal/", "Verbal"), "10 soal, 4 menit", "-"], ["Situasi di kantor", "10 soal, 6 menit", "5 soal, 3 menit"], [t(a, "tes-kraepelin/", "Kraepelin"), "30 lajur, 15 detik", "20 lajur, 15 detik"]])) + \
            bag("Yang diuji dari calon staf admin", ul("<b>Ketelitian.</b> Menemukan satu angka yang berbeda di antara dua kode panjang.", "<b>Mengarsip.</b> Mengurutkan nama, tanggal, dan nomor surat dengan aturan yang sama setiap kali.", "<b>Excel dasar.</b> SUM, AVERAGE, IF, COUNTIF, dan VLOOKUP paling sering ditanyakan.", "<b>Mengetik data.</b> Cepat boleh, tetapi salah ketik nomor rekening jauh lebih mahal daripada terlambat semenit.", "<b>Menjaga rahasia dan mengatur prioritas.</b> Biasanya muncul sebagai soal situasi.")) + \
            bag("Tips tes praktik di komputer", ul("Simpan berkas segera setelah dibuka, lalu simpan lagi setiap beberapa menit.", "Baca seluruh perintah sebelum mengetik. Nama berkas dan format tanggal sering ikut dinilai.", "Periksa ulang jumlah total dengan cara kedua, misalnya memblok angka dan melihat Sum di bawah layar.", f'Belum hafal rumusnya? Latih di halaman {t(a, "soal-excel/", "soal Excel")}, pembahasannya menjelaskan setiap rumus.')) + \
            tanya(("Apakah soal Excelnya memakai komputer?", "Di latihan ini soalnya pilihan ganda. Di tes sungguhan bisa pilihan ganda, bisa juga praktik langsung."), ("Tanda pemisah rumusnya titik koma atau koma?", "Excel dengan pengaturan Indonesia memakai titik koma, misalnya =SUM(B2;B5). Pengaturan Inggris memakai koma. Artinya sama."), ("Berapa kecepatan mengetik yang dianggap cukup?", "Tidak ada patokan yang sama. Kejar ketelitian di atas 98% dulu, baru naikkan kecepatan."))

    # ------------------------------------------------------------ latihan keterampilan
    def isi_kasir(a):
        return ajak(a, "ritel", "kasir dan pramuniaga") + bag("Jenis soalnya", ul("<b>Uang kembalian</b> dan <b>pecahan uang</b> yang harus diberikan.", "<b>Total belanja</b> dari struk dengan beberapa barang.", "<b>Diskon</b>, potongan bertingkat, serta promo beli dan gratis.", "<b>Selisih kas</b> saat menutup laci.", "<b>Stok barang</b> setelah barang masuk, terjual, dan rusak.")) + \
            bag("Cara cepat menghitung", ul("Bulatkan dulu, lalu perbaiki. 3 × 8.900 = 3 × 9.000 dikurangi 300 = 26.700.", "Untuk kembalian, hitung maju dari harga ke uang yang diterima.", "10% cukup menggeser koma. 5% adalah setengahnya, 20% dua kalinya.", "Beli 2 gratis 1 berarti membayar dua dari setiap tiga barang."))

    def isi_arsip(a):
        return ajak(a, "admin", "staf admin") + bag("Aturan yang dipakai di latihan ini", ul("Nama orang diurutkan menurut huruf pertama, lalu huruf kedua, dan seterusnya. Nama yang lebih pendek didahulukan bila awalannya sama: Sari sebelum Sarita.", "Gelar tidak ikut diurutkan.", "Tanggal diurutkan menurut tahun, bulan, lalu hari, bukan menurut angka pertamanya.", "Nomor surat dibaca per bagian. 009 lebih dulu daripada 010 walaupun terlihat mirip.")) + \
            bag("Tips", ul("Cari dulu huruf yang berbeda. Abaikan bagian yang sama.", "Pada jadwal rapat, tulis jam mulai dan selesai di kertas buram, lalu cari celahnya.", "Baca pertanyaannya sampai selesai: ada yang meminta urutan pertama, ada yang meminta berkas yang salah letak."))

    def isi_excel(a):
        return ajak(a, "admin", "staf admin") + bag("Rumus yang paling sering ditanyakan", tabel(["Rumus", "Gunanya", "Contoh"], [
            ["SUM", "Menjumlahkan", "=SUM(B2:B9)"], ["AVERAGE", "Rata-rata", "=AVERAGE(B2:B9)"], ["MAX dan MIN", "Nilai terbesar dan terkecil", "=MAX(B2:B9)"], ["COUNTIF", "Menghitung sel yang memenuhi syarat", '=COUNTIF(C2:C9;"Lunas")'], ["SUMIF", "Menjumlahkan yang memenuhi syarat", '=SUMIF(C2:C9;"Lunas";B2:B9)'],
            ["IF", "Memilih hasil menurut syarat", '=IF(B2>=75;"Lulus";"Ulang")'], ["VLOOKUP", "Mengambil data dari tabel", "=VLOOKUP(A2;E2:G9;2;FALSE)"]])) + \
            bag("Tanda dolar saat menyalin rumus", "<p>Saat rumus disalin ke bawah, nomor barisnya ikut berubah: =C2*D2 menjadi =C3*D3. Tanda dolar menguncinya. $E$1 tetap E1 di mana pun rumusnya disalin. Pakai ini untuk angka yang dipakai bersama, misalnya kurs atau persen diskon.</p>") + \
            tanya(("Mengapa rumusnya memakai titik koma?", "Karena Excel dengan pengaturan Indonesia memakai koma untuk angka desimal, pemisah bagiannya titik koma. Di pengaturan Inggris, tulis koma."), ("Apakah berlaku juga di Google Sheets?", "Ya. Semua rumus di latihan ini ada dan hasilnya sama di Google Sheets dan LibreOffice."))

    def isi_hbank(a):
        return ajak(a, "bank", "bank") + bag("Rumus yang dipakai", tabel(["Yang dicari", "Cara menghitung"], [
            ["Bunga deposito", "Pokok × bunga setahun ÷ 12 × jumlah bulan"], ["Bunga setelah pajak", "Bunga × (100% dikurangi persen pajaknya)"], ["Saldo akhir", "Saldo awal + semua uang masuk dikurangi semua uang keluar"], ["Membeli valas", "Jumlah valas × kurs jual bank"], ["Menjual valas", "Jumlah valas × kurs beli bank"], ["Angsuran bunga tetap", "(Pinjaman ÷ lama) + (pinjaman × bunga setahun ÷ 12)"], ["Persentase perubahan", "Selisih ÷ nilai awal × 100%"]])) + \
            bag("Tips", ul("Coret tiga nol di belakang bila semua angkanya ribuan, lalu kembalikan di akhir.", "Persentase perubahan selalu dibagi nilai awal, bukan nilai akhir.", "Pajak bunga dihitung dari bunganya saja.")) + \
            '<p class="catatan">Angka bunga, kurs, dan pajak di soal dibuat untuk latihan, bukan suku bunga atau kurs hari ini.</p>'

    # ------------------------------------------------------------ program latihan
    def h_program(akar):
        alat = """
<section id="program" class="program"><div class="pr-aktif"><div class="pr-kepala"><h1 id="judul">Program latihan sampai hari tes</h1><p class="lede">Isi tanggal tesmu. Setiap hari kamu mendapat latihan yang sudah dipilihkan, makin lama makin mirip tes sungguhan.</p><noscript><p>Aktifkan JavaScript untuk membuat program.</p></noscript></div></div></section>"""
        isi = bag("Cara program ini disusun", "<p>Program dibagi empat tahap mengikuti sisa harimu: pemanasan, membangun, mirip tes, lalu menjaga. Tes koran naik bertahap, misalnya dari 10 lajur menjadi 15, 20, 25, sampai 40 lajur. Sisanya diisi soal yang paling sering keluar untuk pekerjaan yang kamu lamar.</p>", ul(
            "<b>Menyesuaikan hasilmu.</b> Lajur baru ditambah setelah ketelitianmu di atas 92% dan kecepatanmu tidak anjlok di akhir. Jenis soal yang nilainya paling rendah didahulukan.", "<b>Ada hari ringan.</b> Setiap beberapa hari latihannya dipangkas supaya kamu tidak bosan.", "<b>Ada simulasi.</b> Dua sampai tiga kali kamu mengerjakan semua bagian berurutan. Yang terakhir beberapa hari sebelum tes.", "<b>Hari terlewat tidak ditumpuk.</b> Lanjutkan saja dari latihan hari ini.")) + \
            bag("Apakah latihan memang menaikkan nilai?", '<p>Ya, tetapi tidak ajaib. Rangkuman 50 penelitian dengan 134.436 peserta menemukan nilai tes kemampuan naik saat tes diulang, rata-rata seperempat simpangan baku, dan naik lebih banyak bila disertai latihan (<a href="https://doi.org/10.1037/0021-9010.92.2.373" target="_blank" rel="noopener">Hausknecht dan rekan, 2007</a>). Yang paling terbantu biasanya kecepatan, karena kamu tidak lagi menghabiskan waktu untuk memahami cara mengerjakan.</p>') + \
            tanya(("Berapa lama sebaiknya latihan?", "Dua sampai tiga minggu sudah cukup untuk terbiasa dengan bentuk soal dan ritme tes koran. Kalau waktumu hanya beberapa hari, programnya otomatis langsung ke latihan yang mirip tes."), ("Apakah harus memasang aplikasi?", "Tidak. Buka halaman ini setiap hari. Kamu juga bisa memasang Psikotesku ke layar utama HP dan memakai pengingat kalender."), ("Bisakah programnya dibuka di HP lain?", "Belum. Program dan hasil latihan disimpan di perangkat yang kamu pakai. Yang bisa dibagikan ke teman adalah susunannya, bukan hasilmu."), ("Apa yang terjadi setelah hari tes?", "Halaman ini menawarkan langkah berikutnya: menyiapkan interview bila lolos, atau program baru yang mulai dari kemampuanmu terakhir."))
        return {"slug": "program-latihan/", "judul": "Program Latihan Psikotes Harian sampai Hari Tes, Gratis | Psikotesku", "desk": "Isi tanggal psikotesmu, dapatkan jadwal latihan harian yang naik bertahap: Kraepelin 10 sampai 40 lajur, soal sesuai lamaran, simulasi, dan pengingat. Gratis.",
                "jenis": "alat", "alat": alat, "isi": isi + CAT + lain(akar, "program-latihan/"), "nav": "program-latihan/"}

    return [h_program,
        tujuan("pabrik", "psikotes-operator-pabrik/", "Psikotes Operator Pabrik: Simulasi Online dan Pembahasan", "Latihan psikotes operator pabrik gratis: Kraepelin, hitungan, ketelitian, mekanik, dan soal situasi keselamatan kerja. Ada nilai tiap bagian dan pembahasan.",
               "Psikotes operator pabrik", "Hitungan, ketelitian, mekanik, situasi kerja, dan Kraepelin dalam satu simulasi untuk calon operator produksi.", [("pabrik-singkat", "Singkat", "5 bagian, 14 menit"), ("pabrik-lengkap", "Lengkap", "7 bagian, 41 menit"), ("pabrik-situasi", "Soal situasi", "8 soal, 5 menit")], isi_pabrik, "pabrik", "operator pabrik"),
        tujuan("bank", "psikotes-bank/", "Psikotes Bank: Latihan Tes Masuk Bank Online Gratis", "Latihan psikotes bank gratis: verbal, hitungan bunga dan kurs, logika, ketelitian, situasi melayani nasabah, dan Kraepelin 50 lajur, dengan pembahasan.",
               "Psikotes bank", "Verbal, hitungan bank, logika, situasi melayani nasabah, dan Kraepelin untuk calon teller, layanan nasabah, dan staf.", [("bank-singkat", "Singkat", "5 bagian, 17 menit"), ("bank-lengkap", "Lengkap", "8 bagian, 47 menit"), ("bank-situasi", "Soal situasi", "8 soal, 5 menit")], isi_bank, "bank", "bank"),
        tujuan("ritel", "psikotes-kasir-pramuniaga/", "Psikotes Kasir dan Pramuniaga Minimarket: Latihan Online", "Latihan psikotes kasir dan pramuniaga minimarket gratis: hitungan kembalian dan diskon, logika, ketelitian, situasi di toko, dan tes Pauli, dengan pembahasan.",
               "Psikotes kasir dan pramuniaga", "Hitungan kasir, logika, ketelitian, situasi di toko, dan Pauli untuk pelamar minimarket, swalayan, dan toko.", [("ritel-singkat", "Singkat", "5 bagian, 13 menit"), ("ritel-lengkap", "Lengkap", "6 bagian, 35 menit"), ("ritel-situasi", "Soal situasi", "8 soal, 5 menit")], isi_ritel, "ritel", "kasir dan pramuniaga"),
        tujuan("admin", "psikotes-admin/", "Psikotes Admin: Latihan Tes Staf Administrasi Online", "Latihan psikotes admin gratis: mengarsip, soal Excel, ketelitian, input data, prioritas kerja, dan Kraepelin. Cocok untuk pelamar staf administrasi.",
               "Psikotes staf admin", "Mengarsip, Excel, ketelitian, input data, situasi kantor, dan Kraepelin untuk pelamar staf administrasi.", [("admin-singkat", "Singkat", "5 bagian, 15 menit"), ("admin-lengkap", "Lengkap", "8 bagian, 41 menit"), ("admin-situasi", "Soal situasi", "8 soal, 5 menit")], isi_admin, "admin", "staf admin"),
        h_pg("kasir", "soal-hitungan-kasir/", "Soal Hitungan Kasir: Kembalian, Diskon, dan Selisih Kas | Psikotesku", "Latihan hitungan kasir", "Uang kembalian, diskon bertingkat, promo, pecahan uang, selisih kas, dan stok. Kerjakan tanpa kalkulator.",
             "Latihan soal hitungan kasir gratis: uang kembalian, total belanja, diskon bertingkat, promo beli gratis, dan selisih kas, berwaktu dengan pembahasan.", CARA_PG, [P(10, 6), P(20, 12)], isi_kasir, mode=daftar_jenis("JENIS_KASIR")),
        h_pg("arsip", "tes-mengarsip/", "Tes Mengarsip: Urutan Abjad, Tanggal, dan Nomor Surat | Psikotesku", "Latihan tes mengarsip", "Mengurutkan nama, menyisipkan berkas, mencari yang salah letak, dan membaca jadwal, seperti tes staf administrasi.",
             "Latihan tes mengarsip untuk pelamar admin: urutan abjad, tanggal, nomor surat, berkas salah letak, dan jadwal rapat, berwaktu dengan pembahasan. Gratis.", CARA_PG, [P(10, 6), P(20, 12)], isi_arsip, mode=daftar_jenis("JENIS_ARSIP")),
        h_pg("excel", "soal-excel/", "Soal Excel untuk Tes Kerja Admin dengan Pembahasan | Psikotesku", "Latihan soal Excel", "SUM, IF, COUNTIF, VLOOKUP, dan tanda dolar dalam soal pilihan ganda, lengkap dengan tabelnya.",
             "Latihan soal Excel untuk tes kerja admin: SUM, AVERAGE, COUNTIF, SUMIF, IF, VLOOKUP, dan referensi sel, tabelnya selalu baru, dengan pembahasan. Gratis.", CARA_PG, [P(10, 6), P(20, 12)], isi_excel, mode=daftar_jenis("JENIS_EXCEL")),
        h_pg("hitungbank", "soal-hitungan-bank/", "Soal Hitungan Bank: Bunga Deposito, Kurs, dan Angsuran | Psikotesku", "Latihan hitungan bank", "Bunga deposito, pajak bunga, mutasi rekening, kurs valas, angsuran, dan persentase untuk pelamar bank.",
             "Latihan soal hitungan bank gratis: bunga deposito, pajak bunga, kurs jual beli, mutasi rekening, angsuran, dan persentase, berwaktu dengan pembahasan.", CARA_PG, [P(10, 7), P(20, 14)], isi_hbank, mode=daftar_jenis("JENIS_BANK")),
    ]
