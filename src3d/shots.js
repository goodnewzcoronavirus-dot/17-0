// The shot book: what this game's director films and when. Kickoff, the play sheet, the sideline between drives, touchdowns and their replay.
// Nothing here changes the game; it only reads where people are.
import {PI,YD,cl,mix} from './m.js';import {FX,FZ} from './light.js';import {SIZE} from './bowl.js';
/** k: {S,R,G,V} getters from the engine */
export function book(k){const{S,R}=k,G=()=>k.G(),A=r=>S.act&&S.act[r],head=a=>a.b.P[R.ix.head];
  const man=(r,part='head')=>()=>{const a=A(r);if(!a||!a.b.ok&&!a.b.P[0])return null;const p=part==='head'?head(a):part==='chest'?[a.b.P[0][0],a.b.P[0][1]+.35,a.b.P[0][2]]:a.b.P[0];return{p,v:[a.vx||0,a.vz||0],yaw:a.yaw,id:r}};
  const place=(x,y,z)=>()=>({p:[x,y,z],v:[0,0],id:''}),los=()=>(G().los||60)*YD;
  const star=(side)=>{const g=G(),L=g.ents.filter(e=>e.side===side&&e.role!=='QB'&&!/^(C|LG|RG|LT|RT|DT1|DT2)$/.test(e.role)&&e.p);return(L.sort((a,b)=>(b.p.ovr||0)-(a.p.ovr||0))[0]||{role:side==='D'?'LB1':'WR1'}).role};
  const B={
    // before kickoff: how big the place is, then the men who matter, then the line of scrimmage at grass level
    intro(){const d=star('D'),w=star('O');return[
      {id:'establish',subject:place(FX+14,7,FZ),rig:'dolly',az:PI*.80,dist:78,dist1:60,h:33,h1:12,mm:[24,30],dur:3.6,air:1,free:false,frame:[0,-.10],hand:.1,stop:0,follow:2},
      {id:'meet-qb',subject:man('QB'),rel:1,az:.42,dist:4.2,h:1.28,mm:[100,118],dur:2.3,frame:[.30,.16],drift:.05,stop:2.2,tag:'QB',fill:1.7},
      {id:'meet-star',subject:man(d),rel:1,az:-.5,dist:5.2,h:1.0,mm:[105,125],dur:2.0,frame:[-.30,.16],drift:-.05,stop:2.2,tag:d,fill:1.7},
      {id:'grass',subject:()=>({p:[los()+.2,.95,FZ],v:[0,0],id:''}),az:-PI/2-.55,dist:8.5,dist1:6.4,h:.34,h1:.42,mm:[32,38],dur:2.6,frame:[0,-.12],drift:.07,stop:4,try:[0,.25,-.25]}]},
    // while you pick a play. The sheet covers the lower part of the picture, so everybody is framed high
    sheet(){const up=.60;return[
      {id:'huddle-qb',subject:man('QB','chest'),az:-.62,dist:20,h:1.9,mm:[92,100],dur:7,frame:[.12,up],drift:.006,stop:2.8,y:1.3,hand:.5},
      {id:'front',subject:()=>({p:[los()+1.2,1.15,FZ],v:[0,0],id:''}),az:-PI/2-.25,dist:26,h:1.5,mm:[78,86],dur:7,frame:[0,up],drift:.008,stop:4,hand:.5},
      {id:'defense',subject:man(star('D'),'chest'),az:PI-.55,dist:22,h:2.1,mm:[100,112],dur:7,frame:[-.12,up],drift:-.006,stop:2.8,y:1.3,hand:.5}]},
    // nobody is playing: the building, the bench, the grass
    side(own){const z0=own<0?-1.6:2*FZ+1.6,f=-own,bench=()=>{const L=(S.bench||[]).filter(a=>(a.team===0)===(own<0)||true).filter(a=>Math.sign(a.bz-FZ)===own&&a.b.P[0][1]>.3);return L.length?L[Math.floor(L.length/2)]:null};return[
      {id:'bowl',subject:place(FX+30,13,FZ+own*4),rig:'dolly',az:PI-own*.18,dist:46,dist1:43,h:1.35,h1:2.2,mm:24,dur:9,free:false,hand:.25,stop:0,follow:2},
      {id:'bench',subject:()=>{const a=bench();return a&&{p:head(a),v:[0,0],yaw:a.yaw,id:'bench'}},az:-own*PI/2+.55,dist:7.5,h:1.5,mm:[92,104],dur:7,frame:[.28,.10],drift:.035,stop:2.2},
      {id:'posts',subject:place(FX+54.9,7,FZ),rig:'dolly',az:PI+own*.35,dist:38,dist1:36,h:.5,h1:.7,mm:30,dur:8,free:false,hand:.25,stop:8,follow:2},
      {id:'upper',subject:place(FX+6,SIZE.DY+6,FZ-own*(SIZE.HZ+SIZE.DK)),rig:'tripod',az:own*PI/2+.5,dist:70,h:1.7,mm:[62,70],dur:7,free:false,hand:.35,stop:0}]},
    // he scored. Low and close, the stands behind him
    score(r){return[{id:'hero',subject:man(r,'chest'),rel:1,az:.45,dist:3.3,dist1:5.6,h:.55,h1:1.75,mm:[32,38],dur:2.4,frame:[0,-.06],drift:.12,stop:2.8,follow:5,hand:.8,near:1.9,fill:1.25,try:[0,.5,-.9,-.5,1,-1.4,1.6]},B.after(r)[0]]},
    after(r){return[{id:'mob',subject:man(r,'chest'),az:.6,dist:7.2,dist1:6.6,h:1.9,h1:1.6,mm:[50,56],dur:9,frame:[0,-.02],drift:.10,stop:2.8,hand:.7,near:1.2,fill:1.25}]},
    // and how he did it, from the tape
    replay(tp,i,clock){const sub=()=>{const a=tp.at(clock(),i);return{p:[a.p[0],a.p[1]+.30,a.p[2]],v:a.v.map(x=>x*B.rate),id:B.rid}};const a=sub(),s=a.p[2]>FZ?1:-1;return{
      wide:{id:'replay-rail',subject:sub,rig:'dolly',az:-s*PI/2-s*.35,dist:13,h:1.35,mm:[84,92],dur:99,frame:[-.12,-.02],follow:7,dolly:5,stop:2.8,hand:.6,try:[0,.25,-.25,.5,-.5]},
      tight:{id:'replay-low',subject:sub,rig:'dolly',az:.38*-s,dist:5.4,h:.50,mm:[58,66],dur:99,frame:[.10,.0],follow:8,dolly:7,stop:2.2,hand:.7,try:[0,.3,-.3,.7,-.7,1.1,-1.1]}}},
    rate:1,rid:''};
  return B}
