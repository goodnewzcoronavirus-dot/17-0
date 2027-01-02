// every sound is a recording (vo/CREDITS.txt). This file only places them in space and rides the levels.
import {cl,mix,damp,sm,PI} from './m.js';
export const AU={c:null,L:{},n:0,step:{}};const LK={};
const on=()=>typeof AC!=='undefined'&&AC&&typeof BUS!=='undefined'&&BUS&&AC.state==='running'&&AUD.sfx>0&&(AU.c===AC||(init(AC),true));
function init(A){if(AU.c===A)return;AU.c=A;AU.L={};AU.n=0;const lp=AU.lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=16000;lp.Q.value=.5;
  // shell of the helmet: outside sound loses its top, and the ear cups add a short boxy reflection
  const cg=AU.cg=A.createGain();try{BUS.crowd.disconnect()}catch(e){}BUS.crowd.connect(lp);lp.connect(cg);cg.connect(BUS.m);const h=AU.hel=A.createBiquadFilter();h.type='lowpass';h.frequency.value=7600;const pk=A.createBiquadFilter();pk.type='peaking';pk.frequency.value=420;pk.Q.value=.8;pk.gain.value=3.5;h.connect(pk);pk.connect(BUS.sfx);const d=A.createDelay(.05);d.delayTime.value=.011;const dg=A.createGain();dg.gain.value=.22;pk.connect(d);d.connect(dg);dg.connect(BUS.sfx);
  const b=AU.body=A.createGain();const bl=A.createBiquadFilter();bl.type='lowshelf';bl.frequency.value=180;bl.gain.value=5;b.connect(bl);bl.connect(BUS.sfx)}
export function smp(k,out,v,r=1,at=0){if(!on())return;try{const L=SFXB.buf.get(k);if(!L||!L.length||v<.004)return;let n=Math.random()*L.length|0;if(L.length>1&&n===LK[k])n=(n+1)%L.length;LK[k]=n;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=L[n];s.playbackRate.value=r*(.95+Math.random()*.1);g.gain.value=v;s.connect(g);g.connect(out||AU.body);s.start(AC.currentTime+at)}catch(e){}}
export function spot(x,y,z,life=.8){if(!on()||AU.n>=20)return null;const p=AC.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=1.5;p.rolloffFactor=1.3;p.maxDistance=60;if(p.positionX){p.positionX.value=x;p.positionY.value=y;p.positionZ.value=z}else p.setPosition(x,y,z);p.connect(AU.hel);AU.n++;setTimeout(()=>{AU.n--;try{p.disconnect()}catch(e){}},life*1000+150);return p}
export const at=(k,p,v,r=1,d=0)=>{const s=spot(p[0],p[1]??1.2,p[2]);if(s)smp(k,s,v,r,d)};
export const me=(k,v,r=1,d=0)=>{if(on())smp(k,AU.body,v,r,d)};
function loop(k,v,out,tc=.15){let q=AU.L[k];if(!q){const L=SFXB.buf.get(k);if(!L||!L.length||v<.004)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=L[0];s.loop=true;s.loopStart=L[0].ls||0;s.loopEnd=L[0].le||L[0].duration;g.gain.value=0;s.connect(g);g.connect(out);s.start(0,s.loopStart+Math.random()*2);q=AU.L[k]={g,s}}q.g.gain.setTargetAtTime(v,AC.currentTime,tc)}
export function off(){if(!AU.c||!AC)return;for(const k in AU.L)AU.L[k].g.gain.setTargetAtTime(0,AC.currentTime,.1);if(AU.lp)AU.lp.frequency.setTargetAtTime(16000,AC.currentTime,.1)}
export function frame(dt,o){if(!on())return;init(AC);const l=AC.listener,t=AC.currentTime,s=(a,v)=>a.setTargetAtTime(v,t,.012);if(l.positionX){s(l.positionX,o.p.x);s(l.positionY,o.p.y);s(l.positionZ,o.p.z);s(l.forwardX,o.f.x);s(l.forwardY,o.f.y);s(l.forwardZ,o.f.z);s(l.upX,o.u.x);s(l.upY,o.u.y);s(l.upZ,o.u.z)}else{l.setPosition(o.p.x,o.p.y,o.p.z);l.setOrientation(o.f.x,o.f.y,o.f.z,o.u.x,o.u.y,o.u.z)}
  AU.lp.frequency.setTargetAtTime(o.fp?mix(5200,2200,o.stress):15000,t,.25);AU.cg.gain.setTargetAtTime(o.fp?mix(.86,.62,o.stress):1,t,.3);
  loop('lp_cloth',o.fp?cl(o.sp/8,0,1)*.55:0,AU.body);loop('lp_rain',o.rain?.55:0,AU.hel);
  // your heart: a man closing in, or the final drive (o.late, 0 to 1 as the clock runs down)
  const near=o.stress>.55,late=o.late>0;if(o.fp&&(near||late)){AU.hb=(AU.hb||0)-dt;if(AU.hb<=0){AU.hb=Math.min(near?mix(.72,.46,o.stress):9,late?mix(1,.46,o.late):9);smp('gm_heart',AU.body,Math.max(near?.5*o.stress:0,late?mix(.18,.6,o.late):0))}}
  // other men's cleats and pads, by where their feet really land
  for(const a of o.acts){if(!a.step)continue;const S=a.step;a.step=null;if(a.rag)continue;if(a.own){smp(o.rain?'gm_stepw':'gm_step',AU.body,.8*cl(a.sp/7,.4,1.1),.92);if(Math.random()<.5)smp('gm_pads',AU.body,.10,1.1,.02);continue}
    const d=Math.hypot(a.x-o.p.x,a.z-o.p.z);if(d>13||a.sp<1.5)continue;const p=spot(a.x,.1,a.z,.45);if(p){smp(o.rain?'gm_stepw':'gm_step',p,1.35*cl(a.sp/7,.35,1.1),a.k===3?.82:.97);if(d<7&&Math.random()<.5)smp('gm_pads',p,.17,1,.03)}}}
export function listen(){return on()}
