const CACHE_NAME = 'knife-collection-v1';
const ASSETS = [
    '/',
    '/index.html',
    '/manifest.json',
    '/icon-192.png',
    '/icon-512.png'
];

// Installation - mise en cache des assets
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

// Activation - nettoyage des anciens caches
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys.filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            );
        }).then(() => self.clients.claim())
    );
});

// Fetch - servir depuis le cache, sinon réseau
self.addEventListener('fetch', (e) => {
    // Ignorer les requêtes non-GET
    if (e.request.method !== 'GET') return;
    
    // Ignorer les requêtes vers des APIs externes
    if (!e.request.url.startsWith(self.location.origin)) {
        // Sauf Google Fonts qu'on peut cacher
        if (!e.request.url.includes('fonts.googleapis.com') && 
            !e.request.url.includes('fonts.gstatic.com')) {
            return;
        }
    }
    
    e.respondWith(
        caches.match(e.request)
            .then(cached => {
                // Stratégie: Cache first, puis réseau en fallback
                if (cached) {
                    // Mettre à jour le cache en arrière-plan
                    fetch(e.request).then(response => {
                        if (response && response.status === 200) {
                            caches.open(CACHE_NAME).then(cache => {
                                cache.put(e.request, response);
                            });
                        }
                    }).catch(() => {});
                    return cached;
                }
                
                // Pas en cache, aller sur le réseau
                return fetch(e.request).then(response => {
                    // Ne pas cacher les erreurs
                    if (!response || response.status !== 200) {
                        return response;
                    }
                    
                    // Cloner la réponse pour le cache
                    const responseToCache = response.clone();
                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(e.request, responseToCache);
                    });
                    
                    return response;
                });
            })
            .catch(() => {
                // Fallback offline
                if (e.request.mode === 'navigate') {
                    return caches.match('/index.html');
                }
            })
    );
});
