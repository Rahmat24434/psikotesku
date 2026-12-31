// Soal penalaran mekanik: gir, sabuk, katrol, tuas, hidrolik, dan konsep benda sehari-hari. Gambarnya dibuat dari angka soal.
const f = (n) => Math.round(n * 10) / 10;
const kocokOpsi = (r, benar, lain) => { const o = r.kocok([benar, ...lain]); return { opsi: o, kunci: o.indexOf(benar) }; };
const soal = (tanya, o, jelas, jenis) => ({ tanya, ...o, jelas, jenis });
const kanvas = (w, h, isi) => `<svg class="mek" viewBox="0 0 ${w} ${h}" role="img" aria-hidden="true">${isi}</svg>`;
const teks = (x, y, t, u = 13, a = 'middle') => `<text x="${f(x)}" y="${f(y)}" font-size="${u}" text-anchor="${a}">${t}</text>`;
const panah = (cx, cy, R, cw) => { // busur berpanah penunjuk arah putar
  const a0 = cw ? -140 : -40, a1 = cw ? -40 : -140, p = (a) => [cx + R * Math.cos(a * Math.PI / 180), cy + R * Math.sin(a * Math.PI / 180)], [x0, y0] = p(a0), [x1, y1] = p(a1), t = (a1 + (cw ? 90 : -90)) * Math.PI / 180, s = 8;
  return `<path class="arah" d="M${f(x0)} ${f(y0)}A${R} ${R} 0 0 ${cw ? 1 : 0} ${f(x1)} ${f(y1)}"/><path class="arah-kepala" d="M${f(x1 + s * Math.cos(t))} ${f(y1 + s * Math.sin(t))}L${f(x1 + s * 0.8 * Math.cos(t + 2.2))} ${f(y1 + s * 0.8 * Math.sin(t + 2.2))}L${f(x1 + s * 0.8 * Math.cos(t - 2.2))} ${f(y1 + s * 0.8 * Math.sin(t - 2.2))}z"/>`;
};
const gir = (cx, cy, R, huruf, n = Math.round(R * 0.7), putar = 0) => {
  let d = ''; for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI + putar, w = Math.PI / n, q = (rr, aa) => `${f(cx + rr * Math.cos(aa))} ${f(cy + rr * Math.sin(aa))}`; d += `${i ? 'L' : 'M'}${q(R - 3, a - w * 0.55)}L${q(R + 3.5, a - w * 0.32)}L${q(R + 3.5, a + w * 0.32)}L${q(R - 3, a + w * 0.55)}`; }
  return `<path class="gir" d="${d}z"/><circle class="as" cx="${f(cx)}" cy="${f(cy)}" r="3"/>${teks(cx, cy + Math.max(R * 0.55, 15), huruf, 14)}`;
};
const ARAH = ['Searah jarum jam', 'Berlawanan arah jarum jam'];
const HURUF = 'ABCDEFG';
const rp = (n) => { const [a, b] = String(f(n)).split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (b ? ',' + b : ''); };

const P = {
  gir(r) {
    const n = r.int(3, 6), cw = r() < 0.5, R = Array.from({ length: n }, () => r.pilih([20, 26, 32])); let x = 0, s = '', W = 0; const cx = R.map((q, i) => { x += i ? R[i - 1] + q + 1 : q + 12; return x; }); W = x + R[n - 1] + 12;
    R.forEach((q, i) => { s += gir(cx[i], 62, q, HURUF[i], Math.round(q * 0.62), i % 2 ? Math.PI / Math.round(q * 0.62) : 0); }); s += panah(cx[0], 62, R[0] + 12, cw);
    const k = r() < 0.6 ? n - 1 : r.int(1, n - 1), jk = (k % 2 === 0) === cw ? 0 : 1;
    return soal(`${kanvas(W, 112, s)}<span class="fig-teks">Gir A berputar ${ARAH[cw ? 0 : 1].toLowerCase()}. Ke arah mana gir ${HURUF[k]} berputar?</span>`, { opsi: [...ARAH, 'Tidak berputar'], kunci: jk }, `Dua gir yang bersentuhan selalu berputar berlawanan arah. Gir ${HURUF[k]} adalah gir ke-${k + 1}, jadi arahnya ${k % 2 ? 'berlawanan dengan' : 'sama dengan'} gir A: ${ARAH[jk].toLowerCase()}.`, 'gir');
  },
  girtutup(r) {
    const s = gir(70, 86, 28, 'A', 17) + gir(128, 86, 28, 'B', 17, Math.PI / 17) + gir(99, 36, 28, 'C', 17, 0.09);
    return soal(`${kanvas(200, 124, s)}<span class="fig-teks">Ketiga gir saling bersentuhan. Apa yang terjadi bila gir A diputar?</span>`, kocokOpsi(r, 'Ketiga gir terkunci dan tidak bisa berputar', ['Gir B dan C berputar searah gir A', 'Hanya gir B yang berputar', 'Gir C berputar dua kali lebih cepat', 'Gir B dan C berputar berlawanan arah dengan gir A']), 'Gir B dan C sama-sama harus berlawanan arah dengan A, padahal B dan C juga saling bersentuhan sehingga keduanya harus berlawanan. Itu tidak mungkin, jadi susunannya terkunci. Rangkaian tertutup hanya bisa berputar bila jumlah girnya genap.', 'gir');
  },
  girlaju(r) {
    const k = r.pilih([2, 3, 4]), kecil = r.pilih([10, 12, 15, 20]), besar = kecil * k, rpmB = r.pilih([30, 40, 60, 90]), balik = r() < 0.5, dariBesar = !balik, rA = dariBesar ? rpmB : rpmB * k, hasil = dariBesar ? rpmB * k : rpmB, gA = dariBesar ? besar : kecil, gB = dariBesar ? kecil : besar;
    const RA = dariBesar ? 40 : 22, RB = dariBesar ? 22 : 40, s = gir(56, 56, RA, 'A') + gir(56 + RA + RB + 1, 56, RB, 'B', undefined, 0.15);
    const lain = [...new Set([rA, rA + gA - gB, hasil * 2, hasil / 2, rA / k === hasil ? rA * k : rA / k, hasil + 10])].filter((x) => x > 0 && x !== hasil).slice(0, 4);
    return soal(`${kanvas(190, 112, s)}<span class="fig-teks">Gir A bergigi ${gA} dan berputar ${rA} kali per menit. Gir B bergigi ${gB}. Berapa kali gir B berputar per menit?</span>`, kocokOpsi(r, `${rp(hasil)} kali`, lain.map((x) => `${rp(x)} kali`)), `Jumlah gigi yang lewat sama banyak: ${gA} × ${rA} = ${rp(gA * rA)} gigi per menit. Gir B berputar ${rp(gA * rA)} ÷ ${gB} = ${rp(hasil)} kali.`, 'gir');
  },
  sabuk(r) {
    const n = r.int(2, 4), cw = r() < 0.5, silang = Array.from({ length: n - 1 }, () => r() < 0.45), R = 24, cx = Array.from({ length: n }, (_, i) => 36 + i * 84); let s = '', arah = cw;
    silang.forEach((x, i) => { const a = cx[i], b = cx[i + 1], y = 56 + (i % 2 ? 5 : 0) * 0; s += x ? `<path class="sabuk" d="M${a} ${y - R}L${b} ${y + R}M${a} ${y + R}L${b} ${y - R}"/>` : `<path class="sabuk" d="M${a} ${y - R}H${b}M${a} ${y + R}H${b}"/>`; if (x) arah = !arah; });
    cx.forEach((x, i) => { s += `<circle class="roda" cx="${x}" cy="56" r="${R}"/><circle class="as" cx="${x}" cy="56" r="3"/>${teks(x, 72, HURUF[i], 14)}`; }); s += panah(cx[0], 56, R + 9, cw);
    const j = arah ? 0 : 1, ns = silang.filter(Boolean).length;
    return soal(`${kanvas(cx[n - 1] + 36, 104, s)}<span class="fig-teks">Roda A berputar ${ARAH[cw ? 0 : 1].toLowerCase()}. Ke arah mana roda ${HURUF[n - 1]} berputar?</span>`, { opsi: [...ARAH, 'Tidak berputar'], kunci: j }, `Sabuk lurus membuat dua roda berputar searah, sabuk bersilang membalik arahnya. ${ns ? `Di sini ada ${ns} sabuk bersilang` : 'Di sini tidak ada sabuk bersilang'}, jadi arah roda ${HURUF[n - 1]} ${ns % 2 ? 'berlawanan dengan' : 'sama dengan'} roda A.`, 'sabuk');
  },
  tuas(r) {
    for (;;) {
      const a = r.int(1, 5), b = r.int(1, 5), m = r.int(2, 12) * 5, x = (m * a) / b; if (a === b || !Number.isInteger(x) || x > 120) continue; const p = 150, sk = 24, s = `<path class="papan" d="M12 50H288"/><path class="tumpu" d="M${p} 52l-14 26h28z"/>` + `<rect class="beban" x="${p - a * sk - 15}" y="22" width="30" height="27"/>` + `<rect class="beban kosong" x="${p + b * sk - 15}" y="22" width="30" height="27"/>` + teks(p - a * sk, 40, m + '', 12) + teks(p + b * sk, 40, '?', 14) + teks(p - (a * sk) / 2, 68, `${a} m`, 12) + teks(p + (b * sk) / 2 + 6, 68, `${b} m`, 12);
      const lain = [...new Set([m, m + a - b, (m * b) / a, x + 5, x * 2, x - 5])].filter((v) => v > 0 && v !== x && Number.isInteger(f(v) * 10)).slice(0, 4); if (lain.length < 4) continue;
      return soal(`${kanvas(300, 84, s)}<span class="fig-teks">Beban ${m} kg berada ${a} meter di kiri titik tumpu. Berapa beban ${b} meter di kanan supaya papan seimbang?</span>`, kocokOpsi(r, `${rp(x)} kg`, lain.map((v) => `${rp(v)} kg`)), `Papan seimbang bila beban × jarak di kedua sisi sama: ${m} × ${a} = ${m * a}. Di kanan ${m * a} ÷ ${b} = ${rp(x)} kg.`, 'tuas');
    }
  },
  jungkit(r) {
    const A = [r.int(2, 8) * 5, r.int(1, 5)], B = [r.int(2, 8) * 5, r.int(1, 5)], mA = A[0] * A[1], mB = B[0] * B[1], p = 150, sk = 24, s = `<path class="papan" d="M12 50H288"/><path class="tumpu" d="M${p} 52l-14 26h28z"/><rect class="beban" x="${p - A[1] * sk - 15}" y="22" width="30" height="27"/><rect class="beban" x="${p + B[1] * sk - 15}" y="22" width="30" height="27"/>${teks(p - A[1] * sk, 40, A[0], 12)}${teks(p + B[1] * sk, 40, B[0], 12)}${teks(p - (A[1] * sk) / 2, 68, `${A[1]} m`, 12)}${teks(p + (B[1] * sk) / 2 + 6, 68, `${B[1]} m`, 12)}`;
    const j = mA > mB ? 0 : mA < mB ? 1 : 2;
    return soal(`${kanvas(300, 84, s)}<span class="fig-teks">Beban kiri ${A[0]} kg pada jarak ${A[1]} m, beban kanan ${B[0]} kg pada jarak ${B[1]} m. Apa yang terjadi saat papan dilepas?</span>`, { opsi: ['Sisi kiri turun', 'Sisi kanan turun', 'Papan seimbang'], kunci: j }, `Bandingkan beban × jarak. Kiri ${A[0]} × ${A[1]} = ${mA}, kanan ${B[0]} × ${B[1]} = ${mB}. ${j === 2 ? 'Keduanya sama, jadi papan seimbang.' : `Yang lebih besar turun, yaitu sisi ${j ? 'kanan' : 'kiri'}.`}`, 'tuas');
  },
  katrol(r) {
    const n = r.pilih([1, 2, 2, 3, 4]), W = n === 3 ? r.pilih([30, 60, 90, 120]) : r.pilih([40, 60, 80, 100, 120]), h = W / n; let s = '<path class="langit" d="M20 10H180"/>', tanya, bahas;
    if (n === 1) { s += `<path class="tali" d="M100 10V30M84 44V96M116 44V88"/><circle class="roda" cx="100" cy="44" r="16"/><circle class="as" cx="100" cy="44" r="3"/><rect class="beban" x="66" y="96" width="36" height="24"/>${teks(84, 112, W + ' kg', 11)}${teks(128, 88, 'tarik', 11, 'start')}`; bahas = `Katrol tetap hanya mengubah arah tarikan. Gaya yang dibutuhkan sama dengan berat beban, ${W} kg.`; }
    else { const k = n; for (let i = 0; i < k; i++) s += `<path class="tali" d="M${74 + i * (52 / (k - 1))} 28V72"/>`; s += `<rect class="roda" x="62" y="14" width="76" height="16" rx="8"/><rect class="roda" x="62" y="70" width="76" height="16" rx="8"/><path class="tali" d="M100 86V96M138 22h22V92"/><rect class="beban" x="80" y="96" width="40" height="24"/>${teks(100, 112, W + ' kg', 11)}${teks(160, 106, 'tarik', 11)}`; bahas = `Beban ditahan ${k} utas tali, jadi berat ${W} kg terbagi ${k}: ${W} ÷ ${k} = ${rp(h)} kg. Sebagai gantinya, tali harus ditarik ${k} kali lebih panjang.`; }
    tanya = `${n === 1 ? 'Beban digantung pada satu katrol tetap.' : `Beban digantung pada ${n} utas tali penahan.`} Berapa gaya tarik yang dibutuhkan bila gesekan diabaikan?`;
    const lain = [...new Set([W, W / 2, W * 2, W / 3, W / 4, W + 10, W / 5])].filter((v) => v !== h && Number.isInteger(v * 10)).slice(0, 4);
    return soal(`${kanvas(200, 126, s)}<span class="fig-teks">${tanya}</span>`, kocokOpsi(r, `${rp(h)} kg`, lain.map((v) => `${rp(v)} kg`)), bahas, 'katrol');
  },
  pikul(r) {
    for (;;) {
      const L = r.pilih([2, 3, 4, 5]), a = r.int(1, L - 1), W = r.pilih([20, 30, 40, 50, 60, 80]), A = (W * (L - a)) / L, B = W - A; if (!Number.isInteger(A) || A === B) continue; const x0 = 40, x1 = 260, x = x0 + ((x1 - x0) * a) / L, s = `<path class="papan" d="M${x0 - 14} 34H${x1 + 14}"/><path class="tumpu" d="M${x0} 36l-10 40h20zM${x1} 36l-10 40h20z"/><path class="tali" d="M${f(x)} 36V52"/><rect class="beban" x="${f(x - 18)}" y="52" width="36" height="24"/>${teks(x, 68, W + ' kg', 11)}${teks(x0, 92, 'A', 14)}${teks(x1, 92, 'B', 14)}${teks((x0 + x) / 2, 28, `${a} m`, 12)}${teks((x + x1) / 2, 28, `${L - a} m`, 12)}`;
      const tA = r() < 0.5, h = tA ? A : B, lain = [...new Set([tA ? B : A, W / 2, W, h + 5, h - 5, h + 10])].filter((v) => v > 0 && v !== h && Number.isInteger(v)).slice(0, 4); if (lain.length < 4) continue;
      return soal(`${kanvas(300, 98, s)}<span class="fig-teks">Dua orang memikul beban ${W} kg. Beban digantung ${a} m dari A dan ${L - a} m dari B. Berapa beban yang ditanggung ${tA ? 'A' : 'B'}?</span>`, kocokOpsi(r, `${h} kg`, lain.map((v) => `${v} kg`)), `Orang yang lebih dekat dengan beban menanggung lebih banyak. Bagian ${tA ? 'A' : 'B'} = ${W} × ${tA ? L - a : a} ÷ ${L} = ${h} kg.`, 'tuas');
    }
  },
  hidrolik(r) {
    const k = r.pilih([2, 3, 4, 5, 10]), a = r.pilih([2, 4, 5, 10]), F = r.pilih([5, 10, 12, 20]), h = F * k, s = `<path class="wadah" d="M30 36V92H230V36M66 36V74H150V36"/><path class="air" d="M31 48H65V75H151V48H229V91H31z"/><rect class="beban" x="31" y="42" width="34" height="7"/><rect class="beban" x="151" y="42" width="78" height="7"/>${teks(48, 34, F + ' kg', 12)}${teks(190, 34, '?', 14)}${teks(48, 106, `${a} cm²`, 11)}${teks(190, 106, `${a * k} cm²`, 11)}`;
    return soal(`${kanvas(260, 112, s)}<span class="fig-teks">Penampang kecil ${a} cm² ditekan ${F} kg. Berapa beban yang bisa diangkat penampang besar ${a * k} cm²?</span>`, kocokOpsi(r, `${h} kg`, [...new Set([F, F * k * 2, F + a * k, f(F / k), h - F])].filter((v) => v !== h && v > 0).slice(0, 4).map((v) => `${rp(v)} kg`)), `Tekanan di kedua penampang sama. Luasnya ${k} kali lebih besar, jadi gayanya juga ${k} kali: ${F} × ${k} = ${h} kg.`, 'fluida');
  },
  air(r) {
    const t = r.kocok([30, 45, 60, 72]), lb = r.kocok([24, 36, 48, 30]); let x = 20, s = ''; t.forEach((h, i) => { s += `<path class="air" d="M${x} ${90 - h}H${x + lb[i]}V90H${x}z"/><path class="wadah" d="M${x} 10V90H${x + lb[i]}V10"/>${teks(x + lb[i] / 2, 106, HURUF[i], 14)}`; x += lb[i] + 28; });
    const mx = r() < 0.5, tg = mx ? Math.max(...t) : Math.min(...t), k = t.indexOf(tg);
    return soal(`${kanvas(x, 112, s)}<span class="fig-teks">Keempat wadah berisi air. Dasar wadah mana yang mendapat tekanan air paling ${mx ? 'besar' : 'kecil'}?</span>`, { opsi: ['A', 'B', 'C', 'D'], kunci: k }, `Tekanan air di dasar hanya bergantung pada tinggi permukaan air, bukan pada lebar wadah. Air di wadah ${HURUF[k]} paling ${mx ? 'tinggi' : 'rendah'}.`, 'fluida');
  },
  roda(r) {
    const k = r.pilih([2, 3, 4]), kecil = r.pilih([20, 25, 30]), n = r.pilih([10, 12, 20, 30]), h = n * k; const s = `<path class="papan" d="M10 92H230"/><circle class="roda" cx="64" cy="${92 - 40}" r="40"/><circle class="as" cx="64" cy="52" r="3"/><circle class="roda" cx="168" cy="${92 - 40 / k}" r="${f(40 / k)}"/><circle class="as" cx="168" cy="${f(92 - 40 / k)}" r="2.5"/>${teks(64, 108, `${kecil * k} cm`, 11)}${teks(168, 108, `${kecil} cm`, 11)}`;
    return soal(`${kanvas(240, 114, s)}<span class="fig-teks">Angka di gambar adalah garis tengah roda. Roda besar berputar ${n} kali untuk menempuh suatu jarak. Berapa kali roda kecil berputar untuk jarak yang sama?</span>`, kocokOpsi(r, `${h} kali`, [...new Set([n, f(n / k), h + n, n + k, h * 2])].filter((v) => v !== h).slice(0, 4).map((v) => `${rp(v)} kali`)), `Keliling roda sebanding dengan garis tengahnya. Roda kecil ${k} kali lebih kecil, jadi putarannya ${k} kali lebih banyak: ${n} × ${k} = ${h}.`, 'gir');
  },
  konsep(r) { const q = r.pilih(KONSEP), [t, b, l, p] = q; return soal(`<span class="fig-teks">${t}</span>`, kocokOpsi(r, b, l), p, 'konsep'); },
};
const KONSEP = [
  ['Mengapa pisau yang tajam lebih mudah memotong daripada pisau tumpul?', 'Luas bidang sentuhnya lebih kecil sehingga tekanannya lebih besar', ['Pisau tajam lebih berat', 'Gesekannya lebih besar', 'Pisau tajam lebih dingin', 'Gaya tangan menjadi lebih besar'], 'Tekanan = gaya ÷ luas. Dengan gaya yang sama, bidang sentuh yang kecil menghasilkan tekanan besar.'],
  ['Baut yang sulit dibuka lebih mudah diputar dengan kunci yang …', 'gagangnya lebih panjang', ['kepalanya lebih tebal', 'gagangnya lebih pendek', 'warnanya gelap', 'bobotnya lebih ringan'], 'Momen putar = gaya × panjang gagang. Gagang panjang membutuhkan gaya tangan yang lebih kecil.'],
  ['Mendorong peti ke atas truk lebih ringan memakai papan miring yang …', 'lebih panjang dan landai', ['lebih pendek dan curam', 'lebih tebal', 'lebih kasar permukaannya', 'lebih sempit'], 'Makin landai bidang miring, makin kecil gaya yang dibutuhkan, walaupun jarak dorongnya lebih panjang.'],
  ['Tutup botol kaca yang macet lebih mudah dibuka setelah disiram air hangat karena …', 'logam tutupnya memuai lebih cepat daripada kaca', ['kaca botolnya mengecil', 'udara di dalam botol keluar', 'tutupnya menjadi lebih ringan', 'gesekan antara tutup dan kaca bertambah'], 'Logam memuai lebih besar daripada kaca pada kenaikan suhu yang sama, jadi tutupnya menjadi longgar.'],
  ['Ban mobil dibuat beralur supaya …', 'air terbuang dan ban tetap mencengkeram jalan', ['ban menjadi lebih ringan', 'mobil melaju lebih kencang', 'ban tidak perlu diisi angin', 'mesin lebih dingin'], 'Alur menyalurkan air ke samping sehingga ban tetap menyentuh jalan dan tidak tergelincir.'],
  ['Mesin mobil membutuhkan radiator untuk …', 'membuang panas mesin ke udara', ['menambah tenaga mesin', 'menyaring bahan bakar', 'menyimpan listrik', 'mengurangi berat mesin'], 'Cairan pendingin membawa panas dari mesin ke radiator, lalu udara mendinginkannya.'],
  ['Oli pada mesin terutama berfungsi …', 'mengurangi gesekan dan keausan', ['menambah gesekan', 'menjadi bahan bakar', 'mengisi aki', 'mendinginkan ban'], 'Lapisan oli memisahkan permukaan logam yang bergerak sehingga tidak saling mengikis.'],
  ['Dua lampu dirangkai paralel. Bila satu lampu putus, lampu lainnya …', 'tetap menyala', ['ikut mati', 'menyala dua kali lebih lama', 'berkedip terus', 'meledak'], 'Pada rangkaian paralel setiap lampu punya jalur arus sendiri.'],
  ['Dua lampu dirangkai seri. Bila satu lampu putus, lampu lainnya …', 'ikut mati', ['tetap menyala terang', 'menyala lebih redup', 'menyala bergantian', 'menjadi lebih panas'], 'Pada rangkaian seri hanya ada satu jalur arus. Bila putus di satu titik, arus berhenti.'],
  ['Sekring dipasang pada instalasi listrik untuk …', 'memutus arus saat arusnya berlebihan', ['menambah tegangan', 'menyimpan listrik', 'menghemat pemakaian listrik', 'mengubah arus AC menjadi DC'], 'Kawat sekring melebur saat arus terlalu besar sehingga rangkaian terlindung.'],
  ['Bola yang dijatuhkan dari menara dan bola yang dilempar mendatar dari tinggi yang sama akan …', 'tiba di tanah bersamaan bila hambatan udara diabaikan', ['yang dijatuhkan tiba lebih dulu', 'yang dilempar tiba lebih dulu', 'keduanya tidak pernah jatuh bersamaan', 'yang lebih berat selalu tiba lebih dulu'], 'Gerak mendatar tidak memengaruhi gerak jatuh. Keduanya mendapat percepatan gravitasi yang sama.'],
  ['Kapal baja bisa terapung karena …', 'rongganya membuat massa jenis keseluruhannya lebih kecil daripada air', ['baja lebih ringan daripada air', 'air laut lebih panas', 'mesinnya mendorong ke atas', 'catnya menolak air'], 'Badan kapal berongga berisi udara sehingga massa jenis rata-ratanya lebih kecil daripada air.'],
  ['Gagang panci dibuat dari kayu atau plastik karena bahan itu …', 'sulit menghantarkan panas', ['mudah menghantarkan panas', 'lebih berat daripada logam', 'menyerap air', 'membuat masakan lebih cepat matang'], 'Kayu dan plastik adalah isolator panas, jadi aman dipegang.'],
  ['Sambungan rel kereta diberi celah kecil untuk …', 'memberi ruang saat rel memuai karena panas', ['mengurangi berat rel', 'mengalirkan air hujan', 'memperlambat kereta', 'memudahkan pengecatan'], 'Rel bertambah panjang saat panas. Tanpa ruang muai, rel bisa melengkung.'],
  ['Seseorang berdiri di perahu kecil lalu melompat ke darat. Perahunya bergerak …', 'menjauhi darat', ['mendekati darat', 'ke bawah saja', 'tidak bergerak', 'berputar di tempat'], 'Kaki mendorong perahu ke belakang saat tubuh terdorong ke depan. Itu contoh aksi dan reaksi.'],
  ['Pompa sepeda terasa hangat setelah dipakai karena …', 'udara yang dimampatkan menjadi panas', ['tangan menularkan panas', 'ban mengeluarkan panas', 'udara luar masuk lebih cepat', 'pompa menyerap sinar'], 'Memampatkan udara menaikkan suhunya. Gesekan piston juga menambah panas.'],
  ['Mur dipasangi ring per (spring washer) untuk …', 'mencegah mur mengendur karena getaran', ['membuat mur lebih ringan', 'menghantarkan listrik', 'menambah panjang baut', 'melumasi ulir'], 'Ring per menekan mur sehingga gesekan pada ulir tetap terjaga walaupun bergetar.'],
  ['Mobil yang membelok terlalu cepat cenderung terguling ke arah …', 'luar tikungan', ['dalam tikungan', 'belakang', 'depan', 'tidak menentu'], 'Badan mobil cenderung mempertahankan arah lurus, sehingga terdorong ke luar tikungan.'],
  ['Barang berat di truk sebaiknya diletakkan …', 'serendah mungkin dan dekat poros roda', ['setinggi mungkin', 'di ujung paling belakang', 'di satu sisi saja', 'di atas kabin'], 'Titik berat yang rendah dan dekat poros membuat truk lebih stabil.'],
  ['Air di dalam pipa yang menyempit akan mengalir …', 'lebih cepat di bagian sempit', ['lebih lambat di bagian sempit', 'dengan kecepatan yang sama', 'berbalik arah', 'berhenti di bagian sempit'], 'Debit yang lewat sama banyak, jadi di penampang yang lebih kecil alirannya lebih cepat.'],
];
export const JENIS_MEKANIK = { gir: ['gir', 'gir', 'girlaju', 'girtutup', 'roda'], sabuk: ['sabuk'], tuas: ['tuas', 'jungkit', 'pikul', 'katrol'], fluida: ['hidrolik', 'air'], konsep: ['konsep'] };
export function soalMekanik(r, mode = 'campuran') {
  const k = mode === 'campuran' ? r.pilih(['gir', 'girlaju', 'sabuk', 'tuas', 'jungkit', 'katrol', 'pikul', 'hidrolik', 'air', 'roda', 'konsep', 'konsep', 'konsep', 'gir', 'girtutup']) : r.pilih(JENIS_MEKANIK[mode]);
  const s = P[k](r);
  return { ...s, jenis: { gir: 'Gir dan roda', sabuk: 'Sabuk', tuas: 'Tuas dan pikulan', katrol: 'Katrol', fluida: 'Hidrolik dan air', konsep: 'Konsep sehari-hari' }[s.jenis] || s.jenis };
}
