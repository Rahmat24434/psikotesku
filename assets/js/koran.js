// Tes "koran": Kraepelin (dari bawah ke atas, pindah lajur tiap beberapa detik)
// dan Pauli (dari atas ke bawah, satu deret panjang dengan garis tiap interval).
// Tugasnya sama: jumlahkan dua angka berdekatan, tulis angka terakhir hasilnya.
import { acak, $, el, angka, waktu, bunyi, getar } from './acak.js?v=829d08ebc1';
import { grafikGaris } from './grafik.js?v=6600371ecf';
import * as riwayat from './riwayat.js?v=bebfe6246e';

const JENDELA = 4; // paling banyak angka yang tampak di atas dan di bawah pasangan aktif

function deretAngka(r, n) { const a = new Array(n); for (let i = 0; i < n; i++) a[i] = r.int(1, 9); return a; }

export function papanKoran(root, { jenis, onSelesai, demo = false }) {
  const naik = jenis === 'kraepelin'; // Kraepelin dikerjakan dari bawah ke atas
  const r = acak();
  let s = null; // keadaan sesi
  const lajurEl = el('div', { class: 'lajur', 'aria-hidden': 'true' });
  const info = el('p', { class: 'sembunyi', 'aria-live': 'polite' });
  const kepala = el('div', { class: 'tes-kepala' });
  const bilah = el('div', { class: 'bilah-waktu' }, el('span'));
  const pindah = el('div', { class: 'pindah', 'aria-hidden': 'true' }, naik ? 'Pindah' : 'Garis');
  const keypad = el('div', { class: 'keypad', role: 'group', 'aria-label': 'Tombol angka' });
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].forEach((d) => keypad.append(el('button', { type: 'button', 'data-d': String(d), class: d === 0 ? 'nol' : null }, String(d))));
  const berhenti = el('button', { type: 'button', class: 'tombol tombol-kecil' }, demo ? 'Ulangi' : 'Akhiri');
  const tengah = el('div', { class: 'koran-tengah' }, lajurEl, pindah);
  // Saat tes, papan mengisi satu layar penuh supaya tombol angka tidak perlu digulir di HP.
  root.replaceChildren(el('div', { class: 'koran' + (demo ? '' : ' penuh') }, el('div', { class: 'koran-atas' }, kepala, berhenti), bilah, tengah, info, keypad));
  let jendela = JENDELA;
  function aturJendela() {
    if (demo) return;
    const t = parseFloat(getComputedStyle(lajurEl).getPropertyValue('--t')) || 44;
    const ada = tengah.clientHeight;
    if (ada > 0) jendela = Math.max(1, Math.min(JENDELA, Math.floor((Math.floor(ada / t) - 2) / 2)));
  }
  const saatUkuran = () => { if (s && !s.selesai) { aturJendela(); gambar(); } };
  window.addEventListener('resize', saatUkuran);

  function lajurBaru() {
    return { d: deretAngka(r, naik ? 90 : 400), pos: 0, jawab: [], benar: 0, salah: 0 };
  }
  function mulai(opsi) {
    s = { ...opsi, lajur: [lajurBaru()], li: 0, mulai: performance.now(), mulaiLajur: performance.now(), interval: [], selesai: false };
    s.batasLajur = naik ? opsi.detik * 1000 : opsi.interval * 1000;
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
      s.lajur.push(lajurBaru());
    } else {
      const sebelum = s.interval.reduce((a, x) => a + x.jml, 0), salahSebelum = s.interval.reduce((a, x) => a + x.salah, 0);
      s.interval.push({ jml: L.jawab.length - sebelum, salah: L.salah - salahSebelum });
      if (s.interval.length >= s.jumlahInterval) return akhiri();
      if (L.pos > L.d.length - 40) L.d.push(...deretAngka(r, 300));
    }
    s.mulaiLajur = performance.now();
    pindah.classList.remove('nyala'); void pindah.offsetWidth; pindah.classList.add('nyala');
    if (s.suara) bunyi(naik ? 880 : 660);
    getar(70);
    gambar();
  }
  function perbaruiKepala(kini) {
    const total = naik ? s.jumlahLajur * s.detik : s.jumlahInterval * s.interval;
    const lewat = (kini - s.mulai) / 1000;
    const kiri = naik ? `Lajur ${s.li + 1} dari ${s.jumlahLajur}` : `Garis ${s.interval.length + 1} dari ${s.jumlahInterval}`;
    const teks = `<span>${kiri}</span><span>Sisa ${waktu(total - lewat)}</span>`;
    if (kepala.innerHTML !== teks) kepala.innerHTML = teks;
  }
  function gambar() {
    const L = s.lajur[s.li], p = L.pos;
    const idx = [];
    for (let i = p - jendela; i <= p + 1 + jendela; i++) idx.push(i);
    if (naik) idx.reverse(); // indeks besar di atas
    lajurEl.replaceChildren(...idx.map((i) => {
      const ada = i >= 0 && i < L.d.length;
      const aktif = i === p || i === p + 1;
      // jawaban pasangan (k, k+1) ditaruh di baris yang tampil di atas pasangan itu
      const k = naik ? i - 1 : i;
      const j = k >= 0 && k < L.jawab.length ? L.jawab[k] : null;
      return el('div', { class: 'baris' + (aktif ? ' aktif' : '') + (i === p + (naik ? 1 : 0) ? ' atas' : '') },
        el('span', { class: 'digit' }, ada ? String(L.d[i]) : ''),
        el('span', { class: 'jawab' + (j && !j.ok ? ' keliru' : '') }, j ? String(j.v) : ''));
    }));
    info.textContent = `${L.d[p]} tambah ${L.d[p + 1]}`;
  }
  function jawab(v) {
    if (!s || s.selesai) return;
    const L = s.lajur[s.li];
    if (!naik && L.pos > L.d.length - 40) L.d.push(...deretAngka(r, 300));
    if (L.pos + 1 >= L.d.length) return; // lajur habis, tunggu aba-aba
    const ok = (L.d[L.pos] + L.d[L.pos + 1]) % 10 === v;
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
      if (naik) { if (L.jawab.length) s.interval.push({ jml: L.jawab.length, salah: L.salah }); }
      else {
        const sebelum = s.interval.reduce((a, x) => a + x.jml, 0), salahSebelum = s.interval.reduce((a, x) => a + x.salah, 0);
        if (L.jawab.length - sebelum > 0) s.interval.push({ jml: L.jawab.length - sebelum, salah: L.salah - salahSebelum });
      }
    }
    if (onSelesai) onSelesai({ interval: s.interval, opsi: s, dini, durasi: (performance.now() - s.mulai) / 1000 });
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

export function tampilHasil(wadah, jenis, h, hasil) {
  const naik = jenis === 'kraepelin';
  const satuan = naik ? 'lajur' : 'interval';
  const tren = h.tren > 5 ? 'naik' : h.tren < -5 ? 'turun' : 'stabil';
  const catatan = [];
  if (h.n < 2) catatan.push('Sesi terlalu pendek untuk melihat pola. Coba sesi dengan lebih banyak ' + satuan + '.');
  else {
    catatan.push(tren === 'turun'
      ? `Jumlah jawaban di paruh kedua turun ${angka(Math.abs(h.tren))}% dibanding paruh pertama. Latih ketahanan dengan sesi yang lebih panjang dan jaga ritme sejak awal.`
      : tren === 'naik' ? `Jumlah jawaban di paruh kedua naik ${angka(h.tren)}%. Kamu makin lancar seiring waktu; coba mulai lebih cepat sejak ${satuan} pertama.`
        : 'Kecepatanmu cukup stabil dari awal sampai akhir.');
    catatan.push(h.ketelitian >= 97 ? 'Ketelitianmu sangat baik.' : h.ketelitian >= 90 ? 'Ketelitianmu baik. Kesalahan kecil biasanya muncul saat terburu-buru.' :
      'Banyak jawaban yang salah. Perlambat sedikit sampai jawabanmu tepat, lalu naikkan kecepatan perlahan.');
  }
  wadah.replaceChildren(
    el('h2', { tabindex: '-1', id: 'judul-hasil' }, hasil.dini ? 'Hasil (dihentikan lebih awal)' : 'Hasil latihan'),
    el('dl', { class: 'ubin-hasil' },
      el('div', {}, el('dt', {}, 'Rata-rata per ' + satuan), el('dd', {}, angka(h.rata)), el('p', {}, 'Kecepatan')),
      el('div', {}, el('dt', {}, 'Jawaban salah'), el('dd', {}, angka(h.totSalah, 0)), el('p', {}, 'Ketelitian ' + angka(h.ketelitian) + '%')),
      el('div', {}, el('dt', {}, 'Selisih tertinggi dan terendah'), el('dd', {}, angka(h.rentang, 0)), el('p', {}, 'Keajegan, makin kecil makin stabil')),
      el('div', {}, el('dt', {}, 'Paruh kedua dibanding pertama'), el('dd', {}, (h.tren > 0 ? '+' : '') + angka(h.tren) + '%'), el('p', {}, 'Ketahanan'))),
    el('div', { class: 'grafik-wadah' }),
    el('ul', { class: 'catatan-hasil' }, ...catatan.map((c) => el('li', {}, c))),
    el('p', { class: 'kecil' }, `Total ${angka(h.total, 0)} jawaban dalam ${angka(h.n, 0)} ${satuan}. Angka ini untuk memantau latihanmu sendiri, bukan skor resmi; tiap lembaga memakai cara penilaian dan norma yang berbeda.`));
  wadah.querySelector('.grafik-wadah').innerHTML = grafikGaris(h.jml, { salah: h.salah, labelX: naik ? 'Lajur' : 'Interval' });
  wadah.querySelector('#judul-hasil').focus();
}

export function tampilRiwayat(wadah, tes) {
  const r = riwayat.muat(tes);
  if (!r.length) { wadah.replaceChildren(el('p', { class: 'kecil' }, 'Belum ada riwayat. Hasil latihanmu akan tersimpan di perangkat ini.')); return; }
  wadah.replaceChildren(el('table', { class: 'riwayat' },
    el('thead', {}, el('tr', {}, el('th', {}, 'Waktu'), el('th', {}, 'Sesi'), el('th', {}, 'Rata-rata'), el('th', {}, 'Salah'))),
    el('tbody', {}, ...r.map((x) => el('tr', {}, el('td', {}, riwayat.tanggal(x.waktu)), el('td', {}, x.sesi), el('td', {}, angka(x.rata)), el('td', {}, angka(x.salah, 0)))))));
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
