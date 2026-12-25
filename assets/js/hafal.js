// Tes hafalan: menghafal daftar kata per kelompok (gaya subtes ME pada tes IST) dan rentang angka.
import { acak, el, waktu, getar, bunyi } from './acak.js?v=829d08ebc1';

const BANK = {
  Bunga: 'Anggrek Bugenvil Cempaka Dahlia Edelweis Flamboyan Gladiol Hortensia Kenanga Lili Melati Raflesia Seroja Teratai Mawar Tulip Petunia Alamanda Wijayakusuma',
  Perkakas: 'Arit Bor Cangkul Dongkrak Engkol Gergaji Kikir Linggis Martil Obeng Palu Ragum Sekop Tang Kapak',
  Burung: 'Bangau Cendrawasih Elang Gagak Itik Jalak Kutilang Merak Nuri Perkutut Rangkong Tekukur Walet Puyuh Beo Murai Gelatik',
  'Alat musik': 'Angklung Biola Drum Flute Gitar Harpa Kolintang Marakas Organ Piano Rebana Seruling Tifa Ukulele Sasando Gambang Kecapi',
  Hewan: 'Badak Cicak Domba Gajah Harimau Iguana Jerapah Kuda Musang Panda Rusa Singa Tapir Ular Zebra Unta Kelinci Beruang',
  Buah: 'Apel Belimbing Ceri Duku Jambu Kelengkeng Leci Mangga Nanas Pepaya Rambutan Salak Kiwi Alpukat Nangka Zaitun Durian Markisa',
  Kota: 'Ambon Bandung Cirebon Denpasar Ende Gorontalo Indramayu Jambi Kupang Medan Nganjuk Palu Rembang Semarang Yogyakarta Wonosobo Manado Tarakan',
  Olahraga: 'Anggar Basket Catur Dayung Futsal Golf Hoki Judo Karate Lari Panahan Renang Senam Tenis Voli Wushu Yoga',
  Pekerjaan: 'Apoteker Bidan Camat Dokter Fotografer Guru Hakim Insinyur Jaksa Kasir Lurah Masinis Nakhoda Operator Pilot Rektor Sopir Teller Wartawan',
  Kendaraan: 'Ambulans Bajaj Delman Feri Helikopter Jip Kereta Lokomotif Motor Pesawat Rakit Sepeda Truk Vespa Oplet',
  Makanan: 'Asinan Bakso Cilok Donat Empal Gado-gado Ketoprak Lontong Martabak Opor Pempek Rendang Sate Tekwan Urap',
  Pakaian: 'Blus Celana Dasi Jaket Kemeja Mantel Piyama Rok Sarung Topi Ulos Gamis Selendang',
};
// kelompok yang katanya mudah tertukar tidak dipakai bersama
const BENTROK = [['Burung', 'Hewan'], ['Perkakas', 'Pakaian']];
export function susunHafalan(r, nKelompok = 5, nKata = 4) {
  for (;;) {
    const kel = r.kocok(Object.keys(BANK)).slice(0, nKelompok);
    if (BENTROK.some(([a, b]) => kel.includes(a) && kel.includes(b))) continue;
    const pakai = new Set(), hasil = []; let ok = true;
    for (const k of kel) {
      const kata = []; for (const w of r.kocok(BANK[k].split(' '))) { if (kata.length === nKata) break; if (pakai.has(w[0])) continue; pakai.add(w[0]); kata.push(w); }
      if (kata.length < nKata) { ok = false; break; }
      hasil.push([k, kata]);
    }
    if (!ok) continue;
    const nama = hasil.map((h) => h[0]);
    const soal = r.kocok(hasil.flatMap(([k, ws], i) => ws.map((w) => ({ tanya: `Kata yang berawalan huruf <b>${w[0]}</b> termasuk kelompok ...`, opsi: nama, kunci: i, jelas: `Kata berawalan ${w[0]} adalah ${w}, kelompok ${k.toLowerCase()}.` }))));
    return { hasil, soal };
  }
}

// Layar menghafal. Setelah waktu habis atau tombol ditekan, lanjut(soal) dipanggil.
export function layarHafal(root, { detik = 180, nKelompok = 5, nKata = 4, lanjut }) {
  const r = acak(), { hasil, soal } = susunHafalan(r, nKelompok, nKata), mulai = performance.now(); let beres = false, raf = 0;
  const kepala = el('div', { class: 'tes-kepala' }), bilah = el('div', { class: 'bilah-waktu' }, el('span'));
  const siap = el('button', { type: 'button', class: 'tombol tombol-utama tombol-besar' }, 'Saya sudah hafal, mulai soal');
  root.replaceChildren(el('div', { class: 'hafal' }, kepala, bilah, el('p', {}, 'Hafalkan kata dan kelompoknya. Yang ditanyakan nanti: huruf awal tertentu milik kelompok apa.'),
    el('div', { class: 'hafal-kelompok' }, ...hasil.map(([k, ws]) => el('section', {}, el('h2', {}, k), el('ul', {}, ...ws.map((w) => el('li', {}, w)))))), siap));
  const selesai = () => { if (beres) return; beres = true; cancelAnimationFrame(raf); bunyi(660, 0.15); lanjut(soal, (performance.now() - mulai) / 1000); };
  siap.addEventListener('click', selesai);
  const detak = () => {
    if (beres) return;
    const sisa = detik - (performance.now() - mulai) / 1000; bilah.firstChild.style.transform = `scaleX(${Math.max(0, sisa / detik)})`;
    const t = `<span>Waktu menghafal</span><span>Sisa ${waktu(sisa)}</span>`; if (kepala.innerHTML !== t) kepala.innerHTML = t;
    if (sisa <= 0) return selesai();
    raf = requestAnimationFrame(detak);
  };
  raf = requestAnimationFrame(detak);
  return { akhiri: () => { beres = true; cancelAnimationFrame(raf); } };
}

// ---------------------------------------------------------------- rentang angka
// Angka muncul satu per satu, lalu diketik ulang. Dua kesempatan di setiap panjang; berhenti bila keduanya salah.
export function tesAngka(root, { balik = false, onSelesai }) {
  const r = acak(), catatan = []; let panjang = balik ? 2 : 3, ke = 0, gagal = 0, terbaik = 0, henti = false, deret = [], isi = '', bolehKetik = false, waktuTunda = 0;
  const kepala = el('div', { class: 'tes-kepala' }), layar = el('div', { class: 'angka-layar', 'aria-live': 'assertive' }), isian = el('div', { class: 'angka-isian', 'aria-live': 'polite' }), pesan = el('p', { class: 'umpan-baik', 'aria-live': 'polite' });
  const tombol = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => el('button', { type: 'button', onclick: () => ketik(n) }, String(n)));
  const hapus = el('button', { type: 'button', class: 'kecilkan', onclick: () => { isi = isi.slice(0, -1); tampil(); } }, 'Hapus'), nol = el('button', { type: 'button', onclick: () => ketik(0) }, '0'), kirim = el('button', { type: 'button', class: 'kecilkan', onclick: periksa }, 'Jawab');
  const akhir = el('button', { type: 'button', class: 'tombol tombol-kecil', onclick: () => tutup() }, 'Akhiri sekarang');
  root.replaceChildren(el('div', { class: 'tes-angka' }, kepala, layar, isian, el('div', { class: 'keypad' }, ...tombol, hapus, nol, kirim), pesan, el('div', { class: 'koran-bawah' }, akhir)));
  const tampil = () => { isian.textContent = bolehKetik ? (isi || (balik ? 'Ketik dari belakang' : 'Ketik angkanya')) : ' '; isian.classList.toggle('kosong', !isi); };
  function ketik(n) { if (!bolehKetik || isi.length >= 20) return; isi += n; getar(10); tampil(); if (isi.length === panjang) setTimeout(() => { if (bolehKetik && isi.length === panjang) periksa(); }, 220); }
  function babak() {
    if (henti) return;
    kepala.innerHTML = `<span>${panjang} angka, kesempatan ${ke + 1} dari 2</span><span>Terpanjang: ${terbaik || '-'}</span>`;
    deret = []; while (deret.length < panjang) { const x = r.int(0, 9); if (x !== deret[deret.length - 1]) deret.push(x); }
    isi = ''; bolehKetik = false; tampil(); let i = 0; layar.textContent = 'Siap';
    const maju = () => {
      if (henti) return;
      if (i < deret.length) { layar.textContent = String(deret[i++]); layar.classList.remove('muncul'); void layar.offsetWidth; layar.classList.add('muncul'); waktuTunda = setTimeout(() => { layar.textContent = ''; waktuTunda = setTimeout(maju, 220); }, 780); } else { layar.textContent = '?'; bolehKetik = true; tampil(); }
    };
    waktuTunda = setTimeout(maju, 900);
  }
  function periksa() {
    if (!bolehKetik || !isi) return;
    bolehKetik = false;
    const kunci = (balik ? deret.slice().reverse() : deret).join(''), ok = isi === kunci; catatan.push({ panjang, ok, deret: deret.join(' '), jawab: isi });
    pesan.textContent = ok ? 'Benar' : `Seharusnya ${kunci.split('').join(' ')}`; pesan.className = ok ? 'umpan-baik' : 'umpan'; getar(ok ? 20 : 60);
    if (ok) terbaik = Math.max(terbaik, panjang); else gagal++;
    ke++;
    if (ke === 2) { if (gagal === 2 || panjang >= 14) return void (waktuTunda = setTimeout(tutup, 1300)); ke = 0; gagal = 0; panjang++; }
    waktuTunda = setTimeout(babak, ok ? 900 : 1700);
  }
  const kunciTombol = (e) => { if (henti || !root.isConnected) return; if (/^[0-9]$/.test(e.key)) { e.preventDefault(); ketik(Number(e.key)); } else if (e.key === 'Backspace') { isi = isi.slice(0, -1); tampil(); } else if (e.key === 'Enter' && bolehKetik && isi && document.activeElement && document.activeElement.tagName !== 'BUTTON') periksa(); };
  document.addEventListener('keydown', kunciTombol);
  function tutup() { if (henti) return; henti = true; clearTimeout(waktuTunda); document.removeEventListener('keydown', kunciTombol); onSelesai({ terbaik, catatan, balik }); }
  babak();
  return { akhiri: tutup };
}
export function hasilAngka(wadah, { terbaik, catatan, balik }) {
  const benar = catatan.filter((c) => c.ok).length;
  wadah.replaceChildren(el('h2', { tabindex: '-1', id: 'judul-hasil' }, 'Hasil latihan'),
    el('dl', { class: 'ubin-hasil' }, el('div', {}, el('dt', {}, 'Rentang terpanjang'), el('dd', {}, String(terbaik)), el('p', {}, balik ? 'angka, diketik dari belakang' : 'angka, diketik berurutan')),
      el('div', {}, el('dt', {}, 'Deret benar'), el('dd', {}, `${benar}/${catatan.length}`), el('p', {}, 'dua kesempatan per panjang'))),
    el('p', {}, balik ? 'Mengingat dari belakang lebih sulit karena angkanya harus dibalik di kepala. Kebanyakan orang dewasa mencapai sekitar 4 sampai 5 angka.' : 'Kebanyakan orang dewasa mengingat sekitar 6 sampai 7 angka. Mengelompokkan angka dua-dua atau tiga-tiga biasanya menambah panjangnya.'),
    el('h3', {}, 'Catatan'), el('div', { class: 'tabel-wadah' }, el('table', { class: 'riwayat' }, el('thead', {}, el('tr', {}, el('th', {}, 'Panjang'), el('th', {}, 'Angka'), el('th', {}, 'Jawabanmu'), el('th', {}, ''))),
      el('tbody', {}, ...catatan.map((c) => el('tr', {}, el('td', {}, String(c.panjang)), el('td', {}, c.deret), el('td', {}, c.jawab.split('').join(' ')), el('td', {}, c.ok ? 'Benar' : 'Salah')))))));
  wadah.querySelector('#judul-hasil').focus();
  return { terbaik, benar };
}
