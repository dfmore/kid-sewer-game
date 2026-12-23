/* job34.js: jobs 3 and 4 (stars 7 to 13), one street in the glass copy. Hold the cloud to choose the storm, touch pipes, tanks and the pump to change them.
   A street of job 4 that stays dry turns, in a growing circle, from glass into the real street. */
App.scenes[3] = App.scenes[4] = (() => {
  let lv = 0,
    ps,
    tk,
    L,
    res = null,
    shown = 0,
    last = -2,
    kind = 1,
    run = 0,
    hold = -1,
    pick = 0,
    mood = 0,
    sq = 0,
    rain = 0,
    flow = 0,
    sp,
    wv = [],
    grow = [],
    dig = [],
    jet = [0, 0, 0, 0],
    wheel = 0,
    reveal = -1,
    center,
    realArt,
    coins = [],
    shake = 0,
    flash = 0,
    coat = null,
    say0 = '',
    bounce = 0,
    past = [],
    tour = -1,
    stamp = 0,
    wR,
    dry = 0;
  const RAD = [12, 21, 34],
    COL = { g: [0.32, 0.88, 0.52], y: [1, 0.78, 0.2], r: [1, 0.3, 0.27] };
  const HOUSE = [
    { wall: '#e8695a', wall2: '#c44c50', roof: '#3b3a68', roofHi: '#5f5b9c', door: '#2f7f78', lit: 5 },
    { wall: '#7fc1b4', wall2: '#4f9a98', roof: '#5b3a68', roofHi: '#8a5a94', door: '#e8695a', lit: 6, doorR: 1 },
    { wall: '#f3c66a', wall2: '#d99a45', roof: '#8a3a4c', roofHi: '#c25a5e', door: '#3b3a68', lit: 7 },
    { wall: '#b9a4dc', wall2: '#8a72b8', roof: '#2f4a7a', roofHi: '#4a6fa5', door: '#ffb347', lit: 5, doorR: 1 }
  ];
  const lev = () => R.LV[lv],
    storms = () => lev().st.slice().sort(),
    job4 = () => !!lev().b,
    money = () => R.cost(lv, ps, tk);
  const T = {
    enter() {
      const k = R.cur(4, App.got);
      lv = App.job < 4 ? 0 : k < 0 ? 4 : k - 8;
      const l = lev();
      ps = l.ps.slice();
      tk = [0, 0, 0, 0];
      grow = ps.map(i => RAD[i]);
      dig = [0, 0, 0, 0];
      res = null;
      shown = 0;
      last = -2;
      kind = l.st[0];
      run = 0;
      hold = -1;
      pick = 0;
      mood = rain = 0;
      reveal = -1;
      coins = [];
      coat = null;
      center = [App.W / 2, App.H / 2];
      tour = -1;
      past = [];
      bounce = stamp = dry = 0;
      Sound.play('first');
      T.done = job4() ? 'All dry! Extra hard: get the Monster down to 4 buckets.' : 'All stars here! Try any storm you like.';
      /* a street of job 4 opens with its flood on show */
      if (l.b) {
        res = R.verdict({ level: lv, storm: kind, ps, tk, last });
        shown = 4;
        last = -2;
      }
    },
    /* the finish sweeps the storm over the four streets: each one stands as the child left it */
    show(i) {
      const k = App.job;
      App.job = 4;
      T.enter();
      App.job = k;
      lv = i;
      const l = lev(),
        won = App.got[8 + i],
        p = App.plans[i];
      ps = won && p ? p.ps.slice() : l.ps.slice();
      tk = won && p ? p.tk.slice() : [0, 0, 0, 0];
      if (won && !p) {
        ps = [0, [1, 1, 2, 2], [1, 1, 0, 1], [1, 0, 1, 2], [0, 1, 1, 2]][i].slice();
        tk = [0, [0, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 0]][i].slice();
      }
      grow = ps.map(q => RAD[q]);
      dig = tk.slice();
      kind = 1;
      res = R.verdict({ level: lv, storm: 1, ps, tk, last: -2 });
      shown = 4;
      reveal = 9;
      coat = 1;
      tour = i;
      rain = 1;
      mood = 1;
      dry = res.floods.length ? 0 : 1;
    },
    get dry() {
      return dry;
    },
    /* a child who comes back in the middle has seen no flood yet */
    goalText: k =>
      k != 7
        ? ''
        : last == -2 && !run && !res
          ? 'Make it rain. Which pipe turns red?'
          : kind != 1
            ? 'Now the Heavy storm. Can you stop its flood?'
            : '',
    state: () => ({ level: lv, ps, tk }),
    get L() {
      return L;
    },
    busy: () => run > 0 || hold >= 0 || shown > 0 || rain > 0.02 || reveal >= 0,
    lessonText: i => (i == 12 && res && res.monster ? TRADE.replace('{m}', res.monster) : ''),
    showing: () => run > 0 || (reveal >= 0 && reveal < 1.6),
    lay() {
      const { W, H } = App,
        top = App.top(),
        st = Math.max(top + 172, H * 0.43),
        py = st + (H - st) * (job4() ? 0.55 : 0.45),
        mx = [0, 1, 2, 3].map(i => W * (0.078 + i * 0.235)),
        u = Math.min(1.25, (W / 375) * Math.max(1, Math.min(1.15, H / 700))),
        t0 = st + 34,
        th = py - 46 - t0;
      L = {
        W,
        H,
        u,
        st,
        py,
        mx,
        hx: mx.map(x => x + W * 0.122),
        cx: W * 0.5,
        cy: top + 78,
        cs: Math.min(1, u * 0.92),
        t0,
        th,
        tw: W * 0.148,
        tray: H - 58,
        top
      };
      L.p = mx.map((x, i) =>
        G.path([
          [x, py],
          [i < 3 ? mx[i + 1] : W + 20, py]
        ])
      );
      L.d = mx.map((x, i) =>
        G.path(
          [
            [L.hx[i], st - 1],
            [L.hx[i], st + 17],
            [x + 6, st + 21]
          ],
          10
        )
      );
      L.k = mx.map(x =>
        G.path([
          [x + 6, t0 + th - 12],
          [x + 24, t0 + th - 12]
        ])
      );
      sp = new Spray(620);
      wR = new Wave(40, H + 10, 1.6);
      wv = mx.map(() => ({ s: new Wave(5, 0, 0.5), t: new Wave(14, 0, 0.7) }));
    },
    paint() {
      if (coat) {
        G.paint('a', street(1));
        return;
      }
      G.paint('a', street(0));
      if (job4()) {
        realArt = street(1);
        G.paint('b', realArt);
      }
    },
    down(x, y) {
      if (run || reveal >= 0) return;
      if (job4() && past.length && Math.hypot(x - undoAt()[0], y - undoAt()[1]) < 30) return undo();
      if (Math.abs(x - L.cx) < 104 * L.cs && Math.abs(y - L.cy) < 64 * L.cs) {
        hold = 0;
        pick = 0;
        return;
      }
      if (storms().length > 1 && x < 60) {
        const q = storms().findIndex((s, j) => Math.abs(y - chY(j)) < 25);
        if (q >= 0) {
          test(storms()[q]);
          return;
        }
      }
      let i = L.mx.findIndex((m, i) => x > m - 12 && x < (i < 3 ? L.mx[i + 1] - 12 : L.W + 9));
      if (i < 0) return;
      /* a touch on a flood means the red pipe below it */
      const wet =
        res && L.mx.findIndex((m, j) => res.o[j].fl > 0 && Math.abs(x - m) < 24 && y < L.py + 44 && y > L.st - high(j) - 20);
      if (wet >= 0 && wet != null) {
        i = wet;
        y = L.py;
      }
      if (y > L.py - 40 && y < Math.min(L.tray - 6, L.py + 92)) {
        const n = R.nextSize(lv, ps, i);
        if (n == ps[i]) {
          Sound.play('tap');
          return;
        }
        const up = n > ps[i],
          c = money();
        mark();
        ps[i] = n;
        Sound.play(up ? 'grow' : 'shrink', n);
        pay(c, (L.mx[i] + (L.mx[i + 1] || L.W)) / 2, L.py);
        change();
      } else if (lev().tk && y > L.t0 - 8 && y < L.py - 40) {
        const c = money();
        mark();
        tk[i] = tk[i] ? 0 : 1;
        Sound.play('dig');
        if (tk[i]) App.burst(L.mx[i] + 18 + L.tw / 2, L.t0 + L.th / 2, 14, ['#bff6ff', '#7fd0ff', '#fff']);
        pay(c, L.mx[i] + 18 + L.tw / 2, L.t0 + L.th / 2);
        change();
      } else {
        Sound.play('tap');
        if (y < L.st + 6 && y > L.st - 26 && Math.abs(x - L.mx[i]) < 22) App.tag('manhole', L.mx[i], L.st - 8);
        else if (y < L.st && y > L.st - 110) App.tag('houses', L.hx[i], L.st - 50);
      }
    },
    up(x, y, cancel) {
      if (hold < 0) return;
      const st = storms(),
        held = hold;
      hold = -1;
      bounce = 0;
      /* a quick tap repeats the storm that is lit, a hold picks one */
      if (!cancel) test(held < 0.24 ? kind : st[Math.min(st.length - 1, pick)]);
    },
    demo() {
      if (run || reveal >= 0) return null;
      const k = App.goal(),
        cloud =
          storms().length > 1
            ? { k: 'tap', pts: [[54, chY(storms().indexOf(k == 8 ? 2 : 1)) - 2]] }
            : { k: 'tap', pts: [[L.cx + 8, L.cy + 20 * L.cs]] },
        pipe = i => ({ k: 'tap', r: i > 2 ? 1.6 : -1.25, pts: [[(L.mx[i] + (L.mx[i + 1] || L.W)) / 2, L.py + 4]] }),
        big = ps.join('') == '2222';
      if (k < 0) return null;
      if (k == 8) {
        if (big) return cloud;
        return pipe(ps.findIndex(p => p < 2));
      }
      if (k < 9) return k == 7 && kind != 1 ? cloud : res && res.floods.length && k == 7 ? pipe(res.floods[0]) : cloud;
      const l = lev(),
        spent = money(),
        left = l.b - spent;
      if (k == 12 && kind == 2 && last > -2 && !spent) return cloud;
      if (!spent)
        return k == 9
          ? pipe(1)
          : k == 10
            ? { k: 'tap', pts: [[L.mx[2] + 18 + L.tw / 2, L.t0 + L.th / 2]] }
            : k == 11
              ? pipe(3)
              : null;
      if (left < 0 || (res && res.floods.length && left < (l.pu && ps[3] < 2 ? 1 : 2)))
        return { k: 'tap', r: 1.6, pts: [[undoAt()[0] - 17, undoAt()[1] - 3]] };
      if (!res) return cloud;
      return null;
    },
    parts() {
      const a = [
        ['cloud', L.cx, L.cy],
        ['houses', L.hx[1], L.st - 40],
        ['manhole', L.mx[2], L.st + 2],
        ['copypipe', (L.mx[0] + L.mx[1]) / 2, L.py]
      ];
      if (lev().tk) a.push([tk[0] ? 'tank' : 'tank', L.mx[1] + 18 + L.tw / 2, L.t0 + L.th / 2]);
      if (lev().pu) a.push(['pump', pumpX(), L.py]);
      return a.map(([id, x, y]) => ({ id, x, y }));
    },
    step,
    draw
  };
  const pumpX = () => (L.mx[3] + L.W) / 2 + 4;
  /* the undo button, right of the coins: takes back one touch at a time */
  const undoAt = () => [L.W - 38, L.H - 42];
  function undo() {
    const c = money(),
      b = past.pop();
    ps = b.ps;
    tk = b.tk;
    Sound.play('shrink');
    pay(c, L.W / 2, L.py);
    change();
  }
  const mark = () => past.push({ ps: ps.slice(), tk: tk.slice() });
  function change() {
    res = null;
    shown = 0;
    App.shut();
    const k = App.goal();
    if (k == 8) App.next(ps.join('') == '2222' ? 1 : 0);
    else {
      const h = job4() && money() > lev().b;
      App.say(
        h
          ? 'That costs ' + money() + ' coins. You have ' + lev().b + '!'
          : App.hint()
            ? undefined
            : k == 8 || (k == 7 && kind != 1) || (job4() && !money())
              ? undefined
              : 'Now make it rain!'
      );
    }
    bounce = 1;
    for (const p of sp.p) p.life = Math.min(p.life, p.a + 0.25);
  }
  /* coins fly from the tray to what they buy, and back when it is undone */
  function pay(before, x, y) {
    const n = money() - before;
    if (!lev().b) return;
    for (let i = 0; i < Math.abs(n); i++) {
      const c = [30 + ((n > 0 ? before : money()) + i) * 34, L.tray + 28];
      coins.push({ a: n > 0 ? c : [x, y], b: n > 0 ? [x, y] : c, k: -i * 0.16 });
    }
  }

  function test(storm) {
    App.shut();
    App.say('Here comes the ' + R.STORM[storm].name + ' storm!');
    if (storm != kind) last = -2;
    kind = storm;
    res = R.verdict({ level: lv, storm, ps, tk, last });
    run = 0.001;
    shown = 0;
    jet = [0, 0, 0, 0];
    Sound.loop('rain', [0.12, 0.25, 0.42][storm]);
    Sound.loop('pipe', 0.1);
    if (storm > 1) {
      Sound.play('thunder');
      flash = 1;
    }
    T.k = App.goal();
  }
  function finish() {
    run = 0;
    const v = res;
    last = v.last;
    const won = [],
      fx = v.floods.length ? L.mx[v.floods[0]] : L.W / 2;
    let end = 0;
    for (const k of v.stars) if (!App.got[k]) won.push(k);
    if (won.some(k => k > 8)) App.plans[lv] = { ps: ps.slice(), tk: tk.slice() };
    for (const k of won) {
      end = k > 8;
      App.star(k, fx, L.st - 30, end);
    }
    const key =
      v.say == 'won' && v.monster
        ? 'wonBut'
        : v.say == 'stillFloods' && v.coins - v.cost < (lev().pu && ps[3] < 2 ? 1 : 2)
          ? 'broke'
          : v.say == 'stillFloods' && lev().tk
            ? 'stillFloodsTank'
            : v.say;
    say0 = AFTER[key]
      .replace('{t}', v.total)
      .replace('{c}', v.cost)
      .replace('{b}', v.coins)
      .replace('{m}', v.monster)
      .replace(/\b1 buckets/, '1 bucket')
      .replace(/\b1 coins/, '1 coin');
    if (!v.floods.length) Sound.play('dry');
    const k = T.k;
    if (k >= 0 && !App.got[k]) App.miss();
    const g = App.goal();
    if (!won.length) {
      if (g == 7 && kind == 2) App.say();
      else App.note(say0);
    }
    if (g == 8) App.next(ps.join('') == '2222' ? 1 : 0);
    if (job4() && !v.floods.length && !v.over && kind == 1) {
      App.plans[lv] = { ps: ps.slice(), tk: tk.slice() };
      reveal = 0;
      center = [fx, L.py];
    }
  }

  function step(dt) {
    const st = storms();
    if (hold >= 0) {
      hold += dt;
      const p = Math.min(st.length - 1, Math.floor((hold + 0.12) / 0.95));
      if (p != pick) {
        Sound.play('swell', 3 + p * 3);
      }
      if (hold == dt) Sound.play('swell', 2);
      pick = p;
    }
    const hk = hold >= 0 ? st[pick] : -1,
      want = hk >= 0 ? [0.3, 0.62, 1][hk] : run || shown > 0 ? [0.3, 0.62, 1][kind] : 0;
    mood += (want - mood) * Math.min(1, dt * (want > mood ? 10 : 2.6));
    sq += ((hold >= 0 ? 1 : 0) - sq) * Math.min(1, dt * 12);
    const wet = run || shown > 0 ? [0.22, 0.5, 1][kind] * (run || reveal >= 0 ? 1 : 0.7) : 0;
    rain += (wet - rain) * Math.min(1, dt * 4);
    flash = Math.max(0, flash - dt * 2.4);
    shake = Math.max(0, shake - dt * 3);
    if (run) {
      run += dt;
      const n = Math.max(0, Math.min(4, Math.floor((run - 0.45) / 0.5) + (run > 0.45 ? 0 : 0)));
      if (n > shown) {
        shown = n;
        const i = n - 1;
        Sound.play('note', [0, 2, 3, 5][i]);
        if (res.o[i].fl > 0) {
          Sound.play('spill');
          shake = 1;
        }
      }
      if (run > 2.95) finish();
    } else if (!shown) {
      Sound.loop('rain', 0);
      Sound.loop('pipe', 0);
    }
    flow += dt * 130;
    wheel += dt * (shown > 3 ? 4 + ps[3] * 4 : 0);
    if (reveal >= 0) {
      reveal += dt;
      if (reveal > 1.55 && !coat) {
        coat = 1;
        G.paint('a', realArt);
        G.paint('b');
      }
    }
    for (const c of coins) c.k += dt * 2.4;
    coins = coins.filter(c => {
      if (c.k >= 1) {
        Sound.play('coin');
        return false;
      }
      return true;
    });
    for (let i = 0; i < 4; i++) {
      const o = res && i < shown ? res.o[i] : null,
        g = RAD[ps[i]],
        r = grow[i];
      grow[i] += (g - r) * Math.min(1, dt * 9) + (Math.abs(g - r) > 0.4 ? Math.sin(App.t * 30) * 0.25 : 0);
      dig[i] += (tk[i] - dig[i]) * Math.min(1, dt * 8);
      const fl = o ? o.fl : 0;
      jet[i] += ((fl ? 1 : 0) - jet[i]) * Math.min(1, dt * (fl ? 5 : 9));
      const f = o ? Math.min(1, o.f / o.c) : 0,
        base = L.py + r - 2 * r * Math.max(0.06, f) + 2,
        lvl = o ? (fl ? L.st + 2 : base) : L.py + r + 40;
      const w = wv[i];
      w.s.lv = w.s.lv ? w.s.lv + (lvl - w.s.lv) * Math.min(1, dt * 7) : lvl;
      w.s.step(dt);
      const tl = o && tk[i] ? o.t / 4 : 0,
        tb = L.t0 + L.th - 4;
      w.t.lv = w.t.lv ? w.t.lv + (tb + 8 - (L.th - 8 + 8) * tl - w.t.lv) * Math.min(1, dt * 3) : tb + 8;
      if (tl && w.t.lv > tb - L.th * tl + 8) w.t.poke(0.1, (Math.random() - 0.3) * 3, 1.4);
      w.t.step(dt);
      if (jet[i] > 0.2) {
        const h = high(i),
          x = L.mx[i],
          s = Math.random() < 0.5 ? -1 : 1;
        if (Math.random() < 0.75)
          sp.add(
            x + s * 5,
            L.st - h,
            s * (30 + Math.random() * (40 + fl * 8)),
            -40 - Math.random() * 90,
            3.2 + Math.random() * 3.4,
            coat ? 0.8 : 0,
            1.4
          );
        if (Math.random() < 0.6) {
          const e = arcW(i, 1);
          sp.add(
            x + s * e,
            L.st - 3,
            s * (20 + Math.random() * 60),
            -40 - Math.random() * 60,
            3 + Math.random() * 3,
            coat ? 0.8 : 0,
            0.5
          );
        }
      }
    }
    bounce = Math.max(0, bounce);
    if (reveal > 1.5 && reveal - dt <= 1.5 && tour < 0) {
      stamp = 0.001;
      Sound.play('dig');
      Sound.play('thunder');
      shake = 1;
      Sound.play('cheer');
    }
    if (stamp) stamp += dt;
    wR.lv = H2();
    wR.step(dt);
    if (rain > 0.06 && Math.random() < rain) {
      const h = (Math.random() * 4) | 0;
      sp.add(
        L.hx[h] + (Math.random() - 0.5) * 46,
        L.st - 30 - lev().q[h] * 9 - Math.random() * 26,
        Math.random() * 80 - 40,
        -30 - Math.random() * 50,
        2.4 + Math.random() * 2,
        0.05,
        0.4
      );
    }
    sp.step(dt, p => p.y > L.st - 2 && p.vy > 0, 700);
  }
  /* how high the water of manhole i jumps, for its buckets of flood */
  const high = i => {
    const fl = res ? res.o[i].fl : 0;
    return jet[i] * (22 + Math.min(12, fl) * 6) * (1 + Math.sin(App.t * 9 + i) * 0.06);
  };

  const chY = j => L.top + 70 + j * 48,
    H2 = () => L.H + 12 - App.ease((reveal - 0.9) / 0.9) * Math.min(150, L.H * 0.235);
  /* the flood of a manhole: a column that opens into four falling ribbons */
  const arcW = (i, big) => (10 + Math.min(12, res ? res.o[i].fl : 0) * 2.6) * (big ? 1 : 0.55) * Math.min(1, jet[i] * 1.2);
  function jetOf(i, h, fl, dirt) {
    const x = L.mx[i],
      st = L.st,
      t = App.t;
    if (h < 8) return;
    G.pipe({
      path: G.path([
        [x, st + 6],
        [x + Math.sin(t * 7 + i) * 1.2, st - h]
      ]),
      r: 6 + Math.min(12, fl) * 0.6,
      fill: 1,
      flow: -flow * 2.2,
      dirt,
      glass: 2
    });
    for (const s of [-1, 1])
      for (const big of [0, 1]) {
        const w = arcW(i, big) * (1 + Math.sin(t * 6 + i + s) * 0.07),
          P = [];
        for (let q = 0; q <= 9; q++) {
          const k = q / 9;
          P.push([
            x + s * (1 + w * Math.pow(k, 0.62)),
            st - h * (1 - k * k) - Math.sin(k * 3.14) * h * 0.06 + (k > 0.95 ? 2 : 0)
          ]);
        }
        G.pipe({ path: G.path(P, 6), r: (big ? 6 : 7) + Math.min(12, fl) * 0.35, fill: 1, flow: flow * 2.4, dirt, glass: 2 });
      }
  }

  function draw(o) {
    const { W, H, st, py, mx, hx, u, cx, cy, cs, t0, th, tw } = L,
      t = App.t,
      l = lev(),
      rk = reveal < 0 ? 0 : App.ease(reveal / 1.5),
      glass = 1 - rk,
      dirt = rk,
      R0 = rk * Math.hypot(W, H);
    const sh = App.still ? 0 : shake * 2.5;
    G.begin({
      t,
      cam: [Math.sin(t * 70) * sh, Math.cos(t * 61) * sh, 1],
      dark: rk * (0.1 + rain * 0.3) + rain * 0.1,
      flash: App.still ? 0 : flash * 0.5,
      neon: glass,
      rv: reveal >= 0 && !coat ? [center[0], center[1], R0] : null
    });
    for (let i = 0; i < 4; i++)
      G.pipe({ path: L.d[i], r: 6, fill: rain > 0.05 ? 0.25 + rain * 0.6 : 0, flow, glass, dirt, glow: 3 });
    for (let i = 0; i < 4; i++) {
      const q = res && (i < shown || run) ? res.o[i] : null,
        head = run ? ((run - 0.45 - i * 0.5) / 0.5) * L.p[i].len : 1e5,
        c = q && i < shown ? (q.fl > 0 ? COL.r : q.f / q.c >= 0.7 ? COL.y : COL.g) : null;
      G.pipe({
        path: L.p[i],
        r: grow[i],
        fill: q && head > 0 ? Math.min(1, q.f / q.c) : 0,
        head,
        flow: flow * (q && q.fl ? 1.5 : 1),
        glass,
        dirt,
        stat: c ? [...c, (q.fl > 0 ? 0.95 + 0.25 * Math.sin(t * 7) : 0.62) * (1 - rk * 0.8)] : null
      });
    }
    for (let i = 0; i < 4; i++) {
      if (dig[i] > 0.02) {
        const g = App.ease(dig[i]);
        G.pipe({ path: L.k[i], r: 7, fill: res && i < shown && res.o[i].t ? 1 : 0, flow, glass, dirt });
        G.box({ x: mx[i] + 18, y: t0 + th * (1 - g), w: tw, h: th * g, wave: wv[i].t, kind: glass, dirt, flow: t * 6, rad: 7 });
      }
      const s = res && i < shown && res.o[i].fl > 0;
      G.box({
        x: mx[i] - 12,
        y: st - 3,
        w: 24,
        h: py + 40 - st,
        wave: wv[i].s,
        kind: glass,
        dirt,
        flow: t * 5,
        rad: 6,
        empty: !(res && i < shown),
        stat: s ? [...COL.r, 0.7 * (1 - rk)] : null
      });
    }
    /* floods: a jet that lifts the lid, a puddle in the street */
    for (let i = 0; i < 4; i++)
      if (jet[i] > 0.03 && res) {
        const fl = res.o[i].fl,
          h = high(i),
          pw = (26 + Math.min(12, fl) * 4.5) * jet[i],
          n = 18;
        G.box({
          x: mx[i] - pw,
          y: st - 14,
          w: pw * 2,
          h: 16,
          kind: 3,
          dirt,
          flow: t * 20,
          wave: {
            n,
            y: j => {
              const q = (j / (n - 1)) * 2 - 1;
              return st + 1 - (1 - q * q) * (5 + jet[i] * 4) - Math.sin(j * 1.1 + t * 7) * 1.1 * (1 - q * q);
            }
          }
        });
        jetOf(i, h, fl, dirt);
      }
    if (H2() < H) G.box({ x: 0, y: H2(), w: W, h: H - H2(), wave: wR, kind: 2, flow: t * 12 });
    sp.draw();
    App.sky(1 - Math.min(0.75, rain * 0.9 + mood * 0.3));
    for (let i = 0; i < 4; i++) {
      const s = res && i < shown && jet[i] > 0.1,
        x = mx[i],
        h = s ? high(i) : 0;
      Cast.lid(o, x + (s ? Math.sin(t * 13 + i) * 2 : 0), st - 4 - h - (s ? 7 : 0), 0.84, s ? Math.sin(t * 11 + i) * 0.22 : 0, 1);
      /* the size of each pipe, and its price */
      const px = i < 3 ? (mx[i] + mx[i + 1]) / 2 : l.pu ? pumpX() : (mx[3] + W) / 2 + 2,
        y = py + 54;
      if (reveal < 0) {
        if (l.pu && i == 3) label(o, R.SIZE[ps[i]].name + ' pump', Math.min(px, W - 46), y, 13, '#d5f4ff', 600);
        else {
          const w = [16, 25, 10][ps[i]];
          o.fillStyle = '#d5f4ff';
          o.beginPath();
          o.arc(px - w - 3, y - 5, 8.5, 0, 7);
          o.fill();
          o.fillStyle = '#0b2545';
          o.font = '900 12.5px ui-rounded,system-ui,sans-serif';
          o.textAlign = 'center';
          o.fillText(i + 1, px - w - 3, y - 0.5);
          label(o, R.SIZE[ps[i]].name, px + 9, y, 14, '#d5f4ff', 600);
        }
        if (l.b) price(o, px, y + 18, l.pu && i == 3 ? 1 : 2, ps[i] < 2 ? 1 : l.ps[i] < 2 ? 0 : -1);
      }
      if (l.tk && reveal < 0) {
        const X = mx[i] + 18 + tw / 2,
          Y = t0 + th / 2;
        if (dig[i] < 0.5) {
          o.save();
          o.strokeStyle = 'rgba(190,240,255,.75)';
          o.lineWidth = 1.8;
          o.setLineDash([5, 5]);
          o.strokeRect(mx[i] + 20, t0 + 2, tw - 4, th - 6);
          o.restore();
          label(o, 'tank', X, Y - 4, 14, '#d5f4ff', 600);
          price(o, X, Y + 13, 3, 1, 1);
        } else {
          label(o, res && i < shown && res.o[i].t ? 'holds ' + res.o[i].t : 'tank', X, t0 + 18, 13.5, '#fff', 700);
          price(o, X, t0 + th - 16, 3, 0);
        }
      }
    }
    if (l.pu) Cast.pump(o, pumpX(), py, [0.72, 0.95, 1.22][ps[3]] * (grow[3] / RAD[ps[3]]), wheel);
    if (rk > 0.3) {
      const a = (rk - 0.3) / 0.7,
        joy = res && !res.floods.length ? 1 : 0;
      o.save();
      o.globalAlpha = a;
      for (let i = 0; i < 4; i++) {
        Cast.folk(o, (i + lv) % 4, hx[i] - 9 * u, st - 2, 0.62 * u, t, joy);
        if (l.q[i] > 3) Cast.folk(o, (i + lv + 2) % 4, hx[i] + 11 * u, st - 2, 0.5 * u, t + 2, joy);
      }
      Cast.dad(o, W * 0.5, st - 1, 0.72 * u, t, joy);
      Cast.kid(o, W * 0.5 - 25 * u, st - 1, 0.64 * u, t, joy);
      o.restore();
      const y = H2();
      if (reveal < 0 || y < H)
        Cast.fish(
          o,
          W * (0.5 - 0.34 * Math.cos(t * 0.5)),
          y + 40 - Math.max(0, Math.sin(t * 1.5) - 0.75) * 150 * joy,
          1.05,
          joy ? 0 : 1,
          t,
          { dir: Math.sin(t * 0.5) > 0 ? -1 : 1 }
        );
    }
    /* what the colours mean */
    if (!l.b)
      [
        ['room', COL.g],
        ['nearly full', COL.y],
        ['floods', COL.r]
      ].forEach(([w, c], i) => {
        const X = W * [0.17, 0.47, 0.8][i],
          Y = H - 56;
        o.strokeStyle = 'rgb(' + c.map(v => Math.round(v * 255)) + ')';
        o.fillStyle = i > 1 ? '#ff7a6e' : '#4fd8f0';
        o.lineWidth = 3;
        o.beginPath();
        o.rect(X - 22, Y - 9, 44, 18);
        o.fillRect(X - 21, Y + 9 - 18 * [0.45, 0.8, 1][i], 42, 18 * [0.45, 0.8, 1][i]);
        o.stroke();
        label(o, w, X, Y + 27, 13.5, '#d5f4ff', 700);
      });
    /* the coins */
    if (l.b && reveal < 0.1) {
      tray(o, l);
      if (past.length && !run) undoBtn(o);
    }
    for (const c of coins)
      if (c.k > 0) {
        const k = App.ease(c.k);
        Cast.coin(
          o,
          c.a[0] + (c.b[0] - c.a[0]) * k,
          c.a[1] + (c.b[1] - c.a[1]) * k - Math.sin(k * 3.14) * 50,
          1 - k * 0.2,
          k * 5
        );
      }
    if (rain > 0.03) App.scenes[1].pour(o, cx, cy + 34 * cs, 88 * cs, st - 6, rain * 0.9, t);
    Cast.cloud(
      o,
      cx,
      cy + Math.sin(t * 1.1) * 2 - (bounce && !run && hold < 0 && !App.still ? Math.abs(Math.sin(t * 5)) * 9 : 0),
      cs * (0.94 + mood * 0.2),
      mood,
      sq,
      t,
      { still: App.still, ly: 0.5 }
    );
    if (stamp) {
      const k = App.still ? 1 : 1 + Math.max(0, 0.22 - stamp) * 9,
        a = Math.min(1, stamp * 9);
      o.save();
      o.translate(W * 0.2, L.top + 96);
      o.rotate(-0.13);
      o.scale(k * 0.78, k * 0.78);
      o.globalAlpha = a;
      o.fillStyle = 'rgba(255,248,232,.94)';
      o.strokeStyle = '#157a5a';
      o.lineWidth = 5;
      o.beginPath();
      o.rect(-78, -31, 156, 62);
      o.fill();
      o.stroke();
      o.lineWidth = 1.6;
      o.strokeRect(-70, -23, 140, 46);
      o.fillStyle = '#157a5a';
      o.font = '900 34px ui-rounded,"SF Pro Rounded",system-ui,sans-serif';
      o.textAlign = 'center';
      o.fillText('DRY!', 0, 12);
      o.restore();
    }
    /* the storms by name: touch one, or hold the big cloud */
    if (storms().length > 1 && reveal < 0)
      storms().forEach((s, j) => {
        const on = hold >= 0.24 ? pick == j : kind == s,
          y = chY(j);
        if (on) {
          o.fillStyle = 'rgba(255,209,102,.95)';
          o.beginPath();
          o.ellipse ? o.ellipse(32, y + 1, 27, 21, 0, 0, 7) : 0;
          o.fill();
        }
        Cast.cloud(o, 32, y - 3, 0.3, [0.3, 0.62, 1][s], 0, t, { still: 1, ly: 0.5 });
        label(o, R.STORM[s].name, 32, y + 22, 13, '#fff', 800);
      });
    if (job4() && run == 0 && res)
      for (let i = 0; i < 4; i++)
        if (jet[i] > 0.1 && res.o[i].fl) {
          const X = Math.min(W - 26, Math.max(24, mx[i] + 2)),
            Y = st - high(i) - 46;
          (coat ? Cast.bucket : Cast.bucketL)(o, X - 9, Y, 0.95);
          label(o, '' + res.o[i].fl, X + 13, Y + 6, 19, '#fff');
          label(o, res.o[i].fl > 1 ? 'buckets' : 'bucket', X, Y + 21, 12.5, '#d5f4ff', 700);
        }
    if (hold >= 0.24) notch(o, cx, cy + 74 * cs);
  }
  function label(o, s, x, y, z, col, w = 800) {
    o.font = w + ' ' + z + 'px ui-rounded,"SF Pro Rounded",system-ui,"Segoe UI",Roboto,sans-serif';
    o.textAlign = 'center';
    o.lineJoin = 'round';
    o.lineWidth = z * 0.28;
    o.strokeStyle = 'rgba(9,15,46,.85)';
    o.strokeText(s, x, y);
    o.fillStyle = col;
    o.fillText(s, x, y);
  }
  /* a price tag: an arrow up and the coins, or an arrow back when the next touch undoes it. on: 1 to buy, 0 to undo, -1 nothing */
  function price(o, x, y, n, on, spade) {
    if (on < 0) return;
    const poor = on && lev().b - money() < n;
    const w = on ? 24 + n * 12 : 62;
    o.save();
    if (poor) o.globalAlpha = 0.38;
    o.fillStyle = on ? '#fff8e8' : '#ffd9a0';
    o.beginPath();
    o.arc(x - w / 2 + 10, y, 10, 1.57, 4.71);
    o.arc(x + w / 2 - 10, y, 10, 4.71, 7.85);
    o.closePath();
    o.fill();
    o.fillStyle = o.strokeStyle = '#1b1830';
    const X = x - w / 2 + 11;
    o.lineWidth = 2.6;
    o.lineCap = 'round';
    o.beginPath();
    if (on && spade) Cast.spade(o, X + 1, y + 7, 0.34, 0.5);
    else if (on) {
      o.moveTo(X, y + 5);
      o.lineTo(X, y - 4);
      o.moveTo(X - 4, y - 1);
      o.lineTo(X, y - 5);
      o.lineTo(X + 4, y - 1);
      o.stroke();
    }
    if (on) {
      for (let i = 0; i < n; i++) Cast.coin(o, x - w / 2 + 25 + i * 12, y, 0.56);
    } else {
      o.arc(X, y + 0.5, 4.6, -2.4, 2.2);
      o.stroke();
      o.beginPath();
      o.moveTo(X - 7, y - 4.5);
      o.lineTo(X - 1.5, y - 5.5);
      o.lineTo(X - 3.5, y);
      o.closePath();
      o.fill();
      o.font = '800 13px ui-rounded,system-ui,sans-serif';
      o.textAlign = 'left';
      o.fillText('undo', X + 9, y + 4.5);
    }
    o.restore();
  }
  function undoBtn(o) {
    const [x, y] = undoAt();
    o.fillStyle = '#ffd9a0';
    o.beginPath();
    o.arc(x, y, 24, 0, 7);
    o.fill();
    o.strokeStyle = o.fillStyle = '#1b1830';
    o.lineWidth = 3;
    o.lineCap = 'round';
    o.beginPath();
    o.arc(x, y - 6, 7, -2.5, 2.1);
    o.stroke();
    o.beginPath();
    o.moveTo(x - 11, y - 13);
    o.lineTo(x - 2, y - 14.5);
    o.lineTo(x - 5, y - 6);
    o.closePath();
    o.fill();
    o.font = '800 13px ui-rounded,system-ui,sans-serif';
    o.textAlign = 'center';
    o.fillText('undo', x, y + 15);
  }
  function tray(o, l) {
    const c = money(),
      n = Math.max(l.b, c),
      y = L.tray + 28;
    for (let i = 0; i < Math.min(n, l.b + 2); i++) {
      const x = 30 + i * 34;
      if (i >= l.b) {
        o.save();
        o.strokeStyle = '#ff7a6a';
        o.lineWidth = 2.5;
        o.setLineDash([4, 4]);
        o.beginPath();
        o.arc(x, y, 12, 0, 7);
        o.stroke();
        o.restore();
        label(o, '?', x, y + 6, 17, '#ff9a8a');
      } else {
        o.fillStyle = 'rgba(8,12,40,.55)';
        o.beginPath();
        o.arc(x, y, 13.5, 0, 7);
        o.fill();
        if (i >= c) Cast.coin(o, x, y, 1.08);
      }
    }
    if (c > l.b) label(o, 'too many!', Math.min(L.W - 104, 30 + (l.b + 0.5) * 34), y - 20, 14, '#ff9a8a', 800);
  }
  /* the storms on offer, under the cloud while the thumb holds */
  function notch(o, x, y) {
    const st = storms();
    st.forEach((k, i) => {
      const X = x + (i - (st.length - 1) / 2) * 62,
        on = i <= pick,
        z = i == pick ? 1.15 : 0.8;
      o.save();
      o.translate(X, y);
      o.scale(z, z);
      o.fillStyle = on ? ['#9fe8ff', '#5fb8ff', '#ff8a5a'][k] : 'rgba(12,16,50,.7)';
      o.strokeStyle = '#fffa';
      o.lineWidth = 1.5;
      for (let d = 0; d <= k; d++) {
        const a = (d - k / 2) * 13;
        o.beginPath();
        o.moveTo(a, -10);
        o.bezierCurveTo(a + 8, 1, a + 6, 8, a, 8);
        o.bezierCurveTo(a - 6, 8, a - 8, 1, a, -10);
        o.fill();
        o.stroke();
      }
      o.restore();
    });
    label(o, R.STORM[st[pick]].name + ' storm', x, y + 38, 23, st[pick] > 1 ? '#ffb08a' : '#fff', 900);
  }

  /* the street, of glass (real 0) or of brick (real 1) */
  function street(real) {
    const { W, H, st, hx, u } = L,
      a = new Art(W, H, App.D, 5 + lv),
      c = a.c,
      l = lev();
    if (real) {
      a.sky(
        st + 10,
        ['#101636', '#1f2c62', '#4b5195', '#a9709a', '#f0a07c', '#f9c47c'],
        ['#6f83cf', '#ffcf9a', '#16204a', '#c98aa8']
      );
      a.hill(st - 74, 12, '#4d4a86', ['#6d66a8', '#33346c'], 1 + lv * 0.3);
      a.hill(st - 42, 10, '#353869', ['#575394', '#24274f'], 1.7 + lv * 0.2);
      for (const x of [0.02, 0.46, 0.7]) a.tree(W * x, st - 6, 1.15 * u, ['#3a8a78', '#1c4a5a']);
      a.soil(
        st + 4,
        H,
        ['#74464c', '#5f3b4e', '#4b304c', '#3a2742', '#2b1f3a'],
        ['#9a6456', '#b97c60', '#80506a', '#5f3f5c', '#4a3454']
      );
      a.roots(W * 0.46, st + 6, 1, '#3a2335');
      a.bone(W * 0.3, H - 70, 0.9, 0.4);
      a.teapot(W * 0.8, H - 60, 0.9);
    } else {
      const q = [
        ['#090f2e', '#0d1d4a', '#123469', '#123a6c', '#0a1638'],
        ['#071d2c', '#0b3348', '#125a68', '#125a6c', '#082433'],
        ['#090f2e', '#0d1d4a', '#123469', '#123a6c', '#0a1638'],
        ['#160d33', '#291a58', '#45307e', '#3a2a78', '#160f38'],
        ['#07202a', '#0c3a44', '#14625e', '#125c64', '#07242c']
      ][lv];
      a.glassSky(st, q);
      a.glassSoil(st, H, q);
    }
    landmark(a, W * [0.788, 0.318, 0.788, 0.785, 0.318][lv], st - (real ? 6 : 0), u * [1, 0.95, 1, 0.82, 1][lv], real);
    for (let i = 0; i < 4; i++) {
      const o = HOUSE[(i + lv) % 4],
        w = 46 * u,
        h = (24 + l.q[i] * 9.5) * u;
      real ? a.house(hx[i], st - 7, w, h, o) : a.glassHouse(hx[i], st, w, h, o);
    }
    if (real) {
      a.poly([
        [-5, st - 8],
        [W + 5, st - 8],
        [W + 5, st + 5],
        [-5, st + 5]
      ]).fill(a.lin(0, st - 8, 0, st + 5, '#6f6a9c', '#3a3560'));
      a.in(() => {
        a.dabs(0, st - 8, W, 13, ['#a29bcc', '#3f3b68'], 130, 14, 0, 0.3, 2);
        for (const x of hx) a.glow(x, st - 4, 26, '#ffb347', 0.7);
      });
      a.grain(0.24);
    }
    /* which way the water goes */
    label(c, 'works', W - 25, st + 34, 13.5, real ? '#ffe9c8' : '#a8e8ff', 700);
    c.strokeStyle = real ? '#ffe9c8' : '#a8e8ff';
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(W - 38, st + 45);
    c.lineTo(W - 12, st + 45);
    c.moveTo(W - 18, st + 40);
    c.lineTo(W - 12, st + 45);
    c.lineTo(W - 18, st + 50);
    c.stroke();
    a.sign(10, L.top + 18, l.n);
    return a.cv;
  }
  /* each street has its own landmark behind the houses: a water tower, a church, a windmill on its hill, a lighthouse */
  function landmark(a, x, st, u, real) {
    const c = a.c,
      k = [0, 1, 0, 2, 3][lv],
      P = (pts, col, al = 1) => {
        a.poly(
          pts.map(([p, q]) => [x + p * u, st - q * u]),
          real ? 0.7 : 0
        );
        if (real) {
          a.fill(col);
          a.in(() => a.dabs(x - 50 * u, st - 150 * u, 100 * u, 150 * u, ['#fff', '#1b1830', col], 40, 16, 1.2, 0.1, 5));
        } else {
          c.save();
          c.globalCompositeOperation = 'lighter';
          c.globalAlpha = 0.16 * al;
          a.fill(col);
          c.globalAlpha = 0.6;
          a.line(col, 1.7);
          c.globalAlpha = 0.18;
          a.line(col, 5);
          c.restore();
        }
      },
      dot = (p, q, r, col) => {
        c.beginPath();
        c.arc(x + p * u, st - q * u, r * u, 0, 7);
        if (real) a.fill(col);
        else a.line(col, 1.6);
      };
    if (k == 0) {
      P(
        [
          [-20, 0],
          [-16, 0],
          [-11, 68],
          [-15, 68]
        ],
        '#4a4a78'
      );
      P(
        [
          [20, 0],
          [16, 0],
          [11, 68],
          [15, 68]
        ],
        '#4a4a78'
      );
      P(
        [
          [-2, 0],
          [2, 0],
          [2, 68],
          [-2, 68]
        ],
        '#5b5b8c'
      );
      P(
        [
          [-24, 66],
          [24, 66],
          [26, 104],
          [-26, 104]
        ],
        '#d9776a'
      );
      P(
        [
          [-28, 103],
          [28, 103],
          [0, 124]
        ],
        '#8a3a4c'
      );
      if (real) {
        c.fillStyle = '#ffeccb';
        c.font = '800 13px system-ui';
        c.textAlign = 'center';
        c.fillText('H₂O', x, st - 80 * u);
      }
    }
    if (k == 1) {
      P(
        [
          [-34, 0],
          [14, 0],
          [14, 44],
          [-10, 62],
          [-34, 44]
        ],
        '#8f8ab8'
      );
      P(
        [
          [8, 0],
          [34, 0],
          [34, 78],
          [8, 78]
        ],
        '#a5a0cc'
      );
      P(
        [
          [4, 77],
          [38, 77],
          [21, 128]
        ],
        '#4a6fa5'
      );
      dot(21, 60, 6, '#ffe08a');
      if (real) {
        a.glow(x + 21 * u, st - 60 * u, 26, '#ffb347', 0.6);
        for (const p of [-24, -8]) {
          c.fillStyle = '#ffce7a';
          c.fillRect(x + p * u, st - 32 * u, 7 * u, 14 * u);
        }
      }
    }
    if (k == 2) {
      P(
        [
          [-120, 0],
          [-70, 26],
          [-20, 44],
          [20, 45],
          [70, 27],
          [120, 0]
        ],
        real ? '#2f6a5c' : '#5fd8a0',
        0.5
      );
      P(
        [
          [-15, 42],
          [15, 42],
          [9, 98],
          [-9, 98]
        ],
        '#efe3cf'
      );
      P(
        [
          [-12, 96],
          [12, 96],
          [0, 114]
        ],
        '#b8515a'
      );
      c.save();
      c.translate(x, st - 98 * u);
      c.rotate(0.5);
      for (let i = 0; i < 4; i++) {
        c.rotate(1.5708);
        c.beginPath();
        c.rect(-1.5 * u, 0, 3 * u, 38 * u);
        c.fillStyle = real ? '#5a3a3a' : '#bff6ff';
        c.fill();
        c.beginPath();
        c.rect(1.5 * u, 9 * u, 9 * u, 28 * u);
        c.fillStyle = real ? 'rgba(255,240,214,.9)' : 'rgba(150,230,255,.35)';
        c.fill();
      }
      c.restore();
      dot(0, 98, 4, '#ffd166');
    }
    if (k == 3) {
      const w = p => 15 - p * 0.055;
      for (let i = 0; i < 5; i++)
        P(
          [
            [-w(i * 19), i * 19],
            [w(i * 19), i * 19],
            [w(i * 19 + 19), i * 19 + 19],
            [-w(i * 19 + 19), i * 19 + 19]
          ],
          i % 2 ? '#fff3e0' : '#e8485a'
        );
      P(
        [
          [-8, 95],
          [8, 95],
          [8, 110],
          [-8, 110]
        ],
        '#ffe08a'
      );
      P(
        [
          [-11, 109],
          [11, 109],
          [0, 121]
        ],
        '#3b3a68'
      );
      if (real) {
        a.glow(x, st - 102 * u, 60, '#ffdf8a', 0.9);
        c.save();
        c.globalCompositeOperation = 'screen';
        for (const d of [-1, 1]) {
          const g = c.createLinearGradient(x, 0, x + d * 170, 0);
          g.addColorStop(0, 'rgba(255,224,140,.55)');
          g.addColorStop(1, 'rgba(255,224,140,0)');
          c.fillStyle = g;
          c.beginPath();
          c.moveTo(x, st - 103 * u);
          c.lineTo(x + d * 170, st - 140 * u);
          c.lineTo(x + d * 170, st - 82 * u);
          c.fill();
        }
        c.restore();
      }
    }
  }
  T.label = label;
  T.HOUSE = HOUSE;
  return T;
})();
