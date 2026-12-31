// A player career: you are one man. This file is the rules; screens are in playerui.js, the newsroom in news.js.
// Everything lives in season.pro and saves on its own key, so it never touches a coach career.
const PRO=(()=>{
const P=()=>season.pro,T=()=>season.teams[season.user],K=CAR,ln=p=>p.name.split(' ').slice(1).join(' ')||p.name;
// ---------- numbers to tune ----------
const ROUND=[[1,.2],[2,.17],[3,.17],[4,.15],[5,.12],[6,.1],[7,.09]];
const TRUST={agree:2,push:-2,win:3,loss:-2,grade:13,drill:5}; // coach's trust, 0 to 100
const TW=.16;          // how much trust counts next to overall on the depth chart
const LEAD=3;          // how far behind you have to fall before you lose the job
const GROW={drill:.36,drillK:.95,game:.36}; // rating points a week
const GEARLV=[0,70,80,90];
const SKILLS=['arm','acc','poc','spd'],SK={arm:'Arm',acc:'Accuracy',poc:'Poise',spd:'Speed'};
const BUILDS={QB:[['Cannon','arm',{arm:12,acc:-5,poc:0,spd:-4}],['Surgeon','acc',{arm:-6,acc:7,poc:3,spd:-6}],['Scrambler','spd',{arm:0,acc:-4,poc:-3,spd:13}]]};
// where you are from, and the team closest to home
const NEAR={SEA:'Seattle,Tacoma,Bellevue,Spokane,Yakima,Everett,Olympia,Redmond,Kirkland,Renton,Kent,Bellingham,Vancouver,Portland,Eugene,Salem,Sammamish,Issaquah,Anchorage',SF:'San Francisco,Oakland,San Jose,Sacramento,Fresno,Berkeley,Stockton,Palo Alto,Honolulu',LAR:'Los Angeles,Compton,Long Beach,Inglewood,Pasadena,Santa Monica,Bakersfield',LAS:'San Diego,Anaheim,Irvine,Riverside,Chula Vista',LV:'Las Vegas,Reno,Henderson',ARI:'Phoenix,Mesa,Tucson,Scottsdale,Tempe,Albuquerque',DEN:'Denver,Boulder,Pueblo,Aurora,Colorado Springs,Boise,Provo,Salt Lake City,Cheyenne,Billings',DAL:'Dallas,Fort Worth,Plano,Frisco,El Paso,Tyler,Lubbock,Oklahoma City',KC:'Kansas City,Wichita,Tulsa,Omaha,Topeka,St. Louis,Des Moines',HOU:'Houston,Austin,San Antonio,Beaumont,Galveston,Katy',NO:'New Orleans,Houma,Shreveport,Jackson,Baton Rouge,Lafayette',TEN:'Nashville,Memphis,Knoxville,Chattanooga',CIN:'Cincinnati,Louisville,Lexington,Dayton',CLE:'Cleveland,Akron,Columbus,Canton',DET:'Detroit,Flint,Toledo,Ann Arbor,Grand Rapids',CHI:'Chicago,Gary,Naperville,Rockford,Peoria',GB:'Green Bay,Racine,Milwaukee,Madison',MIN:'Minneapolis,St. Paul,Duluth,Fargo,Rochester',BUF:'Buffalo,Erie,Syracuse',PHI:'Philadelphia,Scranton,Camden,Allentown,Trenton',PIT:'Pittsburgh,Johnstown,Morgantown',NYG:'Newark,Jersey City,Paterson,Hoboken',NYB:'New York,Brooklyn,Queens,Bronx,Harlem,Yonkers',NE:'Boston,Brockton,Worcester,Providence,Hartford,Manchester',BAL:'Baltimore,Annapolis,Towson',WAS:'Washington,Norfolk,Richmond,Arlington,Virginia Beach',CAR:'Charlotte,Durham,Raleigh,Florence,Greensboro,Greenville',ATL:'Atlanta,Macon,Mobile,Birmingham,Savannah,Montgomery',MIA:'Miami,Pahokee,Fort Lauderdale,Hialeah,Belle Glade',TB:'Tampa,Ocala,Orlando,St. Petersburg,Sarasota',JAX:'Jacksonville,Valdosta,Gainesville,Tallahassee',IND:'Indianapolis,Fort Wayne,Evansville,South Bend'};
const HOMES=Object.entries(NEAR).flatMap(([k,v])=>v.split(',').map(c=>[c,k])),homeOf=n=>HOMES.find(h=>h[0].toLowerCase()===String(n||'').trim().toLowerCase());
const COLS=['Cascade State','Blue Ridge','Gulf Coast State','Lakeland Tech','Sierra State','Prairie A&M','Bay City','Great Plains','Iron Valley','Harbor State','Red River State','Summit','Palmetto Tech','Copper Canyon','Three Rivers','Copper Hills'];
// quarterbacks in your room get their own numbers so a reload never mixes them up
const newQB=(o,x)=>{const q=K.gen('QB',o,x),p=season.pro;if(p)q.id=1e6+(p.qid=(p.qid||0)+1);return q};
// ---------- who is ahead of you ----------
const score=p=>p===P().me?p.ovr+(P().trust-50)*TW:p.ovr;
const chart=()=>[P().me,...P().room].filter(p=>!p.inj).sort((a,b)=>score(b)-score(a)||(a===P().me?-1:1));
/** 0 is the starter. A starter keeps his job until somebody is clearly better */
function sortRoom(){const c=chart(),me=P().me;let L=c;if(P().first1&&!me.inj&&c[0]!==me&&score(c[0])-score(me)<LEAD&&P().trust>12)L=[me,...c.filter(p=>p!==me)];
  P().order=[...L,...[me,...P().room].filter(p=>p.inj)].map(p=>p===me?0:p.id);const st=L[0]===me;P().up=st&&!P().first1&&P().yr?1:0;P().down=!st&&P().first1&&!me.inj?1:0;P().first1=st?1:0;P().rank=me.inj?9:L.indexOf(me);seat();return st}
const room=()=>P().order.map(id=>id===0?P().me:P().room.find(p=>p.id===id)).filter(Boolean);
const starter=()=>room().find(p=>!p.inj)||P().me;
const isStart=()=>P().rank===0;
/** the next man up the list, and what it takes to pass him */
function goal(){const me=P().me,r=room(),i=r.indexOf(me);if(me.inj)return{k:'hurt',n:me.inj};if(i<=0){const o=me.ovr;return o>=me.pot?{k:'top'}:{k:'next',to:GEARLV.find(g=>g>o)||99}}const h=r[i-1],gap=score(h)-score(me);return{k:'pass',p:h,ovr:Math.max(1,Math.ceil(gap)),trust:Math.max(1,Math.ceil(gap/TW))}}
function seat(){const t=T();t.roster.QB=starter();calc(t)}
function calc(t){calcRatings(t);const q=t.roster.QB;if(q===P().me)t.off=Math.round(t.off+Math.max(0,q.ovr-74)*.16)}
// ---------- starting out ----------
function setR(p,o){K.setOvr(p,o)}
// a new season is written only once it is marked as a player career, so it can never land on the coach's save
const fresh=(i,teams,y)=>{save.off=1;try{newSeason(i,teams,3,y)}finally{save.off=0}};
function gem(){return Math.random()<.15}
function make({first,last,home,near,build,fc,num}){if(typeof home==='number'){near=HOMES[home%HOMES.length][1];home=HOMES[home%HOMES.length][0]}else{const h=homeOf(home);near=h?h[1]:near||''}
  season=null;const i=31,teams=K.TEAMS.map((b,j)=>K.aiTeam(b,j===i?74:clamp(Math.round(gauss(79,4.5)),70,89)));fresh(i,teams,2026);
  const B=BUILDS.QB[build],me={id:0,name:(first+' '+last).trim(),first,last,pos:'QB',num,age:22,r:{},s:{},tot:{},fc,skin:fc%5,home,col:pick(COLS),build:B[0],grow:B[1],rk:2026,xp:{},gear:{},look:{}};
  // college tape: enough to throw at the combine. The real numbers come on draft day
  for(const k of SKILLS)me.r[k]=74+B[2][k];me.ovr=ovrFrom('QB',me.r);me.spd=me.r.spd;
  season.pro={v:1,pos:'QB',me,room:[],trust:40,yr:0,beat:'combine',stock:0,near,v2:1,feed:[],qlen:3,fans:10,dyn:3,pages:[],log:[],hist:[],talk:{},nseen:0,sit:0};
  for(const t of teams)for(const k in t.roster){const p=t.roster[k];if(p.age<=22)p.rk=2026}save()}
/** the combine is over: the clock and the throws move you up or down the board, and everybody has an opinion */
function combined(times,thr){const p=P(),me=p.me,forty=Math.min(...times),pts=thr.reduce((a,b)=>a+b,0),slow=forty-bestForty(me.r.spd);
  const ov=(wpick(ROUND)-1)*32+ri(1,32),st=clamp((4.86-forty)/.35,-1,1)*.42+(pts/6-.5)*1.0,board=clamp(Math.round(ov-st*(7+ov*.17)),1,222);
  const base=[2,6,15,30,48,71,99,127,152,180,207].map(x=>clamp(x+ri(-5,5),1,224)),qs=base.map((b,i)=>{const f=+(4.72+Math.random()*.36+(Math.random()<.2?-.16:0)).toFixed(2),t=clamp(Math.round(4.6-i*.18+gauss(0,1)),0,6);return{name:K.name(),fc:ri(0,19),age:22,col:pick(COLS),forty:f,pts:t,board:b}});
  const mine={me:1,name:me.name,fc:me.fc,age:22,col:me.col,forty,pts,board};const used=new Set([board]);for(const q of qs){while(used.has(q.board))q.board++;used.add(q.board)}
  const L=[...qs,mine],sc=q=>(5.1-q.forty)*4+q.pts*.55;L.sort((a,b)=>sc(b)-sc(a)).forEach((q,i)=>q.rk=i+1);
  p.cb={forty,times,thr,pts,st,board,slow,qbs:L.sort((a,b)=>a.board-b.board)};p.beat='board';p.say=BUZZ.write('combine',{forty,thr,board,rank:mine.rk,of:L.length,best:Math.min(...L.map(q=>q.forty))}).length;save()}
/** where you go is close to where the board had you */
function draftDay(){const p=P(),me=p.me;if(!p.cb)combined([bestForty(me.r.spd)+.06,bestForty(me.r.spd)+.1],[1,1,1]);const cb=p.cb;const ov=clamp(Math.round(cb.board+gauss(0,3+cb.board*.05)),1,224),B=BUILDS.QB.find(b=>b[0]===me.build)[2];const rd=Math.ceil(ov/32);
  const o=clamp(Math.round(78.5-Math.sqrt(ov)*.98+gauss(0,.8)),62,79);for(const k of SKILLS)me.r[k]=clamp((k==='spd'?73-clamp(cb.slow*16,-1,5):k==='acc'?o+(cb.pts-3)*.5:o)+B[k]+ri(-2,2),48,97);me.r.spd=clamp(me.r.spd,60,92);for(const k of SKILLS)me.r[k]=Math.round(me.r[k]);setR(me,o);
  const g=rd>=4&&gem();me.pot=g?ri(93,99):clamp(Math.round(97-rd*1.7+gauss(0,3)),84,99);me.gem=g?1:0;me.pick=ov;me.rd=rd;me.yrs=rd===1?4:3;me.spd=me.r.spd;p.trust=clamp(66-rd*8+ri(-3,3),12,62);p.fans=clamp(46-rd*6,6,42);
  // the men already in the room
  const mk=(ovr,age,lbl)=>{const q=newQB(clamp(ovr,58,90),{age,yrs:2});q.lbl=lbl;return q};p.room=rd===1?[mk(o-ri(4,8),34,'mentor')]:rd<=3?[mk(ri(73,76),33,'mentor'),mk(o-ri(3,6),25)]:[mk(ri(74,77),ri(29,33),rd%2?'rival':'mentor'),mk(o+ri(1,3),26,'rival')];
  T().roster.QB.star=0;p.coach=p.coach||newCoach();nemesis();p.first1=0;sortRoom();p.up=p.down=0;p.beat='drafted';log('save','Drafted, pick '+ov);news('draft',`${T().city} drafts ${me.name}, pick ${ov}`);const sl=(ov-1)%32,s0=rd%2?sl:31-sl,own=n=>{const r=Math.ceil(n/32),k=(n-1)%32;return(r%2?k:31-k)===s0};const all=cb.qbs.filter(q=>!q.me),taken=new Set([ov]);for(const q of all){let n=clamp(q.board+ri(-3,3),1,224);while(taken.has(n)||own(n))n=n<224?n+1:1;taken.add(n);q.pick=n}cb.qbs.find(q=>q.me).pick=ov;const bf=all.filter(q=>q.pick<ov),h=starter();p.say=BUZZ.write('drafted',{board:cb.board,good:cb.pts>=5,qbs:bf.length,faster:bf.filter(q=>q.forty<cb.forty).length,st:h===me?p.room[0]:h}).length;save()}
/** every pick up to yours. The order runs one way, then back the other */
function draftList(){const p=P(),me=p.me,s=(me.pick-1)%32,slot=me.rd%2?s:31-s,ids=shuffle(season.teams.map((t,i)=>i).filter(i=>i!==season.user));ids.splice(slot,0,season.user);const Q={};for(const q of p.cb.qbs)Q[q.pick]=q;const L=[];for(let n=1;n<=me.pick;n++){const r=Math.ceil(n/32),k=(n-1)%32,t=season.teams[ids[r%2?k:31-k]],q=Q[n];L.push({n,r,t,q,pos:q?'QB':pick(['WR','CB','OT','DE','LB','S','DT','RB','TE','G','WR','CB','DE','OT']),name:q?q.name:K.name(),col:q?q.col:pick(COLS)})}return L}
function newCoach(){let L=[];try{L=JSON.parse(localStorage.getItem('gridiron_legacy')||'[]')}catch(e){}const o=L[L.length-1];return o&&Math.random()<.7?{name:o.name,fc:o.fc,old:1}:{name:K.name(),fc:ri(0,19)}}
function nemesis(){const u=T(),rv=season.teams.map((t,i)=>i).filter(i=>i!==season.user&&season.teams[i].conf===u.conf&&season.teams[i].div===u.div),i=pick(rv),t=season.teams[i],q=t.roster.CB1;if(q.ovr<84){K.setOvr(q,ri(84,90));q.star=1;q.age=Math.min(q.age,26)}P().nem={why:grudge(q),seen:0,t:i,name:q.name,fc:q.fc,num:q.num,id:q.id,td:0,pk:0,met:0}}
/** nobody hates you for nothing */
function grudge(q){const me=P().me,c=pick([0,1,2]);if(c===0)return`${T().city} could have had him and said no. Then they took you.`;if(c===1){q.home=me.home;return`He is from ${me.home} too. He says there is only room for one star from there.`}return'He beat you in college and told everyone you were scared of him.'}
const nemP=()=>{const n=P().nem;if(!n)return null;for(let i=0;i<32;i++)for(const k of['CB1','CB2']){const q=season.teams[i].roster[k];if(q&&q.id===n.id&&q.name===n.name){n.t=i;return q}}return null};
const cn=t=>(t.city+' '+t.name).trim();
const log=(i,t)=>{P().log.push({y:season.year,i,t});if(P().log.length>60)P().log.shift()};
const news=(k,t,o)=>{const L=season.nw||(season.nw=[]);L.push(Object.assign({w:season.week,y:season.year,k,t},o||{}));if(L.length>40)L.shift()};
const page=(h,sub,big)=>{P().pages.push({y:season.year,w:season.phase==='regular'?season.week:0,h,sub,big:big?1:0,a:T().abbr,c:T().c1,age:P().me.age,o:P().me.ovr});if(P().pages.length>60)P().pages.splice(P().pages.findIndex(x=>!x.big),1)};
// ---------- the week ----------
function begin(){const p=P();p.yr=p.yr||1;p.arr='drafted';camp()}
/** two preseason games against the man you are fighting for the job: half each, then the coach picks */
function camp(){const p=P(),ids=shuffle(season.teams.map((t,i)=>i).filter(i=>i!==season.user)).slice(0,2);p.ps={i:0,o:ids,d:{},hd:{},won:0,w:0};week()}
/** the coach reads out the depth chart. Preseason numbers are wiped */
function cutDay(){const p=P();sortRoom();p.up=p.down=0;log(isStart()?'crown':'clock',isStart()?`Won the job in preseason`:`Number ${p.rank+1} after preseason`);if(isStart()&&p.yr===1)page(`${ln(p.me)} wins the job`,line(p.ps.d),1);news('depth',isStart()?`${p.me.name} wins the ${T().city} job`:`${starter().name} will start for ${T().city}`);const Q=TALK.ARR.cut();if(isStart())BUZZ.write('won');for(const t of season.teams)for(const k in t.roster)t.roster[k].s={};p.me.s={};for(const q of p.room)q.s={};p.ps=null;p.psd=season.year;p.lastRep=null;week();p.q=Q.concat(p.q||[]);p.beat='talk';save()}
/** a week is three buttons and a game: your coach, your training, and whoever wants you */
function week(){const p=P();if(p.ps&&p.ps.i>=2)return cutDay();p.rep=null;p.beat='week';p.q=[];p.done={};p.tr=null;const R=p.lastRep;
  if(!p.arr&&season.phase==='regular'&&season.week===8&&p.dl!==season.year){p.dl=season.year;if(deadline())return}
  p.sp=spark();p.role=role();if(!p.r0)p.r0=Object.assign({},p.me.r);if(p.role==='none')return save();
  // whatever just happened to you gets talked about before anything else
  if(p.arr){p.q=TALK.ARR[p.arr]().filter(Boolean);p.arr=null}else if(R&&!R.told){R.told=1;const e=R.won?'won':R.lost?'lost':R.fill?'fill':R.ret?'back':'';if(e)p.q=TALK.ARR[e]();if(e==='won'||e==='lost'||e==='fill')BUZZ.write(e)}
  p.co=TALK.coachWeek();p.pe=TALK.person();if(p.q.length)p.beat='talk';save()}
/** the scene in front of you: one that came to you, or the button you tapped */
const scene=()=>{const p=P();return p.beat==='talk'?p.q[0]:p.open==='co'?p.co:p.open==='pe'?p.pe:null};
function say(i){const p=P(),s=scene(),a=s.st[s.i].a[i],b=SKILLS.map(k=>p.me.r[k]);run(a[1]);if(s.sms)(s.log||(s.log=[])).push([0,s.st[s.i].say],[1,a[0]],...(a[2]?[[0,a[2]]]:[]));s.r={t:a[0],re:a[2],fx:fx(a[1])};save()}
function more(){const p=P(),s=scene();s.r=null;if(++s.i<s.st.length)return save();if(p.beat==='talk'){p.q.shift();if(!p.q.length){p.beat=p.then||'week';p.then=null}}else{if(p.open==='co')p.film=null;p.done[p.open]=1;p.open=null}save()}
/** one session, one skill. Young men gain a full point; older men and men at their ceiling need more than one */
const stepOf=()=>{const me=P().me;return me.ovr>=me.pot?.25:me.age<=27?1:me.age<=31?.5:.34};
function train(k){const p=P(),me=p.me,a=me.r[k],x=me.xp[k]||0,o=me.ovr;xpAdd(k,stepOf());p.done.tr=1;p.tr={k,a,b:me.r[k],x,y:me.xp[k]||0,o,o2:me.ovr};sortRoom();
  // win the job on the practice field and you start this very week
  if(p.role==='sit'&&isStart()){p.role='start';p.up=0;log('up','Won the starting job');page(`${ln(me)} takes over`,`The job is his in ${T().city}`,1);news('depth',`${me.name} named ${T().city} starter`);BUZZ.write('won');p.q=TALK.ARR.won();p.beat='talk';p.co=TALK.coachWeek();p.done.co=0}save()}
/** a good game earns you a point wherever you want it */
function ball(k){const p=P(),me=p.me,a=me.r[k];xpAdd(k,Math.max(.5,stepOf()));p.rep.ball=0;p.rep.got=[k,a,me.r[k]];sortRoom();save()}
const match=()=>{const s=P().ps;if(!s)return nextMatch();const o=s.o[Math.min(s.o.length-1,s.i)],h=s.i%2===0;return{h:h?season.user:o,a:h?o:season.user,label:'Preseason '+(s.i+1),pre:1}};
/** how this week goes for you: start or watch. In preseason everybody gets a turn */
function role(){const p=P(),m=match();if(!m)return'none';if(p.me.inj)return'hurt';if(p.ps)return'pre';return isStart()?'start':'sit'}
/** on the bench nothing is yours until you pass the man ahead of you or he goes down. Roll the weeks by until something changes */
function skip(){const p=P();for(let i=0;i<20;i++){if(p.beat!=='week'||p.role!=='sit'||!match())break;train(SKILLS.slice(0,3).sort((a,b)=>p.me.r[a]-p.me.r[b])[0]);if(p.role!=='sit')break;sim();p.lastRep=Object.assign({},p.rep,{tape:null});week()}save()}
const opp=()=>{const m=match();return m?season.teams[m.h===season.user?m.a:m.h]:null},atHome=()=>{const m=match();return!!m&&m.h===season.user};
// the setting: rain, lights, a rival, home
function spark(){const p=P(),me=p.me,m=match(),o=opp(),used=p.used||(p.used={}),h=atHome();if(!m)return null;const oi=season.teams.indexOf(o),nq=nemP(),sea=T().abbr==='SEA';
  if(m.playoff)return{k:'po',tod:season.po.round===3?'night':null};if(p.ps)return{k:'ps',tod:pick(['gold','night'])};
  if(nq&&p.nem.t===oi)return{k:'nem',nem:1,tod:pick(['night','gold',h&&sea?'rain':'day'])};if(p.near===o.abbr&&used.home!==season.year){used.home=season.year;return{k:'home'}}
  const k=wpick([['rain',h&&sea?3:.7],['night',1.5],['gold',1.5],['day',2.5]]);return{k,tod:k,fansx:k==='night'?2:1}}
const xpAdd=(k,n)=>{const me=P().me;if((me.xp[k]=(me.xp[k]||0)+n)>=1){const cap=k==='spd'?92:99;while(me.xp[k]>=1){me.xp[k]--;if(me.r[k]<cap)me.r[k]++}const b=me.ovr;me.ovr=ovrFrom('QB',me.r);me.spd=me.r.spd;if(me.ovr!==b)news0(b,me.ovr)}};
const news0=(a,b)=>{for(const g of GEARLV)if(a<g&&b>=g&&g){P().unl=g;log('up',`Rated ${g}`)}};
function run(ops){const p=P();for(const o of ops||[]){if(o[0]==='trust')p.trust=clamp(p.trust+o[1],0,100);else if(o[0]==='fans')p.fans=clamp(p.fans+o[1],0,100);else if(o[0]==='beef')p.beef=clamp((p.beef||0)+o[1],0,7);else if(o[0]==='pt')xpAdd(o[1],Math.max(.5,stepOf()));else if(o[0]==='vow')p.vow={k:o[1],t:TALK.VOW[o[1]]}}save()}
// ---------- game day ----------
const J2=(a,b,x)=>a+(b-a)*x;
function diff(){const p=P(),off={rookie:-.35,pro:-.1,allpro:.1,legend:.3}[DIFF]||0,x=clamp(p.dyn/10+off,0,1.15);return{n:'',boost:Math.round(J2(-3,7,x))-(p.ps?3:0),intM:J2(.7,1.7,x),covM:J2(1.15,.74,x),rush:J2(1.25,.78,x),sim:J2(-3,8,x)}}
function gameTeams(){const u=T(),o=opp(),p=P(),h=p.sp&&p.sp.nem?(p.beef||0):0;let O=o;if(h||p.sp&&p.sp.nem){O=Object.assign({},o,{roster:Object.assign({},o.roster)});for(const k of['CB1','CB2','S1','DE1']){const q=o.roster[k],n=h+(p.sp.nem&&q.id===p.nem.id?4:0);if(!n)continue;const r={};for(const z in q.r)r[z]=clamp(q.r[z]+(z==='spd'?Math.min(2,n):n),20,99);O.roster[k]=Object.assign({},q,{r,s:q.s||(q.s={}),ovr:clamp(q.ovr+n,20,99)})}calcRatings(O)}return[u,O]}
const nz=v=>({s:{pc:0,pa:0,py:0,ptd:0,pint:0,psk:0,ry:0,ra:0,rtd:0,...v}});
/** the game up to the moment you come in, played by the man ahead of you */
function simTo(tm,q1,ck){const s=[0,0];let poss=ri(0,1),open=poss,yard=kickStart();const g={q:1,clock:900};for(let i=0;i<80;i++){if(g.q>q1||g.q===q1&&g.clock<=ck&&poss===0)break;const c={yard,q:g.q,clock:g.clock,qLen:900,sO:s[poss],sD:s[1-poss]},r=simDrive(tm[poss],tm[1-poss],c,null);g.q=c.q;g.clock=c.clock;s[poss]+=r.ptsO;s[1-poss]+=r.ptsD;if(r.ev==='half'){poss=1-open;yard=kickStart();g.q=3;g.clock=900;continue}if(r.ev==='end')return null;if(!r.again)poss=1-poss;yard=r.next}return{q:g.q,clock:Math.max(90,g.clock),su:s[0],so:s[1],yard}}
/** second half of a preseason game: the starter is done and it is your turn */
const lateIn=full=>{const h=starter(),me=P().me,q=h===me?P().room[0]:h,t=T(),o0=t.roster.QB;if(q)t.roster.QB=q;const b=Object.assign({},q?q.s=q.s||{}:{}),[u,O]=gameTeams();let st=null;for(let i=0;i<8&&!st;i++){if(q)q.s=Object.assign({},b);st=simTo([u,O],3,860)}t.roster.QB=o0;P().bt=q?dl(q.s,b):{};if(!full)for(const k in P().bt)P().bt[k]=Math.round(P().bt[k]*.5);return st||{q:3,clock:800,su:7,so:10,yard:28}};
/** he gets the other half of the second game */
const hisHalf=()=>{const st=lateIn();return st};
function play(){snapB();const p=P(),me=p.me,m=match(),t=T(),old=t.roster.QB,sp=p.sp||{};let st=null;let lim=0;if(p.role==='pre'){st=lateIn();if(p.ps.i===1){st=null;lim=2}}
  t.roster.QB=me;calc(t);const[u,O]=gameTeams();p.pre=Object.assign({},me.s);p.preN=nemP()?Object.assign({},(nemP().s=nemP().s||{})):null;
  startMatch({pro:'QB',diff:diff(),userT:Object.assign({},u),oppT:O,userHome:m.h===season.user,playoff:!!m.playoff,lim,label:m.label,qlen:p.qlen,custom:()=>[],save(){},noObj:1,m:null,st,tod:sp.tod||null,aura:clamp((me.ovr-62)/30,.04,1),onEnd:r=>{t.roster.QB=old;const res=m.h===season.user?{hs:r.su,as:r.so}:{hs:r.so,as:r.su};after(res,m,r);show('hub');renderHub()}})}
function sim(){snapB();const p=P(),me=p.me,m=match(),t=T(),old=t.roster.QB,on=p.role==='start'||p.role==='pre',in_=p.role==='pre'?lateIn(1):null;if(on)t.roster.QB=me;calc(t);p.pre=Object.assign({},me.s);p.preN=nemP()?Object.assign({},(nemP().s=nemP().s||{})):null;const[u,O]=gameTeams(),h=m.h===season.user,open=ri(0,1),r=in_?simFrom(h?[u,O]:[O,u],{s:h?[in_.su,in_.so]:[in_.so,in_.su],q:in_.q,clock:in_.clock,qLen:900,poss:h?0:1,yard:in_.yard,open,ot:null},false):simFrom(h?[u,O]:[O,u],{s:[0,0],q:1,clock:900,qLen:900,poss:open,yard:kickStart(),open,ot:null},!!m.playoff);t.roster.QB=old;after(r,m,{sim:1})}
// ---------- the box score: every man's numbers before and after ----------
let SB=null;const both=()=>[[T(),P().room.concat(P().me)],[opp(),[]]];
const snapB=()=>{SB=new Map();for(const[t,x]of both())for(const q of new Set([...Object.values(t.roster),...x])){if(!q)continue;if(!q.s)q.s={};SB.set(q,Object.assign({},q.s))}};
const pline=(q,d)=>q.pos==='QB'?`${d.pc||0}/${d.pa||0}, ${d.py||0} yds, ${d.ptd||0} TD, ${d.pint||0} INT`:'';
function menOf(L,D){const o=[],g=(k,q,s)=>o.push([k,q.name,s,q===P().me?1:0]),by=f=>L.map(q=>[q,D(q)]).filter(x=>f(x[1])>0).sort((a,b)=>f(b[1])-f(a[1])),pl=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
  for(const[q,d]of by(d=>d.pa||0).slice(0,2))g('QB',q,pline({pos:'QB'},d));for(const[q,d]of by(d=>d.ra||0).filter(x=>x[0].pos!=='QB'||(x[1].ry||0)>=15).slice(0,2))g(q.pos==='QB'?'QB':'RB',q,`${pl(d.ra,'run')}, ${d.ry||0} yds${d.rtd?`, ${d.rtd} TD`:''}`);
  for(const[q,d]of by(d=>(d.rec||0)*10+(d.cy||0)).filter(x=>x[1].rec).slice(0,3))g(q.pos==='TE'?'TE':q.pos==='RB'?'RB':'WR',q,`${pl(d.rec,'catch').replace('catchs','catches')}, ${d.cy||0} yds${d.ctd?`, ${d.ctd} TD`:''}`);
  for(const[q,d]of by(d=>(d.dint||0)*5+(d.sck||0)*3+(d.tkl||0)*.4).slice(0,3))g(q.pos,q,[d.dint?pl(d.dint,'pick'):'',d.sck?pl(d.sck,'sack'):'',d.tkl?pl(d.tkl,'tackle'):''].filter(Boolean).join(', '));return o}
const totOf=(L,D)=>{const t={py:0,ry:0,pint:0,psk:0};for(const q of L){const d=D(q);for(const k in t)t[k]+=d[k]||0}return[t.py+t.ry,t.py,t.ry,t.pint,t.psk]};
function boxOf(){if(!SB)return null;const[a,b]=both(),D=q=>dl(q.s||{},SB.get(q)||{}),U=[...new Set([...Object.values(a[0].roster),...a[1]])].filter(Boolean),O=Object.values(b[0].roster).filter(Boolean),B={u:menOf(U,D),o:menOf(O,D),tu:totOf(U,D),to:totOf(O,D)};SB=null;return B}
const seasonBox=()=>menOf([...new Set([...Object.values(T().roster),...P().room,P().me])].filter(Boolean),q=>q.s||{});
const dl=(a,b)=>{const d={};for(const k in a)d[k]=(a[k]||0)-((b||{})[k]||0);return d};
/** how well you played, 0 to 1, whatever the number of throws */
const grade=d=>{const n=(d.pa||0)+(d.psk||0);if(!n)return .5;const y=((d.py||0)+20*(d.ptd||0)-45*(d.pint||0)-6*(d.psk||0)+(d.ry||0)*.8+20*(d.rtd||0))/n;return clamp((y-1)/11.5,0,1)};
const line=d=>{const L=[];if(d.pa)L.push(`${d.pc||0} of ${d.pa}, ${d.py||0} yards`);const t=(d.ptd||0)+(d.rtd||0);if(t)L.push(t+' TD');if(d.pint)L.push(d.pint+(d.pint>1?' picks':' pick'));return L.join(', ')};
function after(res,m,x){const p=P(),me=p.me,u=season.user,home=m.h===u,us=home?res.hs:res.as,them=home?res.as:res.hs,o=season.teams[home?m.a:m.h],win=us>them,tie=us===them,d=dl(me.s,p.pre),played=(d.pa||0)+(d.ra||0)+(d.psk||0)>0,g=grade(d),was=p.rank,wk=season.week,po=!!m.playoff,td=(d.ptd||0)+(d.rtd||0),R={us,them,win,tie,opp:o.city,oa:o.abbr,oc:o.c1,wk,po,played,line:line(d),d,g,role:p.role,sp:p.sp&&p.sp.k,home,sim:x.sim?1:0,tape:x.tape||null,box:boxOf(),r0:p.r0||Object.assign({},me.r)};
  if(m.pre){const s=p.ps;R.pre=1;R.line=line(d);for(const k in d)s.d[k]=(s.d[k]||0)+d[k];s.i++;if(played){const o0=me.ovr,b=Object.assign({},me.r),k=p.focus||'acc';const hg=grade(p.bt||{}),w=g>=hg;R.beat=w;s.w=w?1:0;s.won+=w?1:0;R.his=[(p.room.find(q=>starter()===me||q===starter())||p.room[0]||me).name,line(p.bt||{}),hg];p.trust=clamp(p.trust+(w?12:-5)+(g-.45)*16,0,100);R.goal=p.goal?[p.goal.t,w?1:0]:null;R.ball=g>.6||w&&g>.35?1:0;p.fans=clamp(p.fans+(g-.4)*12,0,100)}
    const wr=p.rank;sortRoom();p.up=p.down=0;R.rank=[wr,p.rank];R.climb=p.rank<wr?1:0;R.h=head(R);p.hs=[R.h,...(p.hs||[])].slice(0,4);p.rep=R;p.beat='report';p.sp0=p.sp;delete p.pre;delete p.preN;R.say=BUZZ.write('game',R).length;save();return R}
  if(played){for(const k in d)if(d[k])me.tot[k]=(me.tot[k]||0)+d[k];me.gp=(me.gp||0)+1;if(p.role==='start'){me.gs=(me.gs||0)+1;me.sgs=(me.sgs||0)+1;if(win)me.wins=(me.wins||0)+1}
    const b=Object.assign({},me.r),o0=me.ovr,vw=p.vow;if(p.goal){const ok=TALK.did(p.goal.k,d,R)?1:0;R.goal=[p.goal.t,ok];p.trust=clamp(p.trust+(ok?5:-4),0,100)}if(vw){const ok=TALK.did(vw.k,d,R)?1:0;R.vow=[vw.t,ok];p.vowR={k:vw.k,t:vw.t,ok};p.vow=null;p.fans=clamp(p.fans+(ok?5:-5),0,100)}R.ball=g>.6||R.goal&&R.goal[1]&&win?1:0;
    p.trust=clamp(p.trust+(g-.5)*TRUST.grade+(p.role==='start'?(win?TRUST.win:tie?0:TRUST.loss):win?2:0),0,100);p.fans=clamp(p.fans+(g-.42)*9*(p.sp&&p.sp.fansx||1)+(win?1.5:-1.5),0,100);p.dyn=clamp(p.dyn+(p.role==='start'?(win?(us-them>=14?.8:.5):-.6):(g-.5)*.5),0,10);
    if(td&&!me.td1){me.td1=1;R.first=1;log('game',`First touchdown, against ${o.city}`);page('First of many',`First touchdown, ${o.city}`,1)}
    if(p.role==='start'&&!me.st1){me.st1=1;log('start',`First start, against ${o.city}`)}
    const big=g>.82&&(d.pa||0)>=8||td>=4;R.big=big?1:0;if(big)page((R.h0=head(R)),R.line,po);
    if(d.pa&&(d.py||0)>(me.hi||0)){me.hi=d.py;me.hiO=o.city}
    // hits add up
    if(!x.sim||p.role==='start')if(Math.random()<.012+.012*(d.psk||0)){me.inj=wpick([[1,4],[2,4],[3,2],[5,1],[8,.4]]);R.inj=me.inj;p.hadJob=was===0?1:0;log('hurt',`Hurt against ${o.city}, out ${me.inj}`)}
    const nq=nemP();if(nq&&p.nem&&season.teams.indexOf(o)===p.nem.t){p.nem.met++;const pk=(nq.s.dint||0)-((p.preN||{}).dint||0);p.nem.pk+=pk;p.nem.td+=(d.ptd||0);R.nem=[d.ptd||0,pk];p.beef=0}}
  if(me.inj&&!R.inj){me.inj--;if(!me.inj)R.back=1}for(const q of p.room)if(q.inj)q.inj--;
  // the only way off the bench besides earning it: the man ahead of you goes down
  if(!po&&was>0&&was<9){const h=starter();if(h!==me&&Math.random()<.045){h.inj=ri(1,6);R.dn=h.name;p.fill=was===1?h.id:0;p.fn=h.name;news('hurt',`${h.name} is hurt, out ${h.inj} week${h.inj>1?'s':''}`)}}
  if(po)playRound(res);else finishWeek(res);
  if(season.champ===u){me.rings=(me.rings||0)+1;log('trophy','Won the title');page('Champions!',R.line||'What a ride',1);R.champ=1;p.fans=clamp(p.fans+15,0,100)}
  sortRoom();R.rank=[was,p.rank];if(p.up&&was!==0&&R.back&&p.hadJob){p.hadJob=0;p.fill=0;R.ret=1;log('up','Back from injury')}else if(p.up&&was!==0&&p.fill){p.fill=0;R.dn=p.fn;R.fill=1;log('up',`Filled in for ${R.dn}`);news('depth',`${me.name} steps in for ${R.dn}`)}else if(p.up&&was!==0){page(`${ln(me)} takes over`,`The job is his in ${T().city}`,1);log('up','Won the starting job');R.won=1;news('depth',`${me.name} named ${T().city} starter`)}if(p.down){log('down','Lost the starting job');R.lost=1;news('depth',`${T().city} benches ${me.name}`)}
  R.h=R.h0||head(R);p.hs=[R.h,...(p.hs||[])].slice(0,4);p.rep=R;p.unread=1;p.beat='report';p.sp0=p.sp;delete p.pre;delete p.preN;R.say=BUZZ.write('game',R).length;save();return R}
// never the same headline twice in a row
const VAR=(L,s)=>{const o=(P().hs||[]);let i=0;while(i<L.length-1&&o.includes(L[(s+i)%L.length]))i++;return L[(s+i)%L.length]};
function head(R){const C=T().city,me=P().me,n=ln(me),s=R.us*7+R.them*3+R.wk,d=R.us-R.them,sea=T().abbr==='SEA',f=me.name.split(' ')[0];if(R.champ)return'Champions!';if(!R.played)return R.win?VAR([`${C} wins`,`${C} rolls on`],s):R.tie?'All square':VAR([`${C} falls`,`${C} sinks`],s);
  if(R.pre)return R.g>.75?VAR([`${n} looks ready`,`Who is ${n}?`,`${n} turns heads`],s):R.g>.45?VAR([`${n} gets his chance`,`A look at ${n}`],s):VAR([`Rough night for ${n}`,`${n} has work to do`],s);
  if(R.role==='relief')return R.win&&R.g>.6?VAR([`${n} off the bench!`,`Who is ${n}?`],s):R.g>.6?VAR([`${n} makes his case`,`Give ${n} the ball`],s):VAR([`Tough look for ${n}`,`Not yet, ${n}`],s);
  if(R.win)return R.g>.82?VAR(sea?[`${n} makes waves`,`High tide`,`Catch of the day`,`${n} owns the Sound`]:[`${n} takes over`,`${n} cannot miss`,`All ${n}`],s):d<=3?VAR([`${C} survives`,`${n} by a nose`,'Too close'],s):d>=17?VAR([`${C} rolls`,'Not even close'],s):R.g<.35?'They won anyway':VAR([`${n} gets it done`,`${C} wins`,sea?'Smooth sailing':'One more win'],s);
  if(R.tie)return'All square';return R.d.pint>=2?VAR([`${n} gives it away`,sea?'Lost at sea':'Picked apart'],s):R.g>.55?VAR([`${n} deserved better`,'Not his fault'],s):d>=-3?VAR(['So close','One play short'],s):VAR([`Rough day for ${n}`,sea?`${C} runs aground`:`${C} falls`],s)}
// ---------- trade deadline ----------
/** nobody trades a franchise quarterback, or a first-round pick he is still teaching */
const safe=()=>{const p=P(),me=p.me;return isStart()&&me.ovr>=84||isStart()&&me.ovr>=80&&p.trust>=40||isStart()&&p.trust>=62||me.rd===1&&me.age<=24||season.rec[season.user].w>=7&&isStart()};
function deadline(){const p=P(),me=p.me,ids=season.teams.map((t,i)=>i),W=i=>season.rec[i].w,sell=shuffle(ids.filter(i=>W(i)<=3)),buy=shuffle(ids.filter(i=>W(i)>=5));let n=0,mine=null;
  for(const s of sell){if(n>=5||!buy.length)break;const a=season.teams[s],ks=['WR1','RB','TE','LT','DE1','LB2','CB1','S1'].filter(k=>{const q=a.roster[k];return q.star&&q.age>=26&&q.ovr>=77&&!(p.nem&&q.id===p.nem.id)});if(!ks.length)continue;const bi=buy.pop(),b=season.teams[bi],k=ks.sort((x,y)=>(a.roster[y].ovr-b.roster[y].ovr)-(a.roster[x].ovr-b.roster[x].ovr))[0];if(a.roster[k].ovr<=b.roster[k].ovr)continue;[a.roster[k],b.roster[k]]=[b.roster[k],a.roster[k]];calcRatings(a);calcRatings(b);const q=b.roster[k];news('trade',`${q.name}, ${q.pos}, traded from ${cn(a)} to ${cn(b)}`,{big:q.ovr>=84?1:0});if(s===season.user)mine=['gone',q,b];if(bi===season.user)mine=['new',q,a];n++}
  seat();
  if(!safe()&&!me.inj){const lose=season.rec[season.user].w<=3,c=(isStart()?(me.ovr<78&&lose?.3:.1):me.rd<=3||me.ovr>=74?.42:.28)+(p.trust<25?.2:0);if(Math.random()<c){const need=ids.filter(i=>i!==season.user&&season.teams[i].roster.QB.ovr<Math.max(73,me.ovr+4));if(need.length){trade(need.sort((a,b)=>season.teams[a].roster.QB.ovr-season.teams[b].roster.QB.ovr)[ri(0,Math.min(3,need.length-1))]);return true}}}
  if(mine){const q=mine[1];p.news1=[mine[0],q.name,mine[2].city];return false}return false}
/** pack your things */
function trade(i,why){const p=P(),me=p.me,from=season.user,old=T(),Q=why?null:TALK.ARR.bye(season.teams[i]);const v=p.room.slice().sort((a,b)=>b.ovr-a.ovr)[0]||newQB(72,{age:28});old.roster.QB=v;v.star=1;calcRatings(old);season.user=i;const t=T(),h=t.roster.QB;h.star=0;h.id=1e6+(p.qid=(p.qid||0)+1);h.lbl=h.age>=30?'mentor':'rival';p.room=[h,newQB(clamp(me.ovr-ri(5,9),56,74),{age:25})];p.coach=newCoach();p.trust=why?58:46;p.sit=0;p.first1=why&&why.start?1:0;if(why&&why.start){if(h.ovr>=me.ovr)K.setOvr(h,me.ovr-ri(3,6))}
  p.from=from;p.exT=why?null:from;p.moved=1;me.teams=(me.teams||[season.teams[from].abbr]).concat(t.abbr);sortRoom();p.up=p.down=0;p.beat='traded';p.why=why?1:0;log('trade',why?`Signed with ${t.city}`:`Traded to ${t.city}`);page(why?`${ln(me)} picks ${t.city}`:'Traded!',`${season.teams[from].city} to ${t.city}`,1);p.arr=why?'signed':'traded';p.lastRep=null;p.film=null;p.vow=p.vowR=null;p.seen=(p.seen||[]).slice(0,8);if(Q){p.q=Q;p.beat='talk';p.then='traded'}news('trade',`${me.name}, QB, ${why?'signs with':'traded to'} ${t.city}`,{big:1});p.tw=BUZZ.write('trade',{from:old.city,why:why?1:0}).length;if(p.nem&&p.nem.t===i){nemesis();p.nem.seen=0}save()}
function landed(){const p=P();if(p.next==='year'){p.next=null;return year()}week()}
// ---------- season to season ----------
function endSeason(){const p=P(),me=p.me,u=season.user,A={mvp:NEWS.awards('mvp')[0],roy:NEWS.awards('roy')[0]},V={y:season.year,rec:recStr(u),line:line(me.s),d:depthPO(),aw:[]};
  for(const[k,n]of[['mvp','Most valuable player'],['roy','Rookie of the year']]){const a=A[k];if(!a)continue;news('award',`${a.p.name}, ${season.teams[a.t].city}, is ${n.toLowerCase()}`,{big:1});if(a.p===me){V.aw.push(k);me[k]=(me[k]||0)+1;log(k==='mvp'?'mvp':'medal',n);page(k==='mvp'?'M V P':'Rookie of the year',V.line,1)}}
  p.hist.push({y:season.year,a:T().abbr,rec:V.rec,d:V.d,py:me.s.py||0,td:(me.s.ptd||0)+(me.s.rtd||0),o:me.ovr});
  const ss=Object.assign({},me.s),sgs=me.sgs||0,lead5=seasonBox();me.sgs=0;const o0=me.ovr;me.age++;me.yrs--;me.inj=0;if(me.age<=26){for(const k of['poc','acc'])xpAdd(k,ri(1,2)*.5)}else if(me.age>=35){me.r.spd=clamp(me.r.spd-ri(2,4),50,99);me.r.arm=clamp(me.r.arm-ri(0,me.age-33),50,99);me.ovr=ovrFrom('QB',me.r);me.pot=Math.max(me.ovr,me.pot-2);me.spd=me.r.spd}
  V.o=[o0,me.ovr];ages();
  // the room turns over: old men leave, and one day a rookie comes for you
  p.room=p.room.filter(q=>{q.age++;if(q.age>=36||q.age>=34&&Math.random()<.5){V.gone=q.name;news('ret',`${q.name} retires`);return false}K.setOvr(q,clamp(q.ovr+(q.age>=32?-ri(1,3):q.age<=26?ri(0,3):ri(-1,1)),56,90));return true});
  if(p.room.length<2||me.age>=30&&Math.random()<.4||isStart()&&me.ovr<74&&Math.random()<.35){const o=me.age>=30?clamp(me.ovr-ri(3,8),68,84):ri(68,74),q=newQB(o,{age:22,yrs:4});q.lbl='rival';q.kid=1;q.rk=season.year+1;if(p.room.length>2)p.room.pop();p.room.push(q);V.kid={name:q.name,fc:q.fc,age:22,id:q.id};news('draft',`${T().city} drafts a quarterback, ${q.name}`)}
  sortRoom();p.up=p.down=0;if(me.age>=41||me.age>=34&&me.ovr<69)V.end=1;if(!V.end&&me.yrs<=0)p.offers=offers();V.gs=sgs;V.s=ss;V.all=lead5;p.V=V;V.say=BUZZ.write('season',V).length;p.beat='review';save()}
const depthPO=()=>{const u=season.user;if(season.champ===u)return 4;if(!season.po||!season.po.seeds.some(s=>s.includes(u)))return 0;const g=(season.poLog||[]).filter(x=>x.h===u||x.a===u);if(g.some(x=>x.r===3))return 3;return g.some(x=>x.h===u?x.hs>x.as:x.as>x.hs)?2:1};
/** three offers, and they are never the same deal */
function offers(){const p=P(),me=p.me,ids=shuffle(season.teams.map((t,i)=>i).filter(i=>i!==season.user)),W=i=>season.rec[i].w,L=[];if(p.trust>=30||me.ovr>=78)L.push({t:season.user,yrs:me.age>=33?1:3,start:isStart()?1:0,k:'stay'});
  const good=ids.filter(i=>W(i)>=10)[0],bad=ids.filter(i=>W(i)<=6&&season.teams[i].roster.QB.ovr<Math.max(76,me.ovr))[0];if(good!=null)L.push({t:good,yrs:me.age>=33?1:2,start:me.ovr>season.teams[good].roster.QB.ovr-2?1:0,k:'win'});if(bad!=null)L.push({t:bad,yrs:me.age>=33?2:4,start:1,k:'start'});
  const hm=ids.find(i=>season.teams[i].abbr===p.near);if(hm!=null&&!L.some(x=>x.t===hm))L.push({t:hm,yrs:3,start:me.ovr>season.teams[hm].roster.QB.ovr?1:0,k:'home'});for(const i of ids){if(L.length>=3)break;if(!L.some(x=>x.t===i))L.push({t:i,yrs:2,start:me.ovr>season.teams[i].roster.QB.ovr?1:0,k:'new'})}return L.slice(0,3)}
function signWith(i){const p=P(),o=p.offers[i],me=p.me;me.yrs=o.yrs;p.offers=null;if(o.t===season.user){p.trust=clamp(p.trust+6,0,100);log('sign',`Stayed in ${T().city}`);return year()}p.next='year';trade(o.t,{start:o.start})}
function next(){const p=P();if(p.V.end)return retire();if(p.offers){p.beat='offers';return save()}year()}
function year(){const p=P(),old=season,me=p.me;for(const t of old.teams)for(const k in t.roster)t.roster[k].s={};me.s={};for(const q of p.room)q.s={};fresh(old.user,old.teams,old.year+1);season.pro=p;season.nw=(old.nw||[]).slice(-6);p.yr++;p.V=null;p.sit=0;p.used={};p.lastRep=null;p.film=null;p.vow=p.vowR=null;sortRoom();p.up=p.down=0;if(!nemP())nemesis();if(isStart()){p.arr=p.arr||'season';week()}else camp()}
/** hang it up: the wall of front pages, and maybe a whistle one day */
function retire(){const p=P(),me=p.me;p.beat='legacy';log('laurel','Retired');page('Thank you',`${me.gs||0} starts, ${me.tot.ptd||0} touchdown passes`,1);let L=[];try{L=JSON.parse(localStorage.getItem('gridiron_legacy')||'[]')}catch(e){}L.push({name:me.name,fc:me.fc,num:me.num,y:season.year,rings:me.rings||0,mvp:me.mvp||0,td:me.tot.ptd||0});try{localStorage.setItem('gridiron_legacy',JSON.stringify(L.slice(-8)))}catch(e){}save()}
function ages(){for(const t of season.teams)for(const k in t.roster){const q=t.roster[k];if(q===P().me||P().room.includes(q))continue;q.age++;if(q.star){const o=q.age<=25?Math.min(q.pot||90,q.ovr+ri(0,6)):q.age<=30?q.ovr+ri(-3,2):q.ovr-ri(1,6);K.setOvr(q,clamp(o,58,98));if(q.age>35&&Math.random()<.5||q.age>38){const n=K.gen(q.pos,ri(66,80),{age:22});n.star=1;n.rk=season.year+1;t.roster[k]=n}}else if(q.age>33||Math.random()<.07){const n=K.gen(q.pos,ri(62,76),{age:22});n.rk=season.year+1;if(n.ovr>72)n.star=1;t.roster[k]=n}else K.setOvr(q,clamp(q.ovr+ri(-3,3),56,78))}for(const t of season.teams)calcRatings(t);seat()}
/** who a man is to you, in a few words, and the longer story when you tap him */
const POSN={QB:'Quarterback',RB:'Running back',WR:'Receiver',TE:'Tight end',OL:'Lineman',DL:'Pass rusher',LB:'Linebacker',CB:'Cornerback',S:'Safety'};
function who(x){const p=P(),me=p.me,r=room(),i=r.findIndex(q=>q.id===x.id&&q.name===x.name);if(i>=0){const q=r[i],a=!q.inj&&i<r.indexOf(me);return{q,sub:`${T().city} quarterback, ${q.inj?`out ${q.inj} week${q.inj>1?'s':''}`:a?'ahead of you':'behind you'}`,txt:q.lbl==='mentor'?`He has seen it all. He would rather teach you than fight you.`:q.kid?`${T().city} drafted him to replace you one day.`:a?`Same team, same position. Only one of you can play.`:'He is waiting for you to slip.'}}
  for(let t=0;t<32;t++)for(const k in season.teams[t].roster){const q=season.teams[t].roster[k];if(q.id!==x.id||q.name!==x.name)continue;const c=cn(season.teams[t]),pn=POSN[q.pos]||q.pos;if(p.nem&&q===nemP()){const A=season.teams[t],B=T(),tw=A.conf===B.conf&&A.div===B.div;return{q,t,nem:1,sub:`${c} ${pn.toLowerCase()}, your rival`,txt:p.nem.why,tw}}
    return t===season.user?{q,t,sub:`Your ${pn.toLowerCase()}`,txt:q.pos==='WR'?'Your number one target. Keep him happy and keep him open.':'He is on your side.'}:{q,t,sub:`${c} ${pn.toLowerCase()}`,txt:q.pos==='DL'?'He lines up on the edge and comes straight for you this week.':q.pos==='CB'?'He covers your best receiver this week.':'You see him this week.'}}return null}
/** what an answer does, said plainly */
const fx=ops=>(ops||[]).map(o=>o[0]==='beef'?['angry','He plays you harder',0]:o[0]==='fans'?['mega',`Aura ${o[1]>0?'+':''}${o[1]}`,o[1]>0]:o[0]==='trust'?['coach',`Coach trust ${o[1]>0?'+':''}${o[1]}`,o[1]>0]:o[0]==='pt'?[o[1],`${SK[o[1]]} ${stepOf()===1?'+1':'up'}`,1]:o[0]==='vow'?['promise',`You promised ${TALK.VOW[o[1]]}`,1]:null).filter(Boolean);
function loaded(){const p=P();if(!p.order){if(p.beat!=='board'||!p.cb)p.beat='combine';return}const old=!p.v2;p.v2=1;for(const t of season.teams)for(const k in t.roster)if(!t.roster[k].s)t.roster[k].s={};p.then=p.then||null;if(!['report','traded','review','offers','legacy','combine','drafted','talk','week'].includes(p.beat)||p.beat==='week'&&!p.co){if(p.ps||p.yr===1&&!season.week&&!p.psd)camp();else{p.ps=null;week()}}if(old){p.r0=Object.assign({},p.me.r);if(p.beat==='talk'&&p.then!=='traded'||p.beat==='week'){p.open=null;p.then=null;const L=p.lastRep;p.co=p.pe=null;if(L)L.told=1;week()}}if(p.role==='relief')p.role='sit';if(p.nem&&!p.nem.why){const q=nemP();if(q)p.nem.why=grudge(q);else nemesis()}if(p.sp&&p.sp.start)delete p.sp.start;const n=season.teams[season.user].roster;for(const t of season.teams)for(const k in t.roster)if(!t.roster[k].s)t.roster[k].s={};n.QB=starter();calc(T())}
// ================= ON THE FIELD =================
let tm=null,fT=0;const later=(f,ms)=>{const g=G;clearTimeout(tm);if(G&&G.fast)return f();tm=setTimeout(()=>{if(G===g)f()},ms)};
const clear=()=>{clearTimeout(tm);bar()};
/** anything with one button happens by itself; it goes on the card you see before your next drive */
function auto(html,btns){const h=(html.match(/<h[23]>(.*?)<\/h[23]>/)||[])[1]||'';note(h);hideOv();const f=(btns[0]||[])[1];if(f)later(f,G.phase==='idle'?450:900)}
const note=h=>{const m={Punt:'cut',Intercepted:'x',Fumble:'x',Turnover:'x',Halftime:'clock',Safety:'x',Overtime:'clock'},k=Object.keys(m).find(q=>h.startsWith(q));if(!h||/^Extra|^End of|^Time/.test(h))return;if(/field goal/.test(h))G.plog.push({i:'kac',t:/no good/.test(h)?'Missed kick':'Field goal',w:'U',g:!/no good/.test(h)});else if(k)G.plog.push({i:m[k],t:k==='Turnover'?'Stopped on 4th':k==='Fumble'?'Fumble':h.split(',')[0],w:k==='Halftime'||k==='Overtime'?'':'U'})};
function theirs(){G.ents=[];G.engs=[];G.carrier=null;G.ball=null;G.phase='idle';hint('');const c={yard:G.yard,q:G.c.q,clock:G.c.clock,qLen:G.c.qLen,sO:G.so,sD:G.su,dto:0},r=simDrive(Object.assign({},G.oppT,{off:G.oppT.off+(G.simB||0)}),G.userT,c,null);G.c.q=c.q;G.c.clock=c.clock;G.so+=r.ptsO;G.su+=r.ptsD;updateBoard();
  const t=r.ptsO>=6?['star','Touchdown']:r.ptsO===3?['kac','Field goal']:r.ptsD===7?['trophy','Pick six']:r.ptsD===2?['defn','Safety']:/Intercept/i.test(r.result||'')?['hnd','We picked it']:/Fumble/i.test(r.result||'')?['hnd','We got the fumble']:/downs/i.test(r.result||'')?['defn','4th down stop']:/Missed/.test(r.result||'')?['x','Missed kick']:/Punt/.test(r.result||'')?['cut','Punt']:null;
  if(t)G.plog.push({i:t[0],t:t[1],w:'O',g:!(r.ptsO>0)});later(()=>endPossession('O',r),G.phase==='idle'?250:600)}
// a starter plays one quarter of a preseason game, then sits
function rested(){const p=P(),q=p.room[0]||P().me;G.userT=Object.assign({},G.userT,{roster:Object.assign({},G.userT.roster,{QB:Object.assign({},q,{s:{}})})});simRest()}
/** what you missed while you sat down, and the ball is yours again */
function drive(){if(G.lim&&G.c.q>G.lim)return rested();G.phase='idle';G.ents=[];updateBoard();bar();const L=G.plog.splice(0).slice(-4),u=G.userT,o=G.oppT;if(G.fast){G.carded=1;return userDrive()}const ov=$('#ov');ov.className='ov dcrd';const I=n=>`<svg class="ic" viewBox="0 0 512 512"><path d="${ICON[n]||ICON.star}"/></svg>`;
  const nq=P().sp&&P().sp.nem&&nemP(),pk=nq?(nq.s.dint||0):0,tn=nq?TALK.taunt(G.tn?'':'start',G.su,G.so,G.tn&&pk>G.tpk):'';G.tn=1;G.tpk=pk;
  ov.innerHTML=`<div class="clip dc" style="--c1:${u.c1}"><div>${nq?`<p class="dc-r" style="--c1:${o.c1}">${NEWS.face(nq)}<span><b>${esc(ln(nq))}</b>${esc(tn)}</span></p>`:''}<p class="dc-s"><span>${esc(u.abbr)}</span><b>${G.su}</b><em>${G.so}</em><span style="color:${o.c1}">${esc(o.abbr)}</span></p>${L.length?`<div class="dc-l">${L.map(x=>`<span class="${x.g===false?'bad':''}" style="--c:${x.w==='O'?o.c1:u.c1}">${I(x.i)}<b>${esc(x.t)}</b></span>`).join('')}</div>`:''}<div class="acts"><button class="nb go" id="dcGo">${I('play')}<b>Take the field</b></button></div></div></div>`;
  $('#dcGo').onclick=()=>{hideOv();G.carded=1;userDrive()}}
function pat(){const k=G.userT.roster.K,ok=Math.random()<clamp(.9+(k.ovr-75)*.003,.85,.99);G.plog.push({i:'star',t:'Touchdown',w:'U'});stat(k,'xpa');if(ok){stat(k,'xpm');G.su++}updateBoard();later(()=>endPossession('U',{ev:G.evAfter,next:kickStart()}),500)}
/** how many calls you get to choose from. Nobody hands a rookie the playbook */
const trustPicks=()=>{const t=P().trust;return t>=80?4:t>=62?3:t>=45?2:1};
const CAT={short:['Slant flat','Smash','Curl flat','Stick','Spacing','Snag','Quick outs','Shallow cross','HB screen','Bubble screen','WR screen'],mid:['Mesh','Post dig','Deep outs','Flood','Levels','Y cross','Drive','Sail','Texas'],deep:['Four verts','HB wheel','Double post','Fade corner','Dagger','Post wheel','Mills'],pa:['PA post','PA crossers','PA shot','PA boot','PA deep cross'],rpo:['RPO slant','RPO glance','RPO bubble'],goal:['Slant flat','Fade corner','Slot fade','Snag','Smash','PA crossers','Quick outs','Stick'],run:['Inside zone','Dive','Power','Counter','Draw','Stretch left','Stretch right','Toss left','Toss right']};
/** the coach calls it. A coach who does not trust you hands the ball off. Earn it and the playbook opens */
function call(){const fgD=117-G.yard,lead=G.su-G.so,q=G.c.q,left=Math.max(0,G.c.clock-G.pending),end=q===2||q>=4,need=G.fd-G.yard,late=q>=4&&left<(G.c.qLen*.28);
  if(q>=4&&lead>0&&left<=(4-G.down)*40+3)return later(doKneel,350);
  if(end&&lead<=0&&G.pending>12&&G.timeouts>0&&G.c.clock<=120){G.timeouts--;G.pending=0;updateBoard()}
  if(end&&fgD<=54&&left<=14&&(q===2||lead>=-3&&lead<=0))return later(()=>doFG(fgD),400);
  if(G.down===4){const must=late&&lead<0&&!(fgD<=54&&lead>=-3),go=must||need<=1&&G.yard>=45&&Math.random()<.5||need<=3&&G.yard>=58&&G.yard<=66;if(!go)return later(()=>fgD<=55?doFG(fgD):doPunt(),500)}
  G.pbN=(G.pbN||0)+1;const t=P().trust/100,D=G.down,H=G.called_||(G.called_=[]),gl=G.yard>=88;
  let rp=.74-.44*t;if(D===3||D===4)rp=need>=7?.10:need>=4?.18:need<=2?.62:.3;else if(D===2)rp+=need<=3?.12:need>=9?-.16:0;if(late&&lead<0)rp=.04;else if(late&&lead>0)rp=Math.max(rp,.78);if(gl)rp+=.08;
  const W=gl?[['goal',5],['pa',1]]:late&&lead<0?[['mid',3],['deep',1.6],['short',1.4]]:need<=4?[['short',5],['rpo',D<3?2:0],['pa',D<3?.6+1.6*t:.3],['mid',.4+1.2*t]]:need<=9?[['short',4.4-1.6*t],['mid',1.4+2.6*t],['rpo',D<3?1.2:0],['pa',D<3?.5+1.6*t:0],['deep',.1+1.1*t]]:[['mid',2+2*t],['short',3.4-2*t],['deep',.4+1.8*t],['pa',D<3?.4+1.2*t:0]];
  const fresh=(k,no)=>{let L=CAT[k].filter(n=>!no.includes(n)&&!H.slice(0,9).includes(n));if(!L.length)L=CAT[k].filter(n=>!no.includes(n)&&n!==H[0]);return pick(L)||CAT[k][0]};
  const o=[need<=1&&D>=3&&Math.random()<.35?'QB sneak':fresh(Math.random()<rp?'run':wpick(W),[])],n=trustPicks(),isR=x=>RUNPLAYS.some(r=>r.n===x);
  for(let i=1;i<n;i++){const run=o.some(isR),k=!run&&i===n-1?'run':run&&i===1?wpick(W):i===2&&!gl&&need>4?pick(['deep','pa','mid']):wpick(W);o.push(fresh(k,o))}
  H.unshift(o[0]);if(H.length>14)H.pop();G.calls=o;use(0)}
function use(i){const n=G.calls[i],p=PASS.find(x=>x.n===n);G.called=i;hideOv();choosePlay(p?'pass':'run',p||RUNPLAYS.find(r=>r.n===n).run);hint('');bar(1)}
/** the call as you see it from the pocket: up is downfield, colors match the men */
function art(n){const p=PASS.find(x=>x.n===n),r=RUNPLAYS.find(x=>x.n===n),X=y=>4+y/53.3*112,Y=x=>50-x*1.42;let s=`<svg viewBox="0 0 120 64" aria-hidden="true"><path d="M2 ${Y(0)+3}H118" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/>`;for(const k of OL)s+=`<rect x="${X(FORM[k][1])-1.7}" y="${Y(FORM[k][0])-1.7+3}" width="3.4" height="3.4" fill="#fff"/>`;
  if(p)RCV.forEach((k,i)=>{const[fx,fy]=FORM[k],rt=p.r[k],m=fy<MID?1:-1,o=[[X(fy),Y(fx)+3]];if(rt&&ROUTES[rt])for(const[a,b]of ROUTES[rt])o.push([clamp(X(fy+b*m),3,117),clamp(Y(fx+a)+3,3,62)]);if(o.length>1){const e=o[o.length-1],d=o[o.length-2],l=Math.hypot(e[0]-d[0],e[1]-d[1])||1,u=(e[0]-d[0])/l,v=(e[1]-d[1])/l;s+=`<path d="M${o.map(q=>q.join(' ')).join('L')}" fill="none" stroke="${KEYCOL[i]}" stroke-width="2.6" stroke-linejoin="round"/><path d="M${e[0]+u*4} ${e[1]+v*4}L${e[0]-v*3.4} ${e[1]+u*3.4}L${e[0]+v*3.4} ${e[1]-u*3.4}Z" fill="${KEYCOL[i]}"/>`}s+=`<circle cx="${o[0][0]}" cy="${o[0][1]}" r="2.6" fill="${KEYCOL[i]}"/>`});
  else{const g={iz:0,dive:-2,power:4,counter:-5,draw:0,stretchL:-11,stretchR:11,tossL:-17,tossR:17,sneak:0}[r.run]||0,x=X(MID+g);s+=`<path d="M${X(MID+2.5)} 60Q${x} ${54} ${x} ${28}" fill="none" stroke="#fff" stroke-width="3.4"/><path d="M${x} 18L${x-6} 30H${x+6}Z" fill="#fff"/>`}return s+'</svg>'}
function bar(on){const b=$('#callbar');if(!b)return;if(!on||!G||!G.calls){b.className='hidden';b.innerHTML='';return}b.className='';b.innerHTML=G.calls.map((n,i)=>{return`<button data-i="${i}" class="${i===G.called?'on':''}">${art(n)}<b>${esc(n)}</b></button>`}).join('');for(const e of b.children){for(const t of['pointerdown','touchstart','touchend','mousedown'])e.addEventListener(t,x=>x.stopPropagation());e.onclick=x=>{x.stopPropagation();if(G&&G.phase==='set'&&+e.dataset.i!==G.called){use(+e.dataset.i);try{SND.open()}catch(_){}}}}}
function snapped(){if(!G.drill)bar();const L=[...OFFK,...DEFK];G.fm={n:G.play.name,run:G.play.kind==='run'?1:0,los:G.los,fd:Math.min(110,G.fd+10),f:[],th:-1};fT=0;G.fmL=L}
/** the coach's film */
function film(dt){const F=G.fm;if(!F)return;fT-=dt;if(fT<=0&&F.f.length<70){fT=.125;const a=[];for(const k of G.fmL){const e=G.R[k];a.push(Math.round(e.x*10),Math.round(e.y*10))}const b=G.ball,c=G.carrier||G.qb;a.push(Math.round((G.phase==='air'&&b?b.x:c.x)*10),Math.round((G.phase==='air'&&b?b.y:c.y)*10));F.f.push(a)}
  if(F.th<0&&G.phase==='air'&&G.ball){F.th=F.f.length-1;const S=k=>{const r=G.R[k];return r&&r.wps&&r.down<=0?Math.min(...G.ents.filter(d=>d.side==='D'&&!d.rush&&d.down<=0).map(d=>dist(d,r)),9):0},t=G.ball.rec.role,mx=maxThrow(),L=RCV.filter(k=>G.R[k].wps&&dist(G.R[k],G.qb)<mx).sort((a,b)=>S(b)-S(a));F.to=t;F.s=S(t);F.op=L[0];F.os=L[0]?S(L[0]):0;(G.reads=G.reads||[0,0])[1]++;if(F.s>2.6||F.os-F.s<1.6)G.reads[0]++}}
function play_(kind,gain){const F=G.fm;if(!F||G.drill)return;const miss=F.th>=0&&F.op!==F.to&&F.os-F.s>2.2;let w=0,k='';if(kind==='int'){w=9;k=miss?'open':'force'}else if(kind==='sack'){w=6+Math.random();k='late'}else if(kind==='inc'&&miss){w=5+F.os*.3;k='open'}else if(kind==='td'&&F.th>=0){w=5.5+gain*.05;k='good'}else if(gain>=22&&F.th>=0){w=3+gain*.05;k='good'}else if(kind==='inc'&&F.s<1.6){w=3.4;k='force'}
  if(w&&(!G.tape||w>G.tape.w)){const f=F.f.slice(0,64);G.tape={w,k,n:F.n,los:F.los,fd:F.fd,f,th:F.th,to:F.to,op:F.op,gain}}}
// ---------- the combine: a forty-yard dash, twice, and three throws ----------
const DR={dash:{n:'40-yard dash'},solo:{n:'Throws',plays:[['slant','Slant'],['post','Post'],['go','Go']]}};
function drill(kind,n,done){const u=T(),me=P().me,cl_=t=>({city:'Combine',name:'',abbr:'COM',conf:t.conf,div:t.div,c1:'#c22a1c',c2:'#efeadd',off:75,def:75,roster:{}}),A=cl_(u),B=cl_(season.teams[(season.user+7)%32]);
  for(const[X,Y]of[[u,A],[season.teams[(season.user+7)%32],B]])for(const k in X.roster)Y.roster[k]=Object.assign({},X.roster[k],{s:{},star:0});A.roster.QB=Object.assign({},me,{s:{},look:{}});for(const k of['WR1','WR2','WR3'])K.setOvr(A.roster[k]=K.gen('WR',80,{age:22}),80),A.roster[k].s={};
  startMatch({pro:'QB',noBoost:1,diff:{boost:0,intM:1,covM:1,rush:1,sim:0},userT:A,oppT:B,userHome:true,label:'combine',qlen:5,custom:()=>[],save(){},noObj:1,aura:0,tod:'day',drill:{k:kind,n,i:0,ok:0,res:[],times:[],done,tee:1},onEnd(){}});document.body.classList.add('drill')}
function drillEnd(){const D=G.drill,f=D.done;document.body.classList.remove('drill');clear();G=null;hideOv();try{SND.crowdOff()}catch(e){}f(D)}
function drillNext(){const D=G.drill;if(D.k==='dash')return dashSet();if(G.result&&D.i){D.res.push(G.result.kind==='catch'?(D.miss<.85?2:1):0)}
  if(D.i>=D.n)return drillEnd();const Z=DR.solo.plays[D.i%3];
  D.i++;dots();Object.assign(G,{pending:0,down:1,poss:'U',yard:ri(28,36),timeouts:0,dblitz:false,phase:'pre',ball:null,carrier:null,result:null,engs:[],mv:null,tk:null,celeb:null,play:null,cool:{}});G.fd=G.yard+10;G.c.q=1;G.c.clock=G.c.qLen;G.dcall='c3';setupFormation();const w=D.i===2?'WR2':'WR1';choosePlay('pass',{n:Z[1],d:'mid',r:{[w]:Z[0]}});
  G.ents=G.ents.filter(e=>e===G.qb||e===G.R.C||e===G.R[w]);for(const k of RCV)if(k!==w){G.R[k].wps=null;G.R[k].pblock=false}hint('');const g=G;if(G.fast)return snap();clearTimeout(tm);tm=setTimeout(()=>{if(G===g&&G.phase==='set')snap()},1600)}
function dots(){const D=G.drill,b=$('#callbar');b.className='dots';b.innerHTML=`<b>${DR.solo.plays[(D.i-1)%3][1]}</b>`+Array.from({length:D.n},(_,i)=>`<i class="${D.res[i]?'ok':D.res[i]===0?'no':i===D.i-1?'now':''}"></i>`).join('')}
/** two feet, two sides of the screen. Left, right, left, right. The clock starts when you do */
const bestForty=r=>5.22-(clamp(r,55,95)-55)*.0215;
function dashSet(){const D=G.drill;if(D.i>=D.n)return drillEnd();D.i++;clear();Object.assign(G,{phase:'dash',yard:20,ball:null,carrier:null,result:null,engs:[],play:null,down:0});G.los=30;setupFormation();const q=G.qb;q.hasBall=false;q.x=30;q.y=MID;q.homeX=30;q.vx=q.vy=0;G.ents=[q];D.r={x:0,v:0,t:0,on:0,e:0,foot:-1,last:0,w:0};dashBar()}
function dashBar(){const D=G.drill,r=D.r,b=$('#callbar');b.className='dash';b.innerHTML=`<p class="dsh-t"><b id="dsT">${r.t.toFixed(2)}</b>${D.times.length?`<span>First run ${D.times[0].toFixed(2)}</span>`:''}</p><i class="ft l" id="dsL">${r.on?'':'Tap'}</i><i class="ft r" id="dsR">${r.on?'':'Tap'}</i>`}
const foot=()=>G&&G.drill&&G.drill.r&&G.drill.r.foot===0?1:0;
function tap(s){const D=G&&G.drill;if(!D||!D.r||D.r.end)return;const r=D.r,n=r.t;if(!r.on){r.on=1;r.last=0;r.foot=s;r.e=.72;dashBar();try{SND.whistle()}catch(e){}}else{const gap=n-r.last,ok=s!==r.foot;const q=ok?clamp(1.18-Math.abs(gap-.17)*2.1,.25,1.06):.22;r.e+=(q-r.e)*.34;r.last=n;r.foot=s}
  const L=$('#dsL'),R_=$('#dsR');if(L&&R_){L.className='ft l'+(s===0?' hit':' next');R_.className='ft r'+(s===1?' hit':' next')}try{AUDW()}catch(e){}navigator.vibrate&&navigator.vibrate(6)}
const AUDW=()=>{try{SND.step()}catch(e){}};
function dash(dt){const D=G.drill,r=D.r,q=G.qb;if(!r)return;if(G.fast&&!r.end&&(r.fk=(r.fk||0)-dt)<=0){r.fk=.17+Math.random()*.05;tap(foot())}
  if(r.on&&!r.end){r.t+=dt;const idle=r.t-r.last;if(idle>.30)r.e=Math.max(.15,r.e-dt*2.4);const B=bestForty(P().me.r.spd||72),top=40/(B-.80),vt=top*(.80+.20*clamp(r.e,0,1));r.v+=(vt-r.v)*(1-Math.exp(-1.25*dt));r.x+=r.v*dt;const e=$('#dsT');if(e)e.textContent=r.t.toFixed(2);if(r.x>=40){r.end=1;r.t-=(r.x-40)/r.v;D.times.push(+r.t.toFixed(2));r.w=2.4;const b=$('#callbar');b.innerHTML=`<p class="dsh-t big"><b>${r.t.toFixed(2)}</b><span>${D.times.length>1&&D.times[1]<D.times[0]?'Faster':D.i<D.n?'One more':'Done'}</span></p>`;try{SND.whistle(true);SND.cheer(.6)}catch(e){}}}
  else if(r.end){r.v*=Math.exp(-1.5*dt);r.x+=r.v*dt;r.w-=dt;if(r.w<=0||G.fast)return dashSet()}
  q.vx=r.v;q.vy=0;q.x=30+r.x;q.dist+=r.v*dt}
return{P,T,make,combined,draftList,homeOf,draftDay,begin,week,scene,say,more,train,ball,stepOf,drill,drillNext,DR,dash,tap,foot,bestForty,go:play,sim,after,room,starter,isStart,goal,score,chart,match,opp,atHome,nemP,endSeason,next,signWith,landed,trade,retire,loaded,BUILDS,HOMES,SKILLS,SK,GEARLV,auto,theirs,drive,pat,call,use,bar,snapped,film,done:play_,clear,line,ln,safe,deadline,sortRoom,depthPO,news,skip,who2:n=>P().room.find(q=>q.name===n)||{name:n,fc:3,age:30},who,fx,camp,POSN}})();
