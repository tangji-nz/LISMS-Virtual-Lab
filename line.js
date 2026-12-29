// Layout obtained by horizontal rectification of 0061, 0063, 0065, 0068
// and 0024. Distances on the return line use arc length, never spline time.
function makeReturn(){
 const pts=[[.158,-2.00],[.189,-2.194],[.304,-2.394],[.505,-2.593],
 [.57,-2.727],[.593,-2.885],[.559,-3.061],[.476,-3.191],[.259,-3.41],
 [.18,-3.565],[.158,-3.759],[.158,-4.155]]
 for(let i=1;i<=10;i++){let a=Math.PI*i/10;pts.push([.66-.502*Math.cos(a),-4.155-.502*Math.sin(a)])}
 pts.push([1.162,-3.84],[1.162,-3.42],[1.162,-2.97],[1.162,-2.51],[1.162,-1.95],[1.162,-1.475])
 for(let i=1;i<=10;i++){let a=Math.PI*i/10;pts.push([.66+.502*Math.cos(a),-1.475+.502*Math.sin(a)])}
 pts.push([.158,-1.73])
 const path=new THREE.CatmullRomCurve3(pts.map(([x,z])=>new THREE.Vector3(x,.864,z)),true)
 path.arcLengthDivisions=2400
 const L=path.getLength(),wrap=s=>(s%L+L)%L
 function at(s){
  const t=wrap(s)/L,p=path.getPointAt(t),v=path.getTangentAt(t)
  return {x:p.x,z:p.z,a:Math.atan2(v.x,v.z),dx:v.z,dz:-v.x}
 }
 // A datum at the loading eye and another at the KR light gate.
 function near(x,z){
  let best=1e3,s=0
  for(let i=0;i<2400;i++){
   let p=at(i*L/2400),d=Math.hypot(p.x-x,p.z-z)
   if(d<best){s=i*L/2400;best=d}
  }
  return s
 }
 const A=near(.272,-2.35),K=wrap(A+L*.5)
 return {path,L,at,A,K,stroke:wrap(K-A),wrap}
}

// Small stencilled serials are batched with the parent mesh, so they travel
// with the same physical part and pallet and add no extra texture or draw call.
function serialMark(B,id,x,y,z,h,col){
 const segments=['abcdef','bc','abdeg','abcdg','bcfg']
 const strokes=[[-.22,-.5,.22,-.5],[.24,-.46,.24,-.04],[.24,.04,.24,.46],
  [-.22,.5,.22,.5],[-.24,.04,-.24,.46],[-.24,-.46,-.24,-.04],[-.22,0,.22,0]]
 for(const [i,n] of [0,id].entries())for(const c of segments[n]){
  const [a,b,d,e]=strokes[c.charCodeAt(0)-97]
  B(x+h*((a+d)/2+(i-.5)*.85),y,z+h*(b+e)/2,(d-a+.135)*h,.00035,(e-b+.135)*h,col)
 }
}
function buildLines(route,staticProps,simulation){
 const {part,mesh,paint}=Mech,{L,at}=route
 // Moulded narrow interlocking slats. Both the joints and the embossed
 // tread advance over a continuous curved mesh, including the return bend.
 const material=new T.MeshStandardMaterial({color:0xfffdf7,roughness:.36,metalness:.04,side:T.DoubleSide})
 const tread=tex(768,256,(g,w,h)=>{
  g.fillStyle='#f5f2e9';g.fillRect(0,0,w,h)
  for(let i=0;i<4;i++){
   let y=i*64
   let stroke=(c,t,dy)=>{g.strokeStyle=c;g.lineWidth=t;g.beginPath()
    for(let [j,x] of [0,180,197,209,218,244,261,271,278,490,503,513,524,554,565,576,588,768].entries()){
     let d=[0,0,7,7,1,1,7,7,0,0,7,7,1,1,7,7,0,0][j]
     g.lineTo(x,y+dy+d)
    }
    g.stroke()
   }
   stroke('#d8d5c8',4,6);stroke('#fffefb',2.8,9);stroke('#a29c91',1.35,5)
   for(let x of [7,753]){g.fillStyle='#dad6c8';g.fillRect(x,y+11,9,51);g.fillStyle='#bcb5aa';g.fillRect(x,y+12,9,4)}
   for(let x of [4,764]){g.fillStyle='#726f6b';g.fillRect(x,y,4,61)}
  }
 })
 tread.wrapS=tread.wrapT=T.RepeatWrapping;tread.repeat.y=Math.round(L/.156);tread.anisotropy=8
 material.map=tread
 const v=[],c=[],uv=[],top=[],st=[]
 const sections=430
 function edge(k,u,h){
  let p=at(k*L/sections);return [p.x+p.dx*u,h,p.z+p.dz*u]
 }
 function band(i,a,b,d,e,color){
  let clr=new T.Color(color)
  for(let p of [edge(i,a,b),edge(i,d,e),edge(i+1,d,e),edge(i,a,b),edge(i+1,d,e),edge(i+1,a,b)]){
   v.push(...p);c.push(clr.r,clr.g,clr.b)
  }
 }
 for(let i=0;i<sections;i++){
  for(let [k,f] of [[i,-1],[i+1,-1],[i+1,1],[i,-1],[i+1,1],[i,1]]){
   top.push(...edge(k,.164*f,.864));uv.push((f+1)*.5,k/sections)
  }
  for(let f of [-1,1]){
   band(i,.164*f,.864,.164*f,.848,0xede9dc)
   band(i,.162*f,.848,.162*f,.827,0x5c5b59)
   band(i,.151*f,.827,.151*f,.745,0xb5b8b6)
   band(i,.152*f,.806,.152*f,.794,0x5f676a)
   band(i,.154*f,.747,.154*f,.73,0x969a98)
  }
  band(i,-.15,.731,.15,.731,0x767673)
  const p=at(L*i/sections)
  if(i%5===0)block(p.x,p.z,.287,.287)
  if(i%10===0){
   for(let f of [-1,1])rod(edge(i,.151*f,.77),edge(i,.156*f,.77),.0068,0x666967)
  }
 }
 function surface(v,m,colors,coords){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3))
  if(colors)g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  if(coords)g.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
  g.computeVertexNormals();const o=new T.Mesh(g,m);scene.add(o);return o
 }
 // The pitch is measured at the chain centreline. Flat area towards
 // the outside of a turn grows, opening a tapered gap between fingers.
 const deck=surface(top,material,null,uv),stretch=[]
 for(let i=0;i<sections;i++){
  for(let [j,sign] of [[i,-1],[i+1,-1],[i+1,1],[i,-1],[i+1,1],[i,1]]){
   const s=j*L/sections,h=.027,prev=at(s-h),next=at(s+h)
   const da=Math.atan2(Math.sin(next.a-prev.a),Math.cos(next.a-prev.a))
   stretch.push(Math.min(.47,Math.max(-.47,-.164*sign*da/(2*h))))
  }
 }
 deck.geometry.setAttribute('strain',new T.Float32BufferAttribute(stretch,1))
 material.onBeforeCompile=sh=>{
  sh.vertexShader='attribute float strain; varying float bend;\n'+sh.vertexShader.replace(
    '#include <begin_vertex>', '#include <begin_vertex>\n bend=strain;')
  sh.fragmentShader='varying float bend;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   float pitchCoord=4.*vMapUv.y;
   float d=abs(fract(pitchCoord+.59)-.5);
   float blendEdge=clamp(.68*fwidth(pitchCoord),.006,.32);
   float tooth=clamp(bend,0.,.48);
   float notch=(.009+.438*tooth/(1.+tooth))*smoothstep(.012,.074,min(vMapUv.x,1.-vMapUv.x));
   float openGap=1.-smoothstep(max(0.,notch-blendEdge),notch+blendEdge,d);
   float bevel=1.-smoothstep(notch,notch+.037+blendEdge,d);
   float shelf=smoothstep(-.15,.19,bend);
   diffuseColor.rgb*=1.-mix(.125,.338,shelf)*bevel;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.043,.04,.039),openGap*smoothstep(.005,.07,tooth)*.94);
  `)
 }

 surface(v,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.43,roughness:.35}),c)
 for(let s of [.07,1.22,1.74,2.92,3.59,4.45,5.41,6.38,7.5,L-.47]){
  let p=at(s),{x,z,a}=p
  box(x,.363,z,.061,.703,.063,steel,a)
  for(let u of [-1,1])box(x+p.dx*.032*u,.359,z+p.dz*.032*u,.003,.68,.016,0x677278,a)
  rod([x,.004,z],[x,.031,z],.122,steel)
  box(x,.702,z,.276,.066,.104,steel,a)
  for(let i=0;i<4;i++){let u=x+.092*Math.sin(i*1.57),w=z+.092*Math.cos(i*1.57);rod([u,.031,w],[u,.043,w],.008,ink)}
  shadow(x,z,.65,.65)
 }
 // Drive and service assembly under the front U-turn.
 for(let x of [.262,1.047]){
  for(let h of [.11,.614])box(x,h,-2.091,.038,.042,1.84,steel)
  for(let z of [-1.23,-2.86])box(x,.36,z,.038,.56,.038,steel)
 }
 for(let z of [-1.23,-2.86])box(.66,.11,z,.83,.055,.044,steel)
 for(let h of [.25,.42])box(.734,h,-1.802,.31,.065,.45,0x174959)
 box(.734,.46,-1.802,.274,.022,.385,0xf1eadb)
 rod([.718,.17,-1.95],[.718,.145,-1.58],.122,0x363e40)
 for(let i=0;i<12;i++)box(.719,.163,-1.9+i*.022,.292,.135,.01,0x48565a)
 for(let j=0;j<11;j++)box(1.11,.448,-2.31-j*.129,.16,.07,.115,j===6?steel:ink)
 box(1.12,.395,-2.98,.19,.036,1.47,steel)
 for(const s of [route.A,route.K]){
  const {x,z,dx,dz,a}=at(s)
  for(let f of [-1,1]){
   const u=x+.19*dx*f,b=z+.19*dz*f
   box(u,.812,b,.034,.194,.035,steel,a)
   box(u,.896,b,.042,.047,.054,ink,a)
   rod([u,.892,b],[u-dx*.024*f,.892,b-dz*.024*f],.009,0xf14b23)
  }
 }
 // West-wall open aluminium profile line. The pallet sits on two belts.
 const X=-1.517,Z=-3.296,len=4.08
 block(X,Z,.442,len)
 const wheels=[]
 const stripe=tex(128,512,(g,w,h)=>{
  g.fillStyle='#262829';g.fillRect(0,0,w,h)
  for(let j=0;j<512;j+=12){g.fillStyle='#3b3d3b';g.fillRect(0,j,w,3)}
  g.fillStyle='#bca16b';g.fillRect(0,20,w,12)
 })
 stripe.wrapT=T.RepeatWrapping;stripe.repeat.y=len/.354
 const beltMat=paint(0xffffff,.09,.49);beltMat.map=stripe
 for(let f of [-1,1]){
  let x=X+f*.204
  box(x,.453,Z,.048,.081,len,steel);box(x-f*.005,.49,Z,.048,.015,len,ink)
  box(x+f*.025,.456,Z,.003,.012,len,0x3b4141)
  box(x-f*.031,.48,Z,.045,.043,len,0x414141)
  let b=mesh(scene,new T.PlaneGeometry(.051,len),beltMat,x-f*.03,.504,Z)
  b.rotation.x=-Math.PI/2
  for(let k of [-1,1]){
   let z=Z+len*.5*k
   wheels.push(part(scene,(B,C)=>{
    C(x-f*.033,.46,z,.043,.057,0x454b4b,0,0,Math.PI/2)
    C(x+f*.014,.46,z,.035,.048,0x858c90,0,0,Math.PI/2)
    C(x+f*.045,.46,z,.016,.023,steel,0,0,Math.PI/2)
    B(x+f*.057,.46,z,.003,.007,.024,ink)
   }))
   let o=wheels.at(-1);o.geometry.translate(0,-.46,-z);o.position.set(0,.46,z)
  }
  for(let i=0;i<8;i++){
   let z=-1.37-.537*i
   box(x+f*.028,.456,z,.01,.067,.083,steel)
   for(let j of [-1,1])rod([x+f*.03,.457,z+j*.029],[x+f*.038,.457,z+j*.029],.005,ink)
  }
 }
 for(let z of [-1.338,-2.646,-3.206,-4.128,-5.232]){
  box(X,.422,z,.443,.042,.044,steel)
  for(let f of [-1,1]){
   box(X+.192*f,.227,z,.043,.387,.044,steel)
   box(X+.215*f,.222,z,.003,.351,.011,0x424850)
   rod([X+.192*f,.045,z],[X+.192*f,.008,z],.028,ink)
  }
 }
 shadow(X,Z,1.17,4.91)
 for(let i=0;i<3;i++){
  const z=-5.04+i*.55
  box(X,.16,z,.372,.288,.486,0x393e43)
  box(X,.304,z,.405,.036,.514,0x92b849)
  for(let j of [-1,1])box(X,.326,z+.194*j,.363,.013,.015,0x6a9936)
  for(let j=-2;j<3;j++)box(X+.188,.164,z+.088*j,.01,.226,.017,0x303537)
 }
 for(let z of [-1.66,-2.166]){
  box(X,.187,z,.386,.364,.463,0xb8804d);box(X,.371,z,.087,.008,.461,0xc89967)
  box(X+.194,.244,z,.005,.09,.141,0xe4e1dc)
 }
 box(X,.116,-3.51,.345,.216,.398,0xb0c3ca);box(X,.231,-3.51,.37,.035,.421,0xdde5e7)
 box(X+.185,.221,-3.51,.02,.053,.105,0x266394)
 for(let z of [-1.41,-2.68,-3.17,-5.26]){
  box(X-.242,.474,z,.062,.115,.054,ink);box(X-.206,.505,z,.03,.041,.062,orange)
 }
 rod([X-.15,.417,-5.28],[X+.158,.417,-5.28],.066,0x22477d)
 for(let j=0;j<11;j++)rod([X-.1+j*.016,.417,-5.28],[X-.093+j*.016,.417,-5.28],.074,0x386997)
 // Separate lift in the gap between the two belts. The two-stage shuttle
 // extends ABOVE the inside rail and either side of the raised lift pad.
 const stop=-2.92
 block(-1.058,stop,.543,.337)
 // Reserve the swept elbow space, including the intermediate swing poses.
 block(-.494,-2.504,1.15,.628)
 part(simulation,(B,C)=>{
  B(X,.318,stop,.283,.063,.328,0x415663)
  for(let f of [-1,1]){
   B(X+f*.152,.353,stop,.027,.134,.309,steel)
   const z=stop+f*.131
   B(-.988,.54,z,.398,.036,.041,0x415663)
   B(-.988,.557,z,.382,.006,.033,steel)
   for(let x of [-.855,-1.124]){
    B(x,.278,z,.046,.498,.047,steel)
    B(x,.28,z+.0235*f,.013,.452,.002,0x333943)
    B(x,.029,z,.08,.027,.066,ink)
    B(x,.521,z,.061,.025,.052,0x343b41)
   }
   B(-.898,.515,z,.064,.02,.053,yellow)
   C(-.807,.501,z,.026,.066,ink,Math.PI/2)
  }
  for(let x of [-.855,-1.124])B(x,.266,stop,.031,.032,.248,steel)
  B(-.974,.404,stop,.239,.112,.217,0x264767)
  C(X,.358,stop,.056,.171,0x4e5960)
  // Diffuse sensor aimed at the carrier below the lift datum.
  B(X-.243,.457,stop,.071,.067,.046,0x254962)
  B(X-.243,.493,stop,.039,.01,.026,yellow)
 })
 const lift=part(simulation,(B,C)=>{
  B(0,0,0,.224,.023,.145,0x525b5d)
  for(let f of [-1,1])B(.099*f,.0215,0,.017,.021,.143,0xe7a01d)
  C(0,-.036,0,.054,.05,steel)
 })
 const plunger=part(simulation,(B,C)=>C(0,.5,0,.035,1,0xb6c3ca))
 const extension=part(simulation,(B,C)=>{
  for(let f of [-1,1]){
   B(-1.016,.573,stop+f*.131,.352,.026,.037,steel)
   B(-1.016,.574,stop+f*.15,.349,.009,.002,0x36383b)
  }
 })
 const fork=part(simulation,(B,C)=>{
  B(.139,.6,0,.028,.025,.267,0x545f6b)
  for(let f of [-1,1]){
   B(-.009,.599, f*.131,.327,.026,.035,0x848f9c)
   for(let j of [-1,1]){
    B(j*.113,.62, f*.131,.052,.016,.034,0x393733)
    B(j*.113,.6275, f*.131,.049,.003,.035,0xe4ad37)
   }
   B(.144,.598,f*.15,.019,.023,.01,yellow)
  }
 })
 // When exploring the photo pose, show the four different reference pallets.
 function carrier(parent,marker,loop=false,id=0){
  return part(parent,(B,C,R)=>{
   let w=loop?.252:.39,d=loop?.29:.363
   B(0,.01,0,w,.02,d,loop?0x585d61:0x272624)
   B(0,.022,0,w-.017,.006,d-.016,marker)
   for(let i of [-1,1])for(let j of [-1,1]){
    C(i*(w/2-.024),.025,j*(d/2-.026),.005,.003,0x545459)
   }
   if(parent===simulation){
    C(0,.03,0,.068,.01,0x475665);R(0,.036,0,.05,.003,0xb9bfc2,Math.PI/2)
    C(0,.039,0,.014,.015,steel)
    for(let j of [-1,1])B(.085*j,.027,.074,.024,.006,.024,j<0?yellow:ink)
    if(id){
     B(.106,.026,.127,.094,.0013,.043,0x22343f)
     B(.071,.027,.127,.012,.0009,.031,id%2?0x167ab5:0xe57821)
     serialMark(B,id,.114,.0271,.127,.025,white)
    }
   }
  })
 }
 function samples(parent,n,colors){
  const o=part(parent,(B,C)=>{
   B(0,.035,0,.226,.018,.242,0x28262a)
   for(let i=0;i<n;i++){
    let x=(i-(n-1)/2)*.054
    C(x,.066,0,.016,.163,colors[i],Math.PI/2)
    for(let s of [-1,1]){B(x,.056,s*.094,.042,.04,.02,0x5e6261);C(x,.066,s*.095,.01,.045,steel,Math.PI/2)}
   }
  })
  return o
 }
 ;[[-1.854,white],[-2.79,0x727565],[-3.311,white],[-3.86,0x98866f]].forEach(([z,c],i)=>{
  let p=carrier(staticProps,c);p.position.set(X,.504,z)
  if(!i)p.add(samples(staticProps,3,[orange,steel,ink]))
  if(i===0||i===2){
   const f=part(p,(B)=>{B(.129,.026,.112,.079,.003,.079,ink);B(.129,.028,.112,.05,.003,.05,white);B(.129,.03,.115,.027,.002,.024,ink)})
  }
 })
 function onLoop(o,s){
  const p=at(s);o.position.set(p.x,.865,p.z);o.rotation.y=p.a
 }
 for(let [s,full] of [[route.A-.045,true],[route.K+.105,false]]){
  let p=carrier(staticProps,0x282629,true);onLoop(p,s)
  if(full)p.add(samples(staticProps,4,[0x32578d,0xcc302e,0x438240,0xd7a82c]))
 }
 const infeed=Array.from({length:4},(_,i)=>carrier(simulation,[white,0x898b80,white,0xb4a189][i],false,i+1))
 const loop=carrier(simulation,0x30353a,true),other=carrier(simulation,0x30353a,true)
 return {infeed,loop,other,fork,lift,step(distance,belt,dx,dy,index,raise=0,reach=0){
  tread.offset.y=-belt*tread.repeat.y/L;stripe.offset.y=distance/.354
  for(let o of wheels)o.rotation.x=distance/.043
  infeed.forEach((o,k)=>o.position.set(X+(index===k?dx:0),.504+(index===k?dy:0),-3.70-k*.465+distance))
  lift.position.set(X,.472+raise,stop);plunger.position.set(X,.348,stop);plunger.scale.y=.113+raise
  fork.position.set(-.975-reach,0,stop);extension.position.x=-.5*reach
  onLoop(loop,route.A+belt);onLoop(other,route.K+belt)
 }}
}
