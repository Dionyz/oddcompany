const CACHE = 'odd-company-28470ffec3f8';
const FILES = ["./","./app.webmanifest","./art/app-192.png","./art/app-512.png","./art/app-mask.png","./art/pack-f128a35f8ca2.json","./assets/CanvasPool-DFE-XUOW.js","./assets/CanvasRenderer-Bt7z4EYF.js","./assets/RenderTargetSystem-BvznFwSo.js","./assets/WebGLRenderer-mhv3mU4g.js","./assets/WebGPURenderer-CCZh38Nb.js","./assets/browserAll-DJtj0Ruh.js","./assets/canvasUtils-CyqzEdET.js","./assets/getTexelRangeBoxes-Csis40re.js","./assets/index-DBNtObn_.js","./assets/index-DZzXckDg.css","./assets/init-DzAKOfMG.js","./assets/webworkerAll-eRFSRjZ7.js"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('odd-company-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true })).then((kept) => kept || fetch(request)));
});
