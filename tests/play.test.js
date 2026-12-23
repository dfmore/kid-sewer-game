#!/usr/bin/env node
/* A robot plays dads-job.html with real touches, from the title to the finish, and wins all 15 stars. On the way it checks the phone rules.
   node tests/play.test.js [--shots DIR] [--size 375x667]   Needs the playwright package with Chromium. About 30 seconds. */
const { chromium } = require('playwright'),
  path = require('path'),
  fs = require('fs'),
  arg = n => {
    const i = process.argv.indexOf(n);
    return i > 0 ? process.argv[i + 1] : '';
  };
const SIZES = arg('--size')
    ? [arg('--size').split('x').map(Number)]
    : [
        [360, 640],
        [375, 667],
        [430, 932]
      ],
  SHOTS = arg('--shots'),
  FILE = 'file://' + path.join(__dirname, '..', 'dads-job.html');

async function play(browser, w, h, still, bad) {
  const ctx = await browser.newContext({
      viewport: { width: w, height: h },
      hasTouch: true,
      isMobile: true,
      deviceScaleFactor: SHOTS ? 2 : 1,
      reducedMotion: still ? 'reduce' : 'no-preference'
    }),
    p = await ctx.newPage(),
    touch = await ctx.newCDPSession(p);
  p.on('pageerror', e => bad.push('error: ' + e.message));
  p.on('request', r => {
    if (!/^(file|data|blob):/.test(r.url())) bad.push('loads from outside: ' + r.url());
  });
  /* the robot turns the clock by hand, so that no test waits, and notes the smallest text drawn on the canvas */
  await p.addInitScript(() => {
    window.requestAnimationFrame = () => 0;
    window.small = 99;
    const f = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (s) {
      const z = (parseFloat(/([\d.]+)px/.exec(this.font)[1]) * Math.abs(this.getTransform().a)) / App.D;
      if (z < window.small && z > 4) {
        window.small = z;
        window.smallText = s;
      }
      return f.apply(this, arguments);
    };
  });
  await p.goto(FILE);
  let n = 0;
  const time = s =>
      p.evaluate(s => {
        for (let i = 0; i < s * 60; i++) App.tick(1 / 60, true);
      }, s),
    ev = (t, x, y) => touch.send('Input.dispatchTouchEvent', { type: t, touchPoints: x == null ? [] : [{ x, y }] });
  const tap = async (x, y, hold = 0) => {
    await ev('touchStart', x, y);
    if (hold) await time(hold);
    await ev('touchEnd');
    await time(0.1);
  };
  const slide = async pts => {
    await ev('touchStart', ...pts[0]);
    for (let i = 1; i < pts.length; i++)
      for (let k = 1; k <= 8; k++)
        await ev(
          'touchMove',
          pts[i - 1][0] + ((pts[i][0] - pts[i - 1][0]) * k) / 8,
          pts[i - 1][1] + ((pts[i][1] - pts[i - 1][1]) * k) / 8
        );
    await ev('touchEnd');
    await time(0.1);
  };
  const hand = () => p.evaluate(() => App.scene.demo()),
    part = id => p.evaluate(id => App.scene.parts().find(q => q.id == id), id);
  /* what the ghost hand shows is what the robot does: the hand alone must be enough where it shows up */
  const follow = async (what, hold) => {
    const d = await hand();
    if (!d) return bad.push('no hand to follow: ' + what);
    if (d.k == 'drag') await slide(d.pts);
    else if (d.k == 'hold') await tap(...d.pts[0], hold);
    else await tap(...d.pts[0]);
  };
  const check = async label => {
    await p.evaluate(() => {
      App.tick(1 / 60);
      App.tick(1 / 60);
    });
    await p.waitForTimeout(40);
    if (SHOTS) {
      await p.waitForTimeout(500);
      await p.screenshot({
        path: path.join(SHOTS, w + '-' + String(++n).padStart(2, '0') + '-' + label.replace(/\W+/g, '-') + '.png')
      });
    }
    for (const m of await p.evaluate(() => {
      const o = [],
        W = innerWidth,
        H = innerHeight;
      if (document.documentElement.scrollWidth > W || document.body.scrollWidth > W || $('map').scrollWidth > W)
        o.push('scrolls sideways');
      const an = document.getAnimations();
      an.forEach(a => a.finish && a.effect.getComputedTiming().iterations < 9 && a.finish());
      for (const b of document.querySelectorAll('button')) {
        const r = b.getBoundingClientRect();
        if (!r.width) continue;
        if (r.width < 44 || r.height < 44) o.push('small button ' + (b.id || b.textContent));
        if (r.left < 0 || r.right > W + 0.5 || (!b.closest('#map') && (r.top < 0 || r.bottom > H + 0.5)))
          o.push('button off the screen: ' + (b.id || b.textContent));
      }
      for (const e of document.querySelectorAll('p,b,small,button,h1,#say'))
        if (e.offsetParent && e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 11)
          o.push('small text ' + e.textContent);
      const s = $('say');
      if (!$('hud').hidden && s.offsetHeight > (s.className.includes('got') ? 118 : 74))
        o.push('the bubble is too long: ' + s.textContent);
      if (window.small < 11) o.push('drawn text of ' + window.small.toFixed(1) + ' px: ' + window.smallText);
      return o;
    }))
      bad.push(label + ': ' + m);
  };
  const stars = async (want, label) => {
    const g = await p.evaluate(() => App.count());
    if (g != want) bad.push(label + ': ' + g + ' stars, expected ' + want);
  };
  /* what the child found out is in the bubble. At the end of a level a button leads on; else the next goal follows by itself */
  const next = async end => {
    await time(4);
    const t = await p.locator('#say').textContent();
    if (
      !(await p.evaluate(
        t =>
          GOALS.some(g => t.includes(g.got)) || /^You stopped the Heavy storm! A Monster would still spill \d+ buckets/.test(t),
        t
      ))
    )
      bad.push('no lesson after a star, but: ' + t);
    await check('lesson');
    if (!end) return time(8);
    if (!(await p.locator('#card').isVisible())) return bad.push('no button to go on after: ' + t);
    await p.locator('#card .go').tap();
    await time(3.6);
  };

  /* title, job 1 */
  await time(3);
  await check('title');
  await p.locator('#play button').tap();
  await time(3.6);
  await check('job 1');
  await stars(0, 'start');
  await follow('first storm', 0.4);
  await time(9);
  await stars(1, 'a small storm');
  await next();
  await follow('huge storm', 2.2);
  await time(8);
  await stars(2, 'a huge storm');
  await check('spill');
  await next();
  await time(6);
  for (let i = 0; i < 4; i++) await follow('dig');
  await time(1);
  await check('dug');
  await follow('storm on two tanks', 2.2);
  await time(9);
  await stars(3, 'Queenie is safe');
  await next(1);
  /* job 2 */
  await check('job 2');
  for (let i = 0; i < 4; i++) await follow('lid');
  await time(1);
  await follow('pipes');
  await time(0.3);
  await check('street copied');
  await stars(4, 'Drip Road');
  await next(1);
  await check('town');
  const M = await p.evaluate(() => {
    const q = App.scene,
      a = [];
    for (let i = 0; i < 6; i++) {
      const d = q.demo();
      a.push(d && d.pts);
    }
    return a;
  });
  void M;
  for (let i = 0; i < 6; i++) if ((await p.evaluate(() => App.goal())) == 4) await follow('pipe ' + i);
  await stars(5, 'Puddlewick');
  await next(1);
  await follow('rain on both');
  await time(3.2);
  await check('two pipes missing');
  await stars(5, 'the rushed copy');
  await p.evaluate(() => {
    App.tries[5] = 2;
  });
  await follow('missing pipe');
  await follow('missing pipe');
  await time(0.2);
  await follow('rain again');
  await time(3.2);
  await stars(6, 'the copy is right');
  await next(1);
  /* job 3: the flood moves from manhole 3 to 4 */
  await check('job 3');
  await follow('heavy storm', 1);
  await time(5);
  await stars(7, 'a flood');
  await check('flood');
  await next();
  await follow('red pipe');
  await follow('heavy again', 1);
  await time(5);
  await stars(7, 'it moved');
  await check('moved');
  await follow('next red pipe');
  await follow('heavy again', 1);
  await time(5);
  await stars(8, 'dry');
  await next();
  for (let i = 0; i < 6 && (await p.evaluate(() => App.scene.state().ps.join('') != '2222')); i++) await follow('all big');
  await follow('monster', 2);
  await time(5);
  await stars(9, 'monster');
  await check('monster');
  await next(1);
  /* job 4: the cheapest plan of each street. Taps in the order pipe, tank */
  const spot = (i, tank) =>
      p.evaluate(
        ([i, tank]) => {
          const L = App.scene.L;
          return tank ? [L.mx[i] + 18 + L.tw / 2, L.t0 + L.th / 2] : [(L.mx[i] + (L.mx[i + 1] || L.W)) / 2, L.py];
        },
        [i, tank]
      ),
    sky = async h => {
      const c = await part('cloud');
      await tap(c.x, c.y, h);
    };
  let got = 9;
  for (const plan of [[[1]], [[2, 1]], [[3], [1, 1]], [[1], [2], [3]]]) {
    await check('street ' + (got - 8));
    if (got == 10) {
      /* a wrong tank takes all the coins: the hand must lead to undo, and undo must give them back */
      await tap(...(await spot(0, 1)));
      await sky(0.1);
      await time(5.2);
      await follow('undo');
      if (await p.evaluate(() => R.cost(2, App.scene.state().ps, App.scene.state().tk)))
        bad.push('undo does not give the coins back');
    }
    for (const q of plan) await tap(...(await spot(...q)));
    await check('plan ' + (got - 8));
    if (got == 12) await tap(32, (await p.evaluate(() => App.scene.L.top)) + 72);
    /* Splash Street opens on the Monster: pick the Heavy storm by name */ else await sky(0.1);
    await time(5.2);
    await stars(++got, 'street ' + (got - 9));
    await time(1.5);
    await check('real ' + (got - 9));
    await next(1);
  }
  /* job 5 */
  await check('job 5');
  await follow('flush');
  await time(5);
  await stars(14, 'a flush');
  await next();
  const far = await p.evaluate(() => {
    const L = App.scene.L,
      i = R.town.nodes.findIndex((n, i) => R.town.ride(i) == 20);
    return [L.ox + R.town.nodes[i].y * L.k, L.oy + R.town.nodes[i].x * L.k];
  });
  await tap(...far);
  await time(2.2);
  await check('ride');
  await time(3);
  await stars(15, 'the longest ride');
  await next(1);
  /* finish */
  await check('the storm crosses the streets');
  await time(10);
  await check('the storm at the river');
  await time(12);
  await check('finish');
  await p.locator('#end .go').tap();
  await p.waitForTimeout(300);
  await check('finish list');
  const t = await p.locator('#map').innerText();
  for (const s of ["You did my dad's job!", 'Chief Modeller', '15 of 15', 'has your copy ever been wrong', 'Extra hard'])
    if (!t.includes(s)) bad.push('the finish does not say: ' + s);
  await p.waitForTimeout(600); /* the page ignores the second half of a double tap */
  await p.locator('#jobs button').nth(2).tap();
  await time(2);
  if ((await p.evaluate(() => App.job)) != 3) bad.push('a line of the finish does not open its job');
  await p.locator('#ask').tap();
  await check('what is everything');
  await p.locator('#stars').tap();
  await check('star map');
  await p.locator('#again').tap();
  await p.locator('#again').tap();
  await time(2);
  await stars(0, 'play again');
  await ctx.close();
}
(async () => {
  const t0 = Date.now(),
    b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  const runs = SIZES.map(([w, h]) => [w, h, 0]);
  if (!arg('--size')) runs.push([375, 553, 1]);
  const all = runs.map(() => []);
  await Promise.all(
    runs.map(([w, h, s], i) => play(b, w, h, s, all[i]).catch(e => all[i].push('stopped: ' + e.message.split('\n')[0])))
  );
  await b.close();
  let no = 0;
  runs.forEach(([w, h, s], i) => {
    no += all[i].length;
    console.log(
      (all[i].length ? 'FAIL ' : 'PASS ') +
        w +
        'x' +
        h +
        (s ? ', reduced motion' : '') +
        (all[i].length ? '\n  ' + all[i].join('\n  ') : ': 15 stars, title to finish')
    );
  });
  console.log(Math.round((Date.now() - t0) / 1000) + ' s');
  process.exit(no ? 1 : 0);
})();
