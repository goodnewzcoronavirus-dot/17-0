// Run from the repo root via node studio/benchmark.cjs measure.cjs
const fs=require('node:fs')
module.exports=async(page,shot)=>{
  const result=await page.evaluate(async()=>{
    const gl=stage.rd.getContext()
    const gpu=gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
    const raf=()=>new Promise(requestAnimationFrame)
    const modes=[]
    for(const [mode,name,distance] of [['Studio','Idle',4.6],['Compare','Idle',4.6],['Field','Run',14.2],['Field','Sprint',8.6],['Field','Sprint',6.0]]){
      document.querySelector('[data-mode='+mode+']').click()
      await raf()
      const select=document.querySelector('#action')
      select.value=name;select.dispatchEvent(new Event('change'))
      stage.view.d=distance
      await raf()
      const warm=performance.now()
      while(performance.now()-warm<1800)await raf()
      let last=await raf(),start=last,ts=[]
      while(last-start<6000){
        let now=await raf()
        ts.push(now-last);last=now
      }
      ts.sort((a,b)=>a-b)
      const data={mode,name,distance,...getMetrics(),frames:ts.length,elapsedMs:Math.round(last-start),
        fps:+(ts.length*1000/(last-start)).toFixed(1),p95Ms:+ts[Math.floor(ts.length*.95)].toFixed(2)}
      modes.push(data)
    }
    return {browser:navigator.userAgent,gpu,dpr:devicePixelRatio,viewport:[innerWidth,innerHeight],modes}
  })
  fs.writeFileSync('studio/screens/desktop.json',JSON.stringify(result,null,2))
  console.log(JSON.stringify(result))
  await shot('field-detail')
}
