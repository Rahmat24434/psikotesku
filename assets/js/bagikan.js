// Bagikan hasil latihan sebagai gambar 1080x1080. Di HP, gambar langsung dikirim lewat menu bagikan
// (WhatsApp, Instagram, dan lainnya). Bila browser tidak bisa membagikan berkas, gambar bisa diunduh
// dan teksnya dikirim lewat WhatsApp. Gambar dibuat di perangkat; tidak ada data yang dikirim ke server.
import { el } from './acak.js?v=829d08ebc1';

const SISI = 1080, TEPI = 84;
const W = { tinta: '#22252A', pudar: '#555B66', garis: '#D8DBE0', abu: '#F2F3F5', stabilo: '#D4F25C', pulpen: '#1D4FD8', merah: '#C8302A' };
const HURUF = "'Atkinson Next', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const LOGO = new URL('../img/favicon.svg', import.meta.url).href;

function tanggal() {
  try { return new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; }
}

function muatGambar(src) {
  return new Promise((ok, gagal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = gagal; i.src = src; });
}

// Kecilkan huruf sampai teks muat di lebar yang tersedia.
function pas(x, teks, lebar, ukuran, berat, min = 28) {
  let u = ukuran;
  x.font = `${berat} ${u}px ${HURUF}`;
  while (u > min && x.measureText(teks).width > lebar) { u -= 2; x.font = `${berat} ${u}px ${HURUF}`; }
  return u;
}

async function gambarKartu(d) {
  try { await Promise.all([document.fonts.load(`700 120px ${HURUF}`), document.fonts.load(`400 40px ${HURUF}`)]); } catch (e) { /* pakai huruf cadangan */ }
  const c = document.createElement('canvas');
  c.width = c.height = SISI;
  const x = c.getContext('2d');
  const lebar = SISI - 2 * TEPI;
  x.fillStyle = '#fff';
  x.fillRect(0, 0, SISI, SISI);

  // kepala: logo, nama situs, tanggal
  const logo = await muatGambar(LOGO).catch(() => null);
  x.textBaseline = 'middle';
  if (logo) x.drawImage(logo, TEPI, 84, 64, 64);
  x.fillStyle = W.tinta;
  x.font = `700 46px ${HURUF}`;
  x.fillText('Psikotesku', TEPI + (logo ? 84 : 0), 117);
  x.fillStyle = W.pudar;
  x.font = `400 32px ${HURUF}`;
  x.textAlign = 'right';
  x.fillText(tanggal(), SISI - TEPI, 117);
  x.textAlign = 'left';
  x.fillStyle = W.garis;
  x.fillRect(TEPI, 196, lebar, 3);

  // nama tes dan sesi
  x.textBaseline = 'alphabetic';
  x.fillStyle = W.tinta;
  pas(x, d.judul, lebar, 84, 700);
  x.fillText(d.judul, TEPI, 318);
  if (d.sesi) {
    x.fillStyle = W.pudar;
    pas(x, d.sesi, lebar, 40, 400);
    x.fillText(d.sesi, TEPI, 382);
  }

  // angka utama dengan stabilo
  x.fillStyle = W.tinta;
  const grafik = d.jml && d.jml.length >= 4, u = pas(x, d.utama, grafik ? 420 : lebar, grafik ? 210 : 250, 700, 100);
  const lu = x.measureText(d.utama).width;
  x.fillStyle = W.stabilo;
  x.fillRect(TEPI - 14, 652 - u * 0.52, lu + 28, u * 0.5);
  x.fillStyle = W.tinta;
  x.font = `700 ${u}px ${HURUF}`;
  x.fillText(d.utama, TEPI, 652);
  x.fillStyle = W.tinta;
  pas(x, d.labelUtama, lebar, 44, 400);
  x.fillText(d.labelUtama, TEPI, 724);

  // garis kerja Kraepelin atau Pauli: satu batang per lajur, ujungnya disambung pulpen merah
  if (d.jml && d.jml.length >= 4) {
    const x0 = 560, x1 = SISI - TEPI, dasar = 664, tinggi = 250, m = Math.max(...d.jml) * 1.05, n = d.jml.length, s = (x1 - x0) / n, y = (v) => dasar - (v / m) * tinggi;
    x.fillStyle = W.pulpen; x.globalAlpha = 0.24;
    d.jml.forEach((v, i) => x.fillRect(x0 + s * i + s * 0.12, y(v), s * 0.76, dasar - y(v)));
    x.globalAlpha = 1; x.strokeStyle = W.merah; x.lineWidth = 6; x.lineJoin = x.lineCap = 'round'; x.beginPath();
    d.jml.forEach((v, i) => { const px = x0 + s * (i + 0.5); if (i) x.lineTo(px, y(v) - 5); else x.moveTo(px, y(v) - 5); });
    x.stroke();
    x.fillStyle = W.garis; x.fillRect(x0, dasar, x1 - x0, 3);
  }

  // rincian
  const r = d.rincian || [];
  if (r.length) {
    x.fillStyle = W.garis;
    x.fillRect(TEPI, 790, lebar, 3);
    const kol = lebar / r.length;
    r.forEach(([nilai, label], i) => {
      const kx = TEPI + i * kol;
      x.fillStyle = W.tinta;
      pas(x, nilai, kol - 24, 64, 700);
      x.fillText(nilai, kx, 880);
      x.fillStyle = W.pudar;
      pas(x, label, kol - 24, 30, 400, 20);
      x.fillText(label, kx, 926);
    });
  }

  // kaki
  x.fillStyle = W.abu;
  x.fillRect(0, 984, SISI, 96);
  x.fillStyle = W.tinta;
  pas(x, 'Latihan psikotes gratis di urusanku.id/psikotesku', lebar, 34, 400);
  x.textBaseline = 'middle';
  x.fillText('Latihan psikotes gratis di urusanku.id/psikotesku', TEPI, 1032);

  const blob = await new Promise((ok) => c.toBlob(ok, 'image/png'));
  if (!blob) throw new Error('kanvas');
  return new File([blob], d.namaBerkas, { type: 'image/png' });
}

function salin(teks, tombol) {
  const asli = tombol.textContent;
  const beres = () => { tombol.textContent = 'Teks disalin'; setTimeout(() => { tombol.textContent = asli; }, 2200); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(teks).then(beres).catch(() => {});
}

// Mengembalikan [tombol, panel]. Gambar dibuat lebih dulu supaya menu bagikan bisa langsung terbuka saat ditekan.
export function tombolBagikan(d) {
  const pesan = d.teks + ' ' + d.url;
  let berkas = null;
  const janji = gambarKartu(d).then((f) => (berkas = f)).catch(() => null);
  const tombol = el('button', { type: 'button', class: 'tombol', 'data-bagikan': true }, 'Bagikan hasil');
  const panel = el('div', { class: 'panel-bagikan', hidden: true });
  let alamat = null;

  function tampilPanel(f) {
    if (f && !alamat) alamat = URL.createObjectURL(f);
    const tombolSalin = el('button', { type: 'button', class: 'tombol' }, 'Salin teks');
    tombolSalin.addEventListener('click', () => salin(pesan, tombolSalin));
    panel.replaceChildren(
      f ? el('img', { src: alamat, alt: 'Gambar hasil ' + d.judul, width: 180, height: 180 }) : null,
      el('div', {},
        el('p', {}, f ? 'Gambar hasil siap. Unduh gambarnya, lalu kirim lewat WhatsApp atau media sosial.' : 'Kirim hasilmu lewat WhatsApp atau salin teksnya.'),
        el('div', { class: 'deret' },
          f ? el('a', { class: 'tombol tombol-utama', href: alamat, download: d.namaBerkas }, 'Unduh gambar') : null,
          el('a', { class: 'tombol', href: 'https://wa.me/?text=' + encodeURIComponent(pesan), target: '_blank', rel: 'noopener' }, 'Kirim ke WhatsApp'),
          tombolSalin)));
    panel.hidden = false;
    panel.scrollIntoView({ block: 'nearest' });
  }

  tombol.addEventListener('click', async () => {
    const f = berkas || await janji;
    if (navigator.share) {
      const isi = f && navigator.canShare && navigator.canShare({ files: [f] }) ? { files: [f], title: d.judul, text: pesan } : (f ? null : { title: d.judul, text: d.teks, url: d.url });
      if (isi) {
        try { await navigator.share(isi); return; } catch (e) { if (e && e.name === 'AbortError') return; }
      }
    }
    tampilPanel(f);
  });
  return [tombol, panel];
}
