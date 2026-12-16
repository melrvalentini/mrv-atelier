// Keeps the app opening offline. Only the app's own files are cached; data calls go straight to Supabase.
const CACHE='floor-v7';
const SHELL=['index.html','supabase.js','manifest.webmanifest','fonts/schibsted-latin.woff2','fonts/schibsted-latin-ext.woff2','icons/hand-180.png','icons/hand-192.png','icons/hand-512.png','icons/hand-64.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('floor-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Opening the app always loads index.html by name, because GitHub Pages once served an empty page at the folder address.
// Network first, skipping the browser's own cache, so a new version shows on the next open; the cache is only used offline.
// An empty page is never kept or shown when a good copy is cached.
self.addEventListener('fetch',e=>{
  const r=e.request;const u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  const nav=r.mode==='navigate';
  const key=nav?'index.html':r;
  const req=nav?new Request(new URL('index.html',self.registration.scope),{cache:'no-cache'}):r;
  e.respondWith(Promise.race([fetch(req,{cache:'no-cache'}),new Promise((_,no)=>setTimeout(no,5000))])
    .then(async res=>{
      if(!res.ok)throw 0;
      if(nav){const txt=await res.clone().text();if(txt.length<1000)throw 0}
      const copy=res.clone();caches.open(CACHE).then(c=>c.put(key,copy));return res})
    .catch(async()=>(await caches.match(key))||fetch(req)));
});
