import http from 'node:http'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const types = { html:'text/html', js:'text/javascript', css:'text/css', json:'application/json', woff2:'font/woff2', jpg:'image/jpeg', webp:'image/webp', png:'image/png' }
const port = Number(process.env.PORT || 4170)
http.createServer(async (req,res) => {
  let path = new URL(req.url,'http://localhost').pathname
  if(path === '/') return res.writeHead(302,{location:'/studio/'}).end()
  if(path === '/studio/') path += 'index.html'
  if(!/^\/(studio|src3d|r|node_modules\/three\/build)\/[a-zA-Z0-9_./-]+$/.test(path) || path.includes('..')) return res.writeHead(404).end()
  try {
    const data = await readFile(root + path)
    res.writeHead(200,{'Content-Type':types[path.split('.').pop()] || 'application/octet-stream','Cache-Control':'no-cache'})
    res.end(data)
  } catch { res.writeHead(404).end() }
}).listen(port,'127.0.0.1',()=>console.log('17&0 Athlete Studio http://127.0.0.1:'+port+'/studio/'))
