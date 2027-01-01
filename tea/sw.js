// Soul Blueprint - Service Worker
const CACHE_NAME = 'steeped-soul-blueprint-v170';
const SHARED_DAILY=['/soulblueprint/portrait.css?v=2','/soulblueprint/portrait.js?v=4','/soulblueprint/chapters.js?v=3',"/soulblueprint/reading-storage.js?v=3","/soulblueprint/today/companion.js?v=3","/soulblueprint/today/book.css?v=2","/soulblueprint/today/cycles.js?v=1","/soulblueprint/today/illustrations.js?v=1","/soulblueprint/today/story.js?v=3","/soulblueprint/today/book.js?v=3","/soulblueprint/today/deep-view.js?v=5","/soulblueprint/today/today.js?v=26"];
const ASSETS_TO_CACHE = [
    ...SHARED_DAILY,
    '/tea/edition.js?v=6',
    '/tea/flip-card.js?v=1',
    '/tea/flip-card.css?v=2',
    '/tea/editions/tea-reference.js?v=4',
    '/tea/art/tea-hero.webp',
    '/tea/edition.css?v=5',
    '/tea/',
    '/tea/index.html',
    '/tea/quantum-merlin.css?v=15',
    '/tea/quantum-merlin.css?v=16',
    '/tea/connections/',
    '/tea/connections/codes.js?v=1',
    '/tea/vendor/qrcode.min.js?v=1',
    '/tea/today/',
    '/tea/today/today.css?v=8',
    '/tea/today/synthesis.js?v=2',
    '/tea/today/today.js?v=24',
    '/tea/today/deep-model.js?v=2',
    '/tea/today/deep-view.js?v=3',
    '/tea/today/companion.js?v=2',
    '/tea/today/deep.css?v=2',
    '/tea/qm-profiles.js',
    '/tea/bottom-nav.js?v=4',
    '/tea/connections/connections.css?v=6',
    '/tea/connections/connections.js?v=6',
    '/tea/connections/engine.js?v=2',
    '/tea/art/enchanted-gateway.webp',
    '/tea/art/celestial-scenes.webp',
    '/tea/reading-storage.js?v=2',
    '/tea/reading-backup.js?v=1',
    '/tea/view.html',
    '/tea/calculations.js',
    '/tea/calculations.js?v=54',
    '/tea/vendor/astronomy.browser.min.js',
    '/tea/ephemeris.js?v=4',
    '/tea/readings.js?v=51',
    '/tea/house-readings.js?v=51',
    '/tea/deep-house-readings.js?v=51',
    '/tea/aspect-readings.js?v=51',
    '/tea/advanced-readings.js?v=52',
    '/tea/deep-readings.js?v=52',
    '/tea/deep-planet-readings.js?v=51',
    '/tea/deep-planet-readings-outer.js?v=51',
    '/tea/deep-numerology-readings.js?v=51',
    '/tea/deep-chinese-zodiac-readings.js?v=51',
    '/tea/deep-chiron-readings.js?v=51',
    '/tea/deep-lilith-readings.js?v=51',
    '/tea/deep-node-readings.js?v=51',
    '/tea/deep-transformative-planet-readings.js?v=51',
    '/tea/readings-extended.js?v=56',
    '/tea/love-blueprint.js?v=51',
    '/tea/age-language.js?v=52',
    '/tea/life-pattern-readings.js?v=51',
    '/tea/config.js?v=55',
    '/tea/book-generator.js?v=54',
    '/tea/save-share.js?v=51',
    '/tea/manifest.json',
    '/tea/manifest.json?v=8',
    '/tea/icon-512.png',
    '/tea/icon-192.png',
    '/tea/icon-180.png',
    '/tea/icon-180.png?v=4',
    '/tea/icon-192.png?v=4',
    '/tea/icon-512.png?v=4',
    '/tea/icon-maskable-512.png?v=4',
    '/tea/tea-favicon-16.png',
    '/tea/tea-favicon-32.png',
    '/tea/tea-favicon-48.png',
    '/tea/favicon.ico',
    '/tea/favicon.ico?v=3',
    '/tea/hourglass-tab-16.png',
    '/tea/hourglass-tab-32.png'
];

// Cache for shared readings (stored separately for offline access)
const READINGS_CACHE = 'steeped-sb-readings-v1';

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
                    .filter((name) => name.startsWith('steeped-soul-blueprint-') && name !== CACHE_NAME)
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
    
    if (!url.pathname.startsWith('/tea/') && !SHARED_DAILY.includes(url.pathname+url.search)) return;

    // Special handling for API calls to get reading data
    if (url.pathname.includes('/api/get-reading')) {
        event.respondWith(handleReadingApiRequest(event.request));
        return;
    }
    
    // Customer readings are self-contained HTML — never intercept, always serve from network
    if (url.pathname.match(/\/tea\/r\//)) {
        return;
    }
    
    const readingPage = event.request.mode === 'navigate' && [
        '/tea/',
        '/tea/index.html',
        '/tea/today/',
        '/tea/today/index.html',
        '/tea/connections/',
        '/tea/connections/index.html'
    ].includes(url.pathname);

    // Fetch reading pages from the network so returning visitors receive updates.
    if (readingPage || url.pathname.includes('/tea/s/') || url.pathname.endsWith('/view.html')) {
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
                            return caches.match('/tea/index.html');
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
