import * as T from 'three';
import {R} from './rig.js';import {TW_,TH_,paint,plain,slots as kitSlots,numerals,FONTS} from './kits.js';import {LODS,TW,rd,lodInfo,bake,shapeTex} from './shape.js';
export const MAXA=112;const NH=36; // pixels per name
// the sun, the stand shade and the shadows are in light.js, shared by every lit surface
export {PE,SUNSH,patchSun} from './light.js';import {SUNSH,patchSun} from './light.js';
const VDEF=`
attribute float iRow; attribute vec4 si; attribute vec4 sw; attribute vec4 pt; attribute vec4 hm;
uniform highp sampler2D uBones; uniform highp sampler2D uAct; uniform highp isampler2D uShp; uniform int uRows;
flat varying vec4 vA0; flat varying vec4 vA1; flat varying vec4 vA2; flat varying vec4 vA3;
flat varying vec4 vA4; flat varying vec4 vA5; flat varying vec4 vA6; flat varying vec4 vA7;
varying vec3 vRest; varying vec3 vRN; varying vec4 vPt; varying vec2 vU; varying vec3 vWP; varying vec4 vHm;
mat4 bM(float b,int r){int x=int(b+.5)*3;vec4 a=texelFetch(uBones,ivec2(x,r),0),c=texelFetch(uBones,ivec2(x+1,r),0),d=texelFetch(uBones,ivec2(x+2,r),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
mat4 skinM(){int r=int(iRow+.5);return bM(si.x,r)*sw.x+bM(si.y,r)*sw.y+bM(si.z,r)*sw.z+bM(si.w,r)*sw.w;}
vec3 sP,sN;
void shp(){int s=int(texelFetch(uAct,ivec2(4,int(iRow+.5)),0).w+.5);ivec4 q=texelFetch(uShp,ivec2(gl_VertexID%2048,gl_VertexID/2048+s*uRows),0);sP=vec3(q.xyz)/32767.*1.6;int w=q.w+32768;vec2 e=vec2(float(w>>8),float(w&255))/255.*2.-1.;vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x<0.?-1.:1.,n.y<0.?-1.:1.);sN=normalize(n);}
bool bitOn(float f,int b){return (int(f+.5)&b)!=0;}
float hs(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
// which pieces this man is wearing, and the thickness of his beard
bool gone(){ float part=floor(pt.w*255.+.5); int r=int(iRow+.5); vec4 a1=texelFetch(uAct,ivec2(1,r),0),a3=texelFetch(uAct,ivec2(3,r),0),a4=texelFetch(uAct,ivec2(4,r),0),a5=texelFetch(uAct,ivec2(5,r),0); float g=a4.x;
    bool hel=a4.z>.5;
    if(part==4.||part==5.||part==6.||part==7.||part==13.||part==14.){ if(!hel)return true; if(part==7.&&a1.x<.5)return true; if(part==5.&&a4.y>.5&&a4.y<1.5)return true; if(part==13.&&(a4.y<.5||a4.y>1.5))return true; if(part==14.&&a4.y<1.5)return true; }
    bool base=bitOn(g,8192); if(part==28.)return !base||a3.x>.5; if(base&&(part==1.||part==2.||part==11.||(part>14.&&part<26.)))return true;
    if(part>14.&&part<34.){
      if(part==15.&&!bitOn(g,1)||part==16.&&!bitOn(g,2)||part==17.&&!bitOn(g,4)||part==18.&&!bitOn(g,8)||part==19.&&!bitOn(g,16)||part==20.&&!bitOn(g,32)||part==21.&&!bitOn(g,64)||part==22.&&!bitOn(g,128)||part==23.&&!bitOn(g,256)||part==25.&&!bitOn(g,512))return true;
      if(part==26.&&a5.x!=1.||part==27.&&a5.x!=2.)return true;
      if(part>=30.){ if(hel||part-27.!=a5.z)return true; } }
    // the man you are: nothing on the head
    if(a3.x>.5){float hw=0.; for(int i=0;i<4;i++){float b=i==0?si.x:i==1?si.y:i==2?si.z:si.w,w=i==0?sw.x:i==1?sw.y:i==2?sw.z:sw.w; if(b>=4.&&b<=5.)hw+=w;} if(hw>.35||(part>3.5&&part<7.5)||part==10.||part==13.||part==14.||part==24.||part==25.||part==26.||part==27.||part>=30.)return true; if(part==1.&&a3.x<1.5){ vec3 q=position*1.6; if(q.y>.80&&length(vec2(q.x,q.z-.02))<.17)return true; } }
    return false; }
`;
export function geoms(H){
  const G={};for(const l of LODS){const o=H[l],g=new T.InstancedBufferGeometry();g.setIndex(new T.BufferAttribute(rd(o.ix),1));g.setAttribute('position',new T.BufferAttribute(rd(o.p),3,true));g.setAttribute('normal',new T.BufferAttribute(rd(o.n_),4,true));g.setAttribute('uv',new T.BufferAttribute(rd(o.uv),2,true));g.setAttribute('si',new T.BufferAttribute(rd(o.si),4,false));g.setAttribute('sw',new T.BufferAttribute(rd(o.sw),4,true));g.setAttribute('pt',new T.BufferAttribute(rd(o.pt),4,true));g.setAttribute('hm',new T.BufferAttribute(rd(o.hm),4,true));g.instanceCount=0;G[l]=g}
  return G}
const FDEF=`
flat varying vec4 vA0; flat varying vec4 vA1; flat varying vec4 vA2; flat varying vec4 vA3;
varying vec3 vRest; varying vec3 vRN; varying vec4 vPt; varying vec2 vU; varying vec3 vWP;
flat varying vec4 vA4; flat varying vec4 vA5; flat varying vec4 vA6; flat varying vec4 vA7; varying vec4 vHm;
uniform sampler2D tHair; uniform sampler2D tSkin,tSkinN,tCloth,tHelm,tWeave,tDig,tName,tKit; uniform vec3 uTeam[48]; uniform vec4 uKit[4]; uniform float uKR; uniform float uNear;
#ifdef HERO
uniform sampler2D tHand,tHandN;
#endif
vec3 oN; float oPart; float oGloss; vec3 oSSS;
vec3 TC(int i){return uTeam[int(vA0.x+.5)*12+i];}
vec4 KP(){return uKit[int(vA0.x+.5)];}
// painted uniform tile: square s of this team's row, p from 0 to 1 with y up
vec3 KT(float s,vec2 p){vec2 a=dFdx(p),b=dFdy(p);if(abs(a.x)+abs(b.x)>.25){a.x=.002;b.x=0.;}p=clamp(p,.004,.996);vec2 k=vec2(.25,1./uKR);return textureGrad(tKit,vec2((s+p.x)*.25,1.-(floor(vA0.x+.5)+1.-p.y)/uKR),a*k,b*k).rgb;}
vec3 KS(float r,vec2 p){return KT(3.,vec2(p.x,(3.-r+clamp(p.y,.04,.96))*.25));}
float dff(vec3 a,vec3 b){vec3 d=abs(a-b);return smoothstep(.004,.02,max(d.x,max(d.y,d.z)));}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 pert(vec3 N,vec3 P,vec2 uv,vec2 n,float k){
  vec3 q0=dFdx(P),q1=dFdy(P);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 q1p=cross(q1,N),q0p=cross(N,q0);vec3 Tn=q1p*s0.x+q0p*s1.x,B=q1p*s0.y+q0p*s1.y;float d=max(dot(Tn,Tn),dot(B,B));if(d<=1e-20)return N;float s=inversesqrt(d);
  return normalize(Tn*n.x*k*s+B*n.y*k*s+N);}
vec3 dig(float num,vec2 p,vec2 dx,vec2 dy){ // p in 0..1 box covering the whole number
  if(p.x<0.||p.x>1.||p.y<0.||p.y>1.)return vec3(0.);
  float a=floor(num/10.),b=mod(num,10.);float c;vec2 q=p;vec2 gx=dx,gy=dy;
  if(num<10.){q.x=(p.x-.25)*2.;if(q.x<0.||q.x>1.)return vec3(0.);c=b;}else if(p.x<.5){c=a;q.x=p.x*2.;}else{c=b;q.x=p.x*2.-1.;}
  float fr=KP().z; vec2 em=min(p,1.-p); float mk=smoothstep(.004,.035,min(em.x,em.y))*(num<10.?1.:smoothstep(.0,.012,min(q.x,1.-q.x))); return mk*textureGrad(tDig,vec2((c+.02+q.x*.96)/10.,1.-(fr+1.-clamp(q.y,.03,.97))/${FONTS}.),dx*vec2(.19,1./${FONTS}.),dy*vec2(.19,1./${FONTS}.)).rgb;}
`;
const FCOL=`
  float part=floor(vPt.w*255.+.5); oPart=part; vec3 NG=normalize(vNormal)*(gl_FrontFacing?1.:-1.); vec3 N0=NG; vec3 col=vec3(.5); float ro=.7,me=0.,ao=1.; vec3 P=-vViewPosition; oSSS=vec3(0.); oGloss=0.; float dist=length(vViewPosition); float nearK=1.-smoothstep(5.,13.,dist);
  vec3 rp=vRest;
  if(part<.5||part==10.){
    float tone=vA0.z; vec2 su=vec2(vU.x*.5,vU.y); vec3 cd=texture2D(tSkin,su).rgb, cl=texture2D(tSkin,su+vec2(.5,0.)).rgb; vec2 sn=texture2D(tSkinN,vU).rg*2.-1.;
    #ifdef HERO
      vec2 hu=(vU-vec2(.3516,0.))/vec2(.42,.209); if(hu.x>0.&&hu.x<1.&&hu.y>0.&&hu.y<1.&&vPt.z>.02){vec2 h2=vec2(hu.x,hu.y*.5);cd=texture2D(tHand,h2+vec2(0.,.5)).rgb;cl=texture2D(tHand,h2).rgb;sn=(texture2D(tHandN,hu).rg*2.-1.)*1.2;}
    #endif
    col=mix(cd,cl,tone); col=pow(max(col,0.),vec3(2.2)); col=mix(vec3(dot(col,vec3(.3,.59,.11))),col,mix(.95,.68,tone)); col*=mix(vec3(1.02,.99,.97),vec3(.66,.67,.69),tone)*(.88+.24*vA0.w); ro=.58-.16*vA2.w; 
    ro+=.12*(vn(vU*420.)-.5); N0=pert(N0,P,vU,sn,.7*nearK+.15); oSSS=vec3(.15,.05,.03)*(.35+.55*tone); oGloss=vA2.w;
    float arm=vPt.x,leg=vPt.y,hand=vPt.z; float left=step(0.,rp.x);
    col*=.88+.24*vn(rp.xy*13.+rp.zz*7.+vA3.w*31.); col*=mix(vec3(1.),vec3(1.10,.94,.90),smoothstep(.55,.8,vn(rp.zy*17.+vA3.w*11.))*(1.-tone)*.8);
    if(vA7.x>.5&&arm>.02&&hand<.5&&(vA7.x>2.5||(vA7.x>1.5?left>.5:left<.5))){ // sleeve of ink: panels, line work and shading that follow the arm
      vec2 q=vec2(rp.z*30.+rp.y*9.,arm*13.+vA3.w*40.); vec2 w=q+vec2(vn(q*1.3),vn(q*1.3+7.))*2.2; float a=vn(w*.9),b=vn(w*2.1+3.),c=abs(vn(w*1.4+9.)-.5); float ink=smoothstep(.50,.56,a)*(.45+.5*b); ink=max(ink,smoothstep(.035,.012,c)*.9); ink=max(ink,smoothstep(.52,.60,vn(w*3.4+21.))*.42);
      ink*=smoothstep(.02,.08,arm)*smoothstep(.93,.88,arm)*(.55+.45*vn(q*6.)); col=mix(col,col*vec3(.13,.16,.20)+vec3(.004,.006,.009),ink*.86); }
    { vec3 hc=vA6.rgb; float st=vA5.z,s=vHm.x,bd=vHm.y*vA5.w; float fine=vn(vU*1500.)*.6+vn(vU*760.+3.)*.4;
      if(s>.02){ float up=smoothstep(1.03,1.13,rp.y); float dn=st<.5?.10:st<1.5?.80:st<2.5?mix(.05,1.,up):.9; float hl=smoothstep(1.-s*1.02-.12,1.-s*1.02+.22,.25+fine*.6); float d=hl*dn; col=mix(col,hc*(.5+.9*fine),d*.94); ro=mix(ro,.78,d); oSSS*=1.-d; oGloss*=1.-d; }
      if(bd>.02){ float d=smoothstep(1.-bd-.12,1.-bd+.30,fine*.85+.10); d*=vA5.w<.5?.62:.96; col=mix(col,hc*(.45+1.0*fine),d); ro=mix(ro,.8,d); oSSS*=1.-d; oGloss*=1.-d; }
      vec2 e=vec2(abs(rp.x)-.0335,rp.y-(1.0905+.0028*vn(vec2(vA3.w*9.,1.)))); e.y-=.0055*(1.-pow(abs(e.x-.004)/.021,2.)); if(vHm.z>.5&&rp.z>.07){float bw=smoothstep(.0225,.014,abs(e.x))*smoothstep(.0046,.0016,abs(e.y))*(.55+.5*vn(vec2(rp.x*1500.+rp.y*600.,rp.y*380.))); col=mix(col,hc*.8,clamp(bw,0.,.88));}
    }
    float sl=arm>.001?mix(vA1.z,vA1.y,left):0.; // 0 bare, 1 full sleeve, 2 elbow band, 3 wrist tape, 4 half sleeve
    float cov=0.; if(sl>.5&&sl<1.5)cov=step(arm,.955); else if(sl>1.5&&sl<2.5)cov=step(.42,arm)*step(arm,.62); else if(sl>2.5&&sl<3.5)cov=step(.90,arm)*step(arm,.985); else if(sl>3.5)cov=step(arm,.70);
    vec3 sc=sl>2.5&&sl<3.5?vec3(.82):TC(7);
    if(cov>.5&&hand<.5){vec2 w=texture2D(tWeave,vec2(arm*22.,vU.y*60.)).rg*2.-1.;col=sc;ro=.72;N0=pert(NG,P,vU,w,.18*nearK);oSSS=vec3(0.);oGloss=0.;ao=.85+.15*vn(vU*300.);}
    float gl=vA1.w; if(gl>.5&&(hand>.5||arm>.945)&&arm>.001){ // receiver gloves: tacky palm, knit back, cuff
      vec3 gc=gl<1.5?vec3(.86):gl<2.5?vec3(.025):TC(9); float palm=smoothstep(.2,-.2,dot(normalize(vRN),vec3(0.,.5,.6)*vec3(left*2.-1.,1.,1.))); vec2 w=texture2D(tWeave,vU*vec2(46.)).rg*2.-1.; float seam=smoothstep(.06,.0,abs(fract(vU.x*38.)-.5))*.0;
      col=mix(gc,gl<1.5?vec3(.55):vec3(.10),palm*.55); ro=mix(.62,.38,palm); if(arm<.965&&hand<.5)col=gl<1.5?TC(1)*.8+.03:vec3(.7); N0=pert(NG,P,vU,w,.28*nearK); oSSS=vec3(0.);oGloss=0.;}
    if(leg>.001){float ss=vA2.x; float topS=(ss<.5?.46:ss<1.5?.17:.64)+vA6.w*(left*2.-1.); if(leg>topS){ // socks
        float band=leg-topS; vec3 kc=band<.34?textureLod(tKit,vec2(.875,1.-(floor(vA0.x+.5)+1.-(1.+clamp(1.-band/.35,.04,.96))*.25)/uKR),2.).rgb:TC(6); float rib=abs(sin(vU.x*900.)); col=kc*(.86+.14*rib); ro=.86; ao=1.-.25*smoothstep(.02,.0,band); N0=NG;oSSS=vec3(0.);oGloss=0.;if((int(vA4.x+.5)&1024)!=0&&leg>.865){float wr=smoothstep(.35,.5,abs(fract(leg*70.+rp.x*22.)-.5));col=vec3(.74)*(1.-.28*wr);ro=.7;}}
      else if(false&&leg>.10&&leg<.24){col=mix(vec3(.02),TC(1),.0);ro=.6;oSSS=vec3(0.);oGloss=0.;} }
    if(part==10.){vec2 e=vU*2.-1.;float r=length(e);col=mix(vec3(.62,.58,.55),vec3(.055,.025,.012),smoothstep(.46,.42,r));col*=1.-.95*smoothstep(.19,.16,r);ro=.06;oSSS=vec3(0.);N0=NG;oGloss=0.;}
    ao*=1.-.75*smoothstep(1.42,1.60,rp.y+.0)*step(arm,.001)*step(leg,.001);
  }
  else if(part<1.5){ // jersey
    if(rp.y<.283-.24*rp.z)discard; // tucked in: nothing below the belt
    vec4 c=texture2D(tCloth,vec2(vU.x*.5,vU.y)); ao=clamp((c.b-.35)/.65,0.,1.); ao=.45+.55*ao; float flat_=(1.-smoothstep(.165,.215,abs(rp.x)))*smoothstep(.36,.46,rp.y)*(1.-smoothstep(.875,.915,rp.y))*step(vPt.x,.02); ao=mix(ao,1.,flat_*.8); N0=pert(N0,P,vU,c.rg*2.-1.,mix(1.15,.16,flat_));
    vec2 wu=rp.xy*vec2(1.,1.)*17.+vec2(rp.z*9.,0.); vec4 w=texture2D(tWeave,wu); N0=pert(N0,P,wu,w.rg*2.-1.,.22*nearK); 
    col=TC(0); float sx=vPt.x, v=mix(vPt.y*.76+.19,rp.y,flat_); float back=step(vRN.z,0.);
    float sa=atan(rp.z-.02,rp.y-.76); vec3 k0=KT(0.,vec2((abs(rp.x)-.05)/.30,sa/3.8+.5)),hc=KS(1.,vec2((rp.z+.11)/.23,(sx-.5)*2.)); if(v>.55&&abs(sa)<1.80)col=k0;
    if(sx>.5){col=mix(col,hc,dff(hc,TC(0)));}
    float nr=length(vec2(rp.x*1.02,rp.z-.018)); vec3 kn_=KS(0.,vec2(abs(atan(rp.x,rp.z-.018))/3.1416,(nr-.090)/.042)); if(v>.76&&nr<.132)col=kn_;
    float isTV=step(.35,vRN.y); vec3 nc=TC(2); if(KP().y>.5&&KP().y<1.5||KP().y>2.5){float fv=pow(1.-abs(dot(N0,normalize(vViewPosition))),1.1);nc=mix(nc*1.5,vec3(.02,.16,.42),smoothstep(.15,.85,fv+.25*(vn(rp.xy*5.)-.5)));} nc*=.93+.07*step(.32,length(fract(rp.xy*vec2(170.,170.)+vec2(floor(rp.y*170.)*.5,0.))-.5)); float bg=1.+.10*mod(KP().w,2.);
    vec2 np=vec2((back>.5?-rp.x:rp.x)/ ((back>.5?.27:.25)*bg)+.5,(v-(back>.5?.525:.560))/((back>.5?.245:.205)*bg));
    vec2 ndx=dFdx(np),ndy=dFdy(np); if(abs(ndx.x)+abs(ndy.x)>.4){ndx=vec2(.02);ndy=vec2(.02);} if(abs(vRN.z)>.30&&vA0.x<1.5){vec3 d=dig(vA0.y,np,ndx,ndy); col=mix(col,TC(10),smoothstep(.35,.65,d.b)); col=mix(col,TC(3),smoothstep(.35,.65,d.g)); col=mix(col,nc,smoothstep(.35,.65,d.r)); ro-=.12*d.g;}
    vec2 tv=vec2((rp.z+.075)/.13*(rp.x>0.?1.:-1.)+(rp.x>0.?0.:1.),1.-(abs(rp.x)-.165)/.10); tv.x=1.-tv.x; vec2 tdx=dFdx(tv),tdy=dFdy(tv); if(isTV>.5&&v>.72&&vA0.x<1.5){vec3 d=dig(vA0.y,tv,tdx,tdy);col=mix(col,TC(3),smoothstep(.35,.65,d.g));col=mix(col,nc,smoothstep(.35,.65,d.r));}
    if(back>.5&&uNear>.5){vec2 nu=vec2(-rp.x/(.37*bg)+.5,(v-(.525+.245*bg+.004))/.078); if(nu.x>0.&&nu.x<1.&&nu.y>0.&&nu.y<1.){float a=texture2D(tName,vec2(nu.x,(vA3.z+nu.y)/${MAXA}.)).r;col=mix(col,TC(2),smoothstep(.3,.7,a));}}
    ro=.74+ro*0.; col*=.90+.10*w.b;
    float d=vA2.z; if(d>.01){float n=vn(rp.xy*9.+vA3.w*50.)*.6+vn(rp.zy*31.+vA3.w*20.)*.4; float m=smoothstep(1.-d*.62,1.05-d*.45,n); col=mix(col,mix(vec3(.075,.095,.025),vec3(.10,.065,.035),vn(rp.xy*14.)),m*.62);}
    if(vA0.x>1.5&&vA0.x<2.5){N0=NG;N0=pert(N0,P,wu,w.rg*2.-1.,.2*nearK);ao=1.;float st=step(.5,fract((back>.5?-1.:1.)*rp.x*17.+.25));col=mix(vec3(.02),vec3(.80),st);if(sx>.05)col=mix(vec3(.02),vec3(.80),step(.5,fract(sx*4.5)));if(nr<.115&&v>.76)col=vec3(.02);}
  }
  else if(part<2.5||part==11.){ // pants and belt
    if(part==11.){col=TC(8)*.55+.004;ro=.40;ao=.85;}
    else{vec4 c=texture2D(tCloth,vec2(.5+vU.x*.5,vU.y)); ao=.5+.5*clamp((c.b-.35)/.65,0.,1.); N0=pert(N0,P,vU,c.rg*2.-1.,1.35); vec2 wu=vec2(rp.x+rp.z,rp.y)*26.; vec4 w=texture2D(tWeave,wu); N0=pert(N0,P,wu,w.rg*2.-1.,.10*nearK);
    col=TC(4); vec3 k1=KT(1.,vec2(.5+(rp.z-.010)/.24,(rp.y+.212)*1.5625)); if(vRN.x*sign(rp.x)>.25&&abs(rp.z-.010)<.119)col=k1; ro=.50;
    float d=vA2.z; if(d>.01){float n=vn(vec2(rp.x*13.+rp.z*8.,rp.y*8.)+vA3.w*30.)*.65+vn(rp.xy*37.)*.35; float kn=smoothstep(.35,.0,vPt.y)*.35; float m=smoothstep(1.02-d*.62-kn*d,1.08-d*.42,n); col=mix(col,mix(vec3(.07,.10,.02),vec3(.11,.07,.035),vn(rp.zy*12.)),m*.72);}
    if(vA0.x>1.5&&vA0.x<2.5){col=vec3(.022);N0=NG;ao=1.;} }
  }
  else if(part<3.5||part==8.||part==9.){ // cleats
    vec3 sc=vA2.y<.5?vec3(.78):vA2.y<1.5?vec3(.020):TC(0),ac=vA2.y<.5?TC(0):vA2.y<1.5?vec3(.75):TC(1);
    if(part==8.){col=vA2.y<1.5&&vA2.y>.5?vec3(.05):vec3(.70);ro=.42;col*=.75+.25*smoothstep(-.812,-.795,rp.y);}
    else if(part==9.){col=vA2.y<.5?vec3(.72):ac;ro=.85;}
    else{ // knit upper, moulded toe and heel, tongue, side bars
      float h=rp.y+.82,z=rp.z; vec2 wu=rp.zy*46.;vec4 w=texture2D(tWeave,wu); col=sc*(.80+.24*w.b); ro=.74; N0=pert(N0,P,wu,w.rg*2.-1.,.45*nearK);
      float ax=abs(abs(rp.x)-.228); float top=smoothstep(.55,.85,vRN.y);
      float toe=smoothstep(.172,.178,z+.25*h*.4), heel=smoothstep(-.018,-.024,z-.10*h); float shell=max(toe,heel)*step(h,.09); col=mix(col,sc*.88,shell); ro=mix(ro,.62,shell); if(shell>.5)N0=NG;
      float seam=max(smoothstep(.0022,.0006,abs(z+.1*h-.175)),smoothstep(.0022,.0006,abs(z-.10*h+.021))); col*=1.-.45*seam;
      if(top>.4&&z>.028&&z<.150&&ax<.026){col=mix(col,sc*.55,.8);ro=.9;} // tongue under the laces
      float k=abs(h-.050-.045*(z-.06)/.10+.018*sin(z*34.)); if(abs(vRN.x)>.35&&h>.02)col=mix(col,ac,smoothstep(.0085,.0070,k)*smoothstep(.012,.03,z)*smoothstep(.150,.125,z)); // one wave down the side
      if(h>.100&&z<.045){col=sc*.6*(.8+.25*sin(h*2400.)*.3);ro=.9;} // knit collar
      if((int(vA4.x+.5)&1024)!=0&&h>.034&&z<.135+.35*(h-.08)){float wr=smoothstep(.36,.5,abs(fract((h+z*.55)*44.)-.5));col=vec3(.74)*(1.-.30*wr)*(.93+.1*vn(rp.zy*60.));ro=.72;N0=NG;}
      col*=.72+.28*smoothstep(.012,.035,h); }
    float d=vA2.z;col=mix(col,vec3(.06,.07,.02),smoothstep(.75-d*.5,.95,vn(rp.xz*40.+vA3.w*9.))*(.25+d*.5));
  }
  else if(part<4.5){ // helmet shell: paint over polycarbonate, clear coat, scuffs from other helmets
    vec4 h=texture2D(tHelm,vU); N0=pert(N0,P,vU,h.rg*2.-1.,1.); float dk=h.b; float ax=abs(rp.x); vec3 bs=TC(5); col=KT(2.,vec2(abs(vU.x-.5)*2.,((vU.y-.5)*3.1416+.75)/2.3208)); float fin=KP().x; vec3 cw=KS(3.,vec2(ax/.08,.5+atan(rp.z-.055,rp.y-1.086)/4.4)); if(KP().y>1.5&&ax<.08){col=mix(col,cw,dff(cw,bs));} if(KP().w>1.5){vec2 lg=vec2((rp.x>0.?-1.:1.)*(rp.z-.012)/.125+.5,(rp.y-1.118)/.108+.5);if(ax>.06&&lg.x>0.&&lg.x<1.&&lg.y>0.&&lg.y<1.){vec4 q=texture2D(tName,vec2((floor(vA0.x+.5)+lg.x)*.5,(${MAXA-4}.+lg.y*3.9)/${MAXA}.));col=mix(col,TC(1),smoothstep(.3,.7,q.g));col=mix(col,TC(5)*.0+TC(2),smoothstep(.3,.7,q.r));}} float dec=dff(col,bs);
    float sp=h21(floor(vU*vec2(2600.,1500.))); col*=.95+.10*sp*nearK; ro=.16; oGloss=2.*dk; if(fin>.5){float fk=h21(floor(vU*vec2(5200.,3000.))+3.);float on=1.-dec; if(fin<1.5){me=.55*on;ro=mix(ro,.27,on);col*=1.+(.5*fk-.22)*on*nearK;} else if(fin<2.5){me=.42*on;ro=mix(ro,.30,on);col*=1.+(1.5*pow(fk,6.)-.12)*on*nearK;} else {float fv=pow(1.-abs(dot(N0,normalize(vViewPosition))),1.2);col=mix(col,mix(col*1.9,vec3(.03,.22,.40),smoothstep(.2,.9,fv)),on);me=.92*on;ro=mix(ro,.15,on);}}
    vec2 su=vec2(vU.x*95.+vU.y*60.,vU.y*120.-vU.x*85.)+vA3.w*40.; float wr=.25+.75*vA2.z; float sc=smoothstep(.86,.90,vn(su))*smoothstep(.45,.6,vn(vU*11.+vA3.w*7.)); float rub=smoothstep(.55,.9,vn(vec2(vU.x*130.+vU.y*60.,vU.y*260.)+vA3.w*13.))*smoothstep(.70,.80,vn(vU*vec2(13.,10.)+vA3.w*19.));
    col=mix(col,vec3(.42),sc*.22*wr*nearK); col=mix(col,mix(TC(1),vec3(.35),.5),rub*.16*wr); ro+=sc*.30*wr+rub*.22*wr+.05*vn(vU*30.);
    ro=mix(.75,ro,dk); me*=dk; col=mix(vec3(.008),col,dk); ao=mix(.35,1.,dk);
  }
  else if(part<5.5||part==13.||part==14.){col=TC(8);float ch=smoothstep(.80,.88,vn(rp.xy*140.+rp.z*90.+vA3.w*31.))*vA2.z;col=mix(col,vec3(.10),ch*.7);ro=.26+.3*ch+.08*vn(rp.xy*60.);oGloss=1.;}
  else if(part<6.5){ // rim, liner, screws, bumper, clear clips, chin cup, straps, buckles, jaw pads
    float k=floor(vPt.x*10.);
    if(k<.5){col=vec3(.02);ro=.5;} else if(k<1.5){col=vec3(.022,.023,.026);ro=.85;ao=.5;}
    else if(k<2.5){col=vec3(.55);ro=.28;me=1.;}
    else if(k<3.5){col=TC(11);ro=.42;oGloss=.7;col*=1.-.25*vA2.z*vn(rp.xy*70.);}
    else if(k<4.5){col=mix(vec3(.60,.62,.64),TC(5),.45);ro=.14;oGloss=1.5;}
    else if(k<5.5){col=vec3(.66,.655,.635);ro=.6;vec2 wu=rp.xy*60.;vec4 w=texture2D(tWeave,wu);N0=pert(N0,P,wu,w.rg*2.-1.,.10*nearK);col*=.9+.1*w.b;}
    else if(k<6.5){vec2 wu=vU*vec2(1.6,14.);vec4 w=texture2D(tWeave,wu);col=vec3(.62,.615,.60)*(.82+.2*w.b);ro=.8;float e=abs(vU.x-.5);col*=1.-.3*smoothstep(.40,.47,e);N0=pert(N0,P,wu,w.rg*2.-1.,.25*nearK);}
    else if(k<7.5){col=vec3(.72);ro=.35;oGloss=.6;}
    else {col=vec3(.34,.35,.36);ro=.75;ao=.7;}
  }
  else if(part==12.){col=vec3(.02);ro=.8;if(vRN.y>-.5&&abs(abs(rp.x)-.045)<.0022&&rp.y>1.11)col=vec3(.7);}
  else if(part==15.||part==16.){ // hinged knee brace: moulded shells and bars, webbing straps
    if(vU.x>.5){col=vec3(.018);ro=.34;oGloss=.8;col=mix(col,vec3(.10),smoothstep(.75,.95,vn(rp.xy*90.))*.35);}
    else{vec2 wu=vec2(rp.x+rp.z,rp.y)*40.;vec4 w=texture2D(tWeave,wu);col=vec3(.022)*(.7+.6*w.b);ro=.86;N0=pert(N0,P,wu,w.rg*2.-1.,.3*nearK);}
    float d=vA2.z;col=mix(col,vec3(.09,.09,.04),smoothstep(1.-d*.5,1.05,vn(rp.xy*30.))*.5); }
  else if(part>=17.&&part<=20.){ vec3 c=vA7.y<.5?vec3(.020):vA7.y<1.5?vec3(.76):TC(7); if(part==20.)c=vA3.w<.5?vec3(.76):TC(0); vec2 wu=vU*vec2(9.,5.); vec4 w=texture2D(tWeave,wu*3.); col=c*(.8+.25*w.b); ro=.82; N0=pert(N0,P,wu*3.,w.rg*2.-1.,.35*nearK);
    if(part==17.||part==18.){float rb=smoothstep(.30,.36,vU.y)*smoothstep(.70,.64,vU.y);float g_=abs(fract(vU.x*8.)-.5);col*=1.-.35*rb*smoothstep(.42,.5,g_);} if(part==19.){float g_=abs(fract(vU.y*7.)-.5);col*=1.-.4*smoothstep(.40,.5,g_);} if(part==20.){col*=.85+.3*vn(rp.xy*420.);ro=.95;} }
  else if(part==28.){ // base layer: bare arms, fitted shirt and shorts
    float arm=vPt.x; bool cl_=arm<.12&&rp.y<.865||rp.y>-.12&&rp.y<.32; float tone=vA0.z; vec2 s2=vec2(vU.x*.5,vU.y);vec3 cc=pow(mix(texture2D(tSkin,s2).rgb,texture2D(tSkin,s2+vec2(.5,0.)).rgb,tone),vec3(2.2));cc=mix(vec3(dot(cc,vec3(.3,.59,.11))),cc,mix(.95,.68,tone))*mix(vec3(1.02,.99,.97),vec3(.66,.67,.69),tone)*(.88+.24*vA0.w);
    if(rp.y>-.12&&arm<.26&&(rp.y<.892||length(vec2(rp.x*.95,rp.z-.01))>.115)){vec2 wu=vec2(rp.x+rp.z,rp.y)*40.;vec4 w=texture2D(tWeave,wu);bool sh=rp.y<.30; col=(sh?vec3(.055,.058,.064):vec3(.20,.21,.225))*(.85+.2*w.b);ro=.78;N0=pert(N0,P,wu,w.rg*2.-1.,.18*nearK); float sm_=abs(rp.y-.30);col*=1.-.4*smoothstep(.004,.001,sm_);}
    else{col=cc*(.88+.24*vn(rp.xy*13.+rp.zz*7.+vA3.w*31.));ro=.5;oSSS=vec3(.15,.05,.03)*(.35+.55*tone);} }
  else if(part==21.){ vec2 q=vU; col=vec3(.02);ro=.5; if(q.x>.10&&q.x<.90&&q.y>.36&&q.y<.64){ vec2 c=vec2((q.x-.1)/.8,(q.y-.36)/.28); col=vec3(.72); float ln=step(.35,fract(c.y*9.))*step(.32,vn(vec2(c.x*42.,floor(c.y*9.)*5.)))*step(.06,c.x)*step(c.x,.94); col=mix(col,vec3(.08),ln*.8); if(fract(c.x*2.)<.03)col=vec3(.1); ro=.12; oGloss=1.; } }
  else if(part==22.||part==23.){ float n=vn(rp.xy*430.+rp.zz*300.); col=vec3(.74)*(.80+.22*n); ro=.96; if(vU.y>.80&&vU.y<.86)col=mix(col,TC(0),.75); float d=.15+vA2.z*.85; col=mix(col,vec3(.17,.14,.075),smoothstep(1.-d*.55,1.12-d*.3,vn(vec2(vU.x*4.,vU.y*7.)+vA3.w*20.))*.55); ao=.75+.25*smoothstep(0.,.15,vU.y); }
  else if(part==24.){ col=vU.y>.8?vec3(.02):vec3(.30)*(.85+.3*vn(rp.xz*70.)); ro=.65; ao=mix(1.,.3,smoothstep(.45,1.,vU.y)); }
  else if(part==25.){ vec2 wu=vU*vec2(5.,20.);vec4 w=texture2D(tWeave,wu);col=vec3(.03)*(.8+.3*w.b);ro=.8;N0=pert(N0,P,wu,w.rg*2.-1.,.3*nearK); }
  else if(part==26.||part==27.){ float id=floor(vHm.w*16.+.5),s=vU.y; vec3 hc=vA6.rgb; float n=part==26.?vn(vec2(vU.x*9.+id*3.,s*46.)):vn(vec2(vU.x*42.+id*7.,s*5.)); col=hc*(.55+1.0*n)*(.75+.5*h21(vec2(id,2.))); if(part==26.)N0=normalize(N0+.55*vec3(vn(vec2(vU.x*8.,s*60.+id))-.5,vn(vec2(vU.x*8.+5.,s*60.+id))-.5,0.)); ro=part==26.?.72:.48; ao=.45+.55*smoothstep(0.,.35,s); }
  #ifdef HERO
  else if(part>=30.){ vec4 h=texture2D(tHair,vU); if(h.a<.42)discard; col=vA6.rgb*(.25+2.6*h.r); ro=.55; ao=.5+.5*h.r; }
  #endif
  else {col=vec3(.006);ro=.045;me=.0;oGloss=2.;} 
  if(part>.5&&part<3.)col*=.80; diffuseColor.rgb=col; oN=normalize(N0); float roughnessFactor=clamp(ro,.04,1.); float metalnessFactor=me; float cAO=ao;
`;
export function peopleMat(tx,U,hero,sU){
  const m=new T.MeshStandardMaterial({roughness:.7,metalness:0,envMapIntensity:1});m.defines={...(m.defines||{}),...(hero?{HERO:1}:{})};if(hero){m.side=T.DoubleSide;m.shadowSide=T.FrontSide}
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U,sU,{tHair:{value:tx.hair},tSkin:{value:tx.skin},tSkinN:{value:tx.skin_n},tCloth:{value:tx.cloth_n},tHelm:{value:tx.helm_n},tWeave:{value:tx.weave_n}});if(hero){sh.uniforms.tHand={value:tx.hand};sh.uniforms.tHandN={value:tx.hand_n}}
    sh.vertexShader=VDEF+sh.vertexShader.replace('#include <beginnormal_vertex>','shp(); mat4 sM=skinM(); vec3 objectNormal=mat3(sM)*sN; vRN=normal.xyz;')
      .replace('#include <begin_vertex>','vRest=position*1.6; vPt=pt; vU=uv; vHm=hm; {int r=int(iRow+.5);vA0=texelFetch(uAct,ivec2(0,r),0);vA1=texelFetch(uAct,ivec2(1,r),0);vA2=texelFetch(uAct,ivec2(2,r),0);vA3=texelFetch(uAct,ivec2(3,r),0);vA4=texelFetch(uAct,ivec2(4,r),0);vA5=texelFetch(uAct,ivec2(5,r),0);vA6=texelFetch(uAct,ivec2(6,r),0);vA7=texelFetch(uAct,ivec2(7,r),0);} float bdL=hm.y*vA5.w; if(floor(pt.w*255.+.5)==11.)sP+=sN*.0035; if(floor(pt.w*255.+.5)==12.)sP+=sN*.013+vec3(0.,.010,.004); if(bdL>.45)sP+=sN*(bdL-.45)*(.016+.014*hs(floor(vRest*140.))); vec3 transformed=(sM*vec4(sP+vec3(0.,.82,0.),1.)).xyz; if(gone())transformed=vec3(0.,-60.,0.); vWP=transformed;');
    sh.fragmentShader=SUNSH+FDEF+sh.fragmentShader;patchSun(sh);
    sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',FCOL).replace('#include <roughnessmap_fragment>','').replace('#include <metalnessmap_fragment>','').replace('#include <normal_fragment_begin>','vec3 normal=oN; vec3 nonPerturbedNormal=normalize(vNormal); float faceDirection=1.;').replace('#include <normal_fragment_maps>','')
      .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse*=cAO; reflectedLight.indirectSpecular*=cAO*mix(.55,1.,step(.5,oGloss)); reflectedLight.directDiffuse*=mix(1.,cAO,.45);
        #if NUM_DIR_LIGHTS > 0
        { // light bleeding through skin at the edge of the shadow
          float nl=dot(oN,directionalLights[0].direction); float wrap=smoothstep(-.45,.35,nl)-clamp(nl,0.,1.)*.8; reflectedLight.directDiffuse+=oSSS*diffuseColor.rgb*directionalLights[0].color*max(wrap,0.)*.42*stadSun(vWP); }
        #endif`)};
  m.customProgramCacheKey=()=>'ppl2'+(hero?1:0);return m}
export function depthMat(U,sU){const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,sU,{uBones:U.uBones,uAct:U.uAct});sh.vertexShader=VDEF.replace(/(flat )?varying[^;]*;/g,'')+sh.vertexShader.replace('#include <begin_vertex>','shp(); mat4 sM=skinM(); vec3 transformed=(sM*vec4(sP+vec3(0.,.82,0.),1.)).xyz; { float part=floor(pt.w*255.+.5); if(part==7.||part==10.||gone())transformed=vec3(0.,-60.,0.); }')};m.customProgramCacheKey=()=>'pplD2';return m}
export class People{
  constructor(scene,H,bin,tx,slots=40,lods=LODS,teams=3){this.G=geoms(H);this.slots=slots;this.bones=new Float32Array(168*MAXA*4);this.act=new Float32Array(8*MAXA*4);
    const bt=this.bt=new T.DataTexture(this.bones,168,MAXA,T.RGBAFormat,T.FloatType);bt.needsUpdate=true;const at=this.at=new T.DataTexture(this.act,8,MAXA,T.RGBAFormat,T.FloatType);at.needsUpdate=true;
    this.team=Array.from({length:48},()=>new T.Color(1,1,1));this.nameC=document.createElement('canvas');this.nameC.width=512;this.nameC.height=MAXA*NH;this.nameT=new T.CanvasTexture(this.nameC);this.nameT.generateMipmaps=true;this.nameT.anisotropy=8;
    this.U={uBones:{value:bt},uAct:{value:at},uTeam:{value:this.team},tDig:{value:numerals(T)},tName:{value:this.nameT},uNear:{value:1},uKit:{value:[0,1,2,3].map(()=>new T.Vector4())},uKR:{value:teams}};
    this.kitC=document.createElement('canvas');this.kitC.width=TW_;this.kitC.height=TH_*teams;const kt=this.kitT=new T.CanvasTexture(this.kitC);kt.colorSpace=T.SRGBColorSpace;kt.generateMipmaps=true;kt.minFilter=T.LinearMipmapLinearFilter;kt.anisotropy=8;this.U.tKit={value:kt};
    this.ms=[];this.S={};
    LODS.forEach(l=>{if(!lods.includes(l)){this.ms.push(null);return}const ref=l[0]==='r',tex=shapeTex(l,ref?1:typeof slots==='function'?slots(l):slots),sU={uShp:{value:tex},uRows:{value:lodInfo(l).rows}};this.S[l]=tex;if(ref)bake(l,{},tex.image.data,0);const g=this.G[l],a=new T.InstancedBufferAttribute(new Float32Array(MAXA),1);a.setUsage(T.DynamicDrawUsage);g.setAttribute('iRow',a);const m=new T.Mesh(g,peopleMat(tx,this.U,l==='hero',sU));m.customDepthMaterial=depthMat(this.U,sU);m.castShadow=ref;m.receiveShadow=true;m.frustumCulled=false;m.visible=false;scene.add(m);this.ms.push({l,m,a,n:0})});
    // shadows are cast by simpler stand-ins. They are only ever drawn into the shadow maps: the count is zero whenever the picture itself is drawn
    this.cast=['l1','l2'].filter(l=>lods.includes(l)).map(l=>{const g=this.G[l].clone(),a=new T.InstancedBufferAttribute(new Float32Array(MAXA),1);a.setUsage(T.DynamicDrawUsage);for(const k in this.G[l].attributes)g.setAttribute(k,this.G[l].attributes[k]);g.setIndex(this.G[l].index);g.setAttribute('iRow',a);g.instanceCount=0;
      const m=new T.Mesh(g,new T.MeshBasicMaterial({colorWrite:false,depthWrite:false})),c={l,m,a,near:0,all:0};m.customDepthMaterial=depthMat(this.U,{uShp:{value:this.S[l]},uRows:{value:lodInfo(l).rows}});m.castShadow=true;m.frustumCulled=false;m.onBeforeShadow=(r,o,cam,sc)=>{g.instanceCount=sc.right>20?c.all:c.near};m.onAfterShadow=()=>{g.instanceCount=0};scene.add(m);return c})}
  /** who casts: men is [row, close enough for the sharp map, close enough to need the better body] */
  shadows(men){const[A,B]=this.cast;if(!B)return;A.near=A.all=0;let n=0;for(const[r,near,fine]of men)if(near){if(fine)A.a.array[A.near++]=r;else B.a.array[n++]=r}B.near=n;for(const[r,near,fine]of men)if(!near||fine)B.a.array[n++]=r;B.all=n;A.a.needsUpdate=B.a.needsUpdate=true}
  // give slot s the body with these weights
  shape(s,w,lods=['l0','l1','l2']){for(const l of lods)if(this.S[l]){bake(l,w,this.S[l].image.data,s);this.S[l].needsUpdate=true}}
  begin(){for(const x of this.ms)if(x)x.n=0}
  put(lod,row){const x=this.ms[lod<0?0:lod+1];x.a.array[x.n++]=row}
  end(){for(const x of this.ms){if(!x)continue;x.m.visible=x.n>0;x.m.geometry.instanceCount=x.n;if(x.n)x.a.needsUpdate=true}this.bt.needsUpdate=true;this.at.needsUpdate=true}
  setBones(row,m){this.bones.set(m,row*168*4)}
  setAct(row,a){this.act.fill(0,row*32,row*32+32);this.act.set(a,row*32)}
  // a look from kits.js, or eight plain colors for a team that has none yet
  setKit(i,k){kitSlots(k).forEach((c,j)=>this.team[i*12+j].set(c));this.U.uKit.value[i].set(k.fin||0,(k.irid?1:0)+(k.crown?2:0),k.font||0,(k.big||0)+(k.letters?2:0));paint(this.kitC.getContext('2d'),i*TH_,k);this.kitT.needsUpdate=true}
  setTeam(i,cs,mask){this.setKit(i,plain(cs,mask))}
  dispose(){for(const t of[this.bt,this.at,this.nameT,this.kitT,this.U.tDig.value,...Object.values(this.S)])t.dispose();this.nameC.width=this.kitC.width=1}
  name(row,s){const g=this.nameC.getContext('2d'),h=NH,y=(MAXA-1-row)*h;g.fillStyle='#000';g.fillRect(0,y,512,h);g.fillStyle='#f00';g.font='800 46px "Saira Condensed","Arial Narrow",sans-serif';g.textAlign='center';g.textBaseline='alphabetic';g.save();const cap=g.measureText('H').actualBoundingBoxAscent||32;/* three inch letters, spaced like sewn ones; long names squeeze */const n=[...String(s)],sp=5,W=n.map(c=>g.measureText(c).width),w=W.reduce((a,b)=>a+b,0)+sp*Math.max(0,n.length-1);g.beginPath();g.rect(0,y,512,h);g.clip();g.translate(256,y+h-1.5);g.scale(Math.min(3.1,500/w),(h-3)/cap);g.textAlign='left';let x=-w/2;n.forEach((c,i)=>{g.fillText(c,x,0);x+=W[i]+sp});g.restore();this.nameT.needsUpdate=true}
  logo(i,s){const g=this.nameC.getContext('2d'),y0=0,H=NH*4;g.save();g.beginPath();g.rect(i*256,y0,256,H);g.clip();g.fillStyle='#000';g.fillRect(i*256,y0,256,H);g.globalCompositeOperation='lighter';g.font='900 italic 92px "Saira Condensed","Arial Narrow",sans-serif';g.textAlign='center';g.textBaseline='middle';g.translate(i*256+128,y0+52*H/96);g.scale(1,H/96);const w=g.measureText(s).width;g.scale(Math.min(2.2,190/w),.92);g.strokeStyle='#0f0';g.lineWidth=12;g.lineJoin='round';g.strokeText(s,0,0);g.fillStyle='#f00';g.fillText(s,0,0);g.restore();this.nameT.needsUpdate=true}
}
export function digits(){const c=document.createElement('canvas');c.width=1280;c.height=192;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,1280,192);g.globalCompositeOperation='lighter';g.lineJoin='miter';g.miterLimit=2.2;
  // block numerals drawn as strokes
  const L=18,Rr=110,Tt=20,Bb=172,M=96,w=30,ch=16;const seg={a:[[L,Tt],[Rr,Tt]],g:[[L,M],[Rr,M]],d:[[L,Bb],[Rr,Bb]],f:[[L,Tt],[L,M]],b:[[Rr,Tt],[Rr,M]],e:[[L,M],[L,Bb]],c:[[Rr,M],[Rr,Bb]]};
  const P=[ [[L,Tt,Rr,Tt,Rr,Bb,L,Bb,L,Tt]], [[44,Tt+4,68,Tt,68,Bb],[40,Bb,96,Bb]], [[L,Tt+30,L,Tt,Rr,Tt,Rr,M-4,L,Bb-26,L,Bb,Rr+2,Bb]], [[L,Tt+26,L,Tt,Rr,Tt,Rr,Bb,L,Bb,L,Bb-26],[40,M,Rr,M]], [[84,Bb,84,Tt,L,M+30,Rr+8,M+30]], [[Rr,Tt,L,Tt,L,M-6,Rr,M-6,Rr,Bb,L,Bb,L,Bb-26]], [[Rr,Tt+26,Rr,Tt,L,Tt,L,Bb,Rr,Bb,Rr,M,L,M]], [[L,Tt+24,L,Tt,Rr,Tt,Rr,Tt+30,58,Bb]], [[L,Tt,Rr,Tt,Rr,Bb,L,Bb,L,Tt],[L,M,Rr,M]], [[L,Bb-26,L,Bb,Rr,Bb,Rr,Tt,L,Tt,L,M,Rr,M]]];
  for(let i=0;i<10;i++){g.save();g.beginPath();g.rect(i*128,0,128,192);g.clip();g.translate(i*128,0);const dr=(lw,cs)=>{g.strokeStyle=cs;g.lineWidth=lw;for(const p of P[i]){g.beginPath();for(let k=0;k<p.length;k+=2)k?g.lineTo(p[k],p[k+1]):g.moveTo(p[k],p[k+1]);g.stroke()}};
    // squeeze a touch so the outline fits the cell
    g.translate(64,96);g.scale(.84,.86);g.translate(-64,-96);dr(w+14,'#0f0');dr(w,'#f00');g.restore()}
  const t=new T.CanvasTexture(c);t.anisotropy=8;t.generateMipmaps=true;return t}
