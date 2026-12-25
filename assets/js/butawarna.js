// Latihan membaca pelat titik warna (gaya Ishihara). Pelat dibuat acak di kanvas; pasangan warnanya dipilih supaya
// tampak berbeda bagi penglihatan warna normal tetapi hampir sama pada simulasi protan, deutan, atau tritan.
import { acak, el, getar } from './acak.js?v=829d08ebc1';
const W = {
  jingga: ['#C5633B', '#D47047', '#E67F55', '#F68C61', '#FE9E76'], hijau: ['#448E3D', '#519C49', '#62AC58', '#6FBA64', '#7DC871'], merahmuda: ['#C66059', '#D46D65', '#E77D74', '#F68A81', '#FF9B91'], hijau2: ['#25905D', '#369D69', '#48AD78', '#57BB85', '#65C992'],
  coklat: ['#A4754A', '#B38156', '#C49164', '#D29E71', '#E1AB7E'], hijau3: ['#378F55', '#459C62', '#55AC70', '#63BA7D', '#71C88A'], zaitun: ['#688926', '#759633', '#85A643', '#93B450', '#A1C25C'], kelabubiru: ['#727EA3', '#7F8BB1', '#8E9AC1', '#9CA7CF', '#A9B5DD'],
  biru: ['#005783', '#006495', '#0973AA', '#0B80BC', '#2B8DCA'], krem: ['#D09149', '#DF9E55', '#F1AE64', '#FFBC75', '#FFCE9F'],
};
export const PASANG = { kontrol: [['biru', 'krem']], mh: [['jingga', 'hijau'], ['merahmuda', 'hijau2'], ['coklat', 'hijau3']], bk: [['zaitun', 'kelabubiru']] };

export function gambarPelat(kanvas, teks, [wAngka, wLatar], r, S = 640) {
  kanvas.width = kanvas.height = S; const x = kanvas.getContext('2d'), m = document.createElement('canvas'); m.width = m.height = S; const q = m.getContext('2d', { willReadFrequently: true });
  q.fillStyle = '#000'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = `900 ${Math.round(S * (teks.length > 1 ? 0.58 : 0.78))}px Arial, Helvetica, sans-serif`; if (teks) q.fillText(teks, S / 2, S * 0.535);
  const topeng = q.getImageData(0, 0, S, S).data, isi = (a, b) => { const i = (Math.round(b) * S + Math.round(a)) * 4 + 3; return topeng[i] > 128 ? 1 : 0; };
  x.fillStyle = '#fff'; x.fillRect(0, 0, S, S);
  const sel = S / 24, kisi = new Map(), R = S * 0.485, ukuran = [0.0265, 0.021, 0.0165, 0.0125, 0.0095].map((k) => k * S), coba = [900, 1600, 2600, 4200, 5200], kunci = (a, b) => a * 100 + b;
  ukuran.forEach((rd, u) => {
    for (let n = 0; n < coba[u]; n++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * (R - rd), cx = S / 2 + d * Math.cos(a), cy = S / 2 + d * Math.sin(a), gx = Math.floor(cx / sel), gy = Math.floor(cy / sel); let ok = true;
      for (let i = -2; i <= 2 && ok; i++) for (let j = -2; j <= 2 && ok; j++) for (const t of kisi.get(kunci(gx + i, gy + j)) || []) if ((t[0] - cx) ** 2 + (t[1] - cy) ** 2 < (t[2] + rd + S * 0.0025) ** 2) { ok = false; break; }
      if (!ok) continue;
      let s = 0; for (let k = 0; k < 8; k++) s += isi(cx + rd * 0.75 * Math.cos((k * Math.PI) / 4), cy + rd * 0.75 * Math.sin((k * Math.PI) / 4)); s += isi(cx, cy) * 2;
      if (u < 4 && s > 1 && s < 9) continue; // titik besar tidak boleh memotong tepi angka
      const k = kunci(gx, gy); if (!kisi.has(k)) kisi.set(k, []); kisi.get(k).push([cx, cy, rd]);
      x.fillStyle = r.pilih(W[s >= 5 ? wAngka : wLatar]); x.beginPath(); x.arc(cx, cy, rd, 0, Math.PI * 2); x.fill();
    }
  });
}

export function susunPelat(r) {
  const dg = [2, 3, 4, 5, 6, 7, 8, 9], pakai = new Set(), angka = (n) => { for (;;) { const s = r.kocok(dg).slice(0, n).join(''); if (!pakai.has(s)) { pakai.add(s); return s; } } }, tukar = (p) => (r() < 0.5 ? p : [p[1], p[0]]);
  const mh = []; for (let i = 0; i < 8; i++) mh.push({ jenis: 'mh', warna: tukar(PASANG.mh[i % 3]), teks: angka(i < 3 ? 1 : 2) });
  const lain = [{ jenis: 'bk', warna: tukar(PASANG.bk[0]), teks: angka(1) }, { jenis: 'bk', warna: tukar(PASANG.bk[0]), teks: angka(2) }, { jenis: 'kosong', warna: ['hijau', 'hijau'], teks: '' }];
  return [{ jenis: 'kontrol', warna: tukar(PASANG.kontrol[0]), teks: angka(2) }, ...r.kocok([...mh, ...lain])];
}

export function tesButaWarna(root, { onSelesai }) {
  const r = acak(), pelat = susunPelat(r), jawab = []; let i = 0, isi = '', beres = false;
  const kepala = el('div', { class: 'tes-kepala' }), kanvas = el('canvas', { class: 'pelat', role: 'img', 'aria-label': 'Pelat titik warna' }), isian = el('div', { class: 'angka-isian', 'aria-live': 'polite' });
  const tb = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => el('button', { type: 'button', onclick: () => ketik(n) }, String(n)));
  const hapus = el('button', { type: 'button', class: 'kecilkan', onclick: () => { isi = isi.slice(0, -1); tampil(); } }, 'Hapus'), nol = el('button', { type: 'button', onclick: () => ketik(0) }, '0'), kirim = el('button', { type: 'button', class: 'kecilkan', onclick: () => { if (isi) simpan(isi); } }, 'Jawab');
  const tidak = el('button', { type: 'button', class: 'tombol', onclick: () => simpan('') }, 'Tidak terlihat angka');
  root.replaceChildren(el('div', { class: 'tes-pelat' }, kepala, el('div', { class: 'pelat-isi' }, kanvas, el('div', {}, isian, el('div', { class: 'keypad' }, ...tb, hapus, nol, kirim), el('div', { class: 'deret pelat-tidak' }, tidak)))));
  const tampil = () => { isian.textContent = isi || 'Angka yang terlihat'; isian.classList.toggle('kosong', !isi); };
  const ketik = (n) => { if (beres || isi.length >= 2) return; isi += n; getar(8); tampil(); };
  function baru() { isi = ''; tampil(); kepala.innerHTML = `<span>Pelat ${i + 1} dari ${pelat.length}</span><span>Jawab cepat</span>`; gambarPelat(kanvas, pelat[i].teks, pelat[i].warna, r); }
  function simpan(v) { if (beres) return; jawab.push(v); i++; if (i >= pelat.length) { beres = true; document.removeEventListener('keydown', kunci); onSelesai({ pelat, jawab }); } else baru(); }
  const kunci = (e) => { if (beres || !root.isConnected || e.ctrlKey || e.metaKey) return; if (/^[0-9]$/.test(e.key)) { e.preventDefault(); ketik(Number(e.key)); } else if (e.key === 'Backspace') { isi = isi.slice(0, -1); tampil(); } else if (e.key === 'Enter' && isi && !(document.activeElement && document.activeElement.tagName === 'BUTTON')) simpan(isi); };
  document.addEventListener('keydown', kunci); baru();
  return { akhiri: () => { beres = true; document.removeEventListener('keydown', kunci); } };
}

export function hasilButaWarna(w, { pelat, jawab }) {
  const ok = pelat.map((p, i) => p.teks === jawab[i]), hit = (j) => { const x = pelat.map((p, i) => [p.jenis, ok[i]]).filter((a) => a[0] === j); return [x.filter((a) => a[1]).length, x.length]; };
  const [mh, nmh] = hit('mh'), [bk, nbk] = hit('bk'), [kt] = hit('kontrol'), r = acak();
  let judul, isi;
  if (!kt) { judul = 'Hasilnya belum bisa dibaca'; isi = 'Pelat pertama biasanya terbaca oleh hampir semua orang, tetapi jawabanmu berbeda. Naikkan kecerahan layar, matikan mode malam atau penyaring cahaya biru, lalu ulangi.'; } else if (mh >= nmh - 1) { judul = 'Pelat merah-hijau terbaca dengan baik'; isi = bk < nbk ? 'Ada pelat biru-kuning yang tidak terbaca. Kesulitan biru-kuning jarang terjadi dan lebih sering karena warna layar, jadi coba ulangi di perangkat lain.' : 'Tidak ada tanda kesulitan membedakan warna pada latihan ini.'; } else if (mh >= nmh - 3) { judul = 'Beberapa pelat merah-hijau tidak terbaca'; isi = 'Hasil seperti ini bisa terjadi karena layar, cahaya ruangan, atau terburu-buru. Ulangi di layar lain. Bila hasilnya tetap sama, periksakan ke dokter mata.'; } else { judul = 'Banyak pelat merah-hijau tidak terbaca'; isi = 'Hasil ini mengarah pada kesulitan membedakan merah dan hijau, tetapi belum memastikannya. Untuk kepastian, minta pemeriksaan dengan buku Ishihara di dokter mata, klinik, atau puskesmas.'; }
  const daftar = el('div', { class: 'pelat-daftar' }, ...pelat.map((p, i) => { const c = el('canvas', { role: 'img', 'aria-label': p.teks ? 'Pelat berisi angka ' + p.teks : 'Pelat tanpa angka' }); setTimeout(() => gambarPelat(c, p.teks, p.warna, r, 260), 60 * i); return el('figure', { class: ok[i] ? 'ok' : 'tidak' }, c, el('figcaption', {}, el('b', {}, p.teks ? 'Angka ' + p.teks : 'Tanpa angka'), ` Jawabanmu: ${jawab[i] || 'tidak terlihat'}`)); }));
  w.replaceChildren(el('h2', { tabindex: '-1', id: 'judul-hasil' }, judul), el('p', {}, isi),
    el('dl', { class: 'ubin-hasil' }, el('div', {}, el('dt', {}, 'Pelat merah-hijau'), el('dd', {}, `${mh}/${nmh}`), el('p', {}, 'terbaca benar')), el('div', {}, el('dt', {}, 'Pelat biru-kuning'), el('dd', {}, `${bk}/${nbk}`), el('p', {}, 'terbaca benar'))),
    el('p', { class: 'catatan' }, 'Latihan ini penyaringan sederhana di layar, bukan diagnosis. Warna di setiap layar berbeda, sehingga hasilnya tidak bisa dipakai sebagai surat keterangan untuk sekolah, pekerjaan, atau SIM.'),
    el('h3', {}, 'Jawaban setiap pelat'), daftar);
  w.querySelector('#judul-hasil').focus(); return { benar: ok.filter(Boolean).length, jumlah: pelat.length, mh, nmh };
}
