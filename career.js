// Franchise rules: ten stars under a cap, one currency, facilities, two coordinators, meetings, morale, condition, trades, a three round draft.
// The news and the people who talk to you are in crowd.js and lines.js. Screens are in careerui.js. Everything lives in season.car and saves with the season.
const CAR=(()=>{
const C=()=>season.car,U=()=>season.teams[season.user];
// ---------- numbers to tune ----------
const CAPUP=25,CAPCOST=100,REF=5,BOOST=25,FMAX=10,capCost=()=>CAPCOST;
const PAY={5:30,4.5:25,4:20,3.5:15,3:11,2.5:7.5,2:5,1.5:3,1:1.5,.5:1},PMUL={QB:1.65,WR:1.1,OL:.85,DL:1,CB:1,RB:.85,TE:.8,LB:.85,S:.8,K:.3};
const SIGN={5:30,4.5:27,4:24,3.5:19,3:14,2.5:10,2:7,1.5:4,1:2,.5:1};
const FAC={stadium:{n:'Stadium'},training:{n:'Training'},medical:{n:'Rehab'}},facCost=l=>l+1;
const PRAC={easy:{n:'Light',xp:.7,c:6,m:1.5,inj:.75},normal:{n:'Medium',xp:1,c:0,m:0,inj:1},hard:{n:'Hard',xp:1.4,c:-7,m:-1.5,inj:1.4}};
// what a coordinator can bring with him. One trait at most, and only men you hire have one
const TRAIT={physio:{n:'Physio',i:'medical',d:'5% more energy every week'},scout:{n:'Scout',i:'scout',d:'3 more scouting trips'},motiv:{n:'Motivator',i:'mega',d:'Cheers his men up today'},talent:{n:'Talent spotter',i:'star',d:'Raises what his men can become'},exp:{n:'Experience',i:'teacher',d:'His men level up today'},fan:{n:'Fan favorite',i:'loved',d:'Fans grow every week'},like:{n:'Likeable',i:'heart',d:'5% faster growth'},nego:{n:'Negotiator',i:'talk',d:'Toxic men hurt nobody'},pos:{n:'Positive',i:'sun',d:'Tired men stay happy'}};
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
const PN={QB:'Quarterback',RB:'Running back',WR:'Receiver',TE:'Tight end',OL:'Lineman',DL:'Defensive line',LB:'Linebacker',CB:'Cornerback',S:'Safety',K:'Kicker',P:'Punter'};
const NUMR={QB:[1,19],RB:[20,39],WR:[10,19],TE:[80,89],OL:[60,79],DL:[90,99],LB:[40,59],CB:[21,39],S:[20,49],K:[1,9],P:[1,9]};
const SLOT={};for(const [k,g] of POS)(SLOT[g]=SLOT[g]||[]).push(k);
const OFFG=['QB','RB','WR','TE','OL','K'];
const side=g=>OFFG.includes(g)?'oc':'dc';
// ---------- what a player is made of: four things, 1 to 10 ----------
// W is how much each one counts. Kickers only need two.
const SK={acc:'Accuracy',arm:'Arm',spd:'Speed',sta:'Stamina',str:'Strength',hnd:'Catching',blk:'Blocking',tak:'Tackling',pwr:'Leg',kac:'Accuracy'};
const W={QB:{acc:.42,arm:.28,spd:.12,sta:.18},RB:{spd:.35,str:.3,hnd:.15,sta:.2},WR:{hnd:.35,spd:.35,str:.15,sta:.15},TE:{hnd:.35,str:.25,spd:.25,sta:.15},OL:{blk:.45,str:.3,spd:.1,sta:.15},DL:{tak:.35,str:.3,spd:.2,sta:.15},LB:{tak:.35,spd:.25,str:.2,sta:.2},CB:{spd:.35,tak:.35,str:.1,sta:.2},S:{tak:.35,spd:.3,str:.15,sta:.2},K:{pwr:.5,kac:.5},P:{pwr:.5,kac:.5}};
const AT={};for(const g in W)AT[g]=Object.keys(W[g]);
// the field uses finer ratings. Each one is read off the four
const MAP={QB:{acc:{acc:1},arm:{arm:1},poc:{acc:.6,sta:.4}},RB:{str:{str:1},hnd:{hnd:1},agi:{spd:.6,sta:.4}},WR:{hnd:{hnd:1},rte:{hnd:.45,spd:.55},agi:{spd:.6,str:.4}},TE:{hnd:{hnd:1},str:{str:1},blk:{str:.7,sta:.3}},OL:{pbk:{blk:1},rbk:{blk:.6,str:.4},str:{str:1},agi:{spd:1}},DL:{tak:{tak:1},prs:{tak:.5,spd:.5},str:{str:1},agi:{spd:1}},LB:{tak:{tak:1},cov:{tak:.5,spd:.5},str:{str:1}},CB:{cov:{tak:.55,spd:.45},hnd:{tak:1},agi:{spd:.6,str:.4}},S:{tak:{tak:1},cov:{tak:.55,spd:.45},hnd:{tak:.6,str:.4}},K:{pwr:{pwr:1},kac:{kac:1}},P:{pwr:{pwr:1},kac:{kac:1}}};
const RT=a=>45+5.4*a,OV=(g,a)=>Math.round(RT(AT[g].reduce((s,k)=>s+W[g][k]*a[k],0))),spdOf=(g,a)=>clamp(Math.round(GRPSPD0[g]-15+2.6*(a??5)),30,99);
/** the four changed: redo everything that is read off them */
function sync(p){const g=p.pos,a=p.a,r=p.r=p.r||{};for(const k in MAP[g])r[k]=Math.round(RT(Object.entries(MAP[g][k]).reduce((s,[q,w])=>s+w*a[q],0)));p.spd=spdOf(g,a.spd);if(RSET[g].includes('spd'))r.spd=p.spd;for(const k in a)p.mx[k]=Math.max(p.mx[k]||0,a[k]);p.ovr=OV(g,a);p.pot=Math.max(p.ovr,OV(g,p.mx));p.best=AT[g].slice().sort((x,y)=>a[y]-a[x]||W[g][y]-W[g][x])[0];return p}
/** move one man to a rating, a point at a time */
function setOvr(p,o){const a=p.a,g=p.pos,raw=()=>RT(AT[g].reduce((s,k)=>s+W[g][k]*a[k],0));for(let i=0;i<60;i++){const d=o-raw(),up=d>0,L=AT[g].filter(k=>(up?a[k]<10:a[k]>1)&&Math.abs(Math.abs(d)-W[g][k]*5.4)<Math.abs(d)-.01);if(!L.length)break;a[pick(L)]+=up?1:-1}if(p.mx)for(const k in p.mx)if(p.mx[k]<a[k])p.mx[k]=a[k];return p.mx?sync(p):p}
/** how far he can go, decided the day he is born */
function setPot(p,o){p.mx=Object.assign({},p.a);for(let i=0;i<40&&OV(p.pos,p.mx)<o;i++){const L=AT[p.pos].filter(k=>p.mx[k]<10);if(!L.length)break;p.mx[pick(L)]++}return sync(p)}
const stars=o=>Math.max(.5,Math.min(5,Math.floor((o-50)/4.5)/2));
const young=p=>p.age<=25&&p.pot>p.ovr;
const pay=p=>Math.max(1,Math.round((young(p)?(PAY[stars(p.ovr)]*3+PAY[stars(p.pot)])/4:PAY[stars(p.ovr)])*(PMUL[p.pos]||1)*2)/2);
const last=p=>p.name.split(' ').slice(1).join(' ');
const MOOD=[[8,'Toxic'],[22,'Bad'],[38,'Poor'],[55,'OK'],[72,'Good'],[90,'Great'],[101,'Exceptional']],moodN=p=>MOOD.findIndex(m=>p.mor<m[0]),mood=p=>MOOD[moodN(p)][1],TOX=8,BAD=22;
let usedN=new Set();
function name(){const L=new Set(mates().map(last));for(let i=0;i<60;i++){const l=pick(LN),n=pick(FN)+' '+l;if(i<50&&(L.has(l)||RN.includes(l))||usedN.has(n)||(DATA&&DATA.players&&DATA.players.some(p=>p.name===n)))continue;usedN.add(n);RN.push(l);if(RN.length>20)RN.shift();return n}return pick(FN)+' '+pick(LN)}
function gen(pos,ovr,o={}){
  const p={id:nid(),name:name(),pos,num:ri(...NUMR[pos]),age:o.age||ri(22,31),r:{},s:{},a:{}};p.fc=newFace(pos);p.skin=p.fc%5;p.home=pick(TOWN);
  const ks=AT[pos],m=(ovr-45)/5.4,good=pick(ks),weak=pick(ks.filter(k=>k!==good));for(const k of ks)p.a[k]=clamp(Math.round(m+gauss(0,.7)+(k===good?1.9:k===weak?-1.9:0)),1,10);
  setOvr(p,ovr);p.ovr=OV(pos,p.a);setPot(p,clamp(Math.max(p.ovr,o.pot||p.ovr+(p.age<=23?ri(4,18):p.age<=26?ri(0,9):0)),50,99));
  p.yrs=o.yrs||ri(1,3);p.sal=o.sal||pay(p);p.mor=o.mor||ri(40,72);p.con=100;p.inj=0;p.lv=o.lv||Math.max(1,Math.round((p.age-21)*.9));p.xp=0;p.up=0;p.log=[];return p}
// the portraits fall into nine looks; a roster should show as many of them as it can
const LOOK='abcceaaffdibeedabefghhefgaafcdiabfg'.split(''),mates=skip=>((season&&season.car&&season.car.stars)||[]).filter(p=>p!==skip);
const newFace=(pos,skip)=>{const big=pos==='OL'||pos==='DL',a=big?20:0,b=big?34:19,M=mates(skip),n={},F=[];for(const p of M)n[LOOK[p.fc]]=(n[LOOK[p.fc]]||0)+1;for(const l of RL)n[l]=(n[l]||0)+1;let lo=99;for(let i=a;i<=b;i++){const v=(n[LOOK[i]]||0)+(M.some(p=>p.fc===i)?20:0);if(v<lo){lo=v;F.length=0}if(v===lo)F.push(i)}const f=pick(F);RL.push(LOOK[f]);if(RL.length>8)RL.shift();return f};let RL=[],RN=[];
let NID=0;function nid(){if(season&&season.car)return ++season.car.nid;return ++NID}
const need=p=>60+p.lv*40+p.lv*p.lv*9;
const maxS=()=>C().max||10,capUsed=()=>Math.round(C().stars.reduce((s,p)=>s+p.sal,0)*2)/2,capMax=()=>(maxS()===12?200:150)+(C().capx||0),room=()=>capMax()-capUsed();
const log=(p,t)=>{p.log.push({y:season.year,w:season.phase==='regular'?Math.min(17,season.week+1):0,t});if(p.log.length>16)p.log.splice(3,1)};
const byId=id=>C().stars.find(p=>p.id===id)||(C().fa||[]).find(p=>p.id===id)||(C().cls||[]).find(p=>p.id===id);
const mor=(p,d)=>{p.mor=clamp(p.mor+d,0,100)},con=(p,d)=>{p.con=clamp(p.con+d,5,100)};
const grows=p=>AT[p.pos].some(k=>p.a[k]<p.mx[k]);
/** one level: a point to spend, or a credit when there is nothing left to raise */
function gain(p,xp){let ups=0,top=0;p.xp+=Math.round(xp);while(p.xp>=need(p)){p.xp-=need(p);p.lv++;if(left(p)>0){p.up++;ups++}else{C().cr++;top++}}return{ups,top}}
const left=p=>AT[p.pos].reduce((s,k)=>s+p.mx[k]-p.a[k],0)-p.up;
function levelUp(p,k){if(!p.up||p.a[k]>=p.mx[k])return;const b=stars(p.ovr);p.up--;p.a[k]++;sync(p);if(stars(p.ovr)>b&&stars(p.ovr)>=4)log(p,`Grew into a ${stars(p.ovr)} star player`);if(!grows(p))p.up=0;fit();save()}
const tgt=p=>{const n={WR:4,TE:3,RB:8}[p.pos]||3;return season.qlen<=3?Math.ceil(n*.75):n};
/** the one thing bothering him most, if anything really is */
function why(p){const r=season.rec[season.user],g=r.w+r.l;if(p.tch!=null&&['WR','TE','RB'].includes(p.pos)&&p.tch<tgt(p)*.7)return'ball';if(p.con<45)return'rest';if(p.age<33&&p.sal<pay(p)*.75)return'money';if(g>=3&&r.l>r.w)return'win';if(p.yrs===1&&p.age<33)return'deal';if(p.age<=25&&C().fac.training<=3)return'gym';return''}
// ---------- teams ----------
function aiTeam(b,str){const t={city:b[0],name:b[1],abbr:b[2],c1:b[3],c2:b[4],conf:b[5],div:b[6],roster:{}},st=new Set(shuffle(POS.map(x=>x[0]).filter(k=>k!=='P')).slice(0,9));st.add('QB');
  for(const [k,g] of POS){const s=st.has(k),p=gen(g,s?clamp(Math.round(str+gauss(4,6)),64,98):clamp(Math.round(67+(str-77)*.45+gauss(0,3)),56,79),{});if(s)p.star=1;t.roster[k]=p}calcRatings(t);return t}
// everybody you do not manage plays as well as the coordinator on his side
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
// the roster as it plays today: a great mood is a point better everywhere, a toxic one a point worse, tired legs are slow
function gameT(i,sim){const t=season.teams[i],c=C(),me=i===season.user,n=Object.assign({},t,{roster:{}});
  for(const k in t.roster){const p=t.roster[k];p.s=p.s||{};let d=0,ds=0;if(me){if(!p.role){d+=p.mor>=90?5:p.mor<TOX?-5:0;if(p.con<45){d-=4;ds-=5}else if(p.con<65)ds-=2}}else{if(p.ex&&!c.exPlan)d+=6;if(c.riv&&c.riv.t===i)d+=Math.min(3,c.riv.b||0);if(sim)d+=Math.round((c.dyn-4)*.9)}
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
// ---------- the two coordinators ----------
const genCoach=(st,o={})=>({name:name(),st,age:o.age||ri(38,60),yrs:o.yrs||2,tr:o.tr||'',mor:60,xp:0,fc:ri(0,34)});
const has=(k,s)=>s?C()[s].tr===k:C().oc.tr===k||C().dc.tr===k,men=s=>C().stars.filter(p=>side(p.pos)===s);
const cNeed=x=>260+x.st*190;
function cXp(x,n){x.xp=(x.xp||0)+n;if(x.st<5&&x.xp>=cNeed(x)){x.xp=0;x.st+=.5;return 1}return 0}
const cMor=(x,n)=>x.mor=clamp(x.mor+n,0,100);
const extCost=x=>Math.max(1,x.st*2),canExt=x=>x.mor<BAD?'He will not talk':x.yrs>=3?'He is signed for years':C().cr<extCost(x)?'Not enough credits':'';
function extend(s){const c=C(),x=c[s];if(canExt(x))return;c.cr-=extCost(x);x.yrs++;cMor(x,8);if(c.rev&&c.rev.cexp)c.rev.cexp=c.rev.cexp.filter(k=>k!==s);save()}
const hireCost=x=>Math.round(2+x.st*3.8)+(x.tr==='talent'?8:x.tr==='exp'||x.tr==='scout'?5:x.tr?3:0);
function newStaff(){const c=C();c.staff=Array.from({length:7},(_,i)=>genCoach(i<1?ri(7,10)/2:i<4?ri(4,7)/2:ri(2,5)/2,{tr:Math.random()<.68?pick(Object.keys(TRAIT)):''})).sort((a,b)=>b.st-a.st);save()}
function refStaff(){const c=C();if(c.cr<REF)return;c.cr-=REF;newStaff()}
/** he replaces the man you have, and brings his trait with him */
function hire(s,i){const c=C(),x=c.staff[i],o=c[s];if(!x||c.cr<hireCost(x))return;c.cr-=hireCost(x);if(!(c.rev&&c.rev.cexp||[]).includes(s)){if(o.tr==='fan')c.fans=clamp(c.fans-8,0,100);if(o.tr==='like')men(s).forEach(p=>mor(p,-12))}c.staff.splice(i,1);x.yrs=2;c[s]=x;if(c.rev&&c.rev.cexp)c.rev.cexp=c.rev.cexp.filter(k=>k!==s);
  if(x.tr==='motiv')men(s).forEach(p=>mor(p,25));if(x.tr==='talent')men(s).forEach(p=>setPot2(p));if(x.tr==='exp')men(s).forEach(p=>gain(p,need(p)-p.xp));tuneDepth();CROWD.move('hire',null,{s,x,old:o});save()}
/** half a star more than he could have been */
function setPot2(p){const t=Math.min(99,p.pot+4);for(let i=0;i<20&&OV(p.pos,p.mx)<t;i++){const L=AT[p.pos].filter(k=>p.mx[k]<10);if(!L.length)break;p.mx[pick(L)]++}sync(p)}
/** everything that happens between the final whistle and next week */
function after(res,m){
  const c=C(),u=season.user,home=m.h===u,us=home?res.hs:res.as,them=home?res.as:res.hs,opp=season.teams[home?m.a:m.h],win=us>them,tie=us===them,wk=season.week,po=!!m.playoff,rd=po?season.po.round:0,pr=PRAC[c.prac];
  const R={us,them,win,tie,opp:opp.city,oppA:opp.abbr,home,po,reg:season.phase==='regular',wk,label:m.label,men:[],inj:[],cr:0,why:[]};
  let ty=0;for(const p of c.stars){const d=diff(p,c.snap&&c.snap[p.id]);ty+=(d.ry||0)+(d.py||0)}
  if(!c.stars.some(p=>p.pos==='QB'&&!p.rest&&!p.inj))ty=Math.max(ty,us*11+90);
  for(const p of c.stars){
    if(p.inj||p.rest){con(p,18+c.fac.medical*2);if(p.rest)mor(p,2);if(p.homeW){p.homeW=0;p.rest=0}continue}
    const d=diff(p,c.snap&&c.snap[p.id]);d._ty=ty;const q=did(p,d,win),s=side(p.pos),co=c[s];
    for(const k in d)if(k!=='_ty'&&d[k])(p.tot||(p.tot={}))[k]=(p.tot[k]||0)+d[k];p.gp=(p.gp||0)+1;
    const xp=Math.round(q.xp*(1+(c.fac.training-1)*.07)*pr.xp*(1+(co.st-1)*.04)*(has('like',s)?1.05:1)*(p.age<=24?1.2:p.age>=31?.65:1)),b0=clamp(p.xp/need(p),0,1),G=gain(p,xp);if(G.top){R.maxed=(R.maxed||0)+G.top;c.cr-=G.top}
    p.tch=p.tch==null?q.touch:p.tch*.55+q.touch*.45;const ball=['WR','TE','RB'].includes(p.pos);
    mor(p,(win?4:tie?0:-4)+(q.big?8:0)+(ball?(q.touch>=tgt(p)?2:q.touch<=1?-5:-1):0)+(p.con<45&&!has('pos',s)?-4:0)+pr.m);
    if(p.prom){const P=p.prom,ok=P.k==='win'?win:q.touch>=P.n,m0=p.mor;mor(p,ok?22:-26);if(ok&&P.k==='win')c.stars.forEach(o=>o!==p&&mor(o,4));log(p,ok?'You kept your promise':'You broke your promise');(R.vd=R.vd||[]).push({id:p.id,ok,k:P.k,n:P.n,got:Math.round(q.touch),m0,m1:p.mor});p.prom=null}
    const wear=({RB:20,QB:11,WR:14,TE:15,OL:14,DL:17,LB:15,CB:14,S:13,K:4}[p.pos]+(p.age>=30?3:0))*(1.5-(p.a.sta||6)*.085);
    con(p,-wear+ri(-3,3)+6+c.fac.medical*1.15+pr.c*.6+(has('physio',s)?5:0));
    if(p.pos!=='K'&&Math.random()<.027*(p.con<35?2.6:p.con<55?1.5:1)*(1.08-c.fac.medical*.06)*pr.inj){p.inj=wpick([[1,4],[2,4],[3,3],[4,2],[6,1.4],[9,.6]]);R.inj.push([p.id,p.inj]);if(p.inj>=4)log(p,`Hurt against ${opp.city}, out ${p.inj} games`)}
    const tds=(d.rtd||0)+(d.ctd||0)+(p.pos==='QB'?(d.ptd||0):0);
    if(tds&&!p.td1&&p.hg){p.td1=1;log(p,`First touchdown, against ${opp.city}`)}
    if(q.big){p.bigs=(p.bigs||0)+1;if(p.bigs<=2||po)log(p,`${q.line} ${win?'in a win over':'against'} ${opp.city}`)}
    R.men.push({id:p.id,tc:Math.round(q.touch),line:q.line,xp,b0,ups:G.ups,b1:clamp(p.xp/need(p),0,1),big:q.big,f:q.f});
  }
  for(const p of c.stars)if(p.inj&&!R.inj.some(x=>x[0]===p.id)){p.inj--;if(p.inj>1&&Math.random()<c.fac.medical*.03)p.inj--;if(!p.inj){p.con=Math.max(p.con,80);R.back=(R.back||[]).concat(p.id)}}
  for(const p of c.stars)if(p.prom&&(p.inj||p.rest))p.prom=null;
  // after a loss a toxic man drags the others down
  for(const t of c.stars)if(t.mor<TOX&&!win&&!has('nego',side(t.pos)))for(const p of c.stars)if(p!==t)mor(p,-4);
  R.men.sort((a,b)=>b.f/(b.big?.5:1)-a.f/(a.big?.5:1));
  for(const s of['oc','dc']){const x=c[s];cMor(x,win?3:-3);if(cXp(x,win?26:14)){(R.cup=R.cup||[]).push(s);tuneDepth()}}
  c.fans=clamp(c.fans+(win?(3.2+c.fac.stadium*.45)*(1.3-c.fans/110):tie?0:-(6.6-c.fac.stadium*.38))+(has('fan','oc')?1:0)+(has('fan','dc')?1:0),0,100);
  if(win){R.cr=c.fans<33?1:c.fans<66?2:3;R.why.push(['Win',R.cr]);c.tw=(c.tw||0)+1}else if(!tie)c.tl=(c.tl||0)+1;
  if(R.maxed){R.cr+=R.maxed;R.why.push(['Nothing left to learn',R.maxed])}
  c.dyn=clamp(c.dyn+(win?.45:-.65),0,c.titles?10:8.5);c.exPlan=0;
  // buildings wear out
  if(c.n>0&&!po)for(const k in c.fac)if(c.fac[k]>1&&Math.random()<.016+c.fac[k]*.003){c.fac[k]--;(c.slip||(c.slip={}))[k]=1}
  if(po)playRound(res);else finishWeek(res);
  if(season.champ===u){R.cr+=10;R.why.push(['Champions',10]);c.titles=(c.titles||0)+1;for(const p of c.stars){p.rings=(p.rings||0)+1;log(p,'Won the title')}}
  c.cr+=R.cr;c.rep=R;c.done=null;{const qb=U().roster.QB,S0=c.snap&&c.snap[qb.id];R.pk=S0?(qb.s.pint||0)-(S0.pint||0):0}{const v=c.riv;if(v&&season.teams[v.t].abbr===R.oppA&&!tie){v[win?'w':'l']++;v.b=0}}try{CROWD.after(R)}catch(e){console.error(e)}
  c.inbox=season.phase==='regular'||(season.phase==='playoffs'&&userAlive())?events():[];
  if(season.phase==='regular'&&season.week%3===0)refreshFA();if(season.week%3===0){c.offers=null;c.staff=null}
  fit();save();return R}
// ---------- choices ----------
// effects are plain data so they save: ['cr',n] credits, ['fans',n], ['mor',id,n], ['team',n], ['xp',id,n], ['con',id,n], ['cm',side,n] a coordinator's mood...
function run(ops){const c=C();for(const o of ops||[]){const p=typeof o[1]==='number'&&byId(o[1]);
  if(o[0]==='cr')c.cr=Math.max(0,c.cr+o[1]);else if(o[0]==='fans')c.fans=clamp(c.fans+o[1],0,100);else if(o[0]==='team')c.stars.forEach(q=>mor(q,o[1]));else if(o[0]==='all')c.stars.forEach(q=>gain(q,o[1]));
  else if(o[0]==='cm')for(const s of o[1]==='both'?['oc','dc']:[o[1]])cMor(c[s],o[2]);else if(o[0]==='cx'){for(const s of['oc','dc'])cXp(c[s],o[1]);tuneDepth()}
  else if(o[0]==='mor'&&p)mor(p,o[2]);else if(o[0]==='con'&&p)con(p,o[2]);else if(o[0]==='xp'&&p)gain(p,o[2]);
  else if(o[0]==='prom'&&p)p.prom=o[2];else if(o[0]==='keep'&&p)p.keep=1;else if(o[0]==='deal'&&p)newDeal(p);else if(o[0]==='raise'&&p){p.sal=Math.max(p.sal,pay(p));log(p,'You gave him a raise')}else if(o[0]==='gym')build('training');else if(o[0]==='home'&&p){p.rest=1;p.homeW=1}else if(o[0]==='log'&&p)log(p,o[2]);else if(o[0]==='plan')c.exPlan=1;else if(o[0]==='beef'){if(c.riv)c.riv.b=(c.riv.b||0)+o[1]}else if(o[0]==='first'&&p){p.frst=season.year;const u=byId(o[2]);if(u)u.frst=0;const w=CROWD.yr();w.bat=null}else if(o[0]==='find')found(o[1],o[2]);else if(o[0]==='mentor'&&p)p.men=1;else if(o[0]==='play'&&p){p.inj=0;p.con=38}
  else if(o[0]==='sell'&&p){tradeAway(p,o[2],o[3])}else if(o[0]==='sign'){const q=c.visit;if(q)signFA(q)}
  }
  fit();save()}
const raiseOk=p=>p&&capUsed()-p.sal+pay(p)<=capMax();
const can=ops=>{const c=C();for(const o of ops||[]){if(o[0]==='cr'&&c.cr+o[1]<0)return'Not enough credits';if(o[0]==='sign'){const q=c.visit;return canSign(q)}if(o[0]==='raise'&&!raiseOk(byId(o[1])))return'No cap room';if(o[0]==='find'&&(c.stars.length>=maxS()||room()<3))return c.stars.length>=maxS()?'Your roster is full. Trade or release somebody first':'No cap room';if(o[0]==='deal')return canDeal(byId(o[1]));if(o[0]==='gym'&&c.cr<facCost(c.fac.training))return'Not enough credits'}return''};
/** a man from the bottom of the list becomes one of yours */
function found(k,n){const c=C(),p=c.depth[k];if(!p||p.name!==n||c.stars.length>=maxS())return;const q=gen(p.pos,clamp(depthOvr(p.pos)+ri(-3,2),55,80),{age:ri(23,28)});q.role=1;c.depth[k]=q;p.role=0;p.hg=1;p.fnd=1;if(p.age>26)p.age=ri(23,26);setOvr(p,clamp(p.ovr+4,66,84));setPot(p,clamp(p.ovr+ri(9,18),80,96));p.sal=Math.max(1,Math.min(3,pay(p)));p.yrs=2;p.got=season.year;p.num=freeNum(p);p.xp=0;p.lv=2;p.up=1;p.tch=null;c.stars.push(p);p.mor=85;log(p,'You found him at the bottom of the list');const w=CROWD.yr();(w.told[p.name]||(w.told[p.name]={})).f=1;fit();rx('found',p)}
/** people react to the big moves right away */
function rx(k,p,o){const n=CROWD.move(k,p,o);if(n>=3)C().rx={n,t:{trade:'Traded',cut:'Released',sign:'Signed',draft:'Drafted',walk:'Gone',found:'One of your guys'}[k]||'',p:snap(p)}}
/** make a choice and keep what it did, so the page can show it */
function choose(e,o){const c=C(),p=e.id!=null&&byId(e.id),b={m:p&&p.mor,cr:c.cr,f:c.fans,con:p&&p.con,xp:p&&p.lv*1000+p.xp/need(p)*999,t:avgM(),c:c.oc.mor+c.dc.mor},ix=e.a.indexOf(o);run(o[1]);const q=p&&byId(e.id),D={q:e.q,id:e.id,p:p?snap(p):e.p,re:(e.r||[])[ix]||'',sms:e.sms,rv:e.rv,mic:e.mic,meet:e.meet,quiz:e.quiz!=null?(e.quiz===ix?1:0):null,ans:e.quiz!=null?e.a[e.quiz][0]:'',ti:e.t,say:e.say,t:o[0],i:o[2],m0:b.m,m1:q?q.mor:null,cr:c.cr-b.cr,fans:Math.round(c.fans-b.f),con:q?Math.round(q.con-b.con):0,xp:q&&q.lv*1000+q.xp/need(q)*999>b.xp+1||(o[1]||[]).some(x=>x[0]==='all'),all:(o[1]||[]).some(x=>x[0]==='all'),cx:(o[1]||[]).some(x=>x[0]==='cx'),up:q&&q.up,team:Math.round(avgM()-b.t),cm:Math.round(c.oc.mor+c.dc.mor-b.c),prom:q&&q.prom,keep:q&&(o[1]||[]).some(x=>x[0]==='keep'),out:q&&q.rest,gone:p&&!c.stars.includes(q||p)};c.done=D;c.inbox.shift();save();return D}
const avgM=()=>{const S=C().stars;return S.length?S.reduce((a,p)=>a+p.mor,0)/S.length:0};
/** who wants to see you this week. One thing at most: a real story, a dilemma, the press, or your own pick of who to meet */
const say=(k,v,Y)=>{const X=VISIT[k],g=(L,t)=>CROWD.take('v_'+k+t,L,v)||'';return{k,say:g(X.q,'q'),r:[g(X.y,'y'),g(X.n,'n')]}};
const PW={QB:'quarterback',RB:'running back',WR:'receiver',TE:'tight end',OL:'lineman',DL:'pass rusher',LB:'linebacker',CB:'cornerback',S:'safety',K:'kicker'};
function rival(){const c=C();if(c.riv&&c.riv.u===U().abbr)return c.riv;const u=U(),L=season.teams.map((t,i)=>i).filter(i=>i!==season.user&&season.teams[i].conf===u.conf&&season.teams[i].div===u.div).sort((a,b)=>season.rec[b].w-season.rec[a].w);return c.riv={name:name(),t:L[0],u:u.abbr,fc:ri(0,34),age:50,w:0,l:0,b:0}}
/** who do you sit down with before the game. A week off is worth more */
function meetE(bye){const k=bye?'bye':'';return{meet:1,bye:bye?1:0,k:'meet',t:bye?'Week off':'Before the game',q:'Who do you meet?',a:[['The owner',[['cr',bye?2:1]],'cap'],['The press',[['fans',bye?10:5]],'mic'],['The team',Math.random()<.5&&!bye?[['team',5]]:[['all',bye?40:10],['team',2]],'three'],['Your coaches',Math.random()<.5?[['cx',bye?70:35]]:[['cm','both',bye?16:10]],'coach']],r:[]}}
/** the reporter checks if you were paying attention. Every answer comes from the real game */
function quizE(R){const B=R.box,Q=[],nx=nextMatch(),num=(n,s)=>{const L=new Set([n]);for(let i=0;L.size<3&&i<40;i++){const v=n+pick([-3,-2,-1,1,2,3])*s;if(v>0)L.add(v)}return[...L]},add=(say,ok,L,i,f=x=>String(x))=>{const o=shuffle([...new Set(L)]);if(o.length>=3)Q.push({say,a:o.slice(0,3).map(x=>[f(x),[['fans',x===ok?6:-5]],i]),quiz:o.slice(0,3).indexOf(ok)})};
  if(B){const y=s=>+((s.match(/(\d+) yds/)||[])[1]||0),T=B.u.filter(x=>/catch/.test(x[2])).sort((a,b)=>y(b[2])-y(a[2])),qb=B.u.find(x=>x[0]==='QB'),l=n=>n.split(' ').slice(1).join(' ');if(T.length>=3&&y(T[0][2])>y(T[1][2]))add('Who led your team in receiving yards today?',l(T[0][1]),T.slice(0,3).map(x=>l(x[1])),'players');if(qb&&y(qb[2])>60)add(`How many yards did ${l(qb[1])} throw for?`,y(qb[2]),num(y(qb[2]),23),'game');const s=B.to[4];if(s>=1)add('How many times did your defense get to their quarterback?',s,num(s,1),'defn')}
  if(nx){const o=season.teams[nx.h===season.user?nx.a:nx.h].city,X=shuffle(season.teams.filter(t=>t.city!==o&&t!==U()).map(t=>t.city)).slice(0,2);add('Who do you play next?',o,[o,...X],'cal')}
  const q=Q.length&&pick(Q);return q&&{mic:1,k:'quiz',t:'Press conference',q:q.say,say:q.say,a:q.a,quiz:q.quiz,r:[]}}
function events(){const c=C(),E=[],S=c.stars,add=(w,e)=>E.push([e,w]),nx=nextMatch();if(!nx)return season.phase==='playoffs'&&userAlive()?[meetE(1)]:[];
  const oi=nx.h===season.user?nx.a:nx.h,opp=season.teams[oi],up=S.filter(p=>!p.inj),wk=season.week,F=[],R=c.rep,cw=CROWD.yr(),who=p=>({id:p.id,t:`${last(p)}, ${PW[p.pos]}`});
  const qb=U().roster.QB,bs=S.slice().sort((a,b)=>b.ovr-a.ovr)[0],rv=rival(),rvx=(k,L)=>{const t=CROWD.take('rc_'+k,L,{x:bs?last(bs):'',qb:last(qb)});return t&&{rv:1,sms:1,k:'rc',t:`Coach ${last(rv)}, ${season.teams[rv.t].city}`,say:t,q:t,a:RCOA.slice(0,3),r:[pick(RCOR.quiet),pick(RCOR.talk),pick(RCOR.talk)]}};
  // ---- stories that cannot wait ----
  {const ex=Object.values(opp.roster).find(p=>p.ex);if(ex&&!ex.met)F.push({...say('exq',{}),p:snap(ex),t:`${last(ex)}, now with ${opp.city}`,q:`${last(ex)} is back, against you`,a:[['Good luck out there',[['fans',7]],'mega'],['We have a plan for you',[['plan']],'plan']]}),ex.met=1}
  if(!F.length&&R&&R.oppA===season.teams[rv.t].abbr&&!R.tie&&Math.random()<.8){const e=rvx(R.win&&rv.w>=3&&Math.random()<.5?'good':R.win?'win':'loss',R.win&&rv.w>=3?RCO.good.concat(RCO.win):R.win?RCO.win:RCO.loss);if(e)F.push(e)}
  if(!F.length&&oi===rv.t&&Math.random()<.85){const e=rvx('pre',RCO.pre);if(e)F.push(e)}
  if(!F.length&&!rv.hi&&wk>=1&&c.n>0){rv.hi=1;const e=rvx('hi',RCO.hi);if(e)F.push(e)}
  if(!F.length&&R&&R.find){const q=c.depth[R.find],tl=q&&(cw.told[q.name]||(cw.told[q.name]={}));if(q&&(tl.a==null||wk-tl.a>=6)&&(tl.a=wk,1))F.push({...say('find',{}),p:snap(q),t:`${last(q)}, ${PW[q.pos]}`,q:`${last(q)} wants a real spot`,find:q.name,a:[['You\'re one of my guys',[['find',R.find,q.name]],'heart'],['Not yet',[],'clock']]})}
  if(!F.length&&cw.bat&&!cw.bat.ask&&cw.bat.xi!=null&&wk>cw.bat.w-1){const x=byId(cw.bat.xi),u=byId(cw.bat.ui);if(x&&u&&!x.inj&&!u.inj&&S.includes(x)&&S.includes(u)){cw.bat.ask=1;F.push({...who(x),...say('start',{u:last(u)}),q:`${last(x)} wants to start over ${last(u)}`,a:[['You start Sunday',[['first',x.id,u.id],['mor',x.id,18],['mor',u.id,-16]],'up'],[`${last(u)} is still ahead`,[['mor',x.id,-9],['mor',u.id,8]],'x']]})}}
  for(const p of S)if(p.inj===1&&stars(p.ovr)>=3&&Math.random()<.5)F.push({...who(p),...say('play',{}),q:`${last(p)} wants to play hurt`,a:[['You\'re in',[['play',p.id],['mor',p.id,14],['log',p.id,'Played hurt for you']],'hurt'],['Sit this one out',[['mor',p.id,-5]],'rest']]});
  if(F.length)return[F[0]];
  // ---- a man with a problem, at most once a month each ----
  for(const p of up){if(p.prom||p.ask&&p.ask.y===season.year&&wk-p.ask.w<4||p.mor>=60)continue;const n=last(p),y=why(p),w=(p.mor<38?2.2:1)*(stars(p.ovr)>=3?1.4:.7),tc=p.tch!=null&&R&&(R.men.find(m=>m.id===p.id)||{}).tc,V={age:p.age,h:String(p.home||'').split(',')[0],tc:tc===0?'zero times':tc===1?'once':tc===2?'twice':tc<7?tc+' times':''},e=(k,x)=>add(w,()=>Object.assign({...who(p),mine:1},say(k,V),x));
    if(y==='money')e('money',{q:`${n} wants a raise`,a:[[`$${pay(p)}M a year`,[['raise',p.id],['mor',p.id,24]],'sign'],['Not now',[['mor',p.id,-9]],'x']]});
    else if(y==='deal')e('deal',{q:`${n} wants a longer deal`,a:[['One more year',[['deal',p.id],['mor',p.id,12]],'sign'],['Not now',[['mor',p.id,-9]],'x']]});
    else if(y==='ball')e('ball',{q:`${n} wants the ball`,a:[[`I'll get you ${tgt(p)} touches`,[['prom',p.id,{k:'ball',n:tgt(p)}],['mor',p.id,8]],'promise'],['Do your job',[['mor',p.id,-9]],'x']]});
    else if(y==='win')e('win',{q:`${n} is sick of losing`,a:[['We win this week',[['prom',p.id,{k:'win'}],['mor',p.id,8]],'promise'],['Be patient',[['mor',p.id,-7]],'clock']]});
    else if(y==='gym'&&(c.built||{}).training!==wkId())e('gym',{q:`${n} wants a better gym`,a:[['Build it',[['gym'],['mor',p.id,14]],'training'],['Not now',[['mor',p.id,-6]],'x']]});
    else if(y!=='money'&&stars(p.ovr)>=2)e('region',{q:`${n} misses home`,a:[['Go home this week',[['home',p.id],['mor',p.id,30]],'house'],['I need you here',[['mor',p.id,-7]],'x']]})}
  // ---- trouble. Men in a bad mood find more of it ----
  for(const p of up){const w=p.mor<TOX?1.3:p.mor<38?.8:p.mor<55?.22:.08,n=last(p),d=(k,q,a)=>add(w/2,()=>({...who(p),...say(k,{}),q:`${n} ${q}`,a})),
    bad=[['That\'s a fine',[['mor',p.id,-14]],'coin'],['Let it go',[['team',-4]],'door']];
    d('party','was out all night',bad);d('late','missed a meeting',bad);d('phone','played games in a meeting',[['What\'s your high score?',[['mor',p.id,13]],'game'],['Hand it over',[['mor',p.id,-10]],'x']]);
    d('socks','got fined by the league',[['I\'ll cover it',[['cr',-1],['mor',p.id,12]],'heart'],['That\'s on you',[['mor',p.id,-9]],'x']]);d('cards','won the rookies\' money',[['I\'ll pay them back',[['cr',-1],['mor',p.id,8],['team',2]],'heart'],['Give it back',[['mor',p.id,-11]],'x']]);
    if(p.mor<TOX)add(3,()=>({...who(p),...say('out',{}),q:`${n} told a reporter he wants out`,a:[['I\'ve got your back',[['cr',-1],['mor',p.id,18]],'heart'],['Say it to my face',[['mor',p.id,-8],['team',2]],'angry']]}))}
  add(.7,()=>{const p=pick(up.length?up:S);return p&&{...who(p),...say('school',{}),q:'A school in town needs help',a:[['We\'re all going',[['fans',6]],'three'],[`You go for us`,[['fans',3],['mor',p.id,7]],'thumb']]}});
  const kid=up.find(p=>p.age<=23&&p.hg&&!p.men),vet=up.find(p=>p.age>=28&&p.mor>30);if(kid&&vet)add(1.2,()=>({...who(kid),...say('kid',{v:last(vet)}),q:`Rookie ${last(kid)} is struggling`,a:[[`${last(vet)} will help you`,[['xp',kid.id,90],['mor',kid.id,8],['mentor',kid.id],['log',kid.id,vet.name+' took him under his wing']],'mentor'],['Figure it out',[['mor',kid.id,-8]],'x']]}));
  const cy=S.find(p=>p.yrs===1&&stars(p.ovr)>=3.5&&!p.keep);if(cy&&wk>8)add(1.5,()=>({...who(cy),...say('stay',{}),q:`${last(cy)} wants to stay`,a:[['I\'m keeping you',[['mor',cy.id,14],['keep',cy.id]],'promise'],['Let\'s wait and see',[['mor',cy.id,-9]],'clock']]}));
  // ---- other teams call. Sometimes too much, sometimes an insult ----
  if(season.phase==='regular'&&wk<8){const s=up.filter(p=>!noTrade(p)&&stars(p.ovr)>=1.5),p=s.length&&pick(s),t=pick(season.teams.filter(x=>x!==U()));if(p){const r=clamp(value(p)+wpick([[-1,3],[0,4],[1,2]]),1,3);add(1.3,()=>({id:p.id,...say('sell',{x:last(p),t:t.city,r}),sms:1,t:`${t.city} is calling`,q:`${t.city} wants ${last(p)}`,a:[['Deal',[['sell',p.id,r,t.abbr]],'trade'],['He\'s not for sale',[['mor',p.id,8]],'heart']]}))}}
  if(S.length<maxS())add(1,()=>{const p=gen(pick(['QB','RB','WR','WR','TE','OL','DL','LB','CB','S','K']),ri(60,72),{age:ri(24,31),yrs:ri(1,2)});p.sal=pay(p);c.visit=p;return{...say('visit',{}),p:Object.assign(snap(p),{ovr:p.ovr}),t:`${last(p)}, ${PW[p.pos]}, free agent`,q:`${last(p)} is in town`,a:[['Sign',[['cr',-SIGN[stars(p.ovr)]],['sign']],'sign'],['Not today',[],'x']]}});
  // ---- the press, about the game you just played ----
  if(R&&!R.tie&&season.phase==='regular'){const v0={rec:recStr(season.user),o:R.opp,s:`${Math.max(R.us,R.them)} to ${Math.min(R.us,R.them)}`,oc:last(c.oc),dc:last(c.dc)},pr=(w,k,x,u,V)=>add(w,()=>{const v={...v0,x:x?last(x):'',u:u?last(u):'',...V},t=CROWD.take('pr_'+k,PRQ[k],v);return t&&{mic:1,k:'press',t:'Press conference',id:x&&S.includes(x)?x.id:null,say:t,q:t,a:PRA[k].map(o=>[o[0].replace(/\{(\w+)\}/g,(m,z)=>v[z]),o[1].filter(z=>typeof z[1]!=='string'||z[0]==='cm'||(z[1]==='x'?x:u)).map(z=>z[0]==='cm'?['cm',z[1]==='side'?(x?side(x.pos):R.them>=27?'dc':'oc'):z[1],z[2]]:typeof z[1]==='string'?[z[0],(z[1]==='x'?x:u).id,z[2]]:z),o[2]]),r:[]}}),m=R.men[0],p=m&&byId(m.id),q=S.find(z=>z.name===R.qb),b=cw.bat,hx=S.find(z=>!z.role&&(cw.lv[z.name]||0)>=1&&R.men.some(y=>y.id===z.id&&y.big));
    if(hx)pr(2,'find',hx);if(b&&b.xi!=null&&byId(b.xi)&&byId(b.ui))pr(2,'battle',byId(b.xi),byId(b.ui));if((R.sn||0)>=2)pr(1.8,R.win?'win':'loss',null,null,{sn:['','','Two','Three','Four','Five','Six'][R.sn]||R.sn});else pr(1.6,R.win?'won':'lost');if(p&&m.big&&stars(p.ovr)>=3&&p.pos!=='OL')pr(1.5,'star',p,null,{g:m.line.toLowerCase().replace(/, (?=[^,]*$)/,' and '),pos:PW[p.pos]});if(q&&R.pk>=2)pr(2.2,'pick',q,null,{qb:last(q),k:['','','two','three','four','five'][R.pk]||R.pk});
    const bd=R.men.slice().reverse().map(y=>byId(y.id)).find(z=>z&&['WR','TE','RB'].includes(z.pos)&&stars(z.ovr)>=2.5&&(R.men.find(y=>y.id===z.id).f<2.5));if(bd&&!R.win)pr(1.3,'bad',bd,null,{g:(R.men.find(y=>y.id===bd.id).line||'no catches').toLowerCase()});
    add(1,()=>quizE(R))}
  let e=null;if(Math.random()<.62)for(let i=0;!e&&i<4&&E.length;i++)e=wpick(E)();if(!e)e=meetE(0);if(e.mine){const p=byId(e.id);p.ask={y:season.year,w:wk}}return[e]}
const snap=p=>({name:p.name,pos:p.pos,fc:p.fc,age:p.age,num:p.num});
// ---------- meetings: one a week for each man, paid in credits ----------
const MEET=[['morale','Cheer him up','heart'],['con','Treatment','medical'],['level','Extra work','training'],['deal','Add a year','sign'],['stay','One more season','old']];
const meetCost=(p,k)=>k==='morale'?[4,4,3,2,2,1,1][moodN(p)]:k==='con'?clamp(Math.ceil((100-p.con)/8),1,7):k==='level'?Math.min(45,3+p.lv*4):k==='deal'?dealCost(p):10;
function canMeet(p,k){const c=C();if(p.mtW===wkId())return'One meeting a week';if(k==='morale'&&p.mor>=90)return'He is happy';if(k==='con'&&p.con>=95)return'He is fresh';if(k==='level'&&left(p)<=0)return'He is as good as he will get';if(k==='deal')return canDeal(p);if(k==='stay'&&p.stay===season.year)return'He already said yes';return c.cr<meetCost(p,k)?'Not enough credits':''}
const meets=p=>MEET.filter(m=>m[0]!=='stay'||p.age>=oldAt(p)+1);
function meetP(p,k){if(canMeet(p,k))return;const c=C();if(k==='deal')newDeal(p);else{c.cr-=meetCost(p,k);if(k==='morale')p.mor=Math.min(100,MOOD[moodN(p)][0]+6);if(k==='con')p.con=100;if(k==='level')gain(p,need(p)-p.xp);if(k==='stay')p.stay=season.year}p.mtW=wkId();save()}
const dealCost=p=>Math.max(2,Math.round(p.sal*.9)),canDeal=p=>!p?'':p.mor<BAD?'He will not talk':p.yrs>=5?'He is signed for years':C().cr<dealCost(p)?'Not enough credits':'';
function newDeal(p){if(canDeal(p))return;const c=C();c.cr-=dealCost(p);p.yrs++;p.got=season.year;log(p,'Signed on for another year');CROWD.move('deal',p);save()}
/** the whole team at once */
function teamDo(k){const c=C();if(k==='rest'){const all=c.stars.every(p=>p.rest||p.inj);for(const p of c.stars)p.rest=all?0:p.inj?p.rest:1;fit();return save()}if(c.cr<BOOST||(c.built||{})['t_'+k]===wkId())return;c.cr-=BOOST;(c.built||(c.built={}))['t_'+k]=wkId();for(const p of c.stars)if(k==='fun')mor(p,18);else con(p,35);save()}
function size(n){const c=C();if(n===maxS())return'';if(n===10&&c.stars.length>10)return'Cut down to 10 first';if(n===10&&capUsed()>150+(c.capx||0))return'Over the cap';c.max=n;save();return''}
// ---------- moving players ----------
const value=p=>{const s=stars(p.ovr);return s>=4?1:s>=2?2:3};
const closed=()=>season.phase==='playoffs'||season.phase==='regular'&&season.week>=8;
const noTrade=p=>p.mor<TOX?'Nobody wants a toxic player':p.inj?'He is hurt':closed()?'The trade deadline has passed':'';
function toTeam(p,t){const ks=SLOT[p.pos],k=ks.slice().sort((a,b)=>t.roster[a].ovr-t.roster[b].ovr)[0];p.star=1;p.ex=(p.hg||p.nick||p.yrsHere>=2)&&stars(p.ovr)>=2.5?1:0;p.rel=0;p.rest=0;p.inj=0;p.up=0;p.prom=null;p.keep=0;p.yrs=Math.max(1,p.yrs);t.roster[k]=p;calcRatings(t)}
function leave(p){const c=C();c.stars=c.stars.filter(q=>q!==p);c.gone=(c.gone||[]).concat({name:p.name,pos:p.pos,fc:p.fc,age:p.age,num:p.num,hg:p.hg,nick:p.nick,y:season.year}).slice(-30)}
const hurtTeam=n=>C().stars.forEach(q=>mor(q,-n)),other=()=>pick(season.teams.filter(x=>x!==U()));
function tradeAway(p,r,ab){const c=C(),t=season.teams.find(x=>x.abbr===ab)||other();log(p,`Traded to ${t.city} for a round ${r} pick`);leave(p);if(p.got===season.year&&!c.stage){hurtTeam(9);c.fans=clamp(c.fans-4,0,100)}if(p.hg&&(p.yrsHere||0)>=2)c.fans=clamp(c.fans-4,0,100);toTeam(p,t);c.picks[r-1]++;fit();rx('trade',p,{r,t:t.city});save();return t}
function cut(p){const c=C();log(p,'Released');leave(p);if(p.mor<TOX)c.stars.forEach(q=>mor(q,8));else hurtTeam(6);if(p.hg&&(p.yrsHere||0)>=2)c.fans=clamp(c.fans-4,0,100);if(stars(p.ovr)>=2)toTeam(p,other());fit();rx('cut',p);save()}
const cost=p=>SIGN[stars(p.ovr)];
const canSign=p=>{const c=C();return!p?'He signed somewhere else':p.rel&&p.mor<BAD?'He will not come back':c.stars.length>=maxS()?'Your roster is full':c.cr<cost(p)?'Not enough credits':room()<p.sal?'No cap room':''};
function signFA(p){const c=C();c.stars.push(p);p.mor=Math.max(p.mor,55);p.got=season.year;p.star=0;p.ex=0;p.s=p.s||{};p.num=freeNum(p);log(p,p.rel?'Came back':'Signed with '+U().city);p.rel=0;c.meet=[[p.id,'New in town']];c.fa=(c.fa||[]).filter(q=>q.id!==p.id);c.visit=null;fit();rx('sign',p);save()}
function freeNum(p){const c=C(),used=new Set([...c.stars.filter(q=>q!==p).map(q=>q.num),...(c.wall||[]).filter(w=>w.ret).map(w=>w.num)]);if(!used.has(p.num))return p.num;const[a,b]=NUMR[p.pos];for(let i=0;i<60;i++){const n=ri(a,b);if(!used.has(n))return n}for(let n=1;n<100;n++)if(!used.has(n))return n;return p.num}
/** men who were yours and are still out there find a team once the list turns over */
function settle(){const c=C();for(const p of(c.fa||[]).filter(p=>p.rel)){const t=other();log(p,'Signed with '+t.city);if((p.hg||p.nick)&&stars(p.ovr)>=3)c.fans=clamp(c.fans-3,0,100);toTeam(p,t);CROWD.move('walk',p,{t:t.city})}c.fa=(c.fa||[]).filter(p=>!p.rel&&!p.star)}
/** good names are gone fast: the list is best in summer and gets thin as the season goes on */
function refreshFA(off){const c=C(),n=off?12:8,k=off?0:Math.min(12,season.week*.9);if(!off)settle();const old=(c.fa||[]).filter(p=>p.rel);c.fa=old.concat(Array.from({length:n},(_,i)=>{const g=pick(['QB','RB','WR','WR','TE','OL','OL','DL','DL','LB','CB','CB','S','K']),o=off?(i<2?ri(87,96):i<6?ri(78,87):ri(66,79)):(i<1?ri(77,87):ri(64,78))-k,p=gen(g,Math.round(Math.max(56,o)),{age:ri(25,32),yrs:ri(1,3)});p.sal=pay(p);return p})).sort((a,b)=>b.ovr-a.ovr)}
function newFA(){const c=C();if(c.cr<REF)return;c.cr-=REF;refreshFA(c.stage==='fa'?1:0);save()}
/** men other teams would give up, for one pick each */
function market(){const c=C(),all=[];for(const t of season.teams)if(t!==U())for(const k in t.roster){const p=t.roster[k];if(p.star&&p.age<=33&&p.ovr>=62&&p.pos!=='P')all.push([t.abbr,k])}c.offers=shuffle(all).filter(o=>stars(offerP(o).ovr)<4||Math.random()<.45).slice(0,8).sort((a,b)=>offerP(b).ovr-offerP(a).ovr);save()}
function newMarket(){const c=C();if(c.cr<REF)return;c.cr-=REF;market()}
const offerT=o=>season.teams.find(t=>t.abbr===o[0]),offerP=o=>offerT(o).roster[o[1]];
const canBuy=p=>{const c=C();return closed()?'The trade deadline has passed':c.stars.length>=maxS()?'Your roster is full':!c.picks[value(p)-1]?`You have no round ${value(p)} pick`:room()<p.sal?'No cap room':''};
function buy(o){const c=C(),t=offerT(o),p=offerP(o);if(canBuy(p))return;c.picks[value(p)-1]--;t.roster[o[1]]=Object.assign(gen(p.pos,clamp(p.ovr-ri(4,12),62,88),{}),{star:1});calcRatings(t);const back=p.ex;p.ex=0;p.star=0;p.s=p.s||{};p.got=season.year;p.num=freeNum(p);c.stars.push(p);p.tch=null;p.rest=0;p.inj=0;p.con=Math.max(70,p.con||100);log(p,back?`Came home to ${U().city}`:`Traded from ${t.city}`);if(back)p.mor=95;c.meet=[[p.id,back?'He came home':'New in town']];c.offers=c.offers.filter(x=>x!==o);fit();rx('sign',p);save()}
const wkId=()=>season.year*100+season.week+(season.phase==='playoffs'?30+season.po.round:0)+(C().stage?50:0);
function rest(p){p.rest=p.rest?0:1;fit();save()}
// ---------- front office ----------
function build(k){const c=C(),l=c.fac[k];if(l>=FMAX||c.cr<facCost(l)||(c.built||{})[k]===wkId())return;c.cr-=facCost(l);c.fac[k]++;(c.built||(c.built={}))[k]=wkId();if(c.slip)delete c.slip[k];if(k==='stadium'){c.fans=clamp(c.fans+5,0,100);CROWD.move('stadium')}if(k==='training')c.stars.forEach(p=>mor(p,5));if(k==='medical')c.stars.forEach(p=>con(p,10));save()}
function raiseCap(){const c=C();if(c.cr<CAPCOST)return;c.cr-=CAPCOST;c.capx=(c.capx||0)+CAPUP;save()}
// ---------- season to season ----------
const madePO=()=>season.po&&season.po.seeds.some(s=>s.includes(season.user));
// 0 missed, 1 made it, 2 won one, 3 title game, 4 champions
function poDepth(){const u=season.user;if(season.champ===u)return 4;if(!madePO())return 0;const g=(season.poLog||[]).filter(x=>x.h===u||x.a===u);const wins=g.filter(x=>x.h===u?x.hs>x.as:x.as>x.hs).length;if(g.some(x=>x.r===3))return 3;return wins?2:1}
const oldAt=p=>p.pos==='QB'?35:p.pos==='K'?41:31;
/** speed and legs go first */
function fade(p){for(const k of AT[p.pos])if((k==='spd'||k==='sta'||p.pos==='K')&&p.a[k]>1&&Math.random()<.72)p.a[k]--;else if(p.age>=oldAt(p)+3&&p.a[k]>1&&Math.random()<.4)p.a[k]--;p.mx=Object.assign({},p.a);p.up=0;sync(p)}
function endSeason(){ // runs once, when the title game is over
  const c=C(),u=season.user,r=season.rec[u],d=poDepth(),V={y:season.year,rec:recStr(u),d,champ:season.champ,cr:0,lines:[],ret:[],exp:[],aged:[],cexp:[]};
  V.poll=Math.round(clamp(c.fans*.62+r.w/17*26+d*5,3,99));
  c.hist=(c.hist||[]).concat({y:season.year,t:U().abbr,rec:V.rec,d}).slice(-40);c.lastW=r.w;c.lastPO=d;
  const mv=c.stars.filter(p=>p.gp).map(p=>[p,did(p,Object.assign({},p.s,{_ty:3200}),0).f/({QB:20,RB:14,WR:12,TE:8,OL:9,DL:6,LB:8,CB:6,S:6,K:7}[p.pos])]).sort((a,b)=>b[1]-a[1])[0];if(mv&&c.n>0){V.mvp=mv[0].id;mv[0].mvps=(mv[0].mvps||0)+1;log(mv[0],'Team MVP')}
  if(c.n>=2&&(r.w>=11||d===4))V.jobs=jobs(2,1);
  if(c.n>=2&&(c.since||0)+2<=c.n&&c.fans<9&&r.w<7){V.fired=1;V.jobs=jobs(3,0)}
  for(const p of c.stars){p.yrsHere=(p.yrsHere||0)+1;p.age++;p.yrs--;p.con=100;p.inj=0;p.rest=0;p.prom=null;if(p.age>=oldAt(p)){const b=stars(p.ovr);fade(p);if(stars(p.ovr)<b)V.aged.push(p.id);if(p.stay!==season.year&&Math.random()<(p.age-oldAt(p)-1)*.2)V.ret.push(p.id)}}
  for(const s of['oc','dc']){const x=c[s];x.age++;x.yrs--;if(x.age>=64&&Math.random()<.35+(x.age-64)*.2){V.lines.push({i:'old',t:`Coach ${last(x)} retires`});c[s]=genCoach(1)}else if(x.yrs<=0)V.cexp.push(s)}
  if(Math.random()<.3&&c.n>0){c.capx=(c.capx||0)+5;V.lines.push({i:'cap',t:'League cap up $5M'})}
  V.exp=c.stars.filter(p=>p.yrs<=0&&!V.ret.includes(p.id)).map(p=>p.id);
  ageLeague();c.rev=V;c.stage='review';CROWD.year(V);c.inbox=[];c.offers=null;c.staff=null;tuneDepth();save()}
function ageLeague(){for(const t of season.teams){if(t===U())continue;for(const k in t.roster){const p=t.roster[k];p.age++;p.yrs--;if(p.yrs<=0){p.yrs=ri(1,4);p.sal=pay(p)}
    if(p.star){if(p.age>=oldAt(p))fade(p);else setOvr(p,clamp(p.age<=25?Math.min(p.pot,p.ovr+ri(0,6)):p.ovr+ri(-3,2),58,98));if(p.ovr<64&&p.age>=30||p.age>37&&Math.random()<.5||p.age>40)t.roster[k]=Object.assign(gen(p.pos,ri(70,84),{age:ri(22,26)}),{star:1})}
    else if(p.age>33)t.roster[k]=gen(p.pos,ri(60,72),{age:ri(22,26)});else setOvr(p,clamp(p.ovr+ri(-3,3),56,78))}calcRatings(t)}}
function jobs(n,good){return shuffle(season.teams.map((t,i)=>i).filter(i=>i!==season.user)).sort((a,b)=>good?0:season.rec[a].w-season.rec[b].w).slice(0,n)}
// a man hangs it up
function retire(p,num){const c=C();log(p,'Retired');c.wall=(c.wall||[]).concat({name:p.name,num:p.num,pos:p.pos,fc:p.fc,nick:p.nick,hg:p.hg,yrs:p.yrsHere,rings:p.rings||0,tot:p.tot||{},log:p.log.slice(-8),ret:num?1:0,y:season.year,t:U().abbr});if(num)c.fans=clamp(c.fans+8,0,100);c.stars=c.stars.filter(q=>q!==p);c.rev.ret=c.rev.ret.filter(i=>i!==p.id);fit();save()}
function ask(p){const h=p.mor>=90?.85:p.mor>=72?.93:p.mor<38?1.15:1;return{yrs:p.age>=31?1:p.age>=28?2:p.age>=25?3:4,sal:Math.max(1,Math.round(pay(p)*h*2)/2)}}
const canKeep=p=>p.mor<BAD?'He says no':capUsed()-p.sal+ask(p).sal>capMax()?'No cap room':'';
function resign(p){const c=C(),a=ask(p);if(canKeep(p))return;p.yrs=a.yrs;p.sal=a.sal;p.got=season.year;if(p.keep){mor(p,12);p.keep=0}log(p,`Re-signed for ${a.yrs} year${a.yrs>1?'s':''}`);c.rev.exp=c.rev.exp.filter(i=>i!==p.id);save()}
/** he goes on the free agent list. You can still get him back there, for credits */
function walk(p){const c=C();if(p.keep){hurtTeam(8);p.keep=0;log(p,'You promised to keep him, then let him go')}leave(p);p.yrs=ask(p).yrs;p.sal=pay(p);p.rel=1;c.fa=(c.fa||[]).filter(q=>q.rel).concat(p);c.rev.exp=c.rev.exp.filter(i=>i!==p.id);fit();save()}
/** a coordinator you did not keep. Somebody basic takes over for free */
function walkC(s){const c=C();c[s]=genCoach(1);c.rev.cexp=c.rev.cexp.filter(k=>k!==s);tuneDepth();save()}
// ---------- draft ----------
function openDraft(){const c=C(),order=season.teams.map((t,i)=>i).sort((a,b)=>season.rec[a].w-season.rec[b].w||season.rec[a].pf-season.rec[b].pf);
  c.cls=Array.from({length:104},(_,i)=>{const g=wpick([['QB',.9],['RB',1],['WR',2],['TE',.8],['OL',2.2],['DL',2],['LB',1.3],['CB',1.6],['S',1],['K',.25]]),cur=clamp(Math.round(79-i*.19+gauss(0,3)),54,86),steal=Math.random()<.09,pot=clamp(steal?ri(90,99):cur+Math.round(Math.abs(gauss(10,7))),cur+1,99);return gen(g,cur,{age:ri(21,23),lv:1,yrs:2,mor:70,pot})}).sort((a,b)=>b.ovr-a.ovr);
  c.dr={r:1,order,at:order.indexOf(season.user),sc:(c.n?6:10)+(has('scout','oc')?3:0)+(has('scout','dc')?3:0),log:[],mine:0};c.stage='draft';runTo(c.dr.at);save()}
function aiPick(ti){const c=C(),t=season.teams[ti];if(!c.cls.length)return;const top=c.cls.slice(0,16).map(p=>[p,p.ovr+p.pot*.25+gauss(0,4)]).sort((a,b)=>b[1]-a[1])[0][0];c.cls=c.cls.filter(p=>p!==top);const ks=SLOT[top.pos],k=ks.slice().sort((a,b)=>t.roster[a].ovr-t.roster[b].ovr)[0];if(top.pot>t.roster[k].ovr&&!t.roster[k].ex){top.star=1;top.rk=season.year+1;t.roster[k]=top;calcRatings(t)}c.dr.log.unshift(`${t.city} took ${top.name}, ${top.pos}`);c.dr.log.length=Math.min(c.dr.log.length,6)}
function runTo(n){const c=C();for(let i=c.dr.i||0;i<n;i++)if(c.dr.order[i]!==season.user)aiPick(c.dr.order[i]);c.dr.i=n}
function scout(p){const d=C().dr;if(p.sc||d.sc<=0)return;d.sc--;p.sc=1;save()}
const rookSal=(p,r)=>p.pos==='QB'&&r===1?8:[6,3,1][r-1];
const canDraft=p=>C().stars.length>=maxS()?'Your roster is full':room()<rookSal(p,C().dr.r)?'No cap room':'';
function draft(p){const c=C(),d=c.dr;if(canDraft(p)||c.picks[d.r-1]<1)return;c.picks[d.r-1]--;c.cls=c.cls.filter(q=>q!==p);p.hg=1;p.rk=season.year+1;p.sal=rookSal(p,d.r);p.yrs=2;p.got=season.year;p.num=freeNum(p);p.dr=d.r;p.s={};c.stars.push(p);p.mor=72;c.meet=[[p.id,'Your new rookie']];log(p,`You drafted him in round ${d.r}, from ${p.home}`);d.mine++;fit();rx('draft',p,{r:d.r});for(let i=0;i<3;i++)aiPick(d.order[(d.i+1+i)%32]);save()}
const sellPick=()=>4-C().dr.r;
/** whatever you did not use in this round turns into credits */
function sell(all){const c=C(),d=c.dr,n=all?c.picks[d.r-1]:Math.min(1,c.picks[d.r-1]);c.picks[d.r-1]-=n;c.cr+=n*sellPick();save()}
function nextRound(){const c=C(),d=c.dr;sell(1);runTo(32);if(d.r>=3){c.picks=[1,1,1];c.cls=null;c.dr=null;c.stage='fa';refreshFA(1);c.offers=null;save();return}d.r++;d.i=0;runTo(d.at);save()}
function newYear(){const c=C();settle();for(const t of season.teams)for(const k in t.roster)t.roster[k].s={};for(const p of c.stars)p.s={};c.stage=null;c.n++;c.rev=null;c.rep=null;c.goal=null;c.offers=null;c.staff=null;c.slip=null;c.stars.forEach(p=>{if(p.yrs<=0)p.yrs=1});for(const s of['oc','dc'])if(c[s].yrs<=0)c[s]=genCoach(1);
  const old=season;newSeason(old.user,old.teams,old.qlen,old.year+1);season.car=c;makeDepthKeep();refreshFA();c.done=null;c.stars.forEach(p=>{p.tch=null;p.ask=null});c.inbox=events();fit();save()}
function makeDepthKeep(){tuneDepth();for(const k in C().depth){const p=C().depth[k];p.s={};if(++p.age>32){const q=gen(p.pos,p.ovr,{age:ri(23,26)});q.role=1;C().depth[k]=q}}}
// ---------- starting out ----------
function take(i,first){ // move into a team: its best players become your stars
  const c=C();season.user=i;const t=U();let S=Object.values(t.roster).filter(p=>p.star&&p.pos!=='P').sort((a,b)=>b.ovr-a.ovr).slice(0,first?7:8);S.forEach(p=>{p.star=0;p.ex=0;p.rest=0;p.log=p.log||[];p.got=season.year-1;if(!p.log.length)log(p,'Here before you were')});
  c.stars=[];for(const p of S){p.num=freeNum(p);if(c.stars.some(x=>LOOK[x.fc]===LOOK[p.fc])){p.fc=newFace(p.pos);p.skin=p.fc%5}if(c.stars.some(x=>last(x)===last(p)))p.name=name();c.stars.push(p)}while(capUsed()>capMax()-8&&c.stars.length>4)c.stars.splice(0,1);c.oc=genCoach(1);c.dc=genCoach(1);makeDepth();fit()}
function start(coach,i,qlen,max){usedN=new Set();NID=0;season=null;const teams=TEAMS.map((b,j)=>aiTeam(b,j===i?66:clamp(Math.round(gauss(79,4.5)),70,89)));
  newSeason(i,teams,qlen,2026);season.car={v:3,sd:ri(1,9e6),coach,nid:NID,cr:10,fans:24,capx:0,max:max||10,fac:{stadium:1,training:1,medical:1},prac:'normal',dyn:2,n:0,picks:[1,1,1],stars:[],inbox:[],wall:[],goal:null,stage:null,titles:0,tw:0,tl:0};
  const c=C(),me=teams[i];
  // the team you inherit: an old quarterback, a fan favorite, a raw kid and not much else
  const set=(k,g,o,x)=>{const p=gen(g,o,x);p.star=1;me.roster[k]=p;return p};for(const k in me.roster){me.roster[k].star=0;if(me.roster[k].ovr>72)setOvr(me.roster[k],ri(62,70))}
  set('QB','QB',ri(71,75),{age:33,yrs:1,pot:75});set('WR1','WR',ri(82,85),{age:28,yrs:2,pot:88,mor:75});set('RB','RB',ri(68,72),{age:25,yrs:2});set('LT','OL',ri(72,76),{age:29,yrs:1});set('DE1','DL',ri(77,80),{age:27,yrs:2});set('LB2','LB',ri(68,72),{age:30,yrs:1,mor:15});set('CB1','CB',ri(67,71),{age:22,yrs:2,pot:ri(90,95),mor:66});
  quiet=1;take(i,1);const who=g=>c.stars.find(p=>p.pos===g);c.meet=[[who('QB'),'The old quarterback'],[who('WR'),'The star'],[who('CB'),'The kid']].filter(x=>x[0]).map(x=>[x[0].id,x[1]]).concat([[0,'']]);while(season.week<16)finishWeek(null);
  let w=0;const rc=season.rec;for(const wk of season.results)for(const g of wk)if((g.h===i&&g.hs>g.as)||(g.a===i&&g.as>g.hs))if(++w>3){for(const x of[g.h,g.a]){const me2=x===g.h;rc[x].pf+=me2?g.as-g.hs:g.hs-g.as;rc[x].pa+=me2?g.hs-g.as:g.as-g.hs;if(x===i){rc[x].w--;rc[x].l++}else{rc[x].w++;rc[x].l--}}[g.hs,g.as]=[g.as,g.hs]}
  c.lastW=c.w0=rc[i].w;c.first=me.abbr;quiet=0;refreshFA();c.inbox=[meetE(0)];setDiff('grow');fit();save()}
let quiet=0;
function job(i){const c=C();c.since=c.n+1;c.gone=[];for(const p of c.stars){p.star=1;p.ex=1;log(p,'You left for '+season.teams[i].city)}const t=U();fit();for(const k in t.roster)if(!t.roster[k].star)t.roster[k].star=0;
  c.fans=38;c.fac={stadium:ri(2,4),training:ri(2,4),medical:ri(2,4)};c.picks=[1,1,1];c.slip=null;c.fa=[];c.staff=null;take(i);Object.assign(c.rev,{jobs:null,fired:0,ret:[],moved:1,lines:[],aged:[],mvp:null,exp:[],cexp:[]});for(const p of c.stars)if(p.yrs<=0)p.yrs=1;c.lastW=season.rec[i].w;c.lastPO=0;save()}
// ---------- saves from before the rework ----------
function old2(p){if(!p||p.a||!W[p.pos])return;const o=p.ovr,q=p.pot||o,r=p.r||{},f=k=>clamp(Math.round(((r[k]??o)-45)/5.4),1,10),h=hashS(p.name);p.a={};for(const k of AT[p.pos])p.a[k]=k==='spd'?clamp(Math.round(((r.spd??p.spd??GRPSPD0[p.pos])-GRPSPD0[p.pos]+15)/2.6),1,10):k==='sta'?clamp(Math.round((o-45)/5.4)+h%5-2,1,10):k==='blk'?f('pbk'):k==='tak'?f(r.tak!=null?'tak':'cov'):f(k);setOvr(p,o);setPot(p,q);delete p.w;delete p.bs;delete p.cap;delete p.cold}
function upgrade(c){const all=new Set([...c.stars,...Object.values(c.depth||{}),...(c.fa||[]),...(c.cls||[])]);if(c.visit)all.add(c.visit);for(const t of season.teams)for(const k in t.roster)all.add(t.roster[k]);all.forEach(old2);
  for(const k in c.fac)c.fac[k]=clamp(c.fac[k]*2,1,FMAX);for(const s of['oc','dc'])c[s]=Object.assign(genCoach(c[s].st||1),{name:c[s].name,yrs:3});Object.assign(c,{v:2,max:10,capx:Math.max(0,(c.cap||150)-150),goal:null,inbox:[],done:null,offers:null,staff:null,built:{},tw:0,tl:0});delete c.cap;
  for(const h of(c.hist||[])){const x=String(h.rec).split('-');c.tw+=+x[0]||0;c.tl+=+x[1]||0}if(!c.stage){const r=season.rec[season.user];c.tw+=r.w;c.tl+=r.l}
  if(c.rep){c.rep.brk=null;c.rep.bk=null}if(c.rx&&!c.rx.p)c.rx=null;if(c.rev){c.rev.cexp=c.rev.cexp||[];delete c.rev.goal}c.picks=c.picks||[1,1,1]}
/** careers from the first night of the rework: young players were made with no room to grow. Give it back */
function regrow(c){const kids=new Set([...c.stars,...Object.values(c.depth||{}),...(c.fa||[])]);if(c.visit)kids.add(c.visit);for(const t of season.teams)for(const k in t.roster)kids.add(t.roster[k]);
  for(const p of kids)if(p&&p.a&&p.age<=26&&p.pot<=p.ovr)setPot(p,clamp(p.ovr+(p.age<=23?ri(6,18):ri(2,10)),50,99));for(const p of c.cls||[])if(p.a&&p.pot<=p.ovr)setPot(p,clamp(Math.random()<.09?Math.max(p.ovr+4,ri(90,99)):p.ovr+Math.round(Math.abs(gauss(10,7))),p.ovr+1,99));c.v=3}
function loaded(){if(!season||!season.car)return;const c=C();if((c.v||1)<2){try{const o=localStorage.getItem(SAVE);if(o&&!localStorage.getItem(SAVE+'_before_v2'))localStorage.setItem(SAVE+'_before_v2',o)}catch(e){}upgrade(c)}if(c.v<3)regrow(c);fit();save()} // the saved roster is a copy, so point it back at the real stars
const isStar=p=>!!p&&(C().stars.some(q=>q.id===p.id)||!!p.star);
/** how a promise is going, during the game */
function promise(p){const c=C(),q=c.stars.find(x=>x.id===p.id),P=q&&q.prom;if(!P||P.k!=='ball')return'';const d=diff(q,c.snap&&c.snap[q.id]);return Math.min(P.n,(d.rec||0)+(d.ra||0))+'/'+P.n}
DIFFS.grow={n:'Dynamic mode',boost:-2,intM:.85,covM:1.1,rush:1.2,sim:-1};
return{C,U,TEAMS,PN,SK,AT,PW,FAC,FMAX,facCost,PRAC,TRAIT,REF,BOOST,CAPUP,capCost,maxS,size,teamDo,rival,found,why,tgt,choose,canDeal,newDeal,dealCost,MEET,meets,meetCost,canMeet,meetP,extCost,canExt,extend,hireCost,newStaff,refStaff,hire,walkC,cNeed,newFA,newMarket,isStar,promise,stars,pay,last,mood,moodN,need,left,grows,capUsed,capMax,room,byId,levelUp,gain,start,after,begin,gameT,run,can,events,meetE,quizE,noTrade,closed,value,tradeAway,cut,cost,canSign,signFA,refreshFA,market,offerT,offerP,canBuy,buy,rest,build,raiseCap,wkId,endSeason,retire,ask,canKeep,resign,walk,openDraft,scout,rookSal,canDraft,draft,sell,sellPick,nextRound,newYear,job,loaded,side,fit,poDepth,gen,aiTeam,setOvr,name,newFace,SLOT,NUMR,TOWN,LIFT,get quiet(){return quiet}}})();
