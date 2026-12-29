// Local assembly frames. Inputs are the authored fixture centres. Destinations
// share the survey frame with camera 01 at (0,0) and north along negative Z.
// [local x,z, surveyed x,z, XYZ scale, yaw in quarter-turns, optional lift].
const mounts={
 cnc:[-2.081,-6.703,2.092,-4.833,.941,.989,1.07],
 racks:[-6.323,-1.757,-1.296,-.492,.879,.921,.82],
 benchArm:[-1.791,-3.512,2.283,-2.253,.985,.921,.651],
 kiosk:[-.479,-1.64,3.262,-.396,.923,.938,.86],
 control:[.216,-4.976,3.61,-4.94,.96,.92,.865],
 wheels:[-.57,-7.07,3.27,-5.60,.86,.96,.92],
 backdrop:[-1.287,-7.761,2.94,-6.21,1,.89,1],
 tripod:[.753,-5.984,4.038,-4.573,.791,.959,.72],
 compact:[1.15,-6.89,5.029,-5.448,.962,.955,.923],
 front:[.739,1.502,4.007,-.192,.839,.958,.834],
 frontBins:[-2.053,.53,2.296,.838,.91,.938,.84],
 locker:[-6.843,1.247,-1.391,1.355,.956,.948,.866],
 cabinet:[-2.22,2.84,1.696,1.425,.846,.96,.715],
 station:[.796,-2.365,4.052,-1.971,.793,.964,.763],
 high:[.408,-2.44,4.103,-2.587,.95,.909,.886],
 server:[.697,-.62,3.994,-.659,.854,.938,.847],
 poster:[-.453,2.456,2.637,1.131,.74,.963,1],
 dm:[-2.24,7.89,2.209,5.113,.971,.916,.843],
 cart:[5.316,-.41,6.837,-.778,.794,.955,1.159,-1],
 cartArm:[6.414,.449,8.335,-.092,.938,.998,.943],
 twin:[3.071,4.678,7.368,2.705,.892,1,.938],
 island:[3.13,-3.149,6.912,-4.01,.771,.958,.941,1],
 east:[9.26,-2.42,9.97,-2.54,1.086,.96,.798],
 bench:[-.858,8.05,7.235,6.543,.493,1.0,.883,1],
 vise:[-.54,7.63,-.54,7.32,.69,.69,.69,0,.27962],
 lathe:[.517,6.478,3.287,4.429,1.05,.97,1,1],
 wash:[.306,9.516,10.33,6.233,.837,.967,.921,1],
 tools:[5.325,10,7.012,6.89,.82,.945,.702],
 smallMill:[1.15,-6.89,5.029,-5.448,.962,.955,.923],
 wallRack:[2.113,5.508,4.221,2.972,.619,.966,.98],
 dock:[.584,5.327,2.664,2.966,.85,.921,.85],
 paneNorth:[5.02,6,6.144,3.348,.775,.924,1],
 hall:[9.854,4.26,10.823,2.288,.94,.949,.908],
 whiteboard:[5.02,6,6.144,3.348,.775,.98,1],
 tech:[-7.945,7.755,-2.56,5.08,.883,.919,.777],
 shelf:[-5.64,6.955,-.034,3.965,.86,.94,.9],
 printBench:[2.03,6.72,5.094,3.899,.677,.956,.922],
 counter:[5.68,6.72,6.421,3.882,.555,.953,.973]
}
function assemblyMatrix(mode){
 const [x,z,X,Z,sx,sy,sz,q=0,dy=0]=Array.isArray(mode)?mode:mounts[mode]
 return new T.Matrix4().makeRotationY(q*Math.PI/2).scale(new V(sx,sy,sz)).setPosition(X,dy,Z)
  .multiply(new T.Matrix4().makeTranslation(-x,0,-z))
}
function workshopFrame(mode,verts,emit){
 const start=new Map([...groups].map(([k,b])=>[k,b.ms.length])),i0=boxes.length,n=scene.children.length,v0=verts?.length||0
 emit()
 const m=assemblyMatrix(mode)
 for(const [k,b] of groups)for(let i=start.get(k)||0;i<b.ms.length;i++)b.ms[i].premultiply(m)
 for(let i=i0;i<boxes.length;i++){
  const [a,b,c,d]=boxes[i],p=new V(a,0,b).applyMatrix4(m),q=new V(c,0,d).applyMatrix4(m)
  boxes[i]=[Math.min(p.x,q.x),Math.min(p.z,q.z),Math.max(p.x,q.x),Math.max(p.z,q.z)]
 }
 for(let i=v0;i<(verts?.length||0);i+=3)new V().fromArray(verts,i).applyMatrix4(m).toArray(verts,i)
 for(const o of scene.children.slice(n)){
  if(o.geometry?.type==='TubeGeometry'){
   const path=o.geometry.parameters.path
   for(const p of path.points)p.applyMatrix4(m)
   path.updateArcLengths();o.geometry.applyMatrix4(m)
  }else{
   o.updateMatrix();o.matrix.premultiply(m);o.matrix.decompose(o.position,o.quaternion,o.scale)
   o.matrixAutoUpdate=false;o.matrixWorldNeedsUpdate=true
  }
 }
}
