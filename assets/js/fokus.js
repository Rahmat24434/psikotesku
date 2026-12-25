// Tes konsentrasi: tabel Schulte, tes warna kata (Stroop), tes titik empat (Bourdon), dan kecepatan reaksi.
import { acak, el, angka, waktu, getar, bunyi } from './acak.js?v=829d08ebc1';
import { grafikGaris } from './grafik.js?v=6600371ecf';
const detik1 = (ms) => angka(ms / 1000, 1) + ' detik';
const rata = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
const ubin = (...b) => el('dl', { class: 'ubin-hasil' }, ...b.map(([t, d, p]) => el('div', {}, el('dt', {}, t), el('dd', {}, d), el('p', {}, p))));
const judulHasil = (t = 'Hasil latihan') => el('h2', { tabindex: '-1', id: 'judul-hasil' }, t);

// ---------------------------------------------------------------- tabel Schulte
export function tesSchulte(root, { sisi = 5, onSelesai }) {
  const r = acak(), n = sisi * sisi, isi = r.kocok(Array.from({ length: n }, (_, i) => i + 1)); let cari = 1, salah = 0, mulai = 0, lalu = 0, beres = false, raf = 0; const jeda = [];
  const kepala = el('div', { class: 'tes-kepala' }), papan = el('div', { class: 'schulte', style: `--n:${sisi}` });
  papan.append(...isi.map((x) => { const b = el('button', { type: 'button' }, String(x)); b.addEventListener('pointerdown', (e) => { e.preventDefault(); ketuk(x, b); }); b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ketuk(x, b); } }); return b; }));
  root.replaceChildren(el('div', { class: 'tes-fokus' }, kepala, papan, el('p', { class: 'kecil' }, 'Tatap bagian tengah kotak dan cari angka dengan sudut mata. Waktu berjalan sejak angka 1 diketuk.')));
  const gambar = () => { const t = `<span>Cari angka <b class="stabilo">${Math.min(cari, n)}</b></span><span>${mulai ? waktu((performance.now() - mulai) / 1000) : 'Mulai dari 1'}</span>`; if (kepala.innerHTML !== t) kepala.innerHTML = t; };
  function ketuk(x, b) {
    if (beres) return;
    if (x !== cari) { salah++; getar(50); b.classList.remove('keliru'); void b.offsetWidth; b.classList.add('keliru'); return; }
    const kini = performance.now(); if (cari === 1) mulai = kini; else jeda.push(kini - lalu); lalu = kini; cari++; getar(8);
    b.classList.remove('kena'); void b.offsetWidth; b.classList.add('kena');
    if (cari > n) { beres = true; cancelAnimationFrame(raf); onSelesai({ sisi, ms: kini - mulai, salah, jeda }); } else gambar();
  }
  const detak = () => { if (beres) return; gambar(); raf = requestAnimationFrame(detak); }; raf = requestAnimationFrame(detak);
  return { akhiri: () => { beres = true; cancelAnimationFrame(raf); } };
}
export function hasilSchulte(w, { sisi, ms, salah, jeda }) {
  const n = sisi * sisi, a = rata(jeda.slice(0, Math.floor(jeda.length / 2))), b = rata(jeda.slice(Math.floor(jeda.length / 2)));
  w.replaceChildren(judulHasil(), ubin(['Waktu', detik1(ms), `${sisi} × ${sisi}, ${n} angka`], ['Rata-rata per angka', detik1(ms / (n - 1)), 'dari satu angka ke angka berikutnya'], ['Salah ketuk', String(salah), 'angka yang bukan urutannya']),
    el('ul', { class: 'catatan-hasil' }, el('li', {}, b > a * 1.2 ? 'Kamu melambat di paruh kedua. Latih ketahanan dengan mengulang beberapa kali berturut-turut.' : 'Kecepatanmu terjaga dari awal sampai akhir.'), el('li', {}, sisi === 5 ? 'Patokan yang sering dipakai untuk orang dewasa pada kotak 5 × 5 sekitar 30 sampai 45 detik.' : 'Catat waktumu setiap hari dan bandingkan di riwayat.')));
  w.querySelector('#judul-hasil').focus(); return { nilai: ms / 1000 };
}

// ---------------------------------------------------------------- warna kata (Stroop)
const WARNA = [['Merah', '#C8372D'], ['Biru', '#1F5FBF'], ['Hijau', '#2E7A4C'], ['Kuning', '#D99A00']];
export function tesStroop(root, { jumlah = 40, onSelesai }) {
  const r = acak(), daftar = r.kocok(Array.from({ length: jumlah }, (_, i) => i % 2 === 0)).map((sama) => { const w = r.int(0, 3); let k = w; while (!sama && k === w) k = r.int(0, 3); return { w, k, sama }; });
  let i = 0, t0 = 0, beres = false; const cat = [];
  const kepala = el('div', { class: 'tes-kepala' }), kata = el('p', { class: 'stroop-kata', 'aria-live': 'polite' }), umpan = el('p', { class: 'umpan', 'aria-live': 'polite' });
  const tb = WARNA.map(([n], k) => { const b = el('button', { type: 'button', class: 'tombol tombol-besar' }, n); b.addEventListener('pointerdown', (e) => { e.preventDefault(); pilih(k); }); b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pilih(k); } }); return b; });
  root.replaceChildren(el('div', { class: 'tes-fokus' }, kepala, kata, el('div', { class: 'stroop-pilih' }, ...tb), umpan, el('p', { class: 'kecil hanya-desktop' }, 'Papan ketik: M merah, B biru, H hijau, K kuning.')));
  const gambar = () => { const s = daftar[i]; kepala.innerHTML = `<span>${i + 1} dari ${jumlah}</span><span>Pilih warna hurufnya</span>`; kata.textContent = WARNA[s.k][0].toUpperCase(); kata.style.color = WARNA[s.w][1]; t0 = performance.now(); };
  function pilih(k) { if (beres) return; const s = daftar[i], ok = k === s.w; cat.push({ ...s, ok, ms: performance.now() - t0 }); umpan.textContent = ok ? '' : `Warnanya ${WARNA[s.w][0].toLowerCase()}`; getar(ok ? 8 : 50); i++; if (i >= jumlah) { beres = true; document.removeEventListener('keydown', kunci); onSelesai({ cat }); } else gambar(); }
  const kunci = (e) => { if (beres || !root.isConnected || e.ctrlKey || e.metaKey) return; const k = 'mbhk'.indexOf(e.key.toLowerCase()); if (k >= 0) { e.preventDefault(); pilih(k); } };
  document.addEventListener('keydown', kunci); gambar();
  return { akhiri: () => { beres = true; document.removeEventListener('keydown', kunci); } };
}
export function hasilStroop(w, { cat }) {
  const ok = cat.filter((c) => c.ok), s = rata(ok.filter((c) => c.sama).map((c) => c.ms)), b = rata(ok.filter((c) => !c.sama).map((c) => c.ms)), tepat = (ok.length / cat.length) * 100;
  w.replaceChildren(judulHasil(), ubin(['Ketepatan', angka(tepat) + '%', `${ok.length} dari ${cat.length} benar`], ['Kata dan warna sama', angka(s, 0) + ' ms', 'waktu rata-rata per jawaban'], ['Kata dan warna beda', angka(b, 0) + ' ms', 'waktu rata-rata per jawaban'], ['Selisih', angka(b - s, 0) + ' ms', 'makin kecil, makin tahan gangguan']),
    el('p', {}, 'Hampir semua orang lebih lambat saat kata dan warnanya berbeda, karena membaca kata terjadi otomatis dan harus ditahan. Efek ini dikenal sebagai efek Stroop, dari penelitian J. Ridley Stroop pada 1935.'));
  w.querySelector('#judul-hasil').focus(); return { nilai: rata(ok.map((c) => c.ms)), tepat };
}

// ---------------------------------------------------------------- titik empat (Bourdon)
const POLA = { 3: [[[30, 30], [70, 30], [50, 70]], [[50, 28], [28, 70], [72, 70]], [[25, 50], [50, 50], [75, 50]], [[30, 28], [30, 72], [70, 50]]],
  4: [[[30, 30], [70, 30], [30, 70], [70, 70]], [[50, 22], [22, 50], [78, 50], [50, 78]], [[26, 32], [58, 24], [40, 74], [74, 62]], [[22, 66], [42, 34], [60, 66], [80, 34]]],
  5: [[[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], [[50, 20], [22, 42], [78, 42], [34, 76], [66, 76]], [[24, 30], [50, 22], [76, 30], [36, 70], [64, 70]], [[22, 50], [44, 28], [44, 72], [66, 50], [84, 26]]] };
export function tesTitik(root, { menit = 2, perBaris = 12, onSelesai }) {
  const r = acak(), batas = menit * 60000, mulai = performance.now(), baris = []; let sel = [], t0 = mulai, beres = false, raf = 0;
  const kepala = el('div', { class: 'tes-kepala' }), bilah = el('div', { class: 'bilah-waktu' }, el('span')), papan = el('div', { class: 'titik-papan' }), lanjut = el('button', { type: 'button', class: 'tombol tombol-utama tombol-besar', onclick: () => tutupBaris() }, 'Baris berikutnya');
  root.replaceChildren(el('div', { class: 'tes-fokus' }, kepala, bilah, el('p', { class: 'kecil' }, 'Tandai semua kelompok yang berisi tepat 4 titik.'), papan, el('div', { class: 'deret' }, lanjut)));
  function baru() {
    const n = r.int(3, 5), isi = r.kocok([...new Array(n).fill(4), ...Array.from({ length: perBaris - n }, () => r.pilih([3, 5]))]);
    sel = isi.map((k) => { const b = el('button', { type: 'button', 'aria-pressed': 'false', 'aria-label': `${k} titik` }); b.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(${r.pilih([0, 90, 180, 270])} 50 50)">${r.pilih(POLA[k]).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g></svg>`; const o = { k, b, on: false }; b.addEventListener('click', () => { if (beres) return; o.on = !o.on; b.setAttribute('aria-pressed', String(o.on)); getar(8); }); return o; });
    papan.replaceChildren(...sel.map((s) => s.b)); t0 = performance.now();
  }
  function tutupBaris(paksa = false) { if (beres && !paksa) return; const lewat = sel.filter((s) => s.k === 4 && !s.on).length, salah = sel.filter((s) => s.k !== 4 && s.on).length; if (!paksa) { baris.push({ ms: performance.now() - t0, lewat, salah, target: sel.filter((s) => s.k === 4).length }); baru(); } }
  const detak = () => { if (beres) return; const l = performance.now() - mulai; bilah.firstChild.style.transform = `scaleX(${Math.max(0, 1 - l / batas)})`; const t = `<span>${baris.length} baris selesai</span><span>Sisa ${waktu((batas - l) / 1000)}</span>`; if (kepala.innerHTML !== t) kepala.innerHTML = t; if (l >= batas) { beres = true; return onSelesai({ baris, menit }); } raf = requestAnimationFrame(detak); };
  baru(); raf = requestAnimationFrame(detak);
  return { akhiri: () => { beres = true; cancelAnimationFrame(raf); } };
}
export function hasilTitik(w, { baris, menit }) {
  const n = baris.length, lewat = baris.reduce((a, b) => a + b.lewat, 0), salah = baris.reduce((a, b) => a + b.salah, 0), target = baris.reduce((a, b) => a + b.target, 0), tepat = target ? Math.max(0, ((target - lewat) / (target + salah)) * 100) : 0;
  w.replaceChildren(...[judulHasil(), ubin(['Baris selesai', String(n), `dalam ${menit} menit`], ['Ketepatan', angka(tepat) + '%', `${lewat} terlewat, ${salah} salah tandai`], ['Waktu per baris', n ? detik1(rata(baris.map((b) => b.ms))) : '-', 'rata-rata']),
    n > 2 ? el('div', { class: 'grafik-wadah' }) : null, el('p', { class: 'kecil' }, 'Grafik menunjukkan waktu setiap baris dalam detik. Garis yang mendatar berarti konsentrasimu stabil.')].filter(Boolean));
  if (n > 2) w.querySelector('.grafik-wadah').innerHTML = grafikGaris(baris.map((b) => Math.round(b.ms / 100) / 10), { salah: baris.map((b) => b.lewat + b.salah), labelX: 'Baris' });
  w.querySelector('#judul-hasil').focus(); return { nilai: n, tepat };
}

// ---------------------------------------------------------------- kecepatan reaksi
export function tesReaksi(root, { jenis = 'cahaya', kali = 5, onSelesai }) {
  const cat = []; let keadaan = 'tunggu', t0 = 0, tm = 0, beres = false, dini = 0;
  const kepala = el('div', { class: 'tes-kepala' }), bidang = el('button', { type: 'button', class: 'reaksi-bidang' }), T = (x, y) => { bidang.replaceChildren(el('b', {}, x), el('span', {}, y || '')); };
  root.replaceChildren(el('div', { class: 'tes-fokus' }, kepala, bidang));
  const tulisKepala = () => { kepala.innerHTML = `<span>Percobaan ${Math.min(cat.length + 1, kali)} dari ${kali}</span><span>${cat.length ? 'Rata-rata ' + angka(rata(cat), 0) + ' ms' : ''}</span>`; };
  function siap() { keadaan = 'jeda'; bidang.className = 'reaksi-bidang'; T(cat.length ? 'Siap lagi?' : 'Ketuk untuk mulai', jenis === 'bunyi' ? 'Setelah itu, ketuk secepatnya saat bunyi terdengar' : 'Setelah itu, ketuk secepatnya saat warnanya berubah'); tulisKepala(); }
  function mulaiTunggu() { keadaan = 'tunggu'; bidang.className = 'reaksi-bidang menunggu'; T('Tunggu...', jenis === 'bunyi' ? 'Dengarkan bunyinya' : 'Ketuk saat menjadi hijau'); tm = setTimeout(() => { keadaan = 'nyala'; if (jenis === 'bunyi') bunyi(880, 0.18); else { bidang.className = 'reaksi-bidang nyala'; T('Ketuk!'); } t0 = performance.now(); }, 1200 + Math.random() * 2800); }
  function ketuk(e) {
    if (e) e.preventDefault(); if (beres) return; const kini = performance.now();
    if (keadaan === 'jeda') return mulaiTunggu();
    if (keadaan === 'tunggu') { clearTimeout(tm); dini++; keadaan = 'jeda'; bidang.className = 'reaksi-bidang awal'; T('Terlalu cepat', 'Ketuk untuk mengulang percobaan ini'); return undefined; }
    cat.push(kini - t0); getar(10); keadaan = 'jeda'; bidang.className = 'reaksi-bidang'; tulisKepala();
    if (cat.length >= kali) { beres = true; T(angka(cat[cat.length - 1], 0) + ' ms'); return void setTimeout(() => onSelesai({ cat, dini, jenis }), 700); }
    T(angka(cat[cat.length - 1], 0) + ' ms', 'Ketuk untuk percobaan berikutnya'); return undefined;
  }
  bidang.addEventListener('pointerdown', ketuk); bidang.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) ketuk(e); });
  siap(); bidang.focus({ preventScroll: true });
  return { akhiri: () => { beres = true; clearTimeout(tm); } };
}
export function hasilReaksi(w, { cat, dini, jenis }) {
  const m = rata(cat);
  w.replaceChildren(judulHasil(), ubin(['Rata-rata', angka(m, 0) + ' ms', `${cat.length} percobaan, ${jenis === 'bunyi' ? 'rangsang bunyi' : 'rangsang warna'}`], ['Tercepat', angka(Math.min(...cat), 0) + ' ms', 'milidetik'], ['Terlambat', angka(Math.max(...cat), 0) + ' ms', 'milidetik'], ['Terlalu cepat', String(dini), 'ketukan sebelum tanda']),
    el('p', {}, 'Waktu reaksi orang dewasa terhadap cahaya umumnya sekitar 200 sampai 300 milidetik, dan terhadap bunyi sedikit lebih cepat. Layar sentuh, kabel, dan perangkat nirkabel menambah beberapa puluh milidetik, jadi bandingkan hasil dari perangkat yang sama.'));
  w.querySelector('#judul-hasil').focus(); return { nilai: m };
}
