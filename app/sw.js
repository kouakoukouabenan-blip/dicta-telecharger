// Dicta hors ligne : les fichiers de l'appli sont gardés au premier lancement,
// les voix sont gardées au fur et à mesure qu'elles sont écoutées.
const VERSION = '16eabd917f';
const FICHIERS = ["./","app.js","apple-touch-icon.png","audio/manifeste.js","correction.js","data.js","fonts/LICENSE-atkinson.txt","fonts/LICENSE-lexend.txt","fonts/atkinson-hyperlegible-next-latin-400-normal.woff2","fonts/atkinson-hyperlegible-next-latin-700-normal.woff2","fonts/lexend-latin-500-normal.woff2","fonts/lexend-latin-700-normal.woff2","fonts/lexend-latin-800-normal.woff2","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest","regles/accords.js","regles/conjugaison.js","regles/grammaire.js","regles/homophones.js","regles/orthographe.js","regles/ponctuation.js","styles.css","vocabulaire/themes-1.js","vocabulaire/themes-2.js","vocabulaire/themes-3.js"];
self.addEventListener('install', e => e.waitUntil(caches.open('dicta-' + VERSION).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('dicta-') && k !== 'dicta-' + VERSION && k !== 'dicta-voix').map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const voix = url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3');
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(rep => {
    if (rep.ok && voix) { const copie = rep.clone(); caches.open('dicta-voix').then(c => c.put(e.request, copie)); }
    return rep;
  })));
});
