/* Cache only a public, exact URL allowlist. The live shell never caches
 * HTML. The static preview build may add deterministic locale-specific
 * HTML files: each exact URL has its own cache entry. No runtime cache writes. */
const PREFIX = "nakraw-shell-" + self.registration.scope + "-";
const CACHE = PREFIX + "v3-003f23a66c617961";
const SHELL = ["./", "index-ar.html", "index-fr.html", "index-en.html", "index.html", "programme-ar.html", "programme-fr.html", "programme-en.html", "programme.html", "login-ar.html", "login-fr.html", "login-en.html", "login.html", "static/css/app.css", "static/icons/icon.svg", "static/manifest.webmanifest"];
const URLS = SHELL.map((path) => new URL(path, self.registration.scope).href);

self.addEventListener("install", (event) => {
  const requests = URLS.map((url) => new Request(url, {
    credentials: "omit", redirect: "error", cache: "reload"
  }));
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(requests)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key.startsWith(PREFIX) && key !== CACHE).map((key) => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  const scope = new URL(self.registration.scope);
  const relativePath = url.pathname.startsWith(scope.pathname)
    ? url.pathname.slice(scope.pathname.length) : "";
  if (event.request.method !== "GET" || url.origin !== scope.origin ||
      url.pathname.startsWith("/api/") || url.pathname.startsWith("/admin/") ||
      relativePath.startsWith("api/") || relativePath.startsWith("admin/")) return;
  if (!URLS.includes(url.href)) return;
  event.respondWith(fetch(event.request).catch(() => caches.open(CACHE).then((cache) => cache.match(event.request))));
});
