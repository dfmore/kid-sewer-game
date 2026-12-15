# Kid sewer game: handover

A single-page browser game that shows a child (about 7 to 12) what a sewer modeller does. The owner works on it in spare minutes. The topic is general sewer hydraulic modelling, not any one project and not model speed.

## Story
- Section 1 (kept from the first game): the child makes a storm over a small cartoon town. Water runs from the land into small pipes, then a big pipe, a tank, a pump and the water cleaning works (round open tanks with a turning arm). When the system is too full, it spills to the river and the fish turn sad. An extra tank can stop the spill.
- A sewer modeller builds a computer copy of the pipes, tests storms on it before they happen, finds where it floods or spills, and tries fixes.

## Sections, ranked
1. Storm scene (built): rain slider, animated flow, filling tank, spill counter, pump switch, extra tank, tap-to-learn labels.
2. Test a storm on the computer copy (built): four manholes in a row. Pick a storm (light, heavy, monster) and run the test. Pipes turn green, yellow or red and a manhole floods. Change pipe sizes and test again. Fixing one pipe can move the flood downstream, and the monster storm floods whatever you do.
3. One town's drains (built): one connected pretend network, a tree of 134 pipes. A trunk sewer runs down a valley to the water cleaning works beside a river, branch sewers join it and get thinner upstream, with 3 tanks on the trunk, 3 pump stations in low spots, 4 spill doors with short spill pipes, and 1 outfall. Flow arrows and animated dashes show the direction. Tap a button or the map to highlight a kind of part. Hand-placed trunk and branch lines, deterministic twigs, structure only, no real geometry.
4. Proposed next: Build the computer copy. The child drops houses, pipes, a tank and a pump onto a small grid, and the page shows the nodes-and-links diagram a model is made of.
5. Proposed next: Pick the fix on a budget. Compare fixes (bigger pipe, tank, pump) with a pretend cost, and choose which storm to protect against.

Must hold (owner): the game is played on a phone. Someone taps a link in WhatsApp, it opens in Chrome or Safari, and they play. Built and checked at 360, 375 and 430 px wide: no sideways scroll, every tap target at least 44 px, drawing text at least 11 px on screen, touch only, the storm picture pinned at the top while the controls scroll, one self-contained file. Keep these when changing the page. The page needs a web address to be opened from a link; hosting it is the owner's decision.

Later: sound, scores.

## Technical approach
- Hand-drawn inline SVG only. No real network geometry. One HTML file, under 25 KB, no libraries, fonts, images or URLs.
- Scene: CSS `stroke-dashoffset` flow and one `requestAnimationFrame` loop (`tick`, `draw`).
- Section 2: `net(storm, pipeSizes)` returns per-manhole flow, pipe capacity and flood. Steady peak flows, pretend units. Tuned so the heavy storm floods manhole 3, fixing pipe 3 moves the flood to manhole 4, fixing both clears it, and the monster storm still floods.
- Section 3: `ND` holds the pipe tree (each node has a downstream parent, so every pipe reaches the works). `nwBuild()` draws it; pipe width grows with the number of pipes upstream. Test checks 100 to 300 pipes, connectivity, icon counts, thicker downstream and tap highlight.
- No-script fallback: section 1 is plain SVG, and the pictures in sections 2 and 3 are saved copies written into the HTML between `<!--bake:...-->` markers. A banner says to open the file in a browser. Controls carry class `jo` and are hidden until scripts run. After changing the network or pipe-line drawing code, run `node tools/bake.js`; `#test` fails with a clear message if the saved copies are stale.
- Self-test: `#test` in the URL runs `selftest()` (scene, pump switch, works arms, section 2 maths and clicks) and writes `PASS` or `FAIL: reason` into `<pre id="t">`.
- Keep global names in the script distinct.

## Rule
No real customer data in this repo: no network geometry, figures, names or IDs. Every number shown is pretend and labelled that way.

## State
Shipped: `dads-job.html` (about 52 KB, over the old 25 KB target because the pictures are saved in the HTML): section 1 with a proper water cleaning works (small building, three round open tanks with turning arms, clean pipe to the river; the pump keeps its own pole and bolt), section 2 (storm test) and section 3 (one town's drains). Played in a real browser over http, on desktop and at a 375 px phone width: rain, pump, extra tank, tap labels, storm test and map taps all work.
Left: sections 4 and 5 above; sound and scores; drop the 25 KB target or slim the saved drawings.
Caution: preview panes show a static copy, so run `#test` in a real browser too.
