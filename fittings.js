// Painting and bolt rings in link-local coordinates. Each fastener is seated on
// the actual casting, including the small differences between the two sides.
function jointDetails(rig){
 const isABB=rig.key==='abb'
 const decal=tex(512,144,(g,w,h)=>{
  g.font='1000 '+(isABB?126:116)+'px Arial';g.textAlign='center';g.textBaseline='middle'
  g.fillStyle='#fff';g.fillText(isABB?'ABB':'KUKA',w*.5,h*.52,w*.935)
 })
 decal.anisotropy=6
 rig.surf.find(o=>o.userData.link===4).material.userData.badge={key:rig.key,decal}
 const mat=new T.MeshBasicMaterial(),ray=new T.Raycaster()
 const cap=isABB?0xe4e2da:0xd25713
 const cover=isABB?0xf7f2e9:0xf17423
 const bolts=isABB?
  [[1,.05,.544,.059,7],[2,.38,.8115,.054,6],[4,.7357,.575,.032,5]]:
  [[1,.025,.4,.06,8],[2,.2922,.8921,.058,6],[4,.8077,.8794,.039,6]]
 for(const [link,x,z,r,count] of bolts){
  const src=rig.surf.find(o=>o.userData.link===link)
  const shell=new T.Mesh(src.geometry,mat)
  const hardware=Mech.part(rig.group,(B,C,R)=>{
   for(let side of [-1,1]){
    const probe=(u,v)=>{
     ray.set(new T.Vector3(u,.36*side,v),new T.Vector3(0,-side,0))
     const hit=ray.intersectObject(shell,false)[0]
     if(!hit||hit.point.y*side<.013||Math.abs(hit.face.normal.y)<.76)return null
     return hit.point.y
    }
    const h=probe(x,z)
    if(h!==null){
     C(x,h+.0009*side,z,r*.522,.0026,cap,0,0,0,40)
     C(x,h+.0024*side,z,r*.492,.0011,cover,0,0,0,40)
     R(x,h+.002*side,z,r*.532,.00085,0x565453,Math.PI/2)
    }
    const w=link===4?.00235:.00386
    for(let j=0;j<count;j++){
     const a=j*2*Math.PI/count+.19,u=x+r*Math.cos(a),v=z+r*Math.sin(a)
     const y=probe(u,v)
     if(y===null)continue
     C(u,y,v,w*1.43,.0015,0x625e5c,0,0,0,12)
     C(u,y+.001*side,v,w,.0026,0xadb0af,0,0,0,10)
     C(u,y+.0024*side,v,w*.59,.00032,0x303233,0,0,0,6)
    }
   }
  },.48,.34)
  rig.add(link,hardware)
 }
 mat.dispose()
}
