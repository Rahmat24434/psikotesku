// Simulasi psikotes kerja: beberapa bagian berurutan seperti sesi tes sungguhan,
// lalu satu ringkasan dengan skor akhir dan saran latihan. Dipakai juga untuk latihan tes IST dan latihan tes IQ.
import { acak, el, angka, waktu } from './acak.js?v=829d08ebc1';
import { tesPilihan, hasilPilihan, tesTeliti } from './pilihan.js?v=f9f0f96c9c';
import { papanKoran, ringkas } from './koran.js?v=16b3b5f44d';
import { grafikGaris, pasangKerja } from './grafik.js?v=e5334f6472';
import { bacaKerja } from './analisis.js?v=93e3cd97c5';
import { soalMekanik } from './mekanik.js?v=820f3bf0c0';
import { soalKasir, soalArsip, soalExcel, soalBank } from './kerja.js?v=d34dc7124d';
import { tesInput, ringkasInput } from './ketik.js?v=f161b811db';
import { soalGambar } from './figur.js?v=d77a97dedf';
import { soalRuang } from './ruang.js?v=f805696d0c';
import { soalKalimat, soalKelompok, soalPersamaan } from './kata.js?v=2f6fc47f0f';
import { soalNumerik, soalCerita } from './cerita.js?v=17b57dd6d6';
import { tesCermat, ringkasCermat } from './cermat.js?v=b9b5ec51e2';
import { susunSituasi, rekapSituasi } from './situasi.js?v=2d8bd30377';
import { layarHafal } from './hafal.js?v=d733076dd8';

const B = {
  deret: { jenis: 'pg', tes: 'deret', nama: 'Deret angka', link: 'deret-angka/', cara: 'Tentukan angka berikutnya dari pola bilangan.' },
  hitungan: { jenis: 'pg', tes: 'hitungan', nama: 'Hitungan cepat', link: 'hitungan-cepat/', cara: 'Hitung tanpa kalkulator. Kertas buram boleh dipakai.' },
  cerita: { jenis: 'pg', buat: soalNumerik, nama: 'Soal cerita dan tabel', link: 'soal-cerita/', cara: 'Ubah cerita atau tabel menjadi hitungan, lalu pilih hasilnya.' },
  verbal: { jenis: 'pg', tes: 'verbal', nama: 'Verbal', link: 'tes-verbal/', cara: 'Sinonim, antonim, dan analogi kata.' },
  logika: { jenis: 'pg', tes: 'logika', nama: 'Logika', link: 'tes-logika/', cara: 'Anggap semua pernyataan benar, lalu pilih kesimpulan yang pasti benar.' },
  gambar: { jenis: 'pg', buat: soalGambar, nama: 'Gambar', link: 'tes-gambar/', cara: 'Cari aturan pada gambar, lalu pilih gambar yang tepat.' },
  ruang: { jenis: 'pg', buat: soalRuang, nama: 'Ruang', link: 'tes-spasial/', cara: 'Bayangkan bangun diputar, dilipat, atau disusun.' },
  hafal: { jenis: 'hafal', nama: 'Hafalan', link: 'tes-hafalan/', cara: 'Hafalkan daftar kata dan kelompoknya, lalu jawab pertanyaannya.' },
  teliti: { jenis: 'teliti', nama: 'Ketelitian', link: 'tes-ketelitian/', cara: 'Ketuk Sama bila dua tulisan persis sama, Beda bila ada yang berbeda.' },
  cermat: { jenis: 'cermat', nama: 'Kecermatan', link: 'tes-kecermatan/', cara: 'Lihat lima lambang kunci di atas, lalu tekan huruf di bawah lambang yang tidak ada di soal. Kunci berganti di setiap kolom.' },
  bumn: { jenis: 'siap', bank: 'bumn', nama: 'Situasi AKHLAK', link: 'tes-akhlak-bumn/', cara: 'Baca keadaannya, lalu pilih tindakan yang paling tepat.' },
  berkendara: { jenis: 'siap', bank: 'berkendara', nama: 'Sikap berkendara', link: 'psikotes-sim/', cara: 'Baca keadaan di jalan, lalu pilih tindakan yang paling aman.' },
  mekanik: { jenis: 'pg', buat: soalMekanik, nama: 'Mekanik', link: 'tes-mekanik/', cara: 'Perhatikan gambar, lalu pilih arah putar, gaya, atau akibat yang benar.' },
  kasir: { jenis: 'pg', buat: soalKasir, nama: 'Hitungan kasir', link: 'soal-hitungan-kasir/', cara: 'Hitung kembalian, diskon, dan selisih kas tanpa kalkulator.' },
  arsip: { jenis: 'pg', buat: soalArsip, nama: 'Mengarsip', link: 'tes-mengarsip/', cara: 'Urutkan nama, tanggal, dan nomor surat seperti menyimpan berkas.' },
  excel: { jenis: 'pg', buat: soalExcel, nama: 'Excel', link: 'soal-excel/', cara: 'Baca tabelnya, lalu tentukan hasil atau rumus yang benar.' },
  hitungbank: { jenis: 'pg', buat: soalBank, nama: 'Hitungan bank', link: 'soal-hitungan-bank/', cara: 'Bunga, kurs, angsuran, dan mutasi rekening. Kertas buram boleh dipakai.' },
  sitpabrik: { jenis: 'siap', bank: 'pabrik', nama: 'Situasi di pabrik', link: 'psikotes-operator-pabrik/', cara: 'Baca keadaannya, lalu pilih tindakan yang paling tepat dan aman.' },
  sitbank: { jenis: 'siap', bank: 'perbankan', nama: 'Situasi di bank', link: 'psikotes-bank/', cara: 'Baca keadaannya, lalu pilih tindakan yang paling tepat.' },
  sitritel: { jenis: 'siap', bank: 'toko', nama: 'Situasi di toko', link: 'psikotes-kasir-pramuniaga/', cara: 'Baca keadaannya, lalu pilih tindakan yang paling tepat.' },
  sitadmin: { jenis: 'siap', bank: 'kantor', nama: 'Situasi di kantor', link: 'psikotes-admin/', cara: 'Baca keadaannya, lalu pilih tindakan yang paling tepat.' },
  ketik: { jenis: 'ketik', nama: 'Input data', link: 'tes-input-data/', cara: 'Ketik ulang data persis seperti aslinya. Tekan Enter untuk pindah kolom.' },
  pauli: { jenis: 'koran', macam: 'pauli', nama: 'Pauli', link: 'tes-pauli/', cara: 'Jumlahkan dua angka berdekatan dari atas ke bawah dan ketuk angka terakhir hasilnya. Teruskan sampai waktunya habis.' },
  koran: { jenis: 'koran', nama: 'Kraepelin', link: 'tes-kraepelin/', cara: 'Jumlahkan dua angka berdekatan dari bawah ke atas dan ketuk angka terakhir hasilnya. Lajur berganti otomatis.' },
};
const pg = (k, jumlah, menit, lain = {}) => ({ ...B[k], jumlah, menit, ...lain }), hafal = (nKelompok, nKata, detik, menit, lain = {}) => ({ ...B.hafal, nKelompok, nKata, detikHafal: detik, menit, jumlah: nKelompok * nKata, ...lain });
const teliti = (menit) => ({ ...B.teliti, menit }), koran = (lajur, detik) => ({ ...B.koran, lajur, detik }), cermat = (kolom, detik, soal = 'campuran') => ({ ...B.cermat, kolom, detik, soal });
const pauli = (menit, jeda) => ({ ...B.pauli, lajur: Math.round((menit * 60) / jeda), detik: jeda }), ketik = (menit, data = 'pelanggan') => ({ ...B.ketik, menit, data });
const siap = (k, jumlah, menit) => ({ ...B[k], jumlah, menit }), cfit = (mode, nama, jumlah, menit) => pg('gambar', jumlah, menit, { mode, nama });
// Sembilan subtes gaya IST. jumlah dan menit: [penuh, setengah, singkat]
const IST = [
  ['SE', 'Melengkapi kalimat', soalKalimat, '', [20, 10, 5], [6, 3, 1.5], 'tes-verbal/', 'Pilih kata yang melengkapi kalimat.'],
  ['WA', 'Kata yang tidak sekelompok', soalKelompok, '', [20, 10, 5], [6, 3, 1.5], 'tes-verbal/', 'Empat kata sekelompok, satu tidak. Cari yang tidak.'],
  ['AN', 'Hubungan kata', null, 'analogi', [20, 10, 5], [7, 3.5, 2], 'tes-verbal/', 'Cari kata yang hubungannya sama dengan pasangan pertama.'],
  ['GE', 'Persamaan dua kata', soalPersamaan, '', [16, 8, 5], [8, 4, 2], 'tes-verbal/', 'Cari kata yang mencakup kedua kata.'],
  ['RA', 'Hitungan soal cerita', (r) => soalCerita(r), '', [20, 10, 5], [10, 5, 3], 'soal-cerita/', 'Hitung jawabannya. Kertas buram boleh dipakai.'],
  ['ZR', 'Deret angka', null, 'deret', [20, 10, 5], [10, 5, 3], 'deret-angka/', 'Cari angka yang melanjutkan deret.'],
  ['FA', 'Potongan bangun', soalRuang, 'potongan', [20, 10, 5], [7, 3.5, 2], 'tes-spasial/', 'Bayangkan potongan disusun, lalu pilih bangun yang terbentuk.'],
  ['WU', 'Kubus', soalRuang, 'kubus', [20, 10, 5], [9, 4.5, 2.5], 'tes-spasial/', 'Kubus diputar atau digulingkan. Cari kubus yang sama.'],
];
const paketIst = (i) => [...IST.map(([kode, nama, buat, mode, n, m, link, cara]) => ({ jenis: 'pg', kode, nama: `${kode}: ${nama.toLowerCase()}`, tes: mode === 'analogi' ? 'verbal' : mode === 'deret' ? 'deret' : undefined, buat: buat || undefined, mode: mode || 'campuran', jumlah: n[i], menit: m[i], link, cara })),
  hafal(...[[5, 4, 180, 6], [4, 3, 90, 3.5], [4, 2, 60, 1.5]][i], { kode: 'ME', nama: 'ME: hafalan kata' })];

export const PAKET = {
  lengkap: [pg('deret', 10, 5), pg('hitungan', 10, 4), pg('verbal', 10, 4), pg('logika', 10, 6), pg('gambar', 8, 4), pg('ruang', 8, 5), hafal(4, 3, 90, 3), teliti(2), koran(10, 15)],
  singkat: [pg('deret', 5, 3), pg('hitungan', 5, 2), pg('verbal', 5, 2), pg('logika', 5, 3), teliti(1), koran(6, 15)],
  'ist-penuh': paketIst(0), 'ist-setengah': paketIst(1), 'ist-singkat': paketIst(2),
  'iq-lengkap': [pg('gambar', 12, 6), pg('deret', 8, 5), pg('verbal', 8, 3), pg('logika', 6, 4), pg('ruang', 6, 4)],
  'iq-singkat': [pg('gambar', 6, 3), pg('deret', 4, 2.5), pg('verbal', 4, 1.5), pg('logika', 3, 2), pg('ruang', 3, 2)],
  'cfit-penuh': [cfit('deret', 'Deret gambar', 13, 3), cfit('beda', 'Gambar yang berbeda', 14, 4), cfit('matriks', 'Matriks', 13, 3), cfit('topologi', 'Letak titik', 10, 2.5)],
  'cfit-longgar': [cfit('deret', 'Deret gambar', 13, 6), cfit('beda', 'Gambar yang berbeda', 14, 8), cfit('matriks', 'Matriks', 13, 6), cfit('topologi', 'Letak titik', 10, 5)],
  'cfit-singkat': [cfit('deret', 'Deret gambar', 6, 1.5), cfit('beda', 'Gambar yang berbeda', 6, 2), cfit('matriks', 'Matriks', 6, 1.5), cfit('topologi', 'Letak titik', 5, 1.5)],
  'tpa-penuh': [pg('verbal', 25, 12), pg('deret', 10, 8), pg('hitungan', 10, 7), pg('cerita', 10, 11), pg('logika', 15, 14), pg('gambar', 10, 7)],
  'tpa-setengah': [pg('verbal', 12, 6), pg('deret', 5, 4), pg('hitungan', 5, 3.5), pg('cerita', 5, 5.5), pg('logika', 8, 7), pg('gambar', 5, 3.5)],
  'tpa-singkat': [pg('verbal', 6, 3), pg('deret', 3, 2.5), pg('hitungan', 3, 2), pg('cerita', 3, 3.5), pg('logika', 4, 4), pg('gambar', 3, 2)],
  'polri-lengkap': [cermat(10, 60), pg('verbal', 10, 4), pg('hitungan', 10, 5), pg('deret', 10, 6), pg('logika', 10, 7), pg('gambar', 10, 5)],
  'polri-singkat': [cermat(3, 60), pg('verbal', 5, 2), pg('hitungan', 5, 2.5), pg('deret', 5, 3), pg('logika', 5, 3.5), pg('gambar', 5, 2.5)],
  'sim-lengkap': [siap('berkendara', 20, 12), cermat(3, 60, 'angka'), teliti(2), pg('gambar', 6, 4)],
  'sim-singkat': [siap('berkendara', 10, 6), cermat(2, 45, 'angka'), teliti(1)],
  'pabrik-singkat': [pg('hitungan', 5, 2.5), teliti(1), pg('mekanik', 5, 3), siap('sitpabrik', 4, 2.5), koran(15, 20)],
  'pabrik-lengkap': [pg('hitungan', 10, 5), pg('deret', 10, 5), teliti(3), pg('gambar', 8, 4), pg('mekanik', 10, 6), siap('sitpabrik', 8, 5), koran(40, 20)],
  'pabrik-situasi': [siap('sitpabrik', 8, 5)],
  'bank-singkat': [pg('verbal', 6, 2.5), pg('hitungbank', 5, 3.5), pg('logika', 5, 3), siap('sitbank', 5, 3), koran(20, 15)],
  'bank-lengkap': [pg('verbal', 12, 5), pg('hitungbank', 10, 7), pg('deret', 10, 5), pg('logika', 10, 6), pg('gambar', 6, 3), teliti(2), siap('sitbank', 10, 6), koran(50, 15)],
  'bank-situasi': [siap('sitbank', 8, 5)],
  'ritel-singkat': [pg('kasir', 5, 3), pg('logika', 5, 3), teliti(1), siap('sitritel', 5, 3), pauli(3, 20)],
  'ritel-lengkap': [pg('kasir', 12, 7), pg('logika', 10, 6), pg('deret', 8, 4), teliti(2), siap('sitritel', 10, 6), pauli(10, 60)],
  'ritel-situasi': [siap('sitritel', 8, 5)],
  'admin-singkat': [pg('arsip', 5, 3), pg('excel', 5, 3), teliti(1), siap('sitadmin', 5, 3), koran(20, 15)],
  'admin-lengkap': [pg('arsip', 10, 6), pg('excel', 10, 6), teliti(3), ketik(3), pg('hitungan', 10, 5), pg('verbal', 10, 4), siap('sitadmin', 10, 6), koran(30, 15)],
  'admin-situasi': [siap('sitadmin', 8, 5)],
  'bumn-harian': [siap('bumn', 10, 6)],
  'bumn-situasi': [siap('bumn', 25, 15)],
  'bumn-lengkap': [siap('bumn', 25, 15), pg('verbal', 10, 4), pg('hitungan', 10, 5), pg('deret', 10, 6), pg('logika', 10, 7), pg('gambar', 8, 4)],
  'kelas-koran': [koran(20, 15)], 'kelas-deret': [pg('deret', 10, 5)], 'kelas-hitungan': [pg('hitungan', 10, 5)], 'kelas-logika': [pg('logika', 10, 6)], 'kelas-verbal': [pg('verbal', 12, 5)], 'kelas-gambar': [pg('gambar', 10, 5)], 'kelas-teliti': [teliti(3)],
  'bumn-singkat': [siap('bumn', 12, 7), pg('verbal', 5, 2), pg('deret', 5, 3), pg('logika', 5, 3.5)],
};
const JUDUL = { ist: 'Profil latihan IST', iq: 'Hasil latihan tes IQ', cfit: 'Hasil latihan tes CFIT', tpa: 'Hasil latihan TPA', polri: 'Hasil simulasi Polri dan TNI', sim: 'Hasil latihan psikotes SIM', bumn: 'Hasil simulasi BUMN', pabrik: 'Hasil simulasi operator pabrik', bank: 'Hasil simulasi bank', ritel: 'Hasil simulasi kasir dan pramuniaga', admin: 'Hasil simulasi staf admin' };
const lamaBagian = (b) => (b.jenis === 'koran' ? (b.lajur * b.detik) / 60 : b.jenis === 'cermat' ? (b.kolom * (b.detik + 3)) / 60 : b.menit + (b.detikHafal || 0) / 60);
export const lamaPaket = (nama) => Math.round(PAKET[nama].reduce((a, b) => a + lamaBagian(b), 0));

// onBagian(i, hasil): dipanggil setiap satu bagian selesai (dipakai latihan sekelas); langsung: bagian pertama mulai tanpa menunggu tombol
export function simulasi(root, { paket = 'lengkap', suara = true, onSelesai, onBagian = null, langsung = false }) {
  const bagian = PAKET[paket] || PAKET.lengkap;
  const hasil = [];
  let aktif = null, berhenti = false;
  const mulaiSemua = performance.now();

  const keAtas = () => { const r = root.closest('.ruang-tes'); if (r) r.scrollIntoView({ block: 'start' }); };
  function jeda(i) {
    if (berhenti) return;
    keAtas();
    const b = bagian[i];
    const tombol = el('button', { type: 'button', class: 'tombol tombol-utama tombol-besar' }, i ? 'Mulai bagian ini' : 'Mulai bagian pertama');
    const urut = el('ol', { class: 'sim-urut' }, ...bagian.map((x, k) => el('li', { class: k < i ? 'beres' : k === i ? 'kini' : '' }, x.nama)));
    root.replaceChildren(el('div', { class: 'sim-jeda' },
      el('p', { class: 'kecil' }, `Bagian ${i + 1} dari ${bagian.length}`),
      el('h2', { tabindex: '-1' }, b.nama),
      el('p', {}, b.cara),
      el('p', { class: 'sim-durasi' }, b.jenis === 'pg' || b.jenis === 'siap' ? `${b.jumlah} soal, ${angka(b.menit)} menit` : b.jenis === 'cermat' ? `${b.kolom} kolom, ${b.detik} detik per kolom` : b.jenis === 'hafal' ? `Menghafal ${b.jumlah} kata, ${angka(b.detikHafal / 60)} menit, lalu ${b.jumlah} soal, ${angka(b.menit)} menit` : b.jenis === 'teliti' || b.jenis === 'ketik' ? `${angka(b.menit)} menit` : b.macam === 'pauli' ? `${angka((b.lajur * b.detik) / 60)} menit, garis setiap ${b.detik} detik` : `${b.lajur} lajur, ${b.detik} detik per lajur`),
      i ? el('p', { class: 'kecil' }, 'Tarik napas sebentar. Waktu bagian ini baru berjalan setelah tombol ditekan.') : null,
      tombol, urut));
    root.querySelector('h2').focus();
    tombol.addEventListener('click', () => jalankan(i));
  }
  function lanjut(i, h) {
    hasil.push({ ...bagian[i], h });
    if (onBagian) onBagian(i, hasil);
    if (i + 1 < bagian.length) jeda(i + 1);
    else onSelesai({ paket, hasil, durasi: (performance.now() - mulaiSemua) / 1000 });
  }
  function jalankan(i) {
    const b = bagian[i];
    keAtas();
    const wadah = el('div');
    // papan Kraepelin memakai satu layar penuh, jadi labelnya cukup di bagian lain
    if (b.jenis === 'koran') root.replaceChildren(wadah);
    else root.replaceChildren(el('p', { class: 'sim-label' }, `Bagian ${i + 1} dari ${bagian.length}: ${b.nama}`), wadah);
    if (b.jenis === 'pg') aktif = tesPilihan(wadah, { tes: b.tes, buat: b.buat, jumlah: b.jumlah, menit: b.menit, mode: b.mode || 'campuran', onSelesai: (h) => lanjut(i, h) });
    else if (b.jenis === 'hafal') aktif = layarHafal(wadah, { detik: b.detikHafal, nKelompok: b.nKelompok, nKata: b.nKata, lanjut: (siap) => { keAtas(); aktif = tesPilihan(wadah, { siap, menit: b.menit, onSelesai: (h) => lanjut(i, h) }); } });
    else if (b.jenis === 'siap') aktif = tesPilihan(wadah, { siap: susunSituasi(acak(), b.bank, b.jumlah), menit: b.menit, onSelesai: (h) => lanjut(i, h) });
    else if (b.jenis === 'cermat') aktif = tesCermat(wadah, { jenis: b.soal, kolom: b.kolom, detik: b.detik, suara, onSelesai: (h) => lanjut(i, h) });
    else if (b.jenis === 'teliti') aktif = tesTeliti(wadah, { menit: b.menit, onSelesai: (h) => lanjut(i, h) });
    else if (b.jenis === 'ketik') aktif = tesInput(wadah, { jenis: b.data, menit: b.menit, onSelesai: (h) => lanjut(i, h) });
    else {
      const p = papanKoran(wadah, { jenis: b.macam || 'kraepelin', onSelesai: (h) => { p.lepas(); lanjut(i, h); } });
      aktif = p;
      if (b.macam === 'pauli') p.mulai({ jumlahInterval: b.lajur, interval: b.detik, suara });
      else p.mulai({ jumlahLajur: b.lajur, detik: b.detik, suara });
    }
  }
  if (langsung) jalankan(0); else jeda(0);
  return { akhiri: () => { berhenti = true; if (aktif && aktif.akhiri) aktif.akhiri(); } };
}

// Nilai 0-100 per bagian. Bagian kemampuan (pilihan ganda) membentuk skor akhir;
// ketelitian dan Kraepelin ditampilkan terpisah karena mengukur kecepatan kerja.
const ganda = (x) => x.jenis === 'pg' || x.jenis === 'hafal' || x.jenis === 'siap';
function nilaiBagian(x) {
  if (ganda(x)) return Math.round((x.h.benar / x.h.jumlah) * 100);
  return null;
}

export const kunciBagian = (x) => x.kode || x.nama;
// nilai 0 sampai 100 semua bagian, termasuk ketepatan bagian kecepatan, untuk dibandingkan antar sesi
export function nilaiSemua(hasil) {
  const o = {};
  for (const x of hasil) {
    if (ganda(x)) o[kunciBagian(x)] = nilaiBagian(x);
    else if (x.jenis === 'cermat') { const c = ringkasCermat(x.h); o[kunciBagian(x)] = Math.round(c.tepat || 0); }
    else if (x.jenis === 'teliti') { const t = x.h.benar + x.h.salah; o[kunciBagian(x)] = t ? Math.round((x.h.benar / t) * 100) : 0; }
    else if (x.jenis === 'ketik') o[kunciBagian(x)] = Math.round(ringkasInput(x.h).tepat);
    else o[kunciBagian(x)] = Math.round(ringkas(x.h.interval).ketelitian);
  }
  return o;
}

export function hasilSimulasi(wadah, { paket, hasil, durasi }, { akar = '', lalu = null } = {}) {
  const macam = paket.split('-')[0], pg = hasil.filter(ganda), pendek = (x) => (x.kode ? x.nama.split(': ')[1] : /AKHLAK|Excel/.test(x.nama) ? x.nama : x.nama.toLowerCase());
  const skor = pg.length ? Math.round(pg.reduce((a, x) => a + nilaiBagian(x), 0) / pg.length) : 0;
  const benar = pg.reduce((a, x) => a + x.h.benar, 0), jumlah = pg.reduce((a, x) => a + x.h.jumlah, 0);
  const teliti = hasil.find((x) => x.jenis === 'teliti');
  const koran = hasil.find((x) => x.jenis === 'koran'), ketikan = hasil.find((x) => x.jenis === 'ketik'), kt = ketikan ? ringkasInput(ketikan.h) : null;
  const kr = koran ? ringkas(koran.h.interval) : null, satuan = koran && koran.macam === 'pauli' ? 'garis' : 'lajur', bk = kr && kr.n ? bacaKerja({ jml: kr.jml, salah: kr.salah, detik: koran.detik }) : null, bagianCermat = hasil.find((x) => x.jenis === 'cermat'), cm = bagianCermat ? ringkasCermat(bagianCermat.h) : null, sit = hasil.find((x) => x.jenis === 'siap');
  const tl = teliti ? (() => { const t = teliti.h.benar + teliti.h.salah; return { t, akurasi: t ? (teliti.h.benar / t) * 100 : 0, permenit: teliti.h.menit > 0 ? t / teliti.h.menit : 0 }; })() : null;
  const urut = pg.slice().sort((a, b) => nilaiBagian(a) - nilaiBagian(b)), lemah = urut[0], kuat = urut[urut.length - 1], semua = nilaiSemua(hasil), L = lalu && lalu.bagian ? lalu.bagian : null;
  const saran = [];
  if (lemah && nilaiBagian(lemah) < 80) saran.push(el('li', {}, `Latih ${pendek(lemah)} beberapa kali sampai nilainya stabil di atas 80. `, el('a', { href: akar + lemah.link }, `Buka latihan ${pendek(lemah)}`), '.'));
  if (tl && tl.akurasi < 90) saran.push(el('li', {}, 'Ketelitianmu masih di bawah 90%. Perlambat sedikit dan bandingkan tulisan per kelompok tiga sampai empat karakter.'));
  if (bk && bk.turun) saran.push(el('li', {}, `Di bagian ${koran.nama}, kecepatanmu turun ${angka(bk.turun.persen, 0)}% mulai ${satuan} ${bk.turun.mulai + 1}. Latih ketahanan dengan sesi yang lebih panjang. `, el('a', { href: akar + koran.link }, `Buka ${koran.nama}`), '.'));
  else if (kr && kr.n >= 4 && kr.tren < -10) saran.push(el('li', {}, `Jumlah jawaban ${koran.nama} menurun di ${satuan} akhir. Latih ketahanan dengan sesi yang lebih panjang.`));
  if (kt && kt.baris && kt.tepat < 95) saran.push(el('li', {}, `Ketelitian input datamu ${angka(kt.tepat)}%. Untuk pekerjaan admin, kejar 98% dulu baru percepat.`));
  if (cm && cm.total && cm.tepat < 90) saran.push(el('li', {}, `Ketelitian kecermatanmu ${angka(cm.tepat)}%. Pelankan sedikit sampai di atas 95%, lalu naikkan kecepatan.`));
  if (cm && cm.n >= 4 && cm.tren < -8) saran.push(el('li', {}, 'Hasil kecermatanmu turun di kolom akhir. Tambah jumlah kolom saat berlatih supaya lebih tahan.'));
  if (sit) { const [a, b, n] = rekapSituasi(sit.h)[0] || []; if (a && b < n) saran.push(el('li', {}, `Pada soal situasi, bagian ${a.toLowerCase()} paling banyak salah (${n - b} dari ${n}). Baca lagi alasannya di pembahasan.`)); }
  const kosong = pg.reduce((a, x) => a + x.h.jawab.filter((j) => j == null).length, 0);
  if (kosong) saran.push(el('li', {}, `${kosong} soal tidak terjawab. Pada tes yang tidak mengurangi nilai untuk jawaban salah, isi semua soal sebelum waktu habis.`));
  if (!saran.length) saran.push(el('li', {}, 'Hasilmu merata dan baik. Ulangi simulasi lengkap beberapa hari sekali untuk menjaga ritme.'));

  const bahas = el('div', { class: 'sim-bahas' }, ...pg.map((x) => {
    const d = el('details', {}, el('summary', {}, `${x.kode ? pendek(x).replace(/^./, (c) => c.toUpperCase()) : x.nama}: ${x.h.benar} dari ${x.h.jumlah} benar`));
    const isi = el('div');
    hasilPilihan(isi, x.h, { hanyaBahas: true });
    d.append(isi);
    return d;
  }));
  const iq = macam === 'iq' || macam === 'cfit', satu = pg.length === 1 && hasil.length === 1;
  // latihan sekelas bisa berisi satu bagian saja, termasuk bagian kecepatan yang tidak punya pilihan ganda
  const kelas = macam === 'kelas', cepat = pg.length ? null : kr ? [angka(kr.rata), `Jawaban per ${satuan}`, `Ketepatan ${angka(kr.ketelitian)}%. Waktu total ${waktu(durasi)}.`] : tl ? [`${angka(tl.akurasi, 0)}%`, 'Ketepatan', `${angka(tl.permenit)} pasangan per menit. Waktu total ${waktu(durasi)}.`] : null;
  const judul = kelas ? `Hasil ${/Kraepelin|Pauli/.test(hasil[0].nama) ? hasil[0].nama : hasil[0].nama.toLowerCase()}` : satu ? (skor >= 80 ? 'Pilihanmu sudah tepat di sebagian besar keadaan' : 'Baca lagi alasan di keadaan yang salah') : iq || !lemah ? JUDUL[macam] || 'Hasil simulasi' : nilaiBagian(lemah) >= 80 ? 'Semua bagian sudah di atas 80' : `Yang perlu dilatih: ${pendek(lemah)}`;
  const dn = lalu && Number.isFinite(lalu.nilai) ? skor - lalu.nilai : null;
  const baris = hasil.map((x) => {
    const k = kunciBagian(x), v = semua[k], v0 = L && Number.isFinite(L[k]) ? L[k] : null; let ket;
    if (ganda(x)) ket = `${x.h.benar}/${x.h.jumlah} benar`;
    else if (x.jenis === 'cermat') ket = `rata-rata ${angka(cm.rata)} benar per kolom, ${cm.salah} salah`;
    else if (x.jenis === 'teliti') ket = `tepat ${angka(tl.akurasi)}%, ${angka(tl.permenit)} pasangan per menit`;
    else if (x.jenis === 'ketik') ket = `tepat ${angka(kt.tepat)}%, ${kt.kpm} ketukan per menit`;
    else ket = `tepat ${angka(kr.ketelitian)}%, rata-rata ${angka(kr.rata)} per ${satuan}`;
    const d = v0 == null ? null : v - v0;
    return el('li', { class: 'nb' + (x === lemah && v < 80 && pg.length > 1 ? ' lemah' : '') }, el('a', { class: 'nb-nama', href: akar + x.link }, x.kode ? `${x.kode} ${pendek(x)}` : x.nama), el('span', { class: 'nb-angka' }, String(v)),
      el('span', { class: 'nb-isi', 'aria-hidden': 'true' }, el('i', { style: `width:${Math.max(1.5, v)}%` }), v0 == null ? null : el('u', { style: `left:${v0}%` })),
      el('span', { class: 'nb-ket' }, ket, d ? el('span', { class: 'beda' + (d > 0 ? ' baik' : ' kurang') }, ` ${d > 0 ? 'naik' : 'turun'} ${Math.abs(d)}`) : null));
  });
  const grafik = (kr && kr.n > 1) || (cm && cm.n > 2) ? el('div', { class: 'kerja-wadah' }) : null;
  wadah.replaceChildren(...[
    el('h2', { tabindex: '-1', id: 'judul-hasil', class: 'judul-baca' }, judul),
    cepat ? el('div', { class: 'sim-skor' }, el('p', { class: 'sim-angka' }, cepat[0]), el('div', {}, el('p', { class: 'sim-nama' }, cepat[1]), el('p', { class: 'kecil' }, cepat[2]))) :
    el('div', { class: 'sim-skor' }, el('p', { class: 'sim-angka' }, String(skor)), el('div', {}, el('p', { class: 'sim-nama' }, iq ? 'Soal benar, dari 100' : macam === 'sim' ? 'Nilai soal pilihan ganda' : kelas ? 'Nilai dari 100' : satu ? 'Nilai soal situasi' : 'Skor tes kemampuan', dn == null ? null : el('span', { class: 'beda' + (dn > 0 ? ' baik' : dn < 0 ? ' kurang' : '') }, dn ? ` ${dn > 0 ? 'naik' : 'turun'} ${Math.abs(dn)} dari sesi lalu` : ' sama dengan sesi lalu')), el('p', { class: 'kecil' }, `${benar} dari ${jumlah} soal benar${pg.length > 1 ? ` di ${pg.length} bagian pilihan ganda` : ''}. Waktu total ${waktu(durasi)}.${kuat && lemah && kuat !== lemah ? ` Bagian terkuatmu: ${pendek(kuat)} (${nilaiBagian(kuat)}).` : ''}`))),
    satu || cepat ? null : el('ul', { class: 'nilai-bagian' }, ...baris),
    satu || cepat ? null : el('p', { class: 'kecil' }, `Nilai pilihan ganda adalah persentase jawaban benar.${kr || tl || cm || kt ? ' Untuk bagian kecepatan, angkanya ketepatan jawabanmu dan tidak ikut dihitung di skor.' : ''}${L ? ' Garis tegak kecil: nilaimu di sesi lalu.' : ''}`),
    iq ? el('p', { class: 'catatan' }, 'Angka ini persentase jawaban benar, bukan skor IQ. Skor IQ resmi hanya bisa dihitung dari alat tes yang dibakukan, dengan membandingkan hasilmu terhadap ribuan orang seumurmu, dan disampaikan oleh psikolog.') : null,
    grafik ? el('h3', {}, kr && kr.n > 1 ? `Lembar ${koran.nama}` : 'Kecermatan per kolom') : null, grafik,
    saran.length ? el('h3', {}, 'Saran latihan') : null,
    saran.length ? el('ul', { class: 'catatan-hasil' }, ...saran) : null,
    pg.length ? el('h3', {}, 'Pembahasan soal') : null,
    !pg.length ? null : satu ? (() => { const d = el('div'); hasilPilihan(d, pg[0].h, { hanyaBahas: true }); return d; })() : bahas,
    el('p', { class: 'kecil' }, 'Skor ini untuk memantau latihanmu sendiri. Psikotes sungguhan memakai norma dan cara penilaian yang berbeda di tiap lembaga.')].filter(Boolean));
  if (grafik && kr && kr.n > 1) {
    const P = koran.h.opsi.lajur; let isi, a = 0;
    if (koran.macam === 'pauli') isi = kr.jml.map((v) => { const p = P[0].jawab.slice(a, a + v); a += v; return p; }); else isi = kr.jml.map((_, i) => (P[i] ? P[i].jawab : []));
    pasangKerja(grafik, { jml: kr.jml, salah: kr.salah, isi, turun: bk && bk.turun, satuan: satuan === 'garis' ? 'Garis' : 'Lajur' });
  } else if (grafik) grafik.innerHTML = grafikGaris(cm.jml, { salah: cm.salahan, labelX: 'Kolom', labelY: 'Soal dikerjakan' });
  wadah.querySelector('#judul-hasil').focus();
  const dijawab = jumlah ? (jumlah - kosong) / jumlah : 1;
  return { skor, benar, jumlah, paket, bagian: semua, dijawab };
}
