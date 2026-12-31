// Soal logika untuk psikotes kerja: silogisme, jika-maka, ingkaran, dan urutan.
// Semua soal dibuat dari pola yang kesimpulannya pasti, jadi kuncinya selalu tunggal.
// Setiap soal: { tanya, opsi: [5 pilihan], kunci: indeks, jelas }.

const KELOMPOK = ['guru', 'relawan', 'pelari', 'penulis', 'petani', 'pedagang', 'mahasiswa', 'pemain catur', 'anggota koperasi', 'penyanyi',
  'pelukis', 'perawat', 'pengendara motor', 'penggemar kopi', 'pegawai kantor', 'perenang', 'pendaki gunung', 'pemusik', 'nelayan', 'fotografer'];

// [P, bukan P, Q, bukan Q]
const SEBAB = [
  ['hujan turun', 'hujan tidak turun', 'jalan basah', 'jalan tidak basah'],
  ['Rani lulus ujian', 'Rani tidak lulus ujian', 'Rani mendapat hadiah', 'Rani tidak mendapat hadiah'],
  ['listrik padam', 'listrik tidak padam', 'mesin pabrik berhenti', 'mesin pabrik tidak berhenti'],
  ['harga cabai naik', 'harga cabai tidak naik', 'pedagang mengurangi stok', 'pedagang tidak mengurangi stok'],
  ['Budi berangkat pagi', 'Budi tidak berangkat pagi', 'Budi tiba tepat waktu', 'Budi tidak tiba tepat waktu'],
  ['laporan selesai hari ini', 'laporan tidak selesai hari ini', 'rapat diadakan besok', 'rapat tidak diadakan besok'],
  ['Sinta rajin berlatih', 'Sinta tidak rajin berlatih', 'Sinta menjadi juara', 'Sinta tidak menjadi juara'],
  ['jalan tol macet', 'jalan tol tidak macet', 'bus terlambat', 'bus tidak terlambat'],
  ['kantor libur', 'kantor tidak libur', 'pelayanan ditutup', 'pelayanan tidak ditutup'],
  ['tanaman disiram', 'tanaman tidak disiram', 'tanaman tumbuh subur', 'tanaman tidak tumbuh subur'],
];
// dua pilihan yang wajar dihubungkan dengan "atau" / "dan": [P, bukan P, Q, bukan Q]
const ATAU = [
  ['Rina pergi ke pasar', 'Rina tidak pergi ke pasar', 'Rina pergi ke bank', 'Rina tidak pergi ke bank'],
  ['rapat diadakan pagi', 'rapat tidak diadakan pagi', 'rapat diadakan sore', 'rapat tidak diadakan sore'],
  ['Dani naik bus', 'Dani tidak naik bus', 'Dani naik kereta', 'Dani tidak naik kereta'],
  ['kantor membuka lowongan admin', 'kantor tidak membuka lowongan admin', 'kantor membuka lowongan teknisi', 'kantor tidak membuka lowongan teknisi'],
  ['Toni membeli laptop', 'Toni tidak membeli laptop', 'Toni membeli ponsel', 'Toni tidak membeli ponsel'],
  ['Maya belajar bahasa Inggris', 'Maya tidak belajar bahasa Inggris', 'Maya belajar bahasa Jepang', 'Maya tidak belajar bahasa Jepang'],
];
// rantai tiga peristiwa untuk silogisme hipotetis: [P, bukan P, Q, R, bukan R]
const RANTAI = [
  ['ada hari libur', 'tidak ada hari libur', 'Dimas pulang kampung', 'Dimas bertemu orang tuanya', 'Dimas tidak bertemu orang tuanya'],
  ['harga BBM naik', 'harga BBM tidak naik', 'ongkos angkut naik', 'harga sayur naik', 'harga sayur tidak naik'],
  ['Andi lulus seleksi', 'Andi tidak lulus seleksi', 'Andi mengikuti pelatihan', 'Andi ditempatkan di cabang baru', 'Andi tidak ditempatkan di cabang baru'],
  ['sungai meluap', 'sungai tidak meluap', 'jalan desa tergenang', 'sekolah diliburkan', 'sekolah tidak diliburkan'],
  ['target penjualan tercapai', 'target penjualan tidak tercapai', 'karyawan mendapat bonus', 'karyawan berlibur bersama', 'karyawan tidak berlibur bersama'],
  ['server kantor rusak', 'server kantor tidak rusak', 'surel tidak terkirim', 'klien mengeluh', 'klien tidak mengeluh'],
];
// subjek jamak dan predikat untuk soal ingkaran: [subjek, predikat, predikat dalam bentuk ingkar]
const INGKAR = [
  ['peserta', 'hadir tepat waktu', 'tidak hadir tepat waktu'],
  ['pegawai', 'membawa kartu identitas', 'tidak membawa kartu identitas'],
  ['siswa', 'mengerjakan tugas', 'tidak mengerjakan tugas'],
  ['pelamar', 'lulus seleksi administrasi', 'tidak lulus seleksi administrasi'],
  ['tamu', 'memakai batik', 'tidak memakai batik'],
  ['pengendara', 'memakai helm', 'tidak memakai helm'],
];
const NAMA = ['Ani', 'Budi', 'Citra', 'Dodi', 'Eka', 'Fajar', 'Gita', 'Hadi', 'Indah', 'Joko', 'Kiki', 'Lina', 'Rudi', 'Sari', 'Tono', 'Wati'];
// [lebih (atas), lebih (bawah), paling atas, paling bawah, kata benda urutan]
const SIFAT = [
  ['lebih tinggi daripada', 'lebih pendek daripada', 'paling tinggi', 'paling pendek', 'tinggi badan'],
  ['lebih tua daripada', 'lebih muda daripada', 'paling tua', 'paling muda', 'usia'],
  ['lebih cepat daripada', 'lebih lambat daripada', 'paling cepat', 'paling lambat', 'kecepatan lari'],
  ['lebih berat daripada', 'lebih ringan daripada', 'paling berat', 'paling ringan', 'berat badan'],
  ['berdiri di depan', 'berdiri di belakang', 'paling depan', 'paling belakang', 'posisi dalam antrean'],
];

const besar = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const titik = (s) => besar(s) + '.';

function susun(r, benar, salah) {
  const opsi = r.kocok([benar, ...salah.slice(0, 4)]);
  return { opsi, kunci: opsi.indexOf(benar) };
}
function premis(daftar, tanya) {
  return `<span class="premis">${daftar.map((p) => `<span>${p}</span>`).join('')}</span>${tanya}`;
}
const SIMPUL = 'Kesimpulan yang tepat adalah ...';

// ---------------------------------------------------------------- silogisme
function silogisme(r) {
  const [a, b, c] = r.kocok(KELOMPOK).slice(0, 3);
  const pola = r.int(0, 4);
  if (pola === 0) {
    const p = [`Semua ${a} adalah ${b}.`, `Semua ${b} adalah ${c}.`];
    const x = susun(r, `Semua ${a} adalah ${c}.`, [`Semua ${c} adalah ${a}.`, `Tidak ada ${a} yang ${c}.`, `Sebagian ${a} bukan ${c}.`, `Semua ${c} adalah ${b}.`]);
    return { tanya: premis(r.kocok(p), SIMPUL), ...x, jelas: `Kelompok ${a} seluruhnya berada di dalam ${b}, dan ${b} seluruhnya berada di dalam ${c}. Jadi semua ${a} adalah ${c}. Sebaliknya belum tentu: tidak semua ${c} pasti ${a}.` };
  }
  if (pola === 1) {
    const p = [`Tidak ada ${b} yang ${c}.`, `Semua ${a} adalah ${b}.`];
    const x = susun(r, `Tidak ada ${a} yang ${c}.`, [`Semua ${a} adalah ${c}.`, `Sebagian ${a} adalah ${c}.`, `Semua ${c} adalah ${a}.`, `Semua ${c} adalah ${b}.`]);
    return { tanya: premis(r.kocok(p), SIMPUL), ...x, jelas: `Semua ${a} termasuk ${b}, sedangkan tidak satu pun ${b} yang ${c}. Karena itu tidak ada ${a} yang ${c}.` };
  }
  if (pola === 2) {
    const p = [`Semua ${b} adalah ${c}.`, `Sebagian ${a} adalah ${b}.`];
    const x = susun(r, `Sebagian ${a} adalah ${c}.`, [`Semua ${a} adalah ${c}.`, `Tidak ada ${a} yang ${c}.`, `Semua ${c} adalah ${a}.`, `Sebagian ${a} bukan ${c}.`]);
    return { tanya: premis(r.kocok(p), SIMPUL), ...x, jelas: `${besar(a)} yang termasuk ${b} pasti juga ${c}, karena semua ${b} adalah ${c}. Jadi sebagian ${a} adalah ${c}. Tentang ${a} yang lain tidak ada keterangan, maka "semua" atau "sebagian bukan" tidak bisa disimpulkan.` };
  }
  if (pola === 3) {
    const p = [`Tidak ada ${b} yang ${c}.`, `Sebagian ${a} adalah ${b}.`];
    const x = susun(r, `Sebagian ${a} bukan ${c}.`, [`Tidak ada ${a} yang ${c}.`, `Semua ${a} adalah ${c}.`, `Sebagian ${c} adalah ${b}.`, `Semua ${a} adalah ${b}.`]);
    return { tanya: premis(r.kocok(p), SIMPUL), ...x, jelas: `${besar(a)} yang termasuk ${b} pasti bukan ${c}. Jadi sebagian ${a} bukan ${c}. Tentang ${a} yang lain tidak ada keterangan, maka "tidak ada ${a} yang ${c}" belum bisa dipastikan.` };
  }
  const p = [`Semua ${a} adalah ${b}.`, `Semua ${c} adalah ${b}.`];
  const tak = `Tidak ada kesimpulan pasti tentang hubungan ${a} dan ${c}.`;
  const x = susun(r, tak, [`Semua ${a} adalah ${c}.`, `Sebagian ${a} adalah ${c}.`, `Tidak ada ${a} yang ${c}.`, `Semua ${c} adalah ${a}.`]);
  return { tanya: premis(r.kocok(p), SIMPUL), ...x, jelas: `${besar(a)} dan ${c} sama-sama termasuk ${b}, tetapi keduanya bisa saja bertumpang tindih atau terpisah sama sekali. Karena itu tidak ada kesimpulan pasti tentang ${a} dan ${c}.` };
}

// ---------------------------------------------------------------- jika-maka, atau, dan ingkaran
function implikasi(r) {
  const pola = r.int(0, 7);
  if (pola === 6) return ingkaranKuantor(r);
  if (pola === 4) {
    const [p, np, q, rr, nr] = r.pilih(RANTAI);
    const prem = [`Jika ${p}, maka ${q}.`, `Jika ${q}, maka ${rr}.`];
    const x = susun(r, `Jika ${p}, maka ${rr}.`, [`Jika ${rr}, maka ${p}.`, `Jika ${np}, maka ${nr}.`, `Jika ${p}, maka ${nr}.`, titik(rr)]);
    return { tanya: premis(prem, SIMPUL), ...x, jelas: `Rantai jika-maka: dari "${p}" pasti "${q}", dan dari "${q}" pasti "${rr}". Jadi jika ${p}, maka ${rr}. Kebalikannya (jika ${rr}, maka ${p}) tidak bisa disimpulkan.` };
  }
  const [p, np, q, nq] = r.pilih(SEBAB);
  if (pola === 0) {
    const x = susun(r, titik(q), [titik(nq), titik(np), 'Tidak dapat disimpulkan.', `Jika ${q}, maka ${p}.`]);
    return { tanya: premis([`Jika ${p}, maka ${q}.`, titik(p)], SIMPUL), ...x, jelas: `Syaratnya (${p}) terpenuhi, maka akibatnya pasti terjadi: ${q}. Pola ini disebut modus ponens.` };
  }
  if (pola === 1) {
    const x = susun(r, titik(np), [titik(p), titik(q), 'Tidak dapat disimpulkan.', `Jika ${np}, maka ${nq}.`]);
    return { tanya: premis([`Jika ${p}, maka ${q}.`, titik(nq)], SIMPUL), ...x, jelas: `Seandainya ${p}, pasti ${q}. Kenyataannya ${nq}, jadi ${np}. Pola ini disebut modus tollens.` };
  }
  if (pola === 2) {
    const belum = `Belum tentu ${p}.`;
    const x = susun(r, belum, [titik(p), titik(np), titik(nq), `Jika ${q}, maka ${p}.`]);
    return { tanya: premis([`Jika ${p}, maka ${q}.`, titik(q)], SIMPUL), ...x, jelas: `"${besar(q)}" bisa terjadi karena sebab lain, jadi dari situ belum tentu ${p}. Ini jebakan yang sering muncul: membalik arah jika-maka tidak sah.` };
  }
  if (pola === 3) {
    const [p, np, q, nq] = r.pilih(ATAU);
    const x = susun(r, titik(q), [titik(nq), titik(p), `${besar(p)} dan ${q}.`, 'Tidak dapat disimpulkan.']);
    return { tanya: premis([`${besar(p)} atau ${q}.`, titik(np)], SIMPUL), ...x, jelas: `Paling tidak satu dari dua kemungkinan itu terjadi. Karena ${np}, yang terjadi adalah ${q}.` };
  }
  if (pola === 5) {
    const x = susun(r, `Jika ${nq}, maka ${np}.`, [`Jika ${q}, maka ${p}.`, `Jika ${np}, maka ${nq}.`, `${besar(p)} dan ${nq}.`, `Jika ${nq}, maka ${p}.`]);
    return { tanya: `Pernyataan yang setara dengan "Jika ${p}, maka ${q}" adalah ...`, ...x, jelas: `Jika-maka setara dengan kontraposisinya: tukar urutan dan ingkarkan keduanya. Jadi "Jika ${nq}, maka ${np}." Membalik saja atau mengingkarkan saja tidak setara.` };
  }
  if (pola === 7 && r() < 0.5) {
    const x = susun(r, `${besar(p)} dan ${nq}.`, [`Jika ${p}, maka ${nq}.`, `${besar(np)} dan ${q}.`, `Jika ${np}, maka ${nq}.`, `${besar(np)} atau ${q}.`]);
    return { tanya: `Ingkaran dari pernyataan "Jika ${p}, maka ${q}" adalah ...`, ...x, jelas: `Pernyataan jika-maka hanya salah bila syaratnya terjadi tetapi akibatnya tidak. Jadi ingkarannya: ${p} dan ${nq}.` };
  }
  const [a, na, b, nb] = r.pilih(ATAU);
  const x = susun(r, `${besar(na)} atau ${nb}.`, [`${besar(na)} dan ${nb}.`, `${besar(a)} atau ${b}.`, `${besar(na)} dan ${b}.`, `Jika ${a}, maka ${b}.`]);
  return { tanya: `Ingkaran dari pernyataan "${besar(a)} dan ${b}" adalah ...`, ...x, jelas: `Ingkaran "dan" menjadi "atau", dengan kedua bagian diingkarkan: ${na} atau ${nb}.` };
}
function ingkaranKuantor(r) {
  const [s, pr, npr] = r.pilih(INGKAR);
  if (r() < 0.5) {
    const x = susun(r, `Ada ${s} yang ${npr}.`, [`Semua ${s} ${npr}.`, `Tidak ada ${s} yang ${pr}.`, `Ada ${s} yang ${pr}.`, `Sebagian besar ${s} ${npr}.`]);
    return { tanya: `Ingkaran dari pernyataan "Semua ${s} ${pr}" adalah ...`, ...x, jelas: `Untuk membantah "semua", cukup ada satu yang tidak. Jadi ingkarannya: ada ${s} yang ${npr}.` };
  }
  const x = susun(r, `Semua ${s} ${npr}.`, [`Ada ${s} yang ${npr}.`, `Semua ${s} ${pr}.`, `Ada ${s} yang ${pr}.`, `Tidak semua ${s} ${pr}.`]);
  return { tanya: `Ingkaran dari pernyataan "Ada ${s} yang ${pr}" adalah ...`, ...x, jelas: `Lawan dari "ada yang" adalah "tidak ada satu pun", artinya semua ${s} ${npr}.` };
}

// ---------------------------------------------------------------- urutan (penalaran analitis)
function urutan(r) {
  const n = r.int(4, 5);
  const orang = r.kocok(NAMA).slice(0, n); // indeks 0 = paling atas
  const [lebihA, lebihB, palingA, palingB, benda] = r.pilih(SIFAT);
  const kalimat = [];
  for (let i = 0; i < n - 1; i++) {
    kalimat.push(r() < 0.5 ? `${orang[i]} ${lebihA} ${orang[i + 1]}.` : `${orang[i + 1]} ${lebihB} ${orang[i]}.`);
  }
  const jenis = r.int(0, 2);
  let tanya, benar;
  if (jenis === 0) { tanya = `Siapa yang ${palingA}?`; benar = orang[0]; }
  else if (jenis === 1) { tanya = `Siapa yang ${palingB}?`; benar = orang[n - 1]; }
  else { tanya = `Siapa yang berada di urutan kedua dari yang ${palingA}?`; benar = orang[1]; }
  const calon = orang.filter((x) => x !== benar);
  const salah = n === 5 ? calon : [...calon, 'Tidak dapat ditentukan.'];
  const x = susun(r, benar, salah);
  return { tanya: premis(r.kocok(kalimat), tanya), ...x, jelas: `Susun dari yang ${palingA}: ${orang.join(', ')}. Jadi jawabannya ${benar}. Tulis urutannya di kertas buram agar tidak tertukar.` };
}

export const JENIS_LOGIKA = { silogisme, implikasi, urutan };
export function soalLogika(r, mode = 'campuran') {
  const m = JENIS_LOGIKA[mode] ? mode : r.pilih(['silogisme', 'silogisme', 'implikasi', 'implikasi', 'urutan']);
  return Object.assign(JENIS_LOGIKA[m](r), { jenis: { silogisme: 'Silogisme', implikasi: 'Jika-maka dan ingkaran', urutan: 'Urutan dan posisi' }[m] });
}
