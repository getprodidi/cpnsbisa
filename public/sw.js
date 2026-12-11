// Safe immutable-asset Service Worker for CPNSbisa PWA.
// Caches ONLY versioned/immutable static assets (/_next/static, /soal-visuals, /logos, /pwa-icon)
// in production, never intercepts local dev chunks (which are unhashed),
// and NEVER intercepts HTML documents, RSC payloads, auth endpoints, API calls, or CAT exam timers.

const STATIC_CACHE = "cpnsbisa-static-v2";
const IS_LOCAL_DEV =
  self.location.hostname === "localhost" ||
  self.location.hostname === "127.0.0.1" ||
  self.location.hostname === "[::1]";

const CACHEABLE_PREFIXES = [
  "/_next/static/",
  "/soal-visuals/",
  "/logos/",
  "/pwa-icon/",
];

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (k) =>
                k.startsWith("cpnsbisa-static-") &&
                (IS_LOCAL_DEV || k !== STATIC_CACHE)
            )
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (IS_LOCAL_DEV) return;

  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isCacheableStatic = CACHEABLE_PREFIXES.some((prefix) => url.pathname.startsWith(prefix));
  if (!isCacheableStatic) return;

  event.respondWith(
    caches.open(STATIC_CACHE).then(async (cache) => {
      const cached = await cache.match(req);
      if (cached) return cached;
      const networkRes = await fetch(req);
      const cc = (networkRes && networkRes.headers.get("cache-control")) || "";
      if (
        networkRes &&
        networkRes.ok &&
        networkRes.type === "basic" &&
        !cc.includes("no-store") &&
        !cc.includes("no-cache")
      ) {
        cache.put(req, networkRes.clone()).catch(() => {});
      }
      return networkRes;
    })
  );
});
