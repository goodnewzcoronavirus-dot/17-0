// Optional close views for the local Playwright renderer.
module.exports = async (page, shot) => {
  const views = {
    mask:[.32,{}],
    profile:[1.58,{}],
    rear:[2.95,{finish:'Gloss'}],
    cage:[-.38,{mask:2,visor:'Dark',finish:'Matte',shell:'#f0f1f2'}],
    proud:[.05,{helmet:false}],
    curl:[1.13,{helmet:false,hair:3,beard:.75,face:-.5,nose:-.5,jaw:-.5}],
    short:[-.45,{helmet:false,hair:4,tone:.23,hairCol:'#6c3d21',beard:.24,eyes:'#47658a'}],
    buzz:[.72,{helmet:false,hair:1,tone:.96,face:.6,nose:.8,jaw:.75}],
    fade:[-.52,{helmet:false,hair:2,tone:.46,beard:.7}],
    locks:[1.92,{helmet:false,hair:5,tone:.86,beard:.7}],
    long:[.80,{helmet:false,hair:6,tone:.22,beard:.7,hairCol:'#604324'}]
  }
  for (const key of process.argv.slice(3).length ? process.argv.slice(3) : Object.keys(views)) {
    await page.evaluate(([yaw,config])=>{
      const s=window.stage
      s.play=false
      s.build({...window.initial,...config})
      s.preset('Head')
      s.view.yaw=yaw
      s.view.d=.95
      s.draw()
    },views[key])
    await shot('head-'+key)
  }
}
