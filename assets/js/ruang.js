// Soal ruang (spasial): putaran dan cermin, jaring-jaring kubus, mencocokkan kubus, menghitung kubus, dan potongan bangun.
import { svg } from './figur.js?v=d77a97dedf';
const T = '#22252A';
const B = (x) => Math.round(x * 100) / 100;
const mod = (a, n) => ((a % n) + n) % n;

// ================================================================ putaran dan cermin
const POLI = [
  ['11', '01', '01'], ['011', '110'], ['110', '010', '011'].slice(0, 3), ['11', '11', '01'], ['0100', '1111'], ['1000', '1111'], ['110', '011', '010'], ['1100', '0111'], ['111', '001', '001', '001'].slice(0, 4), ['11', '01', '11', '01'],
];
function gambarPoli(p, a, cermin, tanda) {
  const h = p.length, w = p[0].length, s = 62 / Math.max(3.2, Math.hypot(w, h) * 0.92), ox = 50 - (w * s) / 2, oy = 50 - (h * s) / 2;
  let o = '', k = 0;
  p.forEach((b, y) => [...b].forEach((c, x) => { if (c === '1') { o += `<rect x="${B(ox + x * s)}" y="${B(oy + y * s)}" width="${B(s)}" height="${B(s)}" fill="${k === tanda ? T : '#DDE1E7'}" stroke="${T}" stroke-width="2" stroke-linejoin="round"/>`; k++; } }));
  return svg(`<g transform="rotate(${mod(a, 360)} 50 50)${cermin ? ' translate(100 0) scale(-1 1)' : ''}">${o}</g>`);
}
const barisPoli = (p) => p.join('/');
const putarPoli = (p) => p[0].split('').map((_, x) => p.map((b) => b[x]).reverse().join(''));
const cerminPoli = (p) => p.map((b) => [...b].reverse().join(''));
function kiral(p) { let q = cerminPoli(p); for (let i = 0; i < 4; i++) { if (barisPoli(q) === barisPoli(p)) return false; q = putarPoli(q); } return true; }
const POLI_KIRAL = POLI.filter(kiral);
function soalPutar(r) {
  const p = r.pilih(POLI_KIRAL), n = p.join('').replace(/0/g, '').length, tanda = r() < 0.5 ? r.int(0, n - 1) : -1;
  const sudut = r.kocok([45, 90, 135, 180, 225, 270, 315]), benar = gambarPoli(p, sudut[0], false, tanda), salah = sudut.slice(1, 5).map((a) => gambarPoli(p, a, true, tanda));
  const opsi = r.kocok([benar, ...salah]);
  return { tanya: `<span class="fig-teks">Gambar mana yang sama dengan contoh, hanya diputar?</span><span class="fig-satu">${gambarPoli(p, 0, false, tanda)}</span>`, opsi, kunci: opsi.indexOf(benar), jelas: `Jawaban yang benar adalah contoh yang diputar ${sudut[0]}° searah jarum jam. Empat gambar lain adalah bayangan cerminnya.`, gambar: true };
}

// ================================================================ kubus
// sumbu: x ke kanan, y ke bawah, z ke arah pengamat. Setiap sisi: arah luar n, arah kanan gambar r, arah bawah gambar d.
const kali = (v, k) => v.map((x) => x * k + 0);
const kunciV = (v) => v.map((x) => x + 0).join(',');
const LAMBANG = {
  lingkaran: [1, (f) => `<circle cx=".5" cy=".5" r=".24" fill="${f ? T : '#fff'}" stroke="${T}" stroke-width=".07"/>`],
  plus: [1, () => `<path d="M.5 .22V.78M.22 .5H.78" stroke="${T}" stroke-width=".13" fill="none"/>`],
  silang: [1, () => `<path d="M.27 .27L.73 .73M.73 .27L.27 .73" stroke="${T}" stroke-width=".12" fill="none"/>`],
  persegi: [1, () => `<rect x=".28" y=".28" width=".44" height=".44" fill="${T}"/>`],
  cincin: [1, () => `<circle cx=".5" cy=".5" r=".27" fill="none" stroke="${T}" stroke-width=".07"/><circle cx=".5" cy=".5" r=".09" fill="${T}"/>`],
  kosong: [1, () => ''],
  garis: [2, () => `<path d="M.5 .16V.84" stroke="${T}" stroke-width=".13" fill="none"/>`],
  duaGaris: [2, () => `<path d="M.36 .2V.8M.64 .2V.8" stroke="${T}" stroke-width=".09" fill="none"/>`],
  panah: [4, () => `<path d="M.5 .84V.36" stroke="${T}" stroke-width=".11" fill="none"/><path d="M.5 .12L.74 .42H.26z" fill="${T}"/>`],
  segitiga: [4, () => `<path d="M.5 .2L.8 .76H.2z" fill="${T}"/>`],
  siku: [4, () => `<path d="M0 0H1L0 1z" fill="${T}"/>`],
  setengah: [4, () => `<path d="M0 .5H1V1H0z" fill="${T}"/>`],
  titikPojok: [4, () => `<circle cx=".26" cy=".26" r=".13" fill="${T}"/>`],
};
const SIMETRI1 = ['lingkaran', 'plus', 'silang', 'persegi', 'cincin', 'kosong'], BERARAH = ['garis', 'duaGaris', 'panah', 'segitiga', 'siku', 'setengah', 'titikPojok'];
const lukisLambang = (nama) => LAMBANG[nama][1](nama === 'lingkaran');

// proyeksi isometris: sisi depan (z+) di kiri, sisi kanan (x+) di kanan, sisi atas (y-)
const PR = (v) => [(v[0] - v[2]) * 0.866, v[0] * 0.5 + v[1] + v[2] * 0.5];
const TAMPAK = ['0,0,1', '1,0,0', '0,-1,0'];
const DASAR = { '0,0,1': [[1, 0, 0], [0, 1, 0]], '1,0,0': [[0, 0, -1], [0, 1, 0]], '0,-1,0': [[1, 0, 0], [0, 0, 1]] };
function gambarKubus(sisi, skala = 38) {
  let o = '';
  for (const k of TAMPAK) {
    const s = sisi[k], n = k.split(',').map(Number), [r, d] = s ? [s.r, s.d] : DASAR[k];
    const pj = [0, 1, 2].map((i) => n[i] * 0.5 - r[i] * 0.5 - d[i] * 0.5), [ex, ey] = PR(pj), [ax, ay] = PR(r), [cx, cy] = PR(d);
    const m = [ax, ay, cx, cy].map((q) => B(q * skala)).concat([B(50 + ex * skala), B(50 + ey * skala)]);
    const [br, bd] = DASAR[k], bp = [0, 1, 2].map((i) => n[i] * 0.5 - br[i] * 0.5 - bd[i] * 0.5), P = (v) => { const [x, y] = PR(v); return `${B(50 + x * skala)},${B(50 + y * skala)}`; };
    const pt = [bp, bp.map((q, i) => q + br[i]), bp.map((q, i) => q + br[i] + bd[i]), bp.map((q, i) => q + bd[i])];
    o += `<polygon points="${pt.map(P).join(' ')}" fill="#fff"/><g transform="matrix(${m.join(' ')})">${s ? lukisLambang(s.l) : ''}</g><polygon points="${pt.map(P).join(' ')}" fill="none" stroke="${T}" stroke-width="2.4" stroke-linejoin="round"/>`;
  }
  return svg(o);
}
// 24 putaran kubus sebagai matriks
const PUTARAN = (() => {
  const out = [], s = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const silang = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  for (const a of s) for (const b of s) if (a[0] * b[0] + a[1] * b[1] + a[2] * b[2] === 0) out.push([a, b, silang(a, b)]);
  return out; // kolom gambar dari sumbu x, y, z
})();
const terap = (M, v) => [0, 1, 2].map((i) => M[0][i] * v[0] + M[1][i] * v[1] + M[2][i] * v[2] + 0);
const putarKubus = (sisi, M) => { const o = {}; for (const [k, s] of Object.entries(sisi)) o[kunciV(terap(M, k.split(',').map(Number)))] = { l: s.l, r: terap(M, s.r), d: terap(M, s.d) }; return o; };
// arah lambang sebagai angka 0..3, disederhanakan menurut simetri lambangnya
function arahKe(k, s) {
  const [br, bd] = DASAR[k] || dasarLain(k), ct = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const q = ct(s.r, br) === 1 ? 0 : ct(s.r, bd) === 1 ? 1 : ct(s.r, br) === -1 ? 2 : 3;
  return q % LAMBANG[s.l][0];
}
function dasarLain(k) { const n = k.split(',').map(Number), i = n.findIndex((x) => x), r = [0, 0, 0], d = [0, 0, 0]; r[(i + 1) % 3] = 1; d[(i + 2) % 3] = 1; return [r, d]; }
const cap = (sisi) => TAMPAK.map((k) => sisi[k].l + arahKe(k, sisi[k])).join('|');
const capSemua = (sisi) => PUTARAN.map((M) => cap(putarKubus(sisi, M)));

// ---------------------------------------------------------------- jaring-jaring
export function lipat(sel) {
  const ada = new Map(sel.map(([x, y]) => [x + ',' + y, true])), hasil = new Map(), antre = [[sel[0], [0, 0, 1], [1, 0, 0], [0, 1, 0]]];
  while (antre.length) {
    const [[x, y], n, r, d] = antre.pop(), k = x + ',' + y;
    if (hasil.has(k)) continue;
    hasil.set(k, { n, r, d });
    for (const [dx, dy, f] of [[1, 0, [r, kali(n, -1), d]], [-1, 0, [kali(r, -1), n, d]], [0, 1, [d, r, kali(n, -1)]], [0, -1, [kali(d, -1), r, n]]]) if (ada.has((x + dx) + ',' + (y + dy))) antre.push([[x + dx, y + dy], ...f]);
  }
  return hasil.size === sel.length && new Set([...hasil.values()].map((h) => kunciV(h.n))).size === 6 ? hasil : null;
}
const rapikan = (sel) => { const mx = Math.min(...sel.map((s) => s[0])), my = Math.min(...sel.map((s) => s[1])); return sel.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[1] - b[1] || a[0] - b[0]); };
const samaBentuk = (sel) => { const v = []; let s = sel; for (let c = 0; c < 2; c++) { for (let i = 0; i < 4; i++) { s = rapikan(s.map(([x, y]) => [-y, x])); v.push(JSON.stringify(s)); } s = rapikan(s.map(([x, y]) => [-x, y])); } return v.sort()[0]; };
const HEKSOMINO = (() => {
  let lapis = [[[0, 0]]];
  for (let n = 1; n < 6; n++) { const m = new Map(); for (const s of lapis) for (const [x, y] of s) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = [x + dx, y + dy]; if (s.some(([u, w]) => u === a[0] && w === a[1])) continue; const t = rapikan([...s, a]), k = samaBentuk(t); if (!m.has(k)) m.set(k, JSON.parse(k)); } lapis = [...m.values()]; }
  return lapis;
})();
export const JARING = HEKSOMINO.filter((s) => lipat(s)), BUKAN = HEKSOMINO.filter((s) => !lipat(s));
function acakSel(r, sel) { let s = sel; for (let i = r.int(0, 3); i > 0; i--) s = s.map(([x, y]) => [-y, x]); if (r() < 0.5) s = s.map(([x, y]) => [-x, y]); return rapikan(s); }
function gambarJaring(sel, isi = () => '', kelas = '') {
  const w = Math.max(...sel.map((s) => s[0])) + 1, h = Math.max(...sel.map((s) => s[1])) + 1, u = Math.min(92 / Math.max(w, h), 26), ox = 50 - (w * u) / 2, oy = 50 - (h * u) / 2;
  return svg(sel.map(([x, y], i) => `<g transform="matrix(${B(u)} 0 0 ${B(u)} ${B(ox + x * u)} ${B(oy + y * u)})">${isi(i)}</g><rect x="${B(ox + x * u)}" y="${B(oy + y * u)}" width="${B(u)}" height="${B(u)}" fill="none" stroke="${T}" stroke-width="1.8"/>`).join(''), kelas);
}
function soalJaringSah(r) {
  const benar = gambarJaring(acakSel(r, r.pilih(JARING))), salah = r.kocok(BUKAN.filter((s) => { const w = Math.max(...s.map((q) => q[0])) + 1, h = Math.max(...s.map((q) => q[1])) + 1; return w < 6 && h < 6; })).slice(0, 4).map((s) => gambarJaring(acakSel(r, s)));
  const opsi = r.kocok([benar, ...salah]);
  return { tanya: '<span class="fig-teks">Gambar mana yang bisa dilipat menjadi kubus?</span>', opsi, kunci: opsi.indexOf(benar), jelas: 'Pada jaring-jaring yang benar, keenam persegi menutup enam sisi yang berbeda. Pada gambar lain ada dua persegi yang jatuh di sisi yang sama.', gambar: true };
}
function soalBerhadapan(r) {
  const sel = acakSel(r, r.pilih(JARING)), l = lipat(sel), hf = r.kocok(['A', 'B', 'C', 'D', 'E', 'F']), i = r.int(0, 5), n = l.get(sel[i].join(',')).n, j = sel.findIndex((s) => kunciV(l.get(s.join(',')).n) === kunciV(kali(n, -1)));
  const teks = (k) => `<text x=".5" y=".72" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size=".62" fill="${T}">${hf[k]}</text>`;
  const opsi = hf.filter((_, k) => k !== i).sort();
  return { tanya: `<span class="fig-teks">Bila jaring-jaring ini dilipat menjadi kubus, huruf apa yang berhadapan dengan huruf ${hf[i]}?</span><span class="fig-satu lega">${gambarJaring(sel, teks)}</span>`, opsi, kunci: opsi.indexOf(hf[j]), jelas: `Setelah dilipat, sisi ${hf[i]} dan sisi ${hf[j]} saling berhadapan. Empat sisi lainnya bersebelahan dengan ${hf[i]}.` };
}
function sisiDari(sel, lam) { const l = lipat(sel), o = {}; sel.forEach((s, i) => { const f = l.get(s.join(',')); o[kunciV(f.n)] = { l: lam[i], r: f.r, d: f.d }; }); return o; }
function soalLipat(r) {
  for (;;) {
    const sel = acakSel(r, r.pilih(JARING)), lam = r.kocok([...r.kocok(SIMETRI1).slice(0, 4), ...r.kocok(BERARAH).slice(0, 2)]), kubus = sisiDari(sel, lam), sah = new Set(capSemua(kubus));
    const lihat = r.kocok(PUTARAN).map((M) => putarKubus(kubus, M)), layak = (k) => TAMPAK.filter((t) => k[t].l !== 'kosong').length === 3;
    const benar = lihat.find(layak); if (!benar) continue;
    const salah = [], capS = new Set([cap(benar)]);
    for (let c = 0; c < 300 && salah.length < 4; c++) {
      // kubus lain: tukar dua sisi atau putar satu lambang, lalu pastikan tampaknya tidak mungkin dari jaring-jaring ini
      const l2 = lam.slice(), a = r.int(0, 5), b = r.int(0, 5); [l2[a], l2[b]] = [l2[b], l2[a]];
      let k2 = putarKubus(sisiDari(sel, l2), r.pilih(PUTARAN));
      if (r() < 0.4) { const t = r.pilih(TAMPAK), s = k2[t]; k2 = { ...k2, [t]: { l: s.l, r: s.d, d: kali(s.r, -1) } }; }
      const cc = cap(k2); if (!layak(k2) || sah.has(cc) || capS.has(cc)) continue;
      capS.add(cc); salah.push(k2);
    }
    if (salah.length < 4) continue;
    const g = gambarKubus(benar), opsi = r.kocok([g, ...salah.map((k) => gambarKubus(k))]);
    return { tanya: `<span class="fig-teks">Kubus mana yang terbentuk dari jaring-jaring ini?</span><span class="fig-satu lega">${gambarJaring(sel, (i) => lukisLambang(lam[i]))}</span>`, opsi, kunci: opsi.indexOf(g), jelas: 'Hanya pada kubus itu letak dan arah ketiga lambangnya cocok dengan jaring-jaring. Pada kubus lain ada sisi yang tertukar, seharusnya berhadapan, atau lambangnya terputar.', gambar: true };
  }
}

// ---------------------------------------------------------------- mencocokkan kubus (gaya IST)
// cocok bila ada putaran yang membuat sisi-sisi yang terlihat tidak saling bertentangan
function mungkinSama(a, b) {
  const A = {}; for (const t of TAMPAK) A[t] = a[t];
  return PUTARAN.some((M) => {
    const p = putarKubus(A, M);
    for (const t of TAMPAK) if (p[t] && (p[t].l !== b[t].l || arahKe(t, p[t]) !== arahKe(t, b[t]))) return false;
    for (const [k, s] of Object.entries(p)) for (const t of TAMPAK) if (k !== t && b[t].l === s.l) return false;
    return true;
  });
}
function soalKubus(r) {
  const sel = JARING[0];
  for (;;) {
    const semua = [...SIMETRI1.filter((x) => x !== 'kosong'), ...BERARAH], kubus = [];
    for (let c = 0; c < 200 && kubus.length < 5; c++) { const k = sisiDari(sel, r.kocok(semua).slice(0, 6)); if (kubus.every((q) => !mungkinSama(q, k) && !mungkinSama(k, q))) kubus.push(k); }
    if (kubus.length < 5) continue;
    const j = r.int(0, 4), asal = kubus[j], c0 = cap(asal);
    const cal = r.kocok(PUTARAN).map((M) => putarKubus(asal, M)).filter((k) => cap(k) !== c0 && TAMPAK.filter((t) => TAMPAK.some((u) => asal[u].l === k[t].l)).length === 2);
    const soal = cal.find((k) => kubus.every((q, i) => (i === j) === mungkinSama(q, k)));
    if (!soal) continue;
    const opsi = kubus.map((k) => gambarKubus(k)); if (new Set(opsi).size < 5) continue;
    return { tanya: `<span class="fig-teks">Kubus ini sama dengan salah satu kubus A sampai E, hanya diputar atau digulingkan. Kubus yang mana?</span><span class="fig-satu">${gambarKubus(soal)}</span>`, opsi, kunci: j, jelas: 'Dua lambang yang terlihat ada juga di kubus jawaban, dengan letak dan arah yang cocok. Satu lambang lain baru terlihat karena kubusnya diputar.', gambar: true };
  }
}

// ================================================================ menghitung kubus
function gambarTumpuk(t) {
  const n = t.length, m = t[0].length, tinggi = Math.max(...t.flat()), u = Math.min(92 / ((n + m) * 0.866), 92 / ((n + m) * 0.5 + tinggi)), P = (x, y, z) => [(x - z) * 0.866 * u, (x + z) * 0.5 * u - y * u];
  const pol = (p, f) => `<polygon points="${p.map(([a, b]) => `${B(a)},${B(b)}`).join(' ')}" fill="${f}" stroke="${T}" stroke-width="1.5" stroke-linejoin="round"/>`;
  let o = ''; const xs = [], ys = [], cat = (p) => { p.forEach(([a, b]) => { xs.push(a); ys.push(b); }); return p; };
  for (let z = 0; z < n; z++) for (let x = 0; x < m; x++) for (let y = 0; y < t[z][x]; y++) {
    o += pol(cat([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)]), '#D7DBE1') + pol(cat([P(x + 1, y, z + 1), P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1)]), '#A9B0BB') + pol(cat([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)]), '#fff');
  }
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  return svg(`<g transform="translate(${B(50 - (x0 + x1) / 2)} ${B(50 - (y0 + y1) / 2)})">${o}</g>`);
}
function soalHitungKubus(r) {
  for (;;) {
    const n = r.int(2, 4), m = r.int(2, 4), mx = r.int(2, 4), t = Array.from({ length: n }, () => new Array(m).fill(0));
    // makin dekat ke pengamat makin rendah, supaya setiap tumpukan terlihat puncaknya
    for (let z = 0; z < n; z++) for (let x = 0; x < m; x++) { const atas = Math.min(z ? t[z - 1][x] : mx, x ? t[z][x - 1] : mx); t[z][x] = z + x === 0 ? mx : Math.max(0, atas - r.pilih([0, 0, 1, 1, 2])); }
    const v = t.flat().reduce((a, b) => a + b, 0), kolom = t.flat().filter(Boolean).length; if (v < 5 || v > 34 || kolom < 4) continue;
    const kurang = Math.min(r.int(0, 4), v - 2), d = (n) => r.kocok([1, 2, 3, 4]).slice(0, n);
    const opsi = [v, ...d(kurang).map((x) => v - x), ...d(4 - kurang).map((x) => v + x)].sort((a, b) => a - b), lapis = []; for (let y = 1; y <= Math.max(...t.flat()); y++) lapis.push(t.flat().filter((h) => h >= y).length);
    return { tanya: `<span class="fig-teks">Berapa jumlah kubus kecil pada susunan ini? Kubus yang tertutup ikut dihitung.</span><span class="fig-satu lega">${gambarTumpuk(t)}</span>`, opsi: opsi.map(String), kunci: opsi.indexOf(v), jelas: `Hitung per lapis dari bawah: ${lapis.join(' + ')} = ${v} kubus.` };
  }
}

// ================================================================ potongan bangun (gaya IST)
const poliSegi = (n, a0 = -90) => Array.from({ length: n }, (_, i) => { const a = ((a0 + (i * 360) / n) * Math.PI) / 180; return [Math.cos(a), Math.sin(a)]; });
const busur = (a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const q = ((a + ((b - a) * i) / n) * Math.PI) / 180; return [Math.cos(q), Math.sin(q)]; });
const BANGUN = {
  persegi: [[0, 0], [1, 0], [1, 1], [0, 1]], 'persegi panjang': [[0, 0], [2, 0], [2, 1], [0, 1]], segitiga: [[0, 0], [1.2, 0], [0.6, -1.05]], 'segitiga siku-siku': [[0, 0], [1.3, 0], [0, -1.3]],
  trapesium: [[0, 0], [2, 0], [1.5, -0.9], [0.5, -0.9]], 'jajar genjang': [[0, 0], [1.5, 0], [2, -0.9], [0.5, -0.9]], 'belah ketupat': [[0, 0], [0.65, -1], [1.3, 0], [0.65, 1]],
  'segi lima': poliSegi(5), 'segi enam': poliSegi(6, 0), 'segi delapan': poliSegi(8, 22.5), lingkaran: poliSegi(72), 'setengah lingkaran': busur(180, 360), 'seperempat lingkaran': [[0, 0], ...busur(180, 270)],
};
const luasPoli = (p) => Math.abs(p.reduce((a, [x, y], i) => { const [u, w] = p[(i + 1) % p.length]; return a + x * w - u * y; }, 0) / 2);
function pusat(p) { let A = 0, X = 0, Y = 0; p.forEach(([x, y], i) => { const [u, w] = p[(i + 1) % p.length], c = x * w - u * y; A += c; X += (x + u) * c; Y += (y + w) * c; }); return [X / (3 * A), Y / (3 * A)]; }
const skala = (p, luas) => { const k = Math.sqrt(luas / luasPoli(p)), [cx, cy] = pusat(p); return p.map(([x, y]) => [(x - cx) * k, (y - cy) * k]); };
function belah(p, q, a) { // garis melalui q bersudut a
  const nx = -Math.sin(a), ny = Math.cos(a), s = (v) => (v[0] - q[0]) * nx + (v[1] - q[1]) * ny, A = [], C = [];
  p.forEach((v, i) => { const w = p[(i + 1) % p.length], sv = s(v), sw = s(w); (sv >= 0 ? A : C).push(v); if (sv * sw < 0) { const t = sv / (sv - sw), m = [v[0] + (w[0] - v[0]) * t, v[1] + (w[1] - v[1]) * t]; A.push(m); C.push(m); } });
  return A.length > 2 && C.length > 2 ? [A, C] : null;
}
const gbrPoli = (p, cx, cy, isi = '#DDE1E7') => `<polygon points="${p.map(([x, y]) => `${B(x + cx)},${B(y + cy)}`).join(' ')}" fill="${isi}" stroke="${T}" stroke-width="2.2" stroke-linejoin="round"/>`;
const putarTitik = (p, a) => { const c = Math.cos(a), s = Math.sin(a), [u, w] = pusat(p); return p.map(([x, y]) => [(x - u) * c - (y - w) * s, (x - u) * s + (y - w) * c]); };
// pasangan yang potongannya kadang bisa disusun menjadi keduanya, atau terlalu mirip: tidak dipasang dalam satu soal
const HAMPIR = [['persegi', 'persegi panjang'], ['persegi panjang', 'jajar genjang'], ['persegi', 'segitiga siku-siku'], ['persegi', 'jajar genjang'], ['jajar genjang', 'trapesium'], ['segitiga', 'belah ketupat'],
  ['segitiga', 'jajar genjang'], ['persegi panjang', 'segitiga siku-siku'], ['lingkaran', 'segi delapan'], ['persegi panjang', 'trapesium'], ['belah ketupat', 'jajar genjang']];
const pilihBangun = (r) => { const o = []; for (const n of r.kocok(Object.keys(BANGUN))) if (o.length < 5 && !HAMPIR.some(([a, b]) => (a === n && o.includes(b)) || (b === n && o.includes(a)))) o.push(n); return o; };
function soalPotongan(r) {
  for (;;) {
    const nama = pilihBangun(r); if (nama.length < 5) continue;
    const j = r.int(0, 4), L = 1900, pk = skala(BANGUN[nama[j]], L), banyak = r.pilih([2, 3, 3, 4]);
    let bagian = [pk];
    for (let c = 0; c < 60 && bagian.length < banyak; c++) {
      bagian.sort((a, b) => luasPoli(b) - luasPoli(a)); const p = bagian[0], h = belah(p, pusat(p).map((v) => v + (r() - 0.5) * 6), r() * Math.PI);
      if (h && h.every((x) => luasPoli(x) > L * (banyak === 4 ? 0.13 : 0.18)) && h.every((x) => { const xs = x.map((v) => v[0]), ys = x.map((v) => v[1]); return luasPoli(x) > 0.24 * Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) ** 2; })) bagian = [...h, ...bagian.slice(1)];
    }
    if (bagian.length < banyak) continue;
    const kocok = r.kocok(bagian).map((p) => putarTitik(p, r.int(0, 11) * (Math.PI / 6))), kotak = kocok.map((p) => { const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]); return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; });
    let x = 6; const tg = Math.max(...kotak.map((k) => k[3] - k[2])) + 12; const isi = kocok.map((p, i) => { const k = kotak[i], s = gbrPoli(p, x - k[0], tg / 2 - (k[2] + k[3]) / 2); x += k[1] - k[0] + 12; return s; }).join('');
    const opsi = nama.map((n) => svg(gbrPoli(skala(BANGUN[n], L), 50, 50, '#fff')));
    return { tanya: `<span class="fig-teks">Bila potongan ini disusun tanpa celah, bangun mana yang terbentuk?</span><span class="fig-lebar"><svg viewBox="0 0 ${B(x)} ${B(tg)}" class="fig polos" aria-hidden="true">${isi}</svg></span>`, opsi, kunci: j, jelas: `${banyak} potongan itu membentuk ${nama[j]}. Perhatikan sudut dan sisi lengkungnya: potongan yang bersisi lengkung hanya cocok untuk bangun yang bersisi lengkung.`, gambar: true };
  }
}

const RAGAM = { putar: [soalPutar], jaring: [soalJaringSah, soalBerhadapan, soalLipat], kubus: [soalKubus], hitung: [soalHitungKubus], potongan: [soalPotongan] };
export function soalRuang(r, mode = 'campuran') {
  const m = mode === 'campuran' ? r.pilih(['putar', 'jaring', 'jaring', 'kubus', 'hitung', 'potongan']) : mode;
  return Object.assign(r.pilih(RAGAM[m])(r), { jenis: { putar: 'Putaran dan cermin', jaring: 'Jaring-jaring kubus', kubus: 'Kubus', hitung: 'Menghitung kubus', potongan: 'Potongan bangun' }[m] });
}
