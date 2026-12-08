// Funciona offline: tenta a rede primeiro e usa a cópia guardada se falhar.
const CACHE = 'gastos-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(async res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; }
      // Se o site expirar ou falhar, continua a usar a cópia guardada.
      return (await caches.match(e.request, {ignoreSearch: true})) || res;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}))
  );
});
