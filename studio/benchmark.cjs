const {chromium} = require("playwright-core")
const fs = require("node:fs")
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true})
 try{
 const page=await browser.newPage({viewport:{width:1440,height:960}})
 let failed=false
 page.on("console",m=>{if(m.type()==='error')failed=true;if(!m.text().includes('ReadPixels')) console.log(m.type(),m.text().slice(0,3000))})
 page.on("pageerror",e=>{failed=true;console.log("Page error",e)})
 const path=process.env.STUDIO_URL||'http://127.0.0.1:4170/studio/'
 await page.goto(path)
 const shot=async(name)=>{ await page.waitForTimeout(400);await page.screenshot({path:'studio/screens/'+name+'.png'}) }
 await page.waitForFunction(()=>!!window.studioReady,null,{timeout:25000})
 console.log(await page.evaluate(()=>{let gl=document.querySelector('canvas').getContext('webgl2');return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)}))
 fs.mkdirSync('studio/screens',{recursive:true})
 if(process.argv[2]) await require('./'+process.argv[2])(page,shot)
 else await shot('default')
 if(failed)throw Error('Browser reported an application or rendering error')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
