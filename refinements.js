// Small face rectifications share one atlas. These are local surfaces on
// individual objects, so desks, tools and shelves still have real parallax.
function photoBatch(source,size){
 const texels=[],points=[]
 function piece(id,x,y,z,w,h,a=0,flat=false,crop=[0,0,1,1]){
  const [X,Y,W,H]=source.uv[id],[l,t,r,b]=crop
  for(let j of [0,3,1,1,3,2]){
   let u=j===1||j===2,v=j>=2,dx=(u?.5:-.5)*w,dy=(v?-.5:.5)*h
   points.push(x+Math.cos(a)*dx-(flat?Math.sin(a)*dy:0),y+(flat?0:dy),z-Math.sin(a)*dx-(flat?Math.cos(a)*dy:0))
   texels.push((X+1+(u?r:l)*(W-2))/size,1-(Y+1+(v?b:t)*(H-2))/size)
  }
 }
 const top=(id,x,y,z,w,d,a=0)=>piece(id,x,y,z,w,d,a,true)
 function commit(){
  const atlas=new T.TextureLoader().load(source.url)
   atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=8
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(points,3))
   g.setAttribute('uv',new T.Float32BufferAttribute(texels,2))
   g.computeVertexNormals()
   const surfaces=new T.Mesh(g,new T.MeshBasicMaterial({map:atlas,color:0xf6f4f1}))
   surfaces.name='Photo reference details'
   scene.add(surfaces)
 }
 return {piece,top,points,commit}
}
function evidence(){
 const {piece,top,points,commit}=photoBatch(microAtlas,2048)
 const graphite=0x25262a,light=0xc4cbce,steel2=0x777f83,smoke=0x413e40
 const half=Math.PI/2,pi=Math.PI
 function pail(x,y,z,w,h,d,c){
  box(x,y+.006,z,w,.012,d,c)
  for(let f of [-1,1]){
   box(x+f*(w*.5-.005),y+h*.5,z,.01,h,d,c)
   box(x,y+h*.5,z+f*(d*.5-.006),w,h,.011,c)
   box(x+.5*w*f,y+h,z,.016,.019,d+.02,c)
   box(x,y+h,z+.5*d*f,w,.019,.019,c)
  }
 }
 function tape(x,y,z,c){
  rod([x,y,z],[x,y+.034,z],.04,c)
  rod([x,y+.034,z],[x,y+.035,z],.03,0xe5d7b8)
  rod([x,y+.035,z],[x,y+.036,z],.025,0x504337)
 }
 // Lowered shades are translucent over the north windows, except the open
 // bay behind the second ABB. Use the unoccluded strip alongside the mill.
 for(let [x,w,dim] of [[1.406,.776,true],[3.114,1.022,true],[5.426,1.19,false],[7.974,.467,true],[9.768,.383,true]]){
  piece('screenShade',x,1.532,-6.125,w,2.676,0,false,dim?[.12,.21,.88,1]:[0,0,1,1])
  box(x,.165,-6.107,w,.029,.032,steel)
 }
 // Roll-up blind bottom bars, wall services and two taps.
 for(let z of [-1.861,-2.402]){
  let x=-1.884
  rod([x,H,z],[x,1.685,z],.012,steel)
  rod([x,1.727,z],[x+.04,1.727,z],.026,0x767d7c)
  box(x+.043,1.727,z-.051,.017,.018,.142,0x9a2720)
  for(let h of [1.79,2.47,2.805])box(x-.022,h,z,.066,.022,.044,light)
 }
 for(let z of [-3.88,-3.588,-3.227,-2.918,-2.576,-2.196,-1.754]){
  box(-1.893,.333,z,.044,.093,.156,0xf6ede4)
  for(let s of [-1,1])box(-1.867,.333,z+s*.031,.008,.032,.017,smoke)
 }
 box(-1.896,1.695,.631,.081,.241,.132,light)
 piece('switches',-1.852,1.695,.631,.118,.211,half)
 box(-1.9,1.258,.62,.063,.143,.078,white)
 box(-1.855,1.258,.62,.035,.052,.034,light)
 wire(0x976a41,.003,[-1.914,1.965,.895],[-1.895,1.118,.804],[-1.885,.659,.51],[-1.686,.359,.033],[-1.52,.204,-.531])
 workshopFrame('racks',points,()=>{
  // PC rack trays and power switch, from 01 and 06.
  const X=-6.323,Z=-1.317
  piece('tower',X+.357,.468,Z,.542,.458,half)
  box(X-.206,1.211,Z,.133,.107,.49,graphite)
  piece('basePC',X-.135,1.214,Z,.47,.094,half)
  box(X,1.142,Z,.695,.021,.541,graphite)
  top('deck',X,1.154,Z,.476,.47,half)
  for(let j=0;j<4;j++){
   const z=Z-.15+j*.088
   wire(j===1?0x686871:graphite,.005,[X+.207,1.604,z],[X+.179,1.344,z-.023],[X-.085,1.24,z+.055],[X-.147,1.186,z+.093],[X-.244,.912,z],[X-.28,.622,z-.019])
   box(X-.133,1.214,z,.029,.017,.036,j===2?0x508cb5:0x323638)
  }
  for(let h of [.225,.935]){
   box(X+.29,h+.183,-2.369,.03,.016,.128,0xe6ece9)
   for(let i=0;i<3;i++)box(X+.308,h+.184,-2.336-.032*i,.005,.006,.019,0xa5a6a1)
   for(let j of [-1,1])box(X-.153,h+.212,-2.197+j*.216,.231,.009,.014,steel)
  }
 })
 // Transmission motor, raised yellow line stop, cable gland and M12 connectors.
 for(let z of [-4.22,-3.98,-2.94,-2.387,-1.46]){
  box(-1.781,.451,z,.061,.073,.073,steel2)
  for(let f of [-1,1])rod([-1.745,.47,z+.019*f],[-1.732,.47,z+.019*f],.006,graphite)
  wire(0x39393b,.005,[-1.782,.447,z],[-1.801,.385,z-.043],[-1.749,.36,z-.08],[-1.704,.389,z-.166])
 }
 // Instrument cases and hose harness behind the diagonal brace.
 for(let j=0;j<4;j++){
  let x=-.208+.089*j
  rod([x,.561,-5.529],[x,.562,-5.473],.022,0x757d82)
  rod([x,.551,-5.502],[x,.541,-5.45],.013,orange)
  wire(ink,.006,[x,.55,-5.46],[x,.475,-5.443],[x+.022,.364,-5.413],[x+.023,.286,-5.454])
 }
 for(let y of [.307,.37,.459,.614,.785,.852])box(-.049,y,-5.473,.394,.011,.059,graphite)
 for(let x of [-.163,-.054,.059])box(x,.683,-5.478,.085,.116,.055,0x1a2026)
 wire(white,.008,[-.239,.755,-5.492],[-.23,1.054,-5.551],[-.116,1.118,-5.575],[.123,.999,-5.612],[.209,.788,-5.584])
 // Windowside machine. A second upper control panel covers the blank shell.
 workshopFrame('compact',points,()=>{
  piece('housetop',1.15,1.692,-6.331,1.01,.293)
  piece('cutter',1.15,1.171,-6.327,.871,.549)
  piece('panelPC',1.15,2.083,-6.887,.501,.309)
  for(let j of [-1,1]){
   box(1.15+j*.56,.435,-6.41,.04,.394,.04,0x98362a)
   box(1.15+j*.49,.209,-6.942,.075,.041,1.02,0x783a26)
   box(1.15+j*.533,.019,-6.35,.106,.035,.121,graphite)
  }
  box(1.15,.243,-6.896,1.058,.05,.919,'timber')
  box(1.417,.375,-6.68,.394,.213,.371,0x365389)
  box(1.415,.489,-6.669,.41,.024,.387,0x4968a5)
  box(.975,.403,-6.67,.438,.279,.297,0xa68f68)
  box(1.559,.822,-6.31,.202,.102,.033,0x91251e)
  rod([1.59,.817,-6.299],[1.59,.817,-6.267],.021,0x323337)
  rod([1.543,.817,-6.299],[1.543,.817,-6.255],.021,yellow)
  wire(graphite,.007,[1.104,2.048,-6.96],[1.22,1.861,-6.859],[1.664,1.81,-6.936],[1.713,1.023,-7.099],[1.663,.127,-7.012])
 })
 for(let j=0;j<2;j++){
  const x=4.112,z=-5.06-j*.276
  box(x,.985,z,.227,.495,.219,graphite)
  for(let h of [.877,1.093]){
   rod([x,h,z+.085],[x,h,z+.127],.087,0x37363a)
   rod([x,h,z+.128],[x,h,z+.135],.066,0x151418)
  }
  box(x,.39,z,.079,.734,.089,steel2);box(x,.026,z,.302,.045,.262,ink)
 }
 // Dense work surfaces are separate from chair positions and walking bounds.
 // The rear AI island, bench meters and the open lead carton (09 & 10).
 // Dual screens share one pedestal. The keyboard and slack leads leave
 // the front strip of the desk clear and the cable pack sits to the left.
 for(let j of [0,1]){
  const z=-4.117+j*.657
  box(6.568,1.086,z,.045,.377,.65,0x141519)
  box(6.541,1.086,z,.012,.349,.631,0x232226)
  box(6.641,1.051,z,.123,.084,.068,steel)
  wire(graphite,.006,[6.59,1.073,z],[6.624,.961,z-.069],[6.564,.779,z+.122],[6.423,.752,z+.149],[6.373,.757,z+.193])
 }
 box(6.714,.902,-3.783,.054,.306,.055,steel)
 box(6.714,1.051,-3.783,.045,.04,.746,steel)
 box(6.642,.768,-3.79,.335,.038,.48,steel)
 box(6.357,.774,-3.719,.173,.038,.459,0x232428)
 top('blackkey',6.357,.795,-3.719,.445,.16,-half)
 box(6.401,.772,-3.238,.094,.042,.061,ink)
 wire(graphite,.005,[6.411,.779,-3.751],[6.516,.781,-3.695],[6.439,.755,-3.582],[6.214,.755,-3.612],[6.161,.755,-3.784],[6.223,.755,-4.131],[6.147,.757,-4.273],[6.043,.756,-4.269])
 box(6.457,.869,-4.649,.414,.227,.366,0xc79861)
 box(6.436,.986,-4.65,.361,.016,.332,steel)
 box(6.353,.904,-4.463,.088,.047,.01,white)
 for(let z of [-4.78,-4.54]){
  box(6.425,1.058,z,.047,.138,.027,ink)
  box(6.44,1.124,z,.223,.017,.044,ink)
 }
 box(6.435,1.136,-4.66,.072,.037,.311,graphite)
 pail(6.089,.751,-4.53,.289,.163,.376,0xb58654)
 top('parts',6.089,.885,-4.53,.363,.268,half)
 box(6.089,.87,-4.531,.273,.026,.355,0x947351)
 for(let x of [6.064,6.113,6.154]){
  wire(x<6.1?0xa6291a:ink,.006,...Array.from({length:22},(_,j)=>[x+.046*Math.sin(j*.63),.908+.027*Math.cos(j*.63),-4.552+.112*Math.cos(j*.63)]))
 }
 tape(6.436,.995,-4.739,teal)
 box(6.02,.933,-4.646,.065,.029,.095,orange)
 for(let x of [6.546,7.258]){
  for(let j=0;j<4;j++)wire(j%2?graphite:0x454343,.0036,
   [x+.093,1.111,-3.435],[x+.121,.767,-3.325],[x+.24,.765,-3.264+j*.027],[x+.213,.756,-3.11],[x+.21,.634,-3.077],[x+.14,.214,-3.165],[x+.095,.081,-3.231])
 }
 box(7.212,.868,-3.32,.416,.201,.32,0xb7b9af)
 box(7.202,.958,-3.327,.395,.045,.333,0xc5c2b8)
 piece('basePC',7.214,.868,-3.154,.337,.075)
 for(let x of [7.078,7.353])rod([x,.825,-3.165],[x,.825,-3.127],.015,0x383b40)
 for(let x of [7.66,7.756])for(let z of [-3.19,-3.387])tape(x,.751,z,white)
 for(let j=0;j<7;j++){
  const a=.55*j
  wire(j%3?0xe9521b:0xd24414,.008,...Array.from({length:33},(_,k)=>[6.53+.165*Math.sin(k*.33+a),.746+.079*Math.cos(k*.33+a)+j*.017,-2.737+.097*Math.cos(k*.33)]))
 }
 // Test equipment, laptop and drawer cabinet along the side wall.
 box(9.875,.174,-1.033,1.022,.046,1.802,'timber')
 box(9.866,.321,-1.388,.416,.249,.482,0xaf784e)
 box(9.86,.445,-1.388,.053,.012,.48,0xd09a68)
 box(9.871,.764,-1.244,.317,.029,.537,0x525456)
 top('blackkey',9.876,.782,-1.244,.506,.265,-half)
 for(let z of [-1.322,-1.595,-.981])wire(graphite,.004,[10.013,1.079,z],[10.091,.793,z-.034],[10.127,.749,z-.113],[10.301,.737,z+.206],[10.367,.689,z+.221],[10.331,.347,z+.246])
 for(let j=0;j<5;j++)box(9.715,.766+j*.011,-.281,.337,.01,.272,j%2?0xeae2d6:0x847a68,j*.062)
 pail(9.982,.753,-.118,.324,.154,.214,0x835b37)
 // Work trolley, keyboard, open trays and training controller.
 for(let x of [5.936,7.74]){
  wire(0x383438,.016,[x,.838,-1.01],[x-.058,.912,-1.003],[x-.059,.923,-.816],[x-.053,.903,-.53],[x,.811,-.512])
 }
 box(6.07,.593,-.793,.061,.642,.49,0xa62526)
 piece('trolleyBox',6.036,.526,-.793,.483,.354,-half)
 box(7.319,.977,-.819,.44,.243,.315,0xc6935a)
 piece('labelBox',7.321,.967,-.977,.391,.212,pi)
 box(7.316,1.118,-.816,.442,.031,.312,graphite)
 top('keypad',7.316,1.135,-.814,.436,.243,pi)
 box(7.448,1.217,-.59,.203,.452,.176,0x232425)
 box(7.42,1.206,-.677,.157,.4,.013,0x48484b)
 for(let x of [6.827,6.992]){
  box(x,.835,-.836,.148,.011,.213,0xddd6ce,-.186)
  top('note',x,.844,-.836,.145,.206,-.186)
 }
 box(6.529,.861,-.932,.123,.06,.067,smoke)
 wire(0x35373b,.004,[6.543,.863,-.917],[6.872,.85,-.942],[7.114,.845,-.849],[7.177,1.068,-.736],[7.165,1.128,-.788])
 for(let i=0;i<5;i++)box(6.155+i*.038,.931,-.954,.031,.19,.171,[white,teal,ink,white,0xd4cdc1][i])
 // Mobile robot controller and hanging service loop beside the second island.
 for(let a of [-1,1])for(let b of [-1,1])rod([8.335+a*.263,.074,-.091+.233*b],[8.335+a*.263,.018,-.091+.233*b],.037,graphite)
 box(8.603,.961,.107,.044,.047,.645,steel)
 box(8.717,.942,.332,.294,.026,.291,graphite)
 box(8.833,1.046,.332,.029,.242,.291,graphite)
 piece('panelPC',8.851,1.046,.332,.251,.174,half)
 wire(graphite,.008,[8.601,.912,.29],[8.653,.583,.386],[8.565,.373,.43],[8.454,.295,.349],[8.455,.337,.206])
 for(let x of [6.408,7.156])for(let z of [.064,1.016]){
  const s=x<6.8?-1:1
  wire(graphite,.004,[x,.996,z],[x,.775,z+.038],[x+s*.268,.759,z+.117],[x+s*.228,.774,z+.254],[x+s*.197,.779,z+.272])
  box(x+s*.243,.762,z+.263,.172,.015,.271,0x302b28)
  top('blackkey',x+s*.243,.771,z+.263,.255,.148,half*s)
  tape(x+s*.319,.756,z-.224,jitter(x,z)>.5?0xc8b59d:0x74727b)
 }
 function jitter(x,z){return .5+.5*Math.sin((x-z)*5)}
 // Recessed shelves beside the workshop jamb.
 for(let u of [7.79,8.137])box(u,1.387,3.217,.022,1.185,.155,0xcb9434)
 for(let j=0;j<=7;j++){
  let y=.831+j*.154
  box(7.964,y,3.217,.368,.019,.169,0xc08121)
  if(j===7)break
  for(let f of [-1,1])box(7.961+f*.084,y+.065,3.238,.105,.102,.066,j%3===0?0xbab3aa:0x71665a)
  box(7.961,y+.068,3.205,.013,.144,.173,0xcd8b1f)
 }
 piece('doorTag',7.962,2.068,3.206,.133,.244,pi)
 // Electronics in the technician's office. Keep the glazing transparent.
 box(-.039,.878,3.985,.555,.046,1.104,yellow)
 top('paper',-.032,.904,3.945,.241,.324,half)
 for(let j=0;j<4;j++){
  const z=4.135+.17*j
  let x=-1.635-(j%2)*.53
  box(x,.819,z,.441,.193,.302,j%2===0?0xaaaeb6:0xaf9379)
  top(['hivis','assort','partsBox','cableTray'][j],x,.916,z,.423,.296,half)
  piece('hivis',x+.224,.856,z,.296,.092,half)
 }
 for(let i=0;i<21;i++){
  let x=-1.421-.135*(i%4),z=4.182+Math.floor(i/4)*.097
  rod([x,.735,z],[x,.857+.086*jitter(i,.3),z],.037,[white,0x393a3c,0x4b9468,0x29789a][i%4])
 }
 // Workshop. Workpieces on the top, clamps on the rack and hardware in the bins.
 piece('green',8.501,1.789,6.761,.568,.226,pi)
 box(8.076,1.019,6.66,.141,.262,.098,0x9c947e)
 piece('bite',8.077,1.025,6.608,.138,.238,pi)
 box(7.346,1.084,6.707,.46,.32,.072,0x2e2b29)
 piece('kit',7.346,1.117,6.668,.437,.238,pi)
 box(7.346,.939,6.51,.431,.073,.278,ink)
 top('bits',7.346,.978,6.51,.419,.266,pi)
 for(let i=0;i<12;i++){
  const x=7.175+i*.032
  rod([x,.977,6.588],[x,1.014,6.588],.008,steel)
  rod([x,1.012,6.588],[x,1.014,6.588],.004,ink)
 }
 box(7.478,.937,6.424,.173,.056,.221,0xd8cfaa,.05)
 top('surface',7.478,.967,6.424,.17,.218,.05)
 pail(7.021,.904,6.665,.219,.114,.143,teal)
 top('pads',7.021,1.016,6.665,.21,.135,pi)
 for(let i=0;i<3;i++){
  let x=8.04+.065*i
  rod([x,.905,6.36],[x,1.012,6.36],.022,white)
  rod([x,1.012,6.36],[x,1.046,6.36],.013,i===1?0xe1c235:0xc03727)
 }
 for(let j=0;j<4;j++){
  let x=8.278+.1476*j,y=1.237-(j===2?.084:0)
  box(x,y+.048,6.577,.077,.192,.113,j%2?0xb7be24:0x363634)
  rod([x,y+.108,6.544],[x,y-.029,6.525],.034,0x545451)
  piece('driver',x,y+.021,6.489,.08,.171,pi)
  box(x,y+.129,6.567,.112,.077,.129,graphite)
 }
 for(let j=0;j<4;j++)tape(6.948-j*.091,.913,6.533,[0xb78c51,0xf2d69d,graphite,white][j])
 for(let f of [-1,1]){
  let x=6.58+f*.102
  rod([x,.915,6.36],[x,1.066,6.36],.024,0x25427c)
  screw([x,1.067,6.36],[0,1,0],.012)
 }
 // Mill controls, vise and drill head. Separate geometry leaves the gantry opening clear.
 piece('meter',7.071,1.498,4.076,.199,.306)
 piece('millHandle',7.102,1.698,4.041,.126,.121)
 piece('instructions',7.842,1.583,3.435,.223,.367)
 box(7.066,1.491,3.998,.213,.336,.137,light)
 box(7.098,1.698,3.966,.143,.139,.145,steel2)
 box(7.275,1.23,3.853,.193,.271,.143,0x242228)
 for(let j=0;j<10;j++)box(7.275,1.125+.019*j,3.935,.216,.013,.086,0x3e3a3a)
 for(let [x,y,z,r] of [[7.289,.996,4.397,.079],[7.425,1.783,3.946,.059],[7.42,1.47,3.916,.074],[6.568,1.592,4.106,.062]]){
  rod([x,y,z-.046],[x,y,z],r,steel)
  rod([x,y,z],[x,y,z+.024],r*.45,steel2)
  for(let j=0;j<3;j++){
   let a=j*2.094+.31,X=x+r*1.9*Math.cos(a),Y=y+r*1.9*Math.sin(a)
   rod([x,y,z+.019],[X,Y,z+.019],.008,steel)
   rod([X,Y,z+.019],[X+r*.48*Math.cos(a),Y+r*.48*Math.sin(a),z+.024],.014,graphite)
  }
 }
 for(let x of [7.173,7.351]){
  box(x,1.122,4.06,.061,.113,.203,smoke)
  box(x,1.172,4.063,.066,.016,.206,steel2)
 }
 box(7.267,1.084,4.061,.289,.038,.252,graphite)
 wire(ink,.007,[7.064,1.388,3.989],[7.092,1.182,4.01],[7.256,1.081,3.912],[7.456,.812,3.768],[7.481,.567,3.836])
 for(let j=0;j<3;j++){
  let z=3.71+j*.07
  box(6.526,1.664,z,.413,.046,.046,ink)
 }
 rod([6.55,1.264,4.038],[6.55,1.514,4.038],.019,steel)
 rod([6.55,1.454,4.038],[6.55,1.516,4.038],.032,0x362e25)
 // The open tool stand beside the mill in the reverse view at camera 03.
 for(let x of [7.858,8.262])box(x,1.132,3.793,.035,2.248,.031,ink)
 for(let y of [.126,.358,1.23])box(8.065,y,3.81,.53,.043,.278,'timber')
 for(let y of [1.837,2.235]){
  box(8.064,y,3.795,.418,.036,.043,steel2)
  for(let j=0;j<13;j++)rod([7.874+.031*j,y-.03,3.757],[7.874+.031*j,y+.057,3.853],.005,ink)
 }
 box(7.974,1.293,3.825,.277,.077,.139,graphite)
 piece('rackClamp',7.975,1.293,3.898,.261,.069)
 block(8.066,3.813,.433,.278)
 // Wash station and PPE. Based on the east view of 0072.
 piece('stickerAid',9.913,1.413,3.453,.193,.414)
 piece('care',10.735,1.62,3.856,.211,.295,-half)
 box(10.676,1.505,4.702,.115,.281,.199,white)
 box(10.602,1.407,4.705,.062,.024,.159,steel)
 rod([10.254,.865,5.41],[10.254,1.028,5.41],.056,0x2d4c92)
 rod([10.254,1.028,5.41],[10.254,1.094,5.41],.022,0x14398d)
 for(let z of [5.03,5.196]){
  rod([10.462,.869,z],[10.462,1.141,z],.017,steel)
  rod([10.462,1.14,z],[10.34,1.14,z],.017,steel)
 }
 for(let z of [3.624,4.914]){
  let x=z<4?10.566:10.321
  rod([x,.029,z],[x,.537,z],.088,0xb02019)
  rod([x,.534,z],[x,.589,z],.031,ink)
  wire(0x332b27,.013,[x,.568,z],[x-.104,.563,z+.023],[x-.109,.334,z+.047])
 }
 rod([10.468,.031,3.869],[10.468,.515,3.869],.168,ink)
 rod([10.468,.462,3.869],[10.468,.543,3.869],.18,light)
 rod([10.468,.536,3.869],[10.468,.551,3.869],.148,smoke)
 rod([10.414,.067,3.722],[10.55,1.089,3.787],.013,0xa47845)
 box(10.403,.052,3.72,.283,.063,.043,ink)
 block(10.458,3.821,.367,.448)
 for(let j=0;j<2;j++){
  const z=5.769+j*.491
  pail(9.695,.011,z,.46,.353,.46,0x383536)
  block(9.695,z,.472,.469)
 }
 pail(9.695,.366,6.276,.424,.271,.445,0x086250)
 box(9.717,.448,5.764,.346,.044,.306,0x302c2c)
 // Workshop recess, hand-tool rail and compressed air lead by the lathe.
 box(5.791,.92,6.801,1.025,.043,.045,0x88613d)
 for(let j=0;j<14;j++){
  let x=5.346+.067*j
  rod([x,.802,6.777],[x,1.063,6.777],.006,steel)
  rod([x,.954,6.775],[x,1.068,6.775],.019,[ink,blue,yellow,0xc43c24][j%4])
 }
 wire(0x3963a4,.007,...Array.from({length:110},(_,j)=>[4.83+.081*Math.sin(j*.623),.81+.006*j,3.744+.08*Math.cos(j*.623)]))
 // The rolling tool cabinet and scanner riser in 04 and 05.
 for(let j=0;j<7;j++){
  const z=3.953+j*.226
  wire(j===3?0x627ba4:0x313030,.0038,
   [2.35,.99,z],[2.436,.797,z+.117],[2.308,.786,z+.186],[2.194,.802,z+.082],[2.176,.798,z-.127],[2.235,.806,z-.202],[2.163,.778,z-.326])
 }
 box(2.38,.819,4.655,.132,.049,.687,0xd8d8d0)
 for(let j=0;j<5;j++)box(2.364,.862,4.381+.128*j,.068,.05,.069,ink)

 commit()
}
