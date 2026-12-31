# Psikotesku

https://urusanku.id/psikotesku/

52 latihan psikotes kerja dan program latihan harian sampai hari tes: Kraepelin dan Pauli, deret angka, logika, tes gambar, IST, simulasi untuk operator pabrik, bank, kasir, admin, BUMN, dan Polri, sampai tes kepribadian. Soal dibuat acak setiap latihan; riwayat dan program disimpan di perangkat pengguna. Created by Rahmat Ridhatullah.

Situs statis untuk GitHub Pages, tanpa server dan tanpa iklan. Dukung lewat [Saweria](https://saweria.co/raditsalju).

## Membangun ulang

```
node _src/contoh.mjs       # contoh soal bergambar untuk halaman penjelasan
python3 _src/build.py     # halaman, sitemap, manifest, dan service worker
python3 _src/gambar.py    # ikon dan og.png (perlu Playwright)
```

- `assets/js/program.js`: mesin program latihan (tanpa tampilan); `tujuan.js`: daftar latihan tiap tujuan; `t-program.js`: tampilannya.
- `assets/js/koran.js`: tes Kraepelin dan Pauli; `analisis.js`: membaca hasilnya; `hasilkoran.js`: halaman hasilnya.
- `assets/js/simulasi.js`: simulasi beberapa bagian; `kerja.js`: soal kasir, arsip, Excel, dan bank; `situasi.js`, `situasi-kerja.js`: soal situasi.
- `assets/js/soal.js`: pembuat soal deret, hitungan, verbal, dan ketelitian.
- `assets/js/figur.js`, `ruang.js`: pembuat soal gambar dan ruang.
- `assets/js/kata.js`, `cerita.js`, `hafal.js`: soal kata, soal cerita, dan hafalan.
- `assets/js/kepribadian.js`: isi kuesioner; `kuesioner.js`: mesinnya.
- `assets/js/pilihan.js`: tes pilihan ganda berwaktu dan tes ketelitian.
- `_src/halaman_tes.py`, `halaman_tes2.py`, `halaman_tes3.py`: teks halaman tes.

Lisensi huruf ada di folder `LISENSI`.
