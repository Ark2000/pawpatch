# Pawpatch · 猫猫拼布

[Play in the browser](https://ark2000.github.io/pawpatch/)

Find exactly one cat per row, column and colored patch. Cats cannot touch, even diagonally. Tap or drag to mark exclusions, and tap a guess again to erase it. Double-tap, hold or right-click to find a cat. Use the level button to pick any of 200 puzzles. Progress stays in the current browser.

The board is a plain canvas with pictures rendered in Blender: woven patches, embroidered crosses, felt flowers and furry cats. No WebGL and no libraries are needed.

Pictures, music, sound and the code behind them come from [Pawkit](https://github.com/Ark2000/pawkit), shared with [Pawpile](https://github.com/Ark2000/pawpile). It must lie next to this folder:

```sh
git clone --filter=blob:none --sparse https://github.com/Ark2000/pawkit ../pawkit
git -C ../pawkit sparse-checkout set kit docs
npm ci && npm run build          # docs/play.js
python ../pawkit/serve.py        # http://127.0.0.1:8123/pawpatch/
```

GitHub Pages serves `docs/`. Bump the `?v=` numbers in `docs/index.html` when the bundle or the stylesheet changes. Use `python verify.py` to independently check the shipped puzzles. `python levels.py` regenerates the puzzle set. Changing the set requires migrating saved progress.

## Feedback

Every move answers on press, in sound and in motion. Cats, flowers and crosses pop out of the cloth on loose springs. The sound panel has a switch for players who prefer things to stay still. The system setting for reduced motion is left aside, because it is often a side effect of other settings.

| Move | Answer |
| --- | --- |
| Proven mark | The next note of a tune, petals, and new stitches in the seam around the board |
| Gold mark | A bright run of notes and the name of the deduction |
| Finished row, column, surroundings or patch of a cat | Its own figure, flowers opening in a wave, and a new plant on the hillside |
| Found cat | A meow, hearts, and light along everything it settles. Guesses it proves turn green one by one |
| Every eighth settled square | A full heart, and all cats purr |
| Last cat | The cats sing a rising line and the board becomes a toy |

Rewards are never taken back within a round, except that undoing a mark folds its flowers. Cats can be petted at any time. Time is saved but never shown. A mark on a hidden cat turns red and stays for the round. The second one ends the round.

The first level teaches the rules move by move (`tutor.js`). It can be skipped, and replayed from the help. After that the screen stays free of instructions.

After 75 seconds without input the cats nap and nothing is drawn.

## Staying cool

A phone should not get warm from this game, and it must not look any poorer for it. So savings are only made where nobody can see or hear them.

- `clock.js` in Pawkit is the only frame loop, so everything that moves shares its frames.
- The landscapes are pictures, so their detail costs nothing while playing.
- Clouds, petals, smoke, lamps and particles (`air.js`, `fx.js` in Pawkit) share one canvas. Each shape is painted once and then stamped, and only the area around it is redrawn. Endless CSS animations are avoided, because the browser recalculates their styles on every frame of the game.
- The board (`render.js`) scales its pictures once to the exact size of a square, and then repaints only the squares that change.

## Sound

The header mixer saves separate levels for music and effects (75% and 100% by default). Tap an icon to mute or restore its level. Music starts on load when allowed, otherwise on the first interaction.

## Reasoning and progression

Hint advances through four prompts, from an area of interest to an explained move. Board input dismisses it. The coach and gold marks use the same visible evidence. Brown crosses are guesses and do not remove candidates. Recent moves can prioritize a related deduction.

| Technique | Idea |
| --- | --- |
| Locked line | All candidates of a color share a line |
| Shared exclusion | A square conflicts with every candidate of a group |
| Linked pair, trio, group | k colors only fit in k lines, or k lines only hold k colors |
| Fence count | Neighboring lines completely hold as many colors as there are lines |
| Squeeze | A cat here would leave two groups fighting over the last squares |

Levels 101 to 200 have no given cats. Each band of 20 cannot be solved without its own technique: shared exclusion, pairs, trios or fences, squeezes, and a mix. `node advanced.js` makes them from fixed seeds and `ratings.js` writes `difficulty.json`, including the techniques each level needs.

The level picker groups boards by difficulty. Save keys always refer to the original level ID. Each band contains 20 boards. Ratings of the first hundred estimate complexity using the hardest technique, consecutive deduction waves, opportunities to progress, board size and patch boundaries. They are heuristic and have not been calibrated against player data.

Board sizes 5 through 11 each have their own palette, scenery, flowers, instrument and music loop.

Run `npm test` to verify the solutions, markings, finished groups, and both hint languages. The build recomputes `difficulty.json`. The generator filters its candidate pool with the same rules, excluding boards that stall without guessing.
