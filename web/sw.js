const C='mutqin-v3-20261229';
self.addEventListener('install',e=>e.waitUntil(
  caches.open(C).then(c=>c.addAll(['./','./index.html','./app.js?v=20261229b','./style.css','./platforms.css','./manifest.webmanifest','./data.js']))
  .then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  const put=(req,res)=>{if(res&&res.ok){const cl=res.clone();caches.open(C).then(c=>c.put(req,cl));}return res;};
  if(e.request.mode==='navigate'||/\/(app\.js|index\.html|style\.css|platforms\.css)$/.test(u.pathname)){
    e.respondWith(fetch(e.request).then(r=>put(e.request,r))
      .catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r=>{
    const net=fetch(e.request).then(n=>put(e.request,n)).catch(()=>r);
    return r||net;
  }));
});
