# Kid sewer game: handover

A single-page browser game that shows a child (about 7 to 12) what a sewer modeller does. The owner works on it in spare minutes.

## Story
- The child makes a storm over a small cartoon town. Water runs from the land into small pipes, then a big pipe, a tank, a pump and the treatment works. When the system is too full, it spills to the river, and the fish turn sad.
- A sewer modeller builds a computer copy of the pipes, tests storms on it before they happen, finds where it floods or spills, and tries fixes. The child does the same in the what-if lab: pick a storm (light, heavy, monster), pick fixes (extra tank, bigger pump), test, and read where it spills.
- This is about general sewer hydraulic modelling. It is not about any one project or about making models faster.

## Features, ranked
1. Storm scene: a rain slider, animated flow, a filling tank, a spill counter, and happy or sad fish. Pump switch and tap-to-learn labels.
2. What-if lab: one bucket model. Pick a storm and fixes, test on the computer copy, see a rain and tank-level chart and the spill.
3. Network numbers strip and pretend map: pretend round figures (manholes, pipes, km of pipe, tanks, pumps).
4. Place an extra tank to stop the spill (in the scene and in the lab).
5. A two-question quiz.

Later: sound, scores, a mobile layout, a time-step idea (why models check often during a storm) only if it can be told as general modelling.

## Technical approach
- Hand-drawn inline SVG only: clouds, houses, pipes, tank, pump, works, overflow gate, river, fish. No real network geometry.
- Flow is animated with CSS `stroke-dashoffset`, and one `requestAnimationFrame` loop updates the tank level and the spill.
- Bucket model: `lrun(storm, tankSize, pumpRate)` returns `{sp, pk, lv}` (spill, peak level, level curve), stepped finely. Tuned so the heavy storm spills with no fix and not with the extra tank; the monster storm still spills with every fix.
- One HTML file, under 25 KB, with no libraries, fonts, images or URLs.
- Self-test: `#test` in the URL runs `selftest()`: the scene, the pump switch, the lab (clicks storms and fixes, reads the result), the map counts and the quiz, then writes `PASS` or `FAIL: reason` into `<pre id="t">`.

## Rule
No real customer data in this repo: no network geometry, figures, names or IDs. Every number shown is pretend and labelled that way.

## State
Shipped: `dads-job.html` (about 27 KB), refocused on general sewer hydraulic modelling: storm scene, what-if lab, pretend numbers strip and map, extra tank, quiz. All figures are pretend round numbers.
Left: the file is over the 25 KB target; sound, scores and a mobile layout check are on the later list.
Caution: keep global names in the script distinct (a repaint flag and the quiz array once shared `Q`).
