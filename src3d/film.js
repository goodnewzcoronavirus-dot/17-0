// From light to film: soft corners (ambient occlusion), haze in the air, glow around real lamps, focus, then exposure, film curve and grade.
// Order of a frame: game -> air() -> helmet -> run(). post.js is the older, simpler version and still serves the locker room.
import * as T from 'three';import {col} from './look.js';
const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const DEP=`uniform sampler2D tD;uniform vec4 uLens;// near, far, tan half width, tan half height
float zAt(vec2 u){float d=texture2D(tD,u).x;return uLens.x*uLens.y/(uLens.y-d*(uLens.y-uLens.x));}
vec3 pAt(vec2 u,float z){return vec3((u*2.-1.)*uLens.zw*z,-z);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;
const NL=6; // lamp banks that light the air
export class Film{
  constructor(){this.sc=new T.Scene();this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);this.q=new T.Mesh(new T.PlaneGeometry(2,2));this.q.frustumCulled=false;this.sc.add(this.q);this.ao=1;this.dof=null;
    const m=(fs,u,o={})=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false,...o}),v2=()=>({value:new T.Vector2()}),tx=()=>({value:null});
    const L=this.L={tD:tx(),uLens:{value:new T.Vector4()}};
    // rgb: light scattered by the air around the lamps. a: how open to the sky this spot is
    this.occ=m(`varying vec2 vUv;${DEP}uniform vec2 px;uniform vec3 uK;uniform vec4 uLamp[${NL}];uniform mat3 uToW;uniform vec3 uEye;uniform float uLampK;
      void main(){float z=zAt(vUv);float ao=1.;
        if(uK.x>.01&&z<46.){vec3 p=pAt(vUv,z);vec2 e=px;float zl=zAt(vUv-vec2(e.x,0.)),zr=zAt(vUv+vec2(e.x,0.)),zd=zAt(vUv-vec2(0.,e.y)),zu=zAt(vUv+vec2(0.,e.y));
          vec3 dx=abs(zl-z)<abs(zr-z)?p-pAt(vUv-vec2(e.x,0.),zl):pAt(vUv+vec2(e.x,0.),zr)-p,dy=abs(zd-z)<abs(zu-z)?p-pAt(vUv-vec2(0.,e.y),zd):pAt(vUv+vec2(0.,e.y),zu)-p;vec3 n=normalize(cross(dx,dy));
          float R=uK.y,rs=clamp(R/(uLens.w*z)*.5,3.*px.y,.16),a0=ign(gl_FragCoord.xy)*6.2832,s=0.;vec2 as=vec2(uLens.w/uLens.z,1.);
          for(int i=0;i<AON;i++){float f=(float(i)+.6)/float(AON),a=a0+float(i)*2.3999;vec2 u=vUv+vec2(cos(a),sin(a))*as*rs*f;vec3 v=pAt(u,zAt(u))-p;float d2=dot(v,v);s+=max(0.,dot(v,n)-.010-z*.0012)/(d2+.012)*max(0.,1.-d2/(R*R));}
          ao=clamp(1.-s*R*1.9/float(AON),0.,1.);ao=mix(1.,ao,uK.x*smoothstep(46.,24.,z)*smoothstep(.25,.9,z));}
        vec3 g=vec3(0.);if(uLampK>.001){vec3 d=uToW*normalize(pAt(vUv,1.));float T_=min(z,220.)/max(.2,normalize(pAt(vUv,1.)).z*-1.);for(int i=0;i<${NL};i++){vec3 o=uEye-uLamp[i].xyz;float b=dot(d,o),h=sqrt(max(dot(o,o)-b*b,9.));g+=uLamp[i].w*(atan((T_+b)/h)-atan(b/h))/h;}g*=uLampK;}
        gl_FragColor=vec4(g,ao);}`,{...L,px:v2(),uK:{value:new T.Vector3(1,.55,0)},uLamp:{value:Array.from({length:NL},()=>new T.Vector4(0,-99,0,0))},uToW:{value:new T.Matrix3()},uEye:{value:new T.Vector3()},uLampK:{value:0}},{defines:{AON:8}});
    this.smooth=m(`varying vec2 vUv;${DEP}uniform sampler2D t;uniform vec2 px;void main(){float z=zAt(vUv),w=0.;vec4 s=vec4(0.);for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){vec2 u=vUv+(vec2(float(x),float(y))+.5)*px;float k=max(.001,1.-abs(zAt(u)-z)/(.06+z*.02));s+=texture2D(t,u)*k;w+=k;}gl_FragColor=s/w;}`,{...L,t:tx(),px:v2()});
    // one full-screen layer: what the air adds, and how much of what is behind it still gets through
    this.airM=m(`varying vec2 vUv;${DEP}uniform sampler2D tO;uniform mat3 uToW;uniform vec3 uEye,uHaze,uAway,uGlow,uSun;uniform vec4 uA;
      void main(){float raw=texture2D(tD,vUv).x;vec3 v=pAt(vUv,1.);float z=zAt(vUv),len=length(v);vec3 d=uToW*(v/len);vec4 o=texture2D(tO,vUv);if(raw>.999995){gl_FragColor=vec4(o.rgb,1.);return;}
        float D=z*len,H=uA.y,dy=d.y*D/H;float k=exp(-max(uEye.y,0.)/H)*(abs(dy)>.001?(1.-exp(-dy))/dy:1.);float T_=1.-uA.z*(1.-exp(-uA.x*D*k*(.35+.65*smoothstep(0.,90.,D))));
        float c=max(dot(d,uSun),0.);float sd=dot(normalize(d.xz+1e-5),normalize(uSun.xz+1e-5))*.5+.5;vec3 h=mix(uAway,uHaze,sd*sd)+uGlow*(pow(c,6.)*.16+pow(c,48.)*.30);gl_FragColor=vec4(h*(1.-T_)+o.rgb,T_*mix(1.,o.a,uA.w));}`,
      {...L,tO:tx(),uToW:this.occ.uniforms.uToW,uEye:this.occ.uniforms.uEye,uHaze:{value:new T.Color()},uAway:{value:new T.Color()},uGlow:{value:new T.Color()},uSun:{value:new T.Vector3()},uA:{value:new T.Vector4(.002,60,.8,1)}},{blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.SrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});
    this.airQ=new T.Mesh(this.q.geometry,this.airM);this.airQ.frustumCulled=false;this.airQ.renderOrder=-100;this.airS=new T.Scene();this.airS.add(this.airQ);
    this.bright=m('varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float uE,uF;void main(){vec3 s=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px;vec3 c=min(texture2D(t,vUv+o).rgb*uE,vec3(14.));float l=max(c.r,max(c.g,c.b)),k=1./(1.+l*.25);s+=c*smoothstep(uF,uF*2.6,l)*k;w+=k;}gl_FragColor=vec4(s/w,1.);}',{t:tx(),px:v2(),uE:{value:1},uF:{value:1.5}});
    this.blur=m('varying vec2 vUv;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316;c+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:tx(),d:v2()});
    const COC=`uniform vec3 uDof;float coc(float z){return clamp((z-uDof.x)/z*uDof.y,-uDof.z,uDof.z);}`; // focus distance, aperture, widest blur as a part of picture height
    this.defoc=m(`varying vec2 vUv;${DEP}${COC}uniform sampler2D t;uniform vec2 px;void main(){float c0=coc(zAt(vUv)),a0=ign(gl_FragCoord.xy)*6.2832;vec4 s=vec4(min(texture2D(t,vUv).rgb,vec3(9.)),1.);float mx=abs(c0);for(int i=0;i<BN;i++){float f=sqrt((float(i)+.5)/float(BN)),a=a0+float(i)*2.3999;vec2 u=vUv+vec2(cos(a)*px.x/px.y,sin(a))*f*uDof.z;float c=coc(zAt(u));
        float reach=c>0.?min(abs(c),max(abs(c0),.0005)):abs(c);if(c<0.)mx=max(mx,abs(c)*.9*step(f*uDof.z,abs(c)));float k=smoothstep(f*uDof.z-.0016,f*uDof.z+.0008,reach);s+=vec4(min(texture2D(t,u).rgb,vec3(9.)),1.)*k;}gl_FragColor=vec4(s.rgb/s.w,clamp(mx/.0032,0.,1.));}`,{...L,t:tx(),px:v2(),uDof:{value:new T.Vector3(10,0,.012)}},{defines:{BN:22}});
    this.comp=m(`varying vec2 vUv;uniform sampler2D t,b1,b2,tF,tH;uniform vec2 uR,uMv;uniform float uT,uExp,uHit,uSp,uFade,uWet,uFp,uDead,uBl,uHal,uGr,uVig,uLift,uFocOn,uMix;uniform vec4 uCv;uniform vec3 uSh,uLi;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      // film curve: a soft toe, a straight middle whose steepness is the contrast, and a long shoulder so whites roll off instead of clipping (after Uchimura, 2017)
      vec3 film(vec3 x){float a=uCv.x,m=.20,l=uCv.z,c=uCv.y,l0=(1.-m)*l/a,S0=m+l0,S1=m+a*l0,C2=a/(1.-S1);vec3 w0=1.-smoothstep(0.,m,x),w2=step(m+l0,x),w1=1.-w0-w2;return m*pow(x/m,vec3(c))*w0+(m+a*(x-m))*w1+(1.-(1.-S1)*exp(-C2*(x-S0)))*w2;}
      vec2 drop(vec2 uv,float s,float t){vec2 g=uv*vec2(s*uR.x/uR.y,s),i=floor(g),f=fract(g)-.5;float n=h(i),k=fract(t*.12*(.6+n)+n*7.);vec2 c=(vec2(h(i+3.),h(i+9.))-.5)*.6;c.y-=k*.25*step(.7,n);float r=length((f-c)*vec2(1.,.85));float a=smoothstep(.13*(.5+n),.0,r)*step(.62,n)*smoothstep(0.,.05,k)*smoothstep(1.,.7,k);return (f-c)*a;}
      void main(){vec2 uv=vUv,c=uv-.5;if(uWet>.01){uv-=(drop(uv,7.,uT)+drop(uv+.37,13.,uT))*.42*uWet;}
        float r2=dot(c,c);vec3 col;float sb=uSp*.020+uHit*.055;vec2 mv=uMv*.5;
        if(sb+length(mv)>.0015){col=vec3(0.);float j=h(gl_FragCoord.xy+uT);for(int i=0;i<7;i++){float k=(float(i)+j)/7.-.5;vec2 u=uv+c*k*sb*smoothstep(.02,.32,r2)*2.+mv*k*smoothstep(.0,.5,.35+r2);col+=texture2D(t,u).rgb;}col/=7.;}
        else col=texture2D(t,uv).rgb;
        if(uFocOn>.5){vec4 f=texture2D(tF,uv);col=mix(col,f.rgb,smoothstep(.15,.85,f.a));}
        if(uHit>.01){float ca=uHit*.0025;col.r=mix(col.r,texture2D(t,uv+c*ca*2.).r,.7);col.b=mix(col.b,texture2D(t,uv-c*ca*2.).b,.7);}
        vec3 x1=texture2D(b1,uv).rgb,x2=texture2D(b2,uv).rgb;col=col*uExp+(x1*.45+x2*.55)*uBl+x1*vec3(1.,.28,.10)*uHal;
        // mostly channel by channel, like film, with enough of the original hue kept that a team's color stays that team's color
        vec3 f=film(max(col,0.));float pk=max(col.r,max(col.g,col.b)),fp=film(vec3(pk)).x;vec3 keep=col/max(pk,1e-4)*fp;col=mix(f,keep,.35*(1.-smoothstep(.75,1.,fp)));
        float l=dot(col,vec3(.2126,.7152,.0722));col=mix(vec3(l),col,uCv.w*(1.-uDead*.55));col*=mix(uSh,uLi,smoothstep(.03,.75,l));
        col*=1.-r2*(uVig+.22*uFp+uHit*.8);col=pow(max(col,0.),vec3(1./2.2));col=col*(1.-uLift)+uLift*vec3(.92,1.,1.10);if(uMix>.001)col=mix(col,texture2D(tH,vUv).rgb,uMix);
        col+=(h(gl_FragCoord.xy*.7+fract(uT)*91.)-.5)*uGr*(1.15-.7*l);col*=1.-uFade;gl_FragColor=vec4(col,1.);}`,
      {t:tx(),b1:tx(),b2:tx(),tF:tx(),tH:tx(),uR:v2(),uMv:v2(),uT:{value:0},uExp:{value:1},uHit:{value:0},uSp:{value:0},uFade:{value:0},uWet:{value:0},uFp:{value:1},uDead:{value:0},uBl:{value:.4},uHal:{value:.1},uGr:{value:.02},uVig:{value:.3},uLift:{value:0},uFocOn:{value:0},uMix:{value:0},uCv:{value:new T.Vector4(1,1.3,.4,1)},uSh:{value:new T.Color(1,1,1)},uLi:{value:new T.Color(1,1,1)}})}
  size(w,h,ms,lvl=1){for(const k of['main','a','b','c','d','o','p','f','hold'])if(this[k])this[k].dispose();const o={type:T.HalfFloatType,format:T.RGBAFormat,depthBuffer:false},r=(k,W,H,q=o)=>this[k]=new T.WebGLRenderTarget(Math.max(1,W),Math.max(1,H),q);
    const dt=new T.DepthTexture(w,h,T.UnsignedIntType);this.main=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:Math.max(2,ms),depthBuffer:true,depthTexture:dt});r('a',w>>2,h>>2);r('b',w>>2,h>>2);r('c',w>>4,h>>4);r('d',w>>4,h>>4);r('o',w>>1,h>>1);r('p',w>>1,h>>1);r('f',w>>1,h>>1);r('hold',w>>1,h>>1,{depthBuffer:false});
    this.W=w;this.H=h;this.lvl=lvl;const A=lvl>1?10:7,B=lvl>1?26:16;if(this.occ.defines.AON!==A){this.occ.defines.AON=A;this.occ.needsUpdate=true}if(this.defoc.defines.BN!==B){this.defoc.defines.BN=B;this.defoc.needsUpdate=true}this.shown=0;this.mt=0;this.blank=0}
  pass(r,m,t){this.q.material=m;r.setRenderTarget(t);r.render(this.sc,this.cam)}
  /** colors and amounts from a look */
  look(A,lamps=[]){const f=A.film,C=this.comp.uniforms,U=this.airM.uniforms,a=A.air,t=(h,o)=>{const c=col(h),l=.2126*c.r+.7152*c.g+.0722*c.b;return o.copy(c).multiplyScalar(1/l)};C.uCv.value.set(f.contrast,f.toe,f.shoulder,f.saturation);t(f.shadow,C.uSh.value);t(f.light,C.uLi.value);C.uBl.value=f.bloom;C.uHal.value=f.halation;C.uGr.value=f.grain;C.uVig.value=f.vignette;C.uLift.value=f.fade*2;this.bright.uniforms.uF.value=f.bloomFrom;this.exp=f.exposure;
    U.uHaze.value.copy(col(a.horizon)).multiplyScalar(a.skyPower);U.uAway.value.copy(col(a.away||a.horizon)).multiplyScalar(a.skyPower);U.uGlow.value.copy(col(a.glow)).multiplyScalar(a.glowPower*a.skyPower);U.uA.value.set(a.haze,a.hazeHeight,a.hazePower,1);this.aoK=A.ambient.ao;const O=this.occ.uniforms;O.uLampK.value=a.lamp*.11;O.uLamp.value.forEach((v,i)=>{const q=lamps[i];q?v.set(q[0],q[1],q[2],1):v.set(0,-99,0,0)});this.A=A}
  /** call after the field is drawn and before the helmet: works out the air and hands back the layer to draw it with */
  air(r,cam,sun){const e=cam.matrixWorld.elements,ty=Math.tan(cam.fov*Math.PI/360),L=this.L;L.tD.value=this.main.depthTexture;L.uLens.value.set(cam.near,cam.far,ty*cam.aspect,ty);const O=this.occ.uniforms;O.uToW.value.setFromMatrix4(cam.matrixWorld);O.uEye.value.setFromMatrixPosition(cam.matrixWorld);this.airM.uniforms.uSun.value.copy(sun);
    const on=this.ao&&this.lvl>0;O.uK.value.set(on?this.aoK:0,.55,0);O.px.value.set(2/this.W,2/this.H);if(on||O.uLampK.value>.001){this.pass(r,this.occ,this.o);this.smooth.uniforms.t.value=this.o.texture;this.smooth.uniforms.px.value.set(2/this.W,2/this.H);this.pass(r,this.smooth,this.p);this.airM.uniforms.tO.value=this.p.texture;this.blank=0}
    else if(!this.blank){const c=r.getClearColor(new T.Color()),a=r.getClearAlpha();r.setRenderTarget(this.p);r.setClearColor(0,1);r.clear(true,false,false);r.setClearColor(c,a);this.airM.uniforms.tO.value=this.p.texture;this.blank=1}return this.airQ}
  /** dissolve: hold on to the last finished picture and melt it into whatever is drawn next, over s seconds. Call before the new shot is drawn */
  melt(r,s=.45){if(!this.shown)return;const C=this.comp.uniforms;C.uMix.value=0;C.tH.value=null;C.uFade.value=0;C.uMv.value.set(0,0);this.pass(r,this.comp,this.hold);r.setRenderTarget(null);this.mt=this.ms=s}
  /** dof: {at, f, max} or null. dt: real seconds */
  run(r,dt=0){const B=this.blur.uniforms,C=this.comp.uniforms,e=C.uExp.value;this.bright.uniforms.t.value=this.main.texture;this.bright.uniforms.uE.value=e;this.bright.uniforms.px.value.set(1/this.W,1/this.H);this.pass(r,this.bright,this.a);const bl=(s,t)=>{B.t.value=s.texture;B.d.value.set(1/s.width,0);this.pass(r,this.blur,t);B.t.value=t.texture;B.d.value.set(0,1/s.height);this.pass(r,this.blur,s)};bl(this.a,this.b);B.t.value=this.a.texture;B.d.value.set(1/this.a.width,0);this.pass(r,this.blur,this.c);bl(this.c,this.d);
    const D=this.dof,on=!!(D&&D.f>.0001&&this.lvl>0);if(on){const u=this.defoc.uniforms;u.t.value=this.main.texture;u.px.value.set(1/this.W,1/this.H);u.uDof.value.set(D.at,D.f,D.max||.012);this.pass(r,this.defoc,this.f);C.tF.value=this.f.texture}C.uFocOn.value=on?1:0;
    C.uMix.value=this.mt>0?Math.min(1,this.mt/this.ms)**1.5:0;this.mt=Math.max(0,(this.mt||0)-dt);C.tH.value=this.hold.texture;
    C.t.value=this.main.texture;C.b1.value=this.a.texture;C.b2.value=this.c.texture;C.uR.value.set(this.W,this.H);this.pass(r,this.comp,null);this.shown=1}
}
