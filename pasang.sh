#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'aa3bc6603c63591f86b025b0ce0aed9918555ade9d7564861cbce2e4f70a105b  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
rm -f '_src/__pycache__/halaman_tes.cpython-313.pyc'
rm -f '_src/__pycache__/halaman_tes2.cpython-313.pyc'
rm -f '_src/__pycache__/halaman_tes3.cpython-313.pyc'
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Latihan sekelas: satu kelas mulai serentak dari HP masing-masing'
git push
