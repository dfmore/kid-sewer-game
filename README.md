# What my dad does

A small browser game for kids, about 7 to 12 years old. It shows what a sewer modeller does. The child squeezes a cloud, sees where the water goes, draws a copy of the pipes out of light, tests storms on it, picks a fix and flushes a duck through a whole town. It is made for phones.

Play it: https://dfmore.github.io/kid-sewer-game/dads-job.html

All numbers in the game are pretend. The game holds no real network data.

Open `dads-job.html` in a browser to play it from disk. The game is built from `src/` with `node build.js`. The tests need Node and the `playwright` package with Chromium: run `node tests/rules.test.js` and `node tests/play.test.js`.

See `HANDOVER.md` for how the game is built.

Licence: MIT, see `LICENSE`.
