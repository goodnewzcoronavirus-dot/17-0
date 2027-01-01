// node tools/visual/reel.mjs <game folder> <output folder> <conditions> [lvl]   Plays a real match opening and a touchdown, and photographs every cinematic on the way.
import {open,step,shot} from './rig.mjs';import fs from 'node:fs';
const [,,root,out,tod='gold',lvl='2',only='']=process.argv;fs.mkdirSync(out,{recursive:true});const g=await open(fs.realpathSync(root),{lvl}),p=g.pg;let n=0;
const snapn=async k=>{const f=`${out}/${tod}_${String(n++).padStart(2,'0')}_${k}.jpg`;await shot(p,f,{hud:/meet|sheet/.test(k)});if(/meet|sheet/.test(k))await p.evaluate(()=>{});};
const info=()=>p.evaluate(()=>({ph:G&&G.phase,cin:M3D.cine&&M3D.cine.playing,shot:M3D.cine&&M3D.cine.director.cur&&M3D.cine.director.cur.id,mode:M3D._.V.mode,cel:G.celeb&&+G.celeb.t.toFixed(2),rp:!!M3D._.S.rp,p:M3D._.CAM.position.toArray().map(x=>+x.toFixed(2)),fade:+M3D._.V.fade.toFixed(2)}));
await p.evaluate(t=>{M3D.noAdapt=true;M3D.tod=t;__seed(5);AUD.sfx=AUD.crowd=0;const T=makeLeague(),L=T.teams||T,u=L.findIndex(t=>t.abbr==='SEA');__manual();startMatch({userT:L[u],oppT:L[(u+5)%32],userHome:true,qlen:5,custom:()=>[],save:()=>{},onEnd:()=>{},noObj:1,label:'reel'})},tod);
await p.waitForFunction(()=>window.M3D&&M3D._&&M3D._.S.intro,null,{timeout:200000,polling:200});await p.evaluate(()=>{M3D.nodraw=true;__tick();M3D.nodraw=false;__tick()});
await p.waitForFunction(()=>{__tick(.01);return !!M3D._.S.env},null,{timeout:120000,polling:500});
if(!only||only==='intro')for(let i=0;i<9;i++){await step(p,i?66:20);const s=await info();console.log(JSON.stringify(s));await snapn(s.shot||s.mode)}
await p.evaluate(()=>{if(M3D._.S.intro)M3D._.S.intro.end()});await step(p,30);let s=await info();console.log(JSON.stringify(s));await shot(p,`${out}/${tod}_${String(n++).padStart(2,'0')}_side.jpg`);await step(p,560);await shot(p,`${out}/${tod}_${String(n++).padStart(2,'0')}_side2.jpg`);await step(p,430);await shot(p,`${out}/${tod}_${String(n++).padStart(2,'0')}_side3.jpg`);
await p.evaluate(()=>{const b=document.querySelector('#ov .btn');b&&b.click()});await p.waitForTimeout(600);await p.evaluate(()=>{if(G.ents.length===0||G.phase!=='pre'){}});
for(let i=0;i<3;i++){await step(p,i?430:40);s=await info();console.log(JSON.stringify(s));await p.evaluate(()=>{for(const e of document.querySelectorAll('#bug,#vBtn'))e.style.visibility=''});await p.screenshot({path:`${out}/${tod}_${String(n++).padStart(2,'0')}_sheet.jpg`,type:'jpeg',quality:90})}
// a run that goes all the way
await p.evaluate(()=>{G.yard=72;G.fd=82;setupFormation();alignShell();choosePlay('run','iz');});await step(p,40);await shot(p,`${out}/${tod}_${String(n++).padStart(2,'0')}_set.jpg`);
await p.evaluate(()=>{snap()});let k=0;for(let i=0;i<500;i++){await p.evaluate(()=>{M3D.nodraw=true;for(let j=0;j<4;j++){if(G.phase==='run')for(const e of G.ents)if(e.side==='D'&&Math.hypot(e.x-G.carrier.x,e.y-G.carrier.y)<3)e.down=3;__tick()}M3D.nodraw=false});s=await info();if(i%12===0||s.cin&&k++%8===0)console.log(i,JSON.stringify(s));if(s.cin&&s.cin!=='sheet'&&k%10===3)await shot(p,`${out}/${tod}_${String(n++).padStart(2,'0')}_${s.shot}.jpg`);if(s.ph==='wait'&&!s.rp)break}
console.log('errors',[...new Set(g.errs)].slice(0,4));await g.close();
