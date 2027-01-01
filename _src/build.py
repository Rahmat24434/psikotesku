#!/usr/bin/env python3
"""Membangun situs statis Psikotesku (GitHub Pages: urusanku.id/psikotesku/).
Jalankan dari akar repo:  python3 _src/build.py
"""
import hashlib, html, json, os, re, datetime

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITUS = "https://urusanku.id/psikotesku/"
SAWERIA = "https://saweria.co/raditsalju"
HARI_INI = datetime.date.today().isoformat()
SAUDARA = [
    ("https://urusanku.id/siapcpns/", "SiapCPNS", "Latihan soal dan simulasi CAT"),
    ("https://urusanku.id/cvku/", "CVku", "Buat CV ATS dan surat lamaran"),
    ("https://urusanku.id/pasfotoku/", "PasFotoku", "Ganti latar pas foto merah atau biru"),
    ("https://urusanku.id/suratku/", "Suratku", "Surat izin, pernyataan, dan kuitansi"),
    ("https://urusanku.id/alatku/", "Alatku", "Kompres PDF dan foto, ubah ukuran gambar"),
    ("https://urusanku.id/hitungku/", "Hitungku", "Kalkulator gaji, PPh 21, dan THR"),
    ("https://urusanku.id/tanahku/", "Tanahku", "Hitung luas tanah dan satuan daerah"),
    ("https://urusanku.id/pangkatku/", "Pangkatku", "Angka kredit, kenaikan pangkat, dan pensiun PNS"),
    ("https://urusanku.id/bendaharaku/", "Bendaharaku", "Hitung pajak belanja dan honorarium"),
]


def baca(p, mode="r"):
    with open(os.path.join(AKAR, p), mode) as f:
        return f.read()


def tulis(p, isi):
    full = os.path.join(AKAR, p)
    os.makedirs(os.path.dirname(full) or AKAR, exist_ok=True)
    with open(full, "wb" if isinstance(isi, bytes) else "w", encoding=None if isinstance(isi, bytes) else "utf-8") as f:
        f.write(isi)


def sidik(b):
    return hashlib.sha1(b if isinstance(b, bytes) else b.encode()).hexdigest()[:10]


# Versi tiap modul mengikuti isinya dan modul yang diimpornya, jadi modul yang diimpor harus diberi versi lebih dulu.
IMPOR = re.compile(r"(from |import\()'\./([\w-]+)\.js(?:\?v=[0-9a-f]+)?'")
MODUL = {f[:-3]: baca(f"assets/js/{f}") for f in sorted(os.listdir(os.path.join(AKAR, "assets/js"))) if f.endswith(".js")}
URUT, V = [], {}


def beri_versi(n, jejak=()):
    if n in V:
        return
    assert n not in jejak, f"impor melingkar: {jejak + (n,)}"
    for m in IMPOR.finditer(MODUL[n]):
        beri_versi(m.group(2), jejak + (n,))
    s = IMPOR.sub(lambda m: f"{m.group(1)}'./{m.group(2)}.js?v={V[m.group(2)]}'", MODUL[n])
    tulis(f"assets/js/{n}.js", s)
    V[n] = sidik(s)
    URUT.append(n)


for _n in MODUL:
    beri_versi(_n)
V["css"] = sidik(baca("assets/css/style.css"))
VERSI = sidik(json.dumps(V, sort_keys=True))
OG = sidik(baca("assets/img/og.png", "rb"))[:6]

LOGO = ('<svg viewBox="0 0 30 34" aria-hidden="true"><rect x="3" y="2" width="24" height="30" rx="3" fill="#fff" stroke="currentColor" stroke-width="2"/>'
        '<rect x="8" y="12.5" width="14" height="9" rx="1.5" fill="#D4F25C"/><g font-family="Arial, sans-serif" font-weight="700" font-size="7.2" fill="#22252A" text-anchor="middle">'
        '<text x="15" y="10">4</text><text x="15" y="19.4">7</text><text x="15" y="28.6">9</text></g></svg>')
NAV = [("#semua-tes", "Semua latihan"), ("simulasi-psikotes/", "Simulasi"), ("latihan-sekelas/", "Untuk kelas"), ("tes-kraepelin/", "Kraepelin"), ("tes-kecermatan/", "Kecermatan"), ("tes-kepribadian/", "Kepribadian"), ("tips-psikotes/", "Tips")]
from halaman_tes import KEPRIBADIAN, buat as buat_halaman_tes  # noqa: E402
from halaman_tes2 import KEPRIBADIAN2, buat2 as buat_halaman_tes2  # noqa: E402
KEPRIBADIAN += KEPRIBADIAN2
from halaman_tes3 import buat3 as buat_halaman_tes3  # noqa: E402
from halaman_tes4 import buat4 as buat_halaman_tes4  # noqa: E402
KELOMPOK = [
    ("Simulasi lengkap", [
        ("simulasi-psikotes/", "Simulasi psikotes kerja", "Sembilan bagian dari deret angka sampai Kraepelin dalam satu sesi dengan skor akhir.", "13 atau 37 menit"),
        ("latihan-sekelas/", "Latihan sekelas", "Semua siswa mulai serentak di HP masing-masing, nilainya terkumpul di layar guru.", "Mulai 3 menit"),
        ("tes-ist/", "Latihan tes IST", "Sembilan subtes SE sampai ME dengan waktu masing-masing dan profil hasil.", "20, 36, atau 72 menit"),
        ("tes-iq/", "Latihan tes IQ", "Soal gambar, angka, kata, logika, dan ruang dengan pembahasan.", "11 atau 22 menit"),
        ("tes-tpa/", "Latihan TPA", "Verbal, kuantitatif, dan penalaran untuk S2, beasiswa, dan seleksi kerja.", "17, 30, atau 60 menit"),
        ("tes-cfit/", "Latihan tes CFIT", "Empat subtes gambar dengan waktu asli atau waktu longgar.", "6 sampai 25 menit")]),
    ("Sesuai lamaran", [
        ("psikotes-operator-pabrik/", "Operator pabrik", "Kraepelin, hitungan, ketelitian, mekanik, dan situasi kerja.", "14 atau 41 menit"),
        ("psikotes-bank/", "Bank", "Verbal, hitungan bank, logika, situasi nasabah, dan Kraepelin.", "17 atau 47 menit"),
        ("psikotes-kasir-pramuniaga/", "Kasir dan pramuniaga", "Hitungan kasir, logika, situasi di toko, dan Pauli.", "13 atau 35 menit"),
        ("psikotes-admin/", "Staf admin", "Mengarsip, Excel, input data, situasi kantor, dan Kraepelin.", "15 atau 41 menit"),
        ("tes-akhlak-bumn/", "BUMN dan AKHLAK", "Soal situasi enam nilai AKHLAK, learning agility, dan simulasi TKD.", "15 atau 41 menit"),
        ("psikotes-polri/", "Polri dan TNI", "Kecermatan dan kecerdasan dalam satu simulasi, dengan jadwal latihan.", "17 atau 38 menit"),
        ("psikotes-sim/", "Psikotes SIM", "Sikap berkendara, kecermatan, dan ketelitian sebelum tes psikologi SIM.", "9 atau 21 menit")]),
    ("Keterampilan kerja", [
        ("soal-hitungan-kasir/", "Hitungan kasir", "Kembalian, diskon, promo, selisih kas, dan stok.", "6 atau 12 menit"),
        ("soal-hitungan-bank/", "Hitungan bank", "Bunga deposito, kurs, angsuran, dan mutasi rekening.", "7 atau 14 menit"),
        ("tes-mengarsip/", "Tes mengarsip", "Urutan abjad, tanggal, nomor surat, dan jadwal.", "6 atau 12 menit"),
        ("soal-excel/", "Soal Excel", "SUM, IF, COUNTIF, VLOOKUP, dan tanda dolar.", "6 atau 12 menit"),
        ("tes-input-data/", "Tes input data", "Salin data dengan cepat dan tepat untuk pelamar admin dan kasir.", "2 sampai 10 menit"),
        ("tes-mekanik/", "Tes mekanik", "Gir, katrol, tuas, dan hidrolik untuk pelamar teknisi dan operator.", "6 sampai 18 menit")]),
    ("Angka dan hitungan", [
        ("tes-kraepelin/", "Tes Kraepelin", "Jumlahkan angka berdekatan dari bawah ke atas, pindah lajur sesuai aba-aba.", "2,5 sampai 20 menit"),
        ("tes-pauli/", "Tes Pauli", "Mirip Kraepelin, dari atas ke bawah, dengan garis setiap beberapa menit.", "5 sampai 60 menit"),
        ("deret-angka/", "Deret angka", "Tebak angka berikutnya dari pola bilangan, lengkap dengan pembahasan.", "5 sampai 15 menit"),
        ("hitungan-cepat/", "Hitungan cepat", "Penjumlahan, perkalian, persen, dan pecahan tanpa kalkulator.", "5 atau 10 menit"),
        ("soal-cerita/", "Soal cerita dan tabel", "Kecepatan, diskon, perbandingan, serta membaca tabel dan grafik.", "8 atau 16 menit"),
        ("lembar-kraepelin/", "Lembar Kraepelin PDF", "Cetak lembar angka acak dan kunci jawabannya di kertas A4.", "Siap cetak"),
        ("lembar-kecermatan/", "Lembar kecermatan PDF", "Cetak soal angka, huruf, atau simbol hilang beserta kuncinya.", "Siap cetak")]),
    ("Gambar dan ruang", [
        ("tes-gambar/", "Tes gambar", "Deret gambar, matriks, gambar yang berbeda, dan letak titik gaya CFIT.", "3 sampai 12 menit"),
        ("tes-spasial/", "Tes spasial", "Jaring-jaring kubus, putaran dan cermin, menghitung kubus, dan potongan bangun.", "6 atau 12 menit")]),
    ("Kata dan logika", [
        ("tes-verbal/", "Tes verbal", "Sinonim, antonim, analogi, kelompok kata, dan melengkapi kalimat.", "6 atau 12 menit"),
        ("tes-logika/", "Tes logika", "Silogisme, jika-maka, ingkaran, dan soal urutan dengan pembahasan.", "6 atau 12 menit")]),
    ("Ingatan dan konsentrasi", [
        ("tes-kecermatan/", "Tes kecermatan", "Angka, huruf, atau simbol hilang per kolom seperti seleksi Polri dan TNI.", "3 sampai 10 menit"),
        ("tes-hafalan/", "Tes hafalan", "Hafalkan kata per kelompok atau uji rentang angka yang bisa kamu ingat.", "2 sampai 9 menit"),
        ("tes-ketelitian/", "Tes ketelitian", "Bandingkan dua tulisan: sama atau beda, secepat dan setepat mungkin.", "1 sampai 5 menit"),
        ("tes-konsentrasi/", "Tes konsentrasi", "Tabel Schulte, warna kata, dan titik empat.", "1 sampai 5 menit"),
        ("tes-army-alpha/", "Tes Army Alpha", "Dengarkan perintah sekali, lalu tandai jawabannya dalam beberapa detik.", "Sekitar 5 menit"),
        ("tes-kode-simbol/", "Tes kode simbol", "Pasangkan simbol dengan angka 1 sampai 9 secepat mungkin.", "1 sampai 2 menit"),
        ("tes-reaksi/", "Kecepatan reaksi", "Ukur reaksimu terhadap warna atau bunyi dalam milidetik.", "1 menit")]),
    ("Menggambar", [
        ("tes-wartegg/", "Tes Wartegg", "Lanjutkan tanda di 8 kotak menjadi gambar, lalu unduh lembarnya.", "Bebas atau 25 menit"),
        ("tes-gambar-orang-pohon/", "Menggambar orang dan pohon", "Latihan DAP, BAUM, dan HTP dengan daftar periksa.", "Bebas, 10, atau 15 menit")]),
    ("Kepribadian dan minat", KEPRIBADIAN),
    ("Pemeriksaan lain", [("tes-buta-warna/", "Tes buta warna", "Dua belas pelat titik warna acak untuk penyaringan awal.", "2 menit")]),
]
TES = [t for _, ts in KELOMPOK for t in ts]
POPULER = ["tes-kraepelin/", "simulasi-psikotes/", "deret-angka/", "tes-logika/", "hitungan-cepat/", "tes-kecermatan/"]
TUJUAN_BERANDA = ["psikotes-operator-pabrik/", "psikotes-bank/", "psikotes-kasir-pramuniaga/", "psikotes-admin/", "tes-akhlak-bumn/", "psikotes-polri/"]
# Nama jenis soal di hasil latihan, supaya tombol "latihan berikutnya" bisa memilih jenis yang tepat.
JENIS_OPSI = {
    "logika": {"silogisme": "Silogisme", "implikasi": "Jika-maka dan ingkaran", "urutan": "Urutan dan posisi"},
    "verbal": {"sinonim": "Sinonim", "antonim": "Antonim", "analogi": "Analogi", "kelompok": "Kata yang tidak sekelompok", "persamaan": "Persamaan dua kata", "kalimat": "Melengkapi kalimat"},
    "gambar": {"deret": "Deret gambar", "beda": "Gambar yang berbeda", "matriks": "Matriks", "topologi": "Letak titik"},
    "ruang": {"putar": "Putaran dan cermin", "jaring": "Jaring-jaring kubus", "kubus": "Kubus", "hitung": "Menghitung kubus", "potongan": "Potongan bangun"},
    "cerita": {"cerita": "Soal cerita", "tabel": "Tabel dan grafik"},
    "mekanik": {"gir": "Gir dan roda", "sabuk": "Sabuk", "tuas": "Tuas dan pikulan|Katrol", "fluida": "Hidrolik dan air", "konsep": "Konsep sehari-hari"},
}


def saudara_html():
    return '<div class="saudara">' + "".join(f'<a href="{u}" target="_blank" rel="noopener"><strong>{n}</strong><span>{d}</span></a>' for u, n, d in SAUDARA) + "</div>"


def faq(d):
    return '<dl class="faq">' + "".join(f"<dt>{q}</dt><dd>{a}</dd>" for q, a in d) + "</dl>"


def kartu_tes(akar, ts):
    return '<ul class="daftar-tes">' + "".join(f'<li><a href="{akar}{s}"><b>{n}</b><span>{d}</span><small>{w}</small></a></li>' for s, n, d, w in ts) + "</ul>"


def daftar_tes(akar, kecuali=None):
    """Tes sekelompok lebih dulu, lalu yang populer, sampai enam kartu."""
    if kecuali is None:
        return "".join(f"<h3>{k}</h3>{kartu_tes(akar, ts)}" for k, ts in KELOMPOK)
    dekat = next((ts for _, ts in KELOMPOK if any(t[0] == kecuali for t in ts)), [])
    pilih = [t for t in dekat if t[0] != kecuali] + [t for p in POPULER for t in TES if t[0] == p]
    unik = list({t[0]: t for t in pilih if t[0] != kecuali}.values())[:6]
    return kartu_tes(akar, unik) + f'<p><a href="{akar}#semua-tes">Lihat semua {len(TES)} latihan</a></p>'


def kartu(nama, opsi, pilih):
    return f'<fieldset><legend>{nama}</legend><div class="pilihan-kartu">' + "".join(
        f'<label><input type="radio" name="{k}" value="{v}"{" checked" if v == pilih else ""}><span><b>{j}</b><small>{ket}</small></span></label>' for k, v, j, ket in opsi) + "</div></fieldset>"


def ruang(tes, h1, lede, cara, pengaturan, suara=False):
    return f"""
<section class="ruang-tes" id="ruang" data-tes="{tes}" aria-labelledby="judul">
  <div class="di-luar-tes"><h1 id="judul">{h1}</h1><p class="lede">{lede}</p></div>
  <div class="persiapan" id="persiapan">
    <div class="atur">{pengaturan}
    {'<label class="centang"><input type="checkbox" id="suara" checked> Bunyi dan getar saat aba-aba</label>' if suara else ''}</div>
    <div class="bilah-mulai"><button type="button" class="tombol tombol-utama" id="mulai">Mulai latihan</button><p id="ringkas-setelan" aria-live="polite"></p></div>
    <div class="cara"><h2>Cara mengerjakan</h2><ol>{"".join(f"<li>{c}</li>" for c in cara)}</ol></div>
  </div>
  <div id="berjalan" hidden></div>
  <div id="hasil" hidden></div>
</section>"""


def indeks(akar):
    """Semua latihan sebagai daftar isi: nama, keterangan, dan lamanya, per kelompok."""
    kunci = lambda *x: html.escape(re.sub(r"<[^>]+>", "", " ".join(x)).lower())
    return '<div class="indeks-kolom">' + "".join(
        f'<section class="indeks-kelompok"><h3>{k}</h3><ul>' + "".join(f'<li data-cari="{kunci(n, d, k, s.replace("-", " "))}"><a href="{akar}{s}"><b>{n}</b><small>{w}</small><span>{d}</span></a></li>' for s, n, d, w in ts) + "</ul></section>" for k, ts in KELOMPOK) + "</div>"


def riwayat_html():
    return '<section><h2>Riwayat latihan</h2><div id="riwayat-isi"><p class="kecil">Memuat riwayat...</p></div></section>'


CATATAN = '<p class="catatan">Hasil di sini untuk memantau latihanmu sendiri. Psikotes sungguhan dinilai psikolog dengan norma dan pertimbangan lain, dan cara penilaiannya berbeda di tiap lembaga.</p>'


# ---------------------------------------------------------------- halaman
def h_beranda(akar):
    dari = {t[0]: t for t in TES}
    tujuan = "".join(f'<li><a href="{akar}{s}"><b>{dari[s][1]}</b><span>{dari[s][2]}</span></a></li>' for s in TUJUAN_BERANDA)
    alat = f"""
<section class="pembuka" aria-labelledby="judul">
  <div>
    <h1 id="judul">Latihan psikotes sampai hari tesmu</h1>
    <p class="lede">Isi tanggal tes, lalu kerjakan latihan harian yang naik bertahap. Atau pilih sendiri dari {len(TES)} latihan: Kraepelin, deret angka, logika, gambar, sampai simulasi lengkap. Gratis, tanpa daftar.</p>
    <div id="program-beranda">
      <form class="form-tanggal" id="form-tanggal"><label for="tgl-beranda">Kapan tesmu?</label><div class="deret"><input type="date" id="tgl-beranda"><button class="tombol tombol-utama">Buat program</button></div></form>
      <p>Belum ada tanggalnya? <a href="{akar}tes-kraepelin/">Mulai dari Kraepelin</a> atau <a href="{akar}simulasi-psikotes/">simulasi lengkap</a>.</p>
    </div>
  </div>
  <div class="demo-kotak">
    <h2>Coba 20 detik</h2>
    <p class="kecil">Jumlahkan dua angka yang disorot, ketuk angka terakhir hasilnya. 7&nbsp;+&nbsp;8&nbsp;=&nbsp;15, ketuk 5.</p>
    <div id="demo"><noscript><p>Aktifkan JavaScript untuk mencoba.</p></noscript></div>
  </div>
</section>
<section class="tujuan-pita"><div class="tujuan-isi"><h2>Pilih sesuai lamaranmu</h2><ul class="daftar-tujuan">{tujuan}</ul></div></section>
<section class="indeks" id="semua-tes"><div class="cari-baris"><h2>Semua latihan</h2><input type="search" id="cari-tes" placeholder="Cari: angka, gambar, Excel" aria-label="Cari latihan"></div>{indeks(akar)}</section>"""
    isi = f"""
<section><h2>Cara latihan yang efektif</h2>
<p>Latihan singkat tetapi rutin lebih berguna daripada satu sesi panjang sehari sebelum tes. Mulai dengan sesi pendek untuk mengenali polanya, lalu naikkan durasinya sampai mendekati tes sungguhan. <a href="{akar}program-latihan/">Program latihan</a> mengatur itu untukmu, dan riwayat setiap latihan tersimpan di perangkatmu.</p>
<p>Baca juga <a href="{akar}tips-psikotes/">tips menghadapi psikotes kerja</a>. Setelah psikotes, siapkan CV, interview, dan lamaranmu di <a href="https://urusanku.id/loker/siap-kerja/">halaman Siap kerja</a>. Bila sedang menyiapkan seleksi CPNS, latihan soal SKD tersedia di <a href="https://urusanku.id/siapcpns/" target="_blank" rel="noopener">SiapCPNS</a>.</p>
{CATATAN}</section>"""
    return {"slug": "", "judul": "Psikotesku: Latihan Psikotes Kerja Online Gratis dengan Program Harian",
            "desk": f"{len(TES)} latihan psikotes gratis: Kraepelin, deret angka, logika, gambar, simulasi pabrik, bank, admin, dan BUMN, dengan program latihan harian sampai hari tes.",
            "jenis": "situs", "alat": alat, "isi": isi}


def h_kraepelin(akar):
    peng = kartu("Panjang latihan", [("preset", "10x15", "Singkat", "10 lajur, 15 detik per lajur"), ("preset", "25x20", "Sedang", "25 lajur, 20 detik per lajur"),
                                      ("preset", "50x15", "Penuh, 12 menit", "50 lajur, 15 detik per lajur"), ("preset", "40x30", "Penuh, 20 menit", "40 lajur, 30 detik per lajur"), ("preset", "kustom", "Atur sendiri", "Pilih jumlah lajur dan detik")], "10x15")
    peng += '<div class="isian-kecil" id="kustom-isian" hidden><label>Jumlah lajur<input id="lajur" type="number" min="2" max="60" value="20" inputmode="numeric"></label><label>Detik per lajur<input id="detik" type="number" min="5" max="90" value="20" inputmode="numeric"></label></div>'
    alat = ruang("kraepelin", "Tes Kraepelin online", "Simulasi tes koran: jumlahkan dua angka berdekatan dari bawah ke atas, lalu pindah lajur saat ada aba-aba.",
                 ["Mulai dari pasangan angka paling bawah yang disorot.", "Jumlahkan kedua angka, lalu ketuk angka terakhir hasilnya. Contoh: 6 + 9 = 15, ketuk 5.",
                  "Sorotan naik ke pasangan berikutnya. Teruskan secepat dan setepat mungkin.", "Saat muncul aba-aba Pindah, kamu otomatis pindah ke lajur baru dan mulai lagi dari bawah.",
                  "Di laptop, kamu juga bisa memakai tombol angka di papan ketik."], peng, suara=True)
    isi = f"""{riwayat_html()}
<section><h2>Yang dilihat dari tes Kraepelin</h2>
<p>Tes Kraepelin sering disebut tes koran karena lembarnya lebar seperti koran. Dari jumlah jawaban di setiap lajur, penilai biasanya melihat empat hal: kecepatan kerja, ketelitian, keajegan atau kestabilan dari lajur ke lajur, dan ketahanan sampai akhir tes. Di Indonesia keempatnya dikenal dengan istilah panker, tianker, janker, dan hanker.</p>
<p>Hasil latihan di sini menampilkan keempat aspek itu, menunjukkan di lajur mana kecepatanmu mulai turun, membandingkannya dengan sesi sebelumnya, dan menyebut pasangan angka yang paling sering memperlambatmu.</p></section>
<section><h2>Cara membaca hasil tes Kraepelin</h2>
<div class="tabel-wadah"><table class="riwayat">
<thead><tr><th>Istilah</th><th>Aspek</th><th>Yang dilihat</th><th>Di latihan ini</th></tr></thead>
<tbody>
<tr><td>Panker</td><td>Kecepatan kerja</td><td>Banyaknya jawaban per lajur</td><td>Rata-rata per lajur</td></tr>
<tr><td>Tianker</td><td>Ketelitian</td><td>Banyaknya jawaban salah dan yang terlewat</td><td>Jawaban salah</td></tr>
<tr><td>Janker</td><td>Keajegan</td><td>Naik turunnya hasil dari lajur ke lajur</td><td>Selisih lajur tertinggi dan terendah</td></tr>
<tr><td>Hanker</td><td>Ketahanan</td><td>Hasil di bagian akhir dibanding bagian awal</td><td>Paruh kedua dibanding pertama</td></tr>
</tbody></table></div>
<p>Grafik hasil kerja menyambungkan jumlah jawaban di setiap lajur. Grafik yang datar dan tidak menurun di akhir biasanya menandakan ritme yang terjaga. Tidak ada angka tunggal yang dianggap lulus untuk semua lembaga, karena setiap lembaga memakai norma dan aturan sendiri.</p></section>
<section><h2>Tips mengerjakan</h2>
<ul>
<li>Jaga ritme sejak lajur pertama. Grafik yang naik turun tajam biasanya muncul karena terburu-buru lalu kelelahan.</li>
<li>Bila salah, lanjutkan saja. Berhenti untuk menyesali satu jawaban membuang waktu lajur itu.</li>
<li>Cukup ingat angka terakhir hasil penjumlahan. Untuk 8 + 7, pikirkan langsung 5, bukan 15.</li>
<li>Latih sesi panjang secara bertahap supaya grafikmu tidak menurun di bagian akhir.</li>
</ul></section>
<section><h2>Pertanyaan umum</h2>{faq([
        ("Berapa lajur pada tes sungguhan?", "Berbeda di tiap lembaga. Dua bentuk yang banyak dipakai: 40 lajur dengan 30 detik per lajur, jadi 20 menit, dan 50 lajur dengan 15 detik per lajur, jadi 12,5 menit. Keduanya ada di pilihan di atas."),
        ("Apakah angka 0 ikut dipakai?", "Lajur di sini berisi angka 1 sampai 9, seperti yang lazim di lembar latihan. Jawabannya tetap bisa 0, misalnya 4 + 6 = 10."),
        ("Apakah hasil latihan sama dengan hasil tes sungguhan?", "Tidak. Angka di sini hanya untuk memantau kemajuanmu sendiri."),
        ("Berapa jumlah jawaban yang dianggap bagus?", "Tidak ada patokan yang sama untuk semua lembaga. Yang bisa kamu kejar dalam latihan: jumlah jawaban yang naik dari hari ke hari, kesalahan yang sedikit, dan grafik yang tidak anjlok di lajur terakhir."),
        ("Bagaimana kalau salah menulis jawaban di lembar kertas?", "Ikuti instruksi panitia. Umumnya kamu diminta melanjutkan saja tanpa berhenti lama. Di latihan ini jawaban yang salah dicoret otomatis dan kamu tinggal lanjut."),
        ("Apakah bisa dipakai tanpa internet?", "Bisa, setelah halaman ini dibuka sekali saat daring. Psikotesku juga bisa dipasang ke layar utama HP seperti aplikasi."),
    ])}</section>{CATATAN}
<section><h2>Latihan lain</h2>{daftar_tes(akar, "tes-kraepelin/")}</section>"""
    return {"slug": "tes-kraepelin/", "judul": "Tes Kraepelin Online: Simulasi Tes Koran dengan Grafik Hasil | Psikotesku",
            "desk": "Latihan tes Kraepelin online gratis dengan aba-aba pindah lajur, tombol angka besar untuk HP, grafik hasil kerja, kecepatan, ketelitian, dan ketahanan.",
            "jenis": "alat", "alat": alat, "isi": isi}


def h_pauli(akar):
    peng = kartu("Lama latihan", [("durasi", "5x30", "5 menit", "Garis setiap 30 detik"), ("durasi", "15x90", "15 menit", "Garis setiap 1,5 menit"),
                                  ("durasi", "30x180", "30 menit", "Garis setiap 3 menit"), ("durasi", "60x180", "60 menit", "Garis setiap 3 menit")], "5x30")
    alat = ruang("pauli", "Tes Pauli online", "Simulasi tes Pauli: jumlahkan dua angka berdekatan dari atas ke bawah dalam satu deret panjang, dengan aba-aba garis setiap beberapa menit.",
                 ["Mulai dari pasangan angka paling atas yang disorot.", "Jumlahkan kedua angka dan ketuk angka terakhir hasilnya.",
                  "Sorotan turun ke pasangan berikutnya. Kerjakan terus tanpa berhenti.", "Saat aba-aba Garis muncul, lanjutkan saja. Jumlah jawaban di setiap interval dicatat otomatis untuk grafikmu."], peng, suara=True)
    isi = f"""{riwayat_html()}
<section><h2>Beda tes Pauli dan Kraepelin</h2>
<p>Keduanya meminta hal yang sama: menjumlahkan dua angka berdekatan dan menulis angka terakhirnya. Bedanya, tes Pauli dikerjakan dari atas ke bawah dan biasanya jauh lebih lama, sering disebut sekitar satu jam dengan aba-aba membuat garis setiap beberapa menit. Karena itu tes Pauli lebih menguji daya tahan dan konsistensi kerja.</p></section>
<section><h2>Tips mengerjakan</h2>
<ul>
<li>Atur tempo yang bisa kamu pertahankan sampai akhir, bukan tempo tercepatmu di menit pertama.</li>
<li>Duduk tegak dan letakkan HP atau laptop di posisi yang nyaman supaya tangan tidak cepat pegal.</li>
<li>Mulai dari sesi 5 dan 15 menit, lalu coba 30 dan 60 menit menjelang hari tes.</li>
</ul></section>{CATATAN}
<section><h2>Latihan lain</h2>{daftar_tes(akar, "tes-pauli/")}</section>"""
    return {"slug": "tes-pauli/", "judul": "Tes Pauli Online: Simulasi dengan Garis per Interval | Psikotesku",
            "desk": "Latihan tes Pauli online gratis: deret angka dari atas ke bawah, aba-aba garis tiap interval, durasi 5 sampai 60 menit, dan grafik hasil kerja.",
            "jenis": "alat", "alat": alat, "isi": isi}


def jenis_attr(tes, v):
    j = JENIS_OPSI.get(tes, {}).get(v)
    return f' data-jenis="{j}"' if j else ""


def h_pg(tes, slug, judul_h, h1, lede, desk, cara, paket, isi_khusus, mode=None):
    def fn(akar):
        peng = kartu("Jumlah soal", paket, paket[0][1])
        if mode:
            peng += '<fieldset><legend>Jenis soal</legend><select id="mode" aria-label="Jenis soal">' + "".join(f'<option value="{v}"{jenis_attr(tes, v)}>{n}</option>' for v, n in mode) + '</select></fieldset>'
        alat = ruang(tes, h1, lede, cara, peng)
        isi = riwayat_html() + isi_khusus(akar) + CATATAN + f'<section><h2>Latihan lain</h2>{daftar_tes(akar, slug)}</section>'
        return {"slug": slug, "judul": judul_h, "desk": desk, "jenis": "alat", "alat": alat, "isi": isi}
    fn.__name__ = "h_" + tes
    return fn


CARA_PG = ["Baca soal, lalu ketuk jawaban yang menurutmu benar. Soal berikutnya muncul otomatis.", "Kamu bisa kembali ke soal sebelumnya atau melompat lewat nomor soal.",
           "Di laptop, tekan A sampai E untuk memilih jawaban dan panah kiri atau kanan untuk berpindah soal.", "Setelah selesai atau waktu habis, pembahasan setiap soal ditampilkan."]


def isi_deret(akar):
    return """
<section><h2>Pola yang sering muncul</h2>
<ul>
<li><b>Selisih tetap.</b> 4, 9, 14, 19, ... selalu bertambah 5.</li>
<li><b>Kali tetap.</b> 3, 6, 12, 24, ... selalu dikali 2.</li>
<li><b>Selisih bertingkat.</b> 2, 5, 10, 17, ... selisihnya 3, 5, 7, bertambah 2.</li>
<li><b>Dua deret bergantian.</b> Suku ganjil dan suku genap mengikuti pola masing-masing.</li>
<li><b>Bilangan kuadrat.</b> 16, 25, 36, 49, ... adalah 4², 5², 6², 7².</li>
<li><b>Jumlah dua suku sebelumnya.</b> 2, 3, 5, 8, 13, ...</li>
</ul></section>
<section><h2>Cara cepat menemukan pola</h2>
<p>Tulis selisih antarsuku. Bila selisihnya tetap, polanya tambah atau kurang. Bila selisihnya berubah, hitung selisih dari selisih itu. Bila angkanya membesar sangat cepat, coba bagi suku dengan suku sebelumnya. Bila naik turun, pisahkan suku ganjil dan genap.</p></section>"""


def isi_hitung(akar):
    return """
<section><h2>Trik berhitung tanpa kalkulator</h2>
<ul>
<li>Kali 5 sama dengan kali 10 lalu dibagi 2: 48 × 5 = 480 : 2 = 240.</li>
<li>25% sama dengan seperempat, 50% setengah, dan 75% tiga perempat.</li>
<li>Kalikan bilangan dua angka per bagian: 23 × 14 = 23 × 10 + 23 × 4 = 230 + 92 = 322.</li>
<li>Ingat urutan operasi: perkalian dan pembagian dikerjakan lebih dulu daripada penjumlahan dan pengurangan.</li>
<li>Bila pilihan jawabannya berjauhan, perkiraan kasar sering cukup untuk memilih yang benar.</li>
</ul></section>"""


def isi_verbal(akar):
    return """
<section><h2>Jenis soal verbal</h2>
<p><b>Sinonim</b> meminta kata yang artinya sama atau paling mirip, misalnya <i>kendala</i> dan <i>hambatan</i>. <b>Antonim</b> meminta lawan kata, misalnya <i>boros</i> dan <i>hemat</i>. <b>Analogi</b> meminta pasangan kata dengan hubungan yang sama, misalnya <i>pena : menulis = pisau : memotong</i>, yaitu alat dan gunanya. Tiga jenis lain sering muncul di tes IST: mencari kata yang <b>tidak sekelompok</b>, mencari <b>persamaan dua kata</b>, dan <b>melengkapi kalimat</b>.</p>
<p>Pada analogi, rumuskan dulu hubungan pasangan pertama dalam satu kalimat, lalu cari pilihan yang cocok dengan kalimat itu. Pada sinonim dan antonim, baca semua pilihan sebelum menjawab karena pilihan yang terlihat benar belum tentu yang paling tepat.</p></section>"""


def h_ketelitian(akar):
    peng = kartu("Lama latihan", [("menit", "1", "1 menit", "Pemanasan"), ("menit", "3", "3 menit", "Latihan biasa"), ("menit", "5", "5 menit", "Latihan ketahanan")], "3")
    alat = ruang("ketelitian", "Tes ketelitian online", "Bandingkan dua tulisan, angka, kode, nama, atau alamat, lalu tentukan sama atau beda secepat dan setepat mungkin.",
                 ["Dua tulisan muncul bertumpuk.", "Ketuk Sama bila keduanya persis sama, Beda bila ada satu huruf atau angka yang berbeda.",
                  "Pasangan baru langsung muncul. Kerjakan sebanyak mungkin sampai waktu habis.", "Di laptop, tekan S untuk Sama dan B untuk Beda."], peng)
    isi = f"""{riwayat_html()}
<section><h2>Tips tes ketelitian</h2>
<ul>
<li>Bandingkan per kelompok tiga sampai empat karakter, bukan seluruh tulisan sekaligus.</li>
<li>Perhatikan huruf dan angka yang mirip: 6 dan 9, 1 dan 7, m dan n, e dan c.</li>
<li>Perbedaan sering berupa dua angka yang bertukar tempat, misalnya 4829 dan 4892.</li>
<li>Ketepatan lebih penting daripada kecepatan. Naikkan kecepatan setelah ketepatanmu stabil di atas 95%.</li>
</ul></section>{CATATAN}
<section><h2>Latihan lain</h2>{daftar_tes(akar, "tes-ketelitian/")}</section>"""
    return {"slug": "tes-ketelitian/", "judul": "Tes Ketelitian Online: Latihan Sama atau Beda | Psikotesku",
            "desk": "Latihan tes ketelitian kerja gratis: bandingkan angka, kode, nama, dan alamat, lalu lihat ketepatan dan kecepatanmu per menit.",
            "jenis": "alat", "alat": alat, "isi": isi}


def kepala_artikel(h1, lede):
    return f'<section class="isi" style="padding-top:40px;padding-bottom:0"><h1 id="judul">{h1}</h1><p class="lede">{lede}</p></section>'


def h_tips(akar):
    isi = f"""
<section><h2>Sebelum hari tes</h2>
<ul>
<li>Latihan rutin 10 sampai 20 menit sehari selama beberapa minggu, terutama tes Kraepelin atau Pauli dan deret angka.</li>
<li>Tidur cukup malam sebelumnya. Tes berhitung yang panjang sangat dipengaruhi kondisi badan.</li>
<li>Untuk tes di atas kertas, siapkan alat tulis yang diminta panitia, misalnya pensil, penghapus, dan rautan.</li>
<li>Datang lebih awal supaya tidak terburu-buru dan sempat menenangkan diri.</li>
</ul></section>
<section><h2>Saat tes berlangsung</h2>
<ul>
<li>Dengarkan dan baca instruksi sampai selesai. Banyak kesalahan terjadi karena salah memahami cara mengerjakan.</li>
<li>Pada tes berwaktu, lewati soal yang sulit lalu kembali bila waktu masih ada.</li>
<li>Pada tes kepribadian, jawab dengan jujur dan konsisten. Jawaban yang dibuat-buat sering terlihat dari pola yang saling bertentangan.</li>
<li>Pada tes menggambar, ikuti instruksi dan gambar dengan wajar. Tidak perlu berbakat seni. Kamu bisa membiasakan diri lewat <a href="{akar}tes-wartegg/">latihan tes Wartegg</a>.</li>
</ul></section>
<section><h2>Jenis psikotes yang sering dijumpai</h2>
<p>Selain tes Kraepelin dan Pauli, seleksi kerja di Indonesia sering memakai tes kemampuan seperti deret angka, hitungan, dan verbal; tes menggambar seperti menggambar orang, pohon, atau melanjutkan gambar dalam kotak; serta kuesioner kepribadian dan gaya kerja. Jenis dan urutannya berbeda di setiap perusahaan dan lembaga.</p>
<p>Di Psikotesku kamu bisa melatih hampir semuanya: <a href="{akar}tes-kraepelin/">Kraepelin</a>, <a href="{akar}tes-pauli/">Pauli</a>, deret, hitungan, verbal, logika, <a href="{akar}tes-gambar/">gambar</a>, <a href="{akar}tes-spasial/">ruang</a>, dan <a href="{akar}tes-hafalan/">hafalan</a>, serta membiasakan diri dengan <a href="{akar}tes-wartegg/">Wartegg</a>, <a href="{akar}tes-gambar-orang-pohon/">menggambar orang dan pohon</a>, dan <a href="{akar}tes-kepribadian/">tes kepribadian</a>. Untuk merasakan sesi yang berurutan seperti tes sungguhan, coba <a href="{akar}simulasi-psikotes/">simulasi psikotes lengkap</a>.</p></section>
<section><h2>Mulai latihan</h2>{daftar_tes(akar)}</section>{CATATAN}"""
    return {"slug": "tips-psikotes/", "judul": "Tips Psikotes Kerja: Persiapan, Saat Tes, dan Jenis Tesnya | Psikotesku",
            "desk": "Tips menghadapi psikotes kerja: persiapan sebelum hari tes, cara mengerjakan tes berwaktu, dan jenis psikotes yang sering dijumpai di seleksi kerja.",
            "jenis": "artikel", "alat": kepala_artikel("Tips menghadapi psikotes kerja", "Persiapan yang bisa dilakukan dari sekarang sampai hari tes."), "isi": isi}


def h_tentang(akar):
    isi = f"""<section><p>Psikotesku adalah tempat latihan psikotes kerja yang gratis dan bisa dipakai langsung di HP. Soal angka, gambar, ruang, logika, dan ketelitian dibuat acak setiap kali latihan, jadi kamu tidak menghafal soal yang sama. Pernyataan di tes kepribadian ditulis sendiri untuk latihan. Gambar di latihan menggambar hanya tersimpan di perangkatmu selama latihan berlangsung.</p>
<p>Psikotesku bukan alat diagnosis dan tidak menggantikan penilaian psikolog. Bila bermanfaat, kamu bisa <a href="{SAWERIA}" target="_blank" rel="noopener">mendukung lewat Saweria</a>. Huruf Atkinson Hyperlegible Next dan Comic Neue dipakai dengan lisensi SIL Open Font License.</p></section>"""
    return {"slug": "tentang/", "judul": "Tentang Psikotesku", "desk": "Psikotesku adalah tempat latihan psikotes kerja yang gratis: Kraepelin, Pauli, deret angka, dan lainnya.",
            "jenis": "artikel", "alat": kepala_artikel("Tentang Psikotesku", "Tempat latihan psikotes kerja yang gratis."), "isi": isi}


def h_privasi(akar):
    isi = """<section><ul>
<li>Semua latihan berjalan di perangkatmu. Jawaban dan hasil tidak dikirim ke server.</li>
<li>Riwayat latihan disimpan di penyimpanan peramban perangkatmu. Hapus lewat tombol Hapus riwayat di setiap halaman tes.</li>
<li>Situs ini dihosting di GitHub Pages, yang dapat mencatat alamat IP pengunjung untuk keamanan layanannya.</li>
<li>Untuk mengetahui jumlah pengunjung dan fitur yang paling sering dipakai, situs ini mencatat statistik anonim lewat GoatCounter tanpa cookie: alamat halaman, situs perujuk, jenis peramban, lebar layar, dan perkiraan negara (alamat IP tidak disimpan). Isian, berkas, dan hasil tidak ikut dikirim. Bila halaman gagal berjalan, pesan galat teknisnya dicatat tanpa isianmu. Kalau kamu menekan tombol suka atau mengirim masukan, pilihan dan tulisanmu disimpan bersama alamat halaman dan jenis perangkat di Google Sheets milik pembuat situs. Nama atau kontak hanya ada bila kamu menulisnya.</li>
</ul></section>"""
    return {"slug": "privasi/", "judul": "Privasi | Psikotesku", "desk": "Latihan di Psikotesku berjalan di perangkatmu dan tidak dikirim ke server.",
            "jenis": "artikel", "alat": kepala_artikel("Privasi", "Ringkas: hasil latihanmu tetap di perangkatmu."), "isi": isi}


def isi_logika(akar):
    return """
<section><h2>Jenis soal logika yang sering muncul</h2>
<p><b>Silogisme</b> memberi dua pernyataan, lalu meminta kesimpulan yang pasti benar. Anggap kedua pernyataan benar walaupun terdengar aneh, karena yang diuji cara menarik kesimpulan, bukan pengetahuan umum.</p>
<div class="tabel-wadah"><table class="riwayat">
<thead><tr><th>Pernyataan</th><th>Kesimpulan yang sah</th></tr></thead>
<tbody>
<tr><td>Semua A adalah B. Semua B adalah C.</td><td>Semua A adalah C.</td></tr>
<tr><td>Tidak ada B yang C. Semua A adalah B.</td><td>Tidak ada A yang C.</td></tr>
<tr><td>Semua B adalah C. Sebagian A adalah B.</td><td>Sebagian A adalah C.</td></tr>
<tr><td>Tidak ada B yang C. Sebagian A adalah B.</td><td>Sebagian A bukan C.</td></tr>
<tr><td>Semua A adalah B. Semua C adalah B.</td><td>Tidak ada kesimpulan pasti tentang A dan C.</td></tr>
</tbody></table></div>
<p><b>Jika-maka</b> menguji aturan sebab akibat. Dari "jika P maka Q" dan P, simpulkan Q. Dari "jika P maka Q" dan bukan Q, simpulkan bukan P. Jebakan yang paling sering: dari Q belum tentu P, dan dari bukan P belum tentu bukan Q.</p>
<p><b>Ingkaran</b> adalah lawan sebuah pernyataan. Ingkaran "semua peserta hadir" adalah "ada peserta yang tidak hadir", bukan "semua peserta tidak hadir". Ingkaran "P dan Q" adalah "bukan P atau bukan Q", dan ingkaran "jika P maka Q" adalah "P dan bukan Q".</p>
<p><b>Soal urutan</b> memberi beberapa perbandingan, misalnya siapa yang lebih tinggi atau berdiri lebih depan. Tulis urutannya dalam satu garis di kertas buram, lalu jawab pertanyaannya.</p></section>
<section><h2>Tips mengerjakan</h2>
<ul>
<li>Baca kata kunci dengan teliti: semua, sebagian, tidak ada, jika, dan atau. Satu kata bisa mengubah kesimpulan.</li>
<li>Pilih kesimpulan yang pasti benar, bukan yang mungkin benar.</li>
<li>Gambarkan silogisme dengan lingkaran yang saling memuat atau terpisah bila ragu.</li>
<li>Bila tidak ada pilihan yang pasti, jawaban "tidak dapat disimpulkan" bisa jadi kuncinya.</li>
</ul></section>"""


def h_wartegg(akar):
    peng = kartu("Waktu", [("waktu", "0", "Tanpa batas waktu", "Latihan santai, cocok untuk pertama kali"), ("waktu", "25", "25 menit", "Mendekati suasana tes sungguhan")], "0")
    alat = ruang("wartegg", "Tes Wartegg online", "Latihan tes menggambar 8 kotak: lanjutkan tanda kecil di setiap kotak menjadi gambar, beri judul, lalu unduh lembar gambarmu.",
                 ["Di setiap kotak ada tanda kecil, misalnya titik, garis, atau lengkungan. Lanjutkan tanda itu menjadi gambar utuh yang bermakna.",
                  "Gambar dengan jari, pena, atau tetikus. Pindah kotak lewat gambar kecil di atas atau tombol Berikutnya.",
                  "Boleh mengerjakan tidak berurutan. Urutan kotak yang kamu kerjakan dicatat otomatis.",
                  "Beri judul singkat untuk setiap gambar. Setelah selesai, lembar gambarmu bisa diunduh sebagai PNG."], peng)
    isi = f"""{riwayat_html()}
<section><h2>Apa itu tes Wartegg</h2>
<p>Tes Wartegg adalah tes menggambar yang disusun Ehrig Wartegg pada 1939. Lembarnya berisi delapan kotak yang tersusun dua baris, masing-masing dengan tanda kecil yang berbeda. Peserta diminta melanjutkan setiap tanda menjadi gambar, lalu biasanya menulis judul dan urutan mengerjakannya. Di seleksi kerja di Indonesia, tes ini sering disebut tes 8 kotak atau tes melanjutkan gambar.</p></section>
<section><h2>Tanda di delapan kotak</h2>
<div class="tabel-wadah"><table class="riwayat">
<thead><tr><th>Kotak</th><th>Tanda</th><th>Tema yang sering dikaitkan</th><th>Contoh gambar</th></tr></thead>
<tbody>
<tr><td>1</td><td>Titik kecil di tengah</td><td>Diri sendiri</td><td>Bola, mata, bunga, roda</td></tr>
<tr><td>2</td><td>Garis bergelombang kecil</td><td>Perasaan</td><td>Ombak, rambut, ular, jalan berkelok</td></tr>
<tr><td>3</td><td>Tiga garis tegak yang makin tinggi</td><td>Ambisi</td><td>Grafik naik, gedung, anak tangga</td></tr>
<tr><td>4</td><td>Kotak hitam kecil</td><td>Cara menghadapi masalah</td><td>Jendela rumah, kotak hadiah, cerobong</td></tr>
<tr><td>5</td><td>Dua garis lurus yang berhadapan</td><td>Energi dan tekad</td><td>Atap, layang-layang, jalan, roket</td></tr>
<tr><td>6</td><td>Garis mendatar dan garis tegak</td><td>Cara berpikir</td><td>Meja, rumah, buku, kursi</td></tr>
<tr><td>7</td><td>Setengah lingkaran dari titik-titik</td><td>Kepekaan</td><td>Kalung, mangkuk, bunga, wajah tersenyum</td></tr>
<tr><td>8</td><td>Lengkungan besar di atas</td><td>Hubungan dengan orang lain</td><td>Payung, pelangi, jembatan, bukit</td></tr>
</tbody></table></div>
<p class="kecil">Tema di atas beredar luas di panduan latihan. Psikolog menilai gambar secara keseluruhan bersama hasil tes lain, bukan dari satu kotak saja, dan caranya berbeda di tiap lembaga.</p></section>
<section><h2>Tips mengerjakan tes Wartegg</h2>
<ul>
<li>Isi kedelapan kotak. Kotak yang dibiarkan kosong juga ikut diperhatikan.</li>
<li>Jadikan tanda bagian dari gambar, bukan sekadar hiasan di sampingnya.</li>
<li>Gambar benda yang jelas maksudnya, dengan garis yang tegas dan rapi. Tidak perlu berbakat seni.</li>
<li>Ikuti instruksi panitia tentang urutan, judul, dan alat tulis. Di sebagian tes, penghapus dan penggaris tidak boleh dipakai.</li>
<li>Bagi waktumu supaya tidak ada kotak yang terburu-buru di akhir.</li>
</ul></section>
<section><h2>Pertanyaan umum</h2>{faq([
        ("Apakah ada jawaban benar dan salah di tes Wartegg?", "Tidak ada kunci jawaban seperti soal pilihan ganda. Karena itu latihan di sini tidak memberi nilai, melainkan membantumu terbiasa mengisi delapan kotak dengan gambar yang utuh dalam waktu yang wajar."),
        ("Berapa lama waktu mengerjakannya?", "Berbeda di tiap lembaga. Pilihan 25 menit membantumu membiasakan diri membagi waktu, kira-kira tiga menit per kotak."),
        ("Apakah gambarku dikirim ke server?", "Tidak. Gambar hanya ada di perangkatmu selama latihan. Unduh lembar gambarnya bila ingin menyimpan."),
    ])}</section>{CATATAN}
<section><h2>Latihan lain</h2>{daftar_tes(akar, "tes-wartegg/")}</section>"""
    return {"slug": "tes-wartegg/", "judul": "Tes Wartegg Online: Latihan Menggambar 8 Kotak dan Tipsnya | Psikotesku",
            "desk": "Latihan tes Wartegg online gratis: lanjutkan tanda di 8 kotak menjadi gambar di HP atau laptop, beri judul, lalu unduh lembarnya. Lengkap dengan arti tiap kotak dan tips.",
            "jenis": "alat", "alat": alat, "isi": isi}


def h_simulasi(akar):
    peng = kartu("Paket simulasi", [("jenis-sim", "singkat", "Singkat", "6 bagian, sekitar 13 menit"), ("jenis-sim", "lengkap", "Lengkap", "9 bagian, sekitar 37 menit")], "singkat")
    alat = ruang("simulasi", "Simulasi psikotes kerja lengkap", "Beberapa bagian berurutan seperti sesi psikotes sungguhan: angka, kata, logika, gambar, ruang, hafalan, ketelitian, dan Kraepelin. Di akhir ada skor, hasil tiap bagian, dan pembahasan.",
                 ["Kerjakan semua bagian secara berurutan. Setiap bagian punya batas waktu sendiri.",
                  "Di antara bagian ada jeda. Waktu bagian berikutnya baru berjalan setelah kamu menekan Mulai.",
                  "Siapkan kertas buram untuk berhitung dan cari tempat yang tenang.",
                  "Di akhir, kamu mendapat skor tes kemampuan, hasil tiap bagian, saran latihan, dan pembahasan soal."], peng, suara=True)
    isi = f"""{riwayat_html()}
<section><h2>Isi simulasi</h2>
<div class="tabel-wadah"><table class="riwayat">
<thead><tr><th>Bagian</th><th>Lengkap</th><th>Singkat</th></tr></thead>
<tbody>
<tr><td><a href="{akar}deret-angka/">Deret angka</a></td><td>10 soal, 5 menit</td><td>5 soal, 3 menit</td></tr>
<tr><td><a href="{akar}hitungan-cepat/">Hitungan cepat</a></td><td>10 soal, 4 menit</td><td>5 soal, 2 menit</td></tr>
<tr><td><a href="{akar}tes-verbal/">Verbal</a></td><td>10 soal, 4 menit</td><td>5 soal, 2 menit</td></tr>
<tr><td><a href="{akar}tes-logika/">Logika</a></td><td>10 soal, 6 menit</td><td>5 soal, 3 menit</td></tr>
<tr><td><a href="{akar}tes-gambar/">Gambar</a></td><td>8 soal, 4 menit</td><td>-</td></tr>
<tr><td><a href="{akar}tes-spasial/">Ruang</a></td><td>8 soal, 5 menit</td><td>-</td></tr>
<tr><td><a href="{akar}tes-hafalan/">Hafalan</a></td><td>12 kata, 1,5 + 3 menit</td><td>-</td></tr>
<tr><td><a href="{akar}tes-ketelitian/">Ketelitian</a></td><td>2 menit</td><td>1 menit</td></tr>
<tr><td><a href="{akar}tes-kraepelin/">Kraepelin</a></td><td>10 lajur, 15 detik per lajur</td><td>6 lajur, 15 detik per lajur</td></tr>
</tbody></table></div></section>
<section><h2>Cara membaca skornya</h2>
<p>Skor tes kemampuan adalah rata-rata nilai semua bagian pilihan ganda, termasuk gambar, ruang, dan hafalan pada paket lengkap. Nilai tiap bagian adalah persentase jawaban benar. Ketelitian dan Kraepelin ditampilkan terpisah karena keduanya mengukur kecepatan dan ketepatan kerja, bukan banyaknya soal yang benar.</p>
<p>Ulangi simulasi beberapa hari sekali dan bandingkan hasilnya di riwayat. Bagian dengan nilai terendah adalah bagian yang paling perlu dilatih lewat halaman latihannya masing-masing.</p></section>
<section><h2>Pertanyaan umum</h2>{faq([
        ("Apakah simulasi ini sama dengan psikotes perusahaan?", "Susunannya dibuat mirip dengan tes yang sering dijumpai, tetapi setiap perusahaan memakai jenis tes, urutan, dan waktu yang berbeda. Gunakan simulasi ini untuk melatih ritme dan ketahanan."),
        ("Bolehkah berhenti di tengah?", "Boleh. Jeda di antara bagian bisa dipakai untuk istirahat sebentar. Bila halaman ditutup, simulasi harus diulang dari awal."),
        ("Apakah tes kepribadian dan menggambar ikut disimulasikan?", f'Tidak, karena tes itu tidak punya jawaban benar dan salah. Latihannya tersedia terpisah: <a href="{akar}tes-wartegg/">tes Wartegg</a>, <a href="{akar}tes-gambar-orang-pohon/">menggambar orang dan pohon</a>, serta <a href="{akar}tes-kepribadian/">tes kepribadian</a>.'),
    ])}</section>{CATATAN}
<section><h2>Latihan lain</h2>{daftar_tes(akar, "simulasi-psikotes/")}</section>"""
    return {"slug": "simulasi-psikotes/", "judul": "Simulasi Psikotes Kerja Online Lengkap dengan Skor Akhir | Psikotesku",
            "desk": "Simulasi psikotes kerja online gratis: angka, verbal, logika, gambar, ruang, hafalan, ketelitian, dan Kraepelin berurutan, lalu skor akhir dan pembahasan.",
            "jenis": "alat", "alat": alat, "isi": isi}


def nama_soal(daftar):
    """Nama jenis soal dari soal.js; nilainya sama dengan namanya."""
    return [("campuran", "Campuran")] + [(n, n) for n in re.findall(r"'([^']+)'", re.search(r"const " + daftar + r" = \[(.*?)\];", MODUL["soal"]).group(1))]


HALAMAN = [h_beranda, h_kraepelin, h_pauli,
           h_pg("deret", "deret-angka/", "Latihan Soal Deret Angka Psikotes dengan Pembahasan | Psikotesku", "Latihan deret angka",
                "Tebak angka berikutnya. Soal dibuat acak setiap kali latihan dan dilengkapi pembahasan polanya.",
                "Latihan soal deret angka untuk psikotes kerja: soal acak, waktu terbatas, dan pembahasan pola untuk setiap soal. Gratis tanpa daftar.",
                CARA_PG, [("paket", "10x5", "10 soal", "5 menit"), ("paket", "20x10", "20 soal", "10 menit"), ("paket", "30x15", "30 soal", "15 menit")], isi_deret, mode=nama_soal("NAMA_DERET")),
           h_pg("hitungan", "hitungan-cepat/", "Latihan Hitungan Cepat Psikotes Tanpa Kalkulator | Psikotesku", "Latihan hitungan cepat",
                "Penjumlahan, pengurangan, perkalian, pembagian, persen, dan pecahan. Kerjakan tanpa kalkulator.",
                "Latihan hitungan cepat untuk psikotes dan tes kemampuan numerik: soal acak berwaktu dengan pembahasan, tanpa kalkulator.",
                CARA_PG, [("paket", "15x5", "15 soal", "5 menit"), ("paket", "30x10", "30 soal", "10 menit")], isi_hitung, mode=nama_soal("NAMA_HITUNG")),
           h_pg("verbal", "tes-verbal/", "Latihan Tes Verbal: Sinonim, Antonim, dan Analogi | Psikotesku", "Latihan tes verbal",
                "Sinonim, antonim, analogi, kata yang tidak sekelompok, persamaan kata, dan melengkapi kalimat. Pilih jenisnya atau kerjakan campuran.",
                "Latihan tes verbal psikotes: sinonim, antonim, analogi, kelompok kata, dan melengkapi kalimat dengan waktu terbatas dan pembahasan. Gratis tanpa daftar.",
                CARA_PG, [("paket", "15x6", "15 soal", "6 menit"), ("paket", "30x12", "30 soal", "12 menit")], isi_verbal,
                mode=[("campuran", "Campuran"), ("sinonim", "Sinonim (persamaan kata)"), ("antonim", "Antonim (lawan kata)"), ("analogi", "Analogi (hubungan kata)"), ("kelompok", "Kata yang tidak sekelompok"), ("persamaan", "Persamaan dua kata"), ("kalimat", "Melengkapi kalimat")]),
           h_pg("logika", "tes-logika/", "Latihan Soal Logika Psikotes: Silogisme dan Penalaran | Psikotesku", "Latihan soal logika",
                "Silogisme, jika-maka, ingkaran, dan soal urutan. Anggap semua pernyataan benar, lalu pilih kesimpulan yang pasti benar.",
                "Latihan soal logika untuk psikotes kerja dan tes potensi: silogisme, penalaran jika-maka, ingkaran, dan soal urutan, soal acak dengan pembahasan.",
                CARA_PG, [("paket", "10x6", "10 soal", "6 menit"), ("paket", "20x12", "20 soal", "12 menit")], isi_logika,
                mode=[("campuran", "Campuran"), ("silogisme", "Silogisme (semua, sebagian, tidak ada)"), ("implikasi", "Jika-maka, atau, dan ingkaran"), ("urutan", "Urutan dan posisi")]),
           h_wartegg, h_simulasi, h_ketelitian,
           *buat_halaman_tes(globals()), *buat_halaman_tes2(globals()), *buat_halaman_tes3(globals()), *buat_halaman_tes4(globals()), h_tips, h_tentang, h_privasi]


def kaki(akar):
    tes = "".join(f'<li><a href="{akar}{s}">{n}</a></li>' for s, n, *_ in TES if s not in {k[0] for k in KEPRIBADIAN})
    lain = "".join(f'<li><a href="{akar}{s}">{n}</a></li>' for s, n in [("program-latihan/", "Program latihan harian"), ("tes-kepribadian/", "Tes kepribadian")] + [(k[0], k[1]) for k in KEPRIBADIAN] + [("tips-psikotes/", "Tips psikotes"), ("tentang/", "Tentang"), ("privasi/", "Privasi")])
    sdr = "".join(f'<li><a href="{u}" target="_blank" rel="noopener">{n}: {d[0].lower() + d[1:]}</a></li>' for u, n, d in SAUDARA)
    return f"""
<footer class="kaki"><div class="kaki-dalam">
<div><h2>Latihan</h2><ul>{tes}</ul></div><div><h2>Kepribadian dan lainnya</h2><ul>{lain}</ul></div><div><h2>Alat lain</h2><ul>{sdr}</ul></div>
<div><h2>Dukung</h2><p>Gratis, tanpa iklan, dan hasil latihanmu tetap di perangkatmu.</p><p><a href="{SAWERIA}" target="_blank" rel="noopener">Dukung di Saweria</a></p></div>
</div><p class="pembuat" style="margin:0;padding:6px 20px 26px;text-align:center;font-size:.92em">Bagian dari <a href="https://urusanku.id/">Urusanku</a>. <span style="white-space:nowrap">Created by <b>Rahmat Ridhatullah</b></span></p></footer>"""


def ld(h, url):
    d = [{"@context": "https://schema.org", "@type": "WebApplication" if h["jenis"] == "alat" else "WebSite" if h["jenis"] == "situs" else "WebPage",
          "name": h["judul"].split(" | ")[0].split(": ")[0], "url": url, "description": h["desk"], "inLanguage": "id"}]
    if h["jenis"] == "alat":
        d[0].update({"applicationCategory": "EducationalApplication", "operatingSystem": "Web, Android, iOS", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "IDR"}, "isAccessibleForFree": True})
    if h["slug"]:
        d.append({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Psikotesku", "item": SITUS},
            {"@type": "ListItem", "position": 2, "name": h["judul"].split(" | ")[0].split(": ")[0], "item": url}]})
    return json.dumps(d if len(d) > 1 else d[0], ensure_ascii=False)


def halaman(fn):
    akar = "../" * fn("")["slug"].count("/")
    h = fn(akar)
    url = SITUS + h["slug"]
    nav = "".join(f'<a href="{akar or "./" if s[0] == "#" else akar}{s}"{" aria-current=\"page\"" if s == h["slug"] else ""}>{n}</a>' for s, n in NAV)
    cfg = json.dumps({"sw": f"{akar}sw.js", "saweria": SAWERIA, "akar": akar})
    return h["slug"], f"""<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(h["judul"])}</title>
<meta name="description" content="{html.escape(h["desk"])}">
<link rel="canonical" href="{url}">
<meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#16181B" media="(prefers-color-scheme: dark)">
<link rel="icon" href="{akar}assets/img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="{akar}assets/img/ikon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="{akar}assets/img/ikon-180.png">
<link rel="manifest" href="{akar}manifest.webmanifest">
<link rel="preload" href="{akar}assets/fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{akar}assets/css/style.css?v={V['css']}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Psikotesku">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="{html.escape(h["judul"].split(" | ")[0])}">
<meta property="og:description" content="{html.escape(h["desk"])}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITUS}assets/img/{"og-sekelas.jpg" if "latihan-sekelas" in url else "og.png"}?v={OG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{ld(h, url)}</script>
</head>
<body{f' class="{h["badan"]}"' if h.get("badan") else ''}>
<a class="lewati" href="#isi-utama">Langsung ke isi</a>
<header class="kepala-situs"><a class="merek" href="{akar}">{LOGO}<span>Psikotesku</span></a><nav class="navigasi" aria-label="Menu utama">{nav}</nav><a class="tombol-program" href="{akar}program-latihan/">Program latihan</a></header>
<main id="isi-utama">
{h["alat"]}
<div class="isi di-luar-tes">
{h["isi"]}
<section><h2>Alat gratis lainnya</h2>{saudara_html()}</section>
</div>
</main>
{kaki(akar)}
<script type="application/json" id="cfg">{cfg}</script>
<script type="module" src="{akar}assets/js/app.js?v={V['app']}"></script>
</body>
</html>
"""


INTI_JS = {"acak", "riwayat", "grafik", "soal", "logika", "koran", "pilihan", "bagikan", "ajakan", "app", "analisis", "hasilkoran", "tujuan", "program", "t-program", "beranda"}


def bangun():
    slugs = []
    for fn in HALAMAN:
        slug, isi = halaman(fn)
        tulis(slug + "index.html", isi)
        slugs.append(slug)
    a = "/psikotesku/"
    tulis("404.html", f"""<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Halaman tidak ditemukan | Psikotesku</title><meta name="robots" content="noindex"><link rel="icon" href="{a}assets/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{a}assets/css/style.css?v={V['css']}"></head><body><header class="kepala-situs"><a class="merek" href="{a}">{LOGO}<span>Psikotesku</span></a></header>
<main class="isi" style="padding-top:56px"><h1>Halaman ini tidak ada</h1><p class="lede">Mungkin tautannya salah ketik atau halamannya sudah dipindah.</p>
<p><a class="tombol tombol-utama" href="{a}">Lihat semua latihan</a></p></main></body></html>
""")
    tulis("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          "".join(f"  <url><loc>{SITUS}{s}</loc><lastmod>{HARI_INI}</lastmod></url>\n" for s in slugs) + "</urlset>\n")
    tulis("robots.txt", f"User-agent: *\nAllow: /\n\nSitemap: {SITUS}sitemap.xml\n")
    tulis("manifest.webmanifest", json.dumps({
        "name": "Psikotesku: latihan psikotes kerja", "short_name": "Psikotesku", "lang": "id",
        "description": "Program latihan harian sampai hari tes, Kraepelin, deret angka, tes gambar, dan simulasi sesuai lamaran.", "start_url": "./", "scope": "./", "display": "standalone",
        "background_color": "#FFFFFF", "theme_color": "#22252A",
        "icons": [{"src": "assets/img/ikon-192.png", "sizes": "192x192", "type": "image/png"}, {"src": "assets/img/ikon-512.png", "sizes": "512x512", "type": "image/png"},
                  {"src": "assets/img/ikon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}, ensure_ascii=False, indent=2))
    inti = ["./", f"assets/css/style.css?v={V['css']}", "assets/img/favicon.svg", "manifest.webmanifest"] + [f"assets/js/{n}.js?v={V[n]}" for n in URUT if n in INTI_JS] + \
        [f"assets/fonts/{f}" for f in sorted(os.listdir(os.path.join(AKAR, "assets/fonts")))]
    tulis("sw.js", baca("_src/sw.template.js").replace("__VERSI__", VERSI).replace("__INTI__", json.dumps(inti)))
    print(f"{len(slugs)} halaman, versi {VERSI}")


if __name__ == "__main__":
    bangun()
