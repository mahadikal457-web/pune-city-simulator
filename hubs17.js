// Transport interiors use the existing hall camera, collision checks and ticket UI.
function enterHub17(p,kind){
 if(vehicle)return toast('Park and step out to enter');
 const parent=kind==='plane'?room:null;
 releaseRide();room={...p,kind:'hub',hub:kind,parent,returnPoint:{...player},floor:3,crowd:[],pin:null,units:[]};
 document.body.classList.add('inside');cam=0;portraitMode=false;keysReset();
 let plane=kind==='plane';
 Object.assign(player,{x:0,z:plane?8:12,a:0,speed:0});
 room.units=plane?[{x:0,z:-6,name:'Seat 3A'}]:[{x:-5,z:5,name:'Ticket counter'},{x:5,z:5,name:'Luggage desk'},{x:0,z:-9,name:kind==='rail'?'Platform 1':'Departure bay'}];
 if(kind!=='home')toast(plane?'Walk down the aisle to row 3':'Tickets on the left · Luggage on the right')
}
function hub17(){
 let r=room,u=hallNear(),rail=r.hub==='rail',plane=r.hub==='plane',t=r.ticket;
 if(plane){
  if(!u)return workPanel('Boarding · Seat 3A','Walk forward to the turquoise marker, then use your seat.',[['Find my seat',()=>r.pin=r.units[0]],['Back to gate',exitClub]]);
  if(!r.belt)return workPanel('Window seat 3A','Stow your luggage and fasten your seat belt.',[['Buckle up',()=>{r.belt=true;player.x=-.74;player.z=-6;toast('Seat belt secured · Use to depart')} ]]);
  exitClub();room.flight=3;room.fly=10;life.case=false;return toast('Ready for takeoff')
 }
 if(u===r.units[0]){
  if(t)return toast('Ticket issued · Follow the marker');
  let tickets=rail?[['Shivajinagar','area-shivaji',15],['Dapodi','area-dapodi',25],['Kasarwadi','metro-kasarwadi',30]]:[['Camp',6,15],['Shaniwar Wada',0,15],['PCMC',15,15],['Airport',13,15]];
  workPanel(rail?'Pune Junction · Local tickets':'Swargate · Departures','Game timetable · Services every 15 minutes. Pay when boarding.',tickets.map(([name,id,price],i)=>[clock17(Math.ceil((time-i*5)/15)*15+i*5)+' · '+name+' · ₹'+price,()=>{
   r.ticket={name,id,price,at:Math.ceil((time-i*5)/15)*15+i*5};r.pin=r.units[2];toast('Reserved · Walk to '+r.pin.name)
  }]));return
 }
 if(u===r.units[1])return baggage17();
 if(u===r.units[2]&&t)return workPanel(t.name+' · '+clock17(t.at),'Fare ₹'+t.price+' · Wallet ₹'+money,[[rail?'Board local train':'Board bus',()=>{
  if(money<t.price)return toast('Insufficient fare');
  if(!rail){
   const from=busStops[8];exitClub();Object.assign(player,findSpace(from,true)||{x:from.x,z:from.z});time=Math.max(time,t.at);return boardBus(from,busStops[t.id],null,{num:'S'+t.id,remaining:[],people:4,wait:1.5})
  }
  const dest=get(t.id)||get('metro-'+t.id.split('-')[1]);if(!dest)return toast('Service unavailable');
  money-=t.price;time=Math.max(time,t.at)+12;exitClub();Object.assign(player,findSpace(dest,true)||{x:dest.x,z:dest.z},{speed:0});resetFollow();toast('Local train · Arrived at '+t.name)
 }],['Change destination',()=>{r.ticket=null;r.pin=r.units[0]}]])
 workPanel(r.name,t?'Reserved for '+t.name+' · '+clock17(t.at):'Walk to the ticket counter before boarding. Use a marker below for directions.',r.units.map(o=>['Find '+o.name,()=>r.pin=o]).concat([['Exit',exitClub]]))
}
function baggage17(){
 const airport=room.kind==='airport',c=life.city;
 workPanel('Luggage desk',c.parcel?'Tagged suitcase · Deliver to Pune Airport baggage desk.':'Collect a suitcase for airport transfer. Earn ₹120 on delivery.',[
  ...(!airport&&c.stolen==='filed'?[['Identify lost wallet',()=>{c.stolen='found';exitClub();setPoint(get('area-civil'));toast('Return to the police desk')}]]:[]),
  ...(!airport&&!c.parcel?[['Accept transfer',()=>{c.parcel=true;life.case=true;life.shopBag=90;exitClub();setPoint(get('airport'))}]]:[]),
  ...(airport&&c.parcel?[['Hand over bag · +₹120',()=>{c.parcel=life.case=false;life.shopBag=0;money+=120;earned+=120;rep+=3;toast('Transfer complete · +₹120')}]]:[]),
  ...(!c.parcel?[[life.case?'Return my luggage':'Collect my luggage',()=>{life.case=!life.case;life.shopBag=life.case?90:0}]]:[])
 ])
}
function drawHub17(){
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
