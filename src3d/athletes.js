// Puts Astra's athletes (studio/) on the field. The studio makes the man: body, clothes, head and shaders.
// This file ties each man to his roster line, keeps him the same for his whole career, and decides when his mesh is made.
// The game still owns the skeleton's motion, the camera, distance levels, lights and team colors.
import * as T from 'three';
import {People,MAXA} from './people.js';
import {person,face,hash,ROLE} from './dress.js';
import {GEAR,POS,rd} from './shape.js';
import {Body} from './rig.js';
import {generate,normalize,resolve,attributes,positions,enums} from '../studio/profile.js';
import {sculpt} from '../studio/anatomy.js';
import {patch,selectParts,hiddenParts} from '../studio/athlete.js';
import {headDetail} from '../studio/head.js';

const TONE=[.92,.62,.3,.1,0]; // portrait skin numbers, fair is high
const KIND={QB:'QB',RB:'RB',WR:'WR',TE:'TE',OT:'OL',OG:'OL',C:'OL',OL:'OL',DE:'DL',DT:'DL',DL:'DL',LB:'LB',CB:'CB',S:'S'};
const GROUP={OL:'OG',DL:'DT'}; // a roster that only says OL or DL
const WORD=104; // name rows kept for the chest wordmarks, one a team, under the helmet letters

// ---------- the record: one short line saved on the player himself ----------
// Written once, the first time he is drawn. A later change to the generator cannot change a man who already has one.
// Everything in it is a whole number or a word, so what is drawn today and what is read back next season are the same man.
const PCT=['muscle','fat','belly','frame','arms','legs','neck','armL','legL','torso','chest','waist','tone','face','jaw','nose','asym','beard','fit','sockD'];
const INT=['ht','wt','hair','mask','glove','sleeveL','sleeveR','sock','shoe','tattoo','kit'];
const ENUM=['pads','sleeve','visor','towel'],BOOL=['plate','wrist','spat','elbowL','elbowR','brace'];
const SINGLE=GEAR.braceL|GEAR.braceR|GEAR.forearm|GEAR.coach|GEAR.roll; // pieces the studio has no switch for
export function pack(c){return[1,c.seed,c.pos,INT.map(k=>c[k]).join('.'),PCT.map(k=>Math.round(c[k]*100)).join('.'),ENUM.map(k=>enums[k].indexOf(c[k])).join('.')+'.'+BOOL.reduce((n,k,i)=>n|(c[k]?1<<i:0),0),c.hairCol.slice(1)+c.eyes.slice(1)].join('_')}
export function unpack(s){const[v,seed,pos,a,b,e,h]=String(s).split('_');if(v!=='1'||!h||h.length!==12)throw Error('Unknown athlete record');
  const c={version:1,seed,pos,hairCol:'#'+h.slice(0,6),eyes:'#'+h.slice(6)},I=a.split('.').map(Number),P=b.split('.').map(Number),E=e.split('.').map(Number);
  if(I.length!==INT.length||P.length!==PCT.length||E.length!==ENUM.length+1||[...I,...P,...E].some(n=>!Number.isInteger(n)))throw Error('Damaged athlete record');
  INT.forEach((k,i)=>c[k]=I[i]);PCT.forEach((k,i)=>c[k]=P[i]/100);ENUM.forEach((k,i)=>c[k]=enums[k][E[i]]);BOOL.forEach((k,i)=>c[k]=!!(E[ENUM.length]&1<<i));return c}

/** old hair numbers to the studio's: 0 shaved, 1 buzz, 2 fade, 3 curls, 4 crop, 5 locs, 6 long */
const hairOf=m=>m.locs===1?5:m.locs===2?6:Math.min(4,m.hair||0);
const gearOf=g=>({wrist:!!(g&GEAR.wrist),spat:!!(g&GEAR.spat),elbowL:!!(g&GEAR.elbowL),elbowR:!!(g&GEAR.elbowR),brace:!!(g&(GEAR.braceL|GEAR.braceR)),towel:g&GEAR.towelB?'Back':g&GEAR.towelF?'Front':'Off',kit:g&SINGLE});
const listed=p=>{try{return typeof window!=='undefined'&&window.phys&&p.name?window.phys(p,p.pos).ht:p.ht||0}catch(e){return p.ht||0}};

/** a new man. Body and face come from the studio's generator; weight, hair and gear habits are the ones his name already gave him in this game */
export function recruit(p,role){const g=ROLE[role]||GROUP[p.pos]||(POS[p.pos]?p.pos:'LB'),key=[p.id??'',p.name||role,p.num||0,g].join('|'),seed=hash(key).toString(36)+hash('b'+key).toString(36);
  const d=person({name:p.name||role,num:p.num||0,pos:g,ht:listed(p),wt:+p.wt||0,tone:p.skin!=null?1-(TONE[p.skin]??.2):undefined}),a=generate(seed,KIND[g]);
  if(g==='DE'){a.fat-=.16;a.belly-=.26}if(g==='C')a.armL-=.15;
  const c={...a,seed,ht:d.shape.ht,wt:d.shape.wt,tone:d.tone,hair:hairOf(d),hairCol:d.hairCol,beard:d.beard,mask:d.mask,glove:d.glove,sleeveL:d.sleeveL,sleeveR:d.sleeveR,sock:d.sock,shoe:d.shoe,plate:!!d.shape.plate,...gearOf(d.gear),
    visor:d.gear&GEAR.visor?['Clear','Tinted','Dark'][hash(seed+'v')%3]:'Off'};
  return pack({...normalize(c),kit:c.kit,sockD:d.sockD,tattoo:d.tattoo})}

/** the man on this roster line, as he looks today. o.tee: shorts-and-shirt days, no pads or helmet. o.look: gear he picked in his locker */
export function athlete(p,role,o={}){let c=null;if(p.ath)try{c=unpack(p.ath);normalize(c)}catch(e){c=null}if(!c){p.ath=recruit(p,role);c=unpack(p.ath)}
  // his portrait decides skin and hair, so the man on the field is the man in the paper. The portraits age, and so does his beard
  if(p.fc!=null){const f=face(p.fc,p.age<=23?0:p.age<=28?1:2);c.tone=1-TONE[p.fc%5];c.hair=hairOf(f);c.hairCol=f.hairCol;c.beard=f.beard}
  const k=o.look||p.look;if(k){if(k.gear!=null){Object.assign(c,gearOf(k.gear));c.visor=k.gear&GEAR.visor?'Dark':'Off'}for(const n of['mask','glove','sleeveL','sleeveR','shoe','sock','tattoo'])if(k[n]!=null)c[n]=k[n];if(k.locs!=null)c.hair=k.locs===1?5:k.locs===2?6:Math.min(4,c.hair)}
  if(o.tee)Object.assign(c,gearOf(0),{sleeveL:0,sleeveR:0,visor:'Off',pads:'Skill',plate:false});
  const n=normalize({...c,num:+p.num||0,name:String(p.name||role||'Rookie'),helmet:!o.tee&&o.helmet!==false});
  return Object.assign(n,{kit:c.kit,sockD:c.sockD,tattoo:c.tattoo,tee:!!o.tee})}

function solved(c){const s=resolve(c);if(c.tee){s.w.padS=-.75;s.w.padL=0;s.w.loose=.35}return s}
/** the 32 numbers the shader reads for him */
export function row(c,sol,o={}){const a=attributes(c,o.row||0,o.team||0);a[13]=Math.min(1.21,Math.max(.89,sol.goal.chest/sol.size/46));a[16]&=~(GEAR.braceL|GEAR.braceR);a[16]|=c.kit;a[19]=o.slot||0;a[27]=c.sockD;a[28]=c.tattoo;a[29]=a[3]<.6?0:1;return a}
/** same body and gear on another man down the sideline: only number, skin and wear differ */
export function twin(a,o){const b=a.slice();b[0]=o.team;b[14]=o.row;b[1]=o.num;b[2]=1-o.tone;b[3]=b[15]=o.seed;return b}

// what the mesh depends on. Two men with the same key have the same mesh
const meshKey=c=>pack(c)+'_'+[c.helmet,c.tee,c.base].map(Number).join('');

/** the hand picture and its relief side by side, one texture slot fewer on the phone */
export function handAtlas(tx){if(tx.handA)return tx.handA;const q=document.createElement('canvas');q.width=2048;q.height=1024;const g=q.getContext('2d');g.drawImage(tx.hand.image,0,0,1024,1024);g.drawImage(tx.hand_n.image,1024,0,1024,1024);const t=tx.handA=new T.CanvasTexture(q);t.anisotropy=4;return t}

/** small changes the field needs on top of the studio's shader */
function tune(sh,hero){let f=sh.fragmentShader;const r=(a,b)=>{if(f.split(a).length!==2)throw Error('athlete shader hook missing: '+a);f=f.replace(a,()=>b)};
  r('(30.+label.y)/112.',`(${WORD}.+floor(vA0.x+.5)+label.y)/${MAXA}.`); // each team its own city across the chest
  r('col=kc*(.72+.28*rib);','col=kc*mix(.90,.72+.28*rib,smoothstep(1.6,.5,fwidth(vU.x*900.)));'); // sock ribs melt away before they shimmer
  r('vec2 nu=vec2(-rp.x/(.37*bg)+.5,(v-','vec2 nu=vec2(-printXY.x/(.37*bg)+.5,(rp.y-'); // long names stay level out to the shoulder
  r('&&abs(rp.z-.010)<.119)col=k1;','&&abs(rp.z-.010)<.100)col=k1;'); // keep off the edge of the painted tile, where the jersey color leaks in as white specks
  if(!hero)r('vec3 NG=normalize(vNormal)*(gl_FrontFacing?1.:-1.);','vec3 NG=normalize(vNormal); if(dot(NG,normalize(vViewPosition))<(part>14.&&part<26.?0.:-.3))NG=-NG;'); // a lining triangle is lit from the inside
  sh.fragmentShader=f}

// The inside of a man only shows where his clothes open: neck, sleeves, pant legs, hair. Those triangles get a second, inward copy,
// as do the braces, pads, tape and towels, some of which were modelled inside out. Everything else is drawn from one side. Drawing both sides of everything cost the phone about two thirds more per man.
const linings=new Map();
function lined(o){if(linings.has(o))return new T.BufferAttribute(linings.get(o),1);const ix=rd(o.ix),p=rd(o.p),pt=rd(o.pt),k=1.6/32767,out=[];
  const open=i=>{const q=pt[4*i+3],y=p[3*i+1]*k;return q===1&&(pt[4*i]>.35*255||y>.74)||q===2&&y<-.02||q>14&&q<28};
  for(let i=0;i<ix.length;i+=3)if(open(ix[i])&&open(ix[i+1])&&open(ix[i+2]))out.push(ix[i],ix[i+2],ix[i+1]);
  const a=new Uint16Array(ix.length+out.length);a.set(ix);a.set(out,ix.length);linings.set(o,a);return new T.BufferAttribute(a,1)}

const LEVELS=['hero','l0','l1','l2'];
export class Athletes extends People{
  /** fine: sew seams and folds into the level men wear when they come close. prev: last match's men, so nobody is built twice */
  constructor(scene,H,bin,tx,slots,lods,teams,{fine=true,prev=null}={}){
    super(scene,H,bin,{...tx,hand:handAtlas(tx),hand_n:undefined},slots,lods,teams);this.H=H;this.keys={};this.prev=prev&&prev.S&&prev.keys?{S:prev.S,keys:prev.keys}:null;this.made=this.kept=0;
    for(const x of this.ms)if(x&&LEVELS.includes(x.l)){const hero=x.l==='hero',tailor=hero||fine&&x.l==='l0',m=x.m.material;patch(m,hero,false,tailor);patch(x.m.customDepthMaterial,hero,true);if(!hero){m.side=T.FrontSide;m.shadowSide=null;x.m.geometry.setIndex(lined(H[x.l]))}
      const go=m.onBeforeCompile;m.onBeforeCompile=(sh,rd)=>{go(sh,rd);tune(sh,hero)};const k=m.customProgramCacheKey();m.customProgramCacheKey=()=>'game-'+k}}
  /** build him into a slot. Returns what the Actor needs: size, skeleton and weights */
  fit(slot,c,lods=['l0','l1','l2']){const s=solved(c),key=meshKey(c);
    for(const l of lods){const t=this.S[l];if(!t)continue;const id=l+slot;if(this.keys[id]===key)continue;const d=t.image.data,n=this.len(l),was=this.prev&&this.prev.S[l];
      if(was&&this.prev.keys[id]===key){d.set(was.image.data.subarray(slot*n,slot*n+n),slot*n);this.kept++}else{sculpt(this.H,l,s,c,d,slot);this.made++}
      this.keys[id]=key;t.needsUpdate=true}
    return s}
  len(l){const o=this.H[l];return Math.ceil(o.n/2048)*2048*4}
  done(){this.prev=null}
  /** send only the pieces these men wear. own: looking out of his eyes, so nothing above the collar */
  trim(cs,own){const G=this.G.hero;if(!G)return;const L=(Array.isArray(cs)?cs:[cs]).map(c=>{const h=hiddenParts(c);for(const[b,p]of[[GEAR.forearm,19],[GEAR.coach,21],[GEAR.roll,25]])if(c.kit&b)h.delete(p);if(c.brace){if(!(c.kit&GEAR.braceL))h.add(15);if(!(c.kit&GEAR.braceR))h.add(16)}if(own)for(const p of[4,5,6,10,13,14,24,25,26,27])h.add(p);return h});
    const h=new Set([...L[0]].filter(p=>L.every(x=>x.has(p))));selectParts(G,this.H.hero,null,h)}
  word(i,s){this.name(WORD+i,String(s||'').toUpperCase().slice(0,14))}
}
/** the glass visor, clips and bumper, for close inspection only */
export const fittings=(scene,c,sol)=>{const b=new Body(1,sol.size,sol.sk),d=headDetail(scene,c,b);return{update(a){b.P=a.b.P;b.W=a.b.W;d.update()},dispose(){d.dispose()}}};
export {positions};
