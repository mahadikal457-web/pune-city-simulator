// Cache the nearby road strips, including every arm of a junction.
const strips12=new Map();
for(const s of roadSegments){
 const r=s.r.width/2+2;
 for(let x=Math.floor((Math.min(s.ax,s.bx)-r)/8);x<=Math.floor((Math.max(s.ax,s.bx)+r)/8);x++)
 for(let z=Math.floor((Math.min(s.az,s.bz)-r)/8);z<=Math.floor((Math.max(s.az,s.bz)+r)/8);z++){
  const key=x+4096*z;if(!strips12.has(key))strips12.set(key,[]);strips12.get(key).push(s)
 }
}
function pavementGap(x,z){
 let d=8;
 for(const s of strips12.get(cell(x,z))||[]){
  const u=x-s.ax,v=z-s.az,t=Math.max(0,Math.min(s.L,u*s.dx+v*s.dz));
  d=Math.min(d,Math.sqrt((u-s.dx*t)**2+(v-s.dz*t)**2)-s.r.width*.5)
 }
 return d
}
function footpathSpace(o){
 for(let j=0;j<118;j++){
  const r=.065*j,x=o.x+r*Math.cos(j*2.4),z=o.z+r*Math.sin(j*2.4);
  if(!inYard(x,z)&&pavementGap(x,z)>.57&&footClear(x,z))return {x,z}
 }
}
function prepareLanes(fleet){
 for(const t of fleet){
  const r=t.r;
  if(t.type==='bus'&&r.width<9){t.type='auto';t.speed=10.5}
  const half=extents[t.type][0];
  t.lane=r.oneway?clamp(t.lane,half+.34-r.width/2,r.width/2-half-.34):t.dir*clamp(r.width*.246,half+.13,r.width/2-half-.3)
 }
 // Shared segments must never be seeded twice with opposing queues.
 for(let j=fleet.length-1;j>=0;j--){
  let t=fleet[j],q=roadPoint(t.r,t.p);
  if(roads.some(r=>r!==t.r&&r.width>t.r.width&&r.segments.some(s=>s.ax===q.s.ax&&s.az===q.s.az&&s.bx===q.s.bx&&s.bz===q.s.bz)))fleet.splice(j,1)
 }
}
function clearExit(t,j){
 let s=j.p+t.dir*(j.radius+extents[t.type][1]+.85);
 if(s<0||s>t.r.length)return true;
 const h=hull(roadPose(t,s),t.type),next=contact(h,t,.35);
 return !next||next.speedNow>2.4
}
function onScreenQueue(t){
 const a=player.a+cam;
 return dist(player,t.pose)<56&&((player.x-t.pose.x)*Math.sin(a)+(player.z-t.pose.z)*Math.cos(a)>-6)
}
