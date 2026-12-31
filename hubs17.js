// Transport interiors use the existing hall camera, collision checks and ticket UI.
function enterHub17(p,kind){
 if(vehicle)return toast('Park and step out to enter');
 const parent=kind==='plane'?room:null;
 releaseRide();room={...p,kind:'hub',hub:kind,parent,returnPoint:{...player},floor:3,crowd:[],pin:null,units:[]};
 document.body.classList.add('inside');cam=0;portraitMode=false;keysReset();
 let plane=kind==='plane';
 Object.assign(player,{x:0,z:plane?8:12,a:0,speed:0});
 room.units=plane?[{x:0,z:-6,name:'Seat 3A'}]:[{x:-5,z:5,name:'Ticket counter'},{x:5,z:5,name:'Luggage desk'},{x:0,z:-9,name:kind==='rail'?'Platform 1':'Departure bay'}];
 if(kind!=='home'&&kind!=='scene'&&kind!=='local')toast(plane?'Walk down the aisle to row 3':'Tickets on the left · Luggage on the right')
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
