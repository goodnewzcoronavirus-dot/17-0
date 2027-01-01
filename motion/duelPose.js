// The controller owns travel and the hand solver owns contact. Make the
// shoulder give ground, then throw the weight of the runner behind the palm.
import { R, getQ, setQ } from '../src3d/rig.js'
import { mix, sm, qeuler, qmul, qslerp, qinv, lerp3 } from '../src3d/m.js'

const stances = new WeakMap()

// An ankle holds its world position through the brace. Release around the
// forefoot studs, then blend the swing into the stride that's still running.
function step(gait, s, f, anchor, begin, plant, push, lift, end, width, reach, bridge = false) {
  const t = s.t
  if (t <= begin || t >= end) return anchor
  const size = gait.b.size, yaw = s.yaw + f.sign * .19
  const x = f.sign * width * size, z = reach * gait.leg
  if (!anchor) anchor = {
    x: s.x + gait.cs * x + gait.sn * z,
    z: s.z + gait.cs * z - gait.sn * x, yaw
  }
  // During the short step through, blend straight from the first anchor
  // to the second. Letting the running gait leak in here pops the ankle.
  const weight = sm(begin, plant, t) * (bridge ? 1 : sm(end, lift, t))
  const roll = sm(push, lift + .052, t) * .81
  const forward = (1 - Math.cos(roll)) * f.pivot[2] - Math.sin(roll) * f.pivot[1]
  const up = Math.sin(roll) * f.pivot[2] - Math.cos(roll) * f.pivot[1] + .0364
  const swing = t > lift ? (t - lift) / (end - lift) : 0
  const clear = .165 * Math.sin(Math.PI * swing) ** 2
  f.target = lerp3(f.target, [
    anchor.x + Math.sin(anchor.yaw) * forward * size,
    s.y + size * (Math.max(.0896, up) + clear),
    anchor.z + Math.cos(anchor.yaw) * forward * size
  ], weight)
  f.yawNow = mix(f.yawNow, anchor.yaw, weight)
  f.pitch = mix(f.pitch, roll, weight)
  f.toePitch *= 1 - weight
  return t >= plant ? anchor : null
}

export function duelPose(b, s, gait, dt) {
  if (s.action !== 'stiff' || !s.duel?.engaged) return
  const { t, side } = s
  const beat = (start, peak, hold, end) => sm(start, peak, t) * sm(end, hold, t)
  const weight = beat(0, .139, .684, .929) * mix(1,.78,sm(1,5,s.speed))
  if (!weight) return

  // Absorb the first hit through the hips, then extend while striding.
  const wind = beat(0, .074, .078, .169)
  const catchHit = beat(.074, .193, .201, .285)
  const brace = s.tune.stiffLoad * beat(.196, .285, .475, .575)
  const resist = beat(.281, .352, .36, .447)
  const load = beat(.345, .45, .47, .55)
  const drive = beat(.446, .548, .598, .718)
  const punch = s.tune.stiffDrive * beat(.486, .58, .595, .765)
  const finish = beat(.548, .65, .674, .9)
  const strain = brace * (Math.sin(69 * t) + .5 * Math.sin(104 * t))
  const p = gait.pose, j = R.ci
  const joint = (index, rotation) =>
    setQ(p, index, qslerp(getQ(p, index), rotation, weight))
  const height = .84 - .031 * wind - .036 * catchHit - .11 * brace +
    .03 * resist - .067 * load + .015 * drive - .064 * finish + .003 * strain
  const shift = -.022 * wind - .033 * catchHit - .017 * brace +
    .058 * load + .045 * drive - .056 * finish
  const surge = -.102 - .036 * wind + .024 * catchHit - .034 * brace +
    .02 * resist + .045 * drive - .015 * finish
  p.r[0] = mix(p.r[0], R.leg[1] * side * shift, weight)
  p.r[1] = mix(p.r[1], R.leg[1] * (height + .0896 / b.lg), weight)
  p.r[2] = mix(p.r[2], R.leg[1] * surge, weight)

  const hips = side * (.113 * wind + .088 * brace + .074 * load - .153 * drive)
  const yaw = side * (-.164 + .355 * wind - .148 * catchHit + .093 * brace -
    .094 * resist + .069 * load - .279 * punch + .013 * strain)
  const lean = .262 + (s.duel.low ? .179*drive*s.tune.stiffDrive : 0) + .031 * catchHit - .082 * brace + .058 * resist +
    .145 * punch + .163 * finish + .009 * strain
  const bank = side * (-.05 + .048 * wind - .057 * catchHit + .037 * brace -
    .059 * load - .102 * punch + .075 * finish)
  const pelvis = qeuler(.32 * lean, hips, bank * .32)
  const spine1 = qeuler(.43 * lean, .41 * (yaw - hips), bank * .33)
  const spine2 = qeuler(.18 * lean, .33 * (yaw - hips), bank * .23)
  const chest = qeuler(.07 * lean, .26 * (yaw - hips), bank * .12)
  joint(j.hips, pelvis)
  joint(j.spine1, spine1)
  joint(j.spine2, spine2)
  joint(j.chest, chest)
  const turn = -.081 + .195 * wind - .159 * catchHit + .115 * brace -
    .098 * resist - .208 * beat(.51, .589, .611, .756) + .025 * strain
  const shrug = .086 + .045 * catchHit + .083 * brace - .061 * punch - .12 * finish
  joint(side > 0 ? j.clavL : j.clavR, qeuler(0, side * turn, side * shrug))
  joint(side > 0 ? j.clavR : j.clavL, qeuler(0, .07 * side, .04 * side))

  // Look through the play while the chest twists underneath the helmet.
  const torso = qmul(qmul(pelvis, spine1), qmul(spine2, chest))
  const neck = qeuler(.45 * lean, .045 * side, bank * .35)
  joint(j.neck, qmul(qinv(torso), neck))
  joint(j.head, qeuler(.04 - .36 * lean + .17 * finish, .2 * side, -.28 * bank))
  b.fk(p, s.x, s.y, s.z, s.yaw)
  gait.arm('L', 1, s)
  gait.arm('R', -1, s)

  if(s.speed>2.3){
    // Keep the live contact anchors through a moving hand-off.
    gait.solveLeg(gait.feet.L)
    gait.solveLeg(gait.feet.R)
    return
  }
  let stance = stances.get(gait)
  if (!stance || stance.side !== side || t < stance.t || t - stance.t > dt + .05) {
    stance = { side }
    stances.set(gait, stance)
  }
  stance.t = t
  const lead = gait.feet[side > 0 ? 'R' : 'L']
  const rear = gait.feet[side > 0 ? 'L' : 'R']
  stance.front = step(gait, s, lead, stance.front, .075, .195, .39, .46, .568, .214, .21, true)
  stance.back = step(gait, s, rear, stance.back, .162, .312, .488, .577, .71, .26, -.144)
  stance.exit = step(gait, s, lead, stance.exit, .46, .568, .609, .659, .792, .158, .31)
  gait.solveLeg(lead)
  gait.solveLeg(rear)
}
