# Kid sewer game: handover

A single-page browser game that shows a child (about 7 to 12) what a sewer modeller does. The owner works on it in spare minutes. The topic is general sewer hydraulic modelling, not any one project and not model speed.

## Story
- Section 1 (kept from the first game): the child makes a storm over a small cartoon town. Water runs from the land into small pipes, then a big pipe, a tank, a pump and the water cleaning works (round open tanks with a turning arm). When the system is too full, it spills to the river and the fish turn sad. An extra tank can stop the spill.
- A sewer modeller builds a computer copy of the pipes, tests storms on it before they happen, finds where it floods or spills, and tries fixes.

## Sections, ranked
1. Storm scene (built): rain slider, animated flow, filling tank, spill counter, pump switch, extra tank, tap-to-learn labels.
2. Test a storm on the computer copy (built): four manholes in a row. Pick a storm (light, heavy, monster) and run the test. Pipes turn green, yellow or red and a manhole floods. Change pipe sizes and test again. Fixing one pipe can move the flood downstream, and the monster storm floods whatever you do.
3. Proposed next: Build the computer copy. The child drops houses, pipes, a tank and a pump onto a small grid, and the page shows the nodes-and-links diagram a model is made of.
4. Proposed next: Pick the fix on a budget. Compare fixes (bigger pipe, tank, pump) with a pretend cost, and choose which storm to protect against.

Later: sound, scores, a mobile layout.

## Technical approach
- Hand-drawn inline SVG only. No real network geometry. One HTML file, under 25 KB, no libraries, fonts, images or URLs.
- Scene: CSS `stroke-dashoffset` flow and one `requestAnimationFrame` loop (`tick`, `draw`).
- Section 2: `net(storm, pipeSizes)` returns per-manhole flow, pipe capacity and flood. Steady peak flows, pretend units. Tuned so the heavy storm floods manhole 3, fixing pipe 3 moves the flood to manhole 4, fixing both clears it, and the monster storm still floods.
- Self-test: `#test` in the URL runs `selftest()` (scene, pump switch, works arms, section 2 maths and clicks) and writes `PASS` or `FAIL: reason` into `<pre id="t">`.
- Keep global names in the script distinct.

## Rule
No real customer data in this repo: no network geometry, figures, names or IDs. Every number shown is pretend and labelled that way.

## State
Shipped: `dads-job.html` (about 21 KB): section 1 with the redrawn works, and section 2 built from scratch. The speed-up lab, payoff card, numbers strip, map and quiz are deleted (still in git history).
Left: sections 3 and 4 above; sound, scores and a mobile layout check.
Caution: preview panes show a static copy, so run `#test` in a real browser too.
