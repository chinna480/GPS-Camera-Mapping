// Serves the page from the phone at once, then refreshes the saved copy
const NAME = "geocameramap-v1";
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(async cache => {
    const saved = await cache.match(e.request);
    const net = fetch(e.request).then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; });
    if (saved) { e.waitUntil(net.catch(() => {})); return saved; }
    return net;
  }));
});
