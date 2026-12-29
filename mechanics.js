// Rigid mechanisms in metres. The reference geometry stays in CAD coordinates.
// World matrices drive the visible link, its local finish, attachments and radiance.
const Mech=(()=>{
 const M=THREE.Matrix4,Vec=THREE.Vector3,rad=Math.PI/180,tau=Math.PI*2
 const base=(x,y,z,yaw)=>new M().makeRotationY(yaw).multiply(new M().makeRotationX(-Math.PI/2)).setPosition(x,y,z)
 const about=(p,axis,a)=>{
  const m=new M().makeRotationAxis(axis,a)
  return m.setPosition(p.clone().sub(p.clone().applyMatrix4(m)))
 }
 const bytes=s=>Uint8Array.from(atob(s),v=>v.charCodeAt(0)).buffer
 const paint=(color,metalness=.16,roughness=.32)=>new THREE.MeshStandardMaterial({color,metalness,roughness,envMapIntensity:.78})
 function mesh(parent,g,m,x=0,y=0,z=0){
  const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.userData.moving=true
  o.frustumCulled=true;parent.add(o);return o
 }
 // A compact single draw per rigid assembly. Smooth normals on cylinders, hard
 // shoulders and edge highlights on machined sections are retained on merging.
 function part(parent,emit,metal=.35,rough=.32){
  let pos=[],col=[],nrm=[],idx=[]
  function add(geom,c,x,y,z,rx=0,ry=0,rz=0){
   geom.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
   let count=pos.length/3,colors=new THREE.Color(c),g=geom.attributes
   pos.push(...g.position.array);nrm.push(...g.normal.array)
   for(let i=0;i<g.position.count;i++)col.push(colors.r,colors.g,colors.b)
   for(let n of geom.index.array)idx.push(n+count)
   geom.dispose()
  }
  const B=(x,y,z,w,h,d,c,rx,ry,rz)=>add(new THREE.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz)
  const C=(x,y,z,r,h,c,rx,ry,rz,seg=20)=>add(new THREE.CylinderGeometry(r,r,h,seg),c,x,y,z,rx,ry,rz)
  const R=(x,y,z,r,t,c,rx,ry,rz)=>add(new THREE.TorusGeometry(r,t,7,32),c,x,y,z,rx,ry,rz)
  emit(B,C,R,add)
  let g=new THREE.BufferGeometry()
  for(let [key,a] of [['position',pos],['normal',nrm],['color',col]])g.setAttribute(key,new THREE.Float32BufferAttribute(a,3))
  g.setIndex(idx)
  let mat=paint(0xffffff,metal,rough);mat.vertexColors=true
  return mesh(parent,g,mat)
 }
 function lock(o,m){
  o.matrixAutoUpdate=false;o.matrix.copy(m);o.matrixWorldNeedsUpdate=true
 }
 // A deformable cable sleeve through eyelets fixed to the correct links.
 function harness(parent,rig,anchors,r,color){
  const rings=(anchors.length-1)*5+1,sides=7,pts=anchors.map(()=>new Vec())
  const path=new THREE.CatmullRomCurve3(pts),geo=new THREE.BufferGeometry(),ix=[]
  const attrib=()=>new THREE.BufferAttribute(new Float32Array(rings*sides*3),3).setUsage(THREE.DynamicDrawUsage)
  const p=attrib(),n=attrib()
  for(let j=0;j<rings-1;j++)for(let k=0;k<sides;k++){
   const a=j*sides+k,b=j*sides+(k+1)%sides
   ix.push(a,b,a+sides,b,b+sides,a+sides)
  }
  geo.setIndex(ix);geo.setAttribute('position',p);geo.setAttribute('normal',n)
  const sleeve=mesh(parent,geo,paint(color,.13,.42));sleeve.frustumCulled=false
  const centers=Array.from({length:rings},()=>new Vec()),up=new Vec(),a=new Vec(),b=new Vec(),v=new Vec()
  return ()=>{
   anchors.forEach(([l,x,y,z],i)=>pts[i].set(x,y,z).applyMatrix4(rig.world[l]))
   centers.forEach((p,i)=>path.getPoint(i/(rings-1),p))
   up.set(.21,.89,.39)
   for(let i=0;i<rings;i++){
    const ctr=centers[i]
    a.subVectors(centers[Math.min(rings-1,i+1)],centers[Math.max(i-1,0)]).normalize()
    b.crossVectors(a,up).normalize();up.crossVectors(b,a)
    for(let j=0;j<sides;j++){
     v.copy(up).multiplyScalar(Math.cos(tau*j/sides)).addScaledVector(b,Math.sin(tau*j/sides))
     n.setXYZ(i*sides+j,v.x,v.y,v.z);v.multiplyScalar(r).add(ctr)
     p.setXYZ(i*sides+j,v.x,v.y,v.z)
    }
   }
   n.needsUpdate=p.needsUpdate=true
  }
 }
 function hand(rig){
  const g=new THREE.Group();rig.group.add(g)
  const dark=0x232c33,grey=0xbfc9cf
  part(g,(B,C,R)=>{
   for(let [x,r,w,c] of [[.006,.035,.012,grey],[.019,.032,.015,dark],[.029,.034,.005,grey],[.036,.028,.012,dark]])C(x,0,0,r,w,c,0,0,Math.PI/2)
   B(.061,0,0,.042,.102,.048,dark);B(.082,0,0,.009,.101,.039,grey)
   B(.063,0,.0245,.022,.049,.003,0x3189ad)
   for(let s of [-1,1]){
    B(.077,0,s*.019,.014,.112,.007,0x656f77)
    for(let j of [-1,1])C(.059,j*.038,s*.024,.004,.004,grey,Math.PI/2)
    C(.049,s*.052,.006,.006,.013,steel);C(.049,s*.059,.006,.005,.003,0x333b43)
   }
  })
  const fingers=[-1,1].map(s=>part(g,(B,C)=>{
   B(.09,-s*.012,0,.012,.036,.031,0x77818c)
   B(.12,s*.011,0,.057,.01,.026,dark)
   B(.135,s*.002,0,.026,.010,.023,0x353838)
   for(let i of [0,1])C(.104+i*.013,s*.016,0,.003,.003,grey)
  },.33,.3))
  rig.hand=g
  // Gripping datum is 136 mm from the face of the adapter.
  rig.setHand=(q,width)=>{
   lock(g,rig.world[6].clone().multiply(rig.mount))
   fingers.forEach((f,i)=>f.position.y=(i?1:-1)*(width/2+.003))
   rig.tcp.set(.136,0,0).applyMatrix4(g.matrix)
   rig.gap=width
  }
 }
 function arm(key,name,parts,x,y,z,yaw,options={}){
  const data=linkData[key],N=data.rest.length
  const group=new THREE.Group();group.name=name;group.userData.articulated=true;scene.add(group)
  const origin=base(x,y,z,yaw),prev=base(...data.capture).invert()
  const axes=data.axes.map(a=>[new Vec(...a.slice(0,3)),new Vec(...a.slice(3)).normalize()])
  let links=data.axes.map(()=>[]),surf=[],world=links.map(()=>new M()),mats=world.map(()=>new M())
  // Preserve smooth normals within a link but never average across a joint.
  let arrays=links.map(()=>({p:[],c:[],i:[]}))
  // Keep both original FR3 fingers. Their four CAD spans share link 8
  // with the palm but translate on opposed linear guides.
  const pinch=key==='fr3',jaws=[]
  if(pinch)for(let i=0;i<2;i++)arrays.push({p:[],c:[],i:[]})
  const shades=data.occlusion?new Uint8Array(bytes(data.occlusion)):null
  let vertexBase=0
  parts.forEach(([c,ps,fs],k)=>{
   const vertices=new Int16Array(bytes(ps)),faces=new Uint16Array(bytes(fs)),color=new THREE.Color(c)
   let v=0,f=0
   for(const [link,n,count] of data.spans[k]){
    let bin=link
    if(pinch&&link===N){
     for(let j=v;j<v+n;j++)if(vertices[j*3+2]<.26*20000){
      bin=N+(vertices[j*3+1]<0?1:2);break
     }
    }
    let dst=arrays[bin],off=dst.p.length/3
    for(let j=0;j<3*n;j++)dst.p.push(vertices[3*v+j]/20000)
    for(let j=0;j<n;j++){
     // Hemispherical ray occlusion is stored per vertex, not projected into the room.
     const a=shades?shades[vertexBase+v+j]/255:0
     const gain=1-Math.min(.81,.91*a)
     dst.c.push(color.r*gain,color.g*gain,color.b*gain)
    }
    for(let j=0;j<count;j++)dst.i.push(faces[f+j]-v+off)
    v+=n;f+=count
   }
   vertexBase+=v
  })
  for(let [i,a] of arrays.entries()){
   if(!a.i.length)continue
   const g=new THREE.BufferGeometry()
   g.setAttribute('position',new THREE.Float32BufferAttribute(a.p,3))
   g.setAttribute('color',new THREE.Float32BufferAttribute(a.c,3))
   g.setIndex(a.i);g.computeVertexNormals()
   const mat=paint(0xffffff,.115,.308)
   mat.userData.cad=true;mat.vertexColors=true
   const o=mesh(group,g,mat);o.name=name+' · '+i
   if(i>N){
    o.userData.jaw=i===N+1?-1:1
    jaws.push(o)
   }else{
    o.userData.link=i;links[i].push(o);surf.push(o)
   }
  }
  const rig={key,name,x,y,z,yaw,world,mats,group,links,surf,tcp:new Vec(),rest:data.rest.slice(),revision:0,loom:[],axes,add:(j,obj)=>links[j].push(obj)}
  rig.mount=new M().makeRotationY((key==='abb'?62:32.2)*rad).setPosition(axes[N][0])
  if(options.tool)hand(rig)
  if(pinch){
   rig.jaws=jaws
   rig.setHand=(q,width)=>{
    rig.gap=width
    rig.tcp.copy(axes[N][0]).applyMatrix4(world[N])
    for(let o of jaws){
     const shift=o.userData.jaw*(width/2-.0239)
     lock(o,world[N].clone().multiply(new M().makeTranslation(0,shift,0)))
    }
   }
  }
  rig.pose=(q=rig.rest,width=pinch?.0478:.118,travel=0)=>{
   if(rig.q&&q.every((v,i)=>Math.abs(v-rig.q[i])<1e-7)&&rig.width===width&&rig.travel===travel)return
   let m=origin.clone();m.elements[14]+=travel
   for(let i=0;i<=N;i++){
    if(i){let [p,a]=axes[i-1];m.multiply(about(p,a,rad*(q[i-1]-data.rest[i-1])))}
    world[i].copy(m);mats[i].multiplyMatrices(m,prev)
    for(const obj of links[i])lock(obj,m)
   }
   rig.q=q.slice();rig.width=width;rig.travel=travel;rig.revision++
   rig.setHand?.(q,width)
   for(const update of rig.loom)update()
  }
  rig.wire=(anchors,r,c=0x181c20)=>{const sync=harness(group,rig,anchors,r,c);rig.loom.push(sync);sync()}
  rig.pose()
  return rig
 }
 // Elbow-up branch of the two three-axis positioning chains and the spherical
 // wrist. The J1/J6 directions on the KR are reversed by its URDF origins.
 function solve(rig,target,slide=0,roll=0){
  const [x,y,z]=target,abb=rig.key==='abb',sign=abb?1:-1
  const dx=x-rig.x,dz=z-rig.z-slide
  let yaw=Math.atan2(-dz,dx)-rig.yaw
  yaw=Math.atan2(Math.sin(yaw),Math.cos(yaw))*sign
  const r=Math.hypot(dx,dz)-(abb?.05:.025),h=y+.226-rig.y-(abb?.544:.400)
  const a=abb?.425:.560,b=abb?Math.hypot(.425,.040):Math.hypot(.515,.025)
  let cos=(r*r+h*h-a*a-b*b)/(2*a*b)
  if(Math.abs(cos)>1+1e-6)throw Error('Out of reach '+rig.name+' '+target)
  const bend=Math.acos(Math.max(-1,Math.min(1,cos))),offset=Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend))
  const shoulder=(abb?Math.atan2(r,h):Math.atan2(-h,r))-offset
  const elbow=bend+(abb?-Math.atan2(.425,.040):Math.atan2(.025,.515))
  return [yaw/rad,shoulder/rad,elbow/rad,0,90-(shoulder+elbow)/rad,sign*roll]
 }
 // Planar elbow branch of the 7-DoF arm, with joints 3 and 5 neutral.
 // The 82.5 mm offsets are part of the links, not extra tool reach.
 // J7 keeps the fingertips parallel to the pockets. The final -45 is the
 // fixed hand adapter in this CAD file, not an eighth driven joint.
 function fr3Vertical(rig,x,y,z){
  const dx=x-rig.x,dz=z-rig.z,angle=Math.atan2(-dz,dx)
  const r=Math.hypot(dx,dz)-.088,h=y+.211-rig.y-.333
  const a=Math.hypot(.316,.0825),b=Math.hypot(.384,.0825)
  const cosine=(r*r+h*h-a*a-b*b)/(2*a*b)
  if(Math.abs(cosine)>1)throw Error('FR3 pose out of reach')
  const elbow=Math.acos(cosine)
  const q2=Math.atan2(r,h)-Math.atan2(b*Math.sin(elbow),a+b*cosine)-Math.atan2(.0825,.316)
  const q4=-elbow-Math.atan2(.0825,.316)-Math.atan2(.0825,.384)
  return [(angle-rig.yaw)/rad,q2/rad,0,q4/rad,0,(q2-q4)/rad,45+angle/rad,-45]
 }
 return {arm,part,mesh,lock,paint,solve,fr3Vertical,rad,tau}
})()
