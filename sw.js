const C='rproject-new-4';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();
  // каждый файл сохраняется отдельно: если одного нет, остальные всё равно сохранятся
  e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.location.origin))return;
  e.respondWith(caches.open(C).then(async c=>{
    let hit=await c.match(q,{ignoreSearch:true});
    if(!hit&&q.mode==='navigate')hit=await c.match('index.html');
    const net=fetch(q).then(r=>{if(r.ok)c.put(q,r.clone());return r});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net;
  }));
});
