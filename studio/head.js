// All sculpt coordinates are in metres in the packed asset's rest frame.
// The renderer adds .82 m to y immediately before skinning.
import { lodInfo } from '../src3d/shape.js'
import { R } from '../src3d/rig.js'
import { makeHardware } from './head-detail.js'

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const bell = x => Math.exp(-x * x)

// Modest changes in cap size across the roster. Explicitly decouple the head
// from overall skeletal scale. Apply the same factor to every shell attachment.
function headSize(c) {
  return clamp(.936 + .0029 * (c.ht - 74) + .00019 * (c.wt - 225), .898, .997)
}

// The original neck tape radial field extends past the jaw and moves the lower
// face, even the chin strap, by up to 17 mm per morph unit. Remove this component
// only above the jaw. Preserve the fitted neck and blend across the throat.
const neckFields = new WeakMap()
function neckDeltas(lod) {
  const data = lodInfo(lod)
  if (!neckFields.has(data)) {
    const table = new Float32Array(data.n * 3)
    if (data.m.neck) {
      const [indices, delta] = data.m.neck
      for (let i = 0; i < indices.length; i++)
        for (let d = 0; d < 3; d++) table[indices[i] * 3 + d] = delta[3 * i + d] * (1.6 / 32767)
    }
    neckFields.set(data, table)
  }
  return neckFields.get(data)
}

function faceSculpt(v, c) {
  const X = Math.abs(v.rx), Y = v.ry, Z = v.rz
  if (Z < .07 || Y < .928 || Y > 1.137) return
  const side = Math.sign(v.rx)
  const front = smooth(.07, .126, Z)
  const nose = c.nose, face = c.face, jaw = c.jaw
  // Bridge, tip, alae. The falloff stops short of the tear ducts and mouth.
  if (X < .035 && Z > .143) {
    const tip = bell((Y - 1.022) / .015) * bell(X / .014)
    const bridge = bell((Y - 1.041) / .023) * bell(X / .010)
    const wings = bell((Y - 1.021) / .013) * bell((X - .014) / .009)
    const k = smooth(.143, .164, Z)
    v.x += k * nose * (.0036 * wings * side + .095 * tip * v.rx)
    v.y += k * nose * (.0021 * tip - .001 * wings)
    v.z += k * (nose * (.002 * wings - .0045 * bridge - .004 * tip) + .0013 * bridge)
  }
  // Supraorbital ridge, zygoma and submalar hollow. No delta at the lids.
  const socket = smooth(0, .011, Math.abs(Y - 1.064) - .005)
  const brow = bell((X - .030) / .025) * bell((Y - 1.082) / .011)
  const cheek = bell((X - .051) / .025) * bell((Y - 1.037) / .018)
  const hollow = bell((X - .055) / .016) * bell((Y - 1.008) / .027)
  v.z += front * socket * (brow * (.0014 + .002 * face) + cheek * (.001 + .003 * face) - hollow * (.0018 - .002 * face))
  v.x += front * side * socket * (.004 * face * cheek - .002 * hollow)
  // Control the mandibular angle separately from the global horizontal morph.
  const hinge = bell((X - .064) / .022) * bell((Y - .971) / .025)
  v.x += front * side * hinge * (.0042 * jaw + .0014)
  const chin = bell(X / .032) * bell((Y - .959) / .015)
  v.z += front * chin * (.0018 * jaw + .001)
  v.y -= front * chin * .002 * jaw
}

function shellSculpt(v) {
  const x = Math.abs(v.rx), y = v.ry - 1.086, z = v.rz - .055
  // Press two shallow, swept channels into the crown. Keep clear of the
  // opening and leave a continuous centre land for the paint stripe.
  if (y > .034) {
    const shoulder = .040 + .014 * smooth(.09, -.080, z)
    const t = (x - shoulder) / .0075
    const depth = smooth(.034, .074, y) * (.0023 * bell(t) - .0014 * bell(t + 1.65))
    v.x -= v.nx * depth
    v.y -= v.ny * depth
    v.z -= v.nz * depth
  }
  // Recess the surround of each hearing port beneath the hard side rail.
  if (x > .092 && y < .006) {
    const r = Math.hypot((z - .005) / .024, (y + .039 - (z - .005) * .34) / .015)
    v.x -= Math.sign(v.rx) * .0032 * smooth(1.7, .6, r)
  }
}

export function sculptHead(v, c, w, sk, size) {
  const p = v.part, skin = p === 0
  if (skin) {
    if (v.ry < .864 || Math.abs(v.rx) > .135) return
  } else if (!(p >= 4 && p <= 7 || p === 10 || p === 13 || p === 14 ||
               p === 26 || p === 27 || p >= 30)) return

  const blend = skin ? smooth(.864, .953, v.ry) :
    (p === 26 || p === 27) ? smooth(.78, .99, v.ry) : 1
  if (skin || p === 6) {
    const d = neckDeltas(v.lod), j = v.i * 3
    const scale = (w.neck || 0) * (skin ? smooth(.896, .951, v.ry) * smooth(.007, .124, v.rz) : 1)
    v.x -= scale * d[j]
    v.y -= scale * d[j + 1]
    v.z -= scale * d[j + 2]
    if (skin) {
      faceSculpt(v, c)
      if((!c.helmet||c.base)&&c.hair>0&&v.hm[0]>.03){
        // Grow from the scalp mask. The hairline itself stays on the skull.
        const top=smooth(1.057,1.154,v.ry)
        const grain=Math.sin(400*v.rx+230*v.ry)*Math.sin(289*v.rz-190*v.ry)
        const root=smooth(.12,.99,v.hm[0])
        const lift=[0,.001,.006*top,.003+.015*top+.002*grain,
          .003+.012*top+.008*smooth(-.05,.057,v.rx)*top,.007+.009*top,.008+.016*top][c.hair]*root
        v.x+=v.nx*lift
        v.y+=v.ny*lift
        v.z+=v.nz*lift
      }
    }
    // Set the cup just proud of the chin, continuing into the strap ends.
    else if (v.pt[0] > .5 && v.pt[0] < .7)
      v.z += smooth(.119, .174, v.rz) * (.0028 + .0017 * c.jaw)
  } else if(p===26||p===27){
    // Re-loft each lock from a scalp anchor to a resting point over the
    // back yoke. Preserve the existing head/neck/chest weights at every ring.
    const dense=p===27
    const id=v.strand, phase=id*2.398
    const f=id/(dense?33:16)*2-1,theta=f*1.24
    const t=Math.min(1,v.v*(dense?8/7:15/14))
    const r=(dense?.0082:.0079)*(1-.68*smooth(.68,1,t))
    const a=2*Math.PI*v.u+.47*phase
    const head=sk.J[R.ix.head]
    const pad=c.base?0:.029
    const fall=smooth(.17,.91,t)
    const dx=.082*Math.sin(theta)
    const dz=.091*Math.cos(theta)
    v.x=dx*(.87+.37*t)+.005*Math.sin(phase+8*t)+r*Math.cos(a)
    v.y=head[1]-.82+.031-t*(.21+.026*Math.sin(phase)+(dense?.061:0))+.005*Math.sin(a)*fall
    v.z=head[2]-.008-dz*(.79+.44*smooth(0,.32,t))-fall*(.047+pad+.013*Math.cos(phase)+.072*Math.abs(f))+r*Math.sin(a)
  } else if (p === 4) shellSculpt(v)
  else if (p === 5 || p === 13 || p === 14) {
    // Widen the eye opening and rake the lower rails forward of the chin cup.
    // The ears, side clips and mounting screws stay fixed.
    const exposed = smooth(.131, .188, v.rz)
    v.y -= .006 * exposed * smooth(1.104, 1.055, v.ry) * smooth(.968, 1.024, v.ry)
    v.z += .007 * exposed * smooth(1.042, .955, v.ry)
  } else if (p === 7) {
    // Field LOD shield. The close view uses a separate optical surface.
    const bar = [.033, .036, .047][c.mask]
    v.y -= (.055 - bar + .004) * v.v * (1 - .6 * Math.abs(v.rx) / .1)
    v.z -= .002
  }
  const k = (headSize(c) / size - 1) * blend
  const pivot = sk.J[R.ix.head]
  v.x += (v.x - pivot[0]) * k
  v.y += (v.y + .82 - pivot[1]) * k
  v.z += (v.z - pivot[2]) * k
}

export function headDetail(scene, c, body) {
  if (!c.helmet || c.base) return {update() {}, dispose() {}}
  const group = makeHardware(c)
  const head = R.ix.head
  group.scale.setScalar(headSize(c))
  scene.add(group)
  return {
    update() {
      group.position.fromArray(body.P[head])
      group.quaternion.fromArray(body.W[head])
    },
    dispose() {
      scene.remove(group)
      for (const mesh of group.children) {
        mesh.geometry.dispose()
        mesh.material.dispose()
      }
    }
  }
}

function change(source, find, replacement) {
  const result = source.replace(find, replacement)
  if (result === source) throw new Error('Unexpected People shader in head pass: ' + find)
  return result
}

// Mask 2 previously rendered mask 0 underneath. Use the identical part test
// for colour and depth. Transparent hero lenses cast no opaque shadow.
export function headDepth(sh, hero) {
  sh.vertexShader = change(sh.vertexShader,'if(hel||part-27.!=a5.z)return true;', 'return true;')
  sh.vertexShader = change(sh.vertexShader,
    'part==5.&&a4.y>.5&&a4.y<1.5', 'part==5.&&a4.y>.5')
  if (hero) sh.vertexShader = change(sh.vertexShader,
    'part==7.&&a1.x<.5', 'part==7.')
}

const eyes = `
    if(part==10.){
      vec2 eye = vU*2. - vec2(1.,.847);
      float r = length(eye)*.92;
      vec3 bytes = mod(floor(vA7.w / vec3(65536.,256.,1.)),256.);
      vec3 iris = pow(bytes/255.,vec3(2.2));
      float fiber = vn(vec2(atan(eye.y,eye.x)*22.,r*10.));
      iris *= (.77+.58*fiber) * (1.-.79*smoothstep(.24,.34,r));
      iris = mix(vec3(.002),iris,smoothstep(.121,.142,r));
      vec3 white = vec3(.47,.414,.381) * (1.-.62*smoothstep(.39,.91,r));
      col = mix(iris,white,smoothstep(.323,.346,r));
      col += vec3(.41)*smoothstep(.053,.016,length(eye-vec2(-.125,.115)));
      ao = .87-.53*smoothstep(.018,.29,eye.y);
      ro=.16; oSSS=vec3(0.); N0=NG; oGloss=1.;
    }
    if(part==0. && rp.y>.91 && abs(rp.x)<.115 && vA4.z>.5){
      // Local occlusion from the brow pad and flared cheek protectors.
      float brim = smoothstep(1.012,1.12,rp.y);
      float sidePad = smoothstep(.043,.091,abs(rp.x));
      ao *= (1.-.44*brim) * (1.-.53*sidePad);
    }`

const paint = `
    float fleck = h21(floor(vU*vec2(3440.,1860.)));
    float raw = 1.-dec;
    ro=.196; oGloss=1.;
    if(fin>.5 && fin<1.5) {
      ro = mix(.31,.56,raw);
      oGloss=.32;
    } else if(fin>=1.5) {
      ro=mix(.28,.218,raw);
      me=.62*raw;
      col *= 1.+(.60*pow(fleck,5.)-.10)*nearK*raw;
    }
    ro += .023*(fleck-.5)*nearK;
    #ifdef HERO
      if(dk<.25 && abs(rp.y-1.047)<.026 && abs(rp.z-.060)<.033) discard;
    #endif
    // Separate the raised centre panel from the shell with a narrow mould line.
    float xRail = .040+.014*(1.-smoothstep(-.080,.090,rp.z-.055));
    float groove = abs(ax-xRail);
    float aa = max(.00032,fwidth(groove));
    float seam = (1.-smoothstep(.0007,.0007+aa,groove)) * min(1.,.0015/aa);
    col *= 1.-.63*seam*smoothstep(1.12,1.16,rp.y);
    // Rear roster ID, sampled from the same digit atlas as the jersey.
    if(rp.z<-.065 && abs(rp.x)<.040 && rp.y<1.11){
      vec2 numUV = vec2(-rp.x/.052+.5,(rp.y-1.042)/.038);
      vec3 ink = dig(vA0.y,numUV,dFdx(numUV),dFdy(numUV));
      vec3 contrast = dot(bs,vec3(.21,.72,.07))>.38?vec3(.012):vec3(.85);
      col = mix(col,contrast,ink.r);
    }`

export function headShader(sh, hero) {
  headDepth(sh, hero)
  // Shorten the visible fibres where the cup compresses the beard. Keep
  // growth under the chin and outside the strap to retain the silhouette.
  sh.vertexShader = change(sh.vertexShader, 'if(bdL>.45)sP+=sN*(bdL-.45)*(.016+.014*hs(floor(vRest*140.)));', `
    if(bdL>.45){
      float cup = step(.5,vA4.z) * smoothstep(.125,.147,vRest.z)
        * (1.-smoothstep(.044,.064,abs(vRest.x))) * (1.-smoothstep(.975,.984,vRest.y));
      float fibre = .016+.009*hs(floor(vRest*140.));
      sP += sN*(bdL-.45)*fibre*(1.-.82*cup);
    }`)
  let f = sh.fragmentShader
  f=change(f,/if\(s>\.02\)\{ float up=[^\n]+/,`
      if(s>.01&&st>.5){
        float up=smoothstep(1.055,1.129,rp.y);
        float edge=smoothstep(.17,.8,s+.35*(fine-.5));
        float blendHair=edge*(st<1.5?.81:st<2.5?mix(.28,1.,up):1.);
        vec2 arc=vec2(rp.x+rp.z*.8,rp.y+rp.z*.46);
        float waves=vn(arc*271.+3.2*vn(arc*100.));
        float fiber=mix(waves,vn(arc*vec2(1080.,190.)+waves),step(3.5,st));
        vec3 hue=hc*(.48+fine*.79+.58*fiber);
        col=mix(col,hue,blendHair);
        ro=mix(ro,.85,blendHair);
        N0=normalize(mix(N0,NG+vec3(fiber-.5,waves-.5,fine-.5)*.53,blendHair));
        oSSS*=1.-blendHair;
      }`)
  f=change(f,/else if\(part>=30\.\)\{ vec4 h=texture2D\(tHair[^\n]+/,'else if(part>=30.) discard;')
  f = change(f, /if\(part==10\.\)\{vec2 e=vU[^\n]+/, eyes)
  f = change(f, /float sp=h21\(floor\(vU\*vec2\(2600\.[^\n]+/, paint)
  f = change(f, 'ro=.26+.3*ch+.08*vn(rp.xy*60.);',
    'me=.30; ro=.207+.3*ch+.06*vn(rp.xy*60.);')
  f = change(f, 'float k=floor(vPt.x*10.);', `
    float k=floor(vPt.x*10.);
    #ifdef HERO
    if(k>.5 && k<1.5 && abs(rp.x)>.059){
      vec2 port = vec2(rp.z-.060, rp.y-1.047);
      port.y -= .34*port.x;
      if(length(port/vec2(.025,.016))<1.) discard;
    }
    #endif`)
  // The field mesh stays in the batched opaque pass. Use coloured absorption
  // for dark lenses and a sparse ordered coverage pattern for transparent ones.
  f = change(f, 'else {col=vec3(.006);ro=.045;me=.0;oGloss=2.;}', `
    else if(part==7.){
      float cov=vA1.x<1.5?.22:vA1.x<2.5?.62:.97;
      float rank=fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)));
      if(rank>=cov)discard;
      col=vec3(.008,.014,.023);ro=.115;me=.14;oGloss=2.;
    }
    else {col=vec3(.006);ro=.32;}`)
  sh.fragmentShader = f
}
