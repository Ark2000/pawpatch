# Pawpatch · 猫猫拼布

[Play in the browser](https://ark2000.github.io/pawpatch/)

Find exactly one cat per row, column and colored patch. Cats cannot touch, even diagonally. Tap or drag to mark exclusions. Double-tap or right-click to find a cat. Use the level button to pick any of 100 puzzles. Progress stays in the current browser.

Built with Three.js. The board uses instanced meshes, shared geometry and on-demand drawing. A Canvas fallback supports browsers without WebGL 2.

Run `npm ci`, then `npm run build` to rebuild the bundle. GitHub Pages serves `docs/`. Use `python verify.py` to independently check the shipped puzzles. `python levels.py` regenerates the puzzle set. Changing the set requires migrating saved progress.

## Reasoning and progression

Hint advances through four prompts, from an area of interest to an explained move. Board input dismisses it. The coach and gold marks use the same visible evidence. Brown crosses are guesses and do not remove candidates. Recent moves can prioritize a related deduction.

The level picker groups boards by difficulty. Save keys always refer to the original level ID. Each of the five bands contains 20 boards. Ratings estimate complexity using the hardest technique, consecutive deduction waves, opportunities to progress, board size and patch boundaries. They are heuristic and have not been calibrated against player data.

Run `npm test` to verify the solutions, markings and both hint languages. The build recomputes `difficulty.json`. The generator filters its candidate pool with the same rules, excluding boards that stall without guessing.

Board sizes 5 through 11 each have their own scenery and palette. Each size has its own instrumental loop. Playback starts on load when allowed, otherwise on the first interaction. The header mixer saves separate music and effects levels (75% and 100% by default). Tap either icon to mute or restore its level.
