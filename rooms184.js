function drawHall(w,h){
 let f=room.floor,airport=f===2,a=player.a+(life.meal?2.7:0),b=life.meal?1.65:3.75,eye=[clamp(player.x+Math.sin(a)*b,-14.5,14.5),life.meal?1.53:2.6,clamp(player.z+Math.cos(a)*b,-15.6,16.8)],t=life.clock;
 let aim=[player.x,life.meal?1.36:1.35,player.z];
 dynamic.length=0;batch=dynamic;
 if(room.local){[eye,aim]=drawLocal(w/h)}else if(room.hub){if(room.scene183){eye=[clamp(eye[0],-7.7,7.7),2.6,clamp(eye[2],-6.9,11.7)];aim=[player.x,1.24,player.z]}if(room.hub==='home'){eye=[clamp(eye[0],-5.65,5.65),2.65,clamp(eye[2],-5.7,7.65)]}if(room.hub==='plane'){eye=[room.belt?-.7:0,room.belt?1.39:2.05,player.z+1.2];aim=[player.x-Math.sin(player.a)*3,1.45,player.z-Math.cos(player.a)*3]}drawHub17()}else if(room.fly>0||room.film>0){
  let sky=room.fly>0?'89bade':'eda778';eye=[0,4,room.fly>0?28:14+(room.row||0)*4];aim=[0,5,0];box(0,-5,-44,180,70,2,sky);plane(0,0,180,150,'57755e');
  if(room.fly>0){strip(-75,0,75,0,12,.12,'454956');jet((5-room.fly)*6,0,Math.max(0,5-room.fly)*1.85,-Math.PI/2)}
  else{for(let i=0;i<42;i++){let x=(i*5+t*3)%140-70,y=5+Math.sin(i*11)*4;box(x,0,-16-i%3*4,4.8,y,5,'403c57');for(let j=2;j<y;j+=2)box(x,j,-13.4-i%3*4,2,.6,.1,'ffce75')}metroCoach((t*5)%50-25,-5,Math.PI/2,true,0)}
 }else{
  let timber=airport?'36566d':'7f523e',cream='f3e4cf';
  plane(0,0,31,35,airport?'b4c6d0':'decfbb',0);
  for(let s of [-1,1])strip(4.9*s,-17,4.9*s,17,.18,.009,airport?"276298":"9c6842");
  for(let i=-16;i<=16;i+=2){strip(-15,i,15,i,.034,.012,'8c959b');strip(i,-17,i,17,.03,.012,'a5a09d')}
  box(0,7,0,31,.2,35,cream);box(0,7.01,0,10,.1,33,'a7cfe1');box(0,6.95,0,9.8,.055,33,'b2d5e8');
  for(let i=-16;i<=16;i+=2)box(0,6.86,i,10,.1,.12,'f8f3df');
  for(let s of [-1,1]){
   box(15*s,0,0,.18,7,35,timber);if(!airport||s>0)box(0,0,17.2*s,30.4,7,.17,timber);
   box(5.2*s,6.71,0,.22,.18,34,'fff9dc');
   for(let z of [-13.5,-4.5,4.5,13.5]){box(7.2*s,0,z,.54,6.9,.59,cream);box(10.9*s,0,z,7.9,4.6,.2,timber)}
  }
  for(let side of [-1,1]){
   for(let z of [-8,1,10]){
    let x=5.8*side;
    box(x,0,z,1.2,.55,2.4,timber);box(x,.55,z,1.05,.38,2.28,airport?'30678a':'487152');
    if(!airport){box(x,.9,z,.14,1.09,.14,'65442a');pyramid(x,1.61,z,1.34,1.45,1.34,'3e794f',7);pyramid(x,1.57,z,1.34,-.54,1.34,'295437',7)}
   }
  }
  if(!airport)for(let j=0;j<13;j++){
   let n=(j+t*2.5)%13;box(0,.15*n,-11-n*.34,2,.17,.36,'67777c');box(0,.15*n+.17,-10.86-n*.34,2,.025,.035,'ffbd47');
   for(let s of [-1,1])box(s*1.1,.15*n,-11-n*.34,.16,1,.37,'264151')
  }
  board9(airport?1:0,0,4.35,-16.94,12,1.55);board9(airport?3:6,0,2.7,-15.37,4,.76);
  if(airport){
   // Full-height glazing facing the apron.
   box(0,-3,-72,160,50,1,'95cbea');plane(0,-43,110,54,'85919b',-.06);
   strip(-48,-31,48,-31,.24,.03,'f1ca63');
   jet(-4,-38,0,-Math.PI/2);jet(27,-48,0,.24);
   for(let i=-15;i<=15;i+=5)box(i,0,-17,.13,7,.17,'203a4a');
   box(0,0,-17,31,.68,.22,timber);box(0,5.85,-17,31,1.15,.21,timber);
   for(let i=0;i<4;i++){let x=(t*2.4+i*1.8)%65-31;box(x,.12,-25,1.61,.89,1.14,i?'eeaa3b':'f5eee6');for(let d of [-.55,.55])box(x+d,0,-24.5,.3,.31,.24,'223034')}
  }else for(let s of [-1,1])box(s*1.08,0,-15.55,2.12,3.7,.2,'78919d');
  sign(0,3.3,16.93,4,.8,Math.PI,26);
  for(let u of room.units){
   let side=Math.sign(u.x),angle=-side*Math.PI/2;
   let col=airport?'173e64':['814455','22564f','354665','934a35','373344','175462'][u.kind%6];
   box(7.4*side,3.65,u.z,.5,1.8,8.6,col);board9(u.idx,7.12*side,4,u.z,7.7,1.04,angle);
   box(5.65*side,3.34,u.z,3,.83,.21,col);
   board9(u.idx,5.65*side,3.375,u.z+.119,2.95,.76);
   board9(u.idx,5.65*side,3.375,u.z-.119,2.95,.76,Math.PI);
   box(4.29*side,4.17,u.z,.055,2.79,.055,timber);
   box(13.48*side,0,u.z,1,1.15,7.3,timber);box(13.48*side,1.15,u.z,1.3,.1,7.45,cream);
   box(14.77*side,0,u.z,.2,4.4,8.4,col);
   for(let j=-3;j<=3;j++)for(let k=0;k<3;k++)box(14.56*side,1.6+k*.76,u.z+j,.27,.5,.7,airport?(k===1?'48b9ad':'5285aa'):['c37e51','77b6ab','e9d2a0','a55553'][(j+3+k)%4]);
   if(dist(u,player)<17)person(side*14.12,u.z,side*Math.PI/2,'22564f',0,false,u.idx%12)
  }
  for(let p of room.crowd)if(dist(player,p)<(compact()?16:19)){person(p.x,p.z,p.dir===1?Math.PI:0,'425a73',p.stride,false,p.id);if(airport){box(p.x+.38,.09,p.z,.33,.56,.36,'284156');box(p.x+.38,.55,p.z,.05,.44,.07,'7c8589')}}
  if(room.pin){let p=room.pin;junction(p.x,p.z,1.5,.08,'36bfa8');pyramid(p.x,2.7+Math.sin(t*3)*.12,p.z,.74,-.6,.74,'46dbbe')}
  person(player.x,player.z,player.a,'345268',player.speed,true,0)
 }
 let vp=mul(perspective(w/h),look(eye,aim));gl.clearColor(.53,.72,.84,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(uVP,false,vp);gl.uniform3fv(uEye,eye);gl.uniform3fv(uSky,[.55,.74,.85]);gl.uniform1f(uDay,1);
 for(let p of places)p.label.style.display='none';
 bind(db);gl.bufferData(gl.ARRAY_BUFFER,dynamic.view(),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);if(soft)softwareRender(vp,eye,w,h,false)
}

function drawHub17(){
 if(room.scene183)return draw183();
 if(room.hub==='home')return drawHome18();
 const rail=room.hub==='rail',plane=room.hub==='plane',navy='20394c',gold='efb646',cream='d8dfdc';
 if(plane){
  plane17();
 }else{
  
  planeSurface17();
  box(0,6,0,28,.16,34,'c3cfd1');
  for(let z=-15;z<16;z+=3){box(0,5.76,z,28,.25,.16,navy);box(0,5.65,z,5,.12,.23,'fdf5d2')}
  for(let s of [-1,1]){
   for(let z of [-12,-4,4,12]){box(s*10,0,z,.53,5.85,.52,navy);box(s*10,1,z,.58,.35,.58,gold)}
   box(13*s,0,1,.25,4.8,32,'a55335');
   for(let z=-12;z<=12;z+=4)box(12.8*s,1.6,z,.22,2.3,2.9,navy);
   box(5*s,0,3,5,1.1,1.35,'1d6967');box(5*s,1.1,3,5.2,.12,1.5,cream);
   board9(s<0?22:14,5*s,2.7,2.94,4.8,.95);person(5*s,1.85,Math.PI,'425870',0,false,s+4);
   for(let j=0;j<3;j++){box(8*s,0,-j*3-1,1.1,.55,2.25,'a87849');person(s*(4+j),-j*2-2,Math.PI,'367d95',0,false,j+4)}
  }
  board9(rail?34:52,0,4.3,-6,8,1.28);box(0,4.21,-6.15,8.3,1.48,.19,navy);
  strip(-12,-10.45,12,-10.45,.28,.035,gold);
  if(rail){
   for(let z of [-12.7,-14.3])box(0,-.3,z,42,.21,.1,'4f5456');
   let travel=room.ticket?clamp((room.ticket.at-time)/10,0,1):0;
   for(let x=-15+travel*38;x<=15+travel*38;x+=10){
    box(x,.02,-13.7,9.87,3.88,3.5,'dee3da');box(x,.25,-13.7,9.94,.77,3.6,'742b55');box(x,3.88,-13.7,9.95,.25,3.6,'8596a1');
    for(let j=-4;j<=4;j++)box(x+j,j===0?.06:1.68,-11.9,.89,j===0?3:1.15,.13,j===0?navy:'3c6174')
   }
  }else for(let x of [-9,-3,3,9])car({x,z:-15,a:Math.PI,type:'bus',c:'226c56'})
 }
 if(room.pin){junction(room.pin.x,room.pin.z,1.1,.06,'29bda7');pyramid(room.pin.x,2.6,room.pin.z,.6,-.5,.6,'40e9cc')}
 person(player.x,player.z,player.a,'345268',Math.abs(player.speed)>.1?1:0,true,0)
}
function planeSurface17(){plane(0,2,28,28,'a4a99e');for(let z=-10;z<16;z+=2)strip(-14,z,14,z,.04,.02,'65726f')}
function plane17(){
 plane(0,0,6,24,'414e63');box(0,3.22,0,6,.2,24,'cecfc7');box(0,0,-11,6,3.3,.2,'34526a');
 for(let s of [-1,1]){
  box(2.96*s,0,0,.18,3.3,24,'d6dbde');box(2*s,2.68,0,1.8,.52,24,'b8c7ce');
  box(.79*s,3.09,0,.16,.1,22,'fff5db');
  for(let z=-9;z<=8;z+=1.7){
   box(2.85*s,1.27,z,.12,.86,.61,'7ab3d9');
   for(let x of [1.19,2.12]){
    box(s*x,.1,z,.85,.52,.95,'1b4357');box(s*x,.53,z+.46,.88,1.02,.17,'245672');box(s*x,1.3,z+.46,.55,.31,.22,'fbcb84')
   }
  }
 }
 board9(55,0,1.9,-10.8,3,.6)
}

function drawHome18(){
 const s=sim18(),b=box,wood='87543c',cream='f8e7ca',teal='226565';
 for(let i=0;i<28;i++)b(0,-.1,-5.75+i*.5,12,.1,.494,i%2?'c89563':'d4a070');
 b(0,0,-6.1,12,4.4,.2,cream);b(0,0,8,12,4.4,.2,'d7b48b');b(0,4.4,1,12,.2,14,cream);
 for(let x of [-6,6]){b(x,0,1,.18,4.4,14,cream);b(x*.98,0,1,.12,.22,14,wood)}
 b(0,0,7.85,1.8,3,.1,wood);b(0,1.2,-5.96,4,2.55,.1,teal);b(0,1.34,-5.87,3.74,2.25,.1,time%1440>1150||time%1440<360?'334366':'82cbea');
 for(let i=-5;i<=5;i++)b(i*.32,1.35,-5.78,.29,.3+Math.sin(i*5)*.28+.45,.1,'57838e');
 for(let x of [-1.45,0,1.45])b(x,1.28,-5.64,.06,2.4,.12,cream);
 b(-3.9,0,-4.75,3,.46,2.4,wood);b(-3.9,.46,-4.75,2.95,.32,2.38,cream);b(-3.9,.78,-4.4,3,.09,1.62,teal);
 for(let x of [-4.6,-3.2])b(x,.78,-5.53,1.22,.21,.56,'fff4df');
 for(let i=0;i<3;i++){let x=2.8+i*1.11;b(x,0,-5.12,1.08,1.1,1.55,teal);b(x,2.15,-5.55,1.08,1,.8,wood);b(x,.84,-4.32,.52,.06,.06,cream)}
 b(3.9,1.1,-5.12,3.4,.12,1.6,cream);b(3,1.22,-5,.97,.06,.82,'273938');b(3,1.28,-5,.6,.37,.6,'a8adb2');
 for(let z of [2.25,3.6]){b(-5.25,0,z,1.18,3,1.32,wood);b(-4.63,1.28,z,.09,.48,.07,'eeb659')}
 b(5,.01,3,1.25,1.05,2.4,wood);b(5,1.06,3,.15,1.08,1.76,'1c3443');b(4.9,1.13,3,.07,.91,1.55,'65b9b2');
 // Hand-painted border, woven throw, photographs, wash alcove and a working desk.
 for(let n=0;n<10;n++)b(-5.18+n*.282,.875,-3.95,.135,.021,.65,n%2?'ffc560':'e69259');
 b(-4.05,1.4,-5.93,2.36,1.46,.08,wood);b(-4.05,1.48,-5.87,2.17,1.29,.055,'e4ae60');
 for(let k=0;k<5;k++)b(-4.88+k*.41,1.5,-5.831,.41,.26+.25*Math.sin(k+1)+.36,.026,'36666c');
 for(let row=0;row<3;row++)for(let col=0;col<11;col++)b(2.32+.31*col,1.22+row*.3,-5.948,.3,.29,.03,(row+col)%2?'89bcb0':'fff4db');
 for(let n=0;n<4;n++){b(3.8+n*.26,1.22,-5.6,.2,.29,.2,['c98630','ba5035','568644','e6b144'][n]);b(3.8+n*.26,1.51,-5.6,.22,.044,.23,wood)}
 b(4.84,1.22,-4.93,.9,.03,.65,'546674');b(4.87,1.25,-5.31,.05,.34,.05,'b7c8cc');b(4.87,1.56,-5.13,.055,.044,.36,'d4dedf');
 b(3,1.65,-5,.67,.048,.68,'d4dbdb');b(3,1.7,-5,.15,.055,.15,'203445');
 b(4.57,1.06,3,.31,.044,1.09,'273646');b(4.57,1.06,2.12,.23,.28,.22,'dc7145');
 for(let k=0;k<6;k++)b(4.85,1.94-k*.12,3+(k%3)*.09,.025,.045,.55+.11*(k%3),'205771');
 b(5.32,2.4,3,.99,.07,2.4,wood);
 for(let k=0;k<12;k++)b(5.3,2.47,2.06+k*.165,.68,.42+.25*Math.abs(Math.cos(k)),.15,['214654','dd9349','f7d791','8c4044'][k%4]);
 b(-5.42,.04,6,1.1,.89,1.21,teal);b(-5.42,.94,6,1.24,.14,1.28,cream);b(-5.42,1.09,6,.74,.02,.84,'7ca4ad');
 b(-5.78,1.09,6,.067,.42,.07,'b3bbc5');b(-5.65,1.5,6,.31,.05,.05,'ccd4d8');
 b(-5.83,1.73,6,.07,1.33,1.22,wood);b(-5.77,1.8,6,.04,1.18,1.08,'97b9c4');
 for(let side of [-1,1])for(let n=0;n<4;n++)b(side*(1.84-n*.122),1.06,-5.56+n%2*.052,.125,2.78,.1,n%2?'ba573e':'d97547');
 b(0,3.56,0,.12,.84,.12,wood);for(let j=0;j<3;j++){let a=life.clock*3+j*2.094;b(Math.cos(a)*.72,3.56,-Math.sin(a)*.72,1.41,.06,.25,wood,a)}
 if(s.venture.step===0||s.venture.step>=7)for(let i=0;i<2;i++)b(-3.8,.91+i*.146,-4.32,.38,.14,.34,i?'d0dad7':'849997');
 if(s.round.supper||room.guestUntil>time){
  if(!s.decor.includes(1))b(-.82,0,-4.95,.83,.54,.83,teal);
  person(-.82,-4.91,Math.PI,'625199',0,false,6,{chair:true,item:s.round.supper?'misal':'chai',bite:(life.clock*.26)%1})
 }
 if(s.round.letter){b(5.4,1.13,3.97,.12,.56,.42,wood);b(5.31,1.17,3.97,.05,.46,.33,'f8d594');for(let z of [3.89,3.99,4.08])b(5.27,1.23,z,.03,.32,.02,teal)}
 const items=s.cityLife.home;
 if(items&1)for(const x of [-3.7,3.7])b(x,4.28,-2.7,1.9,.07,.34,'fff8cd');
 if(items&2){b(3.86,1.22,-4.67,.44,.62,.38,'cd5842');b(3.86,1.32,-4.46,.31,.31,.08,'283f45');b(3.86,1.32,-4.37,.14,.16,.16,cream)}
 if(items&4)for(let j=0;j<3;j++){b(5.68,1+j*.73,.14,.51,.067,1.98,wood);for(let k=0;k<9;k++)b(5.69,1.07+j*.73,k*.18-.6,.42,.36+.13*Math.cos(k),.14,['875232','235e6e','d9b15b'][k%3])}
 if(items&8)for(let j=-2;j<=2;j++){b(j*.55,1.17,-5.4,.38,.32,.4,'b55c38');for(let k=-1;k<=1;k++)b(j*.55+k*.133,1.49,-5.4,.11,.29+(j+k+3)%3*.087,.15,'4b8055')}
 if(s.decor.includes(0)){b(0,.01,1,4,.02,5,'a54835');b(0,.04,1,3.65,.02,4.65,'f3bf72');b(0,.07,1,3.44,.02,4.41,'ac4c35')}
 if(s.decor.includes(1)){b(0,0,-5,3,.54,1.25,teal);b(0,.54,-5.51,3,.75,.24,teal);for(let x of [-1.32,1.32])b(x,.54,-5,.32,.38,1.25,'338887')}
 if(s.decor.includes(2))for(let x of [-5.5,5.5]){b(x,0,6,.55,.69,.55,'b75534');for(let i=-1;i<=1;i++)b(x+i*.22,.69,6,.24,1.26-Math.abs(i)*.5,.24,'46975d')}
 if(room.pin){let {x,z}=room.pin;junction(x,z,1,.12,'22babc');pyramid(x,2.4,z,.5,-.5,.5,'23edd2')}
 person(player.x,player.z,player.a,'345268',Math.abs(player.speed)>.1?1:0,true,0)
}

function draw183(){
 const r=room,k=r.scene183,s=sim18(),b=box,school=['college','library'].includes(k),out=['fort','temple','drop','help'].includes(k),wood='814d32',cream='f1d7aa';
 plane(0,2,19,23,out?'b39779':'d6c8b1',-.01);
 for(let a=-7;a<=8;a++){b(0,0,a,16,.008,.022,'978976');b(a,.001,2,.018,.008,18,'978976')}
 b(0,0,-7.8,18,7,.45,k==='fort'?'ab6647':cream);
 if(!out)b(0,5.1,1,17,.15,22,'eee6d2');
 for(let d of [-1,1]){
  b(7.78*d,0,1,.28,5.4,22,out?'c88059':'eaddbb');
  for(let j of [-4,0,4,8]){b(7.55*d,1.18,j,.18,2.3,2.62,'5e939c');b(7.43*d,1.1,j,.32,.12,2.87,wood);b(7.4*d,1.16,j,.14,2.38,.095,wood)}
  for(let z of [-4,4])if(!out)b(3*d,4.91,z,3,.1,.42,'fff5cc')
 }
 if(school||k==='pickup'){
  desk183(0,-3.86);b(0,1.85,-7.47,5.2,1.95,.2,'1a5050');
  for(let i=0;i<4;i++)b(-.47,3.36-i*.32,-7.35,3.5-i*.38,.06,.06,cream);
  if(k==='college'){desk183(5.93,1.26,wood);for(let j=0;j<3;j++)b(5.32,1.14+j*.05,1.34,.58,.042,.4,'fff9dd')}
  if(k==='pickup')for(let j=-1;j<=1;j++){if(j+1===r.box)continue;b(j*.57,1.12,-3.63,.46,.32,.35,['ca7e36','388a83','bf493c'][j+1]);b(j*.57,1.21,-3.444,.24,.13,.02,'fff8dc')}
  if(k==='library')for(let u of r.units.slice(1)){
   let d=Math.sign(u.x),x=5.38*d;
   b(x,0,u.z,.7,2.9,2.8,wood);
   for(let a=0;a<4;a++){b(x-.28*d,.16+a*.65,u.z,.7,.08,2.79,'bb8252');for(let j=0;j<12;j++)b(x-.32*d,.24+a*.65,u.z-1.21+j*.22,.38,.4+(j%3)*.055,.18,['296368','c88938','9e423a','3e5579','ebd9af'][(j+a)%5])}
  }
 }else if(k==='fort'){
  for(let j=0;j<9;j++)for(let i=-4;i<5;i++)b(i*1.86+j%2*.38,j*.64,-7.45,1.82,.6,.25,j<3?'62514a':'a95c40');
  desk183(0,-.28);crowd183(0,1,r.queue);
  for(let d of [-1,1]){b(d*1.6,0,-.56,.11,2.85,.11,wood);for(let i=0;i<4;i++)b(d*1.24,.05,i*1.4+.6,.08,.81,.08,'505766');b(d*1.24,.77,2.71,.05,.08,4.32,'963834')}
  b(0,2.85,-.48,3.9,.24,2.4,'af4227');b(0,2.42,.48,3.4,.47,.19,'164356');
 }else if(k==='temple'){
  let shoes=!!s.shoes183;
  b(-5.61,0,2,.91,2.24,3,wood);
  for(let a=0;a<4;a++){b(-5.26,.12+a*.53,2,.86,.07,3,'d4a262');for(let j=0;j<4;j++)if(shoes||j!==1||a!==2)for(let side of [-1,1])b(-5.16,.2+a*.53,1+j*.65+.12*side,.44,.14,.19,a===2?'263941':'603429')}
  person(-5.4,0,Math.PI,'784e88',0,false,5);person(5.94,2,Math.PI/2,'c54e35',0,false,3);
  b(5.37,0,2,.94,.88,3,'265d53');
  for(let a=0;a<8;a++){b(5.57,2.54,.6+.4*a,2.4,.15,.4,a%2?'db6f22':cream);for(let j=0;j<4;j++)b(5.03+j*.23,.89,.78+a*.34,.23,.21+.05*(j%2),.32,['e44c38','ffc238','fb9128'][a%3])}
  for(let d of [-1,1])b(5.8,0,2+1.53*d,.1,2.6,.1,wood)
 }else for(let i=0;i<r.units.length;i++){
  let u=r.units[i];person(u.x,u.z-1.45,Math.PI,i?'b46138':'2e7982',0,false,3+i);
  b(u.x,0,u.z-2.3,2.2,.47,.55,wood);b(u.x,.47,u.z-2.5,2.2,.61,.11,wood)
 }
 if(k==='temple'||k==='fort'){
  let x=k==='fort'?4:0;b(x,0,-7.15,3.6,4.68,.42,wood);
  for(let d of [-1,1]){b(x+1.99*d,0,-7,.47,4.9,.83,cream);for(let i=0;i<7;i++)b(x+d*.86,.43+i*.53,-6.86,1.46,.09,.15,'db973c')}
  b(x,4.68,-7,5.27,.44,1.76,'742d20');b(x,0,-6.82,.09,4.62,.11,'291e18')
 }
 for(let u of r.units){let main=r.pin===u;junction(u.x,u.z,.76,.047,main?'13bead':'d5a446');if(main)pyramid(u.x,2.53+Math.sin(life.clock*3)*.11,u.z,.47,-.48,.47,'28dcc3')}
 person(player.x,player.z,player.a,'28596c',Math.abs(player.speed)>.1?1:0,true,0);
 if(r.exchange||r.order?.step||r.picked){
  let u=r.last||r.units[0],t=r.exchange?Math.min(1,r.exchange.time/1.15):0;
  if(k==='pickup'||k==='college'||k==='temple')t=1-t;
  let x=player.x*(1-t)+u.x*t,z=(player.z-.43)*(1-t)+(u.z-1.29)*t;
  let y=1.13+Math.sin(t*3.14)*.21;
  if(school||k==='temple'){
   let book=r.picked,w=book?.38:.29;
   b(x,y,z,w,book?.087:.023,w*1.32,book?'f6e4be':'fffcef');
   b(x,y+(book?.09:.026),z,book?w:.16,.015,book?w*1.32:.13,book?['296368','9e423a','3e5579'][book-1]:'217978')
  }else{
   if(k==='pickup')x+=(r.box-1)*.57*t;
   b(x,y,z,.52,.29,.38,'ce8839');b(x,y+.29,z,.12,.02,.38,cream)
  }
 }
}


// Built once per visit. Only guests, the serving tray, doors and steam move each frame.
function localShell(){
 const id=room.local,b=box,market=id==='market',cafe=id==='cafe',office=id==='office',
 wood=market?'643c29':'784631',trim=cafe?'1b5955':market?'853427':office?'234b60':['894939','346870','4e5645'][roundData()?.route%3],wallCol=market?'ae8662':office?'d9e4e2':'edd3a9',brass='e5b960';
 plane(0,.8,14.3,14.8,'776858',-.01);
 for(let i=-7;i<7;i++)for(let j=-6;j<8;j++){
  const col=market?['9b7856','b29270','a48769'][(i*i+j*j)%3]:office?((i+j)%2?'a2b7bd':'adbdc1'):((i+j)%2?'d5ba90':'f5deb5');
  plane(i+.5,j+.5,.987,.987,col);
  if(cafe&&(Math.abs(i+.5)===1.5||j===-3))plane(i+.5,j+.5,.32,.32,trim,.008)
 }
 for(let s of [-1,1]){
  b(s*7,0,1,.14,5.7,14.6,wallCol);
  b(s*6.88,0,1,.16,1.08,14.6,trim);
  b(s*6.81,1,1,.12,.105,14.6,brass);
  for(let z=-4;z<8;z+=3.6){
   b(s*6.84,1.34,z,.15,2.52,2.83,wood);
   b(s*6.72,1.46,z,.12,2.28,2.55,time%1440>1130||time%1440<380?'334565':'9bcbd5');
   for(let j=-3;j<=3;j++)b(s*6.63,1.47,z+j*.34,.06,.28+.52*Math.abs(Math.sin(j*7+z)),.34,j%2?'51877a':'708d69');
   for(let i=-1;i<=1;i++)b(s*6.56,1.4,z+i*1.3,.09,2.4,.075,wood);
   b(s*6.58,2.64,z,.09,.08,2.72,wood)
  }
  for(let j=-4;j<8;j+=4){
   b(6.18*s,0,j,.22,5,.22,wood);b(6.18*s,3.76,j,.5,.28,.52,brass)
  }
 }
 b(0,0,-6.26,14,5.9,.18,wallCol);b(0,0,-6.1,14,1.55,.16,trim);
 b(0,0,8.13,14,6,.18,trim);b(0,0,7.98,3,3.6,.12,wood);b(0,.05,7.88,2.72,3.27,.08,'678796');
 routeBoard(27,0,2.68,7.78,Math.PI,2.58,.4);
 b(0,5.65,1,14.6,.2,15,market?'654b3c':'f2e0bd');
 for(let j=-5.8;j<8;j+=2.7){
  b(0,4.73,j,14,.21,.19,wood);
  for(let x of [-3.25,3.25]){
   b(x,3.55,j,.03,1.24,.03,'443524');
   pyramid(x,3.31,j,.84,.34,.84,trim,10);pyramid(x,3.32,j,.55,-.23,.55,'fff3ae',10);
   if(market)for(let k=0;k<8;k++)b(x-1.4+k*.36,3.67+.18*Math.abs(k-3.5),j,.28,.38,.07,['d36026','eabf3c','407c6b'][k%3])
  }
 }
 b(0,2.54,-6.04,5.51,1.24,.14,wood);b(0,2.61,-5.94,5.36,1.09,.08,brass);
 localSign(['cafe','market','office','society'].indexOf(id),0,2.66,-5.88,5.21);
 if(market){
  for(let side of [-1,1])for(let z of [-3.13,1.6,5.65]){
   for(let k=0;k<3;k++){
    let x=side*(5.43+.6*k);
    b(x,0,z,.56,.39,.79,'935f35');b(x,.42,z,.57,.065,.81,'b0804a');
    pyramid(x,.46,z,.7,.22,.84,['9da940','da712d','638137'][k],7)
   }
  }
 }
 for(let u of room.units){
  let {x,z,w,d,tag}=u;
  plane(x+.08,z-.03,w+.43,d+.26,market?'816448':'a89273',.014);
  if(tag.startsWith('door')){
   b(x,0,z-.18,2.63,2.45,.21,wood);b(x,0,z-.05,2.24,2.29,.12,'29383a');localSign(10+Number(tag.slice(-1)),x,2.03,z+.1,1.82);
   b(x+1.34,1.37,z,.15,.21,.12,'faf1ce');b(x+1.34,1.43,z+.084,.064,.071,.04,'bc5932');continue
  }
  if(tag.startsWith('table')||tag==='dine'){
   for(let s of [-1,1]){
    b(x,0,z+s*1.09,.12,.51,.13,wood);b(x,.47,z+s*1.09,.64,.09,.55,trim);b(x,.54,z+s*1.32,.64,.53,.07,wood);
    for(let a of [-.62,.62])b(x+a,0,z+s*.5,.075,.78,.075,wood)
   }
   b(x,.74,z,w,.105,d,'885031');b(x,.84,z,w-.04,.025,d-.04,'ebd3a3');
   b(x,.87,z,.42,.018,d,trim);b(x+.53,.87,z,.14,.26,.14,'bd382a');
   localSign(tag==='dine'?19:16+Number(tag.slice(-1)),x,.52,z+d/2+.025,1.12);continue
  }
  b(x,0,z,w,.92,d,trim);b(x,.9,z,w+.14,.119,d+.1,wood);
  for(let j=0;j<5;j++)b(x+(j-2)*w/5,.09,z+d/2,w/5-.06,.73,.04,market?'985e38':'2d6c65');
  if(tag.startsWith('veg')){
   const k=Number(tag.slice(-1));localSign(4+k,x,.42,z+.89,1.82);
   for(let j=0;j<4;j++)b(x,1.02,z-.79+j*.51,2.19,.16,.05,'c48f51');
   for(let i=0;i<48;i++){
    const xx=x+(i%8-3.5)*.248,zz=z+(Math.floor(i/8)-2.5)*.239;
    const tint=shade(color(['b26075','dc4923','aecc35'][k]),1+.13*Math.sin(i*14));
    pyramid(xx,1.15,zz,.266,.12,.273,tint,6);pyramid(xx,1.15,zz,.266,-.12,.273,tint,6);
    if(i%3===0)b(xx,1.253,zz,.067,.035,.035,'537e32')
   }
  }else if(tag==='pan'||tag==='rack'){
   localSign(tag==='pan'?9:8,x,.42,z+.58,1.92);
   if(tag==='rack'){
    for(let side of [-1,1])b(x+side*1.1,1,z,.056,.84,.06,brass);
    b(x,1.77,z,w,.07,d,wood);
    for(let k=-2;k<=2;k++)b(x+.42*k,1.04,z,.37,.37,.47,k%2?'c28747':'e0b570')
   }else{
    for(let k of [-.6,.6]){
     b(x+k,1.02,z,.97,.13,.91,'353b38');
     tube(ring(x+k,1.16,z,.37,.37,12),ring(x+k,1.39,z,.44,.44,12),'8e9c9c');
     tube(ring(x+k,1.39,z,.38,.38,12),ring(x+k,1.4,z,.37,.37,12),k<0?'b96322':'edbc68')
    }
   }
  }else if(tag==='scale'){
   localSign(7,x,.37,z+.58,1.46);
   b(x+.36,1.03,z,.98,.18,.68,'557273');b(x+.36,1.22,z,.76,.16,.43,'2a3841');
   b(x+.36,1.26,z+.225,.52,.08,.028,'86db8b');
   b(x+.36,1.39,z,1.09,.06,.71,'acbdba');
   for(let j=0;j<4;j++)b(x+.21+j*.1,1.27,z+.244,.043,.039,.013,'224136')
  }else if(tag==='files'){
   localSign(13,x,.41,z+.57,1.45);for(let i=-4;i<=4;i++){
    b(x+i*.16,1.02,z,.14,.55,.44,i%2?trim:'b25035');b(x+i*.16,1.22,z+.23,.08,.19,.021,'ede6ce')
   }
  }else if(tag==='print'){
   localSign(14,x,.41,z+.57,1.45);b(x,1.02,z,1.15,.55,.8,'4a5359');b(x,1.55,z,1.21,.09,.86,'acb5b4');b(x,1.31,z+.4,.98,.12,.056,'172930')
  }else{
   localSign(tag==='guard'?15:7,x,.37,z+.575,1.61);
   b(x,1.01,z,.14,.43,.1,'242c31');b(x,1.28,z,1,.61,.09,'20333e');b(x,1.32,z+.055,.91,.53,.025,'8dbcc1');
   for(let k=0;k<5;k++)b(x-.06,1.38+.09*k,z+.078,.55+(k%3)*.095,.047,.012,k%2?'326279':'edf1db');
   b(x,1.02,z+.36,.67,.04,.23,'333a40')
  }
 }
}
function drawLocal(aspect){
 const t=room.elapsed,id=room.local,r=roundData(),goal=localGoal(),o=roundOrder(r);
 if(!room.shell){const tmp=batch;batch=new VertexStream();localShell();room.shell=batch.view();batch=tmp}
 const mesh=room.shell;batch.room(mesh.length);batch.data.set(mesh,batch.length);batch.length+=mesh.length;
 let a=player.a,camDist=aspect<1?4.35:3.58;
 let eye=[clamp(player.x+Math.sin(a)*camDist,-6.44,6.44),2.62,clamp(player.z+Math.cos(a)*camDist,-5.43,7.68)];
 let aim=[player.x-1.1*Math.sin(a),1.46,player.z-1.1*Math.cos(a)];
 const gap=Math.hypot(eye[0]-player.x,eye[2]-player.z);
 if(gap<1.55){
  eye[0]=player.x;eye[2]=player.z;eye[1]=1.87;
  aim=[player.x-3*Math.sin(a),1.24,player.z-3*Math.cos(a)]
 }else if(room.motion){eye[1]=2.32;aim[1]=1.16}
 if(room.dining){eye=[1.28,1.93,4.28];aim=[3.87,1.18,4.4]}
 const hand=room.motion?Math.sin(Math.PI*room.motion.t/room.motion.duration):0;
 for(let u of room.units){
  let {x,z,tag}=u;
  if(tag===goal&&!room.dining){
   junction(x,z+u.d/2+.6,.69,.037,'ffac3b');
   pyramid(x,2.44+.08*Math.sin(t*3),z,.42,-.43,.42,'ffc45d',6)
  }
  if(tag==='till'||tag==='scale'||tag==='guard'||tag==='manager'){
   person(x-(tag==='guard'?.86:1.15),z-.87,Math.PI,'bc5932',0,false,tag==='guard'?4:3,hand&&tag===goal?{reach:hand}:null);
   if(tag==='scale'){
    let basket=r.job===3&&!r.paused?r.stock:room.basket;
    basket.forEach((n,i)=>{for(let j=0;j<n;j++){
     const x1=x+.08+.26*i+.057*(j%2),z1=z-.16+.16*(j%3),y=1.53+.15*Math.floor(j/3);
     const tint=['ba5e74','da5331','99b637'][i];
     pyramid(x1,y,z1,.18,.105,.19,tint,7);pyramid(x1,y,z1,.18,-.09,.19,tint,7)
    }})
   }
   if(tag==='till'&&(r.invite||r.helped))person(x+1.14,z-.88,Math.PI,'6f6ba2',0,false,6)
  }else if(tag.startsWith('table')){
   let i=Number(tag.slice(-1)),eating=i!==o.table||r.job!==1||r.step===4;
   person(x,z-1.11,Math.PI,'a5493f',0,false,1+i,{chair:true,item:eating?(i===o.table&&r.job===1?['misal','vada','chai'][o.dish]:['chai','misal','vada'][i]):null,bite:eating?(t/2.7+i*.3)%1:0,rest:!eating})
  }else if(tag==='pan'){
   for(let i=0;i<10;i++){
    const h=(t*.76+i*.23)%1;box(x+(i%2?-.56:.57)+.1*Math.sin(t+i),1.4+h*.73,z+.14*Math.cos(i),.042+h*.055,.083,.04,'edd9b6')
   }
  }else if(tag.startsWith('door')){
   let open=tag===goal&&r.step>=4?1:tag===goal&&r.step===3&&room.motion?room.motion.t/room.motion.duration:0;
   box(x-open*1.8,0,z+.065,2.13,1.96,.065,'98663c');box(x+.9-open*1.8,.97,z+.12,.093,.12,.09,'ffca62');
   if(open>.78)person(x+.25,z+.13,Math.PI,'625199',0,false,6,hand?{reach:hand}:null)
  }else if(tag==='print'&&r.step===3)box(x,1.3,z+.55,.52,.022,.54,'ffffff')
 }
 if(id==='cafe'){
  let cycle=room.dining?clamp(1-room.dining.wait/4,0,1):.5+.5*Math.sin(t*.44);
  person(2.24,-3.4+7.05*cycle,room.dining||Math.cos(t*.44)>0?Math.PI:0,'22746a',cycle===1?0:t,false,4,room.dining?.wait<=0?null:{item:'tray'})
 }
 if(id==='market'){
  for(let i=0;i<4;i++)person(i%2?-2.3:2.3,-3+i*2.15+1.35*Math.sin(t*.62+i),Math.cos(t*.62+i)>0?Math.PI:0,'a65048',t*.65,false,i+1,{item:'produce'})
 }
 if(id==='office')person(3.7,-3.1,Math.PI,'38546b',0,false,5,{item:'phone'});
 if(gap>=1.55||room.dining)person(player.x,player.z,player.a,'19506a',player.speed,true,0);
 return [eye,aim]
}
