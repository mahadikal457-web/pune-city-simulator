// Project start and finish onto the connected street graph, including partial segments.
function routeBetween(a,b) {
 if(vehicle)return busRoute15(a,b,true);
 if(dist(a,b)<14)return [a,b];
 const s=nearestStreet(a.x,a.z), e=nearestStreet(b.x,b.z);
 const from={x:s.px,z:s.pz},to={x:e.px,z:e.pz};
 const pts=[a,from];
 if(s.ax!==e.ax||s.az!==e.az||s.bx!==e.bx||s.bz!==e.bz){
  let best=Infinity,route=[];
  for(const u of [{x:s.ax,z:s.az},{x:s.bx,z:s.bz}])for(const v of [{x:e.ax,z:e.az},{x:e.bx,z:e.bz}]){
   let q=roadRoute(u,v),len=dist(from,u)+dist(to,v);
   for(let i=1;i<q.length;i++)len+=dist(q[i-1],q[i]);
   if(len<best){best=len;route=q}
  }
  pts.push(...route)
 }
 pts.push(to,b);
 return pts.filter((p,i)=>!i||dist(p,pts[i-1])>.1)
}
let zoom=1,mapX=0,mapZ=0,drag=null,dragged=false,navPoints=[],navDistance=0;
let routeCache={end:null,x:0,z:0,at:0};
function recalcPath(){
 let end=target(),now=performance.now();
 if(!metro&&end&&routeCache.driving===!!vehicle&&end===routeCache.end&&navPoints.length&&Math.hypot(player.x-routeCache.x,player.z-routeCache.z)<2.4&&now-routeCache.at<900)return;
 routeCache={driving:!!vehicle,end,x:player.x,z:player.z,at:now};navPoints=end&&!metro?routeBetween(player,end):[];
 navDistance=navPoints.reduce((sum,p,i)=>sum+(i?dist(p,navPoints[i-1]):0),0)
}
function guide(){
 if(!navPoints.length)return;
 let travelled=0,t=performance.now()*.003%6;
 for(let i=1;i<navPoints.length;i++){
  let a=navPoints[i-1],b=navPoints[i],l=dist(a,b),dx=(b.x-a.x)/l,dz=(b.z-a.z)/l;
  for(;t<l&&travelled+t<60;t+=7){
   if(travelled+t<2.5)continue;
   let x=a.x+dx*t,z=a.z+dz*t;
   for(let side of [-1,1])strip(x-dx*.44+dz*side*.34,z-dz*.44-dx*side*.34,x+dx*.21,z+dz*.21,.13,.095,'ffcf54')
  }
  t-=l;travelled+=l;if(travelled>60)break
 }
}
function setPoint(p){plannedRail=null;regionalBusPlan=null;waypoint=p;recalcPath();$('bigMap').classList.add('hidden');toast(p?'Route set · '+p.name:(target()?'Following active task':'Route cleared'));updateHUD()}
function drawMap(c){
 let large=c.id==='mapLarge';
 if(large){
  const aspect=c.clientHeight?c.clientWidth/c.clientHeight:1.69;
  c.width=1000;c.height=fullMap?790:Math.max(390,Math.min(1120,Math.round(1000/aspect)));
 }
 if(large&&fullMap){drawRail(c);return}
 const g=c.getContext('2d'),w=c.width,h=c.height,scale=large?1.72*zoom:3.38;
 let cx=large?mapX:player.x,cz=large?mapZ:player.z;
 const X=x=>(x-cx)*scale+w/2,Z=z=>(z-cz)*scale+h/2;
 const pts=[],boxes=large?[[0,h-36,230,h],[0,0,50,34]]:[];c.clickPts=pts;c.mapScale=scale;
 g.fillStyle='#162731';g.fillRect(0,0,w,h);
 function line(path,color,width,dash=[]){
  g.beginPath();g.lineCap='round';g.lineJoin='round';g.strokeStyle=color;g.lineWidth=width;g.setLineDash(dash);
  path.forEach(([x,z],i)=>i?g.lineTo(X(x),Z(z)):g.moveTo(X(x),Z(z)));g.stroke();g.setLineDash([])
 }
 function dot(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function label(str,x,y,col,size=15,weight=600){
  g.font=weight+' '+size+'px system-ui';let width=g.measureText(str).width+8;
  for(let [a,b] of [[x+11,y],[x-width-11,y],[x-width/2,y-18],[x-width/2,y+19]]){
   if(a<1||a+width>w-2||b<size||b>h-size||boxes.some(([l,t,r,u])=>l<a+width&&r>a&&t<b+size*.62&&u>b-size*.62))continue;
   boxes.push([a,b-size*.62,a+width,b+size*.62]);g.textAlign='left';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='#152a30';g.strokeText(str,a+4,b);g.fillStyle=col;g.fillText(str,a+4,b);return [a,b,width]
  }
 }
 for(const r of GEO.rivers)line(r,'#24677c',scale*20);
 for(const b of solids){g.fillStyle='#273c47';g.fillRect(X(b.x-b.w/2),Z(b.z-b.d/2),b.w*scale,b.d*scale)}
 for(const r of roads)line(r.p,'#11252a',Math.max(4,scale*r.width*.83+3));
 for(const r of roads)line(r.p,r.width>=13?'#75878e':'#556977',Math.max(2,scale*r.width*.83));
 for(const [id,l] of Object.entries(GEO.lines))for(let i=1;i<l.ids.length;i++){
  let a=stById[l.ids[i-1]],b=stById[l.ids[i]];
  line([[a.x,a.z],[b.x,b.z]],l.color,large?3:2,l.underground.includes(b.id)?[6,5]:[])
 }
 if(navPoints.length){let arr=navPoints.map(p=>[p.x,p.z]);line(arr,'#69491a',4);line(arr,'#ffcb54',large?2.5:8)}
 let dest=target();const sorted=places.filter(p=>(p.kind!=="municipal"||large&&zoom>=1.8)&&canInteract(p)&&(!large||filter182(p))&&(!p.id.startsWith("biz-")||p===dest||dist(player,p)<(large?43:18))).sort((a,b)=>Number(b===dest)-Number(a===dest)||Number(a.kind==='metro')-Number(b.kind==='metro')||dist(player,a)-dist(player,b));
 const wide=large&&zoom<.48;
 if(wide)sorted.sort((a,b)=>Number(b.kind==='region')-Number(a.kind==='region'));
 for(let p of sorted){
  if(wide&&!$('category182').value&&p!==dest&&p.kind!=='region'&&!['wada','temple','mall','airport','fc'].includes(p.id))continue;
  let x=X(p.x),y=Z(p.z);if(x<0||x>w||y<0||y>h)continue;
  const station=p.kind==='metro',highlight=p===dest,cl=highlight?'#ffd063':p.kind==='region'?['#fba053','#8fdb95','#68d9ff','#acb8ff','#acb8ff','#ef9d76','#b9d372'][p.region]:station?(p.station.lines.includes('pink')?'#ff79ab':p.station.lines.includes('aqua')?'#50d8dd':'#cbabff'):p.kind==='food'?'#ff9563':'#d1e6b2';
  if(!large&&!highlight){
   if(Math.hypot(x-w/2,y-h/2)<32||p.kind==='municipal'||p.kind==='police')continue;
   if(pts.some(a=>Math.hypot(x-a.x,y-a.y)<37))continue;
  }
  dot(x,y,highlight?13:large?8:11,'#12282d');dot(x,y,highlight?10:large?6:8,cl);
  if(large&&p.kind==='region'){
   dot(x,y,11,'#142c38');dot(x,y,9,cl);g.fillStyle='#132734';g.font='bold 13px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(['▲','▲','≈','▥','▥','⚙','◆'][p.region],x,y)
  }
  if(station){g.font='900 9px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#153939';g.fillText('M',x,y+.5)}
  let str=station?p.station.name.split(' /')[0]:p.name;
  let rect=(large||highlight)&&label(str,x,y,highlight?'#ffda82':'#f1f5ef',large?17:15);pts.push({x,y,rect,p})
 }
 if(large&&!wide)for(const r of roads){let p=roadPoint(r,r.length*.47);label(r.name.split(' / ')[0],X(p.x),Z(p.z),'#b9caca',14,500)}
 let x=X(player.x),y=Z(player.z);
 g.save();g.translate(x,y);g.rotate(-player.a);if(!large){g.scale(1.65,1.65);let l=g.createLinearGradient(0,0,0,-67);l.addColorStop(0,'#70fbeab3');l.addColorStop(1,'#70fbea00');g.fillStyle=l;g.beginPath();g.moveTo(0,0);g.lineTo(-48,-65);g.lineTo(48,-65);g.fill()}g.beginPath();g.moveTo(0,-14);g.lineTo(10,10);g.lineTo(0,6);g.lineTo(-10,10);g.closePath();g.strokeStyle='#142a36';g.lineWidth=4;g.stroke();g.fillStyle='#fff';g.fill();g.restore();
 if(large){g.font='600 14px system-ui';g.fillStyle='#fff';g.textAlign='left';g.fillText('N ↑',18,24);g.fillText('Game distances · schematic',17,h-16)}
}
function drawRail(c){
 let g=c.getContext('2d');c.clickPts=[];g.fillStyle='#152c33';g.fillRect(0,0,c.width,c.height);
 for(const [k,l] of Object.entries(GEO.lines)){
  let x=24+Object.keys(GEO.lines).indexOf(k)*332;
  g.fillStyle=l.color;g.font='800 20px system-ui';g.textAlign='left';g.fillText(l.name.toUpperCase(),x-12,34);
  for(let i=0;i<l.ids.length;i++){
   let st=stById[l.ids[i]],y=66+i*31,active=st.id===metro?.station?.id||target()?.station===st,transfer=st.lines.length>1;
   if(i){g.strokeStyle=l.color;g.setLineDash(l.underground.includes(st.id)?[5,4]:[]);g.lineWidth=4;g.beginPath();g.moveTo(x,y-32);g.lineTo(x,y);g.stroke();g.setLineDash([])}
   if(transfer){g.fillStyle='#375053';g.fillRect(x+12,y-16,286,31)}
   g.fillStyle=active?'#ffcd5c':transfer?'#ffffff':l.color;g.beginPath();g.arc(x,y,transfer?9:6,0,Math.PI*2);g.fill();
   g.font=(active||transfer?'bold ':'')+'18px system-ui';g.fillStyle=active?'#ffcd5c':'#f1f4f0';g.fillText(transfer?(st.id==='civil'?'District Court':'Shivajinagar')+' · Change lines':st.name,x+20,y+6,273);
   c.clickPts.push({x,y,rect:[x+5,y,290],p:get('metro-'+st.id)})
  }
 }
}
function selectMap(c,e){
 if(dragged){dragged=false;return}
 let r=c.getBoundingClientRect(),s=Math.min(r.width/c.width,r.height/c.height),x=(e.clientX-r.left-r.width/2)/s+c.width/2,y=(e.clientY-r.top-r.height/2)/s+c.height/2;
 const f=c.clickPts?.slice().sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y)).find(t=>Math.hypot(t.x-x,t.y-y)<(t.p.kind==='region'?18:11))||c.clickPts?.find(t=>t.rect&&x>=t.rect[0]&&x<t.rect[0]+t.rect[2]&&Math.abs(y-t.rect[1])<14);
 if(f)place182(f.p);else if(c.id==='map')showMap()
}
let selectedRail='pink';
function railList(){
 const panel=$('railMap'),tabs=panel.firstElementChild,stops=panel.lastElementChild;
 tabs.replaceChildren();stops.replaceChildren();
 for(const [key,line] of Object.entries(GEO.lines)){
  const tab=document.createElement('button');
  tab.textContent=line.name;tab.style.setProperty('--rail',line.color);
  tab.setAttribute('aria-pressed',String(selectedRail===key));
  tab.onclick=()=>{selectedRail=key;railList()};tabs.append(tab)
 }
 const line=GEO.lines[selectedRail];
 stops.style.setProperty('--rail',line.color);
 line.ids.forEach((id,i)=>{
  const st=stById[id],b=document.createElement('button');
  b.textContent=(i+1)+'  ·  '+st.name;
  b.onclick=()=>place182(get('metro-'+id));
  if(st.lines.length>1){
   const note=document.createElement('small');
   note.textContent='Change for '+st.lines.filter(k=>k!==selectedRail).map(k=>GEO.lines[k].name).join(' / ');b.append(note)
  }
  stops.append(b)
 });
 stops.scrollTop=0
}
function refreshRoutes(){
 let network=fullMap,query=$('placeSearch').value.toLowerCase().trim();
 $('bigMap').classList.toggle('network',network);$('category182').hidden=network;
 if(network)railList();
 $('routes').replaceChildren();$('mapScope').textContent=network?'Show streets':'Show Metro';$('zoomTools').hidden=network;
 const list=places.filter(p=>canInteract(p)&&filter182(p)&&(!network||p.kind==='metro')&&(p.name+' '+p.district+' '+p.kind+' '+(p.alias||'')).toLowerCase().includes(query)).sort((a,b)=>dist(player,a)-dist(player,b));
 for(const p of list.slice(0,120)){let b=document.createElement('button');b.textContent=p.name+' · '+Math.round(dist(player,p))+' m';b.onclick=()=>place182(p);$('routes').append(b)}
 if(!list.length)$('routes').textContent='No matches. Try a street or station name.';
 drawMap($('mapLarge'))
}
function showMap(network=false){
 if(room?.heritage)return toast("Leave the visit to open the city map");
 if(!playing)return;
 let b=$('bigMap');if(!b.classList.contains('hidden')&&network===fullMap){b.classList.add('hidden');return}
 $('category182').value='';$('category182').hidden=network;fullMap=network;b.classList.remove('hidden');keysReset();mapX=player.x;mapZ=player.z;zoom=1;$('placeSearch').value='';refreshRoutes()
}
function allPune(){
 const c=$('mapLarge');mapX=-212;mapZ=-146;
 zoom=Math.min(910/2450,(c.height-58)/2070)/1.72;drawMap(c)
}
function initMap(){
 $('allPune').onclick=allPune;
 let c=$('mapLarge');
 $('placeSearch').oninput=refreshRoutes;
 $('resetRoute').onclick=()=>setPoint(null);
 $('locate').onclick=()=>{mapX=player.x;mapZ=player.z;zoom=1;drawMap(c)};
 function changeScale(f){zoom=clamp(zoom*f,.065,3.5);drawMap(c)}
 $('zoomIn').onclick=()=>changeScale(1.4);$('zoomOut').onclick=()=>changeScale(1/1.4);
 c.onwheel=e=>{if(fullMap)return;e.preventDefault();changeScale(e.deltaY<0?1.18:1/1.18)};
 c.onpointerdown=e=>{dragged=false;if(fullMap)return;c.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,mapX,mapZ]};
 c.onpointermove=e=>{if(!drag)return;let f=c.mapScale*Math.min(c.clientWidth/c.width,c.clientHeight/c.height),x=e.clientX-drag[0],y=e.clientY-drag[1];if(Math.hypot(x,y)>4)dragged=true;if(dragged){mapX=clamp(drag[2]-x/f,minX,maxX);mapZ=clamp(drag[3]-y/f,minZ,maxZ);drawMap(c)}};
 c.onpointerup=c.onpointercancel=()=>drag=null;
}
