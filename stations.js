// Assembly and gauging fixtures. All positions are in the surveyed room frame.
// Times below are local to one indexed part. Only the upper nest plate moves.
const Tooling=(()=>{
 const dark=0x20313d,alloy=0xc2ccd2,gun=0x546671,brass=0xe3a337,green=0x37eca0,off=0x243740
 const stroke=[.15,.345],plugRadius=.022,open=.068,bore=.018,land=.01745
 const supply=i=>[2.613+i*.072,1.059,-2.26]
 const face=.97,master=[.426,.768,-5.09]
 function pilot(parent,x,y,z,w,h,d){
  const m=new T.MeshBasicMaterial({color:off})
  const o=Mech.mesh(parent,new T.BoxGeometry(w,h,d),m,x,y,z)
  o.userData.indicator=true
  return m.color
 }
 // Hollow rings keep the centre of the bushing and reference gauge open.
 function sleeve(add,x,y,z,r,R,h,c){
  add(new T.CylinderGeometry(R,R,h,40,1,true),c,x,y,z)
  add(new T.CylinderGeometry(r,r,h,40,1,true,0,-Math.PI*2),dark,x,y,z)
  add(new T.RingGeometry(r,R,40),c,x,y+h/2,z,-Math.PI/2)
  add(new T.RingGeometry(r,R,40),gun,x,y-h/2,z,Math.PI/2)
 }
 function boreProbe(parent,rig,point){
  const group=new T.Group()
  group.name='ABB 02 · bore gauge';rig.group.add(group)
  Mech.part(group,(B,C,R)=>{
   for(const [x,r,w,c] of [[.006,.036,.012,gun],[.015,.034,.006,alloy],[.031,.032,.026,dark],
    [.045,.033,.004,brass],[.061,.026,.028,0x195570],[.076,.027,.005,alloy],
    [.083,.022,.01,dark],[.094,.019,.012,alloy],[.107,.015,.018,gun],
    [.118,land,.012,alloy],[.126,.016,.004,dark],[.13,land,.004,alloy],[.134,.0152,.004,gun]]){
    C(x,0,0,r,w,c,0,0,Math.PI/2,36)
   }
   for(const s of [-1,1]){
    B(.033,s*.03,0,.022,.008,.026,gun)
    C(.033,s*.036,0,.004,.005,dark)
    B(.057,0,s*.026,.015,.019,.002,0x99b9ca)
   }
   for(let i=0;i<8;i++)C(.015,.029*Math.sin(i*Math.PI/4),.029*Math.cos(i*Math.PI/4),.0025,.009,0x303b42,0,0,Math.PI/2,9)
  },.48,.24)
  const lamps=[-1,1].map(s=>pilot(group,.057,s*.0265,0,.016,.003,.018))
  const [mx,my,mz]=master
  Mech.part(parent,(B,C,R,add)=>{
   // Reference ring bolts to the existing bench behind the U-turn.
   B(mx,.61,mz,.186,.018,.157,dark)
   B(mx,.654,mz,.14,.075,.119,0x176077)
   B(mx,.695,mz,.16,.013,.134,gun)
   sleeve(add,mx,my-.033,mz,bore,.056,.066,alloy)
   R(mx,my,mz,.045,.0017,dark,Math.PI/2)
   for(let s of [-1,1])for(let r of [-1,1])C(mx+.081*s,.622,mz+.061*r,.005,.01,alloy)
   // Optical stop sensor sits outside the swept width of the carrier.
   const x=point.x+.207*point.dx,z=point.z+.207*point.dz
   B(x,.799,z,.035,.246,.036,gun,0,point.a)
   B(x,.915,z,.051,.058,.048,dark,0,point.a)
   C(x-.025*point.dx,.917,z-.025*point.dz,.009,.01,0xdc5021,Math.PI/2,point.a+Math.PI/2)
  },.46,.33)
  const seat=pilot(parent,point.x+.207*point.dx,.946,point.z+.207*point.dz,.025,.006,.025)
  const reference=pilot(parent,mx+.069,.703,mz,.011,.004,.071)
  rig.probe=group
  rig.setHand=()=>{
   Mech.lock(group,rig.world[6].clone().multiply(rig.mount))
   rig.tcp.set(.136,0,0).applyMatrix4(group.matrix)
  }
  return (onJob,onMaster,accept,calibrated)=>{
   for(const lamp of lamps)lamp.setHex(accept?green:onJob||onMaster?brass:0x176691)
   seat.setHex(onJob?(accept?green:brass):off)
   reference.setHex(onMaster?(accept?green:brass):calibrated?green:off)
  }
 }
 function plugBank(parent){
  Mech.part(parent,(B,C,R,add)=>{
   B(2.721,.993,-2.26,.307,.006,.147,dark)
   B(2.721,.999,-2.26,.306,.006,.139,gun)
   for(let s of [-1,1]){
    B(2.721,.998,-2.26+.073*s,.306,.008,.006,alloy)
    for(let j of [-1,1])C(2.721+.14*j,1.003,-2.26+.058*s,.003,.003,alloy)
   }
   for(let i=0;i<4;i++){
    let [x,,z]=supply(i)
    C(x,1.003,z,.019,.001,0x111820)
    sleeve(add,x,1.022,z,.018,.033,.04,alloy)
    // Read from the transfer side of the bench, beside each lamp.
    const idX=x-.006,idZ=z-.051
    serialMark((a,b,c,...dims)=>B(2*idX-a,b,2*idZ-c,...dims),i+1,idX,1.0024,idZ,.016,white)
   }
  },.39,.33)
  return [0,1,2,3].map(i=>pilot(parent,supply(i)[0]+.018,1.0027,-2.311,.009,.003,.016))
 }
 function cap(parent,i){
  const o=Mech.part(parent,(B,C,R)=>{
   // Reusable dust plug. The elastomer lip fits in the hub, the brass
   // flange rests on the end face and the upper boss fits the FR3 pads.
   C(0,-.0275,0,.015,.021,gun)
   R(0,-.0315,0,.0151,.0024,dark,Math.PI/2)
   R(0,-.0245,0,.0151,.0024,dark,Math.PI/2)
   C(0,-.014,0,.026,.006,brass,0,0,0,40)
   C(0,.001,0,plugRadius,.024,0xd68c29,0,0,0,40)
   for(let k=0;k<22;k++){
    const a=k*Math.PI/11
    B(.0218*Math.cos(a),.002,.0218*Math.sin(a),.00055,.014,.001,0x9b641e,0,-a)
   }
   C(0,.0135,0,.0215,.002,0xffcc64,0,0,0,40)
   C(0,.0149,0,.0169,.001,dark)
   R(0,.015,0,.018,.00078,alloy,Math.PI/2)
   serialMark(B,i+1,0,.01565,0,.013,white)
  },.39,.26)
  o.rotation.y=Math.PI
  o.name='Dust plug '+(i+1)
  return o
 }
 function slideRail(table){
  const angle=Math.atan2(...stroke),s=Math.sin(angle),c=Math.cos(angle)
  Mech.part(table,(B,C,R)=>{
   // Duplex rails, a centre drive and both end stops. Deck stroke is
   // directed diagonally into the reachable part of the FR3 workspace.
   B(.066,.723,.15,.393,.045,.598,gun,0,angle)
   B(.077,.755,.177,.069,.038,.578,dark,0,angle)
   for(const d of [-1,1]){
    let x=.072+d*.14*c,z=.165-d*.14*s
    B(x,.757,z,.051,.028,.582,0x40515f,0,angle)
    B(x,.775,z,.022,.012,.581,alloy,0,angle)
    for(const e of [-1,1]){
     const a=x+e*.29*s,b=z+e*.29*c
     B(a,.766,b,.046,.024,.016,brass,0,angle)
    }
   }
  },.48,.37)
  // Reserve both ends of the slide in the walking collision map.
  block(2.5695,-2.7245,.584,.557)
 }

 const armHome=[0,-23,0,-156,0,133,45,-45]
 const place={start:20.6,up:2.22,down:3.28,pick:3.71,clear:4.79,cross:7.1,set:8.62,drop:8.67,lift:10.52,home:13.58}
 const strip={start:0,up:2.7,down:4.24,pick:4.66,clear:6.14,cross:8.54,set:9.61,drop:9.67,lift:11.06,home:13.54}
 function install(sim,rigs,route,table,slot,ramp,period,clampJob){
  const {windowArm:probe,fr}=rigs
  const point=route.at(route.A+route.stroke*.58)
  const gaugeLight=boreProbe(sim,probe,point)
  const bank=plugBank(sim),caps=bank.map((_,i)=>cap(sim,i))
  const deck=table.userData.deck
  slideRail(table)
  const state={point,probed:0,covered:0,slide:0}
  const lin=(a,b,k)=>a+(b-a)*k
  const blend=(a,b,k)=>a.map((v,j)=>lin(v,b[j],k))
  const align=i=>{
   const [x,y,z]=slot(i)
   return [x+stroke[0],y+.052,z+stroke[1]]
  }
  // Fold the elbow slightly when passing the physical pendant at the
  // right end of the bench. Counter-rotate J6 to keep the grip vertical.
  function fromPark(end,s){
   const q=blend(armHome,end,s)
   const tuck=4*s*(1-s)*Math.max(0,(end[3]+131)*.32)
   q[1]-=.72*tuck;q[3]-=tuck;q[5]+=.28*tuck
   return q
  }
  const rest=[.425,1.182,-4.921]
  const gaugeIK=p=>Mech.solve(probe,p)
  const home=gaugeIK(rest),atBore=[point.x,face,point.z]
  // A short metrology pass over the master at the start of a batch and
  // another during recovery check the zero of the virtual plug gauge.
  function measure(t,back,hubs){
   const i=clampJob(t,5),local=t-period*i
   const standard=back||t<6.9
   const [x,y,z]=standard?master:atBore
   const u=standard?t-(back?56:0):local-9.6
   const approach=gaugeIK([x,y+.15,z]),depth=.031
   // Pre-position high above an approaching carrier. Final entry is
   // delayed until the two carriers are stationary at their indexed stop.
   const leadIn=standard?0:-1.59
   let q=home
   if(u>leadIn&&u<6.8){
    if(!standard&&u<2.4){
     const high=gaugeIK([x,y+.29,z])
     q=u<.94?blend(home,high,ramp(u,leadIn,.94)):
      gaugeIK([x,y+.29-.14*ramp(u,.94,2.4),z])
    }else if(u<2.4)q=blend(home,approach,ramp(u,0,2.4))
    else if(u<5.56){
     const f=ramp(u,2.64,3.51)-ramp(u,4.36,5.38)
     q=gaugeIK([x,y+.15-(.15+depth)*f,z])
    }else q=blend(approach,home,ramp(u,5.56,6.8))
   }
   probe.pose(q)
   const onMaster=standard&&u>0&&u<6.8
   const onJob=!standard&&local>=12.18&&local<=15.12
   const hub=hubs[i],p=hub.position
   const centre=onMaster?master:[p.x,p.y+.035,p.z]
   const aligned=Math.hypot(probe.tcp.x-centre[0],probe.tcp.z-centre[2])+land<bore
   const seated=(onMaster||onJob&&hub.userData.owner==='loop')&&aligned&&
    Math.abs(probe.tcp.y-centre[1]+depth)<.0002
   const accept=seated&&u>=3.66
   // Hold the result through retraction. This is a deterministic batch
   // of four nominal bores, so a seek can reconstruct the same indication.
   const passed=(onMaster||onJob)&&u>=3.66&&(accept||u>4.36)
   gaugeLight(onJob,onMaster,passed,!onMaster)
   state.probed=back?4:Math.max(0,Math.min(4,Math.floor((t-13.26)/period)+1))
   state.check=onJob?i:-1
   state.inBore=seated
   state.accept=accept
   state.master=onMaster
   state.gaugeActive=u>leadIn&&u<6.8
  }
  // Both handoffs use a vertical approach. Keep the plug axis plumb even
  // while swivelling across the bench, then move the table only after lift.
  function assemble(t,back,hubs){
   const job=back?strip:place,i=clampJob(t,job.start),u=t-job.start-i*period,id=back?3-i:i
   const travel=back?ramp(u,.12,1.55)-ramp(u,6.19,7.63):ramp(u,4.98,6.38)-ramp(u,10.57,11.95)
   deck.position.set(stroke[0]*travel,0,stroke[1]*travel)
   for(const h of hubs)if(h.userData.owner==='tray')h.position.add(deck.position)
   const src=back?align(id):supply(id),dst=back?supply(id):align(id)
   const hover=1.185
   const at=(p,h)=>Mech.fr3Vertical(fr,p[0],lin(hover,p[1],h),p[2])
   let q=armHome
   if(u>0&&u<job.home){
    if(u<job.up)q=fromPark(at(src,0),ramp(u,0,job.up))
    else if(u<job.clear)q=at(src,ramp(u,job.up+.08,job.down)-ramp(u,job.pick+.06,job.clear))
    else if(u<job.cross)q=blend(at(src,0),at(dst,0),ramp(u,job.clear+.06,job.cross))
    else if(u<job.lift)q=at(dst,ramp(u,job.cross+.06,job.set)-ramp(u,job.drop+.41,job.lift))
    else q=fromPark(at(dst,0),1-ramp(u,job.lift+.07,job.home))
   }
   const load=ramp(u,job.down+.03,job.pick-.04)-ramp(u,job.drop,job.drop+.36)
   fr.pose(q,lin(open,2*plugRadius,load))
   let covered=0,returned=0
   caps.forEach((o,n)=>{
    const age=t-job.start-period*(back?3-n:n)
    const held=age>=job.pick&&age<job.drop
    const fitted=back?age<job.pick:age>=job.drop
    if(held)o.position.copy(fr.tcp)
    else if(fitted){
     o.position.copy(hubs[n].position);o.position.y+=.052;covered++
    }else{
     o.position.set(...supply(n))
     if(back)returned++
    }
    o.userData.owner=held?'Franka':fitted?'hub':'bank'
    bank[n].setHex(held?brass:fitted?off:green)
   })
   state.slide=travel;state.covered=covered;state.restored=returned
   state.frActive=u>0&&u<job.home
   state.frJob=state.frActive?id:-1
  }
  return {measure,assemble,state,caps,deck,align}
 }
 return {install,place,strip,supply,stroke,master,bore,land,plugRadius}
})()
