const C='radio-vivu-v2',FILES=['./','./index.html','./app.js','./platform.js','./basic.js','./library.js','./phrases.js','./tools.js','./docx.js','./figtree.woff2','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('radio-vivu-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/data/'))return;const k=e.request.mode==='navigate'?'./index.html':e.request;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(k,c)))}return r}).catch(()=>caches.match(k,{ignoreSearch:true}).then(r=>r||Response.error())))});
