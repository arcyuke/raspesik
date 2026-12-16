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
,
  ['liman','Прилив','Разведка','Проверь западный мол, подъезд к порту и открытый берег. Можно пересаживаться по пути.',160,[[-99,-137],[-66,-137],[-66,-86],[-100,-86]]],
  ['blue','Синие фонари','Спринт','Четыре прямых и два крутых поворота по восточной стороне города.',210,[[114,86],[148,86],[148,0],[148,-86],[114,-86]],46,'car'],
  ['signals','Три сигнала','Перехват','Проверь три антенны пешком. На каждой дождись расшифровки.',220,[[0,-86],[48,0],[48,86]],0,'hold',3],
  ['relay','Релейная почта','Эстафета','Возьми пакет пешком, проедь квартал и донеси его до получателя пешком.',210,[[-66,86],[-66,0],[-66,-86],[-59,-86]],0,'relay','fddf'],
  ['check','Проверка связи','Перехват','Останься у порта до ответа, затем повтори со стороны Сити.',230,[[48,-137],[114,-86]],0,'hold',5],
  ['paint','Хрупкое стекло','Доставка','Доставь стекло из порта к мастерской. Не потеряй более 12 пунктов прочности от загрузки.',250,[[48,-137],[48,-86],[0,-86],[0,86]],90,'clean',12],
  ['dockops','Тихий склад','Арена','В порту высадись и отрази налёт двух бойцов.',205,[[48,-137]],0,'arena',2],
  ['sail','Над волной','Паркур','Поднимись по малому ящику на крышу и перепрыгни на соседний контейнер. Повтори во втором ряду.',250,[[67,-108,2.52],[67,-113.5,2.84],[20,-112,2.52],[20,-117.5,2.84]],0,'roof'],
  ['light','Маяк на связи','Перехват','Удерживай точки на открытой набережной, пока маяк принимает координаты.',215,[[0,137],[48,137],[114,137]],0,'hold',3],
  ['depot','Северное депо','Гонка','Иди по северным подъездам и развернись у депо. Следи за навигацией на развязках.',280,[[48,-86],[48,-137],[48,-210],[-66,-210],[-66,-137],[-66,-86]],75,'car'],
  ['sun','Встречный ветер','Спринт','От набережной до парка и обратно через южную петлю.',270,[[114,137],[114,210],[48,210],[48,137],[48,86]],60,'car'],
  ['northpost','Депо → Центр','Эстафета','Забери маршрутный лист, вези его через порт и отдай диспетчеру у проспекта.',280,[[-66,-210],[-66,-137],[-66,-86],[0,-86],[0,-79]],0,'relay','fdddf'],
  ['westscan','Западный узел','Разведка','Проверь старый город с двух сторон и отметь выезд на кольцо.',210,[[-100,86],[-170,86],[-170,0],[-170,-86],[-100,-86]],0,'any'],
  ['landing','Мягкая посадка','Доставка','Перевези груз из аэропорта в Сити. Прочность может снизиться не более чем на 15 пунктов.',300,[[218,86],[148,86],[114,86],[114,0]],90,'clean',15],
  ['outer','Большой круг','Гонка','Охвати все четыре новых района. Ворота стоят на поворотах внешней трассы.',410,[[-66,-210],[48,-210],[148,-210],[148,-86],[218,-86],[218,86],[148,86],[148,210],[-100,210],[-100,86],[-170,86],[-170,-86],[-100,-86],[-100,-210],[-66,-210]],175,'car'],
  ['eastwatch','Вышка без ответа','Перехват','Пешком доберись до восточных ворот и продержись на точках связи.',250,[[148,-86],[218,-86],[218,0]],0,'hold',4],
  ['cables','Запасной кабель','Эстафета','Начни в старом городе, доставь кабель на центральную магистраль и передай технику.',260,[[-170,0],[-100,0],[-66,0],[-66,8]],0,'relay','fddf'],
  ['drizzle','Трасса под дождём','Погоня','На машине доедь до северных ворот и уйди от двух экипажей, не меняя машину.',325,[[114,-210]],0,'pursuit',2],
  ['shadow','Южный кордон','Погоня','Подними три звезды на въезде в Приморский парк и оторвись от экипажей.',360,[[148,210]],0,'pursuit',3],
  ['legwork','Смена караула','Арена','Найди кордон в Старом городе и нейтрализуй четырёх бойцов пешком.',305,[[-170,0]],0,'arena',4],
  ['lastmile','Последняя миля','Забег','Пешком пересечь приморский проспект и успеть к открытию ворот.',245,[[0,86],[0,137],[48,137],[48,86]],56,'foot'],
  ['finalpost','Последний пакет','Доставка','Забери уцелевшую аппаратуру в депо, проедь через Сити и отдай её в аэропорту.',410,[[114,-210],[114,-137],[114,-86],[148,-86],[218,-86],[218,-78]],110,'relay','fddddf']
 ].map(([id,title,kind,info,xp,route,time,mode,rule],index)=>({id,title,kind,info,xp,index,time,mode,rule,zone:index>=17?1:0,gate:index>=25?6:index>=17?3:0,route:route.map(([x,z,y=0])=>({x,z,y}))}))
 const progressSlot=slot+'.campaign'
 const chapters=[
  {name:'I · Южное кольцо',first:0,last:8,gate:0,text:'Первые заезды, портовые дела и знакомство с городом.'},
  {name:'II · Сигналы порта',first:8,last:17,gate:0,text:'Работа на набережной: связь, доставка и вылазки.'},
  {name:'III · За кольцевой',first:17,last:25,gate:3,text:'Старый город, депо, Приморский парк и аэропорт.'},
  {name:'IV · Южный кордон',first:25,last:30,gate:6,text:'Перехваты и финальный рейс через весь город.'}
 ]
 const finishGate=14
 let records={},progress=fresh(),teamTime=new Map()
 function fresh(){return {repair:0,aid:0,active:null,roam:false}}
 const cleared=()=>jobs.reduce((n,j)=>n+Number(!!records[j.id]),0)
 const requirement=j=>j.id==='finalpost'?finishGate:j.gate
 const available=j=>!!records[j.id]||(cleared()>=requirement(j)&&(!j.zone||w.bounds?.minX<=-170))
 const save=()=>{
  try{localStorage.setItem(slot,JSON.stringify(records));localStorage.setItem(progressSlot,JSON.stringify(progress))}catch{}
 }
 w.jobs=jobs
 w.campaignStatus=()=>({...progress,cleared:cleared(),finale:!!records.finalpost,complete:cleared()===jobs.length})
 function displayProgress(){const out=document.getElementById?.('jobProgress');if(out)out.textContent=cleared()+'/'+jobs.length}
 w.loadContracts=g=>{
  try{const saved=JSON.parse(localStorage.getItem(slot));records=saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{}}catch{records={}}
  try{
   const saved=JSON.parse(localStorage.getItem(progressSlot))
   progress=saved&&typeof saved==='object'?{repair:clamp(Number(saved.repair)||0,0,30),aid:clamp(Number(saved.aid)||0,0,30),active:typeof saved.active==='string'?saved.active:null,roam:saved.roam===true}
    :{...fresh(),repair:Math.min(3,Math.floor(cleared()/3)),aid:Math.min(3,Math.floor(cleared()/4))}
  }catch{progress=fresh()}
  displayProgress()
  g.contract=null;g.pin=null;g.freeRoam=progress.roam
  const mission=jobs.find(j=>j.id===progress.active&&available(j))
  if(mission&&!g.net.active)activate(g,mission)
  const reset=g.reset.bind(g)
  g.reset=()=>{const solo=!g.net.active,result=reset();if(solo){records={};progress=fresh();teamTime.clear();g.contract=null;g.freeRoam=false;save();displayProgress()}return result}
 }
 function activate(g,job,roam=false){
  g.pin=null;g.guided=null;g.freeRoam=roam
  g.contract=job?{...job,i:0,elapsed:0,started:false,base:g.takedowns,won:g.escaped}:null
 }
 function supply(g,kind){
  if(g.net.active||!['repair','aid'].includes(kind)||!progress[kind]||g.cut||g.down||g.heat||g.flight)return false
  const before=kind==='repair'?g.car?.life:g.p.hp
  if(kind==='repair'){
   if(!w.repairCampaignCar?.(45))return false
  }else{
   if(g.p.hp>=g.maxHealth)return false
   g.p.hp=Math.min(g.maxHealth,g.p.hp+55);g.p.injured=0
  }
  --progress[kind];save();g.save?.();g.fx.chime()
  const recovered=Math.round((kind==='repair'?g.car.life:g.p.hp)-before)
  g.message(kind==='repair'?'Ремкомплект: +'+recovered+' к состоянию машины':'Аптечка: +'+recovered+' к здоровью',2.4)
  return true
 }
 w.useCampaignSupply=supply
 function carPoint(g){
  let nearest=null,r=Infinity
  for(let c of fleet){
   if(c.state||c.driver!=null||c.brokenUntil>g.time)continue
   const d=dist(g.p,c)
   if(d<r){r=d;nearest=c}
  }
  return nearest
 }
 function start(g,id,roam=false){
  const job=jobs.find(j=>j.id===id)
  if(id!=null&&(!job||!available(job)))return false
  activate(g,job,roam)
  if(!g.net.active){progress.active=job?.id||null;progress.roam=roam;save()}
  g.message(job?job.title+(records[job.id]?' · Повтор':' · +'+job.xp+' XP'):roam?'Свободный режим':'Возврат к сюжету',1.72)
  g.objective();return true
 }
 w.startJob=start
 function complete(g,j){
  const best=records[j.id]||{},first=!best.runs
  records[j.id]={runs:(best.runs||0)+1,time:Math.min(best.time??Infinity,j.elapsed)}
  g.contract=null
  if(!g.net.active){
   progress.active=null
   if(first){
    const award=(kind,n)=>progress[kind]=Math.min(30,progress[kind]+n)
    award(['Гонка','Погоня','Доставка','Спринт'].includes(j.kind)?'repair':'aid',1)
    if(j.id==='finalpost'||cleared()===jobs.length){award('repair',2);award('aid',2)}
   }
  }
  save();displayProgress();g.net.event(11,j.index);g.fx.chime();g.reward(first?j.xp:Math.ceil(j.xp*.2),j.title)
  const chapter=chapters.find(c=>c.gate===cleared())
  if(first&&cleared()===jobs.length)g.message('ГОРОД ЗАКРЫТ НА 100% · 30 из 30 · +2 аптечки и +2 ремкомплекта',4.4)
  else if(first&&j.id==='finalpost')g.message('ФИНАЛ · Последний пакет доставлен. Продолжай исследовать город.',4.4)
  else if(first&&chapter&&chapter.gate>0)g.message('ОТКРЫТА ГЛАВА '+chapter.name+' · '+j.title,3.8)
  else g.message((first?'Выполнено':'Повтор завершён')+'   •   '+j.title+'   +'+(first?j.xp:Math.ceil(j.xp*.2))+' XP',3)
  g.objective();g.save?.()
 }
 w.teamReward=(g,from,index)=>{
  if(!Number.isInteger(index)||!jobs[index]||(teamTime.get(from)??-1e4)+2.5>g.time)return false
  teamTime.set(from,g.time)
  if(g.net.host)g.reward(jobs[index].xp,'Команда   ·   '+jobs[index].title)
  else g.message('Игрок '+(from+1)+'   •   '+jobs[index].title,1.9)
  return true
 }
 function retry(g,j,text){
  j.started=false;j.elapsed=j.i=j.hold=0;j.vehicle=null;j.won=g.escaped;j.base=g.takedowns
  g.message(text+'   ·   Попробуй ещё раз',2.4)
 }
 const control=(j,i)=>j.mode==='relay'?j.rule[i]:['car','clean','pursuit'].includes(j.mode)?'d':['arena','hold','roof','foot'].includes(j.mode)?'f':null
 function updateNew(g,j,dt){
  const c=g.car,pt=j.route[j.i],r=dist(g.p,pt),need=control(j,j.i)
  if(j.mode==='pursuit'&&j.started){
   if(!c||c.model!==j.vehicle){retry(g,j,'Не меняй машину');return}
   if(g.escaped>j.won)complete(g,j)
   return
  }
  if(j.mode==='arena'&&j.started){
   if(c){retry(g,j,'Только пешком');return}
   if(g.takedowns-j.base>=j.rule)return complete(g,j)
   if(!g.heat){g.patrol.alert(2);g.patrol.next=.8}
   return
  }
  if(j.time&&j.started&&j.elapsed>=j.time)return retry(g,j,'Время вышло')
  if(j.started&&j.mode==='foot'&&c)return retry(g,j,'Только пешком')
  if(j.started&&j.mode==='clean'&&(!c||c.model!==j.vehicle||c.life<j.life-j.rule))return retry(g,j,'Груз повреждён или сменена машина')
  if(r>(j.mode==='roof'?1.66:c?6.35:3.58)||need==='d'&&!c||need==='f'&&c){
   if(j.mode==='hold')j.hold=0
   return
  }
  if(j.mode==='roof'&&(Math.abs(g.p.y-pt.y)>.36||!g.p.ground))return
  if(!j.started){j.started=true;j.elapsed=0;j.base=g.takedowns;j.vehicle=c?.model;j.life=c?.life;j.won=g.escaped}
  if(j.mode==='pursuit'){
   g.heat=Math.max(g.heat,j.rule)
   Object.assign(g.pursuit??={},{lost:0,heat:g.heat,time:0,won:false})
   g.fx.chime();return
  }
  if(j.mode==='arena'){g.patrol.alert(2);g.patrol.next=.2;return}
  if(j.mode==='hold'){
   j.hold=(j.hold||0)+dt
   if(j.hold<j.rule)return
   j.hold=0
  }
  if(++j.i>=j.route.length)return complete(g,j)
  g.fx.chime()
 }
 function update(g,dt){
  const j=g.contract
  if(!j||g.flight||g.cut||g.zone)return
  if(g.down){if(j.started)retry(g,j,'Перехват');return}
  const driver=g.car
  if(j.started)j.elapsed+=dt
  if(j.mode)return updateNew(g,j,dt)
  if(j.id==='hunt'){
   if(driver&&!j.started){
    j.started=true;j.won=g.escaped;g.heat=3
    Object.assign(g.pursuit??={},{lost:0,heat:3,time:0,won:false});g.fx.chime()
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
  if(j?.mode){
   g.title=j.title;g.mark=j.route[j.i]
   const need=control(j,j.i),progress=(j.i+1)+' / '+j.route.length
   g.hint=j.kind+'   '+progress
   if(j.mode==='hold')g.hint='Сигнал '+progress+'   ·   '+Math.ceil(j.rule-(j.hold||0))+' с на точке'
   if(j.mode==='relay')g.hint=(j.i===0?'Забери груз':j.i===j.route.length-1?'Передай груз':need==='d'?'Доставь на машине':'Иди пешком')+'   ·   '+progress
   if(j.mode==='clean'&&j.started&&g.car)g.hint='Допустимый урон: '+Math.max(0,Math.floor(j.rule+g.car.life-j.life))+'   ·   '+progress
   if(j.time)g.hint+='   ·   '+(j.started?Math.ceil(j.time-j.elapsed)+' с':'таймер со старта')
   if(j.mode==='pursuit'&&j.started){g.mark=null;g.hint='Оторвись от патруля, не меняй машину'}
   if(j.mode==='arena'&&j.started){g.mark=null;g.hint='Патруль   '+Math.min(j.rule,g.takedowns-j.base)+' / '+j.rule}
   if(need==='d'&&!g.car){g.mark=carPoint(g);g.hint='Сядь в любую машину'}
   if(need==='f'&&g.car)g.hint='У цели выйди из машины'
  }else if(j){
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
  if(!j&&g.freeRoam&&!g.pin&&!g.heat){g.mark=null;g.title='Свободный режим';g.hint='Исследуй город или открой журнал заданий'}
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
 const bounds=()=>w.bounds||{minX:-109,maxX:157,minZ:-149,maxZ:149}
 const mapView=()=>{const b=bounds();return {size:Math.max(b.maxX-b.minX,b.maxZ-b.minZ)+23,cx:(b.minX+b.maxX)/2,cz:(b.minZ+b.maxZ)/2}}
 w.map=(g,big)=>{
  let canvas=by(big?'district':'map'),ctx=canvas.getContext('2d'),N=canvas.width,P=g.p
  const view=mapView(),scale=N/(big?view.size:g.car?123:82),cx=big?view.cx:P.x,cz=big?view.cz:P.z,X=x=>N*.5+(x-cx)*scale,Z=z=>N*.5+(z-cz)*scale
  const dot=(o,r,col,line='#0b1520')=>{
   if(!o)return
   const x=X(o.x),z=Z(o.z)
   if(x<-10||z<-10||x>N+10||z>N+10)return
   ctx.beginPath();ctx.arc(x,z,r,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=line;ctx.lineWidth=2;ctx.stroke()
  }
  const rect=(x,z,a,b,c)=>{ctx.fillStyle=c;ctx.fillRect(X(x-a/2),Z(z-b/2),a*scale,b*scale)}
  ctx.save()
  ctx.fillStyle='#153b50';ctx.fillRect(0,0,N,N)
  for(const land of w.land||[[24,0,266,299]])rect(...land,'#12212f')
  for(let l of w.lines)rect(...l,'#384b5c')
  for(let s of E.blocks)rect(s.x,s.z,s.w*2,s.d*2,'#192c3b')
  for(let s of w.blocks)if(s.h<7)rect(s.x,s.z,s.w*2,s.d*2,'#203342')
  if(big){
   ctx.textAlign='center';ctx.font='500 23px OS,sans-serif';ctx.fillStyle='#b8cdda'
   for(const [name,x,z] of w.districts||[['ПОРТ',24,-118],['СИТИ',132,41],['ЦЕНТР',24,43],['НАБЕРЕЖНАЯ',24,115]])ctx.fillText(name,X(x),Z(z))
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
   const list=by('jobList'),count=cleared()
   list.replaceChildren()
   list.parentElement.querySelector('h2').textContent=by('jobProgress')?'Кампания':'Кампания · '+count+' / '+jobs.length+' заданий'
   function block(title,text){
    const h=document.createElement('div')
    h.style.gridColumn='1 / -1';h.style.padding='.52em 0 .22em'
    const t=document.createElement('strong'),p=document.createElement('p')
    t.textContent=title;p.textContent=text;h.append(t,p);list.appendChild(h)
    return h
   }
   const next=jobs.find(j=>available(j)&&!records[j.id])
   const status=count===jobs.length?'Город пройден · 30 из 30':records.finalpost?'Финальный рейс завершён':count>=finishGate?'Финальный рейс открыт':'Кампания: свободный выбор заданий'
   const top=block(status,g.contract?'Активно: '+g.contract.title:next?'Совет: '+next.title:'Задания можно переигрывать; рекорды сохраняются.')
   const actions=document.createElement('div');actions.className='row'
   top.appendChild(actions)
   function action(label,fn,disabled=false,tip=''){
    const b=document.createElement('button');b.textContent=label;b.disabled=disabled;b.title=tip
    b.onclick=fn;actions.appendChild(b)
   }
   if(g.contract)action('Продолжить задание',()=>ui.resume())
   else if(next)action('Начать '+next.title,()=>{if(start(g,next.id))ui.resume()})
   action('Свободный режим',()=>{start(g,null,true);ui.resume()})
   const safe=!g.net.active&&!g.cut&&!g.down&&!g.heat&&!g.flight
   action('Аптечка ×'+progress.aid,()=>{if(supply(g,'aid'))ui.resume()},!safe||!progress.aid||g.p.hp>=g.maxHealth,'Восстанавливает до 55 здоровья в одиночной игре вне погони')
   action('Ремкомплект ×'+progress.repair,()=>{if(supply(g,'repair'))ui.resume()},!safe||!progress.repair||!g.car||g.car.life>=100||!w.repairCampaignCar,'Чинит до 45 пунктов машины в одиночной игре вне погони')
   for(const c of chapters){
    const chapterJobs=jobs.slice(c.first,c.last),done=chapterJobs.filter(j=>records[j.id]).length
    block(c.name+' · '+done+' / '+chapterJobs.length,(c.gate>count?'Откроется после '+c.gate+' заданий. ':done===chapterJobs.length?'Глава пройдена. ':'')+c.text)
    for(const j of chapterJobs){
     const button=document.createElement('button'),record=records[j.id],active=j.id===g.contract?.id
     button.className='job'+(active?' activeJob':'')
     button.innerHTML='<span class="jobKind">'+j.kind+'  /  '+(active?'АКТИВНО':record?'ПОВТОР':'+'+j.xp+' XP')+'</span><strong>'+j.title+'</strong><span>'+j.info+'</span>'+(record?'<b>Пройдено'+(j.time&&Number.isFinite(record.time)?' · '+Number(record.time).toFixed(1)+' с':'')+'</b>':'')
     if(!available(j)){
      button.disabled=true;button.style.opacity='.55'
      button.querySelector('.jobKind').textContent=j.kind+'  /  ПОСЛЕ '+requirement(j)+' ЗАДАНИЙ'
     }else button.onclick=()=>{if(active||start(g,j.id))ui.resume()}
     list.appendChild(button)
    }
   }
   by('story').textContent='Основной сюжет'
  }
  by('jobsBtn').onclick=()=>ui.page('jobs')
  by('story').onclick=()=>{start(g,null);ui.resume()}
  by('auto').onclick=()=>{g.pin=g.guided=null;g.objective();ui.resume()}
  by('district').onpointerdown=e=>{
   if(g.zone||g.flight)return
   let b=by('district').getBoundingClientRect(),portrait=innerWidth<innerHeight
   let u=(e.clientX-b.left)/b.width,v=(e.clientY-b.top)/b.height
   const view=mapView(),box=bounds()
   const x=(((portrait?v:u)-.5)*view.size)+view.cx,z=(((portrait?1-u:v)-.5)*view.size)+view.cz
   let pos={x:clamp(x,box.minX,box.maxX),z:clamp(z,box.minZ,box.maxZ),y:0}
   const target=[...fleet.filter(c=>!c.state&&c.driver==null),...E.facades.filter(o=>!o.destroyed),...E.tokens.filter(o=>!o.got),...E.points[0]].sort((a,b)=>dist(pos,a)-dist(pos,b))[0]
   g.pin=target&&dist(pos,target)<5.4?target:pos
   g.guided=null;g.objective();ui.resume()
  }
 }
}
