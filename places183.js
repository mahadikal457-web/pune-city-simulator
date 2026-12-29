'use strict';
function scene183(site,kind,data={}){
 if(room||vehicle||ride||metro||life.meal||life.height||life.sitting)return toast('Stand on foot at the entrance');
 enterHub17(site,'scene');
 const s=sim18(),r=room;
 Object.assign(r,{scene183:kind,site,queue:0,...data});
 const layouts={
  college:[['Registrar',0,-2.45],['Application desk',4,2]],
  library:[['Librarian',0,-2.45],[books183[0],-4,1],[books183[1],4,1],[books183[2],4,5]],
  pickup:[['Meet Sagar',0,-2.45]],drop:[['Meet visitor',-3,-1],['Meet visitor',3,-1]],help:[['Talk',0,-1]],
  fort:[['Join ticket queue',0,4],['Dilli Darwaza',4,-4.8]],
  temple:[['Shoe rack',-4,2],['Flower stall',4,2],['Temple entrance',0,-4.8]]
 };
 r.units=layouts[kind].map(([name,x,z])=>({x,z,name}));r.pin=r.units[kind==='fort'&&s.fort183?1:0];
 Object.assign(player,{x:0,z:8,a:0,speed:0});keysReset();updateHUD()
}
function hint183(){
 const r=room,s=sim18();
 if(!r?.scene183)return '';
 if(r.exchange)return 'Exchanging items…';
 if(r.queue>0&&r.queue<4)return 'Queue · '+(r.queue<1.9?'2 ahead':'1 ahead');
 if(r.order)return r.order.step?'Find '+r.order.name+' · PN-'+r.order.code:'Collect '+r.order.item+' from Sagar';
 if(r.scene183==='temple')return r.returning?'Return token '+s.shoes183+' at the marked rack':s.shoes183?'Flowers on the right · Entrance ahead':'Leave shoes on the left · Flowers on the right';
 if(r.scene183==='fort')return s.fort183?'Show tickets at the arch on the right':'Walk to the end of the queue';
 if(r.scene183==='library'&&r.picked)return 'Bring the book to the librarian · VL-183';
 return 'Walk to '+(r.pin||r.units[0]).name
}
function exchange183(done){
 const r=room;r.exchange={time:0,done};keysReset();player.speed=0
}
function step183(dt){
 const r=room,pr=$('prompt');
 if(r.exchange){
  r.exchange.time+=dt;
  if(r.exchange.time>=1.25){let done=r.exchange.done;r.exchange=null;done()}return
 }
 if(r.queue>0&&r.queue<4){
  r.queue=Math.min(4,r.queue+dt);player.x=0;player.a=0;player.z=4-1.5*(Math.min(1,r.queue/2)+Math.max(0,r.queue-2)/2);player.speed=1;
  if(r.queue===4){player.speed=0;fortDesk183()}return
 }
 let {turn,forward}=controls();
 player.a-=turn*dt*2.55;player.speed=forward*(keys.shift?6:4.2);
 const free=(x,z)=>Math.abs(x)<6.85&&z<10.3&&z> -5.65&&!(Math.abs(x)<2.2&&z< -3.25&&['pickup','college','library'].includes(r.scene183))&&
 !(r.scene183==='fort'&&Math.abs(x)<2.1&&z<.7)&&!(r.scene183==='fort'&&!r.queue&&Math.abs(x)<.76&&z<3.24)&&
 !r.units.some((u,i)=>i&&['college','library'].includes(r.scene183)||i<2&&r.scene183==='temple'?Math.abs(z-u.z)<1.45&&Math.abs(x)>4.67:['drop','help'].includes(r.scene183)&&Math.hypot(x-u.x,z-u.z+1.45)<.85);
 let x=player.x-Math.sin(player.a)*dt*player.speed,z=player.z-Math.cos(player.a)*dt*player.speed;
 if(free(x,player.z))player.x=x;if(free(player.x,z))player.z=z;
 let u=closest17(r.units),near=dist(player,u)<1.65;
 if(r.last&&dist(player,r.last)>2.1)r.last=null;
 pr.style.display='block';pr.onclick=interact;pr.textContent=near?u.name:'Find · '+(r.pin||u).name;
 if(near&&r.last!==u){r.last=u;use183()}
}
function use183(){
 const r=room,s=sim18();if(r.exchange||r.queue>0&&r.queue<4)return;
 let u=closest17(r.units),i=r.units.indexOf(u);keysReset();player.speed=0;
 if(dist(player,u)>1.65)return app18(r.site.name,hint183(),r.units.map(v=>[v.name,()=>{r.pin=v;player.a=Math.atan2(player.x-v.x,player.z-v.z)}]),null);
 r.last=u;
 if(r.order)return parcelTalk183(i);
 if(r.scene183==='help')return help183();
 if(['college','library'].includes(r.scene183))return campusTalk183(i);
 if(r.scene183==='fort'){
  if(i===1){
   if(!s.fort183){r.pin=r.units[0];return toast('Get tickets at the counter first')}
   return chat183('Gate attendant','I see '+s.fort183+' admission tickets. Shall I scan them?',[['Scan and enter',()=>{let p=r.site;exitClub();inside183(p)}]],3)
  }
  if(s.fort183)return toast('Tickets ready · Walk to the arch on the right');
  if(r.queue===4)return fortDesk183();
  r.queue=.01;u.z=1;u.name='Ticket counter';toast('Two visitors ahead · Moving with the line');return
 }
 if(i===0){
  if(s.shoes183)return chat183('Footwear attendant','Your receipt shows token '+s.shoes183+'. Which token are you returning?',[12,17,24].map(n=>['Token '+n,()=>{if(s.shoes183!==n)return toast('Check Bag → Documents & cargo');s.shoes183=0;r.returning=false;exitClub();toast('Shoes collected')}]));
  return chat183('Footwear attendant','Namaskar. Leave your shoes here before going inside. I’ll give you a token.',[['Leave shoes',()=>exchange183(()=>{s.shoes183=[12,17,24][s.day%3];r.pin=r.units[1];toast('Token '+s.shoes183+' in Bag · Flowers are optional')})]])
 }
 if(i===1)return chat183('Madhuri · Flower stall','Would you like roses or a marigold garland? You can also visit without an offering.',[['Roses · ₹15',()=>flowers183('Roses',15)],['Marigold garland · ₹30',()=>flowers183('Marigold garland',30)],['No flowers today',()=>r.pin=r.units[s.shoes183?2:0]]],2);
 if(!s.shoes183){r.pin=r.units[0];return toast('Leave shoes at the marked rack first')}
 const p=r.site;r.entering183=true;exitClub();inside183(p)
}
function flowers183(n,c){
 if(life.goods.length>=50)return toast('Make space in your bag');
 pay18(c,()=>{life.goods.push(n);room.pin=room.units[sim18().shoes183?2:0];toast(n+' in Bag · Offer at the sanctum')})
}
function return183(){
 let p=get('temple');finishVisit();Object.assign(player,room.returnPoint);room=null;document.body.classList.remove('inside');
 scene183(p,'temple',{returning:true});Object.assign(player,{x:0,z:-3,a:Math.PI})
}
function fortDesk183(){
 const r=room;
 chat183('Anjali · Shaniwar Wada','Welcome to Shaniwar Wada! How many tickets would you like? Admission is twenty rupees per visitor.',[1,2,3,4].map(n=>[n+' ticket'+(n===1?'':'s')+' · ₹'+20*n,()=>chat183('Anjali · Ticket counter','That comes to '+20*n+' rupees. The entrance is to your right.',[['Pay ₹'+20*n,()=>pay18(n*20,()=>{sim18().fort183=n;r.pin=r.units[1];log18('Fort · '+n+' tickets');toast('Take your tickets to Dilli Darwaza')})],['Change quantity',fortDesk183]],2)]),2)
}
function crowd183(x,z,t){
 for(let i=0;i<2;i++){
  let k=Math.max(0,t-i*2);
  if(k>=2)continue;
  person(x+k*1.62,z+1.5*i-1.5*Math.min(1,t/2)*i,k?-Math.PI/2:0,i?'975a37':'36526c',t?life.clock:0,false,i+3)
 }
}
function desk183(x,z,shade='186663'){
 box(x,0,z,3.1,1.02,.72,shade);box(x,1.02,z,3.24,.09,.85,'dfb178');box(x-.82,1.1,z,.61,.46,.11,'263942');
 box(x+.63,1.11,z,.41,.04,.26,'fbf5db');person(x,z-.9,Math.PI,'276e93',0,false,2)
}
