// What you see and touch between plays: four plays in the corner, the scorebug, the yards you just gained. Nothing else.
const CALLS=(()=>{
  const CAT={short:['Slant flat','Smash','Curl flat','Stick','Spacing','Snag','Quick outs','Shallow cross','HB screen','Bubble screen','WR screen'],mid:['Mesh','Post dig','Deep outs','Flood','Levels','Y cross','Drive','Sail','Texas'],deep:['Four verts','HB wheel','Double post','Fade corner','Dagger','Post wheel','Mills'],pa:['PA post','PA crossers','PA shot','PA boot','PA deep cross'],goal:['Slant flat','Fade corner','Slot fade','Snag','Smash','PA crossers','Quick outs','Stick'],side:['Deep outs','Quick outs','Sail','Flood','Smash','Curl flat'],run:['Inside zone','Dive','Power','Counter','Draw','Stretch left','Stretch right','Toss left','Toss right']};
  const isRun=n=>RUNPLAYS.some(r=>r.n===n);
  /** four plays that fit the down, the distance and the clock. Always at least one run */
  function four(){const need=G.fd-G.yard,D=G.down,lead=G.su-G.so,c=G.c,late=(c.q===2||c.q>=4)&&c.clock<=120,chase=late&&(c.q===2||lead<0),H=G.called_||(G.called_=[]),gl=G.yard>=88||G.twoPt;
    const W=c.clock<=8&&CLK.ends(c)&&G.yard<80&&!G.twoPt?[['deep',1]]:gl?[['goal',5],['pa',1]]:chase?[['side',3],['mid',1.6],['deep',1.5]]:need<=4?[['short',5],['mid',1],['pa',D<3?1.4:.3]]:need<=9?[['short',3.4],['mid',2.6],['pa',D<3?1.3:0],['deep',.7]]:[['mid',3.2],['short',2],['deep',1.4],['pa',D<3?1:0]];
    const o=[],fresh=k=>{const ok=CAT[k].filter(n=>!o.includes(n)),L=ok.filter(n=>!H.slice(0,10).includes(n));return pick(L.length?L:ok)};
    const rp=G.twoPt?.35:D>=3?(need>=7?.06:need>=4?.16:need<=2?.6:.3):.42+(D===2&&need<=3?.15:0)-(chase?.35:0)+(c.q>=4&&lead>0&&c.clock<=300?.35:0);
    const sneak=need<=1&&(D>=3||gl);const runs=Math.random()<rp?1:0;if(runs)o.push(sneak&&Math.random()<.5?'QB sneak':fresh('run'));
    while(o.length<3)o.push(fresh(o.length===2&&!gl&&need>4&&!chase?pick(['deep','pa','mid']):wpick(W))||fresh('short'));
    o.push(o.some(isRun)?(D<3&&need<=6&&!chase?fresh('run'):fresh(wpick(W))||fresh('short')):sneak?'QB sneak':fresh('run'));
    if(c.clock<=8&&CLK.ends(c)&&G.yard>=35&&G.yard<=72&&!G.twoPt&&!o.includes('Hail Mary'))o[0]='Hail Mary';if(!o.some(isRun))o[3]=fresh('run');
    H.unshift(...o);H.length=Math.min(H.length,24);return o}
  function open(){G.calls=four();use(0)}
  function use(i){const n=G.calls[i],p=PASS.find(x=>x.n===n);G.called=i;hideOv();choosePlay(p?'pass':'run',p||RUNPLAYS.find(r=>r.n===n).run);hint('');bar(1)}
  /** the play as you see it from the pocket: up is downfield, colors match the men */
  function art(n){const p=PASS.find(x=>x.n===n),r=RUNPLAYS.find(x=>x.n===n),X=y=>4+y/53.3*112,Y=x=>50-x*1.42;let s=`<svg viewBox="0 0 120 64" aria-hidden="true"><path d="M2 ${Y(0)+3}H118" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/>`;for(const k of OL)s+=`<rect x="${X(FORM[k][1])-1.7}" y="${Y(FORM[k][0])+1.3}" width="3.4" height="3.4" fill="#fff"/>`;
    if(p)RCV.forEach((k,i)=>{const[fx,fy]=FORM[k],rt=p.r[k],m=fy<MID?1:-1,o=[[X(fy),Y(fx)+3]];if(rt&&ROUTES[rt])for(const[a,b]of ROUTES[rt])o.push([clamp(X(fy+b*m),3,117),clamp(Y(fx+a)+3,3,62)]);if(o.length>1){const e=o[o.length-1],d=o[o.length-2],l=Math.hypot(e[0]-d[0],e[1]-d[1])||1,u=(e[0]-d[0])/l,v=(e[1]-d[1])/l;s+=`<path d="M${o.map(q=>q.join(' ')).join('L')}" fill="none" stroke="${KEYCOL[i]}" stroke-width="2.6" stroke-linejoin="round"/><path d="M${e[0]+u*4} ${e[1]+v*4}L${e[0]-v*3.4} ${e[1]+u*3.4}L${e[0]+v*3.4} ${e[1]-u*3.4}Z" fill="${KEYCOL[i]}"/>`}s+=`<circle cx="${o[0][0]}" cy="${o[0][1]}" r="2.6" fill="${KEYCOL[i]}"/>`});
    else{const g={iz:0,dive:-2,power:4,counter:-5,draw:0,stretchL:-11,stretchR:11,tossL:-17,tossR:17,sneak:0}[r.run]||0,x=X(MID+g);s+=`<path d="M${X(MID+2.5)} 60Q${x} 54 ${x} 28" fill="none" stroke="#fff" stroke-width="3.4"/><path d="M${x} 18L${x-6} 30H${x+6}Z" fill="#fff"/>`}return s+'</svg>'}
  function bar(on){const b=$('#callbar');if(!b)return;if(!on||!G||!G.calls){b.className='hidden';b.innerHTML='';return}b.className='';b.innerHTML=G.calls.map((n,i)=>`<button data-i="${i}" class="${i===G.called?'on':''}" aria-pressed="${i===G.called}">${art(n)}<b>${esc(n)}</b></button>`).join('');
    for(const e of b.children){for(const t of['pointerdown','touchstart','touchend','mousedown'])e.addEventListener(t,x=>x.stopPropagation());e.onclick=x=>{x.stopPropagation();if(G&&G.phase==='set'&&+e.dataset.i!==G.called){use(+e.dataset.i);try{SND.open()}catch(_){}}}}}
  // ---------- the scorebug
  const ORDQ=['1st','2nd','3rd','4th'];let last='';
  const left=()=>G.c.pc>0&&G.c.run&&(G.phase==='set'||G.phase==='pre')?Math.ceil(G.c.pc):null;
  const time=s=>{s=Math.ceil(Math.max(0,s)-1e-6);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
  function bug(){if(!G||!G.c)return;const H=G.userHome?G.userT:G.oppT,A=G.userHome?G.oppT:G.userT,U=G.timeouts,O=G.oto??3,p=left();
    const wing=(id,t,s,to,has)=>{const e=$('#'+id);e.style.setProperty('--c',t.c1);e.style.setProperty('--c2',t.c2);e.classList.toggle('has',has);$('#n'+e.dataset.k).textContent=t.abbr;const S=$('#s'+e.dataset.k);if(S.textContent!==String(s)){const first=S.textContent==='';S.textContent=s;if(!first){S.classList.remove('up');void S.offsetWidth;S.classList.add('up')}}$('#to'+e.dataset.k).innerHTML=[0,1,2].map(i=>`<i class="${i<to?'':'off'}"></i>`).join('')};
    const k=[A.abbr,H.abbr,G.su,G.so,U,O,G.poss,G.userHome,G.ddx].join();if(k!==last){last=k;wing('tA',A,G.userHome?G.so:G.su,G.userHome?O:U,(G.poss==='U')!==G.userHome&&!!G.poss);wing('tH',H,G.userHome?G.su:G.so,G.userHome?U:O,(G.poss==='U')===G.userHome&&!!G.poss)}
    const set=(i,v)=>{const e=$(i);if(e.textContent!==v)e.textContent=v};set('#qq',G.phase==='over'?'Final':G.c.q>=5?'OT':ORDQ[G.c.q-1]);set('#cc',G.phase==='over'?'':time(G.c.clock));set('#pc',p==null?'':String(p).padStart(2,'0'));$('#pc').classList.toggle('low',p!=null&&p<=5);$('#cc').classList.toggle('stop',!G.c.run);
    const dd=G.ddx||(G.poss==='U'&&G.down?(G.twoPt?'2-pt try':downTxt()):'');set('#dd',dd);$('#dd').style.setProperty('--p',G.poss?(G.poss==='U'?G.userT:G.oppT).c1:'#22262d')}
  // ---------- what the play was worth
  function gain(kind,y){const e=$('#gain');if(!e||!G||G.demo||G.prac||G.drill||G.twoPt)return;const fd=kind!=='td'&&!['int','fumlost','inc'].includes(kind)&&G.yard+y>=G.fd&&G.down>0;let n='',s='';
    if(kind==='int')n='Intercepted';else if(kind==='fumlost')n='Fumble';else if(kind==='safety')n='Safety';else{n=kind==='inc'?'0':(y>0?'+':y<0?'\u2212':'')+Math.abs(y);s=kind==='inc'?'Incomplete':kind==='td'?'Touchdown':kind==='sack'?'Sack':kind==='dpi'?'Pass interference':fd?'First down':Math.abs(y)===1?'yard':'yards'}
    e.innerHTML=`<b class="${y<0?'bad':''}${/^[A-Z]/.test(n)?' w':''}">${n}</b>${s?`<span>${s}</span>`:''}`;e.className='';void e.offsetWidth;e.className='on'}
  const noGain=()=>{const e=$('#gain');if(e)e.className=''};
  return{open,use,bar,bug,gain,noGain,four,isRun,time}})();
