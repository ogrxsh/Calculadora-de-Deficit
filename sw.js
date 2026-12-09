const CACHE_NAME = "deficit-app-v2";
const ASSETS = [
  "/Calculadora-de-Deficit/",
  "/Calculadora-de-Deficit/index.html",
  "/Calculadora-de-Deficit/manifest.json",
  "/Calculadora-de-Deficit/icon-192.png",
  "/Calculadora-de-Deficit/icon-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
