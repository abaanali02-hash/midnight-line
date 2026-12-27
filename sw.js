// Offline cache for Midnight Line. Bump VERSION when any file changes so phones pick up the update.
const VERSION = 'midnight-line-v1';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './fonts/fonts.css', './fonts/inter.woff2', './fonts/oswald.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png',
  './vendor/three.min.js', './vendor/CopyShader.js', './vendor/LuminosityHighPassShader.js', './vendor/FXAAShader.js',
  './vendor/EffectComposer.js', './vendor/RenderPass.js', './vendor/ShaderPass.js', './vendor/UnrealBloomPass.js'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match('./index.html'))));
});
