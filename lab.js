const $=s=>document.getElementById(s), T=THREE, scene=new T.Scene(),cam=new T.PerspectiveCamera(68,1,.035,90),renderer=new T.WebGLRenderer({canvas:$('world'),antialias:true});
scene.background=new T.Color(0xd7ebf6);
const V=T.Vector3,boxes=[],spots=[],groups=new Map(),white=0xf7f8f6,ink=0x263743,steel=0xa9bac3,teal=0x087c83,blue=0x204576,yellow=0xffba19,orange=0xff6208;
const cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(1,1,1,24),up=new V(0,1,0),temp=new T.Object3D();
function batch(g,c,x,y,z,w,h,d,q){
 let key=g.uuid+c+(y>=3.33?'_overhead':'');
 if(!groups.has(key))groups.set(key,{g,c,ms:[],overhead:y>=3.33});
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
const H=3.55;
function wall(x,z,w,d){
 box(x,H/2,z,w,H,d,'plaster');box(x,.075,z,w+.02,.15,d+.02,ink);block(x,z,w,d);shadow(x,z,w+1,d+1)
}
wall(0,-8,20,.16);wall(0,10,20,.16);wall(-10,1,.16,18);wall(10,1,.16,18)
wall(-7.5,-1.23,.12,13.54);
box(0,H,1,20,.1,18,'ceiling')
for(let x=-10;x<=10;x++)box(x,H-.055,1,.016,.012,18,steel)
for(let z=-8;z<=10;z++)box(0,H-.055,z,20,.012,.016,steel)
for(let x=-9;x<10;x+=3)for(let z=-7;z<10;z+=3){
 box(x,3.47,z,1.4,.06,.49,steel);box(x,3.43,z,1.32,.04,.42,'light');box(x,3.4,z,.018,.02,.42,white)
 rod([x+1,3.49,z+1],[x+1,3.43,z+1],.18,steel);rod([x+1,3.43,z+1],[x+1,3.42,z+1],.12,ink)
}
const daylight=tex(512,320,(g,w,h)=>{
 const sky=g.createLinearGradient(0,0,0,h)
 for(const [s,c] of [[0,'#9bc3dd'],[.33,'#deeffc'],[.58,'#fffdf1'],[1,'#c0d8da']])sky.addColorStop(s,c)
 g.fillStyle=sky;g.fillRect(0,0,w,h)
 // Soft, distant shapes behind the glass
 g.filter='blur(6px)'
 for(let i=0;i<7;i++){
  let y=183+36*Math.sin(i*2)
  g.fillStyle=i%2?'#d4e2e9':'#eadfd1';g.fillRect(i*78,y,80,h)
  for(let j=0;j<7;j++){g.fillStyle='#a1bed2';g.fillRect(i*78+6,y+8+j*26,66,13)}
 }
})
for(let x of [-5.35,2.3,6.3]){
 box(x,1.85,-7.88,3.8,2.45,.09,ink);plane(x,1.85,-7.812,3.68,2.33,daylight)
 if(x<0){
  for(let [a,h] of [[-1.435,.53],[-.5,.42],[.5,2.29],[1.435,2.29]]){
   box(x+a,3.03-h/2,-7.69,.914,h,.022,'cloth')
   box(x+a,3.03-h,-7.69,.924,.024,.029,steel)
  }
 }
 for(let i of [-1,0,1])box(x+i,1.85,-7.77,.05,2.4,.08,steel)
 box(x,2.6,-7.76,3.78,.05,.1,steel);box(x,.63,-7.75,3.88,.1,.32,white)
}
// Diagonal brace in front of the high window, and the cell entrance.
rod([-7.32,.52,-7.45],[-2.5,3.5,-7.45],.145,white)
function hazard(x,z,w){
 box(x,.012,z,w,.012,.15,yellow)
 for(let i=-w/2+.08;i<w/2;i+=.23)box(x+i,.022,z,.105,.01,.18,ink,.53)
}
hazard(-5.2,.94,2.08)
function conveyor(x,z,w,d){
 block(x,z,w,d);shadow(x,z,w+1.4,d+1)
 for(let i of [-1,1]){
 box(x,.89,z+i*d*.5,w,.14,.065,steel);box(x,.78,z+i*d*.5,w,.06,.07,teal)
 for(let j of [-1,0,1]){let a=x+j*(w/2-.15),b=z+i*(d/2-.06);box(a,.43,b,.075,.86,.075,teal);box(a,.045,b,.16,.09,.16,ink)}
 }
 for(let a=.035;a<w;a+=.082)rod([x-w/2+a,.91,z-d*.5],[x-w/2+a,.91,z+d*.5],.038,white)
}
for(let z of [-3.1,-3.8,-4.5,-5.2,-5.9,-6.6])conveyor(-6.58,z,.67,.68)
const movePallet=buildBelt()
const pallet=new T.Group();scene.add(pallet)
function cargo(x,y,w,h,d,c){let m=new T.Mesh(cube,new T.MeshStandardMaterial({color:c,roughness:c===ink?.48:.61,metalness:c===ink?.14:.055,envMapIntensity:.36}));m.scale.set(w,h,d);m.position.set(x,y,0);pallet.add(m)}
cargo(0,.911,.32,.05,.362,ink)
for(let i of [-1,0,1])cargo(i*.101,.956,.076,.04,.28,[orange,teal,yellow][i+1])
function cnc(x,z){
 block(x,z,2.5,1.38);shadow(x,z,4,2.8)
 const body=0xd6d3c9,red=0xcb321c
 const b=(a,y,d,w,h,t,c)=>box(x+a,y,z+d,w,h,t,c)
 b(0,.16,0,2.42,.32,1.34,ink);b(0,1.28,-.19,2.5,1.92,1,body)
 b(-1.123,1.28,.5,.254,1.92,.38,body);b(.694,1.28,.5,1.112,1.92,.38,body)
 b(-.43,2.116,.51,1.17,.248,.38,body)
 b(-.43,.667,.5,1.17,.69,.38,red);b(-.43,1.92,.5,1.17,.14,.38,red)
 for(let i of [-1,1])b(-.43+i*.546,1.43,.5,.068,.86,.38,red)
 b(-.43,1.43,.318,1.04,.85,.017,0x636463)
 for(let i=0;i<4;i++)rod([x-.96+.09*i,1.34,z+.49],[x-.86+.09*i,1.34,z+.49],[.17,.14,.124,.071][i],i%2?steel:0x878885)
 b(-.06,1.26,.476,.222,.39,.234,ink)
 const pane=new T.Mesh(new T.BoxGeometry(1.027,.852,.012),new T.MeshStandardMaterial({color:0x4e5358,transparent:true,opacity:.54,roughness:.15,metalness:.32}))
 pane.position.set(x-.43,1.43,z+.677);scene.add(pane)
 rod([x-1.057,.984,z+.746],[x-1.057,1.772,z+.746],.018,ink)
 for(let y of [.99,1.76])b(-1.057,y,.716,.035,.034,.07,steel)
 b(.69,1.34,.758,1.052,1.31,.15,body);b(.69,1.435,.837,.94,.91,.019,white)
 b(.487,1.61,.85,.523,.506,.024,ink);b(.487,1.634,.869,.438,.344,.016,0x30373a)
 b(.95,1.61,.85,.376,.506,.024,ink)
 for(let i=0;i<9;i++)for(let j=0;j<7;j++)b(.794+i*.039,1.477+j*.046,.867,.028,.031,.013,0xece7d4)
 for(let i=0;i<4;i++){
  b(.285+i*.134,1.228,.855,.117,.21,.019,ink)
  for(let j=0;j<15;j++)b(.25+i*.134+(j%3)*.035,1.15+Math.floor(j/3)*.038,.87,.026,.026,.013,j?white:orange)
 }
 for(let i=0;i<2;i++){
  let a=.86+i*.182
  b(a,1.228,.855,.165,.21,.018,ink)
  rod([x+a,1.232,z+.864],[x+a,1.232,z+.933],.05,0x252526)
 }
 for(let i=0;i<9;i++)rod([x+.26+.105*i,1.052,z+.844],[x+.26+.105*i,1.052,z+.897],i?.025:.04,i?ink:red)
 b(.694,.952,.85,.986,.013,.027,ink)
 b(1.257,1.18,0,.055,1.41,.998,0xc9caca)
 for(let j=0;j<9;j++)b(1.292,.62+j*.038,.12,.014,.018,.434,ink)
 sign(x-.62,2.113,z+.707,.69,.134,'EMCO Concept TURN 155','#eceae5','#343638')
}
cnc(-1.79,-7.03)
 // Neighbouring compact machine by the analytics desks in view 0026
 block(1.15,-6.89,1.18,1.17)
 for(let i of [-1,1])for(let j of [-1,1])box(1.15+i*.522,.34,-6.89+j*.513,.067,.68,.067,0x98362a)
 box(1.15,.68,-6.89,1.185,.086,1.16,0x98362a)
 box(1.15,1.28,-6.93,1.06,1.14,.93,white)
 box(1.15,1.184,-6.435,1.016,.834,.095,0xbb3224)
 box(1.15,1.183,-6.38,.866,.591,.02,ink)
 box(1.15,1.17,-6.367,.81,.532,.02,0x41474a)
 box(1.15,1.49,-6.344,.71,.042,.068,steel)
 box(.931,1.716,-6.446,.327,.09,.045,ink)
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
buildRooms();buildAnalytics()
// Open electronics racks on the left of the robot cell.
for(let z of [-.45,-1.74]){
 block(-6.62,z,.78,1.03)
 for(let dx of [-.38,.38])for(let dz of [-.5,.5])box(-6.62+dx,1.13,z+dz,.055,2.26,.055,ink)
 for(let h of [.13,.57,.98,2.25])box(-6.62,h,z,.82,.05,1.05,ink)
 box(-6.62,1.19,z,.62,.34,.77,steel)
 box(-6.295,1.2,z,.054,.23,.61,ink)
 for(let i=0;i<5;i++){
  box(-6.26,1.185,z-.205+i*.106,.025,.064,.067,i%2?teal:orange)
  box(-6.51,.682,z-.36+.179*i,.441,.141,.155,i%2?ink:steel)
 }
 box(-6.616,1.746,z,.094,.419,.766,ink)
}
function display(x,y,z,w,h,side=0){
 box(x,y,z,side?.08:w,h,side?w:.08,ink)
 if(side)return
 const glass=new T.Mesh(new T.BoxGeometry(w-.085,h-.085,.01),new T.MeshStandardMaterial({color:0x191d24,metalness:.48,roughness:.19,envMapIntensity:.96}))
 glass.position.set(x,y,z+Math.sign(-z)*.045);scene.add(glass)
 if(z>0){
  const glow=tex(768,384,(g,W,H)=>{
   for(let i=0;i<5;i++)for(let j=0;j<3;j++){
    g.save();g.translate(34+i*174+j*16,107+j*109);g.rotate((i-2)*.41);g.scale(.61,1)
    const stop=g.createRadialGradient(0,0,0,0,0,52-j*9)
    stop.addColorStop(0,'rgba(255,246,227,.46)');stop.addColorStop(.5,'rgba(255,240,218,.15)');stop.addColorStop(1,'rgba(255,235,215,0)')
    g.fillStyle=stop;g.fillRect(-60,-60,120,120);g.restore()
   }
  })
  plane(x,y,z-.054,w-.097,h-.097,glow,Math.PI,0,true)
 }
}
function glazed(x,z,w){
 box(x,1.64,z,w,1.36,.09,ink)
 box(x,1.64,z,w-.16,1.19,.11,0x94abae)
 box(x,1.64,z,.043,1.23,.12,steel)
}
function door(x,z,w){
 box(x,1.21,z,w,2.42,.095,ink);box(x,1.2,z,w-.13,2.27,.11,0x3e3939)
 box(x+Math.min(w*.28,.42),1.13,z,.23,.047,.19,steel)
}
// Storage opens east into the aisle, along the cell's west wall.
box(-7.417,1.238,3.402,.081,2.476,2.054,ink)
for(let [z,d] of [[2.794,.719],[3.769,1.214]]){
 box(-7.366,1.2,z,.025,2.38,d,0x302d2e)
 box(-7.348,.107,z,.016,.204,d,steel)
}
box(-7.351,2.199,3.281,.049,.07,.344,steel)
box(-7.335,1.116,3.285,.036,.393,.13,steel)
box(-7.345,1.466,2.887,.024,.083,.299,white)
block(-7.38,3.402,.156,2.054)
// Cabinet backed directly against the outer face of the short front fence.
for(let x of [-7.131,-6.555]){
 box(x,.911,1.247,.562,1.759,.475,white);block(x,1.247,.562,.475)
 for(let [h,t] of [[.412,.733],[1.287,.968]]){
  box(x,h,1.498,.549,t,.026,0xe4e1d9)
  box(x+.177,h+.083,1.523,.103,.059,.027,ink)
  box(x+.197,h+.083,1.54,.021,.022,.009,steel)
 }
 for(let i of [-1,1])box(x+i*.226,.03,1.427,.045,.06,.049,ink)
}
rod([-6.436,1.793,1.25],[-6.436,2.256,1.25],.034,ink)
rod([-6.436,2.256,1.25],[-6.217,2.389,.957],.034,ink)
desk(-.86,1.49,1.58,true)
display(9.82,2.065,-2.04,5.1,2.47,1)
box(9.74,2.125,-2.04,.03,2.25,4.5,white)


display(4.6,2.4,-7.54,2.34,1.29);for(let x of [3.94,5.26])box(x,3,-7.54,.045,1,.045,ink)
display(2.15,2.467,5.86,2.64,1.4);box(2.11,.92,5.5,2.077,.04,.41,steel);block(2.11,5.5,2.34,.41);for(let x of [1.02,3.18])box(x,.45,5.5,.065,.9,.065,steel);

door(9.56,5.9,.745)
// Black framed entry, DM Light screens facing west.
box(-4.33,1.31,9.84,2.77,2.62,.12,ink)
for(let x of [-4.97,-3.7]){
 box(x,1.37,9.75,1.14,2.27,.08,0x688080);box(x+(x< -4.3?.483:-.483),1.21,9.68,.085,.76,.08,steel);box(x,1.07,9.704,1.14,.062,.014,steel)
}
for(let x of [-6.36,-6.08]){rod([x,.14,5.341],[x,.8,5.341],.123,0xd53220);box(x,.84,5.341,.18,.09,.1,ink);rod([x,.783,5.342],[x,.957,5.342],.034,ink);box(x,1.923,5.448,.239,.282,.021,0xbd362a);box(x,1.923,5.432,.136,.159,.013,white)}
// Workshop windows, roller drawers, work surface, drill press and printer.
desk(5.68,6.72,2.76);desk(1.64,6.72,1.93)
for(let j=0;j<4;j++)tote(3.167, .01+j*.17,6.59,.666,.549,j%2?teal:steel)
block(3.167,6.59,.666,.549)
rod([5.65,.96,6.66],[5.65,2.08,6.66],.075,steel);box(5.65,2,6.87,.45,.25,.74,blue)
rod([5.65,1.55,7.1],[5.65,2,7.1],.05,ink)
for(let x of [1.75]){
 box(x,.99,6.65,.78,.1,.64,ink);box(x,1.85,6.65,.78,.1,.64,ink)
 for(let i of [-1,1])for(let j of [-1,1])box(x+i*.35,1.4,6.65+j*.28,.049,.84,.05,ink)
 box(x,1.62,6.65,.67,.05,.07,steel);box(x,1.55,6.65,.15,.19,.15,orange)
}
buildCell();addWorktopDetails()
for(let {g,c,ms,overhead} of groups.values()){
 let mat=materials[c]||(c===steel?materials.metal:typeof c==='string'?new T.MeshBasicMaterial({color:c==='sky'?0xd3ebf7:0xffffff}):new T.MeshStandardMaterial({color:c,roughness:c===ink?.48:.61,metalness:c===ink?.14:.055,envMapIntensity:.36}));
 let mesh=new T.InstancedMesh(g,mat,ms.length);mesh.userData.overhead=overhead;ms.forEach((m,i)=>mesh.setMatrixAt(i,m));scene.add(mesh)
}
lightRoom()

