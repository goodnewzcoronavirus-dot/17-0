// Estimate only the geometry and texture allocations visible to Three.
// Browser overhead, CPU arrays, driver alignment and the default framebuffer vary.
export function memory(stage){
  const visited=new Set()
  let bytes=0
  function texture(tex) {
    if(!tex||visited.has(tex)||!tex.image)return
    visited.add(tex)
    if(tex===stage.env.texture){
      bytes+=stage.env.width*stage.env.height*6*8*4/3
      return
    }
    const {data,width,height}=tex.image
    bytes+=data?.byteLength??width*height*4*(tex.generateMipmaps?4/3:1)
  }
  function attr(a){
    if(!a||visited.has(a))return
    visited.add(a)
    bytes+=a.array.byteLength
  }
  texture(stage.env.texture)
  for(const [name,t] of Object.entries(stage.mode==='Field'?stage.assets.field:stage.assets.tx)){
    if(name!=='hair'||stage.mode==='Compare')texture(t)
  }
  for(const {scene,batch,key} of stage.scenes){
    const p=batch.pp
    for(const tex of [p.at,p.bt,p.kitT,p.nameT,p.U.tDig.value,...Object.values(p.S)])texture(tex)
    if(key.castShadow) bytes+=key.shadow.mapSize.x*key.shadow.mapSize.y*8
    scene.traverse(o=>{
      if(!o.geometry)return
      texture(o.material.map)
      attr(o.instanceMatrix)
      attr(o.geometry.index)
      for(const a of Object.values(o.geometry.attributes))attr(a)
    })
  }
  return bytes
}
export function metrics(stage){
  const {rd,canvas}=stage
  const lods={hero:0,l0:0,l1:0,l2:0}
  let meshTriangles=0
  for(const {batch} of stage.scenes)for(const x of batch.pp.ms)if(x){
    lods[x.l]+=x.n
    meshTriangles+=x.n*Math.min(x.m.geometry.index.count,x.m.geometry.drawRange.count)/3
  }
  return {width:canvas.width,height:canvas.height,triangles:rd.info.render.triangles,calls:rd.info.render.calls,
    meshTriangles,estimatedMiB:+(memory(stage)/1048576).toFixed(1),lods}
}
