// Decode baked radiance and the twelve equirectangular specular probes only once.
function bakeTextures(){
 const light=new T.Data3DTexture(new Uint8Array(192*39*174*4).fill(93),192,39,174)
 light.minFilter=light.magFilter=T.LinearFilter;light.needsUpdate=true
 const photos=new T.DataArrayTexture(new Uint8Array(512*256*12*4).fill(122),512,256,12)
 photos.wrapS=T.RepeatWrapping;photos.generateMipmaps=true
 photos.minFilter=T.LinearMipMapLinearFilter;photos.magFilter=T.LinearFilter;photos.needsUpdate=true
 const zones=new T.DataTexture(new Uint8Array(24*24*4),24,24)
 zones.needsUpdate=true
 function decode(url,t,w,h,n,cols){
  const im=new Image()
  im.onload=()=>{
   const canvas=document.createElement('canvas');canvas.width=im.width;canvas.height=im.height
   const g=canvas.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0)
   for(let i=0;i<n;i++){
    const pixels=g.getImageData(i%cols*w,Math.floor(i/cols)*h,w,h).data
    t.image.data.set(pixels,i*w*h*4)
   }
   t.needsUpdate=true
   scene.userData.bakes=(scene.userData.bakes||0)+1
  }
  im.src=url
 }
 decode(labBake[0],light,192,39,174,6);decode(labBake[1],photos,512,256,12,3)
 // Grid cells store camera index and horizontal panorama offset. Blend in world space.
 window.alignProbes=stations=>{
  for(let j=0;j<24;j++)for(let i=0;i<24;i++){
   let best=Infinity,p=0
   stations.forEach(([,x,z],k)=>{
    const d=(x-i+11.5)**2+(z-j+10.5)**2
    if(d<best){best=d;p=k}
   })
   const offset=(stations[p][3]+.25)%1
   zones.image.data.set([p,Math.floor(offset*255),Math.round((offset*255%1)*255),255],4*(j*24+i))
  }
  zones.needsUpdate=true
 }
 // Tileable microfinish map, with directional drawing marks and a softer powder coat.
 let seed=1703
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const grain=new Uint8Array(512*512*4)
 for(let y=0;y<512;y++){
  const stripe=rand()
  for(let x=0;x<512;x++){
   const k=4*(x+y*512)
   grain[k]=255*(.61*stripe+.39*rand());grain[k+1]=255*rand()
   grain[k+2]=255*rand();grain[k+3]=255
  }
 }
 const finish=new T.DataTexture(grain,512,512)
 finish.wrapS=finish.wrapT=T.RepeatWrapping;finish.magFilter=T.LinearFilter
 finish.generateMipmaps=true;finish.minFilter=T.LinearMipMapLinearFilter;finish.needsUpdate=true
 const bounceMap=new T.TextureLoader().load(surfaceBake,()=>scene.userData.surfaceReady=true)
 bounceMap.flipY=false;bounceMap.anisotropy=4
 return {surfaceLight:{value:bounceMap},giLight:{value:light},giProbes:{value:photos},giZones:{value:zones},giFinish:{value:finish}}
}
const probeShader=`
uniform highp sampler3D giLight;
uniform highp sampler2DArray giProbes;
uniform sampler2D giZones,giFinish,surfaceLight;
vec3 sampleRoom(vec2 cell,vec2 uv,float lod){
 vec3 lookup=texelFetch(giZones,ivec2(clamp(cell,vec2(0.),vec2(23.))),0).rgb;
 vec3 value=textureLod(giProbes,vec3(uv.x+lookup.g+lookup.b/255.,uv.y,round(lookup.r*255.)),lod).rgb;
 return value*value*(1.+2.5*smoothstep(.84,1.,value.g));
}
vec3 reflectedRoom(vec3 N,vec3 V,float rough){
 vec3 r=normalize(reflect(-V,N)*mat3(viewMatrix));
 vec2 uv=vec2(atan(r.z,r.x)*.15915494,acos(clamp(r.y,-1.,1.))*.31830989);
 vec2 grid=labPos.xz+vec2(11.5,10.5);
 vec2 c=floor(grid),t=smoothstep(vec2(0.),vec2(1.),fract(grid));
 float lod=clamp(rough*7.8-.42,0.,6.5);
 vec3 a=sampleRoom(c,uv,lod),b=sampleRoom(c+vec2(1,0),uv,lod);
 vec3 d=sampleRoom(c+vec2(0,1),uv,lod),e=sampleRoom(c+vec2(1,1),uv,lod);
 return mix(mix(a,b,t.x),mix(d,e,t.x),t.y);
}
`


// Project just the exterior above the real brace. Keep the foreground brace in 3D.
function installExterior(image){
 const o=scene.getObjectByName('cellWindow')
 if(!o||o.userData.ready)return
 o.userData.ready=true
 const map=new T.Texture(image)
 map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 o.material.map=map
 o.material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    vec2 uv=vec2(clamp(vMapUv.x*2.05,0.,1.),vMapUv.y);
    float az=mix(-.287,.232,uv.x);
    float el=mix(.009,.245,smoothstep(.17,.8,uv.y))+.055*uv.x;
    vec3 outside=texture2D(map,vec2(.242+az*.159155,.5+el*.31831)).rgb;
    outside=mix(outside,vec3(.32,.57,.87),smoothstep(.79,.84,uv.y));
    diffuseColor.rgb=outside*1.19+vec3(.125,.18,.22);
  `)
 }
 o.material.needsUpdate=true
}


