// Pembangkit acak dan pembantu kecil yang dipakai semua tes.
export function acak(benih = (Date.now() ^ (Math.random() * 1e9)) >>> 0) {
  let a = benih >>> 0;
  const f = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
  f.pilih = (arr) => arr[Math.floor(f() * arr.length)];
  f.kocok = (arr) => { const b = arr.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  return f;
}
export const $ = (s, r = document) => r.querySelector(s);
export function el(tag, attr = {}, ...anak) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attr)) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else e.setAttribute(k, v);
  }
  for (const a of anak.flat()) if (a != null) e.append(a.nodeType ? a : document.createTextNode(String(a)));
  return e;
}
export function angka(n, d = 1) {
  if (n == null || !Number.isFinite(n)) return '-';
  let s = (Math.round(n * 10 ** d) / 10 ** d).toFixed(d);
  if (s.includes('.')) s = s.replace(/\.?0+$/, '');
  const [b, k] = s.split('.');
  return b.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (k ? ',' + k : '');
}
export function waktu(detik) {
  detik = Math.max(0, Math.round(detik));
  const m = Math.floor(detik / 60), s = detik % 60;
  return m + ':' + String(s).padStart(2, '0');
}
// bunyi "pindah" singkat; diam bila peramban menolak
let audio = null;
export function bunyi(frek = 880, lama = 0.12) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = frek; o.type = 'sine';
    g.gain.setValueAtTime(0.0001, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.25, audio.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + lama);
    o.connect(g).connect(audio.destination);
    o.start(); o.stop(audio.currentTime + lama + 0.02);
  } catch (e) { /* tanpa suara */ }
}
export function getar(ms = 60) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* abaikan */ } }
