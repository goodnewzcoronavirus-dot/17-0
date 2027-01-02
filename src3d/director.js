// The camera director. It knows nothing about football: give it subjects and a list of shots and it films them the way a sideline crew would,
// with real focal lengths, a tripod or a dolly, a little lead on a moving man, and somebody checking nobody is standing in the way.
// How to use it from other code is in CAMERA.md.
import * as T from 'three';import {cl,mix,angD,PI} from './m.js';import {FX,FZ} from './light.js';
const SENSOR=24; // millimetres, the height of a full-frame picture
export const fovOf=mm=>2*Math.atan(SENSOR/2/mm)*180/PI,mmOf=f=>SENSOR/2/Math.tan(f*PI/360);
/** critically damped spring that reaches where the target is going, not where it was. s: {x,v} */
export function spring(s,to,vel,w,dt,lead=.9){const goal=to+vel*lead*2/w,e=Math.exp(-w*dt),d=s.x-goal,k=(s.v+w*d)*dt;s.v=(s.v-w*k)*e;s.x=goal+(d+k)*e;return s.x}
const ease=k=>{k=cl(k,0,1);return k*k*(3-2*k)},V=T.Vector3,nz=(t,s)=>Math.sin(t*1.1+s)*.5+Math.sin(t*2.3+s*1.7)*.3+Math.sin(t*4.9+s*2.9)*.12;
const LIM={x:64,z:34.5}; // stay inside the padded wall
export class Director{
  /** host.men(): everybody on the grass as {p:[x,y,z], id}. host.sun(): unit vector to the sun or null. host.aspect() */
  constructor(host){this.h=host;this.cfg={shake:1,dof:1,lead:.9,smooth:1};this.list=null;this.cur=null;this.out={};this._m=new T.Matrix4();this._q=new T.Quaternion();this.t=0}
  get on(){return!!this.list}
  /** start a sequence. Each shot: see CAMERA.md */
  play(name,shots,o={}){this.name=name;this.list=shots;this.o=o;this.i=-1;this.next()}
  stop(){this.list=null;this.cur=null;this.name=''}
  next(){const L=this.list;if(!L)return false;this.i++;if(this.i>=L.length){if(this.o.loop)this.i=0;else{this.stop();return false}}const s=typeof L[this.i]==='function'?L[this.i]():L[this.i];if(!s||!s.subject()){return L.length>1&&this.i<L.length-1||this.o.loop&&(this.miss=(this.miss||0)+1)<L.length?this.next():(this.stop(),false)}this.miss=0;this.start(s);return true}
  start(s){const a=s.subject(),p=this.aim(s,a);this.cur=s;this.ts=0;this.seed=(this.seed||1)*1.7%97;this.tr=[0,1,2].map(i=>({x:p[i],v:i===1?0:(a.v?a.v[i?1:0]:0)}));const base=(s.rel&&a.yaw!=null?PI/2-a.yaw:0)+(s.az||0);this.az=s.free===false?base:this.clear(s,p,base,a.id);this.drift=0;this.pos=null;this.block=0;this.cut=1}
  aim(s,a){const l=s.look||[0,0,0];return[a.p[0]+l[0],(s.y!=null?s.y:a.p[1])+l[1],a.p[2]+l[2]]}
  spot(s,p,az,k){const d=mix(s.dist,s.dist1??s.dist,k),h=mix(s.h,s.h1??s.h,k);return[p[0]+Math.cos(az)*d,h,p[2]+Math.sin(az)*d]}
  /** how badly a camera here would see the man: somebody in front of him, somebody in our lap, or a wall behind us */
  cost(c,p,id,near){let b=0;const d=[p[0]-c[0],p[2]-c[2]],L=Math.hypot(...d)||1;for(const m of this.h.men()){if(m.id===id)continue;const x=m.p[0]-c[0],z=m.p[2]-c[2],t=(x*d[0]+z*d[1])/L,o=Math.abs(x*d[1]-z*d[0])/L;if(Math.hypot(x,z)<near)b+=4;if(t>0&&t<L-.35){const y=mix(c[1],p[1],t/L);if(y<2.05)b+=Math.max(0,1-o/(.5+.012*L))*2}}if(Math.abs(c[0]-FX)>LIM.x||Math.abs(c[2]-FZ)>LIM.z)b+=3;return b}
  clear(s,p,base,id){let best=base,bc=1e9;const sun=this.h.sun&&this.h.sun();for(const o of s.try||[0,.3,-.3,.6,-.6,.95,-.95]){const az=base+o,c=this.spot(s,p,az,0);let b=this.cost(c,p,id,s.near??1.1)+Math.abs(o)*.35;if(sun)b-=.45*Math.max(0,-(Math.cos(az)*sun.x+Math.sin(az)*sun.z));if(b<bc){bc=b;best=az}}return best}
  /** dt in real seconds. Returns where the camera is, or null when nothing is playing */
  frame(dt){if(!this.list)return null;let s=this.cur;this.t+=dt;this.cut=0;if(this.ts>=s.dur&&!(s.until&&!s.until())){if(!this.next())return null;s=this.cur}this.ts+=dt;const a=s.subject();if(!a){if(!this.next())return null;return this.frame(0)}
    const k=ease(this.ts/s.dur),w=(s.follow??6)*this.cfg.smooth,g=this.aim(s,a),v=a.v||[0,0];const p=this.tr.map((q,i)=>spring(q,g[i],i===1?0:v[i?1:0],i===1?w*.6:w,Math.min(dt,.05),this.cfg.lead));
    // where the camera stands
    if(s.drift)this.drift+=s.drift*dt*ease(this.ts/.6);
    let c;if(s.rig==='tripod'){if(!this.pos)this.pos=this.spot(s,p,this.az,0);c=[this.pos[0],mix(s.h,s.h1??s.h,k),this.pos[2]]}
    else{c=this.spot(s,p,this.az+this.drift,k);if(!this.pos)this.pos=c.slice();const f=1-Math.exp(-dt*(s.dolly??9));for(let i=0;i<3;i++)this.pos[i]+=(c[i]-this.pos[i])*f;c=this.pos.slice();
      // somebody walked into the shot: ease round him instead of cutting
      const b=this.cost(c,p,a.id,.1);this.block=b>.9?this.block+dt:0;if(this.block>.25&&s.free!==false){const l=this.cost(this.spot(s,p,this.az+this.drift+.35,k),p,a.id,.1),r=this.cost(this.spot(s,p,this.az+this.drift-.35,k),p,a.id,.1);this.drift+=(l<r?1:-1)*dt*.55}}
    // never inside anybody, never under the grass, never through the wall
    for(const m of this.h.men()){const x=c[0]-m.p[0],z=c[2]-m.p[2],d=Math.hypot(x,z);if(d<.75&&c[1]<2.2){const q=(.75-d)/(d||1);c[0]+=x*q;c[2]+=z*q}}
    if(!s.air){c[0]=FX+cl(c[0]-FX,-LIM.x,LIM.x);c[2]=FZ+cl(c[2]-FZ,-LIM.z,LIM.z)}c[1]=Math.max(.22,c[1]);
    const mm=Array.isArray(s.mm)?mix(s.mm[0],s.mm[1],k):s.mm,f=fovOf(mm),asp=this.h.aspect(),ty=Math.tan(f*PI/360),fr=s.frame||[0,0];
    this._m.lookAt(new V(...c),new V(...p),new V(0,1,0));const q=new T.Quaternion().setFromRotationMatrix(this._m);
    const sh=(s.hand??.35)*this.cfg.shake*.0042*Math.min(1,50/mm),n=this.t,s0=this.seed;
    q.multiply(this._q.setFromEuler(new T.Euler(-Math.atan(fr[1]*ty)+nz(n,s0)*sh,Math.atan(fr[0]*ty*asp)+nz(n*.9,s0+4)*sh,(s.tilt||0)+nz(n*.6,s0+9)*sh*.5,'YXZ')));
    const D=Math.hypot(c[0]-p[0],c[1]-p[1],c[2]-p[2]),N=s.stop??2.8;
    return Object.assign(this.out,{p:c,q,f,mm,look:p,cut:this.cut||this.ts<=dt,shot:s.id,tag:s.tag||null,dist:D,dof:N&&this.cfg.dof>0?{at:D,f:(mm/1000)**2/(N*D*SENSOR/1000)*this.cfg.dof,max:.0105}:null})}
}
// ---------- the play just past, kept so it can be shown again
// Every joint is kept as a rotation and a place, never as a matrix: halfway between two matrices is a squashed one, and that is a skinny arm.
const PB=13; // pelvis, head, two feet, and which way he is facing
export class Tape{
  constructor(R,men,secs=5.5,hz=60){this.R=R;this.cap=Math.round(secs*hz);this.gap=.8/hz;this.nb=R.NB*7;this.men=men;this.sz=men*(this.nb+PB)+9;this.d=null;this.T=new Float64Array(this.cap);this.clear()}
  clear(){this.n=0;this.h=0;this.clock=0;this.acc=1;this.mk=null}
  /** seconds held, from the oldest picture kept */
  get secs(){return this.n>1?this.time(this.n-1)-this.time(0):0}
  get mark(){return this.mk==null||!this.n?null:Math.max(0,this.mk-this.time(0))}
  slot(i){return((this.h-this.n+cl(i,0,this.n-1))%this.cap+this.cap)%this.cap}
  time(i){return this.T[this.slot(i)]}
  /** acts: the men in the same order every time. ball: [x,y,z], quaternion */
  rec(dt,acts,ball,q){this.clock+=dt;this.acc+=dt;if(this.acc<this.gap)return;this.acc=0;if(!this.d)this.d=new Float32Array(this.sz*this.cap);const o=this.h*this.sz,D=this.d,ix=this.R.ix,NB=this.R.NB;
    acts.forEach((a,i)=>{let j=o+i*(this.nb+PB);const B=a.b;for(let b=0;b<NB;b++){const w=B.drawn(b),p=B.P[b];D[j++]=w[0];D[j++]=w[1];D[j++]=w[2];D[j++]=w[3];D[j++]=p[0];D[j++]=p[1];D[j++]=p[2]}for(const k of[0,ix.head,ix.footL,ix.footR])for(let c=0;c<3;c++)D[j++]=B.P[k][c];D[j]=a.yaw});
    const e=o+acts.length*(this.nb+PB);D.set(ball,e);D[e+3]=q.x;D[e+4]=q.y;D[e+5]=q.z;D[e+6]=q.w;this.T[this.h]=this.clock;this.h=(this.h+1)%this.cap;if(this.n<this.cap)this.n++}
  note(){this.mk=this.clock}
  /** the two pictures either side of t seconds, and how far between them */
  find(t){const t0=this.time(0)+t;let a=0,b=this.n-1;while(b-a>1){const m=(a+b)>>1;if(this.time(m)<=t0)a=m;else b=m}const A=this.time(a),B=this.time(b);return[this.slot(a)*this.sz,this.slot(b)*this.sz,B>A?cl((t0-A)/(B-A),0,1):0]}
  /** put everybody back where he was t seconds into the tape */
  show(t,acts,ball,q){const[A,B,k]=this.find(t),D=this.d,ix=this.R.ix,NB=this.R.NB,w=[0,0,0,1],p=[0,0,0];
    acts.forEach((a,m)=>{const o=m*(this.nb+PB);let x=A+o,y=B+o;for(let b=0;b<NB;b++,x+=7,y+=7){const s=D[x]*D[y]+D[x+1]*D[y+1]+D[x+2]*D[y+2]+D[x+3]*D[y+3]<0?-k:k;let l=0;for(let c=0;c<4;c++){w[c]=D[x+c]*(1-k)+D[y+c]*s;l+=w[c]*w[c]}l=1/Math.sqrt(l||1);for(let c=0;c<4;c++)w[c]*=l;for(let c=0;c<3;c++)p[c]=mix(D[x+4+c],D[y+4+c],k);a.b.write(b,w,p)}
      for(const b of[0,ix.head,ix.footL,ix.footR]){a.b.P[b]=[0,1,2].map(c=>mix(D[x+c],D[y+c],k));x+=3;y+=3}a.yaw=D[x]+angD(D[x],D[y])*k});
    const e=acts.length*(this.nb+PB);for(let c=0;c<3;c++)ball[c]=mix(D[A+e+c],D[B+e+c],k);q.set(D[A+e+3],D[A+e+4],D[A+e+5],D[A+e+6]).slerp(new T.Quaternion(D[B+e+3],D[B+e+4],D[B+e+5],D[B+e+6]),k)}
  /** where man m was, and how fast he was going, t seconds in */
  at(t,m){const f=s=>{const[A,B,k]=this.find(s),o=m*(this.nb+PB)+this.nb;return Array.from({length:6},(_,j)=>mix(this.d[A+o+j],this.d[B+o+j],k))},a=f(t),b=f(t+.12),c=f(t-.12);return{p:[a[0],a[1],a[2]],head:[a[3],a[4],a[5]],v:[(b[0]-c[0])/.24,(b[2]-c[2])/.24]}}
  save(acts){this.was=acts.map(a=>({m:a.b.m.slice(),P:a.b.P.map(p=>p.slice()),y:a.yaw}))}
  restore(acts){if(!this.was)return;acts.forEach((a,i)=>{const w=this.was[i];a.b.m.set(w.m);w.P.forEach((p,j)=>a.b.P[j]=p);a.yaw=w.y});this.was=null}
}
