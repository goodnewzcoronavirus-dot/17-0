// The goal line: over the plane before he is down is a touchdown, whatever the tackle does afterwards. Runs the game's own updateTackle.
import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const src=readFileSync(new URL('../../game.js',import.meta.url),'utf8'),fn=src.match(/const across=[\s\S]*?\nfunction updateTackle\(dt\)\{[\s\S]*?\n\}\n/)[0];
/** a tackle played out at 60 steps a second. ball and down say, for each step, where the tip of the ball is and whether he is on the ground */
function tackle(type,x,ball,down){const c={x,y:20,vx:6,vy:0},d={x:x+.5,y:20},out=[],G={nose:x,tk:{type,c,d,t:0,dur:.8,vx:6,vy:0,ox:.5,oy:0,ffv:1}};
  const go=vm.runInNewContext(fn+';updateTackle',{G,Math,m3On:()=>true,endPlay:(k,x)=>{out.push([k,x])},nm:()=>'',fxDust(){},fxStars(){},shake(){}});
  for(let i=0;i<90&&!out.length;i++){go(1/60);G.nose=ball(i/60);if(down(i/60))G.tk.down=1}return{kind:out[0][0],spot:Math.min(99,Math.max(1,Math.round(out[0][1]-10)))}}
const TYPES=['drive','form','bighit','ankle','wrap','undercut','drag','shoestring'];
for(const t of TYPES){
  test(`${t}: the ball breaks the plane as he falls, then he is down: touchdown`,()=>assert.equal(tackle(t,108.5,s=>109+s*5,s=>s>.35).kind,'td'));
  test(`${t}: down short, then he slides over the line: short`,()=>{const r=tackle(t,107,s=>108+s*5,s=>s>.3);assert.equal(r.kind,'tackle');assert.ok(r.spot<=99)});
  test(`${t}: never gets there: short`,()=>assert.equal(tackle(t,106,s=>Math.min(109.9,107+s*4),s=>s>.5).kind,'tackle'))}
