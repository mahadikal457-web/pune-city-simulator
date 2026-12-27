// Playable direct services over the compressed game road network. Fares and stops are fictional.
const busStops=[];
let ride=null;
function transitStops(){
 for(let [name,x,z] of [['Shaniwar Wada',-27,-18],['Rasta Peth',78,-6],['Kasba Peth',32,7],['Mandai',-12,73],['FC Road',-181,-68],['Deccan',-136,13],['Camp',210,53],['Camp Burger',225,119],['Swargate',35,152],['Pune Station',183,-98],['Kalyani Nagar',514,-260],['Ramwadi',580,-420],['Phoenix Marketcity',705,-420],['Airport',628,-671],['Kasarwadi',-360,-825],['PCMC',-517,-1142],['Vanaz',-502,121],['River tram',-318,64]]){
  let s=nearestStreet(x,z),stop;
  outer:for(let delta of [0,6,-6,12,-12,19,-19])for(let side of [1,-1]){
   let at=Math.max(.5,Math.min(s.r.length-.5,s.start+s.along+delta));
   let p=roadPoint(s.r,at,(s.r.width/2+1.27)*side);
   if(places.some(q=>Math.hypot(q.x-p.x,q.z-p.z)<4.3)||solids.some(q=>Math.abs(p.x-q.x)<q.w*.5+2&&Math.abs(p.z-q.z)<q.d*.5+2))continue;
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
 workPanel('City bus · ₹15','Follow a route to a shelter or flag a passing bus.',[[p.area+' stop · '+Math.ceil(dist(player,p))+' m',()=>setPoint(p)],...(bus&&role!=='police'?[['Flag nearby bus',()=>hail('bus',bus)]]:[]),['All stops',()=>{showMap(false);$('placeSearch').value='· Bus';refreshRoutes()}]])
}
function timetable(stop,service){
 if(vehicle||ride||life.meal||life.height)return toast('Board on foot');
 let choices=busStops.filter(q=>q!==stop).sort((a,b)=>dist(player,a)-dist(player,b));
 workPanel('PMPML · '+(stop?.area||'Flagged bus'),'Direct service · ₹15 per trip · Wallet ₹'+money+'\nChoose your stop. Routes and fares are fictional.',choices.map(p=>[p.area+' · '+Math.ceil(dist(player,p))+' m',()=>boardBus(stop||service.pose,p,service)]))
}
function boardBus(from,to,service){
 if(ride||money<15)return toast('You need ₹15 to board');
 const route=routeBetween(from,to).slice(1,-1);
 if(route.length<2)return toast('Already nearby');
 let track=[route[0]];
 for(let i=1;i<route.length-1;i++){
  let a=route[i-1],b=route[i],c=route[i+1],r=Math.min(5,dist(a,b)*.32,dist(b,c)*.32);
  if(r<.05)continue;
  let k=r/dist(a,b),l=r/dist(b,c);
  for(let j=0;j<=6;j++){
   let t=j/6,u=k*(1-t)**2,v=l*t*t;track.push({x:b.x+(a.x-b.x)*u+(c.x-b.x)*v,z:b.z+(a.z-b.z)*u+(c.z-b.z)*v})
  }
 }
 track.push(route.at(-1));
 let run={segments:[],length:0};
 for(let i=1;i<track.length;i++){
  let a=track[i-1],b=track[i],len=dist(a,b);if(len<.04)continue;
  run.segments.push({start:run.length,L:len,ax:a.x,az:a.z,dx:(b.x-a.x)/len,dz:(b.z-a.z)/len});run.length+=len
 }
 if(!run.length)return;
 if(service)retire(service);releaseRide();money-=15;player.speed=0;keysReset();cam=0;portraitMode=false;life.sitting=null;
 ride={to,run,d:0,wait:1.25,speed:0,view:0};document.body.classList.add('riding');$('busHud').hidden=false;$('busView').textContent='Outside';
 $('prompt').style.display='none';resetFollow();advanceBus(0)
}
function advanceBus(dt){
 let r=ride,L=r.run.length;
 if(r.wait>0)r.wait-=dt;
 else{
  r.speed=Math.min(r.speed+dt*5,16,Math.sqrt(9*(L-r.d))+.82);
  r.d+=dt*r.speed;
  if(r.d>=L)return getOff()
 }
 const a=pathPoint(r.run,Math.max(0,r.d-2.1)),b=pathPoint(r.run,Math.min(L,r.d+2.1)),p=pathPoint(r.run,r.d);
 let angle=Math.atan2(a.x-b.x,a.z-b.z);
 Object.assign(player,{x:p.x-Math.cos(angle)*1.66,z:p.z+Math.sin(angle)*1.66,a:angle,speed:r.speed});
 stepTraffic(traffic,people,dt);time+=dt*1.45;
 $('busNow').textContent=(r.wait>0?'Boarding · ':'')+r.to.area+'  ·  '+Math.ceil(L-r.d)+' m';
 $('busProgress').style.width=(100*r.d/L)+'%'
}
function getOff(){
 if(!ride)return;
 let dest=ride.to;ride=null;let p=findSpace(dest,true);
 if(!p){p=findSpace({x:dest.x-Math.sin(dest.a)*2,z:dest.z-Math.cos(dest.a)*2},true)}
 Object.assign(player,p||dest,{speed:0,a:dest.a});keysReset();cam=0;resetFollow();
 if(waypoint?.kind==='bus')waypoint=null;
 $('busHud').hidden=true;document.body.classList.remove('riding');promptClock=0;updateHUD();toast('Arrived · '+dest.area)
}
function seatCamera(){
 const {pt}=model(player.x,player.z,player.a),eye=pt(-.48,2.12,-1.88),a=player.a+cam;
 return [eye,[eye[0]-Math.sin(a)*9,1.39,eye[2]-Math.cos(a)*9]]
}
function busInterior(){
 const {B,pt}=model(player.x,player.z,player.a);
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
   if(i%2===(side>0?1:0)){
    let q=pt(side*.88,0,i+.25);upperBody(actor(q[0],q[2],player.a,.98,1),1.19,0,outfit('',false,i+4),i,false,.03)
   }
  }
 }
 let p=pt(.78,0,-3.6);upperBody(actor(p[0],p[2],player.a,1,1),1.17,0,outfit('',false,2),2,false,.07);
 B(.77,.62,-3.41,.78,1.14,.38,'334345')
}
function busView(){if(ride){ride.view=1-ride.view;cam=0;resetFollow();$('busView').textContent=ride.view?'Seat view':'Outside'}}
