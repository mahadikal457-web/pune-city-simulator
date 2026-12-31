let nearestAmbulance=500,serviceTimer=0,workNoise=0;
function assignService(fleet){
 for(let [i,r] of roads.entries()){
  const t=fleet.filter(t=>t.r===r);
  r.routine={};for(let kind of ['metro','shop','visit','bus','food','park','campus']){
   let best=Infinity;
   for(let p of places)if(p.kind===kind||
     kind==='campus'&&p.kind==='visit'&&/College|School|Library/.test(p.name)||
     kind==='park'&&p.kind==='visit'&&/Udyan|Walk|Garden|Playground/.test(p.name))for(let s of r.segments){
    let n=clamp((p.x-s.ax)*s.dx+(p.z-s.az)*s.dz,0,s.L),d=(p.x-s.ax-s.dx*n)**2+(p.z-s.az-s.dz*n)**2;
    if(d<best){r.routine[kind]=s.start+n;best=d}
   }
  }
  for(let j=0;j<t.length;j++){t[j].commuter=j%6===4;t[j].reserve=j%9===6}
 }
}
function routine(p,dt){
 if(!p.r.routine)return;
 if(p.alertUntil>life.clock){p.speed=1.86;return}
 let h=time%1440/60,k=h<6||h>21?'bus':h<10?['metro','bus','campus','shop'][p.id%4]:h<14?'food':h<17?'park':h<19?'metro':'shop';
 if(weather==='Rain'&&p.id%3)k='shop';
 else if(p.id%7===0)k=h<12?'campus':h<18?'food':'bus';
 else if(p.id%5===0)k=h<10?'bus':h<16?'shop':'park';
 const windowIndex=Math.floor((time+3*p.id)/48);
 if(windowIndex%3===1&&p.id%3!==0&&weather!=='Rain')k=['food','bus','shop','park'][p.id%4];
 if(p.routine!==k||p.routeRoad!==p.r||p.visitWindow!==windowIndex){
  p.visitWindow=windowIndex;
  p.routine=k;p.routeRoad=p.r;p.goal=p.r.routine[k]??p.r.routine.visit;
  if(p.goal!=null)p.goal=clamp(p.goal+(p.id%5-2)*1.31,.7,p.r.length-.7);
  if(p.goal!=null&&Math.abs(p.goal-p.p)>3)p.dir=Math.sign(p.goal-p.p);
  p.dwell=0;p.speed=(.92+(p.id%5)*.116)*(k==='metro'?1.23:1)*(weather==='Rain'?1.17:1)
 }
 if(!p.dwell&&Math.abs(p.goal-p.p)<2&&!p.escape){p.wait=(k==='food'?7:k==='park'?10:k==='bus'?4:2)+p.id%4;p.dwell=1}
}
function serviceTick(){
 nearestAmbulance=500;
 const rescue=traffic.filter(t=>t.pose&&t.service==='ambulance');
 for(let t of rescue)nearestAmbulance=Math.min(nearestAmbulance,dist(player,t.pose));
 const hour=time%1440/60;
 for(let t of traffic){
  t.offShift=t.commuter&&!busyHour()||t.reserve&&(hour<6||hour>21);
  if(!t.pose)continue;
  if(t.offShift&&dist(player,t.pose)>110&&t!==requested){retire(t);continue}
  t.yielding=false;
  if(t.service==='ambulance')continue;
  for(let a of rescue){
   if(t.r!==a.r||t.dir!==a.dir)continue;
   let diff=(t.p-a.p)*a.dir;
   if(diff> -3&&diff<24){t.yielding=true;break}
  }
  if(t.service==='refuse'&&t!==requested&&t.pauseAt!==Math.floor(t.p/90)){
   let can=wastePoints.find(b=>dist(t.pose,b)<5);
   if(can){t.pauseAt=Math.floor(t.p/90);t.hitPause=2.4;can.picked=life.clock;let d=districts.get(t.r.district);if(d)d.care=Math.min(10,d.care+.15)}
  }
 }
 for(let p of people){
  let h=time%1440/60,d=dist(player,p);
  if(d<65||p.fall)continue;
  let hide=p.id%5===1&&!busyHour()||((h>21||h<6)&&p.id%3!==0);
  if(p.live&&hide){crowdCells.get(p.cell)?.delete(p);p.live=false;p.offShift=true}
  if(!hide&&p.offShift&&footClear(p.x,p.z,p)){p.live=true;p.offShift=false;moveBody(p,p.x,p.z)}
 }
 workNoise=Math.max(0,1-Math.hypot(player.x-287,player.z-142)/83);
}
function serviceBody(v){
 const {B,pt}=model(v.x,v.z,v.a);
 let ambulance=v.service==='ambulance',refuse=v.service==='refuse',color1=ambulance?'f1eee7':refuse?'277965':'d78431';
 if(v.service==='cycle'){
  for(let k of [-1,1]){
   let d=k*.72;
   for(let i=0;i<10;i++){
    let a=i*Math.PI/5,b=(i+1)*Math.PI/5;
    beam11(pt(0,.41+.35*Math.sin(a),d+.35*Math.cos(a)),pt(0,.41+.35*Math.sin(b),d+.35*Math.cos(b)),.043,'252d35')
   }
   beam11(pt(0,.4,d),pt(0,.76,0),.065,'e37544')
  }
  B(0,.81,-.56,.075,.39,.09,'3d413f');B(0,1.18,-.56,.71,.061,.08,'3a4344');
  if(v.rider||v.controlled)seatedDriver({...v,bare:false},true);return
 }
 B(0,.37,-1.27,1.91,1.14,1.43,ambulance?'efe6db':'d6a74c');
 B(0,1.4,-1.22,1.87,.7,1.36,'364856');B(0,2.08,-1.26,1.96,.11,1.42,color1);
 B(0,.49,.83,1.99,1.98,2.61,color1);
 for(let k of [-1,1]){
  B(k,.89,.8,.06,.19,2.53,ambulance?'d43839':'e5c999');
  if(ambulance){B(k,1.55,.59,.04,.52,.16,'cf2135');B(k,1.73,.59,.05,.16,.54,'cf2135')}
  for(let e of [-1,1])B(k*.94,.09,e*1.36,.21,.64,.59,'272b2f');
  B(k*.76,.79,2.15,.29,.18,.078,v.braking?'ff4532':'96352d')
 }
 if(ambulance)B(0,2.25,-1.29,1.18,.18,.27,Math.sin(life.clock*17)>0?'ff4040':'54b4ff');
 if(refuse){B(0,1.24,2.16,1.56,.97,.16,'223431');B(0,v.pace<.4?.4+.24*Math.sin(life.clock*5):1.13,2.21,1.45,.22,.26,'b6afa3')}
}
function tramRails(){
 for(let z of [34.2,35.8])strip(-560,z,-320,z,.16,.083,'606364');
 strip(-560,35,-320,35,4,.03,'887e72');
 for(let x=-558;x< -319;x+=18){box(x,0,32,.13,6,.14,'444849');box(x,5.4,33.55,.115,.1,3.3,'343c3d');addFixture(x,32,.19,.19)}
 box(-440,5.48,35,240,.042,.044,'3d393b');
 strip(-320,35,-320,54,2.9,.01,'b49b7c');
 places.push({id:'tram',x:-322,z:39,kind:'visit',name:'West tram promenade',short:'Tram walk',district:'Western Pune',action:'Watch the experimental tram'})
}
let tramBody={type:'bus',x:-340,z:35,a:Math.PI/2};
function tramStep(){
 let x=-440+106*Math.cos(life.clock*.084);
 let h=hull({...tramBody,x});h.l=6;h.w=1.3;
 if(contact(h,tramBody)||hitsCrowd(h)||(!vehicle&&intersects(h,hull(player))))return;
 tramBody.x=x;placeBody(tramBody,h)
}
// Junction signals follow the same clearance and green intervals used for the queue.
const signalPoles=[];
function addSignals(avoid){
 for(let r of roads)for(let j of r.crossings){
  if(j.manual||r.width<7.2||j.p<j.radius+1)continue;
  let p=roadPoint(r,j.p-j.radius-1.3,r.width*.5+.64);
  if(avoid(p.x,p.z,1.6)||signalPoles.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<5)||nearestStreet(p.x,p.z).dd<r.width*.5+.2)continue;
  let {B}=model(p.x,p.z,p.a);
  B(0,.04,0,.115,3.4,.115,'454741');
  B(0,.14,0,.41,.93,.36,'686e65');
  B(0,2.54,0,.44,1.16,.34,'202527');
  B(0,3.7,.12,.51,.06,.59,'242b2c');
  addFixture(p.x,p.z,.48,.43,p.a);
  signalPoles.push({...p,j,B})
 }
}
function drawServices(inView){
 for(let q of signalPoles)if(inView(q,1)&&dist(player,q)<64){
  let green=junctionGreen15(q.j);
  let amber=q.j.ns?flowTime>=7.5&&flowTime<8.5:flowTime>=13.5&&flowTime<14.5;
  let active=green?0:amber&&!ride?.signals?.has(q.j.key)?1:2;
  for(let k=0;k<3;k++)q.B(0,2.64+.34*k,.18,.23,.22,.05,k===active?['53f19b','ffbd36','ff4637'][k]:'393938')
 }

 let p=tramBody;
 if(dist(player,p)<162){metroCoach(p.x,p.z,p.a,true,0);box(p.x,3.35,p.z,.12,2.1,.18,'485054')}
 for(let b of wastePoints)if(b.picked!=null&&life.clock-b.picked<2&&inView(b)&&dist(b,player)<35)box(b.x,1.24,b.z,.69,.09,.58,'65b7a7');
}
function resetTown(){
 for(let p of spills)p.fall=null;spills.clear();
 for(let p of people){p.fighting=false;p.offShift=false;p.routine=null;p.dwell=0}
 for(let d of districts.values()){d.care=d.visits=0;d.value=52}
 for(let b of wastePoints)b.picked=null;
 lastBell=-20;processDistricts.next=0;serviceTimer=0;nearestAmbulance=500;workNoise=0
}
function townTick(dt){
 recoverPeople(dt);tramStep();bell();processDistricts(dt);
 if((serviceTimer-=dt)<=0){serviceTimer=.42;serviceTick()}
}
function responsiveLane(t,other){
 if(t.yielding)return Math.sign(t.lane||t.dir)*(t.r.width*.5-extents[t.type][0]-.23)-t.lane;
 if(t.service==='cycle')return Math.sign(t.lane||t.dir)*(t.r.width*.5-.88)-t.lane;
 if(other&&other.pose&&t.r.width>8&&other.speedNow<t.speed-1&&other.dir===t.dir&&(t.type==='scooter'||t.type==='auto')&&t.r===other.r){
  const edge=t.r.width/2-extents[t.type][0]-.25;
  t.pass=life.clock+1.4;
  t.passLane=clamp(other.lane+other.offset-Math.sign(other.lane||1)*(extents[other.type][0]+extents[t.type][0]+.42),-edge,edge)-t.lane
 }
 return life.clock<t.pass?t.passLane:0
}
