const C = "nav-3e645919b7", FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-512.png"];
self.oninstall = e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); };
self.onactivate = e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("nav-") && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim()));
// из памяти сразу, а новую версию — в фоне (подхватится при следующем запуске)
self.onfetch = e => e.respondWith(caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => {
  const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
  return hit || net;
})));
