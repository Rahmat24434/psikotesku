// Tes kecermatan (angka, huruf, atau simbol hilang per kolom) dan tes kode simbol. Lembar cetaknya juga dibuat di sini.
import { acak, el, angka, waktu, bunyi, getar, $ } from './acak.js?v=829d08ebc1';
import { grafikGaris } from './grafik.js?v=6600371ecf';

// Simbol digambar sendiri supaya tampil sama di semua perangkat.
const isi = 'fill="currentColor"', garis = 'fill="none" stroke="currentColor" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"';
export const SIMBOL = {
  lingkaran: `<circle cx="50" cy="50" r="36" ${isi}/>`, cincin: `<circle cx="50" cy="50" r="33" ${garis}/>`, persegi: `<rect x="16" y="16" width="68" height="68" ${isi}/>`, kotak: `<rect x="19" y="19" width="62" height="62" ${garis}/>`,
  segitiga: `<path d="M50 12 88 82H12z" ${isi}/>`, segitigabalik: `<path d="M50 86 14 20h72z" ${garis}/>`, bintang: `<path d="m50 8 12.6 26.7 29.3 3.6-21.6 20.1 5.6 29L50 73.2 24.1 87.4l5.6-29L8.1 38.3l29.3-3.6z" ${isi}/>`,
  hati: `<path d="M50 86C10 58 10 18 34 18c10 0 16 8 16 13 0-5 6-13 16-13 24 0 24 40-16 68z" ${isi}/>`, ketupat: `<path d="m50 8 36 42-36 42-36-42z" ${isi}/>`, ketupatkosong: `<path d="m50 13 32 37-32 37-32-37z" ${garis}/>`,
  plus: `<path d="M50 14v72M14 50h72" ${garis}/>`, silang: `<path d="m22 22 56 56M78 22 22 78" ${garis}/>`, bulan: `<path d="M66 12a40 40 0 1 0 0 76 46 46 0 0 1 0-76z" ${isi}/>`, panahatas: `<path d="M50 86V18M22 46l28-30 28 30" ${garis}/>`, panahkanan: `<path d="M14 50h68M54 22l30 28-30 28" ${garis}/>`,
  segienam: `<path d="M50 10 85 30v40L50 90 15 70V30z" ${garis}/>`, petir: `<path d="M58 6 20 56h26l-8 38 42-54H52z" ${isi}/>`, tetes: `<path d="M50 8c18 26 30 38 30 54a30 30 0 0 1-60 0c0-16 12-28 30-54z" ${isi}/>`, setengah: `<path d="M12 62a38 38 0 0 1 76 0z" ${isi}/>`,
  pasir: `<path d="M20 14h60L50 50l30 36H20l30-36z" ${isi}/>`, titiktiga: `<circle cx="50" cy="26" r="14" ${isi}/><circle cx="26" cy="70" r="14" ${isi}/><circle cx="74" cy="70" r="14" ${isi}/>`, gelombang: `<path d="M10 50c13-26 27-26 40 0s27 26 40 0" ${garis}/>`,
  sasaran: `<circle cx="50" cy="50" r="35" ${garis}/><circle cx="50" cy="50" r="13" ${isi}/>`, pagar: `<path d="M36 14v72M64 14v72M14 36h72M14 64h72" ${garis}/>`, tangga: `<path d="M12 84h26V58h24V32h26V12" ${garis}/>`, sudut: `<path d="M24 14v62h58" ${garis}/>`,
};
const gambar = (n) => `<svg viewBox="0 0 100 100" class="smb" role="img" aria-label="${n}">${SIMBOL[n]}</svg>`;
const ANGKA = '0123456789'.split(''), HURUF = 'FGHJKLMNPQRSTUVWXYZ'.split(''); // tanpa A sampai E supaya tidak tertukar dengan huruf jawaban
const MIRIP = ['69803', '17426', '85306', 'MNWVU', 'OQG0U', 'FHLTI', 'PRFKH', '25SZ8', 'VYXWK'];
export const JENIS_CERMAT = { angka: 'Angka hilang', huruf: 'Huruf hilang', simbol: 'Simbol hilang', mirip: 'Angka dan huruf mirip', campuran: 'Campuran' };
const LET = ['A', 'B', 'C', 'D', 'E'];

export function susunKolom(r, jenis, ke = 0) {
  const j = jenis === 'campuran' ? ['angka', 'huruf', 'simbol'][ke % 3] : jenis;
  if (j === 'simbol') return { j, kunci: r.kocok(Object.keys(SIMBOL)).slice(0, 5), tampil: gambar };
  if (j === 'mirip') return { j, kunci: r.kocok(r.pilih(MIRIP).split('')), tampil: (x) => x };
  return { j, kunci: r.kocok(j === 'huruf' ? HURUF : ANGKA).slice(0, 5), tampil: (x) => x };
}
// Empat dari lima lambang kunci, urutannya diacak. Jawabannya huruf di bawah lambang yang tidak ada.
export function soalKolom(r, kunci, lalu) {
  for (let c = 0; ; c++) {
    const hilang = r.int(0, 4), urut = r.kocok(kunci.filter((_, k) => k !== hilang));
    if (c < 20 && lalu && (lalu.urut.join() === urut.join() || (lalu.hilang === hilang && lalu.sama >= 1))) continue;
    return { hilang, urut, sama: lalu && lalu.hilang === hilang ? lalu.sama + 1 : 0 };
  }
}

export function tesCermat(root, { jenis = 'angka', kolom = 10, detik = 60, suara = true, onSelesai }) {
  const r = acak(), catatan = []; let c = 0, K = null, s = null, benar = 0, salah = 0, selesai = false, jeda = true, akhir = 0, raf = 0, tunda = 0;
  const kepala = el('div', { class: 'tes-kepala' }), bilah = el('div', { class: 'bilah-waktu' }, el('span')), kunciTabel = el('div', { class: 'cm-kunci', 'aria-label': 'Kunci kolom' }), soal = el('div', { class: 'cm-soal', 'aria-live': 'polite' });
  const tombol = LET.map((h, k) => el('button', { type: 'button', class: 'cm-tombol', onpointerdown: (e) => { e.preventDefault(); pilih(k); }, onclick: (e) => { if (e.detail === 0) pilih(k); } }, h));
  const henti = el('button', { type: 'button', class: 'tombol tombol-kecil', onclick: () => kontrol.akhiri() }, 'Akhiri');
  root.replaceChildren(el('div', { class: 'tes-cermat' }, kepala, bilah, kunciTabel, soal, el('div', { class: 'cm-pilih' }, ...tombol), el('p', { class: 'kecil hanya-desktop' }, 'Papan ketik: tekan A sampai E, atau 1 sampai 5.'), el('div', { class: 'koran-bawah' }, henti)));
  function mulaiKolom() {
    K = susunKolom(r, jenis, c); benar = 0; salah = 0; s = null; jeda = true;
    kunciTabel.innerHTML = K.kunci.map((x, k) => `<div><b>${K.tampil(x)}</b><span>${LET[k]}</span></div>`).join('');
    kepala.innerHTML = `<span>Kolom ${c + 1} dari ${kolom}</span><span>${JENIS_CERMAT[K.j]}</span>`; bilah.firstChild.style.transform = 'scaleX(1)';
    soal.innerHTML = `<p class="cm-siap">Kolom ${c + 1}. Perhatikan kuncinya.</p>`; tombol.forEach((t) => { t.disabled = true; });
    clearTimeout(tunda); tunda = setTimeout(() => { if (selesai) return; jeda = false; akhir = performance.now() + detik * 1000; tombol.forEach((t) => { t.disabled = false; }); if (suara) { bunyi(880); getar(60); } baru(); raf = requestAnimationFrame(detak); }, c ? 2500 : 3000);
  }
  function baru() { s = soalKolom(r, K.kunci, s); soal.innerHTML = '<div class="cm-deret">' + s.urut.map((x) => `<span>${K.tampil(x)}</span>`).join('') + '</div>'; }
  function pilih(k) { if (selesai || jeda || !s) return; if (k === s.hilang) benar++; else { salah++; getar(35); } tombol[k].classList.add(k === s.hilang ? 'tepat' : 'keliru'); setTimeout(() => tombol[k].classList.remove('tepat', 'keliru'), 130); baru(); }
  function detak() {
    if (selesai || jeda) return; const sisa = akhir - performance.now(); bilah.firstChild.style.transform = `scaleX(${Math.max(0, sisa / (detik * 1000))})`;
    const t = `<span>Kolom ${c + 1} dari ${kolom}, soal ${benar + salah + 1}</span><span>Sisa ${waktu(sisa / 1000)}</span>`; if (kepala.innerHTML !== t) kepala.innerHTML = t;
    if (sisa <= 0) { catatan.push({ benar, salah, j: K.j }); c++; if (c >= kolom) return tuntas(false); if (suara) bunyi(520, 0.2); return mulaiKolom(); }
    raf = requestAnimationFrame(detak);
  }
  const papan = (e) => { if (selesai || !root.isConnected || e.ctrlKey || e.metaKey || e.altKey) return; let k = 'abcde'.indexOf(e.key.toLowerCase()); if (k < 0) k = '12345'.indexOf(e.key); if (k >= 0) { e.preventDefault(); pilih(k); } };
  function tuntas(dini) { selesai = true; cancelAnimationFrame(raf); clearTimeout(tunda); document.removeEventListener('keydown', papan); onSelesai({ kolom: catatan, detik, jenis, dini }); }
  document.addEventListener('keydown', papan); mulaiKolom();
  const kontrol = { akhiri: () => { if (selesai) return; if (!jeda && benar + salah) catatan.push({ benar, salah, j: K.j, putus: true }); tuntas(true); } };
  return kontrol;
}
export function ringkasCermat(h) {
  const k = h.kolom, jml = k.map((x) => x.benar + x.salah), benar = k.reduce((a, x) => a + x.benar, 0), salah = k.reduce((a, x) => a + x.salah, 0), n = k.length, penuh = k.filter((x) => !x.putus), rata = penuh.length ? penuh.reduce((a, x) => a + x.benar, 0) / penuh.length : benar;
  const p = Math.floor(penuh.length / 2), sum = (a) => a.reduce((x, y) => x + y.benar, 0), awal = p ? sum(penuh.slice(0, p)) / p : 0, ujung = p ? sum(penuh.slice(-p)) / p : 0;
  return { n, jml, salahan: k.map((x) => x.salah), benar, salah, total: benar + salah, tepat: benar + salah ? (benar / (benar + salah)) * 100 : 0, rata, sebar: penuh.length > 1 ? Math.max(...penuh.map((x) => x.benar)) - Math.min(...penuh.map((x) => x.benar)) : 0, tren: awal ? ((ujung - awal) / awal) * 100 : 0 };
}
export function hasilCermat(w, h) {
  const x = ringkasCermat(h), li = [];
  if (!x.total) { w.replaceChildren(el('h2', { tabindex: '-1', id: 'judul-hasil' }, 'Belum ada jawaban'), el('p', {}, 'Tes dihentikan sebelum ada soal yang dijawab.')); w.querySelector('h2').focus(); return x; }
  li.push(x.tepat >= 95 ? 'Ketelitianmu sudah tinggi. Sekarang fokus menambah kecepatan.' : x.tepat >= 85 ? 'Ketelitianmu cukup baik. Kurangi salah dulu sebelum menambah kecepatan.' : 'Terlalu banyak salah. Perlambat sedikit dan sebut lambang yang hilang dalam hati sebelum menekan.');
  if (x.n >= 3) li.push(x.sebar <= Math.max(3, x.rata * 0.15) ? 'Jumlah jawabanmu stabil dari kolom ke kolom.' : `Selisih kolom terbaik dan terendah ${x.sebar} jawaban. Usahakan ritmenya lebih rata.`);
  if (x.n >= 4) li.push(x.tren < -8 ? `Kolom akhir turun ${angka(-x.tren, 0)}% dibanding awal. Latih daya tahan dengan jumlah kolom yang lebih banyak.` : x.tren > 8 ? `Kolom akhir naik ${angka(x.tren, 0)}% dibanding awal. Pemanasan sebelum tes akan membantumu.` : 'Daya tahanmu terjaga sampai kolom akhir.');
  w.replaceChildren(...[el('h2', { tabindex: '-1', id: 'judul-hasil' }, h.dini ? 'Hasil (dihentikan lebih awal)' : 'Hasil tes kecermatan'),
    el('dl', { class: 'ubin-hasil' }, el('div', {}, el('dt', {}, 'Benar per kolom'), el('dd', {}, angka(x.rata)), el('p', {}, `${h.detik} detik per kolom`)), el('div', {}, el('dt', {}, 'Ketelitian'), el('dd', {}, angka(x.tepat) + '%'), el('p', {}, `${x.benar} benar, ${x.salah} salah`)), el('div', {}, el('dt', {}, 'Total dikerjakan'), el('dd', {}, String(x.total)), el('p', {}, `${x.n} kolom`))),
    x.n > 1 ? el('div', { class: 'grafik-wadah' }) : null, el('h3', {}, 'Catatan'), el('ul', { class: 'catatan-hasil' }, ...li.map((t) => el('li', {}, t))),
    el('div', { class: 'tabel-wadah' }, el('table', { class: 'riwayat' }, el('thead', {}, el('tr', {}, ...['Kolom', 'Jenis', 'Benar', 'Salah'].map((t) => el('th', {}, t)))), el('tbody', {}, ...h.kolom.map((k, i) => el('tr', {}, el('td', {}, String(i + 1) + (k.putus ? ' (belum penuh)' : '')), el('td', {}, JENIS_CERMAT[k.j]), el('td', {}, String(k.benar)), el('td', {}, String(k.salah)))))))].filter(Boolean));
  if (x.n > 1) w.querySelector('.grafik-wadah').innerHTML = grafikGaris(x.jml, { salah: x.salahan, labelX: 'Kolom', labelY: 'Soal dikerjakan' });
  w.querySelector('#judul-hasil').focus();
  return x;
}

// ---------------------------------------------------------------- kode simbol (pasangan angka dan simbol)
export function tesKode(root, { detik = 90, onSelesai }) {
  const r = acak(), S = r.kocok(Object.keys(SIMBOL)).slice(0, 9); let deret = [], benar = 0, salah = 0, selesai = false, raf = 0; const mulai = performance.now(), keliru = {};
  const tambah = () => { let x; do { x = r.int(0, 8); } while (deret.length && deret[deret.length - 1] === x); deret.push(x); }; while (deret.length < 6) tambah();
  const kepala = el('div', { class: 'tes-kepala' }), bilah = el('div', { class: 'bilah-waktu' }, el('span')), kunci = el('div', { class: 'cm-kunci sembilan' }), baris = el('div', { class: 'kd-deret', 'aria-live': 'polite' });
  kunci.innerHTML = S.map((x, k) => `<div><b>${gambar(x)}</b><span>${k + 1}</span></div>`).join('');
  const tombol = S.map((_, k) => el('button', { type: 'button', onpointerdown: (e) => { e.preventDefault(); pilih(k); }, onclick: (e) => { if (e.detail === 0) pilih(k); } }, String(k + 1)));
  root.replaceChildren(el('div', { class: 'tes-cermat' }, kepala, bilah, kunci, baris, el('div', { class: 'keypad' }, ...tombol), el('div', { class: 'koran-bawah' }, el('button', { type: 'button', class: 'tombol tombol-kecil', onclick: () => tuntas(true) }, 'Akhiri'))));
  const tampil = () => { baris.innerHTML = deret.map((x, k) => `<span class="${k ? '' : 'kini'}">${gambar(S[x])}</span>`).join(''); };
  function pilih(k) { if (selesai) return; const x = deret.shift(); if (k === x) benar++; else { salah++; keliru[x] = (keliru[x] || 0) + 1; getar(35); } tombol[k].classList.add('tekan'); setTimeout(() => tombol[k].classList.remove('tekan'), 110); tambah(); tampil(); }
  const papan = (e) => { if (selesai || !root.isConnected) return; if (/^[1-9]$/.test(e.key)) { e.preventDefault(); pilih(Number(e.key) - 1); } };
  function detak() { if (selesai) return; const sisa = detik * 1000 - (performance.now() - mulai); bilah.firstChild.style.transform = `scaleX(${Math.max(0, sisa / (detik * 1000))})`; const t = `<span>${benar + salah} dikerjakan</span><span>Sisa ${waktu(sisa / 1000)}</span>`; if (kepala.innerHTML !== t) kepala.innerHTML = t; if (sisa <= 0) return tuntas(false); raf = requestAnimationFrame(detak); }
  function tuntas(dini) { if (selesai) return; selesai = true; cancelAnimationFrame(raf); document.removeEventListener('keydown', papan); onSelesai({ benar, salah, keliru, S, dini, menit: Math.min(detik, (performance.now() - mulai) / 1000) / 60 }); }
  document.addEventListener('keydown', papan); tampil(); raf = requestAnimationFrame(detak);
  return { akhiri: () => tuntas(true) };
}
export function hasilKode(w, h) {
  const t = h.benar + h.salah, tepat = t ? (h.benar / t) * 100 : 0, cepat = h.menit > 0 ? h.benar / h.menit : 0, K = Object.entries(h.keliru).sort((a, b) => b[1] - a[1]).slice(0, 3);
  w.replaceChildren(...[el('h2', { tabindex: '-1', id: 'judul-hasil' }, h.dini ? 'Hasil (dihentikan lebih awal)' : 'Hasil tes kode simbol'),
    el('dl', { class: 'ubin-hasil' }, el('div', {}, el('dt', {}, 'Benar'), el('dd', {}, String(h.benar)), el('p', {}, `dari ${t} simbol`)), el('div', {}, el('dt', {}, 'Ketelitian'), el('dd', {}, angka(tepat) + '%'), el('p', {}, `${h.salah} salah`)), el('div', {}, el('dt', {}, 'Kecepatan'), el('dd', {}, angka(cepat)), el('p', {}, 'benar per menit'))),
    K.length ? el('h3', {}, 'Simbol yang sering tertukar') : null, K.length ? (() => { const d = el('div', { class: 'cm-kunci kiri' }); d.innerHTML = K.map(([x, n]) => `<div><b>${gambar(h.S[x])}</b><span>${Number(x) + 1}, salah ${n} kali</span></div>`).join(''); return d; })() : null,
    el('p', { class: 'kecil' }, 'Kuncinya diacak setiap kali. Setelah beberapa menit, pasangan yang sering muncul akan hafal sendiri dan kecepatanmu naik.')].filter(Boolean));
  w.querySelector('#judul-hasil').focus();
  return { tepat, cepat };
}

// ---------------------------------------------------------------- lembar cetak
export function pasangLembarCermat() {
  const wadah = $('#lembar-hasil'), nilai = (n) => document.querySelector(`input[name="${n}"]:checked`).value;
  function buat() {
    const jenis = nilai('lc-jenis'), hal = Math.min(5, Math.max(1, Number($('#lc-hal').value) || 1)), kode = Math.max(1, Number($('#lc-kode').value) || 1), r = acak(kode * 7919 + 13), denganKunci = $('#lc-kunci').checked, H = [], J = [];
    for (let p = 0; p < hal; p++) {
      const blok = [], jwb = [];
      for (let c = 0; c < 4; c++) {
        const K = susunKolom(r, jenis, p * 4 + c); let s = null; const brs = [], jw = [];
        for (let n = 0; n < 50; n++) { s = soalKolom(r, K.kunci, s); brs.push(`<tr><th>${n + 1}</th>${s.urut.map((x) => `<td>${K.tampil(x)}</td>`).join('')}<td class="lc-isi"></td></tr>`); jw.push(LET[s.hilang]); }
        blok.push(`<div class="lc-kolom"><table class="lc-kunci"><tr>${K.kunci.map((x) => `<td>${K.tampil(x)}</td>`).join('')}</tr><tr>${LET.map((l) => `<th>${l}</th>`).join('')}</tr></table><table class="lc-soal">${brs.join('')}</table></div>`); jwb.push(jw);
      }
      H.push(`<section class="lc-hal"><p class="lc-kepala"><b>Tes kecermatan</b> Kode ${kode}, halaman ${p + 1}<span>Nama: ____________________</span></p><div class="lc-grid">${blok.join('')}</div><p class="lc-kaki">Tulis huruf di bawah lambang kunci yang tidak ada di tiap baris. Satu menit per kolom. urusanku.id/psikotesku</p></section>`);
      J.push(`<section class="lc-hal"><p class="lc-kepala"><b>Kunci jawaban</b> Kode ${kode}, halaman ${p + 1}</p>${jwb.map((jw, c) => `<h3>Kolom ${p * 4 + c + 1}</h3><p class="lc-jawab">${jw.map((l, n) => `<span>${n + 1}. <b>${l}</b></span>`).join('')}</p>`).join('')}</section>`);
    }
    wadah.innerHTML = H.concat(denganKunci ? J : []).join('');
  }
  document.querySelectorAll('.lembar-atur input').forEach((x) => x.addEventListener(x.type === 'number' ? 'input' : 'change', () => { if (x.value) buat(); }));
  $('#lc-baru').addEventListener('click', () => { $('#lc-kode').value = String(1 + Math.floor(Math.random() * 9999)); buat(); }); $('#lc-cetak').addEventListener('click', () => window.print()); buat();
}
