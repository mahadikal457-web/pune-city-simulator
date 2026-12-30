'use strict';
// Regional data lives in regions19.js. Saving offline now covers one complete installation.
const disk19=location.protocol==='file:'||window.singleFile===true;
async function pin19(){
 if(disk19)return;
 if(!window.isSecureContext||!navigator.serviceWorker||!window.caches)
  throw Error('This browser needs HTTPS to save a website. Use the single HTML copy instead.');
 const reg=await navigator.serviceWorker.register('./offline19.js',{scope:'./',updateViaCache:'none'});
 const worker=reg.installing||reg.waiting||reg.active;
 if(!worker)throw Error('The offline installer did not start.');
 if(worker.state!=='activated')await new Promise((resolve,reject)=>{
  function check(){
   if(worker.state==='activated')resolve();
   else if(worker.state==='redundant')reject(Error('A game file could not be saved. The single HTML copy is available below.'))
  }
  worker.addEventListener('statechange',check);check()
 });
 // Recheck the actual cache, including lazy interiors, even after browser storage eviction.
 const list=await new Promise((resolve,reject)=>{
  const ch=new MessageChannel();
  const timeout=setTimeout(()=>reject(Error('Reload the updated game to enable offline saving.')),6000);
  ch.port1.onmessage=e=>{clearTimeout(timeout);resolve(e.data)};
  worker.postMessage('file-list', [ch.port2])
 });
 const cache=await caches.open(list.name);
 const have=new Set((await cache.keys()).map(r=>r.url));
 const missing=list.urls.filter(url=>!have.has(url));
 if(missing.length)await cache.addAll(missing);
 return list.urls.length
}
// Build a portable page only when requested. Use the same source order as build_offline.py.
async function offlineCopy(){
 if(offlineCopy.busy)return;
 offlineCopy.busy=true;
 try{
  toast('Preparing the portable game…');
  async function read(name){
   const r=await fetch('./'+name);
   if(!r.ok)throw Error(name);
   return r
  }
  const text=async name=>(await read(name)).text();
  const page=await text('index.html');
  const png=await (await read('pune.'+'png')).blob();
  const image=await new Promise((ok,fail)=>{
   const reader=new FileReader();
   reader.onload=()=>ok(reader.result);reader.onerror=fail;reader.readAsDataURL(png)
  });
  const js=async name=>'<script>\n'+(await text(name)).replaceAll('</scr'+'ipt','<\\/script')+'\n</scr'+'ipt>';
  const chunks=[];
  let at=0;
  const tags=/<script src="([^"]+)"><\/script>|<link rel="stylesheet" href="([^"]+)">/g;
  for(const m of page.matchAll(tags)){
   chunks.push(page.slice(at,m.index));
   chunks.push(m[1]?await js(m[1]):'<style>'+await text(m[2])+'</style>');
   at=m.index+m[0].length
  }
  chunks.push(page.slice(at));
  const extra=[];
  for(const name of ['rooms184','rail184','shops184','club184','heritage16'])extra.push(await js(name+'.js'));
  extra.push("<script>window.singleFile=true;for(const k of ['rooms','rail','shops','club'])packs184.set(k,'ready')</scr"+"ipt>");
  const html=chunks.join('').replace('<link rel="manifest" href="pune.webmanifest">','')
   .replace('<head>','<head><script>window.singleFile=true</scr'+'ipt>')
   .replace('</bo'+'dy>',()=>extra.join('')+'</bo'+'dy>').replaceAll('pune.'+'png',()=>image);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));
  link.download='Pune_Offline.html';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
 }catch{toast('Could not build the copy. Reconnect and check the hosted game folder.')}
 finally{offlineCopy.busy=false}
}
async function saveOffline(){
 const status=msg=>{
  if(!paused())app18('Offline play',msg,[['Back to downloads',downloads19],['Choose a region',regions19]],null);
  else toast(msg)
 };
 toast('Saving city, interiors and all seven regions…');
 let timer;
 try{
  await Promise.race([pin19(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Saving is taking too long. Try again on Wi-Fi or use the HTML copy.')),60000)})]);
  status('Offline ready · City and 7 regions saved. Reopen this same address in this browser.')
 }catch(e){
  const msg=!navigator.onLine?'Connect once to save the complete city.':e.name==='QuotaExceededError'?'Browser storage is full. Free some space or use the HTML copy.':e.name==='SecurityError'?'Browser storage access is disabled.':e.name==='Error'?e.message:'The browser could not save every game file. Try the single HTML copy.';
  status(msg)
 }finally{clearTimeout(timer)}
}
function downloads19(){
 const text='All 7 regions are included. Start any route now. ';
 if(disk19)return app18('Offline ready',text+(window.singleFile?'This copy works by itself.':'Keep index.html and the extracted game files together.'),[['Choose a region',regions19]],null);
 app18('Offline play',text+'Save this website for offline use or download one HTML file and open it in a browser. Export your save before switching copies.',[
 ['Save whole game offline',saveOffline],['Download Pune_Offline.html',offlineCopy]],regions19)
}
