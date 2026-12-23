# What my dad does: handover

A phone browser game for children of about 7 to 12. It shows what a sewer modeller does. The topic is general sewer modelling, not any one project. Every number, name and network in it is pretend.

## The idea

One rainy night in Puddlewick, painted like a picture book and cut open, so that the child sees under the street. The water is the only thing that moves like real life. The world is the interface: the child squeezes the cloud, digs in the soil, draws pipes with a finger and touches a pipe to make it fatter. Each star won lights up in the sky over the town. The fifteen together draw Queenie the fish with her crown.

The cast: the child who tells the story (yellow raincoat, the voice of every sentence), Dad (white helmet, tablet), Queenie (the fish), the cloud (its mood is the storm), Biscuit the dog (he has the bone that the dinosaur in the soil misses).

Two worlds. The real town is paint and clay, and its water is brown or river blue. The copy is glass, and its water is light: brown water never appears there. A street that the child fixes in job 4 turns, in a growing circle, into the real street.

## The story in five jobs

1. **Make a storm** (stars 1 to 3). Hold the cloud: rain 1 to 10. The tank fills. At 9 or 10 it runs over into the standpipe and out into the river, and Queenie turns grey. Dig a second tank with four touches and make the big storm again. After that the pump has a switch on its pole.
2. **Build the copy** (stars 4 to 6). The real place is on top, Dad's tablet is below. Open four lids: each sends a dot of light down into the copy. Slide a finger from dot to dot to draw the pipes. The third copy was made in a rush: rain on both, see where the water stops, add the two missing pipes.
3. **Test a storm** (stars 7 to 9). Drip Road in the copy. Pick a Light, Heavy or Monster storm by name. A tap on the big cloud repeats the storm that is lit, a hold picks a bigger one. Touch a pipe to change its size. A flood is a fountain that lifts the manhole lid.
4. **Pick the fix** (stars 10 to 13). Four streets with 2, 3, 5 and 7 coins. A bigger pipe costs 2, a tank 3, a stronger pump 1. Undo is free: one round button takes back one touch at a time.
5. **The whole town** (stars 14 and 15). 138 pipes seen from above. A touch flushes a toilet, and a duck rides the pipes to the works. The camera rides along, and the duck pops out into the clean river.

In play, the bubble at the top says what to do. After a star it turns yellow and says what the child found out. A button at the bottom comes only when a new picture waits.

**The finish.** The big storm crosses the four streets. Each stands as the child left it: a street that was not fixed floods. Then the storm reaches the river, the sky clears, and the stars light one by one. Queenie gets her crown only for all 15.

## Rules of the game

`src/rules.js` holds them and touches no page. Two small ones stand in `src/job5.js`: the first ride wins star 14, a ride of 15 or more wins star 15. `tests/rules.test.js` plays it against the rules of the first version, which stand unchanged in `tests/old/`. Change a rule only on purpose, and then change the test with it.

- Job 1: rain for 25 game seconds, pump 4 a second, tank 100, with the second tank 200. Rain 8 just fits, rain 9 spills.
- Jobs 3 and 4: steady peak flows. Sizes carry 6, 10 and 16. A tank holds back up to 4. Storms are half, one and two times the water of the houses. Under 70 % full is green, over it yellow, a flood is red.
- Job 5: a tree of 139 places, 138 pipes. 43 manholes give a ride of 15 or more. The longest ride is 20.
- Ranks: Puddle Spotter (0 to 5 stars), Pipe Tester (6 to 10), Flood Fixer (11 to 14), Chief Modeller of Puddlewick (15).

## Files

- `src/index.html`: the page, its style and the parts made of HTML (bubble, buttons, star map).
- `src/rules.js`: the rules. `src/words.js`: the goals, the lessons, the hints and the words of the parts. Short words such as labels and answers stand in the scene files. `src/sound.js`: every sound, made in code.
- `src/gl.js`: the water. One WebGL canvas with pipes, tanks, the river and drops that join into liquid. It knows no rules.
- `src/paint.js`: the brushes. `src/actors.js`: the cast.
- `src/app.js`: the loop, the touch, the wave between jobs, the ghost hand, the stars, saving.
- `src/job1.js`, `job2.js`, `job34.js`, `job5.js`, `finish.js`: the scenes. `job34.js` serves jobs 3 and 4, `finish.js` holds the title, the finish and the star map. A scene has `paint` (the still picture), `step` and `draw`, and as needed `down`, `move`, `up`, `demo` (what the ghost hand shows) and `parts` (what the ? button names).
- `build.js`: puts all of it into `dads-job.html`, one file. Run it after each change in `src/`, and commit the result. `node build.js --page FILE` also writes the page without the tags for the tab icon and the shared link, for a private test page.
- `icon.png` (512 by 512) and `og.png` (1200 by 627, under 300 KB): the icon of the tab and the home screen, and the picture of a shared link in WhatsApp or LinkedIn. The tags in `src/index.html` name `og.png` by its full address on GitHub Pages, because a preview needs a full address. After a change of a picture, raise the `?v=` number in those tags.

## Checks

- `node tests/rules.test.js`: the rules, old against new. About 13 seconds.
- `node tests/play.test.js`: a robot with real touches wins all 15 stars at 360, 375 and 430 px and on a short phone with reduced motion. In jobs 1, 2, 3 and the first flush it does only what the ghost hand shows, so there the hand alone must be enough. In job 4 it plays a known plan for each street. It also fails on sideways scroll, a button under 44 px, text under 11 px, a long bubble, an error or a request to the outside. About 15 seconds. `--shots DIR` saves a picture of each step, `--size 375x667` runs one size.
- Both need Node. The second needs the `playwright` package with Chromium.

## Good to know

- Nothing loads from outside. The two pictures beside the page are only for the tab and for shared links.
- Stars and plans are kept on the phone (`localStorage`). "Play again from the start" clears them.
- Reduced motion: no flash, no shake, no camera ride, no sparks. The water still moves, because it is the answer to the touch.
- The picture is drawn at up to twice the screen size. A slow phone gets a coarser picture by itself. After 25 quiet seconds the game draws less often, to save the battery.
- With scripts off the page tells the story in words. The first version also had pictures there.
- A phone held sideways gets the words "Turn your phone upright to play."
- Without WebGL the game does not run, and the page says so.
- After a change in `src/`, format it with `prettier --print-width 130 --single-quote --arrow-parens avoid --trailing-comma none`, so that each statement keeps its own line.

## Not checked yet

- No child has played it. Three helpers that saw only screenshots each played it like a child to the end.
- No real phone has run it. All checks ran in headless Chromium. Look at speed, warmth and battery on a phone, and at Safari on an iPhone.
- Nobody has heard the sounds. Their levels were measured, and nothing clips.
