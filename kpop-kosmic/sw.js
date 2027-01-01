// Soul Blueprint - Service Worker
const CACHE_NAME = 'kpop-kosmic-soul-blueprint-v168';
const SHARED_DAILY=['/soulblueprint/portrait.css?v=1','/soulblueprint/portrait.js?v=2','/soulblueprint/chapters.js?v=3',"/soulblueprint/reading-storage.js?v=3","/soulblueprint/today/companion.js?v=3","/soulblueprint/today/book.css?v=2","/soulblueprint/today/cycles.js?v=1","/soulblueprint/today/illustrations.js?v=1","/soulblueprint/today/story.js?v=3","/soulblueprint/today/book.js?v=3","/soulblueprint/today/deep-view.js?v=5","/soulblueprint/today/today.js?v=26"];
const ASSETS_TO_CACHE = [
    ...SHARED_DAILY,
    '/kpop-kosmic/art/stage-hero-480.webp',
    '/kpop-kosmic/art/stage-hero-960.webp',
    '/kpop-kosmic/art/stage-hero-1440.webp',
    '/kpop-kosmic/art/stage-band-480.webp',
    '/kpop-kosmic/art/stage-today-480.webp',
    '/kpop-kosmic/art/stage-chemistry-480.webp',
    '/kpop-kosmic/art/stage-library-480.webp',
    '/kpop-kosmic/art/stage-today-960.webp',
    '/kpop-kosmic/art/stage-chemistry-960.webp',
    '/kpop-kosmic/band/',
    '/kpop-kosmic/band/index.html',
    '/kpop-kosmic/band/band.css?v=3',
    '/kpop-kosmic/band/band-engine.js',
    '/kpop-kosmic/band/band-builder.js',
    '/kpop-kosmic/art/scene-connections-720.webp',
    '/kpop-kosmic/art/scene-connections-1440.webp',
    '/kpop-kosmic/art/scene-reading-720.webp',
    '/kpop-kosmic/art/scene-reading-1440.webp',
    '/kpop-kosmic/art/scene-today-720.webp',
    '/kpop-kosmic/art/scene-today-1440.webp',
    '/kpop-kosmic/edition.js?v=6',
    '/kpop-kosmic/flip-card.js?v=1',
    '/kpop-kosmic/flip-card.css?v=2',
    '/kpop-kosmic/world-effects.js?v=1',
    '/kpop-kosmic/editions/tea-reference.js?v=4',
    '/kpop-kosmic/art/tea-hero.webp',
    '/kpop-kosmic/edition.css?v=13',
    '/kpop-kosmic/',
    '/kpop-kosmic/index.html',
    '/kpop-kosmic/quantum-merlin.css?v=15',
    '/kpop-kosmic/quantum-merlin.css?v=16',
    '/kpop-kosmic/connections/',
    '/kpop-kosmic/connections/codes.js?v=1',
    '/kpop-kosmic/vendor/qrcode.min.js?v=1',
    '/kpop-kosmic/today/',
    '/kpop-kosmic/today/today.css?v=8',
    '/kpop-kosmic/today/synthesis.js?v=2',
    '/kpop-kosmic/today/today.js?v=24',
    '/kpop-kosmic/today/deep-model.js?v=2',
    '/kpop-kosmic/today/deep-view.js?v=3',
    '/kpop-kosmic/today/deep.css?v=2',
    '/kpop-kosmic/today/companion.js?v=2',
    '/kpop-kosmic/qm-profiles.js',
    '/kpop-kosmic/bottom-nav.js?v=4',
    '/kpop-kosmic/connections/connections.css?v=6',
    '/kpop-kosmic/connections/connections.js?v=6',
    '/kpop-kosmic/connections/engine.js?v=2',
    '/kpop-kosmic/art/enchanted-gateway.webp',
    '/kpop-kosmic/art/celestial-scenes.webp',
    '/kpop-kosmic/reading-storage.js?v=2',
    '/kpop-kosmic/reading-backup.js?v=1',
    '/kpop-kosmic/view.html',
    '/kpop-kosmic/calculations.js',
    '/kpop-kosmic/calculations.js?v=54',
    '/kpop-kosmic/vendor/astronomy.browser.min.js',
    '/kpop-kosmic/ephemeris.js?v=4',
    '/kpop-kosmic/readings.js?v=51',
    '/kpop-kosmic/house-readings.js?v=51',
    '/kpop-kosmic/deep-house-readings.js?v=51',
    '/kpop-kosmic/aspect-readings.js?v=51',
    '/kpop-kosmic/advanced-readings.js?v=52',
    '/kpop-kosmic/deep-readings.js?v=52',
    '/kpop-kosmic/deep-planet-readings.js?v=51',
    '/kpop-kosmic/deep-planet-readings-outer.js?v=51',
    '/kpop-kosmic/deep-numerology-readings.js?v=51',
    '/kpop-kosmic/deep-chinese-zodiac-readings.js?v=51',
    '/kpop-kosmic/deep-chiron-readings.js?v=51',
    '/kpop-kosmic/deep-lilith-readings.js?v=51',
    '/kpop-kosmic/deep-node-readings.js?v=51',
    '/kpop-kosmic/deep-transformative-planet-readings.js?v=51',
    '/kpop-kosmic/readings-extended.js?v=56',
    '/kpop-kosmic/love-blueprint.js?v=51',
    '/kpop-kosmic/age-language.js?v=52',
    '/kpop-kosmic/life-pattern-readings.js?v=51',
    '/kpop-kosmic/config.js?v=55',
    '/kpop-kosmic/book-generator.js?v=54',
    '/kpop-kosmic/save-share.js?v=51',
    '/kpop-kosmic/manifest.json',
    '/kpop-kosmic/manifest.json?v=8',
    '/kpop-kosmic/icon-512.png',
    '/kpop-kosmic/icon-192.png',
    '/kpop-kosmic/icon-180.png',
    '/kpop-kosmic/icon-180.png?v=4',
    '/kpop-kosmic/icon-192.png?v=4',
    '/kpop-kosmic/icon-512.png?v=4',
    '/kpop-kosmic/icon-maskable-512.png?v=4',
    '/kpop-kosmic/tea-favicon-16.png',
    '/kpop-kosmic/tea-favicon-32.png',
    '/kpop-kosmic/tea-favicon-48.png',
    '/kpop-kosmic/favicon.ico',
    '/kpop-kosmic/favicon.ico?v=3',
    '/kpop-kosmic/hourglass-tab-16.png',
    '/kpop-kosmic/hourglass-tab-32.png'
];

// Cache for shared readings (stored separately for offline access)
const READINGS_CACHE = 'kpop-kosmic-sb-readings-v1';

// Install event - cache assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Caching Soul Blueprint assets');
                return cache.addAll(ASSETS_TO_CACHE);
            })
            .then(() => self.skipWaiting())
    );
});

// Activate event - clean only outdated Soul Blueprint asset caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames
                    .filter((name) => name.startsWith('kpop-kosmic-soul-blueprint-') && name !== CACHE_NAME)
                    .map((name) => {
                        console.log('Deleting old cache:', name);
                        return caches.delete(name);
                    })
            );
        }).then(() => {
            console.log('Service worker activated, claiming clients');
            return self.clients.claim();
        })
    );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
    // Skip non-GET requests
    if (event.request.method !== 'GET') return;
    
    // Skip external requests
    if (!event.request.url.startsWith(self.location.origin)) return;
    
    const url = new URL(event.request.url);
    
    if (!url.pathname.startsWith('/kpop-kosmic/') && !SHARED_DAILY.includes(url.pathname+url.search)) return;

    // Special handling for API calls to get reading data
    if (url.pathname.includes('/api/get-reading')) {
        event.respondWith(handleReadingApiRequest(event.request));
        return;
    }
    
    // Customer readings are self-contained HTML — never intercept, always serve from network
    if (url.pathname.match(/\/kpop-kosmic\/r\//)) {
        return;
    }
    
    const readingPage = event.request.mode === 'navigate' && [
        '/kpop-kosmic/',
        '/kpop-kosmic/index.html',
        '/kpop-kosmic/today/',
        '/kpop-kosmic/today/index.html',
        '/kpop-kosmic/connections/',
        '/kpop-kosmic/connections/index.html'
    ].includes(url.pathname);

    // Fetch reading pages from the network so returning visitors receive updates.
    if (readingPage || url.pathname.includes('/kpop-kosmic/s/') || url.pathname.endsWith('/view.html')) {
        event.respondWith(
            fetch(event.request, { cache: 'no-cache' })
                .then((response) => {
                    if (response.ok) {
                        const clone = response.clone();
                        event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone)).catch(() => {}));
                    }
                    return response;
                })
                .catch(async () => {
                    const cache = await caches.open(CACHE_NAME);
                    return (await cache.match(event.request)) ||
                        (readingPage && await cache.match(url.pathname.replace(/index\.html$/, ''))) ||
                        Response.error();
                })
        );
        return;
    }
    
    event.respondWith(
        caches.match(event.request)
            .then((cachedResponse) => {
                if (cachedResponse) {
                    // Return cached version
                    return cachedResponse;
                }
                
                // Fetch from network
                return fetch(event.request)
                    .then((response) => {
                        // Don't cache non-successful responses
                        if (!response || response.status !== 200) {
                            return response;
                        }
                        
                        // Clone and cache the response
                        const responseToCache = response.clone();
                        caches.open(CACHE_NAME)
                            .then((cache) => {
                                cache.put(event.request, responseToCache);
                            });
                        
                        return response;
                    })
                    .catch(() => {
                        // Offline fallback for HTML pages
                        if (event.request.headers.get('accept')?.includes('text/html')) {
                            return caches.match('/kpop-kosmic/index.html');
                        }
                    });
            })
    );
});

// Handle reading API requests with caching for offline support
async function handleReadingApiRequest(request) {
    const cache = await caches.open(READINGS_CACHE);
    
    try {
        // Try to fetch from network first
        const response = await fetch(request);
        
        if (response.ok) {
            // Clone and cache the successful response
            const responseToCache = response.clone();
            await cache.put(request, responseToCache);
        }
        
        return response;
    } catch (error) {
        // Network failed, try cache
        const cachedResponse = await cache.match(request);
        
        if (cachedResponse) {
            return cachedResponse;
        }
        
        // No cache available
        return new Response(JSON.stringify({
            error: 'Offline',
            message: 'This reading is not available offline. Please connect to the internet.'
        }), {
            status: 503,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
