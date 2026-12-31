'use strict';
const paths182={
 Home:'M3 11 12 3l9 8v10h-6v-7H9v7H3Z',
 Jobs:'M3 7h18v14H3ZM8 7V4h8v3M3 12l9 2 9-2M12 13v3',
 Phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M10 18h4',
 Travel:'M4 11l2-6h12l2 6 2 2v6H2v-6l2-2h16M5 15h2m10 0h2M5 19v2m14-2v2',
 Explore:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M16.5 7.5l-3 6-6 3 3-6Z',
 Map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15m6-12v15',
 Bag:'M5 21V10a7 7 0 0 1 14 0v11ZM8 20v-6h8v6M9 9h6',
 Police:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6',
 Municipal:'M2 9 12 3l10 6ZM5 12v6m7-6v6m7-6v6M2 21h20',
 Challenges:'M6 3h12v6a6 6 0 0 1-12 0ZM6 6H2q0 6 5 6m11-6h4q0 6-5 6M12 15v6m-5 0h10',
 More:'M6 8l6 6 6-6'
};
function icon182(n){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths182[n==='Places'?'Explore':n]+'"/></svg>'}
const levelsList182=['New to Pune','Pune Explorer','Local Citizen','Working Professional','Street Smart','Business Owner','Pune Influencer','City Expert','Pune Legend','Assal Punekar'];
const thresholds182=[0,50,125,220,360,540,800,1150,1650,2400];
function level182(){return thresholds182.filter(t=>sim18().xp>=t).length}
function gain182(n){
 const s=sim18(),before=level182();s.xp+=n;
 if(before!==level182()){
  const gift=level182()*25;money+=gift;
  log18('Level '+level182()+' · '+levelsList182[level182()-1]+' · ₹'+gift);
  toast('Level '+level182()+' · +₹'+gift)
 }
}
function levels182(){
 let s=sim18(),l=level182();
 app18('Level '+l+' · '+levelsList182[l-1],s.xp+' XP · '+(l===10?'Highest rank':(thresholds182[l]-s.xp)+' XP to the next level')+'\nEarn XP from jobs and first-day activities. Each promotion pays ₹25 × level.',[
 ['Achievements & career record',awards18],['My rewards',perks182],...levelsList182.map((n,i)=>[(i<l?'✓ ':'')+(i+1)+' · '+n+'   /   '+thresholds182[i]+' XP',perks182])],explore182)
}
function perks182(){
 const l=level182();
 app18('Level rewards','Earn a new outfit, furnishings, a vehicle and a second property. Collect unlocked rewards here.',[
 ['2 · Emerald kurta',2,()=>{if(!life.goods.includes('Emerald kurta'))life.goods.push('Emerald kurta');life.city.shirt='197758';toast('Emerald kurta equipped')}],
 ['3 · Reading sofa',3,()=>{if(!sim18().decor.includes(1))sim18().decor.push(1);toast('Sofa in Flat 18')}],
 ['4 · Extra ₹30 per dispatch',4,jobs18],['5 · Gold motorcycle',5,rewardBike182],
 ['6 · Kalyani Nagar apartment',6,second182],['8 · Extra ₹50 per career shift',8,jobs18]
 ].map(([name,k,fn])=>[(l<k?'Locked · ':'')+name,()=>l>=k?fn():toast('Reach level '+k)]),levels182)
}
function rewardBike182(){
 if(sim18().bike)return garage18();
 if(!street18()||vehicle||life.sitting||life.meal)return toast('Visit a workshop on foot');
 let p=closest17(bays);if(dist(p,player)>15)return setPoint(p);
 let v={type:'scooter',variant:'motorcycle',c:'efb33a',x:p.x,z:p.z,a:p.a};
 if(contact(hull(v),v)||hitsCrowd(hull(v)))return toast('Bay busy · try the next bay');
 tank(v);v.fuel=v.capacity;v.dirt=0;parked.push(v);placeBody(v);registerCar(v,0);life.city.garage.push(parked.length-1);sim18().bike=true;toast('Gold motorcycle added to garage')
}
function second182(){
 if(!street18())return;
 let p=get('area-kalyani');if(dist(player,p)>15)return setPoint(p);
 enterHome18(p)
}
const lessons182=[
 ['Explore your flat',25,'Walk towards the bed on the left.'],
 ['Change clothes',25,'Walk to the tall wardrobe on the left and choose a shirt.'],
 ['Cook breakfast',30,'Walk to the kitchen counter on the right and choose a dish.'],
 ['Open Phone',20,'Tap Phone in the shortcut bar.'],
 ['Step outside',25,'Tap Leave or press E to go out to FC Road.'],
 ['Book an auto',50,'Choose Travel → Auto to Shaniwar Wada.'],
 ['Visit Shaniwar Wada',100,'Buy an entry ticket at the fort for ₹20.'],
 ['Finish a job',150,'Open Jobs → Careers and finish any assignment.']
];
function lesson182(i){
 let s=sim18();if(!s?.tutorial||s.lessons.includes(i))return;
 s.lessons.push(i);if(room?.hub==='home'&&i<3){let next=[0,1,2].find(k=>!s.lessons.includes(k));room.pin=next==null?null:room.units[[0,2,1][next]]}let [n,pay]=lessons182[i];money+=pay;earned+=pay;gain182(10);log18(n+' +₹'+pay);
 if(s.lessons.length===8)s.tutorial=false;
 toast((s.tutorial?n:'First day complete')+' · +₹'+pay)
}
function hint182(){
 let s=sim18(),i=lessons182.findIndex((_,k)=>!s.lessons.includes(k));
 if(!s.tutorial||i<0)return '';
 if(i>4&&room?.hub==='home')return 'Tap Leave or press E to step outside';
 if(i<3&&room?.hub!=='home')return 'Return to Home · '+lessons182[i][0];
 return lessons182[i][0]+' · '+lessons182[i][2]
}
function tutorial182(){
 let s=sim18();
 app18('Your first day · '+s.lessons.length+'/8','Begin with the bed, wardrobe and kitchen. Tap a task for help.',[
 ['Skip tutorial',skip182],...lessons182.map(([n,v,h],i)=>[(s.lessons.includes(i)?'✓ ':'')+n+' · ₹'+v,()=>app18(n,h,[[i<3?'Home':i===3?'Open phone':i===4?'Leave apartment':i===7?'Jobs':'Travel',i<3?property18:i===3?phone18:i===4?()=>{if(room?.hub==='home')exitClub()}:i===7?jobs18:travel182]],tutorial182)])],null)
}
function skip182(){sim18().tutorial=false;toast('Free to explore · Resume in Phone · Activities')}
function approach182(dt){
 if(life.meal||paused())return false;
 const u=hallNear(),i=room.units.indexOf(u);
 if(room.lock182&&dist(room.lock182,player)>2.62)room.lock182=null;
 if(i===-1||i===4&&(!followingStory()||venture().step!==7)||u===room.lock182)return false;
 room.lock182=u;room.pin=null;player.speed=0;keysReset();
 homeMenu18();return true
}
function homeDoor182(){return !room&&!vehicle&&!metro&&!ride&&!life.sitting&&dist(player,get('fc'))<8}
function door182(){
 if(life.city.errand==='fc')return buy(get('fc'));
 app18('FC Road · Flat 18','Your home and the FC Road shops share this entrance.',[['Enter home',()=>enterHome18()],['Shop at FC Road',()=>buy(get('fc'))],['Manage property',property18]],null)
}
function context182(pr,p,v){
 let label='',fn=interact;
 if(meetLocal()&&!nearCast())label='Talk · '+neighbours[meetLocal().i][0];
 else if(nearCast())label=castTarget().name;
 else if(homeDoor182())label='Enter home · FC Road shops';
 else if(p&&!guidedWork){
  label=({temple:'Enter temple',wada:'Enter fort · ₹20',airport:'Airport terminal',mall:'Enter mall'})[p.id]||({region:vehicle?'Park to enter':p.action,restaurant:'Order food',food:'Order food',shop:'Browse products',metro:'Metro tickets',bus:'View bus routes',fuel:vehicle?'Refuel / charge':'Vehicle showroom',wash:vehicle?'Wash vehicle':'Vehicle showroom'})[p.kind]
 }else if(!p&&!vehicle&&v&&dist(player,v)<5){label=(role==='citizen'&&!ownsCar(v)&&!v.duty18?'Rent ':'Enter ')+(v.variant||v.type);fn=enter}
 if(!meetLocal()&&!nearCast()&&p&&['area-garware','area-anand'].includes(p.id))label=p.id==='area-garware'?'College office':'Enter library';if(roundDoor()){label='Enter · '+roundAddress(roundDoor())[0];fn=interact}if(!label)return false;
 pr.style.display='block';pr.textContent=(compact()?'':fn===enter?'E · ':'F · ')+label;pr.onclick=fn;return true
}
function launch182(b){
 let mode=b.dataset.mode,s=sim18();
 if(mode==='living'){
  s.tutorial=false;s.active=-1;waypoint=null;
  const p=get('streetFood');Object.assign(player,findSpace(p,true)||p,{a:0,speed:0});
  enterLocal('cafe');return
 }
 if(mode==='life'){s.tutorial=false;s.active=-1;s.step=0;s.venture.on=true}
 if($('spawnAt').value==='city17-fc'){waypoint=null;enterHome18()}
 if(mode==='career')app18('Choose your working day','Apply for a regular IT position or pick a city assignment.',[['IT career · Apply now',careerDesk],['Practice & contracts',tradeDesk],['City professions',()=>list18(1)]],null);
 if(mode==='challenge')challenges182();
 if(mode==='life'&&room){room.pin=room.units[0];render(.01);opening()}
 updateHUD()
}
function install182(){
 const root=document.querySelector('#start .roles'),citizen=root.querySelector('[data-role=citizen]');
 const card=(mode,name,desc,glyph,el)=>{
  const b=el||document.createElement('button');b.className='mode182';b.innerHTML=icon182(glyph)+'<b>'+name+'</b><span>'+desc+'</span>';
  if(!el)b.onclick=()=>{
   const select=$('spawnAt'),old=select.value;select.value=mode==='life'?'city17-fc':'default';citizen.dataset.mode=mode;
   try{citizen.click()}finally{select.value=old;delete citizen.dataset.mode}
  };
  root.append(b)
 };
 const police=root.querySelector('[data-role=police]'),municipal=root.querySelector('[data-role=municipal]');
 card('living','Living Pune','One more plate · A shift on FC Road','Jobs');
 root.lastElementChild.classList.add('lived');
 card('life','Life Mode','Tiffin No. 18 · A Pune mystery','Home');
 card('free','Free Roam','Choose where to start','Explore',citizen);
 card('career','Career Mode','City shifts, IT & home jobs','Jobs');
 card('challenge','Challenges','Photos, food & errands','Challenges');
 card('police','Traffic Police','Manage junctions','Police',police);
 card('municipal','Municipal Officer','Inspect the streets','Municipal',municipal);
 const footer=document.createElement('div');footer.id='foot182';root.parentElement.append(footer);
 for(let [name,fn] of [['How to play',help182],['Settings',settings182]]){let b=document.createElement('button');b.textContent=name;b.onclick=fn;footer.append(b)}
 footer.append($('v16import'),document.querySelector('#start .credit'));
 const nav=document.createElement('nav');nav.id='dock182';nav.ariaLabel='Quick actions';
 const status=document.createElement('div');status.id='guide182';status.innerHTML='<button id="goal182"></button><button id="skip182">Skip</button>';
 document.body.append(nav,status);
 const mini=document.createElement('canvas');mini.id='mini182';mini.width=mini.height=300;mini.onclick=()=>map182('');mini.title='Open map';document.body.append(mini);
 const settings=document.createElement('button');settings.id='settings182';settings.textContent='Settings';settings.onclick=()=>$('device').click();document.querySelector('.stats').append(settings);
 for(let [n,f] of [['Phone',phone18],['Jobs',jobs18],['Travel',travel182],['Places',()=>placesGuide()],['Map',()=>map182('')],['More',()=>{nav.classList.toggle('fold182');$('quickMore').querySelector('span').textContent=nav.classList.contains('fold182')?'Show':'Hide'}]]){
  let b=document.createElement('button');b.id='quick'+n;b.innerHTML=icon182(n)+'<span>'+n+'</span>';b.onclick=f;nav.append(b);if(n==='More')b.querySelector('span').textContent='Hide'
 }
 $('skip182').onclick=skip182;
 $('goal182').onclick=()=>roundFocus()?roundDesk():room?.wild19?guide19():nextNight()?nightDesk():followingStory()?journal():current18()?brief18():sim18().tutorial?tutorial182():levels182();
 for(const name of ['All places',...Object.keys(groups182)])$('category182').add(new Option(name,name==='All places'?'':name));
 $('category182').onchange=()=>{refreshRoutes();if($('category182').value==='Regions')allPune()};
 $('roleBtn').addEventListener('click',()=>document.body.classList.remove('live182'));
 $('resume').addEventListener('click',()=>updateHUD());
 $('mapBtn').onclick=$('mMap').onclick=()=>map182('');
}
function settings182(){app18('Settings','Graphics, sound and touch controls',[['Storage · Offline play',downloads19],...(playing?[['Interface & guidance',accessDesk]]:[]),['Display & controls',v16.options],['Sound & music',cityAudio.options]],null)}
function help182(){app18('How to play','Life Mode starts inside your flat. Walk up to furniture to use it. Outside, tap a nearby action or press F. Enter or leave vehicles with E.\n\nWalk with the stick or WASD. Swipe to look around. Pinch or scroll to zoom. Use Reset camera in Menu or press 0. While driving, slide left or right to steer and use Gas or Brake. Jobs opens every mission. Use Explore for activities and Travel for rides.',[['Touch & graphics',v16.options],['Sound',cityAudio.options]],null)}
function hud182(){document.body.classList.toggle('localVisit',!!room?.local);
 if(!playing||!$('dock182'))return;document.body.classList.toggle('scene183',!!room?.scene183);
 const s=sim18(),j=current18(),l=level182();
 document.body.classList.add('live182');
 const goal=$('goal182');
 $('skip182').hidden=!s.tutorial;
 let name=s.tutorial&&!j?hint182():j?j.name+' · '+goal18().name:guidedWork?activeTask()?.[1]:room?.hub==='home'?'Walk to the bed, wardrobe or kitchen':levelsList182[l-1]+' · '+s.xp+' XP';
 if(room?.scene183)name=hint183();else if(room?.hub==='home'&&room.id==='fc'&&s.active<=1&&s.active>=0)name=s.active?'Cook breakfast at the kitchen on the right':s.bed184?'Choose a shirt at the wardrobe':'Check the bed on the left';else if(near18())name=(compact()?'Tap Task':'Press F')+' · '+j.name;
 else if(!room&&!metro&&waypoint&&navPoints.length>1){
  let p=navPoints.find(o=>dist(o,player)>4)||waypoint;
  let a=Math.atan2(player.x-p.x,player.z-p.z)-player.a;
  name=['↑','↖','←','↙','↓','↘','→','↗'][(Math.round(a*4/Math.PI)%8+8)%8]+' '+Math.round(navDistance)+' m · '+(j&&goal18()===waypoint?j.name:waypoint.name)
 }
 if(nextNight()&&!room&&!waypoint&&!j)name='☾ '+nextNight()[0];else if(followingStory()&&!room?.wild19&&(!waypoint||room?.hub==="home")&&!j)name='18  /  '+storySteps[s.venture.step][1];
 if(roundFocus()){
  name=roundHint();
  if(room?.local&&!room.dining&&!room.motion){
   const aim=room.units.find(u=>u.tag===localGoal());
   if(aim&&aim!==localNear()){
    const angle=Math.atan2(player.x-aim.x,player.z-aim.z)-player.a;
    name=['↑','↖','←','↙','↓','↘','→','↗'][(Math.round(angle*4/Math.PI)%8+8)%8]+' '+Math.ceil(dist(player,aim))+' m · '+name
   }
  }
  if(!room&&waypoint&&navPoints.length>1)name=Math.round(navDistance)+' m · '+name;
 }
 if(room?.wild19){goal.textContent=(room.finished?'':(room.name===room.names[room.j]?'':'Next · ')+room.names[room.j]+' · ')+hint19();$('skip182').hidden=true;return}goal.textContent=(s.tutorial&&!j?(s.lessons.length+1)+'/8':'Lv '+l)+'   '+name;
 const mini=$('mini182');
 if(compact()&&!room&&!metro&&!ride&&!paused()&&!mini.hidden&&performance.now()-(mini.at||0)>550){
  mini.at=performance.now();drawMap(mini)
 }
 if(compact()&&!room&&!metro&&!vehicle&&!target())$('mInfo').textContent='Jobs · '+Math.round(energy)+'% energy';
}
const groups182={
 'Regions':p=>p.kind==='region',
 'Food & cafés':p=>['restaurant','food'].includes(p.kind),
 'Heritage':p=>['wada','temple','mandaiMarket','area-garware','area-shivaji'].includes(p.id),
 'Transport':p=>['bus','metro','airport'].includes(p.kind)||['area-pune','area-swargate'].includes(p.id),
 'Shopping':p=>['mall','shop'].includes(p.kind),
 'Entertainment':p=>['mall','club'].includes(p.kind)||p.id==='park',
 'Jobs':p=>book18.some((j,i)=>j.path[0]===p.id&&!sim18().done.includes(i)&&(!i||j.g!==0||sim18().done.includes(i-1))),
 'Public services':p=>['area-civil','area-ruby','area-vanaz','area-pmc','area-pcmc'].includes(p.id),
 'Fuel & garages':p=>bays.includes(p),
 'Properties':p=>p.id==='fc'||(level182()>=6&&p.id==='area-kalyani')
};
function filter182(p){
 const key=$('category182').value;return !key||groups182[key](p)
}
function origin182(){return room?.parent?.returnPoint||room?.returnPoint||player}
function leave182(fn){
 if(metro)return toast('Exit the station first');
 if(room){
  if(room.hub!=='home'&&!room.wild19)return toast('Leave this building first');
  exitClub();if(room)return
 }
 fn()
}
function map182(key){if(room?.wild19)return placesGuide();
 leave182(()=>{showMap(false);$('category182').value=key;refreshRoutes();if(key==='Regions')allPune()})
}
function book182(p){
 leave182(()=>{
  if(vehicle||life.meal||life.sitting)return toast('Stand on the street to book');
  if(dist(player,p)<12)return toast('You are already here');
  const from={x:player.x,z:player.z},run=busRoute15(from,p);
  if(!run)return toast('Walk to the main road for pickup');
  const fare=20+Math.ceil(run.length/15);
  app18('Auto to '+p.name,Math.round(run.length)+' m · Wallet ₹'+money+' · One fare',[
   ['Book ride · ₹'+fare,()=>{setPoint(p);boardBus(from,p,null,null,false,{fare,run})}]],travel182)
 })
}
function travel182(){
 const src=origin182();
 const near=k=>closestTo182(src,places.filter(p=>p.kind===k));
 const to=waypoint||goal18(),bus=near('bus'),rail=near('metro');
 app18('Travel','Select an auto destination or follow the route to a stop.',[
 ...(to?[['Auto to '+to.name,()=>book182(to)]]:[]),
 ...(to?.id==='wada'?[]:[['Auto to Shaniwar Wada',()=>book182(get('wada'))]]),
 ['Places · Choose destination',placesGuide],['Book another auto',()=>leave182(auto17)],['Bus · '+bus.name,()=>leave182(()=>setPoint(bus))],['Metro · '+rail.name,()=>leave182(()=>setPoint(rail))],
 ['Bus routes',()=>leave182(busGuide)],['Metro map',()=>leave182(()=>showMap(true))],['Stations & airport',()=>map182('Transport')],['City guide',city17]],null)
}
function closestTo182(p,a){return a.reduce((x,y)=>dist(p,x)<dist(p,y)?x:y)}
function transit182(p){
 const stops=busStops.filter(o=>o.id!==p.id),a=closestTo182(player,stops),b=closestTo182(p,busStops);
 const metros=places.filter(o=>o.kind==='metro'),m=closestTo182(player,metros),n=closestTo182(p,metros);
 app18('Public transport','Nearest stops for '+p.name+' · Check routes at the stop. Transfers may be needed.',[
 ['Bus · '+a.name+' → '+b.name,()=>setPoint(a)],['Metro · '+m.name+' → '+n.name,()=>setPoint(m)],['Walk to destination',()=>setPoint(p)]],()=>place182(p))
}
function place182(p){
 if(!p)return;
 if(p.kind==='region'){$('bigMap').classList.add('hidden');return streetTrip(p)}
 const key=$('category182').value;
 $('bigMap').classList.add('hidden');
 let jobs=book18.map((j,i)=>[j,i]).filter(([j,i])=>j.path[0]===p.id&&!sim18().done.includes(i)&&(!i||j.g!==0||sim18().done.includes(i-1)));
 const info=({wada:'Entry ₹20 · Walk the gardens, climb to the gallery and earn ₹150 for three fort photos.',temple:'Free darshan · Offer flowers, join aarti or collect prasad.',mall:'Shop, take the escalator, try bowling or choose a cinema seat.',airport:'Check in, pass security and board at Gate 01.',fc:'Enter Flat 18, cook, sleep, change clothes or shop on FC Road.'})[p.id]||({metro:'Single ride ₹10 · Five rides ₹40',bus:'₹15 for one journey · Board at the shelter.',restaurant:'Browse dishes and order a meal.',shop:'Browse goods during shop hours.',fuel:'Refuel, charge, repair or buy a vehicle on foot.',wash:'Wash, repair or paint your vehicle.'})[p.kind]||p.action||'Visit this neighbourhood.';
 app18(p.name,Math.round(dist(player,p))+' m away · '+(p.district||'Pune')+'\n'+info,[
 ['Navigate',()=>setPoint(p)],['Book auto',()=>book182(p)],['Public transport',()=>transit182(p)],
 ...jobs.map(([j,i])=>[j.name+' · ₹'+j.pay,()=>preview182(i)])],()=>map182(key))
}
function places184(){
 app18('Places','Choose a map filter.',Object.keys(groups182).map(k=>[k,()=>map182(k)]),explore182)
}
function explore182(){if(room?.wild19)return guide19();
 app18('Explore Pune','What would you like to do?',[
 ['Continue story',continue184],['Places',placesGuide],['Interactive visits',visits183],['Jobs',jobs18],['Home',property18],['Travel',travel182],
 ['Places by category',places184],['Levels & achievements',levels182],['Replay intro',()=>sim18().venture.on?opening():intro183(0)],['Controls & sound',settings182],
 ...(sim18().lessons.length<8?[[sim18().tutorial?'First-day guide':'Resume first-day guide',()=>{sim18().tutorial=true;tutorial182()}]]:[])],null)
}
function jobs18(){
 const s=sim18(),nearby=book18.findIndex((j,i)=>j.g===3&&!s.done.includes(i)&&dist(origin182(),get(j.path[0]))<25);
 app18('Jobs & missions',s.done.length+'/150 complete · '+rank18()+' · Salary every 3 career shifts',[
 ['Continue story',continue184],['Living Pune · One more plate',roundDesk],['The last bus home',nightDesk],['My life · Skills & bills',lifeDesk],['Breakfast round · Cook & deliver',breakfastDesk],['Work · Practice & contracts',tradeDesk],['IT career · Office & payroll',careerDesk],['City stories · 25 chapters',classicStory],['Regional jobs & trails',regions19],...(current18()?.g>0?[['Resume · '+current18().name,brief18]]:[]),
 ...(nearby>=0?[['Nearby · '+book18[nearby].name,()=>preview182(nearby)]]:[]),
 ...sections18.map((n,g)=>[n+' · '+s.done.filter(i=>book18[i].g===g).length+'/'+book18.filter(j=>j.g===g).length,()=>list18(g)]).slice(1),
 ['Repeatable dispatch · ₹'+contract18(150,s.seed).pay,()=>preview182(150)],
 ['Local work · '+roles[role].name,()=>leave182(openJobs)],['Business · Chai counter',cafe18],['Level rewards',levels182]],null)
}
function challenges182(){app18('Challenges','Pick a city activity.',[2,3,4,5].map(g=>[sections18[g],()=>list18(g)]),jobs18)}
function list18(g,trade){
 const s=sim18(),todo=book18.map((j,i)=>[j,i]).filter(([j,i])=>j.g===g&&!s.done.includes(i)&&(!trade||trade===j.trade));
 if(!todo.length)return app18(sections18[g],'All assignments completed.',[['Extra shift',()=>preview182(150)]],jobs18);
 if(g===1&&!trade)return app18('Careers','Choose a profession. Duty vehicles are available for driving shifts.',trades18.map(([n])=>[n+' · '+todo.filter(([j])=>j.trade===n).length+' left',()=>list18(1,n)]),jobs18);
 if(g===0)todo.length=1;
 app18(trade||sections18[g],g===0?'Next story chapter · Complete them in order.':'Choose a job to see the route and requirements.',todo.map(([j,i])=>[j.name+' · ₹'+j.pay+'  /  '+get(j.path[0]).name,()=>preview182(i)]),trade?()=>list18(1):jobs18)
}
function preview182(i){
 let s=sim18(),j=contract18(i,s.seed),stops=j.path.map(get),length=0,p=origin182();
 for(let q of stops){length+=dist(p,q);p=q}
 let timeEst=Math.max(1,Math.ceil((length/(j.type?8:3.5)+stops.length*15)/60)),req=j.trade==='Ambulance'?'Ambulance':j.type||'Any travel mode';
 let line=j.request?.[0]||(j.dish?'Taste '+j.name+' · Pay ₹'+foodList[j.dish][1]+' upfront':j.verb);
 let text=(j.g===0?chapter184(i):'')+line+'\n'+stops.map(o=>o.name).join(' → ')+'\n₹'+j.pay+' · '+(timeEst>3?'Hard':timeEst>1?'Moderate':'Easy')+' · '+req+'\n'+Math.round(dist(origin182(),stops[0]))+' m to start · ~'+timeEst+' min travel & stops';
 app18(j.name,text,[[s.active===i?'Resume job':'Start job',()=>accept18(i)]],()=>i===150?jobs18():list18(j.g,j.trade))
}
function startRoute182(){
 const s=sim18(),j=current18();
 if(s.active<=1&&room?.hub==='home'&&room.id==='fc')return flat184();
 if(room?.hub==='home'&&!j.test)exitClub();if(room||metro)return brief18();
 setPoint(goal18());
 if(j.type&&!vehicle&&!life.meal&&!life.sitting&&!life.height)duty18();
 if(near18()&&s.active<=1)return enterHome18();
 if(j.test||j.type&&!vehicle)return brief18();
 toast(j.name+' · '+(near18()?'Use Task here':'Follow the gold route'))
}
install182();
