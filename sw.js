// const CACHE_NAME = 'attention-v1';
// const ASSETS = [
//   '/leading/',
//   '/leading/index.html',
//   '/leading/login.html',
//   '/leading/register.html',
//   '/leading/feed.html',
//   '/leading/leading.css',
//   '/leading/style.css',
//   '/leading/register.css',
//   '/leading/login.js',
//   '/leading/register.js',
//   '/leading/script.js',
//   '/leading/logo192.png',
//   '/leading/logo512.png'
// ];

// self.addEventListener('install', (event) => {
//   event.waitUntil(
//     caches.open(CACHE_NAME).then((cache) => {
//       return cache.addAll(ASSETS);
//     }).then(() => self.skipWaiting()) // Принудительно активируем сразу
//   );
// });

// self.addEventListener('activate', (event) => {
//   event.waitUntil(
//     caches.keys().then((keys) => {
//       return Promise.all(
//         keys.map((key) => {
//           if (key !== CACHE_NAME) {
//             return caches.delete(key);
//           }
//         })
//       );
//     }).then(() => self.clients.claim()) // Берем под контроль открытые вкладки
//   );
// });

// self.addEventListener('fetch', (event) => {
//   event.respondWith(
//     caches.match(event.request).then((cachedResponse) => {
//       return cachedResponse || fetch(event.request);
//     })
//   );
// });







const CACHE_NAME = 'attention-v2';
const ASSETS = [
  './',
  './index.html',
  './login.html',
  './register.html',
  './feed.html',
  './profile1.html',
  './leading.css',
  './style.css',
  './register.css',
  './profile1.css',
  './login.js',
  './register.js',
  './script.js',
  './profile1.js',
  './logo192.png',
  './logo512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Сначала запрашиваем свежий файл из сети, при офлайне берем из кэша
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        return caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, networkResponse.clone());
          return networkResponse;
        });
      })
      .catch(() => caches.match(event.request))
  );
});
