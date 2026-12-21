// Rotate whole fixtures, including collision, photographs and cable paths, before batching.
function workshopFrame(mode,verts,emit){
 const [tx,tz]={front:[0,1.48],island:[7.64,-.48],seat:[.38,-.46],rail:[0,0],cart:[-.98,1.98],southGroup:[-.96,0],tripod:[-.19,.695],south:[0,-1.06],vise:[0,0],bench:[-2.73,8.38],lathe:[-7.54,8.59],wash:[-.015,9.66]}[mode]
 const start=new Map([...groups].map(([k,b])=>[k,b.ms.length])),i0=boxes.length,n=scene.children.length,v0=verts?.length||0
 emit()
 const m=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(tx,0,tz)
 const translate=['front','cart','south','seat','rail','southGroup','tripod'].includes(mode)
 if(translate)m.makeTranslation(tx,0,tz)
 if(mode==='rail')m.makeScale(1,.892,1)
 if(mode==='vise')m.makeTranslation(-.54,.902,7.32).scale(new V(.69,.69,.69)).multiply(new T.Matrix4().makeTranslation(.54,-.902,-7.63))
 for(const [k,b] of groups)for(let i=start.get(k)||0;i<b.ms.length;i++)b.ms[i].premultiply(m)
 for(let i=i0;i<boxes.length;i++){
  const [a,b,c,d]=boxes[i];boxes[i]=translate?[a+tx,b+tz,c+tx,d+tz]:[b+tx,tz-c,d+tx,tz-a]
 }
 for(let i=v0;i<(verts?.length||0);i+=3){new V().fromArray(verts,i).applyMatrix4(m).toArray(verts,i)}
 for(const o of scene.children.slice(n)){
  if(o.geometry?.type==='TubeGeometry'){
   for(const p of o.geometry.parameters.path.points)p.applyMatrix4(m)
   o.geometry.applyMatrix4(m)
  }else o.applyMatrix4(m)
 }
}
function buildHallWindow(){
 wall(-3.025,10,13.95,.16);wall(8.35,10,3.3,.16)
 box(5.325,.51,10,2.75,1.02,.16,'plaster')
 box(5.325,3.05,10,2.75,1,.16,'plaster')
 block(5.325,10,2.75,.16)
 for(let x of [3.95,6.70])box(x,1.785,10,.085,1.61,.212,ink)
 for(let y of [1.02,2.55])box(5.325,y,10,2.75,.083,.212,ink)
 for(let x of [4.79,5.66])box(x,1.785,9.975,.009,1.45,.017,steel)
 pane(5.325,1.785,9.995,2.665,1.45,.025)
 // Recessed passage with timber returns and overhead battens
 box(5,-.04,11.49,20,.08,2.98,teal)
 box(5,3.22,11.49,20,.08,2.98,'ceiling')
 box(5,1.6,12.94,20,3.2,.12,'timber')
 for(let x of [-4.95,14.95])box(x,1.6,11.5,.1,3.2,3,'plaster')
 for(let i=0;i<47;i++)box(-4+i*.4,3.11,11.48,.048,.16,2.88,0xb08766)
 for(let x of [2,4,6,8,10])for(let d of [-.13,.13])box(x+d,3.015,11.48,.19,.036,1.32,white)
}
function addWindowTools(wire){
  const verts=[],uvs=[]
 function patch(id,points,crop=[0,0,1,1]){
  const [x,y,w,h]=shopAtlas.uv[id], [a,b,c,d]=crop
  const uv=[[a,b],[c,b],[c,d],[a,d]]
  for(const j of [0,3,1,1,3,2]){
   verts.push(...points[j]);uvs.push((x+1+uv[j][0]*(w-2))/1024,1-(y+1+uv[j][1]*(h-2))/1024)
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

 for(let [x,w,id] of [[2.4,1.38,'glassC'],[3.87,1.38,'glassC'],[5.12,.95,'oak'],[6.11,.9,'glassB'],[7.12,1,'glassA'],[8.44,1.52,'glassC']]){
  const z=id==='oak'?12.63:12.76
  box(x,1.18,z,w+.038,2.36,.085,ink)
  face(id,x,1.15,z-.045,w,2.3,-1,0)
  if(id==='oak')rod([x+.35,.78,z-.09],[x+.35,1.29,z-.09],.018,steel)
 }
 const lime=0xc9d11b,red=0xc33820
 box(7.14,1.957,9.88,.79,.54,.066,ink)
 face('drills',7.14,1.966,9.842,.76,.49,-1,0)
 for(let x of [6.76,7.52])box(x,1.97,9.749,.026,.54,.29,ink)
 for(let y of [1.72,1.87,2.23])box(7.14,y,9.74,.784,.03,.31,y>2?lime:ink)
 for(let i=0;i<4;i++){
  let x=6.87+.18*i,y=1.49-(i===2?.089:0)
  box(x,1.763,9.687,.126,.079,.173,ink)
  box(x,1.705,9.685,.107,.047,.152,lime)
  rod([x,1.69,9.687],[x,y,9.66],.034,ink)
  rod([x,y,9.78],[x,y,9.567],.061,i%2?ink:lime)
  rod([x,y,9.57],[x,y,9.527],.05,steel)
  rod([x,y,9.53],[x,y,9.47],.033,ink)
  rod([x,y,9.47],[x,y,9.406],.006,steel)
 }
 box(7.09,.83,9.34,.57,.145,.7,ink);block(7.22,9.34,.35,.7)
 for(let x of [7.33,6.98])for(let z of [9.04,9.61])box(x,.38,z,.045,.76,.045,ink)
 box(7.1,.958,9.31,.235,.112,.287,lime)
 top('charger',7.1,1.016,9.31,.23,.28,-1,0)
 wire(ink,.008,[7.17,.977,9.45],[7.33,.916,9.29],[7.38,.897,9.07],[7.4,.43,9.14],[7.38,.38,9.42],[7.41,1.18,9.91])
 box(3.745,1.063,9.63,.474,.32,.33,yellow)
 box(3.745,1.239,9.63,.39,.035,.23,ink)
 face('redRack',3.745,1.327,9.512,.355,.169,-1,0)
 for(let i=0;i<5;i++){
  const x=3.605+.07*i
  rod([x,1.24,9.602],[x-.026,1.422+.018*(i%3),9.566],.026,i%2?ink:red)
  rod([x,1.24,9.602],[x,1.284,9.592],.028,steel)
 }
 face('tips',5.87,1.029,9.533,.158,.217,-1,0)
 top('tray',6.77,.996,9.01,.29,.37,-1,0)
 top('tools',6.46,.993,9.012,.28,.378,-1,0)
 for(let i=0;i<6;i++){
  const x=6.31+.061*i
  rod([x,.916,9.636],[x,1.138+i*.016,9.625],.008,steel)
  rod([x,1.138+i*.016,9.625],[x,1.22+i*.016,9.625],.022,i<3?red:blue)
 }
 box(6.465,1.075,9.64,.406,.022,.102,yellow)
 for(let x of [6.285,6.645])box(x,.99,9.64,.018,.17,.087,ink)
 // Clamp stand, spare power tools and small end vise, left edge of 03
 box(7.42,1.18,9.885,.086,.1,.07,white)
 for(let x of [7.58,8.23])box(x,1.16,9.68,.042,2.32,.042,ink)
 block(7.9,9.52,.75,.47)
 for(let y of [.17,1.22,1.87,2.29])box(7.905,y,9.64,.7,.034,.12,ink)
 for(let i=0;i<6;i++){
  const x=7.66+i*.095
  box(x,1.102,9.54,.017,.51,.025,steel)
  for(let y of [1.19,1.35])box(x,y,9.507,.039,.045,.146,ink)
  rod([x,1.28,9.449],[x,1.43,9.437],.023,i%2?orange:ink)
 }
 for(let x of [7.73,8.06]){
  wire(ink,.016,[x-.102,2.107,9.534],[x-.089,2.28,9.59],[x,2.334,9.66],[x+.089,2.28,9.59],[x+.102,2.107,9.534])
  for(let j of [-1,1]){
   rod([x+.073*j,2.093,9.534],[x+.118*j,2.093,9.534],.078,ink)
   rod([x+.118*j,2.093,9.534],[x+.144*j,2.093,9.534],.068,x<8?yellow:teal)
  }
 }
 for(let i=0;i<2;i++){
  const x=6.91+i*.33
  rod([x-.104,2.309,9.713],[x+.096,2.309,9.713],.066,i?teal:lime)
  rod([x-.13,2.309,9.713],[x-.092,2.309,9.713],.052,ink)
  rod([x+.08,2.309,9.713],[x+.168,2.259,9.77],.033,ink)
 }
 box(7.073,.967,8.804,.192,.128,.26,blue)
 for(let z of [8.725,8.866]){
  box(7.073,1.052,z,.183,.108,.058,blue)
  box(7.073,1.109,z,.177,.013,.054,steel)
 }
 rod([7.073,.997,8.558],[7.073,.997,8.918],.026,steel)
 rod([7.073,.843,8.565],[7.073,1.055,8.565],.01,steel)
  const map=new T.TextureLoader().load(shopAtlas.image)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
 g.computeVertexNormals()
 const photoMat=new T.MeshBasicMaterial({map,side:T.DoubleSide,color:0xf3f4f6})
 const surfaces=new T.Mesh(g,photoMat)
 surfaces.name='Corridor glazing and bench tools'
 scene.add(surfaces)
}






