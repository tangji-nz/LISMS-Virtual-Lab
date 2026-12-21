// Visual reconstruction from LISMS panoramas 0059, 0061, 0062, 0066–0069.
// Dimensions are estimates in scene units. Equipment is illustrative only.
function buildCell(){
 const alloy=0xc4cace, graphite=0x202833, ivory=0xf6f4eb, amber=0xe96c23
 const sphere=new T.SphereGeometry(1,24,16)
 function round(p,r,c){batch(sphere,c,...p,r,r,r)}
 function link(a,b,r,c){
  rod(a,b,r,c);round(a,r,c);round(b,r,c)
 }
 function loom(points,r=.015,c=graphite){
  const curve=new T.CatmullRomCurve3(points.map(p=>new V(...p)))
  scene.add(new T.Mesh(new T.TubeGeometry(curve,28,r,8,false),new T.MeshLambertMaterial({color:c})))
 }
 function hub([x,y,z],r,l,c){
  rod([x,y,z-l],[x,y,z+l],r,c)
  for(const s of [-1,1]){
   const f=z+s*l
   rod([x,y,f],[x,y,f+s*.014],r*.81,c)
   for(let i=0;i<6;i++){
    const a=x+r*.67*Math.cos(i*Math.PI/3),b=y+r*.67*Math.sin(i*Math.PI/3)
    rod([a,b,f],[a,b,f+s*.017],.007,steel)
   }
  }
 }
 function plate(x,z,w,d){
  box(x,.023,z,w,.046,d,alloy)
  for(const i of [-1,1])for(const j of [-1,1])box(x+i*(w/2-.04),.053,z+j*(d/2-.04),.032,.019,.032,graphite)
  block(x,z,w,d);shadow(x,z,w+1,d+1)
 }
 // The ABB nearest the rack bends down towards the product carrier.
 function abb(x,z,rear){
  plate(x,z,.61,.65)
  const h=rear?.665:.638,angle=rear?.862:.643
  const c=Math.cos(angle),s=Math.sin(angle)
  const p=(a,y,d=0)=>[x+c*a-s*d,y,z+s*a+c*d]
  box(x,(h-.042)/2,z,.163,h-.042,.169,graphite)
  box(x,h-.021,z,.347,.042,.334,ink)
  if(!rear){
   installArm('ABB IRB 1300-11/0.9',abbModel,x,h,z,-angle)
   rod(p(.778,1.134),p(.819,1.058),.031,graphite)
   for(let side of [-1,1])box(...p(.819,1.025,side*.039),.018,.068,.014,graphite,-angle)
   loom([p(-.08,.765,-.112),p(.082,1.317,-.153),p(.285,1.562,-.112),p(.417,1.563,.009),p(.521,1.392,.028)],.014)
   loom([p(.49,1.4,.045),p(.71,1.303,.08),p(.811,1.077,.02)],.006,0xbd251d)
   for(let j=0;j<3;j++)loom([p(-.122,.718,.051),p(-.167,.34+j*.021,.103),p(-.027,.317,.144),p(-.085,.692,.078)],.009,alloy)
   const badge=plane(...p(.602,1.31,.072),.107,.042,brandABB,-angle)
   badge.rotation.z=-.69
   loom([p(.472,1.414,-.072),p(.617,1.312,-.082),p(.685,1.145,-.102),p(.781,1.138,-.018)],.005,0xc54229)
   loom([p(.65,1.281,.054),p(.643,1.052,.052),p(.813,1.066,.014)],.008,graphite)
   return
  }
  // Window robot is reconstructed from the visible silhouette, without assigning a model.
  const shoulder=p(0,1.178),elbow=p(.187,1.664),wrist=p(.544,1.922),tip=p(.644,1.996)
  rod(p(0,h),p(0,.751),.152,ivory)
  rod(p(0,.751),p(0,1.164),.128,ivory)
  link(shoulder,elbow,.087,ivory)
  box(x+.308,.721,z+.01,.377,.027,.312,white)
  box(x+.221,.611,z,.045,.218,.087,steel)
  for(let j=0;j<4;j++)box(x+.247+j*.055,.737,z,.018,.006,.121,j===2?0xb02c20:steel)
  for(const [a,y,r] of [[0,1.178,.13],[.187,1.664,.119]]){
   rod(p(a,y,-.139),p(a,y,.139),r,ivory)
   for(let d of [-1,1]){
    rod(p(a,y,d*.138),p(a,y,d*.149),r*.84,ivory)
    for(let j=0;j<6;j++){
     const u=a+r*.685*Math.cos(j*Math.PI/3),v=y+r*.685*Math.sin(j*Math.PI/3)
     rod(p(u,v,d*.149),p(u,v,d*.154),.006,steel)
    }
    link(p(.009,1.203,d*.105),p(.181,1.65,d*.105),.053,ivory)
   }
  }
  link(elbow,wrist,.088,ivory);rod(wrist,tip,.065,ivory)
  rod(tip,p(.669,2.014),.047,graphite)
  rod(p(.583,1.951),p(.597,1.961),.066,steel)
  rod(p(.65,2),p(.672,2.016),.032,steel)
  for(let a=0;a<6;a++){
   const t=a*Math.PI/3,u=.022*Math.sin(t),d=.022*Math.cos(t)
   rod(p(.666-.585*u,2.012+.811*u,d),p(.676-.585*u,2.019+.811*u,d),.004,ink)
  }
  const brand=plane(...p(.391,1.81,.102),.136,.055,brandABB,-angle)
  brand.rotation.z=.626
 }
 const brandABB=tex(256,96,a=>{a.fillStyle='#f5f4ed';a.fillRect(0,0,256,96);a.fillStyle='#c43423';a.font='900 86px Arial';a.fillText('ABB',30,80)})
 abb(-4.753,-4.233,false);abb(-4.335,-6.626,true)
 // Small dark service stand between the window and the raised ABB.
 block(-5.362,-7.308,.592,.63)
 for(let j of [-1,1])for(let i of [-1,1])box(-5.362+.262*j,.507,-7.308+.273*i,.031,.991,.031,graphite)
 for(let y of [.125,.627,.994])box(-5.362,y,-7.308,.595,.046,.638,graphite)
 box(-5.362,.797,-7.308,.509,.312,.477,ink)
 for(let i=0;i<5;i++)box(-5.54+i*.086,.81,-7.062,.043,.103,.019,i===2?orange:steel)
 box(-5.362,1.169,-7.399,.535,.313,.083,graphite)
 box(-5.362,1.169,-7.351,.47,.264,.017,0x37414a)
 loom([[-5.37,1.246,-7.415],[-5.591,1.382,-7.385],[-5.683,1.339,-7.172],[-5.571,1.014,-7.073]],.011,ink)
 // Low chassis and service cabinet underneath the return bend.
 for(let dx of [-1,1]){
  for(let h of [.115,.695])box(-3.65+dx*.488,h,-3.587,.047,.053,3.11,steel)
  for(let z of [-2.16,-3.67,-5.01])box(-3.65+dx*.488,.39,z,.047,.66,.055,steel)
 }
 for(let z of [-2.16,-3.67,-5.01])box(-3.65,.132,z,1.024,.054,.047,steel)
 rod([-3.645,.052,-5.69],[-3.645,.67,-5.69],.178,0xa83d22)
 for(let h of [.068,.59])rod([-3.645,h,-5.69],[-3.645,h+.045,-5.69],.208,steel)
 box(-3.645,.692,-5.69,.437,.047,.446,steel)
 block(-3.645,-5.69,.6,.66)
 // Rail-side service tray visible below the straight run in 0061.
 box(-3.081,.412,-3.944,.217,.038,2.65,steel)
 for(let i=0;i<16;i++){
  const z=-5.17+i*.158
  box(-3.083,.462,z,.165,.074,.145,graphite)
  box(-3.174,.462,z,.018,.041,.108,i%3===0?yellow:steel)
 }
 for(let i=0;i<5;i++)box(-3.087,.595,-5.124+i*.589,.04,.365,.038,steel)
 // Orange KR 10, carriage and linear rail alongside the conveyor.
 const kx=-2.44,kz=-4.995
 block(kx,-4.98,.49,1.83)
 for(const dx of [-.196,.196]){
  box(kx+dx,.084,-4.98,.084,.13,1.83,steel)
  box(kx+dx,.16,-4.98,.046,.024,1.83,graphite)
 }
 for(let j=0;j<11;j++)box(kx,.07,-5.83+j*.17,.34,.055,.125,ink)
 for(let i of [-1,1]){
  box(kx,.124,-4.98+i*.88,.49,.204,.075,graphite)
  box(kx+i*.19,.187,kz,.105,.114,.526,steel)
  for(let j=0;j<6;j++){
   const x=kx+i*.257,z=-5.69+.32*j
   box(x,.033,z,.103,.061,.139,graphite)
   rod([x,.06,z],[x,.078,z],.022,steel)
  }
 }
 for(let j=0;j<16;j++)box(kx+.299,.131,-5.59+j*.078,.093,.083,.067,graphite)
 box(kx,.239,kz,.57,.197,.63,amber);shadow(kx,kz,1.7,1.7)
 // Arm-local coordinates use reach along X, elevation above carriage and lateral offset.
 const baseH=.456,heading=Math.PI+.521
 const k=(x,h,d=0)=>[kx+Math.cos(heading)*x+Math.sin(heading)*d,baseH+h,kz-Math.sin(heading)*x+Math.cos(heading)*d]
 rod([kx,.337,kz],[kx,baseH,kz],.172,steel)
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5
  rod(k(.153*Math.cos(a),-.013,.153*Math.sin(a)),k(.153*Math.cos(a),.011,.153*Math.sin(a)),.01,graphite)
 }
 installArm('KUKA KR 10 R1100-2',kr10Model,kx,baseH,kz,heading)
 // Wrist coupler, jaws and leads share the same pose in every view.
 const tip=(l,d=0,v=0)=>k(.884+.846*l+.533*v,.831-.533*l+.846*v,d)
 rod(tip(-.01),tip(.014),.043,steel)
 rod(tip(.014),tip(.08),.028,graphite)
 rod(tip(.08,-.074),tip(.08,.074),.021,graphite)
 for(let s of [-1,1]){
  rod(tip(.082,s*.059),tip(.122,s*.064),.009,steel)
  rod(tip(.122,s*.064),tip(.156,s*.092),.007,graphite)
  rod(tip(.156,s*.092),tip(.157,s*.134),.008,graphite)
 }
 for(let j=0;j<3;j++)rod(tip(.017+j*.014),tip(.021+j*.014),.031,steel)
 loom([k(.299,.933,-.058),k(.353,.96,-.071),k(.394,.975,.004),k(.398,.949,.075),k(.378,.91,.112),k(.33,.773,.116),k(.01,.35,.138),k(-.074,.064,.081)],.006,alloy)
 loom([k(.362,.861,-.064),k(.474,.762,-.073),k(.621,.806,-.089),k(.78,.879,-.066),tip(.032,-.032)],.005,white)
 loom([tip(.012,.026),tip(.02,.078,-.02),tip(.097,.069,-.034),tip(.122,.064)],.006,graphite)
 rod([kx,.327,kz],[kx,.369,kz],.355,ink)
 for(let j=0;j<25;j++){
  const a=-.59+j*.133
  rod(k(.342*Math.cos(a),-.109,.342*Math.sin(a)),k(.342*Math.cos(a),-.057,.342*Math.sin(a)),.029,graphite)
 }
 for(let i=0;i<6;i++)box(kx+.151,.261,kz-.239+.09*i,.082,.058,.055,ink)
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
 const f=(x,y,z)=>[fx+x,1.138+y,fz+z]
 installArm('Franka Research 3',fr3Model,fx,1.138,fz,-1.539)
 loom([f(0,.06,-.063),f(-.191,.055,-.166),f(-.28,-.014,-.139),f(-.312,-.317,-.149)],.009)
 loom([f(.021,.061,-.055),f(.168,.028,-.079),f(.191,-.069,-.153),f(.062,-.13,-.135)],.006)
 for(let j=0;j<6;j++)box(fx-.57+j*.229,1.006,fz+.125,.039,.088,.023,graphite)
 box(fx-.737,1.017,-2.140,.36,.047,.08,teal)
 box(fx-.867,1.148,-2.140,.045,.44,.052,graphite)
 box(fx-.867,1.418,-2.140,.613,.39,.057,graphite,.24)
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
 rod([fx+1.012,0,-1.066],[fx+1.012,.55,-1.066],.047,steel)
 rod([fx+1.012,.498,-1.066],[fx+1.012,.574,-1.066],.275,ink)
 block(fx+1.012,-1.066,.5,.5)

 // Front glazing has blue kick panels. The side opening beside the lathe
 // is visible in 0067. The west and rear edges meet the building walls.
 const post=(x,z)=>{box(x,1.18,z,.058,2.36,.058,alloy);box(x,.046,z,.145,.089,.145,steel)}
 function panel(a,b,line,side,blueBase){
  const len=b-a,mid=(a+b)/2
  const span=(height,thick,width,color)=>box(side?line:mid,height,side?mid:line,side?width:len,thick,side?len:width,color)
  block(side?line:mid,side?mid:line,side?.062:len,side?len:.062)
  for(let h of [.09,.91,2.34])span(h,.053,.049,alloy)
  if(blueBase)span(.499,.78,.027,0x20386f)
  let low=blueBase?.938:.112
  const glass=new T.Mesh(new T.BoxGeometry(side?.012:len,2.313-low,side?len:.012),new T.MeshStandardMaterial({transparent:true,depthWrite:false,opacity:.115,color:0xbac3c7,roughness:.11,metalness:.68}))
  glass.position.set(side?line:mid,(2.313+low)/2,side?mid:line);scene.add(glass)
  const n=Math.ceil(len/1.44)
  for(let i=0;i<=n;i++)post(side?line:a+i*len/n,side?a+i*len/n:line)
 }
 panel(-7.45,-6.23,2.43,false,true)
 panel(-4.29,.2,2.43,false,true)
 panel(-7.91,-5.56,.2,true,false)
 panel(-3.84,2.43,.2,true,false)
 box(-5.26,2.34,2.43,1.96,.06,.062,alloy)
 box(.2,2.34,-4.7,.062,.06,1.72,alloy)
 box(-5.26,2.39,2.43,1.96,.04,.089,steel)
 // Static visual details only. The source images show upper and lower
 // yellow sections at the front and shorter uprights at the side.
 // Electronics at the outer face of the glass, adjacent to the side opening.
 box(.41,1.374,-2.61,.23,.791,1.34,graphite)
 box(.54,1.374,-2.61,.04,.713,1.25,0xd7af72)
 for(let i=0;i<6;i++){
  const z=-3.04+i*.16
  box(.581,1.5,z,.069,.194,.125,i%3===0?teal:steel)
  loom([[.604,1.405,z],[.64,1.29,z],[.627,1.17,z+.194]],.009,graphite)
 }
 // Collision covered by the workstation below.
 const badge=tex(384,96,a=>{a.fillStyle='#f6bc17';a.fillRect(0,0,384,96);a.fillStyle='#253449';a.font='900 90px Arial';a.fillText('SICK',80,81)})
 function sick(x,z,side,lo,hi,lit,split=false){
  function part(bottom,top){
   let h=top-bottom,y=(bottom+top)/2
   box(x,y,z,.074,h,.074,0xffbe0a)
   box(x+(side?0:-.03),y,z+(side?-.031:0),side?.076:.018,h,side?.018:.076,ink)
   for(let v of [bottom,top])box(x,v,z,.089,.046,.089,graphite)
   for(let a of [bottom+.056,top-.056])box(x+(side?0:.046),a,z+(side?.046:0),side?.11:.028,.041,side?.028:.11,steel)
   if(lit)rod([x,top+.023,z],[x,top+.055,z],.039,0x00ff93)
   if(h>.65)for(let d of [-1,1]){
    const decal=plane(x+(side?d*.038:0),top-.152,z+(side?0:d*.038),.182,.047,badge,side?d*Math.PI/2:d>0?0:Math.PI)
    decal.rotateZ(-Math.PI/2)
   }
  }
  if(split){part(.16,.842);part(1.04,hi)}else part(lo,hi)
  block(x,z,.09,.09)
 }
 for(const x of [-6.164,-4.356])sick(x,2.42,false,.16,2.09,true,true)
 for(const z of [-5.49,-3.91])sick(.202,z,true,.62,1.782,false)
 // Distinct yellow uprights at the assembly station.
 post(-2.67,-1.25);block(-2.67,-1.25,.07,.07)
 sick(-2.746,-1.25,true,.123,2.118,false)
 sick(-2.67,2.368,true,.12,2.118,true)
 // Open passage between the freestanding SICK column and front enclosure.
 workshopFrame('front',null,()=>{
 // Joint brackets and cable tray along the front header.
 for(let x of [-6.23,-4.29,-3.1675,-2.045,-.9225,.2]){
  for(let y of [.91,2.31]){
   box(x,y,1,.112,.095,.013,steel)
   for(let dx of [-.033,.033])box(x+dx,y,1.011,.014,.017,.008,ink)
  }
 }
 box(-3.04,2.392,.95,6.38,.024,.09,alloy)
 for(let i=0;i<86;i++)box(-6.196+i*.074,2.407,.95,.034,.046,.1,ink)
 box(-4.164,1.028,1.032,.171,.246,.13,yellow)
 for(let y of [.986,1.09])rod([-4.164,y,1.09],[-4.164,y,1.146],.04,y>1?blue:0xd12a23)

 })
 // Bilingual suspended wayfinding. The two faces are readable in either direction.
 function board(id,en,zh,x,z,w,angle=0,y=2.77){
  const h=.565,c=Math.cos(angle),s=Math.sin(angle)
  const map=localizedTexture(1536,Math.round(1536*h/w),(a,W,H,cn)=>{
   a.fillStyle='#102f43';a.fillRect(0,0,W,H);a.fillStyle='#008984';a.fillRect(0,0,H,H)
   a.fillStyle='#fff';a.textBaseline='middle';a.textAlign='center';a.font='bold '+H*.42+'px Arial';a.fillText(id,H/2,H*.53)
   a.textAlign='left';a.font='bold '+H*(cn?.385:.35)+'px "Microsoft YaHei",Arial,sans-serif';a.fillText(cn?zh:en,H*1.19,H*.525,W-H*1.35)

  })
  box(x,y,z,w+.027,h+.028,.072,ink,angle)
  for(const d of [-1,1]){
   plane(x+d*s*.038,y,z+d*c*.038,w,h,map,angle+(d<0?Math.PI:0))
   box(x+c*d*w*.38,(H+y)/2,z-s*d*w*.38,.019,H-y,.019,ink)
  }
 }
 board('01','Smart Manufacturing Cell','智能制造单元',-5.01,2.43,3.42)
 board('02','AI & Analytics','人工智能与数据分析',2.05,2.43,3.1)
 board('03','Workshop','加工车间',8.2,5.79,2.51,Math.PI)
 board('04','Lab Entrance','实验室入口',-4.28,9.62,2.76,Math.PI,2.94)
 board('05','DM Light Testbed','轻量化数字制造测试平台',-2.73,5.79,3.02,Math.PI)
 board('06','Collaborative Assembly','人机协作装配工位',-1.34,-2.63,2.2,0,3.087)
 sign(.24,2.325,-4.7,1.69,.183,'SMART MANUFACTURING CELL','#163346','#fff',Math.PI/2)
 board('07','Technician’s Office','技术员办公室',-5.896,8.015,3.078,Math.PI/2,2.91)
 board('08','Lab Storage','实验室储藏间',-7.363,3.402,1.948,Math.PI/2,2.765)
}











