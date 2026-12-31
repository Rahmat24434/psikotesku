// Soal gambar: melanjutkan deret, mencari yang berbeda, melengkapi matriks, dan letak titik (topologi).
// Semua gambar dibuat sebagai SVG dari aturan acak, jadi tidak ada soal yang tetap.
// Setiap soal: { tanya, opsi: [svg], kunci, jelas, gambar: true }.
const T = '#22252A', ABU = '#B4BAC4';
const ISI = { kosong: '#fff', abu: ABU, penuh: T };
const NAMA_ISI = { kosong: 'putih', abu: 'abu-abu', penuh: 'hitam' };
const B = (x) => Math.round(x * 100) / 100;
export const svg = (isi, kelas = '') => `<svg viewBox="0 0 100 100" class="fig${kelas ? ' ' + kelas : ''}" aria-hidden="true">${isi}</svg>`;
const mod = (a, n) => ((a % n) + n) % n;

function titikSegi(n, cx, cy, r, putar = 0) {
  const p = [];
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n + (putar * Math.PI) / 180 + (n === 4 ? Math.PI / 4 : 0); p.push(`${B(cx + r * Math.cos(a))},${B(cy + r * Math.sin(a))}`); }
  return p.join(' ');
}
const SEGI = { segitiga: 3, persegi: 4, 'segi lima': 5, 'segi enam': 6, 'segi tujuh': 7, 'segi delapan': 8 };
export function bentuk(nama, cx, cy, r, isi = 'kosong', tebal = 2.6) {
  const g = `fill="${ISI[isi] || isi}" stroke="${T}" stroke-width="${tebal}" stroke-linejoin="round"`;
  if (nama === 'lingkaran') return `<circle cx="${B(cx)}" cy="${B(cy)}" r="${B(r * 0.92)}" ${g}/>`;
  if (nama === 'bintang') { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r * 1.08; p.push(`${B(cx + q * Math.cos(a))},${B(cy + q * Math.sin(a))}`); } return `<polygon points="${p.join(' ')}" ${g}/>`; }
  if (nama === 'belah ketupat') return `<polygon points="${B(cx)},${B(cy - r)} ${B(cx + r * 0.78)},${B(cy)} ${B(cx)},${B(cy + r)} ${B(cx - r * 0.78)},${B(cy)}" ${g}/>`;
  const n = SEGI[nama] || nama, k = n === 3 ? 1.12 : n === 4 ? 1.1 : 1;
  return `<polygon points="${titikSegi(n, cx, cy + (n === 3 ? r * 0.16 : 0), r * k)}" ${g}/>`;
}
const garis = (x1, y1, x2, y2, w = 3.4) => `<line x1="${B(x1)}" y1="${B(y1)}" x2="${B(x2)}" y2="${B(y2)}" stroke="${T}" stroke-width="${w}" stroke-linecap="round"/>`;
const BINGKAI = `<rect x="14" y="14" width="72" height="72" fill="#fff" stroke="${T}" stroke-width="2.6"/>`;

// bangun tak setangkup: bentuknya berbeda di setiap arah putar, dan berbeda dari bayangan cerminnya
const ARAH = {
  panah: garis(50, 82, 50, 24, 5) + `<polygon points="50,12 64,34 36,34" fill="${T}"/>`,
  bendera: garis(38, 86, 38, 14, 4) + `<polygon points="38,14 76,28 38,42" fill="${ABU}" stroke="${T}" stroke-width="2.6" stroke-linejoin="round"/>`,
  siku: `<polyline points="30,18 30,78 70,78" fill="none" stroke="${T}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`,
  setengah: `<circle cx="50" cy="50" r="34" fill="#fff" stroke="${T}" stroke-width="2.6"/><path d="M50 16a34 34 0 0 1 0 68z" fill="${T}"/>`,
  jarum: garis(50, 50, 50, 22, 4) + `<circle cx="50" cy="50" r="5" fill="${T}"/><circle cx="50" cy="19" r="9" fill="#fff" stroke="${T}" stroke-width="2.6"/>`,
  kunci: garis(50, 38, 50, 86, 5) + garis(50, 84, 66, 84, 5) + garis(50, 70, 62, 70, 5) + `<circle cx="50" cy="26" r="13" fill="#fff" stroke="${T}" stroke-width="4"/>`,
  tangga: `<polyline points="24,30 44,30 44,50 62,50 62,72 80,72" fill="none" stroke="${T}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="24" cy="30" r="7" fill="${T}"/>`,
};
const putar = (nama, a, cermin = false) => `<g transform="rotate(${mod(a, 360)} 50 50)${cermin ? ' translate(100 0) scale(-1 1)' : ''}">${ARAH[nama]}</g>`;

function rakit(r, benar, salah, n = 5) {
  const set = [benar];
  for (const s of salah) { if (set.length >= n) break; if (s && !set.includes(s)) set.push(s); }
  if (set.length < n) return null;
  const opsi = r.kocok(set);
  return { opsi, kunci: opsi.indexOf(benar) };
}

// ================================================================ deret gambar
const POSISI8 = [[26, 26], [50, 26], [74, 26], [74, 50], [74, 74], [50, 74], [26, 74], [26, 50]];
const TATA = [[50, 50], [28, 28], [72, 72], [72, 28], [28, 72], [50, 28], [50, 72], [28, 50], [72, 50]];
const ULAR = [[0, 0], [1, 0], [2, 0], [2, 1], [1, 1], [0, 1], [0, 2], [1, 2], [2, 2]];

const DERET = {
  putar(r) {
    const n = r.pilih(Object.keys(ARAH)), d = r.pilih([45, 45, 90, -45, -90]), a0 = 45 * r.int(0, 7), f = (i, x = 0, c) => svg(putar(n, a0 + d * i + x, c));
    return { f, salah: [f(4, d), f(4, -d), f(4, 180), f(4, 45), f(4, -45), f(4, 90), f(4, 0, true), f(4, 135)], jelas: `Gambar berputar ${Math.abs(d)}° ${d > 0 ? 'searah' : 'berlawanan arah'} jarum jam di setiap langkah.` };
  },
  jumlah(r) {
    const b = r.pilih(['lingkaran', 'persegi', 'segitiga', 'bintang']), isi = r.pilih(['kosong', 'penuh', 'abu']), naik = r() < 0.65, a = naik ? r.int(1, 4) : r.int(6, 9);
    const g = (k, bb = b, ii = isi) => svg(k < 1 || k > 9 ? '' : TATA.slice(0, k).map(([x, y]) => bentuk(bb, x, y, 9, ii, 2.2)).join('')), f = (i) => g(naik ? a + i : a - i), v = naik ? a + 4 : a - 4;
    const lain = r.pilih(['lingkaran', 'persegi', 'segitiga', 'bintang'].filter((x) => x !== b)), il = isi === 'penuh' ? 'kosong' : 'penuh';
    return { f, salah: r.kocok([v + 1 <= 9 && g(v + 1), v - 1 >= 1 && g(v - 1), g(v, lain), g(v, b, il), v + 2 <= 9 && g(v + 2), v - 2 >= 1 && g(v - 2)].filter(Boolean)), jelas: `Jumlah ${b} ${naik ? 'bertambah' : 'berkurang'} satu di setiap langkah, jadi berikutnya ada ${v}.` };
  },
  keliling(r) {
    const d = r.pilih([1, 2, 3, -1, -2]), p0 = r.int(0, 7), dua = r() < 0.55, e = dua ? r.pilih([1, 2, -1, -2, 3].filter((x) => x !== d)) : 0, q0 = mod(p0 + r.pilih([3, 4, 5]), 8);
    const g = (p, q = 0) => { const [x, y] = POSISI8[mod(p, 8)], [u, w] = POSISI8[mod(q, 8)]; return svg(BINGKAI + (dua ? `<circle cx="${u}" cy="${w}" r="9" fill="#fff" stroke="${T}" stroke-width="2.8"/>` : '') + `<circle cx="${x}" cy="${y}" r="${dua && x === u && y === w ? 5 : 9}" fill="${T}"/>`); };
    const f = (i) => g(p0 + d * i, q0 + e * i), P = p0 + 4 * d, Q = q0 + 4 * e, ar = (k) => `${Math.abs(k)} posisi ${k > 0 ? 'searah' : 'berlawanan arah'} jarum jam`;
    return { f, salah: r.kocok(dua ? [g(P + 1, Q), g(P - 1, Q), g(P, Q + 1), g(P, Q - 1), g(P + 1, Q + 1), g(Q, P)] : [g(P + 1), g(P - 1), g(P + 2), g(P - 2), g(P + 4)]), jelas: `Titik hitam berpindah ${ar(d)}${dua ? `, titik putih berpindah ${ar(e)}` : ''}.` };
  },
  bergilir(r) {
    const bs = r.kocok(['lingkaran', 'persegi', 'segitiga', 'segi lima', 'bintang']).slice(0, 3), is = r.kocok(['kosong', 'abu', 'penuh']), dalam = r() < 0.5;
    const g = (b, w) => svg(dalam ? bentuk(b, 50, 50, 34, 'kosong') + `<circle cx="50" cy="${b === 'segitiga' ? 56 : 50}" r="10" fill="${ISI[w]}" stroke="${T}" stroke-width="2.4"/>` : bentuk(b, 50, 50, 32, w));
    // bentuk berulang setiap 3 langkah, warna bergantian setiap 2 langkah: enam langkah sebelum pola berulang
    const w = is.slice(0, 2), f = (i) => g(bs[i % 3], w[i % 2]), B5 = bs[5 % 3], W5 = w[1];
    return { f, n: 5, salah: r.kocok([g(B5, w[0]), g(bs[0], W5), g(bs[1], W5), g(bs[0], w[0]), g(bs[1], w[0])]), jelas: `Bentuk berulang setiap tiga langkah (${bs.join(', ')}), sedangkan warna bergantian ${NAMA_ISI[w[0]]} dan ${NAMA_ISI[w[1]]}.` };
  },
  sisi(r) {
    const titik = r() < 0.5, isi = r.pilih(['kosong', 'abu']), turun = r() < 0.4, g = (n, t, w = isi) => svg((n < 3 || n > 8) ? '' : `<polygon points="${titikSegi(n, 50, n === 3 ? 55 : 50, 36)}" fill="${ISI[w]}" stroke="${T}" stroke-width="2.8" stroke-linejoin="round"/>` + (titik ? TATA.slice(0, t).map(([x, y]) => `<circle cx="${B(50 + (x - 50) * 0.5)}" cy="${B(52 + (y - 50) * 0.5)}" r="4" fill="${T}"/>`).join('') : ''));
    const n = (i) => (turun ? 8 - i : 3 + i), t = (i) => (turun ? 5 - i : 1 + i), f = (i) => g(n(i), t(i)), N = n(4), K = t(4), l = isi === 'kosong' ? 'abu' : 'kosong';
    return { f, salah: r.kocok([N < 8 && g(N + 1, K), N > 3 && g(N - 1, K), g(N, K, l), titik && g(N, K + 1), titik && K > 1 && g(N, K - 1), N < 7 && g(N + 1, K, l), N > 4 && g(N - 1, K, l), N > 4 && g(N - 2, K)].filter(Boolean)), jelas: `Jumlah sisi ${turun ? 'berkurang' : 'bertambah'} satu di setiap langkah${titik ? `, begitu juga jumlah titiknya` : ''}.` };
  },
  jarum(r) {
    const a0 = 45 * r.int(0, 7), b0 = mod(a0 + 45 * r.int(2, 6), 360), da = r.pilih([45, 90, -45, -90]), db = r.pilih([45, 90, -45, -90, 135].filter((x) => x !== da));
    const h = (a, p, w) => { const q = ((a - 90) * Math.PI) / 180; return garis(50, 50, 50 + p * Math.cos(q), 50 + p * Math.sin(q), w); };
    const g = (a, b) => svg(`<circle cx="50" cy="50" r="38" fill="#fff" stroke="${T}" stroke-width="2.6"/>` + h(mod(a, 360), 32, 3) + h(mod(b, 360), 18, 7) + `<circle cx="50" cy="50" r="4" fill="${T}"/>`);
    const f = (i) => g(a0 + da * i, b0 + db * i), A = a0 + 4 * da, C = b0 + 4 * db, ar = (k) => `${Math.abs(k)}° ${k > 0 ? 'searah' : 'berlawanan arah'} jarum jam`;
    return { f, salah: r.kocok([g(A + 45, C), g(A - 45, C), g(A, C + 45), g(A, C - 45), g(A + 90, C), g(A, C + 90), g(A + 180, C)]), jelas: `Jarum panjang berputar ${ar(da)} dan jarum pendek berputar ${ar(db)} di setiap langkah.` };
  },
  petak(r) {
    const u = r() < 0.5 ? ULAR : ULAR.map(([x, y]) => [y, x]), balik = r() < 0.5, jalur = balik ? u.slice().reverse() : u, k0 = r.int(1, 3), tambah = r() < 0.6, p0 = r.int(0, 3);
    const g = (sel) => { let s = ''; for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) s += `<rect x="${14 + 24 * x}" y="${14 + 24 * y}" width="24" height="24" fill="${sel.some(([a, b]) => a === x && b === y) ? T : '#fff'}" stroke="${T}" stroke-width="2.2"/>`; return svg(s); };
    const f = tambah ? (i) => g(jalur.slice(0, k0 + i)) : (i) => g(jalur.slice(p0 + i, p0 + i + 2)), K = k0 + 4;
    const s = tambah ? [K < 9 && g(jalur.slice(0, K + 1)), g(jalur.slice(0, K - 1)), g(jalur.slice(9 - K)), g(jalur.slice(1, K + 1)), g([...jalur.slice(0, K - 1), jalur[8]]), g([...jalur.slice(0, K - 2), jalur[K - 1], jalur[Math.min(8, K)]])] : [g(jalur.slice(p0 + 3, p0 + 5)), g(jalur.slice(p0 + 5, p0 + 7)), g([jalur[p0 + 4], jalur[mod(p0 + 6, 9)]]), g(jalur.slice(p0 + 4, p0 + 7)), g(jalur.slice(p0 + 2, p0 + 4)), g([jalur[p0 + 5]])];
    return { f, salah: r.kocok(s.filter(Boolean)), jelas: tambah ? 'Petak hitam bertambah satu di setiap langkah mengikuti jalur berkelok.' : 'Dua petak hitam bergeser satu langkah mengikuti jalur berkelok.' };
  },
  sektor(r) {
    const s0 = r.int(0, 7), ds = r.pilih([1, 2, 3, -1, -2]), k0 = r.int(1, 2), dk = r.pilih([0, 1]);
    const g = (s, k) => { let o = ''; for (let i = 0; i < 8; i++) { const a = ((i * 45 - 90) * Math.PI) / 180, b = ((i * 45 - 45) * Math.PI) / 180, h = mod(i - s, 8) < k; o += `<path d="M50 50L${B(50 + 38 * Math.cos(a))} ${B(50 + 38 * Math.sin(a))}A38 38 0 0 1 ${B(50 + 38 * Math.cos(b))} ${B(50 + 38 * Math.sin(b))}z" fill="${h ? T : '#fff'}" stroke="${T}" stroke-width="1.8"/>`; } return svg(o); };
    const f = (i) => g(s0 + ds * i, k0 + dk * i), S = s0 + 4 * ds, K = k0 + 4 * dk;
    return { f, salah: r.kocok([g(S + 1, K), g(S - 1, K), g(S, K + 1), K > 1 && g(S, K - 1), g(S + 2, K), g(S + 4, K), g(S - 1, K + 1)].filter(Boolean)), jelas: `Bagian hitam ${dk ? 'bertambah satu dan titik awalnya ' : ''}bergeser ${Math.abs(ds)} bagian ${ds > 0 ? 'searah' : 'berlawanan arah'} jarum jam di setiap langkah.` };
  },
  jari(r) {
    const s0 = r.int(0, 7), d = r.pilih([1, -1]), b = r.pilih(['lingkaran', 'persegi']), k0 = r.int(1, 3);
    const g = (idx) => svg(bentuk(b, 50, 50, 36, 'kosong') + idx.map((i) => { const a = ((mod(i, 8) * 45 - 90) * Math.PI) / 180, p = 29; return garis(50, 50, 50 + p * Math.cos(a), 50 + p * Math.sin(a), 4); }).join(''));
    const deret = (k, s = s0) => Array.from({ length: k }, (_, i) => s + d * i), f = (i) => g(deret(k0 + i)), K = k0 + 4;
    return { f, salah: r.kocok([K < 8 && g(deret(K + 1)), g(deret(K - 1)), g(deret(K, s0 + d)), g(deret(K, s0 - d)), g(deret(K, s0 + 2 * d)), g([...deret(K - 1), s0 - 2 * d])].filter(Boolean)), jelas: `Satu garis ditambahkan ${d > 0 ? 'searah' : 'berlawanan arah'} jarum jam di setiap langkah.` };
  },
};
const JENIS_DERET = ['putar', 'jumlah', 'keliling', 'keliling', 'bergilir', 'sisi', 'jarum', 'jarum', 'petak', 'sektor', 'jari'];

function soalDeretGambar(r) {
  for (;;) {
    const x = DERET[r.pilih(JENIS_DERET)](r), n = x.n || 4, benar = x.f(n), urut = Array.from({ length: n }, (_, i) => x.f(i));
    if (new Set(urut).size < 2) continue;
    const o = rakit(r, benar, x.salah);
    if (!o) continue;
    return { tanya: `<span class="fig-teks">Gambar mana yang melanjutkan deret ini?</span><span class="fig-deret n${n + 1}">${urut.join('')}<b class="fig-tanya">?</b></span>`, ...o, jelas: x.jelas, gambar: true };
  }
}

// ================================================================ gambar yang berbeda
const BEDA = {
  cermin(r) {
    const n = r.pilih(['bendera', 'siku', 'kunci', 'tangga']), a = r.kocok([0, 45, 90, 135, 180, 225, 270, 315]).slice(0, 5);
    return { beda: svg(putar(n, a[0], true)), sama: a.slice(1).map((x) => svg(putar(n, x))), jelas: 'Empat gambar bisa saling ditumpuk hanya dengan diputar. Satu gambar adalah bayangan cerminnya, jadi tidak bisa.' };
  },
  sisiTitik(r) {
    const ns = r.kocok([3, 4, 5, 6, 7]), g = (n, t) => svg(`<polygon points="${titikSegi(n, 50, n === 3 ? 55 : 50, 40)}" fill="#fff" stroke="${T}" stroke-width="2.8" stroke-linejoin="round"/>` + TATA.slice(0, t).map(([x, y]) => `<circle cx="${B(50 + (x - 50) * 0.55)}" cy="${B(54 + (y - 50) * 0.55)}" r="4.4" fill="${T}"/>`).join(''));
    const d = r.pilih([1, -1]);
    return { beda: g(ns[0], ns[0] + d), sama: ns.slice(1).map((n) => g(n, n)), jelas: `Pada empat gambar, jumlah titik sama dengan jumlah sisi. Pada satu gambar, bangun bersisi ${ns[0]} berisi ${ns[0] + d} titik.` };
  },
  dalamLuar(r) {
    const bs = r.kocok(['lingkaran', 'persegi', 'segitiga', 'segi lima', 'segi enam', 'bintang']), isi = r.pilih(['penuh', 'abu']), g = (a, b) => svg(bentuk(a, 50, 50, 38, 'kosong') + bentuk(b, 50, a === 'segitiga' ? 56 : 50, 13, isi, 2));
    return { beda: g(bs[0], bs[1]), sama: bs.slice(1, 5).map((b) => g(b, b)), jelas: 'Pada empat gambar, bangun di dalam sama dengan bangun di luar. Pada satu gambar berbeda.' };
  },
  hurufSetangkup(r) {
    const a = r.kocok(['A', 'H', 'M', 'T', 'U', 'V', 'W', 'Y', 'O', 'X']).slice(0, 4), b = r.pilih(['F', 'G', 'J', 'L', 'N', 'P', 'R', 'S', 'Z']), g = (h) => svg(`<text x="50" y="76" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="74" fill="${T}">${h}</text>`);
    return { beda: g(b), sama: a.map(g), jelas: `Empat huruf setangkup: bila dilipat tegak di tengah, kedua sisinya sama. Huruf ${b} tidak.` };
  },
  imbang(r) {
    const k = r.pilih([3, 4]), g = (h, p) => { const pos = r.kocok(TATA).slice(0, h + p); return svg(BINGKAI + pos.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${i < h ? T : '#fff'}" stroke="${T}" stroke-width="2.4"/>`).join('')); };
    const s = new Set(); while (s.size < 4) s.add(g(k, k));
    return { beda: g(k + 1, k - 1), sama: [...s], jelas: `Pada empat gambar, jumlah lingkaran hitam sama dengan jumlah lingkaran putih, masing-masing ${k}. Pada satu gambar tidak sama.` };
  },
  sudut(r) {
    const s = r.pilih([90, 45, 135, 180]), l = r.pilih([90, 45, 135, 180].filter((x) => x !== s)), aa = r.kocok([0, 45, 90, 135, 180, 225, 270, 315]).slice(0, 5);
    const h = (a, p, w) => { const q = ((a - 90) * Math.PI) / 180; return garis(50, 50, 50 + p * Math.cos(q), 50 + p * Math.sin(q), w); }, g = (a, b) => svg(`<circle cx="50" cy="50" r="38" fill="#fff" stroke="${T}" stroke-width="2.6"/>` + h(a, 32, 3) + h(a + b, 18, 7) + `<circle cx="50" cy="50" r="4" fill="${T}"/>`);
    return { beda: g(aa[0], l), sama: aa.slice(1).map((a) => g(a, s)), jelas: `Pada empat gambar, sudut antara jarum panjang dan pendek ${s}°. Pada satu gambar ${l}°.` };
  },
  urutan(r) {
    const u = r.kocok(['lingkaran', 'persegi', 'segitiga', 'bintang']).slice(0, 3), aa = r.kocok([0, 45, 90, 135, 180, 225, 270, 315]).slice(0, 5);
    const g = (a, bs) => svg(`<circle cx="50" cy="50" r="44" fill="#fff" stroke="${T}" stroke-width="2.4"/>` + bs.map((b, i) => { const q = ((a + i * 120 - 90) * Math.PI) / 180; return bentuk(b, 50 + 25 * Math.cos(q), 50 + 25 * Math.sin(q), 10, b === bs[0] && bs === u ? 'penuh' : b === u[0] ? 'penuh' : 'kosong', 2.4); }).join(''));
    return { beda: g(aa[0], [u[0], u[2], u[1]]), sama: aa.slice(1).map((a) => g(a, u)), jelas: `Pada empat gambar, urutan searah jarum jam adalah ${u.join(', ')}. Pada satu gambar urutannya terbalik.` };
  },
  terbuka(r) {
    const ns = r.kocok([3, 4, 5, 6, 8]), g = (n, buka) => { const p = titikSegi(n, 50, n === 3 ? 56 : 50, 36).split(' '); return svg(buka ? `<polyline points="${p.join(' ')}" fill="none" stroke="${T}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" transform="rotate(${r.pilih([0, 90, 180])} 50 50)"/>` : `<polygon points="${p.join(' ')}" fill="none" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>`); };
    return { beda: g(ns[0], true), sama: ns.slice(1).map((n) => g(n, false)), jelas: 'Empat gambar adalah bangun tertutup. Satu gambar terbuka karena salah satu sisinya tidak ada.' };
  },
};
function soalBeda(r) {
  for (;;) {
    const x = BEDA[r.pilih(Object.keys(BEDA))](r);
    if (new Set([x.beda, ...x.sama]).size < 5) continue;
    const opsi = r.kocok([x.beda, ...x.sama]);
    return { tanya: '<span class="fig-teks">Empat gambar mengikuti aturan yang sama. Gambar mana yang berbeda?</span>', opsi, kunci: opsi.indexOf(x.beda), jelas: x.jelas, gambar: true, ulang: true };
  }
}

// ================================================================ matriks 3 x 3
const LETAK = { 1: [[50, 50]], 2: [[30, 50], [70, 50]], 3: [[50, 28], [28, 68], [72, 68]] };
const NILAI = {
  bentuk: ['lingkaran', 'persegi', 'segitiga', 'segi lima', 'bintang'], isi: ['kosong', 'abu', 'penuh'], jumlah: [1, 2, 3], ukuran: [0.62, 1, 1.38],
};
const SEBUT = { bentuk: 'bentuk', isi: 'warna', jumlah: 'jumlah', ukuran: 'ukuran' };
function selMatriks(a) {
  const r = (a.jumlah === 1 ? 24 : a.jumlah === 2 ? 14.5 : 14.5) * (a.ukuran || 1);
  return svg(LETAK[a.jumlah || 1].map(([x, y]) => bentuk(a.bentuk, x, y, r, a.isi, 2.6)).join(''));
}
function matriksAtribut(r) {
  const banyak = r.pilih([2, 2, 3]), ada = r.kocok(['bentuk', 'isi', 'jumlah', 'ukuran']);
  let atr = ada.slice(0, banyak);
  if (atr.includes('ukuran') && atr.includes('jumlah')) atr = atr.map((x) => (x === 'ukuran' ? (atr.includes('isi') ? 'bentuk' : 'isi') : x));
  if (new Set(atr).size < banyak) return null;
  const nilai = {}, aturan = {}, geser = {};
  const jenis = r.kocok(['baris', 'kolom', 'latin']);
  atr.forEach((k, i) => { nilai[k] = r.kocok(NILAI[k]).slice(0, 3); aturan[k] = jenis[i]; geser[k] = r.pilih([1, 2]); });
  if (atr.includes('ukuran')) nilai.ukuran = r() < 0.5 ? NILAI.ukuran : NILAI.ukuran.slice().reverse();
  if (atr.includes('jumlah')) nilai.jumlah = r() < 0.5 ? [1, 2, 3] : [3, 2, 1];
  const tetap = { bentuk: r.pilih(NILAI.bentuk), isi: r.pilih(['kosong', 'abu', 'penuh']), jumlah: 1, ukuran: 1 };
  const di = (b, k) => { const o = { ...tetap }; for (const a of atr) o[a] = nilai[a][aturan[a] === 'baris' ? b : aturan[a] === 'kolom' ? k : mod(b * geser[a] + k, 3)]; return o; };
  const sel = []; for (let b = 0; b < 3; b++) for (let k = 0; k < 3; k++) sel.push(selMatriks(di(b, k)));
  const jb = di(2, 2), salah = [];
  for (const a of r.kocok(atr)) for (const w of r.kocok(nilai[a].filter((x) => x !== jb[a]))) salah.push(selMatriks({ ...jb, [a]: w }));
  const [p, q] = atr;
  for (const w of nilai[p].filter((x) => x !== jb[p])) for (const y of nilai[q].filter((x) => x !== jb[q])) salah.push(selMatriks({ ...jb, [p]: w, [q]: y }));
  const kal = { baris: 'sama di setiap baris', kolom: 'sama di setiap kolom', latin: 'lengkap tiga macam di setiap baris dan kolom' };
  return { sel, benar: selMatriks(jb), salah: [...salah.slice(0, 3), ...r.kocok(salah.slice(3))], jelas: atr.map((a) => `${SEBUT[a]} ${kal[aturan[a]]}`).join('; ').replace(/^./, (c) => c.toUpperCase()) + '.' };
}
function matriksGabung(r) {
  // kolom ketiga = gabungan (atau yang tidak kembar) dari kolom pertama dan kedua
  const xor = r() < 0.45, S = [0, 1, 2, 3, 4, 5, 6, 7], petak = r() < 0.5;
  const g = (set) => (petak
    ? svg([0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const x = i % 3, y = Math.floor(i / 3), k = i > 4 ? i - 1 : i; return `<rect x="${14 + 24 * x}" y="${14 + 24 * y}" width="24" height="24" fill="${i !== 4 && set.has(k) ? T : '#fff'}" stroke="${T}" stroke-width="2"/>`; }).join(''))
    : svg(`<circle cx="50" cy="50" r="40" fill="#fff" stroke="${T}" stroke-width="2.2"/>` + [...set].sort().map((i) => { const a = ((i * 45 - 90) * Math.PI) / 180; return garis(50, 50, 50 + 34 * Math.cos(a), 50 + 34 * Math.sin(a), 5); }).join('')));
  const pilih = (n) => new Set(r.kocok(S).slice(0, n)), sel = [];
  const gab = (a, b) => (xor ? new Set([...a].filter((x) => !b.has(x)).concat([...b].filter((x) => !a.has(x)))) : new Set([...a, ...b]));
  let A, C, H;
  for (let b = 0; b < 3; b++) {
    for (;;) { A = pilih(r.int(2, 4)); C = pilih(r.int(2, 4)); H = gab(A, C); const iris = [...A].filter((x) => C.has(x)).length; if (H.size >= 2 && H.size <= 7 && H.size !== A.size + 0 * iris && iris >= (xor ? 1 : 0) && iris < Math.min(A.size, C.size) && (!xor || iris >= 1)) break; }
    sel.push(g(A), g(C), g(H));
  }
  const ubah = (s) => { const q = new Set(s), x = r.int(0, 7); if (q.has(x)) q.delete(x); else q.add(x); return q; };
  const lawan = xor ? new Set([...A, ...C]) : new Set([...A].filter((x) => !C.has(x)).concat([...C].filter((x) => !A.has(x))));
  const salah = [g(lawan), g(ubah(H)), g(ubah(H)), g(ubah(ubah(H))), g(ubah(H)), g(ubah(ubah(H))), g(A), g(C)];
  return { sel, benar: g(H), salah, jelas: xor ? 'Kolom ketiga adalah gabungan kolom pertama dan kedua, tetapi bagian yang ada di keduanya dihapus.' : 'Kolom ketiga adalah gabungan semua bagian hitam di kolom pertama dan kedua.' };
}
function soalMatriks(r) {
  for (;;) {
    const x = r() < 0.72 ? matriksAtribut(r) : matriksGabung(r);
    if (!x) continue;
    const o = rakit(r, x.benar, x.salah);
    if (!o) continue;
    return { tanya: `<span class="fig-teks">Gambar mana yang melengkapi kotak kosong?</span><span class="fig-matriks">${x.sel.slice(0, 8).join('')}<b class="fig-tanya">?</b></span>`, ...o, jelas: x.jelas, gambar: true };
  }
}

// ================================================================ topologi: titik di daerah yang sama
const DALAM = {
  lingkaran: (x, y, s) => (x - s.x) ** 2 + (y - s.y) ** 2 < s.r ** 2,
  persegi: (x, y, s) => Math.abs(x - s.x) < s.r * 0.9 && Math.abs(y - s.y) < s.r * 0.9,
  segitiga: (x, y, s) => { const t = y - (s.y - s.r); return t > 0 && t < s.r * 1.8 && Math.abs(x - s.x) < (t / (s.r * 1.8)) * s.r * 1.04; },
};
const LUKIS = {
  lingkaran: (s) => `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="none" stroke="${T}" stroke-width="2.6"/>`,
  persegi: (s) => `<rect x="${B(s.x - s.r * 0.9)}" y="${B(s.y - s.r * 0.9)}" width="${B(s.r * 1.8)}" height="${B(s.r * 1.8)}" fill="none" stroke="${T}" stroke-width="2.6"/>`,
  segitiga: (s) => `<polygon points="${s.x},${B(s.y - s.r)} ${B(s.x + s.r * 1.04)},${B(s.y + s.r * 0.8)} ${B(s.x - s.r * 1.04)},${B(s.y + s.r * 0.8)}" fill="none" stroke="${T}" stroke-width="2.6" stroke-linejoin="round"/>`,
};
// Luas daerah dengan keadaan `target` (misalnya "10": di dalam bangun pertama, di luar bangun kedua),
// titik paling longgar di dalamnya, dan ada tidaknya bangun yang saling menutupi.
const N = 32, KE = (i) => 4 + (92 * (i + 0.5)) / N;
function daerah(sh, target) {
  const jarak = new Uint8Array(N * N), t = sh.map((_, k) => target[k] === '1');
  let luas = 0, temu = false;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = KE(i), y = KE(j); let sama = true, n = 0;
    for (let k = 0; k < sh.length; k++) { const d = DALAM[sh[k].b](x, y, sh[k]); if (d) n++; if (d !== t[k]) sama = false; }
    if (n > 1) temu = true;
    if (sama) { luas++; jarak[j * N + i] = 99; }
  }
  if (!luas) return { luas, temu, longgar: 0, titik: null };
  let longgar = 0, titik = null;
  const g = (i, j) => (i < 0 || j < 0 || i >= N || j >= N ? 0 : jarak[j * N + i]);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (jarak[j * N + i]) jarak[j * N + i] = Math.min(g(i - 1, j), g(i - 1, j - 1), g(i, j - 1), g(i + 1, j - 1)) + 1;
  for (let j = N - 1; j >= 0; j--) for (let i = N - 1; i >= 0; i--) if (jarak[j * N + i]) {
    const v = Math.min(jarak[j * N + i], Math.min(g(i + 1, j), g(i + 1, j + 1), g(i, j + 1), g(i - 1, j + 1)) + 1);
    jarak[j * N + i] = v; if (v > longgar) { longgar = v; titik = [KE(i), KE(j)]; }
  }
  return { luas, temu, longgar, titik };
}
function soalTopologi(r) {
  const nama = r.kocok(['lingkaran', 'persegi', 'segitiga']), tiga = r() < 0.6, bs = tiga ? nama : nama.slice(0, 2);
  const acakBangun = () => bs.map((b) => ({ b, x: r.int(32, 68), y: r.int(34, 66), r: r.int(17, 28) }));
  const target = tiga ? r.pilih(['110', '101', '011', '111', '100', '010', '001']) : r.pilih(['10', '01']);
  const gbr = (sh) => svg(sh.map((s) => LUKIS[s.b](s)).join(''));
  let soal = null, benar = null; const salah = [];
  for (let c = 0; c < 3000 && (!soal || !benar || salah.length < 4); c++) {
    const sh = acakBangun(), p = daerah(sh, target);
    if (p.longgar >= 3 && p.luas >= 30) { if (!soal) soal = { sh, t: p.titik }; else if (!benar) benar = gbr(sh); }
    // bangun yang salah tetap saling menutupi supaya tidak mudah ditebak
    else if (!p.luas && p.temu && salah.length < 4) salah.push(gbr(sh));
  }
  if (!soal || !benar) return null;
  for (let c = 0; c < 200 && salah.length < 4; c++) {
    const sh = bs.map((b, i) => ({ b, x: [26, 74, r.int(30, 70)][i], y: [r.int(28, 34), r.int(30, 36), 74][i], r: r.int(13, 17) }));
    if (!daerah(sh, target).luas) salah.push(gbr(sh));
  }
  if (salah.length < 4) return null;
  const o = rakit(r, benar, salah); if (!o) return null;
  const ket = bs.map((b, i) => `${target[i] === '1' ? 'di dalam' : 'di luar'} ${b}`).join(', ').replace(/, ([^,]*)$/, bs.length > 2 ? ', dan $1' : ' dan $1');
  return { tanya: `<span class="fig-teks">Di gambar mana sebuah titik bisa diletakkan dengan keadaan yang sama seperti contoh?</span><span class="fig-satu">${svg(soal.sh.map((s) => LUKIS[s.b](s)).join('') + `<circle cx="${B(soal.t[0])}" cy="${B(soal.t[1])}" r="4" fill="#C8372D"/>`)}</span>`, ...o, jelas: `Pada contoh, titik berada ${ket}. Hanya satu gambar yang punya daerah seperti itu.`, gambar: true };
}

export function soalGambar(r, mode = 'campuran') {
  const m = mode === 'campuran' ? r.pilih(['deret', 'deret', 'beda', 'beda', 'matriks', 'matriks', 'topologi']) : mode;
  for (;;) {
    const s = m === 'deret' ? soalDeretGambar(r) : m === 'beda' ? soalBeda(r) : m === 'matriks' ? soalMatriks(r) : soalTopologi(r);
    if (s) return Object.assign(s, { jenis: { deret: 'Deret gambar', beda: 'Gambar yang berbeda', matriks: 'Matriks', topologi: 'Letak titik' }[m] });
  }
}
