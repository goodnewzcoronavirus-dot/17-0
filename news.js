// The newsroom: what people are posting, award odds, playoff odds and the standings.
// Everything comes from what really happened in the league; nothing is stored except what was already posted this week.
const NEWS=(()=>{
const S=()=>season,ln=p=>p.name.split(' ').slice(1).join(' ')||p.name,T=i=>season.teams[i],W=i=>season.rec[i];
const key=()=>`${season.year}|${season.week}|${season.phase}|${season.po?season.po.round:''}|${season.user}|${(season.poLog||[]).length}`;
const memo={};const once=(n,f)=>{const k=key()+(season.car&&season.car.stage||'');if(!memo[n]||memo[n].k!==k||memo[n].s!==season)memo[n]={k,s:season,v:f()};return memo[n].v};
const softmax=(L,t)=>{const m=Math.max(...L.map(x=>x.v)),e=L.map(x=>Math.exp((x.v-m)/t)),z=e.reduce((a,b)=>a+b,0);L.forEach((x,i)=>x.pr=e[i]/z);return L.sort((a,b)=>b.pr-a.pr)};
// ---------- awards ----------
const isRk=p=>p.rk===season.year;
/** passer rating, the real formula. It does not care how long your games are, so yours can sit next to anybody's */
const rating=s=>{const a=(s&&s.pa)||0;if(!a)return 0;const c=x=>clamp(x,0,2.375);return Math.round((c(((s.pc||0)/a-.3)*5)+c(((s.py||0)/a-3)*.25)+c((s.ptd||0)/a*20)+c(2.375-(s.pint||0)/a*25))/6*1000)/10};
/** how good a quarterback has been per game, 1 is a great year. Everybody is read at the same number of throws, and a handful of hot games is pulled back toward normal */
function worthQB(p,t){const g=Math.max(1,W(t).w+W(t).l+W(t).t),me=season.pro&&p===season.pro.me,s=k=>gs(p,k),a=s('pa'),n=110,td=Math.min(.074,(s('ptd')+.046*n)/(a+n)),pk=Math.max(.011,(s('pint')+.024*n)/(a+n)),y=Math.min(8.7,(s('py')+7.1*n)/(a+n)),k=me||t===season.user?clamp(33*g/Math.max(8,a),1,1.5):1,sh=me?Math.min(1,(season.pro.me.sgs||0)/g):Math.min(1,a/(g*20));
  return((y*33/25+td*33*4-pk*33*2.4)+Math.min(5,(s('ry')/10+s('rtd')*6)*k/g))/20*sh}
function worth(p,t){const g=Math.max(1,W(t).w+W(t).l+W(t).t),s=k=>gs(p,k);if(p.pos==='QB')return worthQB(p,t);if(p.pos==='RB')return((s('ry')+s('cy'))/10+(s('rtd')+s('ctd'))*6)/g/24;if(p.pos==='WR'||p.pos==='TE')return(s('cy')/10+s('ctd')*6)/g/18;return(s('sck')*4+s('dint')*6+s('tkl')*.45)/g/12}
/** winning decides the MVP. Great numbers on a .500 team get you a nice mention and nothing else */
function awards(w){return once('aw'+w,()=>{const g=season.phase==='regular'?season.week:17,k=clamp(g/9,0,1),mvp=w==='mvp',L=[],add=(p,t,f)=>{const q=p.pos==='QB'?1:p.pos==='RB'||p.pos==='WR'?(mvp?.57:.9):mvp?.38:.78,r=W(t),wp=r.w+r.l?(r.w+(r.t||0)/2)/(r.w+r.l+(r.t||0)):.5,me=season.pro&&p===season.pro.me;let v=((p.ovr-70)/28*q+(me&&!PRO.isStart()?-.5:0))*(1-k)+worth(p,t)*q*k;
    if(mvp)v+=((wp-.5)*1.25+Math.min(0,wp-.62)*1.1)*k+(T(t).off-78)*.006*(1-k)-(isRk(p)?.07:0);else v+=(wp-.5)*.22*k;if(!g&&!mvp)v+=p.pos==='QB'?.1:0;L.push({p,t,v:f?v*.94:v})},
    all=(p,t)=>{if(p&&!['OL','K','P'].includes(p.pos)&&(mvp||isRk(p)))add(p,t)};
  season.teams.forEach((t,i)=>{for(const s in t.roster)all(t.roster[s],i)});if(season.pro){const me=season.pro.me;if(!L.some(x=>x.p===me))all(me,season.user)}
  if(!mvp&&L.length<6)season.teams.forEach((t,i)=>{for(const s in t.roster){const p=t.roster[s];if(p.age<=22&&!isRk(p)&&!['OL','K','P'].includes(p.pos)&&!L.some(x=>x.p===p))add(p,i,1)}});
  return softmax(L.sort((a,b)=>b.v-a.v).slice(0,24),.15-.075*k)})}
// ---------- the race ----------
const pw=(a,b,home)=>1/(1+Math.exp(-((T(a).off+T(a).def-T(b).off-T(b).def)*.062+(home?.18:0)+(luck(a)-luck(b))*1.1)));
const luck=i=>{const r=W(i),n=r.w+r.l+r.t;return n?((r.w+r.t*.5)/n-.5)*Math.min(1,n/10):0};
/** play the rest of the year out a few hundred times */
function race(){return once('race',()=>{const N=260,n=season.teams.length,po=new Array(n).fill(0),ti=new Array(n).fill(0);
  if(season.champ!=null){po.forEach((_,i)=>po[i]=season.po.seeds.some(s=>s.includes(i))?N:0);ti[season.champ]=N;return{po:po.map(x=>x/N),ti:ti.map(x=>x/N)}}
  const rest=season.phase==='regular'?season.schedule.slice(season.week).flat().map(([h,a])=>[h,a,pw(h,a,1)]):[],base=season.rec.map(r=>r.w+r.t*.5),pd=season.rec.map(r=>(r.pf-r.pa)/900);
  for(let q=0;q<N;q++){let seeds;if(season.phase==='regular'){const w=base.map((x,i)=>x+pd[i]*.4+Math.random()*.02);for(const[h,a,p]of rest)w[Math.random()<p?h:a]++;const by=(a,b)=>w[b]-w[a];seeds=[0,1].map(c=>{const ids=season.teams.map((t,i)=>i).filter(i=>T(i).conf===c),win=[0,1,2,3].map(d=>ids.filter(i=>T(i).div===d).sort(by)[0]).sort(by);return[...win,...ids.filter(i=>!win.includes(i)).sort(by).slice(0,3)]});seeds.flat().forEach(i=>po[i]++)}
    else{seeds=season.po.seeds.map((s,c)=>s.filter((_,i)=>season.po.alive[c].includes(i+1)));season.po.seeds.flat().forEach(i=>po[i]++)}
    const fin=seeds.map(s=>{let L=s.slice();while(L.length>1){const nx=[];if(L.length%2)nx.push(L.shift());while(L.length){const a=L.shift(),b=L.pop();nx.push(Math.random()<pw(a,b,1)?a:b)}L=nx.sort((a,b)=>s.indexOf(a)-s.indexOf(b))}return L[0]});ti[Math.random()<pw(fin[0],fin[1])?fin[0]:fin[1]]++}
  return{po:po.map(x=>x/N),ti:ti.map(x=>x/N)}})}
const pc=x=>x>.995?'99%':x<.005?'<1%':Math.round(x*100)+'%';
// ---------- screens: drawn inside the franchise page ----------
let tab='feed';
const XI={rain:'M256 40c60 96 112 160 112 232a112 112 0 0 1-224 0c0-72 52-136 112-232zM96 60c20 34 38 54 38 80a38 38 0 0 1-76 0c0-26 18-46 38-80zm320 0c20 34 38 54 38 80a38 38 0 0 1-76 0c0-26 18-46 38-80zM110 390h60l-30 80zm116 30h60l-30 70zm116-30h60l-30 80z',boat:'M232 60h48v60h70v90h60v70l62 22-58 118c-26 0-34-18-60-18s-34 18-60 18-34-18-60-18-34 18-60 18-34-18-60-18L40 302l62-22v-70h60v-90h70zM160 236v28l96-34 96 34v-28zM40 440c26 0 34 18 60 18s34-18 60-18 34 18 60 18 34-18 60-18 34 18 60 18 34-18 60-18 34 18 60 18v34c-26 0-34-18-60-18s-34 18-60 18-34-18-60-18-34 18-60 18-34-18-60-18-34 18-60 18-34-18-60-18z',fish:'M40 256c70-96 160-130 240-118 50 8 86 44 116 82l84-66c-14 40-20 70-20 102s6 62 20 102l-84-66c-30 38-66 74-116 82-80 12-170-22-240-118zm104-40a26 26 0 1 0 .1 52 26 26 0 0 0-.1-52zm84-24c24 40 24 88 0 128l24 8c28-46 28-98 0-144z',gull:'M20 190c70-50 140-50 190 20 14 18 28 34 46 34s32-16 46-34c50-70 120-70 190-20-70-10-120 16-150 66-24 40-52 70-86 70s-62-30-86-70c-30-50-80-76-150-66z',film:'M60 100h392v312H60zM96 128v44h44v-44zm0 86v44h44v-44zm0 86v44h44v-44zm276-172v44h44v-44zm0 86v44h44v-44zm0 86v44h44v-44zM176 136v240h160V136z',start:'M96 60h40v392H96zM150 76c70-30 120 30 190 0 30-12 50-14 76-6v190c-26-8-46-6-76 6-70 30-120-30-190 0z'};
for(const k in XI)if(!ICON[k])ICON[k]=XI[k];
const ic=(n,cl='')=>`<svg class="ic ${cl}" viewBox="0 0 512 512" aria-hidden="true"><path d="${ICON[n]||ICON.star}"/></svg>`;
const face=(p,cl='')=>{const a=p.age<=23?0:p.age<=28?1:2,i=(p.fc!=null?p.fc:hashS(p.name)%20)*3+a;return`<span class="face ${cl}" style="background-position:${(i%15)/14*100}% ${Math.floor(i/15)/6*100}%" aria-hidden="true"></span>`};
const dot=t=>`<i class="dot" style="--d:${t.c1};--e:${t.c2}"></i>`,kn=n=>n>=1000?(n/1000).toFixed(n<10000?1:0)+'K':String(n);
const TABS=[['feed','Reactions'],['stand','Standings'],['race','Playoffs'],['awards','Awards'],['sched','Schedule']];
const full=t=>(t.city+' '+t.name).trim(),cm=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const V={
 feed:()=>`<div class="twp">${CROWD.html()}</div>`,
 awards:()=>awP(),
 race(){const R=race();return`<div class="rc">${[0,1].map(c=>{const L=season.teams.map((t,i)=>i).filter(i=>T(i).conf===c).sort((a,b)=>R.po[b]-R.po[a]||R.ti[b]-R.ti[a]);let S=L.slice(0,9);if(T(season.user).conf===c&&!S.includes(season.user))S[8]=season.user;return`<section><p class="th"><b>${CONF[c]}</b><i>In</i><i>Title</i></p>${S.map(i=>`<p class="${i===season.user?'us':''}">${dot(T(i))}<b>${esc(full(T(i)))}</b><span class="ink"><i style="width:${Math.round(R.po[i]*100)}%"></i></span><em>${pc(R.po[i])}</em><em class="t">${pc(R.ti[i])}</em></p>`).join('')}</section>`}).join('')}</div>`},
 stand(){const mc=T(season.user).conf;return`<div class="lg"><div class="sg">${[mc,1-mc].map(cf=>[0,1,2,3].map(d=>`<div><h3>${CONF[cf]} ${DIV[d]}</h3>${season.teams.map((t,i)=>i).filter(i=>T(i).conf===cf&&T(i).div===d).sort(rankCmp).map(i=>`<p class="${i===season.user?'us':''}">${dot(T(i))}<span>${esc(full(T(i)))}</span><b>${recStr(i)}</b></p>`).join('')}</div>`).join('')).join('')}</div></div>`},
 sched(){const u=season.user,H=((season.car||{}).hist||[]).slice().reverse(),DEP=['Missed out','Playoffs','Playoff win','Title game','Champions'],DIC=['x','laurel','medal','league','trophy'];return`<div class="lg"><div class="sc">${season.schedule.map((wk,i)=>{const g=wk.find(([a,b])=>a===u||b===u),h=g[0]===u,o=T(h?g[1]:g[0]),R=season.results[i];let r='';if(R){const x=R.find(z=>z.h===g[0]&&z.a===g[1]),us=h?x.hs:x.as,th=h?x.as:x.hs;r=`<b class="${us>th?'w':us<th?'l':''}">${us}-${th}</b>`}return`<p class="${i===season.week&&season.phase==='regular'?'us':''}"><em>${i+1}</em>${dot(o)}<span>${h?'':'at '}${esc(full(o))}</span>${r}</p>`}).join('')}</div>${H.length?`<h3 class="hs-h">Past seasons</h3><div class="hs">${H.map(h=>`<div>${ic(DIC[h.d])}<b>${h.y}</b><span>${h.rec}</span><em>${DEP[h.d]}</em></div>`).join('')}</div>`:''}</div>`}};
/** html for the page, and wire(root, redraw) to bring it alive */
const html=()=>`<div class="newsr"><div class="ltabs">${TABS.map(([k,n])=>`<button class="${k===tab?'on':''}" data-nt="${k}">${n}</button>`).join('')}</div><div class="nw-b">${V[tab]()}</div></div>`;
const wire=(root,f)=>{const go=()=>{try{SND.open()}catch(_){}f()};root.querySelectorAll('[data-aw]').forEach(b=>b.onclick=()=>{aw=b.dataset.aw;go()});root.querySelectorAll('[data-nt]').forEach(b=>b.onclick=()=>{tab=b.dataset.nt;go()})};
/** one award at a time, with the numbers people vote on */
let aw='mvp';
const stl=p=>{const s=k=>gs(p,k),n=(x,w)=>`${cm(x)} ${w}${x===1?'':'s'}`;return p.pos==='QB'?`${cm(s('py'))} yards, ${s('ptd')+s('rtd')} TD, ${s('pint')} INT`:['RB','WR','TE'].includes(p.pos)?`${cm(s('ry')+s('cy'))} yards, ${s('rtd')+s('ctd')} TD`:[s('sck')?n(s('sck'),'sack'):'',s('dint')?n(s('dint'),'pick'):''].filter(Boolean).join(', ')||n(s('tkl'),'tackle')};
function awP(){const u=season.user,tb=`<p class="awt">${[['mvp','MVP'],['roy','Top rookie'],['lead','Leaders']].map(([k,n])=>`<button data-aw="${k}" class="${k===aw?'on':''}">${n}</button>`).join('')}</p>`;
  if(aw==='lead'){const all=season.teams.flatMap((t,i)=>Object.values(t.roster).map(p=>[p,i]));return`<div class="awp">${tb}<div class="ld">${[['py','Passing'],['ry','Rushing'],['cy','Receiving'],['sck','Sacks'],['dint','Picks']].map(([k,n])=>{const L=all.filter(x=>gs(x[0],k)>0).sort((a,b)=>gs(b[0],k)-gs(a[0],k)).slice(0,5);return`<div class="lg"><h3>${n}</h3>${L.map(x=>`<p class="${x[1]===u?'us':''}">${dot(T(x[1]))}<span>${esc(ln(x[0]))}</span><b>${cm(gs(x[0],k))}</b></p>`).join('')||'<p>Nobody yet</p>'}</div>`}).join('')}</div></div>`}
  const L=awards(aw),top=L.slice(0,5),i=L.findIndex(x=>x.t===u);if(i>4)top[4]=L[i];return`<div class="awp">${tb}${top.map(x=>`<p class="awr${x.t===u?' me':''}"><b class="no">${L.indexOf(x)+1}</b>${face(x.p)}<span class="nm2"><b>${esc(x.p.name)}</b><i>${x.p.pos}, ${esc(T(x.t).city)} ${recStr(x.t)}</i></span><span class="sl">${stl(x.p)}</span><em>${pc(x.pr)}</em></p>`).join('')}</div>`}
return{awards,rating,race,pw,html,wire,pc,ic,face,dot,set tab(v){tab=v}}})();
