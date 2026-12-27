// Additional frontage follows the street normal. Preserve gaps for stations, entrances
// and driveways, and keep the same rotated rectangle for pedestrian collisions.
const shopRows=[],hydrants=[],treeBeds=[],lamps=[],wastePoints=[],curbBikes=[],wires=[],districts=new Map();
const urbanRand=n=>{let x=Math.sin(n*81.77+7.1)*1593.88;return x-Math.floor(x)};
function cityDetail(special){
 const avoid=[...special,...places.map(p=>({...p,r:p.kind==='metro'?5:2.2})),...vendorSpots.map(v=>({...v,r:2}))];
 const occupied=solids.map(b=>({...b,a:0}));
 const nearPoint=(x,z,r)=>avoid.some(p=>(p.x-x)**2+(p.z-z)**2<(p.r+r)**2);
 let uid=0;
 for(let s of roadSegments){
  let r=s.r,central=s.az> -185&&s.az<180&&s.ax> -261&&s.ax<300,peth=/Peth|Old City|Mandai/.test(r.district);
  if(!central&&r.busy<.7||s.az< -470)continue;
  for(let k of [1,-1])for(let j=5;j<s.L-3;j+=central?8.6:14){
   let u=urbanRand(++uid),w=central?7.4+u:10.6,d=peth?5.2:6.2,a=Math.atan2(-k*s.nx,-k*s.nz);
   let {x,z}=roadPoint(r,s.start+j,k*(r.width/2+r.walk+d/2+.42));
   if(nearPoint(x,z,w*.51)||x>450&&z< -436)continue;
   let shape={...hull({x,z,a}),w:w/2,l:d/2};
   if(occupied.some(b=>Math.abs(x-b.x)<16&&Math.abs(z-b.z)<16&&intersects(shape,{...hull(b),w:b.w/2,l:b.d/2},.05)))continue;
   let {B,pt}=model(x,z,a),clear=true;
   for(let X of [-w*.5,0,w*.5])for(let Z of [-d*.5,0,d*.5]){
    let p=pt(X,0,Z),n=nearestStreet(p[0],p[2]);if(n.dd<n.r.width/2+n.r.walk-.32)clear=false
   }
   if(!clear)continue;
   let h=3.6+3*Math.floor(1+urbanRand(uid+5)*(peth?3:central?5:2)),col=pal[uid%pal.length],front=d/2;
   let shop={x,z,w,d,a,uid,h,pt,B,area:r.district};
   storefront(x,z,a,d,uid%24,r.district,w);occupied.push(shop);extras.push(shop);shopRows.push(shop);
   if(!districts.has(shop.area))districts.set(shop.area,{value:43+u*29,noise:32,crime:23,school:52,care:0,visits:0});
   B(0,.01,0,w,h,d,col);B(0,h,0,w+.19,.23,d+.34,'836c57');
   if(u>.48)B(1.4,h+.22,-1,1.48,1.4,1.45,'374144');
   let p=pt(0,0,front+.017);
   wall(p[0],3.38,p[2],a,w,h-3.38,uid%2,.92);
   for(let side of [-1,1]){let q=pt(side*(w*.5+.021),0,0);wall(q[0],0,q[2],a+side*Math.PI/2,d,h,uid%2,.84)}
   let rear=pt(0,0,-front-.02);wall(rear[0],0,rear[2],a+Math.PI,w,h,uid%2,.76);
   B(0,0,front+.05,w-.46,2.42,.13,'31444b');
   B(0,2.25,front+.43,w+.08,.17,1.12,['963e35','18655d','af6c26','2a4863'][uid%4]);
   for(let i of [-1,1])B(i*w*.37,0,front+.22,.22,2.32,.23,'dec9a6');
   p=pt(0,0,front+.19);sign(p[0],2.47,p[2],w*.95,.87,a,uid%24);
   for(let y=4;y<h-1;y+=3){
    for(let i of [-1,1])B(i*w*.235,y,front+.077,1.34,1.43,.13,[urbanRand(uid+y*i)>.44?1.47:1.305,.71+u*.28,.38]);
    if(y<9&&u>.35){B(0,y-.24,front+.36,w*.84,.17,.94,'e9dabc');B(0,y+.36,front+.81,w*.83,.11,.09,'49392c')}
   }
  }
 }
 let i=0;
 for(let s of roadSegments){
  let r=s.r,half=r.width/2,mid=s.az> -246&&s.az<221&&s.ax> -300&&s.ax<325;
  let last;
  for(let t=6;t<s.L-4;t+=mid?10.4:19.5){
   let edge=(side,n=1.1)=>roadPoint(r,s.start+t,side*(half+n)),p=edge(-1,r.walk-.32);i++;
   if(t>9&&i%2===1){
    const u=edge(1,-1.05);
    junction(u.x,u.z,.69,.058,'393d3d');junction(u.x,u.z,.55,.059,'575955');
    for(let n=0;n<4;n++)lineOffset(s,half-.2,t+n*.16,t+n*.16+.06,.36,.061,'3c4143');
    if(mid){for(let a of [-.74,.74])lineOffset(s,-half*.51+a,t-2,t+.75,.065,.054,'444548')}
   }
   if(inYard(p.x,p.z)||nearPoint(p.x,p.z,1.2)||nearestStreet(p.x,p.z).dd<half+.36)continue;
   if(t<10||i%2===1){
    box(p.x,0,p.z,.19,7.42,.19,'696660');box(p.x,6.83,p.z,1.27,.11,.15,'514942',p.a);
    addFixture(p.x,p.z,.22,.22);
    if(last)for(let off of [-.47,.37]){
     const loc=f=>[last.x+(p.x-last.x)*f+s.nx*off,6.95-3.47*f*(1-f),last.z+(p.z-last.z)*f+s.nz*off];
     for(let j=0;j<5;j++)beam11(loc(j/5),loc((j+1)/5),.034,'383535')
    }
    last=p
   }
   if(!mid)continue;
   let q=edge(1,.76);
   if(inYard(q.x,q.z)||nearestStreet(q.x,q.z).dd<half+.47||nearPoint(q.x,q.z,1.25))continue;
   if(i%5===0){hydrants.push(q);addFixture(q.x,q.z,.36,.36)}
   else if(i%5===1){tree(q.x,q.z,.55+.35*urbanRand(i));treeBeds.push(q)}
   else if(i%5===3){wastePoints.push(q);addFixture(q.x,q.z,.74,.56)}
   else for(let n of [0,1.67]){
    let v=roadPoint(r,s.start+t+n,half+.98);
    if(nearPoint(v.x,v.z,1.35))continue;
    curbBikes.push({...v,a:v.a-.77,type:'scooter',c:['285865','8c3235','b5bab1','354156'][i%4]})
   }
  }
  if(s.L>29&&r.busy>.55){
   const m=roadPoint(r,s.start+12,half*.49),{pt}=model(m.x,m.z,m.a);
   lineOffset(s,half*.49,11,13,.12,.06,'acaaa0');
   for(let side of [1,-1]){let a=pt(.51*side,0,.21),b=pt(0,0,-1);strip(a[0],a[2],b[0],b[2],.13,.06,'bcb8ac')}
  }
  if(r.width>=14&&!r.oneway&&s.L>55)for(let t=15;t<s.L-15;t+=6){
   let q=roadPoint(r,s.start+t);
   if(roads.some(other=>other!==r&&other.segments.some(a=>Math.hypot(a.ax-q.x,a.az-q.z)<13)))continue;
   box(q.x,0,q.z,.33,.34,4.85,'b8aea0',q.a);addFixture(q.x,q.z,.32,4.88,q.a,.39)
  }
 }
 instances(hydrants,(x,z)=>{junction(x,z,.58,.044,'6a615a');box(x,0,z,.24,.76,.24,'b84a32');box(x,.44,z,.48,.14,.14,'e49c51');box(x,.76,z,.32,.09,.32,'b34729')});
 instances(wastePoints,(x,z)=>{junction(x,z,1.1,.045,'6b655e');box(x,0,z,.7,1,.52,'296056');box(x,.96,z,.73,.11,.54,'53a080');box(x,.65,z+.261,.4,.23,.04,'172324')});
 for(let t of trees)if(t.z> -335&&!treeBeds.includes(t))treeBeds.push(t);
 instances(treeBeds,(x,z)=>{box(x,.03,z,1.33,.18,1.3,'958272');box(x,.21,z,1.12,.03,1.08,'544633');junction(x,z,1.8,.054,'776b58')});
 instances(lamps,(x,z)=>{box(x,0,z,.145,5.6,.145,'414b4c');box(x,5.5,z,.83,.17,.4,'343c40');box(x,5.46,z,.73,.07,.39,[1.54,.94,.42]);junction(x,z,.68,.047,'746955')});
 addSignals(nearPoint);utilityPark()
}
function beam11(a,b,w,c){
 let cl=color(c),axis=Math.abs(a[0]-b[0])>Math.abs(a[2]-b[2])?2:0;
 let plus=(q,k)=>q.map((v,i)=>v+(i===k?w:0));
 quad(a,b,plus(b,1),plus(a,1),cl);quad(a,b,plus(b,axis),plus(a,axis),cl)
}
function utilityPark(){
 // Fictional public works yard on the east edge, away from the market district.
 for(let k of [0,1]){
  let x=293+k*15;box(x,0,154,13,1.3,13,'80796b',0,true);box(x,1.31,154,12,.03,12,'49797e');box(x,1.36,154,1,.16,13,'adb6ab')
 }
 box(292,0,136,12,2.8,6,'b79e7e',0,true);
 for(let k=0;k<6;k++){let x=286+2*k;box(x,2.8,136,.3,2.2,.31,'484648');box(x,4.5,136,.75,.3,.58,'988b77')}
 box(293,5,136,15,.2,.25,'4f4d4a');
 places.push({x:282,z:145,id:'waterworks',kind:'visit',name:'Waterworks & substation',short:'Works',district:'Camp',action:'Visit utility yard'})
}
function processDistricts(dt){
 if((processDistricts.next-=dt)>0)return;
 processDistricts.next=2;
 let rush=busyHour(),here=nearestStreet(player.x,player.z).r.district;
 for(let [key,d] of districts){
  let jam=traffic.reduce((n,t)=>n+(t.r.district===key&&t.pose&&t.speedNow<1?1:0),0);
  d.noise=Math.min(100,26+jam*3+22*rush);d.school=clamp(58+d.care*3-d.noise*.16,0,100);
  d.crime=clamp(39-d.school*.25-d.care*4+d.noise*.19,0,100);
  d.value=clamp(d.value*.92+.08*(58+d.school*.39-d.noise*.33-d.crime*.32+d.care*6),0,100)
 }
 const d=districts.get(here);if(d)d.visits++
}
function civicAction(amt=1){
 let d=districts.get(nearestStreet(player.x,player.z).r.district);if(d)d.care=Math.min(10,d.care+amt)
}
function drawActivity(inView){
 for(let shop of shopRows){
  if(!inView(shop,9)||dist(player,shop)>46)continue;
  let d=districts.get(shop.area),rating=d.value+urbanRand(shop.uid)*28+d.care*4,{B}=shop;
  if(rating<45)for(let k=0;k<4;k++)B(0,.21+k*.48,shop.d*.5+.19,shop.w*.7,.35,.1,k%2?'92674c':'7d6043');
  if(rating>72){B(0,2.35,shop.d*.5+.97,shop.w,.22,.23,'e6aa59');B(0,2.23,shop.d*.5+.94,shop.w*.91,.07,.08,[2,.97,.51])}
 }
}
function districtPanel(){
 let name=nearestStreet(player.x,player.z).r.district,d=districts.get(name);
 let stats=d?'Land value '+Math.round(d.value)+'  ·  Noise '+Math.round(d.noise)+'\nEducation '+Math.round(d.school)+'  ·  Crime '+Math.round(d.crime):'Outer district';
 workPanel(name,stats+'\nFictional game indicators out of 100. Deliveries and city work support the neighbourhood.',[['Find a bus',busGuide],['Visit utilities',()=>setPoint(get('waterworks'))]])
}
function busyHour(){const h=(time%1440)/60;return h>7&&h<10||h>17&&h<20?1:0}
