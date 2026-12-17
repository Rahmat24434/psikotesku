// Latihan tes Wartegg: melanjutkan tanda rangsang di 8 kotak menjadi gambar.
// Goresan disimpan sebagai titik ternormalisasi (0..1) supaya bisa digambar ulang di ukuran apa pun
// dan digabung menjadi satu lembar PNG yang bisa diunduh. Tidak ada yang dikirim ke server.
import { el, waktu, getar } from './acak.js?v=829d08ebc1';

// Tanda rangsang tiap kotak (koordinat 0..1). Urutan dan bentuk mengikuti lembar Wartegg yang lazim.
export const KOTAK = [
  { tanda: 'Titik kecil di tengah', tema: 'diri sendiri dan rasa percaya diri',
    gambar: (g) => { g.titik(0.5, 0.5, 0.014); } },
  { tanda: 'Garis bergelombang kecil di kiri atas', tema: 'perasaan dan kepekaan emosi',
    gambar: (g) => { g.mulai(0.12, 0.22); g.lengkung(0.17, 0.13, 0.22, 0.22); g.lengkung(0.27, 0.31, 0.32, 0.22); g.gores(); } },
  { tanda: 'Tiga garis tegak yang makin tinggi di kiri bawah', tema: 'ambisi dan keinginan untuk maju',
    gambar: (g) => { [[0.16, 0.12], [0.22, 0.18], [0.28, 0.24]].forEach(([x, h]) => g.garis(x, 0.86, x, 0.86 - h)); } },
  { tanda: 'Kotak hitam kecil di kanan atas', tema: 'cara menghadapi masalah dan beban',
    gambar: (g) => { g.kotak(0.8, 0.1, 0.08); } },
  { tanda: 'Dua garis lurus yang saling berhadapan di kiri bawah', tema: 'energi, tekad, dan dorongan bertindak',
    gambar: (g) => { g.garis(0.12, 0.88, 0.3, 0.68); g.garis(0.3, 0.56, 0.42, 0.68); } },
  { tanda: 'Garis mendatar dan garis tegak yang tidak bersambung', tema: 'cara berpikir dan menyusun sesuatu',
    gambar: (g) => { g.garis(0.2, 0.3, 0.44, 0.3); g.garis(0.6, 0.38, 0.6, 0.62); } },
  { tanda: 'Setengah lingkaran dari titik-titik di kanan bawah', tema: 'kepekaan dan kehalusan perasaan',
    gambar: (g) => { for (let i = 0; i <= 8; i++) { const a = Math.PI * (i / 8); g.titik(0.72 + 0.11 * Math.cos(a), 0.7 + 0.11 * Math.sin(a), 0.008); } } },
  { tanda: 'Lengkungan besar di bagian atas', tema: 'hubungan dengan orang lain dan rasa aman',
    gambar: (g) => { g.busur(0.5, 0.42, 0.3); } },
];

function pelukis(ctx, s) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#111'; ctx.fillStyle = '#111';
  ctx.lineWidth = Math.max(1.5, s / 110);
  return {
    titik: (x, y, r) => { ctx.beginPath(); ctx.arc(x * s, y * s, Math.max(1.6, r * s), 0, Math.PI * 2); ctx.fill(); },
    mulai: (x, y) => { ctx.beginPath(); ctx.moveTo(x * s, y * s); },
    lengkung: (cx, cy, x, y) => ctx.quadraticCurveTo(cx * s, cy * s, x * s, y * s),
    gores: () => ctx.stroke(),
    garis: (x1, y1, x2, y2) => { ctx.beginPath(); ctx.moveTo(x1 * s, y1 * s); ctx.lineTo(x2 * s, y2 * s); ctx.stroke(); },
    kotak: (x, y, w) => ctx.fillRect(x * s, y * s, w * s, w * s),
    busur: (cx, cy, r) => { ctx.beginPath(); ctx.arc(cx * s, cy * s, r * s, Math.PI, Math.PI * 2); ctx.stroke(); },
  };
}

// Menggambar satu kotak lengkap (tanda + goresan) pada konteks dengan sisi s piksel.
function lukisKotak(ctx, s, k, goresan, { latar = true } = {}) {
  if (latar) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, s, s); }
  KOTAK[k].gambar(pelukis(ctx, s));
  ctx.strokeStyle = '#1F3A93'; ctx.lineWidth = Math.max(1.6, s / 130); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const g of goresan) {
    if (!g.length) continue;
    ctx.beginPath();
    ctx.moveTo(g[0][0] * s, g[0][1] * s);
    if (g.length === 1) ctx.lineTo(g[0][0] * s + 0.1, g[0][1] * s + 0.1);
    for (let i = 1; i < g.length; i++) ctx.lineTo(g[i][0] * s, g[i][1] * s);
    ctx.stroke();
  }
}

export function tesWartegg(root, { menit = 0, onSelesai }) {
  const data = KOTAK.map(() => ({ goresan: [], judul: '', urutan: 0 }));
  let kini = 0, urutBerikut = 1, selesai = false, goresAktif = null;
  const mulai = performance.now(), batas = menit ? menit * 60000 : 0;

  const kepala = el('div', { class: 'tes-kepala' });
  const bilah = el('div', { class: 'bilah-waktu', hidden: !batas }, el('span'));
  const peta = el('div', { class: 'wg-peta', role: 'group', 'aria-label': 'Pilih kotak' });
  const kanvas = el('canvas', { class: 'wg-kanvas', 'aria-label': 'Bidang gambar. Gambar dengan jari, pena, atau tetikus.' });
  const judulKotak = el('p', { class: 'wg-judul-kotak' });
  const urungkan = el('button', { type: 'button', class: 'tombol tombol-kecil' }, 'Urungkan');
  const bersihkan = el('button', { type: 'button', class: 'tombol tombol-kecil' }, 'Hapus kotak ini');
  const isianJudul = el('input', { type: 'text', class: 'wg-isian', maxlength: '40', placeholder: 'Judul gambar, misalnya "Matahari terbit"', 'aria-label': 'Judul gambar' });
  const sebelum = el('button', { type: 'button', class: 'tombol' }, 'Sebelumnya');
  const berikut = el('button', { type: 'button', class: 'tombol' }, 'Berikutnya');
  const selesaiT = el('button', { type: 'button', class: 'tombol tombol-utama' }, 'Selesai');
  const konfirmasi = el('div', { class: 'konfirmasi', hidden: true });
  root.replaceChildren(el('div', { class: 'wartegg' }, kepala, bilah, peta,
    el('div', { class: 'wg-bidang' }, judulKotak, kanvas, el('div', { class: 'deret wg-alat' }, urungkan, bersihkan), isianJudul),
    el('div', { class: 'deret wg-nav' }, sebelum, berikut, selesaiT), konfirmasi));

  const miniKanvas = KOTAK.map((_, k) => {
    const c = el('canvas', { width: '96', height: '96' });
    const b = el('button', { type: 'button', class: 'wg-mini', 'aria-label': `Kotak ${k + 1}` }, c, el('span', {}, String(k + 1)));
    b.addEventListener('click', () => pilih(k));
    peta.append(b);
    return { b, c };
  });
  function gambarMini(k) {
    const { c } = miniKanvas[k];
    lukisKotak(c.getContext('2d'), c.width, k, data[k].goresan);
    miniKanvas[k].b.classList.toggle('terisi', data[k].goresan.length > 0);
    miniKanvas[k].b.classList.toggle('kini', k === kini);
  }

  let sisi = 0, dpr = 1;
  function ukur() {
    const lebar = Math.floor(kanvas.getBoundingClientRect().width) || 320;
    dpr = Math.min(3, window.devicePixelRatio || 1);
    sisi = lebar;
    kanvas.width = Math.round(lebar * dpr); kanvas.height = Math.round(lebar * dpr);
    gambarBesar();
  }
  function gambarBesar() {
    const ctx = kanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lukisKotak(ctx, sisi, kini, data[kini].goresan);
  }
  function pilih(k) {
    if (selesai) return;
    data[kini].judul = isianJudul.value.trim();
    kini = k;
    judulKotak.textContent = `Kotak ${k + 1} dari 8: ${KOTAK[k].tanda.toLowerCase()}`;
    isianJudul.value = data[k].judul;
    sebelum.disabled = k === 0; berikut.disabled = k === 7;
    miniKanvas.forEach((_, i) => miniKanvas[i].b.classList.toggle('kini', i === k));
    gambarBesar();
  }
  // ---- menggambar
  const titikDari = (e) => {
    const r = kanvas.getBoundingClientRect();
    return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))];
  };
  kanvas.addEventListener('pointerdown', (e) => {
    if (selesai || (e.pointerType === 'mouse' && e.button !== 0)) return;
    e.preventDefault();
    kanvas.setPointerCapture(e.pointerId);
    goresAktif = [titikDari(e)];
    data[kini].goresan.push(goresAktif);
    if (!data[kini].urutan) { data[kini].urutan = urutBerikut++; getar(10); }
    gambarBesar();
  });
  kanvas.addEventListener('pointermove', (e) => {
    if (!goresAktif) return;
    const daftar = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const x of (daftar.length ? daftar : [e])) goresAktif.push(titikDari(x));
    gambarBesar();
  });
  const lepas = () => { if (goresAktif) { goresAktif = null; gambarMini(kini); } };
  kanvas.addEventListener('pointerup', lepas);
  kanvas.addEventListener('pointercancel', lepas);
  urungkan.addEventListener('click', () => { data[kini].goresan.pop(); if (!data[kini].goresan.length) data[kini].urutan = 0; gambarBesar(); gambarMini(kini); });
  bersihkan.addEventListener('click', () => { data[kini].goresan = []; data[kini].urutan = 0; gambarBesar(); gambarMini(kini); });
  isianJudul.addEventListener('input', () => { data[kini].judul = isianJudul.value.trim(); });
  sebelum.addEventListener('click', () => pilih(Math.max(0, kini - 1)));
  berikut.addEventListener('click', () => pilih(Math.min(7, kini + 1)));
  selesaiT.addEventListener('click', tanyaSelesai);

  function tanyaSelesai() {
    data[kini].judul = isianJudul.value.trim();
    const kosong = data.map((d, i) => (d.goresan.length ? null : i + 1)).filter(Boolean);
    if (!kosong.length) return akhiri();
    konfirmasi.hidden = false;
    konfirmasi.replaceChildren(el('p', {}, `Kotak ${kosong.join(', ')} masih kosong. Pada tes sungguhan, kotak yang dibiarkan kosong ikut dinilai, jadi sebaiknya semua kotak diisi. Selesaikan sekarang?`),
      el('div', { class: 'deret' }, el('button', { type: 'button', class: 'tombol tombol-utama', onclick: () => akhiri() }, 'Ya, selesai'),
        el('button', { type: 'button', class: 'tombol', onclick: () => { konfirmasi.hidden = true; pilih(kosong[0] - 1); } }, 'Isi kotak yang kosong')));
    konfirmasi.querySelector('button').focus();
  }
  let raf = 0;
  const detak = () => {
    if (selesai) return;
    const lewat = performance.now() - mulai;
    const terisi = data.filter((d) => d.goresan.length).length;
    const t = `<span>${terisi} dari 8 kotak terisi</span><span>${batas ? 'Sisa ' + waktu((batas - lewat) / 1000) : 'Waktu ' + waktu(lewat / 1000)}</span>`;
    if (kepala.innerHTML !== t) kepala.innerHTML = t;
    if (batas) {
      bilah.firstChild.style.transform = `scaleX(${Math.max(0, 1 - lewat / batas)})`;
      if (lewat >= batas) return akhiri(true);
    }
    raf = requestAnimationFrame(detak);
  };
  function akhiri(habis = false) {
    if (selesai) return;
    selesai = true;
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', ukurUlang);
    data[kini].judul = isianJudul.value.trim();
    onSelesai({ data, habis, menit, durasi: (performance.now() - mulai) / 1000 });
  }
  let tunda = 0;
  const ukurUlang = () => { clearTimeout(tunda); tunda = setTimeout(ukur, 120); };
  window.addEventListener('resize', ukurUlang);
  KOTAK.forEach((_, k) => gambarMini(k));
  pilih(0);
  requestAnimationFrame(ukur);
  raf = requestAnimationFrame(detak);
  return { akhiri: () => akhiri() };
}

// Lembar hasil: 4 x 2 kotak dengan nomor, urutan, dan judul, siap diunduh sebagai PNG.
export function lembarPng(data) {
  const s = 300, pad = 24, teks = 46, kepala = 88;
  const c = document.createElement('canvas');
  c.width = pad + 4 * (s + pad); c.height = kepala + 2 * (s + teks + pad) + pad;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = '#22252A'; ctx.font = '700 26px Arial, sans-serif';
  ctx.fillText('Latihan tes Wartegg', pad, 42);
  ctx.font = '400 16px Arial, sans-serif'; ctx.fillStyle = '#555B66';
  const tgl = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  ctx.fillText(`${tgl} · rahmat24434.github.io/psikotesku`, pad, 62);
  data.forEach((d, k) => {
    const x = pad + (k % 4) * (s + pad), y = kepala + Math.floor(k / 4) * (s + teks + pad);
    ctx.save(); ctx.translate(x, y);
    lukisKotak(ctx, s, k, d.goresan);
    ctx.restore();
    ctx.strokeStyle = '#22252A'; ctx.lineWidth = 3; ctx.strokeRect(x, y, s, s);
    ctx.fillStyle = '#22252A'; ctx.font = '700 15px Arial, sans-serif';
    ctx.fillText(`${k + 1}${d.urutan ? ` · urutan ke-${d.urutan}` : ' · kosong'}`, x, y + s + 20);
    ctx.font = '400 15px Arial, sans-serif'; ctx.fillStyle = '#555B66';
    let j = d.judul || (d.goresan.length ? 'tanpa judul' : '');
    while (j && ctx.measureText(j).width > s) j = j.slice(0, -2) + '…';
    ctx.fillText(j, x, y + s + 40);
  });
  return c;
}

export function hasilWartegg(wadah, { data, habis, menit, durasi }) {
  const terisi = data.filter((d) => d.goresan.length).length;
  const berjudul = data.filter((d) => d.goresan.length && d.judul).length;
  const urut = data.map((d, k) => ({ k, u: d.urutan })).filter((x) => x.u).sort((a, b) => a.u - b.u).map((x) => x.k + 1);
  const lembar = lembarPng(data);
  const url = lembar.toDataURL('image/png');
  const gbr = el('img', { class: 'wg-lembar', alt: 'Lembar hasil latihan Wartegg: delapan kotak berisi gambarmu', src: url });
  const unduh = el('a', { class: 'tombol tombol-utama', download: 'latihan-wartegg.png', href: url }, 'Unduh lembar gambar (PNG)');
  lembar.toBlob((b) => { if (b) unduh.href = URL.createObjectURL(b); });
  const catatan = [];
  if (terisi < 8) catatan.push(`${8 - terisi} kotak masih kosong. Biasakan mengisi kedelapan kotak, karena kotak kosong juga ikut diperhatikan penilai.`);
  else catatan.push('Kedelapan kotak terisi. Bagus, ini kebiasaan yang perlu dipertahankan.');
  if (berjudul < terisi) catatan.push('Beri judul singkat untuk setiap gambar. Pada tes sungguhan, judul biasanya ditulis di lembar jawaban.');
  if (urut.length > 1 && urut.join(',') !== urut.slice().sort((a, b) => a - b).join(',')) catatan.push(`Kamu mengerjakan dengan urutan ${urut.join(', ')}. Mengerjakan tidak berurutan itu wajar; yang penting nomor urutannya dicatat.`);
  if (durasi < 240 && terisi >= 6) catatan.push('Kamu selesai dengan cepat. Gunakan waktu untuk membuat gambar yang utuh dan jelas maksudnya, bukan sekadar coretan.');
  wadah.replaceChildren(
    el('h2', { tabindex: '-1', id: 'judul-hasil' }, habis ? 'Waktu habis' : 'Lembar gambarmu'),
    el('dl', { class: 'ubin-hasil' },
      el('div', {}, el('dt', {}, 'Kotak terisi'), el('dd', {}, `${terisi}/8`), el('p', {}, `${berjudul} diberi judul`)),
      el('div', {}, el('dt', {}, 'Waktu'), el('dd', {}, waktu(durasi)), el('p', {}, menit ? `Batas ${menit} menit` : 'Tanpa batas waktu')),
      el('div', {}, el('dt', {}, 'Urutan mengerjakan'), el('dd', { class: 'dd-kecil' }, urut.length ? urut.join(' → ') : '-'), el('p', {}, 'Nomor kotak sesuai urutan'))),
    gbr, el('div', { class: 'deret' }, unduh),
    el('ul', { class: 'catatan-hasil' }, ...catatan.map((c) => el('li', {}, c))),
    el('h3', {}, 'Tanda di tiap kotak dan tema yang sering dikaitkan'),
    el('div', { class: 'tabel-wadah' }, el('table', { class: 'riwayat' },
      el('thead', {}, el('tr', {}, el('th', {}, 'Kotak'), el('th', {}, 'Tanda'), el('th', {}, 'Tema yang sering dikaitkan'), el('th', {}, 'Judulmu'))),
      el('tbody', {}, ...data.map((d, k) => el('tr', {}, el('td', {}, String(k + 1)), el('td', {}, KOTAK[k].tanda), el('td', {}, KOTAK[k].tema), el('td', {}, d.goresan.length ? (d.judul || 'tanpa judul') : 'kosong')))))),
    el('p', { class: 'kecil' }, 'Tema di atas berasal dari panduan latihan yang beredar luas, bukan hasil penilaian. Pada tes sungguhan, psikolog menilai gambar secara keseluruhan bersama hasil tes lain, dan caranya berbeda di tiap lembaga. Gambar ini tidak dikirim ke mana pun; unduh bila ingin menyimpannya.'));
  wadah.querySelector('#judul-hasil').focus();
  return { terisi };
}
