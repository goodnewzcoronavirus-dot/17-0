()=>{const T=TH,V=T.Vector3,M=T.Matrix4,Q=T.Quaternion,D=Math.PI/180,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
// a real arm: shoulder where shoulders are, 30 cm to the elbow, 27 cm to the wrist. Eye space: x right, y up, -z ahead
const UA=.300,FA=.270;window.SHO=(s,turn)=>{const a=-turn*D,x=s*.195,z=.055;return new V(x*Math.cos(a)+z*Math.sin(a),-.245,-x*Math.sin(a)+z*Math.cos(a))};
const over=(x,lo,hi)=>x<lo?lo-x:x>hi?x-hi:0;
// how the wrist sits for an elbow at e, in degrees: flex (+ toward the palm), dev (+ toward the little finger), pro (turn of the forearm, 0 thumb up)
window.WA=(h,w,e,sh)=>{const J=h.J,p=J.wrist.clone().applyMatrix4(w),f=p.clone().sub(e).normalize(),d0=J.middle1.clone().sub(J.wrist).normalize(),b0=new V(0,0,1);b0.addScaledVector(d0,-b0.dot(d0)).normalize();const hd=d0.transformDirection(w),b=b0.transformDirection(w),th=new V().crossVectors(hd,b).multiplyScalar(h.sg);
 const fl=Math.atan2(f.dot(b),f.dot(hd))/D,dv=Math.asin(cl(f.dot(th),-1,1))/D;const u=sh.clone().sub(e);u.addScaledVector(f,-u.dot(f)).normalize();const t2=th.clone();t2.addScaledVector(f,-t2.dot(f)).normalize();const pr=Math.atan2(new V().crossVectors(u,t2).dot(f)*h.sg,u.dot(t2))/D;return{fl,dv,pr,p}};
window.JCOST=a=>{const c=x=>x*x;return c(over(a.fl,-38,30)/9)+c(over(a.dv,-12,20)/6)+c(over(a.pr,-70,80)/14)+.0006*c(a.fl)+.0016*c(a.dv)+.00012*c(a.pr)};
// where the elbow goes: swing it round the shoulder-to-wrist line until the wrist is happiest, staying low and near the ribs
window.ELB=(h,w,turn,want)=>{const s=-h.sg,sh=SHO(s,turn),p=h.J.wrist.clone().applyMatrix4(w),v=p.clone().sub(sh);let L=v.length();const far=UA+FA-.004;if(L>far){sh.addScaledVector(v.normalize(),L-far);L=far;v.copy(p).sub(sh)}const ax=v.clone().normalize(),a=(UA*UA-FA*FA+L*L)/(2*L),r=Math.sqrt(Math.max(0,UA*UA-a*a)),c=sh.clone().addScaledVector(ax,a);const dn=new V(0,-1,0);dn.addScaledVector(ax,-dn.dot(ax)).normalize();const sd=new V().crossVectors(ax,dn);let best=null;const pref=want??18;
 const ev=q=>{const e=c.clone().addScaledVector(dn,Math.cos(q)*r).addScaledVector(sd,Math.sin(q)*r),A=WA(h,w,e,sh);const out=Math.atan2(e.clone().sub(c).dot(new V(s,0,0)),e.clone().sub(c).dot(dn))/D;A.c=JCOST(A)+((out-pref)/32)**2;A.e=e;A.q=q;A.out=out;return A};
 for(let q=-2.2;q<=2.2;q+=.1){const A=ev(q);if(!best||A.c<best.c)best=A}for(let st=.05;st>.003;st*=.5)for(const q of[best.q-st,best.q+st]){const A=ev(q);if(A.c<best.c)best=A}return best};
// small steps downhill
window.MIN=(f,x,st,n=70)=>{let b=f(x),s=st.slice();for(let i=0;i<n;i++){let any=0;for(let k=0;k<x.length;k++)for(const g of[1,-1]){const o=x[k];x[k]=o+g*s[k];const c=f(x);if(c<b-1e-7){b=c;any=1;s[k]*=1.15}else x[k]=o}if(!any){s=s.map(q=>q*.6);if(s[0]<st[0]*.01)break}}return{x,b}};
return'arm ok'}
