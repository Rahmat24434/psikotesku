// Tes pilihan ganda berwaktu (deret angka, hitungan cepat, verbal, logika) dan tes ketelitian (sama atau beda).
import { acak, el, angka, waktu, getar } from './acak.js?v=829d08ebc1';
import { soalDeret, soalHitung, soalVerbal, soalTeliti } from './soal.js?v=ae1700f4d0';
import { soalLogika } from './logika.js?v=d6cb820ba6';
import * as riwayat from './riwayat.js?v=bebfe6246e';

const HURUF = ['A', 'B', 'C', 'D', 'E'];
const PEMBUAT = { deret: soalDeret, hitungan: soalHitung, verbal: soalVerbal, logika: soalLogika };

// buat: pembuat soal (r, mode); siap: daftar soal yang sudah jadi (misalnya soal hafalan)
export function tesPilihan(root, { tes, jumlah, menit, mode, buat = PEMBUAT[tes], siap = null, onSelesai }) {
  const r = acak();
  const soal = siap ? siap.slice() : new Array(jumlah);
  jumlah = soal.length;
  const lihat = new Set();
  // Soal dibuat saat dibutuhkan; sisanya dicicil di belakang layar supaya layar pertama langsung muncul.
  function ambil(k) {
    for (let coba = 0; !soal[k]; coba++) {
      const s = buat(r, mode), kunci = s.tanya + '|' + s.opsi[s.kunci] + (s.ulang ? s.opsi.join('') : '');
      if (lihat.has(kunci) && coba < 60) continue;
      lihat.add(kunci);
      soal[k] = s;
    }
    return soal[k];
  }
  const cicil = () => { const k = soal.findIndex((s) => !s); if (k < 0 || selesai) return; ambil(k); setTimeout(cicil, 12); };
  const jawab = new Array(jumlah).fill(null);
  let i = 0, selesai = false;
  const mulai = performance.now(), batas = menit * 60 * 1000;
  const kepala = el('div', { class: 'tes-kepala' });
  const bilah = el('div', { class: 'bilah-waktu' }, el('span'));
  const kotak = el('div', { class: 'soal' });
  const nav = el('div', { class: 'nav-soal' });
  const peta = el('div', { class: 'peta-soal', role: 'group', 'aria-label': 'Nomor soal' });
  const konfirmasi = el('div', { class: 'konfirmasi', hidden: true });
  root.replaceChildren(el('div', { class: 'tes-pg' }, kepala, bilah, kotak, nav, peta, konfirmasi));

  function gambar() {
    const s = ambil(i);
    kotak.replaceChildren(
      el('p', { class: 'nomor' }, `Soal ${i + 1} dari ${jumlah}`),
      el('div', { class: 'tanya' + (s.angkaBesar ? ' tanya-angka' : ''), id: 'tanya' }),
      el('div', { class: 'opsi' + (s.gambar ? ' opsi-gambar' : ''), role: 'radiogroup', 'aria-labelledby': 'tanya' }, ...s.opsi.map((o, k) => {
        const isi = el('span', {}); if (s.gambar) isi.innerHTML = o; else isi.textContent = o;
        const b = el('button', { type: 'button', role: 'radio', 'aria-checked': String(jawab[i] === k), class: 'opsi-tombol' }, el('span', { class: 'huruf' }, HURUF[k]), isi);
        b.addEventListener('click', () => { const asal = i; jawab[i] = k; getar(15); gambar(); if (i < jumlah - 1) setTimeout(() => { if (!selesai && i === asal) { i++; gambar(); } }, 160); });
        return b;
      })));
    kotak.querySelector('.tanya').innerHTML = s.tanya;
    nav.replaceChildren(
      el('button', { type: 'button', class: 'tombol', disabled: i === 0, onclick: () => { i--; gambar(); } }, 'Sebelumnya'),
      i < jumlah - 1 ? el('button', { type: 'button', class: 'tombol', onclick: () => { i++; gambar(); } }, 'Berikutnya')
        : el('button', { type: 'button', class: 'tombol tombol-utama', onclick: tanyaSelesai }, 'Selesai'));
    peta.replaceChildren(...jawab.map((_, k) => el('button', { type: 'button', class: (jawab[k] != null ? 'terjawab' : '') + (k === i ? ' kini' : ''), 'aria-label': `Soal ${k + 1}${jawab[k] != null ? ', sudah dijawab' : ''}`, onclick: () => { i = k; gambar(); } }, String(k + 1))));
  }
  function tanyaSelesai() {
    const kosong = jawab.filter((x) => x == null).length;
    if (!kosong) return akhiri();
    konfirmasi.hidden = false;
    konfirmasi.replaceChildren(el('p', {}, `Masih ada ${kosong} soal yang belum dijawab. Selesaikan sekarang?`),
      el('div', { class: 'deret' }, el('button', { type: 'button', class: 'tombol tombol-utama', onclick: akhiri }, 'Ya, selesai'),
        el('button', { type: 'button', class: 'tombol', onclick: () => { konfirmasi.hidden = true; const k = jawab.indexOf(null); if (k >= 0) { i = k; gambar(); } } }, 'Kembali ke soal kosong')));
    konfirmasi.querySelector('button').focus();
  }
  let raf = 0;
  const detak = () => {
    if (selesai) return;
    const lewat = performance.now() - mulai;
    bilah.firstChild.style.transform = `scaleX(${Math.max(0, 1 - lewat / batas)})`;
    const t = `<span>${jawab.filter((x) => x != null).length} dari ${jumlah} terjawab</span><span>Sisa ${waktu((batas - lewat) / 1000)}</span>`;
    if (kepala.innerHTML !== t) kepala.innerHTML = t;
    if (lewat >= batas) return akhiri(true);
    raf = requestAnimationFrame(detak);
  };
  function akhiri(habis = false) {
    if (selesai) return;
    selesai = true;
    cancelAnimationFrame(raf);
    document.removeEventListener('keydown', kunciTombol);
    for (let k = 0; k < jumlah; k++) ambil(k);
    const benar = soal.reduce((a, s, k) => a + (jawab[k] === s.kunci ? 1 : 0), 0);
    onSelesai({ soal, jawab, benar, jumlah, habis, durasi: Math.min(batas, performance.now() - mulai) / 1000 });
  }
  const kunciTombol = (e) => {
    if (selesai || !root.isConnected) return;
    const k = 'abcde'.indexOf(e.key.toLowerCase());
    if (k >= 0 && k < ambil(i).opsi.length && !e.ctrlKey && !e.metaKey) { e.preventDefault(); kotak.querySelectorAll('.opsi-tombol')[k].click(); }
    else if (e.key === 'ArrowRight' && i < jumlah - 1) { i++; gambar(); }
    else if (e.key === 'ArrowLeft' && i > 0) { i--; gambar(); }
  };
  document.addEventListener('keydown', kunciTombol);
  gambar();
  setTimeout(cicil, 60);
  raf = requestAnimationFrame(detak);
  return { akhiri: () => akhiri() };
}

export function hasilPilihan(wadah, { soal, jawab, benar, jumlah, habis, durasi }, { hanyaBahas = false } = {}) {
  const nilai = Math.round((benar / jumlah) * 100);
  wadah.replaceChildren(...[
    hanyaBahas ? null : el('h2', { tabindex: '-1', id: 'judul-hasil' }, habis ? 'Waktu habis' : 'Hasil latihan'),
    hanyaBahas ? null : el('dl', { class: 'ubin-hasil' },
      el('div', {}, el('dt', {}, 'Jawaban benar'), el('dd', {}, `${benar}/${jumlah}`), el('p', {}, `Nilai ${nilai}`)),
      el('div', {}, el('dt', {}, 'Waktu dipakai'), el('dd', {}, waktu(durasi)), el('p', {}, `${angka(durasi / jumlah)} detik per soal`)),
      el('div', {}, el('dt', {}, 'Tidak dijawab'), el('dd', {}, String(jawab.filter((x) => x == null).length)), el('p', {}, 'Soal kosong dihitung salah'))),
    hanyaBahas ? null : el('h3', {}, 'Pembahasan'),
    el('ol', { class: 'bahas' }, ...soal.map((s, k) => {
      const ok = jawab[k] === s.kunci;
      const li = el('li', { class: ok ? 'ok' : 'tidak' });
      li.innerHTML = `<div class="bahas-tanya">${s.tanya}</div><p>${jawab[k] == null ? 'Tidak dijawab.' : `Jawabanmu: ${HURUF[jawab[k]]}. ${s.opsi[jawab[k]]}`}${ok ? '' : ` <span class="kunci">Kunci: ${HURUF[s.kunci]}. ${s.opsi[s.kunci]}</span>`}</p><p class="kecil">${s.jelas}</p>`;
      return li;
    }))].filter(Boolean));
  if (!hanyaBahas) wadah.querySelector('#judul-hasil').focus();
  return nilai;
}

// ---------------------------------------------------------------- ketelitian
export function tesTeliti(root, { menit, onSelesai }) {
  const r = acak();
  let s = soalTeliti(r), benar = 0, salah = 0, selesai = false;
  const keliru = [];
  const mulai = performance.now(), batas = menit * 60 * 1000;
  const kepala = el('div', { class: 'tes-kepala' });
  const bilah = el('div', { class: 'bilah-waktu' }, el('span'));
  const pasang = el('div', { class: 'pasangan', 'aria-live': 'polite' });
  const umpan = el('p', { class: 'umpan', 'aria-live': 'polite' });
  const tSama = el('button', { type: 'button', class: 'tombol tombol-besar' }, 'Sama');
  const tBeda = el('button', { type: 'button', class: 'tombol tombol-besar' }, 'Beda');
  const henti = el('button', { type: 'button', class: 'tombol tombol-kecil' }, 'Akhiri sekarang');
  root.replaceChildren(el('div', { class: 'tes-teliti' }, kepala, bilah, pasang, el('div', { class: 'pilih-teliti' }, tSama, tBeda), umpan,
    el('p', { class: 'kecil hanya-desktop' }, 'Papan ketik: tekan S untuk Sama, B untuk Beda.'), el('div', { class: 'koran-bawah' }, henti)));
  function gambar() { pasang.innerHTML = `<p class="teks-teliti">${esc(s.kiri)}</p><p class="teks-teliti">${esc(s.kanan)}</p>`; }
  function pilih(sama) {
    if (selesai) return;
    if (sama === s.sama) { benar++; umpan.textContent = ''; } else { salah++; keliru.push(s); umpan.textContent = 'Keliru'; getar(40); }
    s = soalTeliti(r);
    gambar();
  }
  tSama.addEventListener('click', () => pilih(true));
  tBeda.addEventListener('click', () => pilih(false));
  const kunci = (e) => {
    if (selesai || !root.isConnected || e.ctrlKey || e.metaKey) return;
    if (e.key === 's' || e.key === 'S') { e.preventDefault(); pilih(true); }
    if (e.key === 'b' || e.key === 'B') { e.preventDefault(); pilih(false); }
  };
  document.addEventListener('keydown', kunci);
  let raf = 0;
  const detak = () => {
    if (selesai) return;
    const lewat = performance.now() - mulai;
    bilah.firstChild.style.transform = `scaleX(${Math.max(0, 1 - lewat / batas)})`;
    const t = `<span>${benar + salah} dikerjakan</span><span>Sisa ${waktu((batas - lewat) / 1000)}</span>`;
    if (kepala.innerHTML !== t) kepala.innerHTML = t;
    if (lewat >= batas) { selesai = true; document.removeEventListener('keydown', kunci); return onSelesai({ benar, salah, keliru, menit }); }
    raf = requestAnimationFrame(detak);
  };
  gambar();
  raf = requestAnimationFrame(detak);
  henti.addEventListener('click', () => kontrol.akhiri());
  const kontrol = { akhiri: () => { if (!selesai) { selesai = true; cancelAnimationFrame(raf); document.removeEventListener('keydown', kunci); onSelesai({ benar, salah, keliru, menit: (performance.now() - mulai) / 60000, dini: true }); } } };
  return kontrol;
}
function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

export function hasilTeliti(wadah, { benar, salah, keliru, menit, dini }) {
  const total = benar + salah, akurasi = total ? (benar / total) * 100 : 0;
  wadah.replaceChildren(
    el('h2', { tabindex: '-1', id: 'judul-hasil' }, dini ? 'Hasil (dihentikan lebih awal)' : 'Hasil latihan'),
    el('dl', { class: 'ubin-hasil' },
      el('div', {}, el('dt', {}, 'Benar'), el('dd', {}, String(benar)), el('p', {}, `dari ${total} pasangan`)),
      el('div', {}, el('dt', {}, 'Ketepatan'), el('dd', {}, angka(akurasi) + '%'), el('p', {}, `${salah} salah`)),
      el('div', {}, el('dt', {}, 'Kecepatan'), el('dd', {}, angka(menit > 0 ? total / menit : 0)), el('p', {}, 'pasangan per menit'))),
    keliru.length ? el('h3', {}, 'Pasangan yang keliru') : null,
    keliru.length ? el('ul', { class: 'keliru-daftar' }, ...keliru.slice(0, 12).map((k) => el('li', {}, el('span', {}, k.kiri), el('span', {}, k.kanan), el('b', {}, k.sama ? 'Sama' : 'Beda')))) : null);
  wadah.querySelector('#judul-hasil').focus();
  return akurasi;
}
export { riwayat };
