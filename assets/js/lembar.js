// Lembar tes Kraepelin dan Pauli untuk dicetak. Angkanya dibuat dari kode lembar, jadi lembar dan kuncinya bisa dicetak ulang.
import { acak, $ } from './acak.js?v=829d08ebc1';
const MACAM = { kraepelin: { judul: 'Lembar latihan tes Kraepelin', kolom: 40, baris: 28, arah: 'Kerjakan dari bawah ke atas. Pindah ke kolom sebelah kanan saat ada aba-aba.' }, pauli: { judul: 'Lembar latihan tes Pauli', kolom: 20, baris: 28, arah: 'Kerjakan dari atas ke bawah, lalu lanjut ke kolom sebelah kanan. Buat garis setiap ada aba-aba.' } };
function halaman(jenis, kode, hal, kunci) {
  const M = MACAM[jenis], r = acak(kode * 97 + hal * 7919 + (jenis === 'pauli' ? 5 : 0)), W = 297, H = 210, x0 = 14, y0 = 33, lb = (W - 2 * x0) / M.kolom, tb = (H - y0 - 12) / M.baris, data = Array.from({ length: M.baris }, () => Array.from({ length: M.kolom }, () => r.int(1, 9)));
  const f = (n) => n.toFixed(2); let s = '';
  for (let b = 0; b < M.baris; b++) {
    s += `<text class="a" y="${f(y0 + tb * (b + 0.72))}" x="${data[b].map((_, k) => f(x0 + lb * (k + 0.34))).join(' ')}">${data[b].join('')}</text>`;
    if (kunci && b < M.baris - 1) s += `<text class="k" y="${f(y0 + tb * (b + 1.2))}" x="${data[b].map((_, k) => f(x0 + lb * (k + 0.72))).join(' ')}">${data[b].map((v, k) => (v + data[b + 1][k]) % 10).join('')}</text>`;
  }
  for (let k = 1; k < M.kolom; k++) s += `<line x1="${f(x0 + lb * k)}" x2="${f(x0 + lb * k)}" y1="${y0}" y2="${H - 11}" class="g${k % 5 === 0 ? ' t' : ''}"/>`;
  return `<svg class="lembar-cetak" viewBox="0 0 ${W} ${H}" role="img" aria-label="${M.judul}${kunci ? ', kunci jawaban' : ''}"><rect width="${W}" height="${H}" fill="#fff"/><text x="${x0}" y="13" class="j">${M.judul}${kunci ? ' (kunci jawaban)' : ''}</text><text x="${x0}" y="19.5" class="p">${M.arah}</text><text x="${x0}" y="27" class="p">Nama: ........................................   Tanggal: ....................   Waktu per kolom: ............ detik</text><text x="${W - x0}" y="13" class="p" text-anchor="end">Kode ${kode}, halaman ${hal}</text><rect x="${x0}" y="${y0}" width="${f(W - 2 * x0)}" height="${f(H - y0 - 11)}" class="b"/>${s}<text x="${W - x0}" y="${H - 5}" class="p" text-anchor="end">urusanku.id/psikotesku</text></svg>`;
}
export function pasangLembar() {
  const w = $('#lembar-hasil'), kode = $('#lembar-kode'), jenis = () => document.querySelector('input[name=lembar-jenis]:checked').value, hal = () => Math.min(5, Math.max(1, Number($('#lembar-hal').value) || 1));
  const gambar = () => { const k = Math.min(9999, Math.max(1, Math.round(Number(kode.value)) || 1)); let o = ''; for (let h = 1; h <= hal(); h++) o += halaman(jenis(), k, h, false); if ($('#lembar-kunci').checked) for (let h = 1; h <= hal(); h++) o += halaman(jenis(), k, h, true); w.innerHTML = o; };
  const baru = () => { kode.value = String(1 + Math.floor(Math.random() * 9999)); gambar(); };
  document.querySelectorAll('input[name=lembar-jenis], #lembar-kunci, #lembar-hal, #lembar-kode').forEach((x) => x.addEventListener('change', gambar));
  $('#lembar-baru').addEventListener('click', baru); $('#lembar-cetak').addEventListener('click', () => window.print()); baru();
}
