// Membaca hasil kerja per lajur: di mana kecepatan turun, kapan salah menumpuk, pasangan angka yang lambat,
// lalu menyarankan latihan berikutnya. Tidak ada tampilan di sini, jadi mudah diuji.
import { angka } from './acak.js?v=829d08ebc1';
const rata = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);

// Mencari satu titik turun: rata-rata sesudahnya jauh lebih rendah dan tidak pulih lagi.
export function titikTurun(jml) {
  const n = jml.length;
  if (n < 8) return null;
  let baik = null;
  for (let i = Math.max(3, Math.floor(n * 0.2)); i <= n - Math.max(3, Math.floor(n * 0.15)); i++) {
    const a = jml.slice(0, i), b = jml.slice(i), ra = rata(a), rb = rata(b), sb = Math.sqrt((a.reduce((x, y) => x + (y - ra) ** 2, 0) + b.reduce((x, y) => x + (y - rb) ** 2, 0)) / (n - 2)) || 0.5;
    const t = (ra - rb) / (sb * Math.sqrt(1 / a.length + 1 / b.length));
    if (!baik || t > baik.t) baik = { i, t, ra, rb };
  }
  if (!baik || baik.t < 3 || baik.rb > baik.ra * 0.92 || baik.ra - baik.rb < 0.9) return null;
  return { mulai: baik.i, awal: baik.ra, akhir: baik.rb, persen: ((baik.ra - baik.rb) / baik.ra) * 100 };
}

// Bagian dengan salah paling rapat, hanya bila memang menumpuk.
export function kumpulanSalah(salah) {
  const n = salah.length, tot = salah.reduce((a, b) => a + b, 0), L = Math.max(3, Math.round(n * 0.15));
  if (n < 8 || tot < 4) return null;
  let b = { j: -1, i: 0 };
  for (let i = 0; i + L <= n; i++) { const j = salah.slice(i, i + L).reduce((x, y) => x + y, 0); if (j > b.j) b = { j, i }; }
  return b.j >= tot * 0.45 && b.j >= 3 ? { dari: b.i, sampai: b.i + L - 1, jumlah: b.j, total: tot } : null;
}

export function bacaKerja({ jml, salah, detik }) {
  const n = jml.length, total = jml.reduce((a, b) => a + b, 0), totSalah = salah.reduce((a, b) => a + b, 0), r = rata(jml);
  const turun = titikTurun(jml), kumpul = kumpulanSalah(salah), dua = n >= 8 ? rata(jml.slice(0, 2)) : null, sisa = n >= 8 ? rata(jml.slice(2, Math.ceil(n / 2))) : null;
  const panas = dua != null && sisa > 0 && dua < sisa * 0.85 && sisa - dua >= 1 ? { awal: dua, lalu: sisa } : null;
  const mid = Math.floor(n / 2), h1 = rata(jml.slice(0, mid)), h2 = rata(jml.slice(n - mid));
  const sp = n > 1 ? Math.sqrt(jml.reduce((a, x) => a + (x - r) ** 2, 0) / n) : 0;
  return { n, total, totSalah, rata: r, laju: detik ? (r / detik) * 60 : null, tepat: total ? ((total - totSalah) / total) * 100 : 0, turun, kumpul, panas,
    tren: h1 > 0 ? ((h2 - h1) / h1) * 100 : 0, goyang: r > 0 ? (sp / r) * 100 : 0, rentang: n ? Math.max(...jml) - Math.min(...jml) : 0, terbaik: n ? jml.indexOf(Math.max(...jml)) : -1 };
}

// Satu kalimat pembuka yang paling berguna, lalu penjelasan singkat.
export function kalimat(x, satuan = 'lajur') {
  if (!x.total) return { judul: 'Belum ada jawaban', isi: 'Tes dihentikan sebelum ada angka yang dijumlahkan.' };
  if (x.tepat < 90) return { judul: 'Pelankan dulu, terlalu banyak yang salah', isi: `Dari ${angka(x.total, 0)} jawaban, ${angka(x.totSalah, 0)} salah. Turunkan kecepatan sampai ketelitianmu di atas 95%, baru percepat lagi.` };
  if (x.turun) return { judul: `Kecepatanmu turun mulai ${satuan} ${x.turun.mulai + 1}`, isi: `Sebelumnya rata-rata ${angka(x.turun.awal)} jawaban, sesudahnya ${angka(x.turun.akhir)}. Itu turun ${angka(x.turun.persen, 0)}%. Yang perlu dilatih daya tahan, bukan kecepatan.` };
  if (x.panas) return { judul: 'Kamu lambat di awal, lalu membaik', isi: `Dua ${satuan} pertama rata-rata ${angka(x.panas.awal)}, sesudah itu ${angka(x.panas.lalu)}. Pemanasan satu menit sebelum tes akan membantumu.` };
  if (x.n >= 6 && x.goyang > 18) return { judul: 'Ritmemu masih naik turun', isi: `Selisih ${satuan} tertinggi dan terendah ${angka(x.rentang, 0)} jawaban. Cari kecepatan yang bisa kamu jaga, jangan mengejar satu ${satuan} lalu lelah di ${satuan} berikutnya.` };
  if (x.n >= 6) return { judul: 'Ritmemu terjaga sampai akhir', isi: x.tepat >= 97 ? 'Jumlah jawabanmu rata dan hampir semuanya benar. Sekarang saatnya menambah kecepatan atau durasi.' : 'Jumlah jawabanmu rata dari awal sampai akhir. Kurangi sedikit kesalahannya, lalu tambah durasi.' };
  return { judul: 'Pemanasan selesai', isi: `Sesi ini terlalu pendek untuk melihat daya tahanmu. Coba yang lebih panjang supaya polanya terlihat.` };
}

// ---------------------------------------------------------------- tangga latihan Kraepelin
export const TANGGA = [[10, 15], [15, 15], [20, 15], [20, 20], [25, 20], [30, 20], [50, 15], [30, 30], [40, 30]];
export const menitTangga = (k) => (TANGGA[k][0] * TANGGA[k][1]) / 60;
export function letakTangga(lajur, detik) { const m = (lajur * detik) / 60; let b = 0; TANGGA.forEach((t, k) => { if (Math.abs((t[0] * t[1]) / 60 - m) < Math.abs(menitTangga(b) - m)) b = k; }); return b; }
export const setelanKoran = (lajur, detik) => ([[10, 15], [25, 20], [50, 15], [40, 30]].some(([a, b]) => a === lajur && b === detik) ? `preset=${lajur}x${detik}` : `preset=kustom&lajur=${lajur}&detik=${detik}`);

// Saran latihan berikutnya untuk Kraepelin: naik, tetap, atau turun, beserta alasannya.
export function saranKoran(x, { lajur, detik }, lemah = []) {
  const k = letakTangga(lajur, detik), S = (j, alasan) => { const [a, b] = TANGGA[Math.max(0, Math.min(TANGGA.length - 1, j))]; return { s: setelanKoran(a, b), lajur: a, detik: b, alasan }; };
  if (x.tepat < 90) return lemah.length >= 3 ? { s: 'preset=lemah', lemah: true, alasan: 'Latih dulu pasangan angka yang paling sering salah.' } : S(k - 1, 'Sesi lebih pendek supaya kamu bisa fokus pada ketelitian.');
  if (x.turun || x.tren < -10) return S(k, 'Ulangi panjang yang sama. Targetnya garis yang tidak turun, bukan angka yang lebih tinggi.');
  if (x.goyang > 18 && x.n >= 6) return S(k, 'Panjang yang sama dulu, sampai ritmenya lebih rata.');
  if (k === TANGGA.length - 1) return S(k, 'Kamu sudah di panjang tes sungguhan. Ulangi beberapa hari sekali untuk menjaganya.');
  return S(k + 1, 'Hasilmu stabil, jadi durasinya bisa ditambah satu tingkat.');
}

// ---------------------------------------------------------------- pasangan angka
const KP = 'psikotesku:pasangan';
export const kunciPasangan = (a, b) => (a <= b ? `${a}${b}` : `${b}${a}`);
export function muatPasangan() { try { return JSON.parse(localStorage.getItem(KP) || '{}') || {}; } catch (e) { return {}; } }
// Data lama perlahan dikecilkan supaya kemajuan terbaru lebih menentukan.
export function gabungPasangan(lama, baru) {
  const o = {};
  for (const [k, [n, s, ms]] of Object.entries(lama)) { const f = n > 60 ? 60 / n : 1; o[k] = [n * f, s * f, ms * f]; }
  for (const [k, [n, s, ms]] of Object.entries(baru)) { const x = o[k] || (o[k] = [0, 0, 0]); x[0] += n; x[1] += s; x[2] += ms; }
  for (const k in o) o[k] = o[k].map((v) => Math.round(v * 10) / 10);
  return o;
}
export function simpanPasangan(baru) { const o = gabungPasangan(muatPasangan(), baru); try { localStorage.setItem(KP, JSON.stringify(o)); } catch (e) { /* abaikan */ } return o; }
// Pasangan yang waktunya (ditambah denda salah) paling jauh di atas rata-ratamu sendiri.
export function pasanganLemah(p, banyak = 8) {
  const d = Object.entries(p).filter(([, [n]]) => n >= 3).map(([k, [n, s, ms]]) => ({ k, n, salah: s / n, ms: ms / n, nilai: ms / n + (s / n) * 2500 }));
  if (d.length < 12) return [];
  const m = rata(d.map((x) => x.nilai));
  return d.filter((x) => x.nilai > m * 1.12 || x.salah > 0.12).sort((a, b) => b.nilai - a.nilai).slice(0, banyak);
}

// ---------------------------------------------------------------- pilihan ganda: rekap per jenis soal
export function rekapJenis({ soal, jawab, lama }) {
  const m = {};
  soal.forEach((s, i) => { if (!s || !s.jenis) return; const x = m[s.jenis] = m[s.jenis] || { jenis: s.jenis, benar: 0, jumlah: 0, detik: 0 }; x.jumlah++; if (jawab[i] === s.kunci) x.benar++; if (lama) x.detik += (lama[i] || 0) / 1000; });
  return Object.values(m).map((x) => ({ ...x, nilai: Math.round((x.benar / x.jumlah) * 100), detik: x.detik / x.jumlah })).sort((a, b) => a.nilai - b.nilai || b.detik - a.detik);
}
// Selisih terhadap sesi sebelumnya; null bila belum ada pembanding.
export function selisih(kini, lalu) { return Number.isFinite(kini) && Number.isFinite(lalu) ? kini - lalu : null; }
