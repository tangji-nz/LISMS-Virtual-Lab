// Static fittings referenced to the same world coordinates as the cell, in metres.
function detailLab(){
 const black=0x171c20,alu=0xc4cace,red=0xbd251d
 const hex=new T.CylinderGeometry(1,1,1,6)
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
 for(let [a,b,side] of [[-7.45,-6.23,0],[-4.29,.2,0],[-7.91,-5.56,1],[-3.84,.95,1]]){
  const n=Math.ceil((b-a)/1.44)
  for(let k=0;k<=n;k++){
   let t=a+(b-a)*k/n
   upright(side?.2:t,side?t:.95,.09,2.358)
   if(side)for(let h of [.91,2.29]){
    box(.165,h,t,.014,.107,.102,steel)
    for(let j of [-1,1])screw([.158,h+.024*j,t],[-1,0,0])
   }
  }
  for(let h of [.09,.91,2.34])for(let j of [-1,1]){
   if(side)box(.2+.025*j,h,(a+b)/2,.002,.008,b-a,ink)
   else box((a+b)/2,h,.95+.025*j,b-a,.008,.002,ink)
  }
 }
 // Service loop over the entrance, clamped to the header, clear of the aisle.
 wire(black,.02,[-6.164,2.08,.94],[-6.17,2.31,.94],[-6.055,2.456,.948],[-5.83,2.472,.95],[-5.39,2.436,.95],[-4.54,2.436,.95],[-4.36,2.36,.94],[-4.356,2.079,.94])
 for(let x of [-5.46,-4.99,-4.57])box(x,2.426,.95,.024,.072,.109,steel)
 for(let h of [.225,.935]){
  for(let i=0;i<3;i++)wire(i===1?blue:black,.007,[-6.602,h+.136,-2.283],[-6.698,h+.272,-2.504],[-6.684,h+.121,-2.599],[-6.574,h-.043,-2.56],[-6.442,h+.033,-2.457-i*.018])
 }
 wire(black,.008,[-6.121,1.642,-1.33],[-6.205,1.305,-1.38],[-6.348,1.146,-1.28],[-6.510,1.08,-1.19])
 wire(orange,.011,[-1.227,.803,-6.323],[-1.195,.27,-6.301],[-1.205,.025,-6.21],[-1.53,.019,-6.043],[-1.87,.019,-6.018],[-2.18,.12,-5.828])
 wire(black,.008,[.324,1.105,-4.941],[.355,.895,-4.911],[.276,.845,-5.108],[.232,1.11,-5.216])
 wire(ink,.006,[-.484,1.516,-1.683],[-.626,1.337,-1.742],[-.792,1.142,-1.758],[-.803,.928,-1.679],[-.71,.889,-1.561])
 wire(black,.006,[-.275,1.227,-1.508],[-.196,1.223,-1.698],[-.165,1.035,-1.743],[-.24,.962,-1.803])
 for(let j=0;j<3;j++){
  const x=[-2.63,-1.993,-2.798][j],z=[-6.179,-6.205,-6.325][j]
  const points=Array.from({length:68},(_,k)=>{
   const a=k*.39,r=.103+.00081*k
   return [x+r*Math.cos(a),.016+.00035*k,z+r*.76*Math.sin(a)]
  })
  wire([teal,blue,white][j],.007,...points)
 }
 wire(black,.008,[-2.575,.121,-6.538],[-2.641,.025,-6.435],[-2.463,.018,-6.372],[-2.447,.025,-6.243],[-2.544,.023,-6.109])
 wire(ink,.009,[-.933,1.389,-2.681],[-.907,1.317,-2.628],[-.937,1.082,-2.484],[-.997,1.021,-2.262],[-1.072,.993,-2.285])
 // ABB pedestal conduits and base fasteners. Keep the bundle behind the stand.
 for(const [x,z,h] of [[-4.753,-4.233,.638],[-4.335,-6.626,.665]]){
  for(let s of [-1,1])for(let t of [-1,1]){
   screw([x+s*.265,.062,z+t*.285],up.toArray(),.016)
   screw([x+s*.141,h,z+t*.135])
  }
  for(let i=0;i<3;i++){
   const v=z-.05+i*.05
   wire([black,blue,ink][i],i===0?.014:.008,socket([x-.082,h-.123,v],[-1,0,0]),[x-.21,.345,v],[x-.223,.095,v],[x-.27,.069,v],[x-.385,.024,v-.18],[x-.39,.021,z-.47],[x+.02,.035,z-.49],[x+.215,.074,z-.24],[x+.215,.096,v])
  }
  box(x+.211,.075,z,.084,.062,.139,black)
  for(let y of [.16,.39])box(x-.194,y,z,.068,.023,.166,steel)
 }
 // Return conveyor drive, slotted frame and DIN terminal strips.
 for(let s of [-1,1]){
  let x=-3.65+s*.488
  for(let h of [.115,.695])box(x-s*.024,h,-3.587,.003,.009,3.105,ink)
  for(let z of [-2.16,-3.67,-5.01]){
   box(x-s*.024,.395,z,.003,.57,.009,ink)
   for(let h of [.151,.656])screw([x-s*.025,h,z],[-s,0,0])
  }
 }
 for(let j=0;j<16;j++){
  let z=-5.17+j*.158
  for(let n of [-1,1])screw([-3.184,.462,z+n*.033],[-1,0,0],.006)
  if(j%2===0)wire(j%4?blue:black,.006,[-3.13,.495,z],[-3.159,.544,z],[-3.166,.582,z+.08],[-3.137,.635,z+.15],[-3.128,.754,z+.15])
 }
 for(let i=0;i<3;i++)wire([black,blue,ink][i],.01,[-3.12,.49,-5.18],[-3.26,.291,-5.364-i*.035],[-3.47,.166,-5.49-i*.03],[-3.48,.085,-5.82],[-3.276,.055,-5.973],[-2.77,.033,-5.847+i*.035],[-2.427,.134,-5.795])
 for(let j=0;j<12;j++)screw([-2.44+.15*Math.cos(.524*j),.456,-4.995+.15*Math.sin(.524*j)])
 for(let j=0;j<4;j++){
  const z=-5.22+j*.09
  wire(j===2?orange:black,.009,socket([-2.252,.261,z],[1,0,0]),[-2.08,.231,z],[-2.036,.158,z-.13],[-2.077,.11,-5.491],[-2.16,.15,-5.56])
 }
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
 for(let s of [-1,1]){
  box(-.553,1.187,7.63+s*.055,.29,.063,.015,steel)
  for(let x of [-.661,-.432])screw([x,1.187,7.63+s*.063],[0,0,s])
 }
 for(let i=0;i<4;i++){
  const z=7.188+i*.083
  box(-1.436,1.279,z,.047,.081,.081,white)
  wire(black,.005,socket([-1.412,1.281,z],[1,0,0],.013),[-1.286,1.203,z],[-1.342,.992,z+.053],[-1.29,.922,z+.146],[-1.28,.924,7.673+i*.03])
 }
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
 for(let x of [1.096,3.13])for(let z of [5.352,5.664]){
  box(x,.23,z,.064,.113,.07,steel)
  screw([x,.239,z-.035],[0,0,-1])
  rod([x,.979,z],[x,1.012,z],.033,black)
 }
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
 // Plug-in track, caps, cable clips and power drops.
 for(let z of [-3.1,-3.8,-4.5,-5.2,-5.9,-6.6]){
  box(-6.224,.83,z,.042,.14,.68,steel)
  box(-6.2,.841,z,.008,.018,.673,ink)
  for(let j=-3;j<4;j++)screw([-6.198,.873,z+j*.082],[1,0,0],.009)
  for(let j of [-1,1])box(-6.233,.442,z+j*.28,.018,.692,.039,alu)
 }
 for(let [x,z,len] of [[-5.72,-2.53,2.75],[-2.728,-5.982,1.46]]){
  box(x,.014,z,len,.028,.153,steel)
  box(x,.03,z,len,.005,.085,yellow)
  for(let j=.052;j<len-.04;j+=.155)box(x-len/2+j,.034,z,.072,.004,.092,black,.49)
 }
 // Workbench socket index and tray of sockets.
 box(-.992,.973,8.646,.259,.102,.34,ink)
 for(let i=0;i<3;i++)for(let j=0;j<4;j++){
  const x=-1.082+i*.084,z=8.535+j*.072
  rod([x,1.021,z],[x,1.074,z],.022+i*.003,steel)
  rod([x,1.074,z],[x,1.075,z],.014+i*.003,black)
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
 // Terminal rails and cable loop by the side gate, with a small operator keypad.
 box(.22,1.19,-3.786,.146,.428,.263,ink)
 box(.299,1.234,-3.786,.024,.194,.214,black)
 for(let j=0;j<4;j++)for(let k=0;k<3;k++)
  box(.319,1.157+j*.047,-3.85+.061*k,.017,.029,.039,j===3&&k===2?orange:steel)
 wire(black,.01,[.226,1.013,-3.799],[.251,.84,-3.825],[.301,.654,-3.669],[.285,.781,-3.529],[.237,1.059,-3.57],[.225,1.137,-3.415])
 for(let i=0;i<3;i++){
  let z=-3.047+i*.207
  wire([white,blue,black][i],.006,[.619,1.54,z],[.665,1.618,z+.022],[.669,1.655,z+.165],[.672,1.436,z+.212],[.601,1.218,z+.199])
 }
 // Cable from the ceiling drop to the camera head.
 wire(black,.007,[-3.58,3.476,-3.632],[-3.568,3.043,-3.633],[-3.55,2.71,-3.618],[-3.416,2.59,-3.622],[-3.453,2.482,-3.629],[-3.524,2.537,-3.629])
 // Additional fittings in the photographs, grouped by work area.
 // Belt drive housing, fan hub, bearing rings and the segmented return.
 for(let i=0;i<16;i++){
  const a=i*Math.PI/8
  let x=-3.645+.177*Math.sin(a),z=-5.69+.177*Math.cos(a)
  rod([x,.18,z],[x,.49,z],.008,black)
  if(i%2===0)screw([x,.636,z])
 }
 for(let y of [.137,.512,.559])rod([-3.645,y,-5.69],[-3.645,y+.022,-5.69],.186,steel)
 box(-3.645,.404,-5.487,.178,.179,.091,ink)
 for(let i=0;i<4;i++)box(-3.645,.348+i*.036,-5.436,.138,.012,.017,steel)
 wire(black,.014,[-3.58,.367,-5.473],[-3.452,.27,-5.427],[-3.407,.146,-5.55],[-3.224,.148,-5.515],[-3.09,.411,-5.102])
 for(let x of [-3.274,-2.866]){
  for(let j=0;j<13;j++){
   const z=-5.661+j*.241
   box(x,.816,z,.019,.074,.039,steel)
   screw([x+(x< -3.07?-.01:.01),.819,z],[x< -3.07?-1:1,0,0],.008)
  }
  box(x,.77,-4.19,.019,.024,2.986,steel)
 }
 for(let i=0;i<6;i++){
  let z=-5.67+.62*i
  for(let s of [-1,1]){
   const v=z+.035*s
   box(-3.062,.647,v,.218,.024,.039,steel)
   rod([-3.151,.653,v],[-3.151,.762,v],.014,black)
  }
  box(-3.062,.688,z,.106,.065,.036,black)
  rod([-3.126,.694,z],[-3.115,.694,z],.017,orange)
 }
 // Robot track, carrier links and reducer.
 for(let i=0;i<16;i++){
  const z=-5.59+i*.078
  screw([-2.091,.133,z],[1,0,0],.013)
  box(-2.14,.177,z,.076,.014,.014,steel)
 }
 for(let x of [-2.638,-2.242]){
  box(x,.179,-4.98,.024,.013,1.744,alu)
  for(let z of [-5.782,-5.68,-5.578,-4.356,-4.254,-4.152])screw([x,.186,z])
 }
 for(let j=0;j<14;j++){
  const a=j*.449
  screw([-2.44+Math.cos(a)*.306,.37,-4.995+Math.sin(a)*.306],up.toArray(),.011)
 }
 wire(black,.017,[-2.22,.435,-4.971],[-2.117,.395,-4.914],[-2.081,.297,-4.827],[-2.087,.233,-4.74],[-2.142,.171,-4.664])
 // Workbench window gaskets and sliding centre stile.
 for(let z of [6.851,8.079,9.292]){
  box(-1.526,1.746,z,.039,1.192,.024,black)
  box(-1.502,1.746,z,.014,1.192,.012,steel)
 }
 for(let y of [1.167,2.319])box(-1.518,y,8.07,.041,.021,2.51,black)
 for(let x of [3.74,5.05,6.301])box(x,1.794,5.967,.022,1.239,.026,black)
 for(let y of [1.184,2.397])box(5.02,y,5.968,2.591,.016,.036,steel)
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
 for(let i=0;i<3;i++)bin(-1.094,.902,7.169+.21*i,.27,.187,[red,blue,orange][i])
 for(let i=0;i<3;i++){
  const z=7.17+i*.254
  rod([-1.259,1.2,z],[-1.247,1.406,z+.04],.033,black)
  box(-1.258,1.418,z,.106,.102,.193,i===1?yellow:red)
  box(-1.259,1.201,z,.115,.062,.143,black)
  rod([-1.258,1.416,z+.089],[-1.258,1.416,z+.149],.032,steel)
 }
 for(let i=0;i<6;i++){
  let z=9.041+i*.046
  box(-.481,.916,z,.157,.027,.022,steel)
  rod([-.55,.93,z],[-.55,.957,z],.015,black)
 }
 box(-1.167,1.174,7.432,.258,.029,.816,steel)
 for(let z of [7.04,7.825])box(-1.292,1.034,z,.019,.264,.022,steel)
 for(let j=0;j<4;j++){
  const z=6.968+j*.137
  rod([-.418,.903,z],[-.418,.918,z],.051,ink)
  rod([-.418,.918,z],[-.418,.926,z],.034,steel)
 }
 // Electronics benches: test boards, pins, leads and small instrument cases.
 function boardAt(x,h,z){
  box(x,h+.009,z,.153,.014,.107,teal)
  box(x,h+.024,z,.054,.014,.047,black)
  for(let s of [-1,1])for(let j=0;j<10;j++)box(x-.059+j*.013,h+.024,z+.042*s,.005,.021,.006,steel)
  box(x+.068,h+.032,z,.026,.028,.032,alu)
 }
 boardAt(9.118,.781,-2.893)
 bin(9.503,.78,-2.982,.192,.227,blue)

 for(let i=0;i<3;i++){
  const z=-2.788+i*.083
  wire([red,blue,black][i],.003,[9.166,.795,-2.903],[9.216,.862,z],[9.011,.85,z+.09],[8.957,.807,z+.204],[9.12,.844,-2.449])
 }
 box(9.522,.855,-1.366,.42,.151,.318,steel)
 box(9.306,.862,-1.366,.019,.123,.292,ink)
 for(let i=0;i<4;i++)rod([9.302,.867,-1.468+i*.067],[9.266,.867,-1.468+i*.067],.018,i===1?red:white)
 for(let [x,h,z] of [[8.894,.78,-.917],[3.478,.78,-2.262]]){
  for(let j=0;j<3;j++)box(x+j*.009,h+.003+j*.002,z,.168,.002,.217,j===2?white:alu,.09*j)
  for(let j=0;j<5;j++)box(x+.021,h+.009,z-.078+j*.017,.091,.001,.003,steel,.18)
  rod([x-.071,h+.015,z+.052],[x+.088,h+.015,z+.094],.005,blue)
 }
 box(-1.737,1.011,-2.219,.064,.038,.104,black)
 buildAreas(wire)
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










