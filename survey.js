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
 workshopFrame('cnc',verts,()=>{
 block(mid,(back+depth(B,step))/2,R-L,depth(B,step)-back)
 shadow(mid,-7,3.1,2.12)
 box(mid,Y/2,-7.17,R-L-.08,Y,1.184,ink)
 box(mid,(B+Y)/2,(back+depth(B)-.087)/2,R-L,B-Y,depth(B)-.087-back,gray)
 const baseZ=depth(B)-.084
 patch('base',[[L,B,baseZ],[R,B,baseZ],[R,Y,baseZ],[L,Y,baseZ]])
 box(mid,B-.012,depth(B)-.052,R-L,.056,.116,pale)
 box(mid,.247,baseZ+.014,.737,.015,.042,steel)
 // Leave the machining compartment open behind the inclined door.
 const rear=Z-.51
 for(const [l,r,z] of [[L,U,Z-.075],[U,M,rear],[M,R,Z-.075]])
  box((l+r)/2,(H+B)/2,(back+z)/2,r-l,H-B,z-back,pale)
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
 const windowMesh=new T.Mesh(new T.BoxGeometry(M-a,(top-bot)*Math.hypot(1,slope),.01),new T.MeshStandardMaterial({color:0x182025,transparent:true,opacity:.5,roughness:.13}))
 windowMesh.position.set((a+M)*.5,(top+bot)*.5,depth((top+bot)*.5,-.017))
 windowMesh.rotation.x=-Math.atan(slope);scene.add(windowMesh)
 windowMesh.material.depthWrite=false
 windowMesh.name='TURN 155 · safety glazing'
 const W=M-a,C=(a+M)*.5
 // Rubber seals and returns close the perimeter, even at grazing angles.
 for(const x of [a+.009,M-.009])slab(x-.01,x+.01,top,bot,-.004,.058,ink)
 for(const y of [top-.009,bot+.009])slab(a,M,y+.01,y-.01,-.004,.058,ink)
 for(const x of [a-.014,M+.014])
  box(x,1.341,-6.965,.028,.88,.504,0x565858)
 box(C,1.354,rear+.009,W,.845,.018,0x474744)
 box(C,1.718,-6.965,W,.041,.504,dark)
 box(C,1.094,-6.902,W,.05,.596,0x424341)
 // A single three-jaw chuck recessed behind the glass. The rear hub
 // seats in the right cheek and the bar is clamped between the jaws.
 const axis=-6.916,height=1.397
 const shaft=(u,v,r,c)=>rod([M-u,height,axis],[M-v,height,axis],r,c)
 shaft(-.015,.041,.145,dark)
 shaft(.04,.143,.127,steel)
 shaft(.075,.083,.129,gray)
 shaft(.142,.157,.116,gray)
 shaft(.156,.16,.055,ink)
 shaft(.149,.371,.027,steel)
 for(let i=0;i<3;i++){
  const ang=i*2*Math.PI/3
  const radial=(u,r)=>[M-u,height+r*Math.cos(ang),axis+r*Math.sin(ang)]
  const rotation=new T.Quaternion().setFromAxisAngle(new V(1,0,0),ang)
  for(const [d,r,w,h,c] of [[.164,.074,.023,.08,dark],[.189,.05,.031,.046,steel],[.178,.09,.008,.034,gray]])
   batch(cube,c,...radial(d,r),w,h,.033,rotation)
  rod(radial(.182,.09),radial(.186,.09),.006,ink)
  const y=height+.089*Math.cos(ang+1.047),z=axis+.089*Math.sin(ang+1.047)
  screw([M-.157,y,z],[-1,0,0],.006)
 }
 // Carriage, cross-slide and leadscrew share the spindle depth datum.
 const tool=a+.109
 for(const z of [axis-.085,axis+.085]){
  box(C,1.144,z,W,.057,.045,gray)
  box(C,1.175,z,W,.009,.032,steel)
 }
 rod([a,1.149,axis+.156],[M,1.149,axis+.156],.014,steel)
 for(let j=0;j<32;j++){
  const x=a+.009+j*.017
  rod([x,1.149,axis+.156],[x+.005,1.149,axis+.156],.015,ink)
 }
 box(tool,1.208,axis+.052,.166,.06,.272,0x45484c)
 box(tool,1.247,axis+.061,.144,.018,.192,steel)
 box(tool,1.29,axis+.053,.098,.082,.109,dark)
 box(tool+.041,1.324,axis+.027,.138,.018,.023,steel)
 for(let x of [tool-.032,tool+.032])for(let z of [axis+.019,axis+.086])screw([x,1.332,z])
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
 })
 workshopFrame('racks',verts,()=>{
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
   // Controller hardware is assembled in calibration.js
  }
 }
 })
 workshopFrame('benchArm',verts,()=>{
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
 box(-1.102,1.02,-1.91,.128,.056,.11,yellow)
 rod([-1.102,1.043,-1.91],[-1.102,1.094,-1.91],.029,red)
 box(-1.155,1.016,-2.16,.104,.052,.085,steel)
 wire(ink,.007,[-1.071,1.017,-1.882],[-1.02,1.012,-1.933],[-.998,1.021,-2.072],[-.984,.949,-2.005],[-.981,.556,-1.959])
 box(-1.273,.998,-2.225,.192,.005,.286,0xf5f6f3,.26)
 rod([-1.307,1.006,-2.308],[-1.208,1.006,-2.186],.006,0x485069)
 })
 // Camera 09/10: pendant on the assembly side of the near gate post.
 // The fence is at x=3.603. Keep the opening between both curtains clear.
 const padZ=-3.278
 box(3.65,1.106,padZ,.047,.192,.106,ink)
 box(3.638,1.106,-3.386,.042,.06,.237,steel)
 box(3.699,1.098,padZ,.071,.072,.058,ink)
 rod([3.721,1.105,padZ-.062],[3.721,1.105,padZ+.062],.036,steel)
 for(const sign of [-1,1]){
  screw([3.674,1.106+sign*.068,padZ],[1,0,0],.008)
  box(3.759,.931,padZ+sign*.071,.128,.026,.039,ink)
  box(3.818,.949,padZ+sign*.071,.014,.047,.039,ink)
 }
 for(const h of [1.105,1.219])box(3.631,h,-3.482,.057,.015,.045,steel)
 rod([3.622,.934,-3.141],[3.655,.934,-3.141],.015,black)
 // Keep shell and panel texture together in cradle coordinates.
 const padFrame=[0,0,3.763,padZ,1,1,1,0,1.097]
 workshopFrame(padFrame,verts,()=>{
  box(0,0,0,.081,.31,.236,ink)
  box(-.044,-.013,0,.017,.239,.176,black)
  box(.041,0,0,.009,.291,.223,black)
  patch('kuka',[[.046,.135,.108],[.046,.135,-.108],[.046,-.135,-.108],[.046,-.135,.108]])
  for(const d of [-1,1]){
   box(.006,-.032,d*.116,.073,.217,.014,black)
   box(.019,-.145,d*.085,.058,.025,.066,dark)
   box(.018,.146,d*.086,.056,.022,.065,dark)
  }
  rod([.005,.15,-.058],[.005,.164,-.058],.027,yellow)
  rod([.005,.164,-.058],[.005,.186,-.058],.021,red)
  rod([0,-.15,.033],[0,-.181,.033],.013,black)
 })
 wire(black,.006,[3.763,.918,padZ+.033],[3.76,.847,-3.225],[3.707,.787,-3.192],[3.675,.843,-3.139],[3.651,.934,-3.141])
 block(3.723,padZ,.207,.254)
 // Safety sign clipped to the post immediately beside the pendant.
 box(3.652,1.16,-3.45,.023,.166,.102,white)
 patch('ear',[[3.665,1.24,-3.4],[3.665,1.24,-3.5],[3.665,1.08,-3.5],[3.665,1.08,-3.4]])
 workshopFrame('kiosk',verts,()=>{
 // The upper instrument and yellow mobile cabinet seen across the assembly station.
 const x=-.479,z=-1.64
 box(x,1.018,z,.499,.391,.477,white)
 box(x,1.019,z+.239,.454,.334,.009,ink)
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
 })
 workshopFrame('backdrop',verts,()=>{
  // Rear instrument enclosure and the two-wheel unit visible behind the turner.
 box(-1.287,1.118,-7.761,1.019,2.236,.148,ink)
 box(-1.287,1.118,-7.677,.954,2.162,.026,0xc4965c)
 for(let i=0;i<7;i++)box(-1.572+i*.073,2.131,-7.656,.024,.038,.013,ink)
 for(let h of [1.23,1.351,1.507])box(-.884,h,-7.646,.18,.065,.036,steel)
 })
 workshopFrame('wheels',verts,()=>{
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
 })
 workshopFrame('tripod',null,()=>{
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

 })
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
