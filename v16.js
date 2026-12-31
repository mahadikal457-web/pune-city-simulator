'use strict';
const v16=(()=>{
 const modes=['Battery','Performance','Balanced','Quality','Cinematic'];
 const defaults={mode:'Balanced',steering:1,camera:1,lift:0,size:1,opacity:1,left:false,center:true,fps:false,shadows:true};
 const settings={...defaults},slot='pune.save',prefs='pune.v16.options';
 try{Object.assign(settings,JSON.parse(localStorage.getItem(prefs)))}catch{}
 if(!modes.includes(settings.mode))settings.mode='Balanced';
 const api={store:()=>save(false),shadows(){settings.shadows=shadowsEnabled;configure()},settings,steer:0,look:0,drive,camera,guide:routeInfo,options,tick,saves,recover,reset};
 let ceiling=0,low=0,full=false,reversing=0,saveAt=0,frames=0,sample=0,lastFrame=0,slow=0;
 function reset(){
  api.steer=reversing=0;api.look=0;$('prompt').onclick=interact;routeCache.end=null;saveAt=performance.now()+4000;
  last=performance.now();frameAvg=30;sample=last;frames=0;releaseRide();endDuel();
  $('v16continue').hidden=true;$('v16fps').hidden=true
 }
 function configure(){
  const i=modes.indexOf(settings.mode);
  ceiling=(compact()?[560,720,900,1100,1360]:[640,900,1152,1400,1720])[i];
  low=Math.min(ceiling,compact()?440:560);
  cap=ceiling;full=i===4;quality=i<2?'Low':i===4?'Ultra':'Auto';
  autoShadow=i>1;shadowsEnabled=settings.shadows;window.v14?.setLite(!full);
  frameAvg=30;tuneAt=performance.now();slow=0;
  document.body.classList.toggle('left16',settings.left);
  $('pad').style.opacity=settings.opacity;$('stick').style.marginBottom=(Number(settings.lift)||0)*80+'px';
  document.body.style.setProperty('--extraPad',Math.max(0,(settings.size-1)*176)+Number(settings.lift)*80+'px');
  for(const id of ['stick','buttons'])$(id).style.transform='scale('+settings.size+')';
  try{localStorage.setItem(prefs,JSON.stringify(settings))}catch{}
 }
 function tick(now,elapsed){
  if(!room&&!metro&&!ride&&Math.abs(player.x)<30&&Math.abs(player.z)<50)window.loadHeritage16?.();
  if(now>saveAt){if(safe())save(false);else saveAt=now+1500}
  if(lastFrame&&now-lastFrame>1800){sample=now;frames=0}
  lastFrame=now;frames++;
  $('v16fps').hidden=!settings.fps||scenic;
  if(now-sample>=800){
   $('v16fps').textContent=Math.round(frames*1000/(now-sample))+' fps · '+cap+' px · '+(full?'Full':quality==='Low'?'Eco':'Light');
   sample=now;frames=0
  }
  if(now-tuneAt<1650)return;
  tuneAt=now;
  if(frameAvg>38){
   slow++;
   if(full){full=false;window.v14?.setLite(true);quality='Auto';ceiling=Math.min(1152,ceiling);toast('Heavy effects paused for smoother play')}
   cap=Math.max(low,Math.min(ceiling,Math.round(cap*(frameAvg>55?.75:.88))));
   if(slow>=2||cap===low)autoShadow=false;
  }else if(frameAvg<25){
   slow=0;cap=Math.min(ceiling,cap+56);if(cap>=ceiling*.88&&quality!=='Low')autoShadow=true
  }else slow=0
 }
 function drive(dt,forward,max){
  const speed=player.speed;
  let goal=forward>0?max:forward<0?-Math.min(7,max*.45):0;
  if(forward<0&&speed>=0){
   reversing=speed>.1?0:reversing+dt;
   if(reversing<.26)goal=0
  }else if(forward>=0)reversing=0;
  const brake=forward*speed<0;
  const spec=roadSpec(vehicle),grip=weather==='Rain'?.76:1;
  const rate=brake?spec[2]*grip:!forward?5.7:spec[1]*(1-.36*Math.min(1,Math.abs(speed)/(max||1)))*grip;
  vehicle.braking=brake;
  vehicle.bob=Math.sin((vehicle.odometer||0)*1.1)*Math.min(.021,Math.abs(speed)*.0016)*(vehicle.variant==='luxury'?.4:1);
  if(brake)goal=0;
  const change=clamp(goal-speed,-rate*dt,rate*dt);
  player.speed+=change;
  const ease=1-Math.exp(-dt*6);
  vehicle.pitch=(vehicle.pitch||0)+(clamp(change/Math.max(dt,.001)*.009,-.13,.13)-(vehicle.pitch||0))*ease;
  vehicle.pan=(vehicle.pan||0)+(api.steer*clamp(speed*.104,0,1.24)-(vehicle.pan||0))*ease
 }
 function camera(dt){
  if(life.drag||keys.q||keys.r)api.look=performance.now();
  if(settings.center&&performance.now()-api.look>1150&&Math.abs(player.speed)>1)
   cam=Math.atan2(Math.sin(cam),Math.cos(cam))*Math.exp(-3.6*dt)
 }
 function routeInfo(p){
  if(!p||ride||room||metro)return;
  let text='Walk to destination';
  if(navPoints.length){
   let seconds=Math.max(1,Math.ceil(navDistance/(vehicle?11:4.2)));
   text=Math.round(navDistance)+' m · ~'+(seconds<60?seconds+'s':Math.ceil(seconds/60)+' min');
   let length=0;
   for(let i=1;i<navPoints.length-1;i++){
    let a=navPoints[i-1],b=navPoints[i],c=navPoints[i+1],u=b.x-a.x,v=b.z-a.z,x=c.x-b.x,z=c.z-b.z;
    length+=Math.hypot(u,v);
    if(length<5||dist(b,c)<2||i===navPoints.length-2)continue;
    let angle=Math.atan2(u*z-v*x,u*x+v*z);
    if(Math.abs(angle)>.65){text+=' · '+(Math.abs(angle)>2.7?'U-turn':angle>0?'Right':'Left')+' in '+Math.round(length)+' m';break}
   }
  }
  $('missionDistance').textContent=text;$('mInfo').textContent=text;
  $('mplace').textContent=(vehicle?Math.round(Math.abs(player.speed)*3.6)+' · ':'')+p.name
 }
 function options(){
  workPanel('Display & controls',settings.mode+' · '+cap+' px limit · '+(full?'Full effects':'Adaptive detail')+'\nO opens these settings. Cinematic reduces effects automatically if play slows.',[
   ['Graphics · '+settings.mode,()=>workPanel('Graphics','Battery and Performance disable live shadows. Balanced adapts to your device. Quality keeps extra detail. Cinematic adds heavy effects.',modes.map(m=>[(settings.mode===m?'✓ ':'')+m,()=>{settings.mode=m;configure();toast(m+' selected')}]))],
   ['Steering & touch',controlsPanel],['FPS meter · '+(settings.fps?'On':'Off'),()=>{settings.fps=!settings.fps;configure();options()}],
   ['Sun shadows · '+(settings.shadows?'Auto':'Off'),()=>{settings.shadows=!settings.shadows;configure();options()}],
   ['Reset settings',()=>{Object.assign(settings,defaults);configure();options()}]
  ])
 }
 function controlsPanel(){
  const cycle=(label,k,values)=>[label+' · '+Math.round(settings[k]*100)+'%',()=>{settings[k]=values[(values.indexOf(settings[k])+1)%values.length];configure();controlsPanel()}];
  const toggle=(label,k)=>[label+' · '+(settings[k]?'On':'Off'),()=>{settings[k]=!settings[k];configure();controlsPanel()}];
  workPanel('Steering & touch','Tap a setting to cycle through values. Hold Brake after stopping to reverse.',[
   cycle('Steering','steering',[.65,.85,1,1.2,1.4]),cycle('Swipe speed','camera',[.65,.8,1,1.25,1.5]),cycle('Joystick lift','lift',[0,.25,.5]),cycle('Pad size','size',[.85,1,1.12]),cycle('Opacity','opacity',[.55,.75,1]),toggle('Swap sides','left'),toggle('Auto-centre camera','center'),['Back',options]])
 }
 function recover(){
  if(!vehicle||servicing||ride)return;
  let ordered=roadSegments.map(s=>{let d=clamp((player.x-s.ax)*s.dx+(player.z-s.az)*s.dz,0,s.L);return {s,d,dist:Math.hypot(player.x-s.ax-d*s.dx,player.z-s.az-d*s.dz)}}).sort((a,b)=>a.dist-b.dist);
  for(const {s,d,dist:distance} of ordered){
   if(distance>65)break;
   for(let shift of [0,5,-5,10,-10,15,-15,20,-20])for(let dir of s.r.oneway?[s.r.name==='Jangli Maharaj Road'?-1:1]:[1,-1]){
    let k=clamp(d+shift,0,s.L),off=s.r.width*.23*dir;
    let q={x:s.ax+s.dx*k+s.nx*off,z:s.az+s.dz*k+s.nz*off,a:Math.atan2(-dir*s.dx,-dir*s.dz),speed:0};
    if(dist(q,player)<3||!driveClear(q))continue;
    Object.assign(vehicle,q);Object.assign(player,q);placeBody(vehicle);api.steer=cam=impactLock=impactShake=0;resetFollow();routeCache.end=null;
    return toast('Back on '+s.r.name)
   }
  }
  toast('No clear road nearby. Try again after traffic moves.')
 }
 const keep=['cut','case','hunger','water','bag','trash','carryBag','goods','boost','alcohol'];
 const vehicleKeys=['type','x','z','a','c','damage','damageEnd','fuel','capacity','dirt','electric','duty18','variant','plate','price','odometer','rented','insured','serviceAt','serviceDue','emi','balance','nextDue','coverEnd','milesSince','paintJob'];
 const pick=(o,list)=>Object.fromEntries(list.filter(k=>Object.hasOwn(o,k)).map(k=>[k,o[k]]));
 function safe(){return !room?.exchange&&!room?.demo183&&playing&&!ride&&!metro&&!deal&&!servicing&&!room?.treatment&&!room?.preparing&&!room?.served&&!life.meal&&!life.height&&!removal&&!duel}
 function snapshot(){
  let spot=room?.wild19?gateExit(localGate()):room?.parent?.returnPoint||room?.returnPoint||player;
  return {version:22,local:room?.local?{id:room.local,...pick(room.dining?.back||player,['x','z','a']),basket:room.basket}:null,atHome:room?.hub==="home"?room.id:null,sim:life.sim,city:life.city,date:Date.now(),role,avatar,money,rep,time,energy,weather,spring,player:pick(spot,['x','z','a']),
   vehicles:parked.map(o=>pick(o,vehicleKeys)),current:parked.indexOf(vehicle),life:pick(life,keep),
   done:[...completion],route:waypoint?.id,workCount,earned,publicFines,inspectionCount,gigIndex,guidedWork,phase,light,release,caseIndex,
   stalls:allStalls.filter(s=>s.checked||s.gone).map(s=>pick(s,['id','checked','gone','vacated','waitNotice'])),
   areas:Array.from(districts,([key,d])=>[key,d.care,d.value])}
 }
 function valid(d){
  const pos=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Number.isFinite(p.a)&&p.x>=minX&&p.x<=maxX&&p.z>=minZ&&p.z<=maxZ;
  const arr=Array.isArray;
  return (d?.version===16||d?.version===17||d?.version===18||d?.version===18.1||d?.version===18.2||d?.version===18.3||d?.version===18.4||d?.version===19||d?.version===19.1||d?.version===19.2||d?.version===19.3||d?.version===20||d?.version===21||d?.version===22)&&Object.hasOwn(roles,d.role)&&pos(d.player)&&['male','female'].includes(d.avatar)&&
   [d.date,d.money,d.rep,d.time,d.energy,d.workCount,d.earned,d.publicFines,d.inspectionCount,d.release,d.life?.water,d.life?.hunger,d.life?.trash,d.life?.boost,d.life?.alcohol].every(Number.isFinite)&&
   Number.isInteger(d.gigIndex)&&!!gigs[d.gigIndex]&&Number.isInteger(d.caseIndex)&&!!cases[d.caseIndex]&&[0,1,2,3].includes(d.phase)&&
   arr(d.vehicles)&&d.vehicles.length>=initialParked.length&&d.vehicles.length<=3000&&(d.role!=='municipal'||d.vehicles.some(v=>v?.type==='jcb'))&&
   d.vehicles.every(v=>pos(v)&&['jcb','car','auto','scooter','bus'].includes(v.type)&&typeof v.c==='string'&&['fuel','capacity','damage','dirt','damageEnd'].every(k=>v[k]==null||Number.isFinite(v[k])))&&
   Number.isInteger(d.current)&&d.current>=-1&&d.current<d.vehicles.length&&arr(d.life.bag)&&d.life.bag.every(i=>Object.hasOwn(foodList,i))&&arr(d.life.goods)&&d.life.goods.every(i=>typeof i==='string')&&
   arr(d.done)&&arr(d.stalls)&&d.stalls.every(s=>s&&typeof s.id==='string'&&Number.isFinite(s.waitNotice))&&arr(d.areas)&&d.areas.every(a=>arr(a)&&Number.isFinite(a[1])&&Number.isFinite(a[2]))
 }
 function read(){try{let d=JSON.parse(localStorage.getItem(slot));return valid(d)?d:null}catch{return null}}
 function save(manual){
  saveAt=performance.now()+20000;
  if(!safe()){if(manual)toast('Finish the current activity and save on the street');return false}
  try{
   let d=snapshot();if(!valid(d))throw Error('Invalid checkpoint');
   localStorage.setItem(slot,JSON.stringify(d));if(manual)toast('Game saved on this device');return true
  }catch(e){if(manual||!save.warned)toast('Save unavailable · Check browser storage');save.warned=true;return false}
 }
 // A saved kerb may now contain a stall or a wall. Keep vehicle indices,
 // upgrades and ownership intact, relocating only an obstructed footprint.
 function clearSavedParking(){
  for(const v of parked){
   if(!solid181(hull(v)))continue;
   const [half]=extents[v.type];
   for(let i=0;i<240;i++){
    const a=i*2.4,r=.12*i,x=v.x+Math.cos(a)*r,z=v.z+Math.sin(a)*r;
    if(obstacle(x,z,half)||pavementGap(x,z)<half+.14)continue;
    const n=nearestStreet(x,z),q={x,z,a:Math.atan2(-n.dx,-n.dz)},h=hull(q,v.type);
    if(solid181(h)||parked.some(p=>p!==v&&intersects(h,hull(p),.18))||
       places.some(p=>Math.hypot(p.x-x,p.z-z)<1.95))continue;
    Object.assign(v,q);break
   }
  }
 }
 function restore(d){
  if(!valid(d))return;d=migrate181(d);
  document.querySelector('input[name=avatar][value='+d.avatar+']').checked=true;
  $('spawnAt').value='default';start(d.role);
  money=d.money;rep=d.rep;time=d.time;energy=d.energy;weather=d.weather==='Rain'?'Rain':'Clear';spring=d.spring===1?1:0;
  Object.assign(life,pick(d.life,keep));life.sim=new18(d.sim);peopleReset();syncAccess();life.city=fresh17(d.city);if(life.city.parcel)life.shopBag=90;completion.clear();for(let id of d.done)completion.add(id);
  workCount=d.workCount;earned=d.earned;publicFines=d.publicFines;inspectionCount=d.inspectionCount;
  gigIndex=d.gigIndex;guidedWork=!!d.guidedWork;nextWork();phase=d.phase;light=d.light;release=d.release;caseIndex=d.caseIndex;
  for(let s of d.stalls){let o=allStalls.find(a=>a.id===s.id);if(o)Object.assign(o,pick(s,['checked','gone','vacated','waitNotice']))}
  for(let [key,care,value] of d.areas)if(districts.has(key))Object.assign(districts.get(key),{care,value});
  waypoint=get(d.route)||null;
  parked.splice(0,parked.length,...d.vehicles.map(v=>pick(v,vehicleKeys)));
  life.city.garage=[...new Set(life.city.garage.filter(i=>Number.isInteger(i)&&!!parked[i]))];
  for(const i of life.city.garage)if(!parked[i].plate)registerCar(parked[i],0);
  clearSavedParking();
  vehicle=parked[d.current]||null;
  player={...pick(vehicle||d.player,['x','z','a']),speed:0};
  crowdCells.clear();resetFleet();resetCrowds();startStreet();
  if(!vehicle)Object.assign(player,findSpace(player,true)||{});
  keysReset();resetFollow();if(['fc','area-kalyani'].includes(d.atHome)&&!vehicle&&dist(player,get(d.atHome))<18)enterHome18(get(d.atHome));
  const entry=d.local;
  if(!room&&role==='citizen'&&!vehicle&&entry&&typeof entry.id==='string'&&Object.hasOwn(localRooms,entry.id)&&dist(player,get(roundAddress(entry.id)[1]))<10){
   enterLocal(entry.id);
   if(room?.local&&[entry.x,entry.z,entry.a].every(Number.isFinite)&&entry.z<7.13&&localClear(entry.x,entry.z)){
    Object.assign(player,pick(entry,['x','z','a']));
    room.basket=room.basket.map((_,i)=>clamp(Math.floor(Number(entry.basket?.[i])||0),0,6))
   }
  }
  updateHUD();toast('Welcome back · '+roles[role].name)
 }
 function download(){
  let d=safe()?snapshot():read();if(!valid(d))return toast('Save on the street before exporting');
  let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'}));a.download='Pune-V22-'+d.date+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 function upload(){
  let el=document.createElement('input');el.type='file';el.accept='.json';
  el.onchange=async()=>{try{
   const f=el.files[0];if(!f||f.size>2000000)throw Error();
   const d=JSON.parse(await f.text());if(!valid(d))throw Error();
   if(confirm('Replace this run with the selected V16 through V22 backup?')){restore(d);save(true)}
  }catch{alert('Choose a valid Pune V16 through V22 backup file.')}}
  el.click()
 }
 function offline(){downloads19()}
 function saves(){
  let d=read();workPanel('Save & backup',(d?'Last save · '+new Date(d.date).toLocaleString():'No checkpoint yet')+'\nAutosaves every 20 seconds. Flat and neighbourhood visits resume indoors. Other visits resume outside. Finish travel or purchases to save again.',[
   ...(safe()?[['Save now',()=>save(true)]]:[]),['Export '+(safe()?'current game':'last checkpoint'),download],
   ...(d?[['Load last save',()=>{if(confirm('Discard unsaved changes and load this checkpoint?'))restore(d)}]]:[]),['Import backup',upload],...('serviceWorker' in navigator&&location.protocol!=='file:'?[['Keep game offline',offline]]:[])])
 }
 let d=read();
 if(!d){
  // Never discard a legacy slot or overwrite an unknown future format on boot.
  for(const v of [18.3,18.2,18.1,18,17,16]){
   try{let old=JSON.parse(localStorage.getItem('pune.v'+v+'.save'));
    if(valid(old)&&(!d||old.date>d.date))d=old
   }catch{}
  }
 }
 if(d&&d.version!==22){
  const upgraded={...migrate181(d),version:22};
  if(valid(upgraded)){
   d=upgraded;
   try{if(!localStorage.getItem(slot)||read())localStorage.setItem(slot,JSON.stringify(d))}catch{}
  }
 }
 if(d){$('v16continue').hidden=false;$('v16continue').textContent='Continue · '+roles[d.role].name+' · ₹'+d.money;$('v16continue').onclick=()=>restore(d)}
 $('v16import').onclick=upload;
 for(const b of document.querySelectorAll('[data-role]'))b.onclick=()=>{
  if(read()&&!confirm('Start a new game? The next autosave will replace your current checkpoint.'))return;
  start(b.dataset.role);launch182(b);save(false);
  if(!b.dataset.mode&&$('spawnAt').value==='default')toast(role==='citizen'?'Walk to Wada Chai · '+(compact()?'Tap Use':'Press F')+' for your first delivery':role==='police'?'Open Jobs to start your junction shift':'Inspect a stall · '+(compact()?'Tap Use':'Press F'))
 };
 $('roleBtn').addEventListener('click',()=>{$('v16continue').hidden=true;$('v16fps').hidden=true});
 document.addEventListener('keydown',e=>{
  if(!playing||ride||room?.treatment||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,select,textarea')||paused()||deal||servicing)return;
  if(e.key.toLowerCase()==='o')options();
  if(e.key==='F6'){e.preventDefault();save(true)}
 });
 addEventListener('pagehide',()=>{if(safe())save(false)});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&safe())save(false);last=performance.now()});
 let sizeTimer;addEventListener('resize',()=>{clearTimeout(sizeTimer);sizeTimer=setTimeout(configure,380)});
 $('spawnAt').addEventListener('change',()=>{if(['fort','temple'].includes($('spawnAt').value))window.loadHeritage16?.()});
 configure();return api
})();
