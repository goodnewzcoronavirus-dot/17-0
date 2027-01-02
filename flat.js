// The flat: you have just caught a checkdown in the rain and there is one man to beat. The real game runs all of it: 22 men, the stick, the swipes, the tackling.
// Only the juke is different. It uses the one from the Juke Lab, and your timing decides it, not a roll of the dice. Loaded by flat.html only.
(()=>{'use strict';
const K_=.87,JK=()=>M3D.JK,$F=s=>document.querySelector(s),T={n:0,won:0,why:''},LOG=[];
window.FLAT={T,LOG,next:flatNext,o:null,get target(){return target}};
m3Load=function(){return M3D.p||(M3D.p=new Promise((ok,no)=>{const s=document.createElement('script');s.src='flat-engine.js?v='+M3V;s.onload=()=>M3D.assets.then(ok,no);s.onerror=no;document.head.appendChild(s)}).then(()=>{const J=JK();J.on=true;J.won=won}).catch(e=>{M3D.p=null;throw e}))};
renderTitle=function(){};
// ---------- one catch, over and over
/** sd: +1 the right flat, -1 the left. off: how far inside (-) or outside (+) he lines up, in yards. ahead: how far downfield he is */
function flatNext(o){o=o||FLAT.o||{};if(!G)return;const sd=o.sd||(Math.random()<.6?1:-1),Y=d=>MID+sd*d;if(JK())JK().clear();
  Object.assign(G.c,{clock:G.c.qLen,q:1,run:false});G.down=1;G.poss='U';G.yard=o.yard||ri(24,44);G.fd=G.yard+10;G.timeouts=3;G.dcall='c3';G.dblitz=false;G.ball=null;G.carrier=null;G.result=null;G.engs=[];G.mv=null;G.mvQ=null;G.mvCD=0;G.whiffT=0;G.tk=null;G.tokD=null;G.threat=null;G.won=null;G.celeb=null;G.cool={};G.hlCD=0;G.bt=1;G.forced=null;G.t=1.6;Q=null;
  setupFormation();G.play={kind:'pass',name:'',run:null,rec:null,rusher:null,startYard:G.yard,src:null,pa:false};G.rp=rushPlan();assignDefense();
  const R=G.R,L=G.los,set=(k,dx,d)=>{const e=R[k];e.x=e.homeX=Math.min(118,L+dx);e.y=e.homeY=clamp(Y(d),1.5,51.8);e.vx=e.vy=0;return e},eng=(a,b)=>{const o=R[a],d=R[b],e={o,d,cx:(o.x+d.x)/2,cy:(o.y+d.y)/2,pass:false,chk:1.7};o.eng=e;d.eng=e;G.engs.push(e)};
  const A=o.ahead||rnd(19,23),off=o.off??rnd(-2.6,1.2),x0=1.2;
  // you, your man, and the one behind him
  set('RB',x0,17);set(sd>0?'LB3':'LB1',x0+A,17+off);set(sd>0?'S2':'S1',x0+A+rnd(13,17),11+rnd(-2,3));
  // everybody else is where a checkdown leaves them: the corner blocked outside, the rush behind you, the far side too far away
  set('QB',-7,1);set(sd>0?'WR2':'WR1',9.2,22.6);set(sd>0?'CB2':'CB1',10.1,22.4);eng(sd>0?'WR2':'WR1',sd>0?'CB2':'CB1');
  set('WR3',7.4,5.5);set('LB2',8.3,5.9);eng('WR3','LB2');set('TE',17,-4);set(sd>0?'LB1':'LB3',9,-9);set(sd>0?'WR1':'WR2',22,-19);set(sd>0?'CB1':'CB2',23.5,-18);set(sd>0?'S1':'S2',30,-9);
  ['LT','LG','C','RG','RT'].forEach((k,i)=>set(k,-3.6-Math.abs(i-2)*.3,sd*(i-2)*1.9));[['LT','DE1',-4.1],['LG','DT1',-1.7],['RG','DT2',2.1],['RT','DE2',4]].forEach(([a,b,y])=>{set(b,-2.7,sd*y);R[a].y=R[b].y;eng(a,b)});
  for(const e of G.ents)if(e.side==='D'){e.readT=0;e.rush=false}
  G.R[sd>0?'S2':'S1'].readT=rnd(1.5,1.9);G.R[sd>0?'S1':'S2'].readT=1.4;
  G.phase='set';G.flat=3;if(M3D._)M3D._.V.fade=1}
function go(){const c=G.R.RB;G.play.rec=c;c.hasBall=true;G.qb.hasBall=false;startRun(c,null);c.vx=6.6;c.vy=0;c.catchT=.2;T.why='';try{SND.catchSmack()}catch(e){}for(const e of G.ents)if(e.side==='D'&&!e.eng){e.vx=-2;e.vy=0}}
pracNext=function(){flatNext()};
const _step=step;step=function(d){if(G&&G.flat){if(M3D._&&M3D._.S&&M3D._.S.env){M3D._.V.fade=1;if(--G.flat===0){delete G.flat;go()}}return}_step(d)};
// ---------- the juke
const mag=Math.hypot,yd=.9144;
/** the man in your way: metres to him, how fast that is closing, and where he is from straight ahead */
function target(c){const sp=mag(c.vx,c.vy)||1,f=[c.vx/sp,c.vy/sp];let b=null;for(const d of G.ents){if(d.side!=='D'||d.eng||d.down>0||d.stun>0)continue;const x=d.x-c.x,y=d.y-c.y,g=mag(x,y)||.01,al=(x*f[0]+y*f[1])/g;if(al<.6||g>11)continue;if(!b||g*yd<b.g)b={d,g:g*yd,cl:-(x*(d.vx-c.vx)+y*(d.vy-c.vy))/g*yd,side:Math.sign(f[0]*y-f[1]*x)||1}}return b}
let Q=null;const _try=tryMove;
tryMove=function(type,dir){const J_=JK();if(!G||G.phase!=='run'||!G.carrier||!J_||!J_.on)return _try(type,dir);const c=G.carrier,L=J_.live(c);if(L&&L.t<.6)return;if(type==='smart')type=smartPick(c);if(type!=='juke')return _try(type,dir);
  const m=target(c),D=J_.ROOM;if(!dir)dir=m?-m.side:1;if(!m){free(dir);return}
  // judged from when your thumb went down, like every other move in the game
  const ago=PRESS&&G.runT-PRESS.rt<.3?G.runT-PRESS.rt:0,pg=m.g+Math.max(0,m.cl)*ago,w=clamp((Rt(c.p,'agi')-Rt(m.d.p,'tak'))*.012,-.3,.5),far=D.far+w,near=D.near-w;
  if(m.g>far){if(m.g-far<m.cl*.10){Q={dir,t:G.runT,d:m.d};return}note('early',m.g);free(dir);return}
  const kind=pg>=near&&m.g>=near-.7?'great':pg>=D.last&&m.g>=1.15?'late':'';note(kind||'too late',m.g);if(!kind){free(dir);return}fire(c,m,dir,kind)};
function free(dir){G.mvCD=0;startMove('juke',dir,'free')}
function fire(c,m,dir,kind){Q=null;G.mvCD=0;startMove('juke',dir,'perfect');G.mv.elite=false;G.mvCD=.62;const J=JK().start(c,m.d,dir,kind,m.g);if(!J)return;if(G.tokD===m.d)G.tokD=null;G.tokCD=.3}
function note(k,g){T.n++;T.why=k==='great'?'':k;if(k==='great')T.won++;LOG.push({k,g:+g.toFixed(2),t:+G.runT.toFixed(2)});tally()}
function won(J){const c=J.c;try{stat(c.p,'btk');zoneAdd(c.p,.34)}catch(e){}c.boostT=Math.max(c.boostT||0,.6);G.cheer=Math.max(G.cheer||0,J.kind==='great'?2.4:.8);if(J.kind==='great')try{SND.crowdLevel(1.25);setTimeout(()=>{try{SND.crowdLevel(.6)}catch(e){}},3200)}catch(e){}}
// where the cut takes you, then the stick gets you back
const _steer=steer0;steer0=function(c,dt){const J=JK()&&JK().live(c);if(Q&&!J){if(G.runT-Q.t>.3||Q.d.down>0)Q=null;else{const m=target(c);if(m&&m.d===Q.d&&m.g<=JK().ROOM.far){note('great',m.g);fire(c,m,Q.dir,'great')}}}
  const N=JK()&&JK().live(c);if(!N)return _steer(c,dt);const x=c.x,y=c.y;_steer(c,dt);const sx=c.vx,sy=c.vy,p=JK().speed(N,dt),u=clamp((N.t-.5)/.45,0,1),k=u*u*(3-2*u);c.vx=p[0]+(sx-p[0])*k;c.vy=p[1]+(sy-p[1])*k;c.x=x+c.vx*dt;c.y=y+c.vy*dt;c.z=0};
// a mistimed juke is a tackle. Anybody else who reaches you mid-cut is an ordinary tackle too
const _con=contact;contact=function(d,c){const m=G.mv,on=m&&m.type==='juke'&&G.runT-m.t0<=MV.juke+.5;if(!on)return _con(d,c);const N=JK()&&JK().live(c);if(!N)return tackleAnim(d,c,'form');G.mv=null;try{return _con(d,c)}finally{if(G.phase==='run')G.mv=m;else N.off=1}};
const _ease=easeTime;easeTime=function(dt){const k=JK()&&JK().pace(dt);if(k){G.bt=k;return k}return _ease(dt)};
// ---------- the page
const tl=$F('#tally');function tally(){tl.textContent=`${T.won} of ${T.n}`+(T.why?`  ${T.why}`:'')}
phonePausedOff();function phonePausedOff(){const u=()=>innerHeight>innerWidth&&(navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches);let up=null;
  const fit=()=>{try{if(parent!==window&&parent.fitGame){up=false;parent.fitGame(window);document.body.classList.remove('phone');return}}catch(_){}const h=document.documentElement,w=innerWidth,H=innerHeight;up=u();h.classList.toggle('up',up);const s=document.body.style;if(up){s.width=H+'px';s.height=w+'px';s.transform=`translateX(${w}px) rotate(90deg)`}else s.width=s.height=s.transform='';const c=getComputedStyle($F('#edge')),e={t:c.paddingTop,r:c.paddingRight,b:c.paddingBottom,l:c.paddingLeft};for(const[k,v]of Object.entries(up?{st:e.r,sr:e.b,sb:e.l,sl:e.t}:{st:e.t,sr:e.r,sb:e.b,sl:e.l}))h.style.setProperty('--'+k,v);document.body.classList.remove('phone')};
  fit();for(const n of['resize','orientationchange','pageshow'])addEventListener(n,()=>{fit();setTimeout(fit,150);setTimeout(fit,500)});
  // upright phone: the picture is turned on its side, so the thumb has to be too
  for(const n of['pointerdown','pointermove','pointerup','pointercancel'])addEventListener(n,e=>{if(!up)return;const x=e.clientX,y=e.clientY,w=innerWidth;try{Object.defineProperty(e,'clientX',{value:y});Object.defineProperty(e,'clientY',{value:w-x})}catch(_){}},true)}
let ready=null;const begin=()=>ready||(ready=(async()=>{try{await autoLeague()}catch(e){}M3D.tod='rain';const t=makeLeague(),L_=t.teams||t,u=Math.max(0,L_.findIndex(x=>x.abbr==='SEA'));startMatch({userT:L_[u],oppT:L_[(u+5)%L_.length],userHome:true,qlen:5,custom:()=>[],save:()=>{},onEnd:null,noObj:1,label:'flat'});G.prac=1;document.body.classList.add('prac');hideOv();G.phase='idle'})());
FLAT.begin=begin;$F('#back').onclick=$F('#pracX').onclick=()=>location.replace('play.html');const b=$F('#go');b.onclick=()=>{try{audWake()}catch(e){}b.parentNode.remove();begin();tally()};
})();
