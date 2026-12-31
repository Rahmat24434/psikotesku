// Tampilan program latihan: halaman program, kartu di beranda, pita di halaman tes, dan panel sesudah hasil.
import { el, $, acak } from './acak.js?v=829d08ebc1';
import * as P from './program.js?v=40b132fc89';
import * as riwayat from './riwayat.js?v=ac32594bb9';

const ambil = (tes) => riwayat.muat(tes);
const SITUS = 'https://urusanku.id/psikotesku/program-latihan/';
const cent = () => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'centang-ikon'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = '<path d="M4 12.8l5.2 5.4L20 6.6"/>'; return s; };

// ---------------------------------------------------------------- lembar program: satu lajur untuk satu hari
const SEL = 15, digit = (tgl) => acak([...tgl].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7));
const lebarHari = (n, lebar) => Math.max(20, Math.min(40, Math.floor(((lebar || 600) - 62) / Math.max(1, n))));
const tinggiHari = (m) => Math.max(2, Math.min(19, Math.round(m / 2.2)));
export function svgLembar({ R, tgl, log = {}, kini = null, pilih = null, lebar = 0 }) {
  const n = R.length, LEBAR = lebarHari(n, lebar), maks = Math.max(8, ...R.map((d) => tinggiHari(d.menit))), atas = 26, bawah = 44, H = atas + maks * SEL + bawah, dasar = atas + maks * SEL, kiri = 8, W = kiri + n * LEBAR + 48, x = (i) => kiri + i * LEBAR, o = [], pena = [];
  let bulan = '';
  R.forEach((d, i) => {
    const h = tinggiHari(d.menit), r = digit(d.tgl), L = log[d.tgl], ini = d.tgl === kini, lewat = kini && d.tgl < kini, isi = L ? Math.max(1, Math.round((h * L.beres) / L.n)) : 0, y0 = dasar - h * SEL, kelas = ini ? 'ini' : L ? 'beres' : lewat ? 'lewat' : 'nanti';
    if (isi) o.push(`<rect x="${x(i) + 1.5}" y="${dasar - isi * SEL}" width="${LEBAR - 3}" height="${isi * SEL}" rx="3" class="lb-sorot"/>`);
    if (ini) o.push(`<rect x="${x(i) + 0.5}" y="${y0 - 4}" width="${LEBAR - 1}" height="${h * SEL + 6}" rx="5" class="lb-kini"/>`);
    o.push(`<text class="lb-angka ${kelas}${d.jenis === 'simulasi' || d.jenis === 'gladi' ? ' tebal' : ''}" text-anchor="middle">${Array.from({ length: h }, (_, k) => `<tspan x="${x(i) + LEBAR / 2}" y="${dasar - k * SEL - 3.4}">${r.int(1, 9)}</tspan>`).join('')}</text>`);
    if (isi) pena.push([x(i) + LEBAR / 2, dasar - isi * SEL - 5]);
    const b = P.bulanPendek(d.tgl), t = +d.tgl.slice(8);
    o.push(`<text x="${x(i) + LEBAR / 2}" y="${dasar + 17}" class="lb-tgl${ini ? ' ini' : ''}" text-anchor="middle">${t}</text>`);
    if (b !== bulan) { o.push(`<text x="${x(i) + 3}" y="${dasar + 34}" class="lb-bulan">${b}</text>`); bulan = b; }
    if (pilih === i) o.push(`<rect x="${x(i) + 3}" y="${dasar + 22}" width="${LEBAR - 6}" height="3" rx="1.5" class="lb-pilih"/>`);
    o.push(`<rect x="${x(i)}" y="0" width="${LEBAR}" height="${dasar + 26}" class="lb-sentuh" data-i="${i}"/>`);
  });
  const xt = x(n) + 8, yt = dasar - maks * SEL * 0.5;
  o.push(`<line x1="${xt}" x2="${xt}" y1="${atas - 12}" y2="${dasar}" class="lb-garis-tes"/><text transform="translate(${xt + 20} ${yt}) rotate(-90)" class="lb-tes" text-anchor="middle">hari tes</text><text x="${xt + 14}" y="${dasar + 17}" class="lb-tgl tes" text-anchor="middle">${+tgl.slice(8)}</text><ellipse cx="${xt + 14}" cy="${dasar + 12.5}" rx="13" ry="10" class="lb-lingkar"/>`);
  if (P.bulanPendek(tgl) !== bulan) o.push(`<text x="${xt + 4}" y="${dasar + 38}" class="lb-bulan">${P.bulanPendek(tgl)}</text>`);
  if (pena.length > 1) o.push(`<polyline points="${pena.map((q) => q.join(',')).join(' ')}" class="lb-pena"/>`);
  pena.forEach((q, i) => o.push(`<circle cx="${q[0]}" cy="${q[1]}" r="${i === pena.length - 1 ? 3.6 : 2.2}" class="lb-ujung"/>`));
  o.push(`<line x1="${kiri}" x2="${x(n)}" y1="${dasar + 1.5}" y2="${dasar + 1.5}" class="lb-dasar"/>`);
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" class="lembar-program" role="img" aria-label="Rencana ${n} hari latihan. Tinggi lajur menunjukkan lamanya.">${o.join('')}</svg>`;
}
export function pasangLembar(wadah, d, { saatPilih = null, tengahkan = true } = {}) {
  const gulung = el('div', { class: 'lembar-gulung', tabindex: '0', role: 'region', 'aria-label': 'Lembar program, bisa digeser ke samping' });
  let pilih = d.pilih == null ? null : d.pilih;
  let w0 = 0;
  const gambar = () => { const g = gulung.scrollLeft; w0 = wadah.clientWidth; gulung.innerHTML = svgLembar({ ...d, pilih, lebar: w0 - 12 }); gulung.scrollLeft = g; };
  wadah.replaceChildren(gulung);
  gambar();
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => { if (Math.abs(wadah.clientWidth - w0) > 8) gambar(); }).observe(wadah);
  gulung.addEventListener('click', (e) => { const t = e.target.closest('[data-i]'); if (!t || !saatPilih) return; pilih = +t.dataset.i; gambar(); saatPilih(pilih); });
  if (tengahkan && d.kini) { const i = d.R.findIndex((q) => q.tgl === d.kini); if (i >= 0) requestAnimationFrame(() => { const L = lebarHari(d.R.length, w0 - 12); gulung.scrollLeft = Math.max(0, 8 + i * L - gulung.clientWidth / 2 + L / 2); }); }
  return { pilihHari: (i) => { pilih = i; gambar(); } };
}

const JENIS = { latihan: '', ringan: 'Hari ringan', simulasi: 'Simulasi', gladi: 'Gladi: sepanjang tes sungguhan', santai: 'Sehari sebelum tes, cukup pemanasan' };
const daftarTeks = (d) => d.daftar.map((b) => `${b.nama}, ${b.ket}`).join('; ');
const jumlahMenit = (l) => P.menitTeks(l.reduce((a, b) => a + b.menit, 0));

// ---------------------------------------------------------------- halaman program
export function halamanProgram(akar) {
  const w = $('#program'), T = P.TUJUAN; if (!w) return;
  const kini = P.tglLokal(); let p = P.muat();
  const H = new URLSearchParams(location.hash.slice(1));
  const undangan = { tujuan: T[H.get('u')] ? H.get('u') : null, tgl: /^\d{4}-\d\d-\d\d$/.test(H.get('t') || '') ? H.get('t') : null, menit: [10, 15, 25, 40].includes(+H.get('m')) ? +H.get('m') : null };
  const simpan = () => P.simpan(p);

  function formulir(isi = {}, ubah = false) {
    const cocok = undangan.tgl && P.beda(kini, undangan.tgl) >= 1 && P.beda(kini, undangan.tgl) <= P.HARI_MAKS ? undangan.tgl : null;
    const S = { tgl: isi.tgl || cocok || P.tambah(kini, 21), perkiraan: isi.perkiraan ?? !(isi.tgl || cocok), tujuan: isi.tujuan || undangan.tujuan || 'pabrik', menit: isi.menit || undangan.menit || 15, tingkat: isi.tingkat || null };
    const rk = ambil('kraepelin'), lulus = P.tingkatLulus(rk), tebak = lulus >= 3 ? 'biasa' : rk.length ? 'pernah' : 'baru'; if (!S.tingkat) S.tingkat = tebak;
    const tanggal = el('input', { type: 'date', id: 'tgl-tes', min: P.tambah(kini, 1), max: P.tambah(kini, P.HARI_MAKS), value: S.tgl });
    const cepat = [[7, '1 minggu lagi'], [14, '2 minggu lagi'], [30, '1 bulan lagi']].map(([n, t]) => el('button', { type: 'button', class: 'pil', onclick: () => { S.tgl = P.tambah(kini, n); S.perkiraan = true; tanggal.value = S.tgl; pratinjau(); } }, t));
    const pilihan = (nama, judul, daftar) => el('fieldset', {}, el('legend', {}, judul), el('div', { class: 'pilihan-kartu' + (nama === 'tujuan' ? ' tujuan' : '') }, ...daftar.map(([v, b, k]) => el('label', {}, el('input', { type: 'radio', name: nama, value: v, checked: String(S[nama]) === String(v), onchange: () => { S[nama] = nama === 'menit' ? +v : v; pratinjau(); } }), el('span', {}, el('b', {}, b), k ? el('small', {}, k) : null)))));
    const lembar = el('div', { class: 'lembar-wadah' }), ringkas = el('p', { class: 'pr-ringkas', 'aria-live': 'polite' }), rinci = el('p', { class: 'pr-hari' }), pesan = el('p', { class: 'pesan-salah', role: 'alert', hidden: true });
    const mulai = el('button', { type: 'button', class: 'tombol tombol-utama tombol-besar' }, ubah ? 'Simpan perubahan' : 'Mulai program ini');
    function pratinjau() {
      const sah = tanggal.value && P.beda(kini, tanggal.value) >= 1 && P.beda(kini, tanggal.value) <= P.HARI_MAKS;
      pesan.hidden = !!sah; mulai.disabled = !sah;
      if (!sah) { pesan.textContent = tanggal.value && P.beda(kini, tanggal.value) > P.HARI_MAKS ? `Paling jauh ${P.HARI_MAKS} hari dari sekarang. Untuk tes yang lebih lama lagi, mulai program tiga bulan sebelumnya.` : 'Pilih tanggal mulai besok atau sesudahnya.'; return; }
      S.tgl = tanggal.value;
      const R = P.rencana({ ...S, mulai: kini }), jam = Math.round(R.reduce((a, d) => a + d.menit, 0) / 6) / 10, sim = R.filter((d) => d.jenis === 'simulasi').length, inti = T[S.tujuan].inti, awal = R.find((d) => d.daftar[0].inti), puncak = inti ? R.flatMap((d) => d.daftar).filter((b) => b.inti).sort((a, b) => b.tingkat - a.tingkat)[0] : null;
      ringkas.replaceChildren(el('b', {}, `${R.length} hari, ${String(jam).replace('.', ',')} jam seluruhnya`), document.createTextNode(`${sim ? `, ${sim} kali simulasi ${T[S.tujuan].sebut}` : ''}.${inti && awal && puncak && puncak.tingkat > awal.daftar[0].tingkat ? ` ${puncak.nama} naik dari ${awal.daftar[0].ket} sampai ${puncak.ket}.` : ''}`));
      const tulis = (i) => { const d = R[i]; rinci.replaceChildren(el('b', {}, `Hari ke-${d.ke}, ${P.namaTgl(d.tgl)}: `), document.createTextNode(`${JENIS[d.jenis] ? JENIS[d.jenis] + '. ' : ''}${daftarTeks(d)}. ${jumlahMenit(d.daftar)}.`)); };
      pasangLembar(lembar, { R, tgl: S.tgl, kini: null, pilih: 0 }, { saatPilih: tulis, tengahkan: false }); tulis(0);
    }
    tanggal.addEventListener('input', () => { S.perkiraan = false; pratinjau(); });
    mulai.addEventListener('click', () => {
      if (ubah && p) { const log = p.log, akarT = Math.max(P.TINGKAT[S.tingkat] || 0, 0); p = { ...p, ...S, akar: p.akar != null ? p.akar : null, log, kini: null, mulai: P.beda(p.mulai, S.tgl) > P.HARI_MAKS ? kini : p.mulai }; void akarT; }
      else p = P.buat(S, kini);
      if (!simpan()) { pesan.hidden = false; pesan.textContent = 'Program tidak bisa disimpan. Matikan mode penyamaran atau beri izin penyimpanan untuk situs ini, lalu coba lagi.'; return; }
      history.replaceState(null, '', location.pathname); buka(); w.scrollIntoView({ block: 'start' });
    });
    w.replaceChildren(el('div', { class: 'pr-atur' },
      el('div', { class: 'pr-isian' }, el('h1', { id: 'judul' }, ubah ? 'Ubah program latihan' : 'Program latihan sampai hari tes'), el('p', { class: 'lede' }, ubah ? 'Latihan yang sudah selesai tetap tercatat.' : 'Isi tanggal tesmu. Setiap hari kamu mendapat latihan yang sudah dipilihkan, makin lama makin mirip tes sungguhan.'),
        el('fieldset', {}, el('legend', {}, 'Kapan tesmu?'), el('div', { class: 'tgl-baris' }, tanggal, ...cepat), pesan),
        pilihan('tujuan', 'Melamar ke mana?', Object.entries(T).map(([k, t]) => [k, t.nama, t.ket])),
        pilihan('menit', 'Waktu latihan per hari', [[10, '10 menit'], [15, '15 menit'], [25, '25 menit'], [40, '40 menit']]),
        pilihan('tingkat', 'Pernah latihan tes koran?', [['baru', 'Belum pernah', 'Mulai 10 lajur'], ['pernah', 'Beberapa kali', 'Mulai 20 lajur'], ['biasa', 'Sudah sering', 'Mulai 25 lajur']])),
      el('div', { class: 'pr-lihat' }, el('h2', {}, 'Rencanamu'), ringkas, lembar, el('p', { class: 'kecil' }, 'Satu lajur satu hari. Makin tinggi, makin lama latihannya. Ketuk lajur untuk melihat isinya.'), rinci, el('div', { class: 'deret' }, mulai, ubah ? el('button', { type: 'button', class: 'tombol', onclick: buka }, 'Batal') : null))));
    pratinjau();
  }

  function buka() {
    p = P.muat(); if (!p) return formulir();
    const { R, sisa, ke } = P.segarkan(p, ambil, kini); simpan();
    if (sisa <= 0) return selesai(sisa);
    const beres = p.kini.daftar.filter((b) => b.beres).length, semua = beres === p.kini.daftar.length, runtun = P.runtun(p, kini), hariBeres = Object.keys(p.log).length, T0 = T[p.tujuan] || T.umum;
    const berikut = P.berikutnya(p), daftar = el('ol', { class: 'hari-ini' }, ...p.kini.daftar.map((b) => el('li', { class: b.beres ? 'beres' : b === berikut ? 'giliran' : '' }, el('div', { class: 'hi-isi' }, el('b', {}, b.nama), el('span', {}, b.ket)), el('span', { class: 'hi-lama' }, P.menitTeks(b.menit)), b.beres ? el('span', { class: 'hi-beres' }, cent(), 'Selesai') : el('a', { class: 'tombol' + (b === berikut ? ' tombol-utama' : ''), href: P.alamat(akar, b) }, 'Mulai'))));
    const lembar = el('div', { class: 'lembar-wadah' }), rinci = el('p', { class: 'pr-hari' });
    const besok = R[ke], tulis = (i) => { const d = R[i], L = p.log[d.tgl], ini = d.tgl === kini, isi = ini ? p.kini.daftar : d.daftar; rinci.replaceChildren(el('b', {}, `Hari ke-${d.ke}, ${ini ? 'hari ini' : P.namaTgl(d.tgl)}: `), document.createTextNode(d.tgl < kini ? (L ? `${L.beres} dari ${L.n} latihan selesai, ${P.menitTeks(L.menit)}.` : 'tidak ada latihan. Tidak perlu diganti, lanjutkan saja dari hari ini.') : `${JENIS[d.jenis] ? JENIS[d.jenis] + '. ' : ''}${daftarTeks({ daftar: isi })}. ${jumlahMenit(isi)}.${ini ? '' : ' Isinya bisa menyesuaikan hasilmu.'}`)); };
    const jam = el('input', { type: 'time', id: 'jam-latihan', value: p.jam || '19:30' }); jam.addEventListener('change', () => { p.jam = jam.value || '19:30'; simpan(); kal.href = P.tautanKalender(p, SITUS, p.jam); });
    const kal = el('a', { class: 'tombol', href: P.tautanKalender(p, SITUS, p.jam || '19:30'), target: '_blank', rel: 'noopener' }, 'Pasang di Google Kalender');
    const unduh = el('button', { type: 'button', class: 'tombol', onclick: () => { const u = URL.createObjectURL(new Blob([P.kalender(p, SITUS, p.jam || '19:30')], { type: 'text/calendar' })), a = el('a', { href: u, download: 'latihan-psikotes.ics' }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); } }, 'Unduh berkas kalender');
    const tautan = `${SITUS}#u=${p.tujuan}&m=${p.menit}${p.perkiraan ? '' : '&t=' + p.tgl}`, bagi = el('button', { type: 'button', class: 'tombol', onclick: async () => { const teks = 'Aku latihan psikotes pakai program harian ini, gratis:'; if (navigator.share) { try { await navigator.share({ title: 'Program latihan psikotes', text: teks, url: tautan }); return; } catch (e) { if (e && e.name === 'AbortError') return; } } window.open('https://wa.me/?text=' + encodeURIComponent(teks + ' ' + tautan), '_blank', 'noopener'); } }, 'Ajak teman');
    const henti = el('button', { type: 'button', class: 'tombol tautan-saja', onclick: () => { konfirm.hidden = false; konfirm.querySelector('button').focus(); } }, 'Hentikan program'), konfirm = el('div', { class: 'konfirmasi', hidden: true }, el('p', {}, 'Hentikan program ini? Jadwal dan catatan harinya dihapus. Riwayat hasil tesmu tetap ada.'), el('div', { class: 'deret' }, el('button', { type: 'button', class: 'tombol tombol-utama', onclick: () => { P.hapus(); p = null; formulir(); w.scrollIntoView({ block: 'start' }); } }, 'Ya, hentikan'), el('button', { type: 'button', class: 'tombol', onclick: () => { konfirm.hidden = true; henti.focus(); } }, 'Tidak jadi')));
    const F = P.FASE[p.kini.fase], jadwal = el('details', { class: 'rinci' }, el('summary', {}, 'Jadwal lengkap'), el('div', { class: 'tabel-wadah' }, el('table', { class: 'riwayat jadwal' }, el('thead', {}, el('tr', {}, el('th', {}, 'Hari'), el('th', {}, 'Tanggal'), el('th', {}, 'Latihan'), el('th', {}, 'Lama'))), el('tbody', {}, ...R.map((d) => el('tr', { class: d.tgl === kini ? 'kini' : p.log[d.tgl] ? 'beres' : '' }, el('td', {}, String(d.ke)), el('td', {}, P.namaTgl(d.tgl)), el('td', {}, daftarTeks(d.tgl === kini ? { daftar: p.kini.daftar } : d)), el('td', {}, jumlahMenit(d.tgl === kini ? p.kini.daftar : d.daftar)))), el('tr', { class: 'tes' }, el('td', {}, ''), el('td', {}, P.namaTgl(p.tgl)), el('td', {}, 'Hari tes'), el('td', {}, '')))), el('div', { class: 'deret' }, el('button', { type: 'button', class: 'tombol', onclick: () => { jadwal.open = true; document.body.classList.add('cetak-jadwal'); window.print(); setTimeout(() => document.body.classList.remove('cetak-jadwal'), 500); } }, 'Cetak jadwal'))));
    w.replaceChildren(el('div', { class: 'pr-aktif' },
      el('div', { class: 'pr-kepala' }, el('h1', { id: 'judul' }, `Hari ke-${ke} dari ${R.length}`), el('p', { class: 'lede' }, sisa === 1 ? `Tesmu besok, ${P.namaTgl(p.tgl)}.` : `${sisa} hari lagi menuju ${p.tujuan === 'umum' ? 'psikotes' : 'tes ' + T0.sebut}, ${P.namaTgl(p.tgl)}${p.perkiraan ? ' (perkiraan)' : ''}.`), p.perkiraan ? el('button', { type: 'button', class: 'pil', onclick: () => formulir(p, true) }, 'Sudah tahu tanggal pastinya? Ubah') : null),
      el('section', { class: 'pr-hariini' }, el('h2', {}, semua ? 'Latihan hari ini selesai' : beres ? `Hari ini: ${beres} dari ${p.kini.daftar.length} selesai` : `Latihan hari ini, ${jumlahMenit(p.kini.daftar)}`), daftar,
        semua ? el('p', {}, `${runtun > 1 ? `${runtun} hari berturut-turut. ` : ''}${besok ? `Besok: ${daftarTeks(besok).split('; ').slice(0, 2).join(' dan ')}.` : 'Besok hari tesmu. Tidur cukup malam ini.'}`) : null,
        ...p.kini.catatan.map((c) => el('p', { class: 'kecil' }, c)), p.kini.jenis === 'santai' ? senaraiTes('Siapkan malam ini', ['Kartu tes, KTP, dan alat tulis yang diminta panitia', 'Rute dan waktu berangkat, dengan cadangan 30 menit', 'Pakaian dan sarapan untuk besok', 'Tidur lebih awal, jangan latihan lagi setelah pemanasan']) : null),
      el('section', { class: 'pr-lembar' }, el('h2', {}, `${F[0]}`), el('p', { class: 'kecil' }, `${F[1]} ${hariBeres ? `Sudah ${hariBeres} hari kamu latihan.` : 'Lajur yang selesai diberi stabilo.'}`), lembar, rinci, jadwal),
      el('section', { class: 'pr-alat' }, el('h2', {}, 'Pengingat harian'), el('p', {}, 'Pasang pengingat di kalender HP supaya tidak terlewat.'), el('div', { class: 'deret' }, el('label', { class: 'jam' }, 'Jam latihan', jam), kal, unduh)),
      el('section', { class: 'pr-alat' }, el('div', { class: 'deret' }, bagi, el('button', { type: 'button', class: 'tombol', onclick: () => { formulir(p, true); w.scrollIntoView({ block: 'start' }); } }, 'Ubah tanggal atau tujuan'), henti), konfirm, el('p', { class: 'kecil' }, 'Program dan hasil latihanmu tersimpan di perangkat ini saja. Bila data peramban dihapus, programnya ikut hilang.'))));
    pasangLembar(lembar, { R, tgl: p.tgl, log: p.log, kini, pilih: ke - 1 }, { saatPilih: tulis }); tulis(ke - 1);
  }
  const senaraiTes = (j, d) => el('div', { class: 'senarai-tes' }, el('h3', {}, j), el('ul', {}, ...d.map((x) => el('li', {}, x))));

  function selesai(sisa) {
    const hari = Object.keys(p.log).length, R = P.rencana(p), lembar = el('div', { class: 'lembar-wadah' }), akarBaru = Math.max(0, P.tingkatLulus(ambil('kraepelin')) - 1);
    const lagi = (tgl) => { const s = { tujuan: p.tujuan, menit: p.menit, tingkat: akarBaru >= 3 ? 'biasa' : 'pernah', tgl, perkiraan: true }; formulir(s); w.scrollIntoView({ block: 'start' }); };
    const isi = sisa === 0
      ? [el('h1', { id: 'judul' }, 'Hari ini tesmu'), el('p', { class: 'lede' }, `Kamu sudah latihan ${hari} hari. Cukup pemanasan 2 sampai 3 menit, jangan lebih.`),
        el('div', { class: 'deret' }, el('a', { class: 'tombol tombol-utama', href: akar + (T[p.tujuan].inti === 'kecermatan' ? 'tes-kecermatan/#kolom=3x60' : 'tes-kraepelin/#preset=10x15') }, 'Pemanasan singkat')),
        senaraiTes('Saat tes', ['Dengarkan instruksi sampai selesai sebelum mulai', 'Kraepelin dan Pauli: jaga ritme, jangan mengejar di awal', 'Soal sulit dilewati dulu, kembali bila waktu masih ada', 'Salah tulis satu angka? Lanjutkan saja']),
        el('p', {}, 'Semoga lancar. Kembali ke halaman ini setelah tes untuk langkah berikutnya.')]
      : [el('h1', { id: 'judul' }, 'Bagaimana tesnya?'), el('p', { class: 'lede' }, `Tesmu ${P.namaTgl(p.tgl)} sudah lewat. Kamu latihan ${hari} hari untuk itu.`),
        el('div', { class: 'pilih-hasil' },
          el('a', { class: 'ph', href: '/loker/siap-kerja/' }, el('b', {}, 'Lolos ke tahap berikutnya'), el('span', {}, 'Siapkan interview: latihan pertanyaan, perkenalan diri, dan cek perusahaan')),
          el('button', { type: 'button', class: 'ph', onclick: () => lagi(P.tambah(kini, 14)) }, el('b', {}, 'Belum lolos, atau ada tes lain'), el('span', {}, 'Buat program baru yang mulai dari kemampuanmu sekarang')),
          el('button', { type: 'button', class: 'ph', onclick: () => lagi(P.tambah(kini, 7)) }, el('b', {}, 'Masih menunggu pengumuman'), el('span', {}, 'Jaga kemampuan dengan program pendek satu minggu')))];
    w.replaceChildren(el('div', { class: 'pr-aktif' }, el('div', { class: 'pr-kepala' }, ...isi), el('section', { class: 'pr-lembar' }, el('h2', {}, 'Lembar latihanmu'), lembar), el('div', { class: 'deret' }, el('button', { type: 'button', class: 'tombol tautan-saja', onclick: () => { P.hapus(); p = null; formulir(); } }, 'Hapus program ini'))));
    pasangLembar(lembar, { R, tgl: p.tgl, log: p.log, kini: null }, { tengahkan: false });
  }
  if (p) buka(); else formulir();
  // kembali ke tab ini setelah berganti hari atau selesai latihan di tab lain
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && p && w.querySelector('.pr-aktif')) { if (P.tglLokal() !== kini) location.reload(); else buka(); } });
}

// ---------------------------------------------------------------- beranda: kartu program atau isian tanggal
export function kartuBeranda(akar) {
  const w = $('#program-beranda'); if (!w) return;
  const p = P.muat(), kini = P.tglLokal();
  if (!p) return; // isian tanggal sudah ada di halaman
  const { R, sisa, ke } = P.segarkan(p, ambil, kini); P.simpan(p);
  if (sisa <= 0) { w.replaceChildren(el('div', { class: 'pb-kini' }, el('p', { class: 'pb-besar' }, sisa === 0 ? 'Hari ini tesmu' : 'Bagaimana tesnya?'), el('p', {}, sisa === 0 ? 'Pemanasan sebentar, lalu berangkat.' : 'Lanjut ke interview atau buat program baru.'), el('a', { class: 'tombol tombol-utama', href: akar + 'program-latihan/' }, sisa === 0 ? 'Buka pemanasan' : 'Pilih langkah berikutnya'))); return; }
  const b = P.berikutnya(p), beres = p.kini.daftar.filter((x) => x.beres).length;
  w.replaceChildren(el('div', { class: 'pb-kini' }, el('p', { class: 'pb-besar' }, `Hari ke-${ke} dari ${R.length}`),
    el('p', {}, b ? `Berikutnya: ${b.nama}, ${b.ket}.` : 'Latihan hari ini selesai. Sampai besok.'),
    el('div', { class: 'pb-titik', 'aria-hidden': 'true' }, ...p.kini.daftar.map((x) => el('i', { class: x.beres ? 'sudah' : '' }))),
    el('div', { class: 'deret' }, b ? el('a', { class: 'tombol tombol-utama', href: P.alamat(akar, b) }, beres ? 'Lanjutkan latihan' : 'Mulai latihan hari ini') : null, el('a', { class: 'tombol', href: akar + 'program-latihan/' }, 'Lihat program'))));
}

// ---------------------------------------------------------------- halaman tes: pita di atas pengaturan dan panel sesudah hasil
export function pita(tes, akar) {
  const p = P.muat(), kini = P.tglLokal(); if (!p) return null;
  const { sisa, ke } = P.segarkan(p, ambil, kini); if (sisa <= 0 || !p.kini) return null; P.simpan(p);
  const i = p.kini.daftar.findIndex((b) => b.tes === tes && !b.beres); if (i < 0) return null;
  const b = p.kini.daftar[i];
  return { butir: b, simpul: el('p', { class: 'pita-program' }, el('b', {}, `Program hari ke-${ke}`), document.createTextNode(`, latihan ${i + 1} dari ${p.kini.daftar.length}: ${b.ket}. `), el('a', { href: akar + 'program-latihan/' }, 'Lihat program')) };
}
export function sesudahHasil(tes, data, akar) {
  const p = P.muat(), kini = P.tglLokal(); if (!p) return null;
  const { sisa, R, ke } = P.segarkan(p, ambil, kini); if (sisa <= 0 || !p.kini) return null;
  const i = P.tandai(p, tes, data, kini); P.simpan(p); if (i < 0) return null;
  const D = p.kini.daftar, beres = D.filter((b) => b.beres).length, b = P.berikutnya(p), besok = R[ke];
  return el('section', { class: 'panel-program', 'aria-label': 'Program latihan' },
    el('ol', { class: 'pp-daftar' }, ...D.map((x) => el('li', { class: x.beres ? 'beres' : x === b ? 'giliran' : '' }, x.beres ? cent() : null, x.nama))),
    el('div', { class: 'pp-isi' }, el('div', {}, el('h3', {}, b ? `${beres} dari ${D.length} latihan hari ini selesai` : 'Latihan hari ini selesai'), el('p', {}, b ? `Berikutnya: ${b.nama}, ${b.ket}, ${P.menitTeks(b.menit)}.` : besok ? `Besok hari ke-${ke + 1}: ${daftarTeks(besok).split('; ').slice(0, 2).join(' dan ')}.` : 'Besok hari tesmu. Tidur cukup malam ini.')),
      el('a', { class: 'tombol tombol-utama', href: b ? P.alamat(akar, b) : akar + 'program-latihan/' }, b ? 'Lanjut' : 'Lihat program')));
}
// Ajakan membuat program, untuk yang belum punya.
export function ajakanProgram(tes, akar) {
  if (P.muat()) return null;
  const u = Object.entries(P.TUJUAN).find(([k]) => P.tesSim(k) === tes && k !== 'umum'), t = el('input', { type: 'date', 'aria-label': 'Tanggal tes', min: P.tambah(P.tglLokal(), 1), max: P.tambah(P.tglLokal(), P.HARI_MAKS) });
  const f = el('form', { class: 'ajakan-program' }, el('div', {}, el('h3', {}, 'Kapan tesmu?'), el('p', {}, 'Isi tanggalnya, nanti disusunkan latihan harian yang naik bertahap sampai hari itu.')), el('div', { class: 'deret' }, t, el('button', { class: 'tombol tombol-utama' }, 'Buat program')));
  f.addEventListener('submit', (e) => { e.preventDefault(); location.href = `${akar}program-latihan/#${u ? 'u=' + u[0] : 'u=umum'}${t.value ? '&t=' + t.value : ''}`; });
  return f;
}
