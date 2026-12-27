// WebGL 1 renderer. PCF uses a colour depth target so depth-texture extensions are optional.
const streetVS=`
attribute vec3 p,c;attribute vec4 offset;
uniform mat4 vp; uniform vec3 eye;
varying vec3 col,world;varying float fog;
void main(){
 world=p+offset.xyz;
 gl_Position=vp*vec4(world,1.);col=c;
 fog=smoothstep(26.,178.,distance(eye,world));
}`;
const streetFS=`
precision highp float;
uniform sampler2D art,shadeMap;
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
 if(col.r<0.){vec4 paint=texture2D(art,col.gb);if(paint.a<.46)discard;ink=paint.rgb*(-col.r);}
 if(writeDepth>.5){
  float depth=gl_FragCoord.z;
  gl_FragColor=vec4(floor(depth*255.)/255.,fract(depth*255.),0.,1.);return;
 }
 if(street<.5){
  float rim=smoothstep(.02,1.65,world.y);
  float parquet=hash(floor(world.xz*49.));
  float grade=.935+.065*rim;
  if(world.y<.08)grade+=(parquet-.5)*.06;
  gl_FragColor=vec4(ink*daylight*grade,1.);return;
 }
 float wet=climate.z;
 // Fine aggregate and tyre stains in world space, fading out before subpixel shimmer.
 if(world.y>.041&&world.y<.05&&col.r<0.){
  float wear=hash(floor(world.xz*38.));
  ink*=1.+(wear-.5)*.14*(1.-smoothstep(3.,22.,distance(eye,world)));
 }
 float lit=shade(lightCoord(world));
 float glow=max(0.,1.-abs(daylight-.6)*2.);
 vec3 indirect=mix(vec3(.21,.27,.42),vec3(.65,.71,.82),daylight);
 vec3 direct=mix(vec3(.36,.32,.26),vec3(.63,.29,.09),glow)*daylight*lit*(1.-.64*wet);
 bool leaf=col.r<0.&&col.g>.75&&col.b<.25;
 if(leaf)ink=mix(ink,ink*vec3(1.27,.87,.64),climate.w);
 if(world.y<.061&&world.y>.035){
  vec2 x=world.xz;
  float band=sin(x.x*1.9+x.y*.74+sin(x.y*3.))*.16+sin(x.y*.85+sin(x.x*1.9))*.18+.5;
  float shine=wet*smoothstep(.35,.72,band);
  ink*=1.-wet*.23;
  vec3 ray=normalize(eye-world);
  float fres=pow(1.-abs(ray.y),3.);
  vec3 reflected=mix(sky,vec3(1.,.68,.27),.45+.45*sin(x.x*.96+x.y*.31));
  ink=mix(ink,reflected,shine*(.12+.56*fres)*(.5+.5*lit));
 }else if(world.y>3. && col.r>=0. && col.r<.92){
  ink*=.975+.038*hash(floor(world.xz*4.+world.y*3.));
 }
 vec3 result=ink*(indirect+direct);
 if(world.y>.1&&world.y<1.5)result*=.86+.14*smoothstep(.1,1.5,world.y);
 result+=.026*max(ink-.53,vec3(0.))*lit;
 result=mix(vec3(dot(result,vec3(.2126,.7152,.0722))),result,1.04);
 if(col.r>1.3){
  float enabled=step(1.34,col.r);
  result=mix(vec3(.17,.25,.31)+.04*col.g,vec3(1.,.71,.36)*col.g,enabled*(1.-smoothstep(.25,.65,daylight)));
  if(col.r>1.94)result=vec3(1.,.81,.39);
 }
 if(world.y<.25&&world.y>0.)result*=.94;
 gl_FragColor=vec4(mix(result,sky,clamp(fog*(1.+wet*.55),0.,1.)),1.);
}`;
let shadow=null,dayState=1,shadowsEnabled=true,autoShadow=true,weather='Clear',spring=0;
const sunlight={};
function initSun(){
 if(soft)return;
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
  bind(sb);for(let tile of visibleChunks(eye,60))if(!tile.global)gl.drawArrays(gl.TRIANGLES,tile.first,tile.count);
  drawInstances(eye);bind(db);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);
  gl.uniform1f(sunlight.writeDepth,0)
 }
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,tex);gl.activeTexture(gl.TEXTURE0);
 return shadow.ready?1/size:0
}
function outsideFrame(eye,m,w,h){
 const hour=time%1440/60,wet=weather==='Rain'?1:0;
 dayState=clamp(Math.min(hour-5.5,19.6-hour)/2.7,.045,1);
 const sx=clamp((hour-12)*.24,-1.56,1.56),sz=-.63,fade=dayState*(1-.22*wet);
 let sky=[.115+.8*fade,.15+.68*fade,.245+.51*fade];
 $('panorama').style.opacity=.19+.81*fade;
 document.body.classList.toggle('wet',!!wet);
 if(soft){softwareRender(m,eye,w,h);return}
 bind(db);gl.bufferData(gl.ARRAY_BUFFER,dynamic.view(),gl.DYNAMIC_DRAW);
 gl.uniform1f(sunlight.street,1);gl.uniform4f(sunlight.climate,sx,sz,wet,spring);
 let size=quality==='Ultra'?Math.min(2048,gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE)):cap<760?512:cap<1120?768:1024;
 let pixel=shadowsEnabled&&(quality!=='Auto'||autoShadow)&&quality!=='Low'&&dayState>.18?shadowPass(eye,sx,sz,size):0;
 gl.uniform1f(sunlight.stepPCF,pixel);
 gl.viewport(0,0,w,h);gl.uniformMatrix4fv(uVP,false,m);gl.uniform3fv(uEye,eye);gl.uniform3fv(uSky,sky);gl.uniform1f(uDay,dayState);
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 bind(sb);for(const tile of visibleChunks(eye,quality==='Ultra'?247:cap<850?138:195))gl.drawArrays(gl.TRIANGLES,tile.first,tile.count);
 drawInstances(eye);bind(db);gl.drawArrays(gl.TRIANGLES,0,dynamic.length/6);gl.uniform1f(sunlight.street,0)
}
// Draw one shared vertex buffer for each repeated streetside object.
const batches=[];
function instances(points,make){
 if(!points.length)return;
 if(!sunlight.inst){for(let p of points)make(p.x,p.z);return}
 let prev=batch;batch=new VertexStream();make(0,0);
 let mesh=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,mesh);gl.bufferData(gl.ARRAY_BUFFER,batch.view(),gl.STATIC_DRAW);
 batches.push({points,mesh,n:batch.length/6,loc:gl.createBuffer(),data:new Float32Array(points.length*3)});
 batch=prev
}
function drawInstances(eye){
 const {inst,offset}=sunlight;if(!inst||offset<0)return;
 for(let b of batches){
  let n=0;
  for(let p of b.points)if(Math.abs(p.x-eye[0])<115&&Math.abs(p.z-eye[2])<115){b.data[n++]=p.x;b.data[n++]=0;b.data[n++]=p.z}
  if(!n)continue;
  bind(b.mesh);gl.bindBuffer(gl.ARRAY_BUFFER,b.loc);gl.bufferData(gl.ARRAY_BUFFER,b.data.subarray(0,n),gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(offset);gl.vertexAttribPointer(offset,3,gl.FLOAT,false,12,0);inst.vertexAttribDivisorANGLE(offset,1);
  inst.drawArraysInstancedANGLE(gl.TRIANGLES,0,b.n,n/3);
  inst.vertexAttribDivisorANGLE(offset,0);gl.disableVertexAttribArray(offset);gl.vertexAttrib3f(offset,0,0,0)
 }
}
