// The light on the field: one sun (or one key bank of floodlights) with two shadow maps, sharp ones near you and wide ones for everybody else,
// the shade the stands throw, and the sky. Every lit surface in the game shares the code in SUNSH.
import * as T from 'three';
import {col,toward} from './look.js';
export const FX=54.864,FZ=24.384; // the middle of the field, in metres
// sun: direction toward the sun, w 1 when the stands can block it. stand: near edge and height, back edge and height, of the tall sideline stands.
// stand2: where the tall stands stop (toward the open end), low bowl height, its distance at the sides and at the ends. lit: floodlight falloff on/off, floor, reach
export const PE={sun:{value:new T.Vector4(.3,.8,.2,1)},stand:{value:new T.Vector4(0,0,0,0)},stand2:{value:new T.Vector4(0,0,1,1)},lit:{value:new T.Vector4(0,1,0,0)},soft:{value:new T.Vector4(2,2,0,0)}};
export const SUNSH=`
uniform vec4 uSunD; uniform vec4 uStand; uniform vec4 uStand2; uniform vec4 uLit; uniform vec4 uSoft;
float blockZ(vec3 p,float d,float hi,float lo){float sd=sign(uSunD.z);float t=(24.384+sd*d-p.z)/(abs(uSunD.z)<.02?.02*sd:uSunD.z);if(t<=0.||d<=0.)return 1.;vec3 q=p+uSunD.xyz*t;
  float top=mix(hi,lo,smoothstep(uStand2.x-2.,uStand2.x+2.,q.x-54.864)),w=.18+.006*t;return smoothstep(-w,w,q.y-top);}
// how much of the sun gets past the building, worked out from the shape of the stands
float stadSun(vec3 p){
  if(uLit.x>.5){vec2 d=max(abs(p.xz-vec2(54.864,24.384))-vec2(61.,29.),0.);return mix(uLit.y,1.,exp(-dot(d,d)*uLit.z));}
  if(uSunD.w<.5)return 1.;
  float s=min(blockZ(p,uStand.x,uStand.y,-9.),blockZ(p,uStand.z,uStand.w,-9.)); s=min(s,blockZ(p,uStand2.z,uStand2.y,uStand2.y));
  if(abs(uSunD.x)>.02){float sx=sign(uSunD.x),t=(54.864+sx*uStand2.w-p.x)/uSunD.x;if(t>0.){float y=p.y+uSunD.y*t,w=.18+.006*t;s=min(s,smoothstep(-w,w,y-(sx>0.?uStand2.y:uStand.y*.82)));}}
  return s;}
// less sky reaches the back rows and the undersides than the front of the stands
float bowlAO(vec3 p){vec2 q=abs(p.xz-vec2(54.864,24.384))-vec2(66.,36.5);float o=max(q.x,q.y);float low=mix(1.,.34,smoothstep(8.,27.,o)),up=mix(1.,.55,smoothstep(24.,44.,o));return mix(low,up,smoothstep(17.5,20.,p.y));}
`;
const SHADOW=`
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
float pcf(sampler2DShadow m,vec3 c,float px,float bias){float a=interleavedGradientNoise(gl_FragCoord.xy)*6.2832,s=0.;
  for(int i=0;i<7;i++)s+=texture(m,vec3(c.xy+vogelDiskSample(i,7,a)*px,c.z+bias));return s/7.;}
float sunSh(){vec3 c=vDirectionalShadowCoord[0].xyz;vec2 e=abs(c.xy-.5);float k=smoothstep(.43,.495,max(e.x,e.y)),s=1.;
  if(k<1.&&c.z<1.)s=pcf(directionalShadowMap[0],c,uSoft.x,directionalLightShadows[0].shadowBias);
  #if NUM_DIR_LIGHT_SHADOWS > 1
  if(k>0.){vec3 f=vDirectionalShadowCoord[1].xyz;vec2 g=abs(f.xy-.5);float o=smoothstep(.45,.5,max(g.x,g.y));float w=o<1.&&f.z<1.?mix(pcf(directionalShadowMap[1],f,uSoft.y,directionalLightShadows[1].shadowBias),1.,o):1.;s=mix(s,w,k);}
  #else
  s=mix(s,1.,k);
  #endif
  return mix(1.,s,directionalLightShadows[0].shadowIntensity);}
#endif
`;
const LIGHTS=(()=>{const src=T.ShaderChunk.lights_fragment_begin,cut=src.indexOf('#if ( NUM_DIR_LIGHTS > 0 )');let a=src.slice(0,cut),b=src.slice(cut);const end=b.indexOf('#pragma unroll_loop_end');let d=b.slice(0,end),z=b.slice(end);
  const n=d.length;d=d.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\([^;]*;/,'\n#if UNROLLED_LOOP_INDEX == 0\ndirectLight.color*=receiveShadow?sunSh():1.;\n#endif\n')
    .replace('getDirectionalLightInfo( directionalLight, directLight );','getDirectionalLightInfo( directionalLight, directLight );\n#if UNROLLED_LOOP_INDEX == 0\ndirectLight.color*=stadS;\n#else\ndirectLight.color*=uLit.x>.5?stadS:1.;\n#endif\n')
    .replace(/RE_Direct\([^;]*;/,m=>'#if !( UNROLLED_LOOP_INDEX == 1 && NUM_DIR_LIGHT_SHADOWS > 1 )\n'+m+'\n#endif');
  if(d.length<n+200)console.warn('light patch missed');return a+'float stadS=stadSun(vWP);\n'+d+z})();
/** give a material the stand shade and the two-step shadows. It must already have a varying vec3 vWP, its place in the world */
export function patchSun(sh){sh.uniforms.uSunD=PE.sun;sh.uniforms.uStand=PE.stand;sh.uniforms.uStand2=PE.stand2;sh.uniforms.uLit=PE.lit;sh.uniforms.uSoft=PE.soft;
  sh.fragmentShader=sh.fragmentShader.replace('#include <shadowmap_pars_fragment>',()=>'#include <shadowmap_pars_fragment>\n'+SHADOW).replace('#include <lights_fragment_begin>',()=>LIGHTS)}
const sst=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
/** the same answer as stadSun, for things lit outside those shaders: your hands and the helmet round your eyes */
export function shade(x,y,z){const s=PE.sun.value,d=PE.stand.value,e=PE.stand2.value;if(PE.lit.value.x>.5||s.w<.5)return 1;const sd=Math.sign(s.z)||1;
  const bz=(D,hi,lo)=>{const t=(FZ+sd*D-z)/(Math.abs(s.z)<.02?.02*sd:s.z);if(t<=0||D<=0)return 1;const qx=x+s.x*t-FX,k=sst(e.x-2,e.x+2,qx),w=.18+.006*t;return sst(-w,w,y+s.y*t-(hi+(lo-hi)*k))};
  let r=Math.min(bz(d.x,d.y,-9),bz(d.z,d.w,-9),bz(e.z,e.y,e.y));if(Math.abs(s.x)>.02){const sx=Math.sign(s.x),t=(FX+sx*e.w-x)/s.x;if(t>0){const w=.18+.006*t;r=Math.min(r,sst(-w,w,y+s.y*t-(sx>0?e.y:d.y*.82)))}}return r}

const NEAR=[9,11,12],NSZ=[1024,1536,2048],FAR=46,FSZ=[0,1024,1536];
export class Rig{
  constructor(SC,VMS,A,lvl){this.SC=SC;this.VMS=VMS;this.lvl=lvl;this.n=0;
    const mk=(r,sz)=>{const l=new T.DirectionalLight(0xffffff,1);l.castShadow=true;l.shadow.mapSize.set(sz,sz);const c=l.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.near=5;c.far=r>20?170:95;SC.add(l,l.target);l.r=r;return l};
    this.sun=mk(lvl?NEAR[lvl]:16,NSZ[lvl]);this.far=lvl?mk(FAR,FSZ[lvl]):null;if(this.far){this.far.intensity=0;this.far.shadow.autoUpdate=false}
    this.fills=[0,1,2].map(()=>{const l=new T.DirectionalLight(0xffffff,0);return l});
    this.v=new T.DirectionalLight(0xffffff,1);VMS.add(this.v,this.v.target);this.dir=new T.Vector3();this.set(A)}
  /** apply a look. Safe to call every frame while tuning, except that turning fills on or off rebuilds shaders once */
  set(A){this.A=A;toward(A.sun,this.dir);const d=this.dir,sh=A.fills?0:A.sun.soft>.15?0:1;PE.sun.value.set(d.x,d.y,d.z,sh);PE.lit.value.set(A.falloff?1:0,A.falloff?A.falloff.floor:1,A.falloff?A.falloff.reach:0,0);
    const s=this.sun;s.color.copy(col(A.sun.color));s.intensity=A.sun.power;this.v.color.copy(s.color);
    // soft is how wide the edge of a shadow is, in metres
    const px=A.sun.soft/(2*s.r),nt=2*s.r/s.shadow.mapSize.x;PE.soft.value.set(Math.max(px,1.1/s.shadow.mapSize.x),this.far?Math.max(A.sun.soft*1.3/(2*FAR),1/this.far.shadow.mapSize.x):0,0,0);
    s.shadow.bias=-.00018-A.sun.soft*.0022;s.shadow.normalBias=Math.max(.014,nt*1.4);s.shadow.intensity=A.sun.soft>.15?.8:1;if(this.far){this.far.shadow.bias=-.0008;this.far.shadow.normalBias=.07}
    this.fills.forEach((f,i)=>{const q=A.fills&&A.fills[i];if(q&&!f.parent){this.SC.add(f,f.target)}else if(!q&&f.parent){this.SC.remove(f,f.target)}if(q){f.color.copy(col(q.color));f.intensity=q.power;toward(q,f.position).multiplyScalar(60);f.position.x+=FX;f.position.z+=FZ;f.target.position.set(FX,0,FZ)}})}
  /** keep the sharp map where the eye is looking and the wide one over the rest of the play */
  aim(cam,fx,fz,cx,cz){const d=this.dir,put=(l,x,z)=>{const t=2*l.r/l.shadow.mapSize.x*4;x=Math.round(x/t)*t;z=Math.round(z/t)*t;const D=l.r>20?90:50;l.target.position.set(x,0,z);l.position.set(x+d.x*D,d.y*D,z+d.z*D)};
    put(this.sun,fx,fz);if(this.far&&((this.n++&1)===0||this.hop)){this.hop=0;put(this.far,cx,cz);this.far.shadow.needsUpdate=true}
    this.v.position.copy(d);this.v.target.position.set(0,0,0)}
}
/** the sky. It is drawn in the same units as everything else, so the stadium can be lit from it */
export function dome(ver){const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{t:{value:null},uR:{value:0},uZ:{value:new T.Color()},uH:{value:new T.Color()},uW:{value:new T.Color()},uG:{value:new T.Color()},uP:{value:new T.Vector4()},uS:{value:new T.Vector3()},uSun:{value:new T.Color()},uK:{value:0}},
    vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 d;uniform sampler2D t;uniform float uR,uK;uniform vec3 uZ,uH,uW,uG,uS,uSun;uniform vec4 uP;
    void main(){vec3 n=normalize(d);float y=clamp(n.y,0.,1.);float sd=dot(normalize(n.xz+1e-5),normalize(uS.xz+1e-5))*.5+.5;vec3 hz=mix(uW,uH,sd*sd);vec3 c=mix(hz,uZ,pow(y,.48));float a=atan(n.z,n.x)-uR;vec2 u=vec2(a/6.28318+.5,max(asin(y)/1.5708,.004));
      vec3 x=textureGrad(t,u,vec2(.0005,0.),vec2(0.,.0015)).rgb;float l=dot(x,vec3(.3,.59,.11)),hi=max(x.r,max(x.g,x.b)),lo=min(x.r,min(x.g,x.b));float ca=max(dot(n,uS),0.);
      if(uK<.5){ // clear sky with clouds: white is cloud, blue is not
        float w=smoothstep(.42,.05,(hi-lo)/max(hi,.02))*smoothstep(.10,.55,l)*smoothstep(.0,.10,y);vec3 lit=mix(hz*1.15,uSun,.40+.45*ca*ca)*(.45+.9*l);c=mix(c,lit,w*uP.y);}
      else c*=mix(1.,.55+1.0*smoothstep(.10,.62,l),uP.y); // solid cloud, its own light and dark
      c+=uG*uP.z*(pow(ca,6.)*.16+pow(ca,48.)*.45+pow(ca,900.)*9.*step(uK,.5));
      gl_FragColor=vec4(c*uP.x,1.);}`});
  const o=new T.Mesh(new T.SphereGeometry(560,48,24),m);o.position.set(FX,-4,FZ);o.renderOrder=-10;const L=new T.TextureLoader();let was='';
  o.set=A=>{const U=m.uniforms,a=A.air,d=toward(A.sun);if(was!==A.sky){was=A.sky;const t=L.load('r/'+A.sky+'.jpg'+ver,()=>{o.ready=1;o.loaded&&o.loaded()});t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;U.t.value=t}
    U.uR.value=(A.sun.az-(A.sky==='sky_day'?34.2:0)+(A.skyTurn||0))*Math.PI/180;U.uZ.value.copy(col(a.zenith));U.uH.value.copy(col(a.horizon));U.uW.value.copy(col(a.away||a.horizon));U.uG.value.copy(col(a.glow));U.uSun.value.copy(col(A.sun.color));U.uP.value.set(a.skyPower,a.clouds,a.glowPower,0);U.uS.value.copy(d);U.uK.value=A.sky==='sky_rain'?1:0};
  return o}
/** light the men with the stadium they are standing in: a picture is taken all round from midfield, once, and used for ambient light and reflections */
export function bake(RD,SC,hide,old){const was=hide.map(o=>o&&o.visible);hide.forEach(o=>{if(o)o.visible=false});const au=RD.shadowMap.autoUpdate;RD.shadowMap.autoUpdate=false;const rt=RD.getRenderTarget(),pm=new T.PMREMGenerator(RD),out=pm.fromScene(SC,.02,.5,650,{size:128,position:new T.Vector3(FX,2.2,FZ)});pm.dispose();RD.setRenderTarget(rt);RD.shadowMap.autoUpdate=au;hide.forEach((o,i)=>{if(o)o.visible=was[i]});if(old)old.dispose();return out}
