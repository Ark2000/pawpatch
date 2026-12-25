# Pawpatch · 猫猫拼布

[Play in the browser](https://ark2000.github.io/pawpatch/)

Find exactly one cat per row, column and colored patch. Cats cannot touch, even diagonally. Tap or drag to mark exclusions, and tap a guess again to erase it. Double-tap, hold or right-click to find a cat. Use the level button to pick any of 100 puzzles. Progress stays in the current browser.

The board is a plain canvas with pictures rendered in Blender: woven patches, embroidered crosses, felt flowers and furry cats. No WebGL and no libraries are needed.

Run `npm ci`, then `npm run build` to rebuild the bundle. GitHub Pages serves `docs/`. Bump the `?v=` numbers in `docs/index.html` when the bundle or the stylesheet changes. Use `python verify.py` to independently check the shipped puzzles. `python levels.py` regenerates the puzzle set. Changing the set requires migrating saved progress.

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

- `clock.js` is the only frame loop, so everything that moves shares its frames.
- The landscapes are pictures, so their detail costs nothing while playing.
- Clouds, petals, smoke, lamps and particles (`air.js`, `fx.js`) share one canvas. Each shape is painted once and then stamped, and only the area around it is redrawn. Endless CSS animations are avoided, because the browser recalculates their styles on every frame of the game.
- The board (`render.js`) scales its pictures once to the exact size of a square, and then repaints only the squares that change.

## Pictures

Every landscape, plant, cloud and petal is modelled and rendered with Blender. The models live in `art/` as Python scripts:

| File | Content |
| --- | --- |
| `craft.py` | Materials, shapes, light and camera |
| `land.py` | Hills, paths, grass, scattered plants, cloths |
| `props.py` | Houses, trees, animals and all other objects |
| `scenes.py` | The seven scenes, each composed for tall and for wide windows |
| `bits.py` | Plants, petals, hearts, butterflies, clouds and smoke |
| `board.py` | Patches, crosses and the flowers on the board |
| `cats.py` | The cats, their tails and eyes |
| `ui.py` | Cloth for buttons, labels, dialogs and the frame, the felt heart, sewing buttons and paws |

`art/models/` holds the same models as `.blend` files that open directly in Blender: `scenes/` with the landscapes, `cats/`, `board/`, `bits/`, `ui/`, and `models.blend` with every object of the landscapes on one table. Their fur and grass are thinned to keep the files small. The scripts produce the full density. Every script accepts `--save` to write a `.blend` file instead of a picture.

```sh
bash art/some.sh out 1 128 6-tall 6-wide     # render landscapes
bash art/run.sh bits.py out/bits             # render the small pictures
python art/pack.py out out/bits              # write docs/art and the atlas
bash art/run.sh board.py out/board           # render the pieces of the board
bash art/run.sh cats.py out/cats             # render the cats
python art/quilt.py out/board out/cats       # write docs/art/quilt.webp
bash art/run.sh ui.py out/ui                 # render the interface
python art/cloth.py out/ui out/cats          # write docs/art/ui
bash art/run.sh scenes.py out 6 tall --save  # write out/6-tall.blend
```

The cloth of the interface is stored as light and shade only. The style sheet lays it over any color, so buttons and frame follow the theme.

A render also records where lamps, chimneys and sails ended up (`art/spots.json`), so `air.js` can bring them to life.

## Sound

Only the meow is a recording. Notes, purrs and the room are synthesized (`voices.js`, mixed in `sound.js`). `tune.js` lists the tempo and roots of each music loop, so notes follow the chord that is playing. Replacing a loop requires updating its entry there.

The header mixer saves separate levels for music and effects (75% and 100% by default). Tap an icon to mute or restore its level. Music starts on load when allowed, otherwise on the first interaction.

## Reasoning and progression

Hint advances through four prompts, from an area of interest to an explained move. Board input dismisses it. The coach and gold marks use the same visible evidence. Brown crosses are guesses and do not remove candidates. Recent moves can prioritize a related deduction.

The level picker groups boards by difficulty. Save keys always refer to the original level ID. Each of the five bands contains 20 boards. Ratings estimate complexity using the hardest technique, consecutive deduction waves, opportunities to progress, board size and patch boundaries. They are heuristic and have not been calibrated against player data.

Board sizes 5 through 11 each have their own palette, scenery, flowers, instrument and music loop.

Run `npm test` to verify the solutions, markings, finished groups, the tune and both hint languages. The build recomputes `difficulty.json`. The generator filters its candidate pool with the same rules, excluding boards that stall without guessing.
