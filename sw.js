const prefix='orbit:'+self.registration.scope,version=prefix+'v1'
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon180.png','./icon192.png','./icon512.png'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(fetch(e.request).catch(async()=>{let cache=await caches.open(version);return await cache.match(e.request,{ignoreSearch:true})|| (e.request.mode==='navigate'?cache.match('./index.html'):Response.error())}))
})
