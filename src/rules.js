/* rules.js: the rules of the game, and nothing else. No page, no timers, no words for the child.
   Stars are 0..14, jobs 1..5, levels, storms and manholes count from 0. tests/rules.test.js proves these equal tests/old/. */
const R = (() => {
  const JOB_OF = [1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5];
  const cur = (job, got) => JOB_OF.findIndex((j, k) => j === job && !got[k]);
  const rank = n => (n > 14 ? 3 : n > 10 ? 2 : n > 5 ? 1 : 0);

  /* job 1: the storm */
  const PUMP = 4,
    LEN = 25;
  const cap = s => (s.x2 ? 200 : 100);
  const fresh = x2 => ({
    L: 0,
    st: 0,
    sp: 0,
    spills: 0,
    spilling: false,
    dirt: 0,
    ext: 0,
    pump: true,
    rn: 0,
    rr: 0,
    s0: 0,
    g: -1,
    x2: !!x2
  });
  const start = (s, rain, goal) => {
    if (s.st > 0) return false;
    s.st = LEN;
    s.rr = +rain;
    s.s0 = s.spills;
    s.g = goal;
    return true;
  };
  const canStart = s => !(s.st > 0 || (s.pump && s.L > 0) || s.dirt > 0);
  const canDig = s => !(s.st > 0 || s.L > 0);
  const tick = (s, d) => {
    const dr = Math.min(d, s.st),
      rn = s.st > 0 ? s.rr : 0,
      was = s.spilling,
      c = cap(s);
    s.rn = rn;
    s.st = Math.max(0, s.st - d);
    s.spilling = false;
    s.L = Math.max(0, s.L + rn * dr - (s.pump ? PUMP : 0) * d);
    if (s.L > c + 0.01) {
      s.sp += s.L - c;
      s.L = c;
      s.spilling = true;
      if (!was) s.spills++;
    } else if (s.L > c) s.L = c;
    s.dirt = s.spilling ? Math.min(1, s.dirt + d / 8) : Math.max(0, s.dirt - d / 60);
    if (s.spilling) s.ext = Math.min(1, s.ext + d / 8);
    if (s.dirt === 0) s.ext = 0;
  };
  const busy = s => s.st > 0 || s.rn > 0 || s.dirt > 0 || (s.pump && s.L > 0);
  /* a miss counts for cur(1, got) after the returned stars are added, which need not be s.g */
  const play = (s, d, got) => {
    const st = s.st,
      was = s.spilling,
      stars = [];
    const win = k => {
      if (!got[k] && !stars.includes(k)) stars.push(k);
    };
    tick(s, d);
    const spill = s.spilling && !was,
      end = st > 0 && !s.st;
    if (spill) {
      win(0);
      win(1);
    }
    if (end) {
      win(0);
      if (s.x2 && s.rr > 8 && s.spills === s.s0) win(2);
    }
    const miss = end && s.g >= 0 && !got[s.g] && !stars.includes(s.g);
    return { spill, end, stars, miss };
  };

  /* job 2: the copy. n: [column, row, kind] (h house, t tank, w works), l: [from, to, 'p' for the pump] */
  const BL = [
    {
      lid: 1,
      n: [
        [0, 0, 'h'],
        [1, 0, 'h'],
        [2, 0, 'h'],
        [3, 0, 'h'],
        [4, 0, 'w']
      ],
      l: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4]
      ]
    },
    {
      n: [
        [0, 0, 'h'],
        [1, 0, 'h'],
        [2, 0, 'h'],
        [3, 0, 't'],
        [4, 0, 'w'],
        [1, 1, 'h'],
        [2, 1, 'h']
      ],
      l: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4, 'p'],
        [5, 6],
        [6, 2]
      ]
    },
    {
      pre: [0, 2, 3, 4, 5, 6, 7],
      n: [
        [0, 0, 'h'],
        [1, 0, 'h'],
        [2, 0, 'h'],
        [0, 1, 'h'],
        [1, 1, 'h'],
        [2, 1, 'h'],
        [3, 1, 't'],
        [4, 1, 'w'],
        [1, 2, 'h'],
        [2, 2, 'h']
      ],
      l: [
        [0, 1],
        [1, 2],
        [2, 5],
        [3, 4],
        [4, 5],
        [5, 6],
        [6, 7, 'p'],
        [8, 9],
        [9, 5]
      ]
    }
  ];
  const build = level => {
    const made = {};
    (BL[level].pre || []).forEach(k => {
      made[k] = 1;
    });
    return { level, sel: -1, free: 0, made, open: {}, tested: 0 };
  };
  const linkOf = (level, i, j) => BL[level].l.findIndex(([p, q]) => (p === i && q === j) || (q === i && p === j));
  const tap = (b, i) => {
    if (b.sel < 0) {
      b.sel = i;
      b.free = 1;
      return 'sel';
    }
    if (b.sel === i) return 'sel';
    const h = linkOf(b.level, b.sel, i);
    if (h >= 0) {
      const r = b.made[h] ? 'move' : 'link';
      b.made[h] = 1;
      b.sel = i;
      b.free = 0;
      return r;
    }
    const n = BL[b.level].n;
    const r = b.free && Math.abs(n[b.sel][0] - n[i][0]) + Math.abs(n[b.sel][1] - n[i][1]) === 1 ? 'buzz' : 'move';
    b.sel = i;
    b.free = 1;
    return r;
  };
  const made = b => Object.keys(b.made).length;
  const reaches = (b, i, real) => {
    const { n, l } = BL[b.level];
    let steps = 0;
    while (n[i][2] !== 't' && steps++ < 20) {
      const k = l.findIndex((p, k) => p[0] === i && (real || b.made[k]));
      if (k < 0) return 0;
      i = l[k][1];
    }
    return n[i][2] === 't' ? 1 : 0;
  };
  const houses = (b, real) => BL[b.level].n.filter((n, i) => n[2] === 'h' && reaches(b, i, real)).length;

  /* jobs 3 and 4: the street */
  const SIZE = [
    { name: 'small', cap: 6 },
    { name: 'medium', cap: 10 },
    { name: 'big', cap: 16 }
  ];
  const STORM = [
    { name: 'Light', q: 0.5 },
    { name: 'Heavy', q: 1 },
    { name: 'Monster', q: 2 }
  ];
  const LV = [
    { n: 'Drip Road', q: [3, 3, 4, 3], ps: [1, 1, 0, 1], st: [1, 0, 2] },
    { n: 'Soggy Lane', q: [4, 4, 2, 2], ps: [1, 0, 2, 2], st: [1], b: 2 },
    { n: 'Drip Road', q: [3, 3, 4, 3], ps: [1, 1, 0, 1], st: [1], b: 3, tk: 1 },
    { n: 'Plop Hill', q: [5, 3, 3, 2], ps: [1, 0, 1, 1], st: [1], b: 5, tk: 1, pu: 1 },
    { n: 'Splash Street', q: [2, 5, 2, 5], ps: [0, 0, 0, 1], st: [2, 1], b: 7, tk: 1, pu: 1 }
  ];
  const net = (stormFactor, ps, q, tk) => {
    let inn = 0;
    return [0, 1, 2, 3].map(i => {
      const f = inn + q[i] * stormFactor,
        c = SIZE[ps[i]].cap;
      const t = tk && tk[i] ? Math.min(4, Math.max(0, f - c)) : 0;
      inn = Math.min(c, f);
      return { f, c, t, fl: Math.max(0, f - c - t) };
    });
  };
  const cost = (level, ps, tk) => {
    const L = LV[level];
    return [0, 1, 2, 3].reduce((c, i) => c + (ps[i] - L.ps[i]) * (L.pu && i === 3 ? 1 : 2) + (tk[i] ? 3 : 0), 0);
  };
  const total = o => o[0].fl + o[1].fl + o[2].fl + o[3].fl;
  const nextSize = (level, ps, i) => (ps[i] < 2 ? ps[i] + 1 : LV[level].b ? LV[level].ps[i] : 0);
  /* the headline comes from floods, total, cost, coins and over; say picks the advice. 'won' with monster > 0 names the Monster buckets, else says nothing more */
  const verdict = ({ level, storm, ps, tk, last }) => {
    const L = LV[level],
      b = L.b,
      o = net(STORM[storm].q, ps, L.q, tk),
      c = cost(level, ps, tk),
      t = total(o);
    const floods = [0, 1, 2, 3].filter(i => o[i].fl > 0),
      f = floods.length ? floods[0] : -1;
    const allBig = ps.join('') === '2222',
      over = !!b && c > b,
      stars = [];
    let say,
      monster = 0;
    if (!b) {
      if (f < 0) say = last < 0 ? 'noProblem' : 'fixWorked';
      else say = storm > 1 && allBig ? 'allBigFlood' : last >= 0 && f > last ? 'moved' : storm > 1 ? 'tryBigger' : 'findRed';
      if (f >= 0) stars.push(6);
      if (storm === 1 && f < 0) stars.push(7);
      if (storm > 1 && allBig) stars.push(8);
    } else {
      if (f < 0 && over) say = storm > 1 ? 'overNoFlood_monster' : 'overNoFlood';
      else if (f < 0) {
        say = 'won';
        if (storm < 2 && L.st.length > 1) monster = total(net(STORM[2].q, ps, L.q, tk));
      } else say = storm > 1 ? (t < 5 && c <= b ? 'bestMonster' : 'monsterCosts') : over ? 'overFlood' : 'stillFloods';
      if (storm === 1 && f < 0 && !over) stars.push(8 + level);
    }
    return { o, floods, total: t, cost: c, coins: b || 0, over, last: f, stars, say, monster };
  };

  /* job 5: the town, a tree of pipes drained by a trunk into the works (node 0) */
  const town = (() => {
    const RY = [
      [0, 330],
      [100, 332],
      [200, 350],
      [300, 366],
      [400, 376],
      [500, 384],
      [600, 392],
      [700, 394]
    ];
    const riverY = x => {
      for (let i = 1; i < RY.length; i++)
        if (x <= RY[i][0]) {
          const a = RY[i - 1],
            b = RY[i];
          return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
        }
      return 394;
    };
    const split = P => {
      const out = [P[0]];
      for (let i = 1; i < P.length; i++) {
        const a = P[i - 1],
          b = P[i],
          n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 30));
        for (let k = 1; k <= n; k++) out.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
      }
      return out;
    };
    const TRUNK = [
      [60, 60],
      [110, 100],
      [150, 140],
      [210, 170],
      [260, 215],
      [330, 240],
      [390, 275],
      [450, 290],
      [520, 310],
      [555, 330],
      [586, 350]
    ];
    const BRANCHES = [
      [
        [30, 200],
        [70, 185],
        [110, 160],
        [150, 140]
      ],
      [
        [150, 60],
        [175, 100],
        [195, 135],
        [210, 170]
      ],
      [
        [110, 290],
        [160, 262],
        [215, 235],
        [260, 215]
      ],
      [
        [300, 120],
        [310, 170],
        [322, 210],
        [330, 240]
      ],
      [
        [330, 330],
        [360, 305],
        [390, 275]
      ],
      [
        [470, 170],
        [465, 220],
        [455, 255],
        [450, 290]
      ],
      [
        [600, 200],
        [570, 250],
        [540, 285],
        [520, 310]
      ],
      [
        [690, 318],
        [650, 318],
        [620, 322],
        [555, 330]
      ]
    ];
    const nodes = [];
    const add = (x, y, p, g) => nodes.push({ x, y, p, g }) - 1;
    const inside = (x, y) => x > 8 && x < 692 && y > 8 && y < riverY(x) - 10 && !(x > 565 && y > 325);
    const T = split(TRUNK),
      ids = [],
      end = T.length - 1;
    let prev = (ids[end] = add(T[end][0], T[end][1], -1, 'o'));
    for (let k = end - 1; k >= 0; k--) prev = ids[k] = add(T[k][0], T[k][1], prev, 't');
    const junction = pt => ids[T.findIndex(q => Math.abs(q[0] - pt[0]) < 0.01 && Math.abs(q[1] - pt[1]) < 0.01)];
    BRANCHES.forEach(B => {
      const P = split(B),
        spine = [];
      let at = junction(B[B.length - 1]);
      for (let m = P.length - 2; m >= 0; m--) spine.push((at = add(P[m][0], P[m][1], at, 'b')));
      /* side streets, left and right in turn */
      spine.forEach((id, m) => {
        const n = nodes[id],
          pa = nodes[n.p],
          dx = n.x - pa.x,
          dy = n.y - pa.y,
          l = Math.hypot(dx, dy) || 1;
        const ux = dx / l,
          uy = dy / l,
          sd = m % 2 ? 1 : -1,
          px = -uy * sd,
          py = ux * sd;
        const x1 = n.x + px * 24 + ux * 6,
          y1 = n.y + py * 24 + uy * 6;
        const x2 = x1 + (px * 0.6 + ux * 0.8) * 24,
          y2 = y1 + (py * 0.6 + uy * 0.8) * 24;
        const x3 = x2 + (px * 0.3 + ux * 0.95) * 22,
          y3 = y2 + (py * 0.3 + uy * 0.95) * 22;
        if (inside(x1, y1) && inside(x2, y2)) {
          const t2 = add(x2, y2, add(x1, y1, id, 'b'), 'b');
          if (inside(x3, y3)) add(x3, y3, t2, 'b');
        }
      });
    });
    const near = (x, y, g) => {
      let best = -1,
        d = 1e9;
      for (let i = 1; i < nodes.length; i++) {
        if (g && nodes[i].g !== g) continue;
        const e = Math.hypot(nodes[i].x - x, nodes[i].y - y);
        if (e < d) {
          d = e;
          best = i;
        }
      }
      return best;
    };
    const size = nodes.map(() => 1),
      W = [];
    for (let i = nodes.length - 1; i > 0; i--) size[nodes[i].p] += size[i];
    for (let i = 1; i < nodes.length; i++) W[i] = Math.min(11, 1.6 + Math.sqrt(size[i]) * 0.8);
    const path = i => {
      const P = [i];
      while (i > 0) P.push((i = nodes[i].p));
      return P;
    };
    const ride = i => path(i).length - 1;
    return {
      nodes,
      W,
      near,
      path,
      ride,
      river: RY,
      riverY,
      longest: Math.max(...nodes.map((n, i) => ride(i))),
      tanks: [
        [210, 170],
        [330, 240],
        [450, 290]
      ].map(([x, y]) => near(x, y, 't')),
      pumps: [
        [360, 305],
        [160, 262],
        [620, 322]
      ].map(([x, y]) => near(x, y, 'b')),
      spills: [
        [330, 330],
        [110, 290],
        [690, 318],
        [520, 310]
      ].map(([x, y]) => near(x, y))
    };
  })();

  /* the hint: 'goal' that of goal k, 'goal1' that of goal 1. Goals 0 and 13 have none */
  const hint = ({ k, tries, tested, x2, job, level, ps, tk }) => {
    if (!(tries > 1) || k === 0 || k === 13 || (k === 5 && !tested)) return '';
    if (job === 4 && cost(level, ps, tk) > LV[level].b) {
      const L = LV[level];
      const shrink = (level < 4 || !tk.some(Boolean)) && L.ps.some((p, i) => ps[i] > p && !(L.pu && i === 3));
      return shrink ? 'shrinkPipe' : 'fillTank';
    }
    return k === 2 && x2 ? 'goal1' : 'goal';
  };

  return {
    JOB_OF,
    cur,
    rank,
    storm: { PUMP, LEN, fresh, cap, start, canStart, canDig, tick, busy, play },
    BL,
    build,
    tap,
    made,
    reaches,
    houses,
    linkOf,
    SIZE,
    STORM,
    LV,
    net,
    cost,
    total,
    nextSize,
    verdict,
    town,
    hint
  };
})();
if (typeof module !== 'undefined') module.exports = R;
