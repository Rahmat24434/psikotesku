"""Halaman gelombang keempat Psikotesku (1 Januari 2027): latihan psikotes sekelas lewat HP masing-masing.

Dipanggil dari build.py lewat buat4(H). Mesinnya di assets/js/t-sekelas.js dan assets/js/sambungan.js.
"""


def buat4(H):
    faq, CAT, daftar_tes = (H[k] for k in ("faq", "CATATAN", "daftar_tes"))
    ul = lambda *x: "<ul>" + "".join(f"<li>{i}</li>" for i in x) + "</ul>"
    bag = lambda j, *x: f"<section><h2>{j}</h2>{''.join(x)}</section>"

    def h_sekelas(akar):
        alat = """
<section id="sekelas" class="sekelas"><div class="sk-guru"><h1>Latihan psikotes sekelas</h1><p class="lede">Pilih tesnya, tampilkan kodenya di proyektor, lalu semua siswa mulai bersamaan di HP masing-masing. Nilainya terkumpul di layarmu.</p><noscript><p>Aktifkan JavaScript untuk membuka kelas.</p></noscript></div></section>"""
        isi = bag("Cara memakainya di kelas", "<ol><li>Buka halaman ini di laptop yang tersambung ke proyektor, pilih tesnya, lalu tekan <b>Buka kelas</b>.</li><li>Siswa membuka <b>urusanku.id/kelas</b> di HP, atau memindai kode QR di layar, lalu memasukkan kode dan nama.</li><li>Setelah semua masuk, tekan <b>Mulai serentak</b>. Hitungan mundur muncul di semua HP.</li><li>Layarmu menunjukkan siapa sampai di bagian mana. Begitu semua selesai, nilainya langsung keluar.</li></ol>") + \
            bag("Yang kamu dapatkan", ul("<b>Nilai tiap siswa per bagian</b>, bisa diunduh untuk Excel atau dicetak.", "<b>Bagian terlemah kelas</b>, supaya kamu tahu apa yang perlu dibahas lebih dulu.", "<b>Nama bisa disamarkan</b> saat hasilnya ditampilkan di depan kelas.", "Setiap siswa tetap mendapat hasil, saran latihan, dan pembahasannya sendiri di HP.")) + \
            bag("Cocok untuk", ul("Guru BK dan SMK yang menyiapkan siswa melamar kerja.", "Lembaga pelatihan kerja dan balai latihan.", "Kelompok belajar yang ingin mengerjakan soal bersama dengan waktu yang sama.")) + \
            bag("Pertanyaan umum", faq([
                ("Apakah soalnya sama untuk semua siswa?", "Jenis, jumlah, dan waktunya sama, tetapi angkanya diacak untuk setiap HP. Siswa yang duduk bersebelahan tidak bisa saling menyalin."),
                ("Berapa siswa dalam satu kelas?", "Sampai 80 HP. Semuanya butuh internet, tetapi kuota yang dipakai kecil karena soalnya dibuat di HP masing-masing."),
                ("Bagaimana kalau HP siswa terputus?", "Tesnya tetap berjalan di HP. Begitu internetnya kembali, nilainya terkirim sendiri, asalkan halamannya tidak ditutup."),
                ("Apakah nama dan nilai siswa disimpan?", "Tidak. Nama dan nilai berjalan langsung dari HP siswa ke laptopmu, lalu hilang saat halamannya ditutup. Unduh dulu sebelum menutup kelas."),
                ("Bisakah dipakai untuk seleksi sungguhan?", "Jangan. Ini latihan. Psikotes untuk seleksi harus memakai alat tes resmi dan dinilai psikolog."),
            ])) + CAT + f'<section><h2>Latihan sendiri</h2>{daftar_tes(akar, "latihan-sekelas/")}</section>'
        return {"slug": "latihan-sekelas/", "judul": "Latihan Psikotes Sekelas: Serentak di HP, Nilai Langsung Terkumpul | Psikotesku",
                "desk": "Guru membuka kelas di laptop, siswa mengerjakan psikotes serentak di HP dengan kode. Nilai tiap siswa dan bagian terlemah kelas langsung terkumpul. Gratis.",
                "jenis": "alat", "alat": alat, "isi": isi}

    return [h_sekelas]
