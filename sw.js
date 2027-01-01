self.addEventListener("install", function(event) {
  self.skipWaiting();
});

self.addEventListener("activate", function(event) {
  event.waitUntil(clients.claim());
});

self.addEventListener("fetch", function(event) {
  // Selalu ambil data terbaru dari jaringan (Supabase)
  event.respondWith(fetch(event.request));
});
