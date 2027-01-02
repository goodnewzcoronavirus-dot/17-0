// node tools/visual/replay.mjs <game> <out>   Which plays get a replay, does the switch work, and does the picture stay in the helmet between plays.
import {open} from './rig.mjs';import fs from 'node:fs';const [,,root='.',out='shots']=process.argv;fs.mkdirSync(out,{recursive:true});const g=await open(root,{lvl:1,dpr:1.5}),p=g.pg;let bad=0;
await p.evaluate(()=>{M3D.noAdapt=true;M3D.tod='night';AUD.sfx=AUD.crowd=0;__manual();__seed(5);const R_=makeLeague(),L=R_.teams||R_,u=L.findIndex(t=>t.abbr==='SEA');startMatch({userT:L[u],oppT:L[(u+5)%32],userHome:true,qlen:5,custom:()=>[],save:()=>{},onEnd:()=>{},noObj:1,label:''})});
await p.waitForFunction(()=>{__tick(.01);return window.M3D&&M3D._&&M3D._.S.env},null,{timeout:240000,polling:400});
await p.evaluate(()=>{M3D.nodraw=true;M3D._.S.intro.end();hideOv();G.openRecv='U';
  window.play=(from,to,kind)=>{hideOv();G.phase='idle';G.celeb=null;G.poss='U';G.yard=from;G.down=1;G.fd=Math.min(100,from+10);G.c.q=1;G.c.clock=250;G.c.run=false;G.twoPt=false;preSnap();const seen=new Set;const t=n=>{for(let i=0;i<n;i++){__tick(1000/60);seen.add(M3D.cine.playing||M3D._.V.mode)}};
    for(let i=0;i<400&&G.phase!=='set';i++)t(1);const between=[...seen];seen.clear();CALLS.use(G.calls.findIndex(CALLS.isRun));snap();for(let i=0;i<400&&G.phase!=='run';i++)t(1);
    for(let i=0;i<400;i++){if(G.phase!=='run')break;for(const e of G.ents)if(e.side==='D')e.down=3;t(1);if(i>50&&G.carrier.x<to+9)G.carrier.x+=.6;if(G.carrier.x>=to+10)break}
    if(G.phase==='run')endPlay(kind,kind==='td'?111:G.carrier.x,'');const c0=G.c.clock,yds=Math.round(G.carrier.x-G.los);t(900);return{yds,between,after:[...seen],ph:G.phase,clock:[c0,G.c.clock]}}});
const T=async(n,f,ok)=>{const r=await p.evaluate(f);const v=ok(r);if(!v)bad++;console.log(v?'ok  ':'FAIL',n,JSON.stringify(r))};const rp=r=>r.after.includes('replay');
await T('12 yard run: no replay',()=>play(20,32,'tackle'),r=>!rp(r)&&r.between.every(x=>x==='fp'));
await T('45 yard run: no replay',()=>play(20,65,'tackle'),r=>!rp(r));
await T('60 yard run: replay',()=>play(20,80,'tackle'),r=>rp(r)&&r.ph==='set');
await T('short touchdown: replay',()=>play(85,100,'td'),rp);
await p.evaluate(()=>{hideOv();G.phase='idle';G.celeb=null;G.poss='U';G.yard=30;G.down=1;G.fd=40;preSnap();for(let i=0;i<300&&G.phase!=='set';i++)__tick();$('#vBtn').click();M3D.nodraw=false;__tick();__tick()});await p.screenshot({path:out+'/pause.jpg',type:'jpeg',quality:92});
await p.evaluate(()=>{$('#vRp').click();M3D.nodraw=true;$('#vOk').click()});
await T('switch off, 60 yard run: no replay',()=>play(20,80,'tackle'),r=>!rp(r));await T('switch off, touchdown: no replay',()=>play(85,100,'td'),r=>!rp(r));
await p.evaluate(()=>{$('#vRp').click()});await T('switch back on: replay',()=>play(20,80,'tackle'),rp);
// what the eye sees from the whistle to the next snap
await p.evaluate(()=>{hideOv();G.phase='idle';G.celeb=null;G.poss='U';G.yard=30;G.down=1;G.fd=40;G.c.run=false;preSnap();for(let i=0;i<300&&G.phase!=='set';i++)__tick();CALLS.use(G.calls.findIndex(CALLS.isRun));snap();for(let i=0;i<600&&G.phase!=='dead';i++)__tick();for(let i=0;i<50;i++)__tick();M3D.nodraw=false;__tick()});
for(let i=0;i<9;i++){const s=await p.evaluate(()=>{M3D.nodraw=true;for(let j=0;j<11;j++)__tick();M3D.nodraw=false;__tick();return G.phase+' '+(M3D.cine.playing||M3D._.V.mode)+' fade '+M3D._.V.fade});console.log(s);await p.screenshot({path:`${out}/b${i}.jpg`,type:'jpeg',quality:88})}
console.log(bad?bad+' failed':'all passed',[...new Set(g.errs)].slice(0,4));await g.close();
