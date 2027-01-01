// One continuously advancing stride clock for both directions and both cameras.
// All world distances are metres. Facing +Z, the athlete's left is +X.
import { R, sample, blend, getQ, setQ, newPose } from '../src3d/rig.js'
import { cl, sm, mix, damp, angD, sub, qft, qrot, qax, qeuler, qmul, qslerp } from '../src3d/m.js'

const tau = Math.PI * 2
const xAxis = [1, 0, 0], yAxis = [0, 1, 0], neutral = [0, 0, 0, 1]
const names = ['idle', 'ready', 'walk', 'jog', 'run', 'sprint', 'shuffle', 'back']
const weights = () => Object.fromEntries(names.map(key => [key, 0]))
const windowed = (u, a, b, c, d) => sm(a, b, u) * sm(d, c, u)

// Blend the contact plan in body space, then pin/solve exactly once in world
// space. This keeps action transitions on the same rig and supports either side.
function shapeStep(f, w, x, z, angle, clearance, pitch, plant, release) {
  f.localX = mix(f.localX, x, w)
  f.localZ = mix(f.localZ, z, w)
  f.direction = mix(f.direction, angle, w)
  f.clearance = mix(f.clearance, clearance, w)
  f.pitch = mix(f.pitch, pitch, w)
  f.toePitch = mix(f.toePitch, pitch * (1 - release), w)
  f.roll = mix(f.roll, release, w)
  f.hold = mix(f.hold, release, w)
  f.contact = mix(f.contact, plant, w)
}

function shoe(b, side, sign) {
  const i = R.ix
  const hip = i['thigh' + side], knee = i['shin' + side], ankle = i['foot' + side]
  // Body.ik uses common bind axes. Precompute the shape-specific correction.
  const fit = (a, c) => qft(sub(b.J[c], b.J[a]), sub(R.J[1][c], R.J[1][a]))
  return {
    sign, side, hip, knee, ankle, toe: i['toe' + side],
    pivot: sub(b.J[i['toe' + side]], b.J[ankle]),
    thighFit: fit(hip, knee), shinFit: fit(knee, ankle),
    target: [0, 0, 0], contact: 0, locked: false, dx: 0, dz: 0, angle: 0,
  }
}

// Heel stud, rear forefoot, pivot stud and articulated toe tip, measured
// on the packed cleat. Keep the shoe rolling on its studs during push-off.
function sole(pitch, toe, pivot) {
  const c = Math.cos(pitch), s = Math.sin(pitch)
  const front = -pivot[1] * c + pivot[2] * s
  return Math.max(0.0896 * c - 0.0596 * s, 0.0896 * c + 0.14 * s,
    front + 0.0364 * Math.cos(toe) + 0.017 * Math.sin(toe),
    front + 0.015 * Math.cos(toe) + 0.085 * Math.sin(toe))
}

export class Gait {
  constructor(body, c) {
    this.b = body
    this.leg = body.lg * body.size
    this.width = cl((c.wt - 185) / 140, 0, 1)
    this.pose = newPose()
    this.temp = newPose()
    this.feet = { L: shoe(body, 'L', 1), R: shoe(body, 'R', -1) }
    this.weights = weights()
    this.goals = weights()
    this.reset()
  }

  reset() {
    this.fresh = true
    this.phase = 0.18
    this.time = this.drive = this.bank = this.load = this.turn = 0
    this.forward = this.across = this.motion = this.speed = 0
    for (const f of [this.feet.L, this.feet.R]) {
      f.contact = f.angle = f.dx = f.dz = f.release = 0
      f.locked = false
    }
  }

  update(s, k, dt) {
    this.time += dt
    const sn = this.sn = Math.sin(s.yaw), cs = this.cs = Math.cos(s.yaw)
    // A hard obstacle can zero the controller velocity in one update. Let
    // the airborne leg carry through that impact into the recovery step.
    const v = this.speed = Math.max(s.speed, this.speed - 36 * dt), leg = this.leg
    const fade = this.fresh ? 1 : damp(3 / k.transition, dt)
    const pressure = this.fresh ? 1 : damp(12, dt)
    const ax = s.ax * cs - s.az * sn, az = s.ax * sn + s.az * cs
    this.drive = mix(this.drive, cl(az * 0.024, -0.19, 0.255), pressure)
    this.bank = mix(this.bank, cl(ax * 0.024, -0.31, 0.31), pressure)
    this.load = mix(this.load, cl(Math.hypot(ax, az) / 13 + (s.brake ? 0.35 : 0), 0, 1), pressure)
    this.turn = mix(this.turn, cl(s.turnRate, -6, 6), fade)
    const pivot = sm(0.38, 2.8, Math.abs(this.turn)) * sm(1.3, 0, v)
    const effort = Math.max(sm(0.02, 0.72, v), pivot)
    this.motion = mix(this.motion, effort, fade)
    this.forward = mix(this.forward, s.forward / Math.max(v, 0.32), fade)
    this.across = mix(this.across, s.lateral / Math.max(v, 0.32), fade)
    const lateral = sm(0.19, 0.97, Math.abs(this.across))
    const reverse = sm(0.05, 0.65, -this.forward) * (1 - lateral)
    const walkJog = sm(1.5, 3.3, v)
    const jogRun = sm(3.3, cl(s.top * 0.8, 3.55, 5.9), v)
    const sprint = sm(Math.max(3.6, s.top * 0.61), Math.max(s.top, 4.2), v)
    const g = this.goals, w = this.weights
    const traveling = effort * (1 - pivot)
    const straight = traveling * (1 - reverse - lateral)
    g.idle = s.ready ? 0 : (1 - effort)
    g.ready = 1 - traveling - g.idle
    g.walk = straight * (1 - walkJog)
    g.jog = straight * walkJog * (1 - jogRun)
    g.run = straight * walkJog * jogRun * (1 - sprint)
    g.sprint = straight * walkJog * jogRun * sprint
    g.shuffle = traveling * lateral
    g.back = traveling * reverse
    for (const key of names) w[key] = mix(w[key], g[key], fade)

    // A stance is limited by leg reach. Extra distance at speed is covered
    // in flight instead of cranking up playback or stretching the skeleton.
    const factor = s.cadence / (k.stride * s.stride * Math.sqrt(leg))
    const rhythm = mix(0.56 + 0.245 * Math.min(v, 2) + 0.17 * Math.max(v - 2, 0),
      0.78 + 0.30 * v, lateral + reverse)
    this.hz = cl((rhythm + 0.7 * pivot + this.load * 0.14) * factor, 0.4, 2.62)
    this.stride = v / this.hz
    const span = leg * (0.86 - 0.35 * lateral - 0.12 * reverse - 0.12 * this.load)
    // Lateral stance is shorter because neither foot can pass through
    // the other. Even in a diagonal cut leave room for both cleat widths.
    const fast = w.jog + w.run + w.sprint
    const base = 0.106 - fast * 0.032 + 0.06 * w.back + 0.11 * w.ready
    const side = Math.abs(this.across)
    const spread = Math.min(0.271, 0.074 + side * (0.5 - 0.3 * side))
    this.widthNow = mix(0.211 + this.width * 0.026,
      Math.max(base, spread) + 0.036 * this.load + this.width * 0.016, this.motion)
    const margin = Math.min(this.widthNow - 0.069, 0.481 - this.widthNow)
    const room = this.b.size * margin / Math.max(Math.abs(this.across) * 0.548, 0.005)
    this.duty = cl(Math.min(span, room) / Math.max(0.01, this.stride), 0.12, 0.565 - 0.1 * pivot)
    if (this.motion > 0.001) this.phase = (this.phase + this.hz * dt) % 1
    else this.phase = 0.18
    // Retime the entire fake around the foot that's actually arriving.
    // Keep the recorded strike at frame 4 and the exit at frame 25.
    this.duel = s.duel?.engaged ? s.duel : null
    const hitAt=.16*(s.tune?.plantTime ?? 1)
    this.cutTime = s.t < hitAt ? .16*s.t/hitAt : .16+.84*(s.t-hitAt)/(1-hitAt)
    if (this.duel && s.action === 'juke') {
      const strike = this.duel.plant ?? .16
      this.cutTime = s.t < strike ? .16 * s.t / strike : .16 + .84 * (s.t - strike) / (1 - strike)
    }
    this.cut = s.action === 'juke' ? windowed(this.cutTime, 0, 0.16, 0.66, 1) : 0
    this.jump = s.action === 'hurdle' ? windowed(s.t, 0, 0.105, 0.835, 1) : 0
    this.spin = s.action === 'spin' ? windowed(s.t, 0, 0.11, 0.89, 1) : 0
    this.stagger = s.action === 'stumble' ? windowed(s.t, 0, 0.23, 0.48, 1) : 0
    this.trunk(s, k)
    this.place(this.feet.L, s, k)
    this.place(this.feet.R, s, k)
    this.solveLeg(this.feet.L)
    this.solveLeg(this.feet.R)
    this.arm('L', 1, s)
    this.arm('R', -1, s)
    this.fresh = false
  }

  trunk(s, k) {
    const b = this.b, w = this.weights, p = this.pose
    const wave = tau * this.phase
    const sway = Math.sin(this.time * 1.63), breath = Math.cos(this.time * 2.32)
    let total = 0
    for (const key of names) {
      const weight = w[key]
      if (weight < 1e-5) continue
      // Avoid the walk-away at the end of idle and the crossover in shufA/B.
      // The ready recording provides a better balanced lateral guard.
      let clip = key, frame = 32 * this.phase
      if (key === 'idle') frame = 21 + 4 * sway
      else if (key === 'ready' || key === 'shuffle') {
        clip = 'ready'
        frame = 26 + 3 * sway
      } else if (key === 'back') frame += 14
      sample(total ? this.temp : p, clip, frame)
      if (total) blend(p, this.temp, weight / (total + weight))
      total += weight
    }
    // Sell the false lane with the shoulder before the wide foot strikes.
    // The pelvis stays loaded through that plant and rises into the exit.
    const cutTime = this.cutTime
    const force = this.duel ? 1 + .35 * ((this.duel.width ?? 1) - 1) : 1
    const feint = this.cut ? s.side * force * windowed(cutTime, 0, 0.139, 0.153, this.duel ? .42 : .348) : 0
    const push = this.cut ? s.side * force * windowed(cutTime, 0.16, this.duel ? .44 : .37, 0.5, 0.81) : 0
    const sink = this.cut ? windowed(cutTime, 0, 0.215, 0.26, 0.62) : 0
    const catchLoad = this.cut ? windowed(cutTime, 0.39, 0.548, 0.58, 0.84) : 0
    if (this.cut) blend(p, sample(this.temp, s.side > 0 ? 'jukeA' : 'jukeB', cutTime * 25), this.cut * 0.69)
    const tuck = this.jump ? windowed(s.air, 0, 0.31, 0.56, 0.95) * (s.tune?.hurdleTuck ?? 1) : 0
    const compress = this.jump ? windowed(s.t, 0, 0.056, 0.073, 0.16) +
      windowed(s.t, 0.815, 0.9, 0.92, 1) : 0
    const fast = w.jog + w.run + w.sprint
    const guard = w.ready + w.shuffle + w.back
    const stride = w.walk + fast - w.back
    const twist = mix(Math.cos(wave + 0.3 * fast) * stride, s.side, this.jump)
    const lean = s.lean * k.lean
    const drop = s.tune?.jukeDrop ?? 1, dip = s.tune?.spinDip ?? 1
    const stumble = s.tune?.stumbleDepth ?? 1
    const drive = (0.14 * w.jog + 0.19 * w.run + 0.285 * w.sprint) * (s.tune?.runDrive ?? 1)
    const pitch = (0.05 * w.walk + drive +
      0.25 * guard + 0.04 * w.ready + this.drive + 0.085 * this.load + 0.16 * tuck + 0.17 * compress) * lean
    const bank = (this.bank * (1 - 0.8 * this.cut) +
      (0.46 * push - 0.34 * feint) * (s.tune?.jukeLean ?? 1)) * lean
    const facing = 0.32 * this.across * this.forward + this.turn * 0.023 + 0.34 * push - 0.26 * feint
    // Preserve recorded shoulder rhythm and hip roll but remove the source
    // performers' persistent off-axis gaze and asymmetrical torso biases.
    const hips = qeuler(pitch * 0.36, facing - 0.105 * twist, -bank * 0.42)
    setQ(p, 0, qslerp(hips, getQ(p, 0), 0.2 * (1 - w.idle)))
    const spine = qeuler(pitch * 0.56 + breath * 0.01,
      -0.56 * facing + 0.13 * twist, -bank * 0.5)
    setQ(p, R.ci.spine1, qslerp(spine, getQ(p, R.ci.spine1), 0.17))
    setQ(p, R.ci.spine2, qslerp(neutral, getQ(p, R.ci.spine2), 0.58))
    setQ(p, R.ci.chest, qslerp(qeuler(0, 0.065 * twist, 0), getQ(p, R.ci.chest), 0.62))
    setQ(p, R.ci.neck, qeuler(-pitch * 0.43, -0.25 * facing, bank * 0.32))
    setQ(p, R.ci.head, qeuler(-pitch * 0.5 + 0.04, -0.1 * twist, bank * 0.34))
    if (this.cut) {
      const fold = (0.195 * sink + 0.078 * catchLoad) * drop
      const turn = 0.12 * push - 0.16 * feint
      setQ(p, R.ci.spine1, qmul(qeuler(fold, turn, 0), getQ(p, R.ci.spine1)))
      setQ(p, R.ci.neck, qmul(qeuler(-0.8 * fold, -turn, 0), getQ(p, R.ci.neck)))
    }
    if (this.spin) {
      const lead = s.side * this.spin
      const unwind = 1 - 1.45 * sm(0.42, 0.89, s.t)
      setQ(p, R.ci.spine1, qmul(qeuler(0.115 * this.spin * dip, 0.24 * lead * unwind, -0.08 * lead), getQ(p, R.ci.spine1)))
      setQ(p, R.ci.neck, qmul(qax(yAxis, lead * 0.32), getQ(p, R.ci.neck)))
    }
    if (this.stagger) {
      const catchStep = s.side * this.stagger
      const fold = this.stagger * (0.39 - 0.48 * sm(0.31, 0.84, s.t)) * stumble
      setQ(p, R.ci.spine1, qmul(qeuler(fold, -0.19 * catchStep, -0.2 * catchStep), getQ(p, R.ci.spine1)))
      setQ(p, R.ci.neck, qmul(qeuler(-0.26 * fold, 0.12 * catchStep, 0.08 * catchStep), getQ(p, R.ci.neck)))
    }
    if (s.action === 'stiff') {
      // Drive the free shoulder forward and shield the ball behind it.
      // The possession layer solves the elbow and hand against this frame.
      const reach = windowed(s.t, 0, 0.3, 0.58, 1)
      const turn = s.side * reach
      const turnJoint = (j, q) => setQ(p, j, qmul(q, getQ(p, j)))
      turnJoint(R.ci.spine1, qeuler(0.082 * reach, -0.12 * turn, -0.069 * turn))
      turnJoint(R.ci.spine2, qax(yAxis, -0.124 * turn))
      turnJoint(R.ci.chest, qax(yAxis, -0.078 * turn))
      turnJoint(s.side > 0 ? R.ci.clavL : R.ci.clavR, qax(yAxis, -0.155 * turn))
      turnJoint(R.ci.neck, qax(yAxis, 0.223 * turn))
    }

    const cycle = -Math.cos(2 * (wave - Math.PI * this.duty))
    const rise = 0.963 * w.idle + 0.825 * w.ready + 0.924 * w.walk +
      0.92 * fast + 0.851 * w.back + 0.813 * w.shuffle +
      cycle * (0.037 * fast + 0.019 * (w.back + w.shuffle) - 0.012 * w.walk)
    p.r[0] = 0.009 * sway * w.idle + 0.021 * sway * w.ready + 0.09 * bank +
      Math.sin(wave) * (0.026 * w.walk + 0.01 * fast + 0.023 * w.back + 0.019 * w.shuffle)
    p.r[1] = R.leg[1] * (rise - 0.061 * this.load + 0.004 * breath * (w.ready + w.idle) + 0.0896 / b.lg)
    p.r[0] += 0.076 * push - 0.113 * feint
    // Target fitted leg compression instead of stacking a fixed drop on
    // top of a crouched shuffle or the controller's braking response.
    const load = R.leg[1] * (0.655 + .18 * (1 - drop) + 0.0896 / b.lg)
    p.r[1] = mix(p.r[1], load, sink)
    p.r[1] = mix(p.r[1], load + 0.065 * R.leg[1], catchLoad)
    // Ballistic height belongs to the controller. Remove gait bounce in
    // flight and bend through the pelvis on load and landing.
    p.r[1] = mix(p.r[1], R.leg[1] * (0.94 + 0.0896 / b.lg), this.jump) - 0.12 * compress
    if (this.spin) {
      const bob = -Math.cos(tau * (s.t - 0.17) / 0.22)
      p.r[1] = mix(p.r[1], R.leg[1] * (0.83 + .09 * (1 - dip) + 0.03 * bob + 0.0896 / b.lg), this.spin)
    }
    if (this.stagger) {
      p.r[0] += 0.074 * this.stagger * s.side
      p.r[1] -= 0.125 * this.stagger * stumble
    }
    p.r[2] = -0.1 - 0.063 * guard + 0.155 * this.drive
    b.fk(p, s.x, s.y, s.z, s.yaw)
  }

  place(f, s, k) {
    const { sign, target } = f
    const b = this.b, z = b.size, w = this.weights, m = this.motion
    const phase = (this.phase + (sign < 0 ? 0.5 : 0)) % 1
    const d = this.duty, stride = this.stride
    const q = cl((phase - d) / (1 - d), 0, 1)
    const stance = Math.min(phase / d, 1)
    const lift = Math.sin(Math.PI * q)
    const fast = w.jog + w.run + w.sprint
    const width = this.widthNow
    // Cubic return with a recovery arc. The extra term has zero slope at
    // both endpoints, keeping the same ground speed at touchdown/toe-off.
    // Hold the heel back through recovery, then unfold under the rising knee.
    const recovery = fast * (q * (1 - q)) ** 2 * (2.4 - 6.5 * q)
    const travel = (0.452 * d - phase + q * q * (3 - 2 * q) + recovery) * stride
    f.localX = sign * cl(width * z + sign * travel * this.across, 0.068 * z, 0.486 * z)
    f.localZ = (1 - m) * sign * 0.069 * z + travel * this.forward +
      z * (0.06 * w.back + 0.023 * sign * w.shuffle - 0.31 * this.drive)
    f.direction = sign * (0.17 - 0.11 * fast - 0.074 * w.walk) + this.across * this.forward * 0.6
    const takeoff = 0.66 * w.walk + 0.85 * fast + 0.18 * w.shuffle
    const land = -0.245 * w.walk - 0.04 * fast + 0.34 * w.back
    f.pitch = q === 0
      ? land * sm(0.22, 0, stance) + takeoff * sm(0.55, 1.08, stance)
      : mix(takeoff * sm(0.55, 1.08, 1), land, sm(0.39, 0.94, q)) + lift * (0.28 * w.walk + 0.45 * fast)
    f.toePitch = f.pitch * (f.pitch < 0 ? 1 : sm(0, 0.24, q) * sm(1, 0.74, q))
    f.roll = sm(0.44, 0.14, q) + sm(0.87, 0.99, q)
    const height = 0.069 * m + 0.128 * w.jog + 0.218 * w.run + 0.263 * w.sprint +
      0.048 * w.back + 0.036 * w.shuffle
    f.clearance = this.leg * height * lift ** 1.65 * (1 + fast * 0.27 * Math.cos(Math.PI * q))
    f.contact = m < 0.005 ? 1 : 1 - sm(0, 0.09, q) * sm(1, 0.91, q)
    f.hold = sm(0.39, 0, q)
    if (this.cut) this.juke(f, s)
    if (this.jump) this.hurdle(f, s)
    if (this.spin) this.spinStep(f, s)
    if (this.stagger) this.brace(f, s)
    const { localX, localZ, pitch, toePitch: toe } = f
    const x = s.x + localX * this.cs + localZ * this.sn
    const worldZ = s.z + localZ * this.cs - localX * this.sn
    const angle = s.yaw + f.direction
    const contact = f.contact >= 1
    if (contact && !f.locked) {
      f.x = x
      f.z = worldZ
      f.yaw = angle
    }
    if (contact) {
      const dx = f.x - x, dz = f.z - worldZ
      const cap = (0.079 + m * 0.13 + this.spin * 0.1 + this.cut * 0.22) * z
      const scale = Math.min(1, cap / (Math.hypot(dx, dz) || 1))
      f.dx = dx * scale
      f.dz = dz * scale
      f.angle = cl(angD(angle, f.yaw), -0.42, 0.42)
    }
    f.locked = contact
    // Once released, an anchor must never pull the next approach back
    // towards the previous touchdown, including during a blended action.
    f.release = contact ? 1 : Math.min(f.hold, f.release)
    const lock = k.ik * f.release
    const yaw = angle + f.angle * lock
    const pivot = z * ((1 - Math.cos(pitch)) * (pitch > 0 ? f.pivot[2] : -0.0596) +
      Math.sin(pitch) * (pitch > 0 ? -f.pivot[1] : 0.0896)) * f.roll
    target[0] = x + f.dx * lock + pivot * Math.sin(yaw)
    target[1] = s.y + z * sole(pitch, toe, f.pivot) + f.clearance
    target[2] = worldZ + f.dz * lock + pivot * Math.cos(yaw)
    // A plant held in world space can drift past the other leg as the
    // pelvis turns over it. Draw the recovering foot back under the hips.
    const span = sign * ((target[0] - s.x) * this.cs - (target[2] - s.z) * this.sn)
    const outer = (0.5 + 0.17 * this.cut - 0.125 * lift * (1 - this.cut - this.spin)) * z
    const correction = sign * (cl(span, 0.058 * z, outer) - span)
    target[0] += correction * this.cs
    target[2] -= correction * this.sn
    f.yawNow = yaw
  }

  juke(f, s) {
    // Strike with the outside foot under the feint, release off its toe,
    // then receive the cut on the inside foot as the shoulders unwind.
    const outside = f.sign !== s.side
    const t = this.cutTime, p = t - (outside ? 0.16 : 0.485)
    const d = this.duel
    const seconds = d ? (d.duration ?? .54) * (1 - (d.plant ?? .16)) / .84 : .54 * s.recovery * (s.tune?.jukeTime ?? 1)
    // At sprint speed, shorten support and lead the hips by half a
    // stance. Keep the same world anchor as the hips drive past it.
    const stride = s.speed * seconds / this.leg
    const plantScale = s.tune?.jukePlant ?? 1
    const support = (d ? cl(.48 / Math.max(stride, .1), .056, .09) : .126) *
      (1 - .32 * Math.max(0, plantScale - 1))
    const catchStep = outside ? windowed(t, 0.649, 0.737, 0.79, 0.855) : 0
    const duration = outside ? support : Math.min(.098, support)
    const plant = windowed(p, -0.055, 0, duration, duration + 0.05) + catchStep
    const hold = windowed(p, -0.16, 0, duration, duration + 0.145) +
      (outside ? windowed(t, 0.615, 0.737, 0.79, 0.92) : 0)
    const roll = sm(0.038, duration + 0.055, p)
    const reload = sm(0.235, 0.62, p)
    const span = (outside ? 0.352 : 0.34) * (d ? .66 + .34 * (d.width ?? 1) : 1) + .09 * (plantScale - 1)
    const x = f.sign * (0.112 + span * windowed(p, -0.265, -0.015, 0.075, 0.32))
    const drift = cl(s.forward * seconds / this.leg, 0.7, 4.7)
    const z = mix(0.068 * drift, -0.41, sm(0, 0.24, p)) + 0.68 * reload - 0.58 * sm(0, -0.33, p)
      - 0.64 * sm(0.72, 0.895, t) * Number(outside)
    const height = 0.15 * sm(0, -0.16, p) + 0.21 * windowed(p, duration, 0.32, 0.35, 0.577)
    const pitch = 0.6 * sm(-0.045, -0.265, p) + 0.79 * roll * (1 - reload) * plantScale
    const weight = outside ? windowed(t, 0, 0.16, 0.79, 1) : this.cut
    const aim = d ? cl((d.angle ?? 0) * .28, -.19, .19) * sm(.58, .21, t) : 0
    shapeStep(f, weight, x * this.b.size, z * this.leg, f.sign * 0.14 * plantScale + s.side * 0.19 + aim,
      this.leg * height, pitch, plant, hold)
  }

  hurdle(f, s) {
    // Drive the lead knee first, then fold the trail heel up and out. Bring
    // the lead foot back under the hip for the first step after touchdown.
    const { air, t } = s
    const lead = f.sign === s.side
    const tuck = s.tune?.hurdleTuck ?? 1
    const fold = windowed(air, 0.025, 0.38, 0.56, 0.99) * tuck
    if (lead) {
      const reach = windowed(air, 0, 0.49, 0.62, 1) * (s.tune?.hurdleReach ?? 1)
      const landing = cl((t - 0.835) * 0.84 * s.recovery * (s.tune?.hurdleTime ?? 1) * s.forward, -0.13, 0.69 * this.leg)
      const plant = windowed(t, 0.79, 0.835, 0.89, 0.94)
      const hold = windowed(t, 0.74, 0.835, 0.89, 0.97)
      const height = 0.125 * sm(1, 0.6, air) + 0.31 * windowed(air, 0, 0.26, 0.45, 0.98) * tuck
      const pitch = 0.25 * sm(0.4, 0, air) - 0.15 * reach + 0.47 * sm(0.87, 0.95, t)
      shapeStep(f, windowed(t, 0, 0.15, 0.89, 1),
        f.sign * 0.118 * this.b.size, (0.255 + 0.22 * reach) * this.leg - landing,
        f.sign * 0.07, this.leg * height, pitch, plant, hold)
    } else {
      const plant = windowed(t, 0, 0.072, 0.105, 0.128)
      const hold = windowed(t, 0, 0.072, 0.105, 0.23)
      const height = 0.398 * fold + 0.113 * sm(0, 0.41, air)
      const pitch = 0.61 * sm(0.025, 0.12, t) + 0.37 * fold
      const behind = mix(-0.1, -0.38, sm(0.035, 0.185, t)) + 0.205 * sm(0.37, 0.93, air)
      shapeStep(f, windowed(t, 0, 0.072, 0.765, 0.99),
        f.sign * (0.134 + 0.145 * fold) * this.b.size, behind * this.leg,
        f.sign * (0.1 + 0.28 * fold), this.leg * height, pitch, plant, hold)
    }
    if (s.y > 0) f.contact = 0
  }

  spinStep(f, s) {
    // Four alternating pivots. Predict the centre of each stance in world
    // space, including translation, then project it back into today's yaw.
    // A side-on pivot needs a shorter stance to avoid crossing the legs.
    const d = this.duel
    const shift = d ? .012 - .026 * (d.urgency ?? .5) : 0
    const first = (f.sign === s.side ? 0.17 : 0.39) + shift
    const mid = first + 0.44 * Math.round((s.t - first) / 0.44)
    const offset = s.t - mid
    const turn = s.side * tau * (sm(0.045, 0.945, mid) - sm(0.045, 0.945, s.t))
    const side = Math.cos(turn) * s.lateral - Math.sin(turn) * s.forward
    const cross = Math.max(Math.abs(side), d ? Math.abs(s.lateral) : 0) / Math.max(s.speed, 1)
    const seconds = d?.duration ?? 0.74 * s.recovery * (s.tune?.spinTime ?? 1)
    const pivot = s.tune?.spinPivot ?? 1
    const half = cl((0.32 - 0.17 * cross) * this.leg / Math.max(0.01, seconds * s.speed),
      d ? .022 : .03, d ? .068 - .026 * cross : .084) * (1 - .32 * Math.max(0, 1 - pivot))
    const swing = sm(half, 0.198, Math.abs(offset))
    const extra = d ? .065 * ((d.width ?? 1) - 1) - .03 * f.sign * Math.sin(d.angle ?? 0) : 0
    const span = f.sign * (0.174 + 0.11 * cross + (mid > 0.75 ? 0.043 : 0) + extra + .05 * (pivot - 1)) * this.b.size
    const dt = seconds * cl(-offset, -half - 0.018, half + 0.018)
    const x = span * Math.cos(turn) + s.lateral * dt
    const z = -span * Math.sin(turn) + s.forward * dt
    const heel = sm(-half, half, offset)
    const plant = sm(half + 0.024, half, Math.abs(offset))
    const release = 1 - sm(half, half + 0.09, Math.abs(offset))
    shapeStep(f, this.spin,
      mix(x, f.sign * this.b.size * 0.16, swing), mix(z, -0.13 * this.leg, swing),
      cl(turn, -0.54, 0.54) * (1 - swing) + 0.1 * f.sign,
      this.leg * 0.165 * swing, mix(0.1 + 0.34 * heel * pivot, 0.62, swing), plant, release)
  }

  brace(f, s) {
    // Step toward the rebound normal, keep the other leg under the load,
    // then push back into the moving stride without restarting its clock.
    const lead = f.sign === s.side
    const phase = s.t - (lead ? 0.25 : 0.55)
    const seconds = 0.49 * s.recovery * (s.tune?.stumbleTime ?? 1)
    const stop = cl(0.56 * this.leg / Math.max(0.1, s.speed * seconds), 0.11, 0.22)
    const plant = windowed(phase, -0.08, 0, stop, stop + 0.07)
    const held = windowed(phase, -0.14, 0, stop, stop + 0.18)
    const behind = sm(0, -0.27, phase)
    const push = sm(stop, stop + 0.23, phase)
    const span = lead ? 0.31 : 0.195
    const z = this.leg * (0.215 - 0.365 * behind) - s.forward * seconds * cl(phase, 0, stop)
    const height = this.leg * (0.119 * behind + 0.135 * push)
    const weight = lead ? this.stagger : windowed(s.t, 0, 0.29, 0.66, 1)
    shapeStep(f, weight, f.sign * span * this.b.size, z, f.sign * 0.185,
      height, 0.42 * behind + 0.55 * push, plant, held)
  }

  solveLeg(f) {
    const { side, hip, knee, ankle, toe, target, yawNow } = f
    const b = this.b, h = b.P[hip]
    const dx = target[0] - h[0], dz = target[2] - h[2], dy = target[1] - h[1]
    // Keep a few degrees of knee flexion at full extension. On an abrupt
    // redirect, give up horizontal reach before sacrificing ground contact.
    const room = Math.sqrt(Math.max(0, (0.993 * this.leg) ** 2 - dy * dy))
    const length = Math.hypot(dx, dz)
    if (length > room) {
      target[0] = h[0] + dx * room / length
      target[2] = h[2] + dz * room / length
    }
    const bend = yawNow + f.sign * (0.037 + this.load * 0.087)
    b.ik('leg', side, target, 1, [Math.cos(bend), 0, -Math.sin(bend)])
    b.W[hip] = qmul(b.W[hip], f.thighFit)
    b.W[knee] = qmul(b.W[knee], f.shinFit)
    const flat = qax(yAxis, yawNow)
    b.W[ankle] = qmul(flat, qax(xAxis, f.pitch))
    b.W[toe] = qmul(flat, qax(xAxis, f.toePitch))
    b.leg(side)
  }

  arm(side, sign, s) {
    const w = this.weights, b = this.b, i = R.ix
    const shoulder = i['ua' + side], elbow = i['fa' + side], hand = i['hand' + side]
    const fast = w.jog + w.run + w.sprint
    let pump = -sign * Math.cos(tau * this.phase + 0.25 + 0.62 * fast)
    if (this.cut) pump = mix(pump, sign * s.side * Math.cos((this.cutTime - 0.08) * 9.5), this.cut)
    if (this.jump) pump = mix(pump, sign * s.side * (-0.92 + 1.36 * sm(0.45, 1, s.air)), this.jump)
    const guard = w.shuffle + w.ready
    const amplitude = 0.32 * w.walk +
      (0.56 * w.jog + 0.77 * w.run + 0.98 * w.sprint) * (s.tune?.runDrive ?? 1) - 0.41 * w.back
    const drive = pump * amplitude - 0.29 * fast - 0.13 * w.back + 0.08 * guard
    const bend = 0.34 * w.idle + 0.51 * w.walk + 1.57 * fast + 1.32 * (guard + w.back) + 0.24 * pump * amplitude
    const swing = mix(mix(drive, 0.11 - 0.14 * sign * s.side, this.spin),
      0.29 + 0.45 * sign * s.side, this.stagger)
    const flex = mix(mix(bend, 1.66, this.spin), 0.68, this.stagger)
    const out = 0.24 + 0.36 * w.shuffle + 0.11 * this.load + 0.08 * this.width + 0.34 * this.cut + 0.26 * this.jump
    const spread = sign * mix(mix(out, 0.23, this.spin), 0.89, this.stagger)
    const basis = qax(yAxis, s.yaw)
    const point = (joint, child, angle, out) => {
      const dir = qrot(basis, [out, -Math.cos(angle), Math.sin(angle)])
      const shift = qft(sub(b.P[child], b.P[joint]), dir)
      const delta = qslerp(neutral, shift, 0.8 + 0.12 * w.idle)
      b.W[joint] = qmul(delta, b.W[joint])
      return delta
    }
    point(shoulder, elbow, swing, spread)
    const cross = fast * sm(-0.25, 0.82, pump)
    const forearm = point(elbow, hand, swing + flex, sign * mix(0.13 - 0.49 * cross - 0.22 * guard, -0.4, this.spin))
    b.W[hand] = qmul(forearm, b.W[hand])
    b.arm(side)
    b.grip(side, 0.29 + 0.28 * fast, 0.26 + 0.19 * fast, 0.027)
  }
}
