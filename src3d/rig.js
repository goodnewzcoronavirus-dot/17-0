import {PI,cl,mix,sub,add,mul,mad,dot,cross,len,nrm,lerp3,qmul,qinv,qax,qrot,qslerp,qnorm,frame,twist,qft} from './m.js';
// 56 joint skeleton. The 22 body joints are driven by recorded motion, the 30 finger joints by grip poses.
export const R={};
const F=['thumb','index','middle','ring','pinky'];
export function rigInit(H,MJ,MB){
  R.H=H;R.NB=H.bones.length;R.name=H.bones;R.par=H.parent;R.ix={};H.bones.forEach((b,i)=>R.ix[b]=i);
  const j0=H.j.map(p=>[p[0],p[1]+.82,p[2]]),t0=H.tips.map(p=>[p[0],p[1]+.82,p[2]]);R.J=[j0,j0,j0,j0];R.tips=[t0,t0,t0,t0];
  R.M=MJ;R.CB=MJ._bones;R.cb=R.CB.map(b=>R.ix[b]);R.q16=new Int16Array(MB);R.NC=R.CB.length;R.ci={};R.CB.forEach((b,i)=>R.ci[b]=i);R.cp=MJ._parent.map(p=>p?R.ci[p]:-1);
  const j=(b,k=1)=>R.J[k][R.ix[b]];
  // curl axes for every finger joint, in rest space
  R.fing=[];
  for(const[s,sg,o]of[['L',1,0],['R',-1,6]]){
    const side=nrm(sub(j('index1'+s),j('pinky1'+s))),mid=nrm(sub(j('middle1'+s),j('hand'+s)));let palm=nrm(cross(side,mid));if(sg<0)palm=mul(palm,-1);
    // palm normal points out of the palm: check against the thumb, which sits on the palm side
    const th=sub(j('thumb3'+s),j('hand'+s));if(dot(palm,th)<0)palm=mul(palm,-1);
    R['palm'+s]=palm;R['side'+s]=side;R['mid'+s]=mid;R['handF'+s]=frame(mid,palm);
    F.forEach((f,i)=>{for(let k=1;k<4;k++){const b=R.ix[f+k+s],a=R.J[1][b],c=k<3?R.J[1][R.ix[f+(k+1)+s]]:R.tips[1][o+i],d=nrm(sub(c,a));let ax=i?nrm(cross(d,palm)):nrm(cross(d,nrm(add(mul(palm,.75),mul(side,-.75)))));R.fing.push({b,ax,i,k,s,spread:palm})}});
    // arm and leg hinges
    const ua=sub(j('fa'+s),j('ua'+s)),fa=sub(j('hand'+s),j('fa'+s));R['uaF'+s]=frame(ua,cross(ua,fa));R['faF'+s]=frame(fa,cross(ua,fa));R['uaD'+s]=nrm(ua);R['faD'+s]=nrm(fa);
    const t=sub(j('shin'+s),j('thigh'+s)),h=sub(j('foot'+s),j('shin'+s));R['thF'+s]=frame(t,[1,0,0]);R['shF'+s]=frame(h,[1,0,0]);
    R['ftD'+s]=nrm(sub(j('toe'+s),j('foot'+s)));
  }
  R.hipH=R.J.map(J=>J[0][1]);R.leg=R.J.map(J=>len(sub(J[R.ix.shinL],J[R.ix.thighL]))+len(sub(J[R.ix.footL],J[R.ix.shinL])));
}
export const newPose=()=>({q:new Float32Array(R.NC*4),r:[0,.95,0]});
export function setQ(P,i,q){const o=i*4,Q=P.q;Q[o]=q[0];Q[o+1]=q[1];Q[o+2]=q[2];Q[o+3]=q[3]}
export const getQ=(P,i)=>{const o=i*4,Q=P.q;return[Q[o],Q[o+1],Q[o+2],Q[o+3]]};
export function copyPose(a,b){a.q.set(b.q);a.r[0]=b.r[0];a.r[1]=b.r[1];a.r[2]=b.r[2]}
const S=1/32767;
export function sample(P,name,f){ // f in frames
  const m=R.M[name],n=m.n;let a,b,k;
  if(m.loop&&m.T){f=((f%n)+n)%n;a=Math.floor(f);b=(a+1)%n;k=f-a}
  else if(m.loop){const L=2*(n-1);f=((f%L)+L)%L;if(f>n-1)f=L-f;a=Math.min(n-2,Math.floor(f));b=a+1;k=f-a}
  else{f=cl(f,0,n-1);a=Math.min(n-2,Math.floor(f));b=a+1;k=f-a}
  const Q=R.q16,N=R.NC*4,oa=m.q/2+a*N,ob=m.q/2+b*N,q=P.q,k1=1-k;
  for(let i=0;i<N;i+=4){let d=Q[oa+i]*Q[ob+i]+Q[oa+i+1]*Q[ob+i+1]+Q[oa+i+2]*Q[ob+i+2]+Q[oa+i+3]*Q[ob+i+3];const s=d<0?-k*S:k*S,t=k1*S;let x=Q[oa+i]*t+Q[ob+i]*s,y=Q[oa+i+1]*t+Q[ob+i+1]*s,z=Q[oa+i+2]*t+Q[ob+i+2]*s,w=Q[oa+i+3]*t+Q[ob+i+3]*s;const l=1/Math.hypot(x,y,z,w);q[i]=x*l;q[i+1]=y*l;q[i+2]=z*l;q[i+3]=w*l}
  const ra=m.r/2+a*3,rb=m.r/2+b*3;for(let i=0;i<3;i++)P.r[i]=(Q[ra+i]*k1+Q[rb+i]*k)/4000;return P}
// blend b into a, optional per joint weights
export function blend(a,b,w,mask,root=true){if(w<=0)return;const A=a.q,B=b.q;for(let i=0,j=0;i<R.NC;i++,j+=4){const k=mask?w*mask[i]:w;if(k<=0)continue;let d=A[j]*B[j]+A[j+1]*B[j+1]+A[j+2]*B[j+2]+A[j+3]*B[j+3];const s=d<0?-k:k,t=1-k;let x=A[j]*t+B[j]*s,y=A[j+1]*t+B[j+1]*s,z=A[j+2]*t+B[j+2]*s,u=A[j+3]*t+B[j+3]*s;const l=1/(Math.hypot(x,y,z,u)||1);A[j]=x*l;A[j+1]=y*l;A[j+2]=z*l;A[j+3]=u*l}
  if(root){const k=mask?w*mask[0]:w;for(let i=0;i<3;i++)a.r[i]=mix(a.r[i],b.r[i],k)}}
export const maskOf=f=>Float32Array.from(R.CB,(b,i)=>f(b)?1:0);
// ---------- world pose of one body
export class Body{
  constructor(build=1,size=1,sk=null){this.k=build;this.size=size;this.W=new Array(R.NB);this.P=new Array(R.NB);this.J=sk?sk.J:R.J[build];this.lg=sk?sk.leg:R.leg[1];this.fing=new Float32Array(30);this.fT=new Float32Array(30);this.spread=[0,0];this.m=new Float32Array(R.NB*12);for(let i=0;i<R.NB;i++){this.W[i]=[0,0,0,1];this.P[i]=[0,0,0]}}
  // yaw only root + clip pose
  fk(P,x,y,z,yaw){const{W,J}=this,s=this.size,Y=qax([0,1,0],yaw),rt=this.lg/R.leg[1];
    const r=qrot(Y,[P.r[0]*rt*s,0,P.r[2]*rt*s]);this.P[0]=[x+r[0],y+P.r[1]*rt*s,z+r[2]];W[0]=qmul(Y,getQ(P,0));this.kids(P)}
  kids(P,from=1){const{W,J,size:s}=this;for(let c=from;c<R.NC;c++){const b=R.cb[c],p=R.cb[R.cp[c]];W[b]=qmul(W[p],getQ(P,c));const o=qrot(W[p],sub(J[b],J[p]));this.P[b]=mad(this.P[p],o,s)}}
  // re-solve positions below a joint after its rotation changed; children keep world rotation unless turned
  arm(s){const i=R.ix,J=this.J,z=this.size;const a=i['ua'+s],b=i['fa'+s],h=i['hand'+s];this.P[b]=mad(this.P[a],qrot(this.W[a],sub(J[b],J[a])),z);this.P[h]=mad(this.P[b],qrot(this.W[b],sub(J[h],J[b])),z)}
  leg(s){const i=R.ix,J=this.J,z=this.size;const a=i['thigh'+s],b=i['shin'+s],h=i['foot'+s],t=i['toe'+s];this.P[b]=mad(this.P[a],qrot(this.W[a],sub(J[b],J[a])),z);this.P[h]=mad(this.P[b],qrot(this.W[b],sub(J[h],J[b])),z);this.P[t]=mad(this.P[h],qrot(this.W[h],sub(J[t],J[h])),z)}
  // two bone IK. T target, pole = which way the hinge axis points (elbow or knee side)
  ik(kind,s,T,w,pole,handQ){if(w<=.002)return;const i=R.ix,J=this.J,z=this.size,A=kind==='arm'?i['ua'+s]:i['thigh'+s],B=kind==='arm'?i['fa'+s]:i['shin'+s],C=kind==='arm'?i['hand'+s]:i['foot'+s];
    const S_=this.P[A],l1=len(sub(J[B],J[A]))*z,l2=len(sub(J[C],J[B]))*z;let d=sub(T,S_),D=len(d);const mx=(l1+l2)*.998,mn=Math.abs(l1-l2)+.06;if(D>mx||D<mn){d=mul(nrm(d),cl(D,mn,mx));D=len(d);T=add(S_,d)}
    const n=nrm(d);let ax=pole?mad(pole,n,-dot(pole,n)):null;if(!ax||len(ax)<.05){const e=sub(this.P[B],S_),f=sub(this.P[C],this.P[B]);ax=cross(e,f);ax=mad(ax,n,-dot(ax,n))}ax=nrm(ax);
    const ca=cl((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1),an=Math.acos(ca);let dir=qrot(qax(ax,-an),n);if(kind!=='arm')dir=qrot(qax(ax,-an),n);
    const E=mad(S_,dir,l1),f2=sub(T,E),FA=kind==='arm'?R['uaF'+s]:R['thF'+s],FB=kind==='arm'?R['faF'+s]:R['shF'+s];
    const q1=qmul(frame(dir,ax),qinv(FA)),q2=qmul(frame(f2,ax),qinv(FB)),hw=this.W[C],w1=qslerp(this.W[A],q1,w),w2=qslerp(this.W[B],q2,w);const rel=qmul(qinv(this.W[B]),hw);
    this.W[A]=w1;this.W[B]=w2;if(kind==='arm'){this.arm(s);this.W[C]=handQ?qslerp(qmul(w2,rel),handQ,w):qmul(w2,rel)}else{this.leg(s)}}
  // hand orientation from finger direction and palm normal, in world space
  handQ(s,dir,palm){return qmul(frame(dir,palm),qinv(R['handF'+s]))}
  grip(s,c,th=c,sp=0){const o=s==='L'?0:15;for(let i=0;i<5;i++)for(let k=0;k<3;k++)this.fT[o+i*3+k]=(i?(Array.isArray(c)?c[i-1]:c)*[1.05,1.15,.8][k]:th*[.45,.5,.6][k]);this.spread[o?1:0]=sp}
  finish(dt=1){this.ok=true;const{W,P,J,size:z}=this,i=R.ix,k=1-Math.exp(-14*dt);
    for(let n=0;n<30;n++)this.fing[n]+=(this.fT[n]-this.fing[n])*k;
    for(const s of'LR'){const ua=i['ua'+s],uT=i['uaT'+s],fa=i['fa'+s],fT=i['faT'+s],h=i['hand'+s];
      // twist joints share the roll so the shoulder and wrist never candy-wrap
      const rel=qmul(qinv(W[i['clav'+s]]),W[ua]),tw=twist(rel,R['uaD'+s]);W[uT]=W[ua];P[uT]=mad(P[ua],qrot(W[ua],sub(J[uT],J[ua])),z);this['_u'+s]=qmul(W[ua],qslerp([0,0,0,1],qinv(tw),.55));
      const r2=qmul(qinv(W[fa]),W[h]),t2=twist(r2,R['faD'+s]);W[fT]=qmul(W[fa],qslerp([0,0,0,1],t2,.6));P[fT]=mad(P[fa],qrot(W[fa],sub(J[fT],J[fa])),z)}
    for(let n=0;n<30;n++){const f=R.fing[n],b=f.b,p=R.par[b];let q=qax(f.ax,this.fing[n]);if(f.k===1&&f.i){const sp=this.spread[n<15?0:1];if(sp)q=qmul(qax(f.spread,sp*(f.i-2.4)*(n<15?-1:1)),q)}W[b]=qmul(W[p],q);P[b]=mad(P[p],qrot(W[p],sub(J[b],J[p])),z)}
    for(let b=0;b<R.NB;b++)this.write(b,this.drawn(b),P[b])}
  /** the rotation joint b is drawn with. Upper arms give up part of their roll so the shoulder never wrings */
  drawn(b){return b===R.ix.uaL&&this._uL||b===R.ix.uaR&&this._uR||this.W[b]}
  write(b,q,p){const o=b*12,m=this.m,z=this.size,j=this.J[b],x=q[0],y=q[1],c=q[2],w=q[3];
      const a0=(1-2*(y*y+c*c))*z,a1=2*(x*y-c*w)*z,a2=2*(x*c+y*w)*z,b0=2*(x*y+c*w)*z,b1=(1-2*(x*x+c*c))*z,b2=2*(y*c-x*w)*z,c0=2*(x*c-y*w)*z,c1=2*(y*c+x*w)*z,c2=(1-2*(x*x+y*y))*z;
      m[o]=a0;m[o+1]=a1;m[o+2]=a2;m[o+3]=p[0]-(a0*j[0]+a1*j[1]+a2*j[2]);m[o+4]=b0;m[o+5]=b1;m[o+6]=b2;m[o+7]=p[1]-(b0*j[0]+b1*j[1]+b2*j[2]);m[o+8]=c0;m[o+9]=c1;m[o+10]=c2;m[o+11]=p[2]-(c0*j[0]+c1*j[1]+c2*j[2])}
}
