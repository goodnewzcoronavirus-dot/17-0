# 17&0

First-person football franchise simulation. You see every snap from inside the helmet. Open the GitHub Pages link in Safari on iPhone, then Share > Add to Home Screen.

Franchises, settings and imported data live on your device only, never in this repo. The old Ultimate Team version is on the `ultimate-team-archive` branch.

- `game.js` rules, franchise, playbook, commentary
- `career.js` the franchise rules: 10 or 12 stars, cap, credits, three buildings, two coordinators with traits, meetings, morale, energy, trades, free agents, a three round draft. Tuning numbers are at the top. `careerui.js`, `career.css` its screens
- `lines.js` everything people say. `crowd.js` reads each game and writes the posts. `news.js` standings, awards, playoffs. `plays.js` records what really happened on each snap
- The player career is archived on the branch `player-career`
- `news.js` the newsroom for both careers: posts, award odds, playoff odds, standings
- `locker.js` the 3D locker room, built from `src3d/locker.js` with `sh src3d/build.sh locker.js locker.js`. Seattle's art is drawn by `tools/news/sea/`
- `icons.js` menu icons. `r/cutouts.webp`, `r/front.webp`, `r/paper.webp` are the newspaper art, made by `tools/news/art.py`
- `ui.js`, `app.css`, `src3d/page.html` menus. `index.html` is written by `src3d/page.sh`
- `src3d/` 3D engine source. `engine.js` is the built bundle: `npm ci` in the repository root, then `sh src3d/build.sh main.js engine.js`. `npm test` checks the players
- `src3d/looks.json` every lighting condition and its colors, `look.js` reads it. `light.js` sun, shadows and bounce light, `film.js` the picture after it is drawn, `bowl.js` the stadium
- `src3d/director.js` the cinematic camera, `shots.js` its shots, `CAMERA.md` how to add your own
- Juke test, for us only: tap the big 17&0 on the menu five times, and it stays in the menu on that phone. `flat.html` and `flat.js` are the scene and its rules, `src3d/juke-live.js` and `src3d/juke-man.js` the juke. It runs on `flat-engine.js`, its own copy of the engine, so the real game does not have this juke yet. Rebuild with `sh src3d/flat.sh`
- Visual Studio, for us only: open the game with `?studio`, or tap the word Settings seven times. Copy settings gives you the text to paste into `looks.json`. Players never see it
- `clock.js` the clock rules. `calls.js` the four plays, the scorebug and the yards gained
- `tools/visual/` opens the real game in a browser: `clock.mjs` every clock edge case, `season.mjs` whole games by itself, `shoot.mjs` and `reel.mjs` and `ui.mjs` pictures, `perf.mjs` draw counts
- `studio/` Astra's Athlete Studio: the player generator, bodies, uniforms and head. `src3d/athletes.js` connects it to rosters, saves and teams. To take a new studio version, keep the exports in `studio/athlete.js` and `strands()` in `studio/anatomy.js`
- `motion/` Astra's ball carrier moves. `src3d/moves.js` connects them to the game, see `motion/README.md`
- `tools/blender/` scripts that build the players, uniforms, crowd and motion
- `r/` built models, motion, textures and skies. `vo/` recordings
- `CREDITS.txt` sources
