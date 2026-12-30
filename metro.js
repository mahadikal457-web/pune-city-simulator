// Playable station and train interiors. Timings/fares and architecture are game-scale approximations.
let metro=null;
function metroLevel(st,line){return line==='purple'&&GEO.lines.purple.underground.includes(st.id)?'Underground':'Elevated'}
function enterMetro(st){if(vehicle){toast('Park and exit your vehicle before entering the metro.');return;}releaseRide();document.body.classList.add('rail');metro={mode:'station',station:st,line:railLeg(st)?.line||st.lines[0],walk:{x:0,z:13,a:0,speed:0},ticket:false};player.speed=0;waypoint=null;cam=0;keysReset();$('metroPanel').classList.remove('hidden');$('metroChooser').classList.add('hidden');updateMetroHUD();toast('Ticket office on left · Join the queue.');}
function keysReset(){if(typeof innerWidth!=='undefined')resetTouch();for(const k in keys)keys[k]=false;}
function exitMetro(){if(!metro)return;if(metro.mode==='train'){toast('Wait for the train to stop or press F at a station.');return;}const refund=metro.ticket&&!metro.scanned;
 if(refund){if(metro.ticket.card)life.city.rides+=metro.ticket.n;else money+=10*metro.ticket.n}
 stop183();const s=metro.station;stationContext='metro-'+s.id;player.x=s.entryX+Math.sin(s.entryA)*5.8;player.z=s.entryZ+Math.cos(s.entryA)*5.8;player.a=s.entryA;player.speed=0;
 const clearExit=(x,z)=>pavementGap(x,z)>.55&&footClear(x,z,null,true);
 if(!clearExit(player.x,player.z)){
  const {x,z}=player;
  for(let i=1;i<=80;i++){
   let q={x:x+.125*i*Math.sin(i*2.4),z:z+.125*i*Math.cos(i*2.4),a:s.entryA};
   if(clearExit(q.x,q.z)){Object.assign(player,q);break}
  }
 }
 metro=null;cam=0;
 const street=nearestStreet(player.x,player.z);
 player.a+=Math.PI+Math.sign(Math.cos(player.a)*(street.px-player.x)-Math.sin(player.a)*(street.pz-player.z))*.36;
 document.body.classList.remove('rail');$('metroSign').classList.add('hidden');$('metroPanel').classList.add('hidden');$('metroChooser').classList.add('hidden');keysReset();updateHUD();if(plannedRail){const dest=plannedRail.dest;setPoint(dest);return}toast((refund?'Unscanned ticket refunded · ':'')+s.name+' · Nearby · '+localStops[s.id][0]);}
function metroInteract(){if(!metro)return;if(metro.mode==='train'){if(metro.state==='open'){metroAlight();return;}metro.leaveNext=!metro.leaveNext;
 if(metro.leaveNext){metro.seated=false;metro.doorView=false;metro.walk={x:0,z:0,a:-Math.PI/2,speed:0}}
 toast(metro.leaveNext?'Getting off when doors open':'Staying on board');updateMetroHUD();return;}railAction183();}
function openMetroChooser(){if(!metro||metro.mode!=='station'||metro.q183!==4||metro.ticket)return;keysReset();let chooser=$('metroChooser'),tabs=$('metroLineTabs'),options=$('metroDest');chooser.classList.remove('hidden');tabs.replaceChildren();options.replaceChildren();$('metroStationTitle').textContent=metro.station.name;for(const id of metro.station.lines){const b=document.createElement('button');b.textContent=GEO.lines[id].name;b.title=metroLevel(metro.station,id);b.className=id===metro.line?'line-active '+id:id;b.onclick=()=>{metro.line=id;openMetroChooser();};tabs.append(b);}
 let l=GEO.lines[metro.line],start=l.ids.indexOf(metro.station.id);for(let i=0;i<l.ids.length;i++){if(i===start)continue;let opt=document.createElement('option');opt.value=i;let st=stById[l.ids[i]];opt.textContent=st.name+(st.lines.length>1?' • interchange':'')+' · '+Math.abs(i-start)+' stop'+(Math.abs(i-start)>1?'s':'');options.append(opt);}
 $('metroPlatformText').textContent=metroLevel(metro.station,metro.line)+' platform · Choose destination and board. Fare ₹10 (game fare).';
 const leg=railLeg(metro.station);
 if(leg&&leg.line===metro.line)options.value=String(l.ids.indexOf(leg.stop));
 deskRail183();

}
function metroAlight(){if(!metro||metro.mode!=='train'||metro.state!=='open')return;let s=stById[GEO.lines[metro.line].ids[metro.index]];metro.mode='station';metro.leaveNext=false;metro.station=s;metro.line=railLeg(s)?.line||metro.line;metro.walk={x:0,z:-9,a:Math.PI,speed:0};metro.ticket=false;metro.travel183=null;metro.q183=0;metro.alighted=true;metro.scanned=false;metro.seated=false;$('seat').hidden=true;player.x=s.entryX;player.z=s.entryZ;player.speed=0;keysReset();updateMetroHUD();toast('Alighted at '+s.name+(s.lines.length>1?' · Change lines here.':''));}
function commuters(dt=0){
 // Two sets of pedestrian lanes leave a central walkway and the gate approaches clear.
 const walkers=metro.walkers??=Array.from({length:6},(_,i)=>({
   x:(i%2?1:-1)*(1.42+.91*Math.floor(i/2)),z:-12+i*2.45,
   a:i%2?0:Math.PI,id:i+2,pace:1.1+.13*(i%3)
 }));
 if(dt)for(const u of walkers){
   const next=u.z-Math.cos(u.a)*dt*u.pace;
   if(next>2.2||next< -13.8||Math.hypot(u.x-metro.walk.x,next-metro.walk.z)<.86)u.a=Math.PI-u.a;
   else u.z=next
 }
 return walkers
}
function updateMetro(dt){
 if(!metro||paused())return;
 let w=metro.walk,train=metro.mode==='train',{forward,turn}=controls();
 if(!train&&railStep183(dt))return;
 if(train&&metro.seated)forward=turn=0;
 if(train&&(turn||forward))metro.doorView=false;
 w.a-=turn*dt*2.45;w.speed+=(forward*(keys.shift?5.8:3.6)-w.speed)*Math.min(1,dt*10);
 let step=w.speed*dt/5;
 let users=train?[]:commuters(dt);
 for(let i=0;i<5;i++){
  let x=w.x-Math.sin(w.a)*step,z=w.z-Math.cos(w.a)*step;
  if(train){
   let open=metro.state==='open'&&Math.abs(z-Math.round(z/6)*6)<.63;
   if(open&&x>1.72){metroAlight();return}
   w.x=clamp(x,-.74,open?1.74:.74);w.z=clamp(z,-8.5,8.5);
  }else{
   if(z>15.7&&Math.abs(x)<2.25){exitMetro();return}
   if(z< -2&&x>4.57&&metro.ticket&&metro.scanned){board183();return}
   const blocked=(x,z)=>(!metro.scanned&&!metro.alighted&&z<4.76)||x<-.34&&z>6.4&&z<8.32||Math.abs(z-4)<.77&&[-4,-2,2,4].some(b=>Math.abs(x-b)<.92)
      ||z>8&&Math.abs(x)>3.67||x< -3.62&&z<2||users.some(u=>Math.hypot(u.x-x,u.z-z)<.86);
   if(!blocked(x,w.z))w.x=clamp(x,-4.6,4.6);
   if(!blocked(w.x,z))w.z=clamp(z,-15,15.8)
  }
 }
 
 if(train){advanceRide(dt);announce17(metro)}
}
function toggleView(){if(!metro||metro.mode!=='train'||paused())return;metro.doorView=!metro.doorView;updateMetroHUD()}
function toggleSeat(){if(!metro||metro.mode!=='train'||paused())return;metro.doorView=false;metro.seated=!metro.seated;metro.walk={x:0,z:0,a:-Math.PI/2,speed:0};updateMetroHUD()}
function ease(t){return t*t*(3-2*t)}
function advanceRide(dt){
 let m=metro,l=GEO.lines[m.line],next=stById[l.ids[m.index+m.dir]];m.elapsed+=dt;
 if(m.state==='open'){
  m.door=1;
  if(m.index!==m.destination&&m.elapsed>7.2&&m.walk.x<.82){m.state='closing';m.elapsed=0}
 }else if(m.state==='closing'){
  m.door=1-ease(Math.min(1,m.elapsed/1.65));if(m.elapsed>=1.65){m.door=0;m.elapsed=0;m.state='moving';m.duration=['civil','kasba','mandai'].includes(m.station.id)&&['civil','kasba','mandai'].includes(next.id)?12:7}
 }else if(m.state==='moving'){
  m.ride=Math.min(1,m.elapsed/m.duration);let f=ease(m.ride);
  player.x=m.station.entryX*(1-f)+next.entryX*f;player.z=m.station.entryZ*(1-f)+next.entryZ*f;
  if(m.ride>=1){m.station=next;m.index+=m.dir;m.elapsed=m.ride=0;m.state='opening';toast('Arrived · '+next.name)}
 }else if(m.state==='opening'){
  m.door=ease(Math.min(1,m.elapsed/1.65));if(m.elapsed>=1.65){m.door=1;m.state='open';m.elapsed=0;if(m.leaveNext){metroAlight();return}}
 }
 if(m.seated)m.walk.speed=0;
}
function updateMetroHUD(){
 const m=metro,l=GEO.lines[m.line],s=m.station,train=m.mode==='train',stop=m.state==='open',next=stById[l.ids[m.index+m.dir]],level=metroLevel(s,m.line);
 let status=!train?s.name:stop?'Doors open · '+s.name:m.state==='moving'?'Next · '+next.name:m.state==='opening'?'Doors opening':'Doors closing';
 $('clock').textContent=String(Math.floor(time/60)%24).padStart(2,'0')+':'+String(Math.floor(time)%60).padStart(2,'0')+' · Metro';
 $('money').textContent='₹'+money;$('district').textContent=l.name.toUpperCase()+' · '+level.toUpperCase();
 $('street').textContent=s.name;$('travel').textContent=train?(m.seated?'Seated · C to stand':'Standing · C to sit'):'Concourse · E to exit';
 $('speed').textContent=train?Math.round(68*4*m.ride*(1-m.ride)):Math.round(Math.abs(m.walk.speed)*3.6);
 $('mode').textContent=train?'METRO':'ON FOOT';$('metroLineName').textContent=l.name+' · '+level;$('metroLineName').style.color=l.color;
 $('metroPanel').style.borderTopColor=l.color;$('metroNow').textContent=status;$('metroInfo').textContent=train?(m.index===m.destination?'Destination reached · Exit when doors open.':'To '+stById[l.ids[m.destination]].name+' · '+Math.abs(m.destination-m.index)+(Math.abs(m.destination-m.index)===1?' stop left':' stops left')):s.id==='civil'?'Interchange · Pink, Aqua & Purple':'Use the staffed counter before entering.';
 for(let id of ['next17','dest17'])$(id).hidden=!train||m.index===m.destination;
 $('next17').onclick=()=>skip17(false);$('dest17').onclick=()=>skip17(true);
 $('nearby9').hidden=train;$('nearby9').onclick=()=>localMenu(s);
 $('metroAction').textContent=train?(stop?'Get off here':m.leaveNext?'Cancel exit':'Get off next'):railText183();$('metroAction').disabled=false;$('metroAction').onclick=metroInteract;
 $('metroExit').classList.toggle('hidden',train);$('metroExit').onclick=exitMetro;$('seat').hidden=!train;$('seat').textContent=m.seated?'Stand':'Sit';$('seat').onclick=toggleSeat;
 $('viewDoor').hidden=!train;$('viewDoor').onclick=toggleView;$('viewDoor').textContent=m.doorView?'Aisle':'Doors';
 $('metroRideProgress').style.width=(train?(stop?100:m.ride*100):0)+'%';
 let pr=$('prompt');pr.style.display='block';pr.textContent=train?(stop?'F · Alight at '+s.name:status):'F · '+railText183();pr.onclick=metroInteract;
 $('metroSign').classList.remove('hidden');$('metroSign').textContent=train?status:m.ticket?m.ticket.n+' × '+stById[l.ids[m.ticket.dest]].name+' · '+railText183():s.name+' · '+railText183();$('metroSign').style.borderColor=l.color;
}
