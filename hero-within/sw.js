// Soul Blueprint - Service Worker
const CACHE_NAME = 'hero-within-soul-blueprint-v168';
const SHARED_DAILY=['/soulblueprint/portrait.css?v=1','/soulblueprint/portrait.js?v=2','/soulblueprint/chapters.js?v=3',"/soulblueprint/reading-storage.js?v=3","/soulblueprint/today/companion.js?v=3","/soulblueprint/today/book.css?v=2","/soulblueprint/today/cycles.js?v=1","/soulblueprint/today/illustrations.js?v=1","/soulblueprint/today/story.js?v=3","/soulblueprint/today/book.js?v=3","/soulblueprint/today/deep-view.js?v=5","/soulblueprint/today/today.js?v=26"];
const ASSETS_TO_CACHE = [
    ...SHARED_DAILY,
    '/hero-within/hq/',
    '/hero-within/hq/index.html',
    '/hero-within/hq/hero.css',
    '/hero-within/hq/hero-engine.js',
    '/hero-within/hq/hero-builder.js',
    '/hero-within/hq/group-engine.js',
    '/hero-within/art/scene-connections-720.webp',
    '/hero-within/art/scene-connections-1440.webp',
    '/hero-within/art/scene-reading-720.webp',
    '/hero-within/art/scene-reading-1440.webp',
    '/hero-within/art/scene-today-720.webp',
    '/hero-within/art/scene-today-1440.webp',
    '/hero-within/edition.js?v=6',
    '/hero-within/flip-card.js?v=1',
    '/hero-within/flip-card.css?v=2',
    '/hero-within/world-effects.js?v=1',
    '/hero-within/editions/tea-reference.js?v=4',
    '/hero-within/art/tea-hero.webp',
    '/hero-within/edition.css?v=11',
    '/hero-within/',
    '/hero-within/index.html',
    '/hero-within/quantum-merlin.css?v=15',
    '/hero-within/quantum-merlin.css?v=16',
    '/hero-within/connections/',
    '/hero-within/connections/codes.js?v=1',
    '/hero-within/vendor/qrcode.min.js?v=1',
    '/hero-within/today/',
    '/hero-within/today/today.css?v=8',
    '/hero-within/today/synthesis.js?v=2',
    '/hero-within/today/today.js?v=24',
    '/hero-within/today/deep-model.js?v=2',
    '/hero-within/today/deep-view.js?v=3',
    '/hero-within/today/deep.css?v=2',
    '/hero-within/today/companion.js?v=2',
    '/hero-within/qm-profiles.js',
    '/hero-within/bottom-nav.js?v=4',
    '/hero-within/connections/connections.css?v=6',
    '/hero-within/connections/connections.js?v=6',
    '/hero-within/connections/engine.js?v=2',
    '/hero-within/art/enchanted-gateway.webp',
    '/hero-within/art/celestial-scenes.webp',
    '/hero-within/reading-storage.js?v=2',
    '/hero-within/reading-backup.js?v=1',
    '/hero-within/view.html',
    '/hero-within/calculations.js',
    '/hero-within/calculations.js?v=54',
    '/hero-within/vendor/astronomy.browser.min.js',
    '/hero-within/ephemeris.js?v=4',
    '/hero-within/readings.js?v=51',
    '/hero-within/house-readings.js?v=51',
    '/hero-within/deep-house-readings.js?v=51',
    '/hero-within/aspect-readings.js?v=51',
    '/hero-within/advanced-readings.js?v=52',
    '/hero-within/deep-readings.js?v=52',
    '/hero-within/deep-planet-readings.js?v=51',
    '/hero-within/deep-planet-readings-outer.js?v=51',
    '/hero-within/deep-numerology-readings.js?v=51',
    '/hero-within/deep-chinese-zodiac-readings.js?v=51',
    '/hero-within/deep-chiron-readings.js?v=51',
    '/hero-within/deep-lilith-readings.js?v=51',
    '/hero-within/deep-node-readings.js?v=51',
    '/hero-within/deep-transformative-planet-readings.js?v=51',
    '/hero-within/readings-extended.js?v=56',
    '/hero-within/love-blueprint.js?v=51',
    '/hero-within/age-language.js?v=52',
    '/hero-within/life-pattern-readings.js?v=51',
    '/hero-within/config.js?v=55',
    '/hero-within/book-generator.js?v=54',
    '/hero-within/save-share.js?v=51',
    '/hero-within/manifest.json',
    '/hero-within/manifest.json?v=8',
    '/hero-within/icon-512.png',
    '/hero-within/icon-192.png',
    '/hero-within/icon-180.png',
    '/hero-within/icon-180.png?v=4',
    '/hero-within/icon-192.png?v=4',
    '/hero-within/icon-512.png?v=4',
    '/hero-within/icon-maskable-512.png?v=4',
    '/hero-within/tea-favicon-16.png',
    '/hero-within/tea-favicon-32.png',
    '/hero-within/tea-favicon-48.png',
    '/hero-within/favicon.ico',
    '/hero-within/favicon.ico?v=3',
    '/hero-within/hourglass-tab-16.png',
    '/hero-within/hourglass-tab-32.png'
];

// Cache for shared readings (stored separately for offline access)
const READINGS_CACHE = 'hero-within-sb-readings-v1';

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
                    .filter((name) => name.startsWith('hero-within-soul-blueprint-') && name !== CACHE_NAME)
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
    
    if (!url.pathname.startsWith('/hero-within/') && !SHARED_DAILY.includes(url.pathname+url.search)) return;

    // Special handling for API calls to get reading data
    if (url.pathname.includes('/api/get-reading')) {
        event.respondWith(handleReadingApiRequest(event.request));
        return;
    }
    
    // Customer readings are self-contained HTML — never intercept, always serve from network
    if (url.pathname.match(/\/hero-within\/r\//)) {
        return;
    }
    
    const readingPage = event.request.mode === 'navigate' && [
        '/hero-within/',
        '/hero-within/index.html',
        '/hero-within/today/',
        '/hero-within/today/index.html',
        '/hero-within/connections/',
        '/hero-within/connections/index.html'
    ].includes(url.pathname);

    // Fetch reading pages from the network so returning visitors receive updates.
    if (readingPage || url.pathname.includes('/hero-within/s/') || url.pathname.endsWith('/view.html')) {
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
                            return caches.match('/hero-within/index.html');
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
