// Helmet fittings built in millimetres, in the same head frame as the
// procedural shell. Opaque details share one indexed draw at inspection LOD.
import * as T from 'three'

class Surface {
  pos = []
  rgb = []
  index = []

  grid(w, h, point, tint) {
    const start = this.pos.length / 3
    for (let j = 0; j <= h; j++) {
      for (let i = 0; i <= w; i++) {
        const [x,y,z] = point(i / w, j / h)
        this.pos.push(.001*x, .001*(y - 1024.42), .001*(z - 49.18))
        if (tint) this.rgb.push(...tint(i / w, j / h))
        if (!i || !j) continue
        const d = start + j*(w+1) + i, a = d-w-2
        this.index.push(a,a+1,d, a,d,d-1)
      }
    }
  }

  geometry() {
    const g = new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3))
    if (this.rgb.length) g.setAttribute('color',new T.Float32BufferAttribute(this.rgb,3))
    g.setIndex(this.index)
    g.computeVertexNormals()
    return g
  }
}

const fade = (lo, hi, x) => {
  const t = Math.max(0,Math.min(1,(x-lo)/(hi-lo)))
  return t*t*(3-2*t)
}
const dark = [.017,.020,.027], nylon = [.55,.57,.59], pewter = [.30,.31,.32]

function retention(g) {
  // A curved back bumper, undercut at the bottom to close against the liner.
  const profile = [[994,-63],[994,-73],[997,-78],[1021,-90],[1024,-89],[1025,-81]]
  g.grid(22,5,(u,v)=>{
    const [y,z] = profile[Math.round(v*5)]
    const a = 2*u-1, x = 55*a
    return [x, y+3*a*a, z+.0035*x*x+6*a**10]
  },(u,v)=>v<.4 || v>.65 ? dark : [.078,.086,.096])

  // Webbing passes over the rear tabs and under the jaw buckles on both sides.
  // The curved cross section follows the surface rather than the world axes.
  const route = [
    [102,996,44], [103,1003,32], [104,1008,20], [104,1012,7],
    [103,1017,-5], [101,1021,-18], [97,1025,-29], [92,1029,-40],
    [85,1033,-51], [77,1037,-63], [67,1040,-72], [57,1041,-79], [45,1041,-83]
  ]
  const bevel = [[-9,-4],[-9,0],[-8,1.2],[-6,1.35],[6,1.35],[8,1.2],[9,0],[9,-4]]
  for (const side of [-1,1]) {
    g.grid(route.length-1,bevel.length-1,(u,v)=>{
      const [x,y,z] = route[Math.round(u*(route.length-1))]
      const [dy,depth] = bevel[Math.round(v*(bevel.length-1))]
      const angle = u*u*.99
      const dx = depth+.43*dy
      return [side*(x+dx*Math.cos(angle)),y+dy,z-dx*Math.sin(angle)]
    },(u,v)=> v<.2 || v>.8 ? pewter : nylon)
  }
}

// The centre line of each primary face rail differs between cage styles.
function rail(x, mask) {
  const a = Math.abs(x) / [107,108,110][mask]
  return [1033,1036,1047][mask] + [13,13,9][mask]*a*a + 5*a**5
}
function cageZ(x, y) {
  return 227 - 13*fade(1090,1135,y) - 5*fade(1060,1110,y)
    - 115*(Math.abs(x)/120)**2.35
}
function lensSurface(u,v,mask) {
  const a = u*2-1
  const x = 99*a*(1-.018*(2*v-1)**6)
  const lower = rail(x,mask)-4
  const upper = 1119 - 4*a*a
  const y = lower+(upper-lower)*v
  // Flatten the upper roll near the brow clips. Increase clearance where the
  // visor returns towards the temples and the cage is nearly tangential.
  const inset = mask===2 ? 0 : 4.7*fade(.42,.77,Math.abs(a))*fade(.40,.78,v)
  const z = cageZ(x, y) - 8.6 - 5*a*a - 1.6*(2*v-1)**2 - inset
  return [x,y,z]
}

function visorFittings(g, mask) {
  const rim = [[0,1.3],[0,-1.3],[2,-1.3],[2,1.3],[0,1.3]]
  g.grid(44,4,(u,v)=>{
    const [x,y,z] = lensSurface(u,0,mask)
    const [dy,dz] = rim[Math.round(v*4)]
    return [x,y+dy,z+dz]
  },()=>dark)
  // A snap-on clip wraps each rail in an asymmetric C section.
  const section = [[10,-8],[10,3],[9,6],[4,7],[-4,7],[-7,4],[-8,1],[-8,-8],[-6,-11],[8,-11],[10,-8]]
  for (const side of [-1,1]) {
    g.grid(6,10,(u,v)=>{
      const [dy,dz] = section[Math.round(v*10)]
      const x = side*(74 + 10*(u-.5))
      const y = rail(x,mask)
      return [x, y+dy, cageZ(x,y)+dz-3*Math.abs(u*2-1)**6]
    },(u,v)=> (u<.1 || u>.9 || v>.7) ? dark : pewter)
  }
}

function opticalSurface(c) {
  const g = new Surface()
  g.grid(44,12,(u,v)=>lensSurface(u,v,c.mask))
  const material = new T.MeshStandardMaterial({
    color:0x0d1726, roughness:.115, metalness:.04, envMapIntensity:1.25,
    transparent:true, opacity:{Clear:.095,Tinted:.55,Dark:.94}[c.visor],
    depthWrite:false
  })
  // Straight-alpha compositing. Preserve highlights from grazing angles even
  // when the absorption is low, without transmission or a second scene pass.
  material.onBeforeCompile = sh => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>',`
       float rim = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
       diffuseColor.a = mix(diffuseColor.a,.985,rim);
       outgoingLight += (1./diffuseColor.a-1.) *
          (reflectedLight.indirectSpecular+reflectedLight.directSpecular);
       #include <opaque_fragment>`)
  }
  const mesh = new T.Mesh(g.geometry(),material)
  mesh.name = 'Polycarbonate visor'
  mesh.renderOrder = 3
  return mesh
}

export function makeHardware(c) {
  const group = new T.Group(), g = new Surface()
  retention(g)
  if (c.visor !== 'Off') {
    visorFittings(g,c.mask)
    group.add(opticalSurface(c))
  }
  const hardware = new T.Mesh(g.geometry(),new T.MeshStandardMaterial({
    vertexColors:true, roughness:.54, metalness:.07, side:T.DoubleSide
  }))
  hardware.name = 'Bumper, retainer and clips'
  hardware.receiveShadow = true
  group.add(hardware)
  return group
}
