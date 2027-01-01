// A bot plays whole games through the real screens: picks one of the four plays, snaps, throws, runs, calls time, taps every prompt.
import {open} from './rig.mjs';const g=await open(process.argv[2]||'.',{lvl:+(process.argv[4]||0),dpr:1}),p=g.pg,N=+(process.argv[3]||3);
await p.evaluate(()=>{M3D.noAdapt=true;AUD.sfx=AUD.crowd=0;__manual()});
for(let n=0;n<N;n++){await p.evaluate(n=>{__seed(77+n*13);M3D.tod=['day','gold','night','cast','rain'][n%5];const R_=makeLeague(),L=R_.teams||R_;window.fin=null;startMatch({userT:L[n*3%32],oppT:L[(n*7+5)%32],userHome:n%2===0,qlen:3,custom:()=>[],save:()=>{},onEnd:r=>{window.fin=r},noObj:1,label:'bot'+n});M3D.nodraw=true;window.B={k:{},plays:0,gains:0,to:0,cine:{},neg:0,up:0,last:1e9,qs:new Set(),stuck:0,key:''}},n);
  await p.waitForFunction(()=>{__tick();return window.M3D&&M3D._&&M3D._.S.intro},null,{timeout:200000,polling:200});
  for(let b=0;b<900;b++){const r=await p.evaluate(()=>{const B=window.B;for(let i=0;i<240;i++){if(!G)return{done:1};const t=performance.now();__tick();if(!G)return{done:1};
      if(M3D.cine.playing)B.cine[M3D.cine.playing]=(B.cine[M3D.cine.playing]||0)+1;B.qs.add(G.c.q);if(G.c.clock<0||G.c.clock>G.c.qLen)B.neg++;const T_=(9-G.c.q)*1e3+G.c.clock;if(T_>B.last+35.5)B.up++;B.last=T_;
      if(M3D._.S.intro&&Math.random()<.02)M3D._.S.intro.end();
      const ov=document.querySelector('#ov');if(!ov.classList.contains('hidden')){const b=[...ov.querySelectorAll('.btn')];if(b.length&&Math.random()<.2)b[Math.random()*b.length|0].click()}
      else if(DFX){if(Math.random()<.3){const b=document.querySelector('#dfTO');if(b&&!b.hidden&&G.c.clock<100&&Math.random()<.4)b.click();Math.random()<.06?document.querySelector('#dfSim').click():dfxNext()}}
      else if(G.phase==='set'){if(Math.random()<.01&&document.querySelectorAll('#callbar button').length===4)document.querySelectorAll('#callbar button')[Math.random()*4|0].click();if(canTime()&&CLK.ends(G.c)&&G.c.clock<60&&Math.random()<.05){callTimeout();B.to++}if(Math.random()<.02){snap();B.plays++}}
      else if(G.phase==='live'&&G.play.kind==='pass'&&G.qb.hasBall&&G.t>.9&&Math.random()<.04){const o=RCV.map(k=>G.R[k]).filter(e=>e.wps&&e.down<=0);M3D.eyesTo(o.find(e=>e.open)||o[0]);M3D.press(true);M3D.press(false)}
      else if(G.phase==='run'&&Math.random()<.03)tryMove(['juke','spin','hurdle','stiff'][Math.random()*4|0],Math.random()<.5?1:-1);
      if(!G)return{done:1};const k=G.phase+G.c.clock.toFixed(1)+G.yard+(DFX?DFX.i:'')+G.su+G.so;if(k===B.key)B.stuck++;else{B.key=k;B.stuck=0}}
      return{done:!!window.fin,stuck:B.stuck,ph:G&&G.phase,ov:document.querySelector('#ov').innerText.slice(0,60)}});if(r.done)break;if(r.stuck>3000){console.log('STUCK',JSON.stringify(r));break}}
  console.log('game',n,JSON.stringify(await p.evaluate(()=>({...window.B,qs:[...window.B.qs],key:0,last:0,fin:window.fin}))))}
console.log('errors',[...new Set(g.errs)].slice(0,5));await g.close();
