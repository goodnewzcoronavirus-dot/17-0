# 17&0

First-person football franchise simulation. You see every snap from inside the helmet. Open the GitHub Pages link in Safari on iPhone, then Share > Add to Home Screen.

Franchises, settings and imported data live on your device only, never in this repo. The old Ultimate Team version is on the `ultimate-team-archive` branch.

- `game.js` rules, franchise, playbook, commentary
- `career.js` the coach career: stars, cap, contracts, staff, events, draft, offseason. `careerui.js`, `career.css` its screens
- `player.js` the player career: one man, quarterback for now. Combine, draft, weekly loop, depth chart, trust, gear, trades, film, retirement. `playerui.js`, `player.css` its screens and each city's look. It saves on its own key
- `news.js` the newsroom for both careers: posts, award odds, playoff odds, standings
- `locker.js` the 3D locker room, built from `src3d/locker.js` with `sh src3d/build.sh locker.js locker.js`. Seattle's art is drawn by `tools/news/sea/`
- `icons.js` menu icons. `r/cutouts.webp`, `r/front.webp`, `r/paper.webp` are the newspaper art, made by `tools/news/art.py`
- `ui.js`, `app.css`, `src3d/page.html` menus. `index.html` is written by `src3d/page.sh`
- `src3d/` 3D engine source. `engine.js` is the built bundle: `npm i three esbuild` in a folder, link its `node_modules` into `src3d/`, then `sh src3d/build.sh main.js engine.js`
- `tools/blender/` scripts that build the players, uniforms, crowd and motion
- `r/` built models, motion, textures and skies. `vo/` recordings
- `CREDITS.txt` sources
