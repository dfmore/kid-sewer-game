# What my dad does

A phone browser game for kids (about 7 to 12). It shows what a sewer modeller does. Read `HANDOVER.md` for the idea, the rules and the design. `main` is live on GitHub Pages, so every push to `main` changes the live game.

## Files
- `src/`: the game, plain scripts that share one global scope. `src/rules.js` holds the rules, `src/words.js` the words, `src/gl.js` the water, one `jobN.js` for each scene.
- `dads-job.html`: the built game, one file. Do not edit it. Run `node build.js` after a change in `src/` and commit both.
- `tests/old/`: the rules of the first version, unchanged. They are the reference for the rules test.

## Checks
- `node tests/rules.test.js`: new rules against old rules, about 13 seconds.
- `node tests/play.test.js`: a robot plays all 15 stars at four phone sizes and checks the phone rules, about 15 seconds.

## Rules
- Phone rules from the owner: no sideways scroll at 360, 375 and 430 px, tap targets at least 44 px, text at least 11 px, touch only, reduced motion respected.
- Nothing loads from outside: no libraries, fonts or pictures. Drawings and sounds are made in code.
- No real customer data: no network geometry, figures, names or IDs. Every number is pretend.
