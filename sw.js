// Service worker Psikotesku: dibuat oleh _src/build.py dari _src/sw.template.js
const VERSI = '5f2aadbe16';
const CACHE = 'psikotesku-' + VERSI;
const INTI = ["./", "assets/css/style.css?v=a3ea0aba22", "assets/img/favicon.svg", "manifest.webmanifest", "assets/js/acak.js?v=829d08ebc1", "assets/js/ajakan.js?v=b3a7acfa3c", "assets/js/riwayat.js?v=bebfe6246e", "assets/js/bagikan.js?v=a4cbd63858", "assets/js/grafik.js?v=6600371ecf", "assets/js/koran.js?v=1d3041029e", "assets/js/soal.js?v=ae1700f4d0", "assets/js/logika.js?v=d6cb820ba6", "assets/js/pilihan.js?v=2fd4fe31de", "assets/js/app.js?v=d18bf941d1", "assets/fonts/atkinson-hyperlegible-latin-400-normal.woff2", "assets/fonts/atkinson-hyperlegible-latin-700-normal.woff2"];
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
