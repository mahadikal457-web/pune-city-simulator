const foodList={
 bhel:['Bhel puri',40,22,0],sweet:['Kaju katli',55,16,0],
 fruit:['Fresh fruit cup',35,18,12],vada:['Vada pav',25,30,0],burger:['Camp burger',120,48,0],chai:['Cutting chai',15,4,24],
 misal:['Misal pav',65,40,0],mastani:['Mango Mastani',80,15,30],ice:['Ice cream',30,14,7],
 lime:['Lime soda',35,0,38],juice:['Kokum cooler',65,0,40],wine:['Wine (glass)',240,0,6],vodka:['Vodka (small serve)',210,0,0],beer:['Beer',180,4,8],pizza:['Pizza slice',95,32,0],sandwich:['Grilled sandwich',80,30,0],coffee:['Coffee',65,3,18]
};
const life={clock:0},touchInput={forward:0,turn:0,gas:false,brake:false};
let room=null,quality='Auto',cap=1000,musicOn=true;
function resetLife(){
 if(room?.heritage)finishVisit();
 room=null;document.body.classList.remove('inside');cityAudio.reset();walkPhase=0;strideBlend=0;
 Object.assign(life,{lastHorn:0,sim:new18(),city:fresh17(),cut:false,landing:0,momentum:0,clock:0,boost:0,case:false,hunger:84,water:82,bag:[],trash:0,meal:null,sitting:null,height:0,vy:0,dance:false,shopBag:0,phone:false,carryBag:false,goods:[],alcohol:0});
 $('lifeAction').hidden=true;
}
function isDrink(k){return ['chai','lime','juice','mastani','wine','vodka','beer','coffee'].includes(k)}
function buyFood(p){
 if(vehicle||metro){toast('Park and step out to order');return}
 if(life.meal){toast('Finish your snack first');return}
 const options=p.menu|| (p.name.startsWith('Fruit cart')?['fruit','juice','lime']:p.name.startsWith('Tea stall')?['chai','coffee','vada']:p.id==='dine-60'?['ice','mastani']:p.id==='dine-59'?['coffee','sandwich']:p.id==='burger'?['burger','lime','ice']:p.id==='garden'?['vada','chai','lime']:p.kind==='club'?['wine','vodka','beer','juice','lime']:p.kind==='restaurant'?['pizza','sandwich','coffee','lime','ice']:['misal','chai','mastani','ice','vada']);
 workPanel(p.name,'Wallet ₹'+money+' · Choose a single serving.',options.map(id=>[foodList[id][0]+'  ·  ₹'+foodList[id][1],()=>{
  const [name,price]=foodList[id];
  if(money<price)return toast('Insufficient funds');
  if(life.bag.length>=8)return toast('Bag full · use an item first');
  checkout(p.name,name,price,()=>{life.bag.push(id);life.shopBag=0;life.phone=false;
  if(waypoint===p)waypoint=null;
  if(!completion.has(p.id)){rep++;completion.add(p.id)}
  let drink=isDrink(id);
  workPanel(name,'Collected from the counter · ₹'+money+' left',[[drink?'Drink now':'Eat now',()=>consume(life.bag.length-1)],['Keep in bag',()=>toast('Packed · Open Bag to use it')]])
  })
 }]))
}
function consume(i){
 if(vehicle||metro||life.meal||life.height>0)return toast('Use food while on foot');
 const item=life.bag.splice(i,1)[0];if(!item)return;
 toastTimer=0;$('toast').style.opacity=0;life.meal={item,t:0,bite:0,amount:1};life.dance=life.phone=false;life.shopBag=0;player.speed=0;portraitMode=false;
}
function bagMenu(){
 if(deal||!playing||paused()||room?.treatment||servicing)return;
 const actions=life.bag.map((k,i)=>['Use '+foodList[k][0],()=>consume(i)]);
 actions.unshift(['Documents & cargo',bag183]);if(!vehicle&&!metro){
  actions.push([life.carryBag?'Remove backpack':'Wear backpack',()=>{life.carryBag=!life.carryBag}]);
  if(life.goods.length)actions.push(['Purchases ('+life.goods.length+')',items17]);
  actions.push([life.phone?'Put phone away':'Hold phone',()=>{life.phone=!life.phone;life.shopBag=0}]);
  if(life.trash)actions.push(['Discard waste ('+life.trash+')',()=>discard()]);
 }
 workPanel('Your bag · '+life.bag.length+'/8','Fullness '+Math.round(life.hunger)+'% · Hydration '+Math.round(life.water)+'% · Energy '+Math.round(energy)+'% · ₹'+money,actions)
}
function discard(){
 const bin=bins.find(b=>dist(player,b)<3);
 if(!bin&&!room)return toast('Use a green bin next to a bench');
 life.trash=0;toast('Waste disposed')
}
const bins=[];
function createBins(){
 for(let s of stops){let x=s.x+1.58,z=s.z;bins.push({x,z});
 box(x,0,z,.56,.91,.54,'147451');box(x,.88,z,.61,.1,.58,'224335');box(x,.62,z-.28,.31,.12,.02,'f6eee0');insertBlock({x,z,w:.56,d:.56})}
}
function nearbyBench(){return stops.find(s=>dist(s,player)<2.8)}
function sitStreet(){
 if(life.sitting){const p=findSpace({x:life.sitting.x,z:life.sitting.z-.93},true);if(p){Object.assign(player,p);life.sitting=null}return}
 let bench=nearbyBench();if(!bench||vehicle||metro||room||life.meal)return;
 if(crowdNear(bench.x,bench.z-.5,.76)||contact(hull({...bench,a:0}),null))return toast('Seat occupied');
 life.sitting=bench;Object.assign(player,{...bench,a:0,speed:0})
}
function jump(){
 if(paused()||!playing||vehicle||metro||life.meal||room?.heritage||room?.treatment||deal||ride)return;
 if(life.sitting)return sitStreet();
 if(life.height===0&&!life.vy){cityAudio.jump();life.momentum=Math.max(player.speed,(keys.shift&&controls().forward>0)?7.65:0);life.vy=life.momentum>5?5.35:4.95;life.dance=false}
}
function stepLife(dt){
 life.landing=Math.max(0,life.landing-dt);life.clock+=dt;life.boost=Math.max(0,life.boost-dt);life.alcohol=Math.max(0,life.alcohol-dt*.16);life.shopBag=Math.max(0,life.shopBag-dt);
 life.hunger=Math.max(0,life.hunger-dt*(Math.abs(player.speed)>5&&!vehicle?.22:.082));
 life.water=Math.max(0,life.water-dt*(life.dance?.29:.12));
 if(!life.hunger||!life.water)energy=Math.max(5,energy-dt*.28);
 if(life.sitting)energy=Math.min(100,energy+dt*1.8);
 if(life.vy||life.height){
  life.height=Math.max(0,life.height+life.vy*dt-5.5*dt*dt);life.vy-=dt*11;
  if(!life.height){cityAudio.land();life.landing=.24;life.vy=0;life.momentum=0;if(!room&&obstacle(player.x,player.z,.325)){let pos=findSpace(player,true);if(pos)Object.assign(player,pos)}}
 }
 let m=life.meal;
 if(m){
  let prev=Math.floor(m.t/1.52);m.t+=dt;let k=Math.floor(m.t/1.52);
  m.bite=(m.t/1.52)%1;
  if(k>prev){const f=foodList[m.item];life.hunger=Math.min(100,life.hunger+f[2]/3);life.water=Math.min(100,life.water+f[3]/3);if(!['wine','vodka','beer'].includes(m.item))energy=Math.min(100,energy+8);m.amount=1-k*.24}
  if(k>=3){if(['wine','vodka','beer'].includes(m.item))life.alcohol=Math.min(100,life.alcohol+18);if(foodList[m.item][2]>0&&m.item!=='beer')life.boost=32;life.meal=null;life.trash++;if(m.trail!=null&&sim18().active===m.trail)return advance18();toast('Finished '+foodList[m.item][0]+(life.boost?' · Energy boost 32s':' · Waste stored in bag'))}
 }
}
function actionNear(){
 if(vehicle||metro||life.meal)return '';
 if(room?.kind==='club')return life.dance?'Stop dancing':'Dance';
 if(room)return '';
 if(life.sitting)return 'Stand up';
 if(crossing17()&&!walk17)return 'Cross here';
 const contact=contact17();if(contact)return contact.animal?'Care':'Talk';
 if(stationContext&&!waypoint&&dist(player,get(stationContext))<10)return 'Nearby';
 if(nearbyBench())return 'Sit down';
 if(life.trash&&bins.some(b=>dist(b,player)<3))return 'Use bin';
 return ''
}
function useLifeAction(){
 if(actionNear()==='Cross here')return request17();
 if(!room&&!vehicle&&!metro&&!life.sitting&&contact17())return talk17(contact17());
 if(actionNear()==='Nearby')return localMenu(get(stationContext).station);
 if(room?.kind==='club'){life.dance=!life.dance;life.phone=false;return}
 if(nearbyBench()||life.sitting)sitStreet();else if(life.trash)discard()
}
function poseForPlayer(){
 if(life.meal)return life.meal;
 if(room?.local&&room.typing)return {typing:true};
 if(room?.local&&room.motion)return {reach:Math.sin(Math.PI*room.motion.t/room.motion.duration),item:room.motion.item};
 const parcel=roundCarry();if(parcel)return {item:parcel};
 if(room?.held)return {item:'book',pick:(room.pick||0)/.85};
 if(life.dance)return {dance:true};
 if(life.sitting)return {rest:true};
 if(life.height)return {jump:true};
 if(life.phone)return {item:'phone'};
 if(life.shopBag>0)return {item:'bag'};
 return null
}
// Local hand targets in metres. Model each food in the same coordinate system as the actor.
function poseArms(r,look,pose,root,w,shoulder,front,id){
 const {limb,oval,form}=r,{shirt,skin}=look;
 const k=pose.item,phase=pose.bite||0,bite=Math.pow(Math.sin(phase*Math.PI),2),amount=pose.amount||1;
 const dance=pose.dance,beat=(room?.beatTime??life.clock)*Math.PI*4+id*.13;
 let y=root+.24+bite*.402,z=-.392+bite*.19,x=k==='burger'?0:.117*(1-bite);
 if(k==='mastani'||k==='ice')y-=.115;
 if(k==='phone'){y=root+.29;z=-.37}
 if(k==='book'){x=.155;y=root+.28;z=-.36-.22*(pose.pick||0)}
 if(k==='bag'){y=root-.116;z=-.08;x=.318}
 let grip=[x,y,z];
 const cup=isDrink(k);
 const load=['parcel','tray','produce','folder'].includes(k);
 if(load){x=0;y=root+.17;z=-.37-(pose.reach||0)*.18}
 for(let s of [-1,1]){
  let cap=[s*w,shoulder,front],elbow=[s*.284,root+.19,-.104],hand=[s*.255,root-.118,-.085];
  if(dance){
   const h=Math.sin(beat*.5+s*1.5+id),raised=(id%3===0||s===1&&id%2===1);
   elbow=[s*(.375+.045*h),shoulder+(raised?.017:-.19)+.066*h,-.093];
   hand=raised?[s*(.287+.098*h),elbow[1]+.246+.025*h,-.176]:[s*(.214+.081*h),elbow[1]+.13*h,-.302]
  }
  else if(load||pose.reach||pose.typing){
   elbow=[s*.23,root+.19,-.13];hand=[s*.184,load?y:root+.26+.025*Math.sin(life.clock*16+s),load?z:-.39-(pose.reach||0)*.17]
  }
  else if(pose.jump){elbow=[s*.36,root+.36,.08];hand=[s*.53,root+.48,-.14]}
  else if(k==='burger')hand=[s*.098,y,z];
  else if(k==='misal'||k==='bhel')hand=s===1?[.13-.1*bite,y,z+.076]:[-.097,root+.226,-.382];
  else if(k&&s===1)hand=[x+.025,y,z+.025];
  else if(life.sitting&&pose===life.meal||pose.rest)hand=[s*.14,root+.114,-.34];
  if(hand[1]>root+.32&&!dance&&!pose.jump)elbow=[s*.236,root+.27+.102*bite,-.208];
  oval(shirt,...cap,.079,.082,.087);limb(shirt,cap,elbow,.077,.052);limb(skin,elbow,hand,.054,.034);oval(skin,...hand,.046,.05,.054);
 }
 if(!k)return;
 if(load){
  const base=k==='folder'?'246477':k==='tray'?'9ebac1':k==='produce'?'a46736':'ca7b38';
  const h=k==='tray'?.024:k==='folder'?.049:.21;
  form(base,[[y-.031,0,z,.22,.168],[y+h,0,z,.22,.17]],8);
  form(k==='folder'?'fff5cf':'e5c78b',[[y+h,0,z,.216,.168],[y+h+.02,0,z,.219,.167]],8);
  if(k==='parcel')for(let s of [-1,1])limb('7b3424',[s*.12,y+h,z],[0,y+h+.11,z],.012,.012);
  if(k==='tray'||k==='produce')for(let j=-1;j<2;j++)oval(['d96737','f2bb4b','739539'][j+1],j*.1,y+h+.045,z,.068,.05,.066);
  return
 }
 let a=.105*amount;
 if(['burger','vada','pizza','sandwich'].includes(k)){
  snack15(r,k,x,y,z-.02,amount);
 }else if(k==='fruit'){
  form('e9d6b8',[[y-.055,x,z,.057,.057],[y+.027,x,z,.084,.084]]);
  for(let j=0;j<6;j++)oval(['df5649','ebad4e','8cb656'][j%3],x+.044*Math.sin(j),y+.027*amount,z+.044*Math.cos(j),.034,.036*amount,.034)
 }else if(cup){
  if(k==='wine'){
   form('c4d7dc',[[y-.07,x,z,.055,.055],[y-.056,x,z,.055,.055],[y-.045,x,z,.01,.01],[y+.013,x,z,.01,.01],[y+.028,x,z,.04,.04]]);
   form('8c2947',[[y+.028,x,z,.044,.044],[y+.092,x,z,.061,.061],[y+.113,x,z,.056,.056]]);
   oval('ad4260',x,y+.113,z,.055,.008,.055)
  }else{
  let depth=k==='chai'||k==='vodka'?.111:k==='wine'?.145:.178;
  form(k==='chai'||k==='coffee'?'be7d43':k==='juice'||k==='wine'?'ae3257':k==='vodka'?'e3e9e7':'ffd081',[[y-.057,x,z,.045,.046],[y+depth-.06,x,z,.061,.061]]);
  oval('fff3d1',x,y+depth-.056,z,.061,.009,.06);
  if(k==='mastani')limb('ff5c86',[x,y+.107,z],[x,y+.209,z+.045],.007,.007);
  }
 }else if(k==='misal'||k==='bhel'){
  form('d6dadd',[[root+.18,-.072,-.385,.073,.074],[root+.273,-.072,-.385,.129,.129]]);
  oval('d06122',-.072,root+.279,-.385,.113,.02*amount,.113);
  limb('bfcadb',[.13-.1*bite,y,z+.08],[0,y+.042,z],.013,.013);oval('e39036',0,y+.046,z,.029,.016,.041)
 }else if(k==='ice'){
  form('df9946',[[y-.058,x,z,.018,.018],[y+.09,x,z,.058,.058]]);oval('ffb6b5',x,y+.12,z,.07*amount,.068*amount,.07*amount)
 }else if(k==='book'){
  form('af502f',[[y-.14,x,z,.12,.035],[y+.15,x,z,.12,.035]],4);
  form('fff0b8',[[y-.115,x,z+.01,.105,.038],[y+.138,x,z+.01,.105,.038]],4)
 }else if(k==='sweet'){oval('ffefca',x,y,z,.058*amount,.034,.046)}
 else if(k==='phone'){
  form('182836',[[y-.071,x,z,.058,.014],[y+.096,x,z-.04,.058,.014]]);oval('85d5e5',x,y+.022,z,.046,.06,.009)
 }else if(k==='bag'){
  form('c39250',[[y-.39,x,z,.104,.13],[y-.13,x,z,.111,.146]]);
  for(let s of [-1,1])limb('744026',[x,y,z],[x,y-.14,z+.1*s],.009,.009)
 }
}
