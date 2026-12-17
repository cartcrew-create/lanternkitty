const C='lanternkitty-0cf5d2a6be',F=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "fonts/Inter-400.woff2", "fonts/PixelifySans-500.woff2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&new URL(e.request.url).origin==location.origin){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp))}return n})))});
