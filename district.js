// СДВИГ 07  /  Южное кольцо
// All world coordinates are metres. Positive z points south.
window.SDV = function createDistrict(engine) {
 const {node,scene,Batch:B,V,glow,texture,atlas,solid,solids,cars,facades,blocks,meshList,buildCar,cargo,lamp,tree,facade,curb,gap}=engine
 const PI=Math.PI,TAU=PI*2, clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b))
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
 const blue=0x5eeeff,orange=0xffac43,cream=0xffecbd,metal=0x384556,black=0x141d2a,red=0xe34c41
 const outer=(x,z)=>Math.abs(z)>82.25||x< -58||x>106
 let seed=81449
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const world={engine,clamp,dist,wrap,outer,blocks:[],fleet:[],units:[],traffic:[],dots:[],lines:[],lights:[],rings:[],special:[],props:[],steps:[],paints:[]}
 world.bounds={minX:-234,maxX:282,minZ:-278,maxZ:278}
 world.land=[[24,0,516,556]]
 world.districts=[['ПОРТ',24,-118],['СИТИ',132,41],['ЦЕНТР',24,43],['НАБЕРЕЖНАЯ',24,115],
  ['СЕВЕРНОЕ ДЕПО',24,-242],['ПРИМОРСКИЙ ПАРК',24,244],['СТАРЫЙ ГОРОД',-193,51],['АЭРОПОРТ',244,51]]
 const signNames=['ПОРТ   07','МАЯК','SEVEN','ОКЕАН','ПРИЧАЛ    4','ЮЖНОЕ КОЛЬЦО','НОРД','ГРАНИТ','ВОЛНА','ПОЛИЦИЯ','ГОРОДСКОЙ ПАТРУЛЬ','АЭРОПОРТ','СТАРЫЙ ГОРОД','ЛИНИЯ    07','КАФЕ   24','ПАРК']
 function materials(){
  texture('boards',1024,512,g=>{
   for(let i=0;i<16;i++){
    let x=i%4*256,y=(i>>2)*128,c=[blue,0xf68175,0xf3daaa,0x66edbe][i%4],ink='#'+c.toString(16).padStart(6,'0')
    g.fillStyle=i===9||i===10?'#12223e':'#101924';g.fillRect(x,y,256,128)
    g.fillStyle=i===9?'#fff':ink
    g.fillRect(x+5,y+5,246,4);g.fillRect(x+5,y+119,246,4)
    g.textAlign='center';g.textBaseline='middle';g.font='700 63px OS,sans-serif'
    g.shadowColor=ink;g.shadowBlur=i===9?0:6;g.fillText(signNames[i],x+128,y+62,235);g.shadowBlur=0
   }
  })
  texture('deck',1024,512,g=>{
   g.fillStyle='#8493a3';g.fillRect(0,0,1024,512)
   for(let i=0;i<48000;i++){
    g.fillStyle=rand()>.42?'rgba(246,239,220,.093)':'rgba(16,26,38,.22)'
    g.fillRect(rand()*1024,rand()*512,2+rand()*12,.73+rand()*2.2)
   }
   for(let x=0;x<1024;x+=128){g.fillStyle='#243341';g.fillRect(x,0,2,512);g.fillStyle='#afbbc5';g.fillRect(x+3,0,2,512)}
   for(let z=0;z<512;z+=128){g.fillStyle='#172c3c';g.fillRect(0,z,1024,3)}
  })
  texture('tide',1024,512,g=>{
   let grad=g.createLinearGradient(0,0,1024,0)
   ;['#193548','#3e697d','#304e67','#193548'].forEach((col,i)=>grad.addColorStop(i/3,col))
   g.fillStyle=grad;g.fillRect(0,0,1024,512)
   for(let i=0;i<22500;i++){
    let x=rand()*1024,y=rand()*512
    g.fillStyle=rand()<.48?'#bdddec46':'#0a1e396f';g.fillRect(x,y,rand()**3*44+2,rand()*1.84)
   }
  })
 }
 function boxBlock(x,z,w,d,h=32){
  let s=solid(x,z,w,d,h)
  world.blocks.push(s);if(h>7)blocks.push(s)
  return s
 }
 // The skyline uses a podium plus an inset shaft, not stacked full-footprint boxes.
 function tower(x,z,w,d,h,type){
  const n=node(scene,x,0,z),b=new B(n),fine=new B(n),t=new B(n,'walls'),retail=new B(n,'shops'),sg=new B(n,'boards')
  const face=[0xa48671,0x768989,0xb49980,0x78898e][type],trim=[0xc0ad8e,0x9ca6a2,0xd4c0a3,0xa3b7b3][type]
  const color=[0xb7774c,0x61b8c2,0xaf655b,0x87a9ad][type],plinth=[0x55453d,0x3e5356,0x5d5044,0x40525b][type]
  const corner=type%2?.54:.36, podium=h<19?4.7:5.75, ww=w-1.42,dd=d-1.42
  boxBlock(x,z,w,d,h)
  b.rounded(0,podium/2,0,w-.06,podium,d-.06,corner,plinth)
  b.rounded(0,(h+podium-.1)/2,0,ww,h-podium+.16,dd,corner,face)
  b.rounded(0,podium+.07,0,w+.14,.37,d+.14,.14,trim)
  b.rounded(0,h-.09,0,ww+.2,.43,dd+.2,.17,trim)
  const floors=Math.max(1,Math.round((h-podium)/8.1)),fh=(h-podium)/floors
  for(let side=0;side<4;side++){
   const yaw=side*PI/2,s=Math.sin(yaw),c=Math.cos(yaw),podLen=(side%2?d:w)-corner*2,podR=(side%2?w:d)/2
   const len=(side%2?dd:ww)-corner*2,r=(side%2?ww:dd)/2,bays=Math.max(2,Math.round(len/6.5))
   for(let k=0;k<bays;k++){
    const u=(k+.5-bays/2)*podLen/bays,xx=s*podR+c*u,zz=c*podR-s*u
    retail.panel(xx,2.4,zz,podLen/bays-.44,podium-.9,0xe4ded0,yaw,atlas((k+side+type)%4))
    const pv=u-.5*podLen/bays
    b.box(s*(podR+.05)+c*pv,podium*.48,c*(podR+.05)-s*pv,.23,podium*.94,.22,plinth,yaw)
   }
   for(let k=0;k<floors;k++){
    const y=podium+fh*(k+.5)
    t.panel(s*r,y,c*r,len,fh-.16,type%2?0xa9d7dd:0xdfccb6,yaw,atlas(type))
    b.box(s*(r+.09),y+fh*.49,c*(r+.09),len+.18,.115,.26,trim,yaw)
   }
   for(let k=1;k<bays;k++){
    const u=(k/bays-.5)*len
    fine.box(s*(r+.105)+c*u,(h+podium)*.5,c*(r+.105)-s*u,.124,h-podium,.29,trim,yaw)
   }
   if(side%2===0){
    sg.panel(s*(podR+.23),podium-.12,c*(podR+.23),Math.min(7.5,podLen*.7),.98,0xffffff,yaw,atlas((type+side+Math.floor(Math.abs(x)))%9,4,4))
    // Shallow angled canopies leave pavement and mission clearances untouched.
    fine.box(s*(podR+.53),3.64,c*(podR+.53),podLen*.74,.16,1.15,color,yaw,.12)
    fine.box(s*(podR+1.06),3.58,c*(podR+1.06),podLen*.74,.31,.06,trim,yaw)
   }
  }
  if(h>26){
   b.rounded(0,h+.64,0,ww*.81,1.15,dd*.82,.23,plinth)
   b.rounded(0,h+1.72,-dd*.06,ww*.65,1.36,dd*.59,.25,trim)
   if(type%2){
    b.rounded(0,h+3.06,-dd*.06,ww*.5,1.38,dd*.49,.28,plinth)
    b.box(0,h+3.81,-dd*.06,ww*.53,.19,dd*.51,color)
   }
  }
  for(const a of [-1,1]){
   b.rounded(a*w*.24,h+.56,d*.16,1.62,1.05,1.58,.15,metal)
   b.cyl(a*w*.24,h+1.03,d*.16,.66,.16,plinth,0,0,10)
  }
  if(h>26){
   b.cyl(-w*.1,h+5.25,-d*.13,.09,5.2,metal,0,0,8)
   b.ball(-w*.1,h+7.82,-d*.13,.14,.14,.14,red,1,6)
  }
  b.finish(164);t.finish(174);retail.finish(88);sg.finish(98);fine.finish(78)
 }
 // Detail existing story storefronts in their original local space; none of
 // these cosmetic additions modifies collision, traversal or mission targets.
 function storefronts(){
  const sand=0xaf9e85,bronze=0x5b4b42,slate=0x39464d,ivory=0xd4c8ad,palette=[0x936153,0x53787c,0x8e6e55,0x657662,0x8a5560,0x607a8d]
  for(const f of facades){
   const b=new B(f.root),walk=new B(f.root,'shadow',7),w=f.w,h=f.height,kind=f.id%6,paint=palette[kind]
   // Upper masonry, bayed balconies, and inset cornice shadow lines.
   b.box(0,h+.08,-.028,w-.31,.22,.21,sand)
   b.box(0,h-.34,.093,w-.29,.155,.25,bronze)
   if(kind%2===0){
    for(let k=-1;k<=1;k++){
     const x=k*w*.29
     b.box(x,6.35,.043,.19,2.5,.18,sand)
     b.box(x,7.53,.1,1.69,.13,.23,sand)
     b.box(x,5.12,.08,1.66,.116,.42,ivory)
    }
   }else if(h>20){
    for(const xx of [-.24,.24]){
     const x=xx*w,y=9.63
     b.rounded(x,y,.19,2.14,.18,.58,.07,sand)
     for(const s of [-1,1])b.box(x+s*.98,y+.43,.39,.07,.87,.07,slate)
     b.box(x,y+.84,.42,2.01,.066,.073,slate)
     b.box(x,y+.43,.39,1.9,.27,.078,paint)
    }
   }
   for(const side of [-1,1]){
    const x=side*w*.25
    // Selected shades and lightweight shop framing; the original window art
    // remains inside the trim rather than being hidden under a painted slab.
    if(kind===1||kind===4||kind===5){
     b.box(x,3.54,.56,w*.4,.12,1.46,paint,0,.18)
     b.box(x,3.39,1.29,w*.4,.26,.079,paint)
     if(kind===4)for(let k=-2;k<=2;k++)
      b.box(x+k*w*.069,3.56,.588,w*.033,.028,1.4,ivory,0,.18)
     walk.floor(x,.005,.84,w*.43,1.22)
    }else{
     b.box(x,3.31,.08,w*.43,.16,.17,bronze)
     b.box(x,.57,.09,w*.43,.09,.19,paint)
    }
    const xx=x+w*.173*(side<0?-1:1)
    b.box(xx,1.88,.085,.081,2.72,.121,bronze)
    b.box(xx-side*.1,1.21,.153,.102,.056,.075,ivory)
   }
   b.finish(59)
   walk.finish(40)
  }
 }
 function palm(x,z,h=8){
  const p=node(scene,x,0,z),b=new B(p),ao=new B(p,'shadow',7)
  solid(x,z,.55,.55,h,'pole').tree=p
  b.link(V(0,0,0),V(.23,h*.4,-.14),.2,0x7d6852,8,0,.159)
  b.link(V(.23,h*.4,-.14),V(.18,h*.76,.05),.159,0x886f55,8,0,.125)
  b.link(V(.18,h*.76,.05),V(.39,h,.29),.125,0x9a7957,8,0,.104)
  for(let k=0;k<11;k++){
   let a=k*2.39,l=2.1+rand()*1.19
   const color=[0x658047,0x638851,0x426e4e,0x4c7849][k%4]
   for(let u=0;u<4;u++){
    let f=(u+.5)/4,dx=Math.sin(a)*l*f+.39,dz=Math.cos(a)*l*f+.29
    b.box(dx,h+Math.sin(f*PI)*.62-f*(k%2?1.27:.29),dz,.18+.57*Math.sin(f*PI),.075,l*.3,color,a,-Math.cos(PI*f)*.63+(k%2?.42:.1))
   }
  }
  ao.floor(0,.026,0,2.61,2.77);ao.finish(55);b.finish(105)
 }
 function harbor(){
  const sea=new B(scene,'tide'),b=new B(),a=new B(scene,'boards'),shops=new B(scene,'shops'),shade=new B(scene,'shadow',7)
  sea.floor(24,-1.7,-212,530,122,0xbccedf,0,[0,0,10,7])
  sea.floor(24,-1.7,212,530,122,0xbccedf,0,[0,0,10,7])
  for(let x of [-171,219])sea.floor(x,-1.65,0,120,305,0xbbd8ed,0,[0,0,6,12])
  for(const z of [-320,320])sea.floor(24,-1.7,z,678,84,0xbccedf,0,[0,0,13,5])
  for(const x of [-272,320])sea.floor(x,-1.7,0,76,556,0xbccedf,0,[0,0,4,18])
  sea.finish()
  for(let z of [-150,150]){
   const exits=[-100,-66,0,48,114,148],open=x=>exits.some(a=>Math.abs(x-a)<9.7)
   for(let x=-108;x<157;x+=2.5)if(!open(x)){
    b.box(x,-.63,z,2.51,1.46,.63,metal)
    for(let y of [.48,1.03])b.box(x,y,z,2.51,.077,.081,metal)
   }
   for(let x=-108;x<157;x+=5){
    if(open(x))continue
    b.cyl(x,.56,z,.084,1.17,metal)
    b.box(x,1.14,z,.18,.16,.18,orange,0,0,0,1)
   }
  }
  for(let x of [-110,158]){
   for(let z=-147;z<149;z+=2.5)if(![-86,0,86].some(a=>Math.abs(z-a)<10)){
    b.box(x,-.61,z,.72,1.49,2.51,metal)
    for(let y of [.45,1.06])b.box(x,y,z,.079,.08,2.51,metal)
    if(Math.round((z+147)/2.5)%2===0)b.cyl(x,.55,z,.075,1.18,metal)
   }
  }
  // Cargo ship beyond the northern dock; do not obstruct a district crossing.
  const ship=node(scene,0,0,-125),hull=new B(ship),hullSign=new B(ship,'boards')
  hull.box(18,1.78,-168,104,6.1,17,0x283749)
  hull.box(18,.4,-168,105,1.7,17.4,0x933e32)
  hull.box(18,4.81,-168,105,.27,17.3,0xe9c499)
  hull.box(54,10,-168,11,11,14,0xb9c6c8)
  for(let y of [8,11,14])for(let x=50;x<59;x+=1.49)b.box(x,y,-160.9,1.28,1,.11,black)
  hullSign.panel(15,3.04,-159.34,11,1.76,0xffffff,0,atlas(0,4,4))
  const freight=new B(ship,'freight')
  for(let z of [-162,-166,-170])for(let x=-29;x<43;x+=6.4){
   let count=1+Math.floor(4*rand())
   for(let k=0;k<count;k++){
    const shade=[0xe68053,0x529dae,0x9ca5c3,0xffcd6c][(k+Math.floor(rand()*4))%4]
    hull.box(x,6.17+2.56*k,z,6.22,2.48,2.97,shade)
    freight.panel(x,6.17+2.56*k,z+1.51,6.22,2.5,shade)
   }
  }
  freight.finish(160);hull.finish(200);hullSign.finish(165)
  for(let x of [-52,36,95]){
   for(let d of [-1,1]){
    b.box(x+3.68*d,9.78,-146,.95,20.8,1.47,0xdf7334,0,0,.207*d)
    b.box(x,20.26,-152+d,1.32,1.08,32.6,0xe88532)
    b.link(V(x,27,-146),V(x+d*.63,20,-167),.073,metal)
    b.link(V(x,27,-146),V(x+d*.63,20,-137),.073,metal)
   }
   b.box(x,23,-146,1.02,8,1.1,0xfea338);b.box(x,19.84,-145,3.66,3.4,3,metal)
   b.box(x,20.26,-143.37,3.52,1.43,.28,blue,0,0,0,1)
   b.cyl(x,14,-161,.076,12,black);b.box(x,8.36,-161,2,.48,1.44,orange)
   b.ball(x,27.38,-146,.18,.18,.18,red,1,6)
   solid(x,-146,12,2.33,21)
  }
  for(let x of [-83,-48,-12,74,91,129]){
   if(x===-12||x===74)continue
   for(let z of [-122,-111])for(let j of [0,1,2])cargo(x+j*3.1,z,PI/2,'container',2.57,6.18,2.4)
  }
  // Navigable parkour staircases in the freight yard.
  for(let [x,z] of [[-20,-111],[20,-112],[67,-108]]){
   cargo(x,z+2.56,0,'crate',1.22,2.1,1.95)
   cargo(x,z,0,'container',2.52,4.56,2.45)
   cargo(x,z-5.5,0,'container',2.84,4.46,2.5)
  }
  for(let x of [-90,-51,-7,57,99,128]){b.box(x,6.6,-95,.54,13.2,.56,metal);b.box(x,12.41,-95,5.2,.76,.58,metal);b.box(x,12.5,-94.62,4.89,.43,.09,cream,0,0,0,1);solid(x,-95,.58,.61,13,'pole');glow(scene,x,12,-94,'#ffe7bb',8,.81)}
  for(let [x,z,w,d] of [[-44,108,21,17],[-19,110,16,19],[76,108,16,20],[95,107,17,18]])tower(x,z,w,d,11+rand()*8,x<0?2:0)
  for(let x=-97;x<153;x+=11)if(![-100,-66,0,48,114,148].some(a=>Math.abs(x-a)<9))palm(x,144,6+rand()*3.92)
  // Ferris wheel on the marina breakwater.
  const wheel=world.wheel=node(scene,29,25,158),rim=new B(wheel)
  for(let k of [-1,1]){
   b.link(V(29,25,158),V(29+k*14,-2,156),.47,cream,7)
   rim.ring(0,0,k*1.14,21,.27,cream,0,0,52)
   rim.ring(0,0,k*1.11,18,.138,blue,0,0,52,1)
  }
  for(let k=0;k<20;k++){
   const theta=k*PI/10,c=Math.cos(theta),s=Math.sin(theta)
   rim.link(V(0,0,0),V(c*21,s*21,1),.093,cream,5)
   rim.rounded(c*21,s*21,0,1.8,1.87,2.4,.25,k%2?0xd2582d:0x267893,0,0,theta)
   rim.box(c*21,s*21,-1.22,1.31,.84,.127,k%2?orange:blue,0,0,theta,1)
  }
  rim.ball(0,0,0,2.22,2.22,1.89,orange,1,10);rim.finish(192)
  for(let x of [10,38])for(let z of [105,115,123]){
   b.box(x,1.64,z,7.88,3.24,4.6,0x72442f)
   b.box(x,3.34,z,8.55,.29,5.3,0x243b4c)
   b.box(x,1.79,z+2.36,6.22,1.29,.17,0x172b32,0,0,0,3)
   a.panel(x,3.79,z+2.37,4.36,1.22,0xffffff,0,atlas(x>20?8:14,4,4))
   for(let v=-4;v<=4;v++)b.box(x+v*.85,2.68,z+2.53,.84,.16,1.35,v%2?0xffdda8:0xe75e32,0,.169)
   shade.floor(x,.054,z,11.42,7.66)
   for(let side of [-1,1]){
    for(let d of [-1,1])b.box(x+3.94*side,1.64,z+2.28*d,.19,3.22,.19,0x293d49)
    shops.panel(x+side*3.958,1.6,z,4.54,3.09,0xffffff,side*PI/2,atlas(x>20?4:6,2,4))
    b.box(x+side*3.99,2.88,z,.29,.097,4.75,0xffda8b,0,0,0,1)
    b.box(x+side*3.98,.25,z,.21,.46,4.69,0x1d303e)
    b.box(x+side*2.15,3.65,z,.094,.72,.082,black)
   }
   shops.panel(x,1.59,z-2.329,7.86,3.07,0xffffff,PI,atlas(x>20?2:5,2,4))
   b.box(x,2.78,z-2.382,7.93,.11,.44,0xffd096,0,0,0,1)
   a.panel(x,3.79,z-2.37,4.36,1.22,0xffffff,PI,atlas(x>20?8:14,4,4))
   glow(scene,x,2.18,z-2.62,'#ffc35a',4,.3)
   solid(x,z,8,4.72,3.5)
  }
  // Raised planters, street lamps, strip lighting and benches by the waterfront.
  for(let x of [-84,-60,-34,-10,17,31,59,85,101,135])for(let z of [128]){
   let sign=x<0?-1:1
   b.box(x,.24,z,3.84,.48,1.02,0x515e69);b.box(x,.52,z,3.94,.09,1.1,0xccc8b7)
   b.box(x,.57,z,3.74,.043,.89,0x272b27)
   for(let j=0;j<7;j++)b.ball(x-1.57+j*.524,.763+rand()*.16,z,.424,.392,.492,j%2?0x355744:0x436745,0,7)
   shade.floor(x,.036,z,5.75,2.34)
   solid(x,z,3.91,1.1,.94,'vault')
   const u=x+sign*2.5
   b.cyl(u,1.79,z,.084,3.62,metal);b.cyl(u,3.86,z,.209,.88,0xfff1cc,0,0,9,1)
   b.cyl(u,4.34,z,.263,.083,metal)
   solid(u,z,.23,.23,4.32,'pole')
   glow(scene,u,3.87,z,'#ffb968',4,.49)
  }
  for(let x of [-85,-65,-46,-26,-6,16,36,55,77,97,118,138]){
   if([-100,-66,0,48,114,148].some(a=>Math.abs(x-a)<10))continue
   for(let z of [146.62]){
    for(let j=0;j<5;j++)b.box(x,.52,z+j*.119,2.53,.094,.11,0x76513a)
    for(let j=0;j<3;j++)b.box(x,.745+j*.16,z+.528,2.53,.125,.061,0x855b40)
    for(let d of [-1,1])b.box(x+d*.97,.29,z+.24,.108,.54,.48,metal)
    solid(x,z+.24,2.55,.64,1.12,'vault')
    shade.floor(x,.038,z+.17,3.55,1.78)
   }
  }
  shops.finish(100);shade.finish(90)
  b.finish(200);a.finish(172)
 }
 function boulevard(){
  // Entire road network shares a single textured ground material. Keep the centre untouched.
  const r=new B(scene,'street',4),walk=new B(scene,'slabs',5),p=new B(scene,'paint',6),b=new B()
  for(let [x,z,w,d] of [[24,-124,269,54],[24,124,269,54],[-99.75,0,21.5,194],[147.75,0,21.5,194]]){
   r.floor(x,0,z,w,d,2700361,0,[0,0,w/9,d/9])
  }
  for(let [x,z,w,d] of [[-83,0,16,145],[131,0,16,145],...[-112,112].flatMap(z=>[[-83,z,15.8,29],[-33,z,49.5,29],[24,z,31.7,29],[81,z,49.5,29],[131,z,16,29]] )])walk.floor(x,.014,z,w,d,0x686b74,0,[0,0,w/6,d/6])
  world.lines=[[0,0,14,173],[48,0,14,173],[24,0,254,14]]
  for(let x of [-100,-66,114,148,0,48]){
   let ln=x===0||x===48?54:277
   for(let z of x===0||x===48?[-112,112]:[0]){
    world.lines.push([x,z,16,ln])
    for(let u=-ln/2;u<ln/2;u+=6.7){
     if([-137,-86,0,86,137].some(q=>Math.abs(z+u-q)<9))continue
     for(let q of [-1,1]){
      p.floor(x+q*.134,.023,z+u,.09,6.61,0xeaba6c)
      p.floor(x+q*4.06,.023,z+u,.109,3.2,0xc1cfcd)
      p.floor(x+q*7.61,.024,z+u,.106,6.58,0xbabcd4)
     }
    }
   }
  }
  for(let z of [-137,-86,0,86,137]){
   if(z)world.lines.push([24,z,258,16])
   for(let x=-101;x<151;x+=6.3){
    if(!z&&x>-52&&x<100||[-100,-66,0,48,114,148].some(q=>Math.abs(x-q)<9))continue
    for(let q of [-1,1]){
     p.floor(x,.027,z+q*.128,6.22,.093,0xf2bc5e)
     p.floor(x,.028,z+q*4.06,2.61,.12,0xbfc6cf)
     p.floor(x,.031,z+q*7.69,6.25,.134,0xccccbd)
    }
   }
   for(let x of [-66,0,48,114]){
    if(!z&&x>=0&&x<=48)continue
    for(let d of [-1,1])for(let j=-5;j<=5;j++)p.floor(x+j*1.22,.039,z+d*9,.52,1.81,0xd1d3cb)
   }
  }
  for(let x of [-66,114]){
   for(let z of [-70,-50,-30,-12,13,35,55,72]){lamp(x-8.47,z,PI/2);if(x===114)palm(123,z-1)}
   for(let z of [-86,86]){
    const s=x<0?-1:1
    for(let d of [-1,1]){
     b.box(x+s*9.38,3.85,z+d*8.21,.26,7.7,.26,metal)
     solid(x+s*9.38,z+d*8.21,.32,.32,7.69,'pole')
    }
    b.box(x+s*9.38,7.58,z,.41,.26,16.79,metal)
    let sign=new B(scene,'boards')
    for(let side of [-1,1])sign.panel(x+s*9.38+side*.27,7.5,z,10.22,2.28,0xffffff,side*PI/2,atlas(z<0?0:5,4,4))
    sign.finish(105)
   }
  }
  for(let x of [-49,-27,-10,11,32,63,82,99,133])for(let s of [-1,1])lamp(x,95.3*s,s>0?PI:0)
  for(let z of [-1,1]){
   boxBlock(-84,z*42,14,59,15)
   for(let k=0;k<4;k++)facade(-77,z*(19.5+14.7*k),PI/2,14.7,(k+2)%4)
   for(let k=0;k<3;k++)tower(131,z*(21+20*k),14.7,17.8,28+rand()*39,k%2?3:1)
  }
  for(let [x,z] of [[-35,-103],[86,-106],[-25,-122],[26,-118],[87,-117]])if(x===-35||x===26||x===86){
   b.box(x,2.28,z,6,4.56,4.36,0x69696b);b.box(x,4.72,z,6.4,.35,4.69,black)
   boxBlock(x,z,6,4.47,4.88)
  }
  for(let x of [-38,-14,22,65,84])for(let z of [-76.9,76.8])b.box(x,.076,z,12,.17,.23,metal)
  // The park and stepped plaza along the southern promenade.
  for(let x of [-85,-58,60,103,133])for(let z of [99,121]){
   if(x===-58||x===60||x===103)continue
   tree(x,z);tree(x+4,z+5.4)
  }
  for(let x of [-100,148])for(let z of [-105,-54,-16,28,61,97,122])palm(x+(x<0?-8.42:8.45),z,6.71)
  r.finish();walk.finish();p.finish();b.finish()
 }
 function expansion(){
  const local=(x,z)=>node(scene,x,0,z)
  // Geometry is split into walkable 50–125 m neighbourhood chunks so the mobile
  // renderer can reject distant blocks before submitting their triangles.
  for(const [x,z,w,d] of [[-172,0,124,300],[220,0,124,300],[24,-214,516,128],[24,214,516,128]]){
   for(let i=0;i<Math.ceil(w/100);i++)for(let j=0;j<Math.ceil(d/80);j++){
    const nx=Math.ceil(w/100),nz=Math.ceil(d/80),ww=w/nx,dd=d/nz
    const n=local(x-w/2+ww*(i+.5),z-d/2+dd*(j+.5)),b=new B(n,'slabs',5)
    b.floor(0,-.013,0,ww,dd,0x807970,0,[0,0,ww/7,dd/7]);b.finish(215)
   }
  }
  const mainX=[-170,-100,-66,0,48,114,148,218],mainZ=[-210,-86,0,86,210]
  function road(x,z,length,vertical){
   const ww=vertical?16:length,dd=vertical?length:16
   world.lines.push([x,z,ww,dd])
   const n=local(x,z),r=new B(n,'street',4),p=new B(n,'paint',6)
   r.floor(0,.001,0,ww,dd,vertical?0x464745:0x454642,0,[0,0,ww/9,dd/9])
   for(let t=-length/2+3;t<=length/2-3;t+=6){
    if((vertical?mainZ:mainX).some(a=>Math.abs((vertical?z:x)+t-a)<10))continue
    for(let s of [-1,1]){
     p.floor(vertical?s*6.9:t,.026,vertical?t:s*6.9,vertical?.10:5.97,vertical?5.97:.10,0xaabdc7)
     p.floor(vertical?s*.15:t,.027,vertical?t:s*.15,vertical?.11:2.86,vertical?2.86:.11,cream)
    }
   }
   r.finish(230);p.finish(130)
  }
  for(const x of mainX)for(const z of [-214,214])road(x,z,128,true)
  for(const x of [-170,218])for(const z of [-105,-35,35,105])road(x,z,70,true)
  for(const z of [-210,210])for(let x=-191;x<=239;x+=86)road(x,z,86,false)
  for(const z of [-86,0,86])for(const x of [-172,220])road(x,z,124,false)
  texture('quarterSigns',1024,128,g=>{
   const titles=['ДЕПО','СТАРЫЙ ГОРОД','АЭРОПОРТ','ПРИМОРСКИЙ'], colors=['#ffbb6d','#f3ac9d','#96e1fb','#a5f5b1']
   for(let i=0;i<4;i++){
    const x=i*256
    g.fillStyle='#13202a';g.fillRect(x,0,256,128)
    g.fillStyle=colors[i];g.fillRect(x+6,10,244,6);g.fillRect(x+6,112,244,6)
    g.textAlign='center';g.textBaseline='middle';g.font='700 54px OS,sans-serif'
    g.fillText(titles[i],x+128,63,230)
   }
  })
  function sign(x,z,type,yaw=0){
   const n=local(x,z),b=new B(n),a=new B(n,'quarterSigns')
   for(const dx of [-3.6,3.6]){
    b.box(dx,2.6,0,.24,5.2,.25,metal,yaw)
    solid(x+dx,z,.3,.3,5.2,'pole')
   }
   const uv=atlas(type,4,1)
   a.panel(0,4.85,.15,9,2,0xffffff,yaw,uv);a.panel(0,4.85,-.15,9,2,0xffffff,yaw+PI,uv)
   b.finish(115);a.finish(150)
  }
  function shed(x,z,w,d,h,c,accent){
   const n=local(x,z),b=new B(n),panels=new B(n,'walls')
   boxBlock(x,z,w,d,h)
   const terminal=x>170&&Math.abs(z)<150
   if(terminal){
    b.rounded(0,h*.39,0,w-.12,h*.78,d-.12,.53,c)
    b.rounded(0,h*.78,0,w+.48,1.56,d+.48,.67,0x889296)
    b.rounded(0,h*.9,0,w*.86,1.14,d*.77,.5,0xaab0a6)
    b.box(w/2+.1,h*.69,0,.14,1.9,d-1.42,0x5c8791)
    for(let dz=-d/2+1.6;dz<d/2-1.4;dz+=2.38)
     b.box(w/2+.2,h*.67,dz,.085,2.6,.083,metal)
    b.box(w/2+.4,h*.39,0,.98,.19,d*.67,accent)
    b.box(w/2+.19,h*.18,.24,.18,2.97,d*.51,0x455b67)
   }else{
    b.box(0,h*.4,0,w,h*.8,d,c)
    for(let side of [-1,1]){
     b.box(side*w*.245,h*.897,0,w*.54,.2,d+.49,0x64645b,0,0,-side*.26)
     b.box(side*w*.52,h*.71,0,.22,.21,d+.54,accent)
     for(let dx=-w/2+2;dx<w/2;dx+=3.8){
      b.box(dx,1.68,side*(d/2+.03),2.71,2.9,.13,0x3e4749)
      for(let y=.46;y<=2.89;y+=.35)b.box(dx,y,side*(d/2+.104),2.64,.059,.042,0x687476)
     }
    }
    b.box(0,h*.94,0,w*.36,.76,d*.93,0x988c75)
    for(const zz of [-d*.3,d*.3]){
     b.cyl(w*.23,h*.91,zz,.42,.8,metal,0,0,8)
     b.cyl(w*.23,h*.91+.45,zz,.55,.22,0x88847b,0,0,8)
    }
   }
   for(let dx=-w/2+2;dx<w/2;dx+=3.8)for(const s of [-1,1]){
    panels.panel(dx,h*.65,s*(d/2+.03),3.12,2.08,0xa9bbc9,s===1?0:PI,atlas(1))
    b.box(dx,.68,s*(d/2+.095),2.7,.12,.17,metal)
   }
   if(terminal)for(let i=-1;i<=1;i++)b.box(i*w*.26,h*.96,0,.27,.22,d*.72,accent)
   b.finish(145);panels.finish(105)
  }
  // Depot: two double tracks, idle wagons, workshops and gantries. Keep tracks
  // interrupted at road crossings so the vehicle corridors remain accessible.
  sign(24,-217,0)
  for(const x of [-135,-33,24,81,184]){
   const n=local(x,-246),b=new B(n),f=new B(n,'freight')
   const long=x===24?20:29
   for(const dx of [-5,5]){
    for(const rail of [-.76,.76])b.box(dx+rail,.039,0,.086,.051,29,0xa2adb1)
    for(let z=-14;z<15;z+=1.3)b.box(dx,.015,z,2.24,.037,.24,0x554539)
    b.box(dx,.63,0,2.76,.26,long,metal)
    b.rounded(dx,1.9,0,2.59,2.24,long-.22,.2,dx<0?0xa35d49:0x607d83)
    b.rounded(dx,3.07,0,2.57,.38,long-.36,.16,0x79776d)
    for(const z of [-long*.45,long*.45])for(const offset of [-.57,.57]){
     b.cyl(dx+offset,.37,z,.33,.15,metal,0,PI/2,8)
     b.cyl(dx+offset,.37,z+(z<0?1.01:-1.01),.33,.15,metal,0,PI/2,8)
    }
    for(const dir of [-1,1]){
     b.box(dx,1.7,dir*(long*.5-.045),1.52,1.78,.14,0x4c5352)
     b.box(dx,.9,dir*(long*.5+.02),1.71,.19,.3,0xae9f83)
    }
    for(let z=-long/2+2;z<long/2-1;z+=3.2)
     f.panel(dx-1.304,2.02,z,3.1,2.46,0xabbeca,-PI/2)
    boxBlock(x+dx,-246,2.76,long,3.31)
   }
   b.finish(150);f.finish(115)
   if(x!==24)shed(x,-184,18,19,7.8,0x5e5952,0xe89c53)
  }
  // Park: geometric gardens and a lit, walk-around fountain. Repeated pieces
  // in each garden share a draw batch rather than creating one mesh per object.
  sign(24,219,3)
  for(const [x,z] of [[-136,185],[-33,246],[24,248],[81,246],[184,185]]){
   const n=local(x,z),b=new B(n),p=new B(n,'slabs',5)
   p.floor(0,.009,0,27,34,0x536d58,0,[0,0,4,5])
   p.floor(0,.021,0,8,34,0xacb5a2,0,[0,0,1.2,5])
   p.floor(0,.023,0,27,6,0xaeb8a3,0,[0,0,4,1])
   if(x===24){
    b.cyl(0,.18,0,5.2,.36,0x7f887d,0,0,28)
    b.cyl(0,.372,0,5.15,.095,0xacaa96,0,0,28)
    b.cyl(0,.136,0,5.31,.085,0x9a9b89,0,0,26)
    b.cyl(0,.77,0,.97,.14,0xb5b3a5,0,0,16)
    b.cyl(0,.438,0,4.82,.033,0x356d83,0,0,32,1)
    b.cyl(0,.56,0,.65,1.11,cream,0,0,16)
    for(let i=0;i<10;i++){
     const a=i*TAU/10
     b.link(V(2.5*Math.sin(a),.44,2.5*Math.cos(a)),V(.4*Math.sin(a),1.9,.4*Math.cos(a)),.03,blue,5)
    }
    solid(x,z,10.36,10.36,.45,'vault')
   }
   for(let dx of [-10.2,10.2])for(let dz of [-9,9]){
    b.rounded(dx,.2,dz,3.9,.4,3.1,.18,0x686b55)
    b.link(V(dx,.4,dz),V(dx+.14,2.15,dz-.11),.19,0x6a543f,8,0,.13)
    for(let i=0;i<5;i++){
     const a=i*TAU/5,ex=dx+Math.sin(a)*1.05,ez=dz+Math.cos(a)*.98
     b.link(V(dx+.14,1.74,dz-.11),V(ex,2.98,ez),.08,0x745741,6,0,.028)
     b.ball(ex,3.29+.17*Math.sin(a),ez,1.02,1.14,1.04,[0x658148,0x69894b,0x547b4c][i%3],0,6)
    }
    b.ball(dx,4.14,dz,1.19,1.18,1.25,0x758947,0,7)
    for(let i=0;i<4;i++)b.box(dx*.68,.48,dz+(i-1.5)*.136,2.7,.065,.114,0xaf8066)
    for(const dd of [-.89,.89]){
     b.box(dx*.68+dd,.23,dz,.106,.47,.35,metal)
     b.box(dx*.68+dd,.72,dz+.25,.085,.54,.093,metal)
    }
    for(let i=0;i<3;i++)b.box(dx*.68,.68+i*.126,dz+.23,2.7,.087,.052,0xb98a70)
    solid(x+dx,z+dz,3.95,3.15,.42,'vault')
   }
   b.finish(135);p.finish(170)
  }
  // Old town: shops, pitched tile roofs, arcaded market and a clock tower.
  sign(-198,12,1)
  for(const z of [-122,-55,44,114])for(const x of [-212,-140]){
   const h=7.8+Math.abs(z%3)*1.3,n=local(x,z),b=new B(n),t=new B(n,'shops')
   const wall=x<-200?0xa57462:0xa59c78
   boxBlock(x,z,24,19,h)
   b.rounded(0,h/2,0,24,h,19,.25,wall)
   const roof=x<-200?0x774e46:0x576568
   for(const side of [-1,1]){
    const dz=side*4.8
    b.box(0,h+1.52,dz,24.78,.31,10.36,roof,0,side*.305)
    b.box(0,h+.04,side*9.78,24.78,.16,.27,0xd1b391)
    for(let xx=-11;xx<=11;xx+=2.2)b.box(xx,h+1.6,dz,.081,.11,10.18,0xb19982,0,side*.305)
    b.box(0,h-.3,side*9.56,24.3,.24,.31,0xc0ad92)
    b.box(0,4.19,side*9.63,24.21,.19,.42,0xd0bb9b)
   }
   b.cyl(0,h+3.1,0,.16,24.9,roof,0,PI/2,8)
   for(const xx of [-7.3,7.3]){
    b.box(xx,h+2.67,-3.15,.65,2.18,.71,0x996c58)
    b.box(xx,h+3.76,-3.15,.8,.15,.88,0xb8a285)
   }
   for(const dz of [-9.52,9.52])for(let dx=-9;dx<=9;dx+=6){
    const front=Math.sign(dz),bay=dx+.21,k=front>0?0:PI
    t.panel(dx,2,dz,5.42,3.45,0xf5dbc2,k,atlas(2))
    b.box(dx-2.85,2.37,dz,.34,4.75,.48,0xcaad8b)
    b.box(bay,5.92,dz,2.23,2.57,.2,0x3c4656)
    b.box(bay,7.23,dz+front*.09,2.43,.17,.28,0xd2c0a3)
    b.box(bay,4.59,dz+front*.11,2.51,.24,.33,0xc6b296)
    b.box(bay,6.1,dz+front*.126,.07,2.19,.079,0xb8b4a1)
    b.box(bay,6.34,dz+front*.126,1.98,.061,.079,0xb8b4a1)
    if((Math.floor(dx)+z)%2===0){
     b.box(dx,3.37,dz+front*.36,5.07,.15,1.2,0x865f57,k,.16)
     b.box(dx,3.27,dz+front*.92,5.04,.26,.055,0xaf8277,k)
    }
   }
   b.finish(142);t.finish(98)
  }
  const clock=local(-192,-52),clk=new B(clock)
  clk.rounded(0,8,0,7.4,16,7.5,.31,0x90766c)
  clk.rounded(0,17.1,0,7.38,4,7.46,.38,0x7c6b63)
  for(const yy of [.3,5.1,9.94,14.95,19.24])clk.rounded(0,yy,0,7.56,.31,7.6,.15,0xc8ae90)
  clk.loft([[19.46,4.1,4.1],[20.1,3.79,3.79],[23.25,1.16,1.16],[24.1,.42,.42],[24.75,.12,.12]],0x586b6a,8)
  clk.cyl(0,24.97,0,.064,.63,metal,0,0,8)
  clk.ball(0,25.25,0,.146,.146,.146,0xc8ad6b,0,6)
  for(let i=0;i<4;i++){
   const a=i*PI/2,x=Math.sin(a)*3.81,z=Math.cos(a)*3.86
   clk.ring(x,16.9,z,1.48,.13,cream,0,a,24,0)
   for(let p=0;p<12;p++){
    const angle=p*TAU/12
    clk.box(x+Math.cos(a)*Math.sin(angle)*1.27,16.9+Math.cos(angle)*1.27,z-Math.sin(a)*Math.sin(angle)*1.27,.064,.15,.079,cream,a,0,-angle)
   }
   clk.box(x,17.33,z,.079,.88,.08,cream,a,0,0,1)
   clk.box(x,16.9,z,.92,.07,.07,cream,a,0,0,1)
  }
  clk.finish(215);boxBlock(-192,-52,7.4,7.5,20.2)
  // Airfield: the runway stays clear end-to-end, landmarks stand west of it.
  sign(230,13,2)
  for(const z of [-123,-61,62,123])shed(186,z,26,23,9.8,0x566879,0x67d3e2)
  for(const z of [-124,-62,0,62,124]){
   const n=local(254,z),a=new B(n,'street',4),b=new B(n,'paint',6),lights=new B(n)
   a.floor(0,.003,0,35,62,0x353c44,0,[0,0,4,7]);a.finish(175)
   for(let q=-27;q<=27;q+=9){
    b.floor(0,.022,q,.36,5.2,cream)
    for(const u of [-15.6,15.6]){
     b.floor(u,.021,q,.17,9,0xa9c0cc)
     lights.box(u,.085,q,.23,.17,.23,blue,0,0,0,1)
    }
   }
   if(Math.abs(z)===124)for(let t=-6;t<=6;t++)b.floor(t*1.12,.025,z<0?-24:24,.54,4.3,cream)
   b.finish(115);lights.finish(115)
  }
  const towerRoot=local(230,-120),control=new B(towerRoot)
  control.rounded(0,8.85,0,5.4,17.7,5.4,.51,0x7c8484)
  control.loft([[14.7,2.71,2.71],[16.4,3.26,3.26],[17.37,4.18,4.18],[17.66,4.18,4.18]],0x626e70,12)
  control.rounded(0,18.77,0,8.35,2.55,8.35,.61,0x405e66)
  for(const a of [-1,1]){
   control.box(0,18.73,a*4.2,8.28,1.07,.08,0x598ea1)
   control.box(a*4.2,18.73,0,.08,1.07,8.28,0x598ea1)
  }
  control.rounded(0,20.22,0,8.8,.58,8.8,.25,metal);control.link(V(0,20.36,0),V(0,24.5,0),.09,metal)
  control.ball(0,24.58,0,.19,.19,.19,red,1,7)
  control.finish(208)
  boxBlock(230,-120,5.4,5.4,18)
 }
 function movingCars(){
  function spawn(id,x,z,ang,color,model='sedan',name='Патруль',moving=true){
   const car=buildCar([name,x,z,ang,color,model==='sport'?4.71:5.09,2.01,model==='suv'?1.87:1.52,model,1],id%19)
   car.id=id;car.len=car.body.d;car.width=car.body.w
   if(moving){solids.splice(solids.indexOf(car.body),1)}
   return car
  }
  world.fleet.push(...cars)
  for(let c of cars){c.len=c.body.d;c.width=c.body.w}
  for(let [x,z,a,color,kind,name] of [[-4.9,48,0,0x1d83ad,'sport','Тайфун RS'],[28,82.96,-PI/2,0xfabb2e,'coupe','Ракета'],[8,-131,-PI/2,0x377c64,'suv','Гранит'],[118,-10,0,0xbd4829,'sport','Феникс'],[-69,5,PI,0xb8947a,'sedan','Лира'],[56,133,-PI/2,0xe2e3ec,'sport','Север GT']]){
   const car=spawn(world.fleet.length,x,z,a,color,kind,name,false);car.loan=true;world.fleet.push(car)
  }
  for(let c of world.fleet){
   c.initial=[c.x,c.z,c.yaw];c.moved=false
   // Detailed wheel hubs separate from the body rotate at road speed.
   c.rims=[]
   for(let d of [-1,1])for(let s of [-1,1]){
    const rim=node(c.root,s*c.width,.334,d*c.len*.63),b=new B(rim)
    const radius=c.h>1.75?.39:.331;rim.position.y=radius
    b.cyl(0,0,0,.126,.024,0x2b3136,0,PI/2,10,2)
    for(let i=0;i<5;i++){
     let a=TAU*i/5
     b.box(0,.127*Math.sin(a),.127*Math.cos(a),.037,.041,.174,0xb7bdca,0,-a,0,2)
    }
    b.finish(22);c.rims.push({rim,d})
   }
  }
  for(let i=0;i<3;i++){
   let c=spawn(12+i,0,0,0,0xbac7d3,i===2?'suv':'sedan'),b=new B(c.root),t=new B(c.root,'boards')
   const roof=c.h
   b.box(0,roof+.047,.02,1.49,.117,.4,black)
   for(let s of [-1,1]){
    b.box(.4*s,roof+.141,.02,.659,.136,.343,s===1?0xf62636:0x287eff,0,0,0,1)
    b.box(s*1.009,.798,0,.061,.461,3.31,0x123660)
    b.box(s*1.012,.536,0,.051,.056,3.38,0x1858b1)
    t.panel(s*1.055,.821,0,1.52,.411,0xffffff,s*PI/2,atlas(9,4,4))
    b.box(s*.49,.735,-2.551,.275,.093,.042,s<0?red:blue,0,0,0,1)
   }
   t.panel(0,.778,2.567,1.22,.305,0xffffff,0,atlas(9,4,4))
   b.finish(105);t.finish(62)
   c.root.visible=c.shadow.visible=false
   world.units.push(c)
  }
  const route=[[-66,86],[-66,-86],[114,-86],[114,86]]
  for(let i=0;i<6;i++){
   const car=spawn(i,0,0,0,[0xbfc6d1,0xe7a729,0x445667,0x216f85,0xb93c36,0x989d9a][i],['sedan','coupe','suv'][i%3],'Поток')
   car.route=route;car.mileage=i*117;car.speed=6.9+i*.356
   world.traffic.push(car)
  }
 }
 function city(){
  materials();boulevard();harbor();expansion();storefronts();movingCars()
  const n=node(),b=new B(n)
  for(let r of [2.4,2.57])b.ring(0,.048,0,r,.038,0xffc14c,PI/2,0,44,1)
  for(let s of [-1,1]){
   b.box(s*2.6,.956,0,.096,1.89,.096,orange,0,0,0,1)
   b.box(s*2.6,2.2,0,.115,.56,.115,cream,0,0,0,1)
   glow(n,s*2.6,1.22,0,'#ffb336',3,.61)
  }
  b.finish(79);world.beacon=n;n.visible=false
 }

 function officer(index){
  const first=meshList.length,root=node(),hips=node(root,0,.92,0),chest=node(hips),head=node(chest,0,.686,-.037),arms=[],legs=[]
  const uniform=index%2?0x1f3651:0x25394f,coat=0x202c3b,vest=0x192331,pouch=0x334557,reflect=0x94c4d2,skin=[0xba8260,0x956146,0xcb9b77,0xa07053,0x986552][index]
  let b=new B(chest),label=new B(chest,'boards')
  b.loft([[-.082,.175,.13],[.019,.211,.157],[.17,.213,.141],[.41,.266,.165],[.497,.254,.143],[.552,.192,.117],[.597,.097,.083]],uniform,14,0,.034)
  b.loft([[.07,.226,.173],[.187,.241,.179],[.359,.259,.188],[.46,.241,.176],[.538,.173,.147]],vest,14)
  b.cyl(0,.026,0,.215,.084,black,0,0,12)
  b.rounded(0,.298,-.163,.343,.315,.086,.04,coat)
  b.rounded(0,.331,.156,.392,.274,.087,.027,coat)
  label.panel(0,.382,.206,.348,.114,0xffffff,0,atlas(9,4,4))
  label.panel(.085,.379,-.212,.159,.059,0xffffff,PI,atlas(9,4,4))
  b.box(0,.227,.2,.365,.039,.017,reflect,0,0,0,1)
  b.box(0,.048,-.218,.108,.069,.021,0xb0a47b,0,0,0,2)
  b.ball(-.101,.376,-.207,.035,.041,.013,0xffdba0,1,7)
  for(let s of [-1,1]){
   b.box(s*.162,.419,-.141,.053,.219,.054,pouch,0,.31,0)
   b.box(s*.126,.508,.09,.081,.099,.068,coat)
   b.box(s*.195,.018,.027,.093,.13,.115,black)
   for(let j=0;j<2;j++)b.rounded(s*(.055+j*.091),.196,-.198,.076,.156,.068,.011,pouch)
   b.box(s*.115,.219,-.236,.161,.018,.01,0x425168)
  }
  b.finish(54);label.finish(32)
  b=new B(head)
  b.cyl(0,-.116,0,.084,.144,skin,0,0,9)
  b.loft([[-.101,.058,.081,-.033],[-.068,.102,.107,-.028],[.018,.126,.133,-.015],[.112,.134,.138],[.184,.109,.116],[.224,.043,.067]],skin,14)
  b.ball(0,.005,-.151,.025,.039,.025,skin,0,8)
  b.box(0,-.034,-.142,.067,.009,.008,0x583a31)
  b.loft([[.101,.145,.16],[.159,.153,.163],[.222,.123,.143],[.241,.057,.091]],uniform,12)
  b.cyl(0,.126,0,.161,.043,black,0,0,14)
  b.rounded(0,.105,-.134,.264,.031,.198,.013,0x121e2c)
  b.box(0,.173,-.156,.042,.054,.018,0xf2ce78,0,0,0,1)
  for(let d of [-1,1]){
   b.ball(d*.127,.033,0,.023,.042,.034,skin,0,7)
   b.rounded(d*.058,.049,-.142,.113,.052,.034,.014,0x18202d,0,0,0,3)
   b.box(d*.12,.058,-.068,.014,.013,.142,black)
  }
  b.finish(54)
  for(let s of [-1,1]){
   let arm=node(chest,.252*s,.465),fore=node(arm,0,-.31,0),thigh=node(hips,s*.111,-.028,0),knee=node(thigh,0,-.41,0)
   arms.push({s,arm,fore});legs.push({s,thigh,knee})
   b=new B(arm);b.loft([[-.36,.063,.071],[-.262,.093,.102],[-.227,.091,.092],[-.148,.104,.116],[-.052,.114,.125],[.023,.102,.109],[.08,.054,.065]],uniform,11,0,.033)
   b.loft([[-.205,.108,.116],[-.164,.106,.12]],reflect,10)
   b.box(s*.104,-.091,0,.019,.106,.076,0x2860a2);b.box(s*.117,-.098,.004,.014,.058,.037,cream)
   b.finish(53)
   b=new B(fore);b.loft([[-.269,.058,.058],[-.195,.078,.073],[-.15,.071,.074],[-.071,.089,.092],[.038,.079,.08]],uniform,11,0,.026)
   b.cyl(0,-.247,0,.077,.048,black,0,0,10);b.ball(0,-.298,-.024,.067,.088,.074,black,0,8)
   if(s>0){b.rounded(0,-.396,-.085,.087,.274,.1,.018,coat);b.box(0,-.508,-.148,.051,.041,.017,0x619cfc,0,0,0,1)}
   b.finish(53)
   b=new B(thigh);b.loft([[-.443,.073,.082],[-.38,.092,.093],[-.31,.082,.107],[-.139,.119,.122],[-.047,.118,.139],[.064,.099,.116]],coat,11,0,.039)
   b.rounded(.092*s,-.223,.01,.067,.152,.175,.018,vest);b.cyl(0,-.104,0,.129,.036,black,0,0,10)
   b.finish(53)
   b=new B(knee);b.loft([[-.411,.075,.075],[-.158,.085,.089],[-.095,.095,.102],[-.039,.078,.084],[.034,.085,.096]],coat,11,0,.04)
   b.rounded(0,-.02,-.069,.145,.162,.085,.029,vest)
   b.cyl(0,-.32,0,.081,.162,black,0,0,9)
   b.rounded(0,-.388,-.044,.17,.143,.292,.058,black);b.box(0,-.448,-.053,.174,.039,.298,vest)
   b.finish(53)
  }
  b=new B(root,'shadow',7);b.floor(0,.027,0,1.3,1.35);b.finish(49)
  let groups=new Set(meshList.slice(first).map(m=>m.parent)),phase=Math.random()*TAU
  return (p,dt)=>{
   for(let m of groups)m.visible=!!p
   if(!p)return
   const walk=clamp(p.vel/4.7),aim=clamp(p.shoot*7)
   phase+=dt*(5+p.vel*1.72)*walk
   root.position.set(p.x,p.y,p.z);root.rotation.y=p.face
   hips.position.y=.924+walk*(.029*Math.cos(2*phase)-.043)
   chest.rotation.x=-.042-.18*walk
   chest.rotation.y=-.12*Math.sin(phase)*walk
   head.rotation.y=-chest.rotation.y*.64;head.rotation.x=.07
   for(let {s,arm,fore} of arms){
    arm.rotation.x=(.03-.71*Math.sin(phase)*walk*s-.16*walk)*(1-aim)+aim*(s>0?1.44:1.04)
    arm.rotation.z=s*.123+aim*(s<0?.44:-.13)
    fore.rotation.x=(.42+.69*walk)*(1-aim)+(s>0?.25:.63)*aim
   }
   for(let {s,thigh,knee} of legs){
    thigh.rotation.x=.058+walk*(.714*Math.sin(phase)*s+.227)
    thigh.rotation.z=s*.096
    knee.rotation.x=-.143-walk*(.09+Math.max(0,Math.cos(phase)*s)*1.25)
   }
  }
 }
 Object.assign(world,{city,officer})
 window.driveDistrict(world)
 window.contractDistrict(world)
 window.controlsDistrict(world)
 return world
}
