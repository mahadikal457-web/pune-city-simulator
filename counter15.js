function snack15(r,k,x,y,z,s){
 const {P,oval,limb,form}=r;
 if(k==='pizza'||k==='sandwich'){
  const pizza=k==='pizza',w=s*(pizza?.107:.13),l=s*(pizza?.155:.101);
  const pt=(a,b,h)=>P(x+a*w,y+h*s+b*.038*s,z+b*l);
  function layer(h,t,c){
   let pts=pizza?[[-1,-.78],[0,1],[1,-.78]]:[[-1,-1],[-1,1],[1,1],[1,-1]];
   for(let i=0;i<pts.length;i++){
    let a=pts[i],b=pts[(i+1)%pts.length];
    quad(pt(...a,h),pt(...b,h),pt(...b,h+t),pt(...a,h+t),shade(color(c),.78));
    tri(pt(0,0,h+t),pt(...a,h+t),pt(...b,h+t),color(c));
    tri(pt(0,0,h),pt(...b,h),pt(...a,h),color(c))
   }
  }
  if(pizza){
   layer(-.018,.018,'c66a25');layer(0,.007,'c43e16');layer(.007,.01,'ffca47');
   limb('dc842f',[-w+x,y-.017*s,z-l*.78],[w+x,y-.017*s,z-l*.78],.022*s,.022*s);
   for(let [a,b,c] of [[-.48,-.43,'d53618'],[.39,-.45,'bf3517'],[0,.35,'e03a1b'],[0,-.32,'449c37'],[.3,.03,'42832c'],[-.26,.02,'578d30']])oval(c,x+a*w,y+(.02+b*.038)*s,z+b*l,.018*s,.006*s,.018*s)
  }else{
   for(let [h,t,c] of [[-.05,.03,'edaf59'],[-.02,.014,'629b29'],[-.006,.015,'c5391b'],[.009,.012,'ffbd31'],[.021,.029,'ffcf7f']])layer(h,t,c);
   for(let a of [-.6,-.2,.2,.6])limb('975021',[x+w*(a-.2),y+.015*s,z-l],[x+w*(a+.2),y+.09*s,z+l],.005*s,.005*s)
  }
 }else if(k==='vada'){
  for(let h of [-.052,.052])form('efba72',[[y+h*s-.025*s,x,z,.122*s,.125*s],[y+h*s+.025*s,x,z,.116*s,.115*s]],4);
  oval('ed951a',x,y,z,.111*s,.051*s,.103*s);limb('467e17',[x-.12*s,y,z-.085*s],[x+.06*s,y+.035*s,z-.1*s],.009,.006)
 }else if(k==='burger'){
  for(let [h,c,t] of [[-.035,'dd8839',.03],[-.008,'763e26',.026],[.012,'78a234',.012],[.023,'ffbf40',.01],[.045,'eda342',.038]])oval(c,x,y+h*s,z,.13*s,t*s,.11*s,12)
 }else if(isDrink(k)){
  form('eee0bd',[[y-.09,x,z,.048,.048],[y+.09,x,z,.069,.069]]);oval('935429',x,y+.092,z,.066,.008,.066)
 }else if(k==='ice'){form('df9946',[[y-.09,x,z,.01,.01],[y+.05,x,z,.06,.06]]);oval('ffacc0',x,y+.08,z,.068,.068,.068)}
 else if(k==='sweet')oval('fff0cd',x,y,z,.08,.03,.06)
 else{form('eae6d3',[[y-.08,x,z,.08,.08],[y+.03,x,z,.135,.135]]);oval('bc521a',x,y+.03,z,.13,.02,.13);for(let i=0;i<12;i++)oval(['ffbf25','8ca539','ef4734'][i%3],x+.09*Math.sin(i),y+.052,z+.09*Math.cos(i),.02,.018,.02)}
}
function counter15(){
 let name=deal.vendor,seed=Array.from(name).reduce((v,c)=>v+c.charCodeAt(0),0),accent=['9f2826','176059','86375c','194577','b6521d'][seed%5];
 const street=!room||/cart|stall|garden vada/i.test(name),club=room?.kind==='club',book=/book/i.test(name);
 box(0,0,-.35,5,.91,1.29,accent);box(0,.91,-.35,5,.085,1.36,street?'a7b5b8':'ca9762');
 if(street){
  box(0,0,-8,28,12,.3,dayState<.4?'192540':'89bfda');plane(0,-3,24,12,'515358');
  for(let i=-5;i<=5;i++){box(i*1.45,0,-6,1.42,2.7+i%3*.61,1,['976c52','746454','97845d'][Math.abs(i)%3]);box(i*1.45,.3,-5.45,1,1.6,.07,dayState<.4?'ffbd50':'344458')}
  for(let i=-9;i<=9;i++)box(i*.26,2.05,-1.6,.26,.22,2.3,i%2?accent:'fff0c6');
  for(let side of [-1,1]){box(side*1.32,0,-1.9,.058,2.12,.058,'414347');box(side*.92,1.01,-.64,.64,.13,.49,'714327')}
  for(let i=0;i<10;i++)actor(0,0,0,1,1).oval(['eb9821','bc3d22','97b73a'][i%3],.68+i%5*.12,1.17,-.52-.19*(i%2),.078,.08,.078)
 }else{
  box(0,0,-3,10,5,.25,club?'241431':accent);
  if(!book&&!club&&room.kind!=='shop'){
   for(let side of [-1,1]){
    box(side*1.56,0,-2.42,1.62,1.05,.73,'48372f');
    box(side*1.56,1.06,-2.42,1.67,.08,.8,'dbbc92');
    box(side*1.56,1.88,-2.67,1.58,.57,.42,'b4b9b6');
    box(side*1.56,1.86,-2.44,1.55,.045,.14,'ffe89b');
    for(let i=0;i<5;i++)cylinder14(side*1.12,1.14+.034*i,-2.24,.18,.2,.028,'f8edce');
    cylinder14(side*1.83,1.14,-2.33,.22,.24,.31,'979795');
    cylinder14(side*1.83,1.45,-2.33,.25,.075,.08,'e1dedb')
   }
  }else for(let j=0;j<3;j++)for(let side of [-1,1]){
   box(side*1.59,1+j*.52,-2.65,1.77,.055,.45,club?'fc4dde':'582e21');
   for(let i=0;i<7;i++)box(side*(.88+i*.23),1.06+j*.52,-2.65,book?.19:.125,.18+.06*((i+seed+j)%4),.19,['e87a36','f9dd91','387975','783f21'][(seed+j+i)%4])
  }
  box(0,1.45,-2.76,1.33,.93,.1,'172e30');
  for(let i=0;i<6;i++)box(0,1.57+i*.116,-2.69,1.08-(i%3)*.12,.019,.02,'ffe3a2');
  for(let side of [-1,1]){cylinder14(side*.69,1.91,-1.71,.19,.06,.18,'ffbb52');cylinder14(side*.69,2.09,-1.71,.013,.013,1,'241f24')}
 }
 return accent
}
