/* node tests/rules.test.js : plays the old game files (tests/old/) against src/rules.js */
const fs = require('fs'),
  path = require('path'),
  vm = require('vm');
const R = require('../src/rules.js');

/* a page that accepts everything and draws nothing */
function el(attr = {}) {
  return {
    style: { setProperty() {} },
    children: [],
    value: '5',
    innerHTML: '',
    textContent: '',
    classList: { add() {}, remove() {}, toggle() {} },
    setAttribute(k, v) {
      attr[k] = String(v);
    },
    getAttribute(k) {
      return k in attr ? attr[k] : null;
    },
    appendChild(c) {
      this.children.push(c);
    },
    addEventListener() {}
  };
}
const els = {};
const $ = id => els[id] || (els[id] = el());
const O = vm.createContext({
  $,
  location: { hash: '#test' },
  scrollTo() {},
  requestAnimationFrame() {},
  setTimeout() {},
  document: { getElementById: $, createElement: el, addEventListener() {}, querySelector: () => null, querySelectorAll: () => [] }
});
for (const f of ['core', 'frame', 'job1-storm', 'job2-build', 'job34-street', 'job5-town', 'finish'])
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'old', f + '.js'), 'utf8'), O, { filename: f + '.js' });

/* every star() call of the old code is logged */
let log = [];
const oldStar = O.star;
O.star = k => {
  log.push(k);
  oldStar(k);
};
function same(a, b, what) {
  if (typeof a === 'number' && typeof b === 'number') {
    if (a === b || Math.abs(a - b) <= 1e-9) return;
  } else if (a && b && typeof a === 'object' && typeof b === 'object') {
    const ka = Object.keys(a),
      kb = Object.keys(b);
    if (ka.length === kb.length) return ka.forEach(k => same(a[k], b[k], what + '.' + k));
  } else if (a === b) return;
  throw new Error(what + ': old ' + JSON.stringify(a) + ' new ' + JSON.stringify(b));
}
let seed = 1,
  failed = 0;
const rnd = n => (seed = (seed * 48271) % 2147483647) % n;
const SUB = (n, base) => [...Array(base ** n)].map((_, v) => [...Array(n)].map((_, i) => Math.floor(v / base ** i) % base));
function check(name, fn) {
  try {
    console.log('PASS ' + name + ': ' + fn() + ' cases');
  } catch (e) {
    failed = 1;
    console.log('FAIL ' + name + ': ' + e.message);
  }
}
const reset = () => {
  O.GOT = [];
  O.TRY = [];
  O.WAIT = 0;
  O.PH = 0;
  log = [];
};
check('jobs and ranks', () => {
  let n = 0;
  same(
    Array.from(O.GO, g => g[0]),
    R.JOB_OF,
    'JOB_OF'
  );
  for (let m = 0; m < 1 << 15; m++) {
    const got = R.JOB_OF.map((_, k) => (m >> k) & 1);
    O.GOT = got;
    for (let j = 1; j <= 5; j++, n++) same(O.cur(j), R.cur(j, got), 'cur');
  }
  const ranks = ['a Puddle Spotter', 'a Pipe Tester', 'a Flood Fixer', 'the Chief Modeller of Puddlewick'];
  for (let k = 0; k <= 15; k++, n++) same(O.frank(k), ranks[R.rank(k)], 'rank ' + k);
  return n;
});

check('storm', () => {
  let n = 0;
  same([O.PUMP, O.STORM], [R.storm.PUMP, R.storm.LEN], 'constants');
  const steps = [() => 0.016 * 4, () => 0.1 * 4, () => 0.1 * 12, () => (1 + rnd(1200)) / 1000];
  for (let rain = 1; rain <= 10; rain++)
    for (const pump of [true, false])
      for (const x2 of [false, true])
        steps.forEach((step, si) => {
          /* every set of stars already won with the big step, a changing one with the others */
          const sets = si === 1 ? SUB(3, 2) : [SUB(3, 2)[(rain + si) % 8], [0, 0, 0]];
          for (const won of sets) {
            reset();
            O.JOB = 1;
            O.S = undefined;
            O.reset();
            O.GOT = won.slice();
            const s = R.storm.fresh(x2);
            O.S.x2 = x2;
            O.S.pump = s.pump = pump;
            $('r').value = String(rain);
            /* two storms in a row without a reset, the pump switched now and then */
            for (let storm = 0; storm < 2; storm++) {
              same(!(O.S.st > 0), R.storm.start(s, rain, R.cur(1, O.GOT)), 'start');
              O.storm();
              same(O.S, s, 'start state');
              /* to the end: the rain, then the emptying tank and the clearing river. The second storm sometimes starts early */
              const early = !storm && rnd(3) === 0 ? 20 + rnd(80) : 1500;
              for (let i = 0; i < early && (i === 0 || R.storm.busy(s)); i++, n++) {
                const d = step() * (O.S.st > 0 ? 1 : 3),
                  got = Array.from(O.GOT),
                  tries = Array.from(O.TRY),
                  st = O.S.st,
                  was = O.S.spilling;
                log = [];
                O.play(d);
                const r = R.storm.play(s, d, got);
                same(O.S, s, 'state at step ' + i);
                same([O.S.spilling && !was, st > 0 && !O.S.st], [r.spill, r.end], 'spill/end');
                same(
                  log.filter((k, j) => !got[k] && log.indexOf(k) === j),
                  r.stars,
                  'stars'
                );
                const after = got.slice();
                r.stars.forEach(k => {
                  after[k] = 1;
                });
                if (r.miss) tries[R.cur(1, after)] = (tries[R.cur(1, after)] || 0) + 1;
                same(Array.from(O.TRY), Array.from(tries), 'miss');
                O.JOB = 1;
                same(O.busy(), !!R.storm.busy(s), 'busy');
                same(O.cap(), R.storm.cap(s), 'cap');
                if (rnd(23) === 0) O.S.pump = s.pump = !s.pump;
                if (i % 7 === 0) {
                  const keep = Object.assign({}, O.S);
                  O.S.st = keep.st;
                  $('go').onclick();
                  same(O.S.st !== keep.st, R.storm.canStart(s), 'canStart');
                  Object.assign(O.S, keep);
                  $('xt').onclick();
                  same(O.S.x2 !== keep.x2, R.storm.canDig(s), 'canDig');
                  Object.assign(O.S, keep);
                }
              }
            }
          }
        });
  return n;
});

check('build', () => {
  let n = 0;
  same(
    Array.from(O.BL, ({ c, ...L }) => L),
    R.BL,
    'BL'
  );
  R.BL.forEach((L, level) => {
    const nodes = L.n.length,
      seqs = [];
    for (let len = 1; len <= 3; len++) seqs.push(...SUB(len, nodes));
    for (let i = 0; i < 3000; i++) seqs.push([...Array(30)].map(() => rnd(nodes)));
    L.n.forEach((_, i) =>
      L.n.forEach((_, j) =>
        same(
          O.BL[level].l.findIndex(p => (p[0] === i && p[1] === j) || (p[1] === i && p[0] === j)),
          R.linkOf(level, i, j),
          'linkOf'
        )
      )
    );
    for (const seq of seqs) {
      O.bi = level;
      O.bload();
      const b = R.build(level);
      const compare = () => {
        same([O.bsel, O.bfr, Object.keys(O.BD), O.bn()], [b.sel, b.free, Object.keys(b.made), R.made(b)], 'links');
        same([O.bcnt(O.BD), O.bcnt(0)], [R.houses(b, false), R.houses(b, true)], 'houses');
        for (let i = 0; i < nodes; i++)
          same([O.bok(i, O.BD), O.bok(i, 0)], [R.reaches(b, i, false), R.reaches(b, i, true)], 'reaches ' + i);
      };
      compare();
      for (const i of seq) {
        same(O.btap(i), R.tap(b, i), 'tap');
        compare();
        n++;
      }
    }
  });
  return n;
});

function words(v, level) {
  const L = R.LV[level],
    t = v.total,
    m = v.floods.map(i => i + 1),
    c = v.cost,
    b = v.coins,
    mon = v.monster;
  const head = !b
    ? !m.length
      ? 'No floods! Every pipe copes with this storm.'
      : m.length < 2
        ? 'Manhole ' + m[0] + ' floods!'
        : 'Manholes ' + m.slice(0, -1).join(', ') + ' and ' + m[m.length - 1] + ' flood!'
    : m.length
      ? 'It still floods: ' + t + ' bucket' + (t === 1 ? '' : 's') + ' in all.'
      : v.over
        ? 'No floods, but that costs ' + c + ' coins. ' + L.n + ' has ' + b + '.'
        : 'No floods, and you spent ' + c + ' of ' + b + ' coins!';
  return {
    head,
    advice: {
      noProblem: () => 'This storm is no problem for these pipes.',
      fixWorked: () => 'Your fix worked! This is what a modeller looks for.',
      allBigFlood: () => 'Even the biggest pipes cannot beat a Monster storm.',
      moved: last =>
        'You fixed manhole ' +
        (last + 1) +
        ', but the flood moved along to manhole ' +
        m[0] +
        '. A modeller checks the whole line.',
      tryBigger: () => 'Try bigger pipes. Can anything stop a Monster storm?',
      findRed: () => 'Find the red pipe and tap it to make it bigger. Then test again.',
      overNoFlood_monster: () => 'Try the Heavy storm.',
      overNoFlood: () => 'Find a cheaper way.',
      won: () => (mon ? 'The Monster storm would still flood here by ' + mon + ' bucket' + (mon === 1 ? '' : 's') + '.' : ''),
      bestMonster: () => 'Only ' + t + ' buckets! That is the best anyone can do with ' + b + ' coins.',
      monsterCosts: () => 'Stopping the Monster storm here costs 14 coins. ' + L.n + ' has ' + b + '. Try the Heavy storm.',
      overFlood: () => 'And that costs ' + c + ' coins. ' + L.n + ' has ' + b + '.',
      stillFloods: () => 'Tap a red pipe to make it bigger' + (L.tk ? ', or dig a tank' : '') + '. Then test again.'
    }[v.say]
  };
}
const PSS = SUB(4, 3),
  TKS = SUB(4, 2);

check('street', () => {
  let n = 0;
  const says = new Set();
  same(O.LV, R.LV, 'LV');
  same(
    Array.from(O.NSZ, a => ({ name: a[0], cap: a[1] })),
    R.SIZE,
    'SIZE'
  );
  same(
    Array.from(O.NST, a => ({ name: a[0].split(' ')[0], q: a[1] })),
    R.STORM,
    'STORM'
  );
  R.LV.forEach((L, level) => {
    for (const ps of PSS) {
      for (let i = 0; i < 4; i++) {
        O.li = level;
        O.PS = ps.slice();
        O.TK = [0, 0, 0, 0];
        O.NB = 0;
        $('nt').onclick({ target: { closest: () => ({ getAttribute: a => (a === 'data-p' ? String(i) : null) }) } });
        same(O.PS[i], R.nextSize(level, ps, i), 'nextSize ' + level + ' ' + ps + ' ' + i);
        n++;
      }
      for (const storm of L.st)
        for (const tk of TKS)
          for (const last of [-2, -1, 0, 1, 2, 3]) {
            reset();
            Object.assign(O, { li: level, PS: ps.slice(), TK: tk.slice(), NK: storm, NF: last, JOB: level ? 4 : 3, NB: 0 });
            const o = O.net(R.STORM[storm].q, ps, L.q, tk);
            same(o, R.net(R.STORM[storm].q, ps, L.q, tk), 'net');
            same([O.ncost(), O.ntot(o)], [R.cost(level, ps, tk), R.total(o)], 'cost/total');
            $('nres').innerHTML = '';
            $('ntest').onclick();
            const v = R.verdict({ level, storm, ps, tk, last, job: O.JOB }),
              w = words(v, level);
            const at = 'level ' + level + ' storm ' + storm + ' ps ' + ps + ' tk ' + tk + ' last ' + last;
            same(
              $('nres').innerHTML,
              '<b class=' + (!v.floods.length && !v.over ? 'ok' : 'no') + '>' + w.head + '</b> ' + w.advice(last),
              'text, ' + at
            );
            same(log, v.stars, 'stars, ' + at);
            same(O.NF, v.last, 'last, ' + at);
            same(o, v.o, 'o');
            says.add(v.say);
            n++;
          }
    }
  });
  same(says.size, 13, 'advice keys reached');
  return n;
});
check('town', () => {
  let n = 0,
    long = 0;
  const T = R.town,
    N = T.nodes;
  same(O.ND, N, 'nodes');
  same(O.W, T.W, 'widths');
  same(O.RY, T.river, 'river');
  for (let x = -10; x <= 710; x++, n++) same(O.ry(x), T.riverY(x), 'riverY');
  for (let x = 0; x <= 700; x += 10)
    for (let y = 0; y <= 420; y += 10)
      for (const g of [undefined, 't', 'b']) {
        same(O.near(x, y, g), T.near(x, y, g), 'near ' + x + ',' + y);
        n++;
      }
  const map = $('nw').innerHTML,
    f = v => v.toFixed(1);
  T.tanks.forEach(i => same(map.includes('<rect x=' + (N[i].x + 5) + ' y=' + (N[i].y + 5) + ' width=18'), true, 'tank ' + i));
  T.pumps.forEach(i => same(map.includes('<circle cx=' + f(N[i].x) + ' cy=' + f(N[i].y) + ' r=9 '), true, 'pump ' + i));
  T.spills.forEach(i => same(map.includes('<path d="M' + f(N[i].x) + ' ' + f(N[i].y) + 'V'), true, 'spill ' + i));
  same([T.tanks.length, T.pumps.length, T.spills.length], [3, 3, 4], 'parts');
  for (let i = 1; i < N.length; i++, n++) {
    reset();
    Object.assign(O, { JOB: 5, NWB: 0 });
    O.nwFlush(i);
    const P = T.path(i);
    same(P[0] === i && P[P.length - 1] === 0, true, 'ends');
    same($('nwr').innerHTML.split('"')[1], 'M' + P.map(j => [N[j].x.toFixed(0), N[j].y.toFixed(0)]).join('L'), 'path ' + i);
    same(T.ride(i), P.length - 1, 'ride');
    same(log, T.ride(i) > 14 ? [13, 14] : [13], 'flush stars');
    if (T.ride(i) >= 15) long++;
  }
  same([long, N.length - 1, T.longest, O.NWM], [43, 138, 20, 20], 'long rides');
  return n;
});
check('hint', () => {
  let n = 0;
  const one = a => {
    reset();
    O.TRY[a.k] = a.tries;
    Object.assign(O, { BT: a.tested, JOB: a.job, li: a.level, PS: a.ps.slice(), TK: a.tk.slice() });
    O.S.x2 = a.x2;
    const key = R.hint(a);
    const text = {
      '': '',
      goal: 'Hint: ' + O.GO[a.k][3],
      goal1: 'Hint: ' + O.GO[1][3],
      fillTank: 'Hint: Too many coins! Tap a tank again to fill it in.',
      shrinkPipe: 'Hint: Too many coins! Keep tapping a pipe to shrink it.'
    }[key];
    const old = O.hint(a.k);
    if (old !== text) same(old, text, 'hint ' + JSON.stringify(a));
    n++;
  };
  for (let k = 0; k < 15; k++)
    for (let level = 0; level < 5; level++)
      for (const ps of PSS) for (const tk of TKS) one({ k, tries: 2, tested: k % 2, x2: false, job: 4, level, ps, tk });
  for (let k = 0; k < 15; k++)
    for (const tries of [undefined, 0, 1, 2, 5])
      for (const tested of [0, 1])
        for (const x2 of [false, true])
          for (let job = 1; job <= 5; job++)
            for (let level = 0; level < 5; level++)
              for (const ps of [R.LV[level].ps, [2, 2, 2, 2]])
                for (const tk of [
                  [0, 0, 0, 0],
                  [0, 1, 0, 0]
                ])
                  one({ k, tries, tested, x2, job, level, ps, tk });
  return n;
});

process.exit(failed);
