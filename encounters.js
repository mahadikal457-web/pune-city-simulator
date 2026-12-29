const strays=[];
let duel=null;
function startStreet(){
 duel=null;strays.length=0;
 // Keep animals on pavements. They share the pedestrian occupancy index.
 for(let [i,o] of [get('gateChai'),get('fc'),get('garden'),get('burger'),get('mandaiMarket'),get('mall'),...busStops.slice(0,12),...fronts.filter((_,i)=>i%36===0)].entries()){
  let q=footpathSpace({x:o.x+1.09,z:o.z+.5});if(!q)continue;
  let s=nearestStreet(q.x,q.z),a=Math.atan2(-s.dx,-s.dz)+(i%2?Math.PI:0);
  let p={animal:true,cat:!!(i%2),home:q,id:i,a,t:i*.87,stride:i,rest:.55*(i%3)};
  strays.push(p);moveBody(p,q.x,q.z)
 }
}
function walkStrays(dt){
 for(let p of strays){
  let d=dist(p,player);if(d>64)continue;
  p.t+=dt;p.moving=false;let dodge=d<(vehicle?4:1.6);
  if(p.rest>0&&(!dodge||p.rest>6&&!vehicle)){p.rest-=dt;continue}
  if(dodge)p.a=Math.atan2(player.x-p.x,player.z-p.z);
  else if(dist(p.home,p)>8)p.a=Math.atan2(p.x-p.home.x,p.z-p.home.z);
  else p.a+=Math.sin(p.t*1.2)*dt*.26;
  let step=Math.min(.14,dt*(dodge?2.45:p.cat?.72:.97));
  for(let k of [0,.52,-.52,1.1,-1.1,2.5,Math.PI]){
   let a=p.a+k,x=p.x-Math.sin(a)*step,z=p.z-Math.cos(a)*step;
   if(pavementGap(x,z)<.54||inYard(x,z)||!footClear(x,z,p))continue;
   moveBody(p,x,z);p.a=a;p.moving=true;p.stride+=step*7.2;
   if(!dodge&&Math.floor(p.t/5.7)!==Math.floor((p.t-dt)/5.7))p.rest=1+p.id%3;break
  }
 }
}
function drawStrays(inView){
 for(let p of strays){
  if(!inView(p,1.2)||dist(p,player)>34)continue;
  const cat=p.cat,h=cat?.38:.5,c=['ae6e3a','6a6662','cea073','e9af57','563d31','343439'][p.id%6];
  let scale=cat?.76:1,r=actor(p.x,p.z,p.a,scale,dist(p,player)<13?1:0,.072),{oval,limb}=r;
  let nod=.038*Math.cos(p.t*3)-(p.moving?0:.127),y=h+.146+nod;
  junction(p.x,p.z,.58*scale,.069,'605348');
  oval(c,0,h,0,.14,.16,.384);
  oval('f6e1b9',0,h-.035,-.218,.118,.145,.178);
  limb(c,[0,h,-.24],[0,y,-.387],.124,.101);oval(c,0,y,-.406,.139,.147,.147);
  oval('eddac2',0,y-.046,-.527,.095,.071,cat?.051:.122);
  oval('242127',0,y-.016,cat?-.573:-.634,.046,.036,.033);
  for(let k of [-1,1]){
   oval('1d1c19',k*.063,y+.017,-.538,.017,.021,.018);
   limb(c,[k*.085,y+.08,-.381],[k*.121,y+(cat?.216:.195),-.4],.066,.005);
   for(let b of [-1,1]){
    let m=p.moving?Math.sin(p.stride)*k*b:0;
    let z=.234*b,mid=[k*.092,h*.52,z+.065*b+.065*m],end=[k*.088,.054+Math.max(0,m)*.079,z+.146*m];
    limb(c,[k*.091,h,z],mid,.078,.049);limb(c,mid,end,.048,.027);
    oval('f5e8cf',end[0],end[1],end[2]-.029,.048,.042,.077)
   }
  }
  let last=[0,h,.3];
  for(let j=1;j<6;j++){
   let s=j/5,b=[.11*Math.sin(p.t*5+s)*s,h+s*(cat?.51:.28),.3+.29*Math.sin(s*1.97)];
   limb(j===5?'f6e1c7':c,last,b,.049-.027*s,.044-.026*s);last=b
  }
 }
}
function walkup(){
 if(!playing||vehicle||ride||room||metro||life.sitting||life.meal||life.height||requested||deal||scenic)return;
 if(duel)return duel.npc;
 let near,best=2.22;
 for(let p of people){
  if(!p.live||p.fall||p.cool>life.clock||Math.abs(player.x-p.x)>best||Math.abs(player.z-p.z)>best)continue;
  const d=dist(p,player);
  if(d<best&&!obstacle((p.x+player.x)/2,(p.z+player.z)/2,.1)){near=p;best=d}
 }
 return near
}
function fightUI(){
 let p=walkup();$('fight12').hidden=!p;
 if(p)$('hp12').textContent=duel?'You '+duel.hp+'  ·  Rival '+duel.foe:''
}
function strike(kind){
 if(paused())return;
 let npc=walkup();if(!npc)return toast('Move close to a walking pedestrian');
 if(!duel){
  npc.fighting=true;npc.walk=false;
  duel={npc,hp:100,foe:100,wait:.51,round:0,idle:0};portraitMode=false;cam=0;
  rep=Math.max(0,rep-3)
 }
 if(duel.hero||duel.stun>.22)return;
 duel.hero=blow(kind);duel.idle=0;player.a=Math.atan2(player.x-npc.x,player.z-npc.z)
}
function blow(kind){return {kind,t:0,duration:kind==='kick'?.83:.52,hit:false}}
function endDuel(msg){
 if(!duel)return;
 let p=duel.npc;p.fighting=false;p.cool=life.clock+6;p.wait=.62;p.dir*=-1;duel=null;
 if(msg)toast(msg);$('fight12').hidden=true
}
function fightTick(dt){
 let e=duel;if(!e)return;
 let q=e.npc,d=dist(q,player);
 if(q.fall||!q.live||d>3.7||vehicle||room||ride||metro||requested||life.meal||life.sitting||((e.idle+=dt)>6))return endDuel();
 e.wait-=dt;e.stun=Math.max(0,(e.stun||0)-dt);e.recoil=Math.max(0,(e.recoil||0)-dt);
 q.a=Math.atan2(q.x-player.x,q.z-player.z);q.walk=false;
 if(e.hero)player.a=q.a+Math.PI;
 if(d>1.01&&!e.enemy){
  let step=Math.min(dt*2.66,d-1.01),x=q.x-Math.sin(q.a)*step,z=q.z-Math.cos(q.a)*step;
  if(pavementGap(x,z)>.4&&footClear(x,z,q)){moveBody(q,x,z);q.walk=true;q.stride+=step}
 }
 if(!e.enemy&&e.wait<=0&&d<1.36){e.enemy=blow(e.round++%2?'kick':'punch');e.wait=1.31}
 for(let who of ['hero','enemy']){
  let b=e[who];if(!b)continue;
  b.t+=dt;let k=b.t/b.duration,h=who==='hero',kick=b.kind==='kick';
  if(!b.hit&&k>=.42){
   b.hit=true;
   if(dist(q,player)<(kick?1.51:1.27)&&!obstacle((q.x+player.x)/2,(q.z+player.z)/2,.1)){
    if(h){e.foe=Math.max(0,e.foe-(kick?29:17));e.recoil=.29}
    else{e.hp=Math.max(0,e.hp-(kick?21:13));energy=Math.max(5,energy-4);e.stun=.29}
    cityAudio.hit(kick);
    let p=h?q:player,a=h?player.a:q.a,x=p.x-Math.sin(a)*.135,z=p.z-Math.cos(a)*.135;
    if(footClear(x,z,h?q:null,!h)&&pavementGap(x,z)>.42){if(h)moveBody(q,x,z);else Object.assign(player,{x,z})}
    if(!e.foe||!e.hp)return endDuel(!e.foe?'Opponent backed down':'You lost the fight · Rest to recover')
   }
  }
  if(k>=1)e[who]=null
 }
}
function fightPose(hero,x,z){
 if(!duel||!hero&&(duel.npc.x!==x||duel.npc.z!==z))return;
 let b=hero?duel.hero:duel.enemy;
 return {boxing:true,kick:b?.kind==='kick',swing:b?Math.sin(Math.PI*Math.min(1,b.t/b.duration))**2:0,hit:(hero?duel.stun:duel.recoil)||0}
}
function guardArms(r,look,pose,root,w,shoulder,front){
 for(let s of [-1,1]){
  let f=s===1&&!pose.kick?pose.swing:0;
  let cap=[s*w,shoulder,front],elbow=[s*.276,root+.227+f*.244,-.226-f*.167],fist=[s*.145,root+.564-f*.066,-.315-.529*f];
  r.limb(look.shirt,cap,elbow,.068,.054);r.limb(look.skin,elbow,fist,.055,.037);r.oval(look.skin,...fist,.065,.074,.086)
 }
}
