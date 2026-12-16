const assert = require('node:assert/strict')
const http = require('node:http')
const fs = require('node:fs/promises')
const path = require('node:path')
const { chromium, devices } = require(process.env.PLAYWRIGHT_MODULE || 'playwright')
const appRoot=process.env.QA_APP_ROOT?path.resolve(process.env.QA_APP_ROOT):__dirname
const types = {'.js':'text/javascript','.css':'text/css','.html':'text/html','.wasm':'application/wasm','.webp':'image/webp','.woff':'font/woff'}
const server = http.createServer(async(req,res)=>{
  const u = new URL(req.url,'http://localhost')
  const file = path.join(appRoot, u.pathname.replace(/^\/raspesik(?:\/|$)/,'') || 'index.html')
  if (!file.startsWith(appRoot + path.sep)) return res.writeHead(403).end()
  try { const bytes=await fs.readFile(file); res.writeHead(200,{'Content-Type':types[path.extname(file)] || 'application/octet-stream'}).end(bytes) }
  catch {res.writeHead(404).end()}
})
async function run(){
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 const url='http://127.0.0.1:'+server.address().port+'/raspesik'
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium', args:['--no-sandbox','--enable-unsafe-swiftshader','--disable-features=WebRtcHideLocalIpsWithMdns',...(process.env.QA_WASM==='1'?['--disable-webgl']:[])]})
 const errors=[]
 const make=async(viewport,entry='/')=>{
   const context=await browser.newContext({...devices['Pixel 7'],viewport,deviceScaleFactor:1})
   if(process.env.BROWSER_DIAGNOSTICS==='1') await context.addInitScript(()=>{const Native=window.RTCPeerConnection;window.peerDiagnostics=[];window.RTCPeerConnection=class extends Native{constructor(...a){super(...a);window.peerDiagnostics.push(this)}}})
   const page=await context.newPage()
   page.on('pageerror',err=>errors.push(String(err)))
   await page.goto(url+entry)
   await page.locator('#intro').waitFor({state:'hidden',timeout:45000})
   if(await page.locator('#skip').isVisible()) await page.locator('#skip').tap()
   return {page,context}
 }
 async function touch({page,context}){
   const cdp=await context.newCDPSession(page)
   const xy=async id=>{const b=await page.locator(id).boundingBox();assert(b&&b.width>4&&b.height>4,id);return {x:b.x+b.width/2,y:b.y+b.height/2}}
   const a={...await xy('#move'),id:1}, b={...await xy('#look'),id:2}
   await page.evaluate(()=>{window.observed=[];for(const name of ['pointerdown','pointermove','pointerup','pointercancel']) addEventListener(name,e=>{if(e.pointerType==='touch')window.observed.push([name,e.pointerId,e.target?.id])},true)})
   const portrait=page.viewportSize().width<page.viewportSize().height
   const dispatch=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints})
   await dispatch('touchStart',[a,b])
   await dispatch('touchMove',[{...a,x:a.x+(portrait?38:0),y:a.y-(portrait?0:38)},{...b,x:b.x+(portrait?0:28),y:b.y+(portrait?28:0)}])
   await dispatch('touchEnd',[])
   const seen=await page.evaluate(()=>window.observed)
   assert.equal(new Set(seen.filter(e=>e[0]==='pointerdown').map(e=>e[1])).size,2,JSON.stringify(seen))
   assert.equal(new Set(seen.filter(e=>e[0]==='pointerup').map(e=>e[1])).size,2,JSON.stringify(seen))
   console.log('PASS browser touch events',page.viewportSize())
 }
 try{
   const a=await make({width:844,height:390}), b=await make({width:390,height:844})
   if(process.env.ONLY_COOP!=='1'){
   await touch(a);await touch(b)
   await a.page.locator('#jobsBtn').tap()
   const cards=a.page.locator('#jobList .job')
   assert.equal(await cards.count(),30)
   assert(await a.page.locator('#jobList .job:disabled').count()>0)
   const start=a.page.locator('#jobList .job:enabled').first()
   const title=(await start.locator('strong').textContent()).trim()
   await start.tap()
   await a.page.waitForFunction(t=>document.querySelector('#taskTitle').textContent.includes(t),title)
   console.log('PASS mission selected through the visible 30-entry journal:',title)
   }
   if(process.env.SKIP_COOP!=='1'){
     for(const {page} of [a,b]){await page.locator('#netBtn').tap()}
     await a.page.locator('#manualHost').tap();await b.page.locator('#manualJoin').tap()
     const code=async page=>{await page.waitForFunction(()=>document.querySelector('#outgoing').value.length>20,{},{timeout:20000});return page.locator('#outgoing').inputValue()}
     const input=async(page,key)=>{await page.locator('#inbox details summary').tap();await page.locator('#incoming').fill(key);await page.locator('#sendSDP').tap()}
     await input(b.page,await code(a.page));await input(a.page,await code(b.page))
     try{
       for(const {page} of [a,b])await page.waitForFunction(()=>document.querySelector('#netNames').textContent.includes('2 из 10'),{},{timeout:35000})
     }catch(err){
       for(const {page} of [a,b])console.error('Connection state:',await page.evaluate(()=>({info:document.querySelector('#netInfo').textContent,names:document.querySelector('#netNames').textContent,ice:window.peerDiagnostics?.map(p=>[p.iceConnectionState,p.connectionState,(p.localDescription?.sdp.match(/a=candidate:/g)||[]).length,(p.remoteDescription?.sdp.match(/a=candidate:/g)||[]).length])})))
       throw err
     }
     console.log('PASS two isolated Android-size clients; real WebRTC via manual equivalent of QR exchange')
   }
   if(process.env.ONLY_COOP!=='1'){
   await a.page.waitForFunction(()=>navigator.serviceWorker.controller,{},{timeout:20000})
   await a.context.setOffline(true)
   await a.page.reload()
   await a.page.locator('#intro').waitFor({state:'hidden',timeout:30000})
   console.log('PASS service worker offline reload')
   if(process.env.CHECK_STANDALONE==='1'){await make({width:844,height:390},'/Shift07-v5.html');console.log('PASS standalone launch')}
   }
   assert.deepEqual(errors,[])
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close())
