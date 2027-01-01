import {cl,sm,mix,add,qrot,nrm} from '../src3d/m.js'
import {readThreat,pursue} from './open.js'

export const duelLane=14
export const plays={'Ankle breaker':'left','Stiff-arm drive':'stiff','Spin escape':'spin'}
export const encounter=x=>({x,z:8.8,yaw:Math.PI,move:'ready',side:1,t:0,time:0,pace:0,
  engaged:false,hit:false,landed:false,phase:'Square up'})

export function startDuel(s){
  const d=s.duel,move=s.action
  if(!d||d.move!=='ready'||d.beaten||!['stiff','juke','spin'].includes(move))return
  const r=readThreat(s,d),arm=move==='stiff',cut=move==='juke'
  if(r.gap<.43||r.gap>(arm?3.27:6.3)||Math.abs(r.cross)>(arm?1.68:2.55))return
  if(arm&&r.at*s.side<-.28)return
  if(d.open&&!arm&&r.cross*s.side>.82)return
  const urgency=1-sm(.11,.62,r.time)
  const phase=(s.stridePhase||0)+(s.side>0?.5:0)
  const plant=cl((.188+.048*Math.sin(phase*Math.PI*2)-.067*urgency)*(s.tune?.plantTime??1),.105,.265)
  const width=cl(.96+.20*urgency+.105*r.cross*s.side-.09*Math.abs(r.angle),.65,1.25)
  const duration=arm?.68-.11*urgency:cut?.603-.119*urgency:.666-.102*urgency
  const low=arm&&(d.dip||Math.abs(r.at)>(s.tune?.helmetOffset??.84)&&r.closing>5.6)
  const side=s.side
  Object.assign(d,{move,side,tune:s.tune,engaged:true,x0:d.x,z0:d.z,yaw0:d.yaw,
    gap:r.gap,at:r.at,angle:r.angle,approach:s.speed,closing:r.closing,lateral:r.lateral,
    heading:r.yaw,sn:r.sn,cs:r.cs,entryX:s.vx,entryZ:s.vz,
    width,plant,urgency,low,duration})
  return duration
}

// Redirect momentum in the approach frame. Recover toward live steering
// before the action ends so there is no snap back to a canned exit vector.
export function duelVelocity(s){
  const d=s.duel
  if(!d?.engaged)return
  const {t,side,tune:k}=s
  const {move,cs,sn,width,plant,urgency}=d
  const speed=Math.max(d.approach,Math.min(s.top*.53,s.speed+1.25))
  let forward,lateral
  if(move==='stiff'){
    const brace=sm(.09,.26,t)*sm(.64,.42,t)
    forward=speed*(1-(d.low?.22:.30)*brace*k.stiffResistance+.036*sm(.47,.67,t))
    lateral=-side*k.stiffExit*(.73+1.71*width)*sm(.145,.48,t)*sm(.95,.69,t)
  }else if(move==='juke'){
    const load=sm(0,plant,t)*sm(.83,.38,t)
    const burst=sm(plant-.027,plant+.115,t)*sm(.90,.52,t)
    const fake=Math.sin(Math.PI*cl(t/plant,0,1))
    forward=speed*(1-load*k.jukeBrake*(.31+.105*width))
    lateral=side*(burst*k.jukeBurst*width*Math.min(7.75,3.28+.45*speed)-fake*k.jukeFake*(2.32-.96*urgency))
  }else{
    const wrap=sm(.005,.32,t)*sm(.87,.55,t)
    forward=speed*(1-.245*wrap*k.spinBrake)
    lateral=side*wrap*k.spinArc*(3.5+.135*speed)*width
  }
  const drift=(d.entryX*cs-d.entryZ*sn)*sm(.5,0,t)
  lateral+=drift
  const w=sm(0,.045,t)*sm(1,.84,t)
  s.vx=mix(s.vx,cs*lateral+sn*forward,w)
  s.vz=mix(s.vz,cs*forward-sn*lateral,w)
}
function place(d,x,z,dx,dz){
  d.x=x+dx*d.cs+dz*d.sn
  d.z=z+dz*d.cs-dx*d.sn
}
export function moveDefender(s,dt){
  const d=s.duel
  if(!d)return
  d.time=s.clock
  if(d.move==='ready'){
    if(d.beaten){
      d.x+=d.vx*dt;d.z+=d.vz*dt
      d.vx*=Math.exp(-dt*6);d.vz*=Math.exp(-dt*6)
      d.pace=Math.hypot(d.vx,d.vz)
    }else pursue(s,d,dt)
    return
  }
  if(!d.engaged)return
  const {move,side,urgency,angle}=d,t=s.t,slide=s.tune.fallSlide
  const base=d.heading+Math.PI
  const facing=Math.atan2(Math.sin(d.yaw0-base),Math.cos(d.yaw0-base))
  // The missed tackle unfolds while the opponent is still in view.
  // A successful stiff arm stays synchronized through palm release.
  const free=move==='stiff'?.515:0
  const fall=cl((t-free)/(1-free),0,1)
  const anticipation=move==='juke'?.135:move==='spin'?.092:0
  d.t=cl(t+(anticipation+.27*(s.tune.fallSpeed-1))*Math.sin(Math.PI*fall),0,1)
  if(move==='stiff'){
    const enter=sm(0,.19,t),launch=sm(.46,.57,t)
    const brace=sm(.18,.30,t)*sm(.53,.41,t)
    const tremble=.009*Math.sin(76*t)*brace
    const flank=cl(side*d.at,0,1.55)
    // Make the outside hit brush across the carrier's free shoulder.
    const turn=(.17+.36*flank+.16*urgency)*enter
    d.yaw=base+facing*(1-enter)+side*turn
    if(!d.release){
      const x=side*((d.low?.48:.37)+.25*flank+.095*launch+tremble)
      const z=(d.low?1.38:1.065)-.15*brace-.12*flank-.07*launch+tremble
      const prevX=d.x0+(d.vx||0)*t*d.duration,prevZ=d.z0+(d.vz||0)*t*d.duration
      place(d,s.x,s.z,x,z)
      d.x=mix(prevX,d.x,enter);d.z=mix(prevZ,d.z,enter)
      if(t>=.49)d.release=[d.x,d.z,t]
    }
    if(d.release){
      const [x,z,time]=d.release
      const u=cl((t-time)/.425,0,1),flight=u*(2-u)
      place(d,x,z,side*(.94+.29*flank)*flight*slide,(d.low?.46:1.48)*flight*slide+.18*sm(.79,.98,t))
      if(d.low)d.yaw-=side*.67*sm(.47,.84,t)
    }
    d.phase=t<.17?'Reach':t<.44?'Brace':t<.75?(d.low?'Drive down':'Drive'):'Breakaway'
  }else{
    const cut=move==='juke'
    // Keep the defender's original line for the first step, then overrun
    // the fake. A crossing tackler carries more lateral momentum into a miss.
    const over=cl(1-.16*side*d.lateral,.47,1.52)
    const force=sm(cut?d.plant*.58:.05,cut?.68:.76,t)
    const coast=d.duration*Math.min(.32,t)*(1-.42*force)
    const dx=-side*(cut?.69:.57)*force*over*slide
    const dz=cut?slide*(.38*sm(.21,.72,t)-.15*sm(0,.32,t)):-.71*slide*sm(.025,.81,t)
    place(d,d.x0+(d.vx||0)*coast,d.z0+(d.vz||0)*coast,dx,dz)
    d.yaw=base+facing*(1-force)+force*(side*.41+.37*angle)
    d.phase=cut?(t<d.plant?'Plant':t<.64?'Cut':'Breakaway'):(t<.48?'Pivot':'Spin out')
  }
}
export function finishDuel(s){
  const d=s.duel
  if(!d?.engaged)return
  d.engaged=false
  d.t=1
  d.ended=s.clock
  d.phase='Breakaway'
}
export function targetChest(s,opponent){
  const d=s.duel
  if(!d?.engaged||d.move!=='stiff')return
  const i=d.low?5:3
  const offset=d.low?[-.048*d.side,.166,.07]:[-.023*d.side,.084,.253]
  offset[1]+=s.tune.strikeHeight
  d.target=add(opponent.P[i],qrot(opponent.W[i],offset))
  d.normal=qrot(opponent.W[i],nrm(offset.map(n=>-n)))
  if(s.t<.515)d.last=d.target
  s.reachTarget=s.t<.515?d.target:d.last
}
export function palmContact(s,palm){
  const d=s.duel
  if(!d?.engaged||d.hit||!d.target||!palm||s.t<.155||s.t>.51)return
  if(Math.hypot(...palm.map((v,i)=>v-d.target[i]))<.065){s.hits++;d.hit=true}
}
// v1 track readers expect a rate channel. All plays now use the game clock.
export function duelRate(){return 1}
