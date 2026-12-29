// Secondary views of the cell: tray contents, training panel and service lines.
// Use the furniture transform for decals and batch all rigid, stationary pieces.
function instruments(){
 const {piece,top,commit}=photoBatch(toolAtlas,1024)
 const dark=0x25262a,grey=0x777f83,red=0xad261a,sand=0xbe915f
 const half=Math.PI/2,pi=Math.PI
 function openBin(x,y,z,w,h,d,c,lip=.39){
  box(x,y+.004,z,w,.008,d,c)
  for(let s of [-1,1]){
   box(x+s*(w/2-.004),y+.5*h,z,.008,h,d,c)
   box(x+s*w/2,y+h,z,.013,.009,d+.003,c)
  }
  box(x,y+h*.5,z+.5*d-.004,w,h,.008,c)
  box(x,y+.5*h*lip,z-.5*d+.004,w,h*lip,.008,c)
  box(x,y+h*lip,z-.5*d,w,.008,.016,c)
 }
 // 08, looking back towards the blue guard. The shallow trays face the aisle.
 const cx=2.34
 for(let [i,y] of [.112,.306,.513,.724,.912].entries()){
  box(cx,y,.847,.837,.018,.345,steel)
  box(cx,y-.011,.676,.869,.03,.018,grey)
  const n=i===4?3:i===2?4:5
  for(let j=0;j<n;j++){
   const w=.815/n,x=cx+(j-(n-1)*.5)*w,z=.85-(j===2&&i===2?.052:0),h=i===4?.114:.12
   if(i===3)continue
   openBin(x,y+.009,z,w-.015,h,.309,yellow)
   const c=[white,steel,dark,red,0xc4cbce][(i*4+j)%5]
   if(i===4){
    box(x,y+.046,z,w-.044,.064,.26,dark)
    top(['caseRed','cable','bin'][j],x,y+.079,z,w-.046,.251,pi)
   }else if(i===2&&j===1){
    box(x,y+.044,z,.153,.059,.24,ink)
    top('clamp',x,y+.075,z,.15,.23,pi)
    for(let r of [-1,1])rod([x+.036*r,y+.087,z],[x+.036*r,y+.087,z-.093],.023,steel)
   }else if(j%3===0){
    for(let a=0;a<4;a++)rod([x-.059,y+.046,z+.094-.064*a],[x+.059,y+.046,z+.094-.064*a],.028,c)
   }else{
    box(x,y+.037,z,w-.052,.048,.227,c)
    for(let t=0;t<4;t++)box(x,y+.064,z+.09-t*.062,w-.061,.009,.024,t%2?steel:ink)
   }
  }
 }
 for(let x of [1.916,2.764])for(let z of [.676,1.016]){
  box(x,.523,z,.023,.89,.024,steel)
  if(z<.7)for(let n=0;n<22;n++)box(x,.105+n*.039,z-.013,.009,.021,.003,grey)
  rod([x-.024,.042,z],[x+.024,.042,z],.041,ink)
  rod([x,.06,z],[x,.117,z],.016,steel)
 }
 block(cx,.846,.875,.383);shadow(cx,.858,1.063,.665)
 box(cx,.816,.846,.794,.145,.308,0x806449)
 for(let j=0;j<8;j++)box(2.06+j*.077,.817,.69,.061,.062,.012,(j+Math.floor(j/4))%2?white:ink)
 box(2.368,1.052,.809,.457,.024,.146,dark,-.038)
 top('case2',2.368,1.065,.809,.446,.142,pi-.038)
 box(2.205,1.093,.904,.499,.052,.132,red,-.044)
 top('socket',2.205,1.12,.904,.472,.114,pi-.044)
 for(let s of [-1,1])box(2.205,1.128,.904+s*.061,.493,.014,.009,red,-.044)
 box(2.625,1.083,.813,.358,.069,.225,ink,.098)
 top('case',2.625,1.119,.813,.35,.219,pi+.098)
 box(2.611,1.08,.701,.132,.017,.069,ink,.098)
 box(2.531,1.097,.708,.044,.031,.033,orange,.098)
 for(let j=0;j<3;j++)wire(j===2?red:ink,.003,[2.37+j*.072,1.042,.825],[2.317+j*.084,.989,.752],[2.283+j*.099,.928,.668],[2.206+j*.108,.754,.638],[2.191+j*.105,.616,.747])

 // Nested non-slip yellow steps at the rack end, 01 and 07.
 const X=-1.504,Z=.823
 for(let j=0;j<3;j++){
  const y=.006+.129*j,w=.416-j*.011
  box(X,y+.078,Z,w,.156,w,yellow)
  box(X,y+.009,Z,w+.023,.017,w+.021,0xffbf0c)
  for(let f of [-1,1]){
   box(X+w*.502*f,y+.071,Z,.006,.024,.176,dark)
   box(X,y+.071,Z+w*.502*f,.176,.024,.006,dark)
  }
 }
 for(let i=-2;i<=2;i++)box(X+.052*i,.423,Z+.065*i,.418-.176*Math.abs(i),.008,.024,dark,.68)
 block(X,Z,.45,.45);shadow(X,Z,.77,.72)
 // Green storage tub and the instrument below the sloping window brace.
 box(-1.647,.204,-5.662,.344,.121,.317,ink)
 openBin(-1.645,.268,-5.662,.311,.161,.303,0x086250,.99)
 piece('cover',-1.645,.342,-5.508,.291,.141)
 box(-1.672,.422,-5.629,.093,.023,.21,white,.22)
 box(-1.637,.404,-5.714,.144,.03,.088,sand,.36)
 box(-1.645,.073,-5.66,.368,.146,.322,dark)
 block(-1.645,-5.661,.365,.331)
 piece('base',-.632,.218,-5.392,.405,.382)
 for(let s of [-1,1])box(-.627+.206*s,.216,-5.399,.014,.356,.016,orange)
 for(let j=0;j<9;j++)box(-.737+.027*j,.443,-5.547,.009,.002,.123,ink)
 box(-.626,.21,-5.389,.193,.006,.005,0x207952)

 // 09, 10 and 12. A single HMI with relays and a real wiring side.
 box(3.674,1.344,-1.511,.066,.503,1.032,sand)
 piece('trainer',3.708,1.344,-1.511,1.02,.478,half)
 for(let s of [-1,1]){
  box(3.676,1.344+s*.254,-1.511,.095,.026,1.099,steel)
  box(3.68,1.349,-1.511+s*.532,.068,.542,.027,steel)
 }
 // Bezel, two relay banks, pushbuttons, and patch cords.
 for(let j=0;j<2;j++){
  box(3.714,1.344,-1.55+(j-.5)*.381,.023,.369,.011,dark)
  box(3.714,1.344+(j-.5)*.357,-1.55,.023,.013,.39,dark)
  for(let k=0;k<6;k++){
   let z=(j===0?-1.051:-1.759)-.043*k
   box(3.728,1.532,z,.033,.048,.018,k<5?red:yellow)
   rod([3.709,1.476,z],[3.717,1.476,z],.007,k===4?'led':dark)
  }
 }
 for(let j=0;j<3;j++){
  const z=-1.822-j*.053
  rod([3.706,1.232,z],[3.728,1.232,z],.018,ink)
  rod([3.724,1.232,z],[3.737,1.232,z],.014,[red,blue,yellow][j])
 }
 // Adjacent enclosure raised off a white interface box.
 box(3.989,.823,-2.179,.422,.139,.542,0xe5e4db)
 box(3.981,.899,-2.179,.464,.02,.582,white)
 piece('connect',4.202,.822,-2.178,.532,.121,half)
 box(3.911,.924,-2.18,.214,.03,.297,dark)
 box(3.91,1.066,-2.18,.044,.3,.051,steel)
 box(3.93,1.197,-2.18,.056,.387,.641,ink,.027)
 box(3.958,1.197,-2.181,.009,.36,.611,0x222326,.027)
 box(4.121,.922,-2.12,.156,.024,.412,dark)
 top('laptop',4.121,.935,-2.12,.397,.144,half)
 box(4.079,.926,-2.41,.091,.036,.064,dark)
 box(3.955,.778,-2.696,.193,.047,.279,dark,-.067)
 top('switch',3.955,.803,-2.695,.27,.189,half-.067)
 rod([4.013,.802,-2.771],[4.026,.853,-2.773],.014,dark)
 rod([4.026,.848,-2.773],[4.026,.88,-2.773],.027,ink)
 box(4.199,.759,-2.646,.228,.013,.268,white,.124)
 top('workpaper',4.199,.767,-2.646,.241,.208,half+.124)
 box(4.245,.801,-2.85,.118,.092,.156,white)
 for(let k=0;k<3;k++)rod([4.242,.847,-2.898+k*.048],[4.242,.859,-2.898+k*.048],.017,[ink,teal,red][k])
 // Laptop on green cases, operator manual and a partly opened filament carton.
 box(3.854,.81,-.997,.277,.118,.338,0x086250)
 box(3.865,.876,-.997,.286,.019,.352,dark)
 box(3.743,.979,-.997,.031,.207,.347,dark)
 box(3.762,.982,-.997,.008,.177,.316,0x373738)
 top('laptop',3.899,.887,-.997,.335,.178,half)
 box(4.176,.762,-.941,.277,.018,.188,white,-.051)
 top('book',4.176,.773,-.941,.182,.271,half-.051)
 for(let k=0;k<16;k++)box(4.061+.015*k,.773,-.847-.0008*k,.004,.006,.017,dark)
 openBin(4.13,.754,-1.263,.289,.204,.265,sand,.98)
 box(4.076,.967,-1.112,.218,.009,.046,sand)
 box(4.249,.976,-1.264,.015,.103,.236,sand)
 for(let x of [4.104,4.173])rod([x-.006,.875,-1.264],[x+.006,.875,-1.264],.108,ink)
 rod([4.101,.875,-1.264],[4.173,.875,-1.264],.09,blue)
 piece('stack',4.348,.074,-1.176,.393,.114,half)
 piece('binTray',4.348,.257,-1.176,.401,.14,half)
 box(3.923,.841,-1.636,.184,.171,.267,dark)
 piece('leads',4.017,.841,-1.636,.257,.166,half)
 for(let j=0;j<4;j++){
  const z=-1.534-j*.065
  wire(red,.005,[3.99,.925,z],[4.045,.885,z],[4.054,.816,z-.01],[4.08,.774,z-.05],[4.014,.766,z-.167],[3.956,.773,z-.099],[3.93,.813,z-.019])
  const c=j===2?blue:j===1?white:dark
  const port=-1.983-.045*j,edge=-1.935-.059*j
  const plug=socket([4.201,.825,port],[1,0,0],.01)
  wire(c,.004,plug,[4.32,.787,port],[4.369,.757,edge],[4.438,.757,edge+.001],[4.466,.75,edge],[4.483,.698,edge],[4.483,.548,edge-.031],[4.373,.234,edge-.105],[4.143,.129,edge-.126],[3.995,.185,port])
 }
 // Tie the sagging bundle into a rail under the bench, clear of the chairs.
 box(3.962,.187,-2.053,.065,.098,.367,dark)
 for(let z of [-1.911,-2.197])box(3.961,.471,z,.024,.517,.027,grey)
 for(let j=0;j<2;j++){
  const dz=j*.024
  wire(j?white:ink,.0045,[4.008,.793,-1.591-dz],[4.079,.763,-1.572-dz],[4.175,.757,-1.505-dz],
    [4.247,.758,-1.52-dz],[4.345,.757,-1.613-dz],[4.338,.757,-1.753-dz],[4.237,.758,-1.844-dz],[4.111,.757,-1.837-dz],[4.02,.821,-1.778-dz])
 }
 for(let j=0;j<6;j++){
  let z=[-1.128,-1.215,-1.264,-1.298,-1.762,-1.816][j]
  const out=-1.533-.043*j,y=[1.269,1.344,1.271,1.198,1.157,1.177][j]
  rod([3.709,y,z],[3.737,y,z],.01,steel)
  wire(j===4?blue:ink,.0035,[3.736,y,z],[3.764,1.148-.015*j,z+.012],
   [3.776,1.022-.013*j,(z+out)*.5],[3.815,.946,out],[3.91,.927,out])
  rod([3.91,.923,out],[3.91,.943,out],.009,j%2?ink:red)
 }
 // Training panel / cell side. Wire bundles hang on the frame back.
 box(3.539,1.34,-1.632,.052,.494,.791,grey)
 piece('back',3.511,1.351,-1.629,.766,.448,-half)
 box(3.485,1.383,-1.789,.085,.243,.176,0x555456)
 for(let j=0;j<8;j++)box(3.441,1.308+j*.019,-1.805,.006,.006,.119,ink)
 box(3.477,.148,-1.575,.078,.104,1.024,dark)
 for(let k=0;k<8;k++){
  const z=-1.982+k*.094
  rod([3.514,1.548,z],[3.514,1.594,z],.009,dark)
  wire([ink,white,dark,0x8b8578,teal,red,ink,dark][k],.0042,[3.514,1.587,z],[3.449,1.61,z+.052],[3.399,1.486,z+.088],[3.425,.885+.054*k,z-.131],[3.503,.724,z-.088],[3.487,.573,z-.083],[3.46,.362,z+.054],[3.429,.22,z+.041],[3.48,.187,z+.032])
 }
 for(let j=0;j<3;j++)wire(j===2?white:ink,.007,...Array.from({length:28},(_,k)=>[3.408+.012*Math.cos(k*.24),1.384+.204*Math.sin(k*.25),-1.901+j*.018+.093*Math.cos(k*.25)]))
 // Air service with shutoff and filter bowl, by the white column.
 box(3.573,1.515,-3.137,.126,3.026,.166,white)
 rod([3.488,1.25,-3.153],[3.488,3.012,-3.153],.014,steel)
 for(let y of [1.411,1.449,1.568,1.594,2.279])rod([3.488,y,-3.153],[3.488,y+.019,-3.153],.023,grey)
 rod([3.487,1.512,-3.152],[3.43,1.512,-3.213],.014,red)
 box(3.436,1.514,-3.245,.029,.024,.117,red)
 box(3.482,1.245,-3.121,.074,.089,.13,white)
 rod([3.485,1.074,-3.109],[3.485,1.23,-3.109],.034,steel)
 rod([3.482,1.263,-3.145],[3.404,1.263,-3.145],.039,ink)
 rod([3.403,1.263,-3.145],[3.402,1.263,-3.145],.033,white)
 wire(ink,.005,[3.475,1.281,-3.192],[3.266,1.253,-3.288],[3.329,1.488,-3.429],[3.42,1.401,-3.322],[3.51,1.237,-3.15])

 // 05. Detail behind the glass of the technician's office. Maintain a path
 // through the existing leaf and keep all parts on the lab side of the bench.
 for(let z of [4.66,5.058]){
  box(-.414,1.187,z,.084,2.355,.064,dark)
  box(-.374,.083,z,.028,.156,.074,steel)
 }
 box(-.347,1.019,5.045,.049,.165,.042,steel)
 rod([-.323,1.049,5.049],[-.323,1.049,5.223],.011,steel)
 bench(-.842,4.209,.581,1.136,true,.721)
 box(-1.123,.691,4.15,.035,.061,.956,'timber')
 // A screen and the layers of prototype components on the near desk.
 box(-1.207,.76,3.713,.259,.028,.231,ink)
 box(-1.223,.946,3.7,.046,.323,.043,grey)
 box(-1.206,1.068,3.729,.552,.341,.032,dark,-.495)
 box(-1.216,1.069,3.748,.534,.309,.008,0x34363b,-.495)
 for(let j=0;j<3;j++){
  const z=4.113+.218*j
  openBin(-.773,.723,z,.383,.119,.199,j===0?steel:0x959493,.89)
  box(-.774,.779,z,.35,.07,.178,0x80756a)
  top(j===1?'office':'electronics',-.774,.816,z,.165,.337,half)
 }
 for(let j=0;j<5;j++){
  const z=3.787+.054*j
  rod([-.851,.725,z],[-.851,.838,z],.024,white)
  rod([-.851,.838,z],[-.851,.857,z],.019,j%2?red:teal)
 }
 for(let s of [1,-1]){
  let x=-1.213+s*.083
  for(let y of [.729,.857])rod([x,y,4.298],[x,y+.008,4.298],.076,ink)
  rod([x,.734,4.298],[x,.864,4.298],.056,s>0?grey:ink)
 }
 for(let j=0;j<4;j++){
  let x=-1.666-j*.236,y=.744,z=4.756
  box(x,y+.04,z,.206,.078,.171,grey)
  top('office',x,y+.08,z,.171,.201,j%2?half:-half)
 }
 for(let j=0;j<3;j++){
  const v=-2.599-j*.301
  box(v,.843,4.231,.237,.214,.161,0x809999)
  box(v,.95,4.231,.24,.009,.182,steel)
  piece('electronics',v+.12,.843,4.231,.143,.13,half)
 }
 // A rear monitor bank seen through the glass, and the low waste bin.
 box(-3.454,.95,4.271,.041,.449,.055,steel)
 for(let z of [4.079,4.547]){
  box(-3.429,1.182,z,.052,.321,.465,ink)
  box(-3.394,1.161,z,.026,.218,.302,dark)
  box(-3.376,1.193,z,.008,.062,.082,0x555456)
 }
 rod([-.805,0,4.986],[-.805,.403,4.986],.175,grey)
 rod([-.805,.403,4.986],[-.805,.421,4.986],.192,dark)
 block(-.805,4.986,.358,.358)
 for(let x of [-1.232,-2.742,-3.921])for(let z of [4.318,5.95]){
  box(x,2.677,z,.6,.061,.58,white)
  box(x,2.643,z,.565,.014,.549,'light')
 }
 // Sensor stand and documents at the AI desks.
 box(6.114,.771,-3.449,.279,.038,.221,0xeeebe3,-.08)
 top('workpaper',6.114,.792,-3.449,.218,.27,-half-.08)
 // Lidded parts case standing on its neighbour at the end of the tool chest.
 box(7.144,1.067,-5.654,.374,.14,.339,0xb4b5af)
 box(7.144,1.143,-5.654,.383,.017,.343,white)
 for(let j=0;j<2;j++)box(7.04+j*.206,1.104,-5.482,.069,.045,.007,grey)
 box(6.59,1.121,-5.624,.611,.021,.28,ink)
 top('socket',6.59,1.134,-5.624,.583,.23)
 // Remove the bare gap between monitor stands with the actual desk instruments.
 openBin(6.813,.753,.202,.271,.229,.339,0x086250,.92)
 box(6.789,1.031,.185,.057,.29,.219,dark,.13)
 box(6.78,1.069,.181,.114,.038,.072,steel,.13)
 box(6.022,.781,-.064,.173,.037,.243,ink,.07)
 for(let j=0;j<7;j++)box(6.022,.801,-.17+j*.031,.06,.005,.024,j===3?blue:grey,.07)
 wire(white,.003,[6.098,.807,.006],[6.049,.821,.088],[6.171,.795,.173],[6.267,.777,.155],[6.328,.753,-.123],[6.41,.831,-.188])
 box(7.61,.843,.685,.212,.182,.209,0xe0dedb)
 box(7.721,.829,.689,.011,.104,.137,grey)
 for(let j=0;j<7;j++)box(7.728,.791+.013*j,.691,.003,.006,.1,ink)
 rod([7.726,.888,.698],[7.741,.888,.698],.038,ink)
 box(7.034,1.021,.815,.164,.535,.268,0x36363a)
 piece('back',7.118,1.018,.815,.25,.427,half)
 for(let j=0;j<4;j++)wire(j===1?white:dark,.0036,[7.132,1.11,.731+j*.044],[7.53,.834,.761+j*.037],[7.376,.763,.486+j*.033],[7.284,.775,.408+j*.03],[7.206,.993,.338])
 commit()
}
