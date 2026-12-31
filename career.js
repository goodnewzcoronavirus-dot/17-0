// Career rules: coach, stars, cap, contracts, staff, facilities, weekly events, draft, free agents, trades, offseason.
// Screens are in careerui.js. Everything lives in season.car and saves with the season.
const CAR=(()=>{
const C=()=>season.car,U=()=>season.teams[season.user];
// ---------- numbers to tune ----------
const MAXS=10,CAP0=150,CAPUP=10,CAPCOST=20;const capCost=()=>CAPCOST+(C().cap-CAP0);
const PAY={5:34,4.5:28,4:22,3.5:16,3:11,2.5:7,2:4.5,1.5:2.5,1:1.5,.5:1},PMUL={QB:1.6,WR:1.1,OL:.85,DL:1,CB:1,RB:.8,TE:.8,LB:.85,S:.8,K:.25};
const SIGN={5:20,4.5:14,4:9,3.5:5,3:3,2.5:2,2:1,1.5:1,1:1,.5:1};
const FAC={stadium:{n:'Stadium',d:'Fans grow faster after wins'},training:{n:'Training',d:'Players level up faster'},medical:{n:'Medical',d:'Fewer injuries, fresher legs'}},FMAX=5,facCost=l=>(l+1)*3;
const UP=8,UPS=5,BK=12,BKS=7; // one level up, one breakout (speed moves less because it counts for more)
const PRAC={easy:{n:'Easy',xp:.7,c:6,d:'Fresh legs, slow growth'},normal:{n:'Normal',xp:1,c:0,d:'Balanced'},hard:{n:'Hard',xp:1.4,c:-7,d:'Fast growth, tired bodies'}};
const TRAIT={scout:{n:'Scout',d:'3 extra scouting reports in the draft'},teacher:{n:'Teacher',d:'His side learns 25% faster'},healer:{n:'Healer',d:'His side recovers faster'},loved:{n:"Players' coach",d:'His side stays happier'},crowd:{n:'Showman',d:'Fans grow every week'}};
// ---------- who and where ----------
const TEAMS=[['Baltimore','','BAL','#2a1a6e','#b99a45',0,0],['Cincinnati','','CIN','#e8501a','#16181b',0,0],['Cleveland','','CLE','#4a2a0c','#ff5a1f',0,0],['Pittsburgh','','PIT','#17191c','#ffb81c',0,0],
['Houston','','HOU','#0a2036','#c8203a',0,1],['Indianapolis','','IND','#0b3c78','#e8eaec',0,1],['Jacksonville','','JAX','#0a6675','#d2a235',0,1],['Tennessee','','TEN','#3f83bd','#0f2340',0,1],
['Buffalo','','BUF','#0c3a8a','#cf1f2c',0,2],['Miami','','MIA','#0a8b93','#f26a21',0,2],['New England','','NE','#0d2a50','#c01f33',0,2],['New York','Green','NYG2','#14573f','#e9ebe8',0,2],
['Denver','','DEN','#f0541e','#0c2546',0,3],['Kansas City','','KC','#d11f35','#ffbe26',0,3],['Las Vegas','','LV','#15171a','#a6adb1',0,3],['Los Angeles','Sky','LAS','#1784c4','#ffc420',0,3],
['Chicago','','CHI','#0f2140','#d9541a',1,0],['Detroit','','DET','#0f74b0','#b3b9bd',1,0],['Green Bay','','GB','#22503a','#ffb921',1,0],['Minnesota','','MIN','#4d2a80','#ffc531',1,0],
['Atlanta','','ATL','#a31d30','#17191c',1,1],['Carolina','','CAR','#1583c0','#14171a',1,1],['New Orleans','','NO','#1b1c1e','#cdb788',1,1],['Tampa Bay','','TB','#b01f33','#4a4540',1,1],
['Dallas','','DAL','#0d2c56','#aeb6bb',1,2],['New York','Blue','NYB','#123f80','#c42a42',1,2],['Philadelphia','','PHI','#0a4a50','#aab2b6',1,2],['Washington','','WAS','#5c1a1c','#ffb621',1,2],
['Arizona','','ARI','#9b1c33','#e9e7e2',1,3],['Los Angeles','Royal','LAR','#103d94','#ffcf2a',1,3],['San Francisco','','SF','#a81a1f','#b89a62',1,3],['Seattle','','SEA','#0b2850','#69be28',1,3]];
TEAMS.forEach(t=>{if(t[2]==='NYG2')t[2]='NYG'});
const FN='Marcus Devon Tyler Jalen Caleb Dante Elijah Isaiah Jordan Malik Trey Cole Brock Austin Darius Xavier Nolan Reggie Terrence Wes Quinn Zeke Hunter Bryce Andre Mason Logan Kendall Omar Rashad Silas Grant Damon Corey Levi Micah Jace Tobias Desmond Rory Amari Keon Luca Mateo Cyrus Tariq Emmett Garrett Jamal Owen Kofi Tui Sione Rafael Diego Anders Beckett Boone Colt Dax Easton Ezra Felix Gideon Hollis Ibrahim Isaac Jonah Judah Kellan Khalil Lamont Maceo Nico Orlando Percy Quincy Remy Roman Sterling Thaddeus Tremaine Tyrell Vaughn Wade Warrick Yusuf Zion Zaire Bennett Clay Donte Ellis Forrest Hank Ike Jericho Knox'.split(' ');
const LN='Whitaker Okafor Brennan Castillo Holloway Pruitt Vance Mercer Delgado Ashford Kincaid Draper Fontaine Rollins Thorne Bishop Calloway Sutton Abernathy Okoye Lindqvist Barrow Radcliffe Marsh Pemberton Quarles Strickland Tillman Ventura Wakefield Yardley Garrity Huxley Jessup Kowalski Mendez Nakamura Osei Sorensen Trujillo Achebe Blackwood Corrigan Dunleavy Ellery Fairbanks Gentry Hargrove Iverson Juarez Kealoha Lavelle Montclair Nwosu Oduya Pettigrew Ravenel Salazar Tuiasosopo Upshaw Vasquez Wexler Zamora Alston Beaumont Cato Dupree Eastman Falk Gaines Hightower Ingram Jeffcoat Kirkland Lockett Maddox Norwood Ogden Paige Renfro Shelby Tolliver Underhill Vickers Westbrook Younger Ziegler Bledsoe Crenshaw Dillard Everly Farrow Goodwin Haywood Jarvis Kessler'.split(' ');
const TOWN='Tacoma, WA|Yakima, WA|Compton, CA|Fresno, CA|Oakland, CA|Mesa, AZ|El Paso, TX|Tyler, TX|Lubbock, TX|Beaumont, TX|Tulsa, OK|Wichita, KS|Omaha, NE|Fargo, ND|Duluth, MN|Racine, WI|Gary, IN|Flint, MI|Toledo, OH|Akron, OH|Erie, PA|Scranton, PA|Camden, NJ|Newark, NJ|Brockton, MA|Hartford, CT|Buffalo, NY|Norfolk, VA|Durham, NC|Florence, SC|Macon, GA|Valdosta, GA|Pahokee, FL|Ocala, FL|Mobile, AL|Selma, AL|Biloxi, MS|Jackson, MS|Shreveport, LA|Houma, LA|Memphis, TN|Louisville, KY|Laie, HI|Boise, ID|Provo, UT|Pueblo, CO|Reno, NV|Billings, MT'.split('|');
const SK={spd:'Speed',rte:'Route running',hnd:'Hands',agi:'Quickness',arm:'Arm',acc:'Accuracy',poc:'Poise',str:'Power',blk:'Blocking',pbk:'Pass blocking',rbk:'Run blocking',prs:'Pass rush',tak:'Tackling',cov:'Coverage',pwr:'Leg',kac:'Accuracy'};
// a breakout: what he becomes, and the thing you will see on the field
const BREAK={QB:[['Cannon','arm','The ball gets there before the safety does'],['Sniper','acc','Puts it on a man in traffic'],['Escape artist','spd','Runs away from the rush']],
 RB:[['Bulldozer','str','Runs men over instead of going down'],['Home run','spd','Through the hole and nobody catches him'],['Ankle breaker','agi','Makes the first man miss']],
 WR:[['Burner','spd','Runs right past corners deep'],['Route king','rte','Leaves his man behind on the break'],['Sure hands','hnd','Wins the ball with a man on him']],
 TE:[['Safety net','hnd','Catches everything over the middle'],['Mismatch','spd','Too fast for linebackers'],['Extra tackle','blk','Walls off the edge']],
 OL:[['Brick wall','pbk','Gives you all day to throw'],['Road grader','rbk','Opens a hole you can see']],
 DL:[['Sack artist','prs','In the quarterback\'s face at the snap'],['Run stuffer','str','Nothing gets past him inside']],
 LB:[['Enforcer','tak','Nobody breaks his tackles'],['Sideline to sideline','spd','Gets to everything'],['Shadow','cov','Sticks to backs and tight ends']],
 CB:[['Lockdown','cov','His man disappears'],['Ball hawk','hnd','Turns bad throws into picks'],['Track star','spd','Nobody runs past him']],
 S:[['Center fielder','cov','Takes away the deep ball'],['Enforcer','tak','Big hits, no missed tackles'],['Ball hawk','hnd','Turns bad throws into picks']],
 K:[['Big leg','pwr','Points from anywhere past midfield'],['Ice','kac','Never misses the easy ones']]};
const PN={QB:'Quarterback',RB:'Running back',WR:'Receiver',TE:'Tight end',OL:'Lineman',DL:'Defensive line',LB:'Linebacker',CB:'Cornerback',S:'Safety',K:'Kicker',P:'Punter'};
const NUMR={QB:[1,19],RB:[20,39],WR:[10,19],TE:[80,89],OL:[60,79],DL:[90,99],LB:[40,59],CB:[21,39],S:[20,49],K:[1,9],P:[1,9]};
const SLOT={};for(const [k,g] of POS)(SLOT[g]=SLOT[g]||[]).push(k);
const OFFG=['QB','RB','WR','TE','OL','K'];
const side=g=>OFFG.includes(g)?'oc':'dc';
// ---------- players ----------
const stars=o=>Math.max(.5,Math.min(5,Math.floor((o-50)/4.5)/2));
const pay=p=>Math.max(1,Math.round((p.age<=27&&p.pot>p.ovr?(PAY[stars(p.ovr)]*2+PAY[stars(p.pot)])/3:PAY[stars(p.ovr)])*(PMUL[p.pos]||1)*2)/2);
const last=p=>p.name.split(' ').slice(1).join(' ');
const MOOD=[[12,'Toxic'],[32,'Unhappy'],[60,'Okay'],[82,'Happy'],[101,'All in']],mood=p=>MOOD.find(m=>p.mor<m[0])[1],moodN=p=>MOOD.findIndex(m=>p.mor<m[0]);
let usedN=new Set();
function name(){for(let i=0;i<60;i++){const n=pick(FN)+' '+pick(LN);if(usedN.has(n)||(DATA&&DATA.players&&DATA.players.some(p=>p.name===n)))continue;usedN.add(n);return n}return pick(FN)+' '+pick(LN)}
function setOvr(p,o){const W=RW[p.pos],ks=RSET[p.pos].filter(k=>k!=='spd');for(let i=0;i<8;i++){const d=o-ovrFrom(p.pos,p.r);if(!d)break;const w=ks.reduce((s,k)=>s+(p.r[k]<99&&p.r[k]>35?W[k]:0),0)||1;for(const k of ks)p.r[k]=clamp(Math.round(p.r[k]+d/w),35,99)}p.ovr=ovrFrom(p.pos,p.r);if(p.r.spd!=null)p.spd=p.r.spd}
function gen(pos,ovr,o={}){
  const p={id:nid(),name:name(),pos,num:ri(...NUMR[pos]),age:o.age||ri(22,31),r:{},s:{}};p.fc=pos==='OL'||pos==='DL'?ri(20,34):ri(0,19);p.skin=p.fc%5;p.home=pick(TOWN);
  const ks=RSET[pos],W=RW[pos],good=wpick(ks.map(k=>[k,W[k]])),weak=pick(ks.filter(k=>k!==good)),base=GRPSPD0[pos]+(ovr-80)*.3;
  for(const k of ks)p.r[k]=k==='spd'?clamp(Math.round(base+ri(-2,2)+(k===good?5:k===weak?-6:0)),40,99):clamp(ovr+ri(-4,4)+(k===good?11:k===weak?-10:0),35,99);
  if(!ks.includes('spd'))p.spd=clamp(Math.round(base+ri(-4,4)),35,90);
  setOvr(p,ovr);p.best=good;
  p.pot=clamp(Math.max(p.ovr,o.pot||p.ovr+(p.age<=23?ri(4,16):p.age<=26?ri(0,8):0)),50,99);
  p.yrs=o.yrs||ri(1,3);p.sal=o.sal||pay(p);p.mor=o.mor||ri(45,75);p.con=100;p.inj=0;p.lv=o.lv||Math.max(1,Math.round((p.age-21)*.8));p.xp=0;p.up=0;p.log=[];return p}
let NID=0;function nid(){if(season&&season.car)return ++season.car.nid;return ++NID}
const need=p=>100+p.lv*36;
const capUsed=()=>Math.round(C().stars.reduce((s,p)=>s+p.sal,0)*2)/2,capMax=()=>C().cap;
const room=()=>capMax()-capUsed();
const log=(p,t)=>{p.log.push({y:season.year,w:season.phase==='regular'?Math.min(17,season.week+1):0,t});if(p.log.length>16)p.log.splice(3,1)};
const byId=id=>C().stars.find(p=>p.id===id)||(C().fa||[]).find(p=>p.id===id)||(C().cls||[]).find(p=>p.id===id);
const mor=(p,d)=>{p.mor=clamp(p.mor+d,0,100)};
const opts=p=>RSET[p.pos].filter(k=>(p.r[k]??0)<99);
function levelUp(p,k){if(!p.up)return;const b=stars(p.ovr);p.up--;p.r[k]=clamp(p.r[k]+(k==='spd'?UPS:UP),35,99);p.ovr=ovrFrom(p.pos,p.r);if(p.r.spd!=null)p.spd=p.r.spd;p.best=RSET[p.pos].slice().sort((a,b)=>rel(p,b)-rel(p,a))[0];if(stars(p.ovr)>b&&stars(p.ovr)>=4)log(p,`Grew into a ${stars(p.ovr)} star player`);if(p.ovr>=p.pot)p.up=0;fit();save()}
// how good a skill looks next to other men at his position, 0 to 1
const rel=(p,k)=>{const v=p.r[k]??p.spd;return k==='spd'?clamp((v-(GRPSPD0[p.pos]-14))/24,.04,1):clamp((v-45)/54,.04,1)};
// ---------- teams ----------
function aiTeam(b,str){const t={city:b[0],name:b[1],abbr:b[2],c1:b[3],c2:b[4],conf:b[5],div:b[6],roster:{}},st=new Set(shuffle(POS.map(x=>x[0]).filter(k=>k!=='P')).slice(0,9));st.add('QB');
  for(const [k,g] of POS){const s=st.has(k),p=gen(g,s?clamp(Math.round(str+gauss(4,6)),64,98):clamp(Math.round(67+(str-77)*.45+gauss(0,3)),56,79),{});if(s)p.star=1;t.roster[k]=p}calcRatings(t);return t}
const depthOvr=g=>Math.round(63+C()[side(g)].st*3.1);
function makeDepth(){const c=C();c.depth={};for(const [k,g] of POS){const p=gen(g,clamp(depthOvr(g)+ri(-3,3),55,82),{age:ri(23,30)});p.role=1;c.depth[k]=p}}
function tuneDepth(){const c=C();for(const [k,g] of POS)setOvr(c.depth[k],clamp(depthOvr(g)+((c.depth[k].id*7)%7)-3,55,82));fit()}
/** put the healthy stars on the field, role players everywhere else */
function fit(){const c=C(),t=U(),R={};for(const g in SLOT){const S=c.stars.filter(p=>p.pos===g&&!p.inj&&!p.rest).sort((a,b)=>b.ovr-a.ovr);SLOT[g].forEach((k,i)=>R[k]=S[i]||c.depth[k])}t.roster=R;calcRatings(t);lift(t)}
// your stars tilt games more than a role player would, so building them pays off
const LIFT={QB:.24,WR:.13,RB:.13,TE:.08,OL:.09,DL:.13,LB:.11,CB:.13,S:.11};
function lift(t){let o=0,d=0;for(const k in t.roster){const p=t.roster[k];if(p.role||!LIFT[p.pos])continue;const v=Math.max(0,p.ovr-70)*LIFT[p.pos];if(OFFG.includes(p.pos))o+=v;else d+=v}t.off=Math.round(t.off+Math.min(o,10));t.def=Math.round(t.def+Math.min(d,10))}
// the roster as it plays today: tired legs, bad moods and old friends included
function gameT(i,sim){const t=season.teams[i],c=C(),me=i===season.user,n=Object.assign({},t,{roster:{}});
  for(const k in t.roster){const p=t.roster[k];p.s=p.s||{};let d=0,ds=0;if(me){if(!p.role){d+=p.mor>=82?3:p.mor<12?-6:p.mor<32?-3:0;if(p.con<45){d-=4;ds-=5}else if(p.con<65)ds-=2}}else{if(p.ex&&!c.exPlan)d+=6;if(sim)d+=Math.round((c.dyn-4)*.9)}
    if(!d&&!ds){n.roster[k]=p;continue}const r={};for(const q in p.r)r[q]=clamp(p.r[q]+(q==='spd'?ds:d),20,99);n.roster[k]=Object.assign({},p,{r,ovr:clamp(p.ovr+d,20,99),spd:clamp((r.spd??p.spd+ds),30,99),s:p.s})}
  calcRatings(n);if(me)lift(n);return n}
function begin(){const c=C();c.snap={};for(const p of c.stars)c.snap[p.id]=Object.assign({},p.s=p.s||{});grow()}
// opponents get tougher as you win and ease off as you lose
function grow(){const x=clamp(C().dyn/10,0,1),m=(a,b)=>a+(b-a)*x;Object.assign(DIFFS.grow,{boost:Math.round(m(-4,8)),intM:m(.6,2),covM:m(1.25,.62),rush:m(1.3,.72),sim:m(-4,11)})}
// ---------- what he did today ----------
function did(p,d,win){const g=k=>d[k]||0,L=[];let f=0,big=99;const add=(n,o,m)=>{if(n)L.push(`${n} ${n===1?o:(m||o+'s')}`)};
  if(p.pos==='QB'){f=g('py')/25+g('ptd')*4-g('pint')*2+g('ry')/10+g('rtd')*6;big=28;if(g('pa'))L.push(`${g('pc')} of ${g('pa')}, ${g('py')} yards`);add(g('ptd'),'TD');add(g('pint'),'pick')}
  else if(['RB','WR','TE'].includes(p.pos)){f=(g('ry')+g('cy'))/10+(g('rtd')+g('ctd'))*6+g('rec')*.5;big=p.pos==='TE'?16:p.pos==='RB'?29:22;if(g('ra')>1)L.push(`${g('ra')} carries, ${g('ry')} yards`);if(g('rec'))L.push(`${g('rec')} ${g('rec')===1?'catch':'catches'}, ${g('cy')} yards`);add(g('rtd')+g('ctd'),'TD')}
  else if(['DL','LB','CB','S'].includes(p.pos)){f=g('tkl')*.6+g('sck')*4+g('dint')*6;big=p.pos==='DL'?10.5:p.pos==='LB'?10.5:10;add(g('tkl'),'tackle');add(g('sck'),'sack');add(g('dint'),'pick')}
  else if(p.pos==='K'){f=g('fgm')*2.2+g('xpm')*.5;big=9;if(g('fga'))L.push(`${g('fgm')} of ${g('fga')} field goals`)}
  else{const y=d._ty||0;f=y/45;big=10.8;if(y)L.push(`Line opened up ${y} yards`)}
  const mul={QB:1.7,RB:2.4,WR:2.6,TE:3.4,OL:4.2,DL:5.5,LB:3.9,CB:5,S:4.6,K:4.5}[p.pos];
  return{f,line:L.join(', '),big:f>=big,touch:g('rec')+g('ra')+g('tg')*.34,xp:Math.round(12+Math.max(0,f)*mul+(win?6:0))}}
const diff=(p,s0)=>{const d={};for(const k in p.s)d[k]=(p.s[k]||0)-((s0||{})[k]||0);return d};
/** everything that happens between the final whistle and next week */
function after(res,m){
  const c=C(),u=season.user,home=m.h===u,us=home?res.hs:res.as,them=home?res.as:res.hs,opp=season.teams[home?m.a:m.h],win=us>them,tie=us===them,wk=season.week,po=!!m.playoff,rd=po?season.po.round:0;
  const R={us,them,win,tie,opp:opp.city,oppA:opp.abbr,po,label:m.label,men:[],inj:[],cr:0,why:[]};
  let ty=0;for(const p of c.stars){const d=diff(p,c.snap&&c.snap[p.id]);ty+=(d.ry||0)+(d.py||0)}
  if(!c.stars.some(p=>p.pos==='QB'&&!p.rest&&!p.inj))ty=Math.max(ty,us*11+90);
  for(const p of c.stars){
    if(p.inj||p.rest){p.con=clamp(p.con+18+c.fac.medical*4,0,100);mor(p,(56-p.mor)*.06-(p.rest&&!p.inj&&stars(p.ovr)>=3?4:0));continue}
    const d=diff(p,c.snap&&c.snap[p.id]);d._ty=ty;const q=did(p,d,win),co=c[side(p.pos)];
    for(const k in d)if(k!=='_ty'&&d[k])(p.tot||(p.tot={}))[k]=(p.tot[k]||0)+d[k];p.gp=(p.gp||0)+1;
    let xp=q.xp*(1+(c.fac.training-1)*.14)*PRAC[c.prac].xp*(co.tr==='teacher'?1.25:1)*(p.age<=24?1.25:p.age>=31?.65:1);xp=Math.round(xp);
    const b0=clamp(p.xp/need(p),0,1);p.xp+=xp;let ups=0;while(p.xp>=need(p)){p.xp-=need(p);p.lv++;if(p.ovr<p.pot){p.up++;ups++}else R.maxed=(R.maxed||0)+1}
    mor(p,(win?3.5:-3.5)+(q.big?7:0)+(co.tr==='loved'?2:0)+(56-p.mor)*.09);
    if(['WR','RB','TE'].includes(p.pos)&&stars(p.ovr)>=3&&q.touch<1.4){mor(p,-7);p.cold=1}else p.cold=0;
    if(p.prom==='ball'){if(q.touch>=3.4){mor(p,14);R.kept=p.id}else{mor(p,-24);R.broke=p.id;log(p,'You promised him the ball and it never came')}p.prom=null}
    const wear={RB:20,QB:9,WR:13,TE:14,OL:13,DL:16,LB:14,CB:12,S:12,K:3}[p.pos]+(p.age>=30?4:0);
    p.con=clamp(p.con-wear+ri(-3,3)+7+c.fac.medical*2.4+PRAC[c.prac].c*.6+(co.tr==='healer'?5:0),5,100);
    if(p.pos!=='K'&&Math.random()<.028*(p.con<35?2.6:p.con<55?1.5:1)*(1.15-c.fac.medical*.12)){p.inj=wpick([[1,4],[2,4],[3,3],[4,2],[6,1.4],[9,.6]]);R.inj.push([p.id,p.inj]);if(p.inj>=4)log(p,`Hurt against ${opp.city}, out ${p.inj} games`)}
    const tds=(d.rtd||0)+(d.ctd||0)+(p.pos==='QB'?(d.ptd||0):0);
    if(tds&&!p.td1&&p.hg){p.td1=1;log(p,`First touchdown, against ${opp.city}`)}
    if(q.big){p.bigs=(p.bigs||0)+1;if(p.bigs<=2||po)log(p,`${q.line} ${win?'in a win over':'against'} ${opp.city}`)}
    R.men.push({id:p.id,line:q.line,xp,b0,ups,b1:clamp(p.xp/need(p),0,1),big:q.big,f:q.f});
    if(q.big&&!p.nick&&p.age<=28&&!R.brk&&p.pot<99&&c.n>0&&!(c.lastBrk===season.year*100+wk))R.brk=p.id;
  }
  for(const p of c.stars)if(p.inj&&!R.inj.some(x=>x[0]===p.id)){p.inj--;if(!p.inj){p.con=Math.max(p.con,80);R.back=(R.back||[]).concat(p.id)}}
  const tox=c.stars.filter(p=>p.mor<12);if(tox.length&&!win)for(const p of c.stars)if(!tox.includes(p))mor(p,-3);
  R.men.sort((a,b)=>b.f/(b.big?.5:1)-a.f/(a.big?.5:1));
  c.fans=clamp(c.fans+(win?(3.5+c.fac.stadium*.9)*(1.3-c.fans/110):tie?0:-(6.5-c.fac.stadium*.7))+(c.oc.tr==='crowd'?1:0)+(c.dc.tr==='crowd'?1:0),0,100);
  if(win){R.cr=c.fans<33?1:c.fans<66?2:3;R.why.push(['Win',R.cr])}
  if(R.maxed){R.cr+=1;R.why.push(['Star at his ceiling keeps shining',1])}
  c.dyn=clamp(c.dyn+(win?.45:-.65),0,10);for(const s of['oc','dc'])c[s].xp=(c[s].xp||0)+(win?2:1);
  c.exPlan=0;
  if(po)playRound(res);else finishWeek(res);
  if(season.champ===u){R.cr+=10;R.why.push(['Champions',10]);c.titles=(c.titles||0)+1;for(const p of c.stars){p.rings=(p.rings||0)+1;log(p,'Won the title')}}
  c.cr+=R.cr;c.rep=R;R.press=season.champ===u?null:press(R);R.wk=wk;
  c.inbox=season.phase==='regular'||(season.phase==='playoffs'&&userAlive())?events():[];
  if(season.phase==='regular'&&season.week%4===0)refreshFA();c.offers=null;c.rests=0;
  fit();save();return R}
// ---------- choices ----------
// effects are plain data so they save: ['cr',n] credits, ['fans',n], ['mor',id,n], ['team',n], ['xp',id,n], ['con',id,n]...
function run(ops){const c=C();for(const o of ops||[]){const p=typeof o[1]==='number'&&byId(o[1]);
  if(o[0]==='cr')c.cr=Math.max(0,c.cr+o[1]);else if(o[0]==='fans')c.fans=clamp(c.fans+o[1],0,100);else if(o[0]==='team')c.stars.forEach(q=>mor(q,o[1]));
  else if(o[0]==='mor'&&p)mor(p,o[2]);else if(o[0]==='con'&&p)p.con=clamp(p.con+o[2],0,100);else if(o[0]==='xp'&&p){p.xp+=o[2];while(p.xp>=need(p)){p.xp-=need(p);p.lv++;if(p.ovr<p.pot)p.up++}}
  else if(o[0]==='prom'&&p)p.prom=o[2];else if(o[0]==='keep'&&p)p.keep=1;else if(o[0]==='log'&&p)log(p,o[2]);else if(o[0]==='plan')c.exPlan=1;else if(o[0]==='mentor'&&p)p.men=1;else if(o[0]==='play'&&p){p.inj=0;p.con=38}
  else if(o[0]==='sell'&&p){tradeAway(p,o[2],o[3])}else if(o[0]==='sign'){const q=c.visit;if(q)signFA(q)}
  else if(o[0]==='coach')for(const s of['oc','dc'])c[s].xp+=o[1]}
  fit();save()}
const can=ops=>{const c=C();for(const o of ops||[]){if(o[0]==='cr'&&c.cr+o[1]<0)return'Needs '+(-o[1])+' credit'+(o[1]===-1?'':'s');if(o[0]==='sign'){const q=c.visit;return canSign(q)}}return''};
function press(R){if(Math.random()>.6)return null;const c=C(),t=R.men[0]&&byId(R.men[0].id),w=R.men.filter(x=>{const p=byId(x.id);return p&&stars(p.ovr)>=2.5}).slice(-1)[0],b=w&&byId(w.id);
  if(R.win&&t)return{q:`You beat ${R.opp}. Who gets the credit?`,a:[[t.name,[['mor',t.id,10]],last(t)+' happier'],['The coaches',[['coach',4]],'Coaches grow'],['The fans',[['fans',5]],'More fans']]};
  if(!R.win&&!R.tie&&b)return{q:`Reporters want to know what went wrong against ${R.opp}.`,a:[['That one is on me',[['cr',-1],['team',4]],'1 credit, team happier'],[`${last(b)} has to be better`,[['mor',b.id,-16]],last(b)+' unhappy'],['The refs missed plenty',[['fans',3],['team',-2]],'More fans, team less happy']]};return null}
function events(){const c=C(),E=[],S=c.stars,add=(w,e)=>E.push([e,w]),nx=nextMatch(),opp=nx&&season.teams[nx.h===season.user?nx.a:nx.h],up=S.filter(p=>!p.inj);
  const forced=[];
  if(opp){const ex=Object.values(opp.roster).find(p=>p.ex);if(ex&&!ex.met)forced.push({p:snap(ex),k:'He used to be yours',q:`${ex.name} plays for ${opp.city} now, and he wants this one.`,a:[['Thank him on the big screen',[['fans',7]],'Fans love it'],['Build the plan around stopping him',[['plan']],'He loses his edge']]}),ex.met=1}
  for(const p of S)if(p.cold&&!p.inj&&!(p.doorW>season.week-4&&p.doorW<=season.week)&&(p.doorW=season.week+.1))forced.push({id:p.id,k:'At your door',q:`${last(p)} barely saw the ball last week.`,a:[["You'll get it this week",[['mor',p.id,12],['prom',p.id,'ball']],'A promise. He will remember'],['Earn it in practice',[['mor',p.id,-10],['xp',p.id,20]],'Unhappy, but working']]});
  for(const p of S)if(p.inj===1&&stars(p.ovr)>=3&&Math.random()<.5)forced.push({id:p.id,k:'Trainer\'s room',q:`${last(p)} is one week away and begging to play.`,a:[['Let him play',[['play',p.id],['mor',p.id,14],['log',p.id,'Played hurt for you']],'He plays tired'],['Sit him',[['mor',p.id,-5],['con',p.id,10]],'Safe, a little annoyed']]});
  add(3,{k:'Your one free hour',q:'Who do you spend it with?',a:[['The owner',[['cr',1]],'1 credit'],['The media',[['fans',6]],'More fans'],['The team',[['team',6]],'Everyone happier']]});
  const v=up.length&&pick(up);if(v){add(1.4,{id:v.id,k:'Late for a meeting',q:`${last(v)} missed the morning meeting.`,a:[['Fine him',[['mor',v.id,-13]],last(v)+' unhappy'],['Let it slide',[['team',-4]],'The others notice']]});
    add(1.4,{id:v.id,k:'After practice',q:`${last(v)} wants to stay late and work with you.`,a:[['Stay with him',[['xp',v.id,45],['con',v.id,-14],['mor',v.id,5]],'Learns fast, tired Sunday'],['Send him home',[['con',v.id,14]],'Fresh Sunday']]});
    add(1,{id:v.id,k:'In the community',q:`A kids' hospital asked for ${last(v)}.`,a:[['Send him',[['fans',6],['con',v.id,-10]],'More fans, a little tired'],['Not this week',[],'Nothing changes']]})}
  const kid=up.find(p=>p.age<=23&&p.hg&&!p.men),vet=up.find(p=>p.age>=28&&p.mor>30);if(kid&&vet)add(2,{id:kid.id,k:'Rookie wall',q:`${last(kid)} is pressing. ${last(vet)} could take him under his wing.`,a:[['Pair them up',[['xp',kid.id,40],['mor',kid.id,8],['con',vet.id,-8],['mentor',kid.id],['log',kid.id,vet.name+' took him under his wing']],last(kid)+' learns fast'],['He will figure it out',[['mor',kid.id,-5]],'Tougher road']]});
  const cy=S.find(p=>p.yrs===1&&stars(p.ovr)>=3.5&&!p.keep);if(cy&&season.week>8)add(2.5,{id:cy.id,k:'Contract year',q:`${last(cy)} asks if he is in your plans.`,a:[["You're my guy",[['mor',cy.id,14],['keep',cy.id]],'A promise. He will remember'],['We will talk after the season',[['mor',cy.id,-9]],'He is worried']]});
  const tx=S.find(p=>p.mor<20);if(tx)add(3,{id:tx.id,k:'Going public',q:`${last(tx)} told reporters he wants out.`,a:[['Back him anyway',[['cr',-1],['mor',tx.id,20]],'1 credit, he calms down'],['Call him out',[['mor',tx.id,-10],['team',3]],'The others respect it']]});
  if(season.phase==='regular'&&season.week<8){const s=up.filter(p=>p.mor>=12&&stars(p.ovr)>=2.5),p=s.length&&pick(s),t=pick(season.teams.filter(x=>x!==U()));if(p){const r=value(p);add(1.6,{id:p.id,k:'Trade call',q:`${t.city} offers a round ${r} pick for ${last(p)}.`,a:[['Trade him',[['sell',p.id,r,t.abbr]],`Gone, for a round ${r} pick`],['Not for sale',[['mor',p.id,8]],'He hears about it']]})}}
  if(S.length<MAXS){const p=gen(pick(['QB','RB','WR','WR','TE','OL','DL','LB','CB','S']),ri(66,80),{age:ri(24,31),yrs:ri(1,2)});p.sal=pay(p);c.visit=p;add(2.2,{p:snap(p),k:'Free agent visit',q:`${p.name}, a ${stars(p.ovr)} star ${PN[p.pos].toLowerCase()}, wants to play for you.`,a:[['Sign him',[['cr',-SIGN[stars(p.ovr)]],['sign']],`${cost(p)} credit${cost(p)>1?'s':''}, $${p.sal}M a year`],['Pass',[],'Nothing changes']]})}
  const out=forced.slice(0,1);if(!out.length||Math.random()<.35)out.push(wpick(E));return out}
const snap=p=>({name:p.name,pos:p.pos,fc:p.fc,age:p.age,num:p.num});
// ---------- moving players ----------
const value=p=>{let r=stars(p.ovr)>=4?1:stars(p.ovr)>=2.5?2:3;if(p.age>=31)r++;return Math.min(3,r)};
const noTrade=p=>p.mor<12?'Nobody will take him while he is toxic':p.inj?'Nobody trades for a hurt player':season.phase==='regular'&&season.week>=8?'The trade deadline has passed':season.phase==='playoffs'?'No trades in the playoffs':'';
function toTeam(p,t){const ks=SLOT[p.pos],k=ks.slice().sort((a,b)=>t.roster[a].ovr-t.roster[b].ovr)[0];p.star=1;p.ex=(p.hg||p.nick||p.yrsHere>=2)&&stars(p.ovr)>=2.5?1:0;p.rest=0;p.inj=0;p.up=0;p.prom=null;p.keep=0;p.yrs=Math.max(1,p.yrs);t.roster[k]=p;calcRatings(t)}
function leave(p){const c=C();c.stars=c.stars.filter(q=>q!==p);c.gone=(c.gone||[]).concat({name:p.name,pos:p.pos,fc:p.fc,age:p.age,num:p.num,hg:p.hg,nick:p.nick,y:season.year}).slice(-30)}
function hurtTeam(p,n){const c=C();c.stars.forEach(q=>mor(q,-n))}
function tradeAway(p,r,ab){const c=C(),t=season.teams.find(x=>x.abbr===ab)||pick(season.teams.filter(x=>x!==U()));log(p,`Traded to ${t.city} for a round ${r} pick`);if(p.got===season.year)hurtTeam(p,6);if(p.hg||p.nick)c.fans=clamp(c.fans-5,0,100);leave(p);toTeam(p,t);c.picks[r-1]++;fit();save();return t}
function cut(p){const c=C();log(p,'Released');leave(p);if(p.mor<12)c.stars.forEach(q=>mor(q,5));else hurtTeam(p,4);if(p.hg||p.nick)c.fans=clamp(c.fans-4,0,100);if(stars(p.ovr)>=2)toTeam(p,pick(season.teams.filter(x=>x!==U())));fit();save()}
const cost=p=>SIGN[stars(p.ovr)];
const canSign=p=>{const c=C();return!p?'He signed somewhere else':c.stars.length>=MAXS?'You already have 10 stars':c.cr<cost(p)?`Needs ${cost(p)} credits`:room()<p.sal?`Needs $${p.sal}M of cap room`:''};
function signFA(p){const c=C();c.stars.push(p);p.got=season.year;p.star=0;p.ex=0;p.s=p.s||{};p.num=freeNum(p);log(p,'Signed with '+U().city);c.fa=(c.fa||[]).filter(q=>q.id!==p.id);c.visit=null;fit();save()}
function freeNum(p){const c=C(),used=new Set([...c.stars.filter(q=>q!==p).map(q=>q.num),...(c.wall||[]).filter(w=>w.ret).map(w=>w.num)]);if(!used.has(p.num))return p.num;const[a,b]=NUMR[p.pos];for(let i=0;i<60;i++){const n=ri(a,b);if(!used.has(n))return n}for(let n=1;n<100;n++)if(!used.has(n))return n;return p.num}
function refreshFA(off){const c=C();const n=off?14:8,old=off?(c.fa||[]).filter(p=>p.rel):[];c.fa=old.concat(Array.from({length:n},(_,i)=>{const g=pick(['QB','RB','WR','WR','TE','OL','OL','DL','DL','LB','CB','CB','S','K']),o=g==='K'?ri(66,84):off?(i<2?ri(87,95):i<6?ri(79,87):ri(68,80)):(i<1?ri(78,86):ri(63,77)),p=gen(g,o,{age:ri(25,32),yrs:ri(1,3)});p.sal=Math.max(1,Math.round(pay(p)*.92*2)/2);return p})).sort((a,b)=>b.ovr-a.ovr)}
function market(){const c=C(),all=[];for(const t of season.teams)if(t!==U())for(const k in t.roster){const p=t.roster[k];if(p.star&&p.age<=31&&p.ovr>=70)all.push([t.abbr,k])}c.offers=shuffle(all).slice(0,8).sort((a,b)=>offerP(b).ovr-offerP(a).ovr);save()}
const offerT=o=>season.teams.find(t=>t.abbr===o[0]),offerP=o=>offerT(o).roster[o[1]];
const price=p=>{const s=stars(p.ovr);return s>=4.5?[1,2]:s>=4?[1]:s>=3?[2]:[3]};
const canBuy=p=>{const c=C();return c.stars.length>=MAXS?'You already have 10 stars':room()<p.sal?`Needs $${p.sal}M of cap room`:price(p).some(r=>!c.picks[r-1])?'You do not have the picks':season.phase==='regular'&&season.week>=8||season.phase==='playoffs'?'The trade deadline has passed':''};
function buy(o){const c=C(),t=offerT(o),p=offerP(o);if(canBuy(p))return;for(const r of price(p))c.picks[r-1]--;t.roster[o[1]]=Object.assign(gen(p.pos,clamp(p.ovr-ri(4,12),62,88),{}),{star:1});calcRatings(t);const back=p.ex;p.ex=0;p.star=0;p.s=p.s||{};p.got=season.year;p.num=freeNum(p);p.mor=p.mor||60;c.stars.push(p);log(p,back?`Came home to ${U().city}`:`Traded from ${t.city}`);if(back)p.mor=95;c.offers=c.offers.filter(x=>x!==o);fit();save()}
// ---------- one player ----------
const talkCost=p=>p.mor<12?4:p.mor<32?3:p.mor<60?2:1,extCost=p=>Math.max(2,Math.ceil(p.sal/2.5));
function talk(p){const c=C();if(c.cr<talkCost(p)||p.talkW===wkId())return;c.cr-=talkCost(p);p.talkW=wkId();mor(p,22);save()}
const wkId=()=>season.year*100+season.week+(season.phase==='playoffs'?30+season.po.round:0);
function extend(p){const c=C();if(c.cr<extCost(p)||p.mor<20)return;c.cr-=extCost(p);p.yrs++;log(p,'Signed on for another year');mor(p,6);save()}
function rest(p){p.rest=p.rest?0:1;fit();save()}
function breakout(p,i){const b=BREAK[p.pos][i];p.nick=b[0];p.r[b[1]]=clamp(p.r[b[1]]+(b[1]==='spd'?BKS:BK),35,99);p.pot=clamp(p.pot+5,0,99);p.ovr=ovrFrom(p.pos,p.r);if(p.r.spd!=null)p.spd=p.r.spd;p.best=b[1];p.pot=Math.max(p.pot,p.ovr);mor(p,15);log(p,`Broke out against ${C().rep.opp}. Now they call him ${b[0]}`);C().lastBrk=season.year*100+C().rep.wk;C().rep.brk=null;fit();save()}
// ---------- front office ----------
function build(k){const c=C(),l=c.fac[k];if(l>=FMAX||c.cr<facCost(l)||(c.built||{})[k]===wkId())return;c.cr-=facCost(l);c.fac[k]++;(c.built||(c.built={}))[k]=wkId();if(k==='stadium')c.fans=clamp(c.fans+5,0,100);if(k==='training')c.stars.forEach(p=>mor(p,4));if(k==='medical')c.stars.forEach(p=>p.con=clamp(p.con+10,0,100));save()}
function raiseCap(){const c=C();if(c.cr<capCost())return;c.cr-=capCost();c.cap+=CAPUP;save()}
function genCoach(st,tr){return{name:name(),age:ri(38,60),st:st??pick([1,1.5,2,2,2.5,3,3.5,4]),yrs:2,tr:tr??(Math.random()<.65?pick(Object.keys(TRAIT)):null),fc:ri(0,19),xp:0}}
const coachCost=x=>Math.round(2+x.st*2.4+(x.tr?2:0)),coachExt=x=>Math.max(1,Math.round(x.st*1.8));
function staff(){const c=C();c.mkt={oc:[0,1,2].map(()=>genCoach()),dc:[0,1,2].map(()=>genCoach())}}
function hire(s,i){const c=C(),x=c.mkt[s][i];if(c.cr<coachCost(x))return;c.cr-=coachCost(x);if(c[s].tr==='loved')c.stars.filter(p=>side(p.pos)===s).forEach(p=>mor(p,-12));c[s]=x;c.mkt[s].splice(i,1);tuneDepth();save()}
function extendCoach(s){const c=C(),x=c[s];if(c.cr<coachExt(x))return;c.cr-=coachExt(x);x.yrs++;save()}
// ---------- season to season ----------
const madePO=()=>season.po&&season.po.seeds.some(s=>s.includes(season.user));
function goal(){const c=C(),w=c.lastW||0,l=c.lastPO||0;return l>=4?{t:'Win the title again',k:4}:l>=2?{t:'Reach the title game',k:3}:l>=1?{t:'Win a playoff game',k:2}:w>=9?{t:'Make the playoffs',k:1}:{t:`Win ${Math.max(6,Math.min(9,w+3))} games`,w:Math.max(6,Math.min(9,w+3))}}
// 0 missed, 1 made it, 2 won one, 3 title game, 4 champions
function poDepth(){const u=season.user;if(season.champ===u)return 4;if(!madePO())return 0;const g=(season.poLog||[]).filter(x=>x.h===u||x.a===u);const wins=g.filter(x=>x.h===u?x.hs>x.as:x.as>x.hs).length,bye=season.po.seeds.some(s=>s[0]===u);if(g.some(x=>x.r===3))return 3;return wins?2:1}
function endSeason(){ // runs once, when the title game is over
  const c=C(),u=season.user,r=season.rec[u],d=poDepth(),V={y:season.year,rec:recStr(u),d,champ:season.champ,cr:0,lines:[],ret:[],exp:[],aged:[]};
  if(c.goal){const ok=c.goal.w?r.w>=c.goal.w:d>=c.goal.k;V.goal=[c.goal.t,ok];if(ok){c.cr+=5;V.cr=5;c.fans=clamp(c.fans+6,0,100)}else c.fans=clamp(c.fans-8,0,100)}
  c.hist=(c.hist||[]).concat({y:season.year,t:U().abbr,rec:V.rec,d}).slice(-40);c.lastW=r.w;c.lastPO=d;
  const mv=c.stars.filter(p=>p.gp).map(p=>[p,did(p,Object.assign({},p.s,{_ty:3200}),0).f/({QB:20,RB:14,WR:12,TE:8,OL:9,DL:6,LB:8,CB:6,S:6,K:7}[p.pos])]).sort((a,b)=>b[1]-a[1])[0];if(mv&&c.n>0){V.mvp=mv[0].id;mv[0].mvps=(mv[0].mvps||0)+1;log(mv[0],'Team MVP')}
  if(c.n>=2&&r.w>=11||d===4)V.jobs=jobs(2,1);
  if(c.n>=2&&(c.since||0)+2<=c.n&&c.fans<12&&V.goal&&!V.goal[1]){V.fired=1;V.jobs=jobs(3,0)}
  for(const p of c.stars){p.yrsHere=(p.yrsHere||0)+1;p.age++;p.yrs--;p.con=100;p.inj=0;p.rest=0;p.cold=0;p.prom=null;const old=p.pos==='QB'?35:p.pos==='K'?41:31;
    if(p.age>=old){const b=stars(p.ovr);if(p.r.spd!=null){p.r.spd=clamp(p.r.spd-ri(2,5),35,99);p.spd=p.r.spd}for(const k in p.r)if(k!=='spd')p.r[k]=clamp(p.r[k]-ri(0,4),35,99);p.ovr=ovrFrom(p.pos,p.r);p.pot=p.ovr;p.up=0;if(stars(p.ovr)<b)V.aged.push(p.id);
      if(Math.random()<(p.age-old-1)*.22)V.ret.push(p.id)}}
  for(const s of['oc','dc']){const x=c[s];x.age++;x.yrs--;if(x.xp>=22&&x.st<5){x.st+=.5;x.xp=0;V.lines.push(`${s==='oc'?'Offensive':'Defensive'} coordinator ${x.name} is up to ${x.st} stars`)}if(x.age>=66||x.yrs<=0){V.lines.push(`${x.name} ${x.age>=66?'retired':'left, his contract was up'}`);c[s]=genCoach(1,null);c[s].yrs=2}}
  for(const k in c.fac)if(c.fac[k]>1&&Math.random()<.34&&c.n>0){c.fac[k]--;V.lines.push(`${FAC[k].n} slipped to level ${c.fac[k]}`)}
  V.exp=c.stars.filter(p=>p.yrs<=0&&!V.ret.includes(p.id)).map(p=>p.id);
  ageLeague();staff();c.rev=V;c.stage='review';c.inbox=[];tuneDepth();save()}
function ageLeague(){for(const t of season.teams){if(t===U())continue;for(const k in t.roster){const p=t.roster[k];p.age++;p.yrs--;if(p.yrs<=0){p.yrs=ri(1,4);p.sal=pay(p)}
    if(p.star){const o=p.age<=25?Math.min(p.pot,p.ovr+ri(0,6)):p.age<=30?p.ovr+ri(-3,2):p.ovr-ri(1,6);setOvr(p,clamp(o,58,98));if(p.age>=31&&p.r.spd!=null){p.r.spd=clamp(p.r.spd-2,40,99);setOvr(p,p.ovr)}
      if(p.age>35&&Math.random()<.5||p.age>38){if(p.ex)C().wallNews=(C().wallNews||[]).concat(p.name);t.roster[k]=Object.assign(gen(p.pos,ri(66,80),{age:ri(22,25)}),{star:1})}}
    else if(p.age>33)t.roster[k]=gen(p.pos,ri(60,72),{age:ri(22,26)});else setOvr(p,clamp(p.ovr+ri(-3,3),56,78))}calcRatings(t)}}
function jobs(n,good){return shuffle(season.teams.map((t,i)=>i).filter(i=>i!==season.user)).sort((a,b)=>good?0:season.rec[a].w-season.rec[b].w).slice(0,n)}
// a man hangs it up
function retire(p,num){const c=C();log(p,'Retired');c.wall=(c.wall||[]).concat({name:p.name,num:p.num,pos:p.pos,fc:p.fc,nick:p.nick,hg:p.hg,yrs:p.yrsHere,rings:p.rings||0,tot:p.tot||{},log:p.log.slice(-8),ret:num?1:0,y:season.year,t:U().abbr});if(num)c.fans=clamp(c.fans+8,0,100);c.stars=c.stars.filter(q=>q!==p);c.rev.ret=c.rev.ret.filter(i=>i!==p.id);fit();save()}
function ask(p){const happy=p.mor>=82?.86:p.mor>=60?.94:p.mor<32?1.15:1,home=p.hg?.85:1;return{yrs:p.age>=30?1:p.age>=27?2:3,sal:Math.max(1,Math.round(pay(p)*happy*home*2)/2)}}
function resign(p){const c=C(),a=ask(p);if(p.mor<20||capUsed()-p.sal+a.sal>capMax())return;p.yrs=a.yrs;p.sal=a.sal;p.got=season.year;if(p.keep){mor(p,12);p.keep=0}log(p,`Re-signed for ${a.yrs} year${a.yrs>1?'s':''}`);c.rev.exp=c.rev.exp.filter(i=>i!==p.id);save()}
function walk(p){const c=C();if(p.keep){hurtTeam(p,10);p.keep=0;log(p,'You promised to keep him, then let him go')}const t=pick(season.teams.filter(x=>x!==U()));log(p,'Signed with '+t.city);leave(p);c.rev.exp=c.rev.exp.filter(i=>i!==p.id);p.yrs=2;toTeam(p,t);if(p.hg||p.nick)c.fans=clamp(c.fans-4,0,100);fit();save();return t}
// ---------- draft ----------
function openDraft(){const c=C(),order=season.teams.map((t,i)=>i).sort((a,b)=>season.rec[a].w-season.rec[b].w||season.rec[a].pf-season.rec[b].pf);
  c.cls=Array.from({length:104},(_,i)=>{const g=wpick([['QB',.9],['RB',1],['WR',2],['TE',.8],['OL',2.2],['DL',2],['LB',1.3],['CB',1.6],['S',1],['K',.25]]),cur=clamp(Math.round(79-i*.19+gauss(0,3)),54,86),steal=Math.random()<.09,p=gen(g,cur,{age:ri(21,23),lv:1,yrs:3,mor:70});p.pot=clamp(steal?ri(90,99):cur+Math.round(Math.abs(gauss(9,6))),cur+1,99);p.mor=70;return p}).sort((a,b)=>b.ovr-a.ovr);
  c.dr={r:1,order,at:order.indexOf(season.user),sc:5+(c.oc.tr==='scout'?3:0)+(c.dc.tr==='scout'?3:0),log:[],mine:0};c.stage='draft';runTo(c.dr.at);save()}
function aiPick(ti){const c=C(),t=season.teams[ti];if(!c.cls.length)return;const top=c.cls.slice(0,16).map(p=>[p,p.ovr+p.pot*.25+gauss(0,4)]).sort((a,b)=>b[1]-a[1])[0][0];c.cls=c.cls.filter(p=>p!==top);const ks=SLOT[top.pos],k=ks.slice().sort((a,b)=>t.roster[a].ovr-t.roster[b].ovr)[0];if(top.pot>t.roster[k].ovr&&!t.roster[k].ex){setOvr(top,clamp(top.ovr,58,90));top.star=1;t.roster[k]=top;calcRatings(t)}c.dr.log.unshift(`${t.city} took ${top.name}, ${top.pos}`);c.dr.log.length=Math.min(c.dr.log.length,6)}
function runTo(n){const c=C();for(let i=c.dr.i||0;i<n;i++)if(c.dr.order[i]!==season.user)aiPick(c.dr.order[i]);c.dr.i=n}
function scout(p){const d=C().dr;if(p.sc||d.sc<=0)return;d.sc--;p.sc=1;save()}
const rookSal=(p,r)=>p.pos==='QB'&&r===1?8:[6,3,1][r-1];
const canDraft=p=>C().stars.length>=MAXS?'You already have 10 stars':room()<rookSal(p,C().dr.r)?'No cap room':'';
function draft(p){const c=C(),d=c.dr;if(canDraft(p)||c.picks[d.r-1]<1)return;c.picks[d.r-1]--;c.cls=c.cls.filter(q=>q!==p);p.hg=1;p.sal=rookSal(p,d.r);p.yrs=3;p.got=season.year;p.num=freeNum(p);p.dr=d.r;p.s={};c.stars.push(p);log(p,`You drafted him in round ${d.r}, from ${p.home}`);d.mine++;fit();for(let i=0;i<3;i++)aiPick(d.order[(d.i+1+i)%32]);save()}
const sellPick=()=>4-C().dr.r;
function sell(){const c=C(),d=c.dr;if(c.picks[d.r-1]<1)return;c.picks[d.r-1]--;c.cr+=sellPick();save()}
function nextRound(){const c=C(),d=c.dr;runTo(32);if(d.r>=3){c.picks=[1,1,1];c.cls=null;c.dr=null;c.stage='fa';refreshFA(1);c.offers=null;save();return}d.r++;d.i=0;runTo(d.at);save()}
function newYear(){const c=C(),w=season.week;for(const t of season.teams)for(const k in t.roster)t.roster[k].s={};for(const p of c.stars)p.s={};c.stage=null;c.n++;c.rev=null;c.rep=null;c.goal=goal();c.offers=null;c.stars.forEach(p=>{if(p.yrs<=0)p.yrs=1});
  const old=season;newSeason(old.user,old.teams,old.qlen,old.year+1);season.car=c;makeDepthKeep();refreshFA();c.inbox=events();fit();save()}
function makeDepthKeep(){tuneDepth();for(const k in C().depth){const p=C().depth[k];p.s={};if(++p.age>32){const q=gen(p.pos,p.ovr,{age:ri(23,26)});q.role=1;C().depth[k]=q}}}
// ---------- starting out ----------
function take(i,first){ // move into a team: its best players become your stars
  const c=C();season.user=i;const t=U();let S=Object.values(t.roster).filter(p=>p.star&&p.pos!=='P').sort((a,b)=>b.ovr-a.ovr).slice(0,first?7:8);S.forEach(p=>{p.star=0;p.ex=0;p.rest=0;p.log=p.log||[];p.got=season.year-1;p.num=p.num;if(!p.log.length)log(p,'Here before you were')});
  c.stars=[];for(const p of S){p.num=freeNum(p);c.stars.push(p)}while(capUsed()>capMax()-8&&c.stars.length>4)c.stars.splice(0,1);c.oc=genCoach(1,null);c.dc=genCoach(1,null);makeDepth();fit()}
function start(coach,i,qlen){usedN=new Set();NID=0;season=null;const teams=TEAMS.map((b,j)=>aiTeam(b,j===i?66:clamp(Math.round(gauss(79,4.5)),70,89)));
  newSeason(i,teams,qlen,2026);season.car={v:1,coach,nid:NID,cr:9,fans:24,cap:CAP0,fac:{stadium:1,training:1,medical:1},prac:'normal',dyn:2,n:0,picks:[1,1,1],stars:[],inbox:[],wall:[],goal:null,stage:null,titles:0};
  const c=C(),me=teams[i];
  // the team you inherit: an old quarterback, a fan favorite, a raw kid and not much else
  const set=(k,g,o,x)=>{const p=gen(g,o,x);p.star=1;me.roster[k]=p;return p};for(const k in me.roster){me.roster[k].star=0;if(me.roster[k].ovr>72)setOvr(me.roster[k],ri(62,70))}
  set('QB','QB',ri(71,75),{age:33,yrs:1,pot:75});set('WR1','WR',ri(82,85),{age:28,yrs:2,pot:88,mor:78});set('RB','RB',ri(68,72),{age:25,yrs:2});set('LT','OL',ri(72,76),{age:29,yrs:1});set('DE1','DL',ri(77,80),{age:27,yrs:2});set('LB2','LB',ri(68,72),{age:30,yrs:1});set('CB1','CB',ri(67,71),{age:22,yrs:2,pot:ri(90,95),mor:70});
  quiet=1;take(i,1);while(season.week<16)finishWeek(null);
  let w=0;const rc=season.rec;for(const wk of season.results)for(const g of wk)if((g.h===i&&g.hs>g.as)||(g.a===i&&g.as>g.hs))if(++w>3){for(const x of[g.h,g.a]){const me2=x===g.h;rc[x].pf+=me2?g.as-g.hs:g.hs-g.as;rc[x].pa+=me2?g.hs-g.as:g.as-g.hs;if(x===i){rc[x].w--;rc[x].l++}else{rc[x].w++;rc[x].l--}}[g.hs,g.as]=[g.as,g.hs]}
  c.lastW=rc[i].w;quiet=0;refreshFA();staff();setDiff('grow');fit();save()}
let quiet=0;
function job(i){const c=C();c.since=c.n+1;c.gone=[];for(const p of c.stars){p.star=1;p.ex=1;log(p,'You left for '+season.teams[i].city)}const t=U();fit();for(const k in t.roster)if(!t.roster[k].star)t.roster[k].star=0;
  c.fans=38;c.fac={stadium:ri(1,2),training:ri(1,2),medical:ri(1,2)};c.picks=[1,1,1];c.cap=CAP0;take(i);c.rev.jobs=null;c.rev.fired=0;c.rev.ret=[];c.rev.moved=1;c.rev.lines=[];c.rev.aged=[];c.rev.mvp=null;for(const p of c.stars)if(p.yrs<=0)p.yrs=1;c.rev.exp=[];c.lastW=season.rec[i].w;c.lastPO=0;staff();save()}
function loaded(){if(!season||!season.car)return;fit()} // the saved roster is a copy, so point it back at the real stars
DIFFS.grow={n:'Grows with you',boost:-2,intM:.85,covM:1.1,rush:1.2,sim:-1};
return{C,U,TEAMS,PN,SK,FAC,FMAX,facCost,PRAC,TRAIT,BREAK,MAXS,CAPUP,capCost,stars,pay,last,mood,moodN,rel,need,opts,capUsed,capMax,room,byId,levelUp,start,after,begin,gameT,run,can,events,noTrade,value,tradeAway,cut,cost,canSign,signFA,refreshFA,market,offerT,offerP,price,canBuy,buy,talk,talkCost,extend,extCost,rest,breakout,build,raiseCap,staff,hire,coachCost,coachExt,extendCoach,wkId,endSeason,retire,ask,resign,walk,openDraft,scout,rookSal,canDraft,draft,sell,sellPick,nextRound,newYear,job,loaded,side,fit,goal,poDepth,get quiet(){return quiet}}})();
