/* LRF Rehberi — Hafif PWA & Çevrimdışı Mera Desteği */
const CACHE_NAME = "lrf-rehberi-20261230";
const CORE_ASSETS = [
  "/",
  "/index.html",
  "/saha-araclari.html",
  "/yasal-boy-limitleri.html",
  "/zehirli-baliklar.html",
  "/404.html",
  "/site.webmanifest?v=20261230",
  "/assets/css/style.min.css?v=20261230",
  "/assets/css/dark-mode.min.css?v=20261230",
  "/assets/js/lucide.min.js?v=20261230",
  "/assets/js/main.min.js?v=20261230",
  "/assets/images/lrf-rehberi-logo.webp",
  "/assets/images/lrf-rehberi-logo-dark.webp",
  "/assets/images/android-chrome-192x192.png?v=20261230"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(CORE_ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // HTML sayfaları: Network-first (çevrimiçiyken her zaman güncel, çekmeyen merada önbellekten)
  if (req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((cached) => cached || caches.match("/index.html") || caches.match("/404.html"))
        )
    );
    return;
  }

  // Statik dosyalar: Cache-first + arka planda güncelleme
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
