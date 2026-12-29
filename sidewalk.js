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
function laneCenter15(r,dir,type,slot){
 const half=extents[type][0];
 return r.oneway?clamp(slot,half+.34-r.width/2,r.width/2-half-.34):dir*clamp(r.width*.246,half+.13,r.width/2-half-.3)
}
function prepareLanes(fleet){
 for(const t of fleet){
  const r=t.r;
  if(t.type==='bus'&&r.width<9){t.type='auto';t.speed=10.5}
  t.lane=laneCenter15(r,t.dir,t.type,t.lane)
 }
 // Shared segments must never be seeded twice with opposing queues.
 for(let j=fleet.length-1;j>=0;j--){
  let t=fleet[j],q=roadPoint(t.r,t.p);
  if(roads.some(r=>r!==t.r&&r.width>t.r.width&&r.segments.some(s=>s.ax===q.s.ax&&s.az===q.s.az&&s.bx===q.s.bx&&s.bz===q.s.bz)))fleet.splice(j,1)
 }
}
function clearExit(t,j){
 let s=j.p+t.dir*(j.radius+extents[t.type][1]+.85);
 // Close junctions can share a short storage lane. Don't demand space
 // beyond the following stop line when checking whether we can exit.
 for(const next of t.r.crossings){
  if((next.p-j.p)*t.dir<=0)continue;
  const stop=next.p-t.dir*(next.radius+extents[t.type][1]);
  if((stop-j.p)*t.dir>0&&(s-stop)*t.dir>0)s=stop
 }
 if(s<0||s>t.r.length)return true;
 const h=hull(t===ride?ridePose15(t.run,s):roadPose(t,s),t.type),next=contact(h,t,.35);
 if(next){t.waitFor=next;return false}return true
}
function onScreenQueue(t){
 const a=player.a+cam;
 return dist(player,t.pose)<56&&((player.x-t.pose.x)*Math.sin(a)+(player.z-t.pose.z)*Math.cos(a)>-6)
}
