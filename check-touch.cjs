const assert=require('node:assert/strict')
const fs=require('node:fs')
const prefix=fs.existsSync('dist/index.html')?'dist/':''
const code=fs.readFileSync(prefix+'controls.js','utf8')
const doc=fs.readFileSync(prefix+'index.html','utf8')
const ids=[...doc.matchAll(/\bid="([^"]+)"/g)].map(t=>t[1])
for(let m of code.matchAll(/\$\('([^']+)'\)/g))assert(ids.includes(m[1]),m[1])
for(const portrait of [false,true]){
 const width=portrait?390:844,height=portrait?844:390
 function target(id){
  const handlers={}
  const left=id==='move'?40:704
  const b=portrait?{left:30,right:130,top:left,bottom:left+100,width:100}:{left,right:left+100,top:260,bottom:360,width:100}
  let el={style:{},classList:{add(){},remove(){}},querySelector(){return {style:{}}},getBoundingClientRect:()=>b,tagName:'DIV',
   addEventListener:(type,fn)=>(handlers[type]??=[]).push(fn),emit(type,e={}){for(const fn of handlers[type]||[])fn({...e,currentTarget:el})}}
  return el
 }
 const browser=target(),document=target(),nodes=Object.fromEntries(ids.map(k=>[k,target(k)]))
 document.getElementById=id=>nodes[id]
 Function('window','document','localStorage','innerWidth','innerHeight',code)(browser,document,{getItem(){return null},setItem(){}},width,height)
 const w={clamp:(n,a=0,b=1)=>Math.max(a,Math.min(n,b)),paints:[]}
 browser.controlsDistrict(w)
 let acts=0,jumps=0
 const g={fx:{enable(){}},p:{},action:()=>acts++,jump:()=>jumps++}
 const ui={drag:new Map(),keys:{},follow:true,clear(){this.drag.clear();this.keys={}},update(){}}
 w.mountControls(g,ui)
 const pointer=(id,x,y)=>({pointerId:id,clientX:portrait?390-y:x,clientY:portrait?x:y,pointerType:'touch',preventDefault(){},stopPropagation(){}})
 const down=(name,id,x,y)=>nodes[name].emit('pointerdown',pointer(id,x,y)),move=(id,x,y)=>browser.emit('pointermove',pointer(id,x,y)),up=id=>browser.emit('pointerup',{pointerId:id})
 down('move',1,90,310);move(1,91,309)
 assert.equal(Math.abs(ui.input().forward),0)
 move(1,90,250);down('look',2,754,310);move(2,810,310);down('fire',3,664,332)
 let a=ui.input()
 assert(a.run&&a.forward===1&&a.yaw>1&&a.shoot)
 down('jump',4,648,217);up(4);assert.equal(jumps,1)
 browser.emit('pointercancel',{pointerId:2});a=ui.input()
 assert(a.run&&a.forward===1&&a.yaw===0&&a.shoot)
 nodes.fire.emit('lostpointercapture',{pointerId:3});assert(!ui.input().shoot)
 up(1);down('look',5,754,310);up(5);assert.equal(acts,0)
 down('use',6,600,236);up(6);assert.equal(acts,1)
 down('view',7,180,248);move(7,180,196)
 assert(ui.input().run)
 browser.emit('blur');assert.equal(ui.drag.size,0)
 down('move',8,90,310);move(8,150,240)
 let angle=0;for(let i=0;i<250;i++)angle+=ui.input(.02).yaw*.02
 assert(angle>.66&&angle<.73);up(8)
 g.car={};down('move',9,90,310);move(9,20,280);down('gas',10,744,330);down('drift',11,662,270)
 a=ui.input();assert(a.forward===1&&a.right===-1&&a.brake)
 up(10);up(11);assert(!ui.input().forward&&!ui.input().brake)
 down('brake',12,660,332);assert.equal(ui.input().forward,-1)
 ui.clear();assert.equal(ui.drag.size,0);assert(!ui.input().forward)
 console.log('PASS',width+'x'+height,'multitouch, release, cancellation, diagonal, independent camera, fire, jump and pedals')
}
