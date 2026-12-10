const C='cc-49b28f7b50',F=["./", "index.html", "html-to-image.js", "jspdf.umd.min.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 // page : réseau d'abord (une mise à jour s'affiche au premier rechargement), cache si hors réseau ; le reste : cache d'abord
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request.url,{cache:'no-store',credentials:'same-origin'}).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put('./',k));return r}).catch(()=>caches.match('./')));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
