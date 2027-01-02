import {R,Body,newPose,sample,blend,copyPose,setQ,getQ,maskOf} from './rig.js';import {Rag,RI} from './ragdoll.js';
import {Gait} from '../motion/gait.js';import {defaults,traits} from '../motion/settings.js';
import {PI,YD,cl,mix,sm,damp,angD,sub,add,mul,mad,dot,cross,len,nrm,lerp3,qmul,qinv,qax,qrot,qslerp,frame,qeuler,qft} from './m.js';
let UP,LO,ARMS,ALL,ARML,ARMR;let A_,B_,C_;
export function actorInit(){A_=newPose();B_=newPose();C_=newPose();const arm=b=>/^(clav|ua|fa|hand)/.test(b),leg=b=>/^(thigh|shin|foot|toe)/.test(b);UP=maskOf(b=>!leg(b)&&b!=='hips');LO=maskOf(b=>leg(b)||b==='hips');ARMS=maskOf(arm);ARML=maskOf(b=>arm(b)&&b.endsWith('L'));ARMR=maskOf(b=>arm(b)&&b.endsWith('R'));ALL=maskOf(()=>true)}
export const BUILD={QB:[1,1.0],RB:[2,.965],WR1:[0,1.01],WR2:[0,1.02],WR3:[0,.985],TE:[2,1.05],LT:[3,1.035],LG:[3,1.01],C:[3,.995],RG:[3,1.01],RT:[3,1.03],DE1:[2,1.055],DE2:[2,1.05],DT1:[3,1.0],DT2:[3,.99],LB1:[2,1.0],LB2:[2,1.01],LB3:[2,.995],CB1:[0,.98],CB2:[0,.97],S1:[1,.985],S2:[1,.99]};
const SP=[['walk',1.52,1.70],['jog',3.45,2.76],['run',4.32,3.17],['sprint',8.38,3.14]];
const noise=(t,s)=>Math.sin(t*1.3+s*17)*.5+Math.sin(t*2.9+s*31)*.3+Math.sin(t*5.7+s*7)*.2;
// How sharp the running looks on top of Astra's defaults: shorter quicker steps, harder arm drive, quicker changes of gear
export const SNAP={...defaults,stride:.82,runDrive:1.04,transition:.095};
// full sprint form at each man's own top speed, not at one number for everybody. v: his top speed in metres a second
export const topOf=v=>Math.max(5.4,(v||7.6)*.90);
export class Actor{
  constructor(role,row,seed,shape){this.role=role;this.row=row;this.seed=seed;this.shape=shape||null;this.b=new Body(1,shape?shape.size:1,shape&&shape.sk);this.k=1;this.ph=seed*32;this.t=seed*40;this.P=newPose();this.prev=newPose();this.xf=0;this.x=this.z=0;this.vx=this.vz=0;this.yaw=0;this.sp=0;this.lean=[0,0];this.hipY=0;this.act=null;this.rag=null;this.plant={L:null,R:null};this.w={};this.ik={L:0,R:0};this.iT={L:null,R:null};this.look=[0,0];this.state='';this.gt=0;this.stW=0;this.hx=0;this.dead=false}
  reset(x,z,yaw){this.x=x;this.z=z;this.vx=this.vz=0;this.yaw=yaw;this.rag=null;this.re=null;this.act=null;this.getup=null;this.snap=true;this.plant.L=this.plant.R=null;this.ik.L=this.ik.R=0;this.w={};this.lean=[0,0];this.stW=0;this.lnW=0;this.ln=null;this.xf=0;this.gone=0;this.gw=0}
  play(name,o={}){this.act={name,f:o.from||0,to:o.to??R.M[name].n-1,sp:o.sp||1,w:0,in:o.in??12,out:o.out??8,mask:o.mask,root:o.root??true,hold:o.hold,yaw:o.yaw||0,k:o.k}}
  // smooth hand-off from whatever pose was showing
  fade(t){copyPose(this.prev,this.P);this.xf=t;this.xfT=t}
  startRag(vel,vf){this.re=null;this.b.finish(1);this.rag=new Rag(this.b,vel,vf);this.act=null;this.getup=null;return this.rag}
  unrag(){const b=this.b,q=qax([0,1,0],0),h=b.W[0];const up=qrot(h,[0,1,0]),f=qrot(h,[0,0,1]);const flat=up[1]<.5;this.face=f[1]<0?'F':'B';const d=flat?(this.face==='F'?up:mul(up,-1)):f;this.yaw=Math.atan2(d[0],d[2]);const Y=qinv(qax([0,1,0],this.yaw));const rt=this.b.lg/R.leg[1]*b.size;setQ(this.P,0,qmul(Y,h));for(let c=1;c<R.NC;c++)setQ(this.P,c,qmul(qinv(b.W[R.cb[R.cp[c]]]),b.W[R.cb[c]]));this.P.r=[0,b.P[0][1]/rt,0];this.x=b.P[0][0];this.z=b.P[0][2];this.rag=null;this.vx=this.vz=0;this.plant.L=this.plant.R=null;this.fade(.7);this.lean=[0,0]}
  loco(P,dt,sp,back,crouch){const S=SP;if(back){sample(P,'back',-0+this.ph);const c=cl((sp-1)/3,0,1);if(c>0){sample(B_,'jog',32-this.ph);blend(P,B_,c*.6,LO)}return}
    let i=0;while(i<2&&sp>S[i+1][1])i++;const[a,va]=S[i],[b,vb]=S[i+1],k=cl((sp-va)/(vb-va),0,1);sample(P,a,this.ph);if(k>0){sample(B_,b,this.ph);blend(P,B_,k)}}
  stride(sp){let i=0;while(i<2&&sp>SP[i+1][1])i++;return mix(SP[i][2],SP[i+1][2],cl((sp-SP[i][1])/(SP[i+1][1]-SP[i][1]),0,1))*(sp<1.5?mix(.5,1,sp/1.5):1)*this.b.size}
  // s: what the game wants from this man this frame
  update(dt,s){this.t+=dt;this.dt=dt;const b=this.b,P=this.P,ph0=this.ph;if(Math.hypot(s.x-this.x,s.z-this.z)>2.2)this.gw=0;
    const dx=s.x-this.x,dz=s.z-this.z,jump=Math.hypot(dx,dz)>2.2;if(jump){this.vx=this.vz=0;this.plant.L=this.plant.R=null}else if(dt>1e-5){const k=damp(22,dt),ox=this.vx,oz=this.vz;this.vx+=(dx/dt-this.vx)*k;this.vz+=(dz/dt-this.vz)*k;const ax=(this.vx-ox)/dt,az=(this.vz-oz)/dt;this.ax=mix(this.ax||0,ax,damp(15,dt));this.az=mix(this.az||0,az,damp(15,dt))}
    this.x=s.x;this.z=s.z;const sp=this.sp=Math.hypot(this.vx,this.vz);
    if(this.rag){this.rag.step(dt,s.rags||[]);this.fingers(s,dt);b.finish(dt);return}
    if(s.yaw!=null){const d=angD(this.yaw,s.yaw);this.yaw+=this.snap?d:d*damp(s.yk||(sp>2.4&&!s.line?15:9),dt)}
    // direction of travel against direction faced
    const mv=sp>.35?Math.atan2(this.vx,this.vz):this.yaw,rel=angD(this.yaw,mv),ar=Math.abs(rel);this.bkT=(this.bkT||0)+dt;if(sp>.5&&this.bkT>.22){const was=!!this.bk,now=was?ar>1.55:ar>2.15;if(now!==was){this.bk=now;this.bkT=0}}const back=!!this.bk;this.bw=mix(this.bw??(back?1:0),back?1:0,damp(9,dt));let hy=sp>.35?(this.bw>.5?angD(PI,rel):rel):0;hy=cl(hy,-1.25,1.25)*cl(sp/1.2,0,1);this.hy=mix(this.hy||0,hy,damp(10,dt));
    this.ph+=(s.marchSp?dt*s.marchSp*32:0)+sp*dt/this.stride(sp)*32;
    // ---- base layer
    const mw=cl((sp-.25)/.7,0,1);this.mw=mix(this.mw??mw,mw,damp(12,dt));
    const id=s.base||'idle';if(this.bid!==id){this.bold=this.bid;this.bid=id;this.bx=this.bold&&!this.snap?1:0}sample(P,id,this.t*R.M[id].fps*(s.idleSp||1)+this.seed*60);if(this.bx>.01){this.bx=Math.max(0,this.bx-dt*3);const o=this.bold;sample(C_,o,this.t*R.M[o].fps+this.seed*60);blend(P,C_,sm(0,1,this.bx))}P.r[0]*=.3;P.r[2]*=.3;
    if(this.mw>.01){this.loco(A_,dt,Math.max(sp,.6),0);if(this.bw>.01){this.loco(C_,dt,Math.max(sp,.6),1);blend(A_,C_,this.bw)}blend(P,A_,this.mw)}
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
    this.feet(dt,s,sp);this.stride_(dt,s,sp,ph0);
    if(s.stance){this.stO=s.stance;this.stW=1;if(this.snap)for(let i=0;i<8;i++)this.stance(s.stance,dt);this.stance(s.stance,dt)}else if(this.stW>.01&&this.stO){this.stW-=dt*4.2;this.ease(()=>this.stance(this.stO,dt,1,1),sm(0,1,Math.max(0,this.stW)))}
    if(s.line){if(!(this.lnW>.02))this.ln=null;this.lnO=s.line;this.lnW=Math.min(1,(this.lnW||0)+dt*(s.line.in||8));this.ease(()=>this.line(s.line,dt),sm(0,1,this.lnW))}else if(this.lnW>.01&&this.lnO){this.lnW-=dt*5.5;if(this.lnW>0)this.ease(()=>this.line(this.lnO,dt),sm(0,1,this.lnW))}
    if(s.head)this.headTo(s.head,s.headW??.8,dt);
    this.arms(s,dt);this.fingers(s,dt);b.finish(this.snap?9:dt);this.snap=false}
  // anybody running in the open runs on Astra's stride. Stances, line play, tackles and one-off recordings keep their own
  stride_(dt,s,sp,ph0){const busy=s.gait===false||Actor.OLD||this.act&&this.act.w>.05||s.stance||this.stW>.01||s.line||this.lnW>.01||s.air||(s.set||0)>.1||(this.low||0)>.075||Math.abs(this.pt||0)>.2||this.xf>0;
    const go=!busy&&sp>(this.gw>0?1.7:2.4);if(s.gait===false)this.gw=0;else this.gw=cl((this.gw||0)+(go?dt/.24:-dt/.20),0,1);if(!(this.gw>0)){this.gOn=false;return}
    const b=this.b,c=Object.assign({wt:215,ht:72,legL:0},this.c||{});if(!this.gait){this.gait=new Gait(b,c);this.gs=traits(c,SNAP,{ballcarrier:false,ready:true,brake:false,y:0,spin:0,air:0,impact:0,action:'',t:0,side:1,duel:null,tune:SNAP,turnRate:0})}
    const g=this.gait,G=this.gs;if(!this.gOn){g.reset();this.gOn=true;this.gy=this.yaw;G.turnRate=0}g.phase=((ph0/32)%1+1)%1;
    G.x=this.x;G.z=this.z;G.vx=this.vx;G.vz=this.vz;G.speed=sp;G.ax=cl(this.ax||0,-21,21);G.az=cl(this.az||0,-21,21);G.turnRate=mix(G.turnRate,cl(angD(this.gy,this.yaw)/Math.max(dt,.004),-6,6),damp(19,dt));this.gy=this.yaw;G.yaw=G.facing=G.heading=this.yaw;const sn=Math.sin(this.yaw),cs=Math.cos(this.yaw);G.forward=this.vx*sn+this.vz*cs;G.lateral=this.vx*cs-this.vz*sn;
    const w=sm(0,1,this.gw),P=w<.999?b.P.map(p=>p.slice()):null,W=P&&b.W.slice();G.top=topOf(this.top);g.update(G,SNAP,dt);if(P)for(const j of R.cb){b.P[j]=lerp3(P[j],b.P[j],w);b.W[j]=qslerp(W[j],b.W[j],w)}this.ph=g.phase*32}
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
  arms(s,dt){const b=this.b,ix=R.ix;for(const S of'LR'){const t=s.hands&&s.hands[S];const k=damp(t?(t.k||13):10,dt);if(t&&this.ik[S]<.05&&!this.snap)this.iT[S]={p:b.P[ix['hand'+S]].slice(),pole:null,q:null};if(!t&&this.iT[S]&&this.ik[S]>.01){const q=this.iT[S].p;this.iT[S].p=[q[0]+this.vx*dt,q[1],q[2]+this.vz*dt]}this.ik[S]=mix(this.ik[S],t?(t.w??1):0,this.snap?1:k);if(t){const o=this.iT[S];let np=t.p;const mx=t.mv?this.mx||0:this.vx*dt,mz=t.mv?this.mz||0:this.vz*dt;if(o&&!this.snap){np=lerp3(t.mv?[o.p[0]+mx,o.p[1],o.p[2]+mz]:o.p,t.p,damp(t.f||22,dt));const d=[np[0]-o.p[0]-mx,np[1]-o.p[1],np[2]-o.p[2]-mz],l=len(d),m=dt*(s.line?9.5:14);if(l>m){const c=m/l;np=[o.p[0]+mx+d[0]*c,o.p[1]+d[1]*c,o.p[2]+mz+d[2]*c]}}this.iT[S]=o&&!this.snap?{p:np,pole:t.pole,q:t.q?(o.q?qslerp(o.q,t.q,damp(18,dt)):t.q):null}:{p:t.p,pole:t.pole,q:t.q}}
      if(this.ik[S]>.01&&this.iT[S]){let g=this.iT[S];const sg=S==='L'?1:-1;{const sh=b.P[ix['ua'+S]],d=sub(g.p,sh),l=len(d),mn=.27*b.size;if(l<mn){const o=add(d,mul(this.dir([.10*sg,-.45,.9]),(mn-l)*1.6));g={...g,p:mad(sh,nrm(o),mn)}}}const pole=g.pole||this.dir([.35*sg,-.0,0].map((v,i)=>v+[0,-sg*0,0][i]));b.ik('arm',S,g.p,this.ik[S],this.elbow(S,g.p,g.pole),g.q)}const H=b.P[ix['hand'+S]];(this.hl||(this.hl={}))[S]=[H[0]-this.x,H[1],H[2]-this.z,b.W[ix['hand'+S]]]}}
  // hinge axis that drops the elbow down and out
  elbow(S,T,out){const b=this.b,s=b.P[R.ix['ua'+S]],d=nrm(sub(T,s)),sg=S==='L'?1:-1;let e=out||add(this.dir([.55*sg,-.8,-.25]),[0,0,0]);e=mad(e,d,-dot(e,d));const E=this.el||(this.el={}),o=E[S],lw=len(e),n=lw>.12||!o?nrm(cross(e,d)):o;if(!o||this.snap||this.ik[S]<.08)return E[S]=n;let k=damp(14,this.dt||.016);const c=dot(o,n);if(c<-.2){const ax=nrm(d),sg=dot(cross(o,n),ax)<0?-1:1;return E[S]=nrm(qrot(qax(ax,sg*k*2),o))}return E[S]=nrm(lerp3(o,n,k))}
  fingers(s,dt){const b=this.b,g=s.grip||{};for(const S of'LR'){const c=g[S];if(c==null)b.grip(S,this.sp>2?.62:.38,this.sp>2?.45:.25);else if(Array.isArray(c))b.grip(S,c[0],c[1],c[2]||0);else b.grip(S,c,c)}}
  // slide the whole body between two poses, every joint together, so nothing snaps at either end
  ease(f,k){if(k>=.999)return f();const b=this.b,P=b.P.map(p=>p.slice()),W=b.W.map(q=>q.slice());f();for(let i=0;i<R.NC;i++){const j=R.cb[i];b.P[j]=lerp3(P[j],b.P[j],k);b.W[j]=qslerp(W[j],b.W[j],k)}}
  // a lineman at work: he sits low, his feet stay where they land, and he moves by picking them up one at a time.
  // o: h hip height, hz hips behind the ball of his feet, p back angle, lean side lean, w foot width, st stagger, post inside foot, cad seconds a step takes, chop keeps his feet busy
  line(o,dt,k=1){const b=this.b,ix=R.ix,z=b.size;let L=this.ln;const fw=this.dir([0,0,1]),lf=this.dir([1,0,0]);
    const was={};for(const S of'LR'){const h=b.P[ix['thigh'+S]],n=b.P[ix['shin'+S]],t=b.P[ix['foot'+S]];was['f'+S]=t.slice();was['fq'+S]=b.W[ix['foot'+S]];const c=cross(sub(n,h),sub(t,n));was['k'+S]=len(c)>.035?nrm(c):null}
    if(!L){ // start from exactly how he looks this instant
      const u=qrot(b.W[ix.spine2],[0,1,0]),pl=sub(b.P[0],[this.x,0,this.z]);L=this.ln={h:b.P[0][1]/z,p:Math.atan2(dot(u,fw),u[1]),lean:Math.atan2(dot(u,lf),u[1]),hz:dot(pl,fw)/z,sw:0,w:o.w,last:'',idle:0,F:{}};for(const S of'LR'){const p=b.P[ix['foot'+S]],q=qrot(b.W[ix['foot'+S]],[0,0,1]);L.F[S]={x:p[0],z:p[2],y:Math.max(0,p[1]-.08*z),yw:this.yaw+(q[1]<-.75?0:cl(angD(this.yaw,Math.atan2(q[0],q[2])),-.6,.6)),t:-1};const H=this.hl&&this.hl[S];this.iT[S]={p:H?[H[0]+this.x,H[1],H[2]+this.z]:b.P[ix['hand'+S]].slice(),pole:null,q:H?H[3]:b.W[ix['hand'+S]]};this.ik[S]=1}}
    const g=damp(o.k||9,dt);for(const n of['h','p','lean','hz'])L[n]=mix(L[n],o[n]||0,g);L.w=mix(L.w,o.w,damp(5,dt));
    // ---- feet
    const T=(o.cad||.19)*cl(1.12-this.sp*.06,.78,1.12),vx=this.vx,vz=this.vz,sp=this.sp,post=o.post||'L';L.ps=mix(L.ps??(post==='L'?1:-1),post==='L'?1:-1,damp(5,dt));L.st=mix(L.st??(o.st||0),o.st||0,damp(6,dt));L.fb=mix(L.fb??0,o.fb||0,damp(6,dt));const base=S=>{const sg=S==='L'?1:-1,a=L.w*.5*sg,c=L.ps*sg*L.st*.5+L.fb;return[this.x+lf[0]*a+fw[0]*c,this.z+lf[2]*a+fw[2]*c]};
    let sw=null;for(const S of'LR')if(L.F[S].t>=0)sw=S;const free=!sw||L.F[sw].t/T>(sp>2?.8:.97);L.idle+=dt;
    if(free){let bs=null,be=0;for(const S of'LR'){if(S===sw)continue;const f=L.F[S],n=base(S);const ex=n[0]-f.x,ez=n[1]-f.z;let e=Math.hypot(ex,ez);const sg=S==='L'?1:-1,ld=(vx*lf[0]+vz*lf[2])*sg+(vx*fw[0]+vz*fw[2])*(S===post?1:-1)*.6;if(sp>.5&&ld>0&&L.last!==S)e+=.05;if(S===L.last)e-=.03;if(e>be){be=e;bs=S}}
      const th=o.chop?.055:.095;if(bs&&(be>th||o.chop&&L.idle>o.chop)){const f=L.F[bs];f.t=0;f.y0=f.y;f.x0=f.x;f.z0=f.z;f.w0=f.yw;f.jx=(Math.sin(this.t*91+this.seed*50))*.022;f.jz=(Math.sin(this.t*57+this.seed*90))*.022;f.hi=(o.chop?.028:.036)+Math.min(.05,sp*.014);L.last=bs;L.idle=0;this.step=bs}}
    for(const S of'LR'){const f=L.F[S],sg=S==='L'?1:-1;if(f.t>=0){f.t+=dt;const u=cl(f.t/T,0,1),e=u*u*(3-2*u),n=base(S),la=Math.max(0,T-f.t)+T*.42;const tx=n[0]+vx*la+f.jx,tz=n[1]+vz*la+f.jz;f.x=mix(f.x0,tx,e);f.z=mix(f.z0,tz,e);f.y=Math.max(Math.sin(PI*Math.pow(u,.8))*f.hi,(f.y0||0)*(1-e));const ty=this.yaw+sg*(o.toe??.30);f.yw=f.w0+angD(f.w0,ty)*e;if(u>=1){f.t=-1;f.y=0}}}
    // ---- hips ride over the feet, dropping and shifting onto whichever one is down
    const load=sw?(sw==='L'?-1:1):0;for(const S of'LR'){const f=L.F[S];if(f.t<0&&f.y>0)f.y=Math.max(0,f.y-dt*.9)}L.sw=mix(L.sw,load,damp(9,dt));const mx=(L.F.L.x+L.F.R.x)/2,mz=(L.F.L.z+L.F.R.z)/2,lx=(mx-this.x)*.35,lz=(mz-this.z)*.35;const br=Math.sin(this.t*1.9+this.seed*9)*.005;
    const H=[this.x+fw[0]*L.hz*z+lf[0]*L.sw*.030+lx,(L.h+br-Math.abs(L.sw)*.010)*z,this.z+fw[2]*L.hz*z+lf[2]*L.sw*.030+lz];
    const Y=qax([0,1,0],this.yaw+(o.hip||0)),Y2=qax([0,1,0],this.yaw+(o.tw||0)),rl=qax([0,0,1],-L.lean),q0=qmul(Y,qmul(qslerp([0,0,0,1],rl,.45),qax([1,0,0],L.p*.70+.06)));
    b.P[0]=k<1?lerp3(b.P[0],H,k):H;b.W[0]=qslerp(b.W[0],q0,k);
    const pit=[L.p*.92,L.p*1.04,L.p*(o.chest??.92),L.p*.45,o.hp??-.05];['spine1','spine2','chest','neck','head'].forEach((n,i)=>{const j=ix[n],p=R.par[j],m=i<3?[.6,.85,1][i]:.6;b.W[j]=qslerp(b.W[j],qmul(i?Y2:qslerp(Y,Y2,.5),qmul(qslerp([0,0,0,1],rl,m),qax([1,0,0],pit[i]))),k);b.P[j]=mad(b.P[p],qrot(b.W[p],sub(b.J[j],b.J[p])),z)});
    for(const S of'LR'){const sg=S==='L'?1:-1;for(const n of['clav','ua','fa','hand']){const j=ix[n+S],p=R.par[j];if(n==='clav')b.W[j]=qslerp(b.W[j],b.W[ix.chest],k);b.P[j]=mad(b.P[p],qrot(b.W[p],sub(b.J[j],b.J[p])),z)}{const j=ix['thigh'+S];b.P[j]=mad(b.P[0],qrot(b.W[0],sub(b.J[j],b.J[0])),z)}
      const f=L.F[S],an=.080*z;let T_=[f.x,an+f.y,f.z];
      // a man bent this low lifts his heel before his hips can leave his foot behind
      const hj=b.P[ix['thigh'+S]],rch=b.lg*z*.985,d=sub(T_,hj),l=len(d);let heel=f.t>=0?f.y*2.6:0;if(l>rch){const flat=Math.hypot(d[0],d[2]),up=Math.min(.10,l-rch);T_[1]+=up;heel+=up*3.2;if(l>rch+.13){const kx=Math.min((l-rch-.13),dt*(4+sp))/Math.max(flat,.01);T_[0]-=d[0]*kx;T_[2]-=d[2]*kx;f.x-=d[0]*kx;f.z-=d[2]*kx}}
      if(k<1)T_=lerp3(was['f'+S],T_,k);let kn=[Math.cos(f.yw)*1,0,-Math.sin(f.yw)];{const w0=was['k'+S],o_=w0||f.k0||kn,pr=f.kn||o_;f.k0=o_;f.kn=nrm(lerp3(pr,kn,damp(11,dt)));kn=k<1?nrm(lerp3(o_,f.kn,k)):f.kn}b.ik('leg',S,T_,1,kn);const foot=qmul(qax([0,1,0],f.yw),qax([1,0,0],heel));b.W[ix['foot'+S]]=qslerp(was['fq'+S],foot,k);b.W[ix['toe'+S]]=qmul(qax([0,1,0],f.yw),[0,0,0,1]);b.leg(S)}
    this.plant.L=this.plant.R=null}
  // set positions before the snap
  // nobody copies the drawing: each man widens, leans and turns his feet his own way, the same way every down
  mine(o){const M=this.own_||(this.own_=new Map());let c=M.get(o);if(c)return c;const w=(this.shape&&this.shape.w)||{},q=(i,s)=>Math.sin((this.seed*97+i*13.7)*7.1)*s;c={...o,feet:{},hands:o.hands&&{}};c.h=o.h+q(1,.025);c.p=o.p+q(2,.07);c.hz=(o.hz||0)+q(3,.02);c.hp=(o.hp??-.05)+q(9,.08);const wd=1+cl(w.belly||0,0,1.2)*.12+q(4,.06);
    for(const s of'LR'){const f=o.feet[s];c.feet[s]=[f[0]*wd,f[1]+q(s==='L'?5:6,.05),f[2]||0,(f[3]??.32)+q(s==='L'?7:8,.12)];const h=o.hands&&o.hands[s];if(h)c.hands[s]=h[3]==='k'?[h[0]*wd,...h.slice(1)]:h[3]==='n'?[h[0],h[1]+q(s==='L'?10:11,.02),...h.slice(2)]:h}M.set(o,c);return c}
  stance(o,dt,k=1,out=0){o=this.mine(o);const b=this.b,ix=R.ix;const was={};for(const S of'LR'){was['f'+S]=b.P[ix['foot'+S]].slice();was['fq'+S]=b.W[ix['foot'+S]];was['h'+S]=b.P[ix['hand'+S]].slice()}const z=b.size;const br=Math.sin(this.t*1.7+this.seed*9)*.006;const hips=this.local([0,(o.h+br)*z,o.hz||0]);if(!o.hands||!['L','R'].some(S=>o.hands[S]&&o.hands[S][3]==='g'))this.stP=0;const q0=qmul(qax([0,1,0],this.yaw),qax([1,0,0],(o.p+(this.stP||0)*.8)*.72));b.P[0]=lerp3(b.P[0],hips,k);b.W[0]=qslerp(b.W[0],q0,k);
    const px=o.p+(this.stP||0),chain=['spine1','spine2','chest','neck','head'],pit=[px*.9,px,px*1.04,o.p*.35,o.hp??-.05];chain.forEach((n,i)=>{const j=ix[n],p=R.par[j];b.W[j]=qslerp(b.W[j],qmul(qax([0,1,0],this.yaw+(i>2?noise(this.t*.35,this.seed)*.12:0)),qax([1,0,0],pit[i])),k);b.P[j]=mad(b.P[p],qrot(b.W[p],sub(b.J[j],b.J[p])),z)});
    for(const S of'LR'){const sg=S==='L'?1:-1;for(const n of['clav','ua','fa','hand']){const j=ix[n+S],p=R.par[j];if(n==='clav')b.W[j]=qslerp(b.W[j],b.W[ix.chest],k);b.P[j]=mad(b.P[p],qrot(b.W[p],sub(b.J[j],b.J[p])),z)}for(const n of['thigh']){const j=ix[n+S];b.P[j]=mad(b.P[0],qrot(b.W[0],sub(b.J[j],b.J[0])),z)}
      const f=o.feet[S],T=this.local([f[0],0,f[1]]);T[1]=(.080+(f[2]||0))*z;if(k<1)for(let i=0;i<3;i++)T[i]=mix(was['f'+S][i],T[i],k);const kn=this.dir([Math.cos(.35)*1,0,-sg*.0-(sg*(o.kn??.28))]);b.ik('leg',S,T,1,kn);const foot=qmul(qax([0,1,0],this.yaw+sg*(f[3]??.18)),qax([1,0,0],(f[2]||0)*4.6));b.W[ix['foot'+S]]=qslerp(was['fq'+S],foot,k);b.W[ix['toe'+S]]=qmul(qax([0,1,0],this.yaw+sg*.18),[0,0,0,1]);b.leg(S);
      const h=o.hands&&o.hands[S];if(h){let tg;if(h[3]==='n'){ // hand cups this man's own kneecap (or sits up his thigh by h[1]), so it fits any leg
        const kn_=b.P[ix['shin'+S]],hp_=b.P[ix['thigh'+S]],th=sub(hp_,kn_),l=Math.hypot(...th),u=th.map(v=>v/l),fw=this.dir([h[0]*sg,1.0,.55]),dt_=fw[0]*u[0]+fw[1]*u[1]+fw[2]*u[2],up=fw.map((v,i)=>v-u[i]*dt_),ul=Math.hypot(...up),fat=((this.shape&&this.shape.size&&this.shape.size.thigh)||25)/25;tg=kn_.map((v,i)=>v+u[i]*(h[1])*z+up[i]/ul*(h[2])*z*(.55+.45*fat))}else tg=this.local([h[0]*z,h[1]*z,h[2]*z]);
      const T2=k<1?lerp3(was['h'+S],tg,k):tg;let hq=null;if(h[3]==='n'){const sh=sub(b.P[ix['foot'+S]],b.P[ix['shin'+S]]),sl=Math.hypot(...sh),d0=this.dir([-.12*sg,0,h[5]??.55]);hq=b.handQ(S,sh.map((v,i)=>v/sl*.8+d0[i]),this.dir([-.05*sg,-.75,-.65]))}else if(h[3]==='g'){hq=b.handQ(S,this.dir([0,-.9,.45]),this.dir([0,-.4,-.9]))}else if(h[3]==='k')hq=b.handQ(S,this.dir([-.35*sg,-.75,.45]),this.dir([-.1*sg,-.5,-.75]));b.ik('arm',S,T2,1,this.elbow(S,T2,this.dir(h[4]||[.9*sg,-.2,-.2])),hq);if(h[3]==='g'&&!out){const er=b.P[ix['hand'+S]][1]-T2[1];this.stP=cl((this.stP||0)+er*1.6,-.1,.55)}}}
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
