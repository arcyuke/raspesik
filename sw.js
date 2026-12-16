// One complete snapshot per release. Never touch game saves or timetable data.
const version='shift07-v5.0'
const files=['index.html','game.js','game.css','district.js','drive.js','contracts.js','controls.js','ambience.js','raster.wasm','art/inter.woff','art/oswald.woff','art/shops.webp','art/street.webp','art/sky.webp','art/walls.webp','art/slabs.webp']
const scope=self.registration.scope
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(version)
 // addAll is atomic: an incomplete download cannot replace a working build.
 await store.addAll(files.map(f=>new Request(scope+f,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 for(const key of await caches.keys())if(/^shift07-v[\d.]+$/.test(key)&&key!==version)await caches.delete(key)
})()))
self.addEventListener('fetch',ev=>{
 const req=ev.request,url=new URL(req.url)
 if(req.method!=='GET'||!url.href.startsWith(scope))return
 const rel=(url.origin+url.pathname).slice(scope.length)||'index.html'
 if(!files.includes(rel))return
 ev.respondWith((async()=>{
  if(rel!=='index.html'&&url.searchParams.has('v')&&url.searchParams.get('v')!=='5')return fetch(req)
  if(rel==='index.html'){
   const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),4000)
   try{
    const live=await fetch(req,{cache:'no-store',signal:ctl.signal})
    if(live.ok)return live
   }catch{}finally{clearTimeout(timer)}
  }
  return (await caches.match(scope+rel,{cacheName:version}))||fetch(req)
 })())
})
self.addEventListener('message',ev=>{
 if(ev.data==='shift07:version')ev.ports[0]?.postMessage(version)
})
