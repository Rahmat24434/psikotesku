// Pengendali halaman Psikotesku: pengaturan, menjalankan tes, hasil, dan riwayat.
import { $, el, angka, waktu } from './acak.js?v=829d08ebc1';
import { papanKoran, ringkas, tampilHasil, demoKoran } from './koran.js?v=1d3041029e';
import { tesPilihan, hasilPilihan, tesTeliti, hasilTeliti, riwayat } from './pilihan.js?v=b978fde59e';
import { tesWartegg, hasilWartegg } from './wartegg.js?v=05c9b26ead';
import { simulasi, hasilSimulasi } from './simulasi.js?v=b2ad7b8297';
import { tombolBagikan } from './bagikan.js?v=2ec3b12510';
import { kartuAjakan } from './ajakan.js?v=139a5fb8b2';

const cfg = JSON.parse(($('#cfg') || { textContent: '{}' }).textContent);
const ruang = $('#ruang');
const demo = $('#demo');
if (demo) demoKoran(demo);

function nilaiRadio(nama) { const x = document.querySelector(`input[name="${nama}"]:checked`); return x ? x.value : null; }

function gambarRiwayat() {
  const w = $('#riwayat-isi');
  if (!w || !ruang) return;
  const tes = ruang.dataset.tes, r = riwayat.muat(tes);
  if (!r.length) { w.replaceChildren(el('p', { class: 'kecil' }, 'Belum ada riwayat. Hasil latihanmu tersimpan di perangkat ini, tidak dikirim ke mana pun.')); return; }
  const koran = tes === 'kraepelin' || tes === 'pauli';
  const kol = koran ? ['Waktu', 'Sesi', 'Rata-rata', 'Salah'] : tes === 'ketelitian' ? ['Waktu', 'Sesi', 'Benar', 'Ketepatan'] : tes === 'wartegg' ? ['Waktu', 'Sesi', 'Kotak terisi', 'Lama'] : ['Waktu', 'Sesi', 'Benar', 'Nilai'];
  const sel = (x) => (koran ? [angka(x.rata), angka(x.salah, 0)] : tes === 'ketelitian' ? [String(x.benar), angka(x.akurasi) + '%'] : tes === 'wartegg' ? [`${x.terisi}/8`, waktu(x.lama)] : [`${x.benar}/${x.jumlah}`, String(x.nilai)]);
  const hapus = el('button', { type: 'button', class: 'tombol tombol-kecil' }, 'Hapus riwayat');
  hapus.addEventListener('click', () => { riwayat.hapus(tes); gambarRiwayat(); });
  w.replaceChildren(el('div', { class: 'tabel-wadah' }, el('table', { class: 'riwayat' },
    el('thead', {}, el('tr', {}, ...kol.map((k) => el('th', {}, k)))),
    el('tbody', {}, ...r.map((x) => el('tr', {}, el('td', {}, riwayat.tanggal(x.waktu)), el('td', {}, x.sesi), ...sel(x).map((v) => el('td', {}, v))))))), hapus);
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
    if (bagian === 'hasil' && !hasil.querySelector('.kartu-ajakan')) { const k = kartuAjakan(cfg); if (k) hasil.append(k); }
    document.body.classList.toggle('sedang-tes', bagian === 'berjalan');
    if (bagian === 'berjalan') window.addEventListener('beforeunload', jaga); else window.removeEventListener('beforeunload', jaga);
    ruang.scrollIntoView({ block: 'start', behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
  }
  // Nama tes untuk kartu hasil dan untuk kalimat yang dibagikan.
  const NAMA = {
    kraepelin: ['Tes Kraepelin', 'tes Kraepelin'], pauli: ['Tes Pauli', 'tes Pauli'], ketelitian: ['Tes ketelitian', 'tes ketelitian'],
    simulasi: ['Simulasi psikotes', 'simulasi psikotes'], deret: ['Deret angka', 'latihan deret angka'],
    hitungan: ['Hitungan cepat', 'latihan hitungan cepat'], verbal: ['Tes verbal', 'latihan tes verbal'], logika: ['Soal logika', 'latihan soal logika'],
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
      el('button', { type: 'button', class: 'tombol tombol-utama', onclick: mulai }, 'Ulangi dengan pengaturan sama'),
      el('button', { type: 'button', class: 'tombol', onclick: () => tampil('persiapan') }, 'Ubah pengaturan'),
      el('a', { class: 'tombol', href: cfg.saweria, target: '_blank', rel: 'noopener' }, 'Dukung di Saweria'));
  }
  function selesaiKoran(h, sesi) {
    if (aktif) aktif.lepas();
    const x = ringkas(h.interval);
    const wadah = el('div');
    hasil.replaceChildren(wadah, tombolUlang());
    tampil('hasil');
    tampilHasil(wadah, tes, x, h);
    if (x.n) {
      riwayat.tambah(tes, { sesi, rata: x.rata, salah: x.totSalah });
      const satuan = tes === 'kraepelin' ? 'lajur' : 'interval';
      pasangBagikan({
        sesi, utama: angka(x.rata), labelUtama: `rata-rata jawaban per ${satuan}`,
        rincian: [[angka(x.totSalah, 0), 'jawaban salah'], [angka(x.ketelitian) + '%', 'ketelitian'], [angka(x.total, 0), 'jawaban total']],
        ringkas: `rata-rata ${angka(x.rata)} jawaban per ${satuan}, ${angka(x.totSalah, 0)} salah`,
      });
    }
    gambarRiwayat();
  }
  function mulai() {
    const suara = !!($('#suara') && $('#suara').checked);
    tampil('berjalan');
    if (tes === 'kraepelin') {
      let [lajur, detik] = (nilaiRadio('preset') || '10x15').split('x').map(Number);
      if (nilaiRadio('preset') === 'kustom') {
        lajur = Math.min(60, Math.max(2, Number($('#lajur').value) || 10));
        detik = Math.min(90, Math.max(5, Number($('#detik').value) || 15));
      }
      const sesi = `${lajur} lajur, ${detik} detik`;
      aktif = papanKoran(berjalan, { jenis: 'kraepelin', onSelesai: (h) => selesaiKoran(h, sesi) });
      aktif.mulai({ jumlahLajur: lajur, detik, suara });
    } else if (tes === 'pauli') {
      const [menit, interval] = (nilaiRadio('durasi') || '5x30').split('x').map(Number);
      const sesi = `${menit} menit`;
      aktif = papanKoran(berjalan, { jenis: 'pauli', onSelesai: (h) => selesaiKoran(h, sesi) });
      aktif.mulai({ jumlahInterval: Math.round((menit * 60) / interval), interval, suara });
    } else if (tes === 'ketelitian') {
      const menit = Number(nilaiRadio('menit') || 3);
      aktif = tesTeliti(berjalan, {
        menit, onSelesai: (h) => {
          const wadah = el('div');
          hasil.replaceChildren(wadah, tombolUlang());
          tampil('hasil');
          const akurasi = hasilTeliti(wadah, h);
          if (h.benar + h.salah) {
            riwayat.tambah(tes, { sesi: `${angka(h.menit, 1)} menit`, benar: h.benar, akurasi });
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
      aktif = tesWartegg(berjalan, {
        menit, onSelesai: (h) => {
          const wadah = el('div');
          hasil.replaceChildren(wadah, tombolUlang());
          tampil('hasil');
          const x = hasilWartegg(wadah, h);
          riwayat.tambah(tes, { sesi: menit ? `${menit} menit` : 'Tanpa batas waktu', terisi: x.terisi, lama: Math.round(h.durasi) });
          gambarRiwayat();
        },
      });
    } else if (tes === 'simulasi') {
      const paket = nilaiRadio('jenis-sim') || 'lengkap';
      aktif = simulasi(berjalan, {
        paket, suara, onSelesai: (h) => {
          const wadah = el('div');
          hasil.replaceChildren(wadah, tombolUlang());
          tampil('hasil');
          const x = hasilSimulasi(wadah, h, { akar: cfg.akar != null ? cfg.akar : '../' });
          riwayat.tambah(tes, { sesi: paket === 'singkat' ? 'Singkat' : 'Lengkap', benar: x.benar, jumlah: x.jumlah, nilai: x.skor });
          pasangBagikan({
            sesi: paket === 'singkat' ? 'Paket singkat' : 'Paket lengkap', utama: String(x.skor), labelUtama: 'nilai simulasi dari 100',
            rincian: [[`${x.benar}/${x.jumlah}`, 'soal benar'], [waktu(Math.round(h.durasi || 0)), 'waktu']],
            ringkas: `nilai ${x.skor} dari 100, ${x.benar} dari ${x.jumlah} soal benar`,
          });
          gambarRiwayat();
        },
      });
    } else {
      const [jumlah, menit] = (nilaiRadio('paket') || '10x5').split('x').map(Number);
      const mode = $('#mode') ? $('#mode').value : 'campuran';
      aktif = tesPilihan(berjalan, {
        tes, jumlah, menit, mode, onSelesai: (h) => {
          const wadah = el('div');
          hasil.replaceChildren(wadah, tombolUlang());
          tampil('hasil');
          const nilai = hasilPilihan(wadah, h);
          riwayat.tambah(tes, { sesi: `${jumlah} soal${mode && mode !== 'campuran' ? ', ' + mode : ''}`, benar: h.benar, jumlah, nilai });
          pasangBagikan({
            sesi: `${jumlah} soal${mode && mode !== 'campuran' ? ', ' + mode : ''}`, utama: String(nilai), labelUtama: 'nilai dari 100',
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
  if (kustom) document.querySelectorAll('input[name=preset]').forEach((x) => x.addEventListener('change', () => { kustom.hidden = nilaiRadio('preset') !== 'kustom'; }));
  gambarRiwayat();
}
if ('serviceWorker' in navigator && cfg.sw) navigator.serviceWorker.register(cfg.sw).catch(() => {});

// Statistik kunjungan anonim (GoatCounter, tanpa cookie, tanpa isian). Kodenya: /alatku/assets/stat.js
;(function () { try { if (location.hostname === 'rahmat24434.github.io' && !window.__rStatMuat) { window.__rStatMuat = 1; var s = document.createElement('script'); s.src = '/alatku/assets/stat.js?v=1'; s.async = true; (document.head || document.documentElement).appendChild(s); } } catch (e) { /* abaikan */ } })();
