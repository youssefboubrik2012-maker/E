// Garde la page et la bibliothèque disponibles hors ligne
const CACHE = "atelier-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  const utile = url.origin === location.origin || url.hostname === "cdn.jsdelivr.net";
  if (e.request.method !== "GET" || !utile) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    try {
      const rep = await fetch(e.request);
      if (rep.ok) await cache.put(e.request, rep.clone());
      return rep;
    } catch (err) {
      const copie = await cache.match(e.request);
      if (copie) return copie;
      throw err;
    }
  }));
});
