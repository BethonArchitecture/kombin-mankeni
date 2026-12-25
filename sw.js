// Önce ağdan alır, internet yoksa önbellekten açar
self.addEventListener('install',e=>e.waitUntil(caches.open('kombin').then(c=>c.addAll(['./','manifest.json','icon-192.png','icon-512.png']))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open('kombin').then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request))));
