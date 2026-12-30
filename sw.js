// Hell Creek service worker — cache-first assets, network-first navigation.
const VERSION = "20261229-hc00018";
const CACHE = "hell-creek-" + VERSION;
const ASSETS = [
  ".", "index.html", "src/style.css?v=" + VERSION, "src/main.js?v=" + VERSION,
  "world/world.json", "manifest.webmanifest",
  "vendor/three.module.min.js?v=" + VERSION,
  "vendor/terra/engine-core/index.js?v=" + VERSION, "vendor/terra/engine-core/engine.js",
  "vendor/terra/engine-core/clock.js", "vendor/terra/engine-core/terrain.js",
  "vendor/terra/engine-core/controls.js", "vendor/terra/engine-core/audio.js",
  "vendor/terra/engine-state/index.js?v=" + VERSION, "vendor/terra/engine-ui/index.js?v=" + VERSION,
  "vendor/terra/engine-entities/index.js?v=" + VERSION, "vendor/terra/plugin-naturalist/index.js?v=" + VERSION,
  "icon-192.png", "icon-512.png", "maskable-512.png", "apple-touch-icon.png", "favicon-32.png",
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith("hell-creek-") && k !== CACHE).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put("index.html", copy));
      return r;
    }).catch(() => caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: false }).then(hit => hit || fetch(req).then(r => {
    if (r.ok && new URL(req.url).origin === location.origin) {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
    }
    return r;
  })));
});
