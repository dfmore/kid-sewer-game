# Kid sewer game: handover

A single-page browser game that shows a child (about 7 to 12) what a sewer modeller does. The owner works on it in spare minutes.

## Story
- The child makes a storm over a small cartoon town. Water runs from the land into small pipes, then a big pipe, a tank, a pump and the treatment works. When the system is too full, it spills to the river, and the fish turn sad.
- Engineers test storms on a computer, years ahead, but the computer is slow. The child picks how the computer "thinks" (its time steps) and races three ways:
  - tiny steps: slow but right;
  - giant steps: fast, but the spill answer is wrong;
  - smart steps (small during the storm, big when it is dry): fast and right.
- The payoff: the parent's job is making that computer about 10 times faster while checking that the answer stays the same.

## Features, ranked
1. Storm scene: a rain slider, animated flow, a filling tank, a spill counter, and happy or sad fish.
2. Speed-up lab: one bucket model, stepped three ways. A wait bar shows each run, with each spill answer next to the true one and a tick or cross.
3. Payoff card: "a ten-year test went from days to about a day". Use pretend round numbers only.
4. Network numbers strip: pretend figures (manholes, pipes, km of pipe, tanks, pumps).
5. Place an extra tank to stop the spill.
6. A three-question quiz.

Later: sound, scores, a mobile layout.

## Technical approach
- Hand-drawn inline SVG only: clouds, houses, pipes, tank, pump, works, overflow gate, river, fish. No real network geometry.
- Flow is animated with CSS `stroke-dashoffset`, and one `requestAnimationFrame` loop updates the tank level and the spill.
- Bucket model: `run(stepRule)` returns `{spill, steps}`. The true answer is the tiny-step run, computed at load. Tune the storm so giant steps miss the peak.
- One HTML file, under 25 KB, with no libraries, fonts, images or URLs.
- Self-test: `#test` in the URL drives the slider and all three step choices. It asserts that smart steps match the true answer and giant steps don't, then writes `PASS` or `FAIL: reason` into `<pre id="t">`.

## Rule
No real customer data in this repo: no network geometry, figures, names or IDs. Every number shown is pretend and labelled that way.

## State
Shipped: `dads-job.html` (about 27 KB) with ranked features 1 to 6: storm scene with pump switch and tap-to-learn, speed-up lab with race, payoff card, pretend numbers strip and map, extra tank, quiz. Every figure is pretend round numbers. `#test` runs `selftest()` and writes PASS or FAIL into `<pre id=t>`.
Left: the file is over the 25 KB target; sound, scores and a mobile layout check are on the later list.
Caution: the repaint flag and the quiz array once shared the name `Q`; keep global names distinct.
