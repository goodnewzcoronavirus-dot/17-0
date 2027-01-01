import { padMeasurements } from './pads.js'
// All distances in bind-space metres, before overall stature and skinning.
// rx/ry/rz are unstretched pattern coordinates. The packed mesh already has
// turned-in rims, separate trousers, webbing and a liner inside the neck.
// Keep their UVs and fit all four to the same set of tailoring measurements.
const { abs, hypot, exp, sin, max, min, sign, PI } = Math
function ramp(a,b,x) {
  const u = max(0,min(1,(x-a)/(b-a)))
  return u*u*(3-2*u)
}
const mix = (a,b,t) => a+(b-a)*t
const bell = (t,r) => exp(-(t*t)/(r*r))
const fold = (t,r) => bell(t,r)-.58*bell(t+1.16*r,.8*r)

// Project onto an oval or a rounded rectangle along a radial line. Blending
// only the normal distance preserves individual differences in the drape.
function section(v, width, depth, center, power, amount) {
  if (amount<=0) return
  const z=v.z-center
  const norm=(abs(v.x/width)**power+abs(z/depth)**power)**(1/power)
  const k=amount*(1/max(.36,norm)-1)
  v.x+=v.x*k
  v.z+=z*k
}

// The same inclined waistband is used by pants, belt and tucked tail.
// Pull the upper row of the pants inside the belt before the torso widens.
function waistband(v,c,h,hip,waist) {
  const r=.56*hip+.44*waist
  const belt=v.part===11, x=abs(v.rx)
  const outer=belt && v.v>.1 && v.v<.9
  const back=belt && c.plate ? ramp(-.035,-.10,v.rz)*ramp(.136,.094,x) : 0
  const allowance=belt ? (outer?.009:.002) : -.0025
  const weight=belt ? 1 : ramp(.165,.282,h)*.96
  section(v,1.11*r+allowance,.862*r+allowance,.011+.009*max(0,c.belly||0),2.17,weight)
  v.y+=(v.rz-v.z)*.17*weight
  if (back) {
    // The lower rows of the rear webbing carry the reinforced skirt.
    const down=v.v>.5 ? 1 : 0
    v.y-=.107*back*down
    v.z-=back*(.011+.027*down)
  }
}

function torso(v,c,h,hip,waist,chest,profile) {
  const {rx,ry:y,rz:z}=v
  const x=abs(rx), shirt=v.part===1
  const ribs=ramp(.402,.695,y), top=ramp(.687,.862,y)
  const tail=ramp(.42,.302,h), fit=shirt?c.fit:0
  const pad=shirt ? .011+.004*profile : 0
  const waistBand=.56*hip+.44*waist
  const bulk=ramp(29,39,c.wt*703/(c.ht*c.ht))
  const ease=shirt ? (.007+.008*fit+.011*bulk)*ramp(.285,.368,h) : 0
  const tuck=shirt ? .021*ramp(.335,.291,h) : 0
  const width=mix(mix(1.133*waist,1.052*chest+pad*ramp(.59,.76,y),ribs),1.11*waistBand,tail)+ease-tuck
  const depth=mix(mix(.83*waist,.776*chest+pad,ribs),.862*waistBand,tail)+ease-tuck
  const center=mix(.012+.022*max(0,c.belly||0)+.009*bulk,.019,ribs)
  const gate=ramp(.245,.159,x)*(1-top)*ramp(.18,.276,h)
  const plate=shirt ? ramp(.55,.645,y)*ramp(.82,.75,y) : 0
  // The guard's chest protector has two broad, flat panels. The side
  // gussets draw back in under the arm. A base layer follows the ribcage.
  section(v,width,depth,center,2.11+.95*plate,gate*(shirt?.93:.71))
  if (!shirt) {
    const chestShape=bell(y-.683,.089)*ramp(.07,.18,z)
    v.z+=chestShape*(.009*bell(x-.086,.063)-.009*bell(x,.023))*(.5+c.muscle)
    v.z+=.004*bell(y-.774,.032)*ramp(.08,.16,z)*bell(x-.091,.056)
    return
  }
  v.x+=rx*gate*bell(y-.697,.139)*.146*ramp(.064,.163,z)
  v.z+=ramp(.085,.187,z)*(.004*bell(x-.087,.08)-.001*bell(x,.027))*plate
  if (c.plate) v.z-=.013*ramp(-.06,-.13,z)*ramp(.13,.082,x)*ramp(.316,.36,h)*ramp(.64,.55,y)

  // Bias-cut folds originate at the side seam and lose amplitude over the
  // chest print. Wider, less regular horizontal gathers collect at the tuck.
  const side=ramp(.055,.175,x), front=ramp(-.05,.10,z)
  const skew=rx*.047+.009*sin(rx*23+z*9)
  const t=y+.125*z-.29
  const span=hypot(x,.045)
  const pull=y-.55*span+.074*front+skew
  const diagonal=.0045*fold(pull-.46,.022)+.004*fold(pull-.401,.017)
      +.003*fold(pull-.35-.13*rx,.016)
  const gather=.0065*fold(t-.052+skew,.019)+.005*fold(t-.095+.6*skew-.27*span,.017)
      +.004*fold(t-.15+skew+.15*span,.021)
  const relief=(gather+diagonal*(.18+.82*side))*(.79+.88*fit)*ramp(.295,.337,h)
  const inv=relief/max(.05,hypot(v.x,v.z))
  v.x+=inv*v.x
  v.z+=inv*v.z
}

function shoulders(v,c,p) {
  const {rx,ry:y,rz:z}=v
  const x=abs(rx), side=sign(rx)
  const crown=ramp(.745,.873,y)*ramp(.105,.154,x)*ramp(.201,.092,abs(z))
  const cap=ramp(.175,.278,x)*ramp(.698,.767,y)
  // Two levels of protection: a shallow arch across each clavicle with
  // a separate, articulated cap lying past its end. Flatten the arch and
  // put the turn of the cap outside the upper arm, not on the deltoid.
  const guard=padMeasurements(c)
  v.y+=crown*(.001+guard.rise*ramp(.16,.257,x)-.005*bell(x-.214,.017))
  v.x+=side*cap*guard.cap
  v.z+=(z-.014)*(.081+.045*p)*cap
  const sleeve=v.pt[0]
  if (sleeve>0) {
    const extension=c.sleeve==='Cap'?-.022:c.sleeve==='Long'?.054:.005
    const cuff=ramp(.26,.928,sleeve)
    // The sleeve travels along the angled bind humerus. Let the elastic
    // catch on the outside of the bicep, with a scallop at the armpit.
    const hem=cuff*(extension+.004*sin(94*z+side*.85))
    const edge=ramp(.226,.303,x)*cuff*(.014+.004*p+.006*bell(sleeve-.71,.115))
    v.x+=side*(.657*hem+.754*edge)
    v.y+=-.754*hem+.657*edge
    v.z+=(z-.012)*cuff*.062
  }
}

function pants(v,c,h,hip,waist,profile) {
  const {rx,ry:y,rz:z}=v
  const x=abs(rx), side=sign(rx)
  if (h>.165) waistband(v,c,h,hip,waist)
  // The cloth bridges across the seat and front gusset. It cannot sink
  // into the same recesses as the unclothed body.
  v.x*=1-.083*ramp(-.153,.098,h)*ramp(.273,.164,h)*ramp(.095,.22,x)
  const seat=ramp(.09,.19,y)*ramp(.265,.163,h)*ramp(.085,.008,x)*ramp(-.034,-.067,z)
  v.z=mix(v.z,-.791*hip,.72*seat)
  const gusset=ramp(.075,.158,y)*ramp(.29,.20,h)*ramp(.098,.018,x)*ramp(.017,.091,z)
  v.z=mix(v.z,.749*hip,.7*gusset)
  const thigh=x-.148+.081*y
  const face=ramp(.048,.134,z)
  const tension=y-.41*thigh+.018*side
  const pulls=.004*fold(tension-.157,.014)+.003*fold(tension-.193,.017)
  v.z+=face*pulls*bell(thigh+.02,.09)
  // Fabric turns over a rectangular thigh insert and a shallower oval
  // kneecap. Their centres and extents are independent of muscle size.
  const panel=(abs(thigh/.064)**4+abs((y-.041)/.099)**4)**.25
  const knee=hypot((x-.16)/.058,(y+.147)/.05)
  const rise=.010+.002*profile
  v.z+=face*(rise*ramp(1.14,.76,panel)-.0027*bell(panel-1.12,.113))
  v.z+=ramp(.043,.094,z)*(.012*ramp(1.22,.67,knee)-.002*bell(knee-1.14,.12))
  if (y<-.115) {
    const hem=ramp(-.115,-.199,y)
    v.y-=hem*(.028+.015*ramp(.00,.092,z))
    v.x+=side*.003*hem
    v.z+=.008*ramp(.042,.11,z)*hem
  }
}

export function sculptUniform(v,c) {
  const k=v.part
  if (k!==1 && k!==2 && k!==11 && k!==28) return
  if (k===28 && (v.ry<.20 || v.pt[0]>.25)) return
  // Convert measured circumferences to equivalent circular radii, undoing
  // stature before fitting because the joint matrices include that scale.
  const unit=.0254/(2*PI*c.size)
  const hip=c.goal.hip*unit, waist=c.goal.waist*unit, chest=c.goal.chest*unit
  const p=c.pads==='Power'?1:c.pads==='Skill'?-1:0
  const h=v.ry+.21*v.rz
  if (k===2) pants(v,c,h,hip,waist,p)
  else if (k===11) waistband(v,c,h,hip,waist)
  else {
    if (v.ry<.875) torso(v,c,h,hip,waist,chest,p)
    if(k===28&&c.inspectPads){
      // Compress the shirt beneath the two rigid bibs and under the arms.
      const under=ramp(.546,.647,h)*ramp(.935,.861,h)*ramp(.267,.125,abs(v.x))
      v.z+=(.014-v.z)*under*.105
    }
    if (k===1 && v.ry>.68) shoulders(v,c,p)
  }
}

// Small relief is evaluated in rest space so it stays sewn to the mesh as
// the player moves. One gradient is shared by every feature on each panel.
const reliefFunctions=`
float binding(float d,float halfWidth,float aa) {
  return 1.-smoothstep(max(0.,halfWidth-aa),halfWidth+aa,abs(d));
}
float groove(float d, float w) {
  return 1.-smoothstep(0.,w,abs(d));
}
vec3 knitNormal(vec3 n,vec3 p,float h) {
  vec3 dx=dFdx(p),dy=dFdy(p),a=cross(dy,n),b=cross(n,dx);
  float area=dot(dx,a);
  vec3 g=dFdx(h)*a+dFdy(h)*b;
  // Clamp where a seam turns almost edge-on to the lens.
  return normalize(n-sign(area)*g/max(max(1.e-8,abs(area)),length(g)*2.6));
}
`

const tailoring=`
  if(part==1.||part==2.) {
    float x=abs(rp.x),y=rp.y,z=rp.z, thread=0.,stitch=0.,h=0.;
    float aa=clamp(length(fwidth(rp))*.43,.00027,.0036);
    float fade=1.-smoothstep(.0017,.0036,aa);
    if(part==1.) {
      // Raglan and side panels, reinforced neckline and turned-up cuff.
      float ax=x-.186-.245*(y-.74)-.27*abs(z-.019);
      float panel=abs(z-.038)-(.087+.134*(y-.38));
      float raglan=mix(panel,ax,smoothstep(.61,.744,y));
      float collar=length(vec2(rp.x*1.02,z-.018))-.132;
      float side=smoothstep(.117,.161,x);
      float hem=(vPt.x-.79)*.139;
      float seam=min(abs(raglan)+(1.-side)*.09,abs(hem));
      if(y>.78)seam=min(seam,abs(collar));
      thread=binding(seam,.0012,aa);
      stitch=binding(seam-.003,.00053,aa);
      h-=.00085*groove(seam,.0032);
      // Shallow diagonal creases fan out from the armpit and waistband.
      float d=y-.37*x+.008*sin(rp.x*32.+z*5.)+.009*sin(z*17.+3.);
      float pinch=.00145*groove(d-.448,.011)-.0011*groove(d-.438,.008)
                 +.00125*groove(d-.51-x*.11,.013)-.0009*groove(d-.501-x*.11,.007);
      h+=pinch*smoothstep(.038,.17,x);
      float tuck=y+.15*z+.009*sin(28.*rp.x+z*15.);
      h+=.0018*groove(tuck-.367,.014)-.0014*groove(tuck-.35,.009);
      h+=.0011*groove(tuck+.25*rp.x-.414,.009);
      // Shadow at the tuck and along each inner sleeve.
      ao*=.82+.18*smoothstep(.307,.345,y+.21*z);
      ao*=1.-.24*smoothstep(.83,.91,vPt.x);
    } else {
      float thigh=x-.148+.081*y;
      vec2 q=abs(vec2(thigh/.064,(y-.041)/.099));
      float pad=(sqrt(length(q*q))-1.08)*.064;
      float knee=(length(vec2((x-.16)/.058,(y+.147)/.05))-1.15)*.053;
      float front=smoothstep(.039,.091,z);
      float seam=min(abs(pad),abs(knee))+(1.-front)*.1;
      float side=abs(abs(z-.010)-.050)+(1.-smoothstep(.15,.215,x))*.1;
      seam=min(seam,min(side,abs(y+.181)));
      float hip=abs(x-.055-.43*(.25-y));
      if(y>.134&&z>.103) seam=min(seam,hip);
      thread=binding(seam,.00125,aa);
      stitch=binding(seam-.0031,.00062,aa);
      h=-.00082*groove(seam,.003);
      float d=y-.34*thigh+.01*sin(16.*rp.x);
      h+=front*(.0014*groove(d-.206,.011)-.001*groove(d-.199,.008)
                +.0012*groove(d-.175,.01)-.0008*groove(d-.167,.007));
      h+=.0011*groove(y+.082+.011*sin(z*36.+3.),.008);
      float shield=front*(1.-smoothstep(-.01,.002,min(knee,pad)));
      col*=1.-.052*shield;
      ro-=.06*shield;
    }
    float dash=fade*smoothstep(.25,.44,abs(fract((rp.x+rp.y+rp.z)*306.)-.5));
    col*=1.-.20*thread+.09*stitch*(.4+dash);
    ao*=1.-.12*thread;
    N0=knitNormal(N0,P,h*(.36+.64*fade));
  }
  if(part==24.) {
    col=mix(vec3(.013),vec3(.046),smoothstep(.51,.72,vU.y));
    ro=.84;
  }
  if(part==11.) {
    float x=abs(rp.x),z=rp.z,t=clamp(3.*vU.y-1.,0.,1.);
    float edge=1.-smoothstep(.02,.14,min(t,1.-t));
    vec3 black=vec3(.014,.015,.018);
    col=mix(black,TC(4),.24)*(.88+.12*texture2D(tWeave,vec2(vU.x*47.,t*1.5)).b);
    col*=1.-.39*edge;
    ro=.76;
    if(z>.135 && x<.046) {
      float latch=binding(x,.041,.002);
      float hole=binding(x-.023,.009,.001)*binding(t-.5,.20,.046);
      col=mix(col,mix(vec3(.24),black,hole),latch);
      me=latch*(1.-hole)*.7;
      ro=.38;
    } else if((int(vA4.x+.5)&16384)!=0 && z<-.057 && x<.136) {
      // Raised rim, retaining bolts and inset relief on the rear protector.
      float rim=binding(x,.097,.004)*binding(t-.58,.35,.034);
      float bolt=length(vec2(x-.061,(t-.27)*.139));
      float vent=binding(t-.693,.038,.013)*binding(x,.054,.004);
      col=mix(black,TC(8)*.63+.025,rim);
      col=mix(col,TC(1),vent);
      col=mix(col,vec3(.33),binding(bolt,.0057,.001));
      col*=1.-.8*binding(bolt,.002,.0008);
      me=.43*rim;
      ro=.44;
      N0=knitNormal(N0,P,.0022*rim+.0015*groove(bolt,.007)-.0012*vent);
    }
  }
`

export function uniformShader(shader,hero=true) {
  // Lower LODs share the tailored silhouette and baked normals. Skip the
  // fine stitching and microfolds once each jersey is only a few pixels.
  if (!hero) return
  const anchor='diffuseColor.rgb=col;'
  if (!shader.fragmentShader.includes(anchor)) throw Error('17&0 uniform shader hook missing')
  shader.fragmentShader=reliefFunctions+shader.fragmentShader.replace(anchor,tailoring+anchor)
}
