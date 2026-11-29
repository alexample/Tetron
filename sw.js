// NEÓN ARCADE service worker: juego disponible sin conexión.
// Cambia VERSION cada vez que subas una versión nueva del juego.
const VERSION = 'neon-v26';
const SHELL = ['./', 'index.html', 'tetron.html', 'galactron.html', 'palatron.html', 'burbutron.html', 'config.js', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'maskable-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Página: primero la red (para recibir actualizaciones), si no hay conexión, la copia guardada.
  if (req.mode === 'navigate' || url.pathname.endsWith('/config.js')) {
    const page = req.mode === 'navigate' ? (url.pathname.endsWith('.html') ? url.pathname.split('/').pop() : 'index.html') : null;
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(page || req, copy)); return r; })
      .catch(() => caches.match(page || req)));
    return;
  }
  // Resto (iconos, fuente Orbitron de Google): primero la copia guardada.
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return r;
    })));
  }
});
