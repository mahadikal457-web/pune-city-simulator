'use strict';
function railAction183(){
 const m=metro;
 if(m.travel183)return;
 if(m.ticket){
  if(!m.scanned){m.travel183=[{x:0,z:6.2},{x:0,z:3.96}];keysReset();return}
  if(m.walk.z> -3){m.travel183=[{x:0,z:-5}];keysReset();return}
  return board183()
 }
 if(m.q183===4&&Math.hypot(m.walk.x+2,m.walk.z-9)<1.65)return openMetroChooser();
 m.travel183=m.alighted?[{x:0,z:m.walk.z},{x:0,z:12.15},{x:-2,z:12.15}]:[{x:0,z:12.15},{x:-2,z:12.15}];
 m.q183=0;keysReset()
}
function railStep183(dt){
 const m=metro,w=m.walk;
 if(m.travel183){
  let a=m.travel183[0],d=dist(w,a),k=Math.min(1,dt*3.6/(d||1));
  w.a=Math.atan2(w.x-a.x,w.z-a.z);w.speed=3.6;w.x+=(a.x-w.x)*k;w.z+=(a.z-w.z)*k;
  if(d<.13){m.travel183.shift();if(!m.travel183.length){
   m.travel183=null;w.speed=0;w.a=0;
   if(!m.ticket){m.alighted=false;m.q183=.01}
   else if(!m.scanned)scan183()
  }}
  return true
 }
 if(m.q183>0&&m.q183<4){
  m.q183=Math.min(4,m.q183+dt);w.x=-2;w.a=0;w.z=12-m.q183*.75;w.speed=.75;
  if(m.q183===4){w.speed=0;openMetroChooser()}return true
 }
 if(!m.ticket&&!m.alighted&&!m.q183&&Math.hypot(w.x+2,w.z-12)<1.14){m.q183=.01;keysReset();return true}
 if(m.ticket&&!m.scanned&&w.z<4.95&&Math.abs(w.x)<1)scan183();
 return false
}
function scan183(){
 metro.scanned=true;toast('Validated · Walk straight to the platform');keysReset()
}
function railText183(){
 let m=metro;
 return m.travel183?'Walking…':m.ticket?(!m.scanned?'Scan ticket':m.walk.z> -3?'Walk to platform':'Board train'):m.q183===4?'Ticket counter':m.q183?'In queue':m.alighted?'Change line':'Join queue'
}
function deskRail183(){
 const m=metro,field=$('metroDest'),qty=$('qty183');
 let change=()=>{
  const n=+qty.value,dir=+field.value>GEO.lines[m.line].ids.indexOf(m.station.id)?1:2;
  $('metroPlatformText').textContent='Where are you going? How many tickets? · Platform '+dir+' · Wallet ₹'+money;
  $('metroBoard').textContent='Pay ₹'+10*(n-Number(hasCityPass()))+' · Collect';
  $('pass17').textContent=life.city.rides?'Use card · '+life.city.rides+' left':'Buy 5 rides · ₹40'
 };
 field.onchange=qty.onchange=change;change();
 say183('Namaskar. Where are you going, and how many tickets would you like?',2);
 function pay(card){
  const n=+qty.value,l=GEO.lines[m.line],start=l.ids.indexOf(m.station.id),dest=+field.value;
  if(m!==metro||m.ticket||m.q183!==4||!l.ids[dest]||dest===start||![1,2,3,4].includes(n))return;
  if(card&&!life.city.rides){
   if(money<40){$('metroPlatformText').textContent='You need ₹40 for a five-ride card.';return}
   money-=40;life.city.rides=5;change();return
  }
  const fares=n-Number(hasCityPass());
  if(card?life.city.rides<fares:money<fares*10){$('metroPlatformText').textContent=card?'Not enough rides. Pay cash or reduce quantity.':'Insufficient funds · Wallet ₹'+money;return}
  if(card)life.city.rides-=fares;else money-=fares*10;if(hasCityPass())coverFare(10);
  m.ticket={n,dest,start,card};m.q183=0;m.scanned=false;
  const name=stById[l.ids[dest]].name;
  $('metroChooser').classList.add('hidden');keysReset();updateMetroHUD();
  log18('Metro · '+n+' to '+name);say183('Here you go. Scan at the centre gate for '+name+'.',2);toast(n+' × '+name+' · Scan at centre gate')
 }
 $('metroBoard').onclick=()=>pay(false);$('pass17').onclick=()=>pay(true)
}
function board183(){
 const m=metro;if(!m?.scanned||!m.ticket||m.mode!=='station'||m.walk.z> -3)return;
 const {start,dest}=m.ticket;
 Object.assign(m,{mode:'train',said:null,index:start,destination:dest,dir:dest>start?1:-1,state:'open',leaveNext:false,doorView:false,elapsed:0,ride:0,duration:6,door:1,seated:true,walk:{x:0,z:2.5,a:0,speed:0}});
 keysReset();updateMetroHUD();toast('Train boarded · Doors closing shortly')
}
function drawRailDesk183(){
 const m=metro;
 desk183(-2,7.65,'23647b');
 if(!m.ticket&&!m.alighted)crowd183(-2,9,m.q183||0);
 if(!m.alighted){
  const z=!m.ticket?12:!m.scanned?4:-5,x=m.ticket?0:-2;
  junction(x,z,.62,.083,'19c2ac');pyramid(x,2.5,z,.4,-.42,.4,'ffc45b')
 }
 if(!m.scanned&&!m.alighted)box(0,.84,4,2.87,.14,.16,'b63232');
}
