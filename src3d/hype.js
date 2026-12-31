// Smoke, sparks, beams and tunnel lamps for the run onto the field. One group, shown only while you run out.
import * as T from 'three';
const SM_V=`attribute vec4 a;uniform float uT,uPx;varying float vA,vS;varying vec2 vR;varying vec3 vC;uniform vec3 uC1;
void main(){float life=a.w<.5?3.2:5.5,t=fract(uT/life+a.x),k=t*life;vec3 p;float s;
 if(a.w<.5){float side=a.y<.5?-1.:1.;p=vec3(-.6+k*(1.5+a.z*1.2),.35+k*(.85+a.z*.55)-k*k*.06,side*(2.15-k*(.35+a.z*.35)));s=.9+k*1.15;vA=smoothstep(0.,.10,t)*(1.-smoothstep(.45,1.,t))*.30;}
 else{p=vec3(-3.+a.y*17.+k*.5,.22+.25*sin(a.z*40.),(a.z-.5)*8.+sin(k+a.x*20.)*.4);s=2.6+k*.35;vA=smoothstep(0.,.2,t)*(1.-smoothstep(.6,1.,t))*.13;}
 vS=a.z*6.28+k*.35*(a.x-.5);vC=mix(vec3(.86,.88,.92),uC1*1.6+.25,step(.62,a.z)*.55);
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;float d=-mv.z;vA*=smoothstep(.5,2.4,d);gl_PointSize=min(900.,s*uPx/max(.3,d));}`;
const SM_F=`varying float vA,vS;varying vec3 vC;uniform float uL;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float c=cos(vS),s=sin(vS);vec2 u=mat2(c,s,-s,c)*q*1.7+vS*3.;float m=n(u*1.6)*.6+n(u*3.4)*.4;float a=(1.-smoothstep(.15,1.,r))*smoothstep(.22,.75,m+.25*(1.-r));gl_FragColor=vec4(vC*uL*(.75+.35*m),a*vA);}`;
const SP_V=`attribute vec4 a;uniform float uT,uPx,uOn;varying float vA;varying vec3 vC;uniform vec3 uC2;
void main(){float life=.75+a.y*.5,t=fract(uT/life+a.x),k=t*life;float side=a.w<.5?-1.:1.,an=(a.z-.5)*.75,v=6.5+a.y*3.8;vec3 p=vec3(1.4+floor(a.w*3.999)*0.+sin(a.x*90.)*.5*k+an*k*1.5,.05+v*k-4.9*k*k,side*3.4+an*k*1.6);
 vA=uOn*(1.-t)*step(.0,p.y);vC=mix(vec3(6.,4.2,2.2),vec3(7.,6.4,5.),a.y);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(.045*uPx/max(.4,-mv.z),1.5,26.);}`;
const SP_F=`varying float vA;varying vec3 vC;void main(){float r=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(vC*(1.-smoothstep(.0,1.,r))*vA,1.);}`;
export function hype(CZ,lvl){const g=new T.Group();g.position.set(0,0,CZ);const U={uT:{value:0},uPx:{value:900},uC1:{value:new T.Color(1,1,1)},uC2:{value:new T.Color(1,1,1)},uOn:{value:0},uL:{value:.8}};
  const pts=(n,f,vs,fs,add)=>{const A=new Float32Array(n*4);for(let i=0;i<n;i++)A.set(f(i,n),i*4);const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));G.setAttribute('a',new T.BufferAttribute(A,4));const m=new T.ShaderMaterial({uniforms:U,vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending});const p=new T.Points(G,m);p.frustumCulled=false;p.renderOrder=add?8:7;g.add(p);return p};
  const r=Math.random,ns=lvl>1?72:lvl?54:34;pts(ns,i=>[r(),r(),r(),i%3===0?1:0],SM_V,SM_F);pts(lvl?420:200,i=>[r(),r(),r(),r()],SP_V,SP_F,1);
  // two rows of lamps and a strip overhead, lit in a wave that runs ahead of you
  const L=[],n=13;const lg=new T.BoxGeometry(.9,.07,.05);for(let i=0;i<n;i++)for(const s of[-1,1]){const m=new T.MeshBasicMaterial({color:0xffffff});const b=new T.Mesh(lg,m);b.position.set(-21+i*1.55,1.62,s*1.92);b.userData={i,s};g.add(b);L.push(b)}
  for(let i=0;i<n;i++){const m=new T.MeshBasicMaterial({color:0xffffff});const b=new T.Mesh(new T.BoxGeometry(.07,.04,1.7),m);b.position.set(-21+i*1.55,2.66,0);b.userData={i,s:0};g.add(b);L.push(b)}
  // beams from the stands crossing the grass
  const B=[];const cg=new T.ConeGeometry(2.1,30,20,1,true);cg.translate(0,-15,0);for(let i=0;i<6;i++){const m=new T.ShaderMaterial({uniforms:{c:{value:new T.Color(1,1,1)},k:{value:0}},vertexShader:'varying vec2 u;varying float e;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);vec4 v=modelViewMatrix*vec4(position,1.);e=abs(dot(n,normalize(-v.xyz)));gl_Position=projectionMatrix*v;}',fragmentShader:'varying vec2 u;varying float e;uniform vec3 c;uniform float k;void main(){gl_FragColor=vec4(c*k*pow(e,2.)*pow(u.y,1.6)*.55,1.);}',transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});const b=new T.Mesh(cg,m);b.position.set(8+i*7,21,(i%2?1:-1)*(15+i*1.5));b.userData={i};b.frustumCulled=false;g.add(b);B.push(b)}
  const c=new T.Color();g.visible=false;
  return{g,U,set(c1,c2){U.uC1.value.set(c1);U.uC2.value.set(c2)},
    // t: seconds in, x: how far along the tunnel you are, out: 0 inside, 1 in the open
    tick(t,x,out,px,loud,dark){U.uT.value=t;U.uPx.value=px;U.uOn.value=Math.min(1,Math.max(0,(x+9)/5));U.uL.value=dark?.42:.80;
      for(const b of L){const d=b.position.x-x,w=Math.max(0,1-Math.abs(((t*13-b.userData.i*1.0)%7+7)%7-1)*.9),k=.35+2.6*w+(x>-14?.5:0);c.copy(b.userData.s?U.uC2.value:U.uC1.value).lerp(new T.Color(1,1,1),.45+.4*w).multiplyScalar(k);b.material.color.copy(c);b.visible=d>-3}
      for(const b of B){const i=b.userData.i,s=i%2?1:-1;b.rotation.set(s*(.55+.32*Math.sin(t*1.7+i)),0,.35*Math.sin(t*1.3+i*2.1));b.material.uniforms.k.value=out*(.35+.65*loud)*(dark?1.5:.75);b.material.uniforms.c.value.copy(i%3===0?U.uC1.value:new T.Color(1,1,1)).lerp(new T.Color(1,1,1),.55)}}}}
