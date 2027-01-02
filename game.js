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
const fullR=(pos,p)=>p.r||(p.r=makeRatings(pos,p.ovr));
const DKEY='gridiron_data_v1';
let DATA=null;
const FICT=TEAM_BASE.map(t=>t.slice());
function loadData(){try{const s=localStorage.getItem(DKEY);DATA=s?JSON.parse(s):null}catch(e){DATA=null}}
function applyData(){TEAM_BASE.length=0;if(DATA&&DATA.teams&&DATA.teams.length>=2)TEAM_BASE.push(...(()=>{const L='BAL CIN CLE PIT,HOU IND JAX TEN,BUF MIA NE NYJ,DEN KC LV LAC,CHI DET GB MIN,ATL CAR NO TB,DAL NYG PHI WSH,ARI LAR SF SEA'.split(',').map(x=>x.split(' ')),W=t=>L.findIndex(x=>x.includes(t.abbr)),all=DATA.teams.length===32&&DATA.teams.every(t=>W(t)>=0);return DATA.teams.map((t,i)=>[t.city,t.name,t.abbr,t.c1,t.c2,t.conf??(all?W(t)>>2:i<16?0:1),t.div??(all?W(t)&3:Math.floor(i/4)%4)])})());else TEAM_BASE.push(...FICT.map(t=>t.slice()));}
const flat=(o,pre='',out={})=>{if(!o||typeof o!=='object')return out;for(const [k,v] of Object.entries(o)){const kk=(pre+k).toLowerCase().replace(/[^a-z0-9]/g,'');if(v&&typeof v==='object'&&!Array.isArray(v))flat(v,kk,out);else if(typeof v==='number'||typeof v==='string'&&v.trim()!==''&&!isNaN(+v))out[kk]=+v}return out};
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
  let tIn=arr(d.teams||d.Teams||d.franchises);if(!tIn.length&&typeof DATA!=='undefined'&&DATA&&DATA.teams)tIn=DATA.teams;const pIn=arr(d.players||d.Players||d.athletes||d.roster),sIn=arr(d.stats||d.statistics||d.playerStats);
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
    const ph0=p.headshot?.href||p.headshot||p.headshotUrl||p.photo||p.image||p.img||p.picture,photo=typeof ph0==='string'&&/^https?:\/\//.test(ph0)?ph0:undefined;
    players.push({name,pos,team,num:+(p.number??p.jersey??p.jerseyNumber??p.uniformNumber)||null,ovr,r,st,ht:parseHt(p.height??p.ht??p.displayHeight)||undefined,photo});
  }
  estimate(players);
  if(teams.length<2)throw new Error('Need at least 2 teams.');if(!players.length)throw new Error('No players with recognizable positions were found.');
  return{teams,players,at:Date.now()};
}
function dataPlayers(team,pos){return DATA?DATA.players.filter(p=>(team==null||p.team===team)&&(pos==null||p.pos===pos)):[]}
let season=null;
const SAVE='gridiron_retro_v2'; // gridiron_player_v1 belongs to the archived player career: leave it alone
function save(){if(save.off||season&&season.car&&CAR.quiet)return;try{localStorage.setItem(SAVE,JSON.stringify(season))}catch(e){}}
/** the saved franchise. A season from before franchises (no .car) is set aside under its own name, not opened */
function load(){try{const t=localStorage.getItem(SAVE),s=t?JSON.parse(t):null;if(s&&!s.car){localStorage.setItem(SAVE+'_old_league',t);return null}return s}catch(e){return null}}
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
  season={v:2,year:year||2026,user:u,teams,qlen,week:0,schedule:makeSchedule(teams),results:[],rec:teams.map(()=>({w:0,l:0,t:0,pf:0,pa:0})),phase:'regular',po:null,poLog:[],champ:null};
  save();
}
const kickStart=()=>Math.random()<.55?35:clamp(Math.round(gauss(28,8)),8,60);
function fgProb(d,k){const pw=typeof k==='number'?k:Rt(k,'pwr'),ac=typeof k==='number'?k:Rt(k,'kac'),big=typeof k==='object'&&pw>=92?6:0,r0=28+(pw-80)*.25+big,r1=45+(pw-80)*.3+big;return clamp(.99-Math.max(0,d-r0)*.009-Math.max(0,d-r1)*.02+(ac-80)*.004,.03,.99)}
function tick(c,s,live){
  const before=c.clock,ev=[];c.clock-=s;
  // live: a play is on, so the clock runs through 2:00 and the warning comes when the play ends
  if((c.q===2||c.q===4)&&before>120&&c.clock<=120&&c.clock>0){if(!live)c.clock=120;ev.push('tmw')}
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
function simDrive(O,D,c,log){const g=driveGen(O,D,c,log);let s=g.next();while(!s.done){const to=s.value.ro>0&&c.dto>0&&(c.q===2||c.q>=4)&&c.clock<=150;if(to)c.dto--;s=g.next(to?'to':'')}return s.value}
/** one drive, a play at a time. It stops after every play with {ro}: the seconds about to run off. Answer 'to' and the defense calls time */
function* driveGen(O,D,c,log){
  let down=1,dist=Math.min(10,100-c.yard),plays=0;const start=c.yard,R=O.roster;
  const L=(s,x)=>{if(log)log.push(Object.assign({ld:c.sO-c.sD,q:c.q,clock:c.clock,down,dist,yard:c.yard,text:s},x||{}))};
  const res=o=>Object.assign({ptsO:0,ptsD:0,ev:null,plays,yards:c.yard-start,next:kickStart(),again:false},o);
  const fg=fgD=>{const K=R.K,p=fgProb(fgD,K);stat(K,'fga');const ev=tick(c,5);if(Math.random()<p){stat(K,'fgm');L(`${nm(K)} ${fgD}-yard field goal is GOOD.`,{k:'fg'});return res({ptsO:3,result:'Field goal',ev:evEnd(ev)})}L(`${nm(K)} ${fgD}-yard field goal is NO GOOD.`,{k:'fg'});return res({result:'Missed field goal',next:Math.max(20,100-(c.yard-7)),ev:evEnd(ev)})};
  const punt=()=>{const P=R.P;const d=Math.round(gauss(46+(P.ovr-75)*.15,6)),land=c.yard+d;let nx;if(land>=100){nx=20;L(`${nm(P)} punts into the end zone, touchback.`,{k:'punt'})}else{const ret=Math.random()<.35?0:Math.max(0,Math.round(gauss(9,6)));nx=clamp(100-land+ret,1,99);L(`${nm(P)} punts ${d} yards${ret?`, returned ${ret} yards`:', fair catch'}.`,{k:'punt'})}const ev=tick(c,ri(6,9));return res({result:'Punt',next:nx,ev:evEnd(ev)})};
  for(let guard=0;guard<60;guard++){
    const lead=c.sO-c.sD,fgD=117-c.yard,late=c.q>=4&&c.clock<=300;
    if((c.q===2||c.q>=4)&&c.clock<=8&&fgD<=56&&(c.q===2||lead>=-3&&lead<=0))return fg(fgD);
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
    const ev=tick(c,pl.time,1);let ro=pl.stop||ev.length?0:runoff(c,lead);
    // they can stop it too, when they are behind late
    if(ro&&c.oto>0&&(c.q===2||c.q>=4)&&c.clock<=100&&(c.q===2||lead<0)){c.oto--;ro=0;L(`Timeout, ${O.city||O.name}.`,{k:'to'})}
    if((yield{ro})==='to'&&ro){ro=0;L('Timeout, your defense.',{k:'to'})}if(ro)ev.push(...tick(c,ro));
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
const recStr=i=>{const r=season.rec[i];return r.w+'-'+r.l+(r.t?'-'+r.t:'')};
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.add('hidden'));$('#'+id).classList.remove('hidden');{const g=id==='game';document.body.classList.toggle('ingame',g);document.documentElement.classList.toggle('ingame',g);try{if(g&&G)SND.crowdOn();else SND.crowdOff()}catch(e){}}if(id!=='game'){const t=$('#tc');if(t){t.classList.add('hidden');tcKey=''}}window.scrollTo(0,0)}
function renderTitle(){const dt=$('#diffT');if(dt){dt.innerHTML=Object.entries(DIFFS).map(([k,d])=>`<option value="${k}"${DIFF===k?' selected':''}>${d.n}</option>`).join('');dt.onchange=e=>setDiff(e.target.value)}const s=load();$('#bCont').classList.toggle('hidden',!s);show('title')}
$('#bNew').onclick=()=>careerSetup();
$('#bCont').onclick=()=>{season=load();if(season){CAR.loaded();renderHub();show('hub')}};
function renderHub(){carHub()}
const MID=26.65;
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
 {n:'PA boot',d:'pa',pa:true,r:{WR1:'comeback',WR3:'flat',TE:'cross',WR2:'go',RB:'block'}},
 {n:'PA deep cross',d:'pa',pa:true,r:{WR1:'go',WR3:'cross',TE:'block',WR2:'post',RB:'flat'}}];
const RUNPLAYS=[{n:'Inside zone',run:'iz'},{n:'Dive',run:'dive'},{n:'Power',run:'power'},{n:'Counter',run:'counter'},{n:'Draw',run:'draw'},{n:'Stretch left',run:'stretchL'},{n:'Stretch right',run:'stretchR'},{n:'Toss left',run:'tossL'},{n:'Toss right',run:'tossR'},{n:'QB sneak',run:'sneak'}];
const FORM={QB:[-5,MID],RB:[-5,MID+2.5],WR1:[-1,7],WR3:[-2,15],TE:[-1.1,MID+TRENCH.LINE.TE],WR2:[-1,46.3],LT:[-1,MID+TRENCH.LINE.LT],LG:[-1,MID+TRENCH.LINE.LG],C:[-1,MID],RG:[-1,MID+TRENCH.LINE.RG],RT:[-1,MID+TRENCH.LINE.RT],
  DE1:[1.2,MID-5.5],DT1:[1.2,MID-1.5],DT2:[1.2,MID+1.5],DE2:[1.2,MID+5.5],LB1:[5,16],LB2:[5,MID],LB3:[5,MID+6.5],CB1:[6,7],CB2:[6,46.3],S1:[13,18],S2:[13,36]};
const OL=['LT','LG','C','RG','RT'];
const DL=['DE1','DT1','DT2','DE2'];
const MV={juke:.35,spin:.45,hurdle:.55,stiff:.5};
const TKT={low:{n:'DIVING LOW',c:'#ffd23f',m:'hurdle',mn:'HURDLE'},high:{n:'CROWD',c:'#ff5a47',m:'spin',mn:'SPIN'},arm:{n:'FROM THE SIDE',c:'#c07bff',m:'stiff',mn:'STIFF ARM'},sq:{n:'HEAD ON',c:'#4fd8ff',m:'juke',mn:'JUKE'}};
const WIND=.45;
const LUNGE=.36;
const PERF_LO=-.12;
const PERF_HI=.30;
const perfWin=th=>{if(!th)return false;const c=G&&G.carrier,d=th.d;let w=0;if(c&&c.p&&d&&d.p)w=clamp((Math.max(Rt(c.p,'agi'),Rt(c.p,'str'))-Rt(d.p,'tak'))*.006,-.08,.18);return th.ttc>=PERF_LO-w*.5&&th.ttc<=PERF_HI+w};
function overlay(html,btns=[],pos='center'){
  
  const ov=$('#ov');ov.className='ov '+pos;ov.innerHTML=`<div class="panel">${html}<div class="ov-btns"></div></div>`;
  const box=ov.querySelector('.ov-btns');for(const [l,fn,cls] of btns){const b=document.createElement('button');b.className='btn '+(cls||'primary');b.textContent=l;b.onclick=fn;box.appendChild(b)}
}
const hideOv=()=>{const a=document.activeElement;if(a&&$('#ov').contains(a))a.blur();$('#ov').className='ov hidden'};
const ovOpen=()=>!$('#ov').classList.contains('hidden');
function toast(t,big){const el=$('#toast');el.className='toast';void el.offsetWidth;el.textContent=t;el.className='toast show'+(big?' big':'')}
const hint=t=>{$('#hint').textContent=t};
const spotTxt=y=>y===50?'50':(y<50?G.userT.abbr+' '+y:G.oppT.abbr+' '+(100-y));
const downTxt=()=>ORD[G.down-1]+' & '+(G.fd>=100?'Goal':(G.fd-G.yard));
const shake=()=>{};
function confetti(){}
function startGame(m){
  const u=season.user,userHome=m.h===u,oppI=userHome?m.a:m.h;
  CAR.begin();
  startMatch({userT:CAR.gameT(u),oppT:CAR.gameT(oppI),userHome,playoff:!!m.playoff,label:m.label,qlen:season.qlen,onEnd:null,m});
}
const DIFFS={rookie:{n:'Rookie',boost:-3,intM:.7,covM:1.2,rush:1.25,sim:-3},pro:{n:'Pro',boost:2,intM:1.15,covM:.95,rush:1,sim:3},allpro:{n:'All-Pro',boost:5,intM:1.6,covM:.78,rush:.85,sim:7},legend:{n:'Legend',boost:8,intM:2,covM:.62,rush:.72,sim:11}};
let DIFF=(()=>{try{return localStorage.getItem('gridiron_diff')||'allpro'}catch(e){return'allpro'}})();
function setDiff(d){DIFF=d;try{localStorage.setItem('gridiron_diff',d)}catch(e){}}
function boostTeam(t,b){if(!b)return t;const n=Object.assign({},t,{roster:{}});for(const [k,p] of Object.entries(t.roster)){const g=ROLEGRP[k],r={};for(const [rk,v] of Object.entries(fullR(g,p)))r[rk]=clamp(v+b,20,99);n.roster[k]=Object.assign({},p,{ovr:clamp(p.ovr+b,20,99),r,spd:clamp((r.spd??p.spd)+(r.spd?0:b),30,99),s:p.s||(p.s={})})}calcRatings(n);return n}
function startMatch(o){try{dfxClose()}catch(e){}hideOv();
  
  audWake();
  const D=o.diff||DIFFS[DIFF]||DIFFS.allpro;if(!o.noBoost)o.oppT=boostTeam(o.oppT,D.boost);
  const qLen=o.qlen*60;
  G={intM:D.intM,covM:D.covM,rushM:D.rush||1,simB:D.sim||0,m:o.m,userT:o.userT,oppT:o.oppT,userHome:o.userHome,playoff:o.playoff,onEnd:o.onEnd,c:{q:1,clock:qLen,qLen},otLen:Math.round(qLen*2/3),
     su:0,so:0,timeouts:3,oto:3,ot:null,phase:'idle',ents:[],engs:[],anim:0,cheer:0,down:0,poss:null,ball:null,carrier:null,mvCD:0};
  G.dplan=defPlan(o.oppT);G.pn=0;
  
  const win=Math.random()<.5;G.openRecv=win?'U':'O';G.poss=G.openRecv;G.yard=kickStart();
  show('game');updateBoard();hint('');
  const away=o.userHome?o.oppT:o.userT,home=o.userHome?o.userT:o.oppT;
  playIntro(()=>{
  
  if(season&&season.car&&!G.prac&&!o.onEnd&&o.m)return overlay(`<h2>${esc(away.city)} at ${esc(home.city)}</h2>`,[['Kick off',nextDrive]],'low');
  overlay(`<p class="kicker">${esc(o.label)}${G.playoff?', playoffs':''}</p><h2>${esc((away.city+' '+away.name).trim())} at ${esc((home.city+' '+home.name).trim())}</h2><p>${o.oppT.off?`Their overall: offense ${o.oppT.off}, defense ${o.oppT.def}. Yours: ${o.userT.off} and ${o.userT.def}.`:''}</p><p>${win?'You won the toss and will receive.':'They won the toss and will receive.'}</p>`,[['Kick off',nextDrive]],'low');
  });
}
function updateBoard(){if(G)CALLS.bug()}
function nextDrive(){if(!G)return;if(G.poss==='O')oppDrive();else userDrive()}
function endPossession(who,r){
  
  if(G.ot){G.ot[who]=true;if(G.ot.U&&G.ot.O&&G.su!==G.so)return endGame()}
  G.down=0;G.ents=[];G.engs=[];G.huddle=0;G.ddx='';G.c.run=false;G.c.due=G.c.untimed=0;G.phase='idle';CALLS.bar();CALLS.noGain();
  if(r.ev==='half'){G.poss=G.openRecv==='U'?'O':'U';G.yard=kickStart();G.c.q=3;G.c.clock=G.c.qLen;G.timeouts=G.oto=3;updateBoard();
    return overlay(`<h3>Halftime</h3><p class="big">${G.userT.abbr} ${G.su} - ${G.so} ${G.oppT.abbr}</p><p>${G.poss==='U'?'You receive the second-half kickoff.':'They receive the second-half kickoff.'}</p>`,[['Start 2nd half',nextDrive]])}
  if(r.ev==='end'){
    if(G.su!==G.so)return endGame();
    if(!G.ot){G.ot={U:false,O:false};G.c.q=5;G.c.clock=G.otLen;G.timeouts=G.oto=2;G.poss=Math.random()<.5?'U':'O';G.yard=kickStart();updateBoard();
      return overlay(`<h3>Overtime</h3><p>Tied at ${G.su}. Both teams get a possession, then the next score wins.</p><p>${G.poss==='U'?'You receive.':'They receive.'}</p>`,[['Start overtime',nextDrive]])}
    if(G.playoff){G.c.q++;G.c.clock=G.otLen;G.poss=who==='U'?'O':'U';G.yard=r.next;updateBoard();return overlay('<h3>Still tied</h3><p>Another overtime period.</p>',[['Continue',nextDrive]])}
    return endGame();
  }
  G.poss=r.again?who:(who==='U'?'O':'U');G.yard=r.next;nextDrive();
}
function oppDrive(){
  
  G.ents=[];G.engs=[];G.carrier=null;G.ball=null;G.phase='idle';hint('');updateBoard();
  const c={yard:G.yard,q:G.c.q,clock:G.c.clock,qLen:G.c.qLen,sO:G.so,sD:G.su,dto:0,oto:G.oto},log=[],O=G.oppT;
  dfxStart({log,c,gen:driveGen(Object.assign({},O,{off:O.off+(G.simB||0)}),G.userT,c,log),c0:{yard:G.yard},done:r=>endPossession('O',r)});
}
const DFX_BIG={sack:'SACK!',int:'PICKED OFF!',pick6:'PICK SIX!',fum:'FUMBLE!',safety:'SAFETY!',tod:'STOPPED!'};
const DFX_TAG={run:['RUN','#4fd8ff'],pass:['PASS','#6cff8a'],inc:['INCOMPLETE','#9aa3c0'],sack:['SACK','#ffd23f'],int:['INTERCEPTION','#ffd23f'],fum:['FUMBLE','#ffd23f'],pen:['FLAG','#ffd23f'],fg:['FIELD GOAL','#c07bff'],punt:['PUNT','#9aa3c0'],xp:['EXTRA POINT','#c07bff'],td:['TOUCHDOWN','#ff5a47'],pick6:['PICK SIX','#ffd23f'],safety:['SAFETY','#ffd23f'],tod:['4TH DOWN STOP','#ffd23f'],info:['','#9aa3c0'],to:['TIMEOUT','#ff5a47']};
let DFX=null;
function dfxStart(o){
  hideOv();
  let el=$('#dfx');if(!el){el=document.createElement('div');el.id='dfx';$('#stage').appendChild(el)}
  DFX=Object.assign(o,{i:-1,ball:o.c0.yard});const O=G.oppT,U=G.userT;
  el.innerHTML=`<div class="dv" style="--o1:${O.c1};--u1:${U.c1}"><canvas id="dfField" width="1280" height="150"></canvas><div class="df-card" id="dfCard"></div>
    <div class="df-btns"><button class="df-b" id="dfSim">Skip drive</button><button class="df-b df-to" id="dfTO" hidden></button><button class="df-b df-go" id="dfNext">Next play</button></div></div>`;
  el.className='on';
  el.onclick=e=>{if(e.target.closest('#dfSim'))return dfxSkip();if(e.target.closest('#dfTO'))return dfxCall();if(e.timeStamp-(DFX.at||0)<220)return;DFX.at=e.timeStamp;dfxNext()};
  dfxField();dfxCard({k:'info',text:`${O.city} ball at the ${dfxSpot(o.c0.yard)}.`,pre:{down:1,dist:Math.min(10,100-o.c0.yard),yard:o.c0.yard}});dfxClock();
}
/** put the real clock on the scorebug, and offer a timeout whenever one would save time */
function dfxClock(){const D=DFX;if(!D)return;const c=D.c;G.c.q=c.q;G.c.clock=Math.max(0,c.clock);G.c.run=D.ro>0;G.oto=c.oto;const e=D.cur&&D.cur.pre;G.ddx=D.ended||!e?'':`${ORD[e.down-1]} & ${e.yard+e.dist>=100?'Goal':e.dist}`;updateBoard();
  const b=$('#dfTO'),on=!D.ended&&D.ro>0&&G.timeouts>0&&D.i>=D.log.length-1;if(b){b.hidden=!on;b.textContent=`Timeout (${G.timeouts})`;b.classList.toggle('hot',CLK.ends(c)&&c.clock<=150)}}
function dfxCall(){const D=DFX;if(!D||D.ended||!(D.ro>0)||G.timeouts<=0)return;G.timeouts--;D.use='to';D.ro=0;try{SND.whistle()}catch(_){}dfxClock()}
const dfxSpot=y=>y===50?'50':y<50?G.oppT.abbr+' '+y:G.userT.abbr+' '+(100-y);
function dfxField(){const cv=$('#dfField');if(!cv||!DFX)return;const g=cv.getContext('2d'),W=1280,H=150,X=y=>W-96-clamp(y,0,100)*(W-192)/100,e=DFX.cur,pre=e&&e.pre;g.clearRect(0,0,W,H);
 for(let i=0;i<20;i++){g.fillStyle=i%2?'#2c4a22':'#31522a';g.fillRect(96+i*(W-192)/20,0,(W-192)/20+1,H)}g.fillStyle=G.userT.c1;g.fillRect(0,0,96,H);g.fillStyle=G.oppT.c1;g.fillRect(W-96,0,96,H);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.font='800 44px "Saira Condensed",sans-serif';for(const[x,t,r]of[[48,G.userT.abbr,-1],[W-48,G.oppT.abbr,1]]){g.save();g.translate(x,H/2);g.rotate(r*Math.PI/2);g.fillText(t,0,2);g.restore()}
 g.fillStyle='rgba(255,255,255,.5)';for(let y=0;y<=100;y+=5)g.fillRect(X(y)-1,0,y%10?1:2,H);g.fillStyle='rgba(255,255,255,.62)';g.font='700 26px "Saira Condensed",sans-serif';for(let y=10;y<100;y+=10)g.fillText(String(y<=50?y:100-y),X(y),H-22);
 if(pre&&!e.end){g.fillStyle='#3f8cff';g.fillRect(X(pre.yard)-2,0,4,H);if(pre.yard+pre.dist<100){g.fillStyle='#ffc93f';g.fillRect(X(pre.yard+pre.dist)-2,0,4,H)}}const bx=X(DFX.ball);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(bx,H/2+9,20,6,0,0,7);g.fill();g.fillStyle='#7a3a1c';g.beginPath();g.ellipse(bx,H/2,21,12,0,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.moveTo(bx-8,H/2);g.lineTo(bx+8,H/2);g.stroke()}
function dfxBallTo(y,ms=420){const y0=DFX.ball,t0=performance.now();const f=()=>{if(!DFX)return;const k=Math.min(1,(performance.now()-t0)/ms);DFX.ball=y0+(y-y0)*(1-(1-k)*(1-k));dfxField();if(k<1)requestAnimationFrame(f)};f()}
function dfxCard(e,first){const el=$('#dfCard');if(!el)return;DFX.cur=e;const k=e.k||'info',tg=DFX_TAG[k]||DFX_TAG.info,pre=e.pre,mine=e.dp&&k!=='pen',big=!!DFX_BIG[k];
  const yd=e.y!=null&&['run','pass','sack','td'].includes(k)?`<div class="df-yd ${e.y>0?'bad':'good'}">${e.y>0?'+':''}${e.y}<small>yds</small></div>`:'';
  const dn=pre?`<div class="df-dn">${ORD[pre.down-1]||''} &amp; ${pre.yard+pre.dist>=100?'GOAL':pre.dist}<small>${dfxSpot(pre.yard)}</small></div>`:'';
  const who=mine?`<div class="df-me"><span class="jn">${esc(String(e.dp.num??''))}</span><div><small>${k==='int'?'PICK BY':k==='sack'?'SACK BY':k==='fum'?'FORCED BY':'STOP BY'}</small><b>${esc(lastNameOf(e.dp.name))}</b><em>${esc(e.dp.pos||'')} </em></div></div>`:'';
  el.className='df-card'+(big?' big':'');void el.offsetWidth;el.classList.add('in');
  el.innerHTML=`<div class="df-l">${tg[0]?`<span class="df-tag" style="--t:${tg[1]}">${tg[0]}</span>`:''}${dn}</div><div class="df-mid">${yd}<p>${esc(e.text||'')}</p></div>${who}`;
}
/** play the next snap of their drive. Nothing is decided before you see it, so a timeout really does change what comes next */
function dfxStep(){const D=DFX,s=D.gen.next(D.use||'');D.use='';if(s.done){D.r=s.value;D.ro=0;return false}D.ro=s.value.ro;return true}
function dfxNext(){const D=DFX;if(!D)return;if(D.ended){const r=D.r;dfxClose();return D.done(r)}
  if(D.i>=D.log.length-1&&!D.r)dfxStep();if(D.i>=D.log.length-1)return dfxEnd();
  const e=D.log[++D.i];dfxCard(e);dfxClock();const pre=e.pre;
  if(pre){let y=pre.yard;if(['run','pass','sack','pen'].includes(e.k))y=clamp(pre.yard+(e.y||0),0,100);else if(e.k==='int'||e.k==='fum'||e.k==='pick6')y=clamp(pre.yard+(e.air||0),0,100);dfxBallTo(y)}
  if(e.k==='td'){dfxBallTo(100);SND.bad(.8,1.2)}else if(DFX_BIG[e.k]&&e.dp&&!e.prevBig)try{SND.crunch(true);SND.good(1)}catch(_){}}
/** straight to the result. Your sideline still uses its timeouts if you are chasing the game */
function dfxSkip(){const D=DFX;if(!D)return;if(D.ended)return dfxNext();while(!D.r){if(D.ro>0&&!D.use&&G.timeouts>0&&D.c.q>=4&&D.c.clock<=150&&G.su<=G.so){G.timeouts--;D.use='to'}dfxStep()}D.i=D.log.length-1;dfxEnd()}
function dfxEnd(){const D=DFX,r=D.r,O=G.oppT;D.ended=1;G.so+=r.ptsO;G.su+=r.ptsD;D.cur=null;dfxClock();driveSound(r);
  const head=r.ptsO>=6?'Touchdown, '+O.name:r.ptsO===3?'Field goal, '+O.name:r.ptsD===7?'Pick six for your defense':r.ptsD===2?'Safety for your defense':r.result,bad=r.ptsO>0,good=r.ptsD>0||/Interception|Fumble|downs|Pick|Safety|Missed/.test(r.result||''),el=$('#dfCard');
  if(el){el.className='df-card end '+(bad?'bad':good?'good':'');el.innerHTML=`<div class="df-endh">${esc(head)}</div><div class="df-ends">${r.plays} plays, ${r.yards} yards</div>`}
  const nx=$('#dfNext');if(nx)nx.textContent=r.ev||bad||r.again?'Continue':'Take the field';const sm=$('#dfSim');if(sm)sm.style.visibility='hidden'}
function dfxClose(){const el=$('#dfx');if(el){el.className='';el.innerHTML=''}DFX=null;if(G)G.ddx=''}
function userDrive(){G.down=1;G.fd=Math.min(G.yard+10,100);G.twoPt=false;G.c.run=false;preSnap();}
const canTime=()=>!!G&&G.c.run&&G.timeouts>0&&G.poss==='U'&&!G.twoPt&&['dead','pre','set'].includes(G.phase)&&!ovOpen();
/** one tap and the clock stops where it was when the play ended, less the time you stood at the line */
function callTimeout(){if(!canTime())return;const c=G.c;G.timeouts--;c.run=false;c.clock=Math.min(c.qLen,c.clock+(G.spent||0));G.spent=0;if(G.huddle>0)G.huddle=0;c.pc=0;updateBoard();try{SND.whistle()}catch(_){}tcKey=''}
function preSnap(){
  hideOv();CALLS.bar();
  
  
  G.dcall=defCall();G.dblitz=Math.random()<.5;
  G.phase='pre';G.ball=null;G.carrier=null;G.result=null;G.engs=[];G.mv=null;G.tk=null;G.celeb=null;G.forceInc=false;G.play=null;
  setupFormation();alignShell();hint('');
  
  // the walk back to the line: if the clock is running you watch the huddle come off it
  const c=G.c,lead=G.su-G.so;G.spent=0;c.pc=CLK.LINE;
  if(c.run&&c.q>=4&&lead>0&&c.clock<=120&&G.oto>0){G.oto--;c.run=false;toast(`${G.oppT.abbr} timeout`)}
  G.huddle=CLK.huddle(c,lead);const hurry=CLK.ends(c)&&c.clock<=120;G.beat=G.twoPt?.5:hurry?.7:G.huddle?1.5:1.1;G.hRate=G.huddle/Math.max(.2,G.beat-.1);updateBoard();
  // too little time to get lined up, and a timeout in your pocket: ask
  if(G.huddle&&G.timeouts>0&&CLK.ends(c)&&c.clock<=12&&!(c.q>=4&&lead>0)){const left=CALLS.time(c.clock);overlay(`<div class="dcard"><h3>${left} left, clock running</h3><div class="dcard-b" id="dcb"></div></div>`,[],'center');
    const add=(t,f,k)=>{const b=document.createElement('button');b.className='btn '+k;b.innerHTML=t;b.onclick=f;$('#dcb').appendChild(b)};add(`Timeout<small>${G.timeouts} left</small>`,()=>{hideOv();callTimeout()},'primary');add('Hurry to the line',()=>{hideOv()},'')}
}
/** time passes. Called every frame with real seconds; menus and prompts stop it */
function clockStep(t){if(!G||G.prac||DFX)return;const c=G.c,ph=G.phase;
  if(['live','air','run','tackle'].includes(ph)){if(!G.twoPt){CLK.burn(c,t,1);CALLS.bug()}return}
  if(ph==='dead'){if(c.run){CLK.burn(c,t,1);CALLS.bug()}return}
  if(ph!=='pre'&&ph!=='set'||ovOpen())return;
  if(ph==='pre'){G.beat-=t;if(c.run&&G.huddle>0){const s=Math.min(G.huddle,t*G.hRate);G.huddle-=s;if(G.huddle<.01)G.huddle=0;const was=c.clock;if(tmw(CLK.burn(c,s)))G.huddle=0;G.spent+=was-c.clock;if(c.clock<=0&&periodOver())return;CALLS.bug()}if(G.beat<=0&&!(c.run&&G.huddle>0)){G.huddle=0;ctxOpen()}return}
  if(c.run){if(tmw(CLK.burn(c,t))){CALLS.bug();return}if(c.clock<=0&&periodOver())return;c.pc-=t;if(c.pc<=0)delayGame();CALLS.bug()}}
const tmw=e=>{if(e!=='tmw')return false;toast('Two-minute warning');tcKey='';return true};
/** tap through the walk back to the line */
function hustle(){if(!G||G.phase!=='pre'||ovOpen()||!(G.beat>0))return;G.beat=0;G.hRate=1e4}
/** 0:00 with no play on. True when your drive is over */
function periodOver(){const c=G.c,e=CLK.over(c);if(!e)return false;G.huddle=0;tcKey='';try{SND.buzzer()}catch(_){}
  if(e==='q'){c.pc=CLK.LINE;G.spent=0;toast(`End of the ${c.q===2?'1st':'3rd'} quarter`);updateBoard();return false}
  updateBoard();endPossession('U',{ev:e,next:kickStart()});return true}
function delayGame(){const i=G.called;G.c.run=false;G.c.pc=CLK.LINE;G.yard=Math.max(1,G.yard-5);toast('Delay of game, 5 yards');setupFormation();alignShell();CALLS.use(i||0);updateBoard()}
function ctxOpen(){
  if(!G)return;if(G.twoPt)return CALLS.open();
  G.phase='pre';
  const fgD=117-G.yard,lead=G.su-G.so,q=G.c.q,eff=G.c.clock,endHalf=(q===2||q>=4),
    fgOk=fgD<=58,fgP=Math.round(fgProb(fgD,G.userT.roster.K)*100),fgB=[`Field goal (${fgD})<small></small>`,()=>{hideOv();doFG(fgD)}],
    sit=`${downTxt()} · ${spotTxt(G.yard)}`,
    toB=[];
  let title='',btns=null;
  if(q>=4&&lead>0&&eff<=120&&G.down<4){title='Run out the clock?';toB.length=0;btns=[['Kneel',()=>{hideOv();doKneel()}],['Keep playing',()=>CALLS.open(),'alt']]}
  else if(endHalf&&fgOk&&eff<=30&&(q===2||lead>=-3)){title=q===2?'End of the half':'Game on the line';btns=[fgB,['Keep playing',()=>CALLS.open(),'alt']]}
  else if(G.down===4){title='4th down';btns=[['Punt',()=>{hideOv();doPunt()}]];if(fgOk)btns.push(fgB);btns.push(['Go for it',()=>CALLS.open(),'alt'])}
  if(!btns)return CALLS.open();
  const run='';
  overlay(`<div class="dcard"><h3>${title}</h3><p class="dsit">${sit}</p>${run}<div class="dcard-b" id="dcb"></div></div>`,[],'center');
  const box=$('#dcb');for(const [l,fn,cls] of [...btns,...toB]){const b=document.createElement('button');b.className='btn '+(cls==='alt'?'':cls==='dto'?'dto':'primary');b.innerHTML=l;b.onclick=fn;box.appendChild(b)}
  try{syncTouch()}catch(_){}
}
const ROLEGRP=Object.fromEntries(POS.map(p=>[p[0],p[1]]));
function mkE(role,side,p,L){const f=FORM[role];const x=side==='D'?Math.min(119.5,L+f[0]):L+f[0];const g=ROLEGRP[role]; fullR(g,p);return{role,side,p,x,y:f[1],vx:0,vy:0,homeX:x,homeY:f[1],spd:runV(Rt(p,'spd')),skin:p.skin,dist:0,down:0,stun:0,face:side==='O'?1:-1,hist:[],eng:null,catchT:0,throwT:0,moveT:0,tryCD:0,z:0,rot:0,dive:0}}
function setupFormation(){
  const L=10+G.yard;G.los=L;const E=[],R={};
  for(const k of OFFK){const e=mkE(k,'O',G.userT.roster[k],L);E.push(e);R[k]=e}
  for(const k of DEFK){const e=mkE(k,'D',G.oppT.roster[k],L);E.push(e);R[k]=e}
  G.ents=E;G.R=R;G.qb=R.QB;
}
function setRoute(e,rt){
  e.brkT=null;
  const m=e.homeY<MID?1:-1;e.wps=ROUTES[rt].map(([a,b])=>({x:Math.min(118.5,e.x+a),y:clamp(e.y+b*m,1.2,52.1)}));e.route=rt
  e.wi=0;e.brk=0;e.pblock=false;
}
// put the front where it belongs and give every rusher his lane
function lineUp(){const t=G.play&&G.play.src&&G.play.src.r?!G.R.TE.wps:true;G.tr=TRENCH.world({R:G.R,qb:G.qb,los:G.los,mid:MID,rate:(e,k)=>Rt(e.p,k)});
  const ru=rushers();TRENCH.front(G.tr,{rush:ru.length>=3?ru:DL,te:true,mike:G.rp.mike,stunt:G.rp.stunt})}
function choosePlay(kind,p){
  hideOv();setupFormation();
  G.play={kind,name:kind==='pass'?p.n:RUNPLAYS.find(r=>r.run===p).n,run:kind==='run'?p:null,rec:null,rusher:null,startYard:G.yard,src:p,pa:kind==='pass'&&!!p.pa};
  if(kind==='pass'){for(const k of RCV){const rt=p.r[k],e=G.R[k];if(rt==='mesh'){e.mesh=true;e.pblock=false}else if(!rt||rt==='block')e.pblock=true;else setRoute(e,rt)}}
  if(kind==='run'&&p==='sneak'){G.qb.x=G.los-1.3;G.qb.homeX=G.qb.x}
  G.rp=rushPlan();assignDefense();alignShell();lineUp();G.phase='set';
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
  else if(call==='c2'){Z(R.CB1,5,8);Z(R.CB2,5,45.3);Z(R.S1,17,15,true);Z(R.S2,17,38.3,true);Z(R.LB1,8,18);Z(R.LB2,8,MID);Z(R.LB3,8,35)}
  else{Z(R.CB1,15,9,true);Z(R.CB2,15,44.3,true);Z(R.S2,19,MID,true);Z(R.S1,6,12);Z(R.LB1,7,20);Z(R.LB2,7,MID+2);Z(R.LB3,6,41)}
  if(RP.drop&&G.play.kind==='pass'){R[RP.drop].rush=false;Z(R[RP.drop],4.5,MID+(RP.drop==='DT1'?-1.5:1.5))}
  G.play.read=null;for(const k of DEFK){const e=R[k];e.bite=0;if(e.rush||DL.includes(k))continue;
    if(G.play.pa){const base=k.startsWith('LB')?.8:k.startsWith('S')?.55:.18;e.bite=clamp(base*(.55+(92-Rt(e.p,'cov'))*.03),0,1.2)}
}
  for(const k of DEFK){const e=R[k];e.react=(.1+(99-Rt(e.p,'cov'))*.004)*G.covM;e.laneTried=false;e.readT=DL.includes(k)?0:e.asg.t==='man'?.55:k.startsWith('LB')?.22:.38;if(e.rush)e.readT=0}
}
const canSpike=()=>!!G&&G.phase==='set'&&G.c.run&&CLK.ends(G.c)&&G.c.clock<=75&&G.down<4&&!G.twoPt&&!(G.c.q>=4&&G.su>G.so);
/** snap it and throw it at the grass: one second and a down */
function doSpike(){if(!canSpike())return;const c=G.c;CLK.burn(c,1,1);c.due=0;c.run=false;G.down++;try{SND.whistle(true)}catch(_){}tcKey='';if(c.clock<=0){if(periodOver())return}c.pc=CLK.LINE;ctxOpen();updateBoard()}
function snap(){
  
  if(!G||G.phase!=='set')return;PLAYS.snap();G.pn=(G.pn||0)+1;
  CALLS.bar();CALLS.noGain();G.c.run=!G.twoPt;G.c.pc=0;G.spent=0;
  G.phase='live';G.t=0;G.snapN=(G.snapN||0)+1;G.tokD=null;G.tokCD=0;G.whiffT=0;G.qb.hasBall=true;G.gaps=null;G.mv=null;G.mvCD=0;G.inOpen=false;
  assignDefense();
  const R=G.R,pass=G.play.kind==='pass';
  const pair=(o,d)=>{const e={o,d,cx:(o.x+d.x)/2,cy:(o.y+d.y)/2,pass,chk:.3,dbl:null};o.eng=e;d.eng=e;G.engs.push(e);return e};
  G.engs=[];if(!pass){G.tr=null;pair(R.LT,R.DE1);pair(R.LG,R.DT1);pair(R.RG,R.DT2);pair(R.RT,R.DE2)}
  if(pass){const stay=['TE','RB'].filter(k=>R[k].pblock);TRENCH.start(G.tr,{rush:rushers(),stay,hard:(G.rushM||1)*1.22});if(G.play.pa&&R.RB.pblock)R.RB.busy=true;
    const pl=G.play,quick=['Slant flat','Smash','Stick','HB screen','Bubble screen'].includes(pl.name);
    G.dropX=G.los-(quick?6.5:pl.pa?8.5:8);G.dropT=quick?.6:pl.pa?1.25:1.0;G.dropV=Math.abs(G.dropX-G.qb.x)/G.dropT*1.12;G.look=null;G.wind=null;G.pumped=0;G.qbHit=null;
    }else{const r=G.play.run;G.play.handT={sneak:.12,iz:.38,counter:.5,dive:.22,power:.42,draw:.85,stretchL:.34,stretchR:.34}[r]||.3;makeGaps()}
  
  hint('');
  {SND.snap()}
}
function routeBreak(e){for(const d of G.ents){if(d.side!=='D'||d.down>0||d.rush)continue;const a=d.asg,man=a&&a.t==='man'&&a.r===e;if(!man&&!(a&&a.t==='zone'&&dist(d,e)<4))continue;
  let t=clamp(.04+(Rt(e.p,'rte')-Rt(d.p,'cov'))*.015,0,.55)*(G.covM||1);if(!man)t*=.5;if(t>.04){d.stumT=t;}}}
function moveTo(e,tx,ty,spd,dt){const dx=tx-e.x,dy=ty-e.y,d=Math.hypot(dx,dy);if(d<.0015){e.vx=e.vy=0;return}let s=Math.min(spd,d/dt);
  // a defender settling on a spot brakes into it instead of stopping dead
  if(e.side==='D'&&!e.eng&&G.phase!=='run'&&!(e.dive>0)){const mvd=e.ptx==null?9:Math.hypot(tx-e.ptx,ty-e.pty)/dt;e.ptx=tx;e.pty=ty;if(mvd<2.5)s=Math.min(s,Math.sqrt(26*d)+mvd)}
  // men have weight: closing in on somebody, he steers, he does not teleport left and right
  if(d<=1.3&&e.side==='D'&&!e.eng&&!(e.dive>0)&&spd>3){const kq=1-Math.exp(-dt*13),s2=Math.min(spd,s,d*11+1.2);e.vx+=(dx/d*s2-e.vx)*kq;e.vy+=(dy/d*s2-e.vy)*kq;e.x+=e.vx*dt;e.y+=e.vy*dt;return}
  if(d>1.3&&spd>3&&!e.eng){const kq=1-Math.exp(-dt*9);e.vx+=(dx/d*s-e.vx)*kq;e.vy+=(dy/d*s-e.vy)*kq}else{e.vx=dx/d*s;e.vy=dy/d*s}e.x+=e.vx*dt;e.y+=e.vy*dt}
function pursue(d,c,dt,spd){const tau=clamp(.42-rf(Rt(d.p,'cov'))*.2-rf(Rt(d.p,'spd'))*.08,.12,.42);d.svx=(d.svx??c.vx)+(c.vx-(d.svx??c.vx))*Math.min(1,dt/tau);d.svy=(d.svy??c.vy)+(c.vy-(d.svy??c.vy))*Math.min(1,dt/tau);const lead=clamp(dist(d,c)/spd,0,1.3)*.8;let tx=c.x+d.svx*lead,ty=c.y+d.svy*lead;if(d.x>c.x+2)tx=Math.max(tx,c.x+.5);moveTo(d,tx,clamp(ty,.5,52.8),spd,dt)}
function chase(d,c,dt,sp){
  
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
  if(e.wi<e.wps.length){const w=e.wps[e.wi];moveTo(e,w.x,w.y,sp,dt);if(e.wps.length===1&&!e.stemB&&e.side==='O'&&G.phase==='live'&&e.dist>=9){e.stemB=1;routeBreak(e)}if(Math.hypot(w.x-e.x,w.y-e.y)<.45){e.wi++;e.brk=.14;e.brkT=G.t;if(e.side==='O'&&G.phase==='live')routeBreak(e)}}else{const v=Math.hypot(e.vx,e.vy);let vx=0,vy=0;if(v>.1&&!STOPR.has(e.route)){vx=e.vx/v*sp;vy=e.vy/v*sp}e.vx=vx;e.vy=vy;e.x=Math.min(119,e.x+vx*dt);e.y=clamp(e.y+vy*dt,.8,52.5)}
}
const freeRushers=()=>G.ents.filter(d=>d.side==='D'&&d.rush&&!d.eng&&d.down<=0);
function shed(e){e.done=true;e.d.eng=null;e.o.eng=null;if(e.dbl)e.dbl.eng=null;e.d.moveT=.25;e.o.stun=.4;if(!e.pass)e.d.readT=0;}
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
      if(e.winAt==null){const diff=Rt(o.p,'pbk')-Rt(d.p,'prs');e.winAt=clamp((3.5+diff*.07+rnd(-.7,.5)-(0)+(e.dbl?1.5:0))*(G.rushM||1),1.8,7);e.t=0}
      e.t+=dt;const pr=e.t/e.winAt;
      let push=(pr<.7?-.15:.25+(pr-.7)*1.2)+(Rt(d.p,'prs')-Rt(o.p,'pbk'))*.004;if(e.dbl)push-=.3;
      if(e.t>=e.winAt){shed(e);if(d.stun>0)d.stun=0;continue}
      const dx=tx-e.cx,dy=ty-e.cy,dd=Math.hypot(dx,dy)||1;e.cx+=dx/dd*push*dt;e.cy+=dy/dd*push*dt;
      ux=q.x-e.cx;uy=q.y-e.cy;if(Math.hypot(ux,uy)<1.2&&q.hasBall){shed(e);continue}
    }else{const c=G.carrier||G.R.RB,gp=openGapNear(e.cy);if(gp){e.gap=gp;const sg=e.sgG===gp?e.sg:(e.sgG=gp,e.sg=Math.sign(e.cy-gp.y)||(o.homeY<gp.y?-1:1)),push=Math.max(.2,.6+(Rt(o.p,'rbk')-Rt(d.p,'str'))*.02);if(Math.abs(e.cy-gp.y)<3.4)e.cy+=sg*push*(2.6)*dt;e.cx+=push*.35*dt;ux=-.4;uy=-sg}else{e.gap=null;let dx=e.cx-c.x+1.5,dy=e.cy-c.y;const dd=Math.hypot(dx,dy)||1;const push=.3+(Rt(o.p,'rbk')-Rt(d.p,'str'))*.03+Math.sin(G.t*4.1+o.homeY*3)*.3;e.cx+=dx/dd*push*dt;e.cy+=dy/dd*push*dt*.7;ux=-dx;uy=-dy}}
    {const ul=Math.hypot(ux,uy)||1;ux/=ul;uy/=ul;const w0=Math.hypot(d.x-o.x,d.y-o.y)||1;if(e.ux==null){e.ux=(o.x-d.x)/w0;e.uy=(o.y-d.y)/w0}const k=1-Math.exp(-5*dt);e.ux+=(ux-e.ux)*k;e.uy+=(uy-e.uy)*k;const l=Math.hypot(e.ux,e.uy)||1;if(l<.05){e.ux=ux;e.uy=uy}else{ux=e.ux/l;uy=e.uy/l}}
    const ox=e.cx+ux*.5,oy=e.cy+uy*.5,qx=e.cx-ux*.5,qy=e.cy-uy*.5;
    e.age=(e.age||0)+dt;const kk=1-Math.exp(-(e.age<.5?7+e.age*22:20)*dt),ks=1-Math.exp(-16*dt);for(const[m,tx,ty]of[[o,ox,oy],[d,qx,qy]]){const x0=m.x,y0=m.y;m.x+=(tx-x0)*kk;m.y+=(ty-y0)*kk;m.vx+=((m.x-x0)/dt-m.vx)*ks;m.vy+=((m.y-y0)/dt-m.vy)*ks}
    o.face=ux<0?1:-1;d.face=ux<0?-1:1;
    if(e.dbl){const b=e.dbl,sg=Math.sign((b.homeY-d.y)*ux-0)||1,bx=d.x+(ox-d.x)*.62-Math.abs(uy)*.1,by=d.y+(oy-d.y)*.62+(Math.sign(b.homeY-o.homeY)||1)*.82,x0=b.x,y0=b.y,k=1-Math.exp(-9*dt);b.x+=(bx-x0)*k;b.y+=(by-y0)*k;b.vx=(b.x-x0)/dt;b.vy=(b.y-y0)/dt;b.face=o.face}
    e.chk-=dt;if(e.chk<=0&&!e.pass){e.chk=.3;let p=e.pass?0:(.085+(Rt(d.p,'str')-Rt(o.p,'rbk'))*.004+G.t*.03)*(e.gap?.35:1.15);if(e.dbl)p*=.6;if(Math.random()<p)shed(e)}
  }
  G.engs=G.engs.filter(e=>!e.done);
}
function pickupBlocks(dt){
  for(const b of G.ents){
    if(b.side!=='O'||!b.pblock||b.eng||b.down>0||b.stun>0||G.tr&&b.role[0]!=='W')continue;
    if(b.role[0]==='W'){const d=nearest(G.ents.filter(o=>o.side==='D'&&!o.eng&&!o.rush&&o.down<=0),b);if(d&&dist(d,b)<9){moveTo(b,d.x-.6,d.y,b.spd*.7,dt);if(dist(b,d)<1.05){const e={o:b,d,cx:(b.x+d.x)/2,cy:(b.y+d.y)/2,pass:true,chk:.3};b.eng=e;d.eng=e;G.engs.push(e)}}continue}
    if(b.role==='RB'&&G.play.pa&&G.t<.65)continue;
    const fr=freeRushers().filter(d=>!d.claimed||d.claimed===b);const d=nearest(fr,G.qb);
    if(d&&dist(d,G.qb)<7){d.claimed=b;moveTo(b,(d.x+G.qb.x*2)/3,(d.y+G.qb.y*2)/3,b.spd*.9,dt);if(dist(b,d)<1.05){const e={o:b,d,cx:(b.x+d.x)/2,cy:(b.y+d.y)/2,pass:true,chk:.3};b.eng=e;d.eng=e;G.engs.push(e);}}else moveTo(b,G.qb.x+1.6,G.qb.y+(b.homeY>MID?2:-2),b.spd*.6,dt);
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
  if(G.phase==='air'&&G.airT>d.react&&Math.hypot(d.x-G.ball.x1,d.y-G.ball.y1)<11){const b=G.ball,D=Math.hypot(d.x-b.x1,d.y-b.y1);if(D>2.6)moveTo(d,b.x1,b.y1,sp,dt);else{const s=d.pbS||(d.pbS=d.y>=b.y1?1:-1);moveTo(d,b.x1-.5,b.y1+s*.62,sp,dt)}return}
  if(a.t==='man'){const r=a.r;if(r.pblock||!r.wps&&r!==G.carrier){moveTo(d,L+4,r.y,sp*.6,dt);return}
    if(a.rel===undefined){const ed=(Rt(r.p,'rte')-Rt(d.p,'cov'))*.6+(Rt(r.p,'spd')-Rt(d.p,'spd'))*.4;a.rel=Math.random()<clamp(.2+ed*.012,.08,.55)?1.2+Math.random()*.5:0}
    const relB=a.rel&&G.t<a.rel?.55:0;
    const edg=(Rt(r.p,'rte')-Rt(d.p,'cov'))*.6+(Rt(r.p,'spd')-Rt(d.p,'spd'))*.4;const lag=(clamp(.27+edg*.018,.05,.8)+relB)*G.covM*(1),h=histAt(r,G.t-lag),m=r.homeY<MID?1:-1;let tx=h.x+r.vx*.12+.5,ty=h.y+r.vy*.12+m*.6;moveTo(d,tx,ty,sp*(1.02-G.covM*.04)*(relB?.82:1)*clamp(1-edg*.004,.9,1.06),dt);return}
  if(a.t==='zone'){const lx=Math.min(119,L+a.dx),ly=a.y,Rr=(a.deep?9.5:6)*(.8+rf(Rt(d.p,'cov'))*.4);let best=null,bd=Rr;
    for(const r of G.ents)if(r.side==='O'&&r.wps){const dd=Math.hypot(r.x-lx,r.y-ly);if(dd<bd){bd=dd;best=r}}
    let tx=lx,ty=ly;if(best){if(a.deep){tx=Math.max(lx,best.x+3);ty=best.y*.6+ly*.4}else{tx=best.x*.7+lx*.3+.6;ty=best.y*.65+ly*.35}}else ty=ly+(G.qb.y-MID)*.25;
    // stare at one man and the zone leans that way; turn your head and it takes them a beat to come back
    {const E=G.look,on=E&&G.qb.hasBall&&E.r,A=on?E.r:null,wait=.5*G.covM,near=A&&Math.abs(A.y-d.y)<(a.deep?22:11)&&(a.deep||A.x-L<20),want=near?clamp((E.t-wait)*(a.deep?.42:.55),0,a.deep?.5:.42)*(.55+rf(Rt(d.p,'cov'))*.6):0;
      d.eyeK=(d.eyeK||0)+(want-(d.eyeK||0))*Math.min(1,dt*(want>(d.eyeK||0)?4:1.5));if(A)d.eyeP={x:A.x,y:A.y};if(d.eyeK>.01&&d.eyeP){const P_=d.eyeP;ty+=clamp(P_.y-ty,-9,9)*d.eyeK;if(Math.abs(P_.y-d.y)<9)tx+=(Math.max(P_.x,a.deep?P_.x+2:P_.x-1)-tx)*d.eyeK*.6}}
    moveTo(d,tx,ty,sp*(G.t<.6?.8:.86+rf(Rt(d.p,'cov'))*.1),dt);return}
  if(a.t==='spy')moveTo(d,L+5,G.qb.y,sp*.7,dt);
}
const flightT=d=>(.16+d/(26.5+(Rt(G.qb.p,'arm')-60)*.46))*(1);
const maxThrow=()=>38+(Rt(G.qb.p,'arm')-60)*.78;
const TTM={bullet:.82,touch:1.1,lob:1.3,aim:1};
function throwTo(r,tt,lat){
  if(typeof tt!=='string')tt=tt?'lob':'aim';const lob=tt==='lob',mul=TTM[tt];
  const q=G.qb;let tx=r.x,ty=r.y,T=0;
  let P_=null;for(let i=0;i<4;i++){T=flightT(Math.hypot(tx-q.x,ty-q.y))*mul;P_=predictRoute(r,T);tx=P_.x;ty=P_.y}
  if(tt==='touch'&&P_){tx+=P_.dx*1.1;ty+=P_.dy*.5}
  if(lob){for(let i=0;i<3;i++){T=flightT(Math.hypot(tx-q.x,ty-q.y))*1.3;P_=predictRoute(r,T);const k_=1;tx=P_.x+(P_.dx*1.6+.6)*k_;ty=P_.y+P_.dy*.9*k_}}
  if(lat){const ux=tx-q.x,uy=ty-q.y,l=Math.hypot(ux,uy)||1;tx-=uy/l*lat;ty+=ux/l*lat}
  throwBall(tx,ty,lob,r,tt);
}
function throwBall(tx,ty,lob,rec,tt){
  passTipUsed();
  tt=tt||(lob?'lob':'aim');const mul=TTM[tt];
  const q=G.qb,acc=Rt(q.p,'acc'),poc=Rt(q.p,'poc');let dx=tx-q.x,dy=ty-q.y,d=Math.hypot(dx,dy);if(d<2)d=2;
  const mx=maxThrow();if(d>mx){tx=q.x+dx/d*mx;ty=q.y+dy/d*mx;d=mx}
  const fr=freeRushers(),pr=fr.length?Math.min(...fr.map(r=>dist(r,q))):99,press=pr<2.5;
  // set feet, eyes that settled on him, and the ball out as he breaks
  const lk=G.look&&G.look.r===rec?clamp(G.look.t/.35,0,1):G.look?0:1,set=clamp(1-(Math.hypot(q.vx,q.vy)-1)/4.2,0,1),since=G.t-(rec.brkT??-1),vert=rec.wps&&rec.wps.length===1&&!STOPR.has(rec.route),
    tim=vert?clamp(1.15-Math.max(0,(rec.dist-20)/16),.45,1):rec.brkT==null?(rec.wps&&rec.wi<rec.wps.length&&Math.hypot(rec.wps[rec.wi].x-rec.x,rec.wps[rec.wi].y-rec.y)<4.2?1:.62):clamp(1.25-since*.5,.42,1);
  const err=(.16+d*.031)*clamp(2.5-(acc-60)/16.5,.22,2.9)*(pr<1.6?2.5-rf(poc)*1.35:1)*(1.45-.45*set)*(tt==='bullet'?1.12:lob?1.15:1)*(1);{const k_=.9;tx+=gauss(0,err*k_);ty+=gauss(0,err*k_)}
  const T=flightT(d)*mul;
  const PR=predictRoute(rec,T),px=PR.x,py=PR.y,best=Math.hypot(px-tx,py-ty);
  let sep=9;for(const c of G.ents){if(c.side!=='D'||c.rush)continue;const cx=c.x+c.vx*T*.6,cy=c.y+c.vy*T*.6;sep=Math.min(sep,Math.hypot(cx-tx,cy-ty))}
  const qual=clamp(.12+.45*clamp(1-best/3,0,1)+.3*clamp((sep-.5)/4,0,1)+.15*rf(Rt(rec.p,'hnd'))-(press?.15*(1.2-rf(poc)*.6):0)+(lob&&d>18?.08:0)+(tt==='touch'&&d>9&&d<26?.06:0)+(tt==='bullet'&&d<14?.05:0),.04,1);
  G.ball={x0:q.x,y0:q.y,x1:tx,y1:ty,x:q.x,y:q.y,h:0,t:0,T,peak:clamp(d*.11,1.2,6)*(lob?1.8:tt==='bullet'?.6:tt==='touch'?1.3:1),rec,lob,qual,tt,lk,set,tim,press,pr,wob:pr<1.6?1:set<.4?.5:.12};G.loose=null;G.tipBy=null;G.intBy=null;
  let abT=null;
  G.wind=null;
  G.deep=tx-G.los>=20;if(G.deep)SND.hush(true);
  q.hasBall=false;q.throwT=.32;G.phase='air';G.airT=0;
  stat(q.p,'pa');stat(rec.p,'tg');rec.target=true;
  PLAYS.threw(rec);
  
  {SND.whoosh()}
  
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
  rec.x=pt.x;rec.y=pt.y;rec.catchT=.35;SND.catchSmack();stat(QB,'pc');stat(rec.p,'rec');G.play.rec=rec;startRun(rec,null);if(G.deep&&rec.x<110)deepEnd('catch')}
const YDM=.9144;
function resolveCatch(){
  const b=G.ball,pt={x:b.x1,y:b.y1},QB=G.qb.p;let zone='yellow';
  
  if(pt.y<-.5||pt.y>53.8||pt.x>120)G.loose=[(b.x1-b.x0)/b.T*.75,-1.6,(b.y1-b.y0)/b.T*.75];if(pt.y<-.5||pt.y>53.8||pt.x>120)return endPlay('inc',G.los,'OUT OF BOUNDS');
  
  
  if(G.forceInc)return endPlay('inc',G.los,'BROKEN UP');
  const rec=b.rec;const rd=dist(rec,pt);zone=passGrade(b,rd);b.miss=rd;
  const covs=G.ents.filter(d=>d.side==='D'&&!d.rush&&d.down<=0),d=nearest(covs,pt),dd=d?dist(d,pt):99;
  return arrive(b,rec,pt,rd,d,dd);
  let CT=null;const airY=Math.hypot(b.x1-b.x0,b.y1-b.y0),near2=covs.filter(o=>dist(o,pt)<3.5).length,mossOK=false;
  if(d&&dd<2.2&&rd<2.8){const R=phys(rec.p,rec.p.pos||'WR'),Dp=phys(d.p,d.p.pos||'CB'),zb={green:6,yellow:0,red:-9,late:-14}[zone]??-14;
    const rs=Rt(rec.p,'hnd')*.45+R.jmp*.3+(R.ht-72)*1.7+zb+(mossOK?14:0)+(b.lob?(R.jmp-70)*.08:0);
    const ds=Rt(d.p,'cov')*.45+Dp.jmp*.3+(Dp.ht-72)*1.7+(2.2-dd)*4.5+(d.stumT>0?-8:0);
    CT={m:rs-ds,R,D:Dp,rec,d,sn:G.snapN};}
  let intP=0;if(CT){if(CT.m<-6)intP=sgm((-CT.m-6)/4)*.26*clamp((2.2-dd)/1.2,0,1)*(.6+rf(Rt(d.p,'hnd'))*.5)*(1)*G.intM}else if(dd<1.6){intP=(dd<rd-.2?.42:.1)*G.intM*(.55+rf(Rt(d.p,'hnd'))*.45+rf(Rt(d.p,'cov'))*.2)*(1);if(zone==='green')intP*=.6;if(b.lob&&dd>rd)intP*=.8}
  if(Math.random()<intP){d.x=pt.x;d.y=pt.y;d.catchT=.5;d.flexT=1;stat(d.p,'dint');stat(QB,'pint');return endPlay('int',pt.x,'Intercepted by '+nm(d.p))}
  if(rd<2.8){
    let p={green:.9,yellow:.6,red:.25,late:.15}[zone]+(Rt(rec.p,'hnd')-75)*.005-Math.max(0,airY-11)*.012;if(CT)p=clamp(sgm((CT.m-2.5)/5),.03,.94);else if(dd<2)p-=(2-dd)*.24*(1)*(1);
    if(Math.random()<clamp(p,.03,.98)){rec.x=pt.x;rec.y=pt.y;rec.catchT=.35;const air=airY,elite=mossOK;if(d&&elite&&(zone==='green'||zone==='yellow'||b.lob)&&(!CT||CT.m>=0)){stat(QB,'pc');stat(rec.p,'rec');G.play.rec=rec;startRun(rec,null);return}
    {SND.catchSmack()}stat(QB,'pc');stat(rec.p,'rec');G.play.rec=rec;startRun(rec,null);return}
    if(dd<1&&Math.random()<.13)return endPlay('dpi',pt.x,'FLAG: PASS INTERFERENCE');
    if(d&&dd<1.4){d.catchT=.3;}
    
    {const w=passWhy(b,dd);return endPlay('inc',G.los,dd<1.6?'Broken up'+(w&&w!=='covered'?', '+w:''):zone==='green'?'Dropped':'Incomplete'+(w?', '+w:''))}
  }
  const w=passWhy(b,dd);endPlay('inc',G.los,'Incomplete'+(w?', '+w:''));
}
function startRunReset(){if(G){G.freeRun=false;G.runDir=null}}
function startRun(c,rusher){startRunReset();
  G.carrier=c;G.qb.hasBall=false;G.phase='run';G.nose=0;G.runT=0;G.chT=0;G.chasers=null;G.ball=null;G.mv=null;c.invT=0;c.boostT=0;c.dashT=0;c.holeDone=0;c.holeHit=0;c.stuffT=0;
  if(rusher){G.play.rusher=rusher;stat(c.p,'ra')}
  for(const e of G.engs){e.pass=false;e.tr=false}if(G.tr){for(const e of G.ents)if(e.busy)e.busy=false;G.tr=null}
}
function scramble(){if(G&&G.phase==='live'&&G.play.kind==='pass'&&G.qb.hasBall){G.play.kind='scramble';startRun(G.qb,'QB')}}
// tap throws to the man you are looking at; a longer press puts more on it
const HOLD=.16,ZIP=.30;
function flickThrow(r,tt,lat){if(!canAim()||G.t<.3||!r||!r.wps||r.down>0)return false;throwTo(r,tt,clamp(lat||0,-1.9,1.9));if(navigator.vibrate)try{navigator.vibrate(12)}catch(_){}return true}
// slide off a held throw and it is a pump fake: whoever is covering him may jump it
function pumpFake(r){if(!canAim()||!r||G.pumped>1)return;G.pumped=(G.pumped||0)+1;for(const d of G.ents){if(d.side!=='D'||d.rush||d.down>0)continue;const D=dist(d,r);if(D<7&&Math.random()<(.62-rf(Rt(d.p,'cov'))*.4)*(G.pumped>1?.4:1)){d.stumT=Math.max(d.stumT||0,.22+Math.random()*.25);d.vx+=(r.x-d.x)/(D||1)*2.4;d.vy+=(r.y-d.y)/(D||1)*2.4}}}
function throwAway(){if(!canAim()||G.t<G.dropT)return;G.qb.hasBall=false;G.qb.throwT=.32;stat(G.qb.p,'pa');endPlay('inc',G.los,'THROWN AWAY')}
const mvActive=()=>G.mv&&G.runT-G.mv.t0<=MV[G.mv.type];
const mvLate=()=>G.mv&&G.runT-G.mv.t0>MV[G.mv.type]&&G.runT-G.mv.t0<=MV[G.mv.type]+.3;
function startMove(type,dirO,q){
  if(!G||G.phase!=='run'||G.mvCD>0)return;const c=G.carrier;G.mvQ=null;
  

  let dir=dirO||((K.down?1:0)-(K.up?1:0))||(Math.abs(J.y)>.3?Math.sign(J.y):0);if(!dir){const d=(G.threat&&G.threat.d)||nearest(G.ents.filter(x=>x.side==='D'&&x.down<=0),c);dir=d&&d.y<c.y?1:-1}
  const prev=G.mv,gap=prev?G.runT-(prev.t0+MV[prev.type]):9;G.chain=prev&&prev.q==='perfect'&&gap<.6?Math.min(4,(G.chain||0)+1):0;
  {const th0=G.threat;G.mv={type,t0:G.runT,dir,q:q||'free',chain:G.chain,err:q==='perfect'||q==='good'?null:!th0||th0.ttc>PERF_HI?'early':'late'}}if(q==='perfect'){if(navigator.vibrate)try{navigator.vibrate(18)}catch(_){}}G.mvCD=q==='perfect'?.12:q==='good'?MV[type]+.3:MV[type]+(G.threat?.45:.6);if(q!=='perfect'&&q!=='good')G.whiffT=MV[type]+.35;
}
function holeTick(c){if(!G.gaps||!G.play||G.play.kind!=='run')return;const t=G.phase==='run'?G.runT:-1;
  // windows are timed to when the back would reach the line going straight at it: hesitate and they close
  if(t>=0&&!G.gaps.tInit){G.gaps.tInit=1;const tr=Math.max(.3,(G.los+.6-c.x)/Math.max(4,c.spd||6));for(const g of G.gaps){if(!g.can)continue;g.tO=0;g.tC=tr+clamp(.3+(g.ol-g.dl)*.012+(g.design?.25:0)+rnd(-.15,.2),.08,.95)}}
  for(const g of G.gaps){if(!g.can){g.open=false;continue}g.open=t<0?true:t>=g.tO&&t<g.tC;g.closing=g.open&&t>=0&&g.tC-t<.25}
  if(G.phase!=='run'||c.holeDone||c.x<G.los+.6||c.x>G.los+3)return;c.holeDone=1;
  let best=null,bd=9;for(const g of G.gaps){const dd=Math.abs(g.y-c.y);if(dd<bd){bd=dd;best=g}}
  if(best&&bd<1.4&&best.open){c.holeHit=1;c.boostT=Math.max(c.boostT||0,.5);G.cheer=Math.max(G.cheer,.7);
    for(const d of G.ents)if(d.side==='D'&&d.down<=0&&!d.eng&&Math.abs(d.y-c.y)<2.2&&d.x>c.x&&d.x<c.x+4)d.stumT=Math.max(d.stumT||0,.6)}else{c.stuffT=.55;}}
function trafficOf(c){if(!c||G.phase!=='run'||c.holeHit||!G.play||G.play.kind!=='run')return false;return c.x<G.los+2.5}
function steer(c,dt){
  holeTick(c);G.traffic=trafficOf(c);if(c.stuffT>0)c.stuffT-=dt;
  for(const k of['invT','boostT','dashT'])if(c[k]>0)c[k]-=dt;if(c.dashT>0){c.x=Math.min(119.5,c.x+(10)*dt)}
  const mv=G.mv,act=mvActive();
  const jm=Math.hypot(J.x,J.y),km=K.up||K.down||K.left||K.right;if((jm>.3||km)&&!G.freeRun&&G.runT>.15)G.freeRun=true;
  if(G.freeRun&&!act){const sp0=c.spd*.98*(1)*(c.boostT>0?1.07:1)*(c.stuffT>0?.7:1)*(c.catchT>0?.8:1)*(G.whiffT>0?.72:1)*(1);let dx=0,dy=0;if(jm>.15){dx=J.x;dy=J.y}else if(km){dx=(K.right?1:0)-(K.left?1:0);dy=(K.down?1:0)-(K.up?1:0)}
    if(dx||dy){const m=Math.hypot(dx,dy);G.runDir={x:dx/m,y:dy/m}}const rd=G.runDir||{x:1,y:0},spd=sp0*(rd.x<-.3?.85:1);{const kq=1-Math.exp(-dt*(4.8+rf(Rt(c.p,'agi'))*8.2)*(c.vx*rd.x+c.vy*rd.y<0?.8:1));c.vx+=(rd.x*spd-c.vx)*kq;c.vy+=(rd.y*spd-c.vy)*kq}c.face=c.vx<-.5?-1:c.vx>.5?1:c.face;c.x+=c.vx*dt;c.y+=c.vy*dt;return}
  let sp=c.spd*1.0*(1)*(c.boostT>0?1.07:1)*(c.stuffT>0?.7:1)*(G.whiffT>0?.72:1)*(1)*(K.left||J.x<-.55?.55:1)*(c.catchT>0?.8:1);
  let lat=(K.down?1:0)-(K.up?1:0)||(Math.abs(J.y)>.15?J.y:0);
  if(G.runT<.35&&!lat&&Math.abs(c.vy)>1)lat=Math.sign(c.vy)*.7;
  
  c.faceLock=false;c.z=0;c.rot=0;
  if(act){const f=(G.runT-mv.t0)/MV[mv.type];
    if(mv.type==='spin'){sp*=.96;lat*=.4;c.faceLock=true;c.face=(Math.floor(f*7)%2)?-1:1}
    if(mv.type==='hurdle'){lat=0;c.z=Math.sin(f*Math.PI)*13}
    if(mv.type==='stiff')sp*=.94}
  if(act&&mv.type==='juke'&&G.runT-mv.t0<.22){c.vx=sp*(.78);c.vy=mv.dir*sp*(.95+rf(Rt(c.p,'agi'))*.35)}else{const ly=clamp(lat,-1,1)*.82,kq=1-Math.exp(-dt*(4.8+rf(Rt(c.p,'agi'))*8.2));c.vx+=(Math.sqrt(1-ly*ly)*sp-c.vx)*kq;c.vy+=(ly*sp-c.vy)*kq}
  c.x+=c.vx*dt;c.y+=c.vy*dt;
  
}
function beat(d,type,c){
  G.won={d,c,type,low:!!d.low||d.tt==='low'}; // for the picture only
  PLAYS.moved(type,c,d);
  if(c&&c.side==='O'&&type!=='broken'){c.boostT=Math.max(c.boostT||0,.6);}
  if(c&&c.side==='O'){SND.squeak();SND.good(.35)}
  stat(c.p,'btk');
  d.tryCD=1.4;d.dive=0;d.wind=0;d.lgT=null;d.tt=null;if(G.tokD===d){G.tokD=null;G.tokCD=.12}
  if(type==='juke'){d.down=1.1;d.vx=d.vx*.4;d.vy=-G.mv.dir*2;}
  if(type==='spin'){d.down=.9;d.vx*=1.1;}
  if(type==='hurdle'){d.down=1;}
  if(type==='stiff'){d.down=1.2;d.vx=(d.x-c.x)*5+2;d.vy=(d.y-c.y)*5;}
  if(type==='broken'){d.down=.8;}
  G.cheer=Math.max(G.cheer,.8);
}
function trafficContact(d,c){const S=Rt(c.p,'str'),A=Rt(c.p,'agi'),T=Rt(d.p,'tak'),behind=d.x<c.x-.4,edge=(S*.6+A*.4)-T;
  const p=clamp(.24+edge*.013+(behind?-.12:0)+(c.holeHit?.1:0),.05,.62);
  if(Math.random()<p){PLAYS.moved('broken',c,d);stat(c.p,'btk');d.down=.9;d.tryCD=1.2;d.dive=0;d.wind=0;d.tt=null;d.vx=(d.x-c.x)*3;d.vy=(d.y-c.y)*3;c.stuffT=Math.max(c.stuffT||0,.25);return false}
  const ff=clamp(.3+(S-65)*.045+Math.random()*.7,.1,2.4);const r=tackleAnim(d,c,'drive');if(G.tk){G.tk.ffv=2*ff/G.tk.dur}return r}
function contact(d,c){
  
  
  
  if(c.side==='O'&&G.traffic&&G.play&&G.play.kind==='run')return trafficContact(d,c);
  const behind=d.x<c.x-.4,dive=d.dive>0&&(d.low),timed=G.mv&&G.mv.q&&G.mv.q!=='free'&&G.runT-G.mv.t0<=MV[G.mv.type]+.5,act=mvActive()||!!timed,late=!act&&mvLate(),mt=G.mv&&G.mv.type;
  if(act||late){
    if(act){const A=Rt(c.p,'agi'),S=Rt(c.p,'str'),V=Rt(c.p,'spd'),T=Rt(d.p,'tak'),DS=Rt(d.p,'str'),q=G.mv.q,tt=TKT[d.tt||'sq'];let p;
      const edge=mt==='juke'||mt==='spin'?A-T:mt==='hurdle'?(V+A)/2-T:S-(T+DS)/2;
      if(mt==='hurdle'&&tt.m!=='hurdle')p=(q==='perfect'?.1:.03)+edge*.002;else{p=(q==='perfect'?.66:q==='good'?.42:.14)+edge*.018;if(q==='perfect'&&G.mv.chain)p+=Math.min(.1,G.mv.chain*.04)}
      if(Math.random()<clamp(p,.03,.95)){beat(d,mt,c);return false}}
    return tackleAnim(d,c,{juke:'ankle',spin:'wrap',hurdle:'undercut',stiff:'drag'}[mt]);
  }
  
  
  
  if(Math.random()<clamp(.09+(Rt(c.p,'str')-Rt(d.p,'tak'))*.013,.01,.42)){beat(d,'broken',c);return false}
  if(dive)return tackleAnim(d,c,'shoestring');
  if(!behind&&c.vx-d.vx>8&&Math.random()<(.4))return tackleAnim(d,c,'bighit');
  return tackleAnim(d,c,'form');
}
function tackleAnim(d,c,type){
  if(type==='bighit')SND.ooh();
  G.phase='tackle';const ox=clamp(d.x-c.x,-.7,.7),oy=clamp(d.y-c.y,-.6,.6);
  G.tk={type,d,c,t:0,dur:{drive:.8,form:.6,bighit:.95,ankle:.85,wrap:.95,undercut:1.05,drag:1.05,shoestring:.75}[type],vx:c.vx,vy:c.vy,ox,oy,hit:false};
  d.dive=0;d.wind=0;d.lgT=null;c.faceLock=false;stat(d.p,'tkl');G.chain=0;
  
  if(type==='bighit'){G.cheer=1.4;}
  
  
  
  const fp=type==='bighit'?.05:.007;if(Math.random()<fp*(1+(80-Rt(c.p,'hnd'))/40)&&Math.random()<.55)G.tk.fumble=true;
  return true;
}
/** is the ball over the goal line? G.nose is where the ball really is on screen: in front of the runner, and further still when he falls forward */
const across=c=>c.x>=110||G.nose>=110;
function updateTackle(dt){
  const k=G.tk,c=k.c,d=k.d,t=(k.t+=dt),f=Math.min(1,t/k.dur);
  const glue=(s=1)=>{d.x=c.x+k.ox*s;d.y=c.y+k.oy*s};
  switch(k.type){
    case'drive':c.x=Math.min(119.6,c.x+(k.ffv||0)*dt*Math.max(0,1-f));c.y+=k.vy*dt*Math.max(0,1-f*2.5);glue(.75);
      if(t>.55&&!k.hit){k.hit=true;}break;
    case'form':c.x+=k.vx*dt*Math.max(0,1-f*1.6);c.y+=k.vy*dt*Math.max(0,1-f*2);glue(.8);
      if(t>.15&&!k.hit){k.hit=true;}break;
    case'bighit':{const back=-3*(1-f);c.x+=back*dt;glue(.9);
      if(t<.35){c.rot=-(t/.35)*1.4;c.z=Math.sin(t/.35*Math.PI)*6}else{c.rot=0;c.z=0;if(!k.hit){k.hit=true;c.face*=-1;c.faceLock=true;}}
      break}
    case'ankle':d.x=c.x-.9;d.y=c.y+k.oy*.3;
      if(t<.35){c.x+=3*dt;}else if(t<.55){c.x+=1.5*dt;c.rot=(t-.35)/.2*1.4}else{c.rot=0;if(!k.hit){k.hit=true;}}break;
    case'wrap':glue(.6);c.faceLock=true;if(t<.5){c.face=(Math.floor(t*12)%2)?-1:1;d.face=-c.face;}else{if(!k.hit){k.hit=true;}}break;
    case'undercut':if(f<.7){const g=f/.7;c.z=Math.sin(g*Math.PI)*18;c.rot=g*Math.PI*1.5;c.x+=k.vx*.5*dt;}else{c.z=0;c.rot=0;if(!k.hit){k.hit=true;}}break;
    case'drag':d.x=c.x-.75;d.y=c.y;d.faceLock=true;d.face=1;if(f<.7){c.x+=3*(1-f/.7)*dt;}else{if(!k.hit){k.hit=true;}}break;
    case'shoestring':if(t<.2){c.x+=k.vx*.6*dt;}else if(t<.4){c.x+=k.vx*.3*dt;c.rot=(t-.2)/.2*1.5;}else{c.rot=0;if(!k.hit){k.hit=true;}}break;
  }
  // he is down when his body touches the grass (k.down, from the 3D men), not when the tackle has played out. Over the line before that is a touchdown
  if(!k.down&&across(c)){c.vx=c.vy=0;return endPlay('td',110,'TOUCHDOWN!')}
  if(t>=k.dur){
    c.rot=0;c.z=0;c.down=2;d.down=2;
    if(k.fumble)return endPlay('fumlost',c.x,'Fumble, recovered by '+nm(d.p));
    endPlay(c.x<10?'safety':'tackle',c.x,c.x<10?'SAFETY':null);
  }
}
function step(rdt){
  

  clockStep(rdt);if(!G)return;
  
  
  const dt=rdt*.87;G.anim+=dt;
  if(G.cheer>0)G.cheer-=rdt;
  if(G.mvCD>0)G.mvCD-=dt;
  
  
  
  
  if(G.phase==='run')runSound();
  
  
  
  
  
  if(G.phase==='live'||G.phase==='air'||G.phase==='run'){simPlay(dt);}else if(G.phase==='tackle'){updateTackle(dt);idle(dt,true);}else if(G.phase==='dead'){G.deadT-=rdt;if(G.celeb)updateCeleb(dt);idle(dt,false);
    if(G.deadT<=0){G.phase='wait';afterPlay()}}
}
function idle(dt,pile){
  const c=G.carrier;
  for(const e of G.ents){
    if(G.tk&&(e===G.tk.c||e===G.tk.d))continue;if(G.celeb&&(e===G.celeb.c||(G.celeb.mates||[]).includes(e)))continue;
    if(e.throwT>0)e.throwT-=dt;if(e.catchT>0)e.catchT-=dt;
    if(e.down>0){e.down-=dt*.25;e.x+=e.vx*dt;e.y+=e.vy*dt;e.vx*=.9;e.vy*=.9;continue}
    if(pile&&c&&e.side==='D'&&dist(e,c)<8)moveTo(e,c.x+(e.x>c.x?1:-1),c.y,e.spd*.5,dt);
    else{e.vx*=.88;e.vy*=.88;e.x+=e.vx*dt;e.y+=e.vy*dt}
  }
}
// before the handoff nobody on the line stands around: the center helps on the nose, the tight end works up to the linebacker outside him
function runFit(dt){const R=G.R,c=R.C,t=R.TE;if(!c.eng&&c.down<=0){const e=G.engs.filter(e=>!e.dbl&&!e.done).sort((a,b)=>Math.abs(a.d.y-c.y)-Math.abs(b.d.y-c.y))[0];if(e&&Math.abs(e.d.y-c.y)<2.2){e.dbl=c;c.eng=e;c.combo=G.play.handT+.35+Math.random()*.25}}
  if(!t.eng&&!t.wps&&t.down<=0){const d=nearest(G.ents.filter(d=>d.side==='D'&&!d.eng&&!DL.includes(d.role)&&d.down<=0),t);if(d){d.claimed=t;moveTo(t,d.x-.5,d.y,t.spd*.66,dt)}}}
function comboOff(){const c=G.R.C,e=c.eng;if(e&&e.dbl===c&&!e.pass&&G.t>(c.combo||0)){e.dbl=null;c.eng=null;c.stun=0}}
function simPlay(dt){
  G.t+=dt;
  for(const e of G.ents){for(const k of ['stun','down','catchT','throwT','moveT','tryCD','oneT','escT'])if(e[k]>0)e[k]-=dt;}
  
  const q=G.qb,L=G.los,R=G.R;
  if(G.phase==='live'&&G.play.kind==='run'&&G.t>=G.play.handT){const r=G.play.run;startRun(r==='sneak'?q:R.RB,r==='sneak'?'QB':'RB');if(r==='tossL'||r==='tossR')R.RB.vy=(r==='tossL'?-1:1)*R.RB.spd*.7;if(r==='stretchL'||r==='stretchR')R.RB.vy=(r==='stretchL'?-1:1)*R.RB.spd*.45;if(r==='counter')R.RB.vy=R.RB.spd*.6}
  if(G.phase==='run'){comboOff();runStep(dt)}else if(G.play.kind==='run'){const r=G.play.run,rb=R.RB;
    if(r==='iz'||r==='draw')moveTo(rb,L-3.5,MID+.5,rb.spd*(r==='draw'?.25:.7),dt);else if(r==='dive')moveTo(rb,L-2.5,MID-1,rb.spd*.8,dt);else if(r==='power')moveTo(rb,L-3.5,MID+2,rb.spd*.65,dt);else if(r==='counter')moveTo(rb,L-4.5,MID-2.5,rb.spd*.6,dt);else if(r==='stretchL'||r==='stretchR')moveTo(rb,L-4,MID+(r==='stretchL'?-4:4),rb.spd*.8,dt);else if(r!=='sneak')moveTo(rb,L-4.5,MID+(r==='tossL'?-6:6),rb.spd*.9,dt);
    moveTo(q,L-4.2,MID,3,dt);runFit(dt);updateEngs(dt);for(const d of G.ents)if(d.side==='D'&&!d.eng)coverStep(d,dt)}else passStep(dt);
  
  for(const e of G.ents){const sp=Math.hypot(e.vx,e.vy);e.dist+=sp*dt;e.hist.push([G.t,e.x,e.y]);if(e.hist.length>45)e.hist.shift();
    if(!e.eng&&!e.faceLock){if(e.side==='O')e.face=e.vx<-.8?-1:1;else e.face=e.vx>.8?1:-1}}
}
const R_busy=()=>{const b=G.R.RB;if(b.busy&&(G.t>.65||!G.play.pa)){b.busy=false;b.tr.x0=b.x}return false};
function passStep(dt){
  const q=G.qb;
  if(G.phase==='air'){const b=G.ball;b.t+=dt;G.airT+=dt;const f=Math.min(1,b.t/b.T);b.x=b.x0+(b.x1-b.x0)*f;b.y=b.y0+(b.y1-b.y0)*f;b.h=4*b.peak*f*(1-f);
    if(G.airT<.62&&!G.qbHit&&q.down<=0)for(const d of G.ents){if(d.side!=='D'||!d.rush||d.down>0||d.stun>0)continue;const D=dist(d,q);if(d.eng&&!(D<1.5))continue;if(!d.eng&&D<4)moveTo(d,q.x,q.y,Math.max(6.6,d.spd),dt);
      if(D<1.18){G.qbHit={d,t:G.airT};q.down=2.1;d.tryCD=2;if(G.airT<.13){b.x1+=gauss(0,1.3);b.y1+=gauss(0,1.3);b.T*=1.1;b.wob=1}break}}
    if(f>.18&&f<.9&&b.h<2.3)for(const d of G.ents){if(d.side!=='D'||d.rush||d.laneTried||d.down>0||d.stun>0)continue;if(Math.hypot(d.x-b.x,d.y-b.y)<.75){d.laneTried=true;const p=.15*(.6+rf(Rt(d.p,'hnd'))*.4+rf(Rt(d.p,'cov'))*.2)*G.intM*(1);if(Math.random()<p){d.catchT=.5;stat(d.p,'dint');stat(G.qb.p,'pint');G.intBy=d;G.ball.x1=b.x;return endPlay('int',b.x,'PICKED OFF by '+nm(d.p))}if(Math.random()<.3){d.catchT=.3;loose([(b.x1-b.x0)/b.T*.3,rnd(2,4),rnd(-2.5,2.5)],d);return endPlay('inc',G.los,'')}}}
    {const pc=pathCatch(b);if(pc){if(pc.r!==b.rec){b.rec.target=false;b.rec=pc.r;pc.r.target=true;}b.tc=pc.t;b.cx=pc.x;b.cy=pc.y;
        if(pc.t-b.t<=.02&&f<.985){b.x1=b.x;b.y1=b.y;b.rec.x+=(b.x-b.rec.x)*.6;b.rec.y+=(b.y-b.rec.y)*.6;return resolveCatch()}}else{b.tc=null;b.cx=null}}
    if(ballCT(b)-b.t<.25&&dist(b.rec,{x:b.cx??b.x1,y:b.cy??b.y1})<2.5)b.rec.catchT=.3;
    if(f>=1)return resolveCatch()}else if(q.hasBall&&q.down<=0)pocket(dt);
  if(G.phase==='run')return;
  if(q.hasBall){for(const k of RCV){const r=G.R[k];if(!r.wps||r.down>0){r.open=false;continue}let sp=9;for(const d of G.ents)if(d.side==='D'&&!d.rush&&d.down<=0)sp=Math.min(sp,dist(d,r));r.sep=sp;r.open=sp>2.9&&G.t>Math.max(.7,G.dropT*.8)&&(r.wi>=1||r.wi>=r.wps.length)}}else for(const k of RCV)G.R[k].open=false;
  for(const r of G.ents){
    if(r.side!=='O'||r===q||r.eng)continue;
    if(r.role==='RB'&&!r.wps&&G.play.pa&&r.busy&&q.hasBall){moveTo(r,G.los-1.4,MID+1.3,r.spd*.5,dt);continue}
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
  if(G.phase==='live'&&q.hasBall&&G.t>10)return sack(nearest(G.ents.filter(d=>d.side==='D'),q));
}
// a quarterback on the move can slip a hand: each rusher gets one clean shot at him, and may miss it
function slips(d){const q=G.qb;if(!q.sprint||d.slipd)return false;d.slipd=1;const p=clamp(.34+(Rt(q.p,'spd')-Rt(d.p,'prs'))*.009+(d.eng||d.role[0]==='D'&&G.tr?.24:0),.18,.80);if(Math.random()>p)return false;d.stun=Math.max(d.stun||0,.55);d.down=0;d.stumT=.5;d.vx*=.3;d.vy*=.3;PLAYS.moved('slip',q,d);if(navigator.vibrate)try{navigator.vibrate(18)}catch(_){}return true}
function sack(d){
  const q=G.qb;G.skBy=d;if((0)>G.t)return;
  q.down=1.6;d.down=1.2;d.vx=d.vy=0;stat(q.p,'psk');stat(d.p,'sck');stat(d.p,'tkl');G.cheer=.6;
  if(Math.random()<.05){q.hasBall=false;if(Math.random()<.55)return endPlay('fumlost',q.x,'Strip sack, recovered by '+nm(d.p));toast('Fumble, your team recovers')}
  d.down=0;d.flexT=1.4;q.down=1.8;
  endPlay('sack',q.x,'SACKED by '+nm(d.p));
}
function findThreat(c){let best=null;
  for(const d of G.ents){if(d.side!=='D'||d.eng||d.down>0||d.stun>0)continue;if(d.x<c.x-.3&&!(d.dive>0))continue;let ttc;
    if(d.dive>0&&d.lgT!=null)ttc=-d.lgT;else if(d.wind>0)ttc=d.wind;
    else{if(d.tryCD>0)continue;const dx=d.x-c.x,dy=d.y-c.y,dd=Math.hypot(dx,dy)||.01;if(dd>6.5||dx<-1.5)continue;const cl=-(dx*(d.vx-c.vx)+dy*(d.vy-c.vy))/dd;if(cl<.6&&dd>2.6)continue;ttc=Math.max(0,(dd-2.6)/Math.max(cl,.6))+WIND}
    if(!best||ttc<best.ttc)best={d,ttc}}
  return best}
function smartPick(){const W=G.tokD,th=G.threat;if(W&&W.tt&&(W.wind>0||W.dive>0))return TKT[W.tt].m;return th&&th.d.tt&&th.ttc<.9?TKT[th.d.tt].m:'juke'}
function tryMove(type,dir){if(!G||G.phase!=='run'||!G.carrier)return;const c=G.carrier;
  if(type==='smart')type=smartPick();
  {if(G.traffic)return;const W=G.tokD,live=W&&(W.wind>0||W.dive>0);
    // nobody committing: a free cut, no stumble
    if(!live&&!(G.threat&&G.threat.ttc<.5)){if(G.mvCD>0)return;const nd=nearest(G.ents.filter(x=>x.side==='D'&&x.down<=0),c);startMove(type,dir||(nd&&nd.y<c.y?1:-1),'free');G.whiffT=0;G.mvCD=.45;return}
    }
  const th=G.threat;
  
  if(G.mvCD>0&&G.mv){G.mvQ={type,dir,t:G.runT,buf:1};return}
  if(!perfWin(th)&&th&&th.d.wind>0&&th.ttc>PERF_HI&&th.ttc<PERF_HI+.25){G.mvQ={type,dir,t:G.runT};return}
  const pp=PRESS&&PRESS.pf!=null&&G.runT-PRESS.rt<.3?PRESS.pf:null;startMove(type,dir,(pp??perfWin(th))?'perfect':'free')}
let PRESS=null;
function runStep(dt){
  const c=G.carrier;G.runT+=dt;
  steer(c,dt);updateEngs(dt);
  if(G.whiffT>0)G.whiffT-=dt;
  {if(G.tokD&&(G.tokD.eng||G.tokD.down>0||G.tokD.stun>0||!(G.tokD.wind>0||G.tokD.dive>0))){G.tokD.wind=0;G.tokD=null;G.tokCD=.07}if(G.tokCD>0)G.tokCD-=dt;
    G.tokCand=null;if(!G.tokD&&!(G.tokCD>0)){let be=WIND+.05;for(const d of G.ents){if(d.side!=='D'||d.eng||d.down>0||d.stun>0||d.dive>0||d.tryCD>0)continue;if(G.runT<d.readT&&d.asg)continue;const rx=d.x-c.x,ry=d.y-c.y,dd=Math.hypot(rx,ry)||.01;if(dd>6.5)continue;const front=d.x>c.x-.3,cr=(c.vx*rx+c.vy*ry)/dd,cl=cr+d.spd*(front?.4:.9);let eta=dd<1.8?0:(dd-1.5)/Math.max(cl,.4);if(!front)continue;if(eta<=be){be=eta;G.tokCand=d}}}}
  if(!G.chT||(G.chT-=dt)<=0){G.chT=.2;const cand=G.ents.filter(d=>d.side==='D'&&!d.eng&&d.down<=0&&d.stun<=0).map(d=>{const dd=dist(d,c),front=d.x>c.x-.3,eta=dd/Math.max(1,d.spd)+(front?0:.9);return{d,eta}}).sort((a,b)=>a.eta-b.eta);G.chasers=new Set(cand.slice(0,6).map(o=>o.d));if(G.tokD)G.chasers.add(G.tokD);G.laneOf=new Map(cand.slice(6).map((o,i)=>[o.d,i%4]))}
  G.threat=findThreat(c);G.next=null;
  if(G.mvQ){const Q=G.mvQ;if(G.runT-Q.t>.5)G.mvQ=null;else if(Q.buf){if(G.mvCD<=0)startMove(Q.type,Q.dir,perfWin(G.threat)?'perfect':'free')}else if(!G.threat||G.threat.ttc<=PERF_HI-.06)startMove(Q.type,Q.dir,'good')}
  if(G.threat&&!G.threat.d.cued&&G.threat.d.wind>0){G.threat.d.cued=true}
  for(const b of G.ents){
    if(b.side!=='O'||b===c||b.eng||b.down>0||b.stun>0)continue;
    
    if(b===G.qb&&G.runT<1){moveTo(b,b.x-.5,b.y,2,dt);continue}
    let t=null,bd=9;const P={x:c.x+c.vx*.5,y:c.y+c.vy*.5};for(const d of G.ents){if(d.side!=='D'||d.eng||d.down>0||d.stun>0||d.dive>0||dist(b,d)>8||d.claimed&&d.claimed!==b)continue;const sc=dist(d,P)*.7+dist(b,d)*.3;if(sc<bd&&d.x>c.x-2){bd=sc;t=d}}
    if(!t)for(const d of G.ents){if(d.side!=='D'||d.eng||d.down>0||d.stun>0||d.dive>0)continue;const dd=dist(b,d);if(dd<bd&&d.x>c.x-3&&(!d.claimed||d.claimed===b)){bd=dd;t=d}}
    if(t){t.claimed=b;moveTo(b,t.x-.4,(t.y+c.y)/2*.3+t.y*.7,b.spd*.95,dt);if(dist(b,t)<1){const e={o:b,d:t,cx:(b.x+t.x)/2,cy:(b.y+t.y)/2,pass:false,chk:.3};b.eng=e;t.eng=e;G.engs.push(e);}}else moveTo(b,c.x+3,c.y+(b.homeY>MID?3:-3),b.spd*.75,dt);
  }
  for(const d of G.ents){
    if(d.side!=='D'||d.eng)continue;
    if(d.down>0||d.stun>0){if(d.stun<100){d.x+=d.vx*dt;d.y+=d.vy*dt;d.vx*=.88;d.vy*=.88}else{d.vx=d.vy=0}continue}
    if(d.dive>0){d.dive-=dt;if(d.lgT!=null){d.lgT+=dt;{const tk=rf(Rt(d.p,'tak')),hx=c.x-d.x,hy=c.y-d.y,hl=Math.hypot(hx,hy)||1,sp=Math.hypot(d.dvx,d.dvy),k=Math.min(1,dt*(2.5+tk*5));d.dvx+=(hx/hl*sp-d.dvx)*k;d.dvy+=(hy/hl*sp-d.dvy)*k}}d.x+=d.dvx*dt;d.y+=d.dvy*dt;d.vx=d.dvx;d.vy=d.dvy;if(d.dive<=0){d.down=.9;d.vx*=.3;d.vy*=.3;d.tryCD=.9;d.lgT=null;d.low=false;d.tt=null;}continue}
    if(d.wind>0){d.wind-=dt;if(d.x>c.x-.3){const L=Math.min(1.2,Math.hypot(c.vx,c.vy)*.12);moveTo(d,Math.max(c.x+.6,Math.min(d.x,c.x+c.vx*L+1.2)),c.y+c.vy*L,d.spd*.45,dt)}else chase(d,c,dt,d.spd*.9);if(d.wind<=0){const tk=rf(Rt(d.p,'tak')),px=c.x+c.vx*.24,py=c.y+c.vy*.24,lx=px-d.x,ly=py-d.y,l=Math.hypot(lx,ly)||1,sp=d.spd*1.5*(.9+tk*.2);d.dive=LUNGE;d.lgT=0;d.dvx=lx/l*sp;d.dvy=ly/l*sp;d.wind=0}continue}
    if(G.runT<d.readT&&d.asg){coverStep(d,dt);continue}
    const dd=dist(d,c);
    {if(d===G.tokCand){d.wind=WIND;G.tokD=d;G.tokCand=null;if(d.tt){d.low=d.tt==='low';continue}const R=phys(c.p,c.p.pos||'RB'),Dp=phys(d.p,d.p.pos||'LB'),ax=d.x-c.x,ay=Math.abs(d.y-c.y),crowd=G.ents.filter(o=>o!==d&&o.side==='D'&&o.down<=0&&!o.eng&&dist(o,c)<3.4).length;
      // the move has to make sense: a crowd means spin out, a tackler at your side means stiff arm, only a solo head-on tackler dives low for a hurdle
      if(crowd>=1)d.tt='high';else if(ax<ay*.9||ax<1)d.tt='arm';else d.tt=Math.random()<clamp((DL.includes(d.role)?.4:.3)+(Dp.ht-R.ht)*.03+rf(Rt(d.p,'tak'))*.1,.15,.6)?'low':'sq';
      d.low=d.tt==='low';continue}}
    {const sp=d.spd*(d.moveT>0?.75:1)*(1+(1-(G.covM||1))*.35);if(G.chasers&&!G.chasers.has(d)){const ahead=d.x>c.x-1,lane=G.laneOf.get(d)||0,tx=ahead?Math.max(c.x+3+lane*1.4,Math.min(d.x,c.x+9)):c.x-3-lane,ty=c.y+clamp(d.y-c.y,-7,7)*.5;if(dist(d,c)<3.2){d.vx*=.85;d.vy*=.85}else moveTo(d,Math.min(119,tx),clamp(ty,.5,52.8),sp*.95,dt)}else chase(d,c,dt,sp*1.05)}
  }
  if(across(c))return endPlay('td',110,'TOUCHDOWN!');
  if(c.y<0||c.y>53.3)return endPlay(c.x<10?'safety':'oob',c.x,c.x<10?'SAFETY':'OUT OF BOUNDS');
  const airborne=mvActive()&&G.mv.type==='hurdle';
  for(const d of G.ents){
    if(d.side!=='D'||d.down>0||d.stun>0||d.tryCD>0)continue;
    const chaseT=!d.eng&&!(d.dive>0)&&d.x<c.x-.2&&dist(d,c)<.7&&d.tryCD<=0&&d.spd>Math.hypot(c.vx,c.vy)*.97;if(chaseT){d.tryCD=.8;if(Math.random()<clamp(.05+(Rt(c.p,'str')-Rt(d.p,'tak'))*.009,.01,.3)){beat(d,'broken',c);continue}if(tackleAnim(d,c,'shoestring'))return;continue}
    if(!d.eng&&!(d.dive>0))continue;const reach=d.eng?.55:d.dive>0?1.2:.95;if(dist(d,c)>reach)continue;
    if(d.eng&&Math.random()>(.2)){d.tryCD=.6;continue}
    
    if(contact(d,c))return;
  }
}
function endPlay(kind,x,label){
  if(G.phase==='dead'||G.phase==='wait')return;
  G.phase='dead';G.deadT=1.3;G.result={kind,x};G.mv=null;
  const gain=Math.round(clamp(x-10,0,100)-G.yard);PLAYS.end(kind,gain);if(!G.twoPt){if(CLK.whistle(G.c,kind)==='tmw')tmw('tmw');CALLS.gain(kind,gain);CALLS.bug()}else G.c.run=false;tcKey='';
  if(kind==='td'){
    G.cheer=G.userHome?3:.3;G.deadT=G.twoPt?1.8:3.6;startCeleb(G.carrier)}
  if(kind==='dpi')toast('Pass interference');hint('');
  playSound(kind,gain);
}
function startCeleb(){const c=arguments[0];G.celeb={type:'team',t:0,c,mates:G.ents.filter(e=>e.side==='O'&&e!==c&&e.down<=0).sort((a,b)=>dist(a,c)-dist(b,c)).slice(0,5)}}
function updateCeleb(){const C=G.celeb,c=C.c,dt=arguments[0];C.t+=dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.vx*=.955;c.vy*=.955;for(const m of C.mates||[]){const a=Math.atan2(m.y-c.y,m.x-c.x),d=Math.hypot(m.x-c.x,m.y-c.y);if(d>2.5){m.vx=-Math.cos(a)*Math.min(5.5,d*1.4);m.vy=-Math.sin(a)*Math.min(5.5,d*1.4)}else{m.vx*=.8;m.vy*=.8}for(const o of C.mates){if(o===m)continue;const q=Math.hypot(m.x-o.x,m.y-o.y)||.01;if(q<1){m.x+=(m.x-o.x)/q*(1-q)*.12;m.y+=(m.y-o.y)/q*(1-q)*.12}}m.x+=m.vx*dt;m.y+=m.vy*dt}}
function credit(endYard,td){
  const g=Math.round(endYard-G.yard),pl=G.play;
  if(pl.rec){stat(G.qb.p,'py',g);stat(pl.rec.p,'cy',g);if(td){stat(G.qb.p,'ptd');stat(pl.rec.p,'ctd')}}
  else if(pl.rusher){const p=pl.rusher==='QB'?G.userT.roster.QB:G.userT.roster.RB;stat(p,'ry',g);if(td)stat(p,'rtd')}
}
function pracNext(){if(!G||!G.prac)return;G.c.clock=G.c.qLen;G.c.q=1;G.c.run=false;G.down=1;G.poss='U';G.yard=ri(28,55);G.fd=G.yard+10;G.timeouts=3;G.dcall=pick(['c3','c2','man','c3']);G.dblitz=false;
  G.phase='pre';G.ball=null;G.carrier=null;G.result=null;G.engs=[];G.mv=null;G.tk=null;G.celeb=null;G.play=null;setupFormation();alignShell();choosePlay('pass',pick(PASS.filter(p=>!/screen/i.test(p.n))));updateBoard();clearTimeout(pracNext.h);const g=G;pracNext.h=setTimeout(()=>{if(G===g&&G.phase==='set')snap()},1300)}
function practice(){const T=makeLeague(),L=T.teams||T;let u=L.findIndex(t=>t.abbr==='SEA');try{const s=load();if(s&&s.teams&&s.teams[s.user]){const a=s.teams[s.user].abbr,i=L.findIndex(t=>t.abbr===a);if(i>=0)u=i}}catch(e){}
  const o=(u+1+ri(0,L.length-2))%L.length;startMatch({userT:L[u],oppT:L[o],userHome:true,qlen:5,onEnd:null,label:'Practice'});G.prac=1;hideOv();document.body.classList.add('prac')}
function pracEnd(){clearTimeout(pracNext.h);if(G)G.prac=0;document.body.classList.remove('prac');G=null;try{SND.crowdOff()}catch(e){}renderTitle()}
function afterPlay(){
  if(G.prac)return pracNext();
  const r=G.result;
  for(const e of G.ents){e.rot=0;e.z=0}
  if(G.twoPt){G.twoPt=false;const ok=r.kind==='td';if(ok)G.su+=2;else SND.bad(.7,1.2);updateBoard();return overlay(`<h3>Two-point try ${ok?'is good':'fails'}</h3>`,[['Kick off',()=>endPossession('U',{ev:G.evAfter,next:kickStart()})]])}
  const c=G.c;if(c.untimed)c.untimed=0;
  // a defensive foul cannot end a half: one more down with no time on the clock
  if(r.kind==='dpi'&&c.clock<=0&&CLK.ends(c)){c.untimed=1;toast('Untimed down')}
  let ee=CLK.over(c);if(ee){try{SND.buzzer()}catch(_){}if(ee==='q'){toast(`End of the ${c.q===2?'1st':'3rd'} quarter`);ee=''}}ee=ee||null;G.evAfter=ee;
  if(r.kind==='td'){credit(100,true);G.su+=6;G.down=0;updateBoard();if(ee==='end'&&!G.ot&&(G.su>G.so||G.so-G.su>2))return endPossession('U',{ev:ee,next:kickStart()});return patChoice()}
  if(r.kind==='int'){updateBoard();const nx=r.x>=110?20:clamp(Math.round(110-r.x)+Math.max(0,Math.round(gauss(8,8))),2,98);return overlay(`<h3>Intercepted</h3><p>${esc(G.oppT.name)} take over at their ${nx}.</p>`,[['Continue',()=>endPossession('U',{ev:ee,next:nx})]])}
  if(r.kind==='fumlost'){updateBoard();const nx=clamp(Math.round(110-r.x),1,99);return overlay(`<h3>Fumble lost</h3><p>${esc(G.oppT.name)} take over at their ${nx}.</p>`,[['Continue',()=>endPossession('U',{ev:ee,next:nx})]])}
  if(r.kind==='safety'){G.so+=2;updateBoard();return overlay(`<h3>Safety</h3><p>Two points for ${esc(G.oppT.name)}. You free kick to them.</p>`,[['Continue',()=>endPossession('U',{ev:ee,next:ri(30,40)})]])}
  if(r.kind==='dpi'){G.yard=clamp(Math.round(r.x-10),1,99);G.down=1;G.fd=Math.min(G.yard+10,100);}else{
    let ey=G.yard;if(r.kind!=='inc')ey=clamp(Math.round(r.x-10),1,99);
    const gain=ey-G.yard;
    if((G.play.kind==='run'||G.play.kind==='scramble')&&r.kind==='tackle'&&gain>=4&&Math.random()<.04){pick(OL);G.yard=Math.max(1,G.yard-10);c.run=false;setTimeout(()=>toast('Holding, 10 yards'),200)}else{if(r.kind!=='inc'&&r.kind!=='sack')credit(ey,false);G.yard=ey;
      if(G.yard>=G.fd){G.down=1;G.fd=Math.min(G.yard+10,100);}else{G.down++;if(G.down>4){updateBoard();return overlay(`<h3>Turnover on downs</h3>`,[['Continue',()=>endPossession('U',{ev:ee,next:100-G.yard})]])}}}
  }
  updateBoard();
  if(ee)return endPossession('U',{ev:ee,next:kickStart()});
  preSnap();
}
function patChoice(){
  
  const K_=G.userT.roster.K,p=clamp(.9+(K_.ovr-75)*.003,.85,.99);
  overlay(`<p class="kicker">${esc(G.userT.name)}</p><h2>Touchdown</h2><p>Kick the extra point or go for two?</p>`,[[`Kick PAT, ${Math.round(p*100)}%`,()=>{const ok=Math.random()<p;stat(K_,'xpa');if(ok){stat(K_,'xpm');G.su++}updateBoard();SND.kick();setTimeout(()=>ok?SND.good(.6):SND.bad(.6,1),350);overlay(`<h3>Extra point ${ok?'is good':'is no good'}</h3>`,[['Kick off',()=>endPossession('U',{ev:G.evAfter,next:kickStart()})]])}],['Go for 2',()=>{G.twoPt=true;G.yard=98;G.down=1;G.fd=100;preSnap()},'alt']]);
}
/** a kick takes time too, and like any play it counts if it was off before 0:00 */
function specialTeams(secs){const c=G.c;CLK.burn(c,secs,1);c.untimed=0;if(CLK.whistle(c,'inc')==='tmw')tmw('tmw');const e=CLK.over(c);updateBoard();return e==='half'||e==='end'?e:null}
function doFG(d){const K_=G.userT.roster.K,ok=Math.random()<fgProb(d,K_);SND.kick();setTimeout(()=>ok?SND.scored(1.2):SND.bad(.8,1.4),900);stat(K_,'fga');if(ok){stat(K_,'fgm');G.su+=3}const ee=specialTeams(5);const nx=ok?kickStart():Math.max(20,100-(G.yard-7));G.phase='idle';G.ents=[];updateBoard();overlay(`<h3>${d}-yard field goal ${ok?'is good':'is no good'}</h3>${ok?'':`<p>${esc(G.oppT.name)} take over at their ${nx}.</p>`}`,[['Continue',()=>endPossession('U',{ev:ee,next:nx})]])}
function doPunt(){SND.kick();const Pp=G.userT.roster.P,d=Math.round(gauss(46+(Pp.ovr-75)*.15,6)),land=G.yard+d,ret=Math.random()<.35?0:Math.max(0,Math.round(gauss(9,6)));const nx=land>=100?20:clamp(100-land+ret,1,99);const ee=specialTeams(ri(6,9));G.phase='idle';G.ents=[];overlay(`<h3>Punt, ${land>=100?'touchback':d+' yards'}</h3><p>${esc(G.oppT.name)} start at their ${nx}.</p>`,[['Continue',()=>endPossession('U',{ev:ee,next:nx})]])}
function doKneel(){const c=G.c;CLK.burn(c,2,1);c.due=0;c.run=true;G.yard=Math.max(1,G.yard-1);G.down++;
  if(G.oto>0&&c.clock>0){G.oto--;c.run=false;toast(`${G.oppT.abbr} timeout`)}else if(c.clock>120&&c.clock<=160)CLK.burn(c,38);else CLK.burn(c,38,1);if(c.clock<=0&&periodOver())return;updateBoard();
  if(G.down>4)return overlay('<h3>Turnover on downs</h3>',[['Continue',()=>endPossession('U',{ev:null,next:100-G.yard})]]);
  c.run=false;preSnap()}
function endGame(){
  G.phase='over';G.ents=[];G.down=0;G.poss=null;hint('');updateBoard();
  const{m,onEnd,su,so}=G,res=su>so?'Win':su<so?'Loss':'Tie';
  if(season&&season.car&&!onEnd&&m){const hs=G.userHome?su:so,as=G.userHome?so:su;G=null;hideOv();CAR.after({hs,as},m);show('hub');renderHub();return}
  overlay(`<p class="kicker">Final${G.ot?', overtime':''}</p><h2>${res}</h2><p class="big">${G.userT.abbr} ${su} - ${so} ${G.oppT.abbr}</p>`,[['Continue',()=>{G=null;hideOv();if(onEnd)onEnd({su,so});else renderTitle()}]]);
}
function simRest(){
  if(!G)return;
  const st={s:[G.su,G.so],q:G.c.q,clock:Math.max(1,G.c.clock),qLen:G.c.qLen,poss:0,yard:G.yard,open:G.openRecv==='U'?0:1,ot:G.ot?[G.ot.U,G.ot.O]:null};
  const r=simFrom([G.userT,G.oppT],st,G.playoff);G.su=r.hs;G.so=r.as;hideOv();endGame();
}
function playIntro(){const done=arguments[0],g=G;loadShow(true);m3Load().then(()=>{loadShow(false);if(G!==g)return;g.prac?pracNext():M3D.intro(done)}).catch(()=>{loadShow(false);M3D.fail('The stadium could not load. Check your connection, then try again.')})}
const lastNameOf=n=>{const w=String(n||'').trim().split(/\s+/).filter(Boolean);let i=w.length-1;while(i>0&&/^(jr\.?|sr\.?|ii|iii|iv|v)$/i.test(w[i]))i--;return(w[i]||'').toUpperCase()};
const canAim=()=>G&&G.phase==='live'&&G.play&&G.play.kind==='pass'&&G.qb.hasBall&&G.qb.down<=0;
for(const ev of['contextmenu','selectstart'])document.addEventListener(ev,e=>{if(TOUCH&&!(e.target.closest&&e.target.closest('input,textarea,select')))e.preventDefault()});
const roleFor=code=>{const m=/^(Digit|Numpad)([1-5])$/.exec(code);return m?RCV[+m[2]-1]:null};
const ARROW={KeyW:'right',KeyS:'left',KeyA:'up',KeyD:'down'};
addEventListener('keydown',e=>{
  if(!G||$('#game').classList.contains('hidden'))return;
  if(e.target&&e.target.tagName==='INPUT')return;
  const k=e.key,lk=k.toLowerCase();
  if(ARROW[e.code]&&!e.ctrlKey&&!e.metaKey)K[ARROW[e.code]]=1;
  if(k===' ')e.preventDefault();
  
  
  
  
  
  
  if(G.phase==='pre'&&!ovOpen()){if(k===' ')hustle();else if(lk==='t')callTimeout();return}
  if(k==='Enter'&&ovOpen()){const b=$('#ov .btn.primary')||$('#ov .ov-btns .btn');if(b){e.preventDefault();b.click()}return}
  if(DFX){e.preventDefault();if(k==='Escape')dfxSkip();else if(k===' '||k==='Enter'){if(DFX.ended){const b=$('#dfNext');if(b)b.click()}else if(DFX.rp)DFX.rp.skip=1;else dfxNext()}return}
  
  switch(G.phase){
    case'set':
      
      if(k===' ')snap();else if(/^[1-4]$/.test(k)&&G.calls&&!G.prac)CALLS.use(+k-1);else if(lk==='t')callTimeout();else if(lk==='s')doSpike();
      break;
    case'live':
      if(G.play.kind==='pass'&&G.qb.hasBall){const rr=roleFor(e.code);if(rr&&!e.repeat&&M3D.eyesTo)M3D.eyesTo(G.R[rr]);if(k===' '&&!e.repeat&&M3D.press)M3D.press(true);if(lk==='x')throwAway()}
      break;
    case'run':{const mv={j:'juke',k:'spin',l:'hurdle',h:'stiff'}[lk];if(mv)tryMove(mv);else if(k===' '){if(!e.repeat){tryMove('smart');}}break}
  }
});
addEventListener('keyup',e=>{if(e.key===' '&&window.M3D&&M3D.press)M3D.press(false);if(ARROW[e.code])K[ARROW[e.code]]=0;});
addEventListener('blur',()=>{K.up=K.down=K.left=K.right=0});
let keysHTML='';
const M3V='20270102052831';
window.M3D=window.M3D||{};
function m3Load(){return M3D.p||(M3D.p=new Promise((res,rej)=>{const s=document.createElement('script');s.src='engine.js?v='+M3V;s.onload=()=>M3D.assets.then(res,rej);s.onerror=rej;document.head.appendChild(s)}).catch(e=>{M3D.p=null;throw e}))}
// the reminder goes away after a few throws
let pTips=null;function passTips(){if(pTips==null)try{pTips=+localStorage.getItem('gridiron_passn')||0}catch(e){pTips=0}return pTips<3}
function passTipUsed(){passTips();if(pTips<4){pTips++;try{localStorage.setItem('gridiron_passn',pTips)}catch(e){}}}
function keyGuide(){
  const kb=(k,l)=>`<span><kbd>${k}</kbd> ${l}</span>`;
  if(TOUCH){const t=x=>`<span>${x}</span>`;switch(G.phase){case'pre':return '';case'set':return t('');case'live':return G.play&&G.play.kind==='pass'&&G.qb.hasBall&&passTips()?t('Drag to look. Tap to throw. Hold for a bullet.'):t('');case'air':return t('');case'run':return t('Stick steers. Swipe up to hurdle, down to spin, sideways to juke.');default:return''}}
  if(G.phase==='set')return kb('Drag','look around')+kb('Click or Space','snap')+kb('1-4','choose the play')+(canTime()?kb('T','timeout'):'');if(G.phase==='live'&&G.play&&G.play.kind==='pass'&&G.qb.hasBall)return kb('Drag','look')+kb('1-5','look at a receiver')+kb('Click or Space','throw, hold for zip')+kb('W S A D','move, run past the line to scramble')+kb('X','throw away');if(G.phase==='run')return kb('W A S D','steer')+kb('Hold Q','look back')+kb('Space','right move')+kb('J K L H','juke, spin, hurdle, stiff arm')
  return ovOpen()?kb('Enter','continue'):'';
}
const J={x:0,y:0};
let TOUCH=false;
let tcKey='';
function setTouch(on){if(TOUCH===on)return;TOUCH=on;document.body.classList.toggle('touch',on);tcKey='';keysHTML='';}
(function initTouch(){setTouch(true);
  const zone=$('#jzone'),joy=$('#joy'),knob=$('#knob');let jid=null,cx=0,cy=0;const R=56;
  const home=()=>{joy.style.left='';joy.style.top='';joy.style.bottom='';joy.classList.remove('live')};
  const upd=e=>{let dx=(e.clientX-cx)/R,dy=(e.clientY-cy)/R;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}{const a=Math.abs(dx)<.16?0:dx,b=Math.abs(dy)<.16?0:dy;{J.x=-b;J.y=a}}knob.style.transform=`translate(${dx*R*.62}px,${dy*R*.62}px)`};
  zone.addEventListener('pointerdown',e=>{e.preventDefault();jid=e.pointerId;try{zone.setPointerCapture(jid)}catch(_){}cx=e.clientX;cy=e.clientY;joy.style.left=(cx-64)+'px';joy.style.top=(cy-64)+'px';joy.style.bottom='auto';joy.classList.add('live');upd(e)});
  zone.addEventListener('pointermove',e=>{if(e.pointerId===jid)upd(e)});
  const end=e=>{if(e.pointerId!==jid)return;jid=null;J.x=J.y=0;knob.style.transform='';home()};zone.addEventListener('pointerup',end);zone.addEventListener('pointercancel',end);
  const tb=$('#tbtns');
  tb.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-act]');if(!b||!G)return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}b.classList.add('down');const a=b.dataset.act;
    if(a==='lookb'){if(M3D.look)M3D.look(e.pointerId);return}
    if(navigator.vibrate)try{navigator.vibrate(8)}catch(_){}touchAct(a)});
  const tend=e=>{if(M3D.look)M3D.look(null,e.pointerId);document.querySelectorAll('#tbtns .down').forEach(x=>x.classList.remove('down'));};
  tb.addEventListener('pointerup',tend);tb.addEventListener('pointercancel',tend);
  $('#tmini').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&G)touchAct(b.dataset.act)});
  addEventListener('pointerdown',e=>{if(e.pointerType==='touch')setTouch(true)},{capture:true});
})();
function touchAct(a){
  switch(a){case'snap':return snap();
    case'to':return callTimeout();case'spike':return doSpike();
    case'fs':{const el=document.documentElement;if(document.fullscreenElement)document.exitFullscreen&&document.exitFullscreen();else el.requestFullscreen&&el.requestFullscreen().then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(_){}}).catch(()=>{});return}}
}
const SLOT=(a,r,s)=>{const t=a*Math.PI/180;return{x:Math.round(-46+Math.cos(t)*r),y:Math.round(-46-Math.sin(t)*r),s}};
const PRI={x:-46,y:-46,s:84};
function syncTouch(){
  const tc=$('#tc');if(!TOUCH||!G||$('#game').classList.contains('hidden')){if(!tc.classList.contains('hidden'))tc.classList.add('hidden');return}
  {const bug=$('#bug');if(bug)bug.style.visibility=(G.phase==='over')?'hidden':''}
  const ph=G.phase,c=G.carrier,passing=ph==='live'&&G.play&&G.play.kind==='pass'&&G.qb.hasBall,stick=ph==='run';
  let btns=[],mini=[];
  {const T_=canTime(),Sp=canSpike()&&!T_,hot=CLK.ends(G.c)&&G.c.clock<=120,ex=T_?[{a:'to',l:'Timeout',i:'',pet:hot,...SLOT(186,118,hot?74:62)}]:Sp?[{a:'spike',l:'Spike',i:'',pet:1,...SLOT(186,118,70)}]:[];
  if(ph==='set')btns=[{a:'snap',l:'SNAP',i:'\u25B6',pri:1},...ex];else if((ph==='dead'||ph==='pre')&&!ovOpen())btns=ex}
  if(ph==='run'&&c)btns=G.runT>.35?[{a:'lookb',l:'LOOK BACK',i:'\u21A9',pri:1,s:60,px:-34,py:-206}]:[];// 3D: swipe for moves, hold to look over your shoulder
  
  
  
  if(document.documentElement.requestFullscreen&&!STANDALONE)mini.push(['fs','\u26F6']);
  const key=ph+'|'+stick+'|'+JSON.stringify(btns)+JSON.stringify(mini);
  if(key!==tcKey){tcKey=key;tc.style.setProperty('--tc',G.userT.c1);
    $('#tbtns').innerHTML=btns.map(b=>{const P=b.pri?{x:b.px??PRI.x,y:b.py??PRI.y,s:b.s||PRI.s}:b;const st=`--x:${P.x}px;--y:${P.y}px;--s:${P.s}px;`;
      return `<button class="tb${b.pri?' pri':''}${b.pet?' pet':''}" data-act="${b.a}" style="${st}" aria-label="${b.l}"><i>${b.i}</i><b>${b.l}</b></button>`}).join('');
    $('#tmini').innerHTML=mini.map(([a,l,c])=>`<button class="tm2 ${c||''}" data-act="${a}">${l}</button>`).join('')}
    tc.classList.toggle('stick',stick||!!passing);tc.classList.toggle('pocket',!!passing);if(!passing&&tc._pk){tc._pk=0;J.x=J.y=0}if(passing)tc._pk=1;if(tc.classList.contains('hidden'))tc.classList.remove('hidden');
}
// leaving the app mid-play holds the play until you tap
let HELD=false,VIEWP=false; // VIEWP: the view panel is open, so the play waits while you look
const holdOff=()=>{HELD=false;$('#held').classList.add('hidden');audWake()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G&&['live','air','run'].includes(G.phase)){HELD=true;$('#held').classList.remove('hidden')}J.x=J.y=0;try{AC&&AC.suspend()}catch(e){}}else if(!HELD&&AC)audWake()});
$('#held').addEventListener('click',holdOff);
// time eases for a moment as the ball gets to a man, so you can see the hands that decide it
function easeTime(dt){if(!G)return 1;let w=window.M3D&&M3D.easing&&M3D.easing()||1;
  // a man winding up to hit you: a breath to see it coming
  if(w===1&&G.phase==='run'&&G.tokD&&G.tokD.wind>0)w=.74;
  if(w===1&&G.phase==='live'&&G.qb&&G.qb.hasBall&&G.play&&G.play.kind!=='run'&&G.ents.some(d=>d.side==='D'&&d.rush&&!d.eng&&d.down<=0&&dist(d,G.qb)<3.6))w=1-.45*Math.min(1,rf(Rt(G.qb.p,'poc')));
  G.bt=(G.bt??1)+(w-(G.bt??1))*(1-Math.exp(-dt*(w<1?14:6)));return G.bt}
// 60 pictures a second in play, 30 while a menu is over the field. A 120 Hz screen would otherwise do twice the work and heat the phone
let drawn=0,owed=0;
function loop(ts){
  if(ts-last<12&&!M3D.noAdapt){requestAnimationFrame(loop);return}
  let dt=Math.max(0,Math.min(.05,(ts-last)/1000));last=ts;dt*=easeTime(dt);
  if(G&&!HELD&&!$('#game').classList.contains('hidden')&&!(typeof phonePaused==='function'&&phonePaused()))try{if(!VIEWP)step(dt);owed+=dt;const rest=M3D.rest=VIEWP||ovOpen()||!!DFX;if(G&&M3D.render&&(!rest||ts-drawn>30||M3D.noAdapt)){drawn=ts;const d=Math.min(.05,owed);owed=0;M3D.render(d)}if(G){const h=keyGuide();if(h!==keysHTML){keysHTML=h;$('#keys').innerHTML=h}syncTouch()}}catch(err){console.error(err)}
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
const hashS=str=>{let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
function utModal(html,btns=[]){try{SND.open()}catch(_){}const m=$('#utm');m.classList.remove('hidden');m.innerHTML=`<div class="panel">${html}<div class="ov-btns"></div></div>`;const box=m.querySelector('.ov-btns');for(const [l,fn,cls] of btns){const b=document.createElement('button');b.className='btn '+(cls||'primary');b.textContent=l;b.onclick=fn;box.appendChild(b)}m.onclick=e=>{if(e.target===m)closeModal()}}
const closeModal=()=>$('#utm').classList.add('hidden');
function toastUT(t){const el=$('#uttoast');el.textContent=t;el.className='uttoast show';clearTimeout(toastUT.h);toastUT.h=setTimeout(()=>el.className='uttoast',1600)}
const AKEY='gridiron_audio_v1';
let AUD=(()=>{try{return Object.assign({sfx:.8,crowd:.6},JSON.parse(localStorage.getItem(AKEY))||{})}catch(e){return{sfx:.8,crowd:.6}}})();
const audSave=()=>{try{localStorage.setItem(AKEY,JSON.stringify(AUD))}catch(e){}};
let AC=null;
let BUS=null;
function ac(){if(AC)return AC;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();
  const m=AC.createGain();m.gain.value=.9;const comp=AC.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=3;m.connect(comp);comp.connect(AC.destination);
  const mk=(v,to)=>{const g=AC.createGain();g.gain.value=v;g.connect(to||m);return g};
  BUS={m,sfx:mk(AUD.sfx),crowd:mk(AUD.crowd)};BUS.duck=mk(1,BUS.crowd);
  
  if(G&&!$('#game').classList.contains('hidden'))SND.crowdOn()}catch(e){AC=null}return AC}
const CRB={buf:new Map(),loading:false};
async function crowdLoad(){if(CRB.loading)return;CRB.loading=true;try{const [j,bin]=await Promise.all([fetch('vo/crowd.json?v=20261229b').then(r=>r.json()),fetch('vo/crowd.mp3?v=20261229b').then(r=>r.arrayBuffer())]);const c=ac();if(!c)return;
  for(const k in j){const [o,l,a,p]=j[k];try{const b=await c.decodeAudioData(bin.slice(o,o+l));if(p){b.ls=a;b.le=a+p}CRB.buf.set(k,b)}catch(e){}}SND.crowdSmp()}catch(e){}}
const SFXB={buf:new Map(),loading:false,ready:false};
async function sfxLoad(){if(SFXB.loading)return;SFXB.loading=true;try{const [j,bin]=await Promise.all([fetch('vo/real.json?v=20261229b').then(r=>r.json()),fetch('vo/real.bin?v=20261229b').then(r=>r.arrayBuffer())]);const c=ac();if(!c)return;
  for(const k in j){const [o,l,a,p]=j[k];try{const b=await c.decodeAudioData(bin.slice(o,o+l));if(p){b.ls=a;b.le=a+p}const base=k.replace(/_\d+$/,'');if(!SFXB.buf.has(base))SFXB.buf.set(base,[]);SFXB.buf.get(base).push(b)}catch(e){}}SFXB.ready=true}catch(e){}}
function sP(k,v=1,o={}){const c=AC,L=SFXB.buf.get(k);if(!c||!BUS||!L||!L.length||AUD.sfx<=0)return false;const s=c.createBufferSource(),g=c.createGain();s.buffer=L[Math.floor(Math.random()*L.length)];const j=o.jit??.035;s.playbackRate.value=(o.rate||1)*(1-j+Math.random()*j*2);g.gain.value=v;s.connect(g);g.connect(o.bus||BUS.sfx);const t=c.currentTime+(o.at||0);s.start(t);if(o.max){g.gain.setValueAtTime(v,t+Math.max(0,o.max-.15));g.gain.linearRampToValueAtTime(0,t+o.max);s.stop(t+o.max+.02)}return s}
const audWake=()=>{const c=ac();if(c&&c.state!=='running')c.resume().catch(()=>{});if(c&&!CRB.loading)crowdLoad();if(c&&!SFXB.loading)sfxLoad()};
addEventListener('pointerdown',audWake,{capture:true,passive:true});
addEventListener('keydown',audWake,{capture:true});
function audApply(){if(!BUS)return;const t=AC.currentTime;BUS.sfx.gain.setTargetAtTime(AUD.sfx,t,.05);BUS.crowd.gain.setTargetAtTime(AUD.crowd,t,.05)}
const SND={
  click(){sP('ui_click',.8)},tab(){sP('ui_tab')},back(){sP('ui_back')},open(){sP('ui_open',.8)},
  whoosh(v=1){sP('gm_throw',.85*v)},
  pads(v=1){sP('gm_pads',v)},
  snap(){sP('gm_snap')},
  catchSmack(){sP('gm_catch')},
  ground(){sP('gm_ground')},
  crunch(big){sP(big?'gm_bighit':'gm_tackle',big?1:.85)},
  squeak(){sP('gm_cut',.9)},
  whistle(two){sP(two?'gm_whistle2':'gm_whistle',.7)},
  horn(){sP('gm_horn')},buzzer(){sP('gm_buzzer')},
  kick(){sP('gm_kick')},
  // crowd
  crowdOn(){if(!AC||!BUS||SND._cr)return;if(!CRB.buf.has('bed'))return;const c=AC,t=c.currentTime,mk=(k,v)=>{const s=c.createBufferSource();s.buffer=CRB.buf.get(k);s.loop=true;s.loopStart=s.buffer.ls??.03;s.loopEnd=s.buffer.le??s.buffer.duration-.03;const g=c.createGain();g.gain.value=0;g.gain.setTargetAtTime(v,t,.8);s.connect(g);g.connect(BUS.duck);s.start(t,Math.random()*s.buffer.duration);return{s,g}};
    SND._cr={a:mk('bed',.55),b:mk('bed_hot',0),lv:.6};SND._crT=setInterval(()=>{const C=SND._cr;if(!C||!AC)return;const t2=AC.currentTime,hot=Math.max(0,Math.min(1,(C.lv-.9)/.35)),k=Math.min(1.3,C.lv)*(.92+Math.random()*.16);
      {C.a.g.gain.setTargetAtTime(.75*k*(1-hot*.8),t2,.7);C.b.g.gain.setTargetAtTime(.8*k*hot,t2,.7)}},700)},
  crowdSmp(){if(!SND._cr&&G&&!$('#game').classList.contains('hidden')&&CRB.buf.has('bed'))return SND.crowdOn()},
  cOne(k,v,at=0){if(!AC||!BUS||!CRB.buf.has(k))return false;const c=AC,s=c.createBufferSource(),g=c.createGain();s.buffer=CRB.buf.get(k);s.playbackRate.value=.94+Math.random()*.12;g.gain.value=v;s.connect(g);g.connect(BUS.duck);s.start(c.currentTime+at);return true},
  cheer(a=1){try{if(G)G.cheer=Math.max(G.cheer||0,a*1.5)}catch(e){}
    if(a<.9)SND.cOne('pop',.55+.5*a);else if(a<1.7)SND.cOne(Math.random()<.5?'roar':'roar2',.6+.25*a);else{SND.cOne('roar2',.9+.15*a);SND.cOne('roar',.5,.35)}},
  groan(a=1){SND.cOne('groan',.5+.45*a)},
  ooh(){SND.cOne('ooh',.85)},
  boo(a=1){SND.cOne('boo',.5+.4*a)},
  crowdOff(){SND.hush(false);const C=SND._cr;if(!C)return;clearInterval(SND._crT);const t=AC.currentTime;for(const x of [C.a,C.b]){x.g.gain.setTargetAtTime(0,t,.3);try{x.s.stop(t+1.2)}catch(e){}}SND._cr=null},
  // a deep ball is up: everybody holds their breath
  hush(on){if(!BUS)return;const t=AC.currentTime,g=BUS.duck.gain;g.cancelScheduledValues(t);g.setTargetAtTime(on?.05:1,t,on?.25:.03)},
  // the few of our fans who made the trip
  few(){SND.cOne('pop',.16,.4);SND.cOne('pop',.1,1.3)},
  // my team scored. At home they roar. On the road the place goes quiet, apart from our few
  scored(a){const H=G.userHome;if(H){SND.cheer(a);if(a>2)SND.horn()}else{SND.groan(.5);SND.few()}SND.crowdLevel(H?1.3:.2);setTimeout(()=>SND.crowdLevel(.7),6000)},
  // something good or bad for my team. r: how loud the other building is when it goes wrong for us
  good(a){if(G.userHome)return SND.cheer(a);if(a>=1)SND.groan(a*.5);if(a>=.6)SND.few()},
  bad(a,r=a){G.userHome?SND.groan(a):SND.cheer(r)},
  crowdLevel(x){if(SND._cr)SND._cr.lv=x}};
addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.btn,.tab,.tm2,[data-tab]');if(!t||t.classList.contains('sfxb'))return;if(t.matches('.tab,[data-tab]'))SND.tab();else if(/^(close|back|cancel|later|no)$/i.test((t.textContent||'').trim())||t.classList.contains('alt'))SND.back();else SND.click()},{capture:true});
// What the building does. good() and bad() are from your side; on the road the crowd belongs to the other team.
const crunchTime=()=>Math.abs(G.su-G.so)<=8&&(G.c.q>=4&&G.c.clock<=300||G.c.q>=5);
/** a deep ball has come down and the noise comes back */
function deepEnd(k){G.deep=false;SND.hush(false);
  if(k==='catch'){SND.good(2);if(G.userHome)SND.crowdLevel(1.3)}else if(k==='inc')SND.bad(.7,1)}
/** your play is over */
function playSound(kind,gain){const deep=G.deep,td=kind==='td';if(deep)deepEnd(kind);
  if(!td)SND.crowdLevel(.6+(crunchTime()?.3:0));
  if(td)return SND.scored(2.2);
  if(kind!=='safety')setTimeout(()=>SND.whistle(),120);
  if(kind==='int')SND.bad(1.2,deep?1.9:1.2);else if(kind==='sack'){SND.crunch(true);SND.bad(.5,1.2)}else if(kind==='inc')SND.ground();else if(kind==='fumlost')SND.bad(1.3,1.7);else if(kind==='safety')SND.bad(1.2,1.7);
  else if(gain>=6&&G.yard+gain>=G.fd)SND.good(.6)}
/** their drive is over */
function driveSound(r){const res=r.result||'';
  if(r.ptsD)SND.scored(r.ptsD===7?2:1.4);else if(r.ptsO>=6){SND.bad(1,2);if(G.userHome)setTimeout(()=>SND.boo(.6),900);else SND.horn()}else if(r.ptsO)SND.bad(.5,1.2);
  else SND.good(/intercept|fumble/i.test(res)?1.6:/downs/i.test(res)?1.2:/punt/i.test(res)?.5:1)}
/** he is loose: nobody ahead of him and moving */
function runSound(){const c=G.carrier;if(G.inOpen||!c||c.x-10-G.yard<6||Math.hypot(c.vx,c.vy)<=5||G.ents.some(d=>d.side==='D'&&d.down<=0&&!d.eng&&d.x>c.x-.5&&dist(d,c)<7))return;
  G.inOpen=true;SND.good(.8);SND.crowdLevel(G.userHome?1:.35)}
function openAudio(){audWake();
  utModal(`<h2>Sound</h2><div class="audrow"><label>Field and players <input type="range" min="0" max="1" step=".05" id="avS" value="${AUD.sfx}"></label><label>Crowd <input type="range" min="0" max="1" step=".05" id="avC" value="${AUD.crowd}"></label></div><p class="row"><button class="btn" id="avSfx">Sound test</button></p>`,[['Close',closeModal,'alt']]);
  const up=()=>{AUD.sfx=+$('#avS').value;AUD.crowd=+$('#avC').value;audSave();audApply()};['#avS','#avC'].forEach(k=>$(k).oninput=up);
  $('#avSfx').onclick=openSoundTest;
}
const SFX_GROUPS=[['ui_','Menus'],['gm_','Gameplay'],['lp_','Loops']];
const SFX_NAMES={ui_click:'Button',ui_tab:'Tab',ui_back:'Back',ui_open:'Popup',gm_pads:'Pad pops',gm_stepw:'Wet footstep',gm_grunt:'Grunts',gm_effort:'Effort',gm_hurt:'Hurt',gm_heart:'Heartbeat',lp_cloth:'Jersey while running',lp_rain:'Rain',gm_snap:'Snap',gm_whistle:'Whistle',gm_whistle2:'Double whistle',gm_throw:'Throw',gm_catch:'Catch',gm_ground:'Incomplete',gm_tackle:'Tackle',gm_bighit:'Big hit',gm_cut:'Cleat cut',gm_step:'Footstep',gm_kick:'Kick',gm_horn:'TD horn',gm_buzzer:'Quarter buzzer'};
function openSoundTest(){audWake();const keys=[...SFXB.buf.keys()];
  const body=!keys.length?'<p class="muted">Sounds are still loading. Close this and try again in a few seconds.</p>':SFX_GROUPS.map(([p,n])=>{const ks=keys.filter(k=>k.startsWith(p));if(!ks.length)return'';return`<p class="kicker">${n}</p><p class="row" style="flex-wrap:wrap;gap:6px">${ks.map(k=>`<button class="btn sfxb" data-k="${k}">${esc(SFX_NAMES[k]||k.replace(p,'').replace(/_/g,' '))}${SFXB.buf.get(k).length>1?' ×'+SFXB.buf.get(k).length:''}</button>`).join('')}</p>`}).join('');
  utModal(`<h2>Sound test</h2><div style="max-height:62vh;overflow:auto">${body}</div>`,[['Back',openAudio,'alt']]);
  document.querySelectorAll('.sfxb').forEach(b=>b.onclick=e=>{e.stopPropagation();sP(b.dataset.k)})}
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
{const h=$('#instHint');if(h&&!STANDALONE&&/iPhone|iPad|Android/.test(navigator.userAgent))h.classList.remove('hidden')}
const DATA_EXAMPLE={teams:[{id:'1',city:'River City',name:'Otters',abbr:'RCO',color:'#1d6fa5',alternateColor:'#f2c94c'},{id:'2',city:'Hill Valley',name:'Hawks',abbr:'HVH',color:'#7f1d1d',alternateColor:'#e9d8a6'}],
 players:[{name:'Sam Rivera',position:'QB',team:'RCO',number:7,ratings:{throwPower:91,throwAccuracy:88,awareness:84,speed:76}},{name:'Lee Park',position:'WR',team:'RCO',number:11,overall:86},{name:'Kai Moss',position:'RB',team:'HVH',number:22,stats:{rushingYards:1350,rushingTouchdowns:12}},{name:'Ty Grant',position:'DE',team:'HVH',number:94,stats:{sacks:11,tackles:48}}]};
function openData(){show('data');renderData()}
function renderData(){
  $('#dStatus').innerHTML=DATA?`<b>Imported:</b> ${DATA.teams.length} teams, ${DATA.players.length} players, loaded ${new Date(DATA.at).toLocaleDateString()}. ${DATA.teams.length===32?'Franchise mode can use these teams (start a new franchise).':'Franchise needs exactly 32 teams, so it keeps the built-in league.'}`:'Using the built-in fictional league.';
  $('#dClear').disabled=!DATA;
}
function doImport(raw){const say=t=>{$('#dMsg').textContent=t};try{const d=importData(raw);DATA=d;let full=false;try{localStorage.setItem(DKEY,JSON.stringify(DATA))}catch(e){full=true}applyData();renderData();
  say(full?'Imported, but it was too large to save in this browser. It will last until you reload.':`Imported ${d.teams.length} teams and ${d.players.length} players.`)}catch(err){say('Could not import: '+(err&&err.message||err))}}
$('#dImport').onclick=()=>{$('#dMsg').textContent='';doImport($('#dJson').value)};
$('#dFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{$('#dMsg').textContent='';doImport(rd.result)};rd.readAsText(f)};
$('#dExample').onclick=()=>{$('#dJson').value=JSON.stringify(DATA_EXAMPLE,null,2)};
$('#dClear').onclick=()=>{DATA=null;try{localStorage.removeItem(DKEY)}catch(e){}applyData();renderData();$('#dMsg').textContent='Back to the built-in league.'};
$('#bData').onclick=openData;
$('#dataBack').onclick=renderTitle;
loadData();
applyData();
async function autoLeague(){if(location.protocol==='file:')return;const get=async f=>{try{const r=await fetch(f,{cache:'no-cache'});if(!r.ok)return null;const t=await r.text();return t.trim().startsWith('{')?t:null}catch(e){return null}};
  const lg=await get('league.json');if(!lg)return;const fp=lg.length+':'+lg.slice(0,64)+'|0';
  if(DATA&&!DATA.auto)return;if(DATA&&DATA.auto===fp)return;
  try{let d=importData(lg);d.auto=fp;DATA=d;try{localStorage.setItem(DKEY,JSON.stringify(DATA))}catch(e){}applyData();
    if(!$('#title').classList.contains('hidden'))renderTitle()}catch(e){console.warn('league.json',e)}}
renderTitle();autoLeague();
