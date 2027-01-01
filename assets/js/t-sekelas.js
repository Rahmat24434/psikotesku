// Latihan psikotes sekelas: pengajar membuka kelas di laptop, peserta mengerjakan serentak di HP masing-masing, nilainya terkumpul di layar pengajar.
import { el, angka, waktu, bunyi, $ } from './acak.js?v=829d08ebc1';
import { simulasi, hasilSimulasi, nilaiSemua, PAKET, lamaPaket } from './simulasi.js?v=e89ab1a21f';
import { buka, ikut, kirim, baca, kodeBaru, qr } from './sambungan.js?v=421c90df3e';

const ID = 'urusanku-psikotes-', ALAMAT = 'urusanku.id/kelas';
export const PILIHAN = [
  ['Simulasi sesuai lamaran', [['singkat', 'Umum'], ['pabrik-singkat', 'Operator pabrik'], ['ritel-singkat', 'Kasir dan pramuniaga'], ['admin-singkat', 'Staf admin'], ['bank-singkat', 'Bank'], ['bumn-singkat', 'BUMN'], ['polri-singkat', 'Polri dan TNI'], ['lengkap', 'Umum, lengkap']]],
  ['Satu jenis tes', [['kelas-koran', 'Kraepelin'], ['kelas-deret', 'Deret angka'], ['kelas-hitungan', 'Hitungan cepat'], ['kelas-logika', 'Logika'], ['kelas-verbal', 'Verbal'], ['kelas-gambar', 'Gambar'], ['kelas-teliti', 'Ketelitian'], ['tpa-singkat', 'TPA singkat']]],
];
const namaPaket = (k) => { for (const [, L] of PILIHAN) for (const [a, b] of L) if (a === k) return b; return 'Latihan'; };
const bagianPaket = (k) => PAKET[k].map((b) => b.nama);
export const bersih = (n, ada = []) => { const s = String(n || '').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 28) || 'Peserta'; let d = s, k = 2; while (ada.some((x) => x.toLowerCase() === d.toLowerCase())) d = s.slice(0, 24) + ' ' + k++; return d; };
// rata-rata per bagian dan nilai akhir tiap peserta
export function rekap(P, bagian) {
  const L = P.map((p) => { const v = bagian.map((b) => (p.nilai[b] == null ? null : p.nilai[b])), ada = v.filter((x) => x != null); return { nama: p.nama, v, rata: ada.length ? Math.round(ada.reduce((a, b) => a + b, 0) / ada.length) : null, selesai: !!p.selesai, durasi: p.durasi || 0, kecepatan: p.kecepatan || null }; });
  const per = bagian.map((b, i) => { const x = L.map((p) => p.v[i]).filter((y) => y != null); return { nama: b, rata: x.length ? Math.round(x.reduce((a, c) => a + c, 0) / x.length) : null, n: x.length }; });
  const r = L.map((x) => x.rata).filter((x) => x != null);
  return { L: L.slice().sort((a, b) => (b.rata ?? -1) - (a.rata ?? -1) || a.nama.localeCompare(b.nama, 'id')), per, rata: r.length ? Math.round(r.reduce((a, b) => a + b, 0) / r.length) : null };
}
export const csv = (R, bagian) => '\ufeff' + [['Nama', ...bagian, 'Rata-rata', 'Kecepatan per menit', 'Lama (menit)', 'Selesai'], ...R.L.map((x) => [x.nama, ...x.v.map((v) => v ?? ''), x.rata ?? '', x.kecepatan == null ? '' : angka(x.kecepatan), x.durasi ? angka(x.durasi / 60) : '', x.selesai ? 'ya' : 'belum'])].map((b) => b.map((v) => (/[;"\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : v)).join(';')).join('\r\n');
const simpan = (nama, isi, jenis) => { const a = el('a', { href: URL.createObjectURL(new Blob([isi], { type: jenis })), download: nama }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
const terang = async () => { try { return await navigator.wakeLock.request('screen'); } catch (e) { return null; } };

export function halamanSekelas(AKAR = '') {
  const R = $('#sekelas'), T = (k, t, f, x = {}) => el('button', { type: 'button', class: 'tombol' + (k ? ' ' + k : ''), onclick: f, ...x }, t);
  const pesan = (t) => { let p = $('.sk-pesan', R); if (!p) { p = el('p', { class: 'sk-pesan', role: 'status' }); R.prepend(p); } p.textContent = t; p.hidden = !t; };

  // ================================================================ pengajar
  function pilih() {
    document.body.classList.remove('sedang-tes', 'sk-penuh'); let paket = 'singkat';
    const ringkas = el('p', { class: 'sk-isi' }), kartu = PILIHAN.map(([judul, L]) => el('fieldset', { class: 'sk-pil' }, el('legend', {}, judul), el('div', {}, ...L.map(([k, n]) => { const i = el('input', { type: 'radio', name: 'sk-paket', value: k, checked: k === paket }); i.addEventListener('change', () => { paket = k; isi(); }); return el('label', {}, i, el('span', {}, el('b', {}, n), el('small', {}, `${lamaPaket(k)} menit`))); }))));
    const isi = () => { ringkas.textContent = `Isinya: ${bagianPaket(paket).map((x) => (/^[A-Z]{2,}|Kraepelin|Pauli|Excel|AKHLAK/.test(x) ? x : x.toLowerCase())).join(', ')}.`; }; isi();
    const tb = T('tombol-utama tombol-besar', 'Buka kelas', async () => { tb.disabled = true; tb.textContent = 'Membuka…'; try { await guru(paket); } catch (e) { pesan(e.message); tb.disabled = false; tb.textContent = 'Buka kelas'; } });
    R.replaceChildren(el('div', { class: 'sk-dua' },
      el('div', { class: 'sk-guru' }, el('h1', {}, 'Latihan psikotes sekelas'), el('p', { class: 'lede' }, 'Pilih tesnya, tampilkan kodenya di proyektor, lalu semua siswa mulai bersamaan di HP masing-masing. Nilainya terkumpul di layarmu.'), ...kartu, ringkas, tb),
      el('div', { class: 'sk-siswa' }, el('h2', {}, 'Punya kode kelas?'), el('p', {}, 'Masukkan kode dari gurumu, lalu tulis namamu.'), formIkut())));
  }
  async function guru(paket) {
    let peer = null, kode = ''; for (let i = 0; !peer; i++) { kode = kodeBaru(); try { peer = await buka(ID + kode); } catch (e) { if (e.type !== 'unavailable-id' || i > 4) throw e; } }
    const P = [], bagian = bagianPaket(paket); let fase = 'lobi', mulai = 0, iv = 0, samar = false, kunci = await terang(); pesan('');
    const cegah = (e) => { if (P.length && fase !== 'tutup') { e.preventDefault(); e.returnValue = ''; } }; addEventListener('beforeunload', cegah);
    document.addEventListener('visibilitychange', async () => { if (!document.hidden && fase !== 'tutup') kunci = await terang(); });
    document.body.classList.add('sedang-tes', 'sk-penuh');
    const hidup = () => P.filter((p) => p.c && p.c.open), tutup = () => { fase = 'tutup'; clearInterval(iv); removeEventListener('beforeunload', cegah); P.forEach((p) => kirim(p.c, { t: 'bubar' })); setTimeout(() => peer.destroy(), 500); if (kunci) kunci.release().catch(() => {}); pilih(); };
    peer.on('connection', (c) => {
      let p = null;
      c.on('data', (x) => {
        const o = baca(x); if (!o) return;
        if (o.t === 'masuk') {
          const id = String(o.id || '').slice(0, 40); p = P.find((y) => y.id === id);
          if (!p) { if (fase === 'hasil') { kirim(c, { t: 'tolak', kata: 'Latihannya sudah selesai. Tunggu kelas berikutnya.' }); return; } if (P.length >= 80) { kirim(c, { t: 'tolak', kata: 'Kelasnya sudah penuh, paling banyak 80 peserta.' }); return; } p = { id, nama: bersih(o.nama, P.map((y) => y.nama)), nilai: {}, ke: -1 }; P.push(p); bunyi(740, 0.08); }
          p.c = c; kirim(c, { t: 'halo', nama: p.nama, paket, judul: namaPaket(paket) }); if (fase === 'jalan' && !p.selesai && p.ke < 0) kirim(c, { t: 'mulai', paket }); gambar();
        } else if (!p) return;
        else if (o.t === 'ke') { p.ke = Math.max(0, Math.min(bagian.length - 1, +o.i | 0)); gambar(); }
        else if (o.t === 'nilai' && o.b && typeof o.b === 'object') { bagian.forEach((b) => { const v = +o.b[b]; if (o.b[b] != null && v >= 0 && v <= 100) p.nilai[b] = Math.round(v); }); if (+o.k > 0) p.kecepatan = Math.min(400, +o.k); if (o.akhir) { p.selesai = true; p.durasi = Math.max(0, Math.min(36000, +o.d || 0)); } if (fase === 'jalan' && hidup().length && P.every((y) => y.selesai || !(y.c && y.c.open))) selesai(); else gambar(); }
      });
      c.on('close', () => { if (p && p.c === c) { p.c = null; if (fase === 'lobi') P.splice(P.indexOf(p), 1); gambar(); } });
    });
    function lobi() {
      const nama = el('ul', { class: 'sk-nama' }), jml = el('h2', {}), tb = T('tombol-utama tombol-besar', 'Mulai serentak', () => { if (!hidup().length) return; fase = 'jalan'; mulai = Date.now(); P.forEach((p) => kirim(p.c, { t: 'mulai', paket })); iv = setInterval(() => { const w = $('.sk-wkt', R); if (w) w.textContent = waktu((Date.now() - mulai) / 1000); }, 1000); gambar(); });
      R.replaceChildren(el('div', { class: 'sk-lobi' },
        el('div', { class: 'sk-ajak' }, el('p', {}, 'Buka di HP'), el('b', { class: 'sk-url' }, ALAMAT), el('p', {}, 'lalu masukkan kode'), el('b', { class: 'sk-kode' }, kode.slice(0, 3) + ' ' + kode.slice(3)), el('div', { class: 'sk-qr' })),
        el('div', { class: 'sk-tunggu' }, el('p', { class: 'sk-jdl' }, `${namaPaket(paket)}, ${lamaPaket(paket)} menit`), jml, nama, el('div', { class: 'sk-aksi' }, tb, T('', 'Tutup kelas', tutup)))));
      qr(`https://urusanku.id/psikotesku/latihan-sekelas/#${kode}`).then((s) => { const q = $('.sk-qr', R); if (q) q.innerHTML = s; }).catch(() => {});
      gambar.lobi = () => { jml.textContent = P.length ? `${P.length} peserta sudah masuk` : 'Menunggu peserta'; nama.replaceChildren(...P.map((p) => el('li', {}, p.nama))); tb.disabled = !P.length; }; gambar.lobi();
    }
    function jalan() {
      const beres = P.filter((p) => p.selesai).length; let w = $('.sk-jalan', R);
      if (!w) { w = el('div', { class: 'sk-jalan' }, el('div', { class: 'sk-atas' }, el('h2', {}), el('span', { class: 'sk-wkt' }, '0:00'), el('span', { class: 'sk-kd' }, 'Kode ' + kode.slice(0, 3) + ' ' + kode.slice(3)), T('', 'Akhiri untuk semua', () => { P.forEach((p) => kirim(p.c, { t: 'henti' })); setTimeout(selesai, 1500); })), el('ul', { class: 'sk-papan' })); R.replaceChildren(w); }
      $('h2', w).textContent = `${beres} dari ${P.length} selesai`;
      $('.sk-papan', w).replaceChildren(...P.map((p) => el('li', { class: p.selesai ? 'beres' : p.c && p.c.open ? '' : 'putus' }, el('b', {}, p.nama), el('span', { class: 'sk-ruas', 'aria-hidden': 'true' }, ...bagian.map((b, i) => el('i', { class: p.selesai || p.nilai[b] != null ? 'ya' : i === p.ke ? 'kini' : '' }))), el('small', {}, p.selesai ? 'Selesai' : !(p.c && p.c.open) ? 'Terputus, akan menyambung sendiri' : p.ke < 0 ? 'Bersiap' : bagian[p.ke]))));
    }
    function selesai() { if (fase === 'hasil' || fase === 'tutup') return; fase = 'hasil'; clearInterval(iv); bunyi(980, 0.3); gambar(); }
    function hasil() {
      const H = rekap(P, bagian), urut = H.per.filter((x) => x.rata != null).sort((a, b) => a.rata - b.rata), lemah = urut[0], adaK = H.L.some((x) => x.kecepatan), nm = (n) => (samar ? n.split(' ').map((k) => k[0] + '•••').join(' ') : n);
      R.replaceChildren(el('div', { class: 'sk-hasil' },
        el('div', { class: 'sk-atas' }, el('h2', {}, `Hasil ${namaPaket(paket).toLowerCase()}`), el('span', {}, `${H.L.filter((x) => x.selesai).length} dari ${P.length} menyelesaikan semuanya`)),
        el('div', { class: 'sk-rk' }, el('div', { class: 'sk-rata' }, el('b', {}, H.rata == null ? '-' : String(H.rata)), el('span', {}, 'rata-rata kelas')),
          el('div', { class: 'sk-per' }, ...H.per.map((x) => el('div', { class: bagian.length > 1 && lemah && x.nama === lemah.nama ? 'lm' : '' }, el('span', {}, x.nama), el('i', {}, el('u', { style: `width:${x.rata || 0}%` })), el('b', {}, x.rata == null ? '-' : String(x.rata)))), bagian.length > 1 && lemah ? el('p', {}, `Yang paling perlu dibahas: ${lemah.nama.toLowerCase()}.`) : null)),
        el('div', { class: 'tabel-wadah' }, el('table', { class: 'riwayat sk-tabel' }, el('thead', {}, el('tr', {}, el('th', {}, 'Nama'), ...bagian.map((b) => el('th', {}, b)), adaK ? el('th', {}, 'Jawaban per menit') : null, el('th', {}, 'Rata-rata'))), el('tbody', {}, ...H.L.map((x) => el('tr', {}, el('td', {}, nm(x.nama)), ...x.v.map((v) => el('td', {}, v == null ? '-' : String(v))), adaK ? el('td', {}, x.kecepatan ? angka(x.kecepatan) : '-') : null, el('td', {}, el('b', {}, x.rata == null ? '-' : String(x.rata)))))))),
        el('div', { class: 'sk-aksi' }, T('tombol-utama', 'Unduh untuk Excel', () => simpan(`nilai-psikotes-${new Date().toISOString().slice(0, 10)}.csv`, csv(H, bagian), 'text/csv;charset=utf-8')), T('', 'Cetak', () => print()), T('', samar ? 'Tampilkan nama' : 'Samarkan nama', () => { samar = !samar; hasil(); }), T('', 'Latihan lagi dengan kelas ini', () => { P.forEach((p) => { p.nilai = {}; p.ke = -1; p.selesai = false; p.kecepatan = null; }); for (let i = P.length - 1; i >= 0; i--) if (!(P[i].c && P[i].c.open)) P.splice(i, 1); P.forEach((p) => kirim(p.c, { t: 'halo', nama: p.nama, paket, judul: namaPaket(paket), lagi: 1 })); fase = 'lobi'; lobi(); }), T('', 'Tutup kelas', tutup))));
    }
    function gambar() { if (fase === 'lobi') gambar.lobi(); else if (fase === 'jalan') jalan(); else if (fase === 'hasil') hasil(); }
    lobi();
  }

  // ================================================================ peserta
  function formIkut(kode = '') {
    const k = el('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', maxlength: '7', placeholder: '6 angka', id: 'sk-kode', value: kode }), n = el('input', { type: 'text', autocomplete: 'name', maxlength: '28', id: 'sk-nama' }), g = el('p', { class: 'sk-galat', role: 'alert' }), b = el('button', { type: 'submit', class: 'tombol tombol-utama tombol-besar' }, 'Masuk kelas');
    try { n.value = sessionStorage.getItem('psikotesku:kelas-nama') || ''; } catch (e) { /* abaikan */ }
    const f = el('form', { class: 'sk-form' }, el('label', { for: 'sk-kode' }, 'Kode kelas'), k, el('label', { for: 'sk-nama' }, 'Nama'), n, b, g);
    f.addEventListener('submit', async (e) => { e.preventDefault(); const kd = k.value.replace(/\D/g, ''); g.textContent = ''; if (kd.length !== 6) { g.textContent = 'Kodenya 6 angka.'; k.focus(); return; } if (!n.value.trim()) { g.textContent = 'Tulis namamu dulu.'; n.focus(); return; } b.disabled = true; b.textContent = 'Menyambung…'; try { sessionStorage.setItem('psikotesku:kelas-nama', n.value.trim()); } catch (x) { /* abaikan */ } try { await siswa(kd, n.value.trim()); } catch (x) { g.textContent = x.message; b.disabled = false; b.textContent = 'Masuk kelas'; } });
    return f;
  }
  function masukSaja(kode) { R.replaceChildren(el('div', { class: 'sk-siswa sk-sendiri' }, el('h1', {}, 'Masuk kelas'), el('p', { class: 'lede' }, 'Tulis namamu, lalu tunggu aba-aba gurumu.'), formIkut(kode))); }
  async function siswa(kode, nama) {
    let id; try { id = sessionStorage.getItem('psikotesku:kelas-id') || ''; if (!id) sessionStorage.setItem('psikotesku:kelas-id', (id = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now())); } catch (e) { id = String(Math.random()).slice(2) + Date.now(); }
    let c = null, peer = null, fase = 'tunggu', ke = -1, nilai = {}, akhir = null, kecepatan = 0, tes = null, usai = false; await sambung(); await terang();
    const cegah = (e) => { if (fase === 'tes') { e.preventDefault(); e.returnValue = ''; } }; addEventListener('beforeunload', cegah);
    async function sambung() { const s = await ikut(ID + kode); c = s.conn; peer = s.peer; c.on('data', (x) => { const o = baca(x); if (o) terima(o); }); c.on('close', putus); kirim(c, { t: 'masuk', id, nama }); lapor(); }
    function putus() { c = null; status(); if (usai) return; let n = 0; const coba = async () => { if (usai || c) return; try { if (peer) peer.destroy(); await sambung(); status(); } catch (e) { if (++n < 40) setTimeout(coba, 4000); } }; setTimeout(coba, 1500); }
    function lapor() { if (ke >= 0 && fase === 'tes') kirim(c, { t: 'ke', i: ke }); if (Object.keys(nilai).length) kirim(c, { t: 'nilai', b: nilai, k: kecepatan, akhir: akhir ? 1 : 0, d: akhir ? akhir.durasi : 0 }); status(); }
    function status() { const s = $('.sk-st', R); if (s) s.textContent = c && c.open ? 'Hasilmu sudah terkirim ke gurumu.' : 'Sedang menyambung ulang untuk mengirim hasilmu. Jangan tutup halaman ini.'; }
    function terima(o) {
      if (o.t === 'halo') { nama = o.nama; if (o.lagi) { nilai = {}; akhir = null; ke = -1; fase = 'tunggu'; } if (fase === 'tunggu') tunggu(o); }
      else if (o.t === 'tolak') { usai = true; peer.destroy(); document.body.classList.remove('sedang-tes'); R.replaceChildren(el('div', { class: 'sk-siswa sk-sendiri' }, el('h1', {}, 'Belum bisa masuk'), el('p', { class: 'lede' }, o.kata), T('tombol-utama', 'Coba kode lain', () => masukSaja('')))); }
      else if (o.t === 'mulai' && fase === 'tunggu' && PAKET[o.paket]) mulai(o.paket);
      else if (o.t === 'henti' && fase === 'tes') { fase = 'dihentikan'; if (tes) tes.akhiri(); setTimeout(() => { if (!akhir) R.replaceChildren(el('div', { class: 'sk-siswa sk-sendiri' }, el('h1', {}, 'Waktunya habis'), el('p', { class: 'lede' }, 'Gurumu mengakhiri latihan. Jawaban yang sudah kamu isi tetap dinilai.'))); document.body.classList.remove('sedang-tes'); }, 400); }
      else if (o.t === 'bubar') { usai = true; if (fase === 'tunggu') { document.body.classList.remove('sedang-tes'); R.replaceChildren(el('div', { class: 'sk-siswa sk-sendiri' }, el('h1', {}, 'Kelasnya sudah ditutup'), T('tombol-utama', 'Masuk kelas lain', () => masukSaja('')))); } }
    }
    function tunggu(o) { document.body.classList.add('sedang-tes'); R.replaceChildren(el('div', { class: 'sk-siap' }, el('p', {}, 'Kamu sudah masuk'), el('h1', {}, nama), el('p', { class: 'sk-jdl' }, `${o.judul}, sekitar ${lamaPaket(o.paket)} menit`), el('ol', {}, ...bagianPaket(o.paket).map((x) => el('li', {}, x))), el('p', { class: 'sk-tg' }, 'Siapkan kertas buram dan tunggu aba-aba gurumu.'))); scrollTo(0, 0); }
    function mulai(paket) {
      fase = 'hitung'; let n = 3; const a = el('b', {}, '3'); R.replaceChildren(el('div', { class: 'sk-321' }, a)); bunyi(660, 0.15);
      const iv = setInterval(() => { n--; if (n > 0) { a.textContent = String(n); bunyi(660, 0.15); return; } clearInterval(iv); bunyi(990, 0.3); fase = 'tes'; ke = 0; lapor(); const w = el('div'); R.replaceChildren(el('div', { class: 'ruang-tes sk-tes' }, w)); tes = simulasi(w, { paket, suara: true, langsung: true, onBagian: (i, h) => { ke = Math.min(i + 1, PAKET[paket].length - 1); nilai = nilaiSemua(h); const k = h.find((x) => x.jenis === 'koran'); if (k && k.h.interval) { const j = k.h.interval.reduce((q, x) => q + (x.jml ?? x.jumlah ?? 0), 0); kecepatan = k.lajur * k.detik ? (j / (k.lajur * k.detik)) * 60 : 0; } lapor(); }, onSelesai: (h) => { if (fase === 'dihentikan') return; fase = 'selesai'; akhir = h; nilai = nilaiSemua(h.hasil); document.body.classList.remove('sedang-tes'); document.body.classList.add('ada-hasil'); const H = el('div', { class: 'hasil' }); R.replaceChildren(el('div', { class: 'ruang-tes' }, el('p', { class: 'sk-st', role: 'status' }), H)); try { hasilSimulasi(H, h, { akar: AKAR }); } catch (e) { H.append(el('p', {}, 'Semua bagian selesai.')); } lapor(); scrollTo(0, 0); } }); }, 1000);
    }
  }
  const dari = () => { const k = location.hash.replace(/\D/g, ''); if (/^#\d{6}$/.test(location.hash)) masukSaja(k); else if (location.hash === '#ikut') masukSaja(''); else pilih(); };
  dari(); addEventListener('hashchange', dari);
}
