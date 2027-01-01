// Career screens, laid out like a sports page: cutout photos, ink headlines, icon buttons. The rules are in career.js.
const carHub=(()=>{
const q=s=>document.querySelector(s),K=CAR,c=()=>season.car,me=()=>season.teams[season.user];
const full=t=>(t.city+' '+t.name).trim(),M=n=>'$'+n+'M',ln=p=>p.name.split(' ').slice(1).join(' ');
let tab='week',lg='standings',sheet=null,fsel=null;
const ic=(n,cl='')=>`<svg class="ic ${cl}" viewBox="0 0 512 512" aria-hidden="true"><path d="${ICON[n]||ICON.star}"/></svg>`;
const SKI={spd:'spd',rte:'rte',hnd:'hnd',agi:'agi',arm:'arm',acc:'acc',poc:'poc',str:'str',blk:'blk',pbk:'pbk',rbk:'rbk',prs:'prs',tak:'tak',cov:'cov',pwr:'pwr',kac:'kac'};
const tint=t=>`--c1:${t.c1};--c2:${t.c2}`;
const age3=p=>p.age<=23?0:p.age<=28?1:2;
const face=(p,cl='')=>{const i=(p.fc||0)*3+age3(p);return`<span class="face ${cl}${p.id%2&&!cl.includes('vs')?' fl':''}" style="background-position:${(i%15)/14*100}% ${Math.floor(i/15)/6*100}%" aria-hidden="true"></span>`};
// gold is what he is today, the outline is how far he can go
const st=(n,pot)=>`<span class="st" role="img" aria-label="${n} stars${pot>n?', can reach '+pot:''}">${pot>n?`<u style="width:${pot*20}%"></u>`:''}<i style="width:${n*20}%"></i></span>`;
const ink=(v,cl='')=>`<span class="ink ${cl}"><i style="width:${Math.round(clamp(v,0,1)*100)}%"></i></span>`;
const coin=n=>`<span class="coin">${ic('coin')}${n}</span>`;
/** every button is an icon and a title */
const nb=(i,t,at='',o={})=>`<button class="nb ${o.go?'go':''} ${o.cl||''} ${o.off?'off':''}" ${at}${o.dis?' disabled':''}>${ic(i)}<b>${esc(t)}</b>${o.c?coin(o.c):''}</button>`;
const mood=(n,cl='')=>{const m=['M170 372q86-96 172 0','M178 358q78-52 156 0','M178 340h156','M178 320q78 62 156 0','M160 300q96 116 192 0'][n],b=n===0?'M140 170l76 40M372 170l-76 40':'';return`<svg class="ic md m${n} ${cl}" viewBox="0 0 512 512" role="img" aria-label="${['Toxic','Unhappy','Okay','Happy','All in'][n]}"><circle cx="256" cy="256" r="220"/><g fill="none" stroke="#f4eddc" stroke-width="34" stroke-linecap="round"><path d="${m}"/>${b?`<path d="${b}"/>`:''}</g><g fill="#f4eddc"><circle cx="184" cy="${n===0?232:216}" r="27"/><circle cx="328" cy="${n===0?232:216}" r="27"/></g></svg>`};
const badge=p=>p.up?`<span class="bdg up">${ic('up')}</span>`:p.inj?`<span class="bdg bad">${ic('hurt')}${p.inj}</span>`:p.rest?`<span class="bdg">${ic('rest')}</span>`:p.mor<32?`<span class="bdg pl">${mood(K.moodN(p))}</span>`:p.con<45?`<span class="bdg bad">${ic('rest')}</span>`:'';
/** a cutout with his name under it */
const fig=(p,x='',sub)=>`<button class="fig" data-p="${p.id}">${face(p)}${badge(p)}<b>${esc(ln(p))}</b><span>${sub||p.pos}</span>${st(K.stars(p.ovr))}${x}</button>`;
/** what he wants: green when he has it with you, red when he doesn't. The first one matters most */
const wantsUI=(p,cl='')=>`<div class="wants ${cl}">${K.wants(p).map((w,i)=>{const y=K.has(p,w);return`<span class="${y?'yes':'no'}${i?'':' top'}" role="img" aria-label="${K.wantT(w)}: ${y?'has it':'missing'}">${ic(K.wantI(w))}${cl==='mini'?'':`<b>${K.wantT(w)}</b>`}${ic(y?'ok':'x','tick')}</span>`}).join('')}</div>`;
const on=(sel,f)=>document.querySelectorAll(sel).forEach(e=>e.onclick=ev=>{ev.stopPropagation();try{SND.open()}catch(_){}f(e)});
const say=t=>toastUT(t);
// ---------- top of the page: your record, offense, defense, fans and credits. The cap only shows where you spend it ----------
function top(pay){const t=me(),C=c(),cu=K.capUsed(),f=C.fans,k=f<34?'low':f<67?'mid':'hi';
  return`<header class="mast${pay?" pay":""}"><div class="m-t"><b>The ${esc(t.city)} Huddle</b><span>${recStr(season.user)}</span></div>
   <div class="m-n" title="Offense">${ic('off')}${st(K.stars(t.off))}</div><div class="m-n" title="Defense">${ic('defn')}${st(K.stars(t.def))}</div>
   <div class="m-f ${k}" role="img" aria-label="Fans ${Math.round(f)} percent"><span class="crowd"><i style="width:${Math.max(4,f)}%"></i></span></div>
   ${pay?`<div class="m-n${cu>K.capMax()?' red':''}" title="Salary cap">${ic('cap')}<b>${Math.round(cu)}<em>/${K.capMax()}</em></b></div>`:''}<div class="m-n" title="Credits">${ic('coin','gold')}<b>${C.cr}</b></div></header>`}
const TABS=[['week','game','Game'],['team','players','Players'],['office','office','Office'],['news','mega','News'],['menu','menu','Menu']];
function frame(body,flow,cl=''){const C=c(),up=C.stars.some(p=>p.up),r=q('#car');
  r.innerHTML=top(flow?C.stage&&C.stage!=='review':tab==='team'||tab==='office')+`<div class="body${flow?' flow':''}">${flow?'':`<nav class="nav">${TABS.map(([k,i,n])=>`<button class="${k===tab?'on':''}" data-t="${k}"${k===tab?' aria-current="page"':''}>${ic(i)}<b>${n}</b>${k==='team'&&up?`<span class="bdg up">${ic('up')}</span>`:''}</button>`).join('')}</nav>`}<main class="pg ${cl}">${body}</main></div>`;
  r.style.cssText=tint(me());on('#car [data-t]',e=>{if(e.dataset.t==='menu')return renderTitle();tab=e.dataset.t;fsel=null;hub();scrollTo(0,0)});on('#car [data-p]',e=>openP(+e.dataset.p))}
function hub(){const has=season&&season.car;q('#car').classList.toggle('hidden',!has);q('#hubOld').classList.toggle('hidden',!!has);if(!has)return false;const C=c();K.feel();
  if(C.rep&&!C.rep.seen)report();else if(C.meet&&C.meet.length)meet();else if(C.rx)rxn();else if(C.stage==='review')review();else if(C.stage==='sign')signing();else if(C.stage==='draft')draftUI();else if(C.stage==='fa')freeAg();
  else(({week,team,office,news:newsUI})[tab]||week)();if(sheet!=null)openP(sheet);return true}
// ---------- pages you swipe through ----------
let swi=0;
/** L: [name, html]. Swipe, or tap the names at the bottom */
const pager=(L,foot)=>`<div class="swp"><div class="sw" id="sw">${L.map(x=>`<section tabindex="0">${x[1]}</section>`).join('')}</div><div class="sw-n"><div class="sw-t">${L.length>1?L.map((x,i)=>`<button data-sw="${i}" class="${i===swi?'on':''}">${x[0]}</button>`).join(''):`<b>${L[0][0]}</b>`}</div>${foot}</div></div>`;
function pagerOn(){const w=q('#car #sw');if(!w)return;const B=[...document.querySelectorAll('#car [data-sw]')],set=i=>{swi=i;B.forEach((b,j)=>b.className=j===i?'on':'')};if(swi>=B.length)swi=0;w.style.scrollBehavior='auto';w.scrollLeft=swi*w.clientWidth;w.style.scrollBehavior='';on('#car [data-sw]',e=>{const i=+e.dataset.sw;w.scrollTo({left:i*w.clientWidth,behavior:'smooth'});set(i)});w.onscroll=()=>{const i=Math.round(w.scrollLeft/Math.max(1,w.clientWidth));if(i!==swi&&B[i])set(i)}}
const said=n=>CROWD.html(n||6);
/** what people say right after one of your moves */
function rxn(){const C=c(),x=C.rx;swi=0;frame(pager([[`${x.t}: ${esc(ln(x.p))}`,said(x.n)]],nb('next','Next','id="xGo"',{go:1})),1,'solo');pagerOn();on('#xGo',()=>{C.rx=null;save();hub();scrollTo(0,0)})}
// ---------- meeting a player, one at a time ----------
function meet(){const C=c(),[id,kick]=C.meet[0],nxt=()=>{C.meet.shift();save();hub();scrollTo(0,0)};
  if(id===0){frame(`<h1 class="hd c">Meet the team</h1><div class="lineup">${C.stars.slice().sort((a,b)=>b.ovr-a.ovr).map(p=>fig(p)).join('')}</div><div class="end">${nb('ok','Ready','id="mGo"',{go:1})}</div>`,1);return on('#mGo',nxt)}
  const p=K.byId(id);if(!p)return nxt();
  frame(`<div class="spread"><div class="shot">${face(p,'huge')}</div><div class="say"><p class="kick">${esc(kick)}</p><h1 class="hd xl">${esc(p.name)}</h1><div class="meta"><span class="pos">${K.PN[p.pos]}</span>${st(K.stars(p.ovr))}</div><div class="gift">${ic(SKI[p.best])}<b>${K.SK[p.best]}</b></div><p class="kick w">Wants</p>${wantsUI(p)}${nb('next','Next','id="mGo"',{go:1})}</div></div>`,1);on('#mGo',nxt)}
// ---------- this week ----------
const topStar=t=>Object.values(t.roster).filter(p=>p.star).sort((a,b)=>b.ovr-a.ovr)[0];
function week(){const C=c(),m=nextMatch(),u=season.user;let a='';
  if(m){const h=m.h===u,oi=h?m.a:m.h,o=season.teams[oi],os=topStar(o),mine=C.stars.filter(p=>!p.inj).sort((x,y)=>y.ovr-x.ovr)[0]||C.stars[0];
    a=`<section class="gm" style="--o1:${o.c1}"><p class="kick">${m.playoff?ROUNDS[season.po.round]:'Week '+(season.week+1)}<em>${h?'Home':'Away'}</em></p><h1 class="hd" style="--ms:${Math.min(56,Math.floor(620/full(o).length))}px">${esc(full(o))}</h1>
     <p class="gm-o"><b>${recStr(oi)}</b><span>${ic('off')}${st(K.stars(o.off))}</span><span>${ic('defn')}${st(K.stars(o.def))}</span></p>
     <div class="vs"><div class="vs-a">${mine?face(mine,'mid vs-f'):''}</div><div class="vs-b">${os?face(os,'mid vs-f flip'):''}</div></div>
     <div class="acts">${nb('play','Play','id="cPlay"',{go:1})}${nb('sim','Sim','id="cSim"')}</div></section>`}
  else{const bye=season.phase==='playoffs'&&userAlive(),ch=season.champ,w=ch===u;a=`<section class="gm"><p class="kick">${bye?ROUNDS[season.po.round]:season.year}</p><h1 class="hd" style="--ms:56px">${bye?'Week off':w?'Champions!':'Season over'}</h1><div class="bigic">${ic(bye?'rest':w?'trophy':'old')}</div><div class="acts">${nb('next',bye?'Next':'Offseason',`id="${bye?'cAdv':'cEnd'}"`,{go:1})}</div></section>`}
  const ev=C.inbox&&C.inbox[0],D=C.done,pr=C.stars.filter(p=>p.prom);swi=0;
  frame(`<div class="front">${a}<div class="side">${D?doneCard(D):ev?evCard(ev):pr.length?jobCard(pr[0]):C.goal&&season.phase==='regular'?`<section class="goal">${ic('trophy')}<div><p class="kick">The owner wants</p><h2 class="hd sm">${esc(C.goal.t)}</h2></div></section>`:C.n===0?`<section class="goal">${ic('coach')}<h2 class="hd sm">Coach ${esc(C.coach)} takes over</h2></section>`:''}</div></div>`);
  on('#cPlay',()=>startGame(nextMatch()));
  on('#cSim',()=>{K.begin();const x=nextMatch(),r=simGame(x.h,x.a,!!x.playoff);K.after(r,x);hub();scrollTo(0,0)});
  on('#cAdv',()=>{playRound(null);save();hub()});on('#cEnd',()=>{while(season.phase==='playoffs')playRound(null);K.endSeason();hub()});
  on('#car [data-ev]',e=>{const o=ev.a[+e.dataset.ev],no=K.can(o[1]);if(no)return say(no);K.choose(ev,o);hub()});run();on('#evOk',()=>{C.done=null;save();hub()})}
/** whoever is talking: his face, who he is, his words */
const talker=(e,p,t)=>`<div class="msg-h">${e.rv?`<span class="msg-f riv" style="--c1:${season.teams[c().riv.t].c1}">${face({fc:c().riv.fc,age:50,id:2})}</span>`:e.mic?`<span class="msg-f mic">${ic('mic')}</span>`:p?`<span class="msg-f">${face(p)}</span>`:`<span class="msg-f mic">${ic('clock')}</span>`}<p class="kick">${esc(t||e.q||'')}</p></div>`;
// older saves have sentences where the icon name is now, so fall back to what the choice does
const icOf=o=>{if(ICON[o[2]])return o[2];const f=(o[1]||[])[0]||[];return f[0]==='cr'?'coin':f[0]==='fans'?'mega':f[0]==='team'?'heart':f[0]==='sell'?'trade':f[0]==='plan'?'plan':f[0]==='xp'?'up':f[0]==='mor'?(f[2]>0?'thumb':'down'):'ok'};
const price=o=>{if(o[3])return o[3];const x=(o[1]||[]).find(y=>y[0]==='cr'&&y[1]<0);return x?-x[1]:0};
const picks=(a,at)=>`<div class="acts">${a.map((o,i)=>nb(icOf(o),o[0],`data-${at}="${i}"`,{c:price(o),off:!!K.can(o[1])})).join('')}</div>`;
function evCard(e){const p=e.id!=null&&K.byId(e.id)||e.p,A=e.a.map(o=>(o[1]||[]).some(x=>x[0]==='deal')&&p?[o[0],[...o[1],['cr',0]],o[2],K.dealCost(p)]:(o[1]||[]).some(x=>x[0]==='gym')?[o[0],o[1],o[2],K.facCost(c().fac.training)]:o);
  return`<section class="msg${e.sms?' sms':''}">${talker(e,p,e.say?e.t:'')}${e.say?`<p class="q">${esc(e.say)}</p>`:`<h2 class="hd sm">${esc(e.q)}</h2>`}${p&&p.ovr&&e.id==null?`<div class="meta">${p.pos} ${st(K.stars(p.ovr))}</div>`:''}${picks(A,'ev')}</section>`}
const C_=id=>c().stars.find(p=>p.id===id);
const moodI=m=>{const n=K.moodN({mor:m});return mood(n)};
/** his mood as a bar that slides from what it was to what it is now */
const slide=(a,b)=>`<div class="slide">${moodI(b)}<span class="ink ${b<32?'low':b<60?'mid':'hi'}"><i data-to="${Math.round(b)}" style="width:${Math.round(a)}%"></i></span><b class="${b<a?'l':'w'}">${ic(b<a?'down':'up')}</b></div>`;
const run=()=>setTimeout(()=>document.querySelectorAll('#car [data-to]').forEach(e=>{e.style.width=e.dataset.to+'%'}),420);
const chg=(i,n,t)=>n?`<span class="${n>0?'w':'l'}">${ic(i)}<b>${n>0?'+':''}${n}</b>${t||''}</span>`:'';
/** what your choice did, right after you make it */
function doneCard(D){const p=D.id!=null&&C_(D.id)||D.p,a=D.m0,b=D.m1,P=D.prom,h=D.gone?`${ln(p)} is gone`:P&&P.k==='ball'?`Get him ${P.n} touches`:P&&P.k==='win'?'Now go win':D.keep?'Re-sign him this summer':D.out?`${ln(p)} sits this week`:a!=null&&b!=null&&Math.round(b-a)?(b>a?`${ln(p)} is happier`:`${ln(p)} is upset`):D.fans>0?'The fans love it':'Done';
  const fx=`<div class="fx">${a!=null&&b!=null&&Math.round(b-a)?slide(a,b):''}${chg('coin',D.cr)}${chg('mega',D.fans)}${chg('rest',D.con)}${chg('heart',a==null?D.team:0)}${D.xp?`<span class="w">${ic('up')}<b>${D.up?'Level up':'Learns'}</b></span>`:''}${P?`<span>${ic('promise')}<b>${esc(h)}</b></span>`:''}</div>`;
  return`<section class="msg done${D.sms?' sms':''}">${D.ti?talker(D,p,D.ti)+`<p class="mee">${esc(D.t)}</p>${D.re?`<p class="q">${esc(D.re)}</p>`:''}`:talker(D,p,h)}${fx}<div class="acts">${nb('ok','Done','id="evOk"',{go:1})}</div></section>`}
/** the promise you still have to keep */
const jobCard=p=>`<section class="msg">${talker({},p,'You promised')}<h2 class="hd sm">${p.prom.k==='win'?`Win for ${esc(ln(p))}`:`Get ${esc(ln(p))} ${p.prom.n||4} touches`}</h2></section>`;
// ---------- the morning after ----------
const brief=(p,l)=>{l=l||'';const td=(l.match(/(\d+) TD/)||[])[1],n=(k)=>+((l.match(new RegExp('(\\d+) '+k))||[])[1]||0),t=td?`, ${td} TD`:'';if(p.pos==='QB')return n('yards')?n('yards')+' yds'+t:'';if(['RB','WR','TE'].includes(p.pos)){const y=[...l.matchAll(/(\d+) yards/g)].reduce((s,x)=>s+ +x[1],0);return y?y+' yds'+t:td?td+' TD':''}if(p.pos==='K')return(l.match(/(\d+) of (\d+)/)||[]).slice(1).join('/');if(p.pos==='OL')return n('yards')?n('yards')+' yds':'';const s=n('sack'),k=n('pick');return s?s+(s>1?' sacks':' sack'):k?k+(k>1?' picks':' pick'):n('tackle')?n('tackle')+' tkl':''};
const headline=R=>{const C=me().city,d=Math.abs(R.us-R.them);return season.champ===season.user&&R.po?'Champions!':R.tie?'All square':R.win?(d>=17?`${C} rolls`:d<=3?`${C} survives`:`${C} wins`):d>=17?`${C} crushed`:d<=3?'So close':`${C} falls`};
function report(){const C=c(),R=C.rep;if(R.brk){const p=K.byId(R.brk);if(p)return breakUI(p,R);R.brk=null}if(R.bk){const p=K.byId(R.bk.id);if(p)return brokeUI(p,R)}if(R.vd&&R.vd.length){const p=K.byId(R.vd[0].id);if(p)return verdict(p,R)}
  const men=R.men.map(m=>[m,K.byId(m.id)]).filter(x=>x[1]),o=season.teams.find(x=>x.abbr===R.oppA)||{c1:'#444',city:R.opp},u=me(),W=R.win?1:R.tie?0:-1,ups=men.filter(x=>x[1].up),
   side=(t,n,w,flip)=>`<div class="fs-t${w?' w':''}" style="--c1:${t.c1}">${flip?`<b>${n}</b><span>${esc(t.city)}</span>`:`<span>${esc(t.city)}</span><b>${n}</b>`}</div>`,three=[...ups.slice(0,2),...men.filter(x=>!ups.slice(0,2).includes(x))].slice(0,4),
   one=`<div class="fin"><div class="fs">${side(u,R.us,W>=0)}<em class="${W>0?'win':W<0?'loss':''}">${W>0?'Win':W<0?'Loss':'Tie'}</em>${side(o,R.them,W<=0,1)}</div><div class="fin-m">${three.map(([m,p])=>fig(p,'',esc(brief(p,m.line))||p.pos)).join('')}${R.cr?`<div class="earn">${coin('+'+R.cr)}</div>`:''}</div></div>`,
   B=R.box,tr=(a,i)=>`<p><b>${B.tu[i]}</b><span>${a}</span><b>${B.to[i]}</b></p>`,boxT=L=>`<div class="bx">${L.map(x=>`<p class="${x[3]?'me':''}"><i>${x[0]}</i><b>${esc(ln({name:x[1]}))}</b><span>${esc(x[2])}</span></p>`).join('')}</div>`,
   two=B?`<div class="bxs"><div><h2 class="hd sm" style="color:${u.c1}">${esc(u.city)}</h2>${boxT(B.u)}</div><div class="bx-t">${tr('Total yards',0)}${tr('Passing',1)}${tr('Rushing',2)}${tr('Interceptions',3)}${tr('Sacked',4)}</div><div><h2 class="hd sm" style="color:${o.c1}">${esc(o.city)}</h2>${boxT(B.o)}</div></div>`:'';
  frame(pager([['Final',one],...(B?[['Box score',two]]:[]),...(R.say?[['Reactions',said(R.say)]]:[])],nb('next','Next','id="rOk"',{go:1})),1,'solo');pagerOn();
  on('#rOk',()=>{R.seen=1;R.box=null;swi=0;tab='week';save();hub();scrollTo(0,0)});}
/** did you keep your word */
function verdict(p,R){const v=R.vd[0];frame(`<div class="spread"><div class="shot">${face(p,'huge')}</div><div class="say"><p class="kick ${v.ok?'w':'l'}">${v.k==='win'?(v.ok?'You won':'You lost'):`${v.got} touches${v.ok?'':`, needed ${v.n}`}`}</p><h1 class="hd xl">${v.ok?'Promise kept':'Promise broken'}</h1>${slide(v.m0,v.m1)}${nb('next','Next','id="vOk"',{go:1})}</div></div>`,1);run();on('#vOk',()=>{R.vd.shift();save();hub();scrollTo(0,0)})}
/** once in his career one skill jumps for good. Show which one, and by how much, before you pick */
function breakUI(p,R){frame(`<div class="bo"><div class="bo-h">${face(p,'mid')}<div><p class="kick">Breakout! One skill jumps for good</p><h1 class="hd">What does ${esc(ln(p))} become?</h1></div></div><div class="bo-c">${K.BREAK[p.pos].map((b,i)=>{const V=K.preview(p,i);return`<button class="bo-o" data-b="${i}">${ic(SKI[V.k])}<b class="hd sm">${V.n}</b><span class="bo-s">${K.SK[V.k]}</span><span class="ink jump"><u style="width:${K.rel(p,V.k,V.v1)*100}%"></u><i style="width:${K.rel(p,V.k,V.v0)*100}%"></i></span><em>${esc(V.d)}</em></button>`}).join('')}</div></div>`,1);
  on('#car [data-b]',e=>{K.breakout(p,+e.dataset.b);try{confetti(90,[me().c1,me().c2,'#1d1a17'])}catch(_){}hub();scrollTo(0,0)})}
function brokeUI(p,R){const V=R.bk;frame(`<div class="spread"><div class="shot">${face(p,'huge')}</div><div class="say"><p class="kick">${esc(ln(p))} is now</p><h1 class="hd xl">${V.n}</h1><div class="gift">${ic(SKI[V.k])}<b>${K.SK[V.k]}</b><b class="hop">${V.v0}${ic('next','ar')}${V.v1}</b><span class="ink jump wide"><u style="width:${K.rel(p,V.k,V.v1)*100}%"></u><i id="bkI" style="width:${K.rel(p,V.k,V.v0)*100}%"></i></span></div><div class="meta">${st(V.s0)}${ic('next','ar')}${st(V.s1)}</div>${nb('next','Next','id="bOk"',{go:1})}</div></div>`,1);setTimeout(()=>{const i=q('#bkI');if(i)i.style.width=K.rel(p,V.k,V.v1)*100+'%'},450);on('#bOk',()=>{R.bk=null;save();hub();scrollTo(0,0)})}
// ---------- players ----------
const PO=['QB','RB','WR','TE','OL','DL','LB','CB','S','K'];
function team(){const C=c(),free=K.MAXS-C.stars.length;const row=(s,i,n)=>{const L=C.stars.filter(p=>K.side(p.pos)===s).sort((a,b)=>PO.indexOf(a.pos)-PO.indexOf(b.pos)||b.ovr-a.ovr);return`<div class="unit"><h2 class="hd sm">${n}</h2><div class="unit-r">${L.map(p=>fig(p,`<span class="mm">${mood(K.moodN(p))}</span>`)).join('')}${free&&s==='dc'||free&&C.stars.every(p=>K.side(p.pos)!==s)?`<button class="fig add tAdd">${ic('fa')}<b>Add</b></button>`:''}</div></div>`};frame(`${row('oc','off','Offense')}${row('dc','defn','Defense')}
   ${(C.wall||[]).length?`<h2 class="hd sm">Legends</h2><div class="wall-of">${C.wall.slice().reverse().map(w=>`<div class="fig leg">${face({...w,age:30})}<b>${w.ret?'#'+w.num+' ':''}${esc(w.name.split(' ').slice(1).join(' '))}</b><span>${w.pos}${w.rings?' '+ic('trophy').repeat(Math.min(4,w.rings)):''}</span></div>`).join('')}</div>`:''}`,0,'tm');
  on('.tAdd',()=>{tab='office';fsel='fa';hub()})}
// his story as icons: what happened and when
const TALE=[[/You found/,'heart','You found him'],[/You drafted/,'save','Drafted'],[/First touch/,'game','First TD'],[/Broke out/,'party','Breakout'],[/Played hurt/,'hurt','Played hurt'],[/^Hurt/,'hurt','Hurt'],[/kept your promise/,'promise','Promise kept'],[/promise/,'broke','Broken promise'],[/Won the title/,'trophy','Champion'],[/MVP/,'mvp','Team MVP'],[/Came home/,'house','Came home'],[/Re-signed|another year/,'sign','Stayed'],[/^Signed/,'sign','Signed'],[/Traded/,'trade','Traded'],[/wing/,'mentor','Mentored'],[/Grew into/,'star','Star'],[/Released/,'cut','Released'],[/You left/,'door','You left'],[/yards|tackle|field goal|TD|catch/,'medal','Big game']];
const tale=p=>p.log.map(l=>{const t=TALE.find(x=>x[0].test(l.t));return t&&{y:l.y,i:t[1],t:t[2]}}).filter(Boolean).reverse().filter((x,i,a)=>!i||a[i-1].t!==x.t||a[i-1].y!==x.y);
const taleUI=(p,n)=>{const T=tale(p).slice(0,n);return T.length?`<div class="tale">${T.map(x=>`<span>${ic(x.i)}<b>${x.t}</b><em>${x.y}</em></span>`).join('')}</div>`:''};
function openP(id){const p=K.byId(id);let el=q('#csheet');if(!p){sheet=null;if(el)el.remove();return}const C=c(),mine=C.stars.includes(p);sheet=id;if(!el){el=document.createElement('div');el.id='csheet';document.body.appendChild(el)}const sc=el.scrollTop,nt=K.noTrade(p),wk=K.wkId(),d=C.stage==='draft'&&!mine,lv=p.up&&mine,hid=d&&!p.sc;
  el.style.cssText=tint(me());el.innerHTML=top(1)+`<div class="ps" role="dialog" aria-modal="true" aria-label="${esc(p.name)}"><div class="shot">${mine?`<b class="num">${p.num}</b>`:''}${face(p,'huge')}</div><div class="ps-m"><button class="nb x" id="psX">${ic('x')}<b>Close</b></button>
    ${p.nick?`<p class="kick">${esc(p.nick)}</p>`:''}<h1 class="hd">${esc(p.name)}</h1><div class="meta"><span class="pos">${p.pos} ${p.age}</span>${st(K.stars(p.ovr),d&&!p.sc?0:K.stars(p.pot))}</div>
    ${lv?'<p class="kick gold">Pick one to raise</p>':''}<div class="sk${lv?' lv':''}">${RSET[p.pos].map(k=>{const cap=hid?p.r[k]:K.caps(p)[k],go=lv&&p.r[k]<cap;return`<${lv?'button':'div'} class="skr${p.best===k?' best':''}" data-k="${k}"${lv&&!go?' disabled':''}>${ic(SKI[k])}<b>${K.SK[k]}</b><span class="ink"><u style="width:${K.rel(p,k,cap)*100}%"></u><i style="width:${K.rel(p,k)*100}%"></i></span><span class="nv">${p.r[k]}<em>${hid?'?':cap}</em></span>${lv?ic(go?'up':'ok','plus'):''}</${lv?'button':'div'}>`}).join('')}</div>
    <div class="moodr">${mine?`<span class="mb">${mood(K.moodN(p))}<b>${K.mood(p)}</b></span>`:''}${wantsUI(p)}</div>
    <div class="facts"><span>${ic('cap')}<b>${M(p.sal)}</b></span><span>${ic('ext')}<b>${p.yrs>0?p.yrs+(p.yrs>1?' years':' year'):'Expiring'}</b></span><span>${ic('house')}<b>${esc(p.home||'')}</b></span>${mine?`<span>${p.inj?ic('hurt','redi'):ic('rest')}${p.inj?`<b>Out ${p.inj}</b>`:ink(p.con/100,p.con<45?'low':p.con<65?'mid':'hi')}</span>`:''}</div>
    ${mine?`<div class="acts">${nb('sign','New deal','data-a="deal"',{c:K.dealCost(p),off:!!K.canDeal(p)})}${nb('talk','Talk','data-a="talk"',{c:K.talkCost(p),dis:p.mor>=95||p.talkW===wk||C.cr<K.talkCost(p)})}${C.stage?'':nb(p.rest?'play':'rest',p.rest?'Play':'Rest','data-a="rest"',{dis:!!p.inj})}${nb('trade','Trade','data-a="trade"',{off:!!nt})}${nb('cut','Release','data-a="cut"')}</div>${nums(p)}${taleUI(p,8)}`:''}</div></div>`;
  el.scrollTop=sc;on('#psX',()=>{sheet=null;el.remove();hub()});
  on('#csheet .skr[data-k]',e=>{if(!lv)return;K.levelUp(p,e.dataset.k);openP(id);const f=q(`#csheet [data-k="${e.dataset.k}"]`);if(f)f.classList.add('pop')});
  on('#csheet [data-a]',e=>{const a=e.dataset.a;if(a==='talk')K.talk(p);else if(a==='rest')K.rest(p);else if(a==='deal'){const no=K.canDeal(p),x=K.ask(p);if(no)return say(no);return ask2(`${M(x.sal)}, ${Math.max(p.yrs,x.yrs+1)} years?`,['sign','Sign him',()=>{K.newDeal(p);openP(id)}],['x','No',()=>openP(id)],p)}else{if(a==='trade'&&nt)return say(nt);return bye(p,a)}openP(id)})}
// his numbers: this season and with you
const STATS={QB:[['py','Yards'],['ptd','TD'],['pint','Picks'],['ry','Rush']],RB:[['ry','Yards'],['ra','Runs'],['rtd','TD'],['rec','Catches']],WR:[['rec','Catches'],['cy','Yards'],['ctd','TD']],TE:[['rec','Catches'],['cy','Yards'],['ctd','TD']],OL:[],K:[['fgm','Made'],['fga','Tries'],['xpm','Extra']],DL:[['sck','Sacks'],['tkl','Tackles']],LB:[['tkl','Tackles'],['sck','Sacks'],['dint','Picks']],CB:[['dint','Picks'],['tkl','Tackles']],S:[['dint','Picks'],['tkl','Tackles'],['sck','Sacks']]};
const nums=p=>{const S=STATS[p.pos]||[],one=(o,t,g)=>`<div class="nums"><b class="nt">${t}</b>${g!=null?`<span><b>${g}</b>Games</span>`:''}${S.map(([k,n])=>`<span><b>${Math.round((o||{})[k]||0)}</b>${n}</span>`).join('')}</div>`;return(S.length?one(p.s,season.year):'')+(p.gp?one(p.tot,'With you',p.gp):'')};
// letting a man go shows you what he did for you
function ask2(h,yes,no,p){const m=q('#utm');m.classList.remove('hidden');m.innerHTML=`<div class="clip" style="${tint(me())}">${p?face(p,'mid'):''}<div><h2 class="hd">${esc(h)}</h2>${p?taleUI(p,4):''}<div class="acts">${nb(yes[0],yes[1],'id="aY"',{go:1})}${nb(no[0],no[1],'id="aN"')}</div></div></div>`;m.onclick=e=>{if(e.target===m)closeModal()};on('#aY',()=>{closeModal();yes[2]()});on('#aN',()=>{closeModal();no[2]&&no[2]()})}
function bye(p,a){ask2(`${a==='cut'?'Release':'Trade'} ${ln(p)}?`,[a==='cut'?'cut':'trade',a==='cut'?'Release':`Take round ${K.value(p)} pick`,()=>{sheet=null;const e=q('#csheet');if(e)e.remove();if(a==='cut')K.cut(p);else say(`${ln(p)} goes to ${K.tradeAway(p,K.value(p)).city}`);hub()}],['heart','Keep'],p)}
// ---------- office ----------
const pips=(n,m)=>`<span class="lvp" role="img" aria-label="Level ${n} of ${m}">${Array.from({length:m},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
function office(){const C=c(),W=K.wkId();if(fsel==='fa')return faList();if(fsel==='trade')return tradeList();
  const P=['easy','normal','hard'];
  frame(`<div class="of">${Object.entries(K.FAC).map(([k,f])=>{const l=C.fac[k],mx=l>=K.FMAX,dn=(C.built||{})[k]===W;return`<button class="big ${mx||dn||C.cr<K.facCost(l)?'off':''}" data-f="${k}">${ic(k)}<b>${f.n}</b>${pips(l,K.FMAX)}${mx?ic('ok'):dn?ic('clock'):coin(K.facCost(l))}</button>`}).join('')}
    ${[['oc','off','Offense coach'],['dc','defn','Defense coach']].map(([s,i,n])=>{const x=C[s],mx=x.st>=5,dn=(C.built||{})[s]===W;return`<button class="big ${mx||dn||C.cr<K.coachCost(x)?'off':''}" data-co="${s}">${ic(i)}<b>${n}</b>${st(x.st)}${mx?ic('ok'):dn?ic('clock'):coin(K.coachCost(x))}</button>`}).join('')}
    <button class="big ${C.cr<K.capCost()?'off':''}" id="oCap">${ic('cap')}<b>Raise cap</b>${coin(K.capCost())}</button>
    <button class="big" data-g="fa">${ic('fa')}<b>Free agents</b></button><button class="big ${season.phase==='regular'&&season.week<8?'':'off'}" data-g="trade">${ic('trade')}<b>Trades</b></button><button class="big" id="oPr">${ic(C.prac==='normal'?'training':C.prac)}<b>${K.PRAC[C.prac].n} practice</b></button></div>`);
  on('#car [data-f]',e=>{const k=e.dataset.f,l=C.fac[k];if(l>=K.FMAX)return say('Already the best');if((C.built||{})[k]===W)return say('One a week');if(C.cr<K.facCost(l))return say('Not enough credits');K.build(k);hub()});
  on('#car [data-co]',e=>{const s=e.dataset.co,x=C[s];if(x.st>=5)return say('Already the best');if((C.built||{})[s]===W)return say('One a week');if(C.cr<K.coachCost(x))return say('Not enough credits');K.coachUp(s);hub()});
  on('#oCap',()=>{if(C.cr<K.capCost())return say('Not enough credits');K.raiseCap();hub()});on('#car [data-g]',e=>{if(e.dataset.g==='trade'&&!(season.phase==='regular'&&season.week<8))return say('Trades are closed');fsel=e.dataset.g;hub();scrollTo(0,0)});on('#oPr',()=>{C.prac=P[(P.indexOf(C.prac)+1)%3];save();hub()})}
const hdr=(t,x='',b='')=>`<div class="hdr">${b}<h1 class="hd">${t}</h1><span class="x">${x}</span></div>`,back=nb('back','Back','id="sBack"'),wireBack=()=>on('#sBack',()=>{fsel=null;hub()});
const spots=()=>`${ic('players')}${c().stars.length}/${K.MAXS}`,ic3=()=>c().picks.map((n,i)=>`<span class="pk">R${i+1}<b>${n}</b></span>`).join('');
/** men standing in a row, each with his buttons */
const post=(p,sub,btns,s)=>`<div class="post"><button class="fig" data-p="${p.id}">${face(p)}<b>${esc(ln(p))}</b><span>${sub}</span>${s||st(K.stars(p.ovr))}${wantsUI(p,'mini')}</button><div class="acts">${btns}</div></div>`;
const signs=()=>c().fa.map(p=>post(p,`${p.pos} ${p.age}, ${M(p.sal)}`,nb('sign','Sign',`data-s="${p.id}"`,{c:K.cost(p),off:!!K.canSign(p)}))).join('');
const refB=()=>nb('dice','New names','id="faNew"',{c:K.refCost(),off:c().cr<K.refCost()});
function wireSign(){on('#faNew',()=>{if(c().cr<K.refCost())return say('Not enough credits');K.newFA();hub()});on('#car [data-s]',e=>{const p=K.byId(+e.dataset.s),no=K.canSign(p);if(no)return say(no);const C=c(),v=C.visit,n=K.cost(p);C.visit=p;K.run([['cr',-n],['sign']]);C.visit=v;save();hub()})}
function faList(){frame(hdr('Free agents',spots()+refB(),back)+`<div class="posts">${signs()}</div>`);wireSign();wireBack()}
function tradeList(){const C=c();if(!C.offers)K.market();frame(hdr('Trades',ic3(),back)+`<div class="posts">${C.offers.map((o,i)=>{const p=K.offerP(o),t=K.offerT(o);return`<div class="post"><div class="fig">${face(p)}<b>${esc(ln(p))}</b><span>${p.pos} ${p.age}, ${M(p.sal)}</span>${st(K.stars(p.ovr))}${wantsUI(p,'mini')}</div><div class="acts">${nb('trade','Round '+K.price(p).join(' + '),`data-b="${i}"`,{off:!!K.canBuy(p)})}</div></div>`}).join('')}</div>`);
  wireBack();on('#car [data-b]',e=>{const o=C.offers[+e.dataset.b],no=K.canBuy(K.offerP(o));if(no)return say(no);K.buy(o);hub()})}
const newsUI=()=>{frame(NEWS.html(),0,'nw');NEWS.wire(q('#car'),newsUI)};
// ---------- offseason ----------
const DH=C=>[`${C} misses out`,`${C} goes home early`,`${C} gave it a run`,'One game short','Champions!'];
function review(){const C=c(),V=C.rev,mv=V.mvp&&K.byId(V.mvp),ret=V.ret.map(K.byId).filter(Boolean);
  if(V.fired){frame(`<h1 class="hd xl c">Coach ${esc(C.coach)} fired!</h1>${jobsUI(V)}`,1);return wireJobs(V)}
  if(ret.length){const p=ret[0],can=p.yrsHere>=4||p.rings>0||(p.hg&&p.yrsHere>=3);frame(`<div class="spread"><div class="shot"><b class="num">${p.num}</b>${face(p,'huge')}</div><div class="say"><p class="kick">Goodbye</p><h1 class="hd xl">${esc(p.name)} retires</h1>${taleUI(p,6)}<div class="acts">${can?nb('laurel','Retire #'+p.num,'id="rNum"',{go:1}):''}${nb('fa','Thank him','id="rBye"',{go:!can})}</div></div></div>`,1);on('#rNum',()=>{K.retire(p,1);try{confetti(80,[me().c1,me().c2,'#1d1a17'])}catch(_){}hub()});on('#rBye',()=>{K.retire(p,0);hub()});return}
  const ag=V.moved?[]:V.aged.map(K.byId).filter(Boolean),L=V.lines.map(l=>typeof l==='string'?{i:'mega',t:l}:l);
  const one=`<div class="front rv"><section class="lead"><p class="kick">${V.y}</p><h1 class="hd xl">${V.moved?`Welcome to ${esc(me().city)}`:esc(DH(me().city)[V.d])}</h1>${V.moved?'':`<p class="score">${V.rec}</p>`}${V.goal&&!V.moved?`<p class="won ${V.goal[1]?'w':'l'}">${ic(V.goal[1]?'ok':'x')}${esc(V.goal[0])}${V.cr?coin('+'+V.cr):''}</p>`:''}</section>
    ${mv&&!V.moved?`<button class="star" data-p="${mv.id}">${face(mv,'tall')}<b class="hd sm">${esc(ln(mv))}</b><span>${ic('mvp')}MVP</span></button>`:''}</div>
    <div class="strip">${ag.map(p=>fig(p,'',ic('old')+'Slowing')).join('')}${L.map(l=>`<span class="news">${ic(l.i)}<b>${esc(l.t)}</b></span>`).join('')}</div>${V.jobs&&V.jobs.length?`<h2 class="hd sm">Other teams want you</h2>${jobsUI(V)}`:''}`;frame(pager([['Your season',one],...(V.say&&!V.moved?[['Reactions',said(V.say)]]:[])],nb('next','Contracts','id="vGo"',{go:1})),1,'solo');pagerOn();
  on('#vGo',()=>{swi=0;C.stage='sign';save();hub();scrollTo(0,0)});wireJobs(V)}
const helm=t=>`<span class="helm" style="--d:${t.c1};--e:${t.c2}">${ic('players')}</span>`;
const jobsUI=V=>`<div class="jobs">${V.jobs.map(i=>{const t=season.teams[i];return`<button class="hb" data-j="${i}">${helm(t)}<b>${esc(full(t))}</b><span>${recStr(i)}</span></button>`}).join('')}</div>`;
function wireJobs(V){on('#car [data-j]',e=>{const i=+e.dataset.j,go=()=>{K.job(i);hub()};if(V.fired)return go();ask2(`Leave for ${full(season.teams[i])}?`,['door','Leave',go],['heart','Stay'])})}
function signing(){const C=c(),L=C.rev.exp.map(K.byId).filter(Boolean);
  frame(hdr('Contracts',spots()+nb('next','Draft','id="sGo"',{go:1}))+(L.length?`<div class="posts">${L.map(p=>{const a=K.ask(p),mad=p.mor<20,no=mad||K.capUsed()-p.sal+a.sal>K.capMax();return post(p,`${p.pos} ${p.age}, ${M(a.sal)}${p.keep?' '+ic('promise'):''}`,nb(mad?'angry':'sign','Keep',`data-r="${p.id}"`,{go:!no,off:no})+nb('door','Let go',`data-w="${p.id}"`))}).join('')}</div>`:''),1);
  on('#car [data-r]',e=>{const p=K.byId(+e.dataset.r),a=K.ask(p);if(p.mor<20)return say(ln(p)+' says no');if(K.capUsed()-p.sal+a.sal>K.capMax())return say('No cap room');K.resign(p);hub()});on('#car [data-w]',e=>{const p=K.byId(+e.dataset.w),t=K.walk(p);say(`${ln(p)} goes to ${t.city}`);hub()});
  const go=()=>{for(const p of C.rev.exp.map(K.byId).filter(Boolean))K.walk(p);K.openDraft();hub();scrollTo(0,0)};on('#sGo',()=>L.length?ask2(`Let ${L.length===1?ln(L[0]):L.length===2?'both':'all '+L.length} go?`,['door','Let go',go],['back','Back']):go())}
function draftUI(){const C=c(),d=C.dr,n=C.picks[d.r-1];frame(hdr(`Draft, round ${d.r}`,`<span class="pk">Picks<b>${n}</b></span><span class="pk">Scouts<b>${d.sc}</b></span>${n?nb('coin','Sell pick','id="dSell"',{c:'+'+K.sellPick()}):''}${nb('next',d.r<3?'Round '+(d.r+1):'Next','id="dGo"',{go:!n})}`)+`<div class="posts">${C.cls.slice(0,14).map(p=>post(p,`${p.pos} ${ic(SKI[p.best])}`,(p.sc?'':nb('scout','Scout',`data-sc="${p.id}"`,{off:!d.sc}))+(n?nb('save','Draft',`data-d="${p.id}"`,{go:1,off:!!K.canDraft(p)}):''),st(K.stars(p.ovr),p.sc?K.stars(p.pot):0))).join('')}</div>`,1);
  const L=q('#car .posts');if(L&&draftUI.x)L.scrollLeft=draftUI.x;if(L)L.onscroll=()=>draftUI.x=L.scrollLeft;
  on('#car [data-sc]',e=>{if(!d.sc)return say('No scouts left');K.scout(K.byId(+e.dataset.sc));hub()});on('#car [data-d]',e=>{const p=K.byId(+e.dataset.d),no=K.canDraft(p);if(no)return say(no);K.draft(p);draftUI.x=0;hub()});
  on('#dSell',()=>{K.sell();hub()});on('#dGo',()=>{const go=()=>{draftUI.x=0;K.nextRound();hub()};n?ask2(n>1?`Skip ${n} picks?`:'Skip your pick?',['next','Skip',go],['back','Back']):go()})}
function freeAg(){frame(hdr('Free agents',spots()+refB()+nb('play','Start '+(season.year+1),'id="fGo"',{go:1}))+`<div class="posts">${signs()}</div>`,1);wireSign();on('#fGo',()=>{K.newYear();tab='week';fsel=null;hub();scrollTo(0,0)})}
// ---------- first pages ----------
window.careerSetup=()=>{let at=-1,nm='',ql=5;const s=q('#setup'),old=load();
  const name=()=>{s.innerHTML=`<div class="su1"><p class="kick">Breaking news</p><h1 class="hd xl">New coach <input id="suN" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Your name" value="${esc(nm)}" aria-label="Your last name"></h1><div class="acts">${nb('next','Next','id="suGo"',{go:1})}${nb('back','Back','id="suX"')}</div></div>`;const i=q('#suN'),go=()=>{nm=i.value.trim();if(!nm){i.focus();return say('Type your name')}i.blur();teams()};setTimeout(()=>i.focus(),50);on('#suGo',go);i.onkeydown=e=>{if(e.key==='Enter')go()};on('#suX',renderTitle)};
  const teams=()=>{const T=K.TEAMS;s.innerHTML=`<div class="su2" style="${at>=0?`--c1:${T[at][3]}`:''}">${hdr('Pick your team',nb('clock',ql+' min','id="suQ"')+nb('dice','Surprise','id="suR"')+nb('ok','Take the job','id="suS"',{go:1,dis:at<0}),nb('back','Back','id="suB"'))}<div class="helms">${T.map((t,i)=>i).sort((a,b)=>(T[a][0]+T[a][1]).localeCompare(T[b][0]+T[b][1])).map(i=>`<button class="hb${i===at?' on':''}" data-i="${i}" aria-pressed="${i===at}">${helm({c1:T[i][3],c2:T[i][4]})}<b>${esc((T[i][0].replace('Los Angeles',T[i][1]?'LA':'Los Angeles').replace('New York','NY')+' '+T[i][1]).trim())}</b></button>`).join('')}</div></div>`;
    on('#suB',name);on('#suQ',()=>{ql={3:5,5:8,8:15,15:3}[ql];teams()});on('#suR',()=>{at=ri(0,31);teams()});on('#setup .hb',b=>{at=+b.dataset.i;teams()});
    on('#suS',()=>{const go=()=>{K.start(nm,at,ql);tab='week';fsel=null;sheet=null;hub();show('hub')};old?ask2('Replace your save?',['ok','Start over',go],['back','Keep it',renderTitle]):go()})};name();show('setup')};
for(const[id,i,t]of[['bCont','play','Continue'],['bNew','newsp','New franchise'],['bPrac','game','Practice'],['bSet','gear','Settings']]){const b=q('#'+id);b.className='nb'+(b.classList.contains('hidden')?' hidden':'')+(id==='bCont'?' go':'');b.innerHTML=ic(i==='newsp'?'coach':i)+`<b>${t}</b>`}
return hub})();
renderTitle();
