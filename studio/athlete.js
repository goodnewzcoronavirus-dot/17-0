import * as T from 'three'
import { People, PE } from '../src3d/people.js'
import { Body } from '../src3d/rig.js'
import { rd } from '../src3d/shape.js'
import { resolve, attributes, normalize } from './profile.js'
import { sculpt } from './anatomy.js'
import { headShader,headDepth,headDetail } from './head.js'
import { uniformShader } from './uniform.js'
import { kit } from './kit.js'
import { pose } from './motion.js'
import { makePads } from './pads.js'

export function studioShader(sh,hero,tailor=hero){
  headShader(sh,hero)
  uniformShader(sh,tailor)
  sh.vertexShader='varying vec2 printXY;\n'+sh.vertexShader
    .replace('vRest=position*1.6;', 'vRest=position*1.6;printXY=sP.xy;')
    .replace('float bdL=hm.y*vA5.w;', 'float bdL=hm.y*vA5.w*smoothstep(.055,.092,vRest.z+.32*(1.-vRest.y));')
  sh.fragmentShader='varying vec2 printXY;\n'+sh.fragmentShader
    .replace('(back>.5?-rp.x:rp.x)/ (','(back>.5?-printXY.x:printXY.x)/ (')
    .replace('((back>.5?.27:.25)*bg)+.5,(v-(back>.5?.525:.560))/((back>.5?.245:.205)*bg)',
      '((back>.5?.277:.266)*vA3.y)+.5,(rp.y-(back>.5?.467:.471))/((back>.5?.275:.247)*bg)')
    .replace('(.525+.245*bg+.004)','(.467+.275*bg+.004)')
    .replace('if(back>.5&&uNear>.5)',`
      if(back<.5 && uNear>.5 && vRN.z>.37 && abs(printXY.x)<.098 && rp.y>.759 && rp.y<.791){
        vec2 label=vec2(printXY.x/.196+.5,(rp.y-.759)/.032);
        float logo=texture2D(tName,vec2(label.x,(30.+label.y)/112.)).r;
        col=mix(col,TC(2),smoothstep(.22,.72,logo));
      }
      if(back>.5&&uNear>.5)`)
    .replace('bd=vHm.y*vA5.w;', 'bd=vHm.y*vA5.w*smoothstep(.057,.091,rp.z+.32*(1.-rp.y));')
    .replace('vec3(.20,.21,.225)', 'TC(7)*.60+vec3(.011)')
    .replace('vec3(.055,.058,.064)','vec3(.018,.022,.029)')
    .replace('ro=.58-.16*vA2.w;', 'ro=.59-.13*vA2.w;')
    .replace('oGloss=vA2.w;',`
      oGloss=vA2.w;
      if(rp.y>.79 && abs(rp.x)<.154){
        ao*=.47+.53*smoothstep(.90,1.0,rp.y);
        if(vA4.z>.5) ao*=.43+.57*smoothstep(1.12,.955,rp.y);
      }`)
    .replace('col=sc;ro=.72;', 'col=sc*(.90+.10*vn(vU*380.));ro=.72;')
    .replace('if(part==20.)c=vA3.w<.5?vec3(.76):TC(0);','if(part==20.)c=vec3(.77);')
    .replace('if(part==20.){col*=.85+', 'if(part==20.){if(vU.y<.14||vU.y>.86)col=TC(1);col*=.85+')
    .replace('if(arm<.965&&hand<.5)col=gl<1.5?TC(1)*.8+.03:vec3(.7);','')
    .replace('col=kc*(.86+.14*rib);','col=kc*(.72+.28*rib);')
    .replace('col*=.72+.28*smoothstep(.012,.035,h);',`
      if(h>.097&&z<.039) col=TC(8);
      if(abs(vRN.x)>.42&&h>.025&&z<.117){
        float zig=abs(h-.046-.33*(z-.06));
        col=mix(col,ac,1.-smoothstep(.003,.004,zig));
      }
      col*=.60+.4*smoothstep(.012,.035,h);`)
    .replace('col*=.88+.24*vn','col*=.94+.12*vn')
    .replace('ro=.74+ro*0.;','ro=.75+.08*(w.b-.5);')
    .replace('if(part>.5&&part<3.)col*=.80;', 'if(part>.5&&part<3.)col*=.94;')
    .replace('ro=.50;', 'ro=.65;')
    .replace('float seam=smoothstep(.06,.0,abs(fract(vU.x*38.)-.5))*.0;', '')
    .replace('ro=mix(.62,.38,palm);',`
      float seam = 1.-smoothstep(.018,.05,abs(fract(arm*29.)-.5));
      col*=1.-.13*seam;
      if(arm<.966 && hand<.82) col=mix(TC(8),TC(1),smoothstep(.948,.952,arm));
      ro=mix(.61,.43,palm);`)
}
function handAtlas(sh){
  sh.fragmentShader=sh.fragmentShader
    .replace('texture2D(tHand,h2+vec2(0.,.5))','texture2D(tHand,h2*vec2(.5,1.)+vec2(0.,.5))')
    .replace('texture2D(tHand,h2)','texture2D(tHand,h2*vec2(.5,1.))')
    .replace('texture2D(tHandN,hu)','texture2D(tHand,hu*vec2(.5,1.)+vec2(.5,0.))')
}
// tailor: seams and microfolds on a field level that the camera can get close to.
export function patch(material,hero,depth=false,tailor=hero){
  const compile=material.onBeforeCompile
  material.onBeforeCompile=(sh,renderer)=>{
    compile(sh,renderer)
    if(depth)headDepth(sh,hero)
    else {
      studioShader(sh,hero,tailor)
      if(hero)handAtlas(sh)
    }
  }
  material.customProgramCacheKey=()=>'studio1-'+hero+'-'+depth+'-'+tailor
  material.side=T.DoubleSide
  material.shadowSide=T.DoubleSide
}
export function hiddenParts(c){
  const hidden=new Set([7,19,21,25,30,31,32,33])
  if(!c.helmet||c.base) for(const part of [4,5,6,13,14])hidden.add(part)
  for(const part of [5,13,14])if(part!==[5,13,14][c.mask])hidden.add(part)
  if(c.base)for(const part of [1,2,11,15,16,17,18,20,22,23,24])hidden.add(part)
  else hidden.add(28)
  if(!c.brace){hidden.add(15);hidden.add(16)}
  if(!c.elbowL)hidden.add(17)
  if(!c.elbowR)hidden.add(18)
  if(!c.wrist)hidden.add(20)
  if(c.towel!=='Front')hidden.add(22)
  if(c.towel!=='Back')hidden.add(23)
  if(c.hair!==5)hidden.add(26)
  if(c.hair!==6)hidden.add(27)
  return hidden
}
// Do not submit hidden kit triangles in the close view. The source index
// array belongs to the read-only packed asset and is shared with comparison.
export function selectParts(geometry,src,c,hidden=hiddenParts(c)){
  const from=rd(src.ix),parts=rd(src.pt)
  if(geometry.index.array.buffer===from.buffer)
    geometry.setIndex(new T.BufferAttribute(new Uint16Array(from.length),1))
  const out=geometry.index.array
  let count=0
  for(let i=0;i<from.length;i+=3){
    if(hidden.has(parts[from[i]*4+3]))continue
    out[count++]=from[i];out[count++]=from[i+1];out[count++]=from[i+2]
  }
  geometry.index.needsUpdate=true
  geometry.setDrawRange(0,count)
}
export class AthleteBatch{
  constructor(scene,assets,{legacy=false,field=false}={}){
    this.H=assets.H
    this.scene=scene
    this.legacy=legacy
    this.field=field
    this.rows=[]
    PE.sun.value.w=0
    const pp=this.pp=new People(scene,assets.H,assets.B,field?assets.field:assets.tx,field?22:1,field?['l0','l1','l2']:['hero'],field?2:1)
    pp.name(30,'VELOCITY')
    for(const x of pp.ms) if(x){
      x.m.castShadow=x.m.receiveShadow=!field
      if(!legacy){
        patch(x.m.material,!field)
        patch(x.m.customDepthMaterial,!field,true)
      }else{
        const m=x.m.material,compile=m.onBeforeCompile
        m.onBeforeCompile=(sh,rd)=>{compile(sh,rd);handAtlas(sh)}
        m.customProgramCacheKey=()=>'legacy-atlas'
      }
    }
  }
  fit(input,row=0,team=0){
    const c=normalize(input), pp=this.pp
    this.rows[row]?.detail?.dispose()
    const sol=resolve(c,this.legacy)
    const b=new Body(1,sol.size,sol.sk)
    const lods=Object.keys(pp.S)
    if(this.legacy) pp.shape(row,sol.w,lods)
    else for(const lod of lods){
      const tex=pp.S[lod]
      sculpt(this.H,lod,sol,c,tex.image.data,row)
      tex.needsUpdate=true
    }
    if(!this.field&&!this.legacy)selectParts(pp.G.hero,this.H.hero,c)
    const previous=this.rows[row]?.c
    if((row===0||row===11)&&(!previous||['primary','accent','trim','shell','pants','cage','sockColor','layerColor','finish'].some(k=>previous[k]!==c[k])))pp.setKit(team,kit(c))
    const attrs=attributes(c,row,team,this.legacy)
    attrs[13]=Math.min(1.21,Math.max(.89,sol.goal.chest/sol.size/46))
    pp.setAct(row,attrs)
    if(previous?.name!==c.name)pp.name(row,c.name.split(/\s+/).at(-1).toUpperCase())
    let detail=null
    if(!this.field&&!this.legacy){
      if(c.inspectPads)detail=makePads(this.scene,c,b,sol)
      else if(c.helmet&&!c.base)detail=headDetail(this.scene,c,b)
    }
    this.rows[row]={c,sol,b,detail}
    return this.rows[row]
  }
  update(name,time,camera){
    const pp=this.pp
    pp.begin()
    let progress
    for(let i=0;i<this.rows.length;i++){
      const {b,detail,at}=this.rows[i]
      const t=pose(b,name,time,this.field?i*.173:0)
      if(!i) progress=t
      let lod=-1
      if(at){
        const {x,z}=at,dist=Math.hypot(camera.x-x,camera.y-1,camera.z-z)
        lod=dist<6?0:dist<14.8?1:2
        for(let j=0;j<b.m.length;j+=12){b.m[j+3]+=x;b.m[j+11]+=z}
      }
      detail?.update()
      pp.setBones(i,b.m)
      pp.put(lod,i)
    }
    pp.end()
    return progress
  }
  dispose(){
    for(const {detail} of this.rows)detail?.dispose()
    for(const x of this.pp.ms)if(x){
      this.scene.remove(x.m)
      x.m.material.dispose()
      x.m.customDepthMaterial.dispose()
      x.m.geometry.dispose()
    }
    this.pp.dispose()
  }
}
