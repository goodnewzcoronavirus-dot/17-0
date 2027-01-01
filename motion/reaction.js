import { R, newPose, setQ } from '../src3d/rig.js'
import { add, sub, cl, sm, nrm, cross, lerp3, qax, qmul, qeuler, qrot, qft, qslerp } from '../src3d/m.js'

// The time axis is the runner's move, including its hit stop. Everything is
// seekable, including finger grips and the delayed rebound of each limb.
// Monotone cubic in/out tangents keep planted cleats still between keys.
function sample(keys, t) {
  let i = 0
  while (i < keys.length-2 && t > keys[i+1][0]) i++
  const a = keys[i], b = keys[i+1], p = keys[i-1], n = keys[i+2]
  const span = b[0]-a[0], u = cl((t-a[0])/span, 0, 1), h = u*u*(3-2*u)
  const tangent = (x,y) => x*y > 0 ? 2*x*y/(x+y) : 0
  return a.slice(1).map((v,k) => {
    const d = b[++k]-v
    const s = p ? tangent((v-p[k])*span/(a[0]-p[0]), d) : 0
    const e = n ? tangent(d, (n[k]-b[k])*span/(n[0]-b[0])) : 0
    return v+d*h+u*(1-u)*((1-u)*s-u*e)
  })
}

// Defender space. Forward is +Z, left is +X. A positive fake draws the
// defender left. Body keys are time, hip height, pitch, roll, twist, spinal
// flexion and rotation, then helmet pitch and turn relative to the pads.
const square = [0,.90,.25,0,0,.21,0,-.45,0]
const body = {
  juke: [
    square,
    [.19,.817,.35,-.15,.10,.20,.14,-.49,-.17],
    [.31,.851,.33,-.32,.25,.13,.08,-.37,-.53],
    [.43,.733,.18,-.48,.17,.09,-.36,-.27,-.63],
    [.55,.52,-.17,-.67,.20,.16,-.42,.03,-.49],
    [.68,.249,-.69,-.83,.43,.18,-.41,.38,-.41],
    [.75,.125,-1.21,-.64,.42,.12,-.13,.39,-.35],
    [.796,.152,-1.42,-.44,.50,.01,-.06,.14,-.31],
    [.85,.124,-1.45,-.40,.41,-.02,-.05,.08,-.26],
    [.91,.097,-1.49,-.32,.33,.02,-.08,.23,-.34],
    [1,.086,-1.52,-.26,.29,.01,-.10,.19,-.46],
  ],
  stiff: [
    square,
    [.125,.881,.32,0,-.08,.16,.06,-.45,.06],
    [.20,.868,.30,.03,-.10,.09,.06,-.38,.12],
    [.254,.854,.17,.07,-.13,.035,.12,-.38,.17],
    [.35,.881,.28,.04,-.14,.085,.10,-.30,.11],
    [.434,.875,.31,.07,-.12,.09,.13,-.36,.17],
    [.49,.861,.22,.06,-.10,.09,.11,-.25,.18],
    [.573,.799,-.43,.17,-.02,-.17,.14,-.15,.27],
    [.67,.584,-.96,.14,.11,-.12,.14,.15,.15],
    [.754,.274,-1.37,.13,.13,-.07,.03,.19,-.09],
    [.802,.046,-1.57,.12,.07,-.01,-.03,-.015,-.16],
    [.858,.105,-1.51,.10,-.03,.045,-.04,.25,-.31],
    [.935,.042,-1.575,.09,-.05,.005,-.065,.06,-.32],
    [1,.042,-1.55,.075,-.05,.015,-.08,.16,-.37],
  ],
  // Helmet contact: the linebacker gets under the runner, tries to lift
  // his head through the first shove, then pitches over the front knee.
  low: [
    square,
    [.096,.845,.48,-.038,-.057,.25,-.062,-.46,-.08],
    [.16,.791,.684,-.051,-.081,.186,-.061,-.34,-.12],
    [.21,.763,.727,-.032,-.105,.188,-.051,-.19,-.18],
    [.322,.833,.672,-.054,-.147,.135,-.021,-.26,-.13],
    [.412,.815,.683,-.028,-.124,.164,-.042,-.15,-.19],
    [.46,.784,.728,.016,-.107,.171,-.078,-.04,-.23],
    [.548,.731,1.153,.094,-.079,.178,-.133,.024,-.35],
    [.627,.587,1.508,.072,-.068,.069,-.097,-.118,-.53],
    [.712,.369,1.617,.035,-.046,.005,-.044,-.154,-.665],
    [.751,.302,1.546,.018,-.028,-.008,-.038,-.178,-.754],
    [.817,.356,1.521,.012,.026,-.028,-.029,-.277,-.71],
    [.89,.287,1.521,.017,.029,-.009,-.048,-.189,-.828],
    [.938,.303,1.517,.019,.034,-.016,-.029,-.226,-.87],
    [1,.286,1.513,.021,.031,-.022,-.016,-.222,-.91],
  ],
  spin: [
    square,
    [.149,.82,.46,-.09,.14,.19,.11,-.54,-.15],
    [.278,.764,.68,-.22,.18,.20,.14,-.55,-.22],
    [.41,.745,.86,-.25,.21,.16,-.15,-.55,-.43],
    [.52,.705,1.14,-.19,.17,.10,-.20,-.39,-.45],
    [.64,.61,1.45,-.10,.09,.065,-.19,-.28,-.53],
    [.743,.442,1.68,-.06,.035,.03,-.10,-.22,-.63],
    [.812,.307,1.565,-.05,.02,-.018,-.07,-.22,-.76],
    [.87,.329,1.56,-.04,-.02,-.024,-.05,-.32,-.78],
    [.936,.288,1.524,-.03,-.04,-.018,-.04,-.27,-.84],
    [1,.289,1.52,-.03,-.04,-.03,-.05,-.30,-.87],
  ],
}

// Wrist targets relative to each shoulder. Distance out, elevation and
// reach, then finger flexion. Each side is choreographed independently.
const guard = [0,.16,-.30,.32,.30]
const wrists = {
  low: [
    [guard,[.165,.192,-.266,.387,.126],[.258,.121,-.305,.416,.278],
      [.369,.043,-.238,.412,.483],[.465,-.056,-.234,.429,.602],
      [.559,.126,-.364,.325,.188],[.667,.261,-.315,.285,.062],
      [.765,.329,-.082,.214,.069],[.864,.365,-.163,.156,.076],[1,.393,-.09,.104,.099]],
    [guard,[.151,.197,-.256,.375,.118],[.25,.105,-.199,.471,.231],
      [.385,.125,-.188,.415,.496],[.462,.063,-.182,.454,.533],
      [.57,.085,-.283,.418,.235],[.654,.142,-.202,.455,.076],
      [.752,.197,-.077,.438,.069],[.825,.18,-.163,.439,.07],[1,.164,-.147,.457,.108]],
  ],
  juke: [
    [guard,[.19,.265,-.17,.43,.12],[.33,.12,-.09,.51,.18],
      [.46,-.145,-.03,.46,.43],[.58,.29,.02,.31,.19],
      [.75,.45,-.09,.16,.07],[.85,.49,-.06,.07,.09],[1,.47,-.045,.11,.24]],
    [guard,[.20,.11,-.24,.41,.19],[.34,-.12,-.05,.48,.10],
      [.50,.29,.21,.41,.11],[.62,.38,.35,.115,.18],
      [.78,.385,.213,-.24,.12],[.906,.44,-.13,-.24,.10],[1,.48,-.14,-.155,.26]],
  ],
  stiff: [
    [guard,[.188,.14,-.092,.477,.145],[.273,.16,-.185,.32,.54],
      [.414,.108,-.227,.35,.69],[.49,.10,-.207,.37,.73],
      [.58,.215,.21,.454,.23],[.704,.365,.295,.167,.065],
      [.843,.507,-.094,-.13,.14],[.902,.485,.014,-.168,.17],[1,.474,-.089,-.135,.22]],
    [guard,[.18,.139,-.157,.447,.09],[.31,.242,-.182,.294,.45],
      [.438,.194,-.13,.391,.62],[.495,.209,-.112,.385,.53],
      [.576,.379,.028,.383,.195],[.67,.537,.052,.038,.099],
      [.797,.503,-.109,.166,.126],[.87,.465,.051,.195,.155],[1,.438,-.081,.204,.28]],
  ],
  spin: [
    [guard,[.169,.222,-.077,.455,.10],[.274,.075,.011,.516,.25],
      [.409,-.298,.02,.378,.63],[.502,-.187,-.068,.335,.71],
      [.64,.129,-.234,.359,.142],[.752,.219,-.162,.35,.045],
      [.836,.292,-.061,.342,.075],[1,.357,-.083,.283,.15]],
    [guard,[.187,.16,-.211,.423,.18],[.335,-.088,-.284,.398,.22],
      [.433,-.327,-.179,.321,.626],[.52,-.241,-.192,.295,.59],
      [.676,.08,-.18,.451,.076],[.82,.128,-.091,.473,.065],[1,.163,-.104,.449,.11]],
  ],
}

// Out, forward, shoe clearance, shoe pitch, toe-out and knee tracking.
// During the juke the inside cleat steps behind the plant before sliding.
const stance = [0,.354,.10,0,0,.16,.22]
const feet = {
  low: [
    [stance,[.156,.326,.264,0,.018,.219,.27],[.296,.371,.137,0,.051,.19,.227],
      [.425,.357,-.084,0,.164,.178,.218],[.51,.328,-.245,.006,.366,.121,.167],
      [.612,.274,-.591,.015,1.041,.14,.15],[.704,.258,-.765,.061,1.709,.15,.14]],
    [stance,[.142,.364,-.167,.006,.266,.22,.23],[.21,.341,-.25,0,.389,.174,.205],
      [.325,.306,-.431,0,.584,.156,.221],[.461,.322,-.512,.006,.73,.153,.16],
      [.562,.299,-.79,.039,1.168,.123,.136],[.63,.313,-.873,.076,1.599,.135,.146]],
  ],
  juke: [
    [stance,[.175,.448,.14,0,0,.24,.30],[.303,.127,.267,0,.01,.29,.32],
      [.435,-.164,.327,.053,.28,.19,.13],[.54,-.137,.573,.071,-.14,.28,.095],
      [.692,.033,.814,.101,-.65,.38,.14],[.822,.29,.89,.277,-.88,.27,.24],
      [.966,.393,.878,0,-1.24,.34,.30],[1,.40,.88,0,-1.22,.33,.30]],
    [stance,[.178,.348,.065,0,.05,.15,.24],[.32,.243,-.191,.052,.39,.18,.22],
      [.45,-.08,-.062,.019,.278,.21,.25],[.565,.23,.28,0,.015,.36,.34],
      [.721,.459,.698,.185,-.319,.46,.54],[.867,.558,.76,.261,-.77,.54,.56],
      [1,.553,.73,.03,-1.18,.56,.52]],
  ],
  stiff: [
    [stance,[.18,.397,.239,0,0,.24,.32],[.332,.38,.092,0,.101,.18,.27],
      [.489,.328,-.091,0,.21,.177,.20],[.578,.378,.281,0,-.06,.28,.31],
      [.714,.36,.735,.064,-.57,.33,.35],[.836,.287,.862,.143,-.81,.231,.27],
      [.968,.274,.903,0,-1.16,.255,.29],[1,.274,.905,0,-1.18,.267,.29]],
    [stance,[.188,.33,-.162,0,.276,.22,.25],[.31,.325,-.314,0,.328,.185,.27],
      [.405,.368,-.174,.065,.309,.203,.23],[.488,.387,.019,0,.047,.273,.28],
      [.59,.31,.442,.085,-.15,.17,.205],[.735,.218,.785,.241,-.48,.232,.27],
      [.861,.26,.727,.548,-.59,.31,.36],[1,.36,.832,.124,-1.02,.307,.34]],
  ],
  spin: [
    [stance,[.175,.323,.261,0,0,.19,.25],[.326,.267,.135,0,.12,.22,.26],
      [.466,.187,-.32,.011,.559,.123,.17],[.636,.191,-.741,.016,1.384,.073,.087],
      [.77,.255,-.855,.094,1.904,.15,.14],[1,.314,-.853,.051,2.25,.15,.145]],
    [stance,[.184,.368,-.173,.007,.281,.18,.215],[.313,.333,-.555,0,.61,.147,.17],
      [.475,.399,-.806,.054,1.24,.098,.14],[.61,.371,-.867,.193,1.841,.113,.14],
      [.795,.369,-.835,.169,2.035,.134,.15],[1,.335,-.803,.073,2.318,.156,.146]],
  ],
}

const X = [1,0,0], Y = [0,1,0], Z = [0,0,1]
function sole(pitch,locked) {
  // Support points measured on the sculpted heel, studs and toe box.
  const c = Math.cos(pitch), s = Math.sin(pitch)
  const base = Math.max(.08*c-.068*s, .084*c+.129*s, .069*c+.218*s,
    .035*c+.237*s, .077*c-.076*s, -.037*c)
  // In the standing stiff arm the cleats stay dug into the turf.
  return locked ? base : Math.max(base,.082*c+.175*s,.080*c+.205*s,.062*c+.238*s)
}

function fitChain(b,side,names) {
  // Body.ik works in the capture skeleton's frame. Account for the change
  // of segment directions in this defender's shoulder span and leg build.
  for (let j = 0; j < 2; j++) {
    const a = R.ix[names[j]+side], c = R.ix[names[j+1]+side]
    b.W[a] = qmul(b.W[a],qft(sub(b.J[c],b.J[a]),sub(R.J[1][c],R.J[1][a])))
  }
}

// Last part of the missed dive: the knees land, shins flick into the air
// and fall back separately. Switching to angles avoids IK reversing a knee
// as the hip and ankle pass through full extension.
const prone = [
  [[.60,1.14,1.83,1.82],[.74,1.231,1.907,2.163],[.816,1.51,2.16,2.48],
    [.88,1.465,2.282,2.641],[.934,1.615,2.044,2.641],[1,1.61,1.55,2.29]],
  [[.60,1.29,1.94,2.13],[.734,1.27,2.14,2.313],[.819,1.484,2.505,2.845],
    [.87,1.408,2.18,2.79],[.934,1.545,1.73,2.50],[.973,1.54,1.554,2.335],[1,1.54,1.582,2.35]],
]
const sprawl = [
  [[.549,1.034,1.752,1.834],[.669,1.19,2.045,2.213],[.75,1.526,2.36,2.765],
    [.813,1.382,2.476,2.898],[.89,1.56,1.747,2.451],[.94,1.495,1.571,2.322],[1,1.561,1.584,2.327]],
  [[.549,1.282,1.928,2.073],[.67,1.217,2.168,2.37],[.75,1.515,2.587,2.967],
    [.813,1.418,2.191,2.762],[.89,1.607,1.608,2.477],[.94,1.552,1.634,2.484],[1,1.613,1.579,2.297]],
]

function leg(b, side, sign, k, basis, move, t, stride, shift, step, bounce, rebound) {
  const [out,z,lift,pitch,open,knee] = move === 'ready' ? stance.slice(1) : sample(feet[move][k], t)
  const i = R.ix, ankle = i['foot'+side], toe = i['toe'+side]
  const angle = pitch + .185*step
  const target = add(b.P[0], qrot(basis,[sign*(out+shift),0,z+stride]))
  target[1] = sole(angle,move === 'stiff')+lift*(1+bounce*sm(.61,.79,t))+.068*step
  b.ik('leg',side,target,1,qrot(qmul(basis,qax(Y,sign*knee)),X))
  fitChain(b,side,['thigh','shin','foot'])
  b.W[ankle] = qmul(basis,qeuler(angle,sign*open,0))
  const low = move === 'low'
  if ((low && t > .549) || (move === 'spin' && t > .60)) {
    const a = low ? sm(.549,.683,t) : sm(.60,.744,t)
    const [th,sh,ft] = sample(low ? sprawl[k] : prone[k],t)
    const align = (joint,p,spread) => {
      const idx = i[joint+side]
      b.W[idx] = qslerp(b.W[idx], qmul(basis,qeuler(p,-sign*spread,0)), a)
    }
    const kick = bounce*Math.max(0,sh-1.72)*sm(.60,.745,t)
    // Counter the change in hip height while the knees support the body.
    align('thigh',th-rebound/.455,.119+.09*k)
    align('shin',sh+kick,.131+.12*k)
    align('foot',ft+.65*kick,.175+.20*k)
  }
  b.W[toe] = b.W[ankle]
  b.leg(side)
}

function reach(b, side, sign, k, basis, move, t, step, effort, extension) {
  const [out,up,z,grip] = move === 'ready' ? guard.slice(1) : sample(wrists[move][k],t)
  const i = R.ix, shoulder = b.P[i['ua'+side]]
  const diving = move === 'spin' || move === 'low'
  const land = move === 'ready' ? 0 : move === 'low' ? sm(.49,.677,t) :
    diving ? sm(.53,.748,t) : move === 'stiff' ? sm(.605,.79,t) : sm(.565,.794,t)
  // Ease into full extension before the two-bone solver hits its limit.
  // This also leaves room to bend as the stiff arm throws the hands wide.
  const reserve = sm(.58,.405,Math.hypot(out,up,z))
  const stretch = 1+extension*(extension > 0 ? reserve : 1)
  const target = add(shoulder,qrot(basis,[sign*out*stretch,up+.069*step+.013*effort,z*stretch+.053*step]))
  // Flatten the fingers before the palm touches. In the low tackle the
  // trailing hand has to reach the ground while its elbow is still high.
  const brace = move === 'low' ? .029*(1-sm(.624,.69,t)) : 0
  target[1] = Math.max(diving ? .099+brace : .057,target[1])
  const aim = sub(target,shoulder)
  const hint = lerp3([.71*sign,-.948,-.76],
    diving ? [sign,.04,-.79] : [.32*sign,-.33,.95], land)
  const pole = nrm(cross(qrot(basis,hint),aim))
  b.ik('arm',side,target,1,pole)
  fitChain(b,side,['ua','fa','hand'])
  b.arm(side)
  const forearm = nrm(sub(b.P[i['hand'+side]],b.P[i['fa'+side]]))
  const dir = lerp3(forearm,qrot(basis,diving ? [.22*sign,.083,1] : [.72*sign,0,-.57]),land*.76)
  const palm = lerp3([-sign,-.22,-.15],diving ? [-.45*sign,-1,0] : [-.26*sign,1,.09],land)
  b.W[i['hand'+side]] = b.handQ(side,dir,qrot(basis,palm))
  b.grip(side,[grip*.74,grip*.94,grip,grip*1.17],.14+grip*.81,.078-.086*grip)
}

// Break free, full extension, end of free flight, impact, rebound apex,
// settle and vertical rebound in meters. Travel is owned by the runner.
const beats = {
  juke:  [.116,.286,.703,.75,.796,.85,.033],
  spin:  [.073,.217,.656,.812,.87,.936,.038],
  low:   [.46,.537,.618,.751,.817,.89,.061],
  stiff: [.49,.568,.75,.802,.858,.935,.061],
}
export function reactionPose(b,{x=0,z=0,yaw=Math.PI,move='ready',side=1,t=0,time=0,pace=0,low=false,tune}) {
  if (move === 'stiff' && low) move = 'low'
  let [h,pitch,roll,twist,flex,turn,nod,look] = move === 'ready' ? square.slice(1) : sample(body[move],t)
  let bounce = 0, rebound = 0, extension = 0
  if (tune && move !== 'ready') {
    const [release,peak,brace,hit,apex,end,lift] = beats[move]
    const free = sm(release,peak,t)*(1-sm((peak+brace)/2,brace,t))
    extension = (cl(tune.fallReach??1,.65,1.35)-1)*free
    const wind = (cl(tune.fallTwist??1,.65,1.35)-1)*free
    roll *= 1+.5*wind
    twist *= 1+wind
    turn += (move === 'stiff' ? .53 : -.53)*wind
    look *= 1+.5*wind
    bounce = cl(tune.fallBounce??1,.65,1.35)-1
    rebound = lift*bounce*sm(hit,apex,t)*(1-sm(apex,end,t))
    h += rebound
  }
  const live = move === 'ready' ? 1 : 1-sm(0,.165,t)
  const phase = time*13.9, rhythm = Math.sin(phase)
  const drive = live*cl(pace*.29,0,1), sway = rhythm*drive
  const effort = move === 'stiff' || move === 'low' ? Math.sin(t*92)*sm(.215,.26,t)*(1-sm(.451,.49,t)) : 0
  const p = newPose(), basis = qax(Y,yaw)
  p.r.fill(0)
  for (const name of R.CB) setQ(p,R.ci[name],[0,0,0,1])
  const put = (name,q) => setQ(p,R.ci[name],q)
  put('hips',qmul(qax(Z,side*roll-.035*sway),qmul(qax(X,pitch),qax(Y,side*twist+.045*sway))))
  put('spine1',qeuler(.39*flex+.009*effort,.36*side*turn,0))
  put('spine2',qeuler(.35*flex,.38*side*turn-.07*sway,0))
  put('chest',qeuler(.26*flex,.26*side*turn-.035*sway,.012*effort))
  put('neck',qeuler(.46*nod,.42*look*side,0))
  put('head',qeuler(.54*nod+.019*effort,.58*look*side+.057*sway,.023*effort))
  const close = move === 'ready' ? 0 : sm(.046,.24,t)*(1-sm(.48,.62,t))
  for (const s of 'LR') {
    const sign = s === 'L' ? 1 : -1
    put('clav'+s,qeuler(0,-sign*(.05+.169*close),sign*(.13*close+.028*effort)+.056*sway))
  }
  const bob = .008*live*Math.sin(time*4.4)-.016*drive*Math.cos(phase*2)
  b.fk(p,x,h+bob+.004*effort,z,yaw)
  for (const s of 'LR') {
    const sign = s === 'L' ? 1 : -1, k = sign === side ? 0 : 1
    leg(b,s,sign,k,basis,move,t,.18*sign*sway,.029*Math.cos(phase)*drive,
      Math.max(0,sign*Math.cos(phase))*drive,bounce,rebound)
    reach(b,s,sign,k,basis,move,t,-sign*sway,effort,extension)
  }
  b.finish()
}
