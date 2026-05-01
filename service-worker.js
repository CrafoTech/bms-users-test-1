const CACHE = "bms-user-test-v1";
const ASSETS = [
  "/",
  "/index.html",
  "/styles.css",
  // "/app.js"
  // add any other files you want available offline
];

// Install: cache your files
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});

// Fetch: serve from cache, fall back to network
self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});