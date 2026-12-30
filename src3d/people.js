import * as T from 'three';
import {R} from './rig.js';
export const MAXA=112;
export const PE={sun:{value:new T.Vector4(.3,.8,.2,1)},stand:{value:new T.Vector4(0,0,0,0)}};
// ---- sunlight blocked by the stands, worked out per pixel from the sun angle (shared by every lit surface)
export const SUNSH=`
uniform vec4 uSunD; uniform vec4 uStand;
float hs1(float x){return fract(sin(x*127.1)*43758.5);}
float stadSun(vec3 p){
  if(uSunD.w<.5)return 1.;
  // the near and far stands are walls at z = zc +- d with a stepped roofline
  float zc=24.38,side=sign(uSunD.z),d=uStand.x; float t=(zc+side*d-p.z)/uSunD.z; vec3 q=p+uSunD.xyz*t;
  float x=q.x-54.86, top=uStand.y*(1.-smoothstep(62.,96.,abs(x))*.55); top+=step(abs(x),31.)*uStand.z; 
  float s1=smoothstep(-.35,.35,q.y-top);
  float sx=sign(uSunD.x); float t2=(54.86+sx*uStand.w-p.x)/uSunD.x; float s2=1.;
  if(abs(uSunD.x)>.02){vec3 r=p+uSunD.xyz*t2; s2=smoothstep(-.35,.35,r.y-uStand.y*.62*(1.-smoothstep(20.,40.,abs(r.z-zc))));}
  return min(s1,s2);}
`;
const VDEF=`
attribute float iRow; attribute vec4 si; attribute vec4 sw; attribute vec4 pt;
uniform highp sampler2D uBones; uniform highp sampler2D uAct;
flat varying vec4 vA0; flat varying vec4 vA1; flat varying vec4 vA2; flat varying vec4 vA3;
varying vec3 vRest; varying vec3 vRN; varying vec4 vPt; varying vec2 vU; varying vec3 vWP;
mat4 bM(float b,int r){int x=int(b+.5)*3;vec4 a=texelFetch(uBones,ivec2(x,r),0),c=texelFetch(uBones,ivec2(x+1,r),0),d=texelFetch(uBones,ivec2(x+2,r),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
mat4 skinM(){int r=int(iRow+.5);return bM(si.x,r)*sw.x+bM(si.y,r)*sw.y+bM(si.z,r)*sw.z+bM(si.w,r)*sw.w;}
`;
const HIDE=`
  { float part=floor(pt.w*255.+.5); int r=int(iRow+.5); vec4 a1=texelFetch(uAct,ivec2(1,r),0),a3=texelFetch(uAct,ivec2(3,r),0);
    bool hide=(part==7.&&a1.x<.5);
    // own body: everything on the head disappears for the man you are
    if(a3.x>.5){float hw=0.; for(int i=0;i<4;i++){float b=i==0?si.x:i==1?si.y:i==2?si.z:si.w,w=i==0?sw.x:i==1?sw.y:i==2?sw.z:sw.w; if(b>=4.&&b<=5.)hw+=w;} if(hw>.35||(part>3.5&&part<7.5)||part==10.)hide=true; if(part==1.&&position.y>.0&&a3.x<1.5){ vec3 q=position*1.6; if(q.y>.80&&length(vec2(q.x,q.z-.02))<.17)hide=true; } }
    if(hide)transformed=vec3(0.,-60.,0.); }
`;
export function geoms(H,bin){
  const G={},dt={int16:Int16Array,int8:Int8Array,uint8:Uint8Array,uint16:Uint16Array,uint32:Uint32Array},rd=a=>new dt[a[2]](bin,a[0],a[1]);
  for(const l of['hero','l0','l1','l2','r0','r1']){const o=H[l],rf=l[0]==='r',ix=new T.BufferAttribute(rd(o.ix),1),uv=new T.BufferAttribute(rd(o.uv),2,true),si=new T.BufferAttribute(rd(o.si),4,false),sw=new T.BufferAttribute(rd(o.sw),4,true),pt=new T.BufferAttribute(rd(o.pt),4,true);
    G[l]=H.builds.map((_,k)=>{if(rf&&k!==1)return null;const g=new T.InstancedBufferGeometry();g.setIndex(ix);g.setAttribute('position',new T.BufferAttribute(rd(o['p'+k]),4===o['p'+k][1]/o.n?4:3,true));g.setAttribute('normal',new T.BufferAttribute(rd(o['n'+k]),4,true));g.setAttribute('uv',uv);g.setAttribute('si',si);g.setAttribute('sw',sw);g.setAttribute('pt',pt);g.instanceCount=0;return g})}
  return G}
const FDEF=`
flat varying vec4 vA0; flat varying vec4 vA1; flat varying vec4 vA2; flat varying vec4 vA3;
varying vec3 vRest; varying vec3 vRN; varying vec4 vPt; varying vec2 vU; varying vec3 vWP;
uniform sampler2D tSkin,tSkinN,tCloth,tHelm,tWeave,tDig,tName; uniform vec3 uTeam[32]; uniform float uNear;
#ifdef HERO
uniform sampler2D tHand,tHandN;
#endif
vec3 oN; float oPart; float oGloss; vec3 oSSS;
vec3 TC(int i){return uTeam[int(vA0.x+.5)*8+i];}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 pert(vec3 N,vec3 P,vec2 uv,vec2 n,float k){
  vec3 q0=dFdx(P),q1=dFdy(P);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 q1p=cross(q1,N),q0p=cross(N,q0);vec3 Tn=q1p*s0.x+q0p*s1.x,B=q1p*s0.y+q0p*s1.y;float d=max(dot(Tn,Tn),dot(B,B));if(d<=1e-20)return N;float s=inversesqrt(d);
  return normalize(Tn*n.x*k*s+B*n.y*k*s+N);}
vec2 dig(float num,vec2 p,vec2 dx,vec2 dy){ // p in 0..1 box covering the whole number
  if(p.x<0.||p.x>1.||p.y<0.||p.y>1.)return vec2(0.);
  float a=floor(num/10.),b=mod(num,10.);float c;vec2 q=p;vec2 gx=dx,gy=dy;
  if(num<10.){q.x=(p.x-.25)*2.;if(q.x<0.||q.x>1.)return vec2(0.);c=b;}else if(p.x<.5){c=a;q.x=p.x*2.;}else{c=b;q.x=p.x*2.-1.;}
  return textureGrad(tDig,vec2((c+.03+q.x*.94)/10.,q.y),dx*vec2(.19,1.),dy*vec2(.19,1.)).rg;}
`;
const FCOL=`
  float part=floor(vPt.w*255.+.5); oPart=part; vec3 N0=normalize(vNormal)*(gl_FrontFacing?1.:-1.); vec3 col=vec3(.5); float ro=.7,me=0.,ao=1.; vec3 P=-vViewPosition; oSSS=vec3(0.); oGloss=0.; float dist=length(vViewPosition); float nearK=1.-smoothstep(5.,13.,dist);
  vec3 rp=vRest;
  if(part<.5||part==10.){
    float tone=vA0.z; vec2 su=vec2(vU.x*.5,vU.y); vec3 cd=texture2D(tSkin,su).rgb, cl=texture2D(tSkin,su+vec2(.5,0.)).rgb; vec2 sn=texture2D(tSkinN,vU).rg*2.-1.;
    #ifdef HERO
      vec2 hu=(vU-vec2(.3516,0.))/vec2(.42,.209); if(hu.x>0.&&hu.x<1.&&hu.y>0.&&hu.y<1.&&vPt.z>.02){vec2 h2=vec2(hu.x,hu.y*.5);cd=texture2D(tHand,h2+vec2(0.,.5)).rgb;cl=texture2D(tHand,h2).rgb;sn=(texture2D(tHandN,hu).rg*2.-1.)*1.2;}
    #endif
    col=mix(cd,cl,tone); col=pow(max(col,0.),vec3(2.2))*mix(vec3(1.02,.98,.95),vec3(.74,.70,.68),tone)*(.86+.28*vA0.w); ro=.58-.16*vA2.w; 
    ro+=.12*(vn(vU*420.)-.5); N0=pert(N0,P,vU,sn,.7*nearK+.15); oSSS=vec3(.20,.06,.035)*(.35+.65*tone); oGloss=vA2.w;
    float arm=vPt.x,leg=vPt.y,hand=vPt.z; float left=step(0.,rp.x);
    float sl=arm>.001?mix(vA1.z,vA1.y,left):0.; // 0 bare, 1 full sleeve, 2 elbow band, 3 wrist tape, 4 half sleeve
    float cov=0.; if(sl>.5&&sl<1.5)cov=step(arm,.955); else if(sl>1.5&&sl<2.5)cov=step(.42,arm)*step(arm,.62); else if(sl>2.5&&sl<3.5)cov=step(.90,arm)*step(arm,.985); else if(sl>3.5)cov=step(arm,.70);
    vec3 sc=sl>2.5&&sl<3.5?vec3(.82):TC(7);
    if(cov>.5&&hand<.5){vec2 w=texture2D(tWeave,vec2(arm*22.,vU.y*60.)).rg*2.-1.;col=sc;ro=.72;N0=pert(normalize(vNormal),P,vU,w,.18*nearK);oSSS=vec3(0.);oGloss=0.;ao=.85+.15*vn(vU*300.);}
    float gl=vA1.w; if(gl>.5&&(hand>.5||arm>.945)&&arm>.001){ // receiver gloves: tacky palm, knit back, cuff
      vec3 gc=gl<1.5?vec3(.86):gl<2.5?vec3(.025):TC(0)*.9; float palm=smoothstep(.2,-.2,dot(normalize(vRN),vec3(0.,.5,.6)*vec3(left*2.-1.,1.,1.))); vec2 w=texture2D(tWeave,vU*vec2(46.)).rg*2.-1.; float seam=smoothstep(.06,.0,abs(fract(vU.x*38.)-.5))*.0;
      col=mix(gc,gl<1.5?vec3(.55):vec3(.10),palm*.55); ro=mix(.62,.38,palm); if(arm<.965&&hand<.5)col=gl<1.5?TC(1)*.8+.03:vec3(.7); N0=pert(normalize(vNormal),P,vU,w,.28*nearK); oSSS=vec3(0.);oGloss=0.;}
    if(leg>.001){float ss=vA2.x; float topS=ss<.5?.46:ss<1.5?.17:.64; if(leg>topS){ // socks
        vec3 kc=TC(6); float band=leg-topS; if(band<.035)kc=mix(TC(1),kc,.15); float rib=abs(sin(vU.x*900.)); col=kc*(.86+.14*rib); ro=.86; ao=1.-.25*smoothstep(.02,.0,band); N0=normalize(vNormal);oSSS=vec3(0.);oGloss=0.;}
      else if(vA3.w>.55&&leg>.10&&leg<.24){col=mix(vec3(.02),TC(1),.0);ro=.6;oSSS=vec3(0.);oGloss=0.;} }
    if(part==10.){vec2 e=vU*2.-1.;float r=length(e);col=mix(vec3(.62,.58,.55),vec3(.055,.025,.012),smoothstep(.46,.42,r));col*=1.-.95*smoothstep(.19,.16,r);ro=.06;oSSS=vec3(0.);N0=normalize(vNormal);oGloss=0.;}
    ao*=1.-.75*smoothstep(1.42,1.60,rp.y+.0)*step(arm,.001)*step(leg,.001);
  }
  else if(part<1.5){ // jersey
    vec4 c=texture2D(tCloth,vec2(vU.x*.5,vU.y)); ao=clamp((c.b-.35)/.65,0.,1.); ao=.45+.55*ao; N0=pert(N0,P,vU,c.rg*2.-1.,1.25);
    vec2 wu=rp.xy*vec2(1.,1.)*17.+vec2(rp.z*9.,0.); vec4 w=texture2D(tWeave,wu); N0=pert(N0,P,wu,w.rg*2.-1.,.22*nearK); 
    col=TC(0); float sx=vPt.x, v=vPt.y*.6+.35; float back=step(vRN.z,0.);
    if(sx>.80&&sx<.965)col=TC(1); if(sx>.86&&sx<.905)col=TC(0);
    float nr=length(vec2(rp.x*1.02,rp.z-.018)); if(v>.76&&nr<.128)col=TC(1);
    float isTV=step(.35,vRN.y);
    vec2 np=vec2((back>.5?-rp.x:rp.x)/ (back>.5?.27:.25)+.5,(v-(back>.5?.525:.535))/(back>.5?.245:.205));
    vec2 ndx=dFdx(np),ndy=dFdy(np); if(abs(ndx.x)+abs(ndy.x)>.4){ndx=vec2(.02);ndy=vec2(.02);} if(abs(vRN.z)>.30&&vA0.x<1.5){vec2 d=dig(vA0.y,np,ndx,ndy); col=mix(col,TC(3),smoothstep(.35,.65,d.g)); col=mix(col,TC(2),smoothstep(.35,.65,d.r)); ro-=.12*d.g;}
    vec2 tv=vec2((rp.z+.055)/.13*(rp.x>0.?1.:-1.)+(rp.x>0.?0.:1.),1.-(abs(rp.x)-.165)/.10); tv.x=1.-tv.x; vec2 tdx=dFdx(tv),tdy=dFdy(tv); if(isTV>.5&&v>.72&&vA0.x<1.5){vec2 d=dig(vA0.y,tv,tdx,tdy);col=mix(col,TC(2),smoothstep(.35,.65,d.r));}
    if(back>.5&&uNear>.5){vec2 nu=vec2(-rp.x/.30+.5,(v-.785)/.05); if(nu.x>0.&&nu.x<1.&&nu.y>0.&&nu.y<1.){float a=texture2D(tName,vec2(nu.x,(vA3.z+nu.y)/${MAXA}.)).r;col=mix(col,TC(2),smoothstep(.3,.7,a));}}
    ro=.74+ro*0.; col*=.90+.10*w.b;
    float d=vA2.z; if(d>.01){float n=vn(rp.xy*9.+vA3.w*50.)*.6+vn(rp.zy*31.+vA3.w*20.)*.4; float m=smoothstep(1.-d*.62,1.05-d*.45,n); col=mix(col,mix(vec3(.075,.095,.025),vec3(.10,.065,.035),vn(rp.xy*14.)),m*.62);}
    if(vA0.x>1.5&&vA0.x<2.5){N0=normalize(vNormal);N0=pert(N0,P,wu,w.rg*2.-1.,.2*nearK);ao=1.;float st=step(.5,fract((back>.5?-1.:1.)*rp.x*17.+.25));col=mix(vec3(.02),vec3(.80),st);if(sx>.05)col=mix(vec3(.02),vec3(.80),step(.5,fract(sx*4.5)));if(nr<.115&&v>.76)col=vec3(.02);}
  }
  else if(part<2.5||part==11.){ // pants and belt
    if(part==11.){col=mix(TC(1),vec3(.03),.35);ro=.45;ao=.8;}
    else{vec4 c=texture2D(tCloth,vec2(.5+vU.x*.5,vU.y)); ao=.5+.5*clamp((c.b-.35)/.65,0.,1.); N0=pert(N0,P,vU,c.rg*2.-1.,1.35); vec2 wu=vec2(rp.x+rp.z,rp.y)*26.; vec4 w=texture2D(tWeave,wu); N0=pert(N0,P,wu,w.rg*2.-1.,.10*nearK);
    col=TC(4); float s=vPt.x; if(s<.165)col=TC(0); if(s<.085)col=TC(1); ro=.50;
    float d=vA2.z; if(d>.01){float n=vn(vec2(rp.x*13.+rp.z*8.,rp.y*8.)+vA3.w*30.)*.65+vn(rp.xy*37.)*.35; float kn=smoothstep(.35,.0,vPt.y)*.35; float m=smoothstep(1.02-d*.62-kn*d,1.08-d*.42,n); col=mix(col,mix(vec3(.07,.10,.02),vec3(.11,.07,.035),vn(rp.zy*12.)),m*.72);}
    if(vA0.x>1.5&&vA0.x<2.5){col=vec3(.022);N0=normalize(vNormal);ao=1.;} }
  }
  else if(part<3.5||part==8.||part==9.){ // cleats
    vec3 sc=vA2.y<.5?vec3(.80):vA2.y<1.5?vec3(.022):TC(0); if(part==8.){col=vA2.y<.5?vec3(.62):vec3(.03);ro=.35;}else if(part==9.){col=mix(TC(1),vec3(.7),.3);ro=.8;}else{vec2 wu=rp.zy*34.;vec4 w=texture2D(tWeave,wu);col=sc*(.86+.14*w.b);ro=.48;N0=pert(N0,P,wu,w.rg*2.-1.,.25*nearK); float sw=smoothstep(.0,.012,abs(rp.y+.765-(.5-rp.z)*.10)-.012); if(rp.z>.0&&rp.z<.15)col=mix(TC(1),col,sw); if(rp.z>.19)col*=.92;}
    float d=vA2.z;col=mix(col,vec3(.06,.07,.02),smoothstep(.75-d*.5,.95,vn(rp.xz*40.+vA3.w*9.))*(.25+d*.5));
  }
  else if(part<4.5){ // helmet shell
    vec4 h=texture2D(tHelm,vU); N0=pert(N0,P,vU,h.rg*2.-1.,1.); float dk=h.b; col=TC(5); float ax=abs(rp.x); if(rp.y>1.12-.0){ if(ax<.030)col=TC(1); if(ax<.017)col=TC(0)*.0+mix(TC(0),TC(2),.0); }
    ro=.17; me=0.; float sp=h21(floor(vU*1800.)); col*=.94+.12*sp; ro=mix(.6,ro,dk); col=mix(vec3(.012),col,dk); oGloss=2.*dk;
    vec2 lg=vec2((rp.x>0.?-1.:1.)*(rp.z-.015)/.115+.5,(rp.y-1.075)/.10+.5); if(ax>.06&&lg.x>0.&&lg.x<1.&&lg.y>0.&&lg.y<1.){vec2 L=texture2D(tDig,vec2((vA0.x+lg.x)/2.*.2+.0,0.)).ba*0.; vec4 q=texture2D(tName,vec2((vA0.x*.5+lg.x*.5),(${MAXA-4}.+lg.y*3.9)/${MAXA}.));col=mix(col,TC(1),smoothstep(.3,.7,q.g));col=mix(col,TC(2),smoothstep(.3,.7,q.r));}
    float sc=vn(vU*vec2(60.,240.)+vA3.w*40.);col=mix(col,vec3(.5),smoothstep(.83,.9,sc)*.16*vA2.z);ro+=smoothstep(.6,.9,sc)*.25*vA2.z;
  }
  else if(part<5.5){col=uTeam[int(vA0.x+.5)*8+7];col=mix(TC(1),TC(5),step(.5,fract(vA0.x*.0+.0)));col=TC(1);ro=.24;oGloss=1.;}
  else if(part<6.5){col=vec3(.62);ro=.55; float ins=smoothstep(.118,.10,length(vec3(rp.x,rp.y-1.076,rp.z-.042))); col=mix(col,vec3(.05),ins);ao=mix(1.,.35,ins);}
  else if(part>11.5){col=vec3(.02);ro=.8;if(vRN.y>-.5&&abs(abs(rp.x)-.045)<.0022&&rp.y>1.11)col=vec3(.7);}
  else {col=vec3(.006);ro=.045;me=.0;oGloss=2.;} 
  if(part>.5&&part<3.)col*=.80; diffuseColor.rgb=col; oN=normalize(N0); float roughnessFactor=clamp(ro,.04,1.); float metalnessFactor=me; float cAO=ao;
`;
export function patchSun(sh){sh.uniforms.uSunD=PE.sun;sh.uniforms.uStand=PE.stand;sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_begin>',()=>T.ShaderChunk.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap/,m=>'directLight.color *= stadSun(vWP); '+m))}
export function peopleMat(tx,U,hero){
  const m=new T.MeshStandardMaterial({roughness:.7,metalness:0,envMapIntensity:1});m.defines={...(m.defines||{}),...(hero?{HERO:1}:{})};
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U,{tSkin:{value:tx.skin},tSkinN:{value:tx.skin_n},tCloth:{value:tx.cloth_n},tHelm:{value:tx.helm_n},tWeave:{value:tx.weave_n}});if(hero){sh.uniforms.tHand={value:tx.hand};sh.uniforms.tHandN={value:tx.hand_n}}
    sh.vertexShader=VDEF+sh.vertexShader.replace('#include <beginnormal_vertex>','mat4 sM=skinM(); vec3 objectNormal=mat3(sM)*normal.xyz; vRN=normal.xyz;')
      .replace('#include <begin_vertex>','vRest=position*1.6; vec3 transformed=(sM*vec4(vRest+vec3(0.,.82,0.),1.)).xyz; vPt=pt; vU=uv; {int r=int(iRow+.5);vA0=texelFetch(uAct,ivec2(0,r),0);vA1=texelFetch(uAct,ivec2(1,r),0);vA2=texelFetch(uAct,ivec2(2,r),0);vA3=texelFetch(uAct,ivec2(3,r),0);}'+HIDE+' vWP=transformed;');
    sh.fragmentShader=SUNSH+FDEF+sh.fragmentShader;patchSun(sh);
    sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',FCOL).replace('#include <roughnessmap_fragment>','').replace('#include <metalnessmap_fragment>','').replace('#include <normal_fragment_begin>','vec3 normal=oN; vec3 nonPerturbedNormal=normalize(vNormal); float faceDirection=1.;').replace('#include <normal_fragment_maps>','')
      .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse*=cAO; reflectedLight.indirectSpecular*=cAO*mix(.55,1.,step(.5,oGloss)); reflectedLight.directDiffuse*=mix(1.,cAO,.45);
        #if NUM_DIR_LIGHTS > 0
        { // light bleeding through skin at the edge of the shadow
          float nl=dot(oN,directionalLights[0].direction); float wrap=smoothstep(-.45,.35,nl)-clamp(nl,0.,1.)*.8; reflectedLight.directDiffuse+=oSSS*diffuseColor.rgb*directionalLights[0].color*max(wrap,0.)*.42*stadSun(vWP); }
        #endif`)};
  m.customProgramCacheKey=()=>'ppl'+(hero?1:0);return m}
export function depthMat(U){const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});m.onBeforeCompile=sh=>{sh.uniforms.uBones=U.uBones;sh.uniforms.uAct=U.uAct;sh.vertexShader='attribute float iRow; attribute vec4 si; attribute vec4 sw; attribute vec4 pt; uniform highp sampler2D uBones,uAct;\n'+VDEF.slice(VDEF.indexOf('mat4 bM'))+sh.vertexShader.replace('#include <begin_vertex>','mat4 sM=skinM(); vec3 transformed=(sM*vec4(position*1.6+vec3(0.,.82,0.),1.)).xyz; { float part=floor(pt.w*255.+.5); if(part==7.||part==10.)transformed=vec3(0.,-60.,0.); }')};m.customProgramCacheKey=()=>'pplD';return m}
export class People{
  constructor(scene,H,bin,tx){this.G=geoms(H,bin);this.bones=new Float32Array(168*MAXA*4);this.act=new Float32Array(8*MAXA*4);
    const bt=this.bt=new T.DataTexture(this.bones,168,MAXA,T.RGBAFormat,T.FloatType);bt.needsUpdate=true;const at=this.at=new T.DataTexture(this.act,8,MAXA,T.RGBAFormat,T.FloatType);at.needsUpdate=true;
    this.team=Array.from({length:32},()=>new T.Color(1,1,1));this.nameC=document.createElement('canvas');this.nameC.width=512;this.nameC.height=MAXA*24;this.nameT=new T.CanvasTexture(this.nameC);this.nameT.generateMipmaps=true;this.nameT.anisotropy=8;
    this.U={uBones:{value:bt},uAct:{value:at},uTeam:{value:this.team},tDig:{value:digits()},tName:{value:this.nameT},uNear:{value:1}};
    const mat=peopleMat(tx,this.U,false),hm=peopleMat(tx,this.U,true),dm=depthMat(this.U);this.ms=[];
    for(const l of['hero','l0','l1','l2','r0','r1'])this.G[l].forEach((g,k)=>{if(!g){this.ms.push({l,k,m:{},a:null,n:0,x:1});return}const a=new T.InstancedBufferAttribute(new Float32Array(MAXA),1);a.setUsage(T.DynamicDrawUsage);g.setAttribute('iRow',a);const m=new T.Mesh(g,l==='hero'?hm:mat);m.customDepthMaterial=dm;m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;m.visible=false;scene.add(m);this.ms.push({l,k,m,a,n:0})})}
  begin(){for(const x of this.ms)x.n=0}
  put(lod,k,row){const x=this.ms[(lod<0?0:lod+1)*4+k];x.a.array[x.n++]=row}
  end(){for(const x of this.ms){if(x.x)continue;x.m.visible=x.n>0;x.m.geometry.instanceCount=x.n;if(x.n)x.a.needsUpdate=true}this.bt.needsUpdate=true;this.at.needsUpdate=true}
  setBones(row,m){this.bones.set(m,row*168*4)}
  setAct(row,a){this.act.set(a,row*32)}
  setTeam(i,cs){cs.forEach((c,j)=>this.team[i*8+j].set(c))}
  name(row,s){const g=this.nameC.getContext('2d'),h=24,y=(MAXA-1-row)*h;g.fillStyle='#000';g.fillRect(0,y,512,h);g.fillStyle='#f00';g.font='800 25px "Saira Condensed","Arial Narrow",sans-serif';g.textAlign='center';g.textBaseline='middle';g.save();g.translate(256,y+h/2+1.5);const w=g.measureText(s).width;g.scale(Math.min(1.75,480/w),1);g.fillText(s,0,0);g.restore();this.nameT.needsUpdate=true}
  logo(i,s){const g=this.nameC.getContext('2d'),h=24,y0=0;g.save();g.beginPath();g.rect(i*256,y0,256,96);g.clip();g.fillStyle='#000';g.fillRect(i*256,y0,256,96);g.globalCompositeOperation='lighter';g.font='900 italic 92px "Saira Condensed","Arial Narrow",sans-serif';g.textAlign='center';g.textBaseline='middle';g.translate(i*256+128,y0+52);const w=g.measureText(s).width;g.scale(Math.min(2.2,190/w),.92);g.strokeStyle='#0f0';g.lineWidth=12;g.lineJoin='round';g.strokeText(s,0,0);g.fillStyle='#f00';g.fillText(s,0,0);g.restore();this.nameT.needsUpdate=true}
}
export function digits(){const c=document.createElement('canvas');c.width=1280;c.height=192;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,1280,192);g.globalCompositeOperation='lighter';g.lineJoin='miter';g.miterLimit=2.2;
  // block numerals drawn as strokes
  const L=18,Rr=110,Tt=20,Bb=172,M=96,w=30,ch=16;const seg={a:[[L,Tt],[Rr,Tt]],g:[[L,M],[Rr,M]],d:[[L,Bb],[Rr,Bb]],f:[[L,Tt],[L,M]],b:[[Rr,Tt],[Rr,M]],e:[[L,M],[L,Bb]],c:[[Rr,M],[Rr,Bb]]};
  const P=[ [[L,Tt,Rr,Tt,Rr,Bb,L,Bb,L,Tt]], [[44,Tt+4,68,Tt,68,Bb],[40,Bb,96,Bb]], [[L,Tt+30,L,Tt,Rr,Tt,Rr,M-4,L,Bb-26,L,Bb,Rr+2,Bb]], [[L,Tt+26,L,Tt,Rr,Tt,Rr,Bb,L,Bb,L,Bb-26],[40,M,Rr,M]], [[84,Bb,84,Tt,L,M+30,Rr+8,M+30]], [[Rr,Tt,L,Tt,L,M-6,Rr,M-6,Rr,Bb,L,Bb,L,Bb-26]], [[Rr,Tt+26,Rr,Tt,L,Tt,L,Bb,Rr,Bb,Rr,M,L,M]], [[L,Tt+24,L,Tt,Rr,Tt,Rr,Tt+30,58,Bb]], [[L,Tt,Rr,Tt,Rr,Bb,L,Bb,L,Tt],[L,M,Rr,M]], [[L,Bb-26,L,Bb,Rr,Bb,Rr,Tt,L,Tt,L,M,Rr,M]]];
  for(let i=0;i<10;i++){g.save();g.beginPath();g.rect(i*128,0,128,192);g.clip();g.translate(i*128,0);const dr=(lw,cs)=>{g.strokeStyle=cs;g.lineWidth=lw;for(const p of P[i]){g.beginPath();for(let k=0;k<p.length;k+=2)k?g.lineTo(p[k],p[k+1]):g.moveTo(p[k],p[k+1]);g.stroke()}};
    // squeeze a touch so the outline fits the cell
    g.translate(64,96);g.scale(.84,.86);g.translate(-64,-96);dr(w+14,'#0f0');dr(w,'#f00');g.restore()}
  const t=new T.CanvasTexture(c);t.anisotropy=8;t.generateMipmaps=true;return t}
