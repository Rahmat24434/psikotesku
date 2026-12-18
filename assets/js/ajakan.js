// Satu kartu kecil di bawah hasil latihan: ajakan mendukung lewat Saweria (jarang, setelah beberapa kali latihan)
// atau, selama musim CPNS, tautan ke simulasi CAT di SiapCPNS. Semua catatan hanya disimpan di perangkat.
import { el } from './acak.js?v=829d08ebc1';

const KUNCI_JUMLAH = 'psikotesku:jumlah-hasil';
const KUNCI_SAWERIA = 'psikotesku:ajakan-saweria';
const HARI = 86400000;
const SKD_MULAI = Date.UTC(2027, 1, 1, 17); // 2 Februari 2027 pukul 00.00 WIB
const SKD_SELESAI = Date.UTC(2027, 1, 21, 17); // 22 Februari 2027 pukul 00.00 WIB
const SIAPCPNS = 'https://rahmat24434.github.io/siapcpns/simulasi/';

function baca(k, awal) { try { const v = localStorage.getItem(k); return v == null ? awal : Number(v) || awal; } catch (e) { return awal; } }
function tulis(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) { /* abaikan */ } }

function kartuSaweria(saweria) {
  const tutup = el('button', { type: 'button', class: 'tombol' }, 'Nanti saja');
  const dukung = el('a', { class: 'tombol tombol-utama', href: saweria, target: '_blank', rel: 'noopener', 'data-stat': 'saweria-kartu' }, 'Dukung lewat Saweria');
  const kartu = el('aside', { class: 'kartu-ajakan', 'aria-label': 'Dukung Psikotesku' },
    el('div', {},
      el('p', { class: 'kartu-judul' }, 'Latihanmu terbantu?'),
      el('p', {}, 'Psikotesku gratis, tanpa iklan, dan tanpa daftar. Kalau latihan ini membantu persiapanmu, kamu bisa mentraktir kopi pembuatnya lewat Saweria.'),
      el('div', { class: 'deret' }, dukung, tutup)));
  tutup.addEventListener('click', () => { tulis(KUNCI_SAWERIA, Date.now()); kartu.remove(); });
  dukung.addEventListener('click', () => { tulis(KUNCI_SAWERIA, Date.now() + 23 * HARI); });
  return kartu;
}

function kartuCpns(sekarang) {
  const sisa = Math.ceil((SKD_MULAI - sekarang) / HARI);
  const kapan = sisa > 1 ? `SKD dimulai 2 Februari 2027, ${sisa} hari lagi.` : sisa === 1 ? 'SKD dimulai besok, 2 Februari 2027.' : 'SKD sedang berlangsung sampai 21 Februari 2027.';
  return el('aside', { class: 'kartu-ajakan kartu-cpns', 'aria-label': 'Latihan SKD CPNS' },
    el('div', {},
      el('p', { class: 'kartu-judul' }, 'Ikut seleksi CPNS?'),
      el('p', {}, `${kapan} Latih TWK, TIU, dan TKP di SiapCPNS: simulasi CAT 110 soal dan tryout harian, gratis dengan pembahasan.`),
      el('div', { class: 'deret' },
        el('a', { class: 'tombol tombol-utama', href: SIAPCPNS, target: '_blank', rel: 'noopener', 'data-stat': 'promo-siapcpns' }, 'Coba simulasi CAT'))));
}

// Dipanggil sekali setiap kali halaman hasil tampil.
export function kartuAjakan(cfg) {
  const sekarang = Date.now();
  const jumlah = baca(KUNCI_JUMLAH, 0) + 1;
  tulis(KUNCI_JUMLAH, jumlah);
  const terakhir = baca(KUNCI_SAWERIA, 0);
  if (cfg && cfg.saweria && jumlah >= 2 && sekarang - terakhir > 7 * HARI) {
    tulis(KUNCI_SAWERIA, sekarang);
    return kartuSaweria(cfg.saweria);
  }
  if (sekarang < SKD_SELESAI) return kartuCpns(sekarang);
  return null;
}
