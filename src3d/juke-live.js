// The Juke Lab's juke, in the real game. Off unless a page asks for it (M3D.JK.on = true), so the normal game plays and looks as it always has.
// The play engine still owns everybody's place on the field. This owns the second and a half after a juke works: where the cut takes you,
// how the man goes down (juke-man.js), where your head turns, the short slow moment, and what you hear. The numbers are Aryaman's, Jan 1 2027.
import {R} from './rig.js';
import {react,show,fitted} from './juke-man.js';
import * as AUDI from './audio.js';
import {PI,YD,cl,mix,sm,damp,angD,sub,add,qmul,qinv,qax,qrot,qslerp,lerp3} from './m.js';

const SET={glance:80,glanceSpeed:770,slow:27,slowLen:.3,slip:.09,weight:1.35,shake:1},PL=.19,RATE=.87; // RATE: the play engine runs its seconds a little slower than the picture
/** how far away he is, in metres, when your thumb starts the swipe. Closer than NEAR he only stumbles, closer than LAST you are too late */
const ROOM={far:6.1,near:2.7,last:1.9};
export const JK={on:false,SET,ROOM,J:null,SH:{k:0,a:0,s:0,d:0},log:[]};
let X=null;JK.bind=x=>{X=x}; // {S,V,divot,scuff,act}
const curve=(K,t)=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],u=cl((t-a[0])/(b[0]-a[0]),0,1);return mix(a[1],b[1],u*u*(3-2*u))};
const VF=[[0,1],[.10,.97],[PL,.82],[.32,.52],[.48,.50],[.68,.66],[1.05,.96],[1.45,1.06],[9,1.06]],VS=[[0,0],[.09,-.95],[.16,-.55],[PL+.02,.2],[.33,3.3],[.52,3.45],[.80,2.0],[1.15,.75],[1.6,.25],[9,0]];
// the closer he is, the harder you have to stop before you can go round him
const fwd=(J,t)=>curve(VF,t)*(1-J.brake*sm(.14,.28,t)*sm(1.05,.62,t));
/** how fast you are going, in metres a second of picture time, t seconds after the swipe */
const vel=(J,t)=>{const f=J.v0*fwd(J,t)+J.vr*Math.exp(-t/.06),l=J.s*curve(VS,t);return[J.f[0]*f+J.l[0]*l,J.f[1]*f+J.l[1]*l]};
const path=(J,t)=>{let x=J.x0,z=J.z0;const h=1/120;for(let q=0;q<t;q+=h){const v=vel(J,q);x+=v[0]*h;z+=v[1]*h}return[x,z]};
/** c, d: the runner and his man, as the play engine knows them. dir: +1 you swiped right. kind: 'great' or 'late' */
JK.start=(c,d,dir,kind,gap)=>{const a=X.act(c),b=X.act(d);if(!a||!b||a.rag||b.rag||b.re)return null;
  const k=RATE*YD,vx=c.vx*k,vz=c.vy*k,sp=Math.hypot(vx,vz),h=sp>1.5?Math.atan2(vx,vz):PI/2,s=dir>0?-1:1,v0=cl(sp,5,6.6);
  const J=JK.J={c,d,t:0,s,dir,kind,gap,h,f:[Math.sin(h),Math.cos(h)],l:[Math.cos(h),-Math.sin(h)],x0:c.x*YD,z0:c.y*YD,v0,vr:sp-v0,brake:.38*sm(4.1,2.9,gap),ev:{},slow:-1,cam:null};
  const from={P:b.b.P.map(p=>p.slice()),W:b.b.W.map(q=>q.slice())};
  J.tr=react(b.shape,from,{kind:kind==='great'?'slip':'stumble',x:b.x,z:b.z,yaw:b.yaw,vx:d.vx*k,vz:d.vy*k,sd:s,plant:PL,slip:SET.slip,weight:SET.weight,eye:t=>{const p=path(J,t);return[p[0],1.55,p[1]]}});
  b.re={jk:J,t:0,age:0,type:'jk',land:false,from};b.act=null;d.down=99;d.wind=d.dive=0;d.lgT=null;d.vx=d.vy=0;
  // the ball goes to the arm away from him: it is safe there, and you can see past it
  {const far=s>0?'L':'R',my=a.tuck||'R';if(a.run&&my!==far){a.run.carry.exchange=a.run.carry.exchange??(my==='L'?1:0);a.tuck=far}}
  return J};
/** the play engine asks this every step while you are in the cut. Returns your speed in its own yards a second */
JK.speed=(J,dt)=>{J.t+=dt/RATE;const v=vel(J,J.t);return[v[0]/YD/RATE,v[1]/YD/RATE]};
JK.live=c=>{const J=JK.J;return J&&J.c===c&&J.t<1.7?J:null};
JK.clear=()=>{JK.J=null;JK.was=null;Object.assign(JK.SH,{k:0,s:0,d:0});const V=X&&X.V;if(V)V.jl=V.jlV=V.jp=V.jpV=V.jj=V.jjV=0};
// the runner's body has just been told to juke: the same timing as the lab
JK.act=run=>{const J=JK.J,A=run&&run.act;if(!J||J.acted||!A||A.type!=='juke')return;J.acted=1;A.D=.68;A.plant=PL/A.D;A.W=1.22};
/** seconds of football for each second on the clock, or 0 when it has no opinion */
JK.pace=rd=>{const J=JK.J;if(!JK.on||!J||J.kind!=='great'||J.t<J.tr.going-.05||J.off)return 0;if(J.slow<0)J.slow=0;J.slow+=rd;const L=SET.slowLen,u=sm(0,.09,J.slow)*(1-sm(L,L+.22,J.slow));if(J.slow>L+.25)return 0;return 1-SET.slow/100*u};

// ---------- the man you beat. Called for everybody who is going down this way, once a picture
JK.man=(a,e,dt)=>{const r=a.re,J=r.jk,tr=J.tr,b=a.b;r.age+=dt;const t=r.age;
  if(J.kind==='late'&&t>=tr.T-.02){ // back on his feet and chasing, too late
    const f=qrot(b.W[0],[0,0,1]);a.re=null;a.yaw=Math.atan2(f[0],f[2]);a.x=b.P[0][0];a.z=b.P[0][2];a.vx=a.vz=0;a.fade(.01);e.x=a.x/YD;e.y=a.z/YD;e.vx=e.vy=0;e.down=0;e.tryCD=.5;e.svx=e.svy=null;a.off=[0,0];a.px=a.lx=null;a.jb={P:b.P.map(p=>p.slice()),W:b.W.map(q=>q.slice()),t:0};return}
  show(b,tr,t,r.from,.09);const g=t<tr.going?.28:.34;b.grip('L',g,.2,.10);b.grip('R',g,.2,.10);if(J.kind==='late'&&tr.hit&&Math.abs(t-tr.hit-.10)<.2)b.grip(tr.lead==='L'?'R':'L',.05,.05,.14);b.finish(dt);
  a.x=b.P[0][0];a.z=b.P[0][2];a.sp=0;a.vx=a.vz=0;e.x=a.x/YD;e.y=a.z/YD;e.vx=e.vy=0;events(J,a,t)};
/** the first steps after a stumble come out of the pose he was in */
JK.blend=(a,dt)=>{const o=a.jb;if(!o)return;o.t+=dt;const k=sm(0,.22,o.t);if(k>=1||a.rag||a.re){a.jb=null;return}const b=a.b,d=sub(b.P[0],o.P[0]);for(const j of R.cb){const p=o.P[j];b.P[j]=lerp3([p[0]+d[0],p[1],p[2]+d[2]],b.P[j],k);b.W[j]=qslerp(o.W[j],b.W[j],k)}b.finish(dt)};

// ---------- what is heard, and the turf that comes up. Recordings only, the same ones and the same levels as the lab
const ok=()=>typeof AC!=='undefined'&&AC&&typeof BUS!=='undefined'&&BUS&&AC.state==='running';
function play(k,i,v,o={}){if(!ok()||v<.004)return;const cr=typeof CRB!=='undefined'&&CRB.buf.has(k),L=cr?[CRB.buf.get(k)]:SFXB.buf.get(k);if(!L||!L.length)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=L[i%L.length];s.playbackRate.value=(o.rate||1)*(1+(Math.random()-.5)*.04);g.gain.value=v;let out=cr?(o.to||BUS.duck||BUS.crowd):BUS.sfx;if(o.p){const q=AUDI.spot(o.p[0],o.p[1],o.p[2],1.4);if(q)out=q}s.connect(g);g.connect(out);s.start(AC.currentTime+(o.at||0),o.skip||0)}
const hush=(v,t=.07)=>{if(ok()&&BUS.duck)BUS.duck.gain.setTargetAtTime(v,AC.currentTime,t)},buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
function once(J,k,f){if(!J.ev[k]){J.ev[k]=1;f()}}
function events(J,him,t){const{V,divot,scuff,act}=X,T_=J.tr,wt=SET.weight,great=J.kind==='great',me=act(J.c),w=[-J.l[0]*J.s,-J.l[1]*J.s],far=k=>[w[0]*k,w[1]*k],ft=()=>him.b.P[R.ix['foot'+T_.lead]];
  const own=me&&!me.rag;
  once(J,'effort',()=>play('gm_effort',4,.30,{at:.05}));
  if(t>=PL-.01&&own)once(J,'plant',()=>{play('gm_cut',0,1.15,{skip:.03,rate:.94});play('gm_step',3,1.0,{rate:.78});play('gm_pads',5,.22,{at:.03});const f=me.b.P[R.ix[J.s>0?'footR':'footL']];divot(f[0],f[2],14,[J.f[0]*1.6+w[0]*2.2,J.f[1]*1.6+w[1]*2.2],1);scuff(f[0],f[2],.55,.25);V.jjV=(V.jjV||0)-1.15*SET.shake;V.hit=Math.max(V.hit,.42*SET.shake);buzz(18)});
  if(t>=T_.bite+.02)once(J,'push',()=>play('gm_step',9,1.1,{p:[him.x,.1,him.z]}));
  if(t>=T_.land-.01)once(J,'land',()=>{const f=ft();play('gm_step',3,1.5,{p:[f[0],.1,f[2]],rate:.9});divot(f[0],f[2],6,far(1.2),.8)});
  if(t>=T_.going)once(J,'slip',()=>{const f=ft();play('gm_cut',4,3.8,{p:[f[0],.1,f[2]],skip:.03,rate:1.06});play(great?'gm_hurt':'gm_grunt',great?4:0,2.4,{p:[him.x,1.4,him.z],at:.07});divot(f[0],f[2],22,far(3.2),1.05);scuff(f[0],f[2],.8,.4);if(great){hush(.42,.05);play('ooh',0,.42,{at:.04,skip:.30,to:BUS_()})}else play('ooh',0,.35,{at:.1,skip:.2})});
  if(great){if(t>T_.going&&t<T_.going+.16&&Math.random()<.6){const f=ft();divot(f[0],f[2],3,far(3),.8)}
    if(t>=T_.hit)once(J,'hit',()=>{const p=him.b.P[0],q=[p[0],.15,p[2]],m=(wt-.5)/1.1;play('gm_ground',7,4.2*mix(.75,1.15,m),{p:q,rate:mix(1.08,.88,m)});play('gm_ground',6,1.15*wt,{rate:.86});play('gm_pads',0,2.0,{p:q,at:.01,skip:.10});play('gm_grunt',10,2.4,{p:[p[0],.3,p[2]],at:.04,rate:.94});divot(p[0],p[2],18+14*wt|0,far(1.2),.9);scuff(p[0],p[2],1.1,.35);him.o[10]=Math.min(1,him.o[10]+.3);X.S.PPact(him);if(own){V.hit=Math.max(V.hit,.20*wt*SET.shake);V.jjV=(V.jjV||0)-.28*wt*SET.shake}buzz(28)});
    // the thud gets its own moment. Then your head comes round and the place goes up
    if(t>=T_.hit+.13)once(J,'roar',()=>{hush(1,.03);play('roar',0,1.2,{skip:.20});play('pop',0,1.0,{at:.03,skip:.30});JK.won&&JK.won(J)});
    if(J.thud==null){const e=T_.ev.find(e=>e[0]>T_.hit+.05&&e[1]===2&&e[2]>.8);J.thud=e?e[0]:99}if(t>=J.thud)once(J,'helm',()=>play('gm_pads',7,.7,{p:him.b.P[R.ix.head],rate:.9}))}
  else if(t>=T_.going+.14)once(J,'hand',()=>{const p=him.b.P[R.ix['hand'+(T_.lead==='L'?'R':'L')]];play('gm_ground',0,2.0,{p:[p[0],.1,p[2]],skip:.04});JK.won&&JK.won(J)})}
const BUS_=()=>typeof BUS!=='undefined'&&BUS?BUS.crowd:null;

// ---------- the shake: you sink, chop your feet and rock him side to side before you pick one
/** man: whoever is coming at you, or null. Called after the run has posed the body */
JK.shake=(a,man,dt)=>{const H=JK.SH,J=JK.live(a.e),T=J?J.t:0,g=man?Math.hypot(man.x-a.x,man.z-a.z):99,on=!J&&g<13.2&&a.sp>3,to=on?sm(13.2,10.8,g):J&&!a.rag?mix(1,0,sm(.42,.95,T)):0;H.k+=(to-H.k)*damp(on?9:12,dt);if(on)H.a+=dt*2*PI*1.85;
  const sell=J?J.s*(1.25*sm(0,.09,T)*sm(.25,.16,T)-.95*sm(.17,.30,T)*sm(.85,.42,T)):cl(Math.sin(H.a)*1.35,-1,1);H.s+=(sell-H.s)*damp(J?24:26,dt);H.d=H.k*(J?1+.35*sm(.06,.20,T)*sm(.50,.30,T):1);if(a.run)a.run.k.stride=mix(.82,.60,H.k*(J?0:1));sink(a,H.d*(JK.full?1:.34*(J?sm(.14,0,T):1)),H.s)};
function sink(a,k,hs){const ix=R.ix,b=a.b;if(k<.004||a.rag||!a.run||!a.run.live)return;const z=b.size,yw=a.yaw,fw=[Math.sin(yw),0,Math.cos(yw)],lf=[Math.cos(yw),0,-Math.sin(yw)],s=-hs;
  const feet={};for(const S_ of'LR')feet[S_]={p:b.P[ix['foot'+S_]].slice(),w:b.W[ix['foot'+S_]],t:b.W[ix['toe'+S_]]};
  const tilt=qmul(qax(fw,s*.46*k),qmul(qax(lf,.30*k),qax([0,1,0],-s*.42*k))),id=[0,0,0,1],am={hips:.26,spine1:.52,spine2:.82,neck:.50,head:.10},A={},P0=b.P.map(p=>p.slice()),low=.215*k*z,side=.15*s*k*z;
  for(let c=0;c<R.NC;c++){const n=R.CB[c],i=R.cb[c];if(/^(thigh|shin|foot|toe)/.test(n))continue;A[i]=qslerp(id,tilt,am[n]??1);if(!c)b.P[0]=[P0[0][0]-lf[0]*side-fw[0]*.10*k,P0[0][1]-low,P0[0][2]-lf[2]*side-fw[2]*.10*k];else{const p=R.cb[R.cp[c]];b.P[i]=add(b.P[p],qrot(A[p],sub(P0[i],P0[p])))}b.W[i]=qmul(A[i],b.W[i])}
  const C_=a.run.carry,ch=ix.chest;if(C_&&C_.position){const p=add(b.P[ch],qrot(tilt,sub(C_.position,P0[ch]))),q=qmul(tilt,C_.rotation);X.ball(a,p,q)}
  for(const S_ of'LR'){const sg=S_==='L'?1:-1,th=ix['thigh'+S_],f=feet[S_];b.P[th]=add(b.P[0],qrot(A[0],sub(P0[th],P0[0])));b.W[th]=qmul(A[0],b.W[th]);b.leg(S_);const wide=.115*k*sg,an=.085*z,t=[f.p[0]+lf[0]*wide,an+(f.p[1]-an)*(f.p[1]>an?1-.45*k:1),f.p[2]+lf[2]*wide];b.ik('leg',S_,t,1,qrot(qax([0,1,0],yw+sg*.22*k),[1,0,0]));fitted(b,S_,['thigh','shin','foot']);b.leg(S_);b.W[ix['foot'+S_]]=f.w;b.W[ix['toe'+S_]]=f.t;b.leg(S_);b.W[ix['toe'+S_]]=f.t}
  b.finish(1e-5)}

// ---------- your head: a neck, not a tripod. It has a top speed, it eases off as it arrives, and it comes back a touch past center
const looking=J=>{if(!J||J.off)return 0;const T_=J.tr,to=J.kind==='great'?T_.hit+.17:T_.going+.30;return J.t>=T_.going-.06&&J.t<to?1:0};
/** hp: where your head is. Adds to V: jl jp (turn and dip of the head), jj (the plant coming up through your legs) */
JK.head=(hp,dt)=>{const V=X.V,J=JK.J,L=looking(J);for(const k of['jl','jlV','jp','jpV','jj','jjV'])V[k]=V[k]||0;const mx=Math.min(SET.glance,J&&J.kind==='late'?50:180)*PI/180,top=SET.glanceSpeed*PI/180;let goal=0,gp=0;V.jL=L;
  if(J){const b=X.act(J.d).b,q=b.P[0],h=b.P[R.ix.head],aim=[mix(q[0],h[0],.45),mix(q[1],h[1],.45),mix(q[2],h[2],.45)],dx=aim[0]-hp[0],dz=aim[2]-hp[2],gd=Math.hypot(dx,dz);V.jd=Math.hypot(gd,aim[1]-hp[1]);goal=L*cl(cl(angD(V.yaw,Math.atan2(dz,dx)),-2.2,2.2),-mx,mx);gp=L*cl(Math.atan2(aim[1]-hp[1],gd)-V.pitch,-.62,.1)*.86}
  const w=cl(top/Math.max(.35,mx)*1.55,7,46),ze=L?1:.80,n=Math.max(1,Math.ceil(dt/.004)),h=dt/n;for(let i=0;i<n;i++){V.jlV+=(w*w*(goal-V.jl)-2*ze*w*V.jlV)*h;V.jlV=cl(V.jlV,-top,top);V.jl+=V.jlV*h;V.jpV+=(w*w*(gp-V.jp)-2*w*V.jpV)*h;V.jp+=V.jpV*h;V.jjV+=(-620*V.jj-30*V.jjV)*h;V.jj+=V.jjV*h}};
/** what the fake and the cut do to your view: roll, turn, nod, and how far you sink */
JK.view=J=>{const t=J.t,fake=sm(0,.10,t)*sm(.26,.15,t),cut=sm(.17,.30,t)*sm(.95,.45,t);return{roll:J.s*(-.115*fake+.135*cut),yaw:J.s*(.085*fake-.10*cut),pit:-.05*fake-.05*cut,dip:.05*sm(.08,.22,t)*sm(.48,.28,t)}};
