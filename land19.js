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
 block19(x,-.1,z,w,h,d,c);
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
 box(14,.035,z,12,.025,3,'528a89')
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
 box(0,y+4.4,-t,6,2.1,3,'7e5d43');for(let x=-2;x<=2;x++)box(x,y+6.5,-t,.64,.75,2,'775642');
 box(-5,y+7,-t,.08,4,.08,'392f27');tri([-5,y+11,-t],[-5,y+9.5,-t],[-2,y+10,-t],color('ff7515'))
}
function build19(){
 const r=room,{i,k,names,land}=r,city=['work','cargo'].includes(k);
 const mesh=new VertexStream(),old=batch;batch=mesh;
 let end=(names.length-1)*64;
 const tile=(x,t)=>[x,ground19(x,t),-t];
 for(let t=-32;t<end+32;t+=2){
  let mid=path19(t+1);
  for(let x=-52;x<52;x+=2){
   let d=Math.abs(x+1-mid),n=Math.abs((x*7+t*13+x*t)%11);
   let col=city?(d<5?'474f55':d<9?'c2b79f':'86a267'):d<2?(n<5?'c49460':'d1a36f'):d<4?'a5b65e':n<4?'698746':n<8?'799651':'829c4c';
   if(!city&&d<4)col=n<4?'91a84f':'819848';
   if(!city&&d>12&&i===0&&t>85&&t<195)col=n<6?'806b4c':'927b59';
   if(i===6&&x< -9&&t>22&&t<95)col=t%8?'96b248':'557545';
   if(wet19(t+1)&&x>mid+5)col='8f865e';
   quad(tile(x,t),tile(x+2,t),tile(x+2,t+2),tile(x,t+2),color(col))
  }
  if(!city){
   for(let s=-2;s<2;s++){
    let corner=(u,q)=>{let x=path19(q)+u;return [x,ground19(x,q)+.055,-q]};
    quad(corner(s,t),corner(s+1,t),corner(s+1,t+2),corner(s,t+2),color(Math.abs(s+.5)>1?'b98b57':t%6?'d1a672':'cfa271'))
   }
  }
  if(city&&t%6===0)box(0,.01,-t,.13,.01,2.9,'ffebad');
  if(t%8===0&&!city){
   let x=path19(t)-2.85,y=ground19(x,t);
   box(x,y-.12,-t,.13,.82,.13,'795438');box(x,y+.53,-t,.17,.12,.17,'fbc64d')
  }
  if(wet19(t+1)){
   let y=(i===2?0:land.levels[2])-1.15;
   box(48,y-.15,-t-1,98,.15,2.04,t%8?'338d98':'388f97');
   for(let x=16;x<64;x+=7)box(x+Math.sin(x+t)*2,y+.01,-t-.8,1.9,.02,.09,'83c8bf')
  }
 }
 for(let t=-56;t<=end+64;t+=22)for(let s of [-1,1]){
  let x=s*(59+9*Math.sin(t)),y=ground19(0,t);
  pyramid(x,y-25,-t,91,city?32:47+15*Math.cos(t),96,t%4?'4c7866':'608575',8)
 }
 for(let t of [-65,end+68])for(let x=-66;x<67;x+=26)pyramid(x,ground19(0,t)-23,-t,96,41+9*Math.cos(x),89,'598271',8);
 for(let [x,t,h,n] of land.flora){
  let y=ground19(x,t),c=['35633e','4c783b','69873e','3e7752','567c33'][n];
  if(n===0&&!city){pyramid(x,y-.48,-t,1.5,1.45,1.3,'82715a',6);continue}
  if(Math.abs(x)<37)r.blocks.push({x,z:-t,w:.44,d:.44});
  box(x,y-.6,-t,.32,h*.78,.32,'694835');
  pyramid(x,y+h*.46,-t,h*.88,h*.48,h*.84,c,6);
  if(n===2||n===4){
   pyramid(x-h*.22,y+h*.59,-t,h*.7,h*.45,h*.63,'668c35',6);
   pyramid(x-h*.22,y+h*.59,-t,h*.7,-h*.22,h*.63,'436435',6)
  }
  pyramid(x,y+h*.46,-t,h*.88,-h*.24,h*.84,'365d36',6);
  if(h>=5)pyramid(x+1.35,y+h*.6,-t+.4,2.3,2,2.2,'648944',6)
 }
 for(let j=0;j<names.length;j++){
  let t=j*64,y=land.levels[j];
  if(k==='work')campus19(j,t);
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
   if(i===2&&j===2)for(let q=0;q<11;q++)box(12+q*4,y-2,-t-14,3.8,3.75,3,'8b8573')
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
 dynamic.length=0;batch=dynamic;
 function lift(h,f){let j=dynamic.length;f();for(;j<dynamic.length;j+=6)dynamic.data[j+1]+=h}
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
 if(!r.finished&&!r.photo)pyramid(m.x,ground19(m.x,-m.z)+2.8+.12*Math.sin(life.clock*3),m.z,.53,-.68,.53,'ffb117',6);
 if(!r.photo&&b>.96)lift(y+.065,()=>r.cycle?serviceBody({...player,service:'cycle',rider:'345268'}):person(x,z,a,'345268',player.speed,true,0));
 if(r.bag.length&&!r.photo)box(x+S*.34,y+1+life.height,z+C*.34,.56,.54,.39,'c08a45',a);
 let vp=mul(perspective(w/h),look(eye,aim));gl.clearColor(.53,.72,.84,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(uVP,false,vp);gl.uniform3fv(uEye,eye);gl.uniform3fv(uSky,[.53,.72,.84]);gl.uniform1f(uDay,1);
 for(let p of places)p.label.style.display='none';
 if(!soft){
  if(!draw19.buffer)draw19.buffer=gl.createBuffer();
  bind(draw19.buffer);
  if(draw19.last!==r.mesh){gl.bufferData(gl.ARRAY_BUFFER,r.mesh,gl.STATIC_DRAW);draw19.last=r.mesh}
  gl.drawArrays(gl.TRIANGLES,0,r.mesh.length/6)
 }else{dynamic.room(r.mesh.length);dynamic.data.set(r.mesh,dynamic.length);dynamic.length+=r.mesh.length}
 bind(db);gl.bufferData(gl.ARRAY_BUFFER,dynamic.view(),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);if(soft)softwareRender(vp,eye,w,h,false)
}
