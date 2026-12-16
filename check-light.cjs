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
   await page.locator('#intro').waitFor({state:'hidden',timeout:90000})
   if(await page.locator('#skip').isVisible()) await page.locator('#skip').tap()
   return {page,context}
 }
 try {
  const {page}=await make({width:844,height:390})
  await page.waitForTimeout(900)
  const result=await page.evaluate(()=>{
   const frame=document.querySelector('#view'),gl=frame.getContext('webgl2')
   return {webgl:!!gl,pixels:frame.width*frame.height,error:gl?.getError()||0}
  })
  console.log(result)
  assert.equal(result.webgl,process.env.QA_WASM!=='1')
  assert.equal(result.error,0)
  assert(result.pixels>100000)
  const png=await page.screenshot({path:process.env.QA_SCREEN||undefined})
  assert(png.length>25000)
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close())
