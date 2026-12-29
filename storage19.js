'use strict';
const removed19=new Set(),cache19='pune-regions-19-'+new URL('./',location.href).href;
async function pin19(i){
 await navigator.serviceWorker.register('./offline19.js',{scope:'./'});
 await navigator.serviceWorker.ready;
 const c=await caches.open(cache19);
 let list=i===-1?zones19.map((_,n)=>n):[i];
 await c.addAll(list.map(n=>'zones/'+n+'.js'));list.forEach(n=>removed19.delete(n));
 toast(i===-1?'All regions ready offline':'Saved · '+zones19[i][0])
}
async function downloads19(){
 if(location.protocol==='file:')return app18('Offline ZIP','All seven regions are included on disk. Keep the zones folder next to index.html.',[],regions19);
 if(!navigator.serviceWorker||!window.caches)return app18('Offline play','Use HTTPS or localhost to enable downloads. The complete ZIP works on desktop.',[],regions19);
 try{
  const c=await caches.open(cache19),states=await Promise.all(zones19.map((_,i)=>c.match('zones/'+i+'.js')));
  async function change(i){
   try{
    if(i!==-1&&states[i]){
     await c.delete('zones/'+i+'.js');maps19.delete(i);removed19.add(i);toast('Removed offline copy · Progress kept')
    }else{toast('Saving game data…');await pin19(i)}
    downloads19()
   }catch{toast('Check connection and available storage')}
  }
  app18('Offline downloads',states.filter(Boolean).length+' of 7 saved · Each download includes the city. Removal keeps your progress and current visit.',[
   ['Download all',()=>change(-1)],...zones19.map(([n],i)=>[(states[i]?'Remove · ':'Save · ')+n,()=>change(i)])],regions19)
 }catch{toast('Storage unavailable in this browser')}
}
