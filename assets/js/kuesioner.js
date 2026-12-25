// Mesin kuesioner tanpa jawaban benar atau salah: memilih satu dari dua, tiga, atau empat pernyataan, skala, dan paling/kurang.
import { acak, el, getar } from './acak.js?v=829d08ebc1';

export function tesKuesioner(root, { def, onSelesai }) {
  const r = acak(), butir = def.susun(r), n = butir.length, jawab = new Array(n).fill(null); let i = 0, beres = false; const mulai = performance.now();
  const kepala = el('div', { class: 'tes-kepala' }), bilah = el('div', { class: 'bilah-waktu' }, el('span')), kotak = el('div', { class: 'kues' }), kembali = el('button', { type: 'button', class: 'tombol tombol-kecil', onclick: () => { if (i) { i--; gambar(); } } }, 'Kembali');
  root.replaceChildren(el('div', { class: 'tes-pg' }, kepala, bilah, kotak, el('div', { class: 'deret kues-nav' }, kembali)));
  const lanjut = () => { if (beres) return; if (i < n - 1) { i++; gambar(); } else { beres = true; document.removeEventListener('keydown', kunci); onSelesai({ butir, jawab, durasi: (performance.now() - mulai) / 1000 }); } };
  const pilih = (v) => { if (beres) return; jawab[i] = v; getar(10); tandai(); setTimeout(lanjut, 150); };
  let tombol = [];
  function tandai() { tombol.forEach((t) => t.setAttribute('aria-pressed', String(jawab[i] === t._v))); }
  function gambar() {
    const b = butir[i]; kepala.innerHTML = `<span>${i + 1} dari ${n}</span><span>Jawab spontan</span>`; bilah.firstChild.style.transform = `scaleX(${i / n})`; kembali.disabled = i === 0;
    if (b.jenis === 'pk') { // paling dan kurang menggambarkan diri
      const v = jawab[i] || {}; const baris = b.opsi.map((o, k) => { const p = el('button', { type: 'button', class: 'pk', 'aria-pressed': String(v.p === k), 'aria-label': `Paling: ${o.t}`, onclick: () => set('p', k) }, 'P'), q = el('button', { type: 'button', class: 'pk', 'aria-pressed': String(v.k === k), 'aria-label': `Kurang: ${o.t}`, onclick: () => set('k', k) }, 'K'); return el('div', { class: 'pk-baris' }, p, el('span', {}, o.t), q); });
      const set = (a, k) => { const w = { ...(jawab[i] || {}) }; w[a] = k; const c = a === 'p' ? 'k' : 'p'; if (w[c] === k) delete w[c]; jawab[i] = w; getar(10); if (w.p != null && w.k != null) { gambar(); setTimeout(lanjut, 220); } else gambar(); };
      kotak.replaceChildren(el('p', { class: 'kecil' }, 'Pilih satu yang paling (P) dan satu yang kurang (K) menggambarkan dirimu.'), ...baris); return;
    }
    tombol = b.opsi.map((o, k) => { const t = el('button', { type: 'button', class: b.jenis === 'skala' ? 'skala' : 'opsi-tombol', 'aria-pressed': String(jawab[i] === k), onclick: () => pilih(k) }, b.jenis === 'skala' ? null : el('span', { class: 'huruf' }, 'ABCD'[k]), el('span', {}, o.t || o)); t._v = k; return t; });
    kotak.replaceChildren(el('p', { class: 'tanya' }, b.tanya || 'Mana yang lebih menggambarkan dirimu?'), el('div', { class: b.jenis === 'skala' ? 'skala-deret' : 'opsi' }, ...tombol));
  }
  const kunci = (e) => { if (beres || !root.isConnected || e.ctrlKey || e.metaKey) return; const b = butir[i]; if (b.jenis === 'pk') return; let k = 'abcd'.indexOf(e.key.toLowerCase()); if (k < 0 && /^[1-5]$/.test(e.key)) k = Number(e.key) - 1; if (k >= 0 && k < b.opsi.length) { e.preventDefault(); pilih(k); } };
  document.addEventListener('keydown', kunci); gambar();
  return { akhiri: () => { beres = true; document.removeEventListener('keydown', kunci); } };
}

// ---------- potongan tampilan hasil ----------
export const kepalaHasil = (t) => el('h2', { tabindex: '-1', id: 'judul-hasil' }, t);
export function batang(data, { maks = 100, akhiran = '%' } = {}) {
  return el('div', { class: 'batang-daftar' }, ...data.map(([nama, v, ket, utama]) => el('div', { class: 'batang' + (utama ? ' utama' : '') }, el('span', { class: 'batang-nama' }, nama), el('span', { class: 'batang-isi' }, el('i', { style: `width:${Math.max(1.5, (v / maks) * 100)}%` })), el('b', {}, v + akhiran), ket ? el('small', {}, ket) : null)));
}
// dua kutub: kiri dan kanan berjumlah 100
export function kutub(data) {
  return el('div', { class: 'kutub-daftar' }, ...data.map(([a, pa, b, pb]) => el('div', { class: 'kutub' }, el('span', { class: pa >= pb ? 'menang' : '' }, a, el('b', {}, pa + '%')), el('span', { class: 'kutub-isi' }, el('i', { style: `width:${pa}%` })), el('span', { class: 'kanan ' + (pb > pa ? 'menang' : '') }, b, el('b', {}, pb + '%')))));
}
export const senarai = (judul, isi) => el('div', { class: 'senarai' }, el('h3', {}, judul), el('ul', {}, ...isi.map((x) => el('li', {}, x))));
