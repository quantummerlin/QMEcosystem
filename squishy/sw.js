const CACHE_NAME='squishy-kids-v1', PREFIX='squishy-';
const ASSETS_TO_CACHE=["/squishy/", "/squishy/index.html", "/squishy/today/", "/squishy/today/index.html", "/squishy/connections/", "/squishy/connections/index.html", "/squishy/view.html", "/squishy/kids.css?v=1", "/squishy/kids-model.js?v=1", "/squishy/kids.js?v=1", "/squishy/calculations.js?v=54", "/squishy/vendor/astronomy.browser.min.js", "/squishy/flip-card.js?v=1", "/squishy/flip-card.css?v=2", "/squishy/manifest.json?v=9", "/squishy/icon-180.png", "/squishy/icon-192.png?v=4", "/squishy/icon-512.png?v=4", "/squishy/icon-180.png?v=4", "/squishy/favicon.ico", "/squishy/art/tea-hero.webp", "/squishy/tea-share-time.jpg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS_TO_CACHE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/squishy/'))return;
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('/squishy/'))));return}
if(ASSETS_TO_CACHE.includes(u.pathname+u.search))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
