import {tuneDefaults} from './tuning.js'
// Units are metres, seconds, radians (except FOV), and dimensionless multipliers.
// Keep engine values separate from the inspector and playback state.
export const defaults=Object.freeze({
  ...tuneDefaults,fullSpin:false,
  maxSpeed:9.35, acceleration:8.7, deceleration:8.4, turning:1,
  stride:1, rate:1, lean:1, ik:1, transition:.145,
  fov:94, height:0, forward:0, bob:.32, stabilization:.88, roll:.38,
  feedback:.44, body:'Full', sensitivity:1, distance:3.65,
  speedRating:90, agility:92, power:87
})
export const ratings={
  WR:[95,90,80], RB:[90,92,87], CB:[96,94,76], S:[90,86,86], LB:[82,80,92],
  OL:[60,53,97], DL:[70,68,96], TE:[82,79,90], QB:[79,80,77]
}
export function ratePlayer(settings,position){
  const [speedRating,agility,power]=ratings[position]
  Object.assign(settings,{speedRating,agility,power})
}
export const clamp=(v,l,h)=>Math.max(l,Math.min(h,v))
export const damp=(v,to,k,dt)=>v+(to-v)*(1-Math.exp(-k*dt))
export const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
export const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)}
export function traits(c,k,o={}){
  const mass=clamp((c.wt-215)/105,-.55,1.55), stature=(c.ht-70)/10
  const drive=(k.power-87)/100, speed=(k.speedRating-90)/100, agility=(k.agility-92)/100
  o.top=k.maxSpeed*clamp(1+.55*speed-.09*mass,.55,1.13)
  o.accel=k.acceleration*clamp(1+.38*drive+.30*speed-.18*mass,.5,1.18)
  o.decel=k.deceleration*clamp(1+.26*drive+.25*agility-.11*mass,.55,1.18)
  o.turn=k.turning*clamp(1+.5*agility-.12*mass,.52,1.22)
  o.stride=1+.02*stature+.025*c.legL-.055*mass+.05*speed
  o.cadence=1-.03*stature-.04*mass+.10*agility
  o.lean=1+.16*mass+.12*drive
  o.recovery=1+.12*mass-.29*agility
  return o
}
