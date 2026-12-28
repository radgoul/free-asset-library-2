// Pictures and code are kept after the first look. The page and the list always come fresh when there is a connection.
const V='lib-b1b3826d620b', KEEP=/\/(pics|three|utils|info)\/|\/icon-/;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lib-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url); if(e.request.method!='GET'||u.origin!=location.origin||e.request.headers.has('range')) return;
  const page=e.request.mode=='navigate'||u.pathname.endsWith('/list.json'); if(!page&&!KEEP.test(u.pathname)) return;
  const key=u.origin+u.pathname, net=()=>fetch(e.request).then(r=>{if(r.status==200){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(key,c)).catch(()=>{}))}return r});
  e.respondWith(page?net().catch(async()=>await caches.match(key)||Response.error()):caches.open(V).then(c=>c.match(key)).then(r=>r||net()));
});
