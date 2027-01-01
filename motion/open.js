// Studio-only pursuit. The host can instead pass its current defender's
// position and velocity to readThreat. +X is left when facing down +Z.
import {cl,sm,mix} from '../src3d/m.js'

export const openLane='open'
export function readThreat(s,d){
  const yaw=s.facing, sn=Math.sin(yaw),cs=Math.cos(yaw)
  const x=d.x-s.x,z=d.z-s.z,dx=(d.vx||0)-s.vx,dz=(d.vz||0)-s.vz
  const gap=sn*x+cs*z, at=cs*x-sn*z, closing=-(dx*sn+dz*cs)
  const lateral=cs*dx-sn*dz
  const time=gap/Math.max(.1,closing)
  const cross=at+cl(time,0,.16)*lateral
  const flank=Math.sign(cross)||Math.sign(at)||1
  return {yaw,sn,cs,gap,at,closing,lateral,cross,flank,time,angle:Math.atan2(at,gap)}
}
export function cue(s){
  const d=s.duel
  if(!d||s.action||d.move!=='ready'||d.beaten)return null
  const r=readThreat(s,d)
  if(r.gap<.42||r.gap>Math.max(7,s.speed*1.01)*(s.tune?.cueLead??1)||Math.abs(r.at)>3.3||
    Math.abs(r.cross)>2.42||r.closing<.45)return null
  // A crossing pursuit can erase the open side before the runner plants.
  // Read the likely point of contact instead of comparing world X values.
  const crossing=Math.abs(r.lateral)>1.52&&r.lateral*r.at<0
  const intercept=r.at+r.lateral*cl(r.time*.72,.1,.64)
  const jam=crossing&&Math.abs(intercept)<1.35
  const arm=!jam&&Math.abs(r.cross)<1.62&&Math.abs(r.cross)>.71&&r.flank!==s.carrySide
  const move=arm?'stiff':jam?'spin':'juke'
  const side=arm?r.flank:jam?-Math.sign(r.at):-r.flank
  const reach=move==='stiff'?(1.25+.119*r.closing):move==='spin'?(1.45+.27*r.closing):(1.72+.32*r.closing)
  const early=cl((r.gap-reach)/Math.max(1,r.closing),0,1)
  return {move,side,reach,gap:r.gap,ready:early<=.085,early,
    arrow:move==='spin'?'↓':side>0?'←':'→'}
}
export function spawn(s,index=0){
  // A repeatable set of entry paths. They prescribe neither a move nor a win.
  const [offset,drift,depth]=[[-.48,.16,12],[1.54,-.16,13],[-3.95,2.96,13],
    [-.86,.046,12],[.54,-.2,13],[4.08,-3.14,14]][index%6]
  const a=s.heading,sn=Math.sin(a),cs=Math.cos(a)
  const limit=s.bounds?.maxX??30
  const mirror=Math.abs(s.x+sn*depth+cs*offset)>limit-5&&offset*s.x*cs>0?-1:1
  const lateral=offset*mirror
  return {x:s.x+sn*depth+cs*lateral,z:s.z+cs*depth-sn*lateral,
    yaw:a+Math.PI,move:'ready',side:1,t:0,time:s.clock,pace:0,vx:0,vz:0,
    open:true,index,depth,drift:drift*mirror,axis:a,engaged:false,hit:false,landed:false,phase:'Read the defender'}
}
// Give the runner a second visible read downfield. The extra distance
// closes to zero at the hand-off so the next opponent stays in view.
export function nextDefender(s){
  const d=s.duel
  if(!d?.open)return null
  const next=spawn(s,d.index+1)
  const r=readThreat(s,d)
  const lead=cl(3.25+r.gap,0,19)
  next.x+=Math.sin(next.axis)*lead
  next.z+=Math.cos(next.axis)*lead
  if(next.z>s.bounds.maxZ||next.z<s.bounds.minZ||Math.abs(next.x)>s.bounds.maxX)return null
  next.pace=sm(.5,3,s.speed)*sm(0,2,lead)*1.1
  return next
}
export function pursue(s,d,dt){
  const r=readThreat(s,d)
  const dx=s.x-d.x,dz=s.z-d.z,dist=Math.hypot(dx,dz)
  d.yaw+=cl(Math.atan2(Math.sin(Math.atan2(dx,dz)-d.yaw),Math.cos(Math.atan2(dx,dz)-d.yaw)),-6*dt,6*dt)
  if(d.beaten||!d.open){d.pace=0;return}
  const sn=Math.sin(d.axis),cs=Math.cos(d.axis)
  const effort=sm(.25,3,s.speed)*(s.tune?.pursuit??1)
  const chase=sm(1.4,5.8,Math.abs(r.at))
  const run=cl(1.27+.16*(d.depth-dist),1.15,2.8)
  const cut=Math.abs(d.drift)>1
  const sweep=cut?d.drift*cl(s.speed/7,.63,1.25):d.drift
  const aim=cl((dx*cs-dz*sn)*2,-5.6,5.6)
  const slide=mix(sweep,aim,chase*(cut?.24:.95))
  const press=run*(cut?.62:1)
  const f=1-Math.exp(-dt*10)
  d.vx+=((cs*slide-sn*press)*effort-d.vx)*f
  d.vz+=((-sn*slide-cs*press)*effort-d.vz)*f
  d.x+=dt*d.vx;d.z+=dt*d.vz
  d.pace=Math.hypot(d.vx,d.vz)
  if(r.gap<.72&&!s.action&&Math.abs(r.at)<.69&&r.gap>0){
    // An unplayed read costs momentum. Neither body is teleported.
    const side=r.flank
    s.vx=s.vx*.73-r.cs*side*1.85
    s.vz=s.vz*.73+r.sn*side*1.85
    s.impact=.32
    d.vx+=r.cs*side*2.4;d.vz-=r.sn*side*2.4
    d.beaten='Contact'
  }else if(r.gap<-.5)d.beaten='Passed'
}
export function renew(s){
  const d=s.duel
  if(!d?.open||d.engaged||s.action)return
  const r=readThreat(s,d)
  if((r.gap< -3.25||r.gap<0&&Math.abs(r.at)>4||Math.hypot(r.gap,r.at)>19)&&
    s.speed>1.4&&s.clock>(d.ended||0)+.18){
    if(s.z>(s.bounds?.maxZ??97)-14&&Math.cos(s.heading)>.8)return
    s.encounters=(s.encounters||0)+1
    s.duel=spawn(s,d.index+1)
  }
}

// Same POV gestures as src3d/main.js. A lateral swipe into a nearby
// arm-side tackle is a stiff arm. Swipe away to plant and cut.
export function gesture(s,dx,dy,hint=cue(s)){
  if(Math.abs(dy)>Math.abs(dx)*1.05)return dy<0?['hurdle',0]:['spin',hint?.side||0]
  const side=dx<0?1:-1
  if(hint?.move==='stiff'&&hint.side===side)return ['stiff',side]
  return [side>0?'left':'right',side]
}
