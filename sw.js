// Selalu ambil versi terbaru dari internet; cadangan dipakai saat offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(caches.open('notulen').then(async c => {
    try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; }
    catch (x) { return (await c.match(e.request)) || Response.error(); }
  }));
});
