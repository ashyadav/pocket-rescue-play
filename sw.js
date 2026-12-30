const VERSION = "88ad2d2aee70ff395377";
const FILES = [
  "assets/anton-latin-400-normal-BN8C3kLj.woff2",
  "assets/barlow-condensed-latin-700-normal-BiX1y-Li.woff2",
  "assets/barlow-latin-500-normal-DBjQ5xKs.woff2",
  "assets/barlow-latin-700-normal-DAS-wgFJ.woff2",
  "assets/index-BDULwMFo.js",
  "assets/index-Cz-yDz62.css",
  "assets/three-BTDNVDEz.js",
  "bay.jpg",
  "classic/fonts/dm-sans-LICENSE.txt",
  "classic/fonts/dm-sans-latin-400-normal.woff2",
  "classic/fonts/dm-sans-latin-500-normal.woff2",
  "classic/fonts/dm-sans-latin-600-normal.woff2",
  "classic/fonts/dm-sans-latin-700-normal.woff2",
  "classic/fonts/space-grotesk-LICENSE.txt",
  "classic/fonts/space-grotesk-latin-400-normal.woff2",
  "classic/fonts/space-grotesk-latin-500-normal.woff2",
  "classic/fonts/space-grotesk-latin-600-normal.woff2",
  "classic/fonts/space-grotesk-latin-700-normal.woff2",
  "classic/game.js",
  "classic/icon.svg",
  "classic/index.html",
  "classic/style.css",
  "fleet.png",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "index.html",
  "licenses/anton.txt",
  "licenses/barlow-condensed.txt",
  "licenses/barlow.txt",
  "licenses/three.txt",
  "manifest.webmanifest",
  "menu.jpg",
  "register-sw.js"
];

const scope = self.registration.scope;
const cachePrefix = `pocket-rescue:${scope}:`;
const cacheName = cachePrefix + VERSION;
const urls = FILES.map((file) => new URL(file, scope).href);
const appFiles = new Set(urls);
const entryPoints = new Map([
  [scope, new URL("index.html", scope).href],
  [new URL("classic/", scope).href, new URL("classic/index.html", scope).href],
]);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) =>
        cache.addAll(urls.map((url) => new Request(url, { cache: "reload" }))),
      ),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith(cachePrefix) && key !== cacheName) {
          await caches.delete(key);
        }
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  url.search = "";
  const file = entryPoints.get(url.href) ?? url.href;
  if (!appFiles.has(file)) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      return (await cache.match(file)) ?? fetch(event.request);
    })(),
  );
});
