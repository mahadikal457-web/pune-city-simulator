const zones19=[["Sinhagad", "area-swargate", "trek", ["Donje base", "Forest spring", "Basalt traverse", "Pune Darwaza", "Tanaji memorial", "Kalyan lookout"]], ["Tekdis & forest", "fc", "ridge", ["Parvati steps", "Taljai forest", "Vetal quarry", "Baner ridge", "Durga Tekdi"]], ["Lakes", "area-swargate", "lake", ["Katraj lake", "Pashan bird hide", "Khadakwasla dam"]], ["West IT corridor", "area-vanaz", "work", ["Aundh", "Baner", "Balewadi", "Wakad", "Hinjewadi I", "Hinjewadi II", "Hinjewadi III"]], ["East IT corridor", "area-kalyani", "work", ["Hadapsar", "Magarpatta", "Kharadi", "EON campus"]], ["Pimpri-Chinchwad", "area-pcmc", "cargo", ["Pimpri depot", "Bhosari works", "Chinchwad yard"]], ["Mulshi valley", "area-ideal", "farm", ["Pirangut market", "Paddy terraces", "Mulshi backwater", "Forest pass"]]];
const maps19=new Map(),pending19=new Map();
let warm19=0,request19=0;
function register19(i,land){
 maps19.set(i,land);while(maps19.size>2)maps19.delete(maps19.keys().next().value)
}
function load19(i){
 if(maps19.has(i))return Promise.resolve(maps19.get(i));
 if(pending19.has(i))return pending19.get(i);
 const job=new Promise((ok,fail)=>{
  let el=document.createElement('script');el.src='zones/'+i+'.js';
  el.onload=()=>{el.remove();maps19.has(i)?ok(maps19.get(i)):fail()};
  el.onerror=()=>{el.remove();fail()};document.head.append(el)
 }).finally(()=>pending19.delete(i));
 pending19.set(i,job);return job
}
function prefetch19(dt){
 if(room||metro||ride||(warm19-=dt)>0)return;
 warm19=4;
 zones19.forEach(([,base],i)=>{let p=get(base);if(p&&dist(player,p)<42&&!removed19.has(i))load19(i).catch(()=>{})})
}
const tasks19=['Pack water and climb through Pune Darwaza','Photograph birds along five hill trails','Ride between lakes and frame the birds','Check in and resolve office tickets','Check in and resolve office tickets','Load and deliver machine parts','Take produce to the forest pass'];
function rank19(){return ['Trainee','Associate','Lead'][Math.min(2,Math.floor(sim18().shifts19/3))]}
function regions19(){
 let s=sim18();
 app18('Pune · Regions',s.routes19.length+' / 7 routes · '+s.shifts19+' shifts · '+rank19()+'\nChoose a route to see its activities.',[
 ...zones19.map(([name],i)=>[(s.routes19.includes(i)?'✓ ':'')+name,()=>info19(i)]),
 ['Offline downloads',downloads19],...(room?.wild19?[['Resume route',guide19]]:[])],null)
}
function info19(i){
 let [name,base,k,stops]=zones19[i];
 app18(name,tasks19[i]+'\n'+stops.join(' → ')+'\nFree shuttle from your flat or street. Switching routes resets the current outing.',[
 ['Start at '+stops[0],()=>travel19(i)],...(k==='work'?stops.slice(1).map((n,j)=>['Shift at '+n,()=>travel19(i,j+1)]):[]),
 ['Offline downloads',downloads19]],regions19)
}
async function travel19(i,j=0){
 const origin=room,token=++request19,run=life.sim;
 const safe=()=>playing&&room===origin&&life.sim===run&&(!room||room.wild19||room.hub==='home')&&!metro&&!vehicle&&!ride&&!deal&&!servicing&&!life.meal&&!life.sitting&&!life.height&&!duel;
 if(!safe())return toast('Finish the visit or ride and stand on the street first');
 toast('Preparing '+zones19[i][0]+'…');
 let land;
 try{land=await load19(i)}catch{
  if(token===request19&&safe())app18('Route unavailable','Reconnect to load this route, or extract the complete ZIP.',[['Try again',()=>travel19(i,j)]],regions19);return
 }
 if(token!==request19||!safe()||paused())return;
 let [district,,k,names]=zones19[i];
 if(room?.hub==='home')exitClub();
 if(!room)enterHub17(get('fc'),'scene');
 Object.assign(room,{wild19:true,partial:j>0,exiting:false,hub:'field',id:'region'+i,district,name:names[j],k,i,land,names,j,phase:0,bag:[],cycle:false,units:[],blocks:[],seconds:0,photo:false,mesh:null,finished:false,water:0});
 Object.assign(player,{x:0,z:9-64*j,a:0,speed:0});build19();face19(mark19());updateHUD();toast(tasks19[i]);render(0)
}
function mark19(){
 let {k,i,j,phase,names}=room,t=64*j,job=k==='work',photo=i===1||i===2;
 let name=job?['Reception','Workstation','Team lead'][phase]:photo?'Bird survey':i===0?['Base camp','Fill flask','Trail guide','Gate keeper','Memorial','Summit'][j]:j===0?'Load crates':j===names.length-1?'Unload':'Check manifest';
 return {x:job?[5,17,11][phase]:photo?3:1,z:-t+(job?[0,-3,4][phase]:0),name}
}
function aim19(){
 let r=room,m=mark19(),t=-r.j*64;
 if(r.k==='work'&&r.exiting&&player.x>8.1)return {x:6,z:t+64,name:'Exit lobby'};
 if(r.phase===1&&player.x<7.6&&Math.abs(player.z-t)>1.8)return {x:7.4,z:t+1,name:'Lobby'};
 return m
}
function hint19(){
 if(room.finished)return 'Route complete · Open guide';
 let m=aim19(),a=Math.atan2(player.x-m.x,player.z-m.z)-player.a;
 return (dist(mark19(),player)<3.5?'Use':Math.abs(Math.sin(a))<.18&&Math.cos(a)>0?'↑':Math.sin(a)>0?'←':'→')+' · '+m.name+' · '+Math.round(dist(m,player))+' m'
}
function face19(p){player.a=Math.atan2(player.x-p.x,player.z-p.z);cam=walkView.tilt=0}
function guide19(){
 let r=room;if(!r?.wild19)return regions19();
 let n=r.names,s=sim18(),pos=clamp(Math.round(-player.z/64),0,n.length-1);
 app18(r.district,(r.finished?'Completed in '+Math.round(r.seconds)+' s':hint19())+'\n'+n.map((a,j)=>(pos===j?'● ':'')+(r.j===j?'› ':'')+a).join(' / ')+'\n'+(r.i===0?'Water '+r.water+'/3 · Stay on the ochre trail':r.k==='work'?rank19()+' · '+s.shifts19+' shifts':r.bag.join(' · ')),[
 ...(!r.finished?[['Face objective',()=>face19(aim19())]]:[]),
 ...(r.i!==0?[[r.cycle?'Dismount':'Borrow cycle',()=>{if(!r.cycle&&r.k==='work'&&player.x>7)return toast('Walk outside to the avenue');r.cycle=!r.cycle}]]:[]),
 ['Restart route',()=>travel19(r.i)],['All regions',regions19],['Return to Pune',exitClub]],null)
}
function step19(dt){
 stepLife(dt);let r=room,{turn,forward}=controls();
 settleView(dt,forward);if(!r.finished)r.seconds+=dt;
 if(r.exiting&&player.x<=8.1){r.exiting=false;face19(mark19())}
 player.a-=turn*dt*(r.cycle?1.95:2.55);
 let h=ground19(player.x,-player.z),speed=r.cycle?10:keys.shift?6.4:4.6;
 let slope=ground19(player.x-Math.sin(player.a),-player.z+Math.cos(player.a))-h;
 player.speed=forward*speed/(1+Math.max(0,slope*forward)*.7);
 let x=player.x-Math.sin(player.a)*player.speed*dt,z=player.z-Math.cos(player.a)*player.speed*dt;
 if(clear19(x,player.z))player.x=x;
 if(clear19(player.x,z))player.z=z;
 if(forward)energy=Math.max(5,energy-dt*(.025+Math.max(0,slope)*.17));
 if((toastTimer-=dt)<=0)$('toast').style.opacity=0;
 if((promptClock-=dt)>0)return;promptClock=.1;
 let p=$('prompt'),m=mark19(),near=dist(player,m)<3.5&&!r.finished;
 p.style.display='block';p.onclick=action19;p.textContent=(compact()?'':'F · ')+(near?m.name:'Route guide');
 r.name=r.names[clamp(Math.round(-player.z/64),0,r.names.length-1)]
}
function next19(){
 let r=room;r.phase=0;
 if(++r.j<r.names.length){face19(aim19());toast('Next · '+r.names[r.j]);return}
 r.j--;r.finished=true;r.exiting=false;
 let s=sim18(),first=!s.routes19.includes(r.i),gift=first?180:45;
 if(first)s.routes19.push(r.i);
 money+=gift;rep+=first?2:1;gain182(first?100:20);log18(r.district+' · ₹'+gift);
 app18('Route complete',r.district+' · '+Math.round(r.seconds)+' seconds · ₹'+gift+'\n'+s.routes19.length+' of 7 routes complete.',[['Keep exploring',()=>{}],['Next route',regions19],['Return to Pune',exitClub]],null)
}
function sequence19(who,prompt,items,done,chosen=[]){
 let expected=items[chosen.length],choices=items.filter(a=>!chosen.includes(a)).sort(()=>Math.random()-.5);
 app18(who,prompt+'\n'+items.join(' → ')+'\n'+chosen.map(a=>'✓ '+a).join('  '),choices.map(a=>[a,()=>{
  if(a!==expected)return sequence19(who,'Try again from the first step.',items,done);
  chosen.push(a);if(chosen.length===items.length)done();else sequence19(who,prompt,items,done,chosen)
 }]),null)
}
function office19(){
 const r=room,s=sim18(),index=r.i*10+r.j,code=100+index*7;
 if(!r.phase)return chat183('Neha · Reception',s.staff19?'Welcome back. Badge '+code+' is assigned to this floor.':'I can issue your staff ID. Today your badge number is '+code+'.',[
 [s.staff19?'Scan ID '+code:'Collect ID '+code,()=>{s.staff19=true;r.phase++;r.cycle=false;face19(aim19());toast('Clocked in · Find your desk')}],['Later',()=>{}]]);
 if(r.phase===1){
  let a=12+r.j*3+r.i,b=4+r.j,c=a-b;
  let tasks=[['builds','failed'],['orders','cancelled'],['tickets','duplicates']][r.j%3];
  return app18('Desk '+code,a+' '+tasks[0]+' received, '+b+' '+tasks[1]+'. How many remain for review?', [c,c+2,a+b].sort(()=>Math.random()-.5).map(n=>['Submit '+n,()=>{
   if(n!==c)return toast('Check the exceptions and try again');
   r.phase++;face19(mark19());toast('Report ready · Meet the lead')
  }]),null)
 }
 chat183('Rohan · Team lead','Which badge should I credit for this shift?', [code+7,code,code-7].sort(()=>Math.random()-.5).map(n=>['Badge '+n,()=>{
  if(n!==code)return toast('Check your badge number · '+code);
  let pay=75+Math.min(3,Math.floor(s.shifts19/3))*25;
  s.shifts19++;money+=pay;gain182(25);log18(r.names[r.j]+' · '+rank19()+' +₹'+pay);
  r.phase=0;r.exiting=!r.partial;
  if(!r.partial){next19();if(r.finished)return}else r.finished=true;
  app18('Shift recorded',rank19()+' · '+s.shifts19+' shifts · ₹'+pay,[[r.finished?'Route guide':'Next campus',()=>{if(!r.finished)face19(aim19());else guide19()}]],null)
 }]),2)
}
function action19(){
 let r=room;if(!r?.wild19)return;
 if(r.finished||dist(player,mark19())>=3.5)return guide19();
 r.cycle=false;
 if(r.k==='work')return office19();
 if(r.i===1||r.i===2)return photo19();
 if(r.i===0){
  if(!r.j)return sequence19('Asha · Trek guide','Pack the heaviest supplies first.',['Water','Bhakri','Trail map'],()=>{r.water=2;next19()});
  if(r.j===1)return chat183('Asha','The ridge has no taps. Fill the third bottle here.',[['Fill flask',()=>{r.water=3;life.water=100;next19()}]]);
  if(r.j===2)return chat183('Asha','Take the marked traverse to Pune Darwaza. What will you follow?', [['Ochre trail',()=>{r.water--;next19()}],['Loose scree',()=>toast('Loose footing · Ask Asha again')]]);
  if(r.j===3)return chat183('Gate keeper','Which gate have you reached?',[['Kalyan Darwaza',()=>toast('Check the route guide')],['Pune Darwaza',()=>{r.water--;next19()}]]);
  if(r.j===4)return chat183('Asha','Pause at the memorial to Tanaji Malusare. The final lookout is beyond it.',[['Share bhakri and rest',()=>{energy=Math.min(100,energy+18);r.water--;next19()}]]);
  return photo19()
 }
 let crates=r.i===5?['Bearings','Gears','Bolts']:['Onions','Guavas','Flowers'];
 if(!r.j)return sequence19('Sagar · Dispatch','Stack fragile goods last.',crates,()=>{r.bag=crates;next19()});
 if(r.j===r.names.length-1)return sequence19('Meera · Receiving','Unload the top crate first.',r.bag.slice().reverse(),()=>{r.bag=[];next19()});
 chat183('Sagar · Dispatch','Which crate is on top?',crates.map(a=>[a,()=>a===r.bag.at(-1)?next19():toast('Review your cargo in the route guide')]))
}
function bird19(){return {x:15+Math.sin(life.clock*.72)*2,z:-room.j*64-6+Math.cos(life.clock*.61)*3}}
function photo19(){
 let b=bird19(),a=Math.atan2(player.x-b.x,player.z-b.z)-player.a-cam;
 if(Math.cos(a)<.976)return app18('Field camera','Turn to face the white bird, then use the shutter while it is centred.',[['Aim at bird',()=>{face19(b);toast('Use again to take photo')}],['Cancel',()=>{}]],null);
 room.photo=true;let img=new Image();
 try{draw19(canvas.width,canvas.height);img.src=canvas.toDataURL('image/jpeg',.82)}finally{room.photo=false}
 app18('Field camera',room.names[room.j]+' · Wildlife survey',[['Record sighting',()=>{
  let s=sim18(),n=room.i*10+room.j;if(!s.stamps19.includes(n))s.stamps19.push(n);s.photos++;next19()
 }],['Retake',()=>{}]],null);
 img.style='display:block;max-height:29vh;max-width:100%;margin:8px auto;border-radius:10px';$('workText').append(img)
}
