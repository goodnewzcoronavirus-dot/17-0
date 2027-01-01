import { build } from 'esbuild'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { textureNames } from './assets.js'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const read=path=>readFile(path,'utf8')
const files=['body.json','body.bin','move.json','move.bin','tape.json','saira500.woff2','saira800.woff2',
  ...textureNames.map(k=>k+(k==='hair'?'.webp':'.jpg'))]
const mime={jpg:'image/jpeg',webp:'image/webp',woff2:'font/woff2',json:'application/json',bin:'application/octet-stream'}
const assets={}
for (const path of files) {
  const data=await readFile('r/'+path)
  assets[path]='data:'+mime[path.split('.').pop()]+';base64,'+data.toString('base64')
}
const bundle=await build({entryPoints:['studio/studio.js'],bundle:true,write:false,format:'iife',
  target:['safari16','chrome111'],minify:true,legalComments:'inline'})
const css=(await read('studio/style.css')).replace(/url\(\.\.\/r\/(.*?)\)/g,(_,name)=>'url('+assets[name]+')')
const credits=await Promise.all(['CREDITS.txt','studio/Saira-OFL.txt','node_modules/three/LICENSE'].map(read))
const notice=credits.join('\n\n').replaceAll('</','<\\/')
const js='globalThis.STUDIO_ASSETS='+JSON.stringify(assets)+';\n'+bundle.outputFiles[0].text
const html=(await read('studio/index.html'))
  .replace(/<link rel="stylesheet".*?>/,()=>'<style>'+css+'</style>')
  .replace(/<script type="importmap">.*?<\/script>/,'')
  .replace(/<script type="module".*?<\/script>/,()=>'<script type="text/plain" id="licenses">'+notice+'</script>\n<script>'+js.replaceAll('</script','<\\/script')+'</script>')
await mkdir('dist',{recursive:true})
const path='dist/17-0-Athlete-Studio.html'
await writeFile(path,html)
console.log(path,(Buffer.byteLength(html)/1048576).toFixed(2)+' MiB')
