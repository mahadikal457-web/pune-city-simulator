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
function hallMenu(){if(room?.wild19)return action19();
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
