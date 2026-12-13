const version='shift07-20261214-v3.1'
const files=['index.html','game.js','game.css','district.js','drive.js','contracts.js','controls.js','raster.wasm','art/inter.woff','art/oswald.woff','art/shops.webp','art/street.webp','art/sky.webp','art/walls.webp','art/slabs.webp']
const scope=self.registration.scope
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(version)
 await store.addAll(files.map(f=>new Request(scope+f,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('shift07-')&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',ev=>{
 const url=new URL(ev.request.url)
 if(ev.request.method!=='GET'||!url.href.startsWith(scope))return
 const rel=(url.origin+url.pathname).slice(scope.length)||'index.html'
 if(!files.includes(rel))return
 ev.respondWith((async()=>{
  const existing=await (await caches.open(version)).match(scope+rel)
  return existing||fetch(ev.request)
 })())
})
