// One Web Audio graph, opened by a user gesture. Audio is optional for simulation.
const cityAudio=(()=>{
 let ctx,out,fx,engine,track,stepIndex=0,block=false,active=false;
 const clips={},loading=new Set(),prefs={effects:1,music:.75};
 try{
  let stored=JSON.parse(localStorage.getItem('pune-mixer')||'{}');
  for(let k in prefs)if([0,.25,.5,.75,1].includes(stored[k]))prefs[k]=stored[k]
 }catch{}
 musicOn=prefs.music>0;
 function set(key,v){
  prefs[key]=v;musicOn=prefs.music>0;
  try{localStorage.setItem('pune-mixer',JSON.stringify(prefs))}catch{}
  unlock();sync()
 }
 function options(){
  let buttons=[];
  for(let k of ['effects','music']){
   let label=k==='effects'?'Effects':'Music';
   buttons.push([label+' · '+(prefs[k]?prefs[k]*100+'%':'Off'),()=>{
    workPanel(label,k==='effects'?'Footsteps, jumping, engines and impacts':'Clubs, shopping and walks',[0,.25,.5,.75,1].map(v=>[(prefs[k]===v?'✓  ':'')+(v?v*100+'%':'Off'),()=>{set(k,v);options()}]))
   }])
  }
  buttons.push(['Mute all',()=>{set('effects',0);set('music',0)}],['Restore defaults',()=>{set('effects',1);set('music',.75)}]);
  workPanel('Sound','Choose a volume. This browser remembers your settings.',buttons)
 }
 function gain(dest,amount=0){
  let g=ctx.createGain();g.gain.value=amount;g.connect(dest);return g
 }
 function slide(param,v,seconds=.055){
  if(param.lastGoal===v)return;
  param.lastGoal=v;param.setTargetAtTime(v,ctx.currentTime,seconds)
 }
 function loadClip(name){
  if(clips[name]||loading.has(name)||typeof soundBank==='undefined')return;
  loading.add(name);
  const data=atob(soundBank[name]),raw=new Uint8Array(data.length);
  for(let i=0;i<data.length;i++)raw[i]=data.charCodeAt(i);
  ctx.decodeAudioData(raw.buffer,b=>{clips[name]=b},()=>console.warn('Audio decode unavailable',name))
 }
 function unlock(){
  if(document.hidden||block)return;
  try{
   if(!ctx){
    const AudioAPI=window.AudioContext||window.webkitAudioContext;
    if(!AudioAPI)return;
    ctx=new AudioAPI();out=gain(ctx.destination);fx=gain(out,prefs.effects);
    const silence=ctx.createBufferSource();silence.buffer=ctx.createBuffer(1,1,ctx.sampleRate);silence.connect(out);silence.start();
    loadClip('shoes');loadClip('crash');loadClip('idle')
   }
   if(ctx.state!=='running')ctx.resume().catch(()=>{})
  }catch(e){block=true;console.warn('Sound unavailable',e)}
 }
 function sample(name,offset,length,rate,amplitude,delay=0){
  if(!clips[name]||!prefs.effects||!active||!ctx||block)return;
  const s=ctx.createBufferSource(),env=gain(fx),t=ctx.currentTime+delay,end=t+length/rate;
  s.buffer=clips[name];s.playbackRate.value=rate;s.connect(env);
  env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(amplitude,t+.006);env.gain.setValueAtTime(amplitude,end-Math.min(.075,length*.32));
  env.gain.linearRampToValueAtTime(0,end);s.start(t,offset,length);s.onended=()=>env.disconnect()
 }
 function thump(hz,amplitude,duration){
  if(!active||!ctx||!prefs.effects||block)return;
  const t=ctx.currentTime,s=ctx.createOscillator(),g=gain(fx);
  s.frequency.setValueAtTime(hz,t);g.gain.setValueAtTime(0,t);s.frequency.exponentialRampToValueAtTime(hz*.39,t+duration);
  g.gain.linearRampToValueAtTime(amplitude,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+duration);
  s.connect(g);s.start();s.stop(t+duration+.01);s.onended=()=>g.disconnect()
 }
 function foot(run){
  const offsets=[.051,.58,1.115,1.612,2.134,2.66,3.22,3.735];
  let indoors=!!(room||metro),pitch=(run?1.16:.97)+(Math.random()-.5)*.1;
  sample('shoes',offsets[stepIndex++%8],run?.235:.315,pitch,(run?.71:.48)*(indoors?.8:1));
  if(run)thump(148,.055,.089)
 }
 function jump(){
  sample('shoes',2.6,.41,1.24,.49);thump(192,.065,.11);
  if(!ctx||!active||block||!prefs.effects)return;
  const t=ctx.currentTime,s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),e=gain(fx);
  s.buffer=air();f.type='bandpass';f.frequency.value=330;f.frequency.linearRampToValueAtTime(1380,t+.27);
  e.gain.linearRampToValueAtTime(.098,t+.117);e.gain.linearRampToValueAtTime(0,t+.36);
  s.connect(f);f.connect(e);s.start(t,0,.37);s.onended=()=>e.disconnect()
 }
 function land(){
  sample('shoes',.565,.38,.88,.73);sample('shoes',1.1,.28,1,.46,.062);thump(165,.18,.2)
 }
 function hit(kick){
  if(!ctx||ctx.state!=='running')return;
  thump(kick?97:142,kick?.21:.154,kick?.156:.106);
  sample('shoes',.55,.29,1.5,.096)
 }
 function crash(severity){
  sample('crash',.026,.2+1.18*severity,1.14-.21*severity,.18+severity*.8);
  thump(127,.06+.29*severity,.1+severity*.27)
 }
 let noise;
 function air(){
  if(!noise){
   noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
   const p=noise.getChannelData(0);for(let i=0;i<p.length;i++)p[i]=Math.random()*2-1
  }
  return noise
 }
 // Two coupled engine harmonics and filtered road noise. No new source per frame.
 function buildMotor(){
  const body=gain(fx),wind=gain(fx),filter=ctx.createBiquadFilter();
  filter.type='lowpass';filter.frequency.value=600;filter.connect(body);
  const rev=ctx.createOscillator(),firing=ctx.createOscillator(),sub=gain(filter,.18);
  rev.type='triangle';rev.connect(gain(filter,.38));firing.type='sine';firing.connect(sub);
  const roll=ctx.createBufferSource(),road=ctx.createBiquadFilter();roll.buffer=air();roll.loop=true;road.type='bandpass';road.Q.value=.55;
  roll.connect(road);road.connect(wind);rev.start();firing.start();roll.start();
  return {body,wind,rev,firing,roll,road,filter}
 }
 function motor(on){
  if(!on){
   if(engine){let m=engine;engine=null;
    slide(m.body.gain,0,.027);slide(m.wind.gain,0,.027);
    if(m.idle)m.idle.stop(ctx.currentTime+.2);
    for(let s of [m.rev,m.firing,m.roll])s.stop(ctx.currentTime+.2);
    m.roll.onended=()=>{m.wind.disconnect();m.body.disconnect()}
   }
   return
  }
  if(!engine)engine=buildMotor();
  let m=engine,type=ride?.type||vehicle.type,bike=type==='scooter',auto=type==='auto',speed=Math.abs(player.speed);
  const push=touchInput.gas||keys.w||keys.arrowup,gear=bike?0:Math.min(4,Math.floor(speed/6.8));
  const rpm=(vehicle?.electric?131:vehicle?.variant==='motorcycle'?98:bike?78:auto?59:type==='jcb'?32:46)+speed*(bike?5:4.3)-gear*17+(push?19:0);
  if(!m.idle&&clips.idle){
   m.idle=ctx.createBufferSource();m.idle.buffer=clips.idle;m.idle.loop=true;
   m.idle.connect(gain(m.filter,3.05));m.idle.start()
  }
  if(m.idle)slide(m.idle.playbackRate,Math.min(2.8,rpm/56+.115),.14);
  slide(m.rev.frequency,rpm,.13);slide(m.firing.frequency,rpm*(auto?2.98:2.01),.092);
  slide(m.filter.frequency,200+rpm*(auto?4:2.5));
  slide(m.body.gain,(vehicle?.electric?.16:1)*(driverView?.88:1)*(.029+Math.min(speed,30)*.0013+(push?.014:0)));
  slide(m.wind.gain,Math.min(.092,speed*.0028));slide(m.road.frequency,300+speed*25)
 }
 let lastWalk=-9;
 function walking(){lastWalk=life.clock}
 function silence(){
  if(!track)return;
  const old=track;track=null;slide(old.g.gain,0,.08);old.s.stop(ctx.currentTime+.46);old.s.onended=()=>old.g.disconnect()
 }
 let bed,wind,siren,loopTime=0;
 function ring(){
  if(!ctx||!active||!prefs.effects)return;
  for(let i of [0,1]){
   let s=ctx.createOscillator(),g=gain(fx),t=ctx.currentTime+i*.139;
   s.frequency.value=i?932:698;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.071,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.5);
   s.connect(g);s.start(t);s.stop(t+.51);s.onended=()=>g.disconnect()
  }
 }
 let environment,chirpAt=0,lastMetro='';
 function honk(type){
  if(!ctx||!active||!prefs.effects)return;
  const t=ctx.currentTime;
  for(const hz of (type==='scooter'?[568,722]:[395,489])){
   let s=ctx.createOscillator(),g=gain(fx);s.type='triangle';s.frequency.value=hz;
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.073,t+.016);
   g.gain.exponentialRampToValueAtTime(.0001,t+.34);s.connect(g);s.start(t);s.stop(t+.36);s.onended=()=>g.disconnect()
  }
 }
 function surroundings(){
  if(!active||!prefs.effects||paused())return;
  if(!environment){
   const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=gain(fx);
   s.buffer=air();s.loop=true;f.type='bandpass';f.Q.value=.52;s.connect(f);f.connect(g);s.start();environment={g,f}
  }
  const wild=room?.wild19,lake=wild&&room.i===2,forest=wild&&[0,1,6].includes(room.i);
  const train=metro?.mode==='train';
  slide(environment.f.frequency,lake?610:forest?275:train?135:weather==='Rain'?1420:300,.4);
  slide(environment.g.gain,lake?.043+.014*Math.sin(life.clock*1.1):forest?.025:train?.061:weather==='Rain'&&!room?.047:0,.26);
  if(train&&metro.state==='open'){
   const id=metro.line+metro.index;if(lastMetro!==id){lastMetro=id;ring()}
  }else lastMetro='';
  if(life.clock<chirpAt)return;
  chirpAt=life.clock+2.7+Math.random()*3.45;
  if((lake||forest)&&time%1440>335&&time%1440<1150){
   const t=ctx.currentTime,s=ctx.createOscillator(),g=gain(fx),p=1660+Math.random()*630;
   s.frequency.setValueAtTime(p,t);s.frequency.exponentialRampToValueAtTime(p*1.56,t+.078);s.frequency.exponentialRampToValueAtTime(p*.89,t+.185);
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.025,t+.032);g.gain.exponentialRampToValueAtTime(.0001,t+.19);s.connect(g);s.start(t);s.stop(t+.21);s.onended=()=>g.disconnect()
  }else if(wild&&room.k==='work'&&player.x>8){thump(537,.025,.025);thump(710,.018,.041)}
 }
 function streetSound(){
  let outdoors=active&&!room&&!metro&&!paused()&&prefs.effects;
  if(!outdoors){
   if(bed){slide(bed.level.gain,0);slide(wind.gain,0);slide(siren.level.gain,0)}
   return
  }
  loadClip('street');
  if(!bed&&clips.street){
   let s=ctx.createBufferSource(),level=gain(fx);s.buffer=clips.street;s.loop=true;s.connect(level);s.start();bed={s,level};
   const airS=ctx.createBufferSource(),low=ctx.createBiquadFilter();wind=gain(fx);
   low.type='lowpass';low.frequency.value=640;airS.buffer=air();airS.loop=true;airS.connect(low);low.connect(wind);airS.start();
   let o=ctx.createOscillator(),g=gain(fx);o.connect(g);o.start();siren={o,level:g}
  }
  if(!bed)return;
  let high=(ride?.view||vehicle&&!driverView)?1:0;
  let hub=dist(player,get('area-pune'))<38||dist(player,get('area-swargate'))<38,quiet=dist(player,get('temple'))<24;
  slide(bed.level.gain,(quiet?.075:hub?.27:busyHour()?.218:.143)*(ride?.41:driverView&&vehicle?.52:1)*(1-high*.24),.5);
  slide(wind.gain,.009+high*.035+(weather==='Rain'?.092:0),.28);
  slide(siren.level.gain,Math.max(0,1-nearestAmbulance/58)*.032,.165);
  if(nearestAmbulance<60)slide(siren.o.frequency,715+237*Math.sin(life.clock*5.6),.04);
  if(life.clock>loopTime&&workNoise>.02){loopTime=life.clock+.18+Math.random()*.31;thump(211,.16*workNoise,.18);sample('crash',.17,.13,1.7,.22*workNoise)}
 }
 let crowdBed;
 function localSound(){
  let level=0;
  if(active&&prefs.effects&&!metro){
   if(room?.local==='market')level=.52;
   else if(!room)level=.34*clamp(1-dist(player,get('mandaiMarket'))/36,0,1);
  }
  if(level&&!crowdBed){
   loadClip('mandai');if(!clips.mandai)return;
   const src=ctx.createBufferSource(),volume=gain(fx);
   src.buffer=clips.mandai;src.loop=true;src.connect(volume);src.start();crowdBed={src,volume}
  }
  if(!crowdBed)return;
  slide(crowdBed.volume.gain,Math.round(level*40)/40,.19);
  if(!level){const old=crowdBed;crowdBed=null;old.src.onended=()=>old.volume.disconnect();old.src.stop(ctx.currentTime+1)}
 }
 function handling(item){
  if(!active||!ctx||!prefs.effects||block)return;
  const pan=item==='tray',t=ctx.currentTime;
  const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=gain(fx);
  src.buffer=air();f.type='bandpass';f.frequency.value=pan?4100:item==='produce'?860:2050;
  src.connect(f);f.connect(g);g.gain.linearRampToValueAtTime(pan?.066:.04,t+.065);
  g.gain.exponentialRampToValueAtTime(.0001,t+(pan?.7:.38));src.start();src.onended=()=>g.disconnect();
  if(pan)for(let hz of [1340,3180]){
   const o=ctx.createOscillator(),e=gain(fx,.032);
   o.frequency.value=hz;o.connect(e);o.start();e.gain.exponentialRampToValueAtTime(.0001,t+.19);o.stop(t+.2);o.onended=()=>e.disconnect()
  }else thump(item==='produce'?165:270,.05,.19)
 }
 function sync(){
  if(!ctx||block)return;
  active=playing&&!document.hidden;
  slide(out.gain,active?.82:0,.028);
  slide(fx.gain,active&&!paused()?prefs.effects:0,.045);
  streetSound();surroundings();localSound();motor(!!(active&&(vehicle||ride)&&!paused()&&prefs.effects));
  let name='',level=0;
  if(active&&musicOn&&prefs.music){
   if(room?.kind==='club'){name=room.theme%2?'pulse':'dance';level=name==='dance'?.63:.54}
   else if(room?.kind==='mall'){name='lobby';level=room.film>0?.065:.205}
   else if(!ride&&!room&&!metro&&!vehicle&&life.clock-lastWalk<4){name='lobby';level=life.clock-lastWalk<1.1?.095:0}
  }
  if(track&&track.name!==name)silence();
  if(!name)return;
  loadClip(name);if(!clips[name])return;
  if(!track){
   const s=ctx.createBufferSource(),g=gain(out);s.buffer=clips[name];s.loop=true;s.connect(g);s.start();track={s,g,name,epoch:ctx.currentTime}
  }
  slide(track.g.gain,level*prefs.music*((paused()||deal) ? .46 : 1),name==='lobby'?.34:.14)
 }
 function toggleMusic(){set('music',prefs.music?0:.75)}
 function reset(){chirpAt=0;lastWalk=-9;stepIndex=0;silence()}
 for(let name of ['pointerdown','touchend','keydown','click'])document.addEventListener(name,unlock,{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{
  if(!ctx||block)return;
  if(document.hidden){active=false;out.gain.cancelScheduledValues(ctx.currentTime);out.gain.value=0;out.gain.lastGoal=0;ctx.suspend().catch(()=>{})}
  else{unlock();sync()}
 });
 // The two club loops share a 120 bpm pulse. Read the playback clock once
 // per scene so menu pauses and slow graphics never shift the dance beat.
 function clubClock(){return track&&track.name!=='lobby'?ctx.currentTime-track.epoch:life.clock}
 function bell14(){
  if(!ctx||!active||!prefs.effects)return;
  for(let [f,a,d] of [[425,.15,1.18],[858,.065,.91],[1107,.045,.68],[1706,.028,.75],[2733,.019,.34],[3461,.016,.2]]){
   let o=ctx.createOscillator(),g=gain(fx),t=ctx.currentTime;
   o.frequency.value=f;g.gain.setValueAtTime(a,t);g.gain.exponentialRampToValueAtTime(.0001,t+4*d);
   o.connect(g);o.start();o.stop(t+4*d);o.onended=()=>g.disconnect()
  }
 }
 return {handling,honk,bell14,hit,ring,clubClock,sync,reset,options,toggleMusic,foot,jump,land,crash,walking,unlock}
})();
