// Depth-tested CPU fallback for browsers without WebGL. Reuse pixels and reciprocal depths.
let pixels,rgba,depth;
function softwareRender(m,eye,w,h,world=true){
 if(!pixels||pixels.width!==w||pixels.height!==h){
  pixels=ctx2.createImageData(w,h);rgba=new Uint32Array(pixels.data.buffer);depth=new Float32Array(w*h)
 }
 depth.fill(0);
 const landscape=!!room?.wild19;
 if(world||landscape)rgba.fill(0);else rgba.fill(0xffe3bd8b);
 const U=new Float64Array(4),V=new Float64Array(4);
 const px=new Float64Array(4),py=new Float64Array(4),pz=new Float64Array(4);
 let source=ink;function raster(a,b,c,cl,gain,fog){
  const x=px[a],y=py[a],z=pz[a],dx=px[b]-x,dy=py[b]-y,ex=px[c]-x,ey=py[c]-y,det=dx*ey-dy*ex;
  if(Math.abs(det)<.04)return;
  let lo=Math.max(0,Math.ceil(Math.min(y,py[b],py[c]))),hi=Math.min(h-1,Math.floor(Math.max(y,py[b],py[c])));
  let zx=((pz[b]-z)*ey-(pz[c]-z)*dy)/det,zy=(dx*(pz[c]-z)-ex*(pz[b]-z))/det;
  let ux,uy,vx,vy;
  if(gain){
   ux=((U[b]-U[a])*ey-(U[c]-U[a])*dy)/det;uy=(dx*(U[c]-U[a])-ex*(U[b]-U[a]))/det;
   vx=((V[b]-V[a])*ey-(V[c]-V[a])*dy)/det;vy=(dx*(V[c]-V[a])-ex*(V[b]-V[a]))/det
  }
  for(let j=lo;j<=hi;j++){
   let l=1e6,r=-1e6;
   if(dy&&((j>=y&&j<=py[b])||(j<=y&&j>=py[b])))l=r=x+(j-y)*dx/dy;
   if(ey&&((j>=y&&j<=py[c])||(j<=y&&j>=py[c]))){let u=x+(j-y)*ex/ey;l=Math.min(l,u);r=Math.max(r,u)}
   if(ey!==dy&&((j>=py[b]&&j<=py[c])||(j<=py[b]&&j>=py[c]))){let u=px[b]+(j-py[b])*(ex-dx)/(ey-dy);l=Math.min(l,u);r=Math.max(r,u)}
   let x0=Math.max(0,Math.ceil(l-.001)),last=j*w+Math.min(w-1,Math.floor(r+.001)),v=z+(x0-x)*zx+(j-y)*zy;
   if(gain){
    let u=U[a]+(x0-x)*ux+(j-y)*uy,t=V[a]+(x0-x)*vx+(j-y)*vy;
    for(let i=j*w+x0;i<=last;i++,v+=zx,u+=ux,t+=vx){
     if(v<=depth[i])continue;
     let inv=2048/v,texel=source[((t*inv)|0)*2048+((u*inv)|0)];
     if(!(texel>>>24))continue;
     depth[i]=v;
     rgba[i]=0xff000000|Math.min(255,(texel&255)*gain+fog*242)|(Math.min(255,((texel>>8)&255)*gain+fog*208)<<8)|(Math.min(255,((texel>>16)&255)*gain+fog*172)<<16)
    }
   }else for(let i=j*w+x0;i<=last;i++,v+=zx)if(v>depth[i]){depth[i]=v;rgba[i]=cl}
  }
 }
 const sx=new Float64Array(3),sy=new Float64Array(3),sw=new Float64Array(3);
 function add(data){
  for(let i=0;i<data.length;i+=18){
   let mask=63;
   for(let j=0,k=i;j<3;j++,k+=6){
    let x=data[k],y=data[k+1],z=data[k+2];
    let d=sw[j]=m[3]*x+m[7]*y+m[11]*z+m[15],a=sx[j]=m[0]*x+m[4]*y+m[8]*z+m[12],b=sy[j]=m[1]*x+m[5]*y+m[9]*z+m[13];
    mask&=(d<.14?1:0)|(a<-d?2:0)|(a>d?4:0)|(b<-d?8:0)|(b>d?16:0)|(d>(landscape?480:160)?32:0)
   }
   if(mask)continue;
   let n=0,painted=data[i+3]<0&&ink;
   for(let j=0;j<3;j++){
    let k=(j+1)%3,d=sw[j],e=sw[k];
    if(d>=.14){if(painted){U[n]=data[i+j*6+4]/d;V[n]=data[i+j*6+5]/d}px[n]=(1+sx[j]/d)*w*.5;py[n]=(1-sy[j]/d)*h*.5;pz[n++]=1/d}
    if((d>=.14)!==(e>=.14)){let t=(.14-d)/(e-d);if(painted){let o=i+j*6+4,p=i+k*6+4;U[n]=(data[o]*(1-t)+data[p]*t)/.14;V[n]=(data[o+1]*(1-t)+data[p+1]*t)/.14}px[n]=(1+(sx[j]+(sx[k]-sx[j])*t)/.14)*w*.5;py[n]=(1-(sy[j]+(sy[k]-sy[j])*t)/.14)*h*.5;pz[n++]=1/.14}
   }
   let fog=Math.min(.9,Math.max(0,((sw[0]+sw[1]+sw[2])/3-(landscape?14:60))/(landscape?216:255))),v=255*(1-fog);
   const cl=0xff000000|(Math.min(255,data[i+3]*v+fog*187))|(Math.min(255,data[i+4]*v+fog*202)<<8)|(Math.min(255,data[i+5]*v+fog*210)<<16);
   let hd=data[i+3]<-11;source=hd&&pixels14||ink;let gain=painted?(-data[i+3]-(hd?12:0))*(1-fog):0;if(n>=3)raster(0,1,2,cl,gain,fog);if(n===4)raster(0,2,3,cl,gain,fog)
  }
 }
 if(world)for(let t of visibleChunks(eye,148))add(t.data);
 if(room?.shell14)add(room.shell14);add(dynamic.view());ctx2.putImageData(pixels,0,0)
}
