const CACHE = 'odd-company-23b8ccbd360a';
const FILES = ["./","./app.webmanifest","./art/all-cc598c3a2067.png","./art/app-192.png","./art/app-512.png","./art/app-mask.png","./assets/CanvasPool-C0l1DDgf.js","./assets/CanvasRenderer-Du7fosYq.js","./assets/RenderTargetSystem-DRFKtjz1.js","./assets/WebGLRenderer-DB8NOJzu.js","./assets/WebGPURenderer-Ctzh0ayf.js","./assets/browserAll-CwRXlnmx.js","./assets/canvasUtils-C6k44Chl.js","./assets/getTexelRangeBoxes-Df5oWd6j.js","./assets/index-DZzXckDg.css","./assets/index-DtDt3LHQ.js","./assets/init-BDo8Jm64.js","./assets/webworkerAll-CpYyN_WK.js"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('message', (e) => {
  if (e.data === 'version' && e.ports[0]) e.ports[0].postMessage(CACHE);
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('odd-company-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  // Looked up and not opened: opening would make it again, empty, when a newer worker has just cleared it away.
  e.respondWith(caches.match(request.mode === 'navigate' ? './' : request, { cacheName: CACHE, ignoreSearch: true }).then((kept) => kept || fetch(request)));
});
