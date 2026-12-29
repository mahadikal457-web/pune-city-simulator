'use strict';
// All routes, prices, schedules and service numbers are fictional.
const lines17=[
 ['101',[16,5,4,0,2,3,8]],['202',[8,3,2,1,9,6,7]],['303',[9,10,11,12,13]],['404',[15,14,4,5,0,9]],['505',[17,16,5,6,7]]
];
function busList17(stop,service){
 if(!stop)return direct17(null,service);
 let actions=[];
 for(let [num,ids] of lines17){
  let i=ids.indexOf(busStops.indexOf(stop));if(i<0)continue;
  for(let path of [ids.slice(i+1),ids.slice(0,i).reverse()]){
   if(!path.length)continue;
   let route=path.map(n=>busStops[n]);
   actions.push([num+' → '+route.at(-1).area,()=>conductor17(stop,num,route)])
  }
 }
 actions.push(['Express · All destinations',()=>direct17(stop)]);
 workPanel('PMPML · '+stop.area,'Choose a numbered service to ride through intermediate stops. Express goes directly to your stop. Game fare ₹15.',actions)
}
function clock17(m){return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0')}
function conductor17(from,num,route){
 const next=Math.ceil(time/10)*10;
 workPanel('Route '+num+' · Conductor','पुढचा थांबा · '+route[0].area+'\nTimetable · express boarding · '+clock17(next)+' · ₹15 for the whole trip. Choose where to get off.',route.map((p,i)=>[(i+1)+' · '+p.area,()=>{
  let ticket={num,remaining:route.slice(1,i+1),final:p,people:4,wait:Math.min(1.5,Math.max(.6,(next-time)/1.25))};
  boardBus(from,route[0],null,ticket)
 }]))
}
function interchange17(r){
 if(!r.ticket?.remaining.length)return false;
 const dest=r.to,ticket=r.ticket;
 if(!r.dwell){r.dwell=3.4;r.speed=0;ticket.people=2+(ticket.people+busStops.indexOf(dest))%5}
 r.dwell=Math.max(.01,r.dwell);
 $('busNow').textContent=ticket.num+' · '+dest.area+' · '+ticket.people+' passengers';
 $('busFinish').textContent='Get off here';
 return true
}
function dwell17(r,dt){
 r.dwell-=dt;stepTraffic(traffic,people,dt);
 if(r.dwell>0)return;
 let next=r.ticket.remaining.shift(),from=r.to;
 dropBody(r);ride=null;
 Object.assign(player,findSpace(from,true)||{x:from.x,z:from.z},{speed:0});
 boardBus(from,next,null,r.ticket,true);
 if(!ride){ride=r;getOff();toast('Lane blocked · Continue from '+from.area);return}
 $('busFinish').textContent='Next stop'
}
function endLeg17(){if(ride&&!ride.dwell&&interchange17(ride))return;getOff()}
function auto17(){
 if(vehicle||ride||metro||room||life.meal||life.height)return toast('Request an auto while on foot outside');
 const list=[...new Set([target(),get('wada'),get('temple'),get('mall'),get('airport'),...busStops].filter(p=>p&&dist(player,p)>12))];
 workPanel('Metered auto · प्रवासी','Select a destination or first mark one on the city map. The driver collects the quoted fare once. ₹20 plus ₹1 per 15 game metres.',list.map(p=>[p.name,()=>{
  const from={x:player.x,z:player.z},run=busRoute15(from,p);
  if(!run)return toast('Walk to a main road for pickup');
  let fare=20+Math.ceil(run.length/15);
  workPanel('Auto to '+p.name,Math.round(run.length)+' m · ₹'+fare+' · Wallet ₹'+money,[['Book ride · ₹'+fare,()=>boardBus(from,p,null,null,false,{fare,run})],['Change destination',auto17]])
 }]))
}
function autoInterior17(){
 const {B,pt}=model(player.x,player.z,player.a);
 B(0,0,0,1.64,.48,3,'22292c');B(0,1.97,0,1.83,.12,3.12,'282526');
 for(let s of [-1,1]){B(.8*s,.38,-1.25,.07,1.64,.075,'202734');B(.8*s,.3,.2,.09,.43,2.6,'eca623')}
 B(0,.48,-1.31,1.64,.42,.21,'e6a627');B(0,.92,-1.26,1.62,.08,.24,'22262d');
 let q=pt(0,0,-.54);upperBody(actor(q[0],q[2],player.a,.93,1),.88,0,outfit('',false,4),4,false,.05);
 B(.55,1.04,-1.15,.33,.24,.17,'242e37');B(.55,1.09,-1.05,.25,.11,.02,'79c894')
}
function ticket17(){
 const m=metro,l=GEO.lines[m.line],start=l.ids.indexOf(m.station.id);
 const field=$('metroDest');
 function update(){
  const dir=+field.value>start?1:-1;
  $('metroPlatformText').textContent=metroLevel(m.station,m.line)+' · Platform '+(dir>0?1:2)+' towards '+stById[dir>0?l.ids.at(-1):l.ids[0]].name+' · Wallet ₹'+money;
  $('pass17').textContent=life.city.rides?'Tap card · '+life.city.rides+' left':'5-ride card · ₹40'
 }
 field.onchange=update;update();
 $('pass17').onclick=()=>{
  if(m!==metro||metro.mode!=='station')return;
  if(!life.city.rides){
   if(money<40)return toast('You need ₹40 for a card');
   money-=40;life.city.rides=5;update();updateMetroHUD();return
  }
  m.card=true;$('metroBoard').click()
 }
}
function announce17(m){
 if(!m||m.mode!=='train')return;
 let l=GEO.lines[m.line],next=m.state==='moving',i=next?m.index+m.dir:m.index;
 if(m.said===(next?'next':'at')+i||!next&&m.state!=='open')return;
 m.said=(next?'next':'at')+i;let msg=(next?'Next stop, ':'Now at ')+stById[l.ids[i]].name;
 if(life.city.voice&&window.speechSynthesis&&window.SpeechSynthesisUtterance){
  if(life.city.lang===1)msg=(next?'पुढील स्थानक, ':'आता आपण येथे आहोत, ')+stById[l.ids[i]].name;
  if(life.city.lang===2)msg=(next?'अगला स्टेशन, ':'वर्तमान स्टेशन, ')+stById[l.ids[i]].name;
  let u=new SpeechSynthesisUtterance(msg);u.lang=['en-IN','mr-IN','hi-IN'][life.city.lang];u.volume=.65;speechSynthesis.cancel();speechSynthesis.speak(u)
 }
}
function skip17(all){
 const m=metro;if(!m||m.mode!=='train')return;
 const l=GEO.lines[m.line],i=all?m.destination:m.state==='opening'?m.index:m.index+m.dir;
 if(m.index===m.destination)return metroAlight();
 time+=Math.abs(i-m.index)*17.5*1.25;
 Object.assign(m,{index:i,station:stById[l.ids[i]],door:1,state:'open',elapsed:0,ride:0,leaveNext:false,seated:true,doorView:false,walk:{x:0,z:0,a:0,speed:0}});
 Object.assign(player,{x:m.station.entryX,z:m.station.entryZ});
 announce17(m);updateMetroHUD();toast('Arrived · '+m.station.name)
}
