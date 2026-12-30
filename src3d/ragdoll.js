import {R} from './rig.js';import {cl,mix,sub,add,mul,mad,dot,cross,len,nrm,lerp3,qmul,qinv,qax,qrot,qslerp,qnorm,frame,qmat} from './m.js';
// position based ragdoll. Particles sit on the joints; rotations are rebuilt from them every frame.
const N=['pel','neck','head','shL','shR','elL','elR','haL','haR','hiL','hiR','knL','knR','foL','foR','toL','toR'];const I={};N.forEach((n,i)=>I[n]=i);
const RAD=[.15,.15,.15,.13,.13,.07,.07,.05,.05,.13,.13,.085,.085,.055,.055,.03,.03],MA=[3,2.4,1.1,1.6,1.6,.55,.55,.35,.35,2.2,2.2,1.1,1.1,.55,.55,.3,.3];
const J=['hips','neck','head','uaL','uaR','faL','faR','handL','handR','thighL','thighR','shinL','shinR','footL','footR','toeL','toeR'];
export class Rag{
  constructor(body,vel,vf){this.b=body;const ix=R.ix;this.ji=J.map(n=>ix[n]);this.p=this.ji.map((j,i)=>{const q=body.P[j].slice();if(i===2){const u=qrot(body.W[ix.head],[0,.11*body.size,.02]);return add(q,u)}return q});this.v=this.p.map((q,i)=>vf?vf(i,N[i],q):vel.slice());this.o=this.p.map(q=>q.slice());
    this.W0=body.W.map(q=>q.slice());this.P0=this.p.map(q=>q.slice());this.c=[];const D=(a,b,k=1,mn=1,mx=1)=>{const l=len(sub(this.p[I[a]],this.p[I[b]]));this.c.push([I[a],I[b],l*mn,l*mx,k])};
    const rl=(a,b)=>{const A=this.ji[I[a]],B=this.ji[I[b]];return len(sub(body.J[A],body.J[B]))*body.size};
    for(const[a,b]of[['pel','neck'],['pel','hiL'],['pel','hiR'],['hiL','hiR'],['neck','shL'],['neck','shR'],['shL','shR'],['hiL','neck'],['hiR','neck'],['pel','shL'],['pel','shR'],['hiL','shL'],['hiR','shR'],['hiL','shR'],['hiR','shL']])D(a,b,a==='pel'||a==='hiL'?1:.9,.97,1.03);
    D('neck','head',1);for(const s of['shL','shR'])D('head',s,.6,.82,1.12);D('head','pel',.5,.88,1.06);
    for(const s of'LR'){for(const[a,b]of[['sh','el'],['el','ha'],['hi','kn'],['kn','fo']]){const l=rl(a+s,b+s);this.c.push([I[a+s],I[b+s],l,l,1])}D('fo'+s,'to'+s);
      // joints cannot fold flat or bend backwards past straight
      const ul=rl('sh'+s,'el'+s)+rl('el'+s,'ha'+s),ll=rl('hi'+s,'kn'+s)+rl('kn'+s,'fo'+s);this.c.push([I['sh'+s],I['ha'+s],ul*.34,ul*.985,.8],[I['hi'+s],I['fo'+s],ll*.36,ll*.985,.8]);const ft=rl('kn'+s,'fo'+s);this.c.push([I['kn'+s],I['to'+s],ft*.92,ft*1.32,.5]);
      this.c.push([I['kn'+s],I['neck'],rl('hi'+s,'kn'+s)*.75,9,.4],[I['el'+s],I['pel'],.16,9,.3])}
    this.c.push([I.knL,I.knR,.15,1.0,.4],[I.foL,I.foR,.12,1.3,.3]);
    this.hin={};for(const s of'LR'){this.hin['a'+s]=this.hinge('sh'+s,'el'+s,'ha'+s)||[0,1,0];this.hin['l'+s]=this.hinge('hi'+s,'kn'+s,'fo'+s)||[1,0,0]}
    this.t=0;this.glue=[];this.grab=[];this.rest=0;this.hit=0}
  hinge(a,b,c){const p=this.p,h=cross(sub(p[I[b]],p[I[a]]),sub(p[I[c]],p[I[b]]));return len(h)>.004?nrm(h):null}
  // tone: how hard the muscles still hold the starting shape
  step(dt,others){dt=Math.min(dt,.034);this.t+=dt;const n=Math.max(1,Math.ceil(dt/.0085)),h=dt/n,p=this.p,v=this.v;let mxv=0;
    for(let s=0;s<n;s++){for(let i=0;i<p.length;i++){this.o[i]=p[i].slice();v[i][1]-=9.81*h;const d=1-.25*h;v[i][0]*=d;v[i][2]*=d;for(let k=0;k<3;k++)p[i][k]+=v[i][k]*h}
      for(let it=0;it<9;it++){for(const[a,b,mn,mx,k]of this.c){const A=p[a],B=p[b],x=B[0]-A[0],y=B[1]-A[1],z=B[2]-A[2],l=Math.sqrt(x*x+y*y+z*z)||1e-6;const t=l<mn?mn:l>mx?mx:l;if(t===l)continue;const e=(l-t)/l*k,wa=1/MA[a],wb=1/MA[b],w=wa+wb,ka=e*wa/w,kb=e*wb/w;A[0]+=x*ka;A[1]+=y*ka;A[2]+=z*ka;B[0]-=x*kb;B[1]-=y*kb;B[2]-=z*kb}
        for(const g of this.grab){if(this.t>g.t)continue;const A=p[g.i],B=g.o.p[g.j],d=sub(B,A),l=len(d)||1e-6;if(l>g.l){const e=(l-g.l)/l*.5;const wa=1/MA[g.i],wb=1/MA[g.j],w=wa+wb;for(let k=0;k<3;k++){A[k]+=d[k]*e*wa/w*1.6;B[k]-=d[k]*e*wb/w*1.2}}}
        if(it%3===0)for(const o of others){if(o===this)continue;this.coll(o)}
        for(let i=0;i<p.length;i++)if(p[i][1]<RAD[i])p[i][1]=RAD[i]}
      for(let i=0;i<p.length;i++){const q=p[i],o=this.o[i],g=q[1]<=RAD[i]+.004;for(let k=0;k<3;k++)v[i][k]=(q[k]-o[k])/h;if(g){const fr=Math.exp(-(i<3||i===9||i===10?5.2:7.5)*h),vy=v[i][1];if(vy>0)v[i][1]=vy*.35;v[i][0]*=fr;v[i][2]*=fr;if(vy<-1.5)this.hit=Math.max(this.hit,-vy*MA[i])}
        const sp=len(v[i]);if(sp>14)v[i]=mul(v[i],14/sp);if(i<3)mxv=Math.max(mxv,sp)}}
    this.sp=mxv;if(mxv<.25)this.rest+=dt;else this.rest=0;this.pose()}
  coll(o){const a=this.p,b=o.p;for(const i of[0,1,2,3,4,9,10,11,12,5,6])for(const j of[0,1,2,3,4,9,10,11,12]){const x=b[j][0]-a[i][0],y=b[j][1]-a[i][1],z=b[j][2]-a[i][2],m=RAD[i]+RAD[j],d=x*x+y*y+z*z;if(d<m*m&&d>1e-8){const l=Math.sqrt(d),e=(m-l)/l*.32;a[i][0]-=x*e;a[i][1]-=y*e;a[i][2]-=z*e;b[j][0]+=x*e;b[j][1]+=y*e;b[j][2]+=z*e}}}
  pose(){const b=this.b,p=this.p,W=b.W,P=b.P,ix=R.ix,Q=(n)=>p[I[n]];
    // torso frames from the hip and shoulder lines
    const JB=b.J,rf=(l,r,d,u)=>frame(nrm(sub(JB[ix[l]],JB[ix[r]])),nrm(sub(JB[ix[u]],JB[ix[d]])));
    const hf=qmul(frame(sub(Q('hiL'),Q('hiR')),sub(Q('neck'),Q('pel'))),qinv(rf('thighL','thighR','hips','neck'))),cf=qmul(frame(sub(Q('shL'),Q('shR')),sub(Q('neck'),Q('pel'))),qinv(rf('uaL','uaR','hips','neck')));
    W[0]=hf;P[0]=p[0].slice();const mid=lerp3(p[0],p[0],0);const set=(n,q)=>{const j=ix[n],pa=R.par[j];W[j]=q;P[j]=mad(P[pa],qrot(W[pa],sub(JB[j],JB[pa])),b.size)};
    set('spine1',qslerp(hf,cf,.25));set('spine2',qslerp(hf,cf,.6));set('chest',cf);set('neck',cf);
    const hu=nrm(sub(Q('head'),Q('neck'))),cu=qrot(cf,[0,1,0]),fw=qrot(cf,[0,0,1]);const hq=qmul(frame(hu,fw),qinv(frame(nrm(add(sub(JB[ix.head],JB[ix.neck]),[0,.11,.02])),[0,0,1])));W[ix.neck]=qslerp(cf,hq,.5);set('head',qslerp(cf,hq,.9));
    // line the chest up with where the shoulders really are
    for(const s of'LR'){set('clav'+s,cf);
      const S=Q('sh'+s),E=Q('el'+s),H=Q('ha'+s);let h=this.hinge('sh'+s,'el'+s,'ha'+s);if(h){if(dot(h,this.hin['a'+s])<0)h=mul(h,-1);this.hin['a'+s]=nrm(lerp3(this.hin['a'+s],h,.5))}h=this.hin['a'+s];const ua=ix['ua'+s];P[ua]=mad(P[ix['clav'+s]],qrot(cf,sub(JB[ua],JB[ix['clav'+s]])),b.size);
      const fa=ix['fa'+s],hd=ix['hand'+s],rel=qmul(qinv(this.W0[fa]),this.W0[hd]);W[ua]=qmul(frame(sub(E,S),h),qinv(R['uaF'+s]));W[fa]=qmul(frame(sub(H,E),h),qinv(R['faF'+s]));W[hd]=qmul(W[fa],rel);b.arm(s);
      const T=Q('hi'+s),K=Q('kn'+s),F=Q('fo'+s);let g=this.hinge('hi'+s,'kn'+s,'fo'+s);const lx=qrot(hf,[1,0,0]);if(!g||dot(g,lx)<0&&dot(g,this.hin['l'+s])<0)g=this.hin['l'+s];this.hin['l'+s]=nrm(lerp3(this.hin['l'+s],g,.5));g=this.hin['l'+s];const th=ix['thigh'+s],sh=ix['shin'+s],ft=ix['foot'+s],to=ix['toe'+s];P[th]=mad(P[0],qrot(hf,sub(JB[th],JB[0])),b.size);
      W[th]=qmul(frame(sub(K,T),g),qinv(R['thF'+s]));W[sh]=qmul(frame(sub(F,K),g),qinv(R['shF'+s]));W[ft]=qmul(frame(sub(Q('to'+s),F),g),qinv(frame(R['ftD'+s],[1,0,0])));W[to]=W[ft];b.leg(s)}
    // nothing may sink through the turf
    let lo=9;for(const n of['hips','chest','head','handL','handR','footL','footR','shinL','shinR','faL','faR'])lo=Math.min(lo,P[ix[n]][1]-(n==='hips'?.10:n==='chest'?.12:n==='head'?.06:.035));if(lo<0)for(const q of P)q[1]-=lo}
}
export const RI=I;
