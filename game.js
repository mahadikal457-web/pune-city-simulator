'use strict';
const $=s=>document.getElementById(s), canvas=$('game');
const realGL=canvas.getContext('webgl',{antialias:true,alpha:true,powerPreference:'high-performance'});const soft=!realGL;
const ctx2=soft?canvas.getContext('2d',{alpha:true}):null;
const gl=realGL||new Proxy({}, {get:(_,k)=>k==='getShaderParameter'?()=>true:k==='getAttribLocation'?()=>0:()=>({})});

if(soft){
 const notice=$('error');notice.hidden=false;
 notice.style.cssText='display:block;position:fixed;inset:auto 3% 28%;z-index:99;width:94%;padding:10px;background:#172e39';
 notice.onclick=()=>notice.style.display='none';setTimeout(notice.onclick,5000)
}
if(!soft)gl.getExtension("OES_standard_derivatives");
const vs=streetVS,fs=streetFS;
function shader(t,source){let s=gl.createShader(t);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vs));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);gl.useProgram(prog);
const ap=gl.getAttribLocation(prog,'p'),ac=gl.getAttribLocation(prog,'c'), uVP=gl.getUniformLocation(prog,'vp'),uEye=gl.getUniformLocation(prog,'eye'),uSky=gl.getUniformLocation(prog,'sky'),uDay=gl.getUniformLocation(prog,'daylight');
gl.enable(gl.DEPTH_TEST);gl.enableVertexAttribArray(ap);gl.enableVertexAttribArray(ac);
const sb=gl.createBuffer(),db=gl.createBuffer();
initSun();initArt();init14();
// Reuse the dynamic vertex allocation instead of allocating a large JS array and copying it every frame.
class VertexStream {
 constructor(){this.data=new Float32Array(262144);this.length=0}
 room(k){let end=this.length+k;if(end>this.data.length){let next=new Float32Array(Math.max(end,this.data.length*2));next.set(this.data);this.data=next}}
 vert(p,c){let i=this.length,d=this.data;d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2];d[i+3]=c[0];d[i+4]=c[1];d[i+5]=c[2];this.length=i+6}
 push(...values){this.room(values.length);this.data.set(values,this.length);this.length+=values.length}
 view(){return this.data.subarray(0,this.length)}
}
let vertices=new VertexStream(), dynamic=new VertexStream(), batch=vertices, solids=[];
const paletteCache=new Map();const color=h=>{let c=paletteCache.get(h);if(c)return c;let n=parseInt(h.replace('#',''),16);c=[(n>>16)/255,((n>>8)&255)/255,(n&255)/255];paletteCache.set(h,c);return c};
const shade=(c,f)=>{let code=c[0]>=6?6:c[0]>=4?4:0;return [code+(c[0]-code)*f,c[1]*f,c[2]*f]};
function tri(a,b,c,cl){batch.room(18);batch.vert(a,cl);batch.vert(b,cl);batch.vert(c,cl)}
function quad(a,b,c,d,cl){tri(a,b,c,cl);tri(a,c,d,cl)}
function box(x,y,z,w,h,d,cl,angle=0,solid=false){if(typeof cl==='string')cl=color(cl);let C=Math.cos(angle),S=Math.sin(angle);const R=(a,b,c)=>[x+a*C+c*S,y+b,z-a*S+c*C];let a=R(-w/2,0,-d/2),b=R(w/2,0,-d/2),c=R(w/2,0,d/2),d0=R(-w/2,0,d/2),e=R(-w/2,h,-d/2),f=R(w/2,h,-d/2),g=R(w/2,h,d/2),i=R(-w/2,h,d/2);quad(a,b,f,e,shade(cl,.83));quad(b,c,g,f,shade(cl,.67));quad(c,d0,i,g,shade(cl,1));quad(d0,a,e,i,shade(cl,.76));quad(e,f,g,i,shade(cl,1.08));if(solid)solids.push({x,z,w,d})}
function pyramid(x,y,z,w,h,d,cl,n=4){if(typeof cl==='string')cl=color(cl);for(let i=0;i<n;i++){let a=i*2*Math.PI/n+Math.PI/4,b=(i+1)*2*Math.PI/n+Math.PI/4;tri([x+Math.cos(a)*w/2,y,z+Math.sin(a)*d/2],[x+Math.cos(b)*w/2,y,z+Math.sin(b)*d/2],[x,y+h,z],shade(cl,.72+.28*(i%3)/2));}}
function plane(x,z,w,d,c,y=0){quad([x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2],typeof c==="string"?color(c):c)}
function tree(x,z,size=1){
 ({x,z}=vergePoint(x,z,.6));let hue=.81+Math.abs(Math.sin(x*z))*.25;
 trees.push({x,z,size:size*(1+Math.sin(z*2)*.2),hue});
 if(soft)box(x,0,z,.44*size,3.7*size,.39*size,'59392b')
}
let rng=191;function rnd(){rng=(rng*1664525+1013904223)>>>0;return rng/4294967296}
const {minX,maxX,minZ,maxZ}=GEO.bounds;
const places=[
{id:'mall',name:'Phoenix Marketcity',short:'Phoenix',x:705,z:-440,kind:'mall',district:'Viman Nagar',action:'Enter mall'},
{id:'airport',name:'Pune Airport',short:'PNQ',x:628,z:-694,kind:'airport',district:'Lohegaon',action:'Enter terminal'},
{id:'fc',name:'FC Road',short:'FC ROAD',x:-186,z:-60,kind:'shop',district:'Shivajinagar',action:'Shop at FC Road (₹60)',desc:'Street shopping',price:60},
{id:'wada',name:'Shaniwar Wada',short:'WADA',x:0,z:-26,kind:'visit',district:'Shaniwar Peth',action:'Fort tickets · ₹20',desc:'Historic fort'},
{id:'temple',name:'Dagdusheth Ganpati',short:'GANPATI',x:7,z:25,kind:'visit',district:'Budhwar Peth',action:'Enter for darshan · Free',desc:'Temple visit'},
{id:'garden',name:'Garden Vada Pav',short:'VADA PAV',x:219,z:13,kind:'food',district:'Camp',action:'Enter Garden Vada Pav',desc:'Food stop',price:25},
{id:'burger',name:'Camp Burger',short:'BURGER',x:217,z:102,kind:'food',district:'Camp',action:'Enter Camp Burger',desc:'Food stop',price:120},
{id:'fashion',name:'Fashion Street',short:'FASHION ST',x:100,z:80,kind:'shop',district:'Camp',action:'Shop at Fashion Street (₹80)',desc:'Street market',price:80},
{id:'signal',name:'Deccan Junction',short:'SIGNAL',x:-90,z:0,kind:'police',district:'Deccan',action:'Manage the traffic signal',desc:'Fictional traffic duty'},
{id:'auto',name:'Camp Auto Stand',short:'AUTO STAND',x:100,z:0,kind:'police',district:'Camp',action:'Check permits and report fictional syndicate',desc:'Fictional transport investigation'},
{id:'inspect',name:'Market Footpath',short:'INSPECT',x:0,z:80,kind:'municipal',district:'Old City',action:'Inspect and issue notice',desc:'Fictional municipal duty'},
{id:'clear',name:'Service Lane',short:'CLEAR',x:100,z:160,kind:'municipal',district:'Camp',action:'Clear authorized obstruction',desc:'Fictional municipal duty'},
{id:'mandaiMarket',name:'Mahatma Phule Mandai',short:'MANDAI MARKET',x:18,z:95,kind:'shop',district:'Mandai',action:'Browse Mandai market',desc:'Historic market',price:40},
{id:'streetFood',name:'FC Road street food',short:'FC STREET FOOD',x:-190,z:-43,kind:'food',district:'Shivajinagar',action:'Buy a snack (₹30)',desc:'Street cart',price:30},
{id:'goodluck',name:'Goodluck Chowk',short:'GOODLUCK CHOWK',x:-190,z:65,kind:'visit',district:'Deccan',action:'Visit Goodluck Chowk',desc:'Street junction'},
{id:'park',name:'Riverside Walk',short:'RIVER WALK',x:-90,z:-85,kind:'visit',district:'Deccan',action:'Take a morning walk',desc:'Recreation'}
];
for(let c of clubs)places.push({...c,kind:'club',district:'Kalyani Nagar',short:c.name,action:'Enter nightclub'});
addStationsToPlaces(places);
const get=id=>places.find(p=>p.id===id);
buildRoads();
const pal=['d3b79a','beaa86','7f9b9a','c8c3a3','b79892','d9d0ba','baae96','9da8a0'];
function building(x,z,w,d,h){
 let t=rnd()>.48?1:0;
 h=Math.max(h,8);
 dressShop(x,z,w,d,h,t);
 box(x,h,z,w+.54,.31,d+.54,'785342');
 box(x,h+.31,z,w+.15,.33,d+.13,'d19965');
 if(rnd()>.55)box(x+2,h+.5,z,2,1.35,2,'434247')
}
const special=[{x:18,z:-27,r:25},{x:17,z:25,r:15},{x:230,z:13,r:16},{x:228,z:102,r:16},{x:118,z:98,r:17},{x:-195,z:-60,r:16},{x:26,z:95,r:15}];
special.push(...clubs.map(c=>({x:c.x,z:c.z+c.side*11,r:18})));special.push({x:705,z:-466,r:49});transitStops();tramRails();special.push(...busStops.map(p=>({...p,r:2.15})));garages(special);neighbourhoods(special);roadBuildings(special);drawLots();gatewayWorld();clubStreet();placeHooks();prepWork();
buildMetroSurface();
fort();
buildTemple14();
function food(x,z,w,d,cl){box(x,0,z,w,5,d,cl,0,true);
 cover(x,z,w,d,5,x<0?0:1,.62);
 for(let side of [-1,1]){
  wall(x+side*(w/2+.25),2.8,z,side*Math.PI/2,6.9,2.01,x<0?9:z<80?10:11);
  box(x+side*(w/2+.69),2.52,z,1.48,.22,d+.29,'a94123')
 }
 box(x,5,z,w+1,.5,d+1,'e0ceb1');box(x-w/2-.1,2.8,z,.2,1.5,d*.85,'d3a64e');box(x-w/2-.7,2.5,z,1.4,.25,d+1,'a25039');box(x-w/2-.15,.5,z,.3,1.8,d*.75,'3f5550')}
food(230,13,14,15,'bb9662');food(228,102,14,15,'a56855');food(-201,-60,12,15,'b2a18d');
for(let i=0;i<5;i++){let x=116+i*5;box(x,0,98,4,1.5,4,'9e7855');pyramid(x,3,98,7,2.5,7,['bd5e4c','e5af48','5d9386'][i%3],4);for(let a of [-1,1])box(x+a*1.8,1.4,98,.18,1.8,.18,'7a6b5b')}
// Octagonal market-inspired Mandai pavilion and market stalls.
box(26,0,95,12,5,12,'8e8171',0,true);pyramid(26,5,95,16,6,16,'ae9879',8);box(26,10,95,4.2,4.5,4.2,'c1b49a');pyramid(26,14.5,95,6,3.5,6,'947c68',8);for(let i=0;i<4;i++){box(26+Math.cos(i*Math.PI/2)*5.6,0,95+Math.sin(i*Math.PI/2)*5.6,2.2,3.6,2.2,'6c665a')}
// park and footpath obstruction.
for(let i=0;i<9;i++)tree(-76+i*2.3,-96,.8);
function barricade(x,z){box(x,0,z,4,1.5,2.5,'c59e49');for(let i=-1;i<=1;i++)box(x+i*1.25,.5,z+1.26,.48,.8,.08,'db5f3e')}
cityDetail(special);cityFixtures();createBins();openDoors();marketCounters();regionalFronts();plantTrees();if(soft)shadeStreet();
// Group the static stream by tile without expanding every vertex into an array of JS numbers.
function uploadStreet(stream){
 const tileMap=new Map(),ids=new Uint32Array(stream.length/18),chunks=[];
 for(let i=0;i<stream.length;i+=18){
  let a=stream[i],b=stream[i+6],c=stream[i+12],z=stream[i+2],zz=stream[i+8],zzz=stream[i+14];
  const ix=Math.floor((a+b+c)/144),iz=Math.floor((z+zz+zzz)/144);
  const large=Math.max(Math.abs(a-b),Math.abs(a-c),Math.abs(z-zz),Math.abs(z-zzz))>100;
  const key=large?'global':ix+','+iz;
  let tile=tileMap.get(key);
  if(!tile){tile={id:chunks.length,x:ix*48+24,z:iz*48+24,global:large,count:0};chunks.push(tile);tileMap.set(key,tile)}
  if(!soft&&!large&&typeof THREE!=='undefined'){
   tile.bounds??=new THREE.Box3();
   let lo=tile.bounds.min,hi=tile.bounds.max;
   for(let k=i;k<i+18;k+=6){
    lo.x=Math.min(lo.x,stream[k]);lo.y=Math.min(lo.y,stream[k+1]);lo.z=Math.min(lo.z,stream[k+2]);
    hi.x=Math.max(hi.x,stream[k]);hi.y=Math.max(hi.y,stream[k+1]);hi.z=Math.max(hi.z,stream[k+2])
   }
  }
  tile.count+=3;ids[i/18]=tile.id
 }
 const data=new Float32Array(stream.length);
 let at=0;
 for(const tile of chunks){
  tile.first=at/6;tile.next=at;at+=tile.count*6;
  if(soft)tile.data=data.subarray(tile.next,at)
 }
 for(let i=0;i<stream.length;i+=18){
  const t=chunks[ids[i/18]];
  for(let k=0;k<18;k++)data[t.next++]=stream[i+k]
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,sb);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
 window.v14Static={data,chunks};
 return chunks
}
const staticChunks=uploadStreet(vertices.view());vertices=null;batch=dynamic;
function visibleChunks(eye,range=255){return staticChunks.filter(t=>t.global||Math.hypot(t.x-eye[0],t.z-eye[2])<range+60)}
const keys={};let playing=false,role='citizen',money=500,energy=100,rep=0,time=480,phase=0,vehicle=null,cam=0,waypoint=null,completion=new Set(),cleared=false,signalClear=false,autoClear=false,toastTimer=0, player={x:-186.5,z:-65,a:Math.PI,speed:0};
const parked=[{x:-14.63,z:-16.36,a:1.04,type:'auto',c:'161b27'},{x:-187.4,z:-61.2,a:Math.PI,type:'scooter',c:'c15f3e'},{x:-96,z:14,a:0,type:'car',c:'c3c5c1'},{x:6,z:60,a:0,type:'auto',c:'252a28'},{x:204,z:18,a:0,type:'scooter',c:'4b8da8'},{x:95,z:154,a:0,type:'jcb',c:'e0a334'},{x:216,z:100,a:0,type:'car',c:'b2604d'}];
for(let i=0;i<GEO.stations.length;i+=2){let st=GEO.stations[i],r=nearestStreet(st.entryX,st.entryZ),o=r.r.width/2+1.3,side=((st.entryX-r.px)*r.nx+(st.entryZ-r.pz)*r.nz)>0?1:-1;parked.push({x:r.px-r.dx*7+r.nx*o*side,z:r.pz-r.dz*7+r.nz*o*side,a:Math.atan2(-r.dx,-r.dz),type:i%4===0?'scooter':'car',c:['a84c42','557d99','aab9b0'][i%3]});}
for(let v of curbBikes)if(!obstacle(v.x,v.z,.51)&&!parked.some(q=>Math.hypot(q.x-v.x,q.z-v.z)<2.6))parked.push(v);
const loader181=parked.find(v=>v.type==='jcb');
parked.splice(0,parked.length,...parking181(parked));
const initialParked=parked.map(v=>({...v}));let traffic=[],people=newPedestrians();people.forEach((p,i)=>p.id=i%12);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z), clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function car(v){vehicleMotion(v);if(v.duty18==='Ambulance')return serviceBody({...v,service:'ambulance'});if(v.variant==='cycle')return serviceBody({...v,controlled:vehicle===v,service:'cycle'});if(window.auto15?.(v))return;if(v.service&&v.service!=='taxi')return serviceBody(v);let {x,z,a,type,c}=v;let W=type==='bus'?2.65:type==='scooter'?.9:type==='jcb'?2.4:type==='auto'?1.6:2.1,D=type==='bus'?9:type==='scooter'?2.4:type==='jcb'?4.4:type==='auto'?3.0:4.4;if(!metro&&!soft)contactShadow(x,z,a,W*.81,D*.69,.69);else if(!metro){let dx=Math.sin(a)*D*.37,dz=Math.cos(a)*D*.37;strip(x-dx+.14,z-dz+.2,x+dx+.14,z+dz+.2,W*1.16,.073,'343b3d')}
 const B=(dx,y,dz,w,h,d,col)=>box(x+dx*Math.cos(a)+dz*Math.sin(a),y,z-dx*Math.sin(a)+dz*Math.cos(a),w,h,d,col,a);if(v.damage>.035){let end=v.damageEnd||-1,bump=type==='scooter'?1.13:type==='auto'?1.58:type==='bus'?4.55:type==='jcb'?3.7:2.24;B(0,.43,end*bump,W*.63,.19,.07,'444044');if(v.damage>.35)B(W*.14,.63,end*(bump+.02),W*.28,.12,.08,'333237')}
 if(v.variant&&dist(v,player)<(cap<=650?28:51)||(type==='auto'||type==='scooter'||type==='car')&&dist(v,player)<(cap<=650?(type==='auto'?24:17):type==='auto'?56:32)){if(type==="scooter")leanBike(v);else streetVehicle(v);return}
 if(type==='scooter'){B(0,.4,0,.7,.7,1.8,c);B(0,1.05,.45,.65,.18,.75,'363637');B(0,.12,-.8,.36,.55,.64,'292e2e');B(0,.12,.8,.36,.55,.64,'292e2e');B(0,1,-.8,.15,.65,.15,'555959');B(0,1.55,-.8,.9,.11,.15,'343c40');if(v.rider)seatedDriver(v,true)}else if(type==='bus'){if(v.variant==='school'){for(let s of [-1,1]){B(1.34*s,1.24,0,.06,.15,8.95,'24252d');B(0,2.99,s*4.53,1.65,.28,.08,'161f26');for(let k of [-1,1])B(k*.98,2.96,s*4.55,.18,.19,.08,'ef472b')}}if(!soft&&dist(player,v)<54)bus13(v);B(0,.35,0,W,2.9,D,v.variant==='school'?'f6ba26':'25844b');B(0,2.35,0,W+.02,.32,D+.015,v.variant==='school'?'252c33':'e4d4b2');for(let end of [-1,1]){B(0,1.62,end*(D/2+.035),W*.87,1.27,.08,'35495b');B(0,.86,end*(D/2+.04),W*.24,.18,.055,'e9be5c');B(0,1.61,end*(D/2+.085),.072,1.27,.028,'242833');for(let s of [-1,1])B(s*.99,.768,end*(D/2+.041),.35,.27,.11,end>0?'ff6324':'f9dfb5')}for(let z=-3.7;z<4;z+=1.55){for(let q of [-1,1])B(q*W/2,1.85,z,.06,.87,1.25,'556f75')}for(let q of [-1,1])for(let z of [-2.8,2.8])B(q*W*.48,.05,z,.45,.8,.9,'292d2d')}else{B(0,.35,0,W,.8,D,c);B(0,1.12,type==='auto'?.27:0,W*.87,.83,D*.52,type==='auto'?'efbf41':type==='jcb'?'d8a040':'4d686c');B(0,1.92,0,W*.9,.14,D*.56,type==='auto'?'e9be39':c);for(let side of [-1,1])for(let zz of [-1,1])B(side*W*.46,.05,zz*D*.32,.38,.65,.65,'292d2d');B(0,.7,-D*.51,W*.7,.24,.08,'f3e3b8');B(0,.65,D*.51,W*.7,.25,.08,'b94e41');if(type==='jcb'){let reach=removal&&vehicle===v?Math.max(0,dist(player,sites[workCount])-3.3)*Math.sin((2-removal)*Math.PI/2):0;
 B(0,1.13,0,2.17,.83,2.33,'425961');B(0,2.05,0,.45,.25,.33,'ffb02e');
 for(let s of [-1,1]){B(s*.78,.6,-2-reach/2,.26,.4,2.7+reach,'e1a238');B(s*1.15,.13,-3.3-reach,.15,.8,1.3,'78694d')}
 B(0,.105,-3.3-reach,2.5,.18,1.32,'8a7757');B(0,.15,-2.86-reach,2.5,.93,.2,'f2b23b')}}}
function norm(a){let l=Math.hypot(...a)||1;return a.map(x=>x/l)}function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function look(eye,target){let z=norm(eye.map((v,i)=>v-target[i])),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1])}
function perspective(a){let f=1/Math.tan(55*Math.PI/360),n=.35,far=620;return new Float32Array([f/a,0,0,0,0,f,0,0,0,0,(far+n)/(n-far),-1,0,0,2*far*n/(n-far),0])}
function mul(a,b){let r=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)r[i*4+j]+=a[k*4+j]*b[i*4+k];return r}
function project(m,x,y,z){let a=[x,y,z,1],b=[0,0,0,0];for(let i=0;i<4;i++)for(let j=0;j<4;j++)b[i]+=m[j*4+i]*a[j];if(b[3]<=0)return null;return [(b[0]/b[3]*.5+.5)*innerWidth,(.5-b[1]/b[3]*.5)*innerHeight,b[2]/b[3]]}
function bind(b){gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(ap,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(ac,3,gl.FLOAT,false,24,12)}
for(let p of places){p.label=document.createElement('div');p.label.style.display='none';p.label.className='world-label';p.label.textContent=p.name;$('labels').append(p.label)}
let last=performance.now();
function activeTask(){return guidedWork?roles[role].steps[phase]:null}
function target(){return waypoint||get(activeTask()?.[0])}
function toast(s){$('toast').textContent=s;$('toast').style.opacity=1;toastTimer=3.4}
function updateHUD(){if(!playing)return;fightUI();if(ride)return;
 dashPilot();let gauge=$('gauge12');gauge.hidden=!vehicle||vehicle.variant==='cycle'||vehicle.type==='jcb'||!!servicing||scenic;
 if(!gauge.hidden){let v=tank(vehicle);gauge.textContent=(vehicle.electric?'Battery ':'Fuel ')+Math.ceil(v.fuel/v.capacity*100)+'%  ·  '+(v.dirt<.1?'Clean':'Dust '+Math.round(v.dirt*100)+'%')}document.body.classList.toggle('free11',!target()&&!metro);if(!room&&!metro&&waypoint&&!waypoint.id?.startsWith("biz-")&&dist(player,waypoint)<2.8)waypoint=null;syncControls();if(room){$('money').textContent='₹'+money;$('street').textContent=room.name;$('district').textContent=(room.district||'Kalyani Nagar').toUpperCase();if(room.wild19){$('travel').textContent=hint19();$('clock').textContent=clock17(time);$('energy').textContent=Math.round(energy)+'%';$('rep').textContent=rep;return}$('travel').textContent=room.local?roundHint():room.heritage?room.area:room.hub==='home'?'Walk up to use   E · Leave':room.kind==='club'?'F · Menu   X · Dance   E · Leave':'F · Browse menu   E · Leave';$('clock').textContent=room.heritage?(room.fort?'Fort visit':'Darshan'):room.kind==='club'?'Nightlife':clock17(time);return}recalcPath();if(metro){updateMetroHUD();return;}let task=activeTask(),p=target();$('roleName').textContent=roles[role].name;$('money').textContent='₹'+money;$('energy').textContent=Math.round(energy)+'%';$('energyBar').style.width=energy+'%';$('rep').textContent=rep;$('missionTitle').textContent=task?roles[role].title:'Free roam · '+roles[role].name;$('objective').textContent=task?task[1]:'Choose a job or explore freely.';$('progress').style.width=phase/roles[role].steps.length*100+'%';$('missionDistance').textContent=p?((waypoint?'Waypoint · ':'')+p.name+' · '+Math.round(navDistance)+' m'):'Free roam';$('speed').textContent=Math.round(Math.abs(player.speed)*3.6);$('mode').textContent=vehicle?(vehicle.variant||vehicle.type).toUpperCase()+(vehicle.damage>.02?' · '+Math.round(100*(1-vehicle.damage))+'%':''):'WALKING';let t=Math.floor(time)%1440;$('clock').textContent=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')+' · '+(t<360||t>1199?'Night':t<720?'Morning':t<1080?'Afternoon':'Evening');let closest14=nearPlace();let nearest=(closest14?.id==='wada'||closest14?.id==='temple')?closest14:places.filter(canInteract).reduce((a,b)=>dist(player,a)<dist(player,b)?a:b),r=nearestStreet(player.x,player.z);$('district').textContent=(dist(player,nearest)<21?nearest.district||r.r.district:r.r.district).toUpperCase();$('street').textContent=Math.hypot(player.x+7,player.z+23)<21?'Shaniwar Wada':dist(player,nearest)<21&&!['municipal','metro'].includes(nearest.kind)?nearest.name:r.r.name;$('travel').textContent=vehicle?'Driving · E to exit':'On foot · Explore freely';workHud();if(waypoint){$('missionTitle').textContent=waypoint.name;$('objective').textContent=waypoint.action+' · Follow the gold route';$('missionDistance').textContent=Math.round(navDistance)+' m away · M to change route'}v16.guide(p);hud18()}
function canInteract(p){
 if(p.id==='auto')return role==='citizen'&&!vehicle;
 if(['inspect','clear'].includes(p.id))return false;
 if(p.kind==='municipal')return !p.gone;
 if(p.kind==='police')return role==='police'&&(p.id==='signal'||p.id===activeTask()?.[0]);
 return true
}
let stationContext=null;
function nearPlace(){
 if(vehicle){let p=bays.find(q=>dist(q,player)<4.68);if(p)return p}
 let gate=!vehicle&&player.x>=-5.9&&player.x<9.5&&(Math.abs(player.z-25)<3.3?get('temple'):Math.abs(player.z+28)<2.72?get('wada'):null);
 let list=places.filter(p=>canInteract(p)&&dist(player,p)<(p.idx!=null&&p.id.startsWith('biz-')?4.6:p.kind==='bus'?5.6:p.kind==='metro'?9:p.kind==='police'?11:p.kind==='municipal'?(role==='municipal'?11:5.5):8)).sort((a,b)=>dist(player,a)-dist(player,b));
 if(stationContext&&!list.some(p=>p.id===stationContext))stationContext=null;
 return list.find(p=>p===waypoint)||list.find(p=>p.id===activeTask()?.[0])||gate||list.find(p=>p.id===stationContext)||(role==='municipal'?list.find(p=>p.kind==='municipal'):null)||list[0]
}
function actionLabel(p){
 if(p.id==='auto'&&role==='citizen')return 'Book an auto';
 if(activeTask()?.[0]===p.id)return role==='citizen'?(phase?'Deliver parcel or shop':'Collect order or shop'):p.id==='signal'?(phase===2?'File shift report':'Control traffic'):p.action;
 return p.kind==='municipal'&&role!=='municipal'?'Browse stall':p.action
}
function nearCar(){let best=null,d=81;for(let v of parked){if(v===vehicle)continue;let n=(v.x-player.x)**2+(v.z-player.z)**2;if(n<d){d=n;best=v}}return best}
function enter(){if(servicing||room?.treatment||ride)return;if(deal)return;if(life.meal||life.height)return;if(life.sitting)return sitStreet();if(room&&!paused())return exitClub();if(!playing||paused()||removal>0)return;if(metro){if(metro.mode==='train')metroInteract();else exitMetro();return;}if(vehicle){leaveVehicle();return}if(requested){if(role==='police')inspectDriver();else collectRide();return}const loader=parked.find(v=>v.type==='jcb');const v=role==='municipal'&&dist(player,loader)<11?loader:nearCar();if(!v){toast('Walk closer to a parked vehicle.');return}if(v.type==='jcb'&&role!=='municipal'){toast('This loader is reserved for the municipal role.');return}if(role==='citizen'&&!ownsCar(v)&&!(v.duty18&&v.duty18===current18()?.trade))return rentCar(v);
 driveFromKerb(v)}
function driveFromKerb(v){vehicle=v;if(waypoint?.kind==='vehicle')waypoint=null;player.x=v.x;player.z=v.z;player.a=v.a;player.speed=0;toast('Driving '+(v.variant||v.type)+'. Press E to exit.')}
function collision(x,z,r){return x<minX+r||x>maxX-r||z<minZ+r||z>maxZ-r||solids.some(b=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r)}
let fullMap=false;
const graph=new Map(),nodeKey=(x,z)=>x+','+z;
for(const r of roads)for(const seg of r.segments){let a=nodeKey(seg.ax,seg.az),b=nodeKey(seg.bx,seg.bz);if(!graph.has(a))graph.set(a,[]);if(!graph.has(b))graph.set(b,[]);graph.get(a).push([b,seg.L]);graph.get(b).push([a,seg.L]);}
function roadRoute(a,b){function nearestNode(p){let best=null,dd=Infinity;for(let k of graph.keys()){let [x,z]=k.split(',').map(Number),d=Math.hypot(x-p.x,z-p.z);if(d<dd){dd=d;best=k}}return best;}let start=nearestNode(a),end=nearestNode(b),visited=new Set(),d=new Map([[start,0]]),prev=new Map();while(true){let min=Infinity,u=null;for(const [k,v] of d)if(!visited.has(k)&&v<min){u=k;min=v;}if(u===null||u===end)break;visited.add(u);for(const [v,l] of graph.get(u)){if(min+l<(d.get(v)??Infinity)){d.set(v,min+l);prev.set(v,u)}}}if(!d.has(end))return [a,b];let list=[],k=end;while(k){let [x,z]=k.split(',').map(Number);list.unshift({x,z});if(k===start)break;k=prev.get(k)}return [a,...list,b];}
initMap();configureRides();
$('metroMapBtn').onclick=()=>showMap(true);$('mapScope').onclick=()=>{fullMap=!fullMap;refreshRoutes()};$('metroCancel').onclick=()=>{$('metroChooser').classList.add('hidden');keysReset()};
function start(r){plannedRail=gateLock=null;if(soft)$('error').style.display='none';centerView();document.body.classList.remove('scene183');stop183();v16.reset();walk17=null;toastTimer=0;$('toast').style.opacity=0;$('prompt').style.display='none';servicing=null;document.body.classList.remove('service12');ride=null;resetFollow();resetTown();$('busHud').hidden=true;document.body.classList.remove('riding');cityAudio.unlock();avatar=$('female').checked?'female':'male';deal=null;driverView=false;document.body.classList.remove('paying');impactLock=impactShake=0;promptClock=0;resetLife();peopleReset();syncAccess();portraitMode=false;scenic=false;document.body.classList.remove('scenic');metro=null;$('metroSign').classList.add('hidden');$('metroPanel').classList.add('hidden');$('metroChooser').classList.add('hidden');role=r;money=500;energy=100;rep=0;time=480;phase=0;cleared=false;signalClear=false;autoClear=false;completion.clear();waypoint=null;vehicle=null;parked.splice(0,parked.length,...initialParked.map(v=>({...v})));if(r==="municipal")parked.push({...loader181});footprints.clear();cells.clear();let spawn=$('spawnAt').value,st=stById[spawn];stationContext=st?'metro-'+st.id:null;player=st?{x:st.entryX+Math.sin(st.entryA)*5.8,z:st.entryZ+Math.cos(st.entryA)*5.8,a:st.entryA,speed:0}:{x:-186.5,z:-65,a:Math.PI,speed:0};document.body.classList.remove('rail');resetWork();keysReset();
 if(spawn.startsWith('city17-')){
  const p=get(spawn.slice(7));if(p){Object.assign(player,{x:p.x,z:p.z,a:0});waypoint=p}
 }else if(spawn==='fort'||spawn==='temple'){
  waypoint=null;
  Object.assign(player,{x:-5,z:spawn==='fort'?-28:25,a:-Math.PI/2})
 }else if(spawn==='default'&&role==='citizen'){
  Object.assign(player,{x:-17.7,z:-17.86,a:-1.17});
  waypoint=null
 }else if(st)waypoint=null;
 else if(spawn==='duty'||spawn==='default'){
  if(role==='police')Object.assign(player,{x:-91,z:5,a:0});
  if(role==='municipal')Object.assign(player,{x:sites[0].x+5,z:sites[0].z+3,a:1.03});
 }
 if(['mall','airport'].includes(spawn)){let d=get(spawn);Object.assign(player,{x:d.x,z:d.z+6.3,a:0})}
 if(spawn==='night'||clubs.some(c=>c.id===spawn)){let c=clubs.find(c=>c.id===spawn)||clubs[0];Object.assign(player,{x:c.x,z:c.z-c.side*4,a:c.side===-1?0:Math.PI});time=1260}
 if(['garden','burger','streetFood'].includes(spawn)){let p=get(spawn);Object.assign(player,{x:p.x+(p.x>0?1:-2.5),z:p.z,a:p.x>0?-Math.PI/2:Math.PI/2});waypoint=null}
 if(spawn==='rasta'||spawn==='kasbagalli'){
  let r=roads.find(x=>x.name===(spawn==='rasta'?'Rasta Peth Road':'Kasba Peth Lane'));
  let p=roadPoint(r,spawn==='rasta'?149:54,r.width*.5+.9);Object.assign(player,{x:p.x,z:p.z,a:p.a})
 }
 if(spawn==='pmpml')Object.assign(player,{x:busStops[0].x,z:busStops[0].z,a:busStops[0].a});
 if(spawn==='fc'){let q=roadPoint(roads[0],91,-roads[0].width/2-1.36);Object.assign(player,{x:q.x,z:q.z,a:q.a})}
 shopStart(spawn);resetFleet();crowdCells.clear();let free=findSpace(player,true);if(free)Object.assign(player,free);serviceSpawn(spawn);resetCrowds();startStreet();cam=0;playing=true;$('start').classList.add('hidden');$('bigMap').classList.add('hidden');updateHUD();if((waypoint||target())&&!['fort','temple'].includes(spawn))toast(waypoint?'Explore · '+waypoint.name:roles[role].title+' · Follow the gold route');}
document.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>start(b.dataset.role));
$('roleBtn').onclick=()=>{if(playing)v16.store();keysReset();playing=false;$('resume').hidden=false;$('start').classList.remove('hidden');$('bigMap').classList.add('hidden')};$('mapBtn').onclick=()=>showMap(false);$('closeMap').onclick=()=> $('bigMap').classList.add('hidden');$('helpBtn').onclick=()=> $('helpOverlay').classList.remove('hidden');$('closeHelp').onclick=()=> $('helpOverlay').classList.add('hidden');
for(let c of [$('map'),$('mapLarge')])c.addEventListener('click',e=>{if(playing&&c.clickPts)selectMap(c,e)});
$('touchE').onclick=enter;$('touchF').onclick=interact;
$('resume').onclick=()=>{playing=true;$('start').classList.add('hidden')};
$('workClose').onclick=()=>$('workDialog').classList.add('hidden');
document.addEventListener('keydown',e=>{
 let k=e.key.toLowerCase();
 if(k==='escape'){portraitMode=false;scenic=false;document.body.classList.remove('scenic');for(let id of ['helpOverlay','bigMap','workDialog','metroChooser'])$(id).classList.add('hidden');keysReset();return}
 if(servicing?.manual&&e.code==='Space'){e.preventDefault();servicing.held=true;return}
 if(servicing||room?.treatment)return;
 if(ride&&!paused()){if(k==="v"&&!e.repeat)busView();if(k==="f"&&!e.repeat)endLeg17();return}
 if(deal||!playing||e.target.matches('select,input'))return;
 if(!e.repeat&&k==='y'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!paused()){phone18();return}
 if(!e.repeat&&k==='g'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!paused()&&!ride){city17();return}
 if(!e.repeat&&k==='j'&&!paused()){jobs18();return}
 if(!e.repeat&&['m','n'].includes(k)&&$('metroChooser').classList.contains('hidden')&&$('workDialog').classList.contains('hidden')){showMap(k==='n');return}
 if(paused())return;
 if(['arrowup','arrowdown','arrowleft','arrowright',' ','w','a','s','d'].includes(k))e.preventDefault();
 if(vehicle&&!e.repeat){if(k==='n')return motorHorn();if(k==='['||k===']')return setBlinker(k==='['?-1:1)}if(k===' '&&!e.repeat)e.preventDefault();keys[k]=true;if(e.repeat)return;if(k===' '){jump();return}if(k==='0'&&walkingView()){centerView();return}if(k==='p'||k==='k'){strike(k==='p'?'punch':'kick');return}if(k==='i')bagMenu();if(k==='x'&&actionNear())useLifeAction();if(k==='b'&&room?.heritage){$('eye14').onclick();return}if(k==='b'&&!metro&&!vehicle){portraitMode=!portraitMode;cam=0;return}if(k==='h'){scenic=!scenic;document.body.classList.toggle('scenic',scenic);return}if(k==='u')busGuide();if(k==='t')hail();if(['1','2','3'].includes(k))hail(['','scooter','car','auto'][+k]);if(k==='e')enter();if(k==='f')interact();if(k==='c'){if(vehicle)cam=0;else toggleSeat()}if(k==='v'){if(vehicle)cameraMode();else toggleView()}
});
document.addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;if(e.code==='Space'&&servicing?.manual)servicing.held=false});
window.addEventListener('blur',()=>{if(servicing?.manual)servicing.held=false});window.addEventListener('blur',()=>Object.keys(keys).forEach(k=>keys[k]=false));
document.querySelectorAll('[data-key]').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys[b.dataset.key]=true};b.onpointerup=b.onpointercancel=()=>keys[b.dataset.key]=false});
let promptClock=0;
// Measure actual travel, including indoor and Metro movement, so blocking and
// transitions cannot trigger phantom strides or a burst of sound.
function update(dt){if(!ready184())return;
 if(paused())return;
 const w=metro?metro.walk:player,x=w.x,z=w.z,space=room||metro,level=room?.floor;
 time+=dt*1.25;daily18();simulate(dt);
 if(ride||vehicle||space!==(room||metro)||level!==room?.floor||deal||life.height||life.sitting||metro?.seated||life.dance||room?.fly>0||room?.film>0){
  strideBlend=0;return
 }
 let len=Math.hypot(w.x-x,w.z-z);
 if(!dt||len>dt*10||len<dt*.16){
  strideBlend=Math.max(0,strideBlend-dt*9);return
 }
 const speed=len/dt,run=speed>5;
 strideBlend+=(Math.min(1,speed/2.8)-strideBlend)*(1-Math.exp(-dt*15));
 // One foot plant each half-cycle. Lengthen the stride during sprints.
 let before=Math.floor((walkPhase+Math.PI/2)/Math.PI);
 walkPhase+=Math.sign(w.speed||1)*Math.PI*dt*Math.min(3.55,speed/(.89+.197*speed));
 if(!space)cityAudio.walking();
 if(before!==Math.floor((walkPhase+Math.PI/2)/Math.PI))cityAudio.foot(run)
}
function simulate(dt){if(room?.wild19)return step19(dt);if(servicing)return tickService(dt);if(ride){endDuel();stepLife(dt);recoverPeople(dt);advanceBus(dt);return}if(deal){stepSale(dt);return}stepLife(dt);
 if(duel&&(room||metro||vehicle))endDuel();
 if(room){if(room.hub==='home'&&approach182(dt))return;if(room.heritage)stepVisit(dt);else if(hall())updateHall(dt);else if(room.kind==='club')updateClub(dt);else updateBusiness(dt);if((toastTimer-=dt)<=0)$('toast').style.opacity=0;return}if(metro||vehicle||touchInput.forward||keys.w||keys.s||keys.arrowup||keys.arrowdown)portraitMode=false;if(metro){updateMetro(dt);if(toastTimer>0){toastTimer-=dt;if(toastTimer<=0)$('toast').style.opacity=0;}return;}stepWork(dt);townTick(dt);stepFriends(dt);if(playing&&$('helpOverlay').classList.contains('hidden')&&$('bigMap').classList.contains('hidden')){let {forward,turn}=controls();if(life.sitting&&forward&&!life.meal)sitStreet();if(life.meal||life.sitting)forward=turn=0;let max=vehicle?(vehicle.type==='jcb'?14:vehicle.variant==='cycle'?7:vehicle.variant==='motorcycle'?30:vehicle.type==='scooter'?27:vehicle.type==='auto'?22:33):(keys.shift?8:4.2);if(vehicle){max=roadSpec(vehicle)[0]*(dueService(vehicle)?.88:1)*(weather==='Rain'?.86:1);if(keys.shift)max*=1.06}if(removal)forward=turn=0;if(!vehicle&&life.city.shoes)max*=1.1;if(!vehicle&&energy<15)max*=.76;if(!vehicle&&life.boost>0)max*=1.11;impactLock=Math.max(0,impactLock-dt);impactShake=Math.max(0,impactShake-dt*2.8);if(vehicle){vehicle.lean=(vehicle.lean||0)+dt*6*(-turn*Math.min(.235,Math.abs(player.speed)*.019)-(vehicle.lean||0));vehicle.signal=vehicle.blink&&life.clock<vehicle.blinkEnd?vehicle.blink:Math.abs(turn)>.15?Math.sign(turn):0;if(vehicle.blink&&life.clock>vehicle.blinkEnd)vehicle.blink=0;vehicle.roll=(vehicle.roll||0)+dt*player.speed/.335;max*=1-.62*(vehicle.damage||0);if(impactLock>0)forward=0}
 let tgt=!vehicle&&life.height&&life.momentum>0&&forward>=0?Math.max(life.momentum*.93,forward*max):forward*max*(forward<0?.55:1),acc=vehicle?(forward?3.5:5):12;if(vehicle)v16.drive(dt,forward,max);
 else player.speed+=(tgt-player.speed)*(1-Math.exp(-dt*acc));movePlayer(dt,turn);vehicleTick(dt);approachGate(forward);if(vehicle)v16.camera(dt);if(keys.q)cam+=dt*1.4;else if(keys.r)cam-=dt*1.4;else settleView(dt,forward);energy=Math.max(5,energy-dt*(Math.abs(player.speed)>4?.028:.004));stepTraffic(traffic,people,dt);walkStrays(dt);fightTick(dt);}
if(toastTimer>0){toastTimer-=dt;if(toastTimer<=0)$('toast').style.opacity=0}
if((promptClock-=dt)>0)return;promptClock=.095;let p=nearPlace(),v=nearCar(),pr=$('prompt');$('hail').hidden=!!vehicle;$('hail').textContent=requested?'Release · T':'Hail · T';if(!requested&&(!near18()||nearCast()||roundDoor())&&context182(pr,p,v))return;if(near18()&&!requested){pr.style.display='block';pr.textContent=(compact()?'':'F · ')+action183();pr.onclick=interact;return}if(requested){pr.style.display='block';pr.textContent=stopPrompt();pr.onclick=enter;return}if(compact()&&vehicle&&!p){pr.style.display='none';return}if(playing&&(p||v||vehicle)&&$('bigMap').classList.contains('hidden')){pr.style.display='block';if(p){pr.textContent=(compact()?'':'F · ')+actionLabel(p);pr.onclick=interact}else{pr.textContent=vehicle?'E · Exit vehicle':(compact()?'Enter ':'E · Enter ')+(v.variant||v.type);pr.onclick=enter}}else pr.style.display='none';}
// Shorten the chase camera when a cart, wall or parked vehicle is behind the player.
const walkView={zoom:null,tilt:0};
function walkingView(){return !vehicle&&!ride&&!metro&&!servicing&&!deal&&!life.meal&&!portraitMode&&(!room||room.wild19&&!room.photo)}
function viewDistance(){return walkView.zoom??(room?.wild19?3.95:innerWidth<innerHeight?5.95:4.84)}
function zoomView(delta){walkView.zoom=clamp(viewDistance()+delta,2.2,7.5)}
function centerView(){cam=walkView.tilt=0;walkView.zoom=null}
function settleView(dt,forward){
 if(Math.abs(forward)>.1&&!life.drag&&walkingView()){
  cam*=Math.pow(.22,dt);walkView.tilt*=Math.pow(.22,dt)
 }
}
function followDistance(a){
 const x=Math.sin(a),z=Math.cos(a);
 let back=vehicle?.type==="bus"?12:vehicle?8.2:viewDistance();
 function shorten(o,w){
  let u=o.x-player.x,v=o.z-player.z,behind=u*x+v*z;
  if(behind>0&&Math.abs(u*z-v*x)<w)back=Math.min(back,behind-w)
 }
 for(let st of GEO.stations)shorten({x:st.entryX,z:st.entryZ},3.65);
 for(let v of vendorSpots)if(!v.site?.gone)shorten(v,2.02);
 for(let v of parked)if(v!==vehicle)shorten(v,extents[v.type][1]);
 for(const t of traffic)if(t.pose){
  const q=t.pose,[w,l]=extents[t.type],sin=Math.abs(Math.sin(a-q.a)),cos=Math.abs(Math.cos(a-q.a));
  const u=q.x-player.x,v=q.z-player.z,behind=u*x+v*z;
  if(behind>0&&Math.abs(u*z-v*x)<w*cos+l*sin+.3)back=Math.min(back,behind-l*cos-w*sin-.35)
 }
 for(let k=.45;k<=back+.2;k+=.35)if(obstacle(player.x+x*k,player.z+z*k,.38,1)){back=k-.35;break}
 if(!vehicle&&back<1.25)return 0;
 return Math.max(vehicle?2.1:.65,back)
}
function render(dt){if(!ready184())return;let scale=Math.min(quality==='Ultra'?Math.max(1.4,devicePixelRatio||1):devicePixelRatio||1,quality==='Ultra'?2:1.15,Math.min(cap,soft?900:1920)/Math.max(innerWidth,innerHeight)),w=Math.max(1,Math.floor(innerWidth*scale)),h=Math.max(1,Math.floor(innerHeight*scale));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}if(room?.wild19)return draw19(w,h);if(deal){drawSale(w,h);return}if(room){if(room.heritage)drawVisit(w,h);else if(hall())drawHall(w,h);else if(room.kind==='club')drawClub(w,h);else drawBusiness(w,h);return}if(metro){renderMetro();return;}let close=(portraitMode||life.meal)&&!vehicle,a=player.a+cam+(life.meal?2.65:close?Math.PI:0),back=life.meal?1.54:close?1.1:followDistance(a),eye=[player.x+Math.sin(a)*back,close?(life.sitting?1.26:1.53):vehicle?.type==="bus"?6:vehicle?4.3:1.49+back*.184,player.z+Math.cos(a)*back],tgt=[player.x-Math.sin(a)*9,close?(life.meal?-.34:-.19):back<3?-.28:vehicle?1.6:1.49,player.z-Math.cos(a)*9],m=mul(perspective(w/h),look(eye,tgt));let sky=[.95,.84,.74],light=1;
 if(vehicle&&!driverView&&!ride&&!servicing){
  let near=Math.min(...bays.map(p=>Math.hypot(p.x-player.x,p.z-player.z)));
  let covered=1-clamp((near-5)/5,0,1);
  eye[1]-=covered*1.46;tgt[1]-=covered*.67;
  const anticipation=(vehicle.pan||0)*Math.cos(cam);
  tgt[0]+=Math.cos(a)*anticipation;tgt[2]-=Math.sin(a)*anticipation;
  eye[1]+=(vehicle.pitch||0)*.38;
  // When a wall pushes the chase camera forward, keep the vehicle in view.
  const home=vehicle.type==='bus'?12:8.2;
  const aimHeight=vehicle.type==='bus'?2.4:1.22;
  const pitch=Math.atan2(eye[1]-aimHeight,back)-.17;
  const blend=clamp((home-back)/(home*.6),0,1);
  tgt[1]+=(eye[1]-Math.tan(Math.min(.54,pitch))*(back+9)-tgt[1])*blend
 }
 if(vehicle&&impactShake>0){eye[1]+=.14*impactShake*Math.sin(life.clock*42);tgt[0]+=.18*impactShake*Math.cos(life.clock*36);m=mul(perspective(w/h),look(eye,tgt))}
 let inside=vehicle&&driverView;
 if(inside){
  back=0;let height={bus:2.25,auto:1.53,scooter:1.68,jcb:2.25,car:1.39}[vehicle.type],u=vehicle.type==='car'?.37:0;
  eye=[player.x+Math.cos(player.a)*u,height+(vehicle.bob||0)+impactShake*.07*Math.sin(life.clock*38),player.z-Math.sin(player.a)*u];tgt=[eye[0]-Math.sin(a)*10,height-.72+(vehicle.pitch||0),eye[2]-Math.cos(a)*10];m=mul(perspective(w/h),look(eye,tgt))
 }
 if(ride){
  if(ride.view)eye=[player.x+Math.sin(a)*12,5.9,player.z+Math.cos(a)*12];
  else [eye,tgt]=seatCamera()
 }
 if(servicing){[eye,tgt]=serviceView();a=Math.atan2(eye[0]-tgt[0],eye[2]-tgt[2]);m=mul(perspective(w/h),look(eye,tgt))}
 else{
  if(walkingView()){
   if(back<1.25){eye[1]=1.63;tgt[1]=1.33}
   tgt[1]+=Math.tan(walkView.tilt)*(back+9)
  }
  m=follow11(eye,tgt,dt,close,inside,w/h)
 }
 if(!vehicle&&!ride&&!servicing&&!close&&Math.sin(a)<-.68&&player.x<9){
  let f=player.z<0,z=f?-28:25;
  let k=clamp((14-Math.abs(player.z-z))/8,0,1)*clamp((player.x+18)/9,0,1)*clamp((-Math.sin(a)-.68)/.25,0,1);
  if(k>0){
   let gap=(f?7:12)-player.x;
   eye[1]+=k*.6;tgt[1]+=k*(f?2.45:3.17);
   let lens=perspective(w/h),zoom=1+k*clamp((f?14:19)/(gap+5)-.5,.1,.8);
   lens[0]/=zoom;lens[5]/=zoom;m=mul(lens,look(eye,tgt))
  }
 }
 const dx=Math.sin(a),dz=Math.cos(a),wide=w/h*.71;
 const inView=(p,r=4)=>{let u=p.x-eye[0],v=p.z-eye[2];return -u*dx-v*dz+r>Math.abs(u*dz-v*dx)/wide};
 $('skyStrip').style.transform='translateX('+(((a/Math.PI*2)%4+4)%4*100)+'vh)';
dynamic.length=0;batch=dynamic;beginContact();skyline(eye);mark17();drawCorner(eye);drawNeighbours();foliage(eye);flag14();drawBays();
if(inside)cockpit();if(ride){if(ride.view)car({...player,type:ride.type,c:'222629'});else if(ride.auto)autoInterior17();else busInterior()}
for(let v of parked)if(!(inside&&v===vehicle)&&inView(v,6)&&dist(v,player)<145){if(v===vehicle)v.braking=impactLock>0||touchInput.brake||keys.s;car(v)}
selectable.length=0;
for(const t of traffic){let q=trafficPose(t);if(!q||!inView(q,7)||dist(q,player)>(cap<=650?85:soft?93:155))continue;
 q.braking=t===requested||t.speedNow<1.5||t.braking;
 if(!ride&&!vehicle&&t.variant!=='school'&&(!t.service||role==="police")&&(role==='police'||rideNames[t.type]||t.type==='bus')&&dist(q,player)<=32){
  let b=project(m,q.x,1,q.z);if(b)selectable.push({t,x:b[0],y:b[1],r:Math.max(14,innerHeight*1.18/Math.max(1,Math.hypot(q.x-eye[0],q.z-eye[2])))})
 }
 car(q)}
rideMarker(m);
for(const d of leaving)if(!d.fall)human(d.x,d.z,d.a,d.c,d.time);
drawStrays(inView);drawCrowd15(inView);drawFalls();drawActivity(inView);drawServices(inView);
for(const v of vendorSpots)if(inView(v,6)&&dist(v,player)<75){
 if(!v.site)staticStall(v.x,v.z,v.a,v.i);

}

drawWork();if(!ride&&!scenic&&!close&&!servicing)guide();
drawSurfaceTrains(player);if(player.x>440&&player.z< -555)jet(485+(life.clock*14)%260,-817,Math.max(0,((life.clock*14)%260-100)*.21),-Math.PI/2);
if(!vehicle&&!ride)street183();
if(!vehicle&&!ride&&(close||Math.hypot(eye[0]-player.x,eye[2]-player.z)>1.15))human(player.x,player.z,player.a,role==='police'?'e4e5db':role==='municipal'?'dca655':'467d91',Math.abs(player.speed)>.2?1:0);
labelStreet(m,close);outsideFrame(eye,m,w,h);
}

let hudAt=0,scenic=false,portraitMode=false,frameAvg=16.7,tuneAt=0,lastMap=0;
function frame(now){
 let elapsed=now-last,dt=Math.min(.14,Math.max(0,elapsed/1000));last=now;
 if(playing&&!paused()&&!document.hidden){
  // Substep long frames to preserve steering and braking behaviour. Adapt rendering only, never physics speed.
  let n=Math.max(1,Math.ceil(dt/.034));for(let i=0;i<n;i++)update(dt/n);
  if(elapsed>4)frameAvg=frameAvg*.9+Math.min(elapsed,250)*.1;
  v16.tick(now,elapsed);
  if(now-hudAt>=130){updateHUD();if(!room&&!metro&&!compact()&&now-lastMap>260){drawMap($('map'));lastMap=now}hudAt=now}
  render(dt)
 }
 cityAudio.sync();requestAnimationFrame(frame)
}
$('busView').onclick=busView;$('busFinish').onclick=endLeg17;
requestAnimationFrame(frame);
