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
 if(room.hub)return room.units.find(o=>dist(o,player)<2.25);
 if(room.floor!==2&&player.z<-10&&Math.abs(player.x)<3.6)return {kind:15,name:'Lift · '+(room.floor?'Ground floor':'First floor')};
 return room.units.find(o=>dist(player,o)<4.65)
}
function hallMenu(){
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
function drawHall(w,h){
 let f=room.floor,airport=f===2,a=player.a+(life.meal?2.7:0),b=life.meal?1.65:3.75,eye=[clamp(player.x+Math.sin(a)*b,-14.5,14.5),life.meal?1.53:2.6,clamp(player.z+Math.cos(a)*b,-15.6,16.8)],t=life.clock;
 let aim=[player.x,life.meal?1.36:1.35,player.z];
 dynamic.length=0;batch=dynamic;
 if(room.hub){if(room.hub==='home'){eye=[clamp(eye[0],-5.65,5.65),2.65,clamp(eye[2],-5.7,7.65)]}if(room.hub==='plane'){eye=[room.belt?-.7:0,room.belt?1.39:2.05,player.z+1.2];aim=[player.x-Math.sin(player.a)*3,1.45,player.z-Math.cos(player.a)*3]}drawHub17()}else if(room.fly>0||room.film>0){
  let sky=room.fly>0?'89bade':'eda778';eye=[0,4,room.fly>0?28:14+(room.row||0)*4];aim=[0,5,0];box(0,-5,-44,180,70,2,sky);plane(0,0,180,150,'57755e');
  if(room.fly>0){strip(-75,0,75,0,12,.12,'454956');jet((5-room.fly)*6,0,Math.max(0,5-room.fly)*1.85,-Math.PI/2)}
  else{for(let i=0;i<42;i++){let x=(i*5+t*3)%140-70,y=5+Math.sin(i*11)*4;box(x,0,-16-i%3*4,4.8,y,5,'403c57');for(let j=2;j<y;j+=2)box(x,j,-13.4-i%3*4,2,.6,.1,'ffce75')}metroCoach((t*5)%50-25,-5,Math.PI/2,true,0)}
 }else{
  let timber=airport?'36566d':'7f523e',cream='f3e4cf';
  plane(0,0,31,35,airport?'b4c6d0':'decfbb',0);
  for(let s of [-1,1])strip(4.9*s,-17,4.9*s,17,.18,.009,airport?"276298":"9c6842");
  for(let i=-16;i<=16;i+=2){strip(-15,i,15,i,.034,.012,'8c959b');strip(i,-17,i,17,.03,.012,'a5a09d')}
  box(0,7,0,31,.2,35,cream);box(0,7.01,0,10,.1,33,'a7cfe1');box(0,6.95,0,9.8,.055,33,'b2d5e8');
  for(let i=-16;i<=16;i+=2)box(0,6.86,i,10,.1,.12,'f8f3df');
  for(let s of [-1,1]){
   box(15*s,0,0,.18,7,35,timber);if(!airport||s>0)box(0,0,17.2*s,30.4,7,.17,timber);
   box(5.2*s,6.71,0,.22,.18,34,'fff9dc');
   for(let z of [-13.5,-4.5,4.5,13.5]){box(7.2*s,0,z,.54,6.9,.59,cream);box(10.9*s,0,z,7.9,4.6,.2,timber)}
  }
  for(let side of [-1,1]){
   for(let z of [-8,1,10]){
    let x=5.8*side;
    box(x,0,z,1.2,.55,2.4,timber);box(x,.55,z,1.05,.38,2.28,airport?'30678a':'487152');
    if(!airport){box(x,.9,z,.14,1.09,.14,'65442a');pyramid(x,1.61,z,1.34,1.45,1.34,'3e794f',7);pyramid(x,1.57,z,1.34,-.54,1.34,'295437',7)}
   }
  }
  if(!airport)for(let j=0;j<13;j++){
   let n=(j+t*2.5)%13;box(0,.15*n,-11-n*.34,2,.17,.36,'67777c');box(0,.15*n+.17,-10.86-n*.34,2,.025,.035,'ffbd47');
   for(let s of [-1,1])box(s*1.1,.15*n,-11-n*.34,.16,1,.37,'264151')
  }
  board9(airport?1:0,0,4.35,-16.94,12,1.55);board9(airport?3:6,0,2.7,-15.37,4,.76);
  if(airport){
   // Full-height glazing facing the apron.
   box(0,-3,-72,160,50,1,'95cbea');plane(0,-43,110,54,'85919b',-.06);
   strip(-48,-31,48,-31,.24,.03,'f1ca63');
   jet(-4,-38,0,-Math.PI/2);jet(27,-48,0,.24);
   for(let i=-15;i<=15;i+=5)box(i,0,-17,.13,7,.17,'203a4a');
   box(0,0,-17,31,.68,.22,timber);box(0,5.85,-17,31,1.15,.21,timber);
   for(let i=0;i<4;i++){let x=(t*2.4+i*1.8)%65-31;box(x,.12,-25,1.61,.89,1.14,i?'eeaa3b':'f5eee6');for(let d of [-.55,.55])box(x+d,0,-24.5,.3,.31,.24,'223034')}
  }else for(let s of [-1,1])box(s*1.08,0,-15.55,2.12,3.7,.2,'78919d');
  sign(0,3.3,16.93,4,.8,Math.PI,26);
  for(let u of room.units){
   let side=Math.sign(u.x),angle=-side*Math.PI/2;
   let col=airport?'173e64':['814455','22564f','354665','934a35','373344','175462'][u.kind%6];
   box(7.4*side,3.65,u.z,.5,1.8,8.6,col);board9(u.idx,7.12*side,4,u.z,7.7,1.04,angle);
   box(5.65*side,3.34,u.z,3,.83,.21,col);
   board9(u.idx,5.65*side,3.375,u.z+.119,2.95,.76);
   board9(u.idx,5.65*side,3.375,u.z-.119,2.95,.76,Math.PI);
   box(4.29*side,4.17,u.z,.055,2.79,.055,timber);
   box(13.48*side,0,u.z,1,1.15,7.3,timber);box(13.48*side,1.15,u.z,1.3,.1,7.45,cream);
   box(14.77*side,0,u.z,.2,4.4,8.4,col);
   for(let j=-3;j<=3;j++)for(let k=0;k<3;k++)box(14.56*side,1.6+k*.76,u.z+j,.27,.5,.7,airport?(k===1?'48b9ad':'5285aa'):['c37e51','77b6ab','e9d2a0','a55553'][(j+3+k)%4]);
   if(dist(u,player)<17)person(side*14.12,u.z,side*Math.PI/2,'22564f',0,false,u.idx%12)
  }
  for(let p of room.crowd)if(dist(player,p)<(compact()?16:19)){person(p.x,p.z,p.dir===1?Math.PI:0,'425a73',p.stride,false,p.id);if(airport){box(p.x+.38,.09,p.z,.33,.56,.36,'284156');box(p.x+.38,.55,p.z,.05,.44,.07,'7c8589')}}
  if(room.pin){let p=room.pin;junction(p.x,p.z,1.5,.08,'36bfa8');pyramid(p.x,2.7+Math.sin(t*3)*.12,p.z,.74,-.6,.74,'46dbbe')}
  person(player.x,player.z,player.a,'345268',player.speed,true,0)
 }
 let vp=mul(perspective(w/h),look(eye,aim));gl.clearColor(.53,.72,.84,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(uVP,false,vp);gl.uniform3fv(uEye,eye);gl.uniform3fv(uSky,[.55,.74,.85]);gl.uniform1f(uDay,1);
 for(let p of places)p.label.style.display='none';
 bind(db);gl.bufferData(gl.ARRAY_BUFFER,dynamic.view(),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);if(soft)softwareRender(vp,eye,w,h,false)
}
