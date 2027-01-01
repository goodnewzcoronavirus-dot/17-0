// node tools/visual/ui.mjs <game> <out> [conditions]   Photographs the screens you see during a game, buttons and all.
import {open} from './rig.mjs';import fs from 'node:fs';const [,,root='.',out='shots',tod='gold']=process.argv;fs.mkdirSync(out,{recursive:true});const g=await open(root,{lvl:2,dpr:1.5}),p=g.pg;let n=0;
const shot=async k=>{await p.evaluate(()=>{M3D.nodraw=false;__tick(.01);__tick(.01)});await p.screenshot({path:`${out}/${String(n++).padStart(2,'0')}_${k}.jpg`,type:'jpeg',quality:92});await p.evaluate(()=>{M3D.nodraw=true})};
const run=(k,c='false')=>p.evaluate(`(()=>{for(let i=0;i<${k};i++){if(${c})return;__tick(1000/60)}})()`);
await p.evaluate(t=>{M3D.noAdapt=true;M3D.tod=t;AUD.sfx=AUD.crowd=0;__manual();__seed(5);const R_=makeLeague(),L=R_.teams||R_,u=L.findIndex(t=>t.abbr==='SEA');startMatch({userT:L[u],oppT:L[(u+5)%32],userHome:true,qlen:5,custom:()=>[],save:()=>{},onEnd:()=>{},noObj:1,label:''})},tod);
await p.waitForFunction(()=>{__tick(.01);return window.M3D&&M3D._&&M3D._.S.env},null,{timeout:240000,polling:400});await p.evaluate(()=>{M3D.nodraw=true;M3D._.S.intro.end();hideOv();G.poss='U';G.openRecv='U';G.yard=42;nextDrive()});
await run(40);await shot('walk');await run(600,"G.phase==='set'");await run(20);await shot('line');await p.evaluate(()=>CALLS.use(2));await run(5);await shot('line2');
await p.evaluate(()=>{const i=G.calls.findIndex(CALLS.isRun);CALLS.use(i);snap()});await run(300,"G.phase==='run'&&G.runT>.7");await shot('run');await run(400,"G.phase==='dead'");await run(22);await shot('gain');
await p.evaluate(()=>{G.c.q=4;G.c.clock=49;G.so=3;G.c.run=true});await run(600,"G.phase==='set'||ovOpen()");await run(200);await shot('late');
await p.evaluate(()=>{G.down=4;G.yard=70;G.fd=76;G.c.run=false;preSnap()});await run(300,'ovOpen()');await shot('fourth');
await p.evaluate(()=>{hideOv();CALLS.bar();__seed(44);G.poss='O';G.yard=35;G.c.q=4;G.c.clock=105;nextDrive();for(let i=0;i<9;i++){dfxNext();if(!document.querySelector('#dfTO').hidden)break}});await run(30);await shot('theirs');
await p.evaluate(()=>{while(!DFX.ended)dfxNext()});await run(30);await shot('theirs_end');await p.evaluate(()=>{dfxClose();G.poss='U';G.yard=42;nextDrive()});await run(600,"G.phase==='set'||ovOpen()");await p.evaluate(()=>document.querySelector('#vBtn').click());await shot('pause');
console.log([...new Set(g.errs)].slice(0,4));await g.close();
