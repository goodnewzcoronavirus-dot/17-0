module.exports=async(page,shot)=>{
 await page.setViewportSize({width:940,height:800})
 await page.click('[data-tab=Gear]')
 await page.check('[data-key=inspectPads]')
 await page.click('#expand')
 await page.evaluate(()=>{stage.play=false;stage.view.d=2.42;stage.view.y=1.42})
 await shot('pad-front')
 await page.evaluate(()=>{stage.view.yaw=1.83})
 await shot('pad-side')
 await page.evaluate(()=>{stage.view.yaw=3.2;stage.action='Catch';stage.time=.49})
 await shot('pad-action')
}
