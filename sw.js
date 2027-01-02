/**
 * SmartTask Manager - Service Worker (Offline & PWA Caching)
 */

const CACHE_NAME = 'smarttask-v2';
const PRECACHE_ASSETS = [
    './',
    './index.html',
    './dashboard.html',
    './tasks.html',
    './companies.html',
    './career-focus.html',
    './calendar.html',
    './payments.html',
    './settings.html',
    './css/style.css',
    './css/responsive.css',
    './js/utils.js',
    './js/storage.js',
    './js/legacy-route.js',
    './assets/favicon.svg'
];

// Install Event - Pre-cache core assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(PRECACHE_ASSETS);
        }).then(() => self.skipWaiting())
    );
});

// Activate Event - Clean up old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((name) => {
                    if (name !== CACHE_NAME) {
                        return caches.delete(name);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

// Fetch Event - Network-first strategy keeps deployed pages and assets current.
self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    const requestUrl = new URL(event.request.url);
    const scopeUrl = new URL(self.registration.scope);
    if (requestUrl.origin !== scopeUrl.origin || !requestUrl.pathname.startsWith(scopeUrl.pathname)) return;

    event.respondWith(
        fetch(event.request).then((networkResponse) => {
            if (networkResponse.ok) {
                event.waitUntil(
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkResponse.clone()))
                );
            }
            return networkResponse;
        }).catch((error) => caches.open(CACHE_NAME).then(async (cache) => {
            const cachedResponse = await cache.match(event.request);
            if (cachedResponse) return cachedResponse;
            throw error;
        }))
    );
});
