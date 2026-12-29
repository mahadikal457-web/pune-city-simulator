// V14. Two self-contained walks. All visit coordinates are in metres in a local frame.
let pixels14,visitUniform;
function init14(){
 $('eye14').onclick=()=>{if(!room?.heritage||paused())return;room.focus='';room.first=!room.first;cam=0;prompt14()};
 $('leave14').onclick=()=>{if(room?.heritage&&!paused())exitClub()};
 visitUniform=gl.getUniformLocation(prog,'visit14');
 if(typeof Image==='undefined')return;
 const image=new Image(),texture=gl.createTexture();
 function upload(c){
  gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,texture);
  if(c)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c);
  else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array([183,114,64]));
  gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.uniform1i(gl.getUniformLocation(prog,'heritageTex'),3);gl.activeTexture(gl.TEXTURE0)
 }
 if(!soft)upload();
 image.onload=()=>{
  let c=document.createElement('canvas');c.width=c.height=2048;
  let ctx=c.getContext('2d');ctx.drawImage(image,0,0,2048,2048);
  window.paper15=c;if(soft)pixels14=new Uint32Array(ctx.getImageData(0,0,2048,2048).data.buffer);
  else upload(c)
 };
 window.loadHeritage16=()=>{
  if(image.src||window.pending16)return;
  window.pending16=true;
  const script=document.createElement('script');script.src='heritage16.js';
  script.onload=()=>{image.src=window.atlas15;window.atlas15=null};
  script.onerror=()=>{window.pending16=false;toast('Could not load heritage artwork. Try again.')};
  document.head.append(script)
 }
}
function panel14(a,b,c,d,n,gain=1,x=0,y=0,w=1,h=1){
 let L=n%2*.5+.004+.492*x,T=Math.floor(n/2)*.5+.004+.492*y,R=L+w*.492,B=T+h*.492,i=-12-gain;
 batch.push(...a,i,L,B,...b,i,R,B,...c,i,R,T,...a,i,L,B,...c,i,R,T,...d,i,L,T)
}
function face14(x,y,z,w,h,a,n,k=1){
 const {pt}=model(x,z,a);
 panel14(pt(-w/2,y,0),pt(w/2,y,0),pt(w/2,y+h,0),pt(-w/2,y+h,0),n,k)
}
function cylinder14(x,y,z,r,t,h,c,n=12){tube(ring(x,y,z,r,r,n),ring(x,y+h,z,t,t,n),c)}
function kalash14(x,y,z,s){
 for(let [b,r,t,h,c] of [[0,1.08,1.08,.13,'74361c'],[.13,1,.98,.15,'ffc94d'],[.28,.96,.8,.36,'f3ae38'],[.64,.8,.35,.4,'ffcd56'],[1.04,.35,.17,.1,'c88019'],[1.14,.24,.29,.22,'ffd975'],[1.36,.29,.06,.26,'f7aa25'],[1.62,.06,0,.36,'ffdc63']])
  cylinder14(x,y+b*s,z,r*s,t*s,h*s,c,16)
}
function buildTemple14(){
 let {B,pt}=model(17,25,-Math.PI/2);
 box(17,0,25,16,.54,18,'bf9971',0,true);
 B(0,.54,-.4,17,6.7,13.4,'ffeac6');
 for(let y of [.57,4.37,6.95]){B(0,y,0,17.6,.3,14,'6a301d');B(0,y+.26,0,17.72,.14,14.2,'f6bc50')}
 for(let s of [-1,1]){
  for(let i=0;i<4;i++)face14(10.66,.89,25+s*(2.81+i*1.53),1.46,3.47,-Math.PI/2,1);
  for(let i=0;i<6;i++)face14(10.9+i*2.15,.96,25+s*8.53,2,3.38,s===1?0:Math.PI,1);
  for(let i=0;i<7;i++)face14(10.64,4.8,25+s*(2.4+i*.9),.86,2,-Math.PI/2,1);
  B(5.86*s,6.96,5.6,3.18,1.5,2.94,'fff0ca');
  face14(9.88,7.22,25+s*5.86,2.85,1.47,-Math.PI/2,1);
  kalash14(11.4,8.48,25+5.86*s,1.71);
  for(let i=0;i<5;i++)kalash14(10.24,7.34,25+s*(3.55+i*1.1),.34)
 }
 B(0,.53,6.51,4.62,4.1,.24,'32180d');B(0,1.36,6.79,4.52,.073,.056,'d99a40');for(let u=-2;u<=2;u+=.25)B(u,.54,6.79,.033,.82,.046,'ebb349');
 for(let i=0;i<4;i++)B(0,i*.134,7.45-i*.28,5.25-i*.21,.14,1.09,'eddbc0');
 for(let u of [-7.8,-4.25,-2.27,2.27,4.25,7.8]){
  cylinder14(9.63,.51,25+u,.23,.18,4,'fff3d5');
  for(let y of [.52,.78,3.97,4.22])B(u,y,7.37,.6,.21,.61,'e7a331')
 }
 B(0,4.38,7.18,16.75,.22,1.82,'793b1c');B(0,4.59,7.2,16.87,.1,1.89,'ffcf65');
 B(0,4.66,6.7,4.55,3.54,.86,'8e451a');face14(9.81,4.82,25,3.64,3.34,-Math.PI/2,0);
 for(let i=-26;i<=26;i++)B(i*.31,4.2-.36*Math.abs(Math.sin(i*.36)),8.18,.29,.24,.19,i%4===0?'cb3223':'ffad11');
 // Octagonal shikhara, inset jaali on every facet. Tiers recede towards the kalash.
 for(let j=0;j<4;j++){
  let r=[5.43,4.13,2.98,1.95][j],y=7.36+j*2.43;
  for(let k=0;k<8;k++){
   let a=k*Math.PI/4,w=r*.82843,{B,pt}=model(16.6,25,a);
   B(0,y,r-.12,w,.18,.69,'883c1e');B(0,y+.18,r-.15,w,2.07,.34,'f5dfad');
   let count=j===0?3:j===1?2:1;
   for(let m=0;m<count;m++){
    let l=-w/2+m*w/count,h=l+w/count;
    panel14(pt(l,y+.21,r+.03),pt(h,y+.21,r+.03),pt(h,y+2.23,r+.03),pt(l,y+2.23,r+.03),1,1.14)
   }
   B(0,y+2.25,r-.06,w+.22,.18,.69,'ffca56');
   B(-w*.48,y+.2,r+.05,.15,2.12,.16,'ffcb5b');
   let p=pt(-w*.47,0,r-.05);kalash14(p[0],y+2.42,p[2],.32)
  }
  cylinder14(16.6,y+2.4,25,r,r,.08,'c98840')
 }
 kalash14(16.6,17.1,25,1.61);
 cylinder14(16.6,19,25,.061,.043,4.28,'a65712');
 cylinder14(9.6,8.17,25,.045,.03,2.46,'ce7a23');
}
function flag14(){
 if(Math.hypot(player.x-11,player.z-25)>170)return;
 for(let [x,y,s] of [[16.6,23.28,1.08],[9.6,10.63,.56]]){
  let t=life.clock*3.4;
  const P=(u,v)=>[x+u*s*(.44*Math.sin(9*u-t)+.2*Math.sin(17*u-t)),y+s*(.22*u*Math.sin(11*u-t)-u*.48-2.02*(1-u)*v),25+s*u*4.27];
  for(let i=0;i<16;i++){
   let l=i/16,r=(i+1)/16;
   quad(P(l,0),P(r,0),P(r,1),P(l,1),shade(color('ff6905'),1.13+.19*Math.sin(10*l-t)))
  }
 }
}
function visitGate(p){
 window.loadHeritage16?.();
 if(vehicle)return toast('Park and step out first');
 let fort=p.id==='wada',cost=fort?20:0;
 workPanel(fort?'Shaniwar Wada  ·  Dilli Darwaza':'Dagdusheth Halwai Ganpati',
  fort?'Explore the ruined palace, walk the gardens and climb to the timber gallery. One entry costs ₹20 in game currency.':'Leave your shoes at the entrance. Walk through the sabhamandap for darshan. Entry is free.',
  [[fort?'Buy ticket  ·  ₹20':'Leave shoes & enter',()=>{
    if(room||vehicle||!playing||nearPlace()!==p&&dist(player,p)>10.5)return;
    if(!completion.has(p.id)&&money>=cost){completion.add(p.id);rep++;$('rep').textContent=rep}
    if(money<cost)return toast('You need ₹20 for a fort ticket');
    money-=cost;if(fort)lesson182(6);releaseRide();if(waypoint===p)waypoint=null;
    room={...p,kind:'heritage',heritage:true,fort,returnPoint:{...player},blocks:[],visitors:[],first:false,focus:'',bell:0,offered:false,area:''};
    Object.assign(player,{x:0,z:fort?31.85:9.55,a:0,speed:0});
    portraitMode=false;life.phone=false;life.dance=false;cam=0;keysReset();document.body.classList.add('inside');document.body.classList.add('visiting');
    $('toast').style.opacity=0;toastTimer=0;cityAudio.sync();makeShell14();prompt14();updateHUD()
  }],['Stay outside',()=>{}]])
}
function finishVisit(){
 document.body.classList.remove('visiting');
 if(room.buffer14)gl.deleteBuffer(room.buffer14);
 resetFollow()
}
function prompt14(){
 let {x,z}=player,action,area;
 if(room.fort){
  if(room.level){area=z>25?'Nagarkhana gallery':'Rampart walk';action='View the gardens'}
  else if(onSteps14(x,z)||z>=13.55&&z<16&&Math.abs(Math.abs(x)-9)<1.5){area='Stone staircase';action='Face the gallery'}
  else if(Math.hypot(x,z+13)<8){area='Hazari Karanje';action='See the lotus fountain'}
  else if(z>24){area='Dilli Darwaza';action='Fort guide'}
  else if(z>13){area='Palace gardens';action='Find the stairs'}
  else {area='Palace foundations';action='Explore the ruins'}
 }else if(z<-4.9&&Math.abs(x)<4.6){area='Sanctum';action=room.offered?'Darshan':'Offer flowers & take darshan'}
 else if(z>5.75&&Math.abs(x)<2.7){area='Temple bell';action=room.bell>0?'Bell ringing':'Ring the bell'}
 else{area='Sabhamandap';action='Temple guide'}
 if(room.focus)action='Return to walk';
 $('visit17').textContent=room.fort?'Camera':'Temple';room.area=area;let pr=$('prompt');if(pr.style.display!=='block')pr.style.display='block';pr.onclick=interact;
 let text=(compact()?'':'F  ·  ')+action;
 if(pr.textContent!==text)pr.textContent=text;
 let toggle=room.first?'Third person':'First person';if($('eye14').textContent!==toggle)$('eye14').textContent=toggle;
 if($('travel').textContent!==area)$('travel').textContent=area
}
function visitAction(){
 prompt14();
 if(room.focus)room.focus='';
 else if(room.fort){
  if(room.level)room.focus='view';
  else if(room.area==='Hazari Karanje')room.focus='lotus';
  else if(room.area==='Stone staircase'){cam=0;player.a=Math.PI}
  else if(room.area==='Palace gardens'){
   let dx=(player.x<0?-9:9)-player.x;
   player.a=Math.atan2(-dx,player.z-14.98);cam=0;
   toast('Walk to the steps, then use Face the gallery')
  }else {
   let ruin=room.area==='Palace foundations';
   return workPanel(ruin?'Stone foundations':'Shaniwar Wada  ·  Visitor guide',ruin?
    'The palace buildings have largely disappeared. Low walls outline their rooms. Walk past them to the sunken lotus fountain, Hazari Karanje.':
    'Walk straight through Dilli Darwaza to the gardens. Beyond the stone foundations lies the lotus fountain. For the view above the gate, turn back and climb either staircase.',
    [['Continue walking',()=>{}],['Leave the fort',exitClub]])
  }
 }else if(room.area==='Temple bell'){if(room.bell<=0){room.bell=3.25;cityAudio.bell14()}}
 else if(room.area==='Sanctum'){if(!room.offered&&life.goods.some(n=>/garland|roses|flowers/i.test(n)))return temple17();room.focus='idol';if(!room.offered)room.flowersAt=life.clock;room.offered=true}
 else return workPanel('Sabhamandap','Follow the central carpet to the brass rail. Offer flowers there and pause for darshan. The bell hangs near the entrance.',[['Continue walking',()=>{}],['Leave temple',exitClub]]);
 prompt14()
}
function onSteps14(x,z){return Math.abs(Math.abs(x)-9)<1.52&&z>=16&&z<26}
function height14(x,z){
 if(!room.fort)return 0;
 if(room.level)return 5;
 return onSteps14(x,z)?Math.floor((z-16)*3+1)/6:0
}
function move14(x,z){
 const ax=Math.abs(x),f=room.fort;
 if(f){
  if(!room.level&&z>33.25&&ax<2.32){room.atExit=true;return}
  if(ax>26.35||z< -33.35||z>33.35)return;
  if(room.level){
   if(z>33.12||z<26.55&&ax<24.14&&z>25.99&&Math.abs(ax-9)>1.45)return;
   if(z<26&&ax<24.14&&z> -31.14){
    if(!onSteps14(x,z)||player.z<26)return;
    room.level=false
   }
  }else{
   if(z>=26&&onSteps14(player.x,player.z)){room.level=true}
   else if(z>=25.74&&ax>2.32&&!onSteps14(x,z)||ax>23.4||z< -30.4||Math.hypot(x,z+13)<4.55)return;
   if(z>16.34&&z<26&&onSteps14(x,z)!==onSteps14(player.x,player.z)&&player.z>16.34)return;
  }
 }else if(ax>8.33||z< -7.65||z>10.57)return;
 if(!room.level&&room.blocks.some(([u,v,w,d])=>Math.abs(x-u)<w&&Math.abs(z-v)<d))return;
 if(!room.level&&room.visitors.some(o=>Math.hypot(o.x-x,o.z-z)<.62))return;
 player.x=x;player.z=z
}
function stepVisit(dt){
 if(room.aarti>0)room.aarti-=dt;
 if(room.queued){if(player.z<=-5.4||controls().turn||controls().forward)room.queued=false;else player.z-=dt*1.55}
 let {turn,forward}=controls();room.bell=Math.max(0,room.bell-dt);
 if(forward||turn||keys.q||keys.r)room.focus='';
 player.a-=turn*dt*2.42;
 if(keys.q||keys.r)cam+=((keys.q?1:0)-(keys.r?1:0))*dt*2;
 if(forward&&!keys.q&&!keys.r&&Math.abs(cam)>.001){player.a+=cam;cam=0}
 player.speed=forward*(room.fort?(keys.shift?6.8:4.4):2.95);
 let n=Math.max(1,Math.ceil(Math.abs(dt*player.speed)/.09));
 for(let i=0;i<n;i++){
  move14(player.x-Math.sin(player.a)*player.speed*dt/n,player.z);
  move14(player.x,player.z-Math.cos(player.a)*player.speed*dt/n)
 }
 if(room.atExit)return exitClub();
 for(let o of room.visitors)if(o.speed){
  let z=o.z+dt*o.speed;
  if(z>o.to||z<o.from||room.visitors.some(p=>p!==o&&Math.hypot(p.x-o.x,p.z-z)<.72)||(!room.level&&Math.hypot(o.x-player.x,z-player.z)<.81)){o.speed=-o.speed;o.a=o.speed>0?Math.PI:0}
  else o.z=z
 }
 prompt14()
}
function obstacle14(x,z,w,d){room.blocks.push([x,z,w/2+.3,d/2+.3])}
function visitor14(x,z,id,speed=0,from=0,to=0,a=0){
 room.visitors.push({x,z,id,speed,from,to,a:speed?(speed>0?Math.PI:0):a})
}
// Stone foundations and brickwork. Tile proportions stay fixed when walls turn.
function masonry14(x,y,z,w,h,d,brick=false){
 let material=brick?'b56847':'736559';
 box(x,y,z,w,h,d,material);
 for(let s of [-1,1])for(let side of [0,1]){
  let span=side?d:w,deep=side?w:d, {pt}=model(x,z,(side?Math.PI/2:0)+(s===1?0:Math.PI));
  let nx=Math.ceil(span/3.15),ny=Math.ceil(h/2.7);
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
   let u=span*(i/nx-.5),v=u+span/nx,b=y+h*j/ny,t=b+h/ny,r=deep*.5+.006;
   let args=[pt(u,b,r),pt(v,b,r),pt(v,t,r),pt(u,t,r),2,.93+.08*Math.sin(i+j*3+x),0,0,Math.min(1,span/nx/2.48),Math.min(1,h/ny/2.4)];
   if(brick)panel14(...args);else finish13(...args)
  }
 }
}
function arch14(x,y,z,w,h,d,c){
 for(let s of [-1,1])for(let j=0;j<10;j++){
  const pt=(i,b)=>[x+s*w*.5*Math.sin(i*Math.PI/20),y+h*(Math.cos(i*Math.PI/20)-.038*Math.abs(Math.sin(i*1.57))),z+b];
  let a=pt(j,0),b=pt(j+1,0);
  quad(a,b,[b[0],y+h+.08,z],[a[0],y+h+.08,z],color(c));
  quad(a,b,pt(j+1,d),pt(j,d),shade(color(c),.62))
 }
}
function fort14(){
 plane(0,0,56,72,'ccac81',-.01);
 // Set the far side of the gate against a small section of the old city.
 plane(0,46,114,25,'5a5755',-.024);
 for(let x=-45;x<=45;x+=3.75)plane(x,41,2.3,.11,'eadba8',-.013);
 for(let i=-7;i<=7;i++){
  let x=i*7.5,h=7+Math.abs(i%3)*2.3;
  box(x,0,52,7.5,h,6,'dab188');wall(x,.04,48.93,Math.PI,7.5,h,i%2?1:0,.88);
  box(x,h,52,7.86,.27,6.3,'6b3522')
 }
 if(!soft&&typeof THREE!=='undefined')for(let x of [-14,-4.4,8.1,16])banyan(x,46,1.27,24+Math.floor(x));
 for(let x of [-22,-13,-4,4,13,22]){
  if(!soft&&typeof THREE!=='undefined')banyan(x,-39,1.52+Math.sin(x)*.31,30+x)
 }
 plane(0,0,47.9,61.9,'94a548',0);
 plane(0,0,5.6,68,'d8b98e',.004);
 for(let z of [19,5,-5,-21,25.6])plane(0,z,47.7,z===19?6:3.5,'dbbd98',.006);
 plane(0,-13,12,13,'c8a47b',.006);
 for(let s of [-1,1]){
  plane(s*17,-2.5,3,55,'d1b085',.005);
  for(let [x,z,w,d] of [[25.7,0,3.6,68],[0,32.7*s,48,3.6]]){
   if(!x&&s===1)continue;
   masonry14(x*s,0,z,w,2.55,d);
   masonry14(x*s,2.55,z,w,2.44,d,true)
  }
  masonry14(s*27.2,5,0,.66,1.09,68,true);
  for(let z=-33;z<34;z+=1.6){box(s*27.21,6.09,z,.7,.74,1.17,'a35238');box(26.855*s,5.72,z,.066,.38,.136,'3f291e')}
  for(let z of [-26,-16,-6,4,14,22]){
   let x=s*(20.93+Math.sin(z+s));
   if(!soft&&typeof THREE!=='undefined')banyan(x,z,1.03+.38*Math.abs(Math.sin(z)),z+33+s);
   else{box(x,0,z,.52,4,.52,'725033');cylinder14(x,3,z,2.9,.85,5,'50743c')}
   obstacle14(x,z,.94,.94)
  }
  // Rooms with open thresholds, capped masonry, abandoned column bases.
  for(let j=0;j<4;j++){
   let z=[10.6,.15,-12.96,-25.63][j],u=(j===2?10.9:9.18)*s,w=j===2?6.46:10.37,d=[7.35,5.72,10.96,5.85][j];
   const wall=(x,v,b,l,h)=>{
    masonry14(x,0,v,b,h,l);obstacle14(x,v,b,l);
    box(x,h,v,b+.04,.075,l+.04,'a0937d')
   };
   wall(u+s*w/2,z,.58,d,.68);wall(u-s*w/2,z-d*.26,.56,d*.48,.48);
   wall(u,z-d/2,w,.57,j%2?.5:.76);
   wall(u+s*w*.22,z+d/2,w*.59,.54,.41);
   wall(u-s*w*.395,z+d/2,w*.24,.54,.41);
   for(let i of [-1,1]){
    let x=u+s*w*.26,v=z+i*d*.21;
    box(x,0,v,1,.23,1,'887561');cylinder14(x,.23,v,.47,.38,.29,'7b6652',8);
    obstacle14(x,v,.79,.79)
   }
  }
  for(let z of [-25,-13,-.06,10.87]){
   let u=s*(z===-13?6.59:3.14),d=z===-13?10.64:5.45;
   box(u,0,z,.52,.34,d,'536c22');obstacle14(u,z,.49,d);
   for(let i=0;i<d;i+=.67)cylinder14(u,.14,z-d*.5+i+.23,.434,.31,.32+Math.sin(i*2)*.047,'72962b',7)
  }
  // Stairs lead to a continuous circuit on the wall.
  for(let i=0;i<30;i++){
   box(s*9,0,16+(i+.5)/3,3.32,(i+1)/6,1/3,'897866');
   box(s*9,(i+1)/6-.033,16+i/3,3.36,.036,.062,'d6ba93')
  }
  for(let sign of [-1,1])for(let i=0;i<10;i++)masonry14(s*9+sign*1.87,0,16.5+i,.43,1.03+.5*i,1);
  for(let sign of [-1,1])obstacle14(s*9+sign*1.87,21,.42,10);
  masonry14(s*13.28,0,30,21.25,4.99,8);
  let door=model(2.625*s,29.83,s<0?Math.PI/2:-Math.PI/2).pt;
  panel14(door(-3.72,0,0),door(3.72,0,0),door(3.72,4.66,0),door(-3.72,4.66,0),3,.89,s>0?0:.5,0,.5,1);
  for(let k=0;k<6;k++)for(let i=0;i<4;i++){
   let z=26.94+k*1.12,y=.68+i*.82;
   let p=[s*2.426,y,z],r=ring(0,0,0,.073,.073,6).map(([u,_,v])=>[s*2.624,y+u,z+v]);
   for(let j=0;j<6;j++)tri(r[j],r[(j+1)%6],p,color(j<3?'b18c42':'695334'))
  }
  box(s*17.33,5,26.14,12.65,.77,.42,'91462c');
  visitor14(1.52*s,s===1?17:1,s===1?10:5,s*.98,-6.5,22);
  visitor14(17.16*s,s===1?-17:1,s===1?2:7,-s*.83,-24,18);
  visitor14(7.47*s,4+s*.5,s===1?4:11,0,0,0,1.3*s);
  visitor14(9.18*s,-19.72,s===1?1:8,0,0,0,-1.26*s);
  visitor14(13.71*s,16.5+s*1.3,s===1?9:6,0,0,0,-.9*s);
 }
 masonry14(0,5,-34.01,54,.94,.72,true);
 for(let x=-26;x<=26;x+=1.6)box(x,5.94,-34,.72,.78,.78,'a75d3d');
 box(0,4.99,30,48,.014,8,'987455');
 for(let i=0;i<12;i++)for(let j=0;j<2;j++){
  let x=i*4-24,z=26+j*4;
  finish13([x,5.01,z+4],[x+4,5.01,z+4],[x+4,5.01,z],[x,5.01,z],Math.abs(x+2)<12?12:14,1.22)
 }
 for(let s of [-1,1]){
  masonry14(s*18,5,33.81,12,.96,.42,true);
  for(let z of [-33,33])for(let x of [-39,-32,32,39]){
   box(x,0,z,7,9,10,'d5ac89');wall(x+(x>0?-3.58:3.58),0,z,-s*Math.PI/2,10,9,1,1.08)
  }
 }
 arch14(0,3.16,26,5.32,1.81,7.99,'866452');
 box(0,4.62,30,5.28,.38,8,'523929');
 for(let x=-11;x<=11;x+=2.75){
  for(let z of [26.33,33.59]){
   box(x,5,z,.23,3.4,.23,'642f17');
   for(let y of [5,5.31,7.34,7.63,8.05])box(x,y,z,.35,.15,.35,'bf7238');
   if(x<11){arch14(x+1.375,7.28,z-.15,2.71,.89,.27,'78351c');
    if(Math.abs(x+1.375)<7||z>30){
     box(x+1.375,5.71,z,2.75,.094,.14,'532615');
     for(let i=1;i<12;i++)box(x+2.75*i/12,5,z,.071,.72,.087,'8a4320')
    }
   }
  }
 }
 box(0,8.16,29.93,24.16,.24,9.42,'542411');
 for(let s of [-1,1])for(let i=-4;i<4;i++)finish13([3*i,8.42,30+s*4.78],[3*i+3,8.42,30+s*4.78],[3*i+3,10.53,30],[3*i,10.53,30],7,1.35);
 box(0,10.46,30,24.23,.22,.28,'c96834');
 // The dry 16-petalled basin
 cylinder14(0,.012,-13,3.6,3.6,.064,'786854',32);
 for(let i=0;i<16;i++){
  let a=i*Math.PI/8;
  function pt(t,y,r){return [Math.cos(t+a)*r,y,-13+Math.sin(t+a)*r]}
  for(let s of [-1,1])for(let j=0;j<4;j++){
   let u=j/4,v=(j+1)/4,r=t=>3.05+1.01*Math.cos(t*Math.PI*.5),p=(t,y,d)=>pt(.19635*s*t,y,r(t)+d);
   quad(p(u,.06,0),p(v,.06,0),p(v,.49,0),p(u,.49,0),color('72604e'));
   quad(p(u,.49,0),p(v,.49,0),p(v,.49,-.21),p(u,.49,-.21),color('b99772'));
   quad(p(u,.49,-.21),p(v,.49,-.21),p(v,.06,-.21),p(u,.06,-.21),color('503d35'));
   tri([0,.081,-13],p(u,.081,-.21),p(v,.081,-.21),color(i%2?'8b7b68':'998872'))
  }
  for(let r of [1.24,2.16,3.21]){let [x,y,z]=pt(0,.078,r);cylinder14(x,y,z,.085,.064,.21,'443b2e',6)}
 }
 cylinder14(0,.08,-13,.91,.71,.39,'b5936f',16);cylinder14(0,.47,-13,.41,.26,.4,'72523e',16);
 visitor14(4.9,-11,2);visitor14(5.1,-12.1,9);visitor14(-6,10,4);visitor14(-2.3,8.9,3,0,0,0,-.96);visitor14(-2.25,8.03,8,0,0,0,2.45)
}
// The shell uploads only once on entry. Visitors and moving details share the normal dynamic buffer.
function makeShell14(){
 const prev=batch;batch=new VertexStream();
 try{
  if(room.fort)fort14();else temple14();
  room.count14=batch.length/6;
  room.shell14=batch.view();if(soft){}
  else{
   room.buffer14=gl.createBuffer();bind(room.buffer14);gl.bufferData(gl.ARRAY_BUFFER,batch.view(),gl.STATIC_DRAW)
  }
 }finally{batch=prev}
}
function drawShell14(){bind(room.buffer14);gl.drawArrays(gl.TRIANGLES,0,room.count14)}
function visitView14(aspect){
 const {x,z}=player,fort=room.fort,upper=room.level,alt=height14(x,z),a=player.a+cam,S=Math.sin(a),C=Math.cos(a);
 let back=room.first?0:fort?4.25:3.65,eye,tgt;
 if(room.focus==='idol'){
  let gap=6.69*Math.max(1,.86/aspect);
  eye=[0,2.67,-10.76+gap];tgt=[0,2.94,-10.76]
 }else if(room.focus==='view'){
  let b=z>25?[clamp(x,-20,20),7.03,25.85]:[x,6.92,z];
  eye=b;tgt=[0,.28,1]
 }else if(room.focus==='lotus'){
  eye=[4.27,8.2,-8.86];tgt=[0,0,-13]
 }else{
  // Shorten the boom at the gate, along the walls and in front of columns.
  for(let i=.2;i<=back;i+=.145){
   let u=x+S*i,v=z+C*i;
   if(fort?(Math.abs(u)>26.65||v< -33.55||v>33.7||!upper&&
     (Math.abs(u)>23.61||v< -30.6||v>25.63&&Math.abs(u)>2.39&&!onSteps14(u,v)&&alt<3.4||
     v>=16&&v<26&&Math.abs(Math.abs(u)-9)<2.3&&v>17+alt*2.1&&!onSteps14(x,z))):
     (Math.abs(u)>8.54||v>10.83||v< -9.84||room.blocks.some(([X,Z])=>Math.hypot(X-u,Z-v)<.74))){
    back=Math.max(0,i-.25);break
   }
  }
  if(back<1.12)back=0;
  let up=onSteps14(x,z)?-C*.36:0;
  eye=[x+S*back,Math.min(alt+(back?1.97+back*.185:1.63)-back*up,7.54),z+C*back];
  tgt=[x-S*5,alt+(fort?(upper?.02:1.19):2.08)+up*5,z-C*5]
 }
 let lens=perspective(aspect);
 if(!room.focus){let k=aspect<1?.75:.88;lens[0]*=k;lens[5]*=k}
 $('skyStrip').style.transform='translateX('+(((a/Math.PI*2)%4+4)%4*100)+'vh)';
 return {eye,vp:mul(lens,look(eye,tgt)),show:!!back&&!room.focus}
}
function drawVisit(w,h){
 let {eye,vp,show}=visitView14(w/h),fort=room.fort;
 dynamic.length=0;batch=dynamic;beginContact();
 if(!fort)ritual14();
 for(let o of room.visitors){
  if((!fort&&room.focus==='idol')||Math.hypot(o.x-eye[0],o.z-eye[2])<.84)continue;
  if(window.guest15?.(o))continue;
  person(o.x,o.z,o.a,['ba6331','304f76','f0b931','aa2c44','186353','eddbbd'][o.id%6],o.speed?life.clock:0,false,o.id);
  contactShadow(o.x,o.z,0,.52,.43,.52)
 }
 if(show){
  let from=batch.length;
  person(player.x,player.z,player.a,'345268',player.speed,true,0);
  let y=height14(player.x,player.z);
  if(y>0){for(let j=from+1;j<batch.length;j+=6)batch.data[j]+=y}
  else contactShadow(player.x,player.z,0,.59,.48,.5)
 }
 if(window.inside15?.(eye,vp,fort?1:2))return;
 if(soft){softwareRender(vp,eye,w,h,false);return}
 $('panorama').style.opacity=1;
 bind(db);gl.bufferData(gl.ARRAY_BUFFER,dynamic.view(),gl.DYNAMIC_DRAW);
 gl.uniform1f(visitUniform,fort?1:2);
 gl.uniform4f(sunlight.climate,-.84,.63,0,0);
 let pixel=fort&&shadowsEnabled&&quality!=='Low'&&(quality!=='Auto'||autoShadow)?shadowPass(eye,-.84,.63,quality==='Ultra'?2048:cap>1080?1536:768):0;
 gl.uniform1f(sunlight.stepPCF,pixel);
 gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.uniformMatrix4fv(uVP,false,vp);gl.uniform3fv(uEye,eye);gl.uniform3fv(uSky,[.92,.82,.72]);gl.uniform1f(uDay,1);
 drawShell14();bind(db);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);drawContact();gl.uniform1f(visitUniform,0)
}
// Relief is displaced towards the viewer at the crown, cheeks, trunk, hands and knees.
// Original artwork shares the same atlas as the marble screens and door timber.
function relief14(){
 const point=(u,v)=>{
  let bulge=(x,y,w,h)=>Math.exp(-(((u-x)/w)**2+((v-y)/h)**2));
  let depth=.3*bulge(.5,.24,.16,.17)+.47*bulge(.5,.415,.204,.172)+.35*bulge(.5,.62,.095,.22)
   +.25*bulge(.5,.74,.29,.15)+.21*(bulge(.24,.67,.067,.14)+bulge(.74,.67,.081,.13));
  return [(u-.5)*5.14,5.66-v*5.14,-10.96+depth]
 };
 let n=soft?16:40;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  let x=i/n,y=j/n,r=(i+1)/n,b=(j+1)/n;
  panel14(point(x,b),point(r,b),point(r,y),point(x,y),0,1,x,y,1/n,1/n)
 }
}
function temple14(){
 plane(0,0,18,24,'e8d6bd');
 for(let x=-9;x<=9;x+=1.5)plane(x,0,.013,24,'ae9277',.003);
 for(let z=-12;z<=12;z+=1.5)plane(0,z,18,.013,'ae9277',.003);
 plane(0,1.6,3.14,19.2,'8d1727',.006);
 for(let s of [-1,1]){
  for(let [w,x,c] of [[.073,1.47,'ffc85e'],[.019,1.37,'f9c269'],[.032,1.21,'df9933']])plane(x*s,1.6,w,19.2,c,.009);
  for(let i=0;i<96;i++)box(s*1.287,.009,-7.85+i*.196,.081,.004,.081,'ffbc62',.785)
 }
 // Coffered ceiling with floral bosses, hanging crystal lamps and gilded capitals.
 box(0,6.39,0,18,.25,24,'5f1b18');plane(0,0,18,24,'863329',6.385);
 for(let x of [-7,-3.5,0,3.5,7])for(let z of [-8,-4,0,4,8]){
  cylinder14(x,6.32,z,1.45,1.45,.06,'af5926',16);
  cylinder14(x,6.29,z,1.33,1.33,.034,'ffce69',16);
  cylinder14(x,6.257,z,1.25,1.25,.046,'862023',16);
  for(let i=0;i<12;i++){
   let a=i*Math.PI/6;
   box(x+Math.sin(a)*.78,6.236,z+Math.cos(a)*.78,.078,.05,.74,'ffce69',a)
  }
  cylinder14(x,6.19,z,.38,.44,.073,'ffc865');
  if(x===0&&z!==8&&z!==-8){
   cylinder14(x,5.29,z,.024,.024,.93,'c48428');
   for(let j=0;j<3;j++){
    let y=4.15+j*.32,r=.29+j*.255;
    cylinder14(x,y,z,r*.65,r,.28,'e49c36',16);
    cylinder14(x,y+.29,z,r,r,.076,'ffd679',16);
    for(let i=0;i<14;i++){
     let a=i*Math.PI/7,X=x+r*Math.sin(a),Z=z+r*Math.cos(a);
     cylinder14(X,y-.075,Z,.027,.071,.356,'fff0a9',6)
    }
   }
   cylinder14(x,3.93,z,.034,.162,.36,'ffffe1')
  }
 }
 for(let s of [-1,1]){
  box(s*8.95,0,0,.25,6.4,24,'efc997');
  for(let k=0;k<10;k++){
   let z=-10.65+k*2.35;
   face14(s*8.8,.36,z,2.32,4.42,-s*Math.PI/2,1,.99);
   face14(s*8.79,4.91,z,2.32,1.25,-s*Math.PI/2,1,.85);
   box(s*8.73,.07,z-1.18,.18,6.17,.13,'af6326')
  }
  for(let x of [4.87,8.48]){
   box(s*x,5.65,0,.54,.61,22.58,'722913');
   box(s*x,5.76,0,.58,.084,22.73,'ffb845');
   for(let z of [-9.65,-6,-2,2,6,10]){
    obstacle14(s*x,z,.92,.92);
    let X=s*x;
    cylinder14(X,.21,z,.34,.245,4.98,'b56621',12);
    for(let i=0;i<12;i++){
     let a=i*Math.PI/6;
     cylinder14(X+Math.cos(a)*.294,.75,z+Math.sin(a)*.294,.066,.042,3.96,i%2?'ffd16d':'e08e2e',6)
    }
    for(let [y,w,h,c] of [[0,1,.44,'723318'],[.44,.86,.13,'ffc550'],[.57,.79,.24,'ab541b'],[.81,.81,.1,'ffcb68'],[4.55,.71,.15,'ffcb68'],[4.7,.77,.39,'934416'],[5.09,.93,.21,'ffc65b'],[5.3,1.17,.38,'742811']])
     box(X,y,z,w,h,w,c);
    if(x===4.87){
     box(0,5.84,z,17.76,.53,.44,'894220');box(0,5.76,z,17.76,.09,.51,'f8af47');
     arch14(s*6.675,4.39,z+.18,3.56,1.23,-.33,'ce7f2a')
    }
   }
  }
  for(let i=0;i<5;i++)face14(s*(3.14+i*1.24),.31,-11.62,1.23,5.46,0,1);
  for(let j=0;j<3;j++)face14(s*(3.22+j*2.17),.33,11.05,2.15,4.95,Math.PI,1);
  box(s*2.83,.35,-10.8,.5,5.46,.56,'a54c12');
  for(let i=0;i<15;i++)cylinder14(s*2.83,.45+i*.344,-10.72,.29,.31,.16,'ffca58',12);
  for(let i=0;i<36;i++){
   let v=s*(2.57+.09*Math.cos(i*.31));
   cylinder14(v,.56+i*.142,-10.37,.114,.121,.156,i%7<2?'d31d27':i%2?'ff940a':'ffd336',7)
  }
  for(let x of [2.25,3.76,5.97]){
   let X=s*x;
   cylinder14(X,.31,-9.45,.3,.078,.22,'ffbd50');cylinder14(X,.53,-9.45,.068,.061,1.4,'d59122');
   for(let y of [1,1.46,1.93])cylinder14(X,y,-9.45,.082,.305,.138,'ffcb53')
  }
  for(let j=0;j<5;j++)visitor14(s*(2.48+(j%2)*1.12),-6.87+j*2.42+s*.3,j+3+(s>0?5:0),0,0,0,-s*.22);
  visitor14(s*6.49,s*2,3+(s>0?5:0),s*.81,-6.98,8.75);
  visitor14(s*1.61,4.81,1+(s>0?5:0),0,0,0,-s*.13);
  visitor14(s*3.31,7.28,9+(s>0?2:0),0,0,0,-s*.14)
 }
 box(0,0,11.42,18,6.4,.46,'703918');face14(0,0,11.1,4.25,4.92,Math.PI,3);
 box(0,0,-11.88,18,6.4,.3,'65231c');
 box(0,.07,-11.28,6,6,.52,'9f471a');relief14();
 box(0,5.66,-10.7,6.32,.16,.64,'ffcb64');
 box(0,5.85,-10.69,6.49,.33,.7,'b35b1d');
 for(let j=0;j<3;j++)box(0,j*.16,-10.16,16-j*.45,.16,3.28-j*.47,j===1?'c2812f':'fff0d0');
 for(let x=-8;x<=8;x+=1) cylinder14(x,0,-8.14,.049,.047,1.04,'d59b43',8);
 for(let y of [.17,.93])box(0,y,-8.14,17,.061,.057,'fbc556');
 for(let i=-20;i<=20;i++)cylinder14(i*.143,5.53-.38*Math.abs(Math.sin(i*.24)),-10.26,.108,.108,.158,i%4?'ffb010':'bd1620',6);
}
function ritual14(){
 let t=life.clock,b=room.bell,y=2.78,X=Math.sin(13*b)*.14*b;
 for(let i=0;i<15;i++)cylinder14(X*(1-i/15),3+i*.21,7.43,.027,.023,.22,'d99638',6);
 cylinder14(X,y,7.43,.27,.11,.39,'ffbd3a');
 cylinder14(X,y-.06,7.43,.315,.295,.089,'ffe178');
 cylinder14(X*1.23,y-.19,7.43,.047,.033,.19,'c5862a');
 for(let s of [-1,1])for(let x of [2.25,3.76,5.97])for(let h of [1.14,1.6,2.07])for(let j=0;j<5;j++){
  let a=j*1.257;
  cylinder14(s*x+Math.sin(a)*.24,h,-9.45+Math.cos(a)*.24,.043,.002,.123+.04*Math.sin(8*t+x*2+h*6+j),'ffffac',6)
 }
 if(room.aarti>0){
  let x=Math.sin(life.clock*3)*.7,y=1.5+.26*Math.cos(life.clock*3);
  box(x,y,-7.3,.55,.06,.28,'e7ad34');for(let k=-2;k<=2;k++)pyramid(x+k*.1,y+.03,-7.3,.07,.17+.04*Math.sin(life.clock*14+k),.07,'fff2a4')
 }
 if(room.offered){
  let now=clamp((life.clock-room.flowersAt)/.87,0,1);
  cylinder14(0,.48,-9.22,.71,.83,.08,'ffbf49');
  for(let j=0;j<44;j++){
   let a=j*2.4,r=.099*Math.sqrt(j);
   cylinder14(Math.sin(a)*r,.54+(.57+.28*Math.sin(a))*Math.pow(1-clamp(now*1.6-j*.013,0,1),2),-9.22+Math.cos(a)*r,.136,.061,.21-r*.13,j%3?'cf1830':'ffad00',8)
  }
 }
}
