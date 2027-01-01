module.exports=async(page,shot)=>{
  await page.setViewportSize({width:980,height:830})
  await page.click('#play')
  await page.click('#expand')
  await page.mouse.move(0,0)
  for(const [key,cam,fields,motion,time] of [
   ['first','Default',{}],['runner','Front',{pos:'RB',num:28,sleeve:'Cap',towel:'Off'}],['oline','Front',{pos:'OL',num:72,sleeve:'Long',brace:true,mask:2}],
   ['profile','Head',{helmet:false}],['loc','Head',{helmet:false,hair:5,beard:.79,yaw:1.55}],['cb','Rear',{pos:'CB',num:25,plate:true}],
   ['run','Front',{},'Run',.33],['catch','Side',{},'Catch',.56],['throw','Default',{},'Throw',1.75],['sprint','Default',{},'Sprint',.12]
  ]){
   await page.evaluate(([cam,f,m,t])=>{const s=stage;s.build({...initial,...(f.pos?preset(f.pos):{}),...f});s.action=m||'Idle';s.time=t||0;s.preset(cam);if(f.yaw)s.view.yaw=f.yaw;s.draw()},[cam,fields,motion,time])
   await shot('review-'+key)
  }
  console.log(await page.evaluate(()=>getMetrics()))
}
