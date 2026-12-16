const assert=require('node:assert/strict')
const fs=require('node:fs')
const code=fs.readFileSync('game.js','utf8')
const doc=fs.readFileSync('index.html','utf8')
assert(doc.includes('src="game.js?v=5"'))
const document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})}
const localStorage={getItem:()=>null,setItem(){},removeItem(){}}
const browser={}
for(const name of ['district','drive','contracts','controls']){
 Function('window','document','localStorage',fs.readFileSync(name+'.js','utf8'))(browser,document,localStorage)
}
const factory=code.slice(0,code.indexOf('async function Op()'))+'bc();Dc();Upgrade.city();Vc();Tc();return {w:Upgrade,fx:new Rr(document.createElement()),Campaign:Gr,Room:Ur};})()'
const g=Function('document','localStorage','window','navigator','return '+factory)(document,localStorage,browser,{})
const game=new g.Campaign(g.fx), patrol=game.patrol
g.w.start(game)
const step=(dt=.02,shoot=false)=>game.step(dt,{right:0,forward:0,pitch:0,yaw:0,run:false,shoot})
const wait=n=>{for(let i=0;i<n;i++)step()}
game.shot=true;step()
assert.equal(patrol.ammo,7)
game.shot=true;step()
assert.equal(patrol.ammo,7)
wait(8)
assert.equal(patrol.ammo,6,'rapid second tap survives cooldown')
for(let i=0;i<6;i++){game.shot=true;wait(9)}
assert.equal(patrol.ammo,0)
assert(patrol.reload>0)
wait(50)
assert.equal(patrol.ammo,8)
game.travel(0,0,40,0,true)
game.look.heading=0;game.heat=1;patrol.next=100
patrol.bots=[{x:0,z:30,y:0,delay:0,vel:0,shoot:0,face:0,hp:3}]
const hp=game.p.hp
step()
assert.equal(game.p.hp,hp)
assert(patrol.bots[0].shoot>.32,'patrol signals before resolving the attack')
game.shot=true;step()
assert.equal(patrol.bots[0].hp,2)
assert(patrol.hitFx>0)
game.net.id=1
game.net.peers.set(0,{id:0,zone:game.cell,hp:100,x:0,y:0,z:30})
const hpBeforeNetwork=game.p.hp, beams=patrol.beams.length
patrol.incoming(0,[7,game.cell,0,-2,game.net.id])
assert.equal(patrol.beams.length,beams+1,'cosmetic co-op miss still shows feedback')
assert.equal(game.p.hp,hpBeforeNetwork)
patrol.incoming(0,[7,game.cell,0,game.net.id])
assert.equal(game.p.hp,hpBeforeNetwork-7,'legacy co-op hit events still apply damage')
if(g.w.bounds?.maxX>200){
 const room=new g.Room(game)
 room.move(1,[230,0,220,0,0,100,0,1,0,0])
 assert.equal(room.peers.get(1)?.tx,230)
 room.move(1,[g.w.bounds.maxX+10,0,220,0,0,100,0,1,0,0])
 assert.equal(room.peers.get(1)?.tx,230)
}
console.log('PASS rapid tap, ammo, reload, hit confirmation, patrol warning and wide co-op poses')
