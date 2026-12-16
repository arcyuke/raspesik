const assert=require('node:assert/strict')
const http=require('node:http')
const fs=require('node:fs/promises')
const path=require('node:path')
function completeRoutes(g,w){
 const car={model:{},life:100},good=[]
 for(const j of w.jobs){
  for(const pt of j.route)if(!pt.y&&w.engine.solids.some(o=>o.h>.48&&w.engine.gap(o,pt.x,pt.z)<0))
   throw Error('ground checkpoint inside a solid: '+j.id+' '+pt.x+','+pt.z)
  g.car=null;g.cut=null;g.zone=0;g.down=0;g.heat=0;g.flight=null
  if(!w.startJob(g,j.id))throw Error('mission locked: '+j.id)
  for(let i=0;i<j.route.length;i++){
   const drive=j.mode==='relay'?j.rule[i]==='d':j.id==='box'?i===1:['car','clean','pursuit'].includes(j.mode)||['ring','coast'].includes(j.id)
   g.car=drive?car:null
   Object.assign(g.p,j.route[i],{ground:true})
   for(let k=0,max=j.mode==='hold'?Math.ceil(j.rule/.06)+1:1;k<max&&g.contract?.i===i;k++)w.steps[0](g,.06)
  }
  if(j.id==='hunt'){g.car=car;w.steps[0](g,.06);g.escaped++;w.steps[0](g,.06)}
  if(j.mode==='pursuit'){g.escaped++;w.steps[0](g,.06)}
  if(j.mode==='arena'||j.id==='arc'){g.takedowns+=j.rule||3;w.steps[0](g,.06)}
  if(g.contract)throw Error('did not complete: '+j.id+' at '+g.contract.i)
  g.car=null
  good.push(j.id)
 }
 return good
}
if(process.env.QA_SIM==='1'){
 const code=require('node:fs').readFileSync(path.join(__dirname,'check-game.cjs'),'utf8').split('function step')[0]
 const {g,game}=Function('require',code+'\n return {g,game};')(require)
 assert.equal(new Set(completeRoutes(game,g.w)).size,30)
 assert.equal(g.w.campaignStatus().complete,true)
 console.log('PASS all 30 campaign finish rules, 100% reward and ground checkpoint collision audit')
 return
}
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
  const page=await browser.newPage({...devices['Pixel 7'],viewport:{width:844,height:390},deviceScaleFactor:1,serviceWorkers:'block'})
  const errors=[];page.on('pageerror',e=>errors.push(String(e)))
  // Observe the actual live simulation without shipping a debug global.
  await page.route(/\/contracts\.js(?:\?.*)?$/,async route=>{
   const original=await route.fetch(),body=await original.text()
   await route.fulfill({response:original,body:body+'\nconst liveContracts=window.contractDistrict;window.contractDistrict=w=>{liveContracts(w);window.testWorld=w;w.steps.push(g=>{window.testGame=g})};'})
  })
  await page.goto(url)
  await page.locator('#intro').waitFor({state:'hidden',timeout:45000}).catch(async e=>{console.error('boot status',await page.locator('#status').textContent(),errors);throw e})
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
  await page.locator('#intro').waitFor({state:'hidden',timeout:45000}).catch(async e=>{console.error('boot status',await page.locator('#status').textContent(),errors);throw e})
  if(await page.locator('#skip').isVisible())await page.locator('#skip').tap()
  assert.match(await page.evaluate(()=>localStorage.getItem('shift07.jobs.3')),/"signals"/)
  const campaign=await page.evaluate(()=>{
   const g=window.testGame,w=window.testWorld
   const assert=(test,why)=>{if(!test)throw Error(why)}
   assert(!w.startJob(g,'finalpost'),'must clear fourteen other jobs before the finale')
   assert(w.startJob(g,'sight'),'legacy journal must allow a cleared job to replay')
   const xp=g.xp,aid=w.campaignStatus().aid
   const j=g.contract
   for(const pt of j.route){Object.assign(g.p,pt,{ground:true});w.steps[0](g,.05)}
   assert(g.xp===xp+34,'replay awards 20 percent XP')
   assert(w.campaignStatus().aid===aid,'replay does not mint another supply')
   g.p.hp=g.maxHealth-65;g.heat=0
   assert(w.useCampaignSupply(g,'aid'),'medkit should be usable while safe and injured')
   assert(g.p.hp===g.maxHealth-10&&w.campaignStatus().aid===aid-1,'medkit heals and consumes exactly one unit')
   assert(w.startJob(g,'light'),'mission can be selected before save')
   assert(w.campaignStatus().active==='light','active ID is saved')
   return {cleared:w.campaignStatus().cleared}
  })
  assert(campaign.cleared>=4)
  await page.reload()
  await page.locator('#intro').waitFor({state:'hidden',timeout:45000}).catch(async e=>{console.error('boot status',await page.locator('#status').textContent(),errors);throw e})
  if(await page.locator('#skip').isVisible())await page.locator('#skip').tap()
  await page.waitForFunction(()=>window.testGame?.contract?.id==='light'&&!window.testGame.cut)
  await page.locator('#jobsBtn').tap()
  await page.getByRole('button',{name:'Свободный режим',exact:true}).tap()
  assert(await page.evaluate(()=>window.testGame.freeRoam&&!window.testGame.contract))
  await page.evaluate(()=>{
   const seed=Object.fromEntries(window.testWorld.jobs.slice(0,29).map(j=>[j.id,{runs:1,time:40}]))
   localStorage.setItem('shift07.jobs.3',JSON.stringify(seed))
  })
  await page.reload()
  await page.locator('#intro').waitFor({state:'hidden',timeout:45000}).catch(async e=>{console.error('boot status',await page.locator('#status').textContent(),errors);throw e})
  if(await page.locator('#skip').isVisible())await page.locator('#skip').tap()
  await page.waitForFunction(()=>window.testGame&&!window.testGame.cut)
  await page.locator('#jobsBtn').tap()
  await page.getByRole('button',{name:/Доставка.*Последний пакет/}).tap()
  const finish=await page.evaluate(()=>{
   const g=window.testGame,w=window.testWorld,j=g.contract
   const car={model:{},life:100}
   const before=w.campaignStatus()
   for(let i=0;i<j.route.length;i++){
    g.car=j.rule[i]==='d'?car:null
    Object.assign(g.p,j.route[i],{ground:true})
    w.steps[0](g,.03)
   }
   return {status:w.campaignStatus(),before}
  })
  assert.equal(finish.status.complete,true)
  assert.equal(finish.status.finale,true)
  assert.equal(finish.status.cleared,30)
  assert.equal(finish.status.repair,finish.before.repair+3)
  assert.equal(finish.status.aid,finish.before.aid+2)
  await page.locator('#jobsBtn').tap()
  assert.match(await page.locator('#jobList').innerText(),/Город пройден · 30 из 30/)
  const all=await page.evaluate(source=>Function('return ('+source+')')()(window.testGame,window.testWorld),completeRoutes.toString())
  assert.equal(new Set(all).size,30)
  assert.deepEqual(errors,[])
  console.log('PASS browser: 30 compatible missions and locks, active mission reload, replay and record persistence, usable inventory, free roam, final delivery and 100% reward')
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close())
