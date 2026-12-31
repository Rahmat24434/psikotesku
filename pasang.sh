#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '80cfca170f521288ba7353c82a6c535ebd7811e2fe190ade4a141279fd565b14  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
rm -f 'LISENSI/OFL-Atkinson-Hyperlegible.txt'
rm -f 'assets/fonts/atkinson-hyperlegible-latin-400-normal.woff2'
rm -f 'assets/fonts/atkinson-hyperlegible-latin-700-normal.woff2'
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Program latihan harian, simulasi sesuai tujuan, hasil yang lebih berguna, tampilan baru'
git push
