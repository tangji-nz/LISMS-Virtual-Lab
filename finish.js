// Channel masks in linear space: fine scratches, handling marks, chipped edges.
function finishMasks(){
 let seed=72341
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const map=tex(1024,1024,(g,w,h)=>{
  g.fillStyle='#000';g.fillRect(0,0,w,h);g.globalCompositeOperation='lighter'
  for(let i=0;i<200;i++){
   const x=random()*w,y=random()*h,r=10+random()*86
   const grad=g.createRadialGradient(x,y,0,x,y,r)
   grad.addColorStop(0,'rgba(0,255,0,.29)');grad.addColorStop(1,'rgba(0,255,0,0)')
   g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)
  }
  for(let j=0;j<520;j++){
   g.save();g.translate(w*random(),h*random());g.rotate(random()*Math.PI)
   for(let i=0;i<1+random()*6;i++){
    const span=4+random()**3*99,y=random()*12
    g.strokeStyle='rgba(255,0,0,'+(.17+random()*.58)+')'
    g.lineWidth=.4+random()*1.2;g.beginPath();g.moveTo(0,y)
    g.quadraticCurveTo(.6*span,y+random()*4,span,y+2);g.stroke()
   }
   g.restore()
  }
  for(let j=0;j<11000;j++){
   const x=w*random(),y=h*random()
   g.fillStyle='rgba(0,0,255,'+(.35+random()*.62)+')'
   g.fillRect(x,y,random()**4*14+1,random()*4+1)
  }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.NoColorSpace
 return map
}
// One off-axis capture shared by the nearest visible observation window.
// The pane is the near clipping plane. Only the observer's side is reflected.
function setupGlass(){
 const glass=scene.children.filter(o=>o.material?.isMeshStandardMaterial&&o.material.transparent)
 const windows=glass.filter(o=>o.userData.observation)
 const rt=new T.WebGLRenderTarget(640,360,{depthBuffer:true})
 const eye=new T.PerspectiveCamera(),frustum=new T.Frustum(),pv=new T.Matrix4()
 let current=null,last=new V(100,0,0),lastTime=-100
 for(const o of glass){
  o.material.depthWrite=false
  o.material.userData.reflection={value:0}
 }
 function update(time){
  if(!renderer.capabilities.isWebGL2||photo)return
  cam.updateMatrixWorld()
  frustum.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
  let target=null,best=5
  for(const o of windows){
   const d=cam.position.distanceTo(o.position)
   if(d<best&&frustum.intersectsObject(o)){best=d;target=o}
  }

  if(current&&current!==target)current.material.userData.reflection.value=0
  const changed=current!==target;current=target
  if(!target)return
  const fade=T.MathUtils.smoothstep(5-best,0,1.2)
  target.material.userData.reflection.value=fade*(target.position.z>6.78?.54:1)
  if(!changed&&time-lastTime<500&&(time-lastTime<24||cam.position.distanceToSquared(last)<.000025))return
  const {width:w,height:h,depth:d}=target.geometry.parameters
  const center=target.position,n=w<d?new V(1,0,0):new V(0,0,1)
  const delta=cam.position.clone().sub(center)
  if(delta.dot(n)<0)n.negate()
  const dist=delta.dot(n)
  if(dist<.085){target.material.userData.reflection.value=0;return}
  const width=Math.max(w,d)
  eye.position.copy(cam.position).addScaledVector(n,-2*dist)
  eye.lookAt(eye.position.clone().add(n));eye.updateMatrixWorld()
  const offset=center.clone().applyMatrix4(eye.matrixWorldInverse)
  const near=dist+.036,k=near/dist
  eye.projectionMatrix.makePerspective((offset.x-width/2)*k,(offset.x+width/2)*k,(offset.y+h/2)*k,(offset.y-h/2)*k,near,45)
  eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert()
  matrix.value.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
  for(const o of glass)o.visible=false
  renderer.setRenderTarget(rt);renderer.render(scene,eye);renderer.setRenderTarget(null)
  for(const o of glass)o.visible=true
  last.copy(cam.position);lastTime=time
 }
 const matrix={value:new T.Matrix4()}
 return {update,uniforms:{glassPV:matrix,glassBuffer:{value:rt.texture},patina:{value:finishMasks()}}}
}
const glassShader=`
 vec3 incident=normalize(labPos-cameraPosition);
 float angle=abs(dot(wn,incident));
 float fres=.052+.8*pow(1.-angle,5.);
 vec3 ray=reflect(incident,wn);
 vec3 localSky=reflectedRoom(normal,normalize(vViewPosition),.155);
 vec4 pp=glassPV*vec4(labPos,1.);
 vec2 coords=.5+.5*pp.xy/max(.001,pp.w);
 vec3 planar=texture2D(glassBuffer,clamp(coords,.003,.997)).rgb;
 vec2 lightHit=labPos.xz+ray.xz*(3.061-labPos.y)/max(.01,ray.y);
 vec2 grid=abs(mod(lightHit+vec2(3.11,1.812),2.44)-1.22);
 float lamp=exp(-dot(grid*vec2(6.1,1.47),grid*vec2(6.1,1.47)))*smoothstep(.12,.45,ray.y);
 vec3 reflected=mix(localSky*.77+lamp*.59,planar*.61+localSky*.31+lamp*1.29,reflectWeight);
 float strength=clamp(.061+fres*.89+opacity*.209+.17*lamp+.143*reflectWeight,.075,.83);
 diffuseColor.a=strength;
 outgoingLight=reflected*vec3(.79,.93,.9)+vec3(.014,.025,.027);
 // Tinted observation glass at the testbed. Clear office doors mainly
 // transmit the scene behind them. Keep a genuine moving reflection.
 if(film>.95){
  diffuseColor.a=.716+.205*fres;
  outgoingLight=.262*reflected*vec3(.69,.84,.66)+vec3(.009,.014,.006);
 }else if(film>.1){
  diffuseColor.a=.078+.56*fres+lamp*.16;
  outgoingLight=reflected*vec3(.87,.96,.97)+.023;
 }
`



// Text-free desktop backgrounds for the two lit DM displays seen from camera 05.
function desktopMap(terrain){
 return tex(768,432,(g,w,h)=>{
  const grad=g.createLinearGradient(0,0,0,h)
  grad.addColorStop(0,terrain?'#657e9c':'#b2cde4')
  grad.addColorStop(.58,terrain?'#f4bb88':'#deebf6')
  grad.addColorStop(1,terrain?'#4d6b89':'#c3dcec')
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  if(terrain){
   for(let j=0;j<5;j++){
    g.fillStyle=['#af8173','#736770','#515568','#394958','#1c2e44'][j]
    g.beginPath();g.moveTo(0,h)
    for(let x=0;x<=w;x+=4){
     let y=175+j*42+Math.sin(.015*x+j)*21+Math.cos(.027*x+2*j)*14+Math.cos(.31*x)*3
     g.lineTo(x,y)
    }
    g.lineTo(w,h);g.fill()
   }
  }else{
   g.fillStyle='#f6f8fa';g.fillRect(85,46,596,334)
   g.fillStyle='#4375ab';g.fillRect(85,45,596,17)
   for(let i=0;i<18;i++){
    g.fillStyle=i%3?'#c4cfdb':'#899cad'
    g.fillRect(111,77+16*i,82+Math.sin(i)*24,5)
    g.fillRect(265,77+16*i,198+Math.cos(i)*106,4)
   }
  }
  g.fillStyle='#25344b';g.fillRect(0,h-18,w,18)
  for(let i=0;i<8;i++){g.fillStyle=['#d8edf9','#4087b8','#e7b452'][i%3];g.fillRect(302+i*21,h-15,12,12)}
 })
}
