function compact(){return typeof innerWidth==='number'&&(innerWidth<=950||innerHeight<=530||window.matchMedia?.('(pointer:coarse)').matches)}
function controls(){
 let turn=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)||touchInput.turn;
 let forward=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)||(vehicle?(touchInput.brake?-1:touchInput.gas?1:0):touchInput.forward);
 return {turn,forward}
}
function syncControls(){
 if(typeof innerWidth==='undefined')return;
 document.body.classList.toggle('compact',!!compact());
 if(!life.bag)return;
 document.body.classList.toggle('driving',!!vehicle);
 document.body.classList.toggle('ontrain',metro?.mode==='train');
 document.body.classList.toggle('dining',!!life.meal);
 let act=actionNear();
 $('lifeAction').hidden=!act;$('lifeAction').textContent=act;
 $('camera9').hidden=!vehicle;$('camera9').textContent=driverView?'Chase view':'Driver view';
 ($('bag').querySelector?.('span')||$('bag')).textContent='Bag'+(life.bag.length?' · '+life.bag.length:'');
 $('jump').textContent=life.sitting?'Stand':'Jump';
 $('touchE').textContent=room?'Leave':vehicle?'Exit':requested?(role==='police'?'Check':requested.type==='bus'?'Board':'Drive'):(role==='police'?'Stop':'Ride');
 $('touchF').textContent=room?.hub==='home'?(hallNear()?.name||'Rooms'):room?.heritage?'Use':room?'Menu':requested?'Release':'Use';
 $('touchF').hidden=!!vehicle&&!nearPlace();
 $('touchE').hidden=!!metro;
 $('mplace').textContent=room?room.name:vehicle?Math.round(Math.abs(player.speed)*3.6)+' km/h'+(vehicle.damage>.02?' · '+Math.round(100*(1-vehicle.damage))+'%':''):$('street').textContent;
 $('cash').textContent='₹'+money;
 $('mInfo').textContent=room?(room.district||'Kalyani Nagar'):target()?target().name+' · '+Math.round(navDistance)+' m':'Jobs · Free roam';
 window.hud182?.();
 $('mealStatus').textContent=life.meal?foodList[life.meal.item][0]+'   '+(1+Math.floor(life.meal.t/1.52))+'/3':'';
 let night=clamp(Math.min((time%1440-1050)/105,1),0,1);
 if(time%1440<420)night=clamp((420-time%1440)/100,0,1);
 document.body.style.setProperty('--darkness',room||metro?0:night);
}
function resetTouch(){
 Object.assign(touchInput,{forward:0,turn:0,gas:false,brake:false});keys.shift=false;
 $('knob').style.transform='';life.stick=null;life.drag=null
}
function setupPad(){
 $('punch12').onclick=()=>strike('punch');$('kick12').onclick=()=>strike('kick');
 $('camera9').onclick=cameraMode;
 const small=compact();cap=small?790:1200;
 document.body.classList.toggle('compact',!!small);
 const button=(id,f)=>$(id).onclick=f;
 button('bag',bagMenu);button('mBag',bagMenu);button('lifeAction',useLifeAction);
 $('jump').onpointerdown=e=>{e.preventDefault();e.stopPropagation();jump()};
 $('jump').onclick=e=>{if(!e.detail)jump()};button('mMap',()=>showMap(false));button('mMenu',optionsMenu);button('device',optionsMenu);
 button('touchE',()=>{if(room||vehicle||requested)return enter();
  let actions=[['Book passenger auto',auto17],['Scooter',()=>hail('scooter')],['Car',()=>hail('car')],['Auto',()=>hail('auto')]];
  if(role==='police'){actions.unshift(['Nearest vehicle',()=>hail()],['Bus',()=>hail('bus')]);return workPanel('Traffic stop','Flag any passing vehicle. Approach it and tap Check.',actions)}
  let v=nearCar();if(v)actions.unshift(['Enter parked '+v.type,enter]);
  actions.push(['Bus routes',busGuide]);workPanel('Choose a vehicle','Stop a ride within 32 m. Approach it and tap Drive.',actions)
 });
 button('touchF',()=>requested?releaseRide():interact());
 button('mTask',()=>jobs18());button('jobs',()=>jobs18());
 function optionsMenu(){
  let opts=[['Phone',phone18],['City guide',city17],['Minimap · '+($('mini182').hidden?'Off':'On'),()=>{$('mini182').hidden=!$('mini182').hidden}],['Display & controls',v16.options],['Save & backup',v16.saves],
   ['Metro map',()=>showMap(true)],['Controls',()=>$('helpOverlay').classList.remove('hidden')],['Choose role or restart',()=>$('roleBtn').click()]];
  if(vehicle&&!servicing)opts.unshift(['Recover vehicle',v16.recover]);if(vehicle)opts.unshift(['Face forward',()=>cam=0]);if(!metro&&!room)opts.unshift(['Jobs',jobs18]);if(!metro&&!room)opts.unshift(['Skip to '+(time%1440<1100?'night':'morning'),()=>{time+=(time%1440<1100?1260:1920)-time%1440}],['Front camera',()=>portraitMode=!portraitMode]);
  opts.unshift(['Sound',cityAudio.options]);
  if(!room&&!metro)opts.unshift(['Shops & services',shopsNearby],['Bus routes',busGuide],['Weather & light',skyMenu],['Neighbourhood',districtPanel]);
  const first=['Phone','City guide','Recover vehicle','Display & controls','Save & backup','Jobs'];
  const rank=label=>{let n=first.findIndex(s=>label.startsWith(s));return n<0?10:n};
  opts.sort((a,b)=>rank(a[0])-rank(b[0]));
  workPanel('Pune · '+roles[role].name,'₹'+money+' · Energy '+Math.round(energy)+'% · Reputation '+rep,opts)
 }
 const joy=$('stick'),knob=$('knob');
 function steer(e){
  if(life.stick!==e.pointerId)return;
  let r=joy.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/(r.width*.39),y=(e.clientY-r.top-r.height/2)/(r.height*.39),m=Math.max(1,Math.hypot(x,y));
  x/=m;y/=m;knob.style.transform='translate('+x*r.width*.32+'px,'+y*r.height*.32+'px)';
  touchInput.turn=Math.abs(x)<.14?0:x;touchInput.forward=Math.abs(y)<.14?0:-y;
  keys.shift=y<-.76&&!vehicle
 }
 joy.onpointerdown=e=>{if(paused())return;life.stick=e.pointerId;joy.setPointerCapture(e.pointerId);steer(e)};
 joy.onpointermove=steer;joy.onlostpointercapture=joy.onpointercancel=joy.onpointerup=e=>{if(life.stick===e.pointerId){life.stick=null;knob.style.transform='';touchInput.turn=touchInput.forward=0;keys.shift=false}};
 for(let id of ['gas','brake']){
  let el=$(id);el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);touchInput[id]=true};
  el.onlostpointercapture=el.onpointerup=el.onpointercancel=()=>touchInput[id]=false
 }
 canvas.addEventListener('pointerdown',e=>{if(!playing||paused()||life.meal)return;life.dragged=false;life.drag={x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{
  const d=life.drag;if(!d||e.pointerId!==d.id||paused())return;
  let diff=e.clientX-d.x;
  if(!life.dragged&&Math.abs(diff)<5)return;
  life.dragged=true;d.x=e.clientX;
  v16.look=performance.now();let amount=-diff*v16.settings.camera*(vehicle?6.29:3.85)/Math.max(innerWidth,360);
  if(metro){if(!metro.seated)metro.walk.a+=amount}
  else if(vehicle||ride||portraitMode)cam+=amount;else player.a+=amount
 });
 canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>life.drag=null;
 window.addEventListener('blur',resetTouch);
 window.addEventListener('resize',()=>{resetTouch();syncControls()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){resetTouch();keysReset()}});
 document.addEventListener('contextmenu',e=>{if(e.target.tagName!=='INPUT')e.preventDefault()});
 for(let name of ['gesturestart','gesturechange','gestureend'])document.addEventListener(name,e=>{if(playing&&!paused())e.preventDefault()},{passive:false});
 document.addEventListener('touchmove',e=>{if(playing&&!paused()&&e.touches.length>1)e.preventDefault()},{passive:false})
}
