const yards=[{x:277,z:78,a:Math.PI/2,name:'Camp'},{x:-266,z:15,a:-Math.PI/2,name:'Deccan'}],bays=[];
let servicing=null;
function inYard(x,z){return yards.some(p=>Math.abs(p.x-x)<14&&Math.abs(p.z-z)<12)}
function garages(special){
 for(let y of yards){
  special.push({...y,r:16});
  let {B,pt}=model(y.x,y.z,y.a);
  B(0,.01,-2,21,.055,16,'9c968f');
  for(let k=-10;k<11;k++)B(k,.067,-2,.018,.004,16,'837975');
  for(let k=-9;k<=5;k++)B(0,.067,k,21,.004,.015,'8b8078');
  for(let k of [-1,1]){
   const q=pt(k*4.6,0,0),wash=k>0,kind=wash?'wash':'fuel';
   const p={x:q[0],z:q[2],a:y.a,name:y.name+(wash?' · Vehicle wash':' · Petrol pump'),kind,short:wash?'Wash':'Petrol',district:y.name,id:'bay'+bays.length,action:wash?'Wash vehicle':'Fill tank',alias:wash?'scooter car wash':'petrol fuel station'};
   bays.push(p);places.push(p);
   const m=model(p.x,p.z,y.a),F=m.B;
   F(0,4.37,0,9.18,.32,10,'f0ecdf');F(0,4.68,0,9.2,.2,10,wash?'6fdfdb':'ffcb35');F(0,4.88,0,9.2,.34,10,'184b82');
   for(let e of [-1,1]){
    for(let v of [-3.25,3.25]){
     F(e*3.72,.07,v,.44,4.32,.44,'e7ebdc');F(e*3.72,.07,v,.57,.61,.58,'245a87');
     F(e*3.72,3.78,v,.78,.59,.78,'c1ccd1');
     let c=m.pt(e*3.72,0,v);addFixture(c[0],c[2],.65,.65,y.a)
    }
    F(e*1.87,.074,-.05,.115,.017,8.8,'fff0b6');F(e*1.45,4.3,0,.42,.09,4.5,[2.11,1,.8])
   }
   for(let e of [-1,1]){
    let c=m.pt(0,4.08,e*5.02);board9(wash?65:64,...c,6.2,.97,y.a+(e<0?Math.PI:0))
   }
   F(0,.071,0,3.34,.006,7.5,wash?'638792':'827c73');
   if(wash){
    for(let e of [-1,1])F(2.14*e,.08,0,.23,.19,7.8,'283e4e');
    for(let j=-4;j<5;j++)F(0,.085,j*.72,3.24,.02,.08,'324c5c');
   }else{
    for(let e of [-1,1]){
     F(2.91*e,.08,.85,1.31,.22,2.74,'e6bd48');
     F(2.91*e,.29,.85,.84,1.95,1.32,'e9e9db');
     F(2.91*e,.3,.85,.88,.71,1.36,'1b5283');
     F(2.91*e,2.19,.85,.91,.2,1.45,'ffbd36');
     for(let d of [-1,1]){F(2.91*e,1.38,.85+d*.68,.69,.44,.04,'172a34');F(2.91*e,1.56,.85+d*.711,.46,.07,.02,'93dbab')}
     let c=m.pt(2.91*e,0,.85);addFixture(c[0],c[2],1.33,2.74,y.a)
    }
   }
  }
 }
}
function tank(v){
 v.capacity??=v.type==='scooter'?6:v.type==='auto'?11:32;
 v.fuel??=v.capacity*.36;v.dirt??=.68;return v
}
function serviceSpawn(s){
 if(s!=='fuel12'&&s!=='wash12')return;
 let p=bays[s==='fuel12'?0:1],car=s==='fuel12';
 vehicle={x:p.x,z:p.z,a:p.a,type:car?'car':'scooter',c:car?'aa4940':'3b8589'};
 parked.push(vehicle);Object.assign(player,{x:p.x,z:p.z,a:p.a,speed:0});placeBody(vehicle);tank(vehicle);waypoint=null
}
function vehicleTick(dt){
 if(!vehicle||vehicle.type==='jcb'||vehicle.variant==='cycle')return;
 let v=tank(vehicle),travel=Math.abs(player.speed)*dt;
 v.odometer=(v.odometer||0)+travel;
 if(ownsCar(v)){
  if(Math.floor(v.odometer/450)>Math.floor((v.odometer-travel)/450))trainSkill(0);
  if(dueService(v))v.damage=Math.min(1,(v.damage||0)+travel*.000017)
 }
 v.fuel=Math.max(0,v.fuel-travel*v.capacity/(v.electric?4800:v.type==='scooter'?8300:v.type==='auto'?6600:5700));
 v.dirt=Math.min(1,v.dirt+travel*(weather==='Rain'?.001:.00038));
 if(!v.fuel)player.speed=clamp(player.speed,-2,2)
}
function serviceMenu(p){
 if(vehicle?.variant==='cycle')return toast('Bicycle · No fuel required');
 if(!vehicle||vehicle.type==='jcb')return toast('Drive a car, auto or scooter onto the marked bay');
 if(Math.abs(player.speed)>3)return toast('Brake to a stop inside the bay');
 let v=tank(vehicle),wash=p.kind==='wash',missing=v.capacity-v.fuel;
 function begin(price,litres,manual=false){
  if(price>money)return toast('Not enough money');
  let h=hull(p,v.type);if(contact(h,v)||hitsCrowd(h))return toast('Bay occupied · Wait for a clear space');
  Object.assign(v,{x:p.x,z:p.z,a:p.a,lean:0});Object.assign(player,{x:v.x,z:v.z,a:v.a,speed:0});placeBody(v);
  money-=price;keysReset();driverView=false;cam=0;resetFollow();waypoint=null;
  servicing={p,wash,t:0,price,litres,initial:v.fuel,soil:v.dirt,manual,held:false};
  if(manual){
   const box=document.createElement('div');box.id='pumpControl';
   const trigger=document.createElement('button'),finish=document.createElement('button');
   trigger.textContent='Hold to fill · Space';finish.textContent='Finish & pay';
   trigger.onpointerdown=e=>{e.preventDefault();trigger.setPointerCapture(e.pointerId);if(servicing)servicing.held=true};
   trigger.onpointerup=trigger.onpointercancel=trigger.onlostpointercapture=()=>{if(servicing)servicing.held=false};
   finish.onclick=()=>finishPump();box.append(trigger,finish);document.body.append(box);
  }
  $('scene12').textContent=wash?'Preparing wash':'Taking nozzle';document.body.classList.add('service12')
 }
 if(wash){let cost=v.type==='scooter'?45:95;return workPanel(p.name,'Foam, roller wash and rinse · ₹'+money,[['Start wash · ₹'+cost,()=>begin(cost,0)]])}
 if(missing<.001)return toast('Tank already full');
 let litres=Math.min(2,missing);
 workPanel(p.name,v.fuel.toFixed(1)+' / '+v.capacity+' L · ₹12/L in game · Wallet ₹'+money,[
  ['Fill tank · ₹'+Math.ceil(missing*12),()=>begin(Math.ceil(missing*12),missing)],
  ...(!v.electric?[['Self serve · up to ₹'+Math.min(money,Math.ceil(missing*12)),()=>money<1?toast('Need ₹1 to start'):begin(Math.min(money,Math.ceil(missing*12)),Math.min(missing,money/12),true)]]:[]),
  ...(missing>2?[['Add 2 L · ₹24',()=>begin(24,litres)]]:[])])
}
function finishPump(){
 const s=servicing;if(!s?.manual)return;
 const delivered=Math.max(0,vehicle.fuel-s.initial),cost=Math.min(s.price,Math.ceil(12*delivered-1e-7));
 money+=s.price-cost;s.litres=delivered;s.price=cost;s.t=5.94;s.manual=false;
 $('pumpControl')?.remove()
}
function tickService(dt){
 let s=servicing,v=vehicle;
 if(!s.manual||s.held)s.t+=dt;
 else if(s.t<1.38)s.t=Math.min(1.38,s.t+dt);
 let t=s.t;
 life.clock+=dt;stepTraffic(traffic,people,dt);
 let pct=clamp((t-1.38)/4.55,0,1);
 if(s.wash)v.dirt=s.soil*(1-pct);else v.fuel=Math.min(v.capacity,s.initial+s.litres*pct);
 if(s.manual&&pct===1)finishPump();
 let label=s.wash?(t<2.4?'Snow foam':t<5?'Brush wash':'Water rinse'):(t<1.38?'Connecting nozzle':t>5.93?'Returning nozzle':(s.litres*pct).toFixed(2)+' L · ₹'+Math.ceil(12*s.litres*pct-1e-7));
 $('scene12').textContent=label+'   /   '+(s.wash?Math.floor(t/7.35*100)+'%':v.fuel.toFixed(1)+' L in tank');
 if(t>=7.35){
  servicing=null;document.body.classList.remove('service12');resetFollow();
  toast((s.wash?'Washed':'Fuel added')+' · ₹'+s.price+' paid · Drive out');promptClock=0;updateHUD()
 }
}
function serviceView(){
 let s=servicing,{pt}=model(player.x,player.z,player.a);
 return s.wash?[pt(-2.95,2.22,-5.5),pt(0,1.21,0)]:[pt(2.26,1.73,3.92),pt(1.52,1.05,.88)]
}
function drawBays(){
 for(let p of bays){
  if(dist(p,player)>60)continue;
  let {B,pt}=model(p.x,p.z,p.a),a=actor(p.x,p.z,p.a,1,1),s=servicing?.p===p?servicing:null,t=s?.t||0;
  if(p.kind==='wash'){
   let z=s?-2.7*Math.cos(t*2*Math.PI/7.35):-2.7;
   for(let k of [-1,1]){
    B(k*2.05,.12,z,.35,3.23,.56,'237296');B(k*2.05,2.3,z,.36,.32,.58,'75e4f3');
    if(s){
     let x=(vehicle.type==='scooter'?.83:1.49)*k;
     B(x,1.98,z,.18,1.28,.18,'a8b4bc');
     for(let j=0;j<9;j++){
      let theta=t*8+j*.7;
      B(x+.264*Math.sin(theta),.29,z+.264*Math.cos(theta),.29,1.79,.32,j%2?'236dad':'6ccbe1')
     }
     for(let j=0;j<30;j++){
      let u=(t*2+j*.117)%1;let X=(1.71-u*1.16)*k,Y=2.84-u*2.35;
      a.limb('abe4fa',[X,Y,z+Math.sin(j)*.39],[X+.06*k,Y+.144,z+Math.sin(j)*.39],.017,.008)
     }
    }
   }
   B(0,3.15,z,4.6,.47,.66,'0d5674');B(0,3.19,z-.34,3.72,.16,.04,'c8fcef');
   if(s&&t<6.9)for(let j=0;j<55;j++){
    let u=(t*.6+j*.137)%1,span=vehicle.type==='scooter'?.39:1.06;
    a.oval('ddf6fe',span*(j%2?1:-1),.24+u*1.08,z+.45*Math.sin(j*6.8),.055,.077,.068,5)
   }
   continue
  }
  const bike=s&&vehicle.type==='scooter',auto=s&&vehicle.type==='auto',X=bike?.33:auto?.81:1,Y=bike?.68:.91,Z=bike?.64:auto?.83:1.29;
  let k=ease(clamp(Math.min(t,7.35-t)/1.38,0,1));
  const tip=[2.45+(X-2.49)*k,1.34+(Y-1.34)*k+.24*Math.sin(k*Math.PI),.55+(Z-.55)*k];
  let grip=[tip[0]+.23*k,tip[1]+.08,tip[2]+.015];
  let last=[2.46,1.86,.21];
  for(let i=1;i<=16;i++){
   let u=i/16,q=[2.46+(grip[0]+.18-2.46)*u,1.86*(1-u)+grip[1]*u-1.05*4*u*(1-u),.21+(grip[2]-.21)*u+.42*Math.sin(Math.PI*u)];
   a.limb('171c20',last,q,.034,.034);last=q
  }
  a.limb('b7c1bd',tip,grip,.036,.043);a.limb('16824e',grip,last,.087,.073);
  a.limb('154b3e',grip,[last[0]-.05,last[1]-.16,last[2]],.041,.035);
  if(!s)continue;
  B(X,Y-.08,Z,.069,.17,.18,'172029');
  // A single articulated attendant in bay space, reaching to the filler port.
  let x=2.02-.39*k-(bike?.49*k:0),z=.06+.77*k;
  const worker=actor(...[pt(x,0,z)[0],pt(x,0,z)[2],p.a+Math.PI,1,2,.08]),look=outfit('338594',false,4);
  look.shirt='326d9b';upperBody(worker,.9,0,look,4,false,.055);
  for(let side of [-1,1]){
   let end=side===1?grip:[x+.29,.94,z+.31],joint=[x-side*.29,1.14,z+.28];
   a.limb('406ea0',[x-side*.21,1.44,z],joint,.077,.06);a.limb(look.skin,joint,end,.056,.038);a.oval(look.skin,...end,.063,.055,.066);
   a.limb('26374c',[x+side*.095,.99,z],[x+side*.17,.18,z+.05*side],.103,.071);
   a.oval('23262c',x+side*.17,.15,z+.12,.093,.08,.148)
  }
 }
}

function ownsCar(v){return life.city.garage.includes(parked.indexOf(v))}
function registerCar(v,price){
 v.price=price;v.plate='MH 12 PN '+String(1800+(++venture().serial)).padStart(4,'0');v.odometer=v.odometer||0
}
function removeCar(v){
 const i=parked.indexOf(v);if(i<initialParked.length||i<0||v===vehicle)return false;
 const c=life.city,l=citizenLife();
 if(l.parkCar===i+1)l.parkingDrill=l.parkCar=0;else if(l.parkCar>i+1)l.parkCar--;
 dropBody(v);parked.splice(i,1);
 c.garage=c.garage.filter(k=>k!==i).map(k=>k>i?k-1:k);
 c.parking=c.parking===i?-1:c.parking>i?c.parking-1:c.parking;
 if(waypoint?.kind==='vehicle')setPoint(null);
 return true
}
function deliverCar(v){
 const n=nearestStreet(player.x,player.z);
 for(let k of [5,-5,9,-9,14,-14,20,-20])for(let offset of [-2,2]){
  const q={...v,x:n.px+n.dx*k+n.nx*offset,z:n.pz+n.dz*k+n.nz*offset,a:Math.atan2(-n.dx,-n.dz)},h=hull(q);
  if(contact(h,v,.2)||hitsCrowd(h)||[-1,0,1].some(t=>obstacle(q.x+h.s*t*h.l,q.z+h.c*t*h.l,h.w)))continue;
  let clear;try{vehicle=v;clear=driveClear(q)}finally{vehicle=null}
  if(!clear)continue;
  Object.assign(v,q);placeBody(v);return true
 }
 toast('Road occupied · Try a quieter kerb');return false
}
function rentCar(v,drop=false){
 if(v.duty18||v.type==='bus'||v.type==='jcb')return toast('Reserved for duty');
 const cost=v.variant==='cycle'?0:v.type==='scooter'?15:35;
 app18('Pune rental · '+(v.variant||v.type),'₹'+cost+' for one continuous drive. Return by getting out. Owned vehicles stay where you park them.',[
 ['Rent · ₹'+cost,()=>{
  if(vehicle||room||money<cost)return toast('Need ₹'+cost+' on the street');
  if(drop){if(!deliverCar(v))return;parked.push(v)}
  v.rented=drop?2:1;tank(v);v.fuel=Math.max(v.fuel,v.capacity*.4);money-=cost;driveFromKerb(v)
 }],['View owned vehicles',garage18]],null)
}
function carKeys(v){
 if(!ownsCar(v))return garage18();
 const i=parked.indexOf(v);tank(v);
 const resale=Math.floor((v.price||0)*Math.max(.22,.74-(v.damage||0)*.46-Math.min(.2,(v.odometer||0)/150000)));
 const info=(v.variant||v.type)+'   /   '+((v.odometer||0)/1000).toFixed(2)+' km\n'+Math.round(100*v.fuel/v.capacity)+'% '+(v.electric?'charge':'fuel')+'   •   '+Math.round(100*(1-(v.damage||0)))+'% condition\n'+(v.insured?'Repair cover active':'Standard workshop rates')+(v.serviceAt!=null?' · Last repair '+(v.serviceAt/1000).toFixed(2)+' km':'');
 const pick=()=>setPoint({...v,kind:'vehicle',name:v.plate,action:'Enter vehicle'});
 app18(v.plate||'My vehicle',info+(v.balance?'\nLoan ₹'+v.balance+' · Debit day '+(v.nextDue+1):'')+(dueService(v)?'\nService due · Drive into a workshop.':''),[
 ...(v.balance?[['Pay next instalment · ₹'+v.emi,()=>pay18(v.emi,()=>{v.balance-=v.emi;v.nextDue+=3;v16.store();carKeys(v)})]]:[]),
 ...(vehicle===v?[['Parking & service',vehicle17]]:[
 ['Locate on street',()=>leave182(pick)],
 ['Bring to me · ₹25',()=>{if(!street18()||vehicle||life.sitting||life.meal)return toast('Stand on foot on the street');if(money<25)return toast('Need ₹25');if(deliverCar(v)){money-=25;life.city.parking=i;pick();v16.store()}}]]),
 ...(!v.insured?[['Buy repair cover · 14 days ₹90',()=>pay18(90,()=>{v.insured=true;v.coverEnd=sim18().day+14;v16.store();carKeys(v)})]]:[]),
 ...(resale&&!v.balance&&vehicle!==v?[['Sell for ₹'+resale,()=>app18('Transfer ownership','This car and its keys will leave your garage permanently.',[['Confirm sale · ₹'+resale,()=>{if(removeCar(v)){money+=resale;log18(v.plate+' sold · ₹'+resale);v16.store();garage18()}}]],()=>carKeys(v))]]:[])
 ],garage18)
}

// Top speed, acceleration, dry braking and yaw at low speed.
const roadSpecs={
 cycle:[7,3,7,2.2],scooter:[20,8,16,2.14],motorcycle:[30,12,21,2.18],
 auto:[20,7,17,1.84],hatchback:[28,9,21,1.82],sedan:[33,10,22,1.65],jeep:[29,8,18,1.57],
 suv:[31,8,19,1.51],luxury:[37,12,24,1.64],bus:[22,5,15,1.26],jcb:[14,5,12,1.15],car:[32,10,21,1.76]
};
function roadSpec(v){return roadSpecs[v.variant]||roadSpecs[v.type]||roadSpecs.car}
function dueService(v){return (v.odometer||0)-(v.serviceAt||0)>=6000}
function carFinance(){
 const available=[['Electric scooter',350,'scooter'],['Auto',650,'auto'],['Motorcycle',450,'scooter','motorcycle'],['Hatchback',800,'car','hatchback'],['Sedan',950,'car','sedan'],['Jeep',1200,'car','jeep'],['SUV',1500,'car','suv'],['Luxury saloon',2600,'car','luxury']];
 app18('Finance desk','Four instalments from savings, one every three days. Clear your existing vehicle loan first. Select a vehicle for the full price.',available.map(([name,price,type,variant])=>{
  const down=Math.ceil(price*.3),emi=Math.ceil((price-down)*1.1/4);
  return [name+' · ₹'+down+' down',()=>app18(name,'Cash ₹'+price+'   /   Financed ₹'+(down+4*emi)+'\n₹'+down+' today and four instalments of ₹'+emi+'. Unpaid instalments stay due. You can sell after final payment.',[
   ['Confirm finance',()=>{
    if(life.city.garage.some(i=>parked[i]?.balance))return toast('Clear the existing vehicle loan first');
    if(money<down||vehicle||!street18())return toast('Check wallet and stand on foot');
    let bay=closest17(bays);
    if(dist(bay,player)>15)return setPoint(bay);
    const v={type,variant,x:bay.x,z:bay.z,a:bay.a,c:'315678',electric:type==='scooter'&&!variant,emi,balance:4*emi,nextDue:sim18().day+3};
    if(contact(hull(v),v)||hitsCrowd(hull(v)))return toast('Wait for a clear bay');
    registerCar(v,price);tank(v);v.fuel=v.capacity;v.dirt=0;money-=down;
    parked.push(v);placeBody(v);life.city.parking=parked.length-1;life.city.garage.push(parked.length-1);driveFromKerb(v);log18(v.plate+' · Loan ₹'+v.balance);v16.store()
   }]],carFinance)]
 }),garage18)
}
function motorHorn(){
 if(!vehicle||paused()||life.clock<(life.lastHorn||0))return;
 life.lastHorn=life.clock+.8;cityAudio.honk(vehicle.type);
 for(let t of traffic)if(t.pose&&dist(player,t.pose)<14){
  let x=t.pose.x-player.x,z=t.pose.z-player.z;
  if(x*Math.sin(player.a)+z*Math.cos(player.a)<0&&Math.cos(player.a-t.pose.a)>.55)t.heardHorn=life.clock+1.5
 }
 for(let p of people)if(p.live&&dist(player,p)<9){p.wait=0;p.roadCheck=0;p.alertUntil=life.clock+1.5}
}
function dashPilot(){
 const el=$('pilot');if(!el)return;
 el.hidden=!vehicle||!!ride||scenic||!!servicing||paused();if(el.hidden)return;
 const v=vehicle,km=Math.round(Math.abs(player.speed)*3.6);
 $('gearRead').textContent=parkingStatus()||(player.speed<-.1?'R':km<1?'P':'D')+'  '+km+' km/h'+(weather==='Rain'?' · Wet':'')+(dueService(v)?' · Service':'');
 $('lampLeft').classList.toggle('lit',v.signal===-1);$('lampRight').classList.toggle('lit',v.signal===1);
 const back=$('rearGlass');back.hidden=!driverView;if(!driverView)return;
 const ctx=back.getContext('2d'),s=Math.sin(player.a),c=Math.cos(player.a);
 ctx.fillStyle='#89a9ad';ctx.fillRect(0,0,200,50);ctx.fillStyle='#414d57';ctx.beginPath();ctx.moveTo(70,10);ctx.lineTo(130,10);ctx.lineTo(200,50);ctx.lineTo(0,50);ctx.fill();
 ctx.fillStyle='#e4d79e';ctx.fillRect(99,12,2,37);
 let vehicles=[];
 for(const t of [...traffic,...parked]){
  let p=t.pose||t;if(p===vehicle)continue;
  let x=p.x-player.x,z=p.z-player.z,d=x*s+z*c,u=x*c-z*s;
  if(d>1&&d<35&&Math.abs(u)<8)vehicles.push({p,d,u})
 }
 for(let {p,d,u} of vehicles.sort((a,b)=>b.d-a.d)){
  let w=(p.type==='scooter'?80:185)/(d+4),x=100-u*178/(d+4),y=12+134/(d+4);
  ctx.fillStyle='#172b39';ctx.fillRect(x-.41*w,y-w*.73,.82*w,w*.39);
  ctx.fillStyle='#'+(p.c||'d29035');ctx.fillRect(x-w*.5,y-.43*w,w,.45*w);
  ctx.fillStyle='#ffe6ad';for(let a of [-.39,.25])ctx.fillRect(x+a*w,y-.29*w,.15*w,.1*w)
 }
}
function setBlinker(i){
 if(!vehicle)return;
 vehicle.blink=vehicle.blink===i?0:i;vehicle.blinkEnd=life.clock+6;vehicle.signal=vehicle.blink
}

// Oriented parking challenge. Both the car's heading and its actual centre count.
function startParking(){
 if(!vehicle||!ownsCar(vehicle))return toast('Drive one of your own vehicles first');
 const c=citizenLife();
 if(c.parkingDrill&&bays[c.parkingDrill-1]&&parked[c.parkCar-1]===vehicle){setPoint(bays[c.parkingDrill-1]);return}
 const choices=bays.filter(p=>dist(player,p)>38);
 if(!choices.length)return;
 const p=choices[c.parkingRuns%choices.length];
 c.parkingDrill=bays.indexOf(p)+1;c.parkDistance=Math.floor(vehicle.odometer||0);
 c.parkCar=parked.indexOf(vehicle)+1;setPoint(p);toast('Use the gold bay. Stop straight between the lines.')
}
function parkingStatus(){
 const c=citizenLife(),p=bays[c.parkingDrill-1];
 if(!p||!vehicle||parked[c.parkCar-1]!==vehicle)return '';
 const d=dist(player,p),angle=Math.round(Math.acos(clamp(Math.abs(Math.cos(vehicle.a-p.a)),0,1))*180/Math.PI);
 if(!Number.isFinite(angle+d+player.speed)||d>13)return '';
 const lateral=Math.abs((player.x-p.x)*Math.cos(p.a)-(player.z-p.z)*Math.sin(p.a));
 if(d>2.4||lateral>.83||angle>15)return 'Align · '+d.toFixed(1)+' m · '+angle+'°';
 if(Math.abs(player.speed)>.35)return 'Brake to finish';
 if((vehicle.odometer||0)-c.parkDistance<30)return 'Drive 30 m to qualify';
 c.parkingDrill=0;c.parkingRuns++;trainSkill(0,2);gain182(15);
 const bonus=c.lastPark!==sim18().day+1?65:0;c.lastPark=sim18().day+1;money+=bonus;waypoint=null;
 log18('Precision parking · '+p.name+' · ₹'+bonus);toast('Parked straight · +15 XP'+(bonus?' · ₹65':''));v16.store();return 'Parked'
}
