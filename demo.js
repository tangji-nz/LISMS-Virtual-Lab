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
   [24.3,.512,2.732,-.282,.535,.845,-3.164,50],
   [27.08,-.17,2.295,-.916,.566,.869,-3.179,52],
   [30.11,-.139,2.182,-.936,.583,.914,-3.125,52],
   [33.88,.868,2.219,-.732,.813,.967,-3.087,53],
   [34.85,1.004,2.336,-.693,.904,.931,-3.07,54]],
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
  [[47.61,.981,1.862,-1.575,.418,.976,-2.81,52],
   [51.1,.917,2.402,-1.94,.569,.973,-3.537,53],
   [53.72,.354,2.362,-2.118,.876,.935,-3.852,52],
   [55.73,.271,1.546,-2.453,1.268,1.065,-3.591,47],
   [57.4,.82,1.521,-1.782,1.408,1.132,-3.396,48],
   [58.44,1.695,1.459,-1.687,1.904,1.133,-3.252,52],
   [59.91,1.853,1.386,-2.245,2.383,1.004,-3.071,47],
   [60.87,2.272,1.37,-2.56,2.418,.914,-3.101,57],
   [61.76,2.718,1.56,-2.543,2.396,.908,-3.097,53],
   [63,3.026,1.745,-2.686,2.367,.883,-3.072,50]]
 ]
 // The return camera travels along the near leg, looking into the front U.
 // Times below are measured from the rack-full signal. The first and last
 // camera poses, subject and lens meet the sorting shots exactly.
 const recovery=[
  [[0,3.026,1.745,-2.686,2.367,.883,-3.072,50],
   [1.29,2.789,1.611,-2.537,2.412,.922,-3.047,54],
   [2.27,2.135,1.457,-2.539,2.408,.951,-3.073,54],
   [3.12,1.856,1.374,-2.28,2.364,.971,-3.084,46],
   [3.84,1.706,1.471,-1.694,2.187,1.112,-3.039,52],
   [4.56,1.287,1.564,-1.502,1.831,1.183,-2.987,54],
   [5.51,.738,1.484,-1.927,1.39,1.167,-3.436,45],
   [6.35,.514,1.361,-2.469,1.269,1.044,-3.474,41],
   [7.24,.416,1.435,-2.521,1.256,1.001,-3.423,42],
   [8.37,.223,1.629,-2.102,1.146,.965,-2.878,47],
   [9.38,.164,1.774,-1.482,1.109,.928,-2.147,46],
   [10.77,.267,1.766,-.694,1.024,.94,-1.354,48],
   [11.88,.33,1.685,-.151,.589,.979,-1.138,48],
   [12.69,.411,1.597,-.29,.277,.974,-1.49,47],
   [13.85,.593,1.503,-.914,.227,.998,-2.096,43],
   [14.81,.52,1.382,-1.342,.201,1.046,-2.402,45],
   [15.78,.422,1.228,-1.379,.203,1.034,-2.389,42],
   [16.49,.239,1.392,-1.216,.077,1.135,-2.368,51],
   [17.09,-.118,1.409,-1.103,-.476,1.164,-2.337,54],
   [17.91,-.475,1.316,-1.519,-.81,1.048,-2.765,51],
   [18.89,-.644,1.029,-1.927,-.936,.788,-2.905,38],
   [19.63,-.715,1.113,-1.965,-1.142,.789,-2.926,40],
   [20.37,-.656,1.282,-2.075,-1.443,.73,-2.912,43],
   [21.71,-.529,1.429,-2.241,-1.487,.637,-2.957,43],
   [22.85,-.405,1.508,-2.461,-1.466,.619,-3.404,49]],
  [[22.85,-.054,2.525,.228,.72,.745,-2.365,54],
   [25.38,.011,2.467,.398,.66,.771,-2.094,52],
   [27.77,.054,1.923,.314,.297,.923,-2.485,53],
   [30.6,-.14,1.795,-.127,.165,.914,-2.845,51],
   [33.1,-.508,1.943,-.641,-.428,.914,-3.079,51],
   [36.25,-.528,2.369,-1.409,-.61,.87,-3.182,53]],
  [[36.25,.269,2.001,-.647,1.076,.949,-2.211,53],
   [38.44,.126,1.856,-.199,.872,.908,-1.388,51],
   [40.42,.546,1.696,-.625,.274,.981,-1.815,49],
   [42.44,.831,1.483,-1.383,.179,1.096,-2.401,44],
   [43.91,.394,1.589,-.922,-.012,1.119,-2.305,52],
   [45.41,-.552,1.386,-1.394,-.836,1.043,-2.826,51],
   [46.74,-.677,1.32,-1.648,-1.046,.895,-2.982,48],
   [48.72,-.453,1.385,-2.164,-1.374,.718,-3.062,48],
   [49.65,-.494,1.519,-2.212,-1.412,.735,-3.427,49]],
  [[49.65,.216,1.611,-1.417,1.154,.958,-2.141,49],
   [51.21,.377,1.534,-.378,1.033,.947,-1.237,50],
   [52.06,.355,1.484,-.142,.566,.962,-1.101,46],
   [53.84,.473,1.573,-.718,.204,.946,-1.991,50],
   [55.16,.497,1.385,-1.496,.155,1.051,-2.497,46],
   [56.43,.283,1.367,-1.284,.151,1.109,-2.372,48],
   [57.28,-.097,1.542,-1.047,-.474,1.092,-2.474,54],
   [58.38,-.511,1.407,-1.753,-.892,.994,-2.905,48],
   [59.31,-.706,1.076,-1.933,-.956,.784,-2.873,39],
   [60.49,-.685,1.245,-1.942,-1.346,.747,-2.997,45],
   [61.54,-.488,1.489,-1.927,-1.302,.713,-3.129,50],
   [62.47,-.041,1.67,-1.403,-.943,.993,-3.416,53],
   [63,.059,1.686,-1.298,-.793,1.102,-3.358,52]]
 ]
 for(const shot of recovery){
  for(const point of shot)point[0]+=Cycle.returnAt
  shots.push(shot)
 }
 function tracked(t){
  if(t<Cycle.returnAt)return t<20.31?0:t<33.74?1:t<47.61?2:3
  const u=t-Cycle.returnAt
  return u<22.85?3:u<36.25?2:u<49.65?1:0
 }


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
  const target=t>=Cycle.returnAt?part(tracked(t)):t<20.31?part(0):t<34.85?part(1).clone().lerp(part(2),Cycle.ramp(t,33.014,34.385)):t<47.61?part(2):part(3)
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
 return {sample,aim,tracked}
}

// One clock drives the equipment in every view. The camera is a subscriber,
// so switching modes never resets the parts, drive phase, speed or pause state.
function makeDemo(){
 const dir=makeDirector()
 const el=$('transport'),bar=$('timeline'),play=$('play'),launch=$('launch'),quick=$('quickPlay')
 const sortBtn=$('sortLeg'),backBtn=$('returnLeg'),total=Cycle.finish
 let t=0,last=null,rate=1,running=true,follow=false,lap=1,startPose
 let drawn='',scrubbing=false,pan=0,tilt=0,lens=0,hold=0
 const phases=[
  ['Infeed','直线进料'],['Lift & transfer','顶升横移'],['ABB · Pick','ABB 取件'],['ABB · Load loop','ABB 装上环线'],
  ['Loop conveyor','环线输送'],['KUKA · Pick','库卡取件'],['KUKA · Sort','库卡分拣'],['Rack full','分拣台已满'],
  ['KUKA · Unload rack','库卡从分拣台取件'],['KUKA · Load loop','库卡装上环线'],['Return loop','环线回送'],
  ['ABB · Unload loop','ABB 从环线取件'],['ABB · Refill pallet','ABB 放回原托盘'],['Lower pallet','托盘横移下降'],['Index back','直线回位']
 ]
 const glyph={
  play:'<path fill="currentColor" stroke="none" d="M6 3.8Q6 2 7.8 3L21 11Q22.5 12 21 13L7.8 21Q6 22 6 20Z"/>',
  pause:'<path stroke-width="3.6" d="M8 5v14m8-14v14"/>',
  follow:'<rect x="2.2" y="5.5" width="13.5" height="13" rx="3"/><path d="m16 10 5.5-3v10L16 14z"/>',
  walk:'<circle cx="14" cy="4" r="1.9"/><path d="m6 12 2-3 4-1.5 3.2 5L19 14m-7-6.5L10 14l4 3 1 5m-5-8-1.5 4L5 21"/>'
 }
 const svg=k=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+glyph[k]+'</svg>'
 const title=(id,txt)=>{let o=$(id);o.title=txt;o.setAttribute('aria-label',txt)}
 const clock=x=>Math.floor(x/60)+':'+String(Math.floor(x)%60).padStart(2,'0')
 const focus=()=>world.focus({preventScroll:true})
 function locale(){
  $('lineControl').hidden=false
  title('speed',tr('Change line speed','调整产线速度'))
  title('timeline',tr('Seek through the production cycle','拖动查看循环过程'))
  title('sortLeg',tr('Jump to the start of sorting','跳到分拣开始'))
  title('returnLeg',tr('Jump to the start of the return trip','跳到回送开始'))
  sortBtn.textContent=tr('Sort','分拣');backBtn.textContent=tr('Return','回送')
  drawn='';ui()
 }
 function phase(back,i){
  const u=t-(back?Cycle.returnAt:0)-Cycle.period*(back?3-i:i)
  if(back)return u<3.58?8:u<Cycle.back.advance?9:u<Cycle.back.stop?10:u<16.24?11:u<19.41?12:u<Cycle.back.index?13:14
  return u<1.11?0:u<3.18?1:u<4.62?2:u<Cycle.sort.advance?3:u<Cycle.sort.stop?4:u<17.05?5:(u<19.88||i<3)?6:7
 }
 function ui(){
  const {returning,rack,returned}=factory.state
  const count=returning?returned:rack,index=dir.tracked(t),step=phase(returning,index)
  if(follow){
   if(!scrubbing)bar.value=t
   bar.style.setProperty('--done',(100*t/total).toFixed(2)+'%')
   const now=clock(t)+' / '+clock(total)
   if($('duration').textContent!==now)$('duration').textContent=now
  }
  const sig=[returning,count,running,follow,rate,cn,follow?step:-1,follow?index:-1].join('|')
  if(drawn===sig)return
  drawn=sig
  const tally=count+' / 4'
  const status=running?(returning?tr('Returning','回送中'):tr('Sorting','分拣中')):tr('Paused','已暂停')
  const action=follow?tr('Free walk','自由行走'):tr('Auto follow','自动跟拍')
  launch.innerHTML=svg(follow?'walk':'follow')+
   '<span class="lineText">'+action+(follow?'':'<small>'+status+' · '+count+'/4</small>')+'</span><kbd>P</kbd>'
  title('launch',action+' · P')
  launch.setAttribute('aria-pressed',String(follow))
  quick.hidden=follow
  $('lineControl').classList.toggle('paused',!running)
  play.innerHTML=quick.innerHTML=svg(running?'pause':'play')
  for(const id of ['play','quickPlay'])title(id,running?tr('Pause line · Space','暂停产线 · 空格'):tr('Resume line · Space','继续运行 · 空格'))
  if(!follow)return
  $('area').textContent=areaName()
  $('stage').textContent=phases[step][+cn]
  $('partNo').textContent=tr('Part ','工件 ')+String(index+1).padStart(2,'0')
  $('partNo').dataset.color=index%2?'orange':'blue'
  $('totals').textContent=(returning?tr('Returned ','已回送 '):tr('Sorted ','已分拣 '))+tally
  $('speed').textContent=rate+'×'
  sortBtn.setAttribute('aria-pressed',String(!returning));backBtn.setAttribute('aria-pressed',String(returning))
 }
 function areaName(){return factory.state.returning?tr('Pallet return','工件回送'):tr('Automated sorting','自动分拣')}
 function aim(){
  dir.aim(t)
  yaw+=pan;pitch=T.MathUtils.clamp(pitch+tilt,-1.51,1.51)
  if(lens){cam.fov=T.MathUtils.clamp(cam.fov+lens,29,106);cam.updateProjectionMatrix()}
 }
 function inspect(dx,dy,df=0){
  const amount=.004*cam.fov/68
  pan=T.MathUtils.clamp(pan-dx*amount,-2.7,2.7)
  tilt=T.MathUtils.clamp(tilt-dy*amount,-1,1.45)
  lens=T.MathUtils.clamp(lens+df,-24,22)
  hold=performance.now()+940;aim()
 }
 function resetLens(){pan=tilt=lens=hold=0}
 function seek(seconds){
  t=T.MathUtils.clamp(seconds,0,total);last=performance.now()
  factory.update(t);resetLens()
  if(follow)aim()
  ui()
 }
 function start(){
  if(follow)return
  if(photo||pending>=0)toggle()
  releaseLook();clear()
  startPose={p:pos.clone(),yaw,pitch,f:cam.fov,site,zone,prior}
  follow=true;resetLens()
  el.hidden=false;document.body.classList.add('producing')
  aim();ui();focus()
 }
 function stop(move=false){
  if(!follow)return
  if(!move)clear()
  release()
  follow=false;el.hidden=true;document.body.classList.remove('producing')
  pos.copy(startPose.p);yaw=startPose.yaw;pitch=startPose.pitch;cam.fov=startPose.f
  site=startPose.site;zone=startPose.zone;prior=startPose.prior
  cam.updateProjectionMatrix();labels();ui();focus()
 }
 function pause(){
  running=!running;last=performance.now();ui()
 }
 function boot(autoPlay,now){
  last=now
  if(autoPlay)start()
 }
 function tick(now){
  if(last===null||now<=last)return
  const dt=(now-last)/1000
  last=now
  if(running&&!scrubbing){
   // The two conveyor routes, both grippers and all four pallets match at
   // the seam. Modulo handles a hidden tab or a missed frame without drift.
   const next=t+dt*rate
   if(next>=total){lap+=Math.floor(next/total);t=next%total}
   else t=next
   factory.update(t)
   if(follow&&now>hold&&!drag){
    const damp=Math.exp(-dt*6)
    pan*=damp;tilt*=damp;lens*=damp
    if(Math.abs(pan)+Math.abs(tilt)+Math.abs(lens)<.0001)resetLens()
   }
   ui()
  }
  if(follow)aim()
 }
 launch.onclick=()=>follow?stop():start()
 play.onclick=quick.onclick=()=>{pause();focus()}
 $('speed').onclick=()=>{rate=rate===1?1.5:rate===1.5?2:rate===2?.5:1;ui();focus()}
 sortBtn.onclick=()=>{seek(0);focus()}
 backBtn.onclick=()=>{seek(Cycle.returnAt);focus()}
 bar.max=total
 bar.onpointerdown=()=>{scrubbing=true}
 bar.oninput=()=>seek(+bar.value)
 function release(){if(scrubbing){scrubbing=false;last=performance.now()}}
 for(const e of ['pointerup','pointercancel','blur'])window.addEventListener(e,release)
 factory.enable(true)
 return {start,stop,pause,tick,seek,detach:stop,locale,dir,boot,inspect,areaName,
  get active(){return follow},get follow(){return follow},get time(){return t},get running(){return running},get cycle(){return lap}}
}
