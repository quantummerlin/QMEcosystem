// Soul Blueprint - Service Worker
const CACHE_NAME = 'soul-blueprint-v164';
const ASSETS_TO_CACHE = ['/soulblueprint/portrait.css?v=2','/soulblueprint/portrait.js?v=4','/soulblueprint/chapters.js?v=3',
    '/soulblueprint/today/cycles.js?v=1',
    '/soulblueprint/today/illustrations.js?v=1',
    '/soulblueprint/today/story.js?v=3',
    '/soulblueprint/today/book.js?v=3',
    '/soulblueprint/today/book.css?v=2',
    '/soulblueprint/',
    '/soulblueprint/index.html',
    '/soulblueprint/quantum-merlin.css?v=15',
    '/soulblueprint/quantum-merlin.css?v=16',
    '/soulblueprint/connections/',
    '/soulblueprint/connections/codes.js?v=1',
    '/soulblueprint/vendor/qrcode.min.js?v=1',
    '/soulblueprint/today/',
    '/soulblueprint/today/today.css?v=8',
    '/soulblueprint/today/synthesis.js?v=2',
    '/soulblueprint/today/today.js?v=26',
    '/soulblueprint/today/deep-model.js?v=2',
    '/soulblueprint/today/deep-view.js?v=5',
    '/soulblueprint/today/companion.js?v=3',
    '/soulblueprint/today/deep.css?v=2',
    '/js/qm-profiles.js',
    '/soulblueprint/bottom-nav.js?v=2',
    '/soulblueprint/bottom-nav.js?v=3',
    '/soulblueprint/connections/connections.css?v=6',
    '/soulblueprint/connections/connections.js?v=4',
    '/soulblueprint/connections/engine.js?v=2',
    '/soulblueprint/art/enchanted-gateway.webp',
    '/soulblueprint/art/celestial-scenes.webp',
    '/soulblueprint/reading-storage.js?v=2',
    '/soulblueprint/reading-storage.js?v=3',
    '/soulblueprint/reading-backup.js?v=1',
    '/soulblueprint/view.html',
    '/soulblueprint/calculations.js',
    '/soulblueprint/calculations.js?v=54',
    '/soulblueprint/vendor/astronomy.browser.min.js',
    '/soulblueprint/ephemeris.js?v=4',
    '/soulblueprint/readings.js?v=51',
    '/soulblueprint/house-readings.js?v=51',
    '/soulblueprint/deep-house-readings.js?v=51',
    '/soulblueprint/aspect-readings.js?v=51',
    '/soulblueprint/advanced-readings.js?v=52',
    '/soulblueprint/deep-readings.js?v=52',
    '/soulblueprint/deep-planet-readings.js?v=51',
    '/soulblueprint/deep-planet-readings-outer.js?v=51',
    '/soulblueprint/deep-numerology-readings.js?v=51',
    '/soulblueprint/deep-chinese-zodiac-readings.js?v=51',
    '/soulblueprint/deep-chiron-readings.js?v=51',
    '/soulblueprint/deep-lilith-readings.js?v=51',
    '/soulblueprint/deep-node-readings.js?v=51',
    '/soulblueprint/deep-transformative-planet-readings.js?v=51',
    '/soulblueprint/readings-extended.js?v=56',
    '/soulblueprint/love-blueprint.js?v=51',
    '/soulblueprint/age-language.js?v=52',
    '/soulblueprint/life-pattern-readings.js?v=51',
    '/soulblueprint/config.js?v=55',
    '/soulblueprint/book-generator.js?v=54',
    '/soulblueprint/save-share.js?v=51',
    '/soulblueprint/manifest.json',
    '/soulblueprint/manifest.json?v=6',
    '/soulblueprint/icon-512.png',
    '/soulblueprint/icon-192.png',
    '/soulblueprint/icon-180.png',
    '/soulblueprint/icon-180.png?v=3',
    '/soulblueprint/icon-192.png?v=3',
    '/soulblueprint/icon-512.png?v=3',
    '/soulblueprint/favicon.ico',
    '/soulblueprint/favicon.ico?v=3',
    '/soulblueprint/hourglass-tab-16.png',
    '/soulblueprint/hourglass-tab-32.png'
];

// Cache for shared readings (stored separately for offline access)
const READINGS_CACHE = 'sb-readings-v1';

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
                    .filter((name) => name.startsWith('soul-blueprint-') && name !== CACHE_NAME)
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
    
    if (url.pathname.startsWith('/api/qm-connect/')) return;

    // Special handling for API calls to get reading data
    if (url.pathname.includes('/api/get-reading')) {
        event.respondWith(handleReadingApiRequest(event.request));
        return;
    }
    
    // Customer readings are self-contained HTML — never intercept, always serve from network
    if (url.pathname.match(/\/soulblueprint\/r\//)) {
        return;
    }
    
    const readingPage = event.request.mode === 'navigate' && [
        '/soulblueprint/',
        '/soulblueprint/index.html',
        '/soulblueprint/today/',
        '/soulblueprint/today/index.html',
        '/soulblueprint/connections/',
        '/soulblueprint/connections/index.html'
    ].includes(url.pathname);

    // Fetch reading pages from the network so returning visitors receive updates.
    if (readingPage || url.pathname.includes('/soulblueprint/s/') || url.pathname.endsWith('/view.html')) {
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
                            return caches.match('/soulblueprint/index.html');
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
