// Soul Blueprint - Service Worker
const CACHE_NAME = 'football-soul-blueprint-v165';
const SHARED_DAILY=['/soulblueprint/portrait.css?v=1','/soulblueprint/portrait.js?v=1','/soulblueprint/chapters.js?v=1',"/soulblueprint/reading-storage.js?v=3","/soulblueprint/today/companion.js?v=3","/soulblueprint/today/book.css?v=2","/soulblueprint/today/cycles.js?v=1","/soulblueprint/today/illustrations.js?v=1","/soulblueprint/today/story.js?v=3","/soulblueprint/today/book.js?v=3","/soulblueprint/today/deep-view.js?v=5","/soulblueprint/today/today.js?v=26"];
const ASSETS_TO_CACHE = [
    ...SHARED_DAILY,
    '/football/art/scene-today-720.webp',
    '/football/art/scene-today-1440.webp',
    '/football/edition.js?v=6',
    '/football/flip-card.js?v=1',
    '/football/flip-card.css?v=2',
    '/football/world-effects.js?v=1',
    '/football/editions/tea-reference.js?v=4',
    '/football/art/tea-hero.webp',
    '/football/edition.css?v=11',
    '/football/',
    '/football/index.html',
    '/football/quantum-merlin.css?v=15',
    '/football/quantum-merlin.css?v=16',
    '/football/connections/',
    '/football/connections/codes.js?v=1',
    '/football/vendor/qrcode.min.js?v=1',
    '/football/today/',
    '/football/today/today.css?v=8',
    '/football/today/synthesis.js?v=2',
    '/football/today/today.js?v=24',
    '/football/today/deep-model.js?v=2',
    '/football/today/deep-view.js?v=3',
    '/football/today/companion.js?v=2',
    '/football/today/deep.css?v=2',
    '/football/qm-profiles.js',
    '/football/bottom-nav.js?v=4',
    '/football/connections/connections.css?v=6',
    '/football/connections/connections.js?v=6',
    '/football/connections/engine.js?v=2',
    '/football/art/enchanted-gateway.webp',
    '/football/art/celestial-scenes.webp',
    '/football/reading-storage.js?v=2',
    '/football/reading-backup.js?v=1',
    '/football/view.html',
    '/football/calculations.js',
    '/football/calculations.js?v=54',
    '/football/vendor/astronomy.browser.min.js',
    '/football/ephemeris.js?v=4',
    '/football/readings.js?v=51',
    '/football/house-readings.js?v=51',
    '/football/deep-house-readings.js?v=51',
    '/football/aspect-readings.js?v=51',
    '/football/advanced-readings.js?v=52',
    '/football/deep-readings.js?v=52',
    '/football/deep-planet-readings.js?v=51',
    '/football/deep-planet-readings-outer.js?v=51',
    '/football/deep-numerology-readings.js?v=51',
    '/football/deep-chinese-zodiac-readings.js?v=51',
    '/football/deep-chiron-readings.js?v=51',
    '/football/deep-lilith-readings.js?v=51',
    '/football/deep-node-readings.js?v=51',
    '/football/deep-transformative-planet-readings.js?v=51',
    '/football/readings-extended.js?v=56',
    '/football/love-blueprint.js?v=51',
    '/football/age-language.js?v=52',
    '/football/life-pattern-readings.js?v=51',
    '/football/config.js?v=55',
    '/football/book-generator.js?v=54',
    '/football/save-share.js?v=51',
    '/football/manifest.json',
    '/football/manifest.json?v=8',
    '/football/icon-512.png',
    '/football/icon-192.png',
    '/football/icon-180.png',
    '/football/icon-180.png?v=4',
    '/football/icon-192.png?v=4',
    '/football/icon-512.png?v=4',
    '/football/icon-maskable-512.png?v=4',
    '/football/tea-favicon-16.png',
    '/football/tea-favicon-32.png',
    '/football/tea-favicon-48.png',
    '/football/favicon.ico',
    '/football/favicon.ico?v=3',
    '/football/hourglass-tab-16.png',
    '/football/hourglass-tab-32.png'
];

// Cache for shared readings (stored separately for offline access)
const READINGS_CACHE = 'football-sb-readings-v1';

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
                    .filter((name) => name.startsWith('football-soul-blueprint-') && name !== CACHE_NAME)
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
    
    if (!url.pathname.startsWith('/football/') && !SHARED_DAILY.includes(url.pathname+url.search)) return;

    // Special handling for API calls to get reading data
    if (url.pathname.includes('/api/get-reading')) {
        event.respondWith(handleReadingApiRequest(event.request));
        return;
    }
    
    // Customer readings are self-contained HTML — never intercept, always serve from network
    if (url.pathname.match(/\/football\/r\//)) {
        return;
    }
    
    const readingPage = event.request.mode === 'navigate' && [
        '/football/',
        '/football/index.html',
        '/football/today/',
        '/football/today/index.html',
        '/football/connections/',
        '/football/connections/index.html'
    ].includes(url.pathname);

    // Fetch reading pages from the network so returning visitors receive updates.
    if (readingPage || url.pathname.includes('/football/s/') || url.pathname.endsWith('/view.html')) {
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
                            return caches.match('/football/index.html');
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
