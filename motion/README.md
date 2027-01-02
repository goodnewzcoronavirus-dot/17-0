# Ball carrier moves

Astra's Ballcarrier v2 solvers (stride, plant, carry, stiff arm, beaten defender), run live by `src3d/moves.js`.
The studio around them (practice field, controller, cameras, interface, sample tracks) is not included.

- The play engine still decides position, timing and who wins. `MV`, odds and input in `game.js` are unchanged. `beat()` only notes the man who was beaten in `G.won`, for the picture.
- `Runner` in `moves.js` lays a move over the normal run and hands the same stride back. The runner's hands in `fp.js` (`real()`) come from that body, lifted a little by `LIFT` so they stay in view.
- `fall()` and `falling()` replace the ragdoll for men beaten by a juke, spin or stiff arm. Hurdles, broken tackles and every tackle on you still use ragdolls.
- A stiff arm waits with the hand out until the engine says he won, then the palm locks on.
- A sideways swipe toward a defender within 4.5 yards is a stiff arm, whatever kind of tackle he is trying. Away from him, or with him dead ahead, it is a juke. See `swipe()` in `main.js`. The ball changes arms first if it is on his side.
- A man who arrives from the side or behind is held beside you (`bq`), and your head turns to him.
- To take a new pack: copy gait, carry, duel, duelPose, open, settings, tuning, resources and reaction. In `reaction.js` remove `createReaction` and its three studio imports.
- `M3D.OLDMV=1` in the console brings the old moves back for comparison.
