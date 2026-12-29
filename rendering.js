function lightRoom(){
 // A local reflection environment for painted housings and machined parts.
 const reflection=tex(1024,512,(g,w,h)=>{
  const grad=g.createLinearGradient(0,0,0,h)
  for(const [t,c] of [[0,'#e1dacf'],[.39,'#a6a4a2'],[.52,'#7d827f'],[.64,'#404449'],[1,'#938b84']])grad.addColorStop(t,c)
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  for(let y of [81,144,189])for(let x=0;x<w;x+=128){
   g.fillStyle='#fffdf5';g.fillRect(x,y,76,17)
   g.fillStyle='#bab9b4';g.fillRect(x+35,y,3,17)
  }
  for(let j=0;j<5;j++){g.fillStyle='#edf8ff';g.fillRect(658+j*44,190,39,100)}
 })
 reflection.mapping=T.EquirectangularReflectionMapping
 scene.environment=reflection
 const hemi=new T.HemisphereLight(0xfff7ee,0xfff2ed,.72)
 scene.add(hemi);indoorLight()
 const sun=new T.DirectionalLight(0xfff6ed,1.09)
 sun.position.set(2.85,14,-2.1);sun.target.position.set(4,0,0);scene.add(sun,sun.target)
 const edge=Math.min(renderer.capabilities.maxTextureSize,matchMedia('(pointer:coarse)').matches?1536:3072)
 sun.shadow.mapSize.set(edge,edge)
 Object.assign(sun.shadow.camera,{left:-9.7,right:9.7,top:9.3,bottom:-9.3,near:.5,far:35})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.bias=-.000102;sun.shadow.normalBias=.008
 sun.castShadow=true
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 // Architecture and display poses are stationary. Keep the moving carrier separate.
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
 const fill=new T.DirectionalLight(0xe0efff,.29);fill.position.set(4,4,7);scene.add(fill)
 scene.traverse(o=>{
  if(!o.isMesh||o.material.isMeshBasicMaterial||o.material.transparent)return
  o.receiveShadow=true
  o.castShadow=!o.userData.overhead&&o.material!==materials.ceiling&&o.material!==materials.plaster&&!o.userData.moving&&o.geometry.type!=='PlaneGeometry'
 })
}



// Static proximity field in metres. Two blur radii for contact and broad occlusion.
function buildField(){
 const X=256,Y=52,Z=232,N=X*Y*Z
 let a=new Float32Array(N),b=new Float32Array(N)
 const data=new Uint8Array(4*N),bounds=new T.Box3(),matrix=new T.Matrix4()
 scene.updateMatrixWorld()
 scene.traverse(o=>{
  if(!o.isMesh||o.material.transparent||o.material.isMeshBasicMaterial||o.userData.moving)return
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
  for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){
   if(o.isInstancedMesh){o.getMatrixAt(i,matrix);matrix.premultiply(o.matrixWorld)}
   else matrix.copy(o.matrixWorld)
   bounds.copy(o.geometry.boundingBox).applyMatrix4(matrix)
   const l=bounds.min,h=bounds.max
   // Skip diagonal braces, long rails and complex CAD beyond a local bounding volume.
   if((h.x-l.x)>.45&&(h.z-l.z)>.45&&h.y-l.y>.45)continue
   const x0=Math.max(0,Math.floor(l.x*12+80)),x1=Math.min(X,Math.ceil(h.x*12+80))
   const y0=Math.max(0,Math.floor(l.y*12+4)),y1=Math.min(Y,Math.ceil(h.y*12+4))
   const z0=Math.max(0,Math.floor(l.z*12+104)),z1=Math.min(Z,Math.ceil(h.z*12+104))
   const weight=Math.min(1,.24+10*Math.min(h.x-l.x,h.y-l.y,h.z-l.z))
   for(let z=z0;z<z1;z++)for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
    let k=x+X*(y+Y*z);a[k]=Math.max(a[k],weight)
   }
  }
 })
 for(let z=0;z<Z;z++)a.fill(1,z*X*Y,z*X*Y+4*X)
 function blur(n,stride,r){
  for(let j=0;j<N;j+=n*stride)for(let k=j;k<j+stride;k++){
   let sum=0
   for(let i=0;i<r;i++)sum+=a[k+i*stride]
   for(let i=0,p=k;i<n;i++,p+=stride){
    if(i+r<n)sum+=a[p+r*stride]
    if(i>r)sum-=a[p-(r+1)*stride]
    b[p]=sum/(2*r+1)
   }
  }
  ;[a,b]=[b,a]
 }
 for(let channel=0;channel<2;channel++){
  let r=channel?4:1
  for(let pass=0;pass<2;pass++){blur(X,1,r);blur(Y,X,r);blur(Z,X*Y,r)}
  for(let k=0;k<N;k++)data[4*k+channel]=Math.min(255,a[k]*255+.5)
 }
 const field=new T.Data3DTexture(data,X,Y,Z)
 field.minFilter=field.magFilter=T.LinearFilter;field.needsUpdate=true
 return field
}
function indoorLight(){
 if(!renderer.capabilities.isWebGL2)return
 const baked=bakeTextures(),field=buildField(),seen=new Set()
 scene.traverse(o=>{
  const m=o.material
  if(!m?.isMeshStandardMaterial||seen.has(m))return
  seen.add(m)
  const boxShape=o.isInstancedMesh&&o.geometry===cube&&m!==materials.plaster&&m!==materials.ceiling
  const prior=m.onBeforeCompile, floor=o.geometry.type==='PlaneGeometry'&&o.rotation.x===-Math.PI/2
  m.customProgramCacheKey=()=>String(prior)+m.transparent+(m===materials.timber)+(m===materials.plaster)+(m===materials.ceiling)+(m===materials.blind)+floor+boxShape+!!m.userData.screen+!!o.userData.moving+(m===materials.metal)+!!m.userData.cad+(m.userData.badge?.key||"")
  m.onBeforeCompile=shader=>{
   prior(shader)
   Object.assign(shader.uniforms,baked,reflectPass.uniforms,motionLight.uniforms)
   if(m.transparent){
    shader.uniforms.reflectWeight=m.userData.reflection
    shader.uniforms.film={value:m.userData.film||0}
   }
   shader.uniforms.labField={value:field}
   shader.vertexShader='varying vec3 labPos,finishPosition;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    vec4 pointLab=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     pointLab=instanceMatrix*pointLab;
    #endif
    labPos=(modelMatrix*pointLab).xyz;
    finishPosition=${o.userData.moving?'position':'labPos'};
    #include <project_vertex>`)
   shader.fragmentShader='uniform sampler2D patina,glassBuffer; uniform mat4 glassPV; uniform float reflectWeight,film; varying vec3 labPos,finishPosition; uniform highp sampler3D labField;\n'+probeShader+cellShadowShader+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 wn=inverseTransformDirection(normal,viewMatrix);
    vec3 uvw=labPos*12.+vec3(80.,4.,104.);
    vec3 dims=vec3(256.,52.,232.);
    float closeAO=texture(labField,(uvw+wn*2.1)/dims).r;
    float wideAO=texture(labField,(uvw+wn*4.2)/dims).g;
    float visibility=exp(-1.40*closeAO-1.08*wideAO);
    float wx=min(abs(labPos.x+1.045),max(0.,abs(labPos.x-6.9)-2.77));
    float wz=labPos.z+6.26;
    float day=exp(-.17*wx*wx-.078*wz*wz)*smoothstep(-2.06,-1.87,labPos.x);
    outgoingLight+=diffuseColor.rgb*vec3(.164,.289,.494)*day*(.76-.48*wn.z);
    float aperture=exp(-.22*pow(abs(labPos.x+1.061),2.)-.172*wz*wz);
    outgoingLight+=vec3(.075,.146,.283)*aperture*max(.0,wn.y)*(.21+.79*smoothstep(.35,.92,-normalize(labPos-cameraPosition).z));
    ${floor?'outgoingLight+=vec3(.145,.273,.43)*day*pow(max(0.,normalize(cameraPosition-labPos).z),2.);':''}
    visibility=mix(visibility,sqrt(visibility),smoothstep(2.42,3.05,labPos.y));
    float workshop=smoothstep(3.3,4.9,labPos.z);
    float spill=exp(-.18*pow(abs(labPos.x+1.045),2.)-.082*wz*wz);
    outgoingLight+=diffuseColor.rgb*(vec3(.118,.18,.29)*spill+vec3(.144,.107,.092)*workshop);
    // Upper surfaces use the offline irradiance atlas. The alpha channel identifies desk height.
    vec2 uvDeck=(labPos.xz+vec2(6.,8.8))/vec2(20.,36.);
    if(labPos.y<.008 && wn.y>.7){
     vec3 lit=texture2D(surfaceLight,uvDeck).rgb*1.635;
     visibility=mix(visibility,1.,.52);
     outgoingLight*=mix(vec3(1.),clamp(lit,vec3(.14),vec3(1.25)),.75);
    }else if(wn.y>.82 && labPos.y>.68 && labPos.y<1.03){
     vec4 lm=texture2D(surfaceLight,uvDeck+vec2(0.,.5));
     float tableY=.66+(lm.a*255.-128.)/325.;
     float deck=1.-smoothstep(.005,.014,abs(labPos.y-tableY));
     outgoingLight*=mix(vec3(1.),clamp(lm.rgb*1.635,vec3(.17),vec3(1.25)),deck*.86);
    }
    outgoingLight*=vec3(1.175,1.075,1.004)*mix(.94,1.12,smoothstep(.05,.8,labPos.y))*visibility;
    ${m.userData.screen?`
     vec3 ref=reflect(normalize(labPos-cameraPosition),wn);
     vec2 ceilingP=labPos.xz+ref.xz*(3.061-labPos.y)/max(.01,ref.y);
     vec2 lampD=abs(mod(ceilingP+vec2(3.11,1.812),2.44)-1.22);
     float glint=exp(-dot(lampD*vec2(4.3,1.45),lampD*vec2(4.3,1.45)));
     outgoingLight+=vec3(1.,.88,.76)*glint*.73*smoothstep(.092,.32,ref.y)*(1.-smoothstep(9.,14.,abs(ceilingP.y)));
    `:''}
    vec3 rayLab=normalize(labPos-cameraPosition);
    vec3 onWindow=cameraPosition+rayLab*((cameraPosition.z+6.26)/max(.01,-rayLab.z));
    vec2 deltaWindow=(onWindow.xy-vec2(-1.035,1.55))*vec2(.55,.47);
    outgoingLight+=vec3(.042,.091,.148)*exp(-dot(deltaWindow,deltaWindow))*smoothstep(.5,.95,-rayLab.z)*(1.-smoothstep(3.7,5.6,cameraPosition.z))*smoothstep(-2.06,-1.87,cameraPosition.x)*(1.-smoothstep(1.9,4.5,cameraPosition.x));
    ${floor?`
     vec3 floorRay=reflect(rayLab,wn);
     vec2 lampUV=labPos.xz+floorRay.xz*3.061/max(.08,floorRay.y);
     vec2 sep=abs(mod(lampUV+vec2(3.11,1.812),2.44)-1.22);
     float reflection=exp(-dot(sep*vec2(2.6,1.09),sep*vec2(2.6,1.09)));
     outgoingLight+=vec3(.065,.058,.051)*reflection*smoothstep(.18,.54,floorRay.y)*visibility;
    `:''}
    // Glare compensation near the window when looking toward the darker aisle.
    outgoingLight*=cellShadow(labPos,wn);
    float nearGlass=1.-smoothstep(-6.6,-3.3,cameraPosition.z);
    float towardDoor=smoothstep(.15,.95,viewMatrix[2][2]*-1.);
    outgoingLight*=1.-.285*nearGlass*towardDoor;
    float enter=smoothstep(.48,.92,viewMatrix[2][2])*(1.-smoothstep(1.5,5.,cameraPosition.x));
    float work=smoothstep(3.27,4.17,labPos.z);
    float analysis=smoothstep(3.45,5.1,labPos.x)*(1.-work);
    vec3 bounce=vec3(1.118,1.114,1.11)+vec3(.147,.129,.083)*work+vec3(.255,.207,.173)*analysis;
    bounce+=vec3(.261,.268,.273)*enter;
    outgoingLight*=bounce;
    float shine=exp(-.29*pow(abs(labPos.x+1.026),2.)-.095*wz*wz)*enter;
    outgoingLight+=shine*(.055+.412*max(wn.y,0.)+.09*abs(wn.x))*vec3(.216,.435,.848);
    ${m.userData.cad?'outgoingLight*=vec3(.657,.685,.702)*mix(.64,1.05,smoothstep(-.82,.84,wn.y));':''}
    ${m.transparent?glassShader:""}
    // Smooth shoulder to keep detail on pale equipment under the luminaires.
    vec3 excess=max(outgoingLight-.62,0.);
    outgoingLight=min(outgoingLight,vec3(.62))+.38*(1.-exp(-excess/.38));
    // Smooth response fitted to 96 matched perspectives. Preserve dark seams,
    // limit channel gain on specular highlights and keep the floor exposure.
    // No camera IDs are used. Every weight is continuous in world space.
    ${m.transparent?'':`
     vec3 response=sqrt(max(vec3(0.),outgoingLight));
     float mid=.22+.78*smoothstep(.047,.29,dot(response,vec3(.299,.587,.114)));
     vec2 eyeD=cameraPosition.xz-vec2(-1.18,-5.68);
     float windowKey=exp(-dot(eyeD*eyeD,vec2(.153,.127)));
     vec2 dmD=cameraPosition.xz-vec2(.94,4.87);
     float dimDM=exp(-dot(dmD*dmD,vec2(.105,.55)));
     float upSide=smoothstep(3.32,3.79,labPos.z)*(1.-.47*smoothstep(3.04,4.93,labPos.x));
     vec3 tune=vec3(.775,.653,.534)+vec3(.018,-.011,-.036)*analysis;
     tune-=vec3(.46,.458,.408)*upSide+.16*dimDM+1.048*windowKey+.117*enter;
     tune+=${m===materials.plaster?'vec3(.073,.149,.189)':m===materials.blind?'vec3(.325,.315,.274)':floor?'vec3(-.491,-.464,-.409)':m===materials.ceiling?'vec3(-.498,-.457,-.405)':'vec3(-.013)'};
     tune-=.089*(1.-smoothstep(.15,.22,abs(labPos.y-.85)));
     // Less blue flare under the raised blind. The north benches are
     // partially backlit through the lowered shades.
     tune+=vec3(.122,.069,.043)*analysis*(1.-smoothstep(-3.4,.7,labPos.z));
     tune-=vec3(.08,.17,.238)*exp(-.45*dot(eyeD-vec2(1.82,3.69),eyeD-vec2(1.82,3.69)));
     tune*=1.-.13*shine;
     vec3 mapped=response+mid*clamp(tune,-.51,.845)*response*(1.-response);
     outgoingLight=mapped*mapped;
    `}
    #include <opaque_fragment>`)
   const brushed=m===materials.metal
   const lacquer=!!o.userData.moving
   shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     vec2 finishUV=vec2(finishPosition.x+finishPosition.z,finishPosition.y+.37*finishPosition.z-.22*finishPosition.x);
     vec3 wear=texture2D(patina,finishUV*1.32).rgb;
     vec3 grainLab=texture2D(giFinish,finishUV*2.2).rgb-.5;
     roughnessFactor=clamp(roughnessFactor+${brushed?'grainLab.r*.34': 'grainLab.g*.14'},.085,1.);
     ${m===materials.plaster||m===materials.ceiling||m===materials.cloth?'':`
      float handle=1.-smoothstep(1.65,2.35,labPos.y);
      float scuff=wear.r*handle*mix(.25,1.,smoothstep(.02,.15,max(diffuseColor.r,diffuseColor.g)));
      roughnessFactor+=.24*scuff+.079*(wear.g-.24);
      diffuseColor.rgb*=1.-handle*(.045*wear.g+.145*scuff);
      diffuseColor.rgb+=scuff*${brushed?'.115':lacquer?'.038':'.051'};
      ${boxShape?`
       vec3 ds=halfExtent-abs(localP);
       float rim=min(max(ds.x,ds.y),min(max(ds.x,ds.z),max(ds.y,ds.z)));
       float chip=(1.-smoothstep(.001,.005,rim))*smoothstep(.12,.72,wear.b+.22*wear.g)*handle;
       diffuseColor.rgb=mix(diffuseColor.rgb,${m===materials.timber?'vec3(.51,.31,.13)':'vec3(.32,.33,.32)'},chip*.74);
       roughnessFactor-=chip*.1;
      `:''}
      roughnessFactor=clamp(roughnessFactor,.09,.97);
     `}
     ${m.map?'roughnessFactor+=.13*(.55-dot(sampledDiffuseColor.rgb,vec3(.333)));':''}
    `).replace('#include <lights_fragment_maps>',`
     vec3 nLab=inverseTransformDirection(geometryNormal,viewMatrix);
     vec3 flux=texture(giLight,(labPos*9.+vec3(60.,3.,85.2)+nLab*1.95)/vec3(192.,39.,174.)).rgb;
     flux=flux*flux*3.;
     irradiance+=PI*min(vec3(1.18),flux*.55);
     radiance+=reflectedRoom(geometryNormal,geometryViewDir,material.roughness)*${brushed?'1.42':lacquer?'1.17':floor?'1.1':'.87'};
    `)
   if(m.userData.badge){
    const {decal,key}=m.userData.badge
    const abb=key==='abb'
    shader.uniforms.badge={value:decal}
    shader.fragmentShader='uniform sampler2D badge;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
     #include <map_fragment>
     vec2 rel=finishPosition.xz-${abb?'vec2(.605,.681)':'vec2(.649,.891)'};
     vec2 ab=${abb?'vec2(.777146,-.62932)':'vec2(.997314,-.073238)'};
     vec2 labelUV=vec2(-sign(finishPosition.y)*dot(ab,rel),dot(vec2(-ab.y,ab.x),rel))/${abb?'vec2(.101,.041)':'vec2(.152,.045)'}+.5;
     float printMask=texture2D(badge,labelUV).a*smoothstep(.029,.046,abs(finishPosition.y));
     diffuseColor.rgb=mix(diffuseColor.rgb,${abb?'vec3(.67,.012,.006)':'vec3(.055,.022,.009)'},printMask);
    `)
   }
   if(floor)shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
     #include <map_fragment>
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.50,.47),.12);
    `)
   // Round the lighting normals within a few mm of each machined edge.
   if(boxShape){
    const vary='varying vec3 localP,halfExtent,axisX,axisY,axisZ;\n'
    shader.vertexShader=vary+shader.vertexShader.replace('pointLab=instanceMatrix*pointLab;',`
      vec3 scaleLab=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      halfExtent=scaleLab*.5;
      localP=position*scaleLab;
      mat3 rot=mat3(modelViewMatrix)*mat3(instanceMatrix);
      axisX=rot[0]/scaleLab.x;axisY=rot[1]/scaleLab.y;axisZ=rot[2]/scaleLab.z;
      pointLab=instanceMatrix*pointLab;`)
    shader.fragmentShader=vary+shader.fragmentShader.replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      float radius=min(.004,min(halfExtent.x,min(halfExtent.y,halfExtent.z))*.45);
      vec3 edge=sign(localP)*smoothstep(vec3(0.),vec3(radius),abs(localP)-halfExtent+radius);
      vec3 rounded=mat3(axisX,axisY,axisZ)*edge;
      normal=normalize(normal+.86*(rounded-vNormal));
    `)
   }
  }
 })
}
