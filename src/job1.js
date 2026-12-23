/* job1.js: make a storm (stars 1 to 3). The real town in cut: roofs, pipes, a tank with a standpipe, a pump, the works, the river with Queenie. */
App.scenes[1] = (() => {
  let s,
    L,
    pi = {},
    wT,
    wT2,
    wR,
    wP,
    sp,
    hold = -1,
    pow = 0,
    mood = 0,
    sq = 0,
    queue = 0,
    pre = 0,
    rain = 0,
    flow = 0,
    q = 0,
    spill = 0,
    flash = 0,
    scoop = 0,
    dugK = 0,
    wheel = 0,
    fx,
    fy,
    fdir = 1,
    fhop = 0,
    sad = 0,
    call = null,
    off = 0,
    cheer = 0,
    spadeK = 0,
    pct = 0,
    fin = -1,
    away = 0,
    owed = [],
    oh = 0,
    digAt = null;
  const T = {
    enter() {
      s = R.storm.fresh(s && s.x2);
      hold = -1;
      pow = mood = sq = queue = pre = rain = q = spill = flash = scoop = 0;
      dugK = s.x2 ? 1 : 0;
      sad = 0;
      if (App.goal() == 2) App.phase = s.x2 ? 1 : 0;
      fx = null;
      fin = -1;
      away = 0;
      owed = [];
      oh = 0;
    },
    /* the finish plays the same town once more: the big storm, with two tanks */
    finale() {
      T.enter();
      s = R.storm.fresh(true);
      dugK = 1;
      scoop = 4;
      fin = 0;
      s.next = 10;
      pre = 0.3;
      mood = 1;
      pow = 10;
      rain = 1;
      Sound.loop('rain', 0.4);
    },
    get fin() {
      return fin;
    },
    get L() {
      return L;
    },
    state: () => ({ x2: s.x2 }),
    busy: () => R.storm.busy(s) || rain > 0.02 || hold >= 0,
    showing: () => s.st > 0 || pre > 0 || rain > 0.3,
    lesson() {
      cheer = 2;
    },
    lay() {
      const { W, H } = App,
        top = App.top(),
        st = Math.max(top + 158, H * 0.415),
        rv = H * 0.815,
        room = rv - st,
        th = Math.min(132, room * 0.47),
        tb = rv - Math.min(36, room * 0.13),
        tt = tb - th,
        tw = Math.min(104, W * 0.272),
        tx = W * 0.4,
        u = Math.min(1.25, (W / 375) * Math.max(1, Math.min(1.15, H / 700)));
      L = {
        W,
        H,
        u,
        st,
        rv,
        tw,
        th,
        tx,
        tt,
        tb,
        ex: tx - tw - 5,
        X: tx + tw * 0.6,
        lip: tt + 20,
        hx: [W * 0.105, W * 0.27, W * 0.435],
        px: W * 0.795,
        py: tb - 20,
        wx: W * 0.805,
        ww: W * 0.165,
        cx: W * 0.4,
        cy: top + 76,
        cs: Math.min(1.05, u),
        pole: W * 0.73,
        dad: W * 0.6,
        dog: W * 0.672,
        in: tx + 17
      };
      const cy = st + room * 0.17;
      pi = {
        d: L.hx.map((x, i) =>
          G.path([
            [x, st - 2],
            [x, cy + i * 7 + 6]
          ])
        ),
        m: G.path(
          [
            [-20, cy - 4],
            [L.hx[2] - 6, cy + 18],
            [L.in, cy + 22],
            [L.in, tt + 12]
          ],
          20
        ),
        s: G.path(
          [
            [tx + tw - 5, L.py],
            [L.px, L.py],
            [L.px, st + 14],
            [L.wx + 14, st + 14]
          ],
          18
        ),
        o: G.path([
          [W * 0.945, st + 20],
          [W * 0.945, rv + 12]
        ]),
        w: G.path([
          [L.X, L.lip],
          [L.X, rv + 9]
        ]),
        l: G.path([
          [tx - 14, tb - 15],
          [tx + 8, tb - 15]
        ])
      };
      wT = new Wave(24, 0, 0.8);
      wT2 = new Wave(20, 0, 0.8);
      wR = new Wave(48, rv, 1.7);
      wP = new Wave(10, st - 4, 0.5);
      sp = new Spray();
      if (fx == null) {
        fx = W * 0.34;
        fy = rv + (H - rv) * 0.55;
      }
    },
    paint() {
      const { W, H, st, rv, u } = L,
        a = new Art(W, H, App.D),
        c = a.c,
        foot = st - 13;
      a.sky(
        st + 10,
        ['#101636', '#1f2c62', '#4b5195', '#a9709a', '#f0a07c', '#f9c47c'],
        ['#6f83cf', '#ffcf9a', '#16204a', '#c98aa8']
      );
      a.glow(W * 0.9, st - 26, 180, '#ffb066', 0.5);
      a.hill(st - 74, 12, '#4d4a86', ['#6d66a8', '#33346c'], 1);
      a.hill(st - 42, 10, '#353869', ['#575394', '#24274f'], 1.7);
      for (let i = 0; i < 11; i++) {
        const x = W * 0.5 + i * 9.5 + a.r(5),
          y = st - 50 - a.r(14);
        a.rect(x, y, 9, 44).fill('#24274f');
        a.poly([
          [x - 2, y],
          [x + 11, y],
          [x + 4.5, y - 7]
        ]).fill('#1b1e42');
        for (let k = 0; k < 3; k++)
          if (a.r() > 0.45) {
            c.fillStyle = '#ffce7a';
            c.fillRect(x + 2 + (k % 2) * 3.5, y + 5 + k * 8, 2.2, 3);
          }
      }
      a.tree(W * 0.5, foot + 2, 1.25 * u, ['#3a8a78', '#1c4a5a']);
      a.tree(W * 0.985, foot + 2, 1.5 * u, ['#2f7f78', '#1a3f52']);
      a.tree(1, foot + 2, 1.1 * u, ['#3a8a78', '#1d4d5c']);
      /* the works: a brick house behind its pool */
      a.house(W * 0.86, foot + 2, 46 * u, 40 * u, {
        wall: '#a9b6d6',
        wall2: '#7c88b4',
        roof: '#2f4a7a',
        roofHi: '#4a6fa5',
        door: '#ffb347',
        lit: 3,
        doorR: 1
      });
      a.house(L.hx[0], foot, 52 * u, 58 * u, {
        wall: '#e8695a',
        wall2: '#c44c50',
        roof: '#3b3a68',
        roofHi: '#5f5b9c',
        door: '#2f7f78',
        lit: 5
      });
      a.house(L.hx[2], foot, 54 * u, 54 * u, {
        wall: '#f3c66a',
        wall2: '#d99a45',
        roof: '#8a3a4c',
        roofHi: '#c25a5e',
        door: '#3b3a68',
        lit: 7,
        doorR: 1
      });
      a.house(L.hx[1], foot, 56 * u, 76 * u, {
        wall: '#7fc1b4',
        wall2: '#4f9a98',
        roof: '#5b3a68',
        roofHi: '#8a5a94',
        door: '#e8695a',
        lit: 6,
        cat: 1
      });
      a.lamp(L.dad - 46 * u, foot + 2, 48 * u);
      /* the pole that feeds the pump */
      c.strokeStyle = '#2a2140';
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(L.pole, foot + 4);
      c.lineTo(L.pole, st - 92 * u);
      c.stroke();
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(L.pole - 11, st - 84 * u);
      c.lineTo(L.pole + 11, st - 84 * u);
      c.stroke();
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(L.pole + 11, st - 84 * u);
      c.quadraticCurveTo(W * 0.9, st - 70 * u, W + 10, st - 96 * u);
      c.stroke();
      /* wet pavement with the light of the windows in it */
      a.poly([
        [-5, foot - 1],
        [W + 5, foot - 1],
        [W + 5, st + 4],
        [-5, st + 4]
      ]).fill(a.lin(0, foot, 0, st + 4, '#6f6a9c', '#4b4876'));
      a.in(() => {
        a.dabs(0, foot, W, 17, ['#a29bcc', '#3f3b68', '#7a74a8'], 160, 16, 0, 0.3, 2.4);
        for (const [x, w] of [
          [L.hx[0] + 8, 16],
          [L.hx[1] + 14, 20],
          [L.hx[2] - 8, 26],
          [L.dad - 12, 30],
          [W * 0.87, 18]
        ]) {
          a.glow(x, foot + 3, w * 1.5, '#ffb347', 0.75);
          c.fillStyle = 'rgba(255,214,130,.35)';
          for (let i = 0; i < 5; i++) c.fillRect(x - w * 0.3 + a.r(-4, 4), foot + 1 + i * 3, w * 0.6 * a.r(0.6, 1.2), 1.3);
        }
      });
      a.poly([
        [-5, st + 1],
        [W + 5, st + 1],
        [W + 5, st + 5],
        [-5, st + 5]
      ]).fill('#2f2a50');
      a.soil(
        st + 4,
        H,
        ['#74464c', '#5f3b4e', '#4b304c', '#3a2742', '#2b1f3a'],
        ['#9a6456', '#b97c60', '#80506a', '#5f3f5c', '#4a3454']
      );
      a.roots(4, st + 6, 1, '#3a2335');
      a.roots(W * 0.5, st + 6, 1.1, '#3a2335');
      ruin(a, W * 0.15, L.tt - 26 * u, 0.92 * u);
      a.boot(W * 0.91 - 20, st + (rv - st) * 0.47, 0.9);
      a.teapot(W * 0.62, st + (rv - st) * 0.3, 0.9, 0.4);
      c.strokeStyle = '#1b1830';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(L.pole, st + 4);
      c.bezierCurveTo(L.pole - 4, st + 60, L.px - 40, L.py - 60, L.px - 12, L.py - 16);
      c.stroke();
      /* the bed of the river */
      a.poly([
        [-5, rv - 5],
        [W + 5, rv - 5],
        [W + 5, H + 5],
        [-5, H + 5]
      ]).fill(a.lin(0, rv, 0, H, '#28506e', '#0f2a48'));
      a.dabs(0, rv, W, H - rv, ['#3f7a92', '#143a55', '#5b9aa4'], 120, 40, 0.02, 0.12, 8);
      const bed = [
        [-20, H + 20],
        [-20, H - 14]
      ];
      for (let x = 0; x <= W + 20; x += 24) bed.push([x, H - 14 + Math.sin(x * 0.05) * 5 + a.r(-3, 3)]);
      bed.push([W + 20, H + 20]);
      a.shape(bed).fill('#2f3a58');
      for (let i = 0; i < 26; i++) a.stone(a.r(W), H - 8 + a.r(-6, 6), a.r(3, 9), a.pick(['#7a86a8', '#b08a86', '#56648c']));
      for (const x of [0.05, 0.08, 0.7, 0.74, 0.78]) {
        c.strokeStyle = a.pick(['#2f8f7a', '#3fae8a']);
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(W * x, H - 6);
        c.quadraticCurveTo(W * x + 8, H - 26, W * x - 2, H - 40 - a.r(16));
        c.stroke();
      }
      if (!s.x2) sketch(a);
      a.grain(0.24);
      G.paint('a', a.cv);
    },
    down(x, y) {
      if (Math.abs(x - L.cx) < 100 * L.cs && Math.abs(y - L.cy) < 62 * L.cs && !(s.st > 0 || pre > 0)) {
        hold = 0;
        pow = 0;
        queue = 0;
        Sound.loop('pipe', 0);
        return;
      }
      if (App.got[1] && x > L.ex - 6 && x < L.ex + L.tw + 6 && y > L.tt - 14 && y < L.tb + 14) {
        if (!s.x2) {
          digAt = [x, y];
          return dig(x, y);
        }
        if (y < L.tt + 34) return fillIn();
      }
      if (App.got[2] && Math.abs(x - L.pole) < 28 && y > L.st - 104 * L.u && y < L.st + 8) {
        s.pump = !s.pump;
        Sound.play('lid');
        App.tag('pole', L.pole, L.st - 90 * L.u, s.pump ? 'Pump on! ' : 'Pump off! ');
        return;
      }
      if (y > L.rv - 6) {
        wR.poke(x / L.W, 9, 2);
        for (let i = 0; i < 6; i++) sp.add(x, L.rv, Math.random() * 120 - 60, -120 - Math.random() * 90, 5, s.dirt, 1.2);
        if (Math.hypot(x - fx, y - fy) < 40) {
          Sound.play('fish');
          fhop = 1;
          App.tag('fish', fx, fy - 10);
        } else {
          call = x;
          Sound.play('drop');
        }
        return;
      }
      const p = near(x, y);
      if (p) {
        Sound.play('tap');
        App.tag(p.id, p.x, p.y);
      }
    },
    /* a finger that scrubs digs too */
    move(x, y) {
      if (digAt && Math.hypot(x - digAt[0], y - digAt[1]) > 36) {
        digAt = [x, y];
        dig(x, y);
      }
    },
    up(x, y, cancel) {
      digAt = null;
      if (hold < 0) return;
      const r = Math.max(1, Math.min(10, Math.floor(pow)));
      hold = -1;
      if (!cancel) queue = r;
    },
    demo() {
      if (s.st > 0 || pre > 0 || queue || rain > 0.1) return null;
      const k = App.goal();
      if (k == 2 && !s.x2) return R.storm.canDig(s) ? { k: 'tap', pts: [[L.ex + L.tw / 2, L.tt + L.th / 2]] } : null;
      return k < 0 ? null : { k: 'hold', pts: [[L.cx + 8, L.cy + 26 * L.cs]] };
    },
    parts() {
      const { W, st, u } = L,
        a = [
          ['cloud', L.cx, L.cy],
          ['houses', L.hx[1], st - 44 * u],
          ['small', L.hx[0], st + 26],
          ['bigp', L.hx[1], st + (L.rv - st) * 0.2],
          ['tank', L.tx + 22, L.tt + L.th * 0.6],
          ['door', L.X, L.lip + 4],
          ['spill', L.X, L.tb + 14],
          ['pump', L.px, L.py],
          ['toworks', L.px, st + (L.rv - st) * 0.36],
          ['pole', L.pole, st - 84 * u],
          ['works', L.wx + L.ww / 2, st + 2],
          ['clean', W * 0.945, st + (L.rv - st) * 0.6],
          ['fish', fx, fy]
        ];
      if (s.x2) a.push(['tank2', L.ex + L.tw / 2, L.tt + L.th * 0.6]);
      return a.map(([id, x, y]) => ({ id, x, y }));
    },
    step,
    draw
  };
  function near(x, y) {
    let b = null,
      d = 30;
    for (const p of T.parts()) {
      const q = Math.hypot(p.x - x, p.y - y);
      if (q < d) {
        d = q;
        b = p;
      }
    }
    if (!b && x > L.tx && x < L.tx + L.tw && y > L.tt && y < L.tb) b = { id: 'tank', x: L.tx + L.tw / 2, y: L.tt };
    if (!b && s.x2 && x > L.ex && x < L.ex + L.tw && y > L.tt && y < L.tb) b = { id: 'tank2', x: L.ex + L.tw / 2, y: L.tt };
    if (y > L.st - 62 && y < L.st + 6) {
      if (Math.abs(x - L.dad) < 17) b = { id: 'dad', x: L.dad, y: L.st - 50 };
      else if (Math.abs(x - L.dog) < 17) b = { id: 'dog', x: L.dog, y: L.st - 24 };
    }
    if (!b && Math.hypot(x - L.W * 0.15, (y - L.tt + 24) * 1.6) < 48) b = { id: 'dino', x: L.W * 0.15, y: L.tt - 30 };
    return b;
  }
  /* Dad's chalk sketch of the second tank */
  function sketch(a) {
    const c = a.c,
      x = L.ex + 6,
      y = L.tt + 8,
      w = L.tw - 12,
      h = L.th - 14;
    c.save();
    c.strokeStyle = 'rgba(255,240,214,.8)';
    for (let k = 0; k < 2; k++) {
      c.lineWidth = 2.2 - k;
      for (const [p, q] of [
        [
          [x, y],
          [x + w, y]
        ],
        [
          [x + w, y],
          [x + w, y + h]
        ],
        [
          [x + w, y + h],
          [x, y + h]
        ],
        [
          [x, y + h],
          [x, y]
        ]
      ]) {
        c.beginPath();
        c.moveTo(p[0] + a.r(-3, 3), p[1] + a.r(-3, 3));
        c.quadraticCurveTo((p[0] + q[0]) / 2 + a.r(-3, 3), (p[1] + q[1]) / 2 + a.r(-3, 3), q[0] + a.r(-3, 3), q[1] + a.r(-3, 3));
        c.stroke();
      }
    }
    c.lineWidth = 1.2;
    c.globalAlpha = 0.5;
    for (let i = 1; i < 7; i++) {
      c.beginPath();
      c.moveTo(x + 5, y + (h * i) / 7 + 6);
      c.lineTo(x + 5 + w * 0.16, y + (h * i) / 7 - 4);
      c.stroke();
    }
    c.globalAlpha = 0.8;
    c.lineWidth = 2;
    c.beginPath();
    for (let i = 0; i <= 12; i++) c.lineTo(x + w * (0.2 + i * 0.06), y + h * 0.34 + Math.sin(i * 1.5) * 3);
    c.stroke();
    c.restore();
  }
  /* a dinosaur in the soil. One leg bone is missing: the dog has it */
  function ruin(a, x, y, k) {
    const c = a.c,
      B = '#dccdb2';
    a.dino(x - 24 * k, y - 4 * k, 0.62 * k, B);
    c.save();
    c.translate(x, y);
    c.scale(k, k);
    c.strokeStyle = B;
    c.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      c.lineWidth = 4.4 - i * 0.4;
      const q = 2 + i * 6.4;
      c.beginPath();
      c.arc(q, -8 + Math.sin(i * 0.5) * 3 + i * 1.1, 0.9, 0, 7);
      c.stroke();
    }
    c.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      c.moveTo(6 + i * 6.4, -5);
      c.quadraticCurveTo(2 + i * 6.4, 6, 9 + i * 6.4, 9 - i);
      c.stroke();
    }
    c.restore();
    a.bone(x + 31 * k, y + 10 * k, 0.55 * k, 1.35, B);
    c.save();
    c.strokeStyle = 'rgba(220,205,178,.6)';
    c.lineWidth = 1.3;
    c.setLineDash([2, 3]);
    c.beginPath();
    c.ellipse(x + 8 * k, y + 19 * k, 4 * k, 9 * k, -0.3, 0, 7);
    c.stroke();
    c.restore();
  }

  function dig(x, y) {
    if (scoop >= 4) return;
    scoop++;
    spadeK = 1;
    Sound.play('dig');
    App.burst(x, y, 12, ['#9a6456', '#b97c60', '#5f3b4e', '#7a4a4c']);
    if (scoop >= 4) tryDug();
    else App.say(['', 'Dig! 3 more scoops.', 'Dig! 2 more scoops.', 'One more scoop!'][scoop]);
  }
  function tryDug() {
    if (scoop >= 4 && !s.x2 && R.storm.canDig(s)) {
      s.x2 = true;
      Sound.play('grow', 1);
      App.burst(L.ex + L.tw / 2, L.tt + L.th / 2, 24);
      T.paint();
      if (App.goal() == 2) App.next(1);
      else App.say();
    }
  }
  function fillIn() {
    if (!R.storm.canDig(s)) {
      App.tag('tank2', L.ex + L.tw / 2, L.tt, 'Wait until the tank is empty. ');
      return;
    }
    s.x2 = false;
    scoop = 0;
    Sound.play('dig');
    App.burst(L.ex + L.tw / 2, L.tt + 20, 20, ['#9a6456', '#b97c60', '#5f3b4e']);
    T.paint();
    if (App.goal() == 2) App.next(0);
  }

  function step(dt) {
    const { W, tx, tw, tt, tb, st, rv, X, lip } = L;
    if (fin >= 0) {
      fin += dt;
      if (fin > 3) cheer = 0.5;
      if (fin > 7.6) away += dt;
    }
    /* the thumb on the cloud */
    if (hold >= 0) {
      hold += dt;
      const p = Math.min(10.99, 1 + hold / 0.19);
      if (Math.floor(p) != Math.floor(pow)) Sound.play('swell', Math.floor(p));
      pow = p;
    } else if (!queue && !pre && s.st <= 0) pow = Math.max(0, pow - dt * 14);
    const want = hold >= 0 || queue || pre > 0 ? (pow - 1) / 9 : s.st > 0 ? (s.rr - 1) / 9 : 0;
    mood += (want - mood) * Math.min(1, dt * (want > mood ? 14 : 2.5));
    sq += ((hold >= 0 ? 1 : 0) - sq) * Math.min(1, dt * 12);
    if (queue && hold < 0 && R.storm.canStart(s)) {
      pre = 0.5;
      pow = queue;
      s.next = queue;
      queue = 0;
      App.shut();
      Sound.loop('rain', s.next / 26);
      if (s.next > 8) {
        Sound.play('thunder');
        flash = 1;
      }
    }
    if (pre > 0) {
      pre -= dt;
      if (pre <= 0) R.storm.start(s, s.next, App.goal());
    }
    const wet = s.st > 0 ? s.rr : pre > 0 ? s.next : 0;
    rain += (wet / 10 - rain) * Math.min(1, dt * (wet ? 5 : 3));
    q += ((s.st > 0 ? s.rr / 10 : 0) - q) * Math.min(1, dt * 3.4);
    flash = Math.max(0, flash - dt * 2.6);
    if (s.st > 0 && s.rr > 8 && Math.random() < dt * 0.35) flash = 0.8;
    /* game time runs 4 times real time in the rain and 20 times after it, so that nobody waits */
    if (R.storm.busy(s)) {
      const r = R.storm.play(
        s,
        dt * (s.st > 0 ? 4 : queue ? 40 : 20),
        fin >= 0 ? R.JOB_OF : App.got.map((g, i) => g || owed.includes(i))
      );
      if (r.spill) {
        Sound.play('spill');
        if (!App.still) flash = Math.max(flash, 0.3);
      }
      for (const k of r.stars) owed.push(k);
      if (r.spill && fin < 0) {
        oh = 1;
        App.say('Oh no! Dirty water! Poor Queenie the fish!');
      }
      if (r.end) Sound.loop('rain', 0);
      if (r.miss && !oh) App.miss();
    }
    if (owed.length && s.st <= 0 && rain < 0.5) {
      for (const k of owed)
        k == 0 ? App.star(0, tx + tw / 2, tt + 30) : k == 1 ? App.star(1, X, rv + 24) : ((cheer = 3), App.star(2, fx, fy - 20));
      owed = [];
      oh = 0;
    } else if (oh && s.st <= 0) {
      oh = 0;
      if (!owed.length) App.say();
    }
    if (scoop >= 4 && !s.x2) tryDug();
    if (App.goal() == 2 && !App.carded()) App.next(s.x2 ? 1 : 0);
    dugK += ((s.x2 ? 1 : 0) - dugK) * Math.min(1, dt * 7);
    spadeK = Math.max(0, spadeK - dt * 3.4);
    cheer = Math.max(0, cheer - dt);
    const f = s.L / R.storm.cap(s),
      run = s.pump && s.L > 0 ? 1 : 0;
    pct = f;
    spill += ((s.spilling ? 1 : 0) - spill) * Math.min(1, dt * 7);
    off += (run - off) * Math.min(1, dt * 4);
    flow += dt * 150;
    wheel += dt * (run ? 7 : 0);
    const bot = tb - 5;
    wT.lv = wT2.lv = bot - (bot - lip) * f - spill * 3;
    if (q > 0.06) {
      wT.poke((L.in - tx) / tw, (Math.random() - 0.3) * (2 + q * 4), 1.4);
      if (Math.random() < q * 1.4)
        sp.add(
          L.in + Math.random() * 10 - 5,
          wT.lv - 2,
          Math.random() * 90 - 45,
          -40 - Math.random() * 90 * q,
          4 + Math.random() * 4,
          1,
          0.7
        );
    }
    if (spill > 0.4) {
      wR.poke(X / W, (Math.random() - 0.35) * 4, 2.4);
      if (Math.random() < 0.7)
        sp.add(
          X + Math.random() * 14 - 7,
          rv,
          Math.random() * 190 - 95,
          -80 - Math.random() * 130,
          5 + Math.random() * 5,
          0.85,
          1.4
        );
    }
    if (off > 0.3 && Math.random() < 0.3) {
      sp.add(W * 0.945, rv, Math.random() * 90 - 45, -40 - Math.random() * 60, 3 + Math.random() * 3, 0, 1);
      wR.poke(0.945, 1.2, 1.4);
    }
    if (rain > 0.05) {
      if (Math.random() < rain) wR.poke(Math.random(), rain * 1.6, 0.8);
      for (let i = 0; i < 2; i++)
        if (Math.random() < rain * 1.3) {
          const h = (Math.random() * 3) | 0;
          sp.add(
            L.hx[h] + (Math.random() - 0.5) * 60,
            st - (h == 1 ? 104 : 84) * L.u + Math.random() * 30,
            Math.random() * 90 - 45,
            -30 - Math.random() * 60,
            2.4 + Math.random() * 2.4,
            0.05,
            0.4
          );
        }
    }
    wT.step(dt);
    wT2.step(dt);
    wR.step(dt);
    wP.step(dt);
    sp.step(dt, p => {
      if (p.y > rv + 3 && p.vy > 0) return true;
      if (p.x > tx - 4 && p.x < tx + tw && p.y > wT.lv + 4 && p.y < tb && p.vy > 0) return true;
      if (p.m < 0.5 && p.y > st - 10 && p.y < st + 10 && p.vy > 0) {
        p.vy *= -0.25;
        p.vx *= 0.5;
        return p.a > 0.3;
      }
    });
    /* Queenie: swims, comes to a finger, flees dirty water */
    sad += ((s.dirt > 0.22 ? 1 : 0) - sad) * Math.min(1, dt * 3);
    const T2 = App.t,
      home = s.spilling || s.dirt > 0.3 ? W * 0.13 : call != null ? call : W * (0.36 + 0.2 * Math.sin(T2 * 0.31)),
      v = (home - fx) * Math.min(1, dt * (s.spilling ? 2.4 : 0.9));
    if (Math.abs(v) > dt * 5) fdir = v < 0 ? 1 : -1;
    fx += v;
    if (call != null && Math.abs(call - fx) < 14) {
      call = null;
      if (s.dirt < 0.2) fhop = 1;
    }
    const low = !$('card').hidden || (!$('end').hidden && L.H < 600);
    if (fhop > 0) {
      const b = fhop;
      fhop = Math.max(0, fhop - dt * 1.5);
      if ((b > 0.15 && fhop <= 0.15) || b == 1) {
        wR.poke(fx / W, 10, 2);
        for (let i = 0; i < 8; i++) sp.add(fx, rv, Math.random() * 160 - 80, -90 - Math.random() * 120, 5, s.dirt, 1.2);
      }
    }
    fy = rv + (L.H - rv) * (low ? 0.3 : 0.52 + sad * 0.16) + Math.sin(T2 * 1.3) * 4 - Math.sin(fhop * 3.14) * 74;
  }

  function draw(o) {
    const { W, H, st, rv, tx, tw, tt, tb, th, ex, X, lip, u, cx, cy, cs } = L,
      t = App.t,
      B = R.storm;
    const sh = App.still || hold < 0 || mood < 0.8 ? 0 : (mood - 0.8) * 14,
      qx = Math.sin(t * 71) * sh,
      qy = Math.cos(t * 63) * sh;
    o.save();
    o.translate(qx, qy);
    G.begin({ t, cam: [qx, qy, 1], dark: 0.06 + rain * 0.42 + mood * 0.22, flash: App.still ? 0 : flash * 0.6 });
    const run = q > 0.02 ? 1 : 0,
      big = run ? 0.1 + q * 0.78 : 0;
    for (const p of pi.d) G.pipe({ path: p, r: 8, fill: run ? 0.2 + q * 0.7 : 0, flow });
    G.pipe({ path: pi.o, r: 8, fill: off * 0.5, flow, dirt: 0 });
    G.pipe({ path: pi.m, r: 14, fill: big, flow });
    G.pipe({ path: pi.s, r: 9, fill: off * 0.85, flow: flow * 0.6 });
    G.box({
      x: 0,
      y: rv,
      w: W,
      h: H - rv,
      wave: wR,
      kind: 2,
      flow: t * 12,
      plume: [X, rv + 16, Math.min(1, s.dirt * 1.8)],
      spread: 0.1 + s.ext * 0.9
    });
    if (dugK > 0.01) {
      const g = App.ease(dugK);
      G.box({ x: ex, y: tb - th * g, w: tw, h: th * g, wave: wT2, dirt: 1, flow: t * 6, empty: s.L < 0.5 });
    }
    G.box({
      x: tx,
      y: tt,
      w: tw,
      h: th,
      wave: wT,
      dirt: 1,
      flow: t * 6,
      empty: s.L < 0.5,
      stat: [1, 0.3, 0.2, spill * (0.5 + 0.3 * Math.sin(t * 9))]
    });
    if (dugK > 0.5) G.pipe({ path: pi.l, r: 8, fill: Math.min(1, pct * 9), flow: 0 });
    if (q > 0.03)
      G.pipe({
        path: G.path([
          [L.in, tt + 4],
          [L.in, Math.max(tt + 8, wT.lv + 6)]
        ]),
        r: 5 + q * 8,
        fill: 0.9,
        flow,
        glass: 2
      });
    G.pipe({ path: pi.w, r: 10, fill: spill * 0.95, flow });
    G.box({ x: L.wx, y: st - 18, w: L.ww, h: 44, wave: wP, dirt: 0.08, flow: t * 4, rad: 8 });
    sp.draw();
    /* stars, and their light on clean water */
    if (fin < 0) App.sky(1 - Math.min(0.8, rain * 1.2 + mood * 0.3));
    else App.scenes[6].sky(o, t, fin);
    if (s.dirt < 0.1)
      for (let i = 0; i < 15; i++)
        if (App.got[i]) {
          const [x] = App.starAt(i),
            y = rv + 14 + (((i * 37) % 40) / 40) * (H - rv - 40),
            k = 0.5 + 0.5 * Math.sin(t * 2.4 + i * 2);
          o.strokeStyle = 'rgba(255,232,160,' + 0.5 * k + ')';
          o.lineWidth = 1.8;
          o.lineCap = 'round';
          for (let j = -1; j < 2; j++) {
            const w = 6 - Math.abs(j) * 3;
            o.beginPath();
            o.moveTo(x - w * k, y + j * 4);
            o.lineTo(x + w * k, y + j * 4);
            o.stroke();
          }
        }
    /* the standpipe's lip, the spill door */
    o.fillStyle = '#ffd9b0';
    o.beginPath();
    o.ellipse(X, lip, 13, 3.6, 0, 0, 7);
    o.fill();
    o.fillStyle = spill > 0.1 ? '#c08a45' : '#2a1a2c';
    o.beginPath();
    o.ellipse(X, lip, 9.4, 2.2, 0, 0, 7);
    o.fill();
    o.save();
    o.translate(X - 11, rv - 4);
    o.rotate(-spill * 1.25);
    o.fillStyle = '#e8485a';
    o.strokeStyle = '#1b1830';
    o.lineWidth = 1.5;
    o.beginPath();
    o.roundRect ? o.roundRect(0, -2.5, 23, 6, 2) : o.rect(0, -2.5, 23, 6);
    o.fill();
    o.stroke();
    o.restore();
    /* how full, at a glance */
    if (s.L > 0.5) {
      o.font = '800 15px ui-rounded,system-ui,sans-serif';
      o.textAlign = 'left';
      o.lineWidth = 4;
      o.strokeStyle = 'rgba(27,18,40,.75)';
      o.fillStyle = '#fff3dc';
      const y = Math.max(tt + 32, Math.min(tb - 12, wT.lv + 20));
      o.strokeText(Math.round(pct * 100) + '%', tx + 9, y);
      o.fillText(Math.round(pct * 100) + '%', tx + 9, y);
    }
    Cast.pump(o, L.px, L.py, 1, wheel);
    const m = App.scenes[3].label,
      ink = '#ffeccb';
    if (fin < 0) {
      m(o, 'pump', L.px, L.py + 39, 13.5, ink, 700);
      m(o, 'tank', tx + tw * 0.5, tt - 6, 13.5, ink, 700);
      m(o, 'cleaning works', W - 53, st + 42, 13.5, ink, 700);
      m(o, 'river', 28, rv + 26, 13.5, '#dff6ff', 700);
      if (dugK > 0.6) m(o, 'second tank', ex + tw * 0.5, tt - 6, 13.5, ink, 700);
      if (sad < 0.5 && $('card').hidden) m(o, 'Queenie', fx, fy + 40 * u, 13.5, '#dff6ff', 700);
    }
    /* the arm over the pool, the lamp and the switch of the pole */
    const ax = L.wx + L.ww / 2,
      sw = Math.sin(t * 0.8) * off * L.ww * 0.34;
    o.strokeStyle = '#3a4a78';
    o.lineWidth = 3;
    o.beginPath();
    o.moveTo(L.wx + 2, st - 19);
    o.lineTo(L.wx + L.ww - 2, st - 19);
    o.moveTo(ax + sw, st - 19);
    o.lineTo(ax + sw, st + 8);
    o.stroke();
    const py = st - 93 * u;
    if (s.pump) Cast.glow(o, L.pole, py, 26, 'rgba(255,220,110,.9)', 0.35 + off * 0.6 * (0.8 + 0.2 * Math.sin(t * 23)));
    o.fillStyle = s.pump ? '#ffe27a' : '#5a5a7a';
    o.beginPath();
    o.moveTo(L.pole + 3, py - 9);
    o.lineTo(L.pole - 6, py + 2);
    o.lineTo(L.pole, py + 2);
    o.lineTo(L.pole - 3, py + 10);
    o.lineTo(L.pole + 6, py - 2);
    o.lineTo(L.pole, py - 2);
    o.closePath();
    o.fill();
    if (App.got[2]) {
      o.fillStyle = '#fff3dc';
      o.strokeStyle = '#1b1830';
      o.lineWidth = 2;
      o.beginPath();
      o.rect(L.pole - 8, st - 50 * u, 16, 24);
      o.fill();
      o.stroke();
      o.fillStyle = s.pump ? '#3fae6a' : '#e8485a';
      o.fillRect(L.pole - 4.5, st - 50 * u + (s.pump ? 4 : 12), 9, 8);
    }
    const foot = st - 8;
    Cast.dog(o, L.dog, foot + Math.abs(Math.sin(t * 5)) * -2 * (cheer > 0 ? 3 : 0), 0.74 * u);
    Cast.dad(o, L.dad, foot + 2, 0.72 * u, t, Math.min(1, cheer), 0);
    Cast.kid(o, L.dad - 27 * u, foot + 3, 0.66 * u, t, Math.min(1, cheer));
    /* digging */
    if (!s.x2 && scoop) {
      o.save();
      o.beginPath();
      o.rect(ex + 6, tb - 8 - ((th - 14) * scoop) / 4, tw - 12, ((th - 14) * scoop) / 4 + 2);
      o.fillStyle = 'rgba(22,12,28,.78)';
      o.fill();
      o.restore();
    }
    if (App.got[1] && ((App.goal() == 2 && !s.x2) || spadeK > 0))
      Cast.spade(o, ex + tw * 0.62 + spadeK * 6, tt + th * 0.5 + Math.sin(t * 3) * 3 + spadeK * 16, 1, 0.5 - spadeK * 0.7);
    else if (s.x2 && B.canDig(s) && App.got[1]) Cast.spade(o, ex + 20, tt + 20, 0.5, 0.5);
    Cast.fish(o, fx, fy, 1.32 * u, sad, t, {
      dir: fdir,
      fast: s.spilling ? 1 : 0,
      crown: fin > 9 && App.count() > 14 ? App.ease((fin - 9) * 1.6) : 0
    });
    if (rain > 0.02) pour(o, cx, cy + 34 * cs, 74 * cs * (1 + mood * 0.2), st - 6, rain, t);
    Cast.cloud(o, cx - App.ease(away / 2.5) * W, cy + Math.sin(t * 1.1) * 2, cs * (1 + mood * 0.16), mood, sq, t, {
      still: App.still,
      ly: hold >= 0 ? -0.4 : 0.5
    });
    if (hold >= 0 || queue) meter(o, cx, cy + 66 * cs, Math.max(1, Math.floor(pow)));
    o.restore();
  }
  /* rain out of the belly of the cloud */
  function pour(o, x, y, w, y2, k, t) {
    o.save();
    o.lineCap = 'round';
    const n = App.still ? 40 : 34 + k * 130;
    for (let l = 0; l < 2; l++) {
      o.strokeStyle = l ? 'rgba(210,232,255,' + (0.35 + k * 0.35) + ')' : 'rgba(130,165,225,.4)';
      o.lineWidth = l ? 1.3 + k * 1.2 : 1.2;
      o.beginPath();
      for (let i = l; i < n; i += 2) {
        const u = ((i * 0.6180339) % 1) * 2 - 1,
          sp = 430 + (i % 7) * 60 + k * 260,
          q = ((i * 53.7 + (App.still ? 0 : t * sp)) % (y2 - y)) / (y2 - y),
          len = 10 + k * 15,
          X = x + u * w * (1 + q * 0.55);
        o.moveTo(X, y + q * (y2 - y));
        o.lineTo(X + u * len * 0.24, Math.min(y2, y + q * (y2 - y) + len));
      }
      o.stroke();
    }
    o.restore();
  }
  /* ten drops under the cloud fill up while the thumb holds */
  function meter(o, x, y, n) {
    for (let i = 0; i < 10; i++) {
      const a = (i - 4.5) / 4.5,
        X = x + a * 98,
        Y = y + 14 - a * a * 22,
        on = i < n,
        k = on ? 1 + (i == n - 1 ? 0.35 : 0) : 0.8;
      o.save();
      o.translate(X, Y);
      o.scale(k, k);
      o.beginPath();
      o.moveTo(0, -9);
      o.bezierCurveTo(8, 1, 6, 8, 0, 8);
      o.bezierCurveTo(-6, 8, -8, 1, 0, -9);
      o.fillStyle = on ? (n > 8 ? '#ff8a5a' : '#9fe8ff') : 'rgba(16,20,56,.6)';
      o.fill();
      o.strokeStyle = '#fff8';
      o.lineWidth = 1.2;
      o.stroke();
      o.restore();
    }
    if (n < 9) {
      const X = x + 98 * 0.89,
        Y = y - 28;
      o.fillStyle = '#ffd23f';
      o.beginPath();
      o.moveTo(X + 3, Y - 9);
      o.lineTo(X - 6, Y + 2);
      o.lineTo(X, Y + 2);
      o.lineTo(X - 3, Y + 10);
      o.lineTo(X + 6, Y - 2);
      o.lineTo(X, Y - 2);
      o.closePath();
      o.fill();
    }
    o.font = '900 34px ui-rounded,system-ui,sans-serif';
    o.textAlign = 'center';
    o.lineWidth = 7;
    o.lineJoin = 'round';
    o.strokeStyle = '#161a42';
    o.fillStyle = n > 8 ? '#ffb08a' : '#fff';
    o.strokeText(n, x, y + 50);
    o.fillText(n, x, y + 50);
  }
  T.pour = pour;
  T.meter = meter;
  return T;
})();
