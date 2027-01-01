import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Scene, ShaderLib } from 'three'
import { peopleMat, depthMat } from '../../src3d/people.js'
import { Body, R, rigInit } from '../../src3d/rig.js'
import { shapeInit, shapeTex, rd } from '../../src3d/shape.js'
import { headDetail, headShader, headDepth } from '../head.js'
import { sculpt } from '../anatomy.js'
import { pose } from '../motion.js'
import { initial, positions, preset, resolve } from '../profile.js'

const read = name => readFileSync(new URL('../../r/'+name, import.meta.url))
const json = name => JSON.parse(read(name))
const H = json('body.json')
shapeInit(H,read('body.bin').buffer,json('tape.json'))
rigInit(H,json('move.json'),read('move.bin').buffer)

test('head scaling keeps the fitted shell in its intended size range',()=>{
  const parts = rd(H.hero.pt), atlas = shapeTex('hero',1)
  for (const pos of Object.keys(positions)) {
    const c = {...initial,...preset(pos)}, sol = resolve(c)
    const p = sculpt(H,'hero',sol,c,atlas.image.data)
    let left = Infinity, right = -Infinity
    for (let i=0;i<H.hero.n;i++) if (parts[4*i+3]===4) {
      left = Math.min(left,p[3*i])
      right = Math.max(right,p[3*i])
    }
    const width = (right-left)*sol.size
    assert.ok(width>.22 && width<.25, pos+' shell width '+width)
  }
  atlas.dispose()
})

test('visor and fittings follow the posed head and dispose cleanly',()=>{
  const scene = new Scene(), sol = resolve(initial), b = new Body(1,sol.size,sol.sk)
  for (const mask of [0,1,2]) for (const visor of ['Off','Clear','Tinted','Dark']) {
    const detail = headDetail(scene,{...initial,mask,visor},b)
    pose(b,'throw',.78)
    detail.update()
    const group = scene.children[0]
    assert.deepEqual(group.position.toArray(),b.P[R.ix.head])
    assert.deepEqual(group.quaternion.toArray(),b.W[R.ix.head])
    assert.equal(group.children.length,visor==='Off'?1:2)
    for (const mesh of group.children) {
      for (const attr of Object.values(mesh.geometry.attributes)) assert.ok(attr.array.every(Number.isFinite))
    }
    detail.dispose()
    assert.equal(scene.children.length,0)
  }
})

test('colour and shadow passes select exactly one face mask',()=>{
  for (const hero of [true,false]) {
    const main = {...ShaderLib.standard,uniforms:{}}, depth = {...ShaderLib.depth,uniforms:{}}
    peopleMat({}, {}, hero, {}).onBeforeCompile(main)
    depthMat({},{}).onBeforeCompile(depth)
    headShader(main,hero)
    headDepth(depth,hero)
    for (const sh of [main,depth]) {
      assert.match(sh.vertexShader,/if\(part==5\.&&a4\.y>\.5\)return true/)
      assert.equal(sh.vertexShader.includes('if(part==7.)return true'),hero)
    }
  }
})
