function drawClub(w,h){
 let t=room.beatTime=cityAudio.clubClock(),colors=[['32f5d3','c354fb','4754fe','26b8fc'],['ff6e4e','e03d99','ffaa4c','6940c1'],['7c48ea','35b7ff','ff8ad7','c2a4ff'],['ffd37a','a3883a','faf0cf','be7b25'],['fc9fd0','9eaefc','47ddbe','f3cdff']][room.theme]||['32f5d3','c354fb','4754fe','26b8fc'];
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
 for(let o of room.crowd)person(o.x,o.z,o.a,'b28642',0,false,o.id,o.snack?{item:['beer','wine','vodka','juice'][o.id%4],bite:(t*.29+o.id*.4)%1}:{dance:true});
 person(player.x,player.z,player.a,'345268',player.speed,true,0);
 for(let q of places)q.label.style.display='none';
 bind(db);gl.bufferData(gl.ARRAY_BUFFER,dynamic.view(),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);
 if(soft)softwareRender(vp,eye,w,h,false)
}

// Walkable shop and restaurant interiors, with counters and separate menus.

