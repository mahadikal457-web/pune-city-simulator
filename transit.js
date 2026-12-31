// Playable direct services over the compressed game road network. Fares and stops are fictional.
const busStops=[];
let ride=null;
function transitStops(){
 for(let [name,x,z] of [['Shaniwar Wada',-27,-18],['Rasta Peth',78,-6],['Kasba Peth',32,7],['Mandai',-12,73],['FC Road',-181,-68],['Deccan',-136,13],['Camp',210,53],['Camp Burger',225,119],['Swargate',35,152],['Pune Station',183,-98],['Kalyani Nagar',514,-260],['Ramwadi',580,-420],['Phoenix Marketcity',705,-420],['Airport',628,-671],['Kasarwadi',-360,-825],['PCMC',-517,-1142],['Vanaz',-502,121],['River tram',-318,64],...regionSites.map(p=>[p.name,p.x,p.z])]){
  let s=nearestStreet(x,z),stop;
  outer:for(let delta of [0,6,-6,12,-12,19,-19])for(let side of [1,-1]){
   let at=Math.max(.5,Math.min(s.r.length-.5,s.start+s.along+delta));
   let p=roadPoint(s.r,at,(s.r.width/2+1.27)*side);
   if(pavementGap(p.x,p.z)<1.15||places.some(q=>Math.hypot(q.x-p.x,q.z-p.z)<4.3)||solids.some(q=>Math.abs(p.x-q.x)<q.w*.5+2&&Math.abs(p.z-q.z)<q.d*.5+2))continue;
   stop={...p,side,at};break outer
  }
  if(!stop)stop={...roadPoint(s.r,s.start+s.along,s.r.width/2+1.2),side:1};
  const {B,pt}=model(stop.x,stop.z,stop.a+Math.PI/2*stop.side);
  B(0,2.62,0,4.9,.19,2,'20675a');B(0,2.42,-.94,4.83,.24,.09,'ea9f3c');
  for(let i of [-1,1])B(2.05*i,0,.58,.1,2.65,.11,'314850');
  B(0,.44,.41,3.87,.14,.46,'80563a');B(0,1.05,.62,4,.58,.11,'3d795d');
  let b=pt(0,0,.55);addFixture(b[0],b[2],4.2,.47,stop.a+Math.PI/2,.73);
  let a=stop.a+Math.PI/2*stop.side;
  b=pt(0,0,-1);board9(61,b[0],2.27,b[2],4.8,.52,a+Math.PI);
  const p={id:'bus'+busStops.length,name:name+' · Bus',short:'Bus · '+name,area:name,x:stop.x,z:stop.z,a,kind:'bus',district:s.r.district,action:'Board bus · ₹15'};
  busStops.push(p);places.push(p)
 }
}
function nearestBus(){return busStops.reduce((l,r)=>dist(l,player)<dist(r,player)?l:r)}
function busGuide(){
 if(ride||vehicle||room||metro||life.height||life.meal)return toast('Find a bus on foot');
 const p=nearestBus();
 if(dist(p,player)<6)return timetable(p);
 let bus=traffic.filter(t=>t.type==='bus'&&t.pose&&dist(t.pose,player)<31).sort((a,b)=>dist(a.pose,player)-dist(b.pose,player))[0];
 workPanel(busLabel(),'Follow a route to a shelter or flag a passing bus.',[[p.area+' stop · '+Math.ceil(dist(player,p))+' m',()=>setPoint(p)],...(bus&&role!=='police'?[['Flag nearby bus',()=>hail('bus',bus)]]:[]),['All stops',()=>{showMap(false);$('placeSearch').value='· Bus';refreshRoutes()}]])
}
function timetable(stop,service){return busList17(stop,service)}
function direct17(stop,service){
 if(vehicle||ride||life.meal||life.height)return toast('Board on foot');
 let choices=busStops.filter(q=>q!==stop).sort((a,b)=>dist(player,a)-dist(player,b));
 workPanel('PMPML · '+(stop?.area||'Flagged bus'),busLabel()+' · Direct service · Wallet ₹'+money+'\nChoose your stop. Routes and fares are fictional.',choices.map(p=>[p.area+' · '+Math.ceil(dist(player,p))+' m',()=>boardBus(stop||service.pose,p,service)]))
}
// Route only the passenger service over directed road segments. Walking directions stay unchanged.
function busRoute15(from,to,guideOnly=false){
 const first=nearestStreet(from.x,from.z),last=nearestStreet(to.x,to.z);
 const graph=new Map(),key=(x,z)=>x+','+z;
 const legal=(s,dir)=>{
  const allowed=r=>r.name==='Jangli Maharaj Road'?-1:1;
  if(s.r.oneway)return dir===allowed(s.r);
  // Old Mumbai Road shares a reversed segment with one-way JM Road.
  return !roadSegments.some(o=>o.r.oneway&&o.ax===s.bx&&o.az===s.bz&&o.bx===s.ax&&dir===allowed(o.r))
 };
 function add(a,b,s,u,v,dir){
  if(Math.abs(v-u)>.001&&!legal(s,dir))return;
  if(!graph.has(a))graph.set(a,[]);
  graph.get(a).push({b,s,u,v,dir,len:Math.abs(v-u)})
 }
 for(const s of roadSegments){
  const a=key(s.ax,s.az),b=key(s.bx,s.bz);
  add(a,b,s,0,s.L,1);add(b,a,s,s.L,0,-1);
  if(s.r===first.r&&s.start===first.start){
   add('start',b,s,first.along,s.L,1);add('start',a,s,first.along,0,-1);
   if(s.r===last.r&&s.start===last.start)add('start','end',s,first.along,last.along,Math.sign(last.along-first.along))
  }
  if(s.r===last.r&&s.start===last.start){
   add(a,'end',s,0,last.along,1);add(b,'end',s,s.L,last.along,-1)
  }
 }
 let queue=[{b:'start',cost:0,path:[]}],seen=new Set(),edges;
 while(queue.length){
  queue.sort((a,b)=>b.cost-a.cost);
  const node=queue.pop(),prev=node.path.at(-1);
  if(node.b==='end'){edges=node.path;break}
  const state=guideOnly?node.b:node.b+'@'+(prev?roadSegments.indexOf(prev.s)*2+(prev.dir>0):'');
  if(seen.has(state))continue;
  seen.add(state);
  for(const e of graph.get(node.b)||[]){
   const turn=prev?(prev.s.dx*e.s.dx+prev.s.dz*e.s.dz)*prev.dir*e.dir:1;
   if(!guideOnly&&turn<-.92&&prev.len>.01&&e.len>.01)continue;
   queue.push({b:e.b,cost:node.cost+e.len*(!guideOnly&&e.s.r.width<9?2.4:1)+(guideOnly?0:10)*(1-turn),path:node.path.concat(e)})
  }
 }
 if(guideOnly){
  if(!edges)return [];
  const points=[from,{x:first.px,z:first.pz},...edges.map(e=>({x:e.s.ax+e.v*e.s.dx,z:e.s.az+e.v*e.s.dz})),to];
  return points.filter((p,i)=>!i||dist(points[i-1],p)>.02)
 }
 if(!edges)return null;
 edges=edges.filter(e=>e.len>.01);
 if(!edges.length)return null;
 const points=[],crossings=[],run={points,crossings,length:0,edges};
 function append(q){
  const prev=points.at(-1),len=prev?dist(prev,q):0;
  if(prev&&len<.0001)return;
  run.length+=len;points.push({...q,d:run.length})
 }
 for(const e of edges){
  e.r=e.s.r;e.type='bus';e.lane=laneCenter15(e.r,e.dir,'bus',0);e.begin=0;e.end=e.len;
  e.pose=d=>roadPose(e,e.s.start+e.u+e.dir*d)
 }
 for(let i=1;i<edges.length;i++){
  const p=edges[i-1],e=edges[i];
  const dot=(p.s.dx*e.s.dx+p.s.dz*e.s.dz)*p.dir*e.dir;
  if(p.r!==e.r||dot<.8||Math.abs(p.v+p.s.start-e.u-e.s.start)>.01){
   const trim=Math.min(15,6+8*(1-dot));
   p.end-=Math.min(trim,p.len*.46);e.begin=Math.min(trim,e.len*.46)
  }
 }
 for(let i=0;i<edges.length;i++){
  const e=edges[i],s=e.s;
  if(i){
   const p=edges[i-1],start=run.length,A=p.pose(p.end),B=e.pose(e.begin);
   const k=dist(A,B)*(p.r===e.r&&(p.s.dx*e.s.dz-p.s.dz*e.s.dx)*p.dir*e.dir>0?.51:.4);
   // Hermite connection between the incoming and outgoing lane tangents.
   if(k>.001)for(let j=1;j<=48;j++){
    const t=j/48,u=1-t,c=u*u*(1+2*t),f=t*t*(1+2*u);
    const blend=(v,w,a,b)=>c*v+f*w+3*k*t*u*(t*Math.sin(b)-u*Math.sin(a));
    append({x:blend(A.x,B.x,A.a,B.a),z:blend(A.z,B.z,A.a+Math.PI/2,B.a+Math.PI/2)})
   }
   const x=s.ax+s.dx*e.u,z=s.az+s.dz*e.u;
   const others=roads.filter(r=>r!==p.r&&r.p.some(([u,v])=>Math.hypot(u-x,v-z)<.01));
   if(others.length){
    const j=p.r.crossings.find(j=>Math.abs(j.p-p.s.start-p.v)<.01);
    crossings.push({p:(start+run.length)/2,radius:j?.radius??Math.max(...others.map(r=>r.width/2))+.95,
     ns:j?.ns??(Math.abs(p.s.dz)>Math.abs(p.s.dx)),manual:j?.manual,road:p.r,station:p.s.start+p.v})
   }
  }
  e.at=run.length;
  const n=Math.ceil((e.end-e.begin)*2);
  for(let j=0;j<=n;j++)append(e.pose(e.begin+(e.end-e.begin)*j/n));
  e.until=run.length
 }
 busBends15(run);return run
}
function ridePose15(run,d){
 const pts=run.points;
 let lo=0,hi=pts.length-1;
 while(hi-lo>1){let m=(lo+hi)>>1;if(pts[m].d<d)lo=m;else hi=m}
 const a=pts[lo],b=pts[hi],t=clamp((d-a.d)/(b.d-a.d),0,1);
 const angle=a.yaw+t*Math.atan2(Math.sin(b.yaw-a.yaw),Math.cos(b.yaw-a.yaw));
 return {x:a.x+t*(b.x-a.x),z:a.z+t*(b.z-a.z),a:angle}
}
// Keep the full bus width on its side of bends. A long vehicle needs more
// inside clearance than a point following the painted lane centre.
function busBends15(run){
 const {points,edges}=run;
 let i=0;
 for(let n=0;n<points.length;n++){
  const p=points[n];
  while(i+1<edges.length&&p.d>edges[i].until)i++;
  const a=points[Math.max(0,n-2)],b=points[Math.min(points.length-1,n+2)];
  p.yaw=Math.atan2(a.x-b.x,a.z-b.z);
  const c=Math.cos(p.yaw),s=Math.sin(p.yaw);
  p.shift=0;
  for(let k=Math.max(0,i-1);k<=Math.min(edges.length-1,i+1);k++){
   const e=edges[k],seg=e.s;
   if(e.r.oneway||p.d<e.at-16||p.d>e.until+16)continue;
   if(run.crossings.some(j=>Math.abs(j.p-p.d)<j.radius+4.5))continue;
   const dot=(-s*seg.dx-c*seg.dz)*e.dir;
   if(dot<.38)continue;
   const along=(p.x-seg.ax)*seg.dx+(p.z-seg.az)*seg.dz;
   const side=((p.x-seg.ax)*seg.nx+(p.z-seg.az)*seg.nz)*e.dir;
   const cross=(c*seg.dx-s*seg.dz)*e.dir;
   for(const u of [-4.65,4.65]){
    const pos=along+e.dir*(dot*u+1.54*cross);
    if(pos<-.6||pos>seg.L+.6)continue;
    const edgeClear=e.dir*cross>0?(pos+.6)/(e.dir*cross):e.dir*cross<0?(seg.L+.6-pos)/(-e.dir*cross):Infinity;
    p.shift=Math.max(p.shift,Math.min(edgeClear,(.13-side+dot*1.54-cross*u)/dot))
   }
  }
 }
 for(let n=1;n<points.length;n++){
  const p=points[n],q=points[n-1];p.shift=Math.max(p.shift,q.shift-.23*(p.d-q.d))
 }
 for(let n=points.length-1;n>=0;n--){
  const p=points[n],q=points[n+1];
  if(q)p.shift=Math.max(p.shift,q.shift-.23*(q.d-p.d));
  p.x-=p.shift*Math.cos(p.yaw);p.z+=p.shift*Math.sin(p.yaw)
 }
}
function boardBus(from,to,service,ticket=null,transfer=false,auto=null){
 const covered=!transfer&&!auto&&(hasCityPass()||citizenLife().ending===1&&lateShift());
 const fee=transfer||covered?0:auto?.fare??15;
 if(ride||money<fee)return toast('You need ₹'+fee+' to board');
 const run=auto?.run||busRoute15(from,to);
 if(!run||run.length<2)return toast('No direct bus lane · choose another stop');
 // Only take the fare when there is space to board.
 const start=pickup181(run,auto?'auto':'bus',service);
 if(start===null)return toast('Parked vehicle at pickup · Walk to a clear stop');
 if(service)retire(service);releaseRide();money-=fee;if(covered)coverFare(15);if(auto)lesson182(5);player.speed=0;keysReset();cam=0;portraitMode=false;life.sitting=null;
 ride={type:auto?"auto":"bus",ticket,auto,r:run,dir:1,retired:0,delay:0,clock:0,mark:start,to,run,d:start,wait:transfer?1.25:ticket?.wait||1.25,speed:0,view:0};document.body.classList.add('riding');$('busHud').hidden=false;$('busView').textContent='Outside';$('busFinish').textContent=ticket?.remaining.length?'Next stop':'Skip to stop';
 $('prompt').style.display='none';resetFollow();advanceBus(0)
}
// Preview the bus corridor only as far as its current signal permits.
// A vehicle already in the corridor must be allowed to leave it.
function busPreview15(r){
 r.preview=[];
 let end=Math.min(r.run.length,r.d+Math.max(30,16+1.6*r.speed));
 for(const j of r.run.crossings){
  const stop=j.p-j.radius-extents[r.type][1];
  if(stop>=r.d-.28&&!junctionGreen15(j))end=Math.min(end,Math.max(r.d,stop))
 }
 for(let d=r.d+1;d<end+1;d+=1){
  const h=hull(ridePose15(r.run,Math.min(end,d)),r.type);
  h.l+=.51;r.preview.push(h)
 }
}
function busMerge15(t,here,h){
 if(!ride?.preview||Math.abs(h.x-player.x)>40||Math.abs(h.z-player.z)>40)return false;
 // No new overtakes into the sweep of a bus, including lateral lane changes.
 if(ride.preview.some(b=>intersects(here,b,.21)))return false;
 return ride.preview.some(b=>intersects(h,b,.21))
}
function busYield15(t,here){
 if(!ride?.preview||Math.abs(here.x-player.x)>44||Math.abs(here.z-player.z)>44)return Infinity;
 const bus=footprints.get(ride);
 if(bus&&bus.s*here.s+bus.c*here.c>.82){
  const behind=(here.x-bus.x)*bus.s+(here.z-bus.z)*bus.c;
  if(behind>bus.l&&Math.abs((here.x-bus.x)*bus.c-(here.z-bus.z)*bus.s)<5.8)return Math.max(0,behind-here.l-bus.l-.6)
 }
 const reach=Math.max(3,1.4+t.speedNow*t.speedNow/19);
 const front={...here,x:here.x-here.s*reach/2,z:here.z-here.c*reach/2,l:here.l+reach/2};
 let gap=Infinity;
 for(const h of ride.preview){
  if(intersects(h,here,.12))return Infinity;
  if(!intersects(h,front,.12))continue;
  const aligned=h.s*here.s+h.c*here.c;
  if(aligned>.85&&((here.x-player.x)*here.s+(here.z-player.z)*here.c)<-5)continue;
  // Stop before the first point of conflict, even on an oblique approach.
  let lo=0,hi=reach;
  for(let i=0;i<6;i++){
   let d=(lo+hi)/2;
   if(intersects(h,{...here,x:here.x-here.s*d/2,z:here.z-here.c*d/2,l:here.l+d/2},.12))hi=d;else lo=d
  }
  gap=Math.min(gap,Math.max(0,lo-.32))
 }
 return gap
}
function advanceBus(dt){
 const r=ride,L=r.run.length;if(r.dwell)return dwell17(r,dt);
 r.p=r.d;r.reason='';r.blocker=null;r.waitFor=null;r.red=false;r.clock+=dt;priority181(r);
 if(!r.auto&&!r.called&&L-r.d<62&&r.clock>1){
  r.called=true;
  if(life.city.voice&&window.speechSynthesis&&window.SpeechSynthesisUtterance){
   const i=life.city.lang||0;
   const u=new SpeechSynthesisUtterance(['Next stop, ','पुढील थांबा, ','अगला पड़ाव, '][i]+(r.to.area||r.to.name));
   u.lang=['en-IN','mr-IN','hi-IN'][i];u.volume=.63;speechSynthesis.speak(u)
  }
 }
 const line=redApproach(r);
 let space=Math.min(L-r.d,line),pace=0;
 if(space<L-r.d)r.reason='signal';
 // Follow a moving queue, braking at the bumper instead of demanding a whole free lane.
 for(let u=.25;u<=Math.min(22,space);u+=.5){
  const h=hull(ridePose15(r.run,r.d+u),r.type);
  if(!r.auto){h.x-=h.s*2;h.z-=h.c*2;h.l-=1.75;}
  const other=contact(h,r,.1);
  if(!other)continue;
  const b=footprints.get(other);
  pace=Math.max(0,(other.speedNow||0)*(b.s*h.s+b.c*h.c));
  r.blocker=other;r.reason=other.type;space=Math.max(0,u-.6);break
 }
 if(r.wait>0){r.wait-=dt;r.reason='boarding'}
 else{
  const target=Math.min(r.auto?15:13.5,Math.sqrt(pace*pace+17*space),pace+space*2);
  r.speed+=clamp(target-r.speed,-dt*9,dt*6);
  const goal=Math.min(L,r.d+line,r.d+dt*r.speed);
  while(r.d<goal){
   const next=Math.min(goal,r.d+.2),q=ridePose15(r.run,next);
   const blocker=contact(hull(q,r.type),r,.08);
   if(blocker){r.speed=0;r.blocker=blocker;r.reason=blocker.type;break}
   r.d=next
  }
  if(L-r.d<.12||r.blocker&&L-r.d<=extents[r.type][1])return endLeg17();
  unblock181(r,dt);

 }
 Object.assign(player,ridePose15(r.run,r.d),{speed:r.speed});
 r.speedNow=r.speed;placeBody(r,hull(player,r.type));busPreview15(r);
 stepTraffic(traffic,people,dt);
 $('busNow').textContent=(r.auto?'Auto · ₹'+Math.min(r.auto.fare,20+Math.ceil(r.d/15))+' / '+r.auto.fare+' · ':r.ticket?r.ticket.num+' · ':'')+(r.wait>0?'Boarding · ':r.reason==='signal'&&r.speed<.2?'Signal · ':'')+ (r.to.area||r.to.name)+'  ·  '+Math.ceil(L-r.d)+' m';
 $('busProgress').style.width=(100*r.d/L)+'%'
}
function getOff(){
 if(!ride)return;
 const dest=ride.to,byBus=!ride.auto;dropBody(ride);ride=null;let p=findSpace(dest,true);
 if(!p){p=findSpace({x:dest.x-Math.sin(dest.a)*2,z:dest.z-Math.cos(dest.a)*2},true)}
 Object.assign(player,p||dest,{speed:0,a:Number.isFinite(dest.a)?dest.a:0});keysReset();cam=0;resetFollow();
 if(waypoint===dest||waypoint?.kind==='bus')waypoint=null;
 if(dest.siteId)setPoint(get(dest.siteId));
 $('busHud').hidden=true;document.body.classList.remove('riding');promptClock=0;updateHUD();toast('Arrived · '+(dest.area||dest.name));if(byBus)busArrival()
}
function seatCamera(){
 const {pt}=model(player.x,player.z,player.a),eye=pt(-.48,2.12,-1.88),a=player.a+cam;
 if(ride.auto){let q=pt(-.37,1.54,1.19);return [q,[q[0]-Math.sin(a)*9,1.2,q[2]-Math.cos(a)*9]]}
 return [eye,[eye[0]-Math.sin(a)*9,1.39,eye[2]-Math.cos(a)*9]]
}
function busInterior(){
 const {B,pt}=model(player.x,player.z,player.a);
 if(ride.ticket&&(ride.dwell||ride.wait>0)){
  let progress=ride.dwell?1-ride.dwell/3.4:clamp(1-ride.wait/1.5,0,1);
  let q=pt(-1.95+progress*1.8,.55,-3.1+progress*.9);
  person(q[0],q[2],player.a-Math.PI/2,'b97542',life.clock*2,false,7)
 }
 B(0,.52,0,2.68,.1,9,'505856');B(0,3.07,0,2.66,.16,9,'d5d5c7');
 B(0,.59,-4.44,2.65,1,.13,'2a4e43');B(0,1.53,-4.24,2.65,.11,.57,'303b37');
 B(0,.6,4.4,2.66,2.55,.13,'476d61');
 board9(61,...pt(0,2.68,-4.33),2,.33,player.a);
 for(let side of [-1,1]){
  B(side*1.32,.54,0,.11,.88,9,'417966');B(side*1.32,2.8,0,.11,.37,9,'447667');
  B(side*.57,2.75,0,.07,.07,8.4,'faa447');
  for(let i=-4;i<=4;i+=2)B(side*1.29,1.42,i,.092,1.5,.105,'293c37');
  for(let i=0;i<4;i++){
   B(side*.88,.62,i+.3,.74,.51,.59,'1b6668');B(side*.88,1.13,i+.56,.76,.72,.13,'215454');
   B(side*.52,.53,i+.57,.055,2.24,.055,'f8b949');
   if(ride.ticket?i*2+(side>0?1:0)<ride.ticket.people:i%2===(side>0?1:0)){
    let q=pt(side*.88,0,i+.25);upperBody(actor(q[0],q[2],player.a,.98,1),1.19,0,outfit('',false,i+4),i,false,.03)
   }
  }
 }
 let p=pt(.78,0,-3.6);upperBody(actor(p[0],p[2],player.a,1,1),1.17,0,outfit('',false,2),2,false,.07);
 B(.77,.62,-3.41,.78,1.14,.38,'334345')
}
function busView(){if(ride){ride.view=1-ride.view;cam=0;resetFollow();$('busView').textContent=ride.view?'Seat view':'Outside'}}
