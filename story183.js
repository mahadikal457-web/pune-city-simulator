'use strict';
const lead183=()=>avatar==='female'?'Anaya':'Aarav';
let voice183=true;
try{voice183=localStorage.getItem('pune.dialogue')!=='off'}catch{}
function stop183(){window.speechSynthesis?.cancel()}
function say183(text,id=0){
 stop183();
 if(!voice183||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
 const u=new SpeechSynthesisUtterance(text.replace(/₹(\d+)/g,'$1 rupees'));
 const voices=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)).sort((a,b)=>Number(b.lang==='en-IN')-Number(a.lang==='en-IN'));
 if(voices.length)u.voice=voices[id%voices.length];u.lang=u.voice?.lang||'en-IN';u.rate=.96;u.pitch=[1,.92,1.06,1.01][id%4];speechSynthesis.speak(u)
}
function toggle183(){voice183=!voice183;stop183();try{localStorage.setItem('pune.dialogue',voice183?'on':'off')}catch{}}
function chat183(who,line,actions,id=1){
 app18(who,line,actions,null);$('workDialog').classList.add('chat183');
 const bar=document.createElement('div');bar.className='speech183';
 for(let [label,fn] of [['Replay',()=>say183(line,id)],['Voice '+(voice183?'on':'off'),()=>{toggle183();chat183(who,line,actions,id)}]]){
  let b=document.createElement('button');b.textContent=label;b.onclick=fn;bar.append(b)
 }
 if(!window.speechSynthesis)bar.textContent='Captions · Voice unavailable in this browser';
 $('workActions').append(bar);say183(line,id)
}
$('workDialog').addEventListener('click',e=>{if(e.target.closest('button'))stop183()},true);
addEventListener('keydown',e=>{if(e.key==='Escape')stop183()});
function intro183(n){
 const name=lead183();
 const lines=[
 'Namaskar! I’m '+name+'. I moved into Flat 18 on F C Road this morning. Five hundred rupees in my pocket, and a whole city to figure out.',
 'Neha left me the keys. First I’ll check the bed on the left and choose a shirt at the wardrobe.',
 'Sagar left ingredients for breakfast in the kitchen on the right. Then I can head out and meet Neha.'
 ];
 chat183(name+'  /  My first day in Pune',lines[n],n<2?[['Next · '+(n+1)+' / 3',()=>intro183(n+1)],['Skip introduction',()=>{}]]:[['Continue story',continue184],['Start exploring',()=>{}]],avatar==='female'?2:1)
}
function visits183(){
 const s=sim18(),i=[39,40,41,42].find(n=>!s.done.includes(n))??150;
 app18('Interactive visits','Choose a destination for directions. Approach on foot and use the entrance prompt.',[
 ['Deliver an order',()=>preview182(i)],
 ...[['Garware College · Application','area-garware'],['Vishwas Library · Book loan','area-anand'],['Civil Court · Metro tickets','metro-civil'],['Shaniwar Wada · Ticket queue','wada'],['Dagdusheth · Shoes & flowers','temple']].map(([name,id])=>[name,()=>leave182(()=>setPoint(get(id)))])
 ],explore182)
}
function bag183(){
 const s=sim18(),a=[];
 if(s.form183)a.push('Stamped college application · '+lead183());
 if(s.card183)a.push('Vishwas Library · VL-183 · '+lead183());
 if(s.book183)a.push('On loan · '+books183[s.book183-1]);
 if(s.shoes183)a.push('Dagdusheth · Shoe token '+s.shoes183);
 if(s.fort183)a.push('Dilli Darwaza · '+s.fort183+' admissions');
 if(isParcel183()&&s.step)a.push(parcelInfo183(false).receipt);
 if(role==='citizen'&&guidedWork&&phase===1)a.push(parcelInfo183(true).receipt);
 app18('Documents & cargo',a.join('\n')||'No current tickets, books or parcels.',[],bagMenu)
}
function isParcel183(){
 let s=sim18(),j=current18();return !!j&&(j.g===2||['Food courier','Parcel courier','Shopkeeper','Mechanic'].includes(j.trade)||[6,8,9,15,16,17,24].includes(s.active))
}
function action183(){
 let j=current18();return sim18().active===3?(sim18().step?'Enter library':'Enter college'):isParcel183()?(sim18().step?'Find recipient':'Meet sender'):j?.request?'Meet local':j?.name
}
const clients183=['Neha','Rohan','Aditi','Kabir','Meera','Tanvi','Sameer','Isha'];
function parcelInfo183(local){
 const s=sim18(),j=current18(),id=local?gigIndex+170:s.active+s.seed,step=local?phase:s.step;
 const to=local?get(gigs[gigIndex][1]):get(j.path[Math.max(1,step)]);
 let item=local?['Tea flask','Snack box','Vegetable crate','Lunch box','Clothes'][gigIndex]:j.g===2?j.name:j.trade==='Food courier'?['Masala dosa','Poha','Vada pav','Misal pav'][id%4]:j.trade==='Mechanic'?'Tool kit':j.trade==='Shopkeeper'?'Stock crate':({6:'Photo brief',8:'Vegetable crate',9:'Staff lunches',15:'Travel folder',16:'Lost bag',17:'Recovered bag',24:'Community album'})[s.active]||'Parcel';
 let name=clients183[id%8],code=100+((id*73+41)%900);
 return {local,id,step,name,item,code,to,receipt:item+' · '+name+' · PN-'+code}
}
function parcel183(local){
 if(vehicle)return toast('Park and step out to meet the customer');
 const order=parcelInfo183(local),p=local?get(activeTask()[0]):goal18();
 scene183(p,order.step?'drop':'pickup',{order})
}
function validOrder183(o){
 return o.local?role==='citizen'&&guidedWork&&phase===o.step&&gigIndex+170===o.id:isParcel183()&&sim18().active+sim18().seed===o.id&&sim18().step===o.step
}
function parcelTalk183(i){
 const r=room,o=r.order;
 if(!validOrder183(o))return exitClub();
 const finish=()=>{
  if(!validOrder183(o))return exitClub();
  exitClub();
  if(o.local){
   if(o.step)return shiftPay(gigs[gigIndex][4],'Handed to '+o.name);
   phase=1;waypoint=o.to;life.carryBag=true
  }else advance18();
  if(o.local||current18()){const next=o.local?o.to:goal18();log18(o.receipt);toast(o.receipt+' · '+next.name)}
 };
 if(!o.step){
  const pick=()=>{let codes=[o.code+8,o.code+3];codes.splice(o.id%3,0,o.code);
   chat183('Sagar · Dispatch','Find '+o.item+' for '+o.name+'. The label ends in '+o.code+'.',codes.map((c,k)=>['PN-'+c,()=>{if(c!==o.code)return chat183('Sagar','That belongs to another customer. Check your label.',[['Check again',pick]]);r.box=k;exchange183(finish)}]))};
  return chat183('Sagar · Dispatch','Hi '+lead183()+'! Who are you picking up for? Your order slip says '+o.name+' at '+o.to.name+'.',[o.name,clients183[(o.id+2)%8]].sort().map(n=>[n,()=>n===o.name?pick():chat183('Sagar','That order went out earlier. Check your slip.',[['Read slip',()=>parcelTalk183(i)]])]))
 }
 let right=i===o.id%2;
 if(!right)return chat183(clients183[(o.id+1)%8],'That isn’t mine. Try the person at the other marker.',[['Keep the parcel',()=>{r.pin=r.units[1-i]}]],2);
 chat183(o.name,'Hi! I’m '+o.name+'. Were you looking for me?',[['Ask for the delivery code',()=>{
  let codes=[o.code+4,o.code+7];codes.splice((o.id+1)%3,0,o.code);
  chat183(o.name,'Yes, I ordered the '+o.item+'. My code is '+o.code+'.',codes.map(c=>['Verify '+c,()=>c===o.code?exchange183(finish):chat183(o.name,'That code doesn’t match. Could you check again?',[['Ask again',()=>parcelTalk183(i)]],2)]),2)
 }],['Check my slip',bag183]],2)
}
function encounter183(){scene183(goal18(),'help',{caseId:sim18().active})}
function help183(){
 const j=current18();if(!j||room.caseId!==sim18().active)return exitClub();
 let [line,help,give,c]=j.request;
 const done=()=>exchange183(()=>{exitClub();advance18()});
 chat183(j.name.split(' needs')[0],line,[[help+' · 15 min',()=>{
  const correct=['Bus shelter','City map','Chairs','Recipe','Water tap'][room.caseId%5];
  chat183('Choose what to show them','Which of these would help?', [correct,'Cinema ticket','Parking pass'].sort().map(v=>[v,()=>{if(v!==correct)return help183();time+=15;done()}]))
 }],[give+' · ₹'+c,()=>pay18(c,()=>{rep+=2;done()})]],3)
}
function street183(){
 const s=sim18();
 if((isParcel183()&&s.step)||(role==='citizen'&&guidedWork&&phase===1)){
  let x=player.x+.4*Math.sin(player.a),z=player.z+.4*Math.cos(player.a);
  box(x,.87,z,.64,.46,.36,'c98d53',player.a);box(x,.87,z,.105,.47,.37,'ffe4af',player.a)
 }
}
const books183=['Pune on Foot','The Monsoon Diary','Deccan Stories'];
function campus183(p){scene183(p,p.id==='area-garware'?'college':'library')}
function campusTalk183(i){
 let s=sim18(),r=room;
 if(r.scene183==='college'){
  if(i===1)return chat183('Student desk','Choose a programme for your application. Bring it back to the registrar.',['Arts','Science','Commerce'].map(n=>[n,()=>{r.course=n;r.pin=r.units[0]}]));
  if(s.form183||s.card183)return chat183('Registrar','Your documents are ready. Vishwas Library is at Anand Nagar.',[['Go to the library',()=>{exitClub();if(s.active===3&&!s.step)advance18();else setPoint(get('area-anand'))}]]);
  if(!r.course)return chat183('Registrar','Welcome, '+lead183()+'. Fill in a form at the desk on your right. I’ll stamp it when you return.',[['Find the forms',()=>r.pin=r.units[1]]]);
  return chat183('Registrar','I have your '+r.course+' application. Can you confirm your name?',['Anaya','Aarav'].map(n=>[n,()=>{if(n!==lead183())return toast('Name mismatch · Ask the registrar again');exchange183(()=>{s.form183=true;exitClub();if(s.active===3&&!s.step)advance18();else setPoint(get('area-anand'));toast('Stamped form in Bag · Visit Vishwas Library')})}]))
 }
 if(s.active===3&&!s.step)return chat183('Librarian','Check in with the registrar at Garware College for your student pass first.',[['Find college',()=>{exitClub();setPoint(get('area-garware'))}]],2);
 if(i>0){
  if(!s.card183)return toast('See the librarian first');
  if(s.book183)return toast('Return your current book at the counter');
  if(!r.want)return toast('Choose a book at the counter first');
  if(r.want!==i)return toast('Look for '+books183[(r.want||1)-1]+' at the marked shelf');
  r.picked=i;r.pin=r.units[0];return toast('Bring '+books183[i-1]+' to the librarian')
 }
 if(!s.card183&&!s.form183)return chat183('Librarian','I need a stamped application from Garware College before I can issue your card.',[['Find the registrar',()=>{exitClub();setPoint(get('area-garware'))}]],2);
 if(!s.card183)return chat183('Librarian','Your application looks good, '+lead183()+'. Would you like a free library card?',[['Hand over the stamped form',()=>exchange183(()=>{s.form183=false;s.card183=true;log18('Library card VL-183');campusTalk183(0)})]],2);
 if(s.book183)return chat183('Librarian','You have '+books183[s.book183-1]+' on loan.',[['Return book',()=>{s.book183=0;campusTalk183(0)}]],2);
 if(r.picked)return chat183('Librarian','I can check out '+books183[r.picked-1]+' on your card. Which number is yours?',['VL-138','VL-183','VL-318'].map(n=>[n,()=>{if(n!=='VL-183')return toast('Check Documents in your Bag');exchange183(()=>{s.book183=r.picked;exitClub();if(s.active===3&&s.step===1)advance18();else toast('Book checked out · See Bag')})}]),2);
 chat183('Librarian','Your card is VL-183. What would you like to read? Pick it up from the marked shelf and bring it here.',books183.map((n,k)=>[n,()=>{r.want=k+1;r.pin=r.units[k+1]}]),2)
}
