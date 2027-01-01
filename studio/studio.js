import { Stage } from './stage.js'
import { loadAssets } from './assets.js'
import { normalize, initial, looks, preset, positions, enums, bounds, unitKeys, generate } from './profile.js'
import { duration } from './motion.js'
import { icon } from './icons.js'
import { metrics } from './metrics.js'

const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const on=(id,fn)=>$('#'+id).addEventListener('click',fn)
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const pretty=h=>Math.floor(h/12)+'′ '+h%12+'″'
const format=(k,x)=>k==='ht'?pretty(x):k==='wt'?x+' lb':Math.round(x*100)+(unitKeys.includes(k)?'%':'')
let s,c={...initial},tab='Body',mode='Studio',spin=false,dirty=false,stats=false,timer
for(const el of all('[data-icon]'))el.innerHTML=icon(el.dataset.icon)
function toast(message){
  clearTimeout(timer)
  $('#toast').textContent=message
  $('#toast').hidden=false
  timer=setTimeout(()=>$('#toast').hidden=true,2600)
}
const group=(name,...children)=>'<div class="group"><h3 class="caps">'+name+'</h3><div class="stack">'+children.join('')+'</div></div>'
const range=(k,label)=>{
  const [lo,hi]=k==='ht'?[66,82]:k==='wt'?bounds(c.ht):[unitKeys.includes(k)?0:-1,1]
  return '<div><label class="line" for="'+k+'">'+label+'<output id="o-'+k+'"></output></label><input type="range" data-key="'+k+'" id="'+k+'" min="'+lo+'" max="'+hi+'" step="'+(hi>1?1:.01)+'"></div>'
}
function choices(options){
  return Object.entries(options).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')
}
const pick=(k,label,options)=>'<label class="row">'+label+'<select data-key="'+k+'">'+choices(options||Object.fromEntries(enums[k].map(n=>[n,n])))+'</select></label>'
const check=(k,label,type='checkbox')=>'<label class="row">'+label+'<input data-key="'+k+'" type="'+type+'" '+(k==='num'?'min="0" max="99"':'maxlength="26"')+'></label>'
const layers=['Bare','Full sleeve','Elbow band','Wrist tape','Half sleeve']
function panel(){
  switch(tab){
    case 'Body': return group('Position preset','<select id="position" data-key="pos" aria-label="Position preset">'+choices(Object.fromEntries(Object.entries(positions).map(([k,v])=>[k,k+'   ·   '+v])))+'</select>')+
      group('Measurements',range('ht','Height'),range('wt','Weight'))+
      group('Build',range('muscle','Muscularity'),range('fat','Body fat'),range('belly','Abdominal fullness'),range('frame','Shoulder width'),range('chest','Chest size'),range('waist','Waist size'),range('neck','Neck thickness'))+
      group('Proportions',range('arms','Arm thickness'),range('legs','Leg thickness'),range('armL','Arm length'),range('legL','Leg length'),range('torso','Torso length'))
    case 'Face':return group('Identity',check('name','Name','text'),check('helmet','Helmet'),range('tone','Skin tone'),
      '<div class="swatches">'+['#f4d2b7','#e4b494','#cf9572','#ac7050','#885033','#643823','#422519'].map((x,i)=>'<button title="Skin tone '+(i+1)+'" data-tone="'+i/6+'" style="background:'+x+'"></button>').join('')+'</div>')+
      group('Features',range('face','Facial structure'),range('jaw','Jaw width'),range('nose','Nose profile'),range('asym','Asymmetry'),check('eyes','Eye color','color'))+
      group('Hair',pick('hair','Hairstyle',['Shaved','Buzz cut','Fade','Curls','Crop','Locs','Long']),check('hairCol','Hair color','color'),range('beard','Facial hair'))
    case 'Gear':return group('Helmet',check('helmet','Helmet'),pick('mask','Facemask',['Open','Skill','Reinforced']),pick('visor','Visor'),pick('finish','Shell finish'))+
      group('Protection',pick('pads','Shoulder pads'),check('inspectPads','Inspect pads over base layer'),check('plate','Backplate'),check('brace','Knee braces'),check('elbowL','Left elbow pad'),check('elbowR','Right elbow pad'))+
      group('Accessories',pick('glove','Gloves',['Bare hands','White','Black','Team color']),pick('sleeveL','Left arm',layers),pick('sleeveR','Right arm',layers),check('wrist','Wristbands'),pick('towel','Towel'),check('spat','Cleat tape'))
    case 'Uniform':return group('Uniform',check('base','Compression kit'),check('num','Jersey number','number'),pick('sleeve','Sleeve cut'),range('fit','Jersey ease'),pick('sock','Socks',['Crew','High','Low']),pick('shoe','Cleats',['White','Black','Team color']))+
      group('Team colors','<div class="swatches">'+Object.entries(looks).map(([name,l])=>'<button data-look="'+name+'" title="'+name+'" style="background:linear-gradient(115deg,'+l.primary+' 60%,'+l.trim+' 60% 72%,'+l.pants+' 72%)"></button>').join('')+'</div>',
      ...Object.entries({primary:'Jersey',accent:'Lettering',trim:'Accent',shell:'Helmet',cage:'Facemask',pants:'Pants',sockColor:'Socks',layerColor:'Compression layer'}).map(([k,label])=>check(k,label,'color')))
  }
}
function fill(input){
  input.style.setProperty('--fill',((input.value-input.min)/(input.max-input.min)*100)+'%')
}
function values(){
  const wt=$('#wt')
  if(wt)[wt.min,wt.max]=bounds(c.ht)
  for(const el of all('[data-key]')){
    const k=el.dataset.key
    if(el.type==='checkbox')el.checked=c[k]
    else if(el!==document.activeElement||el.type==='range')el.value=c[k]
    if(el.type==='range'){
      fill(el)
      $('#o-'+k).textContent=format(k,c[k])
    }
  }
  for(const b of all('[data-tone]'))b.classList.toggle('selected',Math.abs(+b.dataset.tone-c.tone)<.07)
  for(const b of all('[data-look]'))b.classList.toggle('selected',Object.entries(looks[b.dataset.look]).every(([k,v])=>v===c[k]))
  $('#pos').textContent=c.pos
  $('#role').textContent=positions[c.pos]
  $('#player').textContent=c.name
  $('#bio').innerHTML='#'+c.num+'<i>/</i>'+pretty(c.ht)+'<i>/</i>'+c.wt+' LB'
  $('#helmet').classList.toggle('active',c.helmet&&!c.base)
  for(const el of all('input[data-key=helmet]'))el.checked=c.helmet&&!c.base
  $('#base').classList.toggle('active',c.base)
  $('#seed').value=c.seed
}
function controls(){
  const show=mode==='Field'||stats
  $('#tabs').hidden=show
  $('.panelHeader h2').textContent=show?mode==='Field'?'22-player test':'Metrics':'Customize'
  $('#stats').classList.toggle('active',show)
  $('#inspector').innerHTML=show?
    '<div id="numbers"></div><p class="note">Frame rate is measured in this browser. GPU memory is an estimate for mesh buffers and textures. The game loop, drivers and framebuffers add to this cost.</p><button id="back">Back to editor</button>':panel()
  $('#inspector').scrollTop=0
  if(show)on('back',()=>setMode(mode==='Field'?'Studio':mode))
  for(const b of all('[data-tab]'))b.classList.toggle('active',b.dataset.tab===tab)
  for(const b of all('[data-mode]'))b.classList.toggle('active',b.dataset.mode===mode)
  values()
}
let lastFps=0
function telemetry(){
  if(!$('#numbers')||!s.scenes)return
  const m=metrics(s)
  const line=(label,value)=>'<div class="stat">'+label+'<output>'+value+'</output></div>'
  $('#numbers').innerHTML=
    '<h3 class="caps">Current frame</h3>'+line('Players',Object.values(m.lods).reduce((a,b)=>a+b,0))+
    line('Frame rate',lastFps.toFixed(1)+' FPS')+line('Frame time',lastFps?(1000/lastFps).toFixed(1)+' ms':'—')+
    line('Render size',m.width+' × '+m.height)+line('Player meshes',m.meshTriangles.toLocaleString()+' tris')+
    line('All passes',m.triangles.toLocaleString()+' tris')+line('Draw calls',m.calls)+line('Est. GPU resources',m.estimatedMiB+' MiB')+
    '<h3 class="caps">Mesh detail</h3>'+line('Hero',m.lods.hero)+line('Near',m.lods.l0)+line('Mid',m.lods.l1)+line('Far',m.lods.l2)
}
function commit(data){
  c=normalize(data)
  values()
  dirty=true
}
function setMode(next){
  if(next!==mode)s.preset('Default')
  mode=next;stats=false
  document.body.classList.toggle('field',next==='Field')
  document.body.classList.toggle('compare',next==='Compare')
  if(next==='Field')document.body.classList.remove('wide')
  $('#random').textContent=next==='Field'?'New lineup':'Randomize'
  $('#random').insertAdjacentHTML('afterbegin',icon('shuffle'))
  controls();dirty=true
}
function camera(key){
  s.preset(key)
  spin=false;$('#spin').classList.remove('active')
  for(const b of all('[data-cam]'))b.classList.toggle('active',b.dataset.cam===key)
}
function play(enabled){
  s.play=enabled
  $('#play').innerHTML=icon(enabled?'pause':'play')
  $('#play').setAttribute('aria-label',enabled?'Pause':'Play')
}
function bind(){
  $('#inspector').addEventListener('input',e=>{
    const el=e.target,k=el.dataset.key
    if(!k||el.type==='text'||el.type==='number')return
    if(k==='pos')commit({...c,...preset(el.value)})
    else{
      const value=el.type==='checkbox'?el.checked:typeof c[k]==='number'?+el.value:el.value
      const kit=k==='helmet'?{base:false,inspectPads:false}:k==='inspectPads'?{base:value}:k==='base'?{inspectPads:false}:{}
      commit({...c,[k]:value,...kit})
    }
  })
  $('#inspector').addEventListener('change',e=>{
    if(['number','text'].includes(e.target.type)){
      const key=e.target.dataset.key
      commit({...c,[key]:key==='num'?Number(e.target.value):e.target.value})
      e.target.value=c[key]
    }
  })
  $('#inspector').addEventListener('click',e=>{
    const d=e.target.dataset
    if(d.look)commit({...c,...looks[d.look]})
    if(d.tone)commit({...c,tone:+d.tone})
  })
  for(const el of all('[data-mode]'))el.onclick=()=>setMode(el.dataset.mode)
  for(const el of all('[data-tab]'))el.onclick=()=>{
    tab=el.dataset.tab
    if(tab==='Face'){
      if(!s.focus)camera('Head')
      if(c.helmet&&!c.base){commit({...c,helmet:false});toast('Helmet removed for face editing')}
    }else if(s.focus)camera('Default')
    if(tab==='Gear'&&c.base&&!c.inspectPads)commit({...c,base:false})
    controls()
  }
  for(const el of all('[data-cam]'))el.onclick=()=>camera(el.dataset.cam)
  on('helmet',()=>commit({...c,base:false,inspectPads:false,helmet:c.base?true:!c.helmet}))
  on('base',()=>commit({...c,base:!c.base,inspectPads:false}))
  on('random',()=>randomize(String(100000+Math.floor(Math.random()*900000))))
  on('applySeed',()=>randomize($('#seed').value))
  $('#seed').onkeydown=e=>{if(e.key==='Enter')randomize(e.target.value)}
  on('reset',()=>{
    stats=false;tab='Body';c={...initial};controls();dirty=true
    s.time=0;s.action=$('#action').value='Idle';s.rate=1;$('#speed').value='1'
    s.lighting('Studio');$('#light').value='Studio';camera(mode==='Field'?'Field':'Default');play(true)
  })
  $('#light').onchange=e=>s.lighting(e.target.value)
  $('#action').onchange=e=>{s.action=e.target.value;s.time=0;play(true)}
  $('#speed').onchange=e=>s.rate=Number(e.target.value)
  on('play',()=>play(!s.play))
  $('#scrub').oninput=e=>{play(false);s.time=duration(s.action)*e.target.value/1000}
  on('stats',()=>{
    if(mode==='Field'||document.body.classList.contains('wide'))document.body.classList.remove('wide')
    if(mode==='Field'){setMode('Studio');return}
    stats=!stats;controls();telemetry()
  })
  on('expand',()=>document.body.classList.toggle('wide'))
  on('spin',()=>{spin=!spin;$('#spin').classList.toggle('active',spin)})
  on('center',()=>camera(mode==='Field'?'Field':'Default'))
  on('zoomIn',()=>zoom(.82));on('zoomOut',()=>zoom(1.22))
  on('copy',async()=>{
    try{await navigator.clipboard.writeText(JSON.stringify(c,null,2));toast('Athlete JSON copied')}
    catch{const el=document.createElement('textarea');el.value=JSON.stringify(c,null,2);document.body.append(el);el.select();const copied=document.execCommand('copy');el.remove();toast(copied?'Athlete JSON copied':'Clipboard unavailable. Use Export JSON.')}
  })
  on('export',()=>{
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([JSON.stringify(c,null,2)],{type:'application/json'}))
    a.download=c.name.replace(/[^a-z0-9]+/gi,'-')+'-'+c.num+'.json';a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),5000)
  })
  on('import',()=>$('#load').click())
  $('#load').onchange=async e=>{
    const file=e.target.files[0];if(!file)return
    try{
      if(file.size>65536)throw new Error('File is larger than 64 KiB.')
      const profile=normalize(JSON.parse(await file.text()))
      tab='Body';setMode('Studio');commit(profile);camera('Default');toast('Imported '+profile.name)
    }catch(error){toast('Could not import. '+error.message.slice(0,90))}
    e.target.value=''
  }
  window.addEventListener('keydown',e=>{
    if(e.target.closest('input,select,button'))return
    if(e.key==='Escape')document.body.classList.remove('wide')
    if(e.code==='Space'){e.preventDefault();play(!s.play)}
  })
  pointer()
}
function randomize(seed){
  const player=generate(seed)
  if(tab==='Face'&&mode!=='Field')player.helmet=false
  commit(player)
  toast(mode==='Field'?'Generated 22 players':'Generated '+player.name)
}
function zoom(k){
  s.view.d=clamp(s.view.d*k,.39,mode==='Field'?35:9)
}
function pointer(){
  const el=$('#scene'), touches=new Map()
  el.oncontextmenu=e=>e.preventDefault()
  el.onwheel=e=>{e.preventDefault();zoom(Math.exp(clamp(e.deltaY*.0012,-.4,.4)))}
  el.onpointerdown=e=>{
    el.setPointerCapture(e.pointerId)
    touches.set(e.pointerId,[e.clientX,e.clientY])
    spin=false;$('#spin').classList.remove('active')
  }
  el.onpointermove=e=>{
    if(!touches.has(e.pointerId))return
    const [ox,oy]=touches.get(e.pointerId),x=e.clientX,y=e.clientY
    const dx=x-ox,dy=y-oy,v=s.view
    touches.set(e.pointerId,[x,y])
    if(touches.size>1){
      const [a,b]=[...touches.entries()].find(([id])=>id!==e.pointerId)[1]
      zoom(Math.hypot(ox-a,oy-b)/Math.max(1,Math.hypot(x-a,y-b)))
    }
    if(e.shiftKey||e.buttons===2||touches.size>1){
      const f=v.d*.55/el.clientHeight/touches.size,span=mode==='Field'?10:1.5
      v.x=clamp(v.x-dx*f,-span,span)
      v.y=clamp(v.y+dy*f,-.6,2.4)
    }else{
      v.yaw-=dx*.009;v.pitch=clamp(v.pitch+dy*.006,-.85,1.42)
      for(const b of all('[data-cam]'))b.classList.remove('active')
    }
  }
  el.onlostpointercapture=el.onpointerup=el.onpointercancel=e=>touches.delete(e.pointerId)
}
let then=0,mark=0,frames=0
function frame(now){
  if(dirty){
    s.build(c,mode);dirty=false;frames=0;mark=now
  }
  const dt=Math.min(.15,(now-then)/1000);then=now
  if(s.play)s.time+=dt*s.rate
  if(spin)s.view.yaw+=dt*.58
  s.draw()
  const scrub=$('#scrub')
  scrub.value=1000*s.progress;fill(scrub)
  if(++frames>3 && now-mark>=800){
    lastFps=1000*frames/(now-mark)
    $('#fps').textContent=Math.round(lastFps)+' FPS'
    mark=now;frames=0;telemetry()
  }
  requestAnimationFrame(frame)
}
async function start(){
  const assets=await loadAssets()
  s=new Stage($('#scene'),assets)
  controls();bind()
  s.build(c);s.draw()
  $('#loader').hidden=true
  Object.assign(window,{stage:s,initial,preset,studioReady:true,getProfile:()=>({...c}),getMetrics:()=>metrics(s)})
  then=mark=performance.now()
  requestAnimationFrame(frame)
}
start().catch(e=>{
  $('#loader').textContent='Studio could not start. '+e.message
  console.error(e)
})
