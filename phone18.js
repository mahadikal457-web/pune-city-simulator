'use strict';
function new18(d={}){
 const s={invitePaid:false,savedPlaces:[],recentPlaces:[],foundPlaces:[],inviteRead:false,inviteJoined:false,routes19:[],stamps19:[],staff19:false,shifts19:0,bed184:false,card183:false,form183:false,book183:0,shoes183:0,fort183:0,bike:false,tutorial:false,lessons:[],xp:0,bank:0,day:0,rent:0,flat:false,shop:false,paid:0,stock:0,till:0,food:0,photos:0,career:0,bonus:0,active:-1,step:0,done:[],decor:[],mail:[],jobs:0,seed:0};
 for(let k in s)if(Array.isArray(s[k]))s[k]=Array.isArray(d?.[k])?d[k].slice(0,150).filter(v=>['mail','savedPlaces','recentPlaces'].includes(k)?typeof v==='string':Number.isInteger(v)&&v>=0&&v<150):[];
 else if(typeof s[k]==='boolean')s[k]=d?.[k]===true;
 else if(Number.isSafeInteger(d?.[k])&&d[k]>=0&&d[k]<1e9)s[k]=d[k];
 s.cityLife=cityRecord(d?.cityLife);
 s.round=restoreRound(d?.round);
 s.venture=restoreVenture(d?.venture);
 if(!d?.venture)s.career+=s.shifts19;
 s.done=[...new Set(s.done)];if(s.active===-1)s.step=0;if(s.active>150||s.done.includes(s.active))s.active=-1;
 if(s.active>=0&&s.step>=contract18(s.active,s.seed).path.length)s.step=0;
 return s
}
const sim18=()=>life.sim;
function log18(t){let s=sim18();s.mail.unshift('Day '+(s.day+1)+' · '+clock17(time)+'   '+t);s.mail.length=Math.min(18,s.mail.length)}
function daily18(){
 let s=sim18(),d=Math.floor(time/1440);if(!s||d<=s.day)return;
 let days=d-s.day;s.day=d;
 settleRound(s,days);
 s.rent+=days*(s.flat?12:35);settleHousehold(s,days);
 let sold=s.shop?Math.min(days,s.stock):0;s.stock-=sold;s.till+=sold*125;
 log18('Housing due ₹'+s.rent+(sold?' · Café sales ₹'+sold*125:''))
}
function app18(title,desc,buttons,back=phone18){
 workPanel(title,desc,back?[...buttons,['‹  Back',back]]:buttons);$('workDialog').classList.add('phone18')
}
function street18(){if(room||metro||ride){toast('Return to the street first');return false}return true}
function phone18(){
 if(!playing||ride||deal||servicing)return;lesson182(3);
 daily18();let s=sim18(),j=current18();
 const apps=[['▶','Continue story',continue184],
 ['◉','Living Pune',roundDesk],['◈','My life',lifeDesk],['☏','People',friendsDesk],['☾','Last bus',nightDesk],['▤','IT career',careerDesk],['⛰','Places',placesGuide],['📍','Maps',()=>map182('')],['💼','Missions',jobs18],['💬',s.inviteRead?'Messages':'Messages •',inboxPune],
 ['🏦','Bank & UPI',bank18],['🏠','Home',property18],['📷','Camera',camera18],
 ['🛵','Garage',garage18],['🍲','Food',food18],['🚇','Transport',travel182],
 ['🌤️','Weather',()=>app18(weather+' · '+clock17(time),'Pune · '+(time%1440>=1200||time%1440<360?'Night':'Daylight')+'\n'+(weather==='Rain'?'Rain on the streets · Allow extra braking distance.':'Clear skies · Good for the photo trail.'),[['Weather & light',skyMenu]])],
 ['📖','Activities',explore182],['🛺','Auto',()=>leave182(auto17)],['🚌','PMPML',()=>leave182(busGuide)],['🚇','Metro',()=>leave182(()=>showMap(true))],['🏅','Awards',levels182],['☕','Business',cafe18],['🎒','Bag',bagMenu],['💾','Backup',v16.saves]];
 app18('पुणे   /   '+clock17(time),'Day '+(s.day+1)+'    ·    ₹'+money+' wallet    ·    ₹'+s.bank+' saved\n'+(j?j.name+' → '+goal18().name:s.venture.on?'Tiffin No. 18 · '+storySteps[s.venture.step][0]:s.done.includes(0)?s.done.length+' / 150 complete   ·   '+rank18():'Continue story · First keys'),apps.map(a=>a.slice(1)),null);
 $('workDialog').classList.add('grid18');[...$('workActions').children].forEach((b,i)=>{let icon=document.createElement('span');icon.textContent=apps[i][0];b.prepend(icon)})
}
function pay18(cost,fn,bank=false){
 let s=sim18();if((bank?s.bank:money)<cost)return toast(bank?'Deposit cash into savings first':'Insufficient wallet funds');
 if(bank)s.bank-=cost;else money-=cost;fn()
}
function bank18(){
 let s=sim18();
 app18('Pune Bank','Wallet ₹'+money+'    /    Savings ₹'+s.bank+'\n'+(s.flat?'Maintenance':'Rent')+' outstanding ₹'+s.rent+' · Simulated payments',[
 ['Bills, loans & savings',budgetDesk],['Commuter pass',passDesk],
 ...[50,200].flatMap(n=>[['Deposit ₹'+n,()=>pay18(n,()=>{s.bank+=n;log18('Deposit ₹'+n);bank18()})],['Withdraw ₹'+n,()=>pay18(n,()=>{money+=n;log18('Withdrawal ₹'+n);bank18()},true)]]),
 ['Withdraw all',()=>{money+=s.bank;s.bank=0;bank18()}],...(s.rent?[['UPI · Pay housing ₹'+s.rent,()=>pay18(s.rent,()=>{log18('UPI · Housing ₹'+s.rent);s.rent=0;bank18()},true)]]:[])])
}
function cafe18(){
 let s=sim18();app18('FC Road · Chai counter',s.shop?'Stock '+s.stock+' batches · Till ₹'+s.till+'\nOne batch sells each midnight for ₹125.':'Buy a tea counter with one batch of supplies. Sales continue in game time.',s.shop?[
 ['Buy supplies · ₹45',()=>pay18(45,()=>{s.stock++;cafe18()})],['Collect sales ₹'+s.till,()=>{s.paid+=s.till;money+=s.till;earned+=s.till;log18('Café payout ₹'+s.till);s.till=0;cafe18()}]]:[['Buy business · ₹650',()=>pay18(650,()=>{s.shop=true;s.stock=1;cafe18()})]])
}
function food18(){
 let s=sim18();app18('Tiffin · UPI','Savings ₹'+s.bank+' · Includes ₹10 delivery. Orders go straight into your bag.', ['vada','chai','misal','mastani','sandwich','fruit'].map(k=>{let [n,c]=foodList[k];return [n+' · ₹'+(c+10),()=>{if(life.bag.length>=8)return toast('Bag full');pay18(c+10,()=>{life.bag.push(k);log18('UPI · '+n);bagMenu()},true)}]}))
}
function garage18(){
 let owned=life.city.garage.filter(i=>parked[i]);
 app18('My garage',owned.length+' owned · Visit a fuel or wash yard on foot to buy.',[
 ...owned.map(i=>{let v=parked[i];return [(v.variant||v.type)+' · '+(v===vehicle?'Driving':v.plate||'View keys')+' · '+Math.round(100*(1-(v.damage||0)))+'% condition',()=>carKeys(v)]}),
 ['Vehicle finance',carFinance],...(vehicle?[['Precision parking',startParking]]:[]),['Nearest showroom',()=>street18()&&setPoint(closest17(bays))],...(vehicle?[['Parking & service',vehicle17]]:[])])
}
function camera18(){
 let src=window.v14?.renderer.domElement;render(.001);if(!src||src.style.display==='none')src=canvas;
 const a=document.createElement('a');a.download='Pune-'+Date.now()+'.jpg';a.href=src.toDataURL('image/jpeg',.93);a.click();sim18().photos++;toast('Photo captured')
}
function awards18(){
 let s=sim18();app18('My record',s.done.length+'/150 missions · '+s.jobs+' extra shifts\n'+rank18()+' · '+s.career+' career shifts · '+rep+' reputation',[
 ['First payslip',s.career],['Shutterbug · 5 photos',s.photos>=5],['Homeowner',s.flat],['Entrepreneur',s.shop],['Motorist',life.city.garage.length],['Pune expert',s.done.length===150]].map(([n,v])=>[(v?'★  ':'○  ')+n,jobs18]))
}

// Durable choices live under the normal save. Transient animations and open puzzles do not.
function restoreVenture(d){
 const v={on:false,step:0,trust:0,call:0,privacy:0,ending:0,employer:0,applicant:0,stage:0,
  shift:0,score:0,marks:0,reviews:0,grade:0,paid:0,errors:0,serial:0,fresh:0,lastRun:0,
  returns:0,delivery:false,clockIn:0,guest:false,insight:false,seen:false};
 for(const key in v){
  if(typeof v[key]==='boolean')v[key]=d?.[key]===true;
  else if(Number.isSafeInteger(d?.[key])&&d[key]>=0&&d[key]<=1e8)v[key]=d[key]
 }
 for(const [key,limit] of Object.entries({step:10,call:2,privacy:2,ending:3,employer:2,applicant:2,stage:2,grade:3,trust:6}))v[key]=Math.min(v[key],limit);
 v.slips=Array.isArray(d?.slips)?d.slips.filter(x=>typeof x==='string'&&x.length<240).slice(0,12):[];
 return v
}

// City life uses the same checkpoint as the original campaign. Days run on the game clock.
function cityRecord(data={}){
 const c={orderActive:0,address:0,deliveryNo:0,hotBy:0,parkingDrill:0,parkDistance:0,parkCar:0,parkingRuns:0,lastPark:0,utilities:0,pass:0,rides:0,saved:0,deposit:0,matures:0,support:0,pantry:0,eaten:0,
  mortgage:0,mortgageDay:0,home:0,stockPlan:0,sales:0,night:0,route:0,proof:0,warning:0,pledge:0,
  ending:0,rideGoal:0,clock:0,shifts:0,errors:0,dayJob:0,ledger:0,mentor:0,partner:0,
  skin:0,hair:0,cut:0,beard:0,shades:0,pants:0,shoe:0,watch:0,hat:0,
  style:0,large:0,quiet:0,assist:0,driver:0,nightRuns:0,jobSeed:0,weatherEvent:0,
  streetChat:0,lastGreeting:0,latest:0,rush:0,punch:0,shiftDay:0,allowance:0,plan:0,jobPaid:0,
  trust:[0,0,0,0,0],met:[0,0,0,0,0],gifts:[0,0,0,0,0],skills:[0,0,0,0],
  trades:Array(14).fill(0),stats:Array(6).fill(0),looks:Array(6).fill(0),requests:[0,0,0,0,0]};
 for(const [k,x] of Object.entries(c)){
  const check=v=>Number.isSafeInteger(v)&&v>=0&&v<1e9?v:0;
  c[k]=Array.isArray(x)?x.map((_,i)=>check(data?.[k]?.[i])):check(data?.[k])
 }
 for(const [k,v] of Object.entries({address:2,night:12,route:3,ending:3,partner:5,skin:5,hair:4,cut:3,hat:3,pants:5,shoe:5,style:5,beard:2,plan:3}))c[k]=Math.min(v,c[k]);
 return c
}
function citizenLife(){return sim18().cityLife}
const skillNames=['Roadcraft','Service','Analysis','Enterprise'];
function trainSkill(k,amt=1){
 const c=citizenLife(),before=Math.floor(c.skills[k]/4);
 c.skills[k]+=amt;
 if(Math.floor(c.skills[k]/4)>before&&before<5){gain182(20);log18(skillNames[k]+' · Level '+(before+1))}
}
function skillRank(i){return Math.min(5,Math.floor(citizenLife().skills[i]/4))}
function lifeDesk(){
 const c=citizenLife(),s=sim18();
 app18(lead183()+'  /  Day '+(s.day+1),'₹'+money+' cash    ₹'+s.bank+' saved    '+rep+' reputation\n'+skillNames.map((n,i)=>n+'   '+('●'.repeat(skillRank(i))+'○'.repeat(5-skillRank(i)))+'   '+(skillRank(i)===5?'Master':c.skills[i]%4+'/4')).join('\n')+'\nDrive routes, help neighbours, solve reports and run the counter. Each level earns XP and raises related contract pay.',[
 ['Continue story',continue184],['The last bus home',nightDesk],['Friends & plans',friendsDesk],['Breakfast round',breakfastDesk],['One more plate',roundDesk],['Career portfolio',tradeDesk],['Household',houseDesk],['Money & debt',budgetDesk],['Commuter pass',passDesk],['Garage',garage18],['Appearance',wardrobeDesk],['Interface & guidance',accessDesk]],phone18)
}
function settleHousehold(s,days){
 const c=s.cityLife;
 c.utilities+=days*((c.home&1)?3:7);
 if(c.deposit&&s.day>=c.matures){
  let cash=Math.floor(c.deposit*1.06);s.bank+=cash;log18('Seven-day savings matured · +₹'+cash);c.deposit=0
 }
 if(c.mortgage&&s.day>=c.mortgageDay){
  let n=Math.min(c.mortgage,150*(1+Math.floor((s.day-c.mortgageDay)/3)));
  if(s.bank>=n){c.mortgage-=n;s.bank-=n;c.mortgageDay+=3*Math.ceil(n/150);log18('Housing instalment ₹'+n)}
  else log18('Housing payment waiting · Deposit ₹'+n+' or use Bills')
 }
 for(const i of life.city.garage){
  const v=parked[i];if(!v)continue;
  if(v.insured&&v.coverEnd&&s.day>=v.coverEnd){v.insured=false;log18(v.plate+' · Cover expired')}
  if(v.balance&&v.nextDue<=s.day){
   const n=Math.min(v.balance,v.emi*(1+Math.floor((s.day-v.nextDue)/3)));
   if(s.bank>=n){s.bank-=n;v.balance-=n;v.nextDue+=3*Math.ceil(n/v.emi);log18(v.plate+' · Instalment ₹'+n)}
   else log18(v.plate+' · Instalment waiting. Open Garage')
  }
 }
 if(s.shop&&c.stockPlan){
  let order=Math.min(6,Math.max(0,days+2-s.stock),Math.floor(s.bank/66));s.stock+=order;s.bank-=order*66;
  if(order)log18('Mandai wholesale · '+order+' crates for ₹'+order*66)
 }
 if(s.shop&&s.stock){
  const bonus=Math.min(days,s.stock)*(5*skillRank(3)+(weather==='Rain'?15:0)+(c.ending===3?25:0));s.till+=bonus;c.sales+=bonus
 }
 if(Math.floor(s.day/7)>Math.floor((s.day-days)/7)&&c.shifts){
  let bonus=c.shifts*18;s.bank+=bonus;log18('Weekly contract bonus · ₹'+bonus);c.shifts=0
 }
 if(Math.floor(s.day/30)>Math.floor((s.day-days)/30)&&c.jobPaid){
  let n=Math.floor(c.jobPaid*.1);s.bank+=n;log18('Month-end performance pay · ₹'+n);c.jobPaid=0
 }
}
function budgetDesk(){
 daily18();const s=sim18(),c=citizenLife(),loans=life.city.garage.reduce((sum,i)=>sum+(parked[i]?.balance||0),0);
 app18('Household ledger','Day '+(s.day+1)+'  ·  ₹'+money+' wallet   ₹'+s.bank+' bank\n'+(s.flat?'Maintenance':'Rent')+' ₹'+s.rent+'   •   Utilities ₹'+c.utilities+'\nHousing loan ₹'+c.mortgage+'   •   Vehicles ₹'+loans+'\n'+(c.deposit?'₹'+c.deposit+' locked until day '+(c.matures+1):'Seven-day savings · 6% game bonus')+'\nWeekly shift bonus due day '+(8+7*Math.floor(s.day/7))+' · Month-end pay day '+(31+30*Math.floor(s.day/30)),[
 ...(s.rent+c.utilities?[['Pay all bills · ₹'+(s.rent+c.utilities)+' from wallet',()=>pay18(s.rent+c.utilities,()=>{s.rent=c.utilities=0;budgetDesk()})]]:[]),
 ...(c.mortgage?[['Pay next housing instalment · ₹'+Math.min(150,c.mortgage),()=>{let n=Math.min(150,c.mortgage);pay18(n,()=>{c.mortgage-=n;c.mortgageDay+=3;budgetDesk()})}]]:[]),
 ...(!c.deposit?[['Lock ₹500 from savings for 7 days',()=>pay18(500,()=>{c.deposit=500;c.matures=s.day+7;budgetDesk()},true)]]:[]),
 ['Bank transfers',bank18],['Home',houseDesk],['Vehicle accounts',garage18],['Recent transactions',()=>app18('Recent activity',s.mail.join('\n')||'No payments yet.',[],budgetDesk)]],lifeDesk)
}
function houseDesk(){
 const s=sim18(),c=citizenLife();
 app18('Flat 18   /   FC Road',(s.flat?'Owned · ₹12 maintenance':'Rented · ₹35')+' per day\nElectricity & water ₹'+(c.home&1?3:7)+' daily  /  Pantry '+c.pantry+' meals\n'+(c.mortgage?'₹'+c.mortgage+' outstanding · next debit day '+(c.mortgageDay+1):'Instalments debit savings. You can pay early from Bills.'),[
 ...(!s.flat?[['Finance flat · ₹450 down',()=>app18('Home loan','Clear rent first. ₹450 down plus eight payments of ₹150 every three days. Total ₹1,650. Cash purchase is ₹1,500.',[['Sign and pay ₹450',()=>{if(s.rent)return toast('Pay rent first');pay18(450,()=>{s.flat=true;c.mortgage=1200;c.mortgageDay=s.day+3;v16.store();houseDesk()})}]],houseDesk)]]:[]),
 ...[['LED lighting · saves ₹4 daily',90],['Coffee corner · energy boost',145],['Study shelves · extra practice XP',180],['Window garden · fresh herbs',130]].flatMap(([n,price],i)=>(c.home>>i)&1?[]:[[n+' · ₹'+price,()=>pay18(price,()=>{c.home|=1<<i;houseDesk()})]]),
 ['Groceries · 4 meals ₹48',()=>pay18(48,()=>{c.pantry+=4;houseDesk()})],
 ...(s.shop?[[c.stockPlan?'Stop automatic supplies':'Auto-restock · ₹66 per batch from bank',()=>{c.stockPlan=1-c.stockPlan;houseDesk()}]]:[]),
 ['Café accounts',cafe18],['Furniture & property',property18],['Bills',budgetDesk]],lifeDesk)
}
function hasCityPass(){return citizenLife().pass>sim18().day}
function passDesk(){
 const c=citizenLife(),s=sim18();
 app18('Pune   /   Ride pass',(hasCityPass()?'Valid through day '+c.pass:'₹90 for seven game days')+'\nCovers one passenger on city buses and metro tickets. Extra passengers pay their normal fare. Autos are metered separately.\n'+c.rides+' covered boardings · ₹'+c.saved+' fares covered.\nFictional game pass.',[
 ...(!hasCityPass()?[['Buy pass ₹90',()=>pay18(90,()=>{c.pass=s.day+7;v16.store();passDesk()})]]:[]),['Plan a ride',travel182],['Metro map',()=>leave182(()=>showMap(true))]],lifeDesk)
}
function coverFare(n){let c=citizenLife();c.saved+=n;c.rides++}
function accessDesk(){
 const c=citizenLife();
 app18('Interface & guidance','These choices are saved with this character.',[['Larger text', 'large'],['Quiet street labels','quiet'],['Gentle steering','assist']].map(([name,k])=>[name+' · '+(c[k]?'On':'Off'),()=>{c[k]=1-c[k];syncAccess();accessDesk()}]),lifeDesk)
}
function syncAccess(){
 const c=citizenLife();document.body.classList.toggle('largePrint',!!c.large)
}
