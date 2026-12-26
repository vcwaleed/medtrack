const CACHE = "medtrack-v3";
// Only static, non-build files are precached. Never precache "/" HTML:
// stale HTML paired with a newer/older stylesheet breaks layout sizing.
const CORE = ["/manifest.webmanifest", "/icon.svg", "/offline.html"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))),
    ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  // Never cache build assets (CSS/JS chunks) or page HTML: a stale
  // stylesheet/HTML pair breaks layout. Always go to the network for them.
  if (url.pathname.startsWith("/_next/")) return;
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).catch(() => caches.match("/offline.html")),
    );
    return;
  }
  // Cache only images and the precached static files; everything else
  // goes to the network untouched.
  const cacheable =
    event.request.destination === "image" || CORE.includes(url.pathname);
  if (!cacheable) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(event.request);
        return cached ?? Response.error();
      }),
  );
});
