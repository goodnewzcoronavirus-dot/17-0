// The game clock. One number, G.c.clock, and it is always the truth: it runs during a play, keeps running after a tackle in bounds, and stops when football says it stops.
// c: {q, clock, qLen, run: is it ticking, pc: play clock, due: a two-minute warning waiting for the play to end, untimed: one more down after time is out}
const CLK=(()=>{
  const LINE=25; // play clock once the offense is at the line
  const STOPS=['inc','oob','td','int','safety','fumlost','dpi'];
  const ends=c=>c.q===2||c.q>=4,warns=c=>c.q===2||c.q===4;
  /** let s seconds go by. live: a play is on, so it may reach 0:00 without the period being over. Returns 'tmw' when it stops itself for the two-minute warning */
  function burn(c,s,live){const was=c.clock;c.clock=Math.max(0,was-Math.max(0,s));if(c.clock<.05)c.clock=0;
    if(warns(c)&&c.qLen>120&&was>120&&c.clock<=120){if(live)c.due=1;else{c.clock=120;c.run=false;return'tmw'}}return''}
  /** the play is over. Does the clock keep going? Returns 'tmw' if the warning came during it */
  function whistle(c,kind){c.run=!STOPS.includes(kind);if(c.due){c.due=0;if(c.clock>0){c.run=false;return'tmw'}}return''}
  /** no time left and no play on: 'q' moves to the next quarter, 'half' and 'end' are for the game to handle. '' when there is time */
  function over(c){if(c.clock>0)return'';if(c.untimed)return'';c.run=false;c.due=0;if(c.q===1||c.q===3){c.q++;c.clock=c.qLen;return'q'}return c.q===2?'half':'end'}
  /** how long the huddle takes when the clock is running. lead: your score minus theirs */
  function huddle(c,lead){if(!c.run)return 0;const late=warns(c)||c.q>4,hurry=late&&c.clock<=120&&(c.q===2||lead<=0);if(hurry)return c.clock>=8?Math.min(9,c.clock-3):c.clock;if(c.q>=4&&lead>0&&c.clock<=300)return 30;return 20}
  return{LINE,STOPS,burn,whistle,over,huddle,ends,warns}})();
if(typeof module!=='undefined')module.exports=CLK;
