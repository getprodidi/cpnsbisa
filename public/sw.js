// Minimal pass-through Service Worker to enable native PWA installation on Android & Desktop.
// Intentionally avoids caching dynamic HTML/API/auth responses so exam timers & sessions stay fresh.

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  // Pass through directly to network
});
