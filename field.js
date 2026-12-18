// Multi-view radiance on the original KR10 CAD surface. The offscreen render
// contains premultiplied sRGB. The opaque CAD pass resolves exact occlusion.
function buildCellField(data,targets,label,amount,stationsUsed){
 const state=scene.userData[label]={enabled:!new URLSearchParams(location.search).has('mesh'),active:false,count:data.count}
 if(!renderer.capabilities.isWebGL2||!targets.length)return ()=>{}
 const N=data.count, half=new Uint16Array(Uint8Array.from(atob(data.data),x=>x.charCodeAt(0)).buffer)
 const height=Math.ceil(N/256), padded=new Uint16Array(height*256*28)
 padded.set(half)
 const tex=new T.DataTexture(padded,1792,height,T.RGBAFormat,T.HalfFloatType)
 tex.needsUpdate=true
 const origin=new V(...data.origin), xyz=new Float32Array(N*3)
 for(let i=0;i<N;i++)for(let j=0;j<3;j++)xyz[3*i+j]=T.DataUtils.fromHalfFloat(half[i*28+j])
 const geo=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(2,2))
 geo.instanceCount=N
 const order=new T.InstancedBufferAttribute(new Float32Array(N),1).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('gsId',order)
 const bins=new Int32Array(2048),depth=new Uint16Array(N),last=new V(9,9,9)
 function sort(){
  const e=cam.matrixWorld.elements
  if(Math.abs(last.x-e[8])+Math.abs(last.y-e[9])+Math.abs(last.z-e[10])<.003)return
  last.set(e[8],e[9],e[10]);bins.fill(0)
  for(let i=0;i<N;i++){
   const j=i*3,d=Math.max(0,Math.min(2047,1024+Math.floor(960*(xyz[j]*e[8]+xyz[j+1]*e[9]+xyz[j+2]*e[10]))))
   bins[d]++;depth[i]=d
  }
  for(let i=0,m=0;i<2048;i++){const a=bins[i];bins[i]=m;m+=a}
  for(let i=0;i<N;i++)order.array[bins[depth[i]]++]=i
  order.needsUpdate=true
 }
 const size=new T.Vector2(),canvasSize=new T.Vector2()
 const rt=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 const alpha={value:0}
 const mat=new T.ShaderMaterial({depthWrite:false,depthTest:false,transparent:true,uniforms:{dataTex:{value:tex},origin:{value:origin},viewportPx:{value:size}},
 vertexShader:`
 attribute float gsId;
 uniform highp sampler2D dataTex;
 uniform vec3 origin;
 uniform vec2 viewportPx;
 varying vec2 delta;
 varying vec4 shade;
 void main(){
  int i=int(gsId);ivec2 t=ivec2((i%256)*7,i/256);
  vec4 a=texelFetch(dataTex,t,0),b=texelFetch(dataTex,t+ivec2(1,0),0),c=texelFetch(dataTex,t+ivec2(2,0),0);
  vec4 d=texelFetch(dataTex,t+ivec2(3,0),0),e=texelFetch(dataTex,t+ivec2(4,0),0),f=texelFetch(dataTex,t+ivec2(5,0),0),g=texelFetch(dataTex,t+ivec2(6,0),0);
  vec3 worldPos=origin+a.xyz;
  vec3 dir=normalize(cameraPosition-worldPos);
  shade=vec4(clamp(d.yzw+dir.x*e.xyz+dir.y*vec3(e.w,f.xy)+dir.z*vec3(f.zw,g.x),0.,1.),d.x);
  vec4 eye=viewMatrix*vec4(worldPos,1.);
  if(eye.z>-.05){gl_Position=vec4(2.,2.,2.,1.);return;}
  mat3 basis=mat3(viewMatrix)*transpose(mat3(vec3(a.w,b.xy),vec3(b.zw,c.x),c.yzw));
  float focal=projectionMatrix[1][1]*viewportPx.y*.5;
  vec3 Jx=(vec3(1.,0.,-eye.x/eye.z)*basis)*(-focal/eye.z);
  vec3 Jy=(vec3(0.,1.,-eye.y/eye.z)*basis)*(-focal/eye.z);
  float xx=dot(Jx,Jx),xy=dot(Jx,Jy),yy=dot(Jy,Jy);
  float l=sqrt(xx+.22),m=xy/l;
  delta=position.xy*3.25;
  vec2 offset=mat2(l,m,0.,sqrt(max(.001,yy+.22-m*m)))*delta;
  gl_Position=projectionMatrix*eye;
  gl_Position.xy+=2.*offset/viewportPx*gl_Position.w;
 }`,
 fragmentShader:`
 varying vec2 delta;
 varying vec4 shade;
 void main(){
  float r=dot(delta,delta);
  if(r>10.5)discard;
  gl_FragColor=vec4(shade.rgb,shade.a*exp(-.5*r));
 }`})
 const layer=new T.Scene(),quad=new T.Mesh(geo,mat)
 quad.frustumCulled=false;layer.add(quad)
 for(const target of targets){
 const m=target.material,prior=m.onBeforeCompile,cache=m.customProgramCacheKey()
 m.customProgramCacheKey=()=>cache+'-gs'+label
 m.onBeforeCompile=shader=>{
  prior(shader)
  Object.assign(shader.uniforms,{cellRadiance:{value:rt.texture},cellScale:{value:canvasSize},cellWeight:alpha})
  shader.fragmentShader='uniform sampler2D cellRadiance; uniform vec2 cellScale; uniform float cellWeight;\n'+shader.fragmentShader.replace('#include <colorspace_fragment>',`
   #include <colorspace_fragment>
   if(cellWeight>0.){
    vec4 gs=texture2D(cellRadiance,gl_FragCoord.xy/cellScale);
    vec2 dp=vec2(1.25)/cellScale;
    vec4 avg=(texture2D(cellRadiance,(gl_FragCoord.xy/cellScale)+dp)+texture2D(cellRadiance,(gl_FragCoord.xy/cellScale)-dp)+texture2D(cellRadiance,(gl_FragCoord.xy/cellScale)+vec2(dp.x,-dp.y))+texture2D(cellRadiance,(gl_FragCoord.xy/cellScale)-vec2(dp.x,-dp.y)))*.25;
    gs=mix(gs,avg,.55);
    vec3 col=gs.rgb/max(.001,gs.a);
    float valid=smoothstep(.23,.94,gs.a)*${label==='cellGS'?'smoothstep(.03,.27,col.r-col.b)':'smoothstep(.25,.58,min(col.g,col.r))'};
    gl_FragColor.rgb=mix(gl_FragColor.rgb,col,valid*cellWeight);
   }`)
 }
 m.needsUpdate=true
 }
 const deltaCam=new V(),refs=stationsUsed.map(p=>new V(...p).sub(origin).normalize())
 const fr=new T.Frustum(),pv=new T.Matrix4(),bound=new T.Sphere(origin,.94),old=new T.Color()
 const prev=new T.Matrix4()
 return ()=>{
  state.active=false;alpha.value=0
  if(!state.enabled||photo)return
  const dist=cam.position.distanceTo(origin)
  if(dist>=6.5||cam.position.z>3.5||cam.position.x>2.9)return
  cam.updateMatrixWorld();pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  if(!fr.setFromProjectionMatrix(pv).intersectsSphere(bound))return
  state.active=true
  deltaCam.subVectors(cam.position,origin).normalize()
  let best=-1
  for(const ref of refs)best=Math.max(best,deltaCam.dot(ref))
  alpha.value=amount*(.23+.77*T.MathUtils.smoothstep(best,.79,.998))*(1-T.MathUtils.smoothstep(dist,4.8,6.5))
  renderer.getDrawingBufferSize(canvasSize)
  const scale=Math.min(1,1440/canvasSize.x)
  size.copy(canvasSize).multiplyScalar(scale).round()
  if(prev.equals(pv)&&rt.width===size.x&&rt.height===size.y)return
  prev.copy(pv);sort();rt.setSize(size.x,size.y)
  const opacity=renderer.getClearAlpha();renderer.getClearColor(old)
  renderer.setRenderTarget(rt);renderer.setClearColor(0,0)
  renderer.render(layer,cam)
  renderer.setRenderTarget(null);renderer.setClearColor(old,opacity)
 }
}

let fields
function installFields(){return [
 buildCellField(kukaGS,scene.getObjectByName('KUKA KR 10 R1100-2').children.slice(1),'cellGS',.69,reference([1,6,7,8,12])),
 buildCellField(abbGS,scene.getObjectByName('ABB IRB 1300-11/0.9').children.slice(1),'abbGS',.68,reference([1,6,7,12])),
 buildCellField(fr3GS,scene.getObjectByName('Franka Research 3').children.slice(2),'fr3GS',.58,reference([1,7,8,12]))
]}
function reference(ids){return ids.map(i=>[stations[i-1][1],1.7,stations[i-1][2]])}
function drawCellField(){if(!fields)fields=installFields();for(const update of fields)update()}
function switchGS(){
 if(!renderer.capabilities.isWebGL2)return
 const value=!scene.userData.cellGS.enabled
 for(const id of ['cellGS','abbGS','fr3GS'])scene.userData[id].enabled=value
 toast(value?tr('Multi-view Gaussians on','已启用多视角高斯渲染'):tr('Multi-view Gaussians off','已关闭多视角高斯渲染'))
}
