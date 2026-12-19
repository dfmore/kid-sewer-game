# What my dad does

A phone browser game for kids (about 7 to 12). It shows what a sewer modeller does. `main` is live on GitHub Pages, so every push to `main` changes the live game.

## Files
- `dads-job.html`: markup, CSS and the scripts-off pictures (between `<!--bake:NAME-->` markers).
- `js/`: plain ES5 scripts, one per part: `core`, `frame`, `job1-storm`, `job2-build`, `job34-street`, `job5-town`, `finish`, `selftest`, `boot`.
- `tests/`: `sizes.js` and `gate.js`. `gate.js` has about 3000 lines. Do not read it whole. Grep it or read one check.
- `tools/`: `bake.js` and `jscheck.js`.
- `icon.png` and `og.png`: tab icon and link preview picture.

## Checks
- `node tests/sizes.js`: self-test at 8 screen sizes, about 30 seconds.
- `node tests/gate.js`: robot child and phone checks, about 7 minutes. Use `--only H` for one check.
- `node tools/jscheck.js names`: no global name declared in two files.
- `dads-job.html#test` in a browser: shows `PASS` or `FAIL: reason at file.js:line`.
- After you change a drawing or the level data it draws, run `node tools/bake.js` and commit `dads-job.html`.

## Rules
- Phone rules from the owner: no sideways scroll at 360, 375 and 430 px, tap targets at least 44 px, drawing text at least 11 px, touch only.
- No real customer data: no network geometry, figures, names or IDs. Every number is pretend.
- Read `HANDOVER.md` for the story, the design and the known limits.
