const assert=require('node:assert/strict')
const fs=require('node:fs')
const code=fs.readFileSync('game.js','utf8')
const doc=fs.readFileSync('index.html','utf8')
assert(doc.includes('src="game.js?v=5"'))
const document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})}
const saved=new Map()
const localStorage={getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)}
const browser={}
for(const name of ['district','drive','contracts','controls']){
 Function('window','document','localStorage',fs.readFileSync(name+'.js','utf8'))(browser,document,localStorage)
}
const factory=code.slice(0,code.indexOf('async function Op()'))+'bc();Dc();Upgrade.city();Vc();Tc();return {w:Upgrade,fx:new Rr(document.createElement()),Campaign:Gr,streetCast,Nc,meshes:Je};})()'
const g=Function('document','localStorage','window','navigator','return '+factory)(document,localStorage,browser,{})
saved.set('shift07.save.2',JSON.stringify({broken:[],tags:[],skills:[3,2,1],xp:4000,jumps:12}))
const game=new g.Campaign(g.fx)
g.w.start(game)
assert.equal(game.xp,4000,'older capped saves retain their actual XP')
assert.equal(game.level,13)
assert.equal(game.points,3)
for(const index of [NaN,-1,3,'2',.6])game.upgrade(index)
assert.deepEqual(game.skills,[3,2,1])
for(let i=0;i<5;i++)for(let j=0;j<3;j++)game.upgrade(j)
assert.deepEqual(game.skills,[3,3,3])
assert.equal(game.maxHealth,160)
assert.equal(game.points,0)
game.reward(100000,'test')
assert.equal(game.xp,9280)
assert.equal(game.level,30)
const cast=g.streetCast()
assert(cast(game,.033)>0,'visible pedestrians by the street spawn')
game.zone=1
assert.equal(cast(game,.033),0)
for(const police of [true,false]){
 const first=g.meshes.length
 const draw=g.Nc(police,2)
 const parts=g.meshes.slice(first)
 assert(parts.length>=10&&parts.length<17)
 assert(parts.every(m=>!m.parent.visible&&m.data.every(Number.isFinite)))
 for(let i=0;i<60;i++)draw({x:1,y:0,z:30,face:i/60,vel:i/6,shoot:i%3/4},.016)
 assert(parts.every(m=>m.parent.visible&&Number.isFinite(m.parent.rotation.x)))
 draw(null,0)
 assert(parts.every(m=>!m.parent.visible))
}
console.log('PASS articulated characters, visible city passersby, old save XP, level 30 and skill sanity')
