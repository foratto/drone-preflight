const CACHE = "preflight-v36";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-180.png", "./aerodromos-br.json", "./wmm.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  const isFont = u.host === "fonts.googleapis.com" || u.host === "fonts.gstatic.com" || u.host === "unpkg.com" || (u.host === "s3.amazonaws.com" && u.pathname.startsWith("/elevation-tiles-prod/"));
  if (u.origin === location.origin) {
    // rede primeiro (pega atualizações), cache se offline
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
  } else if (isFont) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return res; })));
  }
  // APIs de clima: sempre rede (o app guarda o último resultado por conta própria)
});
