// Opens the game in a headless browser with time and luck under control, so two builds can be photographed doing exactly the same thing.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {chromium} from 'playwright-core';
const MIME={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',jpg:'image/jpeg',png:'image/png',webp:'image/webp',woff2:'font/woff2',mp3:'audio/mpeg'};
export function serve(root){root=path.resolve(root);return new Promise(ok=>{const s=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':MIME[f.split('.').pop()]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(0,'127.0.0.1',()=>ok({url:`http://127.0.0.1:${s.address().port}/`,close:()=>s.close()}))})}
export async function open(root,{lvl=2,dpr=1.5,w=874,h=402,touch=true,store={}}={}){const srv=await serve(root),exe=['/opt/pw-browsers/chromium/chrome-linux64/chrome','/opt/pw-browsers/chromium','/usr/bin/google-chrome'].find(p=>fs.existsSync(p)&&fs.statSync(p).isFile());
  const br=await chromium.launch({executablePath:process.env.CHROME||exe,args:['--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
  const cx=await br.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr,hasTouch:touch,isMobile:false}),pg=await cx.newPage(),errs=[];pg.on('pageerror',e=>errs.push(String(e)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await pg.addInitScript(({lvl,store})=>{localStorage.setItem('gridiron_3dq',lvl);for(const k in store)localStorage.setItem(k,store[k]);
    let s=1;const real=Math.random;window.__seed=n=>{s=n||1;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647}};window.__unseed=()=>{Math.random=real};
    const raf=window.requestAnimationFrame.bind(window);let man=false,Q=[],vt=0;const pn=performance.now.bind(performance);window.__manual=()=>{man=true;vt=pn();performance.now=()=>vt};window.requestAnimationFrame=f=>man?Q.push(f):raf(t=>man?Q.push(f):f(t));
    window.__tick=(ms=1000/60)=>{vt+=ms;const q=Q;Q=[];for(const f of q)f(vt)}},{lvl,store});
  await pg.goto(srv.url+'play.html?noframe');await pg.waitForFunction(()=>window.M3D&&typeof practice==='function');
  return{pg,errs,async close(){await br.close();srv.close()}}}
/** start a practice game in the given conditions, seeded, with the clock in our hands */
export async function match(pg,tod,seed=7){await pg.evaluate(t=>{M3D.noAdapt=true;M3D.tod=t;__seed(5);try{AUD.sfx=AUD.crowd=0}catch(e){}practice()},tod);
  await pg.waitForFunction(()=>window.M3D&&M3D._&&M3D._.S&&M3D._.S.act&&M3D._.S.hel,null,{timeout:240000,polling:200});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(3500);
  await pg.evaluate(async s=>{__manual();await new Promise(r=>setTimeout(r,300));clearTimeout(pracNext.h);__seed(s);pracNext();clearTimeout(pracNext.h);M3D.nodraw=true;for(let i=0;i<60;i++)__tick();M3D.nodraw=false;__tick();__tick()},seed)}
export const step=(pg,n,ms=1000/60)=>pg.evaluate(({n,ms})=>{M3D.nodraw=true;for(let i=0;i<n-1;i++)__tick(ms);M3D.nodraw=false;__tick(ms)},{n,ms});
/** the picture itself, without the score bug */
export async function shot(pg,file,{hud=false}={}){await pg.evaluate(h=>{document.querySelectorAll('#tbtns *,#bug,#vBtn,#pracBar,#hint,#keys,#tc,#tbtns,#joy,#m3h,#callbar,#toast').forEach(e=>e.style.visibility=h?'':'hidden')},hud);await pg.evaluate(()=>__tick(.01));await pg.evaluate(()=>__tick(.01));await pg.screenshot({path:file,type:/png$/.test(file)?'png':'jpeg',...(/png$/.test(file)?{}:{quality:92})})}
