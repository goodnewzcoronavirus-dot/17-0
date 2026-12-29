// Gridiron Retro: 3D Mode. Loaded only when the 3D Mode setting is on.
// It never changes the game itself: the same play engine runs underneath, this file just draws it in 3D
// (first person from the quarterback, third person for the runner) and maps input to it.
(function(){
'use strict';
const M=window.M3D=window.M3D||{};
let T3,R=null,SC=null,CAM=null,VM=null,S={},ready=false,failed=false;
const PI=Math.PI,cl=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,k)=>a+(b-a)*k,sm=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const damp=(k,dt)=>1-Math.exp(-k*dt),angD=(a,b)=>{let d=(b-a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return d};
let sd=7;const sr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
const FCX=60,FCZ=26.665,REDUCE=(()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}})();
const COARSE=(()=>{try{return matchMedia('(pointer:coarse)').matches}catch(e){return false}})();
// quality: 2 Ultra, 1 High, 0 Smooth. It steps down by itself if the phone can't keep up.
const BIG=(()=>{try{return Math.min(screen.width,screen.height)>=402&&devicePixelRatio>=3}catch(e){return false}})();
const Q={lvl:COARSE?(BIG?2:1):2,scale:1,acc:0,n:0,hold:0};
try{const q=+localStorage.getItem('gridiron_3dq');if(localStorage.getItem('gridiron_3dq')!=null&&q>=0&&q<=2)Q.lvl=q}catch(e){}
const inj=(fs,c)=>fs.replace('void main() {',()=>c+'\nvoid main() {');
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=(c,srgb=true,rep)=>{const t=new T3.CanvasTexture(c);if(srgb)t.encoding=T3.sRGBEncoding;t.anisotropy=Q.lvl?8:4;if(rep){t.wrapS=t.wrapT=T3.RepeatWrapping}return t};
// real assets: rigged hands, motion recordings and photo-scanned materials (credits in a3/CREDITS.txt)
const A3={ok:false,t:{}};
M.assets=(async()=>{const v='?v='+(window.M3V_||'1'),bs='a3/',[j,b]=await Promise.all([fetch(bs+'pack.json'+v).then(r=>{if(!r.ok)throw 0;return r.json()}),fetch(bs+'pack.bin'+v).then(r=>r.arrayBuffer())]);A3.j=j;A3.b=b;
  await Promise.all(['folds','grass','cloth','leather','concrete'].map(k=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{A3.t[k]=i;ok()};i.onerror=no;i.src=bs+k+'.jpg'+v})));A3.ok=true})();M.assets.catch(()=>{});
const scan=(k,rep=true)=>{const t=new T3.Texture(A3.t[k]);t.anisotropy=Q.lvl>1?16:Q.lvl?8:4;if(rep)t.wrapS=t.wrapT=T3.RepeatWrapping;t.needsUpdate=true;return t};
const SCAN={},scn=k=>SCAN[k]||(SCAN[k]=scan(k,k!=='folds'));
const FONT='"Saira Condensed","Arial Narrow",Impact,sans-serif';

// ================= BODY: one skinned mesh per player, lofted from anatomical cross sections =================
const B={hips:0,spine:1,chest:2,neck:3,head:4,LU:5,LF:6,LH:7,RU:8,RF:9,RH:10,LT:11,LS:12,LFt:13,RT:14,RS:15,RFt:16};
const BPOS=[[0,1,0],[0,1.16,0],[0,1.38,0],[0,1.7,0],[.01,1.78,0],[0,1.62,-.25],[0,1.3,-.27],[0,1.02,-.275],[0,1.62,.25],[0,1.3,.27],[0,1.02,.275],[0,.97,-.11],[0,.53,-.115],[-.01,.1,-.115],[0,.97,.11],[0,.53,.115],[-.01,.1,.115]];
const BPAR=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15];
const L1=.32,L2=.282;
// atlas regions, y down: x,y,w,h
const sw=(i,j)=>[.5+i*.0625,.75+j*.0625,.0625,.0625];
const AT={jer:[0,0,1,.5],helm:[0,.5,.5,.25],pant:[.5,.5,.25,.25],sock:[.75,.5,.25,.25],slv:[0,.75,.25,.25],arm:[.25,.75,.25,.25],face:[.75,.75,.25,.25],glove:sw(0,0),shoe:sw(1,0),mask:sw(2,0),visor:sw(3,0),strap:sw(0,1),dark:sw(1,1),belt:sw(2,1),pad:sw(3,1),sole:sw(0,2),cuff:sw(1,2),tape:sw(2,2)};
function geoB(){return{p:[],n:[],u:[],c:[],si:[],sw:[],ix:[]}}
// grid of points -> smooth surface. pts[r][c] = {p:[x,y,z],w:[[bone,weight]..],ao}
function addGrid(g,pts,reg,wrap,uvf){const A=AT[reg],r=pts.length,c=pts[0].length,b0=g.p.length/3,pos=[];
  for(let i=0;i<r;i++)for(let j=0;j<c;j++){const q=pts[i][j];pos.push(q.p);g.p.push(...q.p);let u=j/(c-1),v=i/(r-1);if(uvf)[u,v]=uvf(q.p,u,v,i,j);u=.012+u*.976;v=.012+v*.976;g.u.push(A[0]+u*A[2],1-(A[1]+v*A[3]));const ao=q.ao??1;g.c.push(ao,ao,ao);
    const w=q.w.slice(0,4);let s=0;for(const x of w)s+=x[1];for(let k=0;k<4;k++){g.si.push(w[k]?w[k][0]:0);g.sw.push(w[k]?w[k][1]/s:0)}}
  let cx=0,cy=0,cz=0;for(const q of pos){cx+=q[0];cy+=q[1];cz+=q[2]}cx/=pos.length;cy/=pos.length;cz/=pos.length;
  const tris=[];let vol=0;const nr=pos.map(()=>[0,0,0]);
  for(let i=0;i<r-1;i++)for(let j=0;j<c-1;j++){const a=i*c+j,b=a+c,d=a+1,e=b+1;tris.push([a,b,d],[d,b,e])}
  for(const t of tris){const[a,b,d]=t.map(k=>pos[k]),ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;t.n=[x,y,z];vol+=x*(a[0]-cx)+y*(a[1]-cy)+z*(a[2]-cz)}
  const f=vol<0?-1:1;for(const t of tris){for(const k of t){nr[k][0]+=t.n[0]*f;nr[k][1]+=t.n[1]*f;nr[k][2]+=t.n[2]*f}if(f<0)g.ix.push(b0+t[0],b0+t[2],b0+t[1]);else g.ix.push(b0+t[0],b0+t[1],b0+t[2])}
  if(wrap)for(let i=0;i<r;i++){const a=nr[i*c],b=nr[i*c+c-1];for(let k=0;k<3;k++)a[k]=b[k]=a[k]+b[k]}
  for(const q of nr){const l=Math.hypot(...q)||1;g.n.push(q[0]/l,q[1]/l,q[2]/l)}}
// horizontal rings: [y, front, back, side, x, z, exponent, ao]
const catm=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
function dense(R,m){if(m<2)return R;const o=[];for(let i=0;i<R.length-1;i++)for(let k=0;k<m;k++){const t=k/m,a=R[Math.max(0,i-1)],b=R[i],c=R[i+1],d=R[Math.min(R.length-1,i+2)],q=[];for(let n=0;n<8;n++){const df=[0,0,0,0,0,0,2,1][n],f=x=>x[n]??df;q[n]=n===0?mix(b[0],c[0],t):n<4?cl(catm(f(a),f(b),f(c),f(d),t),Math.min(f(b),f(c))*.9,Math.max(f(b),f(c))*1.08):n<6?catm(f(a),f(b),f(c),f(d),t):mix(f(b),f(c),t)}o.push(q)}o.push(R[R.length-1]);return o}
function loftY(g,rings,seg,reg,wf,uvf,relief){if(Q.lvl)rings=dense(rings,2);const pts=rings.map(q=>{const[y,f,b,s,x=0,z=0,e=2,ao=1]=q,row=[];for(let j=0;j<=seg;j++){const a=j/seg*2*PI,sx=Math.sin(a),cz=Math.cos(a),k=2/e,X=Math.sign(sx)*Math.pow(Math.abs(sx),k),Z=Math.sign(cz)*Math.pow(Math.abs(cz),k);const m=relief?1+relief(a,y):1;row.push({p:[x+X*(X>0?f:b)*m,y,z+Z*s*m],w:wf(y),ao})}return row});addGrid(g,pts,reg,true,uvf)}
function tube(g,path,rad,seg,reg,w){const pts=[];for(let i=0;i<path.length;i++){const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];let d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)||1;d=d.map(v=>v/l);const up=Math.abs(d[1])>.9?[1,0,0]:[0,1,0];let u=[d[1]*up[2]-d[2]*up[1],d[2]*up[0]-d[0]*up[2],d[0]*up[1]-d[1]*up[0]];l=Math.hypot(...u)||1;u=u.map(v=>v/l);const v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];const r=Array.isArray(rad)?rad[i]:rad,row=[];for(let j=0;j<=seg;j++){const t=j/seg*2*PI,c=Math.cos(t)*r,s=Math.sin(t)*r;row.push({p:[path[i][0]+u[0]*c+v[0]*s,path[i][1]+u[1]*c+v[1]*s,path[i][2]+u[2]*c+v[2]*s],w})}pts.push(row)}addGrid(g,pts,reg,true)}
const bl=(y,j,h,a,b)=>{const k=sm(j-h,j+h,y);return k>=1?[[a,1]]:k<=0?[[b,1]]:[[a,k],[b,1-k]]};// a above, b below
function buildBody(kind,visor){ // 0 skill, 1 mid, 2 line
  const g=geoB(),w=[1,1.09,1.22][kind],lg=[1,1.1,1.24][kind],ar=[1,1.12,1.25][kind],by=[0,.012,.062][kind],hi=Q.lvl>1?34:Q.lvl?26:18,lo=Q.lvl>1?20:Q.lvl?14:10;const bump=(v,c,w)=>Math.exp(-(((v-c)/w)**2)),ab=(a,c,w)=>{const d=angD(c,a);return Math.exp(-((d/w)**2))};
  const tw=y=>y>1.45?bl(y,1.74,.05,B.neck,B.chest):y>1.25?bl(y,1.36,.08,B.chest,B.spine):bl(y,1.13,.07,B.spine,B.hips);
  loftY(g,[[1.775,.072,.078,.085,.0,0,2,.55],[1.758,.1,.112,.135,0,0,2,.7],[1.728,.15,.165,.235,0,0,2.2,.95],[1.685,.188,.195,.305,0,0,2.6,1],[1.61,.21,.205,.325,0,0,2.8,1],[1.52,.212,.195,.292,0,0,2.7,.95],[1.42,.196+by*.5,.172,.232,0,0,2.4,.86],[1.3,.175+by,.155,.2,0,0,2.3,.9],[1.19,.165+by*1.25,.15,.188,0,0,2.3,.92],[1.11,.162+by,.152,.188,0,0,2.3,.85],[1.07,.158+by*.8,.15,.184,0,0,2.3,.7]].map(q=>[q[0],q[1]*w,q[2]*w,q[3]*w,q[4],q[5],q[6],q[7]]),hi,'jer',tw,(p,u)=>[u,(1.775-p[1])/.705],(a,y)=>.05*bump(y,1.56,.07)*(ab(a,1.05,.42)+ab(a,2.09,.42))-.035*bump(y,1.55,.08)*ab(a,PI/2,.16)+.04*bump(y,1.58,.06)*(ab(a,4.2,.4)+ab(a,5.2,.4))-.05*bump(y,1.5,.12)*ab(a,3*PI/2,.2)+.035*bump(y,1.16,.045)*(1+.6*Math.sin(a*7+1)+.4*Math.sin(a*11)));
  const pw=y=>[[B.hips,1]];
  loftY(g,[[1.1,.164+by,.154,.19,0,0,2.3,.8],[1.062,.168+by,.16,.193,0,0,2.3,.9]].map(q=>[q[0],q[1]*w,q[2]*w,q[3]*w,0,0,q[6],q[7]]),hi,'belt',pw);
  loftY(g,[[1.064,.164+by,.158,.19,0,0,2.3,.9],[1.01,.163+by*.6,.168,.196,-.002,0,2.3,1],[.95,.15,.176,.197,-.003,0,2.3,1],[.9,.14,.166,.186,-.002,0,2.3,.85],[.855,.122,.15,.17,0,0,2.2,.7],[.825,.085,.105,.12,0,0,2,.6],[.81,.02,.03,.04,0,0,2,.5]].map(q=>[q[0],q[1]*w,q[2]*w,q[3]*w,q[4],0,q[6],q[7]]),hi,'pant',pw,(p,u,v)=>[u,v*.3]);
  loftY(g,[[1.83,.07,.075,.068,.01],[1.77,.07,.076,.07,.004],[1.7,.085,.09,.1,0]].map(q=>[...q,0,2,.6]),12,'arm',y=>bl(y,1.76,.04,B.head,B.neck),(p,u,v)=>[u,.05+v*.1]);
  for(const s of[-1,1]){const U=s<0?B.LU:B.RU,F=s<0?B.LF:B.RF,H=s<0?B.LH:B.RH,T=s<0?B.LT:B.RT,SH=s<0?B.LS:B.RS,FT_=s<0?B.LFt:B.RFt,zo=(w-1)*.24;
    const uw=y=>{const k=y>1.71?.6:y>1.64?.38:y>1.56?.12:0;return k?[[B.chest,k],[U,1-k]]:[[U,1]]};
    loftY(g,[[1.752,.03,.03,.04,0,.2],[1.738,.09,.09,.085,0,.235],[1.695,.125,.122,.108,0,.262],[1.62,.13,.126,.108,0,.278],[1.54,.112,.11,.094,0,.28],[1.465,.098,.098,.086,0,.276],[1.435,.092,.092,.082,0,.274,2,.8],[1.44,.066,.066,.062,0,.272,2,.35]].map(q=>[q[0],q[1]*ar,q[2]*ar,q[3]*ar,q[4],(q[5]+zo)*s,q[6]||2.2,q[7]||1]),lo+2,'slv',uw,null,(a,y)=>.045*bump(y,1.69,.025)*(.5+.5*Math.cos(a*2))+.05*bump(y,1.47,.03)*Math.sin(a*5+s));
    const aw=y=>y>1.16?bl(y,1.3,.045,U,F):bl(y,1.03,.02,F,H);
    loftY(g,[[1.47,.06,.06,.056,0,.272,2,.4],[1.42,.066,.063,.058,.004,.272,2,.75],[1.37,.066,.06,.056,.005,.272],[1.32,.051,.054,.05,0,.271],[1.28,.052,.052,.05,0,.271],[1.235,.056,.053,.054,.002,.273],[1.17,.05,.047,.047,.002,.274],[1.09,.037,.036,.034,.001,.275],[1.03,.031,.031,.027,0,.275]].map(q=>[q[0],q[1]*ar,q[2]*ar,q[3]*ar,q[4],(q[5]+zo)*s,2,q[7]||1]),lo,'arm',aw,(p,u,v)=>[u,.2+v*.8],(a,y)=>.1*bump(y,1.395,.035)*ab(a,PI/2,.7)+.08*bump(y,1.4,.05)*ab(a,3*PI/2,.8)-.05*bump(y,1.385,.05)*(ab(a,0,.3)+ab(a,PI,.3))+.09*bump(y,1.235,.035)*ab(a,s>0?.6:PI-.6,.6));
    const hz=(.275+zo)*s,hw=[[H,1]];addHand(g,s,[0,1.045,hz],hw);
    loftY(g,[[1.075,.04,.039,.036,0,hz],[1.06,.042,.041,.037,0,hz],[1.03,.04,.039,.034,0,hz],[1.022,.034,.033,.029,0,hz]],lo,'cuff',y=>hw);
    const lw=y=>y>.75?bl(y,.93,.07,B.hips,T):y>.3?bl(y,.54,.06,T,SH):bl(y,.1,.03,SH,FT_);
    loftY(g,[[.99,.1,.108,.085,0,.1,2,.8],[.9,.114,.116,.098,.002,.108,2,.85],[.8,.112,.112,.098,.004,.112],[.7,.1,.094,.088,.004,.114],[.61,.082,.078,.076,.002,.115],[.555,.084,.068,.075,.006,.115,2.3],[.5,.074,.068,.069,.002,.115],[.465,.064,.066,.064,0,.115,2,.7]].map(q=>[q[0],q[1]*lg,q[2]*lg,q[3]*lg,q[4],(q[5]+(lg-1)*.09)*s,q[6]||2,q[7]||1]),lo+4,'pant',lw,(p,u,v)=>[s>0?u:1-u,.3+v*.7],(a,y)=>.05*bump(y,.76,.1)*(ab(a,1.0,.5)+ab(a,2.1,.5))+.06*bump(y,.75,.1)*ab(a,3*PI/2,.8)-.03*bump(y,.78,.12)*ab(a,3*PI/2,.15)+.1*bump(y,.555,.035)*ab(a,PI/2,.75)+.05*bump(y,.93,.05)*(ab(a,4.2,.4)+ab(a,5.2,.4)));
    const cz=(.115+(lg-1)*.09)*s,cg=1+(lg-1)*.7;
    loftY(g,[[.5,.056,.062,.058,0,cz,2,.7],[.43,.055,.082,.064,-.004,cz],[.36,.051,.077,.06,-.004,cz],[.26,.043,.054,.047,-.004,cz],[.16,.037,.042,.036,-.006,cz],[.085,.042,.045,.037,-.006,cz]].map(q=>[q[0],q[1]*cg,q[2]*cg,q[3]*cg,q[4],q[5],2,q[7]||1]),lo,'sock',lw,null,(a,y)=>.07*bump(y,.39,.055)*(ab(a,4.25,.4)+ab(a,5.15,.4))-.04*bump(y,.27,.06)*ab(a,3*PI/2,.4)+.05*bump(y,.1,.018)*(ab(a,0,.4)+ab(a,PI,.4)));
    // cleat, lofted heel to toe
    const sh=[[-.094,.03,.05],[-.085,.06,.04],[-.05,.118,.041],[0,.125,.042],[.05,.095,.043],[.1,.075,.048],[.16,.062,.049],[.205,.048,.04],[.228,.026,.024],[.234,.01,.008]].map(([x,h,wd])=>{const row=[];for(let j=0;j<=18;j++){const a=j/18*2*PI,c=Math.cos(a),q=Math.sin(a);row.push({p:[x*1.05-.01,.014+Math.max(0,h*(.45+.55*q)),cz+c*wd*1.05*(q<0?1:.55+.45*Math.sqrt(1-q*q))],w:[[FT_,1]]})}return row});addGrid(g,sh,'shoe',true)}
  // helmet shell with a clean face opening
  const hc=[.02,1.905,0],hw=[[B.head,1]],shell=(k,reg,flip)=>{const N=Q.lvl>1?44:Q.lvl?32:24,V=Q.lvl>1?18:Q.lvl?14:10,pts=[];for(let i=0;i<=V;i++){const row=[];for(let j=0;j<=N;j++){const u=j/N,a=u*2*PI,fa=Math.abs(angD(PI/2,a)),vm=mix(mix(1.18,2.42,sm(.82,1.12,fa)),2.02,sm(1.5,2.3,fa)),t=i/V*vm,st=Math.sin(t),ct=Math.cos(t),x=Math.sin(a),z=Math.cos(a);
      const jaw=(ct<0?1-.12*sm(.0,-.8,ct):1)+(reg==='helm'?.022*bump(Math.abs(angD(PI/2,a)),.34,.07)*sm(.25,.6,t)*(1-sm(1.0,1.5,t))+.02*bump(Math.abs(angD(3*PI/2,a)),.0,.5)*bump(t,1.55,.12)-.014*bump(Math.abs(angD(PI/2,a)),1.62,.11)*bump(t,1.75,.13):0);row.push({p:[hc[0]+x*st*(x>0?.152:.172)*k*jaw,hc[1]+ct*(ct>0?.148:.158)*k,hc[2]+z*st*.132*k*jaw],w:hw,ao:reg==='dark'?.5:1})}pts.push(row)}
    const n0=g.ix.length;addGrid(g,pts,reg,true,reg==='helm'?(p,u,v,i,j)=>[u,i/V]:null);if(flip)for(let q=n0;q<g.ix.length;q+=3){const t=g.ix[q+1];g.ix[q+1]=g.ix[q+2];g.ix[q+2]=t}};
  shell(1,'helm');shell(.93,'dark',true);
  {const pts=[],V=Q.lvl>1?44:Q.lvl?28:12,N=Q.lvl>1?52:Q.lvl?32:14,ga=(v,c,w)=>Math.exp(-(((v-c)/w)**2));for(let i=0;i<=V;i++){const t=(i/V)*PI,row=[];for(let j=0;j<=N;j++){const u=j/N,aa=u*2*PI,a=aa+.52*Math.sin(2*(aa-PI/2))*-.5*(Math.sin(aa)>0?1:.3),sa=Math.sin(a),st=Math.sin(t),y=Math.cos(t)*.132,z=Math.cos(a)*st*.083*(1-.2*sm(-.03,-.12,y)),fr=sm(.1,.5,sa*st);
      let d=.030*ga(z,0,.0105+.004*sm(.02,-.03,y))*sm(.03,-.024,y)*sm(-.045,-.031,y)+.008*ga(z,0,.02)*ga(y,-.027,.011)-.013*(ga(z,.031,.0145)+ga(z,-.031,.0145))*ga(y,.014,.0115)+.0085*(ga(z,.031,.0095)+ga(z,-.031,.0095))*ga(y,.0135,.0068)+.0065*ga(y,.036,.0105)*ga(z,0,.056)+.0072*ga(z,0,.021)*(ga(y,-.056,.0052)+1.15*ga(y,-.067,.0056))-.0035*ga(z,0,.024)*ga(y,-.0615,.0024)-.004*ga(z,0,.03)*ga(y,-.079,.007)+.0105*ga(z,0,.024)*ga(y,-.1,.014)+.0065*(ga(z,.05,.018)+ga(z,-.05,.018))*ga(y,-.008,.016)-.005*(ga(z,.045,.016)+ga(z,-.045,.016))*ga(y,-.05,.02);
      row.push({p:[.022+sa*st*(sa>0?.1:.112)*(1-.1*sm(-.06,-.13,y))+d*fr,1.868+y,z],w:hw,ao:.62+.38*sm(-.12,.05,y)*1-.16*fr*(ga(z,.031,.016)+ga(z,-.031,.016))*ga(y,.015,.012)})}pts.push(row)}
    // flat front projection for the painted face
    addGrid(g,pts,'face',true,p=>[.5+cl((.5-(p[2]/.17+.5)),-.5,.5)*(p[0]>.0?1:1),cl((1.868+.132-p[1])/.264,0,1)])}
  if(visor){const pts=[];for(let i=0;i<=5;i++){const t=mix(1.08,1.68,i/5),row=[];for(let j=0;j<=14;j++){const a=PI/2+mix(-1.0,1.0,j/14);row.push({p:[hc[0]+Math.sin(a)*Math.sin(t)*.15,hc[1]+Math.cos(t)*.146,Math.cos(a)*Math.sin(t)*.13],w:hw})}pts.push(row)}addGrid(g,pts,'visor',false);
    }
  {const arc=(y,rx,rz,t0,n=10)=>{const p=[];if(Q.lvl>1)n=14;for(let i=0;i<=n;i++){const t=mix(-t0,t0,i/n);p.push([.02+Math.cos(t)*rx,y-(1-Math.cos(t))*-.012,Math.sin(t)*rz])}return p};const r=.0078,sg=Q.lvl>1?6:Q.lvl?5:4;
    tube(g,arc(1.885,.178,.137,1.35),r*1.15,sg,'mask',hw);tube(g,arc(1.845,.188,.137,1.28),r,sg,'mask',hw);tube(g,arc(1.805,.182,.128,1.2),r,sg,'mask',hw);tube(g,arc(1.772,.158,.105,1.05),r,sg,'mask',hw);
    for(const t of[-.26,.26,-.8,.8]){const c=Math.cos(t),q=Math.sin(t);tube(g,[[.02+c*.178,1.888,q*.137],[.02+c*.188,1.845,q*.137],[.02+c*.182,1.805,q*.128],[.02+c*.158,1.772,q*.105]],r,sg,'mask',hw)}}
  {const pts=[];for(let i=0;i<=5;i++){const t=i/5*PI,row=[];for(let j=0;j<=8;j++){const a=j/8*2*PI;row.push({p:[.108+Math.sin(a)*Math.sin(t)*.032,1.782+Math.cos(t)*.03,Math.cos(a)*Math.sin(t)*.036],w:hw})}pts.push(row)}addGrid(g,pts,'strap',true)}
  for(const s of[-1,1]){tube(g,[[.105,1.786,.03*s],[.06,1.8,.095*s],[.03,1.835,.127*s]],.007,5,'strap',hw);tube(g,[[.104,1.779,.03*s],[.05,1.785,.09*s],[.005,1.81,.123*s]],.006,5,'strap',hw);tube(g,[[.075,1.95,.118*s],[.095,1.9,.121*s],[.088,1.85,.121*s],[.075,1.81,.112*s]],.015,7,'pad',hw)}
  const G_=new T3.BufferGeometry(),F=(a,n)=>new T3.Float32BufferAttribute(a,n);G_.setAttribute('position',F(g.p,3));G_.setAttribute('normal',F(g.n,3));G_.setAttribute('uv',F(g.u,2));G_.setAttribute('color',F(g.c,3));G_.setAttribute('skinIndex',new T3.Uint16BufferAttribute(g.si,4));G_.setAttribute('skinWeight',F(g.sw,4));G_.setIndex(g.ix);return G_}

// ================= HANDS: a rigged hand (25 joints). Posed in first person, baked with a relaxed curl on every body =================
const HAND={};
function handData(side){if(HAND[side])return HAND[side];const H=A3.j.hands[side>0?'right':'left'],b=A3.b,mk=o=>({p:new Float32Array(b,o.p,o.nv*3),n:new Int16Array(b,o.n,o.nv*3),j:new Uint8Array(b,o.j,o.nv*4),w:new Uint8Array(b,o.w,o.nv*4),i:new Uint16Array(b,o.i,o.ni),nv:o.nv});
  const ix=n=>H.names.indexOf(n),F=['index-finger','middle-finger','ring-finger','pinky-finger'],par=new Array(25).fill(-1),fl=new Array(25).fill(null),jp=H.jp,wr=ix('wrist'),pn=[-side,0,0];const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],nm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const fing=F.map(f=>['metacarpal','phalanx-proximal','phalanx-intermediate','phalanx-distal','tip'].map(q=>ix(f+'-'+q))),th=['metacarpal','phalanx-proximal','phalanx-distal','tip'].map(q=>ix('thumb-'+q));
  const chain=(c,p)=>{let k=wr;c.forEach((q,i)=>{par[q]=k;k=q;const n=c[Math.min(c.length-1,i+1)],m=i===c.length-1?c[i-1]:q,d=nm(sub(jp[n===q?q:n],jp[m]));fl[q]=nm(cr(d,p))})};fing.forEach(c=>chain(c,pn));chain(th,nm([pn[0]*.55,-.15,.85]));
  const ord=[wr,...fing.flat(),...th];return HAND[side]={hi:mk(H.hi),lo:mk(H.lo),jp,par,fl,wr,fing,th,ord,side,pn}}
// pose: per finger [curl at knuckle, middle, end, spread]; thumb [base, middle, end, across]
function handQuats(D,ps,out){const Qn=()=>new T3.Quaternion(),ax=(v,a)=>Qn().setFromAxisAngle(new T3.Vector3(...v),a);out=out||D.jp.map(Qn);D.fing.forEach((c,i)=>{const p=ps.f[i];out[c[1]].copy(ax(D.fl[c[1]],p[0])).multiply(ax([D.side,0,0],-(p[3]||0)));out[c[2]].copy(ax(D.fl[c[2]],p[1]));out[c[3]].copy(ax(D.fl[c[3]],p[2]))});const t=ps.t;out[D.th[0]].copy(ax(D.fl[D.th[0]],t[0])).multiply(ax([0,1,0],-(t[3]||0)*D.side));out[D.th[1]].copy(ax(D.fl[D.th[1]],t[1]));out[D.th[2]].copy(ax(D.fl[D.th[2]],t[2]));return out}
const HP={run:{f:[[.55,.75,.4,.03],[.62,.8,.45,0],[.66,.82,.45,-.03],[.7,.8,.45,-.06]],t:[.2,.3,.3,.05]},relax:{f:[[.3,.4,.25,.02],[.38,.45,.3,0],[.45,.5,.3,-.02],[.5,.5,.3,-.06]],t:[.1,.15,.15,0]},open:{f:[[.05,.12,.08,.13],[.04,.12,.08,.03],[.07,.14,.08,-.08],[.12,.16,.1,-.2]],t:[-.18,.02,.05,0]},
  grip:{f:[[.42,.52,.28,.12],[.5,.55,.3,.03],[.54,.55,.3,-.05],[.56,.52,.3,-.14]],t:[.05,.2,.25,-.1]},point:{f:[[.02,.05,.03,0],[.18,.25,.15,0],[.3,.4,.2,0],[.4,.45,.25,-.05]],t:[.15,.2,.2,0]},tuck:{f:[[.62,.62,.4,.05],[.7,.66,.4,0],[.74,.66,.4,-.03],[.76,.62,.4,-.08]],t:[.1,.3,.35,-.1]},fist:{f:[[1.05,1.25,.7,0],[1.1,1.3,.7,0],[1.15,1.3,.7,0],[1.15,1.25,.7,0]],t:[.45,.5,.5,.2]}};
function addHand(g,s,at,w){const D=handData(s),lod=Q.lvl>1?D.lo:D.lo,qs=handQuats(D,HP.relax),W=[],v=new T3.Vector3(),n=new T3.Vector3(),t=new T3.Vector3(),tn=new T3.Vector3();for(const k of D.ord){const p=D.par[k];W[k]=p<0?{q:qs[k].clone(),p:new T3.Vector3()}:{q:W[p].q.clone().multiply(qs[k]),p:new T3.Vector3(...D.jp[k]).sub(v.set(...D.jp[p])).applyQuaternion(W[p].q).add(W[p].p)}}
  const b0=g.p.length/3,A=AT.glove;for(let i=0;i<lod.nv;i++){t.set(0,0,0);tn.set(0,0,0);let S=0;for(let k=0;k<4;k++){const wt=lod.w[i*4+k];if(!wt)continue;const j=lod.j[i*4+k];S+=wt;v.set(lod.p[i*3]-D.jp[j][0],lod.p[i*3+1]-D.jp[j][1],lod.p[i*3+2]-D.jp[j][2]).applyQuaternion(W[j].q).add(W[j].p);t.addScaledVector(v,wt);n.set(lod.n[i*3],lod.n[i*3+1],lod.n[i*3+2]).applyQuaternion(W[j].q);tn.addScaledVector(n,wt)}t.multiplyScalar(1.07/S);tn.normalize();
    g.p.push(at[0]-t.z,at[1]+t.y,at[2]+t.x);g.n.push(-tn.z,tn.y,tn.x);g.u.push(A[0]+A[2]*(.1+.8*cl(.5+t.z*8,0,1)),1-(A[1]+A[3]*(.1+.8*cl(-t.y*5,0,1))));g.c.push(1,1,1);g.si.push(w[0][0],0,0,0);g.sw.push(1,0,0,0)}
  for(let i=0;i<lod.i.length;i++)g.ix.push(b0+lod.i[i])}

// ================= UNIFORM TEXTURES =================
const mixHex=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),k)).toString(16).padStart(2,'0')).join('');
function paintKit(t,home,p,role,sz){const pal=palFor(t,home,p.skin??0),num=String(p.num??''),name=lastNameOf(p.name||'').toUpperCase();
  return canv(sz,sz,(g,W)=>{const rg=k=>AT[k].map(v=>v*W),fill=(k,c)=>{const q=rg(k);g.fillStyle=c;g.fillRect(q[0]-1,q[1]-1,q[2]+2,q[3]+2)};
    g.fillStyle=pal.jer;g.fillRect(0,0,W,W);fill('jer',pal.jer);
    const jw=W,jh=W*.5,trim=home?t.c2:t.c1;
    // side panels, collar, hem
    for(const u of[0,.5,1]){const gr=g.createLinearGradient((u-.05)*jw,0,(u+.05)*jw,0);gr.addColorStop(0,pal.jer);gr.addColorStop(.18,pal.jerS);gr.addColorStop(.82,pal.jerS);gr.addColorStop(1,pal.jer);g.fillStyle=gr;g.fillRect((u-.05)*jw,jh*.3,.1*jw,jh*.7)}
    g.fillStyle=trim;g.fillRect(0,0,jw,jh*.05);
    g.textAlign='center';g.textBaseline='middle';
    const nm=(u,y,h)=>{g.save();g.translate(u*jw,y*jh);g.scale(1.18,1);g.font=`800 ${h*jh}px ${FONT}`;g.lineJoin='round';g.lineWidth=h*jh*.13;g.strokeStyle=home?shade(t.c1,-.55):t.c2;g.strokeText(num,0,0);g.fillStyle=pal.num;g.fillText(num,0,0);g.restore()};
    nm(.25,.47,.46);nm(.75,.53,.56);
    g.save();g.translate(.75*jw,.2*jh);g.scale(1.25,1);g.font=`700 ${jh*.105}px ${FONT}`;g.fillStyle=pal.num;g.fillText(name.slice(0,14).split('').join('\u200a'),0,0,jw*.27);g.restore();
    // soft cloth shading so the jersey never reads as flat plastic
    g.globalCompositeOperation='multiply';for(let i=0;i<46;i++){const x=Math.random()*jw,y=jh*(.3+Math.random()*.7),w=jw*(.01+Math.random()*.03),h=jh*(.1+Math.random()*.3);g.fillStyle=`rgba(40,40,60,${.02+Math.random()*.05})`;g.beginPath();g.ellipse(x,y,w,h,(Math.random()-.5)*.9,0,7);g.fill()}g.globalCompositeOperation='source-over';
    {const q=rg('helm');fill('helm',pal.helm);const sx=(u,wd,c)=>{g.fillStyle=c;g.fillRect(q[0]+(u-wd/2)*q[2],q[1],wd*q[2],q[3])};
      // centre stripe: front meridian and back meridian
      for(const u of[.25,.75]){const w0=.09;g.fillStyle=pal.stripe;g.beginPath();g.moveTo(q[0]+(u-.13)*q[2],q[1]);g.lineTo(q[0]+(u+.13)*q[2],q[1]);g.lineTo(q[0]+(u+w0*.3)*q[2],q[1]+q[3]*.45);g.lineTo(q[0]+(u+w0*.28)*q[2],q[1]+q[3]);g.lineTo(q[0]+(u-w0*.28)*q[2],q[1]+q[3]);g.lineTo(q[0]+(u-w0*.3)*q[2],q[1]+q[3]*.45);g.fill()}
      g.fillStyle=pal.stripe;g.fillRect(q[0],q[1],q[2],q[3]*.03);
      g.font=`800 ${q[3]*.2}px ${FONT}`;g.fillStyle=pal.stripe;for(const u of[.03,.53])g.fillText(num,q[0]+u*q[2]+q[2]*.0,q[1]+q[3]*.5)}
    {const q=rg('pant');fill('pant',pal.pants);g.fillStyle=trim;g.fillRect(q[0]+q[2]*.93,q[1],q[2]*.07,q[3]);g.fillRect(q[0],q[1],q[2]*.07,q[3]);g.fillStyle=pal.pantsS;g.fillRect(q[0]+q[2]*.075,q[1],q[2]*.012,q[3]);g.fillRect(q[0]+q[2]*.913,q[1],q[2]*.012,q[3]);
      for(let i=0;i<5;i++){g.fillStyle=pick(['rgba(70,96,40,.12)','rgba(98,74,46,.12)']);g.beginPath();g.ellipse(q[0]+q[2]*(.15+Math.random()*.7),q[1]+q[3]*(.45+Math.random()*.5),q[2]*.05,q[3]*.07,0,0,7);g.fill()}}
    {const q=rg('sock');fill('sock',pal.sock);g.fillStyle='#f3f3f0';g.fillRect(q[0],q[1]+q[3]*.66,q[2],q[3]*.4);g.fillStyle=t.c2;g.fillRect(q[0],q[1]+q[3]*.2,q[2],q[3]*.06);g.fillRect(q[0],q[1]+q[3]*.32,q[2],q[3]*.06)}
    {const q=rg('slv');fill('slv',pal.jer);g.fillStyle=trim;g.fillRect(q[0],q[1]+q[3]*.52,q[2],q[3]*.09);g.fillRect(q[0],q[1]+q[3]*.7,q[2],q[3]*.09);g.fillStyle=pal.num;g.font=`800 ${q[3]*.24}px ${FONT}`;g.fillText(num,q[0]+q[2]*.02+q[2]*.1,q[1]+q[3]*.32);g.fillText(num,q[0]+q[2]*.5,q[1]+q[3]*.32)}
    {const q=rg('arm');fill('arm',pal.skin);const h=hashS(String(p.name)+num);
      if(false){}
      if(h%3===0){g.fillStyle=pick(['#f4f4f4',t.c1,'#15151a']);g.fillRect(q[0],q[1]+q[3]*.46,q[2],q[3]*.44)}
      else if(h%3===1){g.fillStyle='#f4f4f4';g.fillRect(q[0],q[1]+q[3]*.84,q[2],q[3]*.1);g.fillStyle='#141418';g.fillRect(q[0],q[1]+q[3]*.48,q[2],q[3]*.05)}
      else for(let i=0;i<9;i++){g.strokeStyle='rgba(30,26,30,.35)';g.lineWidth=W*.0022;g.beginPath();const x=q[0]+q[2]*Math.random(),y=q[1]+q[3]*(.28+Math.random()*.3);g.arc(x,y,q[2]*.04,Math.random()*6,Math.random()*6+2);g.stroke()}}
    const lin=['LT','LG','C','RG','RT','DT1','DT2'].includes(role);
    fill('glove',lin?'#d9dbdf':hashS(num+role)%2?'#f0f0f0':t.c1);{const q=rg('glove');g.fillStyle=t.c2;g.fillRect(q[0],q[1]+q[3]*.05,q[2],q[3]*.12)}
    fill('shoe',home?'#16171b':'#eceef0');{const q=rg('shoe');g.fillStyle=t.c2;g.fillRect(q[0]+q[2]*.1,q[1]+q[3]*.3,q[2]*.8,q[3]*.07);g.fillStyle='#0c0c0f';g.fillRect(q[0],q[1]+q[3]*.88,q[2],q[3]*.12)}
    fill('mask',shade(t.c2,-.1)==='#ffffff'?'#c9ced6':hashS(t.abbr)%2?'#23252c':'#c4c9d1');fill('visor','#0b0d12');fill('strap','#efefef');fill('dark','#0b0b0e');fill('pad','#d8dade');fill('sole','#0c0c0f');fill('cuff',lin?'#ececec':t.c2);fill('tape','#f1f1ef');
    {const q=rg('face'),X=z=>q[0]+q[2]*(.5-z/.17),Y=y=>q[1]+q[3]*((.132-y)/.264),w=q[2]/.17,h=hashS(String(p.name)+'f');fill('face',pal.skin);const el=(z,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(X(z),Y(y),a*w,b*w*.64,0,0,7);g.fill()};
      const dk=(a)=>`rgba(38,14,8,${a})`;el(0,.03,.07,.05,'rgba(255,214,180,.07)');for(const s of[-1,1]){el(s*.031,.017,.02,.02,dk(.16));el(s*.05,-.02,.02,.02,'rgba(190,60,40,.10)')}el(0,-.03,.016,.012,'rgba(190,60,40,.12)');
      if(h%4){g.save();g.filter='blur('+(W/340)+'px)';g.fillStyle=`rgba(16,10,8,${[.0,.42,.62,.28][h%4]})`;g.beginPath();g.moveTo(X(.075),Y(-.01));g.quadraticCurveTo(X(.062),Y(-.07),X(.03),Y(-.13));g.lineTo(X(-.03),Y(-.13));g.quadraticCurveTo(X(-.062),Y(-.07),X(-.075),Y(-.01));g.quadraticCurveTo(X(-.055),Y(-.05),X(-.03),Y(-.044));g.lineTo(X(.03),Y(-.044));g.quadraticCurveTo(X(.055),Y(-.05),X(.075),Y(-.01));g.fill();g.restore()}
      el(0,-.0565,.0225,.0062,mixHex(pal.skin,'#8a3a34',.5));el(0,-.0665,.021,.0072,mixHex(pal.skin,'#9a463e',.5));g.strokeStyle='rgba(40,10,8,.75)';g.lineWidth=.0022*w;g.beginPath();g.moveTo(X(.023),Y(-.0605));g.quadraticCurveTo(X(0),Y(-.063),X(-.023),Y(-.0605));g.stroke();
      for(const s of[-1,1]){el(s*.031,.0135,.0125,.0078,dk(.55));el(s*.031,.0135,.0112,.0062,'#e9e4dc');el(s*.031-.0005,.0135,.0052,.0062,['#3a2413','#241509','#4a5d3a','#3d5a78'][h%7>2?0:h%4]);el(s*.031,.0135,.0024,.003,'#050404');el(s*.0325,.0158,.0011,.0014,'#fff');
        g.strokeStyle='rgba(22,13,9,.9)';g.lineWidth=.0055*w;g.lineCap='round';g.beginPath();g.moveTo(X(s*.014),Y(.031));g.quadraticCurveTo(X(s*.032),Y(.041),X(s*.05),Y(.031));g.stroke();g.lineWidth=.0018*w;g.strokeStyle='rgba(20,8,6,.9)';g.beginPath();g.moveTo(X(s*.019),Y(.0145));g.quadraticCurveTo(X(s*.031),Y(.0235),X(s*.0435),Y(.0135));g.stroke();
        if(h%3===0){g.fillStyle='rgba(8,8,10,.9)';g.beginPath();g.ellipse(X(s*.036),Y(-.007),.015*w,.0042*w,s*.12,0,7);g.fill()}el(s*.0062,-.0345,.003,.0022,dk(.7))}
      for(let i=0;i<260;i++){g.fillStyle=i%2?dk(.05):'rgba(255,220,190,.05)';g.fillRect(q[0]+Math.random()*q[2],q[1]+Math.random()*q[3],W/500,W/500)}}fill('belt','#16161a')})}
let MAPS=null;
function sharedMaps(){if(MAPS)return MAPS;
  // R: skin mask, G: roughness, B: metalness. cloth mask lives in the second canvas
  const rc=canv(256,256,(g,W)=>{const f=(k,r,m,s=0)=>{const a=AT[k].map(v=>v*W);g.fillStyle=`rgb(${s},${Math.round(r*255)},${Math.round(m*255)})`;g.fillRect(a[0]-.5,a[1]-.5,a[2]+1,a[3]+1)};const C=128;f('jer',.74,0,C);f('helm',.2,.05);f('pant',.52,0,C);f('sock',.88,0,C);f('slv',.72,0,C);f('arm',.5,0,255);f('face',.5,0,255);f('glove',.62,0,C);f('shoe',.34,0);f('mask',.34,.35);f('visor',.05,.35);f('strap',.55,0);f('dark',.95,0);f('belt',.4,0);f('pad',.8,0);f('sole',.8,0);f('cuff',.7,0,C);f('tape',.85,0,C)});
  const r=tex(rc,false);r.generateMipmaps=false;r.minFilter=T3.LinearFilter;return MAPS={n:scn('folds'),r}}
const KIT=new Map();
const SKIN_GLSL=`vec3 perturb3(vec3 N,vec3 T,vec3 B_,vec2 n,float k){return normalize(N+(T*n.x+B_*n.y)*k);}`;
function kitMat(t,home,p,role){const k=[t.abbr,t.c1,t.c2,home?1:0,p.num,p.name,p.skin].join('|');let m=KIT.get(k);if(m)return m;const Mp=sharedMaps(),map=tex(paintKit(t,home,p,role,Q.lvl?1024:512));
  m=new T3.MeshStandardMaterial({color:0xd2d2d2,map,roughnessMap:Mp.r,metalnessMap:Mp.r,roughness:1,metalness:1,vertexColors:true,skinning:true,envMapIntensity:S.envI||.7});const U=m.uu={uDirt:{value:0},uSweat:{value:.15},uSeed:{value:Math.random()*9},uOwn:{value:0},uJer:{value:new T3.Color(palFor(t,home,p.skin??0).jer).convertSRGBToLinear()}};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uRim:S.uRim,uWet:S.uWet,tFold:{value:Mp.n},tCl:{value:scn('cloth')},tLe:{value:scn('leather')}});
    s.vertexShader='uniform float uOwn;varying vec3 vB;varying float vHd;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvB=position;vHd=0.;\n#ifdef USE_SKINNING\nvHd=dot(skinWeight,step(vec4(2.5),skinIndex)*step(skinIndex,vec4(10.5)));\nif(uOwn>.5&&position.y>1.17){float q=position.y-1.17;transformed.y=1.17+min(q,.10)*.55;transformed.xz*=max(0.,1.-pow(q/.24,2.));}\n#endif\n');
    s.fragmentShader=inj(s.fragmentShader,`varying vec3 vB;varying float vHd;uniform float uOwn;uniform vec3 uJer;uniform vec3 uRim;uniform float uDirt,uSweat,uSeed,uWet;uniform sampler2D tFold,tCl,tLe;float gSkin,gCloth;
float h3(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 bumpN(vec3 N,vec2 uv,vec2 n,float k){vec3 q0=dFdx(vViewPosition),q1=dFdy(vViewPosition);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 S=q0*s1.y-q1*s0.y,T=-q0*s1.x+q1*s0.x;float d=max(dot(S,S),dot(T,T));if(d<=0.)return N;float iv=inversesqrt(d);float sg=sign(s0.x*s1.y-s1.x*s0.y);return normalize(N-(S*n.x+T*n.y)*iv*k*sg);}
`).replace('#include <map_fragment>',`if(uOwn>.5&&vHd>.01)discard;
#include <map_fragment>
if(uOwn>.5&&vB.y>1.10)diffuseColor.rgb=mix(diffuseColor.rgb,uJer*vColor,smoothstep(1.10,1.16,vB.y));
vec3 mk=texture2D(roughnessMap,vUv).rgb;gSkin=smoothstep(.75,.95,mk.r);gCloth=smoothstep(.35,.45,mk.r)*(1.-gSkin);
vec4 fo=texture2D(tFold,vUv);diffuseColor.rgb*=mix(1.,.38+1.24*fo.b,gCloth);
vec2 cuv=vUv*vec2(26.,26.);vec3 cd=texture2D(tCl,cuv).rgb;diffuseColor.rgb*=mix(1.,.72+.56*cd.b,gCloth);
float sk=ns(vB*vec3(46.)+uSeed)*.6+ns(vB*140.)*.4;diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.86,.8,.78),vec3(1.1,1.06,1.03),sk),gSkin);
float dn=ns(vB*vec3(9.,7.,9.)+uSeed*3.)*.6+ns(vB*31.+uSeed)*.4;float dz=.35*smoothstep(.2,.55,vB.y)*(1.-smoothstep(.5,.75,vB.y))+.25*smoothstep(1.35,1.2,abs(vB.y-1.25)*8.)+.3*step(abs(vB.z),.4)*smoothstep(1.0,1.6,vB.y)*.6+.18*step(vB.y,.15);
float dm=smoothstep(.78-uDirt*.42-dz*.35*step(.02,uDirt),.9-uDirt*.25,dn)*min(1.,uDirt*1.6);vec3 dc=mix(vec3(.085,.055,.03),vec3(.05,.085,.02),smoothstep(.4,.7,ns(vB*14.+9.)));diffuseColor.rgb=mix(diffuseColor.rgb,dc*(1.+gCloth*.4),dm*.72);
diffuseColor.rgb*=1.-uWet*.28*gCloth;`).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,mix(.56,.27,clamp(uSweat+uWet*.7,0.,1.))+.14*(sk-.5),gSkin);roughnessFactor=mix(roughnessFactor,roughnessFactor*.62,uWet*(1.-gSkin));roughnessFactor=mix(roughnessFactor,.95,dm*.7);float scr=smoothstep(.72,.9,ns(vB*vec3(30.,160.,40.)+uSeed));roughnessFactor+=scr*.25*(1.-gSkin)*(1.-gCloth)*step(1.7,vB.y);`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec2 fn=(fo.rg-.5)*2.;normal=bumpN(normal,vUv,fn,2.3*gCloth);normal=bumpN(normal,vUv,(cd.rg-.5)*2.,1.1*gCloth*(1.-smoothstep(3.,14.,length(vViewPosition))));
vec2 pu=vB.zy*9.+vB.x*4.;normal=bumpN(normal,vUv,(texture2D(tLe,pu).rg-.5)*2.,.42*gSkin*(1.-smoothstep(2.,8.,length(vViewPosition))));}`)
    .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS>0
{float w_=dot(normal,directionalLights[0].direction);reflectedLight.directDiffuse+=gSkin*diffuseColor.rgb*directionalLights[0].color*vec3(.34,.11,.05)*smoothstep(-.45,.1,w_)*(1.-smoothstep(.1,.6,w_))*.45;}
#endif`)
    .replace('#include <dithering_fragment>','').replace('#include <tonemapping_fragment>','{float rf=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.5);gl_FragColor.rgb+=uRim*rf*(.3+.7*clamp(normal.y,0.,1.));}\n#include <tonemapping_fragment>')};
  KIT.set(k,m);return m}
// ================= PLAYERS: skeleton, procedural animation, arm IK =================
const BODY=[];
const LINE=new Set(['LT','LG','C','RG','RT','DT1','DT2']),MIDS=new Set(['TE','DE1','DE2','LB1','LB2','LB3','RB','QB']);
class Actor{
  constructor(role){this.role=role;this.kind=LINE.has(role)?2:MIDS.has(role)?1:0;const vz=['WR1','CB1','RB','LB2','S1','DE1'].includes(role)?1:0,bk=this.kind+vz*3,geo=BODY[bk]||(BODY[bk]=buildBody(this.kind,vz));
    this.root=new T3.Group();this.b=BPOS.map(()=>new T3.Bone());BPOS.forEach((p,i)=>{const q=BPAR[i];if(q<0){this.root.add(this.b[i]);this.b[i].position.set(...p)}else{const o=BPOS[q];this.b[q].add(this.b[i]);this.b[i].position.set(p[0]-o[0],p[1]-o[1],p[2]-o[2])}});
    if(this.kind)for(const[k,s]of[[B.LU,-1],[B.RU,1]])this.b[k].position.z+=s*[0,.0216,.053][this.kind];
    this.mesh=new T3.SkinnedMesh(geo,new T3.MeshBasicMaterial({visible:false}));this.mesh.castShadow=true;this.mesh.receiveShadow=true;this.mesh.frustumCulled=false;this.root.add(this.mesh);
    // bind in the untouched rest pose
    this.root.updateMatrixWorld(true);this.mesh.bind(new T3.Skeleton(this.b));SC.add(this.root);
    this.c=new Float32Array(24);this.t=new Float32Array(24);this.ph=Math.random()*6;this.yaw=0;this.fall=0;this.fdir=1;this.froll=0;this.px=null;this.pz=0;this.spd=0;this.hy=1;this.ik=[0,0];this.e=null;this.seed=Math.random();this.vx=0;this.vz=0;this.down0=false;this.lat=0}
  bind(e){const t=e.side==='O'?G.userT:G.oppT,home=e.side==='O'?G.userHome:!G.userHome;this.mesh.material=kitMat(t,home,e.p||{},this.role);
    const h=(typeof phys==='function'&&e.p?phys(e.p,ROLEGRP[this.role]).ht:73)||73;this.size=cl(h/73.5,.92,1.09);
    if(!this.e||Math.hypot(e.x-(this.px??1e9),e.y-this.pz)>3){this.px=e.x;this.pz=e.y;this.yaw=e.side==='O'?0:PI;this.fall=0;this.spd=0;this.snapPose=true;this.cut=true}this.e=e}
}
// pose slots
const P_={dy:0,pel:1,spi:2,che:3,tw:4,rol:5,hp:6,hyw:7,LA:8,RA:12,LL:16,RL:20};// arm: flex, abd, twist, elbow. leg: thigh(global), abd, knee, foot(global)
const put=(t,o,...v)=>{for(let i=0;i<v.length;i++)t[o+i]=v[i]};
function legRun(t,o,ph,a,kn){const s=Math.sin(ph),th=.16*a+.7*a*s,sw=Math.max(0,Math.cos(ph+.42));t[o]=th;t[o+1]=.02;t[o+2]=kn+(.22+1.62*Math.pow(sw,1.25))*a;t[o+3]=s<0?-.55*a*Math.max(0,-s)-.75*a*sw:-.25*a*sw+.18*a*Math.max(0,s)}
function poseRun(t,ph,sp,carry){const a=cl(.22+sp/9.2,.25,1.06),s=Math.sin(ph);put(t,0,0,.1+.13*a,.06*a,.05*a,.24*a*s,0,0,0);
  legRun(t,P_.RL,ph,a,.12);legRun(t,P_.LL,ph+PI,a,.12);
  put(t,P_.RA,.05-.95*a*s,.14,.35,1.25+.35*a-.25*s);put(t,P_.LA,.05+.95*a*s,.14,.35,1.25+.35*a+.25*s)}
function poseIdle(t,tm,sd,low){const br=Math.sin(tm*1.7+sd*9)*.02;if(low){put(t,0,0,.52,.14,.06+br,0,0,0,0);put(t,P_.RA,.62,.24,.3,.95);put(t,P_.LA,.62,.24,.3,.95);put(t,P_.RL,.72,.22,1.12,0);put(t,P_.LL,.62,.22,1.05,0)}
  else{put(t,0,0,.05,.04,.04+br,0,0,0,0);put(t,P_.RA,.06,.16,.2,.35);put(t,P_.LA,.06,.16,.2,.35);put(t,P_.RL,.1,.1,.16,0);put(t,P_.LL,-.04,.1,.1,0)}}
function poseStance(t,off,sd){put(t,0,0,1.12,.1,.02,off?0:.12,0,0,0);// three point
  put(t,P_.RA,1.38,.05,0,.05);put(t,P_.LA,off?.75:.9,.12,.5,off?1.2:1.1);put(t,P_.RL,.62,.2,1.72,-.35);put(t,P_.LL,1.12,.2,1.62,0)}
// any 2D pose (celebrations, props, dances) becomes 3D by reading its joint positions
function poseFrom2D(t,nm,fr){const P=poseData(nm,fr),an=(a,b)=>Math.atan2(b[0]-a[0],Math.max(-99,b[1]-a[1]));const arm=(o,sh,el,ha,ab)=>{const u=an(sh,el),f=an(el,ha);let e=angD(u,f);t[o]=u;t[o+1]=ab;t[o+2]=e<0?PI:.25;t[o+3]=Math.min(2.4,Math.abs(e))};
  put(t,0,0,.04+P.dy*.05,.03,.03,0,0,0,0);arm(P_.RA,[13,11],P.ef,P.hf,.3);arm(P_.LA,[7,11],P.eb,P.hb,.35);
  const leg=(o,hp,kn,ft)=>{const u=an(hp,kn),f=an(kn,ft);t[o]=u;t[o+1]=.12;t[o+2]=cl(u-f,0,2.3);t[o+3]=0};leg(P_.RL,[11,17],P.kf,P.ff);leg(P_.LL,[8,17],P.kb,P.fb)}
let _v,_v2,_v3,_q,_q2,_m,_e,_x,_y,_z;
function armIK(a,side,tx,ty,tz,w){if(w<.01)return;const u=a.b[side>0?B.RU:B.LU],f=a.b[side>0?B.RF:B.LF],ch=a.b[B.chest];ch.updateWorldMatrix(true,false);_m.copy(ch.matrixWorld).invert();_v.set(tx,ty,tz).applyMatrix4(_m).sub(u.position);let d=cl(_v.length(),.12,L1+L2+.035);_v.normalize();
  const A=Math.acos(cl((L1*L1+d*d-(L2+.04)*(L2+.04))/(2*L1*d),-1,1));_v2.set(-.35,-.8,side*.55);_v2.addScaledVector(_v,-_v2.dot(_v)).normalize();// pole: elbows down and out
  _y.copy(_v).multiplyScalar(Math.cos(A)).addScaledVector(_v2,Math.sin(A));// upper arm direction
  _x.copy(_v).multiplyScalar(d).addScaledVector(_y,-L1).normalize();const el=Math.acos(cl(_x.dot(_y),-1,1));_x.addScaledVector(_y,-_x.dot(_y));if(_x.lengthSq()<1e-6)return;_x.normalize();_y.negate();_z.crossVectors(_x,_y);_m.makeBasis(_x,_y,_z);_q.setFromRotationMatrix(_m);u.quaternion.slerp(_q,w);_q.setFromAxisAngle(_z.set(0,0,1),el);f.quaternion.slerp(_q,w)}
// ---------- recorded human motion (CMU motion capture), blended over the procedural pose ----------
const CLIP={};function clip(n){if(CLIP[n])return CLIP[n];const c=A3.j.clips[n];return CLIP[n]={n:c.n,f:c.f,loop:c.loop,q:new Int16Array(A3.b,c.q,c.n*68),h:new Float32Array(A3.b,c.h,c.n*3)}}
const CQ=Array.from({length:17},()=>[0,0,0,1]),CH=[0,1,0];
function sampleTo(n,fr,w,first){const c=clip(n);let i,j,f;if(c.loop){fr=((fr%1)+1)%1*c.n;i=Math.floor(fr)%c.n;j=(i+1)%c.n;f=fr-Math.floor(fr)}else{fr=cl(fr,0,c.n-1.001);i=Math.floor(fr);j=i+1;f=fr-i}
  for(let b=0;b<17;b++){const o=CQ[b],p=i*68+b*4,q=j*68+b*4;let x=c.q[p],y=c.q[p+1],z=c.q[p+2],v=c.q[p+3];const s=x*c.q[q]+y*c.q[q+1]+z*c.q[q+2]+v*c.q[q+3]<0?-1:1;x+=(c.q[q]*s-x)*f;y+=(c.q[q+1]*s-y)*f;z+=(c.q[q+2]*s-z)*f;v+=(c.q[q+3]*s-v)*f;
    if(first){o[0]=x*w;o[1]=y*w;o[2]=z*w;o[3]=v*w}else{const k=o[0]*x+o[1]*y+o[2]*z+o[3]*v<0?-w:w;o[0]+=x*k;o[1]+=y*k;o[2]+=z*k;o[3]+=v*k}}
  for(let k=0;k<3;k++){const v=mix(c.h[i*3+k],c.h[j*3+k],f)*w;CH[k]=first?v:CH[k]+v}}
const LOCO=[['walk',1.4],['jog',3.4],['run',5],['sprint',8]],UP=new Set([1,2,3,4,5,6,7,8,9,10]);
function applyClip(a,w,mask){if(w<.005)return;const b=a.b;for(let i=0;i<17;i++){const k=mask?mask(i)*w:w;if(k<.005)continue;const q=CQ[i];_q.set(q[0],q[1],q[2],q[3]).normalize();b[i].quaternion.slerp(_q,k)}b[0].position.y+=(CH[1]-b[0].position.y)*w}
function locoClip(a,sp){const f=a.ph/(2*PI)-.25;let i=0;while(i<LOCO.length-2&&sp>LOCO[i+1][1])i++;const k=cl((sp-LOCO[i][1])/(LOCO[i+1][1]-LOCO[i][1]),0,1);sampleTo(LOCO[i][0],f,1-k,true);sampleTo(LOCO[i+1][0],f,k,false)}
function animate(a,dt,tm){const e=a.e,c=a.c,t=a.t,home=e.side==='O'?0:PI;
  let[nm_,fr]=e.fxPose?[e.fxPose,e.fxFr||0]:poseOf(e);const ph=G.phase;
  // free blockers set up a step deeper in front of you so they don't stand in your facemask (picture only)
  {const f=ph==='live'&&e.side==='O'&&!e.eng&&e!==G.qb&&G.qb.hasBall&&G.play&&G.play.kind==='pass'&&!e.wps&&Math.abs(e.y-G.qb.y)<2.6?cl(3.6-(e.x-G.qb.x),0,2.2):0;const en=e.eng&&nm_==='block',tx=en?a.txo||0:f,tz=en?a.tzo||0:e===G.carrier?mvOff():0,k_=0;if(F.sp&&F.sp.d===e.role&&S.act[F.sp.c]){// the two of them are staged together: he dives through the space the runner just left
      const f=spf(),r=S.act[F.sp.c].root.position,w=sm(.0,.24,f),X=r.x+mix(1.08,-1.25,sm(.20,.66,f)),Z=r.z-F.sp.s*mix(.46,.86,sm(.12,.40,f));if(f<.74){a.wx=(X-e.x)*w;a.wh=(Z-e.y)*w}}else if(ph==='pre'||ph==='set')a.wh=a.wx=0;const k=damp(en?12:e===G.carrier?30:6,dt);a.ox=(a.ox||0)+(tx+(a.wx||0)-(a.ox||0))*(a.wx?damp(26,dt):k);a.oz=(a.oz||0)+(tz+(a.wh||0)-(a.oz||0))*(a.wh?damp(26,dt):k);a.yo=(a.yo||0)+((en?a.yo_||0:0)-(a.yo||0))*k}
  // beaten: he stumbles, slips or grabs air first, then goes down
  if(a.le&&!e.eng&&e.side==='O'&&e.stun>0&&!a.cook)a.cook={k:'whiff',t:0,s:a.seed>.5?1:-1};a.le=!!e.eng;
  if(a.cook){a.cook.t+=dt;if(a.cook.t<(a.cook.sp?.40:cookT(a.cook.k))&&ph!=='pre'&&ph!=='set')nm_='cook';else if(nm_!=='down')a.cook=null}
  const x=e.x+(e.fxOX||0)/9+a.ox,z=e.y+a.oz;
  const dx=x-a.px,dz=z-a.pz;a.px=x;a.pz=z;const kv=damp(12,dt);if(dt>0&&Math.hypot(dx,dz)<2.5){a.vx+=(dx/dt-a.vx)*kv;a.vz+=(dz/dt-a.vz)*kv}
  const sp=Math.hypot(a.vx,a.vz);a.spd=sp;
  const air=ph==='air'&&G.ball,isC=e===G.carrier,qb=G.qb;
  // heading
  let yt=a.yaw,back=false;
  if(ph==='pre'||ph==='set')yt=home;
  else if(e.eng&&e.eng.d&&e.eng.o){const o=e.eng.o===e||e.eng.dbl===e?e.eng.d:e.eng.o;yt=Math.atan2(o.y-e.y,o.x-e.x)}
  else if(e===qb&&(ph==='live'||ph==='air')&&!isC)yt=air?Math.atan2(G.ball.y1-e.y,G.ball.x1-e.x):0;
  else if(sp>.7){const h=Math.atan2(a.vz,a.vx);if(e.side==='D'&&ph==='live'&&!e.rush&&sp<5.6){yt=Math.atan2(qb.y-e.y,qb.x-e.x);back=Math.cos(angD(h,yt))<-.2}else if(e.side==='O'&&e.role&&OL.includes(e.role)&&ph==='live'&&G.play&&G.play.kind==='pass'){yt=0;back=a.vx<0}else yt=h}
  else if(ph==='live'&&e.side==='D')yt=Math.atan2(qb.y-e.y,qb.x-e.x);
  else if(air)yt=Math.atan2(G.ball.y-e.y,G.ball.x-e.x);
  else if(G.carrier&&!isC&&(ph==='run'||ph==='tackle'))yt=Math.atan2(G.carrier.y-e.y,G.carrier.x-e.x);
  if(G.celeb&&(isC||(e.side==='O'&&sp<1.5&&G.carrier&&Math.hypot(e.x-G.carrier.x,e.y-G.carrier.y)<9)))yt=S.celebYaw??a.yaw;
  else if(ph==='live'&&e.side==='O'&&e.wps&&sp<.7&&G.t>.6)yt=Math.atan2(qb.y-e.y,qb.x-e.x);
  a.yaw+=angD(a.yaw,yt)*damp(isC?11:8,dt);
  // stride
  const cyc=1.25+sp*.37;const ph0=Math.floor(a.ph/PI);a.ph+=(back?-1:1)*Math.hypot(dx,dz)/cyc*2*PI;if(sp>2.2&&Math.floor(a.ph/PI)!==ph0)stepSnd(a);if(sp<.3&&nm_==='block')a.ph+=dt*9;
  let down=nm_==='down',ikL=0,ikR=0,TL=null,TR=null;const mv=isC&&ph==='run'&&G.mv&&typeof mvActive==='function'&&mvActive()?G.mv:null;
  const skill=['WR1','WR2','WR3','CB1','CB2'].includes(a.role);
  if(isC&&F.toe)F.mv=null;const om=isC&&F.mv&&!down&&!F.sp?F.mv:null,sc=isC&&F.sp&&!down?F.sp:null;
  if(down){}
  else if(sc){nm_='mv';spinPose(t,spf(),sc.s);if(spf()>.93){a.ph=PI*.5}}
  else if(om){nm_='mv';ownMove(t,om,a,sp)}
  else if(isC&&F.toe){nm_='toe';const w=Math.sin(tm*26)*.05;put(t,0,0,-.05,.02,.02,0,F.toe.s*.12,-.3,0);put(t,P_.RA,.1,.2,1.2,2);put(t,P_.LA,.2,.3,1,1.7);put(t,P_.RL,.62+w,.03,.3,-.45);put(t,P_.LL,.40-w,.03,.22,-.45)}
  else if(nm_==='cook'){cookPose(t,a.cook,cookT(a.cook.k));
    // his hands find the jersey for a second and slide right off
    if(F.sp&&F.sp.d===e.role&&F.sp.c&&spf()<.52){const r=S.act[F.sp.c],p=r.root.position,h=Math.atan2(p.z-a.pz,p.x-a.px),k=.17,sl=.30*sm(.18,.5,spf())*F.sp.s;TL=[p.x-Math.cos(h)*k+Math.sin(h)*(.13)-Math.cos(h)*Math.abs(sl),1.16-Math.abs(sl)*.5,p.z-Math.sin(h)*k-Math.cos(h)*(.13)+sl*.4];TR=[p.x-Math.cos(h)*k-Math.sin(h)*(.13)-Math.cos(h)*Math.abs(sl),1.08-Math.abs(sl)*.5,p.z-Math.sin(h)*k+Math.cos(h)*(.13)+sl*.4];ikL=ikR=.95}}
  else if(e.help&&sp<1.6){const m=e.help;poseIdle(t,tm,a.seed,true);t[1]=mix(.62,.12,F.rise);t[P_.hp]=.1;if(F.rise>.5)poseIdle(t,tm,a.seed,false);yt=Math.atan2(m.y-e.y,m.x-e.x);a.yaw+=angD(a.yaw,yt)*damp(8,dt);const r=1-F.rise;TL=[m.x+.52,mix(1.55,1.02,r),m.y+(e.y>m.y?.16:-.1)];TR=[m.x+.52,mix(1.55,1.02,r),m.y+(e.y>m.y?.02:-.2)];ikL=ikR=sm(.35,.9,F.help?F.help.t:1)}
  else if(nm_==='stance'&&(ph==='pre'||ph==='set'))poseStance(t,e.side==='O',a.seed);
  else if((ph==='pre'||ph==='set')&&e===qb){poseIdle(t,tm,a.seed,false);put(t,P_.RA,.75,.12,.7,1.25);put(t,P_.LA,.75,.12,.7,1.25);put(t,P_.RL,.3,.16,.5,0);put(t,P_.LL,.2,.16,.45,0)}
  else if((ph==='pre'||ph==='set')&&skill&&e.side==='O'){poseIdle(t,tm,a.seed,false);t[1]=.22;put(t,P_.RL,-.38,.06,.3,-.4);put(t,P_.LL,.5,.06,.62,0);put(t,P_.RA,.3,.12,.2,.7);put(t,P_.LA,-.15,.12,.2,.6)}
  else if((ph==='pre'||ph==='set')&&e.role==='RB'){poseIdle(t,tm,a.seed,true);t[1]=.6;put(t,P_.RA,.45,.2,.2,.35);put(t,P_.LA,.45,.2,.2,.35)}
  else if(nm_==='block'&&e.eng&&S.act[(e.eng.o===e||e.eng.dbl===e?e.eng.d:e.eng.o).role]){const r=fight(a,e,t,dt);TL=r[0];TR=r[1];ikL=ikR=1}
  else if(nm_==='block'){const s=Math.sin(a.ph);poseIdle(t,tm,a.seed,true);t[1]=.38;t[4]=.08*s;put(t,P_.RL,.55+.3*s,.2,.95+.25*Math.max(0,Math.cos(a.ph)),0);put(t,P_.LL,.55-.3*s,.2,.95+.25*Math.max(0,-Math.cos(a.ph)),0);
    const o=e.eng&&(e.eng.o===e||e.eng.dbl===e?e.eng.d:e.eng.o),oa=o&&S.act[o.role];if(oa){const f=Math.cos(oa.yaw),q=Math.sin(oa.yaw),h=1.38*oa.size*.93+.05*Math.sin(a.ph*.5+a.seed*6);TL=[o.x+f*.2+Math.sin(a.yaw)*.16,h,o.y+q*.2-Math.cos(a.yaw)*.16];TR=[o.x+f*.2-Math.sin(a.yaw)*.16,h,o.y+q*.2+Math.cos(a.yaw)*.16];ikL=ikR=1}}
  else if(F.grab&&F.grab.d===e){poseRun(t,a.ph,sp);t[1]=.34;t[4]*=.4;t[P_.hp]=-.1;const ca=F.grab.c,h=Math.atan2(ca.vy,ca.vx),bx=ca.x-Math.cos(h)*.16,bz=ca.y-Math.sin(h)*.16,rx=-Math.sin(h),rz=Math.cos(h);TL=[bx-rx*.2,1.5,bz-rz*.2];TR=[bx+rx*.2,1.42,bz+rz*.2];ikL=ikR=1}
  else if(nm_==='lunge'){poseRun(t,a.ph,7);t[1]=.95;t[2]=.2;put(t,P_.RA,1.35,.35,.2,.3);put(t,P_.LA,1.35,.35,.2,.3);const ca=G.carrier;if(ca&&ca!==e&&Math.hypot(ca.x-e.x,ca.y-e.y)<2){TL=[ca.x,.95,ca.y-.18];TR=[ca.x,.95,ca.y+.18];ikL=ikR=.9}}
  else if((nm_==='hurdle'||mv&&mv.type==='hurdle')&&!om){put(t,0,0,.3,.12,.1,0,0,0,0);put(t,P_.RL,1.5,.1,1.35,.3);put(t,P_.LL,-.5,.25,1.5,-1.2);put(t,P_.LA,.9,1,.1,.5);put(t,P_.RA,.2,.2,1.1,1.95)}
  else if(['run','carry','stiff','onehand','stumble','catch','hold','ready','stance','block','throw0','throw1'].includes(nm_)||!nm_){
    if(sp>.55){poseRun(t,a.ph,back?Math.min(sp,4):sp,isC);if(back){t[1]=.42;t[P_.RA]=t[P_.LA]=.5}
      if(ph==='live'&&e.side==='D'&&!e.rush&&sp<5.6&&!back)t[1]=.35}
    else poseIdle(t,tm,a.seed,(nm_==='ready'||nm_==='stance'||e.side==='D')&&ph!=='dead'&&ph!=='wait');
    if(nm_==='stance'&&e.wind>0){t[1]=.62;put(t,P_.RA,.8,.55,.1,.7);put(t,P_.LA,.8,.55,.1,.7)}
    if(nm_==='stumble'){t[1]=.7;put(t,P_.LA,.9,1.1,0,.3)}
    if(isC||(e===qb&&e.hasBall)){put(t,P_.RA,-.02-.12*Math.sin(a.ph),.2,1.25,2.02);if(e===qb&&!isC){put(t,P_.RA,.55,.12,.85,1.8);put(t,P_.LA,.55,.12,.85,1.8)}}
    if(e===qb&&(nm_==='throw0')){put(t,P_.RA,.4,1.45,-.9,1.9);put(t,P_.LA,1.2,.3,.2,.4);t[4]=-.7}
    if(nm_==='throw1'){put(t,P_.RA,1.5,.2,.3,.35);put(t,P_.LA,-.2,.3,.4,1.6);t[4]=.55;t[1]=.25}
    if(mv&&mv.type==='juke'&&!om)t[5]=-(mv.dir||1)*.42;
    if(mv&&mv.type==='stiff'||nm_==='stiff'){const th=G.threat&&G.threat.d||(typeof nearest==='function'&&nearest(G.ents.filter(d=>d.side==='D'&&d.down<=0),e));if(th&&Math.hypot(th.x-e.x,th.y-e.y)<3){TL=[th.x,1.55,th.y];ikL=1}else put(t,P_.LA,1.4,.4,0,.1)}
    if(air&&(e===G.ball.rec||(e.side==='D'&&!e.rush&&Math.hypot(e.x-G.ball.x1,e.y-G.ball.y1)<2.2))){const left=ballCT(G.ball)-G.ball.t;if(left<.42){const b=S.ballP,k=sm(.42,.12,left);TL=[b.x,b.y,b.z-.1];TR=[b.x,b.y,b.z+.1];ikL=k;ikR=k;t[P_.hp]=-.3}}
  }else{poseFrom2D(t,nm_,fr);if(isC&&!(G.celeb&&G.celeb.spiked)&&!['throw0','throw1','celebrate'].includes(nm_)&&poseData(nm_,fr).ball==null&&sp>.5)put(t,P_.RA,-.02,.2,1.25,2.02)}
  // an open man throws a hand up so you can find him
  if(ph==='live'&&e.wps&&e.open&&qb.hasBall&&!down){const w=Math.sin(tm*9+a.seed*6),r=-Math.sin(a.yaw),q=Math.cos(a.yaw);TL=[x-r*.3+r*.16*w,2.42,z-q*.3+q*.16*w];ikL=.92;ikR=0}
  // lateral lean into cuts
  {const la=(-Math.sin(a.yaw)*a.vx+Math.cos(a.yaw)*a.vz);a.lat+=(cl(angD(a.yaw,yt)*.5+(back?0:la*.03),-.35,.35)*Math.min(1,sp/5)-a.lat)*damp(8,dt);t[5]+=a.lat}
  // falling: the hit direction decides whether he goes down on his back or his chest
  if(down&&!a.down0){a.down0=true;const tk=G.tk,big=tk&&tk.c===e&&(tk.type==='bighit'||tk.type==='wrap'),sk=e===qb&&G.result&&G.result.kind==='sack';if(a.cook)a.dk=a.cook;a.fdir=a.cook&&a.cook.k!=='whiff'?a.cook.k==='stiff'?-1:1:big||sk?-1:tk&&(tk.c===e||tk.d===e)?1:(e.launch||e.flyT>0||Math.random()<.45)?-1:1;a.froll=a.cook&&a.cook.k==='juke'?-a.cook.s*1.1:(Math.random()-.5)*.9;for(let i=8;i<24;i++)a['s'+i]=Math.random()}
  if(!down)a.down0=false;
  a.fall+=((down?1:0)-a.fall)*damp(down?9.5:3.2,dt);if(a.fall<.004)a.fall=0;const f=a.fall;
  if(down){const s=k=>a['s'+k]??.5;put(t,0,0,.05,.05,0,a.froll*.5,0,a.fdir>0?.2:-.1,a.froll);put(t,P_.RA,a.fdir>0?1.4+s(8):-.3+s(8),.6+s(9)*.7,.2,.3+s(10)*1.2);put(t,P_.LA,a.fdir>0?1.4+s(11):-.3+s(11),.6+s(12)*.7,.2,.3+s(13)*1.2);put(t,P_.RL,.1+s(14)*.5,.2,.2+s(15)*.9,-.6);put(t,P_.LL,.05+s(16)*.4,.25,.15+s(17)*.8,-.6);if(isC){put(t,P_.RA,.3,.2,1.2,2.0)}}
  const run=sp>2&&!down,k=a.snapPose?1:damp(sc?60:om?34:run?26:13,dt);a.snapPose=false;for(let i=0;i<24;i++)c[i]+=(t[i]-c[i])*k;
  a.ik[0]+=(ikL-a.ik[0])*damp(16,dt);a.ik[1]+=(ikR-a.ik[1])*damp(16,dt);if(TL)a.TL=TL;if(TR)a.TR=TR;
  // root
  const b=a.b,scl=a.size*(1+((e.scl||1)-1)*.45),drop=o=>.44*Math.cos(c[o])*Math.cos(c[o+1])+.43*Math.cos(c[o]-c[o+2])*Math.cos(c[o+1])+.105;
  let hy=Math.max(drop(P_.RL),drop(P_.LL))+(run?.035*Math.abs(Math.sin(a.ph)):0);a.hy+=(hy-a.hy)*damp(24,dt);
  const lift=((e.z||0)+(e.fxZ||0))*.078,rot=(e.rot||0)+(e.fxRot||0);
  a.root.position.set(x,lift,z);a.root.scale.setScalar(scl);
  let yaw=a.yaw;yaw+=a.yo||0;if(sc)yaw+=spinTurn(spf(),sc.s);else if(om&&om.k==='spin')yaw+=spinA(om);else if(!F.sp&&mv&&mv.type==='spin')yaw+=cl((G.runT-mv.t0)/MV.spin,0,1)*2*PI*(mv.dir||1);
  _q.setFromAxisAngle(_v.set(0,1,0),-yaw);if(rot){_q2.setFromAxisAngle(_v.set(0,0,1),-rot);_q.premultiply(_q2);const o=.95*scl;_v2.set(0,o,0).applyQuaternion(_q2);a.root.position.x-=_v2.x;a.root.position.y+=o-_v2.y}a.root.quaternion.copy(_q);
  const flat=f*f*(3-2*f),pel=-c[1]*(1-flat)-flat*a.fdir*PI/2;b[0].position.y=mix(a.hy+.03,a.fdir>0?.2:.215,flat)+Math.sin(f*PI)*.08;b[0].position.x=a.fdir*flat*.35;
  const E=(i,X,Y,Z)=>b[i].quaternion.setFromEuler(_e.set(X,Y,Z,'ZYX'));
  E(0,-c[5]*.6+flat*a.froll*.5,c[4]*-.35,pel);E(1,-c[5]*.4,c[4]*.45,-c[2]);E(2,0,c[4]*.75,-c[3]);
  const up=(c[1]+c[2]+c[3])*(1-flat);E(3,0,c[7]*.4,up*.4);E(4,0,c[7]*.6-c[4]*.6,up*.48-c[6]);
  for(const[o,s,U,F]of[[P_.LA,-1,B.LU,B.LF],[P_.RA,1,B.RU,B.RF]]){b[U].quaternion.setFromAxisAngle(_v.set(0,0,1),c[o]+up*.0);_q.setFromAxisAngle(_v.set(1,0,0),-c[o+1]*s);b[U].quaternion.multiply(_q);_q.setFromAxisAngle(_v.set(0,1,0),c[o+2]*s);b[U].quaternion.multiply(_q);E(F,0,0,c[o+3])}
  const pg=flat>.5?0:pel;for(const[o,s,T,SH,FT_]of[[P_.LL,-1,B.LT,B.LS,B.LFt],[P_.RL,1,B.RT,B.RS,B.RFt]]){b[T].quaternion.setFromAxisAngle(_v.set(0,0,1),c[o]-pg*(1-flat));_q.setFromAxisAngle(_v.set(1,0,0),-c[o+1]*s);b[T].quaternion.multiply(_q);E(SH,0,0,-c[o+2]);E(FT_,0,0,c[o+3]-(c[o]-c[o+2]))}
  // recorded motion takes over wherever a recording fits what he's doing
  {const mt=(k,v,r)=>{a[k]=(a[k]||0)+(v-(a[k]||0))*(a.cut?1:damp(r,dt))};const lk=['run','carry','hold','catch','stiff','onehand','stumble','ready','stance','throw0','throw1'].includes(nm_)||!nm_,loc=!down&&sp>.7&&!back&&lk&&!(mv&&mv.type==='hurdle')&&!om&&nm_!=='lunge'&&nm_!=='block';mt('mL',loc&&!sc?1:0,sc?40:om?26:12);
    const rdy=!down&&!loc&&sp<=.7&&e.side==='D'&&(nm_==='ready'||nm_==='stance')&&!LINE.has(a.role)&&!['DE1','DE2'].includes(a.role)&&ph!=='dead';mt('mR',rdy?1:0,8);const hu=!om&&(nm_==='hurdle'||mv&&mv.type==='hurdle');mt('mH',hu&&!rot?1:0,16);a.hT=hu?(a.hT||0)+dt:0;
    if(down){a.dT=(a.dT??0)+dt}else a.dT=0;mt('mD',down&&!rot?1:0,down?14:7);
    if(a.mL>.01){locoClip(a,sp);const ball=isC||(e===qb&&e.hasBall),th=nm_==='throw0'||nm_==='throw1',sl=mv&&mv.type==='stiff'||nm_==='stiff'||nm_==='stumble';applyClip(a,a.mL*(1-flat),i=>i===0?1:(i>=8&&i<=10)&&(ball||th)?0:(i>=5&&i<=7)&&(th||sl||e===qb&&!isC&&ball)?0:i===4?.35:1);
      _q.setFromAxisAngle(_v.set(1,0,0),-c[5]*.55);b[0].quaternion.premultiply(_q);if(e.side==='D'&&sp>5){_q.setFromAxisAngle(_v.set(0,0,1),-.08);b[1].quaternion.multiply(_q)}}
    if(a.mR>.01){const n=clip('ready').n-1,u=(tm*9+a.seed*60)%(2*n);sampleTo('ready',u>n?2*n-u:u,1,true);applyClip(a,a.mR)}
    if(a.mH>.01){sampleTo('hurdle',4+cl(a.hT/.62,0,1)*24,1,true);CH[1]=1;applyClip(a,a.mH,i=>i>=8&&i<=10&&isC?0:1)}
    if(a.mD>.01){if(a.fdir<0)sampleTo('fallB',14+a.dT*46,1,true);else sampleTo('getup',Math.max(0,62-a.dT*150),1,true);const w=a.mD;b[0].position.x*=1-w;if(isC)applyClip(a,w,i=>i>=8&&i<=10?.35:1);else applyClip(a,w);
      if(a.fdir<0)b[0].position.x+=-(.35*Math.min(1,a.dT*2))*w;_q.setFromAxisAngle(_v.set(0,1,0),a.froll*.8*Math.min(1,a.dT*2.5));b[0].quaternion.premultiply(_q);
      // each man comes to rest a little differently
      const s=(a.seed-.5)*Math.min(1,a.dT*2);_q.setFromAxisAngle(_v.set(0,0,1),s*.5);b[B.LT].quaternion.multiply(_q);_q.setFromAxisAngle(_v.set(0,0,1),-Math.abs(s)*1.1);b[B.RS].quaternion.multiply(_q);_q.setFromAxisAngle(_v.set(1,0,0),s*.7);b[B.LU].quaternion.multiply(_q)}
    a.cut=false}
  // the pivot foot stays glued to the turf while the rest of him goes round it
  if(sc){const f=spf(),L=sc.s>0?B.LFt:B.RFt,R_=sc.s>0?B.RFt:B.LFt,on=f>.09&&f<.60?1:f>.68&&f<.82?2:0;a.root.updateMatrixWorld(true);if(on){a.b[on===1?L:R_].getWorldPosition(_v);if(sc.pk!==on){sc.pk=on;sc.px=_v.x;sc.pz=_v.z}sc.tx=(sc.ox||0)+(sc.px-_v.x);sc.tz=(sc.oz||0)+(sc.pz-_v.z)}else{sc.tx=0;sc.tz=0;sc.pk=0}
    // he still has to keep up with where the game says he is, so the plant drags instead of teleporting
    const lim=.55;sc.ax=sc.ax??0;sc.az_=sc.az_??0;const gx=on?cl(sc.px-_v.x,-lim,lim):0,gz=on?cl(sc.pz-_v.z,-lim,lim):0,k=damp(on?22:9,dt);sc.ax+=(gx-sc.ax)*k;sc.az_+=(gz-sc.az_)*k;a.root.position.x+=sc.ax;a.root.position.z+=sc.az_}
  if(a.ik[0]>.01&&a.TL)armIK(a,-1,...a.TL,a.ik[0]*(1-flat));if(a.ik[1]>.01&&a.TR)armIK(a,1,...a.TR,a.ik[1]*(1-flat));
}
// ================= WORLD: field, stadium, crowd, sky, light =================
const TODS={
  night:{key:[-46,62,-30],keyC:0xf4f8ff,keyI:1.5,fill:[55,48,62],fillC:0xdfe9ff,fillI:.42,sky:0xb9cdf2,gnd:0x2c4320,hemi:.34,top:'#04060d',mid:'#0b1326',hor:'#25324e',fog:0x131c30,fogD:.0032,env:.62,rim:[.07,.085,.115],crowd:.5,exp:1.0,bloom:.11,lamp:1,vol:.8,wet:0},
  rain:{key:[-46,62,-30],keyC:0xeaf2ff,keyI:1.3,fill:[55,48,62],fillC:0xcfdcff,fillI:.36,sky:0xa9bfe6,gnd:0x26381f,hemi:.32,top:'#05070c',mid:'#0c121e',hor:'#1e2738',fog:0x18202f,fogD:.0052,env:.72,rim:[.09,.105,.135],crowd:.42,exp:1.05,bloom:.15,lamp:1,vol:1.0,wet:1},
  dusk:{key:[95,26,-34],keyC:0xffb878,keyI:1.9,fill:[-50,50,50],fillC:0xa9bfff,fillI:.6,sky:0x9fb0e6,gnd:0x3a3f22,hemi:.36,top:'#16264f',mid:'#6a5a86',hor:'#ff9a5c',fog:0x7a627a,fogD:.0026,env:.85,rim:[.13,.08,.055],crowd:.62,exp:1.0,bloom:.12,lamp:.85,vol:1.0,wet:0},
  day:{key:[-30,70,-44],keyC:0xfff0d6,keyI:2.0,fill:[50,40,60],fillC:0xbfd6ff,fillI:.35,sky:0xbfdcff,gnd:0x51663a,hemi:.48,top:'#2a6fc4',mid:'#6fa9e4',hor:'#cfe4f5',fog:0xa9c3dc,fogD:.0019,env:.8,rim:[.04,.05,.06],crowd:.95,exp:.9,bloom:.07,lamp:.2,vol:.3,wet:0}};
function skyTex(D){return tex(canv(512,512,(g,W,H_)=>{const l=g.createLinearGradient(0,0,0,H_);l.addColorStop(0,D.top);l.addColorStop(.3,D.mid);l.addColorStop(.5,D.hor);l.addColorStop(.52,D.hor);l.addColorStop(1,'#05070c');g.fillStyle=l;g.fillRect(0,0,W,H_);
  sd=5;if(D===TODS.night||D===TODS.rain)for(let i=0;i<(D===TODS.rain?0:260);i++){g.fillStyle=`rgba(255,255,255,${.1+sr()*.5})`;g.fillRect(sr()*W,sr()*H_*.38,1,1)}
  else for(let c=0;c<16;c++){const x=sr()*W,y=H_*(.2+sr()*.24),n=26;for(let i=0;i<n;i++){const r=6+sr()*22,px=x+(sr()-.5)*120,py=y+(sr()-.5)*12;const q=g.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,D===TODS.dusk?'rgba(255,190,150,.11)':'rgba(255,255,255,.12)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(px-r,py-r,r*2,r*2)}}}))}
function grassTex(){return tex(canv(512,512,(g,W)=>{sd=3;g.fillStyle='#7c7c7c';g.fillRect(0,0,W,W);for(let i=0;i<15000;i++){const x=sr()*W,y=sr()*W,l=5+sr()*11,a=-PI/2+(sr()-.5)*1.7,v=60+sr()*150|0;g.strokeStyle=`rgba(${v},${v},${v*.86|0},.5)`;g.lineWidth=.7+sr()*1.1;for(const ox of x<16?[0,W]:x>W-16?[0,-W]:[0])for(const oy of y<16?[0,W]:y>W-16?[0,-W]:[0]){g.beginPath();g.moveTo(x+ox,y+oy);g.lineTo(x+ox+Math.cos(a)*l,y+oy+Math.sin(a)*l);g.stroke()}}
  for(let i=0;i<500;i++){g.fillStyle='rgba(20,18,14,.35)';g.fillRect(sr()*W,sr()*W,1.4,1.4)}}),false,true)}
function noiseTex(){return tex(canv(256,256,(g,W)=>{sd=9;const im=g.createImageData(W,W),d=im.data,o=[4,8,16,32].map(n=>{const a=[];for(let i=0;i<n*n;i++)a.push(sr());return[n,a]});for(let y=0;y<W;y++)for(let x=0;x<W;x++){let v=0,s=0;o.forEach(([n,a],k)=>{const u=x/W*n,w=y/W*n,x0=u|0,y0=w|0,fx=u-x0,fy=w-y0,q=(i,j)=>a[(j%n)*n+i%n],sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy),m=1/(k+1);v+=mix(mix(q(x0,y0),q(x0+1,y0),sx),mix(q(x0,y0+1),q(x0+1,y0+1),sx),sy)*m;s+=m});const i=(y*W+x)*4;d[i]=d[i+1]=d[i+2]=v/s*255;d[i+3]=255}g.putImageData(im,0,0)}),false,true)}
// low-res copy of the painted field, so the 3D blades take the colour of the paint they grow through
function paintMap(T){return tex(canv(2048,910,(c,W,H_)=>{const k=W/120;c.fillStyle='#000';c.clearRect(0,0,W,H_);c.scale(k,k);c.textAlign='center';c.textBaseline='middle';
    for(let y=10;y<=50;y+=10)for(const X of y<50?[10+y,110-y]:[60])for(const far of[0,1]){c.save();c.translate(X,far?12.6:40.7);if(far)c.rotate(PI);c.scale(1.15,1);c.font=`800 2.32px ${FONT}`;c.fillStyle='rgb(140,142,138)';const n=String(y);c.fillText(n[0],-.78,.07);c.fillText(n[1],.78,.07);c.restore()}
    for(const[X,q]of[[5,-PI/2],[115,PI/2]]){c.save();c.translate(X,FCZ);c.rotate(q);c.font=`800 7.8px ${FONT}`;const s=String(T.name||T.abbr).toUpperCase(),w=c.measureText(s).width;c.scale(Math.min(1.55,40.3/w),1);c.fillStyle=T.c2;c.fillText(s,0,.4);c.restore()}
    c.fillStyle='rgb(140,142,138)';c.beginPath();c.arc(60,FCZ,6.35,0,7);c.fill();c.fillStyle=T.c1;c.beginPath();c.arc(60,FCZ,5.9,0,7);c.fill();c.fillStyle=T.c2;const s=String(T.abbr||'').toUpperCase();c.font=`800 ${s.length>2?5.8:7.3}px ${FONT}`;c.fillText(s,60,FCZ+.4)}))}
// turf that tears up where players plant, cut and land
function wearInit(){S.wc=canv(1024,455,(g,W,H_)=>{g.fillStyle='#000';g.fillRect(0,0,W,H_);sd=51;const q=G.c?G.c.q||1:1;for(let i=0;i<260*q;i++){const x=(12+sr()*96)/120*W,y=(FCZ+(sr()+sr()+sr()-1.5)*13)/53.33*H_;g.fillStyle=`rgba(255,0,0,${sr()*.22})`;g.beginPath();g.ellipse(x,y,1+sr()*5,1+sr()*3,sr()*3,0,7);g.fill()}});S.wt=new T3.CanvasTexture(S.wc);S.wt.needsUpdate=true}
function wear(x,z,r,a){if(!S.wc)return;const g=S.wc.getContext('2d'),X=x/120*1024,Y=z/53.33*455,k=1024/120;g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){g.fillStyle=`rgba(255,0,0,${a*(.4+Math.random()*.6)})`;g.beginPath();g.ellipse(X+(Math.random()-.5)*r*k,Y+(Math.random()-.5)*r*k,r*k*(.15+Math.random()*.3),r*k*(.1+Math.random()*.18),Math.random()*3,0,7);g.fill()}g.globalCompositeOperation='source-over';S.wd=true}
const FIELD_GLSL=`uniform sampler2D tG,tN,tP,tW;uniform float uLos,uFd,uT,uWet;uniform vec3 uEz;
float cov(float d,float w,float a){return clamp((w-abs(d))/a+.5,0.,1.)*min(1.,w*2./a);}
float band(float v,float a,float b,float w){return clamp((v-a)/w+.5,0.,1.)*clamp((b-v)/w+.5,0.,1.);}
// base colour of the turf at a point: rgb, a = how much of it is paint
vec4 turf(vec2 P,vec2 aa,float gd,out float wr){
float n1=texture2D(tN,P*.021).r,n2=texture2D(tN,P*.11+.3).r;float st=mod(floor(P.x/5.),2.);float inF=band(P.x,0.,120.,aa.x)*band(P.y,0.,53.33,aa.y);
vec3 gr=mix(vec3(.017,.047,.010),vec3(.052,.112,.026),clamp(gd,0.,1.));gr*=mix(.78,1.15,st*inF+(1.-inF)*.35);gr*=.72+.56*n1;gr=mix(gr,gr*vec3(1.3,1.08,.72),smoothstep(.5,.78,n2)*.55);
wr=texture2D(tW,vec2(P.x/120.,1.-P.y/53.33)).r*inF;wr=smoothstep(.18,.85,wr+(n2-.5)*.5*step(.02,wr));
float ez=inF*(1.-band(P.x,10.,110.,aa.x));float pk=smoothstep(.1,.5,gd+n2*.25);
gr=mix(gr,uEz*(.4+.85*gd),ez*.88*pk);
float L=0.;float fx=mod(P.x+2.5,5.)-2.5;float inP=band(P.x,9.9,110.1,aa.x)*band(P.y,0.,53.33,aa.y);
L=max(L,cov(fx,.058,aa.x)*inP);L=max(L,cov(P.x-10.,.12,aa.x)*inF);L=max(L,cov(P.x-110.,.12,aa.x)*inF);
float t1=mod(P.x+.5,1.)-.5;float tk=cov(t1,.055,aa.x)*inP;float hz=max(max(cov(P.y-23.58,.34,aa.y),cov(P.y-29.75,.34,aa.y)),max(cov(P.y-.9,.34,aa.y),cov(P.y-52.43,.34,aa.y)));L=max(L,tk*hz);
float bord=band(P.x,-2.,122.,aa.x)*band(P.y,-2.,55.33,aa.y)*(1.-inF);L=max(L,bord);
gr=mix(gr,vec3(.43,.445,.43)*(.4+.95*gd),L*mix(.97,pk,.6));
gr=mix(gr,vec3(.062,.042,.022)*(.55+.9*gd),wr*.78*(1.-.3*L));
float outB=1.-band(P.x,-2.,122.,aa.x)*band(P.y,-2.,55.33,aa.y);gr=mix(gr,gr*.62,outB);return vec4(gr,max(L,ez));}
`;
function buildFieldMesh(grp){const T=G.userHome?G.userT:G.oppT;wearInit();const U=S.fu={tG:{value:scn('grass')},tN:{value:noiseTex()},tP:{value:paintMap(T)},tW:{value:S.wt},uLos:{value:-50},uFd:{value:-50},uEz:{value:new T3.Color(T.c1).convertSRGBToLinear()},uT:{value:0},uWet:S.uWet};
  const m=new T3.MeshStandardMaterial({color:0xffffff,roughness:.93,metalness:0,envMapIntensity:.28});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader=inj(s.fragmentShader,'varying vec3 vW;\n'+FIELD_GLSL).replace('#include <map_fragment>',`
vec2 P=vW.xz;vec2 aa=max(fwidth(P),vec2(.002));float dist_=length(vViewPosition);
vec3 g1=texture2D(tG,P*.55).rgb,g2=texture2D(tG,vec2(P.y,-P.x)*.171+.4).rgb,g3=texture2D(tG,P*.047+.2).rgb;
float nearK=1.-smoothstep(7.,40.,dist_);float gd=mix(.5,g1.b*.62+g2.b*.38,.35+.65*nearK);gd=mix(gd,g3.b,.2);gd=clamp((gd-.5)*1.7+.5,0.,1.);float wr;vec4 tf=turf(P,aa,gd,wr);
float a1=cov(P.x-uLos,.09,aa.x)*step(0.,P.y)*step(P.y,53.33),a2=cov(P.x-uFd,.1,aa.x)*step(0.,P.y)*step(P.y,53.33);
tf.rgb=mix(tf.rgb,vec3(.03,.16,.85),a1*.8);tf.rgb=mix(tf.rgb,vec3(.95,.62,.02),a2*.85);totalEmissiveRadiance+=vec3(.0,.06,.42)*a1+vec3(.42,.25,.0)*a2;
float pud=uWet*smoothstep(.52,.7,texture2D(tN,P*.035+.6).r*.65+texture2D(tN,P*.16).r*.35-gd*.12);
diffuseColor.rgb=tf.rgb*(1.-.35*uWet)*(1.-.4*pud);`)
     .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(mix(.95,.55,uWet)-.1*tf.a,.1,pud);')
     .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec2 q=((g1.rg-.5)*1.5+(g2.rg-.5))*(1.1*nearK+.25)*(1.-pud*.9);float rp=0.;if(pud>.05){vec2 c=floor(P*1.7),f=fract(P*1.7)-.5;float h=fract(sin(dot(c,vec2(41.3,289.1)))*4375.5),tt=fract(uT*.9+h);float d=length(f);rp=sin((d-tt*.5)*60.)*exp(-pow((d-tt*.5)*14.,2.))*(1.-tt);q+=normalize(f+1e-4)*rp*.3*pud;}
vec3 wn=normalize(vec3(q.x,1.,-q.y));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`)};
  const g=new T3.PlaneGeometry(190,120);g.rotateX(-PI/2);const f=new T3.Mesh(g,m);f.position.set(FCX,0,FCZ);f.receiveShadow=true;grp.add(f);
  // painted numbers, end zone words, midfield mark
  const paint=(w,h,W_,H_,fn)=>{const t=tex(canv(W_,H_,(c)=>{fn(c);c.globalCompositeOperation='destination-out';sd=21;for(let i=0;i<W_*H_/260;i++){c.fillStyle=`rgba(0,0,0,${sr()*.42})`;c.fillRect(sr()*W_,sr()*H_,1+sr()*2,2+sr()*5)}}));const o=new T3.Mesh(new T3.PlaneGeometry(w,h).rotateX(-PI/2),new T3.MeshStandardMaterial({map:t,color:0x7c7c7c,transparent:true,roughness:S.D.wet?.6:.95,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,envMapIntensity:.2}));o.receiveShadow=true;o.position.y=.006;grp.add(o);return o};
  // arrow side: 1 points to the reader's right, -1 left, 0 none (midfield)
  const num=(y,ar)=>paint(4.6,2.1,460,210,c=>{c.fillStyle='#e9ece8';c.font=`800 232px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.save();c.translate(230,112);c.scale(1.15,1);const n=String(y);c.fillText(n[0],-78,0);c.fillText(n[1],78,0);c.restore();if(ar){const X=x=>230+ar*(x-230);c.beginPath();c.moveTo(X(448),105);c.lineTo(X(412),88);c.lineTo(X(412),122);c.fill()}});
  for(let y=10;y<=50;y+=10)for(const X of y<50?[10+y,110-y]:[60])for(const far of[0,1]){const dir=y===50?0:X<60?-1:1,o=num(y,far?-dir:dir);o.position.set(X,.006,far?12.6:40.7);o.rotation.y=far?PI:0}
  for(const[X,r]of[[5,PI/2],[115,-PI/2]]){const o=paint(44,8,1408,256,c=>{c.textAlign='center';c.textBaseline='middle';c.font=`800 250px ${FONT}`;c.lineWidth=16;c.lineJoin='round';c.strokeStyle=T.c1==='#ffffff'?'#222':shade(T.c1,-.6);const s=String(T.name||T.abbr).toUpperCase();c.save();c.translate(704,142);const w=c.measureText(s).width;c.scale(Math.min(1.55,1290/w),1);c.strokeText(s,0,0);c.fillStyle=T.c2;c.fillText(s,0,0);c.restore()});o.position.set(X,.006,FCZ);o.rotation.y=r}
  {const o=paint(13,13,512,512,c=>{c.translate(256,256);c.fillStyle='#e9ece8';c.beginPath();c.arc(0,0,250,0,7);c.fill();c.fillStyle=T.c1;c.beginPath();c.arc(0,0,232,0,7);c.fill();c.strokeStyle=T.c2;c.lineWidth=10;c.beginPath();c.arc(0,0,204,0,7);c.stroke();c.fillStyle=T.c2;c.textAlign='center';c.textBaseline='middle';const s=String(T.abbr||'').toUpperCase();c.font=`800 ${s.length>2?230:290}px ${FONT}`;c.fillText(s,0,16)});o.position.set(60,.0055,FCZ)}
}
function ring(off,n){const hx=68+off,hz=35.5+off,r=15+off*.9,p=[];const per=[];const seg=[[hx-r,hz,-1,0,2*(hx-r)],[-(hx-r),hz-r,0,0,0]];
  // walk a rounded rectangle, uniform-ish spacing
  const L=[2*(hx-r),PI/2*r,2*(hz-r),PI/2*r,2*(hx-r),PI/2*r,2*(hz-r),PI/2*r],tot=L.reduce((a,b)=>a+b,0);
  for(let i=0;i<=n;i++){let s=(i%n)/n*tot,k=0;while(k<7&&s>L[k]){s-=L[k];k++}let x,z,nx,nz;const f=s/L[k];
    if(k===0){x=-(hx-r)+s;z=-hz;nx=0;nz=-1}else if(k===1){const a=-PI/2+f*PI/2;nx=Math.cos(a);nz=Math.sin(a);x=hx-r+nx*r;z=-(hz-r)+nz*r}else if(k===2){x=hx;z=-(hz-r)+s;nx=1;nz=0}else if(k===3){const a=f*PI/2;nx=Math.cos(a);nz=Math.sin(a);x=hx-r+nx*r;z=hz-r+nz*r}else if(k===4){x=hx-r-s;z=hz;nx=0;nz=1}else if(k===5){const a=PI/2+f*PI/2;nx=Math.cos(a);nz=Math.sin(a);x=-(hx-r)+nx*r;z=hz-r+nz*r}else if(k===6){x=-hx;z=hz-r-s;nx=-1;nz=0}else{const a=PI+f*PI/2;nx=Math.cos(a);nz=Math.sin(a);x=-(hx-r)+nx*r;z=-(hz-r)+nz*r}
    p.push([x+FCX,z+FCZ,nx,nz])}p.len=tot;return p}
function strip(o0,y0,o1,y1,n,rep){const st=Math.max(1,Math.ceil(Math.abs(o1-o0)/3.2)),p=[],u=[],ix=[];for(let k=0;k<=st;k++){const f=k/st,a=ring(mix(o0,o1,f),n),y=mix(y0,y1,f);for(let i=0;i<=n;i++){p.push(a[i][0],y,a[i][1]);u.push(i/n*rep,f);if(i<n&&k<st){const q=k*(n+1)+i,r=q+n+1;ix.push(q,r,q+1,q+1,r,r+1)}}}const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(p,3));g.setAttribute('uv',new T3.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return g}
function fanTex(){return tex(canv(1024,384,g=>{sd=13;for(let r=0;r<2;r++)for(let i=0;i<8;i++){const x=i*128+64,y=r*192,up=r===1;g.save();g.translate(x,y);const bw=36+sr()*8,skin=(v)=>`rgb(0,${v|0},0)`,sh=v=>`rgb(${v|0},0,0)`,o=v=>`rgb(0,0,${v|0})`;
    // legs
    g.fillStyle=o(60);g.fillRect(-24,150,20,42);g.fillRect(4,150,20,42);
    // torso
    const l=g.createLinearGradient(-bw,0,bw,0);l.addColorStop(0,sh(110));l.addColorStop(.45,sh(235));l.addColorStop(1,sh(130));g.fillStyle=l;g.beginPath();g.moveTo(-bw,86);g.quadraticCurveTo(-bw+4,72,-14,68);g.lineTo(14,68);g.quadraticCurveTo(bw-4,72,bw,86);g.lineTo(bw-5,160);g.lineTo(-bw+5,160);g.fill();
    // arms
    g.lineCap='round';g.lineWidth=17;g.strokeStyle=sh(180);if(up){const a=sr()*14;g.beginPath();g.moveTo(-bw+4,86);g.lineTo(-bw-8+a,50);g.moveTo(bw-4,86);g.lineTo(bw+8-a,48);g.stroke();g.lineWidth=11;g.strokeStyle=skin(190);g.beginPath();g.moveTo(-bw-8+a,48);g.lineTo(-bw+6+a,12);g.moveTo(bw+8-a,46);g.lineTo(bw-4-a,10);g.stroke()}
    else{g.beginPath();g.moveTo(-bw+3,88);g.lineTo(-bw-3,124);g.moveTo(bw-3,88);g.lineTo(bw+3,124);g.stroke();g.lineWidth=11;g.strokeStyle=skin(180);g.beginPath();g.moveTo(-bw-2,124);g.lineTo(-10,142);g.moveTo(bw+2,124);g.lineTo(10,144);g.stroke()}
    // head
    const h=g.createRadialGradient(-6,36,3,0,42,24);h.addColorStop(0,skin(235));h.addColorStop(1,skin(135));g.fillStyle=skin(140);g.fillRect(-8,56,16,16);g.fillStyle=h;g.beginPath();g.ellipse(0,44,17,21,0,0,7);g.fill();
    if(i%3===0){g.fillStyle=sh(215);g.beginPath();g.ellipse(0,32,19,13,0,PI,0);g.fill();g.fillRect(-19,30,38,5)}else{g.fillStyle=o(120+sr()*100);g.beginPath();g.ellipse(0,33,19,i%3===1?15:18,0,PI,0);g.fill();if(i%3===2){g.fillRect(-19,32,7,26);g.fillRect(12,32,7,26)}}
    g.fillStyle='rgba(0,0,40,1)';g.fillRect(-9,43,5,3);g.fillRect(4,43,5,3);g.restore()}}),false)}
function buildCrowd(grp,seats,D,close){const N=seats.length,g=new T3.InstancedBufferGeometry();const w=close?1.5:1.12,h=close?2.1:1.6;g.setAttribute('position',new T3.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));g.setAttribute('uv',new T3.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));g.setIndex([0,1,2,0,2,3]);
  const p=new Float32Array(N*3),c=new Float32Array(N*3),k=new Float32Array(N*4);const HT=G.userHome?G.userT:G.oppT,AT_=G.userHome?G.oppT:G.userT,cols=[HT.c1,HT.c1,HT.c1,HT.c2,'#e9e9ec','#e9e9ec','#2a2c33','#8d929d','#3b4a6b',HT.c1,'#7b2d2d',AT_.c1],pc=cols.map(x=>new T3.Color(x).convertSRGBToLinear()),tmp=new T3.Color();
  sd=77;for(let i=0;i<N;i++){const s=seats[i];p.set(s,i*3);tmp.copy(s.col?s.col:pc[sr()*pc.length|0]);const j=.7+sr()*.5;c[i*3]=tmp.r*j;c[i*3+1]=tmp.g*j;c[i*3+2]=tmp.b*j;k[i*4]=sr()*8|0;k[i*4+1]=sr();k[i*4+2]=.86+sr()*.2;k[i*4+3]=sr()}
  g.setAttribute('iP',new T3.InstancedBufferAttribute(p,3));g.setAttribute('iC',new T3.InstancedBufferAttribute(c,3));g.setAttribute('iK',new T3.InstancedBufferAttribute(k,4));g.instanceCount=N;
  const m=new T3.ShaderMaterial({uniforms:Object.assign(S.cu,{tF:{value:S.fanT||(S.fanT=fanTex())},uA:{value:D.crowd},uFog:{value:new T3.Color(D.fog).convertSRGBToLinear()},uFD:{value:D.fogD}}),side:T3.DoubleSide,
    vertexShader:`attribute vec3 iP;attribute vec3 iC;attribute vec4 iK;uniform float uT,uCheer;varying vec2 vU;varying vec3 vC;varying float vS,vD,vF;
void main(){vec3 d=cameraPosition-iP;d.y=0.;d=normalize(d);vec3 r=normalize(cross(vec3(0.,1.,0.),d));
 float ph=iK.y*6.283,ex=clamp(uCheer,0.,1.);float up=step(1.-ex*.86-.04,fract(iK.y*7.3+floor(uT*(.5+iK.w))*.37));
 float hop=up*abs(sin(uT*(5.+iK.w*3.)+ph))*.28*ex;vec3 P=iP+r*position.x*${w.toFixed(2)}*iK.z+vec3(0.,position.y*${h.toFixed(2)}*iK.z+hop+sin(uT*1.3+ph)*.02,0.);
 vU=vec2((uv.x+iK.x)/8.,(uv.y+1.-up)*.5);vU.y=(uv.y+(1.-up))*.5;vC=iC;vS=iK.w;vF=step(.9994-ex*.002,fract(sin(iK.y*91.7+floor(uT*9.)*.731)*437.5));
 vec4 mv=viewMatrix*vec4(P,1.);vD=-mv.z;gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`uniform sampler2D tF;uniform float uA,uFD;uniform vec3 uFog;varying vec2 vU;varying vec3 vC;varying float vS,vD,vF;
void main(){vec4 t=texture2D(tF,vU);if(t.a<.45)discard;vec3 sk=mix(vec3(.62,.36,.22),vec3(.16,.075,.035),smoothstep(.25,.9,vS));vec3 c=vC*t.r*1.15+sk*t.g+vec3(.05,.04,.035)*t.b;c*=uA*(.55+.45*fract(vS*13.));
 float f=1.-exp(-uFD*uFD*vD*vD);c=mix(c,uFog,f);c+=vec3(9.)*vF;gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
}`});const o=new T3.Mesh(g,m);o.frustumCulled=false;grp.add(o)}
function boardTex(){const H=G.userHome?G.userT:G.oppT,A=G.userHome?G.oppT:G.userT;return tex(canv(2048,64,(g,W,h)=>{g.fillStyle=shade(H.c1,-.45);g.fillRect(0,0,W,h);const it=[[(H.name||'')+'',H.c1,H.c2],['MAKE SOME NOISE','#0b0d14','#ffd23f'],[(H.city||'').toUpperCase(),H.c2,H.c1],['GRIDIRON','#e9ecef','#14161c'],['17 & 0','#0b0d14','#ffffff']];let x=0,w=W/it.length;it.forEach(([t,b,c])=>{g.fillStyle=b;g.fillRect(x,0,w,h);g.fillStyle=c;g.font=`800 50px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(t).toUpperCase(),x+w/2,h/2+3,w-24);x+=w});g.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<W;i+=4)g.fillRect(i,0,1,h);for(let i=0;i<h;i+=4)g.fillRect(0,i,W,1)}),true,true)}
let buildGrassLater=null;
function buildStadium3(grp,D){const n=160,lam=(c,o={})=>new T3.MeshStandardMaterial(Object.assign({color:new T3.Color(c).convertSRGBToLinear(),roughness:.9,metalness:0,side:T3.DoubleSide,envMapIntensity:.3},o)),add=(g,m,sh)=>{const o=new T3.Mesh(g,m);if(sh)o.receiveShadow=true;grp.add(o);return o};
  const ct=scn('concrete');const con=lam(0x3a3e48),dk=lam(0x181b22),H=G.userHome?G.userT:G.oppT;
  const bt=S.bt=boardTex(),led=S.led=new T3.MeshBasicMaterial({map:bt,side:T3.DoubleSide});led.color.setScalar(D.lamp>.5?1.75:1.1);
  // field wall with LED ribbon, lower bowl, suites, upper bowl, canopy
  const cut=buildTunnel(grp),cp=m=>{m.clippingPlanes=cut;m.clipIntersection=true;return m};led.clippingPlanes=cut;led.clipIntersection=true;const con0=cp(lam(0x3a3e48));add(strip(0,0,0,.35,n,1),cp(lam(H.c1,{roughness:.6})));add(strip(0,.35,0,1.25,n,7),led);add(strip(0,1.25,.7,1.3,n,1),con0);
  add(strip(.7,1.3,28,15.2,n,1),con0);
  const glass=new T3.MeshBasicMaterial({map:tex(canv(1024,64,(g,W,h)=>{g.fillStyle='#0a0c12';g.fillRect(0,0,W,h);sd=31;for(let x=0;x<W;x+=16){const l=g.createLinearGradient(0,0,0,h);const v=sr();l.addColorStop(0,`rgba(255,${190+v*40|0},${120+v*60|0},${.35+v*.5})`);l.addColorStop(1,`rgba(120,80,40,${.3+v*.3})`);g.fillStyle=l;g.fillRect(x+1,6,14,h-12);if(v>.35){g.fillStyle='rgba(10,8,8,.8)';const q=x+3+v*6;g.beginPath();g.arc(q,30,3,0,7);g.fill();g.fillRect(q-4,33,8,30)}}}),true,true),side:T3.DoubleSide});glass.map.repeat.set(1,1);glass.color.setScalar(1.25);
  add(strip(28,15.2,28,18.4,n,10),glass);add(strip(28,18.4,21,19.2,n,1),dk);add(strip(21,19.2,21,20.7,n,8),led);add(strip(21,20.7,21.6,21,n,1),con);
  add(strip(21.6,21,50,42,n,1),con);add(strip(50,42,52,52,n,1),dk);add(strip(52,52,24,49,n,1),lam(0x2b2f38));add(strip(24,49,24,50.4,n,1),lam(0xc9ced8,{emissive:0x3a4256,emissiveIntensity:D.lamp}));add(strip(24,50.4,52,53.2,n,1),dk);
  // seats
  const seats=[],row=(o,y,gap)=>{const m=Math.max(8,ring(o,8).len/gap|0),p=ring(o,m);for(let i=0;i<m;i++){if(sr()<.05)continue;const a=i/m;/* aisles */if((i%26)<1)continue;const s=[p[i][0],y,p[i][1]];if(s[0]<-7&&y<TH+.6&&Math.abs(s[2]-TZ)<TW+.7)continue;seats.push(s)}};
  sd=41;const st=Q.lvl>1?1:Q.lvl?1.35:2,gp=Q.lvl>1?.78:Q.lvl?.98:1.25;for(let r=0;r<30;r+=st)row(1.6+r*.88,1.88+r*.448,gp);for(let r=0;r<28;r+=st)row(22.8+r*.98,22.05+r*.725,gp*1.12);
  buildCrowd(grp,seats,D,false);
  buildGrassLater=grp;
  // sidelines: players in kit, staff, photographers
  const sl=[],T1=G.userT,T2=G.oppT,col=x=>new T3.Color(x).convertSRGBToLinear();for(const[z,T]of[[-4.6,T1],[58,T2]])for(let i=0;i<(Q.lvl?34:54);i++){const s=[34+i*(Q.lvl?1.55:.98)+sr()*.5,0,z+(z<0?-1:1)*(Q.lvl?2.2+sr()*1.6:sr()*2.4)];s.col=col(sr()<.62?((T===G.userT)===G.userHome||T===G.oppT&&!G.userHome?T.c1:'#eceef0'):sr()<.5?'#1c1e25':T.c2);sl.push(s)}
  for(let i=0;i<26;i++){const e=i%2,s=[e?125+sr()*2:-5-sr()*2,0,6+sr()*42];if(Math.abs(s[2]-FCZ)<4||Math.abs(s[2]-TZ)<4.4)continue;s.col=col('#22242b');sl.push(s)}buildCrowd(grp,sl,Object.assign({},D,{crowd:D.crowd*1.5}),true);
  // lights
  const lamp=new T3.MeshBasicMaterial();lamp.color.setRGB(1,1.04,1.12).multiplyScalar(4+D.lamp*22);const lg=tex(canv(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.12,'rgba(235,243,255,.75)');q.addColorStop(.4,'rgba(170,200,255,.16)');q.addColorStop(1,'rgba(120,160,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128)}));
  const lp=ring(23.8,24);for(let i=0;i<24;i++){const q=lp[i],o=new T3.Mesh(new T3.PlaneGeometry(6.4,1.1),lamp);o.position.set(q[0]-q[2]*.4,48.9,q[1]-q[3]*.4);o.lookAt(FCX,0,FCZ);grp.add(o);if(D.lamp>.3){const s=new T3.Sprite(new T3.SpriteMaterial({map:lg,blending:T3.AdditiveBlending,depthWrite:false,transparent:true,opacity:.2*D.lamp,fog:false}));s.scale.set(19,13,1);s.position.copy(o.position).lerp(new T3.Vector3(FCX,20,FCZ),.03);grp.add(s)}}
  // big screens behind each end zone
  S.jc=canv(768,288,()=>{});S.jt=tex(S.jc);for(const s of[-1,1]){const o=new T3.Mesh(new T3.PlaneGeometry(30,11.2),new T3.MeshBasicMaterial({map:S.jt}));o.material.color.setScalar(1.7);o.position.set(FCX+s*(68+22),29,FCZ);o.rotation.y=-s*PI/2;grp.add(o);const f=new T3.Mesh(new T3.BoxGeometry(1,12.6,31.6),dk);f.position.set(FCX+s*(68+22.7),29,FCZ);grp.add(f)}
  // goal posts
  const yel=new T3.MeshStandardMaterial({color:new T3.Color(0xf2c21a).convertSRGBToLinear(),roughness:.35,metalness:.2});for(const s of[0,120]){const d=s?1:-1,x=s+d*.1,cy=(r,h)=>new T3.CylinderGeometry(r,r,h,12),P=(g,X,Y,Z,rx,rz)=>{const o=new T3.Mesh(g,yel);o.position.set(X,Y,Z);if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;o.castShadow=true;grp.add(o)};
    P(cy(.07,6.2),x,3.33,FCZ,PI/2);for(const z of[-3.08,3.08])P(cy(.05,10),x,8.33,FCZ+z);const c=new T3.CatmullRomCurve3([new T3.Vector3(x,3.33,FCZ),new T3.Vector3(x+d*.9,3.2,FCZ),new T3.Vector3(x+d*1.9,2.3,FCZ),new T3.Vector3(x+d*2,0,FCZ)]);P(new T3.TubeGeometry(c,18,.09,10),0,0,0);const pad=new T3.Mesh(cy(.28,2.2),lam(H.c1,{roughness:.5}));pad.position.set(x+d*2,1.1,FCZ);pad.castShadow=true;grp.add(pad)}
  const pm=new T3.MeshStandardMaterial({color:new T3.Color(0xff5a14).convertSRGBToLinear(),roughness:.6});for(const x of[-.05,10,110,120.05])for(const z of[-.1,53.43]){const o=new T3.Mesh(new T3.BoxGeometry(.12,.5,.12),pm);o.position.set(x,.25,z);o.castShadow=true;grp.add(o)}
}
function paintJumbo(){const c=S.jc.getContext('2d'),W=768,h=288,A=G.userHome?G.oppT:G.userT,H=G.userHome?G.userT:G.oppT,as=G.userHome?G.so:G.su,hs=G.userHome?G.su:G.so;c.fillStyle='#05070c';c.fillRect(0,0,W,h);[[A,as,0],[H,hs,W/2]].forEach(([T,s,x])=>{const l=c.createLinearGradient(x,0,x+W/2,h);l.addColorStop(0,T.c1);l.addColorStop(1,shade(T.c1,-.6));c.fillStyle=l;c.fillRect(x+6,6,W/2-12,h-70);c.fillStyle=T.c2;c.textAlign='center';c.textBaseline='middle';c.font=`800 74px ${FONT}`;c.fillText(T.abbr,x+W/8+14,110);c.fillStyle='#fff';c.font=`800 170px ${FONT}`;c.fillText(String(s),x+W*.34,126)});c.fillStyle='#ffd23f';c.font=`700 52px ${FONT}`;c.fillText(`${$('#qq').textContent}   ${$('#cc').textContent}   ${$('#dd').textContent}`,W/2,h-28);c.fillStyle='rgba(0,0,0,.2)';for(let i=0;i<h;i+=4)c.fillRect(0,i,W,1.4);S.jt.needsUpdate=true}
function buildEnv(D){const s=new T3.Scene();s.background=new T3.Color(D.mid).convertSRGBToLinear();const box=(x,y,z,w,h,d,c,k)=>{const m=new T3.Mesh(new T3.BoxGeometry(w,h,d),new T3.MeshBasicMaterial({color:new T3.Color(c).multiplyScalar(k)}));m.position.set(x,y,z);s.add(m)};
  box(0,-8,0,60,1,60,0x2c5a22,.7);for(let i=0;i<12;i++){const a=i/12*2*PI;box(Math.cos(a)*22,11,Math.sin(a)*22,5,1.2,5,0xffffff,D.lamp*9+1);box(Math.cos(a)*25,3,Math.sin(a)*25,13,7,13,0x3a3f4c,.6)}const L=D.key;box(L[0]*.35,L[1]*.35,L[2]*.35,5,5,5,D.keyC,8);box(0,24,0,60,.5,60,new T3.Color(D.top).getHex(),1.4);
  const pg=new T3.PMREMGenerator(R),t=pg.fromScene(s,.03).texture;pg.dispose();return t}

// ================= 3D GRASS: real blades around the camera, taking light, shadow, paint and wear from the field =================
function buildGrass(grp){if(!Q.lvl)return;const N=Q.lvl>1?42000:14000,SZ=Q.lvl>1?17:12,per=Q.lvl>1?4:3,p=[],q=[],ix=[];sd=61;
  for(let k=0;k<per;k++){const a=k/per*PI*2+sr(),l=.6+sr()*.6,cx=Math.cos(a)*.034*(.3+sr()),cz=Math.sin(a)*.034*(.3+sr()),w=.0046,dx=-Math.sin(a+.6)*w,dz=Math.cos(a+.6)*w,b=p.length/3,ln=.35+sr()*.5;p.push(cx-dx,0,cz-dz,cx+dx,0,cz+dz,cx+Math.cos(a)*.012*ln+dx*.6,l*.55,cz+Math.sin(a)*.012*ln+dz*.6,cx+Math.cos(a)*.034*ln,l,cz+Math.sin(a)*.034*ln);q.push(a,0,a,0,a,.55,a,1);ix.push(b,b+1,b+2,b,b+2,b+3)}
  const g=new T3.InstancedBufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(p,3));g.setAttribute('aB',new T3.Float32BufferAttribute(q,2));g.setIndex(ix);const I=new Float32Array(N*4);for(let i=0;i<N;i++){I[i*4]=sr()*SZ;I[i*4+1]=sr()*SZ;I[i*4+2]=sr();I[i*4+3]=sr()}g.setAttribute('iG',new T3.InstancedBufferAttribute(I,4));g.instanceCount=N;
  const m=new T3.ShaderMaterial({side:T3.DoubleSide,uniforms:Object.assign({},S.fu,S.su,{uC:{value:new T3.Vector2()},uK:{value:new T3.Color(S.D.keyC).convertSRGBToLinear().multiplyScalar(S.D.keyI)},uKd:{value:new T3.Vector3(...S.D.key).normalize()},uAm:{value:new T3.Color(S.D.sky).convertSRGBToLinear().multiplyScalar(S.D.hemi*1.15)},uFog:S.cu.uFog,uFD:S.cu.uFD,uFi:{value:new T3.Color(S.D.fillC).convertSRGBToLinear().multiplyScalar(S.D.fillI)}}),
    vertexShader:'attribute vec4 iG;attribute vec2 aB;uniform vec2 uC;uniform vec3 uK,uAm,uKd,uFi;varying vec3 vC;varying float vD;\n'+FIELD_GLSL.replace(/fwidth/g,'')+SH_GLSL+`
void main(){float S_=${SZ.toFixed(1)};vec2 o=mod(iG.xy-uC,S_)-S_*.5;vec2 P=uC+o;float r=length(o)/(S_*.5);float wr;vec4 t=turf(P,vec2(.03),.32+.5*iG.w,wr);
 vec4 pm=texture2D(tP,vec2(P.x/120.,1.-P.y/53.33));if(P.x>0.&&P.x<120.&&P.y>0.&&P.y<53.33){vec3 pc=pow(pm.rgb,vec3(2.2))*.62;t.rgb=mix(t.rgb,pc*(.5+.6*iG.w),pm.a*.92);}
 float h=(.026+.026*iG.z)*(1.-smoothstep(.72,1.,r))*(1.-.75*wr);float c=cos(iG.w*6.283),s=sin(iG.w*6.283);vec3 q=vec3(position.x*c-position.z*s,position.y*h,position.x*s+position.z*c);
 float wd=sin(uT*1.6+P.x*.7+P.y*.4)*.006+sin(uT*3.1+P.x*2.3)*.003;q.x+=wd*aB.y;q.z+=wd*.6*aB.y;vec3 W=vec3(P.x+q.x,q.y,P.y+q.z);
 float sh=shadowAt(vec3(P.x,.06,P.y));vec3 V_=normalize(cameraPosition-W);float tr=pow(max(0.,dot(-V_,uKd)),3.)*.9;
 vec3 al=t.rgb*(.55+.95*aB.y)*(1.-.3*uWet);vC=al*1.75*(uAm*(.55+.45*aB.y)+(uK*(.30+.28*aB.y+tr)*sh+uFi*.4)*.62);float sp=pow(max(0.,dot(normalize(V_+uKd),normalize(vec3(c*.4,.9,s*.4)))),26.);vC+=uK*sp*sh*(.012+.035*uWet)*aB.y;
 vec4 mv=viewMatrix*vec4(W,1.);vD=-mv.z;gl_Position=projectionMatrix*mv;if(h<.004)gl_Position=vec4(2.,2.,2.,1.);}`,
    fragmentShader:`varying vec3 vC;varying float vD;uniform vec3 uFog;uniform float uFD;void main(){float f=1.-exp(-uFD*uFD*vD*vD);gl_FragColor=vec4(mix(vC,uFog,f),1.);}`});
  S.gu=m.uniforms;const o=S.grass=new T3.Mesh(g,m);o.frustumCulled=false;grp.add(o)}
// ================= RAIN =================
function buildRain(grp){S.rain=null;if(!S.D.wet)return;const N=Q.lvl>1?5200:2600,g=new T3.InstancedBufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));g.setIndex([0,1,2,0,2,3]);const I=new Float32Array(N*4);for(let i=0;i<N*4;i++)I[i]=Math.random();g.setAttribute('iG',new T3.InstancedBufferAttribute(I,4));g.instanceCount=N;
  const m=new T3.ShaderMaterial({transparent:true,depthWrite:false,blending:T3.AdditiveBlending,side:T3.DoubleSide,uniforms:{uT:S.fu.uT,uL:{value:1}},vertexShader:`attribute vec4 iG;uniform float uT;varying float vA;varying vec2 vU;void main(){vec3 B=vec3(26.,13.,26.);vec3 p=iG.xyz*B;p.y-=uT*(13.+iG.w*5.);p.x+=uT*1.6;p=mod(p-cameraPosition,B)-B*.5+cameraPosition;vec3 up=normalize(vec3(-.12,1.,0.));vec3 d=cameraPosition-p;vec3 r=normalize(cross(up,d));float l=length(d);vec3 W=p+up*position.y*.42+r*position.x*(.006+l*.0011);vA=smoothstep(.6,2.,l)*(1.-smoothstep(9.,13.,l))*step(.0,W.y);vU=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);}`,fragmentShader:`varying float vA;varying vec2 vU;void main(){float a=(1.-abs(vU.x)*2.)*smoothstep(0.,.3,vU.y)*smoothstep(1.,.6,vU.y);gl_FragColor=vec4(vec3(.42,.48,.58)*a*vA*.42,1.);}`});const o=S.rain=new T3.Mesh(g,m);o.frustumCulled=false;o.renderOrder=4;grp.add(o)}
// shadow lookup shared by grass and volumetric light
const SH_GLSL=`uniform sampler2D tS;uniform mat4 uSM;
float upk(vec4 v){return dot(v,vec4(255./256./16777216.,255./256./65536.,255./256./256.,255./256.));}
float shadowAt(vec3 W){vec4 c=uSM*vec4(W,1.);vec3 q=c.xyz/c.w;if(q.x<.01||q.x>.99||q.y<.01||q.y>.99||q.z>1.)return 1.;return step(q.z-.0016,upk(texture2D(tS,q.xy)));}
`;
// ================= BENCH: full 3D teammates and staff on both sidelines (baked poses, instanced) =================
function buildBench(grp){if(!Q.lvl)return;const lv=Q.lvl;Q.lvl=0;const geo=[buildBody(0,0),buildBody(1,0)];Q.lvl=lv;const M4=new T3.Matrix4(),T_=[];for(const nm of['WR1','LB1']){const kind=nm==='WR1'?0:1;for(let v=0;v<2;v++){const a=new Actor(nm);a.c.fill(0);const t=a.t;poseIdle(t,v*3,.3,false);if(v){put(t,P_.RA,.25,.55,1.3,1.75);put(t,P_.LA,.25,.55,1.3,1.75)}else{put(t,P_.LA,1.0,.2,1.1,1.7)}for(let i=0;i<24;i++)a.c[i]=t[i];const E=(i,X,Y,Z)=>a.b[i].quaternion.setFromEuler(_e.set(X,Y,Z,'ZYX')),c=a.c;E(0,0,0,-c[1]);E(1,0,0,-c[2]);E(2,0,v?.25:-.2,-c[3]);E(4,0,v?-.4:.3,.05);for(const[o,s,U,F]of[[P_.LA,-1,B.LU,B.LF],[P_.RA,1,B.RU,B.RF]]){a.b[U].quaternion.setFromAxisAngle(_v.set(0,0,1),c[o]);_q.setFromAxisAngle(_v.set(1,0,0),-c[o+1]*s);a.b[U].quaternion.multiply(_q);_q.setFromAxisAngle(_v.set(0,1,0),c[o+2]*s);a.b[U].quaternion.multiply(_q);E(F,0,0,c[o+3])}for(const[o,s,T,SH]of[[P_.LL,-1,B.LT,B.LS],[P_.RL,1,B.RT,B.RS]]){a.b[T].quaternion.setFromAxisAngle(_v.set(0,0,1),c[o]+c[1]);_q.setFromAxisAngle(_v.set(1,0,0),-c[o+1]*s);a.b[T].quaternion.multiply(_q);E(SH,0,0,-c[o+2])}
      a.mesh.geometry=geo[kind];a.root.updateMatrixWorld(true);a.mesh.skeleton.update();const g=geo[kind].clone(),p=g.attributes.position,n=g.attributes.normal,q=new T3.Vector3(),b0=new T3.Vector3(),b1=new T3.Vector3();let mn=9;for(let i=0;i<p.count;i++){b0.fromBufferAttribute(p,i);b1.fromBufferAttribute(n,i).multiplyScalar(.01).add(b0);a.mesh.boneTransform(i,q.copy(b0));const w0=q.clone();
        // carry the normal through the same bones
        a.mesh.geometry.attributes.position.setXYZ(i,b1.x,b1.y,b1.z);a.mesh.boneTransform(i,q);a.mesh.geometry.attributes.position.setXYZ(i,b0.x,b0.y,b0.z);q.sub(w0).normalize();p.setXYZ(i,w0.x,w0.y,w0.z);n.setXYZ(i,q.x,q.y,q.z);mn=Math.min(mn,w0.y)}g.translate(0,-mn,0);g.deleteAttribute('skinIndex');g.deleteAttribute('skinWeight');T_.push([g,nm]);SC.remove(a.root)}}
  sd=91;for(const[z,T,home]of[[-4.3,G.userT,G.userHome],[57.7,G.oppT,!G.userHome]])T_.forEach(([g,nm],k)=>{const ros=Object.values(T.roster||{}).flat().filter(x=>x&&x.name),pl=ros.length?ros[(k*7+3)%ros.length]:{num:10+k,name:'',skin:k%4},m=kitMat(T,home,Object.assign({},pl),nm).clone();const src=kitMat(T,home,Object.assign({},pl),nm);m.onBeforeCompile=src.onBeforeCompile;m.uu=src.uu;m.skinning=false;m.customProgramCacheKey=()=>'bench';const N=Q.lvl>1?9:5,I=new T3.InstancedMesh(g,m,N);for(let i=0;i<N;i++){const x=36+(k+i*4+sr()*.7)*(Q.lvl>1?1.35:2.4),zz=z+(z<0?-1:1)*(sr()*1.5+(i%2)*.5),yw=(z<0?-PI/2:PI/2)+(sr()-.5)*1.3,s=.97+sr()*.07;M4.makeRotationY(yw).scale(_v.set(s,s,s)).setPosition(x,0,zz);I.setMatrixAt(i,M4)}I.frustumCulled=false;I.castShadow=false;I.receiveShadow=true;grp.add(I)})}
// ================= FIRST PERSON: hands, ball, helmet camera =================
function ballGeo(){const pts=[];for(let i=0;i<=44;i++){const t=i/44,y=(t-.5)*.31,r=.0935*Math.pow(Math.max(0,1-Math.pow(Math.abs(t-.5)*2,2.05)),.72);pts.push(new T3.Vector2(Math.max(.0005,r),y))}return new T3.LatheGeometry(pts,56)}
function ballMat(){const m=tex(canv(1024,512,(g,W,H_)=>{g.fillStyle='#6b3216';g.fillRect(0,0,W,H_);sd=17;for(let i=0;i<9000;i++){const v=sr();g.fillStyle=v>.5?'rgba(150,82,44,.28)':'rgba(40,16,6,.3)';g.beginPath();g.arc(sr()*W,sr()*H_,1.3+sr()*1.4,0,7);g.fill()}g.strokeStyle='rgba(24,9,3,.8)';g.lineWidth=3;for(let k=0;k<4;k++){g.beginPath();g.moveTo(k*W/4,0);g.lineTo(k*W/4,H_);g.stroke()}
    g.fillStyle='#ece9e0';for(const y of[.165,.8])for(const x of[W*.0,W*.5])g.fillRect(x+W*.02,H_*y,W*.46,H_*.032);
    g.fillStyle='#f2efe6';g.fillRect(W*.25-3,H_*.33,6,H_*.34);for(let i=0;i<8;i++)g.fillRect(W*.25-20,H_*(.345+i*.0425),40,8)}));
  const mt=new T3.MeshStandardMaterial({map:m,roughness:.6,envMapIntensity:.8});mt.onBeforeCompile=s=>{Object.assign(s.uniforms,{tLe:{value:scn('leather')},uWet:S.uWet});s.fragmentShader=inj(s.fragmentShader,'uniform sampler2D tLe;uniform float uWet;\n'+BUMP_GLSL).replace('#include <map_fragment>',`#include <map_fragment>
vec3 le=texture2D(tLe,vUv*vec2(2.6,1.6)).rgb,le2=texture2D(tLe,vUv*vec2(9.,5.)+.3).rgb;float wh=smoothstep(.5,.75,diffuseColor.b);diffuseColor.rgb*=mix(.55+.9*le.b,1.,wh*.7);diffuseColor.rgb*=1.-.3*uWet*(1.-wh);`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.5+.5*(le.b-.5),.7,wh)*mix(1.,.55,uWet);')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=bumpN(normal,vUv,(le.rg-.5)*2.+(le2.rg-.5)*1.4,1.5*(1.-wh*.6));')};return mt}
const BUMP_GLSL=`vec3 bumpN(vec3 N,vec2 uv,vec2 n,float k){vec3 q0=dFdx(vViewPosition),q1=dFdy(vViewPosition);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 S=q0*s1.y-q1*s0.y,T=-q0*s1.x+q1*s0.x;float d=max(dot(S,S),dot(T,T));if(d<=0.)return N;float iv=inversesqrt(d);float sg=sign(s0.x*s1.y-s1.x*s0.y);return normalize(N-(S*n.x+T*n.y)*iv*k*sg);}
`;
// real raised laces on the ball
function ballLaces(){const g=new T3.Group(),m=new T3.MeshStandardMaterial({color:new T3.Color('#e9e5da').convertSRGBToLinear(),roughness:.75}),R_=y=>.0935*Math.pow(Math.max(.02,1-Math.pow(Math.abs(y)*2/.31,2.05)),.72),a0=0;for(let i=0;i<8;i++){const y=-.047+i*.0135,c=[];for(let k=0;k<=8;k++){const a=(k/8-.5)*.36;c.push(new T3.Vector3(Math.cos(a)*(R_(y)+.0022*Math.cos((k/8-.5)*PI)+.0006),y,Math.sin(a)*(R_(y)+.0022*Math.cos((k/8-.5)*PI)+.0006)))}g.add(new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(c),10,.0028,7),m))}const c=[];for(let k=0;k<=10;k++){const y=-.055+k*.011;c.push(new T3.Vector3(R_(y)+.001,y,0))}g.add(new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(c),20,.0022,6),m));g.traverse(o=>{if(o.isMesh){o.castShadow=false;o.frustumCulled=false}});g.rotation.y=-PI/2*0;return g}
// skin shader for the close-up hands: pores, knuckle creases, nails, veins, light bleeding through
function skinMat(D,opt){const m=new T3.MeshStandardMaterial({roughness:.5,envMapIntensity:.55,skinning:!!D}),u=m.uu={uSk:{value:new T3.Color('#c58a66')},uGl:{value:0},uGc:{value:new T3.Color('#fff')},uGa:{value:new T3.Color('#c00')},uSweat:{value:.2},uDirt:{value:0}};const tips=[],dirs=[],nrm=[],kn=[];
  if(D){for(const c of[...D.fing,D.th]){const a=D.jp[c[c.length-2]],t=D.jp[c[c.length-1]],d=new T3.Vector3(t[0]-a[0],t[1]-a[1],t[2]-a[2]).normalize(),f=new T3.Vector3(...D.fl[c[c.length-1]]),n=new T3.Vector3().crossVectors(d,f).negate().normalize();tips.push(new T3.Vector3(...t));dirs.push(d);nrm.push(n.negate())}for(const c of D.fing)for(const k of[1,2,3])kn.push(new T3.Vector4(...D.jp[c[k]],k===1?.016:k===2?.0105:.008));for(const k of[1,2])kn.push(new T3.Vector4(...D.jp[D.th[k]],.011));
    u.uTip={value:tips};u.uDir={value:dirs};u.uNr={value:nrm};u.uKn={value:kn}}
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u,{tLe:{value:scn('leather')},tCl:{value:scn('cloth')},uWet:S.uWet});s.vertexShader='varying vec3 vB,vNb;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvB=position;vNb=normal;');
    s.fragmentShader=inj(s.fragmentShader,`${D?'#define HAND\n':''}varying vec3 vB,vNb;uniform vec3 uSk,uGc,uGa;uniform float uGl,uSweat,uDirt,uWet;uniform sampler2D tLe,tCl;
#ifdef HAND
uniform vec3 uTip[5],uDir[5],uNr[5];uniform vec4 uKn[14];
#endif
float h3(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5);}float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 tri(sampler2D t,vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;return texture2D(t,p.zy).rgb*w.x+texture2D(t,p.xz).rgb*w.y+texture2D(t,p.xy).rgb*w.z;}
float gH=0.;vec3 hb(vec3 N,float h,float k){vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition);vec3 a=cross(sy,N),b=cross(N,sx);float d=dot(sx,a);vec2 dh=vec2(dFdx(h),dFdy(h))*k;d*=(float(gl_FrontFacing)*2.-1.);vec3 gr=sign(d)*(dh.x*a+dh.y*b);return normalize(abs(d)*N-gr);}
`).replace('#include <map_fragment>',`
vec3 nb=normalize(vNb);float nail=0.,crz=0.,red=0.,edge=0.,dors=0.;float n1=ns(vB*vec3(60.)),n2=ns(vB*210.),n3=ns(vB*22.);
#ifdef HAND
dors=smoothstep(-.1,.6,-nb.x*${D?(D.side>0?'-1.':'1.'):'1.'});
for(int i=0;i<5;i++){vec3 d=vB-uTip[i];float al=dot(d,uDir[i]);vec3 sd=cross(uDir[i],uNr[i]);float la=dot(d,sd),up=dot(nb,uNr[i]);float w=i==4?.0078:(i==3?.0052:.0064);float q=pow(abs(la)/w,2.6)+pow(abs(al+.0045)/.0088,3.2);float a=(1.-smoothstep(.82,1.,q))*smoothstep(.2,.45,up);nail=max(nail,a);edge=max(edge,smoothstep(.75,1.,q)*(1.-smoothstep(1.,1.6,q))*smoothstep(.15,.4,up));}
for(int i=0;i<14;i++){vec3 d=vB-uKn[i].xyz;float r=uKn[i].w;float g=exp(-dot(d,d)/(r*r));red+=g*.7*(.35+.65*dors);float s=sin((d.y+d.z*.12+n3*.004)*mix(1500.,2100.,step(.5,float(i-(i/3)*3))));crz+=g*dors*(s*.5+.5)*(.5+.5*n1);crz+=(1.-dors)*exp(-pow(d.y/.0016,2.))*exp(-dot(d,d)/(r*r*1.6))*1.2;}
#endif
vec3 le=tri(tLe,vB*11.,nb),cl_=tri(tCl,vB*9.,nb);
vec3 sk=uSk*mix(vec3(.82,.78,.76),vec3(1.12,1.08,1.05),n1*.45+n3*.55);sk*=.9+.2*le.b;sk=mix(sk,sk*vec3(1.16,.78,.70),clamp(red,0.,1.)*.55);sk*=1.-crz*.24;
float pl=1.-dors;
#ifdef HAND
sk=mix(sk,mix(uSk,vec3(.62,.36,.28),.4)*(.92+.16*n1),pl*.45);
float vein=smoothstep(.42,.5,ns(vec3(vB.z*46.+n3*1.5,vB.y*13.,3.)))*(1.-smoothstep(.5,.58,ns(vec3(vB.z*46.+n3*1.5,vB.y*13.,3.))))*dors*smoothstep(-.03,.02,vB.y);sk*=1.-vein*.13;
vec3 nc=mix(mix(uSk,vec3(.78,.5,.44),.5)*1.08,vec3(.8,.74,.66),smoothstep(.0012,.0042,-1.)*0.);sk=mix(sk,nc,nail);sk*=1.-edge*.33;
#endif
vec3 gl=uGc*(.7+.6*cl_.b);
#ifdef HAND
float sm_=smoothstep(.45,.5,abs(fract(vB.y*24.+vB.z*7.)-.5));gl=mix(gl,uGa*(.8+.4*n2),pl*.0+dors*(smoothstep(-.034,-.031,vB.y)*(1.-smoothstep(-.022,-.019,vB.y))+smoothstep(-.012,-.009,vB.y)*(1.-smoothstep(-.005,-.002,vB.y))));gl=mix(gl,vec3(.035,.036,.04)*(.8+.5*le.b)+uGc*.05,pl*.85);
#endif
diffuseColor.rgb=mix(sk,gl,uGl);float dm=smoothstep(.62,.85,n3*.7+n1*.3)*uDirt;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.055,.025),dm*.6);`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(mix(mix(.6,.36,clamp(uSweat+uWet*.6,0.,1.))+.18*(n2-.5)+crz*.1,.24,nail),mix(.72,.5,1.-dors),uGl);')
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
float hh=(le.b*.00016+n2*.00010-crz*.00042+nail*.00055-edge*.0005)*(1.-uGl)+uGl*(cl_.b*.00022+(le.b*.0002)*(1.-dors));normal=hb(normal,hh,1.6);`)
    .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS>0
{float w_=dot(normal,directionalLights[0].direction);reflectedLight.directDiffuse+=(1.-uGl)*diffuseColor.rgb*directionalLights[0].color*vec3(.40,.12,.055)*smoothstep(-.5,.05,w_)*(1.-smoothstep(.05,.6,w_))*.5;}
#endif`)};return m}
function buildHands(){const g=new T3.Group();VM={g,GA:{},ball:new T3.Mesh(S.bg,S.bm),A:{},grip:new T3.Group()};VM.ball.add(ballLaces());VM.ball.rotation.y=PI*.72;VM.grip.add(VM.ball);g.add(VM.grip);
  for(const own of[1,0])for(const s of[-1,1]){const D=handData(s),d=Q.lvl?D.hi:D.lo,G_=new T3.BufferGeometry();G_.setAttribute('position',new T3.BufferAttribute(d.p,3));G_.setAttribute('normal',new T3.BufferAttribute(d.n,3,true));const ji=new Uint16Array(d.nv*4);ji.set(d.j);G_.setAttribute('skinIndex',new T3.BufferAttribute(ji,4));G_.setAttribute('skinWeight',new T3.BufferAttribute(d.w,4,true));G_.setIndex(new T3.BufferAttribute(d.i,1));
    const bones=D.jp.map(()=>new T3.Bone()),inv=D.jp.map(p=>new T3.Matrix4().makeTranslation(-p[0],-p[1],-p[2]));for(const k of D.ord){const p=D.par[k];if(p>=0){bones[p].add(bones[k]);bones[k].position.set(D.jp[k][0]-D.jp[p][0],D.jp[k][1]-D.jp[p][1],D.jp[k][2]-D.jp[p][2])}}
    const mat=skinMat(D),mesh=new T3.SkinnedMesh(G_,mat),H=new T3.Group();H.add(bones[D.wr],mesh);H.updateMatrixWorld(true);mesh.bind(new T3.Skeleton(bones,inv),new T3.Matrix4());mesh.bindMode='attached';H.scale.setScalar(1.1);
    // forearm: from the wrist (origin) down -y to the elbow
    const f=geoB(),I=y=>[[0,1]],rs=[[.02,.018,.018,.012],[.0,.0245,.025,.018],[-.03,.0265,.0275,.021],[-.08,.035,.036,.032],[-.14,.044,.043,.042],[-.2,.05,.047,.049],[-.26,.047,.045,.047],[-.3,.045,.044,.045]];loftY(f,rs,30,'arm',I,null,(a,y)=>.05*Math.exp(-(((y+.17)/.06)**2))*Math.cos(a*2+.6*s)+.02*Math.sin(a*3+y*20));
    const mk=(gg,m)=>{const q=new T3.BufferGeometry();q.setAttribute('position',new T3.Float32BufferAttribute(gg.p,3));q.setAttribute('normal',new T3.Float32BufferAttribute(gg.n,3));q.setAttribute('uv',new T3.Float32BufferAttribute(gg.u,2));q.setIndex(gg.ix);return new T3.Mesh(q,m)};
    const F=new T3.Group(),fm=skinMat(null),fore=mk(f,fm);F.add(fore);{const j=new T3.Mesh(new T3.SphereGeometry(1,22,16),fm);j.scale.set(.0265,.030,.0205);F.add(j)}const cl2=(c,rg)=>{const m=new T3.MeshStandardMaterial({color:new T3.Color(c).convertSRGBToLinear(),roughness:rg,envMapIntensity:.4});m.onBeforeCompile=q=>{Object.assign(q.uniforms,{tCl:{value:scn('cloth')},uWet:S.uWet});q.vertexShader='varying vec2 vQ;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=uv;');q.fragmentShader=inj(q.fragmentShader,'varying vec2 vQ;uniform sampler2D tCl;uniform float uWet;\n'+BUMP_GLSL).replace('#include <map_fragment>','vec3 cq=texture2D(tCl,vQ*vec2(11.,9.)).rgb;diffuseColor.rgb*=(.6+.8*cq.b)*(1.-.25*uWet);').replace('#include <normal_fragment_maps>','normal=bumpN(normal,vQ,(cq.rg-.5)*2.,1.6);')};return m};
    const band=geoB(),bw=s<0?-.105:-.05;loftY(band,[[.014,.030,.030,.024],[.014,.0365,.0365,.0285],[.0,.0385,.0385,.0312],[bw*.6,.0408,.041,.035],[bw+.008,.0425+(s<0?.003:0),.0425,.0372],[bw,.0425+(s<0?.003:0),.0425,.0372],[bw,.03,.03,.027]].map(q=>q),30,'arm',I);const bm=cl2('#eeeeee',.85),bd=mk(band,bm);F.add(bd);
    // the QB's play sheet wristband
    let sheet=null;if(s<0&&own){sheet=new T3.Mesh(new T3.PlaneGeometry(.052,.062,8,1),new T3.MeshStandardMaterial({roughness:.18,envMapIntensity:1,map:tex(canv(256,300,(c,W,h)=>{c.fillStyle='#f7f7f2';c.fillRect(0,0,W,h);c.fillStyle='#15181f';c.fillRect(0,0,W,26);c.fillStyle='#fff';c.font=`800 20px ${FONT}`;c.fillText('17 & 0   GAME PLAN',22,20);c.font=`700 15px ${FONT}`;const ps=['SLANT FLAT','SMASH','CURL FLAT','STICK','MESH','POST DIG','DEEP OUTS','FLOOD','FOUR VERTS','HB WHEEL','DBL POST','FADE','HB SCREEN','BUBBLE','IN ZONE','COUNTER','TOSS LT','TOSS RT','SNEAK','PA SHOT','RPO SLT','RPO GLN'];ps.forEach((p,i)=>{const x=i%2?W/2+6:6,y=46+(i>>1)*23;c.fillStyle=(i>>1)%2?'#e3e7ee':'#fff7d6';c.fillRect(x-4,y-16,W/2-6,22);c.fillStyle='#111';c.fillText((i+1)+' '+p,x,y)})}))}));const p=sheet.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,-x*x*13)}sheet.geometry.computeVertexNormals();sheet.position.set(-s*.0,-.056,0);sheet.rotation.set(0,0,0);const h=new T3.Group();h.add(sheet);sheet.position.set(0,-.056,.0375);h.rotation.y=2.3;F.add(h);VM.sheet=h}
    const jr=geoB();loftY(jr,[[-.225,.05,.05,.05],[-.222,.064,.062,.064],[-.24,.068,.067,.068],[-.3,.074,.072,.074],[-.36,.078,.076,.078]],30,'slv',I,null,(a,y)=>.04*Math.sin(a*5+y*40)+.03*Math.sin(a*3));const jm=cl2('#888',.75),js=mk(jr,jm);F.add(js);
    g.add(H,F);const ug=geoB();loftY(ug,[[1.02,.03,.03,.03],[1,.088,.088,.084],[.8,.108,.106,.098],[.5,.098,.096,.088],[.2,.084,.082,.078],[0,.076,.074,.074],[-.06,.05,.05,.05]],26,'slv',I,null,(a,y)=>.05*Math.sin(a*4+y*14)+.03*Math.sin(a*7-y*9));const U=mk(ug,jm);g.add(U);VM[own?'A':'GA'][s]={U,H,F,D,bones,mat,fm,bm,jm,s,p:new T3.Vector3(s*.2,-.5,-.4),q:new T3.Quaternion(),fq:handQuats(D,HP.relax),ps:HP.relax,cur:JSON.parse(JSON.stringify(HP.relax)),el:new T3.Vector3(s*.34,-.62,-.02),bd}}
  g.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.receiveShadow=false;o.castShadow=false}});SC.add(g);dressHands('QB')}
function dressHands(role){const t=G.userT,p=role==='QB'?t.roster.QB:(G.ents.find(e=>e.role===role)||{}).p||t.roster.QB,pal=palFor(t,G.userHome,p.skin??0),C=c=>new T3.Color(c).convertSRGBToLinear();S.vmWho=role;for(const s of[-1,1]){const A=VM.A[s];for(const m of[A.mat,A.fm]){m.uu.uSk.value.copy(C(mixHex(pal.skin,'#8f7064',.5))).multiplyScalar(.8);m.uu.uSweat.value=.25}
    A.mat.uu.uGl.value=role==='QB'?0:1;A.mat.uu.uGc.value.copy(C(G.userHome?'#dfe1e6':t.c1)).multiplyScalar(.75);A.mat.uu.uGa.value.copy(C(G.userHome?t.c1:t.c2));A.jm.color.copy(C(pal.jer)).multiplyScalar(.85);A.bm.color.copy(C(role==='QB'?(s<0?'#17181c':'#e6e6e6'):G.userHome?t.c1:t.c2)).multiplyScalar(.8)}if(VM.sheet)VM.sheet.visible=role==='QB'}
function dressGrab(d){const t=G.oppT,p=d.p||{},pal=palFor(t,!G.userHome,p.skin??0),C=c=>new T3.Color(c).convertSRGBToLinear();S.vmG=d.role;for(const s of[-1,1]){const A=VM.GA[s];for(const m of[A.mat,A.fm]){m.uu.uSk.value.copy(C(mixHex(pal.skin,'#8f7064',.5))).multiplyScalar(.8);m.uu.uSweat.value=.5}A.mat.uu.uGl.value=1;A.mat.uu.uGc.value.copy(C(!G.userHome?'#dfe1e6':t.c1)).multiplyScalar(.75);A.mat.uu.uGa.value.copy(C(!G.userHome?t.c1:t.c2));A.jm.color.copy(C(pal.jer)).multiplyScalar(.85);A.bm.color.copy(C(t.c2)).multiplyScalar(.8)}}
// hand orientation from "fingers point this way, palm faces that way" in camera space
const _hx=[];function aimHand(out,s,fd,pd){if(!_hx.length)for(let i=0;i<4;i++)_hx.push(new T3.Vector3());const[X,Y,Z,T]=_hx;Y.set(-fd[0],-fd[1],-fd[2]).normalize();X.set(-pd[0]*s,-pd[1]*s,-pd[2]*s);X.addScaledVector(Y,-X.dot(Y)).normalize();Z.crossVectors(X,Y);_m.makeBasis(X,Y,Z);return out.setFromRotationMatrix(_m)}
const V={mode:'fp',pos:null,q:null,bk:1,bp:null,bq:null,yaw:0,pitch:0,ly:0,lp:0,ldrag:null,fov:62,hit:0,red:0,bob:0,fall:0,orb:0,sh:0,x:0,z:0,mx:0,wind:0,thr:0};
const EYE=2.12;
function camera(dt,tm){const q=G.qb,ph=G.phase,c=G.carrier,ents=G.ents.length>0;let mode='idle';
  if(F.rp)mode='cook';else if(F.sp&&ents&&ph==='run')mode='spin';else if(S.intro)mode=S.intro.t<0?'tun':'intro';
  else if(ents){mode=G.celeb&&(ph==='dead'||ph==='wait')?'td':'fp'}
  // first person the whole play: the quarterback's eyes, then the eyes of whoever is carrying the ball
  // a throw: the quarterback's eyes, then behind the ball as it flies, then the receiver's eyes as it drops into his hands
  const B0=G.ball||S.lastB,rc=B0&&B0.rec;let sub='';if(mode==='fp'&&!REDUCE){if(ph==='air'&&G.ball&&rc){const T=ballCT(B0),f=cl(B0.t/T,0,1),far=T>.78;sub=B0.t<(far?.13:.34*T)?'':far&&f<cl(1-.40/T,.5,.8)?'ball':'rec'}
    else if((ph==='dead'||ph==='wait')&&V.sub==='rec'&&!(c&&c.side==='O')&&!(G.result&&G.result.kind==='sack'))sub='rec';else if(ph==='run'&&V.sub==='rec')sub=''}
  if(sub!==V.sub){if(ph==='air'||sub==='rec'){V.bk=0;V.bd=sub==='ball'?.26:V.sub==='ball'?.36:.32;V.bp=CAM.position.clone();V.bq=CAM.quaternion.clone();V.bf=V.fov}if(sub==='rec'&&rc){V.x=rc.x;V.z=rc.y;V.who=rc.role;V.bob=0;V.fall=0;V.yaw=recYaw(rc)}V.sub=sub}
  const s=sub==='rec'?rc:ents&&c&&c.side==='O'&&['run','tackle','dead','wait'].includes(ph)?c:q;if(mode==='fp'&&!sub&&V.mode==='fp'&&V.who&&V.who!==s.role&&ph!=='pre'&&ph!=='set'){V.bk=0;V.bd=.34;V.bp=CAM.position.clone();V.bq=CAM.quaternion.clone();V.bf=V.fov;V.x=s.x;V.z=s.y;V.fall=0;V.ly=V.yaw=cl(Math.atan2(s.vy||0,Math.max(s.vx||0,1)),-.9,.9);V.lp=0}V.who=sub==='ball'?null:s?s.role:null
  if(mode!==V.mode){const cut=['intro','idle','tun','cook',''].includes(mode)||['intro','idle','tun','cook',''].includes(V.mode)||(mode==='fp'&&(ph==='pre'||ph==='set'));V.bk=cut?1:0;V.bd=mode==='ball'?.32:mode==='run'&&V.mode==='ball'?.35:.5;V.bp=CAM.position.clone();V.bq=CAM.quaternion.clone();V.bf=V.fov;V.mode=mode;if(cut){V.fall=0;V.init=true}if(mode==='td')V.orb=0}
  const P=_v3.set(0,0,0),Lk=S.lk;let fov=62,roll=0;const ar=CAM.aspect;
  if(mode==='spin'){spinCam(P,Lk,dt);const f=spf();roll=F.sp.s*(.10*sm(.05,.3,f)-.16*sm(.45,.7,f));fov=mix(62,50,sm(.05,.4,f))+14*sm(.56,.8,f);V.x=c.x;V.z=c.y;V.yaw=V.ly=cl(Math.atan2(c.vy,c.vx),-.8,.8);V.pitch=V.lp=0;V.who=c.role;V.hr=null;V.bod=1}
  else if(mode==='cook'){rpCam(P,Lk,dt);roll=.12*Math.sin(tm*2.3);fov=68}
  else if(mode==='tun'){const mv=Math.hypot(q.vx||0,q.vy||0);V.bob+=mv*dt;V.x=q.x;V.z=q.y;const out=sm(-9,-2,q.x);P.set(q.x,EYE-.06+Math.sin(V.bob*2.6)*.05+Math.sin(tm*1.7)*.012,q.y);const y=.16*Math.sin(tm*.7)*(1-out)+.3*out*Math.sin((S.intro.t+2.2)*1.5);Lk.set(P.x+Math.cos(y),P.y-.03+.1*out,P.z+Math.sin(y));roll=Math.sin(V.bob*1.3)*.02;fov=mix(68,80,out)}
  else if(mode==='fp'&&sub==='ball'){const b=B0,B_=S.ballP,dx=b.x1-b.x0,dz=b.y1-b.y0,l=Math.hypot(dx,dz)||1,f=cl(b.t/ballCT(b),0,1),bk=mix(.75,1.45,sm(0,.6,f)),sd=.26;P.set(B_.x-dx/l*bk-dz/l*sd,Math.max(1.25,B_.y+.17),B_.z-dz/l*bk+dx/l*sd);const k=sm(.05,.6,f);Lk.set(mix(B_.x+dx/l*8,rc.x,k),mix(B_.y-.2,1.5,k),mix(B_.z+dz/l*8,rc.y,k));roll=Math.sin(tm*2.2)*.02-dz/l*.05;fov=mix(74,56,sm(.2,1,f));V.yaw=Math.atan2(dz,dx);V.pitch=0;V.fall=0}
  else if(mode==='fp'){const mv=Math.hypot(s.vx||0,s.vy||0);if(V.init){V.x=s.x;V.z=s.y;V.init=false}const k=damp(18,dt);V.x+=(s.x-V.x)*k;V.z+=(s.y-V.z)*k;V.bob+=mv*dt;
    const running=c===s&&ph==='run',sk=(ph==='dead'||ph==='wait'||ph==='tackle')&&(G.result&&G.result.kind==='sack'||c===s)&&(s.down>0||G.tk&&G.tk.t>.15);V.fall+=((sk?1-F.rise:0)-V.fall)*damp(sk?7:20,dt);
    // look: drag (touch) or mouse. It eases back downfield when you let go.
    if(!V.ldrag&&ph==='live')V.ly*=1-damp(.55,dt);const yT=V.ly+(TOUCH?0:V.mx*(ph==='set'||ph==='live'?.62:.2));let pT=V.lp;
    if(running&&!V.ldrag){const h=Math.atan2(c.vy,c.vx);V.ly+=(cl(h,-1.1,1.1)*.75-V.ly)*damp(G.runT<.5?5.5:4,dt)}
    // after the throw your head follows the ball to the receiver and your eyes focus in on him
    let yw=yT,zoom=0;if(sub==='rec'){yw=recYaw(s);const B_=S.ballP,d=Math.hypot(B_.x-V.x,B_.z-V.z),k=ph==='air'?sm(1.2,3.5,d):0;pT=mix(-.10,cl(Math.atan2(B_.y-EYE,d)+.10,-.5,.6),k);if(ph==='air'&&d<1.3)yw=V.yaw;V.ly=yw}
    else if((ph==='air'||(ph==='dead'||ph==='wait')&&s===q&&G.result&&G.result.kind!=='sack')&&(G.ball||S.lastB)){const b=G.ball||S.lastB,f=cl(b.t/ballCT(b),0,1),r=b.rec||{x:b.x1,y:b.y1},k2=sm(.12,.62,f),tx=mix(S.ballP.x,r.x,k2),tz=mix(S.ballP.z,r.y,k2);yw=Math.atan2(tz-V.z,Math.max(.4,tx-V.x));zoom=sm(.18,.85,f)*sm(6,22,Math.hypot(r.x-V.x,r.y-V.z));pT=.03+Math.atan2(mix(S.ballP.y,1.5,k2)-EYE,Math.hypot(tx-V.x,tz-V.z))*.8+.05*zoom;V.ly=yw}
    V.yaw+=(sub==='rec'?angD(V.yaw,yw):yw-V.yaw)*damp(ph==='air'?10:G.runT<.45&&running?7:13,dt);if(F.toe)pT=-1.12*sm(0,.16,F.toe.t)*sm(1.05,.8,F.toe.t);
    // eyes flick to the man you just beat
    {let g=0;if(F.gl&&running&&!F.toe&&!((F.gl.d-=dt)>0)){F.gl.t-=dt;const a=F.gl.a;g=cl(angD(V.yaw,Math.atan2(a.pz-V.z,a.px-V.x)),-1.4,1.4)*.86;const D_=Math.hypot(a.px-V.x,a.pz-V.z),hy=G.mv&&G.mv.type==='hurdle';F.gp=-(hy?.62:.36)*sm(3.6,.9,D_);if(F.gl.t<=0)F.gl=null}else F.gp=0;F.glp=(F.glp||0)+((F.gp||0)-(F.glp||0))*damp(F.gp?9:6,dt);F.gls+=(g-F.gls)*damp(g?12:7,dt)}V.pitch+=(pT-V.pitch)*damp(10,dt);const f=V.fall,fe=f*f*(3-2*f);
    const mvA=running&&G.mv&&mvActive()?G.mv:null;const y=mix(EYE,.32,fe)+(s.z||0)*.05+zoom*.3+(running?-Math.abs(Math.sin(V.bob*1.3))*.085+.045:Math.sin(V.bob*3.1)*.022)+F.br*(.004+.014*Math.max(F.ex,F.pain))-F.gj*.05-F.lbk*.03;P.set(V.x+.12-fe*.5,y,V.z);
    // on the move the camera sits on your own neck, so looking down shows your own chest, hips and feet
    {const on=carry_(ph,c,s)&&V.fall<.1?1:0;V.bod=(V.bod||0)+(on-(V.bod||0))*damp(on?9:16,dt);if(on||V.bod>.02){const a=S.act[V.who];if(a){a.b[4].updateWorldMatrix(true,false);a.b[4].getWorldPosition(_v);const r=a.root.position,ox=_v.x-r.x,oy=_v.y-r.y,oz=_v.z-r.z,k=V.hr===V.who?damp(20,dt):1;V.hr=V.who;V.hx=(V.hx||0)+(ox-(V.hx||0))*k;V.hy=(V.hy||1.7)+(oy-(V.hy||1.7))*k;V.hz=(V.hz||0)+(oz-(V.hz||0))*k;const w=V.bod*(1-V.fall),lk_=cl(-(V.mp||0)/.9,0,1),fw=.17+.05*lk_,h=V.yaw+F.gls,cg_=Math.max(0,Math.cos(F.gls*1.25));P.x=mix(P.x,r.x+cl(V.hx,-.1,.34)*cg_+Math.cos(h)*fw,w);P.y=mix(P.y,r.y+V.hy+.13+.17*lk_-F.gj*.05,w);P.z=mix(P.z,r.z+cl(V.hz,-.13,.13)+Math.sin(h)*fw,w)}}}if(sub==='rec'&&ph!=='run'||running&&G.runT<.3&&!F.toe)P.x=V.x+.12*(running?sm(0,.3,G.runT):0);
    const L_=F.lbk*F.lbk*(3-2*F.lbk);const pit=-.088-.10*(V.bod||0)*(1-L_)*(ph==='run')+V.pitch*(1-L_)+Math.min(V.mp||0,F.glp||0)*(1-L_)+fe*.62-F.gj*.10+.02*L_+F.pain*.02*Math.sin(tm*1.4);const yv=V.yaw+F.gls+F.lbs*2.62*L_+(F.grab?.05*Math.sin(tm*19)*F.grab.s:0)+(F.mv&&F.mv.k==='spin'&&!REDUCE?spinA(F.mv):0);{let r=0,p=0;if(F.mv){const m=F.mv,f=mf(m);if(m.k==='juke'){r=m.s*(.13*bmp(f,0,.2,.36,.5)-.20*bmp(f,.4,.58,.8,1));p=0}else if(m.k==='spin'){r=-m.s*.12*bmp(f,.1,.3,.7,.9);p=-1.0*bmp(f,0,.15,.62,.88)}else if(m.k==='hurdle')p=-.92*bmp(f,.04,.2,.70,.95);else if(m.k==='stiff'){r=-m.s*.10*bmp(f,0,.2,.7,1);p=-.30*bmp(f,0,.2,.7,1)}p*=m.q}else if(running){const a=S.act[V.who];r=a?-cl(a.lat,-.35,.35)*.32:0}V.jr=(V.jr||0)+(r-(V.jr||0))*damp(16,dt);V.mp=(V.mp||0)+(p-(V.mp||0))*damp(17,dt)}V.yv=yv;V.pit=pit;Lk.set(P.x+Math.cos(yv)*Math.cos(pit),P.y+Math.sin(pit),P.z+Math.sin(yv)*Math.cos(pit));roll=V.jr+fe*.85*(1-F.rise)+(running?Math.sin(V.bob*1.3)*.02:0)+F.gj*.09*(F.grab?F.grab.s:1)-F.lbs*.07*L_+F.bell*.05*Math.sin(tm*1.1);if(L_>0){P.x-=Math.sin(yv)*-.12*L_*0;P.y+=.04*L_}if(F.hos>.05&&!REDUCE){const k=F.hos*.0035;P.y+=Math.sin(tm*31)*k;P.z+=Math.sin(tm*27+1)*k}
    fov=ph==='set'||ph==='pre'?64:running?80+F.flow*4+13*cl(-(V.mp||0)/.9,0,1)-(1-F.ts)*7:sub==='rec'?70:mix(66,30,zoom)-F.vis*4}
  else if(mode==='ballx'){const b=G.ball||S.lastB,B_=S.ballP;const dx=b.x1-b.x0,dz=b.y1-b.y0,l=Math.hypot(dx,dz)||1,r=b.rec||{x:b.x1,y:b.y1};const f=cl(b.t/b.T,0,1),bkD=mix(2.2,5.4,sm(0,.8,f));P.set(B_.x-dx/l*bkD,Math.max(1.5,mix(B_.y+.35,2.7,sm(.45,1,f))),B_.z-dz/l*bkD);Lk.set(mix(B_.x+dx/l*6,r.x,sm(.1,.75,f)),mix(1.6,1.45,f),mix(B_.z+dz/l*6,r.y,sm(.1,.75,f)));if(ph!=='air'){const e=nearest(G.ents,{x:b.x1,y:b.y1});Lk.set(e.x,1,e.y)}fov=mix(66,54,sm(.3,1,f))}
  else if(mode==='run'){const e=c||q,h=Math.atan2(e.vy||0,Math.max(e.vx||0,2.5)),k=damp(4.5,dt);if(V.bk<1&&V.rh==null)V.rh=h*.4;V.rh=mix(V.rh??0,cl(h,-.75,.75)*.5,k);if(V.rx==null||Math.hypot(V.rx-e.x,V.rz-e.y)>4){V.rx=e.x;V.rz=e.y}V.rx+=(e.x-V.rx)*damp(15,dt);V.rz+=(e.y-V.rz)*damp(15,dt);
    const tk=ph!=='run';V.tk=(V.tk||0)+((tk?1:0)-(V.tk||0))*damp(2.4,dt);const D=mix(4.7,3.6,V.tk),a=V.rh+V.tk*.9;P.set(V.rx-Math.cos(a)*D,mix(2.55,1.35,V.tk)+(e.z||0)*.02,V.rz-Math.sin(a)*D);Lk.set(V.rx+Math.cos(a)*mix(5,0,V.tk),mix(1.15,.75,V.tk),V.rz+Math.sin(a)*mix(5,0,V.tk));fov=66+cl((e.spd||0)*0+Math.hypot(e.vx||0,e.vy||0)-6,0,4)*2.2}
  else if(mode==='td'){V.orb+=dt;const e=c||q,a=PI+.75+V.orb*.34,D=4.1+Math.sin(V.orb*.5)*.5;P.set(e.x+Math.cos(a+PI)*D,1.25+V.orb*.16,e.y+Math.sin(a+PI)*D);Lk.set(e.x,1.15+(e.z||0)*.05,e.y);S.celebYaw=Math.atan2(P.z-e.y,P.x-e.x);fov=52}
  else if(mode==='intro'){const t=S.intro.t,k=sm(0,5.2,t);if(t<3.3){const f=t/3.3,a=-2.2+f*1.5;P.set(FCX+Math.cos(a)*mix(66,48,f),mix(38,17,f),FCZ+Math.sin(a)*mix(44,34,f));Lk.set(FCX,mix(8,2,f),FCZ);fov=62}else{const f=(t-3.3)/2.7;P.set(mix(48,55,f),mix(1.3,1.7,f),FCZ-13+f*4);Lk.set(60,1.35,FCZ);fov=mix(50,42,f)}}
  else{const a=tm*.03+.6;P.set(FCX+Math.cos(a)*58,20,FCZ+Math.sin(a)*38);Lk.set(FCX,2,FCZ);fov=58}
  if(mode!=='run'){V.rh=null;V.tk=0;V.rx=null}
  // keep vertical fov sensible on very wide phones
  const vf=2*Math.atan(Math.tan(fov*PI/360)*Math.min(1,1.9/ar))*180/PI;
  CAM.position.copy(P);CAM.up.set(0,1,0);CAM.lookAt(Lk);if(roll)CAM.rotateZ(roll);
  if(V.bk<1){V.bk=Math.min(1,V.bk+dt/V.bd);const k=V.bk*V.bk*(3-2*V.bk);_q.copy(CAM.quaternion);CAM.position.lerpVectors(V.bp,P,k);CAM.quaternion.copy(V.bq).slerp(_q,k);V.fov=mix(V.bf,vf,k)}else V.fov+=(vf-V.fov)*damp(7,dt);
  const sh=REDUCE?0:Math.min(8,G.shake||0);V.sh=Math.max(sh,V.sh-dt*10);if(V.sh>0){const s=V.sh*.0055,t=tm*37;CAM.rotateX(Math.sin(t*1.3)*s);CAM.rotateY(Math.sin(t*1.7+1)*s);CAM.rotateZ(Math.sin(t*.9+2)*s*1.3)}
  CAM.fov=V.fov;CAM.updateProjectionMatrix();CAM.updateMatrixWorld()}
const carry_=(ph,c,s)=>(ph==='run'||ph==='tackle')&&c===s;
// ---------- a real grip: every finger bends until it touches leather ----------
const BR=y=>.0935*Math.pow(Math.max(0,1-Math.pow(Math.min(1,Math.abs(y)*2/.31),2.05)),.72);
// c, ax: ball centre and long axis in the hand's own space. Returns a finger pose that rests on the surface
function graspPose(D,c,ax,sp,t3){const ps={f:sp.map(v=>[-.25,.04,.03,v]),t:[-.35,0,0,t3]},W=D.jp.map(()=>({p:new T3.Vector3(),q:new T3.Quaternion()})),v=new T3.Vector3(),u=new T3.Vector3();let qs=null;
  const fk=()=>{qs=handQuats(D,ps,qs);for(const k of D.ord){const p=D.par[k];if(p<0){W[k].q.copy(qs[k]);W[k].p.set(0,0,0)}else{W[k].q.copy(W[p].q).multiply(qs[k]);W[k].p.set(D.jp[k][0]-D.jp[p][0],D.jp[k][1]-D.jp[p][1],D.jp[k][2]-D.jp[p][2]).applyQuaternion(W[p].q).add(W[p].p)}}};
  const dist_=(a,b,f)=>{v.copy(W[a].p).lerp(W[b].p,f).multiplyScalar(1.1).sub(c);const y=v.dot(ax),r=u.copy(v).addScaledVector(ax,-y).length();return Math.abs(y)>.155?Math.hypot(r,Math.abs(y)-.155):(r-BR(y))*.93};
  const bend=(set,seg,rad,max)=>{for(let g=0;g<60;g++){fk();if(Math.min(...seg.map(([a,b,f])=>dist_(a,b,f)))<=rad)break;if(set(.035)>max)break}};
  D.fing.forEach((c_,i)=>{const F_=ps.f[i];bend(d=>F_[0]+=d,[[c_[1],c_[2],.55],[c_[1],c_[2],1]],.0112,1.35);bend(d=>F_[1]+=d,[[c_[2],c_[3],.6],[c_[2],c_[3],1]],.0098,1.6);bend(d=>F_[2]+=d,[[c_[3],c_[4],.55],[c_[3],c_[4],.9]],.0085,1.0)});
  const h=D.th;bend(d=>ps.t[0]+=d,[[h[0],h[1],.7],[h[0],h[1],1]],.013,1.0);bend(d=>ps.t[1]+=d,[[h[1],h[2],.6],[h[1],h[2],1]],.0115,1.1);bend(d=>ps.t[2]+=d,[[h[2],h[3],.55],[h[2],h[3],.9]],.0095,1.1);return ps}
// where each hand sits on the ball, in the ball's space (y is the nose). Laces are at angle 0; angles run round the ball
const LACE=[-.637,0,-.771],GRIPS={};
function gripDef(s){if(GRIPS[s]&&GRIPS[s].D===VM.A[s].D)return GRIPS[s];const Y=new T3.Vector3(0,1,0),l=new T3.Vector3(...LACE),n=new T3.Vector3(),f=new T3.Vector3(),W=s>0?{a:1.32,y:-.040,tilt:.16,cl:.021,b:.082,sp:[.16,.05,-.05,-.15],t:-.25}:{a:-2.55,y:.040,tilt:.95,cl:.018,b:.080,sp:[.12,.03,-.06,-.17],t:-.1};
  n.copy(l).applyAxisAngle(Y,W.a);f.crossVectors(Y,n).multiplyScalar(-1);if(s<0)f.multiplyScalar(-1).multiplyScalar(-.35/1);f.normalize();f.multiplyScalar(Math.cos(W.tilt)).addScaledVector(Y,Math.sin(W.tilt)*1).normalize();
  const p=new T3.Vector3().copy(n).multiplyScalar(BR(W.y)+W.cl).addScaledVector(Y,W.y).addScaledVector(f,-W.b),q=new T3.Quaternion();aimHand(q,s,[f.x,f.y,f.z],[-n.x,-n.y,-n.z]);
  const iq=q.clone().invert(),c=p.clone().negate().applyQuaternion(iq),ax=Y.clone().applyQuaternion(iq);return GRIPS[s]={D:VM.A[s].D,p,q,ps:graspPose(VM.A[s].D,c,ax,W.sp,W.t)}}
// ball orientation from where the nose points and which way the throwing palm sits
function ballQ(out,a,n){_x.set(...a).normalize();_y.set(...n);_y.addScaledVector(_x,-_y.dot(_x)).normalize();// n = laces turned by the grip angle
  _z.copy(_y).applyAxisAngle(_x,-1.32);const l=_z;_y.copy(l);_v.crossVectors(_y,_x);// columns: lace dir, nose, side
  _m.makeBasis(_y,_x,_v);out.setFromRotationMatrix(_m);_v2.set(0,1,0);_q2.setFromAxisAngle(_v2,Math.atan2(LACE[2],LACE[0]));return out.multiply(_q2)}
// which way the receiver looks to find the ball: back over his shoulder if he's running away from it
function recYaw(r){const sp=Math.hypot(r.vx||0,r.vy||0),hd=sp>1.5?Math.atan2(r.vy,r.vx):0,B_=S.ballP,an=Math.atan2(B_.z-r.y,B_.x-r.x);return sp>1.5?hd+cl(angD(hd,an),-1.75,1.75):an}
const HT={},GT={};let _gq,_gp,_ta,_tq,_tq2;
function viewModel(dt,tm){const q=G.qb,ph=G.phase,fp=V.mode==='fp'&&G.ents.length>0,carry=(ph==='run'||ph==='tackle')&&!!G.carrier&&G.carrier.side==='O',rec=V.sub==='rec',up=fp&&F.help&&V.fall>.25&&F.help.t>.75&&F.rise<.95,vis=fp&&F.lbk<.3&&(up||(ph==='set'||ph==='live'||ph==='pre'||ph==='air'&&V.sub!=='ball'||carry)&&V.fall<.6);VM.g.visible=vis;if(!vis){V.wind=0;V.vmCut=true;return}
  if(!_gq){_gq=new T3.Quaternion();_gp=new T3.Vector3();_ta=new T3.Vector3();_tq=new T3.Quaternion();_tq2=new T3.Quaternion();for(const s of[-1,1])for(const H of[HT,GT])H[s]={p:new T3.Vector3(),q:new T3.Quaternion(),ps:HP.relax,el:new T3.Vector3()}}
  const who=up?V.who||'QB':rec&&G.ball?G.ball.rec.role:carry?G.carrier.role:'QB';if(S.vmWho!==who)dressHands(who);
  if(F.toe)V.ct=Math.max(V.ct||0,.3);if(ph==='air')V.thr+=dt;else V.thr=0;if(carry&&V.wasAir)V.ct=0;V.wasAir=ph==='air';V.ct=(V.ct??9)+dt;const aim=(G.aim||G.chg)&&q.hasBall&&ph==='live';V.wind+=((aim?1:0)-V.wind)*damp(15,dt);
  VM.g.position.copy(CAM.position);VM.g.quaternion.copy(CAM.quaternion);V.vf=(V.vf||0)+((carry&&!up?1:0)-(V.vf||0))*damp(12,dt);if(V.vf>.01){// arms belong to your shoulders, not to your eyes: look down and they stay where they are
    _q.setFromEuler(_e.set((V.pit||0)*mix(.34,.92,cl((-(V.pit||0)-.22)/.6,0,1)),-(V.yv||0)-PI/2,(V.jr||0)*.45,'YXZ'));VM.g.quaternion.slerp(_q,V.vf*Math.min(1,V.bk))}
  // the arms trail the head a little, and bob with each stride
  const lagY=cl((V.yaw-(V.py??V.yaw))/Math.max(dt,.004)*.012,-.06,.06);V.py=V.yaw;V.lg=(V.lg||0)+(lagY-(V.lg||0))*damp(9,dt);const b=V.bob,st=Math.sin(b*3.1),br=Math.sin(tm*1.8)*.0035,run=carry?1:0;
  const gp=VM.grip,R=HT[1],L=HT[-1],w=V.wind,ge=(x,y,z)=>_gq.setFromEuler(_e.set(x,y,z,'XYZ'));let bp=[0,0,0],be=[0,0,0],showBall=true;
  const grip=(T,s,y=0,ro=0)=>{// this hand wrapped round the ball at the grip
    T.p.set(s*.118,y-.006,.098);T.q.setFromEuler(_e.set(PI/2+.12,0,s*ro,'XYZ'));T.p.applyQuaternion(_gq).add(_gp);T.q.premultiply(_gq)};
  if(up){const k=sm(.75,1.15,F.help.t);showBall=false;R.p.set(.05+.02*st,mix(-.6,-.06,k),mix(-.3,-.62,k));aimHand(R.q,1,[-.15,.72,-.68],[-.9,.1,-.3]);R.ps=k>.8?HP.grip:HP.open;R.el.set(.3,-.55,-.1);L.p.set(-.3,-.6,-.3);aimHand(L.q,-1,[.2,.3,-.9],[.9,-.2,.1]);L.ps=HP.relax;L.el.set(-.34,-.7,0)}
  else if(rec&&ph==='air'){// hands come up, thumbs together, and the ball drops into them
    showBall=false;const left=ballCT(G.ball)-G.ball.t,u=sm(.42,.1,left);for(const s of[-1,1]){const T=HT[s];T.p.set(s*mix(.24,.125,u),mix(-.46,-.085,u),mix(-.30,-.46,u));aimHand(T.q,s,[-s*mix(.1,.32,u),mix(.5,.9,u),-.35],[-s*mix(.6,.35,u),.05,-.93]);T.ps=left<.05?HP.grip:HP.open;T.el.set(s*.33,-.64,-.05)}}
  else if(carry){const a_=S.act[G.carrier.role],s2=Math.sin(a_.ph),st2=Math.abs(Math.cos(a_.ph)),b_=V.bs||(V.bs=1),C=HT[b_],O=HT[-b_],ct=sm(.10,.40,V.ct),m=F.mv,stf=m&&m.k==='stiff'?bmp(mf(m),0,.14,.74,1):0;
    // tucked: nose of the ball in the hand, tail pinned in the elbow, belly against the ribs. It rides with the ribs, it doesn't swing
    const bx=b_*(.006*s2),by=.012*st2,ax=_ta.set(-b_*.40,.33,-.855).normalize();bp=[mix(0,b_*.185+bx,ct),mix(-.03,-.335+by,ct),mix(-.52,-.305,ct)];
    _tq.setFromUnitVectors(_v.set(0,1,0),ax);_q2.setFromAxisAngle(_v.set(0,1,0),b_*1.9);_tq.multiply(_q2);ge(-.2,0,.1);_tq2.copy(_gq).slerp(_tq,ct);V.bqo=_tq2;_gq.copy(_tq2);_gp.set(...bp);
    if(ct<.45){grip(C,b_);grip(O,-b_);C.ps=O.ps=HP.grip;C.el.set(b_*.33,-.62,-.05);O.el.set(-b_*.33,-.62,-.05)}
    else{const nx=bp[0]+ax.x*.13,ny=bp[1]+ax.y*.13,nz=bp[2]+ax.z*.13;C.p.set(nx+b_*.062,ny-.092,nz+.045);aimHand(C.q,b_,[-b_*.52,.80,-.28],[-b_*.10,-.25,.96]);C.ps=HP.tuck;C.el.set(b_*.335,-.50,-.075);
      // free arm pumps with the opposite leg; it covers the ball when a hit is coming or you're spinning
      const cvT=m&&m.k==='spin'||F.grab||G.traffic||F.str>.82&&!stf?1:0;V.cv=(V.cv||0)+(cvT-(V.cv||0))*damp(11,dt);const v=V.cv,w=-b_,jk=m&&m.k==='juke'?bmp(mf(m),0,.18,.8,1):0,hd=m&&m.k==='hurdle'?bmp(mf(m),.1,.3,.7,.95):0,f_=s2*b_;
      let px=w*(.235-.075*Math.max(0,f_)+.16*jk+.17*hd),py=-.40+.135*f_+.10*jk+.14*hd,pz=-.33-.17*f_-.04*jk;const qx=bp[0]+w*.045,qy=bp[1]+.088,qz=bp[2]-.035;px=mix(px,qx,v);py=mix(py,qy,v);pz=mix(pz,qz,v);
      O.p.set(px,py,pz);if(v>.5){aimHand(O.q,-b_,[b_*.88,.10,-.42],[b_*.12,-.98,.1]);O.ps=HP.grip}else{aimHand(O.q,-b_,[b_*(.25-.5*(jk+hd)),.42+.25*f_,-.86],[b_*.94,-.12,.1]);O.ps=jk+hd>.4?HP.open:HP.run}O.el.set(w*mix(.36,.31,v),mix(-.60+.05*f_,-.50,v),mix(-.06-.10*f_,-.10,v));
      if(stf>.02){// the stiff arm goes to his facemask, wherever he is
        let l=9;const ta=F.gl&&F.gl.a||G.tokD&&S.act[G.tokD.role];if(ta){ta.b[4].getWorldPosition(_v);_v.sub(VM.g.position).applyQuaternion(_q2.copy(VM.g.quaternion).invert());l=_v.length()}if(l>2.6||_v.z>.1)_v.set(w*.16,-.16,-.66);else{_v.multiplyScalar(cl(l-.2,.42,.74)/l);_v.y-=.05}O.p.lerp(_v,stf);if(stf>.4){aimHand(O.q,-b_,[b_*.1,.96,-.25],[b_*.05,-.1,-1]);O.ps=HP.open}O.el.set(mix(O.el.x,w*.25,stf),mix(O.el.y,-.42,stf),mix(O.el.z,-.30,stf))}}}
  else if(ph==='air'){const t=V.thr,k=sm(0,.13,t),k2=sm(.1,.34,t),dn=sm(.45,.9,t);showBall=false;
    R.p.set(mix(mix(.27,.13,k),-.10,k2),mix(mix(.10,.12,k),-.27,k2)-dn*.3,mix(mix(-.22,-.62,k),-.50,k2)+dn*.15);aimHand(R.q,1,[mix(mix(.1,-.05,k),-.45,k2),mix(mix(.9,.55,k),-.62,k2),mix(mix(.2,-.8,k),-.62,k2)],[mix(-.2,.25,k2),mix(-.1,-.75,k),mix(-1,.35,k2)]);R.ps=k2>.5?HP.relax:HP.open;R.el.set(mix(.34,.16,k2),mix(-.22,-.42,k2)-dn*.3,mix(.02,-.16,k2));
    L.p.set(-.25,-.44-dn*.2,-.32);aimHand(L.q,-1,[.4,.2,-.85],[.8,-.2,.3]);L.ps=HP.fist;L.el.set(-.36,-.62,-.02)}
  else{const got=ph==='live'?sm(.15,.25,G.t):0,snap_=ph!=='live'||got<1;if(snap_)showBall=false;
    // ready to throw: ball up by the back shoulder in the throwing hand, front hand just resting on it. Loading up takes it back by the ear
    const hc=Math.max(0,Math.sin(b*3.1)),dz=F.str,w1=sm(0,1,w),lift=.018*hc+.03*dz+br;bp=[mix(.135,.335,w1)+st*.007-V.lg,mix(-.192,.02,w1)+lift+Math.sin(w*PI)*.02,mix(-.475,-.40,w1)+.02*dz];
    if(!V.qa)V.qa=[new T3.Quaternion(),new T3.Quaternion(),new T3.Quaternion()];const[qa,qb,qc]=V.qa;ballQ(qa,[-.66,.36+.05*st,-.66],[.50,.16,-.85]);ballQ(qb,[-.28,.86,-.42],[.52,.10,.85]);qc.copy(qa).slerp(qb,w1);V.bqo=qc;_gq.copy(qc);_gp.set(...bp);
    const pl=(T,s)=>{const g=gripDef(s);T.p.copy(g.p).applyQuaternion(_gq).add(_gp);T.q.copy(_gq).multiply(g.q);T.ps=g.ps};pl(R,1);R.el.set(mix(.37,.50,w1),mix(-.52,-.20,w1),mix(-.16,-.06,w1));
    if(w<.35){pl(L,-1);L.el.set(-.25,-.56,-.20)}else{// front arm comes off and points the way
      L.p.set(-.13,-.185,-.60);aimHand(L.q,-1,[.18,.22,-.95],[.28,-.95,-.1]);L.ps=HP.relax;L.el.set(-.29,-.44,-.24)}
    if(snap_){const k=1-got;for(const s of[-1,1]){const T=HT[s];T.p.x=mix(T.p.x,s*.135,k);T.p.y=mix(T.p.y,-.275+br,k);T.p.z=mix(T.p.z,-.44,k);aimHand(_q2,s,[-s*.22,.62,-.75],[-s*.55,.25,-.8]);T.q.slerp(_q2,k);if(k>.4)T.ps=HP.open}}}
  VM.ball.visible=showBall;const cut=V.vmCut;V.vmCut=false;if(F.grab||F.gf>.02){F.gf=(F.gf||0)+((F.grab?1:0)-(F.gf||0))*damp(F.grab?16:12,dt);const g=F.grab||F.gl_||{s:1};F.gl_=g;const w=F.gf,jk=F.gj*.05,sh=Math.sin(tm*21)*.008*w;for(const s of[-1,1]){const T=GT[s],n=s===g.s;T.p.set(s*mix(.55,n?.17:.29,w)+sh,mix(-.12,n?-.225:-.17,w)+jk,mix(.05,n?-.44:-.40,w)+jk);aimHand(T.q,s,[-s*.62,-.38,-.55],[-s*.18,-.55,.82]);T.ps=w>.7?HP.fist:HP.open;T.el.set(s*.52,-.12,.22)}}
  const gv=(F.gf||0)>.03;for(const s of[-1,1]){VM.GA[s].H.visible=VM.GA[s].F.visible=VM.GA[s].U.visible=gv}if(gv&&S.vmG!==(F.gl_&&F.gl_.d&&F.gl_.d.role))dressGrab(F.gl_.d);
  const kb=cut?1:damp(carry?20:26,dt);gp.position.lerp(_gp.set(bp[0],bp[1],bp[2]),showBall&&!V.bv?1:kb);gp.quaternion.slerp((carry||ph!=='air')&&!up&&V.bqo?V.bqo:ge(...be),showBall&&!V.bv?1:kb);V.bv=showBall;
  for(const[A,T,s]of[[VM.A[-1],HT[-1],-1],[VM.A[1],HT[1],1],...(gv?[[VM.GA[-1],GT[-1],-1],[VM.GA[1],GT[1],1]]:[])]){const kk=cut?1:damp(ph==='air'?34:24,dt);A.p.lerp(T.p,kk);A.q.slerp(T.q,kk);A.el.lerp(T.el,cut?1:damp(14,dt));
    const c=A.cur,kf=cut?1:damp(20,dt);for(let i=0;i<4;i++)for(let j=0;j<4;j++)c.f[i][j]+=(T.ps.f[i][j]+Math.sin(tm*2.1+i*1.3+s)*.012-c.f[i][j])*kf;for(let j=0;j<4;j++)c.t[j]+=(T.ps.t[j]-c.t[j])*kf;handQuats(A.D,c,A.fq);for(const k of A.D.ord)if(k!==A.D.wr)A.bones[k].quaternion.copy(A.fq[k]);
    // wrist sits at A.p; the mesh is modelled round its own origin
    const wj=A.D.jp[A.D.wr];A.bones[A.D.wr].position.set(0,0,0);A.H.position.copy(A.p);A.H.quaternion.copy(A.q);A.H.updateMatrixWorld(true);
    // forearm runs from the wrist to the elbow, rolled to follow the hand
    _y.copy(A.p).sub(A.el).normalize();_x.set(0,0,-1).applyQuaternion(A.q);_x.addScaledVector(_y,-_x.dot(_y)).normalize();_z.crossVectors(_x,_y);_m.makeBasis(_x,_y,_z);A.F.quaternion.setFromRotationMatrix(_m);A.F.position.copy(A.p);
    // sleeve from the elbow up to the shoulder
    _v.copy(A.p).addScaledVector(_y,-.315);_v2.set(s*.25,-.30,.17).sub(_v);const ul=_v2.length();A.U.position.copy(_v);A.U.quaternion.setFromUnitVectors(_v3.set(0,1,0),_v2.multiplyScalar(1/ul));A.U.scale.set(1,ul,1)}}
// ================= HUD: drawn over the 3D picture =================
let HC=null,hx=null,HW=0,HH=0,HD=1;const hits=[];
function proj(x,y,z,o={}){_v.set(x,y,z).applyMatrix4(CAM.matrixWorldInverse);const zc=_v.z,ty=Math.tan(CAM.fov*PI/360),tx=ty*CAM.aspect;o.beh=zc>-.15;const d=Math.max(.15,-zc);o.x=(_v.x/(d*tx)*.5+.5)*HW;o.y=(.5-_v.y/(d*ty)*.5)*HH;if(o.beh)o.x=_v.x>0?HW*2:-HW;o.d=-zc;o.off=o.beh||o.x<0||o.x>HW||o.y<0||o.y>HH;return o}
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const label=(g,t,x,y,sz,fg,bg,w8=700)=>{g.font=`${w8} ${sz}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(t).width+sz*.8;x=cl(x,w/2+4,HW-w/2-4);if(bg){g.fillStyle=bg;rr(g,x-w/2,y-sz*.68,w,sz*1.36,sz*.3);g.fill()}g.fillStyle=fg;g.fillText(t,x,y+sz*.05);return w};
// what players shout floats over them like a subtitle
function voices(g,u){const o={},used=[];for(const s of F.said){const a=S.act[s.r];if(!a||!a.root.visible)continue;proj(a.px,2.62*a.size+(a.root.position.y||0),a.pz,o);if(o.beh)continue;const k=cl(s.t*9,0,1)*cl((s.d-s.t)*5,0,1),sz=cl(20*u*(9/Math.max(5,o.d)),12*u,19*u)*(1.25-.25*cl(s.t*8,0,1));let y=cl(o.y-(G.phase==='live'&&a.e&&a.e.wps?52:10)*u,58*u,HH*.7);const x=cl(o.x,80*u,HW-80*u);for(const p of used)if(Math.abs(p[0]-x)<150*u&&Math.abs(p[1]-y)<22*u)y=p[1]-24*u;used.push([x,y]);g.globalAlpha=k;g.font=`italic 800 ${sz}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=sz*.28;g.strokeStyle='rgba(4,6,12,.75)';g.strokeText(s.x,x,y);g.fillStyle=a.e&&a.e.side==='D'?'#ffb8a8':'#fff';g.fillText(s.x,x,y);g.globalAlpha=1}}
const COLR=['#4ade6e','#ff6a5a','#5aa9ff','#ffd84a','#c98bff'];
function hud(dt){const g=hx,u=Math.max(.8,Math.min(HW/900,HH/480));g.setTransform(HD,0,0,HD,0,0);g.clearRect(0,0,HW,HH);hits.length=0;const ph=G.phase;
  if(F.rp){const k=cl(F.rp.t*6,0,1),e=S.act[F.rp.b.d].e;g.fillStyle='#000';g.fillRect(0,0,HW,HH*.085*k);g.fillRect(0,HH*(1-.085*k),HW,HH*.09);g.font=`700 ${15*u}px ${FONT}`;g.textBaseline='middle';g.textAlign='left';g.fillStyle='rgba(255,255,255,.9)';g.fillText(`THROUGH ${lastNameOf(e&&e.p&&e.p.name||'HIS')}\u2019S EYES`,18*u,HH*.96);g.textAlign='right';g.fillStyle='rgba(255,255,255,.6)';g.font=`500 ${13*u}px ${FONT}`;g.fillText(TOUCH?'Tap to skip':'Space to skip',HW-18*u,HH*.96);return}
  if(V.mode==='spin'){const k=F.sp?sm(0,.12,spf())*(1-sm(.75,1,spf())):0;g.fillStyle='#000';g.fillRect(0,0,HW,HH*.055*k);g.fillRect(0,HH*(1-.055*k),HW,HH*.06);return}
  if(S.intro&&S.intro.t<0){voices(g,u);g.font=`500 ${14*u}px ${FONT}`;g.textAlign='right';g.textBaseline='middle';g.fillStyle='rgba(255,255,255,.6)';g.fillText(TOUCH?'Tap to skip':'Space to skip',HW-18*u,HH*.95);return}
  if(S.intro){const t=S.intro.t,A=G.userHome?G.oppT:G.userT,H=G.userHome?G.userT:G.oppT,k=sm(3.5,4.1,t);g.fillStyle='#000';g.fillRect(0,0,HW,HH*.08);g.fillRect(0,HH*.92,HW,HH*.08);if(t<.5){g.fillStyle=`rgba(0,0,0,${1-t*2})`;g.fillRect(0,0,HW,HH)}
    if(k>0){const y=HH*.7,h=62*u,w=HW*.4;[[A,-1],[H,1]].forEach(([T,s])=>{const x=HW/2+(s>0?0:-w)+s*(1-k)*HW*.6;g.fillStyle=T.c1;g.fillRect(x,y,w,h);g.fillStyle=T.c2;g.fillRect(x,y+h-5*u,w,5*u);g.font=`800 ${38*u}px ${FONT}`;g.textBaseline='middle';g.textAlign=s>0?'left':'right';g.fillStyle='#fff';g.fillText(String(T.name).toUpperCase(),HW/2+s*44*u+s*(1-k)*HW*.6,y+h*.46,w-60*u)});g.fillStyle='#0b0d13';g.beginPath();g.arc(HW/2,y+h/2,30*u*k,0,7);g.fill();g.fillStyle='#fff';g.textAlign='center';g.font=`800 ${26*u*k}px ${FONT}`;g.fillText('VS',HW/2,y+h/2+2)}
    g.font=`500 ${14*u}px ${FONT}`;g.textAlign='right';g.fillStyle='rgba(255,255,255,.75)';g.fillText(TOUCH?'Tap to skip':'Space to skip',HW-18*u,HH*.96);return}
  if(!G.ents.length)return;const q=G.qb,pass=G.play&&G.play.kind==='pass',o={};
  // stars' names, small and only when it matters
  if(ph==='set'||ph==='run'&&F.lbk<.4&&F.ts>.75)for(const e of G.ents){if(!e.p||!isStar(e.p)||e===q||e===G.carrier)continue;const a=S.act[e.role];if(!a)continue;proj(a.px,2.42*a.size,a.pz,o);if(o.off||o.d>46)continue;const s=cl(13*u*(14/Math.max(10,o.d)),9.5*u,14*u);if(e.side==='O'&&(ph==='set'||ph==='live')&&e.wps)continue;g.globalAlpha=.92;label(g,'★ '+lastNameOf(e.p.name).toUpperCase(),o.x,o.y,s,e.side==='O'?'#ffe08a':'#ffb3a6','rgba(8,10,18,.55)');g.globalAlpha=1}
  if(pass&&(ph==='set'||ph==='live'&&q.hasBall)){const used=[];RCV.forEach((k,i)=>{const e=G.R[k];if(!e||!e.wps||e.down>0)return;const a=S.act[k];proj(a.px,2.5*a.size,a.pz,o);const pad=34*u,beh=o.beh,off=beh||o.x<pad||o.x>HW-pad;let x=cl(o.x,pad,HW-pad),y=cl(off?Math.max(HH*.3,Math.min(HH*.6,o.y)):o.y-14*u,TOUCH?74*u:40*u,HH*.74);if(beh)y=HH*.46;
      for(const p of used)if(Math.abs(p[0]-x)<36*u&&Math.abs(p[1]-y)<52*u)y=p[1]-52*u;used.push([x,y]);
      const col=COLR[i],op=ph==='live'&&e.open,r=(op?19:16)*u;hits.push({x,y,r:Math.max(30,34*u),e});
      const chg=G.chg&&G.chg.r===e;if(op){g.globalAlpha=.35+.25*Math.sin(G.anim*14);g.fillStyle=col;g.beginPath();g.arc(x,y,r*1.55,0,7);g.fill();g.globalAlpha=1}
      g.fillStyle='rgba(8,10,18,.72)';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.lineWidth=(op?4:2.6)*u;g.strokeStyle=col;g.stroke();g.fillStyle='#fff';g.font=`800 ${r*1.12}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(i+1),x,y+r*.07);
      if(chg){const f=cl((performance.now()-G.chg.t0)/1000/CHG_FULL,0,1);g.lineWidth=5*u;g.strokeStyle='#fff';g.beginPath();g.arc(x,y,r+6*u,-PI/2,-PI/2+f*2*PI);g.stroke()}
      if(off){const s=beh?(o.x>HW/2?1:-1):o.x>HW/2?1:-1;g.fillStyle=col;g.beginPath();g.moveTo(x+s*(r+13*u),y);g.lineTo(x+s*(r+4*u),y-7*u);g.lineTo(x+s*(r+4*u),y+7*u);g.fill()}
      if(op)label(g,'OPEN',x,y+r+12*u,12*u,'#0a0c12',col,800);else if(ph==='set'||off)label(g,lastNameOf(e.p.name).toUpperCase(),x,y+r+11*u,11*u,'#fff','rgba(8,10,18,.55)')})}
  // pocket pressure: which side is it coming from
  let pl=0,pr=0,near_=99;if(ph==='live'&&q.hasBall&&pass)for(const d of G.ents){if(d.side!=='D'||!d.rush||d.down>0||d.eng)continue;const dd=Math.hypot(d.x-q.x,d.y-q.y);near_=Math.min(near_,dd);const a=angD(V.yaw,Math.atan2(d.y-q.y,d.x-q.x)),k=cl((6.5-dd)/4.5,0,1);if(a<0)pl=Math.max(pl,k);else pr=Math.max(pr,k)}
  V.pl=mix(V.pl||0,pl,.2);V.pr=mix(V.pr||0,pr,.2);
  for(const[k,s]of[[V.pl,0],[V.pr,1]])if(k>.03){const w=HW*.2,l=g.createLinearGradient(s?HW:0,0,s?HW-w:w,0);l.addColorStop(0,`rgba(255,40,24,${k*.55})`);l.addColorStop(1,'rgba(255,40,24,0)');g.fillStyle=l;g.fillRect(s?HW-w:0,0,w,HH)}
  if(G.aim&&G.aimP&&q.hasBall){const lab=lobOn()?'LOB':'BULLET';proj(G.aimP.x,.05,G.aimP.y,o);if(!o.off)label(g,lab,o.x,o.y+22*u,13*u,'#0a0c12',lobOn()?'#7fd0ff':'#ffd84a',800)}
  // catch timing ring closes on the receiver's hands
  const m=G.meter;if(m&&G.ball&&(ph==='air'||m.shown>0)){const r=G.ball.rec,a=r&&S.act[r.role];if(a){if(V.sub==='rec'){o.x=HW*.5;o.y=HH*.5;o.beh=false}else proj(a.px,1.75,a.pz,o);if(!o.beh){const p=cl(G.ball.t/ballCT(G.ball),0,1),gS=m.gEnd-m.gW,x=cl(o.x,60*u,HW-60*u),y=cl(o.y,60*u,HH-60*u),bl_=V.sub==='ball',R0=(bl_?13:30)*u,rg=v=>R0+(1-v)*(bl_?52:120)*u;
      if(!m.lock){g.lineWidth=Math.max(4,(rg(gS)-rg(m.gEnd)));g.strokeStyle=`rgba(74,222,110,${bl_?.3:V.sub==='rec'?.26:.45})`;g.beginPath();g.arc(x,y,(rg(gS)+rg(m.gEnd))/2,0,7);g.stroke();const on=p>=gS;g.lineWidth=5*u;g.strokeStyle=on?'#4ade6e':p>=gS-m.yW?'#ffd84a':'#fff';g.beginPath();g.arc(x,y,rg(p),0,7);g.stroke();if(on)label(g,'CATCH',x,y-R0-20*u,17*u,'#07130a','#4ade6e',800)}
      else{const L={green:['PERFECT','#4ade6e'],yellow:['GOOD','#ffd84a'],red:['EARLY','#ff6a5a']}[m.lock];label(g,L[0],x,y-R0-14*u,19*u,'#0a0c12',L[1],800)}}}}
  if(ph==='run'&&G.carrier){const W_=G.tokD;if(W_&&(W_.wind>0||W_.dive>0)&&!G.traffic&&!(S.act[W_.role]&&S.act[W_.role].cook)&&!F.grab){const a=S.act[W_.role];proj(a.px,2.5,a.pz,o);if(!o.beh){const pf=perfWin(G.threat),tk_=W_.tt&&TKT[W_.tt],mvn=tk_?tk_.mn+(TOUCH?'  '+(ARW[tk_.m]||(W_.y>G.carrier.y?'\u2192':'\u2190')):''):'',col=pf?'#4ade6e':'#ff4a36',x=cl(o.x,50*u,HW-50*u),y=cl(o.y,54*u,HH*.7);g.lineWidth=4*u;g.strokeStyle=col;g.beginPath();g.moveTo(x-9*u,y+10*u);g.lineTo(x,y+19*u);g.lineTo(x+9*u,y+10*u);g.stroke();label(g,pf?mvn+'!':mvn,x,y,(pf?18:14)*u,pf?'#07130a':'#fff',pf?'#4ade6e':'rgba(190,28,14,.9)',800)}}
    if(G.gaps&&G.carrier.x<G.los+2&&!G.carrier.holeDone){const gp=G.gaps.find(v=>v.can&&v.open);if(gp){proj(G.los+1.5,.9,gp.y,o);if(!o.off){g.fillStyle='rgba(74,222,110,.9)';const b=Math.sin(G.anim*12)*4*u;g.beginPath();g.moveTo(o.x-13*u,o.y+b);g.lineTo(o.x,o.y-14*u+b);g.lineTo(o.x+13*u,o.y+b);g.lineTo(o.x,o.y-6*u+b);g.fill()}}}}
  voices(g,u);
  // hands on your back
  if(F.grab){const q_=F.grab,x=HW/2,y=HH*.33,w=120*u,s=1+.06*Math.sin(G.anim*30);label(g,TOUCH?'SWIPE TO RIP FREE':'HIT ANY MOVE TO RIP FREE',x,y,20*u*s,'#fff','rgba(190,28,14,.9)',800);g.fillStyle='rgba(8,10,18,.6)';rr(g,x-w/2,y+18*u,w,7*u,3*u);g.fill();g.fillStyle='#4ade6e';rr(g,x-w/2,y+18*u,Math.max(6*u,w*cl(q_.n/q_.need,0,1)),7*u,3*u);g.fill()}
  // danger behind you shows at the bottom corners, so you know when to look back
  if(ph==='run'&&G.carrier&&F.lbk<.5){let l=0,r=0;const c=G.carrier;for(const d of G.ents){if(d.side!=='D'||d.down>0||d.eng)continue;const dd=Math.hypot(d.x-c.x,d.y-c.y),a=angD(V.yaw,Math.atan2(d.y-c.y,d.x-c.x));if(Math.abs(a)<1.25)continue;const k=cl((6-dd)/4.6,0,1);if(a<0)l=Math.max(l,k);else r=Math.max(r,k)}F.dl=mix(F.dl||0,l,.18);F.dr=mix(F.dr||0,r,.18);for(const[k,s]of[[F.dl,0],[F.dr,1]])if(k>.03){const R0=HH*(.34+.2*k),x=s?HW:0,q_=g.createRadialGradient(x,HH,0,x,HH,R0);q_.addColorStop(0,`rgba(255,40,24,${k*.6})`);q_.addColorStop(1,'rgba(255,40,24,0)');g.fillStyle=q_;g.fillRect(s?HW-R0:0,HH-R0,R0,R0)}}
  if(F.lbk>.6&&G.carrier){let b=null,bd=16;for(const d of G.ents)if(d.side==='D'&&d.down<=0){const z=Math.hypot(d.x-G.carrier.x,d.y-G.carrier.y);if(z<bd&&d.x<G.carrier.x+1){bd=z;b=d}}if(b){const a=S.act[b.role];proj(a.px,2.5,a.pz,o);if(!o.beh)label(g,Math.max(1,Math.round(bd))+' YD',cl(o.x,40*u,HW-40*u),cl(o.y,50*u,HH*.7),15*u,'#fff',bd<3?'rgba(190,28,14,.9)':'rgba(8,10,18,.6)',800)}else label(g,'ALL CLEAR',HW/2,HH*.3,16*u,'#07130a','#4ade6e',800)}
  if(TOUCH&&ph==='run'&&G.carrier&&(F.tip??(F.tip=tipN()))<5&&G.runT>.25&&G.runT<2.6&&!F.grab)label(g,'Swipe \u2191 hurdle  \u2193 spin  \u2190 \u2192 juke.  Tap for the right move',HW/2,HH*.2,15*u,'#fff','rgba(8,10,18,.62)',700);
  // ability call-outs
  if(G.pops)for(const p of G.pops){const a=p.e&&S.act[p.e.role];if(!a)continue;proj(a.px,2.75,a.pz,o);if(o.beh)continue;const x=cl(o.x,90*u,HW-90*u),y=cl(o.y-p.t*16*u,60*u,HH*.6),k=p.t<.12?mix(1.7,1,p.t/.12):1;g.globalAlpha=p.t>1.15?Math.max(0,(1.5-p.t)/.35):1;const X=p.style==='x';label(g,p.txt,x,y,(X?24:18)*u*k,X?'#fff':p.style==='gold'?'#161005':'#fff',X?'#e02a18':p.style==='gold'?'#ffd84a':'rgba(10,14,26,.88)',800);g.globalAlpha=1}
}
// ================= POST: HDR picture, volumetric stadium light, contact shadows, bloom, focus, helmet =================
let PP=null;
function mkPost(){const q=(f,u,d)=>{const m=new T3.ShaderMaterial({uniforms:u,defines:d||{},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 vU;'+f,depthTest:false,depthWrite:false});const s=new T3.Scene();s.add(new T3.Mesh(new T3.PlaneGeometry(2,2),m));s.children[0].frustumCulled=false;return{s,m,u}},v=x=>({value:x}),v2=()=>v(new T3.Vector2());
  const L=T3.LinearFilter,gl2=R.capabilities.isWebGL2,HF=gl2&&(R.extensions.get('EXT_color_buffer_float')||R.extensions.get('EXT_color_buffer_half_float'))?T3.HalfFloatType:T3.UnsignedByteType,rt=()=>{const t=new T3.WebGLRenderTarget(4,4,{minFilter:L,magFilter:L,depthBuffer:false,type:HF});t.texture.generateMipmaps=false;return t};
  const o={minFilter:L,magFilter:L,type:HF},main=gl2&&Q.lvl>0?new T3.WebGLMultisampleRenderTarget(4,4,o):new T3.WebGLRenderTarget(4,4,o);if(main.samples!=null)main.samples=4;main.texture.generateMipmaps=false;main.depthTexture=new T3.DepthTexture(4,4,T3.UnsignedIntType);main.depthTexture.minFilter=main.depthTexture.magFilter=T3.NearestFilter;
  const mips=[0,1,2,3,4,5].map(rt),ups=[0,1,2,3,4].map(rt);S.su={tS:v(tex(canv(2,2,g=>{g.fillStyle='#fff';g.fillRect(0,0,2,2)}),false)),uSM:v(new T3.Matrix4())};
  const DEP=`uniform sampler2D tD;uniform vec2 uNF;float vz(vec2 u){float d=texture2D(tD,u).r;return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}\n`;
  PP={main,mips,ups,vl:rt(),vb:rt(),HF,cam:new T3.OrthographicCamera(-1,1,1,-1,0,1),
    dn:q('uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 a=texture2D(t,vU+px*vec2(-1.,-1.)).rgb,b=texture2D(t,vU+px*vec2(1.,-1.)).rgb,c=texture2D(t,vU+px*vec2(-1.,1.)).rgb,d=texture2D(t,vU+px).rgb,e=texture2D(t,vU).rgb;if(first>.5){vec4 w=vec4(1./(1.+max(a.r,max(a.g,a.b))),1./(1.+max(b.r,max(b.g,b.b))),1./(1.+max(c.r,max(c.g,c.b))),1./(1.+max(d.r,max(d.g,d.b))));gl_FragColor=vec4(min(vec3(40.),(a*w.x+b*w.y+c*w.z+d*w.w)/(w.x+w.y+w.z+w.w)),1.);}else gl_FragColor=vec4((a+b+c+d)*.2+e*.2,1.);}',{t:v(null),px:v2(),first:v(0)}),
    up:q('uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);c+=texture2D(t,vU+px*vec2(-1.,-1.)).rgb+texture2D(t,vU+px*vec2(1.,-1.)).rgb+texture2D(t,vU+px*vec2(-1.,1.)).rgb+texture2D(t,vU+px).rgb;c+=(texture2D(t,vU+px*vec2(1.,0.)).rgb+texture2D(t,vU-px*vec2(1.,0.)).rgb+texture2D(t,vU+px*vec2(0.,1.)).rgb+texture2D(t,vU-px*vec2(0.,1.)).rgb)*2.+texture2D(t,vU).rgb*4.;gl_FragColor=vec4(c/16.*k+texture2D(b,vU).rgb,1.);}',{t:v(null),b:v(null),px:v2(),k:v(1)}),
    // rgb: light scattered by haze along the view ray. a: contact shadow
    vlq:q(DEP+SH_GLSL+`uniform sampler2D tN;uniform mat4 uIV;uniform vec2 uTan,uPx;uniform vec3 uCam,uK,uKd,uA,uHz;uniform vec3 uLp[4];uniform float uT,uVol;uniform float uAo;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float hz(vec3 p){return texture2D(tN,p.xz*.012+vec2(uT*.006,p.y*.03)).r*.75+texture2D(tN,p.xz*.037+vec2(-uT*.01,p.y*.05)).r*.35;}
void main(){float z=vz(vU);vec3 vd=vec3((vU*2.-1.)*uTan,-1.);vec3 rd=(uIV*vec4(vd,0.)).xyz;float len=length(rd);rd/=len;float dist=min(z*len,95.);float j=ign(gl_FragCoord.xy);
 vec3 acc=vec3(0.);float cs=dot(rd,uKd),ph=.35+1.9*pow(max(0.,cs*.5+.5),7.);
 #if STEPS>0
 // half the samples go near the camera where players cut the beams
 for(int i=0;i<STEPS;i++){float f=(float(i)+j)/float(STEPS);float t=dist*f*f;float dt=dist*2.*f/float(STEPS);vec3 p=uCam+rd*t;float dn=uVol*(.35+.65*hz(p))*exp(-max(0.,p.y)*.035);float sh=shadowAt(p);
  acc+=uK*ph*sh*dn*dt*.00034;
  for(int k=0;k<4;k++){vec3 L=uLp[k]-p;float d2=dot(L,L);vec3 ld=L/sqrt(d2);vec3 ax=normalize(uLp[k]-vec3(60.+(uLp[k].x-60.)*.12,0.,26.67+(uLp[k].z-26.67)*.12));float ca=dot(ld,ax);float an=atan(dot(cross(ax,vec3(0.,1.,0.)),ld),dot(ax,ld));float bm=.12+.88*pow(.5+.5*cos(an*54.),6.);float cone=smoothstep(.80,.97,ca);float ph2=.3+1.6*pow(max(0.,dot(rd,ld)*.5+.5),9.);acc+=uHz*cone*bm*ph2*dn*dt*(6.4/(d2*.6+500.));}}
 #endif
 float ao=1.;
 #if AOS>0
 if(z<60.){vec3 P=vec3(vd.xy*z,-z);vec3 dx=dFdx(P),dy=dFdy(P);vec3 N=normalize(cross(dx,dy));float r=mix(.16,.42,smoothstep(1.5,8.,z)),oc=0.;float a0=j*6.283;for(int i=0;i<AOS;i++){float a=a0+float(i)*2.39996,q=sqrt((float(i)+.6)/float(AOS));vec2 u=vU+vec2(cos(a),sin(a))*q*r/(z*uTan*2.);float sz=vz(u);vec3 S_=vec3((u*2.-1.)*uTan*sz,-sz)-P;float l=length(S_);oc+=max(0.,dot(S_/max(l,1e-4),N)-.09)*smoothstep(r*2.2,r*.6,l);}ao=clamp(1.-oc/float(AOS)*2.1*uAo,0.,1.);}
 #endif
 gl_FragColor=vec4(acc,ao);}`,Object.assign({tD:v(null),uNF:v2(),tN:v(null),uIV:v(new T3.Matrix4()),uTan:v2(),uPx:v2(),uCam:v(new T3.Vector3()),uK:v(new T3.Vector3()),uKd:v(new T3.Vector3()),uA:v(new T3.Vector3()),uHz:v(new T3.Vector3()),uLp:v([0,1,2,3].map(()=>new T3.Vector3())),uT:v(0),uVol:v(1),uAo:v(1)},S.su),{STEPS:Q.lvl>1?26:Q.lvl?14:0,AOS:Q.lvl>1?14:Q.lvl?8:0}),
    vbq:q(DEP+'uniform sampler2D t;uniform vec2 d;void main(){float z=vz(vU);vec4 c=texture2D(t,vU)*.24;float w=.24;for(int i=1;i<4;i++){float f=float(i)*1.4,g=.2-.045*float(i);for(int s=0;s<2;s++){vec2 u=vU+d*f*(s==0?1.:-1.);float k=g*exp(-abs(vz(u)-z)/(z*.06+.05));c+=texture2D(t,u)*k;w+=k;}}gl_FragColor=c/w;}',{t:v(null),tD:v(null),uNF:v2(),d:v2()}),
    co:q(DEP+`uniform sampler2D t,b,v,m1,m2;uniform float uB,uT,uFp,uHit,uAsp,uExp,uFoc,uDof,uWet,uRed,uBr,uBell,uMud,uFog,uFlow,uVis,uIn;uniform vec2 uMv,uPx;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return clamp(b*x,0.,1.);}
void main(){vec2 u=vU,c=vU-.5;float wetA=0.;
 // drops running down the visor bend the picture
 if(uWet*uFp>.01){vec2 g=vec2(uAsp,1.)*vU;for(int k=0;k<2;k++){float s=k==0?9.:17.;vec2 q=g*s;float col=floor(q.x);q.y+=uT*(k==0?.35:.12)*(.4+h2(vec2(col,3.)))+h2(vec2(col,7.))*9.;vec2 id=floor(q),f=fract(q)-.5;float h=h2(id+float(k)*17.);if(h>.80){vec2 p=f-(vec2(h2(id+3.),h2(id+5.))-.5)*.5;p.y*=.72;float r=.10+.16*fract(h*37.);float d=length(p);float a=smoothstep(r,r*.55,d);u+=p*a*.055/(k==0?1.:1.7)*uWet*uFp;wetA=max(wetA,a*smoothstep(r*.2,r*.9,d));}}}
 if(uBell>.01)u+=vec2(sin(uT*1.9+c.y*5.),cos(uT*1.5+c.x*4.))*.0045*uBell;
 float z=vz(u);vec3 k;
 float mvk=smoothstep(.9,2.5,z);vec2 mv=uMv*mvk;float hk=uHit*.05*mvk;
 if(dot(mv,mv)>1e-7||hk>.002){k=vec3(0.);float jt=h2(vU*719.3+uT)-.5;for(int i=0;i<7;i++){float f=(float(i)+jt*.95)/6.-.5;vec2 q=u+mv*f-c*hk*(f+.5);k+=vec3(texture2D(t,q+c*hk*.25).r,texture2D(t,q).g,texture2D(t,q-c*hk*.25).b);}k/=7.;}else k=texture2D(t,u).rgb;
 if(uBell>.01){vec2 o=vec2(.017*sin(uT*1.2),.006*cos(uT*.9))*uBell;k=mix(k,.5*(texture2D(t,u+o).rgb+texture2D(t,u-o).rgb),min(1.,uBell*1.6));}
 float df=uDof*clamp(abs(z-uFoc)/(uFoc*.55+.6)-.22,0.,1.);if(z<1.1)df=max(df,uDof*.4);df=max(df,uBell*.55);if(df>.01){vec3 s1=texture2D(m1,u).rgb,s2=texture2D(m2,u).rgb;k=mix(k,mix(s1,s2,smoothstep(.45,1.,df)),smoothstep(0.,.45,df));}
 vec4 vv=texture2D(v,u);k*=mix(vec3(1.),vec3(vv.a)*vec3(1.,.97,.95)+vec3(0.,.012,.02)*(1.-vv.a),1.);k+=vv.rgb;
 k=mix(k,texture2D(b,u).rgb/6.,uB*(1.+uWet*.5));
 // scratches and smudges on the visor only show when bright light hits them
 vec2 pp=c*vec2(uAsp,1.);if(uFp>.01){float sm=h2(floor(pp*vec2(420.,3.)+pp.yx*40.));vec3 bl=texture2D(b,vU).rgb;float smd=smoothstep(.45,.9,sin(pp.x*3.1+1.2)*sin(pp.y*4.7+pp.x*2.)*.5+.5);k+=bl/6.*uFp*(.05*smd+.05*step(.992,sm));}
 // your breath fogs the bottom of the visor, and turf stays stuck on it after a hit
 if(uFog>.005){float fg=smoothstep(.02,.62,-c.y+.16-dot(c.x,c.x)*.9)*(.75+.25*vn(pp*7.+uT*.2));k=mix(k,texture2D(m2,u).rgb*.75+vec3(.030,.034,.038),clamp(fg*uFog*.5*uFp,0.,.5));}
 if(uMud>.01){float e=length(pp*vec2(.78,1.2)+vec2(.06,-.05)),n=vn(pp*5.5+3.7)*.6+vn(pp*13.+9.)*.3+vn(pp*31.)*.1,m=smoothstep(.72,.90,n+.36*smoothstep(.34,.95,e)-.34*(1.-uMud))*(.55+.45*vn(pp*47.));k=mix(k,texture2D(m2,u).rgb*.16+vec3(.012,.010,.004),m*.8*uFp);}
 k*=uExp*(1.+.02*uBr);k=aces(k);k=pow(k,vec3(1./2.2));
 {float e2=length(c*vec2(1.1,.95));k=mix(vec3(dot(k,vec3(.3,.59,.11))),k,1.06+.10*uFlow-(.55*uFlow+.5*uVis)*smoothstep(.22,.7,e2));k*=1.-(.30*uFlow+.22*uVis)*smoothstep(.3,.8,e2);k*=1.+.05*uFlow;}k=mix(k,k*k*(3.-2.*k),.16);k=mix(k,k*vec3(.965,1.,1.035),(1.-k.g)*.6);
 float vg=length(c*vec2(1.,.86));k*=1.-smoothstep(.42,.98,vg)*(.46+uRed*.25);k=mix(k,k*vec3(1.12,.72,.70),uRed*smoothstep(.25,.8,vg)*.7);
 float rim=smoothstep(.96,1.16,length(vec2(pp.x/uAsp*1.62,pp.y*1.86)));k=mix(k,vec3(.010,.011,.014),rim*uFp*.82);
 float bx=pp.x*.42,by=pp.y+.468-bx*bx*.22+uBr*.002;float bar=1.-smoothstep(.007,.019,abs(by));k=mix(k,vec3(.02,.022,.026)+.09*smoothstep(-.004,.012,by)*smoothstep(.016,.006,by),bar*uFp*.62);
 k+=wetA*.05;k*=uIn;k+=(h2(vU*913.7+uT)-.5)*.024;gl_FragColor=vec4(k,1.);}`,{t:v(null),b:v(null),v:v(null),m1:v(null),m2:v(null),tD:v(null),uNF:v2(),uB:v(.1),uT:v(0),uFp:v(0),uHit:v(0),uAsp:v(1.7),uExp:v(1),uFoc:v(10),uDof:v(0),uWet:v(0),uRed:v(0),uBr:v(0),uBell:v(0),uMud:v(0),uFog:v(0),uFlow:v(0),uVis:v(0),uIn:v(1),uMv:v2(),uPx:v2()})}}
function sizePost(w,h){const p=PP;p.main.setSize(w,h);p.mips.forEach((m,i)=>m.setSize(Math.max(2,w>>(i+1)),Math.max(2,h>>(i+1))));p.ups.forEach((m,i)=>m.setSize(Math.max(2,w>>(i+1)),Math.max(2,h>>(i+1))));const d=Q.lvl>1?2:3;p.vl.setSize(Math.max(2,w/d|0),Math.max(2,h/d|0));p.vb.setSize(Math.max(2,w/d|0),Math.max(2,h/d|0))}
let _pv=null;
function draw(tm){const p=PP,run=(q,to)=>{R.setRenderTarget(to);R.render(q.s,p.cam)},D=S.D,K=S.key;
  if(K.shadow.map){S.su.tS.value=K.shadow.map.texture;S.su.uSM.value=K.shadow.matrix}
  R.setRenderTarget(p.main);R.clear();R.render(SC,CAM);const au=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;S.su.tS.value=K.shadow.map.texture;S.su.uSM.value=K.shadow.matrix;
  const nf=[CAM.near,CAM.far],W=p.main.width,H_=p.main.height,dt_=p.main.depthTexture;
  const y=Math.tan(CAM.fov*PI/360),x=y*CAM.aspect,u=p.vlq.u;u.uNF.value.set(...nf);u.tD.value=dt_;u.tN.value=S.fu.tN.value;u.uIV.value.copy(CAM.matrixWorld);u.uTan.value.set(x,y);u.uCam.value.copy(CAM.position);const kc=lin('#'+new T3.Color(D.keyC).getHexString());u.uK.value.set(kc.r,kc.g,kc.b).multiplyScalar(D.keyI*(D.lamp<.9&&D.lamp>.5?1.7:1));u.uKd.value.set(...D.key).normalize();const hzc=lin('#'+new T3.Color(D.fillC).getHexString());u.uHz.value.set(hzc.r,hzc.g,hzc.b).multiplyScalar(D.lamp);[[-46,-34],[46,-34],[-46,34],[46,34]].forEach((q,i)=>u.uLp.value[i].set(FCX+q[0]*1.55,49,FCZ+q[1]*1.55));u.uT.value=tm;u.uVol.value=Q.lvl?D.vol:0;
  run(p.vlq,p.vl);const d=Q.lvl>1?2:3,bu=p.vbq.u;bu.uNF.value.set(...nf);bu.tD.value=dt_;bu.t.value=p.vl.texture;bu.d.value.set(d/W,0);run(p.vbq,p.vb);bu.t.value=p.vb.texture;bu.d.value.set(0,d/H_);run(p.vbq,p.vl);
  let src=p.main;for(let i=0;i<p.mips.length;i++){const q=p.dn.u;q.t.value=src.texture;q.px.value.set(.5/src.width*2,.5/src.height*2);q.first.value=i===0?1:0;run(p.dn,p.mips[i]);src=p.mips[i]}
  let up=p.mips[5];for(let i=4;i>=0;i--){const q=p.up.u;q.t.value=up.texture;q.b.value=p.mips[i].texture;q.px.value.set(1/up.width,1/up.height);q.k.value=1;run(p.up,p.ups[i]);up=p.ups[i]}
  const c=p.co.u;c.uNF.value.set(...nf);c.tD.value=dt_;c.t.value=p.main.texture;c.b.value=p.ups[0].texture;c.v.value=p.vl.texture;c.m1.value=p.mips[0].texture;c.m2.value=p.mips[1].texture;c.uB.value=D.bloom*.7;c.uT.value=tm%97;c.uHit.value=REDUCE?0:V.hit;c.uAsp.value=CAM.aspect;c.uExp.value=D.exp*(PP.HF===T3.HalfFloatType?1:1);c.uWet.value=D.wet;
  // motion blur from how fast the head is turning
  _v.set(0,0,-1).applyQuaternion(CAM.quaternion);if(!_pv)_pv=_v.clone();if(V.bk>=1&&!REDUCE&&Q.lvl){_v2.copy(_pv).applyMatrix4(_m.copy(CAM.matrixWorldInverse).setPosition(0,0,0));c.uMv.value.set(cl(_v2.x/(-_v2.z*x)*.5*.42,-.013,.013),cl(_v2.y/(-_v2.z*y)*.5*.42,-.011,.011))}else c.uMv.value.set(0,0);_pv.copy(_v);
  run(p.co,null);R.shadowMap.autoUpdate=au}
// ================= THE BODY: one state that sound, camera, picture and time all read from =================
// ex breath, str danger, pain, flow, vis quarterback's calm, hos hostile crowd. Every feature below feeds it or reads it
const F0=()=>({ts:1,eff:1,ex:.08,str:0,pain:0,flow:0,ch:0,vis:0,hos:0,quiet:0,grab:null,grabbed:0,gj:0,lb:null,lbk:0,lbs:1,cookT:0,bell:0,mud:0,fog:0,toe:null,rp:null,clip:null,best:null,rpCd:0,said:[],ph:'',pt:0,clk:0,help:null,rise:0,gl:null,gls:0,br:0,brT:0,brI:1});
let F=F0();const AU={n:0};
const PICK=a=>a[Math.random()*a.length|0],in3=()=>M.on&&!failed&&CV&&CV.style.display==='block'&&G&&!G.demo;
// ---------- sound ----------
const aOn=()=>typeof AC!=='undefined'&&AC&&typeof BUS!=='undefined'&&BUS&&AC.state==='running'&&AUD.sfx>0;
function auInit(A){if(AU.c===A)return;AU.c=A;AU.n=0;AU.L={};const f=AU.lp=A.createBiquadFilter();f.type='lowpass';f.frequency.value=18000;f.Q.value=.4;const cg=AU.cg=A.createGain();BUS.crowd.disconnect();BUS.crowd.connect(f);f.connect(cg);cg.connect(BUS.m);
  // the helmet takes a little top end off everything outside it. Your own body doesn't go through it
  const h=AU.hel=A.createBiquadFilter();h.type='lowpass';h.frequency.value=9000;h.connect(BUS.sfx);const b=AU.body=A.createGain();b.connect(BUS.sfx)}
// a looping recording whose volume follows the play. Starts on first use
function lpSet(k,v,out,tc=.12){let q=AU.L[k];if(!q){const L=SFXB.buf.get(k);if(!L||!L.length||v<.004)return null;const c=AC,s=c.createBufferSource(),g=c.createGain();s.buffer=L[0];s.loop=true;s.loopStart=L[0].ls||0;s.loopEnd=L[0].le||L[0].duration;g.gain.value=0;s.connect(g);let p=null;if(out==='pos'){p=c.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=1.8;p.rolloffFactor=1.1;g.connect(p);p.connect(AU.hel)}else g.connect(out);s.start(0,s.loopStart+Math.random()*2);q=AU.L[k]={s,g,p}}q.g.gain.setTargetAtTime(v,AC.currentTime,tc);return q}
// a spot in the stadium that a sound comes from: you can hear left, right and behind
function spot(x,y,z,life){const c=AC;if(AU.n>=18)return null;const p=c.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=1.7;p.rolloffFactor=1.25;p.maxDistance=60;if(p.positionX){p.positionX.value=x;p.positionY.value=y;p.positionZ.value=z}else p.setPosition(x,y,z);p.connect(AU.hel);AU.n++;setTimeout(()=>{AU.n--;try{p.disconnect()}catch(e){}},life*1000+120);return p}
const LASTK={};
function smp(k,out,v,r=1,at=0){const L=SFXB.buf.get(k);if(!L||!L.length||v<.004)return 0;let n=Math.random()*L.length|0;if(L.length>1&&n===LASTK[k])n=(n+1)%L.length;LASTK[k]=n;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=L[n];s.playbackRate.value=r*(.96+Math.random()*.08);g.gain.value=v;s.connect(g);g.connect(out);s.start(AC.currentTime+at);return L[n].duration/s.playbackRate.value}
function ears(){const l=AC.listener,p=CAM.position;_v.set(0,0,-1).applyQuaternion(CAM.quaternion);_v2.set(0,1,0).applyQuaternion(CAM.quaternion);if(l.positionX){const t=AC.currentTime,s=(a,v)=>a.setTargetAtTime(v,t,.012);s(l.positionX,p.x);s(l.positionY,p.y);s(l.positionZ,p.z);s(l.forwardX,_v.x);s(l.forwardY,_v.y);s(l.forwardZ,_v.z);s(l.upX,_v2.x);s(l.upY,_v2.y);s(l.upZ,_v2.z)}else{l.setPosition(p.x,p.y,p.z);l.setOrientation(_v.x,_v.y,_v.z,_v2.x,_v2.y,_v2.z)}}
// cleats and pads of one man
const stepK=()=>S.D.wet?'gm_stepw':'gm_step';
function stepSnd(a){if(!aOn()||AU.c!==AC)return;const p=CAM.position,d=Math.hypot(a.px-p.x,a.pz-p.z);if(d>14||a.e&&a.e.role===V.who)return;const beh=Math.cos(angD(V.yaw,Math.atan2(a.pz-p.z,a.px-p.x)))<.1&&a.e.side==='D',v=(beh?2:1)*cl(a.spd/7,.35,1.1);const o=spot(a.px,.1,a.pz,.4);if(!o)return;smp(stepK(),o,1.5*v,[1.03,.95,.86][a.kind]);if(d<8&&Math.random()<.45)smp('gm_pads',o,.16*v,1.05,.03)}
function gruntAt(a,v=.5,o={}){if(!aOn()||AU.c!==AC||!a)return;const s=spot(a.px,1.7,a.pz,.8);if(s)smp(o.k||'gm_grunt',s,v*1.7,.9+a.seed*.18,o.at||0)}
function padsAt(x,z,v){if(!aOn()||AU.c!==AC)return;const s=spot(x,1.3,z,.8);if(s)smp(v>.95?'gm_tackle':'gm_pads',s,1.25*v)}
function meGrunt(v=.4,d=.2){if(aOn()&&AU.c===AC)smp(d>.3||v>.5?'gm_hurt':'gm_effort',AU.body,v*1.6)}
// ---------- time ----------
function tick(rdt){const ph=G.phase,q=G.qb,c=G.carrier,run=ph==='run'&&c&&c.side==='O',pass=ph==='live'&&G.play&&G.play.kind==='pass'&&q&&q.hasBall;let near=9;if(ph==='live'||run){const w=run?c:q;for(const d of G.ents)if(d.side==='D'&&d.down<=0&&!d.eng)near=Math.min(near,dist(d,w))}
  const pr=ph==='live'||run?sm(5.5,1.4,near):0;F.str+=(pr-F.str)*damp(pr>F.str?5:.7,rdt);let T=1;
  // QB Vision: the calmer and better he is, the slower the field moves. Pressure takes it away
  let vs=0;if(pass&&G.t>.35){vs=cl(((Rt(q.p,'acc')+Rt(q.p,'poc'))/2-74)/22,0,1)*(1-sm(.12,.5,F.str))*(1-F.bell);T=1-.3*vs}F.vis+=(vs-F.vis)*damp(vs<F.vis?9:1.8,rdt);
  if(ph==='air'&&V.sub)T=V.sub==='rec'?.62:V.sub==='ball'?.86:1;
  if(run){const W=G.tokD;if(W&&!G.traffic){if(W.wind>0)T=.5;else if(W.dive>0)T=.62}}
  if(F.cookT>0){F.cookT-=rdt;T=Math.min(T,.42)}if(F.toe)T=.3;if(F.sp){F.ts=F.eff=REDUCE?.6:spinRate(spf());return F.eff}if(REDUCE)T=mix(1,T,.6);
  F.ts+=(T-F.ts)*damp(T<F.ts?15:6,rdt);F.eff=G.ts<1?Math.max(F.ts,.85):F.ts;return F.eff}
// ---------- what your moves do to people ----------
function onBeat(d,type,c){if(F.fo){G.forced=null;F.fo=null}const a=S.act&&S.act[d.role];if(!a)return;const s=(G.mv&&G.mv.dir)||(d.y<c.y?1:-1);if(a.cook&&a.cook.pre)a.cook.pre=0;else a.cook={k:type,t:0,s};if(type!=='broken'&&!F.sp)F.cookT=Math.max(F.cookT,.7);F.ch++;F.flow=Math.min(1,F.flow+.34);F.gl=type==='juke'||F.sp?null:{a,t:type==='broken'?.45:.75};
  const sc=({juke:3,spin:3,hurdle:4,stiff:3,broken:1}[type]||1)+(G.mv&&G.mv.q==='perfect'?1.5:0)+F.ch;if(!F.best||sc>=F.best.sc)F.best={sc,d:d.role,c:c.role,k:type,t:F.clk};
  if(F.ch>=3)c.boostT=Math.max(c.boostT||0,1);gruntAt(a,.7,{d:.26});emit(16,d.x,.05,d.y,{j:.5,v:2.6,vy:2.6,l:.6,s:.045,c:['#3c5a22','#4d6f2a','#5a4326']});
  if(aOn()){if(type==='stiff')padsAt(d.x,d.y,1.1);}
  const m=G.ents.filter(e=>e.side==='O'&&e!==c&&dist(e,c)<13).sort((x,y)=>dist(x,c)-dist(y,c))[0];if(m&&F.ch>1&&Math.random()<.6)say(m.role,PICK(['COOKED HIM!','GO GO GO!','HE FELL!','OH MY!']),1.1)}
// he bites as soon as a well timed move starts, so you watch it happen in front of you
function bite(type){const W=G.tokD,m=G.mv,c=G.carrier;if(!W||!m||m.q==='free'||!(W.wind>0||W.dive>0))return;const a=S.act[W.role];if(!a)return;
  // the spin's outcome is rolled now, at the game's own odds, so the camera knows whether to show it off
  if(type==='spin'&&!REDUCE&&!G.forced&&!F.sp&&c.ab.has('spin')){const A=Rt(c.p,'agi'),T=Rt(W.p,'tak');let p=(m.q==='perfect'?.8:.55)+(A-T)*.012+(m.elite?.08:0)+(c.zone?.12:0)+(m.q==='perfect'&&m.chain?Math.min(.1,m.chain*.04):0);p=cl(p,.03,.95);G.forced=Math.random()<p?'beat':'lose';F.fo={d:W,t:0};if(G.forced==='beat'){a.cook={k:'spin',t:0,s:m.dir||1,pre:1,sp:1};spinGo(W);return}}a.cook={k:type,t:0,s:m.dir||1,pre:1};F.cookT=.8;F.gl=type==='juke'?null:{a,t:1.25,d:type==='stiff'?0:.42}}
function cookPose(t,K,T){const f=cl(K.t/T,0,1),s=K.s,w=Math.sin(K.t*17);switch(K.k){
  case'juke':put(t,0,-.02,.28+.5*f,.12,.1,s*.75*(1-f*.4),-s*(.18+.62*f),-.35,s*.8);put(t,P_.RA,.9*w,1.05+.4*f,0,.35);put(t,P_.LA,-.9*w+.3,1.15+.4*f,0,.45);put(t,P_.RL,s>0?1.05-.9*f:-.55,.05,.9+.5*f,0);put(t,P_.LL,s>0?-.6:1.05-.9*f,.05,.9+.5*f,0);break;
  case'spin':put(t,0,0,.62+.45*f,.2,.15,-s*.5*f,s*.25*f,-.3,0);put(t,P_.RA,1.5-.3*f,-.15,.5,1.15);put(t,P_.LA,1.5-.3*f,-.15,.5,1.15);put(t,P_.RL,.9-1.3*f,.1,.6,0);put(t,P_.LL,-.4+1.1*f,.1,.9,0);break;
  case'hurdle':put(t,0,0,1.0+.35*f,.1,-.1,0,0,-.75,0);put(t,P_.RA,2.1,.3,.1,.3);put(t,P_.LA,2.1,.3,.1,.3);put(t,P_.RL,.5,.15,1.2,0);put(t,P_.LL,-.2,.15,1.1,0);break;
  case'stiff':put(t,0,0,-.18-.45*f,-.1,-.1,.35*s,0,-.75,s*.4);put(t,P_.RA,.9+.5*w*.4,1.25,0,.6);put(t,P_.LA,.7-.5*w*.4,1.35,0,.6);put(t,P_.RL,.75-.5*f,.15,.7,0);put(t,P_.LL,-.35+.9*f,.15,.8,0);break;
  case'whiff':put(t,0,0,.75,.2,.1,s*.8,s*.25,-.35,s*.9);put(t,P_.RA,1.2,s>0?.9:.2,0,.25);put(t,P_.LA,1.2,s>0?.2:.9,0,.25);put(t,P_.RL,.8,.2,.8,0);put(t,P_.LL,-.4,.2,.6,0);break;
  default:put(t,0,0,.5+.3*f,.15,.1,1.1*s*f,.25*s,-.2,0);put(t,P_.RA,1.1,.8,0,.3);put(t,P_.LA,.2,.9,0,.6);put(t,P_.RL,.7,.1,.7,0);put(t,P_.LL,-.4,.1,.8,0)}}
const cookT=k=>({stiff:.36,hurdle:.2,spin:.42,whiff:.4}[k]||.6);
// ---------- your own footwork on a move: plant hard one way to sell it, then drive off that foot the other way ----------
const MVT={juke:.46,spin:.46,hurdle:.56,stiff:.5},bmp=(f,a,b,c,d)=>sm(a,b,f)*(1-sm(c,d,f));
const mf=m=>cl(m.t/m.T,0,1),spinA=m=>m.s*2*PI*sm(.12,.88,mf(m));
function ownStart(k,s,q){F.mv={k,s:s||1,t:0,T:MVT[k]||.46,q:q&&q!=='free'?1:.62};if(k==='stiff'&&V.bs===F.mv.s)V.bs=-V.bs;if(k==='juke'||k==='spin')V.cvT=.5}
// ---------- the spin, when it lands: out of the helmet, all the way round him, and gone ----------
// key poses for a spin to the right: [phase, dy,pelvis,spine,chest,twist,roll,head pitch,head turn, L arm x4, L leg x4, R leg x4]
const SPK=[
 [0,   0,.30,.12,.06,-.10, .00,-.20, .00,  .55,.18,.35,1.35,   .78,.04,.42,.05,  -.55,.04,.95,-.6],
 [.13,-.02,.46,.22,.14,-.62, .16,-.30,-.35, 1.05,.55,.10,1.15,  .86,.16,.98,-.02, -.42,.14,1.15,-.7],
 [.26,-.03,.44,.24,.12, .55,-.20,-.25, .75, 1.55,.95,-.2,1.05,  .52,.10,1.02,.02,  .10,.62,1.45,-.7],
 [.40,-.02,.36,.18,.08, .85,-.30,-.20,1.05,  .95,1.25,-.1,1.35, .30,.08,.86,.05,   .92,.70,1.75,-.45],
 [.54, .00,.32,.14,.06, .55,-.24,-.18, .85,  .20,.95,.2,1.55,  .05,.10,.70,-.15,  1.22,.36,1.35,-.1],
 [.66,-.02,.48,.20,.10, .02,-.10,-.35, .10, -.55,.50,.35,1.45, -.48,.12,.95,-.6,   .98,.10,.42,.12],
 [.78,-.04,.66,.24,.12,-.35, .06,-.52, .00, -1.0,.28,.35,1.20, -.30,.08,1.62,-.9,  .52,.06,.98,.00],
 [.90,-.01,.62,.20,.10, .30, .04,-.50, .00,  1.0,.20,.35,1.70, 1.32,.04,1.45,.05, -.62,.05,.16,-.5],
 [1,   0,.40,.14,.08, .22, .00,-.32, .00,  .65,.16,.35,1.55,   .95,.03,.70,.10,  -.60,.04,.60,-.6]];
const SPT=.66;
function spinPose(t,f,s){let i=0;while(i<SPK.length-2&&f>SPK[i+1][0])i++;const A=SPK[Math.max(0,i-1)],b=SPK[i],c=SPK[i+1],d=SPK[Math.min(SPK.length-1,i+2)],h=c[0]-b[0],u=cl((f-b[0])/h,0,1),u2=u*u,u3=u2*u,v=k=>{const m0=(c[k]-A[k])/Math.max(.05,c[0]-A[0])*h,m1=(d[k]-b[k])/Math.max(.05,d[0]-b[0])*h;return(2*u3-3*u2+1)*b[k]+(u3-2*u2+u)*m0+(-2*u3+3*u2)*c[k]+(u3-u2)*m1};
  for(let k=0;k<8;k++)t[k]=v(k+1);t[4]*=s;t[5]*=s;t[7]*=s;const L=s>0?P_.LL:P_.RL,R_=s>0?P_.RL:P_.LL;for(let k=0;k<4;k++){t[L+k]=v(13+k);t[R_+k]=v(17+k);t[P_.LA+k]=v(9+k)}put(t,P_.RA,.05,.12,1.25,2.08)}
// how far round he is: a little wind up the wrong way, then the whip, then it settles
const spinTurn=(f,s)=>s*(-.42*bmp(f,0,.12,.14,.26)+2*PI*sm(.10,.70,f)+.16*bmp(f,.60,.70,.72,.86));
function spinGo(d){const c=G.carrier;F.sp={t:0,s:(G.mv&&G.mv.dir)||1,d:d.role,c:c.role,pin:null,ang:0,ev:{}};F.mv=null;F.gl=null;F.cookT=0}
const spf=()=>cl(F.sp.t/SPT,0,1),spinRate=f=>f<.10?mix(.6,.34,f/.10):f<.20?mix(.34,.24,(f-.10)/.10):f<.48?.24:f<.62?mix(.24,.6,(f-.48)/.14):mix(.6,1,cl((f-.62)/.2,0,1));
function spinStep(dt){const p=F.sp,c=G.carrier;if(!p)return;if(G.phase!=='run'||!c||c.role!==p.c){F.sp=null;return}p.t+=dt;const f=spf(),a=S.act[p.c],once=k=>!p.ev[k]&&(p.ev[k]=1),au=aOn()&&AU.c===AC;
  // turf sprays off the pivot foot the way he's turning
  if(f>.10&&f<.62&&a){const b=a.b[p.s>0?B.LFt:B.RFt];b.getWorldPosition(_v);const an=spinTurn(f,p.s)+a.yaw,x=_v.x,z=_v.z,n=Math.random()<.75?2:1;emit(n,x,.03,z,{j:.16,v:1.1,vx:Math.cos(an-p.s*1.2)*2.3,vz:Math.sin(an-p.s*1.2)*2.3,vy:2.1,l:.7,s:.042,c:['#3c5a22','#55762e','#4a3a22','#2c421a']});wear(x,z,.35,.12)}
  if(f>.08&&once('a')&&au){smp('gm_cut',AU.body,1.1,.9);smp('gm_effort',AU.body,.5)}if(f>.2&&once('b')&&au){smp('gm_throw',AU.body,1.6,.62);try{SND.ooh()}catch(e){}}
  if(f>.40&&F.fo&&F.fo.d.down<=0&&once('d'))beat(F.fo.d,'spin',c);
  if(f>.62&&once('c')){if(a)for(let i=0;i<3;i++)emit(12,a.root.position.x,.04,a.root.position.z,{j:.4,v:3,vx:-2.5,vy:3.2,l:.7,s:.05,c:['#3c5a22','#4d6f2a','#5a4326']});if(au)smp('gm_cut',AU.body,1.2,1.05);try{SND.cheer(1.2)}catch(e){}}
  if(p.t>=SPT+.16){F.sp=null}}
function spinCam(P,Lk,dt){const p=F.sp,a=S.act[p.c],f=spf(),s=p.s,r=a.root.position;a.b[2].updateWorldMatrix(true,false);a.b[2].getWorldPosition(_v);
  // swing out low on the open side with the tackler behind him, then plant the camera and let him blow past it
  if(p.az==null){p.az=PI;p.hx=r.x;p.hz=r.z;p.lx=_v.x;p.ly=_v.y;p.lz=_v.z}
  if(f<.56){const k=sm(0,.50,f);p.az=mix(PI*.96,PI*.27,k);const R0=mix(1.0,3.15,sm(0,.24,f))-.35*sm(.3,.55,f),y=mix(2.05,.72,sm(.04,.34,f));p.cx=r.x+Math.cos(p.az*s)*R0;p.cz=r.z+Math.sin(p.az*s)*R0;p.cy=y}else p.cy+=dt*.10;
  const k=damp(f<.56?14:11,dt);p.lx+=(_v.x-p.lx)*k;p.ly+=(_v.y-.30-p.ly)*k;p.lz+=(_v.z-p.lz)*k;{const d=S.act[p.d],w=d?.30*sm(.02,.2,f)*(1-sm(.44,.68,f)):0,o=d?d.root.position:r;P.set(p.cx,p.cy,cl(p.cz,-3.4,56.7));Lk.set(mix(p.lx,o.x,w),p.ly,mix(p.lz,o.z,w))}}
function mvOff(){const m=F.mv;if(!m)return 0;const f=mf(m);return m.k==='juke'?m.s*(-.50*bmp(f,0,.26,.40,.66)+.10*bmp(f,.55,.75,.8,1)):m.k==='spin'?-m.s*.18*bmp(f,0,.2,.3,.5):0}
function ownMove(t,m,a,sp){const f=mf(m),s=m.s,L=P_.LL,R_=P_.RL,out=s>0?L:R_,inn=s>0?R_:L,lp=(o,w,...v)=>{for(let i=0;i<v.length;i++)t[o+i]=mix(t[o+i],v[i],w)};poseRun(t,a.ph,Math.min(sp,6.5),true);put(t,P_.RA,-.1,.2,1.25,2.02);
  if(m.k==='juke'){const A=bmp(f,0,.2,.36,.52),B_=bmp(f,.38,.56,.80,1),h=sm(0,.1,f)*(1-sm(.9,1,f));lp(out,h,.3,.2,.5,0);lp(inn,h,.3,.2,.6,0);
    // fake: outside foot stabs the turf wide, knee bends over it, chest and head go with it
    lp(out,A,.98,.80,.34,.05);lp(inn,A,.10,.14,1.0,-.45);
    // cut: that leg drives through and crosses over while the other foot reaches for the new lane
    lp(out,B_,.55,-.10,1.35,-.5);lp(inn,B_,1.02,.58,.38,.05);lp(0,h,0,.22+.12*A,.16+.10*A,.08,s*(-.42*A+.45*B_),s*(.26*A-.30*B_),-.25)}
  else if(m.k==='spin'){const A=bmp(f,0,.12,.22,.36),B_=bmp(f,.2,.34,.70,.86),C=bmp(f,.70,.84,.92,1),h=sm(0,.08,f)*(1-sm(.92,1,f));lp(inn,A,.95,.18,.4,.05);lp(out,A,.1,.12,.9,-.4);
    // pivot on the planted foot, other knee whips round tight to the body
    lp(inn,B_,.42,.1,.55,.05);lp(out,B_,1.32,.34,1.55,-.2);lp(out,C,.95,.2,.4,.05);lp(inn,C,-.3,.1,.8,-.5);lp(0,h,-.02,.34,.2,.1,-s*.35*A+s*.3*B_,-s*.22*B_,-.2)}
  else if(m.k==='hurdle'){const A=bmp(f,0,.08,.14,.26),B_=bmp(f,.12,.30,.66,.84),C=bmp(f,.74,.88,.95,1);lp(R_,A,.3,.08,.85,0);lp(L,A,.75,.08,1.2,0);
    // lead leg kicks out flat over him, trail leg folds up and out behind
    lp(R_,B_,1.62,.08,.32,.75);lp(L,B_,.55,.95,2.0,-.3);lp(R_,C,.5,.08,.5,.1);lp(L,C,-.35,.12,.9,-.5);lp(0,Math.max(A,B_,C),0,.12+.35*B_,.14,.1,-.12*B_,0,-.35)}
  else{const A=bmp(f,0,.16,.70,.95);lp(inn,A,.88,.55,.42,.05);lp(out,A,-.32,.25,.55,-.45);lp(0,A,0,.2,.1,.05,-s*.5,-s*.24,-.2)}}
// ---------- grabbed from behind ----------
function grabStart(d,c){F.grabbed=1;F.grab={d,c,t:0,T:1.2,n:0,need:cl(Math.round(3.4+(Rt(d.p,'tak')-Rt(c.p,'str'))*.05),2,6),s:d.y<c.y?-1:1};d.tryCD=9;F.gj=1;V.hit=Math.max(V.hit,.22);meGrunt(.45,.24);if(aOn()&&AU.c===AC)smp('gm_tackle',AU.body,.55)}
function grabRip(){const g=F.grab;if(!g)return;const now=performance.now();if(now-(g.l||0)<90)return;g.l=now;g.n++;F.gj=1;meGrunt(.35,.14);if(aOn()&&AU.c===AC)smp('gm_pads',AU.body,.8)
  if(g.n>=g.need){F.grab=null;g.d.tryCD=0;beat(g.d,'broken',g.c);g.d.vx=g.c.vx*.4;g.d.vy=g.s*2}}
function grabStep(dt){const g=F.grab;if(!g)return;const{d,c}=g;if(G.phase!=='run'||G.carrier!==c||d.down>0){d.tryCD=Math.min(d.tryCD,.5);F.grab=null;return}g.t+=dt;c.stuffT=Math.max(c.stuffT||0,.12);const k=.32+.1*Math.sin(g.t*22);c.x-=c.vx*dt*k;c.y-=c.vy*dt*k;const h=Math.atan2(c.vy,c.vx);d.x=c.x-Math.cos(h)*1.02;d.y=cl(c.y-Math.sin(h)*1.02+g.s*.12,.3,53);d.vx=c.vx;d.vy=c.vy;d.dive=0;d.wind=0;d.tryCD=9;if(g.t>g.T){F.grab=null;d.tryCD=0;oTackle(d,c,'shoestring')}}
// ---------- the fight at the line ----------
function fight(a,e,t,dt){const g=e.eng,O=g.o===e||g.dbl===e,p=O?g.d:g.o,pa=S.act[p.role];let x=g.fx;if(!x){x=g.fx={t:0,nx:.4+Math.random()*.35,sw:.12,m:'bull',s:Math.random()<.5?-1:1,o:0,k:PICK(['swim','rip','bull','swim','rip'])};padsAt(g.cx,g.cy,.8);if(Math.random()<.5)gruntAt(pa,.4)}
  if(!O){x.t+=dt;x.sw+=dt;if(x.t>x.nx){x.nx=x.t+.55+Math.random()*.55;x.sw=0;x.s=Math.random()<.7?-x.s:x.s;x.m=PICK(a.kind>1?['bull','bull','swat','rip']:['swat','swim','rip','bull']);padsAt(g.cx,g.cy,.45+Math.random()*.35);if(Math.random()<.4)gruntAt(Math.random()<.5?a:pa,.38)}}
  const en=x.sw<.5?Math.sin(x.sw/.5*PI):0,pr=g.pass&&g.winAt?cl(g.t/g.winAt,0,1):0,win=sm(.72,1,pr),s=x.s,step=Math.sin(a.ph),hit=x.t<.28?1-x.t/.28:0,bull=x.m==='bull'?en:0,m=win>.25?x.k:x.m,E=Math.max(en,win);
  const ux=p.x-e.x,uz=p.y-e.y,l=Math.hypot(ux,uz)||1,nx=ux/l,nz_=uz/l,q=G.qb,dx=q.x-g.cx,dz=q.y-g.cy,dl=Math.hypot(dx,dz)||1;
  // they close all the way to pad on pad, sway together, and give ground toward you as the block dies
  const cave=g.pass&&G.phase==='live'?Math.min(1.15*sm(.12,1,pr)+.16*bull,Math.max(0,dl-2.1)):0,lat=(O?.13:.26)*s*en+(O?-.1:.34)*s*win;
  a.txo=nx*(.17+.05*hit)+dx/dl*cave-nz_*lat;a.tzo=nz_*(.17+.05*hit)+dz/dl*cave+nx*lat;a.yo_=(O?.42:-.55)*s*win+(O?.12:-.2)*s*en;
  const h=1.36*pa.size*.93,rx=-Math.sin(a.yaw),rz=Math.cos(a.yaw),f=.16,cx=pa.root.position.x-nx*f,cz=pa.root.position.z-nz_*f,at=(sd,y,fw)=>[cx+rx*sd+nx*fw,y,cz+rz*sd+nz_*fw];let TL=at(-.17,h,0),TR=at(.17,h,0);
  poseIdle(t,0,a.seed,true);if(O){put(t,0,-.05*bull-.06*win,.44+.2*hit-.42*bull-.34*win,.12,.05,.1*step-s*.5*win,s*.16*win,-.32,0);const k=en*(m==='bull'?0:1);if(k>.05||win>.3){const w=Math.max(k*.8,win);if(s>0)TR=at(.17+.36*w,h-.32*w,-.12*w);else TL=at(-.17-.36*w,h-.32*w,-.12*w)}}
  else{put(t,0,0,.52+.18*hit+.14*bull+.1*win,.14,.06,.1*step+s*(m==='bull'?0:.65)*E,s*.2*E,-.4,0);
    if(m==='swim'){const T=at(s*.1,mix(h,2.12*pa.size,Math.min(1,E*1.5)),.05+.3*E),o=at(-s*.3,h-.1,0);if(s>0){TR=T;TL=o}else{TL=T;TR=o}}
    else if(m==='rip'){const T=at(s*.34,mix(h,.98+.55*E,.9),.05+.34*E),o=at(-s*.2,h,0);if(s>0){TR=T;TL=o}else{TL=T;TR=o}}
    else if(m==='swat'){TL=at(-.17+s*.36*en,h-.1-.2*en,-.12*en);TR=at(.17+s*.36*en,h-.1-.2*en,-.12*en)}
    else{TL[1]=TR[1]=h+.06*bull}}
  put(t,P_.RL,(O?.5:.62)+.42*step,.24,.95+.32*Math.max(0,Math.cos(a.ph)),0);put(t,P_.LL,(O?.5:.62)-.42*step,.24,.95+.32*Math.max(0,-Math.cos(a.ph)),0);return[TL,TR]}
// ---------- voices on the field (subtitles over the man talking) ----------
function say(r,x,d=1.3){if(F.said.length>2||F.said.some(s=>s.r===r))return;F.said.push({r,x,t:0,d});const a=S.act&&S.act[r];gruntAt(a,.5,{k:a&&a.e&&a.e.side==='D'?'gm_grunt':PICK(['vx_go','vx_hey'])})}
const num=e=>e&&e.p&&e.p.num!=null?e.p.num:'';
// ---------- once per frame, after the game has moved ----------
function after(rdt){const ph=G.phase,q=G.qb,c=G.carrier,dt=rdt*F.eff*G.ts*.74;F.clk+=rdt*F.eff;F.pt+=rdt;const road=!G.userHome;
  for(const s of F.said)s.t+=rdt;F.said=F.said.filter(s=>s.t<s.d&&G.ents.length);
  if(ph!==F.ph){const was=F.ph;F.ph=ph;F.pt=0;
    if(ph==='pre'){F.ch=0;F.flow*=.5;F.best=F.clip=F.toe=F.help=F.gl=null;F.rise=0;F.grab=null;F.grabbed=0;F.sd=F.wv=0;F.rpCd--;F.pain*=.6;for(const k in S.act)S.act[k].cook=null}
    if(ph==='set'){F.quiet=0;if(G.down>=3)try{SND.crowdLevel(road?1.35:.38)}catch(e){}}
    if(ph==='run'){F.grabbed=0;F.grab=null;F.ch=0;F.rN=0;if(was==='air'&&c&&(c.y<2.7||c.y>50.6)&&!REDUCE){F.toe={t:0,s:c.y<26?-1:1}}}
    if(ph==='dead'||ph==='run'||ph==='air')F.said=[];
    if(ph==='dead'){const r=G.result||{},k=r.kind,gain=Math.round(r.x-10-G.yard),good=k==='td'||gain>=Math.max(1,(G.fd||0)-G.yard)&&!['sack','int','inc','fumlost'].includes(k);if(road&&G.down>=3&&good||road&&k==='td'){F.quiet=1;setTimeout(()=>{try{SND.crowdLevel(.22)}catch(e){}},350)}
      const hurt=k==='sack'||G.tk&&G.tk.type==='bighit'&&k!=='td';if(k==='sack'){const D=G.tackler&&G.tackler.side==='D'?G.tackler:G.ents.filter(d=>d.side==='D').sort((x,y)=>dist(x,q)-dist(y,q))[0];if(D)setTimeout(()=>{if(G&&G.phase==='dead')say(D.role,PICK(['ALL DAY!','NIGHT NIGHT!','STAY DOWN!','TOO SLOW!']),1.4)},260)}
      if(hurt){F.bell=k==='sack'?Math.max(F.bell,Math.random()<.45?1:.45):1;F.pain=1;F.mud=Math.min(1,F.mud+.5);G.deadT=Math.max(G.deadT,2.7);const m=k==='sack'?q:c;F.help={m,t:0,o:G.ents.filter(e=>e.side==='O'&&e!==m&&e.down<=0).sort((x,y)=>dist(x,m)-dist(y,m)).slice(0,2)};meGrunt(.6,.34)}
      else if(k==='inc'&&S.lastB&&S.lastB.rec){const d=G.ents.filter(e=>e.side==='D').sort((x,y)=>dist(x,S.lastB.rec)-dist(y,S.lastB.rec))[0];if(d&&dist(d,S.lastB.rec)<3)say(d.role,PICK(['NOT TODAY!','GET THAT OUT!','LOCKED UP!']),1.3)}
      else if(c&&c.side==='O'&&k==='tackle'){F.pain=Math.max(F.pain,.4);F.mud=Math.min(1,F.mud+.16);meGrunt(.42,.26)}}}
  // the line talks before the snap, receivers call for it when they come open
  if(ph==='set'&&F.pt>.7&&!F.sd&&G.ents.length){F.sd=1;const bl=['blitz','c0'].includes(G.dcall),lb=G.R.LB2;if(bl&&Math.random()<.8)say('C',PICK([`WATCH ${num(lb)}!`,`${num(lb)} IS COMING!`,'BLITZ! BLITZ!']),1.9);else if(Math.random()<.55)say('C',`${num(lb)} IS THE MIKE!`,1.6);else if(Math.random()<.5)say(PICK(['DE1','DE2','DT1','LB1']),PICK(road?['CAN YOU HEAR ME?','OUR HOUSE!','GOOD LUCK, QB!']:['COMING FOR YOU!','I SEE YOU, QB!','RUN IT HERE!']),1.5)}
  if(ph==='live'&&!F.wv&&q&&q.hasBall&&G.t>.9){const w=RCV.map(k=>G.R[k]).find(e=>e&&e.wps&&e.open);if(w&&Math.random()<rdt*2.5){F.wv=1;say(w.role,PICK(['HEY! HEY!','I\u2019M OPEN!','OVER HERE!']),1.1)}}
  if(F.toe){F.toe.t+=rdt;if(ph!=='run'&&F.toe.t>.3||F.toe.t>1.05){F.toe=null}else if(c&&Math.random()<rdt*40)emit(2,c.x-.2,.03,c.y+F.toe.s*.12,{j:.25,v:.9,vy:1.1,l:.5,s:.05,c:['#f4f4ee','#dfe3da','#4d6f2a']})}
  if(F.mv){F.mv.t+=dt;if(F.mv.t>=F.mv.T||ph!=='run')F.mv=null}if(V.cvT>0)V.cvT-=dt;
  // two linemen jog over and pull you up
  if(F.help&&ph==='dead'){const h=F.help;h.t+=rdt;h.o.forEach((o,i)=>{o.help=h.m;if(h.t>.3){const tx=h.m.x+1.12,ty=cl(h.m.y+(i?.62:-.5),.6,52.6);if(Math.hypot(tx-o.x,ty-o.y)>.12)moveTo(o,tx,ty,Math.min(7,Math.hypot(tx-o.x,ty-o.y)*4+1),dt);else o.vx=o.vy=0}});F.rise=sm(1.55,2.35,h.t)}
  for(const e of G.ents)if(e.help&&!(F.help&&ph==='dead'))e.help=null;
  if(F.fo&&((F.fo.t+=dt)>.75||ph!=='run')){G.forced=null;F.fo=null}spinStep(dt);
  grabStep(dt);F.gj=Math.max(0,F.gj-rdt*4);
  // pace of everything inside you
  const run=ph==='run'&&c&&c.side==='O',sp=run?Math.hypot(c.vx,c.vy):0,Ex=run?.16:F.lbk>.2?.1:-.04;F.ex=cl(F.ex+Ex*rdt+(ph==='live'&&q&&Math.hypot(q.vx||0,q.vy||0)>3?.05*rdt:0),.08,1);F.pain=Math.max(0,F.pain-rdt*.09);F.bell=Math.max(0,F.bell-rdt/6.5);if(ph==='set'||ph==='pre')F.mud=Math.max(0,F.mud-rdt*.06);if(!run)F.flow=Math.max(0,F.flow-rdt*.35);else F.flow=Math.max(0,F.flow-rdt*.035);
  if(ph==='tackle')F.flow=Math.max(0,F.flow-rdt*2);const ho=road&&G.down>=3&&G.ents.length&&['pre','set','live'].includes(ph)?1:0;F.hos+=((ho&&!F.quiet?1:0)-F.hos)*damp(1.6,rdt);
  if(!run&&!(ph==='live')&&F.lb!=null)F.lb=null;if(F.lb!=null&&F.lbk<.05){const w=run?c:q;let b=null,bd=99;for(const d of G.ents)if(d.side==='D'&&d.down<=0&&d.x<w.x+.5){const z=dist(d,w);if(z<bd){bd=z;b=d}}F.lbs=b?(b.y<w.y?-1:1):V.yaw>0?-1:1}
  F.lbk+=((F.lb!=null?1:0)-F.lbk)*damp(F.lb!=null?11:13,rdt);if(F.lbk<.002)F.lbk=0;
  // cut the replay out of the run, then show it once the play is over
  if(F.best&&!F.clip&&RC.n&&F.clk-F.best.t>.95)F.clip=rcCut(F.best);
  if(ph==='dead'&&F.best&&!F.rp&&F.rpCd<=0&&!REDUCE&&!M.noReplay){const r=G.result||{},td=r.kind==='td',gain=r.x-10-G.yard,ok=F.best.sc>=4&&(td||gain>=9||F.best.sc>=6)&&!F.help;if(ok&&F.pt>(td?1.9:.55)&&(r.kind==='td'||r.kind==='tackle'||r.kind==='oob')){const k=F.clip||rcCut(F.best);if(k&&k.fr.length>12){F.rp={k,b:F.best,t:0,T:k.t1-k.t0};F.rpCd=3;V.mode='';F.lk=null}F.best=null}}}
// ---------- Cooked Cam: the last few seconds of every bone on the field, replayed from the helmet of the man you beat ----------
const RC={N:200,W:22*78,b:null,t:null,i:0,n:0,k:[]};
function rcPush(){if(!RC.b){RC.b=new Float32Array(RC.N*RC.W);RC.t=new Float32Array(RC.N)}if(RC.n&&F.clk-RC.t[(RC.i+RC.N-1)%RC.N]<.022)return;RC.k=G.ents.map(e=>e.role);let o=RC.i*RC.W;for(const r of RC.k){const a=S.act[r],p=a.root.position,q=a.root.quaternion,h=a.b[0].position;RC.b.set([p.x,p.y,p.z,q.x,q.y,q.z,q.w,h.x,h.y,h.z],o);let j=o+10;for(const b of a.b){const u=b.quaternion;RC.b[j++]=u.x;RC.b[j++]=u.y;RC.b[j++]=u.z;RC.b[j++]=u.w}o+=78}RC.t[RC.i]=F.clk;RC.i=(RC.i+1)%RC.N;RC.n=Math.min(RC.N,RC.n+1)}
function rcCut(B_){const fr=[];for(let k=0;k<RC.n;k++){const i=(RC.i-RC.n+k+RC.N*2)%RC.N,t=RC.t[i];if(t>=B_.t-1.0&&t<=B_.t+.95)fr.push({t,d:RC.b.slice(i*RC.W,(i+1)*RC.W)})}return fr.length?{fr,k:RC.k.slice(),t0:fr[0].t,t1:fr[fr.length-1].t}:null}
function rpApply(dt){const P=F.rp,k=P.k,b=P.b,now=k.t0+P.t,nr=Math.abs(now-b.t);P.t+=dt*mix(.3,1,sm(.12,.7,nr));if(P.t>=P.T){F.rp=null;V.mode='';return}const tt=k.t0+P.t;let i=0;while(i<k.fr.length-2&&k.fr[i+1].t<tt)i++;const A=k.fr[i],C=k.fr[i+1],f=cl((tt-A.t)/Math.max(.001,C.t-A.t),0,1);
  k.k.forEach((r,n)=>{const a=S.act[r];if(!a)return;let o=n*78;const L=j=>mix(A.d[o+j],C.d[o+j],f),Qd=(q,j)=>{_q.set(A.d[o+j],A.d[o+j+1],A.d[o+j+2],A.d[o+j+3]);_q2.set(C.d[o+j],C.d[o+j+1],C.d[o+j+2],C.d[o+j+3]);q.copy(_q).slerp(_q2,f)};a.root.visible=true;a.root.position.set(L(0),L(1),L(2));Qd(a.root.quaternion,3);a.b[0].position.set(L(7),L(8),L(9));a.b.forEach((q,m)=>Qd(q.quaternion,10+m*4));a.cut=a.snapPose=true})}
function rpCam(P,Lk,dt){const R_=F.rp,a=S.act[R_.b.d],c=S.act[R_.b.c];a.b[4].updateWorldMatrix(true,false);a.b[4].getWorldPosition(P);c.b[2].updateWorldMatrix(true,false);c.b[2].getWorldPosition(_v);if(!F.lk){F.lk=_v.clone();F.lp=P.clone()}F.lk.lerp(_v,damp(13,dt));F.lp.lerp(P,damp(16,dt));P.copy(F.lp);P.y=Math.max(.24,P.y+.14);Lk.copy(F.lk);if(Lk.distanceTo(P)<.4)Lk.x+=.4}
// ---------- picture and sound of all of it ----------
function feel(dt,tm){const ph=G.phase,fp=V.mode==='fp'&&G.ents.length>0,c=PP.co.u,E=Math.max(F.ex,F.str*.55,F.pain*.8,F.hos*.3),in_=S.intro&&S.intro.t<0;
  // breathing: a real in and out cycle that speeds up with effort, timed for the ears, the visor fog and the shoulders at once
  F.brT+=dt;const hard=E>.34;if(F.brT>=(F.brD||.5)){F.brT=0;F.brI^=1;const T=hard?.45:1.1;F.brL=T;F.brD=T*.94+(F.brI?0:mix(.9,.0,sm(.1,.6,E)))}
  const bf=cl(F.brT/Math.max(.05,F.brL||.5),0,1);F.br=F.brI?-Math.cos(bf*PI):Math.cos(bf*PI);const cold=S.D.wet?1:S.D.lamp>.5?.8:.35;F.fog+=((F.brI?0:cold*mix(.25,1,E)*Math.sin(bf*PI))-F.fog)*damp(6,dt);
  c.uBr.value=F.br;c.uRed.value=F.str*.5+F.pain*.3;c.uBell.value=REDUCE?F.bell*.3:F.bell;c.uMud.value=F.mud;c.uFog.value=F.fog;c.uFlow.value+=((ph==='run'?F.flow:0)-c.uFlow.value)*damp(4,dt);c.uVis.value=F.vis;c.uIn.value=in_?sm(-6.4,-5.6,S.intro.t):1;
  let fo=14,df=0;if(ph==='air'&&G.ball&&G.ball.rec){if(V.sub==='rec'){fo=Math.max(.8,_v.copy(S.ballP).sub(CAM.position).length());df=.75}else{fo=Math.hypot(G.ball.rec.x-CAM.position.x,G.ball.rec.y-CAM.position.z);df=V.sub==='ball'?.55:.7*sm(.2,.7,G.ball.t/G.ball.T)}}else if(V.mode==='spin'){fo=F.sp?Math.hypot(F.sp.lx-CAM.position.x,F.sp.lz-CAM.position.z):3;df=.8}else if(V.mode==='td'){fo=4.1;df=.8}else if(V.mode==='cook'){fo=Math.max(1.5,F.lk?F.lk.distanceTo(CAM.position):5);df=.9}else if(S.intro&&S.intro.t>3.3){fo=13;df=.6}else if(F.toe){fo=2;df=.8}else if(ph==='set'||ph==='live'){fo=mix(12,22,F.vis);df=.22+.3*F.vis}else if(ph==='run'){const W=G.tokD;fo=W&&(W.wind>0||W.dive>0)?Math.max(2,dist(W,G.carrier)):14;df=W?.6*(1-F.ts):0}else if(V.fall>.5){fo=3;df=.5}
  if(REDUCE)df*=.4;c.uFoc.value+=(fo-c.uFoc.value)*damp(9,dt);c.uDof.value+=(df-c.uDof.value)*damp(6,dt);if(!Q.lvl)c.uDof.value=0;
  try{const A=typeof AC!=='undefined'&&AC;if(!A||!BUS||A.state!=='running')return;auInit(A);const t=A.currentTime,ck=V.mode==='cook';ears();
    let lp=18000;if(fp)lp=mix(mix(3000,1400,F.str),420,Math.max(F.flow*.8*(ph==='run'),F.vis*.45,(1-F.ts)*.9,F.bell*.9));if(F.hos>.3&&fp)lp=mix(lp,9000,F.hos*.8);if(ck)lp=500;if(V.mode==='spin')lp=mix(700,9000,F.sp?sm(.5,.8,spf()):1);if(S.intro)lp=in_?mix(260,1100,sm(-6.5,-2.3,S.intro.t))*(S.intro.t>-1.9?14:1):18000;AU.lp.frequency.setTargetAtTime(lp,t,.1);
    AU.cg.gain.setTargetAtTime(fp?(1-.55*F.flow*(ph==='run')-.3*F.vis)*(1+.55*F.hos)*(1-.5*F.bell):1,t,.15);AU.hel.frequency.setTargetAtTime(mix(9000,1300,F.bell*.9),t,.1);lpSet('lp_rain',S.D.wet&&G.ents.length?(fp?.55:.8):0,BUS.sfx,.4);
    const s=S.act[V.who],sp=s?s.spd:0,run=fp&&ph==='run'&&G.carrier;lpSet('lp_cloth',run?.30*sm(2,8,sp):0,AU.body);
    // your own cleats, on the exact frame each foot lands
    const k=s?Math.floor(s.ph/PI):0;if(run&&k!==AU.sk&&sp>1.5&&!F.mv)smp(stepK(),AU.body,.85*cl(sp/7,.5,1.1),.95);AU.sk=k;
    if(run&&F.mv){const f=mf(F.mv),n=F.mv.k==='juke'?(f>.58?2:f>.18?1:0):F.mv.k==='spin'?(f>.8?2:f>.12?1:0):F.mv.k==='hurdle'?(f>.9?2:f>.06?1:0):f>.14?1:0;if(F.mv.sn!==n&&n){smp(F.mv.k==='hurdle'&&n>1?'gm_ground':'gm_cut',AU.body,n>1?.8:1);if(n===1)smp('gm_effort',AU.body,.35)}F.mv.sn=n}
    // the nearest man chasing you: a grunt when he's right on you. His footsteps come from stepSnd
    let cb=null,cd=7.5;if(run)for(const d of G.ents)if(d.side==='D'&&d.down<=0&&!d.eng){const z=dist(d,G.carrier);if(z<cd){cd=z;cb=d}}
    if(cb&&cd<2.4){AU.ct=(AU.ct||0)-dt;if(AU.ct<=0){gruntAt(S.act[cb.role],.45);AU.ct=.8+Math.random()*.7}}
    // heartbeat: only when it really matters
    const hv=Math.max(sm(.45,1,F.str),F.flow*.9*(ph==='run'),F.pain*.6,ck?.8:0,(1-F.ts)*(ph==='run')*.9);if((fp||ck)&&hv>.3){AU.hb=(AU.hb||0)-dt;if(AU.hb<=0){AU.hb=mix(.8,.44,Math.max(F.str,F.pain*.6,F.ex*.8));smp('gm_heart',AU.body,.75*hv)}}
  }catch(e){AU.err=e}}
M.audioOff=()=>{try{if(AU.lp)AU.lp.frequency.value=18000;for(const k in AU.L||{})AU.L[k].g.gain.value=0;if(AU.cg)AU.cg.gain.value=1}catch(e){}};
M.look=(on,id)=>{if(!G)return;if(on!=null&&on!==false)F.lb=on;else if(id==null||F.lb===id)F.lb=null};
// swipes: up hurdle, down spin, sideways juke, sideways into a man grabbing at you is a stiff arm. A tap picks the right one
function swipe(dx,dy){const c=G.carrier,W=G.tokD;if(!c)return;if(F.grab)return grabRip();let m,d;if(Math.abs(dy)>Math.abs(dx)*1.15)m=dy<0?'hurdle':'spin';else{d=dx>0?1:-1;m=W&&(W.wind>0||W.dive>0)&&(W.tt==='arm'||Math.abs(W.y-c.y)>Math.abs(W.x-c.x))&&Math.sign(W.y-c.y)===d?'stiff':'juke'}if(c.ab&&!c.ab.has(m))m='juke';tryMove(m,d)}
const ARW={hurdle:'\u2191',spin:'\u2193',juke:'\u2190 \u2192'};
// ---------- the tunnel ----------
const TZ=FCZ-9,TW=2.5,TH=3.05,TX=-7.95;
function buildTunnel(grp){const T=G.userT,c=scn('concrete'),t=new T3.Group(),mk=(col,o={})=>new T3.MeshStandardMaterial(Object.assign({color:new T3.Color(col).convertSRGBToLinear(),roughness:.85,side:T3.DoubleSide,envMapIntensity:.12},o)),wall=mk('#3b3e46'),L=30,box=(w,h,d,x,y,z,m)=>{const o=new T3.Mesh(new T3.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.receiveShadow=true;t.add(o);return o};
  box(L,.2,TW*2+.4,TX-L/2,TH+.1,TZ,wall);box(L,TH,.2,TX-L/2,TH/2,TZ-TW-.1,wall);box(L,TH,.2,TX-L/2,TH/2,TZ+TW+.1,wall);box(.2,TH,TW*2+.4,TX-L,TH/2,TZ,wall);box(L,.05,TW*2,TX-L/2,.0,TZ,mk('#23252a',{roughness:.35}));
  const stripe=mk(T.c1,{emissive:new T3.Color(T.c1).convertSRGBToLinear(),emissiveIntensity:.25});for(const s of[-1,1])box(L,.42,.03,TX-L/2,1.25,TZ+s*(TW-.02),stripe);
  const lamp=new T3.MeshBasicMaterial();lamp.color.setRGB(5,5.2,5.6);for(let i=0;i<7;i++)box(1.5,.05,.16,TX-2.6-i*4.1,TH-.03,TZ,lamp);
  const fr=mk(T.c1,{roughness:.4});box(.35,.4,TW*2+1,TX+.1,TH+.2,TZ,fr);for(const s of[-1,1])box(.35,TH+.4,.4,TX+.1,(TH+.4)/2,TZ+s*(TW+.3),fr);
  const nmT=tex(canv(1024,96,(g,W,H)=>{g.fillStyle=T.c1;g.fillRect(0,0,W,H);g.fillStyle=T.c2;g.font=`800 78px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(T.name).toUpperCase(),W/2,H/2+4)})),sg=new T3.Mesh(new T3.PlaneGeometry(TW*2,.46),new T3.MeshBasicMaterial({map:nmT}));sg.position.set(TX+.3,TH+.2,TZ);sg.rotation.y=PI/2;t.add(sg);grp.add(t);S.tun=t;
  // open a real hole for it in the stand
  const P=(x,y,z,k)=>new T3.Plane(new T3.Vector3(x,y,z),k),pl=[P(1,0,0,7.9),P(0,1,0,-TH),P(0,0,1,-(TZ+TW)),P(0,0,-1,TZ-TW)];R.localClippingEnabled=true;return pl}
function tunStep(dt){const I=S.intro,t=I.t;for(const s of F.said)s.t+=dt;F.said=F.said.filter(s=>s.t<s.d);if(!I.w){I.w=1;let i=0;for(const e of G.ents){if(e.side==='D'){e.inStands=true;continue}const k=i++,me=e===G.qb;e.tx=me?-27:-28.6+Math.floor(k/2)*2.05+(k%2)*.5;e.tz=me?0:(k%2?1:-1)*(1.15+.35*((k*7)%3)/2);e.x=e.tx;e.y=TZ+e.tz;const a=S.act[e.role];a.px=e.x;a.pz=e.y;a.cut=a.snapPose=true;a.yaw=0}try{SND.crowdLevel(1.1)}catch(_){}}
  const go=t>-4.7,sp=go?mix(1.2,7.6,sm(-4.7,-3.3,t)):.0;for(const e of G.ents){if(e.side==='D')continue;const me=e===G.qb,out=e.x>-6,lead=me?0:.35*Math.sin(t*1.7+e.homeY);e.vx=sp+lead*(go?1:0);e.vy=out&&!me?Math.sign(e.tz)*Math.min(3.4,(e.x+6)*.5):0;e.x+=e.vx*dt;e.y+=e.vy*dt;e.dist=(e.dist||0)+sp*dt;const hop=!me&&(!go||out);e.tkPose=hop&&Math.sin(t*5+e.homeY)>.1&&!go?['celebrate',0]:null;e.z=!go&&!me?Math.max(0,Math.sin(t*6.5+e.homeY*2))*4:0}
  for(let i=0;i<3;i++)if(Math.random()<dt*26)emit(1,TX+Math.random()*3-1.2,.2+Math.random()*1.6,TZ+(Math.random()-.5)*5,{j:.4,v:.8,vx:1.2,vy:.7,g:-.12,l:2.2,s:1.25,a:.13,c:['#cfd6e2','#e6eaf2']});
  if(t>-2.1&&!I.f){I.f=1;try{SND.cheer(2);SND.crowdLevel(1.3);SND.boom()}catch(_){}for(const s of[-1,1])emit(46,TX+1.6,.3,TZ+s*3.6,{j:.3,v:1.6,vy:13,l:1,s:.09,g:10,c:['#ffd27a','#ff9a3a','#ffffff',G.userT.c1]})}
  if(!go&&!I.y&&t>-6){I.y=1;say('WR1','LET\u2019S GO!',1.5);setTimeout(()=>S.intro&&S.intro.t<0&&say('LT','OUR TIME!',1.4),650)}
  if(!I.h&&t>-6.3&&aOn()&&AU.c===AC&&S.act.TE){I.h=1;const o=spot(S.act.TE.px,1.7,S.act.TE.pz,4.2);if(o)smp('vx_hype',o,1.7)}}
// ================= PARTICLES, ROUTES, BALL =================
function buildFx(){const N=700,g=new T3.BufferGeometry();S.fp=new Float32Array(N*3);S.fc=new Float32Array(N*4);S.fs=new Float32Array(N);g.setAttribute('position',new T3.BufferAttribute(S.fp,3));g.setAttribute('aC',new T3.BufferAttribute(S.fc,4));g.setAttribute('aS',new T3.BufferAttribute(S.fs,1));
  const m=new T3.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uH:{value:400}},vertexShader:'attribute vec4 aC;attribute float aS;uniform float uH;varying vec4 vC;void main(){vC=aC;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(90.,aS*uH*projectionMatrix[1][1]/max(.3,-m.z));}',fragmentShader:'varying vec4 vC;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.18,d)*vC.a;if(a<.02)discard;gl_FragColor=vec4(vC.rgb,a);\n#include <encodings_fragment>\n}'});
  S.fx=new T3.Points(g,m);S.fx.frustumCulled=false;SC.add(S.fx);S.own=[];S.N=N;
  S.route=new T3.Group();SC.add(S.route);S.arc=new T3.Line(new T3.BufferGeometry().setAttribute('position',new T3.BufferAttribute(new Float32Array(41*3),3)),new T3.LineBasicMaterial({color:0xffd84a,transparent:true,opacity:.95,depthTest:false}));S.arc.frustumCulled=false;S.arc.renderOrder=5;SC.add(S.arc);
  S.ret=new T3.Mesh(new T3.RingGeometry(.62,.8,40).rotateX(-PI/2),new T3.MeshBasicMaterial({color:0xffd84a,transparent:true,opacity:.95,depthTest:false,toneMapped:false}));S.ret.renderOrder=5;SC.add(S.ret);
  // soft contact shadows under every player
  const bt=tex(canv(64,64,c=>{const q=c.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'rgba(0,0,0,.62)');q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(0,0,64,64)}));S.blob=new T3.InstancedMesh(new T3.PlaneGeometry(1.25,1.25).rotateX(-PI/2),new T3.MeshBasicMaterial({map:bt,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),23);S.blob.frustumCulled=false;SC.add(S.blob)}
const colC=new Map(),lin=c=>{let v=colC.get(c);if(!v){v=new T3.Color(c).convertSRGBToLinear();colC.set(c,v)}return v};
function emit(n,x,y,z,o){for(let i=0;i<n;i++)S.own.push({x:x+(Math.random()-.5)*(o.j||.3),y:y+Math.random()*(o.jy||.1),z:z+(Math.random()-.5)*(o.j||.3),vx:(Math.random()-.5)*o.v+(o.vx||0),vy:Math.random()*o.vy,vz:(Math.random()-.5)*o.v+(o.vz||0),l:o.l*(.6+Math.random()*.6),L:o.l,s:o.s*(.6+Math.random()*.8),c:pick(o.c),g:o.g??9,a:o.a??1})}
function particles(dt){let n=0;const put_=(x,y,z,c,a,s)=>{if(n>=S.N)return;S.fp[n*3]=x;S.fp[n*3+1]=y;S.fp[n*3+2]=z;const k=lin(c);S.fc[n*4]=k.r;S.fc[n*4+1]=k.g;S.fc[n*4+2]=k.b;S.fc[n*4+3]=a;S.fs[n]=s;n++};
  for(const p of S.own){p.l-=dt;p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<.02){p.y=.02;p.vy*=-.25;p.vx*=.6;p.vz*=.6}put_(p.x,p.y,p.z,p.c,cl(p.l/p.L*2,0,1)*p.a,p.s)}S.own=S.own.filter(p=>p.l>0);if(S.own.length>520)S.own.splice(0,S.own.length-520);
  for(const p of G.parts)if(!F.rp)put_(p.x,p.z*.07+.04,p.y,p.col,cl(p.life*2.4,0,.9),.035+.022*p.s);
  const g=S.fx.geometry;g.setDrawRange(0,n);for(const k of['position','aC','aS'])g.attributes[k].needsUpdate=true}
function routes(){const on=G.phase==='set'&&G.play&&G.play.kind==='pass',key=on?G.play.name+'|'+G.los+'|'+RCV.map(k=>G.R[k].wps?G.R[k].wps.map(w=>w.x.toFixed(1)+w.y.toFixed(1)).join():'').join(';'):'';if(key===S.rk)return;S.rk=key;for(const o of S.route.children.slice()){S.route.remove(o);o.geometry.dispose();o.material.dispose()}if(!on)return;
  RCV.forEach((k,i)=>{const e=G.R[k];if(!e.wps)return;const pts=[[e.x+.5,e.y],...e.wps.map(w=>[w.x,w.y])];if(!STOPR.has(e.route)&&pts.length>1){const a=pts.at(-2),b=pts.at(-1),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;pts.push([Math.min(119,b[0]+(b[0]-a[0])/l*5),cl(b[1]+(b[1]-a[1])/l*5,.5,52.8)])}
    const pos=[],ix=[],w=.16;for(let j=0;j<pts.length;j++){const a=pts[Math.max(0,j-1)],b=pts[Math.min(pts.length-1,j+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l*w,nz=(b[0]-a[0])/l*w;pos.push(pts[j][0]+nx,.03,pts[j][1]+nz,pts[j][0]-nx,.03,pts[j][1]-nz);if(j)ix.push(j*2-2,j*2-1,j*2,j*2,j*2-1,j*2+1)}
    const a=pts.at(-2),b=pts.at(-1),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,ux=(b[0]-a[0])/l,uz=(b[1]-a[1])/l,n=pos.length/3;if(STOPR.has(e.route))pos.push(b[0]-uz*.8,.03,b[1]+ux*.8,b[0]+uz*.8,.03,b[1]-ux*.8,b[0]-uz*.8+ux*.3,.03,b[1]+ux*.8+uz*.3,b[0]+uz*.8+ux*.3,.03,b[1]-ux*.8+uz*.3),ix.push(n,n+1,n+2,n+2,n+1,n+3);else pos.push(b[0]+ux*1.3,.03,b[1]+uz*1.3,b[0]-uz*.62,.03,b[1]+ux*.62,b[0]+uz*.62,.03,b[1]-ux*.62),ix.push(n,n+1,n+2);
    const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(pos,3));g.setIndex(ix);S.route.add(new T3.Mesh(g,new T3.MeshBasicMaterial({color:new T3.Color(COLR[i]).convertSRGBToLinear(),transparent:true,opacity:.85,side:T3.DoubleSide,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4})))})}
function ballStep(dt,tm){const b=S.ball,ph=G.phase,q=G.qb,P=S.ballP;b.visible=true;let spin=0;_v2.set(1,0,0);
  if(!G.ents.length){b.visible=false;return}
  if(ph==='pre'||ph==='set'){P.set(G.los-.28,.12,FCZ);_v2.set(1,0,0);S.loose=null;S.hold=null}
  else if(ph==='live'&&G.t<.26){const k=cl(G.t/.24,0,1);P.set(mix(G.los-.3,q.x+.45,k),mix(.35,1.62,k)+Math.sin(k*PI)*.25,q.y);spin=20;_v2.set(-1,.3,0)}
  else if(F.rp){const a=S.act[F.rp.b.c];a.b[B.RF].updateWorldMatrix(true,true);a.b[B.RF].getWorldPosition(P);a.b[B.RH].getWorldPosition(_v);_v2.copy(_v).sub(P);P.lerp(_v,.55);_v3.set(.075,0,-.03).applyQuaternion(a.root.quaternion);P.add(_v3)}
  else if(ph==='air'&&G.ball){const B_=G.ball,f=cl(B_.t/B_.T,0,1);S.lastB=B_;const h=f=>mix(2.0,1.55,f)+4*B_.peak*f*(1-f)*.85;P.set(B_.x,h(f),B_.y);if(V.sub==='rec'){const k=sm(.2,.0,ballCT(B_)-B_.t);if(k>0){_v.set(0,-.05,-.52).applyMatrix4(CAM.matrixWorld);P.lerp(_v,k)}}const dh=(h(Math.min(1,f+.02))-h(f))/.02,dx=B_.x1-B_.x0,dz=B_.y1-B_.y0;_v2.set(dx,dh,dz);spin=34;S.loose={vx:dx/B_.T*.25,vz:dz/B_.T*.25,vy:-1};S.hold=null}
  else{let e=G.carrier||(q&&q.hasBall?q:null);const r=G.result;if(ph==='dead'&&r&&(r.kind==='int')){if(!S.hold)S.hold=nearest(G.ents.filter(d=>d.side==='D'),{x:P.x,y:P.z});e=S.hold}else if((ph==='dead'||ph==='wait')&&r&&r.kind==='inc')e=null;else if(r&&r.kind==='sack')e=q;
    if(G.celeb&&(G.celeb.spiked))e=null;
    if(e){const a=S.act[e.role];a.b[B.RF].updateWorldMatrix(true,true);a.b[B.RF].getWorldPosition(P);a.b[B.RH].getWorldPosition(_v);_v2.copy(_v).sub(P);P.lerp(_v,.55);_v3.set(.075,0,-.03).applyQuaternion(a.root.quaternion);P.add(_v3);S.loose={vx:0,vy:2,vz:0};if(V.mode==='fp'&&e.role===V.who)b.visible=false}
    else{const l=S.loose||(S.loose={vx:1,vy:1,vz:0});l.vy-=11*dt;P.x+=l.vx*dt;P.y+=l.vy*dt;P.z+=l.vz*dt;if(P.y<.1){P.y=.1;l.vy=Math.abs(l.vy)*.48;l.vx=l.vx*.7+(Math.random()-.5)*l.vy;l.vz=l.vz*.7+(Math.random()-.5)*l.vy}_v2.set(Math.cos(P.x*3),Math.sin(P.x*2)*.4*(P.y>.14?1:0),Math.sin(P.x*3))}}
  if(V.mode==='fp'&&ph==='live'&&G.t>=.24&&q.hasBall)b.visible=false;
  _v2.normalize();_q.setFromUnitVectors(_v.set(0,1,0),_v2);S.sp=(S.sp||0)+spin*dt;_q2.setFromAxisAngle(_v.set(0,1,0),S.sp);b.quaternion.copy(_q).multiply(_q2);b.position.copy(P)}
function aimFx(){const on=G.aim&&G.aimP&&G.qb.hasBall&&V.mode==='fp';S.arc.visible=S.ret.visible=!!on;if(!on)return;const q=G.qb,t=G.aimP,d=Math.hypot(t.x-q.x,t.y-q.y),pk=cl(d*.11,1.2,6)*(lobOn()?1.8:.75),p=S.arc.geometry.attributes.position,rec=aimRec(t),i=rec.r&&rec.d<6?RCV.indexOf(rec.r.role):-1,c=i>=0?COLR[i]:lobOn()?'#7fd0ff':'#ffd84a';for(let k=0;k<=40;k++){const f=k/40;p.setXYZ(k,mix(q.x+.6,t.x,f),mix(1.75,.05,f)+4*pk*f*(1-f)*.85,mix(q.y+.2,t.y,f))}p.needsUpdate=true;S.arc.material.color.copy(lin(c));S.ret.material.color.copy(lin(c));S.ret.position.set(t.x,.04,t.y);const s=cl(d*.055,1,2.4)+Math.sin(G.anim*8)*.06;S.ret.scale.set(s,1,s)}

// ================= SETUP / FRAME =================
let CV=null,built=null;
function init(){T3=window.THREE;for(const k of['_v','_v2','_v3','_x','_y','_z'])0;_v=new T3.Vector3();_v2=new T3.Vector3();_v3=new T3.Vector3();_x=new T3.Vector3();_y=new T3.Vector3();_z=new T3.Vector3();_q=new T3.Quaternion();_q2=new T3.Quaternion();_m=new T3.Matrix4();_e=new T3.Euler();S.lk=new T3.Vector3();S.ballP=new T3.Vector3();S.uRim={value:new T3.Vector3()};S.uWet={value:0};S.cu={uT:{value:0},uCheer:{value:0}};
  CV=document.createElement('canvas');CV.id='m3d';HC=document.createElement('canvas');HC.id='m3h';const st=$('#cv');st.after(CV);CV.after(HC);hx=HC.getContext('2d');
  R=new T3.WebGLRenderer({canvas:CV,antialias:false,powerPreference:'high-performance',stencil:false});R.outputEncoding=T3.sRGBEncoding;R.toneMapping=T3.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T3.PCFSoftShadowMap;R.setPixelRatio(1);
  CV.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;M.fail('The 3D view ran out of graphics memory, so this game switched to 2D.')});
  CAM=new T3.PerspectiveCamera(62,1.77,.07,420);mkPost();input();ready=true}
function dispose(o){o.traverse(x=>{if(x.geometry)x.geometry.dispose();const ms=x.material?(Array.isArray(x.material)?x.material:[x.material]):[];for(const m of ms){for(const k of['map'])if(m[k])m[k].dispose();m.dispose()}})}
function build(){if(SC){dispose(SC);for(const k in SCAN)SCAN[k].needsUpdate=true};for(const m of KIT.values()){m.map.dispose();m.dispose()}KIT.clear();S.own=[];BODY.length=0;S.fanT=null;
  const h=hashS((G.userT.name||'')+(G.oppT.name||'')+(G.label||'')+new Date().toDateString())%10,D=S.D=TODS[M.tod||(h<4?'night':h<6?'rain':h<8?'dusk':'day')];
  SC=new T3.Scene();SC.fog=new T3.FogExp2(new T3.Color(D.fog).convertSRGBToLinear(),D.fogD);S.uRim.value.set(...D.rim);S.envI=D.env;S.uWet.value=D.wet;S.cu.uFog={value:new T3.Color(D.fog).convertSRGBToLinear()};S.cu.uFD={value:D.fogD};SC.environment=buildEnv(D);
  const sky=new T3.Mesh(new T3.SphereGeometry(380,32,24),new T3.MeshBasicMaterial({map:skyTex(D),side:T3.BackSide,fog:false,depthWrite:false}));sky.position.set(FCX,-10,FCZ);SC.add(sky);
  SC.add(new T3.HemisphereLight(new T3.Color(D.sky).convertSRGBToLinear(),new T3.Color(D.gnd).convertSRGBToLinear(),D.hemi));const K_=S.key=new T3.DirectionalLight(new T3.Color(D.keyC).convertSRGBToLinear(),D.keyI);K_.castShadow=true;const ms=Q.lvl>1?4096:Q.lvl?2048:1024;K_.shadow.mapSize.set(ms,ms);const c=K_.shadow.camera;c.left=c.bottom=-21;c.right=c.top=21;c.near=10;c.far=190;K_.shadow.bias=-.0003;K_.shadow.normalBias=.014;K_.shadow.radius=Q.lvl>1?2.6:1.8;SC.add(K_,K_.target);const F=new T3.DirectionalLight(new T3.Color(D.fillC).convertSRGBToLinear(),D.fillI);F.position.set(...D.fill);SC.add(F);
  const w=new T3.Group();SC.add(w);buildFieldMesh(w);buildStadium3(w,D);S.bg=ballGeo();S.bm=ballMat();S.ball=new T3.Mesh(S.bg,S.bm);S.ball.castShadow=true;S.ball.frustumCulled=false;SC.add(S.ball);buildFx();buildGrass(w);buildRain(w);buildHands();
  S.act={};for(const k of[...OFFK,...DEFK])S.act[k]=new Actor(k);buildBench(w);paintJumbo();S.jk='';V.mode='';built=G}
function resize(){const r=CV.parentElement,w=r.clientWidth,h=r.clientHeight;if(!w||!h)return false;const dp=Math.min(window.devicePixelRatio||1,Q.lvl>1?2.25:Q.lvl?1.75:1.25)*Q.scale,k=w+'x'+h+'x'+dp;if(k!==S.sz){S.sz=k;HW=w;HH=h;HD=Math.min(window.devicePixelRatio||1,2);HC.width=w*HD;HC.height=h*HD;R.setSize(w*dp|0,h*dp|0,false);CAM.aspect=w/h;const W_=w*dp|0,H_=h*dp|0;sizePost(W_,H_);S.pxH=H_}return true}
M.quality=l=>{Q.lvl=l;Q.scale=1;Q.up=0;Q.gOff=false;if(R){dispose(SC);SC=null;built=null;R.dispose();CV.remove();HC.remove();R=null;CV=null;ready=false;MAPS=null;for(const k in SCAN)delete SCAN[k];for(const k in HAND)delete HAND[k];KIT.clear();BODY.length=0;PP=null;_pv=null;S={};F=F0();RC.n=0;AU.n=0}};M.lvl=()=>Q.lvl;
function adapt(raw){if(M.noAdapt)return;Q.acc+=raw;Q.n++;if(Q.n<50)return;const f=Q.acc/Q.n;Q.acc=Q.n=0;if(Q.hold>0){Q.hold--;return}
  if(f>.0265){if(Q.scale>.62)Q.scale=Math.max(.6,Q.scale-.14);else if(S.grass&&!Q.gOff){Q.gOff=true;Q.hold=2}else if(Q.scale>.45)Q.scale-=.1}
  else if(f<.0175&&Q.scale<1&&!Q.up){Q.scale=Math.min(1,Q.scale+.07);Q.hold=3;if(Q.scale===1)Q.up=1}}
let lastT=0;
M.wants=()=>!!(M.on&&!failed&&A3.ok&&window.THREE&&G&&!G.demo&&!G.draw&&!G.cu&&!G.hl&&G.phase!=='cine'&&G.phase!=='intro'&&G.phase!=='over');
M.render=function(rdt){
  if(!M.wants()){if(CV&&CV.style.display!=='none'){CV.style.display=HC.style.display='none';document.body.classList.remove('m3live');M.audioOff()}return false}
  try{if(!ready)init();if(!resize())return false;if(built!==G)build();
    if(CV.style.display!=='block'){CV.style.display=HC.style.display='block';V.mode='';S.sz=''; resize()}document.body.classList.add('m3live');
    const now=performance.now();adapt(Math.min(.2,(now-lastT)/1000));lastT=now;frame(rdt);return true}
  catch(err){console.error(err);failed=true;M.fail('3D Mode hit a problem on this device, so this game switched to 2D.');if(CV)CV.style.display=HC.style.display='none';document.body.classList.remove('m3live');return false}};
function frame(rdt){const tm=(S.tm=(S.tm||0)+rdt),fdt=rdt*(F.eff||1);afxTick(rdt);G.camX=cl((G.carrier||G.ball||G.qb||{x:60}).x+4,24,96);
  if(S.intro){S.intro.t+=rdt;if(S.intro.t<0)tunStep(rdt);else if(S.intro.w&&!S.intro.w2){S.intro.w2=1;S.own.length=0;F.said=[];lineUp()}if(S.intro.t>=6)S.intro.end()}
  // events that need an effect the 2D engine doesn't draw
  if(G.phase!==S.pp){if(G.phase==='run'&&S.pp==='air')V.hit=Math.max(V.hit,.12);if(G.phase==='dead'&&G.celeb&&G.carrier){const T=G.userT;for(let i=0;i<12;i++)emit(34,G.carrier.x+(Math.random()-.5)*22,5+Math.random()*7,G.carrier.y+(Math.random()-.5)*22,{j:3,jy:4,v:2.4,vy:.5,g:.75,l:6,s:.085,c:[T.c1,T.c2,'#ffffff']})}if(G.phase==='pre')S.own.length=0;S.pp=G.phase}
  if(G.tk&&G.tk.hit&&S.th!==G.tk){S.th=G.tk;const c=G.tk.c,big=G.tk.type==='bighit';V.hit=big?1:.35;emit(big?34:20,c.x,.05,c.y,{j:.6,v:4.2,vy:3.6,l:.75,s:.055,c:['#3c5a22','#4d6f2a','#5a4326','#2c421a']});emit(8,c.x,.2,c.y,{j:.7,v:1.2,vy:.5,g:.2,l:.8,s:.8,a:.14,c:['#b9ad93']})}
  if(G.result&&G.result.kind==='sack'&&S.sk!==G.result){S.sk=G.result;V.hit=1;V.sh=9}V.hit=Math.max(0,V.hit-rdt*2.6);
  let focus=G.qb;if(G.ents.length){let i=0;const M4=_m;const f=G.hstop>0?0:1;
    for(const e of G.ents){const a=S.act[e.role];if(a.e!==e)a.bind(e);if(F.rp)continue;animate(a,fdt*f,tm);
      if(a.spd>5&&G.phase!=='pre'&&Math.random()<rdt*7)emit(3,a.px-Math.cos(a.yaw)*.3,.03,a.pz-Math.sin(a.yaw)*.3,{j:.1,v:1.6,vx:-a.vx*.15,vz:-a.vz*.15,vy:1.5,l:.4,s:.034,c:['#3c5a22','#4a3a22','#2c421a']});
      if(a.mesh.material.uu){const u=a.mesh.material.uu;if(a.down0&&!a.dd){a.dd=1;u.uDirt.value=Math.min(1,u.uDirt.value+.16+Math.random()*.16);wear(a.px,a.pz,1.6,.5)}else if(!a.down0)a.dd=0;u.uSweat.value=cl(.12+((G.c&&G.c.q||1)-1)*.2+a.spd*.012,0,.9)}
      if(a.spd>4&&Math.abs(a.lat)>.1&&Math.random()<rdt*6)wear(a.px,a.pz,.5,.22);
      const p=a.fall;M4.makeTranslation(a.px+Math.cos(a.yaw)*p*.4*a.fdir,.012,a.pz+Math.sin(a.yaw)*p*.4*a.fdir);M4.scale(_v.set(1+p*.7,1,1+p*.7));S.blob.setMatrixAt(i++,M4);a.root.visible=!e.inStands}
    if(F.rp){rpApply(rdt);i=0;for(const r in S.act){const a=S.act[r],p=a.b[0].getWorldPosition(_v2);M4.makeTranslation(p.x,.012,p.z);S.blob.setMatrixAt(i++,M4)}}else if(G.phase==='run'||G.phase==='tackle')rcPush();else if(G.phase==='pre'||G.phase==='set')RC.n=0;
    S.blob.count=i;S.blob.instanceMatrix.needsUpdate=true}
  for(const k in S.act)if(!G.ents.length)S.act[k].root.visible=false;S.blob.visible=!!G.ents.length;
  ballStep(fdt,tm);camera(rdt,tm);
  // your own body: keep the shadow, hide the mesh while the camera is inside the helmet
  const own=V.mode==='fp';const cp=CAM.position,hd=G.carrier;if(G.ents.length)for(const e of G.ents){const a=S.act[e.role],m=a.mesh.material;if(!m.map)continue;let hide=own&&e.role===V.who||F.rp&&e.role===F.rp.b.d;{const hs=own&&e.role===V.who&&V.fall<.12&&V.bk>.85&&Math.hypot(a.root.position.x-cp.x,a.root.position.z-cp.z)<.75;m.uu.uOwn.value=hs?1:0;if(hs){m.colorWrite=m.depthWrite=true;continue}}if(F.rp){m.colorWrite=m.depthWrite=!hide;continue}
    // tracking a throw: linemen in the way of the receiver drop out of the picture
    if(!hide&&own&&V.sub!=='rec'&&G.phase==='air'&&G.ball&&G.ball.rec&&e!==G.ball.rec&&G.ball.t/G.ball.T>.25){const r=S.act[G.ball.rec.role],ux=r.px-cp.x,uz=r.pz-cp.z,l=Math.hypot(ux,uz)||1,dx=a.px-cp.x,dz=a.pz-cp.z,al=(dx*ux+dz*uz)/l;if(al>0&&al<l-3&&Math.abs(dx*uz-dz*ux)/l<.5+al*.13)hide=true}
    if(!hide&&!(hd===e&&V.mode!=='fp'&&V.mode!=='spin')){const dx=a.px-cp.x,dz=a.pz-cp.z,d=Math.hypot(dx,dz),lim=V.mode==='fp'?(F.grab&&F.lbk>.2?.3:e.help?.45:a.cook?.42:.8):V.mode==='tun'?.7:V.mode==='intro'?1:V.mode==='td'?3:V.mode==='spin'?(e===hd?.95:F.sp&&e.role===F.sp.d?.5:1.3):2.1;hide=d<lim;
      // anyone standing between a follow camera and the ball carrier steps out of the picture too
      if(!hide&&hd&&hd!==e&&(V.mode==='td'||V.mode==='run'||V.mode==='spin'&&!(F.sp&&e.role===F.sp.d))){const h=S.act[hd.role],ux=h.px-cp.x,uz=h.pz-cp.z,l=Math.hypot(ux,uz)||1,al=(dx*ux+dz*uz)/l,of=Math.abs(dx*uz-dz*ux)/l;hide=al>0&&al<l-1.1&&of<(V.mode==='td'?1.05:.55)}}
    if(e===hd&&V.mode==='spin')S.ball.visible=!hide;m.colorWrite=!hide;m.depthWrite=!hide}
  {const j=$('#joy'),o=F.mv||F.sp?.12:'';document.body.classList.toggle('m3cine',V.mode==='spin');if(j&&S.jo!==o){S.jo=o;j.style.opacity=o}}viewModel(fdt<rdt?mix(fdt,rdt,.5):rdt,tm);routes();aimFx();particles(fdt);
  const af=G.phase==='air'&&G.ball&&G.ball.t/G.ball.T>.35,fc=V.mode==='fp'?af?{x:G.ball.x1,y:G.ball.y1}:{x:V.x+Math.cos(V.yaw)*9,y:V.z+Math.sin(V.yaw)*9}:V.mode==='intro'||V.mode==='idle'?{x:60,y:FCZ}:{x:S.lk.x+2,y:S.lk.z},snap=42/S.key.shadow.mapSize.x*4,fx=Math.round(fc.x/snap)*snap,fz=Math.round(fc.y/snap)*snap,K_=S.D.key;S.key.position.set(fx+K_[0],K_[1],fz+K_[2]);S.key.target.position.set(fx,0,fz);
  const pre=['pre','set','live'].includes(G.phase)&&G.ents.length;S.fu.uLos.value=pre?G.los:-50;S.fu.uFd.value=G.ents.length&&G.fd<100&&G.phase!=='wait'?10+G.fd:-50;
  S.cu.uT.value=tm;S.fu.uT.value=tm;if(S.wd){S.wd=false;S.wt.needsUpdate=true}if(S.grass){const s=V.mode==='fp'?1:0;S.gu.uC.value.set(CAM.position.x+(s?Math.cos(V.yaw)*6:0),CAM.position.z+(s?Math.sin(V.yaw)*6:0));S.grass.visible=CAM.position.y<9&&!Q.gOff}
  if(S.rain)S.rain.visible=V.mode!=='tun'||CAM.position.x>-7;feel(rdt,tm);const ch=cl(.1+(G.cheer||0)*.38+(G.phase==='run'&&G.carrier&&G.carrier.x-G.los>12?.5:0)+(S.intro?.5:0)+.6*F.hos,0,1)*(1-.8*F.quiet);S.cu.uCheer.value+=(ch-S.cu.uCheer.value)*damp(3,rdt);S.bt.offset.x=tm*.012;
  const jk=G.su+'|'+G.so+'|'+$('#cc').textContent+$('#dd').textContent;if(jk!==S.jk&&(S.jn=(S.jn||0)+1)%20===0){S.jk=jk;paintJumbo()}
  S.fx.material.uniforms.uH.value=S.pxH*.5;PP.co.u.uFp.value+=((V.mode==='fp'?V.sub==='ball'?0:1-V.fall*.4:V.mode==='cook'||V.mode==='tun'?1:0)-PP.co.u.uFp.value)*damp(9,rdt);if(!M.nodraw){draw(tm);hud(rdt)}}
M._={get S(){return S},V,Q,get PP(){return PP},frame,draw,hud,get F(){return F},AU,smp,rcCut,get R(){return R},get SC(){return SC},get CAM(){return CAM},get CV(){return CV},get HC(){return HC},get VM(){return VM}};

// ================= INPUT =================
function pickRec(x,y){let b=null,bd=1e9;for(const h of hits){const d=Math.hypot(h.x-x,h.y-y);if(d<h.r&&d<bd){bd=d;b=h.e}}if(b)return b;const o={};for(const k of RCV){const e=G.R[k];if(!e||!e.wps||e.down>0)continue;const a=S.act[k];proj(a.px,1.1,a.pz,o);if(o.off)continue;const r=Math.max(26,HH/(o.d*Math.tan(CAM.fov*PI/360)*2)*1.1),d=Math.hypot((o.x-x)*1.3,o.y-y);if(d<r&&d<bd){bd=d;b=e}}return b}
function aimAt(x,y){const nx=x/HW*2-1,ny=1-y/HH*2;_v.set(nx,ny,.5).unproject(CAM).sub(CAM.position).normalize();const q=G.qb,mx=maxThrow();let t=_v.y<-.004?-CAM.position.y/_v.y:999,X=CAM.position.x+_v.x*t,Z=CAM.position.z+_v.z*t,dx=X-q.x,dz=Z-q.y,d=Math.hypot(dx,dz)||1;if(d>mx){dx=dx/d*mx;dz=dz/d*mx}return{x:cl(q.x+dx,q.x-6,119.5),y:cl(q.y+dz,-.3,53.6)}}
function input(){const xy=e=>{const r=HC.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};HC.style.touchAction='none';HC.addEventListener('contextmenu',e=>e.preventDefault());
  HC.addEventListener('pointerdown',e=>{if(!G)return;e.preventDefault();const t=TOUCH||e.pointerType==='touch',[x,y]=xy(e);if(e.pointerType==='touch')setTouch(true);if(S.intro){S.intro.end();return}if(F.rp){F.rp=null;V.mode='';return}if(G.phase==='run'&&t){V.sw={id:e.pointerId,x,y,t:performance.now(),pf:perfWin(G.threat),rt:G.runT};try{HC.setPointerCapture(e.pointerId)}catch(_){}return}if(G.phase==='air'){lockMeter();return}try{HC.setPointerCapture(e.pointerId)}catch(_){}
    if(canAim()){const r=pickRec(x,y);if(r&&!V.ldrag){if(chgStart(r,e.pointerId)){V.chgId=e.pointerId;return}}else if(r&&V.ldrag&&chgStart(r,e.pointerId)){V.chgId=e.pointerId;return}
      if(!t){P.shift=e.shiftKey;G.aim=true;G.aimT=0;G.aimP=aimAt(x,y);V.aimId=e.pointerId;return}}
    if(t&&!V.ldrag)V.ldrag={id:e.pointerId,x,y,y0:V.ly,p0:V.lp,mv:0,t:performance.now()};else if(!t&&G.phase==='set')snap()});
  HC.addEventListener('pointermove',e=>{if(!G)return;const[x,y]=xy(e);if(e.pointerType==='mouse'&&!TOUCH)V.mx=cl((x/HW-.5)*2,-1,1);if(G.aim&&V.aimId===e.pointerId){if(!canAim()){G.aim=false;return}P.shift=e.shiftKey;G.aimP=aimAt(x,y);return}
    const w=V.sw;if(w&&w.id===e.pointerId){const dx=x-w.x,dy=y-w.y,now=performance.now(),far=Math.hypot(dx,dy);// one drag can chain moves: each clear change of direction is a new one
      if(far>(w.done?44:24)){const an=Math.atan2(dy,dx),turn=!w.done||F.grab||Math.abs(angD(w.an,an))>.9&&now-w.t>180;w.x=x;w.y=y;if(turn){w.an=an;w.t=now;if(G.phase==='run'){if(!w.done)PRESS={pf:w.pf,rt:w.rt};w.done=1;swipe(dx,dy);PRESS=null;tipUp()}}}return}
    const d=V.ldrag;if(d&&d.id===e.pointerId){const k=1.9*Math.tan(CAM.fov*PI/360)*CAM.aspect/HW;d.mv=Math.max(d.mv,Math.hypot(x-d.x,y-d.y));if(d.mv>8){V.ly=cl(d.y0-(x-d.x)*k,-1.75,1.75);V.lp=cl(d.p0+(y-d.y)*k*.6,-.3,.4)}}});
  const up=e=>{if(!G)return;if(V.sw&&V.sw.id===e.pointerId){const w=V.sw;V.sw=null;if(!w.done&&e.type!=='pointercancel'&&performance.now()-w.t<350&&G.phase==='run'){if(F.grab)grabRip();else{PRESS={pf:w.pf,rt:w.rt};tryMove('smart');PRESS=null}}return}const cn=e.type==='pointercancel';if(V.chgId===e.pointerId){V.chgId=null;if(G.chg)chgRelease(cn);return}
    if(G.aim&&V.aimId===e.pointerId){V.aimId=null;G.aim=false;if(cn||!canAim())return;P.shift=e.shiftKey;const[x,y]=xy(e),t=aimAt(x,y),ar=aimRec(t);if(ar.r)throwBall(t.x,t.y,e.shiftKey||P.lob,ar.r);P.shift=false;return}
    const d=V.ldrag;if(d&&d.id===e.pointerId){V.ldrag=null;V.lp=0;if(!cn&&d.mv<9&&performance.now()-d.t<450&&G.phase==='set')snap()}};
  HC.addEventListener('pointerup',up);HC.addEventListener('pointercancel',up);
  addEventListener('keydown',e=>{if(M.on&&(e.key==='q'||e.key==='Q')&&!e.repeat&&G&&(G.phase==='run'||G.phase==='live')&&!(e.target&&e.target.tagName==='INPUT'))F.lb='q';if(F.rp&&(e.key===' '||e.key==='Enter'||e.key==='Escape')){e.preventDefault();e.stopPropagation();F.rp=null;V.mode='';return}if(S.intro&&(e.key===' '||e.key==='Enter'||e.key==='Escape')){e.preventDefault();e.stopPropagation();S.intro.end()}},true);addEventListener('keyup',e=>{if((e.key==='q'||e.key==='Q')&&F.lb==='q')F.lb=null});const lu=e=>{if(F.lb===e.pointerId)F.lb=null};addEventListener('pointerup',lu,true);addEventListener('pointercancel',lu,true);addEventListener('blur',()=>{F.lb=null})}
const tipN=()=>{try{return +localStorage.getItem('gridiron_3dsw')||0}catch(e){return 0}},tipUp=()=>{F.tip=(F.tip??tipN())+1;try{localStorage.setItem('gridiron_3dsw',F.tip)}catch(e){}}

// ================= HOOKS: each one falls through to the original when 3D is off =================
const live=()=>M.on&&!failed&&window.THREE&&G&&!G.demo;
const oSnap=snap;snap=function(){const r=oSnap();if(live()&&G&&G.phase==='live'){V.ly=0;V.lp=0}return r};
// time, contact and feeling run around the game's own step
const oStep=step;step=function(rdt){if(!in3()||failed)return oStep(rdt);if(F.rp){if(TIP)return oStep(rdt);return}if(TIP||!G.ents.length||['idle','over','intro','cine'].includes(G.phase)||G.cu||G.hl)return oStep(rdt);const k=tick(rdt);oStep(rdt*k);if(G&&S.act&&built===G)try{after(rdt)}catch(e){console.error(e)}};
const oBeat=beat;beat=function(d,type,c){const g=F.grab,r=oBeat(d,type,c);if(in3()&&c&&c.side==='O')onBeat(d,type,c);return r};
const oTackle=tackleAnim;tackleAnim=function(d,c,type){if(in3()&&type==='shoestring'&&c.side==='O'&&!F.grabbed&&d.x<c.x-.12&&!(d.dive>0)&&G.phase==='run'&&!G.traffic){grabStart(d,c);return false}F.sp=null;if(F.grab){F.grab.d.tryCD=.5;F.grab=null}if(S.act&&S.act[d.role])S.act[d.role].cook=null;return oTackle(d,c,type)};
const oMove=startMove;startMove=function(type,dir,q){const o=G&&G.mv,r=oMove(type,dir,q);if(in3()&&G.mv!==o&&G.carrier&&G.carrier.side==='O'){bite(type);if(!F.sp)ownStart(type,G.mv.dir,G.mv.q)}return r};
const oTry=tryMove;tryMove=function(type,dir){if(in3()&&F.grab)return grabRip();return oTry(type,dir)};
const oStepS=SND.step;SND.step=function(){if(in3()&&V.mode==='fp')return;return oStepS()};
const oCeleb=startCeleb;startCeleb=function(c){if(!live())return oCeleb(c);const f=G.forceCeleb;G.forceCeleb=pick(['backflip','team','spike','griddy','dance','point']);try{return oCeleb(c)}finally{G.forceCeleb=f}};
const oIntro=playIntro;playIntro=function(done){if(!M.on||failed||!window.THREE||!A3.ok||G.demo||G.skipIntro){if(M.on&&!failed&&(!window.THREE||!A3.ok)&&!G.demo&&!G.skipIntro){let f=0;const go=()=>{if(!f){f=1;playIntro(done)}};Promise.all([loadThree(),M.assets]).then(go).catch(()=>{failed=true;go()});return}return oIntro(done)}
  let fin=false;const big=G.playoff||/final|bowl|champ|rival|title/i.test(G.label||'')||!M.tunSeen;M.tunSeen=1;S.intro={t:big&&!REDUCE?-6.6:0,end(){if(fin)return;fin=true;S.intro=null;V.mode='';$('#bug').classList.remove('hl');if(G&&G.ents.length&&S.lined){G.ents=[]}S.lined=false;done()}};$('#bug').classList.add('hl');
  // both teams lined up at midfield for the walk-on shot
  lineUp()};
function lineUp(){try{const y=G.yard;G.yard=50;setupFormation();G.yard=y;G.dcall='c3';alignShell();S.lined=true}catch(e){console.error(e)}}
const oEnt=entRect;entRect=function(e){if(!live()||!CV||CV.style.display!=='block'||!e||!S.act[e.role])return oEnt(e);const o=proj(e.x,1.2,e.y),r=HC.getBoundingClientRect(),h=cl(HH*1.1/Math.max(2,o.d),40,160);if(o.beh)return null;return{left:r.left+o.x-h*.4,top:r.top+o.y-h*.5,width:h*.8,height:h}};
const oOver=endGame;endGame=function(){S.intro=null;F=F0();return oOver()};
})();
