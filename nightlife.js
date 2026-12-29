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
 if(!room)return;
 if(room.preparing||room.served)return toast('Collect your meal before leaving');
 if(room.hub==='home')lesson182(4);if(room.heritage)finishVisit();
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
function drawClub(w,h){
 let t=room.beatTime=cityAudio.clubClock(),colors=[['32f5d3','c354fb','4754fe','26b8fc'],['ff6e4e','e03d99','ffaa4c','6940c1'],['7c48ea','35b7ff','ff8ad7','c2a4ff'],['ffd37a','a3883a','faf0cf','be7b25'],['fc9fd0','9eaefc','47ddbe','f3cdff']][room.theme]||['32f5d3','c354fb','4754fe','26b8fc'];
 let a=player.a+cam+(life.meal?2.7:0),back=life.meal?1.72:4;
 let eye=[clamp(player.x+Math.sin(a)*back,-8.3,8.3),life.meal?1.58:2.42,clamp(player.z+Math.cos(a)*back,-8.7,9.6)];
 let vp=mul(perspective(w/h),look(eye,[player.x,life.meal?1.36:1.22,player.z]));
 gl.clearColor(.052,.04,.13,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(uVP,false,vp);gl.uniform3fv(uEye,eye);gl.uniform3fv(uSky,[.14,.06,.21]);gl.uniform1f(uDay,1);
 dynamic.length=0;batch=dynamic;
 plane(0,0,18,21,'1a1228',0);box(0,5.5,0,18,.15,21,'111124');
 for(let s of [-1,1]){box(0,0,s*10,18,6,.1,'221b3d');box(s*8.8,0,0,.1,6,20,'25162b')}
 for(let i=0;i<12;i++){
  let col=colors[(i+Math.floor(t*2))%4];
  box(-8.25+i*1.5,.1,-9.9,.13,4.8,.07,col);
  for(let s of [-1,1])box(s*8.7,.08,-9+i*1.61,.09,4.2,.081,col);
  box(-8.25+i*1.5,5.45,0,.05,.04,18,col)
 }
 for(let i=0;i<10;i++)for(let j=0;j<10;j++){
  const col=colors[(i+j+Math.floor(t*2))%4];
  plane(i-4.5,j-5.6,.968,.968,shade(color(col),.23+.15*Math.sin(i+t*6+j)),.024)
 }
 for(let i of [-1,1]){
  box(i*4.77,.12,-8.6,1.35,3,1.22,'151423');
  for(let j of [.96,2.28])box(i*4.77,j,-7.96,.87,.75,.03,'37304b')
 }
 box(0,0,-8.52,8,.42,2.7,'241e30');box(0,.42,-7.66,6,1.1,.89,'241934');
 for(let i=-12;i<=12;i++)box(i*.229,.51,-7.19,.192,.46+.39*Math.sin(t*8+i),.04,colors[(i+12)%4]);
 sign(0,2.91,-9.78,8.6,1.29,0,room.idx);sign(0,2.21,9.81,4,.8,Math.PI,26);
 person(0,-8.63,Math.PI,'115563',0,false,4,{dance:true});
 box(6.83,0,3,1.15,1.2,6,'692f4f');box(6.82,1.18,3,1.4,.063,6.1,colors[0]);
 sign(8.51,2.58,3,5,1,-Math.PI/2,27);
 for(let j=0;j<11;j++)box(6.98,1.25,.32+j*.51,.13,.31,.13,colors[j%4]);
 person(7.98,3,1.57,'045960',0,false,6,{item:'lime',bite:t%3/3});
 for(let o of room.crowd)person(o.x,o.z,o.a,'b28642',0,false,o.id,o.snack?{item:['beer','wine','vodka','juice'][o.id%4],bite:(t*.29+o.id*.4)%1}:{dance:true});
 person(player.x,player.z,player.a,'345268',player.speed,true,0);
 for(let q of places)q.label.style.display='none';
 bind(db);gl.bufferData(gl.ARRAY_BUFFER,dynamic.view(),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);
 if(soft)softwareRender(vp,eye,w,h,false)
}

// Walkable shop and restaurant interiors, with counters and separate menus.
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
function drawBusiness(w,h){
 let shop=room.kind==='shop',a=player.a+cam+(life.meal?2.7:0),back=life.meal?1.65:4,
 eye=[clamp(player.x+Math.sin(a)*back,-6.7,6.7),life.meal?1.55:2.45,clamp(player.z+Math.cos(a)*back,-7.1,8.6)],
 vp=mul(perspective(w/h),look(eye,[player.x,1.2,player.z]));
 if(room.treatment){eye=[1.03+.21*Math.sin(room.treatment.t),1.58,1.78];vp=mul(perspective(w/h),look(eye,[0,1.18,0]))}
 else if(room.held&&room.pick>0){eye=[player.x,1.68,player.z+1.25];vp=mul(perspective(w/h),look(eye,[player.x+.6*room.side,1.23,player.z]))}
 gl.clearColor(.72,.73,.68,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(uVP,false,vp);gl.uniform3fv(uEye,eye);gl.uniform3fv(uSky,[.72,.73,.68]);gl.uniform1f(uDay,1);
 dynamic.length=0;batch=dynamic;plane(0,0,14,18,shop?'d4c3ae':'c2b6a1',0);
 for(let z=-8;z<9;z++)strip(-7,z,7,z,.02,.01,'b4a491');
 for(let x=-7;x<8;x++)strip(x,-9,x,9,.02,.01,'b4a491');
 box(0,4.5,0,14,.14,18,'e2dbcf');
 box(0,0,-8.8,14,4.5,.18,'bca18b');for(let side of [-1,1])box(side*6.9,0,0,.17,4.5,18,'e4d2bd');
 box(0,0,8.85,14,4.5,.18,'c3b5a3');box(0,.05,8.72,2.75,2.6,.11,'547983');sign(0,2.85,8.63,3.2,.64,Math.PI,26);
 for(let z=-6;z<=6;z+=4)box(0,4.25,z,3,.1,.38,'fff5dc');
 box(0,0,-5.2,11.8,1.14,1.8,'633d32');box(0,1.13,-5.2,12.1,.12,2,'eee1ce');
 interior13(shop);
 if(room.idx!=null&&!room.salon&&!room.books)windowDisplay(room.idx);
 for(let x of [-3,3]){
  box(x,2.93,-8.49,.065,1.51,.072,'372e21');
  pyramid(x,2.88,-8.49,.8,.45,.8,'82572f',9)
 }
 if(room.salon)salonProps();
 else if(room.books){libraryProps();sign(0,2.8,-8.65,7,1.1,0,room.idx)}
 else if(shop){
  for(let side of [-1,1])for(let z=-3.6;z<=3.6;z+=2.4){
   box(side*5.4,0,z,1.4,2.6,2.1,'704e3b');
   for(let j=0;j<3;j++){box(side*5.35,.45+j*.75,z,1.5,.09,2.2,'e4bb89');
    for(let k=0;k<4;k++)box(side*5.3,.55+j*.75,z-.77+k*.49,.75,.22,.39,['c15d59','304f6a','dfbd71','476c64'][(k+j)%4])}
  }
  sign(0,2.8,-8.65,7,1.1,0,room.idx??13);
 }else{
  for(let side of [-1,1])for(let z of [-3.1,1.3]){
   box(side*5.25,.78,z,1.45,.12,1.25,'976b48');box(side*5.25,0,z,.14,.78,.14,'303b3a');
   for(let end of [-1,1]){box(side*5.25,.38,z+end*.92,.68,.1,.68,'855845');box(side*5.25,.44,z+end*1.15,.68,.6,.09,'855845')}
   for(let k of [-1,1])box(side*5.25+k*.23,.91,z,.17,.12,.16,'e7e2c9');
  }
  if(room.id==='burger'||room.id==='garden')board9(room.id==='burger'?54:53,0,2.8,-8.65,8,1.15);else sign(0,2.8,-8.65,7,1.1,0,room.idx??3);
 }
 if(room.preparing)person(3.7,1.4-room.preparing*1.3,Math.PI,'486459',life.clock*2,false,5);
 if(room.served){box(5.25,.91,1.39,.63,.04,.52,'faf9ee');box(5.25,.95,1.39,.42,.18,.36,'d28442')}
 if(!room.salon)person(0,-6.85,Math.PI,'6c8589',0,false,4);
 if(!room.salon)for(let c of room.crowd)person(c.x,c.z,c.a,'b28642',0,false,c.id,shop?null:{item:'coffee',bite:(life.clock*.2+c.id*.2)%1});
 person(player.x,player.z,player.a,'345268',Math.abs(player.speed)>.15?1:0,true,0);
 for(let p of places)p.label.style.display='none';
 bind(db);gl.bufferData(gl.ARRAY_BUFFER,dynamic.view(),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);if(soft)softwareRender(vp,eye,w,h,false)
}
