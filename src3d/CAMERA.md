# The camera director

`director.js` films things. It knows nothing about football: it gets a subject and a list of shots, and it frames, leads, and avoids people by itself. `shots.js` holds the shots the game uses. First person never goes through it.

## Adding your own camera (Astra, start here)

`M3D.cine` is the door. Nothing in `director.js`, `shots.js` or `main.js` has to change.

```js
// 1. say what is filmed. G is the game, S the scene: S.act.WR1 is an actor, S.bp the ball
M3D.cine.scenes.catch = (G, S) => [
  { id: 'catch-tight', dur: 1.2, mm: [70, 85], dist: 5, h: 1.3, az: -Math.PI / 2, rig: 'dolly', follow: 8, stop: 2.8,
    subject: () => { const a = S.act.WR1; return { p: a.b.P[0], v: [0, 0], yaw: a.yaw, id: 'WR1' } } }
];
// 2. say when. who is the role whose eyes we are in. Return a scene name to take over, or nothing to leave the game's own choice alone
M3D.cine.over = (G, who) => wantsCatchCam(G) ? 'catch' : undefined;
```

`over` is asked every frame. When the shots run out the picture goes back to first person, and if `over` still names the scene it starts again, so stop naming it once you are done. The cut in and out is a short dissolve. Call `M3D.cine.melt(seconds)` before moving the first person camera yourself to hide a jump the same way.

Also there: `director` (the running `Director`), `playing` (name of the scene on screen, `''` in first person), `skip()`.

`director.js` can also be imported and run on its own: `new Director({men, sun, aspect})`, `play(name, shots, {loop})`, then `frame(dt)` every frame, which returns `{p, q, f, mm, dof, cut}` or `null` when it is done. `spring()` is the follow filter by itself. `Tape` records poses and plays them back, which is how replays work without running the play twice.

## A shot

| field | meaning |
| --- | --- |
| `subject()` | `{p:[x,y,z], v:[vx,vz], yaw, id}` in metres. `null` skips the shot |
| `look`, `y` | offset from the subject, or a fixed height to aim at |
| `az`, `rel` | direction the camera stands in, radians. `rel:1` measures from the way he faces |
| `dist`, `dist1` | metres away at the start and end |
| `h`, `h1` | camera height at the start and end |
| `mm` | focal length, or `[start, end]` |
| `frame` | where he sits in the picture, -1 to 1 across and up |
| `rig` | `dolly` moves with him, `tripod` stays put and pans |
| `follow`, `dolly` | how tightly the aim and the camera keep up. Higher is tighter |
| `drift` | slow orbit, radians a second |
| `hand` | hand-held movement, 0 is none |
| `stop` | lens stop. Lower blurs more, 0 is no depth of field |
| `try`, `free` | other angles to try if somebody is in the way. `free:false` never moves |
| `near` | how close another man may be, metres |
| `air` | may leave the field |
| `dur`, `until()` | seconds, and hold until this is true |
| `tag` | role whose name card shows |

Global amounts (`dof`, `shake`, `lead`, `smooth`) are under `camera` in `looks.json` and live in the Visual Studio.
