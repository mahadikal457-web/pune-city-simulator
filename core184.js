'use strict';
// Classic scripts also work on file URLs. Keep world geometry and collision data resident.
const packs184=new Map();
function area184(){if(room?.wild19)return "";
 if(room&&!room.heritage)return hall()?'rooms':room.kind==='club'?'club':'shops';
 return metro?'rail':''
}
function ready184(){
 const key=area184();if(!key)return true;
 let state=packs184.get(key);if(state)return state==='ready';
 packs184.set(key,'loading');
 const el=document.createElement('script');el.src=key+'184.js';
 el.onload=()=>{packs184.set(key,'ready');if(playing&&area184()===key)render(0)};
 el.onerror=()=>{
  packs184.set(key,'failed');if(area184()!==key){packs184.delete(key);return}
  app18('Area unavailable','Check the extracted game folder or refresh your offline copy.',[
   ['Retry',()=>{packs184.delete(key);ready184()}],['Leave',()=>{packs184.delete(key);if(metro)exitMetro();else exitClub()}]],null)
 };
 document.head.append(el);return false
}
// Budget by distance, independent of the number of roads. Sample lane positions once.
let lanes184=[],densityClock184=0,cursor184=0;
function index184(){
 lanes184=[];densityClock184=0;
 for(const r of roads)for(let p=6;p<r.length-5;p+=8){
  const {x,z}=roadPoint(r,p);lanes184.push({r,p,x,z})
 }
}
function balance184(dt,initial=false){
 if(room||metro||!initial&&(densityClock184-=dt)>0)return;
 densityClock184=.55;
 const local=[],far=[];
 for(const t of traffic){
  if(!t.pose||t===requested||t.checked||t.service||t.offShift)continue;
  const d=dist(t.pose,player);
  if(d<90)local.push(t);else if(d>155)far.push(t)
 }
 let count=traffic.reduce((n,t)=>n+Number(!!t.pose&&dist(t.pose,player)<90),0);
 if(count>=22&&(count<=28||ride))return;
 const fill=count<22,from=fill?far:local.filter(t=>initial?dist(t.pose,player)>20:dist(t.pose,player)>50&&!onScreenQueue(t)&&
  (player.x-t.pose.x)*Math.sin(player.a+cam)+(player.z-t.pose.z)*Math.cos(player.a+cam)<-8);
 const choices=lanes184.filter(q=>{
  const d=dist(q,player);
  if(!fill)return d>160;
  const a=player.a+(ride?0:cam),behind=(q.x-player.x)*Math.sin(a)+(q.z-player.z)*Math.cos(a)>12;
  if(ride&&!behind)return false;
  return d>(initial?18:behind&&!ride?32:56)&&d<86
 });
 if(!choices.length)return;
 let budget=initial?30:ride?2:count<14?5:3;
 for(let i=0;i<from.length&&budget&&Math.abs(count-25)>0;i++){
  const t=from[(i+cursor184)%from.length];
  for(let j=0;j<12;j++){
   const {r,p,x:choicesPointX,z:choicesPointZ}=choices[Math.floor(rnd()*choices.length)];
   if(t.type==='bus'&&r.width<9)continue;
   if(ride&&ride.preview?.some(h=>Math.hypot(h.x-choicesPointX,h.z-choicesPointZ)<12))continue;
   const dir=r.oneway?(r.name==='Jangli Maharaj Road'?-1:1):rnd()<.5?-1:1;
   const lane=laneCenter15(r,dir,t.type,(rnd()-.5)*r.width*.5);
   const old={r:t.r,lane:t.lane,dir:t.dir,pose:t.pose};
   Object.assign(t,{r,lane,dir,pose:null});
   if(spawnCar(t,p,initial)){
    t.pendingDt=0;t.signal=0;t.red=false;count+=fill?1:-1;budget--;break
   }
   Object.assign(t,old)
  }
 }
 cursor184++
}
const chapters184=[
 ['Neha','Welcome to Flat 18. Check the bed on the left, then choose a shirt at the wardrobe. Sagar left breakfast ingredients.'],
 ['Sagar','Neha says you’re settling in. Make breakfast at the kitchen counter on the right before heading out.'],
 ['Neha','Breakfast sorted? Keep ₹100 in savings and meet me outside Goodluck.'],
 ['Neha','Bring the stamped Garware form to Vishwas Library. Pick out a book for our reading club.'],
 ['Sagar','Neha told me about the club. Finish a career shift and check back at the flat.'],
 ['Neha','Your first shift deserves a fresh look. Stop at Fashion Street and change back home.'],
 ['Kabir','Neha sent me your name. Collect my brief in Shivajinagar and deliver it at the fort.'],
 ['Kabir','The brief is in. Take a street portrait near Dagdusheth for the cover.'],
 ['Sagar','I saw your cover. Can you bring vegetables from Mandai to the café?'],
 ['Sagar','Those vegetables are now staff lunches. Take them over to Ruby Hall.'],
 ['Neha','After the hospital run, trace the Metro link from Civil Court to Pune station.'],
 ['Neha','A visitor from the station needs help reaching Swargate.'],
 ['Kabir','Thanks for helping our visitor. Catch the river light for our next spread.'],
 ['Neha','That river photo would look good at home. Install a furnishing in the flat.'],
 ['Sagar','With the flat set up, it’s time to get your own wheels. Visit the garage.'],
 ['Kabir','I have a travel folder going east via the mall to the airport.'],
 ['Neha','Someone left a bag at the airport. Bring it to Civil Court.'],
 ['Neha','That bag belongs to our visitor. Return it near the railway station.'],
 ['Kabir','Our visitor mentioned the park. Survey it for the neighbourhood column.'],
 ['Sagar','The column brought us customers. Start your tea counter at FC Road.'],
 ['Sagar','Your counter is open. Collect a payout and meet me at Goodluck.'],
 ['Sagar','We need an experienced hand. Finish three career shifts in total.'],
 ['Neha','Put ₹500 in savings towards your flat and meet me at Deccan.'],
 ['Neha','The deposit is ready. Buy Flat 18 and come home to FC Road.'],
 ['Kabir','Sagar and Neha helped me put together our album. Bring it home via Mandai and the park.']
];
function continue184(){if(roundFocus())return roundDesk();if(nextNight())return nightDesk();return role==='citizen'?journal():classicStory()}
function classicStory(){
 const s=sim18(),i=story18.findIndex((_,n)=>!s.done.includes(n));
 if(i<0)return app18('Pune is home','All 25 chapters complete.',[['Find work',jobs18]],null);
 if(s.active===i)return brief18();
 preview182(i)
}
function chapter184(i){
 const [name,line]=chapters184[i];
 return 'Chapter '+(i+1)+' · '+name+'\n'+line+'\n'
}
function flat184(){
 const s=sim18();
 if(room?.hub!=='home'||room.id!=='fc')return;
 if(s.active===0){
  room.pin=room.units[s.bed184?2:0];
  toast(s.bed184?'Choose a shirt at the wardrobe':'Check the bed on the left')
 }else if(s.active===1){room.pin=room.units[1];toast('Cook breakfast on the right')}
}
