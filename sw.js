// Service worker Psikotesku: dibuat oleh _src/build.py dari _src/sw.template.js
const VERSI = '2649576e7d';
const CACHE = 'psikotesku-' + VERSI;
const INTI = ["./", "assets/css/style.css?v=09b70815e8", "assets/img/favicon.svg", "manifest.webmanifest", "assets/js/acak.js?v=829d08ebc1", "assets/js/ajakan.js?v=b3a7acfa3c", "assets/js/analisis.js?v=93e3cd97c5", "assets/js/riwayat.js?v=ac32594bb9", "assets/js/bagikan.js?v=b2a9ab1dd0", "assets/js/koran.js?v=16b3b5f44d", "assets/js/tujuan.js?v=3704662cdf", "assets/js/program.js?v=40b132fc89", "assets/js/t-program.js?v=f7ac02d939", "assets/js/soal.js?v=3eaaf1aef4", "assets/js/logika.js?v=9056f00f0a", "assets/js/pilihan.js?v=f9f0f96c9c", "assets/js/grafik.js?v=e5334f6472", "assets/js/beranda.js?v=55794cba75", "assets/js/hasilkoran.js?v=a085acaaca", "assets/js/app.js?v=bb3577b923", "assets/fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2", "assets/fonts/tulisan-tangan-angka.woff2"];
const lingkup = new URL(self.registration.scope);

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(INTI.map((u) => new URL(u, lingkup).href))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('psikotesku-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== lingkup.origin || !url.pathname.startsWith(lingkup.pathname)) return;
  // halaman: jaringan dulu, simpanan bila luring
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((res) => {
      if (res.ok) { const salin = res.clone(); caches.open(CACHE).then((c) => c.put(req, salin)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match(new URL('./', lingkup).href))));
    return;
  }
  // aset berversi: simpanan dulu, lalu jaringan
  e.respondWith(caches.match(req).then((ada) => ada || fetch(req).then((res) => {
    if (res.ok && res.status === 200 && res.type === 'basic') { const salin = res.clone(); caches.open(CACHE).then((c) => c.put(req, salin)); }
    return res;
  })));
});
