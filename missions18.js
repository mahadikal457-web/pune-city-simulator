// Stable catalogue order doubles as the save-file index.
const sections18=['Story','Careers','Neighbourhood','Encounters','Heritage lens','Food trail'],book18=[];
function add18(g,name,path,pay,data={}){book18.push({g,name,path:path.split(' '),pay,...data})}
const story18=[
 ['First keys','fc','Move into Flat 18',()=>room?.hub==='home',property18],
 ['A hot breakfast','fc','Cook at your kitchen',()=>sim18().food,property18],
 ['Rainy day fund','goodluck','Keep ₹100 in savings',()=>sim18().bank>=100,bank18],
 ['Student pass','area-garware area-anand','Collect library forms'],
 ['The first shift','fc','Complete a career shift first',()=>sim18().career,()=>list18(1)],
 ['Fresh colours','fashion fc','Change into a shirt at home',()=>life.city.shirt,property18],
 ['An editor calls','area-shivaji wada','Collect a photo brief'],
 ['Old city cover','temple','Take a street portrait',null,camera18],
 ['Market morning','mandaiMarket garden','Pick up fresh vegetables'],
 ['For the regulars','garden area-ruby','Pack staff lunches'],
 ['The interchange','metro-civil metro-pune','Trace the station link'],
 ['A spare seat','area-pune area-swargate','Escort a visitor'],
 ['A quieter afternoon','park','Photograph the river',null,camera18],
 ['A place of your own','fc','Install a furnishing',()=>sim18().decor.length,property18],
 ['On the road','bay2','Own a vehicle',()=>life.city.garage.length,garage18],
 ['Eastbound','area-kalyani mall airport','Collect a travel folder'],
 ['Lost and found','airport area-civil','Collect a lost bag'],
 ['A familiar face','area-civil area-pune','Return the recovered bag'],
 ['Neighbourhood watch','area-pmc area-sambhaji','Take a park survey'],
 ['Trading up','fc','Run your own tea counter',()=>sim18().shop,cafe18],
 ['First receipts','goodluck','Collect a café payout',()=>sim18().paid,cafe18],
 ['Senior shift','area-mangalwar','Finish three career shifts',()=>sim18().career>=3,()=>list18(1)],
 ['The deposit','metro-deccan','Save ₹500',()=>sim18().bank>=500,bank18],
 ['The deed','fc','Buy your flat',()=>sim18().flat,property18],
 ['Pune is home','wada mandaiMarket park fc','Collect the community album']
];
story18.forEach(([name,path,verb,test,open],i)=>add18(0,name,path,75+5*i,{verb,test,open}));
const trades18=[
 ['Auto driver','auto','Pick up passenger','bus4 bus5 bus0 bus6 bus8 bus9'],
 ['Taxi driver','car','Confirm booking','airport mall area-kalyani area-pune area-swargate airport'],
 ['PMPML driver','bus','Board passengers','bus4 bus5 bus0 bus2 bus3 bus8 bus6 bus9 bus10 bus12'],
 ['Food courier','','Collect order','garden area-ruby burger area-pune streetFood area-garware gateChai park'],
 ['Parcel courier','','Scan parcel','area-pune area-kalyani mall area-pmc area-shivaji area-khadki area-dapodi area-bund'],
 ['Traffic police','','Log traffic count','area-mangalwar bus5 bus9 bus6 area-civil'],
 ['Municipal officer','','Inspect site','area-pmc park mandaiMarket area-sambhaji area-pmc'],
 ['Ambulance','car','Collect patient','bus4 area-vanaz area-pune area-ruby bus6 area-ruby area-kalyani area-ruby'],
 ['Shopkeeper','','Order wholesale stock','mandaiMarket fc area-khadki fashion mandaiMarket mall area-range goodluck'],
 ['Tour guide','','Meet visitors','wada temple mandaiMarket park area-sambhaji'],
 ['Mechanic','','Collect tools','bay0 bus6 bay2 bus4 bay1 bus9 bay3 bus5'],
 ['Photographer','','Collect brief','fc wada area-pmc park goodluck temple area-shivaji mandaiMarket']
];
trades18.forEach(([trade,type,verb,route],i)=>{
 let a=route.split(' ');
 for(let k=0;k<(i<2?5:4);k++){
  let start=i===2?2*k:[0,1,5,6,9].includes(i)?k:2*k;
  add18(1,trade+' · '+(k+1),a.slice(start,start+(i===2?3:2)).join(' '),110+k*20+(type?45:0),{trade,type,verb})
 }
});
const stops18='fc goodluck area-garware area-sambhaji wada gateChai temple mandaiMarket fashion garden burger area-pune area-ruby area-bund area-kalyani mall airport area-yerawada area-mangalwar area-civil area-pmc area-shivaji area-anand area-ideal area-nalstop area-swargate area-khadki area-range area-bopodi park'.split(' ');
'Textbooks|A spare charger|Sports jerseys|Park saplings|Festival prints|Tea flask|Flowers|Produce crate|Altered kurta|Lunch carrier|Birthday meal|Left luggage|Thank-you cards|Seed packets|Office files|Gift wrapping|Cabin bag|Bus pass|Licence forms|Court copies|Water report|Rail tickets|Library return|Cricket kit|Exam notes|Travel pillow|Market basket|Repair parts|Picnic hamper|Sketchbook'.split('|').forEach((n,i)=>add18(2,n,stops18[i]+' '+stops18[(i+3+i%5)%30],70+10*(i%5),{verb:'Collect · '+n}));
const requests18=[
 ['I missed the bus.','Offer directions','Pay fare',15],['My phone is dead.','Show the route','Lend a charger',25],
 ['We need help setting up.','Arrange chairs','Buy supplies',30],['I forgot my lunch.','Share a recipe','Buy a meal',35],
 ['I need a water refill.','Find a tap','Buy water',10]];
'Student|Tea seller|Coach|Gardener|Visitor|Vendor|Pilgrim|Porter|Tailor|Chef|Baker|Commuter|Nurse|Jogger|Intern|Cashier|Traveller|Conductor|Clerk|Lawyer|Volunteer|Artist|Librarian|Cricketer|Tutor'.split('|').forEach((n,i)=>add18(3,n+' needs help',stops18[i],45,{request:requests18[i%5]}));
'wada temple mandaiMarket gateChai area-shivaji area-pune area-pmc area-garware goodluck park'.split(' ').forEach((p,i)=>add18(4,['Fort walls','Temple approach','Market colours','Old Pune tea','Railway shadows','Station crowd','Civic skyline','Campus life','Chowk traffic','River light'][i],p,65,{verb:'Take a photo'}));
'vada chai misal bhel mastani burger lime coffee sandwich fruit'.split(' ').forEach((dish,i)=>add18(5,foodList[dish][0],['garden','gateChai','streetFood','mandaiMarket','goodluck','burger','garden','fc','area-garware','area-sambhaji'][i],foodList[dish][1]+55,{dish}));
function contract18(i,k=0){
 if(i!==150)return book18[i];let a=k%30;
 return {g:1,name:'Dispatch #'+(k+1),trade:'Parcel courier',path:[stops18[a],stops18[(a+5+k%17)%30]],pay:100,verb:'Collect express parcel'}
}
function current18(){let s=sim18();return s&&contract18(s.active,s.seed)}
function goal18(){return get(current18()?.path[sim18().step])}
function rank18(){return ['Trainee','Regular','Senior','Lead'][[3,10,25].filter(n=>sim18().career>=n).length]}
function jobs18(){
 let s=sim18(),nearby=room||ride||metro?-1:book18.findIndex((j,i)=>j.g===3&&!s.done.includes(i)&&dist(player,get(j.path[0]))<25);
 app18('Missions · '+s.done.length+'/150',rank18()+' · Salary paid every 3 career shifts. Promotions at 3, 10 and 25.',[
 ...(current18()?[['Resume · '+current18().name,brief18]]:[]),
 ...(nearby>=0&&!current18()?[['Nearby · '+book18[nearby].name,()=>accept18(nearby)]]:[]),
 ...sections18.map((n,g)=>[n+'   '+s.done.filter(i=>book18[i].g===g).length+'/'+book18.filter(j=>j.g===g).length,()=>list18(g)]),
 ['Extra dispatch · ₹100',()=>accept18(150)],['Original jobs',()=>street18()&&openJobs()]])
}
function list18(g){
 let s=sim18(),next=book18.findIndex((j,i)=>!s.done.includes(i)&&j.g===0);
 if(!book18.some((j,i)=>j.g===g&&!s.done.includes(i)))return app18(sections18[g],'All assignments complete.',[['Take an extra shift',()=>accept18(150)]],jobs18);
 app18(sections18[g],g===0?'Complete chapters in order. You can switch missions and restart the unfinished one later.':'Choose an assignment. Press F or tap Task when you arrive.',book18.flatMap((j,i)=>j.g!==g||s.done.includes(i)||(!g&&i!==next)?[]:[[j.name+' · ₹'+j.pay+'   /   '+get(j.path[0]).name,()=>accept18(i)]]),jobs18)
}
function accept18(i){
 let s=sim18();if(s.active===i)return brief18();
 const startJob=()=>{s.active=i;s.step=0;log18('Accepted · '+current18().name);brief18()};
 if(current18())return app18('Switch assignment?','Progress on '+current18().name+' will reset. Completed work is safe.',[['Switch to '+contract18(i,s.seed).name,startJob]],brief18);startJob()
}
function near18(){return !!current18()&&!room&&!ride&&!metro&&dist(player,goal18())<(current18().type?24:12)}
function hud18(){
 let j=current18();if(!j)return;
 if(near18()){
  $('touchF').hidden=false;$('touchF').textContent='Task';$('mInfo').textContent='Task · '+j.name;
  $('missionTitle').textContent=j.name;$('objective').textContent='Press F to complete this stop'
 }else if(waypoint===goal18())$('objective').textContent=j.name+' · Press F at the marker'
}
function brief18(){
 let j=current18(),s=sim18();if(!j)return jobs18();
 app18(j.name,'₹'+j.pay+'   /   '+(s.step+1)+' of '+j.path.length+'\n'+j.path.map((id,i)=>(i<s.step?'✓ ':i===s.step?'→ ':'')+get(id).name).join('  ·  ')+'\n'+(j.test?j.verb+' · Check in at the marker.':j.type?'Use a '+(j.trade==='Ambulance'?'duty ambulance':j.type)+' at each stop.':'Press F or tap Task at the marker.'),[
 ...(near18()?[['Work at this stop',act18]]:[]),
 ['Follow route',()=>street18()&&setPoint(goal18())],...(j.type?[['Request duty vehicle',duty18]]:[]),
 ...(j.test?[[j.verb,j.open]]:[]),['Cancel assignment',()=>{if(waypoint===goal18())waypoint=null;s.active=-1;s.step=0;jobs18()}]],jobs18)
}
function duty18(){
 if(!street18()||vehicle||life.sitting||life.meal||life.height)return toast('Stand on the street on foot');
 let j=current18(),n=nearestStreet(player.x,player.z),v=parked.find(o=>o.duty18===j.trade);
 let anchors=[n];
 for(let t of [18,36,55])for(let [x,z] of [[0,t],[0,-t],[t,0],[-t,0]])anchors.push(nearestStreet(player.x+x,player.z+z));
 for(let n of anchors)for(let k of [0,-4,4,-8,8,-12,12,-16,16])for(let offset of [-2,2,0]){
  let q={x:n.px+n.dx*k+n.nx*offset,z:n.pz+n.dz*k+n.nz*offset,a:Math.atan2(-n.dx,-n.dz),type:j.type,c:j.type==='auto'?'262d35':j.type==='bus'?'287358':'e3e6dc',duty18:j.trade},h=hull(q);
  if(contact(h,v,.2)||hitsCrowd(h)||[-1,0,1].some(t=>obstacle(q.x+h.s*t*h.l,q.z+h.c*t*h.l,h.w)))continue;
  let clear;
  try{vehicle=v||q;clear=driveClear(q)}finally{vehicle=null}
  if(!clear)continue;
  releaseRide();if(!v){v={};parked.push(v)}Object.assign(v,q);tank(v);v.fuel=v.capacity;placeBody(v);vehicle=v;
  Object.assign(player,{x:v.x,z:v.z,a:v.a,speed:0});setPoint(goal18());return
 }
 toast('No space · Try a wider road')
}
function act18(){
 const j=current18(),s=sim18(),last=s.step===j.path.length-1;
 if(!near18())return brief18();
 if(vehicle&&Math.abs(player.speed)>1)return toast('Stop the vehicle first');
 if(j.type&&(vehicle?.type!==j.type||j.trade==='Ambulance'&&vehicle?.duty18!=='Ambulance'))return app18(j.trade,'Stop here in the assigned vehicle.',[['Request duty vehicle',duty18]],brief18);
 if(s.active===0)return enterHome18();
 if(j.test&&!j.test())return app18(j.name,j.verb+' then return to this stop.',[[j.verb,j.open]],brief18);
 if(j.request){
  let [line,help,give,c]=j.request;
  return app18(j.name,line,[[help+' · 15 min',()=>{time+=15;advance18()}],[give+' · ₹'+c+' · +2 reputation',()=>pay18(c,()=>{rep+=2;advance18()})]],brief18)
 }
 if(j.dish){
  if(vehicle||life.meal)return toast('Step out and finish any meal first');
  let [n,c]=foodList[j.dish];return app18('Pop-up tasting · '+n,'Pay ₹'+c+' and finish the serving to earn ₹'+j.pay+'.',[[ 'Taste · ₹'+c,()=>pay18(c,()=>{life.meal={item:j.dish,t:0,bite:0,amount:1,trail:s.active};player.speed=0})]],brief18)
 }
 if(j.g===4||s.active===7||s.active===12||(last&&j.trade==='Photographer'))return app18(j.name,'Frame the location in your street view.',[['Save photo & submit',()=>{camera18();advance18()}]],brief18);
 if(last&&['Shopkeeper','PMPML driver','Parcel courier','Mechanic','Traffic police','Municipal officer'].includes(j.trade)){
  let n=3+(s.active+s.seed)%8,m=2+s.day%6;
  const [question,answer]={
   Shopkeeper:['Change from ₹100 for '+m+' items at ₹'+n,100-m*n],
   'PMPML driver':[n+' passengers at ₹15 each. Total?',15*n],
   'Parcel courier':['Match shipping label PN-'+(100+n*7+m),100+n*7+m],
   Mechanic:['Tighten to the marked setting of '+(n*5)+' Nm',n*5],
   'Traffic police':[n+' cars and '+m+' autos. File vehicle count.',m+n],
   'Municipal officer':[n+' bins inspected, '+m+' more scheduled. Total?',n+m]
  }[j.trade];
  let choices=[answer-1,answer+2];choices.splice((m+n)%3,0,answer);
  return app18(j.trade,question,choices.map(v=>[String(v),()=>v===answer?advance18():toast('Check the figures · Try again')]),brief18)
 }
 const label=j.test?'Confirm milestone':last?(j.type?'Drop off passengers':'Complete handoff'):s.step?'Serve next stop':j.verb;
 app18(j.name,goal18().name+' · '+(last?'Final stop':'Next → '+get(j.path[s.step+1]).name),[[label,advance18]],brief18)
}
function advance18(){
 let j=current18(),s=sim18();if(!j)return;
 if(++s.step<j.path.length){setPoint(goal18());log18('Next · '+goal18().name);return}
 const prev=rank18(),i=s.active;let bonus=0;
 if(i===150){s.seed++;s.jobs++}else s.done.push(i);
 if(j.g===1){s.career++;if(s.career%3===0)bonus=75+25*[3,10,25].filter(n=>s.career>=n).length}
 money+=j.pay;earned+=j.pay+bonus;s.bank+=bonus;rep+=j.g===0?4:2;
 s.active=-1;s.step=0;waypoint=null;
 let msg='Wallet +₹'+j.pay+(bonus?' · Salary +₹'+bonus+' to savings':'')+(prev!==rank18()?' · Promoted to '+rank18():'');
 log18(j.name+' · '+msg);v16.store();
 app18('✓ '+j.name,msg+'\n'+s.done.length+' of 150 completed',[[j.g===0?'Next chapter':'More assignments',()=>list18(j.g)],['Resume play',()=>{}]])
}
