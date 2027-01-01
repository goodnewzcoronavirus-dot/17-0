import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {shapeInit,shapeTex,lodInfo,GEAR,rd} from '../../src3d/shape.js';import {rigInit,Body} from '../../src3d/rig.js';import {ROLE} from '../../src3d/dress.js';
import {athlete,recruit,pack,unpack,row,twin} from '../../src3d/athletes.js';import {resolve} from '../../studio/profile.js';import {sculpt,strands} from '../../studio/anatomy.js';
const read=n=>readFileSync(new URL('../../r/'+n,import.meta.url)),buf=n=>new Uint8Array(read(n)).buffer,H=JSON.parse(read('body.json'));
shapeInit(H,buf('body.bin'),JSON.parse(read('tape.json')));rigInit(H,JSON.parse(read('move.json')),buf('move.bin'));
const man=(i,role,x={})=>({name:'Test Man'+i,num:i%99+1,pos:ROLE[role],ht:69+i%11,skin:i%5,...x}),roles=Object.keys(ROLE);

test('the same roster line always gives the same man, and the saved record reads back exactly',()=>{
  for(let i=0;i<600;i++){const r=roles[i%roles.length],a=man(i,r),b=man(i,r);athlete(a,r);athlete(b,r);assert.equal(a.ath,b.ath);assert.equal(pack({...unpack(a.ath)}),a.ath);assert.ok(a.ath.length<190,a.ath);assert.equal(unpack(a.ath).ht,Math.min(82,Math.max(66,a.ht)))}});
test('he keeps his body through a save, a new name, a new number, a new team and ten years',()=>{
  for(const fc of[undefined,7,23]){const p=man(3,'WR1',{fc,age:22});const a=athlete(p,'WR1'),q=JSON.parse(JSON.stringify(p));Object.assign(q,{name:'Somebody Else',num:88,age:32,skin:p.skin});const b=athlete(q,'WR2');
    for(const k in a)if(!['name','num','beard'].includes(k))assert.deepEqual(b[k],a[k],k);assert.equal(b.num,88);if(fc===undefined)assert.equal(a.beard,b.beard)}});
test('roster height and weight are used, every position gets its own build, and a damaged record heals',()=>{
  const g={};for(const r of roles){const p=man(5,r,{ht:undefined,wt:undefined});const c=athlete(p,r);(g[c.pos]??=[]).push(c.wt)}assert.equal(Object.keys(g).length,9);
  const c=athlete(man(1,'LT',{ht:79,wt:331}),'LT');assert.equal(c.ht,79);assert.equal(c.wt,331);
  const p=man(2,'QB'),good=recruit(p,'QB');p.ath='1_broken';athlete(p,'QB');assert.equal(p.ath,good)});
test('gear picked in the locker shows, and a t-shirt day takes the pads off',()=>{
  const p=man(4,'QB'),c=athlete(p,'QB',{look:{gear:GEAR.coach|GEAR.visor|GEAR.towelB,mask:1,sleeveL:3,glove:2,locs:1,tattoo:3}}),a=row(c,resolve(c),{team:1,row:9,slot:4});
  assert.equal(c.hair,5);assert.equal(c.visor,'Dark');assert.ok(a[16]&GEAR.coach&&a[16]&GEAR.visor&&a[16]&GEAR.towelB);assert.deepEqual([a[0],a[14],a[17],a[19],a[28]],[1,9,1,4,3]);assert.equal(a.length,32);assert.ok(a.every(Number.isFinite));
  const t=athlete(p,'QB',{tee:true});assert.equal(t.helmet,false);assert.equal(t.plate,false);
  const b=twin(a,{team:0,row:30,num:55,tone:.2,seed:.5});assert.equal(b[1],55);assert.equal(b[19],a[19]);assert.equal(a[1],p.num)});
test('hair hangs in the same locks at every distance and stays near the head',()=>{
  const top=l=>{const pt=rd(H[l].pt),s=strands(H,l),m={26:0,27:0};for(let i=0;i<s.length;i++)if(m[pt[4*i+3]]!==undefined)m[pt[4*i+3]]=Math.max(m[pt[4*i+3]],s[i]);return m};
  for(const l of['hero','l0','l1','l2'])assert.deepEqual(top(l),{26:16,27:33},l);
  for(const hair of[5,6]){const c={...athlete(man(8,'CB1'),'CB1'),hair},sol=resolve(c);for(const l of['l0','l1','l2']){const P=sculpt(H,l,sol,c,shapeTex(l,1).image.data),pt=rd(H[l].pt);for(let i=0;i<pt.length/4;i++)if(pt[4*i+3]===21+hair)assert.ok(P[3*i+2]>-.42,l+' '+P[3*i+2])}}});
test('bodies, gear and joints stay finite for a full league',()=>{
  const out=shapeTex('l2',1).image.data;for(let i=0;i<220;i++){const r=roles[i%roles.length],c=athlete(man(i*7,r,{fc:i%3?undefined:i%35,age:21+i%16}),r),s=resolve(c);assert.ok(sculpt(H,'l2',s,c,out).every(Number.isFinite));const b=new Body(1,s.size,s.sk);assert.ok(b.J.flat().every(Number.isFinite))}});
