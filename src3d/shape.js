// Turns a player's build (height, weight, softness and so on) into weights for the body controls, and those weights into a mesh and a skeleton.
import * as T from 'three';import {R} from './rig.js';import {cl,mix,len,sub} from './m.js';
let H=null,BIN=null;const L={};export const LODS=['hero','l0','l1','l2','r0','r1'];export const TW=2048;
const TY={int16:Int16Array,int8:Int8Array,uint8:Uint8Array,uint16:Uint16Array};export const rd=a=>new TY[a[2]](BIN,a[0],a[1]);
export function shapeInit(h,bin){H=h;BIN=bin;for(const l of LODS){const o=H[l];L[l]={n:o.n,rows:Math.ceil(o.n/TW),p:rd(o.p),wd:rd(o.wd),ix:rd(o.ix),m:Object.fromEntries(Object.entries(o.m).map(([k,[a,b,c]])=>[k,[new Uint16Array(BIN,a,c),new Int16Array(BIN,b,c*3)]]))}}}
export const lodInfo=l=>L[l];
const vol=w=>{const c=H.cal,k=c.k,n=k.length,x=k.map(q=>w[q]||0);let v=c.v[0],i=1+n;for(let a=0;a<n;a++)v+=c.v[1+a]*x[a];for(let a=0;a<n;a++)for(let b=a;b<n;b++)v+=c.v[i++]*x[a]*x[b];return v};
const tall=w=>{const c=H.cal;let h=c.h0;c.k.forEach((k,i)=>h+=c.dh[i]*(w[k]||0));return h}; // decimetres, sole to crown
// ---- what each position usually looks like. Real players vary round these.
export const POS={
  QB:{ht:75,wt:220,fat:.35,belly:.12,frame:.1,arms:0,legs:.1,glute:.1,neck:.1},RB:{ht:70,wt:214,fat:.18,belly:.05,frame:.2,arms:.4,legs:.9,glute:.6,neck:.4},
  WR:{ht:72,wt:195,fat:.12,belly:0,frame:.05,arms:.1,legs:.1,glute:.1,neck:0},TE:{ht:77,wt:250,fat:.35,belly:.15,frame:.4,arms:.4,legs:.4,glute:.3,neck:.4},
  OT:{ht:78,wt:315,fat:.62,belly:.55,frame:.55,arms:.35,legs:.35,glute:.5,neck:.6},OG:{ht:76,wt:318,fat:.68,belly:.75,frame:.6,arms:.45,legs:.5,glute:.6,neck:.8},C:{ht:75,wt:305,fat:.66,belly:.7,frame:.55,arms:.4,legs:.5,glute:.55,neck:.8},
  DE:{ht:77,wt:270,fat:.32,belly:.15,frame:.55,arms:.6,legs:.45,glute:.35,neck:.6},DT:{ht:75,wt:312,fat:.62,belly:.8,frame:.65,arms:.6,legs:.6,glute:.6,neck:.9},
  LB:{ht:74,wt:236,fat:.26,belly:.08,frame:.4,arms:.45,legs:.5,glute:.35,neck:.5},CB:{ht:71,wt:192,fat:.1,belly:0,frame:0,arms:.1,legs:.2,glute:.1,neck:0},S:{ht:72,wt:205,fat:.15,belly:.02,frame:.15,arms:.25,legs:.3,glute:.2,neck:.2}};
const LB=2.2046;
/** p: ht inches, wt pounds, fat 0 cut to 1 soft, belly, frame, arms, legs, glute, neck, legL, armL, face, jaw, asym, padS, padL, loose, hem, plate */
export function solve(p){
  const g=k=>p[k]||0,fat=cl(p.fat??.3,0,1),base={frame:g('frame'),arms:g('arms'),legs:g('legs'),glute:g('glute'),neck:g('neck'),legL:g('legL'),armL:g('armL'),face:g('face'),jaw:g('jaw'),asym:g('asym'),padS:g('padS'),padL:g('padL'),loose:g('loose'),hem:g('hem'),plate:g('plate'),locS:g('locS')};
  const at=m=>{const w={...base};if(m>=0){w.heavy=m*(.25+1.25*fat);w.thick=m*(1.05-.95*fat);w.lean=0}else{w.lean=-m;w.heavy=w.thick=0}w.soft=cl(fat*1.05-.12*(m>0?m:0),0,1);w.belly=g('belly')*(.8+.35*Math.max(0,m));return w};
  const lbs=w=>{const z=p.ht*.254/tall(w);return vol(w)*z*z*z*mix(1.055,1.005,fat)*LB};let a=-1.5,b=2.4;for(let i=0;i<26;i++){const m=(a+b)/2;if(lbs(at(m))<p.wt)a=m;else b=m}
  const w=at((a+b)/2);return{w,size:p.ht*.254/tall(w),lbs:lbs(w),m:(a+b)/2}}
export function skeleton(w){const J=H.j.map(q=>[q[0],q[1]+.82,q[2]]);for(const k in H.dj){const x=w[k];if(!x)continue;const d=H.dj[k];for(let i=0;i<J.length;i++)for(let c=0;c<3;c++)J[i][c]+=d[i][c]*x}const i=R.ix;return{J,leg:len(sub(J[i.shinL],J[i.thighL]))+len(sub(J[i.footL],J[i.shinL]))}}
// ---- mesh: blended points with fresh normals, packed four shorts to a point
const buf={};
export function bake(l,w,out,slot){const o=L[l],n=o.n,b=buf[l]||(buf[l]={P:new Float32Array(n*3),N:new Float32Array(n*3)}),P=b.P,N=b.N;P.set(o.p);N.fill(0);
  for(const k in o.m){const x=w[k];if(!x)continue;const[id,d]=o.m[k];for(let i=0,j=0;i<id.length;i++,j+=3){const q=id[i]*3;P[q]+=d[j]*x;P[q+1]+=d[j+1]*x;P[q+2]+=d[j+2]*x}}
  const ix=o.ix,wd=o.wd;for(let t=0;t<ix.length;t+=3){const a=ix[t]*3,c=ix[t+1]*3,e=ix[t+2]*3,ux=P[c]-P[a],uy=P[c+1]-P[a+1],uz=P[c+2]-P[a+2],vx=P[e]-P[a],vy=P[e+1]-P[a+1],vz=P[e+2]-P[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(let k=0;k<3;k++){const q=wd[ix[t+k]]*3;N[q]+=x;N[q+1]+=y;N[q+2]+=z}}
  let r=slot*o.rows*TW*4;for(let i=0;i<n;i++,r+=4){const q=i*3,s=wd[i]*3;let x=N[s],y=N[s+1],z=N[s+2];const m=1/(Math.abs(x)+Math.abs(y)+Math.abs(z)||1);x*=m;y*=m;z*=m;if(z<0){const u=(1-Math.abs(y))*(x<0?-1:1);y=(1-Math.abs(x))*(y<0?-1:1);x=u}
    out[r]=P[q];out[r+1]=P[q+1];out[r+2]=P[q+2];out[r+3]=(Math.round((x*.5+.5)*255)<<8|Math.round((y*.5+.5)*255))-32768}}
export function shapeTex(l,slots){const o=L[l],d=new Int16Array(TW*o.rows*slots*4),t=new T.DataTexture(d,TW,o.rows*slots,T.RGBAIntegerFormat,T.ShortType);t.internalFormat='RGBA16I';t.minFilter=t.magFilter=T.NearestFilter;t.generateMipmaps=false;t.unpackAlignment=4;t.needsUpdate=true;return t}
export const GEAR={braceL:1,braceR:2,elbowL:4,elbowR:8,forearm:16,wrist:32,coach:64,towelF:128,towelB:256,roll:512,spat:1024,visor:2048,mouth:4096};
