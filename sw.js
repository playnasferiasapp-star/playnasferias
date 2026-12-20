const C='pnf-web-1.18',F=['./',"icon-180.png","icon-192.png","icon-512.png","index.html","lib/jsQR.js","lib/pdf.min.js","lib/pdf.worker.min.js","manifest.webmanifest"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(x=>{if(x.ok&&new URL(r.url).pathname.includes('/lib/')){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>r.mode==='navigate'?caches.match('./'):Response.error())))});
