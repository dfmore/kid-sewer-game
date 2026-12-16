/* The page's own self-test (#test) at 8 screen sizes. node tests/sizes.js [URL]. Exit code 1 when any size fails. */
const { chromium } = require('playwright');
const file = process.argv[2] || require('url').pathToFileURL(require('path').join(__dirname, '..', 'dads-job.html')).href + '#test';
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const [w, h] of [[360,640],[375,740],[430,932],[540,720],[600,900],[768,1024],[844,390],[1280,800]]) {
    const c = await b.newContext({ viewport: { width: w, height: h } });
    const p = await c.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(file);
    let t;
    try { await p.waitForFunction(() => document.getElementById('t').textContent.length > 0, null, { timeout: 60000 }); t = (await p.textContent('#t')).slice(0, 200); } catch (e) { t = 'FAIL: no result (' + e.message.slice(0, 60) + ')'; }
    const ok = /^PASS/.test(t) && !errs.length; if (!ok) bad = 1;
    console.log(w + 'x' + h, t, '| page errors:', errs.length, errs.slice(0, 2).join(' / '));
    await c.close();
  }
  await b.close(); process.exit(bad);
})();
