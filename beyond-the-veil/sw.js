// Soul Blueprint - Service Worker
const CACHE_NAME = 'beyond-the-veil-soul-blueprint-v170';
const SHARED_DAILY=['/soulblueprint/portrait.css?v=2','/soulblueprint/portrait.js?v=4','/soulblueprint/chapters.js?v=3',"/soulblueprint/reading-storage.js?v=3","/soulblueprint/today/companion.js?v=3","/soulblueprint/today/book.css?v=2","/soulblueprint/today/cycles.js?v=1","/soulblueprint/today/illustrations.js?v=1","/soulblueprint/today/story.js?v=3","/soulblueprint/today/book.js?v=3","/soulblueprint/today/deep-view.js?v=5","/soulblueprint/today/today.js?v=26"];
const ASSETS_TO_CACHE = [
    ...SHARED_DAILY,
    '/beyond-the-veil/casebook/',
    '/beyond-the-veil/casebook/index.html',
    '/beyond-the-veil/casebook/veil.css',
    '/beyond-the-veil/casebook/veil-engine.js',
    '/beyond-the-veil/casebook/veil.js',
    '/beyond-the-veil/casebook/group-engine.js',
    '/beyond-the-veil/art/scene-connections-720.webp',
    '/beyond-the-veil/art/scene-connections-1440.webp',
    '/beyond-the-veil/art/scene-reading-720.webp',
    '/beyond-the-veil/art/scene-reading-1440.webp',
    '/beyond-the-veil/art/scene-today-720.webp',
    '/beyond-the-veil/art/scene-today-1440.webp',
    '/beyond-the-veil/edition.js?v=6',
    '/beyond-the-veil/flip-card.js?v=1',
    '/beyond-the-veil/flip-card.css?v=2',
    '/beyond-the-veil/world-effects.js?v=1',
    '/beyond-the-veil/editions/tea-reference.js?v=4',
    '/beyond-the-veil/art/tea-hero.webp',
    '/beyond-the-veil/edition.css?v=11',
    '/beyond-the-veil/',
    '/beyond-the-veil/index.html',
    '/beyond-the-veil/quantum-merlin.css?v=15',
    '/beyond-the-veil/quantum-merlin.css?v=16',
    '/beyond-the-veil/connections/',
    '/beyond-the-veil/connections/codes.js?v=1',
    '/beyond-the-veil/vendor/qrcode.min.js?v=1',
    '/beyond-the-veil/today/',
    '/beyond-the-veil/today/today.css?v=8',
    '/beyond-the-veil/today/synthesis.js?v=2',
    '/beyond-the-veil/today/today.js?v=24',
    '/beyond-the-veil/today/deep-model.js?v=2',
    '/beyond-the-veil/today/deep-view.js?v=3',
    '/beyond-the-veil/today/deep.css?v=2',
    '/beyond-the-veil/today/companion.js?v=2',
    '/beyond-the-veil/qm-profiles.js',
    '/beyond-the-veil/bottom-nav.js?v=4',
    '/beyond-the-veil/connections/connections.css?v=6',
    '/beyond-the-veil/connections/connections.js?v=6',
    '/beyond-the-veil/connections/engine.js?v=2',
    '/beyond-the-veil/art/enchanted-gateway.webp',
    '/beyond-the-veil/art/celestial-scenes.webp',
    '/beyond-the-veil/reading-storage.js?v=2',
    '/beyond-the-veil/reading-backup.js?v=1',
    '/beyond-the-veil/view.html',
    '/beyond-the-veil/calculations.js',
    '/beyond-the-veil/calculations.js?v=54',
    '/beyond-the-veil/vendor/astronomy.browser.min.js',
    '/beyond-the-veil/ephemeris.js?v=4',
    '/beyond-the-veil/readings.js?v=51',
    '/beyond-the-veil/house-readings.js?v=51',
    '/beyond-the-veil/deep-house-readings.js?v=51',
    '/beyond-the-veil/aspect-readings.js?v=51',
    '/beyond-the-veil/advanced-readings.js?v=52',
    '/beyond-the-veil/deep-readings.js?v=52',
    '/beyond-the-veil/deep-planet-readings.js?v=51',
    '/beyond-the-veil/deep-planet-readings-outer.js?v=51',
    '/beyond-the-veil/deep-numerology-readings.js?v=51',
    '/beyond-the-veil/deep-chinese-zodiac-readings.js?v=51',
    '/beyond-the-veil/deep-chiron-readings.js?v=51',
    '/beyond-the-veil/deep-lilith-readings.js?v=51',
    '/beyond-the-veil/deep-node-readings.js?v=51',
    '/beyond-the-veil/deep-transformative-planet-readings.js?v=51',
    '/beyond-the-veil/readings-extended.js?v=56',
    '/beyond-the-veil/love-blueprint.js?v=51',
    '/beyond-the-veil/age-language.js?v=52',
    '/beyond-the-veil/life-pattern-readings.js?v=51',
    '/beyond-the-veil/config.js?v=55',
    '/beyond-the-veil/book-generator.js?v=54',
    '/beyond-the-veil/save-share.js?v=51',
    '/beyond-the-veil/manifest.json',
    '/beyond-the-veil/manifest.json?v=8',
    '/beyond-the-veil/icon-512.png',
    '/beyond-the-veil/icon-192.png',
    '/beyond-the-veil/icon-180.png',
    '/beyond-the-veil/icon-180.png?v=4',
    '/beyond-the-veil/icon-192.png?v=4',
    '/beyond-the-veil/icon-512.png?v=4',
    '/beyond-the-veil/icon-maskable-512.png?v=4',
    '/beyond-the-veil/tea-favicon-16.png',
    '/beyond-the-veil/tea-favicon-32.png',
    '/beyond-the-veil/tea-favicon-48.png',
    '/beyond-the-veil/favicon.ico',
    '/beyond-the-veil/favicon.ico?v=3',
    '/beyond-the-veil/hourglass-tab-16.png',
    '/beyond-the-veil/hourglass-tab-32.png'
];

// Cache for shared readings (stored separately for offline access)
const READINGS_CACHE = 'beyond-the-veil-sb-readings-v1';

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
                    .filter((name) => name.startsWith('beyond-the-veil-soul-blueprint-') && name !== CACHE_NAME)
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
    
    if (!url.pathname.startsWith('/beyond-the-veil/') && !SHARED_DAILY.includes(url.pathname+url.search)) return;

    // Special handling for API calls to get reading data
    if (url.pathname.includes('/api/get-reading')) {
        event.respondWith(handleReadingApiRequest(event.request));
        return;
    }
    
    // Customer readings are self-contained HTML — never intercept, always serve from network
    if (url.pathname.match(/\/beyond-the-veil\/r\//)) {
        return;
    }
    
    const readingPage = event.request.mode === 'navigate' && [
        '/beyond-the-veil/',
        '/beyond-the-veil/index.html',
        '/beyond-the-veil/today/',
        '/beyond-the-veil/today/index.html',
        '/beyond-the-veil/connections/',
        '/beyond-the-veil/connections/index.html'
    ].includes(url.pathname);

    // Fetch reading pages from the network so returning visitors receive updates.
    if (readingPage || url.pathname.includes('/beyond-the-veil/s/') || url.pathname.endsWith('/view.html')) {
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
                            return caches.match('/beyond-the-veil/index.html');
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
