const furnishings18=['Woven rug','Reading sofa','Balcony plants'];
function property18(){
 const s=sim18(),inside=room?.hub==='home';
 app18(inside?room.name:'FC Road · Flat 18',(s.flat?'Owned · ₹12 daily maintenance':'Rented · ₹35 daily')+' · Due ₹'+s.rent+'\n'+(inside?'Walk up to furniture for actions. Markers are optional.':'Entrance within 15 m of the FC Road marker.'),[
 ...(level182()>=6&&!inside?[['Kalyani Nagar · Garden flat',second182]]:[]),...(inside?[['Room guide',()=>homeMenu18(true)],['Step outside',exitClub]]:[['Go home',()=>{if(!street18())return;if(dist(player,get('fc'))>15)return setPoint(get('fc'));enterHome18()}]]),
 ['Bank · Pay dues',bank18],...(!s.flat?[['Buy flat · ₹1,500',()=>{if(s.rent)return toast('Settle outstanding rent first');pay18(1500,()=>{s.flat=true;log18('Flat purchased');property18()})}]]:[]),
 ...furnishings18.flatMap((n,i)=>s.decor.includes(i)?[]:[[n+' · ₹'+[80,180,60][i],()=>pay18([80,180,60][i],()=>{s.decor.push(i);property18()})]])])
}
function enterHome18(place=get('fc')){
 if(vehicle||life.meal||life.sitting||life.height||room||metro||ride)return toast('Stand on foot before entering');
 if(!place.id)place=get('fc');enterHub17({...place,name:place.id==='fc'?'Flat 18':'Garden flat',district:place.name},'home');
 Object.assign(player,{z:3.85,x:0,a:0});
 room.units=[{x:-3,z:-2.8,name:'Bed'},{x:3,z:-2.8,name:'Kitchen'},{x:-3,z:3,name:'Wardrobe'},{x:3,z:3,name:'Garage directory'}];
 toastTimer=0;$('toast').style.opacity=0;flat184();
}
function homeMenu18(guide=false){
 const s=sim18(),i=guide?-1:room.units.indexOf(hallNear());room.pin=null;
 if(i===0){lesson182(0);if(room.id==='fc'){s.bed184=true;flat184()}}
 if(i===0)return app18('Rest','Energy '+Math.round(energy)+'% · '+clock17(time)+'\nHousing charges accrue at midnight.',[2,8].map(h=>['Sleep '+h+' hours',()=>{lesson182(0);time+=60*h;energy=Math.min(100,energy+13*h);life.hunger=Math.max(0,life.hunger-h*2);daily18();toast('Awake · '+clock17(time))}]),property18);
 if(i===1)return app18('Kitchen','Cook a meal now · Fullness '+Math.round(life.hunger)+'%', [['Poha',15,35],['Varan bhaat',25,60],['Masala chai',8,6]].map(([n,c,h])=>[n+' · ₹'+c,()=>pay18(c,()=>{time+=12;life.hunger=Math.min(100,life.hunger+h);life.water=Math.min(100,life.water+(c===8?32:5));s.food++;lesson182(2);if(s.active===1&&room.id==='fc')return advance18();toast(n+' · Served')})]),property18);
 if(i===2)return app18('Wardrobe','Choose a shirt or wear your purchases. Outfits show on the Citizen.',[['Teal','177c76'],['Saffron','db8d39'],['Indigo','42428a']].map(([n,c])=>[n,()=>{life.city.shirt=c;lesson182(1);if(s.active===0&&room.id==='fc'){if(s.bed184)return advance18();flat184()}}]).concat(life.goods.length?[['My purchases',items17]]:[]),property18);
 if(i===3)return garage18();
 app18('Flat 18','Walk up to furniture for actions. Choose a marker if you need directions.',[...room.units.map(u=>[u.name,()=>room.pin=u]),['Leave flat',exitClub]],property18)
}
function free18(x,z){return Math.abs(x)<5.55&&z>-5.45&&z<7.3&&!(Math.abs(x)>2.1&&z< -3.65)&&!(Math.abs(x)>4.15&&z>1.3&&z<4.7)&&!(sim18().decor.includes(1)&&z< -4.25&&Math.abs(x)<2)}
