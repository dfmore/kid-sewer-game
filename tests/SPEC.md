> The build spec that `tests/gate.js` was written from (stages 1 to 4). The page and `tests/gate.js` were changed after it, in the fix round. Where they differ from this spec, the page and the gate are right. The owner has since dropped two rules of section 0: the page no longer needs to be one self-contained file, and the code no longer needs the dense ES5 style. The orchestrator of section 0 no longer exists.

# Build spec: "What my dad does" becomes a game

Game file: `dads-job.html`. Bake tool: `tools/bake.js`. Owner notes: `HANDOVER.md`.

The owner asked: make the game better for a child of 7 to 12 who plays once for about 30 minutes. Mostly playable improvements. Impressive but simple. Sound with a mute button. All of this was approved: goals and stars with a finish screen, a new job "Build the computer copy", a new job "Pick the fix on a budget", and polish of what exists.

## 0. Rules for every stage

**Must hold (owner).** Played on a phone from a link, in Chrome and Safari, touch only. At 360, 375 and 430 px wide: no sideways scroll at any moment, every tap target at least 44 by 44 px on screen, every text inside a drawing at least 11 px on screen, the storm picture stays pinned while the job 1 controls scroll. Every number is pretend. No real names, places or data.


**Safari.** Only Chromium is installed here, so nothing can be checked in Safari. Use only long-supported features: no CSS `:has()`, no `gap` on inline elements, no CSS geometry properties (`cx`, `cy`, `d`) in transitions (move things with `transform`), `-webkit-` prefix where the file already uses one. WebAudio only through the frame helpers.

**Rest.** When the child does nothing, nothing may run: no `requestAnimationFrame` loop, no timer loop, and no endless animation inside a picture. Only the pulse of the next control may go on. A reward animation (moving dashes on a finished copy, a ride on the map) runs for a few seconds and stops. Gate check G measures this on job 1. Each stage makes G measure its own jobs at rest too.

**Arrows.** Use `→` and `←` in button texts, never `▶` or `◀` (iOS can draw those as emoji).

**Words.** The reader is 7. Short sentences. Say "my dad", never "Dad" alone. No decimals anywhere. Whole numbers only. Say "pretend" where money appears ("coins" are drawn as coins and the page tag says "All pretend"). Use one word for one thing: tank, pump, works, manhole, pipe, spill door, flood (from a manhole), spill (into the river).


**Check after every change.**
1. `node tools/bake.js` (when drawing code changed), then
2. `node tests/gate.js` (see section 9). Also load `dads-job.html#test` in Playwright at 360x640, 375x740 and 430x932 (mobile, touch) and expect `PASS` in `#t` with no console error.
3. Look at your own screenshots at 360 px. A check that passes is not proof that it looks right.

**Never weaken a check to make it pass.** Change a check only when it contradicts this spec, and report each such change.

**Report.** End with: what you changed (by area), the output of the last check run, each place where you left the spec and why, and what is not done or not verified. Mark what you inferred.

## 1. The frame (stage 1)

### 1.1 Page structure

```html
<body><main>
<h1>What my dad does <span class=tag>All pretend</span></h1>
<p id=nj>(the no-script banner, as today)</p>
<p id=in>My dad is a sewer modeller.<span class=jo> Do his 5 jobs and win 15 stars.</span></p>
<div id=bar class=jo><b id=tot>★ 0/15</b><span id=say aria-live=polite></span><button id=nxb hidden></button><button id=mu aria-label="Sound" aria-pressed=true>🔊</button></div>
<section id=j1>...</section>   job 1, the storm scene
<section id=j2>...</section>   job 2, build the copy (new)
<section id=j3>...</section>   jobs 3 and 4 share this section and its picture
<section id=j5>...</section>   job 5, the town map
<section id=j6 class=jo hidden>...</section>   the finish
<div id=nav class="row jo"><button id=bk>← Back</button><button id=nx>Next job →</button></div>
<pre id=t></pre>
</main>
```

- Each job heading: `<h2>Job 1 of 5: Make a storm<i class=st id=st1></i></h2>` (ids `st1`, `st2`, `st3`, `st5`). The shared section: `<h2><span id=h3>Job 3 of 5: Test a storm</span><i class=st id=st3></i></h2>`; its text is set when job 3 or 4 opens (`'Job '+JOB+' of 5: '+JN[JOB-1]`).
- Each job has one green "what you found out" line right under its picture: `<p class="fo jo" id=fo1 hidden></p>` (ids `fo1`, `fo2`, `fo3`, `fo5`). `star()` fills and shows it.
- With scripts on, one job shows at a time (`go(j)` sets `hidden`). With scripts off, sections 1, 2, 3 and 5 all show, stacked, as pictures with one caption each (section 8).
- Add `[hidden]{display:none!important}` (today `.row{display:flex}` beats `hidden`).

### 1.2 Frame code

This came from a reference file `frame.js`, now merged into the page. It defined: `TEST`, `later`, the sound helpers (`au`, `tone`, `hiss`, `rain`, `SFX`, `sfx`), `GO` (the 15 goals with their exact sentences, lessons and hints), `JN`, `SEC`, `GOT`, `TRY`, `JOB`, `WAIT`, `PH`, `EN`, `PU`, `cur`, `stars`, `bar`, `star`, `miss`, `act`, `go`, and the handlers of `#bk`, `#nx`, `#nxb`, `#mu`. These names are the contract between stages: keep them. `go(1)` runs at the very end of the script.

How it behaves:
- The bar shows the first goal of this job that is not won. After two misses it shows `Hint: ...` instead.
- `star(k)` plays the star sound, fills a star in the heading and the count, and shows the lesson in the job's `fo` line. In jobs 1, 3 and 5 the bar then shows the next goal at once. In jobs 2 and 4 (one star per level) the bar's sentence gives way to a wide pulsing button "You won a star! Next →", which loads the next level through `EN[JOB]()`. When a job has no goal left, the button reads "All stars here! Next job →".
- Stars may be won out of order. A star is won when its condition is met, whatever goal the bar shows.
- `miss()` counts a try that did not win the goal on show.
- `act()` is called when the child starts something new (a storm, a test, a flush, a join): it puts the last lesson line away.
- `PU[job](k)` returns the id of the HTML control that should pulse for goal `k` (or `''`). `bar()` moves the `pu` class. Call `bar()` when the answer may have changed.
- `EN[job]()` sets a job up when it opens, and loads the next level after "Next".
- Back and Next under the page are never locked. Job 5's Next reads "Finish →" and opens the finish (job 6).
- `later(f,ms)` is `setTimeout`, but runs `f` at once in test mode. Use it for every timed step so the self-test can drive the game with no waiting. In test mode the sound helpers do nothing.

### 1.3 Bar and shared CSS

- `#bar`: pinned (`position:sticky;top:0;z-index:3`), exactly 64 px tall at every width, dark blue `#1d4e89`, white text, `display:flex;align-items:center;gap:8px`. `#tot` 19 px bold, no wrap. `#say`: `flex:1`, 15 px, bold, line-height 1.25, at most two lines (every sentence and hint must fit two lines at 360 px: checked by the gate). `#nxb`: `flex:1`, orange, 15 px. `#mu`: 48 by 48 px, white.
- `.pu` pulse (as built in stage 1): must not grow the box (a scaled full-width button makes sideways scroll). The glow is drawn by `.pu::after` (a fixed `box-shadow` ring, only its `opacity` animates, because an animated `box-shadow` costs too much on a phone). `.pu` sets `position:relative`. So a pulse target must be an HTML element that can hold a pseudo-element (button, label, summary): not an input, not an SVG node, and not a box that clips its overflow. A disabled button shows no glow.
- `.st`: `float:right;font-style:normal;letter-spacing:3px`.
- `.fo`: light green box (`#eaffe8`, 2 px border `#157a41`), 15 px text.
- `.big`: full-width main action button, 22 px text, at least 52 px tall.
- `.tz`: class for every tap zone inside an SVG (dots, lids, pipe zones, tank zones). `.tz{cursor:pointer}`; the gate measures each `.tz` at 44 by 44 px or more.
- `html.js .nj{display:none}`: captions that show only when scripts are off (section 8).
- `@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`.
- `details>summary`: looks like a pale button, at least 44 px tall.
- Colours with enough contrast (4.5 to 1 or better against their background): `.ok` text `#157a41`, `.no` text `#b3261e`, the "Floods!" text in the pipe picture, white labels on the two rivers get a dark outline (`stroke="#243" stroke-width=4 paint-order=stroke`).
- The intro `#in` hides on jobs 2 to 6 (the frame does it).

## 2. Job 1: Make a storm (stage 1)

Goals 1 to 3 (`GO[0..2]`). What changes, top to bottom:

```html
<section id=j1><h2>Job 1 of 5: Make a storm<i class=st id=st1></i></h2>
<div id=pin>
<svg id=sc ...>...</svg>
<p class="fo jo" id=fo1 hidden></p>
<p id=ms class=jo role=status></p>
</div>
<p class=nj>(caption, section 8)</p>
<div class=jo>
<label for=r id=rl>Rain: <b id=rv>6</b> out of 10</label><input type=range id=r min=1 max=10 value=6 aria-label="How hard it rains">
<button id=go class=big>Make it rain</button>
<div class=row><span>Spills into the river: <b id=sc2>0</b></span><span>Tank: <b id=lv>0%</b> full</span></div>
<div class=row><button id=xt hidden>Dig an extra tank</button><small id=xn></small><button id=pw hidden aria-pressed=true>Pump is on: tap to turn off</button></div>
<details id=we><summary>What is everything?</summary><div id=tp class=row></div></details>
</div></section>
```

1. **Pinned unit.** On phones (the existing `max-width:560px` block) `#pin` is pinned under the bar (`position:sticky;top:64px;z-index:2;background:#fff`), not `#sc` alone. So the picture and its talk line stay in view together.
2. **Talk line `#ms`** (15 px, room for three lines so the page does not jump). It shows, in this order of priority: the lesson (`#fo1`, when shown, hides `#ms`: `#fo1:not([hidden])+#ms{display:none}`), an explanation of a tapped part for 6 seconds, else the live sentence from `msg()`. A new storm puts lesson and explanation away (`act()`).
3. **Tap a part** (picture or a chip in "What is everything?") puts its explanation in the talk line, so it is never hidden behind the pinned picture. `#ex` goes. Shorten every `data-e` text to at most 115 characters, in words for a 7-year-old (keep the facts). A tap on the fish also plays `sfx('fish')` and starts its text with "Blub! ".
4. **Make it rain** is the one big button. States: "Make it rain" (enabled); while raining: disabled, "It is raining..."; after the rain while the pump is emptying the tank: disabled, "Emptying the tank..."; with the pump off it is enabled whenever it is not raining. Remove "Start again", the slider-locked note `#lk` and the "Try rain 9 first" paragraph.
5. **Fair, faster storms.** The rain level is read once when the storm starts and kept in `S` (not read live from the slider). Game time runs 4 times real time while it rains and 12 times after the rain (the tank empties and the river clears faster). `draw()` keeps the label `#rv` equal to the slider value.
6. **Extra tank.** `cap()` becomes 200 with the extra tank (two equal tanks hold double). `#xt` appears once star 2 is won. While it cannot be used (rain, or water in the tank) it is disabled and `#xn` says "Wait for the tank to empty." The undug tank must not answer taps (`pointer-events:none` while `opacity` is 0).
7. **Pump switch** `#pw` appears only after star 3, as a dare with no star. Its behaviour stays as today.
8. **Stars.** Star 1 (`star(0)`): a storm ends (`S.st` reaches 0). Star 2 (`star(1)`): `S.spilling` turns true. Star 3 (`star(2)`): a storm ends with the extra tank dug, rain 9 or 10, and no spill during that storm. At the end of a storm that did not win the goal on show, call `miss()`.
9. **Pulse** (`PU[1]`): goal 1: `go`. Goal 2: `rl` while the slider is under 9, then `go`. Goal 3: `xt` until the tank is dug, then `rl` while the slider is under 9, then `go`. The slider's `oninput` calls `bar()`.
10. **`msg()` fix.** In gentle rain say "the tank stays empty" only when it is empty; when it holds water say "Gentle rain. The pump keeps up and the tank is emptying."
11. **Slider.** `touch-action:pan-y` (today `none` blocks page scroll over it).
12. **Sound.** `rain(S.rr/25)`-like loudness when a storm starts (louder with more rain, at most about 0.4), `rain(0)` when the rain stops or the child leaves job 1. `sfx('thunder')` at the start of a storm of rain 9 or 10. `sfx('spill')` when a spill starts.
13. **Angry cloud.** At rain 9 and 10 the cloud shows two eyes and angry eyebrows (a small group inside `#cl`, shown only then).
14. **Bigger tank.** The tank is the gauge of this job and is 22 by 26 px on a phone today. Make the picture 40 units taller and the tank 110 units tall:
    - `viewBox="0 0 860 370"`. Sky rect height 370. Grass `y=120 height=250`. Soil `y=205 height=125`. River `y=330 height=40`.
    - Tank and extra tank: rects `y=200 height=110`; water rects start at `y=310`; `draw()` uses `h=110*f` and `y=310-h`.
    - Spill door `y=310`. Spill pipe and `#so`: `M460 322V348`. `#sd`: `M455 351V367M466 349V367`.
    - `#dt` `y=330`. Clean water pipe and `#fd`: `M816 258V340`. `#od`: `M811 343V367M822 341V367`.
    - Fish: wrap the fish group in `<g transform="translate(0 40)">`.
    - Labels: "spill door →" `y=325`, "river" `y=358`.
    - Check the result in a screenshot at 360 px: nothing overlaps, the fish is in the river, the spill pours into the river.
15. **Idle cost.** Today the page draws every frame and runs nine dash animations for ever. Make the loop tick and draw only while job 1 is on show and something moves (`S.st>0`, or `S.dirt>0`, or water in the tank with the pump on); handlers call `draw()` themselves. While idle, pause every animation in the picture (`#sc.idle *{animation-play-state:paused!important}`).
16. **Self-test.** Keep every check that still applies, and change the ones this spec changes (no `#rs`; `#pw` is hidden until star 3, so measure its height after showing it; the cap of 200). Add: a storm at rain 6 wins star 1 only; rain 10 wins star 2; the dig button shows after star 2; extra tank and rain 10 win star 3; the talk line shows the lesson, then the live sentence again after the next storm starts; `rules()` passes (section 8.3).

## 2b. Job 1 follow-ups (stage 1b)

Stage 1 is built and its gate is green. These changes were decided from its screenshots and its report. They are small. Change nothing else in job 1.

1. **Stars at a first-storm spill.** A child who slides to 9 or 10 before the first storm won star 2 at the spill and star 1 two seconds later, and the star 1 lesson covered the spill lesson before it could be read. Now the spill wins both at once, star 1 first, so the spill lesson stays: in `play()`, `if(S.spilling&&!sp){sfx('spill');star(0);star(1)}`. The end of that storm then changes nothing and counts no miss.
2. **The dig button on the first screen.** Move the row with `#xt`, `#xn` and `#pw` to sit right under `#go`, above the row with the spill count and the tank percent. Give that row the id `xr` and keep it hidden until star 2 (`$('xr').hidden=!GOT[1]`), so that it takes no room before. Must hold at 360x640 with the star 2 lesson on show and the page at the top: the whole of `#xt` is on the screen.
3. **No jump under the picture.** The lesson box was taller than the talk line, so the controls moved 16 to 36 px each time one took the place of the other, also under a finger. Give both the same height: `#ms,#fo1{min-height:5.12em}` (both are 15 px text, and `.fo` has `box-sizing:border-box`). Every job 1 lesson must fit three lines at 360 px. So the star 3 lesson becomes: "The fish are safe! But you flooded the river first. My dad tests storms on a computer copy instead." (change `GO[2][2]` in the game file and in frame.js). Must hold at 360, 375 and 430: the top of `#go` is at the same place with the talk line, with each of the three lessons, and with the longest part explanation on show.
4. **Time to read.** A tapped part's words stay for 2 seconds plus 1 second for each 10 letters, not for 6 seconds: in `tell()`, `XU=Date.now()+2000+100*XE.length;draw();later(draw,XU-Date.now()+100)`. Correct the comment.
5. **A clean river before the next storm.** A quick child started the next storm while the river was still brown, so the fish stayed grey through a storm that spilled nothing, and then the lesson said the fish are safe. Now "Make it rain" also waits for the river: in `draw()`, `$('go').disabled=S.st>0||on||S.dirt>0`, and the button text is `'River clearing...'` in that state (after "It is raining..." and "Emptying the tank..." in the order of priority). The click handler returns early in the same state. The storm maths and the speed of clearing do not change. Self-test: after a storm that spilled, the button stays disabled while `S.dirt>0`, and it is enabled once the river is clear and the tank is empty.
6. **Room for the glow in the bar.** The glow of the wide bar button touched the star count and the sound button: `#nxb{margin:0 7px}`. Its three texts must still fit two lines at 360 px, and the bar stays 64 px.
7. **Arrows.** Replace every `▶` by `→` and every `◀` by `←` in the page (the bar button, Back and Next), per section 0.

Make the gate match. Its robot child must wait for "Make it rain" to be enabled (it may now read "River clearing..." for up to 5 seconds). Any check that reads an arrow or the old star 3 lesson must read the new text. Add gate checks for items 2 and 3 (measured, at the sizes named) and a robot path for item 1 (a fresh page, rain 10 first: the count goes from 0 to 2 at the spill, the spill lesson is still on show when the storm has ended, and the bar shows goal 3). Never weaken a check.

## 3. Jobs 3 and 4: one pipe-line widget (stage 2)

Section `j3` serves job 3 (level 0, goals 7 to 9, `GO[6..8]`) and job 4 (levels 1 to 4, goals 10 to 13, `GO[9..12]`).

```html
<section id=j3><h2><span id=h3>Job 3 of 5: Test a storm</span><i class=st id=st3></i></h2>
<svg id=nt viewBox="0 0 540 300" role=img aria-label="..."><!--bake:nt-->...<!--/bake:nt--></svg>
<p class="fo jo" id=fo3 hidden></p>
<p class=nj>(caption, section 8)</p>
<div class=jo>
<p id=nres role=status></p>
<p id=nco></p>
<div class=row id=nst></div>
<button id=ntest class=big>Test the storm</button>
<p id=nlg></p>
</div></section>
```

### 3.1 Data and maths

```js
var NSZ=[['small',6],['medium',10],['big',16]],NST=[['Light storm',.5],['Heavy storm',1],['Monster storm',2]],
/* levels: n name, q water from each house, ps start sizes, st storms offered (the first is picked), b coins, tk tanks allowed, pu the last link is a pump */
LV=[{n:'Drip Road',q:[3,3,4,3],ps:[1,1,0,1],st:[1,0,2]},
{n:'Soggy Lane',q:[4,4,2,2],ps:[1,0,2,2],st:[1],b:2},
{n:'Drip Road',q:[3,3,4,3],ps:[1,1,0,1],st:[1],b:3,tk:1},
{n:'Plop Hill',q:[5,3,3,2],ps:[1,0,1,1],st:[1],b:5,tk:1,pu:1},
{n:'Splash Street',q:[2,5,2,5],ps:[0,0,0,1],st:[2,1],b:7,tk:1,pu:1}],li=0,PS=[],TK=[],NK=1,NF=-2;
function net(s,ps,q,tk){var inn=0,o=[],i,f,c,t;for(i=0;i<4;i++){f=inn+q[i]*s;c=NSZ[ps[i]][1];t=tk&&tk[i]?Math.min(4,Math.max(0,f-c)):0;o.push({f:f,c:c,t:t,fl:Math.max(0,f-c-t)});inn=Math.min(c,f)}return o}
function ncost(){var L=LV[li],c=0,i;for(i=0;i<4;i++)c+=(PS[i]-L.ps[i])*(L.pu&&i==3?1:2)+(TK[i]?3:0);return c}
```

- The Monster storm is 2 times the Heavy storm (today 1.6), so every flood in job 4 is a whole number.
- A tank at manhole `i` holds up to 4 buckets that pipe `i` cannot take. It does not change what the pipe passes on.
- Prices: one pipe size up 2 coins, one pump size up 1 coin, a tank 3 coins. Cost is worked out from the current state, so undo is free.

Proved numbers (the self-test must prove them again with a brute-force search over every state: each link from its start size up to big, each tank on or off where allowed):

| Level | Start flood (Heavy) | Cheapest dry plan (Heavy) | Coins |
|---|---|---|---|
| 1 Soggy Lane | manhole 2 by 2 | 2: pipe 2 to medium | 2 |
| 2 Drip Road | manhole 3 by 4 | 3: tank at 3 (pipes alone cost 4) | 3 |
| 3 Plop Hill | manhole 2 by 2, manhole 4 by 1 | 4: pump to big and tank at 2 | 5 |
| 4 Splash Street | 1, 2 and 1 at manholes 2, 3, 4 | 5: pipes 2 and 3 to medium, pump to big | 7 |

Level 4 Monster: 18 buckets at the start (8, 4, 6 at manholes 2, 3, 4); the cheapest dry plan costs 14; the least flood within 7 coins is 4. Job 3 street: Heavy floods manhole 3; pipe 3 to medium moves the flood to manhole 4; pipe 3 medium and pipe 4 big is dry; Light does not flood at the start sizes (it floods by half a bucket in the 27 settings where pipe 4 is small, which is why job 3 shows no flood numbers); Monster floods in all 81 size settings (all big floods manholes 3 and 4 by 4 and 6).

### 3.2 Picture (`ndraw(o,n)`, canvas 540 by 300)

`ndraw(o,n)` draws the level as a side view and shows test results for the first `n` pipes (`ndraw(null)` is untested, all pipes grey). It must stay pure string building that ends in `$('nt').innerHTML=s`, because `tools/bake.js` runs it outside a browser.

- Sky to about y 94, ground below. The street name `L.n` as a sign at the top left.
- Four manholes 130 apart (x about 30, 160, 290, 420). A house stands at each; draw its height from `q` (more water, bigger house).
- Pipe `i` runs from manhole `i` to the next (the last ends at "works →"). Thickness by size (about 10, 18, 28). Colour: grey when untested; **red only when manhole `i` floods** (`fl>0`); yellow when the pipe is full or nearly full (`f/c>=.7`); else green. Under each pipe: its size word, and "pipe 1" to "pipe 4". When `L.pu`, the last link is a pump: a pump symbol on it and the word "pump".
- A flooding manhole shows a brown puddle on the surface and "Floods!".
- Where tanks are allowed (`L.tk`), each manhole has a dotted box between the surface and the pipe with the word "tank"; a dug tank is a solid box that shows how full it is after a test (`o[i].t/4`).
- Text in the picture: font-size 20 or more (11.8 px at 360).
- Tap zones (class `tz`, transparent rects on top, `data-p=i` on pipes and `data-t=i` on tank boxes): each pipe's zone is about 130 by 110 units, each tank zone about 108 by 80 units. Both must measure 44 by 44 px or more at 360 px wide.

### 3.3 Play

- **Tap a pipe**: one size bigger. Job 3: after big comes small. Job 4: after big comes its start size (a pipe that starts big stays big). **Tap a dotted box** (job 4, where allowed): dig the tank or fill it in. Each change that costs or grows something plays `sfx('step')`. Any change clears the test result (grey pipes) and updates the coins. No pipe buttons outside the picture.
- **Storm buttons** `#nst0..2` (Light, Heavy, Monster): only the storms in `L.st` show; the row hides when there is one. The picked one has a dark outline and `aria-pressed`. Picking a storm clears the result.
- **Test the storm** (`#ntest`): `act()`, then the test plays down the line: each 250 ms the next pipe takes its colour with a note (`sfx('note',[0,2,3,5][i])`), a flooding manhole gets its puddle and `sfx('spill')`. Then the verdict, `sfx('dry')` when nothing floods, and the stars. Taps are ignored while it plays. Use `later()`.
- **When a job 4 level opens** its flood is on show at once (drawn as tested, no sound, no miss).
- **Coins** `#nco` (job 4 only): one coin disc for each coin of the level, spent ones faded, and "Spent 2 of 3 coins". Over budget: red, "Spent 4 of 3 coins: too many!". It updates on every tap, before the test.
- **Legend** `#nlg`: job 3: "Green: room. Yellow: nearly full. Red: flooding. Tap a pipe to change its size." Job 4: "Bigger pipe: 2 coins." plus " Tank: 3 coins." where tanks are allowed, plus " Stronger pump: 1 coin." where there is a pump.
- **Opening text** in `#nres`: job 3: "This is Drip Road in the computer copy. Test a storm on it." Job 4: "A Heavy storm floods Soggy Lane. Fix it with 2 coins, then test." (level 4: "A Monster storm floods Splash Street by 18 buckets.").

**Verdict** (bold, green `.ok` for a win or a dry job 3 test, else red `.no`), then one plain sentence of advice. `o` is the result, `f` the first flooding manhole, `tot` the buckets of flood in all, `c` the cost, `b` the coins:

| Case | Verdict | Advice |
|---|---|---|
| Job 3, dry, the last test of this storm flooded | No floods! Every pipe copes with this storm. | Your fix worked! This is what a modeller looks for. |
| Job 3, dry, otherwise | same | This storm is no problem for these pipes. |
| Job 3, floods, the last test of this storm flooded further up the line | Manhole 4 floods! | You fixed manhole 3, but the flood moved along to manhole 4. A modeller checks the whole line. |
| Job 3, floods, Monster, all pipes big | Manholes 3 and 4 flood! | Even the biggest pipes cannot beat a Monster storm. |
| Job 3, floods, Monster, otherwise | Manholes ... flood! | Try bigger pipes. Can anything stop a Monster storm? |
| Job 3, floods, otherwise | Manhole 3 floods! | Find the red pipe and tap it to make it bigger. Then test again. |
| Job 4, dry, `c<=b` | No floods, and you spent 2 of 2 coins! | (level 4, Heavy:) The Monster storm would still flood here by 12 buckets. |
| Job 4, dry, `c>b` | No floods, but that costs 4 coins. Drip Road has 3. | Find a cheaper way. |
| Job 4, floods, Monster, `tot<=4` and `c<=7` | It still floods: 4 buckets in all. | Only 4 buckets! That is the best anyone can do with 7 coins. |
| Job 4, floods, Monster, otherwise | It still floods: 18 buckets in all. | Stopping the Monster storm here costs 14 coins. Splash Street has 7. Try the Heavy storm. |
| Job 4, floods, `c>b` | It still floods: 1 bucket in all. | And that costs 6 coins. Plop Hill has 5. |
| Job 4, floods, otherwise | It still floods: 2 buckets in all. | Tap a red pipe to make it bigger, or dig a tank. Then test again. (no "or dig a tank" where tanks are not allowed) |

"The last test of this storm" is kept in `NF` (-2 before any test, reset when the storm or the level changes). This fixes today's bug: "Your fix worked!" shows when nothing was fixed. Write "1 bucket", "2 buckets".

**Stars.** Job 3: any test that floods wins `star(6)`; a Heavy test with no flood wins `star(7)`; a Monster test with all four pipes big wins `star(8)`. Job 4: a Heavy test with no flood and `c<=b` wins `star(8+li)`. After a test, if the goal that was on show is still not won, call `miss()`.

**Opening.** `EN[3]`: level 0. `EN[4]`: the level of the first job 4 goal not won (level 4 when all are won, for free play). Both set the heading `#h3`, reset `STEP=0`, and load the level (`nload()`).

**Pulse.** `PU[3]`/`PU[4]`: `ntest` when the picture is untested or (goal 7) nothing was tested yet; goal 9 with all pipes big and Monster not picked: `nst2`; level 4 after a Monster test: `nst1`.

### 3.4 Self-test additions

The maths facts of 3.1 with the solver; `ncost()`; through the real handlers: goals 7, 8, 9 are won by the steps their sentences say (and "Your fix worked!" does not show when a dry test follows a dry test); each job 4 level is won by its cheapest plan and not by an over-budget plan; level 2 with two bigger pipes says "costs 4 coins"; level 4 Monster says "costs 14 coins"; `rules()` in jobs 3 and 4 with tanks on show. Update `tools/bake.js` (its markers and its call) and the `BK` check so the baked `nt` picture is level 0 untested.

## 4. Job 2: Build the computer copy (stage 3)

Goals 4 to 6 (`GO[3..5]`), one level each.

```html
<section id=j2><h2>Job 2 of 5: Build the copy<i class=st id=st2></i></h2>
<p class=sm id=bcap>The real street: Drip Road</p>
<svg id=br viewBox="0 0 310 116" role=img aria-label="..."><!--bake:br-->...<!--/bake:br--></svg>
<p class=sm>The computer copy</p>
<svg id=bc viewBox="0 0 310 116" role=img aria-label="..."><!--bake:bc-->...<!--/bake:bc--></svg>
<p class="fo jo" id=fo2 hidden></p>
<p class=nj>(caption, section 8)</p>
<div class=jo><p id=bms role=status></p><button id=btest class=big hidden>Test the copy</button></div></section>
```

### 4.1 Data

```js
/* build levels: n nodes [column,row,kind] (h house manhole, t tank, w works), l links [from,to,'p' when it is the pump], lid: lids start shut, pre: links already in the copy */
var BL=[{c:'The real street: Drip Road',lid:1,n:[[0,0,'h'],[1,0,'h'],[2,0,'h'],[3,0,'h'],[4,0,'w']],l:[[0,1],[1,2],[2,3],[3,4]]},
{c:'The real town: Puddlewick',n:[[0,0,'h'],[1,0,'h'],[2,0,'h'],[3,0,'t'],[4,0,'w'],[1,1,'h'],[2,1,'h']],l:[[0,1],[1,2],[2,3],[3,4,'p'],[5,6],[6,2]]},
{c:'The real town',pre:[0,2,3,4,5,6,7],n:[[0,0,'h'],[1,0,'h'],[2,0,'h'],[0,1,'h'],[1,1,'h'],[2,1,'h'],[3,1,'t'],[4,1,'w'],[1,2,'h'],[2,2,'h']],l:[[0,1],[1,2],[2,5],[3,4],[4,5],[5,6],[6,7,'p'],[8,9],[9,5]]}];
```

Geometry: node `[c,r]` sits at `x=35+60*c`, `y=34+50*r`; picture height `50*maxRow+66`; both pictures use the same positions, so each dot is straight under its manhole. The top picture is the pretend place seen from above on green (houses beside their manholes, brown pipes, a tank symbol, a round works, a pump symbol on a `p` link, labels "tank", "pump", "works" at font-size 12). The bottom picture is the "computer": dark blue `#0b2545`, a white dot for each node (tank and works keep small symbols), light blue lines for the links made. Tap circles are class `tz`, radius 23 (47 px at 360), with `data-i` (dots) or `data-l` (lids).

Write the drawing as one function that builds both strings and sets `$('br').innerHTML` and `$('bc').innerHTML` (it may also set the two `viewBox` attributes), so `tools/bake.js` can run it.

### 4.2 Play

- **Level 1, lids.** The street shows four shut manhole lids and no pipes; the copy shows only the works dot. Tapping a lid opens it (`sfx('step')`): the lid slides aside, the pipe that leaves that manhole shows in the street, and its dot appears in the copy. First lid: `#bms` says "Clank! Under each lid is a manhole: a way down to the pipes." Then "Lids open: 2 of 4." When all four are open: `PH=1` (the bar says to join the dots).
- **Joining dots** (all levels). The rule below is proved: a child who taps pairs and a child who taps along a chain both finish every level, with no pipe left out and no unfair buzz.

```js
/* bsel the lit dot (-1 none), bfr 1 when the lit dot was picked on purpose, BD the links made */
function btap(i){var L=BL[bi],k,h=-1;
 if(bsel<0){bsel=i;bfr=1;return 'sel'}if(bsel==i)return 'sel';
 for(k=0;k<L.l.length;k++)if(L.l[k][0]==bsel&&L.l[k][1]==i||L.l[k][1]==bsel&&L.l[k][0]==i)h=k;
 if(h>=0){k=BD[h]?'move':'link';BD[h]=1;bsel=i;bfr=0;return k}
 k=bfr&&Math.abs(L.n[bsel][0]-L.n[i][0])+Math.abs(L.n[bsel][1]-L.n[i][1])==1?'buzz':'move';bsel=i;bfr=1;return k}
```

  The lit dot has an orange ring. `link`: the line pops in, `sfx('step')`, `#bms` says "Pipes copied: 2 of 6." `buzz`: a red dashed line between the two dots for half a second, `sfx('bad')`, `#bms` says "No pipe between those two. Look at the real street.", and `miss()`. Call `act()` on a tap.
- **Levels 1 and 2 end** when every link is made: the dashes of running water flow along the pipes in both pictures, `#bms` says "The copy matches!", and `star(3)` or `star(4)`.
- **Level 3, the rushed copy.** The copy starts with 7 of its 9 links (`pre`); links `[1,2]` and `[9,5]` are missing. The button "Test the copy" shows. A test counts the houses whose water can reach the tank through the links made: the real town has 8; the copy has 4, then 6, then 8. After a test each house dot in the copy turns green when its water reaches the tank, and red when it is cut off. Not the same: `sfx('bad')`, `#bms` says "Real town: water from 8 houses reaches the tank. Copy: 4. Not the same!", `PH=1`, `miss()`. The same: `sfx('dry')`, "Real town: 8 houses. Copy: 8. The same! Now my dad can trust his copy.", and `star(5)`.
- **Opening.** `EN[2]` loads the level of the first job 2 goal not won (level 3 again when all are won), resets `STEP=0`, sets `#bcap` to the level's caption `c`.
- **Pulse.** `PU[2]`: `btest` on level 3 before the first test, and again when all 9 links are made.

### 4.3 Baked picture and self-test

For scripts-off the two pictures are saved as level 2 (Puddlewick) complete, nothing lit. Add both to `tools/bake.js` and to the `BK` check. Self-test: every level is one tree that reaches the works (each node has exactly one way down); the dot rule (pairs and chains finish each level with no buzz; a picked dot then a neighbour with no pipe buzzes); through the real handlers: lids then joins win star 4, joins win star 5, the level 3 tests say 4, 6 and 8 and win star 6; `rules()` on each level.

## 5. Job 5: The whole town (stage 4)

Goals 14 and 15 (`GO[13..14]`).

```html
<section id=j5><h2>Job 5 of 5: The whole town<i class=st id=st5></i></h2>
<svg id=nw ...><!--bake:nw-->...<!--/bake:nw--></svg>
<p class="fo jo" id=fo5 hidden></p>
<p class=nj>(caption, section 8)</p>
<p class=jo id=nwe role=status>Tap anywhere on the map to flush a toilet there.</p>
<details class=jo><summary>What is everything?</summary><div class=row id=nwl></div></details>
<p id=nws><!--bake:nws-->...<!--/bake:nws--></p></section>
```

- **A tap anywhere on the map flushes** from the nearest manhole (`near(x,y)` on the tap point in picture units, worked out from `getBoundingClientRect()`). `act()`, `sfx('flush')`, an orange line is drawn along the pipes from that manhole to the works, and an orange dot rides it pipe by pipe (about 90 ms a pipe, `sfx('tick')` each, moved with `transform` and a CSS transition, stepped with `later()`). `#nwe` counts up while it rides. At the end: "Your flush went through 17 pipes to the works." (20: "20 pipes! That is the longest ride in town."). Taps are ignored during a ride. Draw the ride in its own group at the end of the map (an empty `<g id=nwr>` in `nwBuild()`, so it is part of the baked picture).
- **Stars.** The first finished flush wins `star(13)`. A ride of 15 pipes or more wins `star(14)` (43 of the 138 manholes give one; the longest is 20). A shorter ride while goal 15 is on show is a `miss()`.
- The six part buttons move into the closed "What is everything?" and work as today (`nwPick`). A tap on the map no longer picks a part; a flush clears any highlight.
- Remove the old intro paragraph (the caption of section 8 replaces it for scripts-off).
- Self-test: keep the map checks; add: a flush from the deepest manhole counts 20 and wins both stars; from a manhole next to the works it wins star 14 only; the ride line has as many segments as the count; `rules()`.

## 6. The finish (stage 4)

```html
<section id=j6 class=jo hidden><h2>You did my dad's job!</h2>
<svg id=ff viewBox="0 0 200 90" role=img aria-label="A happy fish with a crown">...</svg>
<p id=fs></p>
<p id=fr></p>
<p><b>What my dad does all day</b></p>
<div id=fl></div>
<p>Now ask my dad: has your copy ever been wrong?</p>
<p><b>Extra hard.</b> Find the flush that rides 20 pipes. On Splash Street, get the Monster flood down to 4 buckets with 7 coins.</p>
<div class=row><button id=fm>Get the missing stars</button><button id=fa>Play again</button></div></section>
```

- `EN[6]`: `sfx('fin')`; `#fs` shows 15 stars that light one by one (120 ms apart, a soft note each) for the stars won; `#fr` gives the rank: 0 to 5 stars "Puddle Spotter", 6 to 10 "Pipe Tester", 11 to 14 "Flood Fixer", 15 "Chief Modeller of Puddlewick" ("You are a Pipe Tester! 8 of 15 stars.").
- `#fl`: five wide buttons, one per job, each with that job's stars and one line; a tap opens that job.
  1. He gets to know a town's pipes, tanks and pumps.
  2. He builds a computer copy, called a model, and checks it against the real town.
  3. He tests storms on the copy to find floods before they happen.
  4. He works out what each fix costs, and the town chooses.
  5. He does all of that for whole towns.
- `#fm` opens the job of the first goal not won (hidden at 15 stars). `#fa` reloads the page.
- The fish: the orange fish of job 1, smiling, with a yellow crown and a few bubbles.
- Self-test: the rank at 0, 6, 11 and 15 stars; `#fm` hidden at 15; the five lines open their jobs.

## 7. What must not change

The storm maths of job 1 except where section 2 says so. The town map's network (`ND`, 139 nodes, 138 pipes) and its drawing. The works, pump, pole and fish drawings. The no-script banner. `window.onerror`. The `#test` contract: `PASS` or `FAIL: reason` in `<pre id=t>`.

## 8. Scripts off, baking, self-test (all stages; stage 4 finishes it)

### 8.1 Scripts off
The page must still read as a picture story. `.jo` hides every control, the bar, the nav and the finish. Each of the four sections shows its picture and one caption with class `nj` (hidden when scripts run):
1. Rain runs off the roofs into the pipes. A tank holds the extra water and a pump sends it to the works to be cleaned. If the tank is full, dirty water spills into the river.
2. My dad builds a computer copy of the pipes. Every manhole is a dot and every pipe is a line.
3. He tests storms on the copy to find floods before they happen. Then he works out the cheapest fix.
5. A real town has one big network. Water runs downhill through all the pipes to the works.

### 8.2 Baking
`node tools/bake.js` writes the static pictures between `<!--bake:NAME-->` markers by running the drawing code outside a browser, with only `$` and `Math`. Keep each baked drawing function free of `document`, `later`, sound and state it does not set itself. The self-test's first check compares what the scripts draw with what was baked (`BK`). Keep bake.js's header comment true.

### 8.3 Self-test
`selftest()` runs the game through its real handlers with `go(j)`, like a player, and ends in the fresh state (`GOT=[]`, `TRY=[]`, job 1, storm reset). It must stay synchronous. Add one helper and call it in every job and level:

```js
/* the phone rules, measured on this device: no sideways scroll, tap targets 44 px, drawing text 11 px */
function rules(){var w=document.documentElement,b=document.querySelectorAll('button,summary,input,.tz'),t=document.querySelectorAll('svg text'),i,r,v;
 ck(w.scrollWidth<=w.clientWidth,'sideways scroll in job '+JOB);
 for(i=0;i<b.length;i++){r=b[i].getBoundingClientRect();if(r.width&&r.height)ck(r.width>=43.5&&r.height>=43.5,'job '+JOB+': tap target '+(b[i].id||b[i].textContent||b[i].getAttribute('class'))+' is '+Math.round(r.width)+' by '+Math.round(r.height))}
 if(innerWidth<=560)for(i=0;i<t.length;i++){r=t[i].getBoundingClientRect();v=t[i].ownerSVGElement;if(r.width)ck(parseFloat(getComputedStyle(t[i]).fontSize)*v.getBoundingClientRect().width/v.viewBox.baseVal.width>=10.95,'job '+JOB+': small text "'+t[i].textContent+'"')}}
```

This lets the owner open `dads-job.html#test` on a real iPhone and see the phone rules pass in Safari, which cannot be checked here.

## 9. The gate (written in stage 1 by the test writer, extended by later stages)

`tests/gate.js`: `node tests/gate.js [--file PATH] [--shots DIR] [--jobs 1,2,3,4,5,6] [--only A,B,...]`. Prints one line per check, `OK` or `FAIL` with the measured value, and exits 1 on any failure. Default file is the repo game file. Sizes: 360x640, 375x740, 430x932, each with `isMobile`, `hasTouch`, `deviceScaleFactor:2`.

- **A self-test**: `#test` gives `PASS` at the three sizes; no console error or page error.
- **B scripts off** (`javaScriptEnabled:false`, 375 wide): the banner shows; every `main svg` has content and a real size; nothing with class `jo` shows; every `.nj` caption shows; no sideways scroll.
- **C phone walk** at the three sizes, scripts on, through jobs 1 to 5 and the finish with the page's own Next button: no sideways scroll (also 0.45 s later, in the middle of a pulse); every visible `button`, `summary`, `input` and `.tz` is 44 by 44 px or more; every visible SVG text is 11 px or more on screen; the bar is 64 px tall and stays at the top after scrolling down; in job 1 the picture stays in view under the bar after scrolling; in job 1 at scroll 0 the bottom of `#go` is inside the screen; every goal sentence and every `Hint: ...` of `GO`, put into `#say`, fits its two lines (`scrollHeight<=clientHeight+1`); a screenshot of each job into `--shots`.
- **D robot child** at 375x740: wins all 15 stars with real taps and real time, checks `#tot` after each star, reaches the finish, reads "Chief Modeller". One function per job; `--jobs` picks which run.
- **E lazy child**: presses only Next, reaches the finish with "★ 0/15" and "Puddle Spotter" (the rank is checked only when `--jobs` includes 6, because the finish is built in stage 4).
- **F sound**: with a counting stand-in for `AudioContext` put in before the page loads: nothing is created before the first tap; "Make it rain" starts a looped source; the mute button sets the master gain to 0 and back; no exception with the real `AudioContext`.
- **G idle**: 3 seconds after load with no touch, the page does almost no work (CDP `Performance.getMetrics`: `TaskDuration` grows by less than 0.15 s over 3 s).

## 10. Stages

| Stage | Scope | Sections |
|---|---|---|
| 1 | Frame, bar, sound, paging, job 1, CSS, old sections 2 and 3 moved into `j3` and `j5` and still working as they are, `j2` and `j6` present with a heading only | 0, 1, 2, 7, 8.3 |
| 2 | Jobs 3 and 4 | 0, 3, 8.2 |
| 3 | Job 2 | 0, 4, 8.2 |
| 4 | Job 5, the finish, scripts-off captions, final self-test, `HANDOVER.md` | 0, 5, 6, 8 |

After stage 1 the frame names are fixed. Later stages add their job through `EN`, `PU`, `star`, `miss`, `act`, `later`, `sfx`, and do not change the frame except to fix a bug (report it).
