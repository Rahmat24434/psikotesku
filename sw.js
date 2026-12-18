// Service worker Psikotesku: dibuat oleh _src/build.py dari _src/sw.template.js
const VERSI = 'a61837a885';
const CACHE = 'psikotesku-' + VERSI;
const INTI = ["./", "assets/css/style.css?v=c8c2013a5f", "assets/img/favicon.svg", "manifest.webmanifest", "assets/js/acak.js?v=829d08ebc1", "assets/js/riwayat.js?v=bebfe6246e", "assets/js/grafik.js?v=6600371ecf", "assets/js/soal.js?v=2334bee6b7", "assets/js/logika.js?v=d6cb820ba6", "assets/js/koran.js?v=1d3041029e", "assets/js/pilihan.js?v=b978fde59e", "assets/js/wartegg.js?v=05c9b26ead", "assets/js/simulasi.js?v=b2ad7b8297", "assets/js/bagikan.js?v=2ec3b12510", "assets/js/ajakan.js?v=139a5fb8b2", "assets/js/app.js?v=270702bee1", "assets/fonts/atkinson-hyperlegible-latin-400-normal.woff2", "assets/fonts/atkinson-hyperlegible-latin-700-normal.woff2"];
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
