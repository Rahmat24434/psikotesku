// Tes pilihan ganda berwaktu (deret angka, hitungan cepat, verbal, logika) dan tes ketelitian (sama atau beda).
import { acak, el, angka, waktu, getar } from './acak.js?v=829d08ebc1';
import { soalDeret, soalHitung, soalVerbal, soalTeliti } from './soal.js?v=3eaaf1aef4';
import { soalLogika } from './logika.js?v=9056f00f0a';
import { rekapJenis } from './analisis.js?v=93e3cd97c5';
import * as riwayat from './riwayat.js?v=ac32594bb9';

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
  const jawab = new Array(jumlah).fill(null), lama = new Array(jumlah).fill(0);
  let i = 0, selesai = false;
  const mulai = performance.now(), batas = menit * 60 * 1000;
  // waktu yang dipakai di tiap soal, termasuk saat kembali ke soal itu
  let masuk = mulai;
  const catatLama = () => { const k = performance.now(); lama[i] += k - masuk; masuk = k; };
  const ke = (k) => { catatLama(); i = k; gambar(); };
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
      el('div', { class: 'opsi' + (s.gambar ? ' opsi-gambar' : s.kode ? ' opsi-kode' : ''), role: 'radiogroup', 'aria-labelledby': 'tanya' }, ...s.opsi.map((o, k) => {
        const isi = el('span', {}); if (s.gambar) isi.innerHTML = o; else isi.textContent = o;
        const b = el('button', { type: 'button', role: 'radio', 'aria-checked': String(jawab[i] === k), class: 'opsi-tombol' }, el('span', { class: 'huruf' }, HURUF[k]), isi);
        b.addEventListener('click', () => { const asal = i; jawab[i] = k; getar(15); gambar(); if (i < jumlah - 1) setTimeout(() => { if (!selesai && i === asal) ke(i + 1); }, 160); });
        return b;
      })));
    kotak.querySelector('.tanya').innerHTML = s.tanya;
    nav.replaceChildren(
      el('button', { type: 'button', class: 'tombol', disabled: i === 0, onclick: () => ke(i - 1) }, 'Sebelumnya'),
      i < jumlah - 1 ? el('button', { type: 'button', class: 'tombol', onclick: () => ke(i + 1) }, 'Berikutnya')
        : el('button', { type: 'button', class: 'tombol tombol-utama', onclick: tanyaSelesai }, 'Selesai'));
    peta.replaceChildren(...jawab.map((_, k) => el('button', { type: 'button', class: (jawab[k] != null ? 'terjawab' : '') + (k === i ? ' kini' : ''), 'aria-label': `Soal ${k + 1}${jawab[k] != null ? ', sudah dijawab' : ''}`, onclick: () => ke(k) }, String(k + 1))));
  }
  function tanyaSelesai() {
    const kosong = jawab.filter((x) => x == null).length;
    if (!kosong) return akhiri();
    konfirmasi.hidden = false;
    konfirmasi.replaceChildren(el('p', {}, `Masih ada ${kosong} soal yang belum dijawab. Selesaikan sekarang?`),
      el('div', { class: 'deret' }, el('button', { type: 'button', class: 'tombol tombol-utama', onclick: akhiri }, 'Ya, selesai'),
        el('button', { type: 'button', class: 'tombol', onclick: () => { konfirmasi.hidden = true; const k = jawab.indexOf(null); if (k >= 0) ke(k); } }, 'Kembali ke soal kosong')));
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
    catatLama();
    cancelAnimationFrame(raf);
    document.removeEventListener('keydown', kunciTombol);
    for (let k = 0; k < jumlah; k++) ambil(k);
    const benar = soal.reduce((a, s, k) => a + (jawab[k] === s.kunci ? 1 : 0), 0);
    onSelesai({ soal, jawab, lama, benar, jumlah, habis, durasi: Math.min(batas, performance.now() - mulai) / 1000 });
  }
  const kunciTombol = (e) => {
    if (selesai || !root.isConnected) return;
    const k = 'abcde'.indexOf(e.key.toLowerCase());
    if (k >= 0 && k < ambil(i).opsi.length && !e.ctrlKey && !e.metaKey) { e.preventDefault(); kotak.querySelectorAll('.opsi-tombol')[k].click(); }
    else if (e.key === 'ArrowRight' && i < jumlah - 1) ke(i + 1);
    else if (e.key === 'ArrowLeft' && i > 0) ke(i - 1);
  };
  document.addEventListener('keydown', kunciTombol);
  gambar();
  setTimeout(cicil, 60);
  raf = requestAnimationFrame(detak);
  return { akhiri: () => akhiri() };
}

const batangJenis = (R) => el('div', { class: 'batang-daftar rapat' }, ...R.map((x) => el('div', { class: 'batang' + (x.nilai < 60 ? ' lemah' : '') }, el('span', { class: 'batang-nama' }, x.jenis), el('span', { class: 'batang-isi' }, el('i', { style: `width:${Math.max(2, x.nilai)}%` })), el('b', {}, `${x.benar}/${x.jumlah}`))));

// Kesimpulan satu kalimat dari hasil pilihan ganda.
export function bacaPilihan({ soal, jawab, lama, benar, jumlah, habis, durasi }) {
  const nilai = Math.round((benar / jumlah) * 100), kosong = jawab.filter((x) => x == null).length, R = rekapJenis({ soal, jawab, lama }), salah = R.map((x) => ({ ...x, s: x.jumlah - x.benar })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s || a.nilai - b.nilai);
  const lambat = lama ? lama.map((v, k) => ({ k, d: v / 1000 })).filter((x) => x.d > Math.max(25, (durasi / jumlah) * 2.4)).sort((a, b) => b.d - a.d) : [];
  let judul, isi;
  if (kosong === jumlah) { judul = 'Belum ada soal yang dijawab'; isi = 'Pembahasannya tetap bisa kamu baca di bawah.'; }
  else if (habis && kosong >= jumlah * 0.2) { judul = `Waktu habis sebelum ${kosong} soal dijawab`; isi = `Dari ${jumlah - kosong} soal yang dijawab, ${benar} benar. Lewati soal yang belum terlihat caranya dalam 30 detik, lalu kembali di akhir.`; }
  else if (benar === jumlah) { judul = 'Semua jawabanmu benar'; isi = `Rata-rata ${angka(durasi / jumlah)} detik per soal. Coba paket yang lebih panjang.`; }
  else if (R.length >= 2 && salah.length && salah[0].s >= 2 && salah[0].nilai < 70) { const n = salah.filter((x) => x.s === salah[0].s).slice(0, 2).map((x) => x.jenis.toLowerCase()); judul = `Paling banyak salah: ${n.join(' dan ')}`; isi = `Nilaimu ${nilai}. Kalau jenis itu dikuasai, nilaimu bisa naik ${angka((salah[0].s / jumlah) * 100, 0)} angka.`; }
  else if (nilai >= 80) { judul = `${benar} dari ${jumlah} benar, hampir sempurna`; isi = 'Baca pembahasan soal yang salah, lalu coba paket yang lebih panjang.'; }
  else { judul = `${benar} dari ${jumlah} soal benar`; isi = 'Baca pembahasan soal yang salah sebelum mengulang, supaya polanya melekat.'; }
  return { nilai, kosong, R, lambat, judul, isi, lemah: salah[0] || null };
}

export function hasilPilihan(wadah, h, { hanyaBahas = false, lalu = null, latih = null } = {}) {
  const { soal, jawab, benar, jumlah, durasi } = h, b = bacaPilihan(h);
  const daftar = el('ol', { class: 'bahas' }, ...soal.map((s, k) => {
    const ok = jawab[k] === s.kunci, li = el('li', { class: ok ? 'ok' : 'tidak', value: String(k + 1) });
    li.innerHTML = `<div class="bahas-tanya">${s.tanya}</div><p>${jawab[k] == null ? 'Tidak dijawab.' : `Jawabanmu: ${HURUF[jawab[k]]}. ${s.opsi[jawab[k]]}`}${ok ? '' : ` <span class="kunci">Kunci: ${HURUF[s.kunci]}. ${s.opsi[s.kunci]}</span>`}</p><p class="kecil">${s.jelas}</p>`;
    return li;
  }));
  if (hanyaBahas) { wadah.replaceChildren(daftar); return b.nilai; }
  const nSalah = jumlah - benar, saring = nSalah && benar ? el('div', { class: 'saring', role: 'group', 'aria-label': 'Pembahasan yang ditampilkan' }) : null;
  if (saring) {
    const T = [['Yang salah', nSalah, true], ['Semua soal', jumlah, false]].map(([n, j, hanya]) => el('button', { type: 'button', 'aria-pressed': String(hanya), onclick: () => { daftar.classList.toggle('hanya-salah', hanya); T.forEach((t, i) => t.setAttribute('aria-pressed', String((i === 0) === hanya))); } }, `${n} (${j})`));
    saring.append(...T); daftar.classList.add('hanya-salah');
  }
  const dn = lalu && Number.isFinite(lalu.nilai) ? b.nilai - lalu.nilai : null;
  wadah.replaceChildren(...[
    el('h2', { tabindex: '-1', id: 'judul-hasil', class: 'judul-baca' }, b.judul), el('p', { class: 'baca-isi' }, b.isi),
    el('dl', { class: 'aspek' },
      el('div', {}, el('dt', {}, 'Nilai'), el('dd', {}, String(b.nilai)), el('p', {}, `${benar} dari ${jumlah} benar`), dn == null ? null : el('span', { class: 'beda' + (dn > 0 ? ' baik' : dn < 0 ? ' kurang' : '') }, dn ? `${dn > 0 ? 'naik' : 'turun'} ${Math.abs(dn)} dari sesi lalu` : 'sama dengan sesi lalu')),
      el('div', {}, el('dt', {}, 'Waktu dipakai'), el('dd', {}, waktu(durasi)), el('p', {}, `${angka(durasi / jumlah)} detik per soal`)),
      el('div', {}, el('dt', {}, 'Tidak dijawab'), el('dd', {}, String(b.kosong)), el('p', {}, 'dihitung salah'))),
    b.R.length >= 2 ? el('section', {}, el('h3', {}, 'Hasil per jenis soal'), batangJenis(b.R)) : null,
    b.lambat.length ? el('p', { class: 'catatan' }, `Soal nomor ${b.lambat.slice(0, 3).map((x) => x.k + 1).join(', ')} memakan waktu paling lama (${b.lambat.slice(0, 3).map((x) => angka(x.d, 0) + ' detik').join(', ')}). Pada tes sungguhan, lewati dulu lalu kembali di akhir.`) : null,
    b.lemah && latih && latih(b.lemah.jenis) ? el('section', { class: 'berikut' }, el('div', {}, el('h3', {}, `Latihan berikutnya: ${b.lemah.jenis.toLowerCase()}`), el('p', {}, `${b.lemah.benar} dari ${b.lemah.jumlah} benar di jenis ini. Kerjakan satu sesi khusus jenis itu.`)), el('button', { type: 'button', class: 'tombol tombol-utama', onclick: latih(b.lemah.jenis) }, 'Mulai yang ini')) : null,
    el('h3', {}, 'Pembahasan'), saring, daftar].filter(Boolean));
  wadah.querySelector('#judul-hasil').focus();
  return b.nilai;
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

export function hasilTeliti(wadah, { benar, salah, keliru, menit, dini }, { lalu = null } = {}) {
  const total = benar + salah, akurasi = total ? (benar / total) * 100 : 0, cepat = menit > 0 ? total / menit : 0, da = lalu && Number.isFinite(lalu.akurasi) ? akurasi - lalu.akurasi : null;
  const judul = !total ? 'Belum ada pasangan yang dijawab' : akurasi < 90 ? 'Pelankan dulu, terlalu banyak yang keliru' : akurasi < 97 ? 'Ketepatanmu cukup, masih bisa lebih teliti' : 'Tepat dan teliti, sekarang tambah kecepatan';
  wadah.replaceChildren(...[
    el('h2', { tabindex: '-1', id: 'judul-hasil', class: 'judul-baca' }, judul), el('p', { class: 'baca-isi' }, `${dini ? 'Sesi ini dihentikan lebih awal. ' : ''}${total ? `${benar} dari ${total} pasangan benar.` : 'Ketuk Sama atau Beda untuk menjawab.'}`),
    el('dl', { class: 'aspek' },
      el('div', {}, el('dt', {}, 'Ketepatan'), el('dd', {}, angka(akurasi) + '%'), el('p', {}, `${salah} salah`), da == null ? null : el('span', { class: 'beda' + (da > 0.5 ? ' baik' : da < -0.5 ? ' kurang' : '') }, Math.abs(da) < 0.5 ? 'sama dengan sesi lalu' : `${da > 0 ? 'naik' : 'turun'} ${angka(Math.abs(da))}% dari sesi lalu`)),
      el('div', {}, el('dt', {}, 'Kecepatan'), el('dd', {}, angka(cepat)), el('p', {}, 'pasangan per menit')),
      el('div', {}, el('dt', {}, 'Benar'), el('dd', {}, String(benar)), el('p', {}, `dari ${total} pasangan`))),
    keliru.length ? el('h3', {}, 'Pasangan yang keliru') : null,
    keliru.length ? el('ul', { class: 'keliru-daftar' }, ...keliru.slice(0, 12).map((k) => el('li', {}, el('span', {}, k.kiri), el('span', {}, k.kanan), el('b', {}, k.sama ? 'Sama' : 'Beda')))) : null].filter(Boolean));
  wadah.querySelector('#judul-hasil').focus();
  return akurasi;
}
export { riwayat };
