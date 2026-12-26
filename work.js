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
const sites=[];
function prepWork(){
 const fc=vendorSpots.filter(v=>v.z<-15&&v.x<-150).sort((a,b)=>a.z-b.z);
 const getCart=(x,z)=>[...vendorSpots].sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))[0];
 for(const [i,v] of [getCart(-190,-59),getCart(12,80),getCart(216,115)].entries()){
  let p={id:'cart'+i,kind:'municipal',name:['FC Road cart','Mandai stall','Camp cart'][i],short:'Inspection',x:v.x,z:v.z,district:nearestStreet(v.x,v.z).r.district,action:'Inspect cart',v};
  sites.push(p);places.push(p);v.site=p;
 }
 let q=places.find(p=>p.id==='streetFood'),v=getCart(-186,-40);q.x=v.x;q.z=v.z;
 places.push({id:'checkpoint',x:-82,z:1,name:'Rider checkpoint',kind:'police',district:'Deccan',action:'Check rider'});
}
function resetWork(){
 workCount=earned=publicFines=caseIndex=phase=noticeTime=removal=release=0;light='red';signalClear=false;
 for(let s of sites){s.gone=false;s.vacated=false;s.action='Inspect footpath permit'}
 $('workDialog').classList.add('hidden');$('workStats').hidden=false;
 nextWork();
}
function nextWork(){
 phase=0;waypoint=null;
 const [a,b,c,d,pay]=gigs[workCount%gigs.length];
 roles.citizen.steps=[[a,c],[b,d+' · Earn ₹'+pay]];
 roles.police.steps=[['signal','Set a green signal for JM Road and Laxmi Road in turn.'],['checkpoint','Review the stopped rider at the checkpoint.'],['signal','File the shift report · Salary ₹180']];
 let site=sites[workCount%sites.length];
 roles.municipal.steps=[[site.id,'Inspect the '+site.name+'.'],[site.id,'Serve notice and wait for the vendor to leave.'],[site.id,'Enter the yellow loader with E, then clear the empty stall with F.']];
 const loader=parked.find(v=>v.type==='jcb');if(role==='municipal'&&loader&&vehicle!==loader)positionLoader(site);
 if(role==='municipal'&&workCount>=sites.length)phase=3;
}
function positionLoader(site){
 let n=nearestStreet(site.x,site.z),dx=site.x-n.px,dz=site.z-n.pz;
 let loader=parked.find(v=>v.type==='jcb');Object.assign(loader,{x:n.px+dx*.36,z:n.pz+dz*.36,a:Math.atan2(-dx,-dz)});placeLoaderSafely(loader);
}
function shiftPay(amt,msg){
 earned+=amt;money+=amt;rep+=10;workCount++;
 if(role==='municipal'&&vehicle){enter()}
 nextWork();toast(msg+' · +₹'+amt);updateHUD();
}
function workPanel(title,desc,buttons){
 keysReset();$('workTitle').textContent=title;$('workText').textContent=desc;let row=$('workActions');row.replaceChildren();
 for(const [name,fn] of buttons){let b=document.createElement('button');b.textContent=name;b.onclick=()=>{$('workDialog').classList.add('hidden');fn();keysReset();updateHUD()};row.append(b)}
 $('workDialog').classList.remove('hidden');
}
function takeTask(p){
 let active=activeTask()?.[0]===p.id;
 if(!active)return false;
 if(role==='citizen'){
  let [a,b,c,d,pay]=gigs[workCount%gigs.length];
  workPanel(p.name,phase?'The customer is waiting. Complete the handoff for ₹'+pay+'.':'Delivery to '+get(b).name+' · ₹'+pay+' on arrival.',[
   [phase?'Deliver parcel':'Accept delivery',()=>{if(phase)shiftPay(pay,'Delivery completed');else{phase=1;waypoint=null;toast('Collected · '+get(b).name)}}],
   [p.action,()=>buy(p)]
  ]);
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
 let s=sites[workCount];if(!s)return;
 if(noticeTime>0){noticeTime=Math.max(0,noticeTime-dt);if(!noticeTime){s.vacated=true;s.action='Remove empty stall';phase=2;toast('Vendor clear · Use E to enter the loader')}}
 if(removal>0){removal=Math.max(0,removal-dt);if(!removal){s.gone=true;shiftPay(210,'Footpath reopened')}}
}
function drawWork(){
 if(role==='police'&&dist(player,get('signal'))<100){
  for(let side of [-1,1]){
   let x=-90+side*7,z=side*7;box(x,0,z,.2,4,.2,'364344');box(x,3,z,.75,1.55,.75,'1f2a30');
   let go=light===(side>0?'jm':'east');box(x,go?3.05:4,z,.8,.42,.8,go?'40e996':'f34e41')
  }
  if(phase===1){car({...dutyScooter,bare:caseIndex===0})}
  else for(let x of [-82.9,-82,-81.1]){
   box(x,.025,1,.34,.08,.34,'292f35');pyramid(x,.1,1,.3,.59,.3,'ec6225',8);box(x,.32,1,.176,.086,.176,'fff8ee')
  }
 }
 for(const p of sites)if(!p.gone&&dist(player,p)<100){
  const s=removal>0&&p.vacated?removal/2:1;
  if(s===1)staticStall(p.x,p.z,p.v.a,p.v.i);
  else{box(p.x,0,p.z,2.4*s,1.4*s,1.6,'815c42');box(p.x,1.65*s,p.z,3*s,.22,2*s,'be7629');for(let i=-2;i<=2;i++)box(p.x+i*.5,.15,p.z+s,.25,.25,.6,'c5a17e')}
  if(role==='municipal'&&activeTask()?.[0]===p.id){for(let a of [-1,1])plane(p.x+a*1.8,p.z,.22,4,'ffb231',.127)}
 }
}
function buy(p){
 if(p.kind==='food')return buyFood(p);
 if(p.kind==='club')return enterClub(p);
 if(p.kind==='shop'&&money>=p.price){life.shopBag=60;life.phone=false}
 if(p.price&&money<p.price){toast('Insufficient funds · Complete a job to earn more');return}
 if(p.price)money-=p.price;

 if(p.id==='park')energy=Math.min(100,energy+15);
 if(!completion.has(p.id)){rep++;completion.add(p.id)}
 if(waypoint===p)waypoint=null;
 toast(p.action+' · Done');updateHUD()
}
function interact(){
 if(!playing||paused())return;
 if(life.meal||life.height)return;
 if(room)return player.x>4?buyFood(room):clubActions();
 if(life.sitting)return sitStreet();
 if(metro){metroInteract();return}
 let p=nearPlace();if(!p){if(actionNear())return useLifeAction();toast('Move closer to a marker');return}
 if(p.kind==='metro'){enterMetro(p.station);return}
 if(takeTask(p))return;
 if(['police','municipal'].includes(p.kind)){toast('Follow the highlighted task first');return}
 buy(p)
}
function paused(){return ['helpOverlay','bigMap','workDialog','metroChooser','start'].some(id=>!$(id).classList.contains('hidden'))}
function workHud(){
 $('workStats').textContent='Earned ₹'+earned+(role==='police'?'   ·   City fines ₹'+publicFines:'   ·   '+workCount+(role==='citizen'?(workCount===1?' delivery':' deliveries'):' cleared'));
 let task=activeTask();
 if(task&&role==='municipal'&&phase===2&&!vehicle){let l=parked.find(v=>v.type==='jcb');$('objective').textContent='Enter the loader with E · '+Math.round(dist(player,l))+' m away'}
 if(role==='police'&&phase===0&&release)$('objective').textContent='Change to '+(light==='east'?'JM Road':'Laxmi Road')+' green with F.';
}
