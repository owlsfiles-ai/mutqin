const C='mutqin-v2-20261229';
self.addEventListener('install',e=>e.waitUntil(
  caches.open(C).then(c=>c.addAll(['./','./index.html','./app.js?v=20261229b','./style.css','./manifest.webmanifest']))
  .then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  /* الشبكة أولًا للصفحة والسكربت حتى لا تعود نسخة قديمة مخزنة */
  if(e.request.mode==='navigate'||u.pathname.endsWith('/app.js')||u.pathname.endsWith('/index.html')){
    e.respondWith(fetch(e.request).then(n=>{
      const cl=n.clone();caches.open(C).then(c=>c.put(e.request,cl));return n;
    }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{
    const cl=n.clone();caches.open(C).then(c=>c.put(e.request,cl));return n;
  }).catch(()=>caches.match('./index.html'))));
});
