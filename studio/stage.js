import * as T from 'three'
import { AthleteBatch } from './athlete.js'
import { generate, looks } from './profile.js'
import { R } from '../src3d/rig.js'

// Small procedural light cards provide controlled reflections without an HDR download.
function environment(renderer) {
  const room=new T.Scene()
  room.background=new T.Color(.079,.092,.121)
  for(const [x,y,z,w,h,intensity] of [[-3,3,4,3,4,5],[3,1,2,.72,4,3],[-4,2,-3,1.5,6,3.8],[1,4,-4,4,1.8,4],[0,6,0,5,2.5,2.5]]){
    const card=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(intensity,intensity,intensity),side:T.DoubleSide}))
    card.position.set(x,y,z);card.lookAt(0,0,0);room.add(card)
  }
  const generator=new T.PMREMGenerator(renderer)
  const map=generator.fromScene(room,.012,.1,20,{size:128})
  generator.dispose()
  for(const mesh of room.children){mesh.geometry.dispose();mesh.material.dispose()}
  return map
}
const lights={
  Studio:[0xffecd8,3.15,-3.2,4.8,2.8,0xc5d9ff,.58,0xcee4ff,4.2,.37],
  Day:[0xfff1d7,3.3,3.5,6,1.2,0xcae2ff,1.7,0xffeed8,1.3,.72],
  Night:[0xdcebff,2.1,-1.8,5,1.3,0xacc4e6,.65,0x9abbff,5.7,.37]
}
const lineup=['QB','RB','WR','WR','TE','WR','OL','OL','OL','OL','OL','CB','S','LB','DL','LB','DL','DL','DL','LB','CB','S']
function fieldMesh(){
  const c=document.createElement('canvas');c.width=1024;c.height=1024
  const g=c.getContext('2d')
  g.scale(.5,.5)
  for(let y=0;y<2048;y+=32){
    g.fillStyle=y%256<128?'#204b37':'#244e3a'
    g.fillRect(0,y,2048,32)
    g.fillStyle='rgba(249,251,235,.75)'
    if(y%128===0)g.fillRect(0,y,2048,3)
    else for(let x=0;x<2048;x+=256) g.fillRect(x,y,15,2)
  }
  const noise=g.getImageData(0,0,1024,1024)
  let state=7391
  for(let i=0;i<noise.data.length;i+=4){
    state=Math.imul(state,1664525)+1013904223|0
    const grain=state/2147483648*12
    for(let k=0;k<3;k++)noise.data[i+k]+=grain
  }
  g.putImageData(noise,0,0)
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  return new T.Mesh(new T.PlaneGeometry(66,66),new T.MeshStandardMaterial({map:tex,roughness:.95}))
}
function contacts(count){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=128
  const g=canvas.getContext('2d'),fill=g.createRadialGradient(64,64,0,64,64,64)
  fill.addColorStop(0,'rgba(1,5,11,.9)');fill.addColorStop(.34,'rgba(1,5,11,.65)');fill.addColorStop(.69,'rgba(1,5,11,.15)');fill.addColorStop(1,'rgba(1,5,11,0)')
  g.fillStyle=fill;g.fillRect(0,0,128,128)
  const geo=new T.PlaneGeometry(1,1);geo.rotateX(-Math.PI/2)
  const mesh=new T.InstancedMesh(geo,new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false}),count)
  mesh.frustumCulled=false
  return mesh
}
export class Stage{
  constructor(canvas,assets){
    this.canvas=canvas;this.assets=assets
    const rd=this.rd=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})
    rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFShadowMap
    rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.03
    rd.info.autoReset=false
    this.env=environment(rd)
    this.camera=new T.PerspectiveCamera(29,1,.035,95)
    this.light='Studio';this.action='Idle';this.time=0;this.play=true;this.rate=1
    this.view={yaw:.31,pitch:.075,y:.98,x:0,d:4.45}
  }
  build(c,mode='Studio'){
    const field=mode==='Field',compare=mode==='Compare'
    if(mode!==this.mode){
      if(this.scenes&&((this.mode==='Field')!==field)){
        for(const tx of Object.values(field?this.assets.tx:this.assets.field))tx.dispose()
      }
      this.disposeScenes()
      this.mode=mode
      this.scenes=(compare?[true,false]:[false]).map(legacy=>{
        const scene=new T.Scene()
        scene.environment=this.env.texture
        const batch=new AthleteBatch(scene,this.assets,{legacy,field})
        const rim=new T.DirectionalLight(),key=new T.DirectionalLight(),fill=new T.HemisphereLight(0xf0f6ff,0x997970)
        rim.position.set(2.7,3,-3)
        key.castShadow=!field
        key.shadow.mapSize.set(1536,1536)
        key.shadow.bias=-.00024;key.shadow.normalBias=.004;key.shadow.radius=2.8
        Object.assign(key.shadow.camera,{near:.3,far:14,left:-1.75,right:1.75,top:1.75,bottom:-1.75})
        key.target.position.set(0,1,0)
        const floor=field?fieldMesh():new T.Mesh(new T.PlaneGeometry(28,28),new T.ShadowMaterial({opacity:.135}))
        floor.rotation.x=-Math.PI/2;floor.position.y=-.003;floor.receiveShadow=true
        const contact=contacts(field?22:2)
        scene.add(key,key.target,rim,fill,floor,contact)
        if(field){scene.background=new T.Color('#637687');scene.fog=new T.FogExp2(0x637687,.017)}
        return {scene,batch,key,rim,fill,floor,contact}
      })
      this.lighting(this.light)
      this.preset(field?'Field':'Default')
    }
    this.config=c
    for(const {batch} of this.scenes){
      if(!field)batch.fit(c)
      else lineup.forEach((pos,i)=>{
        const athlete=generate(c.seed+'-'+i,pos,i<11?c:looks.Frost)
        if(i>=11) athlete.primary=c.primary===looks.Frost.primary?'#962a39':looks.Frost.primary
        const used=batch.rows.slice(i<11?0:11).map(r=>r.c.num)
        while(used.includes(athlete.num))athlete.num=(athlete.num+1)%100
        const row=batch.fit(athlete,i,+(i>=11))
        const j=i%11
        row.at={x:((j%6)-(j<6?2.5:2))*1.42,z:3.6-(Math.floor(j/6)+2*Math.floor(i/11))*2.4}
      })
    }
  }
  disposeScenes(){
    for(const s of this.scenes||[]){
      s.batch.dispose();s.key.shadow.dispose()
      for(const m of [s.contact,s.floor]){m.geometry.dispose();m.material.map?.dispose();m.material.dispose();m.dispose?.()}
    }
  }
  lighting(name){
    this.light=name;this.canvas.dataset.light=name
    const [k,i,x,y,z,f,l,r,g,e]=lights[name]
    for(const {key,fill,rim,scene} of this.scenes){
      key.position.set(x,y,z);key.color.set(k);key.intensity=i
      fill.color.set(f);fill.intensity=l
      rim.color.set(r);rim.intensity=g
      scene.environmentIntensity=e
    }
  }
  preset(key){
    const field=this.mode==='Field'
    const v=this.view
    v.yaw=({Default:.31,Front:0,Side:Math.PI/2,Rear:Math.PI,Field:.24,Head:.19})[key]??0
    v.pitch=field?.39:key==='Head'?.018:.078
    v.x=0;v.y=field?.8:.98;v.d=field?14.2:key==='Head'?1.04:4.6
    this.focus=key==='Head'
  }
  draw(){
    const {rd,camera,canvas,view:v}=this
    const field=this.mode==='Field', n=this.scenes.length
    const w=canvas.clientWidth,h=canvas.clientHeight
    const ratio=Math.min(devicePixelRatio,field?1:1.75,Math.sqrt((field?1050000:2600000)/(w*h)))
    if(!w||!h)return
    const W=Math.round(w*ratio/n)*n,H=Math.round(h*ratio)
    if(canvas.width!==W||canvas.height!==H)rd.setSize(W,H,false)
    camera.aspect=W/H/n;camera.updateProjectionMatrix()
    const height=this.config.ht*.0254
    const action=this.action!=='Idle'
    const viewSafe=window.innerWidth>720?1+Math.max(0,(750-h)*.00035):1
    const distance=v.d*(field?Math.max(1,1.60/camera.aspect):this.focus?Math.max(1,.83/camera.aspect):Math.max(1,(action?.82:.53)/camera.aspect)*height/1.88*(action?1.19:1)*viewSafe)
    const sin=Math.sin(v.yaw),cos=Math.cos(v.yaw)
    rd.info.reset()
    rd.setScissorTest(true)
    for(const [index,{scene,batch,contact}] of this.scenes.entries()){
      const y=field?v.y:(v.y-.98)+height*(this.focus||window.innerWidth<=720?.508:.474)
      const center=new T.Vector3(v.x*cos,y,-v.x*sin)
      const direction=new T.Vector3(sin*Math.cos(v.pitch),Math.sin(v.pitch),cos*Math.cos(v.pitch))
      camera.position.copy(center).addScaledVector(direction,distance)
      this.progress=batch.update(this.action,this.time,camera.position)
      const body=batch.rows[0].b
      if(this.focus&&!field)center.add(new T.Vector3().fromArray(body.P[R.ix.head])).add(new T.Vector3(0,.042-height*.508,.042))
      camera.position.copy(center).addScaledVector(direction,distance)
      camera.position.y=Math.max(.065,camera.position.y)
      camera.lookAt(center)
      const matrix=new T.Matrix4()
      if(field){
        for(const [i,{at}] of batch.rows.entries()) contact.setMatrixAt(i,matrix.makeScale(1.35,1,.92).setPosition(at.x,.001,at.z))
      }else for(const [i,k] of ['footL','footR'].entries()){
        const [x,y,z]=body.P[R.ix[k]],r=Math.max(.2,Math.min(1,1.35-y*4.2))
        contact.setMatrixAt(i,matrix.makeScale(.38*r,1,.62*r).setPosition(x,.001,z+.066))
      }
      contact.instanceMatrix.needsUpdate=true
      rd.setScissor(index*W/n,0,W/n,H);rd.setViewport(index*W/n,0,W/n,H)
      rd.render(scene,camera)
    }
    rd.setScissorTest(false)
  }
}
