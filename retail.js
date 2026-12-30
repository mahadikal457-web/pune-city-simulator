// One entry per signed premises. The front doors, signs, map and inventory use one shop index.
const fronts=[],food12={
 3:['coffee','sandwich','pizza','ice'],4:['chai','vada','misal'],9:['sandwich','coffee','pizza'],10:['misal','chai','lime'],14:['mastani','ice','sweet'],16:['bhel','lime','juice'],17:['coffee','sandwich','ice']
};
const stock12={
 0:[['Pune through time',130],['Marathi stories',75],['Sahyadri trails',95]],
 1:[['Vinyl record',195],['Record sleeve',45]],2:[['Paithani sari',360],['Cotton stole',90]],
 5:[['Studio portrait',90],['Photo print',30]],6:[['Marigold garland',45],['Roses',70]],
 7:[['Sunglasses',110],['Reading glasses',175]],8:[['Bicycle bell',75],['Cycling gloves',110]],
 12:[['Clay vase',80],['Painted diya',30]],13:[['Cotton kurta',190],['Woven scarf',90]],
 15:[['Trainers',260],['Sandals',150]],18:[['T-shirt',160],['Jeans',275]],
 19:[['Camera strap',115],['Tripod',295]],20:[['Silver earrings',220],['Beaded bracelet',70]],
 21:[['Shirt press',25],['Wash and fold',70]],22:[['Pune city guide',100],['Fort walks',120],['Monsoon poems',65]],23:[['Embroidered pouch',75],['Handmade earrings',130]]
};
const latin12={0:'Sahyadri Books',2:'Rangoli Sarees',4:'Puneri Chaha',6:'Tulshi Flowers',10:'Moraya Misal',12:'Mati Kala',14:'Shree Sweets',16:'Vasant Bhel',18:'Navin Vastra',23:'Nakshi'};
function storefront(x,z,a,d,idx,district,w){
 const name=boards[idx],kind=food12[idx]?'restaurant':'shop',books=idx===0||idx===22;
 let {pt,B}=model(x,z,a),f=d/2;
 localFacade(B,f,w,district,idx);
 B(0,.08,f+.26,1.41,2.19,.08,'172b33');B(0,.19,f+.31,1.19,1.94,.05,soft?'47666c':[6.26,.34,.36]);
 B(.45,.84,f+.37,.046,.5,.06,'ffcd7a');B(0,.062,f+.48,1.5,.046,.64,'835237');
 B(0,2.24,f+.35,1.36,.06,.32,[2,.9,.6]);
 let p=pt(0,0,f+1.45);
 fronts.push({id:'biz-'+fronts.length,idx,district,name,short:name,kind,books,salon:idx===11,menu:food12[idx],alias:(latin12[idx]||'')+(idx===11?' haircut massage barber':''),x:p[0],z:p[2],a,action:'Enter '+name})
}
function openDoors(){
 for(let p of fronts){
  const x=p.x,z=p.z;
  outer:for(let j=0;j<=50;j++){
   let u=j?Math.ceil(j/2)*.15*(j%2?1:-1):0;
   for(let v of [0,.65,-.45,1.2,2.1,3.1]){
    let X=x+Math.cos(p.a)*u+Math.sin(p.a)*v,Z=z-Math.sin(p.a)*u+Math.cos(p.a)*v;
    if(!obstacle(X,Z,.49)&&pavementGap(X,Z)>.28){p.x=X;p.z=Z;break outer}
   }
  }
  places.push(p)
 }
}
function shopsNearby(){
 let options=fronts.filter(p=>dist(p,player)<8).sort((a,b)=>dist(player,a)-dist(player,b)).map(p=>[p.name+' · Enter',()=>enterBusiness(p)]);
 for(let [idx,title] of [[10,'Misal pav'],[22,'Bookshop'],[11,'Hair salon']]){
  let p=fronts.filter(f=>idx===22?f.books:f.idx===idx).sort((a,b)=>dist(player,a)-dist(player,b))[0];
  if(p)options.push(['Route to '+title+' · '+Math.ceil(dist(p,player))+' m',()=>setPoint(p)])
 }
 for(let k of ['fuel','wash']){
  let p=bays.filter(p=>p.kind===k).sort((a,b)=>dist(player,a)-dist(player,b))[0];
  options.push(['Route to '+p.name+' · '+Math.ceil(dist(p,player))+' m',()=>setPoint(p)])
 }
 workPanel('Shops & services','Enter a nearby shop or follow the route to a service.',options)
}
function shopStart(spawn){
 let idx={misal12:10,books12:22,salon12:11}[spawn];
 if(idx==null)return;
 let p=fronts.filter(p=>p.idx===idx).sort((a,b)=>Math.hypot(a.x-70,a.z)-Math.hypot(b.x-70,b.z))[0];
 Object.assign(player,{x:p.x,z:p.z,a:p.a,speed:0});waypoint=p
}
function bookMenu(){
 let p=room;
 if(p.held){
  let [name,price]=p.held;
  return workPanel(p.name,name+' · ₹'+price,[
   ['Buy at counter',()=>checkout(p.name,name,price,()=>{life.goods.push(name);life.shopBag=45;p.held=null;toast('Purchased · '+name)})],
   ['Return to shelf',()=>{p.held=null;toast('Book returned')}],['Keep browsing',()=>{}]])
 }
 const close=Math.abs(player.x)>2.8&&Math.abs(player.z)<3.85;
 workPanel(p.name,close?'Choose a book to take off the shelf.':'Visit the gold marker at the bookcase.',close?
 (p.parent?stocks[1]:stock12[p.idx]).map((item,i)=>['Pick up '+item[0]+' · ₹'+item[1],()=>{
  p.held=item;p.slot=i;p.side=Math.sign(player.x);p.pick=.85;player.a=-p.side*Math.PI/2;life.phone=false;life.shopBag=0;
  toast(item[0]+' · Use to purchase')
 }]):[['Walk to shelf',()=>{room.approach=true}],['Leave shop',exitClub]])
}
function shelfWalk(dt){
 let p=room;
 if(p.pick>0){p.pick=Math.max(0,p.pick-dt);player.speed=0;return true}
 if(!p.approach)return false;
 const {turn,forward}=controls();if(turn||forward){p.approach=false;return false}
 const x=3.8,z=2.6,d=Math.hypot(x-player.x,z-player.z);
 if(d<.1){p.approach=false;player.speed=0;player.a=-Math.PI/2;bookMenu();return true}
 player.a=Math.atan2(player.x-x,player.z-z);player.speed=3;
 let s=Math.min(d,dt*3),X=player.x-Math.sin(player.a)*s,Z=player.z-Math.cos(player.a)*s;
 if(p.crowd.some(o=>Math.hypot(X-o.x,Z-o.z)<.91)){p.approach=false;toast('Walk around the customer to a bookcase');return false}
 player.x=X;player.z=Z;return true
}
function libraryProps(){
 for(let side of [-1,1])for(let z of [-2,2]){
  box(side*5.07,0,z,1.14,2.94,3.92,'503c30');
  for(let j=0;j<4;j++){
   box(side*5.04,.15+.67*j,z,1.34,.067,3.93,'c89560');
   for(let i=0;i<19;i++){
    if(room.held&&side===room.side&&j===1&&z>0&&i===12+room.slot)continue;
    let v=z-1.77+i*.196;
    box(side*4.55,.23+.67*j,v,.42,.46+.1*Math.cos(i*j+i),.174,['376260','c98045','763c3c','2d425d','c5a071'][(i+2*j)%5]);
    box(side*4.328,.48+.67*j,v,.03,.064,.141,'f3d6a4')
   }
  }
 }
 if(!room.held){junction(3.72,2.6,1.12,.032,'f3c365');pyramid(4.14,1.94+.08*Math.sin(life.clock*4),2.6,.26,-.23,.26,'f8cb5a',5)}
}
function salonMenu(){
 const p=room;
 workPanel(p.name,'Choose a service · ₹'+money,[...['Haircut','Head massage','Face massage'].map((name,i)=>{
  let cost=[120,80,95][i];
  return [name+' · ₹'+cost,()=>{
   if(money<cost)return toast('Insufficient funds');
   money-=cost;p.treatment={i,name,t:0,back:{...player}};
   player.speed=0;Object.assign(player,{x:0,z:0,a:Math.PI});life.sitting=true;life.phone=false;
   document.body.classList.add('service12');$('scene12').textContent=name
  }]
 }),['Leave salon',exitClub]])
}
function salonTick(dt){
 const p=room,t=p.treatment;t.t+=dt;
 $('scene12').textContent=t.name+'  ·  '+Math.min(100,Math.floor(100*t.t/6))+'%';
 if(t.t>=6){
  if(!t.i)life.cut=true;else energy=Math.min(100,energy+24);
  Object.assign(player,t.back,{speed:0});life.sitting=null;life.goods.push(t.name);p.treatment=null;
  document.body.classList.remove('service12');toast(t.i?'Massage complete · +24 energy':'New haircut · Fresh trim')
 }
}
function salonProps(){
 for(let i=-8;i<=8;i++)box(i*.83,.012,0,.822,.028,17.7,i%2?'815941':'876147');
 for(let x of [-3.8,0,3.8]){
  box(x,1,-4.75,2.81,2.88,.17,'473f37');box(x,1.11,-4.6,2.57,2.64,.16,'9ab7bb');
  for(let s of [-1,1])box(x+s*1.22,1.12,-4.48,.05,2.6,.08,'ffdf9c');
  box(x,.84,-4.2,3.06,.16,1,'3e2e26');
  for(let i=0;i<5;i++)box(x-.84+i*.29,1,-4.1,.132,.21+i*.035,.12,['e5b84b','d5eee5','1f4449'][i%3]);
  box(x,3.67,-1,.034,.76,.034,'28262a');pyramid(x,3.56,-1,.87,.37,.87,'25232a',10);box(x,3.5,-1,.4,.07,.4,'ffe8ac');
  box(x,.04,0,.83,.08,.82,'b1bec1');box(x,.11,0,.17,.37,.16,'acb6bc');
  box(x,.42,0,.79,.15,.75,'201f24');box(x,.49,-.32,.8,.72,.14,'24242a');
  for(let s of [-1,1])box(x+s*.4,.45,0,.091,.31,.69,'332c2b');
 }
 let t=room.treatment;
 if(!t){person(-1.6,-1.8,Math.PI,'293238',0,false,4);return}
 const f=t.t*6,side=Math.sin(f*.53),u=t.i===2?.097:.13;
 person(0,-.73,Math.PI,'29272c',0,false,4,{barber:true});
 const arm=actor(0,0,0,1,2);
 for(let s of [-1,1]){
  let a=[s*.21,1.39,-.7],b=[s*.33,1.28,-.38];
  let c=[s*u+.025*side,(t.i===2?1.33:1.49)+.046*Math.cos(f),t.i===2?.133:-.01+.086*side];
  arm.limb('252328',a,b,.07,.052);arm.limb(skins[4],b,c,.052,.037);arm.oval(skins[4],...c,.052,.065,.051);
  if(!t.i&&s===1)for(let k of [-1,1])arm.limb('e2e9df',c,[c[0]-.04, c[1]+.11+k*.023*Math.sin(f*2),c[2]+.055*k*Math.cos(f)],.012,.009)
 }
 if(!t.i&&t.t>3.5)life.cut=true
}
// Counter displays keep the silhouette and materials in sync with the sign outside.
function windowDisplay(i){
 const r=actor(0,0,0,1,1),{limb,oval}=r;
 const brass='dda943',coal='242937',white='ece4c7';
 for(let s of [-1,1]){
  let x=s*2.55,z=-4.65,y=1.27;
  const tint=s>0?'338781':'b5543d';
  if(i===1||i===8||i===20||i===7){
   let radius=i===8?.434:i===1?.294:.16,n=i===7?2:1;
   for(let k=0;k<n;k++){
    let u=x+(k-.5)*(n-1)*.34,Y=y+radius+.02;
    let point=a=>[u+radius*Math.cos(a),Y+radius*Math.sin(a),z];
    for(let j=0;j<18;j++){
     let a=2*Math.PI*j/18,b=2*Math.PI*(j+1)/18;
     limb(i===20?brass:coal,point(a),point(b),.025,.025);
     if(i===8)limb('afbcc4',point(a),[u,Y,z],.008,.008);
     if(i===1||i===7)tri(point(a),point(b),[u,Y,z],color(i===7?'43617a':'27242a'))
    }
    if(i===1)oval(tint,u,Y,z+.01,.09,.09,.021)
   }
  }else if([2,13,18,23,21].includes(i)){
   for(let j=0;j<4;j++){box(x,y+j*.108,z,.82,.097,.48,[tint,white,'cd7038','384974'][j]);box(x+.19,y+j*.108,z,.067,.1,.493,brass)}
  }else if(i===19||i===5){
   box(x,y,z,.61,.36,.23,coal);box(x-.12,y+.34,z,.24,.1,.17,'515660');
   for(let e=0;e<3;e++)oval([coal,'696865','354d65'][e],x,y+.18,z+.13+e*.035,.16-e*.031,.16-e*.031,.059)
  }else if(i===15){
   for(let j of [-.18,.18]){oval(white,x+j,y+.04,z,.139,.05,.3);oval(tint,x+j,y+.134,z,.134,.109,.285);oval(coal,x+j,y+.2,z-.12,.092,.052,.098)}
  }else if(i===6||i===12){
   oval(tint,x,y+.22,z,.22,.23,.219);oval(tint,x,y+.43,z,.123,.14,.128);
   if(i===6)for(let j=-3;j<=3;j++){limb('4a714b',[x,y+.48,z],[x+j*.083,y+.76+.061*Math.cos(j),z],.012,.008);oval(j%2?brass:'e76463',x+j*.083,y+.8+.061*Math.cos(j),z,.089,.103,.08)}
  }else{
   oval(white,x,y+.04,z,.457,.04,.318);
   if(i===10||i===16){
    oval('a5825d',x,y+.125,z,.21,.113,.21);oval('c65322',x,y+.216,z,.173,.041,.176);
    for(let n=0;n<9;n++)oval(n%3?'dfae48':'749957',x+.129*Math.cos(n*4),y+.249,z+.118*Math.sin(n*4),.031,.026,.032,5);
    for(let k of [-1,1])oval('ebaf62',x+.26*k,y+.146,z+.087,.116,.097,.115)
   }else for(let k=-1;k<=1;k++){oval(i===14?'f8df99':'cf8145',x+k*.207,y+.14,z,.11,.083,.116)}
  }
 }
}
function enterMallBooks(parent){
 room={name:'Phoenix · Bookshop',id:'mallbook',district:parent.district,parent,returnPoint:{...player},idx:22,books:true,kind:'shop',crowd:[{x:-2.8,z:.2,a:-.78,id:5}]};
 Object.assign(player,{x:0,z:5.7,a:0,speed:0});cam=0;keysReset();toast('Bookshop · Browse at the gold marker')
}
// Link the market rows to the same inventory and permit system as the kerbside vendors.
function marketCounters(){
 function add(v,name){
  const number=vendorSpots.length+1;
  const p={id:'counter-'+number,name:name+' '+number,short:name,kind:'municipal',action:'Inspect stall',x:v.x,z:v.z,district:nearestStreet(v.x,v.z).r.district,v,legal:true};
  v.site=p;allStalls.push(p);vendorSpots.push(v);places.push(p)
 }
 for(let i=0;i<5;i++)add({x:116+5*i,z:98,a:Math.PI,i,canopy:true},i%2?'Clothing stall':'Market stall');
 for(let [x,z,i] of [[-10,-35,1],[-16,-34,0],[-12,-43,3],[35,88,4]]){
  for(let n=0;n<90;n++){
   let u=x+n*.095*Math.cos(n*2.4),v=z+n*.095*Math.sin(n*2.4);
   if(pavementGap(u,v)<1.75||obstacle(u,v,1.65)||fronts.some(q=>Math.hypot(q.x-u,q.z-v)<3.15))continue;
   let cart={x:u,z:v,i,a:-.26};add(cart,['Fruit cart','Tea stall','Clothing stall','Snack cart','Market stall'][i]);
   insertBlock({...cart,w:2.55,d:1.83});break
  }
 }
 // Append only after assigning IDs to existing permit sites.
 for(const r of roads.filter(r=>r.market||r===roads[0])){
  let added=0;
  for(let t=7;t<r.length-4&&added<4;t+=6)for(let side of [-1,1]){
   let v=roadPoint(r,t,side*(r.width/2+r.walk+.35));
   if(pavementGap(v.x,v.z)<2.5||obstacle(v.x,v.z,1.62)||
    places.some(p=>Math.hypot(p.x-v.x,p.z-v.z)<5.8)||
    fronts.some(p=>Math.hypot(p.x-v.x,p.z-v.z)<3.5))continue;
   v.a+=Math.PI*.5;v.i=added%2?3:1;
   add(v,added%2?'Vada pav':'Chai tapri');
   insertBlock({x:v.x,z:v.z,a:v.a,w:2.55,d:1.83,site:v.site});added++;break
  }
 }

}

// Neighbourhood frontage is anchored to the facade plane, outside the usable footpath.
function localFacade(B,f,w,district,idx){
 if(w<7)return;
 const old=/Peth|Mandai|Old City|Kasba/.test(district),camp=/Camp|Station/.test(district),student=/Shivajinagar|Deccan/.test(district);
 if(!old&&!camp&&!student)return;
 const trim=old?'6a3926':camp?'fff1cf':'32626b',tile=old?'a7482d':camp?'28473e':'af5938';
 const width=Math.min(w-1,10);
 if(old){
  B(0,3.46,f+.4,width,.26,1.02,trim);B(0,5.58,f+.43,width+.36,.18,1.42,tile);
  for(let k=-3;k<=3;k++)B(k*(width-.45)/6,3.69,f+.67,.117,1.96,.11,trim);
  for(let k=0;k<3;k++)B(0,3.71+k*.27,f+.73,width,.087,.083,'965b37')
 }else if(camp){
  for(let k of [-1,1]){
   const x=k*(width/2-.48);
   B(x,.13,f+.19,.44,3.72,.44,trim);B(x,3.6,f+.19,.77,.4,.66,trim);B(x,.11,f+.19,.76,.45,.73,'7b7a71');
   for(let j=0;j<2;j++)B(k*(width*.24+.48*j),4.2,f+.28,.44,1.32,.06,tile)
  }
  B(0,3.93,f+.34,width,.18,1.14,trim)
 }else{
  for(let k=-4;k<=4;k++){let u=width/9;B(k*u,3.32,f+.62,u,.16,1.18,k%2?tile:'ffe6bb');B(k*u,3.13,f+1.15,u,.22,.09,k%2?tile:'ffe6bb')}
 }
 for(let side of [-1,1]){
  const x=side*(width*.27);
  B(x,1.04,f+.35,1.15,.19,.39,'b66444');
  for(let j=-1;j<=1;j++)B(x+j*.33,1.23,f+.36,.27,.23+.15*((idx+j)%2),.22,j?'466030':'69873b')
 }
}
