import * as T from 'three'
import { R } from '../src3d/rig.js'
import { add, sub, mul, mad, cross, len, nrm, lerp3, cl, sm, mix,
  frame, qrot, qmul, qax, qft, qslerp } from '../src3d/m.js'
import { makeBall } from '../src3d/ball.js'
import { reader, sdf } from '../src3d/hands.js'
import { asset } from './resources.js'

// Same packed ball and physical leather shader as the game. Resolve the five
// files individually so this loader also works with the offline data URLs.
export async function createCarry(scene) {
  const loader = new T.TextureLoader()
  const texture = async (name, tiled) => {
    const t = await loader.loadAsync(asset('h/' + name + '.webp'))
    if (tiled) t.wrapS = t.wrapT = T.RepeatWrapping
    t.anisotropy = 8
    return t
  }
  const [j, data, peb, hide, stamp] = await Promise.all([
    fetch(asset('h/ball.json')).then(r => r.json()),
    fetch(asset('h/ball.bin')).then(r => r.arrayBuffer()),
    texture('peb', true), texture('hide', true), texture('stamp')
  ])
  const read = reader(data), g = new T.BufferGeometry()
  const attr = (name, count, array) => g.setAttribute(name, new T.BufferAttribute(array, count))
  attr('position', 3, read(Int16Array, j.n * 3, j.ps / 32767))
  attr('normal', 3, read(Int16Array, j.n * 3, 1 / 32767))
  attr('uv', 2, read(Float32Array, j.n * 2))
  attr('sm', 2, read(Float32Array, j.n * 2))
  attr('kd', 1, read(Float32Array, j.n))
  g.setIndex(new T.BufferAttribute(read(Uint16Array, j.t * 3), 1))
  // The field lights already cast the athlete's shadow on this mesh. Keep
  // the game's extra close-up shadow pass outside its sampling frustum.
  const shadow = { rt: {depthTexture: null}, m: new T.Matrix4().makeScale(0,0,0).setPosition(2,2,2) }
  const {o, U} = makeBall({g, peb, hide, stamp}, shadow)
  o.name = 'Football'
  o.castShadow = true
  o.matrixAutoUpdate = true
  const carry = new Carry(o)
  // Body.finish resolves the individual finger joints after the IK pass.
  o.onBeforeRender = (rd,scene,camera) => (carry.bare&&!camera.layers.isEnabled(1)?carry.bare:carry).occlude(U.uOc.value)
  scene.add(o)
  return carry
}

const axis = [1, 0, 0], up = [0, 1, 0], identity = [0, 0, 0, 1]
const gap = ([x,y,z]) => sdf({x,y,z})

// The Body rig has different bind axes and finger lengths from the old
// first-person hands. Fit the 15 phalanges once per athlete against the
// actual ball profile. Ball X points toward the nose and Y through the laces.
function grip(b, side, sign, tuck = false) {
  const i = R.ix, start = side === 'L' ? 0 : 15
  const hand = i['hand' + side], middle = i['middle1' + side]
  const length = len(sub(b.J[middle], b.J[hand])) * b.size
  // The glove's inner surface lies ahead of the rig's knuckle joint.
  // Account for that gap as the arm-length slider moves the joints.
  // In a tuck the knuckles pass over the upper point. For a transfer
  // both palms settle farther down the side panels, clear of one another.
  const pad = .129 - length, tilt = tuck ? .584 : .243
  const c = Math.cos(tilt), s = Math.sin(tilt)
  const q = b.handQ(side, [c, 0, sign * s], [-s, 0, sign * c])
  const anchor = tuck ? [.124 - pad, 0, -.093 * sign] : [.08 - pad, 0, -.114 * sign]
  const p = sub(anchor, qrot(q, mul(sub(b.J[middle], b.J[hand]), b.size)))
  const curls = []
  for (let finger = 0; finger < 5; ++finger) {
    let rot = q, point
    for (let k = 0; k < 3; ++k) {
      const f = R.fing[start + 3 * finger + k]
      if (!k) point = mad(p, qrot(q, sub(b.J[f.b], b.J[hand])), b.size)
      const bone = k < 2 ? sub(b.J[f.b + 1], b.J[f.b])
        : sub(R.tips[1][finger + (sign < 0 ? 6 : 0)], R.J[1][f.b])
      const radius = (finger ? [.011, .008, .007] : [.011, .010, .009])[k]
      const offset = qrot(R['handF' + side], [pad * (.65 + .25 * k), .021, -sign * .008])
      let lo = -.32, hi = [1.12, 1.22, .81][k]
      for (let n = 0; n < 9; ++n) {
        const angle = (lo + hi) * .5
        const joint = qmul(rot, qax(f.ax, angle))
        const sample = add(point, qrot(joint, offset)), delta = mul(qrot(joint, bone), b.size)
        const d = Math.min(gap(mad(sample, delta, .5)), gap(add(sample, delta)))
        if (d < radius) hi = angle
        else lo = angle
      }
      curls.push(lo)
      rot = qmul(rot, qax(f.ax, lo))
      point = mad(point, qrot(rot, bone), b.size)
    }
  }
  return {p, q, curls, start}
}

function arm(b, side, sign) {
  const i = R.ix, shoulder = i['ua' + side], elbow = i['fa' + side], hand = i['hand' + side]
  // Body.ik solves in the shared bind pose. Undo the change of bind axes
  // from arm and shoulder sliders to put each morphed wrist on its target.
  const fit = (a, b1) => qft(sub(b.J[b1], b.J[a]), sub(R.J[1][b1], R.J[1][a]))
  return {
    side, sign, shoulder, elbow, hand, grip: grip(b, side, sign), tuck: grip(b, side, sign, true),
    upper: fit(shoulder, elbow), lower: fit(elbow, hand),
    reach: b.size * (len(sub(b.J[elbow], b.J[shoulder])) + len(sub(b.J[hand], b.J[elbow]))),
    press: qrot(R['handF' + side], [.071,.021,0]),
    palm: qrot(R['handF' + side], [.082, .044, -.009 * sign]),
  }
}

function solve(b, a, target, rotation, pole, weight) {
  const old = b.W[a.hand]
  b.ik('arm', a.side, target, weight, pole)
  b.W[a.hand] = qslerp(old, rotation, Math.min(1, weight * 1.12))
  b.W[a.shoulder] = qmul(b.W[a.shoulder], qslerp(identity, a.upper, weight))
  b.W[a.elbow] = qmul(b.W[a.elbow], qslerp(identity, a.lower, weight))
  b.arm(a.side)
}

export class Carry {
  constructor(mesh = null) {
    this.mesh = mesh
    this.targets = [null, null]
    this.reset()
  }
  fit(b, c, sol) {
    this.b = b
    this.arms = [arm(b, 'L', 1), arm(b, 'R', -1)]
    this.width = sol.tape.chestW * .0127 + .017
    const bulk = sm(38, 50, sol.tape.waist)
    this.depth = sol.tape.chest * .0054 - .015 - (c.base ? .013 : 0) + .007 * bulk
    this.bulk = bulk
    this.span = cl(this.arms[0].reach - .55, -.035, .095)
    this.reset()
  }
  reset() {
    this.palm = null
    this.steering = null
    this.position = null
    this.targets.fill(null)
    this.exchange = null
    this.rotation = identity
    if (this.mesh) this.mesh.visible = false
  }
  update(s, settings, dt) {
    this.palm = null
    this.targets.fill(null)
    if (s.carrySide) this.hold(s, settings, dt)
    else if (this.position) this.reset()
    // Never let a strike override the wrist supporting the ball.
    if (s.action === 'stiff' && s.side !== s.carrySide) this.strike(s, dt)
    else this.steering = null
  }
  hold(s, settings, dt) {
    // A switch passes through the same two-handed hold used for protection.
    // Both hands close before either can open. Reversals retrace this arc.
    const goal = s.protect && s.action !== 'stiff' ? .5 : s.carrySide > 0 ? 1 : 0
    const step = dt / ((.34 + settings.transition) * (s.tune?.swapTime ?? 1))
    if (this.exchange === null) this.exchange = goal
    this.exchange += cl(goal - this.exchange, -step, step)
    const t = this.exchange, side = sm(.5, 1, t) - sm(.5, 0, t)
    const paired = 1 - Math.abs(side)
    const b = this.b, chest = R.ix.chest, trunk = b.W[chest]
    const fast = sm(1, s.top, s.speed)
    const lift = s.action === 'hurdle' ? .064 * (s.tune?.hurdleBall ?? 1) * sm(.06, .35, s.t) * sm(.89, .61, s.t) : 0
    // Seat the lower point inside the elbow. The broad side stays pressed
    // to the breastplate as the upper point rises toward the sternum.
    const {span, bulk} = this
    const height = cl(s.tune?.tuckHeight ?? 1, .75, 1.25)
    const lateral = cl(s.tune?.tuckSide ?? 1, .75, 1.25)
    const angle = cl(s.tune?.tuckAngle ?? 1, .75, 1.25)
    const bounce = cl(s.tune?.tuckBob ?? 1, .75, 1.25)
    const pressure = cl(s.tune?.tuckPress ?? 1, .75, 1.25)
    // Small secondary motion follows the two foot strikes per stride.
    // Draw the ball in before impact and ease it back out on release.
    const phase = s.stridePhase ?? (s.travel ?? 0) / 4.1
    const contact = s.duel?.engaged || s.action === 'stiff' && s.reachTarget
    const brace = contact ? sm(.05, .24, s.t) * sm(.9, .56, s.t) : 0
    const press = pressure * Math.max(brace, sm(.27, .73, s.impact ?? 0))
    const bob = .005 * bounce * fast * Math.sin(4 * Math.PI * phase - .48) * (1 - .6 * press)
    const high = ((.052 + .012 * fast) * b.size - (.42 - .08 * fast) * span) * height + bob
    const width = this.width + .003 + .01 * bulk - .013 * fast
    const shift = width * (lateral - 1)
    // Follow the curve of the ribs rather than separating from the jersey.
    const ribs = .064 - .009 * bulk + .003 * fast * (1 - bulk) - .39 * shift
    const spin = s.action === 'spin' ? sm(.12,.32,s.t) * sm(1,.69,s.t) : 0
    const guardY = (-.04 + .03 * fast) * b.size + (s.ballcarrier ? .058 + .019*fast + .047*spin : 0)
    const guardZ = .093 + .003 * fast + (s.ballcarrier ? .079 + .026*fast + .038*spin : 0)
    const offset = [
      side * (width + shift - .009 * press),
      mix(high, guardY, paired) + lift + .013 * press,
      this.depth + mix(ribs, guardZ, paired) + .034 * paired * (1 - paired) - (.002 + .03 * paired) * press
    ]
    const p = this.position = add(b.P[chest], qrot(trunk, offset))
    const across = mix(.455 - .7 * span, .51 - .18 * span, fast)
    const rise = mix(.555 - .9 * span, .81 - .31 * span, fast) * angle
    const nose = [-side * across, mix(rise, .78 + .09 * fast, paired), mix(.71, .56, paired)]
    const q = this.rotation = qmul(trunk, frame(nose, up))
    if (this.mesh) {
      this.mesh.visible = true
      this.mesh.position.fromArray(p)
      this.mesh.quaternion.fromArray(q)
    }
    for (let n = 0; n < 2; ++n) {
      const a = this.arms[n], {sign, grip: g} = a
      const w = sm(0, .48, n ? 1 - t : t)
      if (w < .003) continue
      // Longer arms need some shoulder protraction to pin the back of
      // the ball with the biceps. Let it unwind before the hand releases.
      const roll = cl(2.95 * span + .16 * bulk, 0, .4) * sm(.48, .05, paired) * w
      if (roll > 0) {
        const clav = R.ix['clav' + a.side]
        b.W[clav] = qmul(b.W[clav], qax(up, -sign * roll))
        b.P[a.shoulder] = mad(b.P[clav], qrot(b.W[clav], sub(b.J[a.shoulder], b.J[clav])), b.size)
      }
      const wrap = mix(.52 - .7 * span, .61 - .5 * span, fast)
      const around = qmul(q, qax(axis, -sign * mix(wrap, .16, paired)))
      // Swing the receiving palm in a wide arc, aligning it with the leather
      // before closing the last few centimetres. Reverse on release.
      const approach = mad(lerp3(a.tuck.p, g.p, paired), [0, 0, -sign], .135 * (1 - w))
      const wrist = this.targets[n] = add(p, qrot(around, approach))
      const dir = sub(wrist, b.P[a.shoulder])
      const flare = mix(.37 + .066 * bulk + fast * (.03 - .024 * bulk), .53 - .105 * bulk, paired)
      const pole = nrm(cross(qrot(trunk, [sign * flare, -1, .08]), dir))
      solve(b, a, wrist, qmul(around, qslerp(a.tuck.q, g.q, paired)), pole, Math.min(1, 1.3 * w))
      b.spread[n] *= 1 - w
      for (let j = 0; j < 15; ++j) {
        const k = j + g.start
        const curl = mix(a.tuck.curls[j], g.curls[j], paired)
        b.fT[k] = mix(b.fT[k], curl, w)
        b.fing[k] = mix(b.fing[k], curl, w)
      }
    }
  }
  strike(s, dt) {
    const n = s.side > 0 ? 0 : 1, b = this.b, a = this.arms[n]
    const {sign} = a, shoulder = b.P[a.shoulder], yaw = qax(up, s.yaw)
    const free = s.carrySide ? sm(.5, .08, n ? 1 - this.exchange : this.exchange) : 1
    const w = sm(0, .19, s.t) * sm(1, .72, s.t) * free
    if (w < .003) return
    // Bring the hand up to guard, drive through the pad and recover. A
    // missed strike extends along the same line without stretching the arm.
    const duel=s.duel?.engaged
    const windTime = s.tune?.stiffWind ?? 1
    const thrust = duel?sm(.048,.195*windTime,s.t)*sm(.778,.602,s.t):sm(.12, .37*windTime, s.t) * sm(.89, .64, s.t)
    const guard = mad(shoulder, qrot(yaw, [sign * .106, -.205, .318]), b.size)
    const drive = qrot(yaw, [sign * .42, -.13, .9])
    const aim = s.reachTarget ? sub(s.reachTarget, shoulder) : drive
    const normal = duel ? s.duel.normal : nrm([aim[0], 0, aim[2]])
    const fingers = qrot(yaw, [sign * .14, 1, -.12])
    const push = b.handQ(a.side, fingers, normal)
    const wind = b.handQ(a.side, qrot(yaw, [sign * .24, .8, .58]), drive)
    const delta = s.reachTarget ? sub(aim, qrot(push, duel?a.press:a.palm)) : mul(drive, a.reach)
    const span = mul(nrm(delta), cl(len(delta), .21, .994 * a.reach))
    // Aim can enter or leave the pad's cone in one physics tick. Ease the
    // change in shoulder space so a sprint never drags the arm behind it.
    const aimed = !!s.reachTarget
    const last = this.steering
    if (!last || last.sign !== sign || last.t > s.t) {
      this.steering = {sign, aimed, from: span, start: push, elapsed: 1}
    } else if (last.aimed !== aimed) {
      this.steering = {sign, aimed, from: last.span, start: last.push, elapsed: 0}
    }
    const path = this.steering
    path.elapsed += dt
    path.t = s.t
    const ratio = sm(0, aimed ? .095 : .145, path.elapsed)
    path.span = lerp3(path.from, span, ratio)
    path.push = qslerp(path.start, push, ratio)
    const rot = qslerp(wind, path.push, thrust)
    const end = add(shoulder, path.span)
    const wrist = this.targets[n] = lerp3(guard, end, thrust)
    const pole = nrm(cross(qrot(yaw, [sign * .71, -1, -.24]), sub(wrist, shoulder)))
    solve(b, a, wrist, rot, pole, w)
    // The fingers already have a small natural curl in the neutral pose.
    const start = a.grip.start
    for (let i = 0; i < 15; ++i) {
      const j = start + i
      const open = i < 3 ? -.105 : [-.24, -.095, -.06][i % 3]
      b.fT[j] = mix(b.fT[j], open, w)
    }
    b.spread[n] = mix(b.spread[n], .045, w)
    this.palm = add(b.P[a.hand], qrot(b.W[a.hand], duel?a.press:a.palm))
  }
  occlude(spheres) {
    let n = 0
    const b = this.b
    for (const a of this.arms) {
      for (let j = 0; j < 15; ++j) {
        const i = R.fing[j + a.grip.start].b
        const p = j % 3 === 2 ? b.P[i] : lerp3(b.P[i], b.P[i + 1], .54)
        spheres[n++].set(...p, .011)
      }
      const p = b.P[a.hand], end = b.P[R.ix['middle1' + a.side]]
      spheres[n++].set(...lerp3(p, end, .66), .033)
      spheres[n++].set(...lerp3(p, end, .27), .028)
    }
  }
}
