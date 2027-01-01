// A seekable viewer for 17&0's existing joint tracks. Never step the gameplay Actor,
// or two players on opposite sides of a comparison would diverge after scrubbing.
import { R, sample, blend, getQ, setQ, newPose } from '../src3d/rig.js'
import { add, sub, mad, len, dot, qrot, qax, qmul, qslerp, qft, sm, mix, cl } from '../src3d/m.js'

const resetTime = { catch: 0.38, throw: 0.45 }
const identity = [0, 0, 0, 1]
const side = s => s === 'L' ? 1 : -1
const poses = new WeakMap()

/** Length in seconds, including the blend back to frame zero for a one-shot. */
export function duration(name) {
  const key = name.toLowerCase()
  if (key === 'idle') return 4.6
  const clip = R.M[key]
  return clip.T ? clip.n / clip.fps : (clip.n - 1) / clip.fps + resetTime[key]
}

// Body.ik uses the shared neutral bind directions. Rotating those to the
// morphed axes preserves its bend plane and avoids a drift at the ankle.
function fitChain(b, first, second, end) {
  for (const [a, c] of [[first, second], [second, end]]) {
    const local = sub(b.J[c], b.J[a])
    const original = sub(R.J[1][c], R.J[1][a])
    b.W[a] = qmul(b.W[a], qft(local, original))
  }
}

function rest(b, p, u) {
  const phase = u * Math.PI * 2
  const sway = Math.sin(phase)
  const breath = Math.cos(phase)
  // A quiet section of the recording. The second half of the full clip
  // turns the subject away from the inspection camera and takes a step.
  sample(p, 'idle', 21 + 5 * sway)
  for (const [joint, weight] of [
    ['hips', 0.09], ['spine1', 0.55], ['spine2', 0.58],
    ['chest', 0.5], ['neck', 0.32], ['head', 0.4],
  ]) {
    const i = R.ci[joint]
    setQ(p, i, qslerp(identity, getQ(p, i), weight))
  }
  const i = R.ci.chest
  setQ(p, i, qmul(qax([1, 0, 0], -0.015 + 0.012 * breath), getQ(p, i)))
  setQ(p, R.ci.head, qmul(qax([1, 0, 0], 0.078), getQ(p, R.ci.head)))
  p.r[0] = 0.008 * sway
  p.r[1] = R.leg[1] + 0.066 * R.leg[1] / b.lg
  p.r[2] = -0.087
  b.fk(p, 0, 0, 0, 0)
  const ix = R.ix, z = b.size
  const frame = cl(b.J[ix.uaL][0] - 0.175, -0.01, 0.055)
  for (const s of 'LR') {
    const sign = side(s)
    const thigh = ix['thigh' + s], knee = ix['shin' + s], foot = ix['foot' + s], toe = ix['toe' + s]
    const angle = sign * 0.17 - 0.03
    // 84.1 mm ankle height in bind space + 5.5 mm of studs.
    const ankle = [sign * (0.191 + frame * 0.48) * z, 0.0896 * z, (0.088 * sign + 0.026) * z]
    b.ik('leg', s, ankle, 1, [Math.cos(angle), 0, -Math.sin(angle)])
    fitChain(b, thigh, knee, foot)
    b.W[foot] = b.W[toe] = qax([0, 1, 0], angle)
    b.leg(s)

    const shoulder = ix['ua' + s], elbow = ix['fa' + s], wrist = ix['hand' + s]
    const reach = (len(sub(b.J[elbow], b.J[shoulder])) + len(sub(b.J[wrist], b.J[elbow]))) * z
    // Even short arms on a narrow frame must clear the outer thigh guards.
    const span = reach * (0.967 + breath * 0.003)
    const dx = Math.max((0.321 + 0.005 * sign * sway) * z - sign * b.P[shoulder][0], span * 0.224)
    const dz = span * (0.115 + sign * (0.042 + sway * 0.009))
    const dy = Math.sqrt(Math.max(0, span * span - dx * dx - dz * dz))
    const target = add(b.P[shoulder], [sign * dx, -dy, dz])
    const palm = b.handQ(s, [0.109 * sign, -1, 0.19], [-sign, 0, 0.39])
    b.ik('arm', s, target, 1, [-1, 0, -sign * 0.14], palm)
    fitChain(b, shoulder, elbow, wrist)
    b.arm(s)
    b.grip(s, [0.24, 0.28, 0.32, 0.37], 0.19, 0.002)
  }
}

// Support points under the heel, forefoot and articulated tip of the actual
// cleat, in metres relative to the corresponding joints.
const sole = [
  [-0.031, -0.0896, -0.06], [0.031, -0.0896, -0.06],
  [-0.058, -0.0896, 0.138], [0.058, -0.0896, 0.138],
]
const toeBox = [
  [-0.057, -0.037, 0.016], [0.057, -0.037, 0.016],
  [-0.026, -0.034, 0.05], [0.026, -0.034, 0.05],
  [-0.046, -0.015, 0.07], [0.046, -0.015, 0.07],
  [-0.009, -0.015, 0.085], [0.009, -0.015, 0.085],
]
function clearance(b, joint, samples) {
  let y = Infinity
  for (const v of samples) y = Math.min(y, qrot(b.W[joint], v)[1])
  return b.P[joint][1] + y * b.size
}

function support(b, s) {
  const f = R.ix['foot' + s], t = R.ix['toe' + s]
  // The retargeted clips roll a foot onto the outside edge even in stance.
  // Reduce that roll near contact while retaining the ankle's pitch and yaw.
  const forward = qrot(b.W[f], [0, 0, 1])
  const contact = sm(0.27, 0.14, b.P[f][1] / b.size) * sm(0.9, 0.65, Math.abs(forward[1]))
  if (contact > 0) {
    const swing = qft(qrot(b.W[f], [1, 0, 0]), [forward[2], 0, -forward[0]])
    const roll = qslerp(identity, swing, 0.8 * contact)
    b.W[f] = qmul(roll, b.W[f])
    b.W[t] = qmul(roll, b.W[t])
    b.leg(s)
  }
  // Forward studs span the two joints. Include their actual packed weights.
  const x = side(s) * 0.053
  const rear = b.P[f][1] + qrot(b.W[f], [x, -0.0896, 0.144])[1] * b.size
  const front = b.P[t][1] + qrot(b.W[t], [x + 0.003 * side(s), -0.0384, -0.025])[1] * b.size
  return Math.min(clearance(b, f, sole), clearance(b, t, toeBox), mix(front, rear, 198 / 255))
}

// The two one-shot recordings bring the hands together around a prop.
// Allow room between the gloves when the player's arm span changes.
function separateHands(b) {
  const i = R.ix
  const knuckle = s => {
    const h = i['hand' + s]
    return mad(b.P[h], qrot(b.W[h], sub(b.J[i['middle1' + s]], b.J[h])), b.size)
  }
  const L = knuckle('L'), R_ = knuckle('R')
  const across = qrot(b.W[i.chest], [1, 0, 0])
  const difference = sub(L, R_)
  const near = sm(0.34, 0.17, len(difference) / b.size)
  if (!near) return
  const offset = 0.5 * near * cl(0.19 * b.size - dot(difference, across), 0, 0.29)
  for (const s of 'LR') {
    const span = sub(s === 'L' ? L : R_, b.P[i['ua' + s]])
    const swing = qft(span, mad(span, across, side(s) * offset))
    for (const bone of ['ua', 'fa', 'hand']) {
      const joint = i[bone + s]
      b.W[joint] = qmul(swing, b.W[joint])
    }
    b.arm(s)
  }
}

function action(b, p, start, key, u) {
  const clip = R.M[key]
  const f = u * duration(key) * clip.fps
  sample(p, key, f)
  let returnWeight = 0
  if (!clip.loop) {
    returnWeight = sm(0, resetTime[key], (f - (clip.n - 1)) / clip.fps)
    if (returnWeight > 0) blend(p, sample(start, key, 0), returnWeight)
    p.r[0] -= key === 'catch' ? 0.103 : -0.035
    p.r[2] -= key === 'catch' ? 0.039 : 0.128
  }
  b.fk(p, 0, 0, 0, 0)
  if (!clip.loop) separateHands(b)
  let floor = Infinity
  for (const s of 'LR') {
    floor = Math.min(floor, support(b, s))
    if (key === 'catch') {
      const closing = sm(14, 18, f) * (1 - sm(22, 26, f))
      b.grip(s, 0.08 + 0.36 * closing, 0.2 + 0.1 * closing, 0.14)
    } else if (key === 'throw') {
      const hold = s === 'R' ? 0.56 : 0.27
      const curl = mix(mix(hold, 0.1, sm(61, 65, f)), hold, returnWeight)
      b.grip(s, curl, curl * 0.88, 0.08)
    } else b.grip(s, 0.59, 0.43)
  }
  // A runner can have both feet off the ground. Keep the flight phase.
  const stride = key === 'sprint' ? 0.036 : 0.024
  const limit = ((0.0896 + stride) * b.lg / R.leg[1] - 0.0896) * b.size
  const shift = clip.loop ? Math.min(floor, limit) : floor
  for (const joint of R.cb) b.P[joint][1] -= shift
}

/**
 * Pose a game Body in place, facing +Z. Both time and offset are seconds.
 * Returns the normalized playhead within this loop. Call after rigInit.
 */
export function pose(body, name, seconds, offset = 0) {
  const key = name.toLowerCase()
  const t = (seconds + offset) / duration(key)
  const u = t - Math.floor(t)
  if (!poses.has(body)) poses.set(body, [newPose(), newPose()])
  const [p, start] = poses.get(body)
  if (key === 'idle') rest(body, p, u)
  else action(body, p, start, key, u)
  // Seeking must be independent of the previously displayed frame.
  body.fing.set(body.fT)
  body.finish()
  return u
}
