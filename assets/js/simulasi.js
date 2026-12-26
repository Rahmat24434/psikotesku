// Simulasi psikotes kerja: beberapa bagian berurutan seperti sesi tes sungguhan,
// lalu satu ringkasan dengan skor akhir dan saran latihan. Dipakai juga untuk latihan tes IST dan latihan tes IQ.
import { acak, el, angka, waktu } from './acak.js?v=829d08ebc1';
import { tesPilihan, hasilPilihan, tesTeliti } from './pilihan.js?v=2fd4fe31de';
import { papanKoran, ringkas } from './koran.js?v=1d3041029e';
import { grafikGaris } from './grafik.js?v=6600371ecf';
import { soalGambar } from './figur.js?v=2c47116351';
import { soalRuang } from './ruang.js?v=4b090459d7';
import { soalKalimat, soalKelompok, soalPersamaan } from './kata.js?v=a31ce43b92';
import { soalNumerik, soalCerita } from './cerita.js?v=c12f0fdcb6';
import { tesCermat, ringkasCermat } from './cermat.js?v=d2a8ebcb71';
import { susunSituasi, rekapSituasi } from './situasi.js?v=a58dbc370e';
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
  koran: { jenis: 'koran', nama: 'Kraepelin', link: 'tes-kraepelin/', cara: 'Jumlahkan dua angka berdekatan dari bawah ke atas dan ketuk angka terakhir hasilnya. Lajur berganti otomatis.' },
};
const pg = (k, jumlah, menit, lain = {}) => ({ ...B[k], jumlah, menit, ...lain }), hafal = (nKelompok, nKata, detik, menit, lain = {}) => ({ ...B.hafal, nKelompok, nKata, detikHafal: detik, menit, jumlah: nKelompok * nKata, ...lain });
const teliti = (menit) => ({ ...B.teliti, menit }), koran = (lajur, detik) => ({ ...B.koran, lajur, detik }), cermat = (kolom, detik, soal = 'campuran') => ({ ...B.cermat, kolom, detik, soal });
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
  'bumn-situasi': [siap('bumn', 25, 15)],
  'bumn-lengkap': [siap('bumn', 25, 15), pg('verbal', 10, 4), pg('hitungan', 10, 5), pg('deret', 10, 6), pg('logika', 10, 7), pg('gambar', 8, 4)],
  'bumn-singkat': [siap('bumn', 12, 7), pg('verbal', 5, 2), pg('deret', 5, 3), pg('logika', 5, 3.5)],
};
const JUDUL = { ist: 'Profil latihan IST', iq: 'Hasil latihan tes IQ', cfit: 'Hasil latihan tes CFIT', tpa: 'Hasil latihan TPA', polri: 'Hasil simulasi Polri dan TNI', sim: 'Hasil latihan psikotes SIM', bumn: 'Hasil simulasi BUMN' };
const lamaBagian = (b) => (b.jenis === 'koran' ? (b.lajur * b.detik) / 60 : b.jenis === 'cermat' ? (b.kolom * (b.detik + 3)) / 60 : b.menit + (b.detikHafal || 0) / 60);
export const lamaPaket = (nama) => Math.round(PAKET[nama].reduce((a, b) => a + lamaBagian(b), 0));

export function simulasi(root, { paket = 'lengkap', suara = true, onSelesai }) {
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
      el('p', { class: 'sim-durasi' }, b.jenis === 'pg' || b.jenis === 'siap' ? `${b.jumlah} soal, ${angka(b.menit)} menit` : b.jenis === 'cermat' ? `${b.kolom} kolom, ${b.detik} detik per kolom` : b.jenis === 'hafal' ? `Menghafal ${b.jumlah} kata, ${angka(b.detikHafal / 60)} menit, lalu ${b.jumlah} soal, ${angka(b.menit)} menit` : b.jenis === 'teliti' ? `${b.menit} menit` : `${b.lajur} lajur, ${b.detik} detik per lajur`),
      i ? el('p', { class: 'kecil' }, 'Tarik napas sebentar. Waktu bagian ini baru berjalan setelah tombol ditekan.') : null,
      tombol, urut));
    root.querySelector('h2').focus();
    tombol.addEventListener('click', () => jalankan(i));
  }
  function lanjut(i, h) {
    hasil.push({ ...bagian[i], h });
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
    else {
      const p = papanKoran(wadah, { jenis: 'kraepelin', onSelesai: (h) => { p.lepas(); lanjut(i, h); } });
      aktif = p;
      p.mulai({ jumlahLajur: b.lajur, detik: b.detik, suara });
    }
  }
  jeda(0);
  return { akhiri: () => { berhenti = true; if (aktif && aktif.akhiri) aktif.akhiri(); } };
}

// Nilai 0-100 per bagian. Bagian kemampuan (pilihan ganda) membentuk skor akhir;
// ketelitian dan Kraepelin ditampilkan terpisah karena mengukur kecepatan kerja.
const ganda = (x) => x.jenis === 'pg' || x.jenis === 'hafal' || x.jenis === 'siap';
function nilaiBagian(x) {
  if (ganda(x)) return Math.round((x.h.benar / x.h.jumlah) * 100);
  return null;
}

export function hasilSimulasi(wadah, { paket, hasil, durasi }, { akar = '' } = {}) {
  const macam = paket.split('-')[0], pg = hasil.filter(ganda), pendek = (x) => (x.kode ? x.nama.split(': ')[1] : x.nama.toLowerCase());
  const skor = pg.length ? Math.round(pg.reduce((a, x) => a + nilaiBagian(x), 0) / pg.length) : 0;
  const benar = pg.reduce((a, x) => a + x.h.benar, 0), jumlah = pg.reduce((a, x) => a + x.h.jumlah, 0);
  const teliti = hasil.find((x) => x.jenis === 'teliti');
  const koran = hasil.find((x) => x.jenis === 'koran');
  const kr = koran ? ringkas(koran.h.interval) : null, bagianCermat = hasil.find((x) => x.jenis === 'cermat'), cm = bagianCermat ? ringkasCermat(bagianCermat.h) : null, sit = hasil.find((x) => x.jenis === 'siap');
  const tl = teliti ? (() => { const t = teliti.h.benar + teliti.h.salah; return { t, akurasi: t ? (teliti.h.benar / t) * 100 : 0, permenit: teliti.h.menit > 0 ? t / teliti.h.menit : 0 }; })() : null;
  const lemah = pg.slice().sort((a, b) => nilaiBagian(a) - nilaiBagian(b))[0];
  const kuat = pg.slice().sort((a, b) => nilaiBagian(b) - nilaiBagian(a))[0];
  const saran = [];
  if (lemah && nilaiBagian(lemah) < 80) saran.push(el('li', {}, `Nilai terendahmu di bagian ${pendek(lemah)} (${nilaiBagian(lemah)}). `, el('a', { href: akar + lemah.link }, `Latih ${pendek(lemah)}`), ' beberapa kali sampai nilainya stabil di atas 80.'));
  if (kuat && lemah && kuat !== lemah) saran.push(el('li', {}, `Bagian terkuatmu: ${pendek(kuat)} (${nilaiBagian(kuat)}).`));
  if (tl && tl.akurasi < 90) saran.push(el('li', {}, 'Ketelitianmu masih di bawah 90%. Perlambat sedikit dan bandingkan tulisan per kelompok tiga sampai empat karakter.'));
  if (kr && kr.n >= 4 && kr.tren < -10) saran.push(el('li', {}, 'Jumlah jawaban Kraepelin menurun di lajur akhir. Latih ketahanan dengan sesi yang lebih panjang.'));
  if (cm && cm.total && cm.tepat < 90) saran.push(el('li', {}, `Ketelitian kecermatanmu ${angka(cm.tepat)}%. Pelankan sedikit sampai di atas 95%, lalu naikkan kecepatan.`));
  if (cm && cm.n >= 4 && cm.tren < -8) saran.push(el('li', {}, 'Hasil kecermatanmu turun di kolom akhir. Tambah jumlah kolom saat berlatih supaya lebih tahan.'));
  if (sit) { const [a, b, n] = rekapSituasi(sit.h)[0] || []; if (a && b < n) saran.push(el('li', {}, `Pada soal situasi, bagian ${a.toLowerCase()} paling banyak salah (${n - b} dari ${n}). Baca lagi alasannya di pembahasan.`)); }
  const kosong = pg.reduce((a, x) => a + x.h.jawab.filter((j) => j == null).length, 0);
  if (kosong) saran.push(el('li', {}, `${kosong} soal tidak terjawab. Pada tes yang tidak mengurangi nilai untuk jawaban salah, isi semua soal sebelum waktu habis.`));
  if (!saran.length) saran.push(el('li', {}, 'Hasilmu merata dan baik. Ulangi simulasi lengkap beberapa hari sekali untuk menjaga ritme.'));

  const bahas = el('div', { class: 'sim-bahas' }, ...pg.map((x) => {
    const d = el('details', {}, el('summary', {}, `Pembahasan ${pendek(x)} (${x.h.benar}/${x.h.jumlah} benar)`));
    const isi = el('div');
    hasilPilihan(isi, x.h, { hanyaBahas: true });
    d.append(isi);
    return d;
  }));
  wadah.replaceChildren(...[
    el('h2', { tabindex: '-1', id: 'judul-hasil' }, JUDUL[macam] || 'Hasil simulasi'),
    el('div', { class: 'sim-skor' }, el('p', { class: 'kecil' }, macam === 'iq' || macam === 'cfit' ? 'Soal benar, dari 100' : macam === 'sim' ? 'Nilai soal pilihan ganda' : 'Skor tes kemampuan'), el('p', { class: 'sim-angka' }, String(skor)), el('p', { class: 'kecil' }, `${benar} dari ${jumlah} soal benar di ${pg.length} bagian pilihan ganda. Waktu total ${waktu(durasi)}.`)),
    el('div', { class: 'tabel-wadah' }, el('table', { class: 'riwayat sim-tabel' },
      el('thead', {}, el('tr', {}, el('th', {}, 'Bagian'), el('th', {}, 'Hasil'), el('th', {}, 'Nilai'), el('th', {}, ''))),
      el('tbody', {}, ...hasil.map((x) => {
        let h, n;
        if (ganda(x)) { h = `${x.h.benar}/${x.h.jumlah} benar`; n = String(nilaiBagian(x)); }
        else if (x.jenis === 'cermat') { h = `rata-rata ${angka(cm.rata)} benar per kolom, ${cm.salah} salah`; n = angka(cm.tepat) + '%'; }
        else if (x.jenis === 'teliti') { h = `${x.h.benar} benar dari ${tl.t}, ${angka(tl.permenit)} per menit`; n = angka(tl.akurasi) + '%'; }
        else { h = `rata-rata ${angka(kr.rata)} per lajur, ${kr.totSalah} salah`; n = angka(kr.ketelitian) + '%'; }
        return el('tr', {}, el('td', {}, x.nama), el('td', {}, h), el('td', {}, n), el('td', {}, el('a', { href: akar + x.link }, 'Latihan')));
      })))),
    macam === 'ist' ? el('div', { class: 'batang-daftar' }, ...pg.map((x) => el('div', { class: 'batang' }, el('span', { class: 'batang-nama' }, x.kode || 'ME'), el('span', { class: 'batang-isi' }, el('i', { style: `width:${Math.max(1.5, nilaiBagian(x))}%` })), el('b', {}, String(nilaiBagian(x)))))) : null,
    macam === 'iq' || macam === 'cfit' ? el('p', { class: 'catatan' }, 'Angka ini persentase jawaban benar, bukan skor IQ. Skor IQ resmi hanya bisa dihitung dari alat tes yang dibakukan, dengan membandingkan hasilmu terhadap ribuan orang seumurmu, dan disampaikan oleh psikolog.') : null,
    kr || tl || cm ? el('p', { class: 'kecil' }, 'Nilai bagian pilihan ganda adalah persentase jawaban benar. Untuk kecermatan, ketelitian, dan Kraepelin, angka di kolom nilai adalah ketepatan jawabanmu.') : el('p', { class: 'kecil' }, 'Nilai setiap bagian adalah persentase jawaban benar.'),
    kr || (cm && cm.n > 2) ? el('div', { class: 'grafik-wadah' }) : null,
    el('h3', {}, 'Saran latihan'),
    el('ul', { class: 'catatan-hasil' }, ...saran),
    el('h3', {}, 'Pembahasan soal'),
    bahas,
    el('p', { class: 'kecil' }, 'Skor ini untuk memantau latihanmu sendiri. Psikotes sungguhan memakai norma dan cara penilaian yang berbeda di tiap lembaga.')].filter(Boolean));
  if (kr) wadah.querySelector('.grafik-wadah').innerHTML = grafikGaris(kr.jml, { salah: kr.salah, labelX: 'Lajur' });
  else if (cm && cm.n > 2) wadah.querySelector('.grafik-wadah').innerHTML = grafikGaris(cm.jml, { salah: cm.salahan, labelX: 'Kolom', labelY: 'Soal dikerjakan' });
  wadah.querySelector('#judul-hasil').focus();
  return { skor, benar, jumlah, paket };
}
