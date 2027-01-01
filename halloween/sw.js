// Soul Blueprint - Service Worker
const CACHE_NAME = 'halloween-soul-blueprint-v169';
const SHARED_DAILY=['/soulblueprint/portrait.css?v=2','/soulblueprint/portrait.js?v=3','/soulblueprint/chapters.js?v=3',"/soulblueprint/reading-storage.js?v=3","/soulblueprint/today/companion.js?v=3","/soulblueprint/today/book.css?v=2","/soulblueprint/today/cycles.js?v=1","/soulblueprint/today/illustrations.js?v=1","/soulblueprint/today/story.js?v=3","/soulblueprint/today/book.js?v=3","/soulblueprint/today/deep-view.js?v=5","/soulblueprint/today/today.js?v=26"];
const ASSETS_TO_CACHE = [
    ...SHARED_DAILY,
    '/halloween/art/scene-today-720.webp',
    '/halloween/art/scene-today-1440.webp',
    '/halloween/edition.js?v=6',
    '/halloween/flip-card.js?v=1',
    '/halloween/flip-card.css?v=2',
    '/halloween/world-effects.js?v=1',
    '/halloween/editions/tea-reference.js?v=4',
    '/halloween/art/tea-hero.webp',
    '/halloween/edition.css?v=11',
    '/halloween/',
    '/halloween/index.html',
    '/halloween/quantum-merlin.css?v=15',
    '/halloween/quantum-merlin.css?v=16',
    '/halloween/connections/',
    '/halloween/connections/codes.js?v=1',
    '/halloween/vendor/qrcode.min.js?v=1',
    '/halloween/today/',
    '/halloween/today/today.css?v=8',
    '/halloween/today/synthesis.js?v=2',
    '/halloween/today/today.js?v=24',
    '/halloween/today/deep-model.js?v=2',
    '/halloween/today/deep-view.js?v=3',
    '/halloween/today/companion.js?v=2',
    '/halloween/today/deep.css?v=2',
    '/halloween/qm-profiles.js',
    '/halloween/bottom-nav.js?v=4',
    '/halloween/connections/connections.css?v=6',
    '/halloween/connections/connections.js?v=6',
    '/halloween/connections/engine.js?v=2',
    '/halloween/art/enchanted-gateway.webp',
    '/halloween/art/celestial-scenes.webp',
    '/halloween/reading-storage.js?v=2',
    '/halloween/reading-backup.js?v=1',
    '/halloween/view.html',
    '/halloween/calculations.js',
    '/halloween/calculations.js?v=54',
    '/halloween/vendor/astronomy.browser.min.js',
    '/halloween/ephemeris.js?v=4',
    '/halloween/readings.js?v=51',
    '/halloween/house-readings.js?v=51',
    '/halloween/deep-house-readings.js?v=51',
    '/halloween/aspect-readings.js?v=51',
    '/halloween/advanced-readings.js?v=52',
    '/halloween/deep-readings.js?v=52',
    '/halloween/deep-planet-readings.js?v=51',
    '/halloween/deep-planet-readings-outer.js?v=51',
    '/halloween/deep-numerology-readings.js?v=51',
    '/halloween/deep-chinese-zodiac-readings.js?v=51',
    '/halloween/deep-chiron-readings.js?v=51',
    '/halloween/deep-lilith-readings.js?v=51',
    '/halloween/deep-node-readings.js?v=51',
    '/halloween/deep-transformative-planet-readings.js?v=51',
    '/halloween/readings-extended.js?v=56',
    '/halloween/love-blueprint.js?v=51',
    '/halloween/age-language.js?v=52',
    '/halloween/life-pattern-readings.js?v=51',
    '/halloween/config.js?v=55',
    '/halloween/book-generator.js?v=54',
    '/halloween/save-share.js?v=51',
    '/halloween/manifest.json',
    '/halloween/manifest.json?v=8',
    '/halloween/icon-512.png',
    '/halloween/icon-192.png',
    '/halloween/icon-180.png',
    '/halloween/icon-180.png?v=4',
    '/halloween/icon-192.png?v=4',
    '/halloween/icon-512.png?v=4',
    '/halloween/icon-maskable-512.png?v=4',
    '/halloween/tea-favicon-16.png',
    '/halloween/tea-favicon-32.png',
    '/halloween/tea-favicon-48.png',
    '/halloween/favicon.ico',
    '/halloween/favicon.ico?v=3',
    '/halloween/hourglass-tab-16.png',
    '/halloween/hourglass-tab-32.png'
];

// Cache for shared readings (stored separately for offline access)
const READINGS_CACHE = 'halloween-sb-readings-v1';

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
                    .filter((name) => name.startsWith('halloween-soul-blueprint-') && name !== CACHE_NAME)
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
    
    if (!url.pathname.startsWith('/halloween/') && !SHARED_DAILY.includes(url.pathname+url.search)) return;

    // Special handling for API calls to get reading data
    if (url.pathname.includes('/api/get-reading')) {
        event.respondWith(handleReadingApiRequest(event.request));
        return;
    }
    
    // Customer readings are self-contained HTML — never intercept, always serve from network
    if (url.pathname.match(/\/halloween\/r\//)) {
        return;
    }
    
    const readingPage = event.request.mode === 'navigate' && [
        '/halloween/',
        '/halloween/index.html',
        '/halloween/today/',
        '/halloween/today/index.html',
        '/halloween/connections/',
        '/halloween/connections/index.html'
    ].includes(url.pathname);

    // Fetch reading pages from the network so returning visitors receive updates.
    if (readingPage || url.pathname.includes('/halloween/s/') || url.pathname.endsWith('/view.html')) {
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
                            return caches.match('/halloween/index.html');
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
