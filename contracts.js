// Side jobs are pick-up-and-play. Each rider picks a route, the crew earns the reward.
window.contractDistrict=function(w){
 const {engine:E,clamp,dist,fleet}=w,by=id=>document.getElementById(id)
 const slot='shift07.jobs.3'
 const jobs=[
  ['ring','Южное кольцо','Гонка','Пройди восемь ворот вокруг центра за 85 секунд. Время пойдёт с первых ворот.',240,[[0,84],[111,86],[113,3],[114,-86],[3,-86],[-66,-85],[-66,0],[-66,86],[1,86]],85],
  ['hunt','Красная линия','Погоня','Сядь в машину и уйди от перехвата с тремя звёздами. Продержись за рулём до конца.',280,[]],
  ['box','Ночной рейс','Доставка','Забери груз в порту пешком, доставь его к колесу обозрения на машине и выйди у причала.',260,[[-4,-105],[2,86],[27,136]]],
  ['roof','Выше доков','Паркур','Поднимись по ящикам на три контейнера. Начни с маленького ящика перед каждой меткой.',300,[[-20,-111,2.52],[20,-112,2.52],[67,-108,2.52]]],
  ['arc','Под прикрытием','Арена','Доберись до делового квартала пешком и выведи из игры трёх бойцов патруля.',240,[[114,2]]],
  ['coast','До рассвета','Спринт','На машине пройди южный участок от пляжа до маяка за 30 секунд. Береги кузов.',205,[[-96,137],[-51,137],[0,137],[45,137],[87,137],[146,137]],30],
  ['sight','Город с воды','Разведка','Найди четыре точки у воды, в квартале башен и на грузовом причале. Транспорт любой.',170,[[30,140],[149,41],[114,-136],[-64,-137]]],
  ['walk','Пеший курьер','Забег','Пробеги маршрут по проспекту и набережной за 50 секунд. Следи за запасом сил.',185,[[0,33],[0,80],[0,132],[47,136],[48,86]],50]
 ].map(([id,title,kind,info,xp,route,time],index)=>({id,title,kind,info,xp,index,time,route:route.map(([x,z,y=0])=>({x,z,y}))}))
 let records={},goal=null,routeTime=0,teamTime=new Map()
 w.jobs=jobs
 w.loadContracts=g=>{
  try{records=JSON.parse(localStorage.getItem(slot))||{}}catch{}
  g.contract=null;g.pin=null
 }
 function carPoint(g){
  let nearest=null,r=Infinity
  for(let c of fleet){
   if(c.state||c.driver!=null||c.brokenUntil>g.time)continue
   const d=dist(g.p,c)
   if(d<r){r=d;nearest=c}
  }
  return nearest
 }
 function start(g,id){
  g.pin=null;g.guided=null
  const job=jobs.find(j=>j.id===id)
  g.contract=job?{...job,i:0,elapsed:0,started:false,base:g.takedowns,won:g.escaped}:null
  g.message(job?job.title+'   ·   +'+job.xp+' XP':'Возврат к сюжету',1.72)
  g.objective()
 }
 w.startJob=start
 function complete(g,j){
  const best=records[j.id]||{}
  records[j.id]={runs:(best.runs||0)+1,time:Math.min(best.time||Infinity,j.elapsed)}
  try{localStorage.setItem(slot,JSON.stringify(records))}catch{}
  g.contract=null;g.net.event(11,j.index);g.fx.chime();g.reward(j.xp,j.title)
  g.message('Выполнено   •   '+j.title+'   +'+j.xp+' XP',3);g.objective()
 }
 w.teamReward=(g,from,index)=>{
  if(!Number.isInteger(index)||!jobs[index]||(teamTime.get(from)??-1e4)+2.5>g.time)return false
  teamTime.set(from,g.time)
  if(g.net.host)g.reward(jobs[index].xp,'Команда   ·   '+jobs[index].title)
  else g.message('Игрок '+(from+1)+'   •   '+jobs[index].title,1.9)
  return true
 }
 function retry(g,j,text){
  j.started=false;j.elapsed=j.i=0;j.won=g.escaped;j.base=g.takedowns
  g.message(text+'   ·   Попробуй ещё раз',2.4)
 }
 function update(g,dt){
  const j=g.contract
  if(!j||g.flight||g.cut||g.zone)return
  if(g.down){if(j.started)retry(g,j,'Перехват');return}
  const driver=g.car
  if(j.started)j.elapsed+=dt
  if(j.id==='hunt'){
   if(driver&&!j.started){
    j.started=true;j.won=g.escaped;g.heat=3
    Object.assign(g.pursuit,{lost:0,heat:3,time:0,won:false});g.fx.chime()
   }
   if(j.started&&g.escaped>j.won)return complete(g,j)
   if(j.started&&!driver)retry(g,j,'Ты вышел из машины')
   return
  }
  if(j.id==='arc'&&j.started){
   if(g.takedowns-j.base>=3)return complete(g,j)
   if(!driver&&!g.heat){g.patrol.alert(2);g.patrol.next=.85}
   return
  }
  if(j.time&&j.started&&j.elapsed>=j.time)return retry(g,j,'Время вышло')
  if(j.id==='walk'&&driver&&j.started)return retry(g,j,'Только пешком')
  if(j.id==='coast'&&j.started&&(!driver||driver.life<65))return retry(g,j,'Береги машину')
  let goal=j.route[j.i],r=dist(g.p,goal)
  if(r>(j.id==='roof'?1.66:driver?6.35:3.58))return
  if(j.id==='roof'&&(driver||Math.abs(g.p.y-goal.y)>.36||!g.p.ground))return
  if(['ring','coast'].includes(j.id)&&!driver||['arc','walk'].includes(j.id)&&driver)return
  if(j.id==='box'&&!!driver!==(j.i===1))return
  if(!j.started){j.started=true;j.elapsed=0;j.base=g.takedowns}
  if(j.id==='arc'){g.patrol.alert(2);g.patrol.next=.21;return}
  j.i++
  if(j.i>=j.route.length)return complete(g,j)
  g.fx.chime()
  if(j.id==='box')g.message(j.i===1?'Груз получен. Садись за руль':'Осталось выйти у причала',2.2)
 }
 w.objective=g=>{
  if(g.flight||g.zone||g.cut||g.armed||g.p.install)return
  let j=g.contract
  if(j){
   g.title=j.title
   let total=j.route.length,at=j.i
   const driving=['ring','coast','hunt'].includes(j.id)||j.id==='box'&&j.i===1
   const foot=['walk','roof','arc'].includes(j.id)||j.id==='box'&&j.i!==1
   g.mark=j.route[at]
   g.hint=j.kind+'   '+(at+1)+' / '+total
   if(j.id==='hunt'){g.hint='Оторвись от трёх экипажей';g.mark=null}
   if(j.id==='arc'&&j.started){g.mark=null;g.hint='Патруль   '+Math.min(3,g.takedowns-j.base)+' / 3'}
   if(j.id==='roof')g.hint='На контейнер   '+(at+1)+' / 3'
   if(j.id==='box')g.hint=['Забери груз в порту','Доедь до набережной','Отдай груз у причала'][at]
   if(j.time)g.hint=!j.started?'Доберись до старта':(total>1?'Ворота   '+at+' / '+(total-1):'')+'    ·    '+Math.ceil(j.time-j.elapsed)+' с'
   if(driving&&!g.car){g.mark=carPoint(g);g.hint='Сядь в любую машину'}
   if(foot&&g.car)g.hint='У цели выйди из машины'
  }
  if(g.pin){g.mark=g.pin;g.title=g.pin.name||'Метка на карте';g.hint='Коснись карты для смены цели'}
 }
 w.steps.push((g,dt)=>{
  update(g,dt)
  if(g.pin&&!g.zone&&(dist(g.p,g.pin)<(g.car?5:3.2)||g.pin.state===2)){g.pin=null;g.message('На месте',1.3)}
  if(g.contract||g.pin)w.objective(g)
  const m=g.mark,show=!g.zone&&!g.flight&&!g.cut&&!g.armed&&m&&(g.pin||g.contract)&&!m.body
  w.beacon.visible=!!show
  if(show){w.beacon.position.set(m.x,(m.y||0)+.03,m.z);w.beacon.rotation.y=g.time*.7}
 })
 w.map=(g,big)=>{
  let canvas=by(big?'district':'map'),ctx=canvas.getContext('2d'),N=canvas.width,P=g.p
  const scale=N/(big?321:g.car?123:82),cx=big?24:P.x,cz=big?0:P.z,X=x=>N*.5+(x-cx)*scale,Z=z=>N*.5+(z-cz)*scale
  const dot=(o,r,col,line='#0b1520')=>{
   if(!o)return
   const x=X(o.x),z=Z(o.z)
   if(x<-10||z<-10||x>N+10||z>N+10)return
   ctx.beginPath();ctx.arc(x,z,r,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=line;ctx.lineWidth=2;ctx.stroke()
  }
  const rect=(x,z,a,b,c)=>{ctx.fillStyle=c;ctx.fillRect(X(x-a/2),Z(z-b/2),a*scale,b*scale)}
  ctx.save()
  ctx.fillStyle='#153b50';ctx.fillRect(0,0,N,N)
  rect(24,0,266,299,'#12212f')
  for(let l of w.lines)rect(...l,'#384b5c')
  for(let s of E.blocks)rect(s.x,s.z,s.w*2,s.d*2,'#192c3b')
  for(let s of w.blocks)if(s.h<7)rect(s.x,s.z,s.w*2,s.d*2,'#203342')
  if(big){
   ctx.textAlign='center';ctx.font='500 23px OS,sans-serif';ctx.fillStyle='#b8cdda'
   for(let [name,x,z] of [['ПОРТ',24,-118],['СИТИ',132,41],['ЦЕНТР',24,43],['НАБЕРЕЖНАЯ',24,115]])ctx.fillText(name,X(x),Z(z))
  }
  for(let o of E.facades)if(!o.destroyed)dot(o,big?4.7:4,'#47cbb9')
  for(let o of E.tokens)if(!o.got)dot(o,big?7:7.4,'#ffb93d')
  for(let o of fleet)if(!o.state&&o!==g.car?.model)dot(o,big?7.1:7.6,o.driver!=null?'#4098fa':'#d7e8ee')
  for(let o of E.points[0])if(o.type!=='house'&&!o.destroyed)dot(o,big?6.8:5,'#47cbb9')
  for(let o of g.net.peers.values())if(!o.zone)dot(o,10,'#53adff')
  for(let o of g.patrol.bots)if(o?.hp>0)dot(o,8,'#fb514d')
  for(let o of w.units)if(o.on)dot(o,10,Math.sin(g.time*18)>0?'#fc4940':'#337bff')
  if(g.mark){
   const goal=g.mark,r=dist(P,goal),q=big?1:Math.min(1,N*.407/(scale*r||1))
   let p={x:P.x+(goal.x-P.x)*q,z:P.z+(goal.z-P.z)*q}
   ctx.strokeStyle='#ffcb62c7';ctx.setLineDash([6,9]);ctx.lineWidth=3.6;ctx.beginPath();ctx.moveTo(X(P.x),Z(P.z));ctx.lineTo(X(p.x),Z(p.z));ctx.stroke();ctx.setLineDash([])
   dot(p,big?13:14,'#ffc056');dot(p,5,'#17202b')
  }
  ctx.translate(X(P.x),Z(P.z));ctx.rotate(g.look.heading)
  ctx.beginPath();ctx.moveTo(0,-24);ctx.lineTo(15,14);ctx.lineTo(0,8);ctx.lineTo(-15,14);ctx.closePath()
  ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=3.7;ctx.strokeStyle='#092035';ctx.stroke();ctx.restore()
 }
 w.mountContracts=(g,ui)=>{
  const page=ui.page.bind(ui)
  ui.page=key=>{
   page(key)
   if(key==='world')by('carCount').textContent=fleet.filter(c=>!c.state&&c.driver==null).length+' / '+fleet.length
   if(key!=='jobs')return
   const list=by('jobList')
   list.replaceChildren()
   for(let j of jobs){
    const button=document.createElement('button'),record=records[j.id],active=j.id===g.contract?.id
    button.className='job'+(active?' activeJob':'')
    button.innerHTML='<span class="jobKind">'+j.kind+'  /  '+(active?'ЗАНОВО':record?'ПРОЙДЕНО':'+'+j.xp+' XP')+'</span><strong>'+j.title+'</strong><span>'+j.info+'</span>'+(record&&j.time?'<b>Рекорд  '+Number(record.time).toFixed(1)+' с</b>':'')
    button.onclick=()=>{start(g,j.id);ui.resume()}
    list.appendChild(button)
   }
   by('story').textContent=g.contract?'Вернуться к сюжету':'Продолжить сюжет'
  }
  by('jobsBtn').onclick=()=>ui.page('jobs')
  by('story').onclick=()=>{start(g,null);ui.resume()}
  by('auto').onclick=()=>{g.pin=g.guided=null;g.objective();ui.resume()}
  by('district').onpointerdown=e=>{
   if(g.zone||g.flight)return
   let b=by('district').getBoundingClientRect(),portrait=innerWidth<innerHeight
   let u=(e.clientX-b.left)/b.width,v=(e.clientY-b.top)/b.height
   const x=(portrait?v:u)*321-136.5,z=(portrait?1-u:v)*321-160.5
   let pos={x:clamp(x,-109,157),z:clamp(z,-149,149),y:0}
   const target=[...fleet.filter(c=>!c.state&&c.driver==null),...E.facades.filter(o=>!o.destroyed),...E.tokens.filter(o=>!o.got),...E.points[0]].sort((a,b)=>dist(pos,a)-dist(pos,b))[0]
   g.pin=target&&dist(pos,target)<5.4?target:pos
   g.guided=null;g.objective();ui.resume()
  }
 }
}
