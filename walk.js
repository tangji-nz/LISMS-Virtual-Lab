// zone, x, z, panorama u facing plan north, suggested yaw, original photo
const stations=[
 [0,-4.518,-1.1,.7508,-.334,61],
 [1,5.83,-1.17,.49,1.57,30],
 [2,5.90,7.51,.789,2.93,72],
 [3,-4.935,3.594,.727,-.025,59],
 [4,-4.025,7.08,.987,-1.57,58],
 [0,-5.281,-6.047,.242,-2.8714,66],
 [0,-3.514,-3.456,.904,-.248,68],
 [0,-1.668,-1.26,.7801,.008,62],
 [1,3.14,-.78,.035,-.27,27],
 [1,1.49,-5.14,.728,1.2,26],
 [3,1.38,4.38,.726,-.515,71],
 [0,-1.528,-5.052,.25176,2.41075,67]
]
const zones=[['Smart Manufacturing Cell','智能制造单元'],['AI & Analytics','人工智能与数据分析'],['Workshop','加工车间'],['Lab Entrance','实验室入口'],['DM Light Testbed','轻量化数字制造测试平台'],['Technician’s Office','技术员办公室']]
spots.push(
 [-2.44,-4.995,'KUKA KR 10 R1100-2','The orange KR 10 R1100-2 is mounted on a KL 100 linear track between the conveyor and the lathe.','橙色 KR 10 R1100-2 配有 KL 100 直线滑轨，位于输送线和车床之间。','kuka'],
 [-4.753,-4.233,'ABB IRB 1300-11/0.9','The pedestal-mounted ABB faces the workpiece carrier on the curved conveyor.','左侧 ABB 安装在独立立柱上，末端朝向输送线上的工件托盘。','abb'],
 [-4.335,-6.626,'ABB · Window station','The second ABB stands by the diagonal brace near the window. Its exact model is unconfirmed.','靠窗斜撑附近的另一台 ABB 机械臂，具体型号尚未核实。'],
 [-1.791,-3.512,'Franka Research 3','The white collaborative arm is mounted on the teal assembly bench.','这台白色协作机械臂安装在蓝绿色框架的装配工作台上。','franka'],
 [-2.08,-6.95,'EMCO Concept TURN 155','The enclosed machine tool is part of the manufacturing cell. Its enclosure and console are reconstructed from multiple panoramas.','这台封闭式数控机床属于制造单元。机罩和控制面板由多张全景照片重建。'],[-3.65,-2.04,'Serpentine conveyor','The conveyor links the robot workstations. The model uses a serpentine path.','输送线连接机器人工作站。模型采用蛇形回转布局。'],[-2,7.53,'DM Light Testbed','Explore the monitoring station for tracking jobs, downtime and power consumption.','这里展示工单跟踪、停机监测与用电监测的工位。'],[2.03,6.65,'3D Printing','The workshop includes a simplified additive manufacturing bench.','加工车间内的简化增材制造工作台。'],[4.58,-3.61,'AI & Analytics','Computer workstations support analysis of manufacturing data. Display charts are illustrative.','计算机工位用于制造数据分析。屏幕图表为示意数据。'])
const translatedTitles=['库卡 KR 10 R1100-2','ABB IRB 1300-11/0.9 机械臂','窗边 ABB 机械臂','弗兰卡研究型协作臂 FR3','数控车床','蛇形输送线','轻量化数字制造测试平台','三维打印','人工智能与数据分析']
spots.push([.739,2.982,'3D Printer','The enclosed printer and its rolling cabinet stand beside the cell fence.','封闭式打印机和移动柜位于制造单元围栏旁。'])
translatedTitles.push('三维打印机')
spots.push([-6.32,-2.197,'ABB OmniCore C30','Two controllers with FlexPendant units.','两台控制器各配一台手持示教器。'],[-6.58,-4.8,'Linear conveyor','Twin tracks support individual transfer pallets.','双轨支撑独立的传送托盘。'])
translatedTitles.push('ABB 控制器','直线托盘输送线')
function equipmentName(s){return cn?translatedTitles[spots.indexOf(s)]:s[2]}
function syncLocale(){
 document.documentElement.lang=cn?'zh-CN':'en'
 document.title=tr('LISMS · Virtual Lab','LISMS · 虚拟实验室')
 document.querySelector('#location small').textContent=tr('VIRTUAL LAB  /  LEVEL 8','虚拟实验室  /  八楼')
 $('lang').textContent=tr('EN','CN')
 $('lang').title=tr('Switch to Chinese','切换至英文')
 $('help').setAttribute('aria-label',tr('Help','帮助'))
 $('full').setAttribute('aria-label',tr('Fullscreen','全屏'))
 translatedMaps.forEach(draw=>draw(cn))
 if(near)$('action').textContent='ⓘ　'+equipmentName(near)
 toast('')
}
let cn=false,yaw=0,pitch=-.09,zone=-1,photo=false,site=0,pending=-1,prior=null,hoverLook=false,drag=null,joy=[0,0],near,keys={},textures=[],loaded=[],dialog=$('panel'),world=$('world')
const tr=(a,b)=>cn?b:a,pos=cam.position
let renderScale=1,frameCost=0,samples=0
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.6)*renderScale);renderer.setSize(innerWidth,innerHeight)}
onresize=resize;resize()
let timer
function toast(msg){clearTimeout(timer);$('notice').textContent=msg;$('notice').hidden=!msg;timer=setTimeout(()=>$('notice').hidden=true,2900)}
function detect(){
 if(pos.z>=5.54&&pos.x< -6.01)return 5
 if(pos.z>=6)return pos.x< -6.01?5:pos.x< -1.56?4:2
 if(pos.z<2.43&&pos.x<.2)return 0
 return pos.z<6&&pos.x>=3.9||pos.z<2&&pos.x>=.2?1:3
}
function nearest(){
 if(zone===5)return 4
 let best=Infinity,id=zone
 stations.forEach(([room,x,z],i)=>{
  if(room!==zone)return
  const d=Math.hypot(x-pos.x,z-pos.z)
  if(d<best){best=d;id=i}
 })
 return id
}
function go(i){
 clear();pending=-1;prior=null;photo=false;cam.layers.set(0)
 let [area,x,z,,angle]=stations[i]
 pos.set(x,1.70,z);yaw=angle;pitch=(i===3?-.005:i===7?-.075:i===8?-.045:i===10?-.035:-.145);zone=area;site=i
 cam.fov=68;cam.updateProjectionMatrix();labels();dialog.close();toast('')
}
function labels(){
 const locked=document.pointerLockElement===world||hoverLook
 document.documentElement.classList.toggle("looking",locked)
 $('look').setAttribute('aria-pressed',locked)
 $('look').title=tr('L · Toggle free look','L · 切换自由环视')
 $('station').textContent=(pending>=0?tr('Loading…','加载中…'):tr('Camera ','机位 ')+String(site+1).padStart(2,'0'))

 $('area').textContent=site===7?tr('Collaborative Assembly','人机协作装配工位'):zones[zone][+cn];$('mapTitle').textContent=tr('Floor plan','楼层导航')
 $('switch').textContent=photo?tr('Back to 3D','返回三维'):tr('360° view','实景全景')
 $('thumb').src='assets/thumb'+site+'.jpg'
 $('guide').innerHTML=(photo?'<kbd>V</kbd>'+tr('Back to 3D','返回三维'):'<kbd>WASD</kbd>'+(inLoop()?tr('Return to aisle','返回通道'):tr('Move','移动')))+' <kbd>L</kbd>'+ (locked?tr('Release mouse','释放鼠标'):tr('Free look','自由环视'))+(photo?tr(' · Scroll to zoom',' · 滚轮缩放'):' <kbd>V</kbd>360° <kbd>M</kbd>'+tr('Map','导航'))
 $('guide').hidden=false
 $('stick').hidden=photo;$('dot').hidden=photo
}
$('lang').onclick=()=>{cn=!cn;syncLocale();labels()}
function show(title,content){
 releaseLook();clear();dialog.innerHTML='<button class="close" aria-label="'+tr('Close','关闭')+'">✕</button><small>'+tr('LISMS / LEVEL 8','LISMS / 八楼')+'</small><h2>'+title+'</h2>'+content
 dialog.querySelector('.close').onclick=()=>dialog.close();dialog.showModal()
}
$('plan').onclick=()=>{
 show(tr('Camera positions','拍摄机位'),stations.map(([z],i)=>'<button data-zone="'+i+'">'+String(i+1).padStart(2,'0')+'　'+(i===7?tr('Collaborative Assembly','人机协作装配工位'):zones[z][+cn])+(i===site?'　●':'')+'</button>').join('')+'<button id="officeJump">'+tr('Technician’s office · 3D','技术员办公室 · 三维')+'</button>')
 $('officeJump').onclick=()=>{go(4);pos.set(-6.39,1.7,8.56);yaw=1.023;pitch=-.109;zone=5;labels()}
 dialog.querySelectorAll('[data-zone]').forEach(b=>b.onclick=()=>go(+b.dataset.zone))
}
$('help').onclick=()=>show(tr('Explore the lab','探索实验室'),'<p>'+tr('Walk with WASD or the arrow keys. Hold Shift to run. Drag to look around or turn with Q and E. On mobile, use the left joystick and swipe to look.','使用 WASD 或方向键移动，Shift 加速，拖动鼠标或用 Q、E 转向。手机使用左侧摇杆移动，滑动屏幕环视。')+'</p><p>'+tr('Walk near a machine and select its name. Press M to jump between zones, V to switch to a real panorama and R to reset.','走近设备后点击名称。M 打开导航，V 切换实景，R 返回起点。')+'</p><p>'+tr('Twelve fixed photo points are available. The technician’s office is visible from camera 05. Press B to resume from your previous position. L toggles free look. If pointer lock is unavailable, the cursor stays hidden and the view keeps turning at the edges. F opens equipment details. G toggles multi-view Gaussian rendering on three robot arms.','共有十二个实景机位。技术员办公室可从机位 05 观察。按 B 回到原站位，L 切换自由环视。若浏览器不允许锁定，移到边缘可持续转向。F 查看设备介绍。G 开关三台机械臂的多视角高斯渲染。')+'</p>')
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
if(!document.fullscreenEnabled)$('full').hidden=true
// Inside-out sphere. At zero yaw the camera looks down -Z (u = .75).
// Correct the panorama, never the shared camera orientation or lens.
const shell=new T.Mesh(new T.SphereGeometry(32,96,64).scale(-1,1,1),new T.MeshBasicMaterial({depthWrite:false}))
shell.layers.set(1);scene.add(shell)
const cache=[]
function loadPhoto(i,url){
 new T.TextureLoader().load(url,t=>{
  t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.offset.x=stations[i][3]-.75
  
  if(i===5)installExterior(t.image)
  textures[i]=t;cache.push(i)
  if(pending===i)enter(i)
  while(cache.length>3){
   const idx=cache.findIndex(j=>!photo||j!==site),j=cache.splice(idx,1)[0]
   textures[j].dispose();textures[j]=null;loaded[j]=false
  }
 },undefined,()=>failPhoto(i))
}
function failPhoto(i){
 loaded[i]=false
 if(pending===i){pending=-1;labels();show('360°',tr('Unable to load the panorama.','全景加载失败。'))}
}
function enter(i){
 const [,x,z]=stations[i]
 if(Math.hypot(pos.x-x,pos.z-z)>.001){
  prior=pos.clone()
  toast(tr('Aligned to camera '+(i+1)+' · B restores your position','已对齐机位 '+(i+1)+' · B 回到原站位'))
 }else toast('')
 pos.set(x,1.70,z);zone=stations[i][0];shell.position.copy(pos);shell.material.map=textures[i];shell.material.needsUpdate=true
 pending=-1;photo=true;cam.layers.set(1);labels()
}
function toggle(){
 resetEdge();clear()
 if(pending>=0){pending=-1;labels();toast('');return}
 if(photo){photo=false;cam.layers.set(0);labels();toast('');return}
 pending=site;labels()
 if(textures[site])enter(site)
 else preload(site)
}
function preload(i){
 if(!loaded[i]){
  const s=document.createElement('script')
  s.src='assets/view'+i+'.js';s.onerror=()=>{s.remove();failPhoto(i)};s.onload=()=>s.remove()
  loaded[i]=true;document.body.appendChild(s)
 }
}
function restore(){
 if(photo||pending>=0)toggle()
 if(prior){pos.copy(prior);prior=null;zone=detect();site=nearest();labels();toast(tr('Position restored','已回到原站位'))}
}
$('photo').onclick=toggle
world.onwheel=e=>{cam.fov=T.MathUtils.clamp(cam.fov+e.deltaY*.035,36,100);cam.updateProjectionMatrix()}
$('action').onclick=()=>{
 if(!near)return
 const specs={abb:'六轴工业机械臂 · 额定负载 11 千克 · 工作半径 0.9 米',kuka:'六轴工业机械臂 · 最大负载 10 千克 · KL 100 直线滑轨',franka:'七轴协作机械臂 · 负载 3 千克 · 工作半径 855 毫米'}
 const details=!near[5]?'':cn?'<p>'+specs[near[5]]+'</p>':'<img class="device" src="assets/'+near[5]+'.png" alt="'+near[2]+'">'
 show(equipmentName(near),'<p>'+near[cn?4:3]+'</p>'+details)
}
function clear(){keys={};drag=null;joy=[0,0];$('stick').firstChild.style.transform=''}
// Prefer true relative movement. Embedded browsers may decline Pointer Lock.
// In that case keep the cursor hidden and integrate edge motion even at rest.
let wantsLook=false,lookRequest=0,edgeX=0,edgeY=0,lastPointer=null
function resetEdge(){edgeX=edgeY=0;lastPointer=null}
function releaseLook(){
 wantsLook=false;lookRequest++;hoverLook=false;resetEdge();drag=null
 if(document.pointerLockElement===world)document.exitPointerLock()
 labels();toast('')
}
function fallbackLook(){
 if(!wantsLook||hoverLook||document.pointerLockElement===world||dialog.open)return
 hoverLook=true;resetEdge();labels()
 toast(tr('Edge turning · L or Esc to release','移至边缘持续转向 · L 或 Esc 退出'))
}
function toggleLook(){
 if(wantsLook||document.pointerLockElement===world){releaseLook();return}
 wantsLook=true;drag=null;resetEdge();world.focus({preventScroll:true})
 const id=++lookRequest
 if(!world.requestPointerLock){fallbackLook();return}
 try{
  const result=world.requestPointerLock()
  if(result)result.catch(()=>{if(id===lookRequest)fallbackLook()})
  setTimeout(()=>{if(id===lookRequest)fallbackLook()},650)
 }catch{fallbackLook()}
}
$('look').onclick=toggleLook
document.addEventListener('pointerlockerror',fallbackLook)
document.addEventListener('pointerlockchange',()=>{
 resetEdge();drag=null;hoverLook=false
 if(document.pointerLockElement===world){
  if(!wantsLook){document.exitPointerLock();return}
  toast(tr('Free look · L to release · V for 360°','自由环视 · L 释放鼠标 · V 切换实景'))
 }else{wantsLook=false;lookRequest++;toast('')}
 labels()
})
function turn(dx,dy){
 const rate=.004*cam.fov/68
 yaw-=dx*rate;pitch=T.MathUtils.clamp(pitch-dy*rate,-1.49,1.49)
}
function edgeSpeed(x,size){
 const range=Math.min(65,size*.105)
 return Math.max(0,1-(size-1-x)/range)-Math.max(0,1-x/range)
}
document.addEventListener('mousemove',e=>{
 if(dialog.open)return
 if(document.pointerLockElement===world){turn(e.movementX,e.movementY);return}
 if(!hoverLook)return
 let x=e.clientX,y=e.clientY
 const dx=lastPointer?x-lastPointer.x:e.movementX,dy=lastPointer?y-lastPointer.y:e.movementY
 lastPointer={x,y}
 turn(dx,dy)
 edgeX=edgeSpeed(x,innerWidth);edgeY=edgeSpeed(y,innerHeight)
})
document.documentElement.addEventListener('mouseleave',e=>{
 if(!hoverLook)return
 edgeX=edgeSpeed(T.MathUtils.clamp(e.clientX,0,innerWidth-1),innerWidth)
 edgeY=edgeSpeed(T.MathUtils.clamp(e.clientY,0,innerHeight-1),innerHeight)
 lastPointer=null
})
document.addEventListener('mousedown',e=>{
 if(hoverLook&&e.button===0&&world.requestPointerLock){
  try{world.requestPointerLock()?.catch(()=>{})}catch{}
 }
})
onblur=()=>{clear();releaseLook()}
document.addEventListener('visibilitychange',()=>{if(document.hidden){clear();releaseLook()}})
onkeydown=e=>{
 if(dialog.open||e.ctrlKey||e.metaKey||e.altKey)return
 keys[e.code]=1
 if(e.repeat)return
 if(e.code==='KeyG'&&!photo)switchGS()
 if(e.code==='KeyL'){e.preventDefault();toggleLook();return}
 if(e.code==='Escape'&&(wantsLook||document.pointerLockElement===world)){releaseLook();return}
 if(e.code==='KeyF'&&near&&!photo)$('action').click()
 if(e.code==='KeyB')restore()
 if(e.code==='KeyM')$('plan').click()
 if(e.code==='KeyR')go(0)
 if(e.code==='KeyV'||((photo||pending>=0)&&e.code==='Escape'))toggle()
}
onkeyup=e=>delete keys[e.code]
world.onpointerdown=e=>{if(document.pointerLockElement===world||hoverLook)return;world.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,e.pointerId]}
world.onpointermove=e=>{
 if(!drag||drag[2]!==e.pointerId)return
 turn(e.clientX-drag[0],e.clientY-drag[1]);drag=[e.clientX,e.clientY,e.pointerId]
}
world.onlostpointercapture=()=>drag=null
let stick=$('stick')
stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);stick.onpointermove(e)}
stick.onpointermove=e=>{if(!stick.hasPointerCapture(e.pointerId))return;let r=stick.getBoundingClientRect(),x=e.clientX-r.left-53,y=e.clientY-r.top-53,d=Math.max(34,Math.hypot(x,y));joy=[x/d,y/d];stick.firstChild.style.transform='translate('+joy[0]*34+'px,'+joy[1]*34+'px)'}
stick.onlostpointercapture=()=>{joy=[0,0];stick.firstChild.style.transform=''}
let ctx=$('map').getContext('2d')
function map(){
 let a=ctx;a.setTransform(16,0,0,15,176,132);a.fillStyle='#e9eff2';a.fillRect(-11,-9,22,20)
 a.fillStyle='#a3e3d9';let areas=[[-7.5,-8,7.7,10.43],[.2,-8,9.8,14],[-1.56,6,11.56,4],[-10,2.43,20,3.57],[-5.85,6,4.29,4],[-10,5.54,3.99,4.46]];a.fillRect(...areas[zone])
 boxes.forEach(([x,z,u,v],i)=>{a.fillStyle=i<12?'#415d70':'#8296a4';a.fillRect(x,z,Math.max(u-x,.15),Math.max(v-z,.15))})
 stations.forEach(([,x,z],i)=>{a.fillStyle=i===site?'#f48625':'#fff';a.strokeStyle='#167978';a.lineWidth=.09;a.beginPath();a.arc(x,z,.25,0,Math.PI*2);a.fill();a.stroke()})
 a.translate(pos.x,pos.z);a.rotate(-yaw);a.beginPath();a.moveTo(0,-1.05);a.lineTo(.7,.74);a.lineTo(0,.48);a.lineTo(-.7,.74);a.closePath();a.strokeStyle='white';a.lineWidth=.24;a.stroke();a.fillStyle='#007e74';a.fill()
}
function free(x,z){return !boxes.some(([a,b,c,d])=>x>a-.23&&x<c+.23&&z>b-.23&&z<d+.23)}
let prev=performance.now()
// Station 07 was photographed inside the conveyor. Leave via the aisle anchor.
function inLoop(){return Math.hypot(pos.x-stations[6][1],pos.z-stations[6][2])<.001}
function frame(time){
 let elapsed=time-prev,dt=Math.min(.045,elapsed/1000);prev=time
 // Require sustained pressure before reducing resolution. Ignore tab switches and panorama loads.
 if(!photo&&pending<0&&!document.hidden&&elapsed>0&&elapsed<90){
  frameCost+=elapsed
  if(++samples===90){
   const avg=frameCost/samples
   let next=avg>23?Math.max(.7,renderScale-.15):avg<15?Math.min(1,renderScale+.05):renderScale
   if(next!==renderScale){renderScale=next;resize()}
   samples=frameCost=0
  }
 }
 let k=(...codes)=>+codes.some(c=>keys[c])
 if(hoverLook&&!dialog.open)turn(535*dt*edgeX,375*dt*edgeY)
 yaw+=(k('KeyQ')-k('KeyE'))*dt*1.9
 if(!photo&&pending<0){
 let x=k('KeyD','ArrowRight')-k('KeyA','ArrowLeft')+joy[0],z=k('KeyS','ArrowDown')-k('KeyW','ArrowUp')+joy[1],speed=dt*(k('ShiftLeft','ShiftRight')?5:2.65)/Math.max(1,Math.hypot(x,z))
 if((x||z)&&inLoop()){
  pos.set(stations[0][1],1.7,stations[0][2]);prior=null
  toast(tr('Returned from the loop to the aisle','已从输送带内侧返回通道'))
 }
 let nx=pos.x+(x*Math.cos(yaw)+z*Math.sin(yaw))*speed,nz=pos.z+(z*Math.cos(yaw)-x*Math.sin(yaw))*speed
 if(free(nx,pos.z))pos.x=nx;if(free(pos.x,nz))pos.z=nz
 let last=zone;zone=detect();let next=nearest();if(last!==zone||site!==next){site=next;labels()}
 }
 let best=Infinity,m=null
 if(!photo&&pending<0)for(let s of spots){let x=s[0]-pos.x,z=s[1]-pos.z,d=Math.hypot(x,z);const facing=(-Math.sin(yaw)*x-Math.cos(yaw)*z)/Math.max(.01,d)
  const score=d+3*(1-facing)-(s[5]?.76:0)
  if(!(zone===5||zone===2&&s[0]<0)&&d<(s[5]?3.25:2.3)&&score<best&&facing>.64&&!(pos.z<6&&s[1]>6&&s[0]>0)&&!(pos.z>2&&s[1]<0)){best=score;m=s}}
 if(near!==m){near=m;$('action').hidden=!near;if(near)$('action').textContent='ⓘ　'+equipmentName(near)}
 scene.userData.fanUpdate();movePallet(time);cam.rotation.set(pitch,yaw,0,'YXZ');map();reflectPass.update(time);drawCellField();renderer.render(scene,cam);requestAnimationFrame(frame)
}
window.alignProbes?.(stations);syncLocale()
 // Prime the glass and the materials visible at the workshop before the first displayed frame.
 go(2);cam.rotation.set(pitch,yaw,0,'YXZ')
 reflectPass.update(performance.now());renderer.render(scene,cam)
 go(0);preload(5);frame(performance.now())































