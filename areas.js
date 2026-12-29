function buildAreas(wire){
 const verts=[],uvs=[]
 function patch(id,points,crop=[0,0,1,1]){
  const [x,y,w,h]=areas.uv[id], [a,b,c,d]=crop
  const uv=[[a,b],[c,b],[c,d],[a,d]]
  for(const j of [0,3,1,1,3,2]){
   verts.push(...points[j]);uvs.push((x+1+uv[j][0]*(w-2))/2304,1-(y+1+uv[j][1]*(h-2))/2304)
  }
 }
 // Local screen-right vector on each facade, with UVs from the original panoramas.
 const face=(id,x,y,z,w,h,dx=0,dz=1,crop)=>{
  const p=(s,t)=>[x+s*dx*w/2,y+t*h/2,z+s*dz*w/2]
  patch(id,[p(-1,1),p(1,1),p(1,-1),p(-1,-1)],crop)
 }
 const top=(id,x,y,z,w,d,dx=0,dz=1,crop)=>{
  const p=(s,t)=>[x+s*dx*w/2+t*dz*d/2,y,z+s*dz*w/2-t*dx*d/2]
  patch(id,[p(-1,1),p(1,1),p(1,-1),p(-1,-1)],crop)
 }
 workshopFrame('bench',verts,()=>{
 // Workshop. Rolling cupboards, separate lockable drawers and tools at the shared window.
 for(const [z,id] of [[6.86,'doors'],[8.017,'doors'],[9.174,'drawer']]){
  for(let u of [-.42,.42])for(let x of [-.46,-1.23])rod([x-.026,.061,z+u],[x+.026,.061,z+u],.065,ink)
  if(id==='drawer'){
   for(let i=0;i<5;i++){
    const y=.16+i*.147
    box(-.334,y,z,.045,.14,1.05,blue)
    face(id,-.309,y,z,1.05,.14,0,-1)
    box(-.296,y-.035,z,.03,.027,.965,steel)
   }
  }else{
   for(let i of [-1,1]){
    box(-.337,.455,z+i*.263,.042,.699,.521,yellow)
    face(id,-.313,.455,z+i*.263,.521,.699,0,-1,i>0?[0,0,.495,1]:[.505,0,1,1])
   }
  }
 }
 workshopFrame('vise',verts,()=>{
 face('vice',-.376,1.084,7.81,.108,.148,0,-1)
 face('viceCap',-.376,1.084,7.46,.107,.144,0,-1)

 })
 for(let [id,x,z,w,d,h,col] of [['stone',-.824,8.109,.43,.322,.051,'timber'],['spanner',-.896,9.19,.49,.182,.043,ink],['red',-1.074,8.157,.283,.185,.048,orange],['pack',-.815,6.434,.28,.169,.107,white]]){
  box(x,.902+h/2,z,d,h,w,col)
  if(id==='pack')face(id,x+d/2+.002,.902+h/2,z,w,h,0,-1)
  else top(id,x,.904+h,z,w,d,0,-1)
 }
 for(let [id,x,z,w,h,col] of [['bits',-1.169,8.814,.19,.29,steel],['case',-1.371,7.802,.513,.263,ink],['kit',-1.348,9.04,.24,.175,ink],['tools',-1.365,6.863,.29,.166,ink]]){
  box(x,.902+h/2,z,.034,h,w,col)
  face(id,x+.019,.902+h/2,z,w,h,0,-1)
  box(x+.067,.923,z,.123,.042,w,col)
 }

 })
 workshopFrame('dm',verts,()=>{
 // DM Light 04 / 05. Shared riser, monitor pedestals and hand scanners.
 box(-1.964,.964,7.474,.503,.036,2.763,white)
 for(let z of [6.16,7.5,8.79])box(-1.964,.898,z,.416,.104,.044,ink)
 for(let [j,id] of ['ui','dark','hills','off'].entries()){
  const z=6.46+j*.677
  box(-2,.995,z,.226,.025,.285,ink)
  box(-1.979,1.128,z,.058,.275,.074,steel)
  box(-2.033,1.306,z,.048,.392,.659,ink)
  face(id,-2.059,1.31,z,.637,.358)
  wire(ink,.006,[-2,1.25,z],[-1.856,1.062,z+.08],[-1.805,.999,z+.279],[-2.183,.994,z+.27],[-2.24,.867,z+.18],[-2.477,.865,z+.1])
 }
 for(let j=0;j<4;j++){
  const z=6.237+j*.172,h=j===3?1.155:1.101
  rod([-2.464,.846,z],[-2.464,.862,z],.081,ink)
  rod([-2.447,.862,z],[-2.447,h,z],.014,ink)
  rod([-2.51,.891,z],[-2.487,h,z],.023,ink)
  rod([-2.535,h,z],[-2.423,h,z],.045,ink)
  rod([-2.538,h,z],[-2.528,h,z],.036,j===3?orange:steel)
  face('handle',-2.537,h-.094,z,.032,.116)
  wire(ink,.004,[-2.51,.893,z],[-2.591,.852,z+.041],[-2.543,.853,z+.176],[-2.344,.867,z+.06],[-2.12,.854,z+.046])
 }
 for(let [z,id] of [[7.212,'keys'],[7.851,'slim']]){
  box(-2.491,.861,z,.148,.031,.492,ink)
  top(id,-2.491,.879,z,.491,.148)
 }
 for(let [i,id] of ['guide1','guide2','guide3'].entries()){
  const z=6.757+i*.555
  box(-2.688,.847,z,.23,.004,.162,white)
  top(id,-2.688,.851,z,.162,.23)
 }
 box(-2.216,.9,6.957,.024,.1,.201,white);face('small',-2.23,.9,6.957,.2,.1)
 box(-2.344,1.027,8.445,.36,.364,.444,0xbd8951)
 face('power',-2.527,1.027,8.445,.444,.364)
 face('side',-2.344,1.027,8.22,.36,.364,-1,0)
 box(-2.16,1.314,9.229,.896,.938,.792,'cloth')
 face('fan',-2.611,1.314,9.229,.792,.938)
 face('fabric',-2.16,1.314,8.83,.896,.938,-1,0,[0,0,1,.69])
 for(let [z,d] of [[7.27,1.112],[8.778,.66],[9.439,.596]]){
  box(-2.21,.431,z,.81,.677,d,ink)
  if(z<8){
   face('doors',-2.618,.431,z,d,.674)
  }else for(let i=0;i<3;i++){
   box(-2.63,.214+i*.22,z,.032,.211,d-.021,yellow)
   face('yellow2',-2.649,.214+i*.22,z,d-.021,.207)

  }
  for(let x of [-1.922,-2.511])for(let s of [-1,1])rod([x,.054,z+d*s*.4],[x+.051,.054,z+d*s*.4],.055,ink)
 }
 })
 workshopFrame('twin',verts,()=>{
 // Collaborative cart. Wrist, elbow and base are shared landmarks in 02 / 09 / 10.
 block(3.071,4.678,.893,.72);shadow(3.071,4.678,1.66,1.49)
 for(let x of [2.746,3.396])for(let z of [4.453,4.903]){
  rod([x-.036,.074,z],[x+.036,.074,z],.074,ink)
  box(x,.149,z,.082,.079,.083,steel)
  box(x,.557,z,.028,.56,.028,steel)
 }
 for(let y of [.214,.824])box(3.071,y,4.678,.884,y<.4?.153:.043,.683,white)
 face('bumper',3.071,.214,4.334,.873,.144,-1,0)
 for(let z of [4.453,4.903])for(let y of [.307,.787])box(3.071,y,z,.669,.029,.029,steel)
 for(let [x,id,w] of [[3.203,'front',.314],[2.881,'vent',.217]]){
  box(x,.524,4.656,w,.396,.343,ink)
  face(id,x,.524,4.482,w,.396,-1,0)
 }
 face('rear',3.203,.524,4.83,.314,.396,1,0)
 box(2.898,.898,4.654,.219,.104,.196,0xbd8951);face('stuff',2.898,.898,4.554,.219,.104,-1,0)
 const joints=[[3.283,.845,4.599],[3.283,1.058,4.599],[3.174,1.544,4.691],[3.492,1.361,4.659],[3.654,1.278,4.659],[3.654,1.114,4.659]]
 for(let i=1;i<joints.length;i++){
  const [x,y,z]=joints[i],r=[0,.077,.071,.049,.044,.034][i]
  rod(joints[i-1],joints[i],r*.81,i===5?ink:steel)
  rod([x,y,z-r],[x,y,z+r],r,steel)
  rod([x,y,z-r-.006],[x,y,z-r],r*.83,0x99c6d8)
 }
 for(let s of [-1,1])box(3.654+s*.014,1.07,4.659,.012,.097,.023,ink)
 wire(ink,.009,[3.279,.857,4.6],[3.122,1.296,4.51],[3.112,1.472,4.605],[3.218,1.49,4.611],[3.516,1.314,4.61],[3.673,1.211,4.62])
 for(let i=0;i<2;i++)wire(i?blue:ink,.006,[3.094,.86,4.551],[2.79,.865,4.471],[2.61,.81,4.5],[2.641,.495,4.515+i*.089],[2.783,.466,4.524+i*.09])
 })
 workshopFrame('paneNorth',verts,()=>{
 face('strip',5.02,1.275,5.939,2.6,.115,-1,0)
 })
 workshopFrame('east',verts,()=>{
 // Projection-wall arm and measurement rail. The end effector folds back towards the PC.
 rod([9.13,.84,-2.42],[9.13,1.079,-2.42],.079,steel)
 rod([9.13,1.079,-2.42],[9.21,1.093,-2.868],.047,steel)
 rod([9.21,1.093,-2.868],[9.21,1.209,-2.442],.039,steel)
 rod([9.21,1.209,-2.442],[9.21,1.209,-2.324],.032,ink)
 for(let [y,z,x] of [[1.079,-2.42,9.13],[1.093,-2.868,9.21],[1.209,-2.442,9.21]]){
  rod([x-.074,y,z],[x+.074,y,z],.063,steel)
  rod([x-.078,y,z],[x-.074,y,z],.053,0x99c6d8)
 }
 for(let z of [-2.34,-2.5]){
  top('rail',9.238,.839,z,.049,.853)
  box(8.767,.805,z,.115,.043,.036,ink)
  rod([8.711,.702,z],[8.711,.816,z],.012,steel)
  box(8.747,.702,z,.091,.024,.028,ink)
 }
 box(9.172,.807,-3.447,.218,.054,.128,blue)
 top('caseB',9.172,.836,-3.447,.127,.217)
 for(let z of [-3.83,-.438,.602]){
  face('off',9.429,1.187,z,.699,.394)
  top('keyA',9.155,.82,z,.416,.151)
 }
 })
 workshopFrame('island',verts,()=>{
 for(let x of [2.606,3.654]){
  top('slim',x,.82,-2.475,.416,.152,1,0)
 }
 box(4.09,.964,-3.111,.19,.364,.4,ink)
 face('vents',4.09,.964,-2.908,.186,.353,1,0)
 box(3.11,.869,-2.879,.299,.178,.186,steel)
 face('meter',3.11,.869,-2.783,.294,.171,1,0)
 for(let x of [2.606,3.654])for(let j=0;j<3;j++)wire(j===1?steel:ink,.004,[x,1.132,-3.704],[x+.114,.864,-3.604],[x+.23,.79,-3.329+j*.079],[x+.138,.816,-3.12],[x+.07,1.12,-2.809])

 })
 workshopFrame('cart',verts,()=>{
 // Tool trolley by the assembly tables.
 block(5.316,-.41,.78,1.587);shadow(5.316,-.41,1.5,2.2)
 for(let y of [.186,.845])box(5.316,y,-.41,.772,.037,1.58,'timber')
 for(let x of [5.012,5.62])for(let z of [-1.117,.297]){
  box(x,.467,z,.046,.737,.046,ink)
  rod([x-.037,.071,z],[x+.037,.071,z],.071,ink)
 }
 for(let [z,c] of [[-.93,ink],[-.47,teal],[.014,0xbd251d]])box(5.3,.376,z,.632,.34,.436,c)
 face('toolChest',5.3,.376,.235,.627,.335,1,0,[0,0,.85,1])
 top('tray',5.3,.549,.014,.429,.627)
 top('coil',5.3,.549,-.47,.434,.63)
 box(5.321,.966,-.471,.327,.205,.531,yellow)
 face('carton',5.155,.966,-.471,.531,.205)
 box(5.32,1.084,-.461,.163,.031,.431,ink)
 top('keyA',5.32,1.102,-.461,.43,.16)
 box(5.358,.992,-.014,.288,.256,.274,0xbd8951)
 face('stuff',5.211,.992,-.014,.272,.255)

 })
 workshopFrame('front',verts,()=>{
 // Relocated printer: preserve the aisle and use the same footprint for collision and map.
 const X=.739,Z=1.502
 block(X,Z,.863,1.223);shadow(X,Z,1.68,1.63)
 box(X,.448,Z,.839,.682,1.216,yellow)
 box(X,.789,Z,.861,.036,1.241,ink)
 box(X,.813,Z,.86,.018,1.241,yellow)
 face('cupboard',1.161,.453,Z,1.207,.673,0,-1)
 face('yellow',X,.453,2.114,.828,.674,1,0)
 for(let y of [.282,.62])for(let j of [-1,1])box(1.177,y,Z+j*.033,.024,.036,.046,steel)
 for(let x of [.411,1.062])for(let z of [1.013,1.991]){
  rod([x-.027,.06,z],[x+.027,.06,z],.061,ink)
  box(x,.12,z,.083,.044,.038,steel)
 }
 wire(ink,.005,[.526,1.501,1.855],[.734,1.386,1.852],[.706,1.152,1.864],[.846,.843,1.89],[.924,.828,1.955])
 for(let j=0;j<2;j++)
  wire(j?steel:ink,.004,...Array.from({length:24},(_,i)=>[.475+.103*Math.cos(i*.294),.83+.004*j,1.955+.067*Math.sin(i*.294)]))
 for(let x of [.408,1.07])for(let z of [1.189,1.815]){
  rod([x,.82,z],[x,.854,z],.034,ink)
  box(x,1.197,z,.037,.685,.037,steel)
 }
 for(let y of [.862,1.535])box(X,y,Z,.701,.043,.67,ink)
 box(X,1.576,Z,.674,.044,.639,white)
 face('print',1.08,1.197,Z,.599,.626,0,-1,[0,0,1,.89])
 face('smoke',X,1.197,1.827,.639,.626,1,0)
 box(.414,1.197,Z,.019,.643,.611,ink)
 box(X,1.197,1.189,.646,.643,.012,ink)
 pane(X,1.197,Z,.686,.63,.654)
 box(1.103,1.207,1.271,.032,.059,.026,steel)
 box(1.124,.884,1.309,.066,.106,.151,ink)
 face('lcd',1.159,.886,1.309,.14,.095,0,-1)
 wire(ink,.007,[.418,1.478,1.26],[.344,1.163,1.21],[.368,.836,1.274],[.421,.832,1.59],[.411,.905,1.64])

 })
 workshopFrame('lathe',verts,()=>{
 // End wall of workshop, camera 03. Separate machine bed, headstock and apron.
 bench(0.517,6.478,1.394,.732,true,.86)
 box(0.518,.414,6.478,1.183,.801,.641,ink)
 box(0.51,1.005,6.473,1.226,.221,.46,ink)
 face('slide',0.674,1.005,6.706,.873,.176,1,0)
 box(0.036,1.204,6.494,.334,.67,.479,white)
 face('head',0.036,1.204,6.736,.325,.66,1,0)
 box(0.7,1.274,6.361,.95,.333,.147,white)
 face('carriage',0.7,1.274,6.438,.942,.327,1,0)
 for(let z of [6.524,6.628])rod([0.193,1.134,z],[1.137,1.134,z],.023,steel)
 for(let x of [0.217,.988])rod([x,1.234,6.536],[x+.08,1.234,6.536],.085,steel)
 box(0.671,1.194,6.63,.202,.155,.112,ink)
 face('crank',0.671,1.194,6.689,.201,.15,1,0)

 })
 workshopFrame('wash',verts,()=>{
 // Raised lid and ribbed bed at the wash station.
 block(.306,9.516,1.099,.736)
 for(let x of [-.188,.8])for(let z of [9.208,9.824])box(x,.569,z,.063,1.138,.063,steel)
 box(.306,.288,9.516,1.046,.054,.669,steel)
 box(.306,.933,9.516,1.046,.284,.631,ink)
 face('slot',.306,.933,9.198,.922,.278,-1,0)
 top('bed',.306,1.077,9.516,.948,.571,-1,0)
 for(let x of [-.17,.782])rod([x,1.069,9.803],[x,1.554,9.526],.018,steel)
 box(.306,1.552,9.551,1.016,.155,.485,steel)
 face('hood',.306,1.552,9.306,1.013,.153,-1,0)
 bench(1.463,9.552,.964,.647,false,.859)
 rod([1.51,0,9.526],[1.51,.467,9.526],.226,ink)
 rod([1.51,.462,9.526],[1.51,.538,9.526],.231,yellow)
 face('vac',1.51,.239,9.299,.244,.173,-1,0)
 wire(ink,.028,[1.51,.485,9.546],[1.857,.502,9.336],[1.768,.097,9.221],[1.267,.126,9.279],[1.355,.356,9.379])
 box(1.435,1.424,9.881,.271,.445,.058,white)
 face('glove',1.435,1.424,9.849,.266,.435,-1,0)
 box(2.54,.822,9.686,.68,.19,.429,white);block(2.54,9.686,.683,.426)
 rod([2.54,.456,9.763],[2.54,.775,9.763],.078,white)
 rod([2.54,.914,9.776],[2.54,1.096,9.776],.022,steel)
 rod([2.54,1.091,9.776],[2.54,1.091,9.601],.022,steel)
 rod([2.54,.916,9.64],[2.54,.921,9.64],.051,steel)
 for(let [id,y,w,h] of [['aid',1.837,.304,.235],['safety',1.422,.275,.257]]){
  box(2.88,y,9.87,w,h,.086,white)
  face(id,2.88,y,9.824,w,h,-1,0)
 }

 })
 workshopFrame('whiteboard',verts,()=>{
 // Computer desk, whiteboard, tripod and compact grey arm near the tool trolley.
 box(5.006,.82,5.896,1.353,.562,.039,steel)
 face('board',5.006,.82,5.873,1.33,.543,-1,0)
 box(5.184,.837,5.859,.074,.141,.032,yellow)
 face('sticker',5.184,.837,5.84,.073,.136,-1,0)
 box(6.69,1.109,5.896,.489,.254,.021,blue);face('labels',6.69,1.109,5.883,.48,.248,-1,0)
 })
 workshopFrame('dock',verts,()=>{
 for(let i=0;i<3;i++){
  let a=i*2.094
  rod([.584,.721,5.327],[.584+.376*Math.cos(a),.012,5.327+.376*Math.sin(a)],.014,yellow)
 }
 rod([.584,.537,5.327],[.584,1.432,5.327],.021,yellow)
 box(.584,1.461,5.327,.179,.107,.127,ink);block(.584,5.327,.52,.521)
 })
 workshopFrame('cartArm',verts,()=>{
 box(6.414,.434,.449,.614,.855,.579,steel);block(6.414,.449,.614,.579)
 face('omron',6.105,.457,.449,.553,.709)
 rod([6.414,.861,.449],[6.414,1.033,.449],.119,steel)
 rod([6.414,1.031,.449],[6.448,1.526,.496],.085,steel)
 rod([6.448,1.526,.496],[6.179,1.36,.807],.067,steel)
 rod([6.179,1.36,.807],[6.179,1.157,.807],.052,ink)
 for(let [x,y,z] of [[6.414,1.031,.449],[6.448,1.526,.496],[6.179,1.36,.807]])rod([x-.105,y,z],[x+.105,y,z],.098,steel)
 wire(ink,.008,[6.339,.872,.428],[6.317,1.237,.49],[6.363,1.562,.537],[6.189,1.275,.755])
 })
 workshopFrame('paneNorth',verts,()=>{
 rod([5.141,2.793,5.907],[5.141,2.793,5.82],.183,ink)
 rod([5.141,2.793,5.82],[5.141,2.793,5.809],.156,white)
 // Clip the measured clock dial to the round housing.
 const [cx,cy,cw,ch]=areas.uv.clock
 for(let i=0;i<48;i++)for(let a of [null,i*Math.PI/24,(i+1)*Math.PI/24]){
  let u=a===null?0:Math.cos(a),v=a===null?0:Math.sin(a)
  verts.push(5.141-u*.158,2.793+v*.158,5.807)
  uvs.push((cx+cw*(.5+.452*u))/2304,1-(cy+ch*(.5-.452*v))/2304)
 }
 })
 const map=new T.TextureLoader().load(areas.image)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
 g.computeVertexNormals()
 const photoMat=new T.MeshBasicMaterial({map,side:T.DoubleSide,color:0xf3f4f6})
 const surfaces=new T.Mesh(g,photoMat)
 surfaces.name='Workshop, analytics and assembly surfaces'
 scene.add(surfaces)
}
