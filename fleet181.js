'use strict';
// Sample across roads rather than cutting off the far end of the map.
function sample181(arr,n){
 if(arr.length<n)throw Error('Insufficient fleet slots '+arr.length+' / '+n);
 return Array.from({length:n},(_,i)=>arr[Math.floor((i+.5)*arr.length/n)])
}
function fleet181(pool){
 const fleet=[];
 function take(test,n,assign){
  const eligible=pool.filter(test);
  if(!eligible.length)return;
  const group=eligible.length>=n?sample181(eligible,n):Array.from({length:n},(_,i)=>{
   const t=eligible[i%eligible.length];return {...t,p:(t.p+Math.floor(i/eligible.length)*13)%t.r.length}
  });
  group.forEach((v,i)=>{assign(v,i);fleet.push(v)})
 }
 take(v=>v.type==='bus',23,(t,i)=>{if(i%8===3){t.variant='school';t.c='f6ba26'}});
 take(v=>v.type==='auto',70,()=>{});
 take(v=>v.type==='car',108,(t,i)=>{
  if(i%14===4){t.service=['ambulance','delivery','refuse'][Math.floor(i/14)%3];t.collection=0;t.speed=t.service==='ambulance'?17:10}
  else t.variant=['hatchback','suv','sedan','jeep','hatchback','luxury','suv','sedan','hatchback','sedan'][i%10]
 });
 take(v=>v.type==='scooter',99,(t,i)=>{
  if(i%7===3){t.service='cycle';t.speed=5}
  else if(i%2===0)t.variant='motorcycle'
 });
 return fleet
}
function parking181(arr){
 const autos=arr.filter(v=>v.type==='auto');
 const fit=arr.filter(v=>v.type==='scooter'&&!solid181(hull(v)));
 // Reserve a few existing parking spaces per market. Keep the 56-vehicle budget.
 const reserved=[];
 for(const r of roads.filter(r=>r.market||r===roads[0])){
  for(let t=5;t<r.length-4&&reserved.filter(v=>v.street===r.name).length<3;t+=7){
   for(let side of [-1,1]){
    let p=roadPoint(r,t,side*(r.width/2+.81)),v={x:p.x,z:p.z,a:p.a,street:r.name,type:'scooter',c:'326775'};
    if(pavementGap(v.x,v.z)<.72||solid181(hull(v))||places.some(a=>Math.hypot(a.x-v.x,a.z-v.z)<3.3)||
       reserved.concat(arr).some(a=>Math.hypot(a.x-v.x,a.z-v.z)<2.8))continue;
    reserved.push(v);break
   }
  }
 }
 const bikes=sample181(fit,54-reserved.length).concat(reserved);
 bikes.forEach((v,i)=>v.variant=i%3===0?'cycle':'motorcycle');
 return autos.concat(bikes)
}
// Exact oriented footprint test against nearby building and fixture rectangles.
function solid181(h){
 const k=cell(h.x,h.z);
 for(let dz=-4096;dz<=4096;dz+=4096)for(let dx=-1;dx<=1;dx++){
  const list=blocks.get(k+dz+dx);if(!list)continue;
  for(const b of list){
   if(b.site?.gone||Math.abs(h.x-b.x)>b.w/2+b.d/2+6||Math.abs(h.z-b.z)>b.w/2+b.d/2+6)continue;
   const u=h.x-b.x,v=h.z-b.z,c=Math.cos(b.a||0),s=Math.sin(b.a||0),a=Math.abs(h.c*c+h.s*s),d=Math.abs(h.s*c-h.c*s);
   if(Math.abs(u*h.c-v*h.s)<h.w+b.w*a/2+b.d*d/2&&Math.abs(u*h.s+v*h.c)<h.l+b.d*a/2+b.w*d/2&&Math.abs(u*c-v*s)<b.w/2+h.w*a+h.l*d&&Math.abs(u*s+v*c)<b.d/2+h.l*a+h.w*d)return true
  }
 }
 return false
}
// A temporary green wave coordinated in advance, with the exit and box still checked.
function priority181(r){
 if(r.nextPlan>r.d)return;
 r.nextPlan=r.d+2;
 const phase=new Map();
 for(const j of r.run.crossings){
  if(j.p<r.d-j.radius-6||j.p>r.d+65)continue;
  const p=pathPoint(j.road,j.station),key=Math.round(p.x)+','+Math.round(p.z);
  j.key=key;
  if(!phase.has(key)){
   const old=r.signals?.get(key);
   const green=j.ns?flowTime<7.5:flowTime>=9&&flowTime<13.5;
   phase.set(key,old||{ns:j.ns,ready:r.clock+(green?0:.85)})
  }
 }
 r.signals=phase
}
function cycle181(fleet,dt){
 if((cycle181.timer-=dt)>0)return;cycle181.timer=.5;
 for(const t of fleet){
  if(!t.pose||!t.waitFor||t.speedNow>.35)continue;
  const chain=new Set();let b=t;
  while(b?.pose&&b.speedNow<.35&&b!==requested&&b.waitFor){
   if(chain.has(b)){
    const ring=[...chain].slice([...chain].indexOf(b));
    const victim=ring.find(o=>!onScreenQueue(o))||b;
    if(victim.jam>2)retire(victim);break
   }
   chain.add(b);b=b.waitFor
  }
 }
}
cycle181.timer=0;
function unblock181(r,dt){
 const b=r.blocker||r.waitFor;
 if(r.d-r.mark>.65){r.mark=r.d;r.delay=0}
 if(!r.red)r.delay+=dt;
 if(!b||r.delay<1.25)return;
 // Prefer the downstream end of a stopped queue, especially off screen.
 let q=b,seen=new Set();
 while(q?.pose&&q.waitFor?.pose&&q.waitFor.speedNow<.5&&!seen.has(q)){seen.add(q);q=q.waitFor}
 if(r.delay>3&&b.pose)q=b;
 if(q?.pose&&traffic.includes(q)&&q!==requested&&(q.speedNow<1||r.delay>=5)){
  retire(q);r.retired++;r.delay=q===b?0:1
 }else if(parked.includes(b)){
  const n=nearestStreet(b.x,b.z);
  for(let k of [0,4,-4,9,-9,15,-15,24,-24,36,-36])for(let sign of [-1,1]){
   let w=sign*(n.r.width/2+extents[b.type][0]+.55);
   let p={x:n.px+k*n.dx+w*n.nx,z:n.pz+k*n.dz+w*n.nz,a:Math.atan2(-n.dx,-n.dz)},h=hull(p,b.type);
   if(contact(h,b,.4)||hitsCrowd(h)||solid181(h)||r.preview.some(x=>intersects(x,h,.5)))continue;
   Object.assign(b,p);placeBody(b);r.delay=0;return
  }
 }
}
// Preserve the vehicle in use, owned purchases, duty vehicles and the parking pin.
// Old street furniture used the first 136 indices in V18.
function migrate181(d){
 if(d.version>=18.1)return d;
 const all=d.vehicles,vehicles=initialParked.map(v=>({...v})),city={...d.city},indexes=new Map(),used=new Set();
 const owned=Array.isArray(city.garage)?city.garage:[];
 const loader=all.findIndex(v=>v.type==='jcb');
 for(let i=0;i<all.length;i++){
  const v=all[i];
  if(i<136&&i!==d.current&&i!==city.parking&&!owned.includes(i)&&!v.duty18&&!(i===loader&&d.role==='municipal'))continue;
  const slot=vehicles.findIndex((q,n)=>n<initialParked.length&&!used.has(n)&&intersects(hull(q),hull(v),.1));
  const k=slot<0?vehicles.length:slot;vehicles[k]={...v};indexes.set(i,k);used.add(k)
 }
 city.garage=owned.filter(i=>indexes.has(i)).map(i=>indexes.get(i));
 city.parking=indexes.get(city.parking)??-1;
 return {...d,city,current:indexes.get(d.current)??-1,vehicles}
}
// On a fully queued pickup, free only the smallest necessary group of NPCs.
// Never remove parked or owned vehicles, and never charge before boarding.
function pickup181(run,type,service){
 let best=null;
 for(let d=0;d<Math.min(16,run.length*.65);d+=.5){
  const h=hull(ridePose15(run,d),type);
  if(parked.some(v=>intersects(h,footprints.get(v)||hull(v),.1)))continue;
  const queue=traffic.filter(t=>t.pose&&t!==service&&intersects(h,footprints.get(t),.1));
  if(!queue.length)return d;
  if(!best||queue.length<best.queue.length)best={queue,d}
 }
 if(!best)return null;
 for(const t of best.queue)retire(t);
 return best.d
}
