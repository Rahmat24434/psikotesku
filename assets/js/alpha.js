// Tes instruksi bergaya Army Alpha: perintah dibacakan satu kali, lalu peserta menandai baris di layar dalam waktu singkat.
import { acak, el, angka, waktu, bunyi, getar } from './acak.js?v=829d08ebc1';

const X = 'x', G = 'g'; // silang, garis bawah
const KE = ['nol', 'pertama', 'kedua', 'ketiga', 'keempat', 'kelima', 'keenam', 'ketujuh', 'kedelapan', 'kesembilan', 'kesepuluh'];
const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'], BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const KATA = ['meja', 'anggrek', 'rumah', 'ikan', 'sepatu', 'unta', 'jendela', 'emas', 'kereta', 'obor', 'gunung', 'air', 'payung', 'elang', 'sungai', 'intan', 'kursi', 'ombak', 'pasar', 'udang', 'topi', 'apel', 'perahu', 'esai', 'kelinci', 'otak', 'sendok', 'ular', 'bunga', 'embun'];
const ABJAD = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const beda = (r, n, a, b) => { const s = new Set(); while (s.size < n) s.add(r.int(a, b)); return [...s]; };
const sel = (t, b = 'polos') => ({ t: String(t), b });
const kunci = (pasang) => { const k = {}; pasang.forEach(([i, m]) => { k[i] = m; }); return k; };

const POLA = {
  posisi(r) { const n = r.int(6, 9), a = r.int(1, n), z = r.pilih(Array.from({ length: n }, (_, i) => i + 1).filter((i) => n + 1 - i !== a)); return { s: Array(n).fill(0).map(() => sel('', 'lingkaran')), p: `Beri tanda silang pada lingkaran ${KE[a]} dari kiri, dan garis bawahi lingkaran ${KE[z]} dari kanan.`, k: kunci([[a - 1, X], [n - z, G]]) }; },
  besarkecil(r) { const d = beda(r, 8, 11, 99), mn = Math.min(...d), mx = Math.max(...d); return { s: d.map((x) => sel(x)), p: 'Silang angka yang paling kecil, dan garis bawahi angka yang paling besar.', k: kunci([[d.indexOf(mn), X], [d.indexOf(mx), G]]) }; },
  rentang(r) { for (;;) { const lo = r.int(2, 6) * 10, hi = lo + r.pilih([15, 20]), d = beda(r, 9, 11, 98), m = d.map((x, i) => [i, x]).filter(([, x]) => x > lo && x < hi); if (m.length < 2 || m.length > 4) continue; return { s: d.map((x) => sel(x)), p: `Silang semua angka yang lebih besar dari ${lo} tetapi lebih kecil dari ${hi}.`, k: kunci(m.map(([i]) => [i, X])) }; } },
  genapkanan(r) { for (;;) { const d = beda(r, 9, 10, 59), i = r.int(1, 5), genap = r() < 0.5, m = d.map((x, j) => [j, x]).filter(([j, x]) => j > i && (x % 2 === 0) === genap); if (m.length < 1 || m.length > 3) continue; return { s: d.map((x) => sel(x)), p: `Garis bawahi angka ${d[i]}. Lalu silang semua angka ${genap ? 'genap' : 'ganjil'} di sebelah kanannya.`, k: kunci([[i, G], ...m.map(([j]) => [j, X])]) }; } },
  huruf(r) { const mulai = r.int(0, 15), d = ABJAD.slice(mulai, mulai + 11), i = r.int(3, 6), m = r.int(1, 3), l = r.int(1, 3); return { s: d.map((x) => sel(x)), p: `Silang huruf ${l === 1 ? 'tepat' : KE[l]} setelah ${d[i]}, dan garis bawahi huruf ${m === 1 ? 'tepat' : KE[m]} sebelum ${d[i]}.`, k: kunci([[i + l, X], [i - m, G]]) }; },
  bentuk(r) {
    const B = ['lingkaran', 'persegi', 'segitiga'], n = 9; for (;;) { const b = Array.from({ length: n }, () => r.pilih(B)), a = r.pilih(B), c = r.pilih(B.filter((x) => x !== a)), ia = b.map((x, i) => (x === a ? i : -1)).filter((i) => i >= 0), ic = b.map((x, i) => (x === c ? i : -1)).filter((i) => i >= 0); if (ia.length < 2 || ia.length > 4 || ic.length < 2) continue;
      const ke = r.int(1, Math.min(3, ic.length)), d = beda(r, n, 1, 30); return { s: d.map((x, i) => sel(x, b[i])), p: `Silang angka di dalam semua ${a}, dan garis bawahi angka di dalam ${c} yang ${KE[ke]}.`, k: kunci([...ia.map((i) => [i, X]), [ic[ke - 1], G]]) }; }
  },
  bersyarat(r) {
    const n = 8, a = r.int(3, 9), b = r.int(3, 9), benar = r() < 0.5, h = a * b + (benar ? 0 : r.pilih([-2, 2, 3])), [i, j] = beda(r, 2, 1, n), syarat = r.pilih([`${a} kali ${b} sama dengan ${h}`, `${a} kali ${b} sama dengan ${h}`, null]);
    if (syarat) return { s: Array(n).fill(0).map(() => sel('', 'lingkaran')), p: `Bila ${syarat}, silang lingkaran ${KE[i]} dari kiri. Bila tidak, garis bawahi lingkaran ${KE[j]} dari kiri.`, k: kunci([benar ? [i - 1, X] : [j - 1, G]]) };
    const m = r.int(1, 12), q = r.int(1, 12), dulu = m < q; if (m === q) return POLA.bersyarat(r);
    return { s: Array(n).fill(0).map(() => sel('', 'lingkaran')), p: `Bila bulan ${BULAN[m - 1]} datang sebelum bulan ${BULAN[q - 1]} dalam satu tahun, silang lingkaran ${KE[i]} dari kiri. Bila tidak, garis bawahi lingkaran ${KE[j]} dari kiri.`, k: kunci([dulu ? [i - 1, X] : [j - 1, G]]) };
  },
  kata(r) { for (;;) { const d = r.kocok(KATA).slice(0, 7), L = d.map((x) => x.length), mx = Math.max(...L), v = d.map((x, i) => [i, x]).filter(([, x]) => 'aiueo'.includes(x[0])), p = L.indexOf(mx); if (L.filter((x) => x === mx).length > 1 || v.length < 1 || v.length > 3 || v.some(([i]) => i === p)) continue; return { s: d.map((x) => sel(x)), p: 'Garis bawahi kata yang hurufnya paling banyak, dan silang semua kata yang berawalan huruf hidup.', k: kunci([[p, G], ...v.map(([i]) => [i, X])]) }; } },
  hari(r) { const i = r.int(0, 6), l = r.pilih([1, 2]), m = r.pilih([1, 2]), d = r.kocok(HARI), a = HARI[(i + l) % 7], b = HARI[(i + 7 - m) % 7]; if (a === b) return POLA.hari(r); return { s: d.map((x) => sel(x)), p: `Bila hari ini ${HARI[i]}, silang hari ${l === 1 ? 'besok' : 'lusa'}, dan garis bawahi hari ${m === 1 ? 'kemarin' : 'kemarin dulu'}.`, k: kunci([[d.indexOf(a), X], [d.indexOf(b), G]]) }; },
  hitung(r) { const a = r.int(6, 19), b = r.int(5, 14), c = r.int(8, 24) * 2; for (;;) { const x = a + b, y = c / 2; if (x === y) return POLA.hitung(r); const lain = beda(r, 6, 6, 45).filter((v) => v !== x && v !== y); if (lain.length < 5) continue; const d = r.kocok([x, y, ...lain]); return { s: d.map((v) => sel(v)), p: `Silang angka yang sama dengan ${a} ditambah ${b}, dan garis bawahi angka yang sama dengan setengah dari ${c}.`, k: kunci([[d.indexOf(x), X], [d.indexOf(y), G]]) }; } },
  kelipatan(r) { for (;;) { const p = r.pilih([3, 5, 7]), d = beda(r, 9, 10, 60), m = d.map((x, i) => [i, x]).filter(([, x]) => x % p !== 0); if (d.length - m.length < 4 || m.length < 2 || m.length > 5) continue; return { s: d.map((x) => sel(x)), p: `Silang semua angka yang tidak habis dibagi ${p}.`, k: kunci(m.map(([i]) => [i, X])) }; } },
  antara(r) { for (;;) { const n = 9, d = beda(r, n, 10, 89), i = r.int(0, 4), j = i + r.int(2, 4); if (j >= n) continue; const m = []; for (let q = i + 1; q < j; q++) m.push([q, X]); return { s: d.map((x) => sel(x)), p: `Silang semua angka yang kotaknya berada di antara kotak ${d[i]} dan kotak ${d[j]}. Jangan menandai kedua angka itu.`, k: kunci(m) }; } },
  dua(r) { const n = 9, d = Array.from({ length: n }, () => r.pilih(['A', 'B', 'C', 'D'])), h = r.pilih(['A', 'B', 'C', 'D']), m = d.map((x, i) => (x === h ? i : -1)).filter((i) => i >= 0); if (m.length < 3) return POLA.dua(r); return { s: d.map((x) => sel(x, 'persegi')), p: `Silang huruf ${h} yang pertama dan yang terakhir, lalu garis bawahi huruf ${h} yang kedua dari kiri.`, k: m.length === 2 ? {} : kunci([[m[0], X], [m[m.length - 1], X], [m[1], G]]) }; },
};
const NAMA = { posisi: 'Letak', besarkecil: 'Terbesar dan terkecil', rentang: 'Rentang angka', genapkanan: 'Ganjil genap', huruf: 'Urutan abjad', bentuk: 'Bentuk', bersyarat: 'Perintah bersyarat', kata: 'Kata', hari: 'Hari', hitung: 'Hitungan', kelipatan: 'Kelipatan', antara: 'Letak di antara', dua: 'Huruf berulang' };
export function susunAlpha(r, n) { const j = Object.keys(POLA), out = []; let u = []; while (out.length < n) { if (!u.length) u = r.kocok(j); const k = u.pop(), q = POLA[k](r); out.push({ ...q, jenis: k }); } return out; }
export const benarAlpha = (q, t) => { const a = Object.keys(q.k), b = Object.keys(t).filter((i) => t[i]); return a.length === b.length && a.every((i) => t[i] === q.k[i]); };

let suaraId; // undefined: belum dicari, null: tidak ada
function cariSuara() { const v = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; return v.find((x) => /^id([-_]|$)/i.test(x.lang)) || null; }
export function siapkanSuara() {
  if (suaraId !== undefined) return Promise.resolve(suaraId);
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { suaraId = null; return Promise.resolve(null); }
  return new Promise((ok) => { const v = cariSuara(); if (v) { suaraId = v; return ok(v); } let beres = false; const usai = () => { if (beres) return; beres = true; suaraId = cariSuara(); ok(suaraId); }; window.speechSynthesis.addEventListener('voiceschanged', () => { if (cariSuara()) usai(); }); setTimeout(usai, 900); });
}

function barisHtml(s) { return s.map((c, i) => el('button', { type: 'button', class: 'al-sel ' + c.b, 'data-i': i, 'aria-label': `Kotak ${i + 1}${c.t ? ', isi ' + c.t : ''}` }, el('span', {}, c.t))); }
function tandai(tombol, m) { tombol.classList.toggle('silang', m === X); tombol.classList.toggle('bawah', m === G); tombol.setAttribute('aria-pressed', String(!!m)); }

export function tesAlpha(root, { jumlah = 12, detik = 10, cara = 'suara', onSelesai }) {
  const r = acak(), Q = susunAlpha(r, jumlah), T = Q.map(() => ({})), mulai = performance.now(); let i = 0, alat = X, fase = '', raf = 0, tunda = 0, selesai = false, pakaiSuara = cara === 'suara', ganti = false;
  const kepala = el('div', { class: 'tes-kepala' }), bilah = el('div', { class: 'bilah-waktu' }, el('span')), perintah = el('div', { class: 'al-perintah', 'aria-live': 'polite' }), baris = el('div', { class: 'al-baris' });
  const tX = el('button', { type: 'button', class: 'tombol', onclick: () => pakai(X) }, 'Silang'), tG = el('button', { type: 'button', class: 'tombol', onclick: () => pakai(G) }, 'Garis bawah'), lanjut = el('button', { type: 'button', class: 'tombol tombol-utama', onclick: () => berikut() }, 'Lanjut');
  root.replaceChildren(el('div', { class: 'tes-alpha' }, kepala, bilah, perintah, baris, el('div', { class: 'deret al-alat' }, tX, tG, lanjut), el('p', { class: 'kecil' }, 'Pilih alatnya, lalu ketuk kotak. Ketuk sekali lagi untuk menghapus tanda.')));
  function pakai(a) { alat = a; tX.setAttribute('aria-pressed', String(a === X)); tG.setAttribute('aria-pressed', String(a === G)); tX.classList.toggle('aktif', a === X); tG.classList.toggle('aktif', a === G); }
  function buka() {
    fase = 'dengar'; const q = Q[i]; pakai(X); kepala.innerHTML = `<span>Nomor ${i + 1} dari ${jumlah}</span><span>Dengarkan</span>`; bilah.firstChild.style.transform = 'scaleX(1)'; baris.replaceChildren(...barisHtml(q.s)); baris.classList.add('kunci-dulu'); [tX, tG, lanjut].forEach((t) => { t.disabled = true; });
    const kerja = () => { if (selesai || fase !== 'dengar') return; fase = 'kerja'; clearTimeout(tunda); perintah.replaceChildren(el('p', {}, 'Mulai!')); baris.classList.remove('kunci-dulu'); [tX, tG, lanjut].forEach((t) => { t.disabled = false; }); bunyi(880, 0.1); hitung(); };
    const kataN = q.p.split(' ').length;
    if (pakaiSuara && suaraId) {
      perintah.replaceChildren(el('p', {}, 'Dengarkan perintahnya baik-baik. Hanya dibacakan satu kali.'), el('div', { class: 'al-gelombang', 'aria-hidden': 'true' }, el('i'), el('i'), el('i'), el('i'), el('i')));
      const u = new window.SpeechSynthesisUtterance(q.p); u.voice = suaraId; u.lang = suaraId.lang; u.rate = 0.95; let jalan = false; u.onstart = () => { jalan = true; }; u.onend = () => { tunda = setTimeout(kerja, 250); }; u.onerror = () => { if (!selesai && fase === 'dengar') { pakaiSuara = false; ganti = true; buka(); } };
      window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); clearTimeout(tunda); tunda = setTimeout(() => { if (!jalan && fase === 'dengar') { window.speechSynthesis.cancel(); pakaiSuara = false; ganti = true; buka(); } else tunda = setTimeout(kerja, kataN * 700); }, 2500);
    } else { perintah.replaceChildren(el('p', { class: 'al-teks' }, q.p), el('p', { class: 'kecil' }, ganti ? 'Suara bahasa Indonesia tidak tersedia di perangkat ini, jadi perintahnya ditampilkan sebentar.' : 'Baca sekali. Teksnya segera hilang.')); clearTimeout(tunda); tunda = setTimeout(kerja, 900 + kataN * 330); }
  }
  function hitung() { const akhir = performance.now() + detik * 1000; const d = () => { if (selesai || fase !== 'kerja') return; const sisa = akhir - performance.now(); bilah.firstChild.style.transform = `scaleX(${Math.max(0, sisa / (detik * 1000))})`; const t = `<span>Nomor ${i + 1} dari ${jumlah}</span><span>Sisa ${waktu(Math.ceil(sisa / 1000))}</span>`; if (kepala.innerHTML !== t) kepala.innerHTML = t; if (sisa <= 0) return berikut(); raf = requestAnimationFrame(d); }; raf = requestAnimationFrame(d); }
  baris.addEventListener('click', (e) => { const b = e.target.closest('.al-sel'); if (!b || fase !== 'kerja') return; const k = b.dataset.i, t = T[i]; if (t[k] === alat) delete t[k]; else t[k] = alat; getar(10); tandai(b, t[k]); });
  function berikut() { if (fase !== 'kerja') return; fase = ''; cancelAnimationFrame(raf); if (i + 1 < jumlah) { i++; buka(); } else tuntas(false); }
  function tuntas(dini) { if (selesai) return; selesai = true; cancelAnimationFrame(raf); clearTimeout(tunda); if (window.speechSynthesis) window.speechSynthesis.cancel(); onSelesai({ Q: Q.slice(0, dini ? i : jumlah), T, dini, durasi: (performance.now() - mulai) / 1000 }); }
  if (pakaiSuara) { perintah.replaceChildren(el('p', {}, 'Menyiapkan suara...')); siapkanSuara().then((v) => { if (selesai) return; if (!v) { pakaiSuara = false; ganti = true; } buka(); }); } else buka();
  return { akhiri: () => tuntas(true) };
}
export function hasilAlpha(w, { Q, T, durasi }) {
  const ok = Q.map((q, i) => benarAlpha(q, T[i])), benar = ok.filter(Boolean).length, jumlah = Q.length || 1, nilai = Math.round((benar / jumlah) * 100);
  const li = Q.map((q, i) => { const b = el('div', { class: 'al-baris kecilkan' }, ...barisHtml(q.s)); [...b.children].forEach((t, k) => { t.disabled = true; tandai(t, q.k[k]); const punya = T[i][k]; if ((punya || '') !== (q.k[k] || '')) t.classList.add('meleset'); }); return el('li', { class: ok[i] ? 'ok' : 'tidak' }, el('p', { class: 'bahas-tanya' }, q.p), b, el('p', {}, ok[i] ? 'Tandamu benar semua.' : Object.keys(T[i]).length ? 'Belum tepat. Baris di atas menunjukkan tanda yang benar; kotak bergaris merah berbeda dengan tandamu.' : 'Tidak ada tanda. Baris di atas menunjukkan tanda yang benar.')); });
  w.replaceChildren(el('h2', { tabindex: '-1', id: 'judul-hasil' }, 'Hasil tes instruksi'), el('dl', { class: 'ubin-hasil' }, el('div', {}, el('dt', {}, 'Perintah benar'), el('dd', {}, `${benar}/${Q.length}`), el('p', {}, `Nilai ${nilai}`)), el('div', {}, el('dt', {}, 'Lama tes'), el('dd', {}, waktu(durasi)), el('p', {}, 'Termasuk mendengarkan'))),
    el('p', { class: 'kecil' }, 'Satu perintah dihitung benar hanya bila semua tandanya tepat, seperti cara menilai yang lazim.'), el('h3', {}, 'Pembahasan'), el('ol', { class: 'bahas' }, ...li));
  w.querySelector('#judul-hasil').focus();
  return { benar, jumlah: Q.length, nilai };
}
