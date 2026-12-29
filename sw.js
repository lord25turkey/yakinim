const key='yakinim-'+self.registration.scope+'-v4';
const root=new URL('./',self.registration.scope).href;
const index=new URL('index.html',root).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.add(index)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.search='';u.hash='';
 if(e.request.method!=='GET'||![root,index].includes(u.href))return;
 e.respondWith((async()=>{
  const c=await caches.open(key);
  try{const r=await fetch(e.request);if(r.ok&&!r.redirected&&r.headers.get('content-type')?.includes('text/html')){await c.put(index,r.clone()).catch(()=>{});return r}
  return (await c.match(index))||r}catch{return (await c.match(index))||Response.error()}
 })());
});
