// Opt-in. Match only the current game files within this installation's scope.
const cacheName='pune-22-modular-'+self.registration.scope;
const root=self.registration.scope;
const urls=new Set(["regions19.js","land19.js","storage19.js","pune.webmanifest","icon192.png","icon512.png","core184.js", "ui184.css", "rail184.js", "rooms184.js", "shops184.js", "club184.js","story183.css","story183.js","rail183.js","places183.js","discover182.js","discover182.css","fleet181.js","phone18.css","phone18.js","home18.js","missions18.js","index.html", "pune.png", "art.js", "assets15.js", "cinema.css", "cinema.js", "city.js", "city17.css", "city17.js", "counter15.js", "districts.js", "encounters.js", "experience.js", "faces.js", "game.js", "garage.js", "geography.js", "halls.js", "heritage.js", "heritage16.js", "hubs17.js", "life.js", "light.js", "menu.js", "metro.js", "motion.js", "navigation.js", "nightlife.js", "pad.js", "paint.js", "people.js", "phone.css", "renderer.js", "renderer16.js", "retail.js", "sidewalk.js", "sound.js", "soundbank.js", "streetlife.js", "streets.js", "style.css", "three.min.js", "traffic.js", "transit.js", "transport17.js", "urban.js", "v14-assets.js", "v16.css", "v16.js", "work.js"].map(name=>new URL(name,root).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll([...urls]);await self.skipWaiting()
})()));
// Retire only this install's predecessor after the new core is complete.
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 await Promise.all(['pune-21-modular-','pune-20-modular-','pune-19.3-modular-','pune-19.2-modular-','pune-19.2-full-','pune-19.2-compact-','pune-19.2-','pune-19-','pune-19.1-','pune-regions-19-'].map(prefix=>caches.delete(prefix+root)))
})()));
self.addEventListener('message',e=>{
 if(e.data==='file-list')e.ports[0].postMessage({name:cacheName,urls:[...urls]})
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=event.request.url===root?root+'index.html':event.request.url;
 if(!urls.has(url))return;
 event.respondWith((async()=>{const store=await caches.open(cacheName);return await store.match(url)||fetch(event.request)})())
});
