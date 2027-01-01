// Soul Blueprint - Service Worker
const CACHE_NAME = 'christmas-soul-blueprint-v171';
const SHARED_DAILY=['/soulblueprint/portrait.css?v=2','/soulblueprint/portrait.js?v=4','/soulblueprint/chapters.js?v=3',"/soulblueprint/reading-storage.js?v=3","/soulblueprint/today/companion.js?v=3","/soulblueprint/today/book.css?v=2","/soulblueprint/today/cycles.js?v=1","/soulblueprint/today/illustrations.js?v=1","/soulblueprint/today/story.js?v=3","/soulblueprint/today/book.js?v=4","/soulblueprint/today/deep-view.js?v=5","/soulblueprint/today/today.js?v=26"];
const ASSETS_TO_CACHE = [
    ...SHARED_DAILY,
    '/christmas/festive-atmosphere.js?v=2',
    '/christmas/art/scene-connections-720.webp',
    '/christmas/art/scene-connections-1440.webp',
    '/christmas/art/scene-hearth-720.webp',
    '/christmas/art/scene-hearth-1440.webp',
    '/christmas/art/scene-journey-720.webp',
    '/christmas/art/scene-journey-1440.webp',
    '/christmas/art/scene-reading-720.webp',
    '/christmas/art/scene-reading-1440.webp',
    '/christmas/art/scene-today-720.webp',
    '/christmas/art/scene-today-1440.webp',
    '/christmas/edition.js?v=6',
    '/christmas/flip-card.js?v=1',
    '/christmas/flip-card.css?v=2',
    '/christmas/editions/tea-reference.js?v=4',
    '/christmas/art/tea-hero.webp',
    '/christmas/edition.css?v=10',
    '/christmas/',
    '/christmas/index.html',
    '/christmas/quantum-merlin.css?v=15',
    '/christmas/quantum-merlin.css?v=16',
    '/christmas/connections/',
    '/christmas/connections/codes.js?v=1',
    '/christmas/vendor/qrcode.min.js?v=1',
    '/christmas/today/',
    '/christmas/today/today.css?v=8',
    '/christmas/today/synthesis.js?v=2',
    '/christmas/today/today.js?v=24',
    '/christmas/today/deep-model.js?v=2',
    '/christmas/today/deep-view.js?v=3',
    '/christmas/today/companion.js?v=2',
    '/christmas/today/deep.css?v=2',
    '/christmas/qm-profiles.js',
    '/christmas/bottom-nav.js?v=4',
    '/christmas/connections/connections.css?v=6',
    '/christmas/connections/connections.js?v=7',
    '/christmas/connections/engine.js?v=2',
    '/christmas/art/enchanted-gateway.webp',
    '/christmas/art/celestial-scenes.webp',
    '/christmas/reading-storage.js?v=2',
    '/christmas/reading-backup.js?v=1',
    '/christmas/view.html',
    '/christmas/calculations.js',
    '/christmas/calculations.js?v=55',
    '/christmas/vendor/astronomy.browser.min.js',
    '/christmas/ephemeris.js?v=5',
    '/christmas/readings.js?v=51',
    '/christmas/house-readings.js?v=51',
    '/christmas/deep-house-readings.js?v=51',
    '/christmas/aspect-readings.js?v=51',
    '/christmas/advanced-readings.js?v=52',
    '/christmas/deep-readings.js?v=52',
    '/christmas/deep-planet-readings.js?v=51',
    '/christmas/deep-planet-readings-outer.js?v=51',
    '/christmas/deep-numerology-readings.js?v=51',
    '/christmas/deep-chinese-zodiac-readings.js?v=51',
    '/christmas/deep-chiron-readings.js?v=51',
    '/christmas/deep-lilith-readings.js?v=51',
    '/christmas/deep-node-readings.js?v=51',
    '/christmas/deep-transformative-planet-readings.js?v=51',
    '/christmas/readings-extended.js?v=56',
    '/christmas/love-blueprint.js?v=51',
    '/christmas/age-language.js?v=52',
    '/christmas/life-pattern-readings.js?v=51',
    '/christmas/config.js?v=55',
    '/christmas/book-generator.js?v=54',
    '/christmas/save-share.js?v=51',
    '/christmas/manifest.json',
    '/christmas/manifest.json?v=8',
    '/christmas/icon-512.png',
    '/christmas/icon-192.png',
    '/christmas/icon-180.png',
    '/christmas/icon-180.png?v=4',
    '/christmas/icon-192.png?v=4',
    '/christmas/icon-512.png?v=4',
    '/christmas/icon-maskable-512.png?v=4',
    '/christmas/tea-favicon-16.png',
    '/christmas/tea-favicon-32.png',
    '/christmas/tea-favicon-48.png',
    '/christmas/favicon.ico',
    '/christmas/favicon.ico?v=3',
    '/christmas/hourglass-tab-16.png',
    '/christmas/hourglass-tab-32.png'
];

// Cache for shared readings (stored separately for offline access)
const READINGS_CACHE = 'christmas-sb-readings-v1';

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
                    .filter((name) => name.startsWith('christmas-soul-blueprint-') && name !== CACHE_NAME)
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
    
    if (!url.pathname.startsWith('/christmas/') && !SHARED_DAILY.includes(url.pathname+url.search)) return;

    // Special handling for API calls to get reading data
    if (url.pathname.includes('/api/get-reading')) {
        event.respondWith(handleReadingApiRequest(event.request));
        return;
    }
    
    // Customer readings are self-contained HTML — never intercept, always serve from network
    if (url.pathname.match(/\/christmas\/r\//)) {
        return;
    }
    
    const readingPage = event.request.mode === 'navigate' && [
        '/christmas/',
        '/christmas/index.html',
        '/christmas/today/',
        '/christmas/today/index.html',
        '/christmas/connections/',
        '/christmas/connections/index.html'
    ].includes(url.pathname);

    // Fetch reading pages from the network so returning visitors receive updates.
    if (readingPage || url.pathname.includes('/christmas/s/') || url.pathname.endsWith('/view.html')) {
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
                            return caches.match('/christmas/index.html');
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
