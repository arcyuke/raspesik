// Driving model, contact resolution, pursuit AI and multiplayer replication.
window.driveDistrict = function (w) {
 const {clamp,dist,wrap,engine:E,fleet,units,traffic}=w
 const {solids,scene,node,Batch:B,curb,gap,project,clear}=E
 const fleetBodies=new Map()
 // Top speed, launch, grip, brake, steering, roll, rough-ground retention, mass.
 const tune={
  sport:[39,14.4,12.5,20.2,1.05,.82,.59,.9],
  coupe:[35,13.2,11.3,19.1,1.04,.91,.67,.95],
  sedan:[33,12.3,10.3,18.6,1,1,.76,1],
  hatch:[30,13.7,11.7,19.4,1.18,1.13,.77,.84],
  wagon:[31,11.6,10.5,18.5,.95,1.1,.81,1.08],
  suv:[31,12.4,10.9,17.4,.91,1.33,.94,1.24],
  van:[27,10.5,8.9,16.3,.83,1.43,.88,1.43]
 }
 const profile=c=>tune[c.style]||(c.h>=2?tune.van:c.h>1.75?tune.suv:c.h<1.46?tune.sport:tune.sedan)
 const pi=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs
 const approach=(v,t,m)=>v+clamp(t-v,-m,m)
 const damp=(v,t,lambda,dt)=>v+(t-v)*(1-Math.exp(-lambda*dt))
 const slot='shift07.garage.3'
 const limits=()=>w.bounds||{minX:-110,maxX:158,minZ:-150,maxZ:150}
 function inside(x,z,pad=0){
  const {minX,maxX,minZ,maxZ}=limits()
  return x>=minX+pad&&x<=maxX-pad&&z>=minZ+pad&&z<=maxZ-pad
 }
 const lifeOf=c=>c.state===2?0:c.life??100
 const damageState=()=>fleet.filter(c=>lifeOf(c)<100).map(c=>[...position(c),lifeOf(c)])
 const validDamage=a=>Array.isArray(a)&&a.length===5&&validPark(a.slice(0,4))&&Number.isInteger(a[4])&&a[4]>=0&&a[4]<100
 let game,garageDirty=false,invincible=0,alarm=0,screenKick=0,skids=[],skidDelay=0,motor,saveDelay=0,netClock=0,lastSync=-10
 let dustAt=0
 let cameraYaw=0,cameraSlow=0,camOrbit=0,camPitch=0,collisionTime=0,blocked=0,arrest=0
 const soundGraph=(g,d)=>{
  const fx=g.fx
  if(!fx.audio||!fx.master)return
  if(!motor){
   const ctx=fx.audio,gain=ctx.createGain(),filter=ctx.createBiquadFilter()
   filter.type='lowpass';filter.frequency.value=270
   gain.gain.value=0;filter.connect(gain);gain.connect(fx.master)
   let nodes=[]
   for(let i=0;i<2;i++){
    let osc=ctx.createOscillator();osc.type=i?'triangle':'sawtooth';osc.frequency.value=45;osc.connect(filter);osc.start();nodes.push(osc)
   }
   motor={ctx,gain,filter,nodes}
  }
  let t=motor.ctx.currentTime
  if(!d){motor.gain.gain.setTargetAtTime(0,t,.05);return}
  const mass=d.mass??1
  let rpm=38-11*(mass-1)+68*d.rpm
  motor.nodes.forEach((v,i)=>v.frequency.setTargetAtTime(rpm*(i?1.513:1),t,.047))
  motor.filter.frequency.setTargetAtTime(150+d.rpm*470,t,.073)
  motor.gain.gain.setTargetAtTime(.036+.06*d.rpm+.035*Math.max(0,d.gas),t,.05)
 }
 function place(c,x,z,yaw,dt=0,speed=0,turn=0,roll=0,pitch=0){
  c.x=x;c.z=z;c.yaw=yaw
  const y=curb(x,z)
  Object.assign(c.body,{x,z,yaw,cos:cos(yaw),sin:sin(yaw)})
  c.root.position.set(x,y+.012+Math.sin((x+z)*1.6)*Math.min(.01,Math.abs(speed)*.0004),z)
  c.root.rotation.set(pitch,yaw,roll,'YXZ')
  c.shadow.position.set(x,y+.043,z);c.shadow.rotation.y=yaw
  if(c.rims)for(const {d,rim} of c.rims){rim.visible=c.state!==2;rim.rotation.x-=speed*dt/.34;rim.rotation.y=d<0?-turn*.48:0}
  if(c.state!==2){
   c.pulse.position.x=c.wreck.position.x=x;c.pulse.position.z=c.wreck.position.z=z
   c.pulse.rotation.y=c.wreck.rotation.y=yaw
  }
 }
 function restore(arr){
  for(let c of fleet){
   c.moved=false
   if(c.initial)place(c,...c.initial)
  }
  if(Array.isArray(arr))for(let v of arr.slice(0,fleet.length))if(validPark(v)){
   const [id,x,z,a]=v,c=fleet[id]
   if(!c)continue
   place(c,x,z,a);c.moved=true
   if(c.state===2){c.wreck.position.set(x,-.08,z);c.wreck.rotation.y=a}
  }
 }
 function validPark(a){return Array.isArray(a)&&a.length===4&&a.every(Number.isFinite)&&Number.isInteger(a[0])&&!!fleet[a[0]]&&inside(a[1],a[2])&&Math.abs(a[3])<=4}
 const position=c=>[c.id,+c.x.toFixed(3),+c.z.toFixed(3),+wrap(c.yaw).toFixed(4)]
 const parking=()=>fleet.filter(c=>c.moved&&c.driver==null&&game.car?.model!==c).map(position)
 function saveGarage(){
  if(game.net.id>0)return
  try{localStorage.setItem(slot,JSON.stringify(parking()));localStorage.setItem(slot+'.damage',JSON.stringify(damageState()));garageDirty=false}catch{}
 }
 function freeSpot(c){
  let x=c.x,z=c.z
  for(let radius of [1.71,2.14,3.54,4.35,5.63,7.17])for(let a of [-pi/2,pi/2,-1.23,1.23,0,pi,-2.14,2.14,.47,-.47]){
   let xx=x+sin(c.yaw+a)*radius,zz=z+cos(c.yaw+a)*radius
   if(!inside(xx,zz,1.1)||solids.some(o=>gap(o,xx,zz)<.39))continue
   return {x:xx,z:zz}
  }
  return null
 }
 function park(necessary=false,quiet=false){
  const g=game,d=g.car
  if(!d)return
  if(!necessary&&Math.hypot(d.vx,d.vz)>4.4){g.message('Сначала притормози',1.3);return}
  const c=d.model,spot=freeSpot(c)
  if(!spot&&!necessary){g.message('Для выхода нужно больше места',1.33);return}
  let p=g.p,x=spot?.x??1.75,z=spot?.z??42,y=curb(x,z)
  Object.assign(p,{x,z,y,floor:y,vx:0,vy:0,vz:0,ground:true,face:c.yaw,aim:0})
  g.car=null;g.look.heading=-c.yaw;g.look.pitch=.165;g.look.y=y;g.look.dist=2.49
  place(c,c.x,c.z,c.yaw);c.moved=true;c.localUntil=g.time+1.3
  if(!quiet){g.net.event(8,...position(c));saveGarage();g.fx.sound('land')}
  if(motor)soundGraph(g,null)
  for(let u of units)u.on=u.root.visible=u.shadow.visible=false
  g.patrol.reset();g.patrol.next=.47
  g.act=false;g.jumpTime=0;g.shot=false
  if(g.heat&&!quiet)g.message('Патруль рядом',1.29)
  g.objective();w.resetInput?.()
 }
 function near(g){
  if(g.zone||g.flight||g.cut||g.down||g.p.trick||g.p.install||g.armed||g.car)return null
  let best=null,dd=3.12
  for(let c of fleet){
   if(c.state!==0||c.driver!=null||c.brokenUntil>g.time||g.p.y>c.h+.37)continue
   let d=gap(c.body,g.p.x,g.p.z)
   if(d<dd){best=c;dd=d}
  }
  return best
 }
 function enter(){
  const g=game
  if(g.car){park();return}
  let c=near(g)
  if(!c){g.message('Подойди к свободной машине',1.3);return}
  c.moved=true
  const [limit,power,grip,brake,steer,lean,rough,mass]=profile(c)
  g.car={model:c,vx:0,vz:0,omega:0,speed:0,gas:0,turn:0,roll:0,pitch:0,yaw:c.yaw,
   limit,power,grip,brake,steer,lean,rough,mass,life:lifeOf(c),gear:1,rpm:.01,time:0,slipping:false}
  dustAt=0
  cameraYaw=c.yaw;camPitch=0;camOrbit=0;cameraSlow=0;arrest=0;collisionTime=0;blocked=0
  g.heat=Math.max(g.heat,g.contract?.id==='hunt'?3:1)
  g.act=false;g.jumpTime=0;g.shot=false;g.hidden=false;g.guided=null;g.poi=g.near=null
  g.patrol.reset();w.resetInput?.()
  Object.assign(g.p,{x:c.x,y:0,z:c.z,vx:0,vz:0,vy:0,face:c.yaw,ground:true,aim:0})
  g.fx.enable();g.fx.note(47,113,.52,.21);g.message(c.name+'   •   Уходи от погони',2.24)
  g.pursuit={time:0,lost:0,heat:g.heat,range:99,turned:0}
  for(let u of units){u.on=false;u.root.visible=u.shadow.visible=false;u.wait=0}
  g.net.event(10,c.id);g.objective()
 }
 w.ride=enter;w.nearCar=near;w.park=park
 function setLife(c,life){
  c.life=life
  if(game.car?.model===c)game.car.life=life
  garageDirty=true
 }
 function wreckCar(c,visible=true){
  if(c.state===2)return false
  const g=game,own=g.car?.model===c
  if(own)park(true,true)
  c.driver=null;c.moved=true
  setLife(c,0)
  c.wreck.position.set(c.x,curb(c.x,c.z)-.07,c.z)
  c.wreck.rotation.y=c.yaw
  g.otherWreck(c,false)
  if(visible&&!g.zone&&!g.cut&&!g.flight&&dist(g.p,c)<50){
   c.age=1.28;g.fx.blast(c,dist(g.p,c))
  }
  if(own)g.message('Машина взорвалась. Найди другую.',3)
  return true
 }
 function syncDamage(c){
  game.net.event(c.state===2?12:13,...position(c),lifeOf(c))
 }
 w.damageCar=(c,amount)=>{
  if(!game||!c||fleet[c.id]!==c||c.state!==0||c.driver!=null||!(amount>0)||!Number.isFinite(amount))return false
  const life=Math.max(0,lifeOf(c)-Math.max(1,Math.round(amount)))
  if(life===0)wreckCar(c)
  else {
   const before=lifeOf(c)
   setLife(c,life)
   if(before>28&&life<=28&&game.car?.model===c)game.message('Двигатель дымит',1.8)
  }
  syncDamage(c)
  return true
 }
 w.repairCampaignCar=(amount)=>{
  const g=game,c=g?.car?.model
  if(!c||g.heat||lifeOf(c)>=100||!Number.isFinite(amount)||amount<1)return false
  const life=Math.min(100,lifeOf(c)+Math.round(amount))
  setLife(c,life);c.repairUntil=g.time+2.25
  g.net.event(19,...position(c),life)
  saveGarage()
  return true
 }
 function traceDamage(dt){
  for(const c of fleet){
   const hp=lifeOf(c)
   if(hp>32||c.state!==2&&!c.root.visible||game.zone||dist(game.p,c)>50)continue
   c.smokeDelay=(c.smokeDelay||0)-dt
   if(c.smokeDelay>0)continue
   c.smokeDelay=hp===0?.34:.24
   const x=c.x-sin(c.yaw)*c.len*.66,z=c.z-cos(c.yaw)*c.len*.66
   const img=game.fx.smoke?.[Math.floor(Math.random()*game.fx.smoke.length)]
   if(img&&game.fx.particles.length<250)game.fx.particles.push({type:'smoke',img,size:hp===0?1.18:.64,x,y:curb(x,z)+c.h*.6,z,vx:.42,vz:.22,vy:.6+Math.random()*.7,t:0,life:.95+Math.random()*.55})
  }
 }
 function spark(x,z,strength){
  if(invincible>0)return
  invincible=.34
  let g=game
  g.fx.shake=Math.max(g.fx.shake,clamp(strength*.029,.11,.73))
  screenKick=clamp(strength*.031)
  g.fx.note(168,31,.38,.53);g.fx.note(4400,140,.43,.81,true)
  for(let j=0;j<20;j++){
   let a=Math.random()*pi*2,s=Math.random()*3
   g.fx.particles.push({type:'spark',col:j%2?'#ffbc5f':'#e4f5ff',x,y:.48,z,vx:s*cos(a),vz:s*sin(a),vy:1+Math.random()*5,t:0,life:.27+Math.random()*.54})
  }
 }
 // Resolve each end of the chassis as a swept circle against the local frame of each solid.
 function contact(d,x,z,nx,nz,penetration,impact=true,weight=1){
  d.x+=nx*penetration;d.z+=nz*penetration
  const dot=d.vx*nx+d.vz*nz
  if(dot>=0)return
  d.vx-=dot*nx*1.14;d.vz-=dot*nz*1.14
  const magnitude=-dot*weight
  if(magnitude>3.2&&impact&&invincible<=0){
   d.hit=(d.hit||0)+Math.round(Math.max(0,magnitude-3.1)*1.58/(.7+.3*d.mass))
   d.omega*=.27;d.pitch+=clamp(-dot*.005,0,.052)
   collisionTime=.63;spark(x,z,magnitude)
  }
 }
 function resolve(d,dt){
  const c=d.model,r=c.width*.971,h=c.len-r,dx=sin(d.yaw),dz=cos(d.yaw)
  const {minX,maxX,minZ,maxZ}=limits()
  const onX=clamp(d.x,minX+r+abs(dx)*h,maxX-r-abs(dx)*h)
  const onZ=clamp(d.z,minZ+r+abs(dz)*h,maxZ-r-abs(dz)*h)
  if(onX!==d.x)contact(d,d.x,d.z,Math.sign(onX-d.x),0,Math.abs(onX-d.x))
  if(onZ!==d.z)contact(d,d.x,d.z,0,Math.sign(onZ-d.z),Math.abs(onZ-d.z))
  function test(s,weight=1){
   if(s===c.body||s.h<.2||Math.abs(s.x-d.x)>s.w+s.d+c.len+.41||Math.abs(s.z-d.z)>s.w+s.d+c.len+.41)return
   for(let k=-1;k<=1;k++){
    const x=d.x+dx*h*k,z=d.z+dz*h*k
    let a=(x-s.x)*s.cos-(z-s.z)*s.sin,b=(z-s.z)*s.cos+(x-s.x)*s.sin
    if(Math.abs(a)>s.w+r||Math.abs(b)>s.d+r)continue
    let u=a-clamp(a,-s.w,s.w),v=b-clamp(b,-s.d,s.d),len=Math.hypot(u,v)
    if(len>=r)continue
    if(len<.00001){
     let ex=Math.abs(a)-s.w,ez=Math.abs(b)-s.d
     u=ex>ez?Math.sign(a)||1:0;v=ex<=ez?Math.sign(b)||1:0;len=Math.max(ex,ez)
    }else{u/=len;v/=len}
    const nx=u*s.cos+v*s.sin,nz=-u*s.sin+v*s.cos
    const parked=fleetBodies.get(s)
    const impact=-(d.vx*nx+d.vz*nz)
    if(parked?.state===0&&parked.driver==null&&impact>8&&invincible<=0)w.damageCar(parked,(impact-6)*1.32)
    contact(d,x-r*nx,z-r*nz,nx,nz,r-len,true,weight)
   }
  }
  for(const s of solids)test(s)
  for(const t of traffic)test(t.body,.5)
  for(const u of units)if(u.on&&Math.hypot(d.vx,d.vz)>.02)test(u.body,.48)
 }
 function drive(dt,input){
  const g=game,d=g.car,c=d.model
  d.x=c.x;d.z=c.z;d.time+=dt
  g.jumpTime=0;g.act=false;g.shot=false
  const n=Math.max(1,Math.ceil(dt*110)),h=dt/n
  let lateral=0,long=0
  const pavement=(w.lines||[]).some(([x,z,a,b])=>abs(d.x-x)<a*.5+.32&&abs(d.z-z)<b*.5+.32)
  const gripSurface=pavement?1:d.rough
  d.gas=damp(d.gas,clamp(input.forward,-1,1),10,dt)
  for(let step=0;step<n;step++){
   const forwardX=-sin(d.yaw),forwardZ=-cos(d.yaw),rightX=cos(d.yaw),rightZ=-sin(d.yaw)
   let v=d.vx*forwardX+d.vz*forwardZ,side=d.vx*rightX+d.vz*rightZ
   const gas=clamp(input.forward,-1,1),turn=clamp(input.right,-1,1),skid=input.brake
   d.turn=approach(d.turn,turn,h*(turn?4.7:6.4))
   const steering=(.615-.372*clamp(abs(v)/27))*d.turn*d.steer
   const rate=-v*Math.tan(steering)/(c.len*1.27)*(.66+.34*gripSurface)
   const maxRate=(skid?2.36:1.75)/(1+.024*abs(v))
   d.omega=damp(d.omega,clamp(rate*(skid?1.5:1),-maxRate,maxRate),skid?6.6:10,h)
   const yawStep=d.omega*h;d.yaw=wrap(d.yaw+yawStep)
   const slowing=gas*v<-.04
   const driveForce=slowing?d.brake:gas>=0?d.power*(1-.59*clamp(v/d.limit))*(.62+.38*clamp(d.life/45))*(.73+.27*gripSurface):6.32
   d.braking=slowing||skid;const prev=v
   if(slowing)v=approach(v,0,driveForce*h*abs(gas))
   else v+=driveForce*gas*h
   v=approach(v,0,(.58+.0046*v*v+(gas?0:1.13)+(skid?9.53:0))*h)
   v=clamp(v,-9.6,d.limit*(.73+.27*gripSurface))
   lateral=side
   const tyreForce=(skid?4.18:d.grip*(1+.35*clamp(1-abs(v)/11)))*gripSurface
   side=approach(side,0,tyreForce*h)
   side*=Math.exp(-h*(skid?.32:.94))
   d.vx=v*forwardX+side*rightX;d.vz=v*forwardZ+side*rightZ
   d.x+=d.vx*h;d.z+=d.vz*h
   long=(v-prev)/h
   resolve(d,h)
   d.speed=-sin(d.yaw)*d.vx-cos(d.yaw)*d.vz
   d.roll=damp(d.roll,-.068*d.lean*clamp(-d.omega*d.speed*.071,-1,1),7,h)
   d.pitch=damp(d.pitch,clamp(long*.0028,-.058,.047),8,h)
  }
  d.slipping=abs(lateral)>3.9||input.brake&&abs(d.speed)>3.4
  const v=abs(d.speed)/d.limit,shift=[0,.18,.35,.55,.76,1.08]
  while(d.gear<5&&v>shift[d.gear])d.gear++
  while(d.gear>1&&v<shift[d.gear-1]-.036)d.gear--
  const throttle=clamp((v-shift[d.gear-1])/(shift[d.gear]-shift[d.gear-1]))
  d.rpm=damp(d.rpm,.105+throttle*.65+.16*abs(d.gas),6,dt)
  if((dustAt-=dt)<=0&&abs(d.speed)>4&&(d.slipping||!pavement)){
   dustAt=.09
   const fx=g.fx,img=fx.smoke?.[Math.floor(Math.random()*fx.smoke.length)]
   if(img&&fx.particles.length<150)for(const side of [-1,1]){
    const x=d.x+sin(d.yaw)*c.len*.64+cos(d.yaw)*c.width*.83*side,z=d.z+cos(d.yaw)*c.len*.64-sin(d.yaw)*c.width*.83*side
    fx.particles.push({type:'smoke',img,size:pavement?.38:.5,x,z,y:curb(x,z)+.16,vx:d.vx*.12,vz:d.vz*.12,vy:.44,t:0,life:.36})
   }
  }
  if(d.slipping){
   if(skidDelay<=0){
    skidDelay=.054;const dir=sin(d.yaw),co=cos(d.yaw)
    for(let k of [-1,1]){
     const x=d.x+dir*c.len*.56+co*k*c.width*.77,z=d.z+co*c.len*.56-dir*k*c.width*.77
     skids.push({x,z,y:curb(x,z)+.034,vx:d.vx*.085,vz:d.vz*.085,t:4})
    }
    if(d.time%1<.16)g.fx.note(2650,1520,.17,.095,true)
   }
  }
  skidDelay-=dt
  place(c,d.x,d.z,d.yaw,dt,d.speed,d.turn,d.roll,d.pitch)
  Object.assign(g.p,{x:c.x,y:curb(c.x,c.z),z:c.z,vx:d.vx,vy:0,vz:d.vz,face:d.yaw})
  g.p.energy=100
  g.time+=dt;g.playTime+=dt;g.timeout-=dt
  cameraYaw=damp(cameraYaw,cameraYaw+wrap(d.yaw-cameraYaw),clamp(5+abs(d.speed)*.29,5,12),dt)
  if(input.yaw||input.pitch){camOrbit-=dt*input.yaw;camPitch=clamp(camPitch+dt*input.pitch,-.2,.37);cameraSlow=1.15}
  else if((cameraSlow-=dt)<0){camOrbit=damp(wrap(camOrbit),0,4,dt);camPitch=damp(camPitch,0,4,dt)}
  g.look.heading=-cameraYaw-camOrbit
  if(d.hit){const hit=d.hit;d.hit=0;w.damageCar(c,hit);if(!g.car)return}
  soundGraph(g,d)
  if(abs(d.speed)>.5||input.forward)g.pursuit.started=true
  if(g.pursuit.started)pursue(dt)
  if(g.car)g.objective()
 }
 function chaseCamera(cam,dt,shake){
  const d=game.car,c=d.model,speed=clamp(Math.abs(d.speed)/32),yaw=cameraYaw+camOrbit
  let len=6.9+1.94*speed,dy=2.61+speed*.66+camPitch*6,dx=sin(yaw)*len,dz=cos(yaw)*len
  const height=c.h*.91+.18
  // Compress the boom smoothly near walls. Check oblique approaches too.
  let f=1
  for(let s of solids){
   if(s===c.body||s.h<height||s.kind==='pole'&&!s.tree||Math.abs(s.x-c.x)>s.d+s.w+10||Math.abs(s.z-c.z)>s.d+s.w+10)continue
   const x=(c.x-s.x)*s.cos-(c.z-s.z)*s.sin,z=(c.z-s.z)*s.cos+(c.x-s.x)*s.sin
   let u=(dx*s.cos-dz*s.sin)||1e-6,v=(dz*s.cos+dx*s.sin)||1e-6
   const a=(-s.w-.24-x)/u,b=(s.w+.24-x)/u,i=(-s.d-.24-z)/v,j=(s.d+.24-z)/v
   const enter=Math.max(.001,Math.min(a,b),Math.min(i,j))
   if(enter<Math.min(f,Math.max(a,b),Math.max(i,j))&&height+dy*enter<s.h+.21)f=enter
  }
  d.camLen=Math.min(f,damp(d.camLen??1,1,7,dt))
  const t=d.camLen,j=()=>shake*(Math.random()-.5)*.23
  cam.position.set(c.x+dx*t+j(),height+dy*t+Math.max(0,.69-t)*5.82+j(),c.z+dz*t+j())
  cam.lookAt(c.x-sin(yaw)*(1+1.55*speed)*t,height-.176,c.z-cos(yaw)*(1+1.55*speed)*t)
  cam.rotateZ(.016*d.turn*speed)
  cam.fov=damp(cam.fov,60+speed*10,8,dt);cam.updateProjectionMatrix();cam.updateMatrixWorld()
  return 0
 }
 const xs=[-100,-66,0,48,114,148],zs=[-137,-86,0,86,137]
 function closest(list,v){return list.reduce((best,n)=>abs(n-v)<abs(best-v)?n:best)}
 function nav(from,to){
  if(clear(from,to,true,game?.car?.model.body))return to
  const extension=w.bounds&&(from.x< -104||to.x< -104||from.x>151||to.x>151||abs(from.z)>145||abs(to.z)>145)
  const nx=extension?[-170,...xs,218]:xs,nz=extension?[-210,...zs,210]:zs
  let x=closest(nx,from.x),z=closest(nz,from.z),tx=closest(nx,to.x),tz=closest(nz,to.z)
  let opts=[{x,z},{x:tx,z},{x,z:tz},{x:tx,z:tz},{x:tx,z:to.z},{x:to.x,z:tz}]
  for(let xx of nx)for(let zz of nz)opts.push({x:xx,z:zz})
  let best=null,score=1e6
  for(let q of opts){
   let l=dist(from,q)
   if(l<3.6||l>128)continue
   let cost=l+Math.abs(q.x-to.x)+Math.abs(q.z-to.z)
   if(cost>=score||!clear(from,q,true,game?.car?.model.body))continue
   best=q;score=cost
  }
  return best||{x,z}
 }
 w.nav=nav
 function initCop(u,d,i){
  const dirX=sin(d.yaw),dirZ=cos(d.yaw)
  let a=17+8*i
  for(let t=0;t<42;t++){
   let x=d.x+a*dirX+(i-1)*3*dirZ,z=d.z+a*dirZ-(i-1)*3*dirX
   if(t){
    const ang=t<26?d.yaw+(t%2?1:-1)*Math.ceil(t/2)*.116:d.yaw+t*2.39
    x=d.x+a*sin(ang);z=d.z+a*cos(ang)
   }
   if(!inside(x,z,4)||solids.some(s=>gap(s,x,z)<3.15)||units.some(b=>b!==u&&b.on&&dist(b,{x,z})<6))continue
   u.on=true;u.speed=Math.max(6,abs(d.speed)*.78);u.timer=0;u.stuck=0;u.turn=0
   u.root.visible=u.shadow.visible=true;place(u,x,z,Math.atan2(x-d.x,z-d.z));break
  }
 }
 function pursue(dt){
  const g=game,d=g.car,a=g.pursuit
  if(!a||!g.heat){for(let u of units)u.on=u.root.visible=u.shadow.visible=false;return}
  a.time+=dt;alarm-=dt
  if(alarm<=0){
   alarm=2.8
   const volume=clamp(1-a.range/55,.22,1)*.063
   g.fx.note(490,860,.66,volume);g.fx.note(860,525,.57,volume,false,.74)
  }
  a.turned+=abs(d.omega)*dt
  let min=999,seen=false
  for(let i=0;i<units.length;i++){
   let u=units[i]
   if(i>=g.heat||a.time<.55+1.01*i){u.on=u.root.visible=u.shadow.visible=false;continue}
   if(!u.on)initCop(u,d,i)
   if(!u.on)continue
   u.timer-=dt
   if(u.timer<0){u.goal=nav(u,d);u.timer=.28}
   const r=dist(u,d),to=u.goal
   min=Math.min(min,r)
   if(r<27&&clear(u,d,true,d.model.body))seen=true
   let err=wrap(Math.atan2(u.x-to.x,u.z-to.z)-u.yaw)
   u.turn=damp(u.turn,clamp(err*2,-1,1),5,dt)
   let speed=(19.5+g.heat*1.65+i*.64)*clamp(1-abs(err)*.46,.21,1)
   if(r<15)speed=Math.min(speed,Math.max(0,abs(d.speed)*.81+1.93*(r-5.22)))
   u.speed=approach(u.speed,speed,dt*(u.speed>speed?16:9.1))
   let yaw=wrap(u.yaw+dt*u.turn*(1.79-u.speed*.025)),x=u.x-sin(yaw)*u.speed*dt,z=u.z-cos(yaw)*u.speed*dt
   if(dist(d,{x,z})<Math.max(5.15,u.len+d.model.len+.31)&&dist(d,{x,z})<r){
    x=u.x;z=u.z;u.speed=Math.min(u.speed,abs(d.speed));u.stuck=0
   }else if(solids.some(s=>s!==d.model.body&&s.h>.5&&abs(s.x-x)<s.w+s.d+3&&abs(s.z-z)<s.w+s.d+3&&gap(s,x,z)<1.55)||units.some(o=>o!==u&&o.on&&dist(o,{x,z})<3.66)){
    u.speed*=.46;u.stuck+=dt
    yaw=u.yaw+dt*(u.turn>=0?1:-1)*1.8;x=u.x+sin(yaw)*1.44*dt;z=u.z+cos(yaw)*1.44*dt
    if(u.stuck>3.4&&r>28){u.on=u.root.visible=u.shadow.visible=false;continue}
   }else u.stuck=0
   const {minX,maxX,minZ,maxZ}=limits()
   place(u,clamp(x,minX+4,maxX-4),clamp(z,minZ+4,maxZ-4),yaw,dt,u.speed,u.turn,-u.turn*.06)
  }
  a.range=min
  if(a.time>1.25){
   if(!seen||min>27)a.lost+=dt
   else a.lost=Math.max(0,a.lost-dt*.72)
   if(min<6.2&&abs(d.speed)<1.9)arrest+=dt
   else arrest=Math.max(0,arrest-dt*1.75)
   if(arrest>5.7){park(true);g.down=2.1;g.p.hp=0;g.heat=0;g.message('Перехват',1.7);return}
   if(a.lost>=5.6){
    for(let u of units)u.on=u.root.visible=u.shadow.visible=false
    g.heat=0;a.won=true;g.reward(85,'Отрыв от патруля');g.fx.chime();g.escaped=(g.escaped||0)+1
   }
  }
 }
 function flow(dt){
  for(let car of traffic){
   const len=2*(180+172)
   let m=car.mileage%len,x,z,angle
   if(m<172){x=-63;z=86-m;angle=0}
   else if((m-=172)<180){x=-66+m;z=-83;angle=-pi/2}
   else if((m-=180)<172){x=111;z=-86+m;angle=pi}
   else{x=114-(m-172);z=83;angle=pi/2}
   if(game.car&&dist(game.p,car)<5||!game.car&&!game.zone&&dist(game.p,car)<4)continue
   car.mileage+=car.speed*dt
   // Round the four corners without sudden direction changes.
   const yaw=wrap(car.yaw+clamp(wrap(angle-car.yaw),-dt*2.38,dt*2.38))
   place(car,car.mileage<1||dist(car,{x,z})>6?x:damp(car.x,x,8,dt),car.mileage<1||dist(car,{x,z})>6?z:damp(car.z,z,8,dt),yaw,dt,car.speed)
  }
 }

 function replicate(dt){
  const g=game
  for(const car of fleet)if(car.driver!==undefined&&car.driver!==null){
   const peer=g.net.peers.get(car.driver)
   if(!peer||peer.zone||peer.flag!==car.id+10){
    car.driver=null;car.moved=true;garageDirty=true
   }
  }
  for(const p of g.net.peers.values()){
   if(p.zone||p.hp<=0||!Number.isInteger(p.flag)||p.flag<10)continue
   const c=fleet[p.flag-10]
   if(!c||c.state===2||c.driver!=null&&c.driver<p.id)continue
   if(g.car?.model===c){
    if(g.net.id<p.id)continue
    park(true,true);g.message('Машину уже заняли',2)
   }
   c.driver=p.id;c.moved=true
   const {minX,maxX,minZ,maxZ}=limits()
   place(c,clamp(p.x,minX+1,maxX-1),clamp(p.z,minZ+1,maxZ-1),p.face,dt,p.vel)
  }
  if(g.net.count>1&&g.car&&g.heat&&(netClock-=dt)<=0){
   netClock=.15;g.net.event(9,...units.flatMap(u=>[+!!u.on,+u.x.toFixed(2),+u.z.toFixed(2),+u.yaw.toFixed(3)]))
  }
  if(!g.car)for(let u of units){
   u.on=u.root.visible=u.shadow.visible=!!(u.remote&&g.time-lastSync<.63&&!g.zone&&!g.flight&&!g.cut)
   if(!u.on)continue
   const [x,z,a]=u.remote
   place(u,damp(u.x,x,12,dt),damp(u.z,z,12,dt),u.yaw+wrap(a-u.yaw)*clamp(dt*12))
  }
  if(garageDirty&&(saveDelay-=dt)<=0){saveDelay=2;saveGarage()}
 }
 function applyDamage(states,init=false){
  if(!Array.isArray(states))return
  for(const v of states.slice(0,fleet.length))if(validDamage(v)){
   const [id,x,z,a,life]=v,c=fleet[id]
   if(lifeOf(c)<=life||life>0&&c.repairUntil>game.time)continue
   if(life===0&&game.car?.model!==c)place(c,x,z,a)
   if(life===0)wreckCar(c,!init)
   else setLife(c,life)
  }
 }
 function setupNet(g){
  const pose=g.poseData.bind(g),incoming=g.incoming.bind(g),snapshot=g.snapshot.bind(g),apply=g.applyWorld.bind(g),load=g.loadWorld.bind(g)
  g.poseData=bg=>{const a=pose(bg);if(g.car)a[8]=10+g.car.model.id;return a}
  g.snapshot=()=>{
   let snap=snapshot();snap.garage=parking();snap.vehicleDamage=damageState()
   if(g.car){const out=freeSpot(g.car.model);if(out)snap.loc=[0,0,out.x,out.z,0,g.look.heading]}
   return snap
  }
  g.applyWorld=(v,init=false)=>{
   applyDamage(v?.vehicleDamage,init)
   apply(v,init)
   if(g.car?.model.state===2)park(true,true)
   if(!init&&Array.isArray(v?.garage))for(let item of v.garage.slice(0,fleet.length))if(validPark(item)){
    const [id,x,z,a]=item,c=fleet[id]
    if(g.car?.model===c||c.driver!=null||c.state===2||c.localUntil>g.time)continue
    place(c,x,z,a);c.moved=true
   }
  }
  g.loadWorld=v=>{
   if(g.car)park(true,true)
   lastSync=-1;for(let u of units)u.on=u.root.visible=u.shadow.visible=false
   for(let c of fleet){
    c.driver=null;c.localUntil=0;c.brokenUntil=0;c.life=100;c.smokeDelay=0;c.repairUntil=0
    if(c.loan){c.state=0;c.root.visible=true;c.wreck.visible=c.pulse.visible=false;c.body.h=c.h;c.age=0}
   }
   restore(v?.garage);g.pin=null;g.contract=null
   load(v)
  }
  g.incoming=(from,e)=>{
   let [kind,id]=e
   if(kind===19){
    const c=fleet[id],peer=g.net.peers.get(from)
    if(!c||!peer||peer.zone||c.state!==0||g.car?.model===c||e.length!==6||!validPark(e.slice(1,5)))return false
    const life=e[5]
    if(!Number.isInteger(life)||life<1||life>100||c.driver!==from&&peer.flag!==id+10||dist(peer,{x:e[2],z:e[3]})>42)return false
    if(lifeOf(c)<life){setLife(c,life);c.repairUntil=g.time+2.25}
    return true
   }
   if(kind===12||kind===13){
    if(!validDamage(e.slice(1))||(e[5]===0)!==(kind===12))return false
    const c=fleet[id],peer=g.net.peers.get(from)
    if(c.state===2||g.car?.model===c||c.driver!=null&&c.driver!==from||!peer||peer.zone)return false
    const owns=c.driver===from||peer.flag===id+10
    const point={x:e[2],z:e[3]}
    if(owns?dist(peer,point)>42:dist(peer,c)>44||dist(c,point)>3)return false
    if(kind===13&&lifeOf(c)>e[5]){c.repairUntil=0;setLife(c,e[5])}
    else applyDamage([e.slice(1)])
    return true
   }
   if(kind===8&&validPark(e.slice(1))){
    const c=fleet[id]
    if(c.driver!=null&&c.driver!==from||g.car?.model===c)return false
    c.driver=null;c.moved=true;garageDirty=true
    place(c,...e.slice(2));return true
   }
   if(kind===10&&Number.isInteger(id)&&fleet[id]){
    const c=fleet[id]
    if(c.state!==0||c.driver!=null&&c.driver<from||g.car?.model===c&&g.net.id<from)return false
    if(g.car?.model===c)park(true,true)
    c.driver=from;return true
   }
   if(kind===9&&e.length===13){
    if(!g.car&&!g.zone){
     lastSync=g.time
     for(let i=0;i<units.length;i++){
      const u=units[i],[on,x,z,a]=e.slice(1+4*i,5+4*i)
      u.remote=on&&inside(x,z)&&abs(a)<7?[x,z,a]:null
      if(u.remote&&!u.on)place(u,x,z,a)
     }
    }
    return true
   }
   if(kind===11)return w.teamReward(g,from,id)
   if(g.car&&[5,6,7].includes(kind))return true
   return incoming(from,e)
  }
 }
 function paint(cam,width,height){
  const g=game,ctx=g.fx.g,pt=project(cam,width,height)
  ctx.save()
  if(!g.zone){
   for(let k of skids){
    let a=pt(k.x,k.y,k.z),b=pt(k.x-k.vx,k.y,k.z-k.vz)
    if(a.d<2||a.d>43||b.d<2)continue
    ctx.strokeStyle='rgba(12,15,20,'+(.31*clamp(k.t*.6))+')';ctx.lineWidth=clamp(.17*a.s,1,16);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()
   }
   ctx.globalCompositeOperation='lighter'
   if(g.car){
    const d=g.car,c=d.model,S=sin(d.yaw),C=cos(d.yaw)
    const lights=(w.lightLevel??.38)<.65
    if(lights)for(let k of [-1,1]){
     const x=c.x-S*c.len-C*c.width*k*.65,z=c.z-C*c.len+S*c.width*k*.65
     const cap=pt(x,c.h*.43,z),beam=pt(x-S*3.25,.04,z-C*3.25)
     if(cap.d>.7&&cap.d<23){
      const r=clamp(cap.s*.58,3,44),bloom=ctx.createRadialGradient(cap.x,cap.y,0,cap.x,cap.y,r)
      bloom.addColorStop(0,'#e1f4ff99');bloom.addColorStop(.24,'#c7e9ff47');bloom.addColorStop(1,'#93b7ff00')
      ctx.fillStyle=bloom;ctx.fillRect(cap.x-r,cap.y-r,2*r,2*r)
     }
     if(beam.d>1.3&&beam.d<24&&!E.occlusion({x,y:.85,z},{x:x-S*3.25,y:.07,z:z-C*3.25})){
      ctx.save();ctx.translate(beam.x,beam.y);ctx.rotate(Math.atan2(beam.y-cap.y,beam.x-cap.x));ctx.scale(1,.38)
      const r=clamp(beam.s*2.9,3,140),pool=ctx.createRadialGradient(0,0,0,0,0,r)
      pool.addColorStop(0,'#b1d0ed32');pool.addColorStop(.5,'#87a8d517');pool.addColorStop(1,'#6895bf00')
      ctx.fillStyle=pool;ctx.fillRect(-r,-r,2*r,2*r);ctx.restore()
     }
    }
    for(let k of [-1,1]){
     const x=c.x+S*c.len+C*c.width*k*.65,z=c.z+C*c.len-S*c.width*k*.65
     const p=pt(x,c.h*.55,z)
     if(p.d<2.1||p.d>15)continue
     const r=p.s*(d.braking?.86:.47)
     const grad=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r)
     grad.addColorStop(0,d.braking?'#ff3e1be6':'#ff2b114d')
     grad.addColorStop(.38,d.braking?'#ff291153':'#ec261e1d')
     grad.addColorStop(1,'#ff150000')
     ctx.fillStyle=grad;ctx.fillRect(p.x-r,p.y-r,2*r,2*r)
     if(d.braking){
      const road=pt(x+S*.35,.105,z+C*.35)
      ctx.save();ctx.translate(road.x,road.y);ctx.scale(1.46,.51)
      const gl=ctx.createRadialGradient(0,0,0,0,0,r)
      gl.addColorStop(0,'#ff27024a');gl.addColorStop(1,'#ef1a0000');ctx.fillStyle=gl
      ctx.fillRect(-r,-r,2*r,2*r);ctx.restore()
     }
    }
   }
   for(let u of units){
    if(!u.on||E.occlusion(cam.position,u))continue
    const k=sin(g.time*22)>0?1:-1,color=k===1?'255,40,52':'22,99,255'
    const p=pt(u.x+k*.44*cos(u.yaw),u.h+.17,u.z-k*.44*sin(u.yaw))
    if(p.d<1||p.d>62)continue
    const grad=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.s*1.52)
    grad.addColorStop(0,'rgba('+color+',.99)');grad.addColorStop(.21,'rgba('+color+',.51)');grad.addColorStop(1,'rgba('+color+',0)')
    ctx.fillStyle=grad;ctx.fillRect(p.x-p.s*2,p.y-p.s*2,p.s*4,p.s*4)
    ctx.fillStyle='rgba('+color+',.36)';ctx.fillRect(p.x-p.s*1.45,p.y-.75,p.s*2.9,1.5)
    let r=pt(u.x,.11,u.z)
    ctx.save();ctx.translate(r.x,r.y);ctx.scale(1,.31);ctx.fillStyle='rgba('+color+',.125)';ctx.beginPath();ctx.arc(0,0,r.s,0,pi*2);ctx.fill();ctx.restore()
   }
  }
  if(g.car&&screenKick>0){
   ctx.globalCompositeOperation='source-over';ctx.strokeStyle='rgba(255,87,47,'+screenKick+')';ctx.lineWidth=24;ctx.strokeRect(0,0,width,height)
  }
  ctx.restore()
  for(let f of w.paints)f(g,cam,width,height,pt)
 }
 w.start=g=>{
  game=g;g.escaped=0;g.takedowns=0;g.confirms=0
  for(const c of fleet)fleetBodies.set(c.body,c)
  try{restore(JSON.parse(localStorage.getItem(slot)||'[]'));applyDamage(JSON.parse(localStorage.getItem(slot+'.damage')||'[]'),true)}catch{}
  const original=g.step.bind(g),camera=g.camera.bind(g),overlay=g.overlay.bind(g),objective=g.objective.bind(g),reset=g.reset.bind(g)
  g.reset=()=>{if(!g.net.active)try{localStorage.removeItem(slot);localStorage.removeItem(slot+'.damage');localStorage.removeItem('shift07.jobs.3')}catch{}reset()}
  setupNet(g)
  for(const name of ['travel','movie','takeoff','revive']){
   if(!g[name])continue
   const base=g[name].bind(g)
   g[name]=(...args)=>{if(g.car)park(true);return base(...args)}
  }
  const patrol=g.patrol,hit=patrol.hit.bind(patrol),line=patrol.line.bind(patrol)
  patrol.hit=i=>{
   const hp=patrol.bots[i]?.hp
   hit(i)
   if(hp>0&&patrol.bots[i]?.hp<=0)g.takedowns++
  }
  patrol.line=(from,to,hostile)=>{
   line(from,to,hostile)
   if(from===g.p&&!hostile){
    g.kick=.15;g.fx.shake=Math.max(g.fx.shake,.052)
    if(to.hp>0){
     g.confirms++;g.hitTime=.18
     let delta=wrap(Math.atan2(to.x-from.x,from.z-to.z)-g.look.heading)
     if(abs(delta)<.52)g.look.heading+=delta*.16
     for(let j=0;j<7;j++)g.fx.particles.push({type:'spark',col:j%2?'#feea99':'#63faff',x:to.x,y:to.y+1.23,z:to.z,vx:Math.random()*4-2,vz:Math.random()*4-2,vy:1+Math.random()*2,t:0,life:.17+Math.random()*.15})
    }
   }
  }
  g.step=(dt,input)=>{
   invincible-=dt;collisionTime-=dt;screenKick=Math.max(0,screenKick-dt*1.93)
   g.kick=Math.max(0,(g.kick||0)-dt);g.hitTime=Math.max(0,(g.hitTime||0)-dt)
   skids=skids.filter(k=>(k.t-=dt)>0)
   for(let c of fleet)if(c.state===2)for(let {rim} of c.rims)rim.visible=false
   if(g.car&&(g.cut||g.down||g.zone||g.flight||g.car.model.state===2))park(true)
   if(g.car){
    drive(dt,input);patrol.show(dt)
    if(g.pursuit)g.pursuit.arrest=arrest
   }else original(dt,input)
   replicate(dt);traceDamage(dt)
   if(!g.zone){flow(dt);w.wheel.rotation.z=g.time*.103}
   for(let f of w.steps)f(g,dt,input)
  }
  const trees=solids.filter(s=>s.tree)
  g.camera=(cam,dt,shake=0)=>{
   const vis=g.car?chaseCamera(cam,dt,shake):camera(cam,dt,shake)
   const pos=cam.position,dx=g.p.x-pos.x,dz=g.p.z-pos.z
   for(const s of trees){
    let t=clamp(((s.x-pos.x)*dx+(s.z-pos.z)*dz)/(dx*dx+dz*dz||1),0,.87)
    s.tree.visible=!!(g.zone||g.cut||g.flight||pos.y<1.6||Math.hypot(s.x-pos.x-dx*t,s.z-pos.z-dz*t)>2.49)
   }
   return vis
  }
  g.overlay=(cam,width,height)=>{overlay(cam,width,height);if(!g.cut&&!g.flight)paint(cam,width,height)}
  g.objective=()=>{
   objective()
   if(g.car){
    g.poi=g.near=null
    if(!g.stage||g.mark===g.car.model)g.mark=null
    if(!g.mark||!g.stage){
     g.title=g.heat?'Погоня':'Свободная езда'
     g.hint=g.heat?(g.pursuit?.started?'Оторвись от патруля':'Левый стик — руль. Удерживай газ.'):g.level>=3&&!g.stage?'Выйди из машины для встречи с Бароном':g.car.model.name+'   ·   Выбери задание'
    }
   }
   w.objective(g)
  }
  w.loadContracts(g);g.objective()
 }
 w.bind=(g,ui)=>{
  w.mountContracts(g,ui)
  w.mountControls(g,ui)
  const pause=ui.page.bind(ui)
  ui.page=key=>{if(motor)soundGraph(g,null);pause(key)}
  window.addEventListener('blur',()=>{if(motor)soundGraph(g,null)})
 }
}
