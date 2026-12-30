// small flat-array math kit: quaternions are [x,y,z,w]
export const PI=Math.PI,YD=.9144;
export const cl=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,k)=>a+(b-a)*k,sm=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)};
export const damp=(k,dt)=>1-Math.exp(-k*dt),angD=(a,b)=>{let d=(b-a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return d};
export const v3=(x=0,y=0,z=0)=>[x,y,z];
export const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],mad=(a,b,k)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(a[0],a[1],a[2]),nrm=a=>{const l=len(a)||1e-9;return[a[0]/l,a[1]/l,a[2]/l]},lerp3=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)];
export const qmul=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
export const qinv=a=>[-a[0],-a[1],-a[2],a[3]],qax=(ax,an)=>{const s=Math.sin(an/2);return[ax[0]*s,ax[1]*s,ax[2]*s,Math.cos(an/2)]};
export const qrot=(q,v)=>{const x=q[0],y=q[1],z=q[2],w=q[3],tx=2*(y*v[2]-z*v[1]),ty=2*(z*v[0]-x*v[2]),tz=2*(x*v[1]-y*v[0]);return[v[0]+w*tx+y*tz-z*ty,v[1]+w*ty+z*tx-x*tz,v[2]+w*tz+x*ty-y*tx]};
export const qnorm=q=>{const l=Math.hypot(q[0],q[1],q[2],q[3])||1;return[q[0]/l,q[1]/l,q[2]/l,q[3]/l]};
export const qslerp=(a,b,t)=>{let d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3],s=1;if(d<0){d=-d;s=-1}if(d>.9995)return qnorm([mix(a[0],b[0]*s,t),mix(a[1],b[1]*s,t),mix(a[2],b[2]*s,t),mix(a[3],b[3]*s,t)]);const th=Math.acos(d),k=1/Math.sin(th),A=Math.sin((1-t)*th)*k,B=Math.sin(t*th)*k*s;return[a[0]*A+b[0]*B,a[1]*A+b[1]*B,a[2]*A+b[2]*B,a[3]*A+b[3]*B]};
export const qeuler=(x,y,z)=>qmul(qmul(qax([0,1,0],y),qax([1,0,0],x)),qax([0,0,1],z));
// rotation matrix columns -> quaternion
export const qmat=(X,Y,Z)=>{const m00=X[0],m10=X[1],m20=X[2],m01=Y[0],m11=Y[1],m21=Y[2],m02=Z[0],m12=Z[1],m22=Z[2],t=m00+m11+m22;let s;
  if(t>0){s=.5/Math.sqrt(t+1);return[(m21-m12)*s,(m02-m20)*s,(m10-m01)*s,.25/s]}
  if(m00>m11&&m00>m22){s=2*Math.sqrt(1+m00-m11-m22);return[.25*s,(m01+m10)/s,(m02+m20)/s,(m21-m12)/s]}
  if(m11>m22){s=2*Math.sqrt(1+m11-m00-m22);return[(m01+m10)/s,.25*s,(m12+m21)/s,(m02-m20)/s]}
  s=2*Math.sqrt(1+m22-m00-m11);return[(m02+m20)/s,(m12+m21)/s,.25*s,(m10-m01)/s]};
export const frame=(d,h)=>{const X=nrm(d);let Y=mad(h,X,-dot(h,X));if(len(Y)<1e-5)Y=Math.abs(X[1])<.9?cross(X,[0,1,0]):cross(X,[1,0,0]);Y=nrm(Y);return qmat(X,Y,cross(X,Y))};
// shortest rotation from a to b
export const qft=(a,b)=>{a=nrm(a);b=nrm(b);const d=dot(a,b);if(d<-.9999){const o=Math.abs(a[0])<.9?[1,0,0]:[0,1,0];return qax(nrm(cross(a,o)),PI)}const c=cross(a,b);return qnorm([c[0],c[1],c[2],1+d])};
export const twist=(q,ax)=>{const p=dot(q,ax);return qnorm([ax[0]*p,ax[1]*p,ax[2]*p,q[3]||1e-9])};
let _s=7;export const seedR=s=>{_s=s||7},sr=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};
