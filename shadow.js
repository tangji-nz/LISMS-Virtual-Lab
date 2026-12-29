// Secondary depth pass restricted to articulated parts, fixtures that appear
// in demo mode and workpieces. The full-room static map stays cached.
function cellOcclusion(){
 const px=matchMedia('(pointer:coarse)').matches?768:1536
 const target=new T.WebGLRenderTarget(px,px,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true})
 target.depthTexture=new T.DepthTexture(px,px,T.UnsignedIntType)
 const depth=new T.MeshDepthMaterial({side:T.DoubleSide})
 const light=new T.OrthographicCamera(-2.78,2.78,2.78,-2.78,.1,10.1)
 light.layers.set(2)
 light.position.set(-.61,7.16,-4.77);light.lookAt(.49,.61,-3.33)
 light.updateMatrixWorld()
 const pv=new T.Matrix4().multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse)
 const uniforms={cellDepth:{value:target.depthTexture},cellProject:{value:pv},cellSun:{value:new V(-1.1,6.55,-1.44).normalize()}}
 scene.traverse(o=>{if(o.isMesh&&o.userData.moving&&!o.userData.indicator&&!o.material.transparent)o.layers.enable(2)})
 let key=''
 function update(){
  if(photo||cam.position.z>4.6||cam.position.x>8.5)return
  const state=factory.sim.visible?'motion'+demo.time:'home'
  if(state===key)return
  const override=scene.overrideMaterial,back=scene.background,auto=renderer.shadowMap.needsUpdate
  renderer.shadowMap.needsUpdate=false
  scene.overrideMaterial=depth;scene.background=null
  renderer.setRenderTarget(target);renderer.render(scene,light)
  renderer.setRenderTarget(null)
  scene.overrideMaterial=override;scene.background=back
  renderer.shadowMap.needsUpdate=auto
  key=state
 }
 return {update,uniforms}
}
const cellShadowShader=`
uniform sampler2D cellDepth;
uniform mat4 cellProject;
uniform vec3 cellSun;
float cellShadow(vec3 p,vec3 normalLab){
 if(p.x< -2.5||p.x>3.62||p.z< -6.25||p.z>-.36||p.y>2.38)return 1.;
 vec3 q=(cellProject*vec4(p+normalLab*.0022,1.)).xyz*.5+.5;
 vec2 edge=min(q.xy,1.-q.xy);
 float fade=smoothstep(0.,.053,min(edge.x,edge.y));
 float slope=dot(normalLab,cellSun);
 if(fade==0.||slope<-.15)return 1.;
 // An inexpensive blocker estimate increases penumbra as a part lifts.
 float h=max(0.,10.*(q.z-textureLod(cellDepth,q.xy,0.).r));
 float rad=.0044+min(h*.115,.062);
 vec2 tap=vec2(rad*.285/5.56,0.);
 float block=0.;
 float bias=.0015+.004*(1.-clamp(slope,0.,1.));
 for(int i=0;i<12;i++){
  vec2 uv=q.xy+tap;
  float height=10.*(q.z-textureLod(cellDepth,uv,0.).r);
  float cutoff=bias+length(tap)*5.56*max(0.,1.-slope);
  block+=smoothstep(cutoff,cutoff+.004,height)*(.60+.40*exp(-max(0.,height)*4.));
  tap=mat2(-.737369,.67549,-.67549,-.737369)*tap*(1.+.9/(2.*float(i)+2.));
 }
 return 1.-fade*smoothstep(-.14,.48,slope)*(.44/12.)*block;
}
`
