function buildRelief(wire){
 const verts=[],uvs=[]
 function patch(id,points,crop=[0,0,1,1]){
  const [x,y,w,h]=relief.uv[id], [a,b,c,d]=crop
  const uv=[[a,b],[c,b],[c,d],[a,d]]
  for(const j of [0,3,1,1,3,2]){
   verts.push(...points[j]);uvs.push((x+1+uv[j][0]*(w-2))/1536,1-(y+1+uv[j][1]*(h-2))/1536)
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
 workshopFrame('kiosk',verts,()=>{
 // Camera 08 and 01, service side of the assembly PC
 face('fans',-.343,1.021,-1.387,.158,.316,1,0)
 face('cable',-.529,1.058,-1.388,.187,.224,1,0)
 face('plate',-.48,1.018,-1.838,.425,.33,-1,0)
 box(-.617,.938,-1.324,.157,.239,.128,ink)
 top('supply',-.617,1.06,-1.324,.156,.126,1,0)
 for(const x of [-.43,-.255])box(x,1.02,-1.373,.008,.339,.014,white)
 for(let i=0;i<3;i++)wire(i===2?steel:ink,.004,[-.518+i*.029,1.212,-1.41],[-.554+i*.019,1.157,-1.351],[-.623,1.059,-1.295-i*.01],[-.579,.839,-1.272],[-.398,.838,-1.326+i*.02],[-.424,1.082,-1.381])
 face('harness',-.459,1.663,-2.491,.381,.711,1,0)
 for(let j=0;j<4;j++){
  let x=-.641+j*.054
  box(x,1.421,-2.47,.048,.129,.04,steel)
  for(let y of [1.375,1.46])rod([x,y,-2.446],[x,y,-2.432],.011,ink)
  wire(j%2?blue:ink,.004,[x,1.438,-2.431],[x-.02,1.427,-2.346],[x+.063,1.344,-2.406],[x+.101,1.279,-2.406])
 }
 })
 workshopFrame('benchArm',verts,()=>{
 // Back of the assembly display, VESA plate and service loop
 const n=Math.sin(.536),c=Math.cos(.536)
 face('mount',-2.745-.027*n,1.472,-2.152-.027*c,.56,.336,-c,n)
 box(-2.775,1.451,-2.212,.142,.096,.067,ink,.536)
 for(let x of [-2.809,-2.749])for(let y of [1.411,1.486])rod([x,y,-2.218],[x,y,-2.253],.007,steel)
 wire(ink,.006,[-2.64,1.308,-2.247],[-2.654,1.13,-2.309],[-2.622,.859,-2.449],[-2.538,.759,-2.758],[-2.476,.827,-2.991])
 top('keys',-2.081,1.041,-2.236,.459,.149,1,0)
 box(-1.768,1.013,-2.207,.062,.036,.106,ink)
 top('knob',-1.768,1.033,-2.207,.061,.103,1,0)
 // Three individual bench tools. Two open ends, socket and sliding jaw.
 for(let i=0;i<3;i++){
  const x=-2.22+i*.137,z=-2.802+i*.006
  box(x,1.001,z,.019,.012,.167,i===1?ink:steel)
  box(x,1.008,z,.009,.003,.123,i===1?steel:ink)
  if(i===1){
   box(x,1.01,z-.09,.062,.032,.038,steel)
   box(x+.019,1.01,z-.12,.021,.031,.034,ink)
   for(let j=0;j<6;j++)rod([x-.024+j*.006,1.018,z-.086],[x-.021+j*.006,1.018,z-.086],.009,ink)
  }else{
   for(let s of [-1,1])box(x+s*.016,1.001,z-.094,.013,.014,.049,steel,-s*.25)
   rod([x,.995,z+.085],[x,1.01,z+.085],.019,steel)
   rod([x,1.01,z+.085],[x,1.012,z+.085],.01,ink)
  }
 }
 })
 workshopFrame('island',verts,()=>{
 // True depth on the two sides of the analytics island
 for(let x of [2.606,3.654]){
  face('back',x<3?2.417:3.269,1.134,-3.483,.826,.392,1,0)
  face('back',x,1.186,-2.805,.736,.43,-1,0)
  for(let s of [-1]){
   let z=-2.833
   box(x,1.137,z,.144,.151,.058,steel)
   rod([x,.804,z],[x,1.158,z],.024,steel)
   for(let j=0;j<2;j++)wire(ink,.004,[x+.123+j*.026,1.048,z],[x+.158,.916,z+s*.115],[x+.038,.795,z+s*.132],[x-.077,.812,z+s*.283],[x-.031,.796,z+s*.323])
  }
 }
 face('pcback',4.09,.964,-3.314,.187,.359,-1,0)

 })

 workshopFrame('bench',verts,()=>{
 // Raised socket set in workshop, and separate spanner tray
 box(-.948,.94,9.548,.243,.069,.428,ink)
 top('chrome',-.948,.977,9.548,.422,.235,0,-1)
 face('sockets',-1.349,.989,7.802,.506,.082,0,-1)
 for(let j=0;j<13;j++){
  let z=7.581+.036*j
  rod([-1.289,.947,z],[-1.289,1.011+j*.004,z],.011+j*.00032,steel)
  rod([-1.289,1.011+j*.004,z],[-1.289,1.013+j*.004,z],.007+j*.00026,ink)
 }

 })
 workshopFrame('cnc',verts,()=>{
 // CNC interior seen through the tinted window, spindle, bed, lead screw and cross-slide
 face('metal',-2.22,1.351,-6.742,.514,.396,1,0)
 for(let z of [-6.663,-6.555]){
  box(-2.221,1.171,z,.482,.039,.033,steel)
  box(-2.221,1.194,z,.482,.01,.019,ink)
 }
 rod([-2.423,1.219,-6.537],[-1.997,1.219,-6.537],.013,steel)
 for(let j=0;j<25;j++){
  let x=-2.391+.015*j
  rod([x,1.219,-6.537],[x+.005,1.219,-6.537],.015,ink)
 }
 rod([-2.335,1.394,-6.582],[-2.123,1.394,-6.582],.028,steel)
 for(let x of [-2.394,-2.289])for(let z of [-6.653,-6.57])
  rod([x,1.272,z],[x,1.293,z],.011,steel)

 })
 const map=new T.TextureLoader().load(relief.image)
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






// Surface-constrained isotropic Gaussians, with fitted color and a mechanical depth prior.
// Only the front hemisphere is visible. Sort once along the housing normal.
function installFanField(){
 const raw=atob(fanField),p=[],rgb=[]
 const order=Array.from({length:raw.length/4},(_,i)=>i).sort((a,b)=>raw.charCodeAt(a*4+3)-raw.charCodeAt(b*4+3))
 for(const i of order){
  p.push(-.343+((i%60+.5)/60-.5)*.158,1.021+(.5-(Math.floor(i/60)+.5)/120)*.316,-1.386+.016*raw.charCodeAt(4*i+3)/255)
  for(let j=0;j<3;j++)rgb.push(raw.charCodeAt(4*i+j)/255)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('radiance',new T.Float32BufferAttribute(rgb,3))
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{height:{value:720}},
 vertexShader:`attribute vec3 radiance;
 uniform float height;
 varying vec3 shade;
 void main(){
 vec4 q=modelViewMatrix*vec4(position,1.);
 gl_Position=projectionMatrix*q;
 float sigma=height*.5*projectionMatrix[1][1]*.00186/max(.03,-q.z);
 gl_PointSize=clamp(6.*sigma,1.,96.);
 shade=radiance;
 }`,
 fragmentShader:`varying vec3 shade;
 void main(){
 vec2 d=(gl_PointCoord-.5)*6.;
 float a=.93*exp(-.5*dot(d,d));
 if(a<.012)discard;
 gl_FragColor=vec4(pow(shade,vec3(2.2)),a);
 #include <colorspace_fragment>
 }`})
 const field=new T.Points(g,mat)
 field.name='Assembly fan Gaussians'
 field.onBeforeRender=r=>{mat.uniforms.height.value=r.domElement.height}
 scene.add(field)
 const center=new V(-.343,1.021,-1.38)
 field.applyMatrix4(assemblyMatrix('kiosk'));center.applyMatrix4(assemblyMatrix('kiosk'))
 field.userData.update=()=>{field.visible=cam.position.z>center.z && (cam.position.z-center.z)>.25*Math.abs(cam.position.x-center.x)&&cam.position.distanceToSquared(center)<6.25&&!location.search.includes('splats=0')}
 field.userData.update()
 return field
}
