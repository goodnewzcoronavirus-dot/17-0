// What makes one career different from the next: the men drafted with you, a rivalry with chapters, the teams that passed on you,
// a coach who can be fired, nicknames, the things you said out loud, and the storylines in tales.js.
// One rule keeps it calm: at most one big thing comes to you in a week.
const STORY=(()=>{
const P=()=>season.pro,T=i=>season.teams[i==null?season.user:i],ln=p=>p.name.split(' ').slice(1).join(' ')||p.name,fn=p=>p.name.split(' ')[0];
const L=[],BY={};TALES((id,o,...b)=>{const z={id,...o,b};L.push(z);BY[id]=z});
const X_=()=>P().sx||(P().sx=fresh());
const fresh=()=>({wn:0,act:[],done:{},cls:[],list:[],rc:[],last:[],nick:null,nk:{},arcAt:-9,bigAt:-9,gapAt:-9,hot:null,hotY:0,olds:[]});
// ---------- your draft class ----------
const bench=q=>({name:q.name,fc:q.fc,col:q.col,pick:q.pick,t:q.t,i:0});
/** the real player behind a classmate, if he is starting somewhere */
function clsP(c){for(let t=0;t<32;t++){const q=season.teams[t].roster.QB;if(q&&q.cl===c.i+1){c.t=t;return q}}return null}
function seatQB(c,ovr){const t=season.teams[c.t],o=t.roster.QB;if(o===P().me||c.t===season.user)return null;let q=clsP(c);if(!q){q=CAR.gen('QB',ovr,{age:22+(season.year-P().y0)});q.id=3e6+c.i;q.name=c.name;q.fc=c.fc;q.cl=c.i+1;q.star=1;q.s={};q.rk=P().y0;season.teams[c.t].roster.QB=q}CAR.setOvr(q,ovr);calcRatings(season.teams[c.t]);c.on=1;return q}
/** called once, the night you are drafted */
function init(qbs,order){const p=P(),s=p.sx=fresh(),me=p.me;p.y0=season.year;const slot=n=>{const r=Math.ceil(n/32),k=(n-1)%32;return order[r%2?k:31-k]};
  s.cls=qbs.filter(q=>!q.me).map(bench);s.cls.forEach((c,i)=>{c.i=i;c.t=slot(c.pick)});const used=new Set();for(const c of s.cls.slice().sort((a,b)=>a.pick-b.pick)){if(used.has(c.t)||c.t===season.user)c.t=pick(season.teams.map((t,i)=>i).filter(i=>i!==season.user&&!used.has(i)));used.add(c.t);if(c.pick<=10&&Math.random()<.95||c.pick<=34&&Math.random()<.6)seatQB(c,ri(73,80))}
  // the teams that could have had you and took another quarterback. If nobody did, the teams that picked right before you
  let ts=s.cls.filter(c=>c.pick<me.pick).sort((a,b)=>b.pick-a.pick).slice(0,6).map(c=>({t:c.t,q:c.name}));for(let n=me.pick-1;n>0&&ts.length<(me.pick>32?6:Math.min(5,me.pick-1));n--){const t=slot(n);if(t!==season.user&&!ts.some(x=>x.t===t))ts.push({t,q:''})}s.list=ts}
/** how the class is doing, best first */
function classRows(){const p=P(),me=p.me,R=X_().cls.map(c=>{const q=clsP(c);return{c,name:c.name,fc:c.fc,age:22+season.year-(p.y0||season.year),pick:c.pick,t:c.t,q,on:!!q}});R.push({me:1,name:me.name,fc:me.fc,age:me.age,pick:me.pick,t:season.user,q:me,on:(me.s.pa||0)>0});
  for(const r of R){const s=r.q?r.q.s||{}:{};r.td=(s.ptd||0)+(s.rtd||0);r.int=s.pint||0;r.rt=NEWS.rating(s);r.v=(s.pa||0)>10?r.rt+season.rec[r.t].w*3+r.td*.6:-r.pick/10}return R.sort((a,b)=>b.v-a.v)}
const myRank=()=>classRows().findIndex(r=>r.me)+1;
// ---------- what a storyline can look at ----------
const streak=()=>{let n=0;for(const r of X_().last){if(!r.w)break;n++}return n};
function look(foil){const p=P(),s=X_(),r=season.rec[season.user],n=PRO.nemP();return{p,me:p.me,st:PRO.isStart()&&!p.me.inj,R:p.lastRep||{},w:r.w,l:r.l,home:PRO.atHome(),yr:p.yr,wk:season.week,n,nem:p.nem,u:season.user,foil,heat:p.nem?p.nem.heat||0:0,gap:s.wn-s.gapAt,streak:streak()}}
const ORD=n=>n+(n%10===1&&n%100!==11?'st':n%10===2&&n%100!==12?'nd':n%10===3&&n%100!==13?'rd':'th');
// ---------- building a scene ----------
const op=t=>String(t||'').split(' ').filter(Boolean).map(x=>{const k=x[0],v=x.slice(1);return k==='t'?['trust',+v]:k==='f'?['fans',+v]:k==='b'?['beef',+v]:k==='p'?['pt',v]:k==='v'?['vow',v]:k==='r'?['rc',v]:null}).filter(o=>o&&o[1]!==0);
const SUBK={call:n=>`${n} is calling`,letter:()=>'A letter',room:()=>'Locker room',press:()=>'Press conference',coach:()=>'Coach {co}'};
/** who is talking. A made-up person is made once and stays the same man for the whole story */
function cast(a,o,sub){const p=P(),R=T().roster,c=a.c||(a.c={}),f=o.from||(o.n?'':c.from),k=o.k;if(k==='coach')return{...p.coach,age:45};if(f){if(f==='nem'){const n=PRO.nemP();return{name:p.nem.name,fc:p.nem.fc,age:n?n.age:25,t:p.nem.t}}if(f==='foil'){const c_=X_().cls[a.f];return{name:c_.name,fc:c_.fc,age:22+season.year-(p.y0||season.year),t:c_.t}}if(f==='qb2'){const q=PRO.starter()!==p.me?PRO.starter():p.room[0];return q}return R[f]}
  const n=o.n||c.n;if(n==='gen'||!n&&!c.ic){if(!c.g)c.g={name:CAR.name(),fc:ri(0,19),age:o.age||c.age||30};return{...c.g,ic:o.ic||c.ic}}return{name:n,ic:o.fc!=null?null:o.ic||c.ic||'person',fc:o.fc,age:o.age}}
function scene(a,now){const z=BY[a.id],b=z.b[a.b],x=b[5]||{},o={k:x.k||z.k,from:x.from||(x.n||x.k==='coach'?'':z.from),n:x.n||(x.from||z.from&&!x.n?'':z.n),age:x.age||z.age,ic:x.ic||(x.n?null:z.ic),fc:x.fc,sub:x.sub||(x.k?'':z.sub)};
  let say=b[1],an=b[2];if(typeof say==='object'){let v=say[a.fl];if(v==null)v=say._;if(v==null)return null;if(Array.isArray(v))[say,an]=v;else say=v}if(!an)an=['Okay|t1'];
  const w=cast(a,o);if(!w)return null;const W=z.from==='foil'||z.from==='nem'?cast(a,{from:z.from}):w,X=TALK.ctx();Object.assign(X.V,{A:W.name,a:fn(W),z:ln(W),N:X.V.n.toUpperCase(),num:X.me.num,rk:ORD(myRank()),mp:X.me.pick,fp:z.from==='foil'?X_().cls[a.f].pick:0});
  const F=s=>String(s).replace(/\{(\w+)\}/g,(m,k)=>X.V[k]??m),pr=o.k==='press',col=w.t!=null?T(w.t).c1:T().c1,nm=F(w.name);
  const s=TALK.mk('s_'+a.id+a.b,pr?'Press conference':SUBK[o.k]?SUBK[o.k](nm):nm,pr?{...X.me,mic:1}:{...w,name:nm},pr?'':o.k==='post'?'':o.k==='room'||o.k==='talk'&&o.sub&&!w.ic?(o.k==='room'?o.sub||'':o.sub):o.sub||(o.k==='coach'?'Head Coach':''),col,[[say,...an.map(t=>{const q=t.split('|');return[q[0],op(q[1]).filter(e=>(e[0]!=='rc'||pr||o.k==='post')&&(e[0]!=='beef'||z.from!=='foil')),q[2]||'']})]],X,{sy:{id:a.id,fl:an.map((t,i)=>t.split('|')[3]||'abc'[i])}});
  if(o.k==='sms')s.sms=1;if(o.k==='post'){s.tw=1;s.tn=nm}if(o.k==='room'&&!w.ic)s.sub=s.sub?nm+', '+s.sub.replace(/^Your/,'your').replace(/^(He|A|She|The)\b/,m=>m.toLowerCase()):nm;if(b[3]&&now){const q=b[3];s.ev={g:q,l:F(b[4]||''),id:a.id,who:z.guest?nm:'',f:z.from==='foil'?a.f:null}}return s}
// ---------- the week ----------
/** is this beat due */
function due(a){const s=X_(),b=BY[a.id].b[a.b],w=b[0];if(w==='foil'){const o=PRO.opp();return o&&season.teams.indexOf(o)===X_().cls[a.f].t}if(w==='nem')return P().sp&&P().sp.nem;if(w==='year')return season.year>a.y&&!season.week;return s.wn>=a.at+w}
const stale=a=>{const w=BY[a.id].b[a.b][0];return X_().wn-a.at>(w==='year'?40:typeof w==='string'?18:12)};
const end=a=>{const s=X_();s.act=s.act.filter(x=>x!==a);s.done[a.id]=season.year};
function hook(k,a){const p=P(),s=X_();if(!k)return;if(k.startsWith('ch')){p.nem.ch=+k[2];s.gapAt=s.wn;return}const c=s.cls[a.f];if(!c)return;const q=clsP(c);if(k==='rise')seatQB(c,clamp(Math.max(q?q.ovr+3:0,ri(86,91)),60,95));if(k==='slump'&&q){const t=season.teams[c.t],n=CAR.gen('QB',ri(74,80),{age:28});n.id=2e6+ri(1,9e5);n.star=1;n.s={};t.roster.QB=n;c.on=0;calcRatings(t)}}
function offer(a){const s=X_(),z=BY[a.id],b=z.b[a.b];const st=PRO.isStart()&&!P().me.inj&&P().role==='start';let sc=null;try{sc=scene(a,st)}catch(e){console.error(a.id,e)}if(!sc){end(a);return null}a.sh=1;hook((b[5]||{}).x,a);if(sc.ev){P().ev=sc.ev;delete sc.ev}a.at=s.wn;return sc}
/** move a story along once its scene has been seen, answered or ignored */
function step(a){const z=BY[a.id];a.sh=0;a.b++;a.y=season.year;if(a.b>=z.b.length)end(a)}
function ans(sy,i){const a=X_().act.find(x=>x.id===sy.id);if(!a)return;const g=BY[a.id].b[a.b][3];if(!g)a.fl=sy.fl[i]||'a';a.did=1}
/** pick what happens this week. Returns {big:[scenes that come to you], pe: the third button} */
function week(){const p=P(),s=X_();s.wn++;p.ev=null;const out={big:[],pe:null};
  for(const a of s.act.slice())if(a.sh){if(!a.did&&!BY[a.id].b[a.b][3])a.fl='i';a.did=0;step(a)}
  for(const a of s.act.slice())if(stale(a))end(a);
  if(p.ps||p.role==='none')return out;
  grow();const q=forced();if(q)out.big=q;
  const busy=()=>out.big.length||p.q.length;
  let a=s.act.find(a=>due(a)&&(BY[a.id].big?!busy():1));
  const po=season.phase!=='regular';
  if(!a&&!po){const x0=look(),arcOn=s.act.some(a=>BY[a.id].arc),can=z=>{if(s.done[z.id]!=null&&season.year-s.done[z.id]<(z.ch?99:4)||s.act.some(a=>a.id===z.id))return 0;if(z.big&&(busy()||s.wn-s.bigAt<2&&!z.ch))return 0;if(s.act.length>=4&&!z.big&&!z.guest)return 0;if(z.arc){if(arcOn||s.wn-s.arcAt<4)return 0;const C=shuffle(s.cls.map((c,i)=>i));for(const i of C){const c=s.cls[i];clsP(c);if(c.used)continue;if(z.c(look({...c,on:!!clsP(c)})))return z.f_=i,1}return 0}if(z.ch===9&&x0.nem&&x0.nem.ch>0&&s.wn-(s.rvAt||-9)<3)return 0;return!z.c||z.c(x0)};
    const nem=p.sp&&p.sp.nem,G=L.filter(can).map(z=>[z,(z.w||2)*(z.guest?(s.wn-(s.gAt||-9)<3?.15:1):1)*(nem&&z.guest?.1:1)]),must=G.find(x=>x[0].ch&&x[0].ch<9);
    if(must||G.length&&Math.random()<(p.role==='hurt'?.25:.72)){const z=must?must[0]:wpick(G);a={id:z.id,b:0,at:s.wn,y:season.year};if(z.arc){a.f=z.f_;s.cls[a.f].used=1;s.arcAt=s.wn;if(s.cls.every(c=>c.used))s.cls.forEach(c=>c.used=0)}if(z.guest)s.gAt=s.wn;if(z.ch===9)s.rvAt=s.wn;s.act.push(a)}}
  if(a){const sc=offer(a);if(sc){if(BY[a.id].big){s.bigAt=s.wn;out.big.push(sc)}else out.pe=sc}}
  if(p.sp&&p.sp.nem&&p.nem.met&&!out.big.length)out.big.push(vs());return out}
/** the two of you, and what has happened so far */
const vs=()=>{const X=TALK.ctx();return TALK.mk('vs','',X.n,'',X.nt.c1,[['']],X,{big:1,vs:1})};
/** classmates get their chance, a few a year */
function grow(){const s=X_();if(season.phase!=='regular')return;for(const c of s.cls){if(c.t===season.user)continue;const q=clsP(c);if(!q&&Math.random()<(season.week>3?.022:.008))seatQB(c,ri(72,81));else if(q&&Math.random()<.03)CAR.setOvr(q,clamp(q.ovr+pick([2,3,4,-3]),66,95))}}
// ---------- your coach's job, nicknames, the list ----------
const mk1=(id,kick,who,sub,c,st,X,x)=>TALK.mk(id,kick,who,sub,c,st,X,x);
function forced(){const p=P(),s=X_(),r=season.rec[season.user],me=p.me,X=TALK.ctx(),co={...p.coach,age:45},h=s.hot;if(p.q.length&&!(h&&h.end))return null;
  if(s.listDone){s.listDone=0;return[mk1('list','Every one of them',me,`All ${s.list.length} teams that passed on you`,T().c1,[['']],X,{big:1})]}
  if(h&&h.end){s.hot=null;const ok=h.end>0;if(ok){p.trust=clamp(p.trust+12,0,100);s.bigAt=s.wn;return[mk1('hotY','Coach {co}',co,'Head Coach',T().c1,[["I get to keep my job. The owner called me this morning, and then I called my wife, and then I came to find you.",['I told you we had you',[['trust',3]],"You did. I'm never going to forget these four weeks."],['What did your wife say?',[['trust',3],['fans',1]],"She said to buy you dinner. She already picked the place."]]],X)]}
    const old=ln(p.coach);PRO.hire();const Y=TALK.ctx(),nc={...p.coach,age:45};s.bigAt=s.wn;BUZZ.write('fired',{old});return[mk1('hotN',`Coach ${old} is calling`,co,'He was fired this morning',T().c1,[["They let me go today. I've packed up my office, and I found a picture of you from your first day. I'm keeping it.",["I'm sorry, coach. I should have played better",[['trust',0]].slice(1),"Don't carry that around with you. I'd pick you again."],["I'll win one for you",[['fans',3]],"Win ten. I'll be watching every week."]]],X),
     mk1('hotC','Coach {co}',nc,'Head Coach',T().c1,[[PRO.isStart()?"I wasn't the one who picked you, so you're going to have to show me. For now, the job is still yours.":"I wasn't here when they drafted you, so everybody starts at zero with me. I like that, and you should too.",["I'll show you",[['trust',4]],"Good. That's the right answer."],['Coach '+old+' believed in me',[['trust',-3],['fans',3]],"And I'd like to. Give me a reason."]]],Y)]}
  const g=17-season.week;if(!h&&season.phase==='regular'&&(!s.hotY||season.year-s.hotY>=3)&&season.week>=5&&g>=4&&r.l-r.w>=2&&Math.random()<.4){s.hotY=season.year;const need=r.l-r.w>=5?2:3;s.hot={need,n:4,w:0};s.bigAt=s.wn;BUZZ.write('hot',{need});return[mk1('hot','Coach {co}',co,'Head Coach',T().c1,[[`I'm going to tell you something I haven't told the team. If we don't win ${need} of our next 4 games, the owner is letting me go.`,["Then we'll win "+need,[['trust',4]],"I knew you'd say that. Don't tell the others, because they'll play scared."],['What do you need from me?',[['trust',3]],PRO.isStart()?"Just be yourself out there, and take care of the football.":"Push them in practice every day. I need this whole building awake."],['That might be good for me',[['trust',-8],['fans',1]],"Well. At least you're honest."]]],X)]}
  return nickname(X)}
const NK={deep:['Air Mail','Long Distance','The Crane','Moon Ball','Area Code'],run:['Wheels','The Getaway Car','Loose Change','Shoelaces','Catch Me'],calm:['The Librarian','Ice Water','The Dentist','Quiet Time','Cruise Control'],clutch:['Last Bus','Two Minutes','The Night Shift','Overtime','Encore'],td:['Sir Six','Confetti','The Painter','Every Sunday','The Doorbell'],win:['The Habit','Mr. Sunday','Good News','Clockwork','The Landlord'],rain:['Puddles','The Umbrella','Low Tide','Captain Drizzle','Wet Paint'],
 bad:['Oven Mitts','Gift Wrap','The Donation','Mr. Preseason','The Screen Door','Half Price','Lost and Found','Slippery When Wet']};
const WHYN={deep:'because he keeps throwing it into another zip code',run:'because nobody can catch him',calm:"because he never looks worried about anything",clutch:'because he always shows up at the very end',td:'because somebody is always celebrating',win:'because they keep winning',rain:'because the rain makes him better'};
function nickname(X){const p=P(),s=X_(),l=s.last,nk=s.nk;if(!PRO.isStart()||s.wn-s.bigAt<2)return null;const av=(f,n=4)=>l.slice(0,n).reduce((a,r)=>a+f(r),0)/Math.max(1,Math.min(n,l.length)),bg=l.filter(r=>r.big).slice(0,2),pk=k=>pick(NK[k].filter(n=>n!==nk.n&&!(nk.h||[]).includes(n)))||NK[k][0];
  const set=(n,bad,k)=>{nk.h=[n,...(nk.h||[])].slice(0,12);nk.p=nk.bad?nk.p:nk.n;nk.n=n;nk.bad=bad;nk.k=k;nk.at=s.wn;nk.gd=0;s.bigAt=s.wn};
  if(nk.bad&&(nk.gd>=3||nk.shk)){const o=nk.n;nk.n=nk.p||null;nk.bad=0;nk.shk=0;nk.at=s.wn;s.bigAt=s.wn;return[mk1('nkS','Section 312',{name:'Section 312',ic:'mega'},'',T().c1,[[`It's official. Nobody in our section is allowed to call {n} "${o}" anymore. He earned it`,['Thank you, section 312',[['fans',6]],'WE LOVE YOU. We never said it. Nobody can prove it'],["I kind of liked it",[['fans',4],['trust',1]],'You are so weird. Please never leave']]],X,{tw:1,tn:'Section 312'})]}
  if(!nk.bad&&bg.length===2&&bg.every(r=>r.g<.42&&!r.w)&&s.wn-(nk.at||-99)>3){const n=pk('bad');set(n,1,'bad');return[mk1('nkB','Turf Troll',{name:'Turf Troll',ic:'angry'},'',T().c1,[[`Two big games, two disasters. From now on {n} is "${n}" and I don't make the rules`,["Say it to me after the next one",[['fans',3],['rc','nick']],'Okay '+n+'. See you then'],['Say nothing',[['trust',3]],n+' has no comment!!! This is the best day of my life']]],X,{tw:1,tn:'Turf Troll'})]}
  if(l.length>=4&&s.wn-(nk.at==null?-99:nk.at)>(nk.n?30:0)&&av(r=>r.g)>.5){const c=[['deep',av(r=>r.long>=32?1:0)>.7],['run',av(r=>r.ry)>=18],['clutch',av(r=>r.w&&r.m<=7?1:0)>=.5],['calm',av(r=>r.pk)<.3&&av(r=>r.cp)>.64],['td',av(r=>r.td)>=2.4],['win',streak()>=5],['rain',T().abbr==='SEA'&&l.slice(0,6).filter(r=>r.sp==='rain'&&r.w).length>=2]].filter(x=>x[1]&&x[0]!==nk.k);if(!c.length)return null;const k=pick(c)[0],n=pk(k);set(n,0,k);return[mk1('nkG','Coach Dad',{name:'Coach Dad',ic:'mega'},'',T().c1,[[`My kids have started calling {n} "${n}", ${WHYN[k]}. I think it's going to stick`,['I love it',[['fans',6]],"HE LOVES IT. I'm printing shirts"],['Please, anything else',[['fans',4],['trust',1]],`That means it's definitely sticking. Sorry, ${n}`]]],X,{tw:1,tn:'Coach Dad'})]}return null}
// ---------- after the game ----------
/** R is the report. Fills in what the game meant for every story */
function after(R,d){const p=P(),s=X_(),o=season.teams.findIndex(t=>t.abbr===R.oa),st=R.role==='start'&&R.played,me=p.me;
  if(st){const nem=p.nem&&p.nem.t===o,foil=s.cls.find(c=>c.t===o&&clsP(c)),big=nem||R.po||R.sp==='night'||!!(p.ev&&p.ev.f!=null);s.last.unshift({g:R.g,w:R.win?1:0,m:Math.abs(R.us-R.them),td:(d.ptd||0)+(d.rtd||0),pk:d.pint||0,ry:d.ry||0,cp:d.pa?d.pc/d.pa:0,long:R.x?R.x.long:0,sp:R.sp,big:big?1:0});s.last.length=Math.min(s.last.length,8);
    if(s.nk.bad){s.nk.gd=R.g>.55?(s.nk.gd||0)+1:0;if(big&&R.win&&R.g>.5)s.nk.shk=1}
    if(R.win){const x=s.list.find(x=>x.t===o&&!x.x);if(x){x.x=season.year;const left=s.list.filter(x=>!x.x).length;R.cross={city:T(o).city,left,n:s.list.length,q:x.q};if(!left)s.listDone=1}}
    if(foil&&foil.t===o){foil.h=foil.h||[0,0];foil.h[R.win?0:1]++;R.foil=foil.name}
    if(nem){const n=p.nem;n.g=n.g||[];n.g.unshift({y:season.year,w:R.wk,us:R.us,them:R.them,td:d.ptd||0,pk:R.nem?R.nem[1]:0});n.g.length=Math.min(n.g.length,12);if(!R.tie)n[R.win?'w':'l']=(n[R.win?'w':'l']||0)+1;n.heat=(n.heat||0)+2}}
  if(s.hot){const h=s.hot;if(!R.pre){h.n--;if(R.win)h.w++;if(h.w>=h.need)h.end=1;else if(h.w+h.n<h.need)h.end=-1;R.hot=[h.w,h.need,h.n]}}
  for(const a of s.act)if(a.sh&&BY[a.id].b[a.b][3]){const ev=p.ev&&p.ev.id===a.id;a.fl=(ev&&R.goal?R.goal[1]:R.win)?'y':'n'}
  if(p.ev&&R.goal&&R.goal[1])p.fans=clamp(p.fans+(p.fans>65?2:4),0,100);if(p.fans>65)p.fans-=(p.fans-65)*.07}
// ---------- receipts ----------
/** you said it out loud, so somebody saved it */
function rec(k,t){const s=X_();if(s.rc.some(r=>r.k===k&&r.y===season.year&&r.w===season.week))return;s.rc.unshift({k,t,y:season.year,w:P().ps?-1:season.phase==='regular'?season.week+1:18,at:s.wn,d:[0,0]});if(s.rc.length>24)s.rc.length=24}
/** one old quote that just came true, or blew up. ok is 1 or 0 */
function claim(R){const s=X_(),p=P(),r=season.rec[season.user],d=r.w-r.l,A=()=>NEWS.awards('mvp').findIndex(x=>x.p===p.me),n=p.nem||{},st=R.role==='start'&&R.played;
  const V={ring:()=>R.champ||d>=6&&r.w>=8?1:d<=-3||season.phase!=='regular'&&!userAlive()?0:null,star:()=>st?(R.g>.78?1:R.g<.32?0:null):null,ready:()=>st?(R.g>.78?1:R.g<.3?0:null):null,wins:()=>d>=4?1:d<=-3?0:null,job:()=>R.lost?0:null,start:()=>R.won?1:st&&R.g<.3?0:null,mvp:()=>{if(season.week<8)return null;const i=A();return i>=0&&i<2?1:i<0||i>9?0:null},own:()=>R.nem?(R.win?1:0):null,trash:()=>{if(season.week<5)return null;const k=myRank();return k<=2?1:k>=6?0:null},nick:()=>st&&s.last[0]&&s.last[0].big?(R.win?1:0):null,hot:()=>s.hot&&s.hot.end?(s.hot.end>0?1:0):null,stay:()=>null,list:()=>R.cross?1:null,ex:()=>d>=3?1:d<=-3?0:null};
  for(const c of s.rc){if(s.wn-c.at<1||season.year-c.y>1)continue;const v=V[c.k]?V[c.k]():null;if(v==null||c.d[v])continue;c.d[v]=1;c.said=1;return{t:c.t,w:c.w,y:c.y,ok:v,k:c.k}}return null}
/** something you said a while ago that a reporter can bring back */
const old=()=>X_().rc.find(c=>!c.asked&&X_().wn-c.at>=3&&X_().wn-c.at<30);
// ---------- what the week page says under the date ----------
function line(){const p=P(),s=X_(),sp=p.sp||{},o=PRO.opp(),i=season.teams.indexOf(o),h=s.hot,n=p.nem;if(p.ps||!o)return'';if(h&&!h.end)return`Coach needs ${h.need-h.w} more win${h.need-h.w>1?'s':''} in ${h.n} game${h.n>1?'s':''} to keep his job`;if(p.ev&&p.ev.l)return p.ev.l;if(sp.nem)return n.met?`Your rival. You're ${n.w||0}-${n.l||0} against him`:`Your rival, ${n.name}`;if(season.phase!=='regular')return'Win or go home';
  const c=s.cls.find(c=>c.t===i&&clsP(c));if(c)return`${c.name} from your draft class`;const x=s.list.find(x=>x.t===i&&!x.x);if(x)return x.q?`They took ${x.q} instead of you`:'They passed on you in the draft';if(sp.k==='home')return'Closest game to home';return''}
const nick=()=>X_().nk.n||'';
/** old saves, and careers that started before all this */
function loaded(){const p=P();if(p.sx||!p.cb||!p.cb.qbs||!p.order||!p.me.pick)return;if(!p.dord){p.dord=shuffle(season.teams.map((t,i)=>i).filter(i=>i!==season.user));const sl=(p.me.pick-1)%32;p.dord.splice(p.me.rd%2?sl:31-sl,0,season.user)}const q=p.cb.qbs.filter(x=>x.me||x.pick);p.sx=fresh();const y=season.year;init(q,p.dord);p.y0=y-(p.yr||1)+1;const n=p.nem;if(n){n.ch=n.met>1?1:0;n.heat=n.met||0;n.w=n.w||0;n.l=n.l||0}}
return{init,week,ans,after,rec,claim,old,line,nick,classRows,myRank,clsP,loaded,look,X:X_,L,BY,scene,streak,ORD}})();
