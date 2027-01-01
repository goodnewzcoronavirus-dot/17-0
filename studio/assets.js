import * as T from 'three'
import { rigInit } from '../src3d/rig.js'
import { shapeInit } from '../src3d/shape.js'

export const textureNames = ['skin','skin_n','hand','hand_n','cloth_n','helm_n','weave_n','hair']
export const url = path => globalThis.STUDIO_ASSETS?.[path] || '../r/'+path
const file = async path => {
  const response = await fetch(url(path))
  if (!response.ok) throw new Error('Missing '+path)
  return path.endsWith('json') ? response.json() : response.arrayBuffer()
}
export async function loadAssets() {
  const loader = new T.TextureLoader(), tx = {}
  const [H,B,M,D,tape] = await Promise.all([
    ...['body.json','body.bin','move.json','move.bin','tape.json'].map(file),
    ...textureNames.map(async name => {
      const t = tx[name] = await loader.loadAsync(url(name+(name==='hair'?'.webp':'.jpg')))
      if(name !== 'hair') t.wrapS=t.wrapT=T.RepeatWrapping
      t.anisotropy=4
    }),
    document.fonts.load('800 24px "Saira Condensed"')
  ])
  // The game uses both a dedicated hand albedo and a separate hand normal.
  // Pack them side by side for the inspector to leave room for the shadow map.
  const atlas=document.createElement('canvas')
  const g=atlas.getContext('2d')
  atlas.width=2048
  atlas.height=1024
  g.drawImage(tx.hand.image,0,0,1024,1024)
  g.drawImage(tx.hand_n.image,1024,0,1024,1024)
  tx.hand.dispose()
  tx.hand_n.dispose()
  delete tx.hand_n
  tx.hand=new T.CanvasTexture(atlas)
  tx.hand.anisotropy=4
  shapeInit(H,B,tape)
  rigInit(H,M,D)
  const field={}
  for(const key of ['skin','skin_n','cloth_n','helm_n','weave_n']){
    const source=tx[key].image, small=document.createElement('canvas')
    const ratio=Math.min(1,(key==='weave_n'?256:1024)/source.width)
    small.width=source.width*ratio;small.height=source.height*ratio
    small.getContext('2d').drawImage(source,0,0,small.width,small.height)
    field[key]=new T.CanvasTexture(small)
    field[key].wrapS=field[key].wrapT=T.RepeatWrapping
  }
  return {H,B,tx,field}
}
