// One texture sheet for buildings, vegetation and street materials, shared by both render paths.
let ink,paints,tex,artReady=false;
const trees=[],sheetSize=2048;
function initArt(){
 if(typeof Image==='undefined')return;
 const paper=document.createElement('canvas');paper.width=paper.height=sheetSize;
 const g=paper.getContext('2d',{willReadFrequently:true});
 let seed=34098;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function panel(n,paint){g.save();g.translate(n%4*512,(n>>2)*512);g.beginPath();g.rect(0,0,512,512);g.clip();paint();g.restore()}
 function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function grain(amount,count=38000){for(let i=0;i<count;i++)rect(rand()*512,rand()*512,rand()*4,rand()*2,'rgba('+(rand()>.5?'255,225,195':'14,23,41')+','+rand()*amount+')')}
 function upload(){
  window.v14Art=paper;window.v14ArtVersion=(window.v14ArtVersion||0)+1;
  if(soft){ink=new Uint32Array(g.getImageData(0,0,2048,2048).data.buffer);return}
  if(!tex)tex=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,paper);
  gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  let aniso=gl.getExtension('EXT_texture_filter_anisotropic');
  if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))
 }
 rect(0,0,2048,512,'#cfa875');
 panel(4,()=>{rect(0,0,512,512,'#565661');grain(.31,82000);
  for(let i=0;i<14;i++){
   g.beginPath();let x=rand()*512,y=rand()*512;g.moveTo(x,y);
   for(let j=0;j<11;j++){x+=rand()*16-6;y+=rand()*10-3;g.lineTo(x,y)}
   g.strokeStyle='#2220266e';g.lineWidth=.4+rand()*.89;g.stroke()
  }
  for(let i=0;i<31;i++){
   let x=rand()*512,y=rand()*512,k=g.createRadialGradient(x,y,1,x,y,41);k.addColorStop(0,'#1a20222b');k.addColorStop(1,'#2e383800');rect(x-42,y-42,84,84,k)
  }
  for(let x of [93,201,301,420]){let p=g.createLinearGradient(x-28,0,x+28,0);p.addColorStop(0,'#10162300');p.addColorStop(.5,'#10162330');p.addColorStop(1,'#10162300');rect(x-28,0,56,512,p)}});
 for(let n of [5,6,7,8])panel(n,()=>{
  let cols=n===5?['#bb9880','#c19d80','#cba789','#b6947d']:n===6?['#96583a','#70422f','#be7044','#8f563d']:n===7?['#675347','#846954','#6d5b50','#867064']:['#a4aab0','#bdb8ae','#979c9e','#c2beb8'];
  let w=n===5?64:128,h=n===5?32:64;
  rect(0,0,512,512,n===5?'#8a776e':'#463631');
  for(let j=0;j<512/h;j++)for(let i=-1;i<512/w;i++){
   let x=i*w+(j%2)*w/2,y=j*h;
   rect(x+1,y+2,w-2,h-3,cols[Math.floor(rand()*4)]);rect(x+1,y+2,w-2,3,'#ffecbd41');rect(x+2,y+h-7,w-3,5,'#17132230')
  }grain(.28)
 });
 for(let [n,name,second,c] of [[9,'FC ROAD','MARKET','#883932'],[10,'GARDEN','VADA PAV','#b75221'],[11,'CAMP','BURGER','#1c544a'],[12,'PUNE','METRO','#166382'],[13,'पुणे','PUNE','#0d493c']])panel(n,()=>{
  rect(0,0,512,512,c);rect(12,12,488,488,'#ffc369');rect(20,22,472,468,c);
  g.textAlign='center';g.fillStyle='#fff1c8';g.font='900 118px Arial';g.fillText(name,256,232,440);
  g.font='bold 80px Arial';g.fillStyle='#ffbe4d';g.fillText(second,256,367,427);grain(.08,5000)
 });
 panel(14,()=>{rect(0,0,512,512,'#9f4224');for(let i=0;i<16;i++){let q=g.createLinearGradient(i*32,0,i*32+32,0);q.addColorStop(0,'#712e21');q.addColorStop(.5,'#db7748');q.addColorStop(1,'#934332');rect(i*32,0,32,512,q)}for(let y=0;y<512;y+=64)rect(0,y,512,3,'#703320');grain(.2)});
 panel(15,()=>{rect(0,0,512,512,'#8a7a4e');grain(.52,85000);
  g.textAlign='center';g.textBaseline='middle';g.font='bold 19px Arial';
  [...regionSites.map(p=>p.name),'PUNE  •  STREET EXIT','CHAI   •   चहा','RECEPTION','TRAIL  •  DONJE','PMPML   •   BUS'].forEach((name,i)=>{
   let x=3+i%2*252,y=3+Math.floor(i/2)*24;
   rect(x,y,252,24,i===28?'#893c21':'#103b43');g.fillStyle='#fff6d5';g.fillText(name,x+126,y+12,230)
  })
 });
 panel(15,()=>{g.textAlign="center";g.textBaseline="middle";paintedNames(g)});panel(14,()=>printSigns(g));panel(13,()=>paintBoards(g));upload();
 let img=new Image;
 img.onload=()=>{
  for(let n=0;n<4;n++)panel(n,()=>g.drawImage(img,n%2?632:3,n>1?607:3,n%2?617:621,n>1?644:399,0,0,512,512));
  const leaf=g.getImageData(1536,0,512,512),d=leaf.data;
  for(let i=0;i<d.length;i+=4){
   if(Math.min(d[i],d[i+1],d[i+2])>185||d[i+2]>158&&d[i+1]>174)d[i+3]=0
  }
  g.putImageData(leaf,1536,0);upload();artReady=true
 };
 img.src=cityPaint;
 const portrait=new Image;
 portrait.onload=()=>{panel(8,()=>g.drawImage(portrait,0,0,512,512));upload();portraitsReady=true};
 portrait.src=faceArt
}
// UV coordinates occupy the last two channels. A negative red component encodes light gain.
function surface(a,b,c,d,t,gain=1,u=0,v=0,r=1,h=1){
 let x=(t%4)*512+3,y=(t>>2)*512+3;
 let l=(x+u*505)/2048,k=(y+v*505)/2048,R=l+r*505/2048,B=k+h*505/2048;
 batch.push(...a,-gain,l,B,...b,-gain,R,B,...c,-gain,R,k,...a,-gain,l,B,...c,-gain,R,k,...d,-gain,l,k)
}
function wall(x,y,z,a,w,h,t,g=1,v=0){
 let dx=Math.cos(a)*w/2,dz=-Math.sin(a)*w/2;
 surface([x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx,y+h,z+dz],[x-dx,y+h,z-dz],t,g,0,v,1,1-v)
}
function cover(x,z,w,d,h,t,v=0){
 wall(x,0,z+d/2+.032,0,w,h,t,1.04,v);wall(x,0,z-d/2-.032,Math.PI,w,h,t,.81,v);
 wall(x+w/2+.032,0,z,Math.PI/2,d,h,t,1.07,v);wall(x-w/2-.032,0,z,-Math.PI/2,d,h,t,.78,v)
}
function foliage(eye){
 if(!soft&&typeof THREE!=='undefined'){
  for(let t of trees)if(Math.hypot(eye[0]-t.x,eye[2]-t.z)<44)contactShadow(t.x,t.z,0,1.94,1.92,.42);
  bhagwa();return
 }
 if(!artReady)return;
 for(let o of trees){
  let dx=eye[0]-o.x,dz=eye[2]-o.z,d=Math.hypot(dx,dz);
  if(d>168||d<2.4)continue;
  wall(o.x,0,o.z,Math.atan2(dx,dz),o.size*(8.9+o.hue*1.4),o.size*(10.9+Math.sin(o.x)*1.4),3,o.hue)
 }
}
function pavement(s,off,w,y,t){
 const pt=(i,u)=>[s.ax+i*s.dx+(off+u)*s.nx,y,s.az+i*s.dz+(off+u)*s.nz];
 let n=Math.ceil(s.L/(t===4?16:6)),step=s.L/n;
 for(let i=0;i<n;i++)surface(pt(i*step,-w/2),pt(i*step,w/2),pt((i+1)*step,w/2),pt((i+1)*step,-w/2),t,1)
}
// Polygon rings for shaped roofs, towers, limbs and vehicle details.
function ring(cx,y,cz,rx,rz,n,a=0){
 let points=[];
 for(let i=0;i<n;i++){let t=i*2*Math.PI/n;points.push([cx+Math.cos(t)*rx*Math.cos(a)+Math.sin(t)*rz*Math.sin(a),y,cz+Math.sin(t)*rz*Math.cos(a)-Math.cos(t)*rx*Math.sin(a)])}
 return points
}
function tube(A,B,c,top=true,stone=false){
 let cl=typeof c==='string'?color(c):c,n=A.length;
 for(let i=0;i<n;i++){
  let j=(i+1)%n,t=(i+.5)*2*Math.PI/n;
  let f=.79+.31*Math.sin(t-.68);
  if(stone){
   for(let k=0;k<3;k++){
    let pt=(j,k)=>A[j].map((v,q)=>v+(B[j][q]-v)*k/3);
    finish13(pt(i,k),pt(j,k),pt(j,k+1),pt(i,k+1),2,1.45+.16*Math.cos(t),(i%4)/4,0,.25,1)
   }
  }
  else quad(A[i],A[j],B[j],B[i],shade(cl,f));
  if(top&&i>0&&i<n-1)tri(B[0],B[i],B[j],shade(cl,1.1))
 }
}
function fort(){
 plane(25,-29,41,38,'897654',.009);
 for(let x of [9,41]){
  box(x,0,-29,3.5,6,36,'71513e',0,true);
  for(let i=0;i<4;i++)rampart(x-1.8,0,-42.5+9*i,-Math.PI/2,9,6,1)
  for(let z=-46;z<-11;z+=2)box(x,6,z,3.7,1,1.1,'976343')
 }
 for(let z of [-47,-11]){
  box(25,0,z,33,6,3.5,'805e46',0,true);
  for(let i=0;i<4;i++)rampart(12.625+i*8.25,0,z+(z===-11?1.8:-1.8),0,8.25,6,1.05);
  for(let x=10;x<41;x+=2)box(x,6,z,1,1,3,'966043')
 }
 for(let [x,z,r] of [[9,-47,4],[9,-11,4],[41,-47,4],[41,-11,4],[8,-38,3.5],[8,-18,3.5]]){
  let R=(y,d)=>ring(x,y,z,d,d,20);
  tube(R(0,r+.38),R(7,r),'644b37',true,true);
  for(let h of [.5,5.3,6.7])tube(R(h,r+.46-h*.05),R(h+.23,r+.46-h*.05),'826246');
  tube(R(7,r+.2),R(7.65,r+.2),'895133');
  for(let j=0;j<14;j++){let t=j*Math.PI/7;
   box(x+Math.cos(t)*(r-.27),7.62,z+Math.sin(t)*(r-.27),.98,.73,.93,'905535',-t);
   box(x+Math.cos(t)*(r+.10),5.88,z+Math.sin(t)*(r+.10),.11,.59,.19,'382921',-t)
  }
 }
 box(9,0,-28,7,11.1,14,'944929');wall(5.44,.03,-28,-Math.PI/2,14,11.14,2,1.11);
 box(9,7.13,-28,7.8,.22,14.6,'77391d');box(9,10.93,-28,8.9,.25,15.9,'62341f');
 delhiGate();
 for(let s of [-1,1])for(let i=0;i<8;i++)finish13([9+4.6*s,11.16,-36.2+2.05*i],[9+4.6*s,11.16,-34.15+2.05*i],[9,13.2,-32.125+1.375*i],[9,13.2,-33.5+1.375*i],7,1.13);
 for(let s of [-1,1])tri([4.4,11.16,-28+8.2*s],[13.6,11.16,-28+8.2*s],[9,13.2,-28+5.5*s],color('ab4927'));
 box(9,13,-28,.37,.34,11.5,'a9502c');box(9,13,-28,.10,3.5,.10,'4c3426');
 if(soft)tri([9,16.45,-28],[9,14.5,-28],[9,15.97,-24.65],color('ff731b'));
 for(let z of [-34,-22]){box(5.3,0,z,.52,7,.6,'965332');box(5.3,6.7,z,.7,.3,.8,'e29a52')}
 for(let x of [19,32])tree(x,-30,1.53);
 tree(-7,-46,1.65);tree(-4,-8,1.2);
}
// Local coordinates allow animated skeleton joints to follow the player's heading.
function model(x,z,a){
 let C=Math.cos(a),S=Math.sin(a);
 const pt=(u,y,v)=>[x+u*C+v*S,y,z-u*S+v*C];
 const B=(u,y,v,w,h,d,c)=>{let p=pt(u,y,v);box(p[0],y,p[2],w,h,d,c,a)};
 function R(u,y,v,w,d,n=8){let p=pt(u,y,v);return ring(p[0],y,p[2],w,d,n,a)}
 const loft=(lo,hi,c,n=8)=>tube(R(...lo,n),R(...hi,n),c);
 return {B,pt,loft}
}
function streetVehicle(v){
 let {x,z,a,type,c}=v,near=dist(player,v)<18,tail=v.braking?'ff4223':'a32029';
 let {B,pt,loft}=model(x,z,a),gold='ffb20e',dark='191e2a',glass=soft?'415c70':[6.18,.27,.36],metal='c4ced0';
 function wheel(u,h,w,r,th){
  let count=near?(cap>1500?24:14):7;
  if(near&&!soft&&!room?.wild19){let center=pt(u,0,w);contactShadow(center[0],center[2],a,.3,.48,.72)}
  const disc=(pos,r)=>Array.from({length:count},(_,k)=>{let t=2*Math.PI*k/count+(v.roll||0);return pt(pos,h+r*Math.sin(t),w+r*Math.cos(t))});
  let l=disc(u-th,r),q=disc(u+th,r);
  for(let i=0;i<count;i++){let j=(i+1)%count;quad(l[i],l[j],q[j],q[i],color(i>count/2?'11151c':'252932'))}
  for(let s of [-1,1]){
   if(u*s<0)continue;
   let D=s<0?l:q,H=disc(u+s*(th+.008),r*.56);
   for(let j=1;j<count-1;j++){tri(D[0],D[j],D[j+1],color('171b20'));tri(H[0],H[j],H[j+1],color('9a9995'))}
   if(near){for(let i=0;i<count;i+=3){let c=pt(u+s*(th+.014),h,w);tri(c,H[i],H[(i+1)%count],color('354049'))}}
   if(near)B(u+s*(th+.012),h-.055,w,.025,.11,.11,'424450')
  }
 }
 if(v===vehicle&&v.dirt>.04){
  for(let i=0;i<Math.ceil(v.dirt*21);i++){
   let bike=type==='scooter',px=bike?.31:type==='auto'?.81:.98;
   B(i%2?px:-px,.52+.12*Math.cos(i*27),bike?.39+.29*Math.sin(i):1.15*Math.sin(i*31),.059,.036+.032*Math.sin(i),.122,'96775a')
  }
 }
 // Cut-corner cross-sections form the cowl, windshield and roof.
 function shell(low,high,col){
  const layer=([y,w,d,r,offset=0])=>[[-w+r,-d],[w-r,-d],[w,-d+r],[w,d-r],[w-r,d],[-w+r,d],[-w,d-r],[-w,-d+r]].map(([i,j])=>pt(i,y,j+offset));
  let bot=layer(low),top=layer(high),cl=typeof col==='string'?color(col):col;
  for(let i=0;i<8;i++){
   let j=(i+1)%8;
   quad(bot[i],bot[j],top[j],top[i],shade(cl,[.91,.78,.66,.84,.96,1.08,1,.96][i]));
   if(i>0&&i<7)tri(top[0],top[i],top[j],shade(cl,1.12))
  }
 }
 if(v.variant==='motorcycle'){
  for(let k of [-1,1])wheel(0,.372,k*.795,.35,.095);
  B(0,.445,0,.42,.43,.66,'353c43');
  for(let k of [-1,1]){
   beam11(pt(.115*k,.37,-.79),pt(.115*k,1.27,-.50),.055,metal);
   beam11(pt(.112*k,.38,.79),pt(.112*k,.86,-.38),.07,dark);
   B(k*.215,.38,.49,.085,.11,.79,metal)
  }
  shell([.7,.21,.31,.085,-.23],[1.05,.25,.24,.14,-.25],c);
  B(0,.845,.41,.396,.133,.85,'272735');B(0,.79,.88,.35,.105,.08,tail);
  B(0,1.24,-.53,.9,.056,.08,dark);B(0,1.08,-.724,.275,.24,.17,'fff6d0');
  if(vehicle===v||v.rider)seatedDriver(v,true);return
 }
 if(type==='car'&&v.variant&&v.variant!=='sedan'){
  const jeep=v.variant==='jeep',suv=v.variant==='suv',lux=v.variant==='luxury';
  const z=lux?2.18:jeep?1.92:suv?2.09:1.77,H=jeep?2.03:suv?1.91:lux?1.52:1.6;
  const belt=jeep?1.19:suv?1.13:1.0,roof=lux?'c9c3b5':jeep?'252d34':c;
  const r=jeep?.425:suv?.4:.345;
  for(let k of [-1,1])for(let s of [-1,1])wheel(.94*s,r+.03,k*z*.64,r,.108);
  shell([.34,.95,z-.04,.14],[belt-.23,1.01,z,.16],c);
  shell([belt-.23,1.01,z,.16],[belt,.963,z-.04,.15],lux?roof:c);
  const len=lux?1.44:z-.42,mid=lux?.19:.35,top=len-(jeep?.08:lux?.425:.265);
  shell([belt,.946,len,.115,mid],[H-.095,.844,top,.15,mid+.075],glass);
  shell([H-.095,.861,top+.045,.093,mid+.075],[H,.815,top,.12,mid+.075],roof);
  B(0,.544,-z,.88,.38,.061,jeep?dark:metal);
  for(let i=-4;i<=4;i++)B(i*.09,.558,-z-.04,.042,.325,.024,jeep?metal:dark);
  for(let s of [-1,1]){
   B(.714*s,.733,-z,lux?.46:jeep?.21:.38,jeep?.22:.133,.06,'fff4cc');
   B(.737*s,.65,z,.27,.245,.055,tail);
   B(.95*s,belt-.12,-.75,.24,.13,.18,c);
   B(.985*s,.52,0,.05,.065,z*1.8,lux?metal:dark);
   for(let k of [0,.69])beam11(pt(.954*s,belt,mid+len*k),pt(.854*s,H-.068,mid+.07+top*k),.079,dark);
   if(suv)B(.63*s,H,.42,.084,.079,2.68,metal);
   if(jeep)for(let k of [-1,1])B(1*s,.92,k*z*.64,.21,.146,1.04,dark)
  }
  if(jeep){B(0,.925,z+.09,.81,.81,.27,dark);B(0,1.09,z+.24,.48,.47,.04,metal)}
  if(lux){B(0,H,.29,1.33,.025,1.24,'243644');B(0,.93,-z+.1,.085,.14,.06,metal)}
  B(0,.48,z,.51,.145,.074,'fff7cb');return
 }
 if(!soft)vehicle13(v,{B,pt,loft},near);
 if(type==='auto'){
  wheel(0,.34,-1.22,.32,.11);
  for(let s of [-1,1])wheel(.69*s,.34,.94,.32,.115);
  shell([.32,.72,1.21,.18,.18],[.74,.8,1.33,.17,.13],dark);
  shell([.58,.53,.31,.13,-1.02],[1.07,.735,.34,.19,-1.04],'262b35');
  shell([.99,.72,.35,.15,-1.04],[1.19,.75,.34,.16,-1.04],gold);
  shell([1.18,.725,.10,.08,-1.30],[1.91,.69,.08,.06,-1.10],glass);
  shell([.68,.79,.36,.08,1.065],[1.95,.77,.34,.12,1.04],'22232b');
  B(0,1.14,1.422,1.12,.43,.03,glass);
  B(0,.68,.77,1.41,.34,.61,'573b2a');B(0,.7,-.39,1.34,.38,.42,'332e2a');
  for(let s of [-1,1]){
   B(s*.69,1.14,-1.14,.075,.88,.12,'181c28');
   B(s*.77,.72,.30,.053,1.24,.076,'262932');
   B(s*.77,1.32,-1.12,.12,.23,.12,'1b1f29');
   if(soft)B(s*.38,.74,-1.37,.24,.19,.055,'ffedbf');
   B(s*.61,.58,1.466,.13,.26,.055,tail);
   B(s*.766,.59,.87,.052,.072,1.12,gold);
   B(s*.78,.33,.09,.135,.085,1.15,'9f9a88')
  }
  if(!servicing&&vehicle===v||v.rider)seatedDriver(v,false);
  shell([1.88,.83,1.34,.23,.09],[2.084,.75,1.225,.31,.1],gold);
  shell([2.08,.76,1.23,.31,.10],[2.17,.60,1.09,.27,.1],'ffca43');
  if(soft)quad(pt(-.6,1.24,-1.398),pt(-.53,1.24,-1.398),pt(.02,1.82,-1.245),pt(-.17,1.82,-1.245),color('668698'));
  quad(pt(-.57,1.23,-1.40),pt(-.53,1.23,-1.40),pt(.16,1.577,-1.322),pt(.12,1.577,-1.322),color('1b2532'));
  B(0,.46,1.47,.51,.15,.026,gold);B(0,1.029,-1.403,.44,.12,.028,'f5d263');
  if(soft)B(0,.615,-1.315,.35,.104,.61,'29384b');B(0,.68,1.46,.69,.17,.026,'111618')
 }else if(type==='car'){
  for(let s of [-1,1])for(let k of [-1,1])wheel(s*.925,.395,k*1.32,.36,.115);
  shell([.3,.91,2.02,.23],[.72,1,2.11,.22],c);shell([.72,1,2.11,.22],[1.038,.975,1.91,.19],c);
  shell([1.04,.966,1.44,.19,.15],[1.636,.81,1,.22,.18],glass);
  shell([1.635,.83,1.045,.21,.18],[1.726,.742,.924,.25,.18],c);
  for(let s of [-1,1]){
   B(s*.666,.72,-2.065,.4,.156,.111,'fff2c2');B(s*.69,.711,2.067,.407,.178,.1,tail);
   B(s*1.015,1.084,-.82,.191,.122,.24,c);
   if(near){
    quad(pt(s*.977,1.034,.263),pt(s*.977,1.034,.36),pt(s*.824,1.64,.36),pt(s*.824,1.64,.263),color('242834'));
    for(let k of [-1,1])B(.99*s,.913,.69*k,.031,.047,.184,metal)
   }
  }
  B(0,.55,-2.11,.92,.27,.029,'222734');B(0,.52,2.106,.55,.146,.03,'f7ebc6');B(0,.596,-2.129,.55,.147,.03,'fff8dd')
 }else if(type==='scooter'){
  for(let k of [-1,1])wheel(0,.34,k*.756,.311,.102);
  loft([0,.31,.34,.26,.62],[0,.81,.445,.34,.565],c);
  loft([0,.77,.423,.35,.55],[0,.929,.38,.307,.48],'30292c');
  B(0,.275,-.25,.53,.116,.76,'242a34');
  loft([0,.48,-.677,.19,.154],[0,1.23,-.60,.317,.157],c);
  B(0,1.19,-.6,.91,.069,.072,dark);B(0,1.182,-.76,.299,.158,.105,'fff2ce');B(0,.665,.984,.316,.128,.051,tail);B(0,.47,.99,.274,.118,.053,'faf2d9');
  if(!servicing&&vehicle===v||v.rider)seatedDriver(v,true)
 }
}
const navyCol='283349';
// A low-cost directional shadow beneath the hand-painted tree crowns.
function shadeStreet(){
 for(let o of trees){
  const x=o.x,z=o.z,d=o.size*5.1,j=.059;
  surface([x-d,j,z],[x+d,j,z],[x+2*d,j,z+d*1.48],[x,j,z+d*1.48],3,.53)
 }
}
function metroCoach(x,z,a,blue,end){
 let {B}=model(x,z,a);
 B(0,9.7,0,3.45,2.65,8.8,'e9e1d0');B(0,12.35,0,3.26,.23,8.53,'a5a6a7');
 B(0,9.91,0,3.51,.23,8.84,blue==='pink'?'cc3274':blue?'158490':'7b358c');
 B(0,12.03,0,3.52,.146,8.85,'f58735');
 for(let side of [-1,1]){
  for(let i=-2;i<3;i++)B(side*1.73,10.82,i*1.6,.05,.97,1.45,'233b4c');
  for(let i of [-1,1]){
   B(side*1.731,10.21,i*2.39,.052,1.777,.063,'64737c');B(side*1.732,10.21,i*3.92,.052,1.777,.063,'64737c')
  }
  if(end)B(side*1.28,10.3,end*4.41,.35,.19,.08,'ffefb3')
 }
 if(end)B(0,10.8,end*4.42,3.24,1.25,.06,'263040')
}

// Share the remaining lower rows of the transport atlas with neighbourhood signage.
function paintedNames(g){
 const legends=['सागर  •  SAGAR   /   FC ROAD','महात्मा फुले मंडई','DECCAN   /   ACCOUNTS','दुसरा मजला    •    2F','कांदा   ONIONS','TOMATOES','लिंबू   LIMES','BILLING','TAKEAWAY','MISAL   •   CHAI','FLAT 201','FLAT 202','FLAT 203','FILE ROOM','PRINT','ENTRY','TABLE 1','TABLE 2','TABLE 3','WINDOW'];
 for(let i=0;i<legends.length;i++){
  let x=3+i%4*126,y=388+Math.floor(i/4)*24;
  g.fillStyle=['#803026','#165349','#243651','#714531'][i%4];g.fillRect(x,y,126,24);
  g.fillStyle='#fff0bc';g.font='bold 15px sans-serif';g.fillText(legends[i],x+63,y+12,118)
 }
}
function localSign(n,x,y,z,w,a=0){
 const dx=Math.cos(a)*w/2,dz=-Math.sin(a)*w/2,h=w*.19;
 surface([x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx,y+h,z+dz],[x-dx,y+h,z-dz],15,1,(n%4*126+1)/505,(386+Math.floor(n/4)*24)/505,124/505,22/505)
}
