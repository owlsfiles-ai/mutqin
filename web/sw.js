/* قشرة التطبيق محمية: الإخلاء عند الامتلاء يمس المحتوى المتغير
   (صفحات الكتاب والصور) فقط، ولا يطرد القشرة أبدًا.
   المُصدَّر بـ?v= يُخدَم من الكاش بمطابقة دقيقة للرابط الكامل،
   وغير المُصدَّر (HTML) من الشبكة أولًا مع إعادة تحقق، وكل حفظ
   خلفي محمي بـwaitUntil حتى لا يُقتل قبل أن يصل الكاش. */
const C='mutqin-v18-20261230';
const V='20261230b';
const SHELL_CRITICAL=['./index.html','./app.js?v='+V,'./style.css?v='+V,
 './platforms.css?v='+V,'./data.js?v='+V,'./confidence.js?v='+V,'./tv-remote.js?v='+V];
const SHELL_EXTRA=['./manifest.webmanifest',
 './fonts/NotoNaskhArabic-Regular.woff2','./fonts/NotoKufiArabic-Bold.woff2',
 './library/app-icon-192.png'];
const SHELL_PATHS=new Set([...SHELL_CRITICAL,...SHELL_EXTRA]
  .map(p=>new URL(p,self.location.href).pathname));
const MAX_RUNTIME=700;
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(C);
  const fresh=u=>new Request(u,{cache:'reload'});
  await c.addAll(SHELL_CRITICAL.map(fresh));
  await Promise.allSettled(SHELL_EXTRA.map(u=>c.add(fresh(u))));
  await self.skipWaiting();
})()));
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
  const versioned=u.searchParams.has('v');
  const rootPath=new URL('./',self.location.href).pathname;
  const isRootHtml=u.pathname===rootPath||u.pathname===rootPath+'index.html';
  const isHtml=isRootHtml||e.request.mode==='navigate'||/\.html$/i.test(u.pathname);
  if(isHtml&&!versioned){
    /* الصفحة من الشبكة أولًا بإعادة تحقق؛ مهلة سخية ثم الكاش،
       مع حفظ كل صفحة HTML تحت مفتاحها الخاص حتى لا تكتب
       صفحات الأقسام (sections/*.html) فوق قشرة ./index.html. */
    const cacheKey=isRootHtml?'./index.html':e.request;
    const cached=caches.match(cacheKey);
    const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{
      if(r&&r.ok)await putBounded(cacheKey,r.clone());
      return r;});
    e.waitUntil(net.catch(()=>{}));
    e.respondWith((async()=>{
      try{
        const r=await Promise.race([net,
          new Promise(res=>setTimeout(()=>res(null),3000))]);
        if(r&&r.ok)return r;
        return (await cached)||r||net;
      }catch(err){return (await cached)||net;}
    })());
    return;}
  /* المُصدَّر وبقية المحتوى: كاش أولًا بمطابقة دقيقة، فلا يخدم
     رابطٌ جديد نسخةً قديمة أبدًا. */
  e.respondWith(caches.match(e.request).then(r=>{
    if(r)return r;
    return fetch(e.request).then(n=>{
      e.waitUntil(putBounded(e.request,n.clone()).catch(()=>{}));
      return n;});}));});
