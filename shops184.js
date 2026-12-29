function drawBusiness(w,h){
 let shop=room.kind==='shop',a=player.a+cam+(life.meal?2.7:0),back=life.meal?1.65:4,
 eye=[clamp(player.x+Math.sin(a)*back,-6.7,6.7),life.meal?1.55:2.45,clamp(player.z+Math.cos(a)*back,-7.1,8.6)],
 vp=mul(perspective(w/h),look(eye,[player.x,1.2,player.z]));
 if(room.treatment){eye=[1.03+.21*Math.sin(room.treatment.t),1.58,1.78];vp=mul(perspective(w/h),look(eye,[0,1.18,0]))}
 else if(room.held&&room.pick>0){eye=[player.x,1.68,player.z+1.25];vp=mul(perspective(w/h),look(eye,[player.x+.6*room.side,1.23,player.z]))}
 gl.clearColor(.72,.73,.68,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(uVP,false,vp);gl.uniform3fv(uEye,eye);gl.uniform3fv(uSky,[.72,.73,.68]);gl.uniform1f(uDay,1);
 dynamic.length=0;batch=dynamic;plane(0,0,14,18,shop?'d4c3ae':'c2b6a1',0);
 for(let z=-8;z<9;z++)strip(-7,z,7,z,.02,.01,'b4a491');
 for(let x=-7;x<8;x++)strip(x,-9,x,9,.02,.01,'b4a491');
 box(0,4.5,0,14,.14,18,'e2dbcf');
 box(0,0,-8.8,14,4.5,.18,'bca18b');for(let side of [-1,1])box(side*6.9,0,0,.17,4.5,18,'e4d2bd');
 box(0,0,8.85,14,4.5,.18,'c3b5a3');box(0,.05,8.72,2.75,2.6,.11,'547983');sign(0,2.85,8.63,3.2,.64,Math.PI,26);
 for(let z=-6;z<=6;z+=4)box(0,4.25,z,3,.1,.38,'fff5dc');
 box(0,0,-5.2,11.8,1.14,1.8,'633d32');box(0,1.13,-5.2,12.1,.12,2,'eee1ce');
 interior13(shop);
 if(room.idx!=null&&!room.salon&&!room.books)windowDisplay(room.idx);
 for(let x of [-3,3]){
  box(x,2.93,-8.49,.065,1.51,.072,'372e21');
  pyramid(x,2.88,-8.49,.8,.45,.8,'82572f',9)
 }
 if(room.salon)salonProps();
 else if(room.books){libraryProps();sign(0,2.8,-8.65,7,1.1,0,room.idx)}
 else if(shop){
  for(let side of [-1,1])for(let z=-3.6;z<=3.6;z+=2.4){
   box(side*5.4,0,z,1.4,2.6,2.1,'704e3b');
   for(let j=0;j<3;j++){box(side*5.35,.45+j*.75,z,1.5,.09,2.2,'e4bb89');
    for(let k=0;k<4;k++)box(side*5.3,.55+j*.75,z-.77+k*.49,.75,.22,.39,['c15d59','304f6a','dfbd71','476c64'][(k+j)%4])}
  }
  sign(0,2.8,-8.65,7,1.1,0,room.idx??13);
 }else{
  for(let side of [-1,1])for(let z of [-3.1,1.3]){
   box(side*5.25,.78,z,1.45,.12,1.25,'976b48');box(side*5.25,0,z,.14,.78,.14,'303b3a');
   for(let end of [-1,1]){box(side*5.25,.38,z+end*.92,.68,.1,.68,'855845');box(side*5.25,.44,z+end*1.15,.68,.6,.09,'855845')}
   for(let k of [-1,1])box(side*5.25+k*.23,.91,z,.17,.12,.16,'e7e2c9');
  }
  if(room.id==='burger'||room.id==='garden')board9(room.id==='burger'?54:53,0,2.8,-8.65,8,1.15);else sign(0,2.8,-8.65,7,1.1,0,room.idx??3);
 }
 if(room.preparing)person(3.7,1.4-room.preparing*1.3,Math.PI,'486459',life.clock*2,false,5);
 if(room.served){box(5.25,.91,1.39,.63,.04,.52,'faf9ee');box(5.25,.95,1.39,.42,.18,.36,'d28442')}
 if(!room.salon)person(0,-6.85,Math.PI,'6c8589',0,false,4);
 if(!room.salon)for(let c of room.crowd)person(c.x,c.z,c.a,'b28642',0,false,c.id,shop?null:{item:'coffee',bite:(life.clock*.2+c.id*.2)%1});
 person(player.x,player.z,player.a,'345268',Math.abs(player.speed)>.15?1:0,true,0);
 for(let p of places)p.label.style.display='none';
 bind(db);gl.bufferData(gl.ARRAY_BUFFER,dynamic.view(),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);if(soft)softwareRender(vp,eye,w,h,false)
}

