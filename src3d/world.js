import * as T from 'three';import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {PE,SUNSH,patchSun,digits} from './people.js';import {seedR,sr,cl,mix,sm,YD,PI} from './m.js';
export const W={fu:{uCD:{value:1},uT:{value:0},uTun:{value:0},uCheer:{value:.2},uWet:{value:0},uPaint:{value:null},uC1:{value:new T.Color()},uC2:{value:new T.Color()},uC3:{value:new T.Color()},uC4:{value:new T.Color()},uCam:{value:new T.Vector3()},uR:{value:7},uWear:{value:null},uFog:{value:new T.Color()},uAmb:{value:1},tTurf:{value:null},tTurfN:{value:null},tDig:{value:null}}};
export const SKY={day:{az:214.2,el:47.9,sun:9.6,col:0xffe4c0,env:.80,exp:1.20,fog:0xb9c6d3,fd:.0024,wet:0,stand:1},gold:{az:216.1,el:19.1,sun:7.2,col:0xffc48a,env:1.0,exp:1.22,fog:0xc9b9a2,fd:.0013,wet:0,stand:1},rain:{az:168,el:52,sun:1.1,col:0xdfe6ee,env:1.75,exp:1.15,fog:0x8b9196,fd:.0042,wet:1,stand:0},night:{az:200,el:62,sun:4.6,col:0xf4f7ff,env:.42,exp:1.25,fog:0x222a37,fd:.0021,wet:0,stand:0,night:1}};
// ---------- field colour, shared by the ground and the grass blades
const FIELD=`
uniform sampler2D uPaint,tTurf,tTurfN,tDig,uWear; uniform vec3 uC1,uC2,uC3; uniform float uWet;
float ln(float d,float w,float a){return 1.-smoothstep(w-a,w+a,abs(d));}
float digA(float n,vec2 q,vec2 dx,vec2 dy){if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 0.;return textureGrad(tDig,vec2((n+.03+q.x*.94)/10.,q.y),dx*vec2(.094,1.),dy*vec2(.094,1.)).r;}
// q is in yards: x 0..120, y 0..53.33. returns rgb paint, a = coverage
vec4 fieldPaint(vec2 q,float fw){
  float a=max(fw*.75,.012); vec4 c=vec4(.80,.80,.78,0.); float x=q.x,y=q.y; float inB=step(0.,x)*step(x,120.)*step(0.,y)*step(y,53.333);
  // end zones and midfield art
  vec4 p=texture2D(uPaint,vec2(x/120.,1.-y/53.333)); if(inB>.5&&p.a>.02)c=vec4(p.rgb,p.a*.93);
  float L=0.; float w=.055;
  if(inB>.5){ if(x>9.5&&x<110.5){float d=abs(mod(x-10.+2.5,5.)-2.5); float g=(x<11.||x>109.)?.11:w; L=max(L,ln(d,g,a));}
    // inch marks along the hashes and sidelines
    if(x>10.&&x<110.){float d=abs(mod(x+.5,1.)-.5); float h=max(max(ln(y-23.58,.34,a),ln(y-29.75,.34,a)),max(ln(y-.55,.34,a),ln(y-52.78,.34,a))); L=max(L,ln(d,w,a)*h);} 
    if(abs(x-12.)<.2||abs(x-108.)<.2)L=max(L,ln(min(abs(x-12.),abs(x-108.)),w,a)*ln(y-26.667,.5,a)); }
  // sideline border, two yards of solid white
  float ox=max(-x,x-120.),oy=max(-y,y-53.333),o=max(ox,oy); L=max(L,smoothstep(-a,a,o)*(1.-smoothstep(2.-a,2.+a,o)));
  L=max(L,max(ln(o-3.6,.07,a),0.)*step(2.,o)*step(.5,fract(max(ox,oy)>ox+.001?x*.5:y*.5)));
  c=mix(c,vec4(.66,.67,.64,1.),L*.88);
  // numbers
  if(inB>.5&&x>15.&&x<105.){float t=floor((x-10.+5.)/10.),cx=10.+t*10.,num=t<=5.?t:10.-t; vec2 s=vec2(1.55,2.); 
    for(int k=0;k<2;k++){ float yc=k==0?8.:45.33; float up=k==0?-1.:1.; vec2 e=vec2((x-cx)*up,(y-yc)*up); // digits read from the near sideline
      vec2 r=vec2(e.x,-e.y); vec2 q1=vec2((r.x+1.95)/s.x,(r.y+1.)/s.y),q2=vec2((r.x-.40)/s.x,q1.y); vec2 dx=vec2(fw/s.x,0.),dy=vec2(0.,fw/s.y);
      float n=max(digA(num,q1,dx,dy),digA(0.,q2,dx,dy)); c=mix(c,vec4(.66,.67,.64,1.),smoothstep(.3,.7,n)*.88); }
    float g=abs(x-cx); // small arrows toward the nearer goal
  }
  return c;}
vec3 turfBase(vec2 m,out float hgt){vec3 a=texture2D(tTurf,m*.52).rgb,b=texture2D(tTurf,mat2(.8,-.6,.6,.8)*m*.147).rgb;vec3 c=pow(a,vec3(2.2))*(.55+1.9*b.g);hgt=a.g;
  c*=vec3(.80,.72,.80); return c;}
`;
export function fieldMat(){const m=new T.MeshStandardMaterial({roughness:.95,metalness:0,envMapIntensity:.8});m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,W.fu);
    sh.vertexShader='varying vec3 vWP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWP=(modelMatrix*vec4(position,1.)).xyz;');sh.fragmentShader=SUNSH+'varying vec3 vWP; vec3 fN; float fRo,fAO;\n'+FIELD+sh.fragmentShader;patchSun(sh);
    sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
      vec2 m=vWP.xz,q=m/${YD}; float fw=length(vec2(length(dFdx(q)),length(dFdy(q))))*.6; float dist=length(vViewPosition); float hg; vec3 c=turfBase(m,hg);
      vec2 tn=texture2D(tTurfN,m*.52).rg*2.-1.; float tao=texture2D(tTurfN,m*.52).b; float near=1.-smoothstep(4.,26.,dist);
      float str=step(.5,fract(q.x/10.)); vec3 V=normalize(cameraPosition-vWP); float dirV=V.x*(str*2.-1.); c*=1.+.15*dirV+(str-.5)*.10;
      float lo=texture2D(tTurf,m*.013).g; c*=.80+.62*lo; vec4 wr=texture2D(uWear,vec2(q.x/120.,1.-q.y/53.333)); 
      float hash=exp(-pow((q.y-26.67)/7.5,2.))*step(10.,q.x)*step(q.x,110.); float tear=clamp(wr.r*1.1+hash*.10,0.,1.); float tn2=texture2D(tTurf,m*1.7).g; c=mix(c,vec3(.075,.052,.028)*(.6+tn2),smoothstep(.55,1.1,tear+tn2*.55)*.75); c*=1.-.10*hash;
      vec4 p=fieldPaint(q,fw); float rag=mix(p.a,smoothstep(.12,.72,p.a*(.62+hg*1.15)),near*.9); c=mix(c,p.rgb*(.70+.42*hg)*mix(1.,.80+.2*tao,near),rag*(.95-.25*tear));
      c*=mix(1.,.55+.45*tao,near); float wet=uWet; c*=1.-.32*wet; 
      diffuseColor.rgb=c; vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz),X=normalize((viewMatrix*vec4(1.,0.,0.,0.)).xyz),Z=normalize((viewMatrix*vec4(0.,0.,1.,0.)).xyz); fN=normalize(up+(X*tn.x-Z*tn.y)*(.75*near+.12)); fRo=mix(.93,.42,wet*.8); fAO=mix(1.,tao,near*.6);`)
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=fRo;').replace('#include <normal_fragment_begin>','vec3 normal=fN; vec3 nonPerturbedNormal=fN; float faceDirection=1.;').replace('#include <normal_fragment_maps>','')
      .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n reflectedLight.indirectDiffuse*=fAO; reflectedLight.indirectSpecular*=mix(.25,1.,uWet); reflectedLight.directSpecular*=mix(.35,1.,uWet);')};return m}
// ---------- standing blades around the eye
export function grass(n){const g=new T.InstancedBufferGeometry(),B=7,ps=[],id=[],vv=[];seedR(11);
  for(let b=0;b<B;b++){const a=sr()*6.283,r=.012+sr()*.030,x=Math.cos(a)*r,z=Math.sin(a)*r,t=sr()*6.283,w=.0021+sr()*.0016,h=.022+sr()*.020,lx=(sr()-.5)*.026,lz=(sr()-.5)*.026,cx=Math.cos(t)*w,cz=Math.sin(t)*w,o=ps.length/3;ps.push(x-cx,0,z-cz,x+cx,0,z+cz,x+lx*.4-cx*.7,h*.6,z+lz*.4-cz*.7,x+lx*.4+cx*.7,h*.6,z+lz*.4+cz*.7,x+lx,h,z+lz);const s=sr();for(let k=0;k<5;k++)vv.push(s,[0,0,.6,.6,1][k]);id.push(o,o+1,o+2,o+1,o+3,o+2,o+2,o+3,o+4)}
  g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('normal',new T.Float32BufferAttribute(ps.map((_,i)=>i%3===1?1:0),3));g.setAttribute('bv',new T.Float32BufferAttribute(vv,2));g.setIndex(id);const o=new Float32Array(n*3);for(let i=0;i<n;i++){o[i*3]=sr();o[i*3+1]=sr();o[i*3+2]=sr()}g.setAttribute('off',new T.InstancedBufferAttribute(o,3));g.instanceCount=n;
  const m=new T.MeshStandardMaterial({roughness:.62,side:T.DoubleSide,envMapIntensity:.8});m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,W.fu);
    sh.vertexShader='attribute vec3 off; attribute vec2 bv; uniform vec3 uCam; uniform float uR,uT; varying vec3 vWP; varying vec3 vCl; varying float vH;\n'+FIELD.replace(/dFdx|dFdy/g,'')+sh.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(vec3((bv.x-.5)*.9,1.,(fract(bv.x*7.)-.5)*.9));')
      .replace('#include <begin_vertex>',`vec2 S=vec2(uR*2.),c=uCam.xz; vec2 w=c+(fract(off.xy-c/S)-.5)*S; float d=length(w-c)/uR; float fade=1.-smoothstep(.62,1.,d); float ro=off.z*6.283; vec3 q0=vec3(position.x*cos(ro)-position.z*sin(ro),position.y,position.x*sin(ro)+position.z*cos(ro));
        vec2 yd=w/${YD}; vec4 wr=textureLod(uWear,vec2(yd.x/120.,1.-yd.y/53.333),0.); q0.y*=fade*(.65+.6*fract(off.z*31.))*(1.-.75*wr.r); q0.xz*=1.+d*1.6; vec3 transformed=vec3(w.x,0.,w.y)+q0; vWP=transformed; vH=bv.y;
        float hg; vec3 c0=pow(textureLod(tTurf,w*.52,2.).rgb,vec3(2.2))*(.55+1.9*textureLod(tTurf,mat2(.8,-.6,.6,.8)*w*.147,3.).g)*vec3(1.02,.94,.98); float str=step(.5,fract(yd.x/10.)); c0*=1.+(str-.5)*.10; c0*=.80+.62*textureLod(tTurf,w*.013,2.).g; vec4 p=fieldPaint(yd,.02); c0=mix(c0*(.95+.9*bv.y)*mix(vec3(1.),vec3(1.25,1.12,.7),step(.86,bv.x)),p.rgb*(.75+.2*bv.y),p.a*step(.16,fract(bv.x*13.7))*.94); vCl=c0*(1.-.3*uWet);`);
    sh.fragmentShader=SUNSH+'varying vec3 vWP; varying vec3 vCl; varying float vH; uniform float uWet;\n'+sh.fragmentShader;patchSun(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','diffuseColor.rgb=vCl;').replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal; float faceDirection=1.;')
      .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n reflectedLight.indirectDiffuse*=.45+.55*vH; reflectedLight.directDiffuse*=.5+.6*vH; reflectedLight.directSpecular*=vH*.22; reflectedLight.indirectSpecular*=vH*.15;')};
  const M=new T.Mesh(g,m);M.frustumCulled=false;M.receiveShadow=true;return M}
// ---------- simple lit material for built structures, with sun blocking
export function solid(o,frag=''){const m=new T.MeshStandardMaterial(o);m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,W.fu);sh.vertexShader='varying vec3 vWP; varying vec3 vWN;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWP=(modelMatrix*vec4(position,1.)).xyz; vWN=mat3(modelMatrix)*normal;');sh.fragmentShader=SUNSH+'varying vec3 vWP; varying vec3 vWN; uniform float uT,uCheer,uWet,uTun; uniform vec3 uC1,uC2,uC3;\n'+sh.fragmentShader.replace('void main() {','void main() {if(uTun>.5&&vWP.x<1.6&&pow((vWP.z-24.384)/2.3,2.)+pow(vWP.y/2.62,2.)<1.&&(vWP.x<-2.1||abs(vWP.z-24.384)<.6))discard;');patchSun(sh);if(frag)sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+frag)};m.customProgramCacheKey=()=>'sol'+frag;return m}
const CX=54.864,CZ=24.384;
// rounded rectangle at distance o outside the wall line; s in 0..1 round the bowl
const HX=66,HZ=39,RC=20;
function ring(s,o){const hx=HX-RC,hz=HZ-RC,r=RC+o,L=[2*hx,PI/2*RC,2*hz,PI/2*RC,2*hx,PI/2*RC,2*hz,PI/2*RC],tot=L.reduce((a,b)=>a+b,0);let d=((s%1)+1)%1*tot,i=0;while(d>L[i]){d-=L[i];i++}const f=d/L[i];
  switch(i){case 0:return[-hx+f*2*hx,-hz-r,0,-1];case 1:{const a=-PI/2+f*PI/2;return[hx+Math.cos(a)*r,-hz+Math.sin(a)*r,Math.cos(a),Math.sin(a)]}case 2:return[hx+r,-hz+f*2*hz,1,0];case 3:{const a=f*PI/2;return[hx+Math.cos(a)*r,hz+Math.sin(a)*r,Math.cos(a),Math.sin(a)]}
    case 4:return[hx-f*2*hx,hz+r,0,1];case 5:{const a=PI/2+f*PI/2;return[-hx+Math.cos(a)*r,hz+Math.sin(a)*r,Math.cos(a),Math.sin(a)]}case 6:return[-hx-r,hz-f*2*hz,-1,0];default:{const a=PI+f*PI/2;return[-hx+Math.cos(a)*r,-hz+Math.sin(a)*r,Math.cos(a),Math.sin(a)]}}}
function sweep(prof,s0,s1,n){const p=[],id=[],uv=[],m=prof.length;for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n;for(let k=0;k<m;k++){const[x,z]=ring(s,prof[k][0]);p.push(CX+x,prof[k][1],CZ+z);uv.push(s*420,prof[k][2]??k)}}for(let i=0;i<n;i++)for(let k=0;k<m-1;k++){const a=i*m+k,b=a+m;id.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);const h=g.toNonIndexed();h.computeVertexNormals();return h}
const box=(x,y,z,w,h,d)=>{const g=new T.BoxGeometry(w,h,d);g.translate(x,y,z);return g.toNonIndexed()};
const cyl=(x,y,z,r0,r1,h,s=10)=>{const g=new T.CylinderGeometry(r1,r0,h,s);g.translate(x,y+h/2,z);return g.toNonIndexed()};
export function stadium(sc,H,A,tx,Q){const g=new T.Group();sc.add(g);
  const rows=26,rd=.82,rr=.42,LB=1.55,seats=[];
  // lower bowl all the way round, upper decks on the sidelines
  const pl=[[0,0],[0,LB]];for(let i=0;i<rows;i++){pl.push([.9+i*rd,LB+i*rr]);pl.push([.9+i*rd,LB+(i+1)*rr])}pl.push([1.2+rows*rd,LB+rows*rr]);pl.push([1.2+rows*rd,LB+rows*rr+1.1]);pl.push([4+rows*rd,LB+rows*rr+1.1]);pl.push([4+rows*rd,0]);
  const conc=solid({color:0x8d8f8e,roughness:.92},`float rs=smoothstep(.2,.7,abs(vWN.y)); diffuseColor.rgb*=mix(.62,1.,rs)*(.86+.14*sin(vWP.x*3.1+vWP.z*2.7)); float ais=smoothstep(.55,.45,abs(fract((abs(vWN.z)>.4||abs(vWN.x)<.4?vWP.x:vWP.z)/11.)-.5)*11.); if(vWP.y>1.6)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55),ais*.0);`);
  g.add(new T.Mesh(sweep(pl,0,1,Q?220:150),conc));
  for(let i=0;i<rows;i++)seats.push([.9+i*rd+.45,LB+(i+1)*rr,0,1]);
  const top=LB+rows*rr,U0=13,UR=20,ur=.56,pu=[[U0,top+3.2],[U0,top+4.4]];for(let i=0;i<UR;i++){pu.push([U0+.8+i*.8,top+4+i*ur]);pu.push([U0+.8+i*.8,top+4+(i+1)*ur])}pu.push([U0+1.4+UR*.8,top+4+UR*ur+1.2]);pu.push([U0+1.5+UR*.8,top]);pu.push([U0,top+3.2]);
  const per=(()=>{const hx=HX-RC,hz=HZ-RC;return 4*hx+4*hz+2*PI*RC})(),sx=2*(HX-RC)/per,s2=(2*(HX-RC)+PI*RC+2*(HZ-RC))/per;const upS=[[-.012,sx+.012],[s2-.012,s2+sx+.012]];
  for(const[a,b]of upS){g.add(new T.Mesh(sweep(pu,a,b,60),conc));for(let i=0;i<UR;i++)seats.push([U0+.8+i*.8+.42,top+4+(i+1)*ur,a,b])}
  PE.stand.value.set(HZ-CZ+CZ+U0+1.4+UR*.8,top+4+UR*ur+1,7,HX+rows*rd);
  // field wall and ribbon boards
  const wall=solid({color:0xffffff,roughness:.55},`vec3 w=vec3(.30,.31,.32); float u=(abs(vWN.x)>.7?vWP.z:vWP.x)/9.; float cell=floor(u); float pad=step(vWP.y,1.42); vec3 a=mix(uC1,mix(uC2,vec3(.55),.3),step(.5,fract(cell*.5))); vec2 q=vec2(fract(u),(vWP.y-.25)/1.05); diffuseColor.rgb=mix(w,a*.8,pad); diffuseColor.rgb*=.9+.1*smoothstep(.0,.02,abs(q.x-.5)-.48+.02);`);
  const wm=new T.Mesh(sweep([[-.06,0],[-.06,1.5],[.02,1.55]],0,1,Q?220:140),wall);wm.receiveShadow=true;g.add(wm);
  const rib=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false});rib.onBeforeCompile=sh=>{Object.assign(sh.uniforms,W.fu,{tR:{value:tx.ribbon}});sh.vertexShader='varying vec2 vR;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvR=vec2(uv.x,uv.y);');sh.fragmentShader='varying vec2 vR; uniform sampler2D tR; uniform float uT;\n'+sh.fragmentShader.replace('#include <map_fragment>','vec3 c=texture2D(tR,vec2(vR.x/42.+uT*.02,vR.y)).rgb; diffuseColor.rgb=pow(c,vec3(2.2))*1.15;')};
  for(const[a,b]of upS)g.add(new T.Mesh(sweep([[U0-.08,top+3.25,0],[U0-.08,top+4.35,1]],a,b,60),rib));
  // press box and suites
  const pbz=CZ-(HZ+U0+1.5+UR*.8)-3,ph=top+4+UR*ur;const steel=solid({color:0xb9bcc0,roughness:.6,metalness:.2}),glass=solid({color:0x1b2733,roughness:.08,metalness:.0,envMapIntensity:1.6},`float mu=smoothstep(.05,.0,abs(fract(vWP.x/2.4)-.5)-.45); diffuseColor.rgb=mix(vec3(.45),diffuseColor.rgb,1.-mu*0.); float w=step(.955,fract(vWP.x/2.4)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5),w);`);
  g.add(new T.Mesh(mergeGeometries([box(CX,ph+.6,pbz,62,1.2,8),box(CX,ph+4.1,pbz,62,.6,8),box(CX,ph+7.6,pbz,64,.7,9.5),box(CX,ph+4,pbz-3,61,8,2)]),steel));g.add(new T.Mesh(mergeGeometries([box(CX,ph+2.5,pbz+.6,61,2.8,6),box(CX,ph+5.9,pbz+.6,61,3,6)]),glass));
  // scoreboards
  const sb=new T.MeshBasicMaterial({map:tx.board,toneMapped:false});const add=(x,rot)=>{const y=top+11.5;const f=new T.Mesh(new T.BoxGeometry(1.6,13.5,32),steel);f.position.set(x,y,CZ);g.add(f);const s=new T.Mesh(new T.PlaneGeometry(30,11.8),sb);s.position.set(x+(rot>0?.86:-.86),y,CZ);s.rotation.y=rot>0?PI/2:-PI/2;g.add(s);g.add(new T.Mesh(mergeGeometries([cyl(x,0,CZ-9,.7,.7,top+6),cyl(x,0,CZ+9,.7,.7,top+6)]),steel))};add(CX-HX-rows*rd-9,1);add(CX+HX+rows*rd+9,-1);
  // light towers
  const lamp=[];const tw=[];for(const sx_ of[-1,1])for(const sz of[-1,1])for(const f of[.36,.92]){const x=CX+sx_*HX*f,z=CZ+sz*(HZ+U0+UR*.8+6),h=44;tw.push(cyl(x,0,z,.55,.3,h,8),box(x,h,z,7.4,4.4,.5));for(let r=0;r<4;r++)for(let c=0;c<7;c++)lamp.push([x-3+c,h-1.5+r,z-sz*.3])}
  g.add(new T.Mesh(mergeGeometries(tw),steel));const lg=new T.InstancedMesh(new T.CircleGeometry(.42,10),new T.MeshBasicMaterial({color:A.night?new T.Color(14,14.5,15.5):new T.Color(.62,.64,.68),side:T.DoubleSide,toneMapped:false}),lamp.length);const mt=new T.Matrix4();lamp.forEach((p,i)=>{mt.makeTranslation(...p);lg.setMatrixAt(i,mt)});g.add(lg);W.lamps=lamp;
  // goalposts, pylons, down markers
  const yl=solid({color:0xe8b80c,roughness:.38}),po=[];for(const s of[-1,1]){const x=CX+s*54.864,x2=x+s*1.9;const t=(a,b,r)=>{const v=new T.Vector3(...b).sub(new T.Vector3(...a)),l=v.length(),gg=new T.CylinderGeometry(r,r,l,12);gg.translate(0,l/2,0);gg.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));gg.translate(...a);po.push(gg.toNonIndexed())};
    t([x2,0,CZ],[x2,2.2,CZ],.085);let pr=[x2,2.2,CZ];for(let i=1;i<=6;i++){const a=i/6*PI/2,q=[x2-s*1.9*Math.sin(a)*1.0,2.2+.85*(1-Math.cos(a)),CZ];t(pr,q,.085);pr=q}t([x,3.05,CZ-2.82],[x,3.05,CZ+2.82],.07);for(const z of[-2.82,2.82])t([x,3.05,CZ+z],[x,13.7,CZ+z],.05)}
  const gp=new T.Mesh(mergeGeometries(po),yl);gp.castShadow=true;g.add(gp);const pad=[];for(const s of[-1,1])pad.push(box(CX+s*56.76,.95,CZ,.55,1.9,.55));g.add(new T.Mesh(mergeGeometries(pad),solid({color:0xffffff,roughness:.5},'diffuseColor.rgb=uC1*.8;')));
  const py=[];for(const x of[0,10,110,120])for(const y of[0,53.333])py.push(box(x*YD,.23,(y<1?-.06:53.39)*YD,.11,.46,.11));g.add(new T.Mesh(mergeGeometries(py),solid({color:0xff5a10,roughness:.6})));
  // treeline and campus beyond the open corners
  const tr=[];seedR(77);const tc=[];for(let i=0;i<150;i++){const a=i/150*2*PI+sr()*.05,r=1.06+sr()*.25,x=CX+Math.cos(a)*175*r,z=CZ+Math.sin(a)*145*r,h=13+sr()*12;const ic=new T.IcosahedronGeometry(1,2),p=ic.attributes.position;for(let k=0;k<p.count;k++){const n=.78+.32*Math.sin(p.getX(k)*5.1+i)*Math.sin(p.getY(k)*4.3+i*2)*Math.sin(p.getZ(k)*4.7);p.setXYZ(k,p.getX(k)*n,p.getY(k)*n,p.getZ(k)*n)}ic.scale(6+sr()*4,h*.55,6+sr()*4);ic.translate(x,h*.62,z);ic.computeVertexNormals();tr.push(ic)}
  g.add(new T.Mesh(mergeGeometries(tr),solid({color:0x22351a,roughness:1},`float n=fract(sin(dot(floor(vWP*1.9),vec3(12.9,78.2,37.7)))*43758.5); float n2=fract(sin(dot(floor(vWP*.7),vec3(2.9,8.2,3.7)))*4758.5); diffuseColor.rgb*=.45+.75*n*n2+.3*n2;`)));
  const gnd=new T.Mesh(new T.CircleGeometry(420,48),solid({color:0x3a4033,roughness:1}));gnd.rotation.x=-PI/2;gnd.position.set(CX,-.05,CZ);g.add(gnd);
  // the city outside the open ends
  if(H.abbr==='SEA'&&H.city==='Seattle')seattle(g,A);
  tunnel(g);
  crowd(g,seats,per,tx,Q);return g}
// Seattle: the Sound, ferries, port cranes, a snowy peak and our own towers. No real building is copied.
function seattle(g,A){seedR(404);const nt=A.night?1:0;
  const sea=new T.Mesh(new T.RingGeometry(150,640,64),new T.MeshStandardMaterial({color:nt?0x0a141f:A.wet?0x4a5a66:0x2f5468,roughness:.22,metalness:.1,envMapIntensity:1.1}));sea.rotation.x=-PI/2;sea.position.set(CX,.02,CZ);g.add(sea);
  const hz=(k)=>new T.Color(A.fog).multiplyScalar(k);
  // towers beyond the far end zone, off to one side of the scoreboard
  const win=nt?`vec2 c=vec2(abs(vWN.x)>.5?vWP.z:vWP.x,vWP.y)/vec2(3.1,3.6); vec2 f=fract(c); float on=step(.42,fract(sin(dot(floor(c),vec2(12.98,78.2)))*43758.5)); float w=step(.2,f.x)*step(f.x,.8)*step(.25,f.y)*step(f.y,.8)*step(abs(vWN.y),.5); totalEmissiveRadiance+=vec3(1.,.80,.52)*w*on*.85;`:`vec2 c=vec2(abs(vWN.x)>.5?vWP.z:vWP.x,vWP.y)/vec2(3.1,3.6); vec2 f=fract(c); float w=step(.18,f.x)*step(f.x,.82)*step(.2,f.y)*step(f.y,.82)*step(abs(vWN.y),.5); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.15,.20)*(.7+.8*fract(sin(dot(floor(c),vec2(12.98,78.2)))*43758.5)),w*.8);`;
  const TC_=[0x8c949b,0x6f7b86,0xa8a59c,0x53606c],by=TC_.map(()=>[]);
  for(let i=0;i<46;i++){const z=CZ-190+sr()*250,x=CX+250+sr()*120,m=Math.max(0,1-Math.abs(z-(CZ-95))/120),h=26+m*(45+sr()*95)+sr()*14,w=15+sr()*13,d=15+sr()*13,L=by[i%4];L.push(box(x,h/2,z,w,h,d));if(sr()<.5)L.push(box(x,h+4,z,w*.62,8,d*.62));if(sr()<.28)L.push(cyl(x,h,z,.7,.15,22+sr()*10,6))}
  by.forEach((L,i)=>{if(L.length)g.add(new T.Mesh(mergeGeometries(L),solid({color:TC_[i],roughness:.55,envMapIntensity:.9},win)))});
  // the peak, south and far away
  {const P=[],n=54,R=300,pk=170;for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,rad=(q,t)=>{const j=1+.13*Math.sin(q*7+1.3)+.08*Math.sin(q*17+t*5);return[Math.cos(q)*R*t*j,pk*Math.pow(1-t,1.32)+(t<1?Math.sin(q*13+t*9)*5*t:0),Math.sin(q)*R*t*j]},S=[.015,.1,.22,.38,.58,.8,1];for(let k=0;k<S.length-1;k++){const p=rad(a,S[k]),q=rad(b,S[k]),u=rad(a,S[k+1]),v=rad(b,S[k+1]);P.push(...p,...q,...u,...q,...v,...u)}}
    const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.computeVertexNormals();const F=new T.Color(A.fog),m=new T.ShaderMaterial({side:T.DoubleSide,fog:false,uniforms:{f:{value:F},n:{value:nt}},vertexShader:'varying vec3 p,q;void main(){p=position;q=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p,q;uniform vec3 f;uniform float n;void main(){vec3 N=normalize(q);float l=clamp(dot(N,normalize(vec3(-.6,.5,-.5)))*.5+.55,0.,1.);float r=sin(atan(p.z,p.x)*31.+p.y*.07)*9.+sin(atan(p.z,p.x)*11.)*13.;float s=smoothstep(62.,92.,p.y+r*1.5);vec3 c=mix(vec3(.10,.15,.22),vec3(.80,.86,.94),s)*(.35+l*.75);c=mix(c*(1.-n*.88),f*vec3(.78,.88,1.02),mix(.88,.46,smoothstep(0.,120.,p.y)));gl_FragColor=vec4(c,1.);}'});
    const M=new T.Mesh(G,m);M.position.set(CX+455,-6,CZ+165);g.add(M)}
  // evergreens on the near shore, thicker and darker than the maples
  {const t=[];for(let i=0;i<150;i++){const a=-.9+1.8*sr(),r=172+sr()*34,h=15+sr()*17,x=CX+Math.cos(a)*r,z=CZ+Math.sin(a)*r;for(let k=0;k<3;k++){const c=new T.ConeGeometry(h*(.24-k*.055),h*.5,7);c.translate(x,h*(.30+k*.24),z);t.push(c.toNonIndexed())}}g.add(new T.Mesh(mergeGeometries(t),solid({color:0x12261b,roughness:1},'float n=fract(sin(dot(floor(vWP*1.3),vec3(12.9,78.2,37.7)))*43758.5); diffuseColor.rgb*=.6+.7*n;')))}
  // port cranes and two ferries crossing
  {const c=[],b=(x,y,z,w,h,d)=>c.push(box(x,y,z,w,h,d));for(let i=0;i<4;i++){const x=CX+215,z=CZ+70+i*27;for(const q of[-6,6])for(const e of[-7,7])b(x+e,18,z+q,1.1,36,1.1);b(x,36,z,17,1.4,14);b(x,38,z,70,1.5,1.5);b(x,50,z,1.2,26,1.2)}g.add(new T.Mesh(mergeGeometries(c),solid({color:0x9a5a44,roughness:.8})))}
  W.ferry=[];for(const[z,d,s]of[[-150,310,1],[120,200,-1]]){const q=[box(0,4,0,14,5,62),box(0,9,0,12,5,52),box(0,13,0,10,3.4,38),box(0,17.5,0,4,6,6)],f=new T.Group();f.add(new T.Mesh(mergeGeometries(q),solid({color:0xeeece4,roughness:.5},'float w=step(.35,fract(vWP.z/3.))*step(.4,fract((vWP.y+.6)/5.))*step(vWP.y,15.)*step(5.5,vWP.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.06,.10,.14),w*step(.5,abs(vWN.x)));')));const h=new T.Mesh(box(0,1.4,0,15,3,66),solid({color:0x1d5a43,roughness:.5}));f.add(h);f.position.set(CX+d,0,CZ+z);g.add(f);W.ferry.push({o:f,s,z0:CZ+z})}
}
// the tunnel you run out of, behind the near end zone. Shown only while you walk out
function tunnel(g){const P=[],id=[],n=22,m=25,R=2.5;for(let i=0;i<=m;i++)for(let k=0;k<=n;k++){const a=k/n*PI,r=R*(1+.05*Math.sin(i/m*PI*25));P.push(-23.5+i*.86,Math.sin(a)*r*1.12,CZ+Math.cos(a)*r)}for(let i=0;i<m;i++)for(let k=0;k<n;k++){const a=i*(n+1)+k,b=a+n+1;id.push(a,b,a+1,b,b+1,a+1)}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(id);G.computeVertexNormals();
  const M=new T.Mesh(G,solid({color:0xffffff,roughness:.7,side:T.DoubleSide},'float b=step(.5,fract(vWP.x/1.72)); diffuseColor.rgb=mix(uC1,uC2,b*.9)*(gl_FrontFacing?.8:.30);'));M.visible=false;g.add(M);W.tun=M}
function crowd(g,seats,per,tx,Q){const o=[],c=[];seedR(31);const step=Q>1?.52:Q?.60:.82;const jump=Q?1:2;
  seats.forEach(([of,y,a,b],ri)=>{if(ri%jump&&!Q)return;const n=Math.floor(per*(b-a)/step*(1+of/60));for(let i=0;i<n;i++){const s=a+(b-a)*(i+.5+(sr()-.5)*.25)/n;const al=((s*per)/11)%1;if(al<.09||sr()<.045)continue;const[x,z,nx,nz]=ring(s,of);const v=sr(),away=s>.36&&s<.42?.92:.03;const home=sr()>away;const k=sr();const col=home?(k<.93?1:k<.95?2:k<.97?3:0):(k<.8?4:0);o.push(CX+x,y,CZ+z,Math.floor(sr()*16)+sr()*.99);c.push(col,sr(),.93+sr()*.14,Math.atan2(nx,nz))}});
  const G=new T.InstancedBufferGeometry();const w=.60,h=1.225;G.setAttribute('position',new T.Float32BufferAttribute([-w,0,0,w,0,0,w,h*2,0,-w,h*2,0],3));G.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));G.setAttribute('normal',new T.Float32BufferAttribute([0,0,1,0,0,1,0,0,1,0,0,1],3));G.setIndex([0,1,2,0,2,3]);G.setAttribute('ip',new T.InstancedBufferAttribute(new Float32Array(o),4));G.setAttribute('ic',new T.InstancedBufferAttribute(new Float32Array(c),4));G.instanceCount=o.length/4;
  const m=crowdMat(tx.crowd,false);const M=new T.Mesh(G,m);M.frustumCulled=false;g.add(M);W.fans=G.instanceCount}
export function crowdMat(tex,staff){const m=new T.MeshStandardMaterial({roughness:.9,side:T.DoubleSide,alphaToCoverage:true});m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,W.fu,{tC:{value:tex}});
    sh.vertexShader='attribute vec4 ip,ic; uniform float uT,uCheer; varying vec2 vQ; varying vec3 vWP; varying vec3 vDy; varying float vSh;uniform vec3 uC1,uC2,uC3,uC4;\n'+sh.vertexShader.replace('#include <beginnormal_vertex>','vec3 fc=normalize(vec3(cameraPosition.x-ip.x,0.,cameraPosition.z-ip.z)); vec3 objectNormal=normalize(fc+vec3(0.,.55,0.));')
      .replace('#include <begin_vertex>',staff?`vec3 rt=normalize(cross(vec3(0.,1.,0.),fc)); float id=floor(ip.w); vec3 transformed=ip.xyz+rt*position.x+vec3(0.,position.y,0.); transformed.y+=sin(uT*1.4+ic.y*20.)*.004; vWP=transformed; float ps=step(.55,ic.y); vQ=vec2((id+uv.x)/8.,.5-(ps+1.)*.25+uv.y*.25); vDy=ic.x<1.5?uC1:vec3(.55); if(ic.x>2.5)vDy=uC4; vSh=1.; if(uv.y<.5)vSh=1.;`
       :`vec3 rt=normalize(cross(vec3(0.,1.,0.),fc)); float id=floor(ip.w),r=ic.y; float up=smoothstep(r*.92,r*.92+.10,uCheer*1.1+.10*sin(uT*.21+ip.x*.05)); float hop=up*step(.35,fract(r*7.3))*abs(sin(uT*(5.5+r*2.)+r*30.))*.13*uCheer; float sit=(1.-up)*.44; 
        float ph=floor(uT*(1.2+r)+r*9.); float ps=up<.5?(r>.72?1.:0.):(fract(sin(ph*12.9+r*78.)*437.)<.62?2.:fract(r*17.)<.5?3.:1.); vec3 transformed=ip.xyz+rt*position.x*ic.z+vec3(0.,position.y*ic.z-.08-sit+hop,0.); transformed.x+=sin(uT*1.1+r*40.)*.02; vWP=transformed; vQ=vec2((id+mix(.02,.98,uv.x))/16.,1.-(ps+1.)*.125+uv.y*.125);
        vec3 wh=vec3(.66),bk=vec3(.05); vDy=ic.x<.5?mix(bk,wh,step(.5,fract(r*5.))):ic.x<1.5?uC1:ic.x<2.5?uC2:ic.x<3.5?wh:uC4; vDy*=.55+.55*fract(r*91.); vSh=.42+.58*smoothstep(.10,.75,uv.y);`);
    sh.fragmentShader=SUNSH+'varying vec2 vQ; varying vec3 vWP; varying vec3 vDy; varying float vSh; uniform sampler2D tC; uniform float uCD,uTun;\n'+sh.fragmentShader.replace('void main() {','void main() {if(uTun>.5&&vWP.x<-1.8&&pow((vWP.z-24.384)/2.5,2.)+pow(vWP.y/2.85,2.)<1.)discard;');patchSun(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`vec4 t=texture2D(tC,vQ); float al=smoothstep(.22,.5,t.a); if(al<.4)discard; vec3 c=pow(t.rgb,vec3(2.2))*1.25; float sm_=smoothstep(.84,.95,t.a); float l=dot(c,vec3(.3333)); c=mix(c,vDy*(.30+l*2.1),sm_); diffuseColor=vec4(c*vSh*uCD,al);`)};
  m.customProgramCacheKey=()=>'crowd'+(staff?1:0);return m}
