// Tes input data: salin data pelanggan atau barang secepat dan setepat mungkin, seperti tes staf administrasi dan kasir.
import { acak, el, angka, waktu, getar } from './acak.js?v=829d08ebc1';

const DEPAN = 'Andi Budi Citra Dewi Eko Fajar Gita Hendra Indah Joko Kartika Lukman Maya Nur Oki Putri Rahma Sari Tono Umar Vina Wawan Yusuf Zahra Bagus Dian Fitri Galih Hasan Irma'.split(' ');
const BELAKANG = 'Pratama Wijaya Lestari Santoso Hidayat Nugroho Permata Saputra Anggraini Setiawan Maulana Rahmawati Kurniawan Safitri Ramadhan Wibowo Puspita Hakim Utami Siregar Manurung Tanjung'.split(' ');
const KOTA = 'Banjarmasin Surabaya Bandung Makassar Medan Semarang Pontianak Palembang Denpasar Yogyakarta Balikpapan Manado Padang Malang Kupang Ambon Tanjung Cirebon'.split(' ');
const BARANG = ['Kertas A4 80 g', 'Tinta printer hitam', 'Map plastik biru', 'Stapler besar', 'Pulpen gel 0,5', 'Lakban bening', 'Buku kas folio', 'Amplop cokelat F4', 'Baterai AA isi 4', 'Kabel USB 2 m', 'Lampu LED 12 W', 'Sapu lidi panjang', 'Sabun cair 1 L', 'Galon air 19 L', 'Gula pasir 1 kg', 'Beras 5 kg', 'Kopi bubuk 200 g', 'Teh celup isi 25'];
const dua = (n) => String(n).padStart(2, '0'), ribu = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export function rekaman(r, jenis) {
  if (jenis === 'barang') return [['Kode', `${r.pilih(['KB', 'AT', 'SP', 'RT'])}-${r.int(1000, 9999)}-${r.pilih('ABCDEFGH'.split(''))}`, 'text'], ['Nama barang', r.pilih(BARANG), 'text'], ['Jumlah', String(r.int(2, 480)), 'numeric'], ['Harga satuan', ribu(r.int(12, 9800) * 100), 'text']];
  return [['Nama', `${r.pilih(DEPAN)} ${r.pilih(BELAKANG)}`, 'text'], ['Nomor HP', `08${r.pilih(['12', '13', '21', '52', '57', '95'])}${Array.from({ length: 8 }, () => r.int(0, 9)).join('')}`, 'numeric'], ['Kota', r.pilih(KOTA), 'text'], ['Tanggal', `${dua(r.int(1, 28))}/${dua(r.int(1, 12))}/${r.int(2024, 2027)}`, 'text']];
}
const rapi = (t) => t.trim().replace(/\s+/g, ' ');

export function tesInput(root, { jenis = 'pelanggan', menit = 3, onSelesai }) {
  const r = acak(), data = []; let R = null, selesai = false, raf = 0; const mulai = performance.now(), batas = menit * 60000;
  const kepala = el('div', { class: 'tes-kepala' }), bilah = el('div', { class: 'bilah-waktu' }, el('span')), form = el('form', { class: 'kt-form', autocomplete: 'off' });
  root.replaceChildren(el('div', { class: 'tes-pg' }, kepala, bilah, form, el('p', { class: 'kecil hanya-desktop' }, 'Tekan Enter untuk pindah kolom dan menyimpan baris.'), el('div', { class: 'koran-bawah' }, el('button', { type: 'button', class: 'tombol tombol-kecil', onclick: () => tuntas(true) }, 'Akhiri'))));
  function baru() {
    R = rekaman(r, jenis); form.replaceChildren(...R.map(([n, v, m], i) => el('label', { class: 'kt-baris' }, el('span', { class: 'kt-nama' }, n), el('b', { class: 'kt-asli' }, v), el('input', { type: 'text', inputmode: m, 'data-i': i, autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': `Ketik ulang ${n}` }))), el('button', { class: 'tombol tombol-utama' }, 'Simpan baris'));
    form.querySelector('input').focus({ preventScroll: true });
  }
  form.addEventListener('keydown', (e) => { if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return; const s = [...form.querySelectorAll('input')], k = s.indexOf(e.target); if (k < s.length - 1) { e.preventDefault(); s[k + 1].focus(); } });
  form.addEventListener('paste', (e) => e.preventDefault());
  form.addEventListener('submit', (e) => { e.preventDefault(); if (selesai) return; simpan(); getar(15); baru(); });
  function simpan() { const isi = [...form.querySelectorAll('input')].map((x) => rapi(x.value)); if (isi.some(Boolean)) data.push(R.map(([n, v], i) => ({ n, v, t: isi[i], ok: isi[i] === v }))); }
  function detak() { if (selesai) return; const lewat = performance.now() - mulai; bilah.firstChild.style.transform = `scaleX(${Math.max(0, 1 - lewat / batas)})`; const t = `<span>${data.length} baris tersimpan</span><span>Sisa ${waktu((batas - lewat) / 1000)}</span>`; if (kepala.innerHTML !== t) kepala.innerHTML = t; if (lewat >= batas) return tuntas(false); raf = requestAnimationFrame(detak); }
  function tuntas(dini) { if (selesai) return; selesai = true; cancelAnimationFrame(raf); const s = [...form.querySelectorAll('input')]; if (s.every((x) => x.value)) simpan(); onSelesai({ data, dini, jenis, menit: Math.min(batas, performance.now() - mulai) / 60000 }); }
  baru(); raf = requestAnimationFrame(detak);
  return { akhiri: () => tuntas(true) };
}
export function ringkasInput(h) { const F = h.data.flat(), b = F.filter((x) => x.ok), huruf = b.reduce((a, x) => a + x.v.length, 0); return { tepat: F.length ? (b.length / F.length) * 100 : 0, kpm: Math.round(h.menit > 0 ? huruf / h.menit : 0), baris: h.data.length }; }
export function hasilInput(w, h) {
  const F = h.data.flat(), benar = F.filter((x) => x.ok), salah = F.filter((x) => !x.ok), huruf = benar.reduce((a, x) => a + x.v.length, 0), tepat = F.length ? (benar.length / F.length) * 100 : 0, kpm = h.menit > 0 ? huruf / h.menit : 0;
  w.replaceChildren(...[el('h2', { tabindex: '-1', id: 'judul-hasil' }, h.dini ? 'Hasil (dihentikan lebih awal)' : 'Hasil tes input data'),
    el('dl', { class: 'ubin-hasil' }, el('div', {}, el('dt', {}, 'Kecepatan'), el('dd', {}, angka(kpm, 0)), el('p', {}, `ketukan benar per menit, ${angka(kpm * 60, 0)} per jam`)), el('div', {}, el('dt', {}, 'Ketelitian'), el('dd', {}, angka(tepat) + '%'), el('p', {}, `${salah.length} isian salah dari ${F.length}`)), el('div', {}, el('dt', {}, 'Baris selesai'), el('dd', {}, String(h.data.length)), el('p', {}, `${angka(h.menit)} menit`))),
    el('ul', { class: 'catatan-hasil' }, el('li', {}, !F.length ? 'Belum ada baris yang tersimpan.' : tepat < 98 ? 'Untuk pekerjaan input data, ketelitian lebih penting daripada kecepatan. Kejar 98% dulu, baru percepat.' : 'Ketelitianmu bagus. Naikkan kecepatan sedikit demi sedikit dengan durasi yang lebih panjang.')),
    salah.length ? el('h3', {}, 'Isian yang salah') : null, salah.length ? el('div', { class: 'tabel-wadah' }, el('table', { class: 'riwayat' }, el('thead', {}, el('tr', {}, ...['Kolom', 'Data asli', 'Yang kamu ketik'].map((t) => el('th', {}, t)))), el('tbody', {}, ...salah.slice(0, 20).map((x) => el('tr', {}, el('td', {}, x.n), el('td', {}, x.v), el('td', {}, x.t || '(kosong)')))))) : null].filter(Boolean));
  w.querySelector('#judul-hasil').focus();
  return { kpm: Math.round(kpm), tepat, baris: h.data.length };
}
