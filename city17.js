'use strict';
function fresh17(x={}){
 const c={rides:0,voice:false,lang:0,parcel:false,shirt:'',shoes:false,photos:[],prasad:false,pet:[],errand:'',complaint:false,stolen:'',clinic:false,garage:[],parking:-1};
 for(const k of Object.keys(c))if(x&&typeof x[k]===typeof c[k]&&(!Array.isArray(c[k])||Array.isArray(x[k])))c[k]=x[k];
 if(!/^[a-f0-9]{6}$/i.test(c.shirt))c.shirt='';
 c.photos=c.photos.filter(v=>typeof v==='string');c.lang=[0,1,2].includes(c.lang)?c.lang:0;return c
}
function closest17(arr){return arr.reduce((a,b)=>!a||dist(player,b)<dist(player,a)?b:a,null)}
function guide17(p){
 if(!p)return toast('No nearby destination');
 if(room||metro||ride)return toast('Leave the building to start directions');
 if(!vehicle&&dist(player,p)<6&&p.kind!=='metro')return buy(p);
 setPoint(p)
}
function city17(){
 const c=life.city;
 let buttons=[['Phone',phone18],['Language · '+['English','मराठी','हिन्दी'][c.lang],()=>{c.lang=(c.lang+1)%3;city17()}],['Metro voice · '+(c.voice?'On':'Off'),()=>{c.voice=!c.voice;city17()}]];
 if(room?.fort)buttons.unshift(['Heritage camera',photo17]);
 if(room?.heritage&&!room.fort)buttons.unshift(['Temple services',temple17]);
 if(!room&&!metro&&!ride){
  if(crossing17()&&!walk17)buttons.push(['Request crossing',request17]);
  const stops=[['Pune Junction','area-pune'],['Swargate depot','area-swargate'],['Phoenix Marketcity','mall'],['Pune Airport','airport'],['Shaniwar Wada','wada'],['Dagdusheth Ganpati','temple'],['Clinic','area-ruby'],['Municipal office','area-pmc'],['Police desk','area-civil'],['Flower vendor',closest17(fronts.filter(p=>p.idx===6))?.id],['Vehicle workshop',closest17(bays.filter(p=>p.kind==='fuel'))?.id]];
  buttons.unshift(['Explore Pune',()=>workPanel('Explore Pune','Select a destination for directions. Use the entrance when you arrive.',stops.filter(([n,id])=>get(id)).map(([n,id])=>[n+' · '+Math.round(dist(player,get(id)))+' m',()=>guide17(get(id))]))]);
  if(vehicle)buttons.unshift(['Parking & service',vehicle17]);
  else{
   buttons.unshift(['Book an auto',auto17],['Bus routes',busGuide],['Talk or help',()=>{let o=contact17();if(o)return talk17(o);let p=closest17([...strays,...people.filter(p=>p.live)]);if(p)setPoint({x:p.x,z:p.z,kind:'visit',name:p.animal?'Street animal':'Pedestrian',action:'Approach and tap Talk or Care'})}]);
   if(c.errand)buttons.unshift(['Continue local request',()=>guide17(get(c.errand))]);
   if(dist(player,closest17(bays))<14)buttons.unshift(['Vehicle showroom',showroom17]);
   if(c.parking>=0&&parked[c.parking])buttons.unshift(['Find my vehicle',()=>setPoint({...parked[c.parking],name:'My parked vehicle',action:'Enter vehicle',kind:'vehicle'})])
  }
 }
 if(life.goods.length)buttons.push(['Use purchases',items17]);
 if(c.photos.length)buttons.push(['Fort journal · '+c.photos.length+'/3',()=>workPanel('Fort journal',c.photos.join('  •  '),[['Back',city17]])]);
 workPanel('Pune · City guide','Metro card · '+c.rides+' rides   /   ₹'+money+'\n'+(c.parcel?'Tagged suitcase → Airport baggage desk':c.errand?'Request → '+get(c.errand)?.name:'Find places, book rides or help a neighbour.'),buttons)
}
function contact17(){
 if(room||vehicle||ride||metro||duel||life.meal)return;
 const a=closest17(strays);if(a&&dist(a,player)<4.8)return a;
 let p=closest17(people.filter(o=>o.live&&!o.fall&&!o.fighting));if(p&&dist(p,player)<3.6)return p
}
function talk17(o){
 const c=life.city;
 if(o.animal){
  let fed=c.pet.includes(o.id);
  return workPanel(o.cat?'Street cat':'Street dog',fed?'Fed and resting.':'A local vendor has animal food and a water bowl.',[
   ...(!fed?[['Feed & offer water · ₹10',()=>{if(money<10)return toast('Need ₹10');money-=10;rep++;o.rest=12;c.pet.push(o.id);toast('Fed · +1 reputation')}]]:[]),
   ['Check for injury',()=>{if(o.id%3!==0)return toast('Healthy · No help needed');if(c.pet.includes('help'+o.id))return toast('Rescue team already called');c.pet.push('help'+o.id);o.rest=30;rep+=2;toast('Rescue volunteer notified · +2 reputation')}]
  ])
 }
 const profiles=[['Asha','mandaiMarket','Can you check today’s vegetables at Mandai?','मंडईत आजची भाजी बघून याल का?','मंडी में आज की सब्ज़ी देखेंगे?'],['Kabir','fc','Could you collect a book on FC Road?','एफसी रोडवरून पुस्तक आणाल का?','एफसी रोड से किताब लाएँगे?'],['Meera','area-pune','Please check the departures at Pune Junction.','पुणे स्टेशनवर गाड्यांची वेळ बघाल का?','पुणे स्टेशन पर ट्रेन का समय देखेंगे?']];
 const profile=profiles[o.id%3],lang=c.lang;
 workPanel(profile[0],['Hello! ','नमस्कार! ','नमस्ते! '][lang]+profile[2+lang],[
  [['Nearest bus','जवळचा बस थांबा','नज़दीकी बस'][lang],()=>setPoint(nearestBus())],
  [['Nearest Metro','जवळची मेट्रो','नज़दीकी मेट्रो'][lang],()=>setPoint(closest17(places.filter(p=>p.kind==='metro')))],
  [c.errand?'Continue request':['I can help · ₹65','मी मदत करतो · ₹65','मैं मदद करूँगा · ₹65'][lang],()=>{c.errand=c.errand||profile[1];setPoint(get(c.errand))}]
 ])
}
function venue17(p){
 if(['area-garware','area-anand'].includes(p.id)){campus183(p);return true}
 const c=life.city;
 if(p.id==='waterworks'&&c.complaint&&!vehicle){workPanel('Waterworks','Inspect the leak and notify the crew.',[['Confirm repair · ₹90',()=>{c.complaint=false;civicAction();money+=90;earned+=90;rep+=2;toast('Complaint resolved')}]]);return true}
 if(c.errand===p.id&&!vehicle){
  workPanel('Local request',p.name+' · '+({'fc':'Collect the reserved book','mandaiMarket':'Confirm vegetable availability','area-pune':'Check the local train departure board'})[p.id],[['Confirm & message neighbour · +₹65',()=>{c.errand='';money+=65;earned+=65;rep+=2;waypoint=null;toast('Request complete · +₹65')}],['Later',()=>{}]]);return true
 }
 if(['area-pune','area-swargate'].includes(p.id)){enterHub17(p,p.id==='area-pune'?'rail':'depot');return true}
 if(['area-ruby','area-vanaz','area-pmc','area-civil','area-pcmc'].includes(p.id)){
  if(vehicle){toast('Park first');return true}
  civic17(p);return true
 }
 if(p.kind==='shop'&&p.idx!=null&&(time%1440<480||time%1440>=1300)){
  workPanel(p.name,'Open 08:00–21:40 · Local shop hours',[['Wait until 08:00',()=>{time=Math.ceil((time-480)/1440)*1440+480;enterBusiness(p)}]]);return true
 }
 if(bays.includes(p)){
  if(!vehicle)showroom17();
  else workPanel(p.name,'Choose a service.',[[p.kind==='fuel'?'Fuel or charge':'Wash vehicle',()=>vehicle.electric&&p.kind==='fuel'?charge17():serviceMenu(p)],['Repair & parking',vehicle17]]);
  return true
 }
 return false
}
function civic17(p){
 const c=life.city;
 if(['area-ruby','area-vanaz'].includes(p.id))return workPanel(p.name,'Walk-in clinic · Energy '+Math.round(energy)+'%',[['Consultation & recovery · ₹40',()=>{if(money<40)return toast('Need ₹40');money-=40;energy=100;life.water=100;time+=15;toast('Recovered · Energy 100%')}],['Free drinking water',()=>life.water=100]]);
 if(p.id==='area-civil')return workPanel('Police desk · District Court','Lost property register · '+(c.stolen?'Report filed':'Open'),[
  ['File lost wallet report',()=>{c.stolen='filed';setPoint(get('area-pune'));toast('Report P17 · Check the station luggage desk')}],
  ...(c.stolen==='found'?[['Identify wallet · +₹80',()=>{c.stolen='';money+=80;rep+=2;toast('Case closed')}]]:[]),
  ...(role==='police'?[['Start duty',openJobs]]:[])
 ]);
 workPanel(p.name,'Civic service desk · '+(c.complaint?'Waterworks inspection pending':'New complaints'),[
  ['Report a leaking pipe',()=>{c.complaint=true;setPoint(get('waterworks'))}],
  ...(role==='municipal'?[['Footpath inspections',openJobs]]:[])
 ])
}
function items17(){
 const c=life.city;
 workPanel('Purchased items','Wear clothing, use sports gear, read a guide or bring flowers to the temple.',[
  ...new Set(life.goods)].map(n=>[n,()=>{
   if(/shirt|sari|jacket|kurta|stole|jeans|scarf/i.test(n)){c.shirt=/coral/i.test(n)?'cf583d':/indigo/i.test(n)?'42428a':['208d81','e4ad53','9e4760','6379a4'][n.length%4];return toast('Outfit changed · Visible as Citizen')}
   if(/shoes|trainers/i.test(n)){c.shoes=!c.shoes;return toast(c.shoes?'Trainers on · +10% speed':'Trainers off')}
   if(/garland|roses|flowers/i.test(n))return guide17(get('temple'));
   if(/cricket|football/i.test(n))return arcade(0,performance.now());
   if(/guide|walks|time|trails/i.test(n))return guide17(get('wada'));
   if(/fruit|vegetables/i.test(n)){life.goods.splice(life.goods.indexOf(n),1);life.hunger=Math.min(100,life.hunger+26);return toast('Snack · +26 fullness')}
   workPanel(n,'Keep this item or resell it to a local trader.',[['Sell for ₹10',()=>{life.goods.splice(life.goods.indexOf(n),1);money+=10}]])
  }]))
}
function charge17(){
 const v=tank(vehicle);let price=Math.ceil((v.capacity-v.fuel)*5);
 workPanel('EV charging',Math.floor(100*v.fuel/v.capacity)+'% battery',[['Charge · ₹'+price,()=>{if(money<price)return toast('Insufficient funds');money-=price;v.fuel=v.capacity;time+=15;toast('Battery full')} ]])
}
function vehicle17(){
 if(!vehicle)return;
 const v=vehicle,fee=Math.ceil((v.damage||0)*(v.insured?65:180)),near=dist(closest17(bays),player)<14;
 const a=[['Park here & mark location',()=>{if(Math.abs(player.speed)>2)return toast('Stop first');leaveVehicle();if(!vehicle){life.city.parking=parked.indexOf(v);toast('Parking saved in City guide')}}]];
 if(ownsCar(v))a.push([citizenLife().parkingDrill?'Resume parking challenge':'Precision parking · ₹65 daily',startParking]);
 if(citizenLife().parkingDrill)a.push(['Cancel parking challenge',()=>{citizenLife().parkingDrill=0;setPoint(null)}]);
 if(near&&v.type!=='jcb'){
  a.push(['Routine service · ₹40',()=>pay18(40,()=>{v.serviceAt=v.odometer||0;time+=20;toast('Next service in 6 km')})]);
  if(fee)a.push(['Repair · ₹'+fee,()=>{if(money<fee)return toast('Insufficient funds');v.damage=v.damageEnd=0;v.serviceAt=v.odometer||0;money-=fee;time+=10;toast('Vehicle repaired')}]);
  if(v.type!=='auto')for(let [n,color] of [['Saffron','ec873c'],['Teal','137477'],['Blue','364c97']])a.push([n+' paint · ₹50',()=>{if(money<50)return toast('Need ₹50');v.c=color;money-=50;toast('Paint applied')}]);
  if(v.electric)a.push(['Charge battery',charge17])
 }else a.push(['Nearest workshop',()=>setPoint(closest17(bays))]);
 workPanel('Parking & service','Condition '+Math.round(100*(1-(v.damage||0)))+'% · Repairs and paint at fuel or wash yards.',a)
}
function showroom17(){
 const bay=closest17(bays);
 workPanel('Pune Motors','New vehicle · Includes a full tank or battery. Parked vehicles stay in your save.',[['Electric scooter',350,'scooter'],['Auto',650,'auto'],['Motorcycle',450,'scooter','motorcycle'],['Hatchback',800,'car','hatchback'],['Sedan',950,'car','sedan'],['Jeep',1200,'car','jeep'],['SUV',1500,'car','suv'],['Luxury saloon',2600,'car','luxury']].map(([name,cost,type,variant])=>[name+' · ₹'+cost,()=>{
  if(money<cost)return toast('Earn ₹'+(cost-money)+' more');
  if(vehicle||dist(bay,player)>15)return toast('Visit the workshop on foot');
  let v={type,variant,x:bay.x,z:bay.z,a:bay.a,c:variant==='luxury'?'202737':variant==='jeep'?'526448':'257e83',electric:type==='scooter'&&!variant};
  if(contact(hull(v),v)||hitsCrowd(hull(v)))return toast('Bay occupied · Use another bay');
  registerCar(v,cost);tank(v);v.fuel=v.capacity;v.dirt=0;parked.push(v);placeBody(v);money-=cost;life.city.parking=parked.length-1;life.city.garage.push(parked.length-1);vehicle=v;Object.assign(player,{x:v.x,z:v.z,a:v.a,speed:0});waypoint=null;log18(name+' · '+v.plate+' −₹'+cost);v16.store();toast(name+' · '+v.plate)
 }]).concat([['Buy with instalments',carFinance]]))
}
function photo17(){
 const c=life.city,spots=['Dilli Darwaza','Hazari Karanje','Nagarkhana gallery'];
 const here=room.area;
 workPanel('Fort journal · '+c.photos.length+'/3','Visit each viewpoint and take a souvenir picture.\n'+spots.map(n=>(c.photos.includes(n)?'✓ ':'○ ')+n).join('\n'),[
  ['Photograph · '+here,()=>{
   const out=document.createElement('canvas');
   render(.001);
   let src=window.v14?.renderer.domElement;
   if(!src||src.style.display==='none')src=canvas;
   out.width=src.width;out.height=src.height;
   const ctx=out.getContext('2d');ctx.drawImage(src,0,0);
   ctx.fillStyle='#0b1c2ae8';ctx.fillRect(0,out.height-46,out.width,46);ctx.fillStyle='#ffe3a5';ctx.font='bold 17px system-ui';ctx.fillText('PUNE  /  Shaniwar Wada   ·   '+here,14,out.height-17);
   let a=document.createElement('a');a.download='Pune-'+here.replaceAll(' ','-')+'.jpg';a.href=out.toDataURL('image/jpeg',.91);a.click();
   if(spots.includes(here)&&!c.photos.includes(here)){c.photos.push(here);rep+=2;if(c.photos.length===3){money+=150;earned+=150;return toast('Fort journal complete · +₹150')}}
   toast('Photo taken · '+c.photos.length+'/3')
  }],['Resume walk',()=>{}]
 ])
}
function temple17(){
 let i=life.goods.findIndex(n=>/garland|roses|flowers/i.test(n)),c=life.city;
 workPanel('Dagdusheth · Visitor desk','Footwear token '+sim18().shoes183+' · Collect shoes at the rack after darshan.\n'+(room.offered?'Darshan complete':'Walk along the carpet to the brass rail for free darshan.'),[
  ...(room.area==='Sanctum'&&!room.offered?[['Free darshan',()=>{room.focus='idol';room.offered=true;room.flowersAt=life.clock}]]:[]),
  ...(i>=0&&room.area==='Sanctum'&&!room.offered?[['Offer '+life.goods[i],()=>{life.goods.splice(i,1);room.focus='idol';room.offered=true;room.flowersAt=life.clock}]]:[]),
  ...(room.offered&&!c.prasad?[['Collect prasad',()=>{if(life.bag.length>=8)return toast('Make room in your bag');c.prasad=true;life.bag.push('sweet');toast('Prasad placed in your bag')}]]:[]),
  ['Join aarti · 07:00 or 19:00',()=>{let m=time%1440;time+=(m<=420?420:m<=1140?1140:1860)-m;room.aarti=14;room.bell=3;cityAudio.bell14();toast('Aarti · '+clock17(time))}],
  ['Follow the queue',()=>{if(room.area==='Sanctum')return toast('You are at the rail');player.x=0;player.z=4.7;player.a=0;room.queued=true;toast('Follow the central aisle')}]
 ])
}
function table17(){
 const r=room;
 if(r.preparing)return toast('Your meal is being prepared');
 if(r.served)return workPanel('Table 2','Your order has arrived.',[['Eat now',()=>{r.served=false;life.meal={item:r.dish,t:0,bite:0,amount:1}}],['Pack meal',()=>{if(life.bag.length===8)return toast('Bag full');life.bag.push(r.dish);r.served=false}]]);
 let menu=r.menu||(r.id==='garden'?['vada','chai']:r.id==='burger'?['burger','lime']:['misal','sandwich','coffee']);
 workPanel('Table service · '+r.name,'Order at your table. The waiter brings your food after payment.',menu.map(id=>[foodList[id][0]+' · ₹'+foodList[id][1],()=>checkout(r.name,foodList[id][0],foodList[id][1],()=>{
  Object.assign(player,{x:5.25,z:2.22,a:0,speed:0});r.dish=id;r.preparing=4;r.table=true;toast('Table 2 · Preparing your order')
 })]))
}
function arcade17(){
 workPanel('Arcade','Choose a game.',[['Fast hands',()=>arcade(0,performance.now())],['Bowling · 3 frames',()=>bowl17(1,0)]])
}
function bowl17(frame,score){
 let aim=-1;
 workPanel('Bowling · Frame '+frame+'/3','Release near the centre · Score '+score,[['Roll',()=>{
  let pins=Math.max(0,10-Math.floor(Math.abs(aim)*11));score+=pins;
  if(frame<3)return workPanel(pins===10?'Strike!':pins+' pins','Total '+score,[['Next frame',()=>bowl17(frame+1,score)]]);
  if(score>=22)rep+=3;toast('Bowling · '+score+'/30'+(score>=22?' · +3 reputation':''))
 }]]);
 let bar=document.createElement('div');bar.id='bowl17';bar.innerHTML='<i></i>';$('workText').append(bar);
 let t=performance.now();
 function tick(n){if(!bar.isConnected||$('workDialog').classList.contains('hidden'))return;aim=Math.sin((n-t)*.0042-1.57);bar.firstChild.style.left=(50+aim*47)+'%';requestAnimationFrame(tick)}
 requestAnimationFrame(tick)
}
// Request a short crossing window at a marked zebra, with an all-red clearance interval.
const zebras17=[];
let walk17=null;
function crossing17(){
 if(room||vehicle||metro||ride||life.sitting)return;
 let z=closest17(zebras17);return z&&dist(player,z)<z.width/2+3?z:null
}
function request17(){
 let p=crossing17();if(!p)return;
 walk17={...p,start:life.clock};
 toast('Crossing requested · Wait for traffic to clear')
}
function stop17(o){
 const z=walk17;if(!z||!o||Math.abs(o.x-z.x)>27||Math.abs(o.z-z.z)>27)return Infinity;
 const dx=z.x-o.x,dz=z.z-o.z;
 if(Math.abs(dx*Math.cos(o.a)-dz*Math.sin(o.a))>z.width*.55+1)return Infinity;
 let d=-dx*Math.sin(o.a)-dz*Math.cos(o.a);
 return d>2?Math.max(0,d-(o.type==='bus'?7:4.8)):Infinity
}
function mark17(){
 let z=walk17;if(!z)return;
 if(vehicle||room||metro||ride||life.clock-z.start>10){walk17=null;return}
 let ready=life.clock-z.start>2&&![...traffic,...parked].some(t=>{let o=t.pose||t;return Math.abs((o.x-z.x)*z.dx+(o.z-z.z)*z.dz)<(t.type==='bus'?5:2.6)&&Math.abs((o.x-z.x)*z.dz-(o.z-z.z)*z.dx)<z.width/2+.1});
 for(let i=-1;i<=1;i+=2)junction(z.x+z.dz*z.width*.46*i,z.z-z.dx*z.width*.46*i,.63,.12,ready?'54e5b2':'ffac44');
 if(ready&&!z.signal){toast('Crossing clear · Look both ways');z.signal=true}
}
