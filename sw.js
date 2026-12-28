const CACHE='entekada-v26';
const LOCAL=['./','index.html','manifest.json','icon-192.png','icon-512.png','maskable-512.png','privacy.html'];
const CDN=['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js','https://cdn.tailwindcss.com','https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{
  await c.addAll(LOCAL);
  await Promise.allSettled(CDN.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r))));
  self.skipWaiting();
})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('entekada-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const save=res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));}return res;};
  if(new URL(r.url).origin===location.origin)
    e.respondWith(fetch(r).then(save).catch(()=>caches.match(r,{ignoreSearch:true})));
  else
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(save)));
});
