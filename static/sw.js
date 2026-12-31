/*
 * Nakraw PWA shell service worker (P0).
 * Caches only the static shell. Learning screens get their offline behaviour
 * in P1/P2 (EF-117); exam answers are never cached, they always go to the server.
 */
const CACHE = "nakraw-shell-v1";
const SHELL = ["./", "static/css/app.css", "static/icons/icon.svg", "static/manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  // Never cache attempts, answers or any POST.
  if (event.request.method !== "GET" || url.pathname.startsWith("/api/") || url.pathname.startsWith("/admin/")) {
    return;
  }
  event.respondWith(
    caches.match(event.request).then((hit) => hit || fetch(event.request).catch(() => caches.match("./")))
  );
});
