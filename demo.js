// [seconds, camera XYZ, subject XYZ, vertical lens angle]. One continuous
// path per shot. All positions are in the same frame as the photo stations.
function makeDirector(){
 const shots=[
  [[0,.059,1.686,-1.298,-.793,1.102,-3.358,52],
   [1.6,-.383,1.447,-1.538,-1.012,.94,-3.068,51],
   [3.1,-.673,1.093,-1.89,-.912,.84,-2.916,42],
   [4.08,-.686,1.026,-1.912,-.924,.836,-2.902,40],
   [4.74,-.589,1.273,-1.587,-.736,1.108,-2.84,46],
   [5.5,-.37,1.435,-1.214,-.356,1.151,-2.533,52],
   [6.25,.008,1.466,-1.275,.019,1.154,-2.512,51],
   [7.15,.377,1.352,-1.401,.183,1.028,-2.426,44],
   [7.97,.646,1.392,-1.528,.214,1.047,-2.441,45],
   [9.28,1.051,1.512,-1.956,.444,1.029,-2.982,47],
   [10.67,1.105,1.784,-2.509,.198,1.007,-3.721,45],
   [11.5,.941,1.912,-2.909,.243,1.019,-4.141,46],
   [12.53,.577,1.984,-3.043,.71,1.041,-4.351,46],
   [13.58,.331,1.834,-2.783,1.169,1.08,-4.012,47],
   [14.93,.376,1.529,-2.469,1.309,1.098,-3.621,45],
   [16.43,.53,1.414,-2.542,1.324,1.071,-3.502,42],
   [17.14,.864,1.53,-2.097,1.412,1.233,-3.432,43],
   [18.09,1.541,1.744,-1.795,1.882,1.213,-3.172,50],
   [19.09,1.816,1.432,-2.134,2.188,1.039,-3.245,47],
   [20.31,1.916,1.365,-2.267,2.288,1.016,-3.221,42]],
  [[20.31,.869,2.822,.214,.557,.808,-2.722,49],
   [24.3,.428,2.775,-.268,.535,.845,-3.164,50],
   [27.08,-.161,2.588,-.793,.566,.869,-3.179,52],
   [30.11,.069,2.301,-.876,.583,.914,-3.125,52],
   [33.88,.788,2.512,-.833,.813,.967,-3.087,53],
   [34.85,1.029,2.568,-.755,.904,.931,-3.07,54]],
  [[34.85,.914,1.55,-1.864,.338,.952,-2.602,49],
   [36.41,1.092,1.632,-2.339,.432,.977,-3.119,48],
   [38.3,.874,1.754,-3.172,.244,.976,-4.153,46],
   [39.6,.462,1.661,-3.341,.836,.989,-4.469,46],
   [41.32,.293,1.589,-3.059,1.242,1.124,-3.955,48]],
  [[41.32,.347,1.64,-2.713,1.302,1.108,-3.582,47],
   [43.38,.595,1.43,-2.49,1.293,1.103,-3.425,44],
   [44.34,1.141,1.681,-2.162,1.507,1.107,-3.353,49],
   [45.5,1.693,1.793,-1.771,1.998,1.138,-3.196,52],
   [46.78,1.866,1.488,-2.193,2.32,.991,-3.239,44],
   [47.61,1.953,1.383,-2.308,2.398,.961,-3.244,38]],
  [[47.61,-.396,2.317,-.95,.388,.878,-2.759,54],
   [51.1,-.372,2.693,-1.428,.566,.943,-3.258,53],
   [53.72,.748,2.735,-1.752,.748,.936,-3.787,56],
   [55.73,.958,2.041,-1.523,1.372,1.079,-3.515,49],
   [57.4,1.115,1.604,-1.829,1.487,1.119,-3.326,48],
   [58.44,1.702,1.847,-2.069,1.966,.875,-3.25,54],
   [59.91,1.871,1.457,-2.244,2.394,.981,-3.074,46],
   [60.87,2.065,1.983,-2.456,2.342,.902,-3.081,41],
   [61.76,2.518,2.112,-2.581,2.424,.863,-3.098,40],
   [63,3.026,1.745,-2.686,2.367,.883,-3.072,50]]
 ]
 function sample(t){
  let s=shots[0]
  for(const list of shots)if(t>=list[0][0])s=list
  let i=0
  while(i<s.length-2&&t>=s[i+1][0])i++
  const a=s[i],b=s[i+1],p=s[Math.max(0,i-1)],q=s[Math.min(s.length-1,i+2)]
  let d=b[0]-a[0],u=Math.min(1,Math.max(0,(t-a[0])/d))
  const r=u*u*(3-2*u)
  return a.slice(1).map((x,k)=>{
   const j=k+1,y=b[j],v=i===0?0:(y-p[j])/(b[0]-p[0]),w=q===b?0:(q[j]-x)/(q[0]-a[0])
   return x+r*(y-x)+d*u*(1-u)*((1-u)*v-u*w)
  })
 }
 function aim(t){
  let [x,y,z,X,Y,Z,f]=sample(t)
  // On narrow screens keep the tracked part inside the central optical field.
  const part=i=>factory.hubs[i].position
  const target=t<20.31?part(0):t<34.85?part(1).clone().lerp(part(2),Cycle.ramp(t,33.014,34.385)):t<47.61?part(2):part(3)
  const portrait=1-T.MathUtils.smoothstep(cam.aspect,.49,1.27)
  const focus=.11+portrait*.78
  X+=focus*(target.x-X);Z+=focus*(target.z-Z)
  Y+=(target.y-Y)*(.29+.13*portrait)
  Y-=.032
  pos.set(x,y,z)
  yaw=Math.atan2(x-X,z-Z);pitch=Math.atan2(Y-y,Math.hypot(X-x,Z-z))
  cam.fov=f+Math.min(44,Math.max(0,1.32-cam.aspect)*49)
  cam.updateProjectionMatrix()
 }
 return {sample,aim}
}

function makeDemo(){
 const dir=makeDirector()
 const el=$('transport'),bar=$('timeline'),watch=$('follow'),play=$('play'),launch=$('launch')
 let t=0,last=0,rate=1,running=false,active=false,follow=false,startPose,moved=false
 let drawn='',count=0,resume=false,scrubbing=false
 const phases=[
  ['Infeed','直线输送'],['Lift & transfer','顶升横移'],['ABB · Pick','ABB 取件'],['ABB · Load conveyor','ABB 放件'],
  ['Loop conveyor','环线输送'],['KUKA · Pick','库卡取件'],['KUKA · Sort','库卡分拣'],['Return to home','机械臂复位'],['Batch complete','本批完成']
 ]
 const glyph={
  play:'<path fill="currentColor" stroke="none" d="M6 3.8Q6 2 7.8 3L21 11Q22.5 12 21 13L7.8 21Q6 22 6 20Z"/>',
  pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',
  replay:'<path d="M4 11a8 8 0 1 1 2 6M4 5v6h6"/>',
  follow:'<path d="M8 4H4v4m0 8v4h4m8 0h4v-4m0-8V4h-4"/><circle cx="12" cy="12" r="3"/>',
  exit:'<path d="M6 6l12 12M6 18 18 6"/>'
 }
 const svg=k=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+glyph[k]+'</svg>'
 const title=(id,txt)=>{let o=$(id);o.title=txt;o.setAttribute('aria-label',txt)}
 const clock=x=>Math.floor(x/60)+':'+String(Math.floor(x)%60).padStart(2,'0')
 function locale(){
  launch.hidden=false
  launch.innerHTML=svg('play')+'<span>'+tr('Production demo','生产演示')+'</span><kbd>P</kbd>'
  title('launch',tr('Play the sorting sequence · P','播放自动分拣流程 · P'))
  title('exitDemo',tr('Exit demo · P','退出演示 · P'))
  title('speed',tr('Playback speed','播放速度'))
  title('timeline',tr('Seek through the production cycle','拖动查看生产过程'))
  $('exitDemo').innerHTML=svg('exit');drawn='';ui()
 }
 function ui(){
  const index=t<20.31?0:t<33.74?1:t<47.61?2:3,u=t-Cycle.period*index
  const step=t>=Cycle.finish?8:u<1.11?0:u<3.18?1:u<4.62?2:u<7.89?3:u<15.42?4:u<17.05?5:u<19.88?6:7
  const sig=[step,count,index,running,follow,rate,cn].join('|')
  if(!scrubbing)bar.value=t
  bar.style.setProperty('--done',(100*t/Cycle.finish).toFixed(2)+'%')
  const now=clock(t)+' / '+clock(Cycle.finish)
  if($('duration').textContent!==now)$('duration').textContent=now
  if(drawn===sig)return
  drawn=sig
  $('stage').textContent=phases[step][+cn]
  $('partNo').textContent=step===8?'4 / 4':tr('Part ','工件 ')+String(index+1).padStart(2,'0')
  $('partNo').dataset.color=step===8?'done':index%2?'orange':'blue'
  $('totals').textContent=tr('Sorted ','已分拣 ')+count+' / 4'
  $('totals').hidden=step===8
  play.innerHTML=svg(running?'pause':step===8?'replay':'play')
  title('play',running?tr('Pause · Space','暂停 · 空格'):step===8?tr('Replay','重播'):tr('Resume · Space','继续 · 空格'))
  watch.innerHTML=svg('follow')+'<span>'+tr(follow?'Following':'Follow',follow?'跟随中':'跟随')+'</span>'
  watch.setAttribute('aria-pressed',String(follow))
  title('follow',follow?tr('Use free camera','切换到自由视角'):tr('Follow the process','跟随生产流程'))
  $('speed').textContent=rate+'×'
  document.body.classList.toggle('directed',follow)
  if(active)$('area').textContent=tr('Automated sorting','自动分拣')
 }
 function seek(seconds){
  t=T.MathUtils.clamp(seconds,0,Cycle.finish)
  count=factory.update(t)
  if(t>=Cycle.finish)running=false
  if(follow)dir.aim(t)
  ui()
 }
 function start(){
  if(active)return
  if(photo||pending>=0)toggle()
  releaseLook();clear()
  startPose={p:pos.clone(),yaw,pitch,f:cam.fov,site,zone,prior}
  active=true;follow=true;moved=false
  el.hidden=false;document.body.classList.add('producing')
  factory.enable(true)
  last=performance.now();running=true;drawn=''
  seek(0);world.focus({preventScroll:true})
 }
 function stop(){
  if(!active)return
  releaseLook();clear()
  follow=running=active=scrubbing=false;factory.enable(false)
  el.hidden=true;document.body.classList.remove('producing','directed')
  pos.copy(startPose.p);yaw=startPose.yaw;pitch=startPose.pitch;cam.fov=startPose.f
  site=startPose.site;zone=startPose.zone;prior=startPose.prior
  cam.updateProjectionMatrix();labels();world.focus({preventScroll:true})
 }
 function detach(move=false){
  if(!active)return
  if(follow){follow=false;ui()}
  if(!move||moved)return
  moved=true
  if(!free(pos.x,pos.z)||pos.y>1.75||pos.y<1.25){
   pos.set(0,1.58,0);yaw=-.18;pitch=-.169
  }
  cam.fov=68;cam.updateProjectionMatrix()
 }
 function pause(){
  if(!active)return
  if(t>=Cycle.finish){follow=true;moved=false;seek(0)}
  running=!running;last=performance.now();ui()
 }
 function tick(now){
  if(!active)return
  if(running&&!document.hidden&&!dialog.open&&!scrubbing)seek(t+Math.max(0,Math.min(.12,(now-last)/1000))*rate)
  else if(follow)dir.aim(t)
  last=now
  const text=tr('Automated sorting','自动分拣')
  if($('area').textContent!==text)$('area').textContent=text
 }
 launch.onclick=start
 $('exitDemo').onclick=stop
 play.onclick=()=>{pause();world.focus({preventScroll:true})}
 $('speed').onclick=()=>{rate=rate===1?1.5:rate===1.5?2:rate===2?.5:1;ui()}
 watch.onclick=()=>{
  if(follow)detach(true)
  else{releaseLook();clear();follow=true;moved=false;dir.aim(t);ui()}
 }
 bar.max=Cycle.finish
 bar.onpointerdown=()=>{scrubbing=true;resume=running;running=false;ui()}
 bar.oninput=()=>seek(+bar.value)
 function release(){if(scrubbing){scrubbing=false;running=resume&&t<Cycle.finish;last=performance.now();ui()}}
 window.addEventListener('pointerup',release)
 window.addEventListener('pointercancel',release)
 document.addEventListener('visibilitychange',()=>{last=performance.now()})
 return {start,stop,pause,tick,seek,detach,locale,dir,get active(){return active},get follow(){return follow},get time(){return t},get running(){return running}}
}
