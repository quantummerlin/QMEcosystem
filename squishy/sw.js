// Soul Blueprint - Service Worker
const CACHE_NAME = 'squishy-soul-blueprint-v145';
const ASSETS_TO_CACHE = [
    '/squishy/art/scene-today-720.webp',
    '/squishy/art/scene-today-1440.webp',
    '/squishy/edition.js?v=6',
    '/squishy/flip-card.js?v=1',
    '/squishy/flip-card.css?v=1',
    '/squishy/world-effects.js?v=1',
    '/squishy/editions/tea-reference.js?v=4',
    '/squishy/art/tea-hero.webp',
    '/squishy/edition.css?v=11',
    '/squishy/',
    '/squishy/index.html',
    '/squishy/quantum-merlin.css?v=15',
    '/squishy/quantum-merlin.css?v=16',
    '/squishy/connections/',
    '/squishy/connections/codes.js?v=1',
    '/squishy/vendor/qrcode.min.js?v=1',
    '/squishy/today/today.css?v=3',
    '/squishy/today/',
    '/squishy/today/today.css?v=7',
    '/squishy/today/synthesis.js?v=2',
    '/squishy/today/today.js?v=22',
    '/squishy/qm-profiles.js',
    '/squishy/bottom-nav.js?v=4',
    '/squishy/connections/connections.css?v=6',
    '/squishy/connections/connections.js?v=6',
    '/squishy/connections/engine.js?v=2',
    '/squishy/art/enchanted-gateway.webp',
    '/squishy/art/celestial-scenes.webp',
    '/squishy/reading-storage.js?v=1',
    '/squishy/reading-backup.js?v=1',
    '/squishy/view.html',
    '/squishy/calculations.js',
    '/squishy/calculations.js?v=54',
    '/squishy/vendor/astronomy.browser.min.js',
    '/squishy/ephemeris.js?v=4',
    '/squishy/readings.js?v=51',
    '/squishy/house-readings.js?v=51',
    '/squishy/deep-house-readings.js?v=51',
    '/squishy/aspect-readings.js?v=51',
    '/squishy/advanced-readings.js?v=52',
    '/squishy/deep-readings.js?v=52',
    '/squishy/deep-planet-readings.js?v=51',
    '/squishy/deep-planet-readings-outer.js?v=51',
    '/squishy/deep-numerology-readings.js?v=51',
    '/squishy/deep-chinese-zodiac-readings.js?v=51',
    '/squishy/deep-chiron-readings.js?v=51',
    '/squishy/deep-lilith-readings.js?v=51',
    '/squishy/deep-node-readings.js?v=51',
    '/squishy/deep-transformative-planet-readings.js?v=51',
    '/squishy/readings-extended.js?v=56',
    '/squishy/love-blueprint.js?v=51',
    '/squishy/age-language.js?v=52',
    '/squishy/life-pattern-readings.js?v=51',
    '/squishy/config.js?v=55',
    '/squishy/book-generator.js?v=54',
    '/squishy/save-share.js?v=51',
    '/squishy/manifest.json',
    '/squishy/manifest.json?v=8',
    '/squishy/icon-512.png',
    '/squishy/icon-192.png',
    '/squishy/icon-180.png',
    '/squishy/icon-180.png?v=4',
    '/squishy/icon-192.png?v=4',
    '/squishy/icon-512.png?v=4',
    '/squishy/icon-maskable-512.png?v=4',
    '/squishy/tea-favicon-16.png',
    '/squishy/tea-favicon-32.png',
    '/squishy/tea-favicon-48.png',
    '/squishy/favicon.ico',
    '/squishy/favicon.ico?v=3',
    '/squishy/hourglass-tab-16.png',
    '/squishy/hourglass-tab-32.png'
];

// Cache for shared readings (stored separately for offline access)
const READINGS_CACHE = 'squishy-sb-readings-v1';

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
                    .filter((name) => name.startsWith('squishy-soul-blueprint-') && name !== CACHE_NAME)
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
    
    if (!url.pathname.startsWith('/squishy/')) return;

    // Special handling for API calls to get reading data
    if (url.pathname.includes('/api/get-reading')) {
        event.respondWith(handleReadingApiRequest(event.request));
        return;
    }
    
    // Customer readings are self-contained HTML — never intercept, always serve from network
    if (url.pathname.match(/\/squishy\/r\//)) {
        return;
    }
    
    const readingPage = event.request.mode === 'navigate' && [
        '/squishy/',
        '/squishy/index.html',
        '/squishy/today/',
        '/squishy/today/index.html',
        '/squishy/connections/',
        '/squishy/connections/index.html'
    ].includes(url.pathname);

    // Fetch reading pages from the network so returning visitors receive updates.
    if (readingPage || url.pathname.includes('/squishy/s/') || url.pathname.endsWith('/view.html')) {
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
                            return caches.match('/squishy/index.html');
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
