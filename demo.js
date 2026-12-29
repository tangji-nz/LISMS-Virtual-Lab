// [seconds, camera XYZ, subject XYZ, vertical lens angle]. One continuous
// path per shot. All positions are in the same frame as the photo stations.
function makeDirector(){
 // Each shot names its workpiece and whether we follow its plug or the hub.
 const shots=[
  {part:0,plug:false,keys:[
   [0,0.059,1.686,-1.298,-0.793,1.102,-3.358,52],
   [1.6,-0.383,1.447,-1.538,-1.012,0.94,-3.068,51],
   [3.1,-0.673,1.093,-1.89,-0.912,0.84,-2.916,42],
   [4.08,-0.686,1.026,-1.912,-0.924,0.836,-2.902,40],
   [4.74,-0.589,1.273,-1.587,-0.736,1.108,-2.84,46],
   [5.5,-0.37,1.435,-1.214,-0.356,1.151,-2.533,52],
   [6.25,0.008,1.466,-1.275,0.019,1.154,-2.512,51],
   [7.15,0.377,1.352,-1.401,0.183,1.028,-2.426,44],
   [7.97,0.646,1.392,-1.528,0.214,1.047,-2.441,45],
   [9.28,1.051,1.512,-1.956,0.444,1.029,-2.982,47],
   [10.72,1.122,1.781,-2.641,0.196,1.039,-3.912,47],
   [11.52,1.092,1.624,-3.301,0.306,1.097,-4.414,51],
   [12.34,1.006,1.504,-3.965,0.373,1.075,-4.57,46],
   [13.3,0.926,1.275,-4.204,0.388,1.026,-4.568,38],
   [13.98,0.824,1.236,-4.13,0.377,1.016,-4.566,37],
   [14.98,0.628,1.52,-3.646,0.388,1.105,-4.545,48],
   [15.93,0.41,1.795,-3.115,0.712,1.046,-4.492,48],
   [16.54,0.331,1.834,-2.783,1.169,1.08,-4.012,47],
   [17.89,0.376,1.529,-2.469,1.309,1.098,-3.621,45],
   [19.39,0.53,1.414,-2.542,1.324,1.071,-3.502,42],
   [20.1,0.864,1.53,-2.097,1.412,1.233,-3.432,43],
   [21.05,1.541,1.744,-1.795,1.882,1.213,-3.172,50],
   [22.05,1.816,1.432,-2.134,2.188,1.039,-3.245,47],
   [23.27,1.916,1.365,-2.267,2.288,1.016,-3.221,42]
  ]},
  {part:0,plug:true,keys:[
   [23.27,2.666,1.453,-3.094,2.633,1.166,-2.267,45],
   [24.36,2.699,1.297,-2.847,2.624,1.121,-2.26,36],
   [25.39,2.798,1.456,-3.005,2.59,1.193,-2.285,45],
   [26.25,2.963,1.583,-3.286,2.568,1.105,-2.464,53],
   [27.38,3.054,1.48,-3.317,2.451,1.086,-2.834,48],
   [28.33,3.038,1.305,-3.197,2.468,1.064,-2.844,43],
   [29.34,2.958,1.142,-3.158,2.465,0.951,-2.835,32],
   [29.98,2.964,1.239,-3.168,2.47,0.967,-2.831,35],
   [30.72,3.049,1.435,-3.404,2.459,0.99,-2.808,43],
   [32.56,3.052,1.762,-3.732,2.38,0.942,-3.001,54]
  ]},
  {part:1,plug:false,keys:[
   [32.56,0.159,2.555,-0.225,0.735,0.81,-2.609,53],
   [34.3,0.368,2.5,-0.423,1.306,0.897,-2.929,54],
   [36.19,0.892,2.412,-0.926,1.814,0.926,-2.807,52],
   [37.72,1.144,2.505,-1.138,2.023,0.97,-2.772,54],
   [38.81,1.064,2.525,-1.071,1.937,0.987,-2.782,55]
  ]},
  {part:2,plug:false,keys:[
   [38.81,1.127,1.787,-2.796,0.165,1.109,-3.916,47],
   [39.78,0.967,1.754,-3.375,0.321,1.067,-4.509,50],
   [41.13,0.704,1.394,-3.954,0.362,1.055,-4.578,43],
   [41.93,0.55,1.352,-3.911,0.35,1.059,-4.542,43],
   [43.08,0.285,1.562,-3.625,0.375,1.089,-4.544,45],
   [44.19,0.239,1.722,-3.378,0.804,1.014,-4.36,47],
   [45.59,0.337,1.636,-2.779,1.227,1.101,-3.899,48]
  ]},
  {part:2,plug:false,keys:[
   [45.59,0.359,1.633,-2.643,1.232,1.105,-3.646,47],
   [47.35,0.583,1.417,-2.514,1.286,1.081,-3.466,43],
   [48.31,1.17,1.641,-2.09,1.509,1.146,-3.351,49],
   [49.49,1.695,1.835,-1.782,2.056,1.104,-3.189,51],
   [50.87,1.913,1.503,-2.189,2.39,1.022,-3.202,43],
   [51.72,1.935,1.377,-2.258,2.48,0.987,-3.209,42],
   [53.31,1.739,1.627,-2.216,2.54,1.038,-2.896,48],
   [54.59,1.37,1.849,-2.304,2.544,1.073,-2.706,52],
   [56.37,1.405,1.522,-2.766,2.562,1.014,-2.754,41],
   [57.54,1.764,1.265,-2.935,2.651,0.971,-2.826,36],
   [58.49,1.478,1.621,-2.703,2.575,1.072,-2.81,46],
   [59.92,1.157,2.107,-2.664,2.112,0.961,-2.959,52]
  ]},
  {part:3,plug:false,keys:[
   [59.92,0.243,1.831,-2.753,1.121,1.067,-3.783,49],
   [61.13,0.277,1.553,-2.455,1.26,1.085,-3.594,47],
   [62.17,0.838,1.552,-1.788,1.42,1.134,-3.415,47],
   [63.24,1.699,1.489,-1.68,1.903,1.134,-3.252,51],
   [64.69,1.858,1.403,-2.242,2.38,1.014,-3.07,48],
   [65.63,2.281,1.389,-2.565,2.442,0.963,-3.115,52]
  ]},
  {part:3,plug:true,keys:[
   [65.63,3.064,1.64,-3.306,2.764,1.102,-2.563,50],
   [66.56,3.035,1.472,-3.121,2.832,1.155,-2.369,43],
   [67.55,3.034,1.574,-3.26,2.765,1.19,-2.413,47],
   [69.57,3.063,1.482,-3.353,2.646,1.11,-2.617,46],
   [70.56,3.088,1.309,-3.249,2.67,0.998,-2.626,39],
   [71.5,3.066,1.191,-3.144,2.674,0.971,-2.614,38],
   [72.64,3.155,1.425,-3.395,2.555,1.031,-2.617,47],
   [74.61,3.14,1.72,-3.761,2.422,0.944,-3.022,51],
   [77,3.011,1.789,-3.75,2.404,0.906,-3.056,49]
  ]},
  {part:3,plug:true,keys:[
   [77,3.011,1.789,-3.75,2.404,0.906,-3.056,49],
   [78.87,3.089,1.767,-3.376,2.56,0.985,-2.658,54],
   [79.79,3.15,1.549,-3.287,2.66,1.064,-2.61,51],
   [81.18,3.104,1.179,-3.108,2.68,0.953,-2.614,39],
   [81.89,3.118,1.22,-3.127,2.675,0.98,-2.614,40],
   [83.44,3.132,1.564,-3.444,2.612,1.09,-2.66,49],
   [84.56,3.021,1.606,-3.486,2.68,1.039,-2.567,51],
   [85.69,2.775,1.49,-3.243,2.791,1.207,-2.278,47],
   [86.98,2.571,1.334,-3.142,2.82,1.11,-2.267,42]
  ]},
  {part:3,plug:false,keys:[
   [86.98,2.126,1.476,-2.554,2.392,0.957,-3.076,54],
   [87.92,1.856,1.374,-2.28,2.364,0.971,-3.084,46],
   [88.64,1.706,1.471,-1.694,2.187,1.112,-3.039,52],
   [89.36,1.287,1.674,-1.592,1.831,1.183,-2.987,54],
   [90.31,0.738,1.484,-1.927,1.39,1.167,-3.436,45],
   [91.15,0.514,1.361,-2.469,1.269,1.044,-3.474,41],
   [92.04,0.416,1.435,-2.521,1.256,1.001,-3.423,42],
   [93.17,0.223,1.629,-2.102,1.146,0.965,-2.878,47],
   [94.18,0.164,1.774,-1.482,1.109,0.928,-2.147,46],
   [95.57,0.267,1.766,-0.694,1.024,0.94,-1.354,48],
   [96.68,0.33,1.685,-0.151,0.589,0.979,-1.138,48],
   [97.49,0.411,1.597,-0.29,0.277,0.974,-1.49,47],
   [98.65,0.593,1.503,-0.914,0.227,0.998,-2.096,43],
   [99.61,0.52,1.382,-1.342,0.201,1.046,-2.402,45],
   [100.58,0.422,1.228,-1.379,0.203,1.034,-2.389,42],
   [101.29,0.239,1.392,-1.216,0.077,1.135,-2.368,51],
   [101.89,-0.118,1.409,-1.103,-0.476,1.164,-2.337,54],
   [102.71,-0.475,1.316,-1.519,-0.81,1.048,-2.765,51],
   [103.69,-0.644,1.029,-1.927,-0.936,0.788,-2.905,38],
   [104.43,-0.715,1.113,-1.965,-1.142,0.789,-2.926,40],
   [105.17,-0.656,1.282,-2.075,-1.443,0.73,-2.912,43],
   [106.51,-0.529,1.429,-2.241,-1.487,0.637,-2.957,43],
   [107.65,-0.405,1.508,-2.461,-1.466,0.619,-3.404,49]
  ]},
  {part:2,plug:false,keys:[
   [107.65,-0.07,2.585,0.228,0.74,0.738,-2.365,54],
   [110.78,0.011,2.467,0.398,0.66,0.771,-2.094,52],
   [113.17,0.054,1.923,0.314,0.297,0.923,-2.485,53],
   [116.0,-0.14,1.795,-0.127,0.165,0.914,-2.845,51],
   [118.5,-0.508,1.943,-0.641,-0.428,0.914,-3.079,51],
   [121.65,-0.528,2.369,-1.409,-0.61,0.87,-3.182,53]
  ]},
  {part:1,plug:false,keys:[
   [121.65,0.269,2.001,-0.647,1.076,0.949,-2.211,53],
   [124.44,0.126,1.856,-0.199,0.872,0.908,-1.388,51],
   [126.42,0.546,1.696,-0.625,0.274,0.981,-1.815,49],
   [128.44,0.831,1.483,-1.383,0.179,1.096,-2.401,44],
   [129.64,0.506,1.549,-1.069,0.083,1.092,-2.41,48]
  ]},
  {part:0,plug:false,keys:[
   [129.64,1.802,1.586,-1.641,2.092,1.107,-2.991,52],
   [130.8,1.384,1.619,-1.513,1.884,1.184,-3.039,54],
   [132.31,0.714,1.486,-1.963,1.28,1.166,-3.508,45],
   [133.4,0.488,1.34,-2.475,1.271,1.064,-3.468,41],
   [134.43,0.374,1.479,-2.499,1.249,1.022,-3.414,43],
   [134.61,0.32,1.562,-2.469,1.228,0.97,-3.374,45]
  ]},
  {part:0,plug:false,reference:true,keys:[
   [134.61,1.293,1.623,-4.476,0.351,1.048,-5.001,50],
   [135.49,0.96,1.461,-4.52,0.418,0.93,-5.052,49],
   [136.6,0.918,1.111,-4.824,0.422,0.851,-5.081,40],
   [137.42,0.909,1.098,-4.735,0.426,0.846,-5.091,41],
   [138.5,0.988,1.466,-4.476,0.374,0.946,-5.006,49],
   [139.72,1.082,1.829,-3.766,0.228,1.07,-4.919,49]
  ]},
  {part:0,plug:false,keys:[
   [139.72,0.167,1.687,-0.826,0.105,0.97,-1.816,53],
   [140.44,0.473,1.573,-0.718,0.204,0.946,-1.991,50],
   [141.76,0.497,1.385,-1.496,0.155,1.051,-2.497,46],
   [143.03,0.283,1.367,-1.284,0.151,1.109,-2.372,48],
   [143.88,-0.097,1.542,-1.047,-0.474,1.092,-2.474,54],
   [144.98,-0.511,1.407,-1.753,-0.892,0.994,-2.905,48],
   [145.91,-0.706,1.076,-1.933,-0.956,0.784,-2.873,39],
   [147.09,-0.685,1.245,-1.942,-1.346,0.747,-2.997,45],
   [148.14,-0.488,1.489,-1.927,-1.302,0.713,-3.129,50],
   [149.07,-0.041,1.67,-1.403,-0.943,0.993,-3.416,53],
   [150,0.059,1.686,-1.298,-0.793,1.102,-3.358,52]
  ]}
 ]
 function shotAt(t){
  let shot=shots[0]
  for(const next of shots)if(t>=next.keys[0][0])shot=next
  return shot
 }
 function tracked(t){return shotAt(t).part}
 const reference=new T.Vector3(...Tooling.master)
 function onMaster(t){return !!shotAt(t).reference}
 function subject(t){
  if(onMaster(t))return reference
  const {part,plug}=shotAt(t)
  return (plug?factory.caps:factory.hubs)[part].position
 }
 function sample(t){
  const s=shotAt(t).keys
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
  const target=subject(t)
  const portrait=1-T.MathUtils.smoothstep(cam.aspect,.49,1.27)
  const focus=.11+portrait*.78
  X+=focus*(target.x-X);Z+=focus*(target.z-Z)
  Y+=(target.y-Y)*(.29+.13*portrait)
  Y-=.032
  pos.set(x,y,z)
  yaw=Math.atan2(x-X,z-Z);pitch=Math.atan2(Y-y,Math.hypot(X-x,Z-z))
  cam.fov=f+Math.min(44,Math.max(0,1.32-cam.aspect)*49)
  // Reserve the bottom controls without letting the lens chase small
  // changes in the subject's height. Ease the tilt near the lower edge.
  const short=typeof innerHeight==='number'?1-T.MathUtils.smoothstep(innerHeight,345,710):0
  const down=(x-target.x)*Math.sin(yaw)+(z-target.z)*Math.cos(yaw)
  const size=shotAt(t).plug?.029:.071
  const cap=Math.atan2(target.y-y,down)+Math.atan((.47-.26*short)*Math.tan(cam.fov*Math.PI/360)-size/target.distanceTo(pos))
  const d=pitch-cap
  pitch-=(d+Math.hypot(d,.02))*.5
  cam.updateProjectionMatrix()
 }
 // A fixed, elevated view keeps the four robot bases and both conveyors
 // in the same frame. Pull back on portrait displays to keep the outer tools.
 function overview(){
  const aspect=cam.aspect
  const portrait=1-T.MathUtils.smoothstep(aspect,.52,1.46)
  const short=typeof innerHeight==='number'?1-T.MathUtils.smoothstep(innerHeight,340,650):0
  pos.set(.52,2.83,.218+.712*portrait)
  const dx=pos.x-.74,dz=pos.z+2.57+.61*portrait
  yaw=Math.atan2(dx,dz)
  pitch=Math.atan2(.152+.313*portrait-pos.y,Math.hypot(dx,dz))-.019*short
  const required=2*Math.atan((.924-.245*portrait)/aspect)*180/Math.PI
  cam.fov=Math.min(122,Math.max(66+short*11,required))
  cam.updateProjectionMatrix()
 }
 return {sample,aim,tracked,subject,onMaster,overview}
}

// One clock drives the equipment in every view. The camera is a subscriber,
// so switching modes never resets the parts, drive phase, speed or pause state.
function makeDemo(){
 const dir=makeDirector()
 const el=$('transport'),bar=$('timeline'),play=$('play'),launch=$('launch'),quick=$('quickPlay')
 const sortBtn=$('sortLeg'),backBtn=$('returnLeg'),total=Cycle.finish
 let t=0,last=null,rate=1,running=true,follow=false,wide=false,lap=1,startPose
 let drawn='',scrubbing=false,pan=0,tilt=0,lens=0,hold=0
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
  $('armBar').setAttribute('aria-label',tr('Jump to a station. Green dots show active operations.','跳到各机械臂工序，绿点表示正在执行'))
  title('speed',tr('Change line speed','调整产线速度'))
  title('timeline',tr('Seek through the production cycle','拖动查看循环过程'))
  title('sortLeg',tr('Jump to loading and assembly','跳到上料和装配'))
  title('returnLeg',tr('Jump to the start of the return trip','跳到回送开始'))
  sortBtn.textContent=tr('Build','装配');backBtn.textContent=tr('Return','回送')
  drawn='';ui()
 }
 // Buttons show live station activity. Each jumps to the same arm's
 // featured shot on the current leg and keeps the selected clock rate.
 const arms=[
  {id:'abb1',name:['ABB 01','ABB 01'],forward:['Load','上料',3.22],reverse:['Reload','归盘',99.53]},
  {id:'abb2',name:['ABB 02','ABB 02'],forward:['Gauge','量孔',12.27],reverse:['Check','校验',135.28]},
  {id:'kuka',name:['KUKA','库卡'],forward:['Sort','分拣',18.47],reverse:['Return','回送',87.13]},
  {id:'franka',name:['Franka','弗兰卡'],forward:['Fit','装塞',23.41],reverse:['Uncap','拆塞',79.51]}
 ]
 const operation=arm=>factory.state.returning?arm.reverse:arm.forward
 function jump(id,intro=false){
  const arm=arms.find(r=>r.id===id)
  if(!arm)return
  wide=false
  const entry=operation(arm)[2]
  // Give a cold start time to show the approach before the tool closes.
  const lead=arm.id==='franka'||(arm.id==='abb2'&&factory.state.returning)?0:1.4
  seek(entry-(intro?lead:0))
 }
 for(const arm of arms)$(arm.id).onclick=()=>{jump(arm.id);focus()}
 function stations(mask){
  for(let [j,arm] of arms.entries()){
   const op=operation(arm),b=$(arm.id),label=arm.name[+cn]+' · '+op[+cn]
   const active=!!(mask&(1<<j))
   if(b.dataset.label!==label){
    b.dataset.label=label
    b.innerHTML=arm.name[+cn]+'<span>'+op[+cn]+'</span>'
   }
   b.classList.toggle('busy',active)
   const status=active?tr('In cycle','执行中'):tr('Ready','待机')
   title(arm.id,tr('Jump to ','跳到')+label+' · '+status)
  }
 }
 function phase(back,i){
  const u=t-(back?Cycle.returnAt:0)-Cycle.period*(back?3-i:i)
  if(back){
   if(dir.onMaster(t))return tr('ABB 02 · Check master','ABB 02 标准环校验')
   if(u<1.55)return tr('Move to Franka','料台移向弗兰卡')
   if(u<Tooling.strip.pick)return tr('Franka · Grip plug','弗兰卡夹取防护塞')
   if(u<Tooling.strip.clear)return tr('Franka · Uncap','弗兰卡拆塞')
   if(u<Tooling.strip.drop+.35)return tr('Franka · Restow plug','弗兰卡归还防护塞')
   if(u<11.45)return tr('KUKA · Unload rack','库卡取件')
   if(u<Cycle.back.advance)return tr('KUKA · Load loop','库卡装上环线')
   if(u<Cycle.back.stop)return tr('Return loop','环线回送')
   if(u<24.1)return tr('ABB 01 · Pick','ABB 01 取件')
   if(u<27.22)return tr('ABB 01 · Reload','ABB 01 放回原托盘')
   if(u<Cycle.back.index)return tr('Lower pallet','托盘横移下降')
   if(u<Cycle.back.end)return tr('Index back','直线回位')
   return tr('Pallets ready','托盘全部就位')
  }
  if(u<1.11)return tr('Infeed','直线进料')
  if(u<3.18)return tr('Lift & transfer','顶升横移')
  if(u<4.62)return tr('ABB 01 · Pick','ABB 01 取件')
  if(u<Cycle.sort.advance)return tr('ABB 01 · Load loop','ABB 01 装上环线')
  if(u<Cycle.sort.inspect)return tr('Loop to gauge','环线送检')
  if(u<Cycle.sort.clear){
   if(factory.state.accept)return tr('ABB 02 · Bore clear','ABB 02 通规通过')
   return u<13.96?tr('ABB 02 · Gauge bore','ABB 02 检查孔径'):tr('ABB 02 · Retract','ABB 02 退出量规')
  }
  if(u<Cycle.sort.stop)return tr('Loop to KUKA','环线送往库卡')
  if(u<20.02)return tr('KUKA · Pick','库卡取件')
  if(u<(i===3?23.63:23.27))return tr('KUKA · Sort','库卡分拣')
  const age=u-Tooling.place.start
  if(age<Tooling.place.clear)return tr('Franka · Pick plug','弗兰卡取塞')
  if(age<6.38)return tr('Move to Franka','料台移向弗兰卡')
  if(age<Tooling.place.drop)return tr('Franka · Fit plug','弗兰卡装塞')
  if(age<10.57)return tr('Franka · Release','弗兰卡松爪')
  if(age<11.95)return tr('Slide back','料台复位')
  return tr('Batch complete','本批装配完成')
 }

 function ui(){
  const {returning,covered,returned,feedActive,gaugeActive,sortActive,frActive}=factory.state
  const count=returning?returned:covered,index=dir.tracked(t)
  const step=follow&&!wide?phase(returning,index):''
  const {rack,probed,restored}=factory.state
  const mask=follow?(+feedActive|gaugeActive<<1|sortActive<<2|frActive<<3):0
  if(follow){
   if(!scrubbing)bar.value=t
   bar.style.setProperty('--done',(100*t/total).toFixed(2)+'%')
   const now=clock(t)+' / '+clock(total)
   if($('duration').textContent!==now)$('duration').textContent=now
  }
  const sig=[returning,count,running,follow,rate,cn,mask,step,follow?index:-1,wide,wide?rack:-1,wide?probed+restored:-1].join('|')
  if(drawn===sig)return
  drawn=sig
  const tally=count+' / 4'
  const status=running?(returning?tr('Returning','回送中'):tr('Assembly','装配中')):tr('Paused','已暂停')
  const action=follow?tr('Free walk','自由行走'):tr('Auto follow','自动跟拍')
  launch.innerHTML=svg(follow?'walk':'follow')+
   '<span class="lineText">'+action+(follow?'':'<small>'+status+' · '+count+'/4</small>')+'</span><kbd>P</kbd>'
  title('launch',action+' · P')
  launch.setAttribute('aria-pressed',String(follow))
  quick.hidden=follow
  $('overview').hidden=!follow
  $('lineControl').classList.toggle('paused',!running)
  play.innerHTML=quick.innerHTML=svg(running?'pause':'play')
  for(const id of ['play','quickPlay'])title(id,running?tr('Pause line · Space','暂停产线 · 空格'):tr('Resume line · Space','继续运行 · 空格'))
  if(!follow)return
  const viewButton=$('overview')
  const label=wide?tr('Follow','跟拍'):tr('Overview','总览')
  viewButton.textContent=label
  title('overview',wide?tr('Follow the current operation','跟拍当前工序'):tr('See all four stations','查看四臂总览'))
  $('area').textContent=areaName()
  stations(mask)
  $('stage').textContent=step
  $('partNo').textContent=dir.onMaster(t)?tr('Master','标准环'):tr('Part ','工件 ')+String(index+1).padStart(2,'0')
  $('partNo').dataset.color=dir.onMaster(t)?'reference':index%2?'orange':'blue'
  $('totals').textContent=(returning?tr('Returned ','已回送 '):tr('Fitted ','已装塞 '))+tally
  if(wide){
   $('partNo').textContent=tr('Cell','整线')
   $('partNo').dataset.color='line'
   $('stage').textContent=returning?
    tr('Plugs back ','已还塞 ')+restored+'/4 · '+tr('Returned ','已回送 ')+returned+'/4':
    tr('Gauged ','已量孔 ')+probed+'/4 · '+tr('Fitted ','已装塞 ')+covered+'/4'
   $('totals').textContent=tr('On tray ','在台 ')+rack+' / 4'
  }
  $('speed').textContent=rate+'×'
  sortBtn.setAttribute('aria-pressed',String(!returning));backBtn.setAttribute('aria-pressed',String(returning))
 }
 function areaName(){return factory.state.returning?tr('Pallet return','工件回送'):tr('Four-arm assembly','四臂协同装配')}
 function aim(){
  if(wide)dir.overview()
  else dir.aim(t)
  yaw+=pan;pitch=T.MathUtils.clamp(pitch+tilt,-1.51,1.51)
  if(lens){cam.fov=T.MathUtils.clamp(cam.fov+lens,29,wide?124:106);cam.updateProjectionMatrix()}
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
  follow=false;wide=false;el.hidden=true;document.body.classList.remove('producing')
  pos.copy(startPose.p);yaw=startPose.yaw;pitch=startPose.pitch;cam.fov=startPose.f
  site=startPose.site;zone=startPose.zone;prior=startPose.prior
  cam.updateProjectionMatrix();labels();ui();focus()
 }
 function pause(){
  running=!running;last=performance.now();ui()
 }
 function toggleOverview(){
  if(!follow)return
  wide=!wide;resetLens();aim();ui();focus()
 }
 $('overview').onclick=toggleOverview
 function boot(autoPlay,now,overview=false){
  wide=autoPlay&&overview
  last=now
  if(autoPlay)start()
 }
 function tick(now){
  if(last===null||now<=last)return
  const dt=(now-last)/1000
  last=now
  if(running&&!scrubbing){
   // The two conveyor routes, all four robots, plugs and pallets match at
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
 return {start,stop,pause,tick,seek,jump,detach:stop,locale,dir,boot,inspect,areaName,
  get overview(){return wide},get active(){return follow},get follow(){return follow},get time(){return t},get running(){return running},get cycle(){return lap}}
}
