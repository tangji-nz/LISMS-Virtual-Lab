const fs=require("fs"),path=require("path")
const base=path.resolve(__dirname,'..')
const src=f=>fs.readFileSync(path.join(base,f+'.js'),'utf8')
const THREE=require(base+'/three.min.js'),T=THREE,scene=new T.Scene(),steel=0xa9bac3,yellow=0xffba19,white=0xefefeb,orange=0xff6622,ink=0x242528
function box(){}function block(){}function rod(){}function shadow(){}function tex(){return new T.Texture()}
eval(['models/abb','models/kr10','models/fr3','models/joints','mechanics','line','fittings','production'].map(src).join('\n;\n')+'\nglobal.test={Cycle,Mech}')
const {Cycle,Mech}=global.test
const line=Cycle.create(),{abb,kr}=line.rigs
line.enable(true)
// No display surface is required. Rendering, lighting, and collisions with the
// room are separate checks. Here we test the time-dependent production model.
const assert = require('node:assert/strict')
for(const arm of Object.values(line.rigs)){
 assert(arm.q.every(Number.isFinite))
 assert(arm.world.every(m=>m.elements.every(Number.isFinite)))
}
for(let r of [abb,kr])r.loom=[]
const {L,at}=line.route
for(const u of [0,.013,.185,.664,.947,1]){
 const a=at(L*u),b=at(L*(u+1))
 assert(Math.hypot(a.x-b.x,a.z-b.z)<1e-6,'loop is not closed')
}
// Check both ends of the periodic animation, including the same carriers
// and mechanical supports. Compare orientations modulo one complete turn.
const parts=line.hubs
const machines=[...parts,...line.lines.infeed,line.lines.loop,line.lines.other,line.lines.lift,line.lines.fork]
function sample(t){
 line.update(t)
 return [...machines.flatMap(h=>[...h.position.toArray(), Math.cos(h.rotation.y),Math.sin(h.rotation.y)]),
  ...abb.q,abb.gap,...kr.q,kr.gap,kr.travel,line.state.linear]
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
   assert(p.distanceTo(new T.Vector3(...line.slot(i)))<1e-5)
   assert.equal(i%2,+(p.z>-3.07),'wrong colour lane')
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
let prevChain=0,prevLinear=0,previousBed
let prev=null,prevJoint=[null,null],mx=0,up=0,acc=[0,0],limits=[[[ -180,180],[-100,130],[-210,65],[-230,230],[-130,130],[-400,400]],[[-170,170],[-190,45],[-120,156],[-185,185],[-120,120],[-350,350]]]
let qmin=[Array(6).fill(900),Array(6).fill(900)],qmax=[Array(6).fill(-900),Array(6).fill(-900)],dt=.005,events=[]
for(let f=0;f<=Math.ceil(Cycle.finish/dt);f++){
 const t=f*dt,count=line.update(t)
 validate(t,count)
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
 let next=line.hubs.map(h=>[h.position.clone(),h.userData.owner,h.rotation.y])
 if(prev)next.forEach(([p,owner,ang],k)=>{
  let [old,prior,theta]=prev[k]
  if(prior!==owner){events.push([t,k,owner,p.distanceTo(old)]);mx=Math.max(mx,p.distanceTo(old),Math.abs(Math.sin((theta-ang)*.5))*.122)}
  up=Math.max(up,p.distanceTo(old)/dt)
 })
 prev=next
 for(let [i,r] of [abb,kr].entries()){
  r.q.forEach((v,j)=>{
   if(!Number.isFinite(v)||v<limits[i][j][0]||v>limits[i][j][1])throw Error([t,r.key,j,v])
   qmin[i][j]=Math.min(qmin[i][j],v);qmax[i][j]=Math.max(qmax[i][j],v)
   if(prevJoint[i])acc[i]=Math.max(acc[i],Math.abs(v-prevJoint[i][j])/dt)
  })
  prevJoint[i]=r.q.slice()
 }
}
console.log('handoffs',events.length,'max gap mm',mx*1000,'peak speed',up,'max deg/s',acc)
console.log('ranges',qmin.map(q=>q.map(Math.floor)),qmax.map(q=>q.map(Math.ceil)))
assert(mx<.0002&&events.length===32&&up<4&&acc[0]<205&&acc[1]<270,'cycle continuity')
assert(Math.abs(line.state.chain-4*L)<1e-8)
assert.equal(line.state.returned,4)
for(const v of visited)assert.deepEqual(v,expected)
assert.deepEqual(events.filter(e=>e[2]==='tray').map(e=>e[1]),[0,1,2,3])
assert.deepEqual(events.filter(e=>e[2]==='infeed').map(e=>e[1]),[3,2,1,0])
assert.equal(line.update(Cycle.returnAt),4)
assert.equal(line.state.returned,0)
for(let i=0;i<4;i++){
 const p=i*Cycle.period
 for(const [id,phase] of [Cycle.sort,Cycle.back].entries()){
  for(const stage of ['pick','load','unload','place']){
   const time=id*Cycle.returnAt+p+phase[stage]
   const h=parts[id?3-i:i]
   line.update(time-1e-5);const prev=h.position.clone(),a=h.rotation.y
   line.update(time+1e-5)
   assert(prev.distanceTo(h.position)<.00002&&Math.abs(Math.sin((h.rotation.y-a)/2))<1e-4,'handoff discontinuity')
  }
 }
}
for(const t of [61,4.2,103,21.04,0,125.98,93.07,63,78,101.34,1,65.12,126,0,84.6]){
 const wanted=sample(t)
 line.update((t*81.74+1)%Cycle.finish)
 const actual=sample(t)
 assert(actual.every((v,i)=>Math.abs(v-wanted[i])<1e-6),'non-deterministic seek')
 validate(t,line.state.rack)
}
let pilot
line.sim.traverse(o=>{if(o.userData.indicator&&Math.abs(o.position.x+1.76)<1e-6)pilot=o})
assert(pilot)
for(const [t,on] of [[2.8,true],[56.4,false],[65,false],[81,true],[125.99,false]]){
 line.update(t)
 assert.equal(pilot.material.color.getHex(),on?0x5df1ac:0x324149)
}
// Project the actual tracked hub into the follow camera at portrait, desktop
// and landscape aspect ratios. All lenses must return to the initial pose.
function verifyDirector(){
 const factory=line,cam=new T.PerspectiveCamera(68,1.6,.035,90),pos=cam.position
 let yaw=0,pitch=0
 const dir=eval(src('demo')+';makeDirector()')
 const pose=t=>{
  line.update(t);dir.aim(t)
  cam.rotation.set(pitch,yaw,0,'YXZ')
  cam.updateMatrixWorld(true)
  return [...pos.toArray(),...cam.quaternion.toArray(),cam.fov]
 }
 for(const aspect of [.46,.68,1.6,2.2]){
  cam.aspect=aspect
  const from=pose(0),to=pose(Cycle.finish)
  assert(from.every((x,i)=>Math.abs(to[i]-x)<1e-6),'camera seam')
  for(let frame=0;frame<=Cycle.finish*20;frame++){
   const t=frame/20
   pose(t)
   const hub=parts[dir.tracked(t)].position
   const px=hub.clone().project(cam)
   const margin=.071/pos.distanceTo(hub)/Math.tan(cam.fov*Math.PI/360)
   assert(px.z>=-1&&px.z<=1,'behind camera')
   assert(Math.abs(px.x)+margin/aspect<.96&&px.y+margin<.82&&px.y-margin>-.66,'hub out of frame at '+t+'s on '+aspect)
  }
 }
}
verifyDirector()
console.log('PASS • camera framing, multi-aspect tracking and loop seam')

line.enable(false)
assert(!line.sim.visible&&line.props.visible)
assert.equal(kr.travel,0)
console.log('PASS • four closed circuits, 32 transfers, one-way chain, indexed return, deterministic seeking')
