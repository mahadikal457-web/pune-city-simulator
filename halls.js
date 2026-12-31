// Walkable interiors. A floor has an open central promenade and recessed units.
const levels=[
 [[7,'Fashion',0],[8,'Bookshop',1],[20,'Sportswear',2],[21,'Beauty',3],[9,'Electronics',4],[11,'Café',5]],
 [[4,'Food court',5],[22,'Cinema',6],[10,'Arcade',7],[60,'Ice cream',5],[59,'Coffee bar',5],[20,'Sportswear',2]],
 [[12,'Check-in',8],[14,'Baggage desk',9],[11,'Airport café',5],[56,'Security',10],[15,'Taxi desk',11],[13,'Departure gate',12]]
];
const stocks=[
 [['Indigo shirt',130],['Coral jacket',210],['Canvas tote',75]],
 [['Pune walks guide',60],['Mystery novel',90],['Pocket diary',45]],
 [['Running shoes',240],['Cricket bat',180],['Football',110]],
 [['Perfume',135],['Hand cream',75],['Hair clip',35]],
 [['Earphones',245],['Charger',175],['Phone cover',65]]
];
function hall(){return room?.kind==='hub'||room?.kind==='mall'||room?.kind==='airport'}
function setFloor(f){
 room.pin=null;room.floor=f;room.units=levels[f].map(([idx,name,kind],i)=>({idx,name,kind,x:i%2?10:-10,z:-9+Math.floor(i/2)*9}));
 room.crowd=Array.from({length:f===2?20:16},(_,i)=>({id:i%12,x:(i%4-1.5)*2.1,z:(f===2?-12:-9)+Math.floor(i/4)*(f===2?5:5.5)+(i%4)*.6,dir:i%2?1:-1,stride:i}));
 Object.assign(player,{x:0,z:f===1?-11:12,a:f===1?Math.PI:0,speed:0});keysReset()
}
function enterHall(p){
 if(vehicle)return toast('Park and step out first');
 releaseRide();room={...p,returnPoint:{...player},flight:0};cam=0;portraitMode=false;life.shopBag=0;life.phone=false;
 document.body.classList.add('inside');setFloor(p.kind==='mall'?0:2);toast(p.name+' · Use for directory')
}
function hallNear(){
 if(room.hub==='home')return room.units.filter(o=>dist(o,player)<1.93).sort((a,b)=>dist(a,player)-dist(b,player))[0];
 if(room.hub)return room.units.find(o=>dist(o,player)<2.25);
 if(room.floor!==2&&player.z<-10&&Math.abs(player.x)<3.6)return {kind:15,name:'Lift · '+(room.floor?'Ground floor':'First floor')};
 return room.units.find(o=>dist(player,o)<4.65)
}
function hallMenu(){if(room?.local)return localAction();if(room?.wild19)return action19();
 if(room?.scene183)return use183();
 if(room.escalate>0)return;if(room.hub==='home')return homeMenu18();if(room.hub)return hub17();
 if(life.meal)return;
 let u=hallNear();if(u)return visitUnit(u);
 const f=room.floor,actions=room.units.map(o=>[o.name+' · '+(o.x<0?'West':'East')+' · '+(o.z===0?'middle':o.z<0?'far':'near entry'),()=>{room.pin=o;toast('Follow the turquoise marker')}]);
 if(f!==2)actions.unshift(['Escalator · '+(f?'Down':'Up'),()=>{if(player.z>-9){room.pin={x:0,z:-12};toast('Walk to the far end and use the escalator')}else setFloor(1-f)}]);
 if(f===2)actions.push(['Arrivals · Taxi rank',()=>{exitClub();auto17()}]);
 if(f!==2)actions.unshift(['Find lift · '+(f?'Ground floor':'Cinema, arcade & food court'),()=>{room.pin={x:0,z:-13};toast('Lift at the far end')}]);
 actions.push(['Leave building',exitClub]);
 workPanel(room.name,f===2?['Start at Check-in','Continue to Security','Proceed to Gate 01','Flight visit complete'][room.flight]+' · Simulated terminal':(f?'Level 1':'Ground floor')+' · Walk into a shop, then tap Use.',actions)
}
function visitUnit(o){
 if(room)room.pin=null;
 if(o.kind===15)return workPanel('Change floor','Choose how to travel.',[['Lift',()=>change17()],['Escalator',()=>{room.escalate=2.4;player.speed=0;toast('Hold the handrail')}]]);
 let name=o.name,k=o.kind;
 if(k===1&&hall()){
  let parent=room;
  enterMallBooks(parent);return
 }
 if(k<5)return workPanel(name,'₹'+money+' · Select an item',stocks[k].map(([item,price])=>[item+' · ₹'+price,()=>checkout(name,item,price,()=>{life.goods.push(item);life.shopBag=50;toast('Purchased '+item)})]));
 if(k===5)return buyFood({id:'dine-'+o.idx,kind:'restaurant',name});
 if(k===6)return workPanel('Cinema · City lights','Select a seat for the skyline short film.',[...['A4 · Front','D5 · Middle','H6 · Rear'].map((seat,i)=>[seat+' · ₹60',()=>checkout(name,seat,60,()=>{room.film=12;room.row=i})])]);
 if(k===7)return arcade17();
 if(k===9)return baggage17();
 if(k===11)return workPanel(name,'Airport transfer · ₹60',[['Ride to Ramwadi Metro',()=>{if(money<60)return toast('Insufficient funds');money-=60;exitClub();enterMetro(stById.ramwadi);exitMetro()}]]);
 let phase=[8,10,12].indexOf(k);
 if(phase!==room.flight)return toast(['Check in first','Visit Security next','Proceed to Gate 01','Trip complete'][room.flight]);
 workPanel(name,['Collect a fictional boarding pass for the demo flight.','Present your boarding pass to continue.','Scan the pass at the gate and watch the aircraft depart.'][phase],[[['Check in','Show boarding pass','Board flight'][phase],()=>{
  if(phase===2)return enterHub17({name:'PNQ · Boarding'},'plane');
  room.flight++;room.pin=room.units.find(o=>o.kind===[10,12][phase]);if(phase===2)room.fly=10;
  toast(['Boarding pass · Gate 01','Cleared · Go to Gate 01','Boarding complete'][phase])
 }]])
}
function arcade(score,start){
 if(performance.now()-start>9000)return toast('Time up · Try again');
 if(score===5){rep+=2;return toast('Arcade win · +2 reputation')}
 let hit=Math.floor(Math.random()*3);workPanel('Fast hands · '+score+'/5','Tap the star · 9 seconds total',[0,1,2].map(i=>[(i===hit?'★ ':'○ ')+(i+1),()=>arcade(i===hit?score+1:0,start)]))
}
function change17(){let f=1-room.floor;setFloor(f);player.z=-9;player.a=Math.PI;toast(f?'Level 1 · Leisure & dining':'Ground floor · Shops')}
function updateHall(dt){
 if(room.local)return stepLocal(dt);
 if(room.scene183)return step183(dt);
 if(room.escalate>0){room.escalate-=dt;player.z-=dt*.65;if(room.escalate<=0)change17();return}
 let pr=$('prompt');
 if(room.film>0||room.fly>0){room.film=(room.film||0)-dt;room.fly=(room.fly||0)-dt;pr.textContent='End scene';pr.onclick=()=>{room.film=room.fly=0};return}
 let {turn,forward}=controls();player.a-=turn*dt*2.55;player.speed=life.meal?0:forward*(keys.shift?6:4.3);
 let free=(x,z)=>room.hub==='home'?free18(x,z):room.hub?(room.hub==='plane'?Math.abs(x)<.64&&z>-9&&z<10:Math.abs(x)<9.4&&z>-10.65&&z<15.65&&!(Math.abs(Math.abs(x)-5)<2.8&&Math.abs(z-3)<1.1)&&!(Math.abs(x)>7&&z<0)):Math.abs(x)<12.5&&z> -13.6&&z<15.65&&!(Math.abs(Math.abs(x)-5.8)<.86&&[-8,1,10].some(i=>Math.abs(z-i)<1.45))&&!(Math.abs(x)>6.7&&(Math.abs(Math.abs(z)-4.5)<.61||Math.abs(z)>12.55))&&!room.crowd.some(p=>Math.hypot(p.x-x,p.z-z)<.91);
 for(let b of [0,.65,-.65,1.48,-1.48]){
  let x=player.x-Math.sin(player.a+b)*dt*player.speed,z=player.z-Math.cos(player.a+b)*dt*player.speed;
  if(free(x,z)){player.x=x;player.z=z;break}
 }
 if(player.z>15.2&&Math.abs(player.x)<3)return exitClub();
 for(let p of room.crowd){
  let z=p.z+p.dir*dt*(1+p.id%3*.27);
  if(Math.abs(z)>12.8||Math.hypot(p.x-player.x,z-player.z)<1.05||room.crowd.some(q=>p!==q&&Math.hypot(q.x-p.x,q.z-z)<1.1))p.dir*=-1;
  else{p.z=z;p.stride+=dt*1.2}
 }
 let u=hallNear();
 pr.style.display='block';pr.textContent=u?u.name:room.hub==='home'?'Flat guide · Optional':room.hub?'Travel information':room.floor===2?'Terminal directory':room.floor?'Level 1 · Directory':'Ground · Directory';pr.onclick=interact
}

// Stations share interaction distances, animated handovers, approach cues and collision volumes.
function enterLocal(id){
 if(room||ride||metro||vehicle||life.sitting||life.meal||role!=='citizen')return toast('Step out and approach on foot');
 let [name,key,district]=roundAddress(id),p=get(key);if(dist(p,player)>10)return guideRound(id);
 enterHub17({...p,name,district},'local');
 const nodes=[],blocks=[];
 const unit=(tag,name,x,z,w=1.55,d=1.1)=>{nodes.push({tag,name,x,z,w,d});blocks.push({x,z,w,d})};
 if(id==='cafe'){
  unit('till','Sagar · Counter',0,-4.75,3.25);
  unit('pan','Griddle',-4.4,-4.75,2.5);unit('rack','Pickup shelf',4.4,-4.75,2.45);
  for(let j=0;j<3;j++)unit('table'+j,'Table '+(j+1),j===1?3.9:-3.9,j===2?3.7:-.5,1.72,1.45);
  unit('dine','Sit & order',3.9,3.7,1.72,1.45);
  for(let u of nodes)if(u.tag.startsWith('table')||u.tag==='dine')for(let s of [-1,1])blocks.push({x:u.x,z:u.z+s*1.09,w:.65,d:.55})
 }else if(id==='market'){
  for(let side of [-1,1])for(let z of [-3.13,1.6,5.65])blocks.push({x:side*6.03,z,w:1.72,d:.88});
  unit('scale','Weigh & pay',0,-4.7,3);
  for(let j=0;j<3;j++)unit('veg'+j,produce[j],j===1?4.1:-4.1,j===2?3.5:-.6,2.2,1.7)
 }else if(id==='office'){
  unit('manager','Supervisor',0,-4.9,3);unit('desk','Workstation',-4,-.5,2.3);
  unit('print','Printer',4,-.5,1.55);unit('files','File cabinet',-4.6,4.2,1.7)
 }else{
  unit('guard','Security desk',-3.6,4.3,2.35);
  for(let j=0;j<3;j++)unit('door'+j,'Flat '+(201+j),4*(j-1),-5.68,2.6,.28)
 }
 for(let side of [-1,1])for(let z of [-4,0,4])blocks.push({x:6.18*side,z,w:.25,d:.25});
 Object.assign(room,{units:nodes,local:id,blocks,basket:[0,0,0],elapsed:0});
 if(waypoint?.id===key)setPoint(null);
 Object.assign(player,{x:0,z:4.85,a:0,speed:0});faceLocal();
 toast(id==='cafe'&&!roundData().job?'Walk ahead to Sagar or right to the window table':roundHint())
}
function localGoal(){
 const r=roundData(),o=roundOrder(r);
 if(!r.job||r.paused||room.local!==shiftRoom(r))return room.local==='cafe'?'till':null;
 return [[],['table'+o.table,'rack','pan','table'+o.table,'till'],['till','rack','guard','door'+(o.unit-201),'door'+(o.unit-201),'door'+(o.unit-201)],
 ['scale','veg'+r.stock.findIndex((v,i)=>v<o.list[i]),'scale','till'],['files','desk','print','print','manager']][r.job][r.step]
}
function faceLocal(){
 if(!room?.local)return;
 const p=room.units.find(o=>o.tag===localGoal());
 if(p)player.a=Math.atan2(player.x-p.x,player.z-p.z)
}
function localNear(){
 return room.units.filter(p=>dist(p,player)<2.45).sort((a,b)=>dist(player,a)-dist(player,b))[0]
}
function localClear(x,z){
 return Math.abs(x)<6.63&&z> -5.78&&z<7.52&&!room.blocks.some(b=>Math.abs(x-b.x)<b.w/2+.39&&Math.abs(z-b.z)<b.d/2+.38)
}
function stepLocal(dt){
 const m=room.motion,d=room.dining;
 room.elapsed+=dt;
 if(m||d||life.meal){
  player.speed=0;
  if(m&&(m.t+=dt)>=m.duration){room.motion=null;m.done();return}
  if(d){
   if(d.wait>0&&(d.wait-=dt)<=0){life.meal={item:d.item,t:0,bite:0,amount:1};cityAudio.ring()}
   else if(d.wait<=0&&!life.meal){
    Object.assign(player,d.back);room.atDesk=false;room.dining=null;v16.store();toast('Thank you · Come again!')
   }
  }
 }else{
  const {turn,forward}=controls();player.a-=turn*dt*2.65;
  player.speed=forward*(roundCarry()?3.25:keys.shift?5.7:4.05);
  const x=player.x-Math.sin(player.a)*dt*player.speed,z=player.z-Math.cos(player.a)*dt*player.speed;
  if(localClear(x,player.z))player.x=x;
  if(localClear(player.x,z))player.z=z;
  if(player.z>7.13&&Math.abs(player.x)<1.96)return exitClub()
 }
 const u=localNear(),pr=$('prompt'),g=localGoal();
 pr.style.display=m||d?'none':'block';pr.onclick=interact;
 const hint=u?.tag.startsWith('veg')?'Pick '+u.name+' +1':u?(u.tag===g&&roundData().job&&!roundData().paused?roundHint():u.name):'Shift guide';
 pr.textContent=(compact()?'':'F · ')+hint
}
function reachLocal(p,item,done,duration=.92){
 if(!room?.local||room.motion||room.dining)return;
 keysReset();player.speed=0;player.a=Math.atan2(player.x-p.x,player.z-p.z);
 room.motion={t:0,duration,item,done};cityAudio.handling(item)
}
function localAction(){
 if(!room?.local||room.motion||room.dining||life.meal)return;
 const p=localNear(),r=roundData(),o=roundOrder(r);
 if(!p)return roundDesk();
 const tag=p.tag,doing=r.job&&!r.paused&&room.local===shiftRoom(r);
 if(tag==='dine'&&!roundCarry()){
  return app18('Window table','Sagar’s canteen · Please take a seat. Your server brings the food to you.', ['misal','vada','chai'].map((item,i)=>[plates[i]+' · ₹'+foodList[item][1],()=>pay18(foodList[item][1],()=>{
   room.dining={back:{...player},item,wait:4};room.atDesk=true;
   Object.assign(player,{x:p.x,z:p.z+1.12,a:0,speed:0});keysReset();v16.store()
  })]),null)
 }
 if(room.local==='market'&&(!doing||r.job===3&&r.step===1))return shopProduce(p,doing);
 if(!doing){
  if(tag==='till'&&(r.invite||r.missed))return meetAtTill();
  if(tag==='till'&&r.served&&!r.decision)return app18('A spare meal','Would you set aside a plate for Meera’s son?',[['Give ₹35',()=>choosePlate(true)],['Save for rent',()=>choosePlate(false)]],roundDesk);
  if(!r.job&&tag==='till')return chat183('Sagar   /   FC Road','Namaskar! The college crowd is on its way. Can you take the tables? Or there’s a lunch going to Kalyani Nagar. If you’re hungry, the window seat is yours.',[['Work the tables',()=>beginRound(1)],['Take a delivery',()=>beginRound(2)],['See all shifts',roundDesk]],1);
  return roundDesk()
 }
 const correct=tag===localGoal(),next=(item,fn=roundNext)=>reachLocal(p,item,fn);
 if(!correct){if(tag.startsWith('door')&&r.step===3)return wrongRound('Wrong flat · '+roundHint());return toast('Try '+roundHint())}
 switch(r.job){
 case 1:
  if(r.step===0)return chat183('Table '+(o.table+1)+'   /   Student','My lecture starts in ten minutes. One '+plates[o.dish].toLowerCase()+', please. I’ll pay at the till.',[['Write order',()=>next('folder')]],2);
  if(r.step===1)return app18('Kitchen pass','Table '+(o.table+1)+' · Match your order slip.',plates.map((n,i)=>[n,()=>i===o.dish?next('tray'):wrongRound('The slip says '+plates[o.dish])]),null);
  if(r.step===2)return stoveRound(p,o.dish);
  if(r.step===3)return next('tray');
  return next('folder',finishRound);
 case 2:
  if(!r.step)return chat183('Sagar','Flat '+o.unit+', '+roundAddress('society')[0]+'. Two tiffins and a flask. Check the receipt before you leave it with anyone.',[['Collect slip '+o.code,()=>next('folder')]],1);
  if(r.step===1)return app18('Check the parcel','Receipt '+o.code+' · Find the matching seal.',[0,1,2].map(i=>{
   const code=o.code+((i+r.serial)%3-1)*9;
   return ['Seal '+code,()=>code===o.code?next('parcel'):wrongRound('That parcel belongs to another rider')]
  }),null);
  if(r.step===2)return chat183('Security','Which flat? The resident needs to approve your entry.',[201,202,203].map(v=>['Flat '+v,()=>v===o.unit?next('parcel'):wrongRound('Check the flat on your receipt')]),3);
  if(r.step===3){cityAudio.ring();return reachLocal(p,'parcel',roundNext,1.38)}
  if(r.step===4)return chat183(['Resident','Nurse on break','Retired conductor'][r.route],'You’re here! The last two digits on my phone are '+o.code%100+'. What’s the number on the bag?',[0,1,2].map(i=>{
   let code=o.code+((i+r.serial+1)%3-1)*4;
   return ['Order '+code,()=>code===o.code?next('parcel'):wrongRound('Compare the last two digits')]
  }),2);
  return reachLocal(p,'parcel',finishRound,1.4);
 case 3:
  if(!r.step)return next('produce');
  if(r.step===2)return weighLocal(true);
  return next('produce',()=>{sim18().cityLife.pantry+=2;finishRound()});
 case 4:
  if(!r.step)return app18('Archive','Pull the file for '+o.supplier+'.',['Tulsi Traders','Swargate Supply','Deccan Dairy'].map(n=>[n,()=>n===o.supplier?next('folder'):wrongRound('Check the supplier')]),null);
  if(r.step===1){room.typing=true;return reachLocal(p,'folder',()=>{room.typing=false;openLedger()},1.34)}
  if(r.step===2)return reachLocal(p,'folder',roundNext,1.4);
  if(r.step===3)return next('folder');
  return next('folder',finishRound)
 }
}
function wrongRound(msg){roundData().errors++;cityAudio.foot(true);toast(msg)}
function shopProduce(p,work){
 const r=roundData(),o=roundOrder(r),basket=work?r.stock:room.basket;
 if(p.tag==='scale')return weighLocal(work);
 const i=Number(p.tag.slice(-1));
 if(work&&basket[i]>=o.list[i])return toast('That crate is full · '+roundHint());
 if(basket[i]>=6)return toast('Basket full for this item');
 reachLocal(p,'produce',()=>{
  basket[i]++;
  if(work&&basket.every((v,k)=>v===o.list[k]))return roundNext();
  toast(produce.map((n,j)=>n+' '+basket[j]+(work?'/'+o.list[j]:'')).join(' · '));v16.store()
 },.58)
}
function weighLocal(work){
 const r=roundData(),o=roundOrder(r),b=work?r.stock:room.basket;
 const value=b.reduce((n,v,i)=>n+v*o.price[i],0);
 if(!value)return toast('Walk to the produce stands to fill your basket');
 const slip=b.map((v,i)=>produce[i]+'   '+v+' × ₹'+o.price[i]).join('\n');
 if(work)return app18('Mandai   /   Weigh slip',slip+'\nSagar gave you ₹200. How much should he get back?',[-5,0,5].map((_,i)=>{
  const change=200-value+5*((i+r.serial)%3-1);
  return ['Return ₹'+change,()=>change===200-value?roundNext():wrongRound('Add the lines and subtract the total from ₹200')]
 }),null);
 app18('Your basket',slip+'\nTotal ₹'+value+' · '+b.reduce((a,n)=>a+n,0)+' pantry portions',[['Pay & take home',()=>pay18(value,()=>{citizenLife().pantry+=b.reduce((a,n)=>a+n,0);b.fill(0);v16.store();toast('Stored in your kitchen')})],['Empty basket',()=>b.fill(0)]],null)
}
function openLedger(){
 const r=roundData(),o=roundOrder(r),bad=(r.serial+1)%4;
 const nums=[4,8,12,6].map((n,i)=>[n+r.serial%5,12+i*3+o.price[0]]);
 const sum=nums.reduce((v,[a,b])=>v+a*b,0);
 app18(o.supplier,'Match each invoice to quantity × rate. Select the incorrect line, then correct the control total.',nums.map(([a,b],i)=>['GRN '+(318+i)+'     '+a+' × ₹'+b+'     ₹'+(a*b+(i===bad?15:0)),()=>{
  if(i!==bad)return wrongRound('That line agrees. Try the other three.');
  app18('Revised payable','Invoice ₹'+(sum+15)+' includes ₹15 too much. Deduct a further ₹50 for the advance.',[0,1,2].map(j=>{
   const v=sum-50+((j+r.serial+2)%3-1)*15;
   return ['Post ₹'+v,()=>v===sum-50?roundNext():wrongRound('Deduct both the error and the advance')]
  }),null)
 }]),null)
}
function stoveRound(p,dish){
 const r=roundData(),goal=3+dish,actions=[['Toast pav','Warm usal','Pour tarri'],['Fry vada','Toast pav','Add chutney'],['Brew leaves','Pour milk','Strain chai']][dish];
 const index=r.items;
 if(index>=3){r.items=0;return roundNext()}
 app18(plates[dish],'Step '+(index+1)+' / 3 · '+actions[index]+'\nSet heat to '+(goal+index)+' marks, then work the stove.',[],null);
 let value=1;
 const dial=document.createElement('div');dial.className='flameDial';
 const show=()=>dial.textContent='●'.repeat(value)+'○'.repeat(8-value);
 show();$('workText').append(dial);
 for(let [n,d] of [['Lower heat',-1],['Raise heat',1],[actions[index],0]]){
  let b=document.createElement('button');b.textContent=n;b.onclick=()=>{
   if(d){value=clamp(value+d,1,8);return show()}
   if(value!==goal+index){r.errors++;dial.style.color='#ffb784';return}
   $('workClose').click();reachLocal(p,'tray',()=>{r.items++;if(r.items===3){r.items=0;roundNext()}else stoveRound(p,dish)},.75)
  };$('workActions').append(b)
 }
}
