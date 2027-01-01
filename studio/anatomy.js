import { lodInfo, rd, TW } from '../src3d/shape.js'
import { sculptHead } from './head.js'
import { sculptUniform } from './uniform.js'

const smooth=(a,b,x)=>{let f=Math.max(0,Math.min(1,(x-a)/(b-a)));return f*f*(3-2*f)}
const bell=(x,m,w)=>Math.exp(-((x-m)**2)/(w*w))

// Soft-tissue and tendon relief in the bind pose. The surface parameter along
// each arm runs from shoulder (0) to elbow (.5) to wrist (1). Relief tapers
// before each joint and on the protected side of an accessory.
function anatomy(v,c){
  const {part:p,pt,ry:y,rz:z,rx:x,nx,ny,nz}=v
  const side=Math.sign(x)
  const strength=.48+.95*c.muscle-.29*c.fat
  let d=0
  if((p===0||p===28)&&pt[0]>.01){
    const t=pt[0],front=Math.max(0,nz),back=Math.max(0,-nz)
    const outer=Math.max(0,nx*side*.76+ny*.65)
    const biceps=bell(t,.326,.107),triceps=bell(t,.295,.136)
    d=strength*(
      .008*biceps*front+.007*triceps*back+.004*outer*bell(t,.138,.089)
      -.004*bell(t,.42,.066)*outer-.005*bell(t,.47,.060)*front
      -.003*bell(t,.49,.062)+.004*bell(t,.504,.05)*back
      +.0052*bell(t,.626,.098)*Math.max(0,side*nx*.65-nz*.48+ny*.44)
      +.0033*bell(t,.655,.107)*Math.max(0,-side*nx)
      -.0024*bell(t,.855,.091)
    )
    if(c.glove&&!c.base) {
      const cuff=smooth(.923,.936,t)*(1-smooth(.958,.968,t))
      d+=.0018*smooth(.92,.94,t)+.0031*cuff
    }
    const layer=side>0?c.sleeveL:c.sleeveR
    if(layer&&!c.base){
      const [a,b]=[[0,0],[.165,.955],[.42,.62],[.9,.985],[.165,.70]][layer]
      d+=.0018*smooth(a-.02,a,t)*(1-smooth(b,b+.01,t))
    }
  }else if(p===3){
    // Taper the heel over the sole plate. Roll the knitted collar down onto
    // the foot and lift the upper to meet it instead of a floating ring.
    const h=y+.82, foot=Math.abs(x)-.228
    const heel=smooth(.074,.022,z)
    const collar=heel*smooth(.058,.111,h)
    v.x+=side*foot*(-.16*collar+.15*bell(h,.024,.013))
    v.y+=.006*collar-.012*smooth(.114,.121,h)*heel
    v.y-=.004*bell(h,.02,.011)
    v.z+=.005*heel*collar
  }else if((p===0||p===28||p===2)&&y<.21&&y>-.743){
    // Offset lateral and medial heads of the gastrocnemius. Preserve a long
    // tibial edge anteriorly and a narrow Achilles transition into the shoe.
    const out=nx*side,posterior=Math.max(0,-nz)
    const t=(-y-.215)/.52
    const calf=.008*bell(t,.29,.15)*Math.max(0,out)+.010*bell(t,.365,.14)*Math.max(0,-out)
    const heel=-.004*bell(t,.763,.139)*Math.abs(nx)+.003*bell(t,.86,.071)*posterior
    const shin=.002*bell(t,.5,.25)*Math.max(0,nz)*bell(out,.31,.34)
    const knee=.0045*bell(t,0,.082)*Math.max(0,nz)-.003*bell(t,.073,.067)*Math.abs(nx)
    const quad=.005*bell(t,-.49,.26)*Math.max(0,out)+.004*bell(t,-.20,.105)*Math.max(0,-out)*Math.max(0,nz)
    d=strength*(calf*(.44+posterior)+heel+shin+knee+quad)
    if(p===0 && y>-.18) d-=.008*smooth(-.21,-.11,y)
    if(c.brace) d*=.33
    // Bring the paired adductors together below the crotch on heavy builds.
    const bulk=smooth(185,316,c.wt)
    if(p===2||p===28){
      const inner=bell(y,.08,.124)*smooth(.147,.035,Math.abs(x))
      v.x*=1-(.15+.28*bulk)*inner
      v.z+=.01*bulk*bell(y,.025,.19)*nz
    }
    if(p===0) d+=.0035*bell(t,.79,.18)
  }else if(p===15||p===16){
    const rim=smooth(-.211,-.125,y)
    const center=.165-.107*(y+.215)
    v.x-=side*(Math.abs(x)-center)*.081*rim
    v.z+=.012*rim*smooth(.061,.12,z)
    v.z+=.011*bell(y,-.144,.058)*smooth(.052,.107,z)
  }else if(p===0&&y>.814&&y<.94&&Math.abs(x)<.115){
    // Sternocleidomastoid pair from the ear towards the sternal notch.
    d=.0032*bell(Math.abs(x),.034+.34*(y-.86),.014)*smooth(.015,.084,z)*bell(y,.897,.047)
  }
  v.x+=nx*d;v.y+=ny*d;v.z+=nz*d
}

// Fit cuffs to the *deformed* forearm. The source sleeve was fitted separately
// to each sparse target, so adding those deltas can offset it from the wrist.
function bands(pt,P,original,n) {
  for(const side of [-1,1]){
    const skin=[],bands=[]
    for(let i=0;i<n;i++){
      if(original[i*3]*side<=0)continue
      const part=pt[4*i+3],t=pt[i*4]/255
      if(part===0&&t>.28&&t<.995)skin.push(i)
      if(part===20||part===17||part===18)bands.push(i)
    }
    for(const i of bands){
      const j=i*3
      let sum=0,x=0,y=0,z=0
      // Local inverse-distance skinning transfers offsets, preserving the
      // rest gap at the rim even for the coarse meshes.
      for(const k of skin){
        const q=k*3
        let r=(original[j]-original[q])**2+(original[j+1]-original[q+1])**2+(original[j+2]-original[q+2])**2
        const w=1/(r+1.3e5)**2
        sum+=w
        x+=w*(P[q]-original[q]*scale)
        y+=w*(P[q+1]-original[q+1]*scale)
        z+=w*(P[q+2]-original[q+2]*scale)
      }
      if(!sum)continue
      P[j]=original[j]*scale+x/sum
      P[j+1]=original[j+1]*scale+y/sum
      P[j+2]=original[j+2]*scale+z/sum
    }
  }
}

// Which lock each hair vertex belongs to. The close mesh stores them one after
// another. The reduced meshes interleave them, so look up the nearest vertex
// of the close mesh instead of counting, once per detail level.
const locks=new Map()
export function strands(H,lod){
  if(locks.has(lod))return locks.get(lod)
  const {n,p}=lodInfo(lod),pt=rd(H[lod].pt),hm=rd(H[lod].hm),out=new Uint8Array(n)
  const hair=i=>pt[4*i+3]===26||pt[4*i+3]===27
  if(lod==='hero'){
    let strand=-1,last=-1
    for(let i=0;i<n;i++)if(hair(i)){
      if(!i||pt[4*i-1]!==pt[4*i+3]){strand=-1;last=-1}
      if(last!==hm[4*i+3]){last=hm[4*i+3];strand++}
      out[i]=strand
    }
  }else{
    const id=strands(H,'hero'),q=lodInfo('hero').p,ref=rd(H.hero.pt),from={26:[],27:[]}
    for(let i=0;i<id.length;i++)from[ref[4*i+3]]?.push(i)
    for(let i=0;i<n;i++)if(hair(i)){
      let best=Infinity
      for(const k of from[pt[4*i+3]]){
        const d=(p[3*i]-q[3*k])**2+(p[3*i+1]-q[3*k+1])**2+(p[3*i+2]-q[3*k+2])**2
        if(d<best){best=d;out[i]=id[k]}
      }
    }
  }
  locks.set(lod,out)
  return out
}

const scratch=new Map()
const scale=1.6/32767
/** Fill one row range of the existing integer position/normal atlas.
 * The input quantized neutral mesh and all its offsets remain read-only. */
export function sculpt(H,lod,solution,profile,out,slot=0){
  const {n,p,ix,wd,m,rows}=lodInfo(lod)
  if(!scratch.has(lod)) scratch.set(lod,[new Float32Array(n*3),new Float32Array(n*3)])
  const [P,N]=scratch.get(lod)
  const {w,sk,size,goal}=solution,c={...profile,size,goal}
  const src=H[lod],pt=rd(src.pt),hm=rd(src.hm),uv=rd(src.uv),norm=rd(src.n_)
  P.set(p);N.fill(0)
  for(const key in m){
    if(!w[key])continue
    const [ids,D]=m[key]
    for(let i=0;i<ids.length;i++){
      const j=ids[i]*3
      P[j]+=w[key]*D[i*3];P[j+1]+=w[key]*D[i*3+1];P[j+2]+=w[key]*D[i*3+2]
    }
  }
  const v={lod,pt:[0,0,0,0],hm:[0,0,0,0]}
  const lock=strands(H,lod)
  for(let i=0,j=0,k=0;i<n;i++,j+=3,k+=4){
    v.i=i;v.part=pt[k+3]
    v.x=P[j]*scale;v.y=P[j+1]*scale;v.z=P[j+2]*scale
    v.rx=p[j]*scale;v.ry=p[j+1]*scale;v.rz=p[j+2]*scale
    v.nx=norm[k]/127;v.ny=norm[k+1]/127;v.nz=norm[k+2]/127
    v.u=uv[2*i]/65535;v.v=uv[2*i+1]/65535
    for(let a=0;a<4;a++){v.pt[a]=pt[k+a]/255;v.hm[a]=hm[k+a]/255}
    if(v.part===26||v.part===27){
      v.strand=lock[i]
    }
    anatomy(v,c)
    sculptUniform(v,c)
    sculptHead(v,c,w,sk,size)
    P[j]=v.x;P[j+1]=v.y;P[j+2]=v.z
  }
  if(c.wrist||c.elbowL||c.elbowR) bands(pt,P,p,n)
  // Rebuild smooth normals across the original UV welds after all passes.
  for(let t=0;t<ix.length;t+=3){
    const a=ix[t]*3,b=ix[t+1]*3,e=ix[t+2]*3
    const ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2]
    const vx=P[e]-P[a],vy=P[e+1]-P[a+1],vz=P[e+2]-P[a+2]
    const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx
    for(let i=0;i<3;i++){
      const j=wd[ix[t+i]]*3
      N[j]+=x;N[j+1]+=y;N[j+2]+=z
    }
  }
  for(let i=0,r=slot*rows*TW*4;i<n;i++,r+=4){
    const s=wd[i]*3
    let x=N[s],y=N[s+1],z=N[s+2]
    const f=1/(Math.abs(x)+Math.abs(y)+Math.abs(z)||1)
    x*=f;y*=f
    if(z<0){const a=(1-Math.abs(y))*Math.sign(x||1);y=(1-Math.abs(x))*Math.sign(y||1);x=a}
    const j=i*3
    if(!(Math.max(Math.abs(P[j]),Math.abs(P[j+1]),Math.abs(P[j+2]))<1.6))
      throw new Error('Invalid bind position at '+lod+' vertex '+i)
    out[r]=Math.round(P[j]/scale);out[r+1]=Math.round(P[j+1]/scale);out[r+2]=Math.round(P[j+2]/scale)
    out[r+3]=(Math.round((x+1)*127.5)<<8|Math.round((y+1)*127.5))-32768
  }
  return P
}
