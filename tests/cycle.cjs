const fs=require("fs"),path=require("path")
const base=path.resolve(__dirname,'..')
const src=f=>fs.readFileSync(path.join(base,f+'.js'),'utf8')
const THREE=require(base+'/three.min.js'),T=THREE,scene=new T.Scene(),steel=0xa9bac3,yellow=0xffba19,white=0xefefeb,orange=0xff6622,ink=0x242528
function box(){}function block(){}function rod(){}function shadow(){}function tex(){return new T.Texture()}
eval(['models/abb','models/kr10','models/fr3','models/joints','mechanics','line','fittings','stations','production'].map(src).join('\n;\n')+'\nglobal.test={Cycle,Mech,Tooling}')
const {Cycle,Mech,Tooling}=global.test
const line=Cycle.create(),{abb,kr,windowArm,fr}=line.rigs
line.enable(true)
// No display surface is required. Rendering, lighting, and collisions with the
// room are separate checks. Here we test the time-dependent production model.
const assert = require('node:assert/strict')
for(const arm of Object.values(line.rigs)){
 assert(arm.q.every(Number.isFinite))
 assert(arm.world.every(m=>m.elements.every(Number.isFinite)))
}
const arms=[abb,kr,windowArm,fr]
for(const arm of arms)arm.loom=[]
const {L,at}=line.route
for(const u of [0,.013,.185,.664,.947,1]){
 const a=at(L*u),b=at(L*(u+1))
 assert(Math.hypot(a.x-b.x,a.z-b.z)<1e-6,'loop is not closed')
}
// Check both ends of the periodic animation, including the same carriers
// and mechanical supports. Compare orientations modulo one complete turn.
const parts=line.hubs
const machines=[...parts,...line.caps,line.tooling.deck,...line.lines.infeed,line.lines.loop,line.lines.other,line.lines.lift,line.lines.fork]
function sample(t){
 line.update(t)
 return [...machines.flatMap(h=>[...h.position.toArray(), Math.cos(h.rotation.y),Math.sin(h.rotation.y)]),
  ...arms.flatMap(r=>[...r.q,...r.tcp.toArray(),r.travel]),abb.gap,kr.gap,fr.gap,
  ...fr.jaws.flatMap(j=>j.matrix.elements),...windowArm.probe.matrix.elements,line.state.linear]
}
const origin=sample(0),end=sample(Cycle.finish)
for(let i=0;i<origin.length;i++)assert(Math.abs(end[i]-origin[i])<1e-7,'open seam '+i)
const visited=parts.map(()=>[])
const expected=['infeed','ABB','loop','KUKA','tray','KUKA','loop','ABB','infeed']
function validate(t,count){
 let sorted=0,owners=new Set()
 const rev=t>=Cycle.returnAt
 assert.equal(line.state.returning,rev)
 for(let [i,h] of parts.entries()){
  const owner=h.userData.owner,p=h.position
  const leg=t-(rev?Cycle.returnAt:0)-(rev?3-i:i)*Cycle.period
  const u=rev?leg-Cycle.back.place+Cycle.sort.pick:leg
  assert(p.toArray().every(Number.isFinite))
  if(owner==='tray'){
   assert(p.distanceTo(new T.Vector3(...line.slot(i)).add(line.tooling.deck.position))<1e-5)
   assert.equal(i%2,+(p.z-line.tooling.deck.position.z>-3.07),'wrong colour lane')
   sorted++
  }else if(owner==='infeed'||owner==='loop'){
   const support=owner==='infeed'?line.lines.infeed[i]:i%2?line.lines.other:line.lines.loop
   assert(Math.hypot(p.x-support.position.x,p.z-support.position.z,p.y-.07-support.position.y)<1e-5,'carrier alignment')
  }else{
   assert(!owners.has(owner),'two pieces in the same gripper')
   owners.add(owner)
   const rig=owner==='ABB'?abb:kr
   assert(p.distanceTo(rig.tcp)<1e-5)
   assert(Math.abs(rig.gap-.108)<1e-5,'gripper released during transport')
   const direction=new T.Vector3(1,0,0).transformDirection(rig.hand.matrix)
   assert(direction.y<-.9999,'tilted part')
  }
  for(let other of parts.slice(i+1))assert(p.distanceTo(other.position)>.121,'overlapping parts')
  if(u>2.384&&u<5.28){
   const carrier=line.lines.infeed[i]
   assert(Math.abs(carrier.position.x-line.lines.fork.position.x)<1e-6)
   assert(Math.abs(carrier.position.y-.629)<1e-6)
   assert(Math.abs(carrier.position.z+2.92)<1e-6,'wrong carrier at lift')
  }
 }
 assert.equal(count,sorted)
 assert.equal(line.state.rack,sorted)
}
const plugRoute=['bank','Franka','hub','Franka','bank']
const plugHistory=parts.map(()=>[])
const visitedBores=[],referenceChecks=[]
let parallelWindows=0,allBusy=false
const xAxis=new T.Vector3(1,0,0)
let lastMaster=false,lastDrill=false,lastSlide=0,lastFR=null
const plugPositions=()=>line.caps.map(o=>o.position.clone())
function checkStations(t){
 const {slide,probed,check,inBore,accept,master,returning,covered,restored,frJob}=line.state
 const deck=line.tooling.deck.position
 const probes=windowArm.tcp
 const gaugeDown=xAxis.clone().transformDirection(windowArm.probe.matrix)
 const close=(p,a,e=1e-5)=>p.distanceTo(new T.Vector3(...a))<e
 assert(slide>=-1e-12&&slide<=1+1e-12&&close(deck,[Tooling.stroke[0]*slide,0,Tooling.stroke[1]*slide]))
 assert(Math.abs(slide-lastSlide)<dt*1.4,'abrupt slide motion')
 if(Math.abs(slide-lastSlide)>1e-7){
  assert(fr.tcp.y>1.18,'slide moving under Franka')
  assert(kr.tcp.x<2&&kr.travel<1e-6,'KUKA entered moving slide')
 }
 lastSlide=slide
 if(check!==-1){
  const h=parts[check],{x,z}=line.state.point
  assert.equal(h.userData.owner,'loop')
  assert(close(h.position,[x,.935,z]),'moving under gauge')
  assert(Math.hypot(probes.x-x,probes.z-z)<1e-5&&gaugeDown.y<-.99999)
 }
 if(inBore){
  const [x,y,z]=master?Tooling.master:[line.state.point.x,.97,line.state.point.z]
  assert(close(probes,[x,y-.031,z],.00021),'incorrect insertion depth')
  assert(Math.hypot(probes.x-x,probes.z-z)+Tooling.land<Tooling.bore)
  assert(master||check!==-1)
 }
 assert(!accept||inBore)
 if(accept&&master&&!lastMaster)referenceChecks.push(t)
 if(accept&&!master&&!lastDrill)visitedBores.push(check)
 lastMaster=accept&&master;lastDrill=accept&&!master
 let fitted=0,stored=0,held=0
 line.caps.forEach((cap,i)=>{
  const owner=cap.userData.owner,p=cap.position,hub=parts[i]
  const history=plugHistory[i]
  if(history.at(-1)!==owner)history.push(owner)
  if(owner==='bank'){
   assert(close(p,Tooling.supply(i)))
   stored++
  }else if(owner==='Franka'){
   assert.equal(frJob,i)
   assert.equal(hub.userData.owner,'tray')
   assert(p.distanceTo(fr.tcp)<1e-5&&Math.abs(fr.gap-2*Tooling.plugRadius)<1e-5)
   assert.equal(fr.jaws.length,2)
   assert(Math.abs(fr.q[0]-fr.q[6]-45)<1e-5,'plug spun in gripper')
   assert(Math.abs(fr.q[1]-fr.q[3]-fr.q[5])<1e-5,'tilted insertion')
   if(p.y<1.02)assert(slide>.99999&&Math.hypot(p.x-hub.position.x,p.z-hub.position.z)<1e-5)
   held++
  }else{
   assert.equal(owner,'hub')
   assert.equal(hub.userData.owner,'tray')
   assert(close(p,[hub.position.x,hub.position.y+.052,hub.position.z]))
   fitted++
  }
  for(const other of line.caps.slice(i+1))assert(p.distanceTo(other.position)>.052)
 })
 assert.equal(covered,fitted);assert.equal(restored,returning?stored:0)
 assert(held<=1&&fitted+held+stored===4&&probed>=fitted)
 assert(probed>=line.state.rack,'tray accepted unchecked hub')
 const concurrent=[line.state.feedActive,line.state.gaugeActive,line.state.sortActive,line.state.frActive].every(Boolean)
 if(concurrent&&!allBusy)parallelWindows++
 allBusy=concurrent
 if(lastFR)line.caps.forEach((o,i)=>assert(lastFR[i].distanceTo(o.position)<dt*.6,'plug jumped'))
 lastFR=plugPositions()
}


let prevChain=0,prevLinear=0,previousBed
const abbLimits=[[-180,180],[-100,130],[-210,65],[-230,230],[-130,130],[-400,400]]
const krLimits=[[-170,170],[-190,45],[-120,156],[-185,185],[-120,120],[-350,350]]
// Axis 8 is the constant hand mounting angle, not an extra FR3 joint.
const frLimits=[[-2.9007,2.9007],[-1.8361,1.8361],[-2.9007,2.9007],[-3.077,-.1169],
 [-2.8763,2.8763],[.4398,4.6216],[-3.0508,3.0508]].map(pair=>pair.map(a=>a/Mech.rad))
frLimits.push([-45,-45])
const limits=[abbLimits,krLimits,abbLimits,frLimits],frMax=[2.62,2.62,2.62,2.62,5.26,4.18,5.26,0]
const prevJoint=[],speed=[0,0,0,0],dt=.005,events=[]
let prev=null,mx=0,up=0
for(let f=0;f<=Math.ceil(Cycle.finish/dt);f++){
 const t=f*dt,count=line.update(t)
 validate(t,count)
 checkStations(t)
 const {chain,linear}=line.state
 assert(chain>=prevChain-1e-10,'chain reverses')
 assert(t<Cycle.returnAt?linear>=prevLinear-1e-9:linear<=prevLinear+1e-9,'belt direction')
 if(Math.abs(linear-prevLinear)>1e-8){
  assert(line.lines.infeed.every(o=>Math.abs(o.position.y-.504)<1e-6),'belt moving while raised')
 }
 if(Math.abs(chain-prevChain)>1e-8){
  assert(parts.some(p=>p.userData.owner==='loop'),'shifting empty ring')
 }
 const bed=line.lines.infeed.map(o=>o.position.clone())
 if(previousBed)bed.forEach((p,i)=>assert(p.distanceTo(previousBed[i])<1.45*dt,'shuttle speed'))
 previousBed=bed;prevChain=chain;prevLinear=linear
 parts.forEach((h,i)=>{if(visited[i].at(-1)!==h.userData.owner)visited[i].push(h.userData.owner)})
 let next=[...parts,...line.caps].map(h=>[h.position.clone(),h.userData.owner,h.rotation.y])
 if(prev)next.forEach(([p,owner,ang],k)=>{
  let [old,prior,theta]=prev[k]
  if(prior!==owner){events.push([t,k,owner,p.distanceTo(old)]);mx=Math.max(mx,p.distanceTo(old),Math.abs(Math.sin((theta-ang)*.5))*.122)}
  up=Math.max(up,p.distanceTo(old)/dt)
 })
 prev=next
 for(let [i,r] of arms.entries()){
  r.q.forEach((v,j)=>{
   if(!Number.isFinite(v)||v<limits[i][j][0]||v>limits[i][j][1])throw Error([t,r.key,j,v])
   if(prevJoint[i]){
    const rate=Math.abs(v-prevJoint[i][j])/dt
    speed[i]=Math.max(speed[i],rate)
    if(i===3)assert(rate*Mech.rad<=frMax[j],'FR3 joint speed limit')
   }
  })
  prevJoint[i]=r.q.slice()
 }
}
console.log('handoffs',events.length,'max gap mm',mx*1000,'peak speed',up,'max deg/s',speed)
assert(mx<.0002&&events.length===48&&up<4&&speed[0]<205&&speed[1]<270&&speed[2]<205,'cycle continuity')
assert.deepEqual(visitedBores,[0,1,2,3])
assert.equal(referenceChecks.length,2)
assert.equal(parallelWindows,3,'expected three windows of four-arm work')
for(const v of plugHistory)assert.deepEqual(v,plugRoute)
assert.equal(line.state.restored,4)
assert(Math.abs(line.state.chain-4*L)<1e-8)
assert.equal(line.state.returned,4)
for(const v of visited)assert.deepEqual(v,expected)
assert.deepEqual(events.filter(e=>e[2]==='tray').map(e=>e[1]),[0,1,2,3])
assert.deepEqual(events.filter(e=>e[2]==='infeed').map(e=>e[1]),[3,2,1,0])
assert.equal(line.update(Cycle.returnAt),4)
assert.equal(line.state.returned,0)
assert.equal(line.state.covered,4)
assert.equal(line.state.probed,4)
for(let i=0;i<4;i++){
 const p=i*Cycle.period
 for(const [id,phase] of [Cycle.sort,Cycle.back].entries()){
  const job=id?Tooling.strip:Tooling.place
  for(const action of ['pick','drop']){
   const when=id*Cycle.returnAt+p+job.start+job[action]
   const cap=line.caps[id?3-i:i]
   line.update(when-1e-5);const before=cap.position.clone()
   line.update(when+1e-5);assert(cap.position.distanceTo(before)<.00002)
   const atTray=id===1?action==='pick':action==='drop'
   assert.equal(line.state.slide,Number(atTray))
  }
  for(const stage of ['pick','load','unload','place']){
   const time=id*Cycle.returnAt+p+phase[stage]
   const h=parts[id?3-i:i]
   line.update(time-1e-5);const prev=h.position.clone(),a=h.rotation.y
   line.update(time+1e-5)
   assert(prev.distanceTo(h.position)<.00002&&Math.abs(Math.sin((h.rotation.y-a)/2))<1e-4,'handoff discontinuity')
  }
 }
}
for(const t of [61,4.2,136.7,103,13.48,29.24,26.04,0,149.98,93.07,77,78,101.34,1,65.12,150,0,84.6]){
 const wanted=sample(t)
 line.update((t*81.74+1)%Cycle.finish)
 const actual=sample(t)
 assert(actual.every((v,i)=>Math.abs(v-wanted[i])<1e-6),'non-deterministic seek')
 validate(t,line.state.rack)
}
let pilot
line.sim.traverse(o=>{if(o.userData.indicator&&Math.abs(o.position.x+1.76)<1e-6)pilot=o})
assert(pilot)
for(const [t,on] of [[2.8,true],[56.4,false],[77,false],[102,true],[149.99,false]]){
 line.update(t)
 assert.equal(pilot.material.color.getHex(),on?0x5df1ac:0x324149)
}
// Project the tracked workpiece, plug or reference ring into the follow camera at portrait, desktop
// and landscape aspect ratios. All lenses must return to the initial pose.
function verifyDirector(){
 const factory=line,cam=new T.PerspectiveCamera(68,1.6,.035,90),pos=cam.position
 let yaw=0,pitch=0,innerHeight=800
 const dir=eval(src('demo')+';makeDirector()')
 const pose=t=>{
  line.update(t);dir.aim(t)
  cam.rotation.set(pitch,yaw,0,'YXZ')
  cam.updateMatrixWorld(true)
  return [...pos.toArray(),...cam.quaternion.toArray(),cam.fov]
 }
 for(const [width,height,panel] of [[390,844,150],[1280,800,166],[568,320,102],[844,390,116],[768,1024,156]]){
  innerHeight=height
  const aspect=cam.aspect=width/height
  dir.overview()
  cam.rotation.set(pitch,yaw,0,'YXZ')
  cam.updateMatrixWorld(true)
  const view=cam.clone()
  view.updateMatrixWorld(true)
  const from=pose(0),to=pose(Cycle.finish)
  assert(from.every((x,i)=>Math.abs(to[i]-x)<1e-6),'camera seam')
  for(let frame=0;frame<=Cycle.finish*20;frame++){
   const t=frame/20
   pose(t)
   const hub=dir.subject(t)
   const px=hub.clone().project(cam)
   const margin=(line.caps.some(o=>o.position===hub) ? .029 : .071)/pos.distanceTo(hub)/Math.tan(cam.fov*Math.PI/360)
   for(const point of [...arms.map(r=>r.tcp),...parts.map(h=>h.position),...line.caps.map(o=>o.position)]){
    const p=point.clone().project(view)
    assert(Math.abs(p.x)<1&&Math.abs(p.y)<1&&Math.abs(p.z)<1,'tool outside cell view')
    assert((1-p.y)*height*.5<height-panel,'tool under control panel')
   }
   assert(px.z>=-1&&px.z<=1,'behind camera')
   assert(Math.abs(px.x)+margin/aspect<.96&&px.y+margin<.82&&px.y-margin>-.66,'hub out of frame at '+t+'s on '+aspect)
  }
 }
}
verifyDirector()
console.log('PASS • follow and overview framing, five viewport sizes and loop seam')

line.enable(false)
assert(!line.sim.visible&&line.props.visible&&!windowArm.probe.visible)
line.enable(true)
assert(windowArm.probe.visible&&line.sim.visible)
assert(sample(0).every((x,i)=>Math.abs(x-origin[i])<1e-6))
assert.equal(kr.travel,0)
console.log('PASS • four closed circuits, 48 transfers, two master checks, four gauging and plug operations, one-way chain, indexed return, deterministic seeking')
