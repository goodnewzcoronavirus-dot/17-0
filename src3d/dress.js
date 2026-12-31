// Who a man is: his build, skin, hair and what he straps on. Same name, same man, every week.
import {POS,GEAR} from './shape.js';import {cl,mix} from './m.js';
export const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
export const ROLE={QB:'QB',RB:'RB',WR1:'WR',WR2:'WR',WR3:'WR',TE:'TE',LT:'OT',RT:'OT',LG:'OG',RG:'OG',C:'C',DE1:'DE',DE2:'DE',DT1:'DT',DT2:'DT',LB1:'LB',LB2:'LB',LB3:'LB',CB1:'CB',CB2:'CB',S1:'S',S2:'S'};
const HAIR=['#0d0a09','#120d0b','#1b120d','#33211a','#5a3b22','#8a6236','#6e3018'];
const rnd=(h,k)=>{let x=Math.imul(h^(k*0x9E3779B1),0x85EBCA6B);x^=x>>>13;x=Math.imul(x,0xC2B2AE35);x^=x>>>16;return(x>>>0)/4294967296};
/** name, position group, listed height (inches) and weight when known, tone 0 fair to 1 deep */
export function person({name='',num=0,pos='WR',ht,wt,tone}){
  const h=hash(name+'|'+num),r=k=>rnd(h,k),g=(k,s=1)=>(r(k)+r(k+40)+r(k+80)-1.5)/1.5*s,b=POS[pos]||POS.WR,line=/^(OT|OG|C|DT)$/.test(pos),big=line||pos==='DE';
  const H=ht||Math.round(b.ht+g(1,2.6)),W=wt||Math.round(b.wt*Math.pow(H/b.ht,2.1)*(1+g(2,line?.075:.055)));
  const t=tone??cl(.62+g(3,.55),0,1);
  // no two bodies carry it the same way
  const p={ht:H,wt:W,fat:cl(b.fat+g(4,line?.22:.14),.02,1),belly:cl((b.belly||0)+g(5,line?.55:.1),-.05,1.35),frame:(b.frame||0)+g(6,.55),arms:(b.arms||0)+g(7,.5),legs:(b.legs||0)+g(8,.55),glute:(b.glute||0)+g(9,.5),neck:(b.neck||0)+g(10,.5),legL:g(11,.9),armL:g(12,.8)+(line?.25:0),face:(t-.5)*1.3+g(13,.35),jaw:g(14,.8)+(line?.35:0),asym:g(15,1),
    padS:cl((big?.12:pos==='LB'||pos==='TE'||pos==='RB'?-.05:-.42)+g(16,.18),-.72,.4),padL:cl((big?.55:.45)+g(17,.6),0,1.1),loose:cl((big?.12:.22)+g(18,.35),0,1),hem:cl((line?.2:.65)+g(19,.5),0,1.05),plate:r(20)<(pos==='RB'||pos==='QB'||pos==='WR'?.45:.12)?1:0};
  let gear=0;const on=(k,q)=>{if(r(k)<q)return 1;return 0};
  if(/^(OT|OG|C)$/.test(pos)){const q=on(21,.9);if(q)gear|=GEAR.braceL|GEAR.braceR;else if(on(22,.4))gear|=r(23)<.5?GEAR.braceL:GEAR.braceR}else if(big||pos==='LB'||pos==='TE'){if(on(22,.16))gear|=r(23)<.5?GEAR.braceL:GEAR.braceR}else if(on(22,.04))gear|=GEAR.braceL;
  if(on(24,line?.45:.22))gear|=GEAR.elbowL;if(on(25,line?.45:.22))gear|=GEAR.elbowR;if(line&&on(26,.12)||pos==='RB'&&on(26,.2))gear|=GEAR.forearm;if(on(27,.28))gear|=GEAR.wrist;
  if(pos==='QB'){gear|=GEAR.coach;gear&=~(GEAR.elbowL|GEAR.elbowR|GEAR.forearm)}if(pos==='QB'||pos==='C'||on(28,.38))gear|=on(29,.6)||pos==='C'?GEAR.towelB:GEAR.towelF;if(on(30,line?.75:.34))gear|=GEAR.spat;if((pos==='LB'||pos==='DT'||pos==='C')&&on(31,.08))gear|=GEAR.roll;
  if(!line&&pos!=='QB'&&on(32,.24))gear|=GEAR.visor;
  // 0 bare, 1 full sleeve, 2 band, 3 tape, 4 half sleeve
  const sl=x=>line?(x<.42?0:x<.62?3:x<.80?2:x<.94?1:4):(x<.42?0:x<.62?1:x<.76?3:x<.9?2:4),sL=sl(r(33)),sR=r(34)<.55?sL:sl(r(35));
  const long=t>.45?r(36)<(line?.12:.34):r(36)<.10;
  return{name,num,pos,tone:t,shape:p,gear,sleeveL:sL,sleeveR:sR,glove:pos==='QB'?0:r(37)<(line?.72:.93)?1+Math.floor(r(38)*3):0,mask:line||pos==='DE'?2:pos==='QB'||/^(WR|CB|S)$/.test(pos)?(r(39)<.5?1:0):0,shoe:Math.floor(r(40)*3),sock:r(41)<.5?0:r(42)<.6?1:2,sockD:g(43,.10),
    locs:long?(t>.45&&r(44)<.9?1:2):0,locLen:mix(.0,1,r(45)),hair:t>.45?[0,1,2,2,3,3,4][Math.floor(r(46)*7)]:[1,2,4,5,5,4,6][Math.floor(r(46)*7)],hairCol:t>.45?HAIR[Math.floor(r(47)*3)]:HAIR[2+Math.floor(r(47)*5)],beard:r(48)<.22?0:r(48)<.5?.35:mix(.6,1,r(49)),tattoo:r(50)<.38?Math.ceil(r(51)*3):0,dirt:0,sweat:.25,seed:r(52),sleeveTone:0}}
const hex=c=>{const n=parseInt(c.slice(1),16),f=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};return[f(n>>16&255),f(n>>8&255),f(n&255)]};
/** the 32 numbers the shader reads for one man */
export function acts(m,o={}){const h=hex(m.hairCol||'#120d0b');return[o.team||0,m.num,1-cl(m.tone,0,1),m.seed,m.gear&GEAR.visor?1:0,m.sleeveL,m.sleeveR,m.glove,m.sock,m.shoe,m.dirt||0,m.sweat??.3,o.own?1:0,0,o.row||0,m.seed, m.gear,m.mask,o.helmet===false?0:1,o.slot||0, m.locs,m.locLen,m.hair,m.beard, h[0],h[1],h[2],m.sockD||0, m.tattoo||0,m.sleeveTone||0,0,0]}

/** one of the numbered faces used on roster photos, so the man on the field matches his picture. st: 0 rookie, 1 a few years in, 2 veteran */
export function face(i,st=0){const big=i>=20,q=person({name:'F'+i,num:0,pos:big?(i%2?'OG':'DT'):(i%3?'WR':'LB'),tone:1-[.92,.62,.3,.1,0][i%5]}),fair=i%5<2,g=q.beard>.3;
  return{hair:q.hair,hairCol:fair?['#33211a','#1b120d','#5a3b22','#4a3020','#7a5a36','#120d0b','#3b281c'][Math.floor(i/5)%7]:q.hairCol,locs:fair?0:q.locs,locLen:q.locLen,seed:q.seed,beard:[0,g?.42:.25,g?1:.55][st]}}
