import * as T from 'three'
import { R } from '../src3d/rig.js'

// Hard arches and hinged caps use the same profile, chest and shoulder
// dimensions as the overlying jersey. Only submit the under-shell when
// the kit is opened for inspection. The atlas renderer culls it otherwise.
export function padMeasurements(c){
  const p={Skill:-1,Hybrid:0,Power:1}[c.pads]
  return {p,cap:.024+.008*p, rise:.031+.007*p}
}
export function makePads(scene,c,b,sol){
  const P=[],rgb=[],ix=[],joints=[],weights=[]
  const {p,cap,rise}=padMeasurements(c)
  const {sin,cos,abs,PI}=Math
  const size=sol.size,unit=.0254/(2*PI*size)
  const rib=sol.goal.chest*unit
  const neck=Math.max(.093,sol.goal.neck*unit+.02)
  const black=0x191d22,foam=0x333841,slate=0x515761,silver=0xb2b7bb
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.57,metalness:.16,side:T.DoubleSide})
  for(const side of [1,-1]){
    const s=side>0?'L':'R',clav=R.ix['clav'+s],upper=R.ix['ua'+s]
    const shoulder=abs(b.J[upper][0]),edge=shoulder+.04+.014*p
    const shell=(w,h,point,color,blend=.0)=>{
      const start=P.length/3
      for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
        const u=i/w,v=j/h
        const [x,y,z]=point(u,v)
        P.push(side*x,y+.82,z)
        const t=new T.Color(typeof color==='function'?color(u,v):color)
        rgb.push(t.r,t.g,t.b)
        const a=typeof blend==='function'?blend(u,v):blend
        const chest=Math.max(0,Math.min(1,(.82-y)*5.5))*(1-a)
        joints.push(R.ix.chest,clav,upper)
        weights.push(chest,1-chest-a,a)
        if(i&&j){
          const k=start+j*(w+1)+i
          if(side>0)ix.push(k-w-2,k-w-1,k,k-w-2,k,k-1)
          else ix.push(k-w-2,k,k-w-1,k-w-2,k-1,k)
        }
      }
    }
    // Continuous front bib, neck arch and rear plate. The outer plate narrows
    // below the shoulder for space at the armpit.
    function arch(u,v,d=0){
      const a=(v-.5)*PI, top=Math.max(0,cos(a)), f=sin(a)
      const lo=.002+neck*top**5.7
      const hi=edge-.062*(1-top)
      const x=lo+(hi-lo)*u
      const y=.558+(top**.61)*(.345+rise*.45+.008*sin(PI*u))+.045*u**3*(1-top)+d*top
      const chestEase=.022*Math.sin(PI*top)+.007*p
      const z=.019+Math.sign(f)*abs(f)**.68*((f<0?.831:.844)*rib+.022+chestEase+d-.032*u**3)
      return [x,y,z]
    }
    shell(18,42,(u,v)=>arch(u,v),foam)
    shell(28,52,(u,v)=>arch(.04+.91*u,.018+.964*v,.008+.003*sin(PI*u)),(u,v)=>u<.05||u>.95||v<.03||v>.97?black:slate)
    for(const off of [.11,.82])shell(4,44,(u,v)=>arch(off+.043*u,.05+.90*v,.013),black)
    // Bridging webbing and two retention belts. The front-facing seam
    // remains split, while the plates share their anchor at the sternum.
    for(const h of [.091,.173,.79,.874]){
      shell(15,3,(u,v)=>{
        const [x,y,z]=arch(u*.88,h+v*.028,.019)
        return [x*u*1.1,y,z]
      },(u,v)=>u>.52&&u<.71?silver:black)
    }
    for(const a of [.05,.94])for(const u of [.18,.77]){
      shell(12,4,(i,j)=>arch(u+.052*j*cos(i*PI*2),a+.005*j*sin(i*PI*2),.017-.003*j*j),silver)
    }
    // Deltoid protector tucked under a narrower, rigid shoulder wing.
    for(const wing of [false,true]){
      function capPoint(u,v,d){
        const t=(v-.5)*(wing?2.58:2.83)
        const r=(wing?.105:.117)+.11*(rib-.185)+.002*p
        const x=shoulder+(wing?-.047:-.006)+u*((wing?.109:.095)+cap)-.024*(1-cos(t))
        const y=(wing?.832:.796)+rise*.38+(.093+d)*cos(t)-(wing?.045:.092)*u*u
        const z=.019+(r+.018+d)*sin(t)*(1-.12*u)
        return [x,y,z]
      }
      const blend=u=>wing?.07*u:.15+.43*u
      shell(18,30,(u,v)=>capPoint(u,v,0),black,blend)
      shell(18,30,(u,v)=>capPoint(.035+.923*u,.042+.916*v,.008),wing?slate:foam,blend)
      for(const d of [.31,.63]){
        shell(4,25,(u,v)=>capPoint(d+.062*u,.14+.72*v,.01+.003*sin(PI*u)),black,blend)
      }
      shell(5,26,(u,v)=>capPoint(.959+.042*u,.042+.916*v,.008*(1-u)),black,blend)
      shell(4,28,(u,v)=>capPoint(.873+.034*u,.04+.92*v,.010),wing?c.trim:silver,blend)
    }
  }
  const geometry=new T.BufferGeometry()
  const attr=new T.BufferAttribute(new Float32Array(P.length),3).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('position',attr)
  geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geometry.setIndex(ix)
  const mesh=new T.Mesh(geometry,material)
  mesh.name='Shoulder pad assembly'
  mesh.frustumCulled=false;mesh.receiveShadow=mesh.castShadow=true
  scene.add(mesh)
  return {
    update(){
      const m=b.m,a=attr.array
      for(let i=0;i<P.length;i+=3){
        for(let k=0;k<3;k++){
          let f=0
          for(let j=i;j<i+3;j++){
            const o=joints[j]*12+k*4
            f+=weights[j]*(m[o]*P[i]+m[o+1]*P[i+1]+m[o+2]*P[i+2]+m[o+3])
          }
          a[i+k]=f
        }
      }
      attr.needsUpdate=true
      geometry.computeVertexNormals()
    },
    dispose(){scene.remove(mesh);material.dispose();geometry.dispose()}
  }
}
