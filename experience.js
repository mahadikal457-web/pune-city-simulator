let avatar='male',driverView=false,deal=null;
function cameraMode(){
 if(vehicle&&!paused()){driverView=!driverView;cam=0;syncControls();toast(driverView?'Driver view · Drag to look around':'Chase view · Drag to orbit')}
}
function cockpit(){
 const {B,pt}=model(player.x,player.z,player.a),auto=vehicle.type==='auto',bike=vehicle.type==='scooter',width=auto?.78:1;
 let base=bike?1.25:auto?1.23:1.02;
 if(!bike){
  B(0,base-.24,-1.05,2*width,.29,.5,auto?'303536':'252e38');
  B(0,base+.04,-1.26,2*width,.035,.13,auto?'eaa732':'516175');
  for(let s of [-1,1]){
   B(width*s,base,-1.09,.074,.89,.115,'1c2228');B(width*s,base,.6,.07,.88,.12,'20262e');
   B(width*s,base-.1,0,.09,.15,2.6,auto?'fdb434':'303b43');B(s*.65,base+.58,-1.21,.14,.09,.06,'202c36')
  }
  B(0,base+.75,0,2.12,.09,3.5,'313941');B(0,base+.5,-1.09,.39,.11,.06,'303941');B(0,base+.51,-1.05,.345,.077,.025,'7095a4');
  B(0,base-.49,1.3,width*1.9,.48,.31,'4c3c32')
 }
 let u=auto||bike?0:.37;
 B(u,base+.055,-.89,.4,.135,.14,'101f28');B(u,base+.077,-.814,.31,.078,.013,'376579');
 B(u-.14+Math.min(1,Math.abs(player.speed)/33)*.14,base+.094,-.803,.018+Math.min(1,Math.abs(player.speed)/33)*.28,.04,.01,'7affcb');
 if(auto||bike){B(0,base+.06,-.68,.95,.05,.07,'171d23');for(let s of [-1,1])B(.44*s,base+.046,-.68,.18,.089,.096,'303335')}
 else{
  for(let i=0;i<26;i++){let a=i*Math.PI/13;B(u+.222*Math.cos(a),base+.063+.21*Math.sin(a),-.6+.045*Math.sin(a),.068,.065,.061,'1c2226')}
  B(u,base+.052,-.6,.43,.05,.06,'383d41');B(u,base+.001,-.59,.14,.14,.068,'181e27')
 }
}
function checkout(vendor,item,price,complete){
 if(deal||life.meal)return;
 const pay=method=>{
  if(deal)return;
  if(money<price)return toast('Insufficient funds');
  player.speed=0;keysReset();deal={vendor,item,price,method,t:0,complete};document.body.classList.add('paying');$('receipt').textContent=vendor+' · '+item+' · ₹'+price;
 };
 workPanel(vendor,item+'  ·  ₹'+price+'\nWallet ₹'+money+'   →   ₹'+(money-price)+' after payment',[['Pay ₹'+price+' · Cash',()=>pay('Cash')],['Pay ₹'+price+' · UPI (game)',()=>pay('UPI')]])
}
function stepSale(dt){
 let d=deal;d.t+=dt;
 if(d.t>=.82&&!d.paid){d.paid=true;money-=d.price;$('receipt').textContent=d.method+' paid · ₹'+d.price+'   /   Balance ₹'+money}
 if(d.t>=1.43)$('receipt').textContent='Collecting '+d.item+' · ₹'+money+' left';
 if(d.t>2.42){deal=null;document.body.classList.remove('paying');d.complete();updateHUD()}
}
// First-person counter exchange, with the item passing from the vendor's hand to the player's.
function drawSale(w,h){
 let {t,method}=deal,pay=ease(clamp(t/.82,0,1)),take=ease(clamp((t-1.04)/1.2,0,1));
 dynamic.length=0;batch=dynamic;let eye=[0,1.55,1.15],vp=mul(perspective(w/h),look(eye,[0,1.17,-.65]));
 box(0,0,-3,10,5,.25,'264045');box(0,0,-.35,5,.91,1.29,'794835');box(0,.91,-.35,5,.085,1.36,'e1bc88');
 for(let j=0;j<3;j++){box(0,1+j*.62,-2.75,7,.08,.4,'b99d79');for(let i=-7;i<=7;i++)box(i*.41,1.09+j*.62,-2.7,.31,.4,.23,['be614a','f0ae4e','5c9080','e5d5a7'][(i+7+j)%4])}
 let v=actor(0,-1.32,Math.PI,1,2),lookV=outfit('245856',false,4);
 upperBody(v,.88,0,lookV,4,false,.07);
 let arm=actor(0,0,0,1,2),skin=skins[avatar==='female'?1:0];
 function reach(origin,end,tone,sleeve){
  let mid=[(origin[0]+end[0])*.56,1.095,(origin[2]+end[2])*.5];arm.limb(sleeve,origin,mid,.082,.062);arm.limb(tone,mid,end,.06,.043);arm.oval(tone,...end,.066,.045,.087)
 }
 let z=.46-pay*1.08;
 reach([-.2,1.34,-1.28],[-.19,1.1,-.79+.22*pay],lookV.skin,lookV.shirt);
 if(t<1.05){reach([-.4,.81,.89],[-.2,1.114,z+.095],skin,'325c79');box(-.17,1.146,z,.19,.025,.32,method==='UPI'?'102633':'689566');box(-.17,1.173,z,.146,.009,.22,method==='UPI'?'6ce7dd':'c5dc8f')}
 let parcel=-.83+take*1.16;
 reach([.2,1.34,-1.29],[.19,1.15,-.82+.36*Math.sin(take*Math.PI)],lookV.skin,lookV.shirt);
 if(t>1){reach([.45,.81,.91],[.21,1.04,parcel+.19],skin,'325c79');box(.1,1.03,parcel,.32,.27,.24,'cf975e');box(.1,1.29,parcel,.34,.045,.25,'ffe1ac');box(.1,1.1,parcel+.124,.12,.12,.012,'427165')}
 gl.clearColor(.28,.23,.2,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(uVP,false,vp);gl.uniform3fv(uEye,eye);gl.uniform3fv(uSky,[.55,.74,.85]);gl.uniform1f(uDay,1);
 bind(db);gl.bufferData(gl.ARRAY_BUFFER,dynamic.view(),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);if(soft)softwareRender(vp,eye,w,h,false)
}
