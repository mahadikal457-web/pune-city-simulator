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

// Tiffin No. 18. A scene is committed only after its last player action.
const storySteps=[
 ['A wrong number','Look beside the bed','Flat 18 · Walk to the bed on the left. The woman on the phone wants you to look for a steel lunchbox.'],
 ['The dented lid','Pack the tiffin','Walk over to the stove. Someone has left just enough ingredients for two.'],
 ['A signature at dawn','Find Sagar on FC Road','Leave Flat 18. Look for a yellow marker by the food carts. Bring the poha and compare his receipts.'],
 ['The last bus','Meet Neha at Goodluck','Carry the box down FC Road to Goodluck Chowk. Decide what to tell Neha.'],
 ['Two clocks','Trace the scan at work','Visit the dispatch team as a guest or earn a staff badge. Trace the delivery at a workstation and speak to the lead.'],
 ['The passenger','Meet Asha at the dam','Go to Khadakwasla dam. Asha is waiting by the water with the bottom tier.'],
 ['The eighteenth seat','Line up the old photograph','Stand by the water, face the red rescue boat and line it up with the brass sight.'],
 ['What we owe','Sit by your window','Return to the window between the bed and kitchen at Flat 18. Listen to both sides before deciding.'],
 ['After the last shift','Return to Sagar','Back at the cart, decide who owns the list. Your decision will stay in this save.'],
 ['One more place','Meet Neha at Goodluck','Find out who takes the next tiffin and what your choice has changed.'],
 ['The morning after','The next lunch','The kitchen opens again each game day. Visit Sagar for a new run or follow the original city stories.']
];
const venture=()=>sim18().venture;
function followingStory(){return role==='citizen'&&!!life.sim?.venture?.on&&venture().step<10}
function chapter(n,note){
 const v=venture();v.step=n;log18('18 / '+note);gain182(18);if(room?.hub==='home')room.pin=null;
 if(waypoint?.tiffin){waypoint=null;recalcPath()}
 v16.store();updateHUD()
}
function tinCard(label){
 $('workDialog').classList.add('chapterCard');
 let el=document.createElement('div');el.className='tinStamp';el.innerHTML='<svg width="53" height="55" viewBox="0 0 60 65" aria-hidden="true"><path fill="none" stroke="#ffe4ae" stroke-width="4" d="M19 14V7Q30 0 41 7V14"/><rect x="6" y="12" width="48" height="48" rx="9" fill="#f5d691"/><path stroke="#1e4750" stroke-width="3" d="M6 22H54M6 45H54M11 15V57M49 15V57"/><text x="30" y="40" text-anchor="middle" font-size="17" font-weight="900" fill="#173a45">18</text></svg>';
 let tag=document.createElement('span');tag.textContent=label;el.append(tag);$('workText').prepend(el)
}
function opening(){
 chat183('06:12   /   Missed call','Is this '+lead183()+'? Sorry. I found your number on the tenancy form. Did they leave a steel dabba by the bed? It belonged to my baba. He died six months ago. At six twelve this morning, he signed for his lunch.',[
 ['“Who is this?”',()=>chat183('Neha Patil   /   FC Road','Neha. I grew up in that flat. Baba punched tickets on the last bus out of Swargate. I know his signature. The tail of the P goes right through the line. Please look under the pillow.',[['Get up · Find the dabba',guideTin],['Later · Keep the message',journal]],2)],
 ['Open notebook',journal],['Leave it for now',pauseStory]],2);tinCard('PUNE   /   TIFFIN NO. 18')
}
function pauseStory(){venture().on=false;if(room?.hub==='home')room.pin=null;if(waypoint?.tiffin)setPoint(null);v16.store();toast('Story paused · Resume from Phone')}
function journal(){
 let v=venture(),[name,hint,desc]=storySteps[v.step];
 if(!v.on)return app18('Tiffin No. 18',v.step?desc:'A dawn phone call. A steel lunchbox. A signature that should be impossible. Begin at Flat 18. Your existing missions will stay in your journal.',[
 [v.step?'Resume mystery':'Answer the call',()=>{v.on=true;v16.store();v.step?journal():opening()}],['City stories · 25 chapters',classicStory]],null);
 const evidence=['A dented lid','A note from Sagar','Two receipts','A punched ticket','The offline log','A brass key','Baba’s recording','A reply','A decision','A new tradition'];
 app18(name,desc+'\n'+(v.step>=3?'Neha · '+(v.trust>=3?'Confidante':v.trust?'Warming up':'Guarded')+'   /   ':'')+v.step+' of 10 memories',[
 [hint,guideTin],['Evidence & choices',()=>app18('Notebook',evidence.slice(0,v.step).map((n,i)=>'✓ '+n+'   '+[
 '18 scratched into steel.','Two portions. No peanuts.','06:12 and 06:12.','The first bus left at 06:40.',v.privacy===1?'You kept the names private.':'You copied a named record.','The key fits the clasp.','Two taps on the lid.',v.call===1?'You called Neha first.':'You gave Sagar time.',endingText(), 'Run '+v.returns+' completed.'][i]).join('\n')||'No evidence yet.',[['Replay the call',opening]],journal)],
 ['IT career',careerDesk],['City stories',classicStory],['Pause mystery · Free roam',pauseStory]],null);
 tinCard('18   /   '+String(Math.min(10,v.step+1)).padStart(2,'0')+'   •   '+hint)
}
function guideTin(){
 const v=venture(),n=v.step;
 if([0,1,7].includes(n)){
  if(room?.hub==='home'&&room.id==='fc'){
   let i=n===7?4:n;room.pin=room.units[i];room.lock182=hallNear()||null;
   if(dist(player,room.pin)<1.93)return [findTin,cookTin,null,null,windowSeat][i]();
   face19(room.pin);return toast('Walk to '+room.pin.name)
  }
  return leave182(()=>{
   const p=get('fc');
   if(!vehicle&&dist(player,p)<15){enterHome18();if(room?.hub==='home')guideTin();return}
   setPoint(p);
   if(!vehicle)app18('Back to Flat 18','Choose a ride, or follow the route on the street. Enter the flat at FC Road.',[
    ['Auto · Get fare',()=>book182(p)],['Walk or drive',()=>{}],
    ['Free shuttle · FC Road',()=>{
     if(metro||room||vehicle||ride||life.sitting||life.meal)return toast('Stand on the street first');
     const q=findSpace(p,true);if(!q)return toast('Busy stop · Try again');
     releaseRide();Object.assign(player,{x:q.x,z:q.z,speed:0});time+=30;setPoint(null);enterHome18();if(room?.hub==='home')guideTin()
    }]],null)
  })
 }
 if(n===4)return careerDesk();
 if(n===5||n===6)return room?.wild19&&room.i===2&&room.j===2?face19(mark19()):destinationCard(regionSites.find(p=>p.region===2&&p.stop===2),journal);
 if(nearCast())return streetScene();
 leave182(()=>{let p=castTarget();setPoint(p);if(!vehicle)face19(p)})
}
function findTin(){
 chat183(lead183()+'   /   Flat 18','Three circles in the dust. A lid and two tiers. The bottom one is missing. A slip of paper says “If I’m late, make two. No peanuts. Sagar, FC Road.”',[
 ['Take the tin · Check the kitchen',()=>{chapter(1,'A dented lid');guideTin()}],['Rest first',()=>homeMenu18(true)]],0);tinCard('EVIDENCE   /   01     •     S. PATIL')
}
function cookTin(){
 const sequence=['Rinse poha','Temper mustard seeds','Soften onions','Fold in poha','Lemon & coriander','Pack both tiers'];
 let pan=[],spoiled=0;
 function stir(){
  const choices=[2,0,4,1,5,3].map(i=>sequence[i]).filter(x=>!pan.includes(x));choices.splice(1,0,'Add peanuts');
  app18('Two portions of poha','Rinse first. Let the seeds crackle before the onions. Fold in the flakes, finish with lemon and herbs, then pack. No peanuts.\n'+(pan.join('  ›  ')||'The stove is cold.')+(spoiled?'\n'+spoiled:''),choices.map(item=>[item,()=>{
   if(item!==sequence[pan.length]){spoiled=item==='Add peanuts'?'Check Sagar’s note. No peanuts.':'Next · '+sequence[pan.length];return stir()}
   spoiled='';pan.push(item);if(pan.length<6)return stir();
   sealTin()
  }]),journal);tinCard('KITCHEN   /   '+pan.length+' OF 6')
 }stir()
}
function castTarget(){
 let n=venture().step,neha=n===3||n===9||n===10&&venture().delivery,p=neha?get('goodluck'):get('streetFood');
 return {...p,x:-189.6,z:neha?58:-43,name:neha?'Neha · Goodluck':'Sagar · Tiffin counter',tiffin:true}
}
function hasCast(){let v=life.sim?.venture;return role==='citizen'&&v?.on&&[2,3,8,9,10].includes(v.step)}
function nearCast(){return !room&&!metro&&!vehicle&&!ride&&!life.sitting&&hasCast()&&dist(player,castTarget())<3.6}
function streetScene(){
 let v=venture();
 const local=meetLocal();
 if(local&&(waypoint?.kind==='friend'&&waypoint.i===local.i||nextNight()?.[1]===local.i||citizenLife().orderActive&&breakfastOrders[citizenLife().deliveryNo%4][1]===local.i))return talkFriend(local.i);
 if(v.step===10)return dailyRun();
 if(v.step===2)return chat183('Sagar   /   FC Road','He used to tap twice on the lid. One for him, one for whoever hadn’t eaten. You want the register? Find the two entries that couldn’t both be true.',[['Check the counter book',compareSlips]],1);
 if(v.step===3)return chat183('Neha   /   Goodluck Chowk',v.call===1?'Thanks for calling. I found his first ticket. The bus didn’t leave until 06:40. How could that tin be at the dam at 06:12?':'Sagar called me. I had to hear this from him? The bus left at 06:40. I brought the ticket. Tell me what you saw.',[
 ['Show her both receipts',()=>{v.trust++;openOffice()}],['Keep Sagar’s copy private',()=>{v.insight=true;openOffice()}]],2);
 if(v.step===8)return finalChoice();
 if(v.step===9)return epilogue()
}
function compareSlips(pick=[],msg=''){
 const rows=['06:12   FC Road · Collected #18','06:26   Deccan · #81','06:12   Dam · Signed #18','07:31   Dam · #81'];
 app18('Find the impossible pair',msg||'Choose two receipts for the same tin that leave no time for the journey.',rows.map((r,i)=>[(pick.includes(i)?'✓ ':'')+r,()=>{
  let a=pick.includes(i)?[]:[...pick,i];if(a.length<2)return compareSlips(a);
  if(!a.includes(0)||!a.includes(2))return compareSlips([],'Check both the time and the tin number.');
  chat183('Sagar','Before you call her, let me warn the driver. She could lose her job over this. Please.',[
   ['Call Neha now',()=>{venture().call=1;venture().trust++;chapter(3,'Told Neha first');guideTin()}],
   ['Give Sagar ten minutes',()=>{venture().call=2;time+=10;chapter(3,'Warned the driver');guideTin()}]])
 }]),journal)
}
function openOffice(){
 chapter(4,'The first bus left too late');
 chat183('Neha','My old classmate Rohan checks the scanners at Hinjewadi. He can arrange a visitor pass. Both companies on that contract are hiring, too. Ask for the time on the device, not the time on the receipt.',[['Call Rohan',careerDesk],['Keep walking',()=>{}]],2)
}
function endingText(){return ['','The quiet route · free lunches','An open record · audit stipend','The night kitchen · shared sales'][venture().ending]}
function windowSeat(){
 const v=venture();
 if(!followingStory()||v.step!==7||room.id!=='fc')return app18('The window seat','The city is '+(time%1440<420?'stirring awake.':time%1440<1080?'humming below.':'lit up beyond the glass.'),[...(roundData()?.helped?[['The spare chair · Meera',supperGuide]]:[]),['Watch the street · 30 min',()=>{time+=30;energy=Math.min(100,energy+4)}],['Wait for sunset',()=>{time+=(1080-time%1440+1440)%1440;daily18()}],['Notebook',continue184]],null);
 chat183('Voicemail   /   Neha','I spent six months thinking he missed my last college show because he took an extra shift. Was it the dabba? Did he choose them over me?',[
 ['Play the rest of the tape',()=>chat183('Shirish   /   side B','Nehu, I was in the back row. Green kurta, safety pin on the sleeve. I clapped until the tin fell down the steps. That’s where the dent came from. I left before you saw me. I should have stayed.',[
 ['Send Neha the whole recording',()=>{v.trust++;chapter(8,'Shared the recording');journal()}],
 ['Save it to play together',()=>{v.seen=true;chapter(8,'A private listening');journal()}]],3)]],2)
}
function finalChoice(){
 let v=venture();
 const answers=[['Retire his name · keep the route',1],['File a public audit · remove names',2],['Start a driver-owned kitchen',3]];
 chat183('Sagar   /   Last orders', (v.privacy===2?'A driver saw her name in the export. She wants the copy destroyed. ':'Asha sent a stack of blank labels. ')+(v.trust>=3?'Neha hands you the ledger. “I trust you.”':'Neha keeps the ledger under her arm. “Explain it to me first.”'),answers.map(([label,i])=>[label,()=>{
  app18(label,['','No names. Sagar keeps cooking. Each daily handoff includes a meal for you.','A public record of missing deliveries. The drivers lose the old account. Each verified handoff earns an audit fee.','The drivers vote on the menu. A share of each handoff goes into your savings.'][i]+'\nThis decision is permanent for this save.',[['Commit to this ending',()=>{v.ending=i;chapter(9,endingText());guideTin()}]],finalChoice)
 }]))
}
function epilogue(){
 let v=venture();
 let line=['','We took his name off the ledger today. The new column says “Seats still hungry.” For the first time in months I didn’t check my phone at six twelve.','The company admitted it. Eighteen drivers, one reused signature. We’ve got proper receipts now. Sagar framed the first one. The printer still gets my name wrong.','The drivers voted. Thursday is thalipeeth. Sagar lost eleven to seven. He’s already testing a new chutney.'][v.ending];
 chat183('Neha   /   06:12, again',(v.seen?'We listen together. She laughs at the safety pin. ':'')+line,[[v.trust>=3?'Take the spare key':'Hand back the tin',()=>{
  const reward=v.trust>=3?350:200;money+=reward;rep+=3;chapter(10,'Tiffin No. 18 · '+endingText());
  chat183('A voice behind you','Two taps. A woman in a bus uniform holds out an empty dabba. “You’re the new person in eighteen? Come tomorrow. I’ll teach you how to fold the paper so the oil doesn’t get through.”',[
  ['Credits · Life goes on',()=>app18('Tiffin No. 18',endingText()+'\n'+(v.trust>=3?'Neha left you her spare key and the next week’s float.':'Neha will run the register herself.')+'\n+₹'+reward+'  ·  +3 reputation\nDaily deliveries from Sagar are now open.',[['Next story · The last bus home',nightDesk],['Next shift',careerDesk],['City stories',classicStory],['Free roam',()=>{}]],null)]],2)
 }]],2)
}

function dailyRun(){
 const v=venture(),s=sim18(),order=['Poha · No peanuts','Thalipeeth · Curd','Sabudana khichdi · Lemon'][v.returns%3];
 if(v.delivery)return chat183('Neha   /   Goodluck','There are three boxes in the bag. Which one did the driver order?',['Thalipeeth · Curd','Sabudana khichdi · Lemon','Poha · No peanuts'].map(n=>[n,()=>{
  if(n!==order)return toast('Check the tag · '+order);
  const pay=v.ending===2?170:105;money+=pay;
  if(v.ending===1)life.hunger=100;
  if(v.ending===3)s.bank+=90;
  v.delivery=false;v.returns++;v.lastRun=s.day+1;waypoint=null;v16.store();
  toast('Delivered · ₹'+pay+['',' + lunch','',' + ₹90 savings'][v.ending])
 }]),2);
 if(v.lastRun===s.day+1)return chat183('Sagar','Done for today. Come back after midnight.',[['City stories',classicStory],['Career',careerDesk]]);
 chat183('Sagar','The night driver is on the way to Goodluck. Please bring her '+order+'.',[['Carry the order',()=>{v.delivery=true;log18('Driver ordered '+order);v16.store();guideTin()}]])
}
function damAction(){
 let v=venture();
 if(v.step===5)return chat183('Asha   /   Last bus',(v.call===2?'Thanks for the warning. I kept the original photo. ':'I almost threw this away when the office called. ')+'I was his last passenger. Lost my job, skipped lunch. He split his poha with me. When I started driving, I packed two. Now eighteen of us do it. Look at the clasp. It opens with a key.',[
  ['Fit the brass key',()=>{chapter(6,'Asha handed over the key');face19(mark19());toast('Walk to the brass sight beside the railing')}]],2);
 sightBoat()
}
function sightBoat(){
 const v=venture();
 const bearing=Math.atan2(player.x-19,player.z+134),error=()=>Math.atan2(Math.sin(bearing-player.a-cam),Math.cos(bearing-player.a-cam));
 const precision=(v.call===2||v.insight) ? .19 : .12;
 const turn=angle=>{player.a+=angle;render(0);sightBoat()};
 let a=error(),ok=Math.abs(a)<=precision;
 app18('Through the viewfinder','A red boat is tied by the gate. Turn until it sits in the centre of the photograph.\n'+(ok?'In focus · press shutter':(a>0?'Turn left':'Turn right')+'   /   '+Math.round(Math.abs(a)*180/Math.PI)+'°'),[
  ['↶ Left',()=>turn(Math.min(.48,Math.max(.09,Math.abs(a))))],['Right ↷',()=>turn(-Math.min(.48,Math.max(.09,Math.abs(a))))],
  ['Shutter',()=>{
   if(!ok){toast('Reframe using the arrows');return sightBoat()}
   sim18().photos++;chapter(7,'The recording beneath the photograph');room.finished=false;
   chat183('Shirish Patil   /   Side A','If you found the tape, the clasp still works! Nehu, that boat was red when we came here. You made me promise every driver on my route would get home for dinner. I couldn’t promise that. So we took dinner to them.',[['Take the tape home',guideTin],['Stay by the water',()=>{}]],3)
  }],['Aim freely · Return with Use',()=>{}]],null);
 $('workDialog').classList.add('chat183')
}

// An independent second campaign. The two histories meet at the last public hearing.
const nightScenes=[
 ['Listen to the last passenger',3,'area-ruby'],
 ['Read the trip sheet',0,'area-pune'],
 ['Find the missing fares',4,'area-anand'],
 ['Choose whose story to print',1,'wada'],
 ['Price a night kitchen',2,'mandaiMarket'],
 ['Make the first connection',0,'area-swargate'],
 ['Ride a PMPML service',-1,'bus4'],
 ['Deliver the second envelope',3,'area-ruby'],
 ['Keep the lights on',4,'area-garware'],
 ['Hear Asha’s recording',0,'area-pune'],
 ['Present the plan',1,'area-pmc'],
 ['Come to the first departure',2,'streetFood']
];
function nextNight(){
 const c=citizenLife();
 if(!c.plan||c.night>=12)return null;
 return c.night===6&&c.rideGoal===2?['Open the ticket sleeve',-1,'bus4']:nightScenes[c.night]
}
function nightDesk(){
 if(role!=='citizen')return toast('Choose a Citizen mode to follow the night shift');
 const c=citizenLife(),n=c.night;
 if(n===12)return app18('After midnight',consequence()+'\nJourneys completed · '+c.nightRuns,[
 ['Meet your people',friendsDesk],['Replay with new evidence',()=>app18('Replay','Keep your career, money and friendships. The route you fund next will replace the current benefit. The first completion grant is paid once.',[['Start another run',()=>{c.night=c.proof=c.warning=c.route=c.pledge=c.punch=c.rideGoal=0;c.plan=1;if(venture().on)pauseStory();v16.store();nightDesk()}]],nightDesk)]],lifeDesk);
 if(!c.plan)return chat183('23:47   /   Voice message','It’s Meera from Ruby Hall. Asha has been driving the last trip for eleven years. Tonight the board said “zero passengers”. I was sitting right behind her. I think I know why she’s lying.',[
 [n?'Resume · '+nightScenes[n][0]:'Meet Meera',()=>{c.plan=1;if(venture().on)pauseStory();v16.store();nightDesk()}],['Later',()=>{}]],2);
 if(n===6&&c.rideGoal===2)return ticketSleeve();
 let [title,i,id]=nightScenes[n];
 const act=n<4?'I   /   The empty bus':n<8?'II   /   What a seat costs':'III   /   Names on paper';
 app18(act,'Scene '+(n+1)+' of 12   ·   '+(i<0?'Board at any bus shelter':neighbours[i][0]+' at '+get(id).name)+'\nEvidence '+c.proof+'   •   '+(c.route===1?'Named source':c.route===2?'Identity protected':'Private enquiry')+'   •   '+(c.warning?'Correction on file':'Clear record'),[
 [title,()=>i===-1?leave182(()=>setPoint(closest17(busStops))):goFriend(i)],
 ...(i>=0?[['Travel options',()=>profileFriend(i)]]:[]),
 ['Case file',()=>app18('The last bus home',nightScenes.slice(0,n).map((r,k)=>'✓ '+r[0]+(k===3?(c.route===1?'  ·  Published':'  ·  Protected'):k===4?(c.pledge?'  ·  Community kitchen':'  ·  Individual fares'):'')).join('\n')||'Find the passenger who sent the message.',[],nightDesk)],
 ['Pause investigation',()=>{c.plan=0;if(waypoint?.kind==='friend')setPoint(null);v16.store()}]],null);
 tinCard('PUNE   /   LAST SERVICE  •  23:47')
}
function nightAdvance(i,proof=0){
 let c=citizenLife();if(!nextNight())return;
 if(i>=0)trustLocal(i);c.proof+=proof;time+=18;daily18();gain182(26);
 log18('Night service · '+nightScenes[c.night][0]);c.night++;
 if(c.night===6)c.rideGoal=1;
 refreshFriends(true);v16.store();nightDesk()
}
function nightScene(){
 const c=citizenLife(),n=c.night,i=nightScenes[n][1],name=neighbours[i][0];
 const speak=(line,buttons)=>chat183(name,line,buttons,i%4),next=(e=0)=>nightAdvance(i,e);
 if(n===0)return speak('My son waits at the window till the bus turns at the signal. Tonight it came an hour late. I found this ticket under my seat. Look at the date.',[
 ['Turn it over',()=>speak('It’s dated tomorrow. On the back someone wrote seventeen names. Mine is the only one crossed out.',[['Keep the ticket',()=>next(1)]])]]);
 if(n===1)return speak('We cross midnight between stops. The printer thinks the trip ends there. The office says I carried nobody. Can you put these punches in order? Start at Pune Station.',[
 ['Lay out the tickets',()=>orderPuzzle('The conductor’s punch','Start before midnight. The route ends after midnight.',['23:47 · Pune Station','23:58 · Night gate','00:03 · Transfer','00:17 · Depot'],()=>next(1),()=>c.warning=1)]]);
 if(n===2)return speak('They counted the money once for each date. See if you can reconcile the two sheets. We need the actual count to keep the route.',[
 ['Open the files',()=>ledgerGame(1+c.nightRuns,()=>{trainSkill(2);next(2)},()=>c.warning=1)]]);
 if(n===3)return speak('The editor wants the register by six. Meera’s name proves there was a passenger. It also tells strangers exactly when she leaves work.',[
 ['Print the unredacted ticket',()=>{c.route=1;trustLocal(3,-2);next(2)}],
 ['Remove her name · lose one proof',()=>{c.route=2;trustLocal(3);next(1)}]]);
 if(n===4)return speak('You can keep a route on paper. Try keeping a driver awake on an empty stomach. I can feed a crew if you help me shop.',[
 ['Buy ingredients for the crew',()=>marketGame(()=>{c.pledge=1;trainSkill(3);next(1)})],
 ['Save the grant for fares',()=>{c.pledge=0;next()}]]);
 if(n===5)return speak('No special treatment tonight. Take a normal bus. Get off when you hear the bell and look inside your ticket sleeve.',[['Find a bus shelter',()=>next()]]);
 if(n===7)return speak((c.route===1?'My superintendent saw your story. He asked why I was out alone. ':'Thank you for hiding my name. ')+'That second envelope has my son’s drawing inside. I crossed out my own name so the driver could mark him as the last passenger. He wanted to ride with me on his birthday.',[
 ['Give back his picture',()=>{trustLocal(3,2);next()}],['Ask to exhibit it at the hearing',()=>{if(c.trust[3]>=3){c.punch=1;next(2)}else speak('No. Keep our family out of the hearing.',[['Return the drawing',()=>next()]])}]]);
 if(n===8)return speak('We lost the timetable in the rain. The students can staff one stop. Put the timetable back together before the morning lectures.',[
 ['Rebuild the connections',()=>transferGame(()=>{trainSkill(0);next(1)})]]);
 if(n===9)return speak('Listen. That’s your voice on the recording, asking where the last bus went. I stopped because the conductor was helping a passenger up the steps. I signed the empty sheet to keep him out of trouble.',[
 ['Attach the tape with her permission',()=>{c.mentor=1;next(1)}],['Let Asha speak in person',()=>{c.mentor=2;trustLocal(0);next()}]]);
 if(n===10){
  const union=c.trust[0]+c.trust[3]>=6&&c.proof>=6;
  return speak((venture().ending?'The tiffin group saved you a seat. ':'')+(c.mentor===1?'The room goes quiet when the tape starts. ':'Asha steps up to the microphone. ')+(c.punch?'A child’s drawing is pinned behind her. ':'')+'One grant. One proposal. '+(union?'The drivers will back a cooperative.':'A cooperative needs six proofs and six combined trust with Asha and Meera. Meet them before deciding.'),[
   ['Fund late commuter fares',()=>{c.ending=1;next()}],['Pay a night-shift allowance',()=>{c.ending=2;next()}],
   ...(union?[['Put the crew in charge',()=>{c.ending=3;next()}]]:[]),['Meet the drivers',friendsDesk]])
 }
 return speak((c.pledge?'There is steaming poha for everyone. ':'We split three cups of tea five ways. ')+(c.warning?'The correction stayed on the public record. ':'Kabir hands you a clean copy of the register. ')+'A little boy presses the bell twice. “Where to?” says Asha. “Home,” he says. This time his name is on the ticket.',[
 ['Ring the bell',()=>{cityAudio.ring();if(!c.nightRuns)money+=c.warning?250:400;c.nightRuns++;rep+=3;next()}]])
}
function consequence(){
 return ['','Late PMPML journeys from 20:00 to 05:00 are free.','Each IT or city shift completed after 20:00 or before 05:00 earns ₹45 extra.','The cooperative buys from your café. Each daily batch earns an extra ₹25.'][citizenLife().ending]
}
function lateShift(){return time%1440>=1200||time%1440<300}
function busArrival(){
 let c=citizenLife();c.stats[0]++;
 if(c.plan&&c.night===6&&c.rideGoal===1){c.rideGoal=2;log18('Your bus ticket has a second layer. Open it in Continue story.');v16.store();ticketSleeve()}
}

// The bus ticket is a four-piece drawing. A closed notebook retains the loose pieces.
function ticketSleeve(){
 const c=citizenLife();
 if(c.night!==6||c.rideGoal!==2)return nightDesk();
 const art='<rect width="320" height="112" fill="#fff0c9"/><g stroke="#3b666d" stroke-width="3" fill="none" stroke-linejoin="round"><path d="M2 99L318 98M3 65L47 36L97 65L153 17L223 54L267 24L315 56" stroke="#859b72"/><path d="M17 89L18 46Q19 32 40 32L144 31Q161 31 165 44L172 89Z" fill="#d66b45"/><path d="M23 58L24 39L145 38L161 59Z" fill="#b5d9d5"/><path d="M58 38L59 58M89 38L90 58M120 38L121 58M18 68L169 69"/><g fill="#365361"><circle cx="46" cy="89" r="10"/><circle cx="142" cy="89" r="10"/></g><circle cx="196" cy="55" r="9"/><path d="M196 64V82L183 97M196 82L207 95M178 62L196 73L217 77M221 72V85L214 97M221 85L228 96M217 77L220 81L235 70"/><circle cx="221" cy="66" r="6"/><path d="M251 95L253 49L281 27L308 48L306 95Z" fill="#efbe66"/><path d="M272 95V63H287V95"/><circle cx="232" cy="19" r="12" fill="#ffcb58" stroke="#ce8b35"/></g>';
 const labels=['Rear wheels','Front wheels','Two passengers','House'];
 const picture=(i,w=80)=>'<svg aria-hidden="true" viewBox="'+(i*80)+' 0 '+w+' 112">'+art+'</svg>';
 const pieces=[2,0,3,1];
 let selected=-1;
 function show(){
  const done=pieces.every((p,i)=>p===i);
  app18('The ticket sleeve',done?'Two people. A bus. A light left on at home. The back says “Aai, keep the window seat for me.”':'The conductor punched through four scraps of paper. Swap two pieces at a time to put the drawing together. The house belongs on the right.',done?[
   ['Keep the drawing for Meera',()=>{if(c.night!==6)return;c.rideGoal=0;cityAudio.ring();nightAdvance(-1,1)}]
  ]:[['Read the torn edges',()=>toast('Bus rear, bus front, passengers, home')],['Save for later',()=>v16.store()]],null);
  const strip=document.createElement('div');strip.className='ticketArt';
  if(done)strip.innerHTML=picture(0,320);
  else pieces.forEach((p,i)=>{
   const b=document.createElement('button');b.setAttribute('aria-label','Piece '+(i+1)+' · '+labels[p]);b.setAttribute('aria-pressed',selected===i);
   b.innerHTML=picture(p);b.onclick=()=>{
    if(selected<0)selected=i;
    else{[pieces[selected],pieces[i]]=[pieces[i],pieces[selected]];selected=-1}
    show();$('workActions').querySelectorAll('.ticketArt button')[i]?.focus({preventScroll:true})
   };strip.append(b)
  });
  $('workActions').prepend(strip)
 }
 show()
}
