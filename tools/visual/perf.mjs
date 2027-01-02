// node tools/visual/perf.mjs <game> [condition] [levels]   Draw calls, triangles and time per frame during a live play, at each quality level.
// Runs on software graphics: the draw counts carry over to a phone, the milliseconds only compare one build with another.
import {open,match,step} from './rig.mjs';const root=process.argv[2]||'.',tod=process.argv[3]||'day',lv=(process.argv[4]||'0,1,2,3').split(',').map(Number);
for(const lvl of lv){const g=await open(root,{lvl,dpr:2});try{await match(g.pg,tod);await g.pg.evaluate(()=>{if(G.phase==='set'||G.phase==='pre')snap()});await step(g.pg,25);
const r=await g.pg.evaluate(()=>{const S=M3D._.S,find=(o,d)=>{for(const k in o){const v=o[k];if(v&&v.isWebGLRenderer||v&&v.info&&v.info.render&&v.getContext)return v}},R=find(M3D._)||find(S);if(!R)return Object.keys(M3D._).concat(Object.keys(S));
 const gl=R.getContext(),px=new Uint8Array(4),js=[],t=[];let c,n;R.info.autoReset=false;for(let i=0;i<12;i++){R.info.reset();const a=Date.now();__tick(4);const b=Date.now();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(i>2){js.push(b-a);t.push(Date.now()-a)}c=R.info.render.calls;n=R.info.render.triangles}
 const m=a=>a.sort((x,y)=>x-y)[a.length>>1];return{phase:G.phase,calls:c,tris:n,script:m(js),frame:m(t),textures:R.info.memory.textures,buf:[gl.drawingBufferWidth,gl.drawingBufferHeight]}});
console.log(lvl,JSON.stringify(r),g.errs.slice(0,2).join('|'))}catch(e){console.log(lvl,String(e).slice(0,300))}await g.close()}
