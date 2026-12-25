// Latihan tes menggambar di satu lembar: orang (DAP), pohon (Baum), serta rumah, pohon, dan orang (HTP).
// Goresan disimpan sebagai titik 0..1 supaya tajam di ukuran apa pun. Tidak ada gambar yang dikirim ke server.
import { el, waktu } from './acak.js?v=829d08ebc1';
export const LEMBAR = {
  orang: { nama: 'Gambar orang', perintah: 'Gambarlah seorang manusia secara lengkap dari kepala sampai kaki.', rasio: 1.414, cek: ['Kepala, rambut, dan leher ada', 'Mata, hidung, mulut, dan telinga ada', 'Kedua tangan beserta jarinya ada', 'Kedua kaki beserta sepatunya ada', 'Mengenakan pakaian', 'Sedang melakukan kegiatan, bukan hanya berdiri', 'Bukan gambar tongkat (garis lidi)', 'Letaknya kira-kira di tengah kertas dan tidak terlalu kecil'], tanya: ['Nama orang itu', 'Umur dan pekerjaannya', 'Yang sedang ia lakukan', 'Sifat baik dan kekurangannya'] },
  pohon: { nama: 'Gambar pohon', perintah: 'Gambarlah sebuah pohon berkayu. Jangan menggambar pohon kelapa, pisang, bambu, pinus, atau tanaman perdu.', rasio: 1.414, cek: ['Akar atau pangkal batang tampak menapak tanah', 'Batangnya berupa dua garis, bukan satu garis', 'Dahan dan ranting ada', 'Daun atau tajuk ada', 'Bukan pohon yang dilarang (kelapa, pisang, bambu, pinus, perdu)', 'Buah atau bunga boleh ditambahkan', 'Ukurannya seimbang dengan kertas'], tanya: ['Nama pohonnya', 'Kira-kira umurnya', 'Tempat tumbuhnya'] },
  htp: { nama: 'Gambar rumah, pohon, dan orang', perintah: 'Gambarlah rumah, pohon, dan orang dalam satu kertas.', rasio: 0.707, cek: ['Rumah, pohon, dan orang semuanya ada', 'Rumah mempunyai atap, dinding, pintu, dan jendela', 'Pohon mempunyai batang, dahan, dan daun', 'Orang digambar lengkap dari kepala sampai kaki', 'Perbandingan ukurannya wajar', 'Ketiganya tampak dalam satu suasana', 'Tidak ada bagian yang terpotong tepi kertas'], tanya: ['Siapa orang di gambar itu', 'Hubungannya dengan rumah itu', 'Suasana yang ingin kamu gambarkan'] },
};
export function tesMenggambar(root, { jenis = 'orang', menit = 0, onSelesai }) {
  const L = LEMBAR[jenis], gores = [], ulang = []; let aktif = null, tebal = 2.4, selesai = false, raf = 0, sisi = 0, dpr = 1; const mulai = performance.now(), batas = menit * 60000;
  const kepala = el('div', { class: 'tes-kepala' }), bilah = el('div', { class: 'bilah-waktu', hidden: !batas }, el('span')), kanvas = el('canvas', { class: 'gb-kanvas' + (L.rasio < 1 ? ' lebar' : ''), 'aria-label': 'Kertas gambar. Gambar dengan jari, pena, atau tetikus.', style: `aspect-ratio:${1 / L.rasio}` });
  const alat = [['Tipis', 1.5], ['Sedang', 2.4], ['Tebal', 4.2], ['Penghapus', 0]].map(([n, t]) => el('button', { type: 'button', class: 'tombol tombol-kecil', 'aria-pressed': String(t === tebal), onclick: (e) => { tebal = t; alat.forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); } }, n));
  const urung = el('button', { type: 'button', class: 'tombol tombol-kecil', onclick: () => { if (gores.length) { ulang.push(gores.pop()); lukis(); } } }, 'Urungkan'), maju = el('button', { type: 'button', class: 'tombol tombol-kecil', onclick: () => { if (ulang.length) { gores.push(ulang.pop()); lukis(); } } }, 'Ulangi');
  const beres = el('button', { type: 'button', class: 'tombol tombol-utama tombol-besar', onclick: () => akhiri() }, 'Selesai menggambar');
  root.replaceChildren(el('div', { class: 'gb-tes' }, kepala, bilah, el('p', { class: 'gb-perintah' }, L.perintah), el('div', { class: 'deret gb-alat' }, ...alat, urung, maju), kanvas, el('div', { class: 'deret' }, beres)));
  function lukisKe(ctx, w) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, w * L.rasio); ctx.lineCap = ctx.lineJoin = 'round'; for (const g of gores) { ctx.strokeStyle = g.t ? '#26282D' : '#fff'; ctx.lineWidth = ((g.t || 16) * w) / 520; ctx.beginPath(); g.p.forEach(([x, y], i) => (i ? ctx.lineTo(x * w, y * w) : ctx.moveTo(x * w, y * w))); if (g.p.length === 1) ctx.lineTo(g.p[0][0] * w + 0.1, g.p[0][1] * w); ctx.stroke(); } }
  function lukis() { const c = kanvas.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); lukisKe(c, sisi); }
  function ukur() { sisi = kanvas.clientWidth || 320; dpr = Math.min(3, window.devicePixelRatio || 1); kanvas.width = Math.round(sisi * dpr); kanvas.height = Math.round(sisi * L.rasio * dpr); lukis(); }
  const titik = (e) => { const b = kanvas.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.width]; };
  kanvas.addEventListener('pointerdown', (e) => { if (selesai || (e.pointerType === 'mouse' && e.button)) return; e.preventDefault(); kanvas.setPointerCapture(e.pointerId); aktif = { t: tebal, p: [titik(e)] }; gores.push(aktif); ulang.length = 0; lukis(); });
  kanvas.addEventListener('pointermove', (e) => { if (!aktif) return; const d = e.getCoalescedEvents ? e.getCoalescedEvents() : []; for (const x of d.length ? d : [e]) aktif.p.push(titik(x)); lukis(); });
  const lepas = () => { aktif = null; }; kanvas.addEventListener('pointerup', lepas); kanvas.addEventListener('pointercancel', lepas);
  const detak = () => { if (selesai) return; const l = performance.now() - mulai, t = `<span>${L.nama}</span><span>${batas ? 'Sisa ' + waktu((batas - l) / 1000) : 'Waktu ' + waktu(l / 1000)}</span>`; if (kepala.innerHTML !== t) kepala.innerHTML = t; if (batas) { bilah.firstChild.style.transform = `scaleX(${Math.max(0, 1 - l / batas)})`; if (l >= batas) return akhiri(true); } raf = requestAnimationFrame(detak); };
  let tm = 0; const ubah = () => { clearTimeout(tm); tm = setTimeout(ukur, 120); }; window.addEventListener('resize', ubah);
  function akhiri(habis = false) { if (selesai) return; selesai = true; cancelAnimationFrame(raf); window.removeEventListener('resize', ubah); const c = document.createElement('canvas'), w = L.rasio > 1 ? 1000 : 1400; c.width = w; c.height = Math.round(w * L.rasio); lukisKe(c.getContext('2d'), w); onSelesai({ jenis, kanvas: c, gores: gores.length, habis, menit, durasi: (performance.now() - mulai) / 1000 }); }
  requestAnimationFrame(ukur); raf = requestAnimationFrame(detak);
  return { akhiri: () => akhiri() };
}
export function hasilMenggambar(w, { jenis, kanvas, gores, habis, menit, durasi }) {
  const L = LEMBAR[jenis], url = kanvas.toDataURL('image/png'), unduh = el('a', { class: 'tombol tombol-utama', download: `latihan-gambar-${jenis}.png`, href: url }, 'Unduh gambar (PNG)');
  w.replaceChildren(el('h2', { tabindex: '-1', id: 'judul-hasil' }, habis ? 'Waktu habis' : 'Gambarmu'),
    el('dl', { class: 'ubin-hasil' }, el('div', {}, el('dt', {}, 'Waktu'), el('dd', {}, waktu(durasi)), el('p', {}, menit ? `Batas ${menit} menit` : 'Tanpa batas waktu')), el('div', {}, el('dt', {}, 'Goresan'), el('dd', {}, String(gores)), el('p', {}, L.nama))),
    el('img', { class: 'gb-hasil' + (L.rasio < 1 ? ' lebar' : ''), src: url, alt: 'Hasil gambarmu' }), el('div', { class: 'deret' }, unduh),
    el('h3', {}, 'Periksa gambarmu'), el('p', {}, 'Centang yang sudah ada. Yang belum tercentang bisa kamu tambahkan di latihan berikutnya.'), el('div', { class: 'gb-cek' }, ...L.cek.map((c) => el('label', { class: 'centang' }, el('input', { type: 'checkbox' }), ' ' + c))),
    el('h3', {}, 'Siapkan juga ceritanya'), el('p', {}, 'Setelah menggambar, peserta sering diminta menulis keterangan di balik kertas:'), el('ul', {}, ...L.tanya.map((t) => el('li', {}, t))),
    el('p', { class: 'kecil' }, 'Latihan ini tidak menilai kepribadianmu. Penafsiran gambar dilakukan psikolog bersama tes lain dan wawancara. Gambarmu tidak dikirim ke mana pun.'));
  w.querySelector('#judul-hasil').focus(); return { gores };
}
