function stationGeometry(elevated,line){
 let accent=line==='pink'?'cc3274':line==='aqua'?'278fa7':'8356b2';
 plane(0,0,18,38,'d5d6d1',-.02);
 // Surface finishes: tiled concourse with platform edge and tactile strip.
 for(let x=-8;x<=8;x+=2)plane(x,0,.045,38,'a5aba9',.01);
 for(let z=-18;z<=18;z+=2)plane(0,z,18,.045,'a5aba9',.011);
 box(-8.5,0,0,.3,6,38,'b8c6c9');box(8.5,0,0,.3,6,38,'b8c6c9');
 for(let side of [-1,1])for(let z=-16;z<18;z+=8){box(side*6.8,0,z,.55,5.8,.65,'adb6b6');box(side*6.8,2.4,z,.68,.35,.8,accent)}
 if(!elevated){box(0,5.8,0,18,.45,38,'e2e5df');for(let z=-15;z<18;z+=5)box(0,5.55,z,5,.15,.24,'ffffff')}
 else{for(let z=-15;z<18;z+=8){box(0,5.9,z,18,.35,.5,'88989d');box(-7,3.5,z,.2,2.1,3,'95b9c4');box(7,3.5,z,.2,2.1,3,'95b9c4')}box(0,6.25,0,18,.35,38,'e3e8e6')}
 // Ticket gates and service area; clear path down the middle.
 for(let x of [-4,-2,2,4]){box(x,0,4,1.2,1,.9,'879898');box(x,1,4,1.15,.12,.85,accent);box(x,.72,3.5,.5,.16,.1,'55bb7c')}
 box(5.8,0,11,3.4,2.1,4,'7f979e');box(5.8,2.2,10.8,3.4,.8,.3,accent);box(-5.8,0,10,2.9,2.1,3.5,'e0ded3');
 if(metro.walk.z<12)sign(0,3.55,16.3,4,.89,Math.PI,26);
 sign(0,2.81,-10.8,4,.95,0,31);
 for(let side of [-1,1]){
  box(side*2.32,0,14.4,.12,1.04,4.7,'708391');
  for(let j=0;j<12;j++){let u=(j+life.clock*1.8)%12;box(side*2.91,.061*u,12.3+.39*u,1,.12,.4,'636e77')}
 }
 // Lift and stairs.
 box(-5.9,0,15,3.1,3.1,3.4,'a2b0b5');box(-5.9,0,13.25,1.8,2.65,.12,'586c75');
 for(let z=15;z<18;z+=.6)box(0,(z-15)*.25,z,4.4,.3,.58,'bdc9c9');
 // Platforms with tracks and yellow tactile warning.
 plane(5.2,-6,1,23,'e0bb46',.025);plane(7.8,-6,1.8,23,'414a4e',.018);plane(7.35,-6,.12,23,'a9aeb0',.025);plane(8.17,-6,.12,23,'a9aeb0',.025);
 for(let z=-16;z<=2;z+=4){box(-5.3,.35,z,2.5,.22,.8,'67848e');box(-6.4,0,z,.18,.34,.8,'6d7475')}
 for(let z=-14;z<5;z+=8){box(0,4.7,z,5.8,.8,.22,accent);box(0,4.5,z+.15,2.8,.12,.05,'edece1')}
 box(0,4.4,10,6,.9,.26,accent);box(0,4.2,10+.16,4,.13,.05,'f3f1e3');
 // A stationary metro car alongside the platform; doorways/windows.
 box(8.05,.2,-6,2.7,3.15,22,'e7e9e6');box(8.05,1.9,-6,2.8,.48,22,accent);for(let z=-15;z<4;z+=3.1){box(6.65,1.55,z,.05,.95,1.8,'65838e');box(6.64,.4,z+1.3,.05,2.5,.14,'c4cccc')}
}
// A lower seat, bent knees, relaxed arms and feet resting on the floor.
function cabin(m){
 const aqua=m.line==='aqua',a=m.line==='pink'?'ca3574':aqua?'189cac':'8051a0',l=GEO.lines[m.line],motion=m.state==='moving',outside=metroLevel(m.station,m.line)==='Elevated';
 const slide=m.dir*ease(m.ride)*44;
 plane(0,0,4.3,23,'667c85',0);
 for(let z=-11;z<11;z+=1)plane(0,z,4.25,.017,'798591',.009);
 for(const side of [-1,1]){
  let X=side*2.1;
  const B=(y,z,h,d,col,off=0,w=.12)=>box(X+off*side,y,z,w,h,d,col);
  for(const z of [-9,-3,3,9]){
   B(0,z,1.03,4.15,'c6cfcd');B(2.25,z,.88,4.15,'e8eaea');B(1,z,1.25,.08,'88949c');
   for(const i of [-1,1])B(1,z+i*1.92,1.35,.25,'ecede6');
   B(.97,z,.075,3.9,'4f5f65');B(2.23,z,.06,3.89,'4f5f65');
   B(.21,z,.32,3.92,'4a5d67',-.08,.25);
   for(let i=-2;i<=2;i++){
    B(.46,z+i*.73,.10,.70,i===2?'d7ae55':a,-.4,.68);B(.56,z+i*.73,.45,.70,i===2?'dcba64':a,-.13,.14);
   }
   for(let i of [-1,1]){B(.03,z+i*1.88,2.75,.053,'b5c5c7',-.83,.055);B(.54,z+i*1.88,.56,.058,'90a7b0',-.46,.69)}
  }
  for(let z of [-6,0,6]){
   B(2.47,z,.61,1.88,'d7dfe1');B(2.55,z,.23,1.58,'253746',-.09);
   let unlocked=m.state==='open'&&side===1;
   const warning=m.state==='closing'||m.state==='opening';
   B(2.59,z,.085,1.15,unlocked?'56dca3':warning&&Math.sin(m.elapsed*16)>0?'ffc559':'ce5147',-.16,.025);
   for(let j of [-1,1])B(2.42,z+j*.92,.12,.075,unlocked?'55d59b':'c64a3e',-.06,.06);
   B(.01,z,.018,1.88,'f9ba43',-.12,.23);
   let opening=side===1?m.door:0;
   for(let j of [-1,1]){
    let zp=z+j*(.46+opening*.9);
    B(0,zp,1.02,.92,'b7c3c5',.10);B(2.08,zp,.39,.92,'c1cbcc',.10);
    B(.83,zp,.085,.92,a,.025);B(1,zp-.4,1.16,.12,'627682',.1);B(1,zp+.4,1.16,.12,'627682',.1);
    B(.08,zp-j*.44,2.35,.04,'354753',.012,.045);
    B(.72,zp,.04,.83,'e8ede9',.026,.025);B(1.37,zp,.045,.78,'ffe69d',.09,.024);
    B(2.12,zp,.18,.28,'f4efda',.02,.025);B(2.16,zp,.1,.13,'bd483c',.001,.021)
   }
  }
  B(2.96,0,.18,22.2,'b3c0c7',-.21,.58);B(2.84,0,.09,21.8,'fffff8',-.5,.25);
  B(2.47,0,.05,21,'a4b7be',-1.18,.055);
  for(let z=-10;z<=10;z+=1.35){B(2.2,z,.28,.034,'48535e',-1.18,.035);B(2.12,z,.043,.18,a,-1.18,.05);for(let dx of [-.075,.075])B(2.15,z+dx,.105,.033,a,-1.18,.032)}
  // Platform edge in the open door and scenery passing the windows.
  if(!motion){
   plane(side*4.25,0,4.15,35,'c3c4bc',-.035);plane(side*2.65,0,.32,33,'ebbc49',.021);
   for(let z=-14;z<15;z+=4){B(0,z,3.5,.34,'a0adb2',3,.4);B(1.42,z,.44,.4,a,3,.5)}
   B(3.35,0,.16,38,'aebbc0',2.5,4.7);
   for(let j=-4;j<5;j++)B(.035,j*.6,.012,.06,'edf1ef',.61,.29);
   B(-.1,0,4,38,outside?'b2d5e2':'8d9a9f',5);B(1.5,0,.35,36,a,4.91);
   for(let i=-2;i<=2;i++)wall(side*6.81,1.07,i*5.9,side>0?-Math.PI/2:Math.PI/2,2.7,1.28,12,1.1);
   if(side===1){
    let step=m.state==='open'?clamp(m.elapsed/3,0,1):0;
    if(m.state==='open'||m.state==='opening'){
     human(1.46+step*3.22,6,-Math.PI/2,'c9803a',1+step*3);
     human(4.62-step*3.2,-6,Math.PI/2,'419a85',1+step*3)
    }
    human(4.7,1.3+Math.sin(life.clock)*.66,0,'8b5255',life.clock)
   }
  }else if(outside){
   for(let j=0;j<13;j++){let z=((j*4+slide+90)%52)-26;B(-7,z,7+(j*7%6),3.75,['b08b71','c4bda4','b1bcb7'][j%3],8,2.6);for(let fl=1;fl<j*7%6;fl++)B(fl-.2,z,.46,2.38,'657886',6.65,.16);if(j%2===0)wall(side*10.21,-5,z,side>0?-Math.PI/2:Math.PI/2,3.8,6+j%5,j%3===0?1:0,.93);
   B(0,z,.6,2.9,'758998',6.5,.5);B(-1,z,.9,4,'6d945b',4,.9)}
   B(-1,0,1.42,48,'9ca9ac',1.4)
  }else{
   B(-1,0,5,42,'232f38',2);for(let j=0;j<10;j++){let z=((j*4+slide+80)%40)-20;B(1.8,z,.22,.9,'ebcc8c',1.9);B(-.2,z,4,.23,'36454c',1.7)}
  }
 }
 box(0,3.12,0,4.25,.14,22.3,'afbfc5');
 for(let j=-10;j<=10;j+=2){
  box(0,3.085,j,3.9,.035,.023,'6a838d');
  for(let x of [-.99,.99]){
   box(x,3.04,j, .38,.055,1.84,'435968');
   box(x,3.032,j,.27,.02,1.74,'fffef0')
  }
  for(let x of [-.23,-.115,0,.115,.23])box(x,3.064,j,.052,.036,1.54,'455863')
 }
 for(let x of [-.83,.83])strip(x,-11,x,11,.05,.017,a);
 
 for(let end of [-11,11]){box(0,0,end,4.2,3.2,.14,'b5c5cd');box(0,0,end*.99,1.45,2.4,.09,'526472');box(0,2.53,end*.99,1.65,.25,.12,a)}
 for(let [s,z,c] of [[1,-3,'c78b47'],[1,3.73,'447885'],[-1,-3.73,'a35953'],[1,2.27,'ad657c'],[-1,3.73,'839472'],[-1,-7.6,'8785ae']])passenger(s,z,c,'b97a53');
 if(m.seated)passenger(-1,1.54,role==='police'?'eeeae1':role==='municipal'?'e6993d':'2f80a0','b57a56',true);
 else human(m.walk.x,m.walk.z,m.walk.a,'2f80a0',m.walk.speed?1:0)
}
function renderMetro(){
 let m=metro,p=m.walk,train=m.mode==='train',w=canvas.width,h=canvas.height,eye,tgt;
 if(train&&m.doorView){
  eye=[-1.12,1.46+(m.seated?0:.3),.12];tgt=[2.2,1.33,0]
 }else if(train&&m.seated){
  let sway=m.state==='moving'?Math.sin(performance.now()*.004)*.025:0;
  eye=[-.55,1.79+sway,4.15];tgt=[.27,1.19,-.1];
 }else{
  let back=train?2.95:3.2;
  eye=[clamp(p.x+Math.sin(p.a)*back,train?-1.2:-7,train?1.2:7),train?2.28:3.55,clamp(p.z+Math.cos(p.a)*back,train?-10.5:-17,train?10.5:17)];
  tgt=[p.x-Math.sin(p.a)*6,1.48,p.z-Math.cos(p.a)*6]
 }
 let projection=perspective(w/h);if(train){projection[0]*=.75;projection[5]*=.75}
 let vp=mul(projection,look(eye,tgt));gl.clearColor(.62,.78,.86,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(uVP,false,vp);gl.uniform3fv(uEye,eye);gl.uniform3fv(uSky,[.62,.78,.86]);gl.uniform1f(uDay,1);
 dynamic.length=0;batch=dynamic;
 if(train)cabin(m);else{
  stationGeometry(metroLevel(m.station,m.line)==='Elevated',m.line);drawRailDesk183();
  for(let u of commuters())person(u.x,u.z,u.a,'ad4857',life.clock*1.2,false,u.id);
  human(p.x,p.z,p.a,'3489a9',p.speed?1:0)
 }
 for(const q of places)q.label.style.display='none';
 if(window.inside15?.(eye,vp,3))return;
 bind(db);gl.bufferData(gl.ARRAY_BUFFER,dynamic.view(),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);if(soft)softwareRender(vp,eye,w,h,false)
}

