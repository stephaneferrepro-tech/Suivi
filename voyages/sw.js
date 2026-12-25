/* Mes voyages : ouverture sans internet. Changer V à chaque mise à jour. */
const V='voyages-3',F=['./','index.html','terre.js','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('voyages-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.origin===location.origin){
    if(e.request.mode==='navigate')e.respondWith(fetch(u.href,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(q=>q.put('./',c))}return r}).catch(()=>caches.match('./',{cacheName:V})));
    else e.respondWith(caches.match(e.request,{cacheName:V}).then(r=>r||fetch(e.request)));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))
    e.respondWith(caches.open(V).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(q=>{c.put(e.request,q.clone());return q}))));
});
