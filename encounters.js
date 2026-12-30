const strays=[];
let duel=null;
function startStreet(){
 duel=null;strays.length=0;
 // Keep animals on pavements. They share the pedestrian occupancy index.
 for(let [i,o] of [get('gateChai'),get('fc'),get('garden'),get('burger'),get('mandaiMarket'),get('mall'),...busStops.slice(0,12),...fronts.filter((_,i)=>i%36===0)].entries()){
  let q=footpathSpace({x:o.x+1.09,z:o.z+.5});if(!q)continue;
  let s=nearestStreet(q.x,q.z),a=Math.atan2(-s.dx,-s.dz)+(i%2?Math.PI:0);
  let p={animal:true,cat:!!(i%2),home:q,id:i,a,t:i*.87,stride:i,rest:.55*(i%3)};
  strays.push(p);moveBody(p,q.x,q.z)
 }
}
function walkStrays(dt){
 for(let p of strays){
  let d=dist(p,player);if(d>64)continue;
  p.t+=dt;p.moving=false;let dodge=d<(vehicle?4:1.6);
  if(p.rest>0&&(!dodge||p.rest>6&&!vehicle)){p.rest-=dt;continue}
  if(dodge)p.a=Math.atan2(player.x-p.x,player.z-p.z);
  else if(dist(p.home,p)>8)p.a=Math.atan2(p.x-p.home.x,p.z-p.home.z);
  else p.a+=Math.sin(p.t*1.2)*dt*.26;
  let step=Math.min(.14,dt*(dodge?2.45:p.cat?.72:.97));
  for(let k of [0,.52,-.52,1.1,-1.1,2.5,Math.PI]){
   let a=p.a+k,x=p.x-Math.sin(a)*step,z=p.z-Math.cos(a)*step;
   if(pavementGap(x,z)<.54||inYard(x,z)||!footClear(x,z,p))continue;
   moveBody(p,x,z);p.a=a;p.moving=true;p.stride+=step*7.2;
   if(!dodge&&Math.floor(p.t/5.7)!==Math.floor((p.t-dt)/5.7))p.rest=1+p.id%3;break
  }
 }
}
function drawStrays(inView){
 for(let p of strays){
  if(!inView(p,1.2)||dist(p,player)>34)continue;
  const cat=p.cat,h=cat?.38:.5,c=['ae6e3a','6a6662','cea073','e9af57','563d31','343439'][p.id%6];
  let scale=cat?.76:1,r=actor(p.x,p.z,p.a,scale,dist(p,player)<13?1:0,.072),{oval,limb}=r;
  let nod=.038*Math.cos(p.t*3)-(p.moving?0:.127),y=h+.146+nod;
  junction(p.x,p.z,.58*scale,.069,'605348');
  oval(c,0,h,0,.14,.16,.384);
  oval('f6e1b9',0,h-.035,-.218,.118,.145,.178);
  limb(c,[0,h,-.24],[0,y,-.387],.124,.101);oval(c,0,y,-.406,.139,.147,.147);
  oval('eddac2',0,y-.046,-.527,.095,.071,cat?.051:.122);
  oval('242127',0,y-.016,cat?-.573:-.634,.046,.036,.033);
  for(let k of [-1,1]){
   oval('1d1c19',k*.063,y+.017,-.538,.017,.021,.018);
   limb(c,[k*.085,y+.08,-.381],[k*.121,y+(cat?.216:.195),-.4],.066,.005);
   for(let b of [-1,1]){
    let m=p.moving?Math.sin(p.stride)*k*b:0;
    let z=.234*b,mid=[k*.092,h*.52,z+.065*b+.065*m],end=[k*.088,.054+Math.max(0,m)*.079,z+.146*m];
    limb(c,[k*.091,h,z],mid,.078,.049);limb(c,mid,end,.048,.027);
    oval('f5e8cf',end[0],end[1],end[2]-.029,.048,.042,.077)
   }
  }
  let last=[0,h,.3];
  for(let j=1;j<6;j++){
   let s=j/5,b=[.11*Math.sin(p.t*5+s)*s,h+s*(cat?.51:.28),.3+.29*Math.sin(s*1.97)];
   limb(j===5?'f6e1c7':c,last,b,.049-.027*s,.044-.026*s);last=b
  }
 }
}
function walkup(){
 if(!playing||vehicle||ride||room||metro||life.sitting||life.meal||life.height||requested||deal||scenic)return;
 if(duel)return duel.npc;
 let near,best=2.22;
 for(let p of people){
  if(!p.live||p.fall||p.cool>life.clock||Math.abs(player.x-p.x)>best||Math.abs(player.z-p.z)>best)continue;
  const d=dist(p,player);
  if(d<best&&!obstacle((p.x+player.x)/2,(p.z+player.z)/2,.1)){near=p;best=d}
 }
 return near
}
function fightUI(){
 let p=walkup();$('fight12').hidden=!p;
 if(p)$('hp12').textContent=duel?'You '+duel.hp+'  ·  Rival '+duel.foe:''
}
function strike(kind){
 if(paused())return;
 let npc=walkup();if(!npc)return toast('Move close to a walking pedestrian');
 if(!duel){
  npc.fighting=true;npc.walk=false;
  duel={npc,hp:100,foe:100,wait:.51,round:0,idle:0};portraitMode=false;cam=0;
  rep=Math.max(0,rep-3)
 }
 if(duel.hero||duel.stun>.22)return;
 duel.hero=blow(kind);duel.idle=0;player.a=Math.atan2(player.x-npc.x,player.z-npc.z)
}
function blow(kind){return {kind,t:0,duration:kind==='kick'?.83:.52,hit:false}}
function endDuel(msg){
 if(!duel)return;
 let p=duel.npc;p.fighting=false;p.cool=life.clock+6;p.wait=.62;p.dir*=-1;duel=null;
 if(msg)toast(msg);$('fight12').hidden=true
}
function fightTick(dt){
 let e=duel;if(!e)return;
 let q=e.npc,d=dist(q,player);
 if(q.fall||!q.live||d>3.7||vehicle||room||ride||metro||requested||life.meal||life.sitting||((e.idle+=dt)>6))return endDuel();
 e.wait-=dt;e.stun=Math.max(0,(e.stun||0)-dt);e.recoil=Math.max(0,(e.recoil||0)-dt);
 q.a=Math.atan2(q.x-player.x,q.z-player.z);q.walk=false;
 if(e.hero)player.a=q.a+Math.PI;
 if(d>1.01&&!e.enemy){
  let step=Math.min(dt*2.66,d-1.01),x=q.x-Math.sin(q.a)*step,z=q.z-Math.cos(q.a)*step;
  if(pavementGap(x,z)>.4&&footClear(x,z,q)){moveBody(q,x,z);q.walk=true;q.stride+=step}
 }
 if(!e.enemy&&e.wait<=0&&d<1.36){e.enemy=blow(e.round++%2?'kick':'punch');e.wait=1.31}
 for(let who of ['hero','enemy']){
  let b=e[who];if(!b)continue;
  b.t+=dt;let k=b.t/b.duration,h=who==='hero',kick=b.kind==='kick';
  if(!b.hit&&k>=.42){
   b.hit=true;
   if(dist(q,player)<(kick?1.51:1.27)&&!obstacle((q.x+player.x)/2,(q.z+player.z)/2,.1)){
    if(h){e.foe=Math.max(0,e.foe-(kick?29:17));e.recoil=.29}
    else{e.hp=Math.max(0,e.hp-(kick?21:13));energy=Math.max(5,energy-4);e.stun=.29}
    cityAudio.hit(kick);
    let p=h?q:player,a=h?player.a:q.a,x=p.x-Math.sin(a)*.135,z=p.z-Math.cos(a)*.135;
    if(footClear(x,z,h?q:null,!h)&&pavementGap(x,z)>.42){if(h)moveBody(q,x,z);else Object.assign(player,{x,z})}
    if(!e.foe||!e.hp)return endDuel(!e.foe?'Opponent backed down':'You lost the fight · Rest to recover')
   }
  }
  if(k>=1)e[who]=null
 }
}
function fightPose(hero,x,z){
 if(!duel||!hero&&(duel.npc.x!==x||duel.npc.z!==z))return;
 let b=hero?duel.hero:duel.enemy;
 return {boxing:true,kick:b?.kind==='kick',swing:b?Math.sin(Math.PI*Math.min(1,b.t/b.duration))**2:0,hit:(hero?duel.stun:duel.recoil)||0}
}
function guardArms(r,look,pose,root,w,shoulder,front){
 for(let s of [-1,1]){
  let f=s===1&&!pose.kick?pose.swing:0;
  let cap=[s*w,shoulder,front],elbow=[s*.276,root+.227+f*.244,-.226-f*.167],fist=[s*.145,root+.564-f*.066,-.315-.529*f];
  r.limb(look.shirt,cap,elbow,.068,.054);r.limb(look.skin,elbow,fist,.055,.037);r.oval(look.skin,...fist,.065,.074,.086)
 }
}

// Recurring residents keep a daily itinerary. A story appointment takes precedence
// over the normal meeting place, so a commute never strands the player.
const neighbours=[
 ['Asha','Bus driver','cc674a',['area-swargate','area-pune','area-swargate'],'I keep a spare ₹10 ticket in my cap. My first day on the job, I got the change wrong at every stop.','You remember the blue scarf? She got the job. She waves at my bus every morning.'],
 ['Neha','Reporter','28757d',['goodluck','wada','park'],'Baba used to call Deccan the living room of Pune. Half his passengers bumped into somebody they knew here.','The editor wanted a picture of the tin. I sent a picture of the people around it.'],
 ['Sagar','Cook','bc5932',['mandaiMarket','streetFood','goodluck'],'Kanda poha before the college rush. After eleven everyone wants extra tarri.','I saved the corner seat. Sit down before the chai goes cold.'],
 ['Meera','Night nurse','625199',['area-ruby','park','area-ruby'],'I can tell how late it is by which shops are still pulling down their shutters.','My little boy calls your number the bus helpline. He asks every day if you have eaten.'],
 ['Kabir','Student','315381',['area-garware','area-anand','fc'],'My mother still calls when I cross Lakdi Pul. I moved here three years ago.','I got the internship. First pay is going straight to Aai. Second pay is for a second-hand bike.']
];
let residents=[],residentClock=-1;
function peopleReset(){residents=[];residentClock=-1}
function refreshFriends(force=false){
 if(!playing||!life.sim||role!=='citizen')return;
 const c=citizenLife(),period=time%1440<660?0:time%1440<1020?1:2,cast=hasCast()?castTarget():null,
  key=[period,c.night,c.plan,c.orderActive,c.deliveryNo,cast?.z].join('/');
 if(key===residentClock&&!force)return;
 residentClock=key;
 const spots=[];
 residents=neighbours.map(([name,job,shirt,schedule],i)=>{
  const delivery=c.orderActive&&breakfastOrders[c.deliveryNo%4][1]===i;
  let mission=nextNight(),site=get(mission&&mission[1]===i?mission[2]:schedule[delivery?c.address:period])||get('fc');
  const atCounter=cast&&i===(cast.z>0?1:2)&&mission?.[1]!==i;
  if(atCounter)site=get(i===1?'goodluck':'streetFood');
  const n=nearestStreet(site.x,site.z);
  const side=(site.x-n.px)*n.nx+(site.z-n.pz)*n.nz<0?-1:1;
  let q;
  for(let k of [2,-2,4,-4,0,7,-7,10,-10]){
   let a=roadPoint(n.r,clamp(n.start+n.along+k,.1,n.r.length-.1),side*(n.r.width/2+1.72));
   if(!obstacle(a.x,a.z,.46)&&pavementGap(a.x,a.z)>.48&&spots.every(p=>dist(p,a)>3.4)){q=a;break}
  }
  q=atCounter?cast:q||findSpace(site,true)||site;
  spots.push(q);
  return {x:q.x,z:q.z,homeX:q.x,homeZ:q.z,atCounter,dx:n.dx,dz:n.dz,shirt,i,site,name:name+' · '+site.name,kind:'friend',a:Math.atan2(q.x-n.px,q.z-n.pz),stride:0}
 })
 if(waypoint?.kind==='friend'&&residents[waypoint.i])waypoint=residents[waypoint.i]
}
function stepFriends(dt){
 refreshFriends();
 for(const p of residents){
  const d=dist(p,player);if(d>52)continue;
  if(p.atCounter||d<3.7){p.a=Math.atan2(p.x-player.x,p.z-player.z);p.moving=false;continue}
  const t=weather==='Rain'?.28:1.55*Math.sin(.38*life.clock+p.i*3);
  let u=p.homeX+p.dx*t-p.x,w=p.homeZ+p.dz*t-p.z;
  const travel=Math.hypot(u,w),step=Math.min(dt*.82,travel),x=p.x+u*step/(travel||1),z=p.z+w*step/(travel||1);
  p.moving=travel>.035&&pavementGap(x,z)>.43&&footClear(x,z,null);
  if(p.moving){p.x=x;p.z=z;p.stride+=step;p.a=Math.atan2(-u,-w)}
 }
}
function meetLocal(){
 if(role!=='citizen'||room||ride||vehicle||metro||life.sitting||life.meal||!life.sim)return;
 refreshFriends();const p=residents.filter(p=>dist(p,player)<2.65).sort((a,b)=>dist(a,player)-dist(b,player))[0];
 return p
}
function drawNeighbours(){
 if(role!=='citizen')return;
 refreshFriends();
 for(let p of residents){
  if(p.atCounter||dist(p,player)>49)continue;
  const target=waypoint?.kind==='friend'&&waypoint.i===p.i;
  if(target||nextNight()?.[1]===p.i||citizenLife().orderActive&&breakfastOrders[citizenLife().deliveryNo%4][1]===p.i){junction(p.x,p.z,.74,.123,'e59e3f');pyramid(p.x,2.7+.09*Math.sin(life.clock*3),p.z,.37,-.41,.37,'ffcd71',6)}
  person(p.x,p.z,p.a,p.shirt,p.moving?p.stride:0,false,[4,2,3,6,5][p.i]);
  if(weather==='Rain')umbrella(p,p.shirt)
 }
}
function umbrella(p,tone){
 const y=2.01;
 box(p.x+.19,1.11,p.z,.022,.99,.022,'33394a');
 for(let i=0;i<8;i++){
  const end=k=>[p.x+.62*Math.cos(k*.785398),y,p.z+.62*Math.sin(k*.785398)];
  tri(end(i),[p.x,y+.25,p.z],end(i+1),color(i%2?tone:'e2b063'))
 }
}
function friendsDesk(){
 refreshFriends();let c=citizenLife();
 app18('Your people','Visit on foot. Morning, midday and evening meeting places change. An appointment holds the location. A new conversation each day builds trust.',[
 ...residents.map((p,i)=>[neighbours[i][0]+'   '+c.trust[i]+'/5  ·  '+p.site.name,()=>profileFriend(i)]),['The last bus home',nightDesk]],lifeDesk)
}
function profileFriend(i){
 refreshFriends();let p=residents[i],c=citizenLife(),a=neighbours[i];
 if(!p)return toast('Available in Citizen mode');
 app18(a[0]+'   /   '+a[1],p.site.name+' · '+(c.trust[i]>=3?'Close friend':c.trust[i]?'Acquaintance':'Introduce yourself')+'\n'+['Ask about transport','Ask about photography','Ask for a cooking lesson','Ask about night shifts','Ask about work'][i],[
 ['Meet on foot',()=>goFriend(i)],['Auto to '+p.site.name,()=>book182(p.site)]],friendsDesk)
}
function goFriend(i){
 refreshFriends();let p=residents[i];if(!p)return;
 if(!room&&!vehicle&&!metro&&!ride&&dist(p,player)<2.65)return talkFriend(i);
 leave182(()=>{setPoint(p);if(!vehicle)face19(p)})
}
function trustLocal(i,n=1){let c=citizenLife();c.trust[i]=clamp(c.trust[i]+n,0,5)}
function talkFriend(i){
 let a=neighbours[i],s=sim18(),c=citizenLife(),day=s.day+1;
 const mission=nextNight();
 const order=c.orderActive&&breakfastOrders[c.deliveryNo%4][1]===i;
 if(waypoint?.kind==='friend'&&waypoint.i===i)waypoint=null;
 let fresh=c.met[i]!==day;
 if(fresh){c.met[i]=day;trustLocal(i);trainSkill(1)}
 const reward=['7-day pass discount · ₹25','Practice an interview','Learn to season poha','Rest together · +15 energy','Study at the library'];
 const small=['Which stop is yours?','Any news?','What’s cooking?','How was the night?','How’s college?'];
 const updates=[
  ['The first bus out of Swargate smells of newspaper and wet umbrellas. I love that trip.', 'I let a schoolboy call out the stops today. He knew every one in Marathi and English.'],
  ['The printer in the peth has kept every issue since 1986. He gave me an afternoon and a magnifying glass.', 'I found Baba in a crowd at the old bus stand. A stranger gave me the negative.'],
  ['The Mandai vendor saved me her last bunch of coriander. I owe her breakfast tomorrow.', 'You can tell it’s exam week on FC Road. Twice the chai, half the jokes.'],
  ['The security guard at Ruby Hall drew me a map of all the tea stalls open after two.', 'My son kept a seat for me at his school play. I got there for the curtain call.'],
  ['The library was full by eight. I revised on the steps with three other people.', 'I helped a couple find the interchange at District Court today. I’m finally a local.']
 ];
 const variation=(day-1+i)%3;
 const line=c.trust[i]===1||!variation||c.trust[i]===3?a[c.trust[i]>=3?5:4]:updates[i][variation-1];
 chat183(a[0]+'   /   '+a[1],line,[
 ...(mission?.[1]===i?[[mission[0],nightScene]]:[]),...(order?[[ 'Hand over breakfast',()=>handLunch(i)]]:[]),
 ...(c.trust[i]<3&&c.gifts[i]!==day?[['Share cutting chai · ₹12',()=>pay18(12,()=>{c.gifts[i]=day;time+=12;trustLocal(i);life.water=Math.min(100,life.water+12);talkFriend(i)})]]:[]),
 ...(c.trust[i]>=3&&c.requests[i]!==day?[[reward[i],()=>{
  if(i===0&&(hasCityPass()||money<65))return toast(hasCityPass()?'Your pass is active':'You need ₹65');
  c.requests[i]=day;time+=25;
  if(i===0){money-=65;c.pass=s.day+7}
  if(i===1)trainSkill(2,2);
  if(i===2){trainSkill(3);c.pantry+=2}
  if(i===3)energy=Math.min(100,energy+15);
  if(i===4){trainSkill(2);gain182(15)}
  toast('Time with '+a[0]+' · '+reward[i]);v16.store()
 }]]:[]),
 [small[i],()=>chat183(a[0],['Take the bus once. Listen to the conductor call out the stops before you try driving a whole shift.','The story I’m chasing is about the passengers who never get counted.','If the onions brown, you waited too long. A squeeze of lime at the end, always.','I traded the morning shift so another nurse could take her daughter to school.','I proofread route boards for Asha on Sundays. English on one side, Marathi on the other.'][i],[['See you soon',()=>{}]],i%4)],
 ...(!nearCast()&&(nearPlace()||homeDoor182()||actionNear())?[['Use nearby place',()=>interact(true)]]:[]),
 ['Keep walking',()=>{}]],i%4)
}
