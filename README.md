# Pawpatch · 猫猫拼布

[Play in the browser](https://ark2000.github.io/pawpatch/)

Find exactly one cat per row, column and colored patch. Cats cannot touch, even diagonally. Tap or drag to mark exclusions. Double-tap or right-click to find a cat. Use the level button to pick any of 100 puzzles. Progress stays in the current browser.

Built with Three.js. The board uses instanced meshes, shared geometry and on-demand drawing. A Canvas fallback supports browsers without WebGL 2.

Run `npm ci`, then `npm run build` to rebuild the bundle. GitHub Pages serves `docs/`. Use `python verify.py` to independently check the shipped puzzles. `python levels.py` regenerates the puzzle set. Changing the set requires migrating saved progress.
