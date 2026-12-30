'use strict';
function new18(d={}){
 const s={invitePaid:false,savedPlaces:[],recentPlaces:[],foundPlaces:[],inviteRead:false,inviteJoined:false,routes19:[],stamps19:[],staff19:false,shifts19:0,bed184:false,card183:false,form183:false,book183:0,shoes183:0,fort183:0,bike:false,tutorial:false,lessons:[],xp:0,bank:0,day:0,rent:0,flat:false,shop:false,paid:0,stock:0,till:0,food:0,photos:0,career:0,bonus:0,active:-1,step:0,done:[],decor:[],mail:[],jobs:0,seed:0};
 for(let k in s)if(Array.isArray(s[k]))s[k]=Array.isArray(d?.[k])?d[k].slice(0,150).filter(v=>['mail','savedPlaces','recentPlaces'].includes(k)?typeof v==='string':Number.isInteger(v)&&v>=0&&v<150):[];
 else if(typeof s[k]==='boolean')s[k]=d?.[k]===true;
 else if(Number.isSafeInteger(d?.[k])&&d[k]>=0&&d[k]<1e9)s[k]=d[k];
 s.done=[...new Set(s.done)];if(s.active===-1)s.step=0;if(s.active>150||s.done.includes(s.active))s.active=-1;
 if(s.active>=0&&s.step>=contract18(s.active,s.seed).path.length)s.step=0;
 return s
}
const sim18=()=>life.sim;
function log18(t){let s=sim18();s.mail.unshift('Day '+(s.day+1)+' · '+clock17(time)+'   '+t);s.mail.length=Math.min(18,s.mail.length)}
function daily18(){
 let s=sim18(),d=Math.floor(time/1440);if(!s||d<=s.day)return;
 let days=d-s.day;s.day=d;
 s.rent+=days*(s.flat?12:35);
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
 ['⛰','Places',placesGuide],['📍','Maps',()=>map182('')],['💼','Missions',jobs18],['💬',s.inviteRead?'Messages':'Messages •',inboxPune],
 ['🏦','Bank & UPI',bank18],['🏠','Home',property18],['📷','Camera',camera18],
 ['🛵','Garage',garage18],['🍲','Food',food18],['🚇','Transport',travel182],
 ['🌤️','Weather',()=>app18(weather+' · '+clock17(time),'Pune · '+(time%1440>=1200||time%1440<360?'Night':'Daylight')+'\n'+(weather==='Rain'?'Rain on the streets · Allow extra braking distance.':'Clear skies · Good for the photo trail.'),[['Weather & light',skyMenu]])],
 ['📖','Activities',explore182],['🛺','Auto',()=>leave182(auto17)],['🚌','PMPML',()=>leave182(busGuide)],['🚇','Metro',()=>leave182(()=>showMap(true))],['🏅','Awards',levels182],['☕','Business',cafe18],['🎒','Bag',bagMenu],['💾','Backup',v16.saves]];
 app18('पुणे   /   '+clock17(time),'Day '+(s.day+1)+'    ·    ₹'+money+' wallet    ·    ₹'+s.bank+' saved\n'+(j?j.name+' → '+goal18().name:s.done.includes(0)?s.done.length+' / 150 complete   ·   '+rank18():'Continue story · First keys'),apps.map(a=>a.slice(1)),null);
 $('workDialog').classList.add('grid18');[...$('workActions').children].forEach((b,i)=>{let icon=document.createElement('span');icon.textContent=apps[i][0];b.prepend(icon)})
}
function pay18(cost,fn,bank=false){
 let s=sim18();if((bank?s.bank:money)<cost)return toast(bank?'Deposit cash into savings first':'Insufficient wallet funds');
 if(bank)s.bank-=cost;else money-=cost;fn()
}
function bank18(){
 let s=sim18();
 app18('Pune Bank','Wallet ₹'+money+'    /    Savings ₹'+s.bank+'\n'+(s.flat?'Maintenance':'Rent')+' outstanding ₹'+s.rent+' · Simulated payments',[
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
 ...owned.map(i=>{let v=parked[i];return [(v.electric?'Electric ':'')+(v.variant||v.type)+' · '+(v===vehicle?'Driving':'Locate')+' · '+Math.round(100*(1-(v.damage||0)))+'% condition',()=>{if(street18()&&v!==vehicle)setPoint({...v,kind:'vehicle',name:'My '+(v.variant||v.type),action:'Enter vehicle'})}]}),
 ['Nearest showroom',()=>street18()&&setPoint(closest17(bays))],...(vehicle?[['Parking & service',vehicle17]]:[])])
}
function camera18(){
 let src=window.v14?.renderer.domElement;render(.001);if(!src||src.style.display==='none')src=canvas;
 const a=document.createElement('a');a.download='Pune-'+Date.now()+'.jpg';a.href=src.toDataURL('image/jpeg',.93);a.click();sim18().photos++;toast('Photo captured')
}
function awards18(){
 let s=sim18();app18('My record',s.done.length+'/150 missions · '+s.jobs+' extra shifts\n'+rank18()+' · '+s.career+' career shifts · '+rep+' reputation',[
 ['First payslip',s.career],['Shutterbug · 5 photos',s.photos>=5],['Homeowner',s.flat],['Entrepreneur',s.shop],['Motorist',life.city.garage.length],['Pune expert',s.done.length===150]].map(([n,v])=>[(v?'★  ':'○  ')+n,jobs18]))
}
