const assert=require('node:assert/strict')
const fs=require('node:fs')
const prefix=fs.existsSync('dist/index.html')?'dist/':''
const code=fs.readFileSync(prefix+'game.js','utf8')
const doc=fs.readFileSync(prefix+'index.html','utf8')
const ids=[...doc.matchAll(/\bid="([^"]+)"/g)].map(t=>t[1])
assert.equal(ids.length,new Set(ids).size)
for(let t of code.matchAll(/\bN\("([A-Za-z0-9]+)"\)/g))assert(ids.includes(t[1]),'missing '+t[1])
assert(WebAssembly.validate(fs.readFileSync(prefix+'raster.wasm')))
const document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})}
const saved=new Map(),storage={getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)}
const factory=code.slice(0,code.indexOf('async function Op()'))+'bc();Dc();Upgrade.city();Vc();Tc();return {w:Upgrade,fx:new Rr(document.createElement()),Camera:Ar,Campaign:Gr,Room:Ur,cars:Xe,hatch:Nt,metro:ki,token:We,baron:Te,tower:qe,facades:Ke,meshes:Je,path:Hr,indoors:Vr,rift:Rn};})()'
const browser={}
for(const file of ['district','drive','contracts','controls'])Function('window','document','localStorage',fs.readFileSync(prefix+file+'.js','utf8'))(browser,document,storage)
const g=Function('document','localStorage','window','navigator','return '+factory)(document,storage,browser,{}),cam=new g.Camera(56,1.9,.09,240),game=new g.Campaign(g.fx)
g.w.start(game)
assert.equal(g.cars.length,20)
assert.equal(g.facades.length,56)
assert.equal(g.token.length,6)
for(const m of g.meshes)assert(m.data.every(Number.isFinite))
function step(n=1,input={}){
 for(let i=0;i<n;i++){
  const dt=.02
  game.fx.update(dt)
  game.step(dt,{right:0,forward:0,pitch:0,yaw:0,run:false,...input})
  game.camera(cam,dt)
  if(i%15===0){game.fx.draw(cam,844,390,game);game.overlay(cam,844,390)}
  assert(cam.matrixWorld.elements.every(Number.isFinite))
  assert(game.poseData(false).every(Number.isFinite))
 }
}
function at(o,x=0,z=0){
 Object.assign(game.p,{x:o.x+x,z:o.z+z,ground:true,vx:0,vz:0,vy:0,y:o.y||0})
 game.objective()
}
function use(o,x=0,z=0){
 at(o,x,z)
 assert.equal(game.poi?.name,o.name)
 game.action();step()
}
step(2);assert.equal(game.level,1)
if(process.env.LISTCITY)console.log(g.cars.map(c=>[c.id,c.x,c.z,c.yaw,c.name]),game.p.x,game.p.z)
assert.equal(g.w.fleet.length,26)
assert.equal(g.w.units.length,3)
assert.equal(g.w.jobs.length,30)
at(g.w.fleet[0],-2)
g.w.ride();step(150)
assert(!g.w.units.some(car=>car.on))
step(140,{forward:1})
assert(game.car?.speed>18)
assert(g.w.units.some(car=>car.on))
g.w.park(true);game.heat=0;game.patrol.reset()
const fast=g.w.fleet[22]
at(fast,0,-2)
g.w.ride();assert.equal(game.car.model,fast);assert.equal(game.poseData(false)[8],32)
step(62,{forward:1})
assert(game.car.speed>8)
assert(g.w.units.some(u=>u.on))
const yaw=game.car.yaw
step(9,{right:.6,forward:1})
assert(Math.abs(game.car.yaw-yaw)>.009)
g.w.ride();assert(game.car)
step(36,{forward:-1})
assert(game.car.speed<7)
g.w.park(true);assert(!game.car)
assert.equal(game.snapshot().garage.length,2)
const car21=g.w.fleet[21]
game.incoming(0,[10,21])
game.net.peers.set(0,{id:0,x:54,y:0,z:138,zone:0,face:0,hp:100,vel:0,flag:31})
step();assert.equal(car21.driver,0);assert.equal(car21.z,138)
assert(game.incoming(0,[8,21,88,137,0]))
game.net.peers.clear()
assert.equal(car21.x,88)
game.heat=0;game.patrol.reset()
g.w.startJob(game,'roof')
for(let pt of game.contract.route){at(pt);step(2)}
assert.equal(game.contract,null);assert.equal(game.xp,300)
game.xp=0;game.heat=0
console.log('PASS steering / braking / pursuit / exit safety / guest car and parking / three rooftop objectives')

use(g.facades[0]);assert.equal(game.zone,3);step(4)
assert(cam.position.z<18.1)
use(g.indoors[3][1],0,1.5);step(284)
assert.equal(game.zone,0);assert(game.rubble.has(0));assert(game.heat>0)
game.heat=1;game.patrol.bots=[{x:0,z:30,y:0,delay:0,vel:0,shoot:0,face:0,hp:3}]
at({x:0,z:40});game.look.heading=0;step(35,{shoot:true})
assert(game.patrol.bots[0]?.hp===0||!game.patrol.bots.length)
game.reward(640-game.xp,'test');step()
assert.equal(game.stage,1);assert.equal(game.cut.kind,'boss');step(239)
at(g.baron,1.91);assert.equal(game.near?.name,g.baron.name);game.action();step(56);assert(game.armed)
at(g.baron,4,10);game.action();step(171);assert.equal(game.stage,2);assert.equal(game.count,0)
use(g.hatch);assert.equal(game.zone,1);step(26);assert(game.heat>0);assert(cam.position.z<18.1)
use(g.indoors[1][2]);assert.equal(game.heat,0);assert.equal(game.stage,3)
use(g.metro);assert.equal(game.zone,2);assert(cam.position.z<18.1)
use(g.indoors[2][2],0,1.32);assert.equal(game.stage,4);step(197);use(g.indoors[2][1])
assert.equal(game.zone,0)
let airfield=g.indoors[0].find(o=>o.type==='air')
use(airfield);step(900,{right:-1,forward:-1});assert(!game.flight);assert.equal(game.stage,4)
use(airfield);let n=0
while(game.flight&&n++<1000){
 const f=game.flight,t=g.path[f.index],ctrl=d=>Math.abs(d)>1?Math.sign(d)*.83:0
 step(1,{right:ctrl(t[0]-f.x),forward:ctrl(t[1]-f.y)})
}
assert.equal(game.stage,5);step(230);use(g.tower);assert.equal(game.zone,3);use(g.indoors[3][1],0,1.44);step(284)
assert.equal(game.stage,6)
use(g.rift);assert.equal(game.cut.kind,'end');step(700)
assert.equal(game.stage,7);assert(game.beat);assert(!game.cut)
console.log('PASS city / graphics / patrol / story / sewer / metro / HQ / plane / finale')
const keep=game.snapshot()
const guestWorld={cars:g.cars.map(c=>+(c.id===3)),tags:g.token.map(t=>0),xp:140,stage:0,rubble:[],loc:[0,0,1.75,42,0,0]}
game.net.id=1;game.joinTeam(guestWorld)
assert.equal(game.stage,0);assert.equal(game.count,1);assert.equal(game.xp,140);assert.equal(game.save(),false)
game.net.stop();assert.equal(game.xp,keep.xp);assert.equal(game.stage,7)
assert.equal(game.rubble.size,keep.rubble.length)
let events=[]
const mock=j=>({poseData:()=>[j,0,32,0,0,100,0,1,0,0],snapshot:()=>keep,incoming:(from,e)=>events.push([j,from,e])})
const host=new g.Room(mock(0)),friends=[]
host.start('ABCDE23')
for(let j=1;j<=10;j++){
 const guest=new g.Room(mock(j))
 const a={send:m=>b.onmessage?.(m),close:()=>{}},b={send:m=>a.onmessage?.(m),close:()=>{}}
 guest.accept(b,false);host.accept(a,true);guest.tick(.1)
 if(j===10)assert(!guest.active)
 else{friends.push(guest);assert(guest.active);assert.equal(guest.id,j)}
}
host.tick(.1);assert.equal(host.count,10);assert(friends.every(n=>n.count===10))
friends[4].event(1,9);assert.equal(events.length,9)
host.receive(5,{k:'event',e:[1,Infinity]});assert.equal(events.length,9)
console.log('PASS solo restoration, ten participants, limit, routing and malformed events')
