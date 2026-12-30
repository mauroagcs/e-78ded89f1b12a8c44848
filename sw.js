// Rede primeiro (até 2,5 s), cache se estiver sem internet: conteúdo novo aparece sem reinstalar.
const C="estudo-1",F=["./","d.bin","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("estudo-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C),g=await c.match(e.request,{ignoreSearch:true});
    const r=fetch(e.request,{cache:"no-cache"}).then(x=>{if(x.ok)c.put(e.request,x.clone());return x});
    if(!g)return r;r.catch(()=>{});return Promise.race([r.catch(()=>g),new Promise(s=>setTimeout(()=>s(g),2500))])})())});
