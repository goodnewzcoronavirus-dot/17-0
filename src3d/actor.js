import {R,Body,newPose,sample,blend,copyPose,setQ,getQ,maskOf} from './rig.js';import {Rag,RI} from './ragdoll.js';
import {PI,YD,cl,mix,sm,damp,angD,sub,add,mul,mad,dot,cross,len,nrm,lerp3,qmul,qinv,qax,qrot,qslerp,frame,qeuler,qft} from './m.js';
let UP,LO,ARMS,ALL,ARML,ARMR;let A_,B_,C_;
export function actorInit(){A_=newPose();B_=newPose();C_=newPose();const arm=b=>/^(clav|ua|fa|hand)/.test(b),leg=b=>/^(thigh|shin|foot|toe)/.test(b);UP=maskOf(b=>!leg(b)&&b!=='hips');LO=maskOf(b=>leg(b)||b==='hips');ARMS=maskOf(arm);ARML=maskOf(b=>arm(b)&&b.endsWith('L'));ARMR=maskOf(b=>arm(b)&&b.endsWith('R'));ALL=maskOf(()=>true)}
export const BUILD={QB:[1,1.0],RB:[2,.965],WR1:[0,1.01],WR2:[0,1.02],WR3:[0,.985],TE:[2,1.05],LT:[3,1.035],LG:[3,1.01],C:[3,.995],RG:[3,1.01],RT:[3,1.03],DE1:[2,1.055],DE2:[2,1.05],DT1:[3,1.0],DT2:[3,.99],LB1:[2,1.0],LB2:[2,1.01],LB3:[2,.995],CB1:[0,.98],CB2:[0,.97],S1:[1,.985],S2:[1,.99]};
const SP=[['walk',1.52,1.70],['jog',3.45,2.76],['run',4.32,3.17],['sprint',8.38,3.14]];
const noise=(t,s)=>Math.sin(t*1.3+s*17)*.5+Math.sin(t*2.9+s*31)*.3+Math.sin(t*5.7+s*7)*.2;
export class Actor{
  constructor(role,row,seed,shape){this.role=role;this.row=row;this.seed=seed;this.shape=shape||null;this.b=new Body(1,shape?shape.size:1,shape&&shape.sk);this.k=1;this.ph=seed*32;this.t=seed*40;this.P=newPose();this.prev=newPose();this.xf=0;this.x=this.z=0;this.vx=this.vz=0;this.yaw=0;this.sp=0;this.lean=[0,0];this.hipY=0;this.act=null;this.rag=null;this.plant={L:null,R:null};this.w={};this.ik={L:0,R:0};this.iT={L:null,R:null};this.look=[0,0];this.state='';this.gt=0;this.stW=0;this.hx=0;this.dead=false}
  reset(x,z,yaw){this.x=x;this.z=z;this.vx=this.vz=0;this.yaw=yaw;this.rag=null;this.act=null;this.getup=null;this.snap=true;this.plant.L=this.plant.R=null;this.ik.L=this.ik.R=0;this.w={};this.lean=[0,0];this.stW=0;this.xf=0;this.gone=0}
  play(name,o={}){this.act={name,f:o.from||0,to:o.to??R.M[name].n-1,sp:o.sp||1,w:0,in:o.in??12,out:o.out??8,mask:o.mask,root:o.root??true,hold:o.hold,yaw:o.yaw||0,k:o.k}}
  // smooth hand-off from whatever pose was showing
  fade(t){copyPose(this.prev,this.P);this.xf=t;this.xfT=t}
  startRag(vel,vf){this.b.finish(1);this.rag=new Rag(this.b,vel,vf);this.act=null;this.getup=null;return this.rag}
  unrag(){const b=this.b,q=qax([0,1,0],0),h=b.W[0];const up=qrot(h,[0,1,0]),f=qrot(h,[0,0,1]);const flat=up[1]<.5;this.face=f[1]<0?'F':'B';const d=flat?(this.face==='F'?up:mul(up,-1)):f;this.yaw=Math.atan2(d[0],d[2]);const Y=qinv(qax([0,1,0],this.yaw));const rt=this.b.lg/R.leg[1]*b.size;setQ(this.P,0,qmul(Y,h));for(let c=1;c<R.NC;c++)setQ(this.P,c,qmul(qinv(b.W[R.cb[R.cp[c]]]),b.W[R.cb[c]]));this.P.r=[0,b.P[0][1]/rt,0];this.x=b.P[0][0];this.z=b.P[0][2];this.rag=null;this.vx=this.vz=0;this.plant.L=this.plant.R=null;this.fade(.7);this.lean=[0,0]}
  loco(P,dt,sp,back,crouch){const S=SP;if(back){sample(P,'back',-0+this.ph);const c=cl((sp-1)/3,0,1);if(c>0){sample(B_,'jog',32-this.ph);blend(P,B_,c*.6,LO)}return}
    let i=0;while(i<2&&sp>S[i+1][1])i++;const[a,va]=S[i],[b,vb]=S[i+1],k=cl((sp-va)/(vb-va),0,1);sample(P,a,this.ph);if(k>0){sample(B_,b,this.ph);blend(P,B_,k)}}
  stride(sp){let i=0;while(i<2&&sp>SP[i+1][1])i++;return mix(SP[i][2],SP[i+1][2],cl((sp-SP[i][1])/(SP[i+1][1]-SP[i][1]),0,1))*(sp<1.5?mix(.5,1,sp/1.5):1)*this.b.size}
  // s: what the game wants from this man this frame
  update(dt,s){this.t+=dt;const b=this.b,P=this.P;
    const dx=s.x-this.x,dz=s.z-this.z,jump=Math.hypot(dx,dz)>2.2;if(jump){this.vx=this.vz=0;this.plant.L=this.plant.R=null}else if(dt>1e-5){const k=damp(14,dt),ox=this.vx,oz=this.vz;this.vx+=(dx/dt-this.vx)*k;this.vz+=(dz/dt-this.vz)*k;const ax=(this.vx-ox)/dt,az=(this.vz-oz)/dt;this.ax=mix(this.ax||0,ax,damp(9,dt));this.az=mix(this.az||0,az,damp(9,dt))}
    this.x=s.x;this.z=s.z;const sp=this.sp=Math.hypot(this.vx,this.vz);
    if(this.rag){this.rag.step(dt,s.rags||[]);this.fingers(s,dt);b.finish(dt);return}
    if(s.yaw!=null){const d=angD(this.yaw,s.yaw);this.yaw+=this.snap?d:d*damp(s.yk||9,dt)}
    // direction of travel against direction faced
    const mv=sp>.35?Math.atan2(this.vx,this.vz):this.yaw,rel=angD(this.yaw,mv),back=Math.abs(rel)>1.95&&sp>.35;let hy=sp>.35?(back?angD(PI,rel):rel):0;hy=cl(hy,-1.25,1.25)*cl(sp/1.2,0,1);this.hy=mix(this.hy||0,hy,damp(10,dt));
    this.ph+=(s.marchSp?dt*s.marchSp*32:0)+(back?1:1)*sp*dt/this.stride(sp)*32;
    // ---- base layer
    const mw=cl((sp-.25)/.7,0,1);this.mw=mix(this.mw??mw,mw,damp(12,dt));
    const id=s.base||'idle';sample(P,id,this.t*R.M[id].fps*(s.idleSp||1)+this.seed*60);P.r[0]*=.3;P.r[2]*=.3;
    if(this.mw>.01){this.loco(A_,dt,Math.max(sp,.6),back);blend(P,A_,this.mw)}
    if(s.set>0){this.setW=mix(this.setW||0,s.set,damp(9,dt))}else this.setW=mix(this.setW||0,0,damp(7,dt));if(this.setW>.01){sample(A_,'set',8+3*Math.sin(this.t*2+this.seed*9));A_.r[0]=A_.r[2]=0;if(this.mw>.05)blend(P,A_,this.setW*mix(1,.75,this.mw),UP);else blend(P,A_,this.setW);if(this.mw>.05)P.r[1]=mix(P.r[1],P.r[1]-.10,this.setW)}
    // ---- one shot recordings on top
    const a=this.act;if(a){const m=R.M[a.name];if(!a.stop)a.f+=dt*m.fps*a.sp;const end=a.f>=a.to&&!a.hold;a.w=mix(a.w,end||a.rel?0:1,damp(end||a.rel?a.out:a.in,dt));if(a.f>a.to)a.f=a.to;sample(A_,a.name,a.f);A_.r[0]=A_.r[2]=0;blend(P,A_,a.w,a.mask,a.root);if((end||a.rel)&&a.w<.03)this.act=null}
    if(this.xf>0){this.xf-=dt;blend(P,this.prev,sm(0,1,cl(this.xf/this.xfT,0,1)))}
    // ---- place it
    const crouch=(s.low||0);let y=0;this.low=mix(this.low||0,crouch,damp(8,dt));if(s.air)y=s.air;
    b.fk(P,s.x,y,s.z,this.yaw);
    // hips turn toward travel, chest stays on target
    let tw=this.hy;if(this.act&&this.act.root)tw*=1-this.act.w;if(Math.abs(tw)>.01)this.twist(tw);
    // lean from acceleration: into the drive, into the cut, back on the brakes
    const lx=cl((this.ax||0)*.055,-.42,.42),lz=cl((this.az||0)*.055,-.42,.42);const lk=damp(7,dt);this.lean[0]=mix(this.lean[0],(s.noLean?0:lx)+(s.leanX||0),lk);this.lean[1]=mix(this.lean[1],(s.noLean?0:lz)+(s.leanZ||0),lk);this.tilt(this.lean[0],this.lean[1],s.x,s.z);
    if(s.pitch||this.pt){this.pt=mix(this.pt||0,s.pitch||0,damp(8,dt));if(Math.abs(this.pt)>.004)this.bend(this.pt)}
    this.feet(dt,s,sp);
    if(s.stance){this.stO=s.stance;this.stW=1;this.stance(s.stance,dt)}else if(this.stW>.01&&this.stO){this.stW-=dt*4.2;this.stance(this.stO,dt,sm(0,1,Math.max(0,this.stW)))}
    if(s.head)this.headTo(s.head,s.headW??.8,dt);
    this.arms(s,dt);this.fingers(s,dt);b.finish(this.snap?9:dt);this.snap=false}
  sub(root,f){ // apply f to every joint below root
    const ix=R.ix;for(let i=1;i<R.NC;i++){const b=R.cb[i];f(b)}}
  twist(a){const b=this.b,q=qax([0,1,0],a),o=b.P[0],ix=R.ix;
    // rotate hips and legs, unwind through the spine
    const legs=['L','R'];b.W[0]=qmul(q,b.W[0]);for(const s of legs){for(const n of['thigh','shin','foot','toe']){const j=ix[n+s];b.W[j]=qmul(q,b.W[j]);b.P[j]=add(o,qrot(q,sub(b.P[j],o)))}}
    const p1=ix.spine1,o1=add(o,qrot(q,sub(b.P[p1],o))),d=sub(o1,b.P[p1]);b.W[p1]=qmul(qax([0,1,0],a*.6),b.W[p1]);b.W[ix.spine2]=qmul(qax([0,1,0],a*.3),b.W[ix.spine2]);for(let i=1;i<R.NC;i++){const n=R.CB[i];if(!/^(thigh|shin|foot|toe)/.test(n))b.P[R.cb[i]]=add(b.P[R.cb[i]],d)}}
  tilt(x,z,cx,cz){const l=Math.hypot(x,z);if(l<.004)return;const q=qax(nrm([z,0,-x]),l),b=this.b,o=[cx,0,cz];for(let i=0;i<R.NC;i++){const j=R.cb[i];b.W[j]=qmul(q,b.W[j]);b.P[j]=add(o,qrot(q,sub(b.P[j],o)))}}
  // fold forward at the waist
  bend(a){const b=this.b,ix=R.ix,rx=qrot(qax([0,1,0],this.yaw),[1,0,0]);const go=(n,k)=>{const q=qax(rx,a*k),o=b.P[ix[n]].slice();const on=n==='spine1'?1:n==='spine2'?2:3;for(let i=1;i<R.NC;i++){const m=R.CB[i];if(/^(thigh|shin|foot|toe)/.test(m))continue;const lvl=m==='spine1'?1:m==='spine2'?2:3;if(lvl<on)continue;const j=R.cb[i];b.W[j]=qmul(q,b.W[j]);b.P[j]=add(o,qrot(q,sub(b.P[j],o)))}};go('spine1',.45);go('spine2',.55)}
  feet(dt,s,sp){const b=this.b,ix=R.ix,hx=qrot(b.W[0],[1,0,0]);const low=(this.low||0);if(low>.002){const o=b.P[0];for(const n of R.cb)if(n)b.P[n][1]-=low;o[1]-=low}
    for(const S of'LR'){const f=ix['foot'+S],p=b.P[f],an=.080*b.size,toe=b.P[ix['toe'+S]];let T=p.slice();
      const lowest=Math.min(p[1]-an,toe[1]-.028*b.size);let dy=lowest<0?-lowest:0;
      if(low>.002)T[1]+=low;
      // plant: when the recording has the foot down, it stays where it landed
      const pl=this.plant[S];const down=lowest<(low>.002?-low+.045:.045)&&!s.air&&!(this.act&&this.act.w>.4&&this.act.name==='hurdle');T[1]=Math.max(T[1],T[1]+dy);
      if(down){if(!pl)this.plant[S]={x:p[0],z:p[2],w:0};else{pl.w=Math.min(1,pl.w+dt*14);const ex=p[0]-pl.x,ez=p[2]-pl.z,e=Math.hypot(ex,ez),mx=sp>1?.10+sp*.035:.16;if(e>mx){const k=(e-mx)/e;pl.x+=ex*k;pl.z+=ez*k}T[0]=mix(p[0],pl.x,pl.w*.9);T[2]=mix(p[2],pl.z,pl.w*.9)}if(!pl&&sp>1.6)this.step=S}else if(pl){pl.w-=dt*10;if(pl.w<=0)this.plant[S]=null;else{T[0]=mix(p[0],pl.x,pl.w*.9);T[2]=mix(p[2],pl.z,pl.w*.9)}}
      if(s.feet&&s.feet[S]){const q=s.feet[S];T=[q[0],an+(q[1]||0),q[2]]}
      const still=sp<.3&&!s.air&&!this.act&&!s.stance&&lowest<.12;this.fl=mix(this.fl??(still?1:0),still?1:0,damp(8,dt));if(this.fl>.01)T[1]=mix(T[1],an,this.fl);T[1]=Math.max(T[1],an);let fw=b.W[f];if(this.fl>.01){const v=qrot(fw,[0,0,1]);fw=qslerp(fw,qax([0,1,0],Math.atan2(v[0],v[2])),this.fl*.85)}b.ik('leg',S,T,1,hx);
      // flat shoe on the ground
      const t2=b.P[ix['toe'+S]][1]-.028*b.size;b.W[f]=fw;b.leg(S);const t3=b.P[ix['toe'+S]][1]-.028*b.size;if(t3<0){const ax=nrm([hx[0],0,hx[2]]);const l=.17*b.size;b.W[f]=qmul(qax(ax,-Math.asin(cl(-t3/l,0,.9))),b.W[f]);b.leg(S)}
      b.W[ix['toe'+S]]=b.W[f]}}
  headTo(T,w,dt){const b=this.b,ix=R.ix,h=ix.head,n=ix.neck,d=nrm(sub(T,add(b.P[h],[0,.1,0]))),f=qrot(qax([0,1,0],this.yaw),[0,0,1]);let yaw=angD(Math.atan2(f[0],f[2]),Math.atan2(d[0],d[2])),pit=-Math.asin(cl(d[1],-1,1));yaw=cl(yaw,-1.25,1.25);pit=cl(pit,-.8,.75);this.look[0]=mix(this.look[0],yaw,damp(7,dt));this.look[1]=mix(this.look[1],pit,damp(7,dt));
    const q=qmul(qax([0,1,0],this.yaw+this.look[0]),qax([1,0,0],this.look[1]));const nq=qslerp(b.W[n],q,w*.45);const rel=sub(b.P[h],b.P[n]);b.P[h]=add(b.P[n],qrot(qmul(nq,qinv(b.W[n])),rel));b.W[n]=nq;b.W[h]=qslerp(b.W[h],q,w)}
  local(v){return add([this.x,0,this.z],qrot(qax([0,1,0],this.yaw),v))}
  dir(v){return qrot(qax([0,1,0],this.yaw),v)}
  arms(s,dt){const b=this.b,ix=R.ix;for(const S of'LR'){const t=s.hands&&s.hands[S];const k=damp(t?(t.k||13):10,dt);this.ik[S]=mix(this.ik[S],t?(t.w??1):0,this.snap?1:k);if(t){const o=this.iT[S];this.iT[S]=o&&!this.snap?{p:lerp3(o.p,t.p,damp(t.f||22,dt)),pole:t.pole,q:t.q?(o.q?qslerp(o.q,t.q,damp(18,dt)):t.q):null}:{p:t.p,pole:t.pole,q:t.q}}
      if(this.ik[S]>.01&&this.iT[S]){const g=this.iT[S],sg=S==='L'?1:-1;const pole=g.pole||this.dir([.35*sg,-.0,0].map((v,i)=>v+[0,-sg*0,0][i]));b.ik('arm',S,g.p,this.ik[S],this.elbow(S,g.p,g.pole),g.q)}}}
  // hinge axis that drops the elbow down and out
  elbow(S,T,out){const b=this.b,s=b.P[R.ix['ua'+S]],d=nrm(sub(T,s)),sg=S==='L'?1:-1;let e=out||add(this.dir([.55*sg,-.8,-.25]),[0,0,0]);e=mad(e,d,-dot(e,d));return nrm(cross(e,d).map(v=>v))}
  fingers(s,dt){const b=this.b,g=s.grip||{};for(const S of'LR'){const c=g[S];if(c==null)b.grip(S,this.sp>2?.62:.38,this.sp>2?.45:.25);else if(Array.isArray(c))b.grip(S,c[0],c[1],c[2]||0);else b.grip(S,c,c)}}
  // set positions before the snap
  // nobody copies the drawing: each man widens, leans and turns his feet his own way, the same way every down
  mine(o){const M=this.own_||(this.own_=new Map());let c=M.get(o);if(c)return c;const w=(this.shape&&this.shape.w)||{},q=(i,s)=>Math.sin((this.seed*97+i*13.7)*7.1)*s;c={...o,feet:{},hands:o.hands&&{}};c.h=o.h+q(1,.025);c.p=o.p+q(2,.07);c.hz=(o.hz||0)+q(3,.02);c.hp=(o.hp??-.05)+q(9,.08);const wd=1+cl(w.belly||0,0,1.2)*.12+q(4,.06);
    for(const s of'LR'){const f=o.feet[s];c.feet[s]=[f[0]*wd,f[1]+q(s==='L'?5:6,.05),f[2]||0,(f[3]??.32)+q(s==='L'?7:8,.12)];const h=o.hands&&o.hands[s];if(h)c.hands[s]=h[3]==='k'?[h[0]*wd,...h.slice(1)]:h[3]==='n'?[h[0],h[1]+q(s==='L'?10:11,.02),...h.slice(2)]:h}M.set(o,c);return c}
  stance(o,dt,k=1){o=this.mine(o);const b=this.b,ix=R.ix;const was={};for(const S of'LR'){was['f'+S]=b.P[ix['foot'+S]].slice();was['fq'+S]=b.W[ix['foot'+S]];was['h'+S]=b.P[ix['hand'+S]].slice()}const z=b.size;const br=Math.sin(this.t*1.7+this.seed*9)*.006;const hips=this.local([0,(o.h+br)*z,o.hz||0]);if(!o.hands||!['L','R'].some(S=>o.hands[S]&&o.hands[S][3]==='g'))this.stP=0;const q0=qmul(qax([0,1,0],this.yaw),qax([1,0,0],(o.p+(this.stP||0)*.8)*.72));b.P[0]=lerp3(b.P[0],hips,k);b.W[0]=qslerp(b.W[0],q0,k);
    const px=o.p+(this.stP||0),chain=['spine1','spine2','chest','neck','head'],pit=[px*.9,px,px*1.04,o.p*.35,o.hp??-.05];chain.forEach((n,i)=>{const j=ix[n],p=R.par[j];b.W[j]=qslerp(b.W[j],qmul(qax([0,1,0],this.yaw+(i>2?noise(this.t*.35,this.seed)*.12:0)),qax([1,0,0],pit[i])),k);b.P[j]=mad(b.P[p],qrot(b.W[p],sub(b.J[j],b.J[p])),z)});
    for(const S of'LR'){const sg=S==='L'?1:-1;for(const n of['clav','ua','fa','hand']){const j=ix[n+S],p=R.par[j];if(n==='clav')b.W[j]=qslerp(b.W[j],b.W[ix.chest],k);b.P[j]=mad(b.P[p],qrot(b.W[p],sub(b.J[j],b.J[p])),z)}for(const n of['thigh']){const j=ix[n+S];b.P[j]=mad(b.P[0],qrot(b.W[0],sub(b.J[j],b.J[0])),z)}
      const f=o.feet[S],T=this.local([f[0],0,f[1]]);T[1]=(.080+(f[2]||0))*z;if(k<1)for(let i=0;i<3;i++)T[i]=mix(was['f'+S][i],T[i],k);const kn=this.dir([Math.cos(.35)*1,0,-sg*.0-(sg*(o.kn??.28))]);b.ik('leg',S,T,1,kn);const foot=qmul(qax([0,1,0],this.yaw+sg*(f[3]??.18)),qax([1,0,0],(f[2]||0)*4.6));b.W[ix['foot'+S]]=qslerp(was['fq'+S],foot,k);b.W[ix['toe'+S]]=qmul(qax([0,1,0],this.yaw+sg*.18),[0,0,0,1]);b.leg(S);
      const h=o.hands&&o.hands[S];if(h){let tg;if(h[3]==='n'){ // hand cups this man's own kneecap (or sits up his thigh by h[1]), so it fits any leg
        const kn_=b.P[ix['shin'+S]],hp_=b.P[ix['thigh'+S]],th=sub(hp_,kn_),l=Math.hypot(...th),u=th.map(v=>v/l),fw=this.dir([h[0]*sg,1.0,.55]),dt_=fw[0]*u[0]+fw[1]*u[1]+fw[2]*u[2],up=fw.map((v,i)=>v-u[i]*dt_),ul=Math.hypot(...up),fat=((this.shape&&this.shape.size&&this.shape.size.thigh)||25)/25;tg=kn_.map((v,i)=>v+u[i]*(h[1])*z+up[i]/ul*(h[2])*z*(.55+.45*fat))}else tg=this.local([h[0]*z,h[1]*z,h[2]*z]);
      const T2=k<1?lerp3(was['h'+S],tg,k):tg;let hq=null;if(h[3]==='n'){const sh=sub(b.P[ix['foot'+S]],b.P[ix['shin'+S]]),sl=Math.hypot(...sh),d0=this.dir([-.12*sg,0,h[5]??.55]);hq=b.handQ(S,sh.map((v,i)=>v/sl*.8+d0[i]),this.dir([-.05*sg,-.75,-.65]))}else if(h[3]==='g'){hq=b.handQ(S,this.dir([0,-.9,.45]),this.dir([0,-.4,-.9]))}else if(h[3]==='k')hq=b.handQ(S,this.dir([-.35*sg,-.75,.45]),this.dir([-.1*sg,-.5,-.75]));b.ik('arm',S,T2,1,this.elbow(S,T2,this.dir(h[4]||[.9*sg,-.2,-.2])),hq);if(h[3]==='g'&&k>=1){const er=b.P[ix['hand'+S]][1]-T2[1];this.stP=cl((this.stP||0)+er*1.6,-.1,.55)}}}
    this.plant.L=this.plant.R=null}
}
// every pre-snap set position, in metres: hip height, torso pitch, feet [x,z,heel lift,toe out], hands
export const ST={ // measured off game photographs: hip height, back angle (0 is upright), feet, hands
  ol2:{h:.715,hz:-.26,p:.88,hp:-.06,feet:{L:[.37,.12],R:[-.39,-.10,.02]},hands:{L:[.25,.17,.115,'n'],R:[.25,.15,.115,'n']}},
  ol3:{h:.735,hz:-.28,p:1.24,hp:-.30,feet:{L:[.30,.08],R:[-.33,-.22,.07]},hands:{L:[.0,.20,.12,'n'],R:[-.12,.125,.50,'g']}},
  dl3:{h:.76,hz:-.18,p:1.36,hp:-.45,feet:{L:[.22,.02],R:[-.25,-.46,.11]},hands:{L:[.0,.18,.12,'n'],R:[-.10,.10,.72,'g']}},
  c:{h:.70,hz:-.26,p:1.22,hp:-.25,feet:{L:[.33,-.02],R:[-.33,-.04]},hands:{L:[.0,.22,.12,'n'],R:[-.02,.16,.62,'g']}},
  wr:{h:.905,hz:.05,p:.40,hp:.02,feet:{L:[.10,.27],R:[-.11,-.30,.09]},kn:.05},
  rb:{h:.79,hz:-.27,p:.98,hp:-.10,feet:{L:[.27,.05],R:[-.27,-.03]},hands:{L:[.30,.045,.10,'n'],R:[.30,.045,.10,'n']}},
  db:{h:.81,hz:-.16,p:.78,hp:.0,feet:{L:[.22,.10],R:[-.22,-.12,.04]}},
  te:{h:.70,hz:-.26,p:1.20,hp:-.30,feet:{L:[.24,.10],R:[-.26,-.28,.08]},hands:{L:[.0,.20,.12,'n'],R:[-.10,.10,.58,'g']}}};
export {RI,Rag};
