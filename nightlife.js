const clubs=[{id:'neon',name:'Neon Courtyard',x:505,z:-269,idx:24},{id:'glow',name:'Afterglow',x:541,z:-269,idx:25}];
let beatTrack;
function stopMusic(){if(beatTrack)beatTrack.pause()}
function music(){
 if(typeof Audio==='undefined')return;
 if(!beatTrack){beatTrack=new Audio('pulse.mp3');beatTrack.loop=true;beatTrack.volume=.38}
 if(!musicOn||!room)return stopMusic();
 beatTrack.play().catch(()=>toast('Use Music to start audio'))
}
function clubStreet(){
 for(let c of clubs){
  let x=c.x,z=c.z-11,col=c.idx===24?'48ded6':'fa73aa';
  box(x,0,z,25,9,18,'25273e',0,true);
  for(let i=-2;i<=2;i++){
   box(x+i*5,.34,z+9.07,4.65,3.4,.15,i?'343459':'15141e');
   box(x+i*5,5.7,z+9.07,4.65,2.45,.15,'324363')
  }
  for(let i of [-1,1]){box(x+i*2.3,0,z+9.21,.15,3.85,.15,col);box(x+i*11.8,0,z+9.21,.18,8.8,.15,col)}
  sign(x,3.8,z+9.3,14,1.78,0,c.idx);
  box(x,8.6,z,25.3,.15,18.4,col);box(x,3.54,z+9,7,.12,2.3,col)
 }
}
function enterClub(c){
 if(vehicle)return toast('Park and exit first');
 releaseRide();room={...c,returnPoint:{...player},crowd:[]};
 for(let i=0;i<14;i++){
  let x=i<10?(i%5-2)*1.57:(i%2?-6.2:5.1),z=i<10?-3.1+3.4*Math.floor(i/5):i<12?2:4.5;
  room.crowd.push({x,z,id:i%12,a:i<10?i*.99:i%2?-1.6:1.6,snack:i>=10})
 }
 Object.assign(player,{x:0,z:6,a:0,speed:0});time=21*60;cam=0;life.dance=false;portraitMode=false;
 document.body.classList.add('inside');keysReset();music();toast(c.name+' · Walk to the bar on the right')
}
function exitClub(){
 Object.assign(player,room.returnPoint,{speed:0});room=null;life.dance=false;cam=0;portraitMode=false;stopMusic();
 document.body.classList.remove('inside');keysReset();toast('Kalyani Nagar')
}
function clubActions(){
 workPanel(room.name,'Kalyani Nagar · ₹'+money,[[life.dance?'Stop dancing':'Dance',useLifeAction],['Order a drink',()=>buyFood(room)],[musicOn?'Mute music':'Play music',()=>{musicOn=!musicOn;music()}],['Leave club',exitClub]])
}
function updateClub(dt){
 let axis=controls(),f=axis.forward;player.a-=axis.turn*dt*2.55;
 if(f)life.dance=false;
 player.speed=life.meal?0:f*3.75;
 for(let i=0;i<3;i++){
  let x=clamp(player.x-Math.sin(player.a)*player.speed*dt/3,-7.55,7.55),z=clamp(player.z-Math.cos(player.a)*player.speed*dt/3,-6.65,8.2);
  if((x>5.76&&z>-.5&&z<6.55)||room.crowd.some(c=>Math.hypot(x-c.x,z-c.z)<.94))break;
  player.x=x;player.z=z
 }
 walkPhase+=dt*player.speed*2.47;time+=dt*.6;
 let pr=$('prompt');pr.style.display='block';pr.textContent=player.x>4?'Order a drink':'Club menu';pr.onclick=interact;
 if(player.z>8)exitClub()
}
function drawClub(w,h){
 let t=life.clock,blue=room.idx===24,colors=blue?['32f5d3','c354fb','4754fe','26b8fc']:['ff6e4e','e03d99','ffaa4c','6940c1'];
 let a=player.a+cam+(life.meal?2.7:0),back=life.meal?1.72:4;
 let eye=[clamp(player.x+Math.sin(a)*back,-8.3,8.3),life.meal?1.58:2.42,clamp(player.z+Math.cos(a)*back,-8.7,9.6)];
 let vp=mul(perspective(w/h),look(eye,[player.x,life.meal?1.36:1.22,player.z]));
 gl.clearColor(.052,.04,.13,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(uVP,false,vp);gl.uniform3fv(uEye,eye);gl.uniform3fv(uSky,[.14,.06,.21]);gl.uniform1f(uDay,1);
 dynamic.length=0;batch=dynamic;
 plane(0,0,18,21,'1a1228',0);box(0,5.5,0,18,.15,21,'111124');
 for(let s of [-1,1]){box(0,0,s*10,18,6,.1,'221b3d');box(s*8.8,0,0,.1,6,20,'25162b')}
 for(let i=0;i<12;i++){
  let col=colors[(i+Math.floor(t*2))%4];
  box(-8.25+i*1.5,.1,-9.9,.13,4.8,.07,col);
  for(let s of [-1,1])box(s*8.7,.08,-9+i*1.61,.09,4.2,.081,col);
  box(-8.25+i*1.5,5.45,0,.05,.04,18,col)
 }
 for(let i=0;i<10;i++)for(let j=0;j<10;j++){
  const col=colors[(i+j+Math.floor(t*2))%4];
  plane(i-4.5,j-5.6,.968,.968,shade(color(col),.23+.15*Math.sin(i+t*6+j)),.024)
 }
 for(let i of [-1,1]){
  box(i*4.77,.12,-8.6,1.35,3,1.22,'151423');
  for(let j of [.96,2.28])box(i*4.77,j,-7.96,.87,.75,.03,'37304b')
 }
 box(0,0,-8.52,8,.42,2.7,'241e30');box(0,.42,-7.66,6,1.1,.89,'241934');
 for(let i=-12;i<=12;i++)box(i*.229,.51,-7.19,.192,.46+.39*Math.sin(t*8+i),.04,colors[(i+12)%4]);
 sign(0,2.91,-9.78,8.6,1.29,0,room.idx);sign(0,2.21,9.81,4,.8,Math.PI,26);
 person(0,-8.63,Math.PI,'115563',0,false,4,{dance:true});
 box(6.83,0,3,1.15,1.2,6,'692f4f');box(6.82,1.18,3,1.4,.063,6.1,colors[0]);
 sign(8.51,2.58,3,5,1,-Math.PI/2,27);
 for(let j=0;j<11;j++)box(6.98,1.25,.32+j*.51,.13,.31,.13,colors[j%4]);
 person(7.98,3,1.57,'045960',0,false,6,{item:'lime',bite:t%3/3});
 for(let o of room.crowd)person(o.x,o.z,o.a,'b28642',0,false,o.id,o.snack?{item:'juice',bite:(t*.29+o.id*.4)%1}:{dance:true});
 person(player.x,player.z,player.a,'345268',player.speed,true,0);
 for(let q of places)q.label.style.display='none';
 bind(db);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(dynamic),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);
 if(soft)softwareRender(vp,eye,w,h,false)
}
