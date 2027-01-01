# 17&0 Athlete Studio

Open [the offline studio](../dist/17-0-Athlete-Studio.html) in Chrome or Edge with hardware acceleration enabled. It is a self-contained WebGL 2 application. It reads no game saves, makes no network requests and does not require a GitHub login. The generated file lives under `dist/` in the delivered workspace. Rebuild it after changing any source or if checking out the branch on another machine.

## Running from source

In the repository root (`game`) with Node.js 22 or newer, run

```sh
npm ci
npm start
```

Open [the development view](http://127.0.0.1:4170/studio/). The server binds to loopback and is separate from the game. On Windows use `npm.cmd` if PowerShell blocks npm.ps1. Run `npm run build` to make the offline file. No Blender installation is needed for this upgrade.

## Inspecting an athlete

- Drag the background to orbit. Scroll or pinch to zoom. Shift-drag, right-drag or use two fingers to pan. The target button recenters the camera. The expand button hides the editor. Escape brings it back.
- **Body** offers nine position presets. Changing position resets the build and pad profile but keeps the current identity, uniform colors and number. Height and mass use inches and pounds. The remaining values are normalized shape controls. A fat setting of 30% means 30% along the lean-to-soft shape range, not a measured body-fat percentage.
- **Face** moves the camera in and takes off the helmet. Use the helmet icon to put it back on. The shirt icon switches to a fitted compression shirt and shorts. **Gear → Inspect pads over base layer** opens the shoulder kit. The original player in Compare has no equivalent open-pad view.
- **Uniform** includes number, color swatches, individual color pickers, socks, sleeve cut, cleats and garment ease. Change the player name on Face. The final word is printed on the back. The example team name and slanted pennant are original.
- **Randomize** draws a new seed. Type a seed and press Enter or click the arrow to recreate the generated player. The starting player uses seed 170017. Open Face removes the helmet for inspection. Use **Export JSON** after manual edits. The seed reconstructs the starting point, while JSON preserves the edited athlete. Copy, import and export operate locally. No edits persist across reloads unless exported.
- **Compare** renders the repository player on the left and the tailored version on the right using matched lighting, camera, animation time and requested build. The legacy renderer receives the shared palette, original geometry, original skeleton solution and legacy equipment options. It cannot represent all new features.
- Use the animation selector, speed, play/pause, and timeline to isolate a frame. Space toggles playback outside a form field. Catch and Throw preview the body motion only. No gameplay ball, receiver target or throw logic runs in the studio.
- **22-player test** makes 11 players per side from the current seed. Zoom in and out to change detail levels. **Metrics** reports the current browser, including in comparison. See [benchmark results](PERFORMANCE.md).

## Files and licensing

See [system architecture and integration](INTEGRATION.md) and the repository [asset credits](../CREDITS.txt). The studio derives its meshes, mocap and surface maps from those already tracked in this checkout. Procedural geometry, shaders, clothing graphics and light cards are in this directory. The build embeds the credits, [Saira font license](Saira-OFL.txt) and installed Three.js MIT license. No photographic references are distributed in the studio.

## Repeatable checks

`npm test` runs Node geometry, deterministic generation, attachments, rig and motion tests. For browser tests, start the development server in one terminal and run these commands in another from the repository root.

```sh
node studio/benchmark.cjs roundtrip.cjs
node studio/benchmark.cjs ui-test.cjs
node studio/benchmark.cjs review.cjs
node studio/benchmark.cjs head-test.cjs
node studio/benchmark.cjs pads-test.cjs
node studio/benchmark.cjs measure.cjs
```

The runner uses the installed Chrome executable. Set `CHROME_PATH` for a different install. Set `STUDIO_URL` to the built file URL for offline testing. On Windows PowerShell use

```powershell
$env:STUDIO_URL = [System.Uri]::new((Resolve-Path -LiteralPath 'dist/17-0-Athlete-Studio.html').Path).AbsoluteUri
```

Screenshots and timing JSON go into `studio/screens/`. These are diagnostic files, excluded from the build. The checked-in comparison and results are under `studio/evidence/`.
