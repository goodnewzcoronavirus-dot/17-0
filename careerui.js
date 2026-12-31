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
const on=(sel,f)=>document.querySelectorAll(sel).forEach(e=>e.onclick=ev=>{ev.stopPropagation();try{SND.open()}catch(_){}f(e)});
const say=t=>toastUT(t);
// ---------- top of the page: always your offense and defense ----------
function top(){const t=me(),C=c(),cu=K.capUsed(),f=C.fans,k=f<34?'low':f<67?'mid':'hi';
  return`<header class="mast"><div class="m-t"><b>The ${esc(t.city)} Huddle</b><span>${recStr(season.user)}</span></div>
   <div class="m-n">${ic('off')}<b>${t.off}</b><span>Offense</span></div><div class="m-n">${ic('defn')}<b>${t.def}</b><span>Defense</span></div>
   <div class="m-f ${k}" role="img" aria-label="Fans ${Math.round(f)} percent"><span class="crowd"><i style="width:${Math.max(4,f)}%"></i></span><span>Fans</span></div>
   <div class="m-n">${ic('coin','gold')}<b>${C.cr}</b><span>Credits</span></div><div class="m-n${cu>K.capMax()?' red':''}">${ic('cap')}<b>${Math.round(cu)}<em>/${K.capMax()}</em></b><span>Cap</span></div></header>`}
const TABS=[['week','game','Game'],['team','players','Players'],['office','office','Office'],['news','mega','News'],['league','league','League'],['menu','menu','Menu']];
function frame(body,flow,cl=''){const C=c(),up=C.stars.some(p=>p.up),r=q('#car');
  r.innerHTML=top()+`<div class="body${flow?' flow':''}">${flow?'':`<nav class="nav">${TABS.map(([k,i,n])=>`<button class="${k===tab?'on':''}" data-t="${k}"${k===tab?' aria-current="page"':''}>${ic(i)}<b>${n}</b>${k==='team'&&up?`<span class="bdg up">${ic('up')}</span>`:''}</button>`).join('')}</nav>`}<main class="pg ${cl}">${body}</main></div>`;
  r.style.cssText=tint(me());on('#car [data-t]',e=>{if(e.dataset.t==='menu')return renderTitle();tab=e.dataset.t;fsel=null;hub();scrollTo(0,0)});on('#car [data-p]',e=>openP(+e.dataset.p))}
function hub(){const has=season&&season.car;q('#car').classList.toggle('hidden',!has);q('#hubOld').classList.toggle('hidden',!!has);if(!has)return false;const C=c();
  if(C.rep&&!C.rep.seen)report();else if(C.meet&&C.meet.length)meet();else if(C.stage==='review')review();else if(C.stage==='sign')signing();else if(C.stage==='draft')draftUI();else if(C.stage==='fa')freeAg();
  else({week,team,office,news:newsUI,league:leagueUI})[tab]();if(sheet!=null)openP(sheet);return true}
// ---------- meeting a player, one at a time ----------
function meet(){const C=c(),[id,kick]=C.meet[0],nxt=()=>{C.meet.shift();save();hub();scrollTo(0,0)};
  if(id===0){frame(`<h1 class="hd c">Meet the team</h1><div class="lineup">${C.stars.slice().sort((a,b)=>b.ovr-a.ovr).map(p=>fig(p)).join('')}</div><div class="end">${nb('ok','Ready','id="mGo"',{go:1})}</div>`,1);return on('#mGo',nxt)}
  const p=K.byId(id);if(!p)return nxt();
  frame(`<div class="spread"><div class="shot">${face(p,'huge')}</div><div class="say"><p class="kick">${esc(kick)}</p><h1 class="hd xl">${esc(p.name)}</h1><div class="meta"><span class="pos">${K.PN[p.pos]}</span>${st(K.stars(p.ovr))}</div><div class="gift">${ic(SKI[p.best])}<b>${K.SK[p.best]}</b></div>${nb('next','Next','id="mGo"',{go:1})}</div></div>`,1);on('#mGo',nxt)}
// ---------- this week ----------
const topStar=t=>Object.values(t.roster).filter(p=>p.star).sort((a,b)=>b.ovr-a.ovr)[0];
function week(){const C=c(),m=nextMatch(),u=season.user;let a='';
  if(m){const h=m.h===u,o=season.teams[h?m.a:m.h],os=topStar(o),mine=C.stars.filter(p=>!p.inj).sort((x,y)=>y.ovr-x.ovr)[0]||C.stars[0];
    a=`<section class="gm" style="--o1:${o.c1}"><p class="kick">${m.playoff?ROUNDS[season.po.round]:'Week '+(season.week+1)}</p><h1 class="hd">${esc(h?full(o):full(me()))} <em>at</em> ${esc(h?full(me()):full(o))}</h1>
     <div class="vs"><div class="vs-a">${mine?face(mine,'mid vs-f'):''}</div><div class="vs-b">${os?face(os,'mid vs-f flip'):''}</div><div class="vs-n"><b>${esc(o.abbr)} ${recStr(h?m.a:m.h)}</b><span>${ic('off')}${o.off}</span><span>${ic('defn')}${o.def}</span></div></div>
     <div class="acts">${nb('play','Play','id="cPlay"',{go:1})}${nb('sim','Sim','id="cSim"')}</div></section>`}
  else{const bye=season.phase==='playoffs'&&userAlive(),ch=season.champ,w=ch===u;a=`<section class="gm"><p class="kick">${bye?ROUNDS[season.po.round]:season.year}</p><h1 class="hd xl">${bye?'Week off':w?'Champions!':'Season over'}</h1><div class="bigic">${ic(bye?'rest':w?'trophy':'old')}</div><div class="acts">${nb('next',bye?'Next':'Offseason',`id="${bye?'cAdv':'cEnd'}"`,{go:1})}</div></section>`}
  const ev=C.inbox&&C.inbox[0];
  frame(`<div class="front">${a}<div class="side">${ev?evCard(ev):C.goal?`<section class="goal">${ic('trophy')}<h2 class="hd sm">${esc(C.goal.t)}</h2></section>`:C.n===0?`<section class="goal">${ic('coach')}<h2 class="hd sm">Coach ${esc(C.coach)} takes over</h2></section>`:''}${ev?'':`<div class="row3">${C.stars.slice().sort((x,y)=>(y.up?1:0)-(x.up?1:0)||y.ovr-x.ovr).slice(0,3).map(p=>fig(p)).join('')}</div>`}</div></div>`);
  on('#cPlay',()=>startGame(nextMatch()));
  on('#cSim',()=>{K.begin();const x=nextMatch(),r=simGame(x.h,x.a,!!x.playoff);K.after(r,x);hub();scrollTo(0,0)});
  on('#cAdv',()=>{playRound(null);save();hub()});on('#cEnd',()=>{while(season.phase==='playoffs')playRound(null);K.endSeason();hub()});
  on('#car [data-ev]',e=>{const o=ev.a[+e.dataset.ev],no=K.can(o[1]);if(no)return say(no);C.inbox.shift();K.run(o[1]);save();hub()})}
// older saves have sentences where the icon name is now, so fall back to what the choice does
const icOf=o=>{if(ICON[o[2]])return o[2];const f=(o[1]||[])[0]||[];return f[0]==='cr'?'coin':f[0]==='fans'?'mega':f[0]==='team'?'heart':f[0]==='sell'?'trade':f[0]==='plan'?'plan':f[0]==='xp'?'up':f[0]==='mor'?(f[2]>0?'thumb':'down'):'ok'};
const price=o=>{const x=(o[1]||[]).find(y=>y[0]==='cr'&&y[1]<0);return x?-x[1]:0};
const picks=(a,at)=>`<div class="acts">${a.map((o,i)=>nb(icOf(o),o[0],`data-${at}="${i}"`,{c:price(o),off:!!K.can(o[1])})).join('')}</div>`;
function evCard(e){const p=e.id!=null&&K.byId(e.id)||e.p;return`<section class="ev">${p?face(p,'mid'):`<div class="bigic">${ic('clock')}</div>`}<h2 class="hd sm">${esc(e.q)}</h2>${p&&p.ovr&&e.id==null?`<div class="meta">${p.pos} ${st(K.stars(p.ovr))}</div>`:''}${picks(e.a,'ev')}</section>`}
// ---------- the morning after ----------
const brief=(p,l)=>{l=l||'';const td=(l.match(/(\d+) TD/)||[])[1],n=(k)=>+((l.match(new RegExp('(\\d+) '+k))||[])[1]||0),t=td?`, ${td} TD`:'';if(p.pos==='QB')return n('yards')?n('yards')+' yds'+t:'';if(['RB','WR','TE'].includes(p.pos)){const y=[...l.matchAll(/(\d+) yards/g)].reduce((s,x)=>s+ +x[1],0);return y?y+' yds'+t:td?td+' TD':''}if(p.pos==='K')return(l.match(/(\d+) of (\d+)/)||[]).slice(1).join('/');if(p.pos==='OL')return n('yards')?n('yards')+' yds':'';const s=n('sack'),k=n('pick');return s?s+(s>1?' sacks':' sack'):k?k+(k>1?' picks':' pick'):n('tackle')?n('tackle')+' tkl':''};
const headline=R=>{const C=me().city,d=Math.abs(R.us-R.them);return season.champ===season.user&&R.po?'Champions!':R.tie?'All square':R.win?(d>=17?`${C} rolls`:d<=3?`${C} survives`:`${C} wins`):d>=17?`${C} crushed`:d<=3?'So close':`${C} falls`};
function report(){const C=c(),R=C.rep;if(R.brk){const p=K.byId(R.brk);if(p)return breakUI(p,R);R.brk=null}
  const men=R.men.map(m=>[m,K.byId(m.id)]).filter(x=>x[1]),[m0,p0]=men[0]||[],inj=R.inj.map(x=>x[0]);men.sort((a,b)=>(b[1].up?1:0)-(a[1].up?1:0));
  frame(`<div class="front rep"><section class="lead"><h1 class="hd xl">${esc(headline(R))}</h1><p class="score">${R.us}<em>${R.them}</em></p>${R.cr?`<p class="won">${coin('+'+R.cr)}</p>`:''}</section>
    ${p0?`<button class="star" data-p="${p0.id}">${face(p0,'tall')}<b class="hd sm">${esc(ln(p0))}</b><span>${esc(brief(p0,m0.line))}</span></button>`:''}
    <section class="ask">${R.press?`<h2 class="hd sm">${esc(R.press.q)}</h2>${picks(R.press.a,'pr')}`:nb('next','Next','id="rOk"',{go:1})}</section></div>
    <div class="strip">${men.filter(x=>x[1]!==p0||p0.up).map(([m,p])=>fig(p,ink(m.b1,'xp'),esc(brief(p,m.line))||p.pos)).join('')}</div>`,1);
  on('#rOk',()=>{R.seen=1;tab='week';save();hub();scrollTo(0,0)});on('#car [data-pr]',e=>{const o=R.press.a[+e.dataset.pr],no=K.can(o[1]);if(no)return say(no);R.press=null;K.run(o[1]);save();hub()})}
function breakUI(p,R){frame(`<div class="spread"><div class="shot">${face(p,'huge')}</div><div class="say"><p class="kick">Breakout</p><h1 class="hd xl">${esc(ln(p))} arrives!</h1><div class="acts bk">${K.BREAK[p.pos].map((b,i)=>nb(SKI[b[1]],b[0],`data-b="${i}"`,{go:1})).join('')}</div></div></div>`,1);
  on('#car [data-b]',e=>{K.breakout(p,+e.dataset.b);try{confetti(90,[me().c1,me().c2,'#1d1a17'])}catch(_){}hub()})}
// ---------- players ----------
const PO=['QB','RB','WR','TE','OL','DL','LB','CB','S','K'];
function team(){const C=c(),free=K.MAXS-C.stars.length;frame(`<div class="wall-of">${C.stars.slice().sort((a,b)=>PO.indexOf(a.pos)-PO.indexOf(b.pos)||b.ovr-a.ovr).map(p=>fig(p,'',p.nick?`${p.pos} ${esc(p.nick)}`:p.pos)).join('')}${free?`<button class="fig add" id="tAdd">${ic('fa')}<b>Add ${free}</b></button>`:''}</div>
   ${(C.wall||[]).length?`<h2 class="hd sm c">Legends</h2><div class="wall-of">${C.wall.slice().reverse().map(w=>`<div class="fig leg">${face({...w,age:30})}<b>${w.ret?'#'+w.num+' ':''}${esc(w.name.split(' ').slice(1).join(' '))}</b><span>${w.pos}${w.rings?' '+ic('trophy').repeat(Math.min(4,w.rings)):''}</span></div>`).join('')}</div>`:''}`);
  on('#tAdd',()=>{tab='office';fsel='fa';hub()})}
// his story as icons: what happened and when
const TALE=[[/You drafted/,'save','Drafted'],[/First touch/,'game','First TD'],[/Broke out/,'party','Breakout'],[/Played hurt/,'hurt','Played hurt'],[/^Hurt/,'hurt','Hurt'],[/promised/,'broke','Broken promise'],[/Won the title/,'trophy','Champion'],[/MVP/,'mvp','Team MVP'],[/Came home/,'house','Came home'],[/Re-signed|another year/,'sign','Stayed'],[/^Signed/,'sign','Signed'],[/Traded/,'trade','Traded'],[/wing/,'mentor','Mentored'],[/Grew into/,'star','Star'],[/Released/,'cut','Released'],[/You left/,'door','You left'],[/yards|tackle|field goal|TD|catch/,'medal','Big game']];
const tale=p=>p.log.map(l=>{const t=TALE.find(x=>x[0].test(l.t));return t&&{y:l.y,i:t[1],t:t[2]}}).filter(Boolean).reverse().filter((x,i,a)=>!i||a[i-1].t!==x.t||a[i-1].y!==x.y);
const taleUI=(p,n)=>{const T=tale(p).slice(0,n);return T.length?`<div class="tale">${T.map(x=>`<span>${ic(x.i)}<b>${x.t}</b><em>${x.y}</em></span>`).join('')}</div>`:''};
function openP(id){const p=K.byId(id);let el=q('#csheet');if(!p){sheet=null;if(el)el.remove();return}const C=c(),mine=C.stars.includes(p);sheet=id;if(!el){el=document.createElement('div');el.id='csheet';document.body.appendChild(el)}const sc=el.scrollTop,nt=K.noTrade(p),wk=K.wkId(),d=C.stage==='draft'&&!mine,lv=p.up&&mine;
  el.style.cssText=tint(me());el.innerHTML=top()+`<div class="ps" role="dialog" aria-modal="true" aria-label="${esc(p.name)}"><div class="shot">${mine?`<b class="num">${p.num}</b>`:''}${face(p,'huge')}</div><div class="ps-m"><button class="nb x" id="psX">${ic('x')}<b>Close</b></button>
    ${p.nick?`<p class="kick">${esc(p.nick)}</p>`:''}<h1 class="hd">${esc(p.name)}</h1><div class="meta"><span class="pos">${p.pos} ${p.age}</span>${st(K.stars(p.ovr),d&&!p.sc?0:K.stars(p.pot))}</div>
    <div class="sk${lv?' lv':''}">${RSET[p.pos].map(k=>`<${lv?'button':'div'} class="skr${p.best===k?' best':''}" data-k="${k}"${lv&&p.r[k]>=99?' disabled':''}>${ic(SKI[k])}<b>${K.SK[k]}</b>${ink(K.rel(p,k))}${lv?ic('up','plus'):''}</${lv?'button':'div'}>`).join('')}</div>
    <div class="facts"><span>${ic('cap')}<b>${M(p.sal)}</b></span><span>${ic('ext')}<b>${p.yrs>0?p.yrs+(p.yrs>1?' years':' year'):'Expiring'}</b></span>${mine?`<span>${mood(K.moodN(p))}<b>${K.mood(p)}</b></span><span>${p.inj?ic('hurt','redi'):ic('rest')}${p.inj?`<b>Out ${p.inj}</b>`:ink(p.con/100,p.con<45?'low':p.con<65?'mid':'hi')}</span>`:''}</div>
    ${mine?`<div class="acts">${nb('talk','Talk','data-a="talk"',{c:K.talkCost(p),dis:p.mor>=95||p.talkW===wk||C.cr<K.talkCost(p)})}${C.stage?'':nb(p.rest?'play':'rest',p.rest?'Play':'Rest','data-a="rest"',{dis:!!p.inj})}${nb('ext','Extend','data-a="ext"',{c:K.extCost(p),dis:p.mor<20||C.cr<K.extCost(p)})}${nb('trade','Trade','data-a="trade"',{off:!!nt})}${nb('cut','Release','data-a="cut"')}</div>${taleUI(p,8)}`:''}</div></div>`;
  el.scrollTop=sc;on('#psX',()=>{sheet=null;el.remove();hub()});
  on('#csheet .skr[data-k]',e=>{if(!lv)return;K.levelUp(p,e.dataset.k);openP(id);const f=q(`#csheet [data-k="${e.dataset.k}"]`);if(f)f.classList.add('pop')});
  on('#csheet [data-a]',e=>{const a=e.dataset.a;if(a==='talk')K.talk(p);else if(a==='rest')K.rest(p);else if(a==='ext')K.extend(p);else{if(a==='trade'&&nt)return say(nt);return bye(p,a)}openP(id)})}
// letting a man go shows you what he did for you
function ask2(h,yes,no,p){const m=q('#utm');m.classList.remove('hidden');m.innerHTML=`<div class="clip" style="${tint(me())}">${p?face(p,'mid'):''}<div><h2 class="hd">${esc(h)}</h2>${p?taleUI(p,4):''}<div class="acts">${nb(yes[0],yes[1],'id="aY"',{go:1})}${nb(no[0],no[1],'id="aN"')}</div></div></div>`;m.onclick=e=>{if(e.target===m)closeModal()};on('#aY',()=>{closeModal();yes[2]()});on('#aN',()=>{closeModal();no[2]&&no[2]()})}
function bye(p,a){ask2(`${a==='cut'?'Release':'Trade'} ${ln(p)}?`,[a==='cut'?'cut':'trade',a==='cut'?'Release':`Take round ${K.value(p)} pick`,()=>{sheet=null;const e=q('#csheet');if(e)e.remove();if(a==='cut')K.cut(p);else say(`${ln(p)} goes to ${K.tradeAway(p,K.value(p)).city}`);hub()}],['heart','Keep'],p)}
// ---------- office ----------
const pips=(n,m)=>`<span class="pips" role="img" aria-label="Level ${n} of ${m}">${Array.from({length:m},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
function office(){const C=c(),W=K.wkId();if(fsel==='fa')return faList();if(fsel==='trade')return tradeList();if(fsel==='staff')return staffList();
  const P=['easy','normal','hard'];
  frame(`<div class="of">${Object.entries(K.FAC).map(([k,f])=>{const l=C.fac[k],mx=l>=K.FMAX,dn=(C.built||{})[k]===W;return`<button class="big ${mx||dn||C.cr<K.facCost(l)?'off':''}" data-f="${k}">${ic(k)}<b>${f.n}</b>${pips(l,K.FMAX)}${mx?ic('ok'):dn?ic('clock'):coin(K.facCost(l))}</button>`}).join('')}
    <button class="big ${C.cr<K.capCost()?'off':''}" id="oCap">${ic('cap')}<b>Raise cap</b>${coin(K.capCost())}</button>
    <button class="big" data-g="fa">${ic('fa')}<b>Free agents</b></button><button class="big ${season.phase==='regular'&&season.week<8?'':'off'}" data-g="trade">${ic('trade')}<b>Trades</b></button><button class="big" data-g="staff">${ic('coach')}<b>Coaches</b></button><button class="big" id="oPr">${ic(C.prac==='normal'?'training':C.prac)}<b>${K.PRAC[C.prac].n} practice</b></button></div>`);
  on('#car [data-f]',e=>{const k=e.dataset.f,l=C.fac[k];if(l>=K.FMAX)return say('Already the best');if((C.built||{})[k]===W)return say('One a week');if(C.cr<K.facCost(l))return say('Not enough credits');K.build(k);hub()});
  on('#oCap',()=>{if(C.cr<K.capCost())return say('Not enough credits');K.raiseCap();hub()});on('#car [data-g]',e=>{if(e.dataset.g==='trade'&&!(season.phase==='regular'&&season.week<8))return say('Trades are closed');fsel=e.dataset.g;hub();scrollTo(0,0)});on('#oPr',()=>{C.prac=P[(P.indexOf(C.prac)+1)%3];save();hub()})}
const hdr=(t,x='',b='')=>`<div class="hdr">${b}<h1 class="hd">${t}</h1><span class="x">${x}</span></div>`,back=nb('back','Back','id="sBack"'),wireBack=()=>on('#sBack',()=>{fsel=null;hub()});
const spots=()=>`${ic('players')}${c().stars.length}/${K.MAXS}`,ic3=()=>c().picks.map((n,i)=>`<span class="pk">R${i+1}<b>${n}</b></span>`).join('');
/** men standing in a row, each with his buttons */
const post=(p,sub,btns,s)=>`<div class="post"><button class="fig" data-p="${p.id}">${face(p)}<b>${esc(ln(p))}</b><span>${sub}</span>${s||st(K.stars(p.ovr))}</button><div class="acts">${btns}</div></div>`;
const signs=()=>c().fa.map(p=>post(p,`${p.pos} ${p.age}, ${M(p.sal)}`,nb('sign','Sign',`data-s="${p.id}"`,{c:K.cost(p),off:!!K.canSign(p)}))).join('');
function wireSign(){on('#car [data-s]',e=>{const p=K.byId(+e.dataset.s),no=K.canSign(p);if(no)return say(no);const C=c(),v=C.visit,n=K.cost(p);C.visit=p;K.run([['cr',-n],['sign']]);C.visit=v;save();hub()})}
function faList(){frame(hdr('Free agents',spots(),back)+`<div class="posts">${signs()}</div>`);wireSign();wireBack()}
function tradeList(){const C=c();if(!C.offers)K.market();frame(hdr('Trades',ic3(),back)+`<div class="posts">${C.offers.map((o,i)=>{const p=K.offerP(o),t=K.offerT(o);return`<div class="post"><div class="fig">${face(p)}<b>${esc(ln(p))}</b><span>${p.pos} ${p.age}, ${M(p.sal)}</span>${st(K.stars(p.ovr))}</div><div class="acts">${nb('trade','Round '+K.price(p).join(' + '),`data-b="${i}"`,{off:!!K.canBuy(p)})}</div></div>`}).join('')}</div>`);
  wireBack();on('#car [data-b]',e=>{const o=C.offers[+e.dataset.b],no=K.canBuy(K.offerP(o));if(no)return say(no);K.buy(o);hub()})}
function staffList(){const C=c(),one=(s,x,b,cur)=>`<div class="ch ${cur?'cur':''}">${ic(x.tr==='scout'?'bin':x.tr==='teacher'?'teacher':x.tr==='healer'?'healer':x.tr==='loved'?'loved':x.tr==='crowd'?'crowd':'coach')}<b>${esc(x.name.split(' ')[1])}</b><span>${x.tr?K.TRAIT[x.tr].n:'Coach'}</span>${st(x.st)}${b}</div>`;
  frame(hdr('Coaches','',back)+['oc','dc'].map(s=>`<div class="chs"><div class="ch-s">${ic(s==='oc'?'off':'defn')}<b>${s==='oc'?'Offense':'Defense'}</b></div>${one(s,C[s],nb('ext',`Extend ${C[s].yrs}+1`,`data-ce="${s}"`,{c:K.coachExt(C[s]),dis:C.cr<K.coachExt(C[s])}),1)}${C.mkt[s].map((x,i)=>one(s,x,nb('fa','Hire',`data-h="${s}${i}"`,{c:K.coachCost(x),dis:C.cr<K.coachCost(x)}))).join('')}</div>`).join(''));
  wireBack();on('#car [data-ce]',e=>{K.extendCoach(e.dataset.ce);hub()});on('#car [data-h]',e=>{K.hire(e.dataset.h.slice(0,2),+e.dataset.h[2]);hub()})}
const newsUI=()=>{frame(NEWS.html(),0,'nw');NEWS.wire(q('#car'),newsUI)};
// ---------- league ----------
function leagueUI(){const T=[['standings','league','Standings',stand],['schedule','cal','Schedule',sched],['leaders','mvp','Leaders',lead],['history','trophy','History',hist]];if(season.po)T.push(['playoffs','laurel','Playoffs',poUI]);const t=T.find(x=>x[0]===lg)||T[0];
  frame(`<div class="ltabs">${T.map(([k,i,n])=>nb(i,n,`data-l="${k}"`,{cl:k===t[0]?'on':''})).join('')}</div><div class="lg">${t[3]()}</div>`);on('#car [data-l]',e=>{lg=e.dataset.l;hub()})}
const dot=t=>`<i class="dot" style="--d:${t.c1};--e:${t.c2}"></i>`;
const stand=()=>`<div class="sg">${[0,1].map(cf=>[0,1,2,3].map(d=>`<div><h3>${CONF[cf]} ${DIV[d]}</h3>${season.teams.map((t,i)=>i).filter(i=>season.teams[i].conf===cf&&season.teams[i].div===d).sort(rankCmp).map(i=>`<p class="${i===season.user?'us':''}">${dot(season.teams[i])}${esc(full(season.teams[i]))}<b>${recStr(i)}</b></p>`).join('')}</div>`).join('')).join('')}</div>`;
const sched=()=>`<div class="sc">${season.schedule.map((wk,i)=>{const u=season.user,g=wk.find(([a,b])=>a===u||b===u),h=g[0]===u,o=season.teams[h?g[1]:g[0]],R=season.results[i];let r='';if(R){const x=R.find(z=>z.h===g[0]&&z.a===g[1]),us=h?x.hs:x.as,th=h?x.as:x.hs;r=`<b class="${us>th?'w':us<th?'l':''}">${us}-${th}</b>`}return`<p class="${i===season.week&&season.phase==='regular'?'us':''}"><em>${i+1}</em>${dot(o)}${h?'':'at '}${esc(full(o))}${r}</p>`}).join('')}</div>`;
function lead(){const all=[];season.teams.forEach((t,ti)=>{for(const k in t.roster)all.push([t.roster[k],ti])});return`<div class="ld">${[['py','Passing','yds'],['ry','Rushing','yds'],['cy','Receiving','yds'],['sck','Sacks',''],['dint','Picks','']].map(([k,n,u])=>{const L=all.filter(x=>gs(x[0],k)>0).sort((a,b)=>gs(b[0],k)-gs(a[0],k)).slice(0,4);return`<div><h3>${n}</h3>${L.length?`${face(L[0][0],'mid')}${L.map(x=>`<p class="${x[1]===season.user?'us':''}">${dot(season.teams[x[1]])}${esc(ln(x[0]))}<b>${gs(x[0],k)}</b></p>`).join('')}`:'<p>Nobody yet</p>'}</div>`}).join('')}</div>`}
const DEP=['Missed out','Playoffs','Playoff win','Title game','Champions'],DIC=['x','laurel','medal','podium2','trophy'];
const hist=()=>{const H=c().hist||[];return`<div class="hs">${H.length?H.slice().reverse().map(h=>`<div>${ic(DIC[h.d]==='podium2'?'league':DIC[h.d])}<b>${h.y}</b><span>${h.rec}</span><em>${DEP[h.d]}</em></div>`).join(''):`<div>${ic('trophy')}<b>No history yet</b></div>`}</div>`};
const poUI=()=>`<div class="sg po">${[0,1].map(cf=>`<div><h3>${CONF[cf]}</h3>${season.po.seeds[cf].map((id,i)=>`<p class="${id===season.user?'us':''}${season.po.alive[cf].includes(i+1)?'':' out'}"><em>${i+1}</em>${dot(season.teams[id])}${esc(full(season.teams[id]))}</p>`).join('')}</div>`).join('')}${ROUNDS.map((n,r)=>{const g=(season.poLog||[]).filter(x=>x.r===r);return g.length?`<div><h3>${n}</h3>${g.map(x=>`<p>${x.a===season.user||x.h===season.user?'<u></u>':''}${abbr(x.a)} ${x.as}, ${abbr(x.h)} ${x.hs}</p>`).join('')}</div>`:''}).join('')}</div>`;
// ---------- offseason ----------
const DH=C=>[`${C} misses out`,`${C} goes home early`,`${C} gave it a run`,'One game short','Champions!'];
function review(){const C=c(),V=C.rev,mv=V.mvp&&K.byId(V.mvp),ret=V.ret.map(K.byId).filter(Boolean);
  if(V.fired){frame(`<h1 class="hd xl c">Coach ${esc(C.coach)} fired!</h1>${jobsUI(V)}`,1);return wireJobs(V)}
  if(ret.length){const p=ret[0],can=p.yrsHere>=4||p.rings>0||(p.hg&&p.yrsHere>=3);frame(`<div class="spread"><div class="shot"><b class="num">${p.num}</b>${face(p,'huge')}</div><div class="say"><p class="kick">Goodbye</p><h1 class="hd xl">${esc(p.name)} retires</h1>${taleUI(p,6)}<div class="acts">${can?nb('laurel','Retire #'+p.num,'id="rNum"',{go:1}):''}${nb('fa','Thank him','id="rBye"',{go:!can})}</div></div></div>`,1);on('#rNum',()=>{K.retire(p,1);try{confetti(80,[me().c1,me().c2,'#1d1a17'])}catch(_){}hub()});on('#rBye',()=>{K.retire(p,0);hub()});return}
  const ag=V.moved?[]:V.aged.map(K.byId).filter(Boolean),L=V.lines.map(l=>typeof l==='string'?{i:'mega',t:l}:l);
  frame(`<div class="front rv"><section class="lead"><p class="kick">${V.y}</p><h1 class="hd xl">${V.moved?`Welcome to ${esc(me().city)}`:esc(DH(me().city)[V.d])}</h1>${V.moved?'':`<p class="score">${V.rec}</p>`}${V.goal&&!V.moved?`<p class="won ${V.goal[1]?'w':'l'}">${ic(V.goal[1]?'ok':'x')}${esc(V.goal[0])}${V.cr?coin('+'+V.cr):''}</p>`:''}</section>
    ${mv&&!V.moved?`<button class="star" data-p="${mv.id}">${face(mv,'tall')}<b class="hd sm">${esc(ln(mv))}</b><span>${ic('mvp')}MVP</span></button>`:''}<section class="ask">${nb('next','Contracts','id="vGo"',{go:1})}</section></div>
    <div class="strip">${ag.map(p=>fig(p,'',ic('old')+'Slowing')).join('')}${L.map(l=>`<span class="news">${ic(l.i)}<b>${esc(l.t)}</b></span>`).join('')}</div>${V.jobs&&V.jobs.length?`<h2 class="hd sm">Other teams want you</h2>${jobsUI(V)}`:''}`,1);
  on('#vGo',()=>{C.stage='sign';save();hub();scrollTo(0,0)});wireJobs(V)}
const helm=t=>`<span class="helm" style="--d:${t.c1};--e:${t.c2}">${ic('players')}</span>`;
const jobsUI=V=>`<div class="jobs">${V.jobs.map(i=>{const t=season.teams[i];return`<button class="hb" data-j="${i}">${helm(t)}<b>${esc(full(t))}</b><span>${recStr(i)}</span></button>`}).join('')}</div>`;
function wireJobs(V){on('#car [data-j]',e=>{const i=+e.dataset.j,go=()=>{K.job(i);hub()};if(V.fired)return go();ask2(`Leave for ${full(season.teams[i])}?`,['door','Leave',go],['heart','Stay'])})}
function signing(){const C=c(),L=C.rev.exp.map(K.byId).filter(Boolean),rest=C.stars.filter(p=>!L.includes(p));
  frame(hdr('Contracts',spots()+nb('next','Draft','id="sGo"',{go:1}))+(L.length?`<div class="posts">${L.map(p=>{const a=K.ask(p),mad=p.mor<20,no=mad||K.capUsed()-p.sal+a.sal>K.capMax();return post(p,`${p.pos} ${p.age}, ${M(a.sal)}${p.keep?' '+ic('promise'):''}`,nb(mad?'angry':'sign','Keep',`data-r="${p.id}"`,{go:!no,off:no})+nb('door','Let go',`data-w="${p.id}"`))}).join('')}</div>`:'')+`<div class="strip">${rest.map(p=>fig(p,'',`${M(p.sal)}, ${p.yrs}y`)).join('')}</div>`,1);
  on('#car [data-r]',e=>{const p=K.byId(+e.dataset.r),a=K.ask(p);if(p.mor<20)return say(ln(p)+' says no');if(K.capUsed()-p.sal+a.sal>K.capMax())return say('No cap room');K.resign(p);hub()});on('#car [data-w]',e=>{const p=K.byId(+e.dataset.w),t=K.walk(p);say(`${ln(p)} goes to ${t.city}`);hub()});
  const go=()=>{for(const p of C.rev.exp.map(K.byId).filter(Boolean))K.walk(p);K.openDraft();hub();scrollTo(0,0)};on('#sGo',()=>L.length?ask2(`Let ${L.length===1?ln(L[0]):L.length===2?'both':'all '+L.length} go?`,['door','Let go',go],['back','Back']):go())}
function draftUI(){const C=c(),d=C.dr,n=C.picks[d.r-1];frame(hdr(`Draft, round ${d.r}`,`<span class="pk">Picks<b>${n}</b></span><span class="pk">Scouts<b>${d.sc}</b></span>${n?nb('coin','Sell pick','id="dSell"',{c:'+'+K.sellPick()}):''}${nb('next',d.r<3?'Round '+(d.r+1):'Next','id="dGo"',{go:!n})}`)+`<div class="posts">${C.cls.slice(0,14).map(p=>post(p,`${p.pos} ${ic(SKI[p.best])}`,(p.sc?'':nb('scout','Scout',`data-sc="${p.id}"`,{off:!d.sc}))+(n?nb('save','Draft',`data-d="${p.id}"`,{go:1,off:!!K.canDraft(p)}):''),st(K.stars(p.ovr),p.sc?K.stars(p.pot):0))).join('')}</div>`,1);
  const L=q('#car .posts');if(L&&draftUI.x)L.scrollLeft=draftUI.x;if(L)L.onscroll=()=>draftUI.x=L.scrollLeft;
  on('#car [data-sc]',e=>{if(!d.sc)return say('No scouts left');K.scout(K.byId(+e.dataset.sc));hub()});on('#car [data-d]',e=>{const p=K.byId(+e.dataset.d),no=K.canDraft(p);if(no)return say(no);K.draft(p);draftUI.x=0;hub()});
  on('#dSell',()=>{K.sell();hub()});on('#dGo',()=>{const go=()=>{draftUI.x=0;K.nextRound();hub()};n?ask2(n>1?`Skip ${n} picks?`:'Skip your pick?',['next','Skip',go],['back','Back']):go()})}
function freeAg(){frame(hdr('Free agents',spots()+nb('play','Start '+(season.year+1),'id="fGo"',{go:1}))+`<div class="posts">${signs()}</div>`,1);wireSign();on('#fGo',()=>{K.newYear();tab='week';fsel=null;hub();scrollTo(0,0)})}
// ---------- first pages ----------
window.careerSetup=()=>{let at=-1,nm='',ql=5;const s=q('#setup'),old=load();
  const name=()=>{s.innerHTML=`<div class="su1"><p class="kick">Breaking news</p><h1 class="hd xl">New coach <input id="suN" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Your name" value="${esc(nm)}" aria-label="Your last name"></h1><div class="acts">${nb('next','Next','id="suGo"',{go:1})}${nb('back','Back','id="suX"')}</div></div>`;const i=q('#suN'),go=()=>{nm=i.value.trim();if(!nm){i.focus();return say('Type your name')}i.blur();teams()};setTimeout(()=>i.focus(),50);on('#suGo',go);i.onkeydown=e=>{if(e.key==='Enter')go()};on('#suX',renderTitle)};
  const teams=()=>{const T=K.TEAMS;s.innerHTML=`<div class="su2" style="${at>=0?`--c1:${T[at][3]}`:''}">${hdr('Pick your team',nb('clock',ql+' min','id="suQ"')+nb('dice','Surprise','id="suR"')+nb('ok','Take the job','id="suS"',{go:1,dis:at<0}),nb('back','Back','id="suB"'))}<div class="helms">${T.map((t,i)=>i).sort((a,b)=>(T[a][0]+T[a][1]).localeCompare(T[b][0]+T[b][1])).map(i=>`<button class="hb${i===at?' on':''}" data-i="${i}" aria-pressed="${i===at}">${helm({c1:T[i][3],c2:T[i][4]})}<b>${esc((T[i][0].replace('Los Angeles',T[i][1]?'LA':'Los Angeles').replace('New York','NY')+' '+T[i][1]).trim())}</b></button>`).join('')}</div></div>`;
    on('#suB',name);on('#suQ',()=>{ql={3:5,5:8,8:15,15:3}[ql];teams()});on('#suR',()=>{at=ri(0,31);teams()});on('#setup .hb',b=>{at=+b.dataset.i;teams()});
    on('#suS',()=>{const go=()=>{K.start(nm,at,ql);tab='week';fsel=null;sheet=null;hub();show('hub')};old?ask2('Replace your save?',['ok','Start over',go],['back','Keep it',renderTitle]):go()})};name();show('setup')};
for(const[id,i,t]of[['bCont','play','Continue'],['bNew','newsp','New career'],['bPrac','coach','Practice'],['bSet','gear','Settings']]){const b=q('#'+id);b.className='nb'+(b.classList.contains('hidden')?' hidden':'')+(id==='bCont'?' go':'');b.innerHTML=ic(i==='newsp'?'menu':i)+`<b>${t}</b>`}
return hub})();
renderTitle();
