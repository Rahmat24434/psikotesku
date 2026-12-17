// Simulasi psikotes kerja: beberapa bagian berurutan seperti sesi tes sungguhan,
// lalu satu ringkasan dengan skor akhir dan saran latihan.
import { el, angka, waktu } from './acak.js?v=829d08ebc1';
import { tesPilihan, hasilPilihan, tesTeliti } from './pilihan.js?v=b978fde59e';
import { papanKoran, ringkas } from './koran.js?v=1d3041029e';
import { grafikGaris } from './grafik.js?v=6600371ecf';

export const PAKET = {
  lengkap: [
    { jenis: 'pg', tes: 'deret', nama: 'Deret angka', jumlah: 10, menit: 5, link: 'deret-angka/', cara: 'Tentukan angka berikutnya dari pola bilangan.' },
    { jenis: 'pg', tes: 'hitungan', nama: 'Hitungan cepat', jumlah: 10, menit: 4, link: 'hitungan-cepat/', cara: 'Hitung tanpa kalkulator. Kertas buram boleh dipakai.' },
    { jenis: 'pg', tes: 'verbal', nama: 'Verbal', jumlah: 10, menit: 4, link: 'tes-verbal/', cara: 'Sinonim, antonim, dan analogi kata.' },
    { jenis: 'pg', tes: 'logika', nama: 'Logika', jumlah: 10, menit: 6, link: 'tes-logika/', cara: 'Anggap semua pernyataan benar, lalu pilih kesimpulan yang pasti benar.' },
    { jenis: 'teliti', nama: 'Ketelitian', menit: 2, link: 'tes-ketelitian/', cara: 'Ketuk Sama bila dua tulisan persis sama, Beda bila ada yang berbeda.' },
    { jenis: 'koran', nama: 'Kraepelin', lajur: 10, detik: 15, link: 'tes-kraepelin/', cara: 'Jumlahkan dua angka berdekatan dari bawah ke atas dan ketuk angka terakhir hasilnya. Lajur berganti otomatis.' },
  ],
  singkat: [
    { jenis: 'pg', tes: 'deret', nama: 'Deret angka', jumlah: 5, menit: 3, link: 'deret-angka/', cara: 'Tentukan angka berikutnya dari pola bilangan.' },
    { jenis: 'pg', tes: 'hitungan', nama: 'Hitungan cepat', jumlah: 5, menit: 2, link: 'hitungan-cepat/', cara: 'Hitung tanpa kalkulator. Kertas buram boleh dipakai.' },
    { jenis: 'pg', tes: 'verbal', nama: 'Verbal', jumlah: 5, menit: 2, link: 'tes-verbal/', cara: 'Sinonim, antonim, dan analogi kata.' },
    { jenis: 'pg', tes: 'logika', nama: 'Logika', jumlah: 5, menit: 3, link: 'tes-logika/', cara: 'Anggap semua pernyataan benar, lalu pilih kesimpulan yang pasti benar.' },
    { jenis: 'teliti', nama: 'Ketelitian', menit: 1, link: 'tes-ketelitian/', cara: 'Ketuk Sama bila dua tulisan persis sama, Beda bila ada yang berbeda.' },
    { jenis: 'koran', nama: 'Kraepelin', lajur: 6, detik: 15, link: 'tes-kraepelin/', cara: 'Jumlahkan dua angka berdekatan dari bawah ke atas dan ketuk angka terakhir hasilnya. Lajur berganti otomatis.' },
  ],
};

const lamaBagian = (b) => (b.jenis === 'koran' ? (b.lajur * b.detik) / 60 : b.menit);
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
      el('p', { class: 'sim-durasi' }, b.jenis === 'pg' ? `${b.jumlah} soal, ${b.menit} menit` : b.jenis === 'teliti' ? `${b.menit} menit` : `${b.lajur} lajur, ${b.detik} detik per lajur`),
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
    if (b.jenis === 'pg') aktif = tesPilihan(wadah, { tes: b.tes, jumlah: b.jumlah, menit: b.menit, mode: 'campuran', onSelesai: (h) => lanjut(i, h) });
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
function nilaiBagian(x) {
  if (x.jenis === 'pg') return Math.round((x.h.benar / x.h.jumlah) * 100);
  return null;
}

export function hasilSimulasi(wadah, { paket, hasil, durasi }, { akar = '' } = {}) {
  const pg = hasil.filter((x) => x.jenis === 'pg');
  const skor = pg.length ? Math.round(pg.reduce((a, x) => a + nilaiBagian(x), 0) / pg.length) : 0;
  const benar = pg.reduce((a, x) => a + x.h.benar, 0), jumlah = pg.reduce((a, x) => a + x.h.jumlah, 0);
  const teliti = hasil.find((x) => x.jenis === 'teliti');
  const koran = hasil.find((x) => x.jenis === 'koran');
  const kr = koran ? ringkas(koran.h.interval) : null;
  const tl = teliti ? (() => { const t = teliti.h.benar + teliti.h.salah; return { t, akurasi: t ? (teliti.h.benar / t) * 100 : 0, permenit: teliti.h.menit > 0 ? t / teliti.h.menit : 0 }; })() : null;
  const lemah = pg.slice().sort((a, b) => nilaiBagian(a) - nilaiBagian(b))[0];
  const kuat = pg.slice().sort((a, b) => nilaiBagian(b) - nilaiBagian(a))[0];
  const saran = [];
  if (lemah && nilaiBagian(lemah) < 80) saran.push(el('li', {}, `Nilai terendahmu di bagian ${lemah.nama.toLowerCase()} (${nilaiBagian(lemah)}). `, el('a', { href: akar + lemah.link }, `Latih ${lemah.nama.toLowerCase()}`), ' beberapa kali sampai nilainya stabil di atas 80.'));
  if (kuat && lemah && kuat !== lemah) saran.push(el('li', {}, `Bagian terkuatmu: ${kuat.nama.toLowerCase()} (${nilaiBagian(kuat)}).`));
  if (tl && tl.akurasi < 90) saran.push(el('li', {}, 'Ketelitianmu masih di bawah 90%. Perlambat sedikit dan bandingkan tulisan per kelompok tiga sampai empat karakter.'));
  if (kr && kr.n >= 4 && kr.tren < -10) saran.push(el('li', {}, 'Jumlah jawaban Kraepelin menurun di lajur akhir. Latih ketahanan dengan sesi yang lebih panjang.'));
  const kosong = pg.reduce((a, x) => a + x.h.jawab.filter((j) => j == null).length, 0);
  if (kosong) saran.push(el('li', {}, `${kosong} soal tidak terjawab. Pada tes yang tidak mengurangi nilai untuk jawaban salah, isi semua soal sebelum waktu habis.`));
  if (!saran.length) saran.push(el('li', {}, 'Hasilmu merata dan baik. Ulangi simulasi lengkap beberapa hari sekali untuk menjaga ritme.'));

  const bahas = el('div', { class: 'sim-bahas' }, ...pg.map((x) => {
    const d = el('details', {}, el('summary', {}, `Pembahasan ${x.nama.toLowerCase()} (${x.h.benar}/${x.h.jumlah} benar)`));
    const isi = el('div');
    hasilPilihan(isi, x.h, { hanyaBahas: true });
    d.append(isi);
    return d;
  }));
  wadah.replaceChildren(...[
    el('h2', { tabindex: '-1', id: 'judul-hasil' }, 'Hasil simulasi'),
    el('div', { class: 'sim-skor' }, el('p', { class: 'kecil' }, 'Skor tes kemampuan'), el('p', { class: 'sim-angka' }, String(skor)), el('p', { class: 'kecil' }, `${benar} dari ${jumlah} soal benar di ${pg.length} bagian pilihan ganda. Waktu total ${waktu(durasi)}.`)),
    el('div', { class: 'tabel-wadah' }, el('table', { class: 'riwayat sim-tabel' },
      el('thead', {}, el('tr', {}, el('th', {}, 'Bagian'), el('th', {}, 'Hasil'), el('th', {}, 'Nilai'), el('th', {}, ''))),
      el('tbody', {}, ...hasil.map((x) => {
        let h, n;
        if (x.jenis === 'pg') { h = `${x.h.benar}/${x.h.jumlah} benar`; n = String(nilaiBagian(x)); }
        else if (x.jenis === 'teliti') { h = `${x.h.benar} benar dari ${tl.t}, ${angka(tl.permenit)} per menit`; n = angka(tl.akurasi) + '%'; }
        else { h = `rata-rata ${angka(kr.rata)} per lajur, ${kr.totSalah} salah`; n = angka(kr.ketelitian) + '%'; }
        return el('tr', {}, el('td', {}, x.nama), el('td', {}, h), el('td', {}, n), el('td', {}, el('a', { href: akar + x.link }, 'Latihan')));
      })))),
    el('p', { class: 'kecil' }, 'Nilai bagian pilihan ganda adalah persentase jawaban benar. Untuk ketelitian dan Kraepelin, angka di kolom nilai adalah ketepatan jawabanmu.'),
    kr ? el('div', { class: 'grafik-wadah' }) : null,
    el('h3', {}, 'Saran latihan'),
    el('ul', { class: 'catatan-hasil' }, ...saran),
    el('h3', {}, 'Pembahasan soal'),
    bahas,
    el('p', { class: 'kecil' }, 'Skor ini untuk memantau latihanmu sendiri. Psikotes sungguhan memakai norma dan cara penilaian yang berbeda di tiap lembaga.')].filter(Boolean));
  if (kr) wadah.querySelector('.grafik-wadah').innerHTML = grafikGaris(kr.jml, { salah: kr.salah, labelX: 'Lajur' });
  wadah.querySelector('#judul-hasil').focus();
  return { skor, benar, jumlah, paket };
}
