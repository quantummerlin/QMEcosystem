// Soul Blueprint - Service Worker
const CACHE_NAME = 'cinnamon-soul-blueprint-v166';
const SHARED_DAILY=['/soulblueprint/portrait.css?v=1','/soulblueprint/portrait.js?v=1','/soulblueprint/chapters.js?v=2',"/soulblueprint/reading-storage.js?v=3","/soulblueprint/today/companion.js?v=3","/soulblueprint/today/book.css?v=2","/soulblueprint/today/cycles.js?v=1","/soulblueprint/today/illustrations.js?v=1","/soulblueprint/today/story.js?v=3","/soulblueprint/today/book.js?v=3","/soulblueprint/today/deep-view.js?v=5","/soulblueprint/today/today.js?v=26"];
const ASSETS_TO_CACHE = [
    ...SHARED_DAILY,
    '/cinnamon/art/scene-today-720.webp',
    '/cinnamon/art/scene-today-1440.webp',
    '/cinnamon/edition.js?v=6',
    '/cinnamon/flip-card.js?v=1',
    '/cinnamon/flip-card.css?v=2',
    '/cinnamon/world-effects.js?v=1',
    '/cinnamon/editions/tea-reference.js?v=4',
    '/cinnamon/art/tea-hero.webp',
    '/cinnamon/edition.css?v=11',
    '/cinnamon/',
    '/cinnamon/index.html',
    '/cinnamon/quantum-merlin.css?v=15',
    '/cinnamon/quantum-merlin.css?v=16',
    '/cinnamon/connections/',
    '/cinnamon/connections/codes.js?v=1',
    '/cinnamon/vendor/qrcode.min.js?v=1',
    '/cinnamon/today/',
    '/cinnamon/today/today.css?v=8',
    '/cinnamon/today/synthesis.js?v=2',
    '/cinnamon/today/today.js?v=24',
    '/cinnamon/today/deep-model.js?v=2',
    '/cinnamon/today/deep-view.js?v=3',
    '/cinnamon/today/companion.js?v=2',
    '/cinnamon/today/deep.css?v=2',
    '/cinnamon/qm-profiles.js',
    '/cinnamon/bottom-nav.js?v=4',
    '/cinnamon/connections/connections.css?v=6',
    '/cinnamon/connections/connections.js?v=6',
    '/cinnamon/connections/engine.js?v=2',
    '/cinnamon/art/enchanted-gateway.webp',
    '/cinnamon/art/celestial-scenes.webp',
    '/cinnamon/reading-storage.js?v=2',
    '/cinnamon/reading-backup.js?v=1',
    '/cinnamon/view.html',
    '/cinnamon/calculations.js',
    '/cinnamon/calculations.js?v=54',
    '/cinnamon/vendor/astronomy.browser.min.js',
    '/cinnamon/ephemeris.js?v=4',
    '/cinnamon/readings.js?v=51',
    '/cinnamon/house-readings.js?v=51',
    '/cinnamon/deep-house-readings.js?v=51',
    '/cinnamon/aspect-readings.js?v=51',
    '/cinnamon/advanced-readings.js?v=52',
    '/cinnamon/deep-readings.js?v=52',
    '/cinnamon/deep-planet-readings.js?v=51',
    '/cinnamon/deep-planet-readings-outer.js?v=51',
    '/cinnamon/deep-numerology-readings.js?v=51',
    '/cinnamon/deep-chinese-zodiac-readings.js?v=51',
    '/cinnamon/deep-chiron-readings.js?v=51',
    '/cinnamon/deep-lilith-readings.js?v=51',
    '/cinnamon/deep-node-readings.js?v=51',
    '/cinnamon/deep-transformative-planet-readings.js?v=51',
    '/cinnamon/readings-extended.js?v=56',
    '/cinnamon/love-blueprint.js?v=51',
    '/cinnamon/age-language.js?v=52',
    '/cinnamon/life-pattern-readings.js?v=51',
    '/cinnamon/config.js?v=55',
    '/cinnamon/book-generator.js?v=54',
    '/cinnamon/save-share.js?v=51',
    '/cinnamon/manifest.json',
    '/cinnamon/manifest.json?v=8',
    '/cinnamon/icon-512.png',
    '/cinnamon/icon-192.png',
    '/cinnamon/icon-180.png',
    '/cinnamon/icon-180.png?v=4',
    '/cinnamon/icon-192.png?v=4',
    '/cinnamon/icon-512.png?v=4',
    '/cinnamon/icon-maskable-512.png?v=4',
    '/cinnamon/tea-favicon-16.png',
    '/cinnamon/tea-favicon-32.png',
    '/cinnamon/tea-favicon-48.png',
    '/cinnamon/favicon.ico',
    '/cinnamon/favicon.ico?v=3',
    '/cinnamon/hourglass-tab-16.png',
    '/cinnamon/hourglass-tab-32.png'
];

// Cache for shared readings (stored separately for offline access)
const READINGS_CACHE = 'cinnamon-sb-readings-v1';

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
                    .filter((name) => name.startsWith('cinnamon-soul-blueprint-') && name !== CACHE_NAME)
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
    
    if (!url.pathname.startsWith('/cinnamon/') && !SHARED_DAILY.includes(url.pathname+url.search)) return;

    // Special handling for API calls to get reading data
    if (url.pathname.includes('/api/get-reading')) {
        event.respondWith(handleReadingApiRequest(event.request));
        return;
    }
    
    // Customer readings are self-contained HTML — never intercept, always serve from network
    if (url.pathname.match(/\/cinnamon\/r\//)) {
        return;
    }
    
    const readingPage = event.request.mode === 'navigate' && [
        '/cinnamon/',
        '/cinnamon/index.html',
        '/cinnamon/today/',
        '/cinnamon/today/index.html',
        '/cinnamon/connections/',
        '/cinnamon/connections/index.html'
    ].includes(url.pathname);

    // Fetch reading pages from the network so returning visitors receive updates.
    if (readingPage || url.pathname.includes('/cinnamon/s/') || url.pathname.endsWith('/view.html')) {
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
                            return caches.match('/cinnamon/index.html');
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
