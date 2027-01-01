// Fixed places to stand, in metres, used for matched pictures of any two builds. los is the line of scrimmage.
export const VIEWS={
  eyes:null, // whatever the game itself shows
  wide:s=>({p:[s.los-38,15,24.4+34],at:[s.los+22,5,24.4-12],f:52}),
  sideline:s=>({p:[s.los-7,.55,24.4+13],at:[s.los+1.5,1.9,24.4-4],f:34}),
  tele:s=>({p:[s.los-26,1.9,24.4+9],at:[s.los-1,1.35,24.4],f:13}),
  close:s=>{const a=s.S.act.QB.b.P[0];return{p:[a[0]+2.1,1.15,a[2]+1.35],at:[a[0],1.34,a[2]],f:30}},
  stands:s=>({p:[54.9,1.7,24.4],at:[54.9+16,9,24.4-44],f:60}),
  deck:s=>({p:[54.9,3,24.4],at:[64,22,24.4-62],f:26}),
  corner:s=>({p:[54.9,6,24.4],at:[-24,13,-24],f:34}),
  bench:s=>({p:[54.9,1.6,40],at:[62,1.4,58],f:46}),
};
export const place=(pg,k)=>pg.evaluate(({k,src})=>{if(!src){M3D.view=null;return}const f=eval('('+src+')');M3D.view=S=>f({S,los:(G.los||60)*.9144})},{k,src:VIEWS[k]?String(VIEWS[k]):''});
