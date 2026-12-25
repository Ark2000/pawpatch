# Pawpatch · 猫猫拼布

[Play in the browser](https://ark2000.github.io/pawpatch/)

Find exactly one cat per row, column and colored patch. Cats cannot touch, even diagonally. Tap or drag to mark exclusions, and tap a guess again to erase it. Double-tap, hold or right-click to find a cat. Use the level button to pick any of 100 puzzles. Progress stays in the current browser.

Built with Three.js. The board uses instanced meshes, shared geometry and on-demand drawing. A Canvas fallback supports browsers without WebGL 2.

Run `npm ci`, then `npm run build` to rebuild the bundle. GitHub Pages serves `docs/`. Bump the `?v=` numbers in `docs/index.html` when the bundle or the stylesheet changes. Use `python verify.py` to independently check the shipped puzzles. `python levels.py` regenerates the puzzle set. Changing the set requires migrating saved progress.

## Feedback

Every move answers on press, in sound and in motion.

| Move | Answer |
| --- | --- |
| Proven mark | The next note of a tune, petals, and new stitches in the seam around the board |
| Gold mark | A bright run of notes and the name of the deduction |
| Finished row, column, surroundings or patch of a cat | Its own figure, flowers opening in a wave, and a new plant on the hillside |
| Found cat | A meow, hearts, and light along everything it settles. Guesses it proves turn green one by one |
| Every eighth settled square | A full heart, and all cats purr |
| Last cat | The cats sing a rising line and the board becomes a toy |

Rewards are never taken back within a round, except that undoing a mark folds its flowers. Cats can be petted at any time. Time is saved but never shown. A mark on a hidden cat turns red and stays for the round. The second one ends the round.

After 75 seconds without input the cats nap and nothing is drawn.

## Staying cool

A phone should not get warm from this game, and it must not look any poorer for it. So savings are only made where nobody can see or hear them.

- `clock.js` is the only frame loop, so everything that moves shares its frames.
- Clouds, petals and particles (`air.js`, `fx.js`) share one canvas. Each shape is painted once and then stamped, and only the area around it is redrawn. Endless CSS animations are avoided, because the browser recalculates their styles on every frame of the game.
- Meshes leave out faces the camera never sees (`shapes.js`).
- Nature sounds are recorded once per theme. The beds loop after different times and calls come at random, so a scene never audibly repeats.

## Sound

Only the meow is a recording. Notes, purrs, the room and the nature sounds are synthesized (`voices.js`, `nature.js`, mixed in `sound.js`). `tune.js` lists the tempo and roots of each music loop, so notes follow the chord that is playing. Replacing a loop requires updating its entry there.

The header mixer saves separate levels for music, effects and nature (75%, 100% and 60% by default). Tap an icon to mute or restore its level. Music starts on load when allowed, otherwise on the first interaction.

## Reasoning and progression

Hint advances through four prompts, from an area of interest to an explained move. Board input dismisses it. The coach and gold marks use the same visible evidence. Brown crosses are guesses and do not remove candidates. Recent moves can prioritize a related deduction.

The level picker groups boards by difficulty. Save keys always refer to the original level ID. Each of the five bands contains 20 boards. Ratings estimate complexity using the hardest technique, consecutive deduction waves, opportunities to progress, board size and patch boundaries. They are heuristic and have not been calibrated against player data.

Board sizes 5 through 11 each have their own palette, scenery, flowers, instrument, nature sounds and music loop.

Run `npm test` to verify the solutions, markings, finished groups, the tune and both hint languages. The build recomputes `difficulty.json`. The generator filters its candidate pool with the same rules, excluding boards that stall without guessing.
