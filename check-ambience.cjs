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
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium', args:['--no-sandbox','--disable-webgl']})
 try{
 const page=await browser.newPage({...devices['Pixel 7'],viewport:{width:844,height:390}})
 await page.addInitScript(()=>{
  window.loops=[]
  const start=AudioBufferSourceNode.prototype.start
  AudioBufferSourceNode.prototype.start=function(...args){
   if(this.loop){loops.push(this);this.onended=()=>this.done=true}
   return start.apply(this,args)
  }
 })
 page.on('pageerror',console.error)
 await page.goto('http://127.0.0.1:'+server.address().port+'/raspesik/')
 await page.locator('#intro').waitFor({state:'hidden',timeout:45000})
 assert.equal(await page.evaluate(()=>loops.length),0)
 if(await page.locator('#skip').isVisible())await page.tap('#skip')
 await page.tap('#look')
 await page.waitForFunction(()=>loops.length===1)
 await page.tap('#pause')
 await page.waitForFunction(()=>loops[0].done)
 await page.tap('#resume')
 await page.waitForFunction(()=>loops.length===2)
 console.log('PASS mobile unlock, pause, resume')
 }finally{await browser.close();server.close()}
}
run()
