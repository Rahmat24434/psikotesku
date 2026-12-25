// Contoh soal tetap untuk halaman penjelasan. Jalankan: node _src/contoh.mjs  (menulis _src/contoh.json)
import fs from 'node:fs';
import { acak } from '../assets/js/acak.js';
import { soalGambar, svg } from '../assets/js/figur.js';
import { soalRuang, JARING } from '../assets/js/ruang.js';
import { soalNumerik } from '../assets/js/cerita.js';
const satu = (s) => `<div class="contoh">${s.tanya.replace(/<span class="fig-teks">/, '<span class="fig-teks">')}<ul class="contoh-opsi${s.gambar ? '' : ' teks'}">${s.opsi.map((o, k) => `<li${k === s.kunci ? ' class="benar"' : ''}>${o}${s.gambar ? `<span>${'ABCDE'[k]}${k === s.kunci ? ', benar' : ''}</span>` : ''}</li>`).join('')}</ul><p><b>Pembahasan:</b> ${s.jelas}</p></div>`;
const kumpul = (fn, d) => `<div class="contoh-soal">${d.map(([m, b]) => satu(fn(acak(b), m))).join('')}</div>`;
const jaring = JARING.map((s) => { const w = Math.max(...s.map((q) => q[0])) + 1, h = Math.max(...s.map((q) => q[1])) + 1, u = 92 / Math.max(w, h, 4), ox = 50 - (w * u) / 2, oy = 50 - (h * u) / 2; return svg(s.map(([x, y]) => `<rect x="${(ox + x * u).toFixed(1)}" y="${(oy + y * u).toFixed(1)}" width="${u}" height="${u}" fill="#E6EDC6" stroke="#22252A" stroke-width="2"/>`).join('')); }).join('');
fs.writeFileSync(new URL('./contoh.json', import.meta.url), JSON.stringify({
  gambar: kumpul(soalGambar, [['deret', 1011], ['matriks', 24], ['beda', 1202]]), spasial: kumpul(soalRuang, [['putar', 12], ['kubus', 5], ['potongan', 77]]), jaring: `<div class="jaring-semua" role="img" aria-label="Sebelas jaring-jaring kubus">${jaring}</div>`,
  cerita: kumpul(soalNumerik, [['cerita', 1105], ['cerita', 1209], ['tabel', 31]]),
}));
