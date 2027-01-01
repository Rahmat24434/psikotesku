// Pengendali halaman Psikotesku: pengaturan, menjalankan tes, hasil, dan riwayat.
import { $, el, angka, waktu } from './acak.js?v=829d08ebc1';
import * as riwayat from './riwayat.js?v=ac32594bb9';
import { tombolBagikan } from './bagikan.js?v=b2a9ab1dd0';
import { kartuAjakan } from './ajakan.js?v=b3a7acfa3c';

const cfg = JSON.parse(($('#cfg') || { textContent: '{}' }).textContent), AKAR = cfg.akar != null ? cfg.akar : '../';
const ruang = $('#ruang');
const demo = $('#demo');
if (demo) import('./koran.js?v=16b3b5f44d').then((m) => m.demoKoran(demo));
if ($('#program')) import('./t-program.js?v=f7ac02d939').then((m) => m.halamanProgram(AKAR));
if ($('#sekelas')) import('./t-sekelas.js?v=9ba0481914').then((m) => m.halamanSekelas(AKAR));
if ($('#program-beranda')) import('./beranda.js?v=55794cba75').then((m) => m.pasangBeranda(AKAR));
if ($('#lembar-hasil')) { if (document.body.classList.contains('cetak-cermat')) import('./cermat.js?v=b9b5ec51e2').then((m) => m.pasangLembarCermat()); else import('./lembar.js?v=b779e51588').then((m) => m.pasangLembar()); }

// Pengaturan bisa dikirim lewat alamat, misalnya #preset=25x20 atau #jenis-sim=bank-singkat.
function terapkan(teks) {
  let ada = false;
  for (const [k, v] of new URLSearchParams(teks)) {
    const radio = [...document.querySelectorAll('input[type=radio]')].find((x) => x.name === k && x.value === v), x = radio || document.getElementById(k);
    if (radio) radio.checked = true; else if (x && /^(INPUT|SELECT)$/.test(x.tagName) && x.type !== 'radio') { if (x.tagName === 'SELECT' && ![...x.options].some((o) => o.value === v)) continue; x.value = v; } else continue;
    ada = true; x.dispatchEvent(new Event('change', { bubbles: true }));
  }
  return ada;
}
function nilaiRadio(nama) { const x = document.querySelector(`input[name="${nama}"]:checked`); return x ? x.value : null; }

// kolom tabel riwayat dan angka yang digambar sebagai garis kemajuan
const KOLOM_PG = { kol: ['Benar', 'Nilai'], sel: (x) => [`${x.benar}/${x.jumlah}`, String(x.nilai)], garis: (x) => x.nilai, labelY: 'Nilai' };
const KOLOM_KORAN = { kol: ['Rata-rata', 'Salah'], sel: (x) => [angka(x.rata), angka(x.salah, 0)], garis: (x) => x.rata, labelY: 'Rata-rata jawaban' };
const KOLOM_TIPE = { kol: ['Hasil'], sel: (x) => [x.hasil || '-'] };
const KOLOM = {
  kraepelin: KOLOM_KORAN, pauli: KOLOM_KORAN, ketelitian: { kol: ['Benar', 'Ketepatan'], sel: (x) => [String(x.benar), angka(x.akurasi) + '%'], garis: (x) => x.benar, labelY: 'Jawaban benar' },
  wartegg: { kol: ['Kotak terisi', 'Lama'], sel: (x) => [`${x.terisi}/8`, waktu(x.lama)] }, menggambar: { kol: ['Goresan', 'Lama'], sel: (x) => [String(x.gores), waktu(x.lama)] },
  konsentrasi: { kol: ['Hasil'], sel: (x) => [x.hasil] }, reaksi: { kol: ['Rata-rata'], sel: (x) => [angka(x.nilai, 0) + ' ms'], garis: (x) => x.nilai, labelY: 'Waktu reaksi (ms)' },
  butawarna: { kol: ['Terbaca benar'], sel: (x) => [`${x.benar}/${x.jumlah}`] }, hafalan: { kol: ['Benar', 'Nilai'], sel: (x) => [x.jumlah ? `${x.benar}/${x.jumlah}` : String(x.benar), x.jumlah ? String(x.nilai) : `${x.nilai} angka`] },
  tipe16: KOLOM_TIPE, temperamen: KOLOM_TIPE, disc: KOLOM_TIPE, gayakerja: KOLOM_TIPE, minat: KOLOM_TIPE, gayabelajar: KOLOM_TIPE, bigfive: KOLOM_TIPE, enneagram: KOLOM_TIPE, introvert: KOLOM_TIPE, kepemimpinan: KOLOM_TIPE, majemuk: KOLOM_TIPE, emosi: KOLOM_TIPE, kasih: KOLOM_TIPE,
  kecermatan: { kol: ['Benar per kolom', 'Ketelitian'], sel: (x) => [angka(x.rata), angka(x.tepat) + '%'], garis: (x) => x.rata, labelY: 'Benar per kolom' }, kode: { kol: ['Benar per menit', 'Ketelitian'], sel: (x) => [angka(x.cepat), angka(x.tepat) + '%'], garis: (x) => x.cepat, labelY: 'Benar per menit' },
  inputdata: { kol: ['Ketukan per menit', 'Ketelitian'], sel: (x) => [String(x.kpm), angka(x.tepat) + '%'], garis: (x) => x.kpm, labelY: 'Ketukan per menit' },
};
function gambarRiwayat() {
  const w = $('#riwayat-isi');
  if (!w || !ruang) return;
  const tes = ruang.dataset.tes, r = riwayat.muat(tes);
  if (!r.length) { w.replaceChildren(el('p', { class: 'kecil' }, 'Belum ada riwayat. Hasil latihanmu tersimpan di perangkat ini, tidak dikirim ke mana pun.')); return; }
  const K = KOLOM[tes] || KOLOM_PG;
  const hapus = el('button', { type: 'button', class: 'tombol tombol-kecil' }, 'Hapus riwayat');
  hapus.addEventListener('click', () => { if (hapus.dataset.yakin) { riwayat.hapus(tes); gambarRiwayat(); return; } hapus.dataset.yakin = '1'; hapus.textContent = 'Ketuk lagi untuk menghapus'; setTimeout(() => { delete hapus.dataset.yakin; hapus.textContent = 'Hapus riwayat'; }, 4000); });
  w.replaceChildren(el('div', { class: 'tabel-wadah' }, el('table', { class: 'riwayat' },
    el('thead', {}, el('tr', {}, el('th', {}, 'Waktu'), el('th', {}, 'Sesi'), ...K.kol.map((k) => el('th', {}, k)))),
    el('tbody', {}, ...r.map((x) => el('tr', {}, el('td', {}, riwayat.tanggal(x.waktu)), el('td', {}, x.sesi), ...K.sel(x).map((v) => el('td', {}, v))))))), hapus);
  // garis kemajuan dari sesi lama ke sesi terbaru
  const n = K.garis && r.length >= 3 ? r.slice().reverse().map(K.garis).filter((v) => Number.isFinite(v)) : [];
  if (n.length >= 3) import('./grafik.js?v=e5334f6472').then((m) => { const g = el('div', { class: 'grafik-wadah' }); g.innerHTML = m.grafikGaris(n.map((v) => Math.round(v * 10) / 10), { labelX: 'Sesi', labelY: K.labelY, tinggi: 170 }); w.prepend(el('p', { class: 'kecil' }, `Kemajuanmu: ${K.labelY.toLowerCase()} dari sesi pertama sampai terakhir`), g); });
}

if (ruang) {
  const tes = ruang.dataset.tes;
  const persiapan = $('#persiapan'), berjalan = $('#berjalan'), hasil = $('#hasil');
  let aktif = null;
  const jaga = (e) => { e.preventDefault(); e.returnValue = ''; };
  function tampil(bagian) {
    persiapan.hidden = bagian !== 'persiapan';
    berjalan.hidden = bagian !== 'berjalan';
    hasil.hidden = bagian !== 'hasil';
    document.body.classList.toggle('sedang-tes', bagian === 'berjalan');
    document.body.classList.toggle('ada-hasil', bagian === 'hasil');
    if (bagian === 'berjalan') window.addEventListener('beforeunload', jaga); else window.removeEventListener('beforeunload', jaga);
    ruang.scrollIntoView({ block: 'start', behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
  }
  // Nama tes untuk kartu hasil dan untuk kalimat yang dibagikan.
  const NAMA = {
    kraepelin: ['Tes Kraepelin', 'tes Kraepelin'], pauli: ['Tes Pauli', 'tes Pauli'], ketelitian: ['Tes ketelitian', 'tes ketelitian'],
    simulasi: ['Simulasi psikotes', 'simulasi psikotes'], pabrik: ['Psikotes operator pabrik', 'simulasi psikotes operator pabrik'], bank: ['Psikotes bank', 'simulasi psikotes bank'], ritel: ['Psikotes kasir', 'simulasi psikotes kasir dan pramuniaga'], admin: ['Psikotes admin', 'simulasi psikotes admin'],
    kasir: ['Hitungan kasir', 'latihan hitungan kasir'], arsip: ['Tes mengarsip', 'latihan tes mengarsip'], excel: ['Soal Excel', 'latihan soal Excel'], hitungbank: ['Hitungan bank', 'latihan hitungan bank'], deret: ['Deret angka', 'latihan deret angka'],
    hitungan: ['Hitungan cepat', 'latihan hitungan cepat'], verbal: ['Tes verbal', 'latihan tes verbal'], logika: ['Soal logika', 'latihan soal logika'],
    gambar: ['Tes gambar', 'latihan tes gambar'], ruang: ['Tes spasial', 'latihan tes spasial'], cerita: ['Soal cerita', 'latihan soal cerita'], hafalan: ['Tes hafalan', 'latihan tes hafalan'],
    ist: ['Latihan tes IST', 'latihan tes IST'], iq: ['Latihan tes IQ', 'latihan tes IQ'], konsentrasi: ['Tes konsentrasi', 'tes konsentrasi'], reaksi: ['Kecepatan reaksi', 'tes kecepatan reaksi'],
    tipe16: ['16 tipe kepribadian', 'tes 16 tipe kepribadian'], temperamen: ['Tes 4 temperamen', 'tes 4 temperamen'], disc: ['Tes DISC', 'tes DISC'], gayakerja: ['Tes gaya kerja', 'tes gaya kerja'],
    minat: ['Tes minat karier', 'tes minat karier'], gayabelajar: ['Tes gaya belajar', 'tes gaya belajar'], bigfive: ['Tes Big Five', 'tes Big Five'],
    kecermatan: ['Tes kecermatan', 'tes kecermatan'], kode: ['Tes kode simbol', 'tes kode simbol'], alpha: ['Tes instruksi', 'tes instruksi Army Alpha'], mekanik: ['Tes mekanik', 'latihan tes mekanik'], inputdata: ['Tes input data', 'tes input data'],
    akhlak: ['Tes AKHLAK BUMN', 'latihan tes AKHLAK BUMN'], cfit: ['Latihan tes CFIT', 'latihan tes CFIT'], tpa: ['Latihan TPA', 'latihan TPA'], polri: ['Simulasi psikotes Polri', 'simulasi psikotes Polri dan TNI'], sim: ['Latihan psikotes SIM', 'latihan psikotes SIM'],
    enneagram: ['Tes enneagram', 'tes enneagram'], introvert: ['Introver atau ekstrover', 'tes introver ekstrover'], kepemimpinan: ['Gaya kepemimpinan', 'tes gaya kepemimpinan'], majemuk: ['Kecerdasan majemuk', 'tes kecerdasan majemuk'], emosi: ['Kecerdasan emosi', 'tes kecerdasan emosi'], kasih: ['Bahasa kasih', 'tes bahasa kasih'],
  };
  function pasangBagikan(data) {
    const baris = hasil.querySelector('.aksi-hasil');
    if (!baris || !NAMA[tes]) return;
    const [judul, frasa] = NAMA[tes];
    const [tombol, panel] = tombolBagikan({
      ...data, judul, url: location.origin + location.pathname, namaBerkas: `hasil-${tes}-psikotesku.png`,
      teks: `Hasil ${frasa} saya di Psikotesku: ${data.ringkas}. Coba latihan gratisnya juga:`,
    });
    baris.insertBefore(tombol, baris.children[1] || null);
    baris.after(panel);
  }
  function tombolUlang() {
    return el('div', { class: 'deret aksi-hasil' },
      el('button', { type: 'button', class: 'tombol tombol-utama', onclick: mulai }, persiapan.querySelector('fieldset') ? 'Ulangi dengan pengaturan sama' : 'Ulangi tes'),
      persiapan.querySelector('fieldset') ? el('button', { type: 'button', class: 'tombol', onclick: () => tampil('persiapan') }, 'Ubah pengaturan') : null,
      el('a', { class: 'tombol', href: cfg.saweria, target: '_blank', rel: 'noopener' }, 'Dukung di Saweria'));
  }
  // Memakai pengaturan yang disarankan lalu langsung mulai.
  const pakai = (setelan) => { terapkan(setelan); mulai(); };
  // Jenis soal yang lemah ke pilihan "Jenis soal" di halaman ini, kalau ada.
  function latihJenis(jenis) {
    const m = $('#mode'); if (!m) return null;
    const j = jenis.toLowerCase(), o = [...m.options].find((q) => q.value !== 'campuran' && (q.dataset.jenis || q.textContent).toLowerCase().split('|').includes(j));
    return o ? () => { m.value = o.value; mulai(); } : null;
  }
  const lalu = (sesi) => { const r = riwayat.muat(tes); return r.find((x) => x.sesi === sesi) || null; };
  function selesaiKoran(h, sesi, o) {
    if (aktif) aktif.lepas();
    const wadah = siapkanHasil(), detik = o.detik || o.interval, x = M.hk.tampilHasil(wadah, tes, h, { sesi, lajur: o.lajur, detik, pakai });
    if (x.total) {
      const target = o.lajur || o.jumlah;
      riwayat.tambah(tes, { sesi, rata: x.rata, salah: x.totSalah, ...(o.lajur ? { lajur: o.lajur, detik } : { interval: detik, menit: o.menit }), tepat: x.tepat, tren: x.tren, rentang: x.rentang, turun: x.turun ? x.turun.persen : 0, jml: h.interval.filter((q) => !q.putus).map((q) => q.jml), ...(h.dini ? { dini: true, selesai: x.n / target } : {}) });
      const satuan = tes === 'kraepelin' ? 'lajur' : 'interval';
      pasangBagikan({
        sesi, utama: angka(x.rata), labelUtama: `rata-rata jawaban per ${satuan}`,
        rincian: [[angka(x.totSalah, 0), 'jawaban salah'], [angka(x.tepat) + '%', 'ketelitian'], [angka(x.total, 0), 'jawaban total']], jml: h.interval.filter((q) => !q.putus).map((q) => q.jml),
        ringkas: `rata-rata ${angka(x.rata)} jawaban per ${satuan}, ${angka(x.totSalah, 0)} salah`,
      });
    }
    gambarRiwayat();
  }
  function siapkanHasil() {
    const wadah = el('div', { class: 'isi-hasil' }), panel = el('div', { id: 'panel-hasil' });
    hasil.replaceChildren(wadah, panel, tombolUlang()); tampil('hasil'); queueMicrotask(() => susulan(panel)); return wadah;
  }
  // Sesudah hasil: kemajuan program latihan, atau ajakan membuat program, atau satu kartu lain. Paling banyak satu.
  const bukanLatihan = () => tes === 'butawarna' || tes === 'reaksi' || KUES.includes(tes);
  let tercatat = null;
  window.addEventListener('psikotesku:hasil', (e) => { tercatat = e.detail; });
  async function susulan(panel) {
    await new Promise((ok) => setTimeout(ok, 0));
    const T = await import('./t-program.js?v=f7ac02d939').catch(() => null), d = tercatat; tercatat = null;
    let k = T && d ? T.sesudahHasil(tes, d.data, AKAR) : null;
    if (k) { const acuan = hasil.querySelector('.isi-hasil > .aspek, .isi-hasil > .sim-skor, .isi-hasil > .ubin-hasil'); if (acuan) acuan.after(k); else panel.append(k); const b = hasil.querySelector('.berikut .tombol-utama'); if (b) b.classList.remove('tombol-utama'); }
    else { k = (T && !bukanLatihan() && T.ajakanProgram(tes, AKAR)) || kartuAjakan(cfg); if (k) hasil.append(k); }
    if (hasil.querySelector('.berikut, .panel-program')) { const u = hasil.querySelector('.aksi-hasil .tombol-utama'); if (u) u.classList.remove('tombol-utama'); }
  }
  const KERJA = { kasir: 'soalKasir', arsip: 'soalArsip', excel: 'soalExcel', hitungbank: 'soalBank' };
  // Modul tes dimuat saat dibutuhkan. Dipanggil lebih awal supaya tombol Mulai langsung jalan.
  const M = {};
  const KUES2 = ['enneagram', 'introvert', 'kepemimpinan', 'majemuk', 'emosi', 'kasih'], KUES = ['tipe16', 'temperamen', 'disc', 'gayakerja', 'minat', 'gayabelajar', 'bigfive', ...KUES2], SIM = ['simulasi', 'ist', 'iq', 'cfit', 'tpa', 'polri', 'sim', 'akhlak', 'pabrik', 'bank', 'ritel', 'admin'];
  async function siapkan() {
    if (tes === 'kraepelin' || tes === 'pauli') { M.koran = await import('./koran.js?v=16b3b5f44d'); M.hk = await import('./hasilkoran.js?v=a085acaaca'); }
    else if (SIM.includes(tes)) M.sim = await import('./simulasi.js?v=e89ab1a21f');
    else if (tes === 'wartegg') M.wartegg = await import('./wartegg.js?v=fa05b3a996');
    else if (tes === 'menggambar') M.gb = await import('./menggambar.js?v=e9a449be1e');
    else if (tes === 'butawarna') M.bw = await import('./butawarna.js?v=e66c068a41');
    else if (tes === 'konsentrasi' || tes === 'reaksi') M.fokus = await import('./fokus.js?v=21555ebc22');
    else if (KUES.includes(tes)) { M.kues = await import('./kuesioner.js?v=dec830c073'); M.isi = KUES2.includes(tes) ? { SEMUA: (await import('./kepribadian2.js?v=d2adaa73a8')).SEMUA2 } : await import('./kepribadian.js?v=a30a09625b'); }
    else if (tes === 'kecermatan' || tes === 'kode') M.cermat = await import('./cermat.js?v=b9b5ec51e2');
    else if (tes === 'alpha') { M.alpha = await import('./alpha.js?v=c24f8436fa'); M.alpha.siapkanSuara(); }
    else if (tes === 'inputdata') M.ketik = await import('./ketik.js?v=f161b811db');
    else {
      M.pg = await import('./pilihan.js?v=f9f0f96c9c');
      if (tes === 'hafalan') M.hafal = await import('./hafal.js?v=d733076dd8');
      if (tes === 'gambar') M.buat = (await import('./figur.js?v=d77a97dedf')).soalGambar;
      if (tes === 'mekanik') M.buat = (await import('./mekanik.js?v=820f3bf0c0')).soalMekanik;
      if (tes === 'ruang') M.buat = (await import('./ruang.js?v=f805696d0c')).soalRuang;
      if (KERJA[tes]) M.buat = (await import('./kerja.js?v=d34dc7124d'))[KERJA[tes]];
      if (tes === 'cerita') M.buat = (await import('./cerita.js?v=17b57dd6d6')).soalNumerik;
      if (tes === 'verbal') { const k = await import('./kata.js?v=2f6fc47f0f'), v = (await import('./soal.js?v=3eaaf1aef4')).soalVerbal; M.buat = (r, m) => (m === 'kalimat' ? k.soalKalimat(r) : m === 'kelompok' ? k.soalKelompok(r) : m === 'persamaan' ? k.soalPersamaan(r) : m === 'campuran' && r() < 0.35 ? r.pilih([k.soalKalimat, k.soalKelompok, k.soalPersamaan])(r) : v(r, m)); }
    }
    M.siap = true;
  }
  const janji = siapkan().catch(() => null);
  function catat(data, bagikan) { riwayat.tambah(tes, data); if (bagikan) pasangBagikan(bagikan); gambarRiwayat(); }
  async function mulai() {
    if (!M.siap) { await janji; if (!M.siap) await siapkan().catch(() => null); if (!M.siap) { $('#mulai').textContent = 'Gagal memuat, coba lagi'; return; } }
    jalankan();
  }
  function jalankan() {
    const suara = !!($('#suara') && $('#suara').checked);
    tampil('berjalan');
    if (tes === 'kraepelin') {
      let [lajur, detik] = (nilaiRadio('preset') || '10x15').split('x').map(Number);
      if (nilaiRadio('preset') === 'kustom') {
        lajur = Math.min(60, Math.max(2, Number($('#lajur').value) || 10));
        detik = Math.min(90, Math.max(5, Number($('#detik').value) || 15));
      }
      let sesi = `${lajur} lajur, ${detik} detik`, lemah = null;
      if (nilaiRadio('preset') === 'lemah') { [lajur, detik] = [9, 20]; lemah = M.lemah || null; sesi = 'Pasangan lemah'; }
      aktif = M.koran.papanKoran(berjalan, { jenis: 'kraepelin', onSelesai: (h) => selesaiKoran(h, sesi, { lajur, detik }) });
      aktif.mulai({ jumlahLajur: lajur, detik, suara, lemah });
    } else if (tes === 'pauli') {
      const [menit, interval] = (nilaiRadio('durasi') || '5x30').split('x').map(Number);
      const sesi = `${menit} menit`;
      const jumlah = Math.round((menit * 60) / interval);
      aktif = M.koran.papanKoran(berjalan, { jenis: 'pauli', onSelesai: (h) => selesaiKoran(h, sesi, { interval, menit, jumlah }) });
      aktif.mulai({ jumlahInterval: jumlah, interval, suara });
    } else if (tes === 'ketelitian') {
      const menit = Number(nilaiRadio('menit') || 3);
      aktif = M.pg.tesTeliti(berjalan, {
        menit, onSelesai: (h) => {
          const nama = `${angka(h.menit, 1)} menit`, akurasi = M.pg.hasilTeliti(siapkanHasil(), h, { lalu: riwayat.muat(tes)[0] || null });
          if (h.benar + h.salah) {
            riwayat.tambah(tes, { sesi: nama, benar: h.benar, akurasi, ...(h.dini ? { dini: true, selesai: h.menit / menit } : {}) });
            pasangBagikan({
              sesi: `${angka(h.menit, 1)} menit`, utama: angka(akurasi) + '%', labelUtama: 'ketepatan',
              rincian: [[String(h.benar), 'pasangan benar'], [String(h.salah), 'salah']],
              ringkas: `ketepatan ${angka(akurasi)}%, ${h.benar} pasangan benar`,
            });
          }
          gambarRiwayat();
        },
      });
    } else if (tes === 'wartegg') {
      const menit = Number(nilaiRadio('waktu') || 0);
      aktif = M.wartegg.tesWartegg(berjalan, {
        menit, onSelesai: (h) => {
          const x = M.wartegg.hasilWartegg(siapkanHasil(), h);
          riwayat.tambah(tes, { sesi: menit ? `${menit} menit` : 'Tanpa batas waktu', terisi: x.terisi, lama: Math.round(h.durasi) });
          gambarRiwayat();
        },
      });
    } else if (SIM.includes(tes)) {
      const paket = nilaiRadio('jenis-sim') || 'lengkap', nama = { lengkap: 'Lengkap', singkat: 'Singkat', penuh: 'Penuh', setengah: 'Setengah', longgar: 'Waktu longgar', harian: 'Soal AKHLAK, 10 soal', situasi: tes === 'akhlak' ? 'Soal AKHLAK' : 'Soal situasi' }[paket.split('-').pop()];
      aktif = M.sim.simulasi(berjalan, {
        paket, suara, onSelesai: (h) => {
          const x = M.sim.hasilSimulasi(siapkanHasil(), h, { akar: AKAR, lalu: lalu(nama) });
          catat({ sesi: nama, benar: x.benar, jumlah: x.jumlah, nilai: x.skor, paket, bagian: x.bagian, dijawab: x.dijawab }, {
            sesi: /^Soal/.test(nama) ? nama : `Paket ${nama.toLowerCase()}`, utama: String(x.skor), labelUtama: tes === 'iq' || tes === 'cfit' ? 'soal benar dari 100' : 'nilai dari 100', rincian: [[`${x.benar}/${x.jumlah}`, 'soal benar'], [waktu(Math.round(h.durasi || 0)), 'waktu']],
            ringkas: `nilai ${x.skor} dari 100, ${x.benar} dari ${x.jumlah} soal benar`,
          });
        },
      });
    } else if (KUES.includes(tes)) {
      const def = M.isi.SEMUA[tes];
      aktif = M.kues.tesKuesioner(berjalan, { def, onSelesai: (h) => { const x = def.hasil(siapkanHasil(), h); hasil.querySelector('#judul-hasil').focus(); catat({ sesi: `${h.butir.length} soal, ${waktu(h.durasi)}`, hasil: x.sesi }, { sesi: def.nama, utama: x.utama, labelUtama: x.label, rincian: x.rincian, ringkas: x.ringkas }); } });
    } else if (tes === 'kecermatan') {
      const [kolom, detik] = (nilaiRadio('kolom') || '10x60').split('x').map(Number), jenis = nilaiRadio('jenis-cermat') || 'angka';
      aktif = M.cermat.tesCermat(berjalan, { jenis, kolom, detik, suara, onSelesai: (h) => { const x = M.cermat.hasilCermat(siapkanHasil(), h), sesi = `${M.cermat.JENIS_CERMAT[jenis]}, ${x.n} kolom`; if (x.total) catat({ sesi, rata: x.rata, tepat: x.tepat, kolom, ...(x.n < kolom ? { dini: true, selesai: x.n / kolom } : {}) }, { sesi: `${sesi}, ${detik} detik`, utama: angka(x.rata), labelUtama: 'jawaban benar per kolom', rincian: [[angka(x.tepat) + '%', 'ketelitian'], [String(x.benar), 'jawaban benar'], [String(x.salah), 'salah']], ringkas: `rata-rata ${angka(x.rata)} benar per kolom, ketelitian ${angka(x.tepat)}%` }); } });
    } else if (tes === 'kode') {
      const detik = Number(nilaiRadio('lama') || 90);
      aktif = M.cermat.tesKode(berjalan, { detik, onSelesai: (h) => { const x = M.cermat.hasilKode(siapkanHasil(), h); if (h.benar + h.salah) catat({ sesi: `${detik} detik`, cepat: x.cepat, tepat: x.tepat }, { sesi: `${detik} detik`, utama: String(h.benar), labelUtama: 'simbol benar', rincian: [[angka(x.tepat) + '%', 'ketelitian'], [angka(x.cepat), 'benar per menit']], ringkas: `${h.benar} simbol benar dalam ${detik} detik, ketelitian ${angka(x.tepat)}%` }); } });
    } else if (tes === 'alpha') {
      const [n, d] = (nilaiRadio('nomor') || '12x10').split('x').map(Number), cara = nilaiRadio('cara') || 'suara';
      aktif = M.alpha.tesAlpha(berjalan, { jumlah: n, detik: d, cara, onSelesai: (h) => { const x = M.alpha.hasilAlpha(siapkanHasil(), h); if (x.jumlah) catat({ sesi: `${x.jumlah} perintah, ${d} detik`, benar: x.benar, jumlah: x.jumlah, nilai: x.nilai }, { sesi: `${x.jumlah} perintah`, utama: `${x.benar}/${x.jumlah}`, labelUtama: 'perintah benar', rincian: [[String(x.nilai), 'nilai dari 100']], ringkas: `${x.benar} dari ${x.jumlah} perintah benar` }); } });
    } else if (tes === 'inputdata') {
      const jenis = nilaiRadio('data') || 'pelanggan', menit = Number(nilaiRadio('menit') || 3);
      aktif = M.ketik.tesInput(berjalan, { jenis, menit, onSelesai: (h) => { const x = M.ketik.hasilInput(siapkanHasil(), h); if (x.baris) catat({ sesi: `Data ${jenis}, ${menit} menit`, kpm: x.kpm, tepat: x.tepat, ...(h.dini ? { dini: true, selesai: h.menit / menit } : {}) }, { sesi: `Data ${jenis}, ${menit} menit`, utama: String(x.kpm), labelUtama: 'ketukan benar per menit', rincian: [[angka(x.tepat) + '%', 'ketelitian'], [String(x.baris), 'baris selesai']], ringkas: `${x.kpm} ketukan per menit, ketelitian ${angka(x.tepat)}%` }); } });
    } else if (tes === 'menggambar') {
      const jenis = nilaiRadio('gambar') || 'orang', menit = Number(nilaiRadio('waktu') || 0);
      aktif = M.gb.tesMenggambar(berjalan, { jenis, menit, onSelesai: (h) => { M.gb.hasilMenggambar(siapkanHasil(), h); catat({ sesi: M.gb.LEMBAR[jenis].nama, gores: h.gores, lama: Math.round(h.durasi) }); } });
    } else if (tes === 'butawarna') {
      aktif = M.bw.tesButaWarna(berjalan, { onSelesai: (h) => { const x = M.bw.hasilButaWarna(siapkanHasil(), h); catat({ sesi: `${x.jumlah} pelat`, benar: x.benar, jumlah: x.jumlah }); } });
    } else if (tes === 'reaksi') {
      const jenis = nilaiRadio('rangsang') || 'cahaya';
      aktif = M.fokus.tesReaksi(berjalan, { jenis, kali: Number(nilaiRadio('kali') || 5), onSelesai: (h) => { const x = M.fokus.hasilReaksi(siapkanHasil(), h); catat({ sesi: jenis === 'bunyi' ? 'Bunyi' : 'Warna', nilai: x.nilai }, { sesi: jenis === 'bunyi' ? 'Rangsang bunyi' : 'Rangsang warna', utama: angka(x.nilai, 0), labelUtama: 'milidetik, rata-rata', rincian: [[angka(Math.min(...h.cat), 0) + ' ms', 'tercepat'], [String(h.cat.length), 'percobaan']], ringkas: `rata-rata ${angka(x.nilai, 0)} milidetik` }); } });
    } else if (tes === 'konsentrasi') {
      const [m, a] = (nilaiRadio('macam') || 'schulte-5').split('-'), F = M.fokus;
      if (m === 'schulte') aktif = F.tesSchulte(berjalan, { sisi: Number(a), onSelesai: (h) => { const x = F.hasilSchulte(siapkanHasil(), h), d = angka(x.nilai, 1) + ' detik'; catat({ sesi: `Tabel Schulte ${a} × ${a}`, hasil: d }, { sesi: `Tabel Schulte ${a} × ${a}`, utama: angka(x.nilai, 1), labelUtama: 'detik', rincian: [[String(h.salah), 'salah ketuk']], ringkas: `tabel Schulte ${a} × ${a} selesai dalam ${d}` }); } });
      else if (m === 'stroop') aktif = F.tesStroop(berjalan, { jumlah: Number(a), onSelesai: (h) => { const x = F.hasilStroop(siapkanHasil(), h); catat({ sesi: 'Warna kata', hasil: `${angka(x.tepat)}%, ${angka(x.nilai, 0)} ms` }, { sesi: 'Tes warna kata (Stroop)', utama: angka(x.tepat) + '%', labelUtama: 'ketepatan', rincian: [[angka(x.nilai, 0) + ' ms', 'waktu per jawaban']], ringkas: `tes warna kata tepat ${angka(x.tepat)}%` }); } });
      else aktif = F.tesTitik(berjalan, { menit: Number(a), onSelesai: (h) => { const x = F.hasilTitik(siapkanHasil(), h); catat({ sesi: `Titik empat, ${a} menit`, hasil: `${x.nilai} baris, ${angka(x.tepat)}%` }, { sesi: `Titik empat, ${a} menit`, utama: String(x.nilai), labelUtama: 'baris selesai', rincian: [[angka(x.tepat) + '%', 'ketepatan']], ringkas: `${x.nilai} baris titik empat dengan ketepatan ${angka(x.tepat)}%` }); } });
    } else if (tes === 'hafalan') {
      const [m, a] = (nilaiRadio('macam') || 'kata-20').split('-');
      if (m === 'angka') aktif = M.hafal.tesAngka(berjalan, { balik: a === 'balik', onSelesai: (h) => { const x = M.hafal.hasilAngka(siapkanHasil(), h), n = a === 'balik' ? 'Angka terbalik' : 'Deret angka'; catat({ sesi: n, benar: x.benar, nilai: x.terbaik }, { sesi: n, utama: String(x.terbaik), labelUtama: 'angka terpanjang yang diingat', rincian: [[String(x.benar), 'deret benar']], ringkas: `mengingat ${x.terbaik} angka` }); } });
      else {
        const [nKelompok, nKata, detik, menit] = a === '20' ? [5, 4, 180, 6] : [4, 3, 90, 3];
        aktif = M.hafal.layarHafal(berjalan, { nKelompok, nKata, detik, lanjut: (siap) => { ruang.scrollIntoView({ block: 'start' }); aktif = M.pg.tesPilihan(berjalan, { siap, menit, onSelesai: (h) => { const nilai = M.pg.hasilPilihan(siapkanHasil(), h, { lalu: lalu(`${h.jumlah} kata`) }); catat({ sesi: `${h.jumlah} kata`, benar: h.benar, jumlah: h.jumlah, nilai, dijawab: h.jawab.filter((q) => q != null).length / h.jumlah }, { sesi: `${h.jumlah} kata`, utama: String(nilai), labelUtama: 'nilai dari 100', rincian: [[`${h.benar}/${h.jumlah}`, 'kata diingat']], ringkas: `mengingat ${h.benar} dari ${h.jumlah} kata` }); } }); } });
      }
    } else {
      const [jumlah, menit] = (nilaiRadio('paket') || '10x5').split('x').map(Number);
      const mode = $('#mode') ? $('#mode').value : 'campuran';
      const sesiPg = `${jumlah} soal${mode && mode !== 'campuran' ? ', ' + $('#mode').selectedOptions[0].textContent.toLowerCase() : ''}`;
      aktif = M.pg.tesPilihan(berjalan, {
        tes, buat: M.buat, jumlah, menit, mode, onSelesai: (h) => {
          const nilai = M.pg.hasilPilihan(siapkanHasil(), h, { lalu: lalu(sesiPg), latih: latihJenis });
          riwayat.tambah(tes, { sesi: sesiPg, benar: h.benar, jumlah, nilai, dijawab: h.jawab.filter((q) => q != null).length / jumlah });
          pasangBagikan({
            sesi: sesiPg, utama: String(nilai), labelUtama: 'nilai dari 100',
            rincian: [[`${h.benar}/${jumlah}`, 'jawaban benar'], [waktu(Math.round(h.durasi || 0)), 'waktu']],
            ringkas: `nilai ${nilai} dari 100, ${h.benar} dari ${jumlah} benar`,
          });
          gambarRiwayat();
        },
      });
    }
  }
  $('#mulai').addEventListener('click', mulai);
  const kustom = $('#kustom-isian');
  // Ringkasan pengaturan di samping tombol mulai, supaya terlihat walaupun pilihannya sudah tergulir.
  function ringkasSetelan() {
    const r = $('#ringkas-setelan'); if (!r) return;
    const t = [...persiapan.querySelectorAll('input[type=radio]:checked')].map((x) => { const s = x.nextElementSibling, b = s && s.querySelector('b'), k = s && s.querySelector('small'); return x.value === 'kustom' && kustom ? `${$('#lajur').value} lajur, ${$('#detik').value} detik` : [b && b.textContent, k && k.textContent].filter(Boolean); }).flat();
    const m = $('#mode'); if (m && m.value !== 'campuran') t.splice(1, 1, m.selectedOptions[0].textContent);
    r.replaceChildren(el('b', {}, t[0] || 'Siap?'), document.createTextNode(t[1] ? ' ' + t[1] : ''));
  }
  persiapan.addEventListener('change', () => { if (kustom) kustom.hidden = nilaiRadio('preset') !== 'kustom'; ringkasSetelan(); });
  persiapan.addEventListener('input', ringkasSetelan);
  // Latihan pasangan angka yang lambat, ditawarkan setelah datanya cukup.
  if (tes === 'kraepelin') import('./analisis.js?v=93e3cd97c5').then((A) => {
    const q = A.pasanganLemah(A.muatPasangan(), 8); if (q.length < 3) return; M.lemah = q.map((x) => x.k);
    const w = persiapan.querySelector('.pilihan-kartu'); if (w) w.append(el('label', {}, el('input', { type: 'radio', name: 'preset', value: 'lemah' }), el('span', {}, el('b', {}, 'Pasangan lemah'), el('small', {}, '3 menit, pasangan angka yang memperlambatmu'))));
    if (/preset=lemah/.test(location.hash)) terapkan(location.hash.slice(1));
  });
  const program = () => { let ada = false; try { ada = !!localStorage.getItem('psikotesku:program'); } catch (e) { /* abaikan */ } if (!ada) return; import('./t-program.js?v=f7ac02d939').then((m) => { const lama = persiapan.querySelector('.pita-program'); if (lama) lama.remove(); const x = m.pita(tes, AKAR); if (x) { persiapan.prepend(x.simpul); if (!location.hash) terapkan(x.butir.s); } }); };
  terapkan(location.hash.slice(1)); ringkasSetelan(); program();
  window.addEventListener('hashchange', () => { if (!berjalan.hidden) return; if (terapkan(location.hash.slice(1))) { program(); tampil('persiapan'); } });
  gambarRiwayat();
}
if ('serviceWorker' in navigator && cfg.sw) navigator.serviceWorker.register(cfg.sw).catch(() => {});

// Statistik kunjungan anonim (GoatCounter, tanpa cookie, tanpa isian). Kodenya: /alatku/assets/stat.js
;(function () { try { if (location.hostname === 'urusanku.id' && !window.__rStatMuat) { window.__rStatMuat = 1; var s = document.createElement('script'); s.src = '/alatku/assets/stat.js'; s.async = true; (document.head || document.documentElement).appendChild(s); } } catch (e) { /* abaikan */ } })();
