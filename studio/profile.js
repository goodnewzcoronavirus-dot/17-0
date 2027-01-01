import { solve, skeleton, GEAR } from '../src3d/shape.js'
import { acts, hash } from '../src3d/dress.js'
import { R } from '../src3d/rig.js'

export const positions={
  QB:'Quarterback', WR:'Wide receiver', RB:'Running back', TE:'Tight end',
  OL:'Offensive line', DL:'Defensive line', LB:'Linebacker', CB:'Cornerback', S:'Safety'
}
// Listed height, weight, muscle, fat, central mass, frame, arms, legs, neck, reach, inseam, pads
const profiles={
  QB:[75,222,.61,.34,.05,.10,-.06,-.07,.12,.08,-.1,'Skill'],
  WR:[74,201,.72,.17,-.2,.14,.04,-.12,.02,.25,.3,'Skill'],
  RB:[70,215,.84,.25,.06,.22,.31,.53,.29,-.16,-.31,'Hybrid'],
  TE:[77,251,.79,.30,.08,.32,.3,.18,.21,.23,.12,'Hybrid'],
  OL:[77,320,.56,.70,.56,.48,.32,.43,.46,.29,-.17,'Power'],
  DL:[75,294,.78,.46,.34,.44,.48,.4,.54,.14,-.13,'Power'],
  LB:[74,239,.86,.24,.03,.43,.42,.32,.4,.01,-.15,'Hybrid'],
  CB:[71,190,.68,.14,-.18,-.09,-.06,-.08,-.09,.28,.32,'Skill'],
  S:[72,208,.78,.21,-.12,.12,.21,.2,.22,.03,.09,'Hybrid']
}
export function preset(pos) {
  const [ht,wt,muscle,fat,belly,frame,arms,legs,neck,armL,legL,pads]=profiles[pos]
  return {pos,ht,wt,muscle,fat,belly,frame,arms,legs,neck,armL,legL,pads,torso:0,chest:0,waist:0}
}
export const looks = {
  'Voltage':{primary:'#3533a8',accent:'#fafbff',trim:'#55f0d3',shell:'#171c40',pants:'#e1e4ee',cage:'#151929',sockColor:'#191b38',layerColor:'#f3f6ff'},
  'Carbon':{primary:'#22272d',accent:'#f9f5eb',trim:'#ff622f',shell:'#24272d',pants:'#262b32',cage:'#111418',sockColor:'#222328',layerColor:'#15191c'},
  'Frost':{primary:'#efeff0',accent:'#20395e',trim:'#24a9df',shell:'#e8edf5',pants:'#f0f1f3',cage:'#15314c',sockColor:'#e8ebf0',layerColor:'#f4f6fa'},
  'Claret':{primary:'#871738',accent:'#fff0cf',trim:'#f7b847',shell:'#5b122a',pants:'#f5eee0',cage:'#ded3b3',sockColor:'#64122c',layerColor:'#f7ece3'},
  'Forest':{primary:'#09514a',accent:'#f5efdb',trim:'#ffc659',shell:'#eab644',pants:'#f2eecd',cage:'#112e26',sockColor:'#16463c',layerColor:'#193b36'}
}
export const initial=Object.freeze({
  version:1,seed:'170017',name:'Darius Cole',num:17,...preset('WR'),
  tone:.78,face:.29,jaw:.26,nose:.12,asym:.1,hair:3,hairCol:'#201711',beard:.36,eyes:'#59371f',
  helmet:true,visor:'Dark',finish:'Metallic',mask:1,
  base:false,inspectPads:false,sleeve:'Short',fit:.32,glove:1,sleeveL:0,sleeveR:1,sock:0,shoe:0,
  towel:'Front',plate:false,wrist:true,spat:false,elbowL:false,elbowR:false,brace:false,
  ...looks.Voltage
})
export const unitKeys = ['muscle','fat','tone','beard','fit']
export const enums = {
  pos:Object.keys(positions), pads:['Skill','Hybrid','Power'], sleeve:['Cap','Short','Long'],
  visor:['Off','Clear','Tinted','Dark'],finish:['Gloss','Matte','Metallic'],towel:['Off','Front','Back']
}
const totals = {hair:6,mask:2,glove:3,sleeveL:4,sleeveR:4,shoe:2,sock:2,num:99}
const clamp=(x,l,h)=>Math.min(Math.max(l,x),h)
export const bounds = ht=>[Math.max(155,Math.round(23*ht*ht/703)), Math.min(375,Math.round(44*ht*ht/703))]
export function normalize(input) {
  if(input?.version!==1 || !Object.hasOwn(positions,input.pos) || !Number.isFinite(input.ht) || !Number.isFinite(input.wt))
    throw new Error('Expected a version 1 athlete with position, height and weight.')
  const c={}
  for(const [k,def] of Object.entries(initial)){
    const x=input[k]??def
    if(typeof x!==typeof def || (typeof x==='number' && !Number.isFinite(x))) throw new Error('Invalid '+k)
    if(enums[k]&&!enums[k].includes(x)) throw new Error('Unknown '+k)
    if(typeof def==='string'&&def.startsWith('#')&&!/^#[a-f0-9]{6}$/i.test(x)) throw new Error('Invalid color for '+k)
    c[k]=x
    if(Object.hasOwn(totals,k)) c[k]=clamp(Math.round(x),0,totals[k])
    else if(typeof x==='number' && !['ht','wt','version'].includes(k)) c[k]=clamp(x,unitKeys.includes(k)?0:-1,1)
  }
  c.ht=clamp(Math.round(c.ht),66,82)
  c.wt=clamp(Math.round(c.wt),...bounds(c.ht))
  c.name=c.name.replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,26)||'Rookie'
  c.seed=c.seed.trim().slice(0,36)||'1'
  if(c.inspectPads)c.base=true
  return c
}
export function generate(seed,pos,colors=initial) {
  seed=String(seed).trim().slice(0,36)||'1'
  if(!pos&&seed===initial.seed)return {...initial}
  let state=hash(seed)
  const roll=()=>{state=Math.imul(state,1664525)+1013904223>>>0;return state/4294967296}
  const pick=a=>a[Math.floor(roll()*a.length)]
  const vary=s=>(roll()+roll()+roll()-1.5)*s
  const p=pos||pick(Object.keys(profiles)),m=preset(p)
  const ht=m.ht+Math.round(vary(2.8))
  const first=pick(['Darius','Tariq','Nico','Cole','Micah','Dante','James','Quentin','Khalil','Simon','Leon','Desmond','Trey','Andre','Marcus','Amir','Zion','Luca','Ezra','Mason','Jordan','Alex','Eric','Myles'])
  const last=pick(['Blake','Harris','Frost','Nash','Porter','Osei','Holt','Cruz','Flores','Lawson','Mercer','Vale','Cross','Sato','Bennett','Hall','Wade','Kane','Grant','Reyes','Cole','Shaw','Rivers','King'])
  const nums={QB:[1,19],WR:[1,19],RB:[20,39],OL:[50,79],DL:[90,99],TE:[80,89],LB:[40,59],CB:[20,39],S:[1,39]}[p]
  const a={...initial,...m,seed,name:first+' '+last,num:nums[0]+Math.floor(roll()*(nums[1]+1-nums[0])),
    ht,wt:Math.round(m.wt*(ht/m.ht)**1.9*(1+vary(.077))),tone:.06+roll()*.93,
    hair:Math.floor(roll()*7),hairCol:pick(['#120e0d','#1d1512','#3e271e','#744731','#b18a57']),
    eyes:pick(['#724430','#382318','#536362','#4d3822']),beard:pick([0,.22,.38,.65,.89]),
    visor:pick(enums.visor),finish:pick(enums.finish),mask:m.pads==='Power'?2:pick([0,1]),sleeve:pick(enums.sleeve),
    glove:p==='QB'?0:pick([1,1,2,3]),sock:pick([0,1,2]),shoe:pick([0,0,1,2]),fit:roll()*.8,
    sleeveL:pick([0,0,1,2,3,4]),sleeveR:pick([0,0,1,3]),towel:pick(['Off','Off','Front','Back']),
    plate:roll()<.27,wrist:roll()<.33,brace:p==='OL'&&roll()<.7,spat:roll()<.24,elbowL:roll()<.21,elbowR:roll()<.21}
  for(const k of ['arms','legs','armL','legL','torso','neck','frame','belly','waist','chest','muscle','fat'])
    a[k]+=vary(k==='fat'||k==='muscle'?.16:.44)
  for(const k of ['face','jaw','asym','nose'])a[k]=vary(.84)
  for(const k of Object.keys(looks.Voltage)) a[k]=colors[k]
  return normalize(a)
}

export function resolve(c,legacy=false){
  const m=c.muscle-.5, tall=(c.ht-73)/8
  const shape={...c, legL:.66*c.legL-.39*c.torso+.18*tall,armL:.68*c.armL+.11*tall,
    face:.6*c.face,asym:.45*c.asym,
    padS:{Skill:-.45,Hybrid:-.15,Power:.14}[c.pads],
    padL:{Skill:.30,Hybrid:.54,Power:.75}[c.pads],
    loose:.03+c.fit*.50,hem:.12,plate:+c.plate,locS:.29,
    adj:{chest:1.6*c.chest+1.5*m,waist:1.75*c.waist-1.35*m,shoulder:legacy?0:.58,
      bicep:.95*m,forearm:.44*m,thigh:1.25*m,calf:.48*m}}
  const result=solve(shape), {w}=result
  const sk=skeleton(w)
  if(!legacy)for(const s of ['L','R']){
    const delta=R.H.dj.shX
    // Wrist and finger origins must follow the same shoulder offset as the palm.
    for(let i=R.ix['faT'+s];i<R.ix['thigh'+s];i++)
      sk.J[i][0]+=(delta[R.ix['fa'+s]][0]-delta[i][0])*w.shX
  }
  return {...result,sk}
}
export function attributes(c,row,team=0,legacy=false){
  let gear=0
  for(const k of ['wrist','spat','elbowL','elbowR','base']) if(c[k]) gear|=GEAR[k]
  if(c.plate&&!legacy) gear|=16384
  if(c.brace) gear|=GEAR.braceL|GEAR.braceR
  if(c.towel!=='Off') gear|=c.towel==='Front'?GEAR.towelF:GEAR.towelB
  if(c.visor!=='Off')gear|=GEAR.visor
  const a=acts({...c,seed:hash(c.seed)/4294967296,gear,locs:c.hair===5?1:c.hair===6?2:0,locLen:.71,
    hair:c.hair>4?3:c.hair,sweat:.23,glove:c.base?0:c.glove,sleeveL:c.base?0:c.sleeveL,sleeveR:c.base?0:c.sleeveR},
    {team,row,slot:row,helmet:c.helmet&&!c.base})
  if(!legacy){
    a[4]=enums.visor.indexOf(c.visor)
    a[30]=c.nose
    a[31]=parseInt(c.eyes.slice(1),16)
  }
  return a
}
