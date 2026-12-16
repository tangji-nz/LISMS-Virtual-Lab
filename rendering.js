// Vendor meshes are posed once at build time. Axes in the source data are Z-up.
function installArm(name,parts,x,y,z,heading){
 const arm=new T.Group()
 arm.name=name
 const bytes=b=>Uint8Array.from(atob(b),s=>s.charCodeAt(0))
 for(const [color,points,faces] of parts){
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(bytes(points).buffer),v=>v/20000),3))
  geometry.setIndex(new T.BufferAttribute(new Uint16Array(bytes(faces).buffer),1))
  geometry.computeVertexNormals()
  const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({color,metalness:.135,roughness:.28,envMapIntensity:.72}))
  mesh.rotation.x=-Math.PI/2
  arm.add(mesh)
 }
 arm.position.set(x,y,z);arm.rotation.y=heading
 scene.add(arm)
}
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
 const hemi=new T.HemisphereLight(0xfffbf0,0xccd4e4,1.16)
 scene.add(hemi)
 const sun=new T.DirectionalLight(0xfff4e4,1.79)
 sun.position.set(-4,12,-8);sun.target.position.set(0,0,1);scene.add(sun,sun.target)
 const edge=Math.min(renderer.capabilities.maxTextureSize,matchMedia('(pointer:coarse)').matches?1536:3072)
 sun.shadow.mapSize.set(edge,edge)
 Object.assign(sun.shadow.camera,{left:-14.5,right:14.5,top:14,bottom:-14,near:.5,far:35})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.bias=-.00019;sun.shadow.normalBias=.013
 sun.castShadow=true
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 // Architecture and display poses are stationary. Keep the moving carrier separate.
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
 const fill=new T.DirectionalLight(0xc4ddff,.48);fill.position.set(4,4,7);scene.add(fill)
 for(let [x,z,p] of [[-4.9,-6.82,10],[5,-5,7],[3.4,7.5,6],[-5.1,7,5]]){
  let light=new T.SpotLight(x===-4.9?0xe1f1ff:0xfff5e9,p*.74,7,1.25,.8,2)
  light.position.set(x,3.12,z);light.target.position.set(x,0,z);scene.add(light,light.target)
 }
 scene.traverse(o=>{
  if(!o.isMesh||o.material.isMeshBasicMaterial||o.material.transparent)return
  o.receiveShadow=true
  o.castShadow=!o.userData.overhead&&o.material!==materials.ceiling&&o.material!==materials.plaster&&o.parent!==pallet&&o.geometry.type!=='PlaneGeometry'
 })
}

