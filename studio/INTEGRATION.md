# Athlete system integration

The local branch `codex/athlete-studio` starts at `1aa165d1c7cbb826c1a453f771b129647553f5ea`. It adds a developer environment. There is no change to the main game entry point, character binaries, simulation, animation clips, service worker or existing lab.

## Baseline and source of truth

| Existing component | Use in the studio |
|---|---|
| `r/body.json`, `body.bin`, `tape.json` | Canonical rig, bind mesh, morph offsets, body measurement regression, UVs, skinning influences and welds |
| `r/move.json`, `move.bin`, `src3d/rig.js` | Original 56-joint hierarchy, motion samples, twist distribution, fingers, FK and IK |
| `src3d/shape.js` | Original body measurement solve, joint positions and integer atlas format |
| `src3d/people.js`, `dress.js`, `kits.js` | Instancing, material and kit conventions. Shader patches are scoped to new material instances |
| `tools/blender/` | Historical source for the packed assets. The checked-in build uses absolute author paths and depends on absent simulation caches and MakeHuman source files. It cannot reproducibly regenerate the original binary by itself |

The deliverable uses the tracked, licensed **packed assets** directly. The additional geometry and detail layers are deterministic JavaScript source. A clean checkout plus the lockfile is sufficient to rebuild this version of the studio. Rebuilding the upstream Blender master from scratch would separately require the author's intermediate files.

## Reference observations

The only photographic references used for this work were the seven supplied UNISWAG collections. The [original TCU gallery](https://www.uniswag.com/blog/new-tcu-football-uniforms) guided the short sleeve, shallow shoulder arch, shell overhang, chin cup, contrasting face cage, and wrinkles concentrated at the tuck. The [2024 set](https://www.uniswag.com/blog/tcu-unveils-new-football-uniforms-for-2024-season) and [alternate](https://www.uniswag.com/blog/tcu-alternate-uniforms) helped check shoulder width, raised arms and helmet hardware. The [Oregon](https://www.uniswag.com/blog/oregon-ducks-unveil-warp-speed-uniforms) close views make the panel seams and leg inserts particularly easy to see. [Washington](https://www.uniswag.com/blog/new-core-uniforms-for-washington-football), [Arizona State](https://www.uniswag.com/blog/new-uniforms-for-arizona-state-football) and [Oregon State](https://www.uniswag.com/blog/oregon-states-new-look-for-the-2024-football-season) provided cross-checks for sleeve length, short versus long socks, seated fabric compression and contrasting finishes. There are no university marks, copied uniforms or player scans in the generated kit.

## Data and generation

`profile.js` exposes `initial`, `generate(seed, position?, colors?)`, `preset(position)`, `normalize(config)`, `resolve(config)` and `attributes(config, row, team)`. All editable fields are JSON primitives in a version 1 record. Never use a display name as the persistence key. Store the full normalized record with the roster ID so later tuning of the generator does not change an existing franchise. Preserve a generator version if regenerating from seeds alone.

- Positions are QB, WR, RB, TE, OL, DL, LB, CB and S. Map the game's OT, OG and C to OL, DE and DT to DL when constructing new profiles. Keep the existing gameplay position unchanged.
- `ht` is listed inches and `wt` is pounds. The editor accepts 66–82 inches and a height-dependent mass interval bounded by 155–375 pounds. The solver changes regional circumferences and joint lengths. Height feeds both the stature solve and reach/inseam biases. Torso adjusts relative leg length at fixed stature.
- Face and body shape offsets use −1 through 1. Muscle, fat distribution, beard, skin tone and garment ease have unit ranges. These are artistic controls. The underlying measurements are approximate and are not anatomical measurements of the final padded mesh.
- The neutral packed coordinates are in metres with the historical vertical shift of −0.82 m. New deformation operates in that space. Joint arrays include +0.82 m. Mixing those frames breaks equipment attachment. The new wrist and finger origins inherit the shoulder offset that the packed wrist joint deltas omit.
- `anatomy.js` decodes sparse morphs into scratch arrays, shapes anatomy and clothing, transfers forearm offsets to the cuffs, welds normals and writes RGBA16I position and octahedral-normal rows. The returned float array is transient. Copy it if retaining it beyond the current bake.
- `uniform.js` tailors the rib cage, shoulders, pads, thighs, knee panels, waistband and backplate. `pads.js` produces independent skinned protection using chest, clavicle and humerus transforms. Covered pads use the fitted jersey envelope and original collar insert in normal rendering. Opening the kit submits the inspection geometry instead. It is not a collision simulation.
- `head.js` fits the shell and cage to the head, pins long hair, shapes nose and cheeks and applies facial and paint shading. `head-detail.js` generates the visible visor and fittings for the hero. The field uses a less costly screen-door opacity approximation. `kit.js` paints one atlas per team. The albedo, weave and micro-normal maps are shared by the entire lineup.

## Adapter boundary

Initialize once with `loadAssets()` from `assets.js`, or pass equivalent binary, texture and metadata objects after the host has initialized its rig. The standalone loader expects the adjacent `r/` directory and does not depend on a running game. Use Three.js r188, the same revision as the inspected game bundle.

```js
import { loadAssets } from './studio/assets.js'
import { AthleteBatch } from './studio/athlete.js'
import { generate } from './studio/profile.js'

const assets = await loadAssets()
const batch = new AthleteBatch(scene, assets)
const { b, sol } = batch.fit(generate('draft:2027:004', 'RB'))
// In a preview frame, before renderer.render(scene, camera)
batch.update('Idle', elapsedSeconds, camera.position)
// When leaving the viewer
batch.dispose()
```

For gameplay integration, use a feature flag on a development branch. Keep the game's Actor and the authoritative gameplay transforms. Feed `sol.sk.J`, `sol.sk.leg` and `sol.size` into its Body before posing. Upload the resulting `body.m` with `People.setBones`. Use the game's visibility and distance selection instead of the studio's formation offsets and preview IK. The host must also initialize its own lighting uniforms. The studio zeroes the shared stand occlusion flag for its isolated scenes. Avoid constructing a studio renderer in a running game.

Start with a single sideline or roster preview. Then use one batch per detail group with 22 independent rows, two shared kits and one slot per player. A row owns 32 shader values. The extension uses indices 4 for visor mode, 13 for the number-width correction, 30 for nose, 31 for packed eye color and bit 16384 of the equipment mask for the backplate. Team kit and lettering textures are invalidated only on relevant changes. Bake a new shape on a roster or equipment change, never each animation frame. Keep the original first-person arms, officials, gameplay camera and unmodified animation logic.

## Limits to verify before release

- Review any upstream shader edit against the hooks in `athlete.js`, `head.js` and `uniform.js`. The viewer depends on the packed part numbers, UV ranges and shader conventions of this specific checkout.
- The tests sample joint lengths, cleat contact and hand separation. They do not prove every garment clears every possible pose. The open pads are a visualization of fit. Tight armpits, deep elbow bends, very heavy builds, hair tips and braces still warrant visual QA.
- The skin, hair and helmet remain game-resolution assets. Exposed hair, finger contact, eyelids, specular response and facial expressions would benefit from more authoring before close cinematic work. No cloth or hair physics, ball attachment, facial animation or gameplay integration is claimed.
- Run the device checklist in [PERFORMANCE.md](PERFORMANCE.md) before choosing an iOS shipping budget.

## In the game

`src3d/athletes.js` is the adapter. A new studio version should keep these changes:

- `athlete.js` exports `patch`, `studioShader`, `selectParts` and `hiddenParts`. `patch` takes a `tailor` flag so the near field level gets seams and folds.
- `anatomy.js` has `strands()`. The reduced meshes interleave hair vertices, so counting id changes gave up to 164 locks instead of 34 and threw hair out sideways. Strands now come from the nearest close-mesh vertex.
- Field levels are single sided, with an inward copy of triangles at the neck, sleeves, pant legs, hair, braces, pads and towels (`lined()`). Both sides of everything cost about 1.7 times the old player; this is about 1.2 times, measured in a software renderer, not on a phone.
- Brace straps and elbow pads are wound inside out in the packed mesh, so they need both sides.
- The saved record is one short line on the roster player (`ath`). `pack` and `unpack` define it; change its version number if the format changes.
- Team kits still come from `src3d/kits.js`. The chest wordmark is the city.
