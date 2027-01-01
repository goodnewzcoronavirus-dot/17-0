import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { shapeInit, shapeTex } from '../../src3d/shape.js'
import { rigInit } from '../../src3d/rig.js'
import { generate, initial, normalize, resolve, positions, preset, bounds, attributes } from '../profile.js'
import { sculpt } from '../anatomy.js'

const read=name=>readFileSync(new URL('../../r/'+name,import.meta.url))
const H=JSON.parse(read('body.json'))
shapeInit(H,read('body.bin').buffer,JSON.parse(read('tape.json')))
rigInit(H,JSON.parse(read('move.json')),read('move.bin').buffer)
test('seed, profile and serialized round trip are stable',()=>{
  const names=new Set()
  for(let i=0;i<1200;i++){
    const original=generate(i)
    const imported=normalize(JSON.parse(JSON.stringify(original)))
    assert.deepEqual(generate(String(i)),original)
    assert.deepEqual(imported,original)
    assert.equal(attributes(imported,0).length,32)
    const [lo,hi]=bounds(imported.ht)
    assert.ok(imported.wt>=lo&&imported.wt<=hi)
    names.add(imported.pos)
  }
  assert.equal(names.size,9)
})
test('invalid configurations fail safely and extreme measurements are constrained',()=>{
  for(const invalid of [{pos:'unknown'},{mask:'none'},{version:2},{primary:'red'},{tone:Infinity},{ht:NaN}])
    assert.throws(()=>normalize({...initial,...invalid}))
  const a=normalize({...initial,wt:900,ht:68,frame:900,muscle:-2})
  assert.equal(a.frame,1);assert.equal(a.muscle,0);assert.equal(a.wt,bounds(a.ht)[1])
})
test('mass distribution, inset distances, shape atlas and skeleton vary deterministically',()=>{
  const rows=Object.keys(positions).map(pos=>resolve({...initial,...preset(pos)}))
  const [line,back,corner]=['OL','RB','CB'].map(pos=>rows[Object.keys(positions).indexOf(pos)])
  assert.ok(line.goal.waist>corner.goal.waist*1.32)
  assert.ok(back.goal.thigh>corner.goal.thigh*1.09)
  assert.notEqual(resolve({...initial,ht:80}).sk.leg,resolve({...initial,ht:69}).sk.leg)
  const out={}
  for(const lod of ['hero','l0','l1','l2'])out[lod]=shapeTex(lod,2).image.data
  for(let i=0;i<90;i++){
    const c=generate('stress-'+i)
    if(i%3===0)Object.assign(c,{ht:i%2?66:82,wt:i%2?375:155,forearm:1,arms:i%2?1:-1,waist:1,frame:-1,armL:-1,legL:1,neck:-1,plate:true,brace:true,wrist:true})
    const a=normalize(c), result=resolve(a)
    for(const lod of Object.keys(out)){
      const points=sculpt(H,lod,result,a,out[lod],1)
      assert.ok(points.every(Number.isFinite))
      if(i===0){
        sculpt(H,lod,result,a,out[lod],0)
        assert.deepEqual(out[lod].subarray(0,out[lod].length/2),out[lod].subarray(out[lod].length/2))
      }
    }
  }
})
