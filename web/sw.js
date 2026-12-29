/* قشرة التطبيق محمية: الإخلاء عند الامتلاء يمس المحتوى المتغير
   (صفحات الكتاب والصور) فقط، ولا يطرد القشرة أبدًا. */
const C='mutqin-v11-20261229';
const SHELL=['./','./index.html','./app.js?v=20261229q','./style.css?v=20261229q',
 './platforms.css?v=20261229q','./manifest.webmanifest','./data.js','./tv-remote.js',
 './fonts/NotoNaskhArabic-Regular.woff2','./fonts/NotoKufiArabic-Bold.woff2',
 './library/app-icon-192.png'];
const SHELL_PATHS=new Set(SHELL.map(p=>new URL(p,self.location.href).pathname));
const MAX_RUNTIME=700;
self.addEventListener('install',e=>e.waitUntil(
  caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim())));
async function putBounded(req,res){
  if(!res||res.status!==200)return res;
  try{const cl=res.clone(),c=await caches.open(C);
  const keys=await c.keys();
  const runtime=keys.filter(k=>!SHELL_PATHS.has(new URL(k.url).pathname));
  if(runtime.length>=MAX_RUNTIME)
    await Promise.all(runtime.slice(0,runtime.length-MAX_RUNTIME+1).map(k=>c.delete(k)));
  await c.put(req,cl);}catch(e){}
  return res;}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||e.request.headers.has('range')||
     /\.(pdf|docx)$/i.test(new URL(e.request.url).pathname))return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  if(e.request.mode==='navigate'||
     /\/(app\.js|data\.js|tv-remote\.js|index\.html|style\.css|platforms\.css|manifest\.webmanifest)$/.test(u.pathname)){
    const cached=caches.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{putBounded(e.request,r.clone()).catch(()=>{});return r;});
    e.respondWith(Promise.race([net,new Promise(res=>setTimeout(()=>res(null),2500))])
      .then(r=>r||cached.then(c=>c||net))
      .catch(()=>cached.then(c=>c||caches.match('./index.html'))));
    return;}
  e.respondWith(caches.match(e.request).then(r=>{
    if(r)return r;
    return fetch(e.request).then(n=>putBounded(e.request,n));}));});
