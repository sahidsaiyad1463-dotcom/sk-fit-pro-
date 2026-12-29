const CACHE='sk-fit-pro-v7-2-0';
const CORE=[
 './',
 './index.html',
 './v5.1-update.js',
 './v5.2-update.js',
 './v5.2-meals-plus.js',
 './v5.5-update.js',
 './v6-update.js',
 './v7-update.js',
 './v7.1-update.js',
 './v7.2-update.js',
 './manifest.webmanifest',
 './icon-192.png',
 './icon-512.png'
];

self.addEventListener('install',e=>{
 e.waitUntil(
  caches.open(CACHE).then(c=>c.addAll(CORE))
 );
 self.skipWaiting();
});

self.addEventListener('activate',e=>{
 e.waitUntil(
  caches.keys().then(keys=>
   Promise.all(
    keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))
   )
  )
 );
 self.clients.claim();
});

self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;

 e.respondWith(
  caches.match(e.request).then(hit=>
   hit||fetch(e.request).then(res=>{
    if(res.ok){
     const copy=res.clone();
     caches.open(CACHE).then(c=>c.put(e.request,copy));
    }
    return res;
   }).catch(()=>caches.match('./index.html'))
  )
 );
});
