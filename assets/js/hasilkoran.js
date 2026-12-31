// Halaman hasil Kraepelin dan Pauli: satu kesimpulan di atas, lembar kerja dengan garis merah, empat aspek
// dibanding sesi sebelumnya, pasangan angka yang memperlambat, dan latihan berikutnya yang tinggal ditekan.
import { el, angka } from './acak.js?v=829d08ebc1';
import { pasangKerja } from './grafik.js?v=e5334f6472';
import { bacaKerja, kalimat, saranKoran, simpanPasangan, pasanganLemah, letakTangga } from './analisis.js?v=93e3cd97c5';
import * as riwayat from './riwayat.js?v=ac32594bb9';

export const bacaSesi = (r) => { if (r.lajur || r.interval) return r; const m = /^(\d+) lajur, (\d+) detik/.exec(r.sesi || ''); return m ? { ...r, lajur: +m[1], detik: +m[2] } : r; };
const laju = (r) => { const d = r.detik || r.interval; return d && Number.isFinite(r.rata) ? (r.rata / d) * 60 : null; };

// Sesi pembanding: yang panjangnya sama dan paling baru, atau yang paling baru bila tidak ada.
export function pembanding(tes, sesi) { const r = riwayat.muat(tes).map(bacaSesi).filter((x) => !x.dini); return r.find((x) => x.sesi === sesi) || r[0] || null; }

export function selisihKecil(d, { naikBaik = true, satuan = '', digit = 1 } = {}) {
  if (d == null || !Number.isFinite(d)) return null;
  const nol = Math.abs(d) < 0.5 * 10 ** -digit, baik = nol ? '' : (d > 0) === naikBaik ? ' baik' : ' kurang';
  return el('span', { class: 'beda' + baik }, nol ? 'sama dengan sesi lalu' : `${d > 0 ? 'naik' : 'turun'} ${angka(Math.abs(d), digit)}${satuan} dari sesi lalu`);
}

export function tampilHasil(wadah, jenis, h, { sesi, lajur, detik, pakai, tanpaSaran = false } = {}) {
  const naik = jenis === 'kraepelin', satuan = naik ? 'lajur' : 'garis', Satuan = naik ? 'Lajur' : 'Garis';
  const putus = h.interval.length > 1 && h.interval[h.interval.length - 1].putus, utuh = putus ? h.interval.slice(0, -1) : h.interval;
  const jml = utuh.map((x) => x.jml), salah = utuh.map((x) => x.salah), x = bacaKerja({ jml, salah, detik }), k = kalimat(x, satuan);
  const lalu = pembanding(jenis, sesi), L = h.opsi.lajur;
  // jawaban asli tiap lajur untuk digambar ulang
  let isi = null;
  if (naik) isi = jml.map((_, i) => (L[i] ? L[i].jawab : [])); else if (L[0]) { let a = 0; isi = jml.map((v) => { const p = L[0].jawab.slice(a, a + v); a += v; return p; }); }
  const P = naik || jenis === 'pauli' ? simpanPasangan(h.pasangan || {}) : {}, lemah = pasanganLemah(P, 6);
  const grafik = el('div', { class: 'kerja-wadah' });
  const ubin = (nama, istilah, nilai, ket, beda) => el('div', {}, el('dt', {}, nama, istilah ? el('small', {}, istilah) : null), el('dd', {}, nilai), el('p', {}, ket), beda);
  const lajuKini = x.laju, lajuLalu = lalu ? laju(lalu) : null, sama = lalu && lalu.sesi === sesi;
  const ada = x.total > 0;
  const bagian = [
    el('h2', { tabindex: '-1', id: 'judul-hasil', class: 'judul-baca' }, h.dini && x.n < 3 ? 'Sesi dihentikan lebih awal' : k.judul),
    el('p', { class: 'baca-isi' }, h.dini && x.n >= 3 ? `${k.isi} Sesi ini dihentikan di ${satuan} ${x.n}.` : k.isi),
    ada ? grafik : null,
    ada ? el('p', { class: 'kecil kerja-ket' }, `Setiap angka biru adalah jawabanmu, yang salah berwarna merah. Garis merah menyambungkan ujung tiap ${satuan}, seperti cara penilai membaca lembar aslinya.${sama && lalu.jml ? ' Garis putus-putus: sesi ' + riwayat.tanggal(lalu.waktu) + '.' : ''}`) : null,
    ada ? el('dl', { class: 'aspek' },
      ubin('Kecepatan', naik ? 'panker' : null, angka(x.rata), `jawaban per ${satuan}`, sama ? selisihKecil(x.rata - lalu.rata) : lajuLalu ? selisihKecil(lajuKini - lajuLalu, { satuan: ' per menit' }) : null),
      ubin('Ketelitian', naik ? 'tianker' : null, angka(x.tepat) + '%', `${angka(x.totSalah, 0)} salah dari ${angka(x.total, 0)}`, lalu && Number.isFinite(lalu.tepat) ? selisihKecil(x.tepat - lalu.tepat, { satuan: '%' }) : null),
      ubin('Keajegan', naik ? 'janker' : null, angka(x.rentang, 0), 'selisih tertinggi dan terendah', sama && Number.isFinite(lalu.rentang) ? selisihKecil(x.rentang - lalu.rentang, { naikBaik: false, digit: 0 }) : null),
      ubin('Ketahanan', naik ? 'hanker' : null, (x.tren > 0 ? '+' : '') + angka(x.tren, 0) + '%', 'paruh kedua dibanding pertama', lalu && Number.isFinite(lalu.tren) && x.n >= 6 ? selisihKecil(x.tren - lalu.tren, { satuan: '%', digit: 0 }) : null)) : null,
  ];
  if (ada && x.kumpul && !x.turun) bagian.push(el('p', { class: 'catatan' }, `${x.kumpul.jumlah} dari ${x.kumpul.total} kesalahanmu menumpuk di ${satuan} ${x.kumpul.dari + 1} sampai ${x.kumpul.sampai + 1}. Biasanya konsentrasi lepas sebentar di sana.`));
  if (lemah.length >= 3) {
    const chip = lemah.map((q) => { const a = +q.k[0], b = +q.k[1]; return el('li', {}, el('b', {}, `${b} + ${a}`), el('span', { class: 'tulis' }, String((a + b) % 10)), el('small', {}, q.salah > 0.12 ? `salah ${angka(q.salah * 100, 0)}%` : `${angka(q.ms / 1000)} detik`)); });
    bagian.push(el('section', { class: 'pasangan-lemah' }, el('h3', {}, 'Pasangan yang memperlambatmu'), el('p', { class: 'kecil' }, 'Dihitung dari semua sesimu di perangkat ini. Angka biru adalah yang harus ditulis. Hafalkan pasangannya, jangan dihitung lagi.'), el('ul', { class: 'pasangan-daftar' }, ...chip),
      naik && pakai ? el('button', { type: 'button', class: 'tombol', onclick: () => pakai('preset=lemah') }, 'Latih pasangan ini, 3 menit') : null));
  }
  if (!tanpaSaran && naik && ada && pakai) {
    const s = saranKoran(x, { lajur: lajur || x.n, detik }, lemah), nama = s.lemah ? 'Latihan pasangan lemah' : `${s.lajur} lajur, ${s.detik} detik per lajur`;
    bagian.push(el('section', { class: 'berikut' }, el('div', {}, el('h3', {}, 'Latihan berikutnya: ', nama), el('p', {}, s.alasan)), el('button', { type: 'button', class: 'tombol tombol-utama', onclick: () => pakai(s.s) }, 'Mulai yang ini')));
  }
  if (ada) bagian.push(el('details', { class: 'rinci' }, el('summary', {}, `Angka tiap ${satuan}`), el('div', { class: 'tabel-wadah' }, el('table', { class: 'riwayat' }, el('thead', {}, el('tr', {}, el('th', {}, Satuan), el('th', {}, 'Jawaban'), el('th', {}, 'Salah'))), el('tbody', {}, ...jml.map((v, i) => el('tr', {}, el('td', {}, String(i + 1)), el('td', {}, String(v)), el('td', {}, String(salah[i])))))))));
  bagian.push(el('p', { class: 'kecil' }, `Total ${angka(x.total, 0)} jawaban dalam ${angka(x.n, 0)} ${satuan}. Angka ini untuk memantau latihanmu sendiri, bukan skor resmi; tiap lembaga memakai cara penilaian dan norma yang berbeda.`));
  wadah.replaceChildren(...bagian.filter(Boolean));
  if (ada) pasangKerja(grafik, { jml, salah, isi, lalu: sama && lalu.jml && lalu.jml.length > 1 ? lalu.jml : null, turun: x.turun, satuan: Satuan });
  wadah.querySelector('#judul-hasil').focus();
  return x;
}
export { letakTangga };
