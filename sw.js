// Keeps the Threeline editor working offline, installed as an app or not. Online, every request goes to the network
// first, so a new version arrives on the next load; the copy is kept. Offline, the kept copy is used.
// "no-cache" makes the browser ask the site every time instead of reusing its own copy for up to 10 minutes
// (GitHub Pages allows that), so a version pushed a minute ago shows up too. An unchanged file costs a short 304.
// Other apps share this address (ubrowz.github.io, such as Tunewarp), so only Threeline's own old copies are removed.
const CACHE = "threeline-v1";
const FILES = ["bass-notation.html", "manifest.webmanifest",
               "icons/favicon.svg", "icons/favicon-32.png", "icons/icon-180.png", "icons/icon-192.png",
               "icons/icon-512.png", "icons/icon-maskable-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("threeline-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Only this site's own files: the picture reading goes to Anthropic's API and is left alone.
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: "no-cache" }).then(res => {
      if (res.ok){ const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match("bass-notation.html")))
  );
});
