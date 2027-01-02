// Gridiron Retro offline cache, version a29dec1
const C='seventeen-20270102075714',CORE=['./','index.html','play.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),ext=/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/.test(u.host);
  if(u.origin===location.origin&&(r.mode==='navigate'||/\/(index|play)\.html$/.test(u.pathname)||/\/(league|throwbacks)\.json$/.test(u.pathname))){
    // page: network first so updates arrive, cache when offline
    const key=u.pathname.endsWith('/play.html')?'play.html':u.pathname.endsWith('/flat.html')?'flat.html':r.mode==='navigate'||u.pathname.endsWith('/index.html')?'index.html':r;e.respondWith(fetch(r.mode==='navigate'?new Request(u.href,{cache:'no-store',credentials:'same-origin'}):new Request(r,{cache:'no-store'})).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp))}return res}).catch(()=>caches.match(key)));return}
  if(u.origin===location.origin||ext){
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})));}
});
