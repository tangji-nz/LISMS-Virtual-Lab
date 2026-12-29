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
  const t=new T.TextureLoader().load(name==='Terrazzo001'&&kind==='Color'?captured.floor:surfaceImages[name+kind])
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
 const ground=new T.Mesh(new T.PlaneGeometry(17,15),surface('Terrazzo001',[19,17],0xf4f2ef,.023,.03,.34))
 ground.material.color.multiplyScalar(1.06);ground.receiveShadow=true;ground.rotation.x=-Math.PI/2;ground.position.set(3.55,0,.13);scene.add(ground)
 const metal=surface('Metal032',[.92,.92],0xffffff,.074,.54,.22)
 metal.color.multiplyScalar(1.55)
 const plaster=surface('Plaster001',[.54,.54],0xfffcf8,.12)
 plaster.color.multiplyScalar(1.18)
 const timber=surface('Wood049',[.79,.82],0xffffff,.25,0,.39)
 timber.color.multiplyScalar(1.7)
 return {plaster,timber,metal,cloth:surface('Fabric030',[1.7,1.7],0x7b8086,.64),ceiling:surface('Plaster001',[.95,.95],0xfffdfb,.13)}
}
function pane(x,y,z,w,h,d){
 const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:0xbcb49d,opacity:.45,transparent:true,depthWrite:false,roughness:.075,metalness:.87,envMapIntensity:1.55}))
 m.position.set(x,y,z);m.userData.observation=Math.min(w,d)<.06;scene.add(m)
}
function officeChair(x,z,yaw=0){
 const loc=(a,b)=>[x+a*Math.cos(yaw)+b*Math.sin(yaw),z+b*Math.cos(yaw)-a*Math.sin(yaw)]
 function item(a,y,b,w,h,d,c){
  let [u,v]=loc(a,b);box(u,y,v,w,h,d,c,yaw)
 }
 block(x,z,.58,.62);shadow(x,z,1.45,1.43)
 cushion(x,.475,z,yaw,false)
 const [bx,bz]=loc(0,.283)
 cushion(bx,.824,bz,yaw,true)
 item(0,.401,0,.396,.054,.379,ink)
 item(0,.611,.259,.073,.431,.045,ink)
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
 else part(0,.407,.025,.7,.394,.006,0x202125)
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
 workshopFrame('tech',null,()=>{
 bench(-7.94,6.93,3.27,1.04,true)
 pc(-8.74,6.77,.78,.12,true);pc(-7.89,6.77,.78,-.17)
 officeChair(-8.44,7.91,.16)
 for(let j=0;j<6;j++)tote(-7.39+.328*(j%3),.78+.17*Math.floor(j/3),7.17,.29,.364,j%2?steel:blue)
 for(let i=0;i<3;i++){
  const x=-9.45+i*.737
  box(x,1.06,9.49,.724,2.12,.66,0xecebe1);block(x,9.49,.724,.66)
  box(x+.25,1.08,9.14,.034,.195,.054,ink);box(x,1.756,9.155,.233,.089,.014,white);tote(x,2.127,9.45,.632,.55,steel)
 }
 })
 workshopFrame('shelf',null,()=>{
 for(let z of [6.69,7.22]){box(-5.63,.424,z,.57,.827,.51,yellow);block(-5.63,z,.57,.51);box(-5.33,.67,z,.045,.101,.075,ink)}
 box(-5.64,.86,6.955,.609,.056,1.061,ink)
 })
 workshopFrame('dm',null,()=>{
 bench(-2.24,7.89,1.16,3.64,false,.845)
 })
 // Opposite side of the same wall, workshop bench and vice.
 workshopFrame('bench',null,()=>{
 bench(-.858,8.05,1.17,3.68,true,.902)
 for(let i=0;i<3;i++){
  let z=6.86+i*1.157
  box(-.86,.448,z,1.01,.746,1.089,ink)
 }
 workshopFrame('vise',null,()=>{
 box(-.55,.966,7.63,.42,.102,.598,blue)
 for(let z of [7.46,7.81]){box(-.537,1.089,z,.315,.204,.114,blue);box(-.535,1.194,z,.314,.03,.125,steel)}
 rod([-.534,1.043,7.2],[-.534,1.043,7.96],.04,steel)
 rod([-.534,.871,7.222],[-.534,1.244,7.222],.019,steel)

 })

 })

}

function buildAnalytics(){
 workshopFrame('island',null,()=>{
 for(let z of [-3.55,-2.57]){
  const other=z< -3
  bench(3.13,z-(other?.089:0),2.384,other?1.128:.95,false)
  for(let i of [-1,1]){
   if(!other)pc(3.13+i*.524,z-.21,.78,0,false)
   officeChair(3.13+i*(other?.403:.624),z+(other?-.882:.831),(other?Math.PI:0)+i*.163)
  }
 }


 })
 workshopFrame('east',null,()=>{
 for(let z of [-3.31,-.23]){
  bench(9.26,z,1.05,2.649)
  for(let u of [-.52,.52])if(z> -2||u<0)pc(9.46,z+u+(z> -2?.312:0),.78,-Math.PI/2)
  officeChair(8.355,z+.176,-Math.PI/2+.11)
 }
 box(9.238,.801,-2.394,.87,.04,.084,steel)
 })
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
 workshopFrame('tech',null,()=>{
 // Tools and storage visible through the technician's office door.
 light(-7.596,6.684,.78);light(-9.32,7.06,.78)
 tools(-7.925,.78,7.147);spool(-7.147,.78,6.654,.113,orange)
 for(let i=0;i<3;i++){
  box(-9.8,1.23+.433*i,7.468,.363,.056,2.238,'timber')
  for(let j=0;j<4;j++)tote(-9.791,1.265+.433*i,6.732+j*.47,.293,.417,[teal,steel,blue,white][j])
 }
 block(-9.788,7.468,.34,2.238)
 for(let z of [6.537,8.38])box(-9.896,1.67,z,.065,1.49,.066,ink)
 })
 workshopFrame('east',null,()=>{
 // Bench-top test leads and storage, projector wall.
 lead([[9.11,.822,-2.44],[8.86,.81,-2.78],[8.82,.837,-2.23],[9.23,.854,-2.07],[9.21,1.217,-2.43],[9.13,1.21,-2.42]],.013)
 tools(8.819,.781,-3.049);spool(9.114,.781,-1.262,.075,ink)
 for(let j=0;j<4;j++)box(9.161,.79,-.948+j*.145,.085,.014,.096,ink)
 for(let j=0;j<3;j++){
  lead([[9.1,.86,-2.35],[9.08,.963,-2.74-j*.1],[8.89,.819,-2.807-j*.14],[8.79,.793,-2.34-j*.08],[9.12,.833,-2.54]],.007,j?ink:steel)
 }
 box(9.273,.798,-.687,.468,.038,1.174,0xccccca)
 for(let j=0;j<4;j++)box(9.24,.831,-1.106+.161*j,.114,.04,.113,ink)
 })
 workshopFrame('bench',null,()=>{
 // A small electronics tray, drill rack and tool boards.
 for(let j=0;j<3;j++){
  box(-.628,.939,8.85+j*.326,.442,.06,.303,j===0?0xb08766:blue)
  for(let k=0;k<6;k++)box(-.79+k*.061,.978,8.86+j*.326,.034,.031,.173,k%2?steel:ink)
 }
 for(let j=0;j<6;j++){
  const z=6.44+.141*j
  rod([-.282,.945,z],[-.229,.726,z],.012,ink)
  lead([[-.262,.931,z],[-.178,.728,z],[-.229,.47,z+.09],[-.274,.856,z+.143]],.007,j%2?ink:orange)
 }
 // Workshop tools beside the vise.
 tools(-.809,.906,8.444)
 for(let j=0;j<4;j++)spool(-.71,.91,6.552+.172*j,.073,[yellow,blue,teal,orange][j])

 })
 workshopFrame('frontBins',null,()=>{
 for(let i=0;i<3;i++){
  let x=-2.427+i*.374
  for(let j=0;j<3;j++)tote(x,.13+j*.329,.53,.341,.42,yellow)
 }
 for(let j=0;j<3;j++)box(-2.053,.103+j*.329,.53,1.168,.05,.465,steel)
 for(let x of [-2.606,-1.5])for(let z of [.338,.726])box(x,.466,z,.036,.92,.036,steel)
 block(-2.053,.521,1.169,.47)
 for(let x of [-2.606,-1.5])for(let z of [.338,.726])rod([x-.02,.048,z],[x+.02,.048,z],.046,ink)
 for(let j=0;j<3;j++)box(-2.053,.308+j*.329,.32,1.151,.045,.037,steel)
 })
 workshopFrame('kiosk',null,()=>{
 // Yellow mobile units visible beyond the assembly station.
 for(let z of [-2.443,-1.64]){
  box(-.479,.397,z,.548,.72,.673,yellow)
  box(-.479,.787,z,.569,.062,.692,ink)
  for(let y of [.292,.569])box(-.479,y,z+.341,.214,.034,.023,steel)
  for(let x of [-.69,-.27])rod([x-.024,.051,z+.267],[x+.024,.051,z+.267],.051,ink)
  block(-.479,z,.55,.679)
 }
 // Teal station side frame and overhead camera mount.
 box(-.739,1.18,-2.504,.105,2.351,.097,teal)
 for(let j=0;j<5;j++){
  let x=-.924+j*.058
  lead([[-.903+j*.014,1.412,-2.684-j*.069],[x+.025,1.343,-2.574],[x-.025,.99,-2.361],[x-.29,.948,-2.49]],.009,[ink,teal,steel,yellow,ink][j])
 }
 for(let j=0;j<3;j++)lead(Array.from({length:25},(_,i)=>[-.522+.167*Math.cos(i*Math.PI/12),1.65+.202*Math.sin(i*Math.PI/12),-2.34+j*.02]),.009,0xcfc8ae)
 })
}
