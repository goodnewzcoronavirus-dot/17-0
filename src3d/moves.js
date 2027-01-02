// The ball carrier's moves: Astra's Ballcarrier pack (motion/) driven by the live game.
// The play engine still decides where everybody is, when a move starts and who wins it. This only decides how it looks:
// the feet, hips and shoulders of the runner, the arm and the ball you see in front of you, and how the beaten man goes down.
import * as T from 'three';
import {R,newPose} from './rig.js';
import {PI,YD,cl,mix,sm,damp,angD,sub,add,mul,mad,qrot,qmul,qslerp,lerp3,nrm} from './m.js';
import {onBall,wristFrom,wrap} from './hands.js';
import {Gait} from '../motion/gait.js';
import {Carry} from '../motion/carry.js';
import {duelPose} from '../motion/duelPose.js';
import {targetChest} from '../motion/duel.js';
import {reactionPose} from '../motion/reaction.js';
import {traits,smooth} from '../motion/settings.js';
import {SNAP,topOf} from './actor.js';

const V=T.Vector3,M4=T.Matrix4,Q=T.Quaternion,FN=['thumb','index','middle','ring','pinky'];
// seconds each move takes to watch. The engine's own windows (MV in game.js) are shorter and are not touched; the rest is the recovery step
const LONG={juke:.58,spin:.60,stiff:.62,hurdle:.66};
// seconds a beaten man takes to go down
const FALL={juke:.66,spin:.76,stiff:.70};
const HELD=.50; // how far into a stiff arm your hand comes off him
const wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
const joints=()=>R.cb;
const keep=(b,x,z)=>({x,z,P:b.P.map(p=>p.slice()),W:b.W.map(q=>q.slice())});
// slide every joint from a remembered pose into the one he is in now, carrying the memory along with him
function ease(b,o,k,x,z){if(k>=.999)return;const dx=x-o.x,dz=z-o.z;for(const j of joints()){const p=o.P[j];b.P[j]=lerp3([p[0]+dx,p[1],p[2]+dz],b.P[j],k);b.W[j]=qslerp(o.W[j],b.W[j],k)}}

// ---------- the close-up hands: where the wrist, elbow and fingers are, taken from the body that is really doing it
const basis=(d,n)=>{d=d.clone().normalize();const x=new V().crossVectors(d,n).normalize();return new M4().makeBasis(x,d,new V().crossVectors(x,d))};
const rest=(h,d)=>basis(d,new V(0,0,1)).transpose().multiply(new M4().makeTranslation(-h.J.wrist.x,-h.J.wrist.y,-h.J.wrist.z));
function grips(h){const{J,sg,S}=h,o={h,S,sg,i:R.ix['hand'+S],el:R.ix['fa'+S],bind:rest(h,J.middle1.clone().sub(J.wrist)),G:Object.fromEntries(FN.map(f=>[f,[0,0,0,0,0]])),W:new M4(),e:[0,0,0],up:0};
  o.hold=wristFrom(h,onBall(h,.083,-sg*1.68,PI/2-sg*.16,{tilt:-.33,pad:.021}));o.closed=wrap(h,o.hold,{index:[.10],ring:[-.06],pinky:[-.16]},{});
  o.guard=wristFrom(h,onBall(h,.004,-sg*1.36,PI/2-sg*.11,{tilt:-.28,pad:.021}));o.lock=wrap(h,o.guard,{index:[.055],ring:[-.04],pinky:[-.12]},{});return o}
function hand(o,b,s,c,ball){const{h,sg,S}=o,J=h.J,fr=qmul(b.W[o.i],R['handF'+S]),pos=new V(...b.P[o.i]),free=basis(new V(...qrot(fr,[1,0,0])),new V(...qrot(fr,[0,-1,0]))).multiply(o.bind),q=new Q().setFromRotationMatrix(free);
  const mine=sm(.035,.47,sg>0?c.exchange:1-c.exchange),press=s.action==='stiff'&&s.side===sg?sm(0,.18,s.t)*sm(.88,.62,s.t):0,both=sm(.345,.08,Math.abs(c.exchange-.5));
  if(mine){const seat=ball.clone().multiply(o.hold),g=new Q().setFromRotationMatrix(seat),at=J.wrist.clone().applyMatrix4(seat);if(both){const k=ball.clone().multiply(o.guard);at.lerp(J.wrist.clone().applyMatrix4(k),both);g.slerp(new Q().setFromRotationMatrix(k),both)}pos.lerp(at,mine);q.slerp(g,mine)}
  o.W.makeRotationFromQuaternion(q).setPosition(pos.clone().sub(J.wrist.clone().applyQuaternion(q)));o.e=b.P[o.el];o.up=1-.72*press;o.mine=mine;
  const pump=sm(.8,6,s.speed)*(.85+.15*Math.sin(s.clock*11));
  for(let n=0;n<5;n++){const f=FN[n],k=o.G[f],fl=.17+.28*pump+.04*n+.03*Math.sin(5*s.clock+.7*n),open=n?[fl*.75,fl*.82,fl*.35-.17,(2.3-n)*.064,0]:[.06,.13,.07,.28,0],br=n?[-.147,-.21,-.19,(2.4-n)*.16,0]:[-.15,.01,0,-.20,0];for(let i=0;i<5;i++)k[i]=mix(mix(open[i],br[i],press),mix(o.closed[f][i],o.lock[f][i],both),mine)}}

// ---------- the runner
export class Runner{
  constructor(a,p){this.a=a;this.w=0;this.on=0;this.id=0;this.act=null;this.c=Object.assign({wt:215,ht:70,legL:0,base:false},a.c||{});const r=k=>p&&p[k]||85;this.k={...SNAP,hurdleHeight:.92,speedRating:cl(r('spd'),60,97),agility:cl(r('agi'),60,97),power:cl(r('str'),60,97)};
    this.s=traits(this.c,this.k,{ballcarrier:true,ready:true,brake:false,x:0,y:0,z:0,vx:0,vz:0,ax:0,az:0,speed:0,forward:0,lateral:0,heading:0,yaw:0,facing:0,turnRate:0,clock:0,action:'',t:0,side:1,carrySide:-1,protect:false,reachTarget:null,travel:0,air:0,spin:0,impact:0,duel:null,tune:this.k});
    this.gait=new Gait(a.b,this.c);this.carry=new Carry();this.carry.fit(a.b,this.c,{tape:(a.shape&&a.shape.tape)||{chestW:13.5,chest:44,waist:36}})}
  // on: how much of the body everybody sees is this runner. w: how much of your own close-up hands is, which is only during a move
  get live(){return this.on>.003}
  off_(){this.w=this.on=0;this.act=null;this.last=null;this.sw=0;this.lt=''}
  // the same stride he was already in, so nothing jumps
  wake(){if(this.live)return;const a=this.a;this.gait.reset();this.gait.phase=((a.ph/32)%1+1)%1;this.carry.reset();this.s.turnRate=0;this.py=a.yaw;this.from=null;this.off=null;this.id++}
  start(m){const a=this.a,was=this.live&&this.last;
    // cutting a spin short with another move: finish the turn while the new one begins
    {const A=this.act;this.res=A&&A.type==='spin'&&was?wrapA(this.s.spin):0;this.rt=0}this.wake();if(was){this.from=this.last;this.fk=0;this.id++}
    const side=m.type==='stiff'?(a.tuck==='L'?-1:1):m.type==='hurdle'?(this.gait.phase<.5?-1:1):m.dir>0?-1:1; // +1 is to his left
    this.act={m,type:m.type,t:0,side,yaw:a.yaw,hit:0,D:LONG[m.type],W:.92+.25*Math.random(),plant:.165+.03*Math.sin(this.gait.phase*2*PI)}}
  // he got past a man: lock the hand on him if it was a stiff arm
  won(d,low){const A=this.act;if(!A||A.type!=='stiff')return;if(A.t>.34||A.t<.165){if(this.last){this.from=this.last;this.fk=0;this.id++}A.t=.175}A.hit=1;A.d=d;A.low=low}
  // where his feet really are this frame, for a man held at arm's length
  root(){const a=this.a,o=this.off||[0,0],sn=Math.sin(a.yaw),cs=Math.cos(a.yaw);return[a.x+o[0]*cs+o[1]*sn,a.z+o[1]*cs-o[0]*sn]}
  spinAngle(){return this.act||this.res?this.s.spin:0}
  // threat: the actor about to hit him. tuck: which arm has the ball now
  step(dt,threat,mv,near,run=true){const a=this.a,s=this.s,b=a.b,A=this.act,g=this.gait;
    if(A){const waiting=A.type==='stiff'&&!A.hit&&near<2.9&&mv;A.t+=dt/A.D;if(waiting)A.t=Math.min(A.t,.172);if(A.t>=1)this.act=null}
    const act=this.act,goal=a.tuck==='L'?1:-1,swap=this.live&&Math.abs((this.carry.exchange??(goal>0?1:0))-(goal>0?1:0))>.02;
    const want=act?(act.type==='stiff'||act.type==='spin'?sm(1,.80,act.t):sm(1,.76,act.t)):swap||this.sw>0?1:0;if(this.sw>0)this.sw-=dt;if(act)this.lt=act.type;else if(this.w<=.003)this.lt='';
    this.w=want>=this.w?Math.min(want,this.w+dt/(act?.10:.14)):Math.max(want,this.w-dt/.20);
    this.on=run||act?Math.min(1,this.on+dt/.20):Math.max(0,this.on-dt/.26);if(this.on<=0)this.w=0;
    if(!this.live){this.w=0;this.last=null;this.s.duel=null;this.s.action='';return false}
    s.top=topOf(a.top);s.clock+=dt;s.x=a.x;s.z=a.z;s.vx=a.vx;s.vz=a.vz;s.speed=a.sp;s.ax=cl(a.ax||0,-21,21);s.az=cl(a.az||0,-21,21);s.facing=s.heading=a.yaw;s.turnRate=mix(s.turnRate,cl(angD(this.py??a.yaw,a.yaw)/Math.max(dt,.004),-6,6),damp(19,dt));this.py=a.yaw;s.travel+=s.speed*dt;
    s.carrySide=goal;s.action=act?act.type:'';s.t=act?cl(act.t,0,1):0;s.side=act?act.side:s.side;s.y=s.air=s.spin=0;s.reachTarget=null;s.protect=!!act&&(act.type==='spin'||act.type==='hurdle')&&s.t<.84;
    if(s.action==='spin')s.spin=s.side*2*PI*smooth((s.t-.045)/.9);if(this.res){this.rt+=dt;const k=1-sm(0,.24,this.rt);s.spin+=this.res*k;if(k<=0)this.res=0}if(s.action==='hurdle'){s.air=cl((s.t-.105)/.73,0,1);s.y=4*s.air*(1-s.air)*.46*this.k.hurdleHeight}
    s.yaw=s.facing+s.spin;s.forward=s.vx*Math.sin(s.yaw)+s.vz*Math.cos(s.yaw);s.lateral=s.vx*Math.cos(s.yaw)-s.vz*Math.sin(s.yaw);
    const arm=act&&act.type==='stiff',foe=arm?(act.hit?act.d:near<3.2&&act.t<.5?threat:null):null;
    s.duel=act&&(!arm||foe)&&act.type!=='hurdle'?{engaged:true,move:act.type,side:s.side,plant:act.plant,width:act.W,angle:0,urgency:.45,duration:act.D,lateral:0,low:!!act.low,last:act.last,normal:act.nrm}:null;
    const out={P:b.P.map(p=>p.slice()),W:b.W.map(q=>q.slice())};
    // the two bodies carry their weight differently. Line the heads up once, so your eyes do not lurch when a move begins
    const sn=Math.sin(a.yaw),cs=Math.cos(a.yaw),hd=R.ix.head;if(!this.off){const ph=g.phase,ac=s.action;s.action='';g.update(s,this.k,1e-4);s.action=ac;const d=sub(out.P[hd],b.P[hd]);this.off=[cl(d[0]*cs-d[2]*sn,-.25,.25),cl(d[0]*sn+d[2]*cs,-.45,.45)];for(const j of joints()){b.P[j]=out.P[j].slice();b.W[j]=out.W[j].slice()}g.reset();g.phase=ph}
    s.x+=this.off[0]*cs+this.off[1]*sn;s.z+=this.off[1]*cs-this.off[0]*sn;
    g.update(s,this.k,dt);s.stridePhase=g.phase;
    if(s.duel){duelPose(b,s,g,dt);if(arm){targetChest(s,foe.b);const sh=b.P[R.ix[s.side>0?'uaL':'uaR']];s.reachTarget=s.reachTarget||sh;const d=sub(s.reachTarget,sh),l=Math.hypot(...d);if(!act.hit&&l>.60){s.reachTarget=add(sh,mul([d[0],d[1]*.5+.04*l,d[2]],.66/l));s.duel=null}else{act.last=s.duel.last;act.nrm=s.duel.normal}}}
    this.carry.update(s,this.k,dt);
    // what the hands do is read before the blend, so the grip on the ball is exact
    this.ball=new M4().compose(new V(...this.carry.position),new Q(...this.carry.rotation),new V(1,1,1));
    if(this.from){this.fk=Math.min(1,this.fk+dt/.11);ease(b,this.from,sm(0,1,this.fk),a.x,a.z);if(this.fk>=1)this.from=null}
    this.last=keep(b,a.x,a.z);
    const w=sm(0,1,Math.max(this.on,this.w));if(w<.999)for(const j of joints()){b.P[j]=lerp3(out.P[j],b.P[j],w);b.W[j]=qslerp(out.W[j],b.W[j],w)}
    b.finish(dt);a.ph=g.phase*32;return true}
  // for the close-up arms
  arms(F){if(!this.live||this.w<=.003||!this.carry.position)return null;if(!this.hs)this.hs=[grips(F.L),grips(F.R)];const s=this.s;for(const o of this.hs)hand(o,this.a.b,s,this.carry,this.ball);return{w:sm(0,1,this.w),id:this.id,type:this.act?this.act.type:this.lt||'',B:this.ball,L:this.hs[0],R:this.hs[1]}}
}

// ---------- the man he beat
const LEFT=(h)=>[Math.cos(h),-Math.sin(h)],AHEAD=(h)=>[Math.sin(h),Math.cos(h)];
export function fall(a,run,type,side,low){const A=run.a;a.re={type,side,low:!!low&&type==='stiff',t:type==='stiff'?.175:type==='juke'?.20:.17,age:0,x:a.x,z:a.z,vx:a.vx,vz:a.vz,yaw:a.yaw,h:A.yaw,run,from:keep(a.b,a.x,a.z),at:cl(((a.x-A.x)*Math.cos(A.yaw)-(a.z-A.z)*Math.sin(A.yaw))*side,0,1.55)};a.act=null}
export function falling(a,dt){const r=a.re,A=r.run.a,stiff=r.type==='stiff',held=stiff&&!r.rel&&r.run.act&&r.run.act.hit&&!A.rag;r.age+=dt;const u0=r.t;
  if(held)r.t=Math.max(r.t,r.run.act.t);else r.t=Math.min(1,r.t+dt/FALL[r.type]);const t=r.t;let x,z,yaw;
  if(stiff){if(!r.rel){if(r.bq==null)r.bq=sm(.65,-.35,(r.x-A.x)*Math.sin(A.yaw)+(r.z-A.z)*Math.cos(A.yaw)); // 1 when he caught you from the side or behind: hold him there, not out in front
      const bq=r.bq,[Ax,Az]=r.run.root(),h=A.yaw,l=LEFT(h),f=AHEAD(h),br=sm(.18,.30,t)*sm(.53,.41,t),tr=.009*Math.sin(76*t)*br,lx=r.side*((r.low?.48:.37)+.25*r.at*.6+.095*sm(.46,.57,t)+tr+.20*bq),fz=(r.low?1.38:1.065)-.15*br-.12*r.at-.07*sm(.46,.57,t)+tr-.22*bq,k=sm(0,.13+.07*bq,r.age);
      const px=r.x+r.vx*.10*(1-Math.exp(-r.age/.10)),pz=r.z+r.vz*.10*(1-Math.exp(-r.age/.10));x=mix(px,Ax+l[0]*lx+f[0]*fz,k);z=mix(pz,Az+l[1]*lx+f[1]*fz,k);yaw=r.yaw+angD(r.yaw,h+PI+r.side*(.17+.26*r.at+.25*bq))*k;r.h=h;
      if(t>=HELD||!held){r.rel=[x,z,t,yaw]}}
    if(r.rel){const[x0,z0,t0,y0]=r.rel,u=cl((t-t0)/.425,0,1),fl=u*(2-u),l=LEFT(r.h),f=AHEAD(r.h),lx=r.side*(.94+.29*r.at)*fl,fz=(r.low?.9:2.05)*fl;x=x0+l[0]*lx+f[0]*fz;z=z0+l[1]*lx+f[1]*fz;yaw=y0-(r.low?r.side*.67*sm(.47,.84,t):0)}}
  else if(r.type==='juke'){ // he stumbles back alongside you for a beat, reaching for a man who is not there, then his feet go
    const[Ax,Az]=r.run.root(),f=AHEAD(r.h),l=LEFT(r.h);if(!r.rel){if(!r.o){const dx=r.x-Ax,dz=r.z-Az;r.o=[dx*l[0]+dz*l[1],dx*f[0]+dz*f[1]]}const k=sm(0,.17,r.age),lx=mix(r.o[0],-r.side*1.30,k),fz=mix(r.o[1],1.0,k);x=Ax+l[0]*lx+f[0]*fz;z=Az+l[1]*lx+f[1]*fz;if(t>=.46||A.rag)r.rel=[x,z,t]}
    else{const[x0,z0,t0]=r.rel,u=cl((t-t0)/.42,0,1),q=u*(2-u);x=x0+f[0]*1.15*q-l[0]*r.side*.35*q;z=z0+f[1]*1.15*q-l[1]*r.side*.35*q}yaw=r.yaw+angD(r.yaw,r.h+PI+r.side*.30)*sm(0,.25,r.age)}
  else{const k=sm(.18,.78,t),c=.13*(1-Math.exp(-r.age/.15)),l=LEFT(r.h),f=AHEAD(r.h),lx=-r.side*.40*k,fz=.10*k;x=r.x+r.vx*c+l[0]*lx+f[0]*fz;z=r.z+r.vz*c+l[1]*lx+f[1]*fz;yaw=r.yaw+k*r.side*.36}
  reactionPose(a.b,{x,z,yaw,move:r.type,side:r.side,t,time:r.age,pace:0,low:r.low,tune:r.run.k});
  const e=sm(0,1,r.age/.14);if(e<1)ease(a.b,r.from,e,x,z);a.b.finish(dt);
  a.x=x;a.z=z;a.yaw=yaw;a.vx=a.vz=0;a.sp=0;a.ax=a.az=0;const hit=r.type==='juke'?.75:r.type==='spin'?.743:r.low?.75:.80;r.land=u0<hit&&t>=hit}
