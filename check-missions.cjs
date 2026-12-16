const assert=require('node:assert/strict')
const http=require('node:http')
const fs=require('node:fs/promises')
const path=require('node:path')
const {chromium,devices}=require(process.env.PLAYWRIGHT_MODULE||'playwright')
const mime={'.html':'text/html','.js':'text/javascript','.wasm':'application/wasm','.css':'text/css','.webp':'image/webp','.woff':'font/woff'}
const server=http.createServer(async(req,res)=>{
 const file=path.resolve(__dirname,'.'+(req.url==='/'?'/index.html':new URL(req.url,'http://localhost').pathname))
 if(!file.startsWith(__dirname+path.sep))return res.writeHead(403).end()
 try{const data=await fs.readFile(file);res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'}).end(data)}
 catch{res.writeHead(404).end()}
})
async function run(){
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 const url='http://127.0.0.1:'+server.address().port
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader',...(process.env.QA_WASM==='1'?['--disable-webgl']:[])]})
 try{
  const page=await browser.newPage({...devices['Pixel 7'],viewport:{width:844,height:390},deviceScaleFactor:1})
  const errors=[];page.on('pageerror',e=>errors.push(String(e)))
  // Observe the actual live simulation without shipping a debug global.
  await page.route('**/contracts.js*',async route=>{
   const original=await route.fetch(),body=await original.text()
   await route.fulfill({response:original,body:body+'\nconst liveContracts=window.contractDistrict;window.contractDistrict=w=>{liveContracts(w);window.testWorld=w;w.steps.push(g=>{window.testGame=g})};'})
  })
  await page.goto(url)
  await page.locator('#intro').waitFor({state:'hidden',timeout:45000})
  if(await page.locator('#skip').isVisible())await page.locator('#skip').tap()
  await page.waitForFunction(()=>window.testGame&&!window.testGame.cut)
  const groundObjectives=await page.evaluate(()=>window.testWorld.jobs.flatMap(j=>j.route.filter(pt=>!pt.y&&window.testWorld.engine.solids.some(o=>o.h>.48&&window.testWorld.engine.gap(o,pt.x,pt.z)<0)).map(pt=>[j.id,pt.x,pt.z])))
  assert.deepEqual(groundObjectives,[],'no ground objectives in solid buildings')
  await page.locator('#jobsBtn').tap()
  assert.equal(await page.locator('#jobList .job').count(),30)
  assert.equal(await page.locator('#jobList .job:disabled').count(),13)
  await page.getByRole('button',{name:/Три сигнала/}).tap()
  const signals=await page.evaluate(()=>{
   const g=window.testGame,w=window.testWorld,step=w.steps[0]
   const visit=(pt,dt=0.1)=>{Object.assign(g.p,pt,{ground:true});step(g,dt)}
   const j=g.contract,points=j.route
   if(j.id!=='signals')throw Error('wrong active mission')
   visit(points[0],1.7)
   visit({x:1,z:44,y:0})
   visit(points[0],1.4)
   if(j.i!==0)throw Error('signal should reset when leaving the radius')
   for(const pt of points){for(let i=0;i<34;i++)visit(pt)}
   return {id:g.contract?.id||null,records:JSON.parse(localStorage.getItem('shift07.jobs.3')),xp:g.xp}
  })
  assert.equal(signals.id,null);assert.equal(signals.records.signals.runs,1);assert.equal(signals.xp,220)
  const result=await page.evaluate(()=>{
   const g=window.testGame,w=window.testWorld,step=w.steps[0]
   const visit=(pt,dt=.1)=>{Object.assign(g.p,pt,{ground:true});step(g,dt)}
   const prove=(test,why)=>{if(!test)throw Error(why)}
   prove(w.startJob(g,'depot')===false,'depot must initially be locked')
   for(const id of ['sight','liman']){
    prove(w.startJob(g,id),'could not start '+id)
    const j=g.contract
    for(const pt of j.route)visit(pt)
    prove(g.contract===null,'uncompleted '+id)
   }
   prove(w.startJob(g,'depot'),'depot must open after three contracts')
   prove(!w.startJob(g,'lastmile'),'late tier must still be locked')
   prove(w.startJob(g,'paint'),'protected delivery must start')
   const j=g.contract,vehicle={model:{},life:100}
   g.car=vehicle;visit(j.route[0])
   prove(j.i===1,'car at start should collect payload')
   vehicle.life=87;visit(j.route[1])
   prove(j.i===0&&!j.started,'damage over allowance must reset mission')
   g.car=null
   prove(w.startJob(g,'relay'),'relay needs mode checks')
   const r=g.contract
   g.car=vehicle;visit(r.route[0]);prove(!r.started,'relay pickup must be on foot')
   g.car=null;visit(r.route[0]);visit(r.route[1]);prove(r.i===1,'relay checkpoint must be driven')
   g.car=vehicle;visit(r.route[1]);visit(r.route[2]);visit(r.route[3]);prove(r.i===3,'relay last checkpoint must be on foot')
   g.car=null;visit(r.route[3]);prove(!g.contract,'relay not completed')
   return true
  })
  assert(result)
  await page.reload()
  await page.locator('#intro').waitFor({state:'hidden',timeout:45000})
  if(await page.locator('#skip').isVisible())await page.locator('#skip').tap()
  assert.match(await page.evaluate(()=>localStorage.getItem('shift07.jobs.3')),/"signals"/)
  assert.deepEqual(errors,[])
  console.log('PASS browser entry: 30 jobs, journal locks/unlocks, hold, damage resets, relay foot/car mode, record persistence')
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close())

