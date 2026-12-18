// Fitted in lab coordinates. The measured mesh remains independent of camera motion.
function buildSurvey(){
 const [L,U,M,R,H,B,Y,Z,slope,step]=survey.fit
 const pale=0xdad7ce,dark=0x262932,red=0xb42717,gray=0xaaa8a1
 const verts=[],uvs=[]
 function patch(id,points,crop=[0,0,1,1]){
  const [x,y,w,h]=survey.uv[id], [a,b,c,d]=crop
  const uv=[[a,b],[c,b],[c,d],[a,d]]
  for(const j of [0,3,1,1,3,2]){
   verts.push(...points[j]);uvs.push((x+1+uv[j][0]*(w-2))/2304,1-(y+1+uv[j][1]*(h-2))/2304)
  }
 }
 const depth=(h,off=0)=>Z+(H-h)*slope+off
 const p=(x,h,off=0)=>[x,h,depth(h,off)]
 function front(name,l,r,t,b,offset,crop){
  patch(name,[p(l,t,offset),p(r,t,offset),p(r,b,offset),p(l,b,offset)],crop)
 }
 function slab(l,r,t,b,off,thick,c){
  const mid=(b+t)*.5
  batch(cube,c,(l+r)*.5,mid,depth(mid,off-thick*.5),r-l,(t-b)*Math.hypot(1,slope),thick/Math.hypot(1,slope),new T.Quaternion().setFromAxisAngle(new V(1,0,0),-Math.atan(slope)))
 }
 const back=-7.84,mid=(L+R)*.5
 block(mid,(back+depth(B,step))/2,R-L,depth(B,step)-back)
 shadow(mid,-7,3.1,2.12)
 box(mid,Y/2,-7.17,R-L-.08,Y,1.184,ink)
 box(mid,(B+Y)/2,(back+depth(B)-.087)/2,R-L,B-Y,depth(B)-.087-back,gray)
 const baseZ=depth(B)-.084
 patch('base',[[L,B,baseZ],[R,B,baseZ],[R,Y,baseZ],[L,Y,baseZ]])
 box(mid,B-.012,depth(B)-.052,R-L,.056,.116,pale)
 box(mid,.247,baseZ+.014,.737,.015,.042,steel)
 box(mid,(H+B)/2,(back+Z-.075)/2,R-L,H-B,Z-.075-back,pale)
 box(mid,H-.015,(back+Z)/2,R-L,.03,Z-back,pale)
 for(let [l,r,off] of [[L,U,0],[M,R,step]]){
  slab(l,r,H,B,off,.202,pale)
  box((l+r)/2,(H+B)/2,Z-.059,r-l-.014,H-B,.093,pale)
  for(let k=0;k<10;k++){
   let b=B+(H-B)*k/10,h=(H-B)/10
   box((l+r)/2,b+.5*h,Z+(depth(b+h,off)-Z-.079)*.5,r-l-.015,h+.001,depth(b+h,off)-Z+.079,pale)
  }
 }
 front('left',L,U,H,B,.004)
 slab(U,M,H,H-.123,0,.141,pale)
 front('logo',U,M,H,H-.123,.005)
 const doorT=H-.123,a=U+.057,top=doorT-.079,bot=B+.312
 slab(U,a,doorT,B,0,.06,red);slab(a,M,doorT,top,0,.06,red);slab(a,M,bot,B,0,.06,red)
 front('door',U,a,doorT,B,.004,[0,0,.103,1])
 front('door',a,M,doorT,top,.004,[.103,0,1,.078])
 front('door',a,M,bot,B,.004,[.103,.672,1,1])
 const windowMesh=new T.Mesh(new T.BoxGeometry(M-a,(top-bot)*Math.hypot(1,slope),.01),new T.MeshStandardMaterial({color:0x38434b,transparent:true,opacity:.63,roughness:.13}))
 windowMesh.position.set((a+M)*.5,(top+bot)*.5,depth((top+bot)*.5,-.017))
 windowMesh.rotation.x=-Math.atan(slope);scene.add(windowMesh)
 box((a+M)/2,1.36,Z-.054,M-a,.713,.025,dark)
 for(let x of [a+.016,M-.01])slab(x-.012,x+.012,top,bot,-.008,.035,ink)
 for(let j=0;j<5;j++){
  let x=M-.015-j*.046
  rod([x,1.394,-6.582],[x-.048,1.394,-6.582],[.127,.13,.105,.089,.047][j],j%2?gray:steel)
 }
 for(let j=0;j<3;j++){
  let t=j*2.094
  box(M-.18,1.394+.073*Math.cos(t),-6.582+.073*Math.sin(t),.054,.038,.037,steel)
 }
 box(a+.103,1.211,-6.6,.166,.128,.173,ink)
 const x0=M+.028,x1=R-.031,t=H-.137,b=B+.329
 slab(x0,x1,t,b,step+.021,.024,gray)
 front('panel',x0,x1,t,b,step+.025)
 slab(x0,x1,b-.045,b-.056,step+.009,.022,ink)
 for(let [u,v,r] of [[.066,.922,.021],[.692,.76,.03],[.871,.76,.03],[.373,.917,.013],[.48,.917,.013],[.59,.917,.013],[.69,.917,.013],[.796,.917,.013]]){
  const x=x0+u*(x1-x0),h=t-v*(t-b)
  rod(p(x,h,step+.022),p(x,h+.006,step+.047),r,u<.1?red:dark)
 }
 patch('right',[p(R+.005,H,step),[R+.005,H,-7.589],[R+.005,B,-7.589],p(R+.005,B,step)])
 patch('vent',[[R+.006,B,baseZ],[R+.006,B,-7.589],[R+.006,Y,-7.589],[R+.006,Y,baseZ]])
 box(mid,(H+Y)/2,-7.718,R-L+.017,H-Y,.25,red)
 patch('rear',[[R+.013,H,-7.596],[R+.013,H,-7.835],[R+.013,B,-7.835],[R+.013,B,-7.596]])
 box(L-.085,1.201,-6.82,.17,.318,.47,gray)
 patch('hopper',[[L-.173,1.358,-7.054],[L-.173,1.358,-6.587],[L-.173,1.043,-6.587],[L-.173,1.043,-7.054]])
 box(L-.067,1.22,-6.566,.09,.153,.058,ink)

 // Paired open-frame racks, fitted from rays in 01, 07 and 12.
 for(const z of [-1.317,-2.197]){
  const x=-6.323
  block(x,z,.856,.714)
  shadow(x,z,1.46,1.26)
  for(let i of [-1,1])for(let j of [-1,1]){
   const a=x+i*.399,c=z+j*.324
   box(a,1.143,c,.041,2.144,.037,dark)
   rod([a-.024,.05,c],[a+.024,.05,c],.046,ink)
   if(i>0)for(let k=0;k<52;k++)box(a+.022,.16+k*.039,c,.003,.009,.012,steel)
  }
  for(const y of [.122,2.202]){
   for(let i of [-1,1]){
    box(x+i*.399,y,z,.039,.05,.651,ink)
    box(x,y,z+i*.324,.812,.05,.038,ink)
   }
  }
  box(x,.167,z,.802,.038,.617,ink)
  if(z>-1.6){
   box(x,.46,z,.688,.536,.567,dark)
   box(x,1.051,z,.82,.037,.636,ink)
   rod([x,1.069,z],[x,1.391,z],.033,ink)
   rod([x,1.391,z],[x+.263,1.609,z],.036,ink)
   box(x+.291,1.693,z,.054,.327,.546,ink)
   patch('screen',[[x+.32,1.849,z+.262],[x+.32,1.849,z-.262],[x+.32,1.536,z-.262],[x+.32,1.536,z+.262]])
   box(x+.219,1.085,z,.185,.023,.48,ink)
   patch('keys',[[x+.13,1.099,z+.234],[x+.13,1.099,z-.234],[x+.308,1.099,z-.234],[x+.308,1.099,z+.234]])
   for(let i=0;i<11;i++)box(x+.347,.42+.021*i,z,.013,.009,.453,ink)
  }else for(let h of [.225,.935]){
   box(x,h-.018,z,.812,.036,.64,pale)
   box(x+.034,h+.115,z,.643,.23,.516,gray)
   patch('cpu',[[x+.358,h+.228,z+.25],[x+.358,h+.228,z-.25],[x+.358,h+.005,z-.25],[x+.358,h+.005,z+.25]])
   box(x+.217,h+.281,z,.19,.102,.195,steel)
   const padding=new T.Quaternion().setFromAxisAngle(new V(0,0,1),.61)
   batch(cube,ink,x+.319,h+.398,z,.055,.178,.308,padding)
   patch(h>.5?'top':'bottom',[[x+.301,h+.493,z+.148],[x+.301,h+.493,z-.148],[x+.403,h+.347,z-.148],[x+.403,h+.347,z+.148]])
   for(let j=0;j<8;j++)box(x-.16+j*.051,h+.114,z-.261,.018,.113,.012,ink)
  }
 }

 // Assembly fixture and interface box. Positions independently triangulated in J and K.
 patch('pcb',[[-1.316,1.166,-2.898],[-1.17,1.166,-2.898],[-1.17,1.015,-2.898],[-1.316,1.015,-2.898]])
 const cab=[[-.97,1.766,-3.016],[-.865,1.794,-2.65],[-.839,1.454,-2.657],[-.957,1.459,-3.01]]
 const backing=cab.map(([x,y,z])=>[x+.128,y,z-.031])
 patch('drive',cab)
 patch('grille',[cab[1],backing[1],backing[2],cab[2]])
 for(let i of [0,2,3]){
  const j=(i+1)%4
  patch('drive',[cab[i],cab[j],backing[j],backing[i]],[.21,.23,.36,.44])
 }
 patch('drive',backing)
 box(-.759,1.621,-2.791,.099,.144,.467,steel)
 // Teach pendant and stop station on the fixed post adjacent to the open gate.
 box(.338,1.24,-4.976,.094,.321,.238,ink)
 box(.265,1.23,-4.976,.059,.228,.054,steel)
 box(.222,1.137,-5.25,.056,.053,.59,steel)
 box(.216,1.147,-4.976,.071,2.314,.066,steel)
 patch('kuka',[[.388,1.358,-4.87],[.388,1.358,-5.082],[.388,1.106,-5.082],[.388,1.106,-4.87]])
 box(.251,2.312,-4.91,.071,.049,1.324,steel)
 // The post sits on the aisle edge, leaving the southern half of the side opening clear.
 block(.255,-4.976,.166,.151)
 box(.267,1.186,-5.22,.025,.166,.153,white)
 patch('ear',[[.283,1.266,-5.148],[.283,1.266,-5.294],[.283,1.105,-5.294],[.283,1.105,-5.148]])
  // Individual stamped keys and brushed bezels on the operator console.
 for(let j=0;j<6;j++)for(let i=0;i<9;i++){
  const u=.61+i*.0395,v=.161+j*.04
  if(j===5&&i>3)continue
  const x=x0+u*(x1-x0),h=t-v*(t-b)
  // the key faces retain their original photographic legends
  const dx=.012,dy=.011
  slab(x-dx,x+dx,h+dy,h-dy,step+.03,.008,gray)
  front('panel',x-dx,x+dx,h+dy,h-dy,step+.032,[u-.018,v-.018,u+.018,v+.018])
 }
 for(let i=0;i<3;i++){
  const angle=i*2.094
  box(M-.226,1.394+.052*Math.cos(angle),-6.582+.052*Math.sin(angle),.052,.018,.025,ink)
 }
 // The upper instrument and yellow mobile cabinet seen across the assembly station.
 const x=-.479,z=-1.64
 box(x,1.018,z,.499,.391,.477,white)
 box(x,1.019,z+.239,.454,.334,.009,ink)
 for(let j=0;j<2;j++){
  let a=x+.136,b=1.105-j*.168
  rod([a,b,z+.244],[a,b,z+.253],.079,steel)
  rod([a,b,z+.253],[a,b,z+.256],.064,dark)
  for(let k=0;k<6;k++){
   const r=k*Math.PI/3
   box(a+.032*Math.cos(r),b+.032*Math.sin(r),z+.26,.011,.044,.009,gray,r)
  }
 }
 for(let s of [-1,1]){
  box(x+.231*s,1.013,z+.246,.018,.369,.016,steel)
  box(x,1.013+s*.176,z+.247,.469,.016,.017,steel)
 }
 box(x-.183,.948,z+.191,.166,.253,.213,0x15191e)
 box(x-.188,.951,z+.301,.098,.013,.012,steel)
 box(x,1.248,z,.194,.067,.167,steel)
 box(x,1.414,z,.058,.336,.053,steel)
 box(x,1.584,z,.562,.329,.053,ink,-.19)
 box(x,1.584,z+.032,.532,.303,.009,0x15191e,-.19)
 box(x,1.231,z+.17,.343,.032,.097,ink)
 patch('keys',[[x-.168,1.249,z+.123],[x+.168,1.249,z+.123],[x+.168,1.249,z+.217],[x-.168,1.249,z+.217]])
 // Dual spur wheels and the assembly fixture terminals.
 for(let i=0;i<2;i++){
  const u=-1.227+i*.107,v=-3.009
  rod([u,1.212,v],[u,1.244,v],.051,yellow)
  for(let j=0;j<18;j++){
   const a=j*Math.PI/9
   box(u+.052*Math.cos(a),1.228,v+.052*Math.sin(a),.009,.032,.01,yellow,-a)
  }
  rod([u,1.24,v],[u,1.252,v],.009,steel)
 }
 // Small indexed tray and starter beneath the controller.
 box(-.935,1.02,-2.615,.128,.056,.11,yellow)
 rod([-.935,1.043,-2.615],[-.935,1.094,-2.615],.029,red)
 box(-1.069,1.016,-2.698,.104,.052,.085,steel)
 // Printed case and fitted lid beside the rack, just inside the guarded area.
 for(let i=0;i<2;i++){
  const a=-6.104+i*.324
  box(a,.215,-3.137,.311,.415,.453,0xae8053)
  box(a,.427,-3.137,.057,.011,.447,0xc79a6b)
  box(a,.319,-2.909,.122,.072,.007,white)
 }
 block(-5.942,-3.137,.642,.453)

  // Rear instrument enclosure and the two-wheel unit visible behind the turner.
 box(-1.287,1.118,-7.761,1.019,2.236,.148,ink)
 box(-1.287,1.118,-7.677,.954,2.162,.026,0xc4965c)
 for(let i=0;i<7;i++)box(-1.572+i*.073,2.131,-7.656,.024,.038,.013,ink)
 for(let h of [1.23,1.351,1.507])box(-.884,h,-7.646,.18,.065,.036,steel)
 box(-.574,.222,-7.07,.438,.058,.244,ink)
 for(let x of [-.826,-.321]){
  rod([x-.063,.224,-7.07],[x+.063,.224,-7.07],.226,ink)
  for(let s of [-1,1]){
   rod([x+s*.063,.224,-7.07],[x+s*.069,.224,-7.07],.171,dark)
   rod([x+s*.069,.224,-7.07],[x+s*.073,.224,-7.07],.037,steel)
   for(let j=0;j<5;j++){
    let a=j*1.257
    rod([x+s*.071,.224+.072*Math.sin(a),-7.07+.072*Math.cos(a)],[x+s*.071,.224+.143*Math.sin(a),-7.07+.143*Math.cos(a)],.019,gray)
   }
  }
  for(let j=0;j<11;j++){
   let a=(j-5)*.166
   rod([x,.227+.236*Math.cos(a),-7.07+.236*Math.sin(a)],[x,.227+.236*Math.cos(a+.17),-7.07+.236*Math.sin(a+.17)],.025,white)
  }
 }
 rod([-.57,.205,-7.07],[-.57,1.427,-7.21],.037,dark)
 box(-.57,1.435,-7.21,.424,.047,.075,ink)
 block(-.57,-7.095,.697,.517)
 // Tripod parked between the compact machine and the side light curtain.
 for(let i=0;i<3;i++){
  let a=i*2.094
  const foot=[.753+.306*Math.sin(a),.031,-5.984+.306*Math.cos(a)]
  rod(foot,[.753,1.224,-5.984],.012,steel)
  rod(foot,[foot[0],.002,foot[2]],.024,ink)
  const p=foot.map((v,j)=>.55*v+.45*[.753,1.224,-5.984][j])
  rod(p,[.753,1.233,-5.984],.021,ink)
  rod(p,[.753,.774,-5.984],.007,steel)
 }
 rod([.753,.628,-5.984],[.753,1.393,-5.984],.021,ink)
 box(.753,1.412,-5.984,.138,.096,.078,ink)
 rod([.753,1.416,-5.946],[.753,1.416,-5.881],.038,ink)
 block(.753,-5.984,.54,.522)
 // Tray and test pallet on the far roller run.
 box(-6.577,.96,-3.382,.564,.029,.556,gray)
 box(-6.58,.987,-3.382,.372,.029,.193,ink)
 for(let j=0;j<3;j++)box(-6.686+j*.103,1.011,-3.382,.086,.023,.154,j===1?orange:steel)
 box(-6.572,.963,-4.622,.569,.038,.69,0x65766d)
 for(let dz of [-.299,.298])box(-6.572,.988,-4.622+dz,.546,.012,.023,steel)
 for(let j=0;j<3;j++){
  box(-6.912,.098+j*.18,-.192,.367,.181,.369,yellow)
  box(-6.724,.106+j*.18,-.192,.014,.055,.208,dark)
 }
 block(-6.912,-.192,.375,.373)

 const map=new T.TextureLoader().load(survey.image)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
 g.computeVertexNormals()
 const photoMat=new T.MeshBasicMaterial({map,side:T.DoubleSide,color:0xf3f4f6})
 const surfaces=new T.Mesh(g,photoMat)
 surfaces.name='Rectified equipment surfaces'
 scene.add(surfaces)
}




