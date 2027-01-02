import * as T from 'three';import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {PE,SUNSH,patchSun,digits} from './people.js';import {seedR,sr,cl,mix,sm,YD,PI} from './m.js';
export const W={fu:{uCD:{value:1},uT:{value:0},uTun:{value:0},uCheer:{value:.2},uGlowK:{value:0},uFlash:{value:0},uWet:{value:0},uTurf:{value:new T.Color(1,1,1)},uPaint:{value:null},uC1:{value:new T.Color()},uC2:{value:new T.Color()},uC3:{value:new T.Color()},uC4:{value:new T.Color()},uCam:{value:new T.Vector3()},uR:{value:7},uWear:{value:null},uFog:{value:new T.Color()},uAmb:{value:1},tTurf:{value:null},tTurfN:{value:null},tDig:{value:null}}};
W.winNight=`vec2 c=vec2(abs(vWN.x)>.5?vWP.z:vWP.x,vWP.y)/vec2(3.1,3.6); vec2 f=fract(c); float on=step(.42,fract(sin(dot(floor(c),vec2(12.98,78.2)))*43758.5)); float w=step(.2,f.x)*step(f.x,.8)*step(.25,f.y)*step(f.y,.8)*step(abs(vWN.y),.5); totalEmissiveRadiance+=vec3(1.,.80,.52)*w*on*.85;`;W.winDay=`vec2 c=vec2(abs(vWN.x)>.5?vWP.z:vWP.x,vWP.y)/vec2(3.1,3.6); vec2 f=fract(c); float w=step(.18,f.x)*step(f.x,.82)*step(.2,f.y)*step(f.y,.82)*step(abs(vWN.y),.5); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.15,.20)*(.7+.8*fract(sin(dot(floor(c),vec2(12.98,78.2)))*43758.5)),w*.8);`;
// used only by the locker room now; the match reads looks.json
export const SKY={day:{az:214.2,el:47.9,sun:9.6,col:0xffe4c0,env:.80,exp:1.20,fog:0xb9c6d3,fd:.0024,wet:0,stand:1},gold:{az:216.1,el:19.1,sun:7.2,col:0xffc48a,env:1.0,exp:1.22,fog:0xc9b9a2,fd:.0013,wet:0,stand:1},rain:{az:168,el:52,sun:1.1,col:0xdfe6ee,env:1.75,exp:1.15,fog:0x8b9196,fd:.0042,wet:1,stand:0},night:{az:200,el:62,sun:4.6,col:0xf4f7ff,env:.42,exp:1.25,fog:0x222a37,fd:.0021,wet:0,stand:0,night:1}};
// ---------- field colour, shared by the ground and the grass blades
const FIELD=`
uniform sampler2D uPaint,tTurf,tTurfN,tDig,uWear; uniform vec3 uC1,uC2,uC3,uTurf; uniform float uWet;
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
      vec2 m=vWP.xz,q=m/${YD}; float fw=length(vec2(length(dFdx(q)),length(dFdy(q))))*.6; float dist=length(vViewPosition); float hg; vec3 c=turfBase(m,hg)*uTurf;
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
        float hg; vec3 c0=uTurf*pow(textureLod(tTurf,w*.52,2.).rgb,vec3(2.2))*(.55+1.9*textureLod(tTurf,mat2(.8,-.6,.6,.8)*w*.147,3.).g)*vec3(1.02,.94,.98); float str=step(.5,fract(yd.x/10.)); c0*=1.+(str-.5)*.10; c0*=.80+.62*textureLod(tTurf,w*.013,2.).g; vec4 p=fieldPaint(yd,.02); c0=mix(c0*(.95+.9*bv.y)*mix(vec3(1.),vec3(1.16,1.08,.82),step(.9,bv.x)*(1.-d)),p.rgb*(.75+.2*bv.y),p.a*step(.16,fract(bv.x*13.7))*.94); vCl=c0*(1.-.3*uWet);`);
    sh.fragmentShader=SUNSH+'varying vec3 vWP; varying vec3 vCl; varying float vH; uniform float uWet;\n'+sh.fragmentShader;patchSun(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','diffuseColor.rgb=vCl;').replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal; float faceDirection=1.;')
      .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n reflectedLight.indirectDiffuse*=.45+.55*vH; reflectedLight.directDiffuse*=.5+.6*vH; reflectedLight.directSpecular*=vH*.11; reflectedLight.indirectSpecular*=vH*.15;')};
  const M=new T.Mesh(g,m);M.frustumCulled=false;M.receiveShadow=true;return M}
// ---------- simple lit material for built structures, with sun blocking
export function solid(o,frag=''){const m=new T.MeshStandardMaterial(o);m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,W.fu);sh.vertexShader='varying vec3 vWP; varying vec3 vWN;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWP=(modelMatrix*vec4(position,1.)).xyz; vWN=mat3(modelMatrix)*normal;');sh.fragmentShader=SUNSH+'varying vec3 vWP; varying vec3 vWN; uniform float uT,uCheer,uWet,uTun,uGlowK; uniform vec3 uC1,uC2,uC3;\n'+sh.fragmentShader.replace('void main() {','void main() {if(uTun>.5&&vWP.x<1.6&&pow((vWP.z-24.384)/2.3,2.)+pow(vWP.y/2.62,2.)<1.&&(vWP.x<-2.1||abs(vWP.z-24.384)<.6))discard;');patchSun(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n{float a_=bowlAO(vWP);reflectedLight.indirectDiffuse*=a_;reflectedLight.indirectSpecular*=a_;}');if(frag){const em=frag.includes('totalEmissive');sh.fragmentShader=sh.fragmentShader.replace(em?'#include <color_fragment>':'#include <map_fragment>',x=>x+'\n'+frag)}};m.customProgramCacheKey=()=>'sol'+frag;return m}
const CX=54.864,CZ=24.384;
const box=(x,y,z,w,h,d)=>{const g=new T.BoxGeometry(w,h,d);g.translate(x,y,z);return g.toNonIndexed()};
const cyl=(x,y,z,r0,r1,h,s=10)=>{const g=new T.CylinderGeometry(r1,r0,h,s);g.translate(x,y+h/2,z);return g.toNonIndexed()};
/** trees and ground beyond the walls */
export function treeline(g){// treeline and campus beyond the open corners
  const tr=[];seedR(77);const tc=[];for(let i=0;i<150;i++){const a=i/150*2*PI+sr()*.05,r=1.06+sr()*.25,x=CX+Math.cos(a)*175*r,z=CZ+Math.sin(a)*145*r,h=13+sr()*12;const ic=new T.IcosahedronGeometry(1,2),p=ic.attributes.position;for(let k=0;k<p.count;k++){const n=.78+.32*Math.sin(p.getX(k)*5.1+i)*Math.sin(p.getY(k)*4.3+i*2)*Math.sin(p.getZ(k)*4.7);p.setXYZ(k,p.getX(k)*n,p.getY(k)*n,p.getZ(k)*n)}ic.scale(6+sr()*4,h*.55,6+sr()*4);ic.translate(x,h*.62,z);ic.computeVertexNormals();tr.push(ic)}
  g.add(new T.Mesh(mergeGeometries(tr),solid({color:0x22351a,roughness:1},`float n=fract(sin(dot(floor(vWP*1.9),vec3(12.9,78.2,37.7)))*43758.5); float n2=fract(sin(dot(floor(vWP*.7),vec3(2.9,8.2,3.7)))*4758.5); diffuseColor.rgb*=.45+.75*n*n2+.3*n2;`)));
  const gnd=new T.Mesh(new T.CircleGeometry(420,48),solid({color:0x3a4033,roughness:1}));gnd.rotation.x=-PI/2;gnd.position.set(CX,-.05,CZ);g.add(gnd);}
// Seattle: the Sound, ferries, port cranes, a snowy peak and our own towers. No real building is copied.
export function seattle(g,A){seedR(404);const nt=A.fills?1:0,FG=A.air.horizon;
  const sea=new T.Mesh(new T.RingGeometry(150,640,64),new T.MeshStandardMaterial({color:nt?0x0a141f:A.wet?0x4a5a66:0x2f5468,roughness:.22,metalness:.1,envMapIntensity:1.1}));sea.rotation.x=-PI/2;sea.position.set(CX,.02,CZ);g.add(sea);
  const hz=(k)=>new T.Color(FG).multiplyScalar(k);
  // towers beyond the far end zone, off to one side of the scoreboard
  const win=nt?W.winNight:W.winDay;
  const TC_=[0x8c949b,0x6f7b86,0xa8a59c,0x53606c],by=TC_.map(()=>[]);
  for(let i=0;i<46;i++){const z=CZ-190+sr()*250,x=CX+250+sr()*120,m=Math.max(0,1-Math.abs(z-(CZ-95))/120),h=26+m*(45+sr()*95)+sr()*14,w=15+sr()*13,d=15+sr()*13,L=by[i%4];L.push(box(x,h/2,z,w,h,d));if(sr()<.5)L.push(box(x,h+4,z,w*.62,8,d*.62));if(sr()<.28)L.push(cyl(x,h,z,.7,.15,22+sr()*10,6))}
  by.forEach((L,i)=>{if(L.length)g.add(new T.Mesh(mergeGeometries(L),solid({color:TC_[i],roughness:.55,envMapIntensity:.9},win)))});
  // the peak, south and far away
  {const P=[],n=54,R=300,pk=170;for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,rad=(q,t)=>{const j=1+.13*Math.sin(q*7+1.3)+.08*Math.sin(q*17+t*5);return[Math.cos(q)*R*t*j,pk*Math.pow(1-t,1.32)+(t<1?Math.sin(q*13+t*9)*5*t:0),Math.sin(q)*R*t*j]},S=[.015,.1,.22,.38,.58,.8,1];for(let k=0;k<S.length-1;k++){const p=rad(a,S[k]),q=rad(b,S[k]),u=rad(a,S[k+1]),v=rad(b,S[k+1]);P.push(...p,...q,...u,...q,...v,...u)}}
    const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.computeVertexNormals();const F=new T.Color(FG),m=new T.ShaderMaterial({side:T.DoubleSide,fog:false,uniforms:{f:{value:F},n:{value:nt}},vertexShader:'varying vec3 p,q;void main(){p=position;q=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p,q;uniform vec3 f;uniform float n;void main(){vec3 N=normalize(q);float l=clamp(dot(N,normalize(vec3(-.6,.5,-.5)))*.5+.55,0.,1.);float r=sin(atan(p.z,p.x)*31.+p.y*.07)*9.+sin(atan(p.z,p.x)*11.)*13.;float s=smoothstep(62.,92.,p.y+r*1.5);vec3 c=mix(vec3(.10,.15,.22),vec3(.80,.86,.94),s)*(.35+l*.75);c=mix(c*(1.-n*.88),f*vec3(.78,.88,1.02),mix(.88,.46,smoothstep(0.,120.,p.y)));gl_FragColor=vec4(c,1.);}'});
    const M=new T.Mesh(G,m);M.position.set(CX+455,-6,CZ+165);g.add(M)}
  // evergreens on the near shore, thicker and darker than the maples
  {const t=[];for(let i=0;i<150;i++){const a=-.9+1.8*sr(),r=172+sr()*34,h=15+sr()*17,x=CX+Math.cos(a)*r,z=CZ+Math.sin(a)*r;for(let k=0;k<3;k++){const c=new T.ConeGeometry(h*(.24-k*.055),h*.5,7);c.translate(x,h*(.30+k*.24),z);t.push(c.toNonIndexed())}}g.add(new T.Mesh(mergeGeometries(t),solid({color:0x12261b,roughness:1},'float n=fract(sin(dot(floor(vWP*1.3),vec3(12.9,78.2,37.7)))*43758.5); diffuseColor.rgb*=.6+.7*n;')))}
  // port cranes and two ferries crossing
  {const c=[],b=(x,y,z,w,h,d)=>c.push(box(x,y,z,w,h,d));for(let i=0;i<4;i++){const x=CX+215,z=CZ+70+i*27;for(const q of[-6,6])for(const e of[-7,7])b(x+e,18,z+q,1.1,36,1.1);b(x,36,z,17,1.4,14);b(x,38,z,70,1.5,1.5);b(x,50,z,1.2,26,1.2)}g.add(new T.Mesh(mergeGeometries(c),solid({color:0x9a5a44,roughness:.8})))}
  W.ferry=[];for(const[z,d,s]of[[-150,310,1],[120,200,-1]]){const q=[box(0,4,0,14,5,62),box(0,9,0,12,5,52),box(0,13,0,10,3.4,38),box(0,17.5,0,4,6,6)],f=new T.Group();f.add(new T.Mesh(mergeGeometries(q),solid({color:0xeeece4,roughness:.5},'float w=step(.35,fract(vWP.z/3.))*step(.4,fract((vWP.y+.6)/5.))*step(vWP.y,15.)*step(5.5,vWP.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.06,.10,.14),w*step(.5,abs(vWN.x)));')));const h=new T.Mesh(box(0,1.4,0,15,3,66),solid({color:0x1d5a43,roughness:.5}));f.add(h);f.position.set(CX+d,0,CZ+z);g.add(f);W.ferry.push({o:f,s,z0:CZ+z})}
}
// the tunnel you run out of, behind the near end zone. Shown only while you walk out
export function tunnel(g){const P=[],id=[],n=22,m=25,R=2.5;for(let i=0;i<=m;i++)for(let k=0;k<=n;k++){const a=k/n*PI,r=R*(1+.05*Math.sin(i/m*PI*25));P.push(-23.5+i*.86,Math.sin(a)*r*1.12,CZ+Math.cos(a)*r)}for(let i=0;i<m;i++)for(let k=0;k<n;k++){const a=i*(n+1)+k,b=a+n+1;id.push(a,b,a+1,b,b+1,a+1)}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(id);G.computeVertexNormals();
  const M=new T.Mesh(G,solid({color:0xffffff,roughness:.7,side:T.DoubleSide},'float b=step(.5,fract(vWP.x/1.72)); diffuseColor.rgb=mix(uC1,uC2,b*.9)*(gl_FrontFacing?.8:.30);'));M.visible=false;g.add(M);W.tun=M}
export function crowdMat(tex,staff){const m=new T.MeshStandardMaterial({roughness:.9,side:T.DoubleSide,alphaToCoverage:true});m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,W.fu,{tC:{value:tex}});
    sh.vertexShader='attribute vec4 ip,ic; uniform float uT,uCheer; varying vec2 vQ; varying vec3 vWP; varying vec3 vDy; varying float vSh;uniform vec3 uC1,uC2,uC3,uC4;\n'+sh.vertexShader.replace('#include <beginnormal_vertex>','vec3 fc=normalize(vec3(cameraPosition.x-ip.x,0.,cameraPosition.z-ip.z)); vec3 objectNormal=normalize(fc+vec3(0.,.55,0.));')
      .replace('#include <begin_vertex>',staff?`vec3 rt=normalize(cross(vec3(0.,1.,0.),fc)); float id=floor(ip.w); vec3 transformed=ip.xyz+rt*position.x+vec3(0.,position.y,0.); transformed.y+=sin(uT*1.4+ic.y*20.)*.004; vWP=transformed; float ps=step(.55,ic.y); vQ=vec2((id+uv.x)/8.,.5-(ps+1.)*.25+uv.y*.25); vDy=ic.x<1.5?uC1:vec3(.55); if(ic.x>2.5)vDy=uC4; vSh=1.; if(uv.y<.5)vSh=1.;`
       :`vec3 rt=normalize(cross(vec3(0.,1.,0.),fc)); float id=floor(ip.w),r=ic.y; float up=smoothstep(r*.92,r*.92+.10,uCheer*1.1+.10*sin(uT*.21+ip.x*.05)); float hop=up*step(.35,fract(r*7.3))*abs(sin(uT*(5.5+r*2.)+r*30.))*.13*uCheer; float sit=(1.-up)*.44; 
        float ph=floor(uT*(1.2+r)+r*9.); float ps=up<.5?(r>.72?1.:0.):(fract(sin(ph*12.9+r*78.)*437.)<.62?2.:fract(r*17.)<.5?3.:1.); vec3 transformed=ip.xyz+rt*position.x*ic.z+vec3(0.,position.y*ic.z-.08-sit+hop,0.); transformed.x+=sin(uT*1.1+r*40.)*.02; vWP=transformed; vQ=vec2((id+mix(.02,.98,uv.x))/16.,1.-(ps+1.)*.125+uv.y*.125);
        vec3 wh=vec3(.66),bk=vec3(.05); vDy=ic.x<.5?mix(bk,wh,step(.5,fract(r*5.))):ic.x<1.5?uC1:ic.x<2.5?uC2:ic.x<3.5?wh:uC4; vDy*=.55+.55*fract(r*91.); vSh=.42+.58*smoothstep(.10,.75,uv.y);`);
    sh.fragmentShader=SUNSH+'varying vec2 vQ; varying vec3 vWP; varying vec3 vDy; varying float vSh; uniform sampler2D tC; uniform float uCD,uTun;\n'+sh.fragmentShader.replace('void main() {','void main() {if(uTun>.5&&vWP.x<-1.8&&pow((vWP.z-24.384)/2.5,2.)+pow(vWP.y/2.85,2.)<1.)discard;');patchSun(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`vec4 t=texture2D(tC,vQ); float al=smoothstep(.22,.5,t.a); if(al<.4)discard; vec3 c=pow(t.rgb,vec3(2.2))*1.25; float sm_=smoothstep(.84,.95,t.a); float l=dot(c,vec3(.3333)); c=mix(c,vDy*(.30+l*2.1),sm_); diffuseColor=vec4(c*vSh*uCD,al);`)};
  m.customProgramCacheKey=()=>'crowd'+(staff?1:0);return m}
