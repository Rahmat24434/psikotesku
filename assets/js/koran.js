// Tes "koran": Kraepelin (dari bawah ke atas, pindah lajur tiap beberapa detik)
// dan Pauli (dari atas ke bawah, satu deret panjang dengan garis tiap interval).
// Tugasnya sama: jumlahkan dua angka berdekatan, tulis angka terakhir hasilnya.
// Lajur di kiri dan kanan ikut tampil seperti di lembar aslinya, lengkap dengan jawaban yang sudah ditulis.
import { acak, $, el, angka, waktu, bunyi, getar } from './acak.js?v=829d08ebc1';
import { kunciPasangan } from './analisis.js?v=93e3cd97c5';

const DEPAN = 5, BELAKANG = 3; // paling banyak angka yang tampak sesudah dan sebelum pasangan aktif

function deretAngka(r, n, lemah) {
  const a = new Array(n);
  if (!lemah || !lemah.length) { for (let i = 0; i < n; i++) a[i] = r.int(1, 9); return a; }
  // latihan pasangan lemah: angka berikutnya lebih sering membentuk pasangan yang sedang dilatih
  const kawan = {};
  for (const k of lemah) { const x = Number(k[0]), y = Number(k[1]); (kawan[x] = kawan[x] || []).push(y); if (x !== y) (kawan[y] = kawan[y] || []).push(x); }
  a[0] = r.pilih(Object.keys(kawan).map(Number));
  for (let i = 1; i < n; i++) { const k = kawan[a[i - 1]]; a[i] = k && r() < 0.78 ? r.pilih(k) : r() < 0.6 ? r.pilih(Object.keys(kawan).map(Number)) : r.int(1, 9); }
  return a;
}

export function papanKoran(root, { jenis, onSelesai, demo = false, sisi = demo ? 1 : 2 }) {
  const naik = jenis === 'kraepelin'; // Kraepelin dikerjakan dari bawah ke atas
  const r = acak();
  let s = null; // keadaan sesi
  const lajurEl = el('div', { class: 'lajur', 'aria-hidden': 'true', style: `--sisi:${sisi}` });
  const info = el('p', { class: 'sembunyi', 'aria-live': 'polite' });
  const kepala = el('div', { class: 'tes-kepala' });
  const bilah = el('div', { class: 'bilah-waktu' }, el('span'));
  const pindah = el('div', { class: 'pindah', 'aria-hidden': 'true' }, el('span', {}, naik ? 'Pindah' : 'Garis'));
  const keypad = el('div', { class: 'keypad', role: 'group', 'aria-label': 'Tombol angka' });
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].forEach((d) => keypad.append(el('button', { type: 'button', 'data-d': String(d), class: d === 0 ? 'nol' : null }, String(d))));
  const berhenti = el('button', { type: 'button', class: 'tombol tombol-kecil' }, demo ? 'Ulangi' : 'Akhiri');
  const tengah = el('div', { class: 'koran-tengah' }, lajurEl, pindah);
  // Saat tes, papan mengisi satu layar penuh supaya tombol angka tidak perlu digulir di HP.
  root.replaceChildren(el('div', { class: 'koran' + (demo ? '' : ' penuh') }, el('div', { class: 'koran-atas' }, kepala, berhenti), bilah, tengah, info, keypad));
  let atas = naik ? DEPAN : BELAKANG, bawah = naik ? BELAKANG : DEPAN, sel = [];
  function aturJendela() {
    let depan = demo ? 3 : DEPAN, belakang = demo ? 2 : BELAKANG;
    if (!demo) {
      const t = parseFloat(getComputedStyle(lajurEl).getPropertyValue('--t')) || 44, ada = tengah.clientHeight, muat = Math.max(2, Math.floor(ada / t) - 2);
      if (ada > 0) { belakang = Math.min(BELAKANG, Math.max(1, Math.floor(muat * 0.36))); depan = Math.min(DEPAN, Math.max(1, muat - belakang)); }
    }
    atas = naik ? depan : belakang; bawah = naik ? belakang : depan;
    // Kisi dibuat sekali; sesudah itu hanya isinya yang diganti supaya ringan di HP lama.
    sel = [];
    const baris = [];
    for (let b = 0; b < atas + bawah + 2; b++) {
      const aktif = b === atas || b === atas + 1, isi = [];
      for (let k = -sisi; k <= sisi; k++) { const d = el('span', { class: 'digit' }), j = el('span', { class: 'jawab' }); isi.push(el('span', { class: 'sel' + (k ? ' jauh' + Math.abs(k) : aktif ? ' aktif' : '') + (!k && b === atas ? ' atas' : '') }, d, j)); sel.push({ b, k, d, j }); }
      baris.push(el('div', { class: 'baris' }, ...isi));
    }
    lajurEl.replaceChildren(...baris);
  }
  const saatUkuran = () => { if (s && !s.selesai) { aturJendela(); gambar(); } };
  window.addEventListener('resize', saatUkuran);

  // di beranda: lajur kiri sudah terisi, lajur kanan masih kosong
  function lajurHias(i) { const d = deretAngka(r, 90); return { d, jawab: i < 0 ? d.slice(0, -1).map((a, k) => ({ v: (a + d[k + 1]) % 10, ok: true })) : [] }; }
  const lajurBaru = () => ({ d: deretAngka(r, naik ? 90 : 400, s && s.lemah), pos: 0, jawab: [], benar: 0, salah: 0 });
  // lajur ke-i; lajur yang belum dikerjakan sudah disiapkan angkanya supaya terlihat di kanan
  function ambil(i) { if (demo && i !== 0) return (s.hias[i] = s.hias[i] || lajurHias(i)); if (i < 0 || (naik && i >= s.jumlahLajur)) return null; if (!naik && i !== 0) return (s.hias[i] = s.hias[i] || { d: deretAngka(r, 400), jawab: [] }); while (s.lajur.length <= i) s.lajur.push(lajurBaru()); return s.lajur[i]; }
  function mulai(opsi) {
    const kini = performance.now();
    s = { ...opsi, lajur: [], hias: {}, li: 0, mulai: kini, mulaiLajur: kini, lalu: kini, interval: [], pasangan: {}, selesai: false };
    s.batasLajur = naik ? opsi.detik * 1000 : opsi.interval * 1000;
    ambil(0);
    aturJendela();
    gambar();
    jalan();
  }
  let rafId = 0;
  function jalan() {
    cancelAnimationFrame(rafId);
    const t = () => {
      if (!s || s.selesai) return;
      const kini = performance.now();
      const dLajur = kini - s.mulaiLajur;
      bilah.firstChild.style.transform = `scaleX(${Math.max(0, 1 - dLajur / s.batasLajur)})`;
      perbaruiKepala(kini);
      if (dLajur >= s.batasLajur) gantiLajur();
      if (s && !s.selesai) rafId = requestAnimationFrame(t);
    };
    rafId = requestAnimationFrame(t);
  }
  function gantiLajur() {
    const L = s.lajur[s.li];
    if (naik) {
      s.interval.push({ jml: L.jawab.length, salah: L.salah });
      if (s.li + 1 >= s.jumlahLajur) return akhiri();
      s.li++;
      ambil(s.li);
    } else {
      const sebelum = s.interval.reduce((a, x) => a + x.jml, 0), salahSebelum = s.interval.reduce((a, x) => a + x.salah, 0);
      s.interval.push({ jml: L.jawab.length - sebelum, salah: L.salah - salahSebelum });
      L.garis = (L.garis || []).concat(L.jawab.length);
      if (s.interval.length >= s.jumlahInterval) return akhiri();
      if (L.pos > L.d.length - 40) L.d.push(...deretAngka(r, 300));
    }
    s.mulaiLajur = s.lalu = performance.now();
    pindah.classList.remove('nyala'); void pindah.offsetWidth; pindah.classList.add('nyala');
    if (s.suara) bunyi(naik ? 880 : 660);
    getar(70);
    gambar();
  }
  function perbaruiKepala(kini) {
    const total = naik ? s.jumlahLajur * s.detik : s.jumlahInterval * s.interval;
    const lewat = (kini - s.mulai) / 1000, sudah = s.interval.length;
    const kiri = naik ? `Lajur ${s.li + 1} dari ${s.jumlahLajur}` : `Garis ${sudah + 1} dari ${s.jumlahInterval}`;
    const jumlahDetik = naik ? total : (s.batasLajur / 1000) * s.jumlahInterval;
    const teks = `<span>${kiri}</span><span>Sisa ${waktu(jumlahDetik - lewat)}</span>`;
    if (kepala.innerHTML !== teks) kepala.innerHTML = teks;
  }
  function gambar() {
    const p = s.lajur[s.li].pos;
    for (const x of sel) {
      const L = ambil(s.li + x.k), i = naik ? p + 1 + atas - x.b : p - atas + x.b;
      const ada = L && i >= 0 && i < L.d.length;
      // jawaban pasangan (k, k+1) ditaruh di baris yang tampil di atas pasangan itu
      const k = naik ? i - 1 : i, j = L && k >= 0 && k < L.jawab.length ? L.jawab[k] : null;
      const td = ada ? String(L.d[i]) : '', tj = j ? String(j.v) : '';
      if (x.d.textContent !== td) x.d.textContent = td;
      if (x.j.textContent !== tj) x.j.textContent = tj;
      x.j.className = 'jawab' + (j && !j.ok ? ' keliru' : '');
    }
    const L = s.lajur[s.li];
    info.textContent = `${L.d[p]} tambah ${L.d[p + 1]}`;
  }
  function jawab(v) {
    if (!s || s.selesai) return;
    const L = s.lajur[s.li], kini = performance.now();
    if (!naik && L.pos > L.d.length - 40) L.d.push(...deretAngka(r, 300));
    if (L.pos + 1 >= L.d.length) return; // lajur habis, tunggu aba-aba
    const a = L.d[L.pos], b = L.d[L.pos + 1], ok = (a + b) % 10 === v;
    const k = kunciPasangan(a, b), P = s.pasangan[k] || (s.pasangan[k] = [0, 0, 0]);
    P[0]++; if (!ok) P[1]++; P[2] += Math.min(8000, kini - s.lalu); s.lalu = kini;
    L.jawab.push({ v, ok });
    if (ok) L.benar++; else L.salah++;
    L.pos++;
    gambar();
  }
  function akhiri(dini = false) {
    if (!s || s.selesai) return;
    s.selesai = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', saatUkuran);
    if (dini) {
      const L = s.lajur[s.li];
      if (naik) { if (L.jawab.length) s.interval.push({ jml: L.jawab.length, salah: L.salah, putus: true }); }
      else {
        const sebelum = s.interval.reduce((a, x) => a + x.jml, 0), salahSebelum = s.interval.reduce((a, x) => a + x.salah, 0);
        if (L.jawab.length - sebelum > 0) s.interval.push({ jml: L.jawab.length - sebelum, salah: L.salah - salahSebelum, putus: true });
      }
    }
    if (onSelesai) onSelesai({ interval: s.interval, opsi: s, dini, pasangan: s.pasangan, durasi: (performance.now() - s.mulai) / 1000 });
  }
  keypad.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('button[data-d]');
    if (!b) return;
    e.preventDefault();
    b.classList.add('tekan'); setTimeout(() => b.classList.remove('tekan'), 90);
    jawab(Number(b.dataset.d));
  });
  keypad.addEventListener('click', (e) => { if (e.detail === 0) { const b = e.target.closest('button[data-d]'); if (b) jawab(Number(b.dataset.d)); } });
  const tombolKeyboard = (e) => {
    if (!s || s.selesai || !root.isConnected) return;
    if (/^[0-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      e.preventDefault();
      jawab(Number(e.key));
    }
  };
  document.addEventListener('keydown', tombolKeyboard);
  berhenti.addEventListener('click', () => (demo ? mulai(s) : akhiri(true)));
  return { mulai, akhiri: () => akhiri(true), lepas: () => { document.removeEventListener('keydown', tombolKeyboard); window.removeEventListener('resize', saatUkuran); cancelAnimationFrame(rafId); if (s) s.selesai = true; } };
}

// ---------------------------------------------------------------- ringkasan hasil
export function ringkas(interval) {
  const jml = interval.map((x) => x.jml), salah = interval.map((x) => x.salah);
  const n = jml.length, total = jml.reduce((a, b) => a + b, 0), totSalah = salah.reduce((a, b) => a + b, 0);
  const rata = n ? total / n : 0;
  const separuh = Math.floor(n / 2);
  const awal = separuh ? jml.slice(0, separuh).reduce((a, b) => a + b, 0) / separuh : rata;
  const akhir = n - separuh ? jml.slice(separuh).reduce((a, b) => a + b, 0) / (n - separuh) : rata;
  return {
    n, total, totSalah, rata, jml, salah,
    rentang: n ? Math.max(...jml) - Math.min(...jml) : 0,
    tren: awal > 0 ? ((akhir - awal) / awal) * 100 : 0,
    ketelitian: total ? ((total - totSalah) / total) * 100 : 0,
  };
}

export function demoKoran(root) {
  const hasil = el('p', { class: 'demo-hasil', 'aria-live': 'polite' });
  const papan = el('div');
  root.replaceChildren(papan, hasil);
  const p = papanKoran(papan, {
    jenis: 'kraepelin', demo: true,
    onSelesai: ({ interval }) => {
      const x = interval[0] || { jml: 0, salah: 0 };
      hasil.textContent = `${x.jml} jawaban dalam 20 detik, ${x.salah} salah. Latihan penuh ada di halaman tes Kraepelin.`;
      setTimeout(() => p.mulai({ jumlahLajur: 1, detik: 20, suara: false }), 50);
    },
  });
  p.mulai({ jumlahLajur: 1, detik: 20, suara: false });
}
