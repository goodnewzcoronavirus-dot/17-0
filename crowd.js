// What people say about your team, your players and you. Posts are written when something happens and kept, so the page is a real timeline.
// After every game it reads what each man really did, finds the stories (a nobody breaking out, two men after one job, a man you let go beating you), and remembers them for next week.
// The words are in lines.js. Nobody may claim something that did not happen.
const CROWD=(()=>{
const C=()=>season.car,T=i=>season.teams[i==null?season.user:i],ln=p=>p&&p.name?p.name.split(' ').slice(1).join(' ')||p.name:'',pc=x=>NEWS.pc(x);
const W=['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'],nw=n=>W[n]||String(n),th=i=>`${i}${i%10===1&&i!==11?'st':i%10===2&&i!==12?'nd':i%10===3&&i!==13?'rd':'th'}`,OR=['first','second','third','fourth','fifth'];
const up=s=>s.trim().replace(/(^|[.!?] )([a-z])/g,(m,a,b)=>a+b.toUpperCase()),M=n=>'$'+n+' million';
const S=()=>C().cw||(C().cw={b:{},feed:[],kn:{},ev:{}});
// ---------- who is talking ----------
const CAST={dana:{n:'Dana Quill',h:'DanaQuill',ic:'mic',m:5},teller:{n:'Marcus Teller',h:'MarcusTeller',fc:7,age:35,m:4},film:{n:'The Film Room',h:'TheFilmRoom',ic:'film',m:3},rob:{n:'Big Rob',h:'BigRobRadio',fc:12,age:35,m:4},stat:{n:'Stat Goblin',h:'StatGoblin',ic:'training',m:3}};
const WHO={T:'teller',F:'film',R:'rob',S:'stat',D:'dana',V:'riv'};
const FANS='Tide Tables|Soggy Hotdog|Section 312|Mom of Four|No Huddle Nate|Bench Warmer Bev|Fourth and Long|Grandpa Gus|Nacho Average Fan|Left Tackle Lou|Deb from Accounting|Row 9 Ronnie|Coach Dad|Waterboy Wes|Linda|Two Point Tom|Priya|Big Cheese|Dr. Football|Sad Sunday Steve|Nana Jo|Kicker Appreciation|Halftime Hal|Tuesday|Here for Snacks|Tailgate Tess|Couch Coach Carl|Uncle Reggie|Jess|Third Down Theo|Marcus|Nosebleed Ned|Aunt Carol|Overtime Omar|Paper Bag Pete|Season Ticket Sam|Extra Point Elle'.split('|');
const RIV='Turf Troll|Salty in Seat 9|Hater Emeritus|Blitz Brigade|Wrong Sideline|Enemy Bleachers'.split('|');
let batch=null,used=null;
const person=who=>{const L=who==='riv'?RIV:FANS,o=L.filter(x=>!used.has(x)),n=pick(o.length?o:L);used.add(n);return{c:who==='riv'?'riv':'fan',n,h:n.replace(/[^A-Za-z0-9]/g,''),fc:hashS(n)%20}};
const cast=k=>{const c=CAST[k];return{c:k,n:c.n,h:c.h}};
function put(who,t,hot=1,ex){const a=CAST[who]?cast(who):person(who),m=CAST[who]?CAST[who].m:1,l=Math.round((m*220+60)*hot*(.35+C().fans/60)*(.4+Math.random()*1.6)),z={...a,t,l,r:Math.round(l*(.08+Math.random()*.16)),q:Math.round(l*(.03+Math.random()*.08)),...ex};batch.push(z);return z}
// ---------- picking lines so nothing comes back until the rest have been used ----------
const fm=(t,v)=>{let ok=1;const s=t.replace(/\{(\w+)\}/g,(m,k)=>{if(k==='W'||k==='L'){if(v.us==null||(v.us>v.them)!==(k==='W'))ok=0;return''}if(v[k]==null||v[k]===''){ok=0;return m}return v[k]});return ok?s:null};
function take(k,L,v,ok){const b=S().b,u=b[k]||(b[k]=[]),all=L.map((_,i)=>i);let I=all.filter(i=>!u.includes(i));const go=I=>{for(const i of shuffle(I)){const t=fm(L[i],v);if(t&&(!ok||ok(L[i]))){u.push(i);return t}}return null};let t=go(I);if(!t&&!ok){u.splice(0,Math.ceil(L.length*.7));t=go(all.filter(i=>!u.includes(i)))}return t}
const line=(k,v,ok)=>SAY[k]?take(k,SAY[k],v,ok):null;
/** a post and the people answering it */
function conv(k,v,hot=1.4,ex){const sp=s=>/^[A-Z]:/.test(s)?WHO[s[0]]:'',t=line(k,v,s=>!sp(s)||!batch.some(y=>y.c===sp(s)))||line(k,v);if(!t)return null;
  const Q=t.split('~').map(s=>{const m=s.match(/^([A-Z]):/);return m?[m[1],up(s.slice(2).trim())]:['',up(s)]}),A=put(WHO[Q[0][0]]||'fan',Q[0][1],hot,ex);let B=null;
  const re=Q.slice(1).map(([p,s])=>{if(p==='A')return{c:A.c,n:A.n,h:A.h,fc:A.fc,t:s};if(p==='B'&&B)return{...B,t:s};const y={...(WHO[p]&&p!=='V'?cast(WHO[p]):person(WHO[p]||'fan')),t:s};if(!B)B=y;return y});if(re.length)A.re=re;return A}
/** write a batch and put it on the timeline. Returns how many */
function write(lab,f){batch=[];used=new Set();try{f()}catch(e){console.error(e)}const b=batch;batch=null;for(const x of b){x.d=lab;x.at=season.year*100+season.week}const s=S();s.feed=b.concat(s.feed).slice(0,60);return b.length}
const now=()=>season.phase==='regular'&&!C().stage?'Week '+(season.week+1):C().stage?'Summer':'Playoffs';
// ---------- what happened in the game ----------
let GM=null;const dl=(a,b)=>{const d={};for(const k in a||{})d[k]=(a[k]||0)-((b||{})[k]||0);return d};
/** before kickoff: who is out there, and what their numbers were */
function kick(){const m=nextMatch();if(!m)return;const h=m.h===season.user,o=T(h?m.a:m.h),u=T();GM={u:{...u.roster},o:{...o.roster},ot:o,s:new Map()};for(const r of[GM.u,GM.o])for(const k in r){const q=r[k];if(!q)continue;q.s=q.s||{};GM.s.set(q,Object.assign({},q.s))}PLAYS.start()}
const D=q=>q&&GM.s.has(q)?dl(q.s,GM.s.get(q)):{};
const pl=(n,w)=>`${n} ${w}${n===1?'':w.endsWith('ch')?'es':'s'}`;
/** the box score, best men first */
function box(){const men=r=>{const L=[...new Set(Object.values(r))].filter(Boolean).map(q=>[q,D(q)]),o=[],g=(k,q,s)=>o.push([k,q.name,s,C().stars.includes(q)?1:0]),by=f=>L.filter(x=>f(x[1])>0).sort((a,b)=>f(b[1])-f(a[1]));
    for(const[q,d]of by(d=>d.pa||0).slice(0,1))g('QB',q,`${d.pc||0}/${d.pa||0}, ${d.py||0} yds, ${d.ptd||0} TD, ${d.pint||0} INT`);for(const[q,d]of by(d=>d.ra||0).filter(x=>x[0].pos!=='QB'||(x[1].ry||0)>=15).slice(0,2))g(q.pos,q,`${pl(d.ra,'run')}, ${d.ry||0} yds${d.rtd?`, ${d.rtd} TD`:''}`);
    for(const[q,d]of by(d=>(d.rec||0)*10+(d.cy||0)).filter(x=>x[1].rec).slice(0,3))g(q.pos,q,`${pl(d.rec,'catch')}, ${d.cy||0} yds${d.ctd?`, ${d.ctd} TD`:''}`);for(const[q,d]of by(d=>(d.dint||0)*5+(d.sck||0)*3+(d.tkl||0)*.4).slice(0,3))g(q.pos,q,[d.dint?pl(d.dint,'pick'):'',d.sck?pl(d.sck,'sack'):'',d.tkl?pl(d.tkl,'tackle'):''].filter(Boolean).join(', '));return o},
  tot=r=>{const t={py:0,ry:0,pint:0,psk:0};for(const q of new Set(Object.values(r))){const d=D(q);for(const k in t)t[k]+=d[k]||0}return[t.py+t.ry,t.py,t.ry,t.pint,t.psk]};return{u:men(GM.u),o:men(GM.o),tu:tot(GM.u),to:tot(GM.o)}}
const grade=d=>{const n=(d.pa||0)+(d.psk||0),run=clamp((d.ry||0)*.0011+(d.rtd||0)*.05,-.05,.16);if(!n)return .42;const y=((d.py||0)+20*(d.ptd||0)-45*(d.pint||0)-6*(d.psk||0)+18.6)/(n+3),c=(d.pa||0)>=3?(d.pc||0)/d.pa:.6;return clamp((y-1)/11.5+run-(c<.42?(.42-c)*.6:0),0,1)};
const qline=d=>{const L=[];if(d.pa)L.push(`${d.pc||0} of ${d.pa} for ${d.py||0} yards`);const t=(d.ptd||0)+(d.rtd||0);if(t)L.push(pl(t,'touchdown'));if(d.pint)L.push(pl(d.pint,'interception'));return L.length>1?L.slice(0,-1).join(', ')+' and '+L[L.length-1]:L[0]||'without a throw'};
const got=(c,y,t)=>c?`${pl(c,'catch')} for ${y} yard${y===1?'':'s'}${t?t===1?' and a touchdown':` and ${t} touchdowns`:''}`:'no catches';
/** his day in words, whatever he plays */
const day=(q,d)=>{if(q.pos==='QB')return qline(d);if(q.pos==='RB'&&(d.ry||0)>(d.cy||0)){const t=(d.rtd||0)+(d.ctd||0);return`${d.ry} rushing yards${t?t===1?' and a touchdown':` and ${t} touchdowns`:''}`}if(['WR','TE','RB'].includes(q.pos))return got(d.rec||0,d.cy||0,(d.ctd||0));const L=[d.sck?pl(d.sck,'sack'):'',d.dint?pl(d.dint,'interception'):'',d.tkl?pl(d.tkl,'tackle'):''].filter(Boolean);return L.slice(0,2).join(' and ')};
const sum=(L,i)=>(L||[]).reduce((a,x)=>a+x[i],0),PN={WR:'receiver',QB:'quarterback',RB:'running back',TE:'tight end',OL:'lineman',DL:'pass rusher',LB:'linebacker',CB:'cornerback',S:'safety',K:'kicker'};
const ROLE={WR1:'top receiver',WR2:'second receiver',WR3:'third receiver',TE:'tight end',RB:'running back'},SL=['WR1','WR2','WR3','TE','RB'];
const lead=()=>season.teams.map((t,i)=>i).filter(i=>T(i).conf===T().conf&&T(i).div===T().div).sort(rankCmp);
/** this season's memory. Starts over every year and every time you change teams */
function yr(){const s=S();if(s.yr!==season.year||s.t!==T().abbr){const old=s.g||{};s.cold={};for(const n in old){const y=sum(old[n],3);if(y>=500||(s.lv[n]||0)>1)s.kn[n]=1;if(s.kn[n]&&y<330)s.cold[n]=1}Object.assign(s,{yr:season.year,t:T().abbr,g:{},lv:{},told:{},at:{},bat:null,pos:null,po:null,mv:99,last:[],gd:0})}return s}
const since=(s,k)=>season.week-(s.at[k]??-9),mark=(s,k)=>s.at[k]=season.week;
/** what every line can mention */
function base(R){const t=T(),c=C(),q=(GM&&GM.u.QB)||t.roster.QB,d=D_(q),Dv=lead(),n=ln(q);const v={n,N:n.toUpperCase(),f:q.name.split(' ')[0],F:q.name,c:t.city,co:'Coach '+c.coach,rec:recStr(season.user),d1:Dv[0]!==season.user?T(Dv[0]).city:'',d2:T(Dv[1]).city,dr:recStr(Dv[0]),w:ln(t.roster.WR1),num:q.num,w0:c.n===1&&c.first===t.abbr&&season.rec[season.user].w>6?nw(c.w0||0):''};
  if(R){const r=season.rec[season.user];Object.assign(v,{o:R.opp,us:R.us,them:R.them,s:`${Math.max(R.us,R.them)}-${Math.min(R.us,R.them)}`,line:qline(d),td:(d.ptd||0)+(d.rtd||0),py:d.py||0,m:Math.abs(R.us-R.them),at:R.home?t.city:R.opp,beat:pick(R.win?['beat','gets past','takes down']:['falls to','loses to']),a:Math.max(R.us,R.them)>=80&&Math.max(R.us,R.them)<90?'an':'a',res:R.win?'win':'loss',vs:R.win?'over':'to',mood:pick(SAY[R.win?'moodG':'moodB'])})}return v}
const D_=q=>GM?D(q):{};
const RES=(v,R)=>({...v,res:R.po?(R.win?'still playing':'going home'):recStr(season.user)});
/** read the game once. H is every story in it, each with how much it matters */
function read(R){const s=yr(),c=C(),u=GM.u,q=u.QB,qd=D(q),f=clamp((qd.pa||0)/33,.55,1.4),H=[],add=(k,w,v,o)=>H.push({k,w,v:v||{},...o}),n=ln(q);
  const MN=SL.map(k=>({k,q:u[k]})).filter(x=>x.q).map(x=>{const d=D(x.q);return{...x,d,n:x.q.name,l:ln(x.q),tg:d.tg||0,rec:d.rec||0,yd:d.cy||0,td:d.ctd||0,ry:d.ry||0}});
  const B=m=>{const p=m.q,L=s.g[m.n]||[],y=MN.filter(z=>z!==m&&z.rec).sort((a,b)=>b.yd-a.yd)[0],i=+m.k[2],o=i>1?MN.find(z=>z.k==='WR'+(i-1)):null,ct=sum(L,4),cc=sum(L,2);return{x:m.l,xf:m.n,g:got(m.rec,m.yd,m.td),cy:m.yd,role:ROLE[m.k],num:p.num,age:p.age,h:String(p.home||'').split(',')[0],u:o?o.l:'',uf:o?o.n:'',ua:o?o.q.age:'',sT:L.length>1&&cc?got(cc,sum(L,3),ct):'',ctd:ct,tdw:nw(ct),l3:sum(L.slice(-3),3),u3:o?sum((s.g[o.n]||[]).slice(-3),3):'',y:y?y.l:'',yg:y?got(y.rec,y.yd,y.td):'',tg:m.tg===0?'zero times':m.tg===1?'once':m.tg===2?'twice':nw(m.tg)+' times',tgc:m.tg===0?'no throws went his way all day':m.tg===1?'one throw went his way all day':`${nw(m.tg)} throws went his way all day`,tgn:nw(m.tg),crn:m.rec===1?'once':nw(m.rec)+' times',cro:`${m.rec} for ${m.tg}`,ry:m.ry,nk:p.nick||'',pos:PN[p.pos]}};
  for(const m of MN)(s.g[m.n]||(s.g[m.n]=[])).push([R.wk,m.tg,m.rec,m.yd,m.td]);
  for(const m of MN)if(m.k==='RB'&&m.ry>=75)s.kn[m.n]=1;
  const big=m=>m.k==='RB'?m.yd>=70*f:m.yd>=82*f&&m.rec>1||m.rec>=4&&m.yd>=38&&(qd.pa||0)<20||m.td&&m.yd>=46*f||m.td>=2;
  const known=m=>s.kn[m.n]||m.q.nick||!m.q.role&&(m.q.ovr>=82||m.k==='WR1'&&m.q.ovr>=77||m.k==='RB'&&m.q.ovr>=78);
  const rk=season.teams.flatMap((t,i)=>['WR1','WR2','WR3','TE'].map(k=>t.roster[k])).concat(MN.filter(m=>m.k!=='RB').map(m=>m.q)).filter((x,i,a)=>x&&a.indexOf(x)===i).sort((a,b)=>(b.s.cy||0)-(a.s.cy||0)),won=(R.pl||[]).find(x=>x.cat==='win'&&x.w);let hot=null;
  for(const m of MN){const L=s.g[m.n],v=B(m),G=big(m),kn=known(m),lv=s.lv[m.n]||0,tl=s.told[m.n]||(s.told[m.n]={}),o={m},rook=m.q.hg&&m.q.rk===season.year;
    if(G&&kn&&m.k!=='RB'&&s.cold[m.n]&&!tl.cb){tl.cb=1;add('cb',9.5,v,o)}
    else if(G&&rook&&!tl.rk){tl.rk=1;s.lv[m.n]=Math.max(1,lv);add('rook',11,{...v,rd:m.q.dr},o)}
    else if(G&&!kn){const l=Math.min(3,lv+1);if(lv<3){s.lv[m.n]=l;add('hid'+l,12-l*.6,v,o);if(l===3)s.kn[m.n]=1}}
    else if(G&&m.k!=='RB')add('star',(tl.st===R.wk-1?3:5)+Math.min(3,m.yd/60)+m.td*.5,v,o),tl.st=R.wk;
    else if(lv>=2&&m.rec<=1&&!tl.q){tl.q=1;add('hidq',5.5,v,o)}
    if(m.td&&m.k!=='RB'){const ms=[12,10,8,6,5,4,3].find(z=>v.ctd>=z);if(ms&&(tl.c||0)<ms){tl.c=ms;add('conn',8+ms*.2,v,o)}else if(!s.ev[n+'>'+m.n]&&L.length>2&&!(G&&!kn))add('first',4.5,v,o);s.ev[n+'>'+m.n]=1}
    if(L.length>=3&&L.slice(-3).every(x=>x[4]||x[3]>=48*f)&&(R.wk-(tl.s??-9))>=5&&m.k!=='RB'){tl.s=R.wk;add('conn3',7,v,o)}
    if(won&&won.w===m.l)add('win',11,v,o);const t3=(R.ps&&R.ps.t3||{})[m.l]||0;if(t3>=3||t3===2&&(qd.pa||0)<22)add('third',6.5,{...v,t3:nw(t3)},o);
    if(m.k==='WR1'&&!m.q.role&&(qd.pa||0)>=10&&m.tg<=((qd.pa||0)<20?1:2)&&m.rec<=1){const pv=L[L.length-2];add(pv&&pv[1]<=3&&pv[2]<=1?'coldw':'cold',7,v,o)}
    if(m.tg>=5&&m.rec/m.tg<=.34&&m.k!=='RB')add('off',5,v,o);
    if(m.yd>=70*f&&m.yd>(qd.py||0)*.55&&(qd.pc||0)>=6)add('lean',4.5,{...v,py:qd.py},o);
    if(m.k==='RB'&&m.ry>=90&&since(s,'run')>=3){mark(s,'run');add('run',6+m.ry/50,v,o)}
    const i=rk.indexOf(m.q);if(R.wk>=4&&!R.po&&i>=0&&i<6&&(tl.r==null||i<tl.r)&&G){tl.r=i;add('rank',7.5-i*.3,{...v,rk:i?th(i+1):'first'},o)}
    const gp=L.length,pace=gp?Math.round(sum(L,3)/gp*17/10)*10:0;if(R.wk>=6&&!R.po&&gp>=5&&!tl.p&&pace>=(kn?1300:1000)){tl.p=1;add('pace',6,{...v,pc:pace.toLocaleString('en-US')},o)}
    if(m.k!=='RB'&&(!hot||v.l3>hot.v.l3))hot={m,v}}
  const WR=MN.filter(m=>m.k!=='RB'&&big(m)).sort((a,b)=>b.yd-a.yd);if(WR.length>1)add('duo',7,{...B(WR[0]),y:WR[1].l,yg:got(WR[1].rec,WR[1].yd,WR[1].td)},{m:WR[0]});
  const ct=MN.filter(m=>m.rec>=2).sort((a,b)=>b.rec-a.rec);if(ct.length>=4&&!WR.length&&R.win)add('spread',4.5,{lst:ct.slice(0,4).map(m=>m.l).join(', ').replace(/, ([^,]*)$/,' and $1')});
  // two receivers you manage, and the one behind is playing better. You decide who starts
  {const b=s.bat;if(b){const x=MN.find(m=>m.n===b.x),o=MN.find(m=>m.n===b.u);if(!x||!o||+x.k[2]!==+o.k[2]+1)s.bat=null;else if(big(o)&&o.yd>x.yd){add('ans',9,{...B(x),ug:got(o.rec,o.yd,o.td)},{m:o});s.bat=null}}
   if(!s.bat&&since(s,'bat')>=5)for(const k of['WR3','WR2']){const x=MN.find(m=>m.k===k),o=MN.find(m=>m.k==='WR'+(+k[2]-1));if(!x||!o||x.q.role||o.q.role)continue;const X=s.g[x.n].slice(-3),xd=sum(X,3),ud=sum(s.g[o.n].slice(-3),3);if(X.length>1&&xd>=60&&xd>ud*1.3&&x.yd>=o.yd){s.bat={x:x.n,u:o.n,xi:x.q.id,ui:o.q.id,w:season.week};mark(s,'bat');add('battle',9.5,B(x),{m:x});break}}}
  // defense and the kicker
  for(const k of['DE1','DE2','DT1','DT2','LB1','LB2','LB3','CB1','CB2','S1','S2']){const p=u[k];if(!p||p.role)continue;const d=D(p),tl=s.told[p.name]||(s.told[p.name]={}),v={x:ln(p),xf:p.name,age:p.age,nk:p.nick||'',pos:PN[p.pos],g:day(p,d),ks:p.s.sck||0,ki:pl(p.s.dint||0,'interception')},o={m:{l:v.x,n:p.name,q:p}},rook=p.hg&&p.rk===season.year;
    const G=(d.sck||0)>=2||(d.dint||0)>=1||(d.tkl||0)>=10;if(!G)continue;if(rook&&!tl.rk){tl.rk=1;add('rookd',10,{...v,rd:p.dr},o)}else if((d.sck||0)>=2)add('sack',6.5+d.sck,{...v,k:nw(d.sck)},o);else if(d.dint)add('pickd',6+d.dint*1.5+(p.s.dint>3?1:0),RES(v,R),o);else if((tl.tk??-9)<R.wk-3){tl.tk=R.wk;add('tackle',4.5,{...v,k:d.tkl},o)}}
  {const p=u.K,d=D(p);if(p&&R.win&&Math.abs(R.us-R.them)<=3&&(d.fgm||0)>=2)add('kick',8,{x:ln(p),fg:nw(d.fgm),m:nw(R.us-R.them)},{m:{l:ln(p),n:p.name,q:p}})}
  // a man you let go, on the other side
  for(const k in GM.o){const p=GM.o[k];if(!p||!(c.gone||[]).some(g=>g.name===p.name))continue;const d=D(p),g=day(p,d);if(!g)continue;if(!['QB','RB','WR','TE'].includes(p.pos)&&!((d.sck||0)>1||d.dint))continue;const bg=(d.cy||0)+(d.ry||0)>=70||(d.ctd||0)+(d.rtd||0)+(d.ptd||0)>1||(d.sck||0)>1||d.dint;add(bg?'ex':'exq',bg?11:8,{x:ln(p),g},{m:{l:ln(p),n:p.name,q:p}});break}
  // promises, injuries
  for(const v of R.vd||[]){const p=CAR.byId(v.id);if(p)add(v.k==='win'?(v.ok?'kepw':'brokw'):v.ok?'kept':'broke',9,{x:ln(p),xf:p.name,tch:v.got===1?'one':nw(v.got)},{m:{l:ln(p),n:p.name,q:p}})}
  for(const[id,w]of R.inj||[]){const p=CAR.byId(id);if(p&&CAR.stars(p.ovr)>=2.5)add('hurt',7+CAR.stars(p.ovr)+Math.min(3,w*.5),{x:ln(p),xf:p.name,wk:w===1?'a week':nw(w)+' weeks'},{m:{l:ln(p),n:p.name,q:p}})}
  for(const id of R.back||[]){const p=CAR.byId(id);if(p&&CAR.stars(p.ovr)>=3)add('back',6.5,{x:ln(p),xf:p.name},{m:{l:ln(p),n:p.name,q:p}})}
  const sad=c.stars.filter(p=>p.mor<30&&CAR.stars(p.ovr)>=2.5).sort((a,b)=>b.ovr-a.ovr)[0];if(sad&&since(s,'sad')>=5){const w=CAR.wants(sad).find(w=>!CAR.has(sad,w)),y=w&&{money:"he wants a better contract",deal:"he wants to know he's staying",win:"he's tired of losing",ball:"he wants the ball more",gym:"he hates the training room",coach:"he wants better coaching",region:"he misses home",fans:"the stadium's too quiet for him",mates:"he wants more help around him",rest:"the practices are wearing him out"}[w[0]];if(y){mark(s,'sad');add('sad',7.5,{x:ln(sad),xf:sad.name,why:y},{m:{l:ln(sad),n:sad.name,q:sad}})}}
  if(!H.some(h=>h.m)){const m=MN.filter(z=>z.k!=='RB'&&z.rec>1&&z.yd>=25).sort((a,b)=>b.yd-a.yd)[0];if(m)add('lead',6,B(m),{m})}
  team(R,s,qd,hot,add);return{H,hot,MN,qd}}
/** standings, the playoffs, who is next, and how you are doing */
function team(R,s,d,hot,add_){const c=C(),add=(k,w,v,o)=>add_(k,w,v,{team:1,...o}),me=season.user,wk=season.week,ok=season.phase==='regular'||R.reg,g=grade(d);s.last.unshift([g,R.win?1:0]);s.last.length=Math.min(s.last.length,4);
  const hv=hot?{x:hot.m.l}:{},r=season.rec[me];if(!ok||R.po)return;const Dv=lead(),pos=Dv.indexOf(me),oi=season.teams.findIndex(t=>t.abbr===R.oppA),or_=season.rec[oi],po=NEWS.race().po[me],P=x=>x>.985?'almost certain':x<.02?'almost nothing':Math.round(x*100)+' percent',gv={...hv,p1:P(po)};
  if(wk>=3&&s.pos!=null){if(pos===0&&s.pos>0&&R.win)add('up1',9.5);else if(pos>0&&s.pos===0&&!R.win)add('dn1',9)}
  if(wk>=5&&s.po!=null&&Math.abs(po-s.po)>=.1&&po>=s.po===R.win&&!R.tie)add(R.win?'poUp':'poDn',6+Math.abs(po-s.po)*14,{p0:P(s.po),p1:P(po)});s.pos=pos;s.po=po;
  if(or_&&wk>=4&&!R.tie){const w=or_.w-(R.win?0:1),l=or_.l-(R.win?1:0),x=w/Math.max(1,w+l);if(R.win&&x>=.62)add('good',7,{ol:`${w}-${l}`});if(!R.win&&x<=.34&&r.w>=r.l*.7)add('badl',7,{ol:`${w}-${l}`})}
  let sn=0;for(let i=wk-1;i>=0;i--){const g=((season.results||[])[i]||[]).find(x=>x.h===me||x.a===me);if(!g)continue;if(((g.h===me?g.hs-g.as:g.as-g.hs)>0)!==R.win)break;sn++}R.sn=sn;if(sn>=3&&since(s,'sn')>=3&&!R.tie){mark(s,'sn');add(R.win?'win3':'los3',7+sn*.2,{...gv,sn:nw(sn)})}
  const m=nextMatch();if(m){const n=m.h===me?m.a:m.h,N=T(n),cb=N.roster.CB1;if(wk>=6&&Dv.slice(0,2).includes(n)&&pos<2&&Math.abs(season.rec[n].w-r.w)<=1)add('show',9,{no:N.city,nr:recStr(n)});else if(hot&&!hot.m.q.role&&hot.v.l3>=90&&cb&&cb.ovr>=83&&since(s,'nx')>=3){mark(s,'nx');add('next',6.5,{...hv,no:N.city,cb:ln(cb)})}}
  if(wk>=5){const A=NEWS.awards('mvp'),i=A.findIndex(x=>x.t===me);if(i>=0&&i<5&&i<s.mv){const p=A[i].p,qb=p.pos==='QB';if(qb&&i===0)add('mvp1',10,{...hv,n:ln(p),m2:A[1].p.name});else if(qb)add('mvp',8-i*.3,{...hv,n:ln(p),mr:OR[i],m1:A[0].p.name});else add('mvpx',9-i*.3,{x:ln(p),pos:PN[p.pos],mr:OR[i]})}if(i>=0)s.mv=Math.min(s.mv,i)}
  if((d.pint||0)>=2)add('picks',6.5,{pkw:nw(d.pint)});const G=s.last.slice(0,3);if(G.length===3&&G.every(x=>x[0]>.62)&&since(s,'hot')>=5){mark(s,'hot');add('hot',7,hv)}
  const gl=c.goal;if(gl&&gl.w&&wk>=9&&!s.gd){const need=gl.w-r.w,left=season.schedule.length-wk,t=gl.t[0].toLowerCase()+gl.t.slice(1);if(need<=0){s.gd=1;add('goalD',8,{goal:t,gr:nw(left)})}else if(need<=3&&left>0&&need<=left&&since(s,'goal')>=3){mark(s,'goal');add('goalU',6.5,{goal:t,gl:nw(need),gr:nw(left)})}}
  if(c.fans<16&&!R.win&&wk>3&&since(s,'seat')>=5){mark(s,'seat');add('seat',8)}if(c.fans>80&&R.win&&since(s,'love')>=6){mark(s,'love');add('love',6.5,hv)}}
// ---------- stat cards ----------
const share=()=>{const s=S(),L=SL.map(k=>T().roster[k]).filter(Boolean).map(q=>[ln(q),sum((s.g||{})[q.name],2),sum((s.g||{})[q.name],3)]).filter(z=>z[1]).sort((a,b)=>b[2]-a[2]).slice(0,4);return L.length>2?{list:L.map((z,i)=>[z[0],String(z[1]),String(z[2]),i?0:1]),head:['','Catches','Yards']}:null};
const pair=()=>{const s=S(),b=s.bat,f=n=>SL.map(k=>T().roster[k]).find(q=>q&&q.name===n);if(!b)return null;const x=f(b.x),y=f(b.u);if(!x||!y)return null;const r=(t,i)=>[t,String(sum(s.g[b.x].slice(-3),i)),String(sum(s.g[b.u].slice(-3),i))];return{a:{n:x.name,fc:x.fc,age:x.age},b:{n:y.name,fc:y.fc,age:y.age},rows:[r('Catches, last 3 games',2),r('Yards',3),r('Touchdowns',4)]}};
function card(k,v){const g=season.week,go=(L,c)=>put('stat',pick(L),1.4,{card:c});if(season.phase!=='regular')return null;
  if(k==='who'){const c=g>2&&share();return c&&go([`Who ${v.n} is throwing to this season.`,`${v.n}'s favorites so far. ${c.list[0][0]} leads with ${c.list[0][2]} yards.`],c)}
  if(k==='div'){if(g<3)return null;const R=NEWS.race();return go([`The division after week ${g}, with everybody's playoff chances.`,`I played out the rest of the season 260 times. Here's how our division looks.`],{list:lead().map(i=>[T(i).city,recStr(i),pc(R.po[i]),i===season.user?1:0]),head:['','Record','Playoffs']})}
  if(k==='mvp'){if(g<5)return null;const A=NEWS.awards('mvp'),i=A.findIndex(x=>x.t===season.user),L=A.slice(0,3);if(i<0||i>9)return null;if(i>2)L.push(A[i]);return go([`The MVP race after week ${g}. ${ln(A[i].p)} is ${i?th(i+1):'in front'}.`],{list:L.map(x=>[x.p.name,recStr(x.t),pc(x.pr),x.t===season.user?1:0]),head:['','Record','Chance']})}
  if(k==='odds'){const m=nextMatch();if(!m)return null;const h=m.h===season.user,o=h?m.a:m.h,p=Math.round(NEWS.pw(season.user,o,h)*100);return go([`Next up for ${v.c}: ${h?'home against':'a trip to'} ${T(o).city}. My model has it ${p} to ${100-p}.`],{split:[T().city,p,T(o).city,T().c1,T(o).c1]})}return null}
/** one true thing to say under a post about a play */
function fact(c,v){const s=S(),q=c.w&&SL.map(k=>GM.u[k]).find(x=>x&&ln(x)===c.w),me=GM.u.QB.s||{},V={...v,x:c.w||'',d:c.d||''};if(c.cat==='int')return[(me.pint||0)>1?`That's ${nw(me.pint)} interceptions this season`:`That's his first one this season. He's allowed`,line('fi',V)];if(!q)return[];const L=s.g[q.name]||[],t=sum(L,4),y=sum(L,3),o=[];if(L.length>1){if(t>1&&c.td)o.push(`That's ${nw(t)} touchdowns from ${v.n} to ${c.w} now`);if(y>90)o.push(pick([`${c.w} is up to ${y} yards this season`,`That puts ${c.w} at ${y} for the year`]))}o.push(line('fx',V));return o}
// ---------- after a game ----------
function after(R){if(!GM)return;PLAYS.wrap(R);const s=yr();R.box=box();const X=read(R),v=base(R);R.qb=GM.u.QB.name;R.g=grade(X.qd);R.d=X.qd;
  // the page shows the best five, no more than two about one man or about the standings, and the players come first
  const cnt={},o=[];for(const h of X.H.map(h=>({...h,z:h.w+Math.random()*1.2})).sort((a,b)=>b.z-a.z)){const k=h.team?'team':h.m?h.m.l:'all';if((cnt[k]||0)>=2)continue;cnt[k]=(cnt[k]||0)+1;o.push(h);if(o.length>=5)break}o.sort((a,b)=>(a.team?1:0)-(b.team?1:0)||b.z-a.z);
  R.say=write(R.po?'Playoffs':'Week '+(R.wk+1),()=>{put('dana',line('final',v)||`${v.c} ${R.us}, ${v.o} ${R.them}.`,1.4);
    if(season.champ===season.user){for(let i=0;i<4;i++)conv('yrT',{...v,x:(X.hot?X.hot.m.l:v.w)},3)}
    let n=0;for(const h of o){const ex=h.k==='battle'?{card:pair()}:null;if(conv(h.k,{...v,...h.v},1.2+Math.min(1.6,h.w/9),ex&&ex.card?ex:undefined))n++}
    const sk=[];for(let i=0;i<(n>3?1:2);i++){const y=PLAYS.one(R,i?(R.win?'rob':'riv'):'f',v,sk);if(!y)break;sk.push(y.c);const z=put(i?(R.win?'rob':'riv'):'fan',y.t,1.6),F=y.c&&y.c.cat?fact(y.c,v).filter(Boolean):[];if(F.length)z.re=shuffle(F).slice(0,Math.random()<.35?2:1).map(t=>({...person('fan'),t}))}
    if(!R.tie)conv(R.win?'coW':'coL',v,1.5);if(Math.random()<.35)conv(R.win?'rWin':'rLoss',v,1.1,{});
    if(Math.random()<.6)for(const k of shuffle(['who','mvp','div','odds']))if(s.lc!==k&&card(k,v)){s.lc=k;break}});
  delete R.d;R.find=null;
  // somebody you never picked is playing like one of your guys
  for(const k of SL.slice(0,4)){const p=GM.u[k];if(p&&p.role&&(s.lv[p.name]||0)>=2&&!(s.told[p.name]||{}).f){R.find=k;break}}GM=null}
// ---------- after one of your moves ----------
/** k: trade, cut, sign, draft, walk, deal, nick, found. Returns how many people posted */
function move(k,p,o={}){if(CAR.quiet||!C().cw&&C().n===0&&season.week<1)return 0;const s=yr(),st=CAR.stars(p.ovr),v={...base(),x:ln(p),xf:p.name,age:p.age,pos:PN[p.pos]||'player',sal:M(p.sal),rd:o.r||'',to:o.t||'',h:String(p.home||'').split(',')[0],best:(CAR.SK[p.best]||'').toLowerCase(),yrs:nw(p.yrs),ys:p.yrs===1?'':'s',nk:p.nick||'',g:o.g||''},key={trade:'mvTrade',cut:'mvCut',sign:'mvSign',draft:'mvDraft',walk:'mvWalk',deal:'mvDeal',nick:'nick',found:'found'}[k];
  const love=p.hg||p.nick||(p.yrsHere||0)>=3,n=k==='deal'||k==='walk'?(st>=3.5||love?1:0):k==='draft'?(o.r===1?4:2):k==='sign'?(st>=4?4:st>=3?2:1):k==='nick'?3:k==='found'?4:st>=3.5||love?5:st>=2.5?2:1;
  return write(now(),()=>{for(let i=0;i<n;i++)conv(key,v,1.3+st*.3)})}
function year(V){const c=C(),mv=V.mvp&&CAR.byId(V.mvp),v={...base(),rec:V.rec,x:mv?ln(mv):ln(c.stars.slice().sort((a,b)=>b.ovr-a.ovr)[0])};V.say=write('Season over',()=>{for(let i=0;i<5;i++)conv(V.d===4?'yrT':V.d>=1?'yrG':'yrB',v,2)})}
// ---------- drawing ----------
const kn=n=>n>=1000?(n/1000).toFixed(n<10000?1:0)+'K':String(n),sv=d=>`<svg viewBox="0 0 512 512" aria-hidden="true"><path d="${d}"/></svg>`,IC={r:'M88 176h232v-72l120 112-120 112v-72H160v88l-72-64z',c:'M256 84c106 0 180 62 180 142s-74 142-180 142c-18 0-36-2-52-6l-92 58 18-92c-34-26-54-60-54-102 0-80 74-142 180-142z'};
const av=(x,cl='')=>{const c=CAST[x.c];return c&&c.ic?`<span class="av ic_ ${cl}">${NEWS.ic(c.ic)}</span>`:`<span class="av ${cl}">${NEWS.face({fc:c?c.fc:x.fc,age:c?c.age:24+hashS(x.h||x.n)%9,name:x.n})}</span>`};
const cd=c=>c.rows?`<div class="cd cmp"><p class="cd-f">${NEWS.face(c.a)}<b>${esc(ln({name:c.a.n}))}</b><i></i><b>${esc(ln({name:c.b.n}))}</b>${NEWS.face(c.b)}</p>${c.rows.map(r=>`<p><b>${esc(r[1])}</b><span>${esc(r[0])}</span><b>${esc(r[2])}</b></p>`).join('')}</div>`:c.list?`<div class="cd ls"><p class="h">${c.head.map(h=>`<span>${h}</span>`).join('')}</p>${c.list.map(r=>`<p class="${r[3]?'me':''}"><b>${esc(r[0])}</b><span>${esc(r[1])}</span><span>${esc(r[2])}</span></p>`).join('')}</div>`:c.split?`<div class="cd sp"><p><b>${esc(c.split[0])} ${c.split[1]}%</b><b>${100-c.split[1]}% ${esc(c.split[2])}</b></p><span style="--w:${c.split[1]}%;--a:${c.split[3]};--b:${c.split[4]}"></span></div>`:'';
const post=x=>`<article class="tw p-${x.c}">${av(x)}<div><p class="tw-h"><b>${esc(x.n)}</b><em>${esc(x.d||'')}</em></p><p class="tw-t">${esc(x.t)}</p>${x.card?cd(x.card):''}<p class="tw-f"><span>${sv(IC.c)}${kn(x.q)}</span><span>${sv(IC.r)}${kn(x.r)}</span><span class="hrt">${NEWS.ic('heart')}${kn(x.l)}</span></p>${x.re&&x.re.length?`<div class="res">${x.re.map(y=>`<div class="re">${av(y,'sm')}<p><b>${esc(y.n)}</b>${esc(y.t)}</p></div>`).join('')}</div>`:''}</div></article>`;
const html=n=>{const L=S().feed.slice(0,n||60);return`<div class="twl">${L.length?L.map(post).join(''):'<p class="tw-0">Nobody is talking yet. Give them a game to talk about.</p>'}</div>`};
return{kick,after,move,year,html,post,take,line,S,yr,list:()=>S().feed,sum}})();
