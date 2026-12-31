// Body coordinates are in metres. Local forward is -Z, so the same anatomical rig
// works on a station bench, in traffic and in the open street.
let portraitsReady=false;
const wardrobe=['135675','953846','c26b31','146b61','d49049','327b90','6a477e','658656','c4c0a9','72402f','d19939','3b4876'];
const skins=['b97752','cc8962','996348','b6784f','ae704d','91553b','a56846','b9704f','945a41'];
const faceOrder=[0,1,2,3,4,5,6,7,8,1,4,3];
const hairTones=['211b19','201a19','252123','25191a','141417','191516','594d43','342622','1d191b'];
const segments=[];
function circlePoints(n){
 return segments[n]||(segments[n]=Array.from({length:n},(_,i)=>[Math.cos(i*2*Math.PI/n),Math.sin(i*2*Math.PI/n)]))
}
function identity(c){return (parseInt(c,16)^(parseInt(c,16)>>>9))%12}
function actor(x,z,a,scale,quality,up=0,twist=0,sway=0,gaze=0){
 const cs=Math.cos(a)*scale,sn=Math.sin(a)*scale;
 // Counter-rotate hips, shoulders and neck along the spine.
 const P=(u,y,v)=>{
  if(twist||sway||gaze){
   let h=Math.min(1,Math.max(0,(y-.62)*1.36)),r=twist*(h-.29)+gaze*Math.min(1,Math.max(0,(y-1.425)*10));
   let dx=u+v*r-u*r*r*.5;v-=u*r+v*r*r*.5;u=dx+sway*Math.min(1,y*1.21)
  }
  return [x+u*cs+v*sn,y*scale+up,z-u*sn+v*cs]
 };
 const n=[5,7,cap>1500?14:10][quality];
 function curved(A,B,C,D,c,g,h){
  let l=shade(c,g),r=shade(c,h);
  batch.room(36);batch.vert(A,l);batch.vert(B,r);batch.vert(C,r);batch.vert(A,l);batch.vert(C,r);batch.vert(D,l)
 }
 // Sweep a sequence of changing elliptical sections, with softer shading on rounded surfaces.
 function form(c,levels,sides=n){
  const base=typeof c==='string'?color(c):c;
  let previous;
  for(let j=0;j<levels.length;j++){
   const [y,x,z,w,d]=levels[j],pts=[];
   for(let i=0;i<sides;i++){
    const q=circlePoints(sides)[i];
    pts.push(P(x+w*q[0],y,z+d*q[1]))
   }
   if(j){
    const slope=Math.min(.19,Math.max(-.18,(levels[j-1][3]-w)*2.5));
    for(let i=0;i<sides;i++){
     let k=(i+1)%sides,f=.876+.202*Math.cos((i+.5)*2*Math.PI/sides-a+1.92)+slope;
     if(quality===2)curved(previous[i],previous[k],pts[k],pts[i],base,.883+.182*Math.cos(i*2*Math.PI/sides-a+1.92)+slope*.72,.883+.182*Math.cos(k*2*Math.PI/sides-a+1.92)+slope*.72);
     else quad(previous[i],previous[k],pts[k],pts[i],shade(base,f))
    }
    if(j===levels.length-1)for(let i=1;i<sides-1;i++)tri(pts[0],pts[i],pts[i+1],shade(base,1.06))
   }
   previous=pts
  }
 }
 function oval(c,x,y,z,w,h,d,sides=n){
  let levels=[];for(const f of (quality>0?[-.995,-.67,0,.67,.995]:[-.95,0,.95])){
   let r=Math.sqrt(1-f*f);levels.push([y+h*f,x,z,w*r,d*r])
  }
  form(c,levels,sides)
 }
 function limb(c,A,B,r,s,depth=1,sides=n){
  let dir=norm(B.map((u,i)=>u-A[i]));
  let first=norm(cross(dir,Math.abs(dir[0])>.88?[0,0,1]:[1,0,0])),second=cross(dir,first);
  let ring=(p,r)=>Array.from({length:sides},(_,i)=>{
   let q=circlePoints(sides)[i],k=q[0]*r*depth,l=q[1]*r;
   return P(p[0]+k*first[0]+l*second[0],p[1]+k*first[1]+l*second[1],p[2]+k*first[2]+l*second[2])
  });
  let ends=[ring(A,r),ring(B,s)],base=typeof c==='string'?color(c):c;
  for(let i=0;i<sides;i++){
   let j=(i+1)%sides;if(quality===2)curved(ends[0][i],ends[0][j],ends[1][j],ends[1][i],base,.89+.175*Math.cos(i*2*Math.PI/sides+a),.89+.175*Math.cos(j*2*Math.PI/sides+a));else quad(ends[0][i],ends[0][j],ends[1][j],ends[1][i],shade(base,.88+.205*Math.cos((i+.5)*2*Math.PI/sides+a)))
  }
  for(let i=1;i<sides-1;i++)tri(ends[1][0],ends[1][i],ends[1][i+1],base)
 }
 return {form,oval,limb,P,n,quality}
}
function head(r,id,bottom,v=0,style='',trim=false,hero=false){
 const custom=hero&&life.sim?citizenLife():null;
 const {form,oval,limb,P,quality}=r,f=id%9,skin=custom&&customSkin(custom)||skins[f],hair=custom&&customHair(custom)||hairTones[f],woman=f%2;
 const y=bottom;
 form(skin,[[y-.112,0,v+.036,.072,.071],[y+.053,0,v+.012,.059,.062]],7);
 if(quality===0){oval(skin,0,y+.115,v,.101,.139,.112);if(style==='helmet')oval('253244',0,y+.206,v+.013,.136,.12,.153);else oval(hair,0,y+.216,v+.019,.11,.075,.116);return}
 // Height, half width, depth, centre, nose projection.
 const profile=[[0,.042,.051,-.045,0],[.027,.068,.075,-.025,0],[.07,.087,.09,-.014,.005],[.095,.093,.097,-.01,.023],[.129,.096,.101,-.002,.009],[.157,.096,.103,.002,0],[.199,.098,.104,.007,0],[.239,.084,.087,.015,0],[.26,.048,.048,.014,0]];
 form(skin,profile.map(([h,w,d,k])=>[h+y,0,v+k,w,d]),quality>1?12:8);
 if(portraitsReady){
  let prev;
  const steps=quality>1?12:6;
  for(let j=0;j<profile.length-1;j++){
   let [h,w,d,k,nose]=profile[j],band=[],us=[];
   for(let i=0;i<=steps;i++){
    const t=(i/steps-.5)*3.03,st=Math.sin(t),ct=Math.cos(t);
    band.push(P(-(w+.002)*st,y+h,v+k-(d+.005)*ct-nose*Math.pow(ct,36)));
    us.push((f%3+.5+.399*st)/3)
   }
   if(prev)for(let i=0;i<steps;i++){
    let top=(Math.floor(f/3)+.981-h*3.93)/3;
    surface(prev[i],prev[i+1],band[i+1],band[i],8,1.02-.19*Math.abs((2*i+1)/steps-1),us[i],top,us[i+1]-us[i],(h-profile[j-1][0])*3.93/3)
   }
   prev=band
  }
 }else if(quality>1){
  for(let side of [-1,1])oval('30241e',side*.038,y+.142,v-.098,.015,.006,.006,5);
  oval(skin,0,y+.103,v-.108,.015,.027,.02,6);oval('7c4235',0,y+.054,v-.105,.027,.005,.006,5)
 }
 for(let s of [-1,1]){
  oval(skin,s*.094,y+.113,v+.014,.015,.033,.018,6);
  if(woman)oval('ecc271',s*.099,y+.076,v+.011,.009,.017,.009,5)
 }
 if(custom&&style!=='helmet'){
  if(custom.shades){
   for(let s of [-1,1]){oval('192d37',s*.047,y+.144,v-.105,.049,.033,.015,8);limb('373133',[s*.086,y+.15,v-.101],[s*.109,y+.144,v+.017],.008,.006)}
   limb('bd9555',[-.02,y+.147,v-.105],[.02,y+.147,v-.105],.008,.008)
  }
  if(custom.beard)oval(hair,0,y+.018,v-.051,.078,custom.beard===2?.067:.034,.058,9);
  if(custom.cut===2)for(let k=0;k<9;k++)oval(hair,.08*Math.cos(k*.7),y+.258,v+.076*Math.sin(k*.7),.055,.049,.054,7);
  if(custom.cut===3)oval(hair,0,y+.17,v+.145,.093,.098,.094,9);
  if(!style&&custom.hat){let col=['','1e394b','da8524','387452'][custom.hat];oval(col,0,y+.242,v,.144,.105,.144,11);oval(col,0,y+.207,v-.117,.143,.015,.113,9)}
 }
 if(trim&&!style){
  form(hair,[[y+.124,0,v+.051,.095,.061],[y+.191,0,v+.011,.104,.1],[y+.245,0,v,.09,.094],[y+.261,0,v,.051,.047]],12);
  for(let i=-3;i<=3;i++)oval(hair,i*.019,y+.243,v-.035+.005*i,.024,.025,.06,7);
  return
 }
 form(hair,[[y+.049,0,v+.078,.066,.043],[y+.112,0,v+.067,.096,.062],[y+.197,0,v+.036,.108,.094],[y+.25,0,v+.013,.09,.09]],12);
 form(hair,[[y+.165,0,v+.05,.1,.076],[y+.218,0,v+.012,.104,.109],[y+.246,0,v+.006,.099,.105],[y+.269,0,v+.011,.077,.08],[y+.281,0,v+.011,.028,.034]],12);
 if(quality===2&&style!=='helmet'){
  for(let side of [-1,1])limb(hair,[side*.089,y+.203,v-.032],[side*.094,y+.122,v-.023],.018,.008,.82,6);

 }
 if(woman&&style&&style!=='helmet')oval(hair,0,y+.085,v+.14,.082,.079,.07);
 if(style==='helmet'){
  oval('1a2934',0,y+.205,v+.01,.139,.127,.151,12);
  form('536776',[[y+.15,0,v,.138,.154],[y+.17,0,v,.14,.156]],12)
 }else if(style){
  let col=style==='police'?'e9e4cf':'ffaf21';
  oval(col,0,y+.239,v,.119,.084,.138,12);
  oval(style==='police'?'242936':col,0,y+.22,v-.079,.13,.014,.127,12);
  if(style==='police')oval('b79250',0,y+.265,v-.135,.021,.021,.01)
 }else if(woman){
  if(f===1){
   let wave=Math.sin(life.clock*5)*.011;
   oval(hair,0,y+.152,v+.123,.065,.061,.069);
   form(hair,[[y-.184,wave,v+.19,.032,.022],[y-.083,wave,v+.196,.061,.048],[y+.071,0,v+.166,.065,.058],[y+.16,0,v+.137,.047,.045]],9);
   oval('875034',0,y+.143,v+.164,.056,.023,.045,8)
  }else if(f===7)oval(hair,0,y+.072,v+.149,.083,.07,.072);
  else form(hair,[[y-.187,0,v+.15,.061,.027],[y-.03,0,v+.136,.108,.039],[y+.143,0,v+.076,.106,.061]],10)
 }else{
  if(f!==6){
   oval(hair,-.023,y+.248,v-.02,.084,.05,.088,9);
   if(quality===2){
    for(let i=-3;i<=3;i++){
     oval(shade(color(hair),1+.16*(i%2)),i*.024,y+.242+.015*Math.cos(i),v+.032+i*.006,.041,.041,.073,7)
    }
   }
   if(quality===2)for(let i=-2;i<=2;i++)oval(hair,i*.034,y+.243-i*.004,v-.051+.002*i*i,.037,.034,.042,7)
  }
 }
}
function outfit(c,hero,id){
 let club=room?.kind==='club',style=hero&&!room?.treatment&&role!=='citizen'&&!club?role:'',f=hero?(avatar==='female'?1:0):faceOrder[id%12];
 let shirt=style==='police'?'eee9de':style==='municipal'?'fa932f':hero?(f?'9f3858':'19506a'):wardrobe[id%12];
 let pants=style==='police'?'816044':hero?'304057':['303547','34323c','45403a','e3c895'][id%4];
 if(club){shirt=['171a28','f3e8db','b22f75','254e74','6d47a1','f4bb8c','374e3f','d3c6f4','41495b','bb475f','2e2f32','d19c34'][hero?0:id%12];pants=['292d37','171923','313141','d7d3ce'][id%4]}
 if(hero&&!style&&life.city?.shirt)shirt=life.city.shirt;
 let skin=skins[f];
 if(hero&&life.sim){const c=citizenLife();skin=customSkin(c)||skin;if(!style)pants=fabricPants[c.pants]||pants}
 return {style,shirt,pants,f,skin,club}
}
function upperBody(r,root,v,look,id,hero,tilt){
 const {form,oval,limb,quality}=r,{shirt,style,f,skin}=look;
 let w=f%2?.164:f===2?.209:.19;
 let s=root,h=s+.545,front=v-tilt;
 form(shirt,[[s,0,v,.167,.114],[s+.072,0,v,.164,.117],[s+.157,0,v-.007,f%2?.141:.156,.107],[s+.359,0,front,w,.127],[s+.453,0,front,w+.016,.121],[s+.51,0,front,w-.016,.093],[h+.024,0,front,.091,.075]]);
 if(quality===2){
  const trim=shade(color(shirt),.78),light=shade(color(shirt),1.17);
  // Shoulder seams, folded collar, tailored hem and breast pocket.
  form(trim,[[s+.012,0,v,.168,.116],[s+.024,0,v,.169,.116]]);
  for(let side of [-1,1]){
   limb(light,[side*.085,h+.005,front],[side*(w+.008),s+.473,front+.027],.009,.005,1,5);
   if(!(f%2)||style)limb(trim,[side*.074,h+.018,front-.044],[side*.046,s+.447,front-.117],.032,.012,.57,6)
  }
  if(style||(!(f%2)&&!look.club)){
   for(let j=0;j<4;j++)oval('ded9c5',0,s+.175+j*.078,v-.116-(tilt+.011)*(.25+.25*j),.005,.005,.004,5);
   limb(trim,[.053,s+.38,front-.123],[.143,s+.38,front-.091],.009,.008,1,5);
   if(style)oval('f4c465',-.102,s+.39,front-.118,.019,.025,.009,6)
  }
 }
 if(hero&&!look.club&&!style&&!soft){
  // Curved panels for the back yoke and cuffs. Embroidered rising sun.
  let P=r.P;
  for(let side of [-1,1]){
   limb('cedad4',[0,s+.407,front+.132],[side*.157,s+.39,front+.085],.006,.006,.85,5);
   limb('ee964c',[side*.107,h-.016,front+.064],[side*.181,s+.48,front+.059],.011,.007,1,5);
   limb('142c37',[side*.15,s+.124,v+.053],[side*.145,s+.362,front+.09],.009,.008,.9,5)
  }
  let star=(i,t)=>P(Math.cos(i)*t,s+.294+Math.sin(i)*t,front+.136+tilt*.21);
  for(let i=0;i<18;i++){
   let a=2*Math.PI*i/18;
   tri(star(a,.047),star(a+.348,.047),star(a+.174,.078),color('e89a4c'));
   tri(star(a,.041),star(a+.35,.041),star(a,0),color('ffcb6a'))
  }
  form(shade(color(shirt),1.18),[[s+.057,0,v,.168,.122],[s+.086,0,v,.169,.123],[s+.099,0,v,.166,.118]]);
  form('132a35',[[h+.014,0,front,.112,.088],[h+.054,0,front,.091,.079]])
 }
 if(look.club){
  if(f%2){form(shirt,[[s-.30,0,v,.19,.135],[s+.01,0,v,.173,.12],[s+.26,0,front,.15,.106]]);if(quality){oval('e9d4a8',0,h-.01,front-.084,.067,.014,.018);for(let side of [-1,1])oval('e8bb68',side*.081,h+.14,front,.013,.026,.013)}}
  else if(quality){let trim=shade(color(shirt),1.38);for(let side of [-1,1])limb(trim,[side*.09,h,front-.07],[side*.025,s+.27,front-.124],.023,.013,1,5)}
 }
 if(quality){
  let trim=shade(color(shirt),.73);
  form(trim,[[h-.002,0,front,.111,.084],[h+.048,0,front,.083,.075]]);
  if(style){
   form('312c29',[[s+.023,0,v,.171,.121],[s+.067,0,v,.168,.123]]);
   for(const dy of [.22,.339])form(style==='municipal'?'ffefaa':'8ba6ac',[[s+dy,0,front,.2,.128],[s+dy+.03,0,front,.201,.128]])
  }else if(f%2&&!look.club){
   const trim=f===1?'daab74':f===5?'e2a29b':'f4cd97';
   for(let ss of [-1,1])limb(trim,[ss*.115,h-.012,front-.067],[ss*.068,s+.32,front-.137],.034,.029,.74,6);
   for(let side of [-1,1])limb(trim,[side*.068,s+.32,front-.137],[0,s+.291,front-.141],.03,.023,.63,6);
   limb(trim,[.122,h-.01,front+.061],[.081,s+.295,front+.13],.046,.054,.63,7);
   limb(trim,[.081,s+.295,front+.13],[.052,s-.195,v+.179],.055,.069,.55,7)
  }else{
   limb(trim,[0,s+.112,v-.109],[0,h-.02,front-.124],.009,.009,1,4)
  }
  if(hero&&!style&&!room&&life.carryBag){
   for(let side of [-1,1]){
    limb('352b24',[side*.123,h,front+.024],[side*.131,s+.123,v-.085],.029,.021);
    limb('342c28',[side*.123,h,front+.024],[side*.11,s+.25,v+.172],.032,.03)
   }
   form('633d2d',[[s+.015,0,v+.157,.122,.055],[s+.071,0,v+.164,.154,.089],[s+.367,0,v+.149,.149,.086],[s+.46,0,v+.135,.106,.058]],12);
   form('9e5831',[[s+.085,0,v+.229,.109,.032],[s+.207,0,v+.228,.111,.039]],10);
   limb('deb976',[-.102,s+.198,v+.256],[.102,s+.198,v+.256],.007,.007);
   oval('d7a05a',0,s+.325,v+.236,.024,.026,.006)
  }
 }
 head(r,f,h+.084,front-.027,room?.treatment&&hero?'':style,hero&&life.cut,hero);
 return {shoulder:s+.458,w,front}
}
function person(x,z,a,c,stride,hero=false,id=identity(c),pose=null){
 if(hero&&!metro)pose=poseForPlayer();
 const praying=room?.heritage&&!room.fort;
 if(praying&&!stride&&z<3&&(!hero||z< -4.75&&Math.cos(a)>.7))pose={namaste:true};
 if(!room&&!metro&&duel)pose=fightPose(hero,x,z)||pose;
 const seated=pose?.chair||hero&&(life.sitting||room?.atDesk||room?.table||room?.belt)&&!metro,dancing=pose?.dance,beat=(room?.beatTime??life.clock)*4*Math.PI+id*.13;
 if(dancing){a+=(.16+.035*(id%5))*Math.sin(beat*.5+id);x+=.096*Math.sin(beat*.5+id)}
 let d=metro?Math.abs(z-metro.walk.z):Math.hypot(player.x-x,player.z-z);
 let quality=hero||d<(cap>1500?10:cap<850?3.7:5.4)?2:d<(cap>1500?22:cap<850?9:14)?1:0;
 let look=outfit(c,hero,id),{f,style,shirt,skin,pants}=look;
 let scale=hero?1:(f%2?.91:.96)+.018*(id%5);
 let walk=hero?strideBlend:(stride?1:0),phaseStep=hero?walkPhase:stride*3.9+id;
 const run=hero&&Math.abs((metro?metro.walk:player).speed)>5&&walk>0;
 const move=walk*Math.sin(phaseStep),crossing=walk*Math.cos(phaseStep),breath=Math.sin(life.clock*2.5+id*1.6);
 const twist=dancing?.22*Math.sin(beat):move*(run?.24:.155)+.014*breath;
 const gaze=(hero?.043:.147)*Math.sin(life.clock*.97+id*5)*(1-walk)-twist*.45;
 const floor=room?.kind==='club' ? .032 : (room||metro) ? .017 : .068;
 let r=actor(x,z,a,scale,quality,floor+(hero&&!metro?life.height:0),twist,.023*crossing,gaze),{limb,oval,form}=r;
 const bounce=(run?.076:.041)*crossing*crossing+.005*breath;
 let base=seated?.65:.905-.027*walk+bounce-(dancing?.083*(.5+.5*Math.cos(beat)):0),tilt=pose?.boxing?(pose.kick?-.15:.19)*pose.swing-.56*pose.hit:pose?.bite?.04+.034*Math.sin(pose.bite*2*Math.PI):run?.119:.021+walk*.035;
 if(!soft&&!metro&&!room)contactShadow(x,z,a,.52,.46,.57);else if(!metro){
  const shadeCol=color(room?'796f66':'564e4a'),center=[x,floor,z];
  let pts=circlePoints(quality?12:6);
  for(let i=0;i<pts.length;i++){
   const q=pts[i],u=pts[(i+1)%pts.length];
   tri(center,[x+.27*q[0]+.09*q[1],floor,z+.18*q[1]],[x+.27*u[0]+.09*u[1],floor,z+.18*u[1]],shadeCol)
  }
 }
 if(!hero&&!room&&!metro&&d>20&&!pose?.boxing){
  form(shirt,[[.81,0,0,.15,.12],[1.38,0,0,.21,.13],[1.49,0,0,.09,.09]],5);
  oval(skin,0,1.59,0,.11,.15,.12,5);oval(hairTones[f],0,1.69,.015,.12,.085,.13,5);
  for(const s of [-1,1]){
   limb(pants,[s*.087,.86,0],[s*.11,.04,s*move*.27],.094,.068,1,4);
   limb(shirt,[s*.18,1.37,0],[s*.24,.83,-s*move*.22],.067,.045,1,4)
  }
  return
 }
 if(hero&&!seated&&life.landing>0&&!life.height){
  const bend=Math.sin(Math.PI*life.landing/.24);
  base-=.094*bend;tilt+=.082*bend
 }
 let {shoulder,w,front}=upperBody(r,base,0,look,id,hero,tilt);
 if(hero&&role==='citizen'&&roundData()?.badge&&!look.club&&!room?.heritage){
  const fabric=roundData().partner?'19877a':'c64629',neck=base+.536;
  form(fabric,[[neck-.032,0,front,.129,.119],[neck+.026,0,front,.117,.105]]);
  for(let side of [-1,1]){
   limb(fabric,[.077*side,neck,front+.068],[.116*side,neck-.14,front+.145],.041,.044);
   limb('ffcb67',[.116*side,neck-.14,front+.145],[.12*side,neck-.16,front+.146],.044,.045)
  }
 }
 form(pants,[[base-.104,0,.016,.154,.101],[base-.036,0,.019,.176,.121],[base+.032,0,0,.167,.113]]);
 if(quality===2&&!seated){
  form('322926',[[base-.013,0,.007,.17,.123],[base+.014,0,.007,.169,.119]]);
  for(let s of [-1,1])limb(shade(color(pants),1.29),[s*.038,base-.045,.141],[s*.124,base-.046,.104],.007,.007,1,5)
 }
 for(let s of [-1,1]){
  const sw=s*move,k=sw*(run?.405:.295),lift=Math.max(0,s*crossing)*(run?.295:.122);
  let ankle=[s*(.098+.038*(1-walk)),.098+lift,-k+lift*.61+.046*s*(1-walk)],hip=[s*.092,base-.019,.01];
  // Bend the knee forward as the heel is picked up.
  const reach=Math.hypot(hip[1]-ankle[1],hip[2]-ankle[2]),flex=Math.sqrt(Math.max(.00024,.395*.395-reach*reach*.25));
  let knee=[s*.099,(hip[1]+ankle[1])*.5+(hip[2]-ankle[2])*flex/reach,(ankle[2]+hip[2])*.5-(hip[1]-ankle[1])*flex/reach];
  if(pose?.boxing&&pose.kick&&s===1){
   knee[1]+=.51*pose.swing;knee[2]-=.405*pose.swing;ankle[1]+=.83*pose.swing;ankle[2]-=.96*pose.swing
  }
  if(seated){knee=[s*.113,.59,-.43];ankle=[s*.136,.113,-.516]}
  if(dancing){knee[2]-=.074;ankle[0]+=.064*s;ankle[1]+=.053*Math.max(0,s*Math.sin(beat))}
  if(pose?.jump){
   const tuck=Math.min(1,life.height*1.45);
   knee[2]-=(s>0?.286:.085)*tuck;knee[1]+=(s>0?.18:.025)*tuck;
   ankle[1]+=(s>0?.277:.2)*tuck;ankle[2]+=(s>0?-.13:.286)*tuck
  }
  limb(pants,hip,knee,.094,.068,1.12);
  if(quality===2){
   let calf=[ankle[0],knee[1]*.62+ankle[1]*.38,knee[2]*.62+ankle[2]*.38+.017];
   limb(pants,knee,calf,.067,.072,1.12,8);limb(pants,calf,ankle,.072,.047,1.1,8);
   limb(shade(color(pants),1.2),ankle,ankle.map((n,i)=>n+(calf[i]-n)*.107),.05,.053,1.14,7)
  }else limb(pants,knee,ankle,.074,.052,1.1);
  if(quality)oval(pants,...knee,.071,.078,.077,7);
  const shoe=style?'241e1d':hero&&fabricShoes[citizenLife().shoe]?fabricShoes[citizenLife().shoe]:f%2?'dbd5c8':hero?'234052':'392f2b',ax=ankle[0],ay=ankle[1],az=ankle[2];
  if(praying||hero&&room?.scene183==='temple'&&sim18().shoes183){
   oval(skin,ax,ay-.045,az-.043,.051,.05,.114,7);
   oval(skin,ax,ay-.067,az-.126,.058,.027,.058,7)
  }else{
  oval(shoe,ax,ay-.026,az-.046,.064,.059,.132,7);
  if(quality){
   oval(style?'1c1916':'eee4d3',ax,ay-.077,az-.049,.067,.018,.138,8);
   if(quality===2)for(let j=0;j<3;j++)limb(style?'191717':'adada4',[ax-.029,ay+.022-j*.006,az-.066-j*.02],[ax+.029,ay+.022-j*.006,az-.066-j*.02],.004,.004,1,4)
  }
  }
  if(pose?.namaste){
   let elbow=[s*.244,shoulder-.235,front-.13],hand=[s*.028,shoulder-.061,front-.23];
   limb(shirt,[s*w,shoulder,front],elbow,.068,.049);
   limb(skin,elbow,hand,.05,.034);oval(skin,hand[0],hand[1]+.069,hand[2],.028,.094,.049,7);
   continue
  }
  if(pose)continue;
  let cap=[s*w,shoulder,front],elbow=[s*(w+.064),shoulder-(run?.223:.281),front+.045+k*.52],wrist=[s*(w+.057),shoulder-(run?.268:.515)+Math.abs(k)*.144-k*(run?.51:.135),front-(run?.203:.052)+k*.92];
  if(hero&&s<0&&citizenLife().watch)oval('e8b540',wrist[0],wrist[1]+.034,wrist[2],.055,.026,.054,7);
  const sleeve=look.club&&f%2?skin:shirt;
  if(quality)oval(sleeve,...cap,.073,.068,.08,8);
  limb(sleeve,cap,elbow,.072,.053);
  limb(skin,elbow,wrist,.054,.033);
  if(quality===2){
   const toward=(u)=>elbow.map((n,i)=>n+(wrist[i]-n)*u);
   oval(skin,...elbow,.053,.056,.053,7);
   limb(shade(color(sleeve),.83),toward(-.1),toward(.015),.058,.055,1,7);
   if(hero&&!style&&!look.club){
    limb('ecb579',toward(-.124),toward(-.066),.061,.061,1,9);
    limb('ddd3bb',toward(-.066),toward(.005),.062,.062,1,9)
   }
   if(s<0)limb(f%2?'cd9e62':'252525',toward(.82),toward(.93),.043,.041,1,8);
   oval(skin,wrist[0]-.026*s,wrist[1]-.038,wrist[2]-.037,.016,.035,.015,6)
  }
  oval(skin,wrist[0],wrist[1]-(run?.022:.053),wrist[2]-(run?.037:.012),.036,run?.046:.07,.045,7)
 }
 if(pose?.boxing)guardArms(r,look,pose,base,w,shoulder,front);else if(pose&&!pose.namaste&&!pose.barber)poseArms(r,look,pose,base,w,shoulder,front,id);
 if(f%2&&!style&&!look.club&&!seated){
  let hem=.163+Math.abs(move)*.114;
  form(shirt,[[base-.245,0,0,.204,hem],[base-.13,0,0,.191,.15+Math.abs(move)*.047],[base+.065,0,0,.167,.117]]);
  if(quality)form('d3a570',[[base-.248,0,0,.205,hem+.001],[base-.236,0,0,.205,hem+.001]])
 }
}
function human(x,z,a,c,stride=0,id=identity(c)){
 let hero=metro?x===metro.walk.x&&z===metro.walk.z:x===player.x&&z===player.z;
 person(x,z,a,c,stride,hero,id)
}
function passenger(side,z,c,skin,main=false){
 let id=identity(c),look=outfit(c,main,id),r=actor(side*1.59,z,side*Math.PI/2,1,Math.abs(z)<6?2:1),{limb,oval}=r;
 const {w,shoulder,front}=upperBody(r,.651,0,look,id,false,.055);
 for(let s of [-1,1]){
  let hip=[.096*s,.661,0],knee=[.122*s,.589,-.435],heel=[.132*s,.105,-.489];
  limb(look.pants,hip,knee,.109,.084);oval(look.pants,...knee,.085,.091,.083);limb(look.pants,knee,heel,.082,.052);
  oval(main?'dad8cb':'28212a',s*.131,.066,-.541,.078,.063,.149);
  let cap=[s*w,shoulder,front],elbow=[s*.246,.828,-.119],hand=[s*(main?.056:.157),.777,-.396];
  oval(look.shirt,...cap,.075,.081,.086);
  limb(look.shirt,cap,elbow,.077,.053);limb(look.skin,elbow,hand,.051,.032);oval(look.skin,...hand,.046,.032,.074)
 }
 if(main){let B=model(side*1.59,z,side*Math.PI/2).B;B(0,.79,-.39,.119,.024,.184,'1a2129');B(0,.815,-.39,.106,.007,.166,'598598')}
}
function seatedDriver(v,bike){
 const hero=v===vehicle,id=identity(v.rider||'ad815a'),look=outfit('',hero,id),{skin,shirt,pants}=look;
 const r=actor(v.x,v.z,v.a,1,dist(v,player)<11?1:0),{limb,oval,form}=r;
 let root=bike?.946:1.013,v0=bike?.21:-.36;
 form(shirt,[[root,0,v0,.178,.129],[root+.43,0,v0-.149,.224,.124],[root+.513,0,v0-.164,.12,.09]]);
 head(r,look.f,root+.58,v0-.196,bike&&!v.bare?'helmet':'',false,hero);
 for(let s of [-1,1]){
  let cap=[s*.201,root+.411,v0-.134],elbow=[s*.273,root+.247,v0-.35],hand=[s*.307,root+.274,v0-.74];
  limb(shirt,cap,elbow,.077,.063);limb(skin,elbow,hand,.054,.037);oval(skin,...hand,.048,.049,.054);
  if(bike){
   limb(pants,[s*.137,root,v0],[s*.301,.797,-.15],.115,.082);
   limb(pants,[s*.301,.804,-.15],[s*.262,.474,-.265],.086,.057);
   oval('2c2527',s*.268,.44,-.301,.074,.062,.127)
  }
 }
}
let walkPhase=0,strideBlend=0;
