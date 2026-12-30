// A spatial index of oriented rectangles, shared by NPCs, parked vehicles and the player.
// Dimensions include mirrors, bumpers and the loader bucket. Coordinates in game metres.
const extents={scooter:[.49,1.23],car:[1.14,2.32],auto:[.9,1.61],bus:[1.54,4.65],jcb:[1.35,3.98],walker:[.3,.31]};
const cells=new Map(),footprints=new Map(),leaving=[];
const dutyScooter={x:-82,z:1,a:-Math.PI/2,type:'scooter',c:'ea6421',rider:'e8b761'};
let impactLock=0,impactShake=0;
let requested=null,stopTime=0,stopFilter='',selectable=[];
const rideNames={auto:'auto',scooter:'scooter',car:'car'};
function hull(p,kind=p.type){
 const size=extents[kind]||extents.walker;
 return {x:p.x,z:p.z,a:p.a,s:Math.sin(p.a),c:Math.cos(p.a),w:size[0],l:size[1]}
}
function intersects(a,b,g=.095){
 let x=b.x-a.x,z=b.z-a.z;
 if(Math.abs(x)>11||Math.abs(z)>11)return false;
 let dot=Math.abs(a.c*b.c+a.s*b.s),cross=Math.abs(a.c*b.s-a.s*b.c);
 return Math.abs(x*a.c-z*a.s)<a.w+b.w*dot+b.l*cross+g&&
  Math.abs(x*a.s+z*a.c)<a.l+b.l*dot+b.w*cross+g&&
  Math.abs(x*b.c-z*b.s)<b.w+a.w*dot+a.l*cross+g&&
  Math.abs(x*b.s+z*b.c)<b.l+a.l*dot+a.w*cross+g
}
function keyFor(h){return Math.floor(h.x/14)+Math.floor(h.z/14)*4096}
function dropBody(o){
 let h=footprints.get(o);if(!h)return;
 let set=cells.get(h.key);set.delete(o);if(!set.size)cells.delete(h.key);footprints.delete(o)
}
function placeBody(o,h=hull(o)){
 let old=footprints.get(o),k=h.key=keyFor(h);
 if(old?.key!==k){
  dropBody(o);
  if(!cells.has(k))cells.set(k,new Set());
  cells.get(k).add(o)
 }
 footprints.set(o,h)
}
function contact(h,ignore,gap=.095){
 const k=keyFor(h);
 for(let j=-4096;j<=4096;j+=4096)for(let i=k+j-1;i<=k+j+1;i++){
  let set=cells.get(i);if(!set)continue;
  for(const b of set)if(b!==ignore&&intersects(h,footprints.get(b),gap))return b
 }
 return null
}
function pathPoint(r,d){
 let s=r.segments.find(s=>d<=s.start+s.L)||r.segments.at(-1);
 return {x:s.ax+(d-s.start)*s.dx,z:s.az+(d-s.start)*s.dz}
}
// Smooth the centreline through each turn before applying the lane offset.
function roadPose(t,p,offset=0){
 let bend=t.type==='bus'?6:4,lo=pathPoint(t.r,p-bend),hi=pathPoint(t.r,p+bend),q=pathPoint(t.r,p);
 let x=hi.x-lo.x,z=hi.z-lo.z,m=Math.sqrt(x*x+z*z)||1;
 x/=m;z/=m;
 const lane=t.lane+offset;
 return {x:(lo.x+2*q.x+hi.x)/4+z*lane,z:(lo.z+2*q.z+hi.z)/4-x*lane,a:Math.atan2(-x*t.dir,-z*t.dir)}
}
function trafficPose(t){return t.pose}
function assignPose(t,q,p,offset,h){
 let bend=t.pose?Math.sin(q.a-t.pose.a):0;
 t.roll=(t.roll||0)+(t.pose?(p-t.p)*t.dir/.34:0);
 t.signal=Math.abs(offset-t.offset)>.017?Math.sign(t.offset-offset):Math.abs(bend)>.035?-Math.sign(bend):0;
 t.p=p;t.offset=offset;t.pose={...q,variant:t.variant,roll:t.roll,signal:t.signal,pace:t.speedNow,service:t.service,lean:clamp(-bend*2,-.22,.22),type:t.type,c:t.type==='auto'?'303432':t.c,rider:t.rider,damage:t.damage||0,damageEnd:t.damageEnd};placeBody(t,h)
}
function spawnCar(t,p,initial=false){
 // Roads that end at another street have no outgoing segment at that node.
 // Start the reverse stream beyond the intersection instead of inside it.
 if(t.dir<0&&t.r.endClearance)p=Math.min(p,t.r.length-t.r.endClearance-extents[t.type][1]);
 let q=roadPose(t,p),h=hull(q,t.type);
 if(t.r.name==='Karve Road'&&t.dir<0&&Math.abs(p-t.r.segments[5].start-25)<29||
    t.r.name==='Laxmi Road'&&t.dir>0&&p<51)return false;
 if(t.r.crossings.some(j=>Math.abs(j.p-p)<j.radius+h.l))return false;
 if(solid181(h)||ride?.preview?.some(b=>intersects(h,b,.35))||contact(h,t,.48)||hitsCrowd(h)||dist(q,player)<(initial?3.8:9)||(!vehicle&&intersects(h,hull(player))))return false;
 t.waitFor=null;t.jam=0;t.checked=false;t.documents=null;t.stuck=0;t.recovery=0;t.hitPause=0;t.damage=0;t.damageEnd=0;t.speedNow=initial?t.speed*.72:3;t.cooldown=0;assignPose(t,q,p,0,h);return true
}
function resetFleet(){
 flowTime=0;cells.clear();footprints.clear();requested=null;leaving.length=0;selectable=[];
 for(const p of parked)placeBody(p);
 if(role==='police')placeBody(dutyScooter);
 index184();
 traffic=newTraffic();prepareLanes(traffic);traffic=fleet181(traffic);assignService(traffic);
 for(const t of traffic){
  t.pose=null;t.cooldown=1;
  for(let n=0;n<7&&!t.pose;n++)spawnCar(t,n===0?t.p:rnd()*t.r.length,true)
 }
 balance184(0,true);
}
function placeLoaderSafely(loader){
 if(!footprints.has(loader))return;
 dropBody(loader);
 const x=loader.x,z=loader.z;
 for(let j=0;j<48;j++){
  let angle=j*2.4,r=.25*j;
  loader.x=x+r*Math.sin(angle);loader.z=z+r*Math.cos(angle);
  if(!collision(loader.x,loader.z,1)&&!contact(hull(loader),loader)){placeBody(loader);return}
 }
 Object.assign(loader,{x,z});
 let q=contact(hull(loader),loader);
 while(q?.pose){retire(q);q=contact(hull(loader),loader)}
 if(q){Object.assign(loader,{x:95,z:154});while(contact(hull(loader),loader))loader.z+=3}
 placeBody(loader)
}
function retire(t){
 dropBody(t);t.pose=null;t.cooldown=.45+1.2*rnd()
}
// Alternate right of way at shared junctions. Cars already beyond a stop line
// can finish crossing. Manual duty at Deccan overrides the timer there.
let flowTime=0;
for(const r of roads){
 r.crossings=[];
 const [x,z]=r.p.at(-1);
 const links=roads.filter(o=>o!==r&&o.p.some(([u,v])=>u===x&&v===z));
 r.endClearance=links.length?Math.max(...links.map(o=>o.width*.5))+6:0;
 for(const s of r.segments){
  const others=roads.filter(b=>b!==r&&b.p.some(([x,z])=>s.ax===x&&s.az===z));
  if(!others.length)continue;
  // The acute Karve fork crosses the FC approach before the junction centre.
  const radius=Math.max(...others.map(b=>b.width/2))+.95+(s.ax===-180&&s.az===25&&r.oneway?4:0);
  r.crossings.push({key:Math.round(s.ax)+","+Math.round(s.az),p:s.start,radius,ns:Math.abs(s.dz)>Math.abs(s.dx),manual:s.ax===-90&&s.az===0})
 }
}
function junctionGreen15(j){
 const plan=ride?.signals?.get(j.key);
 if(plan)return ride.clock>=plan.ready&&plan.ns===j.ns;
 if(j.manual&&role==='police'&&guidedWork&&phase===0&&!ride)return true;
 return j.ns?flowTime<7.5:flowTime>=9&&flowTime<13.5
}
function redApproach(t){
 for(const j of t.r.crossings){
  if(j.manual&&role==='police'&&guidedWork&&phase===0&&!ride)continue;
  let left=(j.p-t.p)*t.dir-j.radius-extents[t.type][1];
  if(left<-.28||left>5.8)continue;
  const green=junctionGreen15(j);
  if(!green)t.red=true;
  if(!green||left<1.6&&(!clearExit(t,j)||boxOccupied15(t,j)))return Math.max(0,left)
 }
 return Infinity
}
function trafficLight(t,q){
 if(ride||role!=='police'||!guidedWork||phase!==0)return false;
 const flow=t.r.name.startsWith('Jangli')?'jm':t.r.name==='Laxmi Road'?'east':'';
 if(!flow||flow===light)return false;
 const along=(q.x+90)*Math.sin(q.a)+q.z*Math.cos(q.a);
 return along>6&&along<12+extents[t.type][1]&&Math.hypot(q.x+90,q.z)<20
}
function stepOne(t,dt){
 if(!t.pose){
  if(t.offShift||(t.cooldown-=dt)>0)return;
  const p=t.dir>0?.1:t.r.length-.1;
  if(!spawnCar(t,t.r.name==='Laxmi Road'&&t.dir>0?52:p)&&!spawnCar(t,rnd()*t.r.length))t.cooldown=.42;
  return
 }
 t.waitFor=null;t.red=false;const current=t.pose,here=footprints.get(t),waiting=trafficLight(t,current),stop=t===requested;
 const line=Math.min(stop17(current),redApproach(t),deccanGap15(t),ride?busYield15(t,here):Infinity);let desired=responsiveLane(t);
 if(t.hitPause>0){t.hitPause-=dt;t.speedNow=0;return}
 // A blocked driver can back up a little, but never into another vehicle or pedestrian.
 if(t.recovery>0&&!stop&&!waiting&&line>.25){
  t.recovery-=dt;
  let p=t.p-dt*1.4*t.dir;
  if(p>0&&p<t.r.length){let q=roadPose(t,p,t.offset),h=hull(q,t.type);
   if(!solid181(h)&&!contact(h,t,.16)&&!hitsCrowd(h)&&!(!vehicle&&intersects(h,hull(player),.19))){assignPose(t,q,p,t.offset,h);t.speedNow=0;return}}
  t.recovery=0
 }
 let target=stop||waiting?0:Math.min(line*2.5,t.r.market?6.5:Infinity,t.speed*(t.r.busy>.75?.92:1));
 // Look ahead before the hard contact test. A stopped driver holds their place.
 if(target>0&&t.heardHorn>life.clock&&line>4&&!waiting&&t.type!=='bus')desired+=clamp(-.29* Math.sign(t.lane||1),-.3,.3);
 if(target>0){
  const reach=Math.min(8,1.35+.46*t.speedNow);
  let front={...here,x:here.x-here.s*reach*.5,z:here.z-here.c*reach*.5,l:here.l+reach*.5};
  let other=contact(front,t,.08);
  if(other){
   t.waitFor=other;desired=responsiveLane(t,other);
   let b=footprints.get(other);
   let space=(here.x-b.x)*here.s+(here.z-b.z)*here.c-here.l-b.l*Math.abs(here.c*b.c+here.s*b.s)-b.w*Math.abs(here.s*b.c-here.c*b.s);
   const aligned=here.c*b.c+here.s*b.s;
   let pace=aligned>.84?(other.speedNow||0)*aligned:0;
   target=Math.min(target,Math.max(0,pace*.96+(space-.6-.12*t.speedNow)*1.95))
  }
 }
 if(t.yielding)target=Math.min(target,3.4);if(t.pose)t.pose.pace=t.speedNow;
 t.braking=target<t.speedNow-.4;
 t.speedNow=Math.max(0,t.speedNow+clamp(target-t.speedNow,-dt*(stop?27:15),dt*4.6));
 if((waiting||stop)&&t.speedNow<.1){
  t.speedNow=0;
  if(stop&&role==='police'){
   let side=Math.sign(t.lane)||t.dir,edge=side*(t.r.width*.5-extents[t.type][0]-.35),off=t.offset+clamp(edge-t.lane-t.offset,-dt*.9,dt*.9);
   let q=roadPose(t,t.p,off),h=hull(q,t.type);
   if(!solid181(h)&&!contact(h,t,.15)&&!hitsCrowd(h)&&!intersects(h,hull(player),.2))assignPose(t,q,t.p,off,h)
  }
  return
 }
 let travelled=0,remaining=Math.min(line,t.speedNow*dt);
 const limit=t.r.width*.5-extents[t.type][0]-.24;
 while(remaining>.00001){
  let step=Math.min(remaining,.36),p=t.p+step*t.dir;
  if(p<0||p>t.r.length){if(stop){t.speedNow=0;return}retire(t);return}
  let offset=t.offset,escaped=false;
  for(let candidate of [offset+clamp(desired-offset,-step*.45,step*.45),offset,offset+step*.72,offset-step*.72]){
   if(Math.abs(t.lane+candidate)>limit+.01||(!t.r.oneway&&(t.lane+candidate)*t.dir<extents[t.type][0]+.075))continue;
   let q=roadPose(t,p,candidate),h=hull(q,t.type);
   if(candidate!==offset&&t.r.width<9&&Math.abs(candidate)>.37)continue;
   const hit=contact(h,t);if(hit)t.waitFor=hit;
   if(ride&&busMerge15(t,here,h)||hit||((candidate!==0||offset!==0)&&solid181(h))||hitsCrowd(h)||(!vehicle&&intersects(h,hull(player),.17)))continue;
   assignPose(t,q,p,candidate,h);escaped=true;break
  }
  if(!escaped){t.speedNow=0;break}
  travelled+=step;remaining-=step
 }
 t.jam=travelled<dt*.2&&!t.red?t.jam+dt:0;
 if(t.jam>12&&!stop&&!waiting&&!onScreenQueue(t)){retire(t);return}
 if(!stop&&!waiting&&line>.25){
  t.stuck=travelled<dt*.18?t.stuck+dt:Math.max(0,t.stuck-dt*3);
  if(t.stuck>4.5){
   if(t.stuck>10&&!onScreenQueue(t)){retire(t);return}
   const d=dist(current,player),a=player.a+cam;
   const behind=(current.x-player.x)*Math.sin(a)+(current.z-player.z)*Math.cos(a)>14;
   if(d>95||(!portraitMode&&behind&&d>27))retire(t);
   else if(t.stuck>6+(t.dir<0?1.5:0)){t.recovery=.75;t.stuck=3.5}
  }
 }
}
function stepTraffic(fleet,walkers,dt){
 balance184(dt);
 flowTime=(flowTime+dt)%15;
 for(const t of fleet){
  // The distant fleet uses a lower update rate. Near traffic always uses the full timestep.
  if(t.pendingDt==null)t.pendingDt=dist(t.pose||player,player)<135?0:-(fleet.indexOf(t)%9)*.016;
  t.pendingDt+=dt;
  const local=t===requested||!t.pose||Math.abs(t.pose.x-player.x)<90&&Math.abs(t.pose.z-player.z)<90;
  if(t.pendingDt>0&&(local||t.pendingDt>=(t.pose&&dist(t.pose,player)>165?.36:.23))){let elapsed=t.pendingDt;t.pendingDt=0;stepOne(t,elapsed)}
 }
 cycle181(fleet,dt);stepPeople(dt);
 if(requested&&((stopTime-=dt)<=0||!requested.pose||dist(requested.pose,player)>46))releaseRide();
 for(let i=leaving.length-1;i>=0;i--){
  let d=leaving[i];if(d.fall)continue;d.time+=dt;let x=d.x-Math.sin(d.a)*dt*1.24,z=d.z-Math.cos(d.a)*dt*1.24;if(footClear(x,z,d)&&pavementGap(x,z)>Math.min(.48,pavementGap(d.x,d.z)))moveBody(d,x,z,d);else d.a+=1.5;
  if(d.time>5){crowdCells.get(d.cell)?.delete(d);leaving.splice(i,1)}
 }
}
function impact(q,step){
 const speed=Math.abs(player.speed),h=hull(q,vehicle.type),other=contact(h,vehicle,.04),pedestrian=hitsCrowd(h);
 if(pedestrian&&!other&&speed>=1.2&&impactLock<=0&&vehicle.type!=='jcb'){pedestrianImpact(h);return}
 if(speed<2.2||impactLock>0||pedestrian){player.speed=0;return}
 const severity=clamp((speed-2.2)/25,.035,1);
 vehicle.damage=clamp((vehicle.damage||0)+severity*.27,0,1);vehicle.braking=true;
 vehicle.damageEnd=step>=0?-1:1;
 impactLock=.18+severity*.65;impactShake=severity;cityAudio.crash(severity);
 if(other?.pose){other.hitPause=.45+severity*1.1;other.speedNow=0;other.pose.damage=clamp((other.pose.damage||0)+severity*.18,0,1);other.damage=other.pose.damage;other.damageEnd=Math.cos(other.pose.a-player.a)>0?1:-1;
  // A rear/front impact can nudge a stopped vehicle down its lane, only when there is space.
  if(other.r&&severity>.26){
   let direction=Math.cos(other.pose.a-player.a)*Math.sign(step)>=0?other.dir:-other.dir;
   for(let d=0;d<severity*.7;d+=.1){let p=other.p+.1*direction;if(p<=0||p>=other.r.length)break;
    let pose=roadPose(other,p,other.offset),body=hull(pose,other.type);
    if(contact(body,other,.09)||hitsCrowd(body))break;assignPose(other,pose,p,other.offset,body)}
  }
 }
 else if(other){other.damage=clamp((other.damage||0)+severity*.18,0,1);other.damageEnd=Math.cos(other.a-player.a)>0?1:-1}
 // Recoil opposite the attempted motion. Check the entire retreat in small increments.
 const retreat=Math.min(.8,severity*.65);
 for(let moved=0;moved<retreat;){let d=Math.min(.12,retreat-moved)*Math.sign(step);
  let pos={x:player.x+Math.sin(player.a)*d,z:player.z+Math.cos(player.a)*d,a:player.a};
  if(!driveClear(pos))break;Object.assign(player,pos);Object.assign(vehicle,pos);placeBody(vehicle);moved+=Math.abs(d)}
 player.speed=0;
 toast((severity>.58?'Heavy impact':'Collision')+' · Vehicle condition '+Math.round(100*(1-vehicle.damage))+'%');
 if(typeof navigator!=='undefined'&&navigator.vibrate)navigator.vibrate(Math.round(35+110*severity))
}
function movePlayer(dt,turn){
 if(vehicle){
  if(citizenLife().assist)turn*=.82+.18*Math.abs(turn)*Math.max(0,1-Math.abs(player.speed)/16);
  v16.steer+=(turn-v16.steer)*(1-Math.exp(-dt*(turn?14:21)));
  turn=v16.steer*v16.settings.steering*(player.speed<-.15?-1:1)/(1+Math.abs(player.speed)*.018)
 }else v16.steer=0;
 let rotation=-turn*dt*(vehicle?roadSpec(vehicle)[3]*(weather==='Rain'?.92:1):2.5)*(vehicle?Math.min(1,Math.abs(player.speed)/2+.25):1);
 let n=Math.max(1,Math.ceil((Math.abs(player.speed*dt)+Math.abs(rotation)*4)/.22));
 let step=player.speed*dt/n;
 for(let i=0;i<n;i++){
  let a=player.a+rotation/n,x=player.x-Math.sin(a)*step,z=player.z-Math.cos(a)*step;
  const clear=q=>vehicle?driveClear(q):footClear(q.x,q.z,null,true);
  let q={x,z,a};
  if(!clear(q)){
   if(vehicle){
    if(rotation&&clear({...q,a:player.a}))q.a=player.a;
    else if(rotation&&Math.abs(player.speed)<2.2&&clear({...player,a}))q={x:player.x,z:player.z,a};
    else {impact(q,step);break}
   }else if(yieldToPlayer(x,z)&&clear(q)){}
   else if(Math.abs(x-player.x)>.015&&clear({x,z:player.z,a}))q.z=player.z;
   else if(Math.abs(z-player.z)>.015&&clear({x:player.x,z,a}))q.x=player.x;
   else {
    // Give nearby walkers time and room to yield. Slide diagonally past them while preserving facing.
    let helped=false;
    if(helped&&clear(q)){}
    else {
     let moved=false;
     for(let offset of [Math.PI/3,-Math.PI/3,Math.PI/2,-Math.PI/2]){
      let b=a+offset,nx=player.x-Math.sin(b)*step*.78,nz=player.z-Math.cos(b)*step*.78;
      if(clear({x:nx,z:nz,a})){q={x:nx,z:nz,a};moved=true;break}
     }
     if(!moved){player.a=a;player.speed=0;break}
    }
   }
  }
  Object.assign(player,q);
  if(vehicle){Object.assign(vehicle,q);placeBody(vehicle)}
 }
}
function releaseRide(){requested=null;stopTime=0;$('flag').hidden=true}
function hail(kind='',pick=null){
 if(ride||!playing||paused()||metro||vehicle||room||life.meal||life.sitting)return;
 if(requested&&!pick&&(!kind||requested.type===kind)){releaseRide();toast('Vehicle released');return}
 let best=Infinity;
 if(!pick)for(const t of traffic){
  if(!t.pose||t.variant==='school'&&role!=='police'||t.service&&role!=='police'||(!rideNames[t.type]&&role!=='police'&&!(kind==='bus'&&t.type==='bus'))||(kind&&t.type!==kind))continue;
  let q=t.pose,d=dist(q,player);if(d>32)continue;
  let forward=(player.x-q.x)*Math.sin(player.a+cam)+(player.z-q.z)*Math.cos(player.a+cam);
  let score=d+(forward<0?4:0)+t.speedNow*.11+(d>7?6:0);
  if(score<best){best=score;pick=t}
 }
 if(!pick?.pose){toast('No '+(kind||'ride')+' within 32 m · Try a busier street');return}
 portraitMode=false;requested=pick;stopTime=role==='police'?55:35;
 if(dist(pick.pose,player)>7){player.a=Math.atan2(player.x-pick.pose.x,player.z-pick.pose.z);cam=0}
 toast('Stopping '+pick.type+' · T to release')
}
function stopPrompt(){
 let d=dist(player,requested.pose),ready=requested.speedNow<.1;
 if(!ready)return 'Stopping '+requested.type+'…';
 return d<=7?(role==='police'?'E · Check documents':requested.type==='bus'?'E · Board bus':role==='citizen'?(requested.type==='auto'?'E · Metered auto':'E · Rent '+requested.type):'E · Drive stopped '+requested.type):'Walk to '+requested.type+' · '+Math.round(d)+' m'
}
function collectRide(){
 if(requested.speedNow>.1||dist(player,requested.pose)>7){toast(stopPrompt());return}
 const t=requested,q=t.pose;if(t.type==='bus')return timetable(null,t);
 if(role==='citizen'){
  releaseRide();if(t.type==='auto')return auto17();
  return rentCar({type:t.type,variant:t.variant,c:q.c},true)
 }
 let v={type:t.type,variant:t.variant,x:q.x,z:q.z,a:q.a,c:q.c,damage:q.damage||0,damageEnd:q.damageEnd};
 dropBody(t);traffic.splice(traffic.indexOf(t),1);parked.push(v);placeBody(v);
 let side=(Math.sin(q.a)*q.z-Math.cos(q.a)*q.x)>0?-1:1;
 let w=extents[q.type][0]+.53;
 for(let k of [side,-side]){
  const x=q.x+k*Math.cos(q.a)*w,z=q.z-k*Math.sin(q.a)*w;
  if(footClear(x,z,null,true)){
   leaving.push({x,z,a:q.a-k*Math.PI/2,time:0,c:q.rider||'b68450'});moveBody(leaving.at(-1),x,z);break
  }
 }
 releaseRide();impactLock=impactShake=0;vehicle=v;Object.assign(player,{x:v.x,z:v.z,a:v.a,speed:0});cam=0;keysReset();toast('Driving '+v.type+' · E to park and exit')
}
function leaveVehicle(){
 let v=vehicle;
 const w=extents[v.type][0]+.74;
 let q;
 for(let i=0;i<32;i++){
  const a=player.a+(i%2?1:-1)*Math.PI*.5+Math.floor(i/2)*Math.PI*.25;
  const d=i<16?w:extents[v.type][1]+1.25;
  let p={x:v.x+Math.sin(a)*d,z:v.z+Math.cos(a)*d,a:v.a};
  if(footClear(p.x,p.z,null,true)){q=p;break}
 }
 if(!q){toast('No room to exit · Move to the kerb');return}
 vehicle=null;cam=0;driverView=false;Object.assign(player,q,{speed:0});keysReset();
 if(v.rented){let temporary=v.rented===2;delete v.rented;if(temporary)removeCar(v);toast('Rental returned');return}
 if(ownsCar(v))life.city.parking=parked.indexOf(v);
 toast('Parked · E to get back in')
}
function rideMarker(m){
 let tag=$('flag');
 tag.hidden=!requested||scenic;
 if(!requested)return;
 let q=requested.pose,b=project(m,q.x,2.82,q.z),x=b?.[0],y=b?.[1];
 if(!b){x=(q.x-player.x)*Math.cos(player.a+cam)-(q.z-player.z)*Math.sin(player.a+cam)>0?innerWidth:0;y=innerHeight*.55}
 tag.style.left=clamp(x,99,innerWidth-99)+'px';tag.style.top=clamp(y,102,innerHeight-130)+'px';
 tag.textContent=(x<0?'◀ ':'')+q.type.toUpperCase()+' · '+Math.ceil(dist(q,player))+' m'+(x>innerWidth?' ▶':'');
 if(!scenic)for(let i of [-1,1]){
  const a=q.a,w=extents[q.type][0]+.23,d=extents[q.type][1];
  let x=q.x+i*Math.cos(a)*w,z=q.z-i*Math.sin(a)*w;
  strip(x-d*Math.sin(a),z-d*Math.cos(a),x+d*Math.sin(a),z+d*Math.cos(a),.105,.105,'50e5cd')
 }
}
function configureRides(){
 canvas.addEventListener('click',e=>{
  if(ride||vehicle||metro||room||!playing||paused()||life.dragged)return;
  let candidate=null,d=Infinity;
  for(let u of selectable){
   let score=Math.hypot(u.x-e.clientX,u.y-e.clientY)/u.r;
   if(score<1.12&&score<d){candidate=u.t;d=score}
  }
  if(candidate?.pose)hail('',candidate)
 });
 $('hail').onclick=()=>hail()
}
// At Deccan the Karve and Laxmi carriageways overlap for 35 m beyond the
// mapped junction. Treat the opposing movements as a single shared throat.
function deccanGap15(t){
 const karve=t.r.name==='Karve Road'&&t.dir<0,laxmi=t.r.name==='Laxmi Road'&&t.dir>0;
 if(!karve&&!laxmi)return Infinity;
 const cut=karve?t.r.segments[5].start+54:0;
 const left=(cut-t.p)*t.dir;
 if(left<-.1||left>12)return Infinity;
 if(karve&&ride?.run.edges.some(e=>e.r.name==='Laxmi Road'&&e.dir>0&&e.at-ride.d<60&&e.at-ride.d> -38))return left;
 for(const o of traffic){
  if(!o.pose)continue;
  if(karve&&o.r.name==='Laxmi Road'&&o.dir>0&&o.p<39)return left;
  if(laxmi&&o.r.name==='Karve Road'&&o.dir<0&&o.p>o.r.segments[5].start&&o.p<o.r.segments[5].start+53.9)return left
 }
 return Infinity
}
// Let committed cross traffic leave the box before the next direction starts.
function boxOccupied15(t,j){
 const origin=t===ride?pathPoint(j.road,j.station):pathPoint(t.r,j.p);
 const own=t===ride?j.road:t.r;
 const k=keyFor(origin);
 for(let row=-8192;row<=8192;row+=4096)for(let col=-2;col<=2;col++){
  const group=cells.get(k+row+col);
  if(!group)continue;
  for(const o of group){
   if(o===ride&&ride&&ride.run.edges.some(e=>e.r===own&&ride.d>=e.at-12&&ride.d<=e.until+12))continue;
   if(o===t||o.r===own||!o.pose&&o!==ride)continue;
   const h=footprints.get(o);
   if(t===ride&&!t.preview?.some(b=>intersects(h,b,.15)))continue;
   if(Math.hypot(h.x-origin.x,h.z-origin.z)<own.width*.5+h.l+.5){t.waitFor=o;return true}
  }
 }
 return false
}
