'use strict';
function ground19(x,t){
 let g=room.land.grid,u=clamp((x+52)/2,0,51.999),v=clamp((t+32)/2,0,g.length-1.001),i=Math.floor(u),j=Math.floor(v);
 u-=i;v-=j;
 let a=g[j][i],b=g[j][i+1],c=g[j+1][i+1],d=g[j+1][i];
 return (u>v?a+(b-a)*u+(c-b)*v:a+(d-a)*v+(c-d)*u)/100
}
function path19(t){let a=room.land.centers,u=clamp((t+32)/2,0,a.length-1.001),j=Math.floor(u);return a[j]+(a[j+1]-a[j])*(u-j)}
function wet19(t){return room.i===2||[1,6].includes(room.i)&&Math.abs(t-128)<26}
function clear19(x,z,camera=false){
 const r=room,t=-z,d=x-path19(t);
 if(t< -15||t>r.names.length*64-48||Math.abs(x)>36||wet19(t)&&d>7)return false;
 if(r.cycle&&r.k==='work'&&x>8)return false;
 return !r.blocks.some(b=>Math.abs(x-b.x)<b.w/2+(camera?.13:.33)&&Math.abs(z-b.z)<b.d/2+(camera?.13:.33))
}
function block19(x,y,z,w,h,d,c){
 box(x,y,z,w,h,d,c);room.blocks.push({x,z,w,d})
}
function tower19(x,z,h,j,w=18,d=23){
 let c=['316178','297177','486486','457584'][j%4],trim='eee9d9';
 let glass=color(c).slice();if(!soft)glass[0]+=6;
 block19(x,-.1,z,w,h,d,glass);
 for(let y=1;y<h;y+=3.2){
  box(x,y,z,w+.26,.43,d+.26,'a5c4c9');
  box(x,y+.45,z,w+.14,.13,d+.14,'1a3849')
 }
 for(let s of [-1,1]){
  for(let n=-8;n<=8;n+=4)box(x+s*(w/2+.08),0,z+n,.32,h,.23,'7796a1');
  box(x+s*(w/2-.5),0,z-d*.42,1.65,h+1.4,2.4,trim)
 }
 box(x,h,z,w+2,.56,d+2,trim);box(x,h+.5,z,6,2,5,'798e95')
}
function campus19(j,t){
 let z=-t,i=room.i;
 tower19(-20,z,14+((j*11+i)%18),j);
 tower19(20,z-23,22+((j*9+i)%20),j+1,21,21);
 tower19(-23,z-28,15+j*2,j+2,23,20);
 const trim='e7e4ce',blue='28617a';
 block19(22,0,z,1,5,17,blue);
 for(let s of [-1,1]){
  block19(15,0,z+s*8,14,4.4,.42,blue);
  block19(8,0,z+s*5.5,.45,4.4,5,trim);
  box(8,1,z+s*5.5,.52,2.5,4.4,'54939e');
  box(8,3.95,z+s*3,.55,.5,6,trim)
 }
 box(14,4.42,z,17,.22,17,trim);box(14,4.37,z,8,.08,1.3,'fff4d3');
 block19(5,0,z-.86,2.5,.99,.6,'995a36');
 block19(17,0,z-4,4,.82,1.2,'ac774a');
 box(17,.82,z-4,1.35,.88,.11,'213c49');box(17,.92,z-3.93,1.22,.69,.02,'5fd1bb');
 block19(17,0,z+4,4,.84,1.2,'995a36');
 box(14,.035,z,12,.025,3,'528a89');
 for(let side of [-1,1]){
  box(17,.86,z+side*3.57,1.05,.035,.25,'22343e');
  box(19.9,.06,z+side*6,.82,.74,.82,'cf844e');
  for(let k=-1;k<=1;k++)box(19.9+k*.22,.77,z+side*6,.25,1.36-.33*Math.abs(k),.29,'428456')
 }
 for(let k=0;k<6;k++)box(16.83+(k%3)*.075,1.48-k*.089,z-3.906,.76+(k%3)*.15,.035,.011,k%2?'254153':'f4eac3');
 box(12,1.12,z-7.75,5.41,2.06,.09,'edf2ea');
 for(let n=0;n<15;n++)box(10.22+n%5*.87,1.46+Math.floor(n/5)*.53,z-7.69,.61,.41,.041,['74cbbb','ec9165','f0c65d'][n%3])
}
function fort19(t,y){
 for(let s of [-1,1]){
  let x=5.8*s;
  block19(x,y-1,-t,6.5,7.6,6.5,'594538');
  for(let n=0;n<12;n++){
   let a=n*Math.PI/6;
   for(let row=0;row<9;row++){
    let b=a+(row%2)*.25;
    box(x+Math.sin(b)*4,y-1+row*.88,-t+Math.cos(b)*4,2.26,.85,.48,['795846','845f48','69503e'][(n+row*2)%3],b)
   }
   box(x+Math.sin(a)*4,y+6.9,-t+Math.cos(a)*4,1.15,1,.68,'795846',a)
  }
  room.blocks.push({x,z:-t,w:8.4,d:8.4});
  block19(s*16,y-2,-t,14,8,3,'604837')
 }
 // Recessed voussoirs over a full-height pedestrian opening.
 const arch=(a,r,d)=>[Math.cos(a)*r,y+2.68+Math.sin(a)*r,-t+d];
 for(let j=0;j<17;j++){
  let a=Math.PI*j/17,b=Math.PI*(j+.98)/17,r=j===8?2.5:2.26;
  const c=color(['675951','726358','524c46','625954','807368'][j%5]);
  for(const front of [-1,1]){
   const z=front*(j===8?1.73:1.59);
   quad(arch(a,1.61,z),arch(b,1.61,z),arch(b,r,z),arch(a,r,z),c);
   const upper=k=>[Math.cos(k)*r,y+5.02,-t+front*1.46];
   quad(arch(a,r,z),arch(b,r,z),upper(b),upper(a),color('504b48'))
  }
  quad(arch(a,1.61,1.61),arch(b,1.61,1.61),arch(b,1.61,-1.61),arch(a,1.61,-1.61),color('4d4541'))
 }
 for(let s of [-1,1])for(let k=0;k<6;k++)box(s*1.97,y-.09+k*.46,-t,.71,.437,3.19,k%2?'5e5149':'74665b');
 box(0,y+4.89,-t,6,1.61,3,'5e5048');for(let x=-2;x<=2;x++)box(x,y+6.5,-t,.64,.75,2,'775642');
 box(-5,y+7,-t,.08,4,.08,'392f27');tri([-5,y+11,-t],[-5,y+9.5,-t],[-2,y+10,-t],color('ff7515'))
}
function nearAmenity(){
 if(!room?.wild19)return;
 return room.amenities.find(p=>dist(p,player)<2.75)
}
function useAmenity(p){
 if(p.type==='exit')return exitClub();
 if(p.type==='bench'){
  if(room.seconds-(room.restedAt??-90)<30)return toast('Already rested · Enjoy the view');
  room.restedAt=room.seconds;energy=Math.min(100,energy+12);time+=5;toast('Five minutes of rest · +12 energy');return
 }
 chat183('Chai tapri','What would you like? I can make your tea with fresh ginger.',[
 ['Ginger chai · ₹12',()=>{if(money<12)return toast('You need ₹12');money-=12;energy=Math.min(100,energy+8);life.water=Math.min(100,life.water+16);toast('Chai · +8 energy')}],
 ['Refill drinking water · Free',()=>{life.water=100;toast('Water refilled')}],['Later',()=>{}]],1)
}
function build19(){
 const r=room,{i,k,names,land}=r,city=['work','cargo'].includes(k);
 const mesh=new VertexStream(),old=batch;batch=mesh;
 let end=(names.length-1)*64;
 r.amenities=[];r.shuttles=[];
 if(city)for(let n=0;n<names.length;n++)r.shuttles.push({x:n%2?-2.6:2.6,z:-n*64-21,a:n%2?0:Math.PI,type:n%3?'car':'auto',c:['d7e2e4','ad503c','36566e'][n%3],variant:n%3===1?'suv':'sedan',roll:0});
 let seed=373+i*52;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const terrain=hex=>{const c=color(hex);return soft?c:[1.4+c[0],c[1],c[2]]};
 const tile=(x,t)=>[x,ground19(x,t),-t];
 for(let t=-32;t<end+32;t+=2){
  let mid=path19(t+1);
  for(let x=-52;x<52;x+=2){
   let d=Math.abs(x+1-mid);
   let ground=city?(d<5?'485058':d<9?'b6ad97':'627647'):i===1?'496833':i===0?'647539':i===6?'587c3f':'546f38';
   if(!city&&d>12&&i===0&&t>85&&t<195)ground='775e49';
   if(i===6&&x< -9&&t>22&&t<95)ground=t%8?'91aa3e':'496c36';
   if(wet19(t+1)&&x>mid+5)ground='99835b';
   quad(tile(x,t),tile(x+2,t),tile(x+2,t+2),tile(x,t+2),city?color(ground):terrain(ground))
  }
  if(!city){
   const side=(s,q)=>{const x=path19(q)+s*(1.65+.19*Math.sin(q*.54)+.12*Math.sin(q*4));return [x,ground19(x,q)+.048,-q]};
   for(let q=t;q<t+2;q++){
    for(let s of [-1,1])quad(side(0,q),side(s,q),side(s,q+1),side(0,q+1),terrain(i===0?'b08157':'c19868'))
   }
   for(let n=0;n<6;n++){
    let q=t+rand()*2,x=path19(q)+(rand()>.5?1:-1)*(.45+rand()*1.65),a=rand()*.11;
    tri([x-a,ground19(x-a,q)+.062,-q],[x+a,ground19(x+a,q)+.064,-q],[x,ground19(x,q+a)+.065,-q-a],color(n%2?'94734e':'d4b48a'))
   }
  }
  if(city&&t%6===0)box(0,.01,-t,.13,.01,2.9,'ffebad');
  if(t%8===0&&!city){
   let x=path19(t)-2.85,y=ground19(x,t);
   box(x,y-.12,-t,.13,.82,.13,'795438');box(x,y+.53,-t,.17,.12,.17,'fbc64d')
  }
  if(wet19(t+1)){
   let y=(i===2?0:land.levels[2])-1.15;
   if(soft)for(let j=0;j<5;j++){
    const a=8+j*8+3.5*Math.sin(t*3.745+j*.76),v=-t+.57*Math.cos(t+j*4);
    const length=1.2+.77*Math.sin(t+j*.65);
    tri([a,y+.024,v],[a+length,y+.024,v-.036],[a+.22,y+.026,v-.13],color(j%2?'77afb2':'337888'))
   }
   const span=soft?7:105;
   for(let u=-1;u<104;u+=span)quad([u,y,-t],[u+span,y,-t],[u+span,y,-t-2],[u,y,-t-2],soft?color('448f99'):[3,0,0])
  }
 }
 sahyadri(end,city,rand);regionalDetail(end);
 for(let [x,t,h,n] of land.flora){
  let y=ground19(x,t);
  if(!n&&!city){rockOutcrop(x,y,-t,.38+rand()*.73,rand);continue}
  if(Math.abs(x)<37)r.blocks.push({x,z:-t,w:.44,d:.44});
  groveTree(x,y,-t,h*(1+rand()*.48),rand);
  if(!city&&n%2&&Math.abs(x)<26)groveTree(x+.7,y-.15,-t+.6,1.45,rand)
 }
 if(!city)for(let t=-18;t<end+20;t+=.42){
  const reed=wet19(t)&&rand()<.38,s=rand()>.5?1:-1;
  let x=path19(t)+(reed?6.3+rand()*1.9:s*(2+rand()*4)),y=ground19(x,t);
  for(let v=0;v<6;v++){
   const xx=x+rand()*.5,zz=t+rand()*.46,h=ground19(xx,zz),blade=(reed?.86:.32)*(.42+rand());
   tri([xx-.04,h,-zz],[xx+.055,h,-zz],[xx+rand()*.41-.2,h+blade,-zz+.15],color(['698031','99a350','486432','a59a51'][v%4]))
  }
  if(reed&&rand()<.4)rockOutcrop(x,y-.1,-t,.68,rand)
 }
 for(let j=0;j<names.length;j++){
  let t=j*64,y=land.levels[j];
  if(k==='work'){
   campus19(j,t);routeBoard(29,5,.32,-t-.54,0,2.34,.39)
  }
  if(!j||i!==0){
   const ex=city?-6.25:path19(t-11)-2.55,ez=11-t,ey=ground19(ex,-ez);
   block19(ex,ey-.12,ez,.12,2.35,.12,'544636');
   for(let d of [-1,1])routeBoard(27,ex,ey+1.55,ez+d*.08,d>0?0:Math.PI,2.26,.46);
   r.amenities.push({x:ex,z:ez,type:'exit',name:'Exit to street'})
  }
  if(city)avenue(t,j,rand);
  if(!city&&j===0)trailBench(t+8,ground19(-4,t+8));
  if(i===2||i===1||i===6)teaStand(t,j);
  if(i===0&&j===1)for(let n=0;n<16;n++){let x=3+rand()*1.9;rockOutcrop(x,ground19(x,t)-.2,-t+rand()*2,.82,rand)}
  if(city)for(let a=-18;a<=18;a+=18){
   let x=-5.6;
   block19(x,0,a-t,.12,6,.12,'344651');
   box(x+1,6,a-t,2.1,.11,.12,'515f65');box(x+2,5.85,a-t,.95,.18,.35,'f3cf88');
  }
  if(i===1&&j===2)for(let n=0;n<20;n++){
   let sx=26+Math.sin(n)*3;
   box(sx,y-5,-t+n*2-20,6,7+Math.sin(n*3)*2,2.5,n%2?'644c40':'80654f')
  }
  if(i===0&&j===3)fort19(t,y);
  if(i===0&&j===4){
   block19(-4,y,-t,3,.65,3,'574439');box(-4,y+.65,-t,1.6,2.6,1.6,'423c37');pyramid(-4,y+3.25,-t,1.65,1.55,1.65,'b27447')
  }
  if(i===1&&j===0)for(let q=9;q<26;q++){let x=path19(q);box(x,ground19(x,q)-.35,-q,3,.45,1.05,'a18364')}
  if(i===2||i===1&&j===2||i===6&&j===2){
   for(let n=-4;n<=4;n++)box(6,y-.1,-t+n, .1,1.12,.1,'704835');
   box(6,y+.88,-t,.15,.15,8.2,'ab7a4f');
   if(i===2&&j===2){
    spillway(t,y);
    for(let n=0;n<68;n++){
     let z=-118-rand()*24,x=7.5+rand()*1.6;
     if(Math.abs(z+131)<2)continue;
     box(x,-1.4,z,.045,.9+rand()*1.06,.048,n%2?'819844':'aba550');
     if(n%3===0)box(x,-.19,z,.072,.23,.068,'9b643e')
    }
    for(let k=0;k<4;k++)box(10.2+k*2.1,-1.25,-134,.13,1.51,.13,'684638');
    box(13.3,-.18,-134,8.3,.14,1.02,'946344');
    box(5.53,0,-131,.11,1.32,.11,'af8745');box(5.53,1.28,-131,.47,.18,.19,'d7ae5e')
   }
   if(i===2&&j===1)birdHide(t,y);
   trailBench(t,y);
  }
  if(k==='cargo'||k==='farm'||i===0&&j===0){
   let x=k==='cargo'?13:4.8;
   if(k==='cargo')for(let s of [-1,1]){
    block19(s*20,0,-t,15,8,28,'aa6745');box(s*20,8,-t,16,.5,29,'395d6c');
    for(let u=-9;u<=9;u+=9)box(s*12.4,0,-t+u,.35,4.6,6,'60727b');
    box(s*22,8,-t,.95,10,.95,'77483f')
   }
   block19(x-1.8,y,-t,2.5,1,.92,'996339');
   for(let n=0;n<5;n++)box(x-3+n*.6,y+2.3,-t,.6,.14,2,n%2?'ffe4ad':'c75c33');
   for(let a of [-3,-.6])box(x+a,y,-t,.09,2.3,.09,'594437')
  }
 }
 r.mesh=mesh.view();batch=old
}
function draw19(w,h){
 let r=room,{x,z,a}=player,y=ground19(x,-z),b=r.photo?0:walkView.zoom??(r.cycle?5:3.95);
 a+=cam;
 let S=Math.sin(a),C=Math.cos(a);
 for(let n=.35;n<b;n+=.2)if(!clear19(x+S*n,z+C*n,true)){b=n;break}
 let eye=[x+b*S,Math.max(y+1.6+b*.24,ground19(x+b*S,-z-b*C)+1.28),z+b*C],aim=[x-3*S,y+1.23+clamp(ground19(x-3*S,-z+3*C)-y,-.65,1.8),z-3*C];
 let m=aim19(),bird=bird19();
 aim[1]+=Math.tan(walkView.tilt)*(b+3);
 if(r.photo)aim=[bird.x,y+2.4,bird.z];
 if(r.atDesk){eye=[x-2.2,1.71,z+1.3];aim=[x,1.16,z-.72]}
 dynamic.length=0;batch=dynamic;
 function lift(h,f){let j=dynamic.length;f();for(;j<dynamic.length;j+=6)dynamic.data[j+1]+=h}
 if(r.i===2&&z< -78){
  let h=-.92+.055*Math.sin(life.clock*2);
  box(19,h-.28,-134,3.95,.6,1.43,'bd3326');box(19,h+.32,-134,4.1,.1,1.51,'fff0c9');
  box(19,h+.42,-134,2.23,.06,.87,'6e3d30');box(19,h+.42,-134,.13,1.85,.12,'504d3f');box(19.4,h+2,-134,.78,.43,.06,'dc3f22');
  for(let n=0;n<6;n++){
   const a=life.clock*.14+n*1.07,X=18+7*Math.sin(a),Z=-131+5*Math.cos(a),Y=3+n*.51+.23*Math.sin(3*a);
   for(let s of [-1,1])tri([X,Y,Z-.24],[X,Y,Z+.17],[X+.64*s,Y+.27*Math.sin(life.clock*5+n),Z],color('eeeacb'))
  }
  if(venture().on&&venture().step>=5)lift(ground19(2.72,125),()=>person(2.72,-125,1.57,'347c79',0,false,4))
 }
 if(r.atDesk){box(x,.01,z,.6,.47,.62,'2a4654');box(x,.42,z+.27,.65,.61,.08,'296277')}
 for(let v of r.shuttles)if(Math.abs(v.z-z)<60)streetVehicle(v);
 for(let p of r.amenities)if(p.type==='tea'&&dist(p,player)<28)lift(ground19(p.x-1,-p.z),()=>person(p.x-1,p.z,-1.57,'ce6b36',0,false,3));
 if(soft&&wet19(-z))for(let n=0;n<245;n++){
  let q= -z+46*Math.sin(n*18.46),xx=8+28*(.5+.5*Math.cos(n*24.7));
  if(!wet19(q)||q< -31||q>64*r.names.length-32)continue;
  const w=.55+.42*Math.sin(life.clock*1.1+n);
  plane(xx,-q,.85*w,.035+w*.082,n%2?'75afb2':'377f8a',(r.i===2?0:r.land.levels[2])-1.126)
 }
 for(let j=0;j<r.names.length;j++){
  let t=j*64;if(Math.abs(t+z)>64)continue;
  let H=r.land.levels[j];
  if(r.k==='work'){
   lift(0,()=>person(5,-t-1.55,Math.PI,'187e83',0,false,2));
   lift(0,()=>person(11,4-t,1.8,'85364b',0,false,5))
  }else if(r.i!==1&&r.i!==2)lift(H,()=>person(1.4,-t-1,Math.PI,'c16239',0,false,j+2));
  if(r.i===1||r.i===2||!r.i&&r.j===5){
   let bx=15+Math.sin(life.clock*.72)*2,bz=-t-6+Math.cos(life.clock*.61)*3,by=H+2.4;
   box(bx,by,bz,.92,.32,.38,'fffde6');box(bx-.44,by+.19,bz,.23,.52,.22,'fffef3');box(bx-.72,by+.57,bz,.48,.09,.12,'ffac21');
   for(let s of [-1,1])tri([bx-.35,by+.18,bz],[bx+.49,by+.24,bz],[bx+.2,by+.45+.6*Math.sin(life.clock*5),bz+s*1.06],color('f6f4e8'))
  }
 }
 for(let n=0;n<r.names.length*2;n++){
  let t=(n*32+life.clock*1.45)%(r.names.length*64-14)-9;
  if(Math.abs(t+z)>33||Math.abs(t+z)<2)continue;
  let px=r.k==='work'||r.k==='cargo'?-6.6:path19(t)-1.24;
  lift(ground19(px,t)+.05,()=>person(px,-t,Math.atan2(path19(t)-path19(t+1),1),n%2?'955636':'246856',1.45,false,n%8))
 }
 if(!r.photo){
  const pt=a=>[x+.43*Math.cos(a),ground19(x+.43*Math.cos(a),-z-.31*Math.sin(a))+.076,z+.31*Math.sin(a)];
  for(let n=0;n<10;n++)tri(pt(n*Math.PI/5),pt((n+1)*Math.PI/5),[x,y+.076,z],color(r.shuttles.length?'30363a':'5e5438'))
 }
 if(!r.finished&&!r.photo)pyramid(m.x,ground19(m.x,-m.z)+2.8+.12*Math.sin(life.clock*3),m.z,.53,-.68,.53,'ffb117',6);
 if(!r.photo&&b>.96)lift(y+.065,()=>r.cycle?serviceBody({...player,service:'cycle',rider:'345268'}):person(x,z,a,'345268',player.speed,true,0));
 if(r.bag.length&&!r.photo)box(x+S*.34,y+1+life.height,z+C*.34,.56,.54,.39,'c08a45',a);
 let vp=mul(perspective(w/h),look(eye,aim));const hour=time%1440/60,light=clamp(Math.min(hour-5.4,19.75-hour)/2,.19,1)*(weather==='Rain'?.82:1);
 $('panorama').style.opacity=.32+.68*light;
 $('skyStrip').style.transform='translateX('+(((a/Math.PI*2)%4+4)%4*100)+'vh)';
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(uVP,false,vp);gl.uniform3fv(uEye,eye);gl.uniform3fv(uSky,[.53,.72,.84]);gl.uniform1f(uDay,light);
 for(let p of places)p.label.style.display='none';
 if(!soft){
  draw19.clock??=gl.getUniformLocation(prog,'outingClock');
  gl.uniform1f(draw19.clock,1+life.clock);
  if(!draw19.buffer)draw19.buffer=gl.createBuffer();
  bind(draw19.buffer);
  if(draw19.last!==r.mesh){gl.bufferData(gl.ARRAY_BUFFER,r.mesh,gl.STATIC_DRAW);draw19.last=r.mesh}
  gl.drawArrays(gl.TRIANGLES,0,r.mesh.length/6)
 }else{dynamic.room(r.mesh.length);dynamic.data.set(r.mesh,dynamic.length);dynamic.length+=r.mesh.length}
 bind(db);gl.bufferData(gl.ARRAY_BUFFER,dynamic.view(),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);if(soft)softwareRender(vp,eye,w,h,false);else gl.uniform1f(draw19.clock,0)
}

// Nested escarpments. Each profile follows the local elevation of the valley,
// with a bench of dark basalt below a broken grass-covered crest.
function sahyadri(end,city,rand){
 for(let layer=0;layer<3;layer++){
  let edge=layer===0?51:layer===1?94:171;
  let width=edge+layer*31,depth=end*.5+edge-21,prev,first;
  const base=['496540','3b5f58','475e70'][layer],cliff=['5e5145','4f5854','475967'][layer];
  const count=208;
  for(let n=0;n<=count;n++){
   let a=2*Math.PI*n/count,cs=Math.cos(a),sn=Math.sin(a),f=Math.max(Math.abs(cs),Math.abs(sn));
   let x=cs/f*width,t=end*.5+sn/f*depth;
   let near=ground19(x,t),middle=ground19(0,t),high=city?.48:1;
   let seed=layer*1.87+room.i*.62;
   const wave=3*Math.sin(6*a+seed)+2*Math.cos(11*a-seed)+Math.sin(21*a+.96);
   let h=middle+high*((layer===0?6:layer===1?17:39)+wave*(layer+1)*1.08+rand()*1.22);
   if(!layer&&x>0&&room.i===2)h=Math.min(h,-2.3);
   if(!layer&&room.i===0&&x>0)h-=17;
   if(!layer&&room.i===2)h=Math.min(h,3.2);
   let rise=Math.max(1,h-middle),factor=.87+.11*Math.cos(a*16)+.07*rand();
   let row=[[0,Math.min(near,middle)-32],[.08,Math.min(h-1,middle)-2],[.42,h-rise*.19],[.45,h-.7],[.55,h]];
   let pts=row.map(([u,y])=>[x*(1+u),y,-(t-end*.5)*(1+u)-end*.5]);
   if(!n)first=pts;if(n===count)pts=first;
   if(prev)for(let j=0;j<4;j++){
    const tint=shade(color(j===2?cliff:base),factor*[.74,.95,.85,1.13][j]);
    if(!soft||j!==1)quad(prev[j],pts[j],pts[j+1],prev[j+1],tint);
    else{
     const mix=(line,u)=>line[j].map((p,k)=>p+(line[j+1][k]-p)*u);
     for(let s=0;s<5;s++)quad(mix(prev,s/5),mix(pts,s/5),mix(pts,(s+1)/5),mix(prev,(s+1)/5),tint)
    }
   }
   if(prev&&layer===1&&!city&&h>middle+8){
    for(let k=1;k<=3;k++){
     const at=(line,u)=>line[2].map((v,i)=>v+(line[3][i]-v)*u);
     quad(at(prev,k*.23),at(pts,k*.23),at(pts,k*.23+.055),at(prev,k*.23+.055),color('413e3b'))
    }
   }
   prev=pts
  }
 }
}
function groveTree(x,y,z,h,rand){
 const a=rand()*Math.PI,w=h*(.67+rand()*.39),gain=.76+rand()*.26;
 for(let j=0;j<2;j++)wall(x,y-.22,z,a+j*Math.PI/2,w,h,3,gain);
 if(h<3||Math.abs(x)>24)return;
 if(Math.abs(x)<15){
  box(x,y-.22,z,.19,h*.42,.2,'514233');
  for(let side of [-1,1]){
   const tip=[x+side*.146*h,y+h*.53,z+side*.071*h];
   tri([x-.13,y+h*.2,z],[x+.13,y+h*.22,z],tip,color('4b4035'));
   tri([x,y+h*.22,z-.14],[x,y+h*.18,z+.14],tip,color('584735'))
  }
 }
 // Low, textured contact shadows follow the actual triangular walking surface.
 let pt=(u,v)=>[u,ground19(u,-v)+.025,v];
 const d=w*.38;
 surface(pt(x-d,z),pt(x+d,z),pt(x+d*1.65,z-d*1.43),pt(x-d*.35,z-d*1.43),3,.38)
}
function rockOutcrop(x,y,z,r,rand){
 let top=[x-r*.12,y+r*.63,z+r*.12],prev,base,first;
 for(let n=0;n<=7;n++){
  const a=n*2*Math.PI/7,d=r*(.68+.34*rand()),p=[x+d*Math.cos(a),y+r*(.25+.24*rand()),z+d*.67*Math.sin(a)];
  if(!n)first=p;
  let q=n===7?first:p,b=[x+(q[0]-x)*1.25,y-r*.61,z+(q[2]-z)*1.38];
  if(prev){quad(base,b,q,prev,color(['65594d','534e44','676054'][n%3]));tri(prev,q,top,color('92846c'))}
  prev=q;base=b
 }
}
function spillway(t,y){
 const z=-t-17;
 for(let n=0;n<14;n++){
  const x=10+n*4.7;
  box(x,y-3,z,4.73,4.65,3.9,'877863');
  box(x,y-.95,z+2,3.97,2.47,.18,'43535a');
  for(let k=0;k<5;k++)box(x,y-.93+k*.49,z+2.11,3.94,.075,.1,'738182');
  box(x-2.1,y-2,z+.18,.82,4.28,4.81,'b4ab92');
  box(x,y+1.67,z,4.76,.36,5,'c8b89e');
  for(let j of [0,1])box(x,y+2.35+j*.42,z+2.29,4.75,.07,.08,'d5ae60');
  box(x,y+2,z+2.29,.09,.8,.08,'555e5d');
  if(n%3===1){
   box(x,y+2,z,3.1,1.64,2.4,'deb98b');box(x,y+2.61,z+1.24,2.43,.84,.1,'315564');
   box(x,y+3.67,z,3.65,.3,2.94,'9a4933')
  }
 }
}
function trailBench(t,y){
 let x=path19(t)-3.55;y=ground19(x,t);
 room.amenities.push({x,z:-t,type:'bench',name:'Rest on bench'});
 block19(x,y-.14,-t,.65,.58,2.22,'463a31');
 for(let i=0;i<3;i++){
  box(x-.21+i*.22,y+.45,-t,.2,.085,2.4,'ae7747');
  box(x-.32,y+.64+i*.17,-t,.07,.135,2.4,'995f3d')
 }
}
function birdHide(t,y){
 let x=5.86,z=-t-7;
 block19(x,y-.26,z,1.65,.42,3.9,'71533a');
 for(let a of [-1,1])for(let b of [-1,1])box(x+a*.75,y,z+b*1.8,.12,2.65,.12,'4d4032');
 for(let h of [.2,.5,.8,1.1,2,2.3])box(x+.75,y+h,z,.13,.27,3.74,'946e43');
 box(x,y+2.54,z,2.7,.26,4.66,'564833')
}
function teaStand(t,j){
 const x=path19(t+4)-5.4,z=-t-4,y=ground19(x,-z);
 room.amenities.push({x,z,type:'tea',name:'Chai tapri'});
 block19(x,y-.5,z,1.8,1.45,2.93,'825337');
 box(x,y+1,z,2,.12,3.08,'d6bb88');routeBoard(28,x+.91,y+.43,z,Math.PI/2,2.78,.41);
 for(let i of [-1,1])box(x,y+.8,z+i*1.35,.1,1.96,.1,'5e4134');
 for(let k=0;k<9;k++)box(x,y+2.5,z-1.6+k*.4,2.84,.18,.4,k%2?'f4deb3':j%2?'b3492c':'286f65');
 for(let i=0;i<6;i++)box(x+.34,y+1.12,z-1.1+i*.42,.22,.17+.13*(i%3),.25,['e29a34','bcc6bf','b64931'][i%3])
}
function avenue(t,j,rand){
 for(let s of [-1,1]){
  for(let n=-26;n<30;n+=10){
   let z=n-t,x=s*5.22;
   box(x,.02,z,.35,.17,10,n%4?'f1e5cf':'333a3f');
   if(Math.abs(n)<7)continue;
   block19(7.2*s,.03,z,1.5,.62,3.7,'b7b5a8');
   groveTree(7.2*s,.61,z,5+rand()*2.5,rand)
  }
  if(room.k==='work'){
   let height=24+rand()*34;
   box(42*s,-1,-t+13,18,height,27,soft?'507184':[6.19,.42,.56]);
   box(42*s,height-1,-t+13,19,.74,28,'c2c9c6');
   for(let v=0;v<5;v++)box(42*s,-.2,-t+3+v*5,18.5,height,.46,'a6bcc5')
  }
 }
 for(let k=-4;k<=4;k++)box(k,.024,-t+8,.52,.01,2.5,'d9d3c0')
}

// Independent visual seed keeps gameplay collision and landing positions stable.
function regionalDetail(end){
 const r=room,i=r.i;
 let seed=811+i;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 if(i===0||i===1||i===6){
  for(let t=3;t<end+6;t+=1.1){
   let x=path19(t),h=ground19(x,t);
   if(i===0&&Math.abs(ground19(x,t+.8)-h)>.17){
    box(x,h-.16,-t,2.82,.21,1.14,'74604d');
    box(x,h+.018,-t+.5,2.79,.083,.14,'ac9373')
   }
   if(i===0&&t>172&&t<206)continue;
   if(t%64<7||t%64>56)continue;
   const dir=Math.sin(t*.08)<0?1:-1,b=x+dir*(5.1+rand()*1.7);
   if(wet19(t)&&dir>0)continue;
   let base=ground19(b,t);
   if(i===0||i===1&&t>107&&t<145){
    for(let j=0;j<3;j++){
     const w=2.2-j*.27,top=base+.37*j;
     box(b,top-.53,-t,w,.62,1.29,['574442','795e4d','977453'][j],rand()*.28)
    }
   }else if(i===6&&t<111){
    for(let a=0;a<5;a++)box(b+dir*a*1.12,ground19(b+dir*a*1.12,t)-.12,-t,.68,.34,1.27,a%2?'70813d':'99a448')
   }
   if(Math.floor(t)%3===0){
    const xx=x+dir*2.58,y=ground19(xx,t);
    for(let j=0;j<6;j++){
     let z=-t+rand()*.79,xx1=xx+rand()*.8;
     tri([xx1-.16,y,z],[xx1+.16,y,z],[xx1+.09,y+.35+rand()*.38,z+.12],color(j%3?'62833b':'d6a344'))
    }
   }
  }
 }
 if(i===2)for(let t=-10;t<end+15;t+=.8){
  const x=path19(t)+7.65+rand()*1.1,y=ground19(x,t);
  if(t<106||t>135)rockOutcrop(x,y-.23,-t,rand()*.6+.32,rand);
  if(t>42&&t<90){
   const X=x+rand()*7;
   for(let j=0;j<3;j++)box(X+j*.34,-1.127,-t+.19*j,.52,.025,.41,j===1?'819f60':'50814a',rand())
  }
 }
 if(r.k==='work')for(let j=0;j<r.names.length;j++){
  const z=-64*j;
  for(let k=0;k<6;k++)box(-10.77,.24,z-9+k*3.4,.32,11.3,.28,'d8e9ec');
  for(let k=0;k<5;k++)box(-10.75,1.42+2.53*k,z,.33,.13,18.7,'dee4de');
  for(let k=0;k<3;k++)box(8.5,4.63+k*.28,z,2+k,.19,15-k*2,'438390');
  for(let k=0;k<8;k++)box(-6.32,.06,z+10+k*.41,1.45,.11,.24,'719348')
 }
 if(i===5)for(let t=0;t<end+1;t+=64)for(let x of [-14,14]){
  for(let j=0;j<4;j++){box(x,.03,-t+11+j*2.4,5.3,2.24,2.26,j%2?'397583':'b45733');for(let k=-2;k<=2;k++)box(x+k,.12,-t+12.14+j*2.4,.08,1.99,.07,'703f33')}
  r.blocks.push({x,z:-t+14.61,w:5.33,d:9.64})
 }
}
