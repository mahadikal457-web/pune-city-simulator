document.querySelectorAll('.rolebtn canvas').forEach((c,i)=>{
 const g=c.getContext('2d'),ink=['#ffd06a','#7cc7ff','#84dfc7'][i];
 g.scale(2,2);g.fillStyle=ink+'21';g.beginPath();g.roundRect(0,0,48,48,12);g.fill();
 g.strokeStyle=ink;g.lineWidth=2.1;g.lineCap='round';g.lineJoin='round';
 function path(d){g.stroke(new Path2D(d))}
 if(!i)path('M30 18a6 6 0 1 1 -12 0a6 6 0 1 1 12 0 M13 36v-2q0-7 11-7t11 7v2');
 if(i===1)path('M24 11Q29 15 35 15V23Q35 32 24 37Q13 32 13 23V15Q19 15 24 11Z M24 18L25.7 21.5L29.5 22L26.5 25L27.4 29L24 27L20.6 29L21.5 25L18.5 22L22.3 21.5Z');
 if(i===2)path('M12 29Q12 18 21 17 M27 17Q36 18 36 29 M21 23V15H27V23 M10 29H38V34H10Z M15 27V24M33 27V24')
})
