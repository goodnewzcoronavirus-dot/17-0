const $=s=>document.querySelector(s);
const rnd=(a,b)=>a+Math.random()*(b-a);
const ri=(a,b)=>Math.floor(rnd(a,b+1));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const pick=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function gauss(m,s){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return m+s*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function wpick(arr){let s=0;for(const a of arr)s+=a[1];let r=Math.random()*s;for(const a of arr){r-=a[1];if(r<=0)return a[0]}return arr[arr.length-1][0]}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function nearest(arr,p){let b=null,bd=1e9;for(const e of arr){const d=dist(e,p);if(d<bd){bd=d;b=e}}return b}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HTAVG={QB:75,RB:70,WR:73,TE:77,OL:77,DL:76,LB:74,CB:71,S:72,K:73,P:74};
let HTMAP=null;
let HTMAPK=null;
function dataHt(name){if(!DATA||!DATA.players)return null;if(HTMAPK!==DATA){HTMAPK=DATA;HTMAP=new Map();for(const q of DATA.players)if(q.ht)HTMAP.set(q.name,q.ht)}return HTMAP.get(name)||null}
function phys(p,pos){if(!p)return{ht:72,jmp:70};if(p._ph)return p._ph;const n=p.name||p.n||'x',g=pos||p.pos||'WR',avg=HTAVG[g]||73;
  const ht=p.ht||dataHt(n)||Math.round(avg+(hs32(n+'ht')-.5)*5.5),spd=Rt(p,'spd'),agi=p.r&&p.r.agi!=null?p.r.agi:spd;
  const jmp=p.jmp||clamp(Math.round(agi*.4+spd*.35+(ht-avg)*1.2+18+(hs32(n+'jp')-.5)*16),45,99);
  const o={ht,jmp};try{Object.defineProperty(p,'_ph',{value:o,enumerable:false,configurable:true})}catch(e){}return o}
function parseHt(v){if(v==null)return null;if(typeof v==='number')return v>40&&v<96?Math.round(v):v>150&&v<230?Math.round(v/2.54):null;const s=String(v),m=s.match(/(\d)\s*['\-ft ]+\s*(\d{1,2})/);if(m)return +m[1]*12+ +m[2];const n=parseFloat(s);return isFinite(n)?parseHt(n):null}
const sgm=x=>1/(1+Math.exp(-x));
const nm=p=>{const s=p.name.trim().split(/\s+/);return s.length>1?s[0][0]+'. '+s.slice(1).join(' '):s[0]};
const stat=(p,k,n=1)=>{(p.s||(p.s={}))[k]=((p.s[k])||0)+n;try{if(G){const m=G.gst||(G.gst=new Map());let o=m.get(p);if(!o)m.set(p,o={});o[k]=(o[k]||0)+n}}catch(e){}};
const gs=(p,k)=>(p.s&&p.s[k])||0;
const fmtClock=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const ORD=['1st','2nd','3rd','4th'];
const TEAM_BASE=[
["Boston","Lobsters","BOS","#c8102e","#f2e6c9",0,0],["New York","Skylines","NYC","#1c3f94","#c0c5ce",0,0],["Philadelphia","Bells","PHI","#6b3fa0","#f4c430",0,0],["Baltimore","Crabs","BAL","#e86a1c","#1d2a44",0,0],
["Miami","Flamingos","MIA","#ff7eb6","#0b5e5a",0,1],["Atlanta","Firebirds","ATL","#d62828","#1a1a1a",0,1],["Charlotte","Pines","CHA","#1f6f43","#e8d9a8",0,1],["Tampa","Mantas","TPA","#0c6e8c","#ffb703",0,1],
["Pittsburgh","Forge","PIT","#2b2b2b","#f2a900",0,2],["Cleveland","Rockers","CLE","#8a1538","#e5e5e5",0,2],["Detroit","Motors","DET","#3a6ea5","#e8e8e8",0,2],["Chicago","Gusts","CHI","#0a2342","#e63946",0,2],
["Nashville","Fiddlers","NSH","#b5651d","#f1e3c6",0,3],["New Orleans","Krewe","NOL","#5b2a86","#2ec4b6",0,3],["Memphis","Blues","MEM","#2541b2","#f7d488",0,3],["Houston","Wildcatters","HOU","#9b2226","#e9d8a6",0,3],
["Seattle","Orcas","SEA","#0b3c49","#7ae7c7",1,0],["Portland","Lumberjacks","POR","#7a4a1f","#d4e09b",1,0],["San Francisco","Fog","SFO","#7d8798","#d90429",1,0],["Oakland","Redwoods","OAK","#7f1d1d","#c7d59f",1,0],
["Los Angeles","Stars","LAX","#14213d","#fca311",1,1],["San Diego","Surf","SDG","#0094c6","#fff3b0",1,1],["Las Vegas","High Rollers","LVG","#1a1a1a","#c9a227",1,1],["Phoenix","Scorpions","PHX","#c1440e","#2d1e2f",1,1],
["Denver","Peaks","DEN","#264653","#e9c46a",1,2],["Salt Lake","Summit","SLC","#4361ee","#f8f9fa",1,2],["Dallas","Wranglers","DAL","#bc6c25","#283618",1,2],["Oklahoma City","Twisters","OKC","#6a4c93","#b8e04a",1,2],
["Kansas City","Smoke","KCY","#495057","#ff7a33",1,3],["Minnesota","Loons","MIN","#14532d","#f1faee",1,3],["St. Louis","Arches","STL","#9aa3ad","#003566",1,3],["Omaha","Stampede","OMA","#9d0208","#ffba08",1,3]];
const CONF=["Coastal","Frontier"];
const DIV=["North","South","East","West"];
const ROUNDS=["Wild Card","Divisional","Conference Final","Grand Bowl"];
const FIRST=['Marcus','Devon','Tyler','Jalen','Caleb','Dante','Elijah','Isaiah','Jordan','Malik','Trey','Cole','Brock','Austin','Darius','Xavier','Nolan','Reggie','Terrence','Wes','Quinn','Zeke','Hunter','Bryce','Andre','Mason','Logan','Kendall','Omar','Rashad','Silas','Grant','Damon','Corey','Levi','Micah','Jace','Tobias','Desmond','Rory','Amari','Keon','Luca','Mateo','Cyrus','Tariq','Emmett','Garrett','Jamal','Owen'];
const LAST=['Whitaker','Okafor','Brennan','Castillo','Holloway','Pruitt','Vance','Mercer','Delgado','Ashford','Kincaid','Draper','Fontaine','Rollins','Thorne','Bishop','Calloway','Sutton','Abernathy','Okoye','Lindqvist','Barrow','Radcliffe','Marsh','Pemberton','Quarles','Strickland','Tillman','Ventura','Wakefield','Yardley','Garrity','Huxley','Jessup','Kowalski','Mendez','Nakamura','Osei','Sorensen','Trujillo','Achebe','Blackwood','Corrigan','Dunleavy','Ellery','Fairbanks','Gentry','Hargrove','Iverson','Juarez'];
const POS=[['QB','QB',[1,19],70],['RB','RB',[20,39],86],['WR1','WR',[10,19],89],['WR2','WR',[80,89],87],['WR3','WR',[10,19],86],['TE','TE',[80,89],76],
['LT','OL',[60,79],55],['LG','OL',[60,79],53],['C','OL',[60,79],53],['RG','OL',[60,79],53],['RT','OL',[60,79],55],
['DE1','DL',[90,99],75],['DT1','DL',[90,99],61],['DT2','DL',[90,99],61],['DE2','DL',[90,99],75],['LB1','LB',[40,59],79],['LB2','LB',[40,59],77],['LB3','LB',[40,59],79],
['CB1','CB',[20,39],90],['CB2','CB',[20,39],89],['S1','S',[20,49],85],['S2','S',[20,49],85],['K','K',[1,9],50],['P','P',[1,9],50]];
const OFFK=['QB','RB','WR1','WR2','WR3','TE','LT','LG','C','RG','RT'];
const DEFK=['DE1','DT1','DT2','DE2','LB1','LB2','LB3','CB1','CB2','S1','S2'];
const RSET={QB:['arm','acc','poc','spd'],RB:['spd','agi','str','hnd'],WR:['spd','agi','hnd','rte'],TE:['spd','str','hnd','blk'],OL:['str','pbk','rbk','agi'],DL:['str','prs','agi','tak'],LB:['spd','tak','cov','str'],CB:['spd','cov','agi','hnd'],S:['spd','cov','tak','hnd'],K:['pwr','kac'],P:['pwr','kac']};
const RW={QB:{arm:.3,acc:.4,poc:.2,spd:.1},RB:{spd:.35,agi:.3,str:.2,hnd:.15},WR:{spd:.3,agi:.15,hnd:.3,rte:.25},TE:{spd:.2,str:.2,hnd:.3,blk:.3},OL:{str:.3,pbk:.35,rbk:.3,agi:.05},DL:{str:.3,prs:.4,agi:.1,tak:.2},LB:{spd:.25,tak:.35,cov:.25,str:.15},CB:{spd:.35,cov:.4,agi:.15,hnd:.1},S:{spd:.3,cov:.35,tak:.25,hnd:.1},K:{pwr:.5,kac:.5},P:{pwr:.5,kac:.5}};
function ovrFrom(pos,r){let s=0;for(const [k,w] of Object.entries(RW[pos]))s+=(r[k]??60)*w;return Math.round(s)}
function makeRatings(pos,ovr){const r={};for(const k of RSET[pos])r[k]=clamp(ovr+ri(-9,9),35,99);const sh=ovr-ovrFrom(pos,r);for(const k of RSET[pos])r[k]=clamp(r[k]+sh,35,99);return r}
const Rt=(p,k)=>(p&&p.r&&p.r[k]!=null)?p.r[k]:k==='spd'?(p?p.spd:70):(p?p.ovr:70);
const rf=v=>clamp((v-60)/40,0,1.2);
// yards a second. Among the fast men ten points is a full yard a second, so you see it: he runs away from you or he does not
const runV=v=>v>=70?7.05+(v-70)*.098:7.05-(70-v)*.036;
const NEWAB={
 truck:{n:'Truck Stick',i:'\u270A',g:'Ball carrier',fx:'Any stiff arm on a tackler launches him into the sky.'},
 ankle:{n:'Ankle Breaker',i:'\u21AF',g:'Ball carrier',fx:'Any juke on a tackler drops him and everyone close.'},
 superman:{n:'Superman',i:'\u2934',g:'Ball carrier',fx:'Any hurdle flies over the tackler for 3 extra yards.'},
 matrix:{n:'Matrix',i:'\u21BB',g:'Ball carrier',fx:'Any spin dodges the tackler and the next one too.'},
 clone:{n:'Shadow Clone',i:'\u{1F465}',g:'Ball carrier',fx:'A juke 5+ yards past the line splits off a clone the defense chases.'},
 afterburner:{n:'Afterburner',i:'\u{1F525}',g:'Ball carrier',fx:'In open field, nobody within 5 yards, he rockets off 35% faster.'},
 shockwave:{n:'Shockwave',i:'\u{1F4A5}',g:'Ball carrier',fx:'A stiff arm with 2+ defenders close knocks them all down.'},
 pinball:{n:'Pinball',i:'\u{1F3B1}',g:'Ball carrier',fx:'Bounces off the first tackle attempt on every carry.'},
 glitchstep:{n:'Glitch Step',i:'\u25A3',g:'Ball carrier',fx:'A juke with 2+ defenders close teleports him past them.'},
 moss:{n:'Moss',i:'\u2B06',g:'Receiver',fx:'Wins any contested catch 15+ yards downfield.'},
 spidey:{n:'Spider-Man',i:'\u{1F578}\uFE0F',g:'Receiver',fx:'Snags off-target and contested throws one-handed.'},
 toetap:{n:'Toe Tap',i:'\u{1F45F}',g:'Receiver',fx:'Sideline catches always stay in bounds, even slightly out.'},
 glitchroute:{n:'Glitch Route',i:'\u{1F4F6}',g:'Receiver',fx:'Every route break (or 9 yards into a straight route) glitches nearby defenders.'},
 laser:{n:'Laser Cannon',i:'\u26A1',g:'Quarterback',fx:'Every bullet 8+ yards is a laser: faster, and can never be picked off.'},
 houdini:{n:'Houdini',i:'\u{1FA84}',g:'Quarterback',fx:'Escapes the first sack of each half in a puff of smoke.'},
 moonball:{n:'Moonball',i:'\u{1F319}',g:'Quarterback',fx:'Every lob 20+ yards comes down perfect. Cannot be intercepted.'},
 pancake:{n:'Pancake',i:'\u{1F95E}',g:'Lineman',fx:'Flattens his man on the first block of every run play.'},
 x_train:{n:'Freight Train',i:'\u{1F682}',g:'X-Factor',x:1,k:'run',fx:'The first tacklers on every carry bounce off his train.'},
 x_quake:{n:'Earthquake',i:'\u{1F30B}',g:'X-Factor',x:1,k:'run',fx:'Every carry starts with a quake that drops the defenders in front of him.'},
 x_warp:{n:'Warp Gate',i:'\u{1F300}',g:'X-Factor',x:1,k:'route',fx:'His route break warps him 7 yards downfield, wide open.'},
 x_seeker:{n:'Heat Seeker',i:'\u{1F680}',g:'X-Factor',x:1,k:'target',fx:'Every throw to him homes in like a missile. Guaranteed catch.'},
 x_wreck:{n:'Wrecking Ball',i:'\u26AB',g:'X-Factor',x:1,k:'target',fx:'Every throw to him swings a wrecking ball through the defenders near him.'},
 x_timestop:{n:'Time Stop',i:'\u23F1\uFE0F',g:'X-Factor',x:1,k:'pocket',fx:'Hold the ball 2 seconds in the pocket and the defense freezes for 2 seconds.'},
 x_orbital:{n:'Orbital Strike',i:'\u{1F6F0}\uFE0F',g:'X-Factor',x:1,k:'throw',fx:'Every throw of 15+ yards is beamed down from space. Guaranteed catch.'},
 x_wall:{n:'The Wall',i:'\u{1F9F1}',g:'X-Factor',x:1,k:'snap',fx:'On pass plays a brick wall rises and no rusher gets through for 3 seconds.'}};
const abFor=()=>null;
const xfFor=()=>null;
const XF_START=99;
const ABDEF={
 juke:{n:'Juke',d:'Every ball carrier can juke. AGI decides how often it works.',mv:1},spin:{n:'Spin',d:'Every ball carrier can spin. AGI decides how often it works.',mv:1},hurdle:{n:'Hurdle',d:'Every ball carrier can hurdle. SPD and AGI decide how often it works.',mv:1},stiff:{n:'Stiff arm',d:'Every ball carrier can stiff arm. STR decides how often it works.',mv:1},
 ankle:{n:'Ankle Breaker',d:'AGI 88+. Elite juke that drops defenders with a slow-motion highlight.'},matrix:{n:'Matrix Spin',d:'AGI 91+. Slow-motion spin defenders cannot touch.'},superman:{n:'Superman',d:'SPD 92+ and AGI 85+. Front-flip hurdle.'},truck:{n:'Truck Stick',d:'STR 88+. Stiff arm launches defenders.'},
 onehand:{n:'One-Hander',d:'HND 88+. Bigger green window and one-handed grabs.'},burner:{n:'Burner',d:'SPD 93+. Extra top speed.'},cannon:{n:'Cannon',d:'ARM 90+. Longer, faster throws.'},dime:{n:'Dime Dropper',d:'ACC 88+. Tighter throws and a bigger green window.'},escape:{n:'Escape Artist',d:'POC 85+ and SPD 75+. Spins out of the first sack each game.'},
 edge:{n:'Edge Threat',d:'PRS 88+. Beats blockers much faster.'},lockdown:{n:'Lockdown',d:'COV 90+. Sticks to receivers.'},ballhawk:{n:'Ballhawk',d:'HND 85+ on defense. More interceptions.'},enforcer:{n:'Enforcer',d:'TAK 88+. Big hits happen more often.'},bigleg:{n:'Big Leg',d:'PWR 92+. Longer field goal range.'}};
function abilities(){return ['juke','spin','hurdle','stiff']}
const fullR=(pos,p)=>p.r||(p.r=makeRatings(pos,p.ovr));
const SIGBASE={ankle:'juke',matrix:'spin',superman:'hurdle',truck:'stiff',onehand:null};
function ensureSig(){}
const DKEY='gridiron_data_v1';
let DATA=null;
const FICT=TEAM_BASE.map(t=>t.slice());
function loadData(){try{const s=localStorage.getItem(DKEY);DATA=s?JSON.parse(s):null}catch(e){DATA=null}}
function applyData(){TEAM_BASE.length=0;if(DATA&&DATA.teams&&DATA.teams.length>=2)TEAM_BASE.push(...(()=>{const L='BAL CIN CLE PIT,HOU IND JAX TEN,BUF MIA NE NYJ,DEN KC LV LAC,CHI DET GB MIN,ATL CAR NO TB,DAL NYG PHI WSH,ARI LAR SF SEA'.split(',').map(x=>x.split(' ')),W=t=>L.findIndex(x=>x.includes(t.abbr)),all=DATA.teams.length===32&&DATA.teams.every(t=>W(t)>=0);return DATA.teams.map((t,i)=>[t.city,t.name,t.abbr,t.c1,t.c2,t.conf??(all?W(t)>>2:i<16?0:1),t.div??(all?W(t)&3:Math.floor(i/4)%4)])})());else TEAM_BASE.push(...FICT.map(t=>t.slice()));if(typeof buildSolos==='function')buildSolos();if(typeof portCache!=='undefined')portCache.clear()}
const flat=(o,pre='',out={})=>{if(!o||typeof o!=='object')return out;for(const [k,v] of Object.entries(o)){const kk=(pre+k).toLowerCase().replace(/[^a-z0-9]/g,'');if(v&&typeof v==='object'&&!Array.isArray(v))flat(v,kk,out);else if(typeof v==='number'||(typeof v==='string'&&v.trim()!==''&&!isNaN(+v)))out[kk]=+v}return out};
function normPos(p){p=String(p||'').toUpperCase().replace(/[^A-Z]/g,'');
  if(p==='QB')return'QB';if(['RB','HB','FB','TB'].includes(p))return'RB';if(['WR','FL','SE'].includes(p))return'WR';if(p==='TE')return'TE';
  if(['OL','OT','T','G','OG','C','LT','RT','LG','RG','IOL'].includes(p))return'OL';if(['DL','DE','DT','NT','EDGE','IDL'].includes(p))return'DL';
  if(['LB','ILB','OLB','MLB','WLB','SLB'].includes(p))return'LB';if(['CB','DB','NB'].includes(p))return'CB';if(['S','FS','SS','SAF'].includes(p))return'S';if(['K','PK'].includes(p))return'K';if(p==='P')return'P';return null}
const RALIAS={spd:['spd','speed','spe'],str:['str','strength'],agi:['agi','agility','elusiveness','changeofdirection','cod'],hnd:['hnd','hands','catching','cth','catch','ballskills'],rte:['rte','routerunning','route','rr'],arm:['arm','throwpower','thp','armstrength'],acc:['acc','accuracy','throwaccuracy','tha'],poc:['poc','pocketpresence','poise','awareness','awr'],pbk:['pbk','passblock','passblocking'],rbk:['rbk','runblock','runblocking'],prs:['prs','passrush','powermoves','finessemoves'],tak:['tak','tackle','tackling'],cov:['cov','coverage','mancoverage','zonecoverage'],blk:['blk','block','blocking'],pwr:['pwr','kickpower','kpw'],kac:['kac','kickaccuracy']};
const PAL=[['#0b3c49','#7ae7c7'],['#7f1d1d','#e9d8a6'],['#1c3f94','#f2c94c'],['#14532d','#f1faee'],['#5b2a86','#2ec4b6'],['#c1440e','#2d1e2f'],['#264653','#e9c46a'],['#2b2b2b','#f2a900']];
function hex(v){if(!v)return null;v=String(v).trim();if(!v.startsWith('#'))v='#'+v;return/^#[0-9a-fA-F]{6}$/.test(v)?v.toLowerCase():null}
const STARTERS={QB:32,RB:40,WR:96,TE:40,OL:160,DL:128,LB:96,CB:72,S:64,K:32,P:32};
const hs32=str=>{let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0)/4294967296};
const sv=(s,...k)=>{for(const x of k)if(s[x]!=null&&isFinite(s[x]))return+s[x];return 0};
const PROD={QB:s=>{const y=sv(s,'passingyards');if(!y)return null;const att=sv(s,'passingattempts','passattempts','attempts'),cmp=sv(s,'completions','passingcompletions'),td=sv(s,'passingtouchdowns'),int=sv(s,'interceptionsthrown','interceptions');
   let v=y/40+td*4-int*3+sv(s,'rushingyards')/25+sv(s,'rushingtouchdowns')*3;if(att>=120){v+=(y/att-6.8)*28+(cmp/att*100-63)*1.1+((td-int)/att*100)*3}const qbr=sv(s,'qbrating','passerrating','quarterbackrating');if(qbr)v+=(qbr-90)*.6;return v},
 RB:s=>{const ry=sv(s,'rushingyards'),cy=sv(s,'receivingyards');if(!ry&&!cy)return null;const car=sv(s,'rushingattempts','rushattempts','carries');let v=ry/10+cy/16+sv(s,'touchdowns','rushingtouchdowns')*4+sv(s,'receptions')*.4;
   if(car>=60)v+=(ry/car-4.3)*22;v-=sv(s,'fumbleslost')*3;return v},
 WR:s=>{const y=sv(s,'receivingyards');if(!y)return null;const rec=sv(s,'receptions'),tg=sv(s,'receivingtargets','targets');let v=y/10+rec*.5+sv(s,'touchdowns','receivingtouchdowns')*4;
   if(rec>=20)v+=(y/rec-12.5)*3.5;if(tg>=30)v+=(rec/tg*100-64)*.6;return v},
 TE:s=>{const y=sv(s,'receivingyards');if(!y)return null;const rec=sv(s,'receptions');let v=y/10+rec*.6+sv(s,'touchdowns','receivingtouchdowns')*4+8;if(rec>=15)v+=(y/rec-10.5)*3;return v},
 DL:s=>{const sk=sv(s,'sacks'),tk=sv(s,'tackles','totaltackles');if(!sk&&!tk)return null;return sk*6+tk*.45+sv(s,'passesdefended')*2+sv(s,'tacklesforloss')*1.8+sv(s,'qbhits')*1+sv(s,'fumblesforced','forcedfumbles')*4},
 LB:s=>{const tk=sv(s,'tackles','totaltackles'),sk=sv(s,'sacks');if(!tk&&!sk)return null;return tk*.5+sk*4+sv(s,'interceptions')*6+sv(s,'passesdefended')*1.5+sv(s,'tacklesforloss')*1.5+sv(s,'fumblesforced','forcedfumbles')*4},
 CB:s=>{const pd=sv(s,'passesdefended'),it=sv(s,'interceptions'),tk=sv(s,'tackles','totaltackles');if(!pd&&!it&&!tk)return null;return pd*3+it*7+tk*.2+sv(s,'interceptiontouchdowns','defensivetouchdowns')*6+sv(s,'fumblesforced','forcedfumbles')*3},
 S:s=>{const tk=sv(s,'tackles','totaltackles'),pd=sv(s,'passesdefended'),it=sv(s,'interceptions');if(!tk&&!pd&&!it)return null;return tk*.35+pd*2.5+it*7+sv(s,'fumblesforced','forcedfumbles')*3+sv(s,'sacks')*3},
 K:s=>{const m=sv(s,'fieldgoalsmade');if(!m)return null;const a=sv(s,'fieldgoalattempts','fieldgoalsattempted');return m+(a>=10?(m/a*100-82)*.5:0)+sv(s,'longfieldgoal','longestfieldgoal')/10}};
const FLAVOR={QB:[['acc','tdint',7],['arm','passingyards',6]],RB:[['hnd','receivingyards',7],['str','touchdowns',5],['agi','rushingyards',4]],WR:[['hnd','receptions',6],['rte','receivingyards',5]],TE:[['hnd','receivingyards',7]],DL:[['prs','sacks',8],['tak','tackles',5]],LB:[['tak','tackles',8],['cov','passesdefended',6]],CB:[['cov','passesdefended',7],['hnd','interceptions',7]],S:[['cov','passesdefended',6],['tak','tackles',5],['hnd','interceptions',6]],K:[['kac','fieldgoalsmade',6]]};
function rankOvr(r,S,N){const seg=[[.03,96,91],[.15,90,85],[.5,84,78],[1,77,72],[2,71,64]];let lo=0;for(const [f,hi,low] of seg){const end=S*f;if(r<end){const t=(r-lo)/Math.max(1,end-lo);return Math.round(hi-(hi-low)*t)}lo=end}return Math.max(52,Math.round(64-(r-2*S)/Math.max(1,N-2*S)*10))}
function estimate(players){
  const teamOff={};
  for(const p of players){if(!p.team)continue;const s=p.st;teamOff[p.team]=(teamOff[p.team]||0)+(p.pos==='QB'?(s.passingyards||0):0)+(p.pos==='RB'?(s.rushingyards||0):0)}
  const tv=Object.values(teamOff).sort((a,b)=>a-b),tPct=t=>tv.length>1?tv.indexOf(teamOff[t]??tv[0])/(tv.length-1):.5;
  for(const g of Object.keys(RSET)){
    const grp=players.filter(p=>p.pos===g);if(!grp.length)continue;
    const need=grp.filter(p=>p.ovr==null);
    if(g==='OL'||g==='P'){
      const byTeam={};for(const p of need)(byTeam[p.team||'-']=byTeam[p.team||'-']||[]).push(p);
      for(const [t,arr] of Object.entries(byTeam)){arr.sort((a,b)=>hs32(a.name)-hs32(b.name));const st=g==='OL'?5:1;
        arr.forEach((p,i)=>{p.ovr=i<st?Math.round(69+tPct(t)*13+(hs32(p.name+'x')-.5)*6):Math.round(52+hs32(p.name+'y')*14)})}
    }else if(PROD[g]){
      const sc=need.map(p=>[p,PROD[g](p.st)]),has=sc.filter(x=>x[1]!=null).sort((a,b)=>b[1]-a[1]);
      has.forEach(([p],r)=>{p.ovr=rankOvr(r,STARTERS[g],has.length)});
      for(const [p,v] of sc)if(v==null)p.ovr=Math.round(50+hs32(p.name)*12);
    }else for(const p of need)p.ovr=Math.round(55+hs32(p.name)*15);
    const fl=FLAVOR[g]||[],pct={};
    for(const [,sk] of fl){const val=p=>sk==='tdint'?((p.st.passingtouchdowns||0)+1)/((p.st.interceptionsthrown||0)+1):(p.st[sk]||0);const vals=grp.map(val).sort((a,b)=>a-b);pct[sk]=p=>vals.length>1?vals.lastIndexOf(val(p))/(vals.length-1):.5}
    for(const p of grp){
      const given=Object.keys(p.r).length?Object.assign({},p.r):null;
      const r=makeRatings(g,p.ovr);
      if(r.spd!=null)r.spd=clamp(Math.round(GRPSPD0[g]+(p.ovr-80)*.3+(hs32(p.name+'s')-.5)*12),40,99);
      if(!given&&p.st&&Object.keys(p.st).length)for(const [rk,sk,w] of fl)if(r[rk]!=null)r[rk]=clamp(Math.round(r[rk]+(pct[sk](p)-.5)*2*w),35,99);
      Object.assign(r,given||{});
      const keys=RSET[g].filter(k=>!(given&&given[k]!=null)&&k!=='spd'),sh=p.ovr-ovrFrom(g,r);
      if(keys.length)for(const k of keys)r[k]=clamp(r[k]+Math.round(sh*(1/(keys.reduce((s,k2)=>s+RW[g][k2],0)||1))),35,99);
      p.r=r;
    }
  }
  for(const p of players){const keep={};Object.entries(p.st).filter(([,v])=>v).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,6).forEach(([k,v])=>keep[k]=v);p.st=keep}
}
const GRPSPD0={QB:72,RB:88,WR:90,TE:79,OL:56,DL:68,LB:80,CB:91,S:87,K:50,P:50};
function importData(raw){
  const d=typeof raw==='string'?JSON.parse(raw):raw,arr=x=>Array.isArray(x)?x:x&&typeof x==='object'?Object.values(x):[];
  let tIn=arr(d.teams||d.Teams||d.franchises);if(!tIn.length&&typeof DATA!=='undefined'&&DATA&&DATA.teams)tIn=DATA.teams;const pIn=arr(d.players||d.Players||d.athletes||d.roster).concat(arr(d.throwbacks||d.legends).map(x=>Object.assign({},x,{throwback:true}))),sIn=arr(d.stats||d.statistics||d.playerStats);
  const teams=tIn.map((t,i)=>{const name=String(t.name||t.nickname||t.mascot||t.teamName||t.displayName||'Team '+(i+1)).trim(),city=String(t.city||t.location||t.market||t.region||'').trim();const id=String(t.id??t.teamId??t.abbr??t.abbreviation??name);const ab=String(t.abbr||t.abbreviation||t.code||t.shortName||name.slice(0,3)).toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4)||('T'+i);const pp=PAL[i%PAL.length];
    return{id,city,name:city&&name.startsWith(city)?name.slice(city.length).trim()||name:name,abbr:ab,c1:hex(t.c1||t.color||t.primaryColor||t.primary_color)||pp[0],c2:hex(t.c2||t.alternateColor||t.secondaryColor||t.secondary_color)||pp[1],conf:t.conf??null,div:t.div??null}});
  const tKey=new Map();for(const t of teams){tKey.set(t.id.toUpperCase(),t.abbr);tKey.set(t.abbr,t.abbr);tKey.set(t.name.toUpperCase(),t.abbr);tKey.set((t.city+' '+t.name).trim().toUpperCase(),t.abbr)}
  const statBy=new Map();for(const s of sIn){const id=String(s.playerId??s.player_id??s.id??s.name??'');if(id)statBy.set(id,flat(s))}
  const players=[];
  for(const p of pIn){
    const pos=normPos(p.pos||p.position?.abbreviation||p.position||p.positionAbbr);if(!pos)continue;
    const name=String(p.name||p.fullName||p.displayName||[p.firstName||p.first_name,p.lastName||p.last_name].filter(Boolean).join(' ')).trim();if(!name)continue;
    const tRaw=p.team?.abbreviation||p.team?.abbr||p.team?.id||p.team?.name||p.team||p.teamId||p.team_id||p.teamAbbr||'';const team=tKey.get(String(tRaw).toUpperCase())||null;
    const rr=flat(p.ratings||p.attributes||{}),r={};for(const [k,al] of Object.entries(RALIAS)){for(const a of al)if(rr[a]!=null){r[k]=clamp(Math.round(rr[a]),20,99);break}}
    const st=Object.assign({},flat(p.stats||p.statistics||{}),statBy.get(String(p.id??p.playerId??''))||statBy.get(name)||{});
    let ovr=+(p.ovr??p.overall??p.rating??p.overallRating);if(!(ovr>0))ovr=null;
    const ph0=p.headshot?.href||p.headshot||p.headshotUrl||p.photo||p.image||p.img||p.picture,photo=typeof ph0==='string'&&/^https?:\/\//.test(ph0)?ph0:undefined,celeb=typeof p.celebration==='string'?p.celebration.toLowerCase().trim():undefined;
    players.push({tb:!!(p.throwback||p.tb||p.legend),celeb,name,pos,team,num:+(p.number??p.jersey??p.jerseyNumber??p.uniformNumber)||null,ovr,r,st,ht:parseHt(p.height??p.ht??p.displayHeight)||undefined,photo});
  }
  estimate(players);
  if(teams.length<2)throw new Error('Need at least 2 teams.');if(!players.length)throw new Error('No players with recognizable positions were found.');
  return{teams,players,at:Date.now()};
}
function dataPlayers(team,pos){return DATA?DATA.players.filter(p=>(team==null||p.team===team)&&(pos==null||p.pos===pos)):[]}
let season=null;
let league=null;
let selTeam=-1;
const SAVE='gridiron_retro_v2',PSAVE='gridiron_player_v1'; // coach career, player career
function save(){if(save.off||season&&season.car&&CAR.quiet)return;try{localStorage.setItem(season&&season.pro?PSAVE:SAVE,JSON.stringify(season))}catch(e){}}
function load(){try{const s=localStorage.getItem(SAVE);return s?JSON.parse(s):null}catch(e){return null}}
const avg=(R,ks)=>ks.reduce((s,k)=>s+R[k].ovr,0)/ks.length;
function calcRatings(t){const R=t.roster;t.off=Math.round(R.QB.ovr*.32+avg(R,['WR1','WR2','WR3','TE'])*.25+avg(R,['LT','LG','C','RG','RT'])*.28+R.RB.ovr*.15);t.def=Math.round(avg(R,['DE1','DT1','DT2','DE2'])*.35+avg(R,['LB1','LB2','LB3'])*.25+avg(R,['CB1','CB2','S1','S2'])*.4)}
function makeTeam(b){
  const t={city:b[0],name:b[1],abbr:b[2],c1:b[3],c2:b[4],conf:b[5],div:b[6],roster:{}};
  const ob=ri(68,90),db=ri(68,90),used=new Set(),nums=new Set(),pool=(lgKind()==='current'?dataPlayers(b[2]):[]).slice().sort((x,y)=>y.ovr-x.ovr),taken=new Set();
  for(const [k,g,[a,z],sb] of POS){
    const dp=pool.find(p=>p.pos===g&&!taken.has(p));
    if(dp){taken.add(dp);t.roster[k]={name:dp.name,num:dp.num||ri(a,z),pos:g,ovr:dp.ovr,r:Object.assign({},dp.r),spd:dp.r.spd??clamp(sb+Math.round((dp.ovr-80)*.2),40,99),skin:hashS(dp.name)%5,st:dp.st};continue}
    let n;do{n=pick(FIRST)+' '+pick(LAST)}while(used.has(n));used.add(n);
    let num,tries=0;do{num=ri(a,z)}while(nums.has(num)&&tries++<40);nums.add(num);
    const base=OFFK.includes(k)?ob:DEFK.includes(k)?db:80;
    const ovr=clamp(base+ri(-8,8)+(k==='QB'?ri(-4,6):0),55,99),r=makeRatings(g,ovr);
    t.roster[k]={name:n,num,pos:g,ovr,r,spd:r.spd??clamp(sb+ri(-6,6)+Math.round((ovr-80)*.2),40,99),skin:ri(0,4)};
  }
  calcRatings(t);return t;
}
const makeLeague=()=>(TEAM_BASE.length===32&&lgKind()==='current'?TEAM_BASE:FICT).map(makeTeam);
function lgKind(){try{return localStorage.getItem('gridiron_league')||'current'}catch(e){return'current'}}
function makeSchedule(teams){
  const divs={};teams.forEach((t,i)=>{(divs[t.conf*4+t.div]=divs[t.conf*4+t.div]||[]).push(i)});
  for(const k in divs)shuffle(divs[k]);
  const weeks=[],rr=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
  for(let rep=0;rep<2;rep++)for(const r of rr){const wk=[];for(let k=0;k<8;k++)for(const [a,b] of r){const d=divs[k];wk.push(rep?[d[b],d[a]]:[d[a],d[b]])}weeks.push(wk)}
  const dvd=(A,B,r)=>{const wk=[];for(let i=0;i<4;i++){const a=A[i],b=B[(i+r)%4];wk.push((i+r)%2?[a,b]:[b,a])}return wk};
  const add=(pairs,rounds)=>{for(const r of rounds){const wk=[];for(const [x,y] of pairs)wk.push(...dvd(divs[x],divs[y],r));weeks.push(wk)}};
  const k=ri(0,3),k2=(k+2)%4,ic=kk=>[0,1,2,3].map(i=>[i,4+(kk+i)%4]);
  add([[0,1],[2,3],[4,5],[6,7]],[0,1,2,3]);add(ic(k),[0,1,2,3]);
  add([[0,2],[1,3],[4,6],[5,7]],[ri(0,3)]);add([[0,3],[1,2],[4,7],[5,6]],[ri(0,3)]);add(ic(k2),[ri(0,3)]);
  const dw=weeks.slice(0,6),last=dw.pop(),rest=shuffle([...dw,...weeks.slice(6)]);rest.push(last);return rest;
}
function newSeason(u,teams,qlen,year){
  season={v:2,custom:(season&&season.custom)||[],year:year||2026,user:u,teams,qlen,week:0,schedule:makeSchedule(teams),results:[],rec:teams.map(()=>({w:0,l:0,t:0,pf:0,pa:0})),phase:'regular',po:null,poLog:[],champ:null};
  save();
}
const kickStart=()=>Math.random()<.55?35:clamp(Math.round(gauss(28,8)),8,60);
function fgProb(d,k){const pw=typeof k==='number'?k:Rt(k,'pwr'),ac=typeof k==='number'?k:Rt(k,'kac'),big=typeof k==='object'&&pw>=92?6:0,r0=28+(pw-80)*.25+big,r1=45+(pw-80)*.3+big;return clamp(.99-Math.max(0,d-r0)*.009-Math.max(0,d-r1)*.02+(ac-80)*.004,.03,.99)}
function tick(c,s){
  const before=c.clock,ev=[];c.clock-=s;
  if((c.q===2||c.q===4)&&before>120&&c.clock<=120&&c.clock>0){c.clock=120;ev.push('tmw')}
  if(c.clock<=0){c.clock=0;if(c.q===1||c.q===3){ev.push('q');c.q++;c.clock=c.qLen}else if(c.q===2)ev.push('half');else ev.push('end')}
  return ev;
}
const evEnd=ev=>ev.includes('half')?'half':ev.includes('end')?'end':null;
function runoff(c,lead){const l2=(c.q===2||c.q>=4)&&c.clock<=120,l4=c.q>=4&&c.clock<=300;if(l2&&lead<=0)return ri(7,12);if(l4&&lead>0)return ri(36,40);return ri(24,33)}
function tackler(D,pass){const R=D.roster;return pass?wpick([[R.CB1,.22],[R.CB2,.2],[R.S1,.16],[R.S2,.14],[R.LB1,.1],[R.LB2,.1],[R.LB3,.08]]):wpick([[R.LB2,.22],[R.LB1,.15],[R.LB3,.15],[R.DT1,.1],[R.DT2,.1],[R.DE1,.08],[R.DE2,.08],[R.S1,.06],[R.S2,.06]])}
function cpuPlay(O,D,st){
  const R=O.roster,DR=D.roster,diff=O.off-D.def,late=st.q>=4&&st.clock<300;
  const r0=Math.random();
  if(r0<.03){const ol=pick([R.LT,R.LG,R.C,R.RG,R.RT]);return{kind:'pen',yds:-10,text:`Holding on ${nm(ol)}, 10 yards. Replay ${ORD[st.down-1]} down.`,time:6,stop:true}}
  if(r0<.05){const dl=pick([DR.DE1,DR.DT1,DR.DT2,DR.DE2]);return{kind:'pen',yds:5,text:`Offside on ${nm(dl)}, 5 yards.`,time:0,stop:true}}
  let passP=.56;if(st.dist>=7)passP+=.2;if(st.dist<=2)passP-=.22;if(late&&st.lead<0)passP+=.25;if(late&&st.lead>0)passP-=.35;
  if(Math.random()<passP){
    const qb=R.QB;
    if(Math.random()<clamp(.068-diff*.0012,.025,.12)){const y=-ri(4,10),sk=wpick([[DR.DE1,.3],[DR.DE2,.3],[DR.DT1,.12],[DR.DT2,.12],[DR.LB2,.16]]);stat(qb,'psk');stat(sk,'sck');stat(sk,'tkl');return{kind:'sack',dp:sk,op:qb,yds:y,text:`${nm(qb)} sacked by ${nm(sk)} for a loss of ${-y}.`,time:6,stop:false}}
    const fd=(p,w)=>[p,p.prom&&p.prom.k==='ball'?w*2:w],tgt=wpick([fd(R.WR1,.3),fd(R.WR2,.25),fd(R.TE,.19),fd(R.RB,.14),fd(R.WR3,.12)]);
    stat(qb,'pa');stat(tgt,'tg');
    const deep=Math.random()<(st.dist>8?.32:.18),dir=(deep?'deep ':'short ')+pick(['left','middle','right']);
    if(Math.random()<clamp(.024-diff*.0005,.008,.05)){const d=pick([DR.CB1,DR.CB2,DR.S1,DR.S2,DR.LB1]);stat(qb,'pint');stat(d,'dint');return{kind:'int',dp:d,op:tgt,air:deep?ri(15,30):ri(3,12),ret:Math.max(0,Math.round(gauss(10,12))),text:`${nm(qb)} pass ${dir} intended for ${nm(tgt)} is INTERCEPTED by ${nm(d)}.`,time:7,stop:true}}
    if(Math.random()<clamp(.625+diff*.004+(qb.ovr-80)*.003-(deep?.2:0),.35,.82)){
      let y=Math.round(1+Math.pow(Math.random(),2)*14+(deep?ri(14,26):0)+diff*.05);if(Math.random()<.035)y+=ri(15,45);
      y=Math.max(-2,Math.min(y,100-st.yard));const td=st.yard+y>=100;
      stat(qb,'pc');stat(qb,'py',y);stat(tgt,'rec');stat(tgt,'cy',y);let tk=null;if(td){stat(qb,'ptd');stat(tgt,'ctd')}else{tk=tackler(D,true);stat(tk,'tkl')}
      return{kind:'pass',dp:tk,op:tgt,yds:y,text:`${nm(qb)} pass ${dir} to ${nm(tgt)} for ${y} yard${y===1?'':'s'}${td?', TOUCHDOWN':''}.`,time:ri(5,8),stop:td||Math.random()<.22};
    }
    return{kind:'inc',op:tgt,yds:0,text:`${nm(qb)} pass ${dir} intended for ${nm(tgt)}, incomplete.`,time:ri(4,6),stop:true};
  }
  const rb=Math.random()<.9?R.RB:R.QB;stat(rb,'ra');
  const dir=pick(['left end','left tackle','left guard','up the middle','right guard','right tackle','right end']);
  if(Math.random()<.007){const d=tackler(D,false);return{kind:'fum',dp:d,op:rb,text:`${nm(rb)} runs ${dir}, FUMBLES, recovered by ${nm(d)}.`,time:6,stop:true}}
  let y=Math.round(gauss(3.8+diff*.05,3.4));if(Math.random()<.035)y+=ri(10,50);y=Math.max(-4,Math.min(y,100-st.yard));
  const td=st.yard+y>=100;stat(rb,'ry',y);let tk=null;if(td)stat(rb,'rtd');else{tk=tackler(D,false);stat(tk,'tkl')}
  return{kind:'run',dp:tk,op:rb,yds:y,text:`${nm(rb)} runs ${dir} for ${y} yard${Math.abs(y)===1?'':'s'}${td?', TOUCHDOWN':''}.`,time:ri(5,7),stop:td||Math.random()<.08};
}
function simDrive(O,D,c,log){
  let down=1,dist=Math.min(10,100-c.yard),plays=0;const start=c.yard,R=O.roster;
  const L=(s,x)=>{if(log)log.push(Object.assign({ld:c.sO-c.sD,q:c.q,clock:c.clock,down,dist,yard:c.yard,text:s},x||{}))};
  const res=o=>Object.assign({ptsO:0,ptsD:0,ev:null,plays,yards:c.yard-start,next:kickStart(),again:false},o);
  const fg=fgD=>{const K=R.K,p=fgProb(fgD,K);stat(K,'fga');const ev=tick(c,5);if(Math.random()<p){stat(K,'fgm');L(`${nm(K)} ${fgD}-yard field goal is GOOD.`,{k:'fg'});return res({ptsO:3,result:'Field goal',ev:evEnd(ev)})}L(`${nm(K)} ${fgD}-yard field goal is NO GOOD.`,{k:'fg'});return res({result:'Missed field goal',next:Math.max(20,100-(c.yard-7)),ev:evEnd(ev)})};
  const punt=()=>{const P=R.P;const d=Math.round(gauss(46+(P.ovr-75)*.15,6)),land=c.yard+d;let nx;if(land>=100){nx=20;L(`${nm(P)} punts into the end zone, touchback.`,{k:'punt'})}else{const ret=Math.random()<.35?0:Math.max(0,Math.round(gauss(9,6)));nx=clamp(100-land+ret,1,99);L(`${nm(P)} punts ${d} yards${ret?`, returned ${ret} yards`:', fair catch'}.`,{k:'punt'})}const ev=tick(c,ri(6,9));return res({result:'Punt',next:nx,ev:evEnd(ev)})};
  for(let guard=0;guard<60;guard++){
    const lead=c.sO-c.sD,fgD=117-c.yard,late=c.q>=4&&c.clock<=300;
    if((c.q===2||c.q>=4)&&c.clock<=8&&fgD<=56&&(c.q===2||(lead>=-3&&lead<=0)))return fg(fgD);
    if(down===4){
      let go=(dist<=1&&c.yard>=40&&c.yard<=72&&Math.random()<.5)||(dist<=2&&c.yard>=94&&Math.random()<.6);
      if(late&&lead<0&&!(lead>=-3&&fgD<=50))go=true;if(late&&lead>0&&c.yard<75)go=false;
      if(!go){if(fgD<=56&&!(late&&lead<-3))return fg(fgD);return punt()}
    }
    const pre={down,dist,yard:c.yard},pl=cpuPlay(O,D,{down,dist,yard:c.yard,q:c.q,clock:c.clock,lead});plays++;const X={k:pl.kind,y:pl.yds,dp:pl.dp,op:pl.op,air:pl.air,pre};
    if(pl.kind==='pen'){c.yard=clamp(c.yard+pl.yds,1,99);dist-=pl.yds;if(dist<=0){down=1;dist=Math.min(10,100-c.yard)}L(pl.text,X)}
    else if(pl.kind==='int'||pl.kind==='fum'){
      const spot=Math.min(99,c.yard+(pl.air||0)),nx=100-spot+(pl.ret||0);L(pl.text,Object.assign(X,{k:nx>=100&&pl.kind==='int'?'pick6':pl.kind}));const ev=tick(c,pl.time);
      if(nx>=100&&pl.kind==='int'){L('Returned for a TOUCHDOWN.');return res({result:'Pick six',ptsD:7,again:true,ev:evEnd(ev)})}
      return res({result:pl.kind==='int'?'Interception':'Fumble',next:clamp(nx,1,99),ev:evEnd(ev)});
    }else{
      c.yard+=pl.yds;
      if(c.yard>=100){L(pl.text,Object.assign(X,{k:'td'}));const ev=tick(c,pl.time);let pts=6;const need=lead+6;
        if(c.q>=4&&[-2,1,-5,-10].includes(need)){const ok=Math.random()<.48;L(`Two-point try ${ok?'is GOOD':'fails'}.`,{k:'xp'});if(ok)pts+=2}
        else{const ok=Math.random()<clamp(.9+(R.K.ovr-75)*.003,.85,.99);stat(R.K,'xpa');if(ok){stat(R.K,'xpm');pts++}L(`Extra point ${ok?'is good':'is NO GOOD'}.`,{k:'xp'})}
        return res({ptsO:pts,result:'Touchdown',ev:evEnd(ev)})}
      if(c.yard<=0){L(pl.text+' SAFETY.',Object.assign(X,{k:'safety'}));const ev=tick(c,pl.time);return res({ptsD:2,result:'Safety',next:ri(30,40),ev:evEnd(ev)})}
      L(pl.text,X);
      if(pl.yds>=dist){down=1;dist=Math.min(10,100-c.yard)}else{down++;dist-=pl.yds;if(down>4){const ev=tick(c,pl.time);L('Turnover on downs.',{k:'tod',dp:X.dp,op:X.op,pre:X.pre,prevBig:X.k==='sack'});return res({result:'Turnover on downs',next:100-c.yard,ev:evEnd(ev)})}}
    }
    let ro=pl.stop?0:runoff(c,lead);if(ro&&c.dto>0&&(c.q===2||c.q>=4)&&c.clock<=150){c.dto--;ro=0;L('Timeout called by your defense to stop the clock.',{k:'to'})}
    const ev=tick(c,pl.time+ro);
    if(ev.includes('tmw'))L('Two-minute warning.');if(ev.includes('q'))L('End of quarter.');
    const ee=evEnd(ev);if(ee){L(ee==='half'?'End of the half.':'Time expires.');return res({result:ee==='half'?'End of half':'Time expires',ev:ee})}
  }
  return res({result:'Punt',next:20});
}
function simFrom(teams,st,playoff,logs){
  const s=st.s;let poss=st.poss,yard=st.yard,ot=st.ot;const g={q:st.q,clock:st.clock},otLen=Math.round(st.qLen*2/3);
  for(let guard=0;guard<300;guard++){
    const c={yard,q:g.q,clock:g.clock,qLen:st.qLen,sO:s[poss],sD:s[1-poss]};
    const r=simDrive(teams[poss],teams[1-poss],c,logs?logs[poss]:null);
    g.q=c.q;g.clock=c.clock;s[poss]+=r.ptsO;s[1-poss]+=r.ptsD;
    if(ot){ot[poss]=true;if(ot[0]&&ot[1]&&s[0]!==s[1])break}
    if(r.ev==='half'){poss=1-st.open;yard=kickStart();g.q=3;g.clock=st.qLen;continue}
    if(r.ev==='end'){
      if(s[0]!==s[1])break;
      if(!ot){ot=[false,false];g.q=5;g.clock=otLen;poss=Math.random()<.5?0:1;yard=kickStart();continue}
      if(playoff){g.q++;g.clock=otLen;poss=1-poss;yard=r.next;continue}
      break;
    }
    if(!r.again)poss=1-poss;yard=r.next;
  }
  if(playoff&&s[0]===s[1])s[Math.random()<.5?0:1]+=3;
  return{hs:s[0],as:s[1]};
}
function simGame(h,a,playoff){const mine=season.car&&(h===season.user||a===season.user),T=mine?{[h]:CAR.gameT(h,1),[a]:CAR.gameT(a,1)}:season.teams,open=Math.random()<.5?0:1,LGS=mine?[[],[]]:undefined,r=simFrom([T[h],T[a]],{s:[0,0],q:1,clock:900,qLen:900,poss:open,yard:kickStart(),open,ot:null},playoff,LGS);if(mine)PLAYS.fromSim(LGS[h===season.user?0:1]);return r}
function recordResult(h,a,hs,as){const R=season.rec;R[h].pf+=hs;R[h].pa+=as;R[a].pf+=as;R[a].pa+=hs;if(hs>as){R[h].w++;R[a].l++}else if(as>hs){R[a].w++;R[h].l++}else{R[h].t++;R[a].t++}}
const pct=i=>{const r=season.rec[i],g=r.w+r.l+r.t;return g?(r.w+r.t*.5)/g:0};
function rankCmp(a,b){const R=season.rec;return(pct(b)-pct(a))||((R[b].pf-R[b].pa)-(R[a].pf-R[a].pa))||(R[b].pf-R[a].pf)}
function finishWeek(res){
  const wk=season.week,out=[];
  for(const [h,a] of season.schedule[wk]){const r=(res&&(h===season.user||a===season.user))?res:simGame(h,a,false);recordResult(h,a,r.hs,r.as);out.push({h,a,hs:r.hs,as:r.as})}
  season.results[wk]=out;season.week++;if(season.week>=17)setupPlayoffs();save();
}
function setupPlayoffs(){
  const seeds=[[],[]];
  for(let c=0;c<2;c++){const ids=season.teams.map((t,i)=>i).filter(i=>season.teams[i].conf===c);const win=[0,1,2,3].map(d=>ids.filter(i=>season.teams[i].div===d).sort(rankCmp)[0]).sort(rankCmp);seeds[c]=[...win,...ids.filter(i=>!win.includes(i)).sort(rankCmp).slice(0,3)]}
  season.po={seeds,alive:[[1,2,3,4,5,6,7],[1,2,3,4,5,6,7]],round:0};season.phase='playoffs';
}
function roundMatchups(){
  const P=season.po,m=[];
  if(P.round<3){for(let c=0;c<2;c++){const al=P.alive[c].slice().sort((a,b)=>a-b);let pairs=[];if(P.round===0)pairs=[[2,7],[3,6],[4,5]];else for(let i=0;i<al.length/2;i++)pairs.push([al[i],al[al.length-1-i]]);for(const [s1,s2] of pairs)m.push({c,s1,s2,home:P.seeds[c][s1-1],away:P.seeds[c][s2-1]})}}
  else m.push({c:-1,home:P.seeds[0][P.alive[0][0]-1],away:P.seeds[1][P.alive[1][0]-1]});
  return m;
}
function userAlive(){if(season.phase!=='playoffs')return false;const c=season.teams[season.user].conf,s=season.po.seeds[c].indexOf(season.user)+1;return s>0&&season.po.alive[c].includes(s)}
function playRound(res){
  const P=season.po;
  for(const m of roundMatchups()){const r=(res&&(m.home===season.user||m.away===season.user))?res:simGame(m.home,m.away,true);const hw=r.hs>r.as;season.poLog.push({r:P.round,h:m.home,a:m.away,hs:r.hs,as:r.as});if(m.c>=0){const ls=hw?m.s2:m.s1;P.alive[m.c]=P.alive[m.c].filter(s=>s!==ls)}else season.champ=hw?m.home:m.away}
  P.round++;if(P.round>3)season.phase='done';save();
}
function nextMatch(){
  const u=season.user;
  if(season.phase==='regular'){const g=season.schedule[season.week].find(([h,a])=>h===u||a===u);return{h:g[0],a:g[1],label:'Week '+(season.week+1)}}
  if(season.phase==='playoffs'){const m=roundMatchups().find(m=>m.home===u||m.away===u);return m?{h:m.home,a:m.away,label:ROUNDS[season.po.round],playoff:true}:null}
  return null;
}
const teamName=i=>(season.teams[i].city+' '+season.teams[i].name).trim();
const abbr=i=>season.teams[i].abbr;
const recStr=i=>{const r=season.rec[i];return r.w+'-'+r.l+(r.t?'-'+r.t:'')};
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.add('hidden'));$('#'+id).classList.remove('hidden');{const g=id==='game';document.body.classList.toggle('ingame',g);document.documentElement.classList.toggle('ingame',g);try{if(g&&G&&!G.demo)SND.crowdOn();else{SND.crowdOff();voStop()}}catch(e){}}if(id!=='game'){const t=$('#tc');if(t){t.classList.add('hidden');tcKey=''}}window.scrollTo(0,0)}
function renderTitle(){const dt=$('#diffT');if(dt){dt.innerHTML=Object.entries(DIFFS).map(([k,d])=>`<option value="${k}"${DIFF===k?' selected':''}>${d.n}</option>`).join('');dt.onchange=e=>setDiff(e.target.value)}const s=load();$('#bCont').classList.toggle('hidden',!s);show('title')}
$('#bNew').onclick=()=>careerSetup();
$('#bCont').onclick=()=>{season=load();if(season){CAR.loaded();renderHub();show('hub')}};
$('#bReroll').onclick=()=>{league=makeLeague();renderSelect()};
$('#bStart').onclick=()=>{if(selTeam<0)return;newSeason(selTeam,league,+$('#qlen').value);hubTab='schedule';renderHub();show('hub')};
$('#bMenu').onclick=renderTitle;
function renderSelect(){
  let h='';
  for(let c=0;c<2;c++){h+=`<h2 style="margin-top:18px">${CONF[c]} Conference</h2><div class="divs">`;
    for(let d=0;d<4;d++){h+=`<div><p class="kicker">${DIV[d]}</p>`;league.forEach((t,i)=>{if(t.conf===c&&t.div===d)h+=`<button class="team${i===selTeam?' sel':''}" data-i="${i}" style="--c1:${t.c1};--c2:${t.c2}"><span class="sw">${t.abbr}</span><span>${t.city}<b>${t.name}</b></span><span class="rt">OFF ${t.off}<br>DEF ${t.def}</span></button>`});h+='</div>'}
    h+='</div>'}
  $('#teamGrid').innerHTML=h;
  document.querySelectorAll('.team').forEach(b=>b.onclick=()=>{selTeam=+b.dataset.i;renderSelect()});
  $('#bStart').disabled=selTeam<0;
  $('#selName').textContent=selTeam<0?'Pick a team to start':`${league[selTeam].city} ${league[selTeam].name}, QB ${league[selTeam].roster.QB.name}`;
}
let hubTab='schedule';
function renderHub(){
  if(carHub())return;
  const u=season.user,t=season.teams[u],r=season.rec[u];
  $('#hubHead').innerHTML=`<div class="hubhead" style="--c1:${t.c1};--c2:${t.c2}"><div class="crest">${esc(t.abbr)}</div><div><p class="kicker">${season.year} season, ${CONF[t.conf]} ${DIV[t.div]}</p><h1>${esc(t.city)} ${esc(t.name)}</h1><p class="rec">${recStr(u)} <span class="muted">PF ${r.pf}, PA ${r.pa}, OFF ${t.off}, DEF ${t.def}</span></p></div></div>`;
  let a='';const m=nextMatch();
  const vs=m=>{const o=m.h===u?m.a:m.h,ot=season.teams[o];return`<h2>${m.h===u?'vs':'at'} ${esc(teamName(o))}</h2><p class="muted">${recStr(o)}, offense ${ot.off}, defense ${ot.def}, QB ${esc(ot.roster.QB.name)}</p>`};
  const btns='<div class="row"><button class="btn primary" id="bPlay">Play game</button><button class="btn" id="bSim">Sim game</button></div>';
  if(season.phase==='regular')a=`<p class="kicker">Week ${season.week+1} of 17</p>${vs(m)}${btns}`;
  else if(season.phase==='playoffs'){const rn=ROUNDS[season.po.round];
    if(m)a=`<p class="kicker">Playoffs, ${rn}</p>${vs(m)}${btns}`;
    else if(userAlive())a=`<p class="kicker">Playoffs, ${rn}</p><h2>First-round bye</h2><p>You earned the top seed.</p><div class="row"><button class="btn primary" id="bAdv">Advance</button></div>`;
    else a=`<p class="kicker">Playoffs, ${rn}</p><h2>${season.po.seeds[t.conf].includes(u)?'Eliminated':'Missed the playoffs'}</h2><div class="row"><button class="btn primary" id="bAdv">Sim ${rn}</button><button class="btn" id="bAll">Sim rest of playoffs</button></div>`}
  else{const ch=season.champ;a=`<p class="kicker">${season.year} champion</p><h2>${ch===u?'You won the Grand Bowl!':esc(teamName(ch))+' win the Grand Bowl'}</h2><div class="row"><button class="btn primary" id="bNext">Next season</button><button class="btn" id="bNewTeam">Pick a new team</button></div>`}
  $('#hubAction').innerHTML=a;
  const on=(id,f)=>{const e=$('#'+id);if(e)e.onclick=f};
  on('bPlay',()=>startGame(nextMatch()));
  on('bSim',()=>{const m=nextMatch(),r=simGame(m.h,m.a,!!m.playoff);if(m.playoff)playRound(r);else finishWeek(r);renderHub()});
  on('bAdv',()=>{playRound(null);renderHub()});on('bAll',()=>{while(season.phase==='playoffs')playRound(null);renderHub()});
  on('bNext',nextSeason);on('bNewTeam',()=>{league=season.teams;for(const tm of league)for(const k in tm.roster)delete tm.roster[k].s;selTeam=-1;renderSelect();show('select')});
  const tabs=[['schedule','Schedule'],['standings','Standings'],['scores','Scores'],['leaders','Leaders'],['roster','Roster'],['team','Team']];if(season.po)tabs.push(['playoffs','Playoffs']);
  $('#tabs').innerHTML=tabs.map(([k,l])=>`<button class="tab${k===hubTab?' on':''}" data-k="${k}">${l}</button>`).join('');
  document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{hubTab=b.dataset.k;renderHub()});
  $('#tabBody').innerHTML=({schedule:tSchedule,standings:tStandings,scores:tScores,leaders:tLeaders,roster:tRoster,team:tTeam,playoffs:tPlayoffs,plays:tPlays})[hubTab]();
  if(hubTab==='plays')document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{season.custom.splice(+b.dataset.del,1);save();renderHub()});
  if(hubTab==='roster')document.querySelectorAll('.rost input').forEach(i=>i.onchange=()=>{t.roster[i.dataset.k].name=i.value.trim().slice(0,28)||t.roster[i.dataset.k].name;save()});
  if(hubTab==='team'){const f=k=>$('#tf_'+k);$('#tSave').onclick=()=>{t.city=f('city').value.trim().slice(0,20)||t.city;t.name=f('name').value.trim().slice(0,20)||t.name;t.abbr=(f('abbr').value.trim().toUpperCase().slice(0,4))||t.abbr;t.c1=f('c1').value;t.c2=f('c2').value;save();renderHub()}}
  if(hubTab==='scores'){const s=$('#wkSel');if(s)s.onchange=()=>{scoreWeek=+s.value;renderHub()}}
}
function tSchedule(){
  const u=season.user;let h='<table><tr><th>Week</th><th>Opponent</th><th>Result</th></tr>';
  season.schedule.forEach((wk,i)=>{const g=wk.find(([a,b])=>a===u||b===u),home=g[0]===u,o=home?g[1]:g[0];let res='';const R=season.results[i];
    if(R){const x=R.find(z=>z.h===g[0]&&z.a===g[1]),us=home?x.hs:x.as,th=home?x.as:x.hs,k=us>th?'W':us<th?'L':'T';res=`<span class="${k==='W'?'w':k==='L'?'l':''}">${k} ${us}-${th}</span>`}else if(i===season.week&&season.phase==='regular')res='<span class="muted">Next</span>';
    h+=`<tr${i===season.week&&season.phase==='regular'?' class="me"':''}><td>${i+1}</td><td>${home?'vs':'at'} ${esc(teamName(o))} <span class="muted">${recStr(o)}</span></td><td>${res}</td></tr>`});
  return h+'</table>';
}
function tStandings(){
  let h='';for(let c=0;c<2;c++){h+=`<h3>${CONF[c]}</h3>`;for(let d=0;d<4;d++){const ids=season.teams.map((t,i)=>i).filter(i=>season.teams[i].conf===c&&season.teams[i].div===d).sort(rankCmp);
    h+=`<table style="margin-bottom:10px"><tr><th>${DIV[d]}</th><th class="n">W</th><th class="n">L</th><th class="n">T</th><th class="n">PF</th><th class="n">PA</th><th class="n">Diff</th></tr>`;
    for(const i of ids){const r=season.rec[i];h+=`<tr${i===season.user?' class="me"':''}><td>${esc(teamName(i))}</td><td class="n">${r.w}</td><td class="n">${r.l}</td><td class="n">${r.t}</td><td class="n">${r.pf}</td><td class="n">${r.pa}</td><td class="n">${r.pf-r.pa>0?'+':''}${r.pf-r.pa}</td></tr>`}h+='</table>'}}
  return h;
}
let scoreWeek=-1;
function tScores(){
  const n=season.results.length;if(!n)return'<p class="muted">No games played yet.</p>';
  const w=scoreWeek<0||scoreWeek>=n?n-1:scoreWeek;
  let h=`<label>Week <select id="wkSel">${season.results.map((_,i)=>`<option value="${i}"${i===w?' selected':''}>${i+1}</option>`).join('')}</select></label><table style="margin-top:8px">`;
  for(const g of season.results[w]){const me=g.h===season.user||g.a===season.user;h+=`<tr${me?' class="me"':''}><td>${esc(teamName(g.a))}</td><td class="n">${g.as}</td><td>at ${esc(teamName(g.h))}</td><td class="n">${g.hs}</td></tr>`}
  return h+'</table>';
}
function tLeaders(){
  const all=[];season.teams.forEach((t,ti)=>{for(const k in t.roster)all.push({p:t.roster[k],t:ti})});
  const tbl=(title,key,fmt)=>{const top=all.filter(x=>gs(x.p,key)>0).sort((a,b)=>gs(b.p,key)-gs(a.p,key)).slice(0,8);return`<h3>${title}</h3><table>${top.map((x,i)=>`<tr${x.t===season.user?' class="me"':''}><td>${i+1}</td><td>${esc(x.p.name)}</td><td>${abbr(x.t)}</td><td class="n">${fmt(x.p)}</td></tr>`).join('')||'<tr><td class="muted">No stats yet</td></tr>'}</table>`};
  return tbl('Passing yards','py',p=>`${gs(p,'py')} yds, ${gs(p,'ptd')} TD, ${gs(p,'pint')} INT`)+tbl('Rushing yards','ry',p=>`${gs(p,'ry')} yds, ${gs(p,'rtd')} TD`)+tbl('Receiving yards','cy',p=>`${gs(p,'rec')} rec, ${gs(p,'cy')} yds, ${gs(p,'ctd')} TD`)+tbl('Sacks','sck',p=>gs(p,'sck'))+tbl('Interceptions','dint',p=>gs(p,'dint'));
}
function statLine(k,p){
  if(k==='QB')return`${gs(p,'pc')}/${gs(p,'pa')}, ${gs(p,'py')} yds, ${gs(p,'ptd')} TD, ${gs(p,'pint')} INT`;
  if(k==='RB')return`${gs(p,'ra')} car, ${gs(p,'ry')} yds, ${gs(p,'rtd')} TD; ${gs(p,'rec')} rec ${gs(p,'cy')} yds`;
  if(['WR1','WR2','WR3','TE'].includes(k))return`${gs(p,'rec')} rec, ${gs(p,'cy')} yds, ${gs(p,'ctd')} TD`;
  if(DEFK.includes(k))return`${gs(p,'tkl')} tkl, ${gs(p,'sck')} sk, ${gs(p,'dint')} INT`;
  if(k==='K')return`FG ${gs(p,'fgm')}/${gs(p,'fga')}, XP ${gs(p,'xpm')}/${gs(p,'xpa')}`;
  return'';
}
function tRoster(){
  const t=season.teams[season.user];let h='<p class="muted">Change a name and it saves automatically.</p><table class="rost"><tr><th>Pos</th><th>#</th><th>Name</th><th class="n">OVR</th><th class="n">SPD</th><th>Season</th></tr>';
  for(const [k] of POS){const p=t.roster[k];h+=`<tr><td>${k}</td><td>${p.num}</td><td><input data-k="${k}" value="${esc(p.name)}" aria-label="${k} name"></td><td class="n">${p.ovr}</td><td class="n">${p.spd}</td><td class="muted">${statLine(k,p)}</td></tr>`}
  return h+'</table>';
}
function tTeam(){const t=season.teams[season.user];return`<p class="muted">Rename your team and change its colors. Uniforms, end zones and the scoreboard update to match.</p>
  <div class="row"><label>City <input id="tf_city" value="${esc(t.city)}"></label><label>Name <input id="tf_name" value="${esc(t.name)}"></label><label>Abbreviation <input id="tf_abbr" value="${esc(t.abbr)}" size="4"></label></div>
  <div class="row"><label>Primary <input type="color" id="tf_c1" value="${t.c1}"></label><label>Secondary <input type="color" id="tf_c2" value="${t.c2}"></label><button class="btn primary" id="tSave">Save team</button></div>`}
function tPlays(){const c=season.custom||[];if(!c.length)return'<p class="muted">No custom plays yet. In a game, press R before the snap to draw a route, then S to save the play.</p>';return'<table>'+c.map((p,i)=>`<tr><td>${esc(p.n)}</td><td><button class="btn" data-del="${i}">Delete</button></td></tr>`).join('')+'</table>'}
function tPlayoffs(){
  const P=season.po;let h='';
  for(let c=0;c<2;c++){h+=`<h3>${CONF[c]} seeds</h3><table>`;P.seeds[c].forEach((id,i)=>{const out=!P.alive[c].includes(i+1);h+=`<tr${id===season.user?' class="me"':''}><td>${i+1}</td><td style="${out?'opacity:.5':''}">${esc(teamName(id))}</td><td>${recStr(id)}</td></tr>`});h+='</table>'}
  for(let r=0;r<4;r++){const g=season.poLog.filter(x=>x.r===r);if(!g.length)continue;h+=`<h3>${ROUNDS[r]}</h3><table>`;for(const x of g)h+=`<tr><td>${esc(teamName(x.a))} ${x.as}</td><td>at ${esc(teamName(x.h))} ${x.hs}</td></tr>`;h+='</table>'}
  return h;
}
function nextSeason(){
  for(const t of season.teams){for(const k in t.roster){const p=t.roster[k];delete p.s;p.ovr=clamp(p.ovr+ri(-4,4),55,99)}calcRatings(t)}
  newSeason(season.user,season.teams,season.qlen,season.year+1);hubTab='schedule';renderHub();
}
const W=640;
const H=360;
const MID=26.65;
const cv=$('#cv');
const buf=document.createElement('canvas');
const bx=buf.getContext('2d');
let G=null;
let last=performance.now();
const K={up:0,down:0,left:0,right:0};
const RCV=['WR1','WR3','TE','WR2','RB'];
const KEYCOL=['#3fbf5a','#e84a3a','#3a8ee8','#e8c547','#b067e0'];
const ROUTES={go:[[40,0]],seam:[[36,1]],slant:[[3,0],[16,8]],out:[[10,0],[10,-11]],dig:[[12,0],[12,16]],curl:[[11,0],[9.5,1.5]],hitch:[[6,0],[5,.3]],comeback:[[15,0],[13,-3]],post:[[11,0],[30,10]],corner:[[11,0],[24,-9]],flat:[[1,-4],[4,-12]],drag:[[2,2],[5,24]],wheel:[[2,-5],[5,-10],[30,-10]],check:[[3,-2],[5,3]],fade:[[30,-4]],stick:[[5,0],[5,2.5]],screen:[[-1.5,-5],[-.5,-9]],bubble:[[-1,-2.5],[1,-5]],glance:[[6,0],[15,6]],mesh:[[4,-.5]],snag:[[6,0],[5,4]],qout:[[5,0],[5,-9]],qin:[[6,0],[6,12]],cross:[[8,0],[18,22]],sail:[[10,0],[22,-12]],angle:[[2,-3],[7,4]]};
const STOPR=new Set(['curl','hitch','comeback','check','stick','screen','bubble']);
const PASS=[
 {n:'Slant flat',d:'short',r:{WR1:'slant',WR3:'flat',TE:'seam',WR2:'slant',RB:'block'}},
 {n:'Smash',d:'short',r:{WR1:'hitch',WR3:'corner',TE:'flat',WR2:'hitch',RB:'block'}},
 {n:'Curl flat',d:'short',r:{WR1:'curl',WR3:'flat',TE:'curl',WR2:'curl',RB:'check'}},
 {n:'Stick',d:'short',r:{WR1:'hitch',WR3:'stick',TE:'flat',WR2:'slant',RB:'check'}},
 {n:'Mesh',d:'mid',r:{WR1:'corner',WR3:'drag',TE:'drag',WR2:'dig',RB:'flat'}},
 {n:'Post dig',d:'mid',r:{WR1:'post',WR3:'dig',TE:'flat',WR2:'comeback',RB:'block'}},
 {n:'Deep outs',d:'mid',r:{WR1:'comeback',WR3:'out',TE:'seam',WR2:'out',RB:'block'}},
 {n:'Flood',d:'mid',r:{WR1:'go',WR3:'out',TE:'flat',WR2:'dig',RB:'block'}},
 {n:'Four verts',d:'deep',r:{WR1:'go',WR3:'seam',TE:'seam',WR2:'go',RB:'check'}},
 {n:'HB wheel',d:'deep',r:{WR1:'dig',WR3:'go',TE:'out',WR2:'post',RB:'wheel'}},
 {n:'Double post',d:'deep',r:{WR1:'post',WR3:'post',TE:'curl',WR2:'go',RB:'block'}},
 {n:'Fade corner',d:'deep',r:{WR1:'fade',WR3:'corner',TE:'drag',WR2:'fade',RB:'check'}},
 {n:'HB screen',d:'short',r:{WR1:'go',WR3:'slant',TE:'block',WR2:'go',RB:'screen'}},
 {n:'Bubble screen',d:'short',r:{WR1:'go',WR3:'bubble',TE:'seam',WR2:'hitch',RB:'block'}},
 {n:'RPO slant',d:'rpo',rpo:true,r:{WR1:'slant',WR3:'bubble',TE:'block',WR2:'slant',RB:'mesh'}},
 {n:'RPO glance',d:'rpo',rpo:true,r:{WR1:'glance',WR3:'flat',TE:'block',WR2:'glance',RB:'mesh'}},
 {n:'PA post',d:'pa',pa:true,r:{WR1:'post',WR3:'dig',TE:'block',WR2:'go',RB:'block'}},
 {n:'PA crossers',d:'pa',pa:true,r:{WR1:'dig',WR3:'drag',TE:'corner',WR2:'go',RB:'block'}},
 {n:'PA shot',d:'pa',pa:true,r:{WR1:'go',WR3:'post',TE:'block',WR2:'corner',RB:'block'}},
 {n:'Spacing',d:'short',r:{WR1:'hitch',WR3:'stick',TE:'hitch',WR2:'out',RB:'flat'}},
 {n:'Snag',d:'short',r:{WR1:'corner',WR3:'snag',TE:'flat',WR2:'slant',RB:'check'}},
 {n:'Quick outs',d:'short',r:{WR1:'qout',WR3:'qout',TE:'seam',WR2:'qout',RB:'check'}},
 {n:'Shallow cross',d:'short',r:{WR1:'dig',WR3:'drag',TE:'hitch',WR2:'go',RB:'flat'}},
 {n:'Slot fade',d:'short',r:{WR1:'hitch',WR3:'fade',TE:'flat',WR2:'hitch',RB:'block'}},
 {n:'Levels',d:'mid',r:{WR1:'dig',WR3:'qin',TE:'seam',WR2:'curl',RB:'flat'}},
 {n:'Y cross',d:'mid',r:{WR1:'go',WR3:'curl',TE:'cross',WR2:'post',RB:'check'}},
 {n:'Drive',d:'mid',r:{WR1:'dig',WR3:'drag',TE:'curl',WR2:'go',RB:'flat'}},
 {n:'Sail',d:'mid',r:{WR1:'go',WR3:'sail',TE:'flat',WR2:'dig',RB:'block'}},
 {n:'Texas',d:'mid',r:{WR1:'go',WR3:'curl',TE:'seam',WR2:'dig',RB:'angle'}},
 {n:'Dagger',d:'deep',r:{WR1:'dig',WR3:'seam',TE:'drag',WR2:'go',RB:'check'}},
 {n:'Post wheel',d:'deep',r:{WR1:'post',WR3:'wheel',TE:'curl',WR2:'dig',RB:'block'}},
 {n:'Mills',d:'deep',r:{WR1:'post',WR3:'dig',TE:'seam',WR2:'post',RB:'check'}},
 {n:'Hail Mary',d:'deep',r:{WR1:'go',WR3:'go',TE:'go',WR2:'go',RB:'block'}},
 {n:'WR screen',d:'short',r:{WR1:'bubble',WR3:'block',TE:'block',WR2:'go',RB:'block'}},
 {n:'RPO bubble',d:'rpo',rpo:true,r:{WR1:'go',WR3:'bubble',TE:'block',WR2:'hitch',RB:'mesh'}},
 {n:'PA boot',d:'pa',pa:true,r:{WR1:'comeback',WR3:'flat',TE:'cross',WR2:'go',RB:'block'}},
 {n:'PA deep cross',d:'pa',pa:true,r:{WR1:'go',WR3:'cross',TE:'block',WR2:'post',RB:'flat'}}];
const RUNPLAYS=[{n:'Inside zone',run:'iz'},{n:'Dive',run:'dive'},{n:'Power',run:'power'},{n:'Counter',run:'counter'},{n:'Draw',run:'draw'},{n:'Stretch left',run:'stretchL'},{n:'Stretch right',run:'stretchR'},{n:'Toss left',run:'tossL'},{n:'Toss right',run:'tossR'},{n:'QB sneak',run:'sneak'}];
const PBCATS=[['coach','Suggested'],['all','All'],['short','Short'],['mid','Medium'],['deep','Deep'],['pa','Play action'],['rpo','RPO'],['run','Run'],['custom','Custom'],['special','Special']];
const FORM={QB:[-5,MID],RB:[-5,MID+2.5],WR1:[-1,7],WR3:[-2,15],TE:[-1.1,MID+TRENCH.LINE.TE],WR2:[-1,46.3],LT:[-1,MID+TRENCH.LINE.LT],LG:[-1,MID+TRENCH.LINE.LG],C:[-1,MID],RG:[-1,MID+TRENCH.LINE.RG],RT:[-1,MID+TRENCH.LINE.RT],
  DE1:[1.2,MID-5.5],DT1:[1.2,MID-1.5],DT2:[1.2,MID+1.5],DE2:[1.2,MID+5.5],LB1:[5,16],LB2:[5,MID],LB3:[5,MID+6.5],CB1:[6,7],CB2:[6,46.3],S1:[13,18],S2:[13,36]};
const OL=['LT','LG','C','RG','RT'];
const DL=['DE1','DT1','DT2','DE2'];
const MV={juke:.35,spin:.45,hurdle:.55,stiff:.5};
const RUNZ=2.1;
const TKT={low:{n:'DIVING LOW',c:'#ffd23f',m:'hurdle',mn:'HURDLE'},high:{n:'CROWD',c:'#ff5a47',m:'spin',mn:'SPIN'},arm:{n:'FROM THE SIDE',c:'#c07bff',m:'stiff',mn:'STIFF ARM'},sq:{n:'HEAD ON',c:'#4fd8ff',m:'juke',mn:'JUKE'}};
const MVPX={'hurdle':['.........XX...','.........XX...','......XXXXXXX.','.....X.XXX....','.......XXX....','.XXXXXXXXX....','X.......XXXXX.','............X.','..............','..............','XX............','XX.XXXXXXXXXX.','...XXXXXXXXXXX','..............'],'spin':['....XXXXX.....','..XX.....XX...','.X.........X..','.X....XX..XXXX','X.....XX...XX.','X....XXXX...X.','X...X.XX.X....','X.....XX......','X....X..X.....','.X...X..X.....','.X..XX..XX....','..XX.......XX.','....XXXXXXX...','..............'],'stiff':['..............','..XX.......XX.','..XX......XXXX','.XXXXXXXXXXXX.','XXXX......XXX.','.XXX.....XXXX.','.XXX....XX.XX.','.XXX.......XX.','.X.X......X.X.','XX..X....XX..X','X...XX...X...X','X....X..XX....','..............','..............'],'juke':['......XX......','......XX......','....XXXXXX....','...X.XXXX.X...','.....XXXX.....','.....X..X.....','....XX..XX....','....X....X....','..............','..X........X..','.XX........XX.','XXXXX....XXXXX','.XX........XX.','..X........X..']};
function mvSVG(type){const rows=MVPX[type];let r='';rows.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch==='X')r+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}));const n=rows.length;return`<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" fill="currentColor" width="30" height="30">${r}</svg>`}
const jMax=c=>3+(Rt(c.p,'agi')>=86?1:0);
function fxWave(){}
const WIND=.45;
const LUNGE=.36;
const PERF_LO=-.12;
const PERF_HI=.30;
const perfWin=th=>{if(!th)return false;const c=G&&G.carrier,d=th.d;let w=0;if(c&&c.p&&d&&d.p&&!G.demo)w=clamp((Math.max(Rt(c.p,'agi'),Rt(c.p,'str'))-Rt(d.p,'tak'))*.006+(G.heat||0)*.02,-.08,.18);return th.ttc>=PERF_LO-w*.5&&th.ttc<=PERF_HI+w};
function overlay(html,btns=[],pos='center'){
  if(G&&G.pro&&btns.length)return PRO.auto(html,btns);
  const ov=$('#ov');ov.className='ov '+pos;ov.innerHTML=`<div class="panel">${html}<div class="ov-btns"></div></div>`;
  const box=ov.querySelector('.ov-btns');for(const [l,fn,cls] of btns){const b=document.createElement('button');b.className='btn '+(cls||'primary');b.textContent=l;b.onclick=fn;box.appendChild(b)}
}
const hideOv=()=>{const a=document.activeElement;if(a&&$('#ov').contains(a))a.blur();$('#ov').className='ov hidden'};
const ovOpen=()=>!$('#ov').classList.contains('hidden');
function toast(t,big){const el=$('#toast');el.className='toast';void el.offsetWidth;el.textContent=t;el.className='toast show'+(big?' big':'')}
const hint=t=>{$('#hint').textContent=t};
const spotTxt=y=>y===50?'50':(y<50?G.userT.abbr+' '+y:G.oppT.abbr+' '+(100-y));
const downTxt=()=>ORD[G.down-1]+' & '+(G.fd>=100?'Goal':(G.fd-G.yard));
function flash(){}
function fxDust(){}
function fxStars(){}
function fxSpark(){}
const shake=()=>{};
const slowmo=()=>{};
function confetti(){}
function updateParts(){}
function startGame(m){
  const u=season.user,userHome=m.h===u,oppI=userHome?m.a:m.h;
  if(season.car)CAR.begin();const tm=i=>season.car?CAR.gameT(i):season.teams[i];
  startMatch({noObj:!!season.car,userT:tm(u),oppT:tm(oppI),userHome,playoff:!!m.playoff,label:m.label,qlen:season.qlen,custom:()=>season.custom||(season.custom=[]),save,onEnd:null,m});
}
const DIFFS={rookie:{n:'Rookie',boost:-3,intM:.7,covM:1.2,rush:1.25,sim:-3},pro:{n:'Pro',boost:2,intM:1.15,covM:.95,rush:1,sim:3},allpro:{n:'All-Pro',boost:5,intM:1.6,covM:.78,rush:.85,sim:7},legend:{n:'Legend',boost:8,intM:2,covM:.62,rush:.72,sim:11}};
let DIFF=(()=>{try{return localStorage.getItem('gridiron_diff')||'allpro'}catch(e){return'allpro'}})();
function setDiff(d){DIFF=d;try{localStorage.setItem('gridiron_diff',d)}catch(e){}}
function boostTeam(t,b){if(!b)return t;const n=Object.assign({},t,{roster:{}});for(const [k,p] of Object.entries(t.roster)){const g=ROLEGRP[k],r={};for(const [rk,v] of Object.entries(fullR(g,p)))r[rk]=clamp(v+b,20,99);n.roster[k]=Object.assign({},p,{ovr:clamp(p.ovr+b,20,99),r,spd:clamp((r.spd??p.spd)+(r.spd?0:b),30,99),s:p.s||(p.s={})})}calcRatings(n);return n}
function startMatch(o){try{dfxClose()}catch(e){}hideOv();
  BUSED.length=0;
  ensureSig(o.userT);
  setTimeout(()=>{try{boothAI()}catch(e){}},50);
  const D=o.diff||DIFFS[DIFF]||DIFFS.allpro;if(!o.noBoost)o.oppT=boostTeam(o.oppT,D.boost);
  const qLen=o.qlen*60;
  G={intM:D.intM,covM:D.covM,rushM:D.rush||1,simB:D.sim||0,m:o.m,userT:o.userT,oppT:o.oppT,userHome:o.userHome,playoff:o.playoff,onEnd:o.onEnd,customFn:o.custom,saveFn:o.save,c:{q:1,clock:qLen,qLen},otLen:Math.round(qLen*2/3),
     su:0,so:0,timeouts:3,pending:0,ot:null,phase:'idle',ents:[],engs:[],camX:60,anim:0,cheer:0,down:0,poss:null,meter:null,ball:null,carrier:null,
     parts:[],sparts:[],ghosts:[],trail:[],zoom:1,zoomT:1,shake:0,ts:1,slowT:0,mvCD:0,pb:null};
  G.dplan=defPlan(o.oppT);G.box=newBox();G.zone=new Map();G.abRest=new Map();G.pn=0;for(const p0 of new Set(Object.values(o.userT.roster)))if(p0&&p0.xf)G.zone.set(p0,{on:(p0.ovr||0)>=XF_START,m:0,c:{}});G.cool={};G.pre=new Map([...new Set(Object.values(o.userT.roster))].filter(Boolean).map(p=>[p,Object.assign({},p.s||{})]));if(!o.noObj)G.objs=pickObjs();
  
  const win=Math.random()<.5;G.openRecv=win?'U':'O';G.poss=G.openRecv;G.yard=kickStart();
  // playing one man's career: you are him and nobody else. o.st drops you into a game already going
  if(o.pro){G.pro=o.pro;G.plog=[];G.tod=o.tod;G.aura=o.aura;G.lim=o.lim||0;G.skipIntro=!!o.st||!!o.drill;if(o.drill)G.drill=o.drill;if(o.st){Object.assign(G.c,{q:o.st.q,clock:o.st.clock*qLen/900});G.su=o.st.su;G.so=o.st.so;G.poss='U'}}
  show('game');updateBoard();hint('');
  const away=o.userHome?o.oppT:o.userT,home=o.userHome?o.userT:o.oppT;
  playIntro(()=>{
  if(G.pro)return G.drill?PRO.drillNext():nextDrive();
  if(season&&season.car&&!G.prac&&!o.onEnd&&o.m)return overlay(`<h2>${esc(away.city)} at ${esc(home.city)}</h2>`,[['Kick off',nextDrive]],'low');
  overlay(`<p class="kicker">${esc(o.label)}${G.playoff?', playoffs':''}</p><h2>${esc((away.city+' '+away.name).trim())} at ${esc((home.city+' '+home.name).trim())}</h2><p>${o.oppT.off?`Their overall: offense ${o.oppT.off}, defense ${o.oppT.def}. Yours: ${o.userT.off} and ${o.userT.def}.`:''}</p><p>${win?'You won the toss and will receive.':'They won the toss and will receive.'}</p>`,[['Kick off',nextDrive]],'low');
  });
}
function updateBoard(){try{setTimeout(clockPill,0)}catch(_){}
  {const b=$('#bugTO');if(b&&G){b.className='bto'+(G.poss==='U'&&!G.demo?' on':'')+(G.pending>0&&G.timeouts>0&&(G.phase==='pre'||G.phase==='set')?'':' off');$('#bugTOn').textContent=G.timeouts;b.onclick=e=>{e.stopPropagation();e.preventDefault();if(b.classList.contains('off'))return;callTimeout();try{SND.whistle()}catch(_){}}}}
  if(!G)return;const homeT=G.userHome?G.userT:G.oppT,awayT=G.userHome?G.oppT:G.userT;
  const set=(p,t,s,isUser)=>{const b=$('#n'+p);b.textContent=t.abbr;b.style.background=t.c1;b.style.color=t.c2;$('#s'+p).textContent=s;
    $('#p'+p).textContent=(G.poss==='U')===isUser&&G.poss?'\u25B8':'';$('#to'+p).innerHTML=isUser?[0,1,2].map(i=>`<i class="${i<G.timeouts?'':'off'}"></i>`).join(''):''};
  set('A',awayT,G.userHome?G.so:G.su,!G.userHome);set('H',homeT,G.userHome?G.su:G.so,G.userHome);
  const q=G.c.q;$('#qq').textContent=q>=5?'OT':['1ST','2ND','3RD','4TH'][q-1];$('#cc').textContent=fmtClock(G.c.clock);G.runV0=performance.now();
  $('#dd').textContent=G.poss==='U'&&G.down?(G.twoPt?'2-point try':downTxt()+' \u00B7 '+spotTxt(G.yard)):'';
}
function nextDrive(){if(!G)return;if(G.poss==='O')oppDrive();else userDrive()}
function endPossession(who,r){
  if(who==='U')zoneClear();
  if(G.ot){G.ot[who]=true;if(G.ot.U&&G.ot.O&&G.su!==G.so)return endGame()}
  G.down=0;G.ents=[];G.engs=[];G.pending=0;G.phase='idle';
  if(r.ev==='half'){G.poss=G.openRecv==='U'?'O':'U';G.yard=kickStart();G.c.q=3;G.c.clock=G.c.qLen;G.timeouts=3;updateBoard();
    return overlay(`<h3>Halftime</h3><p class="big">${G.userT.abbr} ${G.su} - ${G.so} ${G.oppT.abbr}</p><p>${G.poss==='U'?'You receive the second-half kickoff.':'They receive the second-half kickoff.'}</p>`,[['Start 2nd half',nextDrive]])}
  if(r.ev==='end'){
    if(G.su!==G.so)return endGame();
    if(!G.ot){G.ot={U:false,O:false};G.c.q=5;G.c.clock=G.otLen;G.timeouts=2;G.poss=Math.random()<.5?'U':'O';G.yard=kickStart();updateBoard();
      return overlay(`<h3>Overtime</h3><p>Tied at ${G.su}. Both teams get a possession, then the next score wins.</p><p>${G.poss==='U'?'You receive.':'They receive.'}</p>`,[['Start overtime',nextDrive]])}
    if(G.playoff){G.c.q++;G.c.clock=G.otLen;G.poss=who==='U'?'O':'U';G.yard=r.next;updateBoard();return overlay('<h3>Still tied</h3><p>Another overtime period.</p>',[['Continue',nextDrive]])}
    return endGame();
  }
  G.poss=r.again?who:(who==='U'?'O':'U');G.yard=r.next;nextDrive();
}
function oppDrive(){
  if(G.pro)return PRO.theirs();
  if(!G.bKick&&!G.demo){G.bKick=1;booth('kickoff',{},3)}
  G.tipOpp=1;G.ents=[];G.engs=[];G.carrier=null;G.ball=null;G.phase='idle';G.meter=null;hint('');updateBoard();
  const late=(G.c.q===2||G.c.q>=4)&&G.c.clock<=240&&!G.demo,dto0=late&&dfxAuto()&&(G.su<=G.so||G.c.q===2)?G.timeouts:0;
  const c={yard:G.yard,q:G.c.q,clock:G.c.clock,qLen:G.c.qLen,sO:G.so,sD:G.su,dto:dto0},log=[];
  const r=simDrive(Object.assign({},G.oppT,{off:G.oppT.off+(G.simB||0)}),G.userT,c,log),O=G.oppT;
  const spot=y=>y===50?'50':y<50?O.abbr+' '+y:G.userT.abbr+' '+(100-y);
  const line=e=>`<div><span class="t">${e.q>=5?'OT':'Q'+e.q} ${fmtClock(e.clock)}, ${ORD[e.down-1]||''}&amp;${e.dist} ${spot(e.yard)}.</span> ${esc(e.text)}</div>`;
  let i=0;
  const finish=()=>{clearInterval(G.logT);G.logT=null;G.c.q=c.q;G.c.clock=c.clock;if(dto0)G.timeouts=c.dto;G.so+=r.ptsO;G.su+=r.ptsD;if(G.box){const B=G.box.o;B.yds+=r.yards||0;B.plays+=r.plays||0;B.drives++;if(r.ptsO>=6)B.td++;if(r.ptsD||/intercept|fumble|picked/i.test(r.result||''))B.to++}updateBoard();
    try{boothOpp(r)}catch(e){}
    const head=r.ptsO>=6?'Touchdown, '+O.name:r.ptsO===3?'Field goal, '+O.name:r.ptsD===7?'Pick six for your defense!':r.ptsD===2?'Safety for your defense!':r.result;
    overlay(`<p class="kicker">${esc(O.city)} ${esc(O.name)} drive: ${r.plays} plays, ${r.yards} yards</p><h3>${esc(head)}</h3><div class="log">${log.map(line).join('')}</div><p class="big">${G.userT.abbr} ${G.su} - ${G.so} ${O.abbr}</p>`,[[r.ev?'Continue':'Take the field',()=>endPossession('O',r)]]);
    const lg=$('#ov .log');if(lg)lg.scrollTop=lg.scrollHeight;
  };
  if(!G.demo){const head=r.ptsO>=6?'Touchdown, '+O.name:r.ptsO===3?'Field goal, '+O.name:r.ptsD===7?'Pick six for your defense!':r.ptsD===2?'Safety for your defense!':r.result;
    dfxStart({log,r,c0:{yard:G.yard},cEnd:c,clk0:G.c.clock,q0:G.c.q,head,apply:()=>{G.c.q=c.q;G.c.clock=c.clock;if(dto0)G.timeouts=c.dto;G.so+=r.ptsO;G.su+=r.ptsD;if(G.box){const B=G.box.o;B.yds+=r.yards||0;B.plays+=r.plays||0;B.drives++;if(r.ptsO>=6)B.td++;if(r.ptsD||/intercept|fumble|picked/i.test(r.result||''))B.to++}updateBoard();try{boothOpp(r)}catch(e){}},done:()=>endPossession('O',r)});return}
  G.logFinish=finish;
  overlay(`<p class="kicker">${esc(O.city)} ${esc(O.name)} ball at the ${spot(G.yard)}</p><div class="log" id="dlog"></div>`,[['Skip',finish,'alt']]);
  G.logT=setInterval(()=>{if(!G)return;if(i>=log.length)return finish();const lg=$('#dlog');if(!lg)return;lg.insertAdjacentHTML('beforeend',line(log[i]));lg.scrollTop=lg.scrollHeight;$('#cc').textContent=fmtClock(log[i].clock);i++},420);
}
function spotHide(){}
const DFX_BIG={sack:'SACK!',int:'PICKED OFF!',pick6:'PICK SIX!',fum:'FUMBLE!',safety:'SAFETY!',tod:'STOPPED!'};
const DFX_TAG={run:['RUN','#4fd8ff'],pass:['PASS','#6cff8a'],inc:['INCOMPLETE','#9aa3c0'],sack:['SACK','#ffd23f'],int:['INTERCEPTION','#ffd23f'],fum:['FUMBLE','#ffd23f'],pen:['FLAG','#ffd23f'],fg:['FIELD GOAL','#c07bff'],punt:['PUNT','#9aa3c0'],xp:['EXTRA POINT','#c07bff'],td:['TOUCHDOWN','#ff5a47'],pick6:['PICK SIX','#ffd23f'],safety:['SAFETY','#ffd23f'],tod:['4TH DOWN STOP','#ffd23f'],info:['','#9aa3c0'],to:['TIMEOUT','#ff5a47']};
const DFXKEY='gridiron_dfx_auto';
let DFX=null;
const dfxAuto=()=>{try{return localStorage.getItem(DFXKEY)==='1'}catch(e){return false}};
function dfxStart(o){
  hideOv();
  let el=$('#dfx');if(!el){el=document.createElement('div');el.id='dfx';$('#stage').appendChild(el)}
  DFX=Object.assign(o,{i:-1,busy:false,ball:o.c0.yard,auto:dfxAuto(),stops:0});
  const O=G.oppT,U=G.userT;
  el.innerHTML=`<div class="dv" style="--o1:${O.c1};--u1:${U.c1}">
    <div class="df-top"><span class="df-who"><b>${esc(O.abbr)}</b> BALL</span><span class="df-clk" id="dfClk"></span><span class="df-sc"><b>${esc(U.abbr)}</b> <i id="dfSu">${G.su}</i> - <i id="dfSo">${G.so}</i> <b>${esc(O.abbr)}</b></span></div>
    <canvas id="dfField" width="1280" height="150"></canvas>
    <div class="df-card" id="dfCard"></div>
    <div class="df-btns"><button class="df-b df-to" id="dfTO" style="display:none"></button><button class="df-b" id="dfAuto">${DFX.auto?'AUTO: ON':'AUTO: OFF'}</button><button class="df-b" id="dfSim">SIM DRIVE</button><button class="df-b df-go" id="dfNext">NEXT PLAY</button></div>
    </div>`;
  el.className='on';
  el.onclick=e=>{if(e.target.closest('#dfAuto')){DFX.auto=!DFX.auto;try{localStorage.setItem(DFXKEY,DFX.auto?'1':'0')}catch(_){}e.target.textContent=DFX.auto?'AUTO: ON':'AUTO: OFF';if(DFX.auto&&!DFX.busy)dfxNext();return}
    if(e.target.closest('#dfSim'))return dfxSkip();if(DFX&&DFX.rp){DFX.rp.skip=1;return}dfxNext()};
  dfxTO();dfxField();dfxCard({k:'info',text:`${O.city} ${O.name} take over at the ${dfxSpot(o.c0.yard)}.`,pre:{down:1,dist:Math.min(10,100-o.c0.yard),yard:o.c0.yard}},true);
  if(DFX.auto)DFX.at=setTimeout(dfxNext,900);
}
const dfxSpot=y=>y===50?'50':y<50?G.oppT.abbr+' '+y:G.userT.abbr+' '+(100-y);
function dfxTO(){const b=$('#dfTO'),D=DFX;if(!b||!D)return;const exp=!!D.r.ev||D.cEnd.q!==D.q0,late=(D.q0===2||D.q0>=4)&&D.clk0<=240&&!G.demo,used=exp?D.clk0:D.clk0-D.cEnd.clock,left=used-(D.refund||0)-6;
  if(!late||G.timeouts<=0||left<6||D.ended){b.style.display='none';return}b.style.display='';b.textContent=`TIMEOUT (${G.timeouts})`;
  b.onclick=e=>{e.stopPropagation();const sv=Math.min(35,left);G.timeouts--;D.refund=(D.refund||0)+sv;updateBoard();toast(`TIMEOUT: saved ${sv}s`);try{SND.whistle()}catch(_){}dfxTO()}}
function dfxField(){const cv=$('#dfField');if(!cv||!DFX)return;const g=cv.getContext('2d'),W=1280,H=150,X=y=>W-96-clamp(y,0,100)*(W-192)/100,e=DFX.cur,pre=e&&e.pre;g.clearRect(0,0,W,H);
 for(let i=0;i<20;i++){g.fillStyle=i%2?'#2c4a22':'#31522a';g.fillRect(96+i*(W-192)/20,0,(W-192)/20+1,H)}g.fillStyle=G.userT.c1;g.fillRect(0,0,96,H);g.fillStyle=G.oppT.c1;g.fillRect(W-96,0,96,H);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.font='800 44px "Saira Condensed",sans-serif';for(const[x,t,r]of[[48,G.userT.abbr,-1],[W-48,G.oppT.abbr,1]]){g.save();g.translate(x,H/2);g.rotate(r*Math.PI/2);g.fillText(t,0,2);g.restore()}
 g.fillStyle='rgba(255,255,255,.5)';for(let y=0;y<=100;y+=5)g.fillRect(X(y)-1,0,y%10?1:2,H);g.fillStyle='rgba(255,255,255,.62)';g.font='700 26px "Saira Condensed",sans-serif';for(let y=10;y<100;y+=10)g.fillText(String(y<=50?y:100-y),X(y),H-22);
 if(pre&&!e.end){g.fillStyle='#3f8cff';g.fillRect(X(pre.yard)-2,0,4,H);if(pre.yard+pre.dist<100){g.fillStyle='#ffc93f';g.fillRect(X(pre.yard+pre.dist)-2,0,4,H)}}const bx=X(DFX.ball);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(bx,H/2+9,20,6,0,0,7);g.fill();g.fillStyle='#7a3a1c';g.beginPath();g.ellipse(bx,H/2,21,12,0,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.moveTo(bx-8,H/2);g.lineTo(bx+8,H/2);g.stroke()}
function dfxBallTo(y,ms=420){const y0=DFX.ball,t0=performance.now();const f=()=>{if(!DFX)return;const k=Math.min(1,(performance.now()-t0)/ms);DFX.ball=y0+(y-y0)*(1-(1-k)*(1-k));dfxField();if(k<1)requestAnimationFrame(f)};f()}
function dfxCard(e,first){const el=$('#dfCard');if(!el)return;DFX.cur=e;const k=e.k||'info',tg=DFX_TAG[k]||DFX_TAG.info,pre=e.pre,mine=e.dp&&k!=='pen',big=!!DFX_BIG[k];
  const yd=e.y!=null&&['run','pass','sack','td'].includes(k)?`<div class="df-yd ${e.y>0?'bad':'good'}">${e.y>0?'+':''}${e.y}<small>YDS</small></div>`:'';
  const dn=pre?`<div class="df-dn">${ORD[pre.down-1]||''} &amp; ${pre.yard+pre.dist>=100?'GOAL':pre.dist}<small>${dfxSpot(pre.yard)}</small></div>`:'';
  const who=mine?`<div class="df-me"><span class="jn">${esc(String(e.dp.num??''))}</span><div><small>${k==='int'?'PICK BY':k==='sack'?'SACK BY':k==='fum'?'FORCED BY':'STOP BY'}</small><b>${esc(lastNameOf(e.dp.name))}</b><em>${esc(e.dp.pos||'')} </em></div></div>`:'';
  el.className='df-card'+(big?' big':'');void el.offsetWidth;el.classList.add('in');
  el.innerHTML=`<div class="df-l">${tg[0]?`<span class="df-tag" style="--t:${tg[1]}">${tg[0]}</span>`:''}${dn}</div><div class="df-mid">${yd}<p>${esc(e.text||'')}</p></div>${who}`;
  const c=$('#dfClk');if(c&&e.clock!=null)c.textContent=(e.q>=5?'OT':'Q'+e.q)+' '+fmtClock(e.clock)}
function dfxNext(){if(!DFX||DFX.busy)return;clearTimeout(DFX.at);DFX.i++;const L=DFX.log;
  if(DFX.i>=L.length)return dfxEnd();
  const e=L[DFX.i];dfxCard(e);
  const pre=e.pre;if(pre){let y=pre.yard;if(['run','pass','sack','pen'].includes(e.k))y=clamp(pre.yard+(e.y||0),0,100);else if(e.k==='int'||e.k==='fum'||e.k==='pick6')y=clamp(pre.yard+(e.air||0),0,100);dfxBallTo(y)}
  if(e.k==='td')dfxBallTo(100);
  if(DFX_BIG[e.k]&&e.dp&&!e.prevBig){DFX.busy=true;try{SND.crunch(true)}catch(_){}setTimeout(()=>{if(!DFX||DFX.ended)return;
      try{SND.cheer(1)}catch(_){}
      setTimeout(()=>{if(!DFX)return;DFX.busy=false;if(DFX.auto)DFX.at=setTimeout(dfxNext,400)},900)},250);return}
  if(e.k==='td'){try{SND.groan(.8)}catch(_){}}
  if(DFX.auto)DFX.at=setTimeout(dfxNext,e.k==='info'?600:1150)}
function dfxSkip(){if(!DFX)return;clearTimeout(DFX.at);if(DFX.rp)DFX.rp.skip=1;DFX.i=DFX.log.length-1;DFX.busy=false;spotHide();const e=DFX.log[DFX.i];if(e)dfxCard(e);dfxEnd()}
function dfxEnd(){const D=DFX;if(!D)return;if(D.ended){const b=$('#dfNext');if(b&&!b.onclick)b.onclick=ev=>{ev.stopPropagation();dfxClose();D.done()};return}try{dfxEnd2(D)}catch(err){console.error(err);const b=$('#dfNext');if(b){b.textContent='CONTINUE';b.onclick=ev=>{ev.stopPropagation();dfxClose();D.done()}}}}
function dfxEnd2(D){D.ended=1;clearTimeout(D.at);D.apply();if(D.refund){const r0=D.r;if(r0.ev){G.c.q=D.q0;G.c.clock=Math.max(1,D.refund);if(/^(End of half|Time expires)$/.test(r0.result||'')){r0.result='Clock saved';G.yard=D.cEnd.yard;D.done=()=>{G.poss='O';oppDrive()}}r0.ev=null}else G.c.clock=Math.min(D.clk0,G.c.clock+D.refund);updateBoard()}const tb=$('#dfTO');if(tb)tb.style.display='none';const r=D.r,O=G.oppT;const s1=$('#dfSu'),s2=$('#dfSo');if(s1)s1.textContent=G.su;if(s2)s2.textContent=G.so;
  const bad=r.ptsO>0,good=r.ptsD>0||/Interception|Fumble|downs|Pick|Safety/.test(r.result||''),el=$('#dfCard');
  if(el){el.className='df-card end '+(bad?'bad':good?'good':'');el.innerHTML=`<div class="df-endk">${bad?esc(O.abbr)+' SCORE':good?'TAKEAWAY':'DRIVE OVER'}</div><div class="df-endh">${esc(D.head)}</div><div class="df-ends">${r.plays} PLAYS · ${r.yards} YDS</div>`}
  const nx=$('#dfNext');if(nx){nx.textContent=r.ev?'CONTINUE':'TAKE THE FIELD';nx.onclick=ev=>{ev.stopPropagation();dfxClose();D.done()}}const sm=$('#dfSim');if(sm)sm.style.visibility='hidden';
  if(D.auto)D.at=setTimeout(()=>{if(DFX===D){dfxClose();D.done()}},1800)}
function dfxClose(){const el=$('#dfx');if(el){el.className='';el.innerHTML=''}if(DFX)clearTimeout(DFX.at);DFX=null;spotHide()}
function userDrive(){if(G.pro&&!G.carded)return PRO.drive();if(G.pro)G.carded=0;G.tempo='normal';if(!G.bKick&&!G.demo){G.bKick=1;setTimeout(()=>booth('kickoff',{},3),300)}G.down=1;G.fd=Math.min(G.yard+10,100);G.twoPt=false;G.pending=0;preSnap();0&&toast('Ball on the '+spotTxt(G.yard))}
function playSVG(r,col){
  const X=x=>10+x*1.5,Y=y=>2+y*.78,m=y=>y<MID?1:-1;let s=`<svg viewBox="0 0 80 46" aria-hidden="true"><line x1="${X(0)}" y1="0" x2="${X(0)}" y2="46" stroke="#fff" stroke-opacity=".6"/>`;
  for(const k of OL)s+=`<rect x="${X(FORM[k][0])-1.5}" y="${Y(FORM[k][1])-1.5}" width="3" height="3" fill="#eee"/>`;
  RCV.forEach((k,i)=>{const [fx,fy]=FORM[k];const rt=r[k];let pts=[[X(fx),Y(fy)]];
    if(Array.isArray(rt)){for(const [a,b] of rt)pts.push([X(Math.min(44,fx+a)),Y(clamp(fy+b,1,52))])}
    else if(rt&&rt!=='block'){for(const [a,b] of ROUTES[rt])pts.push([X(Math.min(44,fx+a)),Y(clamp(fy+b*m(fy),1,52))])}
    if(pts.length>1)s+=`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="1.6"/><circle cx="${pts.at(-1)[0]}" cy="${pts.at(-1)[1]}" r="1.8" fill="${col}"/>`;
    else if(rt==='block')s+=`<line x1="${X(fx)}" y1="${Y(fy)}" x2="${X(fx)+3}" y2="${Y(fy)}" stroke="#fff" stroke-width="1.5"/>`;
    s+=`<circle cx="${X(fx)}" cy="${Y(fy)}" r="2.2" fill="${KEYCOL[i]}"/>`});
  return s+'</svg>';
}
function runSVG(k){const X=x=>10+x*1.5,Y=y=>2+y*.78;let s=`<svg viewBox="0 0 80 46" aria-hidden="true"><line x1="${X(0)}" y1="0" x2="${X(0)}" y2="46" stroke="#fff" stroke-opacity=".6"/>`;for(const o of OL)s+=`<rect x="${X(-1)-1.5}" y="${Y(FORM[o][1])-1.5}" width="3" height="3" fill="#eee"/>`;
  const p={iz:`${X(-5)},${Y(MID+2.5)} ${X(-2)},${Y(MID+1)} ${X(14)},${Y(MID)}`,counter:`${X(-5)},${Y(MID+2.5)} ${X(-4)},${Y(MID-2)} ${X(-2)},${Y(MID+3)} ${X(14)},${Y(MID+8)}`,tossL:`${X(-5)},${Y(MID+2.5)} ${X(-3)},${Y(MID-9)} ${X(12)},${Y(MID-14)}`,tossR:`${X(-5)},${Y(MID+2.5)} ${X(-3)},${Y(MID+11)} ${X(12)},${Y(MID+15)}`,sneak:`${X(-1.5)},${Y(MID)} ${X(6)},${Y(MID)}`}[k]||`${X(-5)},${Y(MID+2.5)} ${X(-2)},${Y(MID)} ${X(14)},${Y(MID)}`;
  return s+`<polyline points="${p}" fill="none" stroke="#ffd23f" stroke-width="2"/></svg>`}
function spSVG(){return`<svg viewBox="0 0 80 46" aria-hidden="true"><rect x="36" y="8" width="3" height="30" fill="#ffd23f"/><rect x="24" y="8" width="27" height="3" fill="#ffd23f"/><ellipse cx="40" cy="40" rx="6" ry="3.5" fill="#7a3f14"/></svg>`}
const COACH={
 c2:{tip:'Cover 2 leaves holes at the sideline behind the corners and down the middle between the two safeties.',picks:{'Smash':'The corner route sits over the cornerback and under the safety.','Four verts':'Two seams split the safeties.','Flood':'Three levels to one side stress the corner.','Curl flat':'Curls settle in the holes between the underneath defenders.','Dagger':'The seam clears the safety and the dig sits behind the linebackers.','Sail':'Three levels to the sideline, the corner route lands in the hole.','Post wheel':'The wheel runs up the sideline behind the corner.'}},
 c3:{tip:'Cover 3 has three deep defenders, so the flats and the seams are open.',picks:{'Curl flat':'The flat route outnumbers the outside defender.','Four verts':'Four deep routes against three deep defenders.','Flood':'High, middle and low routes to one side, one of them is open.','Stick':'Quick hitters underneath the deep thirds.','Levels':'Two in-breakers at different depths stretch the underneath zones.','Y cross':'The tight end crosses under the deep thirds.','Texas':'The back angles inside where the hook defender just left.','Sail':'Flat, out and corner overload one side.'}},
 c4:{tip:'Cover 4 drops four deep, so everything underneath is soft.',picks:{'Curl flat':'Plenty of room in front of the deep defenders.','Stick':'Quick, easy completions underneath.','Mesh':'Crossers run under the deep zones.','HB screen':'Four deep means fewer people near the line.','Spacing':'Five short routes spread the underneath defenders thin.','Snag':'The snag sits in the soft spot in front of the safeties.','Shallow cross':'The shallow runs under everything.','Drive':'Drag and dig in front of the deep zones.'}},
 man:{tip:'Man coverage: every receiver has a defender on him. Crossing routes and picks beat it.',picks:{'Mesh':'Crossers rub defenders off each other.','Slant flat':'Slants win inside leverage fast.','PA crossers':'Play action freezes the linebackers, then crossers run away from them.','HB wheel':'A linebacker usually cannot run with the back.','Shallow cross':'The crosser runs away from his man.','Drive':'Drag and dig crossers rub defenders.','Quick outs':'Outs at five yards win before the defender recovers.','Texas':'The back on a linebacker is a mismatch.','Slot fade':'One-on-one with the slot defender.'}},
 blitz:{tip:'They are bringing extra rushers. Get the ball out fast or screen it.',picks:{'HB screen':'Let the rush through, then dump it to the back.','Bubble screen':'Instant throw to the outside.','Slant flat':'Quick slants beat the blitz before it gets home.','Stick':'Three-step drop, ball out on time.','WR screen':'Instant throw outside, blockers out front.','Quick outs':'Three-step drop, ball out before they get home.','RPO bubble':'Read the blitzer and throw the bubble.','Spacing':'Short hot routes everywhere.'}},
 c0:{tip:'Cover 0: everyone is blitzing or in man with no deep help. Throw hot or take a shot.',picks:{'Bubble screen':'Nobody is left to cover the flat.','HB screen':'The rush runs right past the back.','Four verts':'No safety deep, one beat defender is a touchdown.','Slant flat':'Hot throw before the pressure arrives.','WR screen':'No one left in the flat.','Slot fade':'No safety help over the top.','Quick outs':'Hot throws before the pressure arrives.','Hail Mary':'Nobody deep. Throw it up.'}}};
function coachPicks(){const C=COACH[G.dcall]||{picks:{}},out={...C.picks};const R=G.userT.roster,O=G.oppT.roster;
  const ol=['LT','LG','C','RG','RT'].reduce((a,k)=>a+Rt(R[k],'rbk'),0)/5,dl=['DE1','DT1','DT2','DE2'].reduce((a,k)=>a+Rt(O[k],'str'),0)/4;
  if(ol-dl>=3){out['Inside zone']='Your line is stronger than theirs, so expect running lanes.';out['Power']='Your line can move theirs. Run behind it.'}
  return{tip:C.tip,picks:out,line:ol-dl}}
function pbItems(){
  const it=[],CP=coachPicks();
  PASS.forEach(p=>it.push({n:p.n,kind:'pass',cat:p.d,play:p,tags:p.d+(p.d==='mid'?' medium':'')+' pass'}));
  RUNPLAYS.forEach(r=>{if(r.run==='sneak'&&G.fd-G.yard>2)return;it.push({n:r.n,kind:'run',cat:'run',run:r.run,tags:'run'})});
  (G.customFn()||[]).forEach(p=>it.push({n:p.n,kind:'pass',cat:'custom',play:p,tags:'custom pass'}));
  if(!G.twoPt){
    const fgD=117-G.yard,lead=G.su-G.so,late=(G.c.q===2||G.c.q>=4)&&G.c.clock<=45;
    if(G.down===4)it.push({n:'Punt',kind:'sp',cat:'special',act:doPunt,tags:'special kick punt',hot:true});
    if(fgD<=62&&(G.down===4||late))it.push({n:`Field goal ${fgD} yds, ${Math.round(fgProb(fgD,G.userT.roster.K)*100)}%`,kind:'sp',cat:'special',act:()=>doFG(fgD),tags:'special kick fg field goal',hot:true});
    if(lead>0&&G.c.q>=4&&G.c.clock<=130)it.push({n:'Kneel',kind:'sp',cat:'special',act:doKneel,tags:'special kneel',hot:true});
    if(G.pending>0&&G.timeouts>0)it.push({n:`Timeout, ${G.timeouts} left`,kind:'sp',cat:'special',act:callTimeout,tags:'special timeout'});
    if(G.pending>0&&(crunch()||G.c.q>=4&&G.su<G.so))it.push({n:'Spike the ball (stops clock, costs a down)',kind:'sp',cat:'special',act:()=>{hideOv();setupFormation();G.phase='set';doSpike()},tags:'special spike clock',hot:true});
    it.push({n:'Sim rest of game',kind:'sp',cat:'special',act:simRest,tags:'special sim'});
  }
  const SC=sitCoach();for(const x of it){if(SC.picks.includes(x.n)){x.coach=true;x.tags+=' coach'}if(x.kind!=='sp')x.cd=(G.cool||{})[x.n]||0}
  return it;
}
function openPlaybook(){
  G.pbN=(G.pbN||0)+1;try{boothPre()}catch(e){}
  G.phase='pre';G.draw=null;
  if(!G.pb)G.pb={cat:'coach',q:'',sel:0};G.pb.cat='coach';
  const pb=G.pb;pb.sel=0;
  overlay(`<div class="pbtop"><input id="pbq" placeholder="Type to search plays" autocomplete="off" spellcheck="false" aria-label="Search plays" value="${esc(pb.q)}"><div class="pbtabs" id="pbtabs" role="tablist"></div></div><p class="kicker" style="margin:4px 0">${G.twoPt?'Two-point try from the 2':downTxt()+' \u00B7 '+spotTxt(G.yard)}${G.pending?', clock running':''}.</p><p class="coach"><b>Coach:</b> ${esc(sitCoach().tip)} <button class="btn" id="pbPeek">Hold to see the defense</button></p>${objHTML()}<div class="pbgrid" id="pbgrid"></div>`,[],'pbook');
  const inp=$('#pbq');
  inp.oninput=()=>{pb.q=inp.value;pb.sel=0;renderPB()};
  inp.onkeydown=pbKey;
  const pk=$('#pbPeek');if(pk){const ov=$('#ov'),on=e=>{e.preventDefault();ov.style.opacity='0'},off=()=>{ov.style.opacity=''};pk.addEventListener('pointerdown',on);pk.addEventListener('pointerup',off);pk.addEventListener('pointerleave',off);pk.addEventListener('pointercancel',off)}
  renderPB();if(!(TOUCH||matchMedia('(pointer:coarse)').matches))setTimeout(()=>inp.focus({preventScroll:true}),0);
}
function pbKey(e){
  const pb=G.pb,n=pb.items.length,g=$('#pbgrid');const cols=g?getComputedStyle(g).gridTemplateColumns.split(' ').length:4;
  if(e.key==='ArrowRight')pb.sel=Math.min(n-1,pb.sel+1);else if(e.key==='ArrowLeft')pb.sel=Math.max(0,pb.sel-1);
  else if(e.key==='ArrowDown')pb.sel=Math.min(n-1,pb.sel+cols);else if(e.key==='ArrowUp')pb.sel=Math.max(0,pb.sel-cols);
  else if(e.key==='Enter'){e.preventDefault();return pickPB(pb.sel)}
  else if(e.key==='Tab'){const L=pbc(),i=L.findIndex(c=>c[0]===pb.cat);pb.cat=L[(i+(e.shiftKey?-1:1)+L.length)%L.length][0];pb.sel=0}
  else if(e.key==='Escape'){pb.q='';const i=$('#pbq');if(i)i.value='';pb.sel=0}
  else return;
  e.preventDefault();renderPB();
}
function pbc(){return PBCATS.filter(c=>c[0]!=='custom'||(season&&season.custom||[]).length)}
function renderPB(){
  const pb=G.pb,q=pb.q.toLowerCase().trim();
  let it=pbItems().filter(x=>pb.cat==='all'?(x.kind!=='sp'||x.hot):pb.cat==='coach'?(x.coach||x.hot):x.cat===pb.cat);
  if(q)it=it.filter(x=>(x.n+' '+x.tags).toLowerCase().includes(q));
  pb.items=it;pb.sel=clamp(pb.sel,0,Math.max(0,it.length-1));
  $('#pbtabs').innerHTML=pbc().map(([k,l])=>`<button class="tab${k===pb.cat?' on':''}" data-c="${k}" role="tab" aria-selected="${k===pb.cat}">${l}</button>`).join('');
  document.querySelectorAll('#pbtabs .tab').forEach(b=>b.onclick=()=>{pb.cat=b.dataset.c;pb.sel=0;renderPB();if(!(TOUCH||matchMedia('(pointer:coarse)').matches))$('#pbq').focus({preventScroll:true});else{const i=$('#pbq');if(i)i.blur()}});
  const lab=x=>x.kind==='pass'?(x.cat==='custom'?'Custom pass':x.cat==='pa'?'Play action':x.cat==='rpo'?'Run-pass option':(x.cat==='mid'?'Medium':x.cat[0].toUpperCase()+x.cat.slice(1))+' pass'):x.kind==='run'?'Run':'Special';
  $('#pbgrid').innerHTML=it.map((x,i)=>`<button class="card ${x.kind}${i===pb.sel?' sel':''}${x.cd>0?' cool':''}" data-i="${i}">${x.kind==='pass'?playSVG(x.play.r,'#fff'):x.kind==='run'?runSVG(x.run):spSVG()}<span>${esc(x.n)}</span><em>${lab(x)}</em>${x.cd>0?`<b class="cdn">${x.cd}</b>`:''}</button>`).join('')||'<p class="muted">No plays match. Press Esc to clear the search.</p>';
  document.querySelectorAll('#pbgrid .card').forEach(b=>b.onclick=()=>pickPB(+b.dataset.i));
  const s=$('#pbgrid .sel');if(s)s.scrollIntoView({block:'nearest'});
}
function pickPB(i){const x=G.pb.items[i];if(!x)return;if(x.cd>0){return}if(x.kind==='sp'){hideOv();x.act()}else choosePlay(x.kind,x.kind==='pass'?x.play:x.run)}
function callTimeout(){if(G.timeouts<=0||G.pending<=0)return;G.timeouts--;G.pending=0;updateBoard();toast('TIMEOUT: CLOCK STOPPED');clockBanner('CLOCK STOPPED \u00B7 TIMEOUT',false);tcKey='';if(G.phase==='pre'||!G.play){setupFormation();ctxOpen()}}
function preSnap(){
  if(G.hlCD>0)G.hlCD--;
  G.cool={};
  G.dcall=defCall();G.dblitz=Math.random()<.5;
  G.phase='pre';G.ball=null;G.carrier=null;G.result=null;G.meter=null;G.engs=[];G.mv=null;G.tk=null;G.celeb=null;titanClear();G.cineDone=false;G.forceInc=false;G.drawn=false;G.play=null;
  setupFormation();alignShell();updateBoard();hint('');
  if(G.pendZone){const pz=G.pendZone;G.pendZone=null;toast((String(pz.name||'').split(' ').slice(-1)[0]+' IS ON FIRE').toUpperCase(),true);try{boothAB('fire');SND.ability(true)}catch(e){}try{SND.horn()}catch(e){}}
  ctxOpen();
}
setInterval(()=>{if(!G||G.demo||!G.pending||G.logT||!(G.phase==='pre'||G.phase==='set'))return;const el=$('#cc');if(!el)return;
  const gone=Math.min(G.pending,(performance.now()-(G.runV0||performance.now()))/1000*3);el.textContent=fmtClock(Math.max(0,G.c.clock-gone))},250);
function clockBanner(t,run){return;const st=$('#stage');if(!st)return;let el=$('#clkb');if(!el){el=document.createElement('div');el.id='clkb';st.appendChild(el)}el.textContent=t;el.className='on '+(run?'run':'stop');clearTimeout(clockBanner.h);clockBanner.h=setTimeout(()=>{el.className=''},2400)}
const STOPWHY={inc:'INCOMPLETE',oob:'OUT OF BOUNDS',td:'TOUCHDOWN',int:'TURNOVER',fumlost:'TURNOVER',safety:'SAFETY',dpi:'PENALTY'};
function ctxOpen(){
  if(!G)return;if(G.pro)return PRO.call();if(G.demo||G.twoPt)return openPlaybook();
  G.phase='pre';
  const fgD=117-G.yard,lead=G.su-G.so,q=G.c.q,eff=Math.max(0,G.c.clock-G.pending),endHalf=(q===2||q>=4),
    fgOk=fgD<=58,fgP=Math.round(fgProb(fgD,G.userT.roster.K)*100),fgB=[`Field goal (${fgD})<small></small>`,()=>{hideOv();doFG(fgD)}],
    sit=`${downTxt()} · ${spotTxt(G.yard)}`,
    toB=[];
  let title='',btns=null;
  if(q>=4&&lead>0&&eff<=120&&G.down<4){title='Run out the clock?';toB.length=0;btns=[[`Kneel<small>~${Math.min(eff,42)}s off the clock</small>`,()=>{hideOv();doKneel()}],['Keep playing<small>call a play</small>',()=>openPlaybook(),'alt']]}
  else if(endHalf&&fgOk&&eff<=30&&(q===2||lead>=-3)){title=q===2?'End of the half':'Game on the line';btns=[fgB,['Keep playing<small>call a play</small>',()=>openPlaybook(),'alt']]}
  else if(G.down===4){title='4th down';btns=[[`Punt<small>flip the field</small>`,()=>{hideOv();doPunt()}]];if(fgOk)btns.push(fgB);btns.push([`Go for it<small>${G.fd-G.yard} to go</small>`,()=>openPlaybook(),'alt'])}
  if(!btns)return openPlaybook();
  const run='';
  overlay(`<div class="dcard"><h3>${title}</h3><p class="dsit">${sit}</p>${run}<div class="dcard-b" id="dcb"></div></div>`,[],'center');
  const box=$('#dcb');for(const [l,fn,cls] of [...btns,...toB]){const b=document.createElement('button');b.className='btn '+(cls==='alt'?'':cls==='dto'?'dto':'primary');b.innerHTML=l;b.onclick=fn;box.appendChild(b)}
  try{syncTouch()}catch(_){}
}
const ROLEGRP=Object.fromEntries(POS.map(p=>[p[0],p[1]]));
function mkE(role,side,p,L){const f=FORM[role];const x=side==='D'?Math.min(119.5,L+f[0]):L+f[0];const g=ROLEGRP[role],ab=new Set(abilities(g,fullR(g,p)));if(p.abil===undefined)p.abil=abFor(p.name,g,p.ovr,'',false);if(p.xf===undefined)p.xf=xfFor(p.name,g,p.ovr,'');for(const a0 of abList(p)){ab.add(a0);if(a0==='spidey')ab.add('onehand')}return{role,side,p,ab,x,y:f[1],vx:0,vy:0,homeX:x,homeY:f[1],spd:runV(Rt(p,'spd'))*(ab.has('burner')?1.04:1),skin:p.skin,dist:0,down:0,stun:0,face:side==='O'?1:-1,hist:[],eng:null,catchT:0,throwT:0,moveT:0,tryCD:0,z:0,rot:0,dive:0}}
function setupFormation(){
  if(G)G.pkDone=0;
  const L=10+G.yard;G.los=L;const E=[],R={};
  for(const k of OFFK){const e=mkE(k,'O',G.userT.roster[k],L);e.zone=zoneOn(e.p);if(e.zone){e.scl=1.18;e.spd*=1.05}E.push(e);R[k]=e}
  for(const k of DEFK){const e=mkE(k,'D',G.oppT.roster[k],L);E.push(e);R[k]=e}
  G.ents=E;G.R=R;G.qb=R.QB;
}
function setRoute(e,rt){
  e.brkT=null;
  if(Array.isArray(rt)){e.wps=rt.map(([a,b])=>({x:Math.min(118.5,e.x+a),y:clamp(e.y+b,1.2,52.1)}));e.route='custom'}
  else{const m=e.homeY<MID?1:-1;e.wps=ROUTES[rt].map(([a,b])=>({x:Math.min(118.5,e.x+a),y:clamp(e.y+b*m,1.2,52.1)}));e.route=rt}
  e.wi=0;e.brk=0;e.pblock=false;
}
// put the front where it belongs and give every rusher his lane
function lineUp(){const t=G.play&&G.play.src&&G.play.src.r?!G.R.TE.wps:true;G.tr=TRENCH.world({R:G.R,qb:G.qb,los:G.los,mid:MID,rate:(e,k)=>Rt(e.p,k)});
  const ru=rushers();TRENCH.front(G.tr,{rush:ru.length>=3?ru:DL,te:true,mike:G.rp.mike,stunt:G.rp.stunt})}
function choosePlay(kind,p){
  hideOv();setupFormation();
  G.play={kind,name:kind==='pass'?p.n:RUNPLAYS.find(r=>r.run===p).n,run:kind==='run'?p:null,rec:null,rusher:null,startYard:G.yard,src:p,pa:kind==='pass'&&!!p.pa,rpo:kind==='pass'&&!!p.rpo};
  if(kind==='pass'){for(const k of RCV){const rt=p.r[k],e=G.R[k];if(rt==='mesh'){e.mesh=true;e.pblock=false}else if(!rt||rt==='block')e.pblock=true;else setRoute(e,rt)}}
  if(kind==='run'&&p==='sneak'){G.qb.x=G.los-1.3;G.qb.homeX=G.qb.x}
  G.rp=rushPlan();assignDefense();alignShell();lineUp();if(!G.demo){(G.dHist=G.dHist||[]).push(G.dcall);if(G.dHist.length>8)G.dHist.shift()}G.phase='set';G.draw=null;const cp=coachPicks().picks[G.play.name];hint(G.play.name);if(!G.demo)try{SND.set();setTimeout(()=>{if(G&&G.phase==='set')SND.qb('qb_set')},350)}catch(_){}
}
function saveCustom(){
  const r={};for(const k of RCV){const e=G.R[k];r[k]=e.custom?e.custom:(e.wps&&e.route!=='custom'?e.route:'block')}
  const arr=G.customFn();const n='Custom '+(arr.length+1);arr.push({n,d:'custom',r});G.saveFn();G.drawn=false;toast('SAVED: '+n.toUpperCase());hint(`Saved as "${n}". Find it under Custom in the playbook.`);
}
function defPlan(t){const ks=['c2','c3','c4','man','blitz','c0'],h=hashS(t.abbr+'|'+t.name),P={};for(const k of ks)P[k]=1;P[ks[h%6]]=3;P[ks[(h>>3)%6]]+=1.5;return P}
function defCall(){const d=G.fd-G.yard,P=G.dplan||{};let w=[['c2',3],['c3',4],['man',3],['blitz',2],['c4',2],['c0',1]];if(d>=8)w=[['c2',3],['c3',3],['c4',4],['man',1.5],['blitz',1.5],['c0',.5]];if(d<=3)w=[['c3',3],['man',4],['blitz',3],['c0',2]];if(G.yard>=90)w=[['man',4],['blitz',3],['c0',3]];return wpick(w.map(([k,v])=>[k,v*(P[k]||1)]))}
function alignShell(){const R=G.R,L=G.los,c=G.dcall,set=(k,dx,y)=>{const e=R[k];if(!e)return;e.x=Math.min(119.5,L+dx);if(y!=null)e.y=y};
  if(c==='c2'){set('S1',13,MID-12);set('S2',13,MID+12);set('CB1',1.6);set('CB2',1.6)}
  else if(c==='c4'){set('S1',11,MID-8);set('S2',11,MID+8);set('CB1',7.5);set('CB2',7.5)}
  else if(c==='c3'){set('S1',14,MID);set('S2',6,MID+9);set('CB1',6.5);set('CB2',6.5)}
  else if(c==='man'){set('S1',14,MID);set('S2',5.5,MID+7);set('CB1',1.4);set('CB2',1.4)}
  else if(c==='blitz'){set('S1',14,MID);set('S2',5,MID+7);set('CB1',1.6);set('CB2',1.6);set('LB2',1.8);if(G.dblitz){set('LB1',2.2);set('LB3',2.2)}}
  else if(c==='c0'){set('S1',4,MID-6);set('S2',4,MID+6);set('CB1',1.2);set('CB2',1.2);set('LB1',2);set('LB2',1.8);set('LB3',2)}}
// what the rush looks like this down: who comes, the gap the Mike hits, and any twist up front. Picked once, before the snap.
function rushPlan(){const c=G.dcall,far=G.fd-G.yard>=8,r=Math.random,P={drop:'',lb:[],stunt:'',mike:'',s:[]};
  if(c==='blitz'){P.lb=G.dblitz?['LB2','LB1']:r()<.72?['LB2']:['LB1']}else if(c==='c0')P.lb=r()<.6?['LB2','LB3']:['LB2','LB3','LB1'];
  else if((c==='c4'||c==='c3')&&r()<(far?.34:.08))P.drop=r()<.5?'DT2':'DT1';
  if(!P.drop&&P.lb.length<2&&r()<(far?.34:.2))P.stunt=wpick(P.lb.length?[['TT',1],['TER',1]]:[['TEL',3],['TER',3],['ETL',1.5],['ETR',1.5],['TT',2]]);P.mike=r()<.6?'AL':'BR';return P}
const rushers=()=>DEFK.filter(k=>G.R[k].rush);
function assignDefense(){
  const R=G.R;if(!G.dcall){G.dcall=defCall();G.dblitz=Math.random()<.5}const call=G.dcall,RP=G.rp||(G.rp=rushPlan());
  const Z=(e,dx,y,deep)=>{e.asg={t:'zone',dx,y,deep}};const M=(e,r)=>{e.asg={t:'man',r}};
  for(const k of DEFK){R[k].rush=false}for(const k of DL){R[k].rush=true;R[k].asg={t:'rush'}}
  if(call==='c0'){M(R.CB1,R.WR1);M(R.CB2,R.WR2);M(R.S1,R.WR3);M(R.S2,R.TE);M(R.LB1,R.RB);for(const k of RP.lb){R[k].rush=true;R[k].asg={t:'rush'}}}
  else if(call==='man'||call==='blitz'){M(R.CB1,R.WR1);M(R.CB2,R.WR2);M(R.S1,R.WR3);M(R.LB3,R.TE);Z(R.S2,16,MID,true);
    if(call==='blitz'){for(const k of RP.lb){R[k].rush=true;R[k].asg={t:'rush'}}if(RP.lb.length<2)M(RP.lb[0]==='LB2'?R.LB1:R.LB2,R.RB)}else{M(R.LB1,R.RB);R.LB2.asg={t:'spy'}}}
  else if(call==='c4'){Z(R.CB1,14,8,true);Z(R.CB2,14,45.3,true);Z(R.S1,13,19,true);Z(R.S2,13,34.3,true);Z(R.LB1,6,15);Z(R.LB2,7,MID);Z(R.LB3,6,38)}
  else if(call==='c2m'){M(R.CB1,R.WR1);M(R.CB2,R.WR2);M(R.LB1,R.WR3);M(R.LB3,R.TE);M(R.LB2,R.RB);Z(R.S1,17,15,true);Z(R.S2,17,38.3,true)}
  else if(call==='c2'){Z(R.CB1,5,8);Z(R.CB2,5,45.3);Z(R.S1,17,15,true);Z(R.S2,17,38.3,true);Z(R.LB1,8,18);Z(R.LB2,8,MID);Z(R.LB3,8,35)}
  else{Z(R.CB1,15,9,true);Z(R.CB2,15,44.3,true);Z(R.S2,19,MID,true);Z(R.S1,6,12);Z(R.LB1,7,20);Z(R.LB2,7,MID+2);Z(R.LB3,6,41)}
  if(RP.drop&&G.play.kind==='pass'){R[RP.drop].rush=false;Z(R[RP.drop],4.5,MID+(RP.drop==='DT1'?-1.5:1.5))}
  G.play.read=null;for(const k of DEFK){const e=R[k];e.bite=0;if(e.rush||DL.includes(k))continue;
    if(G.play.pa){const base=k.startsWith('LB')?.8:k.startsWith('S')?.55:.18;e.bite=clamp(base*(.55+(92-Rt(e.p,'cov'))*.03),0,1.2)}
    else if(G.play.rpo&&k.startsWith('LB')){e.bite=k==='LB2'?(Math.random()<.55?1:0):(Math.random()<.35?.6:0)}}
  if(G.play.rpo&&!R.LB2.rush)G.play.read=R.LB2;
  for(const k of DEFK){const e=R[k];e.react=(.1+(99-Rt(e.p,'cov'))*.004)*G.covM;e.laneTried=false;e.readT=DL.includes(k)?0:e.asg.t==='man'?.55:k.startsWith('LB')?.22:.38;if(e.rush)e.readT=0}
}
const TEMPO={normal:'NORMAL',hurry:'HURRY UP',milk:'MILK IT'};
const crunch=()=>G&&G.c&&(G.c.q===2||G.c.q>=4)&&G.c.clock<=120;
function tempoRun(){return G&&G.pending?G.pending:0}
function tempoCycle(){if(!G)return;const L=['normal','hurry','milk'];G.tempo=L[(L.indexOf(G.tempo||'normal')+1)%3];clockPill();tcKey='';toast('TEMPO: '+TEMPO[G.tempo])}
function clockAnim(from,to){const el=$('#cc');if(!el||from<=to)return;const t0=performance.now(),D=Math.min(900,250+(from-to)*12);const f=n=>{const k=Math.min(1,(n-t0)/D),v=Math.round(from-(from-to)*k);el.textContent=fmtClock(v);el.classList.add('run');if(k<1)requestAnimationFrame(f);else{el.classList.remove('run');updateBoard()}};requestAnimationFrame(f)}
function clockPill(){const el=$('#clkp');if(el)el.className=''}
function doSpike(){if(!G||G.phase!=='set'||!G.pending)return;const secs=Math.min(G.pending,7)+1,from=G.c.clock;const ev=tick(G.c,secs);G.pending=0;G.down++;clockAnim(from,G.c.clock);toast('SPIKE: CLOCK STOPPED');try{SND.whistle(true)}catch(_){}
  const ee=evEnd(ev);if(ee){G.phase='idle';updateBoard();return overlay(`<h3>${ee==='half'?'End of the half':'Time expires'}</h3>`,[['Continue',()=>endPossession('U',{ev:ee,next:kickStart()})]])}
  if(G.down>4){updateBoard();return overlay('<h3>Turnover on downs</h3>',[['Continue',()=>endPossession('U',{ev:null,next:100-G.yard})]])}updateBoard();clockPill();tcKey=''}
function snap(){
  try{scorerHide();spotHide()}catch(e){}
  if(!G||G.phase!=='set'||G.draw)return;if(G.pro)PRO.snapped();else PLAYS.snap();G.pn=(G.pn||0)+1;
  if(G.pending>0){const run=tempoRun(),from=G.c.clock;const ev=tick(G.c,run);G.pending=0;updateBoard();clockAnim(from,G.c.clock);
    if(ev.includes('tmw'))toast('TWO-MINUTE WARNING');if(ev.includes('q')){toast('END OF QUARTER');try{SND.buzzer()}catch(_){}}
    const ee=evEnd(ev);if(ee){G.phase='idle';return overlay(`<h3>${ee==='half'?'End of the half':'Time expires'}</h3><p class="big">${G.userT.abbr} ${G.su} - ${G.so} ${G.oppT.abbr}</p>`,[['Continue',()=>endPossession('U',{ev:ee,next:kickStart()})]])}}
  if(G.play&&G.play.name&&G.cool)G.phase='live';G.t=0;G.snapN=(G.snapN||0)+1;try{clockPill()}catch(_){}G.tokD=null;G.tokCD=0;G.whiffT=0;G.qb.hasBall=true;SPR=false;G.gaps=null;G.mv=null;G.mvCD=0;G.tackler=null;G.trail=[];G.rec=[];G.recT=0;G.recLast=-1;G.replayPending=false;
  assignDefense();
  const R=G.R,pass=G.play.kind==='pass';
  const pair=(o,d)=>{const e={o,d,cx:(o.x+d.x)/2,cy:(o.y+d.y)/2,pass,chk:.3,dbl:null};o.eng=e;d.eng=e;G.engs.push(e);return e};
  G.engs=[];if(!pass){G.tr=null;pair(R.LT,R.DE1);pair(R.LG,R.DT1);pair(R.RG,R.DT2);pair(R.RT,R.DE2)}
  if(pass){const stay=['TE','RB'].filter(k=>R[k].pblock);TRENCH.start(G.tr,{rush:rushers(),stay,hard:(G.rushM||1)*1.22,onHit:G.onHit});if(G.play.pa&&R.RB.pblock)R.RB.busy=true;
    const pl=G.play,quick=['Slant flat','Smash','Stick','HB screen','Bubble screen'].includes(pl.name);
    G.dropX=G.los-(pl.rpo?4.4:quick?6.5:pl.pa?8.5:8);G.dropT=pl.rpo?.3:quick?.6:pl.pa?1.25:1.0;G.dropV=Math.abs(G.dropX-G.qb.x)/G.dropT*1.12;G.look=null;G.wind=null;G.pumped=0;G.qbHit=null;G.aimAt=null;pl.rpoT=.95;pl.given=false;
    }
  else{const r=G.play.run;G.play.handT={sneak:.12,iz:.38,counter:.5,dive:.22,power:.42,draw:.85,stretchL:.34,stretchR:.34}[r]||.3;if(G.pro&&r!=='sneak')G.play.handT={iz:.78,counter:1,dive:.7,power:.82,draw:1.1,stretchL:.8,stretchR:.8,tossL:.62,tossR:.62}[r]||.78;makeGaps()}
  if(G.drill&&G.drill.k==='solo'){G.tr=null;G.engs=[];return}
  fxDust(G.los,MID,6);for(const e of G.engs){fxDust(e.cx,e.cy,3)}shake(.8);hint('');
  if(!G.demo){SND.snap();try{voEv('snap')}catch(e){}}
}
function routeBreak(e){if(!G.demo&&e.side==='O'&&e.p&&G.qb&&G.qb.hasBall&&G.phase==='live'){if(xfTry(e,'route',{D:nearest(G.ents.filter(d=>d.side==='D'),e)}))return;if(hasAb(e.p,'glitchroute')){for(const d of G.ents)if(d.side==='D'&&dist(d,e)<5)d.stumT=Math.max(d.stumT||0,.8);if(!e.grU){e.grU=1;abCine('glitchroute',e,nearest(G.ents.filter(d=>d.side==='D'),e))}}}for(const d of G.ents){if(d.side!=='D'||d.down>0||d.rush)continue;const a=d.asg,man=a&&a.t==='man'&&a.r===e;if(!man&&!(a&&a.t==='zone'&&dist(d,e)<4))continue;
  let t=clamp(.04+(Rt(e.p,'rte')-Rt(d.p,'cov'))*.015,0,.55)*(G.covM||1);if(!man)t*=.5;if(d.ab&&d.ab.has('lockdown'))t*=.45;if(t>.04){d.stumT=t;if(t>.28){fxDust(d.x,d.y,5);e.shook=.8}}}}
function moveTo(e,tx,ty,spd,dt){const dx=tx-e.x,dy=ty-e.y,d=Math.hypot(dx,dy);if(d<.0015){e.vx=e.vy=0;return}let s=Math.min(spd,d/dt);
  // a defender settling on a spot brakes into it instead of stopping dead
  if(e.side==='D'&&!e.eng&&G.phase!=='run'&&!(e.dive>0)){const mvd=e.ptx==null?9:Math.hypot(tx-e.ptx,ty-e.pty)/dt;e.ptx=tx;e.pty=ty;if(mvd<2.5)s=Math.min(s,Math.sqrt(26*d)+mvd)}
  // men have weight: closing in on somebody, he steers, he does not teleport left and right
  if(d<=1.3&&e.side==='D'&&!e.eng&&!(e.dive>0)&&spd>3){const kq=1-Math.exp(-dt*13),s2=Math.min(spd,s,d*11+1.2);e.vx+=(dx/d*s2-e.vx)*kq;e.vy+=(dy/d*s2-e.vy)*kq;e.x+=e.vx*dt;e.y+=e.vy*dt;return}
  if(d>1.3&&spd>3&&!e.eng){const kq=1-Math.exp(-dt*9);e.vx+=(dx/d*s-e.vx)*kq;e.vy+=(dy/d*s-e.vy)*kq}else{e.vx=dx/d*s;e.vy=dy/d*s}e.x+=e.vx*dt;e.y+=e.vy*dt}
function pursue(d,c,dt,spd){const tau=clamp(.42-rf(Rt(d.p,'cov'))*.2-rf(Rt(d.p,'spd'))*.08,.12,.42);d.svx=(d.svx??c.vx)+(c.vx-(d.svx??c.vx))*Math.min(1,dt/tau);d.svy=(d.svy??c.vy)+(c.vy-(d.svy??c.vy))*Math.min(1,dt/tau);const lead=clamp(dist(d,c)/spd,0,1.3)*.8;let tx=c.x+d.svx*lead,ty=c.y+d.svy*lead;if(d.x>c.x+2)tx=Math.max(tx,c.x+.5);moveTo(d,tx,clamp(ty,.5,52.8),spd,dt)}
function chase(d,c,dt,sp){
  if(d.decoyT>0&&d.decoy)c=d.decoy;
  // read lag: better coverage and speed react to cuts faster
  const tau=clamp(.42-rf(Rt(d.p,'cov'))*.2-rf(Rt(d.p,'spd'))*.08,.12,.42);
  d.svx=(d.svx??c.vx)+(c.vx-(d.svx??c.vx))*Math.min(1,dt/tau);d.svy=(d.svy??c.vy)+(c.vy-(d.svy??c.vy))*Math.min(1,dt/tau);
  const vx=d.svx,vy=d.svy;let T=null;
  for(let t=0;t<=2.4;t+=.08){const px=c.x+vx*t,py=c.y+vy*t;if(Math.hypot(px-d.x,py-d.y)<=sp*t+.7){T=t;break}}
  let tx,ty;
  if(T!=null){tx=c.x+vx*T;ty=c.y+vy*T}          // can get there: take the intercept angle
  else{tx=c.x+vx*2.4+2;ty=c.y+vy*2.4}           // can't: run the cut-off lane toward the goal line
  if(d.x>c.x+1)tx=Math.max(tx,c.x+.8);           // in front: keep leverage, don't overrun him
  let ax=0,ay=0;for(const o of G.ents){if(o===d||o.side!=='D'||o.down>0||o.eng)continue;const ox=d.x-o.x,oy=d.y-o.y,od=Math.hypot(ox,oy);if(od<2&&od>.01){ax+=ox/od*(2-od);ay+=oy/od*(2-od)}}
  tx+=ax*1.3;ty+=ay*1.3;                         // spread out instead of clumping
  const tk=G.tokD;if(tk&&tk!==d&&(tk.wind>0||tk.dive>0)){const dx=d.x-c.x,dy=d.y-c.y,dl=Math.hypot(dx,dy)||1;if(dl<1.15){tx=c.x+dx/dl*1.15+.4;ty=c.y+dy/dl*1.15}} // not your turn: hold a step off
  moveTo(d,tx,clamp(ty,.5,52.8),sp,dt)}
function histAt(r,t){const h=r.hist;for(let i=h.length-1;i>=0;i--)if(h[i][0]<=t)return{x:h[i][1],y:h[i][2]};return h.length?{x:h[0][1],y:h[0][2]}:{x:r.x,y:r.y}}
function predictRoute(e,T){let x=e.x,y=e.y,t=T,i=e.wi|0,brk=Math.max(0,e.brk||0),dx=e.vx,dy=e.vy;const sp=e.spd;
  if(e.wps&&e.down<=0&&!e.eng&&e!==G.carrier){while(t>1e-3&&i<e.wps.length){const w=e.wps[i],lx=w.x-x,ly=w.y-y,l=Math.hypot(lx,ly);const v=brk>0?sp*.62:sp;
      if(l<.45){i++;brk=.14;continue}const st=brk>0?Math.min(t,brk):t,need=(l-.44)/v;dx=lx/l;dy=ly/l;
      if(need<=st){x+=dx*(l-.44);y+=dy*(l-.44);t-=need;if(brk>0)brk-=need;i++;brk=.14}else{x+=dx*v*st;y+=dy*v*st;t-=st;if(brk>0)brk-=st}}
    if(t>1e-3&&i>=e.wps.length&&!STOPR.has(e.route)){const v=Math.hypot(dx,dy)||1;x+=dx/v*sp*t;y+=dy/v*sp*t}}
  else{x+=e.vx*T;y+=e.vy*T}
  const v=Math.hypot(dx,dy)||1;return{x:Math.min(119,x),y:clamp(y,.8,52.5),dx:dx/v,dy:dy/v}}
function runRoute(e,dt){
  let sp=e.spd;if(e.brk>0){e.brk-=dt;sp*=.62}if(G.t<.2)sp*=.55;
  if(e.wi<e.wps.length){const w=e.wps[e.wi];moveTo(e,w.x,w.y,sp,dt);if(e.wps.length===1&&!e.stemB&&e.side==='O'&&G.phase==='live'&&e.dist>=9){e.stemB=1;routeBreak(e)}if(Math.hypot(w.x-e.x,w.y-e.y)<.45){e.wi++;e.brk=.14;e.brkT=G.t;if(e.wi<e.wps.length)fxDust(e.x,e.y,2);if(e.side==='O'&&G.phase==='live')routeBreak(e)}}
  else{const v=Math.hypot(e.vx,e.vy);let vx=0,vy=0;if(v>.1&&!STOPR.has(e.route)){vx=e.vx/v*sp;vy=e.vy/v*sp}e.vx=vx;e.vy=vy;e.x=Math.min(119,e.x+vx*dt);e.y=clamp(e.y+vy*dt,.8,52.5)}
}
const freeRushers=()=>G.ents.filter(d=>d.side==='D'&&d.rush&&!d.eng&&d.down<=0);
function shed(e){e.done=true;e.d.eng=null;e.o.eng=null;if(e.dbl)e.dbl.eng=null;e.d.moveT=.25;e.o.stun=.4;if(!e.pass)e.d.readT=0;fxDust(e.cx,e.cy,4)}
function makeGaps(){const R=G.R,rb=k=>Rt(R[k].p,'rbk'),st=k=>Rt(R[k].p,'str'),te=R.TE&&!R.TE.wps?Rt(R.TE.p,'rbk'):55;
  const G0=[{y:MID-4.75,ol:rb('LT')*.8+52*.2,dl:st('DE1'),n:'C gap'},{y:MID-2.62,ol:(rb('LT')+rb('LG'))/2,dl:(st('DE1')+st('DT1'))/2,n:'B gap'},{y:MID-.88,ol:(rb('LG')+rb('C'))/2,dl:st('DT1'),n:'A gap'},
    {y:MID+.88,ol:(rb('C')+rb('RG'))/2,dl:st('DT2'),n:'A gap'},{y:MID+2.62,ol:(rb('RG')+rb('RT'))/2,dl:(st('DT2')+st('DE2'))/2,n:'B gap'},{y:MID+4.5,ol:(rb('RT')+te)/2,dl:st('DE2'),n:'C gap'}];
  const r=G.play&&G.play.run,DES={iz:[2,3],sneak:[2,3],counter:[1],tossL:[0],tossR:[5],dive:[2],power:[4],draw:[2,3],stretchL:[0,1],stretchR:[4,5]}[r]||[2,3];
  G0.forEach((g,i)=>{g.design=DES.includes(i);g.p=clamp(.3+(g.ol-g.dl)*.022+(g.design?.16:0),.05,.92);g.open=Math.random()<g.p});
  if(!G0.some(g=>g.open)){const b=G0.reduce((a,g)=>g.p>a.p?g:a);b.open=true}
  // each open hole has a window (seconds after the handoff): better blocking keeps it open longer
  {const best=G0.filter(g=>g.open).reduce((a,g)=>!a||g.p+(g.design?.05:0)>a.p+(a.design?.05:0)?g:a,null);for(const g of G0){g.can=g===best;g.open=g===best}}
  G.gaps=G0;const n=G0.filter(g=>g.open).length;}
const openGapNear=y=>{if(!G.gaps)return null;let b=null,bd=3.2;for(const g of G.gaps){if(!g.open)continue;const d=Math.abs(g.y-y);if(d<bd){bd=d;b=g}}return b};
function updateEngs(dt){
  const q=G.qb;
  for(const e of G.engs){
    if(e.done||e.tr)continue;const o=e.o,d=e.d;
    if(d.down>0||o.down>0){shed(e);continue}
    let ux,uy;
    if(e.pass){const edge=d.role[1]==='E',tx=edge?q.x-1.2:q.x+.5,ty=edge?q.y+(d.homeY<MID?-3.2:3.2):q.y;
      if(e.winAt==null){const diff=Rt(o.p,'pbk')-Rt(d.p,'prs');e.winAt=clamp((3.5+diff*.07+rnd(-.7,.5)-(d.ab&&d.ab.has('edge')?.8:0)+(e.dbl?1.5:0))*(G.rushM||1),1.8,7);e.t=0}
      e.t+=dt;const pr=e.t/e.winAt;
      let push=(pr<.7?-.15:.25+(pr-.7)*1.2)+(Rt(d.p,'prs')-Rt(o.p,'pbk'))*.004;if(e.dbl)push-=.3;
      if(e.t>=e.winAt){shed(e);if(d.stun>0)d.stun=0;fxDust(d.x,d.y,5);continue}
      const dx=tx-e.cx,dy=ty-e.cy,dd=Math.hypot(dx,dy)||1;e.cx+=dx/dd*push*dt;e.cy+=dy/dd*push*dt;
      ux=q.x-e.cx;uy=q.y-e.cy;if(Math.hypot(ux,uy)<1.2&&q.hasBall){shed(e);continue}
    }else{const c=G.carrier||G.R.RB,gp=openGapNear(e.cy);if(gp){e.gap=gp;const sg=e.sgG===gp?e.sg:(e.sgG=gp,e.sg=Math.sign(e.cy-gp.y)||(o.homeY<gp.y?-1:1)),push=Math.max(.2,.6+(Rt(o.p,'rbk')-Rt(d.p,'str'))*.02);if(Math.abs(e.cy-gp.y)<3.4)e.cy+=sg*push*(G.demo?1.5:2.6)*dt;e.cx+=push*.35*dt;ux=-.4;uy=-sg}else{e.gap=null;let dx=e.cx-c.x+1.5,dy=e.cy-c.y;const dd=Math.hypot(dx,dy)||1;const push=.3+(Rt(o.p,'rbk')-Rt(d.p,'str'))*.03+Math.sin(G.t*4.1+o.homeY*3)*.3;e.cx+=dx/dd*push*dt;e.cy+=dy/dd*push*dt*.7;ux=-dx;uy=-dy}}
    {const ul=Math.hypot(ux,uy)||1;ux/=ul;uy/=ul;const w0=Math.hypot(d.x-o.x,d.y-o.y)||1;if(e.ux==null){e.ux=(o.x-d.x)/w0;e.uy=(o.y-d.y)/w0}const k=1-Math.exp(-5*dt);e.ux+=(ux-e.ux)*k;e.uy+=(uy-e.uy)*k;const l=Math.hypot(e.ux,e.uy)||1;if(l<.05){e.ux=ux;e.uy=uy}else{ux=e.ux/l;uy=e.uy/l}}
    const ox=e.cx+ux*.5,oy=e.cy+uy*.5,qx=e.cx-ux*.5,qy=e.cy-uy*.5;
    e.age=(e.age||0)+dt;const kk=1-Math.exp(-(e.age<.5?7+e.age*22:20)*dt),ks=1-Math.exp(-16*dt);for(const[m,tx,ty]of[[o,ox,oy],[d,qx,qy]]){const x0=m.x,y0=m.y;m.x+=(tx-x0)*kk;m.y+=(ty-y0)*kk;m.vx+=((m.x-x0)/dt-m.vx)*ks;m.vy+=((m.y-y0)/dt-m.vy)*ks}
    o.face=ux<0?1:-1;d.face=ux<0?-1:1;
    if(e.dbl){const b=e.dbl,sg=Math.sign((b.homeY-d.y)*ux-0)||1,bx=d.x+(ox-d.x)*.62-Math.abs(uy)*.1,by=d.y+(oy-d.y)*.62+(Math.sign(b.homeY-o.homeY)||1)*.82,x0=b.x,y0=b.y,k=1-Math.exp(-9*dt);b.x+=(bx-x0)*k;b.y+=(by-y0)*k;b.vx=(b.x-x0)/dt;b.vy=(b.y-y0)/dt;b.face=o.face}
    e.chk-=dt;if(e.chk<=0&&!e.pass){e.chk=.3;let p=e.pass?0:(.085+(Rt(d.p,'str')-Rt(o.p,'rbk'))*.004+G.t*.03)*(e.gap?.35:1.15);if(e.dbl)p*=.6;if(d.ab&&d.ab.has('edge'))p*=1.6;if(Math.random()<p)shed(e)}
  }
  G.engs=G.engs.filter(e=>!e.done);
}
function pickupBlocks(dt){
  for(const b of G.ents){
    if(b.side!=='O'||!b.pblock||b.eng||b.down>0||b.stun>0||G.tr&&b.role[0]!=='W')continue;
    if(b.role[0]==='W'){const d=nearest(G.ents.filter(o=>o.side==='D'&&!o.eng&&!o.rush&&o.down<=0),b);if(d&&dist(d,b)<9){moveTo(b,d.x-.6,d.y,b.spd*.7,dt);if(dist(b,d)<1.05){const e={o:b,d,cx:(b.x+d.x)/2,cy:(b.y+d.y)/2,pass:true,chk:.3};b.eng=e;d.eng=e;G.engs.push(e)}}continue}
    if(b.role==='RB'&&G.play.pa&&G.t<.65)continue;
    const fr=freeRushers().filter(d=>!d.claimed||d.claimed===b);const d=nearest(fr,G.qb);
    if(d&&dist(d,G.qb)<7){d.claimed=b;moveTo(b,(d.x+G.qb.x*2)/3,(d.y+G.qb.y*2)/3,b.spd*.9,dt);if(dist(b,d)<1.05){const e={o:b,d,cx:(b.x+d.x)/2,cy:(b.y+d.y)/2,pass:true,chk:.3};b.eng=e;d.eng=e;G.engs.push(e);fxDust(e.cx,e.cy,4)}}
    else moveTo(b,G.qb.x+1.6,G.qb.y+(b.homeY>MID?2:-2),b.spd*.6,dt);
  }
}
function pocket(dt){
  const q=G.qb,L=G.los;if(G.qbDrag&&(!q.hasBall||G.phase!=='live'))G.qbDrag=null;q.faceLock=q.escT>0;if(q.escT>0)q.face=(Math.floor(G.anim*16)%2)?1:-1;
  if(G.t<G.dropT&&!((J.x||J.y)&&G.t>.35)){moveTo(q,G.dropX,q.y,G.dropV||q.spd*.8,dt);return}
  if(G.qbDrag&&G.qbDrag.tx!=null){const D=G.qbDrag;moveTo(q,clamp(D.tx,L-12,L-1.2),clamp(D.ty,2,51.3),q.spd*.75,dt);q.face=1;return}
  const mx=(K.right?1:0)-(K.left?1:0)||J.x,my=(K.down?1:0)-(K.up?1:0)||J.y;
  // ease the stick to slide in the pocket; push it all the way and he takes off, still able to throw until he crosses the line
  const jm=Math.min(1,Math.hypot(mx,my)),keys=K.right||K.left||K.up||K.down;q.pushT=!keys&&jm>.92?(q.pushT||0)+dt:jm<.62?0:q.sprint?q.pushT:0;
  if(q.pushT>.09&&G.t>.45){if(!q.sprint){q.sprint=1;q.sprT=0;if(navigator.vibrate)try{navigator.vibrate(10)}catch(_){}}}else if(jm<.62)q.sprint=0;
  if(mx||my){const m=Math.hypot(mx,my),jy=!keys;q.sprT=(q.sprT||0)+dt;const top=q.spd*(q.sprint?1.04:keys?.72:.30+.45*jm),k=1-Math.exp(-(q.sprint?7:12)*dt);q.vx+=(mx/m*top-q.vx)*k;q.vy+=(my/m*top-q.vy)*k;q.x=Math.max(L-16,q.x+q.vx*dt);q.y=clamp(q.y+q.vy*dt,1.2,52.1);q.face=1;
    if(q.x>L-.2){q.sprint=0;G.play.kind='scramble';startRun(q,'QB')}return}
  let ax=0,ay=0;
  for(const d of G.ents){if(d.side!=='D'||!d.rush||d.down>0)continue;const px=d.eng?d.eng.cx:d.x,py=d.eng?d.eng.cy:d.y;const dd=Math.hypot(q.x-px,q.y-py)||.01;if(dd<4){const w=(4-dd)/4*(d.eng?.5:1.2);ax+=(q.x-px)/dd*w;ay+=(q.y-py)/dd*w}}
  const m=Math.hypot(ax,ay);if(m>.25)moveTo(q,clamp(q.x+ax/m,L-10,L-2.5),clamp(q.y+ay/m,MID-7,MID+7),q.spd*.25,dt);else{q.vx*=.7;q.vy*=.7}
}
function coverStep(d,dt){
  if(d.down>0||d.stun>0){d.vx*=.8;d.vy*=.8;return}
  const L=G.los,sp=d.spd,a=d.asg;
  if(d.stumT>0){d.stumT-=dt;d.x+=d.vx*dt*.6;d.y+=d.vy*dt*.6;d.vx*=.92;d.vy*=.92;return}
  if(d.bite>0&&G.t<d.bite&&G.qb.hasBall&&G.phase==='live'){moveTo(d,Math.max(L+1.2,d.x-4),d.y+(MID-d.y)*.08,sp*.6,dt);return}
  if(G.phase==='air'&&G.airT>d.react&&Math.hypot(d.x-G.ball.x1,d.y-G.ball.y1)<11){const b=G.ball,D=Math.hypot(d.x-b.x1,d.y-b.y1);if(G.demo||D>2.6)moveTo(d,b.x1,b.y1,sp,dt);else{const s=d.pbS||(d.pbS=d.y>=b.y1?1:-1);moveTo(d,b.x1-.5,b.y1+s*.62,sp,dt)}return}
  if(a.t==='man'){const r=a.r;if(r.pblock||(!r.wps&&r!==G.carrier)){moveTo(d,L+4,r.y,sp*.6,dt);return}
    if(a.rel===undefined){const ed=(Rt(r.p,'rte')-Rt(d.p,'cov'))*.6+(Rt(r.p,'spd')-Rt(d.p,'spd'))*.4;a.rel=Math.random()<clamp(.2+ed*.012,.08,.55)?1.2+Math.random()*.5:0}
    const relB=a.rel&&G.t<a.rel?.55:0;
    const edg=(Rt(r.p,'rte')-Rt(d.p,'cov'))*.6+(Rt(r.p,'spd')-Rt(d.p,'spd'))*.4;const lag=(clamp(.27+edg*.018,.05,.8)+relB)*G.covM*(d.ab&&d.ab.has('lockdown')?.6:1),h=histAt(r,G.t-lag),m=r.homeY<MID?1:-1;let tx=h.x+r.vx*.12+.5,ty=h.y+r.vy*.12+m*.6;moveTo(d,tx,ty,sp*(1.02-G.covM*.04)*(relB?.82:1)*clamp(1-edg*.004,.9,1.06),dt);return}
  if(a.t==='zone'){const lx=Math.min(119,L+a.dx),ly=a.y,Rr=(a.deep?9.5:6)*(.8+rf(Rt(d.p,'cov'))*.4);let best=null,bd=Rr;
    for(const r of G.ents)if(r.side==='O'&&r.wps){const dd=Math.hypot(r.x-lx,r.y-ly);if(dd<bd){bd=dd;best=r}}
    let tx=lx,ty=ly;if(best){if(a.deep){tx=Math.max(lx,best.x+3);ty=best.y*.6+ly*.4}else{tx=best.x*.7+lx*.3+.6;ty=best.y*.65+ly*.35}}else ty=ly+(G.qb.y-MID)*.25;
    // stare at one man and the zone leans that way; turn your head and it takes them a beat to come back
    {const E=G.look,on=E&&G.qb.hasBall&&E.r,A=on?E.r:null,wait=.5*G.covM,near=A&&Math.abs(A.y-d.y)<(a.deep?22:11)&&(a.deep||A.x-L<20),want=near?clamp((E.t-wait)*(a.deep?.42:.55),0,a.deep?.5:.42)*(.55+rf(Rt(d.p,'cov'))*.6):0;
      d.eyeK=(d.eyeK||0)+(want-(d.eyeK||0))*Math.min(1,dt*(want>(d.eyeK||0)?4:1.5));if(A)d.eyeP={x:A.x,y:A.y};if(d.eyeK>.01&&d.eyeP){const P_=d.eyeP;ty+=clamp(P_.y-ty,-9,9)*d.eyeK;if(Math.abs(P_.y-d.y)<9)tx+=(Math.max(P_.x,a.deep?P_.x+2:P_.x-1)-tx)*d.eyeK*.6}}
    moveTo(d,tx,ty,sp*(G.t<.6?.8:.86+rf(Rt(d.p,'cov'))*.1),dt);return}
  if(a.t==='spy')moveTo(d,L+5,G.qb.y,sp*.7,dt);
}
const flightT=d=>(.16+d/(26.5+(Rt(G.qb.p,'arm')-60)*.46))*(G.qb.ab.has('cannon')?.85:1);
const maxThrow=()=>38+(Rt(G.qb.p,'arm')-60)*.78+(G.qb.ab.has('cannon')?8:0);
const TTM={bullet:.82,touch:1.1,lob:1.3,aim:1};
function throwTo(r,tt,lat){
  if(typeof tt!=='string')tt=tt?'lob':'aim';const lob=tt==='lob',mul=TTM[tt];
  const q=G.qb;let tx=r.x,ty=r.y,T=0;
  let P_=null;for(let i=0;i<4;i++){T=flightT(Math.hypot(tx-q.x,ty-q.y))*mul;P_=predictRoute(r,T);tx=P_.x;ty=P_.y}
  if(tt==='touch'&&P_&&!G.drill){tx+=P_.dx*1.1;ty+=P_.dy*.5}
  if(lob){for(let i=0;i<3;i++){T=flightT(Math.hypot(tx-q.x,ty-q.y))*1.3;P_=predictRoute(r,T);const k_=G.drill?.25:1;tx=P_.x+(P_.dx*1.6+.6)*k_;ty=P_.y+P_.dy*.9*k_}}
  if(lat){const ux=tx-q.x,uy=ty-q.y,l=Math.hypot(ux,uy)||1;tx-=uy/l*lat;ty+=ux/l*lat}
  throwBall(tx,ty,lob,r,tt);
}
function throwBall(tx,ty,lob,rec,tt){
  if(!G.demo)passTipUsed();
  tt=tt||(lob?'lob':'aim');const mul=TTM[tt];
  const q=G.qb,acc=Rt(q.p,'acc'),poc=Rt(q.p,'poc');let dx=tx-q.x,dy=ty-q.y,d=Math.hypot(dx,dy);if(d<2)d=2;
  const mx=maxThrow();if(d>mx){tx=q.x+dx/d*mx;ty=q.y+dy/d*mx;d=mx}
  const fr=freeRushers(),pr=fr.length?Math.min(...fr.map(r=>dist(r,q))):99,press=pr<2.5;
  // set feet, eyes that settled on him, and the ball out as he breaks
  const lk=G.look&&G.look.r===rec?clamp(G.look.t/.35,0,1):G.look?0:1,set=clamp(1-(Math.hypot(q.vx,q.vy)-1)/4.2,0,1),since=G.t-(rec.brkT??-1),vert=rec.wps&&rec.wps.length===1&&!STOPR.has(rec.route),
    tim=vert?clamp(1.15-Math.max(0,(rec.dist-20)/16),.45,1):rec.brkT==null?(rec.wps&&rec.wi<rec.wps.length&&Math.hypot(rec.wps[rec.wi].x-rec.x,rec.wps[rec.wi].y-rec.y)<4.2?1:.62):clamp(1.25-since*.5,.42,1);
  const err=G.demo?d*.031*(1.5-(acc-60)/45):(.16+d*.031)*clamp(2.5-(acc-60)/16.5,.22,2.9)*(pr<1.6?2.5-rf(poc)*1.35:1)*(1.45-.45*set)*(tt==='bullet'?1.12:lob?1.15:1)*(q.ab.has('dime')?.5:1);{const k_=G.demo?.6:G.drill?.5:.9;tx+=gauss(0,err*k_);ty+=gauss(0,err*k_)}
  const T=flightT(d)*mul;
  const PR=predictRoute(rec,T),px=PR.x,py=PR.y,best=Math.hypot(px-tx,py-ty);
  let sep=9;for(const c of G.ents){if(c.side!=='D'||c.rush)continue;const cx=c.x+c.vx*T*.6,cy=c.y+c.vy*T*.6;sep=Math.min(sep,Math.hypot(cx-tx,cy-ty))}
  const qual=clamp(.12+.45*clamp(1-best/3,0,1)+.3*clamp((sep-.5)/4,0,1)+.15*rf(Rt(rec.p,'hnd'))-(press?.15*(1.2-rf(poc)*.6):0)+(lob&&d>18?.08:0)+(tt==='touch'&&d>9&&d<26?.06:0)+(tt==='bullet'&&d<14?.05:0),.04,1);
  G.ball={x0:q.x,y0:q.y,x1:tx,y1:ty,x:q.x,y:q.y,h:0,t:0,T,peak:clamp(d*.11,1.2,6)*(lob?1.8:tt==='bullet'?.6:tt==='touch'?1.3:1),rec,lob,qual,tt,lk,set,tim,press,pr,wob:pr<1.6?1:set<.4?.5:.12};G.loose=null;G.tipBy=null;G.intBy=null;
  let abT=null;if(!G.demo&&hasAb(q.p,'laser')&&tt==='bullet'){G.ball.T*=.85;G.ball.safe=1;if(d>=8)abT='laser'}if(!G.demo&&hasAb(q.p,'moonball')&&lob&&d>20){G.ball.qual=Math.min(1,qual+.3);G.ball.safe=1;G.ball.peak*=1.4;abT='moonball'}
  G.meter=null;G.wind=null;
  q.hasBall=false;q.throwT=.32;G.phase='air';G.airT=0;G.trail=[];
  stat(q.p,'pa');stat(rec.p,'tg');rec.target=true;
  if(G.pro)PRO.threw(rec);else PLAYS.threw(rec);
  fxDust(q.x,q.y,4);
  if(!G.demo){SND.whoosh();try{voEv('throw',{d,tt,rec})}catch(e){}}
  if(!G.demo){if(!xfTry(rec,'target',{R:rec}))if(!xfTry(q,'throw',{R:rec,d}))if(abT)abCine(abT,q,null,{R:rec})}
}
const ballCT=b=>b.tc||b.T;
function pathCatch(b){const recs=G.ents.filter(r=>r.side==='O'&&r!==G.qb&&!r.eng&&r.down<=0&&(r.wps||r===b.rec)&&!OL.includes(r.role));
  const N=16,t0=Math.max(b.t,b.T*.3);for(let i=0;i<=N;i++){const t=t0+(b.T-t0)*i/N,f=t/b.T,bx=b.x0+(b.x1-b.x0)*f,by=b.y0+(b.y1-b.y0)*f,h=4*b.peak*f*(1-f);if(h>3.2)continue;const ah=t-b.t;
    const rp=r=>{const k=Math.min(ah,.6);return Math.hypot(r.x+r.vx*k-bx,r.y+r.vy*k-by)};
    if(b.rec&&b.rec.down<=0&&rp(b.rec)<1.05)return{r:b.rec,t,x:bx,y:by};
    if(f>.6&&h<2.2)for(const r of recs){if(r!==b.rec&&rp(r)<.7)return{r,t,x:bx,y:by}}}return null}
// how catchable the ball was: where it got there, how it was thrown, and when
function passGrade(b,rd){const g=.36*clamp(1-rd/2.5,0,1)+.2*(b.qual??.6)+.15*(b.set??1)+.18*(b.tim??.8)+.11*(b.lk??1)-(b.press?.07:0)+gauss(0,.06);b.g=g;return g>.66?'green':g>.5?'yellow':g>.33?'red':'late'}
// one plain reason a throw did not work, so the next one can
function passWhy(b,dd){if(b.press&&b.pr<1.9)return'hit as he threw';if(b.set<.45)return'thrown on the run';if(b.lk<.5)return'rushed the read';if(b.tim<.6)return'late';if(dd<1.8)return'covered';if(b.miss>1.6)return'off target';return''}
// The ball gets there and people play it. An open man catches it. If it is broken up, a hand did that; if it is missed, it went by him.
function loose(v,by){G.loose=v;G.tipBy=by||null}
function arrive(b,rec,pt,rd,d,dd){
  const QB=G.qb.p,h=rf(Rt(rec.p,'hnd')),fx=(b.x1-b.x0)/b.T*YDM,fy=(b.y1-b.y0)/b.T*YDM,by=()=>loose([fx*.8,-1.6,fy*.8]);
  const con=clamp((1.6-dd)/.8,0,1)*(rd<2.6?1:.5),edge=d?(Rt(d.p,'cov')*.5+40-Rt(rec.p,'hnd'))*.016:0,first=dd<rd-.15;b.miss=rd;b.con=con;
  if(d&&con>0){
    const pi=con*(first?.15:.03)*(.55+rf(Rt(d.p,'hnd'))*.6)*G.intM;
    if(Math.random()<pi){d.x+=(pt.x-d.x)*.7;d.y+=(pt.y-d.y)*.7;d.catchT=.5;G.intBy=d;stat(d.p,'dint');stat(QB,'pint');return endPlay('int',pt.x,'')}
    const pt_=con*clamp(.40+edge+(first?.2:0)-(b.tt==='bullet'?.09:0)-(b.lob?h*.08:0),.08,.78);
    if(Math.random()<pt_){if(dd<.9&&Math.random()<.07)return endPlay('dpi',pt.x,'');const s=pt.y-d.y||rnd(-1,1);loose([fx*rnd(-.05,.15),rnd(.9,2.3),Math.sign(s)*rnd(2.6,4.6)],d);d.catchT=.3;SND.catchSmack&&SND.catchSmack();return endPlay('inc',G.los,'')}}
  const got=rd<1.5||rd<2.1&&Math.random()<.72+h*.2||rd<2.6&&Math.random()<.22+h*.2;
  if(!got){by();return endPlay('inc',G.los,'')}
  if(Math.random()<.008+(1-Math.min(1,h))*.05+con*(.10-.09*Math.min(1,h))){loose([fx*.12,rnd(1.4,2.4),rnd(-1.6,1.6)]);return endPlay('inc',G.los,'')}
  rec.x=pt.x;rec.y=pt.y;rec.catchT=.35;SND.catchSmack();stat(QB,'pc');stat(rec.p,'rec');G.play.rec=rec;if(G.drill&&G.drill.k==='solo'){G.drill.miss=rd;endPlay('catch',rec.x,'');G.deadT=1.5;return}startRun(rec,null)}
const YDM=.9144;
function resolveCatch(){
  const b=G.ball,pt={x:b.x1,y:b.y1},QB=G.qb.p;let zone='yellow';
  if(b.rec&&b.rec.p&&hasAb(b.rec.p,'toetap')&&(pt.y<-.5&&pt.y>-1.8||pt.y>53.8&&pt.y<55.1)){pt.y=clamp(pt.y,.9,52.4);b.y1=pt.y;G.toeT=1}
  if(pt.y<-.5||pt.y>53.8||pt.x>120)G.loose=[(b.x1-b.x0)/b.T*.75,-1.6,(b.y1-b.y0)/b.T*.75];if(pt.y<-.5||pt.y>53.8||pt.x>120)return endPlay('inc',G.los,'OUT OF BOUNDS');
  if(!G.demo&&(pt.y<-.5||pt.y>53.8||pt.x>120))0;
  if(b.safe&&b.rec){const r0=b.rec;if(dist(r0,pt)>=2.4){r0.x=pt.x-.4;r0.y=pt.y}}
  if(G.forceInc)return endPlay('inc',G.los,'BROKEN UP');
  const rec=b.rec;if(G.forceCatch&&rec&&dist(rec,pt)>=2.6){rec.x=pt.x-.6;rec.y=pt.y}const rd=dist(rec,pt);zone=passGrade(b,rd);b.miss=rd;
  const covs=G.ents.filter(d=>d.side==='D'&&!d.rush&&d.down<=0),d=nearest(covs,pt),dd=d?dist(d,pt):99;
  if(!G.demo)return arrive(b,rec,pt,rd,d,dd);
  let CT=null;const airY=Math.hypot(b.x1-b.x0,b.y1-b.y0),near2=covs.filter(o=>dist(o,pt)<3.5).length,mossOK=hasAb(rec.p,'moss')&&airY>=15&&near2>=1&&dd<2.2;
  if(!G.demo&&d&&dd<2.2&&rd<2.8){const R=phys(rec.p,rec.p.pos||'WR'),Dp=phys(d.p,d.p.pos||'CB'),zb={green:6,yellow:0,red:-9,late:-14}[zone]??-14;
    const rs=Rt(rec.p,'hnd')*.45+R.jmp*.3+(R.ht-72)*1.7+zb+(rec.ab.has('onehand')?5:0)+(mossOK?14:0)+(rec.zone?8:0)+(b.lob?(R.jmp-70)*.08:0);
    const ds=Rt(d.p,'cov')*.45+Dp.jmp*.3+(Dp.ht-72)*1.7+(2.2-dd)*4.5+(d.ab.has('lockdown')?4:0)+(d.stumT>0?-8:0);
    CT={m:rs-ds,R,D:Dp,rec,d,sn:G.snapN};G.lastCT=CT}
  let intP=0;if(b.safe){}else if(CT){if(CT.m<-6)intP=sgm((-CT.m-6)/4)*.26*clamp((2.2-dd)/1.2,0,1)*(.6+rf(Rt(d.p,'hnd'))*.5)*(d.ab.has('ballhawk')?1.4:1)*G.intM}
  else if(dd<1.6){intP=(dd<rd-.2?.42:.1)*G.intM*(.55+rf(Rt(d.p,'hnd'))*.45+rf(Rt(d.p,'cov'))*.2)*(d.ab.has('ballhawk')?1.5:1);if(zone==='green')intP*=.6;if(b.lob&&dd>rd)intP*=.8}
  if(G.forceInt&&d)intP=1;if(Math.random()<intP){d.x=pt.x;d.y=pt.y;d.catchT=.5;G.hstop=.12;slowmo(.35,.6);G.zoomT=1.8;fxSpark(d.x,d.y,'#ffd23f');d.flexT=1;stat(d.p,'dint');stat(QB,'pint');shake(2);return endPlay('int',pt.x,'Intercepted by '+nm(d.p))}
  if(rd<2.8){
    let p={green:.9,yellow:.6,red:.25,late:.15}[zone]+(Rt(rec.p,'hnd')-75)*.005-Math.max(0,airY-11)*.012;if(CT)p=clamp(sgm((CT.m-2.5)/5),.03,.94);else if(dd<2)p-=(2-dd)*.24*(rec.ab.has('onehand')?.5:1)*(rec.zone?.5:1);if(G.forceCatch)p=1;
    if(rec.ab.has('onehand')&&hasAb(rec.p,'spidey'))p=Math.max(p,.82);if(b.safe)p=.995;if(Math.random()<clamp(p,.03,.98)){rec.x=pt.x;rec.y=pt.y;rec.catchT=.35;if(hasAb(rec.p,'toetap')&&(pt.y<2.6||pt.y>50.7)){rec.y=clamp(rec.y,1.2,52.1);G.toeT=1}const air=airY,elite=mossOK;if(d&&elite&&(zone==='green'||zone==='yellow'||b.lob)&&(!CT||CT.m>=0)&&!(G.hlCD>0)&&!G.demo){stat(QB,'pc');stat(rec.p,'rec');G.play.rec=rec;startRun(rec,null);startCU('moss',rec,d);return}
    if(rec.ab.has('onehand')&&(hasAb(rec.p,'spidey')?(zone!=='green'||dd<2.4):zone==='green'&&(dd<2.4||Math.random()<.4))){G.pendCU=G.demo?null:['onehand',rec,null];if(G.demo){rec.oneT=.55;0}}if(!G.demo){SND.catchSmack();try{voEv('catch',{rec,ct:CT})}catch(e){}}stat(QB,'pc');stat(rec.p,'rec');G.play.rec=rec;startRun(rec,null);fxSpark(rec.x,rec.y,zone==='green'?'#6cff8a':'#fff');if(G.toeT){G.toeT=0;if(abCine('toetap',rec,null))return}if(G.pendCU){const pc=G.pendCU;G.pendCU=null;startCU(...pc);return}return}
    if(dd<1&&Math.random()<.13)return endPlay('dpi',pt.x,'FLAG: PASS INTERFERENCE');
    if(d&&dd<1.4){d.catchT=.3;fxDust(pt.x,pt.y,5)}
    if(d&&dd<1.4){G.hstop=.06;for(let i=0;i<6;i++)G.parts.push({x:pt.x,y:pt.y,z:16,vx:rnd(-3,3),vy:rnd(-2,2),vz:rnd(10,25),life:.4,col:'#fff',s:1});G.parts.push({x:pt.x,y:pt.y,z:18,vx:rnd(-6,-2),vy:rnd(-3,3),vz:28,life:.9,col:'#8a4a1c',s:3})}
    G.voRec=rec;{const w=passWhy(b,dd);return endPlay('inc',G.los,dd<1.6?'Broken up'+(w&&w!=='covered'?', '+w:''):zone==='green'?'Dropped':'Incomplete'+(w?', '+w:''))}
  }
  const w=passWhy(b,dd);endPlay('inc',G.los,'Incomplete'+(w?', '+w:''));
}
function startRunReset(){if(G){G.freeRun=false;G.runDir=null}}
function startRun(c,rusher){startRunReset();if(rusher&&!G.demo&&rusher!=='QB')try{voEv('handoff',{c,rusher})}catch(e){}
  G.carrier=c;G.qb.hasBall=false;G.phase='run';G.runT=0;G.chT=0;G.chasers=null;G.ball=null;G.mv=null;c.pinN=0;c.abUsed=0;c.mvAbN=0;c.burnT=0;c.freeBeat=0;c.abAuto=0;c.invT=0;c.boostT=0;c.dashT=0;c.holeDone=0;c.holeHit=0;c.stuffT=0;setTimeout(()=>{if(G&&G.carrier===c&&G.phase==='run')xfTry(c,'run')},0);G.jmax=jMax(c);G.juice=G.jmax;G.jReg=0;G.hot=0;G.tripleT=0;heatReset(c);G.fb=null;G.wv=[];G.teach=null;G.jFlash=0;G.jPop=0;G.rFlash=0;
  if(rusher){G.play.rusher=rusher;stat(c.p,'ra')}
  for(const e of G.engs){e.pass=false;e.tr=false}if(G.tr){for(const e of G.ents)if(e.busy)e.busy=false;G.tr=null}
}
function scramble(){if(G&&G.phase==='live'&&G.play.kind==='pass'&&G.qb.hasBall){G.play.kind='scramble';startRun(G.qb,'QB');try{voEv('scramble')}catch(e){}}}
// tap throws to the man you are looking at; a longer press puts more on it
const HOLD=.16,ZIP=.30;
function flickThrow(r,tt,lat){if(!canAim()||G.t<.3||!r||!r.wps||r.down>0)return false;throwTo(r,tt,clamp(lat||0,-1.9,1.9));if(navigator.vibrate)try{navigator.vibrate(12)}catch(_){}return true}
function eyeThrow(r,held){if(!canAim()||G.t<.34||!r||!r.wps||r.down>0)return false;const d=dist(r,G.qb);throwTo(r,held>=ZIP?'bullet':d>24?'lob':d>9?'touch':'aim');if(navigator.vibrate)try{navigator.vibrate(10)}catch(_){}return true}
// slide off a held throw and it is a pump fake: whoever is covering him may jump it
function pumpFake(r){if(!canAim()||!r||G.pumped>1)return;G.pumped=(G.pumped||0)+1;for(const d of G.ents){if(d.side!=='D'||d.rush||d.down>0)continue;const D=dist(d,r);if(D<7&&Math.random()<(.62-rf(Rt(d.p,'cov'))*.4)*(G.pumped>1?.4:1)){d.stumT=Math.max(d.stumT||0,.22+Math.random()*.25);d.vx+=(r.x-d.x)/(D||1)*2.4;d.vy+=(r.y-d.y)/(D||1)*2.4}}}
function throwRole(role,tt){if(!canAim())return;const r=G.R[role];if(!r||!r.wps||r.down>0)return;throwTo(r,tt)}
function throwAway(){if(!canAim()||G.t<G.dropT)return;G.qb.hasBall=false;G.qb.throwT=.32;stat(G.qb.p,'pa');endPlay('inc',G.los,'THROWN AWAY')}
function rpoGive(){if(!G||G.phase!=='live'||!G.play.rpo||!G.qb.hasBall)return;const rb=G.R.RB;G.play.kind='run';G.play.run='iz';G.play.rpo=false;rb.mesh=false;startRun(rb,'RB')}
function audible(){if(!G||G.phase!=='set')return;const P_=n=>()=>{choosePlay('pass',PASS.find(x=>x.n===n))};
  overlay('<h3>Audible</h3><p class="muted">Change the play at the line.</p>',[['Quick slants',P_('Slant flat')],['HB screen',P_('HB screen')],['RPO slant',P_('RPO slant')],['PA post',P_('PA post')],['Inside zone',()=>choosePlay('run','iz')],['Keep the call',hideOv,'alt']])}
const mvActive=()=>G.mv&&G.runT-G.mv.t0<=MV[G.mv.type];
const mvLate=()=>G.mv&&G.runT-G.mv.t0>MV[G.mv.type]&&G.runT-G.mv.t0<=MV[G.mv.type]+.3;
const ELITE={juke:'ankle',spin:'matrix',hurdle:'superman',stiff:'truck'};
function startMove(type,dirO,q){
  if(!G||G.phase!=='run'||G.mvCD>0)return;const c=G.carrier;G.mvQ=null;
  
  if(!c.ab.has(type)){G.mvCD=.5;toast(ABDEF[type].n.toUpperCase()+' LOCKED');hint(nm(c.p)+' cannot do that. '+ABDEF[type].d);return}
  let dir=dirO||((K.down?1:0)-(K.up?1:0))||(Math.abs(J.y)>.3?Math.sign(J.y):0);if(!dir){const d=(G.threat&&G.threat.d)||nearest(G.ents.filter(x=>x.side==='D'&&x.down<=0),c);dir=d&&d.y<c.y?1:-1}
  const prev=G.mv,gap=prev?G.runT-(prev.t0+MV[prev.type]):9;G.chain=G.demo?(prev&&gap<.6?Math.min(4,(G.chain||0)+1):0):(prev&&prev.q==='perfect'&&gap<.6?Math.min(4,(G.chain||0)+1):0);
  {const th0=G.threat;G.mv={type,t0:G.runT,dir,elite:c.ab.has(ELITE[type]),q:q||'free',chain:G.chain,err:q==='perfect'||q==='good'?null:!th0||th0.ttc>PERF_HI?'early':'late'}}if(!G.demo&&G.mv.q!=='perfect'&&G.mv.q!=='good'){G.rFlash=.35;fxWave(c,'#ff8a3a')}if(G.chain&&G.demo&&q==='perfect')toast('CHAIN x'+(G.chain+1));if(q==='perfect'){G.perfT=G.demo?.6:0;if(navigator.vibrate)try{navigator.vibrate(18)}catch(_){}}G.mvCD=G.demo?MV[type]+.4:q==='perfect'?.12:q==='good'?MV[type]+.3:MV[type]+(G.threat?.45:.6);if(!G.demo&&q!=='perfect'&&q!=='good')G.whiffT=MV[type]+.35;if(G.mv.elite&&type==='spin')slowmo(.45,.45);fxDust(c.x,c.y,type==='hurdle'?10:7);
}
function holeTick(c){if(!G.gaps||!G.play||G.play.kind!=='run')return;const t=G.phase==='run'?G.runT:-1;
  // windows are timed to when the back would reach the line going straight at it: hesitate and they close
  if(t>=0&&!G.gaps.tInit){G.gaps.tInit=1;const tr=Math.max(.3,(G.los+.6-c.x)/Math.max(4,c.spd||6));for(const g of G.gaps){if(!g.can)continue;g.tO=0;g.tC=tr+clamp(.3+(g.ol-g.dl)*.012+(g.design?.25:0)+rnd(-.15,.2),.08,.95)}}
  for(const g of G.gaps){if(!g.can){g.open=false;continue}g.open=t<0?true:t>=g.tO&&t<g.tC;g.closing=g.open&&t>=0&&g.tC-t<.25}
  if(G.phase!=='run'||c.holeDone||c.x<G.los+.6||c.x>G.los+3)return;c.holeDone=1;
  let best=null,bd=9;for(const g of G.gaps){const dd=Math.abs(g.y-c.y);if(dd<bd){bd=dd;best=g}}
  if(best&&bd<1.4&&best.open){c.holeHit=1;c.boostT=Math.max(c.boostT||0,.5);G.cheer=Math.max(G.cheer,.7);
    for(const d of G.ents)if(d.side==='D'&&d.down<=0&&!d.eng&&Math.abs(d.y-c.y)<2.2&&d.x>c.x&&d.x<c.x+4)d.stumT=Math.max(d.stumT||0,.6)}
  else{c.stuffT=.55;fxDust(c.x,c.y,8)}}
function trafficOf(c){if(!c||G.phase!=='run'||c.holeHit||!G.play||G.play.kind!=='run')return false;return c.x<G.los+2.5}
// in a player career everybody but you runs himself
const auto=c=>G.pro&&c&&c!==G.qb;
function runMind(c){
  if(!(c.mindT>G.runT)){c.mindT=G.runT+.24-rf(Rt(c.p,'agi'))*.1;let bx=1,by=0;const gap=!c.holeDone&&G.play.kind==='run'&&G.gaps&&G.gaps.find(g=>g.can);
    if(gap&&c.x<G.los+1){const dx=Math.max(1.2,G.los+1.2-c.x),dy=gap.y-c.y,l=Math.hypot(dx,dy);bx=dx/l;by=dy/l}
    else{let bs=-1e9;for(let i=-7;i<=7;i++){const a=i*.2,x=Math.cos(a),y=Math.sin(a);let s=x*1.5-(c.mind?Math.abs(a-c.mind)*.22:0);
        for(const t of[.3,.65,1.1]){const px=c.x+x*c.spd*t,py=c.y+y*c.spd*t;if(py<1||py>52.3)s-=1.1;for(const d of G.ents){if(d.side!=='D'||d.eng||d.down>0||d.stun>0)continue;const ex=d.x+d.vx*t*.55-px,ey=d.y+d.vy*t*.55-py,q=ex*ex+ey*ey;if(q<16)s-=Math.exp(-q/3.4)*(1.25-t*.5)}}
        if(s>bs){bs=s;bx=x;by=y;c.mindN=a}}c.mind=c.mindN}
    c.mx_=bx;c.my_=by}
  const W=G.tokD;if(W&&W.wind>0&&W!==c.sawT&&!G.traffic&&G.mvCD<=0){c.sawT=W;const A=rf(Rt(c.p,'agi')),m=TKT[W.tt||'sq'].m;if(Math.random()<.10+A*.30)startMove(m,W.y<c.y?1:-1,Math.random()<.08+A*.26?'perfect':'good')}}
function steer(c,dt){
  if(!auto(c))return steer0(c,dt);
  runMind(c);const j=[J.x,J.y],k=Object.assign({},K);K.up=K.down=K.left=K.right=0;J.x=c.mx_;J.y=c.my_;try{steer0(c,dt)}finally{J.x=j[0];J.y=j[1];Object.assign(K,k)}}
function steer0(c,dt){
  holeTick(c);G.traffic=trafficOf(c);if(c.stuffT>0)c.stuffT-=dt;
  for(const k of['invT','boostT','dashT'])if(c[k]>0)c[k]-=dt;if(c.dashT>0){c.x=Math.min(119.5,c.x+(c.dashV||10)*dt)}
  const mv=G.mv,act=mvActive();
  const jm=Math.hypot(J.x,J.y),km=K.up||K.down||K.left||K.right;if((jm>.3||km)&&!G.freeRun&&G.runT>.15)G.freeRun=true;
  if(G.freeRun&&!act){const sp0=c.spd*.98*(c.burnT>0?1.4:1)*(c.boostT>0?1.07:1)*(c.stuffT>0?.7:1)*(c.catchT>0?.8:1)*(G.whiffT>0?.72:1)*(!G.demo&&G.juice<=0?.92:1);let dx=0,dy=0;if(jm>.15){dx=J.x;dy=J.y}else if(km){dx=(K.right?1:0)-(K.left?1:0);dy=(K.down?1:0)-(K.up?1:0)}
    if(dx||dy){const m=Math.hypot(dx,dy);G.runDir={x:dx/m,y:dy/m}}const rd=G.runDir||{x:1,y:0},spd=sp0*(rd.x<-.3?.85:1);{const kq=1-Math.exp(-dt*(3.4+rf(Rt(c.p,'agi'))*6.6)*(c.vx*rd.x+c.vy*rd.y<0?.8:1));c.vx+=(rd.x*spd-c.vx)*kq;c.vy+=(rd.y*spd-c.vy)*kq}c.face=c.vx<-.5?-1:c.vx>.5?1:c.face;c.x+=c.vx*dt;c.y+=c.vy*dt;if(Math.abs(c.vy)>4&&Math.random()<.3)fxDust(c.x,c.y,1);return}
  let sp=c.spd*1.0*(c.burnT>0?1.4:1)*(c.boostT>0?1.07:1)*(c.stuffT>0?.7:1)*(G.whiffT>0?.72:1)*(!G.demo&&G.juice<=0?.92:1)*(K.left||J.x<-.55?.55:1)*(c.catchT>0?.8:1);
  let lat=(K.down?1:0)-(K.up?1:0)||(Math.abs(J.y)>.15?J.y:0);
  if(G.runT<.35&&!lat&&Math.abs(c.vy)>1)lat=Math.sign(c.vy)*.7;
  
  c.faceLock=false;c.z=0;c.rot=0;
  if(act){const f=(G.runT-mv.t0)/MV[mv.type];
    if(mv.type==='spin'){sp*=G.demo?.86:.96;lat*=.4;c.faceLock=true;c.face=(Math.floor(f*7)%2)?-1:1}
    if(mv.type==='hurdle'){lat=0;c.z=Math.sin(f*Math.PI)*(mv.elite?22:13);if(mv.elite)c.rot=f*Math.PI*2}
    if(mv.type==='stiff')sp*=.94}
  if(act&&mv.type==='juke'&&G.runT-mv.t0<.22){c.vx=sp*(G.demo?.5:.78);c.vy=mv.dir*sp*(.95+rf(Rt(c.p,'agi'))*.35)*(mv.elite?1.2:1)}
  else{const ly=clamp(lat,-1,1)*.82,kq=1-Math.exp(-dt*(3.4+rf(Rt(c.p,'agi'))*6.6));c.vx+=(Math.sqrt(1-ly*ly)*sp-c.vx)*kq;c.vy+=(ly*sp-c.vy)*kq}
  c.x+=c.vx*dt;c.y+=c.vy*dt;
  if(Math.abs(c.vy)>4&&Math.random()<.3)fxDust(c.x,c.y,1);
}
function beat(d,type,c){
  G.won={d,c,type,low:!!d.low||d.tt==='low'}; // for the picture only
  if(G.pro)PRO.moved(type,c,d);else PLAYS.moved(type,c,d);
  if(!G.demo&&c&&c.side==='O'&&type!=='broken'){c.boostT=Math.max(c.boostT||0,.6);if((G.heat||0)>=2)setTimeout(()=>{if(d.down>0)aKO(d,2.2)},0);heatLanded(type)}
  if(!G.demo&&c&&c.side==='O')try{boothMove(type,c,d)}catch(e){}
  stat(c.p,'btk');if(c.side==='O')zoneAdd(c.p,.34);
  d.tryCD=1.4;d.dive=0;d.wind=0;d.lgT=null;d.tt=null;if(G.tokD===d){G.tokD=null;G.tokCD=.12}
  const el=G.mv&&G.mv.elite&&type===G.mv.type;
  if(0)toast(el?{juke:'ANKLE BREAKER!',spin:'MATRIX SPIN!',hurdle:'SUPERMAN!',stiff:'TRUCK STICK!'}[type]:{juke:'ANKLES BROKEN!',spin:'SPIN MOVE!',hurdle:'HURDLE!',stiff:'STIFF ARM!',broken:'BROKEN TACKLE!'}[type],el);
  const mega=false;
  if(G.abFire&&G.abFire.d===d&&c.side==='O'){const t=G.abFire.type;G.abFire=null;if(t==='superman')c.x+=3;if(t==='glitchstep')c.y=clamp(c.y+(G.mv&&G.mv.dir||1)*2,1,52.3);if(t==='matrix')c.freeBeat=1;if(t==='shockwave')for(const o of G.ents)if(o.side==='D'&&o!==d&&dist(o,c)<3){o.down=1.6;o.tryCD=1.6}abCine(t,c,d)}
  if(mega&&(type==='juke'||type==='stiff')){startCU(type==='juke'?'ankle':'truck',c,d);return}
  if(el){G.cheer=2;if(type==='juke'){slowmo(.3,.5);d.flyT=.5;d.flyMax=6;d.spinR=1}if(type==='stiff'){d.flyT=.7;d.flyMax=20;d.spinR=1;d.down=1.8;d.vx=c.vx*1.4+4;d.vy=(d.y-c.y)*6;shake(7);slowmo(.35,.35);for(let i=0;i<16;i++){const a=i/16*6.283;G.parts.push({x:c.x+.6,y:c.y,z:6,vx:Math.cos(a)*7,vy:Math.sin(a)*3.5,vz:4,life:.4,col:'#fff',s:2})}return}if(type==='hurdle')slowmo(.3,.5);if(type==='spin'){for(let i=0;i<4;i++)fxDust(d.x,d.y,6)}}
  if(type==='juke'){d.down=1.1;d.vx=-G.mv.dir*0+d.vx*.4;d.vy=-G.mv.dir*2;fxDust(d.x,d.y,10)}
  if(type==='spin'){d.down=.9;d.vx*=1.1;fxDust(d.x,d.y,8)}
  if(type==='hurdle'){d.down=1;slowmo(.35,.4);fxDust(d.x,d.y,12)}
  if(type==='stiff'){d.down=1.2;d.vx=(d.x-c.x)*5+2;d.vy=(d.y-c.y)*5;fxStars(d.x,d.y);shake(2.5)}
  if(type==='broken'){d.down=.8;fxDust(d.x,d.y,6)}
  G.cheer=Math.max(G.cheer,.8);
}
const hasAb=()=>false;
const abList=()=>[];
const ABMOVE={ankle:'juke',truck:'stiff',superman:'hurdle',matrix:'spin',clone:'juke',glitchstep:'juke',shockwave:'stiff'};
function aKO(){}
function abFire(){}
function trafficContact(d,c){const S=Rt(c.p,'str'),A=Rt(c.p,'agi'),T=Rt(d.p,'tak'),behind=d.x<c.x-.4,edge=(S*.6+A*.4)-T;
  {const ta=abList(c.p).find(a=>ABMOVE[a]);if(ta&&!behind&&!(c.tabN>=2)&&Math.random()<({truck:.4,shockwave:.35}[ta]??.28)+(c.zone?.15:0)){c.tabN=(c.tabN||0)+1;abFire(ta,d,c);if(G.runHL)G.runHL.abil.push((NEWAB[ta]||{}).n||ta);return false}}
  const p=clamp(.24+edge*.013+(behind?-.12:0)+(c.zone?.12:0)+(c.holeHit?.1:0),.05,.62);
  if(Math.random()<p){if(G.pro)PRO.moved('broken',c,d);else PLAYS.moved('broken',c,d);stat(c.p,'btk');d.down=.9;d.tryCD=1.2;d.dive=0;d.wind=0;d.tt=null;d.vx=(d.x-c.x)*3;d.vy=(d.y-c.y)*3;fxDust(d.x,d.y,8);c.stuffT=Math.max(c.stuffT||0,.25);if(S>=85||A>=88)afxPop(c,'BROKE IT','gold');if(G.runHL)G.runHL.btk++;return false}
  const ff=clamp(.3+(S-65)*.045+Math.random()*.7,.1,2.4);const r=tackleAnim(d,c,'drive');if(G.tk){G.tk.ffv=2*ff/G.tk.dur}return r}
function abPre(){return false}
function abMoveFire(){return false}
function contact(d,c){
  if(c&&c.side==='O'&&c.xfB>0&&!G.demo){c.xfB--;aKO(d,3);d.vx=(d.x-c.x)*6;d.vy=(d.y-c.y)*6;c.invT=Math.max(c.invT||0,.35);shake(2);return false}
  if(abMoveFire(d,c))return false;
  if(abPre(d,c))return false;
  if(c.side==='O'&&!G.demo&&G.traffic&&G.play&&G.play.kind==='run')return trafficContact(d,c);
  const behind=d.x<c.x-.4,dive=d.dive>0&&(G.demo||d.low),timed=G.mv&&G.mv.q&&G.mv.q!=='free'&&G.runT-G.mv.t0<=MV[G.mv.type]+.5,act=mvActive()||!!timed,late=!act&&mvLate(),mt=G.mv&&G.mv.type;
  if(act||late){
    if(act){let p=0;
      const agi=rf(Rt(c.p,'agi')),tak=rf(Rt(d.p,'tak'));
      if(!G.demo){const A=Rt(c.p,'agi'),S=Rt(c.p,'str'),V=Rt(c.p,'spd'),T=Rt(d.p,'tak'),DS=Rt(d.p,'str'),q=G.mv.q,tt=TKT[d.tt||'sq'],right=!d.tt||mt===tt.m;
        const edge=mt==='juke'||mt==='spin'?A-T:mt==='hurdle'?(V+A)/2-T:S-(T+DS)/2;
        if(mt==='hurdle'&&tt.m!=='hurdle'){p=(q==='perfect'?.1:.03)+edge*.002}
        else{p=(q==='perfect'?.66:q==='good'?.42:.14)+edge*.018;if(G.mv.elite)p+=.08;if(c.zone)p+=.12;if(q==='perfect'&&G.mv.chain)p+=Math.min(.1,G.mv.chain*.04)}
        p=clamp(p,.03,.95);{const ab1=c.p&&c.p.abil,pf=q==='perfect',abm={ankle:'juke',truck:'stiff',superman:'hurdle',matrix:'spin'}[ab1],abb={clone:'juke',glitchstep:'juke',shockwave:'stiff'}[ab1],auto=false;if(auto){p=1;G.abFire={type:ab1,d}}else if(c.freeBeat>0){p=1;c.freeBeat=0}}G.lastMv={t:mt,p,A,S,V,T,q,tt:d.tt,right};if(G.forced)p=G.forced==='beat'?1:0;
        if(Math.random()<p){if(right&&q==='perfect'){G.juice=Math.min(G.jmax,G.juice+1);G.jPop=.3;G.hot++;fxWave(c,G.hot>=2?'#ffb020':'#6cff8a',true);if(G.hot>=2)fxWave(c,'#fff')}else{G.hot=0;fxWave(c,'#fff')}beat(d,mt,c);return false}
        G.hot=0;
        return tackleAnim(d,c,{juke:'ankle',spin:'wrap',hurdle:'undercut',stiff:'drag'}[mt])}
      if(mt==='juke')p=(dive?.55:behind?.35:.72)*(.55+.55*agi)-(tak-.5)*.15;
      if(mt==='spin')p=(dive?.3:behind?.7:.6)*(.55+.55*agi)-(tak-.5)*.15;
      if(mt==='hurdle')p=dive?.92:.15;
      if(mt==='stiff')p=dive?.2:behind?.2:.55+(Rt(c.p,'str')-Rt(d.p,'str'))*.012;
      p+=(G.mv.q==='perfect'?.2:G.mv.q==='good'?.06:-.05)+(c.zone?.25:0)+Math.min(.24,(G.mv.chain||0)*.08);if(G.mv.elite)p+=G.mv.q==='perfect'?.35:.15;
      if(G.forced)p=G.forced==='beat'?1:0;
      if(Math.random()<p*(G.demo?.82:.9)){beat(d,mt,c);return false}}
    return tackleAnim(d,c,{juke:'ankle',spin:'wrap',hurdle:'undercut',stiff:'drag'}[mt]);
  }
  
  if(G.forcedTk)return tackleAnim(d,c,G.forcedTk);
  if(!G.demo&&!G.forced&&c.p&&hasAb(c.p,'pinball')&&(c.pinN||0)<1){c.pinN=(c.pinN||0)+1;beat(d,'broken',c);return false}
  if(G.forced==='broken'||!G.forced&&Math.random()<clamp(.09+(Rt(c.p,'str')-Rt(d.p,'tak'))*.013,.01,.42)){beat(d,'broken',c);return false}
  if(dive)return tackleAnim(d,c,'shoestring');
  if(!behind&&c.vx-d.vx>8&&Math.random()<(d.ab.has('enforcer')?.7:.4))return tackleAnim(d,c,'bighit');
  return tackleAnim(d,c,'form');
}
function tackleAnim(d,c,type){
  G.lastTk=type;if(!G.demo)try{voEv('tackle',{type,d,c})}catch(e){}
  G.phase='tackle';const ox=clamp(d.x-c.x,-.7,.7),oy=clamp(d.y-c.y,-.6,.6);
  G.tk={type,d,c,t:0,dur:{drive:.8,form:.6,bighit:.95,ankle:.85,wrap:.95,undercut:1.05,drag:1.05,shoestring:.75}[type],vx:c.vx,vy:c.vy,ox,oy,hit:false};
  d.dive=0;d.wind=0;d.lgT=null;c.faceLock=false;stat(d.p,'tkl');G.tackler=d;G.chain=0;
  const name={ankle:'MISTIMED JUKE',wrap:'MISTIMED SPIN',undercut:'MISTIMED HURDLE',drag:'MISTIMED STIFF ARM',bighit:'BIG HIT!',shoestring:'SHOESTRING TACKLE'}[type];
  
  if(type==='bighit'){G.hstop=.11;shake(7);slowmo(.3,.45);fxStars(c.x,c.y);fxSpark(c.x,c.y,'#fff');G.cheer=1.4;flash();for(let i=0;i<14;i++){const a=i/14*6.283;G.parts.push({x:c.x,y:c.y,z:10,vx:Math.cos(a)*9,vy:Math.sin(a)*4.5,vz:3,life:.35,col:'#fff',s:2})}}
  if(type==='undercut')slowmo(.4,.5);
  if(type==='form'){shake(1.8);G.hstop=.04;fxDust(c.x,c.y,6)}
  if(type==='shoestring'){fxDust(c.x,c.y,10);G.hstop=.05}
  const fp=type==='bighit'?.05:.007;if(!G.demo&&Math.random()<fp*(1+(80-Rt(c.p,'hnd'))/40)&&Math.random()<.55)G.tk.fumble=true;
  return true;
}
function updateTackle(dt){
  const k=G.tk,c=k.c,d=k.d,t=(k.t+=dt),f=Math.min(1,t/k.dur);
  const glue=(s=1)=>{d.x=c.x+k.ox*s;d.y=c.y+k.oy*s};
  switch(k.type){
    case'drive':c.x=Math.min(119.6,c.x+(k.ffv||0)*dt*Math.max(0,1-f));c.y+=k.vy*dt*Math.max(0,1-f*2.5);glue(.75);
      c.tkPose=t<.55?['carry',Math.floor(t*10)%6]:['down',0];d.tkPose=t<.55?['block',0]:['down',0];if(t>.55&&!k.hit){k.hit=true;fxDust(c.x,c.y,10);shake(1.5)}break;
    case'form':c.x+=k.vx*dt*Math.max(0,1-f*1.6);c.y+=k.vy*dt*Math.max(0,1-f*2);glue(.8);
      c.tkPose=t<.15?['stumble',2]:['down',0];d.tkPose=t<.2?['lunge',0]:['down',0];if(t>.15&&!k.hit){k.hit=true;fxDust(c.x,c.y,10)}break;
    case'bighit':{const back=-3*(1-f);c.x+=back*dt;glue(.9);
      if(t<.35){c.tkPose=['stumble',3];c.rot=-(t/.35)*1.4;c.z=Math.sin(t/.35*Math.PI)*6}else{c.rot=0;c.z=0;c.tkPose=['down',0];if(!k.hit){k.hit=true;c.face*=-1;c.faceLock=true;fxDust(c.x,c.y,14);fxStars(c.x,c.y)}}
      d.tkPose=t<.3?['lunge',0]:['down',0];break}
    case'ankle':d.tkPose=['down',0];d.x=c.x-.9;d.y=c.y+k.oy*.3;
      if(t<.35){c.x+=3*dt;c.tkPose=['stumble',Math.floor(t*20)%6]}else if(t<.55){c.x+=1.5*dt;c.tkPose=['stumble',3];c.rot=(t-.35)/.2*1.4}else{c.rot=0;c.tkPose=['down',0];if(!k.hit){k.hit=true;fxDust(c.x+.5,c.y,12)}}break;
    case'wrap':glue(.6);c.faceLock=true;if(t<.5){c.face=(Math.floor(t*12)%2)?-1:1;d.face=-c.face;c.tkPose=['stumble',1];d.tkPose=['block',0]}else{c.tkPose=['down',0];d.tkPose=['down',0];if(!k.hit){k.hit=true;fxDust(c.x,c.y,10);shake(2)}}break;
    case'undercut':d.tkPose=['down',0];if(f<.7){const g=f/.7;c.z=Math.sin(g*Math.PI)*18;c.rot=g*Math.PI*1.5;c.x+=k.vx*.5*dt;c.tkPose=['tuck',0]}else{c.z=0;c.rot=0;c.tkPose=['down',0];if(!k.hit){k.hit=true;shake(5);fxDust(c.x,c.y,16);fxStars(c.x,c.y)}}break;
    case'drag':d.x=c.x-.75;d.y=c.y;d.faceLock=true;d.face=1;if(f<.7){c.x+=3*(1-f/.7)*dt;c.tkPose=['stumble',Math.floor(t*14)%6];d.tkPose=['lunge',0]}else{c.tkPose=['down',0];d.tkPose=['down',0];if(!k.hit){k.hit=true;fxDust(c.x,c.y,10)}}break;
    case'shoestring':d.tkPose=['down',0];if(t<.2){c.x+=k.vx*.6*dt;c.tkPose=['stumble',2]}else if(t<.4){c.x+=k.vx*.3*dt;c.rot=(t-.2)/.2*1.5;c.tkPose=['stumble',3]}else{c.rot=0;c.tkPose=['down',0];if(!k.hit){k.hit=true;fxDust(c.x,c.y,10)}}break;
  }
  if(t>=k.dur){
    c.rot=0;c.z=0;c.down=2;d.down=2;
    if(k.fumble)return endPlay('fumlost',c.x,'Fumble, recovered by '+nm(d.p));
    endPlay(c.x<10?'safety':'tackle',c.x,c.x<10?'SAFETY':null);
  }
}
function step(rdt){
  if(G.endNow)return endDemo();
  if(TIP||tipScan())return;
  G.hstop=0;
  if(G.slowT>0){G.slowT-=rdt;if(G.slowT<=0)G.ts=1}
  const dt=rdt*.87;
  G.anim+=dt;if(G.wv)G.wv=G.wv.filter(w=>(w.t+=rdt)<w.dur);if(G.teach&&(G.teach.t-=rdt)<=0)G.teach=null;for(const k of['jFlash','jPop','rFlash'])if(G[k]>0)G[k]-=rdt;if(G.cheer>0)G.cheer-=rdt;if(G.hlT>0){G.hlT-=rdt;const bg=$('#bug');if(bg)bg.classList.toggle('hl',G.hlT>0)}if(G.shake>0)G.shake=Math.max(0,G.shake-rdt*14);
  if(G.mvCD>0)G.mvCD-=dt;
  if(G.cuPend){const P=G.cuPend;P.t+=rdt;const k=Math.min(1,P.t/.6),e=k*k*k;G.zoom=G.zoomT=1+3.6*e;G.zf={x:P.a.x,y:P.a.y};if(k>=1){G.cuPend=null;realStartCU(P.type,P.a,P.b)}return}
  if(G.zfE&&!G.cu){G.zf={x:G.zfE.x,y:G.zfE.y};if(G.zoom<1.03){G.zf=G.zfE=null;G.zoom=1}}
  {const c=G.carrier,on=!G.demo&&c&&!G.hl&&!G.cu&&!G.cuPend&&!G.celeb&&!G.zfE&&(G.phase==='run'||G.phase==='tackle'||(G.phase==='dead'&&G.result&&G.result.kind!=='td'));
   if(on){const tx=c.x+2.2,ty=c.y;if(!G.runF)G.runF={x:tx,y:ty};const k=Math.min(1,rdt*5);G.runF.x+=(tx-G.runF.x)*k;G.runF.y+=(ty-G.runF.y)*k;G.zoomT=RUNZ}
   else if(G.runF){G.runF=null;if(!G.hl&&!G.celeb&&!G.zfE&&!G.cuPend)G.zoomT=1}}
  {const fade=!!(G.runF&&G.carrier&&G.carrier.y<14),bg=$('#bug');if(bg&&bg._fade!==fade){bg._fade=fade;bg.style.opacity=fade?'.3':''}}
  if(G.meter&&G.meter.shown>0&&G.phase!=='air')G.meter.shown-=rdt;
  updateParts(dt,rdt);
  if(!G.demo&&(G.phase==='live'||G.phase==='air'||G.phase==='run'))try{voTick(rdt)}catch(e){}
  if(G.cu){updCU(rdt);return}
  if(G.hl){updHL(rdt);return}
  if(G.phase==='intro'){updateIntro(rdt);return}
  if(G.phase==='cine'){updateCine(rdt);return}
  if(G.phase==='dash'){PRO.dash(rdt);return}
  if(G.phase==='live'||G.phase==='air'||G.phase==='run'){simPlay(dt);if(G.phase!=='cine')recordFrame(dt)}
  else if(G.phase==='tackle'){updateTackle(dt);idle(dt,true);recordFrame(dt)}
  else if(G.phase==='dead'){G.deadT-=rdt;if(G.celeb)updateCeleb(dt);idle(dt,false);if(G.replayPending){if(G.carrier){G.carrier.x+=G.carrier.vx*dt*.6;G.carrier.vx*=.92}recordFrame(dt)}
    if(G.deadT<=0){if(G.replayPending){G.replayPending=false;if(!pxCeleb(G.carrier))startCU('celeb',G.carrier,null);return}if(G.demo)return endDemo();G.phase='wait';G.zoomT=1;afterPlay()}}
}
function idle(dt,pile){
  const c=G.carrier;
  for(const e of G.ents){
    if(G.tk&&(e===G.tk.c||e===G.tk.d))continue;if(G.celeb&&(e===G.celeb.c||(G.celeb.mates||[]).includes(e)))continue;
    if(e.throwT>0)e.throwT-=dt;if(e.catchT>0)e.catchT-=dt;
    flyUpd(e,dt);growUpd(e,dt);if(launchUpd(e,dt))continue;if(e.inStands)continue;if(e.down>0){e.down-=dt*.25;e.x+=e.vx*dt;e.y+=e.vy*dt;e.vx*=.9;e.vy*=.9;continue}
    if(pile&&c&&e.side==='D'&&dist(e,c)<8)moveTo(e,c.x+(e.x>c.x?1:-1),c.y,e.spd*.5,dt);
    else{e.vx*=.88;e.vy*=.88;e.x+=e.vx*dt;e.y+=e.vy*dt}
  }
}
function updHL(){}
function launchUpd(){return false}
function growUpd(){}
function flyUpd(){}
// before the handoff nobody on the line stands around: the center helps on the nose, the tight end works up to the linebacker outside him
function runFit(dt){const R=G.R,c=R.C,t=R.TE;if(!c.eng&&c.down<=0){const e=G.engs.filter(e=>!e.dbl&&!e.done).sort((a,b)=>Math.abs(a.d.y-c.y)-Math.abs(b.d.y-c.y))[0];if(e&&Math.abs(e.d.y-c.y)<2.2){e.dbl=c;c.eng=e;c.combo=G.play.handT+.35+Math.random()*.25}}
  if(!t.eng&&!t.wps&&t.down<=0){const d=nearest(G.ents.filter(d=>d.side==='D'&&!d.eng&&!DL.includes(d.role)&&d.down<=0),t);if(d){d.claimed=t;moveTo(t,d.x-.5,d.y,t.spd*.66,dt)}}}
function comboOff(){const c=G.R.C,e=c.eng;if(e&&e.dbl===c&&!e.pass&&G.t>(c.combo||0)){e.dbl=null;c.eng=null;c.stun=0}}
function simPlay(dt){
  G.t+=dt;if(!G.demo&&G.play){if(!G.pkDone&&G.t>.35){G.pkDone=1;
    const te=G.R.TE;if(te&&!xfTry(te,'snap')){if(G.play.kind==='pass')for(const k of OL){const o=G.R[k];if(o&&xfTry(o,'snap'))break}}
    if(G.play.kind==='run'&&!G.cu)for(const k of OL){const o=G.R[k];if(o&&o.p&&hasAb(o.p,'pancake')&&o.eng&&o.eng.d){const en=o.eng,dd=en.d;shed(en);dd.down=2.6;dd.tryCD=2.6;zoneAdd(o.p,.34);abCine('pancake',o,dd);break}}}
    if(G.phase==='live'&&G.qb.hasBall&&G.t>2&&!G.cu)xfTry(G.qb,'pocket')}
  for(const e of G.ents){for(const k of ['stun','down','catchT','throwT','moveT','tryCD','oneT','escT'])if(e[k]>0)e[k]-=dt;flyUpd(e,dt);launchUpd(e,dt);growUpd(e,dt)}
  if(G.demoScript)G.demoScript(dt);
  const q=G.qb,L=G.los,R=G.R;
  if(G.phase==='live'&&G.play.kind==='run'&&G.t>=G.play.handT){const r=G.play.run;startRun(r==='sneak'?q:R.RB,r==='sneak'?'QB':'RB');if(r==='tossL'||r==='tossR')R.RB.vy=(r==='tossL'?-1:1)*R.RB.spd*.7;if(r==='stretchL'||r==='stretchR')R.RB.vy=(r==='stretchL'?-1:1)*R.RB.spd*.45;if(r==='counter')R.RB.vy=R.RB.spd*.6}
  if(G.phase==='run'){comboOff();runStep(dt)}
  else if(G.play.kind==='run'){const r=G.play.run,rb=R.RB;
    if(G.pro&&r!=='sneak'&&r[0]!=='t'){const T=G.play.handT,go=Math.max(.2,T-.52),mx=q.x+1.02,my=q.y+.20,l=Math.hypot(mx-rb.x,my-rb.y),left=Math.max(.03,T-G.t);if(r==='counter'&&G.t<go)moveTo(rb,q.x+.2,rb.homeY+1.1,rb.spd*.45,dt);else if(G.t>=go)moveTo(rb,mx,my,Math.min(rb.spd*.95,l/left*1.02),dt);else{rb.vx*=.8;rb.vy*=.8}}
    else if(r==='iz'||r==='draw')moveTo(rb,L-3.5,MID+.5,rb.spd*(r==='draw'?.25:.7),dt);else if(r==='dive')moveTo(rb,L-2.5,MID-1,rb.spd*.8,dt);else if(r==='power')moveTo(rb,L-3.5,MID+2,rb.spd*.65,dt);else if(r==='counter')moveTo(rb,L-4.5,MID-2.5,rb.spd*.6,dt);else if(r==='stretchL'||r==='stretchR')moveTo(rb,L-4,MID+(r==='stretchL'?-4:4),rb.spd*.8,dt);else if(r!=='sneak')moveTo(rb,L-4.5,MID+(r==='tossL'?-6:6),rb.spd*.9,dt);
    moveTo(q,G.pro&&r!=='sneak'?L-4.9:L-4.2,MID,3,dt);runFit(dt);updateEngs(dt);if(!G.pro||G.t>G.play.handT-.38)for(const d of G.ents)if(d.side==='D'&&!d.eng)coverStep(d,dt)}
  else passStep(dt);
  if(G.pro)PRO.film(dt);
  for(const e of G.ents){const sp=Math.hypot(e.vx,e.vy);e.dist+=sp*dt;e.hist.push([G.t,e.x,e.y]);if(e.hist.length>45)e.hist.shift();
    if(!e.eng&&!e.faceLock){if(e.side==='O')e.face=e.vx<-.8?-1:1;else e.face=e.vx>.8?1:-1}}
}
const R_busy=()=>{const b=G.R.RB;if(b.busy&&(G.t>.65||!G.play.pa)){b.busy=false;b.tr.x0=b.x}return false};
function passStep(dt){
  const q=G.qb;
  if(G.phase==='air'){const b=G.ball;b.t+=dt;G.airT+=dt;const f=Math.min(1,b.t/b.T);b.x=b.x0+(b.x1-b.x0)*f;b.y=b.y0+(b.y1-b.y0)*f;b.h=4*b.peak*f*(1-f);
    if(!G.demo&&G.airT<.62&&!G.qbHit&&q.down<=0)for(const d of G.ents){if(d.side!=='D'||!d.rush||d.down>0||d.stun>0)continue;const D=dist(d,q);if(d.eng&&!(D<1.5))continue;if(!d.eng&&D<4)moveTo(d,q.x,q.y,Math.max(6.6,d.spd),dt);
      if(D<1.18){G.qbHit={d,t:G.airT};q.down=2.1;d.tryCD=2;if(G.airT<.13){b.x1+=gauss(0,1.3);b.y1+=gauss(0,1.3);b.T*=1.1;b.wob=1}break}}
    if(!G.demo&&f>.18&&f<.9&&b.h<2.3)for(const d of G.ents){if(d.side!=='D'||d.rush||d.laneTried||d.down>0||d.stun>0)continue;if(Math.hypot(d.x-b.x,d.y-b.y)<.75){d.laneTried=true;const p=.15*(.6+rf(Rt(d.p,'hnd'))*.4+rf(Rt(d.p,'cov'))*.2)*G.intM*(d.ab.has('ballhawk')?1.4:1);if(Math.random()<p){d.catchT=.5;stat(d.p,'dint');stat(G.qb.p,'pint');G.intBy=d;G.ball.x1=b.x;return endPlay('int',b.x,'PICKED OFF by '+nm(d.p))}if(Math.random()<.3){d.catchT=.3;loose([(b.x1-b.x0)/b.T*.3,rnd(2,4),rnd(-2.5,2.5)],d);return endPlay('inc',G.los,'')}}}
    G.trail.push([b.x,b.y,b.h]);if(G.trail.length>9)G.trail.shift();
    if(!G.demo){const pc=pathCatch(b);if(pc){if(pc.r!==b.rec){b.rec.target=false;b.rec=pc.r;pc.r.target=true;if(G.meter&&!G.meter.lock)G.meter.shown=0}b.tc=pc.t;b.cx=pc.x;b.cy=pc.y;
        if(pc.t-b.t<=.02&&f<.985){b.x1=b.x;b.y1=b.y;b.rec.x+=(b.x-b.rec.x)*.6;b.rec.y+=(b.y-b.rec.y)*.6;return resolveCatch()}}else{b.tc=null;b.cx=null}}
    if(ballCT(b)-b.t<.25&&dist(b.rec,{x:b.cx??b.x1,y:b.cy??b.y1})<2.5)b.rec.catchT=.3;
    if(f>=1)return resolveCatch()}
  else if(q.hasBall&&q.down<=0)pocket(dt);
  if(G.phase==='run')return;
  if(G.phase==='live'&&G.play.rpo&&q.hasBall&&G.t>=G.play.rpoT)return rpoGive();
  if(q.hasBall){for(const k of RCV){const r=G.R[k];if(!r.wps||r.down>0){r.open=false;continue}let sp=9;for(const d of G.ents)if(d.side==='D'&&!d.rush&&d.down<=0)sp=Math.min(sp,dist(d,r));r.sep=sp;r.open=sp>2.9&&G.t>Math.max(.7,G.dropT*.8)&&(r.wi>=1||r.wi>=r.wps.length)}}else for(const k of RCV)G.R[k].open=false;
  for(const k of RCV){const r=G.R[k];if(r.shook>0)r.shook-=dt}
  for(const r of G.ents){
    if(r.side!=='O'||r===q||r.eng)continue;
    if(r.role==='RB'&&!r.wps&&(G.play.rpo||(G.play.pa&&r.busy))&&q.hasBall){moveTo(r,G.los-1.4,MID+1.3,r.spd*.5,dt);continue}
    if(G.phase==='air'&&r===G.ball.rec&&!r.eng&&Math.hypot(r.x-G.ball.x1,r.y-G.ball.y1)<7&&!(G.ball.cx!=null&&G.ball.tc-G.ball.t<.35)){const b=G.ball,hx=b.x1-r.x,hy=b.y1-r.y;if(hx*(b.x1-b.x0)+hy*(b.y1-b.y0)>0){moveTo(r,b.x1,b.y1,r.spd,dt);continue}}
    if(r.wps)runRoute(r,dt);
    else if(OL.includes(r.role)&&!r.pblock&&!G.tr){const d=nearest(freeRushers(),q);if(d&&dist(d,r)<3&&!r.stun){moveTo(r,d.x,d.y,r.spd*.6,dt);if(dist(r,d)<1){const e={o:r,d,cx:(r.x+d.x)/2,cy:(r.y+d.y)/2,pass:true,chk:.3};r.eng=e;d.eng=e;G.engs.push(e)}}else moveTo(r,G.los-2.5,r.homeY,1.5,dt)}
  }
  updateEngs(dt);pickupBlocks(dt);
  if(G.tr){R_busy();TRENCH.step(G.tr,dt);G.engs=G.engs.filter(e=>!e.tr).concat(G.tr.engs)}
  for(const d of G.ents){
    if(d.side!=='D'||d.eng)continue;
    if(d.rush&&G.tr){if(d.down<=0&&q.hasBall&&q.down<=0&&dist(d,q)<.95&&!(d.stun>0)&&!slips(d))return sack(d);continue}
    if(d.rush){if(d.down>0||d.stun>0)continue;const sp=d.spd*(d.moveT>0?.7:.95)*(!d.eng&&!DL.includes(d.role)?clamp(.55+G.t*.2,.55,.9):1);
      if(q.hasBall){pursue(d,q,dt,sp);if(dist(d,q)<.9&&q.down<=0&&!slips(d))return sack(d)}else moveTo(d,q.x,q.y,sp*.5,dt);continue}
    coverStep(d,dt);
  }
  if(G.drill&&G.drill.k==='solo'&&G.phase==='live'&&G.t>7)return endPlay('inc',G.los,'');if(G.phase==='live'&&q.hasBall&&G.t>10)return sack(nearest(G.ents.filter(d=>d.side==='D'),q));
}
// a quarterback on the move can slip a hand: each rusher gets one clean shot at him, and may miss it
function slips(d){const q=G.qb;if(!q.sprint||d.slipd||G.demo)return false;d.slipd=1;const p=clamp(.34+(Rt(q.p,'spd')-Rt(d.p,'prs'))*.009+(d.eng||d.role[0]==='D'&&G.tr?.24:0),.18,.80);if(Math.random()>p)return false;d.stun=Math.max(d.stun||0,.55);d.down=0;d.stumT=.5;d.vx*=.3;d.vy*=.3;q.slipT=G.t;if(G.pro)PRO.moved('slip',q,d);else PLAYS.moved('slip',q,d);if(navigator.vibrate)try{navigator.vibrate(18)}catch(_){}return true}
function sack(d){
  const q=G.qb;G.skBy=d;if(!G.demo&&(q.houT||0)>G.t)return;if(!G.demo&&q.p&&hasAb(q.p,'houdini')&&G.houH!==(G.c.q<=2?1:G.c.q<=4?2:3)){G.houH=(G.c.q<=2?1:G.c.q<=4?2:3);G.houN=(G.houN||0)+1;d.down=1.6;d.tryCD=1.6;d.vx=d.vy=0;for(const o of G.ents)if(o.side==='D'&&o!==d&&o.down<=0&&dist(o,q)<3.4){o.down=1.1;o.tryCD=1.3;o.vx=o.vy=0}q.x-=2.2;q.y+=q.y<d.y?-1.2:1.2;q.escT=.4;q.houT=G.t+1.4;abCine('houdini',q,d);return}
  if(q.ab.has('escape')&&!G.escUsed){G.escUsed=true;d.down=1;d.tryCD=1.5;d.vx=d.vy=0;q.faceLock=true;q.escT=.4;q.y+=q.y<d.y?-1.2:1.2;q.x-=.6;0;slowmo(.4,.4);fxDust(q.x,q.y,10);return}q.down=1.6;d.down=1.2;d.vx=d.vy=0;stat(q.p,'psk');stat(d.p,'sck');stat(d.p,'tkl');shake(4);fxDust(q.x,q.y,12);fxStars(q.x,q.y);G.cheer=.6;
  if(Math.random()<.05){q.hasBall=false;if(Math.random()<.55)return endPlay('fumlost',q.x,'Strip sack, recovered by '+nm(d.p));toast('Fumble, your team recovers')}
  G.hstop=.09;d.down=0;d.flexT=1.4;q.down=1.8;fxSpark(q.x,q.y,'#ff5a47');
  endPlay('sack',q.x,'SACKED by '+nm(d.p));
}
function findThreat(c){if(!G.demo){let best=null;
  for(const d of G.ents){if(d.side!=='D'||d.eng||d.down>0||d.stun>0)continue;if(!G.demo&&d.x<c.x-.3&&!(d.dive>0))continue;let ttc;
    if(d.dive>0&&d.lgT!=null)ttc=-d.lgT;else if(d.wind>0)ttc=d.wind;
    else{if(d.tryCD>0)continue;const dx=d.x-c.x,dy=d.y-c.y,dd=Math.hypot(dx,dy)||.01;if(dd>6.5||dx<-1.5)continue;const cl=-(dx*(d.vx-c.vx)+dy*(d.vy-c.vy))/dd;if(cl<.6&&dd>2.6)continue;ttc=Math.max(0,(dd-2.6)/Math.max(cl,.6))+WIND}
    if(!best||ttc<best.ttc)best={d,ttc}}
  return best}
  let best=null;for(const d of G.ents){if(d.side!=='D'||d.eng||d.down>0||d.stun>0||d.tryCD>0)continue;const dx=d.x-c.x,dy=d.y-c.y,dd=Math.hypot(dx,dy)||.01;if(dd>6.5||dx<-1.5)continue;const cl=-(dx*(d.vx-c.vx)+dy*(d.vy-c.vy))/dd;if(cl<.6)continue;const ttc=Math.max(0,(dd-.95)/cl);if(!best||ttc<best.ttc)best={d,ttc}}return best}
function heatReset(){}
function heatLanded(){}
function heatTick(){}
function smartMove(c){const th=G.threat,has=k=>c.ab.has(k),sb=c.p.sig&&SIGBASE[c.p.sig];
  if(th&&th.d.dive>0&&has('hurdle'))return'hurdle';
  if(th){const side=Math.abs(th.d.y-c.y)>1.7,behind=th.d.x<c.x+.2;if(behind&&has('spin'))return'spin';if(side)return has('stiff')?'stiff':'juke';
    if(sb&&sb!=='hurdle'&&has(sb))return sb;if(sb==='hurdle'&&has('juke'))return'juke';return Rt(c.p,'agi')>=Rt(c.p,'str')?'juke':'stiff'}
  return sb&&sb!=='hurdle'&&has(sb)?sb:'juke'}
function smartPick(c){const W=G.tokD,has=k=>c.ab&&c.ab.has(k);if(W&&W.tt&&(W.wind>0||W.dive>0)){const m=TKT[W.tt].m;return has(m)?m:'juke'}const th=G.threat;if(th&&th.d.tt&&th.ttc<.9){const m=TKT[th.d.tt].m;return has(m)?m:'juke'}return'juke'}
function tryMove(type,dir){if(!G||G.phase!=='run'||!G.carrier||auto(G.carrier)||G.hl||G.cu||G.cuPend)return;const c=G.carrier;
  if(type==='smart'&&!G.demo)type=smartPick(c);
  if(!G.demo){if(G.traffic)return;const W=G.tokD,live=W&&(W.wind>0||W.dive>0);
    // nobody committing: a free cut, no stumble
    if(!live&&!(G.threat&&G.threat.ttc<.5)){if(G.mvCD>0)return;const nd=nearest(G.ents.filter(x=>x.side==='D'&&x.down<=0),c);startMove(type,dir||(nd&&nd.y<c.y?1:-1),'free');G.whiffT=0;G.rFlash=0;G.mvCD=.45;return}
    }
  if(type==='smart')type=G.demo?smartMove(c):'juke';
  if(!c.ab.has(type))return startMove(type);const th=G.threat;
  if(G.demo){if(th&&th.ttc>.55&&th.ttc<1.6){G.mvQ={type,dir,t:G.runT};return}return startMove(type,dir,th?(th.ttc>=.08&&th.ttc<=.55?'perfect':'free'):'free')}
  if(G.mvCD>0&&G.mv){G.mvQ={type,dir,t:G.runT,buf:1};return}
  if(!perfWin(th)&&th&&th.d.wind>0&&th.ttc>PERF_HI&&th.ttc<PERF_HI+.25){G.mvQ={type,dir,t:G.runT};return}
  const pp=PRESS&&PRESS.pf!=null&&G.runT-PRESS.rt<.3?PRESS.pf:null;startMove(type,dir,(pp??perfWin(th))?'perfect':'free')}
let PRESS=null;
function runStep(dt){
  const c=G.carrier;G.runT+=dt;if(c.burnT>0){c.burnT-=dt;for(let i=0;i<2;i++)G.parts.push({x:c.x-.5,y:c.y+rnd(-.3,.3),z:rnd(2,12),vx:-6,vy:0,vz:rnd(-1,1),life:.25,col:pick(['#ffe58a','#ffb020','#ff6a1a','#fff']),s:2})}
  if(!G.demo&&c.p&&hasAb(c.p,'afterburner')&&!c.abUsed&&G.runT>.4){c.abUsed=1;c.burnT=2.6;c.invT=Math.max(c.invT||0,.3);abCine('afterburner',c,null)}if(!G.demo&&G.juice<G.jmax&&!mvActive()){G.jReg+=dt;if(G.jReg>=2.4){G.jReg=0;G.juice++}}steer(c,dt);updateEngs(dt);if(G.perfT>0)G.perfT-=dt;
  if(G.whiffT>0)G.whiffT-=dt;
  if(!G.demo){if(G.tokD&&(G.tokD.eng||G.tokD.down>0||G.tokD.stun>0||!(G.tokD.wind>0||G.tokD.dive>0))){G.tokD.wind=0;G.tokD=null;G.tokCD=.07}if(G.tokCD>0)G.tokCD-=dt;
    G.tokCand=null;if(!G.tokD&&!(G.tokCD>0)){let be=WIND+.05;for(const d of G.ents){if(d.side!=='D'||d.eng||d.down>0||d.stun>0||d.dive>0||d.tryCD>0)continue;if(G.runT<d.readT&&d.asg)continue;const rx=d.x-c.x,ry=d.y-c.y,dd=Math.hypot(rx,ry)||.01;if(dd>6.5)continue;const front=d.x>c.x-.3,cr=(c.vx*rx+c.vy*ry)/dd,cl=cr+d.spd*(front?.4:.9);let eta=dd<1.8?0:(dd-1.5)/Math.max(cl,.4);if(!front)continue;if(eta<=be){be=eta;G.tokCand=d}}}}
  if(!G.demo&&(!G.chT||(G.chT-=dt)<=0)){G.chT=.2;const cand=G.ents.filter(d=>d.side==='D'&&!d.eng&&d.down<=0&&d.stun<=0).map(d=>{const dd=dist(d,c),front=d.x>c.x-.3,eta=dd/Math.max(1,d.spd)+(front?0:.9);return{d,eta}}).sort((a,b)=>a.eta-b.eta);G.chasers=new Set(cand.slice(0,6).map(o=>o.d));if(G.tokD)G.chasers.add(G.tokD);G.laneOf=new Map(cand.slice(6).map((o,i)=>[o.d,i%4]))}
  G.threat=findThreat(c);G.next=null;heatTick(c,dt);
  if(G.mvQ){const Q=G.mvQ;if(G.demo){if(G.runT-Q.t>1.6||G.mv&&mvActive())G.mvQ=null;else if(!G.threat||G.threat.ttc<=.42)startMove(Q.type,Q.dir,'good')}
    else if(G.runT-Q.t>.5)G.mvQ=null;else if(Q.buf){if(G.mvCD<=0)startMove(Q.type,Q.dir,perfWin(G.threat)?'perfect':'free')}else if(!G.threat||G.threat.ttc<=PERF_HI-.06)startMove(Q.type,Q.dir,'good')}
  if(G.threat&&!G.threat.d.cued&&G.threat.d.wind>0&&!G.demo&&G.ts>=1){G.threat.d.cued=true}
  if(mvActive()&&(G.mv.type==='juke'||G.mv.type==='spin')&&Math.floor(G.runT*25)!==Math.floor((G.runT-dt)*25))G.ghosts.push({e:c,x:c.x,y:c.y,face:c.face,life:.22,pose:G.mv.type==='spin'?'carry':'carry',fr:Math.floor(c.dist*1.5)%6});
  for(const b of G.ents){
    if(b.side!=='O'||b===c||b.eng||b.down>0||b.stun>0)continue;
    if(G.pro&&b===G.qb&&!(G.play.kind==='scramble')){if(G.runT>.7&&c.x-b.x>9)moveTo(b,c.x-8,b.y+(c.y-b.y)*.3,b.spd*.5,dt);else moveTo(b,b.x-.4,b.y,1.4,dt);continue}
    if(b===G.qb&&G.runT<1){moveTo(b,b.x-.5,b.y,2,dt);continue}
    let t=null,bd=9;const P={x:c.x+c.vx*.5,y:c.y+c.vy*.5};for(const d of G.ents){if(d.side!=='D'||d.eng||d.down>0||d.stun>0||d.dive>0||dist(b,d)>8||(d.claimed&&d.claimed!==b))continue;const sc=dist(d,P)*.7+dist(b,d)*.3;if(sc<bd&&d.x>c.x-2){bd=sc;t=d}}
    if(!t)for(const d of G.ents){if(d.side!=='D'||d.eng||d.down>0||d.stun>0||d.dive>0)continue;const dd=dist(b,d);if(dd<bd&&d.x>c.x-3&&(!d.claimed||d.claimed===b)){bd=dd;t=d}}
    if(t){t.claimed=b;moveTo(b,t.x-.4,(t.y+c.y)/2*.3+t.y*.7,b.spd*.95,dt);if(dist(b,t)<1){const e={o:b,d:t,cx:(b.x+t.x)/2,cy:(b.y+t.y)/2,pass:false,chk:.3};b.eng=e;t.eng=e;G.engs.push(e);fxDust(e.cx,e.cy,4)}}
    else moveTo(b,c.x+3,c.y+(b.homeY>MID?3:-3),b.spd*.75,dt);
  }
  for(const d of G.ents){
    if(d.side!=='D'||d.eng)continue;
    if(d.down>0||d.stun>0){if(d.stun<100){d.x+=d.vx*dt;d.y+=d.vy*dt;d.vx*=.88;d.vy*=.88}else{d.vx=d.vy=0}continue}
    if(d.dive>0){d.dive-=dt;if(d.lgT!=null){d.lgT+=dt;if(!G.demo){const tk=rf(Rt(d.p,'tak')),hx=c.x-d.x,hy=c.y-d.y,hl=Math.hypot(hx,hy)||1,sp=Math.hypot(d.dvx,d.dvy),k=Math.min(1,dt*(2.5+tk*5));d.dvx+=(hx/hl*sp-d.dvx)*k;d.dvy+=(hy/hl*sp-d.dvy)*k}}d.x+=d.dvx*dt;d.y+=d.dvy*dt;d.vx=d.dvx;d.vy=d.dvy;if(d.dive<=0){d.down=.9;d.vx*=.3;d.vy*=.3;d.tryCD=.9;d.lgT=null;d.low=false;d.tt=null;fxDust(d.x,d.y,6)}continue}
    if(!G.demo&&d.wind>0){d.wind-=dt;if(d.x>c.x-.3){const L=Math.min(1.2,Math.hypot(c.vx,c.vy)*.12);moveTo(d,Math.max(c.x+.6,Math.min(d.x,c.x+c.vx*L+1.2)),c.y+c.vy*L,d.spd*.45,dt)}else chase(d,c,dt,d.spd*.9);if(d.wind<=0){const tk=rf(Rt(d.p,'tak')),px=c.x+c.vx*.24,py=c.y+c.vy*.24,lx=px-d.x,ly=py-d.y,l=Math.hypot(lx,ly)||1,sp=d.spd*1.5*(.9+tk*.2);d.dive=LUNGE;d.lgT=0;d.dvx=lx/l*sp;d.dvy=ly/l*sp;d.wind=0}continue}
    if(G.runT<d.readT&&d.asg){coverStep(d,dt);continue}
    const dd=dist(d,c);
    if(!G.demo){if(d===G.tokCand){d.wind=WIND;G.tokD=d;G.tokCand=null;if(d.tt){d.low=d.tt==='low';continue}const R=phys(c.p,c.p.pos||'RB'),Dp=phys(d.p,d.p.pos||'LB'),ax=d.x-c.x,ay=Math.abs(d.y-c.y),crowd=G.ents.filter(o=>o!==d&&o.side==='D'&&o.down<=0&&!o.eng&&dist(o,c)<3.4).length;
      // the move has to make sense: a crowd means spin out, a tackler at your side means stiff arm, only a solo head-on tackler dives low for a hurdle
      if(crowd>=1)d.tt='high';else if(ax<ay*.9||ax<1)d.tt='arm';else d.tt=Math.random()<clamp((DL.includes(d.role)?.4:.3)+(Dp.ht-R.ht)*.03+rf(Rt(d.p,'tak'))*.1,.15,.6)?'low':'sq';
      d.low=d.tt==='low';continue}}
    else if(d.tryCD<=0&&dd>1.4&&dd<2.6&&d.x>c.x-.5&&!G.noDive&&Math.random()<dt*1.1*Rt(d.p,'tak')/80){const lx=c.x+c.vx*.3-d.x,ly=c.y+c.vy*.3-d.y,l=Math.hypot(lx,ly)||1,s=d.spd*1.45;d.dive=.42;d.dvx=lx/l*s;d.dvy=ly/l*s;continue}
    {const sp=d.spd*(d.moveT>0?.75:1)*(1+(1-(G.covM||1))*.35);if(G.demo)pursue(d,c,dt,sp);else if(G.chasers&&!G.chasers.has(d)){const ahead=d.x>c.x-1,lane=G.laneOf.get(d)||0,tx=ahead?Math.max(c.x+3+lane*1.4,Math.min(d.x,c.x+9)):c.x-3-lane,ty=c.y+clamp(d.y-c.y,-7,7)*.5;if(dist(d,c)<3.2){d.vx*=.85;d.vy*=.85}else moveTo(d,Math.min(119,tx),clamp(ty,.5,52.8),sp*.95,dt)}else chase(d,c,dt,sp*1.05)}
  }
  if(c.x>=110)return endPlay('td',110,'TOUCHDOWN!');
  if(c.y<0||c.y>53.3)return endPlay(c.x<10?'safety':'oob',c.x,c.x<10?'SAFETY':'OUT OF BOUNDS');
  const airborne=mvActive()&&G.mv.type==='hurdle';
  for(const d of G.ents){
    if(d.side!=='D'||d.down>0||d.stun>0||d.tryCD>0||d.decoyT>0)continue;
    const chaseT=!G.demo&&!d.eng&&!(d.dive>0)&&d.x<c.x-.2&&dist(d,c)<.7&&d.tryCD<=0&&d.spd>Math.hypot(c.vx,c.vy)*.97;if(chaseT){d.tryCD=.8;if(abPre(d,c))continue;if(Math.random()<clamp(.05+(Rt(c.p,'str')-Rt(d.p,'tak'))*.009,.01,.3)){beat(d,'broken',c);continue}if(tackleAnim(d,c,'shoestring')||G.cu)return;continue}
    if(!G.demo&&!d.eng&&!(d.dive>0))continue;const reach=d.eng?.55:d.dive>0?1.2:.95;if(dist(d,c)>reach)continue;
    if(d.eng&&Math.random()>(G.demo?.35:.2)){d.tryCD=.6;continue}
    if(G.demo&&airborne&&d.dive>0){beat(d,'hurdle',c);continue}
    if(contact(d,c)||G.cuPend||G.cu)return;
  }
}
function endPlay(kind,x,label){
  if(G.phase==='dead'||G.phase==='wait')return;
  G.phase='dead';G.deadT=1.3;G.result={kind,x};G.mv=null;
  const gain=Math.round(clamp(x-10,0,100)-G.yard);if(G.pro)PRO.done(kind,gain);else PLAYS.end(kind,gain);
  {const H=G.runHL,c=G.carrier;if(H&&c&&c.side==='O'&&G.poss==='U'&&!G.demo&&!G.twoPt){const td=kind==='td',worth=H.btk>=3||H.abil.length||gain>=30||(H.heatMax>=3&&gain>=12);
    if(worth){const bits=[];if(H.btk)bits.push(H.btk+' broken tackle'+(H.btk>1?'s':''));bits.push(...H.abil);bits.push(gain+' yds'+(td?', TD':''));(G.highlights=G.highlights||[]).push({n:H.p?H.p.name:'',bits,score:H.btk*3+H.abil.length*5+gain/5+(td?4:0)});reelCapture(H.p&&H.p.name,bits.join(' · ').toUpperCase(),H.btk*3+H.abil.length*5+gain/5+(td?4:0));
      if(G.box)G.box.hl=(G.box.hl||0)+1;0}}G.runHL=null}
  if(G.play&&!G.demo&&G.play.name){(G.recent=G.recent||[]).push({n:G.play.name,k:G.play.kind==='run'||G.play.kind==='scramble'?'run':'pass',g:gain,res:kind});if(G.recent.length>8)G.recent.shift()}
  if(kind==='td'){
    G.cheer=3;G.deadT=G.twoPt?1.8:3.6;startCeleb(G.carrier)
    flash();confetti(150,[G.userT.c1,G.userT.c2,'#fff','#ffd23f']);
  }
  if(G.demo)toast(label||'');else if(kind==='dpi')toast('Pass interference');hint('');
  if(!G.demo)try{boothPlay(kind,gain,label)}catch(e){}
}
function startCeleb(){const c=arguments[0];G.celeb={type:'team',t:0,c,mates:G.ents.filter(e=>e.side==='O'&&e!==c&&e.down<=0).sort((a,b)=>dist(a,c)-dist(b,c)).slice(0,5)}}
function titanClear(){}
function updateCeleb(){const C=G.celeb,c=C.c,dt=arguments[0];C.t+=dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.vx*=.955;c.vy*=.955;for(const m of C.mates||[]){const a=Math.atan2(m.y-c.y,m.x-c.x),d=Math.hypot(m.x-c.x,m.y-c.y);if(d>2.5){m.vx=-Math.cos(a)*Math.min(5.5,d*1.4);m.vy=-Math.sin(a)*Math.min(5.5,d*1.4)}else{m.vx*=.8;m.vy*=.8}for(const o of C.mates){if(o===m)continue;const q=Math.hypot(m.x-o.x,m.y-o.y)||.01;if(q<1){m.x+=(m.x-o.x)/q*(1-q)*.12;m.y+=(m.y-o.y)/q*(1-q)*.12}}m.x+=m.vx*dt;m.y+=m.vy*dt}}
function credit(endYard,td){
  const g=Math.round(endYard-G.yard),pl=G.play;
  if(pl.rec){stat(G.qb.p,'py',g);stat(pl.rec.p,'cy',g);if(td){stat(G.qb.p,'ptd');stat(pl.rec.p,'ctd')}}
  else if(pl.rusher){const p=pl.rusher==='QB'?G.userT.roster.QB:G.userT.roster.RB;stat(p,'ry',g);if(td)stat(p,'rtd')}
}
function pracNext(){if(!G||!G.prac)return;G.c.clock=G.c.qLen;G.c.q=1;G.pending=0;G.down=1;G.poss='U';G.yard=ri(28,55);G.fd=G.yard+10;G.timeouts=3;G.dcall=pick(['c3','c2','man','c3']);G.dblitz=false;
  G.phase='pre';G.ball=null;G.carrier=null;G.result=null;G.engs=[];G.mv=null;G.tk=null;G.celeb=null;G.play=null;G.cool={};G.hlCD=0;setupFormation();alignShell();choosePlay('pass',pick(PASS.filter(p=>!p.rpo&&!/screen/i.test(p.n))));updateBoard();clearTimeout(pracNext.h);const g=G;pracNext.h=setTimeout(()=>{if(G===g&&G.phase==='set')snap()},1300)}
function practice(){const T=makeLeague(),L=T.teams||T;let u=L.findIndex(t=>t.abbr==='SEA');try{const s=load();if(s&&s.teams&&s.teams[s.user]){const a=s.teams[s.user].abbr,i=L.findIndex(t=>t.abbr===a);if(i>=0)u=i}}catch(e){}
  const o=(u+1+ri(0,L.length-2))%L.length;startMatch({userT:L[u],oppT:L[o],userHome:true,qlen:5,custom:()=>[],save:()=>{},onEnd:null,noObj:1,label:'Practice'});G.prac=1;hideOv();document.body.classList.add('prac')}
function pracEnd(){clearTimeout(pracNext.h);if(G)G.prac=0;document.body.classList.remove('prac');G=null;try{SND.crowdOff()}catch(e){}renderTitle()}
function afterPlay(){
  if(G.prac)return pracNext();if(G.drill)return PRO.drillNext();
  const r=G.result;
  for(const e of G.ents){e.tkPose=null;e.rot=0;e.z=0}
  if(!G.twoPt)boxPlay(r);
  if(G.twoPt){G.twoPt=false;const ok=r.kind==='td';if(ok)G.su+=2;try{voEv('two',{ok})}catch(e){}updateBoard();return overlay(`<h3>Two-point try ${ok?'is good':'fails'}</h3>`,[['Kick off',()=>endPossession('U',{ev:G.evAfter,next:kickStart()})]])}
  const ev=tick(G.c,Math.max(3,Math.round(G.t)));
  const stopped=['inc','oob','td','int','safety','fumlost','dpi'].includes(r.kind)||ev.includes('tmw');
  if(ev.includes('tmw')){setTimeout(()=>toast('TWO-MINUTE WARNING'),300);setTimeout(()=>booth('tmw',{},2),3400)}if(ev.includes('q'))setTimeout(()=>{toast('END OF QUARTER');try{SND.buzzer()}catch(_){}},300);
  const ee=evEnd(ev);G.evAfter=ee;
  G.pending=stopped||ee?0:runoff(G.c,G.su-G.so);
  if(!ee)setTimeout(()=>{if(!G)return;if(G.pending)clockBanner(`CLOCK RUNNING \u00B7 ${G.pending}s BEFORE NEXT SNAP`,true);else clockBanner('CLOCK STOPPED \u00B7 '+(ev.includes('tmw')?'TWO-MINUTE WARNING':STOPWHY[r.kind]||'STOPPED'),false)},700);
  if(r.kind==='td'){const was=G.su<=G.so;credit(100,true);G.su+=6;G.down=0;updateBoard();return patChoice()}
  if(r.kind==='int'){updateBoard();const nx=r.x>=110?20:clamp(Math.round(110-r.x)+Math.max(0,Math.round(gauss(8,8))),2,98);return overlay(`<h3>Intercepted</h3><p>${esc(G.oppT.name)} take over at their ${nx}.</p>`,[['Continue',()=>endPossession('U',{ev:ee,next:nx})]])}
  if(r.kind==='fumlost'){updateBoard();const nx=clamp(Math.round(110-r.x),1,99);return overlay(`<h3>Fumble lost</h3><p>${esc(G.oppT.name)} take over at their ${nx}.</p>`,[['Continue',()=>endPossession('U',{ev:ee,next:nx})]])}
  if(r.kind==='safety'){G.so+=2;updateBoard();return overlay(`<h3>Safety</h3><p>Two points for ${esc(G.oppT.name)}. You free kick to them.</p>`,[['Continue',()=>endPossession('U',{ev:ee,next:ri(30,40)})]])}
  let flag='';
  if(r.kind==='dpi'){G.yard=clamp(Math.round(r.x-10),1,99);G.down=1;G.fd=Math.min(G.yard+10,100);flag='Pass interference, automatic first down.'}
  else{
    let ey=G.yard;if(r.kind!=='inc')ey=clamp(Math.round(r.x-10),1,99);
    const gain=ey-G.yard;
    if((G.play.kind==='run'||G.play.kind==='scramble')&&r.kind==='tackle'&&gain>=4&&Math.random()<.04){flag='Holding on '+nm(G.userT.roster[pick(OL)])+', 10 yards. Replay the down.';G.yard=Math.max(1,G.yard-10);G.pending=0;setTimeout(()=>toast('FLAG: HOLDING'),200)}
    else{if(r.kind!=='inc'&&r.kind!=='sack')credit(ey,false);G.yard=ey;
      if(G.yard>=G.fd){G.down=1;G.fd=Math.min(G.yard+10,100);0}
      else{G.down++;if(G.down>4){updateBoard();return overlay(`<h3>Turnover on downs</h3>`,[['Continue',()=>endPossession('U',{ev:ee,next:100-G.yard})]])}}}
  }
  updateBoard();
  if(ee==='half')booth('half',{},2);
  if(ee)return overlay(`<h3>${ee==='half'?'End of the half':'Time expires'}</h3><p class="big">${G.userT.abbr} ${G.su} - ${G.so} ${G.oppT.abbr}</p>`,[['Continue',()=>endPossession('U',{ev:ee,next:kickStart()})]]);
  preSnap();if(flag)hint(flag);
}
function patChoice(){
  if(G.pro)return PRO.pat();
  const K_=G.userT.roster.K,p=clamp(.9+(K_.ovr-75)*.003,.85,.99);
  overlay(`<p class="kicker">${esc(G.userT.name)}</p><h2>Touchdown</h2><p>Kick the extra point or go for two?</p>`,[[`Kick PAT, ${Math.round(p*100)}%`,()=>{const ok=Math.random()<p;stat(K_,'xpa');if(ok){stat(K_,'xpm');G.su++}updateBoard();SND.kick();setTimeout(()=>{try{voEv('xp',{ok})}catch(e){}},350);overlay(`<h3>Extra point ${ok?'is good':'is no good'}</h3>`,[['Kick off',()=>endPossession('U',{ev:G.evAfter,next:kickStart()})]])}],['Go for 2',()=>{G.twoPt=true;G.yard=98;G.down=1;G.fd=100;preSnap()},'alt']]);
}
function specialTeams(secs){const ev=tick(G.c,secs+G.pending);G.pending=0;updateBoard();return evEnd(ev)}
function doFG(d){const K_=G.userT.roster.K,ok=Math.random()<fgProb(d,K_);SND.kick();setTimeout(()=>ok?SND.cheer(1.2):SND.groan(.8),900);booth(ok?'fg_good':'fg_miss',{},2);stat(K_,'fga');if(ok){stat(K_,'fgm');G.su+=3}const ee=specialTeams(5);const nx=ok?kickStart():Math.max(20,100-(G.yard-7));G.phase='idle';G.ents=[];updateBoard();if(ok){flash();confetti(40,[G.userT.c1,G.userT.c2])}overlay(`<h3>${d}-yard field goal ${ok?'is good':'is no good'}</h3>${ok?'':`<p>${esc(G.oppT.name)} take over at their ${nx}.</p>`}`,[['Continue',()=>endPossession('U',{ev:ee,next:nx})]])}
function doPunt(){booth('punt',{},1);SND.kick();const Pp=G.userT.roster.P,d=Math.round(gauss(46+(Pp.ovr-75)*.15,6)),land=G.yard+d,ret=Math.random()<.35?0:Math.max(0,Math.round(gauss(9,6)));const nx=land>=100?20:clamp(100-land+ret,1,99);const ee=specialTeams(ri(6,9));G.phase='idle';G.ents=[];overlay(`<h3>Punt, ${land>=100?'touchback':d+' yards'}</h3><p>${esc(G.oppT.name)} start at their ${nx}.</p>`,[['Continue',()=>endPossession('U',{ev:ee,next:nx})]])}
function doKneel(){const ev=tick(G.c,G.pending+2);G.pending=0;G.yard=Math.max(1,G.yard-1);G.down++;const ee=evEnd(ev);G.pending=40;updateBoard();toast('KNEEL');
  if(ee)return overlay(`<h3>Time expires</h3>`,[['Continue',()=>endPossession('U',{ev:ee,next:kickStart()})]]);
  if(G.down>4)return overlay('<h3>Turnover on downs</h3>',[['Continue',()=>endPossession('U',{ev:null,next:100-G.yard})]]);
  setTimeout(preSnap,500)}
function endGame(){
  if(G&&!G.demo)try{booth(G.su>G.so?'final_win':G.su<G.so?'final_loss':'final_tie',{},3)}catch(e){}
  if(G.logT){clearInterval(G.logT);G.logT=null}
  G.phase='over';G.ents=[];G.down=0;G.poss=null;hint('');updateBoard();
  if(G.pro){const f=G.onEnd,r={su:G.su,so:G.so,tape:G.tape,plays:G.reads};PRO.clear();G=null;hideOv();return f(r)}
  const hs=G.userHome?G.su:G.so,as=G.userHome?G.so:G.su,res=G.su>G.so?'Win':G.su<G.so?'Loss':'Tie',q=G.userT.roster.QB,rb=G.userT.roster.RB;
  if(G.su>G.so){confetti(120,[G.userT.c1,G.userT.c2,'#fff'])}
  if(season&&season.car&&!G.onEnd&&G.m){const m=G.m;G=null;hideOv();CAR.after({hs,as},m);show('hub');renderHub();if(res==='Win')confetti(120,[season.teams[season.user].c1,season.teams[season.user].c2,'#fff']);return}
  if(G.box)objTick(null,true);const objN=G.objs?G.objs.filter(o=>o.done).length:0,objCoins=G.objs?G.objs.filter(o=>o.done).reduce((a,o)=>a+o.c,0):0;
  overlay(`<p class="kicker">Final${G.ot?', overtime':''}</p><h2>${res}</h2><p class="big">${G.userT.abbr} ${G.su} - ${G.so} ${G.oppT.abbr}</p>${G.box?boxHTML():''}<p class="muted" style="display:none">Season to date: ${esc(nm(q))} ${gs(q,'pc')}/${gs(q,'pa')}, ${gs(q,'py')} yds, ${gs(q,'ptd')} TD. ${esc(nm(rb))} ${gs(rb,'ry')} rush yds.</p>`,
    [[G.onEnd?'Continue':'Back to season',()=>{const m=G.m,f=G.onEnd,r={su:G.su,so:G.so,objN,objCoins};G=null;hideOv();if(f)return f(r);if(season.car){CAR.after({hs,as},m);show('hub');return renderHub()}if(m.playoff)playRound({hs,as});else finishWeek({hs,as});renderHub();show('hub')}]],'center gstats');
}
function simRest(){
  if(!G)return;
  const st={s:[G.su,G.so],q:G.c.q,clock:Math.max(1,G.c.clock-G.pending),qLen:G.c.qLen,poss:0,yard:G.yard,open:G.openRecv==='U'?0:1,ot:G.ot?[G.ot.U,G.ot.O]:null};
  const r=simFrom([G.userT,G.oppT],st,G.playoff);G.su=r.hs;G.so=r.as;hideOv();endGame();
}
function recordFrame(){}
function updateCine(){}
const cl01=f=>clamp(f,0,1);
const seg=(t,a,b)=>cl01((t-a)/(b-a));
function abCine(){return false}
function xfTry(){return false}
function startCU(){}
function realStartCU(){}
function updCU(){}
function newBox(){return{u:{plays:0,py:0,ry:0,pc:0,pa:0,sk:0,to:0,td:0,big:0,t3a:0,t3c:0,long:0,rcv:{}},o:{yds:0,plays:0,td:0,to:0,drives:0},hl:0,zoned:0}}
function pickObjs(){return []}
function objTick(){}
const objHTML=()=>'';
function xfPlay(){}
function boxPlay(r){if(!G.box||!G.play)return;const B=G.box.u,pl=G.play;B.plays++;
  const ey=r.kind==='td'?100:['inc','int'].includes(r.kind)?G.yard:clamp(Math.round(r.x-10),1,99),gain=ey-G.yard;
  const pass=pl.kind==='pass'||(pl.kind!=='run'&&!pl.rusher&&['inc','int'].includes(r.kind))||!!pl.rec,run=!!pl.rusher&&!pl.rec;
  if(r.kind==='sack')B.sk++;
  if(pl.rec){B.pc++;B.pa++;B.py+=gain;B.rcv[pl.rec.p.name]=1}else if(['inc','int'].includes(r.kind)&&!pl.rusher)B.pa++;
  if(run&&r.kind!=='sack')B.ry+=gain;
  if(['int','fumlost'].includes(r.kind))B.to++;if(r.kind==='td')B.td++;if(gain>=20)B.big++;B.long=Math.max(B.long,gain);
  if(G.down===3){B.t3a++;if(G.yard+gain>=G.fd||r.kind==='td')B.t3c++}
  const e={gain,td:r.kind==='td',comp:!!pl.rec,run,pa:!!pl.pa,name:pl.name||''};
  if(pl.rec)zoneAdd(pl.rec.p,.34+(gain>=15?.2:0)+(e.td?.5:0));
  if(run&&pl.rusher){const rp=pl.rusher==='QB'?G.userT.roster.QB:G.userT.roster.RB;zoneAdd(rp,(gain>=8?.3:0)+(e.td?.5:0))}
  {const ol=(run&&gain>=4)?.25:(!run&&r.kind!=='sack'&&pl.rec)?.2:0;if(ol)for(const k of['LT','LG','C','RG','RT','TE'])zoneAdd(G.userT.roster[k],ol)}
  try{xfPlay(r,pl,gain,run)}catch(err){console.error(err)}
  objTick(e)}
function sitCoachBase(){const d=G.fd-G.yard,dn=G.down,diff=G.su-G.so,q=G.c.q,cl=G.c.clock,late=(q>=4&&cl<=180)||(q===2&&cl<=90),rz=G.yard>=80,gl=G.yard>=93;let tip,picks;
  if(G.twoPt){tip='Two-point try: quick throws or a QB sneak.';picks=['Slant flat','Stick','QB sneak','PA crossers','Snag','Slot fade','Quick outs']}
  else if(late&&diff<0){tip=`Down ${-diff} with ${fmtClock(cl)} left. Throw outside and get out of bounds to stop the clock.`;picks=['Deep outs','Smash','Flood','Curl flat','Four verts','Quick outs','Sail','Levels','Dagger'].concat(cl<=8&&G.yard<=70?['Hail Mary']:[])}
  else if(late&&diff>0){tip=`Up ${diff}. Run it, stay in bounds and burn the clock.`;picks=['Inside zone','Counter','Toss left','Toss right','Stick','Power','Dive','Stretch left','Stretch right']}
  else if(gl){tip='Goal line: power runs and quick fades.';picks=['QB sneak','Inside zone','Fade corner','Slant flat','PA crossers','Power','Dive','Slot fade','Snag']}
  else if(rz){tip='Red zone: the field shrinks. Fades, slants and play action work best.';picks=['Fade corner','Slant flat','PA post','Smash','Inside zone','Snag','Slot fade','Spacing','Power']}
  else if(dn===4){tip=`4th and ${d}. Take the sure yards to move the chains.`;picks=d<=2?['QB sneak','Inside zone','Stick','Dive','Power','Quick outs','Levels','Y cross','Sail']:['Flood','Curl flat','Deep outs','Mesh']}
  else if(dn===3&&d>=7){tip=`3rd and ${d}: you need a chunk past the sticks.`;picks=['Flood','Deep outs','Post dig','Mesh','PA crossers','Dagger','Levels','Y cross','Sail','Drive']}
  else if(dn===3&&d<=3){tip=`3rd and ${d}: short yardage. Run it or hit a quick throw.`;picks=['Inside zone','QB sneak','Stick','Slant flat','RPO slant','Dive','Power','Quick outs','Spacing']}
  else if(dn===3){tip=`3rd and ${d}: throw past the sticks.`;picks=['Curl flat','Smash','Mesh','RPO glance','Stick','Snag','Spacing','Levels','Shallow cross','Texas']}
  else if(dn===2&&d>=8){tip=`2nd and ${d}: get half of it back, don't force it.`;picks=['HB screen','Curl flat','RPO slant','Counter','Bubble screen','WR screen','RPO bubble','Draw','Shallow cross']}
  else if(dn===2&&d<=3){tip=`2nd and ${d}: free shot downfield.`;picks=['PA shot','PA post','Four verts','Double post','Mills','Dagger','PA deep cross','Post wheel','PA boot']}
  else{tip='Early down: take what they give. A good run or quick throw sets up an easy 2nd down.';picks=['Inside zone','RPO slant','Stick','Curl flat','HB screen','Dive','Power','Spacing','Quick outs','RPO bubble']}
  return{tip,picks}}
const CTIPS={
  early:['Early down: take what they give. A good run or quick throw sets up an easy 2nd down.','1st down is free. Stay ahead of the chains with something safe.','Set the tone early: lean on the run or a quick timing throw.','Mix it up on 1st down so they can\'t sit on anything.'],
  shot:['Short to go means a free shot. Take the top off.','You can afford a miss here. Go deep.','They\'re expecting a run. Play action could be wide open.']};
const CPOOL={early:['Inside zone','Counter','Toss left','Toss right','RPO slant','RPO glance','Stick','Curl flat','Slant flat','HB screen','Bubble screen','Mesh','PA crossers','Dive','Power','Draw','Stretch left','Stretch right','Spacing','Snag','Quick outs','Shallow cross','Levels','Drive','WR screen','RPO bubble','PA boot'],
  shot:['PA shot','PA post','Four verts','Double post','Post dig','Fade corner','Dagger','Mills','Post wheel','PA deep cross','Sail']};
const DNAME={c2:'two deep',c3:'three deep',c4:'quarters',man:'man',blitz:'the blitz',c0:'all-out pressure'};
function sitCoach(){
  if(G.coachC&&G.coachC.k===G.pbN)return G.coachC.v;
  const B=sitCoachBase(),d=G.fd-G.yard,dn=G.down,R=G.recent||[],cool=G.cool||{},last=R.slice(-2).map(x=>x.n);
  let tip=B.tip,pool=[...B.picks];
  const early=/^Early down/.test(B.tip),shot=/free shot/.test(B.tip);
  if(early){tip=pick(CTIPS.early);pool=[...new Set([...pool,...CPOOL.early])]}
  if(shot){tip=pick(CTIPS.shot);pool=[...new Set([...pool,...CPOOL.shot])]}
  // read what has happened this game
  const notes=[],runs=R.filter(x=>x.k==='run').slice(-3),passes=R.filter(x=>x.k!=='run').slice(-3);
  if(runs.length>=2&&runs.slice(-2).every(x=>x.g<3)){notes.push('The run is getting stuffed. Throw to open it back up.');pool=pool.filter(n=>!RUNPLAYS.some(r=>r.n===n)).concat(['Slant flat','Stick','HB screen','Quick outs','WR screen'])}
  else if(runs.length&&runs.at(-1).g>=8){notes.push('That run hit big. Come back to it, or fake it and throw.');pool=pool.concat(['Inside zone','PA post','PA crossers','PA boot','Power'])}
  if(passes.length>=2&&passes.slice(-2).every(x=>x.res==='inc'||x.res==='sack')){notes.push('Two misses in a row. Get an easy completion to reset.');pool=pool.concat(['Bubble screen','HB screen','Stick','Slant flat','Spacing','WR screen','Quick outs'])}
  else if(passes.length&&passes.at(-1).g>=18){notes.push('They just gave up a big one. Expect them to play deeper, so attack underneath.');pool=pool.concat(['Curl flat','Mesh','Stick','Snag','Spacing'])}
  const dh=(G.dHist||[]).slice(-5);if(dh.length>=4){const cnt={};for(const k of dh)cnt[k]=(cnt[k]||0)+1;const [top,n]=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];
    if(n>=3){notes.push(`They've shown ${DNAME[top]} on ${n} of the last ${dh.length} snaps.`);if(top==='blitz'||top==='c0')pool=pool.concat(['HB screen','Bubble screen','Slant flat','WR screen','Quick outs']);else if(top==='c2')pool=pool.concat(['Four verts','Post dig','Dagger','Sail']);else if(top==='c3')pool=pool.concat(['Flood','Curl flat','Levels','Texas']);else if(top==='man')pool=pool.concat(['Mesh','Slant flat','Shallow cross','Drive']);else pool=pool.concat(['Inside zone','Stick','Spacing','Snag'])}}
  {const xf=G.ents&&G.ents.find(e=>e.side==='O'&&e.p&&e.p.sig&&G.zone&&G.zone.get(e.p)&&!G.zone.get(e.p).on&&G.zone.get(e.p).m>=.5);if(xf)notes.push(`${nm(xf.p)} has the hot hand. Feed him.`)}
  if(notes.length&&(G.pbN%2||!early))tip=tip+' '+pick(notes);else if(notes.length)tip=pick(notes);
  // rotate picks: skip cooldowns and the last two calls, then shuffle
  const valid=n=>!(cool[n]>0)&&!last.includes(n)&&(PASS.some(x=>x.n===n)||RUNPLAYS.some(x=>x.n===n));
  let ps=shuffle([...new Set(pool)].filter(valid));if(ps.length<3)ps=ps.concat(shuffle(B.picks.filter(n=>!ps.includes(n)&&!(cool[n]>0))));
  const v={tip,picks:ps.slice(0,dn===4||B.tip.startsWith('Two-point')?3:4)};G.coachC={k:G.pbN,v};return v}
const zoneOn=()=>false;
function zoneAdd(){}
function zoneClear(){}
function boxHTML(){const B=G.box.u,O=G.box.o,pre=G.pre||new Map(),R=G.userT.roster,dl=(p,k)=>gs(p,k)-((pre.get(p)||{})[k]||0);
  const ps=[...new Set(Object.values(R))].filter(Boolean),qb=R.QB,top=k=>ps.slice().sort((a,b)=>dl(b,k)-dl(a,k))[0];
  const ru=top('ry'),rc=top('cy');
  const row=(l,a,b)=>`<tr><td>${a}</td><th>${l}</th><td>${b}</td></tr>`;
  const ob=G.objs?G.objs.map(o=>`<li class="${o.done?'done':''}">${o.done?'✓':'✗'} ${esc(o.t)}${o.done?` <em>+${o.c}</em>`:''}</li>`).join(''):'';
  return`<div class="box"><table class="tbox"><tr><td><b>${esc(G.userT.abbr)}</b></td><th></th><td><b>${esc(G.oppT.abbr)}</b></td></tr>
  ${row('Total yards',B.py+B.ry,O.yds)}${row('Passing',`${B.pc}/${B.pa}, ${B.py}`,'')}${row('Rushing',B.ry,'')}${row('Plays',B.plays,O.plays)}${row('3rd down',`${B.t3c}/${B.t3a}`,'')}${row('Turnovers',B.to,O.to)}${row('Sacks taken',B.sk,'')}${row('Plays of 20+',B.big,'')}${row('Longest play',B.long,'')}</table>
  <div class="lead"><b>Leaders</b>${qb?`<p>${esc(nm(qb))}: ${dl(qb,'pc')}/${dl(qb,'pa')}, ${dl(qb,'py')} yds, ${dl(qb,'ptd')} TD, ${dl(qb,'pint')} INT</p>`:''}${ru&&dl(ru,'ry')?`<p>${esc(nm(ru))}: ${dl(ru,'ra')} car, ${dl(ru,'ry')} yds, ${dl(ru,'rtd')} TD</p>`:''}${rc&&dl(rc,'cy')?`<p>${esc(nm(rc))}: ${dl(rc,'rec')} rec, ${dl(rc,'cy')} yds, ${dl(rc,'ctd')} TD</p>`:''}
  ${ob?`<b>Objectives</b><ul class="oblist">${ob}</ul>`:''}${(G.highlights||[]).length?`<b>Highlights</b><ul class="oblist">${G.highlights.slice().sort((a,b)=>b.score-a.score).slice(0,4).map(h=>`<li>${esc(lastNameOf(h.n))}: ${esc(h.bits.join(', '))}</li>`).join('')}</ul>`:''}</div></div>`}
function playIntro(){const done=arguments[0],g=G;loadShow(true);m3Load().then(()=>{loadShow(false);if(G!==g)return;g.prac?pracNext():M3D.intro(done)}).catch(()=>{loadShow(false);M3D.fail('The stadium could not load. Check your connection, then try again.')})}
function updateIntro(){}
function scorerHide(){}
function pxCeleb(){return false}
function afxPop(){}
const side=(a,dx,h,dz,lx=0,lh=1.1)=>{const p=a.s.position;return{P:[p.x+dx,h+1.1,p.z+dz*1.3],L:[p.x+lx,lh,p.z]}};
const lastNameOf=n=>{const w=String(n||'').trim().split(/\s+/).filter(Boolean);let i=w.length-1;while(i>0&&/^(jr\.?|sr\.?|ii|iii|iv|v)$/i.test(w[i]))i--;return(w[i]||'').toUpperCase()};
const P={x:0,y:0,shift:false};
const canAim=()=>G&&G.phase==='live'&&G.play&&G.play.kind==='pass'&&G.qb.hasBall&&G.qb.down<=0;
for(const ev of['contextmenu','selectstart'])document.addEventListener(ev,e=>{if(TOUCH&&!(e.target.closest&&e.target.closest('input,textarea,select')))e.preventDefault()});
const RK={};
let SPR=false;
const roleFor=code=>{const m=/^(Digit|Numpad)([1-5])$/.exec(code);return m?RCV[+m[2]-1]:null};
const ARROW={KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right'};
const ARROW3={KeyW:'right',KeyS:'left',KeyA:'up',KeyD:'down'};
const arrowOf=c=>(m3On()?ARROW3:ARROW)[c];
addEventListener('keydown',e=>{
  if(!G||$('#game').classList.contains('hidden'))return;
  if(e.target&&e.target.tagName==='INPUT')return;
  const k=e.key,lk=k.toLowerCase();
  if(ARROW[e.code]&&!e.ctrlKey&&!e.metaKey)K[arrowOf(e.code)]=1;
  if(k===' ')e.preventDefault();
  if(G.phase==='dash'){if(!e.repeat)PRO.tap(k==='ArrowRight'||lk==='d'?1:k==='ArrowLeft'||lk==='a'?0:PRO.foot());return}
  
  if(G&&G.cu)return;
  if(G.phase==='intro')return;
  if(G.phase==='cine')return;
  if(G.demo&&k==='Escape'){endDemo();return}
  if(G.phase==='pre'){const i=$('#pbq');if(i){if(!(TOUCH||matchMedia('(pointer:coarse)').matches))i.focus({preventScroll:true});if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter','Tab','Escape'].includes(k))pbKey(e)}return}
  if(k==='Enter'&&ovOpen()){const b=$('#ov .btn.primary')||$('#ov .ov-btns .btn');if(b){e.preventDefault();b.click()}return}
  if(DFX){e.preventDefault();if(k==='Escape')dfxSkip();else if(k===' '||k==='Enter'){if(DFX.ended){const b=$('#dfNext');if(b)b.click()}else if(DFX.rp)DFX.rp.skip=1;else dfxNext()}return}
  if(G.logT&&(k===' '||k==='Escape')){G.logFinish();return}
  switch(G.phase){
    case'set':
      if(G.draw){if(k==='Escape'){G.draw=null;hint(G.play.name)}else if(G.draw.stage==='pick'){const r=roleFor(e.code);if(r){G.draw={stage:'draw',role:r};hint('Drag on the field with your mouse to draw the route. Release to set it.')}}return}
      if(k===' ')snap();else if(G.pro);else if(lk==='p'){setupFormation();openPlaybook()}
      else if(lk==='s'&&G.drawn)saveCustom();else if(lk==='t')callTimeout();else if(lk==='a')audible();
      break;
    case'live':
      if(G.play.kind==='pass'&&G.qb.hasBall){const rr=roleFor(e.code);if(rr&&!e.repeat&&M3D.eyesTo)M3D.eyesTo(G.R[rr]);if(k===' '&&!e.repeat&&M3D.press)M3D.press(true);if(lk==='x')throwAway();if(lk==='g')rpoGive()}
      break;
    case'run':{const mv={j:'juke',k:'spin',l:'hurdle',h:'stiff'}[lk];if(mv)tryMove(mv);else if(k===' '){if(!e.repeat){tryMove('smart');if(G){G.mvHoldT=performance.now();G.burstDone=false}}}break}
  }
});
addEventListener('keyup',e=>{if(e.key===' '&&window.M3D&&M3D.press)M3D.press(false);if(ARROW[e.code]){K[ARROW[e.code]]=0;K[ARROW3[e.code]]=0}if(e.key==='Shift')P.shift=false;if(e.key===' '&&G)G.mvHoldT=0});
addEventListener('blur',()=>{K.up=K.down=K.left=K.right=0});
let keysHTML='';
const M3V='20270101232734';
window.M3D=window.M3D||{};
function m3On(){return true}
function m3Load(){return M3D.p||(M3D.p=new Promise((res,rej)=>{const s=document.createElement('script');s.src='engine.js?v='+M3V;s.onload=()=>M3D.assets.then(res,rej);s.onerror=rej;document.head.appendChild(s)}).catch(e=>{M3D.p=null;throw e}))}
function set3D(){}
// the reminder goes away after a few throws
let pTips=null;function passTips(){if(pTips==null)try{pTips=+localStorage.getItem('gridiron_passn')||0}catch(e){pTips=0}return pTips<3}
function passTipUsed(){passTips();if(pTips<4){pTips++;try{localStorage.setItem('gridiron_passn',pTips)}catch(e){}}}
function keyGuide(){
  const kb=(k,l)=>`<span><kbd>${k}</kbd> ${l}</span>`;
  if(TOUCH){const t=x=>`<span>${x}</span>`;switch(G.phase){case'pre':return '';case'set':return G.draw?t(G.draw.stage==='pick'?'Tap the receiver whose route you want to change.':'Drag on the field to draw the route.'):t('');case'live':return G.play&&G.play.kind==='pass'&&G.qb.hasBall&&passTips()?t('Drag to look. Tap to throw. Hold for a bullet.'):t('');case'air':return t('');case'run':return m3On()?t('Stick steers. Swipe up to hurdle, down to spin, sideways to juke.'):t('Stick steers, push right to burst. Tap a move as a defender closes in.');case'cine':return t('Tap SKIP to skip the replay.');default:return''}}
  if(m3On()){if(G.phase==='set'&&!G.draw)return kb('Drag','look around')+kb('Click or Space','snap')+kb('A','audible')+kb('P','playbook');if(G.phase==='live'&&G.play&&G.play.kind==='pass'&&G.qb.hasBall)return kb('Drag','look')+kb('1-5','look at a receiver')+kb('Click or Space','throw, hold for zip')+kb('W S A D','move, run past the line to scramble')+kb('X','throw away');if(G.phase==='run')return kb('W A S D','steer')+kb('Hold Q','look back')+kb('Space','right move')+kb('J K L H','juke, spin, hurdle, stiff arm')}
  switch(G.phase){
    case'pre':return kb('Type','search')+kb('Tab','category')+kb('Arrows','choose')+kb('Enter','call play');
    case'set':if(G.draw)return G.draw.stage==='pick'?kb('1-5','pick receiver')+kb('Esc','cancel'):'<span>Drag on the field with the mouse</span>'+kb('Esc','cancel');
      return kb('Space','snap')+kb('A','audible')+kb('R','draw a route')+(G.drawn?kb('S','save play'):'')+kb('P','playbook')+(G.pending>0&&G.timeouts>0?kb('T','timeout'):'');
    case'live':return G.play&&G.play.kind==='pass'&&G.qb.hasBall?kb('1-5','tap bullet, hold touch')+kb('Shift+1-5','lob')+kb('WASD','step up or slide')+kb('Space','scramble')+kb('X','throw away')+(G.play.rpo?kb('G','hand off'):''):'<span>Handoff</span>';
    case'air':return kb('Space','catch, press as he is about to catch it');
    case'run':return kb('W S','steer')+kb('A','slow down')+kb('Space','smart move')+kb('J K L H','juke, spin, hurdle, stiff arm')+'<span>Hit it when the ring turns green</span>';
    case'cine':return kb('Space','skip celebration');
    default:return ovOpen()?kb('Enter','continue'):'';
  }
}
const J={x:0,y:0};
let TOUCH=false;
let tcKey='';
function setTouch(on){if(TOUCH===on)return;TOUCH=on;document.body.classList.toggle('touch',on);tcKey='';keysHTML='';const b=$('#tcToggle');if(b)b.textContent=on?'Touch controls: on':'Touch controls: off';try{localStorage.setItem('gridiron_touch',on?'1':'0')}catch(e){}}
(function initTouch(){let pref=null;try{pref=localStorage.getItem('gridiron_touch')}catch(e){}setTouch(true);
  const zone=$('#jzone'),joy=$('#joy'),knob=$('#knob');let jid=null,cx=0,cy=0;const R=56;
  const home=()=>{joy.style.left='';joy.style.top='';joy.style.bottom='';joy.classList.remove('live')};
  const upd=e=>{let dx=(e.clientX-cx)/R,dy=(e.clientY-cy)/R;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}{const a=Math.abs(dx)<.16?0:dx,b=Math.abs(dy)<.16?0:dy;if(m3On()){J.x=-b;J.y=a}else{J.x=a;J.y=b}}knob.style.transform=`translate(${dx*R*.62}px,${dy*R*.62}px)`};
  zone.addEventListener('pointerdown',e=>{e.preventDefault();jid=e.pointerId;try{zone.setPointerCapture(jid)}catch(_){}cx=e.clientX;cy=e.clientY;joy.style.left=(cx-64)+'px';joy.style.top=(cy-64)+'px';joy.style.bottom='auto';joy.classList.add('live');upd(e)});
  zone.addEventListener('pointermove',e=>{if(e.pointerId===jid)upd(e)});
  const end=e=>{if(e.pointerId!==jid)return;jid=null;J.x=J.y=0;knob.style.transform='';home()};zone.addEventListener('pointerup',end);zone.addEventListener('pointercancel',end);
  const tb=$('#tbtns');let gest=null;
  tb.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-act]');if(!b||!G)return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}b.classList.add('down');const a=b.dataset.act;
    if(a.startsWith('mv:')){const mt=a.slice(3);PRESS={pf:G.phase==='run'?perfWin(G.threat):null,rt:G.runT};tryMove(mt);PRESS=null;G.mvHoldT=performance.now();G.mvHoldId=e.pointerId;G.burstDone=false;if(navigator.vibrate)try{navigator.vibrate(10)}catch(_){}return}
    if(a==='lookb'){if(M3D.look)M3D.look(e.pointerId);return}
    if(a==='move'){gest={id:e.pointerId,b,move:true,x:e.clientX,y:e.clientY,done:false,pf:G.phase==='run'?perfWin(G.threat):null,rt:G.runT};return}
    if(navigator.vibrate)try{navigator.vibrate(8)}catch(_){}touchAct(a)});
  tb.addEventListener('pointermove',e=>{if(gest&&gest.move&&gest.id===e.pointerId&&!gest.done){const dx=e.clientX-gest.x,dy=e.clientY-gest.y;if(Math.hypot(dx,dy)>16){gest.done=true;PRESS={pf:gest.pf,rt:gest.rt};if(Math.abs(dx)>Math.abs(dy))tryMove(dx>0?'hurdle':'spin');else tryMove('juke',dy<0?-1:1);PRESS=null;if(navigator.vibrate)try{navigator.vibrate(10)}catch(_){}}return}
    });
  const tend=e=>{if(M3D.look)M3D.look(null,e.pointerId);document.querySelectorAll('#tbtns .down').forEach(x=>x.classList.remove('down'));if(G&&G.mvHoldId===e.pointerId){G.mvHoldT=0;G.mvHoldId=null}if(!gest||gest.id!==e.pointerId)return;const g=gest;gest=null;g.b.classList.remove('hold');
    if(g.move){if(!g.done&&e.type!=='pointercancel'){PRESS={pf:g.pf,rt:g.rt};tryMove('smart');PRESS=null}return}};
  tb.addEventListener('pointerup',tend);tb.addEventListener('pointercancel',tend);
  $('#tmini').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&G)touchAct(b.dataset.act)});
  addEventListener('pointerdown',e=>{if(e.pointerType==='touch')setTouch(true)},{capture:true});
})();
function touchAct(a){
  const mv={juke:'juke',spin:'spin',hurdle:'hurdle',stiff:'stiff'};
  if(mv[a])return tryMove(a);
  if(a.startsWith('mv:')){const [,t,d]=a.split(':');return tryMove(t,d?+d:undefined)}
  switch(a){case'snap':return snap();case'route':G.draw={stage:'pick'};return hint('Tap the receiver whose route you want to change.');case'cancel':G.draw=null;return hint('');
    case'pb':setupFormation();alignShell();return openPlaybook();case'aud':return audible();case'to':return callTimeout();case'tempo':return tempoCycle();case'spike':return doSpike();case'save':return saveCustom();case'scr':return scramble();case'away':return throwAway();case'give':return rpoGive();
    case'skip':if(G.logT)return G.logFinish();return;case'back':return endDemo();case'booth':return boothCycle();case'm3d':return set3D(!m3On());case'fs':{const el=document.documentElement;if(document.fullscreenElement)document.exitFullscreen&&document.exitFullscreen();else el.requestFullscreen&&el.requestFullscreen().then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(_){}}).catch(()=>{});return}}
}
const SLOT=(a,r,s)=>{const t=a*Math.PI/180;return{x:Math.round(-46+Math.cos(t)*r),y:Math.round(-46-Math.sin(t)*r),s}};
const PRI={x:-46,y:-46,s:84};
function syncTouch(){
  const tc=$('#tc');if(!TOUCH||!G||$('#game').classList.contains('hidden')){if(!tc.classList.contains('hidden'))tc.classList.add('hidden');return}
  {const bug=$('#bug');if(bug)bug.style.visibility=(G.phase==='over'||G.phase==='intro')?'hidden':''}
  const ph=G.phase,c=G.carrier,passing=ph==='live'&&G.play&&G.play.kind==='pass'&&G.qb.hasBall,stick=ph==='run'&&!auto(c);
  let btns=[],mini=[];const arc=[186,154,122,90],arc5=[196,166,136,106,76];
  if(G.pro&&(ph==='set'||ph==='run'&&auto(c)))btns=ph==='set'?[{a:'snap',l:'SNAP',i:'\u25B6',pri:1}]:[];else if(ph==='set'){if(G.draw)btns=[{a:'cancel',l:'Cancel',i:'\u2715',pri:1}];else{const sec=[{a:'pb',l:'Plays',i:'\u2630'},{a:'aud',l:'Audible',i:'\u21C4'}];if(G.drawn)sec.push({a:'save',l:'Save',i:'\u2193'});
      btns=[{a:'snap',l:'SNAP',i:'\u25B6',pri:1},...sec.map((b,j)=>({...b,...SLOT(arc[j],118,60)}))];}}
  else if(passing){if(G.play.rpo&&G.t<G.play.rpoT)btns=[{a:'give',l:'GIVE',i:'\u21E2',pri:1,s:74}]}
  else if(ph==='run'&&c&&!G.demo)btns=G.runT>.35?[{a:'lookb',l:'LOOK BACK',i:'\u21A9',pri:1,s:60,px:-34,py:-206}]:[];// 3D: swipe for moves, hold to look over your shoulder
  else if(ph==='run'&&c){
    if(!G.traffic){const CX=-72,CY=-92,SP=40,SZ=52;btns=[
      {a:'mv:hurdle',l:'Hurdle',i:mvSVG('hurdle'),mvb:1,x:CX,y:CY-SP,s:SZ},
      {a:'mv:spin',l:'Spin',i:mvSVG('spin'),mvb:1,x:CX-SP,y:CY,s:SZ},
      {a:'mv:stiff',l:'Stiff',i:mvSVG('stiff'),mvb:1,x:CX+SP,y:CY,s:SZ},
      {a:'mv:juke',l:'Juke',i:mvSVG('juke'),mvb:1,x:CX,y:CY+SP,s:SZ}]}}
  if(G.cu||ph==='cine'||ph==='intro')btns=[];
  else if(G.logT)btns=[{a:'skip',l:'SKIP',i:'\u23ED',pri:1,pc:'#2a3a66',s:70}];
  if(G.demo&&ph!=='cine')mini.push(['back','Back']);
  
  if(document.documentElement.requestFullscreen&&!STANDALONE)mini.push(['fs','\u26F6']);
  const key=ph+'|'+stick+'|'+JSON.stringify(btns)+JSON.stringify(mini);
  if(key!==tcKey){tcKey=key;tc.style.setProperty('--tc',G.userT.c1);
    $('#tbtns').innerHTML=btns.map(b=>{const P=b.pri?{x:b.px??PRI.x,y:b.py??PRI.y,s:b.s||PRI.s}:b;const st=`--x:${P.x}px;--y:${P.y}px;--s:${P.s}px;${b.pc?'--pc:'+b.pc+';':''}${b.rcv!=null?'--rc:'+KEYCOL[b.rcv]+';':''}`;
      return `<button class="tb${b.pri?' pri':''}${b.pet?' pet':''}${b.mvb?' mvb':''}${b.one?' one':''}${b.rcv!=null?' rcv':''}${b.lock?' locked':''}${b.dis?' done':''}" data-act="${b.a}" style="${st}" aria-label="${b.l}">${b.rcv!=null?'<span class="tt"></span>':''}<i>${b.i}</i><b>${b.l}</b></button>`}).join('');
    $('#tmini').innerHTML=mini.map(([a,l,c])=>`<button class="tm2 ${c||''}" data-act="${a}">${l}</button>`).join('')}
  tc.style.visibility=G.cuPend||(G.hl&&!G.cu)?'hidden':'';{const jy=$('#joy');if(jy)jy.style.visibility=G.cu||G.cuPend?'hidden':''}  tc.classList.toggle('stick',stick||(!!passing&&m3On()));tc.classList.toggle('pocket',!!passing&&!G.demo);if(!passing&&tc._pk){tc._pk=0;J.x=J.y=0}if(passing)tc._pk=1;if(tc.classList.contains('hidden'))tc.classList.remove('hidden');
  if(ph==='run'&&!G.demo&&c){const W=G.tokD,tell=!!(W&&(W.wind>0||W.dive>0)),perf=tell&&perfWin(G.threat),m=smartPick(c),h3=(G.heat||0)>=3;
    document.querySelectorAll('#tbtns .tb.mvb').forEach(b=>{const bm=b.dataset.act.slice(3),isRec=tell&&bm===m;
      b.classList.remove('rec','now','fire')})}
}
// leaving the app mid-play holds the play until you tap
let HELD=false,VIEWP=false; // VIEWP: the view panel is open, so the play waits while you look
const holdOff=()=>{HELD=false;$('#held').classList.add('hidden');audWake()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G&&['live','air','run'].includes(G.phase)){HELD=true;$('#held').classList.remove('hidden')}J.x=J.y=0;try{AC&&AC.suspend()}catch(e){}}else if(!HELD&&AC)audWake()});
$('#held').addEventListener('click',holdOff);
// time eases for a moment as the ball gets to a man, so you can see the hands that decide it
function easeTime(dt){if(!G)return 1;let w=window.M3D&&M3D.easing&&M3D.easing()||1;
  // a man winding up to hit you: a breath to see it coming
  if(w===1&&G.phase==='run'&&!G.demo&&G.tokD&&G.tokD.wind>0)w=.74;
  if(w===1&&!G.demo&&G.phase==='live'&&G.qb&&G.qb.hasBall&&G.play&&G.play.kind!=='run'&&G.ents.some(d=>d.side==='D'&&d.rush&&!d.eng&&d.down<=0&&dist(d,G.qb)<3.6))w=1-.45*Math.min(1,rf(Rt(G.qb.p,'poc')));
  G.bt=(G.bt??1)+(w-(G.bt??1))*(1-Math.exp(-dt*(w<1?14:6)));return G.bt}
function loop(ts){
  let dt=Math.max(0,Math.min(.05,(ts-last)/1000));last=ts;dt*=easeTime(dt);
  if(G&&!HELD&&!$('#game').classList.contains('hidden')&&!(typeof phonePaused==='function'&&phonePaused()))try{if(!VIEWP)step(dt);if(G&&M3D.render)M3D.render(dt);if(G){const h=keyGuide();if(h!==keysHTML){keysHTML=h;$('#keys').innerHTML=h}syncTouch()}}catch(err){console.error(err)}
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
let TIP=null;
function tipScan(){return false}
let SOLOS=[];
function buildSolos(){SOLOS=Array.from({length:24},(_,i)=>{const tier=['Rookie','Pro','All-Pro','Legend'][Math.floor(i/6)];const pk=i===23?'legend':i%3===2?['bronze','silver','gold','elite'][Math.floor(i/6)]:null;return{i,tier,ovr:Math.round(60+i*1.6),tb:TEAM_BASE[(i*7+3)%TEAM_BASE.length],coins:200+i*60,pack:pk}})}
const hashS=str=>{let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
let CAT=null;
const portCache=new Map();
function utModal(html,btns=[]){try{SND.open()}catch(_){}const m=$('#utm');m.classList.remove('hidden');m.innerHTML=`<div class="panel">${html}<div class="ov-btns"></div></div>`;const box=m.querySelector('.ov-btns');for(const [l,fn,cls] of btns){const b=document.createElement('button');b.className='btn '+(cls||'primary');b.textContent=l;b.onclick=fn;box.appendChild(b)}m.onclick=e=>{if(e.target===m)closeModal()}}
const closeModal=()=>$('#utm').classList.add('hidden');
const r1=v=>Math.round(v*10)/10;
function reelCapture(){}
function toastUT(t){try{if(/not enough|already|has ended|can't|cannot|needs? /i.test(t))SND.err();else if(/coins/i.test(t)&&/\+/.test(t)){const n=+(String(t).match(/\+\s*([\d,]+)/)||[0,'0'])[1].replace(/,/g,'');n>=500?SND.coins():SND.coin()}}catch(_){}const el=$('#uttoast');el.textContent=t;el.className='uttoast show';clearTimeout(toastUT.h);toastUT.h=setTimeout(()=>el.className='uttoast',1600)}
const AKEY='gridiron_audio_v1';
let AUD=(()=>{try{return Object.assign({voice:1,sfx:.8,crowd:.6},JSON.parse(localStorage.getItem(AKEY))||{})}catch(e){return{voice:1,sfx:.8,crowd:.6}}})();
const audSave=()=>{try{localStorage.setItem(AKEY,JSON.stringify(AUD))}catch(e){}};
let AC=null;
let BUS=null;
function ac(){if(AC)return AC;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();
  const m=AC.createGain();m.gain.value=.9;const comp=AC.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=3;m.connect(comp);comp.connect(AC.destination);
  const mk=(v,to)=>{const g=AC.createGain();g.gain.value=v;g.connect(to||m);return g};
  BUS={m,sfx:mk(AUD.sfx),crowd:mk(AUD.crowd),voice:mk(AUD.voice)};BUS.duck=mk(1,BUS.crowd);
  
  if(G&&!G.demo&&!$('#game').classList.contains('hidden'))SND.crowdOn()}catch(e){AC=null}return AC}
const CRB={buf:new Map(),loading:false};
async function crowdLoad(){if(CRB.loading)return;CRB.loading=true;try{const [j,bin]=await Promise.all([fetch('vo/crowd.json?v=20261229b').then(r=>r.json()),fetch('vo/crowd.mp3?v=20261229b').then(r=>r.arrayBuffer())]);const c=ac();if(!c)return;
  for(const k in j){const [o,l,a,p]=j[k];try{const b=await c.decodeAudioData(bin.slice(o,o+l));if(p){b.ls=a;b.le=a+p}CRB.buf.set(k,b)}catch(e){}}SND.crowdSmp()}catch(e){}}
const SFXB={buf:new Map(),loading:false,ready:false};
async function sfxLoad(){if(SFXB.loading)return;SFXB.loading=true;try{const [j,bin]=await Promise.all([fetch('vo/real.json?v=20261229b').then(r=>r.json()),fetch('vo/real.bin?v=20261229b').then(r=>r.arrayBuffer())]);const c=ac();if(!c)return;
  for(const k in j){const [o,l,a,p]=j[k];try{const b=await c.decodeAudioData(bin.slice(o,o+l));if(p){b.ls=a;b.le=a+p}const base=k.replace(/_\d+$/,'');if(!SFXB.buf.has(base))SFXB.buf.set(base,[]);SFXB.buf.get(base).push(b)}catch(e){}}SFXB.ready=true}catch(e){}}
function sP(k,v=1,o={}){const c=AC,L=SFXB.buf.get(k);if(!c||!BUS||!L||!L.length||AUD.sfx<=0)return false;const s=c.createBufferSource(),g=c.createGain();s.buffer=L[Math.floor(Math.random()*L.length)];const j=o.jit??.035;s.playbackRate.value=(o.rate||1)*(1-j+Math.random()*j*2);g.gain.value=v;s.connect(g);g.connect(o.bus||BUS.sfx);const t=c.currentTime+(o.at||0);s.start(t);if(o.max){g.gain.setValueAtTime(v,t+Math.max(0,o.max-.15));g.gain.linearRampToValueAtTime(0,t+o.max);s.stop(t+o.max+.02)}return s}
const audWake=()=>{const c=ac();if(c&&c.state!=='running')c.resume().catch(()=>{});if(c&&!VO.bank&&!VO.loading)voLoad();if(c&&!CRB.loading)crowdLoad();if(c&&!SFXB.loading)sfxLoad()};
addEventListener('pointerdown',audWake,{capture:true,passive:true});
addEventListener('keydown',audWake,{capture:true});
function audApply(){if(!BUS)return;const t=AC.currentTime;BUS.sfx.gain.setTargetAtTime(AUD.sfx,t,.05);BUS.crowd.gain.setTargetAtTime(AUD.crowd,t,.05);BUS.voice.gain.setTargetAtTime(AUD.voice,t,.05)}
function sTone(){}
function sNoise(){return null}
const SND={
  click(){if(sP('ui_click',.8))return;sTone(1400,.05,{type:'triangle',vol:.05});sTone(2100,.03,{type:'triangle',vol:.03,at:.012})},
  coin(){if(sP('ui_coin'))return;sTone(1320,.12,{type:'triangle',vol:.07});sTone(1980,.28,{type:'triangle',vol:.07,at:.07})},
  flip(){if(sP('pk_flip'))return;sNoise(.09,{f:3200,q:.7,vol:.18,to:1800})},
  rip(){if(sP('pk_rip'))return;sNoise(.55,{type:'highpass',f:900,to:4000,vol:.35,a:.02,hold:.2});sTone(90,.3,{vol:.25})},
  whoosh(v=1){if(sP('gm_throw',.85*v))return;sNoise(.32,{f:500,to:2600,q:.9,vol:.22*v,a:.06})},
  thud(v=1){sP('gm_ground',v)},
  pads(v=1){sP('gm_pads',v)},
  snap(){if(sP('gm_snap'))return;SND.pads(.9);sTone(220,.06,{type:'triangle',vol:.15,at:.02});setTimeout(()=>SND.pads(.6),70);setTimeout(()=>SND.pads(.5),130)},
  catchSmack(){if(sP('gm_catch'))return;sNoise(.07,{type:'highpass',f:1800,vol:.45});sTone(320,.08,{to:160,vol:.2})},
  ground(){if(sP('gm_ground'))return;sNoise(.18,{type:'lowpass',f:500,vol:.3});sTone(90,.15,{vol:.18})},
  crunch(big){if(sP(big?'gm_bighit':'gm_tackle',big?1:.85))return;const v=big?1.25:.8;SND.pads(v);sNoise(big?.45:.25,{type:'lowpass',f:big?900:700,to:200,vol:.45*v,a:.003});sTone(70,big?.4:.25,{to:35,vol:.55*v})},
  squeak(){if(sP('gm_cut',.9))return;sTone(1700,.09,{to:2700,type:'sine',vol:.08});sNoise(.2,{f:800,to:2400,vol:.12,a:.03})},
  whistle(two){sP(two?'gm_whistle2':'gm_whistle',.7)},
  horn(){if(sP('gm_horn'))return;for(const [f,d] of [[147,1.4],[185,1.4],[220,1.4],[294,1.3]])sTone(f,d,{type:'triangle',vol:.06,a:.04})},
  kick(){if(sP('gm_kick'))return;sTone(160,.18,{to:60,vol:.55});sNoise(.1,{type:'lowpass',f:900,vol:.3});setTimeout(()=>SND.whoosh(.7),60)},
  boom(){if(sP('gm_boom'))return;sTone(60,1.1,{to:28,vol:.5});sNoise(1.2,{type:'lowpass',f:300,to:60,vol:.45,a:.01})},
  tier(ti){if(ti>=3)SND.cOne(ti>=4?'roar2':'pop',ti>=4?.9:.7)},
  riser(){},
  fanfare(){},
  step(){if(sP('gm_step',.6,{jit:.06}))return;sNoise(.04,{type:'lowpass',f:400,vol:.03})},
  tab(){if(!sP('ui_tab'))SND.click()},back(){if(!sP('ui_back'))SND.click()},open(){sP('ui_open',.8)},err(){if(!sP('ui_error'))sTone(160,.18,{type:'triangle',vol:.08})},
  coins(){if(!sP('ui_coins'))SND.coin()},start(){if(!sP('ui_start'))SND.coin()},win(){if(!sP('ui_success'))SND.coin()},equip(){if(!sP('ui_equip'))SND.click()},pick(){sP('ui_select',.8)},levelup(){if(!sP('ui_levelup'))SND.coin()},swish(){sP('ui_swish',.7)},
  bid(){if(!sP('auc_bid'))SND.coin()},outbid(){sP('auc_outbid')},sold(){if(!sP('auc_win'))SND.coin()},shake(){sP('pk_shake')},walkout(){sP('pk_walkout')},
  ability(x){if(!sP(x?'gm_xfactor':'gm_ability',x?1:.85))SND.whoosh(1)},shutter(){if(!sP('gm_shutter'))SND.flip()},buzzer(){if(!sP('gm_buzzer'))SND.horn()},firstdown(){sP('gm_firstdown',.6)},set(){sP('gm_set',.7)},
  qb(k){return sP(k,.55,{jit:.02})},
  // crowd
  // real crowd samples (vo/crowd.*), synth versions above/below are the fallback
  crowdOn(){if(!AC||!BUS||SND._cr)return;if(!CRB.buf.has('bed'))return;const c=AC,t=c.currentTime,mk=(k,v)=>{const s=c.createBufferSource();s.buffer=CRB.buf.get(k);s.loop=true;s.loopStart=s.buffer.ls??.03;s.loopEnd=s.buffer.le??s.buffer.duration-.03;const g=c.createGain();g.gain.value=0;g.gain.setTargetAtTime(v,t,.8);s.connect(g);g.connect(BUS.duck);s.start(t,Math.random()*s.buffer.duration);return{s,g}};
    SND._cr={smp:1,a:mk('bed',.55),b:mk('bed_hot',0),lv:.6};SND._crT=setInterval(()=>{const C=SND._cr;if(!C||!AC)return;const t2=AC.currentTime,hot=Math.max(0,Math.min(1,(C.lv-.9)/.35)),k=Math.min(1.3,C.lv)*(.92+Math.random()*.16);
      if(C.smp){C.a.g.gain.setTargetAtTime(.75*k*(1-hot*.8),t2,.7);C.b.g.gain.setTargetAtTime(.8*k*hot,t2,.7)}},700)},
  crowdSmp(){if(!SND._cr&&G&&!G.demo&&!$('#game').classList.contains('hidden')&&CRB.buf.has('bed'))return SND.crowdOn();if(SND._cr&&!SND._cr.smp&&CRB.buf.has('bed')){const lv=SND._cr.lv;SND.crowdOff();SND.crowdOn();if(SND._cr)SND._cr.lv=lv}},
  cOne(k,v,at=0){if(!AC||!BUS||!CRB.buf.has(k))return false;const c=AC,s=c.createBufferSource(),g=c.createGain();s.buffer=CRB.buf.get(k);s.playbackRate.value=.94+Math.random()*.12;g.gain.value=v;s.connect(g);g.connect(BUS.duck);s.start(c.currentTime+at);return true},
  cheer(a=1){try{if(G)G.cheer=Math.max(G.cheer||0,a*1.5)}catch(e){}
    const ok=a<.9?SND.cOne('pop',.55+.5*a):a<1.7?SND.cOne(Math.random()<.5?'roar':'roar2',.6+.25*a):(SND.cOne('roar2',.9+.15*a),SND.cOne('roar',.5,.35));if(!ok)SND.cheerS(a)},
  groan(a=1){try{if(G)G.groanT=Math.max(G.groanT||0,a*1.6)}catch(e){}if(!SND.cOne('groan',.5+.45*a))SND.groanS(a)},
  ooh(){if(!SND.cOne('ooh',.85))SND.oohS()},
  boo(a=1){SND.cOne('boo',.5+.4*a)},
  crowdOnS(){},
  crowdOff(){const C=SND._cr;if(!C)return;clearInterval(SND._crT);const t=AC.currentTime;for(const x of [C.a,C.b]){x.g.gain.setTargetAtTime(0,t,.3);try{x.s.stop(t+1.2)}catch(e){}}SND._cr=null},
  crowdLevel(x){if(SND._cr)SND._cr.lv=x},
  cheerS(){},groanS(){},oohS(){}};
addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.btn,.tab,.fdo,.tpk,.tm2,[data-fs],.ucard,.utab,[data-tab]');if(!t||t.classList.contains('sfxb'))return;if(t.matches('.tab,.utab,[data-tab]'))SND.tab();else if(t.matches('.ucard'))SND.pick();else if(/^(close|back|cancel|later|no)$/i.test((t.textContent||'').trim())||t.classList.contains('alt'))SND.back();else SND.click()},{capture:true});
const BKEY='gridiron_booth_v1';
// Commentary is switched off. The code and recordings stay so it can come back later.
let BOOTH={on:false};
const boothSave=()=>{try{localStorage.setItem(BKEY,JSON.stringify(BOOTH))}catch(e){}};
const BUSED=[];
// Commentary stays compressed; a line is unpacked when it is needed and the oldest are dropped. All of it unpacked is over 300 MB.
const VOB={m:new Map(),has:id=>!!(VO.bank&&VO.bin&&VO.bank.clips[id]),get(id){const b=this.m.get(id);if(b){this.m.delete(id);this.m.set(id,b)}return b},
  async load(id){if(this.m.has(id)||!this.has(id))return;const [o,l,,,en]=VO.bank.clips[id];try{const ab=await ac().decodeAudioData(VO.bin.slice(o,o+l));ab._end=en||'';this.m.set(id,ab);while(this.m.size>70)this.m.delete(this.m.keys().next().value)}catch(e){delete VO.bank.clips[id]}}};
const voId=p=>typeof p==='string'?p:p&&p.name==null&&p.n!=null?'nA'+clamp(Math.round(p.n),0,99):null;
const VO={bank:null,buf:VOB,names:new Map(),q:[],cur:null,endT:0,prio:-1,status:'not loaded',ids:[],recent:[],pl:{said:{}},kq:[],kqSet:new Set(),kkStatus:'off'};
const bLast=p=>{if(!p||!p.name)return'';const w=p.name.trim().split(/\s+/).filter(x=>!/^(jr|sr|ii|iii|iv|v)\.?$/i.test(x));return(w.slice(-1)[0]||'').replace(/[^A-Za-z'\-]/g,'')};
async function voLoad(){if(!BOOTH.on||VO.bank||VO.loading)return;VO.loading=1;VO.status='loading';
  VO.nbP=(async()=>{try{const nj=await (await fetch('vo/names.json?v=20261107n')).json(),nb=await (await fetch('vo/names.mp3?v=20261107n')).arrayBuffer();VO.nb={j:nj.n||{},bin:nb}}catch(e){VO.nb=null}})();
  try{const j=await (await fetch('vo/bank.json?v=20261107n')).json(),bin=await (await fetch('vo/bank.mp3?v=20261107n')).arrayBuffer();VO.bank=j;VO.ids=Object.keys(j.clips);VO.status='decoding';
    VO.bin=bin;
    VO.status='ready'}catch(e){VO.status='unavailable ('+(e&&e.message||e)+')'}
  await VO.nbP;if(!VO.nb)kkStart()}
async function nbLoad(text,h){const B=VO.nb;if(!B)return false;const id=h&&B.j[text+'!']?text+'!':text,r=B.j[id];if(!r)return false;const k=nKey('A',h,text);if(VO.names.has(k))return true;
  try{const ab=await ac().decodeAudioData(B.bin.slice(r[0],r[0]+r[1]));ab._end=h?'!':',';VO.names.set(k,ab);return true}catch(e){return false}}
const vv=(...pre)=>{const ok=VO.ids.filter(i=>pre.some(p=>i===p||(i.startsWith(p)&&/^\d+$/.test(i.slice(p.length))))&&VO.buf.has(i));if(!ok.length)return null;const fresh=ok.filter(i=>!VO.recent.includes(i));const id=pick(fresh.length?fresh:ok);VO.recent.push(id);if(VO.recent.length>40)VO.recent.shift();return id};
const nKey=(sp,h,t)=>sp+(h?'!':'')+'|'+t;
const nmP=(p,h)=>{if(!p||!p.name)return null;const t=h?String(p.name).trim():bLast(p);if(!t)return null;if(h&&VO.nb&&!VO.nb.j[t+'!'])return nmP(p,0);const k=nKey('A',h?1:0,t);if(VO.names.has(k))return{name:t,h:h?1:0};voName(t,'A',h?1:0,5);return null};
const vf=(...g)=>{for(const x of g){const id=Array.isArray(x)?vv(...x):vv(x);if(id)return id}return null};
const sideOf=e=>!e?'m':Math.abs(e.y-MID)<5?'m':e.y>MID?'r':'l';
function voParts(parts){const out=[];for(let p of parts){if(p==null)continue;let b=null;if(typeof p==='object'&&p.sp&&p.sp!=='A')p=Object.assign({},p,{sp:'A'});
  if(typeof p==='string')b=VO.buf.get(p);else if(p.name!=null){if(!p.name)return null;b=VO.names.get(nKey(p.sp||'A',p.h,p.name));if(!b){voName(p.name,p.sp||'A',p.h,1);return null}}else if(p.n!=null)b=VO.buf.get('n'+(p.sp||'A')+clamp(Math.round(p.n),0,99));
  if(!b)return null;out.push(b)}return out}
function voHeat(){if(!G)return 0;const d=Math.abs(G.su-G.so),late=(G.c.q>=4&&G.c.clock<=300)||G.c.q>=5||(G.c.q===2&&G.c.clock<=60);return late&&d<=8?1:0}
function say(parts,o={}){const c=AC;if(!c||!VO.bank||!BOOTH.on||!G||G.demo||AUD.voice<=0)return false;
  const miss=parts.map(voId).filter(id=>id&&!VOB.m.has(id));if(miss.length){if(o._d||miss.some(id=>!VOB.has(id)))return false;for(const p of parts)if(p&&p.name&&!VO.names.has(nKey('A',p.h,p.name))){voName(p.name,'A',p.h,1);return false}const g0=G;Promise.all(miss.map(id=>VOB.load(id))).then(()=>{if(G===g0)say(parts,Object.assign({},o,{_d:1}))});return true}
 const bufs=voParts(parts);if(!bufs||!bufs.length)return false;
  const pr=o.prio??1,now=c.currentTime,busy=VO.endT>now+.04;
  let cutGap=0;if(busy){if(pr>VO.prio||(o.cut&&pr>=VO.prio)){voStop(true);cutGap=.09}else if(o.queue){if(VO.q.length<3)VO.q.push({parts,o});return true}else return false}
  const heat=voHeat(),rate=(o.rate||1)*(heat&&pr>=2?1.03:1),g=c.createGain();g.gain.value=(o.gain||1)*(pr>=3?1.15:1);g.connect(BUS.voice);
  let t=now+(o.delay||.02)+cutGap;const cur=[];const GAPS={',':.07,'.':.28,'!':.14,'?':.2};for(const b of bufs){const s=c.createBufferSource();s.buffer=b;s.playbackRate.value=rate;s.connect(g);s.start(t);cur.push(s);t+=b.duration/rate+(o.gap??(GAPS[b._end]??.06))}
  VO.cur=cur;VO.g=g;VO.endT=t;VO.prio=pr;
  if(BUS.duck){BUS.duck.gain.cancelScheduledValues(now);BUS.duck.gain.setTargetAtTime(.38,now,.08);BUS.duck.gain.setTargetAtTime(1,t,.4)}
  clearTimeout(VO.nt);VO.nt=setTimeout(voNext,(t-now)*1000+(o.pause??180));return true}
function voStop(keepQ){const c=AC;if(!keepQ)VO.q.length=0;if(!c||!VO.cur)return;const t=c.currentTime;try{VO.g.gain.cancelScheduledValues(t);VO.g.gain.setValueAtTime(VO.g.gain.value,t);VO.g.gain.linearRampToValueAtTime(0,t+.06)}catch(e){}for(const s of VO.cur)try{s.stop(t+.07)}catch(e){}VO.cur=null;VO.endT=0;VO.prio=-1;if(!keepQ)VO.q.length=0;else VO.q=VO.q.filter(x=>(x.o.prio??1)>=2)}
function voNext(){if(!AC||VO.endT>AC.currentTime+.05)return;VO.prio=-1;while(VO.q.length){const n=VO.q.shift();if(n.o.until&&performance.now()>n.o.until)continue;if(say(n.parts,Object.assign({},n.o,{queue:false})))return}}
const sayLater=(parts,o)=>say(parts,Object.assign({queue:true,until:performance.now()+6000},o));
const chance=x=>Math.random()<x;
const KK_MODEL=['m0.wasm','m1.wasm','m2.wasm','m3.wasm','m4.wasm','m5.wasm','m6.wasm'];
const KK_WASM=['w0.wasm','w1.wasm'];
const KK_VOICE={A:'am_michael',R:'am_michael'};
let IDB=null;
function idb(){if(IDB)return IDB;IDB=new Promise(res=>{try{const r=indexedDB.open('gridiron_vo',1);r.onupgradeneeded=()=>r.result.createObjectStore('n');r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch(e){res(null)}});return IDB}
async function idbGet(k){const d=await idb();if(!d)return null;return new Promise(res=>{try{const q=d.transaction('n').objectStore('n').get(k);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)}catch(e){res(null)}})}
async function idbPut(k,v){const d=await idb();if(!d)return;try{d.transaction('n','readwrite').objectStore('n').put(v,k)}catch(e){}}
function pcmBuf(pcm,sr){const c=ac();if(!c)return null;let a=0,b=pcm.length-1;const th=.012;while(a<b&&Math.abs(pcm[a])<th)a++;while(b>a&&Math.abs(pcm[b])<th)b--;a=Math.max(0,a-240);b=Math.min(pcm.length-1,b+600);
  const buf=c.createBuffer(1,b-a+1,sr);buf.copyToChannel(pcm.subarray?pcm.subarray(a,b+1):Float32Array.from(pcm.slice(a,b+1)),0);return buf}
function kkStart(){if(VO.kk||VO.kkFail)return;try{const base=new URL('kk/',location.href).href;const w=new Worker(base+'kworker.js',{type:'module'});VO.kk=w;VO.kkStatus='loading';
  w.onmessage=e=>{const m=e.data;if(m.type==='ready'){VO.kkReady=true;VO.kkStatus='ready';kkPump()}else if(m.type==='error'){VO.kkFail=m.msg;VO.kkStatus='unavailable';console.warn('kokoro',m.msg)}else if(m.type==='audio'){kkGot(m)}else if(m.type==='fail'){VO.kkBusy=null;kkPump()}else if(m.type==='progress')VO.kkStatus='loading '+m.pct+'%'};
  w.onerror=e=>{VO.kkFail='worker failed to start';VO.kkStatus='unavailable';try{e.preventDefault()}catch(_){}};
  w.postMessage({type:'init',kokoroUrl:base+'kokoro.web.js',wasmBase:base,files:{'config.json':base+'config.json','tokenizer.json':base+'tokenizer.json','tokenizer_config.json':base+'tokenizer_config.json','voices/am_michael.bin':base+'am_michael.wasm','voices/am_fenrir.bin':base+'am_fenrir.wasm'},chunks:{model:KK_MODEL.map(f=>base+f),wasm:KK_WASM.map(f=>base+f)}})}
  catch(e){VO.kkFail=String(e);VO.kkStatus='unavailable'}}
function voName(text,sp,h,prio){if(!text||!BOOTH.on)return;sp='A';const k=nKey(sp,h,text);if(VO.names.has(k)||VO.kqSet.has(k))return;VO.kqSet.add(k);
  (VO.nbP||Promise.resolve()).then(()=>VO.nb?nbLoad(text,h):false).then(ok=>{VO.kqSet.delete(k);if(!ok&&!VO.nb)voKK(text,sp,h,prio,k)})}
function voKK(text,sp,h,prio,k){VO.kqSet.add(k);
  idbGet('v1|'+k).then(v=>{if(v&&v.pcm){const b=pcmBuf(new Float32Array(v.pcm),v.sr);if(b){VO.names.set(k,b);VO.kqSet.delete(k);return}}
    VO.kq.push({k,text,sp,h,prio:prio||0});VO.kq.sort((a,b)=>b.prio-a.prio);kkPump()})}
function kkPump(){if(!VO.kkReady||VO.kkBusy||!VO.kq.length)return;const j=VO.kq.shift();VO.kkBusy=j;VO.kk.postMessage({type:'say',id:j.k,text:j.h?j.text+'!':j.text+'.',voice:KK_VOICE[j.sp]||'am_michael',speed:j.h?1.14:j.sp==='R'?1:1.05})}
function kkGot(m){const j=VO.kkBusy;VO.kkBusy=null;const b=pcmBuf(m.pcm,m.sr);if(b){VO.names.set(m.id,b);idbPut('v1|'+m.id,{sr:m.sr,pcm:m.pcm.buffer?m.pcm.buffer:m.pcm})}VO.kqSet.delete(m.id);kkPump()}
function voQueueNames(){if(!G||!BOOTH.on)return;const U=G.userT,O=G.oppT,sk=['QB','RB','WR1','WR2','WR3','TE'],df=['CB1','CB2','S1','S2','LB1','LB2','LB3','DE1','DE2','DT1','DT2'];
  sk.forEach((k,i)=>{const p=U.roster[k];if(!p)return;voName(bLast(p),'A',0,8-i*.5);voName(String(p.name||'').trim(),'A',1,7-i*.5)})}
const VO_STAR=()=>{const R=G.userT.roster;return ['QB','RB','WR1','WR2','TE'].map(k=>R[k]).filter(Boolean).sort((a,b)=>(b.ovr||0)-(a.ovr||0))[0]};
function boothAI(){if(!G||G.demo)return;audWake();voLoad();voQueueNames();VO.pl={said:{}};VO.kicked=false;VO.abN={};VO.abT={};VO.hot=new Set();VO.big=new Map();VO.sit={};VO.halfBack=0;
  const home=G.userHome?G.userT:G.oppT,away=G.userHome?G.oppT:G.userT,star=VO_STAR();
  const go=(n=0)=>{if(!G||G.demo)return;if(!VO.bank&&n<20)return setTimeout(()=>go(n+1),400);if(!VO.bank)return;
    say([vv('in_welcome')],{prio:2});
    const tryN=(parts,until,then)=>{if(!G||G.demo||VO.kicked)return;if(voParts(parts)){sayLater(parts,{prio:1,until:performance.now()+20000});if(then)then();return}if(performance.now()>until){if(then)then();return}setTimeout(()=>tryN(parts,until,then),400)};
    tryN(VO.bank.clips['inh_'+home.abbr]&&VO.bank.clips['ina_'+away.abbr]?['inh_'+home.abbr,'ina_'+away.abbr]:[vv('in_r_match')],performance.now()+7000,()=>{sayLater([vv('in_r_match')],{prio:1,until:performance.now()+20000});if(star)tryN([{name:bLast(star)},'in_watch'],performance.now()+5000,()=>sayLater([vv('in_watch_r','in_r_key')],{prio:1,until:performance.now()+20000}));else sayLater([vv('in_r_key')],{prio:1,until:performance.now()+20000})})};
  setTimeout(go,700)}
function booth(cat){if(!G||G.demo)return;
  if(cat==='kickoff'){if(VO.kicked)return;VO.kicked=true;say([vv('in_kick')],{prio:2,cut:true});return}
  if(cat==='tmw'){say(['tmw'],{prio:2,cut:true});return}
  if(cat==='half'){VO.halfBack=1;say(['half'],{prio:2,cut:true});sayLater(['half_r']);return}
  if(cat==='fg_good'||cat==='fg_miss'){say(['fg_up'],{prio:2,cut:true,pause:120});sayLater([cat],{prio:2,delay:.5});return}
  if(cat==='punt'){say(['punt'],{prio:1});return}
  if(cat.startsWith('final_')){say([cat],{prio:3,cut:true});if(cat==='final_win'&&VO.buf.has('win_'+G.userT.abbr))sayLater(['win_'+G.userT.abbr],{prio:2});sayLater([cat==='final_win'?'win_r':cat==='final_loss'?'loss_r':'q_r0']);return}}
function downParts(){const d=Math.round(G.fd-G.yard),goal=G.fd>=100,n=G.down;
  if(n===1)return[goal?'dd_1_g':'dd_1_10'];return[goal?`dd_${n}_g`:d<1?`dd_${n}_in`:d>20?`dd_${n}_long`:`dd_${n}_${d}`]}
function posParts(){const y=Math.round(G.yard);return y<50?[`sp_own${Math.max(1,y)}`]:y===50?['sp_mid']:[`sp_opp${Math.max(1,100-y)}`]}
const scoreId=diff=>diff===0?'sc_tie':Math.abs(diff)>28?null:diff<0?`sc_dn${-diff}`:`sc_up${diff}`;
function voHotPlayer(){if(!G||!G.gst||!VO.hot)return null;const R=G.userT.roster;for(const k of ['QB','RB','WR1','WR2','WR3','TE']){const p=R[k];if(!p||VO.hot.has(p))continue;const o=G.gst.get(p)||{},yd=k==='QB'?(o.py||0)/3:(o.ry||0)+(o.cy||0),td=(o.rtd||0)+(o.ctd||0)+(k==='QB'?(o.ptd||0)/2:0);if(yd>=100||td>=2)return p}return null}
function voSit(q,cl,diff){const S=VO.sit||(VO.sit={});
  if(!S.open){S.open=1;return vv('nl_p_open')}
  if(VO.halfBack){VO.halfBack=0;return vv('nl_p_half')}
  const late=(q===4&&cl<=150)||q>=5,last=(q===4&&cl<=25)||(q>=5&&cl<=25);
  if(late&&diff<0){const k=last?'nl_p_last':diff>=-2&&G.yard>=55?'nl_p_fgwin':diff===-3&&G.yard>=55?'nl_p_fgtie':diff<=-4&&diff>=-8&&G.yard>=60?'nl_p_td':'nl_p_score';if(S.k!==k||S.n++>=3){S.k=k;S.n=0;return vv(k)}return null}
  if(late&&diff>0&&diff<=8){const k=G.yard>=75?'nl_p_ball':'nl_p_burn';if(S.k!==k||S.n++>=3){S.k=k;S.n=0;return vv(k)}return null}
  if(q>=3&&!late){const a=Math.abs(diff),k=a>=9&&a<=16?'nl_p_two':a>=1&&a<=8?'nl_p_one':null;if(k&&S.k!==k){S.k=k;S.n=0;return vv(k)}}
  return null}
function boothPre(){if(!G||G.demo)return;VO.pl={said:{}};
  if(G.twoPt){say(['ps_twopt'],{prio:1,queue:true});return}
  const q=G.c.q,cl=G.c.clock,diff=G.su-G.so,late=(q===4||q===2||q>=5)&&cl<=120,d=G.fd-G.yard;
  sayLater([...downParts(),...posParts()],{prio:1});
  {const sid=scoreId(diff);if(late&&sid)sayLater([cl<=30?'ps_30s':cl<=60?'ps_1min':'ps_2min',sid],{prio:1});else if(sid&&q>=3&&diff!==0&&chance(.3))sayLater([sid],{prio:1})}
  {const sit=voSit(q,cl,diff);if(sit){sayLater([sit],{prio:1});return}}
  {const hot=voHotPlayer();if(hot&&chance(.6)){VO.hot.add(hot);sayLater([{name:bLast(hot)},'rs_hot'],{prio:1});return}}
  if(!chance(.6))return;const R=G.recent||[],last2=R.slice(-2);let rob=null;
  const xf=G.ents&&G.ents.find(e=>e.side==='O'&&e.p&&e.p.sig&&G.zone&&G.zone.get(e.p)&&!G.zone.get(e.p).on&&G.zone.get(e.p).m>=.5);
  if(xf&&chance(.6))rob=[{name:bLast(xf.p)},'rs_nearzone'];
  else if(G.down===4)rob=[vv('rs_4th')];else if(late&&diff<0)rob=[vv('rs_trail_late','rs_2min')];else if(late&&diff>0)rob=['rs_lead_late'];
  else if(G.down===3)rob=[d>=7?vv('rs_3long'):d<=3?vv('rs_3short'):null];else if(G.yard>=80&&chance(.5))rob=[vv('rs_rz')];
  else if(last2.length===2&&last2.every(x=>x.g>=8))rob=[vv('rs_mom_good')];else if(last2.length===2&&last2.every(x=>x.g<=1))rob=[vv('rs_mom_bad')];
  if(rob)sayLater(rob,{prio:1})}
function voEv(type,x={}){if(type==='snap'&&G&&!G.demo&&!BOOTH.on)SND.qb('qb_hut');if(!G||G.demo||!VO.bank)return;const P=VO.pl||(VO.pl={said:{}}),S=P.said,U=G.userT;
  switch(type){
    case'snap':{VO.pl={said:{},marks:new Set(),t0:performance.now()};voStop();const h=SND.qb('qb_hut'),wait=h&&h.buffer?h.buffer.duration*1000+120:60;
      setTimeout(()=>{if(!G||G.phase==='dead'||VO.endT>(AC?AC.currentTime:0))return;const id=voHeat()?vv('mp_snap2','mp_snap3'):vv('mp_snap0','mp_snap1','mp_snap3');if(chance(.5))say([id],{prio:2})},wait);return}
    case'handoff':{const n=x.c&&nmP(x.c.p,0),h=vv('nl_hand');say(n&&h?[h,n]:n?[n,'mp_hand1']:['mp_hand0'],{prio:2,queue:true,until:performance.now()+900});return}
    case'scramble':say([G.qb&&nmP(G.qb.p,0),vv('mp_scram')],{prio:2,cut:true});return
    case'throw':{const d=x.d||0,sd=sideOf(x.rec),id=d>=30?vf('nl_thr_all','mp_throw_d'):d>=18?vf(sd==='m'?'nl_thr_m':'nl_thr_d'+sd,'mp_throw_d0'):d>=9?vf(sd==='m'?'nl_thr_m':'nl_thr_'+sd,'mp_throw_m'):d<4?vf('nl_dump','mp_throw_s'):vf(sd==='m'?'nl_thr_m':'nl_thr_'+sd,'mp_throw_s');S.throwD=d;say([id],{prio:2,cut:true});return}
    case'catch':{const n=bLast(x.rec.p),ct=x.ct,big=(ct&&ct.m>=0)||S.throwD>=20;S.caught=1;
      {const sd=sideOf(x.rec),cid=vv('nl_c_'+sd),fn=nmP(x.rec.p,1),ln=nmP(x.rec.p,0);if(big&&fn&&say([fn,vf('nl_grab',['mp_catch1','mp_catch0'])],{prio:2,cut:true}))return;if(!big&&cid&&ln&&say([cid,ln],{prio:2,cut:true}))return}
      if(big){if(!say([{name:String(x.rec.p.name||'').trim(),h:1},vv('mp_catch1','mp_catch0')],{prio:2,cut:true}))say([vv('mp_catch2','mp_got')],{prio:2,cut:true})}
      else if(chance(.85)){if(!(chance(.8)&&say([{name:n},vv('mp_catch0','mp_catch1')],{prio:2,cut:true})))say([vv('mp_caught','mp_got')],{prio:2,cut:true})}return}
    case'tackle':{if(x.type==='bighit'){say([vv('mp_bighit')],{prio:3,cut:true});SND.crunch(true);SND.ooh()}else{SND.crunch(false);if(chance(.3))say([vv('mp_down')],{prio:1})}return}
    case'xp':say([x.ok?'xp_good':'xp_miss'],{prio:x.ok?1:2,cut:!x.ok});if(x.ok)SND.cheer(.5);else SND.groan(.6);return
    case'two':say([x.ok?'two_good':'two_fail'],{prio:2,cut:true});if(x.ok)SND.cheer(1);else SND.groan(.7);return}}
function voTick(dt){if(!G||G.demo||!VO.bank||!AC)return;const P=VO.pl;if(!P||!P.said)return;const S=P.said,ph=G.phase;
  if(ph==='live'&&G.play&&G.play.kind==='pass'&&G.qb&&G.qb.hasBall){
    if(!S.drop&&G.t>.5){S.drop=1;const qn=nmP(G.qb.p,0);if(chance(.8))say(qn?[qn,'mp_drop0']:['mp_drop1'],{prio:1})}
    if(!S.press){const fr=freeRushers();if(fr.length&&Math.min(...fr.map(r=>dist(r,G.qb)))<2.6&&G.t>.9){S.press=1;say([vv('mp_press')],{prio:2,cut:true})}}
    if(!S.press){
      if(!S.look&&G.t>1.5){S.look=1;say([vf(['nl_look0','nl_look2'],'mp_look')],{prio:1})}
      else if(S.look===1&&!S.open&&G.t>2.6){S.look=2;say([vf('nl_look1','nl_look2')],{prio:1})}
      if(!S.open){const op=RCV.map(k=>G.R&&G.R[k]).filter(r=>r&&r.open);if(op.length){S.open=1;const r=op.sort((a,b)=>b.x-a.x)[0],deep=r.x-G.los>=16,sd=sideOf(r);if(chance(.75))say([deep?vv('nl_open_deep'):vf('nl_open_'+sd,'nl_open')],{prio:2,cut:G.t>1})}}
      if(!S.none&&!S.open&&G.t>3.3){S.none=1;say([vv('nl_none')],{prio:1})}}}
  if(ph==='air'&&G.ball&&!S.air&&G.ball.T>.95&&G.ball.t>G.ball.T*.4){S.air=1;const b=G.ball,cv=G.ents.filter(d=>d.side==='D'&&!d.rush);if(cv.some(d=>Math.hypot(d.x-b.x1,d.y-b.y1)<3))say([vv('mp_air')],{prio:2})}
  if(ph==='run'&&G.carrier){const c=G.carrier,g=110-c.x,gain=c.x-10-G.yard;
    if(!S.hole&&G.play&&G.play.kind==='run'&&c.x>G.los+.6&&G.runT<1.8){S.hole=1;const dy=c.y-MID,a=Math.abs(dy),sd=dy>0?'r':'l';say([a<4.5?vf('nl_mid',['mp_hole']):a<10?vf('nl_'+sd+'t',['mp_hole']):vf('nl_'+sd+'e','mp_bounce')],{prio:1})}
    const ahead=G.ents.filter(d=>d.side==='D'&&d.down<=0&&!d.eng&&d.x>c.x-.5&&dist(d,c)<7).length;
    if(!S.room&&ahead===0&&gain>=6&&Math.hypot(c.vx,c.vy)>5){S.room=1;P.open=true;say([nmP(c.p,0),vv('mp_room')],{prio:2,cut:true,gain:1.1});SND.cheer(.8);SND.crowdLevel(1)}
    if(P.open&&ahead>1)P.open=false;
    if(P.open){for(const m of [50,40,30,20,10]){if(g<=m+.5&&g>m-3&&!P.marks.has(m)&&m<110-G.los-10){P.marks.add(m);if(m===10&&!S.score){S.score=1;say(chance(.5)?['mp_y10']:[nmP(c.p,1),'mp_score0'],{prio:2,cut:true,gain:1.15})}else say(['mp_y'+m],{prio:2,cut:true,gain:1.15});break}}}
    if(G.ts>=1&&!P.stepT||performance.now()-(P.stepT||0)>300){if(Math.hypot(c.vx,c.vy)>3){P.stepT=performance.now();SND.step()}}}}
function boothMove(type,c,d){if(!G||G.demo)return;const P=VO.pl||(VO.pl={said:{}});P.mv=P.mv||[];P.mv.push({type,c,d});SND.squeak();SND.cheer(.35);
  const ch=G.mv&&G.mv.chain&&G.mv.q==='perfect',now=performance.now();if(!ch&&now-(P.mvT||0)<900)return;P.mvT=now;if(ch&&P.chSaid)return;if(ch)P.chSaid=1;const id=ch?'mp_chain':{juke:vv('mp_juke'),spin:'mp_spin',hurdle:'mp_hurdle',stiff:'mp_stiff',broken:vv('mp_broke')}[type];if(id)say([id],{prio:2,cut:true})}
function abOK(type){const now=performance.now(),T=VO.abT||(VO.abT={}),N=VO.abN||(VO.abN={}),n=N[type]||0,big=type.startsWith('x_')||type==='fire'||type==='zone';
  const cd=n===0?0:n===1?(big?30000:45000):(big?60000:120000),p=n===0?1:n===1?(big?.6:.45):(big?.3:.12);if(now-(T[type]||-1e9)<cd||!chance(p))return false;T[type]=now;N[type]=n+1;return true}
function boothAB(type,A){if(!G||G.demo||!VO.bank)return;if(!abOK(type))return;const rep=(VO.abN[type]||0)>=2,nm=A&&A.p?nmP(A.p,1):null;
  const id=type==='fire'?vv('xf_on'):type.startsWith('x_')?vv('xf_'+type.slice(2)):vv('ab_'+type);if(!id)return;const big=type.startsWith('x_')||type==='fire';
  SND.cheer(big?1.8:1.1);const again=rep&&vv('nl_again');setTimeout(()=>say([nm,again||id],{prio:3,cut:true,gain:big?1.35:1.2}),big?150:250)}
function robTake(kind,gain,pass,ct){const P=VO.pl||{},mv=(P.mv||[]).slice(-1)[0],c=G.carrier,rp=c&&c.p;
  if(mv&&mv.c&&mv.c.p&&chance(.7)){const n=bLast(mv.c.p),k=mv.type==='stiff'?'str':mv.type==='hurdle'?'spd':'agi',v=Rt(mv.c.p,k),tk=Rt(mv.d&&mv.d.p,'tak');
    if(v>=85&&(k!=='agi'||v-tk>=4))return[{name:n},`rt_${k}${Math.min(99,v)}`,`rtt_${k}`];return[nmP(mv.c.p,0),vv('c_move')]}
  if(ct&&kind!=='inc'&&ct.m>=0){const dh=ct.R.ht-ct.D.ht;if(dh>=2){const ft=h=>h>=72?'ht_6':'ht_5',inch=h=>h%12;return[`htr_${clamp(ct.R.ht,68,78)}`,`htd_${clamp(ct.D.ht,68,78)}`,'ht_def']}return['c_contest_win']}
  if(ct&&kind==='inc'&&ct.m<0){const dh=ct.D.ht-ct.R.ht,dc=Rt(ct.d.p,'cov')-Rt(ct.rec.p,'hnd');return[dh>=2?'c_contest_size':dc>=6?'c_contest_cov':ct.D.jmp-ct.R.jmp>=6?'c_contest_jump':'c_contest_even']}
  if(kind==='td')return[vv('c_td')];if(kind==='int')return['c_int'];if(kind==='sack')return['c_sack'];
  if(kind==='inc')return chance(.4)?[vv('c_inc')]:null;
  if(pass){if(gain>=20){const qb=U_QB();if(qb&&Rt(qb,'arm')>=88&&chance(.5))return[{name:bLast(qb)},`rt_arm${Math.min(99,Rt(qb,'arm'))}`,'rtt_arm'];return[vv('c_pass_big')]}return gain>=10?[vv('c_pass_good')]:chance(.5)?[vv('c_pass_short')]:null}
  if(gain>=15){if(rp&&Rt(rp,'spd')>=88&&chance(.5))return[{name:bLast(rp)},`rt_spd${Math.min(99,Rt(rp,'spd'))}`,'rtt_spd'];return[vv('c_run_big')]}
  if(gain<0)return['c_run_loss0'];if(gain<=3)return chance(.5)?[vv('c_run_short')]:null;return chance(.5)?[vv('c_run_good')]:null}
const U_QB=()=>G&&G.userT&&G.userT.roster.QB;
const ROAST_OVR=76;
function roastFor(kind,gain,label){const L=String(label||'').toUpperCase();let p=null,id=null;
  if(kind==='inc'&&/DROP/.test(L)&&G.voRec){p=G.voRec.p;id='roast_drop'}
  else if(kind==='int'){p=G.qb&&G.qb.p;id='roast_int'}
  else if(kind==='fumlost'){p=G.carrier&&G.carrier.p;id='roast_fum'}
  else if(kind==='sack'){p=G.qb&&G.qb.p;id='roast_sack'}
  else if(kind==='tackle'&&gain<0&&G.play&&G.play.kind==='run'){p=G.carrier&&G.carrier.p;id='roast_loss'}
  G.voRec=null;if(!p||(p.ovr||99)>=ROAST_OVR)return null;
  const F=G.voFail||(G.voFail=new Map()),n=(F.get(p)||0)+1;F.set(p,n);const nm=nmP(p,0);if(n>=2){const rn=nm&&vv('roastn');return rn?[nm,rn]:[nm,vv('roastx')]}return[nm,vv(id)]}
function voWrap(kind,gain,fd){if(!G||['inc','int','sack','fumlost','safety','td','dpi'].includes(kind))return null;
  const q=G.c.q,cl=G.c.clock,diff=G.su-G.so,late=(q>=4&&cl<=300)||q>=5,close=Math.abs(diff)<=8,y0=G.yard,y1=G.yard+gain,R=G.recent||[],prev=R[R.length-2];
  if(fd&&G.down===4)return vv('nl_w_4th');
  if(late&&diff>0&&diff<=8&&fd&&gain>=10)return vv('nl_w_dagger');
  if(late&&close&&gain>=20)return vv('nl_w_late');
  if(fd&&G.down===3)return chance(.5)&&late&&diff<0?vv('nl_w_had'):vv('nl_w_3rd');
  if(gain>=15&&prev&&prev.g>=15)return vv('nl_w_b2b');
  if(y0<80&&y1>=80&&y1<100)return vv('nl_w_rz');
  if(y0<63&&y1>=63&&y1<80)return vv('nl_w_fg');
  if(late&&diff<0&&fd)return vf('nl_w_need','nl_w_had');
  if(!fd&&G.down===3&&y1<G.fd)return chance(.6)?vv('nl_w_stall'):null;
  return null}
function boothPlay(kind,gain,label){if(!G||G.demo)return;const P=VO.pl||{},pl=G.play||{},pass=!!pl.rec||(pl.kind==='pass'&&kind!=='sack'),ct=G.lastCT&&G.lastCT.sn===G.snapN?G.lastCT:null,L=String(label||'').toUpperCase();
  const td=kind==='td';if(td){SND.horn();SND.cheer(2.2);SND.crowdLevel(1.3);setTimeout(()=>SND.crowdLevel(.7),6000)}else if(kind!=='safety')setTimeout(()=>SND.whistle(),120);
  if(kind==='int'){SND.groan(1.2)}else if(kind==='sack'){SND.crunch(true);SND.groan(.5)}else if(kind==='inc'){SND.ground();if(/BROKEN|TIPPED/.test(L))SND.ooh()}else if(kind==='fumlost')SND.groan(1.3);
  const firstDown=!td&&G.yard+gain>=G.fd&&kind!=='inc'&&kind!=='sack'&&kind!=='int';if(firstDown){SND.firstdown();if(gain>=6)SND.cheer(.6)}if(!P.open)SND.crowdLevel(.6+voHeat()*.3);
  let al=null,o={prio:2,delay:.25};
  if(td){const mx=voHeat()&&vv('tdx'),sc=G.carrier&&G.carrier.side==='O'?nmP(G.carrier.p,1):null;al=[mx||vv('td'),sc];o={prio:3,cut:true,gain:mx?1.35:1.25};{const tid=vv('tdt_'+G.userT.abbr);if(tid)setTimeout(()=>sayLater([tid],{prio:2,gain:1.2}),30)}const was=G.su<=G.so,now=G.su+6;setTimeout(()=>{if(G&&was&&now>G.so)sayLater(['td_lead'],{prio:2});else if(G&&now===G.so)sayLater(['td_tie'],{prio:2})},50)}
  else if(kind==='int'){al=[vv('r_int')];o={prio:3,cut:true}}
  else if(kind==='sack'){const sd=G.ents.find(e=>e.side==='D'&&e.flexT>0);al=[vv('r_sack')];o={prio:2,cut:true}}
  else if(kind==='safety')al=['r_saf'];else if(kind==='fumlost'){al=['r_fum'];o={prio:3,cut:true}}else if(kind==='dpi')al=['r_dpi'];
  else if(kind==='inc'){al=[/BROKEN|TIPPED/.test(L)?vv('r_bu'):/DROP/.test(L)?vv('r_drop'):vv('r_inc')];o={prio:2,cut:/BROKEN|DROP/.test(L)}}
  else{const g=Math.abs(gain);al=gain>0?[g<=70?`g_${g}`:'g_big']:gain===0?['r_nogain']:[`l_${Math.min(20,g)}`];o={prio:1,queue:true,until:performance.now()+2500}}
  if(al)say(al,o);
  if(firstDown&&chance(.75))sayLater([gain>=15&&chance(.5)?'r_first0':vv('r_first')],{prio:1});else if(!td&&G.down>=3&&kind!=='inc'&&G.fd-(G.yard+gain)<=2&&G.fd-(G.yard+gain)>0)sayLater(['r_short'],{prio:1});
  const ro=roastFor(kind,gain,label);if(ro&&ro[1]&&chance(.85)){sayLater(ro,{prio:2});return}
  {const w=voWrap(kind,gain,firstDown);if(w){sayLater([w],{prio:2});return}}
  {const bp=pass?(pl.rec&&pl.rec.p):(G.carrier&&G.carrier.p);if(bp&&gain>=15&&VO.big){const n=(VO.big.get(bp)||0)+1;VO.big.set(bp,n);if(n===2||n===4){sayLater([{name:bLast(bp)},'nm_problem'],{prio:1});return}}}
  const rob=chance(td?.7:kind==='int'||kind==='sack'||(ct&&ct.m>=0)?.7:.55)?robTake(kind,gain,pass,ct):null;if(rob)sayLater(rob,{prio:1})}
function boothOpp(r){if(!G||G.demo)return;const res=String(r.result||'');let id,c=null;
  if(r.ptsD===7){id='od_pick6';SND.cheer(2)}else if(r.ptsD===2){id='od_stop';SND.cheer(1.4)}else if(r.ptsO>=6){id='od_td';SND.groan(1);setTimeout(()=>SND.boo(.6),900);c='c_opp_td'}else if(r.ptsO===3){id='od_fg';SND.groan(.5)}
  else if(/intercept|fumble|picked/i.test(res)){id='od_to';SND.cheer(1.6);c='c_opp_stop'}else if(/downs/i.test(res)){id='od_downs';SND.cheer(1.2);c='c_opp_stop'}else if(/punt/i.test(res)){id='od_punt';SND.cheer(.5)}else{id='od_stop';SND.cheer(1);c='c_opp_stop'}
  say([id],{prio:2,cut:true});if(c&&chance(.5))sayLater([c],{prio:1})}
function boothCycle(){BOOTH.on=!BOOTH.on;boothSave();if(!BOOTH.on)voStop();if(typeof tcKey!=='undefined')tcKey='';boothBtn()}
function boothBtn(){const b=$('#bBooth');if(b)b.textContent='Commentary: '+(BOOTH.on?'On':'Off')}
function openAudio(){audWake();
  utModal(`<h2>Sound</h2><div class="audrow"><label>Field and players <input type="range" min="0" max="1" step=".05" id="avS" value="${AUD.sfx}"></label><label>Crowd <input type="range" min="0" max="1" step=".05" id="avC" value="${AUD.crowd}"></label></div><p class="row"><button class="btn" id="avSfx">Sound test</button></p>`,[['Close',closeModal,'alt']]);
  const up=()=>{AUD.sfx=+$('#avS').value;AUD.crowd=+$('#avC').value;audSave();audApply()};['#avS','#avC'].forEach(k=>$(k).oninput=up);
  $('#avSfx').onclick=openSoundTest;
}
const SFX_GROUPS=[['ui_','Menus'],['auc_','Auction'],['pk_','Packs'],['fan_','Program fanfares'],['gm_','Gameplay'],['vx_','Players'],['lp_','Loops']];
const SFX_NAMES={ui_click:'Button',ui_tab:'Tab',ui_back:'Back',ui_open:'Popup',ui_error:'Error',ui_coin:'Coin',ui_coins:'Big coins',ui_start:'Press start',ui_success:'Objective done',ui_equip:'Equip chip',ui_select:'Pick card',ui_levelup:'Power up',ui_swish:'Screen swish',
  auc_bid:'Bid',auc_outbid:'Outbid',auc_win:'Won auction',pk_shake:'Pack shake',pk_rip:'Pack rip',pk_flip:'Card flip',pk_riser:'Suspense riser',pk_t0:'Bronze reveal',pk_t1:'Silver reveal',pk_t2:'Gold reveal',pk_t3:'Elite reveal',pk_t4:'Legend reveal',pk_walkout:'Walkout',
  gm_pads:'Pad pops',gm_stepw:'Wet footstep',gm_grunt:'Grunts',gm_effort:'Effort',gm_hurt:'Hurt',gm_heart:'Heartbeat',vx_hype:'Hyped up',vx_go:'Go!',vx_hey:'Hey!',vx_break:'Break!',lp_cloth:'Jersey while running',lp_rain:'Rain',gm_set:'Line set',gm_snap:'Snap',gm_whistle:'Whistle',gm_whistle2:'Double whistle',gm_throw:'Throw',gm_catch:'Catch',gm_ground:'Incomplete',gm_tackle:'Tackle',gm_bighit:'Big hit',gm_cut:'Cleat cut',gm_step:'Footstep',gm_kick:'Kick',gm_horn:'TD horn',gm_buzzer:'Quarter buzzer',gm_ability:'Ability',gm_xfactor:'X-Factor',gm_boom:'Boom',gm_shutter:'Camera',gm_firstdown:'First down',qb_set:'QB set',qb_hut:'QB hut'};
function openSoundTest(){audWake();const keys=[...SFXB.buf.keys()];
  const body=!keys.length?'<p class="muted">Sounds are still loading. Close this and try again in a few seconds.</p>':SFX_GROUPS.map(([p,n])=>{const ks=keys.filter(k=>k.startsWith(p));if(!ks.length)return'';return`<p class="kicker">${n}</p><p class="row" style="flex-wrap:wrap;gap:6px">${ks.map(k=>`<button class="btn sfxb" data-k="${k}">${esc(SFX_NAMES[k]||k.replace(p,'').replace(/_/g,' '))}${SFXB.buf.get(k).length>1?' ×'+SFXB.buf.get(k).length:''}</button>`).join('')}</p>`}).join('');
  utModal(`<h2>Sound test</h2><div style="max-height:62vh;overflow:auto">${body}</div>`,[['Back',openAudio,'alt']]);
  document.querySelectorAll('.sfxb').forEach(b=>b.onclick=e=>{e.stopPropagation();sP(b.dataset.k,b.dataset.k.startsWith('qb_')?.8:1)})}
const STANDALONE=(()=>{try{return matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true}catch(e){return false}})();
function phoneCheck(){const coarse=(()=>{try{return matchMedia('(pointer:coarse)').matches}catch(e){return false}})()||navigator.maxTouchPoints>0,small=Math.min(innerWidth,innerHeight)<=600||innerWidth<=640;document.body.classList.toggle('phone',coarse&&small||small&&innerWidth<=640)}
const isPortrait=()=>innerHeight>innerWidth;
const phonePaused=()=>document.body.classList.contains('phone')&&document.body.classList.contains('ingame')&&isPortrait();
addEventListener('resize',phoneCheck);
addEventListener('orientationchange',()=>setTimeout(()=>{phoneCheck();scrollTo(0,0)},250));
phoneCheck();
document.body.classList.toggle('standalone',STANDALONE);
document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
{let lastT=0;document.addEventListener('touchend',e=>{const n=performance.now();if(n-lastT<320&&!e.target.closest('input,textarea,select,button,.m-n'))e.preventDefault();lastT=n},{passive:false})}
const SAVEKEYS=()=>{const ks=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('gridiron_'))ks.push(k)}}catch(e){}return ks};
function saveBlob(){const o={app:'gridiron-retro',v:1,at:new Date().toISOString(),keys:{}};for(const k of SAVEKEYS())o.keys[k]=localStorage.getItem(k);return JSON.stringify(o)}
async function exportSave(){const data=saveBlob(),name='gridiron-save-'+new Date().toISOString().slice(0,10)+'.json';
  let dl=null;try{if(window.claude&&claude.use)dl=await claude.use('downloads')}catch(e){}
  if(dl){try{await dl.save({filename:name,data});toastUT('Save exported');return}catch(e){if(e&&e.code==='declined')return}}
  try{const b=new Blob([data],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toastUT('Save exported')}catch(e){toastUT('Export blocked here. Use the copy box instead.')}}
function importSaveText(txt){let o;try{o=JSON.parse(txt)}catch(e){return'That is not a Gridiron save file.'}if(!o||o.app!=='gridiron-retro'||!o.keys)return'That is not a Gridiron save file.';
  try{for(const k of SAVEKEYS())localStorage.removeItem(k);for(const [k,v] of Object.entries(o.keys))if(k.startsWith('gridiron_')&&typeof v==='string')localStorage.setItem(k,v)}catch(e){return'Could not write the save on this device (storage full or blocked).'}
  return null}
function openTransfer(){
  utModal(`<div class="xfer"><h2>Move your save</h2><p>Your franchise, settings and imported teams live on this device. Export them here, then import the file on your phone or in the home screen app.</p>
  <div class="opt"><b>Export from this device</b><div class="row"><button class="btn primary" id="xExp">Download save file</button><button class="btn" id="xShow">Show save code</button></div><textarea id="xCode" class="hidden" readonly></textarea></div>
  <div class="opt"><b>Import onto this device</b><p class="muted">This replaces everything saved here.</p><div class="row"><label class="btn primary" style="display:inline-block">Choose save file<input type="file" id="xFile" accept=".json,application/json" hidden></label></div><textarea id="xPaste" placeholder="Or paste a save code here"></textarea><div class="row"><button class="btn" id="xPasteGo">Import pasted code</button><span class="muted" id="xMsg"></span></div></div></div>`,[['Close',closeModal,'alt']]);
  $('#xExp').onclick=exportSave;
  $('#xShow').onclick=()=>{const t=$('#xCode');t.classList.remove('hidden');t.value=saveBlob();t.focus();t.select();try{navigator.clipboard&&navigator.clipboard.writeText(t.value).then(()=>{$('#xMsg').textContent='Copied.'},()=>{})}catch(e){}};
  const done=err=>{if(err){$('#xMsg').textContent=err;return}closeModal();G=null;loadData();applyData();try{season=load()}catch(e){}renderTitle();setTimeout(()=>toastUT('Save imported'),100)};
  $('#xFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>done(importSaveText(String(r.result)));r.readAsText(f)};
  $('#xPasteGo').onclick=()=>done(importSaveText($('#xPaste').value.trim()));
}
$('#bXfer').onclick=openTransfer;
$('#bBoothAI').onclick=openAudio;
boothBtn();
{const h=$('#instHint');if(h&&!STANDALONE&&/iPhone|iPad|Android/.test(navigator.userAgent))h.classList.remove('hidden')}
function endDemo(){}
const DATA_EXAMPLE={teams:[{id:'1',city:'River City',name:'Otters',abbr:'RCO',color:'#1d6fa5',alternateColor:'#f2c94c'},{id:'2',city:'Hill Valley',name:'Hawks',abbr:'HVH',color:'#7f1d1d',alternateColor:'#e9d8a6'}],
 players:[{name:'Sam Rivera',position:'QB',team:'RCO',number:7,ratings:{throwPower:91,throwAccuracy:88,awareness:84,speed:76}},{name:'Lee Park',position:'WR',team:'RCO',number:11,overall:86},{name:'Kai Moss',position:'RB',team:'HVH',number:22,stats:{rushingYards:1350,rushingTouchdowns:12}},{name:'Ty Grant',position:'DE',team:'HVH',number:94,stats:{sacks:11,tackles:48}}]};
function openData(){show('data');renderData()}
function renderBase(){}
function renderData(){
  $('#dStatus').innerHTML=DATA?`<b>Imported:</b> ${DATA.teams.length} teams, ${DATA.players.length} players, loaded ${new Date(DATA.at).toLocaleDateString()}. ${DATA.teams.length===32?'Franchise mode can use these teams (start a new franchise).':'Franchise needs exactly 32 teams, so it keeps the built-in league.'}`:'Using the built-in fictional league.';
  $('#dClear').disabled=!DATA;renderBase();
}
function doImport(raw){try{const R0=typeof raw==='string'?JSON.parse(raw):raw,addOn=!!(DATA&&R0&&!(R0.teams&&Object.keys(R0.teams).length));const d=importData(R0);if(addOn){const tb=d.players.filter(p=>p.tb);DATA.players=DATA.players.filter(p=>!p.tb).concat(tb);DATA.rev=(DATA.rev||0)+1;CAT=null;try{localStorage.setItem(DKEY,JSON.stringify(DATA))}catch(e){}applyData();renderData();$('#dMsg').textContent=`Added ${tb.length} throwback legends to your league. They show up in packs, the market and the Catalog as Throwback cards.`;return}DATA=d;try{localStorage.setItem(DKEY,JSON.stringify(DATA))}catch(e){$('#dMsg').textContent='Imported, but it was too large to save in this browser. It will last until you reload.'}applyData();renderData();if(!$('#dMsg').textContent)$('#dMsg').textContent=`Imported ${d.teams.length} teams and ${d.players.length} players. New packs, market listings and opponents now use them.`}catch(err){$('#dMsg').textContent='Could not import: '+err.message}}
$('#dImport').onclick=()=>{$('#dMsg').textContent='';doImport($('#dJson').value)};
$('#dFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{$('#dMsg').textContent='';doImport(rd.result)};rd.readAsText(f)};
$('#dExample').onclick=()=>{$('#dJson').value=JSON.stringify(DATA_EXAMPLE,null,2)};
$('#dClear').onclick=()=>{DATA=null;try{localStorage.removeItem(DKEY)}catch(e){}applyData();renderData();$('#dMsg').textContent='Back to the built-in league.'};
$('#bData').onclick=openData;
$('#dataBack').onclick=renderTitle;
loadData();
applyData();
async function autoLeague(){if(location.protocol==='file:')return;const get=async f=>{try{const r=await fetch(f,{cache:'no-cache'});if(!r.ok)return null;const t=await r.text();return t.trim().startsWith('{')?t:null}catch(e){return null}};
  const lg=await get('league.json');if(!lg)return;const tb=null;const fp=lg.length+':'+lg.slice(0,64)+'|'+(tb?tb.length:0);
  if(DATA&&!DATA.auto)return;if(DATA&&DATA.auto===fp)return;
  try{let d=importData(lg);if(tb){const t=importData(Object.assign({},JSON.parse(tb),{teams:d.teams}));d.players=d.players.concat(t.players.filter(p=>p.tb))}d.auto=fp;DATA=d;try{localStorage.setItem(DKEY,JSON.stringify(DATA))}catch(e){}applyData();
    if(!$('#title').classList.contains('hidden'))renderTitle()}catch(e){console.warn('league.json',e)}}
const LEAGUE_P=autoLeague();
renderTitle();