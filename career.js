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
function name(){const L=new Set(mates().map(last));for(let i=0;i<60;i++){const l=pick(LN),n=pick(FN)+' '+l;if(i<50&&(L.has(l)||RN.includes(l))||usedN.has(n)||(DATA&&DATA.players&&DATA.players.some(p=>p.name===n)))continue;usedN.add(n);RN.push(l);if(RN.length>20)RN.shift();return n}return pick(FN)+' '+pick(LN)}
function setOvr(p,o){const W=RW[p.pos],ks=RSET[p.pos].filter(k=>k!=='spd');for(let i=0;i<8;i++){const d=o-ovrFrom(p.pos,p.r);if(!d)break;const w=ks.reduce((s,k)=>s+(p.r[k]<99&&p.r[k]>35?W[k]:0),0)||1;for(const k of ks)p.r[k]=clamp(Math.round(p.r[k]+d/w),35,99)}p.ovr=ovrFrom(p.pos,p.r);if(p.r.spd!=null)p.spd=p.r.spd}
function gen(pos,ovr,o={}){
  const p={id:nid(),name:name(),pos,num:ri(...NUMR[pos]),age:o.age||ri(22,31),r:{},s:{}};p.fc=newFace(pos);p.skin=p.fc%5;p.home=pick(TOWN);
  const ks=RSET[pos],W=RW[pos],good=wpick(ks.map(k=>[k,W[k]])),weak=pick(ks.filter(k=>k!==good)),base=GRPSPD0[pos]+(ovr-80)*.3;
  for(const k of ks)p.r[k]=k==='spd'?clamp(Math.round(base+ri(-2,2)+(k===good?5:k===weak?-6:0)),40,99):clamp(ovr+ri(-4,4)+(k===good?11:k===weak?-10:0),35,99);
  if(!ks.includes('spd'))p.spd=clamp(Math.round(base+ri(-4,4)),35,90);
  setOvr(p,ovr);p.best=good;
  p.pot=clamp(Math.max(p.ovr,o.pot||p.ovr+(p.age<=23?ri(4,16):p.age<=26?ri(0,8):0)),50,99);
  p.yrs=o.yrs||ri(1,3);p.sal=o.sal||pay(p);p.mor=o.mor||ri(45,75);p.con=100;p.inj=0;p.lv=o.lv||Math.max(1,Math.round((p.age-21)*.8));p.xp=0;p.up=0;p.log=[];return p}
// the portraits fall into nine looks; a roster should show as many of them as it can
const LOOK='abcceaaffdibeedabefghhefgaafcdiabfg'.split(''),mates=skip=>((season&&season.car&&season.car.stars)||[]).filter(p=>p!==skip);
const newFace=(pos,skip)=>{const big=pos==='OL'||pos==='DL',a=big?20:0,b=big?34:19,M=mates(skip),n={},F=[];for(const p of M)n[LOOK[p.fc]]=(n[LOOK[p.fc]]||0)+1;for(const l of RL)n[l]=(n[l]||0)+1;let lo=99;for(let i=a;i<=b;i++){const v=(n[LOOK[i]]||0)+(M.some(p=>p.fc===i)?20:0);if(v<lo){lo=v;F.length=0}if(v===lo)F.push(i)}const f=pick(F);RL.push(LOOK[f]);if(RL.length>8)RL.shift();return f};let RL=[],RN=[];
let NID=0;function nid(){if(season&&season.car)return ++season.car.nid;return ++NID}
const need=p=>100+p.lv*36;
const capUsed=()=>Math.round(C().stars.reduce((s,p)=>s+p.sal,0)*2)/2,capMax=()=>C().cap;
const room=()=>capMax()-capUsed();
const log=(p,t)=>{p.log.push({y:season.year,w:season.phase==='regular'?Math.min(17,season.week+1):0,t});if(p.log.length>16)p.log.splice(3,1)};
const byId=id=>C().stars.find(p=>p.id===id)||(C().fa||[]).find(p=>p.id===id)||(C().cls||[]).find(p=>p.id===id);
const mor=(p,d)=>{p.mor=clamp(p.mor+d,0,100)};
// how far each skill can go. Built once from his overall ceiling, uneven on purpose so no two men grow alike
const h01=(a,b)=>{let x=(a*2654435761+b*40503+b*b*977)>>>0;x^=x>>>15;x=Math.imul(x,2246822519)>>>0;x^=x>>>13;return(x>>>0)/4294967296};
function caps(p){if(p.cap&&RSET[p.pos].every(k=>p.cap[k]>=p.r[k]))return p.cap;const ks=RSET[p.pos],g=Math.max(0,p.pot-p.ovr);let C_={};
  for(let s=0;s<=4;s+=.1){C_={};ks.forEach((k,i)=>C_[k]=Math.min(99,Math.round(p.r[k]+g*s*(.25+1.5*h01(p.id+(C().sd||0),i+3))*(k==='spd'?.4:1))));if(ovrFrom(p.pos,C_)>=p.pot)break}
  p.cap=C_;p.pot=Math.max(p.ovr,ovrFrom(p.pos,C_));return C_}
const grows=p=>{const c=caps(p);return RSET[p.pos].some(k=>p.r[k]<c[k])};
const opts=p=>{const c=caps(p);return RSET[p.pos].filter(k=>p.r[k]<c[k])};
// ---------- what he wants ----------
// Three things, picked from who he is. The first one counts double. Each is a yes or no you can check, and together they set his mood.
const ST={W:'WA CA HI NV AZ ID UT MT CO',M:'KS NE ND MN WI IN MI OH',S:'TX OK NC SC GA FL AL MS LA TN KY VA',E:'PA NJ MA CT NY'},REGN={W:'Out west',M:'Midwest',S:'The South',E:'East Coast'};
const TREG={W:'SEA LAR LAS SF ARI DEN LV',M:'CHI DET GB MIN KC CIN CLE IND',S:'DAL HOU ATL CAR NO TB MIA JAX TEN',E:'BUF NE NYG NYB PHI PIT BAL WAS'};
const inS=(o,x)=>Object.keys(o).find(k=>o[k].split(' ').includes(x)),BIG='NYG NYB LAR LAS CHI DAL PHI HOU MIA SF ATL WAS',WARM='MIA TB JAX ARI LV LAS LAR HOU DAL NO SF ATL',SMALL='GB BUF JAX PIT KC CIN CLE IND TEN CAR NO';
const WANT={money:{t:'Big money',i:'cap'},deal:{t:'Long deal',i:'ext'},region:{t:'',i:'compass'},city:{t:'Big city',i:'city'},sun:{t:'Sunshine',i:'sun'},town:{t:'Small town',i:'barn'},win:{t:'Winning',i:'trophy'},ball:{t:'The ball',i:'game'},face:{t:'Be the star',i:'crown'},coach:{t:'Great coach',i:'coach'},fans:{t:'Loud fans',i:'mega'},mates:{t:'Star teammates',i:'three'},gym:{t:'Great gym',i:'training'},rest:{t:'Easy practice',i:'easy'}};
const PLACE=['region','city','sun','town'];
function wants(p){if(p.w)return p.w;let n=0;const rnd=()=>h01(p.id+(C().sd||0),50+n++),W=[['money',3],['deal',p.age>=28?2.4:1.2],['region',2.2],['city',1.1],['sun',1.1],['town',.9],['win',p.age>=29?4:1.8],['face',1.3],['coach',1.4],['fans',1.2],['mates',1.2],['gym',p.age<=25?2.6:.7],['rest',p.age>=29?1.8:.5]];if(['WR','RB','TE'].includes(p.pos))W.push(['ball',3.2]);
  const out=[];while(out.length<3){const L=W.filter(([k])=>!out.some(o=>o[0]===k||PLACE.includes(k)&&PLACE.includes(o[0]))),T=L.reduce((a,x)=>a+x[1],0);let x=rnd()*T,k=L[0][0];for(const y of L){x-=y[1];if(x<=0){k=y[0];break}}out.push([k])}
  for(const o of out)if(o[0]==='region')o[1]=rnd()<.72?inS(ST,(p.home||'').split(', ')[1])||'S':['W','M','S','E'][Math.floor(rnd()*4)];return p.w=out}
const wantT=w=>w[0]==='region'?REGN[w[1]]:WANT[w[0]].t,wantI=w=>WANT[w[0]].i;
const tgt=p=>{const n={WR:4,TE:3,RB:8}[p.pos]||3;return season.qlen<=3?Math.ceil(n*.75):n};
/** does he have it, on your team, right now */
function has(p,w){const c=C(),a=U().abbr,mine=c.stars.includes(p),R=season.rec[season.user],g=R.w+R.l+R.t;
  switch(w[0]){case'money':return!mine&&c.stage!=='draft'||p.sal>=pay(p)*.88;case'deal':return p.yrs>=2;case'region':return inS(TREG,a)===w[1];case'city':return BIG.split(' ').includes(a);case'sun':return WARM.split(' ').includes(a);case'town':return SMALL.split(' ').includes(a);
    case'win':return g>=3?R.w>g/2:(c.lastW||0)>=9;case'ball':return p.tch!=null?p.tch>=tgt(p)*.8:!c.stars.some(q=>q!==p&&q.pos===p.pos&&q.ovr>p.ovr);case'face':return!c.stars.some(q=>q!==p&&side(q.pos)===side(p.pos)&&q.ovr>p.ovr);
    case'coach':return c[side(p.pos)].st>=3;case'fans':return c.fans>=50;case'mates':return c.stars.filter(q=>q!==p&&stars(q.ovr)>=4).length>=2;case'gym':return c.fac.training>=3;case'rest':return c.prac==='easy'}return false}
const base=p=>{const w=wants(p),m=w.map(x=>has(p,x));return 18+(m[0]?38:0)+(m[1]?19:0)+(m[2]?19:0)};
/** when something he wants changes, he reacts to it right away */
function feel(){for(const p of C().stars){const b=base(p);if(p.bs!=null&&p.bs!==b)mor(p,(b-p.bs)*.7);p.bs=b}}
function levelUp(p,k){if(!p.up)return;const b=stars(p.ovr);if(p.r[k]>=caps(p)[k])return;p.up--;p.r[k]=Math.min(caps(p)[k],p.r[k]+(k==='spd'?UPS:UP));p.ovr=ovrFrom(p.pos,p.r);if(p.r.spd!=null)p.spd=p.r.spd;p.best=RSET[p.pos].slice().sort((a,b)=>rel(p,b)-rel(p,a))[0];if(stars(p.ovr)>b&&stars(p.ovr)>=4)log(p,`Grew into a ${stars(p.ovr)} star player`);if(!grows(p))p.up=0;fit();save()}
// how good a skill looks next to other men at his position, 0 to 1
const rel=(p,k,v=p.r[k]??p.spd)=>{return k==='spd'?clamp((v-(GRPSPD0[p.pos]-14))/24,.04,1):clamp((v-45)/54,.04,1)};
// ---------- teams ----------
function aiTeam(b,str){const t={city:b[0],name:b[1],abbr:b[2],c1:b[3],c2:b[4],conf:b[5],div:b[6],roster:{}},st=new Set(shuffle(POS.map(x=>x[0]).filter(k=>k!=='P')).slice(0,9));st.add('QB');
  for(const [k,g] of POS){const s=st.has(k),p=gen(g,s?clamp(Math.round(str+gauss(4,6)),64,98):clamp(Math.round(67+(str-77)*.45+gauss(0,3)),56,79),{});if(s)p.star=1;t.roster[k]=p}calcRatings(t);return t}
const depthOvr=g=>Math.round(63+C()[side(g)].st*3.1);
function makeDepth(){const c=C();c.depth={};for(const [k,g] of POS){const p=gen(g,clamp(depthOvr(g)+ri(-3,3),55,82),{age:ri(23,30)});p.role=1;c.depth[k]=p}}
function tuneDepth(){const c=C();for(const [k,g] of POS)setOvr(c.depth[k],clamp(depthOvr(g)+((c.depth[k].id*7)%7)-3,55,82));fit()}
// the man you told would start, until the season is over
const frst=p=>p.frst===season.year?30:0;
/** put the healthy stars on the field, role players everywhere else */
function fit(){const c=C(),t=U(),R={};for(const g in SLOT){const S=c.stars.filter(p=>p.pos===g&&!p.inj&&!p.rest).sort((a,b)=>(b.ovr+frst(b))-(a.ovr+frst(a)));SLOT[g].forEach((k,i)=>R[k]=S[i]||c.depth[k])}t.roster=R;calcRatings(t);lift(t)}
// your stars tilt games more than a role player would, so building them pays off
const LIFT={QB:.24,WR:.13,RB:.13,TE:.08,OL:.09,DL:.13,LB:.11,CB:.13,S:.11};
function lift(t){let o=0,d=0;for(const k in t.roster){const p=t.roster[k];if(p.role||!LIFT[p.pos])continue;const v=Math.max(0,p.ovr-70)*LIFT[p.pos];if(OFFG.includes(p.pos))o+=v;else d+=v}t.off=Math.round(t.off+Math.min(o,10));t.def=Math.round(t.def+Math.min(d,10))}
// the roster as it plays today: tired legs, bad moods and old friends included
function gameT(i,sim){const t=season.teams[i],c=C(),me=i===season.user,n=Object.assign({},t,{roster:{}});
  for(const k in t.roster){const p=t.roster[k];p.s=p.s||{};let d=0,ds=0;if(me){if(!p.role){d+=p.mor>=82?3:p.mor<12?-6:p.mor<32?-3:0;if(p.con<45){d-=4;ds-=5}else if(p.con<65)ds-=2}}else{if(p.ex&&!c.exPlan)d+=6;if(c.riv&&c.riv.t===i)d+=Math.min(3,c.riv.b||0);if(sim)d+=Math.round((c.dyn-4)*.9)}
    if(!d&&!ds){n.roster[k]=p;continue}const r={};for(const q in p.r)r[q]=clamp(p.r[q]+(q==='spd'?ds:d),20,99);n.roster[k]=Object.assign({},p,{r,ovr:clamp(p.ovr+d,20,99),spd:clamp((r.spd??p.spd+ds),30,99),s:p.s,src:p})}
  calcRatings(n);if(me)lift(n);return n}
function begin(){const c=C();c.snap={};for(const p of c.stars)c.snap[p.id]=Object.assign({},p.s=p.s||{});grow();CROWD.kick()}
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
  return{f,line:L.join(', '),big:f>=big,touch:g('rec')+g('ra'),xp:Math.round(12+Math.max(0,f)*mul+(win?6:0))}}
const diff=(p,s0)=>{const d={};for(const k in p.s)d[k]=(p.s[k]||0)-((s0||{})[k]||0);return d};
/** everything that happens between the final whistle and next week */
function after(res,m){
  const c=C(),u=season.user,home=m.h===u,us=home?res.hs:res.as,them=home?res.as:res.hs,opp=season.teams[home?m.a:m.h],win=us>them,tie=us===them,wk=season.week,po=!!m.playoff,rd=po?season.po.round:0;
  const R={us,them,win,tie,opp:opp.city,oppA:opp.abbr,home,po,reg:season.phase==='regular',wk,label:m.label,men:[],inj:[],cr:0,why:[]};
  let ty=0;for(const p of c.stars){const d=diff(p,c.snap&&c.snap[p.id]);ty+=(d.ry||0)+(d.py||0)}
  if(!c.stars.some(p=>p.pos==='QB'&&!p.rest&&!p.inj))ty=Math.max(ty,us*11+90);
  for(const p of c.stars){
    if(p.inj||p.rest){p.con=clamp(p.con+18+c.fac.medical*4,0,100);mor(p,(base(p)-p.mor)*.3);if(p.homeW){p.homeW=0;p.rest=0}continue}
    const d=diff(p,c.snap&&c.snap[p.id]);d._ty=ty;const q=did(p,d,win),co=c[side(p.pos)];
    for(const k in d)if(k!=='_ty'&&d[k])(p.tot||(p.tot={}))[k]=(p.tot[k]||0)+d[k];p.gp=(p.gp||0)+1;
    let xp=q.xp*(1+(c.fac.training-1)*.14)*PRAC[c.prac].xp*(1+(co.st-1)*.05)*(p.age<=24?1.25:p.age>=31?.65:1);xp=Math.round(xp);
    const b0=clamp(p.xp/need(p),0,1);p.xp+=xp;let ups=0;while(p.xp>=need(p)){p.xp-=need(p);p.lv++;if(grows(p)){p.up++;ups++}else R.maxed=(R.maxed||0)+1}
    p.tch=p.tch==null?q.touch:p.tch*.55+q.touch*.45;mor(p,(base(p)-p.mor)*.3+(win?3:-3)+(q.big?6:0));
    if(p.prom){const P=typeof p.prom==='string'?{k:'ball',n:tgt(p)}:p.prom,ok=P.k==='win'?win:q.touch>=P.n,m0=p.mor;mor(p,ok?26:-28);if(ok&&P.k==='win')c.stars.forEach(o=>o!==p&&mor(o,5));log(p,ok?'You kept your promise':'You broke your promise');(R.vd=R.vd||[]).push({id:p.id,ok,k:P.k,n:P.n,got:Math.round(q.touch),m0,m1:p.mor});p.prom=null}
    const wear={RB:20,QB:9,WR:13,TE:14,OL:13,DL:16,LB:14,CB:12,S:12,K:3}[p.pos]+(p.age>=30?4:0);
    p.con=clamp(p.con-wear+ri(-3,3)+7+c.fac.medical*2.4+PRAC[c.prac].c*.6,5,100);
    if(p.pos!=='K'&&Math.random()<.028*(p.con<35?2.6:p.con<55?1.5:1)*(1.15-c.fac.medical*.12)){p.inj=wpick([[1,4],[2,4],[3,3],[4,2],[6,1.4],[9,.6]]);R.inj.push([p.id,p.inj]);if(p.inj>=4)log(p,`Hurt against ${opp.city}, out ${p.inj} games`)}
    const tds=(d.rtd||0)+(d.ctd||0)+(p.pos==='QB'?(d.ptd||0):0);
    if(tds&&!p.td1&&p.hg){p.td1=1;log(p,`First touchdown, against ${opp.city}`)}
    if(q.big){p.bigs=(p.bigs||0)+1;if(p.bigs<=2||po)log(p,`${q.line} ${win?'in a win over':'against'} ${opp.city}`)}
    R.men.push({id:p.id,tc:Math.round(q.touch),line:q.line,xp,b0,ups,b1:clamp(p.xp/need(p),0,1),big:q.big,f:q.f});
    if(q.big&&!p.nick&&p.age<=28&&!R.brk&&p.pot<99&&c.n>0&&!(c.lastBrk===season.year*100+wk))R.brk=p.id;
  }
  for(const p of c.stars)if(p.inj&&!R.inj.some(x=>x[0]===p.id)){p.inj--;if(!p.inj){p.con=Math.max(p.con,80);R.back=(R.back||[]).concat(p.id)}}
  for(const p of c.stars)if(p.prom&&(p.inj||p.rest))p.prom=null;const tox=c.stars.filter(p=>p.mor<12);if(tox.length&&!win)for(const p of c.stars)if(!tox.includes(p))mor(p,-3);
  R.men.sort((a,b)=>b.f/(b.big?.5:1)-a.f/(a.big?.5:1));
  c.fans=clamp(c.fans+(win?(3.5+c.fac.stadium*.9)*(1.3-c.fans/110):tie?0:-(6.5-c.fac.stadium*.7)),0,100);
  if(win){R.cr=c.fans<33?1:c.fans<66?2:3;R.why.push(['Win',R.cr])}
  if(R.maxed){R.cr+=1;R.why.push(['Star at his ceiling keeps shining',1])}
  c.dyn=clamp(c.dyn+(win?.45:-.65),0,10);
  c.exPlan=0;
  if(po)playRound(res);else finishWeek(res);
  if(season.champ===u){R.cr+=10;R.why.push(['Champions',10]);c.titles=(c.titles||0)+1;for(const p of c.stars){p.rings=(p.rings||0)+1;log(p,'Won the title')}}
  c.cr+=R.cr;c.rep=R;c.done=null;{const qb=U().roster.QB,S0=c.snap&&c.snap[qb.id];R.pk=S0?(qb.s.pint||0)-(S0.pint||0):0}{const v=c.riv;if(v&&season.teams[v.t].abbr===R.oppA&&!tie){v[win?'w':'l']++;v.b=0}}try{CROWD.after(R)}catch(e){console.error(e)}
  c.inbox=season.phase==='regular'||(season.phase==='playoffs'&&userAlive())?events():[];
  if(season.phase==='regular'&&season.week%4===0){refreshFA();c.ref=0}c.offers=null;c.rests=0;
  fit();feel();save();return R}
// ---------- choices ----------
// effects are plain data so they save: ['cr',n] credits, ['fans',n], ['mor',id,n], ['team',n], ['xp',id,n], ['con',id,n]...
function run(ops){const c=C();for(const o of ops||[]){const p=typeof o[1]==='number'&&byId(o[1]);
  if(o[0]==='cr')c.cr=Math.max(0,c.cr+o[1]);else if(o[0]==='fans')c.fans=clamp(c.fans+o[1],0,100);else if(o[0]==='team')c.stars.forEach(q=>mor(q,o[1]));
  else if(o[0]==='mor'&&p)mor(p,o[2]);else if(o[0]==='con'&&p)p.con=clamp(p.con+o[2],0,100);else if(o[0]==='xp'&&p){p.xp+=o[2];while(p.xp>=need(p)){p.xp-=need(p);p.lv++;if(grows(p))p.up++}}
  else if(o[0]==='prom'&&p)p.prom=o[2];else if(o[0]==='keep'&&p)p.keep=1;else if(o[0]==='deal'&&p)newDeal(p,1);else if(o[0]==='gym')build('training');else if(o[0]==='home'&&p){p.rest=1;p.homeW=1}else if(o[0]==='log'&&p)log(p,o[2]);else if(o[0]==='plan')c.exPlan=1;else if(o[0]==='beef'){if(c.riv)c.riv.b=(c.riv.b||0)+o[1]}else if(o[0]==='first'&&p){p.frst=season.year;const u=byId(o[2]);if(u)u.frst=0;const w=CROWD.yr();w.bat=null}else if(o[0]==='find')found(o[1],o[2]);else if(o[0]==='mentor'&&p)p.men=1;else if(o[0]==='play'&&p){p.inj=0;p.con=38}
  else if(o[0]==='sell'&&p){tradeAway(p,o[2],o[3])}else if(o[0]==='sign'){const q=c.visit;if(q)signFA(q)}
  }
  fit();feel();save()}
const can=ops=>{const c=C();for(const o of ops||[]){if(o[0]==='cr'&&c.cr+o[1]<0)return'Not enough credits';if(o[0]==='sign'){const q=c.visit;return canSign(q)}if(o[0]==='find'&&(c.stars.length>=MAXS||room()<3))return c.stars.length>=MAXS?'Your roster is full. Trade or release somebody first':'No cap room';if(o[0]==='deal')return canDeal(byId(o[1]));if(o[0]==='gym'&&c.cr<facCost(c.fac.training))return'Not enough credits'}return''};
/** a man from the bottom of the list becomes one of yours */
function found(k,n){const c=C(),p=c.depth[k];if(!p||p.name!==n||c.stars.length>=MAXS)return;const q=gen(p.pos,clamp(depthOvr(p.pos)+ri(-3,2),55,80),{age:ri(23,28)});q.role=1;c.depth[k]=q;p.role=0;p.hg=1;p.fnd=1;if(p.age>26)p.age=ri(23,26);setOvr(p,clamp(p.ovr+4,66,84));p.pot=clamp(p.ovr+ri(9,18),80,96);p.cap=null;p.sal=Math.max(1,Math.min(3,pay(p)));p.yrs=3;p.got=season.year;p.num=freeNum(p);p.xp=0;p.up=1;p.tch=null;c.stars.push(p);p.mor=p.bs=clamp(base(p)+25,0,100);log(p,'You found him at the bottom of the list');const w=CROWD.yr();(w.told[p.name]||(w.told[p.name]={})).f=1;fit();rx('found',p)}
/** people react to the big moves right away */
function rx(k,p,o){const n=CROWD.move(k,p,o);if(n>=3)C().rx={n,t:{trade:'Traded',cut:'Released',sign:'Signed',draft:'Drafted',walk:'Gone',nick:p.nick,found:'One of your guys'}[k]||'',p:snap(p)}}
/** make a choice and keep what it did, so the page can show it */
function choose(e,o){const c=C(),p=e.id!=null&&byId(e.id),b={m:p&&p.mor,cr:c.cr,f:c.fans,con:p&&p.con,xp:p&&p.lv*1000+p.xp/need(p)*999,t:avgM()},ix=e.a.indexOf(o);run(o[1]);const q=p&&byId(e.id),D={q:e.q,id:e.id,p:p?snap(p):e.p,re:(e.r||[])[ix]||'',sms:e.sms,rv:e.rv,mic:e.mic,ti:e.t,say:e.say,t:o[0],i:o[2],m0:b.m,m1:q?q.mor:null,cr:c.cr-b.cr,fans:Math.round(c.fans-b.f),con:q?Math.round(q.con-b.con):0,xp:q&&q.lv*1000+q.xp/need(q)*999>b.xp+1,up:q&&q.up,team:Math.round(avgM()-b.t),prom:q&&q.prom,keep:q&&(o[1]||[]).some(x=>x[0]==='keep'),out:q&&q.rest,gone:p&&!c.stars.includes(q||p)};c.done=D;c.inbox.shift();save();return D}
const avgM=()=>{const S=C().stars;return S.length?S.reduce((a,p)=>a+p.mor,0)/S.length:0};
/** who wants to see you this week. One person at most, in his own words, and it always comes from something real */
const say=(k,v)=>{const X=VISIT[k],g=L=>CROWD.take('v_'+k+(L===X.q?'q':L===X.y?'y':'n'),L,v)||'';return{k,say:g(X.q),r:[g(X.y),g(X.n)]}};
const PW={QB:'quarterback',RB:'running back',WR:'receiver',TE:'tight end',OL:'lineman',DL:'pass rusher',LB:'linebacker',CB:'cornerback',S:'safety',K:'kicker'};
function rival(){const c=C();if(c.riv&&c.riv.u===U().abbr)return c.riv;const u=U(),L=season.teams.map((t,i)=>i).filter(i=>i!==season.user&&season.teams[i].conf===u.conf&&season.teams[i].div===u.div).sort((a,b)=>season.rec[b].w-season.rec[a].w);return c.riv={name:name(),t:L[0],u:u.abbr,fc:ri(0,34),age:50,w:0,l:0,b:0}}
function events(){const c=C(),E=[],S=c.stars,add=(w,e)=>E.push([e,w]),nx=nextMatch(),oi=nx&&(nx.h===season.user?nx.a:nx.h),opp=nx&&season.teams[oi],up=S.filter(p=>!p.inj),wk=season.week,F=[],R=c.rep,cw=CROWD.yr(),who=p=>({id:p.id,t:`${last(p)}, ${PW[p.pos]}`});
  const qb=U().roster.QB,bs=S.slice().sort((a,b)=>b.ovr-a.ovr)[0],rv=rival(),rvx=(k,L)=>{const t=CROWD.take('rc_'+k,L,{x:bs?last(bs):'',qb:last(qb)});return t&&{rv:1,sms:1,k:'rc',t:`Coach ${last(rv)}, ${season.teams[rv.t].city}`,say:t,q:t,a:RCOA.filter((o,i)=>i<3).map(o=>[o[0],o[1],o[2]]),r:[pick(RCOR.quiet),pick(RCOR.talk),pick(RCOR.talk)]}};
  if(opp){const ex=Object.values(opp.roster).find(p=>p.ex);if(ex&&!ex.met)F.push({...say('exq',{}),p:snap(ex),t:`${last(ex)}, now with ${opp.city}`,q:`${last(ex)} is back, against you`,a:[['Good luck out there',[['fans',7]],'mega'],['We have a plan for you',[['plan']],'plan']]}),ex.met=1}
  if(!F.length&&R&&R.oppA===season.teams[rv.t].abbr&&!R.tie&&Math.random()<.8){const e=rvx(R.win&&rv.w>=3&&Math.random()<.5?'good':R.win?'win':'loss',R.win&&rv.w>=3?RCO.good.concat(RCO.win):R.win?RCO.win:RCO.loss);if(e)F.push(e)}
  if(!F.length&&opp&&oi===rv.t&&Math.random()<.85){const e=rvx('pre',RCO.pre);if(e)F.push(e)}
  if(!F.length&&!rv.hi&&wk>=1&&c.n>0){rv.hi=1;const e=rvx('hi',RCO.hi);if(e)F.push(e)}
  if(!F.length&&R&&R.find){const q=c.depth[R.find],tl=q&&(cw.told[q.name]||(cw.told[q.name]={}));if(q&&(tl.a==null||wk-tl.a>=6)&&(tl.a=wk,1))F.push({...say('find',{}),p:snap(q),t:`${last(q)}, ${PW[q.pos]}`,q:`${last(q)} wants a real spot`,find:q.name,a:[['You\'re one of my guys',[['find',R.find,q.name]],'heart'],['Not yet',[],'clock']]})}
  if(!F.length&&cw.bat&&!cw.bat.ask&&cw.bat.xi!=null&&wk>cw.bat.w-1){const x=byId(cw.bat.xi),u=byId(cw.bat.ui);if(x&&u&&!x.inj&&!u.inj&&S.includes(x)&&S.includes(u)){cw.bat.ask=1;F.push({...who(x),...say('start',{u:last(u)}),q:`${last(x)} wants to start over ${last(u)}`,a:[['You start Sunday',[['first',x.id,u.id],['mor',x.id,18],['mor',u.id,-16]],'up'],[`${last(u)} is still ahead`,[['mor',x.id,-9],['mor',u.id,8]],'x']]})}}
  for(const p of S)if(p.inj===1&&stars(p.ovr)>=3&&Math.random()<.5)F.push({...who(p),...say('play',{}),q:`${last(p)} wants to play hurt`,a:[['You\'re in',[['play',p.id],['mor',p.id,14],['log',p.id,'Played hurt for you']],'hurt'],['Sit this one out',[['mor',p.id,-5]],'rest']]});
  // a man who is missing something he wants comes to see you about it, at most once a month
  for(const p of up){if(p.prom||p.ask&&p.ask.y===season.year&&wk-p.ask.w<4)continue;wants(p).forEach((w,i)=>{if(has(p,w))return;const n=last(p),W=(i?1:2.6)*(stars(p.ovr)>=3?1.5:.7),tc=p.tch!=null&&R&&(R.men.find(m=>m.id===p.id)||{}).tc,V={age:p.age,h:String(p.home||'').split(',')[0],tc:tc===0?'zero times':tc===1?'once':tc===2?'twice':tc<7?tc+' times':''},e=(k,x)=>add(W,()=>Object.assign({...who(p),w:w[0],mine:1},say(k,V),x));
    if((w[0]==='money'||w[0]==='deal')&&p.age<33)e(w[0],{q:w[0]==='money'?`${n} wants a raise`:`${n} wants a longer deal`,a:[['New deal',[['deal',p.id]],'sign'],['Not now',[['mor',p.id,-9]],'x']]});
    else if(w[0]==='ball')e('ball',{q:`${n} wants the ball`,a:[[`I'll get you ${tgt(p)} touches`,[['prom',p.id,{k:'ball',n:tgt(p)}],['mor',p.id,8]],'promise'],['Do your job',[['mor',p.id,-9]],'x']]});
    else if(w[0]==='win'&&season.rec[season.user].l>=2)e('win',{q:`${n} is sick of losing`,a:[['We win this week',[['prom',p.id,{k:'win'}],['mor',p.id,8]],'promise'],['Be patient',[['mor',p.id,-7]],'clock']]});
    else if(w[0]==='region'&&stars(p.ovr)>=2)e('region',{q:`${n} misses home`,a:[['Go home this week',[['home',p.id],['mor',p.id,30]],'house'],['I need you here',[['mor',p.id,-7]],'x']]});
    else if(w[0]==='gym'&&(c.built||{}).training!==wkId())e('gym',{q:`${n} wants a better gym`,a:[['Build it',[['gym']],'training'],['Not now',[['mor',p.id,-6]],'x']]})})}
  const kid=up.find(p=>p.age<=23&&p.hg&&!p.men),vet=up.find(p=>p.age>=28&&p.mor>30);if(kid&&vet)add(1.6,()=>({...who(kid),...say('kid',{v:last(vet)}),q:`Rookie ${last(kid)} is struggling`,a:[[`${last(vet)} will help you`,[['xp',kid.id,90],['mor',kid.id,8],['mentor',kid.id],['log',kid.id,vet.name+' took him under his wing']],'mentor'],['Figure it out',[['mor',kid.id,-8]],'x']]}));
  const cy=S.find(p=>p.yrs===1&&stars(p.ovr)>=3.5&&!p.keep);if(cy&&wk>8)add(1.8,()=>({...who(cy),...say('stay',{}),q:`${last(cy)} wants to stay`,a:[['I\'m keeping you',[['mor',cy.id,14],['keep',cy.id]],'promise'],['Let\'s wait and see',[['mor',cy.id,-9]],'clock']]}));
  if(season.phase==='regular'&&wk<8){const s=up.filter(p=>p.mor>=12&&stars(p.ovr)>=2.5),p=s.length&&pick(s),t=pick(season.teams.filter(x=>x!==U()));if(p){const r=value(p);add(1,()=>({id:p.id,...say('sell',{x:last(p),t:t.city,r}),sms:1,t:`${t.city} is calling`,q:`${t.city} wants ${last(p)}`,a:[['Deal',[['sell',p.id,r,t.abbr]],'trade'],['He\'s not for sale',[['mor',p.id,8]],'heart']]}))}}
  if(S.length<MAXS)add(1.4,()=>{const p=gen(pick(['QB','RB','WR','WR','TE','OL','DL','LB','CB','S']),ri(66,80),{age:ri(24,31),yrs:ri(1,2)});p.sal=pay(p);c.visit=p;return{...say('visit',{}),p:Object.assign(snap(p),{ovr:p.ovr}),t:`${last(p)}, ${PW[p.pos]}, free agent`,q:`${last(p)} is in town`,a:[['Sign',[['cr',-SIGN[stars(p.ovr)]],['sign']],'sign'],['Not today',[],'x']]}});
  // the press, about the game you just played
  if(R&&!R.tie&&season.phase==='regular'){const pr=(w,k,x,u,V)=>add(w,()=>{const v={x:x?last(x):'',u:u?last(u):'',rec:recStr(season.user),...V},t=CROWD.take('pr_'+k,PRQ[k],v);return t&&{mic:1,k:'press',t:'Press conference',id:x&&S.includes(x)?x.id:null,say:t,q:t,a:PRA[k].map(o=>[o[0].replace(/\{(\w)\}/g,(m,z)=>v[z]),o[1].filter(z=>typeof z[1]!=='string'||(z[1]==='x'?x:u)).map(z=>typeof z[1]==='string'?[z[0],(z[1]==='x'?x:u).id,z[2]]:z),o[2]]),r:[]}}),m=R.men[0],p=m&&byId(m.id),q=S.find(z=>z.name===R.qb),b=cw.bat,hx=S.find(z=>!z.role&&(cw.lv[z.name]||0)>=1&&R.men.some(y=>y.id===z.id&&y.big));
    if(hx)pr(2,'find',hx);if(b&&b.xi!=null&&byId(b.xi)&&byId(b.ui))pr(2,'battle',byId(b.xi),byId(b.ui));if((R.sn||0)>=2)pr(1.8,R.win?'win':'loss',null,null,{sn:['','','Two','Three','Four','Five','Six'][R.sn]||R.sn});if(p&&m.big&&stars(p.ovr)>=3.5&&p.pos!=='OL')pr(1.5,'star',p,null,{g:m.line.toLowerCase().replace(/, (?=[^,]*$)/,' and '),pos:PW[p.pos]});if(q&&R.pk>=2)pr(2.2,'pick',q,null,{qb:last(q),k:['','','two','three','four','five'][R.pk]||R.pk})}
  let e=F[0];for(let i=0;!e&&i<4&&E.length&&(i||Math.random()<.9);i++)e=wpick(E)();if(e&&e.mine){const p=byId(e.id);p.ask={y:season.year,w:wk}}return e?[e]:[]}
const snap=p=>({name:p.name,pos:p.pos,fc:p.fc,age:p.age,num:p.num});
// ---------- moving players ----------
const value=p=>{let r=stars(p.ovr)>=4?1:stars(p.ovr)>=2.5?2:3;if(p.age>=31)r++;return Math.min(3,r)};
const noTrade=p=>p.mor<12?'He is too unhappy to trade':p.inj?'He is hurt':season.phase==='regular'&&season.week>=8?'The trade deadline has passed':season.phase==='playoffs'?'No trades in the playoffs':'';
function toTeam(p,t){const ks=SLOT[p.pos],k=ks.slice().sort((a,b)=>t.roster[a].ovr-t.roster[b].ovr)[0];p.star=1;p.ex=(p.hg||p.nick||p.yrsHere>=2)&&stars(p.ovr)>=2.5?1:0;p.rest=0;p.inj=0;p.up=0;p.prom=null;p.keep=0;p.yrs=Math.max(1,p.yrs);t.roster[k]=p;calcRatings(t)}
function leave(p){const c=C();c.stars=c.stars.filter(q=>q!==p);c.gone=(c.gone||[]).concat({name:p.name,pos:p.pos,fc:p.fc,age:p.age,num:p.num,hg:p.hg,nick:p.nick,y:season.year}).slice(-30)}
function hurtTeam(p,n){const c=C();c.stars.forEach(q=>mor(q,-n))}
function tradeAway(p,r,ab){const c=C(),t=season.teams.find(x=>x.abbr===ab)||pick(season.teams.filter(x=>x!==U()));log(p,`Traded to ${t.city} for a round ${r} pick`);if(p.got===season.year)hurtTeam(p,6);if(p.hg||p.nick)c.fans=clamp(c.fans-5,0,100);leave(p);toTeam(p,t);c.picks[r-1]++;fit();rx('trade',p,{r,t:t.city});save();return t}
function cut(p){const c=C();log(p,'Released');leave(p);if(p.mor<12)c.stars.forEach(q=>mor(q,5));else hurtTeam(p,4);if(p.hg||p.nick)c.fans=clamp(c.fans-4,0,100);if(stars(p.ovr)>=2)toTeam(p,pick(season.teams.filter(x=>x!==U())));fit();rx('cut',p);save()}
const cost=p=>SIGN[stars(p.ovr)];
const canSign=p=>{const c=C();return!p?'He signed somewhere else':c.stars.length>=MAXS?'Your roster is full':c.cr<cost(p)?'Not enough credits':room()<p.sal?'No cap room':''};
function signFA(p){const c=C();c.stars.push(p);p.mor=p.bs=base(p);p.got=season.year;p.star=0;p.ex=0;p.s=p.s||{};p.num=freeNum(p);log(p,'Signed with '+U().city);c.meet=[[p.id,'New in town']];c.fa=(c.fa||[]).filter(q=>q.id!==p.id);c.visit=null;fit();rx('sign',p);save()}
function freeNum(p){const c=C(),used=new Set([...c.stars.filter(q=>q!==p).map(q=>q.num),...(c.wall||[]).filter(w=>w.ret).map(w=>w.num)]);if(!used.has(p.num))return p.num;const[a,b]=NUMR[p.pos];for(let i=0;i<60;i++){const n=ri(a,b);if(!used.has(n))return n}for(let n=1;n<100;n++)if(!used.has(n))return n;return p.num}
function refreshFA(off){const c=C();const n=off?14:8,old=off?(c.fa||[]).filter(p=>p.rel):[];c.fa=old.concat(Array.from({length:n},(_,i)=>{const g=pick(['QB','RB','WR','WR','TE','OL','OL','DL','DL','LB','CB','CB','S','K']),o=g==='K'?ri(66,84):off?(i<2?ri(87,95):i<6?ri(79,87):ri(68,80)):(i<1?ri(78,86):ri(63,77)),p=gen(g,o,{age:ri(25,32),yrs:ri(1,3)});p.sal=Math.max(1,Math.round(pay(p)*.92*2)/2);return p})).sort((a,b)=>b.ovr-a.ovr)}
const refCost=()=>2+(C().ref||0)*2;
function newFA(){const c=C();if(c.cr<refCost())return;c.cr-=refCost();c.ref=(c.ref||0)+1;refreshFA(c.stage==='fa'?1:0);save()}
function market(){const c=C(),all=[];for(const t of season.teams)if(t!==U())for(const k in t.roster){const p=t.roster[k];if(p.star&&p.age<=31&&p.ovr>=70)all.push([t.abbr,k])}c.offers=shuffle(all).slice(0,8).sort((a,b)=>offerP(b).ovr-offerP(a).ovr);save()}
const offerT=o=>season.teams.find(t=>t.abbr===o[0]),offerP=o=>offerT(o).roster[o[1]];
const price=p=>{const s=stars(p.ovr);return s>=4.5?[1,2]:s>=4?[1]:s>=3?[2]:[3]};
const canBuy=p=>{const c=C();return c.stars.length>=MAXS?'Your roster is full':room()<p.sal?'No cap room':price(p).some(r=>!c.picks[r-1])?'Not enough picks':season.phase==='regular'&&season.week>=8||season.phase==='playoffs'?'The trade deadline has passed':''};
function buy(o){const c=C(),t=offerT(o),p=offerP(o);if(canBuy(p))return;for(const r of price(p))c.picks[r-1]--;t.roster[o[1]]=Object.assign(gen(p.pos,clamp(p.ovr-ri(4,12),62,88),{}),{star:1});calcRatings(t);const back=p.ex;p.ex=0;p.star=0;p.s=p.s||{};p.got=season.year;p.num=freeNum(p);c.stars.push(p);p.w=p.w||null;p.mor=p.bs=base(p);p.tch=null;log(p,back?`Came home to ${U().city}`:`Traded from ${t.city}`);if(back)p.mor=95;c.meet=[[p.id,back?'He came home':'New in town']];c.offers=c.offers.filter(x=>x!==o);fit();rx('sign',p);save()}
// ---------- one player ----------
const talkCost=p=>p.mor<12?4:p.mor<32?3:p.mor<60?2:1,dealCost=p=>Math.max(2,Math.ceil(ask(p).sal/4));
function talk(p){const c=C();if(c.cr<talkCost(p)||p.talkW===wkId())return;c.cr-=talkCost(p);p.talkW=wkId();mor(p,22);save()}
const wkId=()=>season.year*100+season.week+(season.phase==='playoffs'?30+season.po.round:0);
const canDeal=p=>{const c=C();return!p?'':p.mor<12?'He will not talk':c.cr<dealCost(p)?'Not enough credits':capUsed()-p.sal+ask(p).sal>capMax()?'No cap room':''};
function newDeal(p,q){if(canDeal(p))return;const c=C(),a=ask(p);c.cr-=dealCost(p);p.sal=a.sal;p.yrs=Math.max(p.yrs,a.yrs+1);p.got=season.year;log(p,'Signed on for another year');mor(p,6);rx('deal',p);if(!q){feel();save()}}
function rest(p){p.rest=p.rest?0:1;fit();save()}
/** what a breakout would do, before you pick it */
function preview(p,i){const b=BREAK[p.pos][i],k=b[1],v0=p.r[k],v1=clamp(v0+(k==='spd'?BKS:BK),35,99),r=Object.assign({},p.r,{[k]:v1});return{n:b[0],k,d:b[2],v0,v1,s0:stars(p.ovr),s1:stars(ovrFrom(p.pos,r))}}
function breakout(p,i){const b=BREAK[p.pos][i],k=b[1],V=preview(p,i),cp=caps(p);p.nick=b[0];p.r[k]=V.v1;cp[k]=Math.min(99,Math.max(cp[k],V.v1)+(k==='spd'?2:4));p.ovr=ovrFrom(p.pos,p.r);if(p.r.spd!=null)p.spd=p.r.spd;p.best=k;p.pot=Math.max(p.ovr,ovrFrom(p.pos,cp));mor(p,15);log(p,`Broke out against ${C().rep.opp}. Now they call him ${b[0]}`);C().lastBrk=season.year*100+C().rep.wk;C().rep.brk=null;C().rep.bk=Object.assign(V,{id:p.id});fit();CROWD.move('nick',p,{g:(C().rep.men.find(m=>m.id===p.id)||{}).line});save()}
// ---------- front office ----------
function build(k){const c=C(),l=c.fac[k];if(l>=FMAX||c.cr<facCost(l)||(c.built||{})[k]===wkId())return;c.cr-=facCost(l);c.fac[k]++;(c.built||(c.built={}))[k]=wkId();if(k==='stadium')c.fans=clamp(c.fans+5,0,100);if(k==='training')c.stars.forEach(p=>mor(p,4));if(k==='medical')c.stars.forEach(p=>p.con=clamp(p.con+10,0,100));save()}
function raiseCap(){const c=C();if(c.cr<capCost())return;c.cr-=capCost();c.cap+=CAPUP;save()}
const genCoach=st=>({name:name(),st}),coachCost=x=>Math.round(3+x.st*3);
function coachUp(s){const c=C(),x=c[s];if(x.st>=5||c.cr<coachCost(x)||(c.built||{})[s]===wkId())return;c.cr-=coachCost(x);x.st+=.5;(c.built||(c.built={}))[s]=wkId();tuneDepth();save()}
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
    if(p.age>=old){const b=stars(p.ovr);if(p.r.spd!=null){p.r.spd=clamp(p.r.spd-ri(2,5),35,99);p.spd=p.r.spd}for(const k in p.r)if(k!=='spd')p.r[k]=clamp(p.r[k]-ri(0,4),35,99);p.ovr=ovrFrom(p.pos,p.r);p.pot=p.ovr;p.cap=null;p.up=0;if(stars(p.ovr)<b)V.aged.push(p.id);
      if(Math.random()<(p.age-old-1)*.22)V.ret.push(p.id)}}
  for(const k in c.fac)if(c.fac[k]>1&&Math.random()<.34&&c.n>0){c.fac[k]--;V.lines.push({i:k,t:FAC[k].n+' slips'})}
  V.exp=c.stars.filter(p=>p.yrs<=0&&!V.ret.includes(p.id)).map(p=>p.id);
  ageLeague();c.rev=V;c.stage='review';CROWD.year(V);c.inbox=[];tuneDepth();save()}
function ageLeague(){for(const t of season.teams){if(t===U())continue;for(const k in t.roster){const p=t.roster[k];p.age++;p.yrs--;if(p.yrs<=0){p.yrs=ri(1,4);p.sal=pay(p)}
    if(p.star){const o=p.age<=25?Math.min(p.pot,p.ovr+ri(0,6)):p.age<=30?p.ovr+ri(-3,2):p.ovr-ri(1,6);setOvr(p,clamp(o,58,98));p.cap=null;if(p.age>=31&&p.r.spd!=null){p.r.spd=clamp(p.r.spd-2,40,99);setOvr(p,p.ovr)}
      if(p.age>35&&Math.random()<.5||p.age>38){if(p.ex)C().wallNews=(C().wallNews||[]).concat(p.name);t.roster[k]=Object.assign(gen(p.pos,ri(66,80),{age:ri(22,25)}),{star:1})}}
    else if(p.age>33)t.roster[k]=gen(p.pos,ri(60,72),{age:ri(22,26)});else setOvr(p,clamp(p.ovr+ri(-3,3),56,78))}calcRatings(t)}}
function jobs(n,good){return shuffle(season.teams.map((t,i)=>i).filter(i=>i!==season.user)).sort((a,b)=>good?0:season.rec[a].w-season.rec[b].w).slice(0,n)}
// a man hangs it up
function retire(p,num){const c=C();log(p,'Retired');c.wall=(c.wall||[]).concat({name:p.name,num:p.num,pos:p.pos,fc:p.fc,nick:p.nick,hg:p.hg,yrs:p.yrsHere,rings:p.rings||0,tot:p.tot||{},log:p.log.slice(-8),ret:num?1:0,y:season.year,t:U().abbr});if(num)c.fans=clamp(c.fans+8,0,100);c.stars=c.stars.filter(q=>q!==p);c.rev.ret=c.rev.ret.filter(i=>i!==p.id);fit();save()}
function ask(p){const rich=wants(p).some(w=>w[0]==='money'),happy=rich?1:p.mor>=82?.86:p.mor>=60?.94:p.mor<32?1.15:1,home=p.hg&&!rich?.85:1;return{yrs:p.age>=30?1:p.age>=27?2:3,sal:Math.max(1,Math.round(pay(p)*happy*home*2)/2)}}
function resign(p){const c=C(),a=ask(p);if(p.mor<20||capUsed()-p.sal+a.sal>capMax())return;p.yrs=a.yrs;p.sal=a.sal;p.got=season.year;if(p.keep){mor(p,12);p.keep=0}log(p,`Re-signed for ${a.yrs} year${a.yrs>1?'s':''}`);c.rev.exp=c.rev.exp.filter(i=>i!==p.id);save()}
function walk(p){const c=C();if(p.keep){hurtTeam(p,10);p.keep=0;log(p,'You promised to keep him, then let him go')}const t=pick(season.teams.filter(x=>x!==U()));log(p,'Signed with '+t.city);leave(p);c.rev.exp=c.rev.exp.filter(i=>i!==p.id);p.yrs=2;toTeam(p,t);if(p.hg||p.nick)c.fans=clamp(c.fans-4,0,100);fit();CROWD.move('walk',p,{t:t.city});save();return t}
// ---------- draft ----------
function openDraft(){const c=C(),order=season.teams.map((t,i)=>i).sort((a,b)=>season.rec[a].w-season.rec[b].w||season.rec[a].pf-season.rec[b].pf);
  c.cls=Array.from({length:104},(_,i)=>{const g=wpick([['QB',.9],['RB',1],['WR',2],['TE',.8],['OL',2.2],['DL',2],['LB',1.3],['CB',1.6],['S',1],['K',.25]]),cur=clamp(Math.round(79-i*.19+gauss(0,3)),54,86),steal=Math.random()<.09,p=gen(g,cur,{age:ri(21,23),lv:1,yrs:3,mor:70});p.pot=clamp(steal?ri(90,99):cur+Math.round(Math.abs(gauss(9,6))),cur+1,99);p.mor=70;return p}).sort((a,b)=>b.ovr-a.ovr);
  c.dr={r:1,order,at:order.indexOf(season.user),sc:6,log:[],mine:0};c.stage='draft';runTo(c.dr.at);save()}
function aiPick(ti){const c=C(),t=season.teams[ti];if(!c.cls.length)return;const top=c.cls.slice(0,16).map(p=>[p,p.ovr+p.pot*.25+gauss(0,4)]).sort((a,b)=>b[1]-a[1])[0][0];c.cls=c.cls.filter(p=>p!==top);const ks=SLOT[top.pos],k=ks.slice().sort((a,b)=>t.roster[a].ovr-t.roster[b].ovr)[0];if(top.pot>t.roster[k].ovr&&!t.roster[k].ex){setOvr(top,clamp(top.ovr,58,90));top.star=1;top.rk=season.year+1;t.roster[k]=top;calcRatings(t)}c.dr.log.unshift(`${t.city} took ${top.name}, ${top.pos}`);c.dr.log.length=Math.min(c.dr.log.length,6)}
function runTo(n){const c=C();for(let i=c.dr.i||0;i<n;i++)if(c.dr.order[i]!==season.user)aiPick(c.dr.order[i]);c.dr.i=n}
function scout(p){const d=C().dr;if(p.sc||d.sc<=0)return;d.sc--;p.sc=1;save()}
const rookSal=(p,r)=>p.pos==='QB'&&r===1?8:[6,3,1][r-1];
const canDraft=p=>C().stars.length>=MAXS?'Your roster is full':room()<rookSal(p,C().dr.r)?'No cap room':'';
function draft(p){const c=C(),d=c.dr;if(canDraft(p)||c.picks[d.r-1]<1)return;c.picks[d.r-1]--;c.cls=c.cls.filter(q=>q!==p);p.hg=1;p.rk=season.year+1;p.sal=rookSal(p,d.r);p.yrs=3;p.got=season.year;p.num=freeNum(p);p.dr=d.r;p.s={};c.stars.push(p);p.mor=p.bs=clamp(base(p)+15,0,100);c.meet=[[p.id,'Your new rookie']];log(p,`You drafted him in round ${d.r}, from ${p.home}`);d.mine++;fit();rx('draft',p,{r:d.r});for(let i=0;i<3;i++)aiPick(d.order[(d.i+1+i)%32]);save()}
const sellPick=()=>4-C().dr.r;
function sell(){const c=C(),d=c.dr;if(c.picks[d.r-1]<1)return;c.picks[d.r-1]--;c.cr+=sellPick();save()}
function nextRound(){const c=C(),d=c.dr;runTo(32);if(d.r>=3){c.picks=[1,1,1];c.cls=null;c.dr=null;c.stage='fa';c.ref=0;refreshFA(1);c.offers=null;save();return}d.r++;d.i=0;runTo(d.at);save()}
function newYear(){const c=C(),w=season.week;for(const t of season.teams)for(const k in t.roster)t.roster[k].s={};for(const p of c.stars)p.s={};c.stage=null;c.n++;c.rev=null;c.rep=null;c.goal=goal();c.offers=null;c.stars.forEach(p=>{if(p.yrs<=0)p.yrs=1});
  const old=season;newSeason(old.user,old.teams,old.qlen,old.year+1);season.car=c;makeDepthKeep();refreshFA();c.ref=0;c.done=null;c.stars.forEach(p=>{p.tch=null;p.ask=null});feel();c.inbox=events();fit();save()}
function makeDepthKeep(){tuneDepth();for(const k in C().depth){const p=C().depth[k];p.s={};if(++p.age>32){const q=gen(p.pos,p.ovr,{age:ri(23,26)});q.role=1;C().depth[k]=q}}}
// ---------- starting out ----------
function take(i,first){ // move into a team: its best players become your stars
  const c=C();season.user=i;const t=U();let S=Object.values(t.roster).filter(p=>p.star&&p.pos!=='P').sort((a,b)=>b.ovr-a.ovr).slice(0,first?7:8);S.forEach(p=>{p.star=0;p.ex=0;p.rest=0;p.log=p.log||[];p.got=season.year-1;p.num=p.num;if(!p.log.length)log(p,'Here before you were')});
  c.stars=[];for(const p of S){p.num=freeNum(p);if(c.stars.some(x=>LOOK[x.fc]===LOOK[p.fc])){p.fc=newFace(p.pos);p.skin=p.fc%5}if(c.stars.some(x=>last(x)===last(p)))p.name=name();c.stars.push(p)}while(capUsed()>capMax()-8&&c.stars.length>4)c.stars.splice(0,1);c.oc=genCoach(1);c.dc=genCoach(1);makeDepth();fit();for(const p of c.stars){p.w=null;p.mor=p.bs=base(p)}}
function start(coach,i,qlen){usedN=new Set();NID=0;season=null;const teams=TEAMS.map((b,j)=>aiTeam(b,j===i?66:clamp(Math.round(gauss(79,4.5)),70,89)));
  newSeason(i,teams,qlen,2026);season.car={v:1,sd:ri(1,9e6),coach,nid:NID,cr:9,fans:24,cap:CAP0,fac:{stadium:1,training:1,medical:1},prac:'normal',dyn:2,n:0,picks:[1,1,1],stars:[],inbox:[],wall:[],goal:null,stage:null,titles:0};
  const c=C(),me=teams[i];
  // the team you inherit: an old quarterback, a fan favorite, a raw kid and not much else
  const set=(k,g,o,x)=>{const p=gen(g,o,x);p.star=1;me.roster[k]=p;return p};for(const k in me.roster){me.roster[k].star=0;if(me.roster[k].ovr>72)setOvr(me.roster[k],ri(62,70))}
  set('QB','QB',ri(71,75),{age:33,yrs:1,pot:75});set('WR1','WR',ri(82,85),{age:28,yrs:2,pot:88,mor:78});set('RB','RB',ri(68,72),{age:25,yrs:2});set('LT','OL',ri(72,76),{age:29,yrs:1});set('DE1','DL',ri(77,80),{age:27,yrs:2});set('LB2','LB',ri(68,72),{age:30,yrs:1});set('CB1','CB',ri(67,71),{age:22,yrs:2,pot:ri(90,95),mor:70});
  quiet=1;take(i,1);const who=g=>me.roster&&c.stars.find(p=>p.pos===g);c.meet=[[who('QB'),'The old quarterback'],[who('WR'),'The star'],[who('CB'),'The kid']].filter(x=>x[0]).map(x=>[x[0].id,x[1]]).concat([[0,'']]);while(season.week<16)finishWeek(null);
  let w=0;const rc=season.rec;for(const wk of season.results)for(const g of wk)if((g.h===i&&g.hs>g.as)||(g.a===i&&g.as>g.hs))if(++w>3){for(const x of[g.h,g.a]){const me2=x===g.h;rc[x].pf+=me2?g.as-g.hs:g.hs-g.as;rc[x].pa+=me2?g.hs-g.as:g.as-g.hs;if(x===i){rc[x].w--;rc[x].l++}else{rc[x].w++;rc[x].l--}}[g.hs,g.as]=[g.as,g.hs]}
  c.lastW=c.w0=rc[i].w;c.first=me.abbr;quiet=0;refreshFA();setDiff('grow');fit();save()}
let quiet=0;
function job(i){const c=C();c.since=c.n+1;c.gone=[];for(const p of c.stars){p.star=1;p.ex=1;log(p,'You left for '+season.teams[i].city)}const t=U();fit();for(const k in t.roster)if(!t.roster[k].star)t.roster[k].star=0;
  c.fans=38;c.fac={stadium:ri(1,2),training:ri(1,2),medical:ri(1,2)};c.picks=[1,1,1];c.cap=CAP0;take(i);c.rev.jobs=null;c.rev.fired=0;c.rev.ret=[];c.rev.moved=1;c.rev.lines=[];c.rev.aged=[];c.rev.mvp=null;for(const p of c.stars)if(p.yrs<=0)p.yrs=1;c.rev.exp=[];c.lastW=season.rec[i].w;c.lastPO=0;save()}
function loaded(){if(!season||!season.car)return;const c=C();for(const s of['oc','dc'])c[s]={name:c[s].name,st:c[s].st};delete c.mkt;for(const p of c.stars){if(p.bs==null)p.bs=base(p)}if(c.inbox&&c.inbox[0]&&!c.inbox[0].v2&&c.inbox[0].a.some(a=>(a[1]||[]).some(o=>o[0]==='coach'||o[0]==='prom'&&typeof o[2]==='string')))c.inbox=[];fit()} // the saved roster is a copy, so point it back at the real stars
const isStar=p=>!!p&&(C().stars.some(q=>q.id===p.id)||!!p.star);
/** how a promise is going, during the game */
function promise(p){const c=C(),q=c.stars.find(x=>x.id===p.id),P=q&&q.prom;if(!P||P.k!=='ball')return'';const d=diff(q,c.snap&&c.snap[q.id]);return Math.min(P.n,(d.rec||0)+(d.ra||0))+'/'+P.n}
DIFFS.grow={n:'Dynamic mode',boost:-2,intM:.85,covM:1.1,rush:1.2,sim:-1};
return{rival,found,PW,C,U,TEAMS,PN,SK,FAC,FMAX,facCost,PRAC,BREAK,wants,wantT,wantI,has,base,feel,caps,choose,canDeal,newDeal,dealCost,preview,refCost,newFA,isStar,promise,coachUp,tgt,MAXS,CAPUP,capCost,stars,pay,last,mood,moodN,rel,need,opts,capUsed,capMax,room,byId,levelUp,start,after,begin,gameT,run,can,events,noTrade,value,tradeAway,cut,cost,canSign,signFA,refreshFA,market,offerT,offerP,price,canBuy,buy,talk,talkCost,rest,breakout,build,raiseCap,coachCost,wkId,endSeason,retire,ask,resign,walk,openDraft,scout,rookSal,canDraft,draft,sell,sellPick,nextRound,newYear,job,loaded,side,fit,goal,poDepth,gen,aiTeam,setOvr,name,newFace,SLOT,NUMR,TOWN,LIFT,get quiet(){return quiet}}})();
