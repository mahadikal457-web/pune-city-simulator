// V6 street fixtures and spatial queries. Cells contain only nearby obstructions.
const blocks=new Map(),crowdCells=new Map(),extras=[],staff=[],stops=[],cafes=[];
const cell=(x,z)=>Math.floor(x/8)+4096*Math.floor(z/8);
function insertBlock(b){
 const span=(b.w+b.d)*.5+2;
 for(let i=Math.floor((b.x-span)/8);i<=Math.floor((b.x+span)/8);i++)
 for(let j=Math.floor((b.z-span)/8);j<=Math.floor((b.z+span)/8);j++){
  let k=i+4096*j;if(!blocks.has(k))blocks.set(k,[]);blocks.get(k).push(b)
 }
}
function obstacle(x,z,r=.33,height=0){
 for(const b of blocks.get(cell(x,z))||[]){
  if(b.site?.gone||b.low&&height>b.low)continue;
  let dx=x-b.x,dz=z-b.z;
  if(b.a){const c=Math.cos(b.a),s=Math.sin(b.a);[dx,dz]=[c*dx-s*dz,s*dx+c*dz]}
  if(Math.abs(dx)<b.w/2+r&&Math.abs(dz)<b.d/2+r)return true
 }
 return x<minX+r||x>maxX-r||z<minZ+r||z>maxZ-r
}
function crowdNear(x,z,r,ignore){
 let k=cell(x,z);
 for(let row=-4096;row<=4096;row+=4096)for(let col=-1;col<=1;col++){
  const group=crowdCells.get(k+row+col);if(!group)continue;
  for(let o of group)if(o!==ignore&&(o.x-x)**2+(o.z-z)**2<r*r)return true
 }
 return false
}
function moveBody(o,x,z){
 let key=cell(x,z);
 if(o.cell!==key||!crowdCells.get(key)?.has(o)){
  crowdCells.get(o.cell)?.delete(o);
  if(!crowdCells.has(key))crowdCells.set(key,new Set);
  crowdCells.get(key).add(o);o.cell=key
 }
 o.x=x;o.z=z
}
function footClear(x,z,ignore,hero=false){
 return !obstacle(x,z,.325,hero?life.height:0)&&!crowdNear(x,z,.69,ignore)&&
 (hero||dist({x,z},player)>.76)&&!contact(hull({x,z,a:0}),null,.07)
}
function findSpace(o,hero=false){
 for(let i=0;i<180;i++){
  let d=.084*i,t=2.4*i,x=o.x+d*Math.sin(t),z=o.z+d*Math.cos(t);
  if(footClear(x,z,null,hero))return {x,z}
 }
}
function addFixture(x,z,w,d,a=0,low=0){extras.push({x,z,w,d,a,low})}
function cityFixtures(){
 for(let o of trees)addFixture(o.x,o.z,.44*o.size,.44*o.size);
 for(let o of vendorSpots)extras.push({x:o.x,z:o.z,w:2.55,d:1.83,a:o.a,site:o.site});
 for(let [x,z] of [[-6,-35],[-12,-34],[-1,-38]])addFixture(x,z,2.6,1.87,-.26);
 for(let [x,z,d] of [[9,-47,8],[9,-11,8],[41,-47,8],[41,-11,8],[8,-38,7],[8,-18,7],[9,-28,7]])addFixture(x,z,d,z===-28?14:d);
 for(let i=0;i<5;i++)addFixture(116+i*5,98,4,4);
 for(let s of GEO.stations)addFixture(s.entryX,s.entryZ,4.6,.5,s.entryA);
 for(let [x,z] of [[-189,-50],[214,124],[214,37],[-79,-93],[491,-279]]){
  box(x,.44,z,2,.12,.56,'895133');box(x,.59,z+.22,2,.47,.09,'8c5033');
  for(let a of [-.81,.81])box(x+a,0,z,.11,.45,.44,'343537');
  addFixture(x,z,2,.63);stops.push({x,z})
 }
 for(const b of [...solids,...extras])insertBlock(b)
}
function resetCrowds(){
 crowdCells.clear();staff.length=0;
 const place=(q,p)=>{let pos=findSpace(q);if(!pos)return;moveBody(p,pos.x,pos.z);staff.push(p)};
 for(let v of vendorSpots){
  place({x:v.x+Math.cos(v.a)*1.85,z:v.z-Math.sin(v.a)*1.85},{a:v.a+Math.PI/2,site:v.site,id:(v.i+3)%12});
 }
 for(let [x,z,a,id] of [[216.95,32,1.57,4],[216.95,118,1.57,5],[-6,-33.2,3,2],[-12,-32.2,3,5],[-1,-36.2,3,8],[-193.9,-60,-1.57,7]]){
  place({x,z},{a,id});
  for(let j=0;j<3;j++)place({x:x-1.4*Math.sin(a)-j*.92*Math.cos(a),z:z-1.4*Math.cos(a)+j*.92*Math.sin(a)},{a:a+Math.PI,id:(id+j+3)%12,snack:j===0?(z===118?'burger':z===32?'vada':'chai'):null})
 }
 for(let [i,p] of people.entries()){
  let q=roadPoint(p.r,p.p,p.off),s=findSpace(q);p.live=!!s;
  if(!s)continue;
  moveBody(p,s.x,s.z);p.a=q.a+(p.dir<0?Math.PI:0);p.stride=i;p.wait=0;p.walk=false;p.id=(i*7)%12
 }
}
function stepPeople(dt){
 for(let p of staff)if(p.site?.vacated)crowdCells.get(p.cell)?.delete(p);
 for(let p of people){
  if(!p.live||Math.abs(p.x-player.x)>95||Math.abs(p.z-player.z)>95)continue;
  p.walk=false;
  if(p.wait>0){p.wait-=dt;continue}
  if(p.p<=.5||p.p>=p.r.length-.5)p.dir=p.p<=.5?1:-1;
  let next=clamp(p.p+dt*p.speed*p.dir,.35,p.r.length-.35),q=roadPoint(p.r,clamp(next+1.3*p.dir,.02,p.r.length-.02),p.off);
  let a=Math.atan2(p.x-q.x,p.z-q.z),step=dt*p.speed;
  for(let offset of [0,.5,-.5,1,-1,1.56,-1.56]){
   let x=p.x-Math.sin(a+offset)*step,z=p.z-Math.cos(a+offset)*step;
   if(!footClear(x,z,p))continue;
   moveBody(p,x,z);p.a=a+offset;p.stride+=step;p.walk=true;
   if(dist(p,q)<2.3)p.p=next;
   p.blocked=Math.abs(offset)>1.5?(p.blocked||0)+dt:0;break
  }
  if(!p.walk||p.blocked>1.5){p.wait=.4;p.dir*=-1;p.blocked=0}
  if(p.walk&&p.id%4===0&&Math.floor(p.stride/16)!==Math.floor((p.stride-step)/16))p.wait=1.8
 }
}
function drawStaff(inView){
 for(let o of staff){
  if(o.site?.vacated||!inView(o)||dist(player,o)>42)continue;
  let t=life.clock*.74+o.id;
  person(o.x,o.z,o.a+.18*Math.sin(t),'968c65',0,false,o.id,o.snack?{item:o.snack,bite:(t/3)%1}:null)
 }
}
const boards=['सह्याद्री बुक्स','Deccan Vinyl','रंगोली साडीज','Katha Café','पुणेरी चहा','Monsoon Studio','तुळशी फुले','Peth Optics','Sundar Cycles','Camp Bakery','मोरया मिसळ','Jade Salon','माती कला','Kite & Loom','श्री स्वीट्स','East St. Shoes','वसंत भेळ','Copper Coffee','नवीन वस्त्र','City Camera','Asha Jewels','Lime Laundry','Tara Books','नक्षी','Neon Courtyard','Afterglow','EXIT   ↑','BAR  •  पेय','BEAT ROOM','KALYANI NAGAR','SIT  •  EAT','METRO   →'];
function paintBoards(g){
 for(let [i,name] of boards.entries()){
  let x=3+(i%2)*252,y=3+Math.floor(i/2)*31.5;
  g.fillStyle=['#732e27','#184a52','#924b14','#162637','#72224a','#303462','#136243'][i%7];g.fillRect(x,y,253,32);
  g.fillStyle=i===24?'#84fff3':'#fff0c7';g.font='bold 22px Arial, sans-serif';g.textAlign='center';g.fillText(name,x+126,y+23,234)
 }
}
function sign(x,y,z,w,h,a,i){
 const c=Math.cos(a)*w/2,s=Math.sin(a)*w/2;
 surface([x-c,y,z+s],[x+c,y,z-s],[x+c,y+h,z-s],[x-c,y+h,z+s],13,1,.5*(i%2)+.005,Math.floor(i/2)/16+.002,.49,.057)
}
let lot=0;
function dressShop(x,z,w,d,h,t){
 const i=lot++,idx=(i*13+Math.floor(Math.abs(z)*3))%24,front=nearestStreet(x,z),dx=front.px-x,dz=front.pz-z;
 let a=Math.abs(dx)>Math.abs(dz)?Math.sign(dx)*Math.PI/2:dz>0?0:Math.PI;
 const width=Math.abs(dx)>Math.abs(dz)?d:w,depth=Math.abs(dx)>Math.abs(dz)?w:d;
 const X=x+Math.sin(a)*(depth/2+.09),Z=z+Math.cos(a)*(depth/2+.09),{B}=model(X,Z,a);
 let color=pal[i%8];
 box(x,0,z,w,h,d,color,0,true);
 if(i%3!==1)cover(x,z,w,d,h,t,h<10?.25:0);
 else for(let side of [-1,1])for(let j=4;j<h-1;j+=3){
  box(x,j,z+side*(d/2+.01),w*.92,1.68,.06,'3b5b6a');
  box(x+side*(w/2+.01),j,z,.06,1.68,d*.92,'3b5b6a')
 }
 for(let i=0;i<4;i++){
  const angle=i*Math.PI/2,width=i%2?d:w,D=i%2?w:d;
  const xx=x+Math.sin(angle)*(D/2+.08),zz=z+Math.cos(angle)*(D/2+.08);
  let F=model(xx,zz,angle).B;
  F(0,.1,0,width,3.78,.12,color);F(0,.22,.075,width*.86,2.33,.09,'243641');
  for(let j of [-.31,-.12,.12,.31])F(j*width,.18,.14,.1,2.4,.08,'b89e77');
  sign(xx+.19*Math.sin(angle),2.58,zz+.19*Math.cos(angle),width*.87,1.22,angle,(idx+i*5)%24)
 }
 B(0,2.38,.38,width*.94,.13,1.08,['a54f31','286455','b38542','42657e'][i%4]);
 if(i%2===0)for(let k=4;k<h-1;k+=3){B(0,k,.34,width*.9,.23,.86,color);B(0,k+.71,.67,width*.89,.07,.07,'3b3534')}
}
function hitsCrowd(h){
 if(Math.abs(h.x-player.x)>99||Math.abs(h.z-player.z)>99)return false;
 let k=cell(h.x,h.z);
 for(let j=-4096;j<=4096;j+=4096)for(let c=-1;c<=1;c++){
  let group=crowdCells.get(k+j+c);if(!group)continue;
  for(let o of group)if(Math.abs((h.x-o.x)*h.c-(h.z-o.z)*h.s)<h.w+.31&&Math.abs((h.x-o.x)*h.s+(h.z-o.z)*h.c)<h.l+.31)return true
 }
 return false
}
function driveClear(q){
 let h=hull(q,vehicle.type);
 if(contact(h,vehicle,.04)||hitsCrowd(h))return false;
 for(let s of [-1,0,1])for(let k of [-1,0,1]){
  let x=q.x+h.c*s*h.w*.74+h.s*k*h.l*.83,z=q.z-h.s*s*h.w*.74+h.c*k*h.l*.83;
  if(obstacle(x,z,.27))return false
 }
 return true
}
