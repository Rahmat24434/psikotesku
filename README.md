# Psikotesku

https://urusanku.id/psikotesku/

27 latihan psikotes kerja: Kraepelin dan Pauli dengan grafik hasil kerja, tes gambar, spasial, IST, deret angka, soal cerita, verbal, logika, hafalan, konsentrasi, menggambar, dan tes kepribadian. Soal dibuat acak setiap latihan; riwayat disimpan di perangkat pengguna. Created by Rahmat Ridhatullah.

Situs statis untuk GitHub Pages, tanpa server dan tanpa iklan. Dukung lewat [Saweria](https://saweria.co/raditsalju).

## Membangun ulang

```
node _src/contoh.mjs       # contoh soal bergambar untuk halaman penjelasan
python3 _src/build.py     # halaman, sitemap, manifest, dan service worker
python3 _src/gambar.py    # ikon dan og.png (perlu Playwright)
```

- `assets/js/koran.js`: tes Kraepelin dan Pauli.
- `assets/js/soal.js`: pembuat soal deret, hitungan, verbal, dan ketelitian.
- `assets/js/figur.js`, `ruang.js`: pembuat soal gambar dan ruang.
- `assets/js/kata.js`, `cerita.js`, `hafal.js`: soal kata, soal cerita, dan hafalan.
- `assets/js/kepribadian.js`: isi kuesioner; `kuesioner.js`: mesinnya.
- `assets/js/pilihan.js`: tes pilihan ganda berwaktu dan tes ketelitian.
- `_src/halaman_tes.py`: teks halaman tes tambahan.

Lisensi huruf ada di folder `LISENSI`.
