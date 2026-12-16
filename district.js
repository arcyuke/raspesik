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
 function tower(x,z,w,d,h,type){
  const n=node(scene,x,0,z),b=new B(n),t=new B(n,'walls'),retail=new B(n,'shops'),sg=new B(n,'boards')
  const line=[0xffb65d,blue,0xff7965,0xa092ff][type],granite=type%2?0x213040:0x493942
  boxBlock(x,z,w,d,h)
  b.box(0,2.77,0,w-.11,5.55,d-.11,granite)
  const floors=Math.max(1,Math.round((h-5.3)/12.6)),fh=(h-5.3)/floors
  for(let side=0;side<4;side++){
   const yaw=side*PI/2,s=Math.sin(yaw),c=Math.cos(yaw),len=side%2?d:w,r=(side%2?w:d)/2
   const bays=Math.max(1,Math.round(len/12))
   for(let k=0;k<bays;k++){
    const u=(k+.5-bays/2)*len/bays,xx=s*r+c*u,zz=c*r-s*u
    retail.panel(xx,2.52,zz,len/bays-.076,4.82,0xdfebff,yaw,atlas((k+side+type)%4))
    for(let i=0;i<floors;i++)t.panel(xx,5.3+fh*(i+.5),zz,len/bays,fh,type%2?0xcad3ec:0xffe6dc,yaw,atlas(type))
    b.box(xx+(len/bays*.49)*c,h*.49,zz-(len/bays*.49)*s,.15,h,.17,granite,yaw)
   }
   b.box(s*r,4.95,c*r,len+.12,.34,.54,metal,yaw)
   b.box(s*(r+.3),4.87,c*(r+.3),len,.058,.053,line,yaw,0,0,1)
   if(side%2===0)sg.panel(s*(r+.34),5.48,c*(r+.34),Math.min(7.5,len*.86),1.26,0xffffff,yaw,atlas((type+side+Math.floor(Math.abs(x)))%9,4,4))
   if(type===1||type===3)b.box(s*(r+.154)+c*len*.43,h*.53,c*(r+.154)-s*len*.43,.108,h*.9,.14,line,yaw,0,0,1)
  }
  b.box(0,h,0,w+.3,.47,d+.3,granite);b.box(w*.12,h+1.6,0,w*.5,3.2,d*.4,metal)
  b.cyl(0,h+4,0,.087,6.6,metal);b.ball(0,h+7.3,0,.156,.156,.156,red,1,6)
  b.finish(160);t.finish(174);retail.finish(92);sg.finish(103)
 }
 function palm(x,z,h=8){
  const p=node(scene,x,0,z),b=new B(p),ao=new B(p,'shadow',7)
  solid(x,z,.55,.55,h,'pole').tree=p
  b.cyl(0,h/2,0,.21,h,0x675342,0,0,8,0,.106)
  for(let k=0;k<11;k++){
   let a=k*2.39,l=2.1+rand()*1.19
   const color=[0x3f6447,0x406d4f,0x355d42,0x2a553d][k%4]
   for(let u=0;u<4;u++){
    let f=(u+.5)/4,dx=Math.sin(a)*l*f,dz=Math.cos(a)*l*f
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
    b.floor(0,-.013,0,ww,dd,0x687379,0,[0,0,ww/7,dd/7]);b.finish(215)
   }
  }
  const mainX=[-170,-100,-66,0,48,114,148,218],mainZ=[-210,-86,0,86,210]
  function road(x,z,length,vertical){
   const ww=vertical?16:length,dd=vertical?length:16
   world.lines.push([x,z,ww,dd])
   const n=local(x,z),r=new B(n,'street',4),p=new B(n,'paint',6)
   r.floor(0,.001,0,ww,dd,0x374150,0,[0,0,ww/9,dd/9])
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
   b.box(0,h/2,0,w,h,d,c)
   b.box(0,h,0,w+.5,.4,d+.45,metal)
   b.box(0,h-.95,0,w+.08,.27,d+.08,accent)
   for(let dx=-w/2+2;dx<w/2;dx+=3.8)for(const s of [-1,1]){
    panels.panel(dx,h*.65,s*(d/2+.03),3.12,2.08,0xa9bbc9,s===1?0:PI,atlas(1))
    b.box(dx,.68,s*(d/2+.095),2.7,.12,.17,metal)
   }
   for(let i=-1;i<=1;i++)b.box(i*w*.26,h+.32,0,.27,.39,d-1,accent)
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
    b.box(dx,2.03,0,2.59,2.49,long-.22,dx<0?0xab6142:0x507e8c)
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
    b.cyl(0,.21,0,5.2,.42,0x6e8f91,0,0,32)
    b.cyl(0,.438,0,4.82,.033,0x356d83,0,0,32,1)
    b.cyl(0,.56,0,.65,1.11,cream,0,0,16)
    for(let i=0;i<10;i++){
     const a=i*TAU/10
     b.link(V(2.5*Math.sin(a),.44,2.5*Math.cos(a)),V(.4*Math.sin(a),1.9,.4*Math.cos(a)),.03,blue,5)
    }
    solid(x,z,10.36,10.36,.45,'vault')
   }
   for(let dx of [-10.2,10.2])for(let dz of [-9,9]){
    b.box(dx,.21,dz,3.9,.42,3.1,0x596d62)
    b.cyl(dx,1.79,dz,.16,3.2,0x694e39)
    b.ball(dx,3.46,dz,1.58,1.79,1.53,0x446848,0,8)
    b.box(dx*.68,.48,dz,2.7,.15,.65,0xaf8066)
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
   b.box(0,h/2,0,24,h,19,wall)
   for(const dz of [-4.6,4.6])b.box(0,h+1.6,dz,24.8,.4,10.5,0x614550,0,Math.sign(dz)*.34)
   for(const dz of [-9.52,9.52])for(let dx=-9;dx<=9;dx+=6){
    t.panel(dx,2,dz,5.5,3.6,0xffffff,dz<0?PI:0,atlas(2))
    b.box(dx,4.12,dz,.18,7.9,.44,0xd7bba2)
    b.box(dx,5.55,dz,2.24,2.51,.23,0x3c4656)
    b.box(dx,5.51,dz,2.32,.1,.29,0xb6b8bf)
   }
   b.finish(142);t.finish(98)
  }
  const clock=local(-192,-52),clk=new B(clock)
  clk.box(0,10,0,7.4,20,7.5,0x706067);clk.box(0,20,0,8,.52,8,cream)
  for(let i=0;i<4;i++){
   const a=i*PI/2,x=Math.sin(a)*3.81,z=Math.cos(a)*3.86
   clk.ring(x,16.9,z,1.48,.13,cream,0,a,24,1)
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
  control.box(0,9,0,5.4,18,5.4,0x667587);control.box(0,18.55,0,8.35,2.55,8.35,0x243b51)
  for(const a of [-1,1]){
   control.box(0,18.73,a*4.2,8.28,1.07,.08,0x598ea1)
   control.box(a*4.2,18.73,0,.08,1.07,8.28,0x598ea1)
  }
  control.box(0,20.22,0,8.8,.58,8.8,metal);control.link(V(0,20.36,0),V(0,24.5,0),.09,metal)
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
  materials();boulevard();harbor();expansion();movingCars()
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
