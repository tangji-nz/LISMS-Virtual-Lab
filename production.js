// One clock, four permanent workpieces. The return leg uses the other half
// of the chain. Only the straight belt reverses. All positions are evaluated
// from station times so seeking, watching and walking share exactly one state.
const Cycle=(()=>{
 const period=14,returnAt=77,finish=150,grip=.108,open=.143,baseZ=-3.69
 // Workpiece handovers, indexing and transfer windows in seconds.
 const sort={pick:3.96,load:6.93,advance:7.89,inspect:12.18,clear:15.12,stop:18.35,unload:19.35,place:22.54}
 const gaugeDelay=sort.stop-15.39,stripDelay=7.8
 const back={pick:10.8,load:14.01,advance:14.96,stop:22.46,unload:23.46,place:26.63,index:29.52,end:30.525}
 const shuttleDelay=back.place-sort.pick
 const bluePart=0x167ab5,amberPart=0xe57821
 const sat=x=>Math.min(1,Math.max(0,x))
 function ramp(t,a,b){let p=sat((t-a)/(b-a));return p*p*p*(10+p*(-15+p*6))}
 // Symmetric finite acceleration with a constant conveyor feed between ramps.
 function drive(t,a,b,r=.18){
  const p=sat((t-a)/(b-a)),u=Math.min(p,1-p)
  let d=u<r?r*(u/r)**3*(1-.5*u/r):u-.5*r
  return p<.5?d/(1-r):1-d/(1-r)
 }
 const mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u)
 const plus=(a,h)=>[a[0],a[1]+h,a[2]]
 const homeA=[49.2,49,-17,-6,28,-16],homeK=[59.8,-61.5,65.7,7,28,10]
 function makeRigs(){
  const abb=Mech.arm('abb','ABB IRB 1300-11/0.9',abbModel,-.34,.579,-2.982,-Math.PI/2,{tool:true})
  const kr=Mech.arm('kr10','KUKA KR 10 R1100-2',kr10Model,1.746,.35,baseZ,-Math.PI/2,{tool:true})
  // The window-side ABB has no readable nameplate. The second set of CAD
  // links is a visual proxy only, fitted to the measured raised silhouette.
  const windowArm=Mech.arm('abb','ABB · window',abbModel,-.016,.571,-5.121,-.87)
  const fr=Mech.arm('fr3','Franka Research 3',fr3Model,2.283,1.048,-2.253,-Math.PI/2)
  for(let r of [abb,windowArm]){
   r.wire([[1,-.095,-.096,.315],[2,.052,-.156,.561],[2,.232,-.125,.792],[3,.388,-.124,.962],[3,.483,-.048,.967],[4,.553,.003,.823],[4,.598,.02,.757]],.012)
   r.wire([[4,.514,.06,.77],[4,.651,.079,.71],[5,.723,.084,.595],[5,.785,.074,.54],[6,.776,.021,.49]],.0054,0xab281c)
   r.wire([[4,.588,-.069,.748],[4,.694,-.082,.737],[5,.789,-.062,.612],[5,.813,-.048,.532],[6,.796,-.014,.496]],.0044,0x303233)
  }
  kr.wire([[1,-.106,-.08,.13],[2,.002,-.082,.455],[2,.165,-.072,.747],[3,.241,-.059,.933],[3,.341,.014,.988],[3,.389,.092,.912],[3,.436,.088,.84],[4,.588,.054,.806],[4,.722,.018,.79],[5,.797,-.029,.83],[6,.883,-.025,.817]],.0061,0xd2d2c5)
  kr.wire([[4,.628,-.073,.864],[4,.746,-.084,.878],[5,.851,-.083,.842],[6,.914,-.045,.81],[6,.938,.002,.798]],.0055)
  fr.wire([[0,-.062,.025,.063],[0,-.09,.034,.02],[0,-.146,.03,-.07],[0,-.14,.045,-.25]],.008)
  for(let r of [abb,kr,windowArm])jointDetails(r)
  abb.pose(homeA);kr.pose(homeK);fr.pose([0,-23,0,-156,0,133,45,-45])
  windowArm.pose([0,24,-59,0,1,0])
  return {abb,kr,fr,windowArm}
 }
 function unit(parent,i){
  const c=i%2?amberPart:bluePart
  const o=Mech.part(parent,(B,C,R,add)=>{
   // Colour-coded machined hubs with a recessed bore, chamfers and flange holes.
   for(let [h,w,a,b,col] of [[-.031,.008,.061,.061,0xc0c6c6],[-.025,.005,.054,.061,c],[0,.046,.054,.054,c],[.025,.005,.061,.054,c],[.029,.004,.061,.061,c],[.033,.004,.058,.061,0xc6d0ce]]){
    add(new T.CylinderGeometry(a,b,w,48,1,true),col,0,h,0)
   }
   for(let [h,inner,outer,col,sign] of [[.035,.018,.031,0x96a8b1,1],[.035,.031,.058,c,1],[-.035,.018,.061,0x949da3,-1],[.023,.054,.061,c,-1],[-.023,.054,.061,0xa2a7ab,1]]){
    add(new T.RingGeometry(inner,outer,48),col,0,h,0,-Math.PI/2*sign)
   }
   add(new T.CylinderGeometry(.018,.018,.07,32,1,true,0,-2*Math.PI),0x3c4345,0,0,0)
   for(let j=0;j<6;j++){
    let x=.044*Math.cos(Math.PI*j/3),z=.044*Math.sin(Math.PI*j/3)
    C(x,.035,z,.0046,.0008,0x25323a,0,0,0,10)
    R(x,.035,z,.0047,.00065,0xb0bfc1,Math.PI/2)
   }
   R(0,.0345,0,.029,.0018,0xdee2db,Math.PI/2)
   serialMark(B,i+1,0,.03535,.044,.015,0xf3f6f4)
   for(let s of [-1,1])R(0,.016*s,0,.0533,.0014,0x415361,Math.PI/2)
  },.34,.24)
  o.name='Hub '+(i+1)
  return o
 }
 function slot(i){return [2.315+.209*(i>>1),.846,-3.181+.223*(i%2)]}
 function rack(parent){
  const table=new T.Group();parent.add(table)
  table.position.set(2.4195,0,-3.0695)
  block(2.4195,-3.0695,.584,.557)
  Mech.part(table,(B,C,R)=>{
   const dark=0x243138
   B(0,.74,0,.575,.027,.556,0x727d84)
   for(const s of [-1,1]){
    B(0,.69,.22*s,.491,.047,.04,steel)
    B(.23*s,.69,0,.04,.047,.414,steel)
    B(.231*s,.212,0,.039,.048,.427,steel)
    B(0,.216,.22*s,.488,.035,.037,steel)
    for(const j of [-1,1]){
     const x=.23*s,z=.219*j
     B(x,.402,z,.044,.673,.044,steel);B(x+s*.0224,.405,z,.003,.627,.009,dark)
     C(x,.055,z,.014,.059,dark);C(x,.022,z,.039,.035,dark)
     B(x,.74,z,.071,.012,.071,dark)
    }
    const c=s<0?bluePart:amberPart
    B(.29,.747,s*.106,.011,.036,.184,c)
   }
   B(0,.243,0,.414,.024,.398,0x313a3d)
   B(0,.351,0,.31,.19,.311,0x24505a);B(0,.445,0,.323,.023,.321,0x202d35)
  },.29,.36)
  const deck=table.userData.deck=new T.Group();table.add(deck)
  Mech.part(deck,(B,C,R)=>{
   B(0,.786,0,.571,.009,.551,0xc5caca)
   for(let s of [-1,1]){
    const c=s<0?bluePart:amberPart
    B(0,.8,s*.1115,.49,.021,.201,0x283740)
    for(let d of [-1,1]){
     B(0,.814,s*.1115+d*.097,.496,.029,.009,c)
     B(d*.242,.814,s*.1115,.013,.029,.199,c)
     C(d*.1045,.811,s*.1115,.071,.001,0x62717c)
     R(d*.1045,.812,s*.1115,.067,.003,0x89949c,Math.PI/2)
     C(d*.1045,.818,s*.1115,.014,.018,steel)
     serialMark(B,(d>0?3:1)+(s>0?1:0),d*.1045,.811,s*.1115+.0805,.014,0xf2f4f6)
    }
   }
  },.32,.32)
  return table
 }
 // Photoeye lamps report occupancy. A short blue or amber light strip shows
 // the reserved tray pocket before the robot places the part, then turns green.
 function indicators(parent,route,items,table){
  function lens(x,y,z,w,d,base=parent){
   const m=new T.MeshBasicMaterial({color:0x38434b})
   const o=Mech.mesh(base,new T.BoxGeometry(w,.004,d),m,x,y,z)
   o.userData.indicator=true
   return m.color
  }
  const pilot=lens(-1.76,.5,-2.92,.025,.013)
  const gates=[route.A,route.K].map(s=>{
   let {x,z,dx,dz}=route.at(s)
   return [-1,1].map(f=>lens(x+dx*.19*f,.921,z+dz*.19*f,.019,.019))
  })
  const lamps=items.map((h,i)=>{
   const [x,,z]=slot(i)
   return [-1,1].map(side=>lens(x-table.position.x,.8305,z-table.position.z+side*.097,.096,.0076,table.userData.deck))
  })
  return (time,returning)=>{
   const green=0x5df1ac,off=0x324149,transfer=0xffba46
   // Only illuminate a sensor if its own transfer window is occupied.
   let atLift=false,atA=false,atK=false
   for(let [i,pair] of lamps.entries()){
    const u=time-period*(returning?3-i:i)
    const v=returning?u-shuttleDelay:u
    atLift ||= v>=1.085&&v<6.71
    atA ||= returning ? u>=back.stop-.1&&u<back.unload+.22 : u>=sort.load&&u<sort.advance+.26
    atK ||= returning ? u>=back.load&&u<back.advance+.26 : u>=sort.stop-.06&&u<sort.unload+.26
    const reserved=returning ? u>=stripDelay&&u<back.pick : u>=sort.stop-.29&&u<sort.place
    const color=reserved?(i%2?transfer:0x46ceff):items[i].userData.owner==='tray'?green:off
    for(let lamp of pair)lamp.setHex(color)
   }
   pilot.setHex(atLift?green:off)
   for(let c of gates[0])c.setHex(atA?green:off)
   for(let c of gates[1])c.setHex(atK?green:off)
  }
 }
 function rails(){
  const group=new T.Group();scene.add(group)
  const {part}=Mech
  part(group,(B,C,R)=>{
   B(0,.19,0,.47,.132,.483,0xd15a19)
   C(0,.302,0,.15,.091,steel);C(0,.257,0,.169,.018,ink)
   for(let i=0;i<12;i++)C(.13*Math.cos(i*.524),.348,.13*Math.sin(i*.524),.009,.015,ink)
   for(let s of [-1,1]){B(.15*s,.138,0,.091,.057,.468,0x414850);B(.205*s,.216,0,.045,.048,.412,0x333a42)}
   for(let i=0;i<20;i++){
    let a=-1.65+i*.185
    C(.199*Math.cos(a),.27,.205*Math.sin(a),.024,.054,0x24292e)
   }
  })
  group.position.set(1.746,0,baseZ)
  return group
 }
 function create(){
  const rigs=makeRigs(),{abb,kr}=rigs,route=makeReturn()
  const props=new T.Group(),sim=new T.Group();scene.add(props,sim)
  const lines=buildLines(route,props,sim),table=rack(sim),slide=rails()
  const hubs=Array.from({length:4},(_,i)=>unit(sim,i))
  const signal=indicators(sim,route,hubs,table)
  const pick=[-.975,.699,-2.92],a=route.at(route.A),k=route.at(route.K),put=[a.x,.935,a.z],take=[k.x,.935,k.z]
  const pose=(r,xyz,slide=0,roll=0)=>Mech.solve(r,xyz,slide,roll)
  const blend=(x,y,t,l,h)=>mix(x,y,ramp(t,l,h))
  const q0=pose(abb,plus(pick,.162)),q1=pose(abb,plus(pick,.385)),q2=pose(abb,plus(put,.129),0,-25)
  const kp=pose(kr,plus(take,.166)),kh=pose(kr,plus(take,.20))
  function runABB(t){
   state.feedActive=t>.62&&t<9.57
   let q
   if(t<3.08)q=blend(homeA,q0,t,.62,3.04)
   else if(t<4)q=pose(abb,plus(pick,.162*(1-ramp(t,3.185,3.63))))
   else if(t<4.62)q=pose(abb,plus(pick,.385*ramp(t,4,4.61)))
   else if(t<6.4)q=blend(q1,q2,t,4.62,6.38)
   else if(t<7.78)q=pose(abb,plus(put,.129*(1-ramp(t,6.4,6.88)+ramp(t,7.21,7.77))),0,-25)
   else q=blend(q2,homeA,t,7.81,9.57)
   abb.pose(q,open-(open-grip)*(ramp(t,3.65,3.94)-ramp(t,6.93,7.18)))
  }
  function runKR(t,i){
   state.sortActive=t>13.88&&t<22.55
   let q,s=0,goal=slot(i)
   const rail=.338,roll=i%2?-24:26
   if(t<15.48)q=blend(homeK,kp,t,13.88,15.46)
   else if(t<16.4)q=pose(kr,plus(take,.166*(1-ramp(t,15.5,16.05))))
   else if(t<17.04)q=pose(kr,plus(take,.20*ramp(t,16.4,17.03)))
   else if(t<18.99){
    s=rail*ramp(t,17.08,18.9)
    q=blend(kh,pose(kr,plus(goal,.166),rail,roll),t,17.04,18.97)
   }else if(t<20.44){
    s=rail;q=pose(kr,plus(goal,.166*(1-ramp(t,19,19.53)+ramp(t,19.91,20.43))),s,roll)
   }else{
    s=rail*(1-ramp(t,20.48,22.32))
    q=blend(pose(kr,plus(goal,.166),rail,roll),homeK,t,20.45,22.55)
   }
   kr.pose(q,open-(open-grip)*(ramp(t,16.08,16.36)-ramp(t,19.58,19.87)),s)
   slide.position.z=baseZ+s
  }
  // At a full rack, the last empty feed pallet is still at the lift.
  // Unload that pocket first. The rail moves while the gripper is clear.
  const trayPose=hubs.map((_,n)=>pose(kr,plus(slot(n),.166),.338,n%2?-24:26))
  function unloadRack(u,n){
   state.sortActive=u>.06&&u<8.73
   let q,s=0
   const raised=trayPose[n],roll=n%2?-24:26
   if(u<2.13){
    s=.338*ramp(u,.2,1.99)
    q=blend(homeK,raised,u,.06,2.1)
   }else if(u<3.65){
    s=.338
    const lift=1-ramp(u,2.13,2.68)+ramp(u,3.07,3.64)
    q=pose(kr,plus(slot(n),.166*lift),s,roll)
   }else if(u<5.61){
    s=.338*(1-ramp(u,3.7,5.52))
    q=blend(raised,kh,u,3.65,5.56)
   }else if(u<7.08){
    const h=.20*(1-ramp(u,5.62,6.18))+.166*ramp(u,6.49,7.06)
    q=pose(kr,plus(take,h))
   }else q=blend(kp,homeK,u,7.08,8.73)
   kr.pose(q,open-(open-grip)*(ramp(u,2.71,2.99)-ramp(u,6.21,6.47)),s)
   slide.position.z=baseZ+s
  }
  function reloadPallet(u){
   state.feedActive=u>12.84&&u<22.04
   let q
   if(u<14.8)q=blend(homeA,q2,u,12.84,14.76)
   else if(u<16.23)q=pose(abb,plus(put,.129*(1-ramp(u,14.82,15.28)+ramp(u,15.68,16.21))),0,-25)
   else if(u<18.1)q=blend(q2,q1,u,16.23,18.06)
   else if(u<19.64){
    const h=.385*(1-ramp(u,18.12,18.78))+.162*ramp(u,19.14,19.61)
    q=pose(abb,plus(pick,h))
   }else q=blend(q0,homeA,u,19.64,22.04)
   abb.pose(q,open-(open-grip)*(ramp(u,15.34,15.63)-ramp(u,18.83,19.125)))
  }
  const state={rack:0,returned:0,linear:0,chain:0,returning:false}
  const station=(t,offset=0)=>Math.max(0,Math.min(3,Math.floor((t-offset)/period)))
  const tooling=Tooling.install(sim,rigs,route,table,slot,ramp,period,station)
  // A part turns rigidly with its own gripper or carrier. The angular
  // offsets also make the bolt holes match up on the way back.
  const yawA=q=>Mech.rad*(q[0]-q0[0]-q[5])
  const seatYaw=yawA(q2)
  const yawK=q=>seatYaw+k.a-a.a+Mech.rad*(kp[0]-q[0]+q[5])
  function update(seconds){
   const returning=seconds>=returnAt
   const time=returning?seconds-returnAt:seconds
   const op=returning?back:sort
   let index=station(time),u=time-index*period
   if(returning){
    // The first rack location is not released until the FR3 has removed
    // its plug and the slide has reached the KUKA end stop.
    const k=station(time,stripDelay),job=station(time,stripDelay+10.5)
    unloadRack(time-stripDelay-k*period,3-k)
    reloadPallet(time-stripDelay-job*period)
   }else{
    runABB(u)
    const job=station(time,11+gaugeDelay)
    runKR(time-gaugeDelay-job*period,job)
   }
   // The ring carries the same two pallets throughout. At the halfway
   // point each has already made two full circuits and is ready at a gate.
   let d=0,b=returning?4*route.stroke:0
   for(let n=0;n<4;n++){
    const q=time-period*(returning?3-n:n)
    const step=n?.465:.78
    d+=step*(returning?1-drive(q,back.index,back.end,.23):drive(q,.08,1.085,.23))
    // Stop both carriers together for the rear bore gauge. The chain
    // advances only once the gauge has withdrawn above the part.
    b+=route.stroke*(returning?drive(q,op.advance,op.stop,.104):
     .58*drive(q,op.advance,sort.inspect,.15)+.42*drive(q,sort.clear,op.stop,.17))
   }
   const job=returning?station(time,shuttleDelay):index
   const t=time-job*period-(returning?shuttleDelay:0)
   // Raise a carrier above the belt first. The fork bears the weight
   // while the lift is down and only retracts once the lift has it again.
   const raised=.139*(ramp(t,1.11,1.535)-ramp(t,6.26,6.71))
   const raise=raised-.029*(ramp(t,2.162,2.394)-ramp(t,5.294,5.56))
   const reach=.542*(drive(t,1.561,2.152,.23)-drive(t,2.383,3.152,.23)
                  +drive(t,4.51,5.284,.23)-drive(t,5.583,6.219,.23))
   const dy=t<2.156||t>5.57?raise:Math.max(.125,raise)
   const dx=t>2.35&&t<5.29?.542-reach:0
   lines.step(d,b,dx,dy,returning?3-job:job,raise,reach)
   let rack=0,returned=0
   for(let n=0;n<4;n++){
    const h=hubs[n],p=h.position,seq=returning?3-n:n
    const age=time-period*seq
    let owner
    if(age<op.pick)owner=returning?'tray':'infeed'
    else if(age<op.load)owner=returning?'KUKA':'ABB'
    else if(age<op.unload)owner='loop'
    else if(age<op.place)owner=returning?'ABB':'KUKA'
    else owner=returning?'infeed':'tray'
    if(owner==='infeed'){
     p.copy(lines.infeed[n].position);p.y+=.07;h.rotation.y=0
     if(returning&&age>=shuttleDelay+6.71)returned++
    }else if(owner==='tray'){
     p.set(...slot(n));h.rotation.y=yawK(trayPose[n]);rack++
    }else if(owner==='loop'){
     // Half a revolution separates A and K, so even / odd part IDs keep
     // the same physical pallet in both directions.
     const carrier=n%2?lines.other:lines.loop
     p.copy(carrier.position);p.y+=.07
     h.rotation.y=seatYaw+carrier.rotation.y-a.a
    }else if(owner==='ABB'){
     p.copy(abb.tcp);h.rotation.y=yawA(abb.q)
    }else{
     p.copy(kr.tcp);h.rotation.y=yawK(kr.q)
    }
    h.userData.owner=owner
   }
   state.rack=rack;state.returned=returned;state.linear=d;state.chain=b;state.returning=returning
   tooling.measure(time,returning,hubs);tooling.assemble(time,returning,hubs)
   Object.assign(state,tooling.state)
   signal(time,returning)
   return rack
  }
  function enable(on){
   props.visible=!on;sim.visible=on;rigs.windowArm.probe.visible=on
   if(on)update(0)
   else{
    abb.pose(homeA,open);kr.pose(homeK,open)
    rigs.windowArm.pose([0,24,-59,0,1,0]);rigs.fr.pose([0,-23,0,-156,0,133,45,-45])
    slide.position.z=baseZ;lines.step(0,0,0,0,0)
   }
  }
  enable(false)
  return {route,rigs,hubs,table,props,sim,lines,pick,put,take,slot,state,tooling,caps:tooling.caps,enable,update}
 }
 return {create,period,returnAt,finish,ramp,sort,back}
})()
