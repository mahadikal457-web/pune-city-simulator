// Opt-in. Match only the current game files within this installation's scope.
const cacheName='pune-18.2-'+self.registration.scope;
const root=self.registration.scope;
const urls=new Set(["discover182.js","discover182.css","fleet181.js","phone18.css","phone18.js","home18.js","missions18.js","index.html", "pune.png", "art.js", "assets15.js", "cinema.css", "cinema.js", "city.js", "city17.css", "city17.js", "counter15.js", "districts.js", "encounters.js", "experience.js", "faces.js", "game.js", "garage.js", "geography.js", "halls.js", "heritage.js", "heritage16.js", "hubs17.js", "life.js", "light.js", "menu.js", "metro.js", "motion.js", "navigation.js", "nightlife.js", "pad.js", "paint.js", "people.js", "phone.css", "renderer.js", "renderer16.js", "retail.js", "sidewalk.js", "sound.js", "soundbank.js", "streetlife.js", "streets.js", "style.css", "three.min.js", "traffic.js", "transit.js", "transport17.js", "urban.js", "v14-assets.js", "v16.css", "v16.js", "work.js"].map(name=>new URL(name,root).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll([...urls]);await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=event.request.url===root?root+'index.html':event.request.url;
 if(!urls.has(url))return;
 event.respondWith((async()=>{
  try{return await fetch(event.request)}
  catch(err){return (await (await caches.open(cacheName)).match(url))||Response.error()}
 })())
});
