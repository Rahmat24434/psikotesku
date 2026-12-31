// Tujuan tes dan daftar latihan yang dipakai program latihan, halaman hasil, dan beranda. Hanya data, tanpa tampilan.
// p: [setelan halaman, lama dalam menit, keterangan singkat], dari yang paling pendek.
const x = (tes, slug, nama, ...p) => ({ tes, slug, nama, p });
const soal = (tes, slug, nama, ...d) => x(tes, slug, nama, ...d.map(([n, m]) => [`paket=${n}x${m}`, m, `${n} soal`]));
export const LATIHAN = {
  deret: soal('deret', 'deret-angka/', 'Deret angka', [10, 5], [20, 10]),
  hitungan: soal('hitungan', 'hitungan-cepat/', 'Hitungan cepat', [15, 5], [30, 10]),
  cerita: soal('cerita', 'soal-cerita/', 'Soal cerita dan tabel', [10, 8], [20, 16]),
  verbal: soal('verbal', 'tes-verbal/', 'Tes verbal', [15, 6], [30, 12]),
  logika: soal('logika', 'tes-logika/', 'Soal logika', [10, 6], [20, 12]),
  gambar: soal('gambar', 'tes-gambar/', 'Tes gambar', [6, 3], [12, 6], [24, 12]),
  ruang: soal('ruang', 'tes-spasial/', 'Tes spasial', [10, 6], [20, 12]),
  mekanik: soal('mekanik', 'tes-mekanik/', 'Tes mekanik', [10, 6], [20, 12]),
  kasir: soal('kasir', 'soal-hitungan-kasir/', 'Hitungan kasir', [10, 6], [20, 12]),
  arsip: soal('arsip', 'tes-mengarsip/', 'Tes mengarsip', [10, 6], [20, 12]),
  excel: soal('excel', 'soal-excel/', 'Soal Excel', [10, 6], [20, 12]),
  hitungbank: soal('hitungbank', 'soal-hitungan-bank/', 'Hitungan bank', [10, 7], [20, 14]),
  ketelitian: x('ketelitian', 'tes-ketelitian/', 'Tes ketelitian', ['menit=1', 1, 'sama atau beda'], ['menit=3', 3, 'sama atau beda'], ['menit=5', 5, 'sama atau beda']),
  hafalan: x('hafalan', 'tes-hafalan/', 'Tes hafalan', ['macam=kata-12', 4.5, '12 kata'], ['macam=kata-20', 9, '20 kata']),
  kode: x('kode', 'tes-kode-simbol/', 'Tes kode simbol', ['lama=120', 2, '120 detik']),
  inputdata: x('inputdata', 'tes-input-data/', 'Tes input data', ['menit=2', 2, 'salin data'], ['menit=5', 5, 'salin data']),
  pauli: x('pauli', 'tes-pauli/', 'Tes Pauli', ['durasi=5x30', 5, 'garis tiap 30 detik'], ['durasi=15x90', 15, 'garis tiap 1,5 menit']),
  kecermatan: x('kecermatan', 'tes-kecermatan/', 'Tes kecermatan', ['kolom=3x60', 3, '3 kolom'], ['kolom=5x60', 5, '5 kolom'], ['kolom=10x60', 10, '10 kolom']),
  akhlak: x('akhlak', 'tes-akhlak-bumn/', 'Situasi AKHLAK', ['jenis-sim=bumn-harian', 6, '10 situasi'], ['jenis-sim=bumn-situasi', 15, '25 situasi']),
  sitpabrik: x('pabrik', 'psikotes-operator-pabrik/', 'Situasi di pabrik', ['jenis-sim=pabrik-situasi', 5, '8 situasi']),
  sitbank: x('bank', 'psikotes-bank/', 'Situasi di bank', ['jenis-sim=bank-situasi', 5, '8 situasi']),
  sitritel: x('ritel', 'psikotes-kasir-pramuniaga/', 'Situasi di toko', ['jenis-sim=ritel-situasi', 5, '8 situasi']),
  sitadmin: x('admin', 'psikotes-admin/', 'Situasi di kantor', ['jenis-sim=admin-situasi', 5, '8 situasi']),
};

// sim: [setelan, lama] untuk simulasi pendek dan penuh di halaman slug
export const TUJUAN = {
  pabrik: { nama: 'Operator pabrik', sebut: 'operator pabrik', ket: 'Kraepelin, hitungan, ketelitian, mekanik', slug: 'psikotes-operator-pabrik/', sim: [['pabrik-singkat', 14], ['pabrik-lengkap', 41]], inti: 'kraepelin', fokus: ['hitungan', 'ketelitian', 'deret', 'mekanik', 'sitpabrik', 'gambar'] },
  bank: { nama: 'Bank', sebut: 'bank', ket: 'Verbal, hitungan bank, logika, Kraepelin', slug: 'psikotes-bank/', sim: [['bank-singkat', 17], ['bank-lengkap', 47]], inti: 'kraepelin', fokus: ['hitungbank', 'verbal', 'logika', 'ketelitian', 'sitbank', 'deret'] },
  ritel: { nama: 'Kasir dan pramuniaga', sebut: 'kasir dan pramuniaga', ket: 'Hitungan kasir, logika, Pauli, melayani', slug: 'psikotes-kasir-pramuniaga/', sim: [['ritel-singkat', 13], ['ritel-lengkap', 35]], inti: 'kraepelin', fokus: ['kasir', 'logika', 'sitritel', 'ketelitian', 'pauli', 'hitungan'] },
  admin: { nama: 'Staf admin', sebut: 'staf admin', ket: 'Ketelitian, arsip, Excel, input data', slug: 'psikotes-admin/', sim: [['admin-singkat', 15], ['admin-lengkap', 41]], inti: 'kraepelin', fokus: ['arsip', 'ketelitian', 'excel', 'inputdata', 'verbal', 'sitadmin', 'hitungan'] },
  bumn: { nama: 'BUMN', sebut: 'BUMN', ket: 'TKD, AKHLAK, learning agility', slug: 'tes-akhlak-bumn/', sim: [['bumn-singkat', 16], ['bumn-lengkap', 41]], inti: null, fokus: ['akhlak', 'verbal', 'deret', 'logika', 'cerita', 'gambar'] },
  polri: { nama: 'Polri dan TNI', sebut: 'Polri dan TNI', ket: 'Kecermatan, verbal, hitungan, logika', slug: 'psikotes-polri/', sim: [['polri-singkat', 17], ['polri-lengkap', 38]], inti: 'kecermatan', fokus: ['verbal', 'hitungan', 'deret', 'logika', 'gambar'] },
  umum: { nama: 'Perusahaan lain', sebut: 'psikotes', ket: 'Campuran yang paling sering keluar', slug: 'simulasi-psikotes/', sim: [['singkat', 13], ['lengkap', 37]], inti: 'kraepelin', fokus: ['deret', 'hitungan', 'verbal', 'logika', 'gambar', 'ketelitian', 'ruang', 'hafalan'] },
};
