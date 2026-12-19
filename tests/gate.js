#!/usr/bin/env node
/* The gate for "What my dad does". Written from the game rules, not from the game code.
   node tests/gate.js [--file PATH] [--shots DIR] [--jobs 1,2,3,4,5,6] [--only A,B,C,D,E,F,G,H]
   One line per check (OK or FAIL and what was measured), details of a failure indented under it.
   Exit code 1 when any check fails, else 0.
   Comments such as "spec 3.1" name sections of the old build spec: git show "$(git log -1 --format=%h --diff-filter=D -- tests/SPEC.md)^:tests/SPEC.md"
   Status of the parts: A, B, C, E, F, G and robot job 1 (D) are written for stage 1 and have run against the
   stage 1 page, and against broken copies of it (each check was seen to fail on a fault it is there for).
   Robot job 5 and the finish (D) were drafted from spec sections 5 and 6 before those were built. Stage 4 built them,
   rewrote the two drafts for the real page and ran them (see "Changed in stage 4" below).
   Changed after the first run against the stage 1 page (each made a check stricter, none weaker):
   B also fails on any button, input or summary that shows with scripts off (spec 8.1), whatever its class,
   and on a caption that something covers while the page scrolls (a picture that stays pinned with scripts off).
   C proves the pinned picture of job 1 at every size (a spacer inside the section, and the real page with the chips open).
   D moves the rain slider with a finger on the thumb, not by script, and saves three pictures of job 1 into --shots.
   G also counts the animation frames the page asks for and the animations still running in the pictures (spec 2.15).
   Changed in stage 2, for jobs 3 and 4 (each makes a check stricter or measures more, none weaker):
   D robot jobs 3 and 4 are rewritten for the real page and have run against it and against broken copies of it. The gate
     has its own copy of the pipe line of spec 3.1 and compares every picture with it (colours, puddles, tanks, coins,
     words, the pulse, the storm buttons), it watches every test play in real time (a pipe every 250 ms, then the
     verdict), it taps while a test plays and leaves while a test plays, it tries the plans that must not win, and it
     plays on in job 3 with every star won to see each row of the verdict table of spec 3.3.
     It also measures the look as the browser draws it: each pipe as thick as its size says, a taller house for more
     water, a dark outline on the picked storm and on no other, the verdict bold and green or red, "too many!" red.
   C also measures job 3 after a real test and every level of job 4 (as it opens, with a plan that costs too much, after
     a test, level 4 won) at the three sizes, and wants "Test the storm" whole on the first screen in each.
   G measures every rest with one helper and also counts the timers the page sets (0 allowed); it now rests in job 3
     after a test, in job 4 as it opens and in job 4 after a level is won.
   B wants the saved street picture to be level 0, untested.
   F hears the sounds of jobs 3 and 4 through the stand-in, which now notes the pitch of every oscillator: the four
     notes of a test, the spill sound of a flood, the dry sound, the step notes, and nothing for a change that takes back.
   Changed in stage 3, for job 2 (each makes a check stricter or measures more, none weaker):
   D robot job 2 is rewritten for the real page and has run against it and against broken copies of it. The gate has its
     own copy of the build levels of spec 4.1 and of the dot rule of spec 4.2, and its own count of the houses that reach
     the tank. After every tap it compares the page with them: the caption, the size and place of the two pictures, the
     shut lids, the pipes of the street, the dots, lines and tap zones of the copy, each dot straight under its manhole,
     the ring round the lit dot, the colours of the dots after a test, the words of the talk line, the bold verdict green
     or red, the Test button, the pulse, the bar, the lesson, the misses. It opens the lids in a mixed order, joins level 1
     along a chain and level 2 by pairs from either end, makes a wrong pair on purpose (twice, for the hint; once more on
     level 3), taps a far pair and a finished copy, runs the three tests of level 3, and comes back with every star won.
     It watches what moves: the lid slides, the pipe grows, the dot pops up, and nothing else; the red line of a wrong
     pair goes after about half a second; the water of a finished copy runs along every pipe for a few seconds and stops.
     Found by breaking the page on purpose, and added: a level left half done starts again after Back and Next; a tap on
     the lit dot changes nothing and makes no later wrong pair; a wrong pair made while the red line of the last one still
     shows keeps its line for its own half second; a test pressed again while the water runs lets it run its own few
     seconds; a red dot carries a white cross and no other dot does; every pipe of the street and every line of the copy
     runs between its own two places; a house stands beside every house manhole; the pump sign sits in the middle of its pipe.
   C also measures job 2 at the three sizes in nine more states (see checkC) and wants "Test the copy" whole on the
     first screen on level 3 while the child needs it.
   B wants the saved pictures of job 2 to be Puddlewick with every pipe copied, nothing lit, each dot under its manhole.
   F hears the sounds of job 2: a step note for each lid and each right pipe, up the scale and from its first note again
     at a new level, a short sound that is no step note for a dot that is only lit, the low buzz for a wrong pair, and
     nothing for a tap on a finished copy. On level 3 a test that is not the same plays the low buzz, and the test that
     is the same plays the page's dry sound and the star sound. The run with the real AudioContext also taps a lid and two dots.
   G rests in job 2 as it opens, in the middle of a level (a pipe just copied, a dot lit), on a finished level (after it
     has seen the water run and stop), on level 3 after a test, and at the end of the job (its last star won, the water
     of the full copy has run and stopped).
   Changed in stage 4, for job 5, the finish and scripts off (each makes a check stricter or measures more, none weaker,
   but for the one rule of B named first, which the spec itself contradicts):
   B no longer wants every svg of the page to have a real size: spec 6 puts the fish of the finish in a section with
     class jo, and spec 8.1 hides that section with scripts off. A picture inside a .jo box must now NOT show; every other
     picture must have its drawing and a real size as before, and the five pictures of the story (sc, br, bc, nt, nw) must
     be there by name. B also wants the four captions of spec 8.1 word for word, each in its own section, and nothing else
     to read in a section but its heading, its pictures, the two picture names of job 2 and the strip under the map (so no
     old intro paragraph is left); no decimal; the saved map with its 138 pipes and the empty group #nwr of the flush as
     its last part, nothing picked; and no animation running in any picture.
   D robot job 5 and the finish are rewritten for the real page and have run against it and against broken copies of it.
     Job 5: the gate reads the points of the map from the page and counts every ride itself (139 points, 138 pipes, 43
     manholes that give 15 pipes or more, the longest ride 20 from one manhole). It taps the map with a finger at places it
     picks itself and finds the nearest manhole itself. A recorder in the page notes every flush in real time: "Whoosh!",
     a count for every pipe, the end words, a move of the dot along the gate's own path with every count, about 90 ms a
     pipe, the water of the map running from the tap to the end and not after. It flushes with a tap on a pump station
     (star 14 only), opens the box with a tap, rides 14 pipes with taps on the map and on a part button while it rides
     (a miss, nothing changed), leaves with Back in the middle of the longest ride (no star, no miss, a fresh map on the
     way back), rides 5 pipes (the hint), picks each of the six parts (its own parts bright, the rest faded, the words in
     at most three lines, the count line as high as before, the flush line gone) and one of them twice, flushes with a
     part picked (the highlight goes), rides 15 pipes (star 15, the bar button pulses), the longest ride and a ride of
     one pipe. A second child on a fresh page wins both stars with one flush and reads both lessons on two lines.
     The finish: the row of stars is watched as it lights (empty first, one more star every 120 ms or so), then the whole
     screen is read: the heading, the fish (its label, its colours, its bubbles, its size), 15 stars in one row inside
     their band, the exact rank sentence, the lines in the order of the spec, five wide buttons with the words of the
     spec and the stars of each job, "Get the missing stars" on show below 15 stars and hidden at 15, one "Play again",
     no Back and Next row, nothing that pulses, no name (id) used twice on the page, no cut-off words. Each line opens
     its job at its top, "Get the missing stars" opens the job of the first goal not won, and "Play again" must really
     load the page again. The old test for the words "Chief Modeller" is replaced by the exact sentence.
     A fault of the gate itself was fixed: it read the page's list of stars won as one value, and the holes of that list
     arrive as not-a-number; it now reads the list place by place.
   C also measures job 5 at the three sizes (as it opens, after a real flush with its lesson, with the box open and each
     of the six parts picked, with both lessons after one flush from the deepest manhole) and wants the map and the count
     line under it whole on the first screen in each. It reads the finish at the three sizes with 0, 5, 6, 8, 10, 11, 13,
     14 and 15 stars, so on both sides of every change of rank (the 13 out of order: "Get the missing stars" must open
     job 2), and saves a picture of the whole page of four of them. With 15 stars it leaves the finish by a tap on a line
     while the stars still light: the row must stop at once. The robot of D does the same at its third line.
   E reads the whole finish of the child who did nothing: the exact sentence "You are a Puddle Spotter! 0 of 15 stars.",
     15 stars that open empty and stay empty, the five lines with empty stars, and "Get the missing stars", which must
     open job 1. Before, it only looked for the words "Puddle Spotter".
   F hears job 5 and the finish through the stand-in, which now also notes the order, the loudness and the time of all
     that the page starts: a flush is the page's flush sound and one tick for each pipe, one by one, with the star sound
     at the end only when a star is won; the part buttons play nothing; the finish plays its tune and one soft note for
     each star won, one by one. The run with the real AudioContext also flushes once and opens the finish.
   G can now also want that nothing at all moves on the page (where nothing pulses). It rests in job 5 as it opens, after
     a flush (having first seen the water of the map run while the flush rode), with a part picked, with the last star
     won, and on the finish when its stars have lit.
   Changed in the refactor into script files (one check measures more, none weaker):
   H item 7 looked for ▶ and ◀ in the page's outerHTML, which held the scripts' strings while the script was inline. The
     scripts now live in js/, so it also reads each file a <script src> names. Run against broken copies: an arrow in a
     heading still fails it, an arrow in a string of js/finish.js fails it, and the old gate let that second copy pass. */
'use strict';
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

/* ---------- options ---------- */
const argv = process.argv.slice(2);
function opt(n, d) { const i = argv.indexOf('--' + n); return i >= 0 && i + 1 < argv.length ? argv[i + 1] : d; }
const FILE = path.resolve(opt('file', path.join(__dirname, '..', 'dads-job.html')));
const URL = pathToFileURL(FILE).href;
const SHOTS = opt('shots', '');
const JOBS = opt('jobs', '1,2,3,4,5,6').split(',').map(function (s) { return parseInt(s, 10); }).filter(function (n) { return n >= 1 && n <= 6; });
const ONLY = opt('only', 'A,B,C,D,E,F,G,H').split(',').map(function (s) { return s.trim().toUpperCase(); });
const SIZES = [{ w: 360, h: 640 }, { w: 375, h: 740 }, { w: 430, h: 932 }];
const TAPMIN = 43.5, TXTMIN = 10.95; /* 44 and 11, allowing for rounding */
const sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

/* ---------- helpers: contexts, pages, errors ---------- */
/* open the page in a fresh context of a given size. o.js false: scripts off. o.hash: '#test'. o.init: init script */
async function openPage(browser, size, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: size.w, height: size.h }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, javaScriptEnabled: o.js !== false });
  if (o.init) await ctx.addInitScript(o.init);
  const page = await ctx.newPage(), errs = [], reqs = [];
  page.on('console', function (m) { if (m.type() === 'error') errs.push('console error: ' + m.text()); });
  page.on('pageerror', function (e) { errs.push('page error: ' + (e && e.message || e)); });
  page.on('request', function (r) { const u = r.url(); if (!/^(file|data|blob|about):/.test(u)) reqs.push(u); });
  await page.goto(URL + (o.hash || ''), { waitUntil: 'load' });
  return { ctx: ctx, page: page, errs: errs, reqs: reqs };
}
/* read the text of an element ('' when missing) */
function txt(page, id) { return page.evaluate(function (i) { const e = document.getElementById(i); return e ? e.textContent : ''; }, id); }

/* the in-page measuring function: sideways scroll, every shown tap target, every shown SVG text.
   It runs inside the page, so it must stay self-contained. */
function MEASURE() {
  function vis(e) { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none'; }
  function nm(e) {
    let s = e.tagName.toLowerCase();
    if (e.id) s += '#' + e.id;
    const c = e.getAttribute('class');
    if (c) s += '.' + c.trim().replace(/\s+/g, '.');
    for (const k in e.dataset) s += '[data-' + k + '=' + e.dataset[k] + ']';
    const t = (e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 28);
    if (t && !e.id && s.indexOf('svg') < 0) s += ' "' + t + '"';
    return s;
  }
  const de = document.documentElement, out = { sw: de.scrollWidth, cw: de.clientWidth, bsw: document.body.scrollWidth, job: window.JOB, taps: [], texts: [] };
  const b = document.querySelectorAll('button,summary,input,.tz');
  for (let i = 0; i < b.length; i++) {
    if (!vis(b[i])) continue;
    const r = b[i].getBoundingClientRect();
    out.taps.push({ n: nm(b[i]), w: r.width, h: r.height });
  }
  const t = document.querySelectorAll('svg text');
  for (let i = 0; i < t.length; i++) {
    if (!vis(t[i])) continue;
    const v = t[i].ownerSVGElement, vr = v.getBoundingClientRect(), vb = v.viewBox && v.viewBox.baseVal ? v.viewBox.baseVal.width : 0;
    if (!(vr.width > 0)) continue;
    const k = vb > 0 ? vr.width / vb : 1;
    out.texts.push({ t: (t[i].textContent || '').slice(0, 30), svg: v.id || '(svg)', px: parseFloat(getComputedStyle(t[i]).fontSize) * k });
  }
  return out;
}
/* turn one MEASURE result into failure lines. where: text like "job 3 @360". acc collects the smallest values seen */
function judge(m, where, fails, acc) {
  if (m.sw > m.cw) fails.push(where + ': sideways scroll: page is ' + m.sw + ' wide, screen is ' + m.cw);
  if (m.bsw > m.cw) fails.push(where + ': sideways scroll: body is ' + m.bsw + ' wide, screen is ' + m.cw);
  m.taps.forEach(function (t) {
    if (acc) { acc.minTap = Math.min(acc.minTap, t.w, t.h); acc.nTap += 1; }
    if (t.w < TAPMIN || t.h < TAPMIN) fails.push(where + ': tap target ' + t.n + ' is ' + Math.round(t.w * 10) / 10 + ' by ' + Math.round(t.h * 10) / 10 + ' px (needs 44 by 44)');
  });
  m.texts.forEach(function (t) {
    if (acc) { acc.minTxt = Math.min(acc.minTxt, t.px); acc.nTxt += 1; }
    if (t.px < TXTMIN) fails.push(where + ': text "' + t.t + '" in svg ' + t.svg + ' is ' + Math.round(t.px * 100) / 100 + ' px on screen (needs 11)');
  });
}

/* tap an element for real: scroll it to the middle, tap its centre with the touchscreen. Fails (not throws) when
   the element is missing or something else is on top of its centre. Returns true when the tap was sent. */
async function tapEl(S, sel, what) {
  const info = await S.page.evaluate(function (s) {
    const e = document.querySelector(s);
    if (!e) return null;
    e.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
    const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, t = document.elementFromPoint(x, y);
    return { x: x, y: y, w: r.width, h: r.height, hit: !!t && (t === e || e.contains(t)), on: t ? (t.tagName.toLowerCase() + (t.id ? '#' + t.id : '') + (t.getAttribute('class') ? '.' + t.getAttribute('class') : '')) : 'nothing' };
  }, sel);
  if (!info) { S.fail((what || sel) + ': cannot tap, element ' + sel + ' is not on the page'); return false; }
  if (!(info.w > 0 && info.h > 0)) { S.fail((what || sel) + ': cannot tap, ' + sel + ' is not shown (size ' + info.w + ' by ' + info.h + ')'); return false; }
  if (!info.hit) S.fail((what || sel) + ': a tap on the middle of ' + sel + ' would land on ' + info.on);
  await S.page.touchscreen.tap(info.x, info.y);
  return true;
}
/* wait for a JS expression (a string run in the page) to be true. On timeout: a failure with a snapshot of the page. */
async function W(S, expr, label, ms) {
  try { await S.page.waitForFunction(expr, null, { timeout: ms || 5000, polling: 100 }); return true; }
  catch (e) { S.fail(label + ' (waited ' + Math.round((ms || 5000) / 1000) + ' s) ' + await snap(S.page)); return false; }
}
/* a short picture of the page state, for failure lines */
async function snap(page) {
  try {
    return await page.evaluate(function () {
      function t(i) { const e = document.getElementById(i); return e ? (e.hidden ? '(hidden)' : '') + (e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 90) : null; }
      const g = document.getElementById('go');
      const o = { job: window.JOB, tot: t('tot'), say: t('say'), nxb: t('nxb') };
      ['ms', 'fo1', 'xn', 'bms', 'nres', 'nco', 'nwe', 'fo2', 'fo3', 'fo5'].forEach(function (i) { const v = t(i); if (v) o[i] = v; });
      if (g) o.go = g.textContent + (g.disabled ? ' (disabled)' : '');
      return '[now: ' + JSON.stringify(o) + ']';
    });
  } catch (e) { return '[page state unreadable: ' + e.message.slice(0, 60) + ']'; }
}
/* expect the text of an id to match (regex) soon; a failure line says what was there */
async function T(S, id, re, label, ms) {
  const src = re.source, fl = re.flags;
  try {
    await S.page.waitForFunction(function (a) { const e = document.getElementById(a[0]); return !!e && new RegExp(a[1], a[2]).test(e.textContent); }, [id, src, fl], { timeout: ms || 4000, polling: 100 });
    return true;
  } catch (e) {
    S.fail(label + ': #' + id + ' should match ' + re + ', it says "' + (await txt(S.page, id)).replace(/\s+/g, ' ').trim().slice(0, 140) + '"');
    return false;
  }
}
/* "★ n/15" as the number n */
async function tot(page) { const s = await txt(page, 'tot'); const m = /(\d+)\s*\/\s*15/.exec(s); return m ? +m[1] : -1; }
/* expect #tot to read n stars soon */
async function expTot(S, n, label, ms) {
  const want = '★ ' + n + '/15';
  try {
    await S.page.waitForFunction(function (w) { const e = document.getElementById('tot'); return !!e && e.textContent.replace(/\s+/g, '') === w.replace(/\s+/g, ''); }, want, { timeout: ms || 4000, polling: 100 });
    return true;
  } catch (e) {
    S.fail(label + ': #tot should read "' + want + '", it reads "' + (await txt(S.page, 'tot')) + '"');
    return false;
  }
}
/* move to job j with the page's own Next button (never locked) */
async function toJob(S, j) {
  for (let g = 0; g < 8; g++) {
    const cur = await S.page.evaluate(function () { return window.JOB; });
    if (cur === j) return true;
    if (cur > j) { if (!(await tapEl(S, '#bk', 'Back'))) return false; } else { if (!(await tapEl(S, '#nx', 'Next'))) return false; }
    try { await S.page.waitForFunction('window.JOB!==' + cur, null, { timeout: 3000, polling: 50 }); } catch (e) { S.fail('Back/Next did not change the job (stayed at job ' + cur + ')'); return false; }
  }
  return false;
}
/* a fail collector with a prefix */
function collector(arr) { return function (m) { arr.push(m); }; }

/* =====================================================================
   A  self-test: #test says PASS at the three sizes, nothing in the console, no network
   ===================================================================== */
async function checkA(browser) {
  const fails = [], seen = [];
  for (const sz of SIZES) {
    const P = await openPage(browser, sz, { hash: '#test' });
    let t = '';
    try {
      await P.page.waitForFunction(function () { const e = document.getElementById('t'); return !!e && /\S/.test(e.textContent); }, null, { timeout: 20000, polling: 100 });
      t = (await txt(P.page, 't')).trim();
    } catch (e) { fails.push(sz.w + 'x' + sz.h + ': #t stayed empty for 20 s (self-test did not finish)'); }
    seen.push(sz.w + 'x' + sz.h + '=' + (t.slice(0, 80) || 'empty'));
    if (t && t !== 'PASS') fails.push(sz.w + 'x' + sz.h + ': #t says "' + t.slice(0, 200) + '" (expected PASS)');
    P.errs.forEach(function (e) { fails.push(sz.w + 'x' + sz.h + ': ' + e.slice(0, 200)); });
    P.reqs.forEach(function (u) { fails.push(sz.w + 'x' + sz.h + ': network request to ' + u.slice(0, 120) + ' (the page must make none)'); });
    await P.ctx.close();
  }
  return { ok: !fails.length, msg: seen.join('; ') + '; console/page errors: ' + fails.filter(function (f) { return /error:/.test(f); }).length, fails: fails };
}

/* =====================================================================
   B  scripts off, 375 wide
   ===================================================================== */
async function checkB(browser) {
  const fails = [], P = await openPage(browser, SIZES[1], { js: false });
  const r = await P.page.evaluate(function () {
    function vis(e) { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none'; }
    const o = { banner: null, svgs: [], jo: [], ctl: [], nj: [], njSec: {}, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
    /* spec 8.1: with scripts off every control is hidden, whatever its class (a button that shows here can do nothing) */
    document.querySelectorAll('button,input,select,textarea,summary').forEach(function (e) { if (vis(e)) o.ctl.push(e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + ' "' + (e.textContent || '').trim().slice(0, 24) + '"'); });
    const nj = document.getElementById('nj');
    o.banner = nj ? { shown: vis(nj), text: nj.textContent.trim().slice(0, 40) } : null;
    document.querySelectorAll('main svg').forEach(function (s) {
      const r = s.getBoundingClientRect();
      o.svgs.push({ id: s.id || '(svg)', kids: s.children.length, html: s.innerHTML.length, w: Math.round(r.width), h: Math.round(r.height), jo: !!s.closest('.jo') });
    });
    /* stage 4: what a reader finds in each section besides its heading and its pictures (every shown piece of text, in order),
       the saved map of job 5, and whether anything moves in the pictures */
    o.read = {};
    ['j1', 'j2', 'j3', 'j5', 'j6'].forEach(function (id) {
      const s = document.getElementById(id), a = [];
      if (!s) { o.read[id] = null; return; }
      const w = document.createTreeWalker(s, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) { const p = n.parentElement, t = n.textContent.replace(/\s+/g, ' ').trim(); if (t && !p.closest('svg,h2') && vis(p) && (!p.checkVisibility || p.checkVisibility())) a.push(t); }
      o.read[id] = a.join(' ').replace(/\s+([.,])/g, '$1');
    });
    o.caps = Array.prototype.map.call(document.querySelectorAll('.nj'), function (e) { const sec = e.closest('section'); return (sec ? sec.id : '(none)') + ': ' + e.textContent.replace(/\s+/g, ' ').trim(); });
    const nw = document.getElementById('nw'), nr = document.getElementById('nwr');
    o.map = !nw ? null : { pipes: nw.querySelectorAll('[data-k=tr] path,[data-k=br] path').length, ride: !nr ? 'missing' : nr !== nw.lastElementChild ? 'not last' : nr.children.length ? 'not empty' : 'ok', sel: nw.querySelectorAll('.sel').length + (nw.classList.contains('hl') ? 1 : 0) + (nw.classList.contains('on') ? 1 : 0) };
    o.moving = document.getAnimations ? document.getAnimations().filter(function (x) { const t = x.effect && x.effect.target; return x.playState === 'running' && !!t && !!t.closest && !!t.closest('svg'); }).map(function (x) { return (x.animationName || 'animation') + ' in #' + x.effect.target.closest('svg').id; }) : [];
    document.querySelectorAll('.jo').forEach(function (e) { if (vis(e)) o.jo.push((e.id ? '#' + e.id : e.tagName.toLowerCase()) + '.jo'); });
    document.querySelectorAll('.nj').forEach(function (e) {
      const sec = e.closest('section');
      o.nj.push({ sec: sec ? sec.id : '(none)', shown: vis(e), len: e.textContent.trim().length });
    });
    /* the saved street picture of jobs 3 and 4 (spec 3.4): level 0, untested */
    const nt = document.getElementById('nt');
    o.nt = !nt ? null : { fills: [0, 1, 2, 3].map(function (i) { const e = document.getElementById('np' + i); return e ? e.getAttribute('fill') : 'missing'; }), floods: nt.textContent.split('Floods!').length - 1, puddles: nt.querySelectorAll('ellipse').length, sign: (nt.querySelector('text') || {}).textContent || '', words: Array.prototype.map.call(nt.querySelectorAll('text'), function (t) { return t.textContent; }).join('|') };
    ['j1', 'j2', 'j3', 'j5'].forEach(function (id) {
      const s = document.getElementById(id);
      o.njSec[id] = !s ? 'missing section' : Array.prototype.some.call(s.querySelectorAll('.nj'), function (e) { return vis(e) && e.textContent.trim().length > 10; }) ? 'ok' : 'no shown .nj caption in it';
    });
    return o;
  });
  if (!r.banner) fails.push('the no-script banner #nj is missing');
  else if (!r.banner.shown) fails.push('the no-script banner #nj is not shown');
  if (!r.svgs.length) fails.push('no svg in main');
  /* changed in stage 4. The first form of this check wanted every svg of the page to have a real size. Spec 6 puts the fish
     of the finish in the section #j6.jo, and spec 8.1 says that .jo hides the finish with scripts off: so a picture inside a
     .jo box must NOT show, every other picture must have its drawing and a real size as before, and the five pictures of
     the story (the storm, the real town, the copy, the street, the map) must all be there by name */
  r.svgs.forEach(function (s) {
    if (s.jo) { if (s.w || s.h) fails.push('svg #' + s.id + ' is inside a .jo box, which must be hidden with scripts off, but it shows (' + s.w + ' by ' + s.h + ' px)'); return; }
    if (!s.kids || s.html < 60) fails.push('svg #' + s.id + ' has no drawing inside (' + s.kids + ' children, ' + s.html + ' chars)');
    if (s.w < 100 || s.h < 40) fails.push('svg #' + s.id + ' has no real size on screen: ' + s.w + ' by ' + s.h + ' px');
  });
  ['sc', 'br', 'bc', 'nt', 'nw'].forEach(function (id) { if (!r.svgs.some(function (s) { return s.id === id && !s.jo && s.w >= 100 && s.h >= 40; })) fails.push('the picture #' + id + ' of the story is not on show with scripts off'); });
  /* spec 8.1, word for word: the four captions, each in its section, and nothing else to read in a section but its heading,
     its pictures and (job 2) the names of its two pictures and (job 5) the strip of the map. No old intro paragraph is left */
  const CAP = { j1: 'Rain runs off the roofs into the pipes. A tank holds the extra water and a pump sends it to the works to be cleaned. If the tank is full, dirty water spills into the river.', j2: 'My dad builds a computer copy of the pipes. Every manhole is a dot and every pipe is a line.', j3: 'He tests storms on the copy to find floods before they happen. Then he works out the cheapest fix.', j5: 'A real town has one big network. Water runs downhill through all the pipes to the works.' };
  const wantCaps = Object.keys(CAP).map(function (k) { return k + ': ' + CAP[k]; });
  if (r.caps.join(' | ') !== wantCaps.join(' | ')) fails.push('the captions with class nj must be the four of spec 8.1, one in each of the sections j1, j2, j3 and j5: found [' + r.caps.join(' | ') + ']');
  const READ = { j1: CAP.j1, j2: 'The real town: Puddlewick The computer copy ' + CAP.j2, j3: CAP.j3, j5: CAP.j5 + ' ' + J5.strip, j6: '' };
  Object.keys(READ).forEach(function (id) { if (r.read[id] !== READ[id]) fails.push('with scripts off the section #' + id + ' must show, besides its heading and its pictures, ' + (READ[id] ? 'only "' + READ[id] + '"' : 'nothing') + ': it shows ' + (r.read[id] === null ? 'nothing, the section is missing' : '"' + r.read[id] + '"')); });
  if (/\d[.,]\d/.test(Object.keys(r.read).map(function (k) { return r.read[k]; }).join(' '))) fails.push('a decimal shows with scripts off (whole numbers only)');
  /* the saved map of job 5: its 138 pipes, the empty group of the flush as its last part (spec 5), nothing picked, and no picture that moves */
  if (JOBS.indexOf(5) >= 0) {
    if (!r.map) fails.push('the map #nw is missing');
    else if (r.map.pipes !== 138 || r.map.ride !== 'ok' || r.map.sel) fails.push('the saved map must hold 138 pipes and, as its last part, the empty group #nwr for the flush, with nothing picked: ' + r.map.pipes + ' pipes, the group is ' + r.map.ride + ', ' + r.map.sel + ' marks of a pick or a ride');
  }
  if (r.moving.length) fails.push('with scripts off ' + r.moving.length + ' animations run inside the pictures (' + r.moving.slice(0, 4).join(', ') + '): a picture story must rest');
  r.jo.forEach(function (n) { fails.push('control ' + n + ' shows with scripts off (class jo must hide)'); });
  r.ctl.forEach(function (n) { fails.push('control ' + n + ' shows with scripts off and cannot work (give it or its box the class jo)'); });
  Object.keys(r.njSec).forEach(function (id) { if (r.njSec[id] !== 'ok') fails.push('section #' + id + ': ' + r.njSec[id] + ' (.nj caption must show with scripts off)'); });
  r.nj.forEach(function (n) { if (!n.shown) fails.push('.nj caption in #' + n.sec + ' is not shown'); });
  if (r.sw > r.cw) fails.push('sideways scroll: page ' + r.sw + ' wide, screen ' + r.cw);
  if (JOBS.indexOf(3) >= 0) {
    if (!r.nt) fails.push('the street picture #nt is missing');
    else {
      const c = r.nt.fills.map(nCol);
      if (c.join() !== 'grey,grey,grey,grey' || r.nt.floods || r.nt.puddles) fails.push('with scripts off the street picture must be the untested street: its pipes are [' + c.join(', ') + '], "Floods!" shows ' + r.nt.floods + ' times, puddles ' + r.nt.puddles);
      if (r.nt.sign !== 'Drip Road' || r.nt.words.indexOf('medium|') < 0 || /tank|pump/.test(r.nt.words)) fails.push('with scripts off the street picture must be level 0, Drip Road with no tank and no pump: its words are ' + r.nt.words);
    }
  }
  /* the saved pictures of job 2 (added in stage 3; spec 4.3): Puddlewick with every pipe copied, nothing lit, no red line,
     no running water, each dot straight under its manhole. They are compared with the gate's own copy of level 2 */
  let b2 = '';
  if (JOBS.indexOf(2) >= 0) {
    const n0 = fails.length, SB = { page: P.page, fail: function (m) { fails.push('with scripts off ' + m); }, B: bFresh(1) };
    SB.B.made = bAll(1);
    await bSee(SB, 'the pictures of job 2 must be Puddlewick with every pipe copied', { still: true, rest: true });
    b2 = '; job 2 pictures: ' + (fails.length > n0 ? 'NOT ' : '') + 'Puddlewick with every pipe copied';
  }
  /* the story must be readable while it scrolls (spec 8.1: each section shows its picture and one caption): nothing may
     stay pinned over a caption. The first stage 1 page kept the storm picture pinned 64 px down, where the bar is when
     scripts run, and the caption of job 1 slid under it. Three points of every caption are tried every 40 px of scroll. */
  const maxY = await P.page.evaluate(function () { return document.documentElement.scrollHeight - innerHeight; }), cov = {};
  for (let y = 0; y === 0 || y < maxY + 40; y += 40) {
    await P.page.evaluate(function (y) { window.scrollTo({ top: y, behavior: 'instant' }); }, Math.max(0, Math.min(y, maxY)));
    await sleep(30);
    const hit = await P.page.evaluate(function () {
      const out = [];
      document.querySelectorAll('.nj').forEach(function (c, i) {
        const q = c.getBoundingClientRect(), sec = c.closest('section');
        if (!(q.width > 0 && q.height > 0)) return;
        [q.top + 3, (q.top + q.bottom) / 2, q.bottom - 3].forEach(function (py) {
          if (py < 0 || py >= innerHeight) return;
          const t = document.elementFromPoint(q.left + q.width / 2, py);
          if (t && t !== c && !c.contains(t)) out.push({ i: i, sec: sec ? sec.id : '(none)', by: t.tagName.toLowerCase() + (t.id ? '#' + t.id : '') + (t.ownerSVGElement ? ' of the picture #' + t.ownerSVGElement.id : ''), y: Math.round(window.scrollY) });
        });
      });
      return out;
    });
    hit.forEach(function (h) { if (!cov[h.i]) cov[h.i] = h; });
  }
  Object.keys(cov).forEach(function (k) { const h = cov[k]; fails.push('the caption in #' + h.sec + ' is covered by ' + h.by + ' after scrolling ' + h.y + ' px: with scripts off nothing may stay pinned over the story'); });
  P.errs.forEach(function (e) { fails.push(e.slice(0, 200)); });
  await P.ctx.close();
  return { ok: !fails.length, msg: 'banner ' + (r.banner && r.banner.shown ? 'shown' : 'NOT shown') + '; ' + r.svgs.length + ' svg (' + r.svgs.map(function (s) { return s.id + ' ' + s.w + 'x' + s.h; }).join(', ') + '); .jo shown: ' + r.jo.length + '; controls shown: ' + r.ctl.length + '; .nj captions shown: ' + r.nj.filter(function (n) { return n.shown; }).length + ' (sections ok: ' + Object.keys(r.njSec).filter(function (k) { return r.njSec[k] === 'ok'; }).join(',') + '); captions covered while the page scrolls ' + Math.max(0, maxY) + ' px: ' + Object.keys(cov).length + '; width ' + r.sw + '/' + r.cw + b2 + '; pictures hidden with the finish: ' + r.svgs.filter(function (s) { return s.jo; }).map(function (s) { return s.id; }).join(', ') + '; the four captions word for word, nothing else to read; animations running in the pictures: ' + r.moving.length, fails: fails };
}

/* =====================================================================
   C  phone walk: jobs 1 to 5 and the finish with the page's own Next button, three sizes
   ===================================================================== */
async function checkC(browser) {
  const fails = [], acc = { minTap: 1e9, minTxt: 1e9, nTap: 0, nTxt: 0 }, notes = [], pins = [];
  for (const sz of SIZES) {
    const P = await openPage(browser, sz, {});
    const S = { page: P.page, fail: collector(fails), acc: acc };
    const page = P.page, w = sz.w;
    try { await page.waitForFunction('typeof JOB!=="undefined"&&JOB===1', null, { timeout: 5000 }); } catch (e) { fails.push('@' + w + ': page did not start in job 1 (no global JOB)'); await P.ctx.close(); continue; }
    for (let j = 1; j <= 6; j++) {
      const where = 'job ' + j + ' @' + w;
      if (j > 1) {
        const before = await page.evaluate(function () { return window.JOB; });
        if (j === 6) {
          const nxt = await txt(page, 'nx');
          if (!/Finish →/.test(nxt)) fails.push('job 5 @' + w + ': the Next button reads "' + nxt.trim() + '" (spec: "Finish →")');
        }
        if (!(await tapEl(S, '#nx', where + ' Next'))) break;
        try { await page.waitForFunction('window.JOB===' + j, null, { timeout: 4000, polling: 50 }); } catch (e) { fails.push(where + ': Next from job ' + before + ' did not open job ' + j); break; }
        await sleep(150);
      }
      /* 1 sizes and sideways scroll now, and again 0.45 s later (middle of a pulse) */
      await page.evaluate(function () { window.scrollTo({ top: 0, behavior: 'instant' }); });
      judge(await page.evaluate(MEASURE), where, fails, acc);
      await sleep(450);
      const m2 = await page.evaluate(MEASURE);
      if (m2.sw > m2.cw) fails.push(where + ': sideways scroll 0.45 s later (mid pulse): page ' + m2.sw + ' wide, screen ' + m2.cw);
      /* 1b the same with every "What is everything?" box open (its buttons are tap targets too) */
      const nOpen = await page.evaluate(function () { const d = document.querySelectorAll('details'); let n = 0; d.forEach(function (e) { if (!e.open && e.getBoundingClientRect().width > 0) { e.open = true; n++; } }); return n; });
      if (nOpen) {
        const m3 = await page.evaluate(MEASURE);
        const seenKey = {}; const f2 = [];
        judge(m3, where + ' (details open)', f2, acc);
        f2.forEach(function (f) { if (!seenKey[f]) { seenKey[f] = 1; fails.push(f); } });
        await page.evaluate(function () { document.querySelectorAll('details').forEach(function (e) { e.open = false; }); });
      }
      /* 2 the bar: 64 px tall (it sits below the title, so its top at scroll 0 is not 0; after scrolling it must stick at 0) */
      const bi = await page.evaluate(function () { const b = document.getElementById('bar'); if (!b) return null; const r = b.getBoundingClientRect(); return { top: r.top, h: r.height }; });
      if (!bi) fails.push(where + ': the bar #bar is missing');
      else if (Math.abs(bi.h - 64) > 0.5) fails.push(where + ': the bar is ' + bi.h + ' px tall (must be 64)');
      /* a spacer makes every page long enough to scroll, so sticking is proved in every job. In job 1 it goes inside the
         section: the pinned unit sticks only as long as its own section is on screen, so a spacer after the section
         proves nothing about it (the first version of this check said "pinning is not proved" at all three sizes) */
      const pad = function (sel) { return page.evaluate(function (s) { const d = document.createElement('div'); d.id = 'gatepad'; d.style.cssText = 'height:1600px'; document.querySelector(s).appendChild(d); }, sel); };
      const r1 = function (v) { return Math.round(v * 10) / 10; };
      /* job 1: Make it rain is inside the screen at scroll 0; the picture stays pinned under the bar while the controls scroll */
      if (j === 1) {
        const at0 = await page.evaluate(function () {
          const g = document.getElementById('go'), p = document.getElementById('pin'), s = document.getElementById('sc');
          return { goTop: g ? g.getBoundingClientRect().top : null, goBottom: g ? g.getBoundingClientRect().bottom : null, ih: innerHeight, pinTop: p ? p.getBoundingClientRect().top : null, scTop: s ? s.getBoundingClientRect().top : null };
        });
        if (at0.goBottom === null) fails.push(where + ': #go is missing');
        else if (at0.goBottom > at0.ih + 0.5) fails.push(where + ': at scroll 0 the bottom of #go is at ' + Math.round(at0.goBottom) + ' px, the screen is ' + at0.ih + ' px high');
        if (at0.pinTop === null || at0.scTop === null) fails.push(where + ': #pin (the pinned unit: picture and talk line) or the picture #sc is missing');
        else {
          const need = at0.pinTop - 64; /* once the page has scrolled this far the unit must stick */
          /* scroll to y, then say where the bar, the pinned unit, the picture and Make it rain sit */
          const look = async function (y) {
            const sy = await page.evaluate(function (y) { window.scrollTo({ top: Math.max(0, y), behavior: 'instant' }); return window.scrollY; }, y);
            await sleep(120);
            const af = await page.evaluate(function () {
              const p = document.getElementById('pin').getBoundingClientRect(), s = document.getElementById('sc').getBoundingClientRect(), be = document.getElementById('bar'), b = be ? be.getBoundingClientRect() : { top: 0, height: 0 }, g = document.getElementById('go');
              return { pinTop: p.top, pinBottom: p.bottom, scTop: s.top, scBottom: s.bottom, scH: s.height, barTop: b.top, barH: b.height, ih: innerHeight, goTop: g ? g.getBoundingClientRect().top : null };
            });
            af.y = sy;
            return af;
          };
          const pinJudge = function (af, tag) {
            const want = Math.max(64, at0.pinTop - af.y);
            if (Math.abs(af.pinTop - want) > 1.5) fails.push(where + tag + ': after scrolling ' + af.y + ' px the pinned unit #pin is at top ' + r1(af.pinTop) + ', expected ' + r1(want) + ' (64 = pinned under the bar)');
            if (af.scTop < 63.5) fails.push(where + tag + ': the storm picture #sc is under the bar (top ' + Math.round(af.scTop) + ', bar ends at 64)');
            if (af.scBottom > af.ih + 0.5 || af.scH < 20) fails.push(where + tag + ': the storm picture #sc is not fully in view after scrolling (top ' + Math.round(af.scTop) + ', bottom ' + Math.round(af.scBottom) + ', screen ' + af.ih + ')');
            if (af.pinBottom > af.ih + 0.5) fails.push(where + tag + ': the pinned unit #pin ends at ' + Math.round(af.pinBottom) + ' px, below the screen bottom ' + af.ih);
            if (bi && (Math.abs(af.barTop - Math.max(0, bi.top - af.y)) > 0.5 || Math.abs(af.barH - 64) > 0.5)) fails.push(where + tag + ': after scrolling ' + af.y + ' px the bar is at top ' + af.barTop + ', ' + af.barH + ' tall');
          };
          /* (a) the page a child can have without playing: "What is everything?" open, scrolled to its real end */
          await page.evaluate(function () { document.querySelectorAll('#j1 details').forEach(function (e) { e.open = true; }); });
          const a1 = await look(await page.evaluate(function () { return document.documentElement.scrollHeight - innerHeight; }));
          pinJudge(a1, ' (chips open, end of the page)');
          if (SHOTS) await page.screenshot({ path: path.join(SHOTS, w + '-job1-scrolled.png') });
          await page.evaluate(function () { document.querySelectorAll('#j1 details').forEach(function (e) { e.open = false; }); window.scrollTo({ top: 0, behavior: 'instant' }); });
          /* (b) the proof at every size: the section made longer, as if it had more controls, and scrolled 300 px past the point where the unit must stick */
          await pad('#j1');
          const a2 = await look(Math.round(need + 300));
          if (a2.y < need + 100) fails.push(where + ': could not scroll far enough to prove the pin (scrolled ' + a2.y + ' px, the unit must stick from ' + r1(need) + ' px on)');
          pinJudge(a2, ' (long section)');
          if (at0.goTop !== null && a2.goTop !== null && Math.abs(a2.goTop - (at0.goTop - a2.y)) > 1.5) fails.push(where + ' (long section): the controls must scroll while the picture stays: after ' + a2.y + ' px #go moved from ' + r1(at0.goTop) + ' to ' + r1(a2.goTop));
          pins.push('@' + w + ' unit at ' + r1(a2.pinTop) + ' after ' + a2.y + ' px in a long section, at ' + r1(a1.pinTop) + ' after the ' + a1.y + ' px the page with chips open can scroll');
        }
      } else {
        await pad('main');
        const ys = await page.evaluate(function () { const mx = document.documentElement.scrollHeight - innerHeight; window.scrollTo({ top: Math.max(0, Math.min(600, mx)), behavior: 'instant' }); return window.scrollY; });
        await sleep(120);
        const bt = await page.evaluate(function () { const b = document.getElementById('bar'); return b ? b.getBoundingClientRect().top : null; });
        if (bt === null) fails.push(where + ': the bar #bar is missing');
        else if (Math.abs(bt) > 0.5) fails.push(where + ': after scrolling ' + ys + ' px the bar is at top ' + bt + ' (must stay at 0)');
      }
      await page.evaluate(function () { const d = document.getElementById('gatepad'); if (d) d.remove(); window.scrollTo({ top: 0, behavior: 'instant' }); });
      await sleep(80);
      if (SHOTS) await page.screenshot({ path: path.join(SHOTS, w + '-job' + j + '.png') });
      /* jobs 3 and 4 at this size, in the states the walk with Next does not reach (added in stage 2): job 3 after a real
         test, and every level of job 4 as it opens, with a plan tapped in (four tanks dug where tanks are allowed) and
         after a real test, and level 4 won. A level is opened through the page's own star list, the rest is real taps.
         Each state is compared with the gate's own model and measured (nSee). The main button "Test the storm" must be
         whole on the first screen at scroll 0, as "Make it rain" is in job 1. A picture of each state goes into --shots. */
      const firstScreen = async function (what, file) {
        const r = await page.evaluate(function () { window.scrollTo({ top: 0, behavior: 'instant' }); const b = document.getElementById('ntest').getBoundingClientRect(); return { top: b.top, bottom: b.bottom, ih: innerHeight }; });
        if (r.bottom > r.ih + 0.5) fails.push(what + ': at scroll 0 "Test the storm" is at ' + Math.round(r.top) + ' to ' + Math.round(r.bottom) + ' px, the screen is ' + r.ih + ' px high (the main button must be whole on the first screen)');
        acc.maxTest = Math.max(acc.maxTest || 0, r.bottom / r.ih);
        await sleep(80);
        if (SHOTS && file) await page.screenshot({ path: path.join(SHOTS, w + '-' + file + '.png') });
      };
      /* job 2 at this size, in the states the walk with Next does not reach (added in stage 3): level 1 with every lid open
         and a dot lit, and won; level 2 with a wrong pair on show, and won; level 3 as it opens, after a test, with the
         hint, with every pipe copied, and won. Levels 2 and 3 are opened through the page's own star list, the rest is real
         taps. Each state is compared with the gate's own game and measured (bSee). On level 3 the main button "Test the
         copy" must be whole on the first screen at scroll 0 while the child still needs it. A picture of each state goes into --shots. */
      if (j === 2 && JOBS.indexOf(2) >= 0) {
        const pic = async function (file) { await page.evaluate(function () { window.scrollTo({ top: 0, behavior: 'instant' }); }); await sleep(80); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, w + '-' + file + '.png') }); };
        const bFirst = async function (what, file) {
          const r = await page.evaluate(function () { window.scrollTo({ top: 0, behavior: 'instant' }); const b = document.getElementById('btest').getBoundingClientRect(); return { top: b.top, bottom: b.bottom, ih: innerHeight }; });
          if (!(r.bottom > r.top) || r.bottom > r.ih + 0.5) fails.push(what + ': at scroll 0 "Test the copy" is at ' + Math.round(r.top) + ' to ' + Math.round(r.bottom) + ' px, the screen is ' + r.ih + ' px high (the main button must be whole on the first screen)');
          acc.maxCopy = Math.max(acc.maxCopy || 0, r.bottom / r.ih);
          await pic(file);
        };
        let wl = 'job 2 level 1 @' + w;
        await page.evaluate(BREC);
        S.B = bFresh(0);
        await bSee(S, wl + ' as it opens', { pulse: '', rest: true });
        for (const i of [0, 1, 2, 3]) await bLid(S, i, wl);
        await bDot(S, 1, wl); await sleep(450);
        await bSee(S, wl + ' with every lid open and dot 1 lit', { pulse: '', rest: true });
        await pic('job2-level1-lids-open');
        for (const i of [0, 1, 2, 3, 4]) await bDot(S, i, wl);
        await sleep(300);
        await bSee(S, wl + ' won, with the lesson on show', { flow: true, pulse: 'nxb', cls: 'ok' });
        await pic('job2-level1-won');
        wl = 'job 2 level 2 @' + w;
        await page.evaluate(function () { GOT = []; TRY = []; GOT[3] = 1; go(2); });
        S.B = bFresh(1);
        await bSee(S, wl + ' as it opens', { pulse: '', rest: true });
        await pic('job2-level2');
        await bDot(S, 1, wl); await bDot(S, 5, wl);
        await bSee(S, wl + ' with a wrong pair on show', { buzz: [1, 5], cls: 'no' });
        if (SHOTS) await page.screenshot({ path: path.join(SHOTS, w + '-job2-level2-wrong-pair.png') });
        await sleep(700);
        for (const i of [0, 1, 2, 3, 4, 5, 6, 2]) await bDot(S, i, wl);
        await sleep(300);
        await bSee(S, wl + ' won, with the lesson on show', { flow: true, pulse: 'nxb', cls: 'ok' });
        await pic('job2-level2-won');
        wl = 'job 2 level 3 @' + w;
        await page.evaluate(function () { GOT = []; TRY = []; GOT[3] = GOT[4] = 1; go(2); });
        S.B = bFresh(2);
        await bSee(S, wl + ' as it opens', { pulse: 'btest', rest: true });
        await bFirst(wl + ' as it opens', 'job2-level3');
        await bTest(S, wl); await sleep(450);
        await bSee(S, wl + ' after a test', { pulse: '', cls: 'no', rest: true });
        await bFirst(wl + ' after a test', 'job2-level3-tested');
        await bTest(S, wl); await sleep(450);
        await bSee(S, wl + ' after a second test, with the hint', { pulse: '', cls: 'no', rest: true });
        await bFirst(wl + ' after a second test, with the hint', 'job2-level3-hint');
        for (const i of [1, 2, 9, 5]) await bDot(S, i, wl);
        await sleep(350);
        await bSee(S, wl + ' with every pipe copied', { pulse: 'btest', rest: true });
        await bFirst(wl + ' with every pipe copied', 'job2-level3-all-pipes');
        await bTest(S, wl); await sleep(300);
        await bSee(S, wl + ' won, with the lesson on show', { flow: true, pulse: 'nxb', cls: 'ok' });
        await pic('job2-level3-won');
        await page.evaluate(function () { GOT = []; TRY = []; go(2); });
      }
      if (j === 3 && JOBS.indexOf(3) >= 0) {
        S.R = nFresh(0);
        await nSee(S, where + ' as it opens', { tested: false, pulse: 'ntest' });
        await firstScreen(where + ' as it opens', '');
        if (await nTest(S, /^Manhole 3 floods! /, where + ' a real test')) {
          await nSee(S, where + ' after a real test', { tested: true, cls: 'no' });
          await firstScreen(where + ' after a test, with the lesson on show', 'job3-tested');
        }
        await page.evaluate(function () { GOT = []; TRY = []; go(3); });
      }
      if (j === 4 && JOBS.indexOf(4) >= 0) {
        for (let lv = 1; lv <= 4; lv++) {
          const wl = 'job 4 level ' + lv + ' @' + w;
          await page.evaluate(function (lv) { GOT = []; TRY = []; for (let k = 9; k < 8 + lv; k++) GOT[k] = 1; go(4); }, lv);
          S.R = nFresh(lv);
          await nSee(S, wl + ' as it opens', { tested: true, pulse: '' });
          await firstScreen(wl + ' as it opens', 'job4-level' + lv);
          if (NLEV[lv].tk) for (let i = 0; i < 4; i++) await tank(S, i, wl);
          else await pipe(S, 1, 2, wl);
          await nSee(S, wl + (NLEV[lv].tk ? ' with four tanks dug' : ' with pipe 2 big') + ' (over the coins)', { tested: false });
          if (await nTest(S, /\S/, wl + ' a real test')) {
            await nSee(S, wl + ' after a test', { tested: true, cls: 'no' });
            await firstScreen(wl + ' after a test', 'job4-level' + lv + '-tested');
          }
          if (lv === 4) { /* the fullest screen a child can reach: level 4 won, with the lesson, a verdict of three lines, the coins and the storm buttons */
            for (let i = 0; i < 4; i++) await tank(S, i, wl);
            await pickStorm(S, 1, wl); await pipe(S, 1, 1, wl); await pipe(S, 2, 1, wl); await pipe(S, 3, 1, wl);
            if (await nTest(S, /^No floods, and you spent 5 of 7 coins! /, wl + ' the winning plan')) {
              await nSee(S, wl + ' won', { tested: true, cls: 'ok', pulse: 'nxb' });
              await firstScreen(wl + ' won, with the lesson on show', 'job4-level4-won');
            }
          }
        }
        await page.evaluate(function () { GOT = []; TRY = []; go(4); });
      }
      /* job 5 at this size, in the states the walk with Next does not reach (added in stage 4): as it opens, after a real
         flush of 8 pipes (watched in real time at this size, with its lesson on show), with the box open and each of its six
         parts picked (the count line keeps its height, so the box under it does not jump), and after one flush from the
         deepest manhole that wins both stars (two lessons on show, the box still open: the fullest screen of the job).
         Each state is compared with the gate's own map and words (j5See) and measured. The map and the count line under it
         must be whole on the first screen at scroll 0 in every one of them, and the name of the box while it is shut.
         A picture of each state goes into --shots. */
      if (j === 5 && JOBS.indexOf(5) >= 0) {
        const wl = 'job 5 @' + w, M = await j5Map(S, wl);
        const first5 = async function (what, file, box) {
          const r = await page.evaluate(function () { window.scrollTo({ top: 0, behavior: 'instant' }); const q = function (s) { const b = document.querySelector(s).getBoundingClientRect(); return [b.top, b.bottom]; }; return { nw: q('#nw'), nwe: q('#nwe'), box: q('#nwq summary'), bar: q('#bar')[1], ih: innerHeight }; });
          if (r.nw[0] < r.bar - 0.5 || r.nwe[1] > r.ih + 0.5 || r.nwe[0] < r.nw[1] - 0.5) fails.push(what + ': at scroll 0 the map is at ' + Math.round(r.nw[0]) + ' to ' + Math.round(r.nw[1]) + ' px and the count line ends at ' + Math.round(r.nwe[1]) + ' px: both must be whole on the first screen, the count line under the map and the map under the bar (the bar ends at ' + Math.round(r.bar) + ' px, the screen is ' + r.ih + ' px high)');
          if (box && r.box[1] > r.ih + 0.5) fails.push(what + ': at scroll 0 the name of the box "' + J5.box + '" ends at ' + Math.round(r.box[1]) + ' px, the screen is ' + r.ih + ' px high');
          acc.max5 = Math.max(acc.max5 || 0, r.nwe[1] / r.ih);
          await sleep(80);
          if (SHOTS && file) await page.screenshot({ path: path.join(SHOTS, w + '-' + file + '.png') });
        };
        if (M) {
          S.j5h = 0;
          await j5See(S, M, wl + ' as it opens', { say: J5.open, lesson: '', line: -1, hl: '', pulse: '', bar: J5.g14, st: '☆☆', open: false, lines: ['nwe: ' + J5.open, 'nwq: ' + J5.box, 'nws: ' + J5.strip] });
          await first5(wl + ' as it opens', '', true);
          const a = await j5Ride(S, M, M.by(8), wl + ' a flush of 8 pipes');
          if (a && !a.bad) {
            await expTot(S, 1, wl + ': the first flush wins star 14');
            await j5See(S, M, wl + ' after a flush of 8 pipes', { say: j5End(8), lesson: '★ ' + J5.l14, line: M.by(8), hl: '', pulse: '', bar: J5.g15, st: '★☆', open: false });
            await rulesNow(S, wl + ' after a flush of 8 pipes');
            await first5(wl + ' after a flush of 8 pipes, with the lesson on show', 'job5-flush', true);
          }
          if (await tapEl(S, '#nwq summary', wl + ': "' + J5.box + '"')) {
            await sleep(150);
            let longest = null, len = 0, last = null;
            for (const part of J5.parts) {
              if (!(await tapEl(S, '#nwl [data-k=' + part[0] + ']', wl + ': the button "' + part[1] + '"'))) break;
              await sleep(120);
              const o = await j5See(S, M, wl + ' with "' + part[1] + '" picked', { line: -1, hl: part[0], open: true });
              await rulesNow(S, wl + ' with "' + part[1] + '" picked');
              last = part;
              if (o.say && o.say.length > len) { len = o.say.length; longest = part; }
            }
            /* the picture: the part with the longest words, with the lesson still on show above them */
            if (longest) {
              if (longest !== last) { await tapEl(S, '#nwl [data-k=' + longest[0] + ']', wl + ': the button "' + longest[1] + '" again'); await sleep(120); }
              await j5See(S, M, wl + ' with "' + longest[1] + '" picked (the longest words, ' + len + ' letters)', { line: -1, hl: longest[0], open: true });
              await first5(wl + ' with "' + longest[1] + '" picked (the longest words)', '', false);
              if (SHOTS) await page.screenshot({ path: path.join(SHOTS, w + '-job5-parts.png'), fullPage: true });
              acc.parts5 = longest[1] + ', ' + len + ' letters';
            }
          }
          /* a child who has done nothing in job 5 yet taps the deepest manhole: both stars at once, two lessons */
          await page.evaluate(function () { GOT = []; TRY = []; go(5); });
          await sleep(150);
          const b = await j5Ride(S, M, M.deep, wl + ' the deepest manhole as the first flush');
          if (b && !b.bad) {
            await expTot(S, 2, wl + ': the first flush from the deepest manhole wins stars 14 and 15 together');
            const o2 = await j5See(S, M, wl + ' after one flush that won both stars', { say: j5End(20), lesson: '★ ' + J5.l14 + '★ ' + J5.l15, line: M.deep, hl: '', pulse: 'nxb', bar: '', nxb: J5.fin, st: '★★' });
            if (o2.lessonBr !== 1) fails.push(wl + ': the two lessons must stand on two lines (one line break), found ' + o2.lessonBr);
            await rulesNow(S, wl + ' with both lessons on show');
            await first5(wl + ' with both lessons on show', 'job5-both-stars', false);
          }
          /* back to a child who has done nothing, for the walk on to the finish */
          await page.evaluate(function () { GOT = []; TRY = []; document.getElementById('nwq').open = false; go(5); });
          await sleep(100);
        }
      }
      /* the finish at this size (added in stage 4): as the walk with Next reaches it, with no star, and then with 5, 6, 8,
         10, 11, 13, 14 and 15 stars: the rank changes at 6, 11 and 15 stars, and it is read on both sides of each change.
         The stars are set through the page's own star list and the finish is opened with the page's go(6); check
         D reaches it by real play at 375. Each time the row of stars is watched as it lights, the screen is compared with
         the gate's own words, ranks and stars (finSee) and measured, and a picture of the whole page goes into --shots.
         The 13 stars are those of a child who skipped the first two goals of job 2: "Get the missing stars" must open job 2 */
      if (j === 6 && JOBS.indexOf(6) >= 0) {
        const upTo = function (n) { const a = []; for (let k = 0; k < n; k++) a.push(k); return a; };
        const sets = [[0, []], [5, upTo(5)], [6, upTo(6)], [8, upTo(8)], [10, upTo(10)], [11, upTo(11)], [13, [0, 1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]], [14, upTo(14)], [15, upTo(15)]];
        for (const set of sets) {
          const n = set[0], wl = 'finish with ' + n + ' stars @' + w;
          if (n) {
            await page.evaluate(FINREC);
            await page.evaluate(function (a) { GOT = []; TRY = []; a.forEach(function (k) { GOT[k] = 1; }); go(6); }, set[1]);
            await sleep(n * 120 + 900);
            await finLit(S, n, wl);
          }
          await finSee(S, n, wl);
          await rulesNow(S, wl);
          if (SHOTS && [0, 8, 13, 15].indexOf(n) >= 0) { await page.evaluate(function () { window.scrollTo({ top: 0, behavior: 'instant' }); }); await sleep(80); await page.screenshot({ path: path.join(SHOTS, w + '-finish-' + n + '-stars.png'), fullPage: true }); }
          if (n === 13 && (await tapEl(S, '#fm', wl + ': "' + FIN.more + '"'))) await W(S, 'window.JOB===2', wl + ': "' + FIN.more + '" must open job 2, the job of goal 4, the first that is not won', 3000);
        }
        acc.fin = (acc.fin || 0) + sets.length;
        /* with all 15 stars the row takes nearly two seconds to light: the child taps line 3 after a third of a second. The row must stop */
        await page.evaluate(FINREC);
        await page.evaluate(function () { go(6); });
        await sleep(300);
        if ((await tapEl(S, '#fl > :nth-child(3)', 'finish @' + w + ': line 3 while the stars light')) && (await W(S, 'window.JOB===3', 'finish @' + w + ': line 3 must open job 3', 3000))) await finLeft(S, 15, 'finish with 15 stars @' + w);
        await page.evaluate(function () { GOT = []; TRY = []; go(6); });
      }
      /* goal sentences and hints at 360 wide, in the real #say */
      if (j === 1 && w === 360) {
        const r = await page.evaluate(function () {
          const say = document.getElementById('say'), nxb = document.getElementById('nxb'), bar = document.getElementById('bar'), out = [];
          if (!say || typeof GO === 'undefined') return { err: 'no #say or no GO list' };
          say.hidden = false; if (nxb) nxb.hidden = true;
          const cs = getComputedStyle(say), lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
          GO.forEach(function (g, k) {
            const list = [].concat(g[1]).map(function (s) { return ['goal ' + (k + 1), s]; });
            if (g[3]) list.push(['hint of goal ' + (k + 1), 'Hint: ' + g[3]]);
            list.forEach(function (it) {
              say.textContent = it[1];
              out.push({ what: it[0], text: it[1], sh: say.scrollHeight, ch: say.clientHeight, lines: Math.round(say.scrollHeight / lh * 10) / 10, lh: lh, bar: bar.getBoundingClientRect().height, w: say.getBoundingClientRect().width });
            });
          });
          return { out: out, n: GO.length };
        });
        /* restore the bar: the page's own bar() (global function) */
        await page.evaluate(function () { if (typeof window.bar === 'function') window.bar(); });
        if (r.err) fails.push(where + ': ' + r.err);
        else {
          let n = 0;
          r.out.forEach(function (o) {
            n++;
            if (o.sh > o.ch + 1) fails.push(where + ': ' + o.what + ' does not fit #say: scrollHeight ' + o.sh + ' > clientHeight ' + o.ch + ': "' + o.text + '"');
            else if (o.sh > 2 * o.lh + 1.5) fails.push(where + ': ' + o.what + ' needs ' + o.lines + ' lines in #say (at most 2; width ' + Math.round(o.w) + ' px): "' + o.text + '"');
            if (Math.abs(o.bar - 64) > 0.5) fails.push(where + ': the bar is ' + o.bar + ' px tall (must be 64) with ' + o.what + ': "' + o.text + '"');
          });
          notes.push(n + ' goal sentences and hints fitted in #say at 360 (' + r.n + ' goals)');
        }
      }
    }
    P.errs.forEach(function (e) { fails.push('@' + w + ': ' + e.slice(0, 200)); });
    await P.ctx.close();
  }
  return { ok: !fails.length, msg: '3 sizes x 6 jobs; ' + acc.nTap + ' tap targets measured, smallest ' + (acc.minTap > 1e8 ? 'none' : Math.round(acc.minTap * 10) / 10) + ' px; ' + acc.nTxt + ' SVG texts measured, smallest ' + (acc.minTxt > 1e8 ? 'none' : Math.round(acc.minTxt * 100) / 100) + ' px' + (pins.length ? '; job 1 picture pinned under the bar: ' + pins.join('; ') : '') + (acc.maxCopy ? '; job 2 level 3: "Test the copy" ends at most at ' + Math.round(acc.maxCopy * 100) + '% of the first screen' : '') + (acc.maxTest ? '; jobs 3 and 4: "Test the storm" ends at most at ' + Math.round(acc.maxTest * 100) + '% of the first screen' : '') + (acc.max5 ? '; job 5: the count line under the map ends at most at ' + Math.round(acc.max5 * 100) + '% of the first screen' + (acc.parts5 ? ' (the longest words of a part: ' + acc.parts5 + ')' : '') : '') + (acc.fin ? '; the finish read with 0, 5, 6, 8, 10, 11, 13, 14 and 15 stars at each size' : '') + (notes.length ? '; ' + notes.join('; ') : ''), fails: fails };
}

/* =====================================================================
   D  robot child: real taps, real time, all 15 stars. One function per job (--jobs picks).
   Job 1: written in full and RUN in stage 1. Jobs 3 and 4: rewritten and RUN in stage 2 (see below).
   Job 2: rewritten and RUN in stage 3 (see below).
   Job 5 and the finish: rewritten and RUN in stage 4 (see below).
   ===================================================================== */
/* sizes and sideways scroll right now (used at the end of each job and after things appear). S.acc, when the check has one, collects what was measured */
async function rulesNow(S, label) {
  const f = [];
  judge(await S.page.evaluate(MEASURE), label, f, S.acc || null);
  f.forEach(function (x) { S.fail(x); });
}
/* the star 3 lesson of spec 2b item 3 */
const J1_L3 = 'The fish are safe! But dirty water spilled first. My dad tests storms on a computer copy instead.';
/* press Make it rain and wait for the whole storm (rain and emptying) to end */
async function runStorm(S, label) {
  /* after a spill the button may read "River clearing..." for a few seconds: wait for it, a child would */
  if (!(await W(S, '!document.getElementById("go").disabled&&/Make it rain/.test(document.getElementById("go").textContent)', label + ': "Make it rain" should be enabled before the storm (it may read "River clearing..." for up to 8 seconds)', 8000))) return false;
  if (!(await tapEl(S, '#go', label + ': Make it rain'))) return false;
  await W(S, 'document.getElementById("go").disabled===true', label + ': after the tap, Make it rain should switch to disabled "It is raining..."', 4000);
  const raining = await txt(S.page, 'go');
  if (!/raining/i.test(raining)) S.fail(label + ': while it rains the button should read "It is raining...", it reads "' + raining.trim() + '"');
  return W(S, '!document.getElementById("go").disabled&&/Make it rain/.test(document.getElementById("go").textContent)', label + ': the storm did not finish and re-enable "Make it rain"', 150000);
}
/* a picture of what the robot has reached, from the top of the page (only with --shots) */
async function shot(S, name) {
  if (!SHOTS) return;
  try { await S.page.evaluate(function () { window.scrollTo({ top: 0, behavior: 'instant' }); }); await sleep(80); await S.page.screenshot({ path: path.join(SHOTS, '375-robot-' + name + '.png') }); } catch (e) { }
}
/* the same at once, with no scroll: for what shows only for a moment (the red line of a wrong pair) */
async function shotNow(S, name) { if (SHOTS) try { await S.page.screenshot({ path: path.join(SHOTS, '375-robot-' + name + '.png') }); } catch (e) { } }
/* the slider, moved the way a child moves it: a finger goes down on the thumb, slides along the track and lifts.
   (The first version set the value by script. That always works, even on a page whose slider does not follow a finger.)
   The thumb is taken to be as wide as the slider is tall. Both ends are aimed at directly; a value between them is
   aimed at by the thumb's place and corrected like a child who watches the number. */
async function setRain(S, v) {
  const p = S.page;
  const g = await p.evaluate(function () {
    const e = document.getElementById('r');
    if (!e) return null;
    e.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
    const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return { l: r.left, t: r.top, w: r.width, h: r.height, v: +e.value, min: +e.min, max: +e.max, dis: e.disabled, hit: t === e, on: t ? t.tagName.toLowerCase() + (t.id ? '#' + t.id : '') : 'nothing' };
  });
  if (!g || !(g.w > 0 && g.h > 0)) { S.fail('job 1: the rain slider #r is not on show'); return; }
  if (!g.hit) S.fail('job 1: a finger on the middle of the rain slider would land on ' + g.on);
  const span = g.w - g.h, X = function (q) { return g.l + g.h / 2 + (q - g.min) / (g.max - g.min) * span; }, y = g.t + g.h / 2;
  let now = g.v, aim = v >= g.max ? g.l + g.w - 3 : v <= g.min ? g.l + 3 : X(v);
  if (now !== v) {
    const cdp = S.cdp || (S.cdp = await p.context().newCDPSession(p));
    for (let pass = 0; pass < 3 && now !== v; pass++) {
      const from = X(now);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from, y: y }] });
      for (let k = 1; k <= 8; k++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from + (aim - from) * k / 8, y: y }] }); await sleep(16); }
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await sleep(100);
      now = +(await p.evaluate(function () { return document.getElementById('r').value; }));
      aim = Math.max(g.l + 3, Math.min(g.l + g.w - 3, aim + (v - now) * span / (g.max - g.min)));
    }
    if (now !== v) {
      S.fail('job 1: a finger slid the rain slider from ' + g.v + ' to the place of ' + v + ', but it says ' + now + (g.dis ? ' (the slider is disabled)' : '') + '. The slider must follow a finger.');
      /* go on the way a script would, so that the rest of the job can still be judged */
      await p.evaluate(function (v) { const r = document.getElementById('r'); r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); }, v);
    }
  }
  await sleep(60);
  const lab = (await txt(p, 'rv')).trim();
  if (lab !== String(v)) S.fail('job 1: the slider is at ' + v + ' but the label #rv says "' + lab + '"');
}

async function d1(S) {
  const p = S.page, GO = S.GO;
  await toJob(S, 1);
  const t0 = await tot(p), L = 'job 1';
  if (!(await W(S, '!document.getElementById("go").disabled', L + ': Make it rain should be enabled at the start', 6000))) return;
  const g0 = (await txt(p, 'go')).trim();
  if (g0 !== 'Make it rain') S.fail(L + ': the main button reads "' + g0 + '" at the start (spec: "Make it rain")');
  const say0 = (await txt(p, 'say')).trim();
  if (GO && say0 !== GO[0][1]) S.fail(L + ': the bar shows "' + say0 + '", goal 1 is "' + GO[0][1] + '"');
  /* star 1: a storm at the default rain wins star 1 and only star 1 */
  const r0 = (await txt(p, 'rv')).trim();
  if (r0 !== '6') S.fail(L + ': the rain starts at ' + r0 + ' (spec: 6)');
  if (!(await runStorm(S, L + ' star 1 (default rain)'))) return;
  await expTot(S, t0 + 1, L + ': a storm at the default rain wins star 1 and no more');
  const say1 = (await txt(p, 'say')).trim();
  if (GO && say1 !== GO[1][1]) S.fail(L + ': after star 1 the bar should show goal 2 "' + GO[1][1] + '", it shows "' + say1 + '"');
  const fo = await p.evaluate(function () { const e = document.getElementById('fo1'); return e && !e.hidden ? e.textContent : ''; });
  if (!/Rain runs off the roofs/.test(fo)) S.fail(L + ': after star 1 the green line #fo1 should show the lesson, it shows "' + fo.slice(0, 80) + '"');
  const dig0 = await p.evaluate(function () { const e = document.getElementById('xt'); return !e || e.hidden; });
  if (!dig0) S.fail(L + ': "Dig an extra tank" (#xt) shows before star 2');
  const pw0 = await p.evaluate(function () { const e = document.getElementById('pw'); return !e || e.hidden; });
  if (!pw0) S.fail(L + ': the pump switch (#pw) shows before star 3');
  await rulesNow(S, L + ' after star 1');
  await shot(S, 'job1-star1');
  /* star 2: rain 10 until the spill */
  await setRain(S, 10);
  if (!(await runStorm(S, L + ' star 2 (rain 10)'))) return;
  await expTot(S, t0 + 2, L + ': a storm at rain 10 spills into the river and wins star 2');
  if (!(await W(S, 'var x=document.getElementById("xt");!!x&&!x.hidden', L + ': "Dig an extra tank" (#xt) should show once star 2 is won', 3000))) return;
  await W(S, '!document.getElementById("xt").disabled', L + ': the dig button stays disabled after the storm ended (the tank is empty, #xn says "' + (await txt(p, 'xn')).trim() + '")', 6000);
  await rulesNow(S, L + ' with the dig button shown');
  await shot(S, 'job1-star2-dig');
  /* star 3: dig the extra tank, then rain 10 */
  if (!(await tapEl(S, '#xt', L + ': Dig an extra tank'))) return;
  await sleep(150);
  await setRain(S, 10);
  if (!(await runStorm(S, L + ' star 3 (extra tank, rain 10)'))) return;
  await expTot(S, t0 + 3, L + ': a storm at rain 10 with the extra tank and no spill wins star 3');
  const pw1 = await p.evaluate(function () { const e = document.getElementById('pw'); return !!e && !e.hidden; });
  if (!pw1) S.fail(L + ': the pump switch (#pw) should show after star 3');
  else await rulesNow(S, L + ' with the pump switch shown');
  const fo3 = await p.evaluate(function () { const e = document.getElementById('fo1'); return e && !e.hidden ? e.textContent : ''; });
  if (fo3 !== '★ ' + J1_L3) S.fail(L + ': after star 3 the green line #fo1 should show the lesson "★ ' + J1_L3 + '", it shows "' + fo3 + '"');
  await shot(S, 'job1-star3');
}

/* ---- job 2 (spec section 4): RUN in stage 3 against the real page, and against broken copies of it ----
   The gate keeps its own copy of the build levels of spec 4.1 (BLEV) and of the dot rule of spec 4.2 (bRule), and its own
   way to count the houses whose water reaches the tank (bReach: from the tank against the flow). The robot also keeps
   its own idea of the game (S.B: level, lids open, links made, lit dot, the words of the talk line). Its taps
   move that idea on, and after every tap the words and the two pictures on the page are compared with it (bSee).
   Hooks of the page that the gate reads: the street pipes #bp0.., the lids #bo0.., the lines of the copy #bj0.., its
   dots #bd0.., the ring round the lit dot #bsr, the red line of a wrong pair #bzl, the dashes of running water
   (class bf), the tap zones .tz[data-l] (lids) and .tz[data-i] (dots). */
const BLEV = [
  { c: 'The real street: Drip Road', lid: 1, n: [[0, 0, 'h'], [1, 0, 'h'], [2, 0, 'h'], [3, 0, 'h'], [4, 0, 'w']], l: [[0, 1], [1, 2], [2, 3], [3, 4]] },
  { c: 'The real town: Puddlewick', n: [[0, 0, 'h'], [1, 0, 'h'], [2, 0, 'h'], [3, 0, 't'], [4, 0, 'w'], [1, 1, 'h'], [2, 1, 'h']], l: [[0, 1], [1, 2], [2, 3], [3, 4, 'p'], [5, 6], [6, 2]] },
  { c: 'The real town', pre: [0, 2, 3, 4, 5, 6, 7], n: [[0, 0, 'h'], [1, 0, 'h'], [2, 0, 'h'], [0, 1, 'h'], [1, 1, 'h'], [2, 1, 'h'], [3, 1, 't'], [4, 1, 'w'], [1, 2, 'h'], [2, 2, 'h']], l: [[0, 1], [1, 2], [2, 5], [3, 4], [4, 5], [5, 6], [6, 7, 'p'], [8, 9], [9, 5]] }];
/* the words of the talk line #bms. Spec 4.2 gives the words of a lid, a pipe, a wrong pair, a finished copy and a test.
   The opening words of a level, and the second sentence when the last lid opens, are the page's own (the spec gives none) */
const BOPEN = ['Lids open: 0 of 4.', 'Pipes copied: 0 of 6.', 'Is the copy the same as the real town?'];
const BWON = 'You won a star! Next →', BALL = 'All stars here! Next job →';
/* a fresh game of level lv: nothing lit, every lid shut, only the links the level starts with */
function bFresh(lv) {
  const L = BLEV[lv], B = { lv: lv, made: {}, open: {}, sel: -1, fr: 0, tested: false, msg: BOPEN[lv] };
  (L.pre || []).forEach(function (k) { B.made[k] = 1; });
  L.n.forEach(function (n, i) { if (!L.lid || n[2] !== 'h') B.open[i] = 1; });
  return B;
}
function bCount(o) { return Object.keys(o).length; }
function bHouses(lv) { return BLEV[lv].n.map(function (n, i) { return n[2] === 'h' ? i : -1; }).filter(function (i) { return i >= 0; }); }
/* the dot rule of spec 4.2, the gate's own copy: what a tap on dot i does to the game B */
function bRule(B, i) {
  const L = BLEV[B.lv];
  if (B.sel < 0) { B.sel = i; B.fr = 1; return 'sel'; }
  if (B.sel === i) return 'sel';
  let h = -1;
  L.l.forEach(function (k, j) { if (k[0] === B.sel && k[1] === i || k[1] === B.sel && k[0] === i) h = j; });
  if (h >= 0) { const r = B.made[h] ? 'move' : 'link'; B.made[h] = 1; B.sel = i; B.fr = 0; return r; }
  const r = B.fr && Math.abs(L.n[B.sel][0] - L.n[i][0]) + Math.abs(L.n[B.sel][1] - L.n[i][1]) === 1 ? 'buzz' : 'move';
  B.sel = i; B.fr = 1; return r;
}
/* the houses whose water reaches the tank through the links made: start at the tank and walk against the flow */
function bReach(lv, made) {
  const L = BLEV[lv], seen = {}, q = [], out = [];
  L.n.forEach(function (n, i) { if (n[2] === 't') { seen[i] = 1; q.push(i); } });
  while (q.length) { const a = q.pop(); L.l.forEach(function (k, j) { if (made[j] && k[1] === a && !seen[k[0]]) { seen[k[0]] = 1; q.push(k[0]); } }); }
  L.n.forEach(function (n, i) { if (n[2] === 'h' && seen[i]) out.push(i); });
  return out;
}
function bAll(lv) { const m = {}; BLEV[lv].l.forEach(function (k, j) { m[j] = 1; }); return m; }
/* the name of a colour as the browser reports it: white, or what nShade calls it (its "yellow" takes in orange) */
function bShade(v) { const c = nRgb(v); return c && Math.min(c[0], c[1], c[2]) > 230 ? 'white' : nShade(v); }
/* runs in the page once: writes down every animation that starts inside the two pictures of job 2 */
function BREC() {
  if (window.__bl) return;
  const log = window.__bl = [];
  document.addEventListener('animationstart', function (e) {
    const t = e.target;
    if (t && t.closest && t.closest('#br,#bc')) log.push(e.animationName + ' on ' + (t.id ? '#' + t.id : t.tagName.toLowerCase() + '.' + (t.getAttribute('class') || '')));
  }, true);
}
/* the animations that started in the two pictures since the last call */
function bAnims(S) { return S.page.evaluate(function () { return window.__bl ? window.__bl.splice(0) : []; }); }
/* runs in the page: what a child can see of job 2 right now. Places are in screen px from the corner of their own picture */
function BLOOK() {
  function vis(e) { if (!e) return false; const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none'; }
  const $ = function (i) { return document.getElementById(i); }, br = $('br'), bc = $('bc'), o = {};
  if (!br || !bc || !$('bms') || !$('bcap') || !$('btest') || !$('fo2')) return { err: 'job 2 needs #br, #bc, #bcap, #bms, #btest and #fo2' };
  const R = br.getBoundingClientRect(), C = bc.getBoundingClientRect();
  function mid(e, B) { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2 - B.left, y: r.top + r.height / 2 - B.top }; }
  function nums(root, pre) { return Array.prototype.map.call(root.querySelectorAll('[id^=' + pre + ']'), function (e) { return +e.id.slice(pre.length); }).sort(function (a, b) { return a - b; }); }
  function zones(root, a) { return Array.prototype.map.call(root.querySelectorAll('.tz[data-' + a + ']'), function (e) { return +e.getAttribute('data-' + a); }).sort(function (a, b) { return a - b; }); }
  function words(root) { return Array.prototype.map.call(root.querySelectorAll('text'), function (t) { return t.textContent.trim(); }).sort(); }
  o.cap = vis($('bcap')) ? $('bcap').textContent.trim() : '(hidden)';
  o.h2 = (document.querySelector('#j2 h2') || {}).textContent || '';
  o.vb = [br.getAttribute('viewBox'), bc.getAttribute('viewBox')];
  o.box = { rl: R.left, rw: R.width, rh: R.height, rb: R.bottom, cl: C.left, cw: C.width, ch: C.height, ct: C.top };
  /* the street */
  o.lidZones = zones(br, 'l'); o.streetZones = br.querySelectorAll('.tz').length;
  o.pipes = nums(br, 'bp'); o.rwords = words(br);
  o.lids = Array.prototype.map.call(br.querySelectorAll('[id^=bo]'), function (e) { const m = mid(e, R); return { i: +e.id.slice(2), x: m.x, y: m.y }; });
  /* the copy */
  o.lines = nums(bc, 'bj'); o.dotZones = zones(bc, 'i'); o.copyZones = bc.querySelectorAll('.tz').length; o.cwords = words(bc);
  /* every round or square thing of the street (not its green ground, not a tap zone): a dot of the copy must have one straight above it */
  const things = Array.prototype.filter.call(br.querySelectorAll('circle,rect'), function (e) { return e !== br.firstElementChild && !e.classList.contains('tz'); }).map(function (e) { return mid(e, R); });
  /* a cross on a dot: a drawn path of the copy (not one of its lines, which sit in their own group) whose middle is the middle of the dot */
  const marks = Array.prototype.filter.call(bc.children, function (e) { return e.tagName.toLowerCase() === 'path' && !e.classList.contains('bf'); }).map(function (e) { const m = mid(e, C), r = e.getBoundingClientRect(); return { x: m.x, y: m.y, w: Math.min(r.width, r.height), stroke: getComputedStyle(e).stroke }; });
  o.dots = Array.prototype.map.call(bc.querySelectorAll('[id^=bd]'), function (e) {
    const m = mid(e, C); let d = 1e9, dx = 999, dy = 999;
    things.forEach(function (t) { const q = Math.hypot(t.x - m.x, t.y - m.y); if (q < d) { d = q; dx = t.x - m.x; dy = t.y - m.y; } });
    return { i: +e.id.slice(2), x: m.x, y: m.y, fill: getComputedStyle(e).fill, dx: dx, dy: dy, cross: marks.filter(function (k) { return Math.abs(k.x - m.x) < 1.5 && Math.abs(k.y - m.y) < 1.5; })[0] || null };
  }).sort(function (a, b) { return a.i - b.i; });
  /* where each line of the copy and each pipe of the street is drawn, and the square and round things of the street */
  function box(e, B) { const r = e.getBoundingClientRect(); return { l: r.left - B.left, t: r.top - B.top, r: r.right - B.left, b: r.bottom - B.top }; }
  o.lineBox = {}; Array.prototype.forEach.call(bc.querySelectorAll('[id^=bj]'), function (e) { o.lineBox[+e.id.slice(2)] = box(e, C); });
  o.pipeBox = {}; Array.prototype.forEach.call(br.querySelectorAll('[id^=bp]'), function (e) { o.pipeBox[+e.id.slice(2)] = box(e, R); });
  o.rects = Array.prototype.filter.call(br.querySelectorAll('rect'), function (e) { return e !== br.firstElementChild; }).map(function (e) { return mid(e, R); });
  o.rounds = Array.prototype.filter.call(br.querySelectorAll('circle'), function (e) { return !e.classList.contains('tz'); }).map(function (e) { const m = mid(e, R); m.r = e.getBoundingClientRect().width / 2; return m; });
  const ring = $('bsr'), bz = $('bzl');
  o.ring = ring ? { x: mid(ring, C).x, y: mid(ring, C).y, stroke: getComputedStyle(ring).stroke, in: bc.contains(ring) } : null;
  if (bz) { const r = bz.getBoundingClientRect(), c = getComputedStyle(bz); o.buzz = { l: r.left - C.left, t: r.top - C.top, r: r.right - C.left, b: r.bottom - C.top, stroke: c.stroke, dash: c.strokeDasharray, in: bc.contains(bz) }; } else o.buzz = null;
  o.flow = [br.querySelectorAll('.bf').length, bc.querySelectorAll('.bf').length];
  o.run = document.getAnimations ? document.getAnimations().filter(function (x) { const t = x.effect && x.effect.target; return x.playState === 'running' && !!t && !!t.closest && !!t.closest('#br,#bc'); }).map(function (x) { return x.animationName || 'animation'; }).sort() : [];
  const ms = $('bms'), b = ms.querySelector('b');
  o.msg = vis(ms) ? ms.textContent.replace(/\s+/g, ' ').trim() : '(hidden)'; o.verdict = b ? b.textContent.trim() : ''; o.cls = b ? b.className : ''; o.vcol = b ? getComputedStyle(b).color : ''; o.vweight = b ? +getComputedStyle(b).fontWeight : 0;
  const te = $('btest'); o.test = vis(te) ? te.textContent.trim() + (te.disabled ? ' (disabled)' : '') : '';
  const pu = document.querySelector('.pu'); o.pulse = pu ? pu.id || pu.tagName.toLowerCase() : '';
  const fo = $('fo2'); o.lesson = vis(fo) ? fo.textContent.trim() : '';
  const say = $('say'), nxb = $('nxb'); o.say = vis(say) ? say.textContent.trim() : ''; o.nxb = vis(nxb) ? nxb.textContent.trim() : '';
  o.st = $('st2') ? $('st2').textContent.trim() : '(no #st2)';
  o.tries = [3, 4, 5].map(function (k) { return (window.TRY && TRY[k]) || 0; });
  return o;
}
/* compare what the page shows with the robot's game S.B. Always checked: the caption, the size and place of the two
   pictures, the shut lids and the pipes of the street, the dots, lines and tap zones of the copy, each dot straight under
   its manhole, the colours of the dots, the ring round the lit dot, the words of the talk line and its bold verdict, the
   Test button, and the phone rules. Optional: w.buzz [a,b] (the red dashed line of a wrong pair between those dots; left
   out: no red line may show), w.flow true (the dashes of running water move along every pipe in both pictures; left
   out: none may show), w.rest true (no animation runs inside the pictures), w.pulse, w.say, w.nxb, w.lesson, w.st,
   w.tries (the misses counted for this level's goal), w.still true (the saved pictures with scripts off: the talk line
   is hidden and is not compared). Returns what was seen. */
async function bSee(S, label, w) {
  w = w || {};
  const v = await S.page.evaluate(BLOOK), B = S.B, L = BLEV[B.lv], bad = function (m) { S.fail(label + ': ' + m); };
  if (v.err) { bad(v.err); return v; }
  const eq = function (a, b) { return JSON.stringify(a) === JSON.stringify(b); }, r1 = function (x) { return Math.round(x * 10) / 10; };
  const H = 66 + 50 * Math.max.apply(null, L.n.map(function (n) { return n[1]; })), k = v.box.cw / 310, N = L.l.length;
  const X = function (i) { return (35 + 60 * L.n[i][0]) * k; }, Y = function (i) { return (34 + 50 * L.n[i][1]) * k; };
  const open = L.n.map(function (n, i) { return B.open[i] ? i : -1; }).filter(function (i) { return i >= 0; }), shut = L.n.map(function (n, i) { return B.open[i] ? -1 : i; }).filter(function (i) { return i >= 0; });
  const made = Object.keys(B.made).map(Number).sort(function (a, b) { return a - b; }), shown = L.l.map(function (l, j) { return B.open[l[0]] ? j : -1; }).filter(function (j) { return j >= 0; });
  const pump = L.l.findIndex(function (l) { return l[2] === 'p'; }), tank = L.n.some(function (n) { return n[2] === 't'; });
  if (v.cap !== L.c) bad('the caption #bcap reads "' + v.cap + '", expected "' + L.c + '"');
  if (v.h2.indexOf('Job 2 of 5: Build the copy') !== 0) bad('the heading reads "' + v.h2 + '", expected "Job 2 of 5: Build the copy"');
  if (v.vb[0] !== '0 0 310 ' + H || v.vb[1] !== '0 0 310 ' + H) bad('the pictures have viewBox "' + v.vb[0] + '" and "' + v.vb[1] + '", expected "0 0 310 ' + H + '" for both (spec 4.1: height 50 for each row plus 66)');
  if (Math.abs(v.box.rl - v.box.cl) > 0.5 || Math.abs(v.box.rw - v.box.cw) > 0.5 || Math.abs(v.box.rh - v.box.ch) > 0.5) bad('the two pictures must be as wide and as high as each other, one above the other: the street is ' + r1(v.box.rw) + ' by ' + r1(v.box.rh) + ' at left ' + r1(v.box.rl) + ', the copy ' + r1(v.box.cw) + ' by ' + r1(v.box.ch) + ' at left ' + r1(v.box.cl));
  if (v.box.ct < v.box.rb - 0.5) bad('the copy must sit under the street: the street ends at ' + r1(v.box.rb) + ', the copy starts at ' + r1(v.box.ct));
  if (Math.abs(v.box.ch - H * k) > 1) bad('the copy is ' + r1(v.box.ch) + ' px high, its viewBox makes it ' + r1(H * k));
  /* the street */
  if (!eq(v.lidZones, shut) || v.streetZones !== shut.length) bad('the shut lids that take a tap (.tz[data-l]) are [' + v.lidZones.join(', ') + '] (' + v.streetZones + ' tap zones in the street), expected [' + shut.join(', ') + ']');
  if (!eq(v.pipes, shown)) bad('the street shows the pipes [' + v.pipes.join(', ') + '] (#bp), expected [' + shown.join(', ') + ']' + (L.lid ? ': a pipe shows once the lid of the manhole it leaves is open' : ''));
  const rw = ['works'].concat(tank ? ['tank'] : [], pump >= 0 && B.open[L.l[pump][0]] ? ['pump'] : []).sort();
  if (!eq(v.rwords, rw)) bad('the words in the street are [' + v.rwords.join(', ') + '], expected [' + rw.join(', ') + ']');
  /* a pipe or a line runs from one of its two places to the other (4 px short at most, 8 px over at most) */
  const span = function (bx, j, what, ends) {
    const a = L.l[j][0], b = L.l[j][1], x0 = Math.min(X(a), X(b)), x1 = Math.max(X(a), X(b)), y0 = Math.min(Y(a), Y(b)), y1 = Math.max(Y(a), Y(b));
    if (!bx) return;
    if (bx.l > x0 + 4 || bx.r < x1 - 4 || bx.t > y0 + 4 || bx.b < y1 - 4 || bx.l < x0 - 8 || bx.r > x1 + 8 || bx.t < y0 - 8 || bx.b > y1 + 8) bad(what + j + ' must run from ' + ends + ' ' + a + ' to ' + ends + ' ' + b + ' (' + r1(x0) + ', ' + r1(y0) + ' to ' + r1(x1) + ', ' + r1(y1) + '): it covers ' + r1(bx.l) + ', ' + r1(bx.t) + ' to ' + r1(bx.r) + ', ' + r1(bx.b));
  };
  shown.forEach(function (j) { span(v.pipeBox[j], j, 'the pipe #bp', 'manhole'); });
  /* a house beside every house manhole (its square body up and to the side), and the round pump sign in the middle of the pump's pipe */
  bHouses(B.lv).forEach(function (i) {
    if (!v.rects.some(function (q) { const d = Math.hypot(q.x - X(i), q.y - Y(i)); return d > 12 && d < 40 && q.y < Y(i); })) bad('no house is drawn beside manhole ' + i + ' of the street (a square body 12 to 40 px from the manhole, above it)');
  });
  if (pump >= 0 && B.open[L.l[pump][0]]) {
    const px = (X(L.l[pump][0]) + X(L.l[pump][1])) / 2, py = (Y(L.l[pump][0]) + Y(L.l[pump][1])) / 2;
    if (!v.rounds.some(function (q) { return Math.hypot(q.x - px, q.y - py) < 2 && q.r >= 6; })) bad('no pump sign (a round thing at least 12 px wide) is drawn in the middle of the pump\'s pipe in the street, at ' + r1(px) + ', ' + r1(py));
  }
  if (!L.lid) { if (v.lids.length) bad(v.lids.length + ' lids (#bo) are drawn, this level has none'); }
  else {
    const hs = bHouses(B.lv);
    if (!eq(v.lids.map(function (l) { return l.i; }).sort(), hs)) bad('lids are drawn for manholes [' + v.lids.map(function (l) { return l.i; }).join(', ') + '], expected one for each of [' + hs.join(', ') + ']');
    v.lids.forEach(function (l) {
      const d = Math.hypot(l.x - X(l.i), l.y - Y(l.i));
      if (!B.open[l.i] && d > 1.5) bad('the shut lid of manhole ' + (l.i + 1) + ' is ' + r1(d) + ' px away from its manhole');
      if (B.open[l.i] && !w.sliding && (d < 6 || d > 30)) bad('the open lid of manhole ' + (l.i + 1) + ' must lie beside its hole: it is ' + r1(d) + ' px from the middle of the hole');
    });
  }
  /* the copy */
  if (!eq(v.dots.map(function (d) { return d.i; }), open)) bad('the copy shows the dots [' + v.dots.map(function (d) { return d.i; }).join(', ') + '] (#bd), expected [' + open.join(', ') + ']' + (L.lid ? ': a dot shows once the lid of its manhole is open' : ''));
  if (!eq(v.dotZones, open) || v.copyZones !== open.length) bad('the dots that take a tap (.tz[data-i]) are [' + v.dotZones.join(', ') + '] (' + v.copyZones + ' tap zones in the copy), expected [' + open.join(', ') + ']');
  if (!eq(v.lines, made)) bad('the copy shows the lines [' + v.lines.join(', ') + '] (#bj), the taps so far make them [' + made.join(', ') + ']');
  made.forEach(function (j) { span(v.lineBox[j], j, 'the line #bj', 'dot'); });
  const cw = ['works'].concat(tank ? ['tank'] : [], pump >= 0 && B.made[pump] ? ['pump'] : []).sort();
  if (!eq(v.cwords, cw)) bad('the words in the copy are [' + v.cwords.join(', ') + '], expected [' + cw.join(', ') + ']');
  const reach = B.tested ? bReach(B.lv, B.made) : null;
  v.dots.forEach(function (d) {
    if (!L.n[d.i]) return;
    if (Math.abs(d.x - X(d.i)) > 1.5 || Math.abs(d.y - Y(d.i)) > 1.5) bad('dot ' + d.i + ' is at ' + r1(d.x) + ', ' + r1(d.y) + ' in the copy, expected ' + r1(X(d.i)) + ', ' + r1(Y(d.i)) + ' (spec 4.1: x=35+60*column, y=34+50*row)');
    if (Math.abs(d.dx) > 1 || Math.abs(d.dy) > 1) bad('dot ' + d.i + ' is not straight under its manhole: the nearest thing in the street is ' + r1(d.dx) + ' px to the side and ' + r1(d.dy) + ' px down from that place');
    if (L.n[d.i][2] === 'w') return;
    const want = L.n[d.i][2] === 'h' && reach ? (reach.indexOf(d.i) >= 0 ? 'green' : 'red') : 'white';
    if (bShade(d.fill) !== want) bad('dot ' + d.i + ' is ' + bShade(d.fill) + ' (' + d.fill + '), expected ' + want + (reach ? ': after a test a house dot is green when its water reaches the tank through the lines made and red when it is cut off' : ': no test yet'));
    /* red and green are not told apart by colour alone: a red dot carries a white cross, no other dot does */
    if (want === 'red') { if (!d.cross) bad('the red dot ' + d.i + ' has no cross on it'); else if (d.cross.w < 5 || bShade(d.cross.stroke) !== 'white') bad('the cross on the red dot ' + d.i + ' is ' + r1(d.cross.w) + ' px wide and ' + d.cross.stroke + ', expected white and at least 5 px'); }
    else if (d.cross) bad('dot ' + d.i + ' (' + want + ') has a cross on it: only a red dot has one');
  });
  if (B.sel < 0) { if (v.ring) bad('a dot is lit (the ring #bsr shows), expected none'); }
  else if (!v.ring) bad('dot ' + B.sel + ' must be lit: no ring #bsr shows');
  else {
    if (Math.abs(v.ring.x - X(B.sel)) > 1.5 || Math.abs(v.ring.y - Y(B.sel)) > 1.5) bad('the ring of the lit dot is at ' + r1(v.ring.x) + ', ' + r1(v.ring.y) + ', dot ' + B.sel + ' is at ' + r1(X(B.sel)) + ', ' + r1(Y(B.sel)));
    if (bShade(v.ring.stroke) !== 'yellow') bad('the ring of the lit dot must be orange, it is ' + bShade(v.ring.stroke) + ' (' + v.ring.stroke + ')');
  }
  if (!w.buzz) { if (v.buzz) bad('a red line of a wrong pair (#bzl) shows, expected none'); }
  else if (!v.buzz) bad('a wrong pair must show a red dashed line between dots ' + w.buzz.join(' and ') + ': no #bzl');
  else {
    const a = w.buzz[0], b = w.buzz[1], x0 = Math.min(X(a), X(b)), x1 = Math.max(X(a), X(b)), y0 = Math.min(Y(a), Y(b)), y1 = Math.max(Y(a), Y(b));
    if (v.buzz.l > x0 + 4 || v.buzz.r < x1 - 4 || v.buzz.t > y0 + 4 || v.buzz.b < y1 - 4 || v.buzz.l < x0 - 8 || v.buzz.r > x1 + 8 || v.buzz.t < y0 - 8 || v.buzz.b > y1 + 8) bad('the red line must run from dot ' + a + ' to dot ' + b + ' (' + r1(x0) + ', ' + r1(y0) + ' to ' + r1(x1) + ', ' + r1(y1) + '): it covers ' + r1(v.buzz.l) + ', ' + r1(v.buzz.t) + ' to ' + r1(v.buzz.r) + ', ' + r1(v.buzz.b));
    if (bShade(v.buzz.stroke) !== 'red') bad('the line of a wrong pair must be red, it is ' + bShade(v.buzz.stroke) + ' (' + v.buzz.stroke + ')');
    if (!v.buzz.dash || v.buzz.dash === 'none') bad('the line of a wrong pair must be dashed (stroke-dasharray ' + v.buzz.dash + ')');
  }
  /* running water: dashes along every pipe of the street and every line of the copy, and they move */
  const nf = w.flow ? [shown.length, made.length] : [0, 0], fl = v.run.filter(function (n) { return n === 'fl'; }).length;
  if (!eq(v.flow, nf)) bad((w.flow ? 'the water must run along every pipe in both pictures' : 'no water may run now') + ': dashes (class bf) on ' + v.flow[0] + ' street pipes and ' + v.flow[1] + ' lines of the copy, expected ' + nf[0] + ' and ' + nf[1]);
  if (w.flow && fl < nf[0] + nf[1]) bad('the dashes of running water must move: ' + fl + ' of ' + (nf[0] + nf[1]) + ' are animated');
  if (w.rest && v.run.length) bad('at rest nothing may move inside the pictures, but ' + v.run.length + ' animations run (' + v.run.slice(0, 4).join(', ') + ')');
  /* the words */
  if (!w.still && v.msg !== B.msg) bad('the talk line #bms says "' + v.msg + '", expected "' + B.msg + '"');
  if (v.verdict) {
    const want = v.cls === 'ok' ? 'green' : v.cls === 'no' ? 'red' : '';
    if (!want) bad('the bold words "' + v.verdict + '" have class "' + v.cls + '", expected ok or no');
    else if (nShade(v.vcol) !== want) bad('the bold words "' + v.verdict + '" have the class ' + v.cls + ', but they show in ' + nShade(v.vcol) + ' (' + v.vcol + '), expected ' + want);
    if (v.vweight < 600) bad('the words "' + v.verdict + '" are not bold (font-weight ' + v.vweight + ')');
  }
  if (w.cls !== undefined && v.cls !== w.cls) bad('the bold words of the talk line "' + v.verdict + '" have class "' + v.cls + '", expected "' + w.cls + '" (ok is green, no is red)');
  const tb = B.lv === 2 ? 'Test the copy' : '';
  if (v.test !== tb) bad('the Test button shows as "' + v.test + '", expected "' + tb + '" (it shows on level 3 only)');
  if (w.pulse !== undefined && v.pulse !== w.pulse) bad('the pulse is on "' + v.pulse + '", expected "' + w.pulse + '"');
  if (w.say !== undefined && v.say !== w.say) bad('the bar says "' + v.say + '", expected "' + w.say + '"');
  if (w.nxb !== undefined && v.nxb !== w.nxb) bad('the bar button reads "' + v.nxb + '", expected "' + w.nxb + '"');
  if (w.lesson !== undefined && v.lesson !== w.lesson) bad('the green line #fo2 reads "' + v.lesson + '", expected "' + w.lesson + '"');
  if (w.st !== undefined && v.st !== w.st) bad('the stars of the job #st2 read "' + v.st + '", expected "' + w.st + '"');
  if (w.tries !== undefined && v.tries[B.lv] !== w.tries) bad('the misses counted for this goal are ' + v.tries[B.lv] + ', expected ' + w.tries);
  await rulesNow(S, label);
  return v;
}
/* taps that move the robot's game on. A shut lid: it opens, and the talk line counts the open lids */
async function bLid(S, i, label) {
  const B = S.B, m = bHouses(B.lv).length;
  if (!(await tapEl(S, '#br .tz[data-l="' + i + '"]', label + ': the lid of manhole ' + (i + 1)))) return false;
  B.open[i] = 1;
  const n = bHouses(B.lv).filter(function (h) { return B.open[h]; }).length;
  B.msg = n < 2 ? 'Clank! Under each lid is a manhole: a way down to the pipes.' : 'Lids open: ' + n + ' of ' + m + '.' + (n < m ? '' : ' Every manhole is now a dot in the copy.');
  return true;
}
/* a dot of the copy. Returns what the gate's own rule says the tap does: sel, link, move or buzz, or none on a finished copy
   (the page lets a finished copy be), or null when the tap could not be sent */
async function bDot(S, i, label) {
  const B = S.B, L = BLEV[B.lv], N = L.l.length;
  let r = 'none';
  if (bCount(B.made) < N) {
    r = bRule(B, i);
    if (r === 'link') { const n = bCount(B.made); B.msg = n === N && B.lv < 2 ? 'The copy matches!' : 'Pipes copied: ' + n + ' of ' + N + '.'; if (n === N) B.sel = -1; }
    if (r === 'buzz') B.msg = 'No pipe between those two. Look at the real ' + (B.lv ? 'town' : 'street') + '.';
  }
  if (!(await tapEl(S, '#bc .tz[data-i="' + i + '"]', label + ': dot ' + i))) return null;
  return r;
}
/* the Test button of level 3. Returns true when the copy is the same as the town, null when the tap could not be sent */
async function bTest(S, label) {
  const B = S.B, n = bReach(B.lv, B.made).length, m = bReach(B.lv, bAll(B.lv)).length;
  if (!(await tapEl(S, '#btest', label + ': Test the copy'))) return null;
  B.tested = true;
  if (n === m) B.msg = 'Real town: ' + m + ' houses. Copy: ' + n + '. The same! Now my dad can trust his copy.';
  else B.msg = 'Real town: water from ' + m + ' houses reaches the tank. Copy: ' + n + '. Not the same!';
  return n === m;
}
/* the red line of a wrong pair goes after half a second: wait for it and say how long it stayed since t0 (-1: it never went) */
async function bLineGone(S, t0, label) {
  const ms = await S.page.waitForFunction('!document.getElementById("bzl")', null, { timeout: 4000, polling: 20 }).then(function () { return Date.now() - t0; }, function () { return -1; });
  if (ms < 0) S.fail(label + ': the red line of the wrong pair is still there after 4 s (spec 4.2: half a second)');
  else if (ms < 350 || ms > 1300) S.fail(label + ': the red line of the wrong pair stayed ' + ms + ' ms, expected about 500 (spec 4.2: half a second)');
  return ms;
}
/* the water of a finished copy runs for a few seconds and stops (Rest rule): wait for the dashes to go and say how long they ran since t0 */
async function bFlowEnd(S, t0, label) {
  const ms = await S.page.waitForFunction('!document.querySelector("#br .bf,#bc .bf")', null, { timeout: 12000, polling: 50 }).then(function () { return Date.now() - t0; }, function () { return -1; });
  if (ms < 0) S.fail(label + ': the dashes of running water still move after 12 s (Rest rule: a reward animation runs for a few seconds and stops)');
  else if (ms < 2500 || ms > 7000) S.fail(label + ': the dashes of running water ran for ' + ms + ' ms, expected a few seconds (the page aims at 4000)');
  return ms;
}
/* the robot child of job 2: real taps, real time. Level 1: one lid and a lit dot, then Back and Next (the level starts
   again), the lids in a mixed order and the dots along a chain. Level 2 by pairs, with a wrong pair on purpose (twice,
   for the hint, then two more close together) and a tap on the lit dot. Level 3 with its three tests, a wrong pair, and
   the test again while the water runs. Then Back and Next with every star won */
async function d2(S) {
  const p = S.page, GO = S.GO, L = 'job 2';
  if (!(await toJob(S, 2))) return;
  await p.evaluate(BREC);
  const t0 = await tot(p), st = { line: [], flow: [] };
  let r, t, a, v;
  /* what must have started moving after a tap: every name in want, and nothing else */
  const moved = async function (label, want) {
    await sleep(160);
    const got = (await bAnims(S)).sort(), w = want.slice().sort();
    if (JSON.stringify(got) !== JSON.stringify(w)) S.fail(label + ': what is new must move once, and nothing else: the animations that started are [' + got.join(', ') + '], expected [' + w.join(', ') + ']');
  };
  const flowNames = function (n) { const o = []; for (let i = 0; i < 2 * n; i++) o.push('fl on path.bf'); return o; };
  /* ---------- level 1: Drip Road ---------- */
  let lab = L + ' level 1';
  S.B = bFresh(0);
  await bSee(S, lab + ' as it opens', { say: GO[3][1][0], pulse: '', lesson: '', st: '☆☆☆', rest: true, tries: 0 });
  await shot(S, 'job2-level1-open');
  /* a level left half done starts again: one lid open and its dot lit, then Back and Next (spec 4.2: EN[2] loads the level) */
  if (!(await bLid(S, 1, lab + ', a first lid before leaving'))) return;
  await sleep(450);
  r = await bDot(S, 1, lab + ' before leaving');
  await bSee(S, lab + ' with one lid open and its dot lit, before leaving', { say: GO[3][1][0], pulse: '', lesson: '', tries: 0 });
  if (!(await tapEl(S, '#bk', lab + ': Back'))) return;
  await W(S, 'window.JOB===1', lab + ': Back opens job 1', 3000);
  if (!(await tapEl(S, '#nx', lab + ': Next job'))) return;
  await W(S, 'window.JOB===2', lab + ': Next opens job 2 again', 3000);
  S.B = bFresh(0);
  await sleep(150);
  await bSee(S, lab + ' after Back and Next: the level starts again', { say: GO[3][1][0], pulse: '', lesson: '', st: '☆☆☆', rest: true, tries: 0 });
  const order = [2, 0, 3, 1];
  for (let n = 0; n < 4; n++) {
    const i = order[n], ll = lab + ', lid ' + (n + 1) + ' (manhole ' + (i + 1) + ')', k = BLEV[0].l.findIndex(function (l) { return l[0] === i; });
    await bAnims(S);
    if (!(await bLid(S, i, ll))) return;
    await moved(ll + ': the lid slides aside, its pipe grows, its dot pops up', ['bs on #bo' + i, 'bg on #bp' + k, 'bp on #bd' + i]);
    await sleep(350);
    await bSee(S, ll, { say: GO[3][1][n < 3 ? 0 : 1], pulse: '', lesson: '', rest: true, tries: 0 });
    if (n === 1) await shot(S, 'job2-level1-two-lids');
  }
  /* a first dot is lit. A dot far away is no wrong pair: the light just moves, no red line, no miss */
  await bAnims(S);
  r = await bDot(S, 0, lab); if (r !== 'sel') S.fail(lab + ': the gate expected a first tap to light dot 0, its rule says ' + r);
  await moved(lab + ': a dot that is only lit', []);
  await bSee(S, lab + ' with dot 0 lit', { say: GO[3][1][1], rest: true, tries: 0 });
  await shot(S, 'job2-level1-dot-lit');
  r = await bDot(S, 3, lab); if (r !== 'move') S.fail(lab + ': the gate expected dot 0 then dot 3 to move the light, its rule says ' + r);
  await sleep(80);
  await bSee(S, lab + ' after dot 0 then dot 3, far apart', { say: GO[3][1][1], rest: true, tries: 0 });
  /* along a chain: 0, 1, 2, 3, 4. Each new line grows */
  for (const i of [0, 1, 2, 3, 4]) {
    const before = bCount(S.B.made), sel = S.B.sel;
    await bAnims(S); t = Date.now();
    r = await bDot(S, i, lab); if (r === null) return;
    const now = bCount(S.B.made);
    if (now < 4) {
      await moved(lab + ' chain, dot ' + i + ' (' + r + ')', r === 'link' ? ['bg on #bj' + BLEV[0].l.findIndex(function (l) { return l[0] === sel && l[1] === i || l[1] === sel && l[0] === i; })] : []);
      await bSee(S, lab + ' chain, after dot ' + i + ' (' + r + ', ' + now + ' of 4 pipes)', { say: GO[3][1][1], pulse: '', lesson: '', tries: 0 });
    }
    if (i > 0 && now !== before + 1) S.fail(lab + ': along the chain every tap copies one pipe: after dot ' + i + ' the gate has ' + now + ' pipes, before it ' + before);
  }
  await expTot(S, t0 + 1, lab + ': every pipe of Drip Road copied wins star 4');
  await moved(lab + ' won: the last line grows and the water runs', ['bg on #bj3'].concat(flowNames(4)));
  await bSee(S, lab + ' won', { flow: true, nxb: BWON, pulse: 'nxb', lesson: '★ ' + GO[3][2], st: '★☆☆', cls: 'ok', tries: 0 });
  await shot(S, 'job2-level1-won');
  st.flow.push(await bFlowEnd(S, t, lab));
  await sleep(120);
  await bSee(S, lab + ' at rest after the water has run', { rest: true, nxb: BWON, pulse: 'nxb', lesson: '★ ' + GO[3][2], cls: 'ok' });
  /* a finished copy takes no more taps */
  await bAnims(S);
  await bDot(S, 0, lab + ' finished'); await bDot(S, 1, lab + ' finished'); await sleep(200);
  await bSee(S, lab + ' finished, after two more taps on its dots', { rest: true, nxb: BWON, pulse: 'nxb', cls: 'ok' });
  a = await bAnims(S); if (a.length) S.fail(lab + ': taps on a finished copy started animations: ' + a.join(', '));
  await expTot(S, t0 + 1, lab + ': taps on a finished copy win nothing');
  if (!(await nextLevel(S, 'bcap', /^The real town: Puddlewick$/, L + ' level 2 opens'))) return;
  /* ---------- level 2: Puddlewick, by pairs ---------- */
  lab = L + ' level 2';
  S.B = bFresh(1);
  await sleep(100);
  await bSee(S, lab + ' as it opens', { say: GO[4][1], pulse: '', lesson: '', st: '★☆☆', rest: true, tries: 0 });
  await shot(S, 'job2-level2-open');
  /* a wrong pair on purpose: dot 1, then dot 5 right under it, where the town has no pipe */
  r = await bDot(S, 1, lab); await sleep(60);
  await bSee(S, lab + ' with dot 1 lit', { say: GO[4][1], tries: 0 });
  t = Date.now(); r = await bDot(S, 5, lab); if (r !== 'buzz') S.fail(lab + ': the gate expected dot 1 then dot 5 to be a wrong pair, its rule says ' + r);
  v = await bSee(S, lab + ' wrong pair 1 and 5', { buzz: [1, 5], say: GO[4][1], pulse: '', lesson: '', cls: 'no', tries: 1 });
  await shotNow(S, 'job2-level2-wrong-pair');
  st.line.push(await bLineGone(S, t, lab + ' wrong pair 1 and 5'));
  await bSee(S, lab + ' after the red line has gone', { say: GO[4][1], cls: 'no', rest: true, tries: 1 });
  await expTot(S, t0 + 1, lab + ': a wrong pair wins nothing');
  /* the same two again, the other way round: a second miss brings the hint */
  t = Date.now(); r = await bDot(S, 1, lab); if (r !== 'buzz') S.fail(lab + ': the gate expected dot 5 then dot 1 to be a wrong pair again, its rule says ' + r);
  await bSee(S, lab + ' wrong pair 5 and 1', { buzz: [5, 1], say: 'Hint: ' + GO[4][3], cls: 'no', tries: 2 });
  await shotNow(S, 'job2-level2-hint');
  st.line.push(await bLineGone(S, t, lab + ' wrong pair 5 and 1'));
  /* two more wrong pairs, the second while the red line of the first still shows: the new line keeps its own half second
     (the timer of the old line must not take it away). The two taps must be 180 to 450 ms apart for that to show; up to three goes */
  let tr = 2, gap = 0;
  for (let g = 0; g < 3 && (gap < 180 || gap > 450); g++) {
    const tA = Date.now(); r = await bDot(S, S.B.sel === 1 ? 5 : 1, lab); if (r !== 'buzz') S.fail(lab + ': the gate expected one more wrong pair between dots 1 and 5, its rule says ' + r);
    await sleep(Math.max(0, 250 - (Date.now() - tA)));
    t = Date.now(); r = await bDot(S, S.B.sel === 1 ? 5 : 1, lab); if (r !== 'buzz') S.fail(lab + ': the gate expected one more wrong pair between dots 1 and 5, its rule says ' + r);
    gap = t - tA; tr += 2;
    v = await S.page.evaluate(function () { const z = document.getElementById('bzl'); return z ? z.getAttribute('d') : ''; });
    if (!v) S.fail(lab + ': right after a wrong pair that came ' + gap + ' ms after another, no red line shows');
    a = await bLineGone(S, t, lab + ' a wrong pair ' + gap + ' ms after another (its red line keeps its own half second)');
    await bSee(S, lab + ' after ' + tr + ' wrong pairs', { say: 'Hint: ' + GO[4][3], cls: 'no', rest: true, tries: tr });
  }
  if (gap < 180 || gap > 450) S.fail(lab + ': the gate could not send two wrong pairs 180 to 450 ms apart in three goes (the last were ' + gap + ' ms apart), so it did not see whether a second red line keeps its own half second');
  /* pairs in an order of its own, from either end. The fourth pair starts right next to the last dot, where the town has no pipe: that is no wrong pair */
  const pairs = [[0, 1], [4, 3], [6, 5], [1, 2], [2, 6], [3, 2]];
  for (let n = 0; n < pairs.length; n++) for (let e = 0; e < 2; e++) {
    const i = pairs[n][e], before = bCount(S.B.made), sel = S.B.sel;
    await bAnims(S); t = Date.now();
    r = await bDot(S, i, lab); if (r === null) return;
    if (r === 'buzz') S.fail(lab + ': the gate\'s own rule says pair ' + pairs[n].join(' and ') + ' buzzes at dot ' + i + ' (it must not: spec 4.2, no unfair buzz)');
    const now = bCount(S.B.made);
    if (e === 1 && !S.B.made[BLEV[1].l.findIndex(function (l) { return l[0] === pairs[n][0] && l[1] === pairs[n][1] || l[1] === pairs[n][0] && l[0] === pairs[n][1]; })]) S.fail(lab + ': after pair ' + pairs[n].join(' and ') + ' the gate has no pipe between them');
    if (now < 6) {
      await moved(lab + ' pair ' + pairs[n].join(' and ') + ', dot ' + i + ' (' + r + ')', r === 'link' ? ['bg on #bj' + BLEV[1].l.findIndex(function (l) { return l[0] === sel && l[1] === i || l[1] === sel && l[0] === i; })] : []);
      await bSee(S, lab + ' pair ' + pairs[n].join(' and ') + ', after dot ' + i + ' (' + r + ', ' + now + ' of 6 pipes)', { say: 'Hint: ' + GO[4][3], pulse: '', lesson: '', tries: tr });
      if (now === 3 && now > before) await shot(S, 'job2-level2-three-pipes');
    }
    if (n === 0 && e === 1) {
      /* the lit dot tapped again changes nothing (spec 4.2: 'sel'). The light came to dot 1 along a pipe, so the dot right under it, where the town has no pipe, is still no wrong pair */
      r = await bDot(S, 1, lab); if (r !== 'sel') S.fail(lab + ': the gate expected a tap on the lit dot 1 to change nothing, its rule says ' + r);
      await bSee(S, lab + ' the lit dot 1 tapped again', { say: 'Hint: ' + GO[4][3], pulse: '', lesson: '', tries: tr });
      r = await bDot(S, 5, lab); if (r !== 'move') S.fail(lab + ': the gate expected dot 5 after the lit dot 1 was tapped again to be no wrong pair, its rule says ' + r);
      await bSee(S, lab + ' dot 5 after the lit dot 1 was tapped again (no wrong pair: the light came along a pipe)', { say: 'Hint: ' + GO[4][3], pulse: '', lesson: '', tries: tr });
    }
  }
  await expTot(S, t0 + 2, lab + ': every pipe of Puddlewick copied wins star 5');
  await moved(lab + ' won: the last line grows and the water runs', ['bg on #bj2'].concat(flowNames(6)));
  await bSee(S, lab + ' won', { flow: true, nxb: BWON, pulse: 'nxb', lesson: '★ ' + GO[4][2], st: '★★☆', cls: 'ok', tries: tr });
  await shot(S, 'job2-level2-won');
  st.flow.push(await bFlowEnd(S, t, lab));
  await sleep(120);
  await bSee(S, lab + ' at rest after the water has run', { rest: true, nxb: BWON, pulse: 'nxb', lesson: '★ ' + GO[4][2], cls: 'ok' });
  if (!(await nextLevel(S, 'bcap', /^The real town$/, L + ' level 3 opens'))) return;
  /* ---------- level 3: the copy made in a rush. Its tests say 4, then 6, then 8 houses ---------- */
  lab = L + ' level 3';
  S.B = bFresh(2);
  await sleep(100);
  await bSee(S, lab + ' as it opens', { say: GO[5][1][0], pulse: 'btest', lesson: '', st: '★★☆', rest: true, tries: 0 });
  await shot(S, 'job2-level3-open');
  const hd = bHouses(2).map(function (i) { return 'bp on #bd' + i; });
  await bAnims(S);
  r = await bTest(S, lab + ' first test'); if (r !== false) S.fail(lab + ': the gate expected the rushed copy to fail its first test');
  await sleep(450); a = await bAnims(S);
  hd.forEach(function (x) { if (a.indexOf(x) < 0) S.fail(lab + ' first test: every house dot must pop when the test colours it: "' + x + '" did not start (started: ' + a.join(', ') + ')'); });
  await bSee(S, lab + ' after the first test (4 houses)', { say: GO[5][1][1], pulse: '', lesson: '', cls: 'no', rest: true, tries: 1 });
  if (S.B.msg !== 'Real town: water from 8 houses reaches the tank. Copy: 4. Not the same!') S.fail(lab + ': by the gate\'s own count the first test must say 8 and 4, it makes "' + S.B.msg + '"');
  await shot(S, 'job2-level3-test-4');
  await expTot(S, t0 + 2, lab + ': a test that is not the same wins nothing');
  /* the pipe from dot 1 to dot 2. After the test the colours follow the copy */
  await bDot(S, 1, lab); await sleep(60);
  await bSee(S, lab + ' with dot 1 lit after a test', { say: GO[5][1][1], pulse: '', tries: 1 });
  r = await bDot(S, 2, lab); if (r !== 'link') S.fail(lab + ': the gate expected dot 1 then dot 2 to copy a pipe, its rule says ' + r);
  await sleep(350);
  await bSee(S, lab + ' with the pipe from dot 1 to dot 2', { say: GO[5][1][1], pulse: '', rest: true, tries: 1 });
  r = await bTest(S, lab + ' second test'); await sleep(450);
  await bSee(S, lab + ' after the second test (6 houses)', { say: 'Hint: ' + GO[5][3], pulse: '', cls: 'no', rest: true, tries: 2 });
  if (S.B.msg !== 'Real town: water from 8 houses reaches the tank. Copy: 6. Not the same!') S.fail(lab + ': by the gate\'s own count the second test must say 8 and 6, it makes "' + S.B.msg + '"');
  await shot(S, 'job2-level3-test-6-hint');
  /* a wrong pair on this level too: dots 4 and 8 are next to each other with no pipe */
  await bDot(S, 4, lab); t = Date.now(); r = await bDot(S, 8, lab); if (r !== 'buzz') S.fail(lab + ': the gate expected dot 4 then dot 8 to be a wrong pair, its rule says ' + r);
  await bSee(S, lab + ' wrong pair 4 and 8', { buzz: [4, 8], cls: 'no', pulse: '', tries: 3 });
  st.line.push(await bLineGone(S, t, lab + ' wrong pair 4 and 8'));
  /* the pipe from dot 9 to dot 5: every pipe is copied, nothing stays lit, the Test button pulses */
  await bDot(S, 9, lab); r = await bDot(S, 5, lab); if (r !== 'link') S.fail(lab + ': the gate expected dot 9 then dot 5 to copy the last pipe, its rule says ' + r);
  await sleep(350);
  await bSee(S, lab + ' with every pipe copied', { pulse: 'btest', lesson: '', rest: true, tries: 3 });
  await shot(S, 'job2-level3-all-pipes');
  await bAnims(S); t = Date.now();
  r = await bTest(S, lab + ' third test'); if (r !== true) S.fail(lab + ': the gate expected the full copy to pass its test');
  await expTot(S, t0 + 3, lab + ': a copy that is the same as the town wins star 6');
  await bSee(S, lab + ' won', { flow: true, nxb: BALL, pulse: 'nxb', lesson: '★ ' + GO[5][2], st: '★★★', cls: 'ok' });
  if (S.B.msg !== 'Real town: 8 houses. Copy: 8. The same! Now my dad can trust his copy.') S.fail(lab + ': by the gate\'s own count the third test must say 8 and 8, it makes "' + S.B.msg + '"');
  await shot(S, 'job2-level3-won');
  /* the Test button again about 2 s later, while the water still runs: the water runs on for its own few seconds
     (the timer of the first run must not stop it), and there is no new star */
  await sleep(Math.max(0, 2000 - (Date.now() - t)));
  const tw = t; t = Date.now(); r = await bTest(S, lab + ' the test again while the water runs'); await sleep(200);
  if (t - tw > 3200) S.fail(lab + ': the gate pressed Test again only ' + (t - tw) + ' ms after the win, too late to see whether the second run of the water keeps its own time');
  await bSee(S, lab + ' tested again ' + (t - tw) + ' ms after the win', { flow: true, nxb: BALL, pulse: 'nxb', lesson: '★ ' + GO[5][2], st: '★★★', cls: 'ok' });
  await expTot(S, t0 + 3, lab + ': a test again wins no new star');
  st.flow.push(await bFlowEnd(S, t, lab + ' after a test again ' + (t - tw) + ' ms into the first run'));
  await sleep(120);
  await bSee(S, lab + ' at rest after the water has run', { rest: true, nxb: BALL, pulse: 'nxb', lesson: '★ ' + GO[5][2], cls: 'ok' });
  /* Back and Next: with every star won the job opens the rushed copy again, to play with. The other missing pipe first gives 6 as well, and counts no miss */
  if (!(await toJob(S, 1)) || !(await toJob(S, 2))) return;
  lab = L + ' again with every star won';
  S.B = bFresh(2);
  await sleep(100);
  await bSee(S, lab, { nxb: BALL, pulse: 'nxb', lesson: '', st: '★★★', rest: true, tries: 3 });
  await bDot(S, 5, lab); await bDot(S, 9, lab); await sleep(350);
  r = await bTest(S, lab); await sleep(450);
  await bSee(S, lab + ' after a test with only the pipe from dot 9 to dot 5', { nxb: BALL, pulse: 'nxb', cls: 'no', rest: true, tries: 3 });
  if (S.B.msg !== 'Real town: water from 8 houses reaches the tank. Copy: 6. Not the same!') S.fail(lab + ': by the gate\'s own count that test must say 8 and 6, it makes "' + S.B.msg + '"');
  await expTot(S, t0 + 3, lab + ': the star count stays');
  S.b2 = 'job 2: the red line of a wrong pair stayed ' + st.line.join(', ') + ' ms; the water of a finished copy ran ' + st.flow.join(', ') + ' ms';
}
/* in jobs 2 and 4: the wide "You won a star! Next →" button opens the next level */
async function nextLevel(S, id, re, label) {
  const ok = await W(S, 'var b=document.getElementById("nxb");!!b&&!b.hidden&&/Next →/.test(b.textContent)', label + ': after a star the bar should show the button "You won a star! Next →"', 4000);
  if (!ok) return false;
  if (!(await tapEl(S, '#nxb', label + ': Next button'))) return false;
  return T(S, id, re, label, 4000);
}

/* ---- jobs 3 and 4 (spec section 3): RUN in stage 2 against the real page, and against broken copies of it ----
   The gate keeps its own copy of the pipe line of spec 3.1 (NLEV, nModel, nCost), so it can say what every test must
   show: the colour of each pipe, the manholes that flood, the water in each tank, the coins. The robot also keeps its
   own idea of the plan (S.R: level, pipe sizes, tanks, storm). Its taps move that plan on by the rules of spec 3.3, and
   after every tap the words and the picture on the page are compared with it (nSee).
   Hooks of the page that the gate reads: the pipe rects #np0..3 (fill = colour, height = thickness), the water rect of a
   dug tank #nk0..3 (it comes right after the box of its tank), the body of each house #nh0..3, the tap zones
   .tz[data-p] and .tz[data-t], one <ellipse> for each puddle. */
const NCAP = [6, 10, 16], NWORD = ['small', 'medium', 'big'], NTHICK = [10, 18, 28], NSTORM = [['Light', 0.5], ['Heavy', 1], ['Monster', 2]];
const NLEV = [
  { n: 'Drip Road', q: [3, 3, 4, 3], ps: [1, 1, 0, 1], st: [1, 0, 2] },
  { n: 'Soggy Lane', q: [4, 4, 2, 2], ps: [1, 0, 2, 2], st: [1], b: 2 },
  { n: 'Drip Road', q: [3, 3, 4, 3], ps: [1, 1, 0, 1], st: [1], b: 3, tk: 1 },
  { n: 'Plop Hill', q: [5, 3, 3, 2], ps: [1, 0, 1, 1], st: [1], b: 5, tk: 1, pu: 1 },
  { n: 'Splash Street', q: [2, 5, 2, 5], ps: [0, 0, 0, 1], st: [2, 1], b: 7, tk: 1, pu: 1 }];
const NLEG3 = 'Green: room. Yellow: nearly full. Red: flooding. Tap a pipe to change its size.';
/* a fresh plan for level lv: start sizes, no tanks, its first storm */
function nFresh(lv) { return { lv: lv, ps: NLEV[lv].ps.slice(), tk: [0, 0, 0, 0], storm: NLEV[lv].st[0] }; }
/* what a storm does to a plan (spec 3.1): for each manhole the colour of its pipe, the buckets that flood, how full its tank is */
function nModel(R, storm) {
  const L = NLEV[R.lv], s = NSTORM[storm === undefined ? R.storm : storm][1], out = { col: [], fl: [], water: [], tot: 0, floods: [] };
  let inn = 0;
  for (let i = 0; i < 4; i++) {
    const f = inn + L.q[i] * s, c = NCAP[R.ps[i]], t = R.tk[i] ? Math.min(4, Math.max(0, f - c)) : 0, fl = Math.max(0, f - c - t);
    out.col.push(fl > 0 ? 'red' : f / c >= 0.7 ? 'yellow' : 'green'); out.fl.push(fl); out.water.push(R.tk[i] ? t / 4 : null); out.tot += fl;
    if (fl > 0) out.floods.push(i + 1);
    inn = Math.min(c, f);
  }
  return out;
}
/* the coins a plan costs: a pipe size 2, a pump size 1, a tank 3 */
function nCost(R) { const L = NLEV[R.lv]; let c = 0; for (let i = 0; i < 4; i++) c += (R.ps[i] - L.ps[i]) * (L.pu && i === 3 ? 1 : 2) + (R.tk[i] ? 3 : 0); return c; }
/* the name of a fill colour, whatever its exact shade */
function nCol(v) {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(v || '');
  if (!m) return 'no colour (' + v + ')';
  const r = parseInt(m[1], 16), g = parseInt(m[2], 16), b = parseInt(m[3], 16);
  if (Math.max(r, g, b) - Math.min(r, g, b) < 30) return 'grey';
  if (r > 150 && g < 110 && b < 120) return 'red';
  if (r > 180 && g > 130 && b < 100) return 'yellow';
  if (g > r + 30 && g > b + 30) return 'green';
  return 'another colour (' + v + ')';
}
/* a colour as the browser reports it ("rgb(179, 38, 30)"): its three numbers (null: no colour), and its name */
function nRgb(v) { const m = /^rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(v || ''); return m ? [+m[1], +m[2], +m[3]] : null; }
function nShade(v) { const c = nRgb(v); return c ? nCol('#' + c.map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join('')) : 'no colour (' + v + ')'; }
/* runs in the page: what a child can see of the pipe line right now */
function NLOOK() {
  function vis(e) { if (!e) return false; const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none'; }
  const $ = function (i) { return document.getElementById(i); }, nt = $('nt'), o = {};
  const zx = [0, 1, 2, 3].map(function (i) { const z = nt.querySelector('.tz[data-p="' + i + '"]'); return z ? z.getBBox().x : NaN; });
  /* the number of the manhole nearest to x: manhole i stands where the tap zone of pipe i starts */
  function hole(x) { let k = -1, d = 1e9; zx.forEach(function (v, i) { if (Math.abs(v - x) < d) { d = Math.abs(v - x); k = i; } }); return k + 1; }
  const tx = Array.prototype.map.call(nt.querySelectorAll('text'), function (t) { const b = t.getBBox(); return { t: t.textContent.trim(), x: b.x + b.width / 2 }; });
  function pick(re) { return tx.filter(function (t) { return re.test(t.t); }).sort(function (a, b) { return a.x - b.x; }); }
  o.fills = [0, 1, 2, 3].map(function (i) { const e = $('np' + i); return e ? e.getAttribute('fill') : 'missing'; });
  o.sizes = pick(/^(small|medium|big)$/).map(function (t) { return t.t; });
  o.names = pick(/^(pipe [1-4]|pump)$/).map(function (t) { return t.t; });
  o.floods = pick(/^Floods!$/).map(function (t) { return hole(t.x); });
  o.puddles = Array.prototype.map.call(nt.querySelectorAll('ellipse'), function (e) { const b = e.getBBox(); return hole(b.x + b.width / 2); }).sort();
  o.sign = tx.length ? tx[0].t : '';
  o.works = tx.some(function (t) { return t.t === 'works →'; });
  o.pipeZones = nt.querySelectorAll('.tz[data-p]').length; o.tankZones = nt.querySelectorAll('.tz[data-t]').length;
  o.dotted = nt.querySelectorAll('[stroke-dasharray]').length;
  o.tankWords = pick(/^tank$/).length;
  o.water = [0, 1, 2, 3].map(function (i) { const e = $('nk' + i), b = e && e.previousElementSibling; return e && b && b.getBBox().height > 0 ? Math.round(e.getBBox().height / b.getBBox().height * 1000) / 1000 : null; });
  o.pumps = nt.querySelectorAll('circle').length;
  /* how thick each pipe is drawn, and how tall the body of each house is (0: the hook is missing) */
  o.thick = [0, 1, 2, 3].map(function (i) { const e = $('np' + i); return e ? Math.round(e.getBBox().height * 10) / 10 : 0; });
  o.house = [0, 1, 2, 3].map(function (i) { const e = $('nh' + i); return e ? Math.round(e.getBBox().height * 10) / 10 : 0; });
  const res = $('nres'), b = res.querySelector('b');
  o.res = res.textContent.replace(/\s+/g, ' ').trim(); o.verdict = b ? b.textContent.trim() : ''; o.cls = b ? b.className : '';
  const co = $('nco');
  o.coins = { shown: vis(co), text: co.textContent.replace(/\s+/g, ' ').trim(), discs: co.querySelectorAll('.cn').length, faded: Array.prototype.filter.call(co.querySelectorAll('.cn'), function (e) { return +getComputedStyle(e).opacity < 0.6; }).length, red: !!co.querySelector('.no') };
  o.storms = [0, 1, 2].map(function (i) { const e = $('nst' + i); return !e ? 'missing' : !vis(e) ? 'hidden' : e.getAttribute('aria-pressed') === 'true' ? 'picked' : 'shown'; });
  /* the look, as the browser draws it: the outline of each storm button ('' when it has none of 3 px or more),
     the colour and the weight of the bold verdict, the colour of the coin words that say "too many" */
  o.outl = [0, 1, 2].map(function (i) { const e = $('nst' + i); if (!e) return ''; const c = getComputedStyle(e); return c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) >= 3 ? c.outlineColor : ''; });
  o.vcol = b ? getComputedStyle(b).color : ''; o.vweight = b ? +getComputedStyle(b).fontWeight : 0;
  const cno = co.querySelector('.no'); o.coins.col = cno ? getComputedStyle(cno).color : '';
  const te = $('ntest'), tr = te.getBoundingClientRect();
  o.test = te.textContent.trim() + (te.disabled ? ' (disabled)' : ''); o.testBottom = tr.bottom + window.scrollY; o.ih = innerHeight;
  const pu = document.querySelector('.pu'); o.pulse = pu ? pu.id || pu.tagName.toLowerCase() : '';
  o.legend = $('nlg').textContent.replace(/\s+/g, ' ').trim();
  o.h3 = $('h3').textContent.trim();
  const fo = $('fo3'); o.lesson = vis(fo) ? fo.textContent.trim() : '';
  const say = $('say'), nxb = $('nxb'); o.say = vis(say) ? say.textContent.trim() : ''; o.nxb = vis(nxb) ? nxb.textContent.trim() : '';
  return o;
}
/* compare what the page shows with the robot's plan S.R. Always checked: the street sign, the names and size words under
   the pipes, the tap zones, the dotted boxes, the pump, the storm buttons, the coins, the legend, the heading, and the
   phone rules (sizes, sideways scroll). w.tested true: the picture shows the result of the picked storm on the plan
   (colours, puddles, "Floods!", water in the tanks); false: untested, every pipe grey; 'any': not compared.
   Optional: w.res (the whole result line, a regex), w.cls (class of the bold verdict), w.pulse (id that pulses, '' none),
   w.say, w.nxb, w.lesson, w.test (the words on the Test button). Returns what was seen. */
async function nSee(S, label, w) {
  w = w || {};
  const v = await S.page.evaluate(NLOOK), R = S.R, L = NLEV[R.lv], bad = function (m) { S.fail(label + ': ' + m); };
  const eq = function (a, b) { return JSON.stringify(a) === JSON.stringify(b); }, cols = v.fills.map(nCol);
  const names = [0, 1, 2, 3].map(function (i) { return L.pu && i === 3 ? 'pump' : 'pipe ' + (i + 1); }), sizes = R.ps.map(function (p) { return NWORD[p]; }), dug = R.tk.filter(Boolean).length;
  if (v.sign !== L.n) bad('the street sign reads "' + v.sign + '", the street is ' + L.n);
  if (!eq(v.names, names)) bad('the names under the pipes read [' + v.names.join(', ') + '], expected [' + names.join(', ') + ']');
  if (!eq(v.sizes, sizes)) bad('the size words under the pipes read [' + v.sizes.join(', ') + '], the taps so far make them [' + sizes.join(', ') + ']');
  if (!v.works) bad('the words "works →" are missing at the end of the line');
  if (v.pipeZones !== 4) bad(v.pipeZones + ' pipe tap zones (.tz[data-p]) in the picture, expected 4');
  if (v.tankZones !== (L.tk ? 4 : 0)) bad(v.tankZones + ' tank tap zones (.tz[data-t]) in the picture, expected ' + (L.tk ? 4 : 0) + (L.tk ? '' : ' (no tanks on this street)'));
  if (v.tankWords !== (L.tk ? 4 : 0)) bad('the word "tank" shows ' + v.tankWords + ' times, expected ' + (L.tk ? 4 : 0));
  if (v.dotted !== (L.tk ? 4 - dug : 0)) bad(v.dotted + ' dotted boxes, expected ' + (L.tk ? 4 - dug : 0) + ' (' + dug + ' tanks dug)');
  if (v.pumps !== (L.pu ? 1 : 0)) bad(v.pumps + ' pump symbols (circles) in the picture, expected ' + (L.pu ? 1 : 0));
  /* spec 3.2: a pipe is drawn by its size (about 10, 18 and 28 thick), a house by its water (more water, bigger house) */
  R.ps.forEach(function (p, i) { if (Math.abs(v.thick[i] - NTHICK[p]) > 3) bad(names[i] + ' is ' + NWORD[p] + ' but it is drawn ' + v.thick[i] + ' thick, expected about ' + NTHICK[p] + ' (small 10, medium 18, big 28)'); });
  if (v.house.some(function (h) { return !(h > 0); })) bad('the house bodies #nh0..3 are missing or flat: their heights are [' + v.house.join(', ') + ']');
  else if (L.q.some(function (a, i) { return L.q.some(function (b, j) { return (a > b) !== (v.house[i] > v.house[j]); }); })) bad('the houses are [' + v.house.join(', ') + '] tall and give [' + L.q.join(', ') + '] buckets: more water must mean a bigger house, the same water the same house');
  const st = [0, 1, 2].map(function (i) { return L.st.length < 2 || L.st.indexOf(i) < 0 ? 'hidden' : i === R.storm ? 'picked' : 'shown'; });
  if (!eq(v.storms, st)) bad('the storm buttons Light, Heavy, Monster are [' + v.storms.join(', ') + '], expected [' + st.join(', ') + ']');
  /* spec 3.3: the picked storm has a dark outline. A child cannot see aria-pressed, so the outline is measured too */
  v.storms.forEach(function (s, i) {
    const c = nRgb(v.outl[i]), dark = c && 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2] < 110;
    if (s === 'picked' && !dark) bad('the picked ' + NSTORM[i][0] + ' storm button has no dark outline (its outline: ' + (v.outl[i] || 'none') + ')');
    if (s === 'shown' && v.outl[i]) bad('the ' + NSTORM[i][0] + ' storm button is not picked, but it has an outline (' + v.outl[i] + ') like the picked one');
  });
  if (!L.b) { if (v.coins.shown) bad('the coin row #nco shows in job 3: "' + v.coins.text + '"'); }
  else {
    const c = nCost(R), want = 'Spent ' + c + ' of ' + L.b + ' coins' + (c > L.b ? ': too many!' : '');
    if (!v.coins.shown) bad('the coin row #nco does not show');
    if (v.coins.text !== want) bad('the coin row reads "' + v.coins.text + '", expected "' + want + '"');
    if (v.coins.discs !== L.b) bad(v.coins.discs + ' coin discs, expected ' + L.b);
    if (v.coins.faded !== Math.min(c, L.b)) bad(v.coins.faded + ' coin discs are faded, expected ' + Math.min(c, L.b) + ' (spent ' + c + ' of ' + L.b + ')');
    if (v.coins.red !== (c > L.b)) bad('the coin words are ' + (v.coins.red ? '' : 'not ') + 'red with ' + c + ' of ' + L.b + ' coins spent');
    if (v.coins.red && nShade(v.coins.col) !== 'red') bad('the coin words "' + v.coins.text + '" have the class no, but they show in ' + nShade(v.coins.col) + ' (' + v.coins.col + '), expected red');
  }
  const leg = L.b ? 'Bigger pipe: 2 coins.' + (L.tk ? ' Tank: 3 coins.' : '') + (L.pu ? ' Stronger pump: 1 coin.' : '') : NLEG3;
  if (v.legend !== leg) bad('the legend #nlg reads "' + v.legend + '", expected "' + leg + '"');
  const h3 = L.b ? 'Job 4 of 5: Pick the fix' : 'Job 3 of 5: Test a storm';
  if (v.h3 !== h3) bad('the heading #h3 reads "' + v.h3 + '", expected "' + h3 + '"');
  if (w.tested === true) {
    const m = nModel(R);
    if (!eq(cols, m.col)) bad('the pipes are [' + cols.join(', ') + '], the ' + NSTORM[R.storm][0] + ' storm on pipes [' + sizes.join(', ') + ']' + (dug ? ' with tanks at [' + R.tk.map(function (t, i) { return t ? i + 1 : 0; }).filter(Boolean).join(', ') + ']' : '') + ' makes them [' + m.col.join(', ') + ']');
    if (!eq(v.floods, m.floods)) bad('"Floods!" shows at manholes [' + v.floods.join(', ') + '], expected [' + m.floods.join(', ') + ']');
    if (!eq(v.puddles, m.floods)) bad('puddles show at manholes [' + v.puddles.join(', ') + '], expected [' + m.floods.join(', ') + ']');
    if (!eq(v.water, m.water)) bad('the tanks are filled [' + v.water.join(', ') + '] (1 = full), expected [' + m.water.join(', ') + ']');
  } else if (w.tested === false) {
    if (!eq(cols, ['grey', 'grey', 'grey', 'grey'])) bad('untested, every pipe must be grey: they are [' + cols.join(', ') + ']');
    if (v.floods.length || v.puddles.length) bad('untested, no flood may show: "Floods!" at [' + v.floods.join(', ') + '], puddles at [' + v.puddles.join(', ') + ']');
    const empty = R.tk.map(function (t) { return t ? 0 : null; });
    if (!eq(v.water, empty)) bad('untested, a dug tank is empty: the tanks are filled [' + v.water.join(', ') + '], expected [' + empty.join(', ') + ']');
  }
  /* numbers in the result line. Job 3 shows no flood numbers (spec 3.1: its Light storm can flood by half a bucket).
     In job 4 a plan that is not tested must not keep the flood number of another plan (level 4 opens with "by 18 buckets") */
  const nb = /(\d+(?:\.\d+)?) buckets?/.exec(v.res);
  if (!L.b && nb) bad('job 3 shows no flood numbers, but #nres says "' + v.res.slice(0, 120) + '"');
  if (L.b && nb && w.tested === false && +nb[1] !== nModel(R).tot) bad('the plan has changed and is not tested, but #nres says "' + v.res.slice(0, 120) + '": this plan floods by ' + nModel(R).tot + ' buckets in a ' + NSTORM[R.storm][0] + ' storm, so that number belongs to another plan');
  if (w.res && !w.res.test(v.res)) bad('#nres should match ' + w.res + ', it says "' + v.res.slice(0, 200) + '"');
  if (w.cls !== undefined && v.cls !== w.cls) bad('the verdict "' + v.verdict + '" has class "' + v.cls + '", expected "' + w.cls + '" (ok is green, no is red)');
  /* a verdict on show is bold, and its colour is the one its class stands for (spec 3.3: green .ok, red .no) */
  if (v.verdict) {
    const want = v.cls === 'ok' ? 'green' : v.cls === 'no' ? 'red' : '';
    if (!want) bad('the verdict "' + v.verdict + '" has class "' + v.cls + '", expected ok or no');
    else if (nShade(v.vcol) !== want) bad('the verdict "' + v.verdict + '" has the class ' + v.cls + ', but it shows in ' + nShade(v.vcol) + ' (' + v.vcol + '), expected ' + want);
    if (v.vweight < 600) bad('the verdict "' + v.verdict + '" is not bold (font-weight ' + v.vweight + ')');
  }
  if (w.pulse !== undefined && v.pulse !== w.pulse) bad('the pulse is on "' + v.pulse + '", expected "' + w.pulse + '"');
  if (w.say !== undefined && v.say !== w.say) bad('the bar says "' + v.say + '", expected "' + w.say + '"');
  if (w.nxb !== undefined && v.nxb !== w.nxb) bad('the bar button reads "' + v.nxb + '", expected "' + w.nxb + '"');
  if (w.lesson !== undefined && v.lesson !== w.lesson) bad('the green line #fo3 reads "' + v.lesson + '", expected "' + w.lesson + '"');
  if (w.test !== undefined && v.test !== w.test) bad('the Test button reads "' + v.test + '", expected "' + w.test + '"');
  await rulesNow(S, label);
  return v;
}
/* taps that move the robot's plan on (spec 3.3). A pipe: one size bigger; after big comes small in job 3 and the start size in job 4 */
async function pipe(S, i, times, label) {
  for (let k = 0; k < times; k++) {
    if (!(await tapEl(S, '#nt .tz[data-p="' + i + '"]', label + ': pipe ' + (i + 1)))) return false;
    const R = S.R, L = NLEV[R.lv];
    R.ps[i] = R.ps[i] < 2 ? R.ps[i] + 1 : L.b ? L.ps[i] : 0;
    await sleep(100);
  }
  return true;
}
/* a dotted box: dig the tank, or fill it in */
async function tank(S, i, label) {
  if (!(await tapEl(S, '#nt .tz[data-t="' + i + '"]', label + ': tank box at manhole ' + (i + 1)))) return false;
  S.R.tk[i] = S.R.tk[i] ? 0 : 1;
  await sleep(100);
  return true;
}
async function pickStorm(S, k, label) {
  if (!(await tapEl(S, '#nst' + k, label + ': ' + NSTORM[k][0] + ' storm button'))) return false;
  S.R.storm = k;
  await sleep(100);
  return true;
}
/* runs in the page before a test: writes down, with its time, every change of the picture and of the result line, and every tap */
function NREC() {
  const nt = document.getElementById('nt'), res = document.getElementById('nres'), log = window.__nlog = [], t0 = performance.now();
  window.__ndone = 0;
  function note(why, id) {
    log.push({ t: performance.now() - t0, why: why, id: id || '', fills: [0, 1, 2, 3].map(function (i) { const e = document.getElementById('np' + i); return e ? e.getAttribute('fill') : ''; }), pud: nt.querySelectorAll('ellipse').length, said: nt.textContent.split('Floods!').length - 1, bold: !!res.querySelector('b'), res: res.textContent.replace(/\s+/g, ' ').trim().slice(0, 60) });
  }
  if (window.__nobs) window.__nobs.disconnect();
  window.__nobs = new MutationObserver(function (recs) {
    const r = recs.some(function (x) { return x.target === res || res.contains(x.target); }), p = recs.some(function (x) { return x.target === nt; });
    note(r && p ? 'both' : r ? 'result' : 'picture');
    /* the verdict: after the tap on the Test button, a change of the result line that leaves bold words in it */
    if (r && !window.__ndone && log.some(function (e) { return e.why === 'tap' && e.id === 'ntest'; }) && res.querySelector('b')) window.__ndone = performance.now() - t0;
  });
  window.__nobs.observe(nt, { childList: true });
  window.__nobs.observe(res, { childList: true, characterData: true, subtree: true });
  window.__nnote = note;
  if (!window.__nclick) {
    window.__nclick = 1;
    document.addEventListener('click', function (e) { const t = e.target.closest ? e.target.closest('button,.tz') : null; if (t && window.__nnote) window.__nnote('tap', t.id || (t.getAttribute('data-p') !== null ? 'pipe' + t.getAttribute('data-p') : 'tank' + t.getAttribute('data-t'))); }, true);
  }
}
/* judge the record of one test against spec 3.3: the test plays down the line, every 250 ms the next pipe takes its
   colour, a manhole that floods gets its puddle together with its pipe, then the verdict. m: the gate's model of the result.
   mid: the taps the robot made while it played (they must have landed before the verdict to prove anything) */
function nPlay(S, log, m, label, mid) {
  const first = log.findIndex(function (e) { return e.why === 'tap' && e.id === 'ntest'; });
  if (first < 0) { S.fail(label + ': the tap on "Test the storm" did not reach the button (no click on #ntest)'); return; }
  const t0 = log[first].t, ev = log.slice(first + 1).filter(function (e) { return e.why !== 'tap'; }).map(function (e) { const c = e.fills.map(nCol); return { t: e.t - t0, why: e.why, c: c, n: c.filter(function (x) { return x !== 'grey'; }).length, pud: e.pud, said: e.said, bold: e.bold, res: e.res }; });
  const r1 = function (x) { return Math.round(x); }, at = [], seq = [];
  let vt = -1, low = 0, lastN = 0;
  ev.forEach(function (e) {
    if (vt >= 0) return; /* what comes after the verdict is not the play */
    if (e.why !== 'picture' && e.bold) { vt = e.t; if (e.n !== 4) S.fail(label + ': the verdict came ' + r1(e.t) + ' ms after the tap, while only ' + e.n + ' of the 4 pipes had their colour'); return; }
    if (e.why === 'result') return;
    seq.push(e.n);
    if (e.n < lastN) low++;
    lastN = e.n;
    /* the coloured pipes are the first n of the line, in the colours of the model, with the puddles of the manholes passed so far */
    const want = m.col.map(function (x, i) { return i < e.n ? x : 'grey'; }), nf = m.fl.filter(function (x, i) { return i < e.n && x > 0; }).length;
    if (JSON.stringify(e.c) !== JSON.stringify(want)) S.fail(label + ': ' + r1(e.t) + ' ms into the test the pipes are [' + e.c.join(', ') + '], expected [' + want.join(', ') + '] (the test plays down the line)');
    if (e.pud !== nf || e.said !== nf) S.fail(label + ': ' + r1(e.t) + ' ms into the test, with ' + e.n + ' pipes coloured, ' + e.pud + ' puddles and ' + e.said + ' "Floods!" show, expected ' + nf + ' (a manhole that floods gets its puddle together with its pipe)');
    if (at[e.n] === undefined) at[e.n] = e.t;
  });
  if (low) S.fail(label + ': the test started again or went back while it played: the number of coloured pipes went ' + seq.join(', '));
  for (let k = 1; k <= 4; k++) if (at[k] === undefined) { S.fail(label + ': the pipes must take their colours one by one: the number of coloured pipes went ' + (seq.join(', ') || 'nowhere') + ' (no moment with exactly ' + k + ')'); return; }
  if (at[1] > 200) S.fail(label + ': the first pipe took its colour ' + r1(at[1]) + ' ms after the tap (it must start at once)');
  for (let k = 2; k <= 4; k++) { const g = at[k] - at[k - 1]; if (g < 235 || g > 700) S.fail(label + ': pipe ' + k + ' took its colour ' + r1(g) + ' ms after pipe ' + (k - 1) + ' (spec: every 250 ms)'); }
  if (vt < 0) S.fail(label + ': no verdict was recorded after the pipes took their colours');
  else { const g = vt - at[4]; if (g < 235 || g > 700) S.fail(label + ': the verdict came ' + r1(g) + ' ms after the last pipe took its colour (spec: 250 ms)'); }
  if (mid && mid.length) {
    const taps = log.slice(first + 1).filter(function (e) { return e.why === 'tap'; });
    mid.forEach(function (id) {
      const t = taps.filter(function (e) { return e.id === id; })[0];
      if (id !== 'ntest' && !t) S.fail(label + ': the gate could not send its tap on ' + id + ' while the test played');
      else if (t && vt >= 0 && t.t - t0 >= vt) S.fail(label + ': the gate\'s own tap on ' + id + ' came ' + r1(t.t - t0) + ' ms after the Test tap, after the verdict at ' + r1(vt) + ' ms: too late to prove that taps wait while a test plays (machine too slow)');
    });
  }
  S.lastPlay = { at: at.slice(1).map(r1), verdict: r1(vt) }; S.plays = (S.plays || 0) + 1;
}
/* press "Test the storm" and watch the test play, then read the result line. re: the whole line that must show.
   o.during: what the robot does while the test plays (0.33 s into it); o.mid: the ids of the taps it makes then */
async function nTest(S, re, label, o) {
  o = o || {};
  const m = nModel(S.R);
  await S.page.evaluate(NREC);
  if (!(await tapEl(S, '#ntest', label + ': Test the storm'))) return false;
  if (o.during) { await sleep(330); await o.during(); }
  let done = true;
  try { await S.page.waitForFunction('window.__ndone>0', null, { timeout: 7000, polling: 50 }); } catch (e) { done = false; }
  await sleep(120);
  const log = await S.page.evaluate(function () { window.__nobs.disconnect(); window.__nnote = null; return window.__nlog; });
  if (!done) { S.fail(label + ': 7 s after the tap on "Test the storm" no verdict (bold words in #nres) had come ' + await snap(S.page)); return false; }
  nPlay(S, log, m, label, o.mid);
  const t = (await txt(S.page, 'nres')).replace(/\s+/g, ' ').trim();
  if (!re.test(t)) { S.fail(label + ': #nres should match ' + re + ', it says "' + t.slice(0, 220) + '"'); return false; }
  return true;
}
/* how many misses the page has counted for goal k (0-based), read from its own list */
function misses(S, k) { return S.page.evaluate(function (k) { return (window.TRY && TRY[k]) || 0; }, k); }

async function d3(S) {
  const p = S.page, GO = S.GO, L = 'job 3';
  if (!(await toJob(S, 3))) return;
  const t0 = await tot(p);
  const OPEN = /^This is Drip Road in the computer copy\. Test a storm on it\.$/, RED = 'Find the red pipe and tap it to make it bigger. Then test again.';
  S.R = nFresh(0);
  await nSee(S, L + ' as it opens', { tested: false, res: OPEN, pulse: 'ntest', say: GO[6][1], lesson: '', test: 'Test the storm' });
  await shot(S, 'job3-open');
  /* a test in flight when the child leaves must stop: 0.3 s into it the robot presses the page's Next button */
  if (!(await tapEl(S, '#ntest', L + ': Test the storm, then leave'))) return;
  await sleep(300);
  if (!(await tapEl(S, '#nx', L + ': Next while the test plays'))) return;
  if (!(await W(S, 'window.JOB===4', L + ': Next did not open job 4 while a test played', 3000))) return;
  await sleep(1300);
  S.R = nFresh(1);
  await nSee(S, 'job 4, opened while a job 3 test played', { tested: true, res: /^A Heavy storm floods Soggy Lane\. Fix it with 2 coins, then test\.$/, pulse: '', say: GO[9][1], lesson: '', test: 'Test the storm' });
  if ((await tot(p)) !== t0) S.fail(L + ': a test that was cut short by Next won a star: #tot reads "' + (await txt(p, 'tot')) + '"');
  if ((await misses(S, 6)) || (await misses(S, 9))) S.fail(L + ': a test that was cut short by Next counted a miss');
  if (!(await tapEl(S, '#bk', L + ': Back to job 3'))) return;
  if (!(await W(S, 'window.JOB===3', L + ': Back did not open job 3', 3000))) return;
  S.R = nFresh(0);
  await nSee(S, L + ' opened again after the cut test', { tested: false, res: OPEN, pulse: 'ntest', say: GO[6][1], lesson: '', test: 'Test the storm' });
  /* the Light storm floods nothing at the start sizes: no star, a miss for goal 7 */
  await pickStorm(S, 0, L);
  await nSee(S, L + ' Light storm picked', { tested: false, res: OPEN, pulse: 'ntest' });
  if (!(await nTest(S, /^No floods! Every pipe copes with this storm\. This storm is no problem for these pipes\.$/, L + ' Light storm, start sizes'))) return;
  await nSee(S, L + ' after the Light test', { tested: true, cls: 'ok', pulse: 'nst1', say: GO[6][1], lesson: '' });
  await expTot(S, t0, L + ': a Light test with no flood wins no star');
  if ((await misses(S, 6)) !== 1) S.fail(L + ': a Light test with no flood should count 1 miss for goal 7, the page counts ' + (await misses(S, 6)));
  await pickStorm(S, 1, L);
  await nSee(S, L + ' Heavy storm picked again', { tested: false, res: OPEN, pulse: 'ntest' });
  /* star 7: the Heavy storm floods manhole 3. While this test plays, taps on a pipe, on a storm button and on the Test button must wait */
  const mid = async function () { await tapEl(S, '#nt .tz[data-p="2"]', L + ': pipe 3 while the test plays'); await tapEl(S, '#nst2', L + ': Monster storm while the test plays'); await tapEl(S, '#ntest', L + ': Test the storm while the test plays'); };
  if (!(await nTest(S, new RegExp('^Manhole 3 floods! ' + RED.replace(/\./g, '\\.') + '$'), L + ' first Heavy test (start sizes)', { during: mid, mid: ['pipe2', 'nst2', 'ntest'] }))) return;
  await nSee(S, L + ' after the first Heavy test (taps were made while it played: they must have changed nothing)', { tested: true, cls: 'no', pulse: '', say: GO[7][1], lesson: '★ ' + GO[6][2], test: 'Test the storm' });
  await expTot(S, t0 + 1, L + ': a test that floods wins star 7');
  await shot(S, 'job3-flood');
  /* goal 8: pipe 3 to medium moves the flood along (a miss), pipe 4 to big stops it */
  await pipe(S, 2, 1, L);
  await nSee(S, L + ' pipe 3 made bigger', { tested: false, res: OPEN, pulse: 'ntest', lesson: '★ ' + GO[6][2] });
  if (!(await nTest(S, /^Manhole 4 floods! You fixed manhole 3, but the flood moved along to manhole 4\. A modeller checks the whole line\.$/, L + ' pipe 3 medium'))) return;
  await nSee(S, L + ' the flood moved along', { tested: true, cls: 'no', pulse: '', say: GO[7][1], lesson: '' });
  await expTot(S, t0 + 1, L + ': a flood that moved along wins no star');
  if ((await misses(S, 7)) !== 1) S.fail(L + ': the flood that moved along should count 1 miss for goal 8, the page counts ' + (await misses(S, 7)));
  await shot(S, 'job3-moved');
  await pipe(S, 3, 1, L);
  if (!(await nTest(S, /^No floods! Every pipe copes with this storm\. Your fix worked! This is what a modeller looks for\.$/, L + ' pipe 4 big'))) return;
  await nSee(S, L + ' after the fix', { tested: true, cls: 'ok', pulse: '', say: GO[8][1], lesson: '★ ' + GO[7][2] });
  await expTot(S, t0 + 2, L + ': a Heavy test with no flood wins star 8');
  await shot(S, 'job3-dry');
  /* a dry test after a dry test: nothing was fixed, so no "Your fix worked!" (the old bug) */
  if (!(await nTest(S, /^No floods! Every pipe copes with this storm\. This storm is no problem for these pipes\.$/, L + ' a second dry test'))) return;
  await nSee(S, L + ' after the second dry test', { tested: true, cls: 'ok', pulse: '', lesson: '' });
  /* goal 9: nothing pulses until every pipe is big; a Monster test before that wins nothing */
  await pipe(S, 0, 1, L); await pipe(S, 1, 1, L);
  await nSee(S, L + ' pipes 1 and 2 big, pipe 3 medium', { tested: false, pulse: '' });
  await pickStorm(S, 2, L);
  await nSee(S, L + ' Monster picked before every pipe is big', { tested: false, pulse: '' });
  if (!(await nTest(S, /^Manhole 3 floods! Try bigger pipes\. Can anything stop a Monster storm\?$/, L + ' Monster, pipe 3 still medium'))) return;
  await nSee(S, L + ' after the early Monster test', { tested: true, cls: 'no', say: 'Hint: ' + GO[8][3] });
  await expTot(S, t0 + 2, L + ': a Monster test before every pipe is big wins no star');
  await pickStorm(S, 1, L);
  await pipe(S, 2, 1, L);
  await nSee(S, L + ' every pipe big, Heavy picked', { tested: false, pulse: 'nst2' });
  await pickStorm(S, 2, L);
  await nSee(S, L + ' every pipe big, Monster picked', { tested: false, pulse: 'ntest' });
  if (!(await nTest(S, /^Manholes 3 and 4 flood! Even the biggest pipes cannot beat a Monster storm\.$/, L + ' Monster, every pipe big'))) return;
  await nSee(S, L + ' after the Monster test', { tested: true, cls: 'no', pulse: 'nxb', nxb: 'All stars here! Next job →', lesson: '★ ' + GO[8][2] });
  await expTot(S, t0 + 3, L + ': a Monster test with all four pipes big wins star 9');
  await shot(S, 'job3-monster');
  /* with every star won the street is still there to play with. In job 3 small comes after big. The verdict table of
     spec 3.3 in a Monster storm: a flood that now starts further up the line has not moved along; one that starts
     further down has, and the words say so; but with every pipe big they say that nothing beats a Monster storm
     (there the spec's own order would say "moved along" at the moment nothing is left to fix: reported as a deviation) */
  const TRYB = /^Manholes 2 and 4 flood! Try bigger pipes\. Can anything stop a Monster storm\?$/;
  await pipe(S, 1, 1, L);
  await nSee(S, L + ' pipe 2 tapped when big: small comes after big', { tested: false });
  if (!(await nTest(S, TRYB, L + ' Monster, pipe 2 small (the flood now starts further up the line, at manhole 2)'))) return;
  await nSee(S, L + ' after the Monster test with pipe 2 small', { tested: true, cls: 'no' });
  await pipe(S, 1, 2, L);
  if (!(await nTest(S, /^Manholes 3 and 4 flood! Even the biggest pipes cannot beat a Monster storm\.$/, L + ' Monster, every pipe big again (the flood went from manhole 2 to manhole 3, but nothing is left to fix)'))) return;
  await pipe(S, 0, 1, L); await pipe(S, 1, 1, L);
  if (!(await nTest(S, TRYB, L + ' Monster, pipes 1 and 2 small'))) return;
  await pipe(S, 1, 2, L);
  if (!(await nTest(S, /^Manholes 3 and 4 flood! You fixed manhole 2, but the flood moved along to manhole 3\. A modeller checks the whole line\.$/, L + ' Monster, pipe 1 small, pipe 2 big again'))) return;
  await nSee(S, L + ' after the Monster flood moved along', { tested: true, cls: 'no', pulse: 'nxb' });
  await expTot(S, t0 + 3, L + ': playing on with every star won changes no star');
  /* picking a storm starts afresh: a dry Heavy test right after a Monster flood has fixed nothing */
  await pickStorm(S, 1, L);
  await nSee(S, L + ' Heavy picked after the Monster tests', { tested: false, res: OPEN });
  if (!(await nTest(S, /^No floods! Every pipe copes with this storm\. This storm is no problem for these pipes\.$/, L + ' Heavy after the Monster tests (pipe 1 small, the others big)'))) return;
  await nSee(S, L + ' after that Heavy test', { tested: true, cls: 'ok' });
}

/* job 4: four levels, each won by its cheapest plan and not by a plan that costs too much */
async function d4(S) {
  const p = S.page, GO = S.GO, L = 'job 4';
  if (!(await toJob(S, 4))) return;
  const t0 = await tot(p), WON = 'You won a star! Next →';
  const open = async function (lv, re) {
    S.R = nFresh(lv);
    await nSee(S, L + ' level ' + lv + ' as it opens (its flood must be on show at once)', { tested: true, res: re, pulse: '', say: GO[8 + lv][1], lesson: '', test: 'Test the storm' });
    if (await misses(S, 8 + lv)) S.fail(L + ' level ' + lv + ': the flood that shows as the level opens counted a miss');
    await shot(S, 'job4-level' + lv + '-open');
  };
  /* level 1 Soggy Lane: pipe 2 to big costs 4 of 2 (no star); pipe 2 to medium costs 2 and wins */
  await open(1, /^A Heavy storm floods Soggy Lane\. Fix it with 2 coins, then test\.$/);
  await expTot(S, t0, L + ': a level that opens wins no star');
  await pipe(S, 2, 1, L);
  await nSee(S, L + ' level 1: pipe 3 starts big and stays big', { tested: 'any' });
  await pipe(S, 1, 2, L);
  await nSee(S, L + ' level 1 pipe 2 big (over the coins)', { tested: false, pulse: 'ntest' });
  if (!(await nTest(S, /^No floods, but that costs 4 coins\. Soggy Lane has 2\. Find a cheaper way\.$/, L + ' level 1, pipe 2 big'))) return;
  await nSee(S, L + ' level 1 after the plan that costs too much', { tested: true, cls: 'no', pulse: '', say: GO[9][1], lesson: '' });
  await expTot(S, t0, L + ': a plan that costs too much must not win a star');
  await shot(S, 'job4-level1-over');
  await pipe(S, 1, 1, L);
  await nSee(S, L + ' level 1 pipe 2 tapped when big: back to its start size, the coins are back', { tested: false });
  await pipe(S, 1, 1, L);
  await nSee(S, L + ' level 1 pipe 2 medium', { tested: false, pulse: 'ntest' });
  if (!(await nTest(S, /^No floods, and you spent 2 of 2 coins!$/, L + ' level 1 plan'))) return;
  await nSee(S, L + ' level 1 won', { tested: true, cls: 'ok', pulse: 'nxb', nxb: WON, lesson: '★ ' + GO[9][2] });
  await expTot(S, t0 + 1, L + ': level 1 is won by pipe 2 to medium (2 coins)');
  await shot(S, 'job4-level1-won');
  if (!(await nextLevel(S, 'nres', /Drip Road/, L + ' level 2 opens'))) return;
  /* level 2 Drip Road: two bigger pipes cost 4 of 3 (no star); the tank at manhole 3 costs 3 and wins */
  await open(2, /^A Heavy storm floods Drip Road\. Fix it with 3 coins, then test\.$/);
  await pipe(S, 2, 1, L); await pipe(S, 3, 1, L);
  await nSee(S, L + ' level 2 two bigger pipes', { tested: false, pulse: 'ntest' });
  if (!(await nTest(S, /^No floods, but that costs 4 coins\. Drip Road has 3\. Find a cheaper way\.$/, L + ' level 2, two bigger pipes'))) return;
  await nSee(S, L + ' level 2 after the plan that costs too much', { tested: true, cls: 'no', pulse: '' });
  await expTot(S, t0 + 1, L + ': a plan that costs too much must not win a star');
  await pipe(S, 2, 2, L); await pipe(S, 3, 1, L); /* back to the start sizes: after big comes the start size */
  await nSee(S, L + ' level 2 pipes back at their start sizes', { tested: false });
  await tank(S, 2, L);
  await nSee(S, L + ' level 2 tank dug at manhole 3', { tested: false, pulse: 'ntest' });
  await tank(S, 2, L);
  await nSee(S, L + ' level 2 tank filled in again', { tested: false });
  await tank(S, 2, L);
  if (!(await nTest(S, /^No floods, and you spent 3 of 3 coins!$/, L + ' level 2 plan (tank at manhole 3)'))) return;
  await nSee(S, L + ' level 2 won (the tank is full, its pipe is yellow)', { tested: true, cls: 'ok', pulse: 'nxb', nxb: WON, lesson: '★ ' + GO[10][2] });
  await expTot(S, t0 + 2, L + ': level 2 is won by a tank at manhole 3 (3 coins)');
  await shot(S, 'job4-level2-won');
  if (!(await nextLevel(S, 'nres', /Plop Hill/, L + ' level 3 opens'))) return;
  /* level 3 Plop Hill: the pump alone is not enough; two tanks cost 6 of 5; pump to big and a tank at manhole 2 cost 4 and win */
  await open(3, /^A Heavy storm floods Plop Hill\. Fix it with 5 coins, then test\.$/);
  await pipe(S, 3, 1, L);
  await nSee(S, L + ' level 3 pump big (1 coin)', { tested: false, pulse: 'ntest' });
  if (!(await nTest(S, /^It still floods: 2 buckets in all\. Tap a red pipe to make it bigger, or dig a tank\. Then test again\.$/, L + ' level 3, the pump alone'))) return;
  await nSee(S, L + ' level 3 after the pump alone', { tested: true, cls: 'no', pulse: '', say: GO[11][1] });
  await pipe(S, 3, 1, L); await tank(S, 0, L); await tank(S, 1, L);
  await nSee(S, L + ' level 3 two tanks (over the coins)', { tested: false });
  if (!(await nTest(S, /^It still floods: 1 bucket in all\. And that costs 6 coins\. Plop Hill has 5\.$/, L + ' level 3, tanks at manholes 1 and 2'))) return;
  await nSee(S, L + ' level 3 after two misses (over the coins, no pipe over its start size: the tank sentence)', { tested: true, cls: 'no', say: 'Hint: Too many coins! Tap a tank again to fill it in.' });
  await expTot(S, t0 + 2, L + ': level 3 is not won yet');
  await shot(S, 'job4-level3-hint');
  await tank(S, 0, L); await pipe(S, 3, 1, L);
  if (!(await nTest(S, /^No floods, and you spent 4 of 5 coins!$/, L + ' level 3 plan (pump big, tank at manhole 2)'))) return;
  await nSee(S, L + ' level 3 won (the tank is half full)', { tested: true, cls: 'ok', pulse: 'nxb', nxb: WON, lesson: '★ ' + GO[11][2] });
  await expTot(S, t0 + 3, L + ': level 3 is won by pump to big and a tank at manhole 2 (4 coins)');
  await shot(S, 'job4-level3-won');
  if (!(await nextLevel(S, 'nres', /Splash Street/, L + ' level 4 opens'))) return;
  /* level 4 Splash Street: the Monster storm cannot be stopped with 7 coins (18 buckets, 4 at best, 14 coins to stop it);
     the Heavy storm is stopped by pipes 2 and 3 to medium and the pump to big for 5 */
  await open(4, /^A Monster storm floods Splash Street by 18 buckets\.$/);
  if (!(await nTest(S, /^It still floods: 18 buckets in all\. Stopping the Monster storm here costs 14 coins\. Splash Street has 7\. Try the Heavy storm\.$/, L + ' level 4 Monster at the start'))) return;
  await nSee(S, L + ' level 4 after the first Monster test', { tested: true, cls: 'no', pulse: 'nst1', say: GO[12][1] });
  await tank(S, 1, L); await tank(S, 2, L); await pipe(S, 3, 1, L);
  await nSee(S, L + ' level 4 tanks at manholes 2 and 3, pump big (7 coins)', { tested: false, pulse: 'nst1' });
  if (!(await nTest(S, /^It still floods: 4 buckets in all\. Only 4 buckets! That is the best anyone can do with 7 coins\.$/, L + ' level 4 Monster, the best 7 coins can do'))) return;
  await nSee(S, L + ' level 4 Monster, 4 buckets', { tested: true, cls: 'no', pulse: 'nst1', say: 'Hint: ' + GO[12][3] });
  await shot(S, 'job4-level4-monster-best');
  /* the same 4 buckets for 9 coins are not "the best anyone can do with 7 coins" (spec 3.3: tot<=4 and c<=7) */
  await pipe(S, 0, 1, L);
  if (nCost(S.R) !== 9 || nModel(S.R).tot !== 4) S.fail(L + ': the gate\'s own 9 coin plan is wrong');
  await nSee(S, L + ' level 4 pipe 1 medium as well (9 coins, over the coins)', { tested: false, pulse: 'nst1' });
  if (!(await nTest(S, /^It still floods: 4 buckets in all\. Stopping the Monster storm here costs 14 coins\. Splash Street has 7\. Try the Heavy storm\.$/, L + ' level 4 Monster, 4 buckets for 9 coins'))) return;
  await nSee(S, L + ' level 4 Monster, 4 buckets for 9 coins', { tested: true, cls: 'no', pulse: 'nst1' });
  await pipe(S, 0, 2, L); /* medium to big, then back to its start size */
  await pipe(S, 1, 1, L); await pipe(S, 2, 1, L); await tank(S, 3, L);
  if (nCost(S.R) !== 14 || nModel(S.R).tot !== 0) S.fail(L + ': the gate\'s own 14 coin plan is wrong');
  /* dry, but 14 coins: no star. No cheaper way exists for the Monster storm, so the page must not send the child to look for one */
  if (!(await nTest(S, /^No floods, but that costs 14 coins\. Splash Street has 7\./, L + ' level 4 Monster stopped for 14 coins'))) return;
  const v14 = await nSee(S, L + ' level 4 Monster stopped for 14 coins', { tested: true, cls: 'no' });
  if (/Find a cheaper way/.test(v14.res)) S.fail(L + ' level 4: after the 14 coin plan the page says "Find a cheaper way.", but no plan stops the Monster storm for 7 coins (the cheapest costs 14)');
  await expTot(S, t0 + 3, L + ': stopping the Monster storm for 14 coins must not win a star');
  await shot(S, 'job4-level4-monster-14');
  await tank(S, 1, L); await tank(S, 2, L); await tank(S, 3, L);
  await pickStorm(S, 1, L);
  await nSee(S, L + ' level 4 Heavy picked, pipes 2 and 3 medium, pump big (5 coins)', { tested: false, res: /^A Heavy storm floods Splash Street\. Fix it with 7 coins, then test\.$/, pulse: 'ntest' });
  const still = nModel(S.R, 2).tot;
  if (!(await nTest(S, new RegExp('^No floods, and you spent 5 of 7 coins! The Monster storm would still flood here by ' + still + ' buckets\\.$'), L + ' level 4 plan (pipes 2 and 3 medium, pump big)'))) return;
  await nSee(S, L + ' level 4 won', { tested: true, cls: 'ok', pulse: 'nxb', nxb: 'All stars here! Next job →', lesson: '★ ' + GO[12][2] });
  await expTot(S, t0 + 4, L + ': level 4 is won by pipes 2 and 3 to medium and the pump to big (5 coins)');
  await shot(S, 'job4-level4-won');
  /* Back and Next again: job 3 opens fresh, and job 4, with every star won, opens level 4 to play with */
  if (!(await tapEl(S, '#bk', L + ': Back'))) return;
  if (!(await W(S, 'window.JOB===3', L + ': Back did not open job 3', 3000))) return;
  S.R = nFresh(0);
  await nSee(S, 'job 3 opened again from job 4', { tested: false, res: /^This is Drip Road in the computer copy\. Test a storm on it\.$/, lesson: '' });
  if (!(await tapEl(S, '#nx', L + ': Next'))) return;
  if (!(await W(S, 'window.JOB===4', L + ': Next did not open job 4', 3000))) return;
  S.R = nFresh(4);
  await nSee(S, L + ' opened again with every star won (level 4 to play with)', { tested: true, res: /^A Monster storm floods Splash Street by 18 buckets\.$/, pulse: 'nxb', nxb: 'All stars here! Next job →', lesson: '' });
  await expTot(S, t0 + 4, L + ': opening the job again changes no star');
}

/* ---- job 5 (spec section 5): rewritten and RUN in stage 4 against the real page, and against broken copies of it ----
   The gate has its own copy of what the spec says about the map (139 points, 138 pipes, point 0 is the works; 43 manholes
   give a ride of 15 pipes or more; the longest ride is 20 pipes and one manhole only gives it) and of the words of goals
   14 and 15. Where the manholes are, and which pipe leads where, it reads from the page's list ND; the rides it counts
   itself (j5Map), and it finds the manhole nearest to a tap itself, from where the browser says the picture is on the
   screen (getScreenCTM), not from the page's own sums.
   Every flush is watched in real time by a recorder in the page (J5REC): the words of the count line, the moves of the
   dot and the running water, each with its time. Hooks of the page that the gate reads: the map #nw (class on while a
   flush rides, class hl while a part is picked), the group of the ride #nwr with its orange line #nwp and its dot #nwd,
   the count line #nwe, the box #nwq with the part buttons #nwl [data-k], the parts [data-k] of the map, the strip #nws. */
const J5 = {
  open: 'Tap anywhere on the map to flush a toilet there.',
  g14: 'Tap the map to flush a toilet there.', l14: 'Everything you flush rides the pipes downhill to the works to be cleaned.',
  g15: 'Find a flush that rides 15 pipes or more.', l15: 'A long ride! A real town has thousands of pipes, and my dad\'s copy has every one.', h15: 'Flush far from the works, at the end of a long branch.',
  /* the six part buttons: key, name, how many parts of the map light up */
  parts: [['tr', 'Trunk sewer', 1], ['br', 'Branch sewers', 1], ['tk', 'Storage tanks', 3], ['pu', 'Pump stations', 3], ['sp', 'Spill doors', 4], ['wo', 'Works and outfall', 1]],
  strip: 'This pretend town: 138 pipes, 138 manholes, about 14 km of pipe, 3 tanks, 3 pump stations, 4 spill doors and 1 outfall. All pretend.',
  box: 'What is everything?', fin: 'All stars here! Finish →', orange: 'rgb(255, 159, 28)'
};
/* what the count line says when a flush of n pipes has arrived */
function j5End(n) { return n === 20 ? '20 pipes! That is the longest ride in town.' : 'Your flush went through ' + n + (n === 1 ? ' pipe' : ' pipes') + ' to the works.'; }
const r1 = function (v) { return Math.round(v * 10) / 10; };
/* the map as the gate sees it: the page's points, the gate's own count of the pipes from each manhole to the works */
async function j5Map(S, L) {
  const nd = await S.page.evaluate(function () { return typeof ND === 'undefined' ? null : ND.map(function (n) { return { x: n.x, y: n.y, p: n.p }; }); });
  if (!nd) { S.fail(L + ': the page has no list ND of the map'); return null; }
  const dep = nd.map(function (n, i) { let c = 0; while (i > 0 && c < 999) { i = nd[i].p; c++; } return i === 0 ? c : -1; });
  const max = Math.max.apply(null, dep), long = dep.filter(function (c) { return c >= 15; }).length, top = dep.filter(function (c) { return c === max; }).length;
  if (nd.length !== 139 || nd[0].p >= 0 || dep.indexOf(-1) >= 0) S.fail(L + ': the map must have 139 points and 138 pipes that all lead to the works at point 0 (spec 7): it has ' + nd.length + ' points, point 0 leads to ' + nd[0].p + ', ' + dep.filter(function (c) { return c < 0; }).length + ' points do not reach the works');
  if (long !== 43 || max !== 20 || top !== 1) S.fail(L + ': the rides of the map (spec 5): ' + long + ' manholes give 15 pipes or more (43), the longest ride is ' + max + ' pipes (20), ' + top + ' manholes give it (1)');
  for (let c = 1; c <= 20; c++) if (dep.indexOf(c) < 0) S.fail(L + ': the gate needs a manhole with a ride of ' + c + ' pipes and the map has none');
  return {
    nd: nd, dep: dep, deep: dep.indexOf(max), one: dep.indexOf(1),
    by: function (c) { return dep.indexOf(c); },
    path: function (i) { const a = []; for (; i >= 0 && a.length < 999; i = nd[i].p) a.push([nd[i].x, nd[i].y]); return a; },
    /* the manhole nearest to a point of the picture, and by how much it beats the next one */
    near: function (x, y) { let b = -1, d = 1e9, s = 1e9; for (let i = 1; i < nd.length; i++) { const e = Math.hypot(nd[i].x - x, nd[i].y - y); if (e < d) { s = d; d = e; b = i; } else if (e < s) s = e; } return { i: b, margin: s - d }; }
  };
}
/* where a point of the picture is on the screen, with the map scrolled to the middle of the screen */
function j5Pos(S, x, y) {
  return S.page.evaluate(function (u) {
    const svg = document.getElementById('nw');
    if (!svg || !svg.getScreenCTM) return null;
    svg.scrollIntoView({ block: 'center', behavior: 'instant' });
    const q = svg.createSVGPoint(); q.x = u[0]; q.y = u[1];
    const s = q.matrixTransform(svg.getScreenCTM()), t = document.elementFromPoint(s.x, s.y);
    return { x: s.x, y: s.y, inMap: !!t && !!t.closest('#nw'), on: t ? t.tagName.toLowerCase() + (t.id ? '#' + t.id : '') : 'nothing' };
  }, [x, y]);
}
/* a real tap on a point of the picture. Returns the manhole the gate finds nearest to it */
async function j5Tap(S, M, x, y, label) {
  const pt = await j5Pos(S, x, y);
  if (!pt) { S.fail(label + ': the map #nw is not on the page'); return null; }
  if (!pt.inMap) S.fail(label + ': the point (' + Math.round(x) + ', ' + Math.round(y) + ') of the map is covered by ' + pt.on);
  await S.page.touchscreen.tap(pt.x, pt.y);
  return M.near(x, y);
}
/* runs in the page: from now on note every change of the count line, every move of the dot and the start and stop of
   the running water, each with its time, and the taps that reach the map */
function J5REC() {
  if (window.__j5o) window.__j5o.disconnect();
  const log = window.__j5 = [], t0 = performance.now(), e = document.getElementById('nwe'), g = document.getElementById('nwr'), nw = document.getElementById('nw');
  let last = e.textContent, lastT = null, lastOn = nw.classList.contains('on');
  const see = function () {
    const t = Math.round(performance.now() - t0), d = document.getElementById('nwd'), tr = d ? d.style.transform : null, on = nw.classList.contains('on');
    if (on !== lastOn) { lastOn = on; log.push({ t: t, k: 'on', v: on }); }
    if (tr !== lastT) { lastT = tr; if (tr !== null) log.push({ t: t, k: 'dot', v: tr }); }
    if (e.textContent !== last) { last = e.textContent; log.push({ t: t, k: 'say', v: last }); }
  };
  const o = window.__j5o = new MutationObserver(see);
  o.observe(e, { childList: true, characterData: true, subtree: true });
  o.observe(g, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
  o.observe(nw, { attributes: true, attributeFilter: ['class'] });
  if (!window.__j5c) { window.__j5c = 1; nw.addEventListener('click', function () { if (window.__j5) window.__j5.push({ t: Math.round(performance.now() - window.__j5t), k: 'tap' }); }, true); }
  window.__j5t = t0;
}
/* runs in the page: job 5 as it is now */
function J5LOOK() {
  function vis(e) { if (!e) return false; const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none'; }
  function seen(e) { return vis(e) && (!e.checkVisibility || e.checkVisibility()); }
  function tx(i) { const e = document.getElementById(i); return e ? e.textContent : null; }
  const nw = document.getElementById('nw'), o = { ok: !!nw };
  if (!nw) return o;
  const e = document.getElementById('nwe'), fo = document.getElementById('fo5'), q = document.getElementById('nwq'), r = document.getElementById('nwr'), p = document.getElementById('nwp'), d = document.getElementById('nwd'), m = nw.getScreenCTM(), nb = document.getElementById('nxb'), sy = document.getElementById('say');
  const at = function (x, y) { const s = nw.createSVGPoint(); s.x = x; s.y = y; const z = s.matrixTransform(m); return [z.x, z.y]; };
  o.job = window.JOB; o.tot = tx('tot'); o.st = tx('st5'); o.scale = m.a;
  o.say = e ? e.textContent : null; o.sayShown = seen(e); o.sayH = e ? e.getBoundingClientRect().height : 0; o.sayOver = e ? e.scrollHeight - e.clientHeight : 0;
  o.lesson = fo && seen(fo) ? fo.textContent : ''; o.lessonBr = fo ? fo.querySelectorAll('br').length : 0; o.lessonOver = fo && seen(fo) ? Math.max(fo.scrollHeight - fo.clientHeight, fo.scrollWidth - fo.clientWidth) : 0;
  o.on = nw.classList.contains('on'); o.hl = nw.classList.contains('hl');
  o.sel = Array.prototype.map.call(nw.querySelectorAll('.sel'), function (x) { return x.getAttribute('data-k'); });
  o.selBtn = Array.prototype.map.call(document.querySelectorAll('#nwl .sel'), function (b) { return b.textContent; });
  o.parts = Array.prototype.map.call(nw.querySelectorAll('[data-k]'), function (x) { return { k: x.getAttribute('data-k'), op: parseFloat(getComputedStyle(x).opacity) }; });
  o.ride = r ? r.children.length : -1; o.rideLast = !!r && r === nw.lastElementChild;
  o.d = p ? p.getAttribute('d') : ''; o.stroke = p ? getComputedStyle(p).stroke : ''; o.lineW = p ? parseFloat(getComputedStyle(p).strokeWidth) * m.a : 0; o.lineShown = !!p && vis(p);
  if (d) { const b = d.getBoundingClientRect(), c = getComputedStyle(d); o.dot = { x: b.left + b.width / 2, y: b.top + b.height / 2, w: b.width, fill: c.fill, tp: c.transitionProperty, td: c.transitionDuration, geo: ['cx', 'cy'].map(function (a) { return d.getAttribute(a); }).join() }; }
  o.works = at(0, 0); /* replaced below by the works itself */
  if (typeof ND !== 'undefined') o.works = at(ND[0].x, ND[0].y);
  const wo = nw.querySelector('[data-k=wo]'); if (wo && wo.getBBox) { const b = wo.getBBox(); o.woBox = [b.x, b.y, b.x + b.width, b.y + b.height]; }
  o.open = q ? q.open : null; o.sum = q && q.querySelector('summary') ? q.querySelector('summary').textContent : '';
  o.btn = Array.prototype.map.call(document.querySelectorAll('#nwl button'), function (b) { return { t: b.textContent, k: b.getAttribute('data-k'), shown: seen(b), inBox: !!q && q.contains(b) }; });
  o.run = document.getAnimations ? document.getAnimations().filter(function (x) { const t = x.effect && x.effect.target; return x.playState === 'running' && !!t && nw.contains(t); }).map(function (x) { return (x.animationName || 'transition') + ' on #' + x.effect.target.id; }) : [];
  o.pulse = Array.prototype.map.call(document.querySelectorAll('.pu'), function (x) { return x.id || x.tagName.toLowerCase(); }).join();
  o.bar = sy && !sy.hidden ? sy.textContent : ''; o.nxb = nb && !nb.hidden ? nb.textContent : '';
  /* what a child can read in the section besides the heading and the picture: every shown line, in order */
  o.lines = Array.prototype.filter.call(document.querySelectorAll('#j5 > *'), function (x) { return x.tagName !== 'H2' && x.tagName.toLowerCase() !== 'svg' && seen(x); }).map(function (x) { return (x.id || x.tagName.toLowerCase()) + ': ' + (x.tagName === 'DETAILS' ? x.querySelector('summary').textContent : x.textContent).trim(); });
  o.pipes = nw.querySelectorAll('[data-k=tr] path,[data-k=br] path').length;
  o.strip = tx('nws');
  return o;
}
/* the points of a path d of the form M x,y L x,y ... */
function j5Pts(d) { const a = []; (d || '').replace(/px/g, '').replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, function (m, x, y) { a.push([+x, +y]); return m; }); return a; }
/* is the list of points the ride of manhole i, point for point (the page may round to whole units)? */
function j5Same(M, pts, i) { const want = M.path(i); return pts.length === want.length && pts.every(function (p, k) { return Math.abs(p[0] - want[k][0]) <= 0.51 && Math.abs(p[1] - want[k][1]) <= 0.51; }); }
/* look at job 5 and compare it with what the gate expects. w: say (text or RegExp), lesson ('' none), line (manhole whose
   ride is drawn, -1 none), hl (key of the picked part, '' none), pulse, bar, nxb, st, open (the box), lines (shown lines).
   The count line keeps the height it had first (S.j5h): the box under it must not jump */
async function j5See(S, M, label, w) {
  w = w || {};
  const o = await S.page.evaluate(J5LOOK), f = function (m) { S.fail(label + ': ' + m); };
  if (!o.ok) { f('the map #nw is not on the page'); return o; }
  if (w.say !== undefined && !(w.say instanceof RegExp ? w.say.test(o.say) : o.say === w.say)) f('the count line #nwe must say ' + (w.say instanceof RegExp ? w.say : '"' + w.say + '"') + ', it says "' + o.say + '"');
  if (!o.sayShown) f('the count line #nwe is not on show');
  if (o.sayOver > 1) f('the words of the count line are ' + o.sayOver + ' px taller than its box: "' + o.say + '"');
  if (!S.j5h) S.j5h = o.sayH;
  else if (Math.abs(o.sayH - S.j5h) > 0.5) f('the count line is ' + r1(o.sayH) + ' px high, it was ' + r1(S.j5h) + ' px: the box under it jumps ("' + o.say + '")');
  if (w.lesson !== undefined && o.lesson !== w.lesson) f('the lesson line #fo5 must ' + (w.lesson ? 'say "' + w.lesson + '"' : 'be put away') + ', it ' + (o.lesson ? 'says "' + o.lesson + '"' : 'is not on show'));
  if (o.lessonOver > 1) f('the lesson does not fit its green box (over by ' + o.lessonOver + ' px)');
  if (w.line !== undefined) {
    if (w.line < 0) { if (o.ride !== 0) f('no flush may be drawn on the map, the group #nwr holds ' + o.ride + ' shapes'); }
    else {
      const pts = j5Pts(o.d), n = M.dep[w.line];
      if (!j5Same(M, pts, w.line)) f('the orange line must run along the ' + n + ' pipes from manhole ' + w.line + ' at (' + Math.round(M.nd[w.line].x) + ', ' + Math.round(M.nd[w.line].y) + ') down to the works: its path has ' + Math.max(0, pts.length - 1) + ' segments and reads "' + o.d.slice(0, 70) + '"');
      if (o.stroke !== J5.orange || !o.lineShown || !(o.lineW >= 2)) f('the line of the flush must be orange and at least 2 px thick on the screen: its colour is ' + o.stroke + ', it is ' + r1(o.lineW) + ' px thick' + (o.lineShown ? '' : ', and it is not on show'));
      if (!o.dot) f('the dot of the flush #nwd is missing');
      else {
        if (!w.riding && Math.hypot(o.dot.x - o.works[0], o.dot.y - o.works[1]) > 1.5) f('when the flush has arrived its dot must sit on the works: it is ' + r1(Math.hypot(o.dot.x - o.works[0], o.dot.y - o.works[1])) + ' px away');
        if (o.dot.fill !== J5.orange || !(o.dot.w >= 8)) f('the dot must be orange and 8 px or more across on the screen: its colour is ' + o.dot.fill + ', it is ' + r1(o.dot.w) + ' px across');
        if (!/transform/.test(o.dot.tp) || o.dot.td.split(',')[0].trim() !== '0.09s') f('the dot must move with transform and a CSS transition of 0.09 s (spec 5): its transition is "' + o.dot.tp + ' ' + o.dot.td + '"');
        if (o.dot.geo !== ',') f('the dot must be moved with transform, not with cx or cy (Safari): it has cx,cy = ' + o.dot.geo);
      }
      if (!o.rideLast) f('the flush must be drawn in the last group of the map, on top of everything');
    }
  }
  if (w.hl !== undefined) {
    const want = J5.parts.filter(function (a) { return a[0] === w.hl; })[0];
    if (!want) { if (o.hl || o.sel.length || o.selBtn.length) f('no part may be picked: the map ' + (o.hl ? 'has' : 'has not') + ' the class hl, ' + o.sel.length + ' parts of the map and the buttons [' + o.selBtn.join(', ') + '] are marked'); if (o.parts.some(function (x) { return x.op < 0.99; })) f('with no part picked every part of the map must be at full strength: ' + o.parts.filter(function (x) { return x.op < 0.99; }).length + ' are faded'); }
    else {
      if (!o.hl || o.sel.length !== want[2] || o.sel.some(function (k) { return k !== w.hl; })) f('"' + want[1] + '" picked: ' + want[2] + ' parts of the map must be marked, and no other: marked are [' + o.sel.join(', ') + ']' + (o.hl ? '' : ', and the map has not the class hl'));
      if (o.selBtn.join() !== want[1]) f('"' + want[1] + '" picked: its button alone must be marked, marked are [' + o.selBtn.join(', ') + ']');
      const dim = o.parts.filter(function (x) { return x.k !== w.hl; }), lit = o.parts.filter(function (x) { return x.k === w.hl; });
      if (lit.some(function (x) { return x.op < 0.99; }) || dim.some(function (x) { return x.op > 0.3; })) f('"' + want[1] + '" picked: its parts must stay bright and the rest must fade on the screen: its parts are at ' + lit.map(function (x) { return x.op; }).join(', ') + ', the others at most at ' + Math.max.apply(null, dim.map(function (x) { return x.op; })));
      if (o.say.indexOf(want[1] + '. ') !== 0) f('"' + want[1] + '" picked: the count line must say what these parts are, starting with their name: "' + o.say + '"');
    }
  }
  if (!w.riding) {
    if (o.on) f('the map still has the class on (running water) while no flush rides');
    if (o.run.length) f('while no flush rides nothing may move on the map: ' + o.run.join(', ') + ' still run (Rest rule)');
  }
  if (w.pulse !== undefined && o.pulse !== w.pulse) f('the pulse must be on ' + (w.pulse ? '#' + w.pulse : 'nothing (the map cannot hold it)') + ', it is on ' + (o.pulse ? '#' + o.pulse : 'nothing'));
  if (w.bar !== undefined && o.bar !== w.bar) f('the bar must say "' + w.bar + '", it says "' + o.bar + '"');
  if (w.nxb !== undefined && o.nxb !== w.nxb) f('the bar button must read "' + w.nxb + '", it ' + (o.nxb ? 'reads "' + o.nxb + '"' : 'is not on show'));
  if (w.st !== undefined && o.st !== w.st) f('the stars of the heading must read ' + w.st + ', they read ' + o.st);
  if (w.open !== undefined) {
    if (o.open !== w.open) f('the box "' + J5.box + '" must be ' + (w.open ? 'open' : 'shut') + ', it is ' + (o.open ? 'open' : 'shut'));
    if (o.sum !== J5.box) f('the box must be called "' + J5.box + '", it is called "' + o.sum + '"');
    if (o.btn.length !== 6 || o.btn.some(function (b, k) { return b.t !== J5.parts[k][1] || b.k !== J5.parts[k][0] || !b.inBox || b.shown !== w.open; })) f('the six part buttons must be inside the box, ' + (w.open ? 'on show' : 'out of sight') + ' and named ' + J5.parts.map(function (a) { return a[1]; }).join(', ') + ': found ' + o.btn.map(function (b) { return b.t + (b.inBox ? '' : ' (outside the box)') + (b.shown ? ' (on show)' : ' (out of sight)'); }).join(', '));
  }
  if (w.lines !== undefined && o.lines.join(' | ') !== w.lines.join(' | ')) f('the lines on show in the section must be [' + w.lines.join(' | ') + '], they are [' + o.lines.join(' | ') + ']');
  return o;
}
/* one flush by a real tap, watched to its end. at: a manhole (tapped right on it) or a point {x, y} of the picture.
   o.during: taps to make while it rides (they must change nothing). o.cut: do not wait for the end.
   What is judged: the words of the count line in order ("Whoosh!", a count for every pipe, the end), a move of the dot
   for every pipe along the gate's own path, the pace of about 90 ms a pipe, the water that runs while it rides */
async function j5Ride(S, M, at, label, o) {
  o = o || {};
  const x = typeof at === 'number' ? M.nd[at].x : at.x, y = typeof at === 'number' ? M.nd[at].y : at.y, f = function (m) { S.fail(label + ': ' + m); };
  await S.page.evaluate(J5REC);
  const nr = await j5Tap(S, M, x, y, label);
  if (!nr) return null;
  if (nr.margin < 3) f('the gate\'s own tap at (' + Math.round(x) + ', ' + Math.round(y) + ') is unclear: two manholes are about as near (' + r1(nr.margin) + ' units between them)');
  const i = nr.i, n = M.dep[i], end = j5End(n);
  if (o.during) { await sleep(o.wait || 300); await o.during(); }
  if (o.cut) return { i: i, n: n };
  if (!(await W(S, 'document.getElementById("nwe").textContent===' + JSON.stringify(end), label + ': the flush from manhole ' + i + ' rides ' + n + ' pipes and must end with "' + end + '"', (n + 1) * 90 + 4000))) return { i: i, n: n, bad: true };
  await sleep(170);
  const log = await S.page.evaluate(function () { return window.__j5 || []; });
  const taps = log.filter(function (e) { return e.k === 'tap'; }), t0 = taps.length ? taps[0].t : 0;
  if (!taps.length) f('the tap did not reach the map');
  const say = log.filter(function (e) { return e.k === 'say'; }), want = ['Whoosh!'];
  for (let k = 1; k <= n; k++) want.push('Whoosh! ' + k + (k === 1 ? ' pipe' : ' pipes') + '...');
  want.push(end);
  const got = say.map(function (e) { return e.v; });
  if (got.join('|') !== want.join('|')) f('the count line must say "Whoosh!", then count every pipe from 1 to ' + n + ', then "' + end + '": it said [' + got.join(' | ').slice(0, 400) + ']');
  else {
    const gaps = []; for (let k = 1; k < say.length; k++) gaps.push(say[k].t - say[k - 1].t);
    const mean = gaps.reduce(function (a, b) { return a + b; }, 0) / gaps.length, lo = Math.min.apply(null, gaps), hi = Math.max.apply(null, gaps);
    if (say[0].t - t0 > 80) f('the flush must start at the tap: "Whoosh!" came ' + (say[0].t - t0) + ' ms after it');
    if (lo < 70 || mean < 85 || mean > 140 || hi > 450) f('the dot must ride about 90 ms a pipe: the ' + gaps.length + ' steps took ' + lo + ' to ' + hi + ' ms, ' + Math.round(mean) + ' ms on average');
    S.j5pace = Math.round(mean); S.j5n = (S.j5n || 0) + 1;
    /* the dot: first on the manhole, then one pipe further at every count, along the gate's own path */
    const dot = log.filter(function (e) { return e.k === 'dot'; }), pts = dot.map(function (e) { return j5Pts(e.v)[0] || [NaN, NaN]; });
    if (!j5Same(M, pts, i)) f('the dot must sit on manhole ' + i + ' first and then move one pipe at a time down to the works (' + (n + 1) + ' places): it was moved to ' + pts.length + ' places, ' + pts.slice(0, 6).map(function (p) { return '(' + p.join(', ') + ')'; }).join(' ') + (pts.length > 6 ? ' ...' : ''));
    else if (dot.some(function (e, k) { return Math.abs(e.t - say[k].t) > 40; })) f('each move of the dot must come with its count: the moves were at ' + dot.map(function (e) { return e.t; }).join(', ') + ' ms, the counts at ' + say.slice(0, dot.length).map(function (e) { return e.t; }).join(', ') + ' ms');
    /* the water of the map runs while the flush rides, and only then */
    const on = log.filter(function (e) { return e.k === 'on'; });
    if (on.length !== 2 || on[0].v !== true || on[1].v !== false || Math.abs(on[0].t - say[0].t) > 40 || Math.abs(on[1].t - say[say.length - 1].t) > 40) f('the map must have the class on from the tap until the flush has arrived, and only then: it changed ' + on.map(function (e) { return (e.v ? 'on' : 'off') + ' at ' + e.t + ' ms'; }).join(', ') + ' (the ride went from ' + say[0].t + ' to ' + say[say.length - 1].t + ' ms)');
    if (taps.length > 1 && !o.during) f('the gate tapped once, the map got ' + taps.length + ' taps');
  }
  return { i: i, n: n, ms: say.length ? say[say.length - 1].t - t0 : 0 };
}

async function d5(S) {
  const p = S.page, L = 'job 5';
  if (!(await toJob(S, 5))) return;
  const t0 = await tot(p), M = await j5Map(S, L);
  if (!M) return;
  const nx = (await txt(p, 'nx')).trim();
  if (nx !== 'Finish →') S.fail(L + ': the Next button reads "' + nx + '" (spec: "Finish →")');
  const GO = S.GO;
  if (GO && (GO[13][1] !== J5.g14 || GO[13][2] !== J5.l14 || GO[14][1] !== J5.g15 || GO[14][2] !== J5.l15 || GO[14][3] !== J5.h15)) S.fail(L + ': the words of goals 14 and 15 are not those of the spec: ' + JSON.stringify(GO.slice(13)));
  S.j5h = 0;
  /* as it opens: the map, the opening words, the shut box, the strip with whole numbers. No old intro paragraph, no row
     of buttons above the map. Nothing pulses: the map is the thing to tap and it cannot hold the pulse */
  let o = await j5See(S, M, L + ' as it opens', { say: J5.open, lesson: '', line: -1, hl: '', pulse: '', bar: J5.g14, st: '☆☆', open: false, lines: ['nwe: ' + J5.open, 'nwq: ' + J5.box, 'nws: ' + J5.strip] });
  if (o.pipes !== 138) S.fail(L + ': the map draws ' + o.pipes + ' pipes, the strip under it says 138');
  if (/\d[.,]\d/.test(o.strip || '')) S.fail(L + ': the strip under the map holds a decimal: "' + o.strip + '"');
  if (!o.woBox || M.nd[0].x < o.woBox[0] - 2 || M.nd[0].x > o.woBox[2] + 2 || M.nd[0].y < o.woBox[1] - 2 || M.nd[0].y > o.woBox[3] + 2) S.fail(L + ': point 0 of the map, where every ride ends, must be at the drawing of the works: it is at (' + M.nd[0].x + ', ' + M.nd[0].y + '), the works are drawn in ' + JSON.stringify(o.woBox));
  await rulesNow(S, L + ' as it opens');
  await shot(S, 'job5-open');
  /* the first flush: a tap on a part of the map (a pump station). It must not pick the part, as it did before stage 4:
     it flushes from the manhole nearest to the finger. The first flush that arrives wins star 14, and only star 14 */
  const pu = await p.evaluate(function () { const c = document.querySelector('#nw [data-k=pu] circle'); if (!c) return null; const b = c.getBBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; });
  if (!pu) { S.fail(L + ': the map shows no pump station to tap'); return; }
  const a = await j5Ride(S, M, pu, L + ' first flush (a tap on a pump station)');
  if (!a || a.bad) return;
  if (a.n >= 15) S.fail(L + ': the gate expected the pump station to be nearer than 15 pipes to the works');
  await expTot(S, t0 + 1, L + ': the first flush that arrives wins star 14 and no more');
  o = await j5See(S, M, L + ' after the first flush', { say: j5End(a.n), lesson: '★ ' + J5.l14, line: a.i, hl: '', pulse: '', bar: J5.g15, st: '★☆', open: false });
  if (await misses(S, 14)) S.fail(L + ': the first flush counted a miss for goal 15');
  await rulesNow(S, L + ' after the first flush');
  await shot(S, 'job5-star14');
  /* the box: a real tap on its name opens it, and the six buttons show */
  if (!(await tapEl(S, '#nwq summary', L + ': "' + J5.box + '"'))) return;
  await sleep(150);
  await j5See(S, M, L + ' with the box open', { say: j5End(a.n), line: a.i, hl: '', open: true });
  await rulesNow(S, L + ' with the box open');
  /* a ride of 14 pipes while goal 15 is on show: too short, a miss. While it rides, a tap on the map and a tap on a part
     button must wait: they change nothing */
  const b = await j5Ride(S, M, M.by(14), L + ' a flush of 14 pipes, with taps while it rides', {
    during: async function () {
      const mid = await p.evaluate(J5LOOK);
      if (mid.lesson) S.fail(L + ': a new flush must put the lesson away at once, it still shows "' + mid.lesson + '"');
      if (!mid.on || !mid.run.length) S.fail(L + ': while a flush rides the water of the map must run: class on ' + mid.on + ', ' + mid.run.length + ' animations running on the map');
      await shotNow(S, 'job5-riding');
      await j5Tap(S, M, M.nd[M.one].x, M.nd[M.one].y, L + ': a tap on the map while a flush rides');
      await tapEl(S, '#nwl [data-k=tk]', L + ': a part button while a flush rides');
    }
  });
  if (!b || b.bad) return;
  await expTot(S, t0 + 1, L + ': a ride of 14 pipes must not win star 15');
  await j5See(S, M, L + ' after the ride of 14 pipes (taps were made while it rode: they must have changed nothing)', { say: j5End(14), lesson: '', line: M.by(14), hl: '', pulse: '', bar: J5.g15, st: '★☆', open: true });
  if ((await misses(S, 14)) !== 1) S.fail(L + ': a ride of 14 pipes while goal 15 is on show should count 1 miss, the page counts ' + (await misses(S, 14)));
  /* a flush in flight when the child leaves must stop: 0.4 s into the longest ride the robot presses Back. No star, no
     miss, and the map is fresh when the job opens again */
  await j5Ride(S, M, M.deep, L + ' the longest flush, then Back', { cut: true });
  await sleep(400);
  if (!(await tapEl(S, '#bk', L + ': Back while a flush rides'))) return;
  if (!(await W(S, 'window.JOB===4', L + ': Back did not open job 4 while a flush rode', 3000))) return;
  await sleep(2600);
  if ((await tot(p)) !== t0 + 1) S.fail(L + ': a flush that was cut short by Back won a star: #tot reads "' + (await txt(p, 'tot')) + '"');
  if ((await misses(S, 14)) !== 1) S.fail(L + ': a flush that was cut short by Back counted a miss (' + (await misses(S, 14)) + ' in all)');
  if (!(await tapEl(S, '#nx', L + ': Next, back to job 5'))) return;
  if (!(await W(S, 'window.JOB===5', L + ': Next did not open job 5 again', 3000))) return;
  await sleep(200);
  await j5See(S, M, L + ' opened again after the cut flush', { say: J5.open, lesson: '', line: -1, hl: '', pulse: '', bar: J5.g15, st: '★☆' });
  /* a second short ride: two misses bring the hint */
  const c = await j5Ride(S, M, M.by(5), L + ' a flush of 5 pipes');
  if (!c || c.bad) return;
  await j5See(S, M, L + ' after two short rides', { say: j5End(5), lesson: '', line: M.by(5), hl: '', pulse: '', bar: 'Hint: ' + J5.h15, st: '★☆' });
  if ((await misses(S, 14)) !== 2) S.fail(L + ': two short rides should count 2 misses, the page counts ' + (await misses(S, 14)));
  await shot(S, 'job5-hint');
  /* the six part buttons, one after the other: each shows its own parts bright, fades the rest, says what they are in
     the count line (in at most three lines) and takes the flush line off the map. The same button again puts all back */
  if (!(await p.evaluate(function () { return document.getElementById('nwq').open; })) && !(await tapEl(S, '#nwq summary', L + ': "' + J5.box + '" again'))) return;
  for (const part of J5.parts) {
    if (!(await tapEl(S, '#nwl [data-k=' + part[0] + ']', L + ': the button "' + part[1] + '"'))) return;
    await sleep(120);
    await j5See(S, M, L + ' with "' + part[1] + '" picked', { line: -1, hl: part[0], lesson: '', open: true, bar: 'Hint: ' + J5.h15 });
    if (part[0] === 'tk') {
      await rulesNow(S, L + ' with a part picked');
      await shot(S, 'job5-part-picked');
      await tapEl(S, '#nwl [data-k=tk]', L + ': the button "' + part[1] + '" again');
      await sleep(120);
      await j5See(S, M, L + ' with "' + part[1] + '" tapped again', { say: J5.open, line: -1, hl: '', open: true });
    }
  }
  /* with a part picked, a tap on the map flushes and clears the highlight. A third miss */
  const d = await j5Ride(S, M, M.by(2), L + ' a flush of 2 pipes with a part picked');
  if (!d || d.bad) return;
  await j5See(S, M, L + ' after a flush with a part picked', { say: j5End(2), line: M.by(2), hl: '', bar: 'Hint: ' + J5.h15 });
  if ((await tot(p)) !== t0 + 1) S.fail(L + ': the part buttons or a short ride changed the stars: #tot reads "' + (await txt(p, 'tot')) + '"');
  /* star 15: a ride of exactly 15 pipes is long enough */
  const e = await j5Ride(S, M, M.by(15), L + ' a flush of 15 pipes');
  if (!e || e.bad) return;
  await expTot(S, t0 + 2, L + ': a ride of 15 pipes wins star 15');
  await j5See(S, M, L + ' after the ride of 15 pipes', { say: j5End(15), lesson: '★ ' + J5.l15, line: M.by(15), hl: '', pulse: 'nxb', bar: '', nxb: J5.fin, st: '★★' });
  await rulesNow(S, L + ' with both stars');
  await shot(S, 'job5-star15');
  /* with every star won the map is a toy. The longest ride in town has words of its own; a ride of one pipe says "1 pipe" */
  const g = await j5Ride(S, M, M.deep, L + ' the longest flush');
  if (!g || g.bad) return;
  await j5See(S, M, L + ' after the longest flush', { say: j5End(20), lesson: '', line: M.deep, hl: '', pulse: 'nxb', nxb: J5.fin, st: '★★' });
  await shot(S, 'job5-longest');
  const h = await j5Ride(S, M, M.one, L + ' the flush next to the works');
  if (!h || h.bad) return;
  await j5See(S, M, L + ' after the flush of 1 pipe', { say: j5End(1), lesson: '', line: M.one, hl: '', pulse: 'nxb', nxb: J5.fin });
  await expTot(S, t0 + 2, L + ': playing on with every star won changes no star');
  await rulesNow(S, L + ' end');
  S.j5 = S.j5n + ' flushes watched in job 5, the last ones at ' + S.j5pace + ' ms a pipe (the longest took ' + g.ms + ' ms for 20 pipes)';
  /* one flush that wins both stars: a second child on a fresh page taps the deepest manhole first. Both lessons show */
  const P2 = await openPage(p.context().browser(), SIZES[1], {}), S2 = { page: P2.page, fail: function (m) { S.fail('second child: ' + m); } };
  try {
    await P2.page.waitForFunction('typeof JOB!=="undefined"&&JOB===1', null, { timeout: 5000 });
    if (await toJob(S2, 5)) {
      const r = await j5Ride(S2, M, M.deep, L + ' the deepest manhole as the first flush');
      if (r && !r.bad) {
        await expTot(S2, 2, L + ': the first flush from the deepest manhole wins stars 14 and 15 together');
        const o2 = await j5See(S2, M, L + ' after one flush that won both stars', { say: j5End(20), lesson: '★ ' + J5.l14 + '★ ' + J5.l15, line: M.deep, hl: '', pulse: 'nxb', bar: '', nxb: J5.fin, st: '★★' });
        if (o2.lessonBr !== 1) S.fail(L + ': the two lessons must stand on two lines (one line break), found ' + o2.lessonBr);
        if (await misses(S2, 14)) S2.fail(L + ': a flush that won both stars counted a miss');
        await rulesNow(S2, L + ' with both lessons on show');
        if (SHOTS) { await P2.page.evaluate(function () { window.scrollTo({ top: 0, behavior: 'instant' }); }); await sleep(80); await P2.page.screenshot({ path: path.join(SHOTS, '375-robot-job5-both-stars.png') }); }
      }
    }
    P2.errs.forEach(function (x) { S.fail('second child: ' + x.slice(0, 200)); });
  } finally { await P2.ctx.close(); }
}

/* ---- the finish (spec section 6): rewritten and RUN in stage 4 against the real page, and against broken copies of it ----
   The gate has its own copy of the words of the finish, of the ranks and of the job of each goal. The button "Play again"
   is found by its words: the spec calls it #fa, but the page already has a #fa in the storm picture of job 1 (two parts
   with one name: the first build of stage 4 put the reload on the wrong one), so the page names it differently and the
   gate fails on any name that two parts of the page share. */
const FIN = {
  head: 'You did my dad\'s job!', all: 'What my dad does all day',
  lines: ['He gets to know a town\'s pipes, tanks and pumps.', 'He builds a computer copy, called a model, and checks it against the real town.', 'He tests storms on the copy to find floods before they happen.', 'He works out what each fix costs, and the town chooses.', 'He does all of that for whole towns.'],
  ask: 'Now ask my dad: has your copy ever been wrong?',
  hard: 'Extra hard. Find the flush that rides 20 pipes. On Splash Street, get the Monster flood down to 4 buckets with 7 coins.',
  more: 'Get the missing stars', again: 'Play again', fish: 'A happy fish with a crown',
  job: [1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5], sec: [0, 1, 2, 3, 3, 5, 6]
};
/* the heading and the bar of the finish: 6 stars or more did my dad's job, fewer tried it */
function finHead(n) { return n >= 6 ? 'You did my dad\'s job!' : 'You tried my dad\'s job!'; }
function finRank(n) { return n >= 15 ? 'the Chief Modeller of Puddlewick' : n >= 11 ? 'a Flood Fixer' : n >= 6 ? 'a Pipe Tester' : 'a Puddle Spotter'; }
function finSays(n) { return 'You are ' + finRank(n) + '! ' + n + ' of 15 stars.'; }
/* runs in the page: from now on note every change of the row of 15 stars, with its time */
function FINREC() {
  if (window.__fno) window.__fno.disconnect();
  const log = window.__fn = [], t0 = performance.now(), e = document.getElementById('fs');
  if (!e) return;
  let last = '';
  const see = function () { const s = Array.prototype.map.call(e.children, function (i) { return i.textContent === '★' ? 1 : 0; }).join(''); if (s !== last) { last = s; log.push({ t: Math.round(performance.now() - t0), v: s }); } };
  (window.__fno = new MutationObserver(see)).observe(e, { childList: true, characterData: true, subtree: true, attributes: true });
}
/* runs in the page: the finish as it is now */
function FINLOOK() {
  function vis(e) { if (!e) return false; const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none'; }
  function tx(i) { const e = document.getElementById(i); return e ? e.textContent : null; }
  const sec = document.getElementById('j6'), o = { ok: !!sec && vis(sec), job: window.JOB };
  if (!o.ok) return o;
  const R = sec.getBoundingClientRect(), fs = document.getElementById('fs'), ff = document.getElementById('ff'), fl = document.getElementById('fl'), fm = document.getElementById('fm'), sy = document.getElementById('say'), nb = document.getElementById('nxb'), cs = getComputedStyle(sec);
  const inL = R.left + parseFloat(cs.borderLeftWidth) + parseFloat(cs.paddingLeft), inR = R.right - parseFloat(cs.borderRightWidth) - parseFloat(cs.paddingRight);
  o.inW = inR - inL; o.tot = tx('tot'); o.head = sec.querySelector('h2') ? sec.querySelector('h2').textContent : '';
  o.got = []; /* the page's list of stars won has holes: read it place by place */
  for (let k = 0; k < 15; k++) o.got.push(typeof GOT !== 'undefined' && GOT[k] ? 1 : 0);
  if (ff) { const b = ff.getBoundingClientRect(); o.fish = { shown: vis(ff), l: b.left, r: b.right, w: b.width, h: b.height, label: ff.getAttribute('aria-label'), role: ff.getAttribute('role'), texts: ff.querySelectorAll('text').length, circles: ff.querySelectorAll('circle').length, fills: Array.prototype.map.call(ff.querySelectorAll('[fill]'), function (x) { return x.getAttribute('fill').toLowerCase(); }), first: ff === sec.querySelector('h2').nextElementSibling }; }
  if (fs) { const b = fs.getBoundingClientRect(), k = Array.prototype.map.call(fs.children, function (i) { const q = i.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(i); const z = g.getBoundingClientRect(); return { t: i.textContent, lit: i.textContent === '★', l: z.left, r: z.right, top: q.top, col: getComputedStyle(i).color }; }); o.band = { shown: vis(fs), l: b.left, r: b.right, n: k.length, k: k, bg: getComputedStyle(fs).backgroundColor }; }
  o.rank = tx('fr'); o.rankShown = vis(document.getElementById('fr'));
  o.paras = Array.prototype.filter.call(sec.querySelectorAll(':scope > p:not(#fs)'), vis).map(function (x) { return x.textContent.replace(/\s+/g, ' ').trim(); });
  o.lines = fl ? Array.prototype.map.call(fl.children, function (b) { const q = b.getBoundingClientRect(), s = b.firstElementChild, t = b.lastElementChild; let gap = 0; if (s && t && s !== t) { const g = document.createRange(); g.selectNodeContents(s); gap = t.getBoundingClientRect().left - g.getBoundingClientRect().right; } return { tag: b.tagName, stars: s ? s.textContent : '', text: t ? t.textContent : '', kids: b.children.length, w: q.width, h: q.height, gap: gap, shown: vis(b) }; }) : [];
  o.fm = fm ? { shown: vis(fm), text: fm.textContent, r: fm.getBoundingClientRect().right } : null;
  const ag = Array.prototype.filter.call(sec.querySelectorAll('button'), function (b) { return b.textContent.trim() === 'Play again'; });
  o.again = ag.map(function (b) { return { id: b.id, shown: vis(b) }; });
  o.nav = vis(document.getElementById('nav')); o.bar = sy && !sy.hidden ? sy.textContent : ''; o.nxb = nb && !nb.hidden ? nb.textContent : '';
  o.pulse = Array.prototype.map.call(document.querySelectorAll('.pu'), function (x) { return x.id || x.tagName.toLowerCase(); }).join();
  const seen = {}; o.dup = [];
  document.querySelectorAll('[id]').forEach(function (x) { if (seen[x.id]) { if (o.dup.indexOf(x.id) < 0) o.dup.push(x.id); } seen[x.id] = 1; });
  /* words that are cut off: a box narrower than what is written in it */
  o.cut = Array.prototype.filter.call(sec.querySelectorAll('h2,p,button,span,b'), function (x) { return vis(x) && x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).display !== 'inline'; }).map(function (x) { return (x.id || x.tagName.toLowerCase()) + ' "' + x.textContent.slice(0, 20) + '"'; });
  o.secs = [1, 2, 3, 5, 6].filter(function (n) { return vis(document.getElementById('j' + n)); });
  o.run = document.getAnimations ? document.getAnimations().filter(function (x) { return x.playState === 'running'; }).length : 0;
  return o;
}
/* look at the finish and compare it with what the gate expects for n stars (the stars of each job are taken from the
   page's own list of stars won). The row of stars must have finished lighting before this is called */
async function finSee(S, n, label) {
  const o = await S.page.evaluate(FINLOOK), f = function (m) { S.fail(label + ': ' + m); };
  if (!o.ok) { f('the finish #j6 is not on show (job ' + o.job + ')'); return o; }
  const won = o.got.reduce(function (a, b) { return a + b; }, 0);
  if (won !== n) f('the gate expected ' + n + ' stars won, the page\'s list holds ' + won);
  if (o.tot !== '★ ' + n + '/15') f('#tot reads "' + o.tot + '" with ' + n + ' stars');
  if (o.secs.join() !== '6') f('only the finish may be on show, on show are the sections ' + o.secs.join(', '));
  if (o.head !== finHead(n)) f('the heading must read "' + finHead(n) + '" with ' + n + ' stars, it reads "' + o.head + '"');
  /* the fish with a crown: the orange fish of job 1, a yellow crown, a few bubbles, no words */
  if (!o.fish || !o.fish.shown) f('the fish picture #ff is not on show');
  else {
    if (o.fish.label !== FIN.fish || o.fish.role !== 'img') f('the fish picture must be labelled "' + FIN.fish + '" (role img): it is labelled "' + o.fish.label + '" (role ' + o.fish.role + ')');
    if (o.fish.fills.indexOf('#ff9f1c') < 0 || o.fish.fills.indexOf('#ffd166') < 0 || o.fish.circles < 3) f('the fish picture must hold the orange fish of job 1 (#ff9f1c), a yellow crown (#ffd166) and a few bubbles: its colours are ' + o.fish.fills.join(' ') + ', it has ' + o.fish.circles + ' circles');
    if (o.fish.w < 120 || o.fish.h < 50 || o.fish.l < -0.5 || o.fish.w > o.inW + 0.5) f('the fish picture is ' + r1(o.fish.w) + ' by ' + r1(o.fish.h) + ' px (at least 120 by 50, at most as wide as the section, ' + r1(o.inW) + ' px)');
    if (o.fish.texts) f('the fish picture holds ' + o.fish.texts + ' texts (none expected)');
    if (!o.fish.first) f('the fish picture must come right under the heading');
  }
  /* the row of 15 stars: one row, inside its band, the first n lit and bright, the rest empty */
  if (!o.band || !o.band.shown) f('the row of stars #fs is not on show');
  else {
    const k = o.band.k, lit = k.filter(function (x) { return x.lit; }).length;
    if (o.band.n !== 15 || k.some(function (x) { return x.t !== '★' && x.t !== '☆'; })) f('the row must hold 15 stars, it holds ' + o.band.n + ': "' + k.map(function (x) { return x.t; }).join('') + '"');
    else {
      if (lit !== n || k.some(function (x, i) { return x.lit !== (i < n); })) f('with ' + n + ' stars the first ' + n + ' stars of the row must be lit and no other: the row reads ' + k.map(function (x) { return x.t; }).join(''));
      if (k.some(function (x) { return Math.abs(x.top - k[0].top) > 0.5; })) f('the 15 stars must stand in one row');
      if (k.some(function (x) { return x.l < o.band.l - 0.5 || x.r > o.band.r + 0.5; }) || k.some(function (x, i) { return i > 0 && x.l < k[i - 1].r - 0.5; })) f('the 15 stars must fit side by side inside their band (' + r1(o.band.l) + ' to ' + r1(o.band.r) + ' px): they reach from ' + r1(k[0].l) + ' to ' + r1(k[14].r) + ' px' + (k.some(function (x, i) { return i > 0 && x.l < k[i - 1].r - 0.5; }) ? ' and overlap' : ''));
      const cl = k.filter(function (x) { return x.lit; }).map(function (x) { return x.col; }), ce = k.filter(function (x) { return !x.lit; }).map(function (x) { return x.col; });
      if (cl.length && ce.length && cl[0] === ce[0]) f('a lit star must have another colour than an empty one (both are ' + cl[0] + ')');
    }
  }
  if (o.rank !== finSays(n) || !o.rankShown) f('the rank line #fr must read "' + finSays(n) + '", it ' + (o.rankShown ? 'reads "' + o.rank + '"' : 'is not on show'));
  /* the lines under it, in the order of the spec */
  const want = [finSays(n), FIN.all, FIN.ask, FIN.hard];
  if (o.paras.filter(function (t) { return t; }).join(' | ') !== want.join(' | ')) f('the lines of the finish must read [' + want.join(' | ') + '], they read [' + o.paras.filter(function (t) { return t; }).join(' | ') + ']');
  if (o.lines.length !== 5) f('#fl must hold five wide buttons, one for each job: it holds ' + o.lines.length);
  else o.lines.forEach(function (b, j) {
    const st = o.got.map(function (g, k) { return FIN.job[k] === j + 1 ? (g ? '★' : '☆') : ''; }).join('');
    if (b.tag !== 'BUTTON' || !b.shown) f('line ' + (j + 1) + ' must be a button on show');
    if (b.text !== FIN.lines[j]) f('line ' + (j + 1) + ' must read "' + FIN.lines[j] + '", it reads "' + b.text + '"');
    if (b.stars !== st) f('line ' + (j + 1) + ' must show the stars of job ' + (j + 1) + ', ' + st + ': it shows "' + b.stars + '"');
    if (b.w < o.inW - 1) f('line ' + (j + 1) + ' must be a wide button, as wide as the section inside (' + r1(o.inW) + ' px): it is ' + r1(b.w) + ' px wide');
    if (b.kids === 2 && b.gap < 4) f('line ' + (j + 1) + ': its stars run into its words (' + r1(b.gap) + ' px between them)');
  });
  if (!o.fm) f('the button "' + FIN.more + '" (#fm) is missing');
  else {
    if (o.fm.text !== FIN.more) f('#fm must read "' + FIN.more + '", it reads "' + o.fm.text + '"');
    if (o.fm.shown !== (n < 15)) f('"' + FIN.more + '" must ' + (n < 15 ? 'show below 15 stars' : 'be hidden at 15 stars') + ': it is ' + (o.fm.shown ? 'on show' : 'hidden'));
  }
  if (o.again.length !== 1 || !o.again[0].shown) f('the finish must show one button "' + FIN.again + '": found ' + o.again.length + (o.again.length && !o.again[0].shown ? ' (not on show)' : ''));
  if (o.nav) f('the Back and Next row #nav must be hidden on the finish');
  if (o.bar !== finHead(n) || o.nxb) f('the bar must say "' + finHead(n) + '" with ' + n + ' stars and show no button: it says "' + o.bar + '"' + (o.nxb ? ' and shows the button "' + o.nxb + '"' : ''));
  if (o.pulse) f('nothing may pulse on the finish, #' + o.pulse + ' does');
  if (o.dup.length) f('two parts of the page share a name (id): ' + o.dup.join(', ') + '. The page finds only the first one by its name');
  if (o.cut.length) f('words are cut off: ' + o.cut.join(', '));
  return o;
}
/* the row of stars as the recorder saw it light: empty first, then one more star every 120 ms or so, n in all, then nothing */
async function finLit(S, n, label) {
  const log = await S.page.evaluate(function () { return window.__fn || []; }), f = function (m) { S.fail(label + ': ' + m); };
  const want = []; for (let k = 0; k <= n; k++) want.push(new Array(k + 1).join('1') + new Array(16 - k).join('0'));
  if (log.map(function (e) { return e.v; }).join('|') !== want.join('|')) { f('the row must open with 15 empty stars and then light its first ' + n + ' stars one by one: it went ' + log.map(function (e) { return e.v + '@' + e.t; }).join(' ').slice(0, 300)); return; }
  if (!n) return;
  const gaps = []; for (let k = 1; k < log.length; k++) gaps.push(log[k].t - log[k - 1].t);
  const mean = gaps.reduce(function (a, b) { return a + b; }, 0) / gaps.length, lo = Math.min.apply(null, gaps), hi = Math.max.apply(null, gaps);
  if (lo < 95 || mean < 112 || mean > 175 || hi > 500) f('the stars must light about 120 ms apart: the ' + gaps.length + ' steps took ' + lo + ' to ' + hi + ' ms, ' + Math.round(mean) + ' ms on average');
  S.finPace = n + ' stars lit ' + Math.round(mean) + ' ms apart';
}
/* a child who leaves the finish while its stars still light: the row must stop at once, and with it the notes. The
   recorder FINREC must have been started before the finish opened, and the child must have left it by now.
   n: the stars the child has. With 8 stars or more the row takes a second to light: the gate must then have left in time */
async function finLeft(S, n, label) {
  const len = function () { return S.page.evaluate(function () { return (window.__fn || []).length; }); };
  const b = await len();
  await sleep(Math.min(1500, n * 120 + 500));
  const a = await len();
  if (a !== b) S.fail(label + ': the child left the finish while its stars lit (' + Math.max(0, b - 1) + ' of ' + n + ' were lit), and the row went on lighting behind its back: ' + (a - b) + ' more changes of the row (each one plays a note too)');
  if (n >= 8 && b > n) S.fail(label + ': the gate was too slow to leave the finish while its ' + n + ' stars lit (all were lit already): nothing is proved here');
}
async function d6(S, n) {
  const p = S.page, L = 'finish';
  /* a child with every star of job 5 taps the wide bar button "All stars here! Finish →"; any other child the Finish button under the page */
  const viaBar = await p.evaluate(function () { const b = document.getElementById('nxb'); return window.JOB === 5 && !!b && !b.hidden; });
  if (viaBar) {
    const t = (await txt(p, 'nxb')).trim();
    if (t !== J5.fin) S.fail(L + ': the bar button of job 5 reads "' + t + '" (spec: "' + J5.fin + '")');
    await p.evaluate(FINREC);
    if (!(await tapEl(S, '#nxb', L + ': the bar button "' + J5.fin + '"'))) return;
    if (!(await W(S, 'window.JOB===6', L + ': the bar button did not open the finish', 3000))) return;
  } else {
    if (!(await toJob(S, 5))) return;
    await p.evaluate(FINREC);
    if (!(await toJob(S, 6))) return;
  }
  await sleep(n * 120 + 900);
  await finLit(S, n, L + ' with ' + n + ' stars');
  await finSee(S, n, L + ' with ' + n + ' stars');
  await rulesNow(S, L + ' with ' + n + ' stars');
  if (SHOTS) { await p.evaluate(function () { window.scrollTo({ top: 0, behavior: 'instant' }); }); await sleep(80); await p.screenshot({ path: path.join(SHOTS, '375-robot-finish.png'), fullPage: true }); }
  /* each of the five lines opens its job; the Next buttons lead back to the finish, and the row of stars lights again */
  for (let j = 1; j <= 5; j++) {
    if (!(await tapEl(S, '#fl > :nth-child(' + j + ')', L + ': line ' + j))) return;
    if (!(await W(S, 'window.JOB===' + j, L + ': line ' + j + ' must open job ' + j, 3000))) return;
    const st = await p.evaluate(function () { function vis(e) { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; } return { secs: [1, 2, 3, 5, 6].filter(function (n) { return vis(document.getElementById('j' + n)); }), nav: vis(document.getElementById('nav')), y: window.scrollY }; });
    if (st.secs.join() !== String(FIN.sec[j]) || !st.nav) S.fail(L + ': line ' + j + ' opened the sections [' + st.secs.join(', ') + '] (expected j' + FIN.sec[j] + ')' + (st.nav ? '' : ', and the Back and Next row is not on show'));
    if (st.y > 1) S.fail(L + ': line ' + j + ' opened job ' + j + ' scrolled down ' + Math.round(st.y) + ' px: a job must open at its top');
    if ((await tot(p)) !== n) S.fail(L + ': opening job ' + j + ' from the finish changed the stars: #tot reads "' + (await txt(p, 'tot')) + '"');
    /* the robot came back to the finish a moment ago and left it again at once: the row of stars must have stopped */
    if (j === 3) await finLeft(S, n, L + ': line 3 tapped at once');
    await p.evaluate(FINREC);
    if (!(await toJob(S, 6))) return;
    if (j === 5) { await sleep(n * 120 + 900); await finLit(S, n, L + ' opened again from job 5'); await finSee(S, n, L + ' opened again from job 5'); }
  }
  /* below 15 stars: Get the missing stars opens the job of the first goal that is not won */
  if (n < 15) {
    const got = await p.evaluate(function () { const a = []; for (let k = 0; k < 15; k++) a.push(GOT[k] ? 1 : 0); return a; });
    let k = 0; while (got[k]) k++;
    if (await tapEl(S, '#fm', L + ': "' + FIN.more + '"')) {
      if (!(await W(S, 'window.JOB===' + FIN.job[k], L + ': "' + FIN.more + '" must open job ' + FIN.job[k] + ', the job of goal ' + (k + 1) + ', the first that is not won', 3000))) return;
      if (!(await toJob(S, 6))) return;
    }
  }
  /* Play again starts the page afresh: it loads again, with no star, in job 1 */
  const pa = await p.evaluate(function () { window.__mark = 1; const b = Array.prototype.filter.call(document.querySelectorAll('#j6 button'), function (x) { return x.textContent.trim() === 'Play again'; })[0]; if (!b) return null; b.setAttribute('data-gate', 'again'); return 1; });
  if (!pa) { S.fail(L + ': there is no button "' + FIN.again + '"'); return; }
  if (!(await tapEl(S, '#j6 [data-gate=again]', L + ': "' + FIN.again + '"'))) return;
  try {
    await p.waitForFunction('window.__mark===undefined&&typeof JOB!=="undefined"&&JOB===1&&document.getElementById("tot").textContent.replace(/\\s+/g,"")==="★0/15"', null, { timeout: 5000, polling: 100 });
    const fresh = await p.evaluate(function () { function vis(e) { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; } return { got: GOT.filter(Boolean).length, intro: vis(document.getElementById('in')), j1: vis(document.getElementById('j1')), j6: vis(document.getElementById('j6')), say: document.getElementById('say').textContent, y: window.scrollY }; });
    if (fresh.got || !fresh.intro || !fresh.j1 || fresh.j6 || (S.GO && fresh.say !== S.GO[0][1])) S.fail(L + ': after "' + FIN.again + '" the page must be as new: ' + JSON.stringify(fresh));
  } catch (e) { S.fail(L + ': "' + FIN.again + '" must load the page again, with ★ 0/15 in job 1 ' + await snap(p)); }
}

async function checkD(browser) {
  const fails = [], P = await openPage(browser, SIZES[1], {});
  const S = { page: P.page, fail: collector(fails), GO: null };
  const ran = [];
  try {
    await P.page.waitForFunction('typeof JOB!=="undefined"&&typeof GO!=="undefined"', null, { timeout: 5000 });
    S.GO = await P.page.evaluate(function () { return GO; });
    const fns = { 1: d1, 2: d2, 3: d3, 4: d4, 5: d5 };
    for (const j of [1, 2, 3, 4, 5]) {
      if (JOBS.indexOf(j) < 0) continue;
      const nBefore = fails.length;
      try { await fns[j](S); } catch (e) { fails.push('job ' + j + ': the robot stopped: ' + String(e && e.message || e).split('\n')[0].slice(0, 200) + ' ' + await snap(P.page)); }
      ran.push(j + (fails.length > nBefore ? '(' + (fails.length - nBefore) + ' fail)' : ''));
    }
    const got = await tot(P.page);
    if (JOBS.length === 6 && got !== 15) fails.push('all five jobs played but #tot reads "' + (await txt(P.page, 'tot')) + '" (expected "★ 15/15")');
    /* the finish (stage 4): the robot reads the whole screen for the stars it has (with 15: "You are the Chief Modeller of Puddlewick! 15 of 15 stars."),
       opens each job from its line, and ends with Play again, which loads the page afresh */
    if (JOBS.indexOf(6) >= 0) {
      const nBefore = fails.length;
      try { await d6(S, got); } catch (e) { fails.push('finish: the robot stopped: ' + String(e && e.message || e).split('\n')[0].slice(0, 200) + ' ' + await snap(P.page)); }
      ran.push('6' + (fails.length > nBefore ? '(' + (fails.length - nBefore) + ' fail)' : ''));
    }
    P.errs.forEach(function (e) { fails.push(e.slice(0, 200)); });
    return { ok: !fails.length, msg: 'jobs run: ' + ran.join(', ') + '; stars at the end: ' + got + '/15; console/page errors: ' + P.errs.length + (S.b2 ? '; ' + S.b2 : '') + (S.j5 ? '; ' + S.j5 : '') + (S.finPace ? '; finish: ' + S.finPace : '') + (S.plays ? '; ' + S.plays + ' tests watched in jobs 3 and 4, the last one: pipes coloured ' + S.lastPlay.at.join(', ') + ' ms after the tap, verdict at ' + S.lastPlay.verdict + ' ms' : ''), fails: fails };
  } finally { await P.ctx.close(); }
}

/* =====================================================================
   E  lazy child: only Next. Reaches the finish with 0 stars, reads all of it, and is sent to job 1 by "Get the missing stars".
   ===================================================================== */
async function checkE(browser) {
  const fails = [], P = await openPage(browser, SIZES[1], {});
  const S = { page: P.page, fail: collector(fails) }, page = P.page;
  const secOf = [0, 1, 2, 3, 3, 5, 6];
  const trail = [];
  try {
    await page.waitForFunction('typeof JOB!=="undefined"&&JOB===1', null, { timeout: 5000 });
  } catch (e) { fails.push('page did not start in job 1'); await P.ctx.close(); return { ok: false, msg: 'no start', fails: fails }; }
  for (let j = 1; j <= 6; j++) {
    if (j > 1) {
      if (j === 6 && JOBS.indexOf(6) >= 0) await page.evaluate(FINREC); /* stage 4: watch the row of stars from before the finish opens */
      if (!(await tapEl(S, '#nx', 'Next to job ' + j))) break;
      try { await page.waitForFunction('window.JOB===' + j, null, { timeout: 4000, polling: 50 }); } catch (e) { fails.push('Next did not open job ' + j); break; }
      await sleep(100);
    }
    const st = await page.evaluate(function (a) {
      function vis(e) { if (!e) return false; const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none'; }
      const o = { secs: [], intro: vis(document.getElementById('in')), back: vis(document.getElementById('bk')), nav: vis(document.getElementById('nav')), tot: document.getElementById('tot').textContent.trim(), sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
      [1, 2, 3, 5, 6].forEach(function (n) { if (vis(document.getElementById('j' + n))) o.secs.push(n); });
      return o;
    });
    trail.push(j + ':' + st.secs.join('+'));
    if (st.secs.length !== 1 || st.secs[0] !== secOf[j]) fails.push('job ' + j + ': sections on show are [' + st.secs.map(function (n) { return 'j' + n; }).join(', ') + '], expected only j' + secOf[j]);
    if (j > 1 && st.intro) fails.push('job ' + j + ': the intro #in still shows (it hides on jobs 2 to 6)');
    if (j === 1 && !st.intro) fails.push('job 1: the intro #in should show');
    if (j > 1 && j < 6 && !st.back) fails.push('job ' + j + ': the Back button #bk should show');
    if (j === 6 && st.nav) fails.push('job 6: the Back/Next row #nav should be hidden');
    if (st.tot !== '★ 0/15') fails.push('job ' + j + ': #tot reads "' + st.tot + '" for a child who did nothing (expected "★ 0/15")');
    if (st.sw > st.cw) fails.push('job ' + j + ': sideways scroll ' + st.sw + ' > ' + st.cw);
    if (j === 3) { /* Back is never locked: go back one job and forward again */
      if (await tapEl(S, '#bk', 'Back from job 3')) {
        try { await page.waitForFunction('window.JOB===2', null, { timeout: 3000, polling: 50 }); } catch (e) { fails.push('job 3: Back did not open job 2'); }
        await tapEl(S, '#nx', 'Next to job 3 again');
        try { await page.waitForFunction('window.JOB===3', null, { timeout: 3000, polling: 50 }); } catch (e) { fails.push('job 2: Next did not open job 3 again'); }
      }
    }
  }
  const final = await page.evaluate(function () { return { job: window.JOB, tot: document.getElementById('tot').textContent.trim() }; });
  if (final.job !== 6) fails.push('did not reach the finish: stopped at job ' + final.job);
  let rank = 'not checked (--jobs has no 6)';
  if (JOBS.indexOf(6) >= 0) {
    /* changed in stage 4. The first form of this check only looked for the words "Puddle Spotter" in #fr. Now the whole
       finish of a child who did nothing is read: the exact sentence, the row of 15 stars that opens empty and stays empty
       (watched from before the tap on Finish), the five lines with empty stars, nothing that pulses, the phone rules, and
       "Get the missing stars", which must open job 1 at its top with nothing won */
    const LZ = 'finish of the lazy child';
    rank = (await txt(page, 'fr')).replace(/\s+/g, ' ').trim().slice(0, 60);
    if (rank !== 'You are a Puddle Spotter! 0 of 15 stars.') fails.push(LZ + ': with 0 stars #fr must read "You are a Puddle Spotter! 0 of 15 stars.", it reads "' + rank + '"');
    if (final.job === 6) {
      await sleep(1500);
      await finLit(S, 0, LZ);
      await finSee(S, 0, LZ);
      await rulesNow(S, LZ);
      if (SHOTS) { await page.evaluate(function () { window.scrollTo({ top: 0, behavior: 'instant' }); }); await sleep(80); await page.screenshot({ path: path.join(SHOTS, '375-lazy-finish.png'), fullPage: true }); }
      if ((await tapEl(S, '#fm', LZ + ': "' + FIN.more + '"')) && (await W(S, 'window.JOB===1', LZ + ': "' + FIN.more + '" must open job 1, the job of the first goal', 3000))) {
        await sleep(100);
        const st = await page.evaluate(function () {
          function vis(e) { if (!e) return false; const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none'; }
          return { secs: [1, 2, 3, 5, 6].filter(function (n) { return vis(document.getElementById('j' + n)); }).join(), intro: vis(document.getElementById('in')), nav: vis(document.getElementById('nav')), tot: document.getElementById('tot').textContent.trim(), say: document.getElementById('say').textContent, y: window.scrollY, won: (function () { let n = 0; for (let k = 0; k < 15; k++) if (GOT[k]) n++; return n; })() };
        });
        if (st.secs !== '1' || !st.intro || !st.nav || st.tot !== '★ 0/15' || st.won || st.y > 1 || st.say !== 'Press Make it rain.') fails.push(LZ + ': after "' + FIN.more + '" the child must be in job 1, at its top, with the intro, the Next row, no star and the first goal in the bar: ' + JSON.stringify(st));
      }
    }
  }
  P.errs.forEach(function (e) { fails.push(e.slice(0, 200)); });
  await P.ctx.close();
  return { ok: !fails.length, msg: 'sections per job ' + trail.join(' '), fails: fails.length ? fails : [], extra: 'tot ' + final.tot + '; rank: ' + rank };
}

/* =====================================================================
   F  sound: counting stand-in for AudioContext (it also notes the order of the sounds), plus a run with the real one
   ===================================================================== */
/* runs in the page before the page's own scripts */
function AUDIO_STUB() {
  /* hz: for each oscillator started, the first pitch the page set on it (its note, before any glide) */
  /* seq (stage 4): all that the page starts, in order: ['noise' or 'osc', pitch, loudness (the first value set on the gain it is wired to), time in ms] */
  const S = window.__au = { ctxs: 0, loopStarted: 0, loopRunning: 0, srcs: 0, osc: 0, hz: [], dest: [], calls: 0, seq: [] };
  function P(v) { const p = { _v: v, get value() { return this._v; }, set value(x) { this._v = x; }, setValueAtTime: function (x) { if (p._f === undefined) p._f = x; this._v = x; return p; }, exponentialRampToValueAtTime: function (x) { this._v = x; return p; }, linearRampToValueAtTime: function (x) { this._v = x; return p; }, setTargetAtTime: function (x) { this._v = x; return p; }, cancelScheduledValues: function () { return p; } }; return p; }
  function Nd(ctx) { this._ctx = ctx; this.connect = function (n) { this._to = n; if (n === ctx.destination) S.dest.push(this); return n; }; this.disconnect = function () { }; }
  function AC() {
    S.ctxs++;
    const ctx = this; ctx.sampleRate = 44100; ctx.state = 'running'; ctx.destination = { isDestination: true };
    Object.defineProperty(ctx, 'currentTime', { get: function () { return performance.now() / 1000; } });
    ctx.createBuffer = function (c, n) { S.calls++; return { length: n, getChannelData: function () { return new Float32Array(n); } }; };
    ctx.createGain = function () { S.calls++; const n = new Nd(ctx); n.gain = P(1); return n; };
    ctx.createOscillator = function () { S.calls++; const n = new Nd(ctx); n.type = 'sine'; n.frequency = P(440); n.start = function () { S.osc++; const hz = Math.round(n.frequency._f === undefined ? n.frequency._v : n.frequency._f), g = n._to && n._to.gain; S.hz.push(hz); S.seq.push(['osc', hz, g ? (g._f === undefined ? g._v : g._f) : null, Math.round(performance.now())]); }; n.stop = function () { }; return n; };
    ctx.createBufferSource = function () { S.calls++; const n = new Nd(ctx); n.buffer = null; n.loop = false; n._stopped = false; n.start = function () { S.srcs++; S.seq.push(['noise', 0, null, Math.round(performance.now())]); if (this.loop) { S.loopStarted++; S.loopRunning++; } }; n.stop = function () { if (this.loop && !this._stopped) { this._stopped = true; S.loopRunning--; } }; return n; };
    ctx.createBiquadFilter = function () { S.calls++; const n = new Nd(ctx); n.type = 'lowpass'; n.Q = P(1); n.frequency = P(350); n.gain = P(0); return n; };
    ctx.resume = function () { return Promise.resolve(); }; ctx.suspend = function () { return Promise.resolve(); };
  }
  window.AudioContext = AC; window.webkitAudioContext = AC;
}
async function checkF(browser) {
  const fails = [], out = [];
  /* 1 the counting stand-in */
  let P = await openPage(browser, SIZES[1], { init: AUDIO_STUB });
  let S = { page: P.page, fail: collector(fails) };
  await sleep(1200);
  let a = await P.page.evaluate(function () { return window.__au; });
  if (!a) fails.push('the stand-in for AudioContext was not put in');
  else {
    out.push('contexts before a tap: ' + a.ctxs);
    if (a.ctxs !== 0) fails.push('an AudioContext was created before the first tap (' + a.ctxs + ')');
  }
  if (await tapEl(S, '#go', 'Make it rain')) {
    try { await P.page.waitForFunction('window.__au.loopRunning>=1', null, { timeout: 4000, polling: 50 }); } catch (e) { fails.push('after "Make it rain" no looped source is running (contexts ' + (await P.page.evaluate(function () { return window.__au.ctxs; })) + ', looped sources started ' + (await P.page.evaluate(function () { return window.__au.loopStarted; })) + ')'); }
    a = await P.page.evaluate(function () { return window.__au; });
    out.push('after Make it rain: contexts ' + a.ctxs + ', looped sources running ' + a.loopRunning);
    if (a.ctxs !== 1) fails.push('one AudioContext expected after the first tap, found ' + a.ctxs);
  }
  /* the mute button: master gain (the gain node wired to the destination) goes to 0 and back */
  const mg = function () { return P.page.evaluate(function () { const d = window.__au.dest[0]; return d ? { v: d.gain.value, n: window.__au.dest.length } : null; }); };
  const m0 = await mg();
  if (!m0) fails.push('no master gain node is wired to the destination');
  else if (!(m0.v > 0)) fails.push('the master gain is ' + m0.v + ' before mute (expected above 0)');
  const pr = function () { return P.page.evaluate(function () { const m = document.getElementById('mu'); return m ? m.getAttribute('aria-pressed') : 'missing #mu'; }); };
  if ((await pr()) !== 'true') fails.push('#mu aria-pressed is "' + (await pr()) + '" at the start (spec: true)');
  if (await tapEl(S, '#mu', 'mute button')) {
    await sleep(150);
    const m1 = await mg();
    out.push('master gain: ' + (m0 ? m0.v : '?') + ' -> muted ' + (m1 ? m1.v : '?'));
    if (!m1 || m1.v !== 0) fails.push('after the mute tap the master gain is ' + (m1 ? m1.v : 'missing') + ' (expected 0)');
    if ((await pr()) !== 'false') fails.push('after the mute tap #mu aria-pressed is "' + (await pr()) + '" (expected false)');
    await tapEl(S, '#mu', 'mute button (unmute)');
    await sleep(150);
    const m2 = await mg();
    out.push('unmuted ' + (m2 ? m2.v : '?'));
    if (!m2 || !(m2.v > 0)) fails.push('after the second tap the master gain is ' + (m2 ? m2.v : 'missing') + ' (expected above 0)');
    if ((await pr()) !== 'true') fails.push('after the second tap #mu aria-pressed is "' + (await pr()) + '" (expected true)');
  }
  /* the sounds of jobs 3 and 4 (added in stage 2; spec 3.3), heard through the stand-in: hz lists the pitch of every
     oscillator the page starts, srcs counts its noise sources. The pitches come from the page's own scale NOTE.
     A test plays notes 0, 2, 3 and 5 of the scale, one for each pipe; a flood adds the spill sound (noise); a test with
     no flood adds the dry sound; a change that grows or costs something plays one step note, up the scale from its
     first note each time a job or level opens; a change that only takes back plays nothing */
  const NOTE = await P.page.evaluate(function () { return typeof NOTE === 'undefined' ? null : NOTE.map(Math.round); });
  const heard = function () { return P.page.evaluate(function () { return { hz: window.__au.hz.slice(), srcs: window.__au.srcs, ctxs: window.__au.ctxs, seq: window.__au.seq.slice() }; }); };
  /* what the page started since h */
  const since = async function (h) { const n = await heard(); return { hz: n.hz.slice(h.hz.length), srcs: n.srcs - h.srcs, ctxs: n.ctxs, seq: n.seq.slice(h.seq.length) }; };
  /* is want inside list, in this order? */
  const sub = function (list, want) { let k = 0; list.forEach(function (x) { if (k < want.length && x === want[k]) k++; }); return k === want.length; };
  const hzs = function (d) { return (d.hz.join(', ') || 'none') + ' Hz'; };
  /* the sounds of job 2 (added in stage 3; spec 4.2), heard through the stand-in. Each lid and each right pipe plays one
     step note, the next one up the page's scale each time, and the scale starts again at each new level. A dot that is
     only lit plays a short sound that is no step note. A wrong pair plays the low buzz, under the lowest step note */
  if (JOBS.indexOf(2) >= 0 && (await toJob(S, 2))) {
    const L2 = 'sounds of job 2';
    if (!NOTE || NOTE.length < 8) fails.push('the page has no scale NOTE of 8 notes or more to take the step notes of job 2 from');
    else {
      let h, d, r, k = 0;
      /* one tap, and what it must play: a step note (the next of the scale), a sound that is no step note, or the low buzz */
      const step = async function (what, tap, kind) {
        h = await heard(); r = await tap(); await sleep(120); d = await since(h);
        if (kind === 'step') { if (d.hz[0] !== NOTE[k] || d.srcs) fails.push(L2 + ': ' + what + ' must play step note ' + (k + 1) + ' of the scale (' + NOTE[k] + ' Hz) first, and no noise: it started ' + hzs(d) + ' and ' + d.srcs + ' noise sources'); k++; }
        if (kind === 'tick' && (d.hz.length !== 1 || NOTE.indexOf(d.hz[0]) >= 0 || d.srcs)) fails.push(L2 + ': ' + what + ' must play one short sound that is no step note: it started ' + hzs(d) + ' and ' + d.srcs + ' noise sources');
        if (kind === 'buzz' && (d.hz.length !== 1 || !(d.hz[0] < NOTE[0]) || d.srcs)) fails.push(L2 + ': ' + what + ' must play the low buzz, one sound under the lowest step note (' + NOTE[0] + ' Hz): it started ' + hzs(d) + ' and ' + d.srcs + ' noise sources');
        if (kind === 'none' && (d.hz.length || d.srcs)) fails.push(L2 + ': ' + what + ' must play nothing: it started ' + hzs(d) + ' and ' + d.srcs + ' noise sources');
        return r;
      };
      S.B = bFresh(0);
      for (const i of [0, 1, 2, 3]) await step('lid ' + (i + 1), function () { return bLid(S, i, L2); }, 'step');
      await step('a first dot', function () { return bDot(S, 0, L2); }, 'tick');
      for (const i of [1, 2, 3]) await step('the pipe to dot ' + i, function () { return bDot(S, i, L2); }, 'step');
      await step('the last pipe of Drip Road', function () { return bDot(S, 4, L2); }, 'step');
      if (d.hz.length < 3) fails.push(L2 + ': the last pipe of a level must also play the star sound after its step note: it started ' + hzs(d));
      out.push('job 2 level 1: 4 lids and 4 pipes played step notes 1 to 8 (' + NOTE.slice(0, 8).join(', ') + ' Hz)');
      await step('a tap on a finished copy', function () { return bDot(S, 0, L2); }, 'none');
      if (await nextLevel(S, 'bcap', /Puddlewick/, L2 + ': level 2 opens')) {
        S.B = bFresh(1); k = 0;
        await step('a first dot on level 2', function () { return bDot(S, 1, L2); }, 'tick');
        if ((await step('a wrong pair', function () { return bDot(S, 5, L2); }, 'buzz')) !== 'buzz') fails.push(L2 + ': the gate expected dot 1 then dot 5 to be a wrong pair');
        out.push('a wrong pair: ' + hzs(d));
        await step('the first pipe of level 2 (dot 5 to dot 6)', function () { return bDot(S, 6, L2); }, 'step');
        await step('the second pipe of level 2 (dot 6 to dot 2)', function () { return bDot(S, 2, L2); }, 'step');
        await step('a dot far away', function () { return bDot(S, 0, L2); }, 'tick');
        /* the rest of Puddlewick along the chain, then level 3: a test that is not the same plays the low buzz; the step
           notes start again; the test that is the same plays the dry sound (as the page's own sfx('dry') plays it) and the star sound */
        for (const i of [1, 2, 3]) await step('the pipe to dot ' + i + ' of level 2', function () { return bDot(S, i, L2); }, 'step');
        await step('the last pipe of Puddlewick', function () { return bDot(S, 4, L2); }, 'step');
        if (d.hz.length < 3) fails.push(L2 + ': the last pipe of level 2 must also play the star sound after its step note: it started ' + hzs(d));
        if (await nextLevel(S, 'bcap', /^The real town$/, L2 + ': level 3 opens')) {
          S.B = bFresh(2); k = 0;
          h = await heard(); await P.page.evaluate(function () { sfx('dry'); }); await sleep(80);
          const dry = (await since(h)).hz;
          if (dry.length < 2) fails.push(L2 + ': the page\'s own sfx("dry") started ' + dry.length + ' sounds, expected its two notes');
          if ((await step('a test of the rushed copy (not the same)', function () { return bTest(S, L2); }, 'buzz')) !== false) fails.push(L2 + ': the gate expected the rushed copy to fail its test');
          await step('a first dot on level 3', function () { return bDot(S, 1, L2); }, 'tick');
          await step('the first missing pipe (dot 1 to dot 2)', function () { return bDot(S, 2, L2); }, 'step');
          await step('a dot far away on level 3', function () { return bDot(S, 9, L2); }, 'tick');
          await step('the second missing pipe (dot 9 to dot 5)', function () { return bDot(S, 5, L2); }, 'step');
          h = await heard(); r = await bTest(S, L2 + ': the test of the full copy'); await sleep(150); d = await since(h);
          if (r !== true) fails.push(L2 + ': the gate expected the full copy to pass its test');
          if (!sub(d.hz, dry) || d.hz.length < dry.length + 2 || d.srcs || d.hz.some(function (x) { return x < NOTE[0]; })) fails.push(L2 + ': a test that is the same must play the dry sound (' + dry.join(', ') + ' Hz) and then the star sound, with no buzz and no noise: it started ' + hzs(d) + ' and ' + d.srcs + ' noise sources');
          out.push('level 3: a test that is not the same played the low buzz; the test that is the same played ' + hzs(d));
        }
      }
    }
  }
  if (JOBS.indexOf(3) >= 0 && (await toJob(S, 3))) {
    if (!NOTE || NOTE.length < 6) fails.push('the page has no scale NOTE to take the notes of a test from');
    else {
      const want = [NOTE[0], NOTE[2], NOTE[3], NOTE[5]], L3 = 'sounds of job 3', L4 = 'sounds of job 4';
      let h, d;
      S.R = nFresh(0);
      h = await heard();
      if (await nTest(S, /^Manhole 3 floods! /, L3 + ': a test that floods')) {
        d = await since(h);
        out.push('a test in job 3 that floods started oscillators of ' + hzs(d) + ' and ' + d.srcs + ' noise source(s)');
        if (!sub(d.hz, want)) fails.push(L3 + ': a test must play a note for each pipe, notes 0, 2, 3 and 5 of the page\'s scale in this order (' + want.join(', ') + ' Hz): the oscillators it started were ' + hzs(d));
        if (d.srcs < 1) fails.push(L3 + ': a test that floods must play the spill sound (a noise source): it started ' + d.srcs + ' noise sources');
        if (d.ctxs !== 1) fails.push(L3 + ': a test made another AudioContext (' + d.ctxs + ' in all)');
      }
      h = await heard(); await pipe(S, 2, 1, L3); d = await since(h);
      if (d.hz.join() !== String(NOTE[0]) || d.srcs) fails.push(L3 + ': pipe 3 made bigger must play one step note, the first of the scale (' + NOTE[0] + ' Hz), and nothing else: it started ' + hzs(d) + ' and ' + d.srcs + ' noise sources');
      h = await heard(); await pipe(S, 3, 1, L3); d = await since(h);
      if (d.hz.join() !== String(NOTE[1]) || d.srcs) fails.push(L3 + ': pipe 4 made bigger must play the next step note of the scale (' + NOTE[1] + ' Hz), and nothing else: it started ' + hzs(d) + ' and ' + d.srcs + ' noise sources');
      /* the first dry test also wins a star (with its own sound). The second wins nothing: what it plays after its four notes is the dry sound */
      await nTest(S, /^No floods! /, L3 + ': a test with no flood');
      h = await heard();
      if (await nTest(S, /^No floods! /, L3 + ': a second test with no flood')) {
        d = await since(h);
        out.push('a test with no flood: ' + hzs(d));
        if (!sub(d.hz, want)) fails.push(L3 + ': a test with no flood must play the same four notes (' + want.join(', ') + ' Hz): the oscillators it started were ' + hzs(d));
        if (d.hz.length < 5) fails.push(L3 + ': a test with no flood must play the dry sound after its four notes: the oscillators it started were ' + hzs(d));
        if (d.srcs) fails.push(L3 + ': a test with no flood started ' + d.srcs + ' noise sources (the spill sound is for a flood)');
      }
      h = await heard(); await pipe(S, 3, 1, L3); d = await since(h);
      if (d.hz.length || d.srcs) fails.push(L3 + ': pipe 4 tapped when big goes back to small: that grows nothing and must play nothing, but it started ' + hzs(d) + ' and ' + d.srcs + ' noise sources');
      if ((await toJob(S, 4)) && (await toJob(S, 3))) {
        S.R = nFresh(0);
        h = await heard(); await pipe(S, 2, 1, L3); d = await since(h);
        if (d.hz.join() !== String(NOTE[0])) fails.push(L3 + ': when the job opens again the step notes start from the first note of the scale again (' + NOTE[0] + ' Hz): pipe 3 made bigger started ' + hzs(d));
      }
      /* job 4, level 2 (reached by winning level 1): digging a tank costs coins and plays a note, filling it in plays nothing */
      if (JOBS.indexOf(4) >= 0 && (await toJob(S, 4))) {
        S.R = nFresh(1);
        await pipe(S, 1, 1, L4);
        if ((await nTest(S, /^No floods, and you spent 2 of 2 coins!$/, L4 + ': the plan of level 1')) && (await nextLevel(S, 'nres', /Drip Road/, L4 + ': level 2 opens'))) {
          S.R = nFresh(2);
          h = await heard(); await tank(S, 2, L4); d = await since(h);
          if (d.hz.join() !== String(NOTE[0]) || d.srcs) fails.push(L4 + ': digging a tank must play one step note, the first of the scale at a new level (' + NOTE[0] + ' Hz): it started ' + hzs(d) + ' and ' + d.srcs + ' noise sources');
          h = await heard(); await tank(S, 2, L4); d = await since(h);
          if (d.hz.length || d.srcs) fails.push(L4 + ': filling a tank in costs nothing and must play nothing, but it started ' + hzs(d) + ' and ' + d.srcs + ' noise sources');
          out.push('step notes and silent undo heard in jobs 3 and 4');
        }
      }
    }
  }
  /* the sounds of job 5 and of the finish (added in stage 4; spec 5 and 6), heard through the stand-in, which now also
     notes the order of all that the page starts (seq: a noise or a note, with its pitch, its loudness and its time).
     The gate first lets the page play its own flush, tick, star sound and tune, and notes what each one starts.
     A flush by a real tap must then play the flush sound at the tap and one tick for every pipe, one by one; a flush
     that wins a star ends with the star sound, any other flush ends with its last tick; the box and its part buttons
     play nothing, as before stage 4. The finish plays the tune and then one note for each star won, one by one, each
     of them softer than the notes of the tune (spec 6: "a soft note each") */
  const own = async function (name) { const h = await heard(); await P.page.evaluate(function (n) { sfx(n); }, name); await sleep(80); return (await since(h)).seq; };
  const key = function (e) { return e[0] === 'noise' ? 'noise' : e[1] + ' Hz'; }, keys = function (a) { return a.map(key).join(', ') || 'nothing'; };
  if (JOBS.indexOf(5) >= 0 && (await toJob(S, 5))) {
    const L5 = 'sounds of job 5', M = await j5Map(S, L5);
    const oFlush = await own('flush'), oTick = await own('tick'), oStar = await own('star');
    if (oFlush.length !== 1 || oFlush[0][0] !== 'noise') fails.push(L5 + ': the page\'s own sfx("flush") must be one burst of noise, it started ' + keys(oFlush));
    else if (oTick.length !== 1 || oTick[0][0] !== 'osc') fails.push(L5 + ': the page\'s own sfx("tick") must be one short note, it started ' + keys(oTick));
    else if (oStar.length < 2) fails.push(L5 + ': the page\'s own sfx("star") must be two notes or more, it started ' + keys(oStar));
    else if (M) {
      const s0 = await tot(P.page);
      /* one flush by a real tap on the first manhole that rides so many pipes, and what it must play */
      const flush = async function (what, pipes, star) {
        const h = await heard(), r = await j5Ride(S, M, M.by(pipes), L5 + ': ' + what);
        if (!r || r.bad) return false;
        await sleep(150);
        const d = (await since(h)).seq, want = oFlush.concat(new Array(r.n).fill(oTick[0]), star ? oStar : []);
        if (keys(d) !== keys(want)) { fails.push(L5 + ': ' + what + ' must play the flush sound, then ' + r.n + ' ticks, one for each pipe, ' + (star ? 'then the star sound' : 'and then nothing: no star sound, no buzz') + ' (' + keys(want) + '): it played ' + keys(d)); return true; }
        const gaps = []; for (let k = 1; k <= r.n; k++) gaps.push(d[k][3] - d[k - 1][3]);
        if (Math.min.apply(null, gaps) < 60) fails.push(L5 + ': ' + what + ': the ticks must come one by one with the pipes, about 90 ms apart, the first one a pipe after the tap: the gaps were ' + gaps.join(', ') + ' ms');
        return true;
      };
      if (await flush('the first flush, 6 pipes', 6, true)) {
        await expTot(S, s0 + 1, L5 + ': the first flush wins star 14');
        await flush('a flush of 9 pipes, too short for goal 15', 9, false);
        const h = await heard();
        if (await tapEl(S, '#nwq summary', L5 + ': "' + J5.box + '"')) { await sleep(150); await tapEl(S, '#nwl [data-k=tk]', L5 + ': the button "Storage tanks"'); await sleep(150); await tapEl(S, '#nwl [data-k=tk]', L5 + ': the button "Storage tanks" again'); await sleep(150); }
        const d = (await since(h)).seq;
        if (d.length) fails.push(L5 + ': the box and its part buttons must play nothing, as before stage 4: they played ' + keys(d));
        await flush('a flush of 17 pipes', 17, true);
        await expTot(S, s0 + 2, L5 + ': a flush of 17 pipes wins star 15');
        await flush('the longest flush, with every star won', 20, false);
        out.push('job 5: each flush played ' + keys(oFlush) + ' at the tap and a tick of ' + oTick[0][1] + ' Hz for each pipe; the two flushes that won a star ended with the star sound (' + keys(oStar) + ')');
      }
    }
  }
  if (JOBS.indexOf(6) >= 0 && (await toJob(S, 5))) {
    const L6 = 'sounds of the finish', tune = await own('fin');
    if (tune.length < 3 || tune.some(function (e) { return e[0] !== 'osc' || !(e[2] > 0); })) fails.push(L6 + ': the page\'s own sfx("fin") must be a tune of three notes or more, it started ' + keys(tune));
    else {
      const soft = Math.min.apply(null, tune.map(function (e) { return e[2]; }));
      /* what the finish played since h, for a child with n stars */
      const hear = async function (h, n, what) {
        const d = (await since(h)).seq, lit = d.slice(tune.length);
        if (keys(d.slice(0, tune.length)) !== keys(tune)) { fails.push(L6 + ': ' + what + ' must open with the tune (' + keys(tune) + '): it played ' + keys(d)); return; }
        if (lit.length !== n || lit.some(function (e) { return e[0] !== 'osc'; })) { fails.push(L6 + ': ' + what + ' must play one note for each of its ' + n + ' stars after the tune: it played ' + lit.length + ' sounds after it (' + keys(lit) + ')'); return; }
        if (lit.some(function (e) { return !(e[2] > 0 && e[2] < soft); })) fails.push(L6 + ': ' + what + ': the note of each star must be soft, softer than the notes of the tune (loudness ' + soft + '): the notes had loudness ' + lit.map(function (e) { return e[2]; }).join(', '));
        const gaps = lit.map(function (e, k) { return e[3] - (k ? lit[k - 1][3] : d[0][3]); });
        if (n && Math.min.apply(null, gaps) < 95) fails.push(L6 + ': ' + what + ': the notes must come one by one with the stars, about 120 ms apart: the gaps were ' + gaps.join(', ') + ' ms');
        out.push(what + ' played the tune and ' + n + ' soft notes (' + (n ? lit[0][1] + ' to ' + lit[n - 1][1] + ' Hz, loudness ' + lit[0][2] + ' against ' + soft + ' for the tune' : 'none') + ')');
      };
      const n1 = await tot(P.page);
      let h = await heard();
      if (await toJob(S, 6)) {
        await sleep(n1 * 120 + 900);
        await hear(h, n1, 'the finish of this child, with ' + n1 + ' stars,');
        /* and with every star, set through the page's own star list */
        h = await heard();
        await P.page.evaluate(function () { for (let k = 0; k < 15; k++) GOT[k] = 1; go(6); });
        await sleep(15 * 120 + 900);
        await hear(h, 15, 'the finish with 15 stars');
      }
    }
  }
  P.errs.forEach(function (e) { fails.push('stand-in run: ' + e.slice(0, 200)); });
  await P.ctx.close();
  /* 2 the real AudioContext: nothing throws */
  P = await openPage(browser, SIZES[1], {});
  S = { page: P.page, fail: collector(fails) };
  await tapEl(S, '#go', 'real audio: Make it rain');
  await sleep(700);
  await tapEl(S, '#mu', 'real audio: mute');
  await sleep(200);
  await tapEl(S, '#mu', 'real audio: unmute');
  await sleep(300);
  if (JOBS.indexOf(2) >= 0 && (await toJob(S, 2))) { await tapEl(S, '#br .tz[data-l="0"]', 'real audio: a lid'); await sleep(200); await tapEl(S, '#br .tz[data-l="1"]', 'real audio: a second lid'); await sleep(200); await tapEl(S, '#bc .tz[data-i="0"]', 'real audio: a dot'); await sleep(200); await tapEl(S, '#bc .tz[data-i="1"]', 'real audio: a second dot'); await sleep(300); }
  if (await toJob(S, 3)) { if (JOBS.indexOf(3) >= 0) { await tapEl(S, '#ntest', 'real audio: Test the storm'); await sleep(1500); } }
  /* stage 4: one flush and the finish with the real AudioContext. The finish has no Back button: its first line leads to job 1 */
  let left = false;
  if (JOBS.indexOf(5) >= 0 && (await toJob(S, 5))) {
    await tapEl(S, '#nw', 'real audio: a tap on the map');
    await W(S, '/ to the works\\.$|longest ride in town\\.$/.test(document.getElementById("nwe").textContent)', 'real audio: the flush did not arrive', 6000);
    await sleep(300);
    if (JOBS.indexOf(6) >= 0 && (await toJob(S, 6))) { await sleep(1200); left = (await tapEl(S, '#fl > :nth-child(1)', 'real audio: the first line of the finish')) && (await W(S, 'window.JOB===1', 'real audio: the first line of the finish did not open job 1', 3000)); }
  }
  if (!left) await toJob(S, 1);
  await sleep(500);
  P.errs.forEach(function (e) { fails.push('real AudioContext run: ' + e.slice(0, 200)); });
  out.push('real AudioContext run: ' + P.errs.length + ' errors');
  await P.ctx.close();
  return { ok: !fails.length, msg: out.join('; '), fails: fails };
}

/* =====================================================================
   G  idle: 3 s after load, with no touch, TaskDuration grows by less than 0.15 s in 3 s
   ===================================================================== */
/* runs in the page before the page's own scripts: counts the animation frames the page asks for and the timers it sets */
function RAF_COUNT() {
  window.__raf = 0; window.__tmo = 0;
  const o = window.requestAnimationFrame, st = window.setTimeout, si = window.setInterval;
  window.requestAnimationFrame = function (f) { window.__raf++; return o.call(window, f); };
  window.setTimeout = function () { window.__tmo++; return st.apply(window, arguments); };
  window.setInterval = function () { window.__tmo++; return si.apply(window, arguments); };
}
async function checkG(browser) {
  const fails = [], P = await openPage(browser, SIZES[1], { init: RAF_COUNT });
  const cdp = await P.ctx.newCDPSession(P.page);
  await cdp.send('Performance.enable');
  const get = async function () { const r = await cdp.send('Performance.getMetrics'); const m = r.metrics.filter(function (x) { return x.name === 'TaskDuration'; })[0]; return m ? m.value : NaN; };
  const count = function () { return P.page.evaluate(function () { return { raf: window.__raf, tmo: window.__tmo }; }); };
  const anims = function () { return P.page.evaluate(function () { if (!document.getAnimations) return null; return document.getAnimations().filter(function (x) { const t = x.effect && x.effect.target; return x.playState === 'running' && !!t && !!t.closest && !!t.closest('svg'); }).map(function (x) { const t = x.effect.target; return (x.animationName || 'animation') + ' on ' + t.tagName.toLowerCase() + (t.id ? '#' + t.id : ''); }); }); };
  const r3 = function (x) { return Math.round(x * 1000) / 1000; };
  /* three seconds of nothing (Rest rule): the main-thread task time used, the animation frames asked for, the timers set,
     and the animations still running inside the pictures. Nothing but the pulse of the next control may go on.
     The time limit alone is too coarse on this machine: a copy of the page whose picture animations never pause measured
     0.139 to 0.152 s and passed three runs of four. So the causes are also counted directly. */
  /* all: nothing may pulse in this state, so no animation may run anywhere on the page (added in stage 4) */
  const rest = async function (who, all) {
    const c0 = await count(), a = await get();
    await sleep(3000);
    const b = await get(), c1 = await count(), run = await anims(), d = b - a, frames = c1.raf - c0.raf, timers = c1.tmo - c0.tmo;
    if (all) { const any = await P.page.evaluate(function () { return document.getAnimations ? document.getAnimations().filter(function (x) { return x.playState === 'running'; }).map(function (x) { const t = x.effect && x.effect.target; return (x.animationName || x.transitionProperty || 'animation') + ' on ' + (t ? t.tagName.toLowerCase() + (t.id ? '#' + t.id : '') : '?'); }) : []; }); if (any.length) fails.push(who + ': nothing pulses here, so nothing at all may move, but ' + any.length + ' animations still run (' + any.slice(0, 4).join(', ') + ') (Rest rule)'); }
    if (!(d < 0.15)) fails.push(who + ' used ' + r3(d) + ' s of main-thread task time in 3 s with no touch (limit 0.15). Something draws or animates while nothing moves.');
    if (!(frames <= 5)) fails.push(who + ' asked for ' + frames + ' animation frames in 3 s with no touch: no loop may run while nothing moves (spec 2.15, Rest rule)');
    if (timers > 0) fails.push(who + ' set ' + timers + ' timers in 3 s with no touch: no timer loop may run while nothing moves (Rest rule)');
    if (run && run.length) fails.push(who + ': while nothing moves, ' + run.length + ' animations still run inside the pictures (' + run.slice(0, 4).join(', ') + '): no endless animation inside a picture (spec 2.15, Rest rule)');
    return r3(d) + ' s, ' + frames + ' frames, ' + timers + ' timers, ' + (run ? run.length : 'n/a') + ' animations';
  };
  await sleep(3000);
  const idle = await rest('the idle page');
  /* at rest again after play (Rest rule): a real storm at the default rain, then the same three seconds of nothing */
  let after = '';
  const S = { page: P.page, fail: function (m) { fails.push('at rest: ' + m); } };
  if (JOBS.indexOf(1) >= 0) {
    if (await tapEl(S, '#go', 'Make it rain')) {
      await W(S, '!document.getElementById("go").disabled&&/Make it rain/.test(document.getElementById("go").textContent)', 'the storm did not end', 30000);
      await sleep(600);
      after += '; after a storm: ' + await rest('after a storm the page');
    }
  }
  /* job 2 at rest (added in stage 3). As it opens, with its four shut lids. On a finished level: the dashes of running
     water must move in both pictures first, for a few seconds, and then stop by themselves; after that the page rests
     while the lesson is on show and the bar button pulses. And level 3 after a test, with its coloured dots */
  if (JOBS.indexOf(2) >= 0 && (await toJob(S, 2))) {
    await sleep(600);
    after += '; job 2 as it opens: ' + await rest('job 2 as it opens: the page');
    S.B = bFresh(0);
    const s0 = await tot(P.page);
    for (const i of [0, 1, 2, 3]) await bLid(S, i, 'job 2');
    let tw = 0;
    /* in the middle of a level: the last lid has slid aside, a pipe was just copied (its line has grown) and a dot is lit */
    for (const i of [0, 1]) await bDot(S, i, 'job 2');
    await sleep(700);
    after += '; job 2 with a pipe just copied and a dot lit: ' + await rest('job 2 with a pipe just copied and a dot lit: the page');
    for (const i of [2, 3, 4]) { tw = Date.now(); await bDot(S, i, 'job 2'); }
    await sleep(300);
    const fl = await P.page.evaluate(function () { return { bf: document.querySelectorAll('#br .bf,#bc .bf').length, run: document.getAnimations().filter(function (x) { const t = x.effect && x.effect.target; return x.playState === 'running' && !!t && !!t.closest && !!t.closest('#br,#bc'); }).length }; });
    if ((await tot(P.page)) !== s0 + 1) fails.push('at rest: job 2: four lids and the chain of dots did not win star 4 (#tot went from ' + s0 + ' stars to "' + (await txt(P.page, 'tot')) + '")');
    if (fl.bf !== 8 || fl.run < 8) fails.push('job 2 on a finished level: the water must run first: ' + fl.bf + ' dashed paths (class bf), ' + fl.run + ' animations running in the pictures, expected 8 and 8 (4 pipes in each picture)');
    const ran = await bFlowEnd(S, tw, 'job 2 on a finished level');
    await sleep(400);
    after += '; job 2 on a finished level, after its water ran ' + ran + ' ms: ' + await rest('job 2 on a finished level: the page');
    await P.page.evaluate(function () { GOT[4] = 1; go(2); });
    S.B = bFresh(2);
    if ((await bTest(S, 'job 2 level 3')) === false) { await sleep(700); after += '; job 2 level 3 after a test: ' + await rest('job 2 level 3 after a test: the page'); }
    /* and the end of the job: the two missing pipes, the test that is the same, the water of the full copy has run and stopped */
    for (const i of [1, 2, 9, 5]) await bDot(S, i, 'job 2 level 3');
    tw = Date.now();
    if ((await bTest(S, 'job 2 level 3, the full copy')) === true) {
      const ran3 = await bFlowEnd(S, tw, 'job 2 level 3 won');
      await sleep(400);
      after += '; job 2 with its last star won, after the water ran ' + ran3 + ' ms: ' + await rest('job 2 with its last star won: the page');
    } else fails.push('at rest: job 2: the gate expected the full copy of level 3 to pass its test');
  }
  /* jobs 3 and 4 at rest (added in stage 2). Job 3 after a real test: the test has played to its end, its result and the
     lesson are on show. Job 4 as it opens, with its flood on show, and after a level is won, while the bar button pulses. */
  if (JOBS.indexOf(3) >= 0 && (await toJob(S, 3))) {
    S.R = nFresh(0);
    if (await nTest(S, /^Manhole 3 floods! /, 'job 3: a real test')) { await sleep(600); after += '; job 3 after a test: ' + await rest('job 3 after a test: the page'); }
  }
  if (JOBS.indexOf(4) >= 0 && (await toJob(S, 4))) {
    await sleep(600);
    after += '; job 4 as it opens: ' + await rest('job 4 as it opens: the page');
    S.R = nFresh(1);
    await pipe(S, 1, 1, 'job 4');
    if (await nTest(S, /^No floods, and you spent 2 of 2 coins!$/, 'job 4: the plan of level 1')) { await sleep(600); after += '; job 4 after a level is won: ' + await rest('job 4 after a level is won: the page'); }
  }
  /* job 5 and the finish at rest (added in stage 4). Job 5 as it opens: the water of the map must stand still, and
     nothing pulses, because the map is the thing to tap and it cannot hold the pulse. While a flush rides, the water of
     the map must run (that is seen first). After the ride the page rests with the line of the flush and the lesson on
     show. It rests with the box open and a part picked. It rests with its last star won, while the bar button pulses.
     And the finish rests when its stars have lit: nothing pulses there, so nothing at all may move */
  if (JOBS.indexOf(5) >= 0 && (await toJob(S, 5))) {
    const M = await j5Map(S, 'job 5'), s0 = await tot(P.page);
    if (M) {
      await sleep(600);
      after += '; job 5 as it opens: ' + await rest('job 5 as it opens: the page', true);
      let ran = null;
      const a = await j5Ride(S, M, M.by(8), 'job 5: a flush of 8 pipes', { during: async function () { ran = await P.page.evaluate(J5LOOK); } });
      if (a && !a.bad) {
        if (!ran || !ran.on || !ran.run.length) fails.push('job 5 while a flush rides: the water of the map must run first: the map ' + (ran && ran.on ? 'has' : 'has not') + ' the class on, ' + (ran ? ran.run.length : 0) + ' animations run on it');
        if ((await tot(P.page)) !== s0 + 1) fails.push('at rest: job 5: the first flush did not win star 14 (#tot went from ' + s0 + ' stars to "' + (await txt(P.page, 'tot')) + '")');
        await sleep(600);
        after += '; job 5 after a flush, with its line and the lesson on show: ' + await rest('job 5 after a flush: the page', true);
        if ((await tapEl(S, '#nwq summary', 'job 5: "' + J5.box + '"')) && (await tapEl(S, '#nwl [data-k=sp]', 'job 5: the button "Spill doors"'))) {
          await sleep(600);
          const pk = await P.page.evaluate(J5LOOK);
          if (!pk.hl || pk.sel.length !== 4) fails.push('at rest: job 5: the gate expected "Spill doors" to be picked (' + pk.sel.length + ' parts marked)');
          after += '; job 5 with a part picked: ' + await rest('job 5 with a part picked: the page', true);
        }
        const b = await j5Ride(S, M, M.by(15), 'job 5: a flush of 15 pipes');
        if (b && !b.bad) {
          await sleep(600);
          const won = await P.page.evaluate(function () { const n = document.getElementById('nxb'); return { tot: document.getElementById('tot').textContent, pu: !n.hidden && n.classList.contains('pu') }; });
          if ((await tot(P.page)) !== s0 + 2 || !won.pu) fails.push('at rest: job 5: the gate expected the flush of 15 pipes to win the last star and the bar button to pulse (#tot reads "' + won.tot + '", the bar button ' + (won.pu ? 'pulses' : 'does not pulse') + ')');
          after += '; job 5 with its last star won: ' + await rest('job 5 with its last star won: the page');
          if (JOBS.indexOf(6) >= 0 && (await tapEl(S, '#nxb', 'job 5: the bar button "' + J5.fin + '"')) && (await W(S, 'window.JOB===6', 'at rest: the bar button did not open the finish', 3000))) {
            const n = await tot(P.page);
            await sleep(n * 120 + 1000);
            const lit = await P.page.evaluate(function () { return Array.prototype.filter.call(document.getElementById('fs').children, function (i) { return i.textContent === '★'; }).length; });
            if (lit !== n) fails.push('at rest: the finish: ' + lit + ' stars of the row are lit after ' + (n * 120 + 1000) + ' ms, the child has ' + n);
            after += '; the finish with its ' + n + ' stars lit: ' + await rest('the finish with its stars lit: the page', true);
          }
        }
      }
    }
  }
  P.errs.forEach(function (e) { fails.push(e.slice(0, 200)); });
  await P.ctx.close();
  return { ok: !fails.length, msg: '3 s with no touch, limits 0.15 s of task time, 5 frames, 0 timers, 0 animations in the pictures. The idle page: ' + idle + after, fails: fails };
}


/* =====================================================================
   H  job 1 follow-ups (spec 2b): a first-storm spill, the dig button on the first screen, no jump under the picture,
   the time to read a tapped part, a clean river before the next storm, the room round the bar button, the arrows.
   Real taps and real time; a page of its own at each of the three sizes.
   ===================================================================== */
async function checkH(browser) {
  const fails = [], notes = [];
  for (const sz of SIZES) {
    const w = sz.w, P = await openPage(browser, sz, {}), page = P.page;
    const S = { page: page, fail: function (m) { fails.push('@' + w + ': ' + m); } };
    try {
      await page.waitForFunction('typeof JOB!=="undefined"&&typeof GO!=="undefined"&&typeof star==="function"', null, { timeout: 5000 });
      const GOT_ = await page.evaluate(function () { return { l: GO.map(function (g) { return g[2]; }), s: [GO[0][1], GO[1][1], GO[2][1]] }; });
      const lessons = GOT_.l.slice(0, 3);
      if (lessons[2] !== J1_L3) S.fail('item 3: GO[2][2] reads "' + lessons[2] + '"');
      /* item 7: no ▶ or ◀ anywhere a child can read, in the page text or in the scripts' strings */
      const arrows = await page.evaluate(function () { return /[▶◀]/.test(document.documentElement.outerHTML); });
      if (arrows) S.fail('item 7: the page still holds a ▶ or ◀');
      /* the scripts live in files beside the page since the split, so outerHTML no longer holds their strings: read each file too */
      (await page.evaluate(function () { return Array.prototype.map.call(document.querySelectorAll('script[src]'), function (e) { return e.getAttribute('src'); }); })).forEach(function (src) {
        let code = ''; try { code = fs.readFileSync(path.join(path.dirname(FILE), src), 'utf8'); } catch (e) { S.fail('item 7: cannot read the script ' + src); }
        if (/[▶◀]/.test(code)) S.fail('item 7: the script ' + src + ' still holds a ▶ or ◀');
      });
      /* item 2, before star 2: the row takes no room */
      const pre = await page.evaluate(function () { const r = document.getElementById('xr'); if (!r) return null; const b = r.getBoundingClientRect(), g = document.getElementById('go'), c = document.getElementById('sc2'); return { hidden: r.hidden, h: b.height, afterGo: !!(g.compareDocumentPosition(r) & 4), beforeCount: !!(r.compareDocumentPosition(c) & 4), goBottom: g.getBoundingClientRect().bottom, cTop: c.getBoundingClientRect().top }; });
      if (!pre) S.fail('item 2: the row #xr is missing');
      else {
        if (!pre.hidden || pre.h !== 0) S.fail('item 2: before star 2 the row #xr must be hidden and take no room (hidden ' + pre.hidden + ', ' + pre.h + ' px high)');
        if (!pre.afterGo || !pre.beforeCount) S.fail('item 2: the row #xr must sit under #go and above the row with the spill count');
      }
      /* item 3 baseline: where #go and #pin sit with the live sentence */
      const probe = function () { return page.evaluate(function () { window.scrollTo(0, 0); const g = document.getElementById('go').getBoundingClientRect(), p = document.getElementById('pin').getBoundingClientRect(), m = document.getElementById('ms'), f = document.getElementById('fo1'), e = (f.hidden || getComputedStyle(f).display === 'none') ? m : f; return { go: g.top, pin: p.height, over: e.scrollHeight - e.clientHeight, on: e.id, ex: document.getElementById('pin').classList.contains('ex') }; }); };
      const base = await probe();
      /* item 1 and 5 by real play: a fresh page, slider to 10 with a finger, Make it rain */
      await setRain(S, 10);
      if (!(await tapEl(S, '#go', 'item 1: Make it rain at rain 10'))) continue;
      await page.waitForFunction('document.getElementById("tot").textContent.replace(/\\s+/g,"")!=="★0/15"', null, { timeout: 15000, polling: 20 }).catch(function () { S.fail('item 1: no star in the first storm at rain 10 ' ); });
      const t1 = await tot(page);
      if (t1 !== 2) S.fail('item 1: at the first spill the star count goes from 0 to ' + t1 + ' (must be 2, star 1 and star 2 together)');
      const sp = await page.evaluate(function () { return { fo: document.getElementById('fo1').textContent, hid: document.getElementById('fo1').hidden, g: GOT.slice(0, 3).join(), spills: S.spills }; });
      if (sp.fo !== '★ ' + lessons[1]) S.fail('item 1: at the first spill the lesson on show is "' + sp.fo.slice(0, 60) + '", it must be the spill lesson');
      if (sp.g !== '1,1' && sp.g !== '1,1,') S.fail('item 1: stars 1 and 2 must both be won at the spill, and star 3 not (GOT ' + sp.g + ')');
      /* item 2 with the star 2 lesson on show, page at the top: all of #xt on the screen and tappable */
      const xt = await page.evaluate(function () { window.scrollTo(0, 0); const b = document.getElementById('xt'), r = b.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2), bar = document.getElementById('bar').getBoundingClientRect(); return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, ih: innerHeight, iw: innerWidth, hit: t === b, barB: bar.bottom, shown: !b.hidden && r.height > 0, lesson: getComputedStyle(document.getElementById('fo1')).display !== 'none' }; });
      if (!xt.shown) S.fail('item 2: "Dig an extra tank" is not shown after star 2');
      else {
        if (!xt.lesson) S.fail('item 2: the star 2 lesson is not on show when #xt is measured');
        if (xt.top < xt.barB - 0.5 || xt.bottom > xt.ih + 0.5 || xt.left < -0.5 || xt.right > xt.iw + 0.5) S.fail('item 2: with the star 2 lesson on show and the page at the top, #xt is at ' + Math.round(xt.top) + '..' + Math.round(xt.bottom) + ' px (screen 0..' + xt.ih + ', bar ends at ' + Math.round(xt.barB) + ')');
        if (!xt.hit) S.fail('item 2: the middle of #xt is covered by something else');
      }
      /* the storm ends: the spill lesson stays, no miss, the bar shows goal 3 */
      await W(S, 'S.st===0', 'item 1: the storm did not end', 20000);
      const en = await page.evaluate(function () { return { fo: document.getElementById('fo1').textContent, hid: document.getElementById('fo1').hidden, try0: TRY[0] || 0, try1: TRY[1] || 0, say: document.getElementById('say').textContent, tot: document.getElementById('tot').textContent }; });
      if (en.hid || en.fo !== '★ ' + lessons[1]) S.fail('item 1: when the storm has ended the spill lesson must still be on show, it shows "' + en.fo.slice(0, 60) + '"' + (en.hid ? ' (hidden)' : ''));
      if (en.try0 || en.try1) S.fail('item 1: the end of the storm counted a miss (' + en.try0 + ', ' + en.try1 + ')');
      if (en.say.trim() !== GOT_.s[2]) S.fail('item 1: the bar must show goal 3 "' + GOT_.s[2] + '", it shows "' + en.say.trim() + '"');
      if (!/2\s*\/\s*15/.test(en.tot)) S.fail('item 1: the total reads "' + en.tot + '" after the storm');
      /* item 5: the button waits for the river, taps on it do nothing, then it is back */
      const seen = await page.waitForFunction('var g=document.getElementById("go");g.disabled&&/River clearing\\.\\.\\./.test(g.textContent)', null, { timeout: 30000, polling: 50 }).then(function () { return true; }, function () { return false; });
      if (!seen) S.fail('item 5: after a spill the button never read "River clearing..." ' + await snap(page));
      else {
        const dirt = await page.evaluate(function () { return S.dirt; });
        if (!(dirt > 0)) S.fail('item 5: the button reads "River clearing..." but the river is clear (dirt ' + dirt + ')');
        await tapEl(S, '#go', 'item 5: a tap on the waiting button');
        await sleep(300);
        const aft = await page.evaluate(function () { return { st: S.st, dis: document.getElementById('go').disabled, t: document.getElementById('go').textContent }; });
        if (aft.st > 0 || (!aft.dis && aft.t === 'It is raining...')) S.fail('item 5: a tap on "River clearing..." started a storm');
        const t0 = Date.now();
        const back = await page.waitForFunction('var g=document.getElementById("go");!g.disabled&&g.textContent==="Make it rain"', null, { timeout: 12000, polling: 50 }).then(function () { return true; }, function () { return false; });
        const clear = await page.evaluate(function () { return { dirt: S.dirt, L: S.L }; });
        if (!back) S.fail('item 5: the button did not come back within 12 s of waiting (the river clears in about 5 s) ' + await snap(page));
        else if (clear.dirt !== 0 || clear.L !== 0) S.fail('item 5: the button is enabled while the river or the tank is not clear (dirt ' + clear.dirt + ', tank ' + clear.L + ')');
        if (back && w === 360) notes.push('river clearing lasted about ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s more after the tap');
      }
      /* the spill lesson is still on show after the wait: it goes only when a new storm starts */
      /* item 3: the same place for #go with every talk text */
      const same = function (a, what) { if (Math.abs(a.go - base.go) > 0.5 || Math.abs(a.pin - base.pin) > 0.5) S.fail('item 3: ' + what + ': #go is at ' + Math.round(a.go * 10) / 10 + ' and the pinned unit is ' + Math.round(a.pin * 10) / 10 + ' high, with the live sentence they are ' + Math.round(base.go * 10) / 10 + ' and ' + Math.round(base.pin * 10) / 10); if (a.over > 1) S.fail('item 3: ' + what + ': the text is ' + a.over + ' px taller than its box (more than three lines)'); };
      await page.evaluate(function () { GOT = []; TRY = []; XE = ''; reset(); go(1); });
      for (let k = 0; k < 3; k++) {
        await page.evaluate(function (k) { GOT = []; XE = ''; document.getElementById('pin').classList.remove('ex'); star(k); draw(); }, k);
        const a = await probe();
        if (a.on !== 'fo1') S.fail('item 3: lesson ' + (k + 1) + ' is not on show');
        same(a, 'lesson ' + (k + 1));
      }
      await page.evaluate(function () { GOT = []; TRY = []; XE = ''; reset(); go(1); });
      const same0 = await probe(); same(same0, 'live sentence again');
      const worst = await page.evaluate(function () {
        const ns = document.querySelectorAll('#sc [data-e]'); let out = [];
        Array.prototype.forEach.call(ns, function (n) { out.push({ n: n.getAttribute('data-n') || n.getAttribute('data-e').slice(0, 14), len: n.getAttribute('data-e').length + (n.id === 'fish' ? 6 : 0) }); });
        return out;
      });
      for (let q = 0; q < worst.length; q++) {
        await page.evaluate(function (q) { const n = document.querySelectorAll('#sc [data-e]')[q]; star(2); tell(n); }, q);
        const a = await probe();
        if (!a.ex || a.on !== 'ms') S.fail('item 3: the words of "' + worst[q].n + '" are not on show in the talk line');
        same(a, 'the words of "' + worst[q].n + '" (' + worst[q].len + ' letters) over a lesson');
      }
      notes.push(w + ': ' + worst.length + ' part texts, longest ' + Math.max.apply(null, worst.map(function (x) { return x.len; })) + ' letters');
      await page.evaluate(function () { XU = 0; GOT = []; TRY = []; XE = ''; reset(); go(1); });
      /* item 4, by a real tap on the fish, at the middle size: the words stay for 2 s plus 1 s for each 10 letters */
      if (w === 375) {
        await page.evaluate(function () { XE = ''; XU = 0; draw(); });
        if (await tapEl(S, '#sc [data-n="Houses"] use', 'item 4: a tap on the houses')) {
          const t0 = Date.now();
          const info = await page.evaluate(function () { return { len: XE.length, ex: document.getElementById('pin').classList.contains('ex') }; });
          const want = 2000 + 100 * info.len;
          if (!info.ex) S.fail('item 4: a tap on the houses shows no words');
          const gone = await page.waitForFunction('!document.getElementById("pin").classList.contains("ex")', null, { timeout: 30000, polling: 25 }).then(function () { return Date.now() - t0; }, function () { return -1; });
          if (gone < 0) S.fail('item 4: the words never went away');
          else if (gone < want - 150 || gone > want + 700) S.fail('item 4: the words (' + info.len + ' letters) stayed ' + gone + ' ms, they must stay about ' + want + ' ms (2 s plus 1 s for each 10 letters)');
          notes.push('item 4: ' + info.len + ' letters stayed ' + gone + ' ms (want ' + want + ')');
        }
      }
      /* item 6: room round the wide bar button, its three texts fit two lines, the bar is 64 high */
      const texts = [['all stars here', 'GOT=[1,1,1];WAIT=0;'], ['you won a star', 'GOT=[1];WAIT=1;'], ['finish', 'GOT=[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1];WAIT=0;JOB=5;']];
      for (const t of texts) {
        const m = await page.evaluate(function (code) {
          eval(code); bar();
          const nb = document.getElementById('nxb'), r = nb.getBoundingClientRect(), tt = document.getElementById('tot').getBoundingClientRect(), mu = document.getElementById('mu').getBoundingClientRect(), bar_ = document.getElementById('bar').getBoundingClientRect();
          const o = { txt: nb.textContent, left: r.left - tt.right, right: mu.left - r.right, h: bar_.height, over: 0, overw: 0, shown: !nb.hidden };
          /* the text itself, measured with a range (the glow ring of a pulsing button adds to scrollHeight): inside the button, at most two lines */
          if (o.shown) { const rg = document.createRange(); rg.selectNodeContents(nb); const q = rg.getBoundingClientRect(); o.over = Math.max(0, r.top - q.top, q.bottom - r.bottom, q.height - 2 * parseFloat(getComputedStyle(nb).lineHeight) - 1); o.overw = Math.max(0, r.left - q.left, q.right - r.right); }
          JOB = 1; WAIT = 0; GOT = []; bar(); return o;
        }, t[1]);
        if (!m.shown) { S.fail('item 6: the bar button is not shown for "' + t[0] + '"'); continue; }
        if (m.left < 14.5 || m.right < 14.5) S.fail('item 6: "' + m.txt + '": room between the star count and the button is ' + Math.round(m.left * 10) / 10 + ' px, between the button and the sound button ' + Math.round(m.right * 10) / 10 + ' px (the bar gap of 8 px plus the 7 px margin of #nxb: at least 15)');
        if (Math.abs(m.h - 64) > 0.5) S.fail('item 6: "' + m.txt + '": the bar is ' + m.h + ' px high');
        if (m.over > 1 || m.overw > 1) S.fail('item 6: "' + m.txt + '" does not fit its button (over by ' + m.over + ' px high, ' + m.overw + ' px wide)');
      }
      await page.evaluate(function () { JOB = 1; WAIT = 0; GOT = []; TRY = []; XE = ''; reset(); go(1); });
      P.errs.forEach(function (e) { fails.push('@' + w + ': ' + e.slice(0, 200)); });
    } catch (e) { fails.push('@' + w + ': check H stopped: ' + String(e && e.message || e).split('\n')[0].slice(0, 200)); }
    finally { await P.ctx.close(); }
  }
  return { ok: !fails.length, msg: 'job 1 follow-ups at 360, 375, 430' + (notes.length ? '; ' + notes.join('; ') : ''), fails: fails };
}

/* ---------- run ---------- */
const CHECKS = { A: ['self-test', checkA], B: ['scripts off', checkB], C: ['phone walk', checkC], D: ['robot child', checkD], E: ['lazy child', checkE], F: ['sound', checkF], G: ['idle', checkG], H: ['job 1 follow-ups', checkH] };
module.exports = { MEASURE: MEASURE, judge: judge, AUDIO_STUB: AUDIO_STUB };
if (require.main === module) (async function () {
  const browser = await chromium.launch();
  let bad = 0;
  console.log('gate: ' + FILE + '  jobs ' + JOBS.join(',') + '  only ' + ONLY.join(','));
  for (const L of Object.keys(CHECKS)) {
    if (ONLY.indexOf(L) < 0) continue;
    const t0 = Date.now();
    let r;
    try { r = await CHECKS[L][1](browser); } catch (e) { r = { ok: false, msg: 'the check crashed: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | '), fails: [] }; }
    const secs = ((Date.now() - t0) / 1000).toFixed(1) + 's';
    console.log(L + ' ' + (r.ok ? 'OK  ' : 'FAIL') + ' ' + CHECKS[L][0] + ' (' + secs + '): ' + r.msg + (r.extra ? '; ' + r.extra : ''));
    if (!r.ok) {
      bad++;
      const seen = {};
      r.fails.slice(0, 60).forEach(function (f) { if (!seen[f]) { seen[f] = 1; console.log('     - ' + f); } });
      if (r.fails.length > 60) console.log('     - ... and ' + (r.fails.length - 60) + ' more');
    }
  }
  await browser.close();
  console.log(bad ? 'GATE FAILED: ' + bad + ' check(s) failed' : 'GATE PASSED');
  process.exit(bad ? 1 : 0);
})();
