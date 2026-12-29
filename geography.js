// Original compressed Pune-inspired schematic; not a survey or copied Google Maps.
// Selected reference coordinates from OSM/Mapcarta and public station information.
const GEO = {
  bounds:{minX:-615,maxX:760,minZ:-1240,maxZ:260},
  // Verified anchor coordinates, provided for reference and future map alignment.
  anchors:[
    {name:"Fergusson College",lat:18.52407,lon:73.83883,x:-180,z:-60},
    {name:"Shaniwar Wada",lat:18.51939,lon:73.85535,x:0,z:-26},
    {name:"Garden Vada Pav",lat:18.51688,lon:73.87578,x:210,z:32},
    {name:"Mahatma Phule Mandai",lat:18.51291,lon:73.85630,x:10,z:80},
    {name:"Civil Court / District Court",lat:18.52689,lon:73.85802,x:30,z:-93},
    {name:"Vanaz",lat:18.50710,lon:73.80527,x:-525,z:130},
    {name:"Ramwadi",lat:18.557144,lon:73.909680,x:570,z:-420}
  ],
  source:"https://www.openstreetmap.org/copyright",
  metroSource:"https://punemetrorail.org/project-profile?lang=en-US",
  stations:[
    ["vanaz","Vanaz",-525,130],["anand","Anand Nagar",-450,105],["ideal","Ideal Colony",-385,92],["nalstop","Nal Stop",-315,65],["garware","Garware College",-250,50],["deccan","Deccan Gymkhana",-180,25],["sambhaji","Chhatrapati Sambhaji Udyan",-105,-20],["pmc","PMC",-40,-54],["civil","Civil Court / District Court",30,-133],["mangalwar","Mangalwar Peth",105,-72],["pune","Pune Railway Station",170,-92],["ruby","Ruby Hall Clinic",240,-125],["bund","Bund Garden",310,-160],["yerawada","Yerawada",380,-250],["kalyani","Kalyani Nagar",475,-305],["ramwadi","Ramwadi",570,-420],
    ["pcmc","PCMC",-530,-1170],["tukaram","Sant Tukaram Nagar",-470,-1040],["bhosari","Bhosari (Nashik Phata)",-400,-940],["kasarwadi","Kasarwadi",-360,-825],["phugewadi","Phugewadi",-300,-710],["dapodi","Dapodi",-230,-600],["bopodi","Bopodi",-170,-485],["khadki","Khadki",-110,-370],["range","Range Hill",-60,-280],["shivaji","Shivajinagar",-50,-180],["kasba","Kasba Peth / Budhwar Peth",20,-10],["mandai","Mahatma Phule Mandai",10,91],["swargate","Swargate",50,180]
  ].map(([id,name,x,z])=>({id,name,x,z})),
  lines:{
    aqua:{name:"Aqua Line",color:"#46c5d3",ids:["vanaz","anand","ideal","nalstop","garware","deccan","sambhaji","pmc","civil","mangalwar","pune","ruby","bund","yerawada","kalyani","ramwadi"],underground:[]},
    purple:{name:"Purple Line",color:"#b59bfc",ids:["pcmc","tukaram","bhosari","kasarwadi","phugewadi","dapodi","bopodi","khadki","range","shivaji","civil","kasba","mandai","swargate"],underground:["shivaji","civil","kasba","mandai","swargate"]}
  },
  rivers:[[[ -580, -28],[-360,-24],[-240,-9],[-180,-6],[-128,-22],[-106,-40],[-80,-64],[-40,-78],[0,-85],[30,-80],[72,-65],[130,-52],[177,-71],[244,-112],[315,-167],[372,-205],[493,-246],[630,-231]]],
  roads:[
    // Named, stylized road centre-lines. Shared junction vertices create a connected city.
    {name:"Fergusson College Road",district:"Shivajinagar",width:15,walk:5,busy:1.0,oneway:true,p:[[-192,-150],[-188,-112],[-180,-85],[-180,-60],[-174,-31],[-171,0],[-180,25],[-190,65]]},
    {name:"Jangli Maharaj Road",district:"Shivajinagar",width:15,walk:4.3,busy:.85,oneway:true,p:[[-88,65],[-90,0],[-92,-36],[-90,-85],[-70,-126],[-50,-180]]},
    {name:"Goodluck Chowk / Bhandarkar Road",district:"Deccan",width:13,walk:3.2,busy:.85,p:[[-315,65],[-250,50],[-190,65],[-88,65],[0,80],[10,80],[100,80],[210,80],[260,72]]},
    {name:"Apte Road",district:"Deccan",width:9,walk:2.7,busy:.4,p:[[-218,-105],[-188,-112],[-140,-112],[-132,-70],[-125,-32],[-171,0]]},
    {name:"Ghole Road",district:"Shivajinagar",width:10,walk:3,busy:.5,p:[[-240,-85],[-180,-85],[-90,-85],[-40,-54],[30,-133],[105,-72],[170,-92]]},
    {name:"Senapati Bapat Road",district:"Deccan",width:13,walk:3.5,busy:.52,p:[[-250,50],[-246,-14],[-240,-85],[-218,-105],[-192,-150],[-130,-210],[-60,-280]]},
    {name:"Karve Road",district:"Deccan / Kothrud",width:15,walk:3.5,busy:.7,p:[[-525,130],[-450,105],[-385,92],[-315,65],[-250,50],[-180,25],[-105,-20],[-90,0]]},
    {name:"Laxmi Road",district:"Old City",width:6.8,market:true,walk:2.1,busy:.8,p:[[-180,25],[-90,0],[-31,15],[0,38],[20,42],[100,40],[210,32],[260,24]]},
    {name:"Shivaji Road",district:"Shaniwar Peth",width:11,walk:2.5,busy:.8,p:[[30,-133],[4,-80],[0,-55],[0,-26],[0,-2],[0,38],[0,80]]},
    {name:"Bajirao Road",district:"Shukrawar Peth",width:10,walk:2.2,busy:.55,p:[[-40,-54],[-31,15],[-28,65],[-15,116],[50,180]]},
    {name:"Tilak Road",district:"Shukrawar Peth",width:13,walk:3,busy:.65,p:[[-190,65],[-108,110],[-15,116],[22,120],[100,160],[210,118],[270,125]]},
    {name:"Mahatma Phule Mandai Road",district:"Mandai",width:6.2,market:true,walk:2.5,busy:.75,p:[[-28,65],[0,80]]},
    {name:"Nana Peth / Laxmi Road",district:"Nana Peth",width:7.8,walk:2.2,busy:.65,p:[[105,-72],[100,0],[100,40],[100,80],[100,160],[115,220]]},
    {name:"Rasta Peth Road",district:"Rasta Peth",width:6.4,market:true,walk:2.65,busy:.88,p:[[170,-92],[155,-35],[100,0],[76,-3],[51,-5],[40,-2],[0,-2]]},
    {name:"Shaniwar Wada Gate Lane",district:"Shaniwar Peth",width:7.5,walk:2.65,busy:.72,p:[[0,-26],[-24,-20],[-58,-9],[-90,0]]},
    {name:"Mahatma Gandhi Road",district:"Camp",width:13,walk:3.7,busy:.86,p:[[240,-125],[219,-46],[210,32],[210,80],[210,118],[196,190]]},
    {name:"East Street",district:"Camp",width:11,walk:3.4,busy:.65,p:[[270,-105],[260,24],[260,72],[270,125],[266,210]]},
    {name:"Moledina Road",district:"Camp",width:13,walk:3,busy:.7,p:[[155,-35],[219,-46],[260,24]]},
    {name:"Nagar Road",district:"Viman Nagar",width:16,walk:5,busy:.86,p:[[570,-420],[610,-420],[705,-420],[747,-420]]},
    {name:"Airport Road",district:"Lohegaon",width:14,walk:4,busy:.8,p:[[610,-420],[576,-495],[570,-565],[560,-630],[560,-671],[628,-671],[701,-671],[701,-636],[560,-630]]},
    {name:"Kalyani Nagar Link",district:"Kalyani Nagar",width:11,walk:4,busy:.76,p:[[475,-305],[475,-260],[505,-260],[541,-260],[578,-260],[570,-420]]},
    {name:"Station Road",district:"Pune Station",width:14,walk:3.2,busy:.8,p:[[30,-133],[105,-72],[170,-92],[240,-125],[310,-160],[380,-250],[475,-305],[570,-420]]},
    {name:"Old Mumbai–Pune Road",district:"Pimpri–Chinchwad",width:16,walk:3,busy:.65,p:[[-530,-1170],[-470,-1040],[-400,-940],[-360,-825],[-300,-710],[-230,-600],[-170,-485],[-110,-370],[-60,-280],[-50,-180],[-70,-126],[30,-133]]},
    {name:"Kasba Peth Lane",district:"Kasba Peth",width:5.8,market:true,walk:2.45,busy:.82,p:[[-40,-54],[-13,-62],[18,-66],[47,-60],[68,-44],[76,-3]]},
    {name:"Rasta Peth Market Lane",district:"Rasta Peth",width:6,market:true,walk:2.3,busy:.85,p:[[100,40],[141,38],[159,19],[155,-35]]},
    {name:"Swargate / Satara Road",district:"Swargate",width:16,walk:3,busy:.65,p:[[10,80],[10,91],[22,120],[50,180],[115,220],[196,190],[266,210]]}
  ]
};
