# Psikotesku

https://rahmat24434.github.io/psikotesku/

Latihan psikotes kerja: simulasi tes Kraepelin dan Pauli dengan grafik hasil kerja, deret angka, hitungan cepat, tes verbal (sinonim, antonim, analogi), dan tes ketelitian. Soal dibuat acak setiap latihan; riwayat disimpan di perangkat pengguna.

Situs statis untuk GitHub Pages, tanpa server dan tanpa iklan. Dukung lewat [Saweria](https://saweria.co/raditsalju).

## Membangun ulang

```
python3 _src/build.py     # halaman, sitemap, manifest, dan service worker
python3 _src/gambar.py    # ikon dan og.png (perlu Playwright)
```

- `assets/js/koran.js`: tes Kraepelin dan Pauli.
- `assets/js/soal.js`: pembuat soal deret, hitungan, verbal, dan ketelitian.
- `assets/js/pilihan.js`: tes pilihan ganda berwaktu dan tes ketelitian.

Lisensi huruf ada di folder `LISENSI`.
