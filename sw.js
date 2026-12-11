// Retired: the app now lives at ./app/. Clean up the old root worker.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k==="rise-v1").map(k=>caches.delete(k)))).then(()=>self.registration.unregister())));
