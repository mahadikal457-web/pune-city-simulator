// Three.js supplies geometric primitives and frustum tests. The compact renderer
// packs RGB, surface flags and UVs into one attribute to fit integrated GPUs.
let frustum13,contactData,contactBuffer;
function setFrustum(m){
 if(typeof THREE==='undefined')return;
 frustum13??=new THREE.Frustum();
 frustum13.setFromProjectionMatrix(new THREE.Matrix4().fromArray(m));
}
function onScreen(t){
 if(!frustum13)return true;
 return !t.bounds||frustum13.intersectsBox(t.bounds)
}
function propVisible(p){
 if(!frustum13)return true;
 p.viewBall??=new THREE.Sphere(new THREE.Vector3(p.x,5,p.z),10);
 return frustum13.intersectsSphere(p.viewBall)
}
function loadStone(){
 const page=gl.createTexture(),sampler=gl.getUniformLocation(prog,'stone'),ready=gl.getUniformLocation(prog,'detailReady');
 gl.uniform1i(sampler,2);
 function upload(img){
  gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,page);
  if(img){
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);
   gl.generateMipmap(gl.TEXTURE_2D);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
   let filter=gl.getExtension('EXT_texture_filter_anisotropic');
   if(filter)gl.texParameterf(gl.TEXTURE_2D,filter.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(filter.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
   gl.uniform1f(ready,1)
  }else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([152,121,97,255]));
  gl.activeTexture(gl.TEXTURE0)
 }
 upload();let img=new Image();img.onload=()=>upload(img);img.src=window.v14Materials
}
function finish13(a,b,c,d,n,gain=1,x=0,y=0,w=1,h=1){
 if(soft){surface(a,b,c,d,n===2?7:n===7?6:1,gain);return}
 surface(a,b,c,d,n,3+gain,.033+x*.934,.033+y*.934,w*.934,h*.934)
}
function beginContact(){
 if(soft)return;
 if(!contactData){contactBuffer=gl.createBuffer();contactData=new VertexStream()}
 contactData.length=0;
}
function contactShadow(x,z,a,w,d,k){
 if(!contactData||soft)return;
 let C=Math.cos(a),S=Math.sin(a),floor=inYard(x,z)?.099:.075;
 for(let i of [-1,1])for(let [u,v] of [[-i,-i],[i,-i],[i,i]])
  contactData.push(x+C*w*u+S*d*v,floor,z-S*w*u+C*d*v,10+k,u,v)
}
function drawContact(){
 if(!contactData?.length)return;
 bind(contactBuffer);gl.bufferData(gl.ARRAY_BUFFER,contactData.view(),gl.DYNAMIC_DRAW);
 gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.depthMask(false);gl.drawArrays(gl.TRIANGLES,0,contactData.length/6);
 gl.depthMask(true);gl.disable(gl.BLEND)
}
// Courtyard wall, Dilli Darwaza and timber gallery. Local u points towards +Z.
function rampart(x,y,z,a,w,h,g=1){
 let {pt}=model(x,z,a),nx=Math.ceil(w/3.8),ny=Math.ceil(h/3.15);
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
  let l=w*(i/nx-.5),r=l+w/nx,b=y+h*j/ny,t=b+h/ny;
  finish13(pt(l,b,0),pt(r,b,0),pt(r,t,0),pt(l,t,0),2,g*(1.24+.08*Math.sin(i*15+j)))
 }
}
function delhiGate(){
 let {pt,B}=model(5.43,-28,-Math.PI/2);
 // Projecting gallery, individually recessed timber bays and scalloped architraves.
 for(let s of [-1,1]){
  B(6.66*s,0,.07,.85,11.06,.26,'9f633e');
  for(let k=0;k<14;k++){
   let u=6.65*s,y=k*.77;
   finish13(pt(u-.44,y,.212),pt(u+.44,y,.212),pt(u+.44,y+.75,.212),pt(u-.44,y+.75,.212),2,1.55,.28,.04,.42,.42)
  }
  for(let h of [.18,3.21,4.82,6.94])B(6.51*s,h,.19,1.11,.15,.47,'ce9665');
  for(let z of [.09,.22])B(s*2.34,.12,z,.23,3.28,.22,'b87b4d')
 }
 for(let j=0;j<3;j++){
  let r=2.0+j*.18;
  function arc(i,k){let a=i*Math.PI/32;return pt((r+k)*Math.cos(a),3.32+(r+k)*.868*Math.sin(a)+.5*Math.pow(Math.sin(a),12),.14+.052*j)}
  for(let i=0;i<32;i++)quad(arc(i,0),arc(i+1,0),arc(i+1,.16),arc(i,.16),color(['6b3a22','aa6a44','dfaa71'][j]))
 }
 for(let i=-7;i<=7;i++){
  let u=i*.8;
  B(u,6.61,.39,.178,.55,.61,'60311f');
  B(u,6.92,.55,.28,.19,.81,'ba7142')
 }
 for(let y of [7.11,7.24,10.62])B(0,y,.51,12.5,.13,1.41,'67321c');
 for(let i=0;i<7;i++){
  let u=-5.16+i*1.72;
  B(u,7.33,.622,1.73,3.29,.13,'3c1f18');
  surface(pt(u-.86,7.32,.70),pt(u+.86,7.32,.70),pt(u+.86,10.63,.70),pt(u-.86,10.63,.70),2,1.15,.093+i*.119,.067,.12,.271);
  B(u,7.49,.82,1.73,.59,.09,'67341e');
  for(let n=-4;n<=4;n++)B(u+n*.18,7.6,.89,.045,.63,.046,'cc8850');
  B(u,8.19,.886,1.74,.09,.11,'d6965d')
 }
 for(let i=0;i<=7;i++){
  let u=-6.02+i*1.72;
  B(u,7.22,.86,.15,3.41,.28,'905032');
  for(let y of [7.5,8.22,9.77,10])B(u,y,.89,.258,.126,.356,'cc8956');
  B(u,10.17,.93,.52,.25,.54,'7c3a24')
 }
 for(let i=-21;i<=21;i++)B(i*.317,10.55,1.04,.13,.13,.75,'703b23');
 for(let i=-5;i<5;i++){
  let u=1.46*i;
  finish13(pt(u,10.76,1.65),pt(u+1.46,10.76,1.65),pt(u+1.46,11.43,.02),pt(u,11.43,.02),7,1.04)
 }
}
function bhagwa(){
 if(Math.hypot(player.x-9,player.z+28)>160)return;
 let t=life.clock*3.6;
 const P=(u,v)=>[9+u*(.39*Math.sin(u*11-t)+.23*Math.sin(u*6-t)),16.38-v*2.12+u*(.29*Math.sin(u*6-t)-.87+v*1.89),-28+3.8*u];
 for(let i=0;i<18;i++){let u=i/18,n=u+1/18;quad(P(u,0),P(n,0),P(n,1),P(u,1),shade(color('ff7814'),1.1+.18*Math.sin(11*u-t)))}
}
// Sweep tapered bark along hand-shaped splines. Paired foliage cards retain
// cutout leaves and cast dappled shadows without rotating as the camera turns.
function banyan(x,z,size,variant){
 let random=i=>urbanRand(i+variant*20),s=size,base=variant*.67;
 function branch(points,r0,r1,segments){
  let curve=new THREE.CatmullRomCurve3(points.map(([u,y,v])=>new THREE.Vector3(x+u*s,y*s,z+v*s)));
  let n=segments>3?8:5,g=new THREE.TubeGeometry(curve,segments,1,n,false),p=g.attributes.position,a=g.attributes.normal;
  function pt(i,j){let k=i*(n+1)+j,r=(r0+(r1-r0)*i/segments)*s-1;return [p.getX(k)+r*a.getX(k),p.getY(k)+r*a.getY(k),p.getZ(k)+r*a.getZ(k)]}
  for(let i=0;i<segments;i++)for(let j=0;j<n;j++){
   finish13(pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j),15,1.08,j/n,1-(i+1)/segments,1/n,1/segments)
  }
  g.dispose()
 }
 branch([[0,0,0],[.14,1.3,.045],[-.04,2.54,0],[.22,3.44,.15],[.1,5.94,.4]],.37,.118,5);
 for(let i=0;i<6;i++){
  let a=base+i*2.4,C=Math.cos(a),S=Math.sin(a),reach=1.6+random(i)*1.37,y=4.26+random(i+4)*2.8;
  branch([[0,2.33+random(i)*1.54,0],[C*.84,3.77,S*.63],[C*reach,y,S*reach]],.168,.058,2);
  branch([[.1,.93,.04],[C*.36,.27,S*.34],[C*.61,.14,S*.59]],.135,.047,2);
  function crown(u,b,v,w,h,rot){
   let {pt}=model(x+u*s,z+v*s,rot);
   let l=s*w*.5;
   surface(pt(-l,s*b,-.44),pt(l,s*b,-.44),pt(l,s*(b+h),.47),pt(-l,s*(b+h),.47),3,7.85+.24*random(i+3),.007,0,.986,.581)
  }
  crown(C*reach,y-1.11,S*reach,5.74,3.72,a+.77);
  crown(C*(reach-.72),y-.64,S*(reach-.72),6.16,3.59,a-.92)
 }
}
function plantTrees(){
 if(soft||typeof THREE==='undefined')return;
 for(let i=0;i<9;i++){
  let group=trees.filter(t=>Math.max(0,Math.min(2,Math.floor((t.size-.68)*3)))*3+Math.floor(Math.abs(t.x*7))%3===i);
  instances(group,(x,z)=>banyan(x,z,.785+Math.floor(i/3)*.269,i))
 }
}
// A single set of shop dimensions drives the sign, threshold, goods and the upper flats.
// The shop index belongs to the business simulation, independent of facade style.
function flats13(x,z,a,w,d,h,i,idx,solid=false){
 let u=urbanRand(i+91),style=i%5,old=style===0||style===2,base=d*.5;
 let tint=color(['eebab0','e3c488','87b4a9','e9d5b7','b0c4cd','c8805a','cfb397','e4e1c9','a7af81'][i%9]);
 let body=soft?tint:[4+tint[0],tint[1],tint[2]];
 let {pt,B}=model(x,z,a);
 if(solid){
  let odd=Math.abs(Math.sin(a))>.5;
  box(x,0,z,odd?d:w,h,odd?w:d,body,0,true)
 }else B(0,.01,0,w,h,d,body);
 let trim=old?'78513e':'e0d2bc',rail=old?'57382d':'384043';
 let awning=['973b29','305660','b84e29','34465a','8a363d','336358','c67b27'][i%7];
 let stock=food12[idx]?8:idx===22||idx===0?9:[2,18,13,23].includes(idx)?10:11;
 let window=style===0?6:style===2?4:5;
 let glass=soft?'3b5367':[6.21,.31,.37];
 let levels=Math.max(1,Math.floor((h-3.16)/2.68)),rise=(h-3.22)/levels;
 function rect(P,n,l,b,v,width,height,g=1){finish13(P(l,b,v),P(l+width,b,v),P(l+width,b+height,v),P(l,b+height,v),n,g)}
 for(let side=0;side<4;side++){
  let span=side%2?d:w,f=(side%2?w:d)*.5,theta=a+side*Math.PI/2;
  let {pt:P,B:F}=model(x,z,theta);
  if(side===0){
   let half=(w-2.16)/2;
   for(let j of [-1,1]){
    const l=j===1?.88:-.88-half;
    let count=half>4?2:1;
    for(let k=0;k<count;k++)rect(P,stock,l+k*half/count,.16,f+.105,half/count,2.21,.94);
    F((w*.5-.22)*j,.04,f+.129,.3,3.36,.25,trim);
    F(j*.824,0,f+.153,.138,2.42,.26,trim);
    F(j*(.86+half*.5),.11,f+.155,half,.09,.28,'b6a28c')
   }
   let q=P(0,0,f+.246);
   F(0,2.55,f+.11,w*.973,.91,.24,'372b20');
   sign(q[0],2.604,q[2],w*.956,.79,theta,idx);
   F(0,3.446,f+.14,w+.15,.121,.58,trim);
   let N=Math.ceil(w/.43);
   for(let k=0;k<N;k++){
    let l=-w/2+k*w/N,r=l+w/N;
    let cl=k%2===0?awning:i%3?'efd6a2':awning;
    quad(P(l,2.21,f+.956),P(r,2.21,f+.956),P(r,2.57,f+.186),P(l,2.57,f+.186),color(cl));
    quad(P(l,2.071,f+.956),P(r,2.071,f+.956),P(r,2.21,f+.956),P(l,2.21,f+.956),shade(color(cl),.85))
   }
   if(old||style===3){
    for(let k of [-1,1])F(k*(w*.5-.2),3.49,f+.053,.23,h-3.48,.28,trim)
   }
  }else{
   let N=Math.floor(span/3.2);
   for(let j=0;j<N;j++){
    let l=(j+.5)*span/N-span/2;
    rect(P,j===0?13:5,l-.953,j===0?.1:.74,f+.036,1.906,j===0?2.52:1.55,.74)
   }
  }
  let count=Math.max(2,Math.floor(span/(side?3.17:2.52)));
  for(let k=0;k<levels;k++){
   let y=3.49+rise*k,balcony=!side&&(style%2===0||k===0);
   let winH=Math.min(1.93,rise*.7);
   for(let j=0;j<count;j++){
    let m=span*((j+.5)/count-.5),ww=Math.min(window===4?2.2:1.67,span/count*.84);
    if(side===0&&style===4){
     F(m,y+.28,f+.044,ww,winH,.105,glass);
     F(m,y+.28,f+.117,.071,winH,.08,'cbc8af')
    }else rect(P,window,m-ww/2,y+.28,f+.045,ww,winH,.92+.14*urbanRand(i+j+k));
   }
   if(side!==0)continue;
   if(balcony){
    let len=w*(style===2?.74:.91);
    F(0,y-.028,f+.42,len,.168,1.09,trim);
    F(0,y+.934,f+.939,len,.088,.087,rail);
    for(let j=0;j<=Math.ceil(len*3);j++){
     let l=len*(j/Math.ceil(len*3)-.5);
     quad(P(l-.021,y+.069,f+.938),P(l+.021,y+.069,f+.938),P(l+.021,y+.93,f+.938),P(l-.021,y+.93,f+.938),color(rail))
    }
    for(let j of [-1,1])F(j*len*.5,y+.12,f+.53,.07,.92,.08,rail);
    if((i+k)%3===0){
     for(let j=0;j<3;j++){
      let l=len*.17+j*.51-1;
      quad(P(l,y+.35,f+1),P(l+.448,y+.36,f+1),P(l+.448,y+1,f+.92),P(l,y+.975,f+.92),color(['fff6df','9b3439','354f71','e29736','f3c290'][(i+j)%5]))
     }
    }else if(k===0){
     for(let j of [-1,1]){
      let l=j*len*.36;
      F(l,y+.13,f+.67,.49,.37,.38,'b06142');
      surface(P(l-.66,y+.43,f+.76),P(l+.66,y+.43,f+.76),P(l+.66,y+1.29,f+.51),P(l-.66,y+1.29,f+.51),3,.93,0,0,1,.41)
     }
    }
   }else F(0,y+winH+.31,f+.16,w*.93,.121,.51,trim);
   if(!old&&k===0){
    let l=-w*.5+.83;
    F(l,y+1.95,f+.269,.88,.553,.48,'beb9a5');
    for(let j=0;j<5;j++)F(l,y+2.03+j*.084,f+.528,.64,.03,.025,'4d504b')
   }
  }
 }
 B(0,h,0,w+.28,.184,d+.39,trim);
 if(old){
  for(let j=0;j<5;j++){
   let l=(w+.69)*(j/5-.5),r=l+(w+.69)/5;
   finish13(pt(l,h-.074,base+.69),pt(r,h-.074,base+.69),pt(r,h+.83,base-.89),pt(l,h+.83,base-.89),7,1.16)
  }
 }else if(!solid&&u>.41)B(1.4,h+.22,-1,1.48,1.4,1.45,'374144')
}
// Close-range trim, lamp housings, number plates and rain guards.
function vehicle13(v,m,near){
 let {B,pt,loft}=m,chrome='c4c1b5',tire='171722',bright=[2.32,.9,.6],red=v.braking?'ff3924':'a51918';
 const plate=(u,y,z,w,cl)=>{
  let dir=Math.sign(z),h=w*.283;
  B(u,y,z,w,h,.032,cl);
  if(!near)return;
  for(let i=0;i<8;i++){
   let l=u+(i-3.5)*w*.103;
   B(l,y+.24*h,z+.021*dir,.015,.52*h,.008,tire);
   if(i%3!==2)B(l+.008,y+.24*h,z+.021*dir,.024,.014,.008,tire)
  }
 };
 const disc=(u,y,z,r,c)=>{
  let p=(i)=>pt(u+r*Math.sin(i*Math.PI/7),y+r*Math.cos(i*Math.PI/7),z);
  for(let i=0;i<14;i++)tri(pt(u,y,z),p(i),p(i+1),typeof c==='string'?color(c):c)
 };
 if(v.type==='auto'){
  for(let s of [-1,1]){
   B(.744*s,.739,-.027,.105,.042,1.339,chrome);
   B(.766*s,1.816,.35,.057,.13,1.97,'191b21');
   B(.77*s,.967,1.129,.042,.033,.71,'f1b62d');
   B(.74*s,1.06,-.958,.064,.052,.916,'ffb40d');
   disc(.467*s,.859,-1.399,.152,tire);disc(.467*s,.859,-1.413,.128,chrome);
   disc(.467*s,.859,-1.424,.103,bright);
   B(.63*s,.6,1.488,.117,.083,.05,'ff9325');
   if(!near)continue;
   B(.764*s,1.227,-.97,.04,.611,.044,chrome);
   B(.873*s,1.422,-.99,.238,.032,.052,'22252b');
   B(.961*s,1.446,-.99,.143,.205,.116,tire);
   B(.962*s,1.467,-.925,.111,.153,.014,chrome);
   B(s*.751,.916,-1.23,.114,.093,.095,'ff9a1a');
   B(.779*s,.481,1.294,.025,.055,.37,chrome);
   for(let j=0;j<3;j++)B(.418*s,.81+j*.062,1.463,.237,.018,.03,tire)
  }
  B(0,1.91,-1.222,1.36,.051,.22,'30281d');
  B(0,1.171,-1.392,1.34,.025,.046,chrome);
  B(0,.386,1.472,1.45,.103,.11,'292729');
  B(0,.413,1.537,1.47,.027,.025,chrome);
  B(0,1.09,1.436,1.21,.039,.036,'eeb43e');
  B(0,.71,-1.382,.371,.182,.053,'181925');
  for(let i=0;i<3;i++)B(0,.744+.044*i,-1.414,.332,.015,.021,'969ca0');
  loft([0,.49,-1.362,.154,.302],[0,.592,-1.362,.179,.317],'161721');
  loft([0,.592,-1.362,.179,.317],[0,.65,-1.362,.148,.239],'272835');
  plate(0,1.026,-1.43,.405,'ffd358');plate(0,.488,1.502,.47,'ffca32');
 }else if(v.type==='car'){
  for(let s of [-1,1]){
   B(s*.97,.315,0,.062,.064,2.03,tire);B(.925*s,1.012,.113,.079,.046,2.663,chrome);
   B(s*.692,.79,-2.131,.392,.041,.033,bright);
   B(s*.671,.759,2.128,.459,.07,.03,red);
   B(s*.34,.727,2.125,.245,.032,.035,chrome);
   if(near){
    for(let k of [-1,1]){
     let low=.15+k*1.268,high=.18+k*.81;
     quad(pt(s*.984,1.036,low-.064),pt(s*.984,1.036,low+.064),pt(s*.832,1.648,high+.06),pt(s*.832,1.648,high-.06),color(v.c));
     B(s*.336,.421,2.073,.191,.083,.102,tire)
    }
    B(1.036*s,1.133,-.687,.147,.078,.029,chrome)
   }
  }
  B(0,.65,2.137,.614,.035,.025,chrome);
  B(0,.398,-2.115,1.76,.06,.043,tire);
  B(0,.817,-2.1,1.005,.151,.055,tire);
  for(let y=0;y<3;y++)B(0,.849+.049*y,-2.132,.976,.011,.012,chrome);
  B(0,1.471,1.338,.405,.056,.045,red);
  plate(0,.512,2.15,.498,'e9e6d9');plate(0,.576,-2.152,.505,'ebeacc')
 }else if(v.type==='scooter'){
  for(let s of [-1,1]){
   B(.324*s,.424,.513,.026,.063,.585,'dad1b4');
   B(.32*s,1.21,-.623,.024,.235,.023,chrome);
   B(.32*s,1.43,-.632,.144,.095,.043,tire);
   if(near)B(.318*s,1.447,-.602,.111,.065,.013,chrome)
  }
  loft([0,.492,-.776,.132,.338],[0,.669,-.776,.111,.201],v.c);
  B(.245,.299,.729,.134,.108,.544,'4d5356');B(.245,.32,1.012,.08,.061,.044,'242932');
  B(0,.92,.828,.503,.053,.074,chrome);
  plate(0,.469,1.034,.274,'faf3de')
 }
}
function bus13(v){
 const {B,pt}=model(v.x,v.z,v.a);
 for(let s of [-1,1]){
  B(1.343*s,1.515,0,.051,1.39,8.715,'243344');
  B(1.35*s,1.319,0,.059,.135,8.95,'efe4bb');
  B(1.347*s,.561,0,.065,.196,8.96,v.variant==='school'?'202124':'45ba78');
  for(let k=-3;k<=3;k++){
   B(1.38*s,1.624,1.214*k,.051,1.16,1.14,soft?'526772':[6.25,.36,.4]);
   B(1.415*s,2.39,1.214*k,.027,.038,1.14,'253742')
  }
  B(0,1.545,s*4.563,2.31,1.28,.048,soft?'51677d':[6.24,.345,.378]);
  B(0,2.789,s*4.597,2.24,.36,.057,'1b242b');
  B(0,.37,s*4.503,2.612,.289,.13,'253432');
  B(s*1.417,2.32,-4.41,.21,.412,.174,'1f292d');
  for(let k of [-1,1]){
   B(s*1.015,.961,k*4.558,.33,.107,.052,k===1?'ec4829':[2.13,.81,.317]);

   if(!soft)for(let r of [.472,.283,.14])for(let j=0;j<14;j++){
    let a=j*Math.PI/7,b=a+Math.PI/7;
    let u=s*(1.515-r*.03),C=t=>pt(u,.519+Math.cos(t)*r,2.8*k+Math.sin(t)*r);
    tri(pt(u,.519,2.8*k),C(a),C(b),color(r>.4?'191e25':r>.2?'b3bac4':'4f5b61'))
   }
  }
 }
 B(0,3.25,1.07,1.879,.223,3.59,'c9cbbc')
}
function streetKitchen(x,z,a,i){
 let {B,pt,loft}=model(x,z,a);
 contactShadow(x,z,a,2.24,1.64,.59);
 let aw=['862924','b05626','175647','1d4260','b72e3e'][i%5];
 for(let j=0;j<12;j++){
  let l=(j-6)*.266,r=l+.266;
  let tint=color(j%2?'fff1cc':aw);
  quad(pt(l,2.62,1.37),pt(r,2.62,1.37),pt(r,3.044,-.36),pt(l,3.044,-.36),tint);
  quad(pt(l,2.359,1.37),pt(r,2.359,1.37),pt(r,2.62,1.37),pt(l,2.62,1.37),tint)
 }
 finish13(pt(-1.137,.26,.818),pt(1.137,.26,.818),pt(1.137,1.127,.818),pt(-1.137,1.127,.818),12,.91);
 for(let j of [-1,1]){
  B(.853*j,2.176,.94,.021,.439,.021,'3d3735');
  loft([.853*j,2.172,.94,.128,.128],[.853*j,2.35,.94,.051,.051],aw);
  loft([.853*j,2.074,.94,.052,.052],[.853*j,2.173,.94,.066,.066],[2.72,.89,.4])
 }
 for(let j=0;j<5;j++){
  let u=j*.145-.375;
  loft([u,1.272,.77,.049,.049],[u,1.421,.77,.061,.061],'ecdec4')
 }
 loft([.72,1.266,.66,.203,.185],[.72,1.724,.66,.197,.188],'989a92');
 loft([.72,1.725,.66,.222,.214],[.72,1.804,.66,.074,.067],'cac8ae')
}
// Keep a fixed number of nearby light sources on the GPU. Falloff goes to
// zero before a distant light is discarded. No extra geometry passes at night.
let pool13=[];
const lights13=new Float32Array(32);
function updateNight13(){
 if(dayState>.997)return;
 if(!pool13.length)pool13=[
  ...lamps.map(p=>({p,h:4.27,w:1.14})),
  ...fronts.map(p=>({p,h:2.48,w:.74})),
  ...vendorSpots.map(p=>({p,h:2.12,w:.64}))
 ];
 const candidates=[];
 for(let l of pool13){
  let d=(l.p.x-player.x)**2+(l.p.z-player.z)**2;
  if(d<1100&&!l.p.site?.gone){l.d=d/l.w;candidates.push(l)}
 }
 candidates.sort((a,b)=>a.d-b.d);
 lights13.fill(0);
 for(let i=0;i<8&&i<candidates.length;i++){
  let {p,w,h,d}=candidates[i];
  lights13.set([p.x,h,p.z,w*Math.min(1,Math.max(0,1-d/1000))],4*i)
 }
 gl.uniform4fv(sunlight.nearby,lights13)
}
// Extra surfaces in walk-in businesses fit around the original counters and chairs.
function interior13(shop){
 if(soft)return;
 let stock=room.books?9:!shop?8:[2,18,13,23].includes(room.idx)?10:11;
 for(let j=-2;j<2;j++)for(let k=-2;k<2;k++){
  let x=j*3.5,z=k*4.5,y=.006;
  finish13([x,y,z],[x+3.5,y,z],[x+3.5,y,z+4.5],[x,y,z+4.5],room.salon?12:14,room.salon?.92:1.19)
 }
 for(let s of [-1,1]){
  let {pt,B}=model(6.78*s,0,-Math.PI*s/2);
  for(let k=-2;k<=2;k++){
   let u=3.48*k;
   if(!room.salon&&(!shop||Math.abs(k)>1)){
    finish13(pt(u-1.54,.81,.027),pt(u+1.54,.81,.027),pt(u+1.54,3.62,.027),pt(u-1.54,3.62,.027),shop?stock:4,1.04)
   }
   B(u-1.68,0,.054,.121,4.48,.122,'805035');
   B(u,3.95,.09,3.54,.19,.174,'704730')
  }
  B(0,.04,.058,17.65,.19,.089,'694231');
  B(0,4.36,2.68,17.62,.16,.29,'7e5337');
  for(let z of [-5.2,-.62,4.1]){
   let x=3.94*s;
   box(x,3.52,z,.032,.96,.032,'302922');
   tube(ring(x,3.26,z,.4,.4,16),ring(x,3.66,z,.147,.147,16),'b7793e');
   tube(ring(x,3.206,z,.12,.12,12),ring(x,3.268,z,.36,.36,12),'fff2c1')
  }
 }
 for(let k=-2;k<=2;k++){
  let x=k*2.34;
  finish13([x-1.154,.038,-4.28],[x+1.154,.038,-4.28],[x+1.154,1.116,-4.28],[x-1.154,1.116,-4.28],12,1.06);
  if(!room.salon)finish13([x-1.147,.16,-8.677],[x+1.147,.16,-8.677],[x+1.147,2.68,-8.677],[x-1.147,2.68,-8.677],stock,.84)
 }
 box(0,1.063,-4.254,11.78,.049,.062,'fbc869')
}
