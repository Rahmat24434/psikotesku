// Beranda: isian tanggal tes, kartu program yang sedang berjalan, dan pencarian latihan.
import { $, el } from './acak.js?v=829d08ebc1';
const dua = (n) => String(n).padStart(2, '0'), tgl = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}`; };
export function pasangBeranda(akar) {
  let ada = false; try { ada = !!localStorage.getItem('psikotesku:program'); } catch (e) { /* abaikan */ }
  if (ada) import('./t-program.js?v=f7ac02d939').then((m) => m.kartuBeranda(akar));
  const f = $('#form-tanggal');
  if (f) {
    const t = f.querySelector('input[type=date]'); t.min = tgl(1); t.max = tgl(90);
    f.addEventListener('submit', (e) => { e.preventDefault(); location.href = `${akar}program-latihan/${t.value ? '#t=' + t.value : ''}`; });
  }
  const c = $('#cari-tes'), w = $('#semua-tes');
  if (c && w) {
    const baris = [...w.querySelectorAll('[data-cari]')], kosong = el('p', { class: 'cari-kosong', hidden: true }); c.closest('.cari-baris').after(kosong);
    const saring = () => {
      const q = c.value.toLowerCase().trim().split(/\s+/).filter(Boolean); let n = 0;
      for (const b of baris) { const k = q.every((x) => b.dataset.cari.includes(x)); b.hidden = !k; if (k) n++; }
      for (const g of w.querySelectorAll('.indeks-kelompok')) g.hidden = !g.querySelector('[data-cari]:not([hidden])');
      kosong.hidden = n > 0; if (!n) kosong.textContent = `Tidak ada latihan dengan kata "${c.value.trim()}". Coba kata lain, misalnya angka, gambar, atau bank.`;
    };
    c.addEventListener('input', saring); if (c.value) saring();
  }
}
