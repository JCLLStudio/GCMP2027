const CACHE='gcmp2027-v7';
const ASSETS=['./','./index.html','./css/styles.css','./js/course-content.js','./js/app.js','./manifest.webmanifest','./assets/icon.svg','./html/module-01.html','./html/module-02.html','./html/module-03.html','./html/module-04.html','./html/module-05.html','./html/module-06.html','./html/module-07.html','./html/module-08.html','./html/module-09.html','./html/module-10.html'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('gcmp2027-')&&key!==CACHE).map(key=>caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin)return;
  event.respondWith(caches.match(event.request).then(cached=>{
    if(cached)return cached;
    return fetch(event.request).then(response=>{
      if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
      return response;
    }).catch(()=>event.request.mode==='navigate'?caches.match('./index.html'):Response.error());
  }));
});