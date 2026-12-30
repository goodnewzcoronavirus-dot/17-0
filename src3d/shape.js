// Turns a player's build (height, weight, softness and so on) into weights for the body controls, and those weights into a mesh and a skeleton.
import * as T from 'three';import {R} from './rig.js';import {cl,mix,len,sub} from './m.js';
let H=null,BIN=null;const L={};export const LODS=['hero','l0','l1','l2','r0','r1'];export const TW=2048;
const TY={int16:Int16Array,int8:Int8Array,uint8:Uint8Array,uint16:Uint16Array};export const rd=a=>new TY[a[2]](BIN,a[0],a[1]);
export function shapeInit(h,bin,tp){H=h;BIN=bin;TP=tp;for(const l of LODS){const o=H[l];L[l]={n:o.n,rows:Math.ceil(o.n/TW),p:rd(o.p),wd:rd(o.wd),ix:rd(o.ix),m:Object.fromEntries(Object.entries(o.m).map(([k,[a,b,c]])=>[k,[new Uint16Array(BIN,a,c),new Int16Array(BIN,b,c*3)]]))}}}
export const lodInfo=l=>L[l];
// ---- sizes. Regressions over 4,082 men measured by the US Army (ANSUR II), nudged where linemen differ, then the mesh is
// taped at the same places and each region adjusted until the tape agrees.
let TP=null;const IN=2.54;
export const PARTS=[['neck','Neck'],['shoulder','Shoulder width'],['chest','Chest'],['waist','Waist'],['hip','Seat'],['thigh','Thigh'],['calf','Calf'],['bicep','Upper arm'],['forearm','Forearm'],['wrist','Wrist']];
const want=(ht,wt,s)=>{const f=TP.fit,h=Math.log(ht*IN/f.h),w=Math.log(wt/2.2046/f.w),o={};for(const k in f.f){const c=f.f[k];o[k]=Math.exp(c[0]+c[1]*h+c[2]*w+c[3]*s*f.sd)/IN}return o};
/** inches at every taped spot. adj holds the player's own differences in inches. */
export function sizes(p){const s=mix(-3,.6,cl(p.fat??.5,0,1)),w=want(p.ht,p.wt,s),g=k=>p[k]||0,o={neck:w.neckcircumference*(1.03+.07*g('neck')),chest:w.chestcircumference*(1.02+.02*g('frame')),chestW:w.chestbreadth*(1.10+.04*g('frame')),waist:w.waistcircumference*(1+.05*g('belly')),waistW:w.waistbreadth,hip:w.buttockcircumference*(1.01+.045*g('glute')),hipW:w.hipbreadth*(1+.02*g('glute')),thigh:w.thighcircumference*(1+.06*g('legs')),lthigh:w.lowerthighcircumference*(1+.05*g('legs')),calf:w.calfcircumference*(1+.06*g('legs')),ankle:w.anklecircumference,bicep:w.bicepscircumferenceflexed*(.99+.08*g('arms')),forearm:w.forearmcircumferenceflexed*(1+.05*g('arms')),wrist:w.wristcircumference,shoulder:w.bideltoidbreadth*(1.03+.045*g('frame'))};
  const a=p.adj||{};for(const k in a)if(o[k]){const r=1+a[k]/o[k];o[k]+=a[k];if(k==='thigh')o.lthigh*=1+(r-1)*.7;if(k==='chest')o.chestW*=1+(r-1)*.6;if(k==='waist')o.waistW*=1+(r-1)*.8;if(k==='hip')o.hipW*=1+(r-1)*.7;if(k==='calf')o.ankle*=1+(r-1)*.4}
  o.knee=(o.lthigh+o.calf)*.475;o.elbow=(o.bicep+o.forearm)*.45;return o}
const hullLen=P=>{P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const half=Q=>{const h=[];for(const p of Q){while(h.length>1){const a=h[h.length-2],b=h[h.length-1];if((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])<=0)h.pop();else break}h.push(p)}h.pop();return h},A=half(P).concat(half(P.slice().reverse()));let l=0;for(let i=0;i<A.length;i++){const a=A[i],b=A[(i+1)%A.length];l+=Math.hypot(a[0]-b[0],a[1]-b[1])}return l};
// dm on the unscaled mesh to inches on the man
function tape(n,w,z,wide){const t=TP.tape[n],m=t.b.length/2,P=[];const x=Float64Array.from(t.b);for(const k in t.d){const q=w[k];if(!q)continue;const d=t.d[k];for(let i=0;i<x.length;i++)x[i]+=d[i]*q}for(let i=0;i<m;i++)P.push([x[i*2],x[i*2+1]]);const g=hullLen(P)*10*z/IN;if(!wide)return g;let a=1e9,b=-1e9;for(const p of P){a=Math.min(a,p[0]);b=Math.max(b,p[0])}return[g,(b-a)*10*z/IN]}
function span(w,z){const t=TP.sh,x=t.b.slice();for(const k in t.d){const q=w[k];if(q)for(let i=0;i<x.length;i++)x[i]+=t.d[k][i]*q}return(Math.max(...x)-Math.min(...x))*10*z/IN}
export function measure(w,z){const o={shoulder:span(w,z)};for(const n in TP.tape){if(/^(chest|waist|hip)$/.test(n)){const[g,b]=tape(n,w,z,1);o[n]=g;o[n+'W']=b}else o[n]=tape(n,w,z)}return o}
const tall=w=>{let h=TP.h0;for(const k in TP.dh)h+=TP.dh[k]*(w[k]||0);return h}; // decimetres, sole to crown
export const POS={
  QB:{ht:75,wt:220,fat:.45},RB:{ht:70,wt:214,fat:.25,legs:.5,arms:.3},WR:{ht:72,wt:195,fat:.2},TE:{ht:77,wt:250,fat:.35,arms:.2},
  OT:{ht:78,wt:315,fat:.45,belly:.2},OG:{ht:77,wt:318,fat:.5,belly:.3},C:{ht:75,wt:305,fat:.5,belly:.3},DE:{ht:77,wt:270,fat:.25,arms:.4},DT:{ht:75,wt:312,fat:.5,belly:.35,arms:.3},LB:{ht:74,wt:236,fat:.25,arms:.2},CB:{ht:71,wt:192,fat:.15},S:{ht:72,wt:205,fat:.2}};
const CLO=['padS','padL','loose','hem','plate','locS'],SH=['legL','armL','face','jaw','asym'];
/** p: ht inches, wt pounds, fat 0 cut to 1 soft; belly frame arms legs glute neck as leanings from average; adj inches by part */
export function solve(p){const G=sizes(p),w={},bmi=p.wt*703/p.ht/p.ht;for(const k of[...SH,...CLO])w[k]=p[k]||0;w.belly=cl((p.belly||0)*cl((bmi-26)/9,0,1.3),-.2,1.3);w.lean=cl(1-(bmi-26)/11.5+(.5-(p.fat??.5))*.3,-.12,1);w.trap=.3*(p.neck||0);const z=p.ht*.254/tall(w),K=TP.map,sl={};let m;
  for(let it=0;it<9;it++){m=measure(w,z);if(it===0||it===4)for(const n in K){const k=K[n],o=w[k]||0;w[k]=o+.6;const a=n==='shoulder'?span(w,z):/W$/.test(n)?tape(n.slice(0,-1),w,z,1)[1]:tape(n,w,z);w[k]=o;sl[n]=Math.max((a-m[n])/.6,.05)}
    for(const n in K)w[K[n]]=cl((w[K[n]]||0)+(G[n]-m[n])/sl[n]*.85,-6,6)}
  m=measure(w,z);return{w,size:z,goal:G,tape:m}}
export function skeleton(w){const J=H.j.map(q=>[q[0],q[1]+.82,q[2]]);for(const k in H.dj){const x=w[k];if(!x)continue;const d=H.dj[k];for(let i=0;i<J.length;i++)for(let c=0;c<3;c++)J[i][c]+=d[i][c]*x}const i=R.ix;return{J,leg:len(sub(J[i.shinL],J[i.thighL]))+len(sub(J[i.footL],J[i.shinL]))}}
// ---- mesh: blended points with fresh normals, packed four shorts to a point
const buf={};
export function bake(l,w,out,slot){const o=L[l],n=o.n,b=buf[l]||(buf[l]={P:new Float32Array(n*3),N:new Float32Array(n*3)}),P=b.P,N=b.N;P.set(o.p);N.fill(0);
  for(const k in o.m){const x=w[k];if(!x)continue;const[id,d]=o.m[k];for(let i=0,j=0;i<id.length;i++,j+=3){const q=id[i]*3;P[q]+=d[j]*x;P[q+1]+=d[j+1]*x;P[q+2]+=d[j+2]*x}}
  const ix=o.ix,wd=o.wd;for(let t=0;t<ix.length;t+=3){const a=ix[t]*3,c=ix[t+1]*3,e=ix[t+2]*3,ux=P[c]-P[a],uy=P[c+1]-P[a+1],uz=P[c+2]-P[a+2],vx=P[e]-P[a],vy=P[e+1]-P[a+1],vz=P[e+2]-P[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(let k=0;k<3;k++){const q=wd[ix[t+k]]*3;N[q]+=x;N[q+1]+=y;N[q+2]+=z}}
  let r=slot*o.rows*TW*4;for(let i=0;i<n;i++,r+=4){const q=i*3,s=wd[i]*3;let x=N[s],y=N[s+1],z=N[s+2];const m=1/(Math.abs(x)+Math.abs(y)+Math.abs(z)||1);x*=m;y*=m;z*=m;if(z<0){const u=(1-Math.abs(y))*(x<0?-1:1);y=(1-Math.abs(x))*(y<0?-1:1);x=u}
    out[r]=P[q];out[r+1]=P[q+1];out[r+2]=P[q+2];out[r+3]=(Math.round((x*.5+.5)*255)<<8|Math.round((y*.5+.5)*255))-32768}}
export function shapeTex(l,slots){const o=L[l],d=new Int16Array(TW*o.rows*slots*4),t=new T.DataTexture(d,TW,o.rows*slots,T.RGBAIntegerFormat,T.ShortType);t.internalFormat='RGBA16I';t.minFilter=t.magFilter=T.NearestFilter;t.generateMipmaps=false;t.unpackAlignment=4;t.needsUpdate=true;return t}
export const GEAR={braceL:1,braceR:2,elbowL:4,elbowR:8,forearm:16,wrist:32,coach:64,towelF:128,towelB:256,roll:512,spat:1024,visor:2048,mouth:4096,base:8192};
