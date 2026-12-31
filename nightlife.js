const clubs=[
 {id:'neon',name:'Publiq',x:495,z:-269,idx:24,theme:0,side:-1},
 {id:'glow',name:'L-7 Club',x:526,z:-269,idx:25,theme:1,side:-1},
 {id:'ballr',name:'Ballr',x:556,z:-269,idx:28,theme:2,side:-1},
 {id:'gilt',name:'Gilt',x:509,z:-251,idx:29,theme:3,side:1},
 {id:'highness',name:'Her Highness',x:548,z:-251,idx:30,theme:4,side:1}
];
function clubStreet(){
 for(let c of clubs){
  let x=c.x,z=c.z+c.side*11,col=['48ded6','fa73aa','d29cfe','e7be55','a8c7ff'][c.theme],front=-c.side,angle=front===1?0:Math.PI;
  box(x,0,z,25,9,18,'25273e',0,true);
  for(let i=-2;i<=2;i++){
   box(x+i*5,.34,z+front*9.07,4.65,3.4,.15,i?'343459':'15141e');
   box(x+i*5,5.7,z+front*9.07,4.65,2.45,.15,'324363')
  }
  for(let i of [-1,1]){box(x+i*2.3,0,z+front*9.21,.15,3.85,.15,col);box(x+i*11.8,0,z+front*9.21,.18,8.8,.15,col)}
  sign(x,3.8,z+front*9.3,14,1.78,angle,c.idx);
  box(x,8.6,z,25.3,.15,18.4,col);box(x,3.54,z+front*9,7,.12,2.3,col)
 }
}
function enterClub(c){
 if(vehicle)return toast('Park and exit first');
 releaseRide();room={...c,kind:'club',returnPoint:{...player},crowd:[]};
 for(let i=0;i<14;i++){
  let x=i<10?(i%5-2)*1.57:(i%2?-6.2:5.1),z=i<10?-3.1+3.4*Math.floor(i/5):i<12?2:4.5;
  room.crowd.push({x,z,id:(i+c.theme*3)%12,a:i<10?i*.99:i%2?-1.6:1.6,snack:i>=10})
 }
 Object.assign(player,{x:0,z:6,a:0,speed:0});time+=(1260-time%1440+1440)%1440;cam=0;life.dance=false;life.phone=false;life.shopBag=0;portraitMode=false;
 document.body.classList.add('inside');keysReset();cityAudio.sync();toast(c.name+' · Walk to the bar on the right')
}
function exitClub(){
 if(room?.local&&(room.motion||room.dining||life.meal))return toast('Finish at the table first');
 if(room?.local){stop183();document.body.classList.remove('localVisit')}
 if(room?.exchange)return toast('Finish the exchange first');
 if(room?.scene183==='temple'&&sim18().shoes183&&!room.entering183){
  room.returning=true;room.pin=room.units[0];room.last=null;return toast(hint183())
 }
 if(room?.heritage&&!room.fort&&sim18().shoes183)return return183();
 if(!room)return;
 if(room.preparing||room.served)return toast('Collect your meal before leaving');
 if(room.hub==='home')lesson182(4);if(room.heritage)finishVisit();
 if(room.wild19){
  const stop=room.i===0?0:clamp(Math.round(-player.z/64),0,room.names.length-1);
  const gate=regionSites.find(p=>p.region===room.i&&p.stop===stop);
  if(gate){gateLock=gate;Object.assign(room.returnPoint,gateExit(gate))}
 }
 if(room.parent){
  let p=room;room=p.parent;Object.assign(player,p.returnPoint,{speed:0});keysReset();toast(room.kind==='airport'?'Back at Gate 01':'Back in the mall');return
 }
 $('prompt').onclick=interact;$('prompt').style.display='none';promptClock=0;Object.assign(player,room.returnPoint,{speed:0});room=null;life.dance=false;cam=0;portraitMode=false;cityAudio.sync();
 document.body.classList.remove('inside');keysReset();toast('Back outside')
}
function clubActions(){
 workPanel(room.name,'Kalyani Nagar · ₹'+money,[[life.dance?'Stop dancing':'Dance',useLifeAction],['Order a drink',()=>buyFood(room)],[musicOn?'Mute music':'Play music',cityAudio.toggleMusic],['Leave club',exitClub]])
}
function updateClub(dt){
 let axis=controls(),f=axis.forward;player.a-=axis.turn*dt*2.55;
 if(f)life.dance=false;
 player.speed=life.meal?0:f*3.75;
 for(let i=0;i<3;i++){
  for(let yaw of [0,.6,-.6,1.1,-1.1]){
   let x=clamp(player.x-Math.sin(player.a+yaw)*player.speed*dt/3,-7.55,7.55),z=clamp(player.z-Math.cos(player.a+yaw)*player.speed*dt/3,-6.65,8.2);
   if((x>5.76&&z>-.5&&z<6.55)||room.crowd.some(c=>Math.hypot(x-c.x,z-c.z)<.95))continue;
   player.x=x;player.z=z;break
  }
 }
 for(let c of room.crowd){let d=Math.hypot(c.x-player.x,c.z-player.z);
  if(d<1.3&&d>.05){let x=c.x+(c.x-player.x)/d*dt*.7,z=c.z+(c.z-player.z)/d*dt*.7;
   if(Math.abs(x)<5.6&&z>-5.2&&z<6&&room.crowd.every(o=>o===c||Math.hypot(o.x-x,o.z-z)>1.06)){c.x=x;c.z=z}}
 }
 
 let pr=$('prompt');pr.style.display='block';pr.textContent=player.x>4?'Order a drink':'Club menu';pr.onclick=interact;
 if(player.z>8)exitClub()
}
function enterBusiness(p){
 if(p.kind==='shop'&&p.idx!=null&&(time%1440<480||time%1440>=1300))return venue17(p);
 if(vehicle)return toast('Park and step out first');
 if(room)return businessMenu();
 releaseRide();if(waypoint?.id===p.id)waypoint=null;life.phone=false;
 room={...p,kind:p.kind==='shop'?'shop':'restaurant',returnPoint:{...player},crowd:[
  {x:-3.1,z:1.7,a:1.57,id:3},{x:3.05,z:-2.8,a:-1.57,id:8}
 ]};
 Object.assign(player,{x:0,z:5.7,a:0,speed:0});cam=0;life.dance=false;life.shopBag=0;portraitMode=false;
 document.body.classList.add('inside');keysReset();toast(p.name+' · F to browse or order');
}
function businessMenu(){
 if(room?.table)return table17();
 if(!room)return;
 let p=room;if(p.salon)return salonMenu();if(p.books)return bookMenu();
 if(room.kind==='restaurant'){
  return workPanel(p.name,'Choose to order, collect work or leave.',[
   ['Table service',table17],['Takeaway',()=>buyFood(p)],
   ...(role==='citizen'?[['Delivery jobs',()=>interiorJobs(p)]]:[]),
   ['Leave',exitClub]
  ])
 }
 let inventory=stock12[p.idx]||[['T-shirt',160],['Shoes',280],['Notebook',45],['Sunglasses',110],['Shopping bag',30]];
 if(p.id==='mandaiMarket')inventory=[['Fruit basket',75],['Vegetables',55],['Flowers',35]];
 workPanel(p.name,'Browse stock · Wallet ₹'+money,[...inventory.map(([name,price])=>[name+' · ₹'+price,()=>{
  if(money<price)return toast('Insufficient funds');
  checkout(p.name,name,price,()=>{life.goods.push(name);life.shopBag=75;toast('Purchased '+name)});
 }]),...(role==='citizen'?[['Delivery jobs',()=>interiorJobs(p)]]:[]),['Leave',exitClub]])
}
function interiorJobs(p){
 let actions=[];
 if(guidedWork&&activeTask()?.[0]===p.id){
  let g=gigs[gigIndex%gigs.length];actions.push([phase?'Deliver parcel':'Collect parcel',()=>{
   if(phase){shiftPay(g[4],'Delivery completed');return}
   phase=1;waypoint=null;life.carryBag=true;toast('Parcel collected · '+get(g[1]).name)
  }])
 }else if(!guidedWork){
  let idx=gigs.findIndex(g=>g[0]===p.id);
  if(idx>=0)actions.push(['Accept delivery · ₹'+gigs[idx][4],()=>{gigIndex=idx;guidedWork=true;nextWork();phase=1;life.carryBag=true;toast('Parcel collected · '+get(gigs[idx][1]).name)}])
 }
 actions.push(['Return to menu',businessMenu]);workPanel('Delivery counter',actions.length>1?'Parcel ready for pickup.':'No matching delivery at this location.',actions)
}
function updateBusiness(dt){
 if(room.table){
  let r=room,pr=$('prompt');pr.style.display='block';pr.onclick=interact;
  if(r.preparing>0){r.preparing=Math.max(0,r.preparing-dt);if(!r.preparing){r.served=true;toast('Served · Use to eat or pack')}}
  pr.textContent=r.preparing?'Preparing · '+Math.ceil(r.preparing)+'s':'Collect meal';
  if(!r.preparing&&!r.served&&!life.meal){r.table=false;player.x=3;player.z=3.9}
  return
 }
 if(room.treatment)return salonTick(dt);
 if(room.books&&shelfWalk(dt))return;
 let {turn,forward}=controls();player.a-=turn*dt*2.55;
 let target=life.meal?0:forward*3.65;player.speed+=(target-player.speed)*Math.min(1,dt*12);
 for(let i=0;i<4;i++){
  let step=player.speed*dt/4,a=player.a;
  for(let yaw of [0,.58,-.58,1.15,-1.15]){
   let x=clamp(player.x-Math.sin(a+yaw)*step,-5.75,5.75),z=clamp(player.z-Math.cos(a+yaw)*step,-6.4,7.8);
   if(room.salon&&([0,-3.8,3.8].some(u=>Math.hypot(x-u,z)<1)||Math.hypot(x+1.6,z+1.8)<.93||z< -3.45))continue;
   if(room.books&&Math.abs(x)>4.02&&Math.abs(z)<4.22||z<-3.91||Math.abs(x)>3.9&&z<3.9||!room.salon&&room.crowd.some(c=>Math.hypot(x-c.x,z-c.z)<.91))continue;
   player.x=x;player.z=z;break
  }
 }
 
 let pr=$('prompt');pr.style.display='block';pr.textContent=room.salon?'Salon services':room.books?(room.held?'Buy · '+room.held[0]:'Browse shelf'):room.kind==='shop'?'Browse items':'Restaurant menu';pr.onclick=interact;
 if(player.z>7.6)exitClub()
}
