// WebGL 1 renderer. PCF uses a colour depth target so depth-texture extensions are optional.
const streetVS=`
attribute vec3 p,c;attribute vec4 offset;
uniform mat4 vp; uniform vec3 eye;
varying vec3 col,world;varying float fog;
void main(){
 world=p+offset.xyz;
 gl_Position=vp*vec4(world,1.);col=c;
 fog=smoothstep(45.,290.,distance(eye,world));
}`;
const streetFS=`
#ifdef GL_OES_standard_derivatives
#extension GL_OES_standard_derivatives : enable
#endif
precision highp float;
uniform sampler2D stone;
uniform vec4 nearby[8];
uniform float detailReady;
vec2 repeatUV(vec2 p){return abs(fract(p*.5)*2.-1.);}
vec3 tile(vec2 slot,vec2 p){return texture2D(stone,(slot+.037+.926*repeatUV(p))*.25).rgb;}

uniform sampler2D art,shadeMap,heritageTex;
uniform float visit14,outingClock;
uniform vec3 sky,eye,sun;uniform vec4 climate;
uniform float daylight,writeDepth,street,stepPCF;
varying vec3 col,world;varying float fog;
vec3 lightCoord(vec3 w){
 vec3 d=w-sun;
 return vec3((d.x-d.y*climate.x)/58.,(d.z-d.y*climate.y)/58.,-d.y/100.)+vec3(.5,.5,.77);
}
float shade(vec3 pos){
 if(stepPCF<=0.||pos.x<.006||pos.y<.006||pos.x>.994||pos.y>.994)return 1.;
 float v=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec2 t=texture2D(shadeMap,pos.xy+vec2(float(i),float(j))*stepPCF).rg;
  v+=step(pos.z-.0016,t.r+t.g/255.);
 }
 float a=max(abs(pos.x-.5),abs(pos.y-.5));
 return mix(v/9.,1.,smoothstep(.36,.49,a));
}
float hash(vec2 v){return fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453);}
void main(){
 vec3 ink=col;
 bool detail=col.r< -11.;
 bool crown=!detail&&col.r< -6.5;
 bool sheet=!crown&&col.r < -2.8;
 bool leaf=!sheet&&col.r<0.&&col.g>.75&&col.b<.25;
 bool pane=col.r>6.&&col.r<8.;
 bool plaster=col.r>3.9&&col.r<5.3;
 if(col.r>9.){
  float ao=1.-smoothstep(.05,1.,dot(col.gb,col.gb));
  gl_FragColor=vec4(.044,.034,.066,ao*(col.r-10.));return;
 }
 if(detail)ink=texture2D(heritageTex,col.gb).rgb*(-col.r-12.);
 else if(crown){
  if(writeDepth<.5&&distance(eye,world)<5.5)discard;
  vec2 uv=vec2((col.g-.875)*8.12,(col.b-.0728)*13.89);
  vec4 paint=texture2D(art,col.gb);
  float trim=length(uv*vec2(1.,.94))+.13*(.53-paint.g);
  if(paint.a<.48||trim>.951||uv.y>.45&&paint.g<paint.r*.96)discard;
  ink=paint.rgb*(-col.r-7.);
 }else if(sheet){ink=texture2D(stone,col.gb).rgb*(-col.r-3.);}
 else if(col.r<0.){vec4 paint=texture2D(art,col.gb);if(paint.a<.46)discard;ink=paint.rgb*(-col.r);}
 else if(plaster)ink.r-=4.;
 else if(pane)ink.r-=6.;
 if(writeDepth>.5){
  float depth=gl_FragCoord.z;
  gl_FragColor=vec4(floor(depth*255.)/255.,fract(depth*255.),0.,1.);return;
 }
 // Outings use the same material atlas and lighting clock as the street.
 if(outingClock>0.){
  vec3 normal=vec3(0.,1.,0.);
#ifdef GL_OES_standard_derivatives
  normal=normalize(cross(dFdx(world),dFdy(world)));
#endif
  vec3 ray=normalize(world-eye);
  float distEye=distance(eye,world);
  float dusk=1.-daylight;
  vec3 haze=mix(vec3(.79,.84,.85),vec3(.42,.49,.62),dusk);
  vec3 lit=mix(vec3(.38,.50,.74),vec3(.72,.79,.87)+vec3(.55,.46,.32)*max(dot(normal,normalize(vec3(-.6,1.,.4))),0.),daylight);
  if(col.r>2.8&&col.r<3.1){
   vec2 p=world.xz*vec2(.63,1.8);
   float w=outingClock*.57;
   float n=sin(p.y*4.7+sin(p.x*3.4+w)+w)*.46+sin(p.x*2.1-p.y*7.1-w)*.24+sin(p.y*2.7+p.x+w*.6)*.3;
   float rough=tile(vec2(0.),p*.24+vec2(.0,w*.032)).r-.3;
   float r=abs(ray.y)+.047*n+.11*rough;
   float bank=smoothstep(.025,.14,r+.035*sin(11.*ray.x)+.023*sin(24.*ray.z));
   vec3 lake=mix(vec3(.12,.29,.29),mix(vec3(.53,.74,.79),vec3(.095,.39,.43),smoothstep(.02,.51,r)),bank);
   float glint=pow(max(dot(normalize(vec3(.52,.18,-.8)),vec3(ray.x,-ray.y,ray.z)),0.),28.);
   ink=lake+.072*n+.16*rough+vec3(1.,.88,.59)*glint*(.16+smoothstep(.57,.96,n+rough));
  }else if(pane){
   vec2 uv=vec2(abs(normal.z)>.5?world.x:world.z,world.y);
   vec2 cell=floor(uv/vec2(2.1,3.2)),edge=fract(uv/vec2(2.1,3.2));
   float f=hash(cell);
   float reflectY=ray.y+.06*sin(17.*ray.x+13.*ray.z);
   ink=mix(ink,vec3(.66,.86,.97),.08+.68*smoothstep(-.08,.81,reflectY));
   ink*=.83+.29*f;
   if(edge.x<.027||edge.y<.04)ink*=.47;
   if(f>.69&&edge.y>.23&&edge.y<.85&&edge.x>.12&&edge.x<.88)ink+=vec3(.91,.59,.21)*dusk;
  }else if(col.r>1.4&&col.r<2.7){
   vec2 uv=world.xz;
   bool lawn=col.r<1.97;
   vec3 grit=tile(vec2(0.),uv*.32);
   vec3 stoneInk=tile(vec2(2.,3.),uv*.19);
   float scatter=sin(uv.x*.84+sin(uv.y*.4)*3.)*sin(uv.y*1.6+uv.x*.23);
   ink=vec3(col.r-1.4,col.gb);
   if(lawn)ink*=.61+grit*.82+.33*stoneInk.g+.13*scatter;
   else ink*=.49+.72*stoneInk+.43*grit.r;
  }else if(leaf){
   lit=vec3(1.02,1.03,.93)*(.4+.6*daylight);
  }else if(col.r>0.&&distEye<88.){
   vec2 uv=vec2(abs(normal.z)>.5?world.x:world.z,world.y);
   ink*=.92+tile(vec2(0.),mix(uv,world.xz,abs(normal.y))*.32).r*.26;
   if(ink.r>.86&&ink.g>.64&&ink.b<.53)lit+=dusk*1.35;
  }
  float mist=.23*smoothstep(9.,94.,distEye)+.53*smoothstep(62.,285.,distEye);
  gl_FragColor=vec4(mix(ink*lit,haze,mist),1.);return;
 }
 if(visit14>.5){
  vec3 N=vec3(0.,1.,0.);
#ifdef GL_OES_standard_derivatives
  N=normalize(cross(dFdx(world),dFdy(world)));
#endif
  if(visit14<1.5){
   float sunlit=shade(lightCoord(world));
   float lambert=max(dot(N,normalize(vec3(-.84,1.,.63))),0.);
   if(world.y<.009&&col.r>0.){
    if(ink.g>ink.r)ink*=.68+.57*tile(vec2(0.,0.),world.xz*.28).rgb+.29*hash(floor(world.xz*68.));
    else ink*=.43+.84*tile(vec2(2.,3.),world.xz*.264).rgb;
   }
   vec3 v=ink*(vec3(.65,.68,.77)+vec3(.58,.51,.36)*sunlit*(.22+.78*lambert));
   v=mix(v,vec3(.99,.85,.69),smoothstep(11.,92.,distance(eye,world))*.38);
   gl_FragColor=vec4(v,1.);return;
  }
  float spot=exp(-.064*dot(world.xz-vec2(0.,-9.),world.xz-vec2(0.,-9.)));
  float line=cos(world.z*1.57)*.5+.5;
  float grade=.81+.12*abs(N.y)+.13*line+.24*spot+.07*abs(N.z);
  if(world.y<.018){
   ink*=.92+.08*tile(vec2(2.,3.),world.xz*.35);
   ink+=vec3(.31,.19,.05)*exp(-.51*pow(abs(abs(world.x)-3.7),2.))*line;
  }
  if(ink.r>.9&&ink.g>.72&&world.y>.09)grade+=.095;
  if(detail&&col.g<.5)grade=1.09;
  gl_FragColor=vec4(ink*grade*vec3(1.,.975,.922),1.);return;
 }
 if(street<.5){
  float rim=smoothstep(.02,1.65,world.y);
  float parquet=hash(floor(world.xz*49.));
  float grade=.87+.13*rim;
#ifdef GL_OES_standard_derivatives
  vec3 face=normalize(cross(dFdx(world),dFdy(world)));
  grade*=.91+.13*abs(face.y)+.06*abs(face.z);
#endif
  if(sheet&&world.y<.009){
   float z=mod(world.z+.62,4.0)-2.;
   float x=abs(world.x)-3.94;
   grade+=.23*exp(-.47*(x*x+z*z));
  }
  if(sheet&&world.y>1.)grade+=.13;
  if(world.y<.08)grade+=(parquet-.5)*.06;
  gl_FragColor=vec4(ink*daylight*grade,1.);return;
 }
 vec3 ray=normalize(eye-world);
 vec3 N=vec3(0.,1.,0.);
#ifdef GL_OES_standard_derivatives
 N=normalize(cross(dFdx(world),dFdy(world)));
 if(dot(N,ray)<0.)N=-N;
#endif
 float wet=climate.z;
 float range=distance(eye,world);
 float lod=1.-smoothstep(8.,46.,range);
 vec2 uv=vec2(world.x*N.z-world.z*N.x,world.y);
 bool ground=world.y<.067;
 bool road=world.y>.04&&world.y<.0495;
 bool path=world.y>.010&&world.y<.032;
 if(detailReady>.5){
  if(road||path||world.y<-.045){
   vec2 uv=world.xz;
   vec3 noise=tile(vec2(3.,0.),uv*.093);
   if(road){
    vec3 gravel=tile(vec2(0.),uv*.26);
    float f=gravel.g-.28;
    ink=vec3(.337,.345,.367)+vec3(f*.64)+.25*(noise.g-.8);
    ink*=.954+.044*sin(uv.x*.95+uv.y*.71);
   }else if(path){
    ink=mix(vec3(.64,.55,.48),tile(vec2(1.,0.),uv*.49),.83);
    ink*=.82+.23*noise.g;
   }else ink=tile(vec2(2.,3.),uv*.24)*vec3(1.16,1.095,.99);
  }else if(ground&&world.y>.049&&col.r>.45){
    ink*=.93+.26*(tile(vec2(0.),world.xz*.33).r-.4);
  }else if(plaster){
    ink*=mix(vec3(1.),tile(vec2(3.,0.),uv*vec2(.14,.175))*vec3(1.13,1.24,1.38),.69);
  }
 }
 vec3 l=normalize(vec3(climate.x,1.,climate.y));
 float nl=clamp(dot(N,l),0.,1.);
 float lit=shade(lightCoord(world));
 float dusk=1.-smoothstep(.5,1.,daylight);
 float light=lit*daylight*(1.-.67*wet);
 float hemi=.82+.18*N.y;
 vec3 bounce=mix(vec3(.27,.35,.56),vec3(.70,.765,.884),daylight)*hemi;
 vec3 direct=mix(vec3(.57,.454,.32),vec3(1.03,.43,.12),dusk);
 if(leaf){
  nl=.72;hemi=1.;bounce*=1.12;
  ink*=mix(vec3(.97,1.,.93),vec3(1.29,.89,.64),climate.w);
 }
 if(sheet&&col.b<.5&&col.b>.25&&col.g<.75){
  float on=step(.5,hash(floor(world.xz*.31+world.y*.07)));
  ink+=vec3(1.,.6,.17)*on*dusk*.27;
 }
 float spec=pow(max(0.,dot(N,normalize(ray+l))),26.);
 vec3 result=ink*(bounce+light*(.22+.78*nl)*direct);
 result*=mix(.74,1.,smoothstep(.015,.78,world.y)+float(ground));
 if(!ground&&!leaf&&col.r>=0.){
  result+=direct*light*spec*.123;
  result+=vec3(.085,.092,.1)*pow(max(0.,1.-abs(dot(ray,N))),3.)*daylight;
 }
 if(pane){
  vec3 R=reflect(-ray,N);
  float treeLine=.32+.13*sin(19.*R.z+R.x*5.)+.055*sin(39.*R.x);
  float env=smoothstep(treeLine-.022,treeLine+.042,R.y);
  vec3 reflected=mix(vec3(.08,.13,.145),mix(sky,vec3(.21,.49,.75),smoothstep(.0,.66,R.y)),env);
  vec2 screen=vec2(R.x+R.z*.42,R.y);
  vec3 streetRef=texture2D(art,vec2(.02,.014)+repeatUV(screen*vec2(1.85,1.16))*.212).rgb;
  reflected=mix(reflected,streetRef*vec3(.46,.56,.56),.79*(1.-smoothstep(.24,.73,R.y)));
  result=ink*.39+reflected*vec3(.52,.62,.66)*(.4+.6*daylight)+direct*light*spec*.81;
 }
 if(road){
  vec2 x=world.xz;
  float band=sin(x.x*1.9+x.y*.74+sin(x.y*3.))*.16+sin(x.y*.85+sin(x.x*1.9))*.18+.5;
  float shine=wet*smoothstep(.35,.72,band);
  float fres=pow(1.-abs(ray.y),3.);
  vec3 reflected=mix(sky,vec3(1.,.68,.27),.45+.45*sin(x.x*.96+x.y*.31));
  result=mix(result*(1.-wet*.23),reflected,shine*(.12+.56*fres)*(.5+.5*lit));
  result+=direct*light*spec*(.11+wet*.36);
 }
 if(sheet&&col.b>.50&&col.b<.75||!sheet&&col.r<0.&&col.g>.25&&col.g<.5&&col.b>.75)result=max(result,ink*vec3(.97,.9,.81));
 if(col.r>1.3&&col.r<3.5){
  result=mix(vec3(.17,.25,.31)+.04*col.g,vec3(1.,.71,.36)*col.g,step(1.34,col.r)*dusk);
  if(col.r>1.94)result=vec3(1.14,.92,.55);
 }
 if(daylight<.997){
  float power=(1.-daylight);
  vec3 night=vec3(0.);
  for(int i=0;i<8;i++){
   vec3 v=nearby[i].xyz-world;
   float atten=nearby[i].w*6.5/(2.3+dot(v,v));
   night+=vec3(1.,.645,.295)*atten;
  }
  float arch=1.-smoothstep(.6,5.1,abs(world.x-5.));
  float fan=abs(fract((world.z+28.)*.164)-.5);
  float glow=arch*(1.-smoothstep(15.,22.,abs(world.z+28.)))*smoothstep(.08,1.24,world.y);
  float flood=glow*(.42+1.34*exp(-fan*fan*13.)+.31*sin(world.y*.7));
  night+=vec3(1.,.67,.36)*flood;
  night+=vec3(.17,.183,.205);
  result+=ink*night*power;
  if(col.r<1.31&&col.r>0.8&&col.g<.44&&col.b<.26)result+=ink*power*.66;
  if(ground)result+=power*night*(.042+.104*wet);
 }
 // Soft toe, warm highlights, cool fill and aerial perspective.
 result=1.055*result-.019;
 result+=vec3(.005,.009,.021);
 result-=.28*max(result-.83,0.);
 result=mix(result,sky,clamp((.00075*range+.68*fog)*(1.+wet*.65),0.,1.));
 gl_FragColor=vec4(result,1.);
}`;
let shadow=null,dayState=1,shadowsEnabled=true,autoShadow=true,weather='Clear',spring=0;
const sunlight={};
function initSun(){
 if(soft)return;
 loadStone();sunlight.nearby=gl.getUniformLocation(prog,'nearby[0]');
 for(let k of ['writeDepth','street','climate','sun','stepPCF','shadeMap'])sunlight[k]=gl.getUniformLocation(prog,k);
 sunlight.offset=gl.getAttribLocation(prog,'offset');
 sunlight.inst=gl.getExtension('ANGLE_instanced_arrays');
 gl.uniform1i(sunlight.shadeMap,1);
 const fb=gl.createFramebuffer(),tex=gl.createTexture(),rb=gl.createRenderbuffer();
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
 // Intermediate 768 px shadow textures require clamp sampling in WebGL 1.
 for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 gl.activeTexture(gl.TEXTURE0);
 shadow={fb,tex,rb,size:0};
}
function shadowPass(eye,sx,sz,size){
 const {fb,tex,rb}=shadow;
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
 if(size!==shadow.size){
  gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,size,size,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
  gl.bindTexture(gl.TEXTURE_2D,null);
  gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,size,size);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);
  shadow.size=size;shadow.ready=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE
 }
 if(shadow.ready){
  let x=Math.round(player.x*size/58)*58/size,z=Math.round(player.z*size/58)*58/size;
  gl.uniform3f(sunlight.sun,x,0,z);
  gl.uniformMatrix4fv(uVP,false,new Float32Array([1/29,0,0,0,-sx/29,-sz/29,-.02,0,0,1/29,0,0,-x/29,-z/29,.54,1]));
  gl.viewport(0,0,size,size);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform1f(sunlight.writeDepth,1);
  if(room?.heritage){drawShell14()}else{
  bind(sb);for(let tile of visibleChunks(eye,60))if(!tile.global)gl.drawArrays(gl.TRIANGLES,tile.first,tile.count);
  drawInstances(eye,true)}bind(db);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);
  gl.uniform1f(sunlight.writeDepth,0)
 }
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,tex);gl.activeTexture(gl.TEXTURE0);
 return shadow.ready?1/size:0
}
function outsideFrame(eye,m,w,h){
 const hour=time%1440/60,wet=weather==='Rain'?1:0;
 dayState=clamp(Math.min(hour-5.5,19.6-hour)/2.7,.045,1);
 const sx=clamp((hour-12)*.285,-1.79,1.79),sz=-.84,fade=dayState*(1-.22*wet);
 let sky=[.115+.8*fade,.15+.68*fade,.245+.51*fade];
 $('panorama').style.opacity=.19+.81*fade;
 document.body.classList.toggle('wet',!!wet);
 if(soft){softwareRender(m,eye,w,h);return}
 updateNight13();bind(db);gl.bufferData(gl.ARRAY_BUFFER,dynamic.view(),gl.DYNAMIC_DRAW);
 gl.uniform1f(sunlight.street,1);gl.uniform4f(sunlight.climate,sx,sz,wet,spring);
 let size=quality==='Ultra'?Math.min(2048,gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE)):cap<760?512:cap<1120?896:1536;
 let pixel=shadowsEnabled&&(quality!=='Auto'||autoShadow)&&quality!=='Low'&&dayState>.18?shadowPass(eye,sx,sz,size):0;
 gl.uniform1f(sunlight.stepPCF,pixel);
 gl.viewport(0,0,w,h);gl.uniformMatrix4fv(uVP,false,m);gl.uniform3fv(uEye,eye);gl.uniform3fv(uSky,sky);gl.uniform1f(uDay,dayState);
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 setFrustum(m);bind(sb);for(const tile of visibleChunks(eye,quality==='Ultra'?247:cap<850?138:195))if(tile.global||onScreen(tile))gl.drawArrays(gl.TRIANGLES,tile.first,tile.count);
 drawInstances(eye);bind(db);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);drawContact();gl.uniform1f(sunlight.street,0)
}
// Draw one shared vertex buffer for each repeated streetside object.
const batches=[];
function instances(points,make){
 if(!points.length)return;
 if(!sunlight.inst){for(let p of points)make(p.x,p.z);return}
 let prev=batch;batch=new VertexStream();make(0,0);
 let mesh=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,mesh);gl.bufferData(gl.ARRAY_BUFFER,batch.view(),gl.STATIC_DRAW);
 batches.push({points,src:batch.view().slice(),mesh,n:batch.length/6,loc:gl.createBuffer(),data:new Float32Array(points.length*3)});
 batch=prev
}
function drawInstances(eye,depth=false){
 const limit=depth?49:cap<=800?79:115;
 const {inst,offset}=sunlight;if(!inst||offset<0)return;
 for(let b of batches){
  let n=0;
  for(let p of b.points)if(Math.abs(p.x-eye[0])<limit&&Math.abs(p.z-eye[2])<limit&&(depth||propVisible(p))){b.data[n++]=p.x;b.data[n++]=0;b.data[n++]=p.z}
  if(!n)continue;
  bind(b.mesh);gl.bindBuffer(gl.ARRAY_BUFFER,b.loc);gl.bufferData(gl.ARRAY_BUFFER,b.data.subarray(0,n),gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(offset);gl.vertexAttribPointer(offset,3,gl.FLOAT,false,12,0);inst.vertexAttribDivisorANGLE(offset,1);
  inst.drawArraysInstancedANGLE(gl.TRIANGLES,0,b.n,n/3);
  inst.vertexAttribDivisorANGLE(offset,0);gl.disableVertexAttribArray(offset);gl.vertexAttrib3f(offset,0,0,0)
 }
}
