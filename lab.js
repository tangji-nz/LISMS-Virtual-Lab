const $=s=>document.getElementById(s), T=THREE, scene=new T.Scene(),cam=new T.PerspectiveCamera(68,1,.035,90),renderer=new T.WebGLRenderer({canvas:$('world'),antialias:true});
scene.background=new T.Color(0xd7ebf6);
const V=T.Vector3,boxes=[],spots=[],groups=new Map(),white=0xf7f8f6,ink=0x202329,steel=0xa9bac3,teal=0x087c83,blue=0x204576,yellow=0xffba19,orange=0xff6208;
const cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(1,1,1,24),up=new V(0,1,0),temp=new T.Object3D();
function batch(g,c,x,y,z,w,h,d,q){
 let key=g.uuid+c+(y>=2.595?'_overhead':'');
 if(!groups.has(key))groups.set(key,{g,c,ms:[],overhead:y>=2.595});
 temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.quaternion.identity();if(q)temp.quaternion.copy(q);temp.updateMatrix();groups.get(key).ms.push(temp.matrix.clone())
}
function box(x,y,z,w,h,d,c,angle=0){batch(cube,c,x,y,z,w,h,d,angle?new T.Quaternion().setFromAxisAngle(up,angle):null)}
function block(x,z,w,d){boxes.push([x-w/2,z-d/2,x+w/2,z+d/2])}
function rod(a,b,r,c){let v=new V(...a),u=new V(...b),diff=u.clone().sub(v),p=v.lerp(u,.5);batch(cylinder,c,p.x,p.y,p.z,r,diff.length(),r,new T.Quaternion().setFromUnitVectors(up,diff.normalize()))}
function tex(w,h,paint){
 let a=document.createElement('canvas');a.width=w;a.height=h;paint(a.getContext('2d'),w,h);
 let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
function plane(x,y,z,w,h,map,ry=0,rx=0,alpha=false){
 let obj=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:alpha,depthWrite:!alpha}));obj.position.set(x,y,z);obj.rotation.set(rx,ry,0,'YXZ');scene.add(obj);return obj
}
function sign(x,y,z,w,h,str,bg='#123246',fg='#ffffff',rot=0){
 plane(x,y,z,w,h,localizedTexture(1024,Math.round(1024*h/w),(a,W,H,cn)=>{a.fillStyle=bg;a.fillRect(0,0,W,H);a.fillStyle=fg;a.textAlign='center';a.textBaseline='middle';a.font='bold '+Math.round(H*.56)+'px Arial';a.fillText(cn&&str==='SMART MANUFACTURING CELL'?'智能制造单元':str,W/2,H*.52,W*.89)}),rot)
}
let ao=tex(128,128,a=>{let g=a.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#101c29aa');g.addColorStop(.55,'#13293650');g.addColorStop(1,'#16283800');a.fillStyle=g;a.fillRect(0,0,128,128)})
function shadow(x,z,w,d){plane(x,.009,z,w,d,ao,0,-Math.PI/2,true)}
const materials=buildSurfaces()
const H=3.068;
function wall(x,z,w,d){
 box(x,H/2,z,w,H,d,'plaster');box(x,.075,z,w+.02,.15,d+.02,ink);block(x,z,w,d);shadow(x,z,w+1,d+1)
}

materials.blind=surface('Fabric030',[1.3,1.3],0xaca9ab,.28,.075,.6)
materials.led=new T.MeshBasicMaterial({color:0x10ff8a})
materials.sky=new T.MeshBasicMaterial({color:0xd8ecf6})
materials.light=new T.MeshBasicMaterial({color:0xfffefa})
const ground=scene.children.find(o=>o.isMesh&&o.geometry.type==='PlaneGeometry')
const fleck=ground.material.map
fleck.colorSpace=T.SRGBColorSpace;fleck.wrapS=fleck.wrapT=T.RepeatWrapping
fleck.repeat.set(17.3,15.25);fleck.anisotropy=8;ground.material.map=fleck;ground.material.roughness=.415
function desk(x,z,w,pc=false){
 block(x,z,w,.85);shadow(x,z,w+1.4,1.8);box(x,.88,z,w,.09,.85,z<0?white:'timber')
 for(let i of [-1,1]){
 let a=x+i*(w/2-.36);box(a,.425,z,.68,.85,.76,ink)
 for(let j=0;j<4;j++){box(a,.15+j*.19,z+.39,.63,.165,.04,yellow);box(a,.2+j*.19,z+.42,.23,.025,.03,ink)}
 }
 if(pc){
 box(x,1.16,z,.085,.55,.12,ink);box(x,1.52,z,1.24,.74,.08,ink)
 plane(x,1.52,z+.045,1.17,.66,screen);box(x,.95,z+.25,.59,.04,.21,ink)
 }
}
const screen=localizedTexture(512,288,(a,w,h,cn)=>{a.fillStyle='#0e273e';a.fillRect(0,0,512,288);a.fillStyle='white';a.font='bold 23px Arial';a.fillText(cn?'智能制造   /   数据分析':'LISMS    /    ANALYTICS',24,42);for(let i=0;i<22;i++){a.fillStyle=i%4?'#36d9bc':'#ffb648';a.fillRect(25+21*i,256,13,-60-Math.cos(i)*40-i*4)}})

const factory=Cycle.create()
architecture()
buildRooms();buildAnalytics();buildSurvey();buildCell();addWorktopDetails()
guard();equipment();furnishings();detailLab();evidence();instruments()
scene.userData.fanUpdate=installFanField().userData.update
for(let {g,c,ms,overhead} of groups.values()){
 let mat=materials[c]||(c===steel?materials.metal:typeof c==='string'?new T.MeshBasicMaterial({color:c==='sky'?0xd3ebf7:0xffffff}):new T.MeshStandardMaterial({color:c,roughness:c===ink?.33:.38,metalness:c===ink?.28:.13,envMapIntensity:.58}));
 let mesh=new T.InstancedMesh(g,mat,ms.length);mesh.userData.overhead=overhead;ms.forEach((m,i)=>mesh.setMatrixAt(i,m));scene.add(mesh)
}
const reflectPass=setupGlass(),motionLight=cellOcclusion()
lightRoom()
