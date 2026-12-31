// Your own hands and the ball in them. Every motion is worked out ahead of time against the ball's real shape (h/clips.json) and played back here.
import * as T from 'three';import{loadHands,makeHand,pose,Shade}from'./hands.js';import{loadBall,makeBall}from'./ball.js';import{cl,mix,sm,damp,angD}from'./m.js';
const V=T.Vector3,M4=T.Matrix4,Q=T.Quaternion,ONE=new V(1,1,1),FN=['thumb','index','middle','ring','pinky'],W_=36; // 7 ball, then for each hand 7 wrist, 3 elbow, 25 finger angles
const TN=[[0,.34,.30,.26],[.08,.43,.41,.37],[.38,.82,.96,.98],[.7,1.12,1.38,1.46],[.9,1.28,1.68,1.84],[1,1.36,1.80,2.0]];
const tint=(c,t)=>{let i=0;while(i<TN.length-2&&t>TN[i+1][0])i++;const a=TN[i],b=TN[i+1],k=cl((t-a[0])/(b[0]-a[0]),0,1);c.setRGB(mix(a[1],b[1],k),mix(a[2],b[2],k),mix(a[3],b[3],k),T.LinearSRGBColorSpace)};
const NQ=[3,10,45],LEN=7+2*35;
function lerpRow(a,b,k,o){for(let i=0;i<LEN;i++)o[i]=a[i]+(b[i]-a[i])*k;for(const s of[3,10,45]){const d=a[s]*b[s]+a[s+1]*b[s+1]+a[s+2]*b[s+2]+a[s+3]*b[s+3],g=d<0?-1:1;let l=0;for(let j=0;j<4;j++){o[s+j]=a[s+j]+(b[s+j]*g-a[s+j])*k;l+=o[s+j]**2}l=1/Math.sqrt(l||1);for(let j=0;j<4;j++)o[s+j]*=l}return o}
const _a=new Float32Array(LEN),_c=new Float32Array(LEN);
export function sample(C,t,o){const x=cl((t-C.t0)*C.fps,0,C.n-1),i=Math.min(C.n-1,Math.floor(x)),j=Math.min(C.n-1,i+1);return lerpRow(C.d[i],C.d[j],x-i,o)}
const _p=new V(),_q=new Q(),_m=new M4(),_n=new M4(),_e=new V(),_f=new V(),_g=new V(),_h=new V();
const fr=(d,b,m)=>{_g.crossVectors(d,b);return m.makeBasis(_g,d,b)};
const nz=(t,s)=>Math.sin(t*2.1+s)*.6+Math.sin(t*3.7+s*2.3)*.4;
export class FP{
  static async load(dir,v){const[H,B,C]=await Promise.all([loadHands(dir,v),loadBall(dir,v),fetch(dir+'clips.json'+v).then(r=>r.json())]);return new FP(H,B,C)}
  constructor(H,B,C){this.C=C;this.sh=new Shade(1024);const c=this.sh.cam;c.left=c.bottom=-.36;c.right=c.top=.36;c.updateProjectionMatrix();this.L=makeHand(H,'L',{shade:this.sh,ns:1.7});this.R=makeHand(H,'R',{shade:this.sh,ns:1.7});this.B=makeBall(B,this.sh);this.B.o.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});
    for(const h of[this.L,this.R]){const J=h.J,fd=J.wrist.clone().sub(J.elbow).normalize(),bb=new V(0,0,1);bb.addScaledVector(fd,-bb.dot(fd)).normalize();h.F0=fr(fd,bb,new M4()).clone().transpose();h.G=Object.fromEntries(FN.map(k=>[k,[0,0,0,0,0]]));h.w=new M4();h.fa=new M4();h.e=new V()}
    this.o=new T.Group();this.o.add(this.L.g,this.R.g,this.B.o);this.cur=new Float32Array(LEN);this.st='';this.mix=1;this.by=null;this.Wm=new M4();this.t=0}
  attach(sc){sc.add(this.o)}
  size(n){if(this.sh.n!==n){/* one size for the whole match */}}
  fore(h){const J=h.J,p=_p.copy(J.wrist).applyMatrix4(h.w),fd=_e.copy(p).sub(h.e).normalize();const b=_f.set(0,0,1).transformDirection(h.w);b.addScaledVector(fd,-b.dot(fd)).normalize();h.fa.makeTranslation(p.x,p.y,p.z).multiply(fr(fd,b,_m)).multiply(h.F0).multiply(_n.makeTranslation(-J.wrist.x,-J.wrist.y,-J.wrist.z))}
  // k: what the hands are doing, t: how far into it. ball0: where the ball starts its trip back, in the world
  frame(dt,o){const{CAM,RD,sun,k}=o;this.t+=dt;const on=!!k;this.L.g.visible=this.R.g.visible=on;const Bo=this.B.o;
    if(!on){this.by=null;this.st='';Bo.visible=!!o.free;if(o.free){Bo.matrix.copy(o.free);Bo.matrixWorld.copy(o.free);for(const u of this.B.U.uOc.value)u.set(0,-99,0,0);this.B.U.uOcc.value=o.occ??1;_h.copy(sun.position).sub(sun.target.position).normalize();if(!o.nodraw)this.sh.render(RD,[Bo],_h,_p.setFromMatrixPosition(o.free).clone())}return}
    Bo.visible=true;
    // your chest comes round a beat after your eyes
    CAM.getWorldDirection(_p);const cy=Math.atan2(-_p.x,-_p.z);if(this.by==null)this.by=cy;this.by+=angD(this.by,cy)*damp(o.stiff||11,dt);{const d=angD(cy,this.by);if(Math.abs(d)>.42)this.by=cy+Math.sign(d)*.42}
    const C=this.C,T_=_a;let bx=0,by=0,bz=0,rx=0;const t=this.t;
    if(k==='wait'){T_.set(C.wait.d[0])}else sample(C[k],o.t,T_);
    if(this.st!==k){if(this.st&&!(this.st==='wait'&&k==='snap')){this.from=this.cur.slice();this.mix=0}this.st=k}
    if(this.mix<1){this.mix=Math.min(1,this.mix+dt/.16);const m=this.mix;lerpRow(this.from,T_,m*m*(3-2*m),_c);T_.set(_c)}
    this.cur.set(T_);
    const g=k==='wait'?1:sm(.1,.6,o.t);by+=.0035*nz(t,1);bx+=.0025*nz(t,4);
    if(o.run>0){const w=o.ph;bx+=o.run*.026*Math.sin(w);by+=-o.run*.02+o.run*.016*Math.sin(w*2+.6);rx=o.run*.10*Math.sin(w)}
    by+=o.dy||0;bz+=o.dz||0;bx+=o.dx||0;
    const Wm=this.Wm.makeTranslation(CAM.position.x,CAM.position.y,CAM.position.z).multiply(_m.makeRotationY(this.by));if(rx)Wm.multiply(_m.makeRotationZ(rx));Wm.multiply(_m.makeTranslation(bx,by,bz));
    const hs=[[this.R,7],[this.L,42]];for(const[h,s]of hs){h.w.compose(_p.set(T_[s],T_[s+1],T_[s+2]),_q.set(T_[s+3],T_[s+4],T_[s+5],T_[s+6]).normalize(),ONE);h.e.set(T_[s+7],T_[s+8],T_[s+9]);let i=s+10;const wg=k==='wait'?1:0;FN.forEach((f,fi)=>{const G=h.G[f];for(let j=0;j<5;j++)G[j]=T_[i++];if(wg){G[0]+=.05*nz(t*1.3,fi*1.7+h.sg*3);G[1]+=.05*nz(t*1.6,fi*2.1+h.sg)}});this.fore(h);pose(h,h.w,h.fa,h.G);for(const m of h.bones)m.premultiply(Wm)}
    if(o.fly)this.fly(o.fly.p,o.fly.u,o.fly.tf,Bo.matrix);else Bo.matrix.compose(_p.set(T_[0],T_[1],T_[2]),_q.set(T_[3],T_[4],T_[5],T_[6]).normalize(),ONE).premultiply(Wm);Bo.matrixWorld.copy(Bo.matrix);
    // what the fingers keep the light off
    let n=0;const oc=this.B.U.uOc.value;for(const[h]of hs){FN.forEach((f,fi)=>{for(let s=1;s<=3;s++){_p.copy(h.J[f+s]).lerp(h.J[f+(s+1)],.6).applyMatrix4(h.bones[2+fi*3+s-1]);oc[n++].set(_p.x,_p.y,_p.z,.0115)}});_p.copy(h.J.wrist).lerp(h.J.middle1,.62).applyMatrix4(h.bones[1]);oc[n++].set(_p.x,_p.y,_p.z,.034);_p.copy(h.J.wrist).lerp(h.J.middle1,.25).applyMatrix4(h.bones[1]);oc[n++].set(_p.x,_p.y,_p.z,.028)}
    _h.copy(sun.position).sub(sun.target.position).normalize();const at=_p.set(0,-.27,-.45).applyMatrix4(Wm).clone();
    if(!o.nodraw)this.sh.render(RD,[this.L.mesh,this.R.mesh,Bo],_h,at);
    const px=2*Math.tan(CAM.fov*Math.PI/360)/RD.domElement.height;this.B.U.uOcc.value=o.occ??1;for(const h of[this.L,this.R]){h.U.uOcc.value=o.occ??1;h.U.uPx.value=px;h.U.uSun.value.copy(_h);h.U.uSunC.value.copy(sun.color).multiplyScalar(sun.intensity/3.14);h.U.uAmb.value.setRGB(.5,.55,.6).multiplyScalar(o.amb||1);tint(h.U.uTint.value,o.tone??.7)}}
  // the ball on its way back from the center: a tight spiral with a little wobble, laces coming up as it lands
  fly(p0,u,tf,out){const C=this.C.snap,r=sample(C,0,_c);u=cl(u,0,1);_p.set(r[0],r[1],r[2]).applyMatrix4(this.Wm);const y=mix(p0[1],_p.y,u)+4.9*tf*tf*u*(1-u),wb=.10*sm(0,.25,u)*(1-u*u*u),w=this.t*34;_q.set(r[3],r[4],r[5],r[6]).normalize().multiply(new Q().setFromAxisAngle(_e.set(1,0,0),-(1-u)*tf*2*Math.PI*4.6));_q.premultiply(new Q().setFromEuler(new T.Euler(wb*Math.cos(w),wb*Math.sin(w),0)));_q.premultiply(new Q().setFromAxisAngle(_e.set(0,1,0),this.by||0));return out.compose(_f.set(mix(p0[0],_p.x,u),y,mix(p0[2],_p.z,u)),_q,ONE)}
}
