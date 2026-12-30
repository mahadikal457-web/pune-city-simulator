// Selected area references from the Pune Metro commuter guide. All geometry is game scale.
const localStops={
 vanaz:['Sahyadri Hospital · Kothrud','clinic'],anand:['Vishwas Library','campus'],ideal:['Ideal Colony Ground','park'],nalstop:['SNDT College','campus'],garware:['Garware College of Science','campus'],deccan:['FC Road','fc'],sambhaji:['Sambhaji Udyan','park'],pmc:['Manapa Bhavan','civic'],civil:['District & Sessions Court','civic'],mangalwar:['Pune RTO','civic'],pune:['Pune Junction','rail'],ruby:['Ruby Hall Clinic','clinic'],bund:['Mahatma Gandhi Udyan','park'],yerawada:['Yerawada Bus Stand','bus'],kalyani:['Cerebrum IT Park','campus'],ramwadi:['Phoenix Marketcity','mall'],
 pcmc:['PCMC Bhavan','civic'],tukaram:['PCMC MSRTC Bus Stand','bus'],bhosari:['Nashik Phata Bus Stand','bus'],kasarwadi:['PCMC Playground','park'],phugewadi:['Lokmanya Tilak School','campus'],dapodi:['Dapodi Railway Station','rail'],bopodi:['Shivaji Garden','park'],khadki:['Khadki Bazaar','market'],range:['Range Hill shops','market'],shivaji:['Shivajinagar Railway Station','rail'],kasba:['Shaniwar Wada','wada'],mandai:['Dagdusheth Ganpati','temple'],swargate:['Swargate Bus Stand','bus']
};
const districtSigns=['PHOENIX MARKETCITY','PUNE AIRPORT  •  PNQ','DEPARTURES','ARRIVALS','FOOD COURT','CINEMA','LIFT','FASHION','BOOKS','ELECTRONICS','ARCADE','CAFÉ','CHECK-IN','GATE  01','BAGGAGE','TAXIS','VIMAN NAGAR','LOHEGAON','BOARDING','PARKING','SPORT','BEAUTY','TICKETS','INFORMATION',...Object.values(localStops).map(v=>v[0]),'GARDEN VADA PAV','CAMP BURGER','FLIGHT  •  PNQ','SECURITY','T1  /  DOMESTIC','PUNE','COFFEE','ICE CREAM','PMPML  •  BUS','CHAI   •   VADA PAV','PARCEL PICKUP','PUNE   •   PETROL','AQUA   •   WASH'];
function printSigns(g){
 g.textAlign='center';g.textBaseline='middle';
 districtSigns.forEach((name,i)=>{
  let x=3+i%3*168,y=3+Math.floor(i/3)*23;
  g.fillStyle=i===0?'#692536':i<4||i===12||i===13?'#0d3154':i<24?['#6a3436','#154845','#353552','#253441'][i%4]:'#164f47';g.fillRect(x,y,168,23);
  g.fillStyle=i<2?'#ffd794':'#fff7df';g.font='bold 15px Arial';g.fillText(name,x+84,y+12,157)
 })
}
function board9(i,x,y,z,w,h,a=0){
 let c=Math.cos(a)*w/2,s=Math.sin(a)*w/2;
 surface([x-c,y,z+s],[x+c,y,z-s],[x+c,y+h,z-s],[x-c,y+h,z+s],14,1,(i%3*168+1)/505,(Math.floor(i/3)*23+1)/505,166/505,21/505)
}
const areaLots=[];
function neighbourhoods(special){
 for(let [i,st] of GEO.stations.entries()){
  if(st.district){
   const d=p=>Math.hypot(p.x-st.x,p.z-st.z);
   const site=regionSites.reduce((a,b)=>d(a)<d(b)?a:b);
   st.local=site.id;localStops[st.id]=[d(site)<95?site.name:st.district,'region'];continue
  }
  let [name,kind]=localStops[st.id];st.local=kind;
  if(['mall','temple','wada','fc'].includes(kind))continue;
  const n=nearestStreet(st.x,st.z);
  let lot;
  outer:for(let d of [21,-21,32,-32,43,-43,55,-55,68,-68,0])for(let side of [-1,1])for(let depth of [12,23,34]){
   let x=n.px+n.dx*d+n.nx*side*(depth+n.r.width/2),z=n.pz+n.dz*d+n.nz*side*(depth+n.r.width/2);
   let face=nearestStreet(x,z);
   if(face.dd<face.r.width/2+9||special.some(v=>Math.hypot(v.x-x,v.z-z)<v.r+9)||GEO.stations.some(v=>Math.hypot(v.entryX-x,v.entryZ-z)<14)||x<minX+12||z<minZ+12)continue;
   lot={x,z,a:Math.atan2(face.px-x,face.pz-z),kind,i};break outer
  }
  if(!lot)continue;
  areaLots.push(lot);special.push({...lot,r:12});
  st.local='area-'+st.id;
  places.push({id:st.local,name,short:name,kind:kind==='market'?'shop':'visit',district:st.name,action:kind==='market'?'Browse shops':kind==='park'?'Take a walk':'Visit '+name,x:lot.x+Math.sin(lot.a)*7,z:lot.z+Math.cos(lot.a)*7})
 }
}
function drawLots(){
 for(let {x,z,a,kind,i} of areaLots){
  let {B,pt}=model(x,z,a),park=kind==='park',bus=kind==='bus',rail=kind==='rail';
  B(0,.01,0,16,.07,12,park?'69874f':'bdb6a3');
  if(park||bus){
   for(let k of [-1,1]){B(k*4,0,4,.16,3.6,.16,'304644');B(k*4,.51,1.5,3,.16,.67,'865942');B(k*4,.54,1.8,3,.58,.1,'805437');for(let side of [-1,1])B(k*4+side,.08,1.5,.14,.44,.46,'383f45');let u=pt(k*6,0,-3);tree(u[0],u[2],.85)}
   if(bus){B(0,3.7,0,15,.25,9,'3a605e');B(0,0,-4,14,3.6,.22,'719497')}
   else{B(0,.09,0,2,.025,12,'d2b994');for(let k of [-1,1])B(k*6,.1,3,3,1,2,'42774e')}
  }else{
   let h=kind==='campus'?10:7;
   B(0,0,0,15,h,10,rail?'b67355':kind==='clinic'?'ece9de':'d7b58e');
   extras.push({x,z,w:15,d:10,a});B(0,h,0,15.6,.48,10.6,'896245');
   for(let j=0;j<6;j++)for(let y=1;y<h-1;y+=3)B(j*2.6-6.5,y,5.02,2,1.75,.12,'345266');
   for(let k of [-1,1]){B(3.8*k,0,5.6,.5,3.65,.5,'eee3c6');B(k*6,0,5.6,.5,3.65,.5,'eee3c6')}
   B(0,3.5,5.55,15,.21,2.65,'885b42');B(0,0,5.19,3.4,3,.14,'253646');
   if(rail){B(0,h,0,4,3,4,'9d5a3c');B(0,h+.64,2.1,1.7,1.7,.12,'fdf1da');B(0,h+1.45,2.2,.12,.63,.13,'38363b')}
   if(kind==='clinic'){B(0,h,0,.5,2,.5,'bd4442');B(0,h+.75,0,2,.5,.5,'bd4442')}
  }
  let pos=pt(0,0,park||bus?4.14:5.34);board9(24+i,pos[0],park||bus?2.62:4.2,pos[2],9,1.24,a)
 }
}
function localMenu(st){
 let dest=get(st.local),options=[];
 for(let p of [dest,...(st.id==='ramwadi'?[get('airport')]:st.id==='mandai'?[get('mandaiMarket')]:st.id==='kalyani'?[get('neon')]:[])])if(p)options.push(['Walk to '+p.name,()=>{if(metro)exitMetro();setPoint(p)}]);
 let neighbours=new Set();for(let l of Object.values(GEO.lines)){let j=l.ids.indexOf(st.id);if(j>=0)for(let k of [j-1,j+1])if(l.ids[k])neighbours.add(l.ids[k])}
 for(let id of neighbours)options.push(['Next station · '+stById[id].name,()=>{if(metro)exitMetro();setPoint(get('metro-'+id))}]);
 workPanel(st.name,'Choose a walking route. Distances are compressed for play.',options)
}
function gatewayWorld(){
 // The northeast approach is reserved for the terminal, apron and access roads.
 for(let [mall,x,z,w,h,d] of [[true,705,-466,82,16,46],[false,628,-723,118,13,50]]){
  let front=z+d/2;
  box(x,0,z,w,h,d,mall?'9e644d':'34576a',0,true);
  for(let j=-w/2+2;j<w/2;j+=4){
   box(x+j,.4,front+.08,3.86,h-.7,.17,mall?'405769':'527c91');
   box(x+j-2,0,front+.24,.22,h,.32,'cabda1');
   for(let y=3;y<h;y+=4)box(x+j,y,front+.27,4,.23,.31,'b3cbcd')
  }
  box(x,h,z,w+3,.66,d+3,'e0daca');box(x,4,front+2,w,.32,5,'e6dfcc');
  for(let k=-4;k<=4;k++){box(x+k*w/10,0,front+3,.36,4,.36,'ddd8ce');if(k%2===0)box(x+k*w/10+3,.1,front+.47,4,3.8,.16,'183544')}
  box(x,3.1,front+4.46,15,.91,.29,mall?'762641':'15354f');
  board9(mall?0:1,x,3.14,front+4.63,8.2,.8);
  for(let s of [-1,1]){
   box(x+s*2.46,0,front+.53,4.8,3,.38,'193649');
   for(let k=1;k<=3;k++)box(x+s*(k*1.55),0,front+.78,.09,3,.09,'d3cdbe');
   box(x+s*2.46,1.22,front+.8,4.8,.11,.09,'a6d2cc');
   if(mall){
    for(let k=0;k<5;k++)box(x+s*(5.1+k*.38),0,front+.8,.25,9,.56,k%2?'ad653f':'e7a954');
    box(x+s*4,0,front+4,1.4,.69,1.4,'743046');box(x+s*4,.69,front+4,1.46,.55,1.46,'35624b')
   }else{
    for(let k=0;k<4;k++){box(x+s*(3+k*1.2),0,front+5,.18,.77,.18,'4f6372');box(x+s*(3+k*1.2),.52,front+5,.19,.13,.19,'ffdf64')}
    board9(s>0?2:3,x+s*5,2.5,front+3.45,3.3,.57)
   }
  }
  board9(mall?0:1,x,h-5,front+.62,32,4.4);
  for(let k of [-1,1])board9(mall?(k===1?5:4):(k===1?2:3),x+k*19,4.4,front+.67,12,1.7);
  for(let j=-4;j<=4;j++)if(j){let dx=x+j*8;box(dx,.08,front+8,2,.59,2,'795c45');tree(dx,front+8,.74)}
  plane(x,front+6,w+7,12,'bbb6a7',.021)
 }
 plane(615,-811,275,121,'68737b',.019);
 strip(481,-832,749,-832,22,.06,'434d55');for(let x=485;x<748;x+=12)strip(x,-832,x+6,-832,.6,.075,'ffffff');
 box(540,0,-732,6,23,6,'dfd7bf',0,true);box(540,23,-732,11,4,11,'2a5060');box(540,27,-732,12,.8,12,'e9d6b4');box(540,27,-732,.42,6,.42,'bb5533');
 box(617,0,-751,281,2,.34,'667782',0,true);
 for(let i=0;i<3;i++)jet(550+60*i,-779,0,0);
 for(let j=-4;j<=4;j++)if(j){let v={type:'car',x:628+j*10,z:-686,a:Math.PI/2,c:j%2?'f4efe1':'cfbe85'};box(v.x,.32,v.z,4.3,.8,2,v.c);box(v.x,1.12,v.z,2.75,.61,1.8,'3c596b');for(let side of [-1,1])for(let end of [-1,1])box(v.x+end*1.36,.05,v.z+side*.87,.67,.7,.3,'242934');box(v.x,1.73,v.z,.8,.23,.44,'ffcd49');addFixture(v.x,v.z,4.6,2.1)}
}
function jet(x,z,y,a){
 let {B,loft,pt}=model(x,z,a);
 B(0,y+2,0,3.8,3.45,25,'eeeae2');B(0,y+2.5,-13,3,2.4,2,'f2f0ea');B(0,y+3.66,-14,2.45,.66,.15,'203343');
 for(let s of [-1,1]){
  let P=(u,v)=>pt(s*u,y+3,v);
  quad(P(1,-4),P(17,4),P(17,6),P(1,2),color('c0cbd2'));
  B(s*5,y+1,-1,2.2,2.2,4,'276599');B(s*5,y+1.2,-3.08,1.8,1.8,.19,'233746');B(s*3,y+4,11,6,.3,2,'bec7ce');
  for(let i=0;i<15;i++)B(s*1.92,y+4,i*1.44-10,.08,.45,.58,'31485a');
  for(let j of [-7,6])B(s*1.15,y,j,.5,2,.78,'262d34')
 }
 B(0,y+5,10,.43,4,5,'137180');B(0,y+9,11,.43,2,3,'198998')
}
