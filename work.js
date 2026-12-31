const roles={
 citizen:{name:'Citizen',title:'Neighbourhood deliveries',steps:[]},
 police:{name:'Traffic Police',title:'Deccan junction duty',steps:[]},
 municipal:{name:'Municipal Officer',title:'Footpath clearance',steps:[]}
};
const gigs=[['fc','streetFood','Collect the tea order','Deliver to the FC Road cart',85],['streetFood','goodluck','Pick up a snack parcel','Meet the customer at Goodluck Chowk',120],['mandaiMarket','garden','Collect vegetables at Mandai','Deliver to Garden Vada Pav',185],['garden','burger','Pick up a lunch order','Deliver to Camp Burger',115],['fashion','fc','Pick up a clothing parcel','Deliver to FC Road',230]];
let workCount=0,publicFines=0,earned=0,light='red',release=0,caseIndex=0,noticeTime=0,removal=0,lookAt=null;
const cases=[
 ['Helmet check','The orange scooter rider passed the checkpoint without a helmet.','No helmet','Red light','Clear rider',500],
 ['Signal camera','The helmeted rider crossed the stop line while the light was red.','No helmet','Red light','Clear rider',900],
 ['Routine check','Helmet secured. Green light when the rider crossed.','No helmet','Red light','Clear rider',0]
];
const sites=[],allStalls=[];
let guidedWork=false,gigIndex=0,streetInspection=null,inspectionCount=0;
function prepWork(){
 for(const v of vendorSpots){
  if(pavementGap(v.x,v.z)>=1.7)continue;
  Object.assign(v,vergePoint(v.x,v.z,1.7,(x,z)=>
   !vendorSpots.some(o=>o!==v&&Math.hypot(o.x-x,o.z-z)<3.2)&&
   !solids.concat(extras).some(b=>Math.abs(x-b.x)<b.w/2+1.6&&Math.abs(z-b.z)<b.d/2+1.6)));
  for(const p of places)if(p.stall===v){p.x=v.x;p.z=v.z}
 }
 const fc=vendorSpots.filter(v=>v.z<-15&&v.x<-150).sort((a,b)=>a.z-b.z);
 const getCart=(x,z)=>[...vendorSpots].sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))[0];
 for(const [i,v] of [getCart(-190,-59),getCart(12,80),getCart(216,115)].entries()){
  let p={id:'cart'+i,kind:'municipal',name:['FC Road cart','Mandai stall','Camp cart'][i],short:'Inspection',x:v.x,z:v.z,district:nearestStreet(v.x,v.z).r.district,action:'Inspect cart',v};
  sites.push(p);allStalls.push(p);places.push(p);v.site=p;p.legal=false;
 }
 for(const [i,v] of vendorSpots.entries())if(!v.site){
  const p={id:'stall-'+i,kind:'municipal',name:['Fruit cart','Tea stall','Clothing stall','Snack cart','Market stall'][v.i%5]+' '+(i+1),short:'Stall',x:v.x,z:v.z,district:nearestStreet(v.x,v.z).r.district,action:'Inspect stall',v,legal:i%4!==0};
  allStalls.push(p);places.push(p);v.site=p;
 }
 let q=places.find(p=>p.id==='streetFood'),v=getCart(-186,-40);q.x=v.x;q.z=v.z;
 places.push({id:'checkpoint',x:-82,z:1,name:'Rider checkpoint',kind:'police',district:'Deccan',action:'Check rider'});
}
function resetWork(){
 guidedWork=false;gigIndex=0;streetInspection=null;inspectionCount=0;workCount=earned=publicFines=caseIndex=phase=noticeTime=removal=release=0;light='red';signalClear=false;
 for(let s of allStalls){s.gone=false;s.vacated=false;s.checked=false;s.waitNotice=0;s.action='Inspect footpath permit'}
 $('workDialog').classList.add('hidden');$('workStats').hidden=false;
 nextWork();
 if(role==='municipal')positionLoader(sites[0]);
}
function nextWork(){
 phase=0;waypoint=null;
 const [a,b,c,d,pay]=gigs[gigIndex%gigs.length];
 roles.citizen.steps=[[a,c],[b,d+' · Earn ₹'+pay]];
 roles.police.steps=[['signal','Set a green signal for JM Road and Laxmi Road in turn.'],['checkpoint','Review the stopped rider at the checkpoint.'],['signal','File the shift report · Salary ₹180']];
 let site=sites[workCount%sites.length];
 roles.municipal.steps=[[site.id,'Inspect the '+site.name+'.'],[site.id,'Serve notice and wait for the vendor to leave.'],[site.id,'Enter the yellow loader with E, then clear the empty stall with F.']];
 const loader=parked.find(v=>v.type==='jcb');if(guidedWork&&role==='municipal'&&loader&&vehicle!==loader)positionLoader(site);
 if(role==='municipal'&&workCount>=sites.length)phase=3;
}
function positionLoader(site){
 let n=nearestStreet(site.x,site.z),dx=site.x-n.px,dz=site.z-n.pz;
 let loader=parked.find(v=>v.type==='jcb');if(!loader||vehicle===loader)return false;
 let old={...loader},indexed=footprints.has(loader);
 if(!indexed){Object.assign(loader,{x:n.px+dx*.36,z:n.pz+dz*.36,a:Math.atan2(-dx,-dz)});return true}
 for(let k of [0,-3,3,-6,6,-9,9,-13,13])for(let off of [.36,.1,-.3,.58]){
  let q={x:n.px+dx*off+n.dx*k,z:n.pz+dz*off+n.dz*k,a:Math.atan2(-n.dx,-n.dz)},h=hull(q,'jcb');
  if(contact(h,loader,.2)||hitsCrowd(h)||intersects(h,hull(player),.25))continue;
  let free=true;for(let side of [-1,0,1])for(let end of [-1,0,1])if(obstacle(q.x+h.c*side*h.w*.8+h.s*end*h.l*.85,q.z-h.s*side*h.w*.8+h.c*end*h.l*.85,.26))free=false;
  if(!free)continue;Object.assign(loader,q);placeBody(loader);return true
 }
 Object.assign(loader,old);return false
}
function shiftPay(amt,msg){
 civicAction();earned+=amt;money+=amt;rep+=10;workCount++;
 if(role==='municipal'&&vehicle){enter()}
 if(role==='citizen')life.carryBag=false;if(role==='citizen')gigIndex=(gigIndex+1)%gigs.length;lesson182(7);gain182(25);guidedWork=false;nextWork();toast(msg+' · +₹'+amt);updateHUD();
}
function workPanel(title,desc,buttons){
 $('workDialog').classList.remove('atlas','tawa','stylist','quantityBoard','chapterCard','board182','chat183');
 $('workDialog').classList.remove('phone18','grid18');keysReset();$('workTitle').textContent=title;$('workText').textContent=desc;let row=$('workActions');row.replaceChildren();row.scrollTop=0;$('workDialog').querySelector('.dialog').scrollTop=0;
 for(const [name,fn] of buttons){let b=document.createElement('button');b.textContent=name;b.onclick=()=>{$('workDialog').classList.add('hidden');fn();keysReset();updateHUD()};row.append(b)}
 $('workDialog').classList.remove('hidden');
}
function takeTask(p){
 let active=activeTask()?.[0]===p.id;
 if(!active)return false;
 if(role==='citizen'){
  parcel183(true);
 }else if(role==='police'){
  if(phase===0){
   workPanel('Control the junction',light==='jm'?'JM Road has a green light. Release the other queue.':light==='east'?'Laxmi Road has a green light. Release the other queue.':'Release each direction once. The opposing approach will stop.',[['JM Road green',()=>changeLight('jm')],['Laxmi Road green',()=>changeLight('east')]]);
  }else if(phase===1){
   let [title,desc,...decisions]=cases[caseIndex],valid=caseIndex;
   workPanel(title,desc+' Choose the correct action. Fines go to the city.',decisions.slice(0,3).map((name,i)=>[i===2?name:'Fine · '+name,()=>{
    if(i!==valid){rep=Math.max(0,rep-2);toast('Evidence mismatch. Check the rider again.');return}
    const fine=decisions[3];publicFines+=fine;phase++;waypoint=null;toast(fine?'Challan issued · ₹'+fine+' to the city':'No offence · Rider released');
   }]))
  }else{light='red';release=0;caseIndex=(caseIndex+1)%cases.length;shiftPay(180,'Duty complete')}
 }else{
  if(phase===0)workPanel('Footpath inspection','The marked cart extends beyond the approved area. Record the obstruction before issuing a notice.',[['Record inspection',()=>{phase=1;p.action='Serve removal notice';waypoint=null;toast('Inspection recorded')} ]]);
  else if(phase===1){if(noticeTime>0){toast('Waiting for the vendor to move clear.');return}noticeTime=3.2;p.action='Wait for the vendor';toast('Notice served · Clearing the area')}
  else if(vehicle?.type!=='jcb')toast('Use E beside the yellow loader to get in.');
  else if(dist(p,player)>10)toast('Drive closer to the marked cart.');
  else if(!removal&&p.vacated){removal=2;let a=Math.atan2(player.x-p.x,player.z-p.z);if(!contact(hull({...vehicle,a}),vehicle)){vehicle.a=player.a=a;placeBody(vehicle)}player.speed=0;toast('Removing the empty stall…')}
 }
 return true;
}
function changeLight(dir){
 light=dir;release|=dir==='jm'?1:2;
 if(release===3){phase=1;waypoint=null;toast('Both queues released · Check the rider')}
 else toast((dir==='jm'?'JM Road':'Laxmi Road')+' released · F to change signal')
}
function stepWork(dt){
 if(role!=='municipal')return;
 for(let stall of allStalls)if(stall.waitNotice>0){stall.waitNotice=Math.max(0,stall.waitNotice-dt);if(!stall.waitNotice){stall.vacated=true;stall.action='Remove empty stall';toast('Vendor has moved clear')}}
 if(streetInspection&&removal>0){removal=Math.max(0,removal-dt);if(!removal){streetInspection.gone=true;if(waypoint===streetInspection)waypoint=null;streetInspection=null;civicAction();earned+=210;money+=210;inspectionCount++;rep+=5;toast('Footpath reopened · +₹210')}return}
 let s=guidedWork?sites[workCount]:null;if(!s)return;
 if(noticeTime>0){noticeTime=Math.max(0,noticeTime-dt);if(!noticeTime){s.vacated=true;s.action='Remove empty stall';phase=2;toast('Vendor clear · Use E to enter the loader')}}
 if(removal>0){removal=Math.max(0,removal-dt);if(!removal){s.gone=true;shiftPay(210,'Footpath reopened')}}
}
function drawWork(){
 if(role==='police'&&guidedWork&&dist(player,get('signal'))<100){
  for(let side of [-1,1]){
   let x=-90+side*7,z=side*7;box(x,0,z,.2,4,.2,'364344');box(x,3,z,.75,1.55,.75,'1f2a30');
   let go=light===(side>0?'jm':'east');box(x,go?3.05:4,z,.8,.42,.8,go?'40e996':'f34e41')
  }
  if(phase===1){car({...dutyScooter,bare:caseIndex===0})}
  else for(let x of [-82.9,-82,-81.1]){
   box(x,.025,1,.34,.08,.34,'292f35');pyramid(x,.1,1,.3,.59,.3,'ec6225',8);box(x,.32,1,.176,.086,.176,'fff8ee')
  }
 }
 for(const p of allStalls)if(!p.gone&&dist(player,p)<100){
  const s=removal>0&&(p===streetInspection||guidedWork&&p===sites[workCount])&&p.vacated?removal/2:1;
  if(p.v.canopy)continue;
  if(s===1)staticStall(p.x,p.z,p.v.a,p.v.i);
  else{box(p.x,0,p.z,2.4*s,1.4*s,1.6,'815c42');box(p.x,1.65*s,p.z,3*s,.22,2*s,'be7629');for(let i=-2;i<=2;i++)box(p.x+i*.5,.15,p.z+s,.25,.25,.6,'c5a17e')}
  if(role==='municipal'&&activeTask()?.[0]===p.id){for(let a of [-1,1])plane(p.x+a*1.8,p.z,.22,4,'ffb231',.127)}
 }
}
function buy(p,skipVisit=false){
 if(!skipVisit&&role==='citizen'&&!vehicle&&['streetFood','mandaiMarket','goodluck'].includes(p.id)){
  let id=({streetFood:'cafe',mandaiMarket:'market',goodluck:'office'})[p.id];
  return app18(p.name,'Walk inside or use the street counter.',[['Enter '+localRooms[id][0],()=>enterLocal(id)],['Street counter',()=>buy(p,true)]],null)
 }
 if(p.kind==='region')return travel19(p.region,p.stop);if(venue17(p))return;if(p.id==='temple'||p.id==='wada')return visitGate(p);if(bays.includes(p))return serviceMenu(p);if(p.kind==="bus")return timetable(p);if(p.id==="gateChai")return gateMenu(p);
 if(p.kind==='mall'||p.kind==='airport')return enterHall(p);
 if(p.kind==='food')return p.id==='streetFood'?buyFood(p):enterBusiness({...p,kind:'restaurant'});
 if(p.kind==='restaurant'||p.kind==='shop')return enterBusiness(p);
 if(p.kind==='municipal'){
  if(role==='municipal')return inspectStall(p);
  if(vehicle)return toast('Park and step out to order');
  if(/^(Clothing|Market) stall/.test(p.name))return visitUnit({name:p.name,kind:p.name.startsWith('Clothing')?0:4});
  return buyFood({...p,kind:'food'})
 }
 if(p.kind==='club')return enterClub(p);
 if(p.kind==='shop'&&money>=p.price){life.shopBag=60;life.phone=false}
 if(p.price&&money<p.price){toast('Insufficient funds · Complete a job to earn more');return}
 if(p.price)money-=p.price;

 if(p.id==='park')energy=Math.min(100,energy+15);
 if(!completion.has(p.id)){rep++;completion.add(p.id)}
 if(waypoint===p)waypoint=null;
 toast(p.action+' · Done');updateHUD()
}
function interact(skipLocal=false){if(servicing||room?.treatment||ride)return;
 if(deal||!playing||paused())return;
 if(life.meal||life.height)return;
 if(room?.heritage)return visitAction();
 if(hall())return hallMenu();
 if(room)return room.kind==='club'?(player.x>4?buyFood(room):clubActions()):businessMenu();
 if(life.sitting)return sitStreet();
 if(metro){metroInteract();return}
 if(roundDoor())return enterLocal(roundDoor());
 if(nearCast())return streetScene();if(near18())return act18();
 const local=skipLocal===true?null:meetLocal();if(local)return talkFriend(local.i);if(role==='citizen'&&activeTask()&&dist(player,get(activeTask()[0]))<9)return takeTask(get(activeTask()[0]));if(homeDoor182())return door182();let p=nearPlace();if(!p){if(actionNear())return useLifeAction();toast('Move closer to a marker');return}
 if(p.id==='auto'&&role==='citizen')return auto17();
 if(p.kind==='region')return travel19(p.region,p.stop);
 if(p.kind==='metro'){enterMetro(p.station);return}
 if(takeTask(p))return;
 if(p.kind==='police'){if(role==='police')return openJobs();return}
 if(p.kind==='municipal'&&role==='municipal')return inspectStall(p);
 buy(p)
}
function paused(){return ['helpOverlay','bigMap','workDialog','metroChooser','start'].some(id=>!$(id).classList.contains('hidden'))}
function workHud(){
 $('workStats').textContent='Earned ₹'+earned+(role==='police'?'   ·   City fines ₹'+publicFines:'   ·   '+workCount+(role==='citizen'?(workCount===1?' delivery':' deliveries'):' cleared'));
 if(role==='municipal')$('workStats').textContent='Earned ₹'+earned+' · '+inspectionCount+' stalls cleared';
 let task=activeTask();
 if(task&&role==='municipal'&&phase===2&&!vehicle){let l=parked.find(v=>v.type==='jcb');$('objective').textContent='Enter the loader with E · '+Math.round(dist(player,l))+' m away'}
 if(task&&role==='police'&&phase===0&&release)$('objective').textContent='Change to '+(light==='east'?'JM Road':'Laxmi Road')+' green with F.';
}

function openJobs(){
 if(room||metro||!playing)return;
 const actions=[['Free roam / cancel route',()=>{guidedWork=false;waypoint=null;releaseRide();toast('Free roam')}]];
 if(role==='citizen'){
  if(guidedWork&&phase===1)actions.unshift(['Continue delivery',()=>{waypoint=null;toast('Deliver your parcel') }]);
  else for(let i=0;i<gigs.length;i++){let g=gigs[i];actions.push(['Deliver from '+get(g[0]).name+' · ₹'+g[4],()=>{gigIndex=i;guidedWork=true;nextWork();toast('Delivery accepted · Collect parcel') }])}
 }else if(role==='police'){
  actions.push(['Start junction shift · ₹180',()=>{guidedWork=true;nextWork();toast('Shift started')}],['Flag nearest vehicle',()=>hail()]);
 }else{
  actions.push(['Guide to nearest stall',()=>{let p=allStalls.filter(p=>!p.gone&&!p.checked).sort((a,b)=>dist(a,player)-dist(b,player))[0];if(p){waypoint=p;toast('Inspect '+p.name)}}]);
  actions.push(['Locate loader',()=>{let v=parked.find(v=>v.type==='jcb');if(v){waypoint={...v,name:'Municipal loader',action:'Enter the loader',kind:'vehicle'};toast('Route to loader')}}]);
 }
 workPanel('Jobs & free roam',guidedWork?(activeTask()?.[1]||'Active shift'):'Explore, shop or accept work when you want.',actions)
}
function inspectStall(p){
 if(p.gone)return toast('Stall already cleared');
 if(vehicle&&vehicle.type!=='jcb')return toast('Park first to inspect');
 if(p.waitNotice>0)return toast('Notice served · Wait for vendor to move');
 if(p.vacated){
  if(vehicle?.type==='jcb'){
   if(dist(player,p)>10)return toast('Drive closer to the empty stall');
   if(!removal){streetInspection=p;removal=2;player.speed=0;toast('Clearing the empty stall…')}return
  }
  return workPanel(p.name,'Vendor has moved. Use the municipal loader to clear the obstruction.',[['Request loader nearby',()=>{toast(positionLoader(p)?'Loader dispatched to the road':'No clear space for loader · Locate existing loader')}],['Locate existing loader',()=>{let v=parked.find(v=>v.type==='jcb');waypoint={...v,name:'Municipal loader',kind:'vehicle',action:'Enter loader'} }]])
 }
 if(vehicle)return toast('Exit the loader before inspecting');
 workPanel(p.name,'Fictional permit inspection · '+(p.legal?'Valid permit. Within designated space.':'No valid pitch permit. Obstruction recorded.'),p.legal?
 [['Record compliant stall',()=>{if(!p.checked){p.checked=true;civicAction(.4);earned+=35;money+=35;rep++;}if(waypoint===p)waypoint=null;toast('Compliant stall · No removal')}]]:
 [['Serve notice',()=>{p.checked=true;p.waitNotice=3.2;p.action='Wait for vendor';guidedWork=false;toast('Notice served · Wait for vendor')}],['Leave stall',()=>{}]])
}
function inspectDriver(){
 const t=requested;if(!t||!t.pose)return;
 if(t.speedNow>.1||dist(t.pose,player)>7){toast(stopPrompt());return}
 if(t.checked)return workPanel('Traffic stop','This driver was already checked.',[['Release',releaseRide]]);
 if(!t.documents){let n=Math.floor(rnd()*5);t.documents={licence:n!==1,registration:n!==2,insurance:n!==3,puc:n!==4}}
 const labels={licence:'Driving licence',registration:'Registration certificate',insurance:'Insurance',puc:'PUC certificate'};
 const d=t.documents,missing=Object.keys(d).filter(k=>!d[k]),done=()=>{t.checked=true;releaseRide()};
 function review(){
  let text=Object.keys(labels).map(k=>labels[k]+': '+(d[k]?'Presented':'Missing')).join('\n');
  let actions=missing.map(k=>['Issue simulated challan · '+labels[k],()=>{if(t.checked)return;civicAction();publicFines+=500;money+=65;earned+=65;rep+=2;done();toast('Challan issued · ₹500 to city · Duty pay ₹65')}]);
  actions.push([missing.length?'Release without challan':'Clear compliant driver',()=>{if(!missing.length){civicAction(.4);earned+=30;money+=30;rep++}done();toast('Driver released')}]);
  workPanel('Vehicle documents',text+'\nFictional game fines and licence status.',actions)
 }
 workPanel('Stop '+t.type,'Driver has stopped. Ask for their documents.',[['Request licence and documents',review],['Release vehicle',releaseRide]])
}
