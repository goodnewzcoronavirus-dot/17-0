// The replay must never squash anybody: halfway between two pictures a limb is as thick as in either of them, whatever the frame rate was.
import test from 'node:test';import assert from 'node:assert/strict';
import {R,Body} from '../../src3d/rig.js';import {Tape} from '../../src3d/director.js';import {qax} from '../../src3d/m.js';
test('a fast arm keeps its thickness on the tape, and the tape keeps real time',()=>{
  R.NB=4;R.ix={head:1,footL:2,footR:3,uaL:-1,uaR:-1};R.J=[[],Array.from({length:4},()=>[0,1,0])];R.leg=[1,1];
  const b=new Body(1,1.03),a={b,yaw:0},q={x:0,y:0,z:0,w:1,set(){return this},slerp(){return this}},t=new Tape(R,1,2);
  let T=0;const pose=s=>{for(let i=0;i<4;i++){b.W[i]=qax([1,0,0],s*40);b.P[i]=[s*8,1,0]}};
  for(let i=0;i<60;i++){const dt=[.014,.025,.017,.033][i%4];T+=dt;pose(T);t.rec(dt,[a],[T*8,1,0],q)}
  const span=t.secs,t0=T-span,ball=[0,0,0];assert.ok(span>.9);
  for(let s=0;s<span;s+=.0037){t.show(s,[a],ball,q);const m=b.m,o=12;for(const r of[0,4,8])assert.ok(Math.abs(Math.hypot(m[o+r],m[o+r+1],m[o+r+2])-1.03)<1e-4);assert.ok(Math.abs(ball[0]-(t0+s)*8)<.01,'the ball is where it was');assert.ok(Math.abs(b.P[0][0]-ball[0])<1e-3,'the ball stays with the man')}});
