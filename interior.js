// Common visual materials. Embedded JPEG pairs also work under file://.
const translatedMaps=[]
function localizedTexture(w,h,paint){
 const map=tex(w,h,(a,W,H)=>paint(a,W,H,false))
 translatedMaps.push(cn=>{
  const a=map.image.getContext('2d')
  a.clearRect(0,0,w,h);paint(a,w,h,cn);map.needsUpdate=true
 })
 return map
}
function surface(name,repeats,color,strength,metalness=0,roughness=.77){
 function load(kind){
  const t=new T.TextureLoader().load(surfaceImages[name+kind])
  if(kind==='Color')t.colorSpace=T.SRGBColorSpace
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(6,renderer.capabilities.getMaxAnisotropy())
  t.repeat.set(...repeats);return t
 }
 const mat=new T.MeshStandardMaterial({color,map:load('Color'),normalMap:load('NormalGL'),normalScale:new T.Vector2(strength,strength),metalness,roughness})
 // Use metres rather than unit-cube UVs so narrow legs and long walls keep their grain.
 mat.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
   #include <uv_vertex>
   #ifdef USE_INSTANCING
    vec3 dim=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    vec2 metric=uv*vec2(abs(normal.x)>.5?dim.z:dim.x,abs(normal.y)>.5?dim.z:dim.y);
    vMapUv=(mapTransform*vec3(metric,1.)).xy;
    vNormalMapUv=(normalMapTransform*vec3(metric,1.)).xy;
   #endif
  `)
 }
 return mat
}
function buildSurfaces(){
 const ground=new T.Mesh(new T.PlaneGeometry(20,18),surface('Terrazzo001',[19,17],0xffffff,.16,0,.54))
 ground.material.color.multiplyScalar(.97);ground.receiveShadow=true;ground.rotation.x=-Math.PI/2;ground.position.z=1;scene.add(ground)
 const metal=surface('Metal032',[.92,.92],0xffffff,.19,.2,.4)
 metal.color.multiplyScalar(1.55)
 const plaster=surface('Plaster001',[.54,.54],0xffffff,.24)
 plaster.color.multiplyScalar(1.18)
 const timber=surface('Wood049',[.79,.82],0xffffff,.41,0,.52)
 timber.color.multiplyScalar(1.7)
 return {plaster,timber,metal,cloth:surface('Fabric030',[1.7,1.7],0xb7c2cf,.64),ceiling:surface('Plaster001',[.95,.95],0xfaf8f3,.32)}
}

// One closed centreline for the slats, edge rails, collision and workpiece carrier.
// The inward bend beside the front ABB and outward sweep at the rear follow 0068/0069.
function buildBelt(){
 const path=new T.CatmullRomCurve3([
  [-4.23,-3.32],[-4.17,-3.58],[-3.84,-3.96],[-3.79,-4.2],[-3.87,-4.47],
  [-4.17,-4.84],[-4.23,-5.16],[-4.23,-5.68],[-4.06,-6.09],[-3.65,-6.26],
  [-3.24,-6.09],[-3.07,-5.68],[-3.07,-5.15],[-3.07,-4.15],[-3.07,-3.13],
  [-3.07,-2.62],[-3.24,-2.21],[-3.65,-2.04],[-4.06,-2.21],[-4.23,-2.62]
 ].map(([x,z])=>new V(x,0,z)),true)
 path.arcLengthDivisions=1400
 const n=Math.ceil(path.getLength()/.042)
 const strip=[],shade=[]
 function edge(t,dx,h){
  t=(t+1)%1
  let p=path.getPointAt(t),d=path.getTangentAt(t)
  return [p.x+d.z*dx,h,p.z-d.x*dx]
 }
 function quad(a,b,c,d,color){
  strip.push(...a,...b,...c,...a,...c,...d)
  let col=new T.Color(color)
  for(let j=0;j<6;j++)shade.push(col.r,col.g,col.b)
 }
 for(let i=0;i<n;i++){
  let l=i/n,r=(i+1)/n,a=(i+.048)/n,b=(i+.952)/n
  quad(edge(l,-.197,.868),edge(l,.197,.868),edge(r,.197,.868),edge(r,-.197,.868),0x96958e)
  quad(edge(a,-.194,.883),edge(a,.194,.883),edge(b,.194,.883),edge(b,-.194,.883),i%3?0xfff9eb:0xf4efe5)
  for(let side of [-1,1]){
   let u=side*.198
   quad(edge(l,u,.88),edge(r,u,.88),edge(r,u,.758),edge(l,u,.758),0xb9bdc1)
   quad(edge(l,u,.785),edge(r,u,.785),edge(r,u,.766),edge(l,u,.766),0x666f76)
  }
  let p=path.getPointAt(l)
  if(i%3===0)block(p.x,p.z,.346,.346)
  if(i%16===0){
   rod([p.x,0,p.z],[p.x,.798,p.z],.057,steel)
   rod([p.x,.01,p.z],[p.x,.034,p.z],.147,steel)
   shadow(p.x,p.z,1.45,1.45)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(strip,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(shade,3))
 geo.computeVertexNormals()
 scene.add(new T.Mesh(geo,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.54})))
 return function(t){
  let u=(t/39000)%1,d=path.getTangentAt(u)
  pallet.position.copy(path.getPointAt(u));pallet.rotation.y=Math.atan2(d.x,d.z)
 }
}

function pane(x,y,z,w,h,d){
 const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshPhongMaterial({color:0x9dccda,opacity:.135,transparent:true,depthWrite:false,shininess:85}))
 m.position.set(x,y,z);scene.add(m)
}
function officeChair(x,z,yaw=0){
 const loc=(a,b)=>[x+a*Math.cos(yaw)+b*Math.sin(yaw),z+b*Math.cos(yaw)-a*Math.sin(yaw)]
 function item(a,y,b,w,h,d,c){
  let [u,v]=loc(a,b);box(u,y,v,w,h,d,c,yaw)
 }
 block(x,z,.58,.62);shadow(x,z,1.45,1.43)
 item(0,.479,0,.55,.115,.52,'cloth');item(0,.41,0,.48,.04,.47,ink)
 item(0,.76,.256,.086,.62,.049,ink)
 item(0,.924,.277,.52,.481,.089,'cloth')
 for(let s of [-1,1]){item(.278*s,.548,.063,.035,.271,.047,ink);item(.278*s,.676,.01,.054,.038,.336,ink)}
 rod([x,.076,z],[x,.425,z],.05,ink)
 for(let j=0;j<5;j++){
  const [u,v]=loc(.318*Math.sin(j*1.257),.318*Math.cos(j*1.257))
  rod([x,.16,z],[u,.077,v],.021,ink);rod([u-.031,.046,v],[u+.031,.046,v],.047,ink)
 }
}
function pc(x,z,top=.78,angle=0,active=false){
 const c=Math.cos(angle),s=Math.sin(angle)
 function part(u,h,v,w,b,d,color){box(x+c*u+s*v,top+h,z-s*u+c*v,w,b,d,color,angle)}
 part(0,.026,0,.32,.025,.21,ink);part(0,.203,0,.042,.384,.045,steel)
 part(0,.406,0,.745,.441,.046,ink)
 if(active)plane(x+s*.024,top+.408,z+c*.024,.706,.392,screen,angle)
 else part(0,.407,.025,.7,.394,.006,0x171c20)
 part(0,.018,.305,.417,.027,.153,ink)
 for(let i=0;i<5;i++)part(0,.034,.257+i*.023,.399,.006,.014,0x44494d)
 part(.292,.022,.302,.064,.04,.101,ink)
}
function bench(x,z,w,d,wood=false,h=.78){
 block(x,z,w,d);shadow(x,z,w+1,d+1)
 box(x,h-.032,z,w,.064,d,wood?'timber':0xf9f6ed)
 for(let i of [-1,1])for(let j of [-1,1])box(x+i*(w/2-.078),h/2,z+j*(d/2-.074),.056,h,.056,ink)
}
function tote(x,y,z,w,d,color){
 box(x,y+.075,z,w,.15,d,color)
 box(x,y+.155,z,w+.012,.019,d+.01,0xc8d0ce)
 box(x,y+.083,z+d/2,.147,.06,.007,white)
}
function buildRooms(){
 // Entrance left, room seen through the glazing in 0058. Leave the door slid open.
 wall(-8.6,5.54,2.8,.14);wall(-6.158,5.54,.296,.14)
 for(let [h,height] of [[.58,1.16],[2.997,1.107]])box(-6.747,h,5.54,.916,height,.14,'plaster')
 for(let h of [1.16,2.44])box(-6.747,h,5.54,1.014,.069,.18,ink)
 for(let x of [-7.226,-6.279])box(x,1.8,5.54,.069,1.31,.18,ink)
 block(-6.747,5.54,.979,.16);pane(-6.747,1.8,5.54,.914,1.25,.038)
 wall(-6.01,5.691,.14,.302);wall(-6.01,9.77,.14,.46)
 for(const z of [5.84,8.16,9.53]){
  box(-6.01,1.31,z,.131,2.62,.094,ink);block(-6.01,z,.13,.094)
 }
 box(-6.01,2.61,7.686,.127,.12,3.78,ink)
 box(-6.01,3.11,7.686,.14,.9,3.78,'plaster')
 pane(-6.01,1.31,7,.033,2.49,2.32)
 block(-6.01,7,.083,2.32);box(-6.01,.091,7,.112,.179,2.32,ink)
 // Open black framed glass door against the inner side of the entrance.
 pane(-6.544,1.28,9.52,1.3,2.46,.044)
 for(let x of [-7.16,-5.93])box(x,1.28,9.52,.071,2.55,.076,ink)
 for(let h of [.06,2.53])box(-6.55,h,9.52,1.31,.081,.076,ink)
 box(-7,1.13,9.46,.22,.036,.05,steel);block(-6.54,9.52,1.3,.07)
 bench(-7.94,6.93,3.27,1.04,true)
 pc(-8.74,6.77,.78,.12,true);pc(-7.89,6.77,.78,-.17)
 officeChair(-8.44,7.91,.16)
 for(let j=0;j<6;j++)tote(-7.39+.328*(j%3),.78+.17*Math.floor(j/3),7.17,.29,.364,j%2?steel:blue)
 for(let i=0;i<3;i++){
  const x=-9.45+i*.737
  box(x,1.06,9.49,.724,2.12,.66,0xecebe1);block(x,9.49,.724,.66)
  box(x+.25,1.08,9.14,.034,.195,.054,ink);box(x,1.756,9.155,.233,.089,.014,white);tote(x,2.127,9.45,.632,.55,steel)
 }
 for(let z of [6.69,7.22]){box(-5.63,.424,z,.57,.827,.51,yellow);block(-5.63,z,.57,.51);box(-5.33,.67,z,.045,.101,.075,ink)}
 box(-5.64,.86,6.955,.609,.056,1.061,ink)
 // One shared partition. Four wall sections frame a real sightline through the workshop window.
 const wx=-1.56
 wall(wx,6.39,.147,.78);wall(wx,9.68,.147,.64)
 for(let [h,height] of [[.56,1.12],[2.961,1.178]])box(wx,h,8.07,.147,height,2.58,'plaster')
 block(wx,8.07,.147,2.58)
 for(let h of [1.12,2.37])box(wx,h,8.07,.181,.082,2.68,ink)
 for(let z of [6.79,9.35])box(wx,1.747,z,.18,1.324,.084,ink)
 pane(wx,1.746,8.07,.04,1.205,2.51)
 // The workshop has one observation wall facing the open AI floor (0027/0071/0072).
 wall(1.054,6,5.228,.15);wall(6.836,6,.928,.15);wall(9.6,6,.8,.15)
 for(let [h,height] of [[.57,1.14],[2.995,1.11]])box(5.02,h,6,2.704,height,.15,'plaster')
 for(let h of [1.14,2.44])box(5.02,h,6,2.753,.069,.182,ink)
 for(let x of [3.68,6.36])box(x,1.79,6,.067,1.35,.18,ink)
 pane(5.02,1.79,6,2.61,1.27,.038);block(5.02,6,2.704,.15)
 box(5.02,1.275,5.95,2.603,.117,.016,blue)
 // DM Light, three displays, black enclosure and yellow drawer units.
 bench(-2.148,7.89,.984,3.64,false,.845)
 for(let j=0;j<3;j++){
  const z=6.55+j*.763
  pc(-2.019,z,.845,-Math.PI/2,j===0)
  if(j===2)plane(-2.052,1.254,z,.697,.385,daylight,-Math.PI/2)
  if(j===1)continue
  box(-2.076,.397,z,.79,.776,.711,ink)
  for(let n=0;n<4;n++){
   box(-2.49,.127+n*.179,z,.043,.163,.67,yellow)
   box(-2.519,.17+n*.179,z,.025,.02,.204,steel)
  }
 }
 box(-2.06,1.334,9.198,.76,.983,.806,'cloth')
 tote(-2.219,.845,8.584,.536,.481,0xbd8951)
 for(let z of [6.29,6.51,6.73]){
  rod([-2.53,.85,z],[-2.53,1.143,z],.024,ink)
  box(-2.53,1.147,z,.078,.09,.077,teal)
 }
 // Opposite side of the same wall, workshop bench and vice.
 bench(-.858,8.05,1.17,3.68,true,.902)
 for(let i=0;i<3;i++){
  let z=6.86+i*1.157
  box(-.86,.412,z,1.01,.82,1.089,ink)
  for(let j=0;j<5;j++){box(-.335,.112+j*.154,z,.043,.142,1.02,i===1?steel:yellow);box(-.307,.152+j*.154,z,.019,.015,.64,ink)}
  for(let j=0;j<4;j++)box(-1.22,1.04,z-.35+.216*j,.24,.277,.163,[steel,ink,yellow,blue][j])
 }
 box(-.55,.966,8.08,.42,.102,.598,blue)
 for(let z of [7.91,8.26]){box(-.537,1.089,z,.315,.204,.114,blue);box(-.535,1.194,z,.314,.03,.125,steel)}
 rod([-.534,1.043,7.65],[-.534,1.043,8.41],.04,steel)
 rod([-.534,.871,7.672],[-.534,1.244,7.672],.019,steel)
 pc(-.87,8.96,.902,Math.PI/2)
 for(let z of [6.37,9.72])for(let h of [1.32,1.76,2.17]){
  box(-1.297,h,z,.423,.04,.542,ink)
  tote(-1.27,h+.024,z,.287,.415,blue)
 }
 // Collaborative mobile cart seen beneath the display at 0027.
 bench(3.087,4.854,.816,.698,false,.715)
 box(3.087,.343,4.854,.69,.521,.59,white);box(3.087,.375,4.538,.577,.354,.043,ink);box(3.087,.404,4.508,.421,.157,.026,steel)
 for(let i of [-1,1])for(let j of [-1,1])rod([3.087+i*.327,.063,4.854+j*.262],[3.087+i*.268,.063,4.854+j*.262],.062,ink)
 rod([3.087,.72,4.854],[3.087,.93,4.854],.075,steel)
 rod([3.087,.932,4.854],[3.239,1.271,4.854],.054,steel)
 rod([3.239,1.271,4.854],[2.817,1.185,4.854],.05,steel)
 rod([2.817,1.185,4.854],[2.817,.979,4.854],.036,ink)
 for(let [x,y] of [[3.087,.93],[3.237,1.27],[2.817,1.18]])rod([x,y,4.784],[x,y,4.924],.077,0x8eaabd)
}

function buildAnalytics(){
 // Work islands and the row of monitors at the blinds, from 0026/0027/0030.
 for(let x of [2.96,6.39]){
  bench(x,-6.98,2.58,1.15)
  for(let j=-1;j<=1;j++)pc(x+j*.776,-7.11,.78,-j*.23,j===0&&x<4)
  officeChair(x-.18,-5.97,-.19)
  box(x,.44,-7.22,2.2,.069,.055,steel)
  box(x,1.848,-7.705,3.23,2.38,.035,'cloth')
 }
 for(let z of [-3.55,-2.57]){
  const other=z< -3
  bench(3.13,z,2.384,.95,other)
  for(let i of [-1,1]){
   pc(3.13+i*.524,z+(other?.21:-.21),.78,other?Math.PI:0,!other&&i===-1)
   officeChair(3.13+i*.544,z+(other?-.891:.926),(other?Math.PI:0)+i*.144)
  }
 }
 bench(2.493,-.048,1.47,.85,true)
 pc(2.6,-.129,.78,Math.PI)
 for(let i=0;i<4;i++)box(2.058+i*.079,.933,-.08,.074,.299,.252,[white,teal,yellow,steel][i])
 officeChair(3.037,-.924,Math.PI-.26)
 tote(3.196,.791,-3.484,.373,.391,0xcd8e4c)
 bench(6.7,-4.07,2.882,1.06,true)
 pc(6.372,-4.27,.78,0,true);pc(7.16,-4.27)
 officeChair(6.738,-3.119,.18)
 for(let i=0;i<5;i++)box(5.534+i*.069,.964,-4.26,.062,.35,.232,[ink,white,teal,blue,yellow][i])
 for(let x of [8.15,8.93])for(let z of [-7.544,-6.42])box(x,1.072,z,.045,2.15,.045,ink)
 for(let h of [.16,.53,1.07,2.13])box(8.54,h,-6.983,.82,.044,1.158,ink)
 tote(8.54,1.095,-7.12,.677,.7,steel)
 // Projection wall split desks and a compact lab arm.
 for(let z of [-3.31,-.23]){
  bench(9.26,z,1.05,2.649)
  for(let u of [-.52,.52])if(z> -2||u<0)pc(9.46,z+u+(z> -2?.312:0),.78,-Math.PI/2)
  officeChair(8.281,z,-Math.PI/2)
 }
 box(9.238,.801,-2.394,.87,.04,.084,steel)
 rod([9.13,.817,-2.42],[9.13,1.056,-2.42],.078,steel)
 rod([9.13,1.056,-2.42],[9.13,1.246,-2.23],.053,steel)
 rod([9.13,1.246,-2.23],[8.877,1.14,-2.433],.042,steel)
 for(let [h,z] of [[1.056,-2.42],[1.246,-2.23]])rod([9.051,h,z],[9.209,h,z],.067,0x99c6d8)
 // Wall clock and black-framed printer enclosure.
 rod([5.141,2.793,5.907],[5.141,2.793,5.82],.183,ink)
 rod([5.141,2.793,5.82],[5.141,2.793,5.809],.156,white)
 rod([5.141,2.793,5.8],[5.08,2.845,5.8],.009,ink)
 rod([5.141,2.793,5.8],[5.241,2.835,5.8],.008,ink)
 box(2.219,.395,2.232,.863,.79,.813,yellow);block(2.219,2.232,.863,.813)
 for(let y of [.81,1.546])box(2.219,y,2.232,.779,.056,.737,ink)
 for(let x of [1.86,2.575])for(let z of [1.891,2.573])box(x,1.194,z,.058,.725,.058,ink)
 pane(2.219,1.187,2.232,.732,.673,.708)
 box(2.219,1.191,2.576,.751,.681,.028,ink)
 box(1.854,1.192,2.232,.019,.671,.688,0x343940)
 box(2.217,.967,2.204,.576,.046,.57,steel)
 box(2.21,1.386,2.173,.692,.031,.048,steel);box(2.065,1.322,2.173,.141,.129,.158,ink)
 rod([2.245,.84,2.224],[2.245,1.032,2.224],.095,teal)
}

// Small items grouped by workstation. Tubes follow open cables and coiled leads.
function addWorktopDetails(){
 function lead(points,r=.008,c=ink){
  const path=new T.CatmullRomCurve3(points.map(p=>new V(...p)))
  scene.add(new T.Mesh(new T.TubeGeometry(path,24,r,6,false),new T.MeshLambertMaterial({color:c})))
 }
 function spool(x,h,z,r,col){
  rod([x,h,z],[x,h+.018,z],r,ink);rod([x,h+.018,z],[x,h+.127,z],r*.86,col)
  rod([x,h+.127,z],[x,h+.14,z],r,ink)
 }
 function tools(x,h,z){
  for(let j=0;j<4;j++){
   const a=x+.051*j
   rod([a,h+.018,z],[a,h+.018,z+.11],.017,[teal,blue,orange,ink][j])
   rod([a,h+.018,z+.106],[a,h+.018,z+.245],.005,steel)
  }
 }
 function light(x,z,y){
  box(x,y,z,.136,.032,.142,ink)
  rod([x,y,z],[x-.087,y+.36,z],.015,steel)
  rod([x-.087,y+.36,z],[x+.155,y+.554,z],.014,ink)
  box(x+.174,y+.547,z,.175,.052,.116,white)
 }
 // Tools and storage visible through the technician's office door.
 light(-7.596,6.684,.78);light(-9.32,7.06,.78)
 tools(-7.925,.78,7.147);spool(-7.147,.78,6.654,.113,orange)
 for(let i=0;i<3;i++){
  box(-9.8,1.23+.433*i,7.468,.363,.056,2.238,'timber')
  for(let j=0;j<4;j++)tote(-9.791,1.265+.433*i,6.732+j*.47,.293,.417,[teal,steel,blue,white][j])
 }
 block(-9.788,7.468,.34,2.238)
 for(let z of [6.537,8.38])box(-9.896,1.67,z,.065,1.49,.066,ink)
 // Bench-top test leads and storage, projector wall.
 lead([[9.11,.822,-2.44],[8.86,.81,-2.78],[8.82,.837,-2.23],[9.23,.854,-2.07],[9.31,1.22,-2.29],[9.13,1.26,-2.24]],.013)
 tools(8.819,.781,-3.049);spool(9.114,.781,-1.262,.075,ink)
 for(let j=0;j<4;j++)box(9.161,.79,-.948+j*.145,.085,.014,.096,ink)
 for(let j=0;j<3;j++){
  lead([[9.1,.86,-2.35],[9.08,.963,-2.74-j*.1],[8.89,.819,-2.807-j*.14],[8.79,.793,-2.34-j*.08],[9.12,.833,-2.54]],.007,j?ink:steel)
 }
 box(9.273,.798,-.687,.468,.038,1.174,0xccccca)
 for(let j=0;j<4;j++)box(9.24,.831,-1.106+.161*j,.114,.04,.113,ink)
 // Monitoring station.
 for(let i=0;i<3;i++){
  let z=6.5+.761*i
  lead([[-2.26,.87,z-.199],[-2.1,.88,z-.183],[-1.729,.872,z-.264],[-1.79,1.237,z],[-2.015,1.209,z]])
 }
 box(-2.117,1.076,8.563,.43,.38,.476,0xb28656)
 box(-2.117,1.28,8.563,.449,.042,.495,0xcfaa81)
 box(-2.338,1.135,8.563,.012,.086,.212,white)
 // A small electronics tray, drill rack and tool boards.
 for(let j=0;j<3;j++){
  box(-.628,.939,8.85+j*.326,.442,.06,.303,j===0?0xb08766:blue)
  for(let k=0;k<6;k++)box(-.79+k*.061,.978,8.86+j*.326,.034,.031,.173,k%2?steel:ink)
  const z=9.51+.105*j
  box(-1.047,1.628,z,.172,.089,.095,yellow)
  rod([-.976,1.62,z],[-.92,1.482,z],.038,ink)
 }
 for(let j=0;j<6;j++){
  const z=6.44+.141*j
  rod([-.282,.945,z],[-.229,.726,z],.012,ink)
  lead([[-.262,.931,z],[-.178,.728,z],[-.229,.47,z+.09],[-.274,.856,z+.143]],.007,j%2?ink:orange)
 }
 // Workshop tools beside the vise.
 tools(-.809,.906,8.444);tools(-.592,.906,7.286)
 for(let j=0;j<4;j++)spool(-.71,.91,6.552+.172*j,.073,[yellow,blue,teal,orange][j])
 for(let j=0;j<6;j++){
   const z=6.226+j*.083
   rod([-1.083,1.527,z],[-1.083,1.773,z],.024,[orange,blue,ink][j%3])
   rod([-1.083,1.773,z],[-1.083,1.851,z],.007,steel)
 }
 box(-1.095,1.603,6.433,.093,.066,.542,ink)
 for(let z of [6.38,9.723])for(let j=0;j<2;j++)box(-1.461,1.628,z-.179+j*.361,.076,1.52,.055,steel)

 for(let i=0;i<4;i++){
  const z=6.628+i*.192
  box(-2.417,.877,z,.138,.04,.123,[blue,teal,ink,steel][i])
 }
 // Controls, display cables, supply bins, shelves and the corridor trolley.
 for(let i=0;i<3;i++){
  let x=-2.427+i*.374
  for(let j=0;j<3;j++)tote(x,.13+j*.329,.53,.341,.42,yellow)
 }
 for(let j=0;j<3;j++)box(-2.053,.103+j*.329,.53,1.168,.05,.465,steel)
 for(let x of [-2.606,-1.5])for(let z of [.338,.726])box(x,.466,z,.036,.92,.036,steel)
 block(-2.053,.521,1.169,.47)
 for(let x of [-2.606,-1.5])for(let z of [.338,.726])rod([x-.02,.048,z],[x+.02,.048,z],.046,ink)
 for(let j=0;j<3;j++)box(-2.053,.308+j*.329,.32,1.151,.045,.037,steel)
 // Yellow mobile units visible beyond the assembly station.
 for(let z of [-2.443,-1.64]){
  box(-.479,.397,z,.548,.72,.673,yellow)
  box(-.479,.787,z,.569,.062,.692,ink)
  for(let y of [.292,.569])box(-.479,y,z+.341,.214,.034,.023,steel)
  for(let x of [-.69,-.27])rod([x-.024,.051,z+.267],[x+.024,.051,z+.267],.051,ink)
  block(-.479,z,.55,.679)
 }
 for(let x of [1.096,3.13]){
  rod([x,.14,5.352],[x,1,5.352],.024,steel)
  rod([x,.14,5.664],[x,1,5.664],.024,steel)
  for(let z of [5.352,5.664])rod([x-.021,.077,z],[x+.021,.077,z],.073,ink)
 }
 box(2.11,.196,5.49,2.157,.043,.385,steel)
 rod([1.096,1.035,5.661],[3.13,1.035,5.661],.027,steel)
 // Teal station side frame and overhead camera mount.
 box(-.739,1.18,-2.504,.105,2.351,.097,teal)
 box(-.778,1.673,-2.521,.393,.344,.137,white)
 box(-.778,1.675,-2.432,.294,.251,.044,steel)
 for(let j=0;j<5;j++){
  let x=-.924+j*.058
  lead([[x,1.54,-2.475],[x+.025,1.343,-2.424],[x-.025,.99,-2.361],[x-.29,.948,-2.49]],.009,[ink,teal,steel,yellow,ink][j])
 }
 for(let j=0;j<3;j++)lead(Array.from({length:25},(_,i)=>[-.522+.167*Math.cos(i*Math.PI/12),1.65+.202*Math.sin(i*Math.PI/12),-2.34+j*.02]),.009,0xcfc8ae)
 rod([-3.602,3.5,-3.628],[-3.602,2.577,-3.628],.018,steel)
 box(-3.6,2.559,-3.627,.197,.109,.11,ink)
 rod([-3.622,2.535,-3.623],[-3.622,2.435,-3.623],.042,ink)
}

