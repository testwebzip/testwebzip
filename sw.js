const C='jc-zip-to-apk-v61',A=['./','index.html','manifest.webmanifest','icon.svg','store.js','godot.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))))});

;(function jcSw(){const had=!!self.registration.active;
 self.addEventListener('install',()=>self.skipWaiting());
 self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();
  for(const n of await caches.keys()){const c=await caches.open(n);
   for(const q of await c.keys())if(q.url.startsWith(self.registration.scope))try{const r=await fetch(q.url,{cache:'reload'});if(r.ok)await c.put(q,r);else if(r.status===404)await c.delete(q)}catch(x){}}
  if(had)for(const w of await self.clients.matchAll({type:'window'}))w.navigate(w.url).catch(()=>{})})()))})(); /* myblbs3a */
