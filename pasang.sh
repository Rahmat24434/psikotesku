#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '959d2358a8424d82a8ce7ef4441bc1836edc85c4729e6b40f35c88a8d2322027  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm '17 tes baru: kecermatan, Army Alpha, CFIT, TPA, AKHLAK BUMN, Polri, SIM, mekanik, enneagram, dan lainnya'
git push
