// Static fittings referenced to the same world coordinates as the cell, in metres.
 const black=0x171c20,alu=0xc4cace,red=0xbd251d
 const hex=new THREE.CylinderGeometry(1,1,1,6)
 function screw(p,d=[0,1,0],r=.008){
  const v=new V(...d),q=new T.Quaternion().setFromUnitVectors(up,v)
  function head(h,w,l,c){batch(hex,c,...new V(...p).addScaledVector(v,h).toArray(),w,l,w,q)}
  head(.002,r*1.3,.004,steel);head(.005,r,.005,alu);head(.0078,r*.51,.001,black)
 }
 function wire(c,r,...points){
  const path=new T.CatmullRomCurve3(points.map(v=>new V(...v)))
  scene.add(new T.Mesh(new T.TubeGeometry(path,Math.max(14,points.length*4),r,7),new T.MeshLambertMaterial({color:c})))
 }
 function socket(p,dir,r=.018){
  const at=t=>p.map((a,i)=>a+t*dir[i])
  rod(p,at(.013),r*1.18,steel);rod(at(.013),at(.047),r,black)
  for(let j=0;j<4;j++)rod(at(.016+.006*j),at(.019+.006*j),r*1.08,j===0?alu:ink)
  rod(at(.047),at(.066),r*.68,black)
  return at(.066)
 }
 // Grooved profiles and anchor feet at guard intersections.
 function upright(x,z,lo,hi,s=.058){
  const h=hi-lo
  for(let i of [-1,1]){
   const f=i*(s/2+.0007)
   box(x,lo+h/2,z+f,.009,h,.002,ink)
   box(x+f,lo+h/2,z,.002,h,.009,ink)
   for(let j of [-1,1]){
    box(x+j*.008,lo+h/2,z+f,.003,h,.003,steel)
    box(x+f,lo+h/2,z+j*.008,.003,h,.003,steel)
   }
   if(lo<.1)for(let j of [-1,1])screw([x+i*.051,.091,z+j*.051])
  }
 }
function detailLab(){
 workshopFrame('benchArm',null,()=>{
 // Franka bench wiring, connectors and underside controller.
 for(let side of [-1,1]){
  const x=-1.791+side*.714
  for(let z of [-3.51,-1.84]){
   box(x,.444,z+.043,.014,.67,.003,black)
   box(x+side*.043,.444,z,.003,.67,.013,black)
   for(let y of [.26,.744])screw([x,y,z+.044],[0,0,1],.013)
  }
  box(x+side*.043,.837,-2.65,.002,.014,1.95,black)
  for(let dx of [-.155,.155])for(let dz of [-.092,.092])screw([-1.791+side*.485+dx,1.075,-3.512+dz])
 }
 box(-1.776,.631,-3.32,.792,.298,.311,ink)
 for(let j=0;j<17;j++)box(-1.82+.022*j,.67,-3.478,.009,.093,.005,black)
 for(let i=0;i<7;i++){
  const x=-2.08+i*.092
  const start=socket([x,.554,-3.477],[0,0,-1],.022)
  wire([black,blue,black,ink,black,teal,black][i],.009,start,[x+.04,.458,-3.62],[x+.08,.256+.033*i,-3.648],[x+.265,.235+.034*i,-3.662],[x+.263,.629,-3.689],[x+.213,.86,-3.647],[x+.158,.942,-3.622])
 }
 for(let i=0;i<5;i++){
  const x=-.924+i*.058
  socket([-.903+i*.014,1.468,-2.684-i*.069],[0,-1,0],.016)
 }
 for(let j=0;j<5;j++)for(let i=0;i<14;i++)
  box(-2.278+i*.03,1.041,-2.286+j*.023,.026,.009,.019,black)
 wire(black,.005,[-2.29,1.017,-2.291],[-2.405,1.003,-2.33],[-2.39,1.017,-2.143],[-2.592,1.05,-2.142],[-2.64,1.34,-2.18])
 })
 // Hand tools laid alongside the vise, drill bit index and bench supply.
 function driver(x,h,z,c){
  rod([x,h,z],[x+.116,h,z],.017,c)
  for(let i=0;i<4;i++)rod([x+.024+i*.018,h,z],[x+.029+i*.018,h,z],.0178,black)
  rod([x+.116,h,z],[x+.224,h,z],.004,steel)
  rod([x+.216,h,z],[x+.232,h,z],.003,ink)
 }
 function cutters(x,h,z){
  for(let s of [-1,1]){
   wire(s>0?red:orange,.011,[x,h,z+.044*s],[x+.051,h,z+.025*s],[x+.104,h,z+.015*s])
   rod([x+.097,h,z+.017*s],[x+.176,h,z-.009*s],.009,steel)
  }
  screw([x+.145,h+.006,z],up.toArray(),.009)
 }
 workshopFrame('bench',null,()=>{
 driver(-.89,.923,7.65,red);driver(-.84,.923,7.704,blue)
 cutters(-.533,.92,8.104);cutters(-.517,.92,8.524)
 for(let i=0;i<10;i++){
  const z=8.451+i*.03
  box(-1.24,.938,z,.119,.07,.029,orange)
  rod([-1.242,.972,z],[-1.242,1.048+i*.009,z],.004+.0007*i,steel)
 }
 for(let j=0;j<3;j++){
  const z=6.716+.163*j
  rod([-.466,.905,z],[-.466,1.012,z],.055,steel)
  for(let i=0;i<7;i++)rod([-.466+.031*Math.sin(2*i),.992,z+.033*Math.cos(i)],[-.47+.063*Math.sin(i*2),1.106+.028*(i%3),z+.062*Math.cos(i)],.007,[yellow,black,red,blue][i%4])
 }
 workshopFrame('vise',null,()=>{
 for(let s of [-1,1]){
  box(-.553,1.187,7.63+s*.055,.29,.063,.015,steel)
  for(let x of [-.661,-.432])screw([x,1.187,7.63+s*.063],[0,0,s])
 }

 })
 for(let i=0;i<4;i++){
  const z=7.188+i*.083
  box(-1.51,.966,z,.047,.081,.081,white)
  wire(black,.005,socket([-1.486,.968,z],[1,0,0],.013),[-1.286,.929,z],[-1.342,.934,z+.053],[-1.29,.922,z+.146],[-1.28,.924,7.673+i*.03])
 }

 })
 workshopFrame('east',null,()=>{
 for(let j of [-1,1]){
  box(9.238,.813,-2.42+j*.08,.86,.044,.052,alu)
  box(9.238,.836,-2.42+j*.08,.86,.003,.011,black)
  for(let x of [8.836,9.592])screw([x,.836,-2.42+j*.08])
 }
 // Projection wall lab, patch leads, breadboard jumpers and wrist fittings.
 driver(8.816,.8,-3.198,orange);cutters(8.793,.798,-2.877)
 for(let i=0;i<6;i++){
  let z=-2.618+.072*i
  box(9.174,.841,z,.09,.022,.056,teal)
  for(let j=0;j<4;j++)box(9.144+j*.02,.858,z,.011,.015,.02,steel)
  wire([red,teal,blue,yellow,black,white][i],.003,[9.164,.859,z],[9.19,.925+i*.01,z-.037],[9.29,.946,z-.096],[9.354,.8,-2.708+.039*i])
 }
 for(let [x,z,h] of [[9.26,-3.83,.78],[9.26,-.44,.78]]){
  for(let i=0;i<2;i++){
   const a=z+.11*i
   wire(i?black:ink,.004,[x-.083,h+.016,a],[x-.074,h+.021,a+.12],[x+.127,h+.019,a+.169],[x+.159,h+.115,a+.08],[x+.107,h+.327,z])
  }
  box(x-.193,h+.015,z+.238,.093,.03,.052,black)
 }
 })
 workshopFrame('wallRack',null,()=>{
 for(let x of [1.096,3.13])for(let z of [5.352,5.664]){
  box(x,.23,z,.064,.113,.07,steel)
  screw([x,.239,z-.035],[0,0,-1])
  rod([x,.979,z],[x,1.012,z],.033,black)
 }
 // Monitor cart uses an open profile frame, visible in both 09 and 11.
 for(let z of [5.352,5.664]){
  box(2.113,.938,z,2.107,.048,.054,alu)
  box(2.113,.938,z-.028,2.107,.011,.003,ink)
  for(let x of [1.096,3.13]){
   box(x,.578,z,.054,.765,.054,alu)
   upright(x,z,.21,.963,.054)
   screw([x,.937,z-.031],[0,0,-1])
  }
 }
 for(let x of [1.096,3.13]){
  box(x,.939,5.508,.051,.048,.32,steel)
  box(x,.968,5.508,.01,.008,.316,ink)
 }
 for(let x of [1.096,3.13]){


  for(let z of [5.352,5.664])rod([x-.021,.077,z],[x+.021,.077,z],.073,ink)
 }
 box(2.11,.196,5.49,2.157,.043,.385,steel)
 block(2.11,5.5,2.172,.418)
 })
 workshopFrame('kiosk',null,()=>{
 // Rack behind the coiled service lead in view 08. Keep all supports on the cabinet footprint.
 for(let x of [-.728,-.242]){
  if(x>-.6)box(x,1.585,-2.536,.049,1.532,.05,alu)
  upright(x,-2.536,.827,2.348,x<-.6?.102:.049)
 }
 for(let h of [.862,1.278,2.079,2.336]){
  box(-.472,h,-2.535,.549,.046,.052,steel)
  box(-.472,h,-2.507,.547,.009,.003,black)
  for(let x of [-.691,-.259])screw([x,h,-2.501],[0,0,1])
 }
 box(-.459,1.668,-2.501,.391,.739,.016,0xd7af72)
 for(let i=0;i<5;i++){
  const x=-.407+i*.03
  box(x,1.912,-2.458,.029,.136,.069,i===1?blue:white)
  box(x,1.914,-2.417,.019,.037,.014,ink)
  wire([blue,black,red,white,ink][i],.005,[x,1.85,-2.449],[x+.012,1.775,-2.385],[x+.07,1.437,-2.381],[x-.005,1.315,-2.43])
 }
 rod([-.522,1.817,-2.499],[-.522,1.817,-2.246],.019,steel)
 rod([-.522,1.817,-2.253],[-.522,1.876,-2.253],.019,black)
 for(let j=0;j<3;j++)wire(j===1?blue:black,.006,[-.46,1.458,-2.279],[-.504,1.213,-2.281+j*.024],[-.542,.923,-2.15],[-.429,.858,-2.066],[-.29,.818,-2.301])
 })
 workshopFrame('bench',null,()=>{
 // Workbench socket index and tray of sockets.
 box(-.992,.973,8.646,.259,.102,.34,ink)
 for(let i=0;i<3;i++)for(let j=0;j<4;j++){
  const x=-1.082+i*.084,z=8.535+j*.072
  rod([x,1.021,z],[x,1.074,z],.022+i*.003,steel)
  rod([x,1.074,z],[x,1.075,z],.014+i*.003,black)
 }

 })
 workshopFrame('control',null,()=>{
 // Terminal rails and cable loop by the side gate, with a small operator keypad.
 box(.22,1.19,-3.786,.146,.428,.263,ink)
 box(.299,1.234,-3.786,.024,.194,.214,black)
 for(let j=0;j<4;j++)for(let k=0;k<3;k++)
  box(.319,1.157+j*.047,-3.85+.061*k,.017,.029,.039,j===3&&k===2?orange:steel)
 wire(black,.01,[.226,1.013,-3.799],[.251,.84,-3.825],[.301,.654,-3.669],[.285,.781,-3.529],[.237,1.059,-3.57],[.225,1.137,-3.415])
 })
 workshopFrame('bench',null,()=>{
 workshopFrame('vise',null,()=>{
 // Vise spindle, jaws, parallel grooves, stepped base and mounting tabs.
 rod([-.54,.919,7.617],[-.54,.958,7.617],.181,blue)
 for(let s of [-1,1]){
  box(-.552,.944,7.63+s*.23,.403,.04,.121,blue)
  for(let x of [-.707,-.394])screw([x,.967,7.63+s*.234],up.toArray(),.014)
  for(let i=0;i<6;i++)box(-.546,1.168+i*.007,7.63+s*.045,.281,.003,.005,ink)
 }
 rod([-.54,1.033,7.271],[-.54,1.033,7.151],.043,steel)
 rod([-.54,.913,7.169],[-.54,1.135,7.169],.011,alu)
 for(let y of [.909,1.134])rod([-.54,y,7.169],[-.54,y+.019,7.169],.02,black)

 })

 })
 // Loose fastener bins, driver bits, clamp rack and power tools.
 function bin(x,y,z,w,d,c){
  box(x,y+.005,z,w,.01,d,c)
  for(let s of [-1,1]){
   box(x+s*(w-.009)/2,y+.041,z,.009,.08,d,c)
   box(x,y+.041,z+s*(d-.009)/2,w,.08,.009,c)
  }
  for(let j=0;j<8;j++){
   const a=x+w*((j%4)-1.5)*.202,b=z+(j<4?-1:1)*.167*d
   rod([a,y+.021,b],[a+.012,y+.05+j%3*.009,b],.01,j%2?steel:black)
  }
 }
 workshopFrame('bench',null,()=>{
 for(let i=0;i<3;i++)bin(-1.094,.902,7.169+.21*i,.27,.187,[red,blue,orange][i])
 for(let i=0;i<6;i++){
  let z=9.041+i*.046
  box(-.481,.916,z,.157,.027,.022,steel)
  rod([-.55,.93,z],[-.55,.957,z],.015,black)
 }
 for(let j=0;j<4;j++){
  const z=6.968+j*.137
  rod([-.418,.903,z],[-.418,.918,z],.051,ink)
  rod([-.418,.918,z],[-.418,.926,z],.034,steel)
 }

 })
 buildAreas(wire);buildRelief(wire)
 addWindowTools(wire);calibrateLab(wire,screw)
 // Merge tube meshes using vertex colours. Keep segment bounds available for offline baking.
 const tubes=scene.children.filter(o=>o.geometry?.isTubeGeometry||o.geometry?.type==='TubeGeometry')
 const pos=[],norm=[],rgb=[],idx=[],bounds=[]
 for(const o of tubes){
  const geo=o.geometry,n=pos.length/3,{path,radius:r,tubularSegments:k}=geo.parameters
  pos.push(...geo.attributes.position.array);norm.push(...geo.attributes.normal.array)
  for(let j=0;j<geo.attributes.position.count;j++)rgb.push(...o.material.color.toArray())
  for(const i of geo.index.array)idx.push(n+i)
  for(let j=0;j<k;j+=2){
   const b=new T.Box3().setFromPoints([path.getPointAt(j/k),path.getPointAt(Math.min(1,(j+2)/k))]).expandByScalar(r)
   bounds.push([...b.min.toArray(),...b.max.toArray(),...o.material.color.toArray(),0])
  }
  scene.remove(o);geo.dispose();o.material.dispose()
 }
 const geo=new T.BufferGeometry()
 for(const [name,values] of [['position',pos],['normal',norm],['color',rgb]])geo.setAttribute(name,new T.Float32BufferAttribute(values,3))
 geo.setIndex(idx)
 const cables=new T.Mesh(geo,new T.MeshStandardMaterial({roughness:.48,vertexColors:true}))
 cables.userData.leads=bounds;scene.add(cables)
}
