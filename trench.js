// Trench: who rushes, who blocks whom, and how every one on one goes. The game and the blocking lab both run this file.
// Yards. x runs downfield, y runs to the quarterback's right.
var TRENCH=(()=>{
const cl=(v,a,b)=>v<a?a:v>b?b:v,hy=Math.hypot,mix=(a,b,k)=>a+(b-a)*k,OLN=['LT','LG','C','RG','RT'],DLN=['DE1','DT1','DT2','DE2'];
let rnd=Math.random;const rr=(a,b)=>a+(b-a)*rnd();
const SPLIT=1.75; // center to center: a man plus a two and a half foot split
const LINE={LT:-2*SPLIT,LG:-SPLIT,C:0,RG:SPLIT,RT:2*SPLIT,TE:5.35};
const PBK={RB:-14,TE:-7,WR1:-16,WR2:-16,WR3:-16}; // backs and tight ends lose to linemen more often than linemen do

// ---------- the front: where the big men line up, and which lane each rusher owns
// o: {n rushers listed by role, mug: blitzers walked up, stunt}
function front(W,o={}){const R=W.R,L=W.los,M=W.mid,ru=new Set(o.rush||DLN),three=!ru.has('DT2')||!ru.has('DT1');
  const put=(k,dx,dy)=>{const e=R[k];if(!e)return;e.x=Math.min(119,L+dx);e.y=M+dy;e.homeX=e.x;e.homeY=e.y};
  put('DE1',1.12,-LINE.RT-.95-(o.wide||0));put('DE2',1.12,LINE.RT+(o.te?.92:.98)+(o.wide||0)*(o.te?0:1));
  if(three){put('DT1',1.05,ru.has('DT1')?0:-LINE.RG-.5);put('DT2',1.05,ru.has('DT2')?0:LINE.RG+.5)}else{put('DT1',1.05,-LINE.RG-.55);put('DT2',1.05,.62)}
  const lane={DE1:{e:-1,g:-4.6},DE2:{e:1,g:4.6},DT1:{e:0,g:three?-.3:-2.6},DT2:{e:0,g:three?.3:.9}};
  const mike=o.mike||(three?'AL':rnd()<.6?'AL':'BR'),G_={AL:-.85,AR:.85,BL:-2.6,BR:2.6};
  if(ru.has('LB2')){lane.LB2={e:0,g:G_[mike]};if(o.mug!==false)put('LB2',rr(1.7,2.6),G_[mike]*.95)}
  if(ru.has('LB1')){lane.LB1={e:-1,g:-6,out:1};if(o.mug!==false)put('LB1',1.7,-LINE.RT-2.9);lane.DE1={e:0,g:-2.75}}
  if(ru.has('LB3')){lane.LB3={e:1,g:6,out:1};if(o.mug!==false)put('LB3',1.7,LINE.RT+(o.te?3.1:2.9));if(!ru.has('LB2')||mike!=='BR')lane.DE2={e:0,g:2.75}}
  if(ru.has('S1'))lane.S1={e:0,g:ru.has('LB2')&&mike==='AL'?(ru.has('LB1')?-4.4:-2.7):-.85};if(ru.has('S2'))lane.S2={e:ru.has('LB3')?0:1,g:ru.has('LB3')?4.4:6,out:ru.has('LB3')?0:1};
  if(o.mug!==false)for(const k of['S1','S2'])if(ru.has(k))put(k,lane[k].out?1.9:3.4,lane[k].g*(lane[k].out?1.06:1));
  for(const k of['CB1','CB2'])if(ru.has(k))lane[k]={e:k==='CB1'?-1:1,g:k==='CB1'?-6.5:6.5,out:1};
  for(const k of ru){const e=R[k];if(e){e.lane=lane[k]||{e:0,g:0};e.way=null}}
  W.stunt=o.stunt||'';const st=W.stunt;
  // twists: the first man goes and occupies two, the second loops behind him
  if(st==='TEL'&&ru.has('DE1')&&ru.has('DT1')){R.DT1.way=[{x:-.7,y:-4.0,p:1}];R.DE1.way=[{x:.55,y:-4.6,hold:.42},{x:.35,y:-1.5},{x:-1.5,y:-.95}]}
  if(st==='TER'&&ru.has('DE2')&&ru.has('DT2')){R.DT2.way=[{x:-.7,y:4.0,p:1}];R.DE2.way=[{x:.55,y:4.6,hold:.42},{x:.35,y:1.5},{x:-1.5,y:.95}]}
  if(st==='ETL'&&ru.has('DE1')&&ru.has('DT1')){R.DE1.way=[{x:-.8,y:-1.9,p:1}];R.DT1.way=[{x:.8,y:-2.4,hold:.4},{x:.5,y:-4.6},{x:-2,y:-5}]}
  if(st==='ETR'&&ru.has('DE2')&&ru.has('DT2')){R.DE2.way=[{x:-.8,y:1.9,p:1}];R.DT2.way=[{x:.8,y:1.5,hold:.4},{x:.5,y:4.6},{x:-2,y:5}]}
  if(st==='TT'&&ru.has('DT1')&&ru.has('DT2')&&!three){R.DT2.way=[{x:-.7,y:-1.5,p:1}];R.DT1.way=[{x:.75,y:-2.0,hold:.36},{x:.5,y:1.1},{x:-1.3,y:1.2}]}
}
// ---------- the protection
// Linemen keep their left to right order, so nobody crosses a teammate. Inside threats get blocked before outside ones.
// Anyone nobody can reach is the quarterback's problem: that is the hot man.
function solve(W,th,free){const M=W.mid,q=W.qb,line=free.filter(b=>b.role!=='RB').sort((a,b)=>a.y-b.y),rb=free.find(b=>b.role==='RB'),n=line.length,m=th.length;th=th.slice().sort((a,b)=>a.py-b.py);
  const un=d=>18.5-Math.min(7.5,Math.abs(d.py-q.y)*1.05),C=line.map(b=>th.map(d=>{const at=b.eng&&b.eng.d===d,by=b.y;let dy=Math.abs(d.py-by);const late=d.e.x<b.x-.4?3+3*(b.x-d.e.x):0,far=hy(d.e.x-b.x,d.py-by);let c=Math.pow(dy,1.55)*.95+late+(far>4.2?4:0);
      if(b.role==='TE'){if(d.py<M+LINE.RT-.2)c+=6;if(DLN.includes(d.e.role))c+=2.6}if(at)c-=2.4;else if(b.tr&&b.tr.who===d.e)c-=1.1;if(b.role==='C'&&!at)c+=.12;
      // the guard and tackle own the men over them; a lineman who can hold his ground should
      return c}));
  let best=null;const tryRB=k=>{const keep=th.map((d,i)=>i).filter(i=>i!==k),mm=keep.length;const D=Array.from({length:n+1},()=>new Float64Array(mm+1).fill(1e9)),P=Array.from({length:n+1},()=>new Int8Array(mm+1));D[0][0]=0;
    for(let j=1;j<=mm;j++){D[0][j]=D[0][j-1]+un(th[keep[j-1]]);P[0][j]=2}
    for(let i=1;i<=n;i++){D[i][0]=0;P[i][0]=1;for(let j=1;j<=mm;j++){const a=D[i-1][j-1]+C[i-1][keep[j-1]],b=D[i-1][j],c=D[i][j-1]+un(th[keep[j-1]]);if(a<=b&&a<=c){D[i][j]=a;P[i][j]=0}else if(b<=c){D[i][j]=b;P[i][j]=1}else{D[i][j]=c;P[i][j]=2}}}
    let v=D[n][mm];if(k>=0){const d=th[k],big=DLN.includes(d.e.role);v+=1.6+(big?3.4:0)+Math.abs(d.py-q.y)*.34+(rb.eng&&rb.eng.d===d.e?-3:rb.tr&&rb.tr.who===d.e?-1.4:0)+(d.e.x<rb.x-.5?6:0)}
    if(!best||v<best.v-1e-6){const mp=new Map();let i=n,j=mm;while(i>0||j>0){const p=P[i][j];if(p===0){mp.set(line[i-1],th[keep[j-1]].e);i--;j--}else if(p===1)i--;else j--}if(k>=0)mp.set(rb,th[k].e);best={v,mp}}};
  tryRB(-1);if(rb)for(let k=0;k<m;k++)tryRB(k);return best?best.mp:new Map()}
const seen=(W,d)=>d.tr&&d.tr.know<=W.t; // has the line recognized him as a rusher yet
// where he will cross the blockers' level
function proj(W,d){const L=W.los,ln=d.lane||{g:0,e:0},t=W.t;let y=d.y;if(t<.05)y=d.way?d.y:d.x>L+3?mix(d.y,W.mid+ln.g,.5):mix(d.y,W.mid+ln.g,.6);else if(!d.eng)y=d.y+cl(d.vy*.28,-1.1,1.1);return{e:d,py:y}}
function assign(W,force){const bl=W.B.filter(b=>b.down<=0&&!(b.stun>0)&&!b.busy),th=W.D.filter(d=>d.down<=0&&seen(W,d)).map(d=>proj(W,d));const mp=solve(W,th,bl);let ch=false;
  for(const b of bl){const want=mp.get(b)||null,T=b.tr;if(T.who===want){T.pend=undefined;continue}
    if(force||W.t<.02){T.who=want;ch=true;continue}
    if(T.pend!==want){T.pend=want;T.pt=W.t+(T.who&&want?T.see*(want.way||T.who.way?1.5:1):T.who?.10:T.see*.5)}else if(W.t>=T.pt){T.who=want;T.pend=undefined;ch=true}}
  if(ch||force)W.hot=W.D.filter(d=>d.down<=0&&!W.B.some(b=>b.tr.who===d))}
// ---------- the snap
// stay: which of RB and TE are in to block
function start(W,o){rnd=o.rnd||Math.random;W.t=0;W.engs=[];W.press=null;const R=W.R;W.D=(o.rush||DLN).map(k=>R[k]).filter(Boolean);W.B=OLN.concat(o.stay||[]).map(k=>R[k]).filter(Boolean);W.hard=o.hard||1;W.rate=o.rate||W.rate;W.onHit=o.onHit||null;
  for(const b of W.B){const pb=W.rate(b,'pbk')+(PBK[b.role]||0);b.tr={k:'b',st:'set',who:null,pb,st_:W.rate(b,'str'),see:cl(.34-(pb-70)*.006+rr(-.05,.07),.10,.55),x0:b.x,y0:b.y,imp:0,ph:rnd(),lat:rr(.02,.08)};b.stun=0}
  for(const d of W.D){const dl=DLN.includes(d.role),pr=W.rate(d,'prs');const depth=d.x-W.los;d.tr={k:'r',st:'rush',pr,st_:W.rate(d,'str'),go:dl?rr(.08,.2):rr(.02,.16),know:dl?0:depth<3?(rnd()<.82?0:rr(.12,.3)):rr(.22,.42),wi:0,wt:0,imp:0,n:0,adv:0,tired:0,vm:(d.spd||7)*(d.lane&&d.lane.e?.80:dl?.66:.80),sty:rnd()}}
  assign(W,true)}
// ---------- moves
const MV={bull:[1.0,1.5],long:[.9,1.2],rip:[.50,.62],swim:[.46,.58],club:[.42,.52],spin:[.52,.62]};
function pick(W,e){const d=e.d,T=d.tr,edge=d.lane&&d.lane.e&&!d.way,s=edge?d.lane.e:0,deep=d.x<W.qb.x+1.4,z=T.sty;let w;
  if(edge&&deep)w=[['spin',5],['club',3],['bull',1]];
  else if(edge)w=[['rip',4+z*2],['swim',2],['club',1.6],['bull',T.n?2.5:1.2+z],['long',1.6],['spin',W.los-d.x>2?1.4:.1]];
  else w=[['bull',3.4+(T.st_-78)*.08],['rip',2.2],['swim',2.4],['club',2],['long',1.2],['spin',.7]];
  if(d.role[0]==='L'||d.role[0]==='S'||d.role[0]==='C')w=w.concat([['swim',2],['rip',1.5]]);
  let t=0;for(const a of w)t+=Math.max(.1,a[1]);let r=rnd()*t,k='rip';for(const a of w){r-=Math.max(.1,a[1]);if(r<=0){k=a[0];break}}
  if(W.force)k=W.force;
  // outside for a speed move; a spin, or anything once he is too deep, comes back inside
  let side=s||(e.ang>.12?1:e.ang<-.12?-1:rnd()<.5?-1:1);if(edge&&(k==='spin'||deep))side=-s;else if(edge&&rnd()<.16)side=-s;
  // help on one side: work away from it
  if(e.dbl){const hs=Math.sign((e.dbl.y-d.y))||1;side=-hs}
  const D_=MV[k],B=e.o.tr;let p=.10+(T.pr-B.pb)*.0072+T.adv*.10+cl(W.t-1.7,0,4)*.050;if(k==='bull'||k==='long')p=p*.55+(T.st_-B.st_)*.004;if(e.first)p+=e.first;e.first=0;if(e.dbl)p*=.20;if(d.ab&&d.ab.has&&d.ab.has('edge'))p*=1.25;p=cl(p/Math.pow(W.hard,1.5),.012,.8);
  e.mv={k,side,t:0,d:rr(D_[0],D_[1]),ok:W.fok!=null?W.fok:rnd()<p};T.n++}
function engage(W,b,d){const cx=(b.x+d.x)/2,cy=(b.y+d.y)/2,e={o:b,d,cx,cy,pass:true,tr:true,chk:.3,dbl:null,t:0,ang:0,vx:(d.vx*.55+b.vx*.45),vy:(d.vy*.55+b.vy*.45),mv:null,nx:rr(.22,.55),sep:1.06,rec:0,anc:0};
  const g=goal(W,d),u=[b.x-d.x,b.y-d.y];e.ang=Math.atan2(g[0]*u[1]-g[1]*u[0],g[0]*u[0]+g[1]*u[1]);const hit=cl((hy(d.vx-b.vx,d.vy-b.vy)-1)/6,.15,1);b.tr.imp=hit;d.tr.imp=hit*.8;b.tr.pt0=W.t;b.eng=e;d.eng=e;
  // a blocker caught leaning or late gives the rusher a head start on his first move
  e.first=cl((Math.abs(e.ang)-.55)*.5,0,.4);e.pow=hit*(d.tr.st_-b.tr.st_+14)*.02;W.engs.push(e);if(W.onHit)W.onHit(e,hit);return e}
function part(W,e,how){if(e.done)return;e.done=true;const{o,d}=e;if(d.eng===e)d.eng=null;if(o.eng===e)o.eng=null;if(e.dbl){if(e.dbl.eng===e)e.dbl.eng=null;e.dbl=null}
  if(how==='beat'){o.stun=rr(.28,.42);o.tr.st='beat';o.tr.who=null;o.tr.beat=d;d.tr.st='free';d.tr.ft=W.t;d.moveT=.18;d.tr.ex=e.mv?e.mv.side:0;if(!W.press)W.press={t:W.t,d,how:e.mv?e.mv.k:'push'}}}
// which way this rusher wants to go right now
function goal(W,d){const q=W.qb,L=W.los,M=W.mid,T=d.tr,w=d.way&&d.way[T.wi];let tx,ty;
  if(w){tx=L+w.x;ty=M+w.y}else{const ln=d.lane||{e:0,g:0};if(ln.e&&d.x>q.x+.9){const dep=d.x-q.x;tx=q.x+cl(dep*.35,0,2.2);ty=q.y+ln.e*cl(dep*.62+.2,.5,ln.out?5.6:4.7);if(d.x>L+.2){tx=L-2.2;ty=M+ln.e*(ln.out?6.2:5.3)}}else if(!ln.e&&d.x>L-.6){tx=L-1.6;ty=M+ln.g}else{tx=q.x;ty=q.y}}
  const dx=tx-d.x,dy=ty-d.y,l=hy(dx,dy)||1;return[dx/l,dy/l,l]}
function steer(e,tx,ty,v,k,dt){const dx=tx-e.x,dy=ty-e.y,l=hy(dx,dy),s=Math.min(v,l*5.5),a=1-Math.exp(-k*dt);const ux=l>1e-4?dx/l*s:0,uy=l>1e-4?dy/l*s:0;e.vx+=(ux-e.vx)*a;e.vy+=(uy-e.vy)*a;e.x+=e.vx*dt;e.y+=e.vy*dt}
// ---------- one tick
function tick(W,dt){W.t+=dt;const t=W.t,q=W.qb,L=W.los,M=W.mid;
  for(const e of W.B.concat(W.D)){e.tr.imp*=Math.exp(-5*dt);if(e.stun>0&&W.own)e.stun-=dt}
  W.at=(W.at||0)-dt;if(W.at<=0){W.at=.05;assign(W)}
  // ---- rushers who are not locked up
  for(const d of W.D){const T=d.tr;if(d.down>0){d.vx*=.9;d.vy*=.9;continue}if(d.eng||d.stun>0)continue;if(t<T.go){d.vx=d.vy=0;continue}
    const w=d.way&&d.way[T.wi];if(w){T.wt+=dt;if(hy(L+w.x-d.x,M+w.y-d.y)<.55||w.hold&&T.wt>w.hold||T.wt>1.5){T.wi++;T.wt=0}}
    const g=goal(W,d),ramp=1-Math.exp(-(t-T.go)*(d.lane&&d.lane.e?3.6:4.4));let v=T.vm*(.25+.75*ramp);if(w&&!w.p)v*=.72;if(T.st==='free'){v=(d.spd||7)*.86*cl(.62+(t-T.ft)*1.6,.62,1);const h=W.B.find(b=>b.tr.beat===d&&hy(b.x-d.x,b.y-d.y)<1.15);if(h&&t-T.ft<.45)v*=.84}
    if(!q.hasBall)v*=.45;
    // squeeze round bodies instead of running through them
    let sx=0,sy=0;for(const o of W.B.concat(W.D)){if(o===d||o.down>0)continue;const ox=d.x-o.x,oy=d.y-o.y,l=hy(ox,oy);if(l<.95&&l>.01){const f=(.95-l)*2.2;sx+=ox/l*f;sy+=oy/l*f}}
    const nx=g[0]+sx*.55,ny=g[1]+sy,l=hy(nx,ny)||1;steer(d,d.x+nx/l*Math.max(.6,g[2]),d.y+ny/l*Math.max(.6,g[2]),v,T.st==='free'?9:7,dt)}
  // ---- blockers who are not locked up
  const LN=W.B.filter(b=>b.role!=='RB').sort((a,b)=>a.tr.y0-b.tr.y0);
  for(const b of W.B){const T=b.tr;if(b.down>0||b.busy){continue}if(b.eng&&b.eng.o===b)continue;
    if(b.stun>0){const m=T.beat;if(m){steer(b,m.x,m.y,2.2,5,dt)}else{b.vx*=.9;b.vy*=.9;b.x+=b.vx*dt;b.y+=b.vy*dt}continue}
    if(t<T.lat){continue}
    const d=T.who,ol=b.role!=='RB',tk=b.role==='LT'||b.role==='RT'||b.role==='TE',sd=Math.sign(T.y0-M)||0;
    if(d&&d.down<=0){if(b.eng&&b.eng.dbl===b&&b.eng.d!==d){b.eng.dbl=null;b.eng=null}
      const D=hy(d.x-b.x,d.y-b.y),dx=d.x+d.vx*.12,dy=d.y+d.vy*.12;T.st=D<2.2?'ready':'set';
      if(d.eng&&d.eng.o!==b){ // a teammate has him: take him over, or help until he lets go
        const e=d.eng;steer(b,d.x+(b.x-d.x)*.6,d.y+(b.y-d.y)*.6,3,8,dt);if(D<1.12&&e.o.tr.who!==d&&e.o.tr.who){const o=e.o;part(W,e);engage(W,b,d);o.tr.st='set'}continue}
      let px,py,v;
      if(d.x>b.x-.25||ol&&t<.8){ // between him and the passer, a half man inside
        const wide=Math.abs(d.y-T.y0)>1.1||d.lane&&d.lane.e;let depth;if(!ol){const k=.42;px=cl(d.x+(q.x-d.x)*k,q.x+1.7,L-1.6);v=b.spd*.66}else{depth=tk&&wide?cl(t*2.1,0,3.4):cl(t*1.7,0,tk?1.3:.95);px=Math.min(T.x0,L-1-depth);v=tk?2.95:2.6;if(d.x-px>1.5&&D<2.6)px=Math.min(T.x0+.1,px+.25)}
        const k=cl((dx-px)/((dx-q.x)||1),0,1.2);py=dy+(q.y-dy)*k;py+=(M-py)*(ol?.045:0)*(d.lane&&d.lane.e?1:0);if(d.way&&ol)py=mix(py,cl(dy,T.y0-1.6,T.y0+1.6),.6)}
      else{px=d.x+(q.x-d.x)*.35;py=d.y+(q.y-d.y)*.35;v=(b.spd||6)*(ol?.72:.85);T.st='chase'}
      // shoulder to shoulder: do not run through the man next to you
      if(ol)for(const o of LN){if(o===b||o.down>0)continue;const gy=b.y-o.y,gx=b.x-o.x;if(Math.abs(gx)<.8&&Math.abs(gy)<.8)py+=Math.sign(gy||T.y0-o.tr.y0)*(.8-Math.abs(gy))*.9}
      steer(b,px,py,v,ol?9:7,dt);
      if(!d.eng&&D<1.12&&(d.x>b.x-.75||T.st==='chase'&&D<.9))engage(W,b,d)}
    else{ // nobody to block: find work
      if(!ol){ // the back checks inside out, square in front of the passer, then helps on the edge
        const e=t>.95?W.engs.find(e=>(!e.dbl||e.dbl===b)&&!e.done&&e.d.lane&&e.d.lane.e&&hy(e.cx-b.x,e.cy-b.y)<3.2&&e.d.x<L-1.6):null;if(e&&e.o.role!=='RB'){T.st='help';helpOn(W,b,e,dt);continue}
        if(b.eng&&b.eng.dbl===b){b.eng.dbl=null;b.eng=null}T.st='scan';steer(b,cl(q.x+2.1,q.x+1.2,L-2.6),q.y+(Math.sign(T.y0-M)||1)*.95,(b.spd||7)*.5,6,dt);continue}
      let best=null,bs=1e9;for(const e of W.engs){if(e.done||e.o===b||e.dbl&&e.dbl!==b||e.o.role==='RB')continue;const D=hy(e.d.x-b.x,e.d.y-b.y);if(D>3.4)continue;const s=D-(b.eng===e?1.2:0)-(e.d.tr.pr-e.o.tr.pb)*.03+(e.d.lane&&e.d.lane.e&&!tk?.9:0);if(s<bs){bs=s;best=e}}
      if(best&&t>.22){T.st='help';helpOn(W,b,best,dt)}else{if(b.eng&&b.eng.dbl===b){b.eng.dbl=null;b.eng=null}T.st='scan';steer(b,Math.min(T.x0,L-1-cl(t*1.5,0,tk?1.6:1.0)),mix(T.y0,q.y,.08),1.9,7,dt)}}}
  // ---- one on ones
  for(const e of W.engs)if(!e.done)fight(W,e,dt);W.engs=W.engs.filter(e=>!e.done)}
function helpOn(W,b,e,dt){const d=e.d,ux=e.o.x-d.x,uy=e.o.y-d.y,l=hy(ux,uy)||1,sg=Math.sign((b.y-e.o.y)||(b.tr.y0-e.o.tr.y0))||1;
  // hip to hip with his teammate, inside hand on the man, eyes up
  const a=Math.atan2(uy,ux)-sg*1.02,tx=d.x+Math.cos(a)*.92,ty=d.y+Math.sin(a)*.92;steer(b,tx,ty,3.4,8,dt);if(!e.dbl&&hy(tx-b.x,ty-b.y)<.42){e.dbl=b;if(b.eng&&b.eng!==e&&b.eng.dbl===b)b.eng.dbl=null;b.eng=e;b.tr.imp=.5}else if(e.dbl===b&&hy(tx-b.x,ty-b.y)>1.1){e.dbl=null;b.eng=null}}
function fight(W,e,dt){const{o,d}=e,q=W.qb,T=d.tr,B=o.tr;e.t+=dt;if(o.down>0||d.down>0){part(W,e,d.down>0?'':'beat');return}
  // the solver gave this blocker someone else and nobody is coming to take over: let go when the new man is on top of him
  if(B.who&&B.who!==d){const n=B.who,near=hy(n.x-o.x,n.y-o.y)<1.75;B.rel=(B.rel||0)+(near?dt*2.2:dt);if(B.rel>.30){B.rel=0;part(W,e);d.tr.st='rush';return}}else B.rel=0;
  const w=d.way&&d.way[T.wi];if(w){T.wt+=dt;if(hy(W.los+w.x-d.x,W.mid+w.y-d.y)<.6||T.wt>.9){T.wi++;T.wt=0}}
  const g=goal(W,d),edge=d.lane&&d.lane.e&&!d.way,dep=d.x-q.x;const adv=(T.pr-B.pb)*.01+(T.st_-B.st_)*.006;let v=edge?cl(dep*.42,.35,2.0):.34,sep=1.06,want=0,k=5;v*=1+adv;
  if(e.mv){const m=e.mv;m.t+=dt;const p=m.t/m.d;
    if(m.k==='bull'||m.k==='long'){const drive=Math.sin(cl(p*1.15,0,1)*Math.PI);v=mix(v,(m.ok?2.5:1.25)*(1+adv*1.5)+(e.pow||0),drive);sep=m.k==='bull'?.94:1.12;want=e.ang*.6;e.anc=mix(e.anc,m.ok?.25:1,1-Math.exp(-3*dt));if(p>=1){if(m.ok){T.adv+=1;if(rnd()<.10&&T.st_>B.st_-4&&!e.dbl&&W.falls!==false){o.down=1.7;o.vx=-1.8;part(W,e,'beat');return}e.first=.34}e.mv=null;e.nx=m.ok?.12:rr(.3,.7)}}
    else{const go=cl((p-.18)/.82,0,1);want=m.side*(m.ok?1.95:.62)*go*(m.ok?1:p<.75?1:cl((1-p)*4,0,1));k=m.ok?9:7;v=mix(v,m.ok?2.6:.7,go*.8);sep=.94;if(m.ok&&(p>=1||Math.abs(e.ang)>1.45)){part(W,e,'beat');return}if(p>=1){e.mv=null;e.nx=rr(.34,.85);T.tired+=.06}}}
  else{e.anc=mix(e.anc,.25,1-Math.exp(-2*dt));e.nx-=dt;want=edge?d.lane.e*.20:0;if(e.nx<=0&&q.hasBall&&!w)pick(W,e)}
  if(e.dbl){v*=.34;sep=.98}
  if(!q.hasBall)v*=.3;
  e.ang+=cl((want-e.ang)*(1-Math.exp(-k*dt)),-7*dt,7*dt);e.sep=mix(e.sep,sep,1-Math.exp(-8*dt));
  const a=1-Math.exp(-6*dt);e.vx+=(g[0]*v-e.vx)*a;e.vy+=(g[1]*v-e.vy)*a;
  // bodies take up room: pairs do not slide through each other
  for(const f of W.engs){if(f===e||f.done)continue;const ox=e.cx-f.cx,oy=e.cy-f.cy,l=hy(ox,oy);if(l<1.3&&l>.01){e.vx+=ox/l*(1.3-l)*dt*9;e.vy+=oy/l*(1.3-l)*dt*22}}
  e.cx+=e.vx*dt;e.cy+=e.vy*dt;const c=Math.cos(e.ang),s=Math.sin(e.ang),ux=g[0]*c-g[1]*s,uy=g[0]*s+g[1]*c,h=e.sep/2,f=1-Math.exp(-(e.t<.3?9:16)*dt);
  for(const[m,sg]of[[o,1],[d,-1]]){const tx=e.cx+ux*h*sg,ty=e.cy+uy*h*sg,ox=m.x,oy=m.y;m.x+=(tx-m.x)*f;m.y+=(ty-m.y)*f;const sm=1-Math.exp(-18*dt);m.vx+=((m.x-ox)/dt-m.vx)*sm;m.vy+=((m.y-oy)/dt-m.vy)*sm}
  T.st=B.st='lock';T.mv=e.mv;B.mv=e.mv;B.v=v;T.v=v;
  if(q.hasBall&&hy(q.x-d.x,q.y-d.y)<1.55&&hy(q.x-o.x,q.y-o.y)<.95)part(W,e,'beat')}
function step(W,dt){const n=Math.max(1,Math.ceil(dt/.0125));for(let i=0;i<n;i++)tick(W,dt/n)}
// a play that turns into a scramble hands the engagements back to run blocking
function off(W){for(const e of W.engs){e.pass=false;e.tr=false}}
const world=o=>({t:0,engs:[],R:o.R,qb:o.qb,los:o.los,mid:o.mid,rate:o.rate});
return{world,front,start,step,assign,solve,off,part,LINE,OLN,DLN,SPLIT}})();
if(typeof module!=='undefined')module.exports=TRENCH;
