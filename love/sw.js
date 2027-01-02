const cache = "qm-love-v2",
  urls = [
    "./",
    "love.css",
    "love.js",
    "alignment.js",
    "/loveblueprint/synastry.js",
    "library.js",
    "manifest.webmanifest",
    "icon192.png",
    "icon512.png",
    "moons.webp",
    "/js/qm-profiles.js",
    ...[
      "calculations",
      "vendor/astronomy.browser.min",
      "ephemeris",
      "today/cycles",
    ].map((x) => "/soulblueprint/" + x + ".js"),
  ];
self.addEventListener("install", (e) =>
  e.waitUntil(caches.open(cache).then((c) => c.addAll(urls))),
);
self.addEventListener("fetch", (e) => {
  if (
    e.request.method !== "GET" ||
    !urls.some(
      (x) => new URL(x, self.registration.scope).href === e.request.url,
    )
  )
    return;
  e.respondWith(
    caches.open(cache).then(async (c) => {
      try {
        const r = await fetch(e.request);
        if (r.ok) await c.put(e.request, r.clone());
        return r;
      } catch {
        return c.match(e.request);
      }
    }),
  );
});
