// Grafik SVG untuk hasil latihan. Grafik kerja digambar seperti lembar Kraepelin yang sudah diisi:
// setiap jawaban satu angka di lajurnya, lalu ujung tiap lajur disambungkan garis pulpen merah.
import { angka, el } from './acak.js?v=829d08ebc1';

export function grafikGaris(nilai, { salah = null, labelX = 'Lajur', labelY = 'Jawaban', tinggi = 220 } = {}) {
  const W = 640, H = tinggi, kiri = 44, kanan = 14, atas = 14, bawah = 34;
  const n = nilai.length;
  if (!n) return '';
  const maks = Math.max(5, ...nilai, ...(salah || [0]));
  const langkah = maks <= 10 ? 2 : maks <= 25 ? 5 : maks <= 60 ? 10 : maks <= 120 ? 20 : maks <= 300 ? 50 : 100;
  const atasY = Math.ceil(maks / langkah) * langkah;
  const x = (i) => kiri + (n === 1 ? (W - kiri - kanan) / 2 : (i * (W - kiri - kanan)) / (n - 1));
  const y = (v) => atas + (H - atas - bawah) * (1 - v / atasY);
  const o = [`<svg viewBox="0 0 ${W} ${H}" class="grafik" role="img" aria-label="Grafik ${labelY.toLowerCase()} per ${labelX.toLowerCase()}">`];
  for (let v = 0; v <= atasY; v += langkah) o.push(`<line x1="${kiri}" x2="${W - kanan}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" class="kisi"/><text x="${kiri - 8}" y="${(y(v) + 4).toFixed(1)}" class="sumbu" text-anchor="end">${v}</text>`);
  const tiap = n <= 12 ? 1 : n <= 25 ? 2 : n <= 50 ? 5 : 10;
  for (let i = 0; i < n; i++) if ((i + 1) % tiap === 0 || i === 0) o.push(`<text x="${x(i).toFixed(1)}" y="${H - 12}" class="sumbu" text-anchor="middle">${i + 1}</text>`);
  o.push(`<polyline points="${nilai.map((v, i) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' ')}" class="garis-kerja"/>`);
  nilai.forEach((v, i) => o.push(`<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${i === n - 1 ? 5 : 3.2}" class="titik-kerja"><title>${labelX} ${i + 1}: ${angka(v, 0)}</title></circle>`));
  if (salah) salah.forEach((v, i) => { if (v > 0) o.push(`<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.6" class="titik-salah"><title>${labelX} ${i + 1}: ${v} salah</title></circle>`); });
  o.push('</svg>');
  return o.join('');
}

// isi: untuk tiap lajur, daftar { v, ok } dari jawaban yang ditulis. lalu: jumlah per lajur sesi sebelumnya.
export function svgKerja({ jml, salah, isi = null, lalu = null, turun = null, lebar = 640, tinggi = 0, satuan = 'Lajur' }) {
  const n = jml.length, W = Math.round(Math.max(280, Math.min(900, lebar))), H = tinggi || (W < 480 ? 250 : 300);
  const kiri = 32, kanan = 10, atas = 26, bawah = 30, maks = Math.max(5, ...jml, ...(lalu || [0]));
  const langkah = maks <= 12 ? 3 : maks <= 30 ? 5 : maks <= 60 ? 10 : maks <= 120 ? 20 : maks <= 300 ? 50 : 100, atasY = Math.ceil((maks * 1.04) / langkah) * langkah;
  const lebarPlot = W - kiri - kanan, slot = lebarPlot / n, tp = H - atas - bawah, x = (i) => kiri + slot * (i + 0.5), y = (v) => atas + tp * (1 - v / atasY), sel = tp / atasY, f = (v) => v.toFixed(1);
  const o = [`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" class="kerja" role="img" aria-label="Jumlah jawaban di ${n} ${satuan.toLowerCase()}. ${satuan} pertama ${jml[0]}, terakhir ${jml[n - 1]}, tertinggi ${Math.max(...jml)}, terendah ${Math.min(...jml)}.">`];
  if (turun) o.push(`<rect x="${f(kiri + slot * turun.mulai)}" y="${atas - 18}" width="${f(slot * (n - turun.mulai))}" height="${f(tp + 18)}" class="kj-turun"/><text x="${f(Math.min(W - kanan - 4, kiri + slot * turun.mulai + 6))}" y="${atas - 5}" class="kj-catat"${kiri + slot * turun.mulai + 110 > W ? ' text-anchor="end"' : ''}>turun ${angka(turun.persen, 0)}%</text>`);
  for (let v = 0; v <= atasY; v += langkah) o.push(`<line x1="${kiri}" x2="${W - kanan}" y1="${f(y(v))}" y2="${f(y(v))}" class="kisi"/><text x="${kiri - 7}" y="${f(y(v) + 4)}" class="sumbu" text-anchor="end">${v}</text>`);
  const w = Math.min(slot * 0.86, 20), huruf = Math.min(sel * 1.12, w * 1.25, 17), pakaiAngka = isi && huruf >= 6.4;
  for (let i = 0; i < n; i++) {
    const L = isi ? isi[i] : null;
    if (pakaiAngka && L) o.push(`<text class="kj-tulis" font-size="${f(huruf)}" text-anchor="middle">${L.map((j, k) => `<tspan x="${f(x(i))}" y="${f(y(k + 0.5) + huruf * 0.34)}"${j.ok ? '' : ' class="keliru"'}>${j.v}</tspan>`).join('')}</text>`);
    else {
      o.push(`<rect x="${f(x(i) - w / 2)}" y="${f(y(jml[i]))}" width="${f(w)}" height="${f(Math.max(0, y(0) - y(jml[i])))}" class="kj-batang"/>`);
      if (L) L.forEach((j, k) => { if (!j.ok) o.push(`<rect x="${f(x(i) - w / 2)}" y="${f(y(k + 1))}" width="${f(w)}" height="${f(Math.max(2.4, sel))}" class="kj-salah"/>`); });
      else if (salah[i]) o.push(`<rect x="${f(x(i) - w / 2)}" y="${f(y(jml[i]))}" width="${f(w)}" height="${f(Math.max(2.4, sel * salah[i]))}" class="kj-salah"/>`);
    }
  }
  if (lalu && lalu.length > 1) o.push(`<polyline points="${lalu.map((v, i) => f(x(((i + 0.5) / lalu.length) * n - 0.5)) + ',' + f(y(v))).join(' ')}" class="kj-lalu"/>`);
  o.push(`<polyline points="${jml.map((v, i) => f(x(i)) + ',' + f(y(v) - 5)).join(' ')}" class="kj-pena"/>`);
  if (slot >= 13) jml.forEach((v, i) => o.push(`<circle cx="${f(x(i))}" cy="${f(y(v) - 5)}" r="${slot > 22 ? 3.4 : 2.4}" class="kj-ujung"/>`));
  const tiap = slot >= 22 ? 1 : slot >= 13 ? 2 : slot >= 7 ? 5 : 10;
  for (let i = 0; i < n; i++) if ((i + 1) % tiap === 0 || i === 0) o.push(`<text x="${f(x(i))}" y="${H - 10}" class="sumbu" text-anchor="middle">${i + 1}</text>`);
  o.push('</svg>');
  return { svg: o.join(''), kiri, slot, W, H, y };
}

// Menggambar grafik kerja mengikuti lebar wadah, dengan keterangan saat lajur disentuh atau dilewati tetikus.
export function pasangKerja(wadah, d) {
  const bingkai = el('div', { class: 'kerja-bingkai' }), tip = el('div', { class: 'kerja-tip', hidden: true }), garis = el('i', { class: 'kerja-garis', hidden: true });
  wadah.replaceChildren(bingkai, garis, tip);
  let g = null, w0 = 0;
  const gambar = () => { const w = wadah.clientWidth || 640; if (w === w0) return; w0 = w; g = svgKerja({ ...d, lebar: w }); bingkai.innerHTML = g.svg; };
  gambar();
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(gambar).observe(wadah);
  const tampil = (e) => {
    const k = bingkai.getBoundingClientRect(), skala = k.width / g.W, i = Math.floor(((e.clientX - k.left) / skala - g.kiri) / g.slot);
    if (i < 0 || i >= d.jml.length) return sembunyi();
    const px = (g.kiri + g.slot * (i + 0.5)) * skala;
    tip.replaceChildren(el('b', {}, `${d.satuan || 'Lajur'} ${i + 1}`), document.createTextNode(` ${angka(d.jml[i], 0)} jawaban${d.salah[i] ? `, ${d.salah[i]} salah` : ''}`));
    tip.hidden = garis.hidden = false; garis.style.left = px + 'px';
    tip.style.left = Math.max(4, Math.min(k.width - tip.offsetWidth - 4, px - tip.offsetWidth / 2)) + 'px';
  };
  const sembunyi = () => { tip.hidden = garis.hidden = true; };
  bingkai.addEventListener('pointermove', tampil); bingkai.addEventListener('pointerdown', tampil); bingkai.addEventListener('pointerleave', sembunyi);
  return wadah;
}
