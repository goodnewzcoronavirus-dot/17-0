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
// quality: 2 high, 1 medium, 0 low. It steps down by itself if the phone can't keep up.
const Q={lvl:COARSE?1:2,scale:1,acc:0,n:0,hold:0};
try{const q=+localStorage.getItem('gridiron_3dq');if(localStorage.getItem('gridiron_3dq')!=null&&q>=0&&q<=2)Q.lvl=q}catch(e){}
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=(c,srgb=true,rep)=>{const t=new T3.CanvasTexture(c);if(srgb)t.encoding=T3.sRGBEncoding;t.anisotropy=Q.lvl?8:4;if(rep){t.wrapS=t.wrapT=T3.RepeatWrapping}return t};
const FONT='"Saira Condensed","Arial Narrow",Impact,sans-serif';

// ================= BODY: one skinned mesh per player, lofted from anatomical cross sections =================
const B={hips:0,spine:1,chest:2,neck:3,head:4,LU:5,LF:6,LH:7,RU:8,RF:9,RH:10,LT:11,LS:12,LFt:13,RT:14,RS:15,RFt:16};
const BPOS=[[0,1,0],[0,1.16,0],[0,1.38,0],[0,1.7,0],[.01,1.78,0],[0,1.62,-.25],[0,1.3,-.27],[0,1.02,-.275],[0,1.62,.25],[0,1.3,.27],[0,1.02,.275],[0,.97,-.11],[0,.53,-.115],[-.01,.1,-.115],[0,.97,.11],[0,.53,.115],[-.01,.1,.115]];
const BPAR=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15];
const L1=.32,L2=.282;
// atlas regions, y down: x,y,w,h
const AT={jer:[0,0,1,.5],helm:[0,.5,.5,.25],pant:[.5,.5,.25,.25],sock:[.75,.5,.25,.25],slv:[0,.75,.25,.25],arm:[.25,.75,.25,.25],glove:[.5,.75,.125,.125],shoe:[.625,.75,.125,.125],mask:[.75,.75,.125,.125],visor:[.875,.75,.125,.125],strap:[.5,.875,.125,.125],dark:[.625,.875,.125,.125],face:[.75,.875,.125,.125],belt:[.875,.875,.125,.125]};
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
function loftY(g,rings,seg,reg,wf,uvf){const pts=rings.map(q=>{const[y,f,b,s,x=0,z=0,e=2,ao=1]=q,row=[];for(let j=0;j<=seg;j++){const a=j/seg*2*PI,sx=Math.sin(a),cz=Math.cos(a),k=2/e,X=Math.sign(sx)*Math.pow(Math.abs(sx),k),Z=Math.sign(cz)*Math.pow(Math.abs(cz),k);row.push({p:[x+X*(X>0?f:b),y,z+Z*s],w:wf(y),ao})}return row});addGrid(g,pts,reg,true,uvf)}
function tube(g,path,rad,seg,reg,w){const pts=[];for(let i=0;i<path.length;i++){const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];let d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)||1;d=d.map(v=>v/l);const up=Math.abs(d[1])>.9?[1,0,0]:[0,1,0];let u=[d[1]*up[2]-d[2]*up[1],d[2]*up[0]-d[0]*up[2],d[0]*up[1]-d[1]*up[0]];l=Math.hypot(...u)||1;u=u.map(v=>v/l);const v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];const r=Array.isArray(rad)?rad[i]:rad,row=[];for(let j=0;j<=seg;j++){const t=j/seg*2*PI,c=Math.cos(t)*r,s=Math.sin(t)*r;row.push({p:[path[i][0]+u[0]*c+v[0]*s,path[i][1]+u[1]*c+v[1]*s,path[i][2]+u[2]*c+v[2]*s],w})}pts.push(row)}addGrid(g,pts,reg,true)}
const bl=(y,j,h,a,b)=>{const k=sm(j-h,j+h,y);return k>=1?[[a,1]]:k<=0?[[b,1]]:[[a,k],[b,1-k]]};// a above, b below
function buildBody(kind){ // 0 skill, 1 mid, 2 line
  const g=geoB(),w=[1,1.09,1.22][kind],lg=[1,1.1,1.24][kind],ar=[1,1.12,1.25][kind],by=[0,.012,.062][kind],hi=Q.lvl>1?24:18,lo=Q.lvl>1?14:10;
  const tw=y=>y>1.45?bl(y,1.74,.05,B.neck,B.chest):y>1.25?bl(y,1.36,.08,B.chest,B.spine):bl(y,1.13,.07,B.spine,B.hips);
  loftY(g,[[1.775,.072,.078,.085,.0,0,2,.55],[1.758,.1,.112,.135,0,0,2,.7],[1.728,.15,.165,.235,0,0,2.2,.95],[1.685,.188,.195,.305,0,0,2.6,1],[1.61,.21,.205,.325,0,0,2.8,1],[1.52,.212,.195,.292,0,0,2.7,.95],[1.42,.196+by*.5,.172,.232,0,0,2.4,.86],[1.3,.175+by,.155,.2,0,0,2.3,.9],[1.19,.165+by*1.25,.15,.188,0,0,2.3,.92],[1.11,.162+by,.152,.188,0,0,2.3,.85],[1.07,.158+by*.8,.15,.184,0,0,2.3,.7]].map(q=>[q[0],q[1]*w,q[2]*w,q[3]*w,q[4],q[5],q[6],q[7]]),hi,'jer',tw,(p,u)=>[u,(1.775-p[1])/.705]);
  const pw=y=>[[B.hips,1]];
  loftY(g,[[1.1,.164+by,.154,.19,0,0,2.3,.8],[1.062,.168+by,.16,.193,0,0,2.3,.9]].map(q=>[q[0],q[1]*w,q[2]*w,q[3]*w,0,0,q[6],q[7]]),hi,'belt',pw);
  loftY(g,[[1.064,.164+by,.158,.19,0,0,2.3,.9],[1.01,.165+by*.7,.182,.202,-.004,0,2.3,1],[.95,.155,.196,.205,-.006,0,2.3,1],[.9,.145,.185,.195,-.004,0,2.3,.85],[.855,.122,.15,.17,0,0,2.2,.7],[.825,.085,.105,.12,0,0,2,.6],[.81,.02,.03,.04,0,0,2,.5]].map(q=>[q[0],q[1]*w,q[2]*w,q[3]*w,q[4],0,q[6],q[7]]),hi,'pant',pw,(p,u,v)=>[u,v*.3]);
  loftY(g,[[1.83,.07,.075,.068,.01],[1.77,.07,.076,.07,.004],[1.7,.085,.09,.1,0]].map(q=>[...q,0,2,.6]),12,'arm',y=>bl(y,1.76,.04,B.head,B.neck),(p,u,v)=>[u,.05+v*.1]);
  for(const s of[-1,1]){const U=s<0?B.LU:B.RU,F=s<0?B.LF:B.RF,H=s<0?B.LH:B.RH,T=s<0?B.LT:B.RT,SH=s<0?B.LS:B.RS,FT_=s<0?B.LFt:B.RFt,zo=(w-1)*.24;
    const uw=y=>{const k=y>1.71?.6:y>1.64?.38:y>1.56?.12:0;return k?[[B.chest,k],[U,1-k]]:[[U,1]]};
    loftY(g,[[1.752,.03,.03,.04,0,.2],[1.738,.09,.09,.085,0,.235],[1.695,.125,.122,.108,0,.262],[1.62,.13,.126,.108,0,.278],[1.54,.112,.11,.094,0,.28],[1.465,.098,.098,.086,0,.276],[1.435,.092,.092,.082,0,.274,2,.8],[1.44,.066,.066,.062,0,.272,2,.35]].map(q=>[q[0],q[1]*ar,q[2]*ar,q[3]*ar,q[4],(q[5]+zo)*s,q[6]||2.2,q[7]||1]),lo+2,'slv',uw);
    const aw=y=>y>1.16?bl(y,1.3,.045,U,F):bl(y,1.03,.02,F,H);
    loftY(g,[[1.47,.06,.06,.056,0,.272,2,.4],[1.42,.066,.063,.058,.004,.272,2,.75],[1.37,.066,.06,.056,.005,.272],[1.32,.051,.054,.05,0,.271],[1.28,.052,.052,.05,0,.271],[1.235,.056,.053,.054,.002,.273],[1.17,.05,.047,.047,.002,.274],[1.09,.037,.036,.034,.001,.275],[1.03,.031,.031,.027,0,.275]].map(q=>[q[0],q[1]*ar,q[2]*ar,q[3]*ar,q[4],(q[5]+zo)*s,2,q[7]||1]),lo,'arm',aw,(p,u,v)=>[u,.2+v*.8]);
    const hz=(.275+zo)*s,hw=[[H,1]];
    loftY(g,[[1.05,.034,.034,.031,0,hz],[1.02,.037,.036,.028,0,hz],[.985,.043,.042,.024,.002,hz],[.945,.045,.044,.02,.004,hz],[.925,.04,.039,.012,.004,hz]].map(q=>[...q,2.6]),10,'glove',y=>hw);
    for(let k=0;k<4;k++){const x=.004-.032+k*.0215,l=[.066,.078,.083,.074][k];tube(g,[[x,.94,hz],[x*1.05,.94-l*.45,hz-s*.012],[x*1.05,.94-l*.8,hz-s*.032],[x*1.03,.94-l,hz-s*.052]],[.0125,.012,.0108,.006],5,'glove',hw)}
    tube(g,[[.03,1.005,hz-s*.006],[.056,.975,hz-s*.022],[.066,.945,hz-s*.04]],[.015,.0135,.007],5,'glove',hw);
    const lw=y=>y>.75?bl(y,.93,.07,B.hips,T):y>.3?bl(y,.54,.06,T,SH):bl(y,.1,.03,SH,FT_);
    loftY(g,[[.99,.1,.12,.085,0,.1,2,.8],[.9,.116,.128,.1,.002,.108,2,.85],[.8,.112,.112,.098,.004,.112],[.7,.1,.094,.088,.004,.114],[.61,.082,.078,.076,.002,.115],[.555,.084,.068,.075,.006,.115,2.3],[.5,.074,.068,.069,.002,.115],[.465,.064,.066,.064,0,.115,2,.7]].map(q=>[q[0],q[1]*lg,q[2]*lg,q[3]*lg,q[4],(q[5]+(lg-1)*.09)*s,q[6]||2,q[7]||1]),lo+2,'pant',lw,(p,u,v)=>[s>0?u:1-u,.3+v*.7]);
    const cz=(.115+(lg-1)*.09)*s,cg=1+(lg-1)*.7;
    loftY(g,[[.5,.056,.062,.058,0,cz,2,.7],[.43,.055,.082,.064,-.004,cz],[.36,.051,.077,.06,-.004,cz],[.26,.043,.054,.047,-.004,cz],[.16,.037,.042,.036,-.006,cz],[.085,.042,.045,.037,-.006,cz]].map(q=>[q[0],q[1]*cg,q[2]*cg,q[3]*cg,q[4],q[5],2,q[7]||1]),lo,'sock',lw);
    // cleat, lofted heel to toe
    const sh=[[-.094,.03,.05],[-.085,.06,.04],[-.05,.118,.041],[0,.125,.042],[.05,.095,.043],[.1,.075,.048],[.16,.062,.049],[.205,.048,.04],[.228,.026,.024],[.234,.01,.008]].map(([x,h,wd])=>{const row=[];for(let j=0;j<=12;j++){const a=j/12*2*PI,c=Math.cos(a),q=Math.sin(a);row.push({p:[x*1.05-.01,.014+Math.max(0,h*(.45+.55*q)),cz+c*wd*1.05*(q<0?1:.55+.45*Math.sqrt(1-q*q))],w:[[FT_,1]]})}return row});addGrid(g,sh,'shoe',true)}
  // helmet shell with a clean face opening
  const hc=[.02,1.905,0],hw=[[B.head,1]],shell=(k,reg,flip)=>{const N=Q.lvl>1?32:24,V=Q.lvl>1?14:10,pts=[];for(let i=0;i<=V;i++){const row=[];for(let j=0;j<=N;j++){const u=j/N,a=u*2*PI,fa=Math.abs(angD(PI/2,a)),vm=mix(mix(1.18,2.42,sm(.82,1.12,fa)),2.02,sm(1.5,2.3,fa)),t=i/V*vm,st=Math.sin(t),ct=Math.cos(t),x=Math.sin(a),z=Math.cos(a);
      const jaw=ct<0?1-.12*sm(.0,-.8,ct):1;row.push({p:[hc[0]+x*st*(x>0?.152:.172)*k*jaw,hc[1]+ct*(ct>0?.148:.158)*k,hc[2]+z*st*.132*k*jaw],w:hw,ao:reg==='dark'?.5:1})}pts.push(row)}
    const n0=g.ix.length;addGrid(g,pts,reg,true,reg==='helm'?(p,u,v,i,j)=>[u,i/V]:null);if(flip)for(let q=n0;q<g.ix.length;q+=3){const t=g.ix[q+1];g.ix[q+1]=g.ix[q+2];g.ix[q+2]=t}};
  shell(1,'helm');shell(.93,'dark',true);
  {const pts=[];for(let i=0;i<=8;i++){const t=i/8*PI,row=[];for(let j=0;j<=12;j++){const a=j/12*2*PI;row.push({p:[.026+Math.sin(a)*Math.sin(t)*.106,1.862+Math.cos(t)*.128,Math.cos(a)*Math.sin(t)*.084],w:hw,ao:.75})}pts.push(row)}addGrid(g,pts,'face',true)}
  {const pts=[];for(let i=0;i<=5;i++){const t=mix(1.08,1.68,i/5),row=[];for(let j=0;j<=14;j++){const a=PI/2+mix(-1.0,1.0,j/14);row.push({p:[hc[0]+Math.sin(a)*Math.sin(t)*.15,hc[1]+Math.cos(t)*.146,Math.cos(a)*Math.sin(t)*.13],w:hw})}pts.push(row)}addGrid(g,pts,'visor',false);
    }
  {const arc=(y,rx,rz,t0,n=10)=>{const p=[];for(let i=0;i<=n;i++){const t=mix(-t0,t0,i/n);p.push([.02+Math.cos(t)*rx,y-(1-Math.cos(t))*-.012,Math.sin(t)*rz])}return p};const r=.0078,sg=Q.lvl>1?6:4;
    tube(g,arc(1.885,.178,.137,1.35),r*1.15,sg,'mask',hw);tube(g,arc(1.845,.188,.137,1.28),r,sg,'mask',hw);tube(g,arc(1.805,.182,.128,1.2),r,sg,'mask',hw);tube(g,arc(1.772,.158,.105,1.05),r,sg,'mask',hw);
    for(const t of[-.26,.26,-.8,.8]){const c=Math.cos(t),q=Math.sin(t);tube(g,[[.02+c*.178,1.888,q*.137],[.02+c*.188,1.845,q*.137],[.02+c*.182,1.805,q*.128],[.02+c*.158,1.772,q*.105]],r,sg,'mask',hw)}}
  {const pts=[];for(let i=0;i<=5;i++){const t=i/5*PI,row=[];for(let j=0;j<=8;j++){const a=j/8*2*PI;row.push({p:[.108+Math.sin(a)*Math.sin(t)*.032,1.782+Math.cos(t)*.03,Math.cos(a)*Math.sin(t)*.036],w:hw})}pts.push(row)}addGrid(g,pts,'strap',true)}
  for(const s of[-1,1])tube(g,[[.105,1.786,.03*s],[.06,1.8,.095*s],[.03,1.835,.127*s]],.007,4,'strap',hw);
  const G_=new T3.BufferGeometry(),F=(a,n)=>new T3.Float32BufferAttribute(a,n);G_.setAttribute('position',F(g.p,3));G_.setAttribute('normal',F(g.n,3));G_.setAttribute('uv',F(g.u,2));G_.setAttribute('color',F(g.c,3));G_.setAttribute('skinIndex',new T3.Uint16BufferAttribute(g.si,4));G_.setAttribute('skinWeight',F(g.sw,4));G_.setIndex(g.ix);return G_}

// ================= UNIFORM TEXTURES =================
const mixHex=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),k)).toString(16).padStart(2,'0')).join('');
function paintKit(t,home,p,role,sz){const pal=palFor(t,home,p.skin??0),num=String(p.num??''),name=lastNameOf(p.name||'').toUpperCase();
  return canv(sz,sz,(g,W)=>{const rg=k=>AT[k].map(v=>v*W),fill=(k,c)=>{const q=rg(k);g.fillStyle=c;g.fillRect(q[0]-1,q[1]-1,q[2]+2,q[3]+2)};
    g.fillStyle=pal.jer;g.fillRect(0,0,W,W);fill('jer',pal.jer);
    const jw=W,jh=W*.5,trim=home?t.c2:t.c1;
    // side panels, collar, hem
    for(const u of[0,.5,1]){const gr=g.createLinearGradient((u-.05)*jw,0,(u+.05)*jw,0);gr.addColorStop(0,pal.jer);gr.addColorStop(.18,pal.jerS);gr.addColorStop(.82,pal.jerS);gr.addColorStop(1,pal.jer);g.fillStyle=gr;g.fillRect((u-.05)*jw,jh*.3,.1*jw,jh*.7)}
    g.fillStyle=trim;g.fillRect(0,0,jw,jh*.05);
    // shoulder stripes over the pads
    g.fillStyle=trim;g.fillRect(0,jh*.115,jw,jh*.022);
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
      if(h%3===0){g.fillStyle=pick(['#f4f4f4',t.c1,'#15151a']);g.fillRect(q[0],q[1]+q[3]*.46,q[2],q[3]*.44)}// arm sleeve
      else if(h%3===1){g.fillStyle='#f4f4f4';g.fillRect(q[0],q[1]+q[3]*.84,q[2],q[3]*.1);g.fillStyle='#141418';g.fillRect(q[0],q[1]+q[3]*.48,q[2],q[3]*.05)}
      else for(let i=0;i<9;i++){g.strokeStyle='rgba(30,26,30,.35)';g.lineWidth=W*.0022;g.beginPath();const x=q[0]+q[2]*Math.random(),y=q[1]+q[3]*(.28+Math.random()*.3);g.arc(x,y,q[2]*.04,Math.random()*6,Math.random()*6+2);g.stroke()}}
    const lin=['LT','LG','C','RG','RT','DT1','DT2'].includes(role);
    fill('glove',lin?'#d9dbdf':hashS(num+role)%2?'#f0f0f0':t.c1);{const q=rg('glove');g.fillStyle=t.c2;g.fillRect(q[0],q[1]+q[3]*.05,q[2],q[3]*.12)}
    fill('shoe',home?'#16171b':'#eceef0');{const q=rg('shoe');g.fillStyle=t.c2;g.fillRect(q[0]+q[2]*.1,q[1]+q[3]*.3,q[2]*.8,q[3]*.07);g.fillStyle='#0c0c0f';g.fillRect(q[0],q[1]+q[3]*.88,q[2],q[3]*.12)}
    fill('mask',shade(t.c2,-.1)==='#ffffff'?'#c9ced6':hashS(t.abbr)%2?'#23252c':'#c4c9d1');fill('visor','#0b0d12');fill('strap','#efefef');fill('dark','#0b0b0e');fill('face',pal.skinS);fill('belt','#16161a')})}
let MAPS=null;
function sharedMaps(){if(MAPS)return MAPS;const n=512,h=new Float32Array(n*n);sd=11;
  const reg=(k,f)=>{const a=AT[k].map(v=>Math.round(v*n));for(let y=a[1];y<a[1]+a[3];y++)for(let x=a[0];x<a[0]+a[2];x++)h[y*n+x]=f(x-a[0],y-a[1],a[2],a[3])};
  const fr=[];for(let i=0;i<26;i++)fr.push([sr()*n,(.3+sr()*.7)*n*.5,8+sr()*18,30+sr()*70,(sr()-.5)*1.1,.5+sr()]);
  const folds=(x,y)=>{let v=0;for(const f of fr){let dx=x-f[0];if(dx>n/2)dx-=n;if(dx<-n/2)dx+=n;const dy=y-f[1],c=Math.cos(f[4]),s=Math.sin(f[4]),u=(dx*c+dy*s)/f[2],w=(-dx*s+dy*c)/f[3],q=u*u+w*w;if(q<4)v+=Math.exp(-q*1.6)*f[5]*(sr>0?1:1)*Math.cos(u*2.2)}return v};
  reg('jer',(x,y)=>folds(x,y)*2.6+((x%3===0||y%3===0)?.0:.32));
  reg('pant',(x,y,w,q)=>Math.sin(y*.35+Math.sin(x*.11)*2)*.35*(y>q*.55?1.5:.5)+((x+y)%3===0?0:.18)+Math.exp(-(((y/q-.72)/.09)**2)-(((x/w-.25)/.12)**2))*7);
  reg('sock',(x)=>(x%4<2?.35:0));reg('slv',(x,y)=>Math.sin(x*.23+y*.1)*.9+((x%3===0||y%3===0)?0:.3));reg('arm',(x,y,w,q)=>Math.sin(x/w*6.28*2)*1.2*Math.sin(y/q*6)+sr()*.12);reg('glove',(x,y)=>((x>>2)+(y>>2))%2?.4:0);reg('helm',()=>0);
  const nc=canv(n,n,g=>{const im=g.createImageData(n,n),d=im.data;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=h[y*n+x],b=h[y*n+Math.min(n-1,x+1)],c=h[Math.min(n-1,y+1)*n+x];let nx=(a-b)*.5,ny=(c-a)*.5,nz=1;const l=Math.hypot(nx,ny,nz),i=(y*n+x)*4;d[i]=(nx/l*.5+.5)*255;d[i+1]=(ny/l*.5+.5)*255;d[i+2]=(nz/l*.5+.5)*255;d[i+3]=255}g.putImageData(im,0,0)});
  // roughness in G, metalness in B
  const rc=canv(256,256,(g,W)=>{const f=(k,r,m)=>{const a=AT[k].map(v=>v*W);g.fillStyle=`rgb(0,${Math.round(r*255)},${Math.round(m*255)})`;g.fillRect(a[0]-.5,a[1]-.5,a[2]+1,a[3]+1)};f('jer',.72,0);f('helm',.17,.12);f('pant',.5,0);f('sock',.85,0);f('slv',.7,0);f('arm',.44,0);f('glove',.6,0);f('shoe',.32,0);f('mask',.3,.55);f('visor',.05,.35);f('strap',.55,0);f('dark',.95,0);f('face',.5,0);f('belt',.4,0)});
  return MAPS={n:tex(nc,false),r:tex(rc,false)}}
const KIT=new Map();
function kitMat(t,home,p,role){const k=[t.abbr,t.c1,t.c2,home?1:0,p.num,p.name,p.skin].join('|');let m=KIT.get(k);if(m)return m;const Mp=sharedMaps(),map=tex(paintKit(t,home,p,role,Q.lvl>1?1024:512));
  m=new T3.MeshStandardMaterial({color:0xd2d2d2,map,normalMap:Mp.n,normalScale:new T3.Vector2(.85,.85),roughnessMap:Mp.r,metalnessMap:Mp.r,roughness:1,metalness:1,vertexColors:true,skinning:true,envMapIntensity:S.envI||.7});
  // light wraps onto the edges like a broadcast camera shooting into stadium lights
  m.onBeforeCompile=s=>{s.uniforms.uRim=S.uRim;s.fragmentShader='uniform vec3 uRim;\n'+s.fragmentShader.replace('#include <dithering_fragment>','').replace('#include <tonemapping_fragment>','{float rf=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.5);gl_FragColor.rgb+=uRim*rf*(.3+.7*clamp(normal.y,0.,1.));}\n#include <tonemapping_fragment>')};
  KIT.set(k,m);return m}
// ================= PLAYERS: skeleton, procedural animation, arm IK =================
const BODY=[];
const LINE=new Set(['LT','LG','C','RG','RT','DT1','DT2']),MIDS=new Set(['TE','DE1','DE2','LB1','LB2','LB3','RB','QB']);
class Actor{
  constructor(role){this.role=role;this.kind=LINE.has(role)?2:MIDS.has(role)?1:0;const geo=BODY[this.kind]||(BODY[this.kind]=buildBody(this.kind));
    this.root=new T3.Group();this.b=BPOS.map(()=>new T3.Bone());BPOS.forEach((p,i)=>{const q=BPAR[i];if(q<0){this.root.add(this.b[i]);this.b[i].position.set(...p)}else{const o=BPOS[q];this.b[q].add(this.b[i]);this.b[i].position.set(p[0]-o[0],p[1]-o[1],p[2]-o[2])}});
    if(this.kind)for(const[k,s]of[[B.LU,-1],[B.RU,1]])this.b[k].position.z+=s*[0,.0216,.053][this.kind];
    this.mesh=new T3.SkinnedMesh(geo,new T3.MeshBasicMaterial({visible:false}));this.mesh.castShadow=true;this.mesh.receiveShadow=true;this.mesh.frustumCulled=false;this.root.add(this.mesh);
    // bind in the untouched rest pose
    this.root.updateMatrixWorld(true);this.mesh.bind(new T3.Skeleton(this.b));SC.add(this.root);
    this.c=new Float32Array(24);this.t=new Float32Array(24);this.ph=Math.random()*6;this.yaw=0;this.fall=0;this.fdir=1;this.froll=0;this.px=null;this.pz=0;this.spd=0;this.hy=1;this.ik=[0,0];this.e=null;this.seed=Math.random();this.vx=0;this.vz=0;this.down0=false;this.lat=0}
  bind(e){const t=e.side==='O'?G.userT:G.oppT,home=e.side==='O'?G.userHome:!G.userHome;this.mesh.material=kitMat(t,home,e.p||{},this.role);
    const h=(typeof phys==='function'&&e.p?phys(e.p,ROLEGRP[this.role]).ht:73)||73;this.size=cl(h/73.5,.92,1.09);
    if(!this.e||Math.hypot(e.x-(this.px??1e9),e.y-this.pz)>3){this.px=e.x;this.pz=e.y;this.yaw=e.side==='O'?0:PI;this.fall=0;this.spd=0;this.snapPose=true}this.e=e}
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
function animate(a,dt,tm){const e=a.e,c=a.c,t=a.t,home=e.side==='O'?0:PI;
  let[nm_,fr]=e.fxPose?[e.fxPose,e.fxFr||0]:poseOf(e);const ph=G.phase;
  // free blockers set up a step deeper in front of you so they don't stand in your facemask (picture only)
  {const f=ph==='live'&&e.side==='O'&&!e.eng&&e!==G.qb&&G.qb.hasBall&&G.play&&G.play.kind==='pass'&&!e.wps&&Math.abs(e.y-G.qb.y)<2.6?cl(3.6-(e.x-G.qb.x),0,2.2):0;a.ox=(a.ox||0)+(f-(a.ox||0))*damp(5,dt)}
  const x=e.x+(e.fxOX||0)/9+a.ox,z=e.y;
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
  const cyc=1.25+sp*.37;a.ph+=(back?-1:1)*Math.hypot(dx,dz)/cyc*2*PI;if(sp<.3&&nm_==='block')a.ph+=dt*9;
  let down=nm_==='down',ikL=0,ikR=0,TL=null,TR=null;const mv=isC&&ph==='run'&&G.mv&&typeof mvActive==='function'&&mvActive()?G.mv:null;
  const skill=['WR1','WR2','WR3','CB1','CB2'].includes(a.role);
  if(down){}
  else if(nm_==='stance'&&(ph==='pre'||ph==='set'))poseStance(t,e.side==='O',a.seed);
  else if((ph==='pre'||ph==='set')&&e===qb){poseIdle(t,tm,a.seed,false);put(t,P_.RA,.75,.12,.7,1.25);put(t,P_.LA,.75,.12,.7,1.25);put(t,P_.RL,.3,.16,.5,0);put(t,P_.LL,.2,.16,.45,0)}
  else if((ph==='pre'||ph==='set')&&skill&&e.side==='O'){poseIdle(t,tm,a.seed,false);t[1]=.22;put(t,P_.RL,-.38,.06,.3,-.4);put(t,P_.LL,.5,.06,.62,0);put(t,P_.RA,.3,.12,.2,.7);put(t,P_.LA,-.15,.12,.2,.6)}
  else if((ph==='pre'||ph==='set')&&e.role==='RB'){poseIdle(t,tm,a.seed,true);t[1]=.6;put(t,P_.RA,.45,.2,.2,.35);put(t,P_.LA,.45,.2,.2,.35)}
  else if(nm_==='block'){const s=Math.sin(a.ph);poseIdle(t,tm,a.seed,true);t[1]=.38;t[4]=.08*s;put(t,P_.RL,.55+.3*s,.2,.95+.25*Math.max(0,Math.cos(a.ph)),0);put(t,P_.LL,.55-.3*s,.2,.95+.25*Math.max(0,-Math.cos(a.ph)),0);
    const o=e.eng&&(e.eng.o===e||e.eng.dbl===e?e.eng.d:e.eng.o),oa=o&&S.act[o.role];if(oa){const f=Math.cos(oa.yaw),q=Math.sin(oa.yaw),h=1.38*oa.size*.93+.05*Math.sin(a.ph*.5+a.seed*6);TL=[o.x+f*.2+Math.sin(a.yaw)*.16,h,o.y+q*.2-Math.cos(a.yaw)*.16];TR=[o.x+f*.2-Math.sin(a.yaw)*.16,h,o.y+q*.2+Math.cos(a.yaw)*.16];ikL=ikR=1}}
  else if(nm_==='lunge'){poseRun(t,a.ph,7);t[1]=.95;t[2]=.2;put(t,P_.RA,1.35,.35,.2,.3);put(t,P_.LA,1.35,.35,.2,.3);const ca=G.carrier;if(ca&&ca!==e&&Math.hypot(ca.x-e.x,ca.y-e.y)<2){TL=[ca.x,.95,ca.y-.18];TR=[ca.x,.95,ca.y+.18];ikL=ikR=.9}}
  else if(nm_==='hurdle'||mv&&mv.type==='hurdle'){put(t,0,0,.3,.12,.1,0,0,0,0);put(t,P_.RL,1.5,.1,1.35,.3);put(t,P_.LL,-.5,.25,1.5,-1.2);put(t,P_.LA,.9,1,.1,.5);put(t,P_.RA,.2,.2,1.1,1.95)}
  else if(['run','carry','stiff','onehand','stumble','catch','hold','ready','stance','block','throw0','throw1'].includes(nm_)||!nm_){
    if(sp>.55){poseRun(t,a.ph,back?Math.min(sp,4):sp,isC);if(back){t[1]=.42;t[P_.RA]=t[P_.LA]=.5}
      if(ph==='live'&&e.side==='D'&&!e.rush&&sp<5.6&&!back)t[1]=.35}
    else poseIdle(t,tm,a.seed,(nm_==='ready'||nm_==='stance'||e.side==='D')&&ph!=='dead'&&ph!=='wait');
    if(nm_==='stance'&&e.wind>0){t[1]=.62;put(t,P_.RA,.8,.55,.1,.7);put(t,P_.LA,.8,.55,.1,.7)}
    if(nm_==='stumble'){t[1]=.7;put(t,P_.LA,.9,1.1,0,.3)}
    if(isC||(e===qb&&e.hasBall)){put(t,P_.RA,-.02-.12*Math.sin(a.ph),.2,1.25,2.02);if(e===qb&&!isC){put(t,P_.RA,.55,.12,.85,1.8);put(t,P_.LA,.55,.12,.85,1.8)}}
    if(e===qb&&(nm_==='throw0')){put(t,P_.RA,.4,1.45,-.9,1.9);put(t,P_.LA,1.2,.3,.2,.4);t[4]=-.7}
    if(nm_==='throw1'){put(t,P_.RA,1.5,.2,.3,.35);put(t,P_.LA,-.2,.3,.4,1.6);t[4]=.55;t[1]=.25}
    if(mv&&mv.type==='juke')t[5]=-(mv.dir||1)*.42;
    if(mv&&mv.type==='stiff'||nm_==='stiff'){const th=G.threat&&G.threat.d||(typeof nearest==='function'&&nearest(G.ents.filter(d=>d.side==='D'&&d.down<=0),e));if(th&&Math.hypot(th.x-e.x,th.y-e.y)<3){TL=[th.x,1.55,th.y];ikL=1}else put(t,P_.LA,1.4,.4,0,.1)}
    if(air&&(e===G.ball.rec||(e.side==='D'&&!e.rush&&Math.hypot(e.x-G.ball.x1,e.y-G.ball.y1)<2.2))){const left=ballCT(G.ball)-G.ball.t;if(left<.42){const b=S.ballP,k=sm(.42,.12,left);TL=[b.x,b.y,b.z-.1];TR=[b.x,b.y,b.z+.1];ikL=k;ikR=k;t[P_.hp]=-.3}}
  }else{poseFrom2D(t,nm_,fr);if(isC&&!(G.celeb&&G.celeb.spiked)&&!['throw0','throw1','celebrate'].includes(nm_)&&poseData(nm_,fr).ball==null&&sp>.5)put(t,P_.RA,-.02,.2,1.25,2.02)}
  // lateral lean into cuts
  {const la=(-Math.sin(a.yaw)*a.vx+Math.cos(a.yaw)*a.vz);a.lat+=(cl(angD(a.yaw,yt)*.5+(back?0:la*.03),-.35,.35)*Math.min(1,sp/5)-a.lat)*damp(8,dt);t[5]+=a.lat}
  // falling: the hit direction decides whether he goes down on his back or his chest
  if(down&&!a.down0){a.down0=true;const tk=G.tk,big=tk&&tk.c===e&&(tk.type==='bighit'||tk.type==='wrap'),sk=e===qb&&G.result&&G.result.kind==='sack';a.fdir=big||sk?-1:tk&&(tk.c===e||tk.d===e)?1:(e.launch||e.flyT>0||Math.random()<.45)?-1:1;a.froll=(Math.random()-.5)*.9;for(let i=8;i<24;i++)a['s'+i]=Math.random()}
  if(!down)a.down0=false;
  a.fall+=((down?1:0)-a.fall)*damp(down?9.5:3.2,dt);if(a.fall<.004)a.fall=0;const f=a.fall;
  if(down){const s=k=>a['s'+k]??.5;put(t,0,0,.05,.05,0,a.froll*.5,0,a.fdir>0?.2:-.1,a.froll);put(t,P_.RA,a.fdir>0?1.4+s(8):-.3+s(8),.6+s(9)*.7,.2,.3+s(10)*1.2);put(t,P_.LA,a.fdir>0?1.4+s(11):-.3+s(11),.6+s(12)*.7,.2,.3+s(13)*1.2);put(t,P_.RL,.1+s(14)*.5,.2,.2+s(15)*.9,-.6);put(t,P_.LL,.05+s(16)*.4,.25,.15+s(17)*.8,-.6);if(isC){put(t,P_.RA,.3,.2,1.2,2.0)}}
  const run=sp>2&&!down,k=a.snapPose?1:damp(run?26:13,dt);a.snapPose=false;for(let i=0;i<24;i++)c[i]+=(t[i]-c[i])*k;
  a.ik[0]+=(ikL-a.ik[0])*damp(16,dt);a.ik[1]+=(ikR-a.ik[1])*damp(16,dt);if(TL)a.TL=TL;if(TR)a.TR=TR;
  // root
  const b=a.b,scl=a.size*(1+((e.scl||1)-1)*.45),drop=o=>.44*Math.cos(c[o])*Math.cos(c[o+1])+.43*Math.cos(c[o]-c[o+2])*Math.cos(c[o+1])+.105;
  let hy=Math.max(drop(P_.RL),drop(P_.LL))+(run?.035*Math.abs(Math.sin(a.ph)):0);a.hy+=(hy-a.hy)*damp(24,dt);
  const lift=((e.z||0)+(e.fxZ||0))*.078,rot=(e.rot||0)+(e.fxRot||0);
  a.root.position.set(x,lift,z);a.root.scale.setScalar(scl);
  let yaw=a.yaw;if(mv&&mv.type==='spin')yaw+=cl((G.runT-mv.t0)/MV.spin,0,1)*2*PI*(a.seed>.5?1:-1);
  _q.setFromAxisAngle(_v.set(0,1,0),-yaw);if(rot){_q2.setFromAxisAngle(_v.set(0,0,1),-rot);_q.premultiply(_q2);const o=.95*scl;_v2.set(0,o,0).applyQuaternion(_q2);a.root.position.x-=_v2.x;a.root.position.y+=o-_v2.y}a.root.quaternion.copy(_q);
  const flat=f*f*(3-2*f),pel=-c[1]*(1-flat)-flat*a.fdir*PI/2;b[0].position.y=mix(a.hy+.03,a.fdir>0?.2:.215,flat)+Math.sin(f*PI)*.08;b[0].position.x=a.fdir*flat*.35;
  const E=(i,X,Y,Z)=>b[i].quaternion.setFromEuler(_e.set(X,Y,Z,'ZYX'));
  E(0,-c[5]*.6+flat*a.froll*.5,c[4]*-.35,pel);E(1,-c[5]*.4,c[4]*.45,-c[2]);E(2,0,c[4]*.75,-c[3]);
  const up=(c[1]+c[2]+c[3])*(1-flat);E(3,0,c[7]*.4,up*.4);E(4,0,c[7]*.6-c[4]*.6,up*.48-c[6]);
  for(const[o,s,U,F]of[[P_.LA,-1,B.LU,B.LF],[P_.RA,1,B.RU,B.RF]]){b[U].quaternion.setFromAxisAngle(_v.set(0,0,1),c[o]+up*.0);_q.setFromAxisAngle(_v.set(1,0,0),-c[o+1]*s);b[U].quaternion.multiply(_q);_q.setFromAxisAngle(_v.set(0,1,0),c[o+2]*s);b[U].quaternion.multiply(_q);E(F,0,0,c[o+3])}
  const pg=flat>.5?0:pel;for(const[o,s,T,SH,FT_]of[[P_.LL,-1,B.LT,B.LS,B.LFt],[P_.RL,1,B.RT,B.RS,B.RFt]]){b[T].quaternion.setFromAxisAngle(_v.set(0,0,1),c[o]-pg*(1-flat));_q.setFromAxisAngle(_v.set(1,0,0),-c[o+1]*s);b[T].quaternion.multiply(_q);E(SH,0,0,-c[o+2]);E(FT_,0,0,c[o+3]-(c[o]-c[o+2]))}
  if(a.ik[0]>.01&&a.TL)armIK(a,-1,...a.TL,a.ik[0]*(1-flat));if(a.ik[1]>.01&&a.TR)armIK(a,1,...a.TR,a.ik[1]*(1-flat));
}
// ================= WORLD: field, stadium, crowd, sky, light =================
const TODS={
  night:{key:[-46,62,-30],keyC:0xf4f8ff,keyI:1.5,fill:[55,48,62],fillC:0xdfe9ff,fillI:.42,sky:0xb9cdf2,gnd:0x2c4320,hemi:.34,top:'#04060d',mid:'#0b1326',hor:'#25324e',fog:0x131c30,fogD:.0032,env:.62,rim:[.07,.085,.115],crowd:.5,exp:1.02,bloom:.55,lamp:1},
  dusk:{key:[95,26,-34],keyC:0xffb878,keyI:1.9,fill:[-50,50,50],fillC:0xa9bfff,fillI:.6,sky:0x9fb0e6,gnd:0x3a3f22,hemi:.36,top:'#16264f',mid:'#6a5a86',hor:'#ff9a5c',fog:0x7a627a,fogD:.0026,env:.85,rim:[.13,.08,.055],crowd:.62,exp:1.0,bloom:.5,lamp:.85},
  day:{key:[-30,70,-44],keyC:0xfff0d6,keyI:2.0,fill:[50,40,60],fillC:0xbfd6ff,fillI:.35,sky:0xbfdcff,gnd:0x51663a,hemi:.48,top:'#2a6fc4',mid:'#6fa9e4',hor:'#cfe4f5',fog:0xa9c3dc,fogD:.0019,env:.8,rim:[.04,.05,.06],crowd:.95,exp:.94,bloom:.28,lamp:.2}};
function skyTex(D){return tex(canv(512,512,(g,W,H_)=>{const l=g.createLinearGradient(0,0,0,H_);l.addColorStop(0,D.top);l.addColorStop(.3,D.mid);l.addColorStop(.5,D.hor);l.addColorStop(.52,D.hor);l.addColorStop(1,'#05070c');g.fillStyle=l;g.fillRect(0,0,W,H_);
  sd=5;if(D===TODS.night)for(let i=0;i<260;i++){g.fillStyle=`rgba(255,255,255,${.1+sr()*.5})`;g.fillRect(sr()*W,sr()*H_*.38,1,1)}
  else for(let c=0;c<16;c++){const x=sr()*W,y=H_*(.2+sr()*.24),n=26;for(let i=0;i<n;i++){const r=6+sr()*22,px=x+(sr()-.5)*120,py=y+(sr()-.5)*12;const q=g.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,D===TODS.dusk?'rgba(255,190,150,.11)':'rgba(255,255,255,.12)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(px-r,py-r,r*2,r*2)}}}))}
function grassTex(){return tex(canv(512,512,(g,W)=>{sd=3;g.fillStyle='#7c7c7c';g.fillRect(0,0,W,W);for(let i=0;i<15000;i++){const x=sr()*W,y=sr()*W,l=5+sr()*11,a=-PI/2+(sr()-.5)*1.7,v=60+sr()*150|0;g.strokeStyle=`rgba(${v},${v},${v*.86|0},.5)`;g.lineWidth=.7+sr()*1.1;for(const ox of x<16?[0,W]:x>W-16?[0,-W]:[0])for(const oy of y<16?[0,W]:y>W-16?[0,-W]:[0]){g.beginPath();g.moveTo(x+ox,y+oy);g.lineTo(x+ox+Math.cos(a)*l,y+oy+Math.sin(a)*l);g.stroke()}}
  for(let i=0;i<500;i++){g.fillStyle='rgba(20,18,14,.35)';g.fillRect(sr()*W,sr()*W,1.4,1.4)}}),false,true)}
function noiseTex(){return tex(canv(256,256,(g,W)=>{sd=9;const im=g.createImageData(W,W),d=im.data,o=[4,8,16,32].map(n=>{const a=[];for(let i=0;i<n*n;i++)a.push(sr());return[n,a]});for(let y=0;y<W;y++)for(let x=0;x<W;x++){let v=0,s=0;o.forEach(([n,a],k)=>{const u=x/W*n,w=y/W*n,x0=u|0,y0=w|0,fx=u-x0,fy=w-y0,q=(i,j)=>a[(j%n)*n+i%n],sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy),m=1/(k+1);v+=mix(mix(q(x0,y0),q(x0+1,y0),sx),mix(q(x0,y0+1),q(x0+1,y0+1),sx),sy)*m;s+=m});const i=(y*W+x)*4;d[i]=d[i+1]=d[i+2]=v/s*255;d[i+3]=255}g.putImageData(im,0,0)}),false,true)}
function buildFieldMesh(grp){const T=G.userHome?G.userT:G.oppT,U=S.fu={tG:{value:grassTex()},tN:{value:noiseTex()},uLos:{value:-50},uFd:{value:-50},uEz:{value:new T3.Color(T.c1).convertSRGBToLinear()},uT:{value:0}};
  const m=new T3.MeshStandardMaterial({color:0xffffff,roughness:.93,metalness:0,envMapIntensity:.25});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader=`varying vec3 vW;uniform sampler2D tG,tN;uniform float uLos,uFd,uT;uniform vec3 uEz;
float cov(float d,float w,float a){return clamp((w-abs(d))/a+.5,0.,1.)*min(1.,w*2./a);}
float band(float v,float a,float b,float w){return clamp((v-a)/w+.5,0.,1.)*clamp((b-v)/w+.5,0.,1.);}\n`+s.fragmentShader.replace('#include <map_fragment>',`
vec2 P=vW.xz;vec2 aa=max(fwidth(P),vec2(.002));float dist_=length(vViewPosition);
float n1=texture2D(tN,P*.021).r,n2=texture2D(tN,P*.11+.3).r;
float gA=texture2D(tG,P*.62).r,gB=texture2D(tG,vec2(P.y,-P.x)*.173+.4).r,gC=texture2D(tG,P*.047+.2).r;
float gd=mix(clamp((gA-.49)*1.9+.49,0.,1.)*.68+gB*.32,.49,smoothstep(8.,48.,dist_)*.72);gd=mix(gd,gC,.22);
float st=mod(floor(P.x/5.),2.);float inF=band(P.x,0.,120.,aa.x)*band(P.y,0.,53.33,aa.y);
vec3 gr=mix(vec3(.020,.052,.012),vec3(.050,.108,.026),gd*1.25);gr*=mix(.76,1.16,st*inF+(1.-inF)*.35);gr*=.72+.56*n1;gr=mix(gr,gr*vec3(1.22,1.08,.8),smoothstep(.52,.78,n2)*.5);
float mid=1.-smoothstep(3.,13.,abs(P.y-26.67));gr=mix(gr,vec3(.075,.085,.035)*(.6+.8*gd),mid*smoothstep(.5,.75,n2*.6+n1*.4)*.35);
float ez=inF*(1.-band(P.x,10.,110.,aa.x));float wear=smoothstep(.16,.44,gd+n2*.22);
gr=mix(gr,uEz*(.5+.95*gd),ez*.86*wear);
float L=0.;float fx=mod(P.x+2.5,5.)-2.5;float inP=band(P.x,9.9,110.1,aa.x)*band(P.y,0.,53.33,aa.y);
L=max(L,cov(fx,.058,aa.x)*inP);L=max(L,cov(P.x-10.,.12,aa.x)*inF);L=max(L,cov(P.x-110.,.12,aa.x)*inF);
float t1=mod(P.x+.5,1.)-.5;float tk=cov(t1,.055,aa.x)*inP;float hz=max(max(cov(P.y-23.58,.34,aa.y),cov(P.y-29.75,.34,aa.y)),max(cov(P.y-.9,.34,aa.y),cov(P.y-52.43,.34,aa.y)));L=max(L,tk*hz);
float bord=band(P.x,-2.,122.,aa.x)*band(P.y,-2.,55.33,aa.y)*(1.-inF);L=max(L,bord);
gr=mix(gr,vec3(.46,.475,.46)*(.45+.95*gd),L*mix(.97,wear,.55));
float outB=1.-band(P.x,-2.,122.,aa.x)*band(P.y,-2.,55.33,aa.y);gr=mix(gr,gr*.62,outB);
float a1=cov(P.x-uLos,.09,aa.x)*step(0.,P.y)*step(P.y,53.33),a2=cov(P.x-uFd,.1,aa.x)*step(0.,P.y)*step(P.y,53.33);
gr=mix(gr,vec3(.03,.16,.85),a1*.85);gr=mix(gr,vec3(.95,.62,.02),a2*.9);totalEmissiveRadiance+=vec3(.0,.05,.4)*a1+vec3(.4,.24,.0)*a2;
diffuseColor.rgb=gr;`)};
  const g=new T3.PlaneGeometry(190,120);g.rotateX(-PI/2);const f=new T3.Mesh(g,m);f.position.set(FCX,0,FCZ);f.receiveShadow=true;grp.add(f);
  // painted numbers, end zone words, midfield mark
  const paint=(w,h,W_,H_,fn)=>{const t=tex(canv(W_,H_,(c)=>{fn(c);c.globalCompositeOperation='destination-out';sd=21;for(let i=0;i<W_*H_/260;i++){c.fillStyle=`rgba(0,0,0,${sr()*.42})`;c.fillRect(sr()*W_,sr()*H_,1+sr()*2,2+sr()*5)}}));const o=new T3.Mesh(new T3.PlaneGeometry(w,h).rotateX(-PI/2),new T3.MeshStandardMaterial({map:t,color:0x8c8c8c,transparent:true,roughness:.95,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,envMapIntensity:.2}));o.receiveShadow=true;o.position.y=.006;grp.add(o);return o};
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
 float f=1.-exp(-uFD*uFD*vD*vD);c=mix(c,uFog,f);c+=vec3(3.)*vF;gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
}`});const o=new T3.Mesh(g,m);o.frustumCulled=false;grp.add(o)}
function boardTex(){const H=G.userHome?G.userT:G.oppT,A=G.userHome?G.oppT:G.userT;return tex(canv(2048,64,(g,W,h)=>{g.fillStyle=shade(H.c1,-.45);g.fillRect(0,0,W,h);const it=[[(H.name||'')+'',H.c1,H.c2],['MAKE SOME NOISE','#0b0d14','#ffd23f'],[(H.city||'').toUpperCase(),H.c2,H.c1],['GRIDIRON','#e9ecef','#14161c'],['17 & 0','#0b0d14','#ffffff']];let x=0,w=W/it.length;it.forEach(([t,b,c])=>{g.fillStyle=b;g.fillRect(x,0,w,h);g.fillStyle=c;g.font=`800 50px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(t).toUpperCase(),x+w/2,h/2+3,w-24);x+=w});g.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<W;i+=4)g.fillRect(i,0,1,h);for(let i=0;i<h;i+=4)g.fillRect(0,i,W,1)}),true,true)}
function buildStadium3(grp,D){const n=160,lam=(c,o={})=>new T3.MeshStandardMaterial(Object.assign({color:new T3.Color(c).convertSRGBToLinear(),roughness:.9,metalness:0,side:T3.DoubleSide,envMapIntensity:.3},o)),add=(g,m,sh)=>{const o=new T3.Mesh(g,m);if(sh)o.receiveShadow=true;grp.add(o);return o};
  const con=lam(0x23262e),dk=lam(0x14161c),H=G.userHome?G.userT:G.oppT;
  const bt=S.bt=boardTex(),led=S.led=new T3.MeshBasicMaterial({map:bt,side:T3.DoubleSide,color:D.lamp>.5?0xffffff:0xbbbbbb});
  // field wall with LED ribbon, lower bowl, suites, upper bowl, canopy
  add(strip(0,0,0,.35,n,1),lam(H.c1,{roughness:.6}));add(strip(0,.35,0,1.25,n,7),led);add(strip(0,1.25,.7,1.3,n,1),con);
  add(strip(.7,1.3,28,15.2,n,1),con);
  const glass=new T3.MeshBasicMaterial({map:tex(canv(1024,64,(g,W,h)=>{g.fillStyle='#0a0c12';g.fillRect(0,0,W,h);sd=31;for(let x=0;x<W;x+=16){const l=g.createLinearGradient(0,0,0,h);const v=sr();l.addColorStop(0,`rgba(255,${190+v*40|0},${120+v*60|0},${.35+v*.5})`);l.addColorStop(1,`rgba(120,80,40,${.3+v*.3})`);g.fillStyle=l;g.fillRect(x+1,6,14,h-12);if(v>.35){g.fillStyle='rgba(10,8,8,.8)';const q=x+3+v*6;g.beginPath();g.arc(q,30,3,0,7);g.fill();g.fillRect(q-4,33,8,30)}}}),true,true),side:T3.DoubleSide});glass.map.repeat.set(1,1);
  add(strip(28,15.2,28,18.4,n,10),glass);add(strip(28,18.4,21,19.2,n,1),dk);add(strip(21,19.2,21,20.7,n,8),led);add(strip(21,20.7,21.6,21,n,1),con);
  add(strip(21.6,21,50,42,n,1),con);add(strip(50,42,52,52,n,1),dk);add(strip(52,52,24,49,n,1),lam(0x2b2f38));add(strip(24,49,24,50.4,n,1),lam(0xc9ced8,{emissive:0x3a4256,emissiveIntensity:D.lamp}));add(strip(24,50.4,52,53.2,n,1),dk);
  // seats
  const seats=[],row=(o,y,gap)=>{const m=Math.max(8,ring(o,8).len/gap|0),p=ring(o,m);for(let i=0;i<m;i++){if(sr()<.05)continue;const a=i/m;/* aisles */if((i%26)<1)continue;const s=[p[i][0],y,p[i][1]];seats.push(s)}};
  sd=41;const st=Q.lvl>1?1:Q.lvl?1.35:2,gp=Q.lvl>1?.78:Q.lvl?.98:1.25;for(let r=0;r<30;r+=st)row(1.6+r*.88,1.88+r*.448,gp);for(let r=0;r<28;r+=st)row(22.8+r*.98,22.05+r*.725,gp*1.12);
  buildCrowd(grp,seats,D,false);
  // sidelines: players in kit, staff, photographers
  const sl=[],T1=G.userT,T2=G.oppT,col=x=>new T3.Color(x).convertSRGBToLinear();for(const[z,T]of[[-4.6,T1],[58,T2]])for(let i=0;i<54;i++){const s=[34+i*.98+sr()*.5,0,z+(z<0?-1:1)*sr()*2.4];s.col=col(sr()<.62?((T===G.userT)===G.userHome||T===G.oppT&&!G.userHome?T.c1:'#eceef0'):sr()<.5?'#1c1e25':T.c2);sl.push(s)}
  for(let i=0;i<26;i++){const e=i%2,s=[e?125+sr()*2:-5-sr()*2,0,6+sr()*42];if(Math.abs(s[2]-FCZ)<4)continue;s.col=col('#22242b');sl.push(s)}buildCrowd(grp,sl,Object.assign({},D,{crowd:D.crowd*1.5}),true);
  // lights
  const lamp=new T3.MeshBasicMaterial({color:0xffffff}),lg=tex(canv(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.12,'rgba(235,243,255,.75)');q.addColorStop(.4,'rgba(170,200,255,.16)');q.addColorStop(1,'rgba(120,160,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128)}));
  const lp=ring(23.8,24);for(let i=0;i<24;i++){const q=lp[i],o=new T3.Mesh(new T3.PlaneGeometry(6.4,1.1),lamp);o.position.set(q[0]-q[2]*.4,48.9,q[1]-q[3]*.4);o.lookAt(FCX,0,FCZ);grp.add(o);if(D.lamp>.3){const s=new T3.Sprite(new T3.SpriteMaterial({map:lg,blending:T3.AdditiveBlending,depthWrite:false,transparent:true,opacity:.62*D.lamp,fog:false}));s.scale.set(19,13,1);s.position.copy(o.position).lerp(new T3.Vector3(FCX,20,FCZ),.03);grp.add(s)}}
  // big screens behind each end zone
  S.jc=canv(768,288,()=>{});S.jt=tex(S.jc);for(const s of[-1,1]){const o=new T3.Mesh(new T3.PlaneGeometry(30,11.2),new T3.MeshBasicMaterial({map:S.jt}));o.position.set(FCX+s*(68+22),29,FCZ);o.rotation.y=-s*PI/2;grp.add(o);const f=new T3.Mesh(new T3.BoxGeometry(1,12.6,31.6),dk);f.position.set(FCX+s*(68+22.7),29,FCZ);grp.add(f)}
  // goal posts
  const yel=new T3.MeshStandardMaterial({color:new T3.Color(0xf2c21a).convertSRGBToLinear(),roughness:.35,metalness:.2});for(const s of[0,120]){const d=s?1:-1,x=s+d*.1,cy=(r,h)=>new T3.CylinderGeometry(r,r,h,12),P=(g,X,Y,Z,rx,rz)=>{const o=new T3.Mesh(g,yel);o.position.set(X,Y,Z);if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;o.castShadow=true;grp.add(o)};
    P(cy(.07,6.2),x,3.33,FCZ,PI/2);for(const z of[-3.08,3.08])P(cy(.05,10),x,8.33,FCZ+z);const c=new T3.CatmullRomCurve3([new T3.Vector3(x,3.33,FCZ),new T3.Vector3(x+d*.9,3.2,FCZ),new T3.Vector3(x+d*1.9,2.3,FCZ),new T3.Vector3(x+d*2,0,FCZ)]);P(new T3.TubeGeometry(c,18,.09,10),0,0,0);const pad=new T3.Mesh(cy(.28,2.2),lam(H.c1,{roughness:.5}));pad.position.set(x+d*2,1.1,FCZ);pad.castShadow=true;grp.add(pad)}
  const pm=new T3.MeshStandardMaterial({color:new T3.Color(0xff5a14).convertSRGBToLinear(),roughness:.6});for(const x of[-.05,10,110,120.05])for(const z of[-.1,53.43]){const o=new T3.Mesh(new T3.BoxGeometry(.12,.5,.12),pm);o.position.set(x,.25,z);o.castShadow=true;grp.add(o)}
}
function paintJumbo(){const c=S.jc.getContext('2d'),W=768,h=288,A=G.userHome?G.oppT:G.userT,H=G.userHome?G.userT:G.oppT,as=G.userHome?G.so:G.su,hs=G.userHome?G.su:G.so;c.fillStyle='#05070c';c.fillRect(0,0,W,h);[[A,as,0],[H,hs,W/2]].forEach(([T,s,x])=>{const l=c.createLinearGradient(x,0,x+W/2,h);l.addColorStop(0,T.c1);l.addColorStop(1,shade(T.c1,-.6));c.fillStyle=l;c.fillRect(x+6,6,W/2-12,h-70);c.fillStyle=T.c2;c.textAlign='center';c.textBaseline='middle';c.font=`800 74px ${FONT}`;c.fillText(T.abbr,x+W/8+14,110);c.fillStyle='#fff';c.font=`800 170px ${FONT}`;c.fillText(String(s),x+W*.34,126)});c.fillStyle='#ffd23f';c.font=`700 52px ${FONT}`;c.fillText(`${$('#qq').textContent}   ${$('#cc').textContent}   ${$('#dd').textContent}`,W/2,h-28);c.fillStyle='rgba(0,0,0,.2)';for(let i=0;i<h;i+=4)c.fillRect(0,i,W,1.4);S.jt.needsUpdate=true}
function buildEnv(D){const s=new T3.Scene();s.background=new T3.Color(D.mid).convertSRGBToLinear();const box=(x,y,z,w,h,d,c,k)=>{const m=new T3.Mesh(new T3.BoxGeometry(w,h,d),new T3.MeshBasicMaterial({color:new T3.Color(c).multiplyScalar(k)}));m.position.set(x,y,z);s.add(m)};
  box(0,-8,0,60,1,60,0x2c5a22,.7);for(let i=0;i<12;i++){const a=i/12*2*PI;box(Math.cos(a)*22,11,Math.sin(a)*22,5,1.2,5,0xffffff,D.lamp*9+1);box(Math.cos(a)*25,3,Math.sin(a)*25,13,7,13,0x3a3f4c,.6)}const L=D.key;box(L[0]*.35,L[1]*.35,L[2]*.35,5,5,5,D.keyC,8);box(0,24,0,60,.5,60,new T3.Color(D.top).getHex(),1.4);
  const pg=new T3.PMREMGenerator(R),t=pg.fromScene(s,.03).texture;pg.dispose();return t}
// ================= FIRST PERSON: hands, ball, helmet camera =================
function ballGeo(){const pts=[];for(let i=0;i<=22;i++){const t=i/22,y=(t-.5)*.31,r=.0935*Math.pow(Math.max(0,1-Math.pow(Math.abs(t-.5)*2,2.05)),.72);pts.push(new T3.Vector2(Math.max(.0005,r),y))}return new T3.LatheGeometry(pts,28)}
function ballMat(){const m=tex(canv(1024,512,(g,W,H_)=>{g.fillStyle='#6b3216';g.fillRect(0,0,W,H_);sd=17;for(let i=0;i<9000;i++){const v=sr();g.fillStyle=v>.5?'rgba(150,82,44,.28)':'rgba(40,16,6,.3)';g.beginPath();g.arc(sr()*W,sr()*H_,1.3+sr()*1.4,0,7);g.fill()}g.strokeStyle='rgba(24,9,3,.8)';g.lineWidth=3;for(let k=0;k<4;k++){g.beginPath();g.moveTo(k*W/4,0);g.lineTo(k*W/4,H_);g.stroke()}
    g.fillStyle='#ece9e0';for(const y of[.165,.8])for(const x of[W*.0,W*.5])g.fillRect(x+W*.02,H_*y,W*.46,H_*.032);
    g.fillStyle='#f2efe6';g.fillRect(W*.25-3,H_*.33,6,H_*.34);for(let i=0;i<8;i++)g.fillRect(W*.25-20,H_*(.345+i*.0425),40,8)}));
  const n=tex(canv(256,256,(g,W)=>{g.fillStyle='rgb(128,128,255)';g.fillRect(0,0,W,W);sd=23;for(let i=0;i<2600;i++){const x=sr()*W,y=sr()*W;g.fillStyle='rgba(105,150,255,.6)';g.beginPath();g.arc(x-.6,y-.6,1.6,0,7);g.fill();g.fillStyle='rgba(152,104,255,.6)';g.beginPath();g.arc(x+.6,y+.6,1.4,0,7);g.fill()}}),false,true);n.repeat.set(3,2);
  return new T3.MeshStandardMaterial({map:m,normalMap:n,normalScale:new T3.Vector2(.55,.55),roughness:.52,envMapIntensity:.7})}
function buildHands(){const t=G.userT,p=t.roster.QB,pal=palFor(t,G.userHome,p.skin??0),g=new T3.Group(),std=(c,r=.6)=>new T3.MeshStandardMaterial({color:new T3.Color(c).convertSRGBToLinear(),roughness:r,envMapIntensity:.6});
  const cloth=tex(canv(128,128,(q,W)=>{q.fillStyle='rgb(128,128,255)';q.fillRect(0,0,W,W);for(let y=0;y<W;y+=4)for(let x=0;x<W;x+=4){q.fillStyle=(x+y)%8?'rgba(140,120,255,.8)':'rgba(116,138,255,.8)';q.fillRect(x,y,3,3)}}),false,true);cloth.repeat.set(4,4);
  const gm=std(G.userHome?'#b9bcc4':t.c1,.7),ga=std(t.c2,.5),sk=std(mixHex(pal.skin,'#a08a80',.3),.55),jr=std(pal.jer,.75),wr=std('#c4c6cc',.85);for(const m of[gm,jr,wr]){m.normalMap=cloth;m.normalScale=new T3.Vector2(.5,.5)}
  S.vmSkin=sk;S.vmWho='QB';const RB_=.0935,surf=(y,ang,o)=>{const r=RB_*Math.pow(Math.max(.02,1-Math.pow(Math.abs(y)/.155,2.05)),.72)+o;return new T3.Vector3(Math.cos(ang)*r,y,Math.sin(ang)*r)};
  const tb=(pts,r0,r1,m,par,seg=16)=>{const c=new T3.CatmullRomCurve3(pts),N=seg,rs=10,pos=[],ix=[],fr=c.computeFrenetFrames(N,false),v=new T3.Vector3();for(let i=0;i<=N;i++){const q=c.getPointAt(i/N),k=i/N,kn=1+.1*Math.exp(-(((k-.34)/.07)**2))+.09*Math.exp(-(((k-.67)/.06)**2)),r=mix(r0,r1,k)*(k>.93?Math.sqrt(Math.max(.02,1-((k-.93)/.075)**2)):1)*(par===undefined?1:kn);for(let j=0;j<=rs;j++){const a=j/rs*2*PI;v.copy(fr.normals[i]).multiplyScalar(Math.cos(a)*r).addScaledVector(fr.binormals[i],Math.sin(a)*r).add(q);pos.push(v.x,v.y,v.z);if(i<N&&j<rs){const b=i*(rs+1)+j;ix.push(b,b+1,b+rs+1,b+1,b+rs+2,b+rs+1)}}}const G_=new T3.BufferGeometry();G_.setAttribute('position',new T3.Float32BufferAttribute(pos,3));const uv=[];for(let i=0;i<=N;i++)for(let j=0;j<=rs;j++)uv.push(j/rs,i/N);G_.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));G_.setIndex(ix);G_.computeVertexNormals();const o=new T3.Mesh(G_,m);m.side=T3.DoubleSide;return o};
  // each hand is modelled wrapped around the ball: ball axis is local Y, fingers wrap to the far side (-z), thumb stays near
  const hand=s=>{const h=new T3.Group(),A=a=>s>0?a:PI-a;
    for(let k=0;k<4;k++){const y=.052-k*.0345,l=[1.42,1.62,1.58,1.3][k],pts=[];for(let i=0;i<=5;i++)pts.push(surf(y-(i/5)*.012*(k-1.5),A(.18-i/5*l),.0125));h.add(tb(pts,.0155,.0115,gm,1))}
    h.add(tb([surf(-.03,A(.5),.02),surf(.0,A(.72),.016),surf(.03,A(.95),.013),surf(.052,A(1.12),.011)],.021,.0135,gm,1));
    // palm and back of the hand
    const pg=new T3.SphereGeometry(1,20,16),pm=new T3.Mesh(pg,gm);pm.scale.set(.026,.066,.057);pm.position.copy(surf(-.004,A(.2),.018));pm.rotation.y=s>0?-.2:.2;h.add(pm);
    const lg=new T3.Mesh(pg,ga);lg.scale.set(.012,.028,.03);lg.position.copy(surf(.0,A(.12),.037));lg.rotation.y=pm.rotation.y;h.add(lg);
    const wp=surf(-.05,A(.42),.022),el=new T3.Vector3(s*.31,-.36,.2),md=wp.clone().lerp(el,.45);md.y+=.012;const cu=wp.clone().lerp(md,.42);
    h.add(tb([wp.clone().lerp(md,-.12),wp,cu],.03,.032,wr,undefined,10));h.add(tb([wp.clone().lerp(md,.2),md,el],.032,.056,sk,undefined,18));h.add(tb([wp.clone().lerp(el,.74),wp.clone().lerp(el,.86),el.clone().multiplyScalar(1.12)],.066,.082,jr,undefined,10));return h};
  VM={g,ball:new T3.Mesh(S.bg,S.bm),L:hand(-1),R:hand(1),grip:new T3.Group()};VM.grip.add(VM.ball,VM.L,VM.R);g.add(VM.grip);g.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.receiveShadow=false}});SC.add(g);
  VM.ball.rotation.y=PI*.75}
const V={mode:'fp',pos:null,q:null,bk:1,bp:null,bq:null,yaw:0,pitch:0,ly:0,lp:0,ldrag:null,fov:62,hit:0,red:0,bob:0,fall:0,orb:0,sh:0,x:0,z:0,mx:0,wind:0,thr:0};
const EYE=2.12;
function camera(dt,tm){const q=G.qb,ph=G.phase,c=G.carrier,ents=G.ents.length>0;let mode='idle';
  if(S.intro)mode='intro';
  else if(ents){mode=G.celeb&&(ph==='dead'||ph==='wait')?'td':'fp'}
  // first person the whole play: the quarterback's eyes, then the eyes of whoever is carrying the ball
  const s=ents&&c&&c.side==='O'&&['run','tackle','dead','wait'].includes(ph)?c:q;if(mode==='fp'&&V.mode==='fp'&&V.who&&V.who!==s.role&&ph!=='pre'&&ph!=='set'){V.bk=0;V.bd=.34;V.bp=CAM.position.clone();V.bq=CAM.quaternion.clone();V.bf=V.fov;V.x=s.x;V.z=s.y;V.fall=0;V.ly=V.yaw=cl(Math.atan2(s.vy||0,Math.max(s.vx||0,1)),-.9,.9);V.lp=0}V.who=s?s.role:null
  if(mode!==V.mode){const cut=mode==='intro'||mode==='idle'||V.mode==='idle'||V.mode==='intro'||(mode==='fp'&&(ph==='pre'||ph==='set'));V.bk=cut?1:0;V.bd=mode==='ball'?.32:mode==='run'&&V.mode==='ball'?.35:.5;V.bp=CAM.position.clone();V.bq=CAM.quaternion.clone();V.bf=V.fov;V.mode=mode;if(cut){V.fall=0;V.init=true}if(mode==='td')V.orb=0}
  const P=_v3.set(0,0,0),Lk=S.lk;let fov=62,roll=0;const ar=CAM.aspect;
  if(mode==='fp'){const mv=Math.hypot(s.vx||0,s.vy||0);if(V.init){V.x=s.x;V.z=s.y;V.init=false}const k=damp(18,dt);V.x+=(s.x-V.x)*k;V.z+=(s.y-V.z)*k;V.bob+=mv*dt;
    const running=c===s&&ph==='run',sk=(ph==='dead'||ph==='wait'||ph==='tackle')&&(G.result&&G.result.kind==='sack'||c===s)&&(s.down>0||G.tk&&G.tk.t>.15);V.fall+=((sk?1:0)-V.fall)*damp(sk?7:20,dt);
    // look: drag (touch) or mouse. It eases back downfield when you let go.
    if(!V.ldrag&&ph==='live')V.ly*=1-damp(.55,dt);const yT=V.ly+(TOUCH?0:V.mx*(ph==='set'||ph==='live'?.62:.2));let pT=V.lp;
    if(running&&!V.ldrag){const h=Math.atan2(c.vy,c.vx);V.ly+=(cl(h,-1.1,1.1)*.75-V.ly)*damp(4,dt)}
    // after the throw your head follows the ball to the receiver and your eyes focus in on him
    let yw=yT,zoom=0;if((ph==='air'||(ph==='dead'||ph==='wait')&&s===q&&G.result&&G.result.kind!=='sack')&&(G.ball||S.lastB)){const b=G.ball||S.lastB,f=cl(b.t/ballCT(b),0,1),r=b.rec||{x:b.x1,y:b.y1},k2=sm(.12,.62,f),tx=mix(S.ballP.x,r.x,k2),tz=mix(S.ballP.z,r.y,k2);yw=Math.atan2(tz-V.z,Math.max(.4,tx-V.x));zoom=sm(.18,.85,f)*sm(6,22,Math.hypot(r.x-V.x,r.y-V.z));pT=.03+Math.atan2(mix(S.ballP.y,1.5,k2)-EYE,Math.hypot(tx-V.x,tz-V.z))*.8+.05*zoom;V.ly=yw}
    V.yaw+=(yw-V.yaw)*damp(ph==='air'?10:13,dt);V.pitch+=(pT-V.pitch)*damp(10,dt);const f=V.fall,fe=f*f*(3-2*f);
    const mvA=running&&G.mv&&mvActive()?G.mv:null;const y=mix(EYE,.32,fe)+(s.z||0)*.05+zoom*.3+(running?Math.sin(V.bob*2.6)*.055:Math.sin(V.bob*3.1)*.022)+Math.sin(tm*1.6)*.004;P.set(V.x+.12-fe*.5,y,V.z);
    const pit=-.088+V.pitch+fe*.62;const yv=V.yaw+(mvA&&mvA.type==='spin'&&!REDUCE?sm(0,1,(G.runT-mvA.t0)/MV.spin)*2*PI:0);V.jr=(V.jr||0)+((mvA&&mvA.type==='juke'?(mvA.dir||1)*-.2:0)-(V.jr||0))*damp(14,dt);Lk.set(P.x+Math.cos(yv)*Math.cos(pit),P.y+Math.sin(pit),P.z+Math.sin(yv)*Math.cos(pit));roll=V.jr+fe*.85+(running?Math.sin(V.bob*1.3)*.018:0);
    fov=ph==='set'||ph==='pre'?64:running?76:mix(66,30,zoom)}
  else if(mode==='ball'){const b=G.ball||S.lastB,B_=S.ballP;const dx=b.x1-b.x0,dz=b.y1-b.y0,l=Math.hypot(dx,dz)||1,r=b.rec||{x:b.x1,y:b.y1};const f=cl(b.t/b.T,0,1),bkD=mix(2.2,5.4,sm(0,.8,f));P.set(B_.x-dx/l*bkD,Math.max(1.5,mix(B_.y+.35,2.7,sm(.45,1,f))),B_.z-dz/l*bkD);Lk.set(mix(B_.x+dx/l*6,r.x,sm(.1,.75,f)),mix(1.6,1.45,f),mix(B_.z+dz/l*6,r.y,sm(.1,.75,f)));if(ph!=='air'){const e=nearest(G.ents,{x:b.x1,y:b.y1});Lk.set(e.x,1,e.y)}fov=mix(66,54,sm(.3,1,f))}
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
function viewModel(dt,tm){const q=G.qb,ph=G.phase,fp=V.mode==='fp'&&G.ents.length>0,holding=q&&q.hasBall||(ph==='run'||ph==='tackle')&&!!G.carrier&&G.carrier.side==='O';const vis=fp&&(ph==='set'||ph==='live'||ph==='pre'||ph==='air'||(ph==='run'||ph==='tackle')&&holding)&&V.fall<.5;VM.g.visible=vis;if(!vis){V.wind=0;return}
  if(ph==='air')V.thr+=dt;else V.thr=0;const aim=(G.aim||G.chg)&&holding&&ph==='live';V.wind+=((aim?1:0)-V.wind)*damp(16,dt);
  VM.g.position.copy(CAM.position);VM.g.quaternion.copy(CAM.quaternion);
  const got=ph==='live'?sm(.16,.26,G.t):ph==='pre'||ph==='set'?0:1,b=V.bob;VM.ball.visible=ph==='air'?false:holding&&ph!=='pre'&&ph!=='set'?got>=1:false;
  const gp=VM.grip,sw=Math.sin(b*3.1)*.012,w=V.wind;gp.position.set(.0+sw+w*.3,-.40+Math.abs(Math.cos(b*3.1))*.012+Math.sin(tm*1.8)*.003+w*.2,-.60+w*.2);gp.rotation.set(-.42+w*.5,-V.yaw*.0,.16-w*.5);
  const open=ph==='set'||ph==='pre'||got<1?1-got:0;VM.L.position.set(-.05*open-w*.35,-.03*open-w*.3,w*.05);VM.R.position.set(.05*open,-.03*open,0);
  // carrying: ball tucked high and tight in the right arm, left arm pumping or stiff-arming
  if(ph==='run'||ph==='tackle'){const c=G.carrier,m=ph==='run'&&G.mv&&mvActive()?G.mv.type:'',st=Math.sin(V.bob*2.6);if(S.vmWho!==c.role){S.vmWho=c.role;S.vmSkin.color.set(mixHex(palFor(G.userT,G.userHome,c.p.skin??0).skin,'#a08a80',.3)).convertSRGBToLinear()}
    V.sa=(V.sa||0)+((m==='stiff'?1:0)-(V.sa||0))*damp(18,dt);gp.position.set(.2+st*.012,-.33+Math.abs(st)*.02,-.5);gp.rotation.set(-1.0,.35,-.35);const sa=V.sa;gp.updateMatrix();_m.copy(gp.matrix).invert();_v.set(mix(-.2,.02,sa),mix(-.42+.09*st,-.13,sa),mix(-.5-.13*st,-.7,sa));_q.setFromEuler(_e.set(mix(-.25,-.1,sa),mix(.25,1.25,sa),0));VM.L.position.copy(_v).applyMatrix4(_m);_q2.copy(gp.quaternion).invert();VM.L.quaternion.copy(_q2).multiply(_q)}else{VM.L.rotation.set(0,0,0);if(S.vmWho&&S.vmWho!=='QB'){S.vmWho='QB';S.vmSkin.color.set(mixHex(palFor(G.userT,G.userHome,G.userT.roster.QB.skin??0).skin,'#a08a80',.3)).convertSRGBToLinear()}}
  if(ph==='air'){const t=V.thr,k=sm(0,.2,t);gp.position.set(mix(.3,-.06,k),mix(.02,-.32,k)+Math.sin(k*PI)*.14,mix(-.3,-.66,k));gp.rotation.set(mix(.2,-1.35,k),0,mix(-.3,.4,k));VM.L.position.set(-.45,-.35,.1)}}
// ================= HUD: drawn over the 3D picture =================
let HC=null,hx=null,HW=0,HH=0,HD=1;const hits=[];
function proj(x,y,z,o={}){_v.set(x,y,z).applyMatrix4(CAM.matrixWorldInverse);const zc=_v.z,ty=Math.tan(CAM.fov*PI/360),tx=ty*CAM.aspect;o.beh=zc>-.15;const d=Math.max(.15,-zc);o.x=(_v.x/(d*tx)*.5+.5)*HW;o.y=(.5-_v.y/(d*ty)*.5)*HH;if(o.beh)o.x=_v.x>0?HW*2:-HW;o.d=-zc;o.off=o.beh||o.x<0||o.x>HW||o.y<0||o.y>HH;return o}
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const label=(g,t,x,y,sz,fg,bg,w8=700)=>{g.font=`${w8} ${sz}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(t).width+sz*.8;x=cl(x,w/2+4,HW-w/2-4);if(bg){g.fillStyle=bg;rr(g,x-w/2,y-sz*.68,w,sz*1.36,sz*.3);g.fill()}g.fillStyle=fg;g.fillText(t,x,y+sz*.05);return w};
const COLR=['#4ade6e','#ff6a5a','#5aa9ff','#ffd84a','#c98bff'];
function hud(dt){const g=hx,u=Math.max(.8,Math.min(HW/900,HH/480));g.setTransform(HD,0,0,HD,0,0);g.clearRect(0,0,HW,HH);hits.length=0;const ph=G.phase;
  if(S.intro){const t=S.intro.t,A=G.userHome?G.oppT:G.userT,H=G.userHome?G.userT:G.oppT,k=sm(3.5,4.1,t);g.fillStyle='#000';g.fillRect(0,0,HW,HH*.08);g.fillRect(0,HH*.92,HW,HH*.08);if(t<.5){g.fillStyle=`rgba(0,0,0,${1-t*2})`;g.fillRect(0,0,HW,HH)}
    if(k>0){const y=HH*.7,h=62*u,w=HW*.4;[[A,-1],[H,1]].forEach(([T,s])=>{const x=HW/2+(s>0?0:-w)+s*(1-k)*HW*.6;g.fillStyle=T.c1;g.fillRect(x,y,w,h);g.fillStyle=T.c2;g.fillRect(x,y+h-5*u,w,5*u);g.font=`800 ${38*u}px ${FONT}`;g.textBaseline='middle';g.textAlign=s>0?'left':'right';g.fillStyle='#fff';g.fillText(String(T.name).toUpperCase(),HW/2+s*44*u+s*(1-k)*HW*.6,y+h*.46,w-60*u)});g.fillStyle='#0b0d13';g.beginPath();g.arc(HW/2,y+h/2,30*u*k,0,7);g.fill();g.fillStyle='#fff';g.textAlign='center';g.font=`800 ${26*u*k}px ${FONT}`;g.fillText('VS',HW/2,y+h/2+2)}
    g.font=`500 ${14*u}px ${FONT}`;g.textAlign='right';g.fillStyle='rgba(255,255,255,.75)';g.fillText(TOUCH?'Tap to skip':'Space to skip',HW-18*u,HH*.96);return}
  if(!G.ents.length)return;const q=G.qb,pass=G.play&&G.play.kind==='pass',o={};
  // stars' names, small and only when it matters
  if(ph==='set'||ph==='run')for(const e of G.ents){if(!e.p||!isStar(e.p)||e===q||e===G.carrier)continue;const a=S.act[e.role];if(!a)continue;proj(a.px,2.42*a.size,a.pz,o);if(o.off||o.d>46)continue;const s=cl(13*u*(14/Math.max(10,o.d)),9.5*u,14*u);if(e.side==='O'&&(ph==='set'||ph==='live')&&e.wps)continue;g.globalAlpha=.92;label(g,'★ '+lastNameOf(e.p.name).toUpperCase(),o.x,o.y,s,e.side==='O'?'#ffe08a':'#ffb3a6','rgba(8,10,18,.55)');g.globalAlpha=1}
  if(pass&&(ph==='set'||ph==='live'&&q.hasBall)){const used=[];RCV.forEach((k,i)=>{const e=G.R[k];if(!e||!e.wps||e.down>0)return;const a=S.act[k];proj(a.px,2.5*a.size,a.pz,o);const pad=34*u,beh=o.beh,off=beh||o.x<pad||o.x>HW-pad;let x=cl(o.x,pad,HW-pad),y=cl(off?Math.max(HH*.3,Math.min(HH*.6,o.y)):o.y-14*u,TOUCH?74*u:40*u,HH*.74);if(beh)y=HH*.46;
      for(const p of used)if(Math.abs(p[0]-x)<36*u&&Math.abs(p[1]-y)<52*u)y=p[1]-52*u;used.push([x,y]);
      const col=COLR[i],op=ph==='live'&&e.open,r=(op?19:16)*u;hits.push({x,y,r:Math.max(30,34*u),e});
      const chg=G.chg&&G.chg.r===e;if(op){g.globalAlpha=.35+.25*Math.sin(G.anim*14);g.fillStyle=col;g.beginPath();g.arc(x,y,r*1.55,0,7);g.fill();g.globalAlpha=1}
      g.fillStyle='rgba(8,10,18,.82)';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.lineWidth=(op?4:2.6)*u;g.strokeStyle=col;g.stroke();g.fillStyle='#fff';g.font=`800 ${r*1.12}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(String(i+1),x,y+r*.07);
      if(chg){const f=cl((performance.now()-G.chg.t0)/1000/CHG_FULL,0,1);g.lineWidth=5*u;g.strokeStyle='#fff';g.beginPath();g.arc(x,y,r+6*u,-PI/2,-PI/2+f*2*PI);g.stroke()}
      if(off){const s=beh?(o.x>HW/2?1:-1):o.x>HW/2?1:-1;g.fillStyle=col;g.beginPath();g.moveTo(x+s*(r+13*u),y);g.lineTo(x+s*(r+4*u),y-7*u);g.lineTo(x+s*(r+4*u),y+7*u);g.fill()}
      if(op)label(g,'OPEN',x,y+r+12*u,12*u,'#0a0c12',col,800);else if(ph==='set'||off)label(g,lastNameOf(e.p.name).toUpperCase(),x,y+r+11*u,11*u,'#fff','rgba(8,10,18,.55)')})}
  // pocket pressure: which side is it coming from
  let pl=0,pr=0,near_=99;if(ph==='live'&&q.hasBall&&pass)for(const d of G.ents){if(d.side!=='D'||!d.rush||d.down>0||d.eng)continue;const dd=Math.hypot(d.x-q.x,d.y-q.y);near_=Math.min(near_,dd);const a=angD(V.yaw,Math.atan2(d.y-q.y,d.x-q.x)),k=cl((6.5-dd)/4.5,0,1);if(a<0)pl=Math.max(pl,k);else pr=Math.max(pr,k)}
  V.pl=mix(V.pl||0,pl,.2);V.pr=mix(V.pr||0,pr,.2);
  for(const[k,s]of[[V.pl,0],[V.pr,1]])if(k>.03){const w=HW*.2,l=g.createLinearGradient(s?HW:0,0,s?HW-w:w,0);l.addColorStop(0,`rgba(255,40,24,${k*.55})`);l.addColorStop(1,'rgba(255,40,24,0)');g.fillStyle=l;g.fillRect(s?HW-w:0,0,w,HH)}
  if(G.aim&&G.aimP&&q.hasBall){const lab=lobOn()?'LOB':'BULLET';proj(G.aimP.x,.05,G.aimP.y,o);if(!o.off)label(g,lab,o.x,o.y+22*u,13*u,'#0a0c12',lobOn()?'#7fd0ff':'#ffd84a',800)}
  // catch timing ring closes on the receiver's hands
  const m=G.meter;if(m&&G.ball&&(ph==='air'||m.shown>0)){const r=G.ball.rec,a=r&&S.act[r.role];if(a){proj(a.px,1.75,a.pz,o);if(!o.beh){const p=cl(G.ball.t/ballCT(G.ball),0,1),gS=m.gEnd-m.gW,x=cl(o.x,60*u,HW-60*u),y=cl(o.y,60*u,HH-60*u),R0=30*u,rg=v=>R0+(1-v)*120*u;
      if(!m.lock){g.lineWidth=Math.max(4,(rg(gS)-rg(m.gEnd)));g.strokeStyle='rgba(74,222,110,.45)';g.beginPath();g.arc(x,y,(rg(gS)+rg(m.gEnd))/2,0,7);g.stroke();const on=p>=gS;g.lineWidth=5*u;g.strokeStyle=on?'#4ade6e':p>=gS-m.yW?'#ffd84a':'#fff';g.beginPath();g.arc(x,y,rg(p),0,7);g.stroke();if(on)label(g,'CATCH',x,y-R0-20*u,17*u,'#07130a','#4ade6e',800)}
      else{const L={green:['PERFECT','#4ade6e'],yellow:['GOOD','#ffd84a'],red:['EARLY','#ff6a5a']}[m.lock];label(g,L[0],x,y-R0-14*u,19*u,'#0a0c12',L[1],800)}}}}
  if(ph==='run'&&G.carrier){const W_=G.tokD;if(W_&&(W_.wind>0||W_.dive>0)&&!G.traffic){const a=S.act[W_.role];proj(a.px,2.5,a.pz,o);if(!o.beh){const pf=perfWin(G.threat),mvn=W_.tt&&TKT[W_.tt]?TKT[W_.tt].mn:'',col=pf?'#4ade6e':'#ff4a36',x=cl(o.x,50*u,HW-50*u),y=cl(o.y,54*u,HH*.7);g.lineWidth=4*u;g.strokeStyle=col;g.beginPath();g.moveTo(x-9*u,y+10*u);g.lineTo(x,y+19*u);g.lineTo(x+9*u,y+10*u);g.stroke();label(g,pf?mvn+'!':mvn,x,y,(pf?18:14)*u,pf?'#07130a':'#fff',pf?'#4ade6e':'rgba(190,28,14,.9)',800)}}
    if(G.gaps&&G.carrier.x<G.los+2&&!G.carrier.holeDone){const gp=G.gaps.find(v=>v.can&&v.open);if(gp){proj(G.los+1.5,.9,gp.y,o);if(!o.off){g.fillStyle='rgba(74,222,110,.9)';const b=Math.sin(G.anim*12)*4*u;g.beginPath();g.moveTo(o.x-13*u,o.y+b);g.lineTo(o.x,o.y-14*u+b);g.lineTo(o.x+13*u,o.y+b);g.lineTo(o.x,o.y-6*u+b);g.fill()}}}}
  // ability call-outs
  if(G.pops)for(const p of G.pops){const a=p.e&&S.act[p.e.role];if(!a)continue;proj(a.px,2.75,a.pz,o);if(o.beh)continue;const x=cl(o.x,90*u,HW-90*u),y=cl(o.y-p.t*16*u,60*u,HH*.6),k=p.t<.12?mix(1.7,1,p.t/.12):1;g.globalAlpha=p.t>1.15?Math.max(0,(1.5-p.t)/.35):1;const X=p.style==='x';label(g,p.txt,x,y,(X?24:18)*u*k,X?'#fff':p.style==='gold'?'#161005':'#fff',X?'#e02a18':p.style==='gold'?'#ffd84a':'rgba(10,14,26,.88)',800);g.globalAlpha=1}
}
// ================= POST: bloom, grade, helmet edge =================
let PP=null;
function mkPost(){const q=(f,u)=>{const m=new T3.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 vU;'+f,depthTest:false,depthWrite:false,toneMapped:false});const s=new T3.Scene();s.add(new T3.Mesh(new T3.PlaneGeometry(2,2),m));s.children[0].frustumCulled=false;return{s,m,u}};
  const pr=T3.LinearFilter,rt=()=>{const t=new T3.WebGLRenderTarget(4,4,{minFilter:pr,magFilter:pr,depthBuffer:false});return t};
  let main;const gl2=R.capabilities.isWebGL2;main=gl2&&Q.lvl>0?new T3.WebGLMultisampleRenderTarget(4,4,{minFilter:pr,magFilter:pr,stencilBuffer:true}):new T3.WebGLRenderTarget(4,4,{minFilter:pr,magFilter:pr,stencilBuffer:true});if(main.samples!=null)main.samples=4;main.texture.encoding=T3.sRGBEncoding;main.texture.generateMipmaps=false;
  PP={main,a:rt(),b:rt(),cam:new T3.OrthographicCamera(-1,1,1,-1,0,1),
    br:q('uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(mod(float(i),2.)*2.-1.,floor(float(i)*.5)*2.-1.);c+=texture2D(t,vU+o*px).rgb;}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.74,1.,l),1.);}',{t:{value:null},px:{value:new T3.Vector2()}}),
    bl:q('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,vU).rgb*.2;for(int i=1;i<6;i++){float f=float(i),w=.16*(1.-f/7.);c+=(texture2D(t,vU+d*f*1.6).rgb+texture2D(t,vU-d*f*1.6).rgb)*w;}gl_FragColor=vec4(c,1.);}',{t:{value:null},d:{value:new T3.Vector2()}}),
    co:q(`uniform sampler2D t,b;uniform float uB,uT,uFp,uHit,uAsp;
void main(){vec2 c=vU-.5;vec3 k;if(uHit>.01){vec2 o=c*uHit*.05;k=vec3(texture2D(t,vU+o).r,texture2D(t,vU).g,texture2D(t,vU-o).b);k=mix(k,(texture2D(t,vU-c*uHit*.05).rgb+texture2D(t,vU-c*uHit*.1).rgb)*.5,min(.6,uHit*.6));}else k=texture2D(t,vU).rgb;
 k+=texture2D(b,vU).rgb*uB;k=mix(vec3(dot(k,vec3(.3,.59,.11))),k,1.07);k=mix(k,k*k*(3.-2.*k),.26);
 float v=length(c*vec2(1.,.86));k*=1.-smoothstep(.42,.95,v)*.5;
 vec2 p=c*vec2(uAsp,1.);float rim=smoothstep(.97,1.16,length(vec2(p.x/uAsp*1.62,p.y*1.86)));k=mix(k,vec3(.008,.009,.012),rim*uFp*.8);
 float bx=p.x*.42;float bar=1.-smoothstep(.007,.017,abs(p.y+.468-bx*bx*.22));k=mix(k,vec3(.03,.032,.038)+.05*smoothstep(-.468,-.455,p.y),bar*uFp*.6);
 float n=fract(sin(dot(vU*vec2(913.7,517.3)+uT,vec2(12.98,78.23)))*43758.5);k+=(n-.5)*.028;gl_FragColor=vec4(k,1.);}`,{t:{value:null},b:{value:null},uB:{value:.5},uT:{value:0},uFp:{value:0},uHit:{value:0},uAsp:{value:1.7}})}}
function draw(tm){if(Q.lvl===0||Q.nopost){R.setRenderTarget(null);R.render(SC,CAM);return}
  const p=PP,run=(q,to)=>{R.setRenderTarget(to);R.render(q.s,p.cam)};R.shadowMap.needsUpdate=true;R.setRenderTarget(p.main);R.render(SC,CAM);const au=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=false;
  p.br.u.t.value=p.main.texture;run(p.br,p.a);p.bl.u.t.value=p.a.texture;p.bl.u.d.value.set(1/p.a.width,0);run(p.bl,p.b);p.bl.u.t.value=p.b.texture;p.bl.u.d.value.set(0,1/p.a.height);run(p.bl,p.a);
  const c=p.co.u;c.t.value=p.main.texture;c.b.value=p.a.texture;c.uB.value=S.D.bloom;c.uT.value=tm%7;c.uHit.value=REDUCE?0:V.hit;c.uAsp.value=CAM.aspect;run(p.co,null);R.shadowMap.autoUpdate=au}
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
  for(const p of G.parts)put_(p.x,p.z*.07+.04,p.y,p.col,cl(p.life*2.4,0,.9),.035+.022*p.s);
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
  else if(ph==='air'&&G.ball){const B_=G.ball,f=cl(B_.t/B_.T,0,1);S.lastB=B_;const h=f=>mix(2.0,1.55,f)+4*B_.peak*f*(1-f)*.85;P.set(B_.x,h(f),B_.y);const dh=(h(Math.min(1,f+.02))-h(f))/.02,dx=B_.x1-B_.x0,dz=B_.y1-B_.y0;_v2.set(dx,dh,dz);spin=34;S.loose={vx:dx/B_.T*.25,vz:dz/B_.T*.25,vy:-1};S.hold=null}
  else{let e=G.carrier||(q&&q.hasBall?q:null);const r=G.result;if(ph==='dead'&&r&&(r.kind==='int')){if(!S.hold)S.hold=nearest(G.ents.filter(d=>d.side==='D'),{x:P.x,y:P.z});e=S.hold}else if((ph==='dead'||ph==='wait')&&r&&r.kind==='inc')e=null;else if(r&&r.kind==='sack')e=q;
    if(G.celeb&&(G.celeb.spiked))e=null;
    if(e){const a=S.act[e.role];a.b[B.RF].updateWorldMatrix(true,true);a.b[B.RF].getWorldPosition(P);a.b[B.RH].getWorldPosition(_v);_v2.copy(_v).sub(P);P.lerp(_v,.55);_v3.set(.075,0,-.03).applyQuaternion(a.root.quaternion);P.add(_v3);S.loose={vx:0,vy:2,vz:0};if(V.mode==='fp'&&e.role===V.who)b.visible=false}
    else{const l=S.loose||(S.loose={vx:1,vy:1,vz:0});l.vy-=11*dt;P.x+=l.vx*dt;P.y+=l.vy*dt;P.z+=l.vz*dt;if(P.y<.1){P.y=.1;l.vy=Math.abs(l.vy)*.48;l.vx=l.vx*.7+(Math.random()-.5)*l.vy;l.vz=l.vz*.7+(Math.random()-.5)*l.vy}_v2.set(Math.cos(P.x*3),Math.sin(P.x*2)*.4*(P.y>.14?1:0),Math.sin(P.x*3))}}
  if(V.mode==='fp'&&ph==='live'&&G.t>=.24&&q.hasBall)b.visible=false;
  _v2.normalize();_q.setFromUnitVectors(_v.set(0,1,0),_v2);S.sp=(S.sp||0)+spin*dt;_q2.setFromAxisAngle(_v.set(0,1,0),S.sp);b.quaternion.copy(_q).multiply(_q2);b.position.copy(P)}
function aimFx(){const on=G.aim&&G.aimP&&G.qb.hasBall&&V.mode==='fp';S.arc.visible=S.ret.visible=!!on;if(!on)return;const q=G.qb,t=G.aimP,d=Math.hypot(t.x-q.x,t.y-q.y),pk=cl(d*.11,1.2,6)*(lobOn()?1.8:.75),p=S.arc.geometry.attributes.position,rec=aimRec(t),i=rec.r&&rec.d<6?RCV.indexOf(rec.r.role):-1,c=i>=0?COLR[i]:lobOn()?'#7fd0ff':'#ffd84a';for(let k=0;k<=40;k++){const f=k/40;p.setXYZ(k,mix(q.x+.6,t.x,f),mix(1.75,.05,f)+4*pk*f*(1-f)*.85,mix(q.y+.2,t.y,f))}p.needsUpdate=true;S.arc.material.color.copy(lin(c));S.ret.material.color.copy(lin(c));S.ret.position.set(t.x,.04,t.y);const s=cl(d*.055,1,2.4)+Math.sin(G.anim*8)*.06;S.ret.scale.set(s,1,s)}

// ================= SETUP / FRAME =================
let CV=null,built=null;
function init(){T3=window.THREE;for(const k of['_v','_v2','_v3','_x','_y','_z'])0;_v=new T3.Vector3();_v2=new T3.Vector3();_v3=new T3.Vector3();_x=new T3.Vector3();_y=new T3.Vector3();_z=new T3.Vector3();_q=new T3.Quaternion();_q2=new T3.Quaternion();_m=new T3.Matrix4();_e=new T3.Euler();S.lk=new T3.Vector3();S.ballP=new T3.Vector3();S.uRim={value:new T3.Vector3()};S.cu={uT:{value:0},uCheer:{value:0}};
  CV=document.createElement('canvas');CV.id='m3d';HC=document.createElement('canvas');HC.id='m3h';const st=$('#cv');st.after(CV);CV.after(HC);hx=HC.getContext('2d');
  R=new T3.WebGLRenderer({canvas:CV,antialias:Q.lvl===0,powerPreference:'high-performance',stencil:false});R.outputEncoding=T3.sRGBEncoding;R.toneMapping=T3.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T3.PCFSoftShadowMap;R.setPixelRatio(1);
  CV.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;M.fail('The 3D view ran out of graphics memory, so this game switched to 2D.')});
  CAM=new T3.PerspectiveCamera(62,1.77,.07,420);mkPost();input();ready=true}
function dispose(o){o.traverse(x=>{if(x.geometry)x.geometry.dispose();const ms=x.material?(Array.isArray(x.material)?x.material:[x.material]):[];for(const m of ms){for(const k of['map','normalMap'])if(m[k]&&m[k]!==MAPS?.n)m[k].dispose();m.dispose()}})}
function build(){if(SC)dispose(SC);for(const m of KIT.values()){m.map.dispose();m.dispose()}KIT.clear();BODY.length=0;S.fanT=null;
  const h=hashS((G.userT.name||'')+(G.oppT.name||'')+(G.label||'')+new Date().toDateString())%10,D=S.D=TODS[M.tod||(h<5?'night':h<8?'dusk':'day')];
  SC=new T3.Scene();SC.fog=new T3.FogExp2(new T3.Color(D.fog).convertSRGBToLinear(),D.fogD);S.uRim.value.set(...D.rim);S.envI=D.env;R.toneMappingExposure=D.exp;SC.environment=buildEnv(D);
  const sky=new T3.Mesh(new T3.SphereGeometry(380,32,24),new T3.MeshBasicMaterial({map:skyTex(D),side:T3.BackSide,fog:false,depthWrite:false}));sky.position.set(FCX,-10,FCZ);SC.add(sky);
  SC.add(new T3.HemisphereLight(new T3.Color(D.sky).convertSRGBToLinear(),new T3.Color(D.gnd).convertSRGBToLinear(),D.hemi));const K_=S.key=new T3.DirectionalLight(new T3.Color(D.keyC).convertSRGBToLinear(),D.keyI);K_.castShadow=true;const ms=Q.lvl>1?2048:1024;K_.shadow.mapSize.set(ms,ms);const c=K_.shadow.camera;c.left=c.bottom=-21;c.right=c.top=21;c.near=10;c.far=190;K_.shadow.bias=-.0004;K_.shadow.normalBias=.022;K_.shadow.radius=2.2;SC.add(K_,K_.target);const F=new T3.DirectionalLight(new T3.Color(D.fillC).convertSRGBToLinear(),D.fillI);F.position.set(...D.fill);SC.add(F);
  const w=new T3.Group();SC.add(w);buildFieldMesh(w);buildStadium3(w,D);S.bg=ballGeo();S.bm=ballMat();S.ball=new T3.Mesh(S.bg,S.bm);S.ball.castShadow=true;S.ball.frustumCulled=false;SC.add(S.ball);buildFx();buildHands();
  S.act={};for(const k of[...OFFK,...DEFK])S.act[k]=new Actor(k);paintJumbo();S.jk='';V.mode='';built=G}
function resize(){const r=CV.parentElement,w=r.clientWidth,h=r.clientHeight;if(!w||!h)return false;const dp=Math.min(window.devicePixelRatio||1,Q.lvl>1?2:Q.lvl?1.75:1.25)*Q.scale,k=w+'x'+h+'x'+dp;if(k!==S.sz){S.sz=k;HW=w;HH=h;HD=Math.min(window.devicePixelRatio||1,2);HC.width=w*HD;HC.height=h*HD;R.setSize(w*dp|0,h*dp|0,false);CAM.aspect=w/h;const W_=w*dp|0,H_=h*dp|0;PP.main.setSize(W_,H_);const a=Math.max(2,W_>>2),b=Math.max(2,H_>>2);PP.a.setSize(a,b);PP.b.setSize(a,b);PP.br.u.px.value.set(1/W_*1.5,1/H_*1.5);S.pxH=H_}return true}
function adapt(raw){if(M.noAdapt)return;Q.acc+=raw;Q.n++;if(Q.n<50)return;const f=Q.acc/Q.n;Q.acc=Q.n=0;if(Q.hold>0){Q.hold--;return}
  if(f>.0265){if(Q.scale>.62)Q.scale=Math.max(.6,Q.scale-.14);else if(!Q.nopost){Q.nopost=true;Q.hold=2}else if(Q.scale>.45)Q.scale-=.1}
  else if(f<.0175&&Q.scale<1&&!Q.up){Q.scale=Math.min(1,Q.scale+.07);Q.hold=3;if(Q.scale===1)Q.up=1}}
let lastT=0;
M.wants=()=>!!(M.on&&!failed&&window.THREE&&G&&!G.demo&&!G.draw&&!G.cu&&!G.hl&&G.phase!=='cine'&&G.phase!=='intro'&&G.phase!=='over');
M.render=function(rdt){
  if(!M.wants()){if(CV&&CV.style.display!=='none'){CV.style.display=HC.style.display='none';document.body.classList.remove('m3live')}return false}
  try{if(!ready)init();if(!resize())return false;if(built!==G)build();
    if(CV.style.display!=='block'){CV.style.display=HC.style.display='block';V.mode='';S.sz=''; resize()}document.body.classList.add('m3live');
    const now=performance.now();adapt(Math.min(.2,(now-lastT)/1000));lastT=now;frame(rdt);return true}
  catch(err){console.error(err);failed=true;M.fail('3D Mode hit a problem on this device, so this game switched to 2D.');if(CV)CV.style.display=HC.style.display='none';document.body.classList.remove('m3live');return false}};
function frame(rdt){const tm=(S.tm=(S.tm||0)+rdt);afxTick(rdt);G.camX=cl((G.carrier||G.ball||G.qb||{x:60}).x+4,24,96);
  if(S.intro){S.intro.t+=rdt;if(S.intro.t>=6)S.intro.end()}
  // events that need an effect the 2D engine doesn't draw
  if(G.phase!==S.pp){if(G.phase==='run'&&S.pp==='air')V.hit=Math.max(V.hit,.12);if(G.phase==='dead'&&G.celeb&&G.carrier){const T=G.userT;for(let i=0;i<12;i++)emit(34,G.carrier.x+(Math.random()-.5)*22,5+Math.random()*7,G.carrier.y+(Math.random()-.5)*22,{j:3,jy:4,v:2.4,vy:.5,g:.75,l:6,s:.085,c:[T.c1,T.c2,'#ffffff']})}if(G.phase==='pre')S.own.length=0;S.pp=G.phase}
  if(G.tk&&G.tk.hit&&S.th!==G.tk){S.th=G.tk;const c=G.tk.c,big=G.tk.type==='bighit';V.hit=big?1:.35;emit(big?34:20,c.x,.05,c.y,{j:.6,v:4.2,vy:3.6,l:.75,s:.055,c:['#3c5a22','#4d6f2a','#5a4326','#2c421a']});emit(8,c.x,.2,c.y,{j:.7,v:1.2,vy:.5,g:.2,l:.8,s:.8,a:.14,c:['#b9ad93']})}
  if(G.result&&G.result.kind==='sack'&&S.sk!==G.result){S.sk=G.result;V.hit=1;V.sh=9}V.hit=Math.max(0,V.hit-rdt*2.6);
  let focus=G.qb;if(G.ents.length){let i=0;const M4=_m;const f=G.hstop>0?0:1;
    for(const e of G.ents){const a=S.act[e.role];if(a.e!==e)a.bind(e);animate(a,rdt*f,tm);
      if(a.spd>5&&G.phase!=='pre'&&Math.random()<rdt*7)emit(3,a.px-Math.cos(a.yaw)*.3,.03,a.pz-Math.sin(a.yaw)*.3,{j:.1,v:1.6,vx:-a.vx*.15,vz:-a.vz*.15,vy:1.5,l:.4,s:.034,c:['#3c5a22','#4a3a22','#2c421a']});
      const p=a.fall;M4.makeTranslation(a.px+Math.cos(a.yaw)*p*.4*a.fdir,.012,a.pz+Math.sin(a.yaw)*p*.4*a.fdir);M4.scale(_v.set(1+p*.7,1,1+p*.7));S.blob.setMatrixAt(i++,M4);a.root.visible=!e.inStands}
    S.blob.count=i;S.blob.instanceMatrix.needsUpdate=true}
  for(const k in S.act)if(!G.ents.length)S.act[k].root.visible=false;S.blob.visible=!!G.ents.length;
  ballStep(rdt,tm);camera(rdt,tm);
  // your own body: keep the shadow, hide the mesh while the camera is inside the helmet
  const own=V.mode==='fp';const cp=CAM.position,hd=G.carrier;if(G.ents.length)for(const e of G.ents){const a=S.act[e.role],m=a.mesh.material;if(!m.map)continue;let hide=own&&e.role===V.who;
    // tracking a throw: linemen in the way of the receiver drop out of the picture
    if(!hide&&own&&G.phase==='air'&&G.ball&&G.ball.rec&&e!==G.ball.rec&&G.ball.t/G.ball.T>.25){const r=S.act[G.ball.rec.role],ux=r.px-cp.x,uz=r.pz-cp.z,l=Math.hypot(ux,uz)||1,dx=a.px-cp.x,dz=a.pz-cp.z,al=(dx*ux+dz*uz)/l;if(al>0&&al<l-3&&Math.abs(dx*uz-dz*ux)/l<.5+al*.13)hide=true}
    if(!hide&&!(hd===e&&V.mode!=='fp')){const dx=a.px-cp.x,dz=a.pz-cp.z,d=Math.hypot(dx,dz),lim=V.mode==='fp'?.8:V.mode==='intro'?1:V.mode==='td'?3:2.1;hide=d<lim;
      // anyone standing between a follow camera and the ball carrier steps out of the picture too
      if(!hide&&hd&&(V.mode==='td'||V.mode==='run')){const h=S.act[hd.role],ux=h.px-cp.x,uz=h.pz-cp.z,l=Math.hypot(ux,uz)||1,al=(dx*ux+dz*uz)/l,of=Math.abs(dx*uz-dz*ux)/l;hide=al>0&&al<l-1.1&&of<(V.mode==='td'?1.05:.55)}}
    m.colorWrite=!hide;m.depthWrite=!hide}
  viewModel(rdt,tm);routes();aimFx();particles(rdt);
  const af=G.phase==='air'&&G.ball&&G.ball.t/G.ball.T>.35,fc=V.mode==='fp'?af?{x:G.ball.x1,y:G.ball.y1}:{x:V.x+Math.cos(V.yaw)*9,y:V.z+Math.sin(V.yaw)*9}:V.mode==='intro'||V.mode==='idle'?{x:60,y:FCZ}:{x:S.lk.x+2,y:S.lk.z},snap=42/S.key.shadow.mapSize.x*4,fx=Math.round(fc.x/snap)*snap,fz=Math.round(fc.y/snap)*snap,K_=S.D.key;S.key.position.set(fx+K_[0],K_[1],fz+K_[2]);S.key.target.position.set(fx,0,fz);
  const pre=['pre','set','live'].includes(G.phase)&&G.ents.length;S.fu.uLos.value=pre?G.los:-50;S.fu.uFd.value=G.ents.length&&G.fd<100&&G.phase!=='wait'?10+G.fd:-50;
  S.cu.uT.value=tm;const ch=cl(.1+(G.cheer||0)*.38+(G.phase==='run'&&G.carrier&&G.carrier.x-G.los>12?.5:0)+(S.intro?.5:0),0,1);S.cu.uCheer.value+=(ch-S.cu.uCheer.value)*damp(3,rdt);S.bt.offset.x=tm*.012;
  const jk=G.su+'|'+G.so+'|'+$('#cc').textContent+$('#dd').textContent;if(jk!==S.jk&&(S.jn=(S.jn||0)+1)%20===0){S.jk=jk;paintJumbo()}
  S.fx.material.uniforms.uH.value=S.pxH*.5;PP.co.u.uFp.value+=((V.mode==='fp'?1-V.fall*.4:0)-PP.co.u.uFp.value)*damp(9,rdt);if(!M.nodraw){draw(tm);hud(rdt)}}
M._={S,V,Q,frame,draw,hud,get R(){return R},get SC(){return SC},get CAM(){return CAM},get CV(){return CV},get HC(){return HC},get VM(){return VM}};

// ================= INPUT =================
function pickRec(x,y){let b=null,bd=1e9;for(const h of hits){const d=Math.hypot(h.x-x,h.y-y);if(d<h.r&&d<bd){bd=d;b=h.e}}if(b)return b;const o={};for(const k of RCV){const e=G.R[k];if(!e||!e.wps||e.down>0)continue;const a=S.act[k];proj(a.px,1.1,a.pz,o);if(o.off)continue;const r=Math.max(26,HH/(o.d*Math.tan(CAM.fov*PI/360)*2)*1.1),d=Math.hypot((o.x-x)*1.3,o.y-y);if(d<r&&d<bd){bd=d;b=e}}return b}
function aimAt(x,y){const nx=x/HW*2-1,ny=1-y/HH*2;_v.set(nx,ny,.5).unproject(CAM).sub(CAM.position).normalize();const q=G.qb,mx=maxThrow();let t=_v.y<-.004?-CAM.position.y/_v.y:999,X=CAM.position.x+_v.x*t,Z=CAM.position.z+_v.z*t,dx=X-q.x,dz=Z-q.y,d=Math.hypot(dx,dz)||1;if(d>mx){dx=dx/d*mx;dz=dz/d*mx}return{x:cl(q.x+dx,q.x-6,119.5),y:cl(q.y+dz,-.3,53.6)}}
function input(){const xy=e=>{const r=HC.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};HC.style.touchAction='none';HC.addEventListener('contextmenu',e=>e.preventDefault());
  HC.addEventListener('pointerdown',e=>{if(!G)return;e.preventDefault();const t=TOUCH||e.pointerType==='touch',[x,y]=xy(e);if(e.pointerType==='touch')setTouch(true);if(S.intro){S.intro.end();return}if(G.phase==='air'){lockMeter();return}try{HC.setPointerCapture(e.pointerId)}catch(_){}
    if(canAim()){const r=pickRec(x,y);if(r&&!V.ldrag){if(chgStart(r,e.pointerId)){V.chgId=e.pointerId;return}}else if(r&&V.ldrag&&chgStart(r,e.pointerId)){V.chgId=e.pointerId;return}
      if(!t){P.shift=e.shiftKey;G.aim=true;G.aimT=0;G.aimP=aimAt(x,y);V.aimId=e.pointerId;return}}
    if(t&&!V.ldrag)V.ldrag={id:e.pointerId,x,y,y0:V.ly,p0:V.lp,mv:0,t:performance.now()};else if(!t&&G.phase==='set')snap()});
  HC.addEventListener('pointermove',e=>{if(!G)return;const[x,y]=xy(e);if(e.pointerType==='mouse'&&!TOUCH)V.mx=cl((x/HW-.5)*2,-1,1);if(G.aim&&V.aimId===e.pointerId){if(!canAim()){G.aim=false;return}P.shift=e.shiftKey;G.aimP=aimAt(x,y);return}
    const d=V.ldrag;if(d&&d.id===e.pointerId){const k=1.9*Math.tan(CAM.fov*PI/360)*CAM.aspect/HW;d.mv=Math.max(d.mv,Math.hypot(x-d.x,y-d.y));if(d.mv>8){V.ly=cl(d.y0-(x-d.x)*k,-1.75,1.75);V.lp=cl(d.p0+(y-d.y)*k*.6,-.3,.4)}}});
  const up=e=>{if(!G)return;const cn=e.type==='pointercancel';if(V.chgId===e.pointerId){V.chgId=null;if(G.chg)chgRelease(cn);return}
    if(G.aim&&V.aimId===e.pointerId){V.aimId=null;G.aim=false;if(cn||!canAim())return;P.shift=e.shiftKey;const[x,y]=xy(e),t=aimAt(x,y),ar=aimRec(t);if(ar.r)throwBall(t.x,t.y,e.shiftKey||P.lob,ar.r);P.shift=false;return}
    const d=V.ldrag;if(d&&d.id===e.pointerId){V.ldrag=null;V.lp=0;if(!cn&&d.mv<9&&performance.now()-d.t<450&&G.phase==='set')snap()}};
  HC.addEventListener('pointerup',up);HC.addEventListener('pointercancel',up);
  addEventListener('keydown',e=>{if(S.intro&&(e.key===' '||e.key==='Enter'||e.key==='Escape')){e.preventDefault();e.stopPropagation();S.intro.end()}},true)}

// ================= HOOKS: each one falls through to the original when 3D is off =================
const live=()=>M.on&&!failed&&window.THREE&&G&&!G.demo;
const oSnap=snap;snap=function(){const r=oSnap();if(live()&&G&&G.phase==='live'){V.ly=0;V.lp=0}return r};
const oCeleb=startCeleb;startCeleb=function(c){if(!live())return oCeleb(c);const f=G.forceCeleb;G.forceCeleb=pick(['backflip','team','spike','griddy','dance','point']);try{return oCeleb(c)}finally{G.forceCeleb=f}};
const oIntro=playIntro;playIntro=function(done){if(!M.on||failed||!window.THREE||G.demo||G.skipIntro){if(M.on&&!failed&&!window.THREE&&!G.demo&&!G.skipIntro){let f=0;const go=()=>{if(!f){f=1;playIntro(done)}};loadThree().then(go).catch(()=>{failed=true;go()});return}return oIntro(done)}
  let fin=false;S.intro={t:0,end(){if(fin)return;fin=true;S.intro=null;V.mode='';$('#bug').classList.remove('hl');if(G&&G.ents.length&&S.lined){G.ents=[]}S.lined=false;done()}};$('#bug').classList.add('hl');
  // both teams lined up at midfield for the walk-on shot
  try{const y=G.yard;G.yard=50;setupFormation();G.yard=y;G.dcall='c3';alignShell();S.lined=true}catch(e){console.error(e)}};
const oEnt=entRect;entRect=function(e){if(!live()||!CV||CV.style.display!=='block'||!e||!S.act[e.role])return oEnt(e);const o=proj(e.x,1.2,e.y),r=HC.getBoundingClientRect(),h=cl(HH*1.1/Math.max(2,o.d),40,160);if(o.beh)return null;return{left:r.left+o.x-h*.4,top:r.top+o.y-h*.5,width:h*.8,height:h}};
const oOver=endGame;endGame=function(){S.intro=null;return oOver()};
})();
