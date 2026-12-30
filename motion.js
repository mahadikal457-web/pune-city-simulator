let follow={},lastBell=-20;
function resetFollow(){follow={}}
function skyMenu(){
 workPanel('Weather & light','The clock keeps running. Choose a setting for this visit.',[
  ['Golden hour',()=>time+=(1069-time%1440+1440)%1440],['Morning',()=>time+=(475-time%1440+1440)%1440],['Night',()=>time+=(1270-time%1440+1440)%1440],
  ['Monsoon rain',()=>{weather='Rain';spring=0}],['Clear summer',()=>{weather='Clear';spring=1}],
  ['Clear & green',()=>{weather='Clear';spring=0}],
  ['Sun shadows · '+(shadowsEnabled?'on':'off'),()=>{shadowsEnabled=!shadowsEnabled;v16.shadows();autoShadow=true;toast(quality==='Low'||soft?'Shadows require WebGL and Balanced or higher':'Shadows '+(shadowsEnabled?'on':'off'))}]
 ])
}
function follow11(eye,aim,dt,close,inside,aspect){
 let mode=ride?'ride'+ride.view:inside?'inside':close?'face':vehicle?'chase':'walking';
 if(inside||ride&&!ride.view||mode!==follow.mode||Math.hypot(eye[0]-follow.x,eye[2]-follow.z)>6){
  follow={x:eye[0],y:eye[1],z:eye[2],mode,fov:1}
 }
 let f=1-Math.exp(-dt*(close||life.drag?29:vehicle?12:18));
 let gain=ride?.028:vehicle?.115*Math.min(1,Math.abs(player.speed)/25):!close&&Math.abs(player.speed)>5?.069:0;
 follow.fov+=(1+gain-follow.fov)*(1-Math.exp(-dt*5));
 follow.x+=f*(eye[0]-follow.x);follow.z+=f*(eye[2]-follow.z);follow.y+=f*(eye[1]-follow.y);
 if(!ride&&!inside&&(obstacle(follow.x,follow.z,.25,1.05)||!vehicle&&!close&&Math.hypot(eye[0]-player.x,eye[2]-player.z)<.5)){follow.x=eye[0];follow.z=eye[2]}
 eye[0]=follow.x;eye[2]=follow.z;eye[1]=follow.y;
 if(!vehicle&&!ride&&!close)eye[1]+=.028*Math.cos(2*walkPhase)*strideBlend+.33*life.height;
 const lens=perspective(aspect),zoom=follow.fov*(aspect<.85&&!close&&!ride?1.16:1);lens[0]/=zoom;lens[5]/=zoom;
 return mul(lens,look(eye,aim))
}
let shown16=[];
// Keep the active task visible. Ordinary signs should not show through a building.
function streetHidden(p,range){
 for(let i=2;i<range-2.5;i+=1.8){
  const x=player.x+(p.x-player.x)*i/range,z=player.z+(p.z-player.z)*i/range;
  for(const b of blocks.get(cell(x,z))||[]){
   if(b.w>4&&b.d>4&&Math.abs(x-b.x)<b.w*.5&&Math.abs(z-b.z)<b.d*.5)return true
  }
 }
 return false
}
function warmMarker(p,pickup){
 // Broken amber edge and a narrow inner rim leave the pavement visible.
 const radius=pickup?1.52:1.27;
 const point=(a,r)=>[p.x+Math.sin(a)*r,.087,p.z+Math.cos(a)*r];
 for(let i=0;i<20;i++){
  const a=i*Math.PI/10,b=a+.293;
  quad(point(a,radius),point(b,radius),point(b,radius-.08),point(a,radius-.08),[1.5,pickup?.52:.26,.12])
 }
}
function labelStreet(m,close){
 for(let label of shown16){label.style.display='none';label.className='world-label'}
 shown16.length=0;
 if(servicing||ride||scenic||close)return;
 const dest=target(),small=compact(),candidates=[],occupied=[];
 const top=small?(innerHeight<480?79:134):104,bottom=innerHeight-(small?111:100);
 const dark=time%1440>=1080||time%1440<390;
 for(let p of places){
  if(p!==dest&&(Math.abs(p.x-player.x)>80||Math.abs(p.z-player.z)>80))continue;
  if(!canInteract(p)||p.vacated)continue;
  let range=dist(p,player),goal=p===dest,hook=p.id==='gateChai'&&!guidedWork&&role==='citizen';
  const stall=p.kind==='municipal',shop=p.id.startsWith('biz-');
  const food=p.kind==='food'||stall&&/tea|fruit|snack|chai|pav/i.test(p.name);
  const transit=p.kind==='bus'||p.kind==='metro'||p.id==='auto';
  const landmark=['region','visit','airport','mall'].includes(p.kind);
  const limit=goal?130:hook?46:landmark?(small?55:80):p.kind==='metro'?(small?40:60):
   transit?(small?30:42):food?(small?24:42):shop?(small?16:25):stall?(small?13:21):16;
  if(range>limit||citizenLife().quiet&&!goal&&range>12)continue;
  if(dark&&range<29&&(food||goal&&role==='citizen'&&activeTask()?.[0]===p.id))warmMarker(p,goal||hook);
  if(goal)junction(p.x,p.z,goal?1.36:.89,.102,goal?'ffc84b':p.kind==='bus'?'72dcbf':'ffae58');
  if(goal){
   const above=3.64+.084*Math.cos(life.clock*3);
   pyramid(p.x,above,p.z,.53,-.45,.53,goal?'ffd065':'ff9343',5)
  }
  let q=project(m,p.x,goal?3.98:hook?3.27:3.16,p.z);
  if(!q||q[2]>=1)continue;
  if(!goal&&!hook&&streetHidden(p,range))continue;
  let title=stall&&role!=='municipal'?p.name.replace(/ [0-9]+$/,''):p.short||p.name;
  if(p.kind==='region')title=(vehicle?'↱ ':range<9?'Walk in · ':'◇ ')+title;
  let txt=hook?'Delivery ₹95 · '+Math.ceil(range)+' m':title+(goal||range>10?' · '+Math.ceil(range)+' m':'');
  candidates.push({p,range,goal,hook,x:q[0],y:q[1],txt,sort:goal?-10:p.kind==='region'?-6:hook?-5:transit||landmark?range*.61:food?range*.78:range})
 }
 for(let {p,goal,hook,x,y,txt} of candidates.sort((a,b)=>a.sort-b.sort)){
  if(occupied.length>=(small?2:4))break;
  const w=Math.min(222,Math.ceil(txt.length*7.6)+30);
  if(small&&x>=0&&x<=innerWidth){
   const fitted=clamp(x,9+w/2,innerWidth-9-w/2);
   if(Math.abs(fitted-x)<46)x=fitted
  }
  const left=x-w/2,right=x+w/2;
  if(occupied.some(o=>o[3]===txt.split(' · ')[0])||left<8||right>innerWidth-8||!small&&(right>innerWidth-Math.min(322,innerWidth*.22)||left<221&&y<290))continue;
  for(let offset of [0,-36,36]){
   let b=y+offset;
   if(b-31<top||b>bottom||occupied.some(o=>o[1]+6>left&&o[0]-6<right&&Math.abs(o[2]-b)<34))continue;
   occupied.push([left,right,b,txt.split(' · ')[0]]);
   let el=p.label;el.textContent=txt;el.style.width=w+'px';el.style.left=x+'px';el.style.top=b+'px';
   el.className='world-label'+(goal?' target':hook?' offer':'');el.style.display='block';shown16.push(el);break
  }
 }
}
function placeHooks(){
 const h={id:'gateChai',kind:'food',name:'Wada Chai & Snacks',short:'Chai & vada pav',action:'Eat or take a delivery',x:-11.55,z:-16.94,district:'Shaniwar Peth'};
 places.push(h);gigs.push(['gateChai','temple','Collect chai at the fort','Hand over tea near Dagdusheth',95]);
 const p={x:h.x,z:h.z,a:-1.88,i:1};vendorSpots.push(p);h.stall=p;
 for(let r of roads)if(/Rasta Peth Road|Kasba Peth Lane/.test(r.name)){
  for(let t=17;t<r.length-12;t+=24){
   let q=roadPoint(r,t,r.width/2+r.walk-.48);
   if(places.some(x=>Math.hypot(q.x-x.x,q.z-x.z)<7)||solids.some(b=>Math.abs(q.x-b.x)<b.w/2+1.5&&Math.abs(q.z-b.z)<b.d/2+1.5))continue;
   vendorSpots.push({...q,a:q.a+Math.PI*.5,i:t%2?1:3})
  }
 }
}
function gateMenu(p){
 let opts=[['Order food or chai',()=>buyFood({...p,id:'garden'})]];
 if(!guidedWork&&role==='citizen')opts.unshift(['Collect delivery · ₹95',()=>{
  guidedWork=true;gigIndex=gigs.length-1;nextWork();phase=1;life.carryBag=true;toast('Deliver chai near Dagdusheth · ₹95')
 }]);
 workPanel(p.name,'Fresh vada pav and cutting chai',opts)
}
function bell(){
 if(role==='citizen'&&!guidedWork&&life.clock-lastBell>26&&dist(player,get('gateChai'))<19&&life.clock>.7){
  lastBell=life.clock;cityAudio.ring()
 }
}
function vehicleMotion(v){
 let {B,pt}=model(v.x,v.z,v.a),speed=Math.abs(v===vehicle?player.speed:v.pace||0);
 const bus=v.type==='bus',w=extents[v.type][0],l=extents[v.type][1];
 if(v.signal&&Math.floor(life.clock*3)%2)for(let k of [-1,1])B(.68*w*v.signal,bus?1.21:.81,k*(l-.13),.185,.12,.106,[2.7,.84,.2]);
 if(v.braking&&bus)for(let k of [-1,1])B(1.05*k,.86,4.538,.3,.22,.06,'ff4129');
 if(speed>6&&dist(player,v)<26&&weather!=='Rain'&&v.service!=='cycle'){
  let u=(life.clock*2+v.x*.017+40)%1;
  if(u<.7)B(.31,.16+.12*u,l+u*.86,.05+.09*u,.04+u*.1,.08+u*.11,'b1a590')
 }
}
function leanBike(v){
 const begin=dynamic.length;
 streetVehicle(v);
 if(!v.lean)return;
 let A=dynamic.data,s=Math.sin(v.a),c=Math.cos(v.a);
 for(let i=begin;i<dynamic.length;i+=6){
  let h=A[i+1]-.12;
  A[i]+=c*h*v.lean;A[i+2]-=s*h*v.lean;A[i+1]-=v.lean*v.lean*h*.5
 }
}
const spills=new Set();
function pedestrianImpact(h){
 if(!['auto','car','scooter'].includes(vehicle.type)||impactLock>0)return;
 let k=cell(h.x,h.z),power=Math.min(1,Math.abs(player.speed)/17);
 for(let j=-4096;j<=4096;j+=4096)for(let col=-1;col<=1;col++){
  for(let p of crowdCells.get(k+j+col)||[]){
   let u=(p.x-h.x)*h.c-(p.z-h.z)*h.s,v=(p.x-h.x)*h.s+(p.z-h.z)*h.c;
   if(p.animal||Math.abs(u)>h.w+.31||Math.abs(v)>h.l+.31||p.fall)continue;
   let side=Math.sign(u)||1,push=null;
   for(let dir of [side,-side])for(let d of [1.45,1.08,.82]){
    let lateral=dir*(h.w+.66+d*power),long=v-Math.sign(player.speed)*power*d;
    let x=h.x+lateral*h.c+long*h.s,z=h.z-lateral*h.s+long*h.c;
    if(footClear(x,z,p)&&!intersects(h,hull({x,z,a:0}),.28)){push={x,z};break}
   }
   p.fall={t:0,from:[p.x,p.z],push:push||{x:p.x,z:p.z},side,roll:power};
   p.walk=false;spills.add(p);crowdCells.get(p.cell).delete(p);
   impactShake=.35+power*.65;impactLock=.19+.24*power;vehicle.damage=Math.min(1,(vehicle.damage||0)+power*.04);
   player.speed*=.26;cityAudio.crash(.1+power*.28);rep=Math.max(0,rep-5);
   toast('Pedestrian collision · Reputation −5');return
  }
 }
}
function recoverPeople(dt){
 for(let p of spills){
  let f=p.fall;f.t+=dt;let u=1-Math.pow(1-Math.min(1,f.t/.46),2);
  p.x=f.from[0]*(1-u)+f.push.x*u;p.z=f.from[1]*(1-u)+f.push.z*u;
  if(f.t>1.65&&!f.up){let q=footpathSpace(p)||findSpace(p);if(q){f.up=f.t;p.x=q.x;p.z=q.z;moveBody(p,p.x,p.z)}}
  if(f.up&&f.t>f.up+.72){p.fall=null;p.wait=.6;spills.delete(p)}
 }
}
function drawFalls(){
 for(let p of spills){
  let f=p.fall,b=dynamic.length,a=f.up?Math.max(0,1-(f.t-f.up)/.72):Math.min(1,f.t/.4);
  person(p.x,p.z,p.a,'a3634b',0,false,p.id||0);
  let data=dynamic.data,tilt=a*1.42*f.side,C=Math.cos(tilt),S=Math.sin(tilt);
  for(let i=b;i<dynamic.length;i+=6){
   let dx=data[i]-p.x,y=data[i+1]-.12;
   data[i]=p.x+dx*C-(y-.65)*S;data[i+1]=Math.max(.07,.125+y*C+dx*S+.135*a+.21*Math.sin(a*Math.PI))
  }
 }
}
