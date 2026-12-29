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
 v.fuel=Math.max(0,v.fuel-travel*v.capacity/(v.electric?4800:v.type==='scooter'?8300:v.type==='auto'?6600:5700));
 v.dirt=Math.min(1,v.dirt+travel*(weather==='Rain'?.001:.00038));
 if(!v.fuel)player.speed=clamp(player.speed,-2,2)
}
function serviceMenu(p){
 if(vehicle?.variant==='cycle')return toast('Bicycle · No fuel required');
 if(!vehicle||vehicle.type==='jcb')return toast('Drive a car, auto or scooter onto the marked bay');
 if(Math.abs(player.speed)>3)return toast('Brake to a stop inside the bay');
 let v=tank(vehicle),wash=p.kind==='wash',missing=v.capacity-v.fuel;
 function begin(price,litres){
  if(price>money)return toast('Not enough money');
  let h=hull(p,v.type);if(contact(h,v)||hitsCrowd(h))return toast('Bay occupied · Wait for a clear space');
  Object.assign(v,{x:p.x,z:p.z,a:p.a,lean:0});Object.assign(player,{x:v.x,z:v.z,a:v.a,speed:0});placeBody(v);
  money-=price;keysReset();driverView=false;cam=0;resetFollow();waypoint=null;
  servicing={p,wash,t:0,price,litres,initial:v.fuel,soil:v.dirt};
  $('scene12').textContent=wash?'Preparing wash':'Taking nozzle';document.body.classList.add('service12')
 }
 if(wash){let cost=v.type==='scooter'?45:95;return workPanel(p.name,'Foam, roller wash and rinse · ₹'+money,[['Start wash · ₹'+cost,()=>begin(cost,0)]])}
 if(missing<.001)return toast('Tank already full');
 let litres=Math.min(2,missing);
 workPanel(p.name,v.fuel.toFixed(1)+' / '+v.capacity+' L · ₹12/L in game · Wallet ₹'+money,[
  ['Fill tank · ₹'+Math.ceil(missing*12),()=>begin(Math.ceil(missing*12),missing)],
  ...(missing>2?[['Add 2 L · ₹24',()=>begin(24,litres)]]:[])])
}
function tickService(dt){
 let s=servicing,t=s.t+=dt,v=vehicle;
 life.clock+=dt;stepTraffic(traffic,people,dt);
 let pct=clamp((t-1.38)/4.55,0,1);
 if(s.wash)v.dirt=s.soil*(1-pct);else v.fuel=Math.min(v.capacity,s.initial+s.litres*pct);
 let label=s.wash?(t<2.4?'Snow foam':t<5?'Brush wash':'Water rinse'):(t<1.38?'Connecting nozzle':t>5.93?'Returning nozzle':(s.litres*pct).toFixed(2)+' L · ₹'+Math.round(s.price*pct));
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
