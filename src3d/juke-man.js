// Juke Lab: the man you beat. Used by juke-lab.js only, the game never loads it.
// He bites on the fake with his feet really planted, tries to stop, and the cleat under him lets go. From there on he is a body:
// gravity is 9.81 and never changes, the grass has friction, and his muscles fight it until he is down.
// The whole thing is worked out once, the moment you juke, so it can be played at any speed and looked at from anywhere.
import {R,Body} from './rig.js';
import {Rag,RI} from './ragdoll.js';
import {PI,cl,mix,sm,damp,angD,sub,add,mul,mad,dot,cross,len,nrm,lerp3,qmul,qinv,qax,qrot,qslerp,qft,qmat} from './m.js';

const UP=[0,1,0],H=1/240,KEEP=2,G=9.81;
// particle radius, mass and grip on the grass, in the ragdoll's own order:
//            pel neck head shL shR elL elR haL haR hiL hiR knL knR foL foR toL toR
const RAD=[.15,.13,.15,.13,.13,.06,.06,.045,.045,.125,.125,.075,.075,.07,.07,.03,.03],
  MASS=[10,7,5,4.2,4.2,1.9,1.9,1.1,1.1,7,7,3.4,3.4,1.2,1.2,.5,.5],
  GRIP=[.55,.6,.5,.6,.6,.6,.6,.7,.7,.5,.5,.6,.6,.5,.5,.5,.5];
const spring=(s,to,w,dt)=>{const e=Math.exp(-w*dt),d=s.x-to,k=(s.v+w*d)*dt;s.v=(s.v-w*k)*e;s.x=to+(d+k)*e;return s.x},S_=(x=0)=>({x,v:0});

// ---------- standing: hips, trunk, head, two feet and two hands put exactly where they are asked to be
/** tip upright things toward a horizontal direction by an angle */
const tip=(d,a)=>Math.abs(a)<1e-4?[0,0,0,1]:qax(nrm(cross(UP,d)),a);
export function fitted(b,S,n){for(let j=0;j<2;j++){const a=R.ix[n[j]+S],c=R.ix[n[j+1]+S];b.W[a]=qmul(b.W[a],qft(sub(b.J[c],b.J[a]),sub(R.J[1][c],R.J[1][a])))}}
function stand(b,q){const ix=R.ix,z=b.size,W=b.W,P=b.P,J=b.J,put=(n,w)=>{const j=ix[n],p=R.par[j];W[j]=w;P[j]=mad(P[p],qrot(W[p],sub(J[j],J[p])),z)};
  W[0]=q.hips;P[0]=q.p.slice();put('spine1',qslerp(q.hips,q.chest,.35));put('spine2',qslerp(q.hips,q.chest,.72));put('chest',q.chest);put('neck',qslerp(q.chest,q.head,.45));put('head',q.head);
  for(const S of'LR'){const sg=S==='L'?1:-1,f=q.feet[S],h=q.hands[S];
    const th=ix['thigh'+S];W[th]=q.hips;P[th]=mad(P[0],qrot(q.hips,sub(J[th],J[0])),z);W[ix['shin'+S]]=q.hips;b.leg(S);
    const fy=qax(UP,f.yaw);b.ik('leg',S,f.p,1,f.K?nrm(cross(f.K,sub(f.p,P[th]))):qrot(qax(UP,q.yaw+sg*(f.knee??.25)),[1,0,0]));fitted(b,S,['thigh','shin','foot']);b.leg(S);
    W[ix['foot'+S]]=qmul(fy,qmul(qax([0,0,1],f.roll||0),qax([1,0,0],f.pitch||0)));if(f.lie){const sh=nrm(sub(P[ix['foot'+S]],P[ix['shin'+S]])),Y=mul(sh,-1),Z=nrm(mad(f.lie,Y,-dot(f.lie,Y)));W[ix['foot'+S]]=qmul(qmat(cross(Y,Z),Y,Z),qax([1,0,0],.55))}W[ix['toe'+S]]=f.toe?qmul(fy,qax([1,0,0],f.toe)):W[ix['foot'+S]];b.leg(S);
    put('clav'+S,qmul(q.chest,qax([0,0,1],sg*(h.shrug||.04))));const ua=ix['ua'+S];W[ua]=q.chest;P[ua]=mad(P[ix['clav'+S]],qrot(W[ix['clav'+S]],sub(J[ua],J[ix['clav'+S]])),z);W[ix['fa'+S]]=q.chest;W[ix['hand'+S]]=q.chest;b.arm(S);
    const T=h.at?h.at:add(P[ua],qrot(q.cy,mul([sg*h.r[0],h.r[1],h.r[2]],z))),aim=sub(T,P[ua]),hint=h.K?h.K:qrot(q.cy,h.el?[sg*h.el[0],h.el[1],h.el[2]]:[.75*sg,-.75,-.55]);
    b.ik('arm',S,T,1,nrm(cross(hint,aim)));fitted(b,S,['ua','fa','hand']);b.arm(S);
    const fd=nrm(sub(P[ix['hand'+S]],P[ix['fa'+S]])),dir=h.dw?nrm(h.dw):h.dir?nrm(lerp3(fd,qrot(q.cy,[sg*h.dir[0],h.dir[1],h.dir[2]]),h.dk??.7)):fd;W[ix['hand'+S]]=b.handQ(S,dir,h.pw?h.pw:qrot(q.cy,h.palm?[sg*h.palm[0],h.palm[1],h.palm[2]]:[-.55*sg,-.45,.7]))}}

// ---------- falling: a body with weight
const SKIN=[[5,.235],[6,.235],[7,.215],[8,.215],[11,.25],[12,.25]];
class Tumble extends Rag{
  /** tone: how hard he fights it, 0 to 1 */
  constructor(body,vel,o){super(body,[0,0,0],vel);this.sd=o.sd;this.tone=o.tone;this.soft=o.soft;this.grip=GRIP.slice();this.w=MASS.map(m=>1/m);this.ev=[];this.c.push([RI.haL,RI.pel,.20,9,.3],[RI.haR,RI.pel,.20,9,.3],[RI.haL,RI.neck,.17,9,.3],[RI.haR,RI.neck,.17,9,.3]);
    const d=(a,b)=>len(sub(this.p[RI[a]],this.p[RI[b]]));this.L={};for(const s of'LR')for(const[a,b]of[['sh','el'],['el','ha'],['hi','kn'],['kn','fo']])this.L[a+s]=this.c.find(c=>c[0]===RI[a+s]&&c[1]===RI[b+s])[2];this.L.hd=d('neck','head');
    this.touch=new Float32Array(17).fill(-1);this.push=new Float32Array(17)}
  axes(){const p=this.p,q=n=>p[RI[n]],u=nrm(sub(q('neck'),q('pel'))),l=nrm(add(sub(q('hiL'),q('hiR')),sub(q('shL'),q('shR')))),x=nrm(mad(l,u,-dot(l,u)));return[x,u,cross(x,u)]}
  /** pull one bone toward a direction given in his own axes. Both ends move, so nothing is pushed out of thin air */
  drive(a,b,l,d,k,A){const i=RI[a],j=RI[b],p=this.p,sd=this.sd,n=nrm(d),t=[0,1,2].map(c=>(A[0][c]*n[0]*sd+A[1][c]*n[1]+A[2][c]*n[2])*l),e=sub(add(p[i],t),p[j]),wi=this.w[i],wj=this.w[j],s=k/(wi+wj);for(let c=0;c<3;c++){p[j][c]+=e[c]*s*wj;p[i][c]-=e[c]*s*wi}}
  go(h,muscle){this.begin(h);if(muscle)muscle(this,this.axes());for(let it=0;it<14;it++){this.bones();if(it%2)this.skin();this.ground()}this.end(h)}
  begin(h){this.t+=h;const p=this.p,v=this.v,o=this.o;for(let i=0;i<p.length;i++){o[i]=p[i].slice();v[i][1]-=G*h;for(let k=0;k<3;k++)p[i][k]+=v[i][k]*h;this.push[i]=0}this.was=v.map(q=>q[1])}
  bones(){const p=this.p,w=this.w;for(const[a,b,mn,mx,k]of this.c){const A=p[a],B=p[b],x=B[0]-A[0],y=B[1]-A[1],z=B[2]-A[2],l=Math.sqrt(x*x+y*y+z*z)||1e-6,t=l<mn?mn:l>mx?mx:l;if(t===l)continue;const e=(l-t)/l*k/(w[a]+w[b]),ka=e*w[a],kb=e*w[b];A[0]+=x*ka;A[1]+=y*ka;A[2]+=z*ka;B[0]-=x*kb;B[1]-=y*kb;B[2]-=z*kb}}
  // arms and knees stay outside the ribs, the helmet stays off the shoulders
  skin(){const p=this.p,w=this.w,A=p[0],B=p[1],d=sub(B,A),L=dot(d,d)||1;for(const[i,m]of SKIN){const q=p[i],u=cl(dot(sub(q,A),d)/L,.05,1),c=mad(A,d,u),e=sub(q,c),l=len(e)||1e-6;if(l>=m)continue;const k=Math.min(m-l,.004)/l,t=w[i]+w[0]*(1-u)+w[1]*u;for(let n=0;n<3;n++){q[n]+=e[n]*k*w[i]/t;A[n]-=e[n]*k*w[0]*(1-u)/t;B[n]-=e[n]*k*w[1]*u/t}}}
  // the ground: it pushes up, and the harder it pushes the more it holds
  ground(){const p=this.p,o=this.o;for(let i=0;i<p.length;i++){const q=p[i],d=RAD[i]-q[1];if(d<=0)continue;q[1]=RAD[i];this.push[i]+=d;const dx=q[0]-o[i][0],dz=q[2]-o[i][2],l=Math.hypot(dx,dz);if(l>1e-7){const f=Math.min(1,this.grip[i]*d/l);q[0]-=dx*f;q[2]-=dz*f}}}
  end(h){const p=this.p,v=this.v,o=this.o,w=this.w,was=this.was;for(let i=0;i<p.length;i++){for(let k=0;k<3;k++)v[i][k]=(p[i][k]-o[i][k])/h;if(this.push[i]>0){if(this.touch[i]<0&&was[i]<-.9){this.ev.push([this.t,i,-was[i]]);if(was[i]<-1.4)v[i][1]=Math.max(v[i][1],-was[i]*.13*(1-this.soft))}this.touch[i]=0}else if(this.touch[i]>=0&&(this.touch[i]+=h)>.12)this.touch[i]=-1;const s=len(v[i]);if(s>12)v[i]=mul(v[i],12/s)}
    // joints are not frictionless: neighbours drag each other along
    const k=1-Math.exp(-(this.loose?2.5:6)*h);for(const[a,b,,,st]of this.c){if(st<.8)continue;const A=v[a],B=v[b],s=k*.5/(w[a]+w[b]);for(let c=0;c<3;c++){const e=B[c]-A[c];A[c]+=e*s*w[a];B[c]-=e*s*w[b]}}}
  // so an Actor can carry it like any other ragdoll. Two men in a tackle share one clock
  step(dt){if(this.pair)this.pair.step(dt,this);this.pose()}
}

// ---------- a tackle: two bodies, his arms round you
const TORSO=[0,1,3,4,9,10],SOLID=[0,1,2,3,4,9,10,11,12];
/** me, him: Actors. va, vb: how each is moving. Momentum is shared, never added, apart from the legs he keeps driving for a beat */
export function wrapUp(me,him,va,vb){const mk=(a,v)=>{a.b.finish(1);const r=new Tumble(a.b,()=>v.slice(),{sd:1,tone:.6,soft:.8});a.rag=r;a.re=null;a.act=null;a.getup=null;return r},A=mk(me,va),B=mk(him,vb),both=mul(add(va,vb),.5),d=nrm([vb[0]-va[0],0,vb[2]-va[2]]);
  // shoulder into ribs: both trunks leave at the same speed, your legs are still going where they were going
  for(const i of TORSO){A.v[i]=lerp3(A.v[i],both,.85);B.v[i]=lerp3(B.v[i],both,.75)}A.v[2]=lerp3(A.v[2],both,.35);B.v[2]=lerp3(B.v[2],both,.6);
  const hold=[[RI.haL,RI.hiR,.17],[RI.haR,RI.hiL,.17]].map(([i,j,l])=>({i,j,l,now:Math.max(l,len(sub(B.p[i],A.p[j])))}));
  const P={t:0,left:{},go(h){P.t+=h;A.begin(h);B.begin(h);const u=sm(.34,.20,P.t);if(u>0){for(const i of TORSO){for(const c of[0,2])B.p[i][c]+=d[c]*12*u*h*h;B.p[i][1]+=2.5*u*h*h}}
      const X=A.axes(),k=.012*sm(1.1,.5,P.t);for(const s of'LR'){const q=s==='L'?1:-1;A.drive('hi'+s,'kn'+s,A.L['hi'+s],[.22*q,-.45,.85],k,X);A.drive('kn'+s,'fo'+s,A.L['kn'+s],[.1*q,-.85,-.2],k*.6,X);A.drive('sh'+s,'el'+s,A.L['sh'+s],[.35*q,-.75,.45],k,X);A.drive('el'+s,'ha'+s,A.L['el'+s],[-.5*q,.1,.85],k,X)}A.drive('neck','head',A.L.hd,[0,.88,.45],.03,X);
      const Y=B.axes();B.drive('neck','head',B.L.hd,[.3,.85,.35],.02,Y);
      for(let it=0;it<14;it++){A.bones();B.bones();if(it%2){A.skin();B.skin()}for(const g of hold){if(P.t>1.1)continue;g.now=Math.max(g.l,g.now-h*.25);const a=A.p[g.j],b=B.p[g.i],e=sub(a,b),l=len(e)||1e-6;if(l>g.now){const k=(l-g.now)/l*.35,wa=A.w[g.j],wb=B.w[g.i],w=wa+wb;for(let c=0;c<3;c++){a[c]-=e[c]*k*wa/w;b[c]+=e[c]*k*wb/w}}}
        if(it%2===0)for(const i of SOLID)for(const j of SOLID){const a=A.p[i],b=B.p[j],e=sub(a,b),m=(RAD[i]+RAD[j])*.92,l=len(e)||1e-6;if(l<m){const q=Math.min(m-l,.0012)/l,wa=A.w[i],wb=B.w[j],w=wa+wb;for(let c=0;c<3;c++){a[c]+=e[c]*q*wa/w;b[c]-=e[c]*q*wb/w}}}
        A.ground();B.ground()}
      A.end(h);B.end(h)},
    step(dt,who){if(P.first==null)P.first=who;if(who!==P.first)return;P.acc=(P.acc||0)+dt;while(P.acc>=H){P.go(H);P.acc-=H}}};
  A.pair=B.pair=P;return P}

// ---------- the whole reaction
/** kind: 'slip' he goes down, 'stumble' he catches himself on a hand.
 *  from: {P,W} his pose right now. x,z,yaw,vx,vz where he is and how he is moving. sd: +1 when he bites to his own left.
 *  plant: when your cleat digs in. slip: seconds after that until his foot goes. weight: how heavy he falls, 1 is normal.
 *  eye(t): where your helmet is, so he can watch it */
export function react(shape,from,o){const b=new Body(1,shape.size,shape.sk),z=b.size,ix=R.ix,sd=o.sd,yaw0=o.yaw,F=[Math.sin(yaw0),0,Math.cos(yaw0)],O=mul([Math.cos(yaw0),0,-Math.sin(yaw0)],sd),lead=sd>0?'L':'R',trail=sd>0?'R':'L';
  const AN=.085*z,bite=Math.max(.02,o.plant-.13),land=bite+.205,going=Math.max(land+.045,o.plant+o.slip),stum=o.kind==='stumble',wt=cl(o.weight,.5,1.6);
  const out={h:H*KEEP,f:[],ev:[],bite,land,going,hit:null,lead,dir:O};
  const at=(p,a,f,y)=>[p[0]+O[0]*a+F[0]*f,y,p[2]+O[2]*a+F[2]*f],foot0=S=>{const p=from.P[ix['foot'+S]],d=qrot(from.W[ix['foot'+S]],[0,0,1]);return{p:p.slice(),yaw:Math.atan2(d[0],d[2]),pitch:0,roll:0}};
  const feet={L:foot0('L'),R:foot0('R')},f0={L:foot0('L'),R:foot0('R')};
  let p=from.P[0].slice(),vo=o.vx*O[0]+o.vz*O[2],vf=o.vx*F[0]+o.vz*F[2];const hy=S_(p[1]),ho=S_(),hf=S_(.30),co=S_(),cf=S_(.62),hw=S_(),cw=S_(),yw=S_(yaw0);hy.v=0;
  // where each step lands, decided when the foot leaves the grass
  const step=(S,t,a,c,T,y,hi)=>{const f=feet[S];if(t>=a&&!(f.s===a)){f.s=a;f.q=f.p.slice();f.y0=f.yaw}if(t<a)return;const u=cl((t-a)/(c-a),0,1),e=u*u*(3-2*u);if(u>=1&&f.done===a)return;const g=T();f.p=lerp3(f.q,g,e);f.p[1]=AN+Math.sin(PI*Math.pow(u,.8))*hi+Math.max(0,f.q[1]-AN)*(1-e);f.yaw=f.y0+angD(f.y0,y)*e;f.pitch=.5*Math.sin(PI*u)*(1-u);if(u>=1)f.done=a};
  const arm={};for(const S of'LR')arm[S]=[S_(.24),S_(-.28),S_(.34)];const reach=(S,to,w)=>{const a=arm[S];for(let i=0;i<3;i++)spring(a[i],to[i],w,H)};
  const head=(t,k)=>{const e=o.eye?o.eye(t):add(p,mul(F,3)),hp=b.P[ix.head]&&b.P[ix.head][1]>.1?b.P[ix.head]:add(p,[0,.7,0]),d=sub(e,hp),base=yw.x+cw.x*.6,y=base+cl(angD(base,Math.atan2(d[0],d[2])),-1.05,1.05),pt=cl(-Math.asin(cl(d[1]/(len(d)||1),-1,1)),-.5,.6);return qmul(qax(UP,y),qax([1,0,0],pt+.06*k))};
  let Q=null,rag=null,t=0,n=0;const TT=stum?going+1.20:going+4.2,side=(a,c)=>qmul(tip(O,a),tip(F,c));
  // ---- on his feet
  const upright=()=>{const push=t>=bite&&t<land,brake=t>=land;
    if(t<bite){vf+=(1.7-vf)*damp(5,H)}else if(push){vo+=13.5*H;vf+=(1.0-vf)*damp(9,H)}else if(t<going){vo-=7.5*H;vf+=(.35-vf)*damp(10,H)}
    spring(hy,(t<bite?.80:push?.755:.70)*z*(b.lg/R.leg[1])*1.0,push?17:20,H);spring(ho,push?.30:brake?-.20:0,push?17:24,H);spring(hf,push?.34:brake?.16:.30,15,H);spring(co,push?.52:brake?-.16:0,push?19:20,H);spring(cf,push?.60:brake?.34:.62,15,H);spring(hw,push?.42*sd:brake?.30*sd:0,15,H);spring(cw,push?.50*sd:brake?.05*sd:0,14,H);
    const T=Math.max(t,bite);step(lead,t,bite,land,()=>at(add(p,mul(O,Math.max(0,vo+1.2)*Math.max(0,land-T))),.60*z,.10*z,AN),yaw0+sd*.62,.11);
    if(t>=land){const u=sm(land,land+.05,t);feet[lead].roll=-sd*.30*u;feet[lead].pitch=.10*u} // the ankle takes the load on its edge
    if(t>=land-.03){const f=feet[trail],u=sm(land-.03,land+.16,t),g=at(p,-.16*z,-.16*z,AN+.10);if(!f.q2)f.q2=f.p.slice();f.p=lerp3(f.q2,g,u);f.p[1]=mix(f.q2[1],AN+.11,u);f.pitch=.75*u}
    else if(t>bite+.06)feet[trail].pitch=.55*sm(bite+.06,land,t),feet[trail].p[1]=AN+.07*sm(bite+.06,land,t);
    if(t<bite){for(const S of'LR')reach(S,[.26,-.24,.36],14)}else if(push){reach(lead,[.34,-.10,.42],20);reach(trail,[-.06,-.14,.44],20)}else{reach(lead,[.50,.02,.16],17);reach(trail,[.48,-.10,-.04],17)}
    p=[p[0]+(O[0]*vo+F[0]*vf)*H,hy.x,p[2]+(O[2]*vo+F[2]*vf)*H]};
  // ---- catching himself: the near foot gets under him, a hand goes down, and he staggers out of it
  const catchIt=()=>{const s=t-going,a=.15,c=.47,d=.74,e=1.0;if(!out.hit&&s>.13)out.hit=t;
    vo+=((s<.20?.35:s<.5?.15:.9)-vo)*damp(s<.20?11:6,H);vf+=((s<.4?-.35:-1.35)-vf)*damp(5,H);
    spring(hy,(s<.24?.42:s<.40?.60:.83)*z*(b.lg/R.leg[1]),s<.24?20:12,H);spring(ho,s<.30?-.42:.06,15,H);spring(hf,s<.40?.50:.34,13,H);spring(co,s<.28?-.62:.10,15,H);spring(cf,s<.20?.80:s<.46?1.12:.50,13,H);spring(hw,0,10,H);spring(cw,s<.35?-.20*sd:-.6*sd,9,H);if(s>.34)spring(yw,yaw0-sd*2.2*sm(.34,1.25,s),6,H);
    const L=feet[lead];if(s<.20){const k=sm(0,.04,s)*sm(.20,.11,s);L.p=add(L.p,mul(O,5.2*k*H));L.p[1]=AN+.01;L.roll=mix(L.roll,0,damp(12,H))}else L.roll=mix(L.roll,0,damp(18,H));
    const fw=[Math.sin(yw.x),0,Math.cos(yw.x)],go=T=>[p[0]+(O[0]*vo+F[0]*vf)*T,AN,p[2]+(O[2]*vo+F[2]*vf)*T];
    const wide=(S,k)=>mul([Math.cos(yw.x),0,-Math.sin(yw.x)],(S==='L'?1:-1)*k*z);step(trail,s,0,a,()=>add(go(Math.max(0,a-s)),mul(O,-.10*z)),yaw0-sd*.45,.05);step(lead,s,.25,c,()=>add(go(Math.max(0,c-s)+.05),wide(lead,.20)),yaw0-sd*.3,.09);step(trail,s,.49,d,()=>add(go(Math.max(0,d-s)+.08),add(mul(fw,.12),wide(trail,.15))),yw.x-sd*.35,.08);step(lead,s,.68,e,()=>add(go(Math.max(0,e-s)+.10),add(mul(fw,.24),wide(lead,.12))),yw.x-sd*.15,.09);
    p=[p[0]+(O[0]*vo+F[0]*vf)*H,hy.x,p[2]+(O[2]*vo+F[2]*vf)*H];
    reach(lead,s<.34?[.56,.16,.05]:[.26,-.22,.30],13);if(s<.12||s>.36)reach(trail,s>.36?[.24,-.26,.28]:[.34,-.45,.16],16);
    // the hand that saves him stays where it lands
    const dn=sm(.06,.14,s)*sm(.42,.31,s);if(dn>0){const sh=b.P[ix['ua'+trail]];if(!out.palm)out.palm=[sh[0]-O[0]*.24+F[0]*.12,.055,sh[2]-O[2]*.24+F[2]*.12]}return dn};
  const pose=dn=>{const cy=qax(UP,yw.x+cw.x),hips=qmul(side(ho.x,hf.x),qax(UP,yw.x+hw.x)),chest=qmul(side(co.x,cf.x),cy),hd=head(t,0);const hand=S=>({r:arm[S].map(a=>a.x),shrug:.05});
    Q={p,yaw:yw.x+hw.x*.6,cy,hips,chest,head:qslerp(chest,hd,.85),feet,hands:{L:hand('L'),R:hand('R')}};stand(b,Q);if(dn>0){const h=Q.hands[trail],a=b.P[ix['hand'+trail]];h.at=lerp3(a,out.palm,dn);h.dir=[.25,-.25,.9];h.palm=[0,-1,0];h.dk=dn;stand(b,Q)}};
  // ---- down he goes
  const letGo=()=>{b.finish(1);const pv=b.pv||{};const tone=cl(1.25-.5*wt,.35,1);rag=new Tumble(b,(i,nm,q)=>{const s=pv[i]||[vo*O[0]+vf*F[0],0,vo*O[2]+vf*F[2]];return s.slice()},{sd,tone,soft:cl(.25+.45*wt,0,.95)});
    const v=rag.v,L=lead,T=trail,kick=(n,a,f,u)=>{const q=v[RI[n]];for(let c=0;c<3;c++)q[c]+=O[c]*a+F[c]*f;q[1]+=u};
    // the cleat tears out: the loaded leg shoots away from him, and what it was holding up is no longer held
    rag.grip[RI['fo'+L]]=rag.grip[RI['to'+L]]=.05;rag.grip[RI['fo'+T]]=rag.grip[RI['to'+T]]=.12;
    kick('fo'+L,2.5,.3,2.2);kick('to'+L,2.6,.3,2.4);kick('kn'+L,1.5,.25,1.4);kick('fo'+T,1.7,.6,2.0);kick('to'+T,1.7,.6,2.1);kick('kn'+T,1.1,.6,1.4);kick('hi'+L,.25,0,-.35);kick('hi'+T,0,0,-.5);kick('pel',0,0,-.5);kick('neck',-2.5,-1.75,-.5);kick('head',-2.9,-2.1,-.5);kick('sh'+L,-2.1,-1.5,-.1);kick('sh'+T,-2.5,-1.7,-.7)};
  const muscle=(r,A)=>{const s=t-going,L=lead,T=trail,k=r.tone,dn=out.hit!=null?t-out.hit:-1,air=dn<0?1:sm(.30,0,dn),K=x=>x*air*k*.030;r.loose=dn>.02;
    const late=0;
    // legs fly out from under him; once he is down they are only heavy
    r.drive('hi'+L,'kn'+L,r.L['hi'+L],lerp3([.80,-.50,.35],[.55,.02,.85],sm(.04,.26,s)),K(.9),A);r.drive('kn'+L,'fo'+L,r.L['kn'+L],lerp3([.80,-.45,.15],[.62,.08,.75],sm(.04,.26,s)),K(.9),A);
    r.drive('hi'+T,'kn'+T,r.L['hi'+T],lerp3([.30,-.45,.72],[.45,.10,.90],sm(.02,.22,s)),K(1),A);r.drive('kn'+T,'fo'+T,r.L['kn'+T],lerp3([.45,-.45,.40],[.60,-.20,.65],sm(.02,.22,s)),K(.9),A);
    // one arm goes back for the ground, the other is thrown up
    const br=dn<0?1:sm(.25,0,dn);r.drive('sh'+T,'el'+T,r.L['sh'+T],[-.62,-.58,-.50],(.030*br)*k,A);r.drive('el'+T,'ha'+T,r.L['el'+T],[-.38,-.88,-.12],(.030*br)*k,A);
    r.drive('sh'+L,'el'+L,r.L['sh'+L],lerp3([.85,.15,.35],[.72,.66,.25],sm(.02,.22,s)),K(.8),A);r.drive('el'+L,'ha'+L,r.L['el'+L],[.45,.75,.45],K(.7),A);
    // chin down, so the back of the helmet does not take the hit
    r.drive('neck','head',r.L.hd,lerp3([-.05,.90,.42],[0,.86,-.30],late),.045*k*mix(.25,1,air)+late*.020,A)};
  // ---- down, but not limp. The fall hands him over while he is still sliding: forearm under him, then up on that arm, and he has to watch you go
  let G0=null,before=null;const land_=()=>{const q=rag.p,ft=mul(add(q[RI['fo'+lead]],q[RI['fo'+trail]]),.5),d=sub(ft,q[0]),y=Math.atan2(d[0],d[2]);G0={y:yaw0+cl(angD(yaw0,y),-.45,.45),b:new Body(1,shape.size,shape.sk),eye:S_(0),p:q[0].slice()}};
  const KEY=[ // seconds after he lands: hip height, lean to the side, lean back, twist, then the near hand, the far hand, the lead foot and the trail foot, all measured from the hips as side, height, forward
    [0,  .150,1.10,.36,.06,[.64,.045,.16],[-.16,.40,.40],[-.20,.20,.93],[.15,.10,.95]],
    [.24,.140,1.30,.30,.10,[.66,.045,.28],[.14,.060,.56],[-.20,.085,.90],[.15,.060,.92]],
    [.48,.145,1.20,.28,.20,[.64,.045,.24],[.20,.060,.50],[-.18,.085,.86],[.16,.060,.90]],
    [.85,.150,.92,.28,.30,[.60,.045,.14],[.22,.060,.46],[-.14,.085,.66],[.17,.060,.82]],
    [1.4,.155,.60,.30,.42,[.60,.050,-.16],[.00,.44,.30],[-.14,.085,.50],[.18,.060,.72]],
    [2.1,.155,.50,.28,.44,[.58,.050,-.20],[-.08,.47,.34],[-.14,.085,.49],[.18,.060,.72]],
    [9,  .155,.50,.28,.44,[.58,.050,-.20],[-.08,.47,.34],[-.14,.085,.49],[.18,.060,.72]]];
  const down=dn=>{let i=0;while(i<KEY.length-2&&dn>KEY[i+1][0])i++;const A=KEY[i],B=KEY[i+1],u=sm(A[0],B[0],dn),m=(a,b)=>Array.isArray(a)?a.map((v,c)=>mix(v,b[c],u)):mix(a,b,u),[,h,sl,bk,tw,hn,hf_,fl,ft]=A.map((v,c)=>m(v,B[c]));
    const g=G0.b,y=G0.y,D=[Math.sin(y),0,Math.cos(y)],X=mul([Math.cos(y),0,-Math.sin(y)],-sd),rp=rag.p[0],br=Math.sin(dn*3.4)*sm(.7,1.4,dn);// X: the side he is lying on
    for(let c=0;c<3;c++)G0.p[c]=rp[c];const P0=[G0.p[0],h*z,G0.p[2]],w=q=>add([P0[0],0,P0[2]],add(add(mul(X,q[0]*z),[0,q[1]*z,0]),mul(D,q[2]*z)));
    const lean=(a,b)=>{const v=add(mul(X,Math.sin(a)),mul(D,-Math.sin(b))),l=Math.hypot(v[0],v[2]);return tip(l>1e-4?mul(v,1/l):X,Math.min(1.35,Math.hypot(a,b)))},
      hips=qmul(lean(sl*mix(.62,.86,sm(.9,1.25,sl)),bk*1.5),qax(UP,y)),chest=qmul(lean(sl,bk+.02*br),qax(UP,y-sd*tw));
    // he looks for you over his shoulder
    const e=o.eye?o.eye(t):add(P0,mul(D,-4)),hd=sub(e,[P0[0],.7,P0[2]]),cy=y-sd*tw,want=cl(angD(cy,Math.atan2(hd[0],hd[2])),-1.15,1.15);spring(G0.eye,want*sm(.45,1.0,dn),8,H);const lk=qmul(lean(sl*mix(.75,.22,sm(.45,1.1,dn)),bk*.3),qmul(qax(UP,cy+G0.eye.x),qax([1,0,0],mix(.30,.02,sm(.4,1.0,dn))+.50*sm(2.35,2.7,dn)*sm(3.6,3.1,dn))));
    stand(g,{p:P0,yaw:y,cy:qax(UP,cy),hips,chest,head:lk,feet:{[lead]:{p:w(fl),yaw:y+sd*.18,K:add([0,1,0],mul(X,-.35))},[trail]:{p:w(ft),yaw:y,K:add(mul(X,.95),[0,.55,0]),lie:add(mul(X,.75),[0,.65,0])}},
      hands:{[trail]:{at:w(hn),K:add(add(mul(X,.35),[0,-1,0]),mul(D,-.75*(1-.5*sm(.7,1.15,dn)))),dw:add(D,mul(X,.25)),pw:[0,-1,0],shrug:.10},[lead]:{at:w(hf_),K:add(add(mul(X,-.9),[0,-.15,0]),mul(D,-.1)),dw:add(D,add(mul(X,.45),[0,-.35*sm(.9,1.2,dn),0])),pw:[0,-1,.0]}}});
    // whatever each bone was doing when he landed fades out as a turn, speed included, so nothing stops dead and nothing changes length
    const N=R.cb;if(!G0.x){const rv=q=>{const u=q[3]<0?q.map(v=>-v):q,l=Math.hypot(u[0],u[1],u[2]);return l<1e-6?[0,0,0]:mul([u[0],u[1],u[2]],2*Math.atan2(l,u[3])/l)},h_=H*KEEP;G0.x=N.map(j=>{const i=qinv(g.W[j]),c=rv(qmul(b.W[j],i)),o=G0.w?rv(qmul(G0.w[j],i)):c,v=mul(sub(c,o),1/h_),l=len(v);return[c,mul(v,Math.min(1,11/(l||1)))]});G0.h=b.P[0][1]-g.P[0][1]}
    const w_=11.5,e_=Math.exp(-w_*dn);N.forEach((j,c)=>{const[x,v]=G0.x[c],r_=[0,1,2].map(n=>(x[n]+(v[n]+w_*x[n])*dn)*e_),l=len(r_);b.W[j]=l>1e-5?qmul(qax(mul(r_,1/l),l),g.W[j]):g.W[j].slice()});
    b.P[0]=[g.P[0][0],g.P[0][1]+G0.h*(1+w_*dn)*e_,g.P[0][2]];for(let c=1;c<N.length;c++){const j=N[c],a=N[R.cp[c]];b.P[j]=mad(b.P[a],qrot(b.W[a],sub(b.J[j],b.J[a])),z)}
    // nothing goes into the turf: the trunk is lifted, hands and feet are set on top of it
    let lo=0;for(const[nm,m]of[['head',.10],['chest',.13],['hips',.115]])lo=Math.min(lo,b.P[ix[nm]][1]-m*z);if(lo<0)for(const j of R.cb)b.P[j][1]-=lo;
    // the whole limb swings up from the hip or shoulder, so a knee can never flip
    const set=(rt,ns,low)=>{const A=b.P[ix[rt]];for(let n=0;n<3;n++){let d=0,c=null;for(const[nm,m]of low){const e=m*z-b.P[ix[nm]][1];if(e>d){d=e;c=b.P[ix[nm]]}}if(!c||d<.002)return;const q=qft(sub(c,A),sub([c[0],c[1]+d,c[2]],A));for(const nm of ns)b.W[ix[nm]]=qmul(q,b.W[ix[nm]]);rt[0]==='t'?b.leg(rt.slice(-1)):b.arm(rt.slice(-1))}};
    for(const S of'LR'){set('thigh'+S,['thigh'+S,'shin'+S,'foot'+S,'toe'+S],[['foot'+S,.05],['toe'+S,.028],['shin'+S,.065]]);set('ua'+S,['ua'+S,'fa'+S,'hand'+S],[['hand'+S,.04],['fa'+S,.05]])}};
  for(;t<TT;t+=H,n++){
    if(t<going){upright();const o_=b.P[0][1]>.1?RI&&particles(b):null;pose(0);if(o_){const q=particles(b);b.pv=q.map((a,i)=>mul(sub(a,o_[i]),1/H))}}
    else if(stum)pose(catchIt());
    else{if(!rag)letGo();rag.go(H,muscle);if(out.hit==null){const e=rag.ev.find(e=>[0,3,4,9,10].includes(e[1])&&e[2]>1.1);if(e)out.hit=t}if(n%KEEP===0){if(out.hit==null){before=b.W.map(q=>q.slice());rag.pose()}else{if(!G0){rag.pose();land_();G0.w=before}down(t-out.hit)}}}
    if(n%KEEP===0)out.f.push(snapOf(b,rag?0:1))}
  // a light pass over the landing: each arm and leg is averaged with itself a hundredth of a second either side
  if(rag&&out.hit!=null){const f=out.f,n0=Math.max(2,Math.round(out.hit/out.h)+2),J=R.cb.map((j,c)=>/^(ua|fa|hand|thigh|shin|foot|toe)/.test(R.name[j])?c:-1).filter(c=>c>=0);for(let pass=0;pass<4;pass++){const W=f.map(q=>q.W);for(let i=n0;i<f.length-1;i++){const w=W[i].slice();for(const c of J)w[c]=qslerp(qslerp(W[i-1][c],W[i+1][c],.5),W[i][c],.34);f[i]={P:f[i].P,W:w}}}
    for(let i=n0;i<f.length-1;i++){const q=f[i],P=q.P.slice();for(const c of J){const j=R.cb[c],a=R.cp[c],aj=R.cb[a];P[c]=mad(P[a],qrot(q.W[a],sub(b.J[j],b.J[aj])),z)}q.P=P}}
  if(rag)out.ev=rag.ev.map(e=>[going+e[0],e[1],e[2]]);else out.ev=[];out.T=TT;if(out.hit==null)out.hit=going+.5;return out}
const PJ=['hips','neck','head','uaL','uaR','faL','faR','handL','handR','thighL','thighR','shinL','shinR','footL','footR','toeL','toeR'];
const particles=b=>PJ.map((n,i)=>{const j=R.ix[n],q=b.P[j];return i===2?add(q,qrot(b.W[j],[0,.11*b.size,.02])):q.slice()});
const snapOf=b=>({P:R.cb.map(j=>b.P[j].slice()),W:R.cb.map(j=>b.W[j].slice())});

/** put him where he was t seconds after the juke began. ease: seconds to melt out of the pose he was in */
export function show(b,tr,t,from,ease=.10){const x=cl(t/tr.h,0,tr.f.length-1.001),i=Math.floor(x),k=x-i,A=tr.f[i],B=tr.f[i+1],e=from?sm(0,ease,t):1;
  R.cb.forEach((j,n)=>{let p=lerp3(A.P[n],B.P[n],k),w=qslerp(A.W[n],B.W[n],k);if(e<1){p=lerp3(from.P[j],p,e);w=qslerp(from.W[j],w,e)}b.P[j]=p;b.W[j]=w})}
