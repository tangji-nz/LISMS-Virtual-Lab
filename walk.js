// Zone, X, Z, panorama longitude at north, yaw, raw capture, optical height.
const stations=[[0, 0, 0, 0.7583967, -0.23, 61, 1.57495],
 [1, 8.53669, -2.52696, 0.50757, 1.53, 30, 1.58758],
 [2, 7.977, 5.142, 0.7576013, 2.94, 72, 1.59],
 [3, -0.06422, 2.20352, 0.7518538, -0.05, 59, 1.572],
 [4, 0.5272, 4.26805, 0.9981956, -1.57, 58, 1.58159],
 [0, -0.84553, -4.45851, 0.2507998, -2.82, 66, 1.58651],
 [0, 0.73923, -2.17868, 0.9032566, -0.2, 68, 1.57995],
 [0, 2.25514, -0.22528, 0.7692372, -0.015, 62, 1.57837],
 [1, 5.24196, -1.38908, 0.0039837, -0.7, 27, 1.59908],
 [1, 4.97904, -3.51661, 0.7458453, -1.28, 26, 1.60486],
 [3, 4.12741, 1.84363, 0.7442539, -0.39, 71, 1.58393],
 [0, 2.51902, -3.75013, 0.2561221, 2.32, 67, 1.58309]]
const photoFrames=[[0.9985789, -0.00771597, 0.05273177, 0.00747549, 0.99996075, 0.00475623, -0.0527664, -0.00435527, 0.99859739],
 [0.04754512, 0.00398165, -0.99886116, 0.00716784, 0.99996495, 0.00432724, 0.99884337, -0.00736541, 0.04751491],
 [0.99883509, -0.00701675, 0.04774131, 0.00685284, 0.99997005, 0.00359629, -0.04776511, -0.00326494, 0.99885326],
 [0.99990082, -0.00791779, 0.01164686, 0.00785283, 0.99995341, 0.00561288, -0.01169076, -0.00552086, 0.99991642],
 [0.01133719, -0.00404891, 0.99992753, 0.0089954, 0.99995175, 0.00394702, -0.99989527, 0.00895, 0.01137307],
 [-0.99995633, 0.00787994, -0.00502532, 0.00787354, 0.99996817, 0.00129203, 0.00503535, 0.0012524, -0.99998654],
 [0.57109238, -0.00772313, 0.82084947, 0.00709238, 0.99996484, 0.00447397, -0.82085516, 0.00326672, 0.57112707],
 [0.99268064, -0.00685663, 0.12057418, 0.0063123, 0.99996809, 0.00489589, -0.1206039, -0.00409895, 0.99269225],
 [-0.02502785, -0.00203229, 0.99968469, 0.00410271, 0.9999893, 0.00213563, -0.99967834, 0.00415487, -0.02501924],
 [0.99964074, -0.00609139, -0.02610142, 0.00618858, 0.99997421, 0.00364423, 0.02607855, -0.00380445, 0.99965266],
 [0.99931734, -0.00787529, -0.03609477, 0.00802117, 0.99996023, 0.00389847, 0.03606263, -0.00418533, 0.99934077],
 [-0.99920484, 0.01053298, -0.0384545, 0.01035065, 0.99993424, 0.00493731, 0.03850398, 0.00453535, -0.99924815]]
const zones=[['Smart Manufacturing Cell','智能制造单元'],['AI & Analytics','人工智能与数据分析'],['Workshop','加工车间'],['Lab Entrance','实验室入口'],['DM Light Testbed','轻量化数字制造测试平台'],['Technician’s Office','技术员办公室']]
spots.push(
 [-2.44,-4.995,'KUKA KR 10 R1100-2','The KR 10 moves along the KL 100 track. It sorts gauged hubs into blue and orange rows and retrieves each hub once Franka has removed its plug.','库卡沿 KL 100 滑轨移动，将量孔后的轮毂按蓝、橙两色分行放置。回送时，等弗兰卡拆下防护塞，再取回轮毂。','kuka'],
 [-4.753,-4.233,'ABB IRB 1300-11/0.9','ABB 01 transfers each hub from the lift to the loop. During recovery it returns each hub to its original numbered pallet.','立柱上的 ABB 01 将轮毂从顶升台转移到环线。回送时，它把每件轮毂放回原编号托盘。','abb'],
 [-4.335,-6.626,'ABB · Window station','ABB 02 checks a reference ring, then lowers a simulated plug gauge into the centre bore at the rear bend. The exact arm model is unconfirmed.','靠窗的 ABB 02 先用标准环校验量规，随后在环线后弯停稳时检查轮毂中心孔。量规为仿真工装，该机械臂的具体型号尚未核实。'],
 [-1.791,-3.512,'Franka Research 3','Franka picks a matching dust plug from the bench. The tray moves into reach and locks before insertion. Franka returns the plug to its socket before KUKA takes the hub back.','弗兰卡从工作台取出同号防护塞，等料台移到装配位并锁定后装入孔口。回送时先拆塞，库卡再取回轮毂。','franka'],
 [-2.08,-6.95,'EMCO Concept TURN 155','The enclosed machine tool is part of the manufacturing cell. Its enclosure and console are reconstructed from multiple panoramas.','这台封闭式数控机床属于制造单元。机罩和控制面板由多张全景照片重建。'],[-3.65,-2.04,'Serpentine conveyor','Two carriers index around one loop. They stop together for the window-side ABB to check each bore. The front bend returns parts to the pallet lift.','两块载板沿同一条环线朝一个方向步进，量孔时同时停稳。回送时，轮毂经前弯送回上料端。'],[-2,7.53,'DM Light Testbed','Explore the monitoring station for tracking jobs, downtime and power consumption.','这里展示工单跟踪、停机监测与用电监测的工位。'],[2.03,6.65,'3D Printing','The workshop includes a simplified additive manufacturing bench.','加工车间内的简化增材制造工作台。'],[4.58,-3.61,'AI & Analytics','Computer workstations support analysis of manufacturing data. Display charts are illustrative.','计算机工位用于制造数据分析。屏幕图表为示意数据。'])
const translatedTitles=['库卡 KR 10 R1100-2','ABB IRB 1300-11/0.9 机械臂','窗边 ABB 机械臂','弗兰卡研究型协作臂 FR3','数控车床','蛇形输送线','轻量化数字制造测试平台','三维打印','人工智能与数据分析']
spots.push([.739,2.982,'3D Printer','The enclosed printer and its rolling cabinet stand beside the cell fence.','封闭式打印机和移动柜位于制造单元围栏旁。'])
translatedTitles.push('三维打印机')
spots.push([-6.32,-2.197,'ABB OmniCore C30','Two controllers with FlexPendant units.','两台控制器各配一台手持示教器。'],[-6.58,-4.8,'Linear conveyor','Four numbered pallets ride on twin belts. In the simulation, a pop-up transfer presents each pallet to ABB. On return, the belts index backwards one pallet at a time.','双带承托四个编号托盘。仿真中，顶升横移机构把托盘送到 ABB 取放位。回送时，直线输送机逐个托盘反向步进。'])
translatedTitles.push('ABB 控制器','直线托盘输送线')
spots.push([2.42,-3.07,'Sorting slide','The four-place slide shuttles between KUKA and Franka. Numbered pockets move together. KUKA waits for the slide to return before entering.','四个编号料位共用一个滑台，在库卡和弗兰卡之间往返。只有滑台回到分拣位后，库卡才能进入。'])
translatedTitles.push('分拣滑台')
const anchors=[[1.746,-3.69],[-.34,-2.982],[-.016,-5.121],[2.28,-2.25],[2.092,-5.2],[.66,-1],[2.19,5.04],[5.094,3.9],[6.94,-4.13],[4.007,-.192],[-1.285,-.97],[-1.517,-3.45],[2.42,-3.07]]
spots.forEach((item,i)=>{item[0]=anchors[i][0];item[1]=anchors[i][1]})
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
 demo.locale()
 toast('')
}
let cn=false,yaw=0,pitch=-.09,zone=-1,photo=false,site=0,pending=-1,prior=null,hoverLook=false,drag=null,joy=[0,0],near,keys={},textures=[],loaded=[],dialog=$('panel'),world=$('world')
const tr=(a,b)=>cn?b:a,pos=cam.position
let renderScale=1,frameCost=0,samples=0
function resize(){
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
 const budget=matchMedia('(pointer:coarse)').matches?1450000:4800000
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(budget/(innerWidth*innerHeight)))*renderScale)
 renderer.setSize(innerWidth,innerHeight)
}
onresize=resize;resize()
let timer
function toast(msg){clearTimeout(timer);$('notice').textContent=msg;$('notice').hidden=!msg;timer=setTimeout(()=>$('notice').hidden=true,2900)}
function detect(){
 if(pos.z>=3.35)return pos.x<-.4?5:pos.x<2.86?4:2
 if(pos.z<1.12&&pos.x<3.606)return 0
 return pos.x>5.1||pos.z<1.12&&pos.x>3.6?1:3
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
 if(demo.active)demo.stop()
 clear();pending=-1;prior=null;photo=false;cam.layers.set(0)
 let [area,x,z,,angle]=stations[i]
 pos.set(x,stations[i][6],z);yaw=angle;pitch=(i===3?-.005:i===7?-.075:i===8?-.045:i===10?-.035:-.145);zone=area;site=i
 cam.fov=68;cam.updateProjectionMatrix();labels();dialog.close();toast('')
}
function labels(){
 const locked=document.pointerLockElement===world||hoverLook
 document.documentElement.classList.toggle("looking",locked)
 $('look').setAttribute('aria-pressed',locked)
 $('look').title=tr('L · Toggle free look','L · 切换自由环视')
 $('station').textContent=(pending>=0?tr('Loading…','加载中…'):tr('Camera ','机位 ')+String(site+1).padStart(2,'0'))

 $('area').textContent=demo.follow?demo.areaName():site===7?tr('Collaborative Assembly','人机协作装配工位'):zones[zone][+cn];$('mapTitle').textContent=tr('Floor plan','楼层导航')
 $('switch').textContent=photo?tr('Back to 3D','返回三维'):tr('360° view','实景全景')
 $('thumb').src='assets/thumb'+site+'.jpg'
 $('guide').innerHTML=(photo?'<kbd>V</kbd>'+tr('Back to 3D','返回三维'):'<kbd>WASD</kbd>'+(inLoop()?tr('Return to aisle','返回通道'):tr('Move','移动')))+' <kbd>L</kbd>'+ (locked?tr('Release mouse','释放鼠标'):tr('Free look','自由环视'))+(photo?tr(' · Scroll to zoom',' · 滚轮缩放'):' <kbd>V</kbd>360° <kbd>M</kbd>'+tr('Map','导航'))
 $('guide').hidden=false
 $('aisle').hidden=photo||pending>=0||!(inLoop()||inPocket())
 $('aisle').textContent=tr('↩  Back to aisle','↩  返回通道')
 $('stick').hidden=photo;$('dot').hidden=photo
}
$('lang').onclick=e=>{cn=!cn;syncLocale();labels();if(e.detail)world.focus({preventScroll:true})}
function show(title,content){
 releaseLook();clear();dialog.innerHTML='<button class="close" aria-label="'+tr('Close','关闭')+'">✕</button><small>'+tr('LISMS / LEVEL 8','LISMS / 八楼')+'</small><h2>'+title+'</h2>'+content
 dialog.querySelector('.close').onclick=()=>dialog.close();dialog.showModal()
}
$('plan').onclick=()=>{
 show(tr('Camera positions','拍摄机位'),stations.map(([z],i)=>'<button data-zone="'+i+'">'+String(i+1).padStart(2,'0')+'　'+(i===7?tr('Collaborative Assembly','人机协作装配工位'):zones[z][+cn])+(i===site?'　●':'')+'</button>').join('')+'<button id="officeJump">'+tr('Technician’s office · 3D','技术员办公室 · 三维')+'</button>')
 $('officeJump').onclick=()=>{go(4);pos.set(-1.15,1.58,5.8);yaw=1.023;pitch=-.109;zone=5;labels()}
 dialog.querySelectorAll('[data-zone]').forEach(b=>b.onclick=()=>go(+b.dataset.zone))
}
$('help').onclick=()=>show(tr('Explore the lab','探索实验室'),'<p>'+tr('Walk with WASD or the arrow keys. Hold Shift to run. Drag to look around or turn with Q and E. On mobile, use the left joystick and swipe to look.','使用 WASD 或方向键移动，Shift 加速，拖动鼠标或用 Q、E 转向。手机使用左侧摇杆移动，滑动屏幕环视。')+'</p><p>'+tr('The line runs while you walk. Press P to follow it or return to your view. Space pauses or resumes production. In follow mode, pick Build or Return, then select a robot to jump to its operation. Green dots show which arms are working. Overview keeps the whole cell in view.','产线会在自由行走时持续运行。按 P 跟拍或回到原位，空格暂停或继续。跟拍时可选装配或回送，再点机械臂名称跳到相应工序。绿点表示该臂正在作业。点总览可同时观察四台臂。')+'</p><p>'+tr('ABB 01 loads each hub. ABB 02 gauges the bore, KUKA sorts by colour and Franka fits the numbered plug. The slide, gauges and plugs are simulated. After four hubs, Franka removes each plug and the line returns the hubs to their original pallets. M opens the map, V switches to a panorama, R returns to camera 01 and B restores your previous view. L toggles free look. F opens equipment details. G toggles Gaussian rendering.','ABB 01 上料，ABB 02 量孔，库卡按颜色分拣，弗兰卡装上同号防护塞。滑台、量规和防护塞为仿真工装。装满四件后，弗兰卡依次拆塞，产线将轮毂送回各自的原托盘。M 打开导航，V 切换实景，R 回到起点，B 回到原站位，L 切换自由环视，F 查看设备介绍，G 开关高斯渲染。')+'</p>')
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
if(!document.fullscreenEnabled)$('full').hidden=true
// Inside-out sphere. At zero yaw the camera looks down -Z (u = .75).
// Correct the panorama, never the shared camera orientation or lens.
const shell=new T.Mesh(new T.SphereGeometry(32,96,64).scale(-1,1,1),new T.MeshBasicMaterial({depthWrite:false}))
shell.layers.set(1);scene.add(shell)
const cache=[]
function loadPhoto(i,url){
 new T.TextureLoader().load(url,t=>{
  t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping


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
 pos.set(x,stations[i][6],z);zone=stations[i][0];shell.position.copy(pos);shell.quaternion.setFromRotationMatrix(new T.Matrix4().setFromMatrix3(new T.Matrix3().set(...photoFrames[i])));shell.material.map=textures[i];shell.material.needsUpdate=true
 pending=-1;photo=true;cam.layers.set(1);labels()
}
function toggle(){
 if(demo.active)demo.stop()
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
world.onwheel=e=>{if(demo.follow){demo.inspect(0,0,e.deltaY*.035);return}cam.fov=T.MathUtils.clamp(cam.fov+e.deltaY*.035,36,100);cam.updateProjectionMatrix()}
$('action').onclick=()=>{
 if(!near)return
 const specs={abb:'六轴工业机械臂 · 额定负载 11 千克 · 工作半径 0.9 米',kuka:'六轴工业机械臂 · 最大负载 10 千克 · KL 100 直线滑轨',franka:'七轴协作机械臂 · 负载 3 千克 · 工作半径 855 毫米'}
 const details=!near[5]?'':cn?'<p>'+specs[near[5]]+'</p>':'<img class="device" src="assets/'+near[5]+'.png" alt="'+near[2]+'">'
 show(equipmentName(near),'<p>'+near[cn?4:3]+'</p>'+details)
}
function clear(){keys={};drag=null;restStick()}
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
 if(demo.follow)demo.detach()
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
 if(demo.follow){demo.inspect(dx,dy);return}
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
 if(e.target===$('timeline')&&e.code.startsWith('Arrow'))return
 keys[e.code]=1
 if(e.repeat)return
 if(e.code==='KeyP'){demo.active?demo.stop():demo.start();return}
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();demo.pause();return}
 if(demo.active&&e.code==='Escape'&&!wantsLook){demo.stop();return}
 if(demo.active&&e.code==='KeyB'){demo.stop();return}
 if(e.code==='KeyG'&&!photo)switchGS()
 if(e.code==='KeyL'){e.preventDefault();toggleLook();return}
 if(e.code==='Escape'&&(wantsLook||document.pointerLockElement===world)){releaseLook();return}
 if(e.code==='KeyF'&&!demo.active&&near&&!photo)$('action').click()
 if(e.code==='KeyB'){if(!photo&&!prior&&pending<0&&(inPocket()||inLoop()))go(0);else restore()}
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
// Convert screen pixels to the pad's local frame, including landscape scaling.
// Ignore small centre movements when a thumb first settles on the pad.
let stickPointer=null
function steer(e){
 if(stickPointer!==e.pointerId)return
 const r=stick.getBoundingClientRect()
 if(!r.width||!r.height)return
 const dx=((e.clientX-r.left)/r.width-.5)*stick.offsetWidth
 const dz=((e.clientY-r.top)/r.height-.5)*stick.offsetHeight
 const len=Math.hypot(dx,dz),gain=len<=4?0:Math.min(1,(len-4)/30)/len
 joy=[dx*gain,dz*gain]
 stick.firstChild.style.transform='translate('+joy[0]*34+'px,'+joy[1]*34+'px)'
}
function restStick(){
 stickPointer=null;joy=[0,0];stick.firstChild.style.transform=''
}
stick.onpointerdown=e=>{
 if(stickPointer!==null)return
 stickPointer=e.pointerId;stick.setPointerCapture(e.pointerId);steer(e)
}
stick.onpointermove=steer
stick.onlostpointercapture=stick.onpointercancel=stick.onpointerup=e=>{if(e.pointerId===stickPointer)restStick()}
window.addEventListener('resize',restStick)
let ctx=$('map').getContext('2d')
function map(){
 let a=ctx;a.setTransform(19.5,0,0,19.5,112,142);a.fillStyle='#e9eff2';a.fillRect(-10,-9,28,20)
 a.fillStyle='#a3e3d9';let areas=[[-1.95,-6.46,5.56,7.57],[3.61,-6.46,7.21,9.8],[2.86,3.35,7.96,3.57],[-4.37,1.11,9.47,2.24],[-.4,3.35,3.26,3.57],[-4.37,3.35,3.97,3.57]];a.fillRect(...areas[zone])
 boxes.forEach(([x,z,u,v],i)=>{a.fillStyle=i<12?'#415d70':'#8296a4';a.fillRect(x,z,Math.max(u-x,.15),Math.max(v-z,.15))})
 if(!photo)for(let [i,o] of factory.hubs.entries()){
  const {x,z}=o.position
  a.beginPath();a.arc(x,z,.178,0,Math.PI*2);a.fillStyle=i%2?'#eb822e':'#167ab5';a.fill()
  a.strokeStyle='#fff';a.lineWidth=.061;a.stroke()
 }
 stations.forEach(([,x,z],i)=>{a.fillStyle=i===site?'#f48625':'#fff';a.strokeStyle='#167978';a.lineWidth=.09;a.beginPath();a.arc(x,z,.25,0,Math.PI*2);a.fill();a.stroke()})
 a.translate(pos.x,pos.z);a.rotate(-yaw);a.beginPath();a.moveTo(0,-1.05);a.lineTo(.7,.74);a.lineTo(0,.48);a.lineTo(-.7,.74);a.closePath();a.strokeStyle='white';a.lineWidth=.24;a.stroke();a.fillStyle='#007e74';a.fill()
}
function free(x,z){
 if(x>=8.15&&x<9.56&&z>=3.16&&z<=4.56){
  const a=doorState.angle,dx=x-8.353,dz=z-3.365,cs=Math.cos(a),sn=Math.sin(a)
  const along=Math.max(0,Math.min(.982,dx*cs+dz*sn))
  if(Math.hypot(dx-along*cs,dz-along*sn)<.173)return false
 }
 if(x< -4.2||x>10.64||z< -6.27||z>6.74)return false
 return !boxes.some(([a,b,c,d])=>{
  let dx=Math.max(a-x,x-c,0),dz=Math.max(b-z,z-d,0)
  return dx*dx+dz*dz<.16*.16
 })
}
let prev=performance.now()
// Station 07 was photographed inside the conveyor. Leave via the aisle anchor.
// The lift now closes off the small pocket at camera 06. Keep it
// explorable from the floor plan and give its visitors an explicit way out.
function inPocket(){return pos.x<-.1&&pos.z< -3.12&&site===5}
$('aisle').onclick=()=>go(0)
function inLoop(){return Math.hypot(pos.x-stations[6][1],pos.z-stations[6][2])<.001}
function frame(time){
 let elapsed=time-prev,dt=Math.min(.045,elapsed/1000);prev=time
 // Require sustained pressure before reducing resolution. Ignore tab switches and panorama loads.
 if(!photo&&pending<0&&!document.hidden&&elapsed>0&&elapsed<230){
  frameCost+=elapsed
  if(++samples===90){
   const avg=frameCost/samples
   let next=avg>23?Math.max(.6,renderScale-.1):avg<17.55?Math.min(1,renderScale+.05):renderScale
   if(next!==renderScale){renderScale=next;resize()}
   samples=frameCost=0
  }
 }
 let k=(...codes)=>+codes.some(c=>keys[c])
 if(demo.active&&(k('KeyA','KeyD','KeyS','KeyW','KeyQ','KeyE','ArrowDown','ArrowUp','ArrowLeft','ArrowRight')||joy[0]||joy[1]))demo.detach(true)
 if(hoverLook&&!dialog.open)turn(535*dt*edgeX,375*dt*edgeY)
 yaw+=(k('KeyQ')-k('KeyE'))*dt*1.9
 if(!photo&&pending<0&&!demo.follow){
 let x=k('KeyD','ArrowRight')-k('KeyA','ArrowLeft')+joy[0],z=k('KeyS','ArrowDown')-k('KeyW','ArrowUp')+joy[1],speed=dt*(k('ShiftLeft','ShiftRight')?3.7:1.72)/Math.max(1,Math.hypot(x,z))
 if((x||z)&&inLoop()){
  pos.set(stations[0][1],stations[0][6],stations[0][2]);prior=null
  toast(tr('Returned from the loop to the aisle','已从输送带内侧返回通道'))
 }
 let nx=pos.x+(x*Math.cos(yaw)+z*Math.sin(yaw))*speed,nz=pos.z+(z*Math.cos(yaw)-x*Math.sin(yaw))*speed
 if(free(nx,pos.z))pos.x=nx;if(free(pos.x,nz))pos.z=nz
 if(x||z)pos.y+=(1.58-pos.y)*Math.min(1,dt*8)
 let last=zone;zone=detect();let next=nearest();if(last!==zone||site!==next){site=next;labels()}
 }
 let best=Infinity,m=null
 if(!demo.active&&!photo&&pending<0)for(let s of spots){let x=s[0]-pos.x,z=s[1]-pos.z,d=Math.hypot(x,z);const facing=(-Math.sin(yaw)*x-Math.cos(yaw)*z)/Math.max(.01,d)
  const score=d+3*(1-facing)-(s[5]?.76:0)
  if(!(zone===5||zone===2&&s[0]<0)&&d<(s[5]?3.25:2.3)&&score<best&&facing>.64&&!((pos.z-3.35)*(s[1]-3.35)<0)&&!(pos.z>1.12&&s[1]<0)){best=score;m=s}}
 if(near!==m){near=m;$('action').hidden=!near;if(near)$('action').textContent='ⓘ　'+equipmentName(near)}
 scene.userData.fanUpdate();demo.tick(time);approachDoor(dt);cam.rotation.set(pitch,yaw,0,'YXZ')
 if(!demo.follow&&ctx.canvas.clientWidth)map()
 motionLight.update();reflectPass.update(time);drawCellField();renderer.render(scene,cam);requestAnimationFrame(frame)
}
const demo=makeDemo()
window.alignProbes?.(stations);syncLocale()
 // Prime the glass and the materials visible at the workshop before the first displayed frame.
 go(2);cam.rotation.set(pitch,yaw,0,'YXZ')
 reflectPass.update(performance.now());renderer.render(scene,cam)
 go(0);frame(performance.now())
// Avoid starting the conveyor behind a loading screen during texture decoding.
const entryParams=new URLSearchParams(location.search),autoPlay=entryParams.get('demo')==='1'
function reveal(now){
 if(renderer.capabilities.isWebGL2&&(!scene.userData.surfaceReady||scene.userData.bakes!==2)&&now<firstDraw+4500){
  requestAnimationFrame(reveal);return
 }
 window.enterLab()
 const overview=entryParams.get('view')==='cell'&&!entryParams.has('station')
 if(autoPlay){
  if(entryParams.get('leg')==='return')demo.seek(Cycle.returnAt)
  else if(overview)demo.seek(34.44)
  demo.jump(entryParams.get('station'),true)
 }
 demo.boot(autoPlay,now,overview)
}
const firstDraw=performance.now()
requestAnimationFrame(reveal)
