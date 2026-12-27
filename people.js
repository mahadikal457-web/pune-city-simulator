// Body coordinates are in metres. Local forward is -Z, so the same anatomical rig
// works on a station bench, in traffic and in the open street.
let portraitsReady=false;
const wardrobe=['135675','953846','c26b31','146b61','d49049','327b90','6a477e','658656','c4c0a9','72402f','d19939','3b4876'];
const skins=['b67550','b97954','905636','be8058'];
function identity(c){return (parseInt(c,16)^(parseInt(c,16)>>>9))%12}
function actor(x,z,a,scale,quality,up=0){
 const cs=Math.cos(a)*scale,sn=Math.sin(a)*scale;
 const P=(u,y,v)=>[x+u*cs+v*sn,y*scale+up,z-u*sn+v*cs];
 const n=[5,7,10][quality];
 // Sweep a sequence of changing elliptical sections, with softer shading on rounded surfaces.
 function form(c,levels,sides=n){
  const base=typeof c==='string'?color(c):c;
  let previous;
  for(let j=0;j<levels.length;j++){
   const [y,x,z,w,d]=levels[j],pts=[];
   for(let i=0;i<sides;i++){
    const t=i*2*Math.PI/sides;
    pts.push(P(x+w*Math.cos(t),y,z+d*Math.sin(t)))
   }
   if(j){
    const slope=Math.min(.19,Math.max(-.18,(levels[j-1][3]-w)*2.5));
    for(let i=0;i<sides;i++){
     let k=(i+1)%sides,f=.876+.202*Math.cos((i+.5)*2*Math.PI/sides-a+1.92)+slope;
     quad(previous[i],previous[k],pts[k],pts[i],shade(base,f))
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
   let t=2*Math.PI*i/sides,k=Math.cos(t)*r*depth,l=Math.sin(t)*r;
   return P(p[0]+k*first[0]+l*second[0],p[1]+k*first[1]+l*second[1],p[2]+k*first[2]+l*second[2])
  });
  let ends=[ring(A,r),ring(B,s)],base=typeof c==='string'?color(c):c;
  for(let i=0;i<sides;i++){
   let j=(i+1)%sides;quad(ends[0][i],ends[0][j],ends[1][j],ends[1][i],shade(base,.88+.205*Math.cos((i+.5)*2*Math.PI/sides+a)))
  }
  for(let i=1;i<sides-1;i++)tri(ends[1][0],ends[1][i],ends[1][i+1],base)
 }
 return {form,oval,limb,P,n,quality}
}
function head(r,id,bottom,v=0,style=''){
 const {form,oval,limb,P,quality}=r,f=id%4,skin=skins[f],hair=['211b1a','231a1a','262322','332021'][f],woman=f%2;
 const y=bottom;
 form(skin,[[y-.112,0,v+.036,.072,.071],[y+.053,0,v+.012,.059,.062]],7);
 if(quality===0){oval(skin,0,y+.115,v,.101,.139,.112);if(style==='helmet')oval('253244',0,y+.206,v+.013,.136,.12,.153);else oval(hair,0,y+.216,v+.019,.11,.075,.116);return}
 const profile=[[0,.044,.050,-.053],[.034,.076,.078,-.021],[.089,.093,.102,-.005],[.15,.096,.105,.002],[.20,.1,.105,.009],[.249,.082,.079,.016],[.27,.029,.039,.015]];
 form(skin,profile.map(([h,w,d,k])=>[h+y,0,v+k,w,d]),12);
 if(portraitsReady){
  // Wrap the face over the brow, cheeks and jaw. Each portrait occupies a quadrant.
  let prev;
  const steps=quality>1?10:6;
  for(let j=0;j<profile.length-1;j++){
   let [h,w,d,k]=profile[j],band=[];
   for(let i=0;i<=steps;i++){
    const t=(i/steps-.5)*2.98,st=Math.sin(t),ct=Math.cos(t);
    band.push(P(-(w+.002)*st,y+h,v+k-(d+.005)*ct))
   }
   if(prev)for(let i=0;i<steps;i++){
    let from=(f%2)*.5+.054+.392*i/steps,top=(f>>1)*.5+.488-h*1.815;
    surface(prev[i],prev[i+1],band[i+1],band[i],8,1.01-.12*Math.abs(2*i/steps-1),from,top,.392/steps,(h-profile[j-1][0])*1.815)
   }
   prev=band
  }
 }
 for(let s of [-1,1]){
  oval(skin,s*.094,y+.113,v+.014,.015,.033,.018,6);
  if(woman)oval('ecc271',s*.099,y+.076,v+.011,.009,.017,.009,5)
 }
 form(hair,[[y+.049,0,v+.078,.066,.043],[y+.112,0,v+.067,.096,.062],[y+.197,0,v+.036,.108,.094],[y+.25,0,v+.013,.09,.09]],12);
 oval(hair,0,y+.22,v+.01,.109,.069,.125,12);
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
  if(f===1)oval(hair,0,y+.155,v+.151,.081,.083,.072);
  else form(hair,[[y-.187,0,v+.15,.061,.027],[y-.03,0,v+.136,.108,.039],[y+.143,0,v+.076,.106,.061]],10)
 }else{
  oval(hair,-.026,y+.252,v-.006,.087,.045,.084,9)
 }
}
function outfit(c,hero,id){
 let club=room?.kind==='club',style=hero&&role!=='citizen'&&!club?role:'',f=hero?(avatar==='female'?1:0):id%4;
 let shirt=style==='police'?'eee9de':style==='municipal'?'fa932f':hero?(f?'ac4260':'32799a'):wardrobe[id];
 let pants=style==='police'?'816044':hero?'233753':['303547','34323c','45403a','e3c895'][id%4];
 if(club){shirt=['171a28','f3e8db','b22f75','254e74','6d47a1','f4bb8c','374e3f','d3c6f4','41495b','bb475f','2e2f32','d19c34'][hero?0:id%12];pants=['292d37','171923','313141','d7d3ce'][id%4]}
 return {style,shirt,pants,f,skin:skins[f],club}
}
function upperBody(r,root,v,look,id,hero,tilt){
 const {form,oval,limb,quality}=r,{shirt,style,f,skin}=look;
 let w=f%2?.181:f===2?.215:.199;
 let s=root,h=s+.545,front=v-tilt;
 form(shirt,[[s,0,v,.16,.115],[s+.134,0,v,.157,.104],[s+.375,0,front,w,.124],[s+.49,0,front,w+.01,.102],[h+.024,0,front,.091,.075]]);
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
   const trim=['fbc47a','ed9c41','f1c47a','ffc8b7'][f];
   for(let ss of [-1,1])limb(trim,[ss*.115,h-.012,front+.04],[ss*.068,s+.32,front-.138],.045,.033,.8,6);
   limb(trim,[.109,h-.01,front+.069],[-.069,s-.12,v+.156],.061,.054,.5,6)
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
 head(r,f,h+.084,front-.027,style);
 return {shoulder:s+.458,w,front}
}
function person(x,z,a,c,stride,hero=false,id=identity(c),pose=null){
 if(hero&&!metro)pose=poseForPlayer();
 const seated=hero&&life.sitting&&!metro,dancing=pose?.dance,beat=life.clock*4*Math.PI+id*1.2;
 if(dancing){a+=.34*Math.sin(beat*.5);x+=.11*Math.sin(beat*.5)}
 let d=metro?Math.abs(z-metro.walk.z):Math.hypot(player.x-x,player.z-z);
 let quality=hero||d<(cap<850?4:6)?2:d<(cap<850?10:16)?1:0;
 let look=outfit(c,hero,id),{f,style,shirt,skin,pants}=look;
 let scale=hero?1:(f%2?.91:.96)+.018*(id%5);
 let r=actor(x,z,a,scale,quality,hero&&!metro?life.height:0),{limb,oval,form}=r;
 let walk=!!stride,phaseStep=hero?walkPhase:stride*3.72+id;
 let move=walk?Math.sin(phaseStep):0,run=hero&&Math.abs(player.speed)>5;
 let bounce=walk?.038*Math.abs(move):.004*Math.sin(performance.now()*.002+id);
 let base=seated?.65:.878+bounce-(dancing?.096*Math.abs(Math.sin(beat)):0),tilt=pose?.bite?.04+.034*Math.sin(pose.bite*2*Math.PI):run?.114:walk?.049:.014;
 if(!metro)strip(x-.11,z-.046,x+.94,z+.45,.32,.079,'36323a');
 let {shoulder,w,front}=upperBody(r,base,0,look,id,hero,tilt);
 form(pants,[[base-.105,0,.024,.171,.112],[base+.035,0,0,.167,.116]]);
 for(let s of [-1,1]){
  let sw=s*move,k=sw*(run?.414:.29),lift=walk?Math.max(0,s*Math.cos(phaseStep))*(run?.29:.154):0;
  let ankle=[s*.102,.114+lift,-k+lift*.37],knee=[s*.099,.473+bounce+lift*.23,-.037-k*.5-lift*.7],hip=[s*.093,base-.012,.01];
  if(seated){knee=[s*.113,.59,-.43];ankle=[s*.136,.113,-.516]}
  if(dancing||pose?.jump){knee[2]-=.11;ankle[0]+=.066*s;ankle[1]+=pose.jump?.19:.056*Math.max(0,s*Math.sin(beat))}
  limb(pants,hip,knee,.098,.073,1.1);
  limb(pants,knee,ankle,.075,.052,1.1);
  if(quality)oval(pants,...knee,.075,.082,.078,7);
  oval(style?'211e1c':'3c3433',ankle[0],ankle[1]-.031,ankle[2]-.05,.067,.064,.135,7);
  if(quality)oval(style?'1c1916':'e2dbc8',ankle[0],ankle[1]-.073,ankle[2]-.052,.069,.017,.136,7);
  if(pose)continue;
  let cap=[s*w,shoulder,front],elbow=[s*(w+.053),shoulder-.268,front+.046+k*.49],wrist=[s*(w+.038),shoulder-(run?.384:.51)+Math.abs(k)*.148,front-(run?.221:.067)+k*.85];
  if(quality)oval(shirt,...cap,.078,.082,.086,8);
  limb(look.club&&f%2?skin:shirt,cap,elbow,.075,.052);
  limb(skin,elbow,wrist,.054,.032);
  oval(skin,wrist[0],wrist[1]-.056,wrist[2]-.006,.035,.075,.047,7)
 }
 if(pose)poseArms(r,look,pose,base,w,shoulder,front,id);
 if(f%2&&!hero&&!look.club)form(shirt,[[base-.293,0,0,.222,.17+Math.abs(move)*.062],[base-.13,0,0,.191,.149],[base+.065,0,0,.162,.116]])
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
 head(r,look.f,root+.58,v0-.196,bike&&!v.bare?'helmet':'');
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
let walkPhase=0;
