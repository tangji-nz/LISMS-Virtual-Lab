// Visual reconstruction from LISMS panoramas 0059, 0061, 0062, 0066–0069.
// Dimensions are estimates in scene units. Equipment is illustrative only.
function buildCell(){
 const alloy=0xc4cace, graphite=0x202833, ivory=0xf6f4eb, amber=0xe96c23
 workshopFrame('benchArm',null,()=>{
 // Franka Research 3 on the teal-framed assembly bench, facing the operator.
 const fx=-1.791,fz=-3.512
 block(fx,-2.688,1.52,1.99);shadow(fx,-2.650,2.4,3.1)
 for(let i of [-1,1]){
  box(fx+i*.714,.845,-2.650,.082,.107,1.96,teal)
  for(let z of [-3.510,-1.840]){
   box(fx+i*.714,.446,z,.085,.85,.085,teal)
   box(fx,.28,z,1.48,.062,.065,teal)
   box(fx+i*.714,.048,z,.146,.07,.146,ink)
  }
 }
 box(fx,.854,-3.426,1.54,.132,.32,teal)
 box(fx,.928,-2.526,1.51,.131,1.65,0xeee6d6)
 box(fx,.986,fz,1.485,.147,.222,teal)
 for(let h of [.946,1.023])for(let s of [-1,1])box(fx,h,fz+s*.115,1.48,.012,.012,steel)
 for(let i of [-1,1]){
  box(fx,.992,fz+i*.116,1.48,.032,.016,ink)
  box(fx+i*.485,1.064,fz,.411,.021,.257,steel)
  rod([fx+i*.646,.989,fz+.094],[fx+i*.646,.989,fz+.138],.056,ink)
 }
 box(fx,1.099,fz,.263,.078,.272,graphite)
 for(let j=0;j<6;j++)box(fx-.57+j*.229,1.006,fz+.125,.039,.088,.023,graphite)
 box(fx-.841,1.017,-2.152,.348,.044,.075,teal)
 box(fx-.954,1.179,-2.152,.039,.442,.049,graphite)
 box(fx-.954,1.472,-2.152,.564,.342,.049,graphite,.536)
 box(fx-.941,1.472,-2.128,.543,.318,.008,0x181819,.536)
 box(fx-.973,1.472,-2.18,.213,.171,.062,ink,.536)
 box(fx-.992,1.472,-2.213,.139,.103,.032,0x1c4b7d,.536)
 wire(ink,.004,[fx-.993,1.452,-2.22],[fx-1.039,1.22,-2.199],[fx-.92,.989,-2.269],[fx-.786,.923,-2.301])
 box(fx-.29,1.015,-2.236,.47,.035,.154,graphite)

 for(let i=0;i<6;i++)box(fx-.29,1.036,-2.296+.022*i,.43,.006,.011,steel)
 for(let i of [1]){
  box(fx+i*.71,1.17,-3.470,.063,.59,.061,teal)
  box(fx+i*.71,1.465,-3.470,.103,.053,.103,ink)
 }
 box(fx+.601,1.09,-3.013,.192,.19,.197,0xc99357)
 for(let j=0;j<3;j++)box(fx+.501,1.09,-3.075+j*.061,.011,.128,.03,ink)
 box(fx+.556,1.09,-2.909,.162,.156,.013,ink)
 for(let a of [-1,1])for(let b of [-1,1])rod([fx+.556+a*.042,1.09+b*.038,-2.905],[fx+.556+a*.042,1.09+b*.038,-2.886],.018,steel)
 for(let x of [fx+.564,fx+.671])rod([x,1.18,-3.009],[x,1.218,-3.009],.016,steel)
 })

 rod([2.741,0,-.66],[2.741,.55,-.66],.042,steel)
 rod([2.741,.498,-.66],[2.741,.548,-.66],.236,ink)
 block(2.741,-.66,.45,.45)
 workshopFrame('locker',null,()=>{
// Cabinet backed directly against the outer face of the short front fence.
for(let x of [-7.131,-6.555]){
 box(x,.911,1.247,.562,1.759,.475,white);block(x,1.247,.562,.475)
 for(let [h,t] of [[.412,.733],[1.287,.968]]){
  box(x,h,1.498,.549,t,.026,0xe4e1d9)
  box(x+.177,h+.083,1.523,.103,.059,.027,ink)
  box(x+.197,h+.083,1.54,.021,.022,.009,steel)
 }
 for(let i of [-1,1])box(x+i*.226,.03,1.427,.045,.06,.049,ink)
}
rod([-6.436,1.793,1.25],[-6.436,2.256,1.25],.034,ink)
rod([-6.436,2.256,1.25],[-6.217,2.389,.957],.034,ink)
 })
}
