// الشبكة الأول عشان التطبيقات الجديدة تظهر، والكاش لو مفيش نت
const FILES=['./','style.css','splash.js','config.js','apps.js','featured.js','app.js','auth.js','account.js','pwa.js','ui.js','more.js','gate.js','ads.js','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('mk').then(k=>k.addAll(FILES)))});
self.addEventListener('fetch',e=>{const r=e.request;
if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.status===200){const c=res.clone();e.waitUntil(caches.open('mk').then(k=>k.put(r,c)))}return res})
.catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});
