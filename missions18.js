// Stable catalogue order doubles as the save-file index.
const sections18=['Story','Careers','Neighbourhood','Encounters','Heritage lens','Food trail'],book18=[];
function add18(g,name,path,pay,data={}){book18.push({g,name,path:path.split(' '),pay,...data})}
const story18=[
 ['First keys','fc','Check the bed and choose a shirt in Flat 18',()=>room?.hub==='home',property18],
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
 if(i!==150)return book18[i];
 const repeat=life.sim?.cityLife?.dayJob;
 if(repeat&&trades18[repeat-1]){
  const options=book18.filter(j=>j.trade===trades18[repeat-1][0]);
  return {...options[k%options.length],name:trades18[repeat-1][0]+' · Return '+(k+1)}
 }
 let a=k%30;
 return {g:1,name:'Dispatch #'+(k+1),trade:'Parcel courier',path:[stops18[a],stops18[(a+5+k%17)%30]],pay:level182()>=4?130:100,verb:'Collect express parcel'}
}
function current18(){let s=sim18();return s&&contract18(s.active,s.seed)}
function goal18(){return get(current18()?.path[sim18().step])}
function rank18(){return ['Trainee','Regular','Senior','Lead'][[3,10,25].filter(n=>sim18().career>=n).length]}
function accept18(i){
 if(room?.scene183)return toast('Leave the visit before switching jobs');
 let s=sim18();if(s.active===i)return brief18();
 const startJob=()=>{s.cityLife.dayJob=s.cityLife.shiftDay=s.cityLife.errors=0;if(i<25&&s.venture.on&&s.venture.step<10)pauseStory();s.active=i;s.step=0;log18('Accepted · '+current18().name);startRoute182()};
 if(current18())return app18('Switch assignment?','Progress on '+current18().name+' will reset. Completed work is safe.',[['Switch to '+contract18(i,s.seed).name,startJob]],brief18);startJob()
}
function near18(){return !!current18()&&!room&&!ride&&!metro&&dist(player,goal18())<(current18().type?24:12)}
function hud18(){
 let j=current18();if(!j)return;
 if(near18()){
  $('touchF').hidden=false;$('touchF').textContent='Task';$('mInfo').textContent='Task · '+j.name;
  $('missionTitle').textContent=j.name;$('objective').textContent=(compact()?'Tap Task':'Press F')+' · '+action183()
 }else if(waypoint===goal18())$('objective').textContent=j.name+(compact()?' · Tap Task at the marker':' · Press F at the marker')
}
function brief18(){
 let j=current18(),s=sim18();if(!j)return jobs18();
 if(s.active<=1&&room?.id==='fc'&&room.hub==='home'){
  const task=s.active?'Find kitchen':s.bed184?'Find wardrobe':'Find bed';
  return app18(j.name,chapter184(s.active)+'₹'+j.pay+' · '+task,[[task,flat184],['Pause assignment',()=>{s.active=-1;s.step=0;room.pin=null;jobs18()}]],jobs18)
 }
 app18(j.name,(j.g===0?chapter184(s.active):'')+'₹'+j.pay+'   /   '+(s.step+1)+' of '+j.path.length+'\n'+j.path.map((id,i)=>(i<s.step?'✓ ':i===s.step?'→ ':'')+get(id).name).join('  ·  ')+'\n'+(j.test?j.verb+' · Check in at the marker.':j.type?'Use a '+(j.trade==='Ambulance'?'duty ambulance':j.type)+' at each stop.':'Press F or tap Task at the marker.'),[
 ...(near18()?[['Work at this stop',act18]]:[]),
 ['Follow route',()=>leave182(()=>setPoint(goal18()))],...(j.type?[['Request duty vehicle',()=>leave182(duty18)]]:[]),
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
 if(j.type&&(vehicle?.type!==j.type||j.trade==='Ambulance'&&vehicle?.duty18!=='Ambulance'))return app18(j.trade,'Stop here in the assigned vehicle.',[['Request duty vehicle',()=>leave182(duty18)]],brief18);
 if(s.active===0||s.active===1&&!s.food)return enterHome18();
 if(s.active===3)return campus183(goal18());
 if(j.g===1&&!s.step&&!s.cityLife.shiftDay){
  const i=trades18.findIndex(t=>t[0]===j.trade);
  if(i>=0)return careerExercise(i,()=>{s.cityLife.shiftDay=1;act18()},()=>s.cityLife.errors++)
 }
 if(isParcel183())return parcel183(false);
 if(j.request)return encounter183();
 if(j.test&&!j.test())return app18(j.name,j.verb+' then return to this stop.',[[j.verb,j.open]],brief18);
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
 if(j.g===1&&level182()>=8)bonus=50;
 if(j.g===1){s.career++;if(s.career%3===0)bonus+=75+25*[3,10,25].filter(n=>s.career>=n).length}
 let premium=0;
 if(j.g===1){
  const id=trades18.findIndex(t=>t[0]===j.trade);
  if(id>=0){premium=workBonus(id)+(s.cityLife.errors?0:15);creditWork(id,j.pay+premium)}
  s.cityLife.dayJob=s.cityLife.shiftDay=s.cityLife.errors=0
 }
 money+=j.pay+premium;earned+=j.pay+premium+bonus;s.bank+=bonus;rep+=j.g===0?4:2;
 s.active=-1;s.step=0;waypoint=null;gain182(j.g===0?45:j.g===1?40:25);if(j.g!==0)lesson182(7);
 let msg='Wallet +₹'+(j.pay+premium)+(bonus?' · Salary +₹'+bonus+' to savings':'')+(prev!==rank18()?' · Promoted to '+rank18():'');
 if(j.g===0&&i<24){msg+='\n'+chapter184(i+1);log18(chapter184(i+1))}log18(j.name+' · '+msg);v16.store();
 app18('✓ '+j.name,msg+'\n'+s.done.length+' of 150 completed',[[j.g===0?'Continue story':'More assignments',j.g===0?continue184:()=>list18(j.g)],['Resume play',()=>{}]])
}

// Each company has a real campus. Interview, badging, work and review are separate
// interactions so leaving a room, even mid-shift, never pays a second salary.
const firms=[null,{name:'RouteWorks',i:3,j:4,base:145,office:'Hinjewadi I'},{name:'Mula Systems',i:4,j:1,base:160,office:'Magarpatta'}];
const titles=['Support trainee','Dispatch analyst','Senior engineer','Team lead'];
function careerDesk(){
 const v=venture(),hired=firms[v.employer],firm=firms[v.applicant]||hired,caseOpen=v.on&&v.step===4;
 if(role!=='citizen')return app18('IT career','Choose a Citizen mode to sign an employment contract.',[['Duty board',jobs18]],null);
 const buttons=[];
 if(firm||v.guest)buttons.push([v.applicant?'Attend interview':v.guest?'Use guest pass':'Go to work · '+['Badge in','Workstation','Review'][v.stage],()=>goCampus(firm||firms[1])]);
 if(caseOpen&&!hired&&!v.guest)buttons.push(['Visitor pass · No contract',()=>{v.applicant=0;v.guest=true;v.stage=0;v16.store();goCampus(firms[1])}]);
 if(!v.stage)for(let k of [1,2])if(k!==v.employer&&k!==v.applicant)buttons.push(['Apply · '+firms[k].name+' / '+firms[k].office,()=>applyOffice(k)]);
 if(v.applicant)buttons.push(['Withdraw application',()=>{v.applicant=0;v16.store();careerDesk()}]);
 if(hired)buttons.push(['Appointment letter',()=>letter(v.employer,false)],['Resign',()=>app18('Give notice','Your pay history and skills stay with you. Any unfinished shift will be lost.',[['Return badge',()=>{log18('Left '+hired.name);v.employer=v.stage=v.errors=v.applicant=0;v16.store();careerDesk()}]],careerDesk)]);
 buttons.push(['Payslips · ₹'+v.paid,()=>app18('Salary ledger',v.slips.join('\n')||'Complete an onsite shift to receive your first payslip.',[],careerDesk)]);
 if(caseOpen)buttons.push(['Investigation',journal]);
 app18('Work   /   '+(hired?.name||'Applications'),(hired?titles[v.grade]+' · ₹'+(hired.base+v.grade*55)+' per shift · '+v.shift+' shifts\n'+(v.grade<3?'Promotion · '+v.marks+' / 3 strong reviews':'Highest grade'):'Choose a team and apply. Interview in the lobby.')+(v.applicant?'\nInterview · '+firm.office:'')+(caseOpen?'\nRohan can help you trace the scan.':''),buttons,null)
}
function applyOffice(k){
 let f=firms[k],v=venture();
 app18(f.name+'   /   '+f.office,'Support operations · ₹'+(f.base+55*v.grade)+' per shift. Attach a short work sample.\nYou see two identical delivery IDs. What belongs in the bug report?',[
 ['Only the customer’s phone number',()=>chat183('Recruiter','Remove personal data. We need steps we can reproduce.',[['Revise application',()=>applyOffice(k)]])],
 ['Both timestamps and a masked ID',()=>{v.applicant=k;v.guest=false;v16.store();log18('Interview at '+f.name);goCampus(f)}]],careerDesk)
}
function goCampus(f){
 if(room?.wild19&&room.i===f.i&&room.j===f.j){
  room.finished=false;room.partial=true;room.cycle=false;room.exiting=false;room.phase=venture().stage;face19(aim19());return toast(hint19())
 }
 destinationCard(regionSites.find(p=>p.region===f.i&&p.stop===f.j),careerDesk)
}
function letter(k,offer=true){
 const v=venture(),f=firms[k];
 app18('Appointment   /   '+f.name,lead183()+'  ·  MH-'+(4200+k)+'  /  '+f.office+'\n'+titles[v.grade]+'   •   ₹'+(f.base+55*v.grade)+' per shift\nOne completed review per shift. Three strong reviews earn a promotion. Pay goes to your wallet.'+(offer&&v.employer?'\nSigning replaces your current appointment.':''),offer?[
 ['Sign & collect badge',()=>{v.employer=k;v.applicant=0;v.guest=false;v.stage=0;log18('Appointed at '+f.name);v16.store();officeAction()}],['Decline',()=>{v.applicant=0;v16.store();careerDesk()}]]:[],careerDesk)
}
function atCompany(){
 if(!room?.wild19||room.k!=='work'||!room.partial||room.finished)return false;
 const v=venture(),firm=firms[v.applicant||v.employer||(v.guest?1:0)];
 return firm&&room.i===firm.i&&room.j===firm.j
}
function onsite(){
 const v=venture(),z=-room.j*64;
 if(atCompany())return {x:[5,17,11][v.stage],z:z+[.24,-2.35,4][v.stage],name:v.applicant?'Interview · Rohan':['Swipe badge','Sit at workstation','Rohan · Review'][v.stage]};
 if(room.i===2&&room.j===2&&followingStory()&&[5,6].includes(v.step))return {x:v.step===5?2:4.6,z:z+(v.step===5?3:-3),name:v.step===5?'Asha · Driver':'Frame the boat'}
}
function officeAction(){
 const v=venture(),r=room;
 if(v.applicant)return chat183('Rohan   /   Interview','The server says lunch arrived before it left. A driver is about to lose a shift. What do you check before you flag it?',[
  ['Compare device time with sync time',()=>letter(v.applicant)],['Suspend the driver now',()=>chat183('Rohan','Without the offline log, that’s a guess. Walk me through the timeline.',[['Try again',officeAction]])]]);
 if(v.stage===0)return chat183('Mira   /   Front desk',v.guest?'Guest station is through the gap in the glass. Rohan unlocked a masked copy of the logs.':'Morning, '+lead183()+'. Your workstation is through the glass doors. Check my queue before you sign off.',[
 [v.guest?'Sign visitor book':'Scan MH-'+(4200+v.employer),()=>{v.stage=r.phase=1;v.errors=0;v.clockIn=Math.floor(time);v16.store();face19(aim19());toast('Walk through the glass entrance to your screen')}],
 ['Work details',careerDesk]],2);
 if(v.stage===1){
  Object.assign(player,{x:17,z:-64*r.j-2.35,a:0,speed:0});cam=0;r.atDesk=true;render(.01);
  if(v.guest||v.on&&v.step===4)return auditScan();
  return queueTask()
 }
 const score=Math.max(55,100-15*v.errors);
 chat183('Rohan   /   Review',v.guest?'Asha kept the paper log. Meet her at the Khadakwasla railing.':score>=85?'Your fix held through the morning rush. I’ve sent the report to payroll.':'The queue is clear. Next time, check the failed rows before retrying. You’ll keep the full base pay.',[
 [v.guest?'Collect driver’s note':'Sign off · '+score+'/100',()=>closeShift(score)]])
}
function auditScan(){
 const v=venture();
 app18('Incident #018   /   Offline queue','06:12  Collected · device 7\n06:12  Signed S. Patil · server default\n07:48  Driver tap · offline\n08:05  Sync accepted\nWhich field should feed “arrived at”?',[
  ['Sync accepted · 08:05',()=>officeError('Sync is when the phone came back online.',auditScan)],
  ['Driver tap · 07:48',()=>chat183('Mira','There are eighteen meal records under one passenger. The app copied the old account holder’s signature onto every pickup. What do we send Rohan?',[
   ['Masked counts and device times',()=>{v.privacy=1;v.trust++;submitDesk()}],
   ['Export the named records',()=>{v.privacy=2;v.errors++;submitDesk()}]],2)],
  ['Server default · 06:12',()=>officeError('That is the time it left the counter.',auditScan)]],null)
}
function officeError(hint,retry){venture().errors++;time+=4;chat183('Mira   /   QA',hint,[['Review the queue',retry]],2)}
function queueTask(){
 let v=venture(),n=v.shift+v.employer-1;
 const task=[
 ['Dispatch in order','Earliest deadline first. A red alert overrides all deadlines.',['Red · 10:20','Normal · 08:15','Normal · 08:50']],
 ['Release desk','The test needs a clean snapshot. Ship only a tested build, then watch live errors.',['Take snapshot','Run tests','Deploy','Monitor']],
 ['Restore the queue','Preserve the logs before restart. Retry only the failed batch, then verify totals.',['Archive logs','Restart sync','Retry failures','Verify totals']],
 ['School lunches','Fulfil the cold chain first. Then send the shortest route, breaking ties by oldest order.',['Cold · 9 km','3 km · 07:12','3 km · 07:40','5 km · 07:00']]
 ][n%4];
 let done=[],order=task[2].slice().sort(()=>Math.random()-.5);
 function next(){
  app18(task[0],task[1]+'\n'+(done.join(' → ')||'Select the first operation.'),order.filter(x=>!done.includes(x)).map(item=>[item,()=>{
   if(item!==task[2][done.length])return officeError('Check the order. Next up is '+task[2][done.length]+'.',next);
   done.push(item);if(done.length<task[2].length)return next();
   const a=30+n%19,b=4+n%5;
   function reconcile(){app18('Reconcile the batch',a+' accepted. '+b+' repeat submissions. The '+(n%4+1)+' pending requests are outside this batch. How many unique accepted orders?', [a-b,a,a+b].sort(()=>Math.random()-.5).map(i=>['Report '+i,()=>i===a-b?submitDesk():officeError('Remove duplicates only.',reconcile)]),null)}
   reconcile()
  }]),null)
 }next()
}
function submitDesk(){
 const v=venture();room.atDesk=false;v.stage=room.phase=2;time+=v.guest?20:150;energy=Math.max(5,energy-(v.guest?2:12));daily18();face19(mark19());v16.store();toast('Meet Rohan across the office')
}
function creditShift(){
 let s=sim18();s.shifts19++;s.career++;
 if(s.career%3===0){let b=75+25*[3,10,25].filter(n=>s.career>=n).length;s.bank+=b;log18('City career bonus · ₹'+b+' to savings')}
}
function closeShift(score){
 const v=venture(),visitor=v.guest,story=v.on&&v.step===4&&v.privacy;
 if(v.stage!==2)return;
 let line='Guest pass returned.';
 if(!visitor){
  let pay=firms[v.employer].base+55*v.grade+(score===100?30:0)+(level182()>=8?50:0);
  if(citizenLife().ending===2&&lateShift())pay+=45;
  citizenLife().shifts++;citizenLife().jobPaid+=pay;trainSkill(2,2);v.shift++;creditShift();v.paid+=pay;money+=pay;v.score=score;gain182(36);
  line=firms[v.employer].name+' · '+clock17(v.clockIn)+'–'+clock17(time)+' · '+score+'/100 · ₹'+pay;
  if(score>=85&&v.grade<3&&++v.marks===3){v.grade++;v.marks=0;line+=' · Promoted to '+titles[v.grade]}
  v.slips.unshift(line);v.slips.length=Math.min(12,v.slips.length);log18(line)
 }
 v.stage=room.phase=0;v.guest=false;room.atDesk=false;
 if(story)chapter(5,'Asha signed at 07:48');
 v16.store();
 app18(visitor?'Guest checkout':'Payslip',line+(story?'\nAsha kept the missing tier. Find her at the dam.':''),[...(story?[['Go to Khadakwasla',guideTin]]:[]),['Career desk',careerDesk],['Back to the street',exitClub]],null)
}

// Training jobs use the same mechanics as paid field work. Practice does not mint wages.
function orderPuzzle(title,brief,items,finish,mistake=()=>{}){
 const options=items.slice();for(let n=options.length-1;n>0;n--){let q=Math.floor(Math.random()*(n+1));[options[n],options[q]]=[options[q],options[n]]}
 if(options.join()===items.join())options.reverse();
 let step=0;
 function show(note=''){
  app18(title,brief+'\n'+(step?items.slice(0,step).join(' → '):'Choose the first step.')+(note?'\n'+note:''),options.filter(s=>items.indexOf(s)>=step).map(s=>[s,()=>{
   if(items[step]!==s){mistake();return show('Check the sequence. Next is '+items[step]+'.')}
   step++;if(step===items.length)return finish();show()
  }]),null)
 }show()
}
function pickRows(title,desc,rows,correct,finish,miss=()=>{}){
 const selected=new Set();
 function draw(note=''){
  app18(title,desc+'\n'+(note||'Select all matching entries and submit.'),[...rows.map((r,i)=>[(selected.has(i)?'✓ ':'○ ')+r,()=>{selected.has(i)?selected.delete(i):selected.add(i);draw()}]),
  ['Submit selection',()=>{if(selected.size===correct.length&&correct.every(i=>selected.has(i)))return finish();miss();draw('Check the marked rows against the brief.')}]],null)
 }draw()
}
function ledgerGame(seed,finish,miss=()=>{}){
 const n=11+seed%8,a=35+seed%13,b=15*(4+seed%5),k=seed%4;
 const rows=['PN'+n+'   ₹'+a+'   /   ₹'+a,'PN'+(n+1)+'   ₹'+b+'   /   ₹0','PN'+(n+2)+'   ₹'+(b+15)+'   /   ₹'+b,'PN'+(n+3)+'   ₹'+(a+30)+'   /   ₹'+(a+30)];
 const view=rows.slice(k).concat(rows.slice(0,k));
 pickRows('Reconcile receipts','Ticket book  /  Bank credit\nFlag every underpaid entry.',view,[1,2].map(i=>(4+i-k)%4),()=>{
  const diff=b+15;
  function post(){app18('Post the difference','Bank credit missing on PN'+(n+1)+' · ₹'+b+'\nShort on PN'+(n+2)+' · ₹15',[diff-15,diff+15,diff].sort(()=>Math.random()-.5).map(v=>['Outstanding ₹'+v,()=>{if(v===diff)finish();else{miss();post()}}]),null)}post()
 },miss)
}
function marketGame(finish){
 quantityBoard('Mandai   /   Meal kits','Pack six sets. Every set needs two pav, one serving of bhaji and half a lime. Do not buy surplus.',[['Pav · packs of 4',12,3],['Bhaji · pairs',18,3],['Limes',3,3]],99,finish)
}
function quantityBoard(title,desc,items,budget,finish,miss=()=>{}){
 const qty=items.map(()=>0);
 function show(err=''){
  let bill=items.reduce((n,a,i)=>n+a[1]*qty[i],0);
  app18(title,desc+'\n₹'+bill+' / ₹'+budget+' allocation'+(err?'\n'+err:''),[
   ...items.flatMap(([label,cost],i)=>[['−  '+label+'  × '+qty[i],()=>{qty[i]=Math.max(0,qty[i]-1);show()}],['+  ₹'+cost,()=>{qty[i]=Math.min(20,qty[i]+1);show()}]]),
   ['Check manifest',()=>{let i=items.findIndex((a,i)=>qty[i]!==a[2]);if(i<0&&bill<=budget)return finish();miss();show(i<0?'Over budget':items[i][0]+(qty[i]>items[i][2]?' · too many':' · add another'))}]],null);
  $('workDialog').classList.add('quantityBoard')
 }show()
}
function transferGame(done){
 orderPuzzle('Night transfer','Follow the gaps in the timetable. Start on foot at Ruby Hall.',['22:14 · Walk to stop','22:26 · Board feeder','22:53 · Arrive at interchange','23:05 · Change bus','23:47 · Last departure'],done)
}
const tradeSkill=[0,0,0,1,1,2,2,0,3,1,2,2,2,3];
function licenseRank(n){return ['Apprentice','Regular','Specialist','Supervisor'][n>=6?3:n>=3?2:n?1:0]}
function workBonus(i){
 const c=citizenLife();
 return 5*skillRank(tradeSkill[i])+Math.min(45,9*c.trades[i])+(c.ending===2&&lateShift()?45:0)
}
function tradeDesk(){
 const c=citizenLife();
 app18('Career portfolio','Every signed shift builds skill. Specialise at 3 shifts and supervise at 6. Complete a contract for pay. Practice from home to improve your skills.',[
 ['IT · Applications & payroll',careerDesk],
 ...[...trades18.map(t=>t[0]),'Accounts associate','Kitchen operator'].map((name,i)=>[name+' · '+licenseRank(c.trades[i]),()=>app18(name,c.trades[i]+' completed · '+skillNames[tradeSkill[i]]+' '+skillRank(tradeSkill[i])+'/5 · ₹'+workBonus(i)+' current premium',[
 [i<12?'Open contracts':'Start a shift',()=>i<12?fieldJobs(i):deskWork(i)],['Practice',()=>careerExercise(i,()=>{time+=25;trainSkill(tradeSkill[i]);gain182(c.home&4?16:6);toast('Practice complete · '+skillNames[tradeSkill[i]])})]],tradeDesk)])],lifeDesk)
}
function fieldJobs(i){
 let trade=trades18[i][0],s=sim18(),todo=book18.map((j,n)=>[j,n]).filter(([j,n])=>j.trade===trade&&!s.done.includes(n));
 if(todo.length)return list18(1,trade);
 app18(trade,'All original contracts complete. Take another shift with a fresh brief.',[['Accept repeat shift',()=>{
  if(current18())return toast('Finish the active job first');
  s.cityLife.shiftDay=s.cityLife.errors=0;s.cityLife.dayJob=i+1;s.active=150;s.step=0;startRoute182()
 }]],tradeDesk)
}
function deskWork(i){
 const c=citizenLife(),s=sim18();
 if(room?.hub!=='home'||dist(player,room.units[i===12?3:1])>2)return app18('Work from Flat 18',i===12?'Go to the writing desk and open the accounts shift.':'Go to the kitchen to take a paid catering order.',[['Go home',property18]],tradeDesk);
 const title=i===12?'Account reconciliation':'Catering order';
 let errors=0;
 const finish=()=>{
  const pay=120+workBonus(i)+(errors?0:30);
  time+=100;daily18();money+=pay;creditWork(i,pay);s.career++;energy=Math.max(5,energy-8);gain182(25);
  const line=title+' · ₹'+pay+' · '+errors+' corrections';log18(line);v16.store();
  app18('Shift signed',line+'\n'+licenseRank(c.trades[i])+' · '+skillNames[tradeSkill[i]], [['Portfolio',tradeDesk]],null)
 };
 careerExercise(i,finish,()=>errors++)
}
function creditWork(i,pay){
 let c=citizenLife();c.trades[i]++;c.shifts++;c.jobPaid+=pay;c.jobSeed++;trainSkill(tradeSkill[i],2)
}
function careerExercise(i,finish,miss=()=>{}){
 let seed=citizenLife().jobSeed+sim18().day,group=2+seed%4;
 const steps=(title,desc,list)=>orderPuzzle(title,desc,list,finish,miss);
 switch(i){
 case 0:case 1:{
  const km=3+seed%9,rate=i?12:9,fee=i?35:21;
  return quantityBoard(i?'Taxi receipt':'Meter reading','Use one flag charge and '+km+' distance units. The passenger has no luggage.',[['Flag',fee,1],['Distance',rate,km],['Bags',10,0]],fee+rate*km,finish,miss)
 }
 case 2:return quantityBoard('Conductor’s tray','Issue '+group+' adult, 2 child and one zero-fare pass ticket. Match the passenger count.',[['Adult',15,group],['Child',8,2],['Pass',0,1]],group*15+16,finish,miss);
 case 3:return steps('Packing bench','Liquids go in sealed pots. Heavy items below bread. Seal last.',['Seal curry pot','Load steel pot','Wrap pav','Close outer bag']);
 case 4:return pickRows('Sorting belt','Send only Deccan parcels weighing less than 5 kg.',['Deccan   4 kg','Camp   2 kg','Deccan   7 kg','Deccan   1 kg'],[0,3],finish,miss);
 case 5:return steps('Junction control','Clear the crossing before emergency traffic. Restore normal signals last.',['Stop traffic','Clear pedestrians','Give ambulance priority','Restore signal cycle']);
 case 6:return pickRows('Footpath survey','Mark every site with less than 1.5 m clear passage in this assignment.',['Book cart · 1.9 m','Tea stall · 1.2 m','Bakery · 1.5 m','Crates · 0.8 m'],[1,3],finish,miss);
 case 7:return steps('Dispatch radio','Verify the pickup and destination before departure. Log arrival before closing the call.',['Confirm address','Confirm hospital','Depart','Report arrival','Close call']);
 case 8:return quantityBoard('Stock ledger','You need 12 cups and '+group*2+' plates. Cups come in packs of six, plates in pairs.',[['Cup packs',18,2],['Plate pairs',9,group]],36+9*group,finish,miss);
 case 9:return steps('Heritage walk','The group starts at the fort, visits the temple and shops before the train.',['Shaniwar Wada','Dagdusheth','Mandai market','Metro entrance']);
 case 10:return steps('Workshop','Record the fault before working. Reassemble before checking the repair.',['Open job card','Identify worn part','Replace part','Reassemble','Road test']);
 case 11:return pickRows('Contact sheet','The client requested sharp landscape photos at sunset.',['Sharp · sunset · wide','Blurred · noon · wide','Sharp · sunset · portrait','Sharp · sunset · panorama'],[0,3],finish,miss);
 case 12:return ledgerGame(seed,finish,miss);
 case 13:return quantityBoard('Tiffin line','Pack '+group+' lunches. Each needs two chapatis, one dal and one fruit.',[['Chapatis',4,2*group],['Dal',13,group],['Fruit',6,group]],27*group,finish,miss)
 }
}

// The tawa is live only while this order is visible. Closing a panel discards
// an uncommitted breakfast without charging a second time.
const breakfastOrders=[
 ['Kabir',4,'Masala dosa','Chutney','dosa'],
 ['Asha',0,'Kanda poha','Lemon','poha'],
 ['Meera',3,'Sabudana khichdi','Curd','khichdi'],
 ['Neha',1,'Vada pav','Dry garlic chutney','vada']
];
function breakfastDesk(){
 const c=citizenLife(),row=breakfastOrders[c.deliveryNo%4];
 if(role!=='citizen')return toast('Use a Citizen mode');
 if(c.orderActive)return app18('Packed for '+row[0],row[2]+' · '+row[3]+'\n'+(time<=c.hotBy?'Hot until '+clock17(c.hotBy)+' · ₹50 express bonus':'Still deliverable · Base fare applies')+'\nThe recipient stays at the delivery point until you arrive.',[
  ['Find '+row[0],()=>goFriend(row[1])],['Auto to customer',()=>profileFriend(row[1])],['Keep carrying',()=>{}]],null);
 const cook=room?.hub==='home'&&dist(player,room.units[1])<2;
 app18('Breakfast round   /   '+(c.deliveryNo+1),row[0]+' ordered '+row[2]+' with '+row[3]+'. Cook it at the kitchen in your flat. Meet the customer before the food cools for a bonus. ₹115 base, plus skill pay.\n'+(cook?'Ready to heat the pan.':'Ingredients supplied by Sagar.'),[
 [cook?'Start cooking':'Take me to the kitchen',()=>{
  if(cook)return heatPan(row);
  if(room?.hub==='home'){room.pin=room.units[1];face19(room.pin);return toast('Walk to the kitchen')}
  if(!room&&!vehicle&&!metro&&!ride&&dist(player,get('fc'))<15)return enterHome18();
  return property18()
 }],['Orders delivered · '+c.deliveryNo,lifeDesk]],null)
}
function heatPan(row){
 let skill=skillRank(3),range=10+skill*1.5,position=0,mode=0,manual=false,epoch=performance.now();
 const center=[48,72,38];
 const pan=document.createElement('div');
 pan.className='hotplate';
 pan.innerHTML='<div class="skillet"><div class="batter"></div></div><div class="heatScale"><span></span><i></i></div><output></output>';
 const line=pan.querySelector('output'),needle=pan.querySelector('i'),zone=pan.querySelector('span');
 function hit(){
  $('workDialog').classList.remove('hidden');
  if(Math.abs(position-center[mode])>range){line.textContent=position<center[mode]?'Too low · let it heat':'Too high · wait for it to cool';return}
  time+=2;
  if(++mode<3){line.textContent=['','Turn the food at the next green zone','Finish on low heat'][mode];update();return}
  let choices=breakfastOrders.map(a=>a[3]).sort();
  function garnish(){app18(row[2],'One last detail. What side did '+row[0]+' order?',choices.map(side=>[side,()=>{
   if(side!==row[3])return chat183('Sagar','Look again at the ticket. '+row[0]+' asked for '+row[3]+'.',[['Change the side',garnish]]);
   const c=citizenLife();c.orderActive=1;c.hotBy=Math.floor(time+85);c.address=time%1440<660?0:time%1440<1020?1:2;
   sim18().food++;log18('Hot order for '+row[0]);refreshFriends(true);v16.store();breakfastDesk()
  }]),null)}garnish()
 }
 function update(){
  zone.style.left=(center[mode]-range)+'%';zone.style.width=2*range+'%';needle.style.left=position+'%';pan.dataset.stage=mode;
  $('workActions').firstChild.textContent=['Heat the pan','Turn','Take off heat'][mode]+' · '+Math.round(position)+'%'
 }
 function adjust(n){
  $('workDialog').classList.remove('hidden');manual=true;position=clamp(position+n,0,100);update();line.textContent='Manual heat · aim for '+center[mode]+'%'
 }
 app18(row[2]+'  /  '+row[3],'Press the gold button as the needle enters green. Use − or + for manual heat.',[['Heat the pan',hit],['− 10%',()=>adjust(-10)],['+ 10%',()=>adjust(10)]],null);
 $('workDialog').classList.add('tawa');$('workText').append(pan);
 function frame(now){
  if(!pan.isConnected||$('workDialog').classList.contains('hidden')||manual)return;
  position=50-50*Math.cos((now-epoch)/900);update();requestAnimationFrame(frame)
 }
 update();requestAnimationFrame(frame)
}
function handLunch(i){
 const c=citizenLife(),row=breakfastOrders[c.deliveryNo%4];if(!c.orderActive||i!==row[1])return;
 const hot=time<=c.hotBy,pay=115+workBonus(3)+(hot?50:0);
 chat183(row[0],(hot?'It’s still steaming! ':'The bus was early today. I kept you a place. ')+['I’ll bring the empty box back after class.','The driver in the next bus has been asking about your cooking.','This is my first break in six hours. Thank you.','I’ll put Sagar’s number on the office noticeboard.'][c.deliveryNo%4],[
 ['Exchange box for ₹'+pay,()=>{
  if(!c.orderActive)return;c.orderActive=0;c.deliveryNo++;money+=pay;
  trustLocal(i);trainSkill(3);creditWork(3,pay);gain182(22);log18('Delivered '+row[2]+' · ₹'+pay);sim18().career++;refreshFriends(true);v16.store();toast('Paid ₹'+pay+' · '+row[0]+' remembers you')
 }]],i%4)
}

// One more plate. All durable progress is in the citizen save, including goods in transit.
const localRooms={
 cafe:['Sagar’s canteen','streetFood','FC Road'],market:['Produce hall','mandaiMarket','Mandai'],
 office:['Accounts office','goodluck','Goodluck Chowk'],society:['Gulmohar Society','area-kalyani','Kalyani Nagar']
};
const plates=['Misal pav','Vada pav','Cutting chai'];
const produce=['Onions','Tomatoes','Limes'];
const roundJobs=['Table service','Lunch courier','Market buyer','Accounts clerk'];
const roundData=()=>life.sim?.round;
function restoreRound(data){
 const r={job:0,step:0,serial:0,due:0,errors:0,paid:0,seat:0,items:0,served:0,decision:0,callback:0,missed:0,partner:0,share:0,stash:0,helped:0,grade:0,stars:0,loan:0,paused:0,invite:0,inviteDay:0,supper:0,promise:0,meals:0,letter:0,tea:0,badge:0,route:0,
  shifts:[0,0,0,0],stock:[0,0,0],checks:[0,0,0,0]};
 for(const [k,v] of Object.entries(r)){
  const num=x=>Number.isSafeInteger(x)&&x>=0&&x<100000000?x:0;
  r[k]=Array.isArray(v)?v.map((_,i)=>num(data?.[k]?.[i])):num(data?.[k])
 }
 if(r.job>4||r.step>[0,4,5,3,4][r.job])r.job=r.step=0;
 return r
}
function roundFocus(){return role==='citizen'&&!!(room?.local||roundData()?.job&&!roundData().paused&&!room&&!metro)}
function shiftRoom(r){
 return r.job===4?'office':r.job===3&&r.step<3?'market':r.job===2&&r.step>=2?'society':'cafe'
}
function roundAddress(id){
 if(id!=='society')return localRooms[id];
 return [localRooms.society,['Ashoka staff quarters','area-ruby','Ruby Hall'],['Sahyadri Apartments','area-swargate','Swargate']][roundData()?.route]||localRooms.society
}
function shiftSite(r){return get(roundAddress(shiftRoom(r))[1])}
function roundDoor(){
 if(!roundFocus()||room||vehicle||ride||life.sitting||life.meal||life.height)return;
 const r=roundData();if(dist(player,shiftSite(r))<10)return shiftRoom(r)
}
function roundCarry(){
 if(!life.sim||role!=='citizen'||metro||ride||vehicle||room&&!room.local)return '';
 const r=roundData();if(!r||r.paused)return '';
 return r.job===1&&r.step===3?'tray':r.job===2&&r.step>=2?'parcel':r.job===3&&r.step>=1?'produce':r.job===4&&[1,2,4].includes(r.step)?'folder':''
}
function roundOrder(r){
 const n=r.serial;
 return {table:n%3,dish:(n+1)%3,unit:201+(n*7)%3,code:1300+(n*137+72)%8500,
  list:[1+n%3,1+(n+1)%3,2+n%2],price:[9+n%3,12+n%4,5+n%2],
  supplier:['Deccan Dairy','Tulsi Traders','Swargate Supply'][n%3]}
}
function roundHint(){
 const r=roundData();if(!r)return '';
 if(room?.dining)return room.dining.wait>0?'Your server is bringing the order':'Enjoy your meal';
 if(!r.job||r.paused)return room?.local==='market'?'Pick produce, then pay at the scale':room?.local==='cafe'?'Take a seat or talk to Sagar':'Choose a shift';
 if(!room?.local||room.local!==shiftRoom(r))return (room?'Leave for ':'Go to ')+roundAddress(shiftRoom(r))[0];
 const o=roundOrder(r);
 return [
 [],['Take order · Table '+(o.table+1),'Collect '+plates[o.dish],'Finish the order at the stove','Serve table '+(o.table+1),'Collect the bill at the till'],
 ['Meet Sagar at the till','Pack order '+o.code,'Check in · Flat '+o.unit,'Ring bell '+o.unit,'Verify the order','Hand over the parcel'],
 ['Take a basket at the scale','Pick '+o.list.map((v,i)=>v+' '+produce[i]).join(' · '),'Weigh and pay','Give the crate to Sagar'],
 ['Collect '+o.supplier+' file','Check it at your desk','Print the corrected bill','Take the printout','Report to your manager']
 ][r.job][r.step]
}
function settleRound(s,days){
 let r=s.round;if(!r)return;
 if(r.partner&&r.share){
  const units=Math.min(days,r.share),net=units*(r.partner===1?48:32);
  r.share-=units;s.bank+=net;log18('Canteen dividend · ₹'+net)
 }
 if(r.callback&&r.callback<=s.day&&!r.helped){
  r.invite=1;r.inviteDay=s.day;r.callback=0;
  log18(r.decision===1?'Meera · Someone wants to thank you. Visit Sagar.':'Sagar · The chair beside the window is still empty.');
  toast('New message · Check Living Pune')
 }else if(r.invite&&s.day>r.inviteDay+2){r.invite=0;r.missed=1;log18('Sagar held the seat for three days. Ask about it at the till.')}
}
function roundDesk(){
 if(room?.motion||room?.dining||life.meal||servicing)return toast('Finish the current action first');
 if(role!=='citizen')return toast('Choose a Citizen mode for these shifts');
 const r=roundData(),o=roundOrder(r),job=r.job;
 const notice=r.invite?'Meera is waiting at Sagar’s counter. Meet her within three days.':r.missed?'You missed Meera. Sagar saved a note.':r.helped&&!r.partner?'Meera’s ward route · ₹35 extra per delivery':r.partner?'Canteen partner · '+r.share+' paid days of supplies left':r.decision?'Sagar will call tomorrow.':'Sagar keeps a plate for someone at the end of every shift.';
 const menu=job?[
  [r.paused?'Resume this shift':'Find next stop',()=>{r.paused=0;v16.store();guideRound()}],
  ...(!r.paused?[['Pause and explore',()=>{r.paused=1;if(waypoint===shiftSite(r))setPoint(null);v16.store()}]]:[]),
  ['Give up shift',()=>app18('Leave this shift?','Return supplies without pay. Your previous wages stay in your wallet.',[['Return the order',()=>{r.job=r.step=r.items=r.paused=0;r.serial++;r.stars=Math.max(0,r.stars-1);v16.store();roundDesk()}]],roundDesk)]
 ]:roundJobs.map((n,i)=>[n+' · '+['₹115','₹175','₹165','₹205'][i]+' · '+licenseRank(r.shifts[i]),()=>beginRound(i+1)]);
 const contract=job?'Shift '+(r.serial+1)+' · '+roundJobs[job-1]+'\n'+roundHint()+'\n'+(job===2?'Flat '+o.unit+' · Receipt '+o.code+'\n':'')+(time<=r.due?'Bonus before '+clock17(r.due):'Bonus window closed · Base pay protected')+' · '+r.errors+' corrections':notice;
 app18('One more plate',contract+'\n'+r.served+' shifts   ·   ₹'+r.paid+' earned   ·   '+(r.served?(r.stars/r.served).toFixed(1)+'/5':'New starter'),[
 ...(!job&&r.helped?[[r.meals>=3&&!r.letter?'Read the letter · Ruby Hall':r.promise?'The spare chair · '+r.meals:'Invite Meera home',r.meals>=3&&!r.letter?letterHome:supperGuide]]:[]),
 ...menu,...(job&&!room&&!vehicle?[['Auto to '+roundAddress(shiftRoom(r))[2],()=>book182(shiftSite(r))]]:[]),
 ['Visit the canteen',()=>guideRound('cafe')],['Buy groceries at Mandai',()=>guideRound('market')],
 ...(r.served>=3?[['Canteen partnership',partnership]]:[]),
 ...(room?.local?[['Step outside',exitClub]]:[])],null)
}
function partnership(){
 const r=roundData();
 if(!r.partner)return app18('A share of Sagar’s counter','Invest ₹480. Each shift or crate delivered adds a day of supplies. Take ₹48 per stocked day, or pay for a spare meal daily and receive ₹32. Paid into savings.',[1,2].map(i=>[i===1?'Take the full share':'Fund a spare meal',()=>pay18(480,()=>{r.partner=i;r.share=3;if(i===2)trustLocal(2,2);log18('Signed partnership at Sagar’s');v16.store();roundDesk()})]),roundDesk);
 app18('Partner statement',r.share+' days stocked · ₹'+(r.partner===1?48:32)+' daily to savings. Complete a market shift for three extra days.',[['Review household ledger',budgetDesk]],roundDesk)
}
function guideRound(id=shiftRoom(roundData())){
 if(metro||ride)return toast('Finish travelling first');
 if(room?.local===id){if(roundData().job&&!roundData().paused)faceLocal();return toast(roundHint())}
 if(room?.local){exitClub();if(room)return}
 leave182(()=>{
  const p=get(roundAddress(id)[1]);
  if(!vehicle&&dist(player,p)<10)return enterLocal(id);
  setPoint(p);if(!vehicle)face19(p);
  app18(roundAddress(id)[0],roundAddress(id)[2]+' · '+Math.round(dist(player,p))+' m\nFollow the route on foot, take your vehicle or book an auto. On arrival use the street prompt or reopen Living Pune.',[
   ['Follow street route',()=>{}],...(!vehicle?[['Book auto',()=>book182(p)]]:[])],null)
 })
}
function beginRound(job){
 const r=roundData();if(r.job||room?.dining||room?.motion||life.meal)return toast('Finish the current activity first');
 if(job===2)r.route=r.shifts[1]%3;
 r.job=job;r.step=r.errors=r.items=r.paused=0;r.stock.fill(0);r.checks.fill(0);
 r.due=Math.floor(time+[0,100,260,310,165][job]);
 if(job===3&&room?.local==='market')room.basket=[0,0,0];
 v16.store();guideRound()
}
function roundNext(){
 const r=roundData();r.step++;time+=4;cityAudio.ring();
 if(room.local!==shiftRoom(r)){guideRound();v16.store();return}
 v16.store();
 toast(roundHint())
}
function finishRound(){
 const r=roundData(),j=r.job-1;if(j<0)return;
 const k=[3,0,3,2][j],stars=Math.max(1,5-r.errors-(time>r.due?1:0));
 const bonus=(time<=r.due?30:0)+Math.min(60,10*r.shifts[j])+5*skillRank(k)+(r.helped&&j===1?35:0);
 const pay=[115,175,165,205][j]+bonus+Math.max(0,20-r.errors*10);
 r.paid+=pay;r.served++;r.shifts[j]++;r.stars+=stars;r.serial++;
 if(r.partner)r.share+=j===2?3:1;
 if(r.promise===1&&j===2||r.promise===2&&j===1){
  const before=r.meals;r.meals+=j===2?2:1;
  if(j===1)sim18().bank+=20;
  log18(j===1?'Ticket used · ₹20 added to savings':'Two lunches served in the visitors’ room');
  if(before<3&&r.meals>=3)log18('New letter · Open Living Pune')
 }
 if(r.served===1)r.badge=1;
 r.job=r.step=r.paused=r.items=0;r.stock.fill(0);
 money+=pay;time+=45;rep+=stars>=4?2:1;energy=Math.max(5,energy-7);daily18();sim18().career++;
 creditWork([13,3,8,12][j],pay);gain182(32);trustLocal(j===1?3:2);
 const receipt=roundJobs[j]+' · '+stars+'/5 · ₹'+pay+' · '+licenseRank(r.shifts[j]);
 log18(receipt);v16.store();
 if(!r.decision)return chat183('Sagar   /   '+receipt,'Every evening Meera comes off the bus and buys two plates. Yesterday she only bought one. She said her son had eaten. He spent ten minutes smelling the misal. Would you cover a plate? I can keep your name out of it.',[
 ['Leave ₹35 under the saucer',()=>choosePlate(true)],['I need the money for rent',()=>choosePlate(false)]],1);
 app18('Shift paid',receipt+'\n₹'+r.paid+' lifetime earnings · '+r.served+' shifts\n'+(r.served===3?'Sagar would like you to become a partner.':'Your next contract has a new brief.'),[['Next shift',roundDesk],['Clock out',()=>{}]],null)
}
function choosePlate(give){
 const r=roundData();if(r.decision)return;
 if(give&&money<35)return toast('You need ₹35');
 if(give){money-=35;trustLocal(3);trustLocal(2)}
 r.decision=give?1:2;r.callback=sim18().day+1;
 log18(give?'A meal left under the saucer':'You kept the extra money for rent');v16.store();roundDesk()
}
function meetAtTill(){
 const r=roundData(),late=r.missed;
 if(!r.invite&&!late)return roundDesk();
 chat183(late?'Sagar   /   A folded note':'Meera   /   Before the bus',r.decision===1?'“Aai, I know who did it.” He spotted your handwriting on the receipt. He wants you to bring our ward lunch every week.':'I heard you’re saving for rent. I kept a list of families who need a lunch courier. Can you cover the boy’s meals from the first delivery?',[
 [r.decision===1?'Take the ward route':'Contribute ₹60 and join',()=>{
  let cost=r.decision===1?0:60;if(money<cost)return toast('You need ₹60');
  money-=cost;r.helped=1;r.invite=r.missed=0;trustLocal(3,late?1:2);v16.store();app18('A regular customer','Courier pay rises by ₹35. Meera has an evening off. Invite her to your flat.',[['Invite Meera home',supperGuide],['Later',()=>{}]],null)
 }],['Maybe later',()=>{}]],3)
}
