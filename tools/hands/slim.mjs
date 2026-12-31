import{MeshoptSimplifier as S}from'meshoptimizer';import fs from'fs';await S.ready;const D='/home/claude/hand/',OUT=D+'lite/';fs.mkdirSync(OUT,{recursive:true});
const rd=(b,o,n,C)=>new C(b.buffer.slice(b.byteOffset+o,b.byteOffset+o+n*C.BYTES_PER_ELEMENT));
const W=(arrs)=>Buffer.concat(arrs.map(a=>{const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength);return b.length%4?Buffer.concat([b,Buffer.alloc(4-b.length%4)]):b}));
function compact(ix,n){const m=new Int32Array(n).fill(-1),k=[];const o=new Uint32Array(ix.length);for(let i=0;i<ix.length;i++){const v=ix[i];if(m[v]<0){m[v]=k.length;k.push(v)}o[i]=m[v]}return[o,k]}
const i16=(a,s)=>Int16Array.from(a,x=>Math.round(Math.max(-1,Math.min(1,x/s))*32767)),u16=a=>Uint16Array.from(a,x=>Math.round(Math.max(0,Math.min(1,x))*65535));
const pick=(a,k,c)=>{const o=new a.constructor(k.length*c);k.forEach((v,i)=>{for(let j=0;j<c;j++)o[i*c+j]=a[v*c+j]});return o};
const lo=(q,P,t,j)=>{const[r]=S.simplify(q,P,3,t*3,1,['ErrorAbsolute','Permissive']);j.lo=r.length;console.log('lo',r.length/3);return Uint16Array.from(r)};
{const j=JSON.parse(fs.readFileSync(D+'hand.json')),b=fs.readFileSync(D+'hand.bin'),n=j.nv;let o=0;const f=c=>{const a=rd(b,o,c,Float32Array);o+=c*4;return a};const p=f(n*3),nn=f(n*3),uv=f(n*2);const si=rd(b,o,n*4,Uint8Array);o+=n*4;const sw=f(n*4),vn=f(n);const ix=rd(b,o,j.nt*3,Uint32Array);
 // keep every knuckle: normals and veins count toward the error; the forearm can go coarser
 const at=new Float32Array(n*4);for(let i=0;i<n;i++){at[i*4]=nn[i*3];at[i*4+1]=nn[i*3+1];at[i*4+2]=nn[i*3+2];at[i*4+3]=vn[i]}
 const T=+process.argv[2]||44000;const[r,e]=S.simplifyWithAttributes(ix,p,3,at,4,[.012,.012,.012,.004],null,T*3,1,['ErrorAbsolute']);const[q,k]=compact(r,n);
 const P=pick(p,k,3),s=P.reduce((m,x)=>Math.max(m,Math.abs(x)),0);const SW=pick(sw,k,4),w8=new Uint8Array(SW.length);for(let i=0;i<k.length;i++){let t=0,m=0;for(let c=0;c<4;c++){w8[i*4+c]=Math.round(SW[i*4+c]*255);t+=w8[i*4+c];if(w8[i*4+c]>w8[i*4+m])m=c}w8[i*4+m]+=255-t}
 const out=W([i16(P,s),i16(pick(nn,k,3),1),u16(pick(uv,k,2)),pick(si,k,4),w8,u16(pick(vn,k,1)),k.length<65536?Uint16Array.from(q):q,lo(q,P,9000,j)]);fs.writeFileSync(OUT+'hand.bin',out);j.nv=k.length;j.nt=q.length/3;j.ps=s;fs.writeFileSync(OUT+'hand.json',JSON.stringify(j));console.log('hand',j.nv,j.nt,e,out.length)}
{const j=JSON.parse(fs.readFileSync(D+'ball.json')),b=fs.readFileSync(D+'ball.bin'),n=j.n;let o=0;const f=c=>{const a=rd(b,o,c,Float32Array);o+=c*4;return a};const p=f(n*3),nn=f(n*3),uv=f(n*2),sm=f(n*2),kd=f(n);const ix=rd(b,o,(b.length-o)/4,Uint32Array);
 const at=new Float32Array(n*6);for(let i=0;i<n;i++)at.set([nn[i*3],nn[i*3+1],nn[i*3+2],uv[i*2]*10,uv[i*2+1]*10,Math.min(sm[i*2],.01)*100],i*6);
 const[r,e]=S.simplifyWithAttributes(ix,p,3,at,6,[.006,.006,.006,.002,.002,.004],null,26000*3,1,['ErrorAbsolute']);const[q,k]=compact(r,n);const P=pick(p,k,3),s=P.reduce((m,x)=>Math.max(m,Math.abs(x)),0),U=pick(uv,k,2),us=U.reduce((m,x)=>Math.max(m,Math.abs(x)),0),M=pick(sm,k,2);
 const out=W([i16(P,s),i16(pick(nn,k,3),1),U,M,pick(kd,k,1),Uint16Array.from(q),lo(q,P,3000,j)]);fs.writeFileSync(OUT+'ball.bin',out);fs.writeFileSync(OUT+'ball.json',JSON.stringify({n:k.length,t:q.length/3,ps:s,lo:j.lo,HL:j.HL,R:j.R}));console.log('ball',k.length,q.length/3,e,us,out.length)}
