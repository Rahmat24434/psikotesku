// Mesin program latihan: dari tanggal tes menjadi latihan harian yang naik bertahap.
// Berkas ini tidak menyentuh halaman, jadi bisa diuji tanpa browser. Semua data hanya disimpan di perangkat.
import { LATIHAN, TUJUAN } from './tujuan.js?v=3704662cdf';
import { TANGGA, menitTangga, letakTangga, setelanKoran } from './analisis.js?v=93e3cd97c5';

export const KUNCI = 'psikotesku:program';
export const HARI_MAKS = 90;
const H = 86400000, dua = (n) => String(n).padStart(2, '0'), utc = (t) => Date.parse(t + 'T00:00:00Z');
export const tglLokal = (d = new Date()) => `${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}`;
export const beda = (a, b) => Math.round((utc(b) - utc(a)) / H);
export const tambah = (t, n) => new Date(utc(t) + n * H).toISOString().slice(0, 10);
const HR = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], BL = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export const namaTgl = (t, { hari = true, tahun = false } = {}) => { const d = new Date(utc(t)); return `${hari ? HR[d.getUTCDay()] + ', ' : ''}${d.getUTCDate()} ${BL[d.getUTCMonth()]}${tahun ? ' ' + d.getUTCFullYear() : ''}`; };
export const bulanPendek = (t) => BL[new Date(utc(t)).getUTCMonth()].slice(0, 3);

export const FASE = { pemanasan: ['Pemanasan', 'Mengenali bentuk soal dan menyiapkan tangan.'], membangun: ['Membangun', 'Durasi bertambah sedikit demi sedikit.'], mirip: ['Mirip tes', 'Panjang dan waktunya mendekati tes sungguhan.'], menjaga: ['Menjaga', 'Lebih ringan supaya kamu segar di hari tes.'] };
export const TINGKAT = { baru: 0, pernah: 2, biasa: 4 };

// ---------------------------------------------------------------- latihan inti (Kraepelin atau kecermatan) berupa tangga
const tanggaInti = (inti) => (inti === 'kecermatan' ? LATIHAN.kecermatan.p.map(([s, m, k]) => ({ s, menit: m, ket: k + ', 60 detik per kolom' }))
  : TANGGA.map(([l, d], k) => ({ s: setelanKoran(l, d), menit: menitTangga(k), lajur: l, detik: d, ket: `${l} lajur, ${d} detik` })));
const butirInti = (inti, k, lain = {}) => { const T = tanggaInti(inti), i = Math.max(0, Math.min(T.length - 1, k)), t = T[i]; return { k: inti, tes: inti, slug: inti === 'kecermatan' ? 'tes-kecermatan/' : 'tes-kraepelin/', nama: inti === 'kecermatan' ? 'Tes kecermatan' : 'Kraepelin', s: t.s, menit: t.menit, ket: t.ket, inti: true, tingkat: i, ...lain }; };
const tertinggi = (inti, batas) => { const T = tanggaInti(inti); let k = 0; T.forEach((t, i) => { if (t.menit <= batas + 0.01) k = i; }); return k; };
const butirFokus = (k, sisa) => { const L = LATIHAN[k]; let p = L.p[0]; for (const q of L.p) if (q[1] <= sisa + 0.01) p = q; return { k, tes: L.tes, slug: L.slug, nama: L.nama, s: p[0], menit: p[1], ket: p[2] }; };
const butirSim = (tujuan, penuh) => { const T = TUJUAN[tujuan], [s, m] = T.sim[penuh ? 1 : 0]; return { k: 'sim', tes: tesSim(tujuan), slug: T.slug, nama: `Simulasi ${T.sebut}`, s: 'jenis-sim=' + s, menit: m, ket: penuh ? 'semua bagian berurutan' : 'versi pendek', sim: true }; };
export const tesSim = (tujuan) => ({ bumn: 'akhlak', polri: 'polri', umum: 'simulasi' }[tujuan] || tujuan);

function hariSimulasi(n) {
  if (n < 3) return n === 2 ? [0] : [];
  const f = n >= 12 ? [0.35, 0.64, 0.87] : n >= 6 ? [0.5, 0.82] : [0.7];
  return [...new Set(f.map((v) => Math.min(n - 2, Math.max(1, Math.round(v * (n - 1))))))];
}

// Rencana dasar dari hari mulai sampai sehari sebelum tes. Hari tes sendiri tidak ikut dihitung.
export function rencana({ tgl, mulai, tujuan = 'umum', menit = 15, tingkat = 'baru', akar = null }) {
  const T = TUJUAN[tujuan] || TUJUAN.umum, n = Math.max(0, Math.min(HARI_MAKS, beda(mulai, tgl))), inti = T.inti, out = [];
  const sim = hariSimulasi(n), biasa = inti ? tertinggi(inti, menit * 0.6) : 0, panjang = inti ? tertinggi(inti, Math.max(menit, 5)) : 0;
  const awalMau = akar != null ? akar : TINGKAT[tingkat] || 0, awal = inti === 'kecermatan' ? Math.min(biasa, awalMau >> 1) : Math.min(biasa, awalMau);
  let putar = 0, longgar = 0, gladi = false;
  for (let i = 0; i < n; i++) {
    const x = n > 1 ? i / (n - 1) : 1, terakhir = i === n - 1 && n >= 2;
    const fase = n <= 3 ? (terakhir ? 'menjaga' : 'mirip') : x < 0.2 ? 'pemanasan' : x < 0.6 ? 'membangun' : x < 0.88 ? 'mirip' : 'menjaga';
    const d = { tgl: tambah(mulai, i), ke: i + 1, fase, daftar: [], jenis: 'latihan' };
    if (terakhir) {
      d.jenis = 'santai';
      if (inti) d.daftar.push(butirInti(inti, Math.min(1, biasa))); else d.daftar.push(butirFokus(T.fokus[0], 5));
    } else if (sim.includes(i)) {
      d.jenis = 'simulasi';
      d.daftar.push(butirSim(tujuan, i === sim[sim.length - 1] ? menit >= 15 && n >= 6 : menit >= 25));
      longgar = 0;
    } else if (longgar >= 3 && fase !== 'pemanasan') {
      d.jenis = 'ringan'; longgar = 0;
      if (inti) d.daftar.push(butirInti(inti, Math.max(0, Math.round(awal + (biasa - awal) * Math.min(1, x / 0.6)) - 2)));
      d.daftar.push(butirFokus(T.fokus[putar++ % T.fokus.length], 3));
    } else {
      longgar++;
      let sisa = menit;
      if (inti) {
        const mirip = fase === 'mirip', besar = mirip && longgar % 2 === 1;
        if (besar && !gladi && n >= 14 && x > 0.66 && biasa < tanggaInti(inti).length - 1) { gladi = true; const k = tanggaInti(inti).length - 1, b = butirInti(inti, k); d.daftar.push({ ...b, gladi: true }); sisa = 0; d.jenis = 'gladi'; }
        else if (besar) { d.daftar.push(butirInti(inti, Math.max(biasa, panjang))); sisa -= d.daftar[0].menit; }
        else { const k = fase === 'menjaga' ? Math.max(awal, biasa - 1) : Math.round(awal + (biasa - awal) * Math.min(1, x / 0.6)); d.daftar.push(butirInti(inti, k)); sisa -= d.daftar[0].menit; }
      }
      const batas = fase === 'menjaga' ? sisa * 0.7 : sisa, tiap = Math.max(5, batas / (menit >= 40 ? 2.4 : menit >= 25 ? 3 : 2));
      let pakai = 0;
      for (let c = 0; c < 4 && batas - pakai >= 2.5 && d.daftar.length < 4; c++) { const b = butirFokus(T.fokus[putar % T.fokus.length], Math.min(tiap, batas - pakai)); if (pakai && pakai + b.menit > batas + 1.5) break; putar++; d.daftar.push(b); pakai += b.menit; }
      if (!d.daftar.length) d.daftar.push(butirFokus(T.fokus[putar++ % T.fokus.length], menit));
    }
    d.menit = d.daftar.reduce((a, b) => a + b.menit, 0);
    out.push(d);
  }
  return out;
}

// ---------------------------------------------------------------- membaca riwayat
const HARI_LALU = (w, kini) => Math.max(0, beda(tglLokal(new Date(w)), kini));
const bacaKoran = (r) => { if (r.lajur) return r; const m = /^(\d+) lajur, (\d+) detik/.exec(r.sesi || ''); return m ? { ...r, lajur: +m[1], detik: +m[2] } : r; };
export function nilaiSesi(tes, r) {
  if (Number.isFinite(r.nilai) && tes !== 'reaksi') return Math.max(0, Math.min(100, r.nilai));
  if (Number.isFinite(r.akurasi)) return r.akurasi; if (Number.isFinite(r.tepat)) return r.tepat;
  if (Number.isFinite(r.rata) && r.lajur) { const t = r.rata * r.lajur; return t ? 100 * (1 - (r.salah || 0) / t) : 0; }
  return null;
}
// Tingkat tangga Kraepelin yang sudah dikerjakan dengan baik: teliti dan tidak anjlok di akhir.
export function tingkatLulus(riwayat) {
  let k = -1;
  for (const r0 of riwayat.slice(0, 12)) { const r = bacaKoran(r0); if (!r.lajur || r.dini) continue; const t = nilaiSesi('kraepelin', r); if (t >= 92 && !(r.turun > 15) && !(r.tren < -15)) k = Math.max(k, letakTangga(r.lajur, r.detik)); }
  return k;
}
export function lulusCermat(riwayat) { let k = -1; for (const r of riwayat.slice(0, 12)) if ((r.tepat || 0) >= 90 && !r.dini) k = Math.max(k, r.kolom >= 10 ? 2 : r.kolom >= 5 ? 1 : 0); return k; }

// Daftar untuk hari ini: rencana dasar disesuaikan dengan hasil latihan terakhir.
export function susunHari(d, program, ambil, kini) {
  const T = TUJUAN[program.tujuan] || TUJUAN.umum, catatan = [];
  if (!d || d.jenis === 'simulasi' || d.jenis === 'santai') return { daftar: d ? d.daftar.slice() : [], catatan };
  const daftar = d.daftar.map((b) => ({ ...b })), inti = daftar.find((b) => b.inti);
  if (inti && d.jenis !== 'gladi') {
    const r = ambil(inti.tes), awal = program.akar != null ? program.akar : inti.tes === 'kecermatan' ? (TINGKAT[program.tingkat] || 0) >> 1 : TINGKAT[program.tingkat] || 0;
    const lulus = inti.tes === 'kecermatan' ? lulusCermat(r) : tingkatLulus(r), boleh = Math.max(awal, lulus + 1);
    if (inti.tingkat > boleh) { Object.assign(inti, butirInti(inti.tes, boleh)); catatan.push(`${inti.nama} hari ini ${inti.ket} dulu. Panjangnya naik lagi setelah hasilmu di sini teliti dan tidak turun di akhir.`); }
    else if (d.jenis === 'latihan' && lulus > inti.tingkat && d.fase !== 'menjaga') { const n = butirInti(inti.tes, inti.tingkat + 1); if (n.menit <= program.menit * 0.75 + 0.01 && n.tingkat > inti.tingkat) { Object.assign(inti, n); catatan.push(`${inti.nama} hari ini naik lebih cepat dari rencana karena hasilmu sudah stabil.`); } }
  }
  // Fokus: dahulukan yang nilainya rendah atau sudah lama tidak dilatih.
  const slot = daftar.map((b, i) => (b.inti || b.sim ? -1 : i)).filter((i) => i >= 0);
  if (slot.length) {
    const nilai = T.fokus.map((k, urut) => { const r = ambil(LATIHAN[k].tes), v = r.slice(0, 3).map((q) => nilaiSesi(LATIHAN[k].tes, q)).filter((v2) => v2 != null); const rata = v.length ? v.reduce((a, b) => a + b, 0) / v.length : null, lama = r.length ? HARI_LALU(r[0].waktu, kini) : 99; return { k, urut, rata, lama, butuh: (rata == null ? 38 : 100 - rata) + Math.min(6, lama) * 6 - (lama <= 1 ? 26 : 0) }; });
    const rencanaKe = (k) => { const i = slot.findIndex((s) => daftar[s].k === k); return i < 0 ? 0 : 6; };
    nilai.sort((a, b) => b.butuh + rencanaKe(b.k) - a.butuh - rencanaKe(a.k) || a.urut - b.urut);
    slot.forEach((s, i) => { const v = nilai[i % nilai.length]; daftar[s] = butirFokus(v.k, Math.max(daftar[s].menit, 3)); });
    const l = nilai[0]; if (l.rata != null && l.rata < 70) catatan.push(`${LATIHAN[l.k].nama} didahulukan karena nilai rata-ratamu ${Math.round(l.rata)}.`);
  }
  return { daftar, catatan };
}

// ---------------------------------------------------------------- penyimpanan
export function muat() { try { const p = JSON.parse(localStorage.getItem(KUNCI) || 'null'); return p && p.tgl && p.mulai ? p : null; } catch (e) { return null; } }
export function simpan(p) { try { localStorage.setItem(KUNCI, JSON.stringify(p)); return true; } catch (e) { return false; } }
export function hapus() { try { localStorage.removeItem(KUNCI); } catch (e) { /* abaikan */ } }
export function buat({ tgl, tujuan, menit, tingkat, akar = null, perkiraan = false }, kini = tglLokal()) { return { v: 1, tgl, tujuan, menit, tingkat, akar, perkiraan, mulai: kini, log: {}, kini: null, dibuat: new Date().toISOString() }; }

// Memutakhirkan program untuk tanggal ini. ambil(tes) mengembalikan riwayat tes tersebut.
export function segarkan(p, ambil, kini = tglLokal()) {
  if (p.kini && p.kini.tgl !== kini) { const beres = p.kini.daftar.filter((b) => b.beres); if (beres.length) p.log[p.kini.tgl] = { n: p.kini.daftar.length, beres: beres.length, menit: Math.round(beres.reduce((a, b) => a + b.menit, 0) * 10) / 10 }; p.kini = null; }
  const R = rencana(p), sisa = beda(kini, p.tgl);
  if (!p.kini && sisa > 0) { const i = beda(p.mulai, kini), d = R[i]; if (d) { const s = susunHari(d, p, ambil, kini); p.kini = { tgl: kini, daftar: s.daftar, catatan: s.catatan, jenis: d.jenis, fase: d.fase }; } }
  return { p, R, sisa, ke: beda(p.mulai, kini) + 1, total: R.length };
}
// Menandai satu latihan selesai. Dipanggil setiap kali hasil tes tersimpan. Mengembalikan indeks yang selesai atau -1.
export function tandai(p, tes, data, kini = tglLokal()) {
  if (!p || !p.kini || p.kini.tgl !== kini) return -1;
  const i = p.kini.daftar.findIndex((b) => !b.beres && b.tes === tes && cukup(b, data));
  if (i < 0) return -1;
  p.kini.daftar[i].beres = new Date().toISOString();
  const beres = p.kini.daftar.filter((b) => b.beres);
  p.log[kini] = { n: p.kini.daftar.length, beres: beres.length, menit: Math.round(beres.reduce((a, b) => a + b.menit, 0) * 10) / 10 };
  return i;
}
// Sesi yang dihentikan jauh lebih awal tidak dihitung selesai.
function cukup(b, d) {
  if (b.inti && b.tes === 'kraepelin') { const r = bacaKoran(d); if (d.dini && (d.selesai || 0) < 0.6) return false; return !r.lajur || (r.lajur * r.detik) / 60 >= b.menit * 0.6; }
  if (b.sim) return !/situasi|harian/i.test(d.paket || '') && !(d.dijawab < 0.4);
  if (/^sit/.test(b.k) || b.k === 'akhlak') return !(d.dijawab < 0.5);
  return !(d.dini && (d.selesai || 0) < 0.5) && !(d.dijawab < 0.5);
}
export function runtun(p, kini = tglLokal()) { let n = 0, t = kini; if (!p.log[t]) t = tambah(t, -1); while (p.log[t]) { n++; t = tambah(t, -1); } return n; }
export const berikutnya = (p) => (p && p.kini ? p.kini.daftar.find((b) => !b.beres) || null : null);
export const alamat = (akar, b, lain = '') => `${akar}${b.slug}#${b.s}&program=1${lain}`;
export const menitTeks = (m) => (m < 1 ? `${Math.round(m * 60)} detik` : `${String(Math.round(m * 2) / 2).replace('.', ',')} menit`);

// ---------------------------------------------------------------- pengingat kalender
const ics = (t) => t.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
export function kalender(p, url, jam = '19:30') {
  const [j, m] = jam.split(':').map(Number), a = p.mulai > tglLokal() ? p.mulai : tglLokal(), T = (t, x) => t.replace(/-/g, '') + 'T' + x + '00', akhir = tambah(p.tgl, -1), sel = j * 60 + m + p.menit, jx = dua(j) + dua(m), jy = dua(Math.floor(sel / 60) % 24) + dua(sel % 60), cap = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const b = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Psikotesku//Program latihan//ID', 'CALSCALE:GREGORIAN'];
  if (akhir >= a) b.push('BEGIN:VEVENT', `UID:latihan-${p.mulai}-${p.tgl}@urusanku.id`, `DTSTAMP:${cap}`, `DTSTART:${T(a, jx)}`, `DTEND:${T(sel >= 1440 ? tambah(a, 1) : a, jy)}`, `RRULE:FREQ=DAILY;UNTIL=${T(akhir, '2359')}`, `SUMMARY:${ics('Latihan psikotes')}`, `DESCRIPTION:${ics('Buka latihan hari ini: ' + url)}`, `URL:${url}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Latihan psikotes', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT');
  b.push('BEGIN:VEVENT', `UID:tes-${p.tgl}@urusanku.id`, `DTSTAMP:${cap}`, `DTSTART;VALUE=DATE:${p.tgl.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${tambah(p.tgl, 1).replace(/-/g, '')}`, 'SUMMARY:Hari psikotes', 'END:VEVENT', 'END:VCALENDAR');
  return b.join('\r\n') + '\r\n';
}
export function tautanKalender(p, url, jam = '19:30') {
  const [j, m] = jam.split(':').map(Number), a = p.mulai > tglLokal() ? p.mulai : tglLokal(), s = j * 60 + m + p.menit, f = (t, q) => t.replace(/-/g, '') + 'T' + dua(Math.floor(q / 60) % 24) + dua(q % 60) + '00';
  const u = new URLSearchParams({ action: 'TEMPLATE', text: 'Latihan psikotes', details: 'Buka latihan hari ini: ' + url, dates: f(a, j * 60 + m) + '/' + f(s >= 1440 ? tambah(a, 1) : a, s), recur: 'RRULE:FREQ=DAILY;UNTIL=' + tambah(p.tgl, -1).replace(/-/g, '') + 'T235900Z' });
  return 'https://calendar.google.com/calendar/render?' + u;
}
export { LATIHAN, TUJUAN };
