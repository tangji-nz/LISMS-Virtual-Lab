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
const visited=line.hubs.map(()=>new Set())
const expected=['infeed','ABB','return','KUKA','tray']
function validate(t,count){
 let sorted=0
 for(let [i,h] of line.hubs.entries()){
  const owner=h.userData.owner,p=h.position,u=t-i*Cycle.period
  visited[i].add(owner)
  assert(p.toArray().every(Number.isFinite))
  if(owner==='tray'){
   assert(p.distanceTo(new T.Vector3(...line.slot(i)))<1e-5)
   assert.equal(i%2,+(p.z>-3.07),'wrong colour lane')
   sorted++
  }else if(owner==='infeed'||owner==='return'){
   const support=owner==='infeed'?line.lines.infeed[i]:i%2?line.lines.other:line.lines.loop
   assert(Math.hypot(p.x-support.position.x,p.z-support.position.z,p.y-.07-support.position.y)<1e-5,'carrier alignment')
  }else{
   const rig=owner==='ABB'?abb:kr
   assert(p.distanceTo(rig.tcp)<1e-5)
   assert(Math.abs(rig.gap-.108)<1e-5,'gripper released during transport')
   const direction=new T.Vector3(1,0,0).transformDirection(rig.hand.matrix)
   assert(direction.y<-.9999,'tilted part')
  }
  for(let other of line.hubs.slice(i+1))assert(p.distanceTo(other.position)>.121,'overlapping parts')
  if(u>2.384&&u<5.28){
   const carrier=line.lines.infeed[i]
   assert(Math.abs(carrier.position.x-line.lines.fork.position.x)<1e-6)
   assert(Math.abs(carrier.position.y-.629)<1e-6)
  }
 }
 assert.equal(count,sorted)
}
let prev=null,prevJoint=[null,null],mx=0,up=0,acc=[0,0],limits=[[[ -180,180],[-100,130],[-210,65],[-230,230],[-130,130],[-400,400]],[[-170,170],[-190,45],[-120,156],[-185,185],[-120,120],[-350,350]]]
let qmin=[Array(6).fill(900),Array(6).fill(900)],qmax=[Array(6).fill(-900),Array(6).fill(-900)],dt=.005,events=[]
for(let f=0;f<=Math.ceil(Cycle.finish/dt);f++){
 const t=f*dt,count=line.update(t)
 validate(t,count)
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
if(mx>.0002||events.length!==16||up>4||acc[0]>205||acc[1]>270)throw Error('cycle continuity')
if(line.hubs.some((h,i)=>h.position.distanceTo(new T.Vector3(...line.slot(i)))>.00001))throw Error('sort error')


for(const v of visited)assert.deepEqual(Array.from(v),expected)
for(const t of [61,4.2,31,21.04,0,7,63,61.22,63]){
 validate(t,line.update(t))
}
// A fifth input pulse must not appear as the last part crosses the return.
let pilot
line.sim.traverse(o=>{if(o.userData.indicator&&Math.abs(o.position.x+1.76)<1e-6)pilot=o})
assert(pilot)
line.update(2.8)
assert.equal(pilot.material.color.getHex(),0x5df1ac)
line.update(56.4)
assert.equal(pilot.material.color.getHex(),0x324149)
assert.equal(line.update(Cycle.finish),4)
line.enable(false)
assert(!line.sim.visible&&line.props.visible)
assert.equal(kr.travel,0)
console.log('PASS • four complete workpiece paths, correct carriers, sorted lanes, seek and reset')
