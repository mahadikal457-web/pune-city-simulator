// Street geometry and lightweight NPC simulation.
const roads=GEO.roads.map(r=>({...r,segments:[],length:0}));
const roadSegments=[];
for(const r of roads){for(let i=1;i<r.p.length;i++){let [ax,az]=r.p[i-1],[bx,bz]=r.p[i],dx=bx-ax,dz=bz-az,L=Math.hypot(dx,dz);if(!L)continue;let seg={r,ax,az,bx,bz,L,dx:dx/L,dz:dz/L,nx:dz/L,nz:-dx/L,start:r.length};r.segments.push(seg);roadSegments.push(seg);r.length+=L;}}
const stById=Object.fromEntries(GEO.stations.map(s=>[s.id,s]));
function nearestStreet(x,z){let best=null,min=Infinity;for(const s of roadSegments){const along=Math.max(0,Math.min(s.L,(x-s.ax)*s.dx+(z-s.az)*s.dz)),px=s.ax+s.dx*along,pz=s.az+s.dz*along,dd=Math.hypot(x-px,z-pz);if(dd<min){min=dd;best={...s,px,pz,dd,along};}}return best;}
function roadPoint(r,d,offset=0){d=((d%r.length)+r.length)%r.length;let s=r.segments.find(s=>d<=s.start+s.L)||r.segments.at(-1),t=d-s.start;return {x:s.ax+s.dx*t+s.nx*offset,z:s.az+s.dz*t+s.nz*offset,a:Math.atan2(-s.dx,-s.dz),s};}
function strip(ax,az,bx,bz,w,y,c){let dx=bx-ax,dz=bz-az,l=Math.hypot(dx,dz)||1,nx=dz/l*w/2,nz=-dx/l*w/2;quad([ax+nx,y,az+nz],[bx+nx,y,bz+nz],[bx-nx,y,bz-nz],[ax-nx,y,az-nz],color(c));}
function lineOffset(s,off,t0,t1,w,y,c){strip(s.ax+s.dx*t0+s.nx*off,s.az+s.dz*t0+s.nz*off,s.ax+s.dx*t1+s.nx*off,s.az+s.dz*t1+s.nz*off,w,y,c)}
function junction(x,z,width,y,c){let n=12;for(let i=0;i<n;i++){let a=i*Math.PI*2/n,b=(i+1)*Math.PI*2/n;tri([x,y,z],[x+Math.cos(a)*width/2,y,z+Math.sin(a)*width/2],[x+Math.cos(b)*width/2,y,z+Math.sin(b)*width/2],color(c))}}
function staticStall(x,z,a,i){let c=['b24845','e0ad3d','4a9d83','456c9b','ca7844'][i%5],co=Math.cos(a),si=Math.sin(a);const B=(u,y,v,w,h,d,col)=>box(x+u*co+v*si,y,z-u*si+v*co,w,h,d,col,a);B(0,.18,0,2.4,.95,1.6,'73594a');B(0,1.13,0,2.7,.13,1.9,'b29d75');for(let xx of [-1.15,1.15])for(let zz of [-.72,.72])B(xx,.85,zz,.12,2,.12,'695f50');if(!soft&&Math.hypot(player.x-x,player.z-z)<19)B(0,2.718,-.64,3.1,.19,1.23,c);else B(0,2.72,0,3.1,.21,2.5,c);
 if(soft||Math.hypot(player.x-x,player.z-z)>=19)for(let k=-3;k<=3;k++)B(.43*k,2.47,1.21,.43,.32,.11,k%2===0?c:'ffedbc');
 B(0,2.39,.87,.23,.21,.23,[2.52,.92,.46]);B(0,.04,0,1.9,.25,1.36,'353330');for(let k=-1;k<=1;k++){B(k*.76,1.27,0,.55,.3,.9,['e2af36','93b885','e3774b'][i%3])}B(0,.2,.97,2.1,.15,.3,'403d38');
 if(Math.hypot(player.x-x,player.z-z)<19){
  if(!soft)streetKitchen(x,z,a,i);
  for(let k=-3;k<=3;k++)for(let n=0;n<2;n++)B(k*.29,1.51+n*.11,.32-n*.29,.211,.19,.23,['fbb529','e56524','9fbe32'][(k+3+n)%3]);
  for(let j of [-1,1])for(let k of [-1,1])B(j*.871,.02,.68*k,.29,.4,.252,'2b2431')
 }}
const vendorSpots=[];
// Search the verge at placement time, including the other arms of junctions.
function vergePoint(x,z,r,clear=()=>true){
 for(let k=0;k<=36;k++){
  let n=k?32:1;
  for(let j=0;j<n;j++){
   let u=x+.5*k*Math.cos(j*2*Math.PI/n),v=z+.5*k*Math.sin(j*2*Math.PI/n);
   if(pavementGap(u,v)>=r&&clear(u,v))return {x:u,z:v}
  }
 }
 return {x,z}
}
function buildRoads(){
 plane(-200,-140,3300,2850,'ae9664',-.06);
 for(let x=-415;x<365;x+=19)for(let z=-247;z<238;z+=19)surface([x,-.052,z],[x+19,-.052,z],[x+19,-.052,z+19],[x,-.052,z+19],15,1.17,0,.8,1,.18);
 for(const river of GEO.rivers)for(let i=1;i<river.length;i++){let [ax,az]=river[i-1],[bx,bz]=river[i];strip(ax,az,bx,bz,24,-.025,'638c92');strip(ax,az,bx,bz,30,-.04,'839a7a')}
 // Sidewalk band first, then asphalt and painted details; junctions have rounded corners.
 for(const s of roadSegments){let w=s.r.width,sw=s.r.walk;strip(s.ax,s.az,s.bx,s.bz,w+sw*2,.012,'aa9a86');for(let p of [[s.ax,s.az],[s.bx,s.bz]])junction(...p,w+sw*2,.013,'aa9a86');}
 for(const s of roadSegments){let w=s.r.width,sw=s.r.walk;pavement(s,0,w,.046,4);for(let sign of [-1,1])pavement(s,sign*(w/2+sw/2),sw,.018,5);for(let p of [[s.ax,s.az],[s.bx,s.bz]])junction(...p,w,.044,'41484b');for(let side of [-1,1]){lineOffset(s,side*(w/2+.12),0,s.L,.28,.05,'c6bc9e');lineOffset(s,side*(w/2+sw*.7),0,s.L,.13,.029,'d1c1a8');for(let t=5;t<s.L-2;t+=4){lineOffset(s,side*(w/2+sw/2),t,t+.10,sw-.3,.026,'918574')}if(s.r.name==="Fergusson College Road"){lineOffset(s,side*(w/2+1.25),3,s.L-3,1.4,.031,'ad6450');for(let t=6;t<s.L-4;t+=7){const p=roadPoint(s.r,s.start+t,side*(w/2+.8));if(pavementGap(p.x,p.z)<.4)continue;addFixture(p.x,p.z,.23,.23,0,.57);box(p.x,0,p.z,.22,.58,.22,'6a6b61');box(p.x,.38,p.z,.24,.13,.24,'d9d3b9')}}}
  for(let t=4;t<s.L-4;t+=10){if(s.r.oneway){lineOffset(s,-w/6,t,Math.min(s.L,t+4),.18,.055,'d5d5c5');lineOffset(s,w/6,t,Math.min(s.L,t+4),.18,.055,'d5d5c5')}else lineOffset(s,0,t,Math.min(s.L,t+4),.137,.055,'c6b37f');}
 }
 // Zebra crossings, bollards and street lamps where the geometry meets.
 const visited=new Set();
 for(const s of roadSegments){for(let t of [2,s.L-2]){let p=roadPoint(s.r,s.start+t);let key=Math.round(p.x/8)+','+Math.round(p.z/8);if(visited.has(key))continue;visited.add(key);if(s.r.width<7.2||Math.abs(p.x)>300||p.z<-230)continue;zebras17.push({x:p.x,z:p.z,width:s.r.width,dx:s.dx,dz:s.dz});for(let side=-s.r.width/2+1;side<s.r.width/2;side+=1.7)lineOffset(s,side,Math.max(0,t-1.5),Math.min(s.L,t+1.5),.72,.062,'bbb9ae');}
  for(let t=14;t<s.L-7;t+=29){let p=roadPoint(s.r,s.start+t,s.r.width/2+s.r.walk-.75);if(inYard(p.x,p.z)||pavementGap(p.x,p.z)<.44||Math.hypot(p.x+10,p.z+19)<8)continue;addFixture(p.x,p.z,.25,.25);lamps.push(p);if(s.r.busy>.65){let q=roadPoint(s.r,s.start+t,-s.r.width/2-s.r.walk+.6);if(!inYard(q.x,q.z)&&pavementGap(q.x,q.z)>.58)tree(q.x,q.z,.8)}}
 }
}
function roadBuildings(special){
 const lots=[];
 // These shops are axis aligned. Use their projected half-depth on diagonal streets.
 function fits(x,z,w,d,r){
  if(special.some(a=>Math.hypot(x-a.x,z-a.z)<a.r+Math.max(w,d)/2)||
     GEO.stations.some(a=>Math.hypot(x-a.x,z-a.z)<17||Math.hypot(x-a.entryX,z-a.entryZ)<16)||
     lots.some(a=>Math.abs(x-a.x)<(w+a.w)/2+1.2&&Math.abs(z-a.z)<(d+a.d)/2+1.2))return false;
  const n=nearestStreet(x,z);
  if(!r.market&&r!==roads[0])return n.dd>n.r.width/2+n.r.walk+Math.max(w,d)*.58;
  // Check all four sides against other streets too, especially at junctions.
  if(n.r!==r)return false;
  for(let a of [-1,-.5,0,.5,1])for(let b of [-1,-.5,0,.5,1]){
   if(Math.max(Math.abs(a),Math.abs(b))!==1)continue;
   let q=nearestStreet(x+a*w/2,z+b*d/2);
   if(q.dd<q.r.width/2+q.r.walk+.35)return false
  }
  return true
 }
 for(const r of roads){
  if(r.landscape)continue;
  const central=r.length<500&&r.district!=='Pimpri–Chinchwad',spacing=central?17:24;
  for(let t=spacing*.6;t<r.length-spacing*.45;t+=spacing)for(let side of [-1,1]){
   const w=central?12+rnd()*3:11+rnd()*5,d=central?12+rnd()*3:13+rnd()*5;
   const s=roadPoint(r,t).s,half=(Math.abs(s.nx)*w+Math.abs(s.nz)*d)*.5;
   const setback=r.market?half+.65:r===roads[0]?half+1.35:central?10:11;
   const p=roadPoint(r,t,side*(r.width*.5+r.walk+setback));
   if(p.x>450&&p.z< -480||p.z< -340&&p.x<0&&Math.floor(t/spacing)%3!==0||!fits(p.x,p.z,w,d,r))continue;
   lots.push({x:p.x,z:p.z,w,d});
   if(rnd()<.12)tree(p.x,p.z,1.3);
   else building(p.x,p.z,w,d,central?6+Math.floor(rnd()*4)*3:5+Math.floor(rnd()*3)*3)
  }
 }
 const fc=roads[0];
 for(let d=17,i=0;d<fc.length-12;d+=8.5,i++){let side=i%3===0?1:-1,p=roadPoint(fc,d,side*(fc.width/2+3.6));if(GEO.stations.some(s=>Math.hypot(s.x-p.x,s.z-p.z)<8))continue;vendorSpots.push({...p,i});}
 // Additional fruit / clothing stalls beside Mandai and Fashion Street.
 for(const name of ["Mahatma Phule Mandai Road","Mahatma Gandhi Road"]){let r=roads.find(r=>r.name===name);for(let d=12,i=0;d<r.length-12;d+=15,i++){let p=roadPoint(r,d,r.width/2+r.walk-1);vendorSpots.push({...p,i})}}
}
function addStationsToPlaces(places){
 for(const s of GEO.stations){let n=nearestStreet(s.x,s.z),side=s.id==='civil'||s.id==='mandai'?-1:1;// At district boundaries use the approach on the station's own street.
 if(s.district){
  const seg=roadSegments.find(q=>q.r.district===s.district&&q.ax===s.x&&q.az===s.z);
  if(seg)n={...seg,px:s.x+seg.dx*12,pz:s.z+seg.dz*12}
 }
 let offset=n.r.width/2+n.r.walk+1.3;s.entryX=n.px+n.nx*offset*side;s.entryZ=n.pz+n.nz*offset*side;s.entryA=Math.atan2(-n.dx,-n.dz);if(s.id==="kasba")s.entryZ+=11;let safe=vergePoint(s.entryX,s.entryZ,2.65);s.entryX=safe.x;s.entryZ=safe.z;let lines=Object.entries(GEO.lines).filter(([_,l])=>l.ids.includes(s.id)).map(([id])=>id);s.lines=lines;places.push({id:'metro-'+s.id,name:s.name+' Metro',short:s.id==='civil'?'CIVIL COURT':s.id==='mandai'?'MANDAI':s.name.toUpperCase(),x:s.entryX,z:s.entryZ,kind:'metro',station:s,district:s.district||n.r.district,alias:lines.map(k=>GEO.lines[k].name).join(' ')+(s.district?.startsWith('Hinjewadi')?' Hinjewadi Hinjawadi':''),action:'Enter '+s.name+' Metro',desc:lines.map(k=>GEO.lines[k].name).join(' / ')})}
}
function buildMetroSurface(){
 for(const [id,l] of Object.entries(GEO.lines)){for(let i=1;i<l.ids.length;i++){let a=stById[l.ids[i-1]],b=stById[l.ids[i]];if(id==='purple'&&(l.underground.includes(a.id)||l.underground.includes(b.id)))continue;let dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz),ang=Math.atan2(dx,dz);box((a.x+b.x)/2,8.3,(a.z+b.z)/2,5.8,1.15,len,'8b8e8a',ang);for(let off of [-1.45,1.45])box((a.x+b.x)/2+dz/len*off,9.48,(a.z+b.z)/2-dx/len*off,.12,.16,len,'4d5152',ang);for(let t=12;t<len;t+=29){let x=a.x+dx*t/len,z=a.z+dz*t/len;let foot=vergePoint(x,z,1.45);
 if(foot.x!==x||foot.z!==z){
  let span=Math.hypot(foot.x-x,foot.z-z);
  box((x+foot.x)/2,7.4,(z+foot.z)/2,1.8,.9,span+1.7,'a4a5a0',Math.atan2(foot.x-x,foot.z-z));
  x=foot.x;z=foot.z
 }
 addFixture(x,z,1.7,1.7);box(x,0,z,1.7,8.35,1.7,'a4a5a0');box(x,7.4,z,4.8,1,2.2,'a4a5a0',ang)}}}
 for(const s of GEO.stations){let elevated=s.lines.includes('pink')||s.lines.includes('aqua')||!GEO.lines.purple.underground.includes(s.id),c=s.lines.includes('pink')?'c83477':s.lines.includes('aqua')?'389bb0':'7859ad';let x=s.entryX,z=s.entryZ,a=s.entryA;box(x,.05,z,4.6,.20,5.8,'b9c1bd',a);box(x,0,z,4.6,3.7,.5,'87939a',a);for(let i=-1;i<=1;i+=2)box(x+i*2,0,z,.35,3.6,.35,'d0d2ce',a);box(x,3.4,z,5.7,.45,6,c,a);box(x,2.7,z-2.7,4.1,.75,.12,c,a);if(elevated){box(s.x,9.5,s.z,13,.4,20,'b7b9b6',a);for(let side of [-1,1]){box(s.x+side*5,9.7,s.z,.2,3.2,20,'9aa5aa',a);box(s.x+side*4,12.8,s.z,3, .35,20,'e1e4df',a)}box(s.x,13.1,s.z,13,.55,21,c,a)}
 else{for(let i=0;i<5;i++)box(x,.05+i*.14,z-1.8+i*.56,3.8,.14,.55,'b8c1bb',a);}
 }
}
function newTraffic(){const traffic=[];for(const r of roads){let count=Math.max(2,Math.min(32,Math.round(r.length*(r.busy>.75?.1:.044))));if(r.name==='Fergusson College Road')count=43;else if(r.busy>.74)count=Math.ceil(count*1.25);for(let i=0;i<count;i++){let dir=r.oneway?(r.name==='Jangli Maharaj Road'?-1:1):i%2?1:-1,lane=r.oneway?(i%3-1)*r.width*.27:dir*r.width*.238,type=i%15===0&&r.width>7?'bus':i%4===1?'auto':i%3!==0?'scooter':'car';traffic.push({r,p:((i+(.25+rnd()*.6))*r.length/count)%r.length,dir,lane,speed:type==='bus'?8:10+rnd()*7,type,c:['bfc6c3','6a929c','a84c42','d3af76','586d7e','263439','ae4233'][i%7],rider:['3c7a99','d1aa60','8d5350','ded3b3'][i%4]})}}return traffic;}
function newPedestrians(){let p=[];for(const r of roads){if(r.busy<.5)continue;let n=r.name==='Fergusson College Road'?60:Math.min(49,Math.round(r.length*(r.busy>.73?.133:.083)));for(let i=0;i<n;i++){let side=i%2?1:-1;p.push({r,p:rnd()*r.length,off:side*(r.width/2+1.8+rnd()*Math.max(.4,r.walk-2.1)),dir:i%2?1:-1,speed:.75+rnd()*.6,c:['df9f4e','bd7d65','788f9f','b9b1a0','9a634c','e5c67d','646c94'][i%7]})}}return p;}
function pedestrianPose(p){let q=roadPoint(p.r,p.p,p.off);q.a+=p.dir<0?Math.PI:0;return {...q,c:p.c}}
function drawSurfaceTrains(player){let now=performance.now()/1000;for(const [id,l] of Object.entries(GEO.lines)){let lineSegments=[];for(let i=1;i<l.ids.length;i++){let a=stById[l.ids[i-1]],b=stById[l.ids[i]];if(id==='purple'&&(l.underground.includes(a.id)||l.underground.includes(b.id)))continue;let len=Math.hypot(b.x-a.x,b.z-a.z);lineSegments.push({a,b,len});}let total=lineSegments.reduce((a,b)=>a+b.len,0);for(let k=0;k<3;k++){let d=((now*19+k*total/3)%total+total)%total,seg=lineSegments[0];for(let s of lineSegments){seg=s;if(d<=s.len)break;d-=s.len;}let dx=(seg.b.x-seg.a.x)/seg.len,dz=(seg.b.z-seg.a.z)/seg.len,x=seg.a.x+dx*d,z=seg.a.z+dz*d;if(Math.hypot(x-player.x,z-player.z)>165)continue;let a=Math.atan2(dx,dz);for(let j=-1;j<=1;j++){let cx=x+dx*j*9,cz=z+dz*j*9;metroCoach(cx,cz,a,id==='pink'?'pink':id==='aqua',j);}}}}

// Two low-poly skyline layers. South is +Z. Keep this background outside
// the local street detail radius and out of the collision and routing grids.
const hillBands=[0,1].map(layer=>{
 const sections=[];
 for(let i=0;i<96;i++){
  const a=i*Math.PI/48,s=Math.sin(a),c=Math.cos(a);
  const parvati=Math.pow(Math.max(0,c*.96-s*.28),24);
  const vetal=Math.pow(Math.max(0,-s*.98-c*.2),10);
  const peak=21+49*parvati+63*vetal+8*Math.sin(7*a+layer)+3*Math.cos(31*a)+6*Math.sin(13*a);
  const radius=(layer?282:371)+12*Math.cos(a*9);
  sections.push([s*radius,(layer?.73:1.14)*peak,c*radius])
 }
 return sections
});
function skyline(eye){
 for(let k=0;k<2;k++){
  const ridge=hillBands[k],cx=eye[0]*.96,cz=eye[2]*.97;
  const point=(v,y,scale)=>[cx+scale*v[0],y,cz+scale*v[2]];
  for(let i=0;i<ridge.length;i++){
   const a=ridge[i],b=ridge[(i+1)%ridge.length],h=point(a,a[1],1),g=point(b,b[1],1);
   const low=point(a,-8,.93),end=point(b,-8,.93);
   const face=point(a,a[1]*.53,.95);
   const tint=color(k?'537257':'667f83');
   tri(low,end,face,shade(tint,.76));tri(face,end,g,shade(tint,.89));tri(face,g,h,shade(tint,.98+.09*Math.sin(i)))
  }
 }
}

// Street-side gateways share their addresses with navigation and bus arrivals.
function routeBoard(index,x,y,z,a,width,height){
 const {pt}=model(x,z,a),r=width*.5;
 surface(pt(-r,y,0),pt(r,y,0),pt(r,y+height,0),pt(-r,y+height,0),15,1.07,(index%2*252+1)/505,(Math.floor(index/2)*24+1)/505,250/505,22/505)
}
function regionalFronts(){
 for(const site of regionSites){
  const s=nearestStreet(site.x,site.z),bus=busStops[site.bus];
  let gate;
  outer:for(const shift of [0,4,-4,8,-8,13,-13,19,-19,26,-26])for(const side of [1,-1]){
   const at=s.start+s.along+shift;
   if(at<3||at>s.r.length-3)continue;
   const p=roadPoint(s.r,at,side*(s.r.width/2+s.r.walk+.7));
   if(pavementGap(p.x,p.z)<3||obstacle(p.x,p.z,1.3)||places.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<7))continue;
   gate={x:p.x,z:p.z,a:p.a+side*Math.PI/2};break outer
  }
  if(!gate)gate={x:site.x,z:site.z,a:bus.a};
  Object.assign(site,gate,{kind:'region',district:s.r.district,short:site.name,action:'Enter '+site.name});
  places.push(site);bus.siteId=site.id;
  const {B,pt}=model(site.x,site.z,site.a),tone=['9c4b32','226045','17718a','275185','275185','92552e','397351'][site.region];
  for(const i of [-1,1]){
   B(i*2,0,0,.4,3.6,.48,'f3e3bd');let q=pt(i*2,0,0);
   insertBlock({x:q[0],z:q[2],w:.4,d:.5,a:site.a})
  }
  B(0,2.98,0,4.8,.88,.68,tone);B(0,3.87,0,5,.14,.91,'ffbb53');
  for(let d of [-1,1]){
   const q=pt(0,3.13,d*.36);
   routeBoard(regionSites.indexOf(site),q[0],q[1],q[2],site.a+(d<0?Math.PI:0),4.5,.55)
  }
  junction(site.x,site.z,3,.065,'daa559');junction(site.x,site.z,2.74,.069,tone)
 }
 for(const r of roads)if(r.landscape){
  for(let t=22;t<r.length-10;t+=39)for(const side of [-1,1]){
   const {x,z,a}=roadPoint(r,t,side*29);
   if(nearestStreet(x,z).dd<25||obstacle(x,z,10))continue;
   if(['green','valley'].includes(r.landscape)){
    tree(x,z,1.25);tree(x+5,z-4,.9);
    if(r.landscape==='valley'&&side===1)junction(x,z,28,-.024,'488898');
    else {
     let rim=(j,u)=>[x+Math.sin(j)*12*u,(1-u*u)*(7+2*Math.sin(j*3+t))-.1,z+Math.cos(j)*12*u];
     for(let j=0;j<16;j++){
      const a=j*Math.PI/8,b=(j+1)*Math.PI/8;
      quad(rim(a,1),rim(b,1),rim(b,.62),rim(a,.62),color('597649'));
      quad(rim(a,.62),rim(b,.62),rim(b,.22),rim(a,.22),color('69834e'));
      tri(rim(a,.22),rim(b,.22),[x,7,z],color('769057'))
     }
    }
    continue
   }
   const office=r.landscape==='campus',h=office?15+(t*7%19):8;
   box(x,0,z,17,h,15,office?(side===1?'497589':'386177'):'98776a',a);
   insertBlock({x,z,w:17,d:15,a});
   for(let y=3;y<h;y+=office?4:6)box(x,y,z,17.3,.54,15.25,'c3d3d2',a);
   box(x,h,z,17.6,.6,15.6,office?'e1e0d5':'b96044',a)
  }
 }
}

// A permanent counter on the FC Road pavement. Extra diners arrive for the last scene.
function drawCorner(eye){
 if(Math.abs(eye[0]+190)>48||Math.abs(eye[2])>110)return;
 const v=venture(),n=v.step,b=box;
 if(Math.abs(eye[2]+43)<44){
  const x=-191.35,z=-43;
  b(x,.12,z,1.03,.79,2.55,'2b6764');b(x,.91,z,1.19,.09,2.63,'d09e6c');
  for(let side of [-1,1])b(x-.44,1,z+side*1.23,.07,1.37,.07,'70402a');
  for(let k=-4;k<=4;k++)b(x,2.35,z+k*.33,1.86,.12,.33,k%2?'df683b':'fff0bf');
  for(let k=-2;k<=2;k++)for(let j=0;j<(n>=8?3:2);j++)b(x+.15,1+j*.14,z+k*.47,.3,.13,.29,j%2?'8eacb0':'dfebe5');
  b(x-.22,1,z+.44,.29,.45,.36,'c47b31');
  for(let k=-4;k<=4;k++){
   const h=2.24-.24*Math.cos(k*.33);
   b(x+.73,h,z+k*.28,.12,.14,.13,k%2?'ffb43c':'bd4124');
   b(x+.73,h+.12,z+k*.28,.02,2.39-h,.02,'72472c')
  }
  for(let j=0;j<3;j++){
   const steam=(life.clock*.6+.33*j)%1;
   pyramid(x-.22+Math.sin(steam*5)*.04,1.46+steam*.52,z+.44,.064-.042*steam,.082,.05,'fff0d2',5)
  }
  if(roundData()?.partner)for(let j=0;j<Math.min(6,roundData().share);j++)b(x+.53,.36,z-1+j*.36,.026,.25,.2,'ffcb5a');
  person(-190.48,-42.7,-1.45,'bc5932',0,false,3);
  if(v.on&&n===8){person(-190,-44.9,-1.9,'366ba1',0,false,2);person(-190,-41,0,'277460',0,false,4)}
  if(v.ending===3)for(let j=0;j<4;j++)b(x+.53,.32,z+j*.5-.8,.06,.43,.37,'e5aa49')
 }
 if(hasCast()){
  const p=castTarget();
  if(p.z>0&&Math.abs(eye[2]-58)<45){person(p.x-.46,p.z,Math.PI*.85,'28757d',0,false,2);b(p.x-.48,.83,p.z-.29,.34,.3,.24,'be8548')}
  if(dist(player,p)<65){junction(p.x,p.z,1.07,.15,'f9bc55');pyramid(p.x,3.1+.12*Math.sin(life.clock*3),p.z,.57,-.65,.57,'ffc448',6)}
 }
}
