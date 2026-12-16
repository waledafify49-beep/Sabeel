// غيّر الرقم مع كل تحديث
const C='sabeel-7',F=['./','index.html','app.js','adhan.js','data/quran.json','data/azkar.json','data/tafsir.json','fonts/quran.ttf','fonts/amiri.woff2','fonts/amiri-latin.woff2','fonts/kufi.woff2','fonts/amiri-bold.woff2','icons/icon-180.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
