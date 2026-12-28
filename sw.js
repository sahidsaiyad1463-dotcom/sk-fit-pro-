const CACHE='sk-fit-pro-v5-5';
const CORE=[
 './','./index.html','./v5.1-update.js','./v5.2-update.js',
 './v5.2-meals-plus.js','./v5.5-update.js','./manifest.webmanifest',
 './icon-192.png','./icon-512.png',
 './assets/recipes/recipe-01.jpg','./assets/recipes/recipe-02.jpg',
 './assets/recipes/recipe-03.jpg','./assets/recipes/recipe-04.jpg',
 './assets/recipes/recipe-05.jpg','./assets/recipes/recipe-06.jpg',
 './assets/recipes/recipe-07.jpg','./assets/recipes/recipe-08.jpg',
 './assets/recipes/recipe-09.jpg','./assets/recipes/recipe-10.jpg',
 './assets/recipes/recipe-11.jpg','./assets/recipes/recipe-12.jpg'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return res}).catch(()=>caches.match('./index.html'))));
});
