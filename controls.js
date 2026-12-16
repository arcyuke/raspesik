// Each pointer owns one action until up, cancel or capture loss. All coordinates in logical landscape CSS pixels.
window.controlsDistrict=function(w){
 const {clamp}=w
 const key='shift07.input.3'
 const $=id=>document.getElementById(id)
 function coord(x,y){
  const frame=$('frame'),b=frame?.clientWidth?frame.getBoundingClientRect():null
  return innerWidth<innerHeight?[y-(b?.top||0),(b?.right??innerWidth)-x]:[x-(b?.left||0),y-(b?.top||0)]
 }
 function opts(){
  let o={sensitivity:100,dead:12}
  try{const p=JSON.parse(localStorage.getItem(key));if(p)for(let k in o)if(Number.isFinite(p[k]))o[k]=p[k]}catch{}
  return o
 }
 w.mountControls=(g,ui)=>{
  const prefs=opts()
  for(let id of ['sensitivity','dead']){
   const slider=$(id)
   slider.value=prefs[id]
   slider.oninput=()=>{
    prefs[id]=Number(slider.value);$(id+'Value').textContent=slider.value+' %'
    try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}
   }
   slider.oninput()
  }
  const touches=ui.drag,held=new Map(),baseClear=ui.clear.bind(ui)
  let swipeX=0,swipeY=0,lastTurn=0,offset=0,blockFollow=0,priorDrive=false,sprinting=false
  const stop=id=>{
   const t=touches.get(id)
   if(!t)return
   touches.delete(id);held.delete(t.type)
   t.el.classList.remove('held');t.stick?.classList.remove('held')
   if(t.knob){
    t.knob.style.transform='';t.stick.style.transform=''
   }
   if(t.type==='move'){offset=lastTurn=0;sprinting=false}
   if(t.el.hasPointerCapture?.(id))try{t.el.releasePointerCapture(id)}catch{}
  }
  ui.clear=()=>{
   for(let id of [...touches.keys()])stop(id)
   held.clear();swipeX=swipeY=offset=lastTurn=0;blockFollow=0;sprinting=false
   baseClear()
  }
  w.resetInput=ui.clear
  const end=e=>stop(e.pointerId)
  function move(e){
   const t=touches.get(e.pointerId)
   if(!t)return
   if(e.pointerType==='mouse'&&e.buttons===0)return stop(e.pointerId)
   e.preventDefault()
   let [x,y]=coord(e.clientX,e.clientY)
   if(t.type==='swipe'||t.type==='fire'){
    let m=3.12/Math.min(innerWidth,innerHeight)
    swipeX+=m*(x-t.x);swipeY+=m*(y-t.y);t.x=x;t.y=y
    return
   }
   if(!t.knob)return
   let dx=(x-t.cx)/t.radius,dy=(y-t.cy)/t.radius
   if(g.car&&t.type==='move')dy=0
   const len=Math.hypot(dx,dy),dead=clamp(prefs.dead/100,.03,.35),amount=clamp((len-dead)/(1-dead))
   dx/=len||1;dy/=len||1
   t.xv=dx*amount;t.yv=dy*amount
   t.knob.style.transform='translate3d('+(dx*Math.min(1,len)*t.radius*.84)+'px,'+(dy*Math.min(1,len)*t.radius*.84)+'px,0)'
  }
  function begin(e,type){
   if(ui.paused||g.cut||g.down||e.pointerType==='mouse'&&e.button!==0)return
   let el=e.currentTarget,[x,y]=coord(e.clientX,e.clientY),W=Math.max(innerWidth,innerHeight),H=Math.min(innerWidth,innerHeight)
   let floating=false
   if(type==='view'){
    floating=e.pointerType!=='mouse'&&x<W*.44&&y>H*.45
    if(floating&&held.has('move'))return
    type=floating?'move':'swipe'
   }
   if(held.has(type)||touches.has(e.pointerId))return
   if(g.flight&&['ride','jump','fire','use','look'].includes(type))return
   if(g.car&&['jump','fire','use','look'].includes(type))return
   if(!g.car&&['gas','brake','drift'].includes(type))return
   e.preventDefault();e.stopPropagation();g.fx.enable()
   const t={el,type,x,y,xv:0,yv:0}
   if(type==='move'||type==='look'){
    t.stick=$(type);t.knob=t.stick.querySelector('.knob')
    const b=t.stick.getBoundingClientRect(),[cx,cy]=coord((b.left+b.right)/2,(b.top+b.bottom)/2)
    t.radius=Math.max(25,Math.min(b.width,b.height??b.width)*.345)
    t.cx=cx;t.cy=cy
    // A broad start zone on the left also works with either thumb size.
    if(floating){
     const halfW=(innerWidth<innerHeight?(b.bottom-b.top):(b.right-b.left))*.5
     const halfH=(innerWidth<innerHeight?(b.right-b.left):(b.bottom-b.top))*.5
     const sx=clamp(x,halfW+6,W*.49-halfW),sy=clamp(y,H*.42+halfH,H-halfH-6)
     t.cx=x;t.cy=y;t.stick.style.transform='translate3d('+(sx-cx)+'px,'+(sy-cy)+'px,0)'
    }else{
     // A fresh thumb tap is neutral even at the edge of a visible stick.
     t.cx=x;t.cy=y
    }
    t.stick.classList.add('held')
   }
   touches.set(e.pointerId,t);held.set(type,t);el.classList.add('held')
   try{el.setPointerCapture(e.pointerId)}catch{}
   if(t.knob)move(e)
   if(type==='jump')g.jump()
   if(type==='use')g.action()
   if(type==='ride')w.ride()
   if(type==='fire')g.shot=true
  }
  for(const name of ['view','move','look','use','jump','ride','fire','drift','gas','brake']){
   const el=$(name)
   el.addEventListener('pointerdown',e=>begin(e,name),{passive:false})
   el.addEventListener('lostpointercapture',end)
   if(el.tagName==='BUTTON')el.addEventListener('click',e=>{
    if(e.detail||ui.paused||g.cut||g.down||g.flight)return
    if(name==='jump')g.jump()
    if(name==='fire')g.shot=true
    if(name==='use')g.action()
    if(name==='ride')w.ride()
   })
  }
  window.addEventListener('pointermove',move,{capture:true,passive:false})
  for(const name of ['pointercancel','pointerup'])window.addEventListener(name,end,true)
  for(const name of ['orientationchange','blur','pagehide'])window.addEventListener(name,ui.clear)
  let portrait=innerWidth<innerHeight
  window.addEventListener('resize',()=>{if(portrait!==(innerWidth<innerHeight)){ui.clear();portrait=!portrait}})
  document.addEventListener('fullscreenchange',ui.clear)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)ui.clear()})
  window.addEventListener('keydown',e=>{
   if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||ui.paused||g.cut||g.down||g.flight||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))return
   if(e.code==='KeyG'){e.preventDefault();w.ride()}
   if(e.code==='KeyJ'){e.preventDefault();ui.page('jobs')}
  })
  ui.input=(dt=.016)=>{
   let key=k=>ui.keys[k]?1:0,walk=held.get('move'),look=held.get('look')
   let forward=walk?-walk.yv:key('KeyW')-key('KeyS'),right=walk?walk.xv:key('KeyD')-key('KeyA')
   // Hysteresis keeps an analog thumb hovering around the sprint threshold stable.
   if(walk)sprinting=Math.hypot(forward,right)>(sprinting?.737:.847)
   const run=walk?sprinting:key('ShiftLeft')||key('ShiftRight')
   const curve=t=>t*(.33+.67*Math.abs(t)),m=prefs.sensitivity*.01
   let yaw=(key('ArrowRight')-key('ArrowLeft'))*2.35+curve(look?.xv||0)*2.76*m
   let pitch=(key('ArrowDown')-key('ArrowUp'))*1.52+curve(look?.yv||0)*1.78*m
   // Limit one-frame swipe jumps without shrinking ordinary gestures.
   const safeDt=Math.max(.001,dt)
   yaw+=clamp(swipeX*m,-.44,.44)/safeDt;pitch+=clamp(swipeY*m,-.31,.31)/safeDt
   swipeX=swipeY=0
   let shoot=!!(held.has('fire')||key('KeyF')),brake=!!(held.has('drift')||key('Space'))
   if(g.car){
    forward=held.has('brake')?-1:held.has('gas')?1:key('KeyW')-key('KeyS')
    return {forward,right,brake,run:false,yaw,pitch,shoot:false}
   }
   blockFollow-=dt
   if(yaw||pitch||shoot||g.kick){blockFollow=.48;lastTurn=offset=0}
   if(ui.follow&&!look&&!held.has('swipe')&&!g.flight&&!g.p.install&&!g.p.trick&&blockFollow<=0){
    // Ease toward the intended diagonal exactly once. Never rotate in place or invert reverse.
    if(forward>.21&&Math.abs(right)>.12){
     const theta=Math.atan2(right,forward)
     if(Math.sign(lastTurn)!==Math.sign(theta))offset=0
     lastTurn=theta
     let delta=theta-offset
     let inc=Math.sign(delta)===Math.sign(theta)?clamp(delta*(1-Math.exp(-dt*5)),-2.16*dt,2.16*dt):0
     yaw+=inc/dt;offset+=inc
     const r=Math.hypot(right,forward),angle=Math.sign(delta)===Math.sign(theta)?delta:0
     forward=r*Math.cos(angle);right=r*Math.sin(angle)
    }else lastTurn=offset=0
   }
   return {forward,right,brake,run,yaw,pitch,shoot}
  }
  const update=ui.update.bind(ui)
  const set=(name,value)=>{let el=$(name);if(el.textContent!==String(value))el.textContent=value}
  const actionLabels=new Map()
  function label(name,value){
   if(actionLabels.get(name)===value)return
   $(name).setAttribute('aria-label',value);actionLabels.set(name,value)
  }
  ui.update=(cam,width,height)=>{
   update(cam,width,height)
   if(ui.paused||g.cut)return
   const car=g.car,p=g.p
   if(priorDrive!==!!car){priorDrive=!!car;$('hud').classList.toggle('driving',priorDrive)}
   const c=w.nearCar(g)
   $('ride').hidden=(!c&&!car)||!!g.flight||!!g.down
   $('use').hidden=!!(car||g.flight||g.down||p.install)||!(g.near||g.armed||g.poi)
   $('look').classList.toggle('aiming',!!(held.has('look')||held.has('fire')))
   $('hud').classList.toggle('pressure',!!g.heat)
   label('rank','Герой: уровень '+g.level+'. Открыть навыки')
   label('ride',car?'Выйти из машины':'Сесть в машину')
   label('use',g.armed?'Активировать импульс':g.poi?(g.use||'Действие'):'Заложить заряд')
   $('use').classList.toggle('ready',!!g.armed)
   $('ride').classList.toggle('slow-first',!!car&&Math.hypot(car.vx,car.vz)>4.4)
   set('rideText',car?'Выйти':'Сесть')
   set('useText',g.armed?'Импульс':g.poi?'Действие':'Заряд')
   if(!g.zone&&!g.flight){
    const road=p.z< -94?'Грузовой порт':p.z>97?'Набережная':p.x>105?'Сити':p.x< -58?'Западный район':Math.abs(p.z)>74?'Кольцевая':null
    if(road)set('road',road)
   }
   if(g.armed||g.poi||g.near){
    set('callText',p.install?'Установка…':g.armed?'Импульс готов':g.poi?g.use:'')
    if(g.near&&!p.install&&!g.armed&&!g.poi)$('callout').hidden=true
   }
   if(!g.mark)$('goal').hidden=true
   if(car){
    const a=g.pursuit
    set('speed',Math.round(Math.abs(car.speed)*3.6))
    set('gear',car.speed<-.6?'R':Math.abs(car.speed)<.5?'N':'D'+car.gear)
    set('chaseText',a.arrest>.2&&g.heat?'Перехват':g.heat?'Отрыв':car.slipping?'Занос':'Кузов')
    $('escape').style.width=100*clamp(g.heat?(a.arrest>.2?a.arrest/5.7:a.lost/5.6):car.life/100)+'%'
    $('escape').style.background=g.heat&&a.arrest>.2||car.life<30?'#ff6657':'#6be2d0'
    set('life',Math.round(car.life)+' %')
   }
   if(!g.flight&&!car&&!g.contract&&!g.pin&&!g.stage&&!g.near&&!g.poi&&!g.armed&&!g.zone){
    set('taskTitle','Район 07')
    set('taskHint','Выбери задание или подойди к машине')
   }
   $('cross').hidden=!!(car||g.flight||g.cut||g.down||!(g.heat||g.kick||g.hitTime||g.patrol.target!=null||held.has('look')||held.has('fire')))
   $('cross').classList.toggle('hit',g.hitTime>0)
   $('cross').style.transform='translate(-50%,-50%) scale('+(1+g.kick*3.1)+')'
  }
 }
 w.paints.push((g,cam,W,H,pt)=>{
  if(g.car)return
  let bot=g.patrol.bots[g.patrol.target]
  if(!bot||bot.hp<=0)return
  let p=pt(bot.x,bot.y+1.15,bot.z)
  if(p.d<.4)return
  let c=g.fx.g,r=clamp(p.s*.49,9,36)
  c.save();c.translate(p.x,p.y);c.strokeStyle=g.hitTime?'#fff':'#ffb964';c.lineWidth=2.15
  c.beginPath()
  for(let a of [-1,1])for(let b of [-1,1]){c.moveTo(a*r*.52,b*r);c.lineTo(a*r,b*r);c.lineTo(a*r,b*r*.52)}
  c.stroke();c.restore()
 })
}
