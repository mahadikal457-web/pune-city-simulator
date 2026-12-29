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
 toastTimer=0;$('toast').style.opacity=0;if(place.id==='fc'&&sim18().active===0)return advance18();
}
function homeMenu18(guide=false){
 const s=sim18(),i=guide?-1:room.units.indexOf(hallNear());room.pin=null;
 if(i===0)lesson182(0);
 if(i===0)return app18('Rest','Energy '+Math.round(energy)+'% · '+clock17(time)+'\nHousing charges accrue at midnight.',[2,8].map(h=>['Sleep '+h+' hours',()=>{lesson182(0);time+=60*h;energy=Math.min(100,energy+13*h);life.hunger=Math.max(0,life.hunger-h*2);daily18();toast('Awake · '+clock17(time))}]),property18);
 if(i===1)return app18('Kitchen','Cook a meal now · Fullness '+Math.round(life.hunger)+'%', [['Poha',15,35],['Varan bhaat',25,60],['Masala chai',8,6]].map(([n,c,h])=>[n+' · ₹'+c,()=>pay18(c,()=>{time+=12;life.hunger=Math.min(100,life.hunger+h);life.water=Math.min(100,life.water+(c===8?32:5));s.food++;lesson182(2);toast(n+' · Served')})]),property18);
 if(i===2)return app18('Wardrobe','Choose a shirt or wear your purchases. Outfits show on the Citizen.',[['Teal','177c76'],['Saffron','db8d39'],['Indigo','42428a']].map(([n,c])=>[n,()=>{life.city.shirt=c;lesson182(1)}]).concat(life.goods.length?[['My purchases',items17]]:[]),property18);
 if(i===3)return garage18();
 app18('Flat 18','Walk up to furniture for actions. Choose a marker if you need directions.',[...room.units.map(u=>[u.name,()=>room.pin=u]),['Leave flat',exitClub]],property18)
}
function free18(x,z){return Math.abs(x)<5.55&&z>-5.45&&z<7.3&&!(Math.abs(x)>2.1&&z< -3.65)&&!(Math.abs(x)>4.15&&z>1.3&&z<4.7)&&!(sim18().decor.includes(1)&&z< -4.25&&Math.abs(x)<2)}
function drawHome18(){
 const s=sim18(),b=box,wood='87543c',cream='f8e7ca',teal='226565';
 for(let i=0;i<28;i++)b(0,-.1,-5.75+i*.5,12,.1,.494,i%2?'c89563':'d4a070');
 b(0,0,-6.1,12,4.4,.2,cream);b(0,0,8,12,4.4,.2,'d7b48b');b(0,4.4,1,12,.2,14,cream);
 for(let x of [-6,6]){b(x,0,1,.18,4.4,14,cream);b(x*.98,0,1,.12,.22,14,wood)}
 b(0,0,7.85,1.8,3,.1,wood);b(0,1.2,-5.96,4,2.55,.1,teal);b(0,1.34,-5.87,3.74,2.25,.1,time%1440>1150||time%1440<360?'334366':'82cbea');
 for(let i=-5;i<=5;i++)b(i*.32,1.35,-5.78,.29,.3+Math.sin(i*5)*.28+.45,.1,'57838e');
 for(let x of [-1.45,0,1.45])b(x,1.28,-5.64,.06,2.4,.12,cream);
 b(-3.9,0,-4.75,3,.46,2.4,wood);b(-3.9,.46,-4.75,2.95,.32,2.38,cream);b(-3.9,.78,-4.4,3,.09,1.62,teal);
 for(let x of [-4.6,-3.2])b(x,.78,-5.53,1.22,.21,.56,'fff4df');
 for(let i=0;i<3;i++){let x=2.8+i*1.11;b(x,0,-5.12,1.08,1.1,1.55,teal);b(x,2.15,-5.55,1.08,1,.8,wood);b(x,.84,-4.32,.52,.06,.06,cream)}
 b(3.9,1.1,-5.12,3.4,.12,1.6,cream);b(3,1.22,-5,.97,.06,.82,'273938');b(3,1.28,-5,.6,.37,.6,'a8adb2');
 for(let z of [2.25,3.6]){b(-5.25,0,z,1.18,3,1.32,wood);b(-4.63,1.28,z,.09,.48,.07,'eeb659')}
 b(5,.01,3,1.25,1.05,2.4,wood);b(5,1.06,3,.15,1.08,1.76,'1c3443');b(4.9,1.13,3,.07,.91,1.55,'65b9b2');
 if(s.decor.includes(0)){b(0,.01,1,4,.02,5,'a54835');b(0,.04,1,3.65,.02,4.65,'f3bf72');b(0,.07,1,3.44,.02,4.41,'ac4c35')}
 if(s.decor.includes(1)){b(0,0,-5,3,.54,1.25,teal);b(0,.54,-5.51,3,.75,.24,teal);for(let x of [-1.32,1.32])b(x,.54,-5,.32,.38,1.25,'338887')}
 if(s.decor.includes(2))for(let x of [-5.5,5.5]){b(x,0,6,.55,.69,.55,'b75534');for(let i=-1;i<=1;i++)b(x+i*.22,.69,6,.24,1.26-Math.abs(i)*.5,.24,'46975d')}
 if(room.pin){let {x,z}=room.pin;junction(x,z,1,.12,'22babc');pyramid(x,2.4,z,.5,-.5,.5,'23edd2')}
 person(player.x,player.z,player.a,'345268',Math.abs(player.speed)>.1?1:0,true,0)
}
