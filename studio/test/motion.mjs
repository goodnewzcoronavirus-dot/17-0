import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Body, rigInit, R } from '../../src3d/rig.js'
import { lodInfo, rd, shapeInit, TW } from '../../src3d/shape.js'
import { len, sub } from '../../src3d/m.js'
import { initial, normalize, positions, preset, resolve } from '../profile.js'
import { sculpt } from '../anatomy.js'
import { duration, pose } from '../motion.js'

const read = file => readFileSync(new URL('../../r/' + file, import.meta.url))
const json = name => JSON.parse(read(name + '.json'))
const bin = name => new Uint8Array(read(name + '.bin')).buffer
const H = json('body')
shapeInit(H, bin('body'), json('tape'))
rigInit(H, json('move'), bin('move'))
const clips = ['Idle', 'Run', 'Sprint', 'Catch', 'Throw']
const parts = rd(H.hero.pt), indices = rd(H.hero.si), weights = rd(H.hero.sw)
const shoe = []
for (let i = 0; i < H.hero.n; i++) if ([3, 8].includes(parts[4 * i + 3])) shoe.push(4 * i)

// CPU equivalent of the vertex shader's skinning for actual shoe and stud
// vertices. Ankle location alone would miss foot roll and toe intersections.
function floor(data, matrices) {
  let lowest = Infinity
  for (const i of shoe) {
    const x = data[i] * 1.6 / 32767
    const y = data[i + 1] * 1.6 / 32767 + 0.82
    const z = data[i + 2] * 1.6 / 32767
    let h = 0
    for (let k = i; k < i + 4 && weights[k]; k++) {
      const p = 12 * indices[k] + 4
      h += weights[k] * (matrices[p] * x + matrices[p + 1] * y + matrices[p + 2] * z + matrices[p + 3])
    }
    lowest = Math.min(lowest, h / 255)
  }
  return lowest
}

test('seek, phase offset and looping give the same 56 skin transforms', () => {
  const sol = resolve(initial), b = new Body(1, sol.size, sol.sk)
  assert.equal(b.m.length, 56 * 12)
  for (const name of clips) {
    const d = duration(name)
    assert.ok(d > 0 && Number.isFinite(d))
    assert.equal(pose(b, name, d / 4), 0.25)
    const atQuarter = b.m.slice()
    pose(b, name, d * 0.81)
    assert.notDeepEqual(b.m, atQuarter)
    pose(b, name, d / 8, d / 8)
    assert.deepEqual(b.m, atQuarter)
    pose(b, name, d)
    const end = b.m.slice()
    pose(b, name, 0)
    assert.deepEqual(b.m, end)
    pose(b, name, d - 1e-7)
    assert.ok(b.m.every((v, i) => Math.abs(v - end[i]) < 0.0001), name + ' wrap')
  }
})

const builds = Object.keys(positions).map(pos => ({ ...initial, ...preset(pos) }))
for (const sign of [-1, 1]) {
  builds.push(normalize({
    ...initial, ht: sign > 0 ? 82 : 66, wt: sign > 0 ? 375 : 155,
    armL: sign, legL: -sign, torso: sign, frame: -sign, legs: sign, face: sign,
  }))
}

test('all positions and two extreme builds retain joint lengths, glove clearance and cleat contact', () => {
  const data = new Int16Array(lodInfo('hero').rows * TW * 4)
  for (const c of builds) {
    const sol = resolve(c), b = new Body(1, sol.size, sol.sk)
    sculpt(H, 'hero', sol, c, data)
    const rest = b.J.map((p, i) => i && len(sub(p, b.J[R.par[i]])) * b.size)
    for (const name of clips) {
      const stride = name === 'Run' || name === 'Sprint'
      const contacts = [Infinity, Infinity]
      let highest = -Infinity
      for (let k = 0; k < 48; k++) {
        const tag = [c.pos, c.ht, name, k].join(' ')
        const t = pose(b, name, duration(name) * k / 48)
        assert.ok(t >= 0 && t < 1 && b.m.every(Number.isFinite), tag)
        for (let j = 1; j < R.NB; j++) {
          const length = len(sub(b.P[j], b.P[R.par[j]]))
          assert.ok(Math.abs(length - rest[j]) < 1e-5, tag + ' ' + R.name[j])
        }
        assert.ok(len(sub(b.P[R.ix.middle1L], b.P[R.ix.middle1R])) > 0.1, tag + ' knuckles')
        const h = floor(data, b.m)
        highest = Math.max(highest, h)
        const half = k >= 24 ? 1 : 0
        contacts[half] = Math.min(contacts[half], h)
        assert.ok(h > -0.004 && (stride || h < 0.004), tag + ' ground ' + h)
        if (name === 'Idle') for (const j of [R.ix.footL, R.ix.footR]) {
          assert.ok(Math.abs(b.P[j][1] - 0.0896 * b.size) < 0.0001, tag + ' ankle')
        }
      }
      if (stride) assert.ok(highest > 0.02 && Math.max(...contacts) < 0.006, c.pos + ' ' + name + ' stride')
    }
  }
})
