self.addEventListener('install', e => {
  console.log('Service worker installato');
});
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request));
});
