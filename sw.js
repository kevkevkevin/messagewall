const cacheName = 'message-wall-v1';
const assetsToCache = [
  './',
  './index.html',
  './wall.html',
  './style.css',
  './manifest.webmanifest',
  './bgSustainability.jpg',
  './sansLogo.png',
  './sansImg.png',
  './campaignImage.png',
  './campaignImage-horizontal.png',
  './slidersMessageWall.png',
  './firebase-config.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(assetsToCache))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== cacheName).map(key => caches.delete(key))
    ))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cachedResponse => cachedResponse || fetch(event.request))
  );
});
