const prefix='learning:'+self.registration.scope+':';
const cacheName=prefix+'20261221.1';
const files=['./','index.html','app.js','boot.js','logic.js','lessons.js','guide.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const absolute=s=>new URL(s,self.registration.scope).href;
const local=new Set(files.map(absolute));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(cacheName);
 await c.addAll(files.map(path=>new Request(absolute(path),{cache:'reload'})));
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 url.search='';url.hash='';
 if(!local.has(url.href))return;
 event.respondWith((async()=>{const c=await caches.open(cacheName);return await c.match(url.href)||fetch(event.request)})());
});