// Door visible in 02, 03, 09 and 10. The narrow secondary leaf stays shut.
// Hysteresis lets the visitor pass the jamb before the closer brings it back.
let doorState
function installDoor(){
 const hinge=new T.Group()
 hinge.position.set(8.353,0,3.365)
 hinge.rotation.y=Math.PI
 scene.add(hinge)
 const dark=0x252326
 box(9.541,1.117,3.353,.389,2.178,.071,dark)
 block(9.541,3.353,.389,.073)
 box(9.343,1.118,3.351,.017,2.185,.082,0x414143)
 box(9.54,.115,3.351,.385,.217,.077,0x707272)
 for(let j=0;j<3;j++)box(9.601,1.482+.122*j,3.311,.103,.102,.013,j===0?blue:white)
 // The inspection light looks through to the opposite room, including in motion.
 const pane=new T.MeshBasicMaterial({color:0xb7cdd1,transparent:true,opacity:.16,depthWrite:false})
 Mech.mesh(hinge,new T.BoxGeometry(.146,.594,.009),pane,-.744,1.483,0)
 Mech.part(hinge,(B,C)=>{
  B(-.492,.607,0,.979,1.166,.057,dark)
  B(-.492,1.992,0,.979,.424,.057,dark)
  B(-.906,1.485,0,.151,.59,.057,dark)
  B(-.328,1.485,0,.651,.59,.057,dark)
  for(let sign of [-1,1]){
   B(-.744+sign*.082,1.485,0,.02,.629,.064,0x161718)
   B(-.744,1.485+sign*.304,0,.178,.021,.064,0x171818)
  }
  B(-.491,.112,0,.971,.195,.065,0x747577)
  for(let s of [-1,1]){
   B(-.249,2.128,s*.042,.283,.079,.063,0x87898a)
   B(-.881,1.057,s*.044,.044,.086,.087,steel)
   B(-.805,1.071,s*.091,.162,.031,.035,steel)
   B(-.883,1.16,s*.031,.037,.038,.014,0x767777)
  }
  for(let y of [.151,1.124,2.05])C(0,y,0,.022,.118,steel)
 },.18,.44)
 const map=new T.TextureLoader().load(captured.rule)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const notice=new T.MeshBasicMaterial({map})
 for(let s of [-1,1]){
  const sign=Mech.mesh(hinge,new T.PlaneGeometry(.32,.604),notice,-.464,1.481,s*.031)
  sign.rotation.y=s<0?Math.PI:0
 }
 doorState={angle:0,open:false,hinge}
}
function approachDoor(dt){
 const door=doorState
 const d=Math.hypot((pos.x-8.915)*1.22,pos.z-3.351)
 if(d<(pos.z>3.35?1.846:1.45))door.open=true
 else if(d>1.948)door.open=false
 const angle=door.open?1.562:0
 const increment=Math.min(1,Math.abs(angle-door.angle)*4.6+.07)*dt*2.76
 door.angle+=T.MathUtils.clamp(angle-door.angle,-increment,increment)
 door.hinge.rotation.y=Math.PI-door.angle
}
