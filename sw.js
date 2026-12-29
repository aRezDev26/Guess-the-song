const V="beathunch-3",FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","privacy.html"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);if(r.method!="GET"||u.origin!=location.origin)return;
 // nunca guardar endereços com parâmetros (código da sala, login do Spotify)
 e.respondWith(fetch(r).then(res=>{if(res.ok&&!u.search){const c=res.clone();caches.open(V).then(k=>k.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode=="navigate"?caches.match("index.html"):Response.error()))));
});
