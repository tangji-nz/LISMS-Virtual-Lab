// Plan based on common verticals, the ceiling grid and triangulated points.
// 01 is the origin, and the entrance looks up the negative Z axis.
function facade(id,x,y,z,w,h,ry=0){
 const m=new T.TextureLoader().load(captured[id])
 m.colorSpace=T.SRGBColorSpace;m.anisotropy=6
 return plane(x,y,z,w,h,m,ry)
}
function zoneLabel(code,en,zh,x,y,z,ry=0,w=.93,h=.154,wall=false){
 const m=localizedTexture(1024,Math.round(1024*h/w),(g,W,H,cn)=>{
  g.fillStyle='#102e42';g.fillRect(0,0,W,H)
  g.fillStyle='#008983';g.fillRect(0,0,H*1.12,H)
  g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle'
  g.font='bold '+Math.floor(H*.43)+'px Arial';g.fillText(code,H*.54,H*.52)
  g.font='600 '+Math.floor(H*.463)+'px Arial';g.fillText(cn?zh:en,(W+H*1.1)/2,H*.515,W-H*1.62)
 })
 box(x,y,z,w+.006,h+.006,.023,0x152b37,ry)
 for(let f of (wall?[1]:[-1,1]))plane(x+.0125*f*Math.sin(ry),y,z+.0125*f*Math.cos(ry),w,h,m,ry+(f<0?Math.PI:0))
 if(!wall)for(let f of [-.378,.378]){
  let X=x+f*w*Math.cos(ry),Z=z-f*w*Math.sin(ry)
  rod([X,y+h/2,Z],[X,z>3.35?2.73:H,Z],.003,0x353531)
 }
}
function overhead(){
 const W=0xe9e8e5,join=0xc8c7c4
 function ceiling(x0,x1,z0,z1,h,phase,zphase,dx=.61,dz=1.22){
  const x=(x0+x1)/2,z=(z0+z1)/2
  box(x,h+.05,z,x1-x0,.10,z1-z0,'ceiling')
  for(let u=phase;u<=x1;u+=dx)if(u>x0)box(u,h-.003,z,.014,.008,z1-z0,join)
  for(let v=zphase;v<=z1;v+=dz)if(v>z0)box(x,h-.003,v,x1-x0,.008,.013,join)
 }
 ceiling(-2.04,10.88,-6.55,3.355,H,-2.04,-6.11)
 ceiling(-4.43,10.89,3.355,6.971,2.743,-4.412,-6.11,.6,.6)
 box(4.46,2.919,3.369,12.83,.358,.063,'plaster')
 function light(x,h,z,width=.143,len=1.17){
  box(x,h-.009,z,width+.041,.022,len+.035,W)
  box(x,h-.019,z,width+.009,.01,len+.003,0xdedbd4)
  box(x,h-.024,z,width,.004,len,'light')
  for(let f of [-1,1])box(x+f*(width/2+.006),h-.021,z,.007,.013,len+.016,steel)
 }
 for(let x of [-1.222,.57,3.006,5.445,7.607,9.771])
  for(let z of [-5.487,-3.05,-.59,1.854])light(x+(x===.57&&z<-1?.3:0),H,z)
 for(let x of [-3,-.12,2.065,4.5,6.90,9.28])for(let z of [4.362,6.166])for(let f of [-1,1])light(x+.14*f,2.743,z,.137,.558)
 function vent(x,y,z){
  rod([x,y-.004,z],[x,y-.016,z],.266,0xd6d5ce)
  rod([x,y-.016,z],[x,y-.02,z],.251,0x635f5a)
  for(let j=0;j<29;j++){let a=j*Math.PI*2/29;box(x+.166*Math.sin(a),y-.029,z+.166*Math.cos(a),.015,.029,.163,0xf0eee8,a+.29)}
  rod([x,y-.019,z],[x,y-.048,z],.112,W)
 }
 for(let [x,z] of [[.732,-4.59],[3.79,-3.986],[8.06,-3.963],[.732,.312],[3.79,.313],[8.06,.313]])vent(x,H,z)
 for(let x of [.66,7.19])vent(x,2.743,5.25)
 for(let [x,z,h] of [[-.483,-3.366,H],[3.181,2.762,H],[8.06,2.762,H],[.045,4.975,2.743],[8.998,6.161,2.743]]){
  box(x,h-.012,z,.544,.02,.544,0x656363)
  for(let j=-8;j<=8;j++){
   box(x+j*.031,h-.031,z,.006,.027,.54,join)
   box(x,h-.031,z+j*.031,.54,.027,.006,join)
  }
 }
 for(let [x,z] of [[.13,-1.462],[2.77,-5.05],[5.177,.11],[1.656,-2.301],[7.124,1.338]]){
  rod([x,H,z],[x,H-.048,z],.069,W);rod([x,H-.046,z],[x+.011,H-.064,z],.04,ink)
 }
 // Suspended cable baskets and the projector.
 for(let x of [6.957,10.594]){
  for(let f of [-1,1]){
   box(x+.081*f,H-.237,-2.52,.014,.055,7.495,steel)
   rod([x+.032*f,H-.259,-6.202],[x+.032*f,H-.259,1.16],.011,f<0?ink:steel)
  }
  for(let j=0;j<88;j++)box(x,H-.266,-6.22+.085*j,.17,.01,.01,steel)
  for(let j=0;j<4;j++)rod([x,H,-5.714+2.24*j],[x,H-.264,-5.714+2.24*j],.008,steel)
 }
 box(5.838,2.652,-2.552,.373,.154,.482,W)
 box(5.836,2.735,-2.552,.365,.014,.465,0xd7d8d3)
 rod([5.836,2.736,-2.552],[5.836,H,-2.552],.038,steel)
 box(5.836,2.76,-2.552,.223,.028,.203,0x8b9395)
 for(let j=0;j<21;j++)box(5.691+.014*j,2.651,-2.308,.006,.084,.006,0x525354)
 for(let [x,s,c] of [[6.025,.062,steel],[6.044,.051,ink],[6.052,.039,0x2f3d4c],[6.055,.027,0x1c2230]])rod([x-.018,2.651,-2.564],[x,2.651,-2.564],s,c)
}
function architecture(){
 const E=10.82,N=-6.46,S=6.911
 function wx(x,z,w,y1,y2){box(x,(y1+y2)/2,z,w,y2-y1,.135,'plaster')}
 function wz(x,z,d,y1,y2){box(x,(y1+y2)/2,z,.135,y2-y1,d,'plaster')}
 function across(x0,x1,z,h=H){
  const x=(x1+x0)/2,w=x1-x0
  wx(x,z,w,0,h);box(x,.072,z,w,.144,.153,0x98928a);block(x,z,w,.137)
 }
 function along(x,z0,z1,h=H){
  const z=(z1+z0)/2,d=z1-z0
  wz(x,z,d,0,h);box(x,.072,z,.153,.144,d,0x98928a);block(x,z,.136,d)
 }
 function windowFrame(x,z,w,b,t,h,side=false){
  const wall=side?wz:wx
  wall(x,z,w,0,b);wall(x,z,w,t,h)
  function bar(y,u,a,d){box(x+(side?0:u),y,z+(side?u:0),side?.168:a,d,side?a:.168,ink)}
  for(let y of [b,t])bar(y,0,w+.042,.058)
  for(let u of [-1,1])bar((t+b)/2,u*w/2,.056,t-b)
  bar(.073,0,w,.144)
  pane(x,(t+b)/2,z,side?.018:w-.05,t-b-.043,side?w-.05:.018)
  block(x,z,side?.14:w,side?w:.14)
 }
 across(-2.03,10.88,N)
 along(-2.014,N,3.335);along(10.884,N,6.933)
 overhead()
 // Roller blinds flank a clear pane. Keep the structural steel brace in front.
 for(let [x,w,lo] of [[-1.798,.266,.185],[-1.016,1.287,2.593],[.349,1.414,.185],[2.092,.984,.19],[4.282,1.129,.196],[6.878,1.812,.202],[8.967,1.525,.19],[10.343,.883,.196]]){
  let z=-6.212
  box(x,1.549,z,w,2.84,.061,0x484a4e)
  box(x,(lo+2.987)/2,z+.047,w-.02,2.987-lo,.023,'blind')
  box(x,lo,z+.054,w,.022,.023,0x929393)
  rod([x-w*.5+.004,2.931,z+.087],[x+w*.5-.004,2.931,z+.087],.041,0x828486)
 }
 for(let [x,w] of [[-1.015,1.256],[1.405,.764],[3.111,1.014],[5.413,1.216],[7.973,.467],[9.768,.389]]){
  box(x,1.48,-6.276,w+.074,2.731,.031,0x76808a)
  box(x,1.478,-6.238,w,2.64,.019,'sky')
  if(x<0){
   box(x,1.587,-6.171,w,2.185,.018,'sky')
   const city=facade('court',x,1.821,-6.147,w-.033,1.407)
   city.material.color.setRGB(1.028,1.063,1.103)
   city.material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    diffuseColor.rgb+=vec3(.009,.014,.021)+vec3(.037,.042,.063)*(1.-vMapUv.y);
   `)}
   facade('yard',x,.822,-6.148,w-.033,.601)
   // Recess lower frame and transom.
   box(x,2.362,-6.124,w,.059,.091,steel)
   box(x,.48,-6.129,w,.067,.126,white)
  }else facade('city',x,1.559,-6.187,w,2.325)
  for(let s of [-1,1])box(x+s*w/2,1.488,-6.132,.046,2.709,.104,0x9da3a8)
 }
 box(4.462,.126,-6.145,12.68,.251,.462,0xe8e7e2)
 block(4.462,-6.236,12.8,.547)
 const beam=new T.Quaternion().setFromAxisAngle(new V(0,0,1),.422)
 batch(cube,0xf4f1eb,.787,1.794,-5.993,5.91,.292,.21,beam)
 for(let h of [-.134,.134])batch(cube,0xe8e6e0,.787,1.794+h,-5.986,5.89,.022,.242,beam)
 for(let x of [.976,3.613,6.267]){
  box(x,1.534,-5.912,.109,3.068,.106,white)
  block(x,-5.912,.105,.161)
  box(x,1.483,-5.842,.091,.155,.044,yellow)
  rod([x,1.488,-5.83],[x,1.488,-5.775],.027,0xb02014)
 }
 // Storage is a door on the west wall. The aisle remains open across the front.
 box(-1.929,1.145,2.373,.066,2.29,1.503,ink)
 for(let [z,d] of [[1.944,.563],[2.652,.838]]){
  box(-1.886,1.112,z,.035,2.213,d,0x302e2e)
  box(-1.865,.123,z,.019,.228,d,0x8a8b8b)
 }
 box(-1.86,2.128,2.33,.035,.046,.336,steel)
 box(-1.839,1.131,2.281,.054,.332,.065,steel)
 box(-1.858,1.321,2.026,.022,.067,.303,white)
 // Glass office, real opening and the short wall with extinguishers.
 along(-4.37,3.36,S,2.744)
 across(-4.398,-1.891,3.353,2.745)
 windowFrame(-1.454,3.353,.874,1.07,2.201,2.745)
 across(-1.016,-.353,3.353,2.745)
 along(-.409,3.34,3.604,2.746);along(-.409,6.538,6.92,2.745)
 for(let z of [3.57,5.408,6.514]){box(-.405,1.185,z,.104,2.37,.069,ink);block(-.405,z,.104,.067)}
 box(-.401,2.37,5.04,.106,.09,3.019,ink)
 wz(-.41,5.058,3.028,2.391,2.749)
 pane(-.401,1.218,4.472,.028,2.272,1.76);block(-.4,4.477,.07,1.81)
 box(-.406,.077,4.475,.113,.154,1.82,ink)
 for(let h of [.079,2.333])box(-.928,h,6.513,1.082,.062,.083,ink)
 pane(-.923,1.2,6.511,1,2.225,.031)
 box(-1.422,1.166,6.51,.064,2.312,.078,ink);block(-.92,6.51,1.075,.071)
 box(-1.325,1.107,6.43,.198,.03,.083,steel)
 across(-4.44,2.85,S,2.745)
 // The glass double doors show a recessed corridor, with actual door graphics.
 box(1.208,1.175,6.815,3.164,2.35,.054,ink)
 for(let [x,w] of [[.074,.782],[1.158,1.422],[2.307,.854]]){
  if(w>1)facade('entry',x,1.153,6.774,w,2.216,Math.PI)
  else{box(x,1.15,6.77,w,2.211,.013,0x7a8379);facade('entry',x,1.161,6.756,w,2.173,Math.PI).material.map.repeat.x=.43}
  pane(x,1.173,6.736,w,2.242,.011)
 }
 for(let x of [1.093,1.214])box(x,1.119,6.709,.04,.688,.062,steel)
 facade('fire',-.758,2.083,3.272,.412,.397,Math.PI)
 box(-.804,1.588,3.241,.155,.249,.08,steel);facade('switch',-.807,1.591,3.197,.154,.239,Math.PI)
 for(let x of [-.87,-.623]){
  rod([x,.419,3.142],[x,.897,3.142],.081,0xb4211b)
  rod([x,.894,3.142],[x,.971,3.142],.042,ink)
  box(x,.981,3.142,.091,.035,.097,0xc13729)
  box(x,.696,3.06,.085,.151,.009,white)
  wire(ink,.012,[x,.96,3.13],[x+.097,.981,3.141],[x+.125,.828,3.139],[x+.108,.572,3.14])
 }
 block(-.747,3.171,.48,.203)
 // One continuous shared wall with real see-through openings.
 along(2.864,3.347,3.997,2.747)
 windowFrame(2.864,4.854,1.714,1.053,2.054,2.747,true)
 along(2.864,5.711,S,2.747)
 facade('dm',2.79,2.329,4.842,1.94,.66,-Math.PI/2)
 across(2.798,5.114,3.351,2.745)
 windowFrame(6.147,3.351,2.066,1.053,2.254,2.745)
 across(7.18,8.298,3.351,2.745)
 across(9.782,10.894,3.351,2.745)
 wx(9.04,3.351,1.488,2.247,2.749)
 for(let x of [8.307,9.774]){box(x,1.13,3.352,.071,2.26,.152,ink);block(x,3.352,.071,.152)}
 box(9.04,2.235,3.354,1.467,.074,.158,ink)
 installDoor()
 // Service recess at the west end of the workshop.
 along(4.679,5.62,6.92,2.744);across(2.866,4.679,5.622,2.744)
 across(4.625,5.851,S,2.744)
 windowFrame(7.017,S,2.332,.979,2.264,2.743)
 across(8.183,10.9,S,2.744)
 for(let x of [6.596,7.397])box(x,1.627,S-.037,.012,1.254,.022,steel)
 // Actual visual depth behind the observation window.
 box(7.4,.02,8.335,8.1,.04,2.95,0x8f9e84)
 box(7.4,1.37,9.421,8.2,2.74,.113,'plaster')
 box(7.4,2.76,8.395,8.1,.08,2.99,'ceiling')
 for(let x of [3.36,11.39])box(x,1.395,8.233,.12,2.79,3,'plaster')
 for(let x of [4.56,6.55,8.84,10.82])lightBox(x,2.69,8.12)
 function lightBox(x,y,z){for(let f of [-1,1])box(x+.13*f,y,z,.152,.033,.584,'light')}
 // Projector screen and monitor glass.
 box(10.707,1.823,-2.411,.094,1.899,3.357,ink)
 box(10.647,1.83,-2.411,.029,1.784,3.248,0xf3f2e8)
 box(10.694,2.795,-2.414,.203,.143,3.615,white)
 for(let z of [-5.301,.253])box(10.66,2.114,z,.16,.069,1.06,steel)
 for(let [x,y,z,w,h,rotation] of [[4.103,2.083,3.185,1.687,.958,Math.PI],[7.831,2.128,-5.776,1.891,1.077,0]]){
  box(x,y,z,w,h,.068,ink)
  const panel=new T.Mesh(new T.BoxGeometry(w-.061,h-.056,.011),new T.MeshStandardMaterial({color:0x26232a,metalness:.46,roughness:.248,envMapIntensity:.79}))
  panel.position.set(x,y,z+.04*Math.cos(rotation));panel.material.userData.screen=true;scene.add(panel)
  for(let s of [-1,1])box(x+.34*s,(H+y)/2,z-.06*Math.cos(rotation),.029,H-y,.036,ink)
 }
 // Bilingual labels mounted above the sightlines used for photo comparison.
 zoneLabel('01','Manufacturing Cell','智能制造单元',1.791,2.34,1.133,0,1.455,.189)
 zoneLabel('02','AI & Analytics','人工智能与数据分析',6.902,2.469,.994,-Math.PI/2,1.297,.18)
 zoneLabel('03','Workshop','加工车间',9.001,2.461,3.274,Math.PI,1.12,.162,true)
 zoneLabel('04','Collaborative Assembly','人机协作装配',2.364,2.356,-1.167,0,1.229,.153)
 zoneLabel('05','DM Light Testbed','轻量化数字制造平台',2.821,2.517,3.306,-.59,1.052,.152)
 zoneLabel('06','Entrance','实验室入口',1.184,2.496,6.781,Math.PI,.923,.152,true)
 zoneLabel('07','Technician’s Office','技术员办公室',-.326,2.547,5.777,Math.PI/2,1.139,.15,true)
 zoneLabel('08','Lab Storage','实验室储藏室',-1.929,2.443,2.367,Math.PI/2,.991,.152,true)
}
