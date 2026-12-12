// Grafik garis sederhana (SVG) untuk hasil kerja per lajur atau per interval.
import { angka } from './acak.js?v=829d08ebc1';
export function grafikGaris(nilai, { salah = null, labelX = 'Lajur', labelY = 'Jawaban', tinggi = 220 } = {}) {
  const W = 640, H = tinggi, kiri = 44, kanan = 14, atas = 14, bawah = 34;
  const n = nilai.length;
  if (!n) return '';
  const maks = Math.max(5, ...nilai, ...(salah || [0]));
  const langkah = maks <= 10 ? 2 : maks <= 25 ? 5 : maks <= 60 ? 10 : 20;
  const atasY = Math.ceil(maks / langkah) * langkah;
  const x = (i) => kiri + (n === 1 ? (W - kiri - kanan) / 2 : (i * (W - kiri - kanan)) / (n - 1));
  const y = (v) => atas + (H - atas - bawah) * (1 - v / atasY);
  const o = [`<svg viewBox="0 0 ${W} ${H}" class="grafik" role="img" aria-label="Grafik ${labelY.toLowerCase()} per ${labelX.toLowerCase()}">`];
  for (let v = 0; v <= atasY; v += langkah) {
    o.push(`<line x1="${kiri}" x2="${W - kanan}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" class="kisi"/><text x="${kiri - 8}" y="${(y(v) + 4).toFixed(1)}" class="sumbu" text-anchor="end">${v}</text>`);
  }
  const tiap = n <= 12 ? 1 : n <= 25 ? 2 : n <= 50 ? 5 : 10;
  for (let i = 0; i < n; i++) if ((i + 1) % tiap === 0 || i === 0) o.push(`<text x="${x(i).toFixed(1)}" y="${H - 12}" class="sumbu" text-anchor="middle">${i + 1}</text>`);
  o.push(`<polyline points="${nilai.map((v, i) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' ')}" class="garis-kerja"/>`);
  nilai.forEach((v, i) => o.push(`<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.2" class="titik-kerja"><title>${labelX} ${i + 1}: ${angka(v, 0)}</title></circle>`));
  if (salah) salah.forEach((v, i) => { if (v > 0) o.push(`<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.6" class="titik-salah"><title>${labelX} ${i + 1}: ${v} salah</title></circle>`); });
  o.push('</svg>');
  return o.join('');
}
