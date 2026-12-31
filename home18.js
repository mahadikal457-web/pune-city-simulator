const furnishings18=['Woven rug','Reading sofa','Balcony plants'];
function property18(){
 const s=sim18(),inside=room?.hub==='home';
 app18(inside?room.name:'FC Road · Flat 18',(s.flat?'Owned · ₹12 daily maintenance':'Rented · ₹35 daily')+' · Due ₹'+s.rent+'\n'+(inside?'Walk up to furniture for actions. Markers are optional.':'Entrance within 15 m of the FC Road marker.'),[
 ...(level182()>=6&&!inside?[['Kalyani Nagar · Garden flat',second182]]:[]),...(inside?[['Room guide',()=>homeMenu18(true)],['Step outside',exitClub]]:[['Go home',()=>{if(!street18())return;if(dist(player,get('fc'))>15)return setPoint(get('fc'));enterHome18()}]]),
 ['Household & upgrades',houseDesk],['Bank · Pay dues',bank18],...(!s.flat?[['Buy flat · ₹1,500',()=>{if(s.rent)return toast('Settle outstanding rent first');pay18(1500,()=>{s.flat=true;log18('Flat purchased');property18()})}]]:[]),
 ...furnishings18.flatMap((n,i)=>s.decor.includes(i)?[]:[[n+' · ₹'+[80,180,60][i],()=>pay18([80,180,60][i],()=>{s.decor.push(i);property18()})]])])
}
function enterHome18(place=get('fc')){
 if(vehicle||life.meal||life.sitting||life.height||room||metro||ride)return toast('Stand on foot before entering');
 if(!place.id)place=get('fc');enterHub17({...place,name:place.id==='fc'?'Flat 18':'Garden flat',district:place.name},'home');
 Object.assign(player,{z:3.85,x:0,a:0});
 room.units=[{x:-3,z:-2.8,name:'Bed'},{x:3,z:-2.8,name:'Kitchen'},{x:-3,z:3,name:'Wardrobe'},{x:3,z:3,name:'Writing desk'},{x:0,z:-3.92,name:'Window seat'},{x:-4,z:5.97,name:'Wash basin'}];
 toastTimer=0;$('toast').style.opacity=0;flat184();
}
function homeMenu18(guide=false){
 const s=sim18(),i=guide?-1:room.units.indexOf(hallNear());room.pin=null;
 if(room.id==='fc'&&followingStory()&&i===s.venture.step&&i>=0&&i<=1)return i===0?findTin():cookTin();
 if(i===0){lesson182(0);if(room.id==='fc'){s.bed184=true;flat184()}}
 if(i===0)return app18('Rest','Energy '+Math.round(energy)+'% · '+clock17(time)+'\nHousing charges accrue at midnight.',[2,8].map(h=>['Sleep '+h+' hours',()=>{lesson182(0);time+=60*h;energy=Math.min(100,energy+13*h);life.hunger=Math.max(0,life.hunger-h*2);daily18();toast('Awake · '+clock17(time))}]),property18);
 if(i===4&&s.round.supper)return dinnerStory();
 if(i===1)return app18('Kitchen','Cook a meal now · Fullness '+Math.round(life.hunger)+'%', [['Poha',15,35],['Varan bhaat',25,60],['Masala chai',8,6]].map(([n,c,h])=>[n+' · ₹'+c,()=>pay18(c,()=>{time+=12;life.hunger=Math.min(100,life.hunger+h);life.water=Math.min(100,life.water+(c===8?32:5));s.food++;lesson182(2);if(s.active===1&&room.id==='fc')return advance18();toast(n+' · Served')})]).concat(s.round.helped&&!s.round.promise?[[s.round.supper?'Join Meera by the window':'Cook for Meera',cookForTwo]]:[],[['Breakfast round · Cook and deliver',breakfastDesk],['Paid shift · Catering',()=>deskWork(13)]],s.cityLife.pantry?[['Pantry meal · '+s.cityLife.pantry+' left',()=>{s.cityLife.pantry--;s.food++;life.hunger=Math.min(100,life.hunger+(s.cityLife.home&8?70:45));if(s.active===1&&room.id==='fc')advance18();else toast('Lunch served')}]]:[],s.cityLife.home&2?[['Brew coffee · ₹5',()=>pay18(5,()=>{energy=Math.min(100,energy+18);time+=8})]]:[]),property18);
 if(i===2)return app18('Wardrobe','Choose a shirt or wear your purchases. Outfits show on the Citizen.',[['Teal','177c76'],['Saffron','db8d39'],['Indigo','42428a']].map(([n,c])=>[n,()=>{life.city.shirt=c;lesson182(1);if(s.active===0&&room.id==='fc'){if(s.bed184)return advance18();flat184()}}]).concat([['Full wardrobe & appearance',wardrobeDesk]],life.goods.length?[['My purchases',items17]]:[]),property18);
 if(i===3)return app18('Writing desk','FC Road  /  '+clock17(time)+'\nYour laptop, bank passbook and the keys bowl.',[['Continue story',continue184],['Paid shift · Accounts',()=>deskWork(12)],['My life & skills',lifeDesk],['Household',houseDesk],['Job applications & payslips',careerDesk],['Vehicle keys',garage18],['Banking',bank18],['Messages',inboxPune]],null);
 if(i===4)return windowSeat();
 if(i===5)return app18('Freshen up','Water splashes against the blue tiles. Five minutes before you leave?',[[s.venture.fresh===s.day+1?'Already fresh today':'Wash up · +8 energy',()=>{if(s.venture.fresh!==s.day+1){time+=5;energy=Math.min(100,energy+8);s.venture.fresh=s.day+1;toast('Ready for the day')}}]],null);
 app18('Flat 18','Walk up to furniture for actions. Choose a marker if you need directions.',[...room.units.map(u=>[u.name,()=>room.pin=u]),['Leave flat',exitClub]],property18)
}
function free18(x,z){return Math.abs(x)<5.55&&z>-5.45&&z<7.3&&!(Math.abs(x)>2.1&&z< -3.65)&&!(Math.abs(x)>4.15&&z>1.3&&z<4.7)&&!(x< -4.75&&z>5.32)&&!(sim18().decor.includes(1)&&z< -4.25&&Math.abs(x)<2)}

// Same latches can be slid on a phone, clicked, or operated with a keyboard.
function sealTin(){
 const pieces=['left','right'],latched=new Set();
 let knocks=0;
 app18('The two taps','Slide each brass catch up to the lid or use the buttons. Sagar’s note ends with two little dots.',[
  ['Left catch ↑',()=>lock('left')],['Right catch ↑',()=>lock('right')],['Tap the lid',knock]
 ],null);
 const tray=document.createElement('div');
 tray.className='lunchArt';
 tray.innerHTML='<svg viewBox="0 0 330 144" aria-hidden="true"><defs><linearGradient id="steel"><stop stop-color="#608487"/><stop offset=".22" stop-color="#e3efed"/><stop offset=".68" stop-color="#9ebabc"/><stop offset=".88" stop-color="#fff"/><stop offset="1" stop-color="#658892"/></linearGradient></defs><ellipse cx="165" cy="126" rx="100" ry="11" fill="#071922" opacity=".45"/><path d="M133 31V18Q164 0 197 18V31" fill="none" stroke="#aac4c6" stroke-width="7"/><rect x="86" y="32" width="158" height="90" rx="19" fill="url(#steel)"/><path d="M87 78Q165 88 243 78" stroke="#35595b" stroke-width="5" fill="none"/><rect x="79" y="25" width="172" height="22" rx="10" fill="url(#steel)" stroke="#557b80" stroke-width="3"/><path d="M90 104V40M240 104V40" fill="none" stroke="#324e52" stroke-width="7"/><text x="165" y="73" fill="#29474b" text-anchor="middle" font-weight="900" font-size="24">18</text><g fill="#ffc465" font-size="24"><text x="44" y="64">↑</text><text x="268" y="64">↑</text></g></svg>';
 const row=$('workActions'),status=document.createElement('div');
 status.setAttribute('aria-live','polite');status.textContent='0 / 2 catches fastened';
 $('workText').append(tray,status);
 for(const side of pieces){
  const catchTab=document.createElement('div');catchTab.className='latch '+side;tray.append(catchTab);
  let y;
  catchTab.onpointerdown=e=>{if(latched.has(side))return;y=e.clientY;catchTab.setPointerCapture(e.pointerId)};
  catchTab.onpointermove=e=>{if(y!=null)catchTab.style.top=clamp(68+(e.clientY-y)*100/tray.clientHeight,26,68)+'%'};
  catchTab.onpointercancel=()=>{y=null;catchTab.style.top='68%'};
  catchTab.onpointerup=e=>{if(y==null)return;let d=y-e.clientY;y=null;if(d>tray.clientHeight*.22||Math.abs(d)<5)lock(side);else catchTab.style.top='68%'}
 }
 const lid=document.createElement('div');lid.className='tinLid';lid.onclick=knock;tray.append(lid);
 function lock(side){
  $('workDialog').classList.remove('hidden');
  latched.add(side);tray.querySelector('.'+side).style.top='26%';
  const btn=row.children[pieces.indexOf(side)];btn.disabled=true;btn.textContent='✓ Fastened';
  status.textContent=latched.size===2?'Tap the lid twice to check the seal.':'One catch left'
 }
 function knock(){
  $('workDialog').classList.remove('hidden');
  if(latched.size<2){status.textContent='The lid rattles. Secure both catches first.';return}
  tray.animate?.([{transform:'translateY(3px)'},{transform:'translateY(0)'}],180);
  if(!knocks++){status.textContent='One for him…';return}
  if(venture().step!==1)return;
  time+=15;sim18().food++;life.hunger=Math.min(100,life.hunger+12);chapter(2,'Packed two portions');journal()
 }
}

const outfitSets=[
 ['Everyday','1d7376',1,1],['Office','e3edec',2,2],['College','e79a33',3,3],
 ['Evening','843957',4,4],['Sunday','fbebbe',5,2],['Monsoon','dd563a',1,5]
];
const fabricPants=['','304965','273036','947151','262432','ebe2c9'],fabricShoes=['','292b30','553022','f5e7d5','6d2335','246066'];
const styleItems=[
 ['Skin tone','skin',['Natural','Wheat','Ochre','Walnut','Copper','Umber']],
 ['Hair colour','hair',['Natural','Black','Brown','Auburn','Silver']],
 ['Haircut','cut',['Natural','Short','Curls','Knot']],
 ['Shirt','style',outfitSets.map(a=>a[0])],
 ['Trousers','pants',['Original','Denim','Slate','Khaki','Black','Ivory']],
 ['Shoes','shoe',['Original','Charcoal','Brown','Cream','Wine','Teal']],
 ['Glasses','shades',['None','Sunglasses']],
 ['Watch','watch',['None','Brass']],
 ['Headwear','hat',['None','Navy cap','Saffron cap','Green cap']],
 ['Facial hair','beard',['Clean','Stubble','Full']]
];
function wardrobeDesk(){
 let c=citizenLife();
 const apply=()=>{lesson182(1);v16.store();if(sim18().active===0&&room?.id==='fc'&&sim18().bed184)advance18();else toast('Look saved')};
 app18('My wardrobe','Mix individual pieces or start with a complete outfit. Changes follow you outdoors. Uniforms, helmets and temple rules still apply.',[
 ['Save & wear',apply],['Full outfits',()=>app18('Outfits','Shirt, trousers and shoes',outfitSets.map(([n,shirt,pants,shoe],style)=>[n,()=>{Object.assign(c,{style,pants,shoe});life.city.shirt=shirt;wardrobeDesk()}]),wardrobeDesk)],
 ...styleItems.map(([name,k,values])=>[name+' · '+values[c[k]],()=>app18(name,'Select a style.',values.map((n,i)=>[(i===c[k]?'✓ ':'')+n,()=>{c[k]=i;if(k==='style')life.city.shirt=outfitSets[i][1];if(k==='cut')life.cut=i===1;wardrobeDesk()}]),wardrobeDesk)]),
 ...(roundData()?.served?[[roundData().badge?'Remove canteen scarf':'Wear canteen scarf',()=>{const r=roundData();r.badge=r.badge?0:1;apply()}]]:[]),
 ['Look at character',()=>{if(!room&&!vehicle&&!metro){cam=Math.PI;portraitMode=true}render(.01)}]],null);
 const shirt=life.city.shirt||'19506a',skin=customSkin(c)||'b97752',hair=customHair(c)||'302621';
 let preview=document.createElement('div');preview.className='lookPreview';
 preview.innerHTML='<svg width="64" height="102" viewBox="0 0 78 126" aria-hidden="true"><path d="M26 69L22 117M51 69L55 117" stroke="#'+(fabricPants[c.pants]||'304057')+'" stroke-width="19"/><path d="M9 118H32M46 118H69" stroke="#'+(fabricShoes[c.shoe]||'223344')+'" stroke-width="10"/><path d="M12 48L8 79M66 48L70 79" stroke="#'+skin+'" stroke-width="11"/><path d="M19 77V55L4 53L9 34L29 28H49L69 34L74 53L59 55V77Z" fill="#'+shirt+'"/><circle cx="39" cy="19" r="15" fill="#'+skin+'"/><path d="M23 18Q20 -3 43 3Q56 3 55 15L36 10Z" fill="#'+hair+'"/>'+(c.shades?'<path stroke="#142633" stroke-width="5" d="M27 18H51"/>':'')+(c.hat?'<path stroke="#'+['','1e394b','da8524','387452'][c.hat]+'" stroke-width="8" d="M23 8H60"/>':'')+'</svg>';
 $('workText').prepend(preview);$('workDialog').classList.add('stylist');render(.01)
}
function customSkin(c){return ['','d5966e','b06c4e','86472c','a55937','6e3929'][c.skin]}
function customHair(c){return ['','151519','513325','763e2a','c0c5c1'][c.hair]}

// The kitchen and window seat are separate stops. The invitation survives leaving home.
function supperGuide(){
 const r=roundData(),s=sim18(),home=room?.hub==='home';
 if(!r.helped)return;
 if(r.promise){
  const counter=r.promise===1?'Spare meals funded · '+r.meals:'Journeys supported · '+r.meals;
  return app18('A place at the table',counter+'\n'+(r.promise===1?'Every completed market shift stocks two more plates at Sagar’s counter.':'Asha puts aside a bus ticket for each courier shift. Your travel allowance goes into savings.'),[
   ...(r.meals>=3&&!r.letter?[['Read the folded letter',letterHome]]:[]),
   ...(home?[['Chai with Meera · ₹8',()=>inviteTea()]]:[])],roundDesk)
 }
 const task=r.supper?'Sit with Meera by the window':'Cook for two in your kitchen';
 if(home){room.pin=room.units[r.supper?4:1];return toast(task)}
 if(room?.local)exitClub();
 leave182(()=>{
  const p=get('fc');if(!vehicle&&dist(player,p)<15){enterHome18();return supperGuide()}
  setPoint(p);app18('A place at the table','Meera has an evening off. She wants to bring you something. Meet her at Flat 18 on FC Road.\n'+task+'.',[
   ['Follow route',()=>{}],...(!vehicle?[['Book auto',()=>book182(p)]]:[])],null)
 })
}
function cookForTwo(){
 const r=roundData(),c=citizenLife();
 if(r.supper)return supperGuide();
 app18('Two steel plates','Meera: “I eat standing up in the ward. Will you sit with me for ten minutes?”',[
  ...(c.pantry>=2?[['Use two pantry portions',()=>serve(0)]]:[]),
  ['Buy ingredients · ₹32',()=>serve(32)]],null);
 function serve(cost){
  if(!cost&&c.pantry<2||r.supper)return;
  pay18(cost,()=>{
   if(!cost)c.pantry-=2;
   r.supper=1;time+=22;daily18();cityAudio.handling('tray');v16.store();supperGuide()
  })
 }
}
function dinnerStory(){
 const r=roundData();
 chat183('Meera   /   Window seat','My son packed his own lunch today. Look under the lid. That’s a bus ticket, folded into a tiny shirt. He thinks you spent your bus fare on him.',[
 ['Unfold the ticket',()=>chat183('Meera   /   Route 18',r.decision===1?'He wants you to have his first pocket money. I told him you’d never take it.':'I told him you needed that ₹35 too. He asked why the two of you couldn’t start a club.',[
 ['What do we call it?',()=>chat183('Meera   /   The spare chair','The spare chair. Sagar offered us two plates from every market order. Asha can get us a ticket for a family visiting the ward instead. We can only run one list.',[
 ['Meals · two per market shift',()=>pledge(1)],['Bus tickets · ₹20 travel allowance per delivery',()=>pledge(2)],['Decide another evening',()=>{}]],3)]],3)]],3);
 function pledge(n){
  if(!r.supper||r.promise)return;
  r.promise=n;r.supper=0;life.hunger=Math.min(100,life.hunger+48);time+=35;daily18();trustLocal(3);trustLocal(n===1?2:0);
  log18('The spare chair · '+(n===1?'Two lunches at a time':'A ride to the ward'));v16.store();
  app18('The spare chair',n===1?'Deliver two orders from Mandai. Meera will write when the third plate is served.':'Deliver three lunches. Asha will write when the third ticket is used.',[['See shift list',roundDesk]],null)
 }
}
function inviteTea(){
 const r=roundData(),s=sim18();
 if(r.tea===s.day+1)return toast('Meera has gone to her shift. Try tomorrow.');
 pay18(8,()=>{
  time+=24;daily18();r.tea=s.day+1;room.guestUntil=time+30;energy=Math.min(100,energy+12);trustLocal(3);v16.store();
  chat183('Meera   /   Masala chai',r.meals?'He found an old biscuit tin. Each time we help someone he puts a tamarind seed inside. There are '+r.meals+' in there now.':'I walked home today. I’d forgotten how the Fergusson College trees sound when the crows settle in.',[['See you tomorrow',()=>{}]],3)
 })
}
function letterHome(){
 const r=roundData();if(r.letter||r.meals<3)return;
 chat183('An envelope from Ruby Hall',r.promise===1?'We had lunch together in the visitors’ room yesterday. My mother asked who made it. I pointed to the tin and said, “Someone who saved you a seat.”':'We used your ticket to come home. My father was being discharged. Asha stopped close to the kerb so he could manage the step.',[
  ['Keep the ticket in Flat 18',()=>{if(r.letter)return;r.letter=1;rep+=4;gain182(60);log18('A folded ticket on your desk · The spare chair');v16.store();toast('Ticket framed · +4 reputation · +60 XP')}]],3)
}
