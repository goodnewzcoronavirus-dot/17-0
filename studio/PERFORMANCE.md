# Rendering measurements

[Raw frame data](evidence/desktop.json) · [22-player field](evidence/field.png) · [Comparison](evidence/side-by-side.png) · [Studio](evidence/studio.png)

**Measured on a Windows desktop** using the built offline application, headless Chrome 159, ANGLE D3D11, NVIDIA GeForce RTX 3070, 1440 × 960 CSS viewport, device pixel ratio 1 and a 1058 × 826 WebGL drawing buffer. No iPhone was connected. The desktop timings do not predict iPhone FPS.

| Scene | Player mesh triangles | All submitted triangles | Draw calls | Estimated GPU resources | Mean FPS | p95 interval |
|---|---:|---:|---:|---:|---:|---:|
| Hero idle | 66,724 | 135,658 | 6 | 103.7 MiB | 165.0 | 6.3 ms |
| Original and studio, idle | 174,816 | 351,848 | 10 | 148.6 MiB | 165.0 | 6.3 ms |
| 22 running, overview | 108,526 | 108,572 | 4 | 55.9 MiB | 164.7 | 6.3 ms |
| 22 sprinting, middle distance | 233,068 | 233,114 | 3 | 55.9 MiB | 165.0 | 6.3 ms |
| 22 sprinting, close camera | 331,818 | 331,864 | 4 | 55.9 MiB | 165.0 | 6.3 ms |

## Method

The browser harness `measure.cjs` warms each scene for 1.8 seconds and samples animation-frame timestamps for six seconds. FPS is total intervals divided by elapsed time. The p95 column measures browser frame spacing, not raw GPU time. The display cadence appears to cap results at about 165 Hz. Running the same benchmark on a different display or in the background changes the result. The high-detail mesh count varies with equipment. The field changes level according to camera distance.

- The overview used 4 medium and 18 far instances. The middle distance used all 22 at medium. The close test used 5 near and 17 medium instances, including players outside the crop. Each occupied level is one draw with 30,344, 10,594 or 3,675 triangles per player respectively. All 22 are independently animated and submitted. The other two field draws render turf and contact shadows. Some triangles in the field are suppressed by the shader after submission.
- The player column counts the batch surfaces. The total includes secondary hardware, the floor and contacts, and the additional studio shadow pass where applicable. The comparison includes two cameras rendered into separate regions of the same drawing buffer.
- `metrics.js` estimates active geometry buffers, maps, mip chains, skeletal data, atlases, reflection cube and shadow resources from their dimensions and formats. The estimate excludes browser and driver overhead, CPU and decoded image copies, temporary allocations, multisampled framebuffers, the HTML data URLs, retained caches and the rest of the game. It is not a memory profiler reading.
- The close-up renderer trims hidden index groups, packs both hand textures into a shared atlas and uses a transparent lens. The field reduces texture resolution and omits fine tailoring, transparent geometry, extra fittings, the open pad inspection layer and live shadow maps. It uses contact decals, a dithered shield and one shared shader per occupied detail level.
- The ANGLE compiler issued an X4000 warning about a potentially uninitialized result in the inherited `gone()` visibility helper. The function has a final false return. Programs linked and rendered successfully. Check the shader logs again on Metal and WebKit.

## Remaining device work

60 FPS corresponds to a 16.67 ms frame budget. The 30 FPS fallback allows 33.33 ms. Neither has been verified on a physical phone. Before integrating, serve the built page to a physical device through an approved test host, open the 22-player test in Safari and repeat the five scenes on a recent iPhone and the oldest supported model. Capture hardware and OS, actual resolution, frame percentiles, Safari GPU and memory data, sustained performance and thermal state over at least ten minutes. Repeat with gameplay, stadium, UI and audio active. Test backgrounding and WebGL context restoration. The current studio imposes a pixel budget and uses distance-based LOD. It does not select or enforce a device-specific 30 FPS fallback.

## Validation coverage

Eight Node tests exercise the head, rig, shapes and generation. These include 1,200 seeded round trips, 90 sampled and extreme configurations across four mesh levels, 12 mask/visor combinations, and 2,640 pose samples across five motions and eleven builds. They check finite geometry, stable JSON, joint lengths, hand separation and skinned shoe contact. The browser suite also tests malformed input, file export and re-import, animation scrubbing, camera views, lighting, the comparison and the field. A narrow desktop viewport was used to check the mobile layout. These checks do not exhaustively detect triangle intersections or certify iOS performance.
