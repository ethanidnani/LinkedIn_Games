// Minimal service worker — its only job is to exist, so Chrome/Android
// consider this site installable to the home screen. It doesn't cache
// anything or change how the site behaves.
self.addEventListener('fetch', ()=>{});
