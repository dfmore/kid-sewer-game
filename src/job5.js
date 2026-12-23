/* job5.js: the whole town (stars 14 and 15), seen from above at night with every pipe shining. Touch it anywhere: the nearest toilet flushes and a duck rides the pipes to the works.
   The map of the rules lies on its side here, so that the river runs down the right edge of the phone: screen x comes from map y, screen y from map x. */
App.scenes[5] = (() => {
  const N = R.town.nodes;
  let L,
    P,
    bank,
    ride = null,
    flags = [],
    pickd = '',
    glints = [],
    sp,
    splash = 0,
    cam = [0, 0, 1],
    trail = null,
    ducks = [],
    fy = 0;
  const T = {
    enter() {
      ride = null;
      trail = null;
      cam = [0, 0, 1];
      fy = App.H * 0.3;
      pickd = '';
      flags = flags.slice(-14);
      T.done = 'Extra hard: find the ride of 20! Start far from the works.';
      ducks = [];
    },
    get L() {
      return L;
    },
    busy: () => !!ride || splash > 0,
    showing: () => !!ride || splash > 0.6,
    lay() {
      const { W, H } = App,
        top = App.top(),
        k = Math.min(W / 414, (H - top - 6) / 694),
        ox = W - 420 * k,
        oy = top - 4 + (H - top - 694 * k) * 0.5;
      L = { W, H, top, k, ox, oy };
      P = N.map(n => [ox + n.y * k, oy + n.x * k]);
      bank = [];
      for (let y = -10; y <= H + 10; y += 9) {
        const m = (y - oy) / k;
        bank.push([y, ox + R.town.riverY(Math.max(0, Math.min(700, m))) * k + Math.sin(y * 0.05) * 3]);
      }
      sp = new Spray(200);
      glints = [];
      for (let i = 0; i < 46; i++) glints.push({ i: 1 + ((i * 37) % (N.length - 1)), k: (i * 0.37) % 1 });
    },
    paint,
    step,
    draw,
    down(x, y) {
      if (ride) return;
      x = (x - cam[0]) / cam[2];
      y = (y - cam[1]) / cam[2];
      const b = bank[Math.max(0, Math.min(bank.length - 1, Math.round((y + 10) / 9)))][1];
      if (x > b + 12 && Math.hypot(x - P[0][0], y - P[0][1]) > 46) {
        for (let i = 0; i < 7; i++) sp.add(x, y, Math.random() * 100 - 50, Math.random() * 100 - 70, 5, 0, 0.5);
        Sound.play('drop');
        return;
      }
      flush(R.town.near((y - L.oy) / L.k, (x - L.ox) / L.k));
    },
    demo() {
      const g = App.goal();
      if (g < 0 || ride) return null;
      if (g == 14 && !(App.tries[14] > 1)) return null;
      return { k: 'tap', pts: [P[N.findIndex((n, i) => R.town.ride(i) == (g == 13 ? 9 : 18) && n.y < 260)]] };
    },
    looking() {
      pickd = '';
    },
    pick(id) {
      pickd = id;
    },
    parts() {
      const t = R.town,
        c = [
          ['tr', P[7]],
          ['br', P[t.near(120, 150, 'b')]],
          ['tk', P[t.tanks[1]]],
          ['pu', P[t.pumps[1]]],
          ['sp', P[t.spills[1]]],
          ['wo', P[0]]
        ];
      return c.map(([id, p]) => ({ id, x: p[0], y: p[1] }));
    }
  };
  function flush(i) {
    App.shut();
    const path = R.town.path(i),
      g = G.path(
        path.map(j => P[j]),
        5
      );
    ride = {
      i,
      n: path.length - 1,
      g,
      u: 0,
      k: -1,
      t: 0,
      goal: App.goal(),
      at: path.map(j => {
        let b = 0,
          d = 1e9;
        g.pts.forEach((q, a) => {
          const e = Math.hypot(q[0] - P[j][0], q[1] - P[j][1]);
          if (e < d) {
            d = e;
            b = a;
          }
        });
        return g.at[b];
      })
    };
    Sound.play('first');
    Sound.play('flush');
    App.say('Whoosh! Off to the cleaning works!');
  }
  function step(dt) {
    if (ride) {
      ride.t += dt;
      if (ride.t > 0.75) {
        const s = (ride.t - 0.75) / 0.19,
          k = Math.min(ride.n, Math.floor(s)),
          f = Math.min(1, s - k),
          a = ride.at;
        ride.u = k >= ride.n ? ride.g.len : a[k] + (a[k + 1] - a[k]) * f;
        if (k > ride.k) {
          ride.k = k;
          if (k) Sound.play('note', Math.min(10, k >> 1));
        }
        if (k >= ride.n) land();
      }
    }
    /* close to the duck while it rides, the whole town again when it is home */
    {
      const z = ride && ride.t > 0.75 && !App.still ? 1.9 : 1,
        q = ride && ride.t > 0.75 ? G.along(ride.g, ride.u) : null,
        Z = cam[2] + (z - cam[2]) * Math.min(1, dt * (z > 1 ? 3.2 : 2.6)),
        { W, H } = L,
        X = q ? W * 0.5 - q[0] * Z : (cam[0] * (Z - 1)) / Math.max(0.001, cam[2] - 1),
        Y = q ? H * 0.52 - q[1] * Z : (cam[1] * (Z - 1)) / Math.max(0.001, cam[2] - 1);
      cam = [Math.max(W - W * Z, Math.min(0, X)), Math.max(H - H * Z, Math.min(0, Y)), Z];
      fy +=
        ((ride && ride.t > 0.75 ? q[1] : Math.max(L.top + 190, H * (0.5 + 0.24 * Math.sin(App.t * 0.23)))) - fy) *
        Math.min(1, dt * 0.9);
    }
    splash = Math.max(0, splash - dt * 0.8);
    for (const g of glints) {
      g.k += dt * (30 / (18 + (g.i % 5) * 4));
      if (g.k >= 1) {
        g.k = 0;
        g.i = N[g.i].p;
        if (g.i <= 0) g.i = 1 + ((Math.random() * (N.length - 1)) | 0);
      }
    }
    sp.step(dt, null, 260);
  }
  function land() {
    const { i, n, goal } = ride,
      [x, y] = P[0];
    trail = ride;
    ride = null;
    splash = 1;
    ducks = [...ducks.slice(-4), { t: App.t, i: ducks.length ? ducks[ducks.length - 1].i + 1 : 0 }];
    Sound.play('plop');
    Sound.play('quack');
    for (let q = 0; q < 26; q++) sp.add(x, y, Math.random() * 220 - 110, -40 - Math.random() * 150, 5 + Math.random() * 6, 0, 1);
    flags = flags.filter(f => f.i != i);
    flags.push({ i, n, t: App.t });
    App.star(13, x, y);
    if (n > 14) App.star(14, x, y - 20);
    if (goal == 14 && !App.got[14]) App.miss();
    App.note(
      n == R.town.longest
        ? n + ' pipes! That is the longest ride in town.'
        : n +
            (n > 1 ? ' pipes' : ' pipe') +
            '! ' +
            (App.got[14] ? 'The longest ride is 20.' : n > 14 ? '' : 'Start farther away!')
    );
  }
  function draw(o) {
    const { W, H } = L,
      t = App.t;
    G.begin({ t, cam, dark: pickd ? 0.45 : 0, neon: 0.15 });
    o.save();
    o.translate(cam[0], cam[1]);
    o.scale(cam[2], cam[2]);
    G.shore(bank, W + 4, t * 6);
    if (trail && !ride) {
      G.neon(1);
      G.pipe({
        path: trail.g,
        r: 4.2,
        fill: 0.95,
        flow: t * 60,
        glass: 1,
        dirt: 0,
        stat: trail.n > 14 ? [1, 0.82, 0.25, 0.7] : [0.6, 0.95, 1, 0.35]
      });
      G.neon(0.15);
    }
    if (ride) {
      G.neon(1);
      G.pipe({
        path: ride.g,
        r: 6.5,
        fill: 0.95,
        head: Math.max(0.1, ride.u + 6),
        flow: t * 120,
        glass: 1,
        dirt: 0,
        stat: [0.5, 0.95, 1, 0.5]
      });
      G.neon(0.15);
    }
    sp.draw();
    if (!pickd)
      for (const g of glints) {
        const a = P[g.i],
          b = P[N[g.i].p];
        o.fillStyle = 'rgba(210,255,255,' + Math.sin(g.k * 3.14) * 0.95 + ')';
        o.beginPath();
        o.arc(a[0] + (b[0] - a[0]) * g.k, a[1] + (b[1] - a[1]) * g.k, 1.2 + R.town.W[g.i] * 0.13, 0, 7);
        o.fill();
      }
    if (pickd) spot(o, t);
    /* where the child has been, and how far it rode */
    if (!pickd)
      for (const f of flags) {
        const [x, y] = P[f.i],
          w = f.n > 14,
          z = 1 + Math.max(0, 0.6 - (t - f.t)) * 0.8,
          m = App.scenes[3].label;
        o.save();
        o.translate(x, y);
        o.scale(z, z);
        o.fillStyle = w ? '#ffd23f' : '#fff8e8';
        o.strokeStyle = '#1b1830';
        o.lineWidth = 2;
        o.beginPath();
        o.arc(0, -13, 11, 0, 7);
        o.fill();
        o.stroke();
        o.beginPath();
        o.moveTo(-5, -4);
        o.lineTo(0, 2);
        o.lineTo(5, -4);
        o.fill();
        o.fillStyle = '#1b1830';
        o.font = '900 13px ui-rounded,system-ui,sans-serif';
        o.textAlign = 'center';
        o.fillText(f.n, 0, -8.5);
        if (f == flags[flags.length - 1]) m(o, f.n > 1 ? 'pipes' : 'pipe', 0, 16, 13, '#fff', 800);
        o.restore();
      }
    /* the cleaning works */
    const [x, y] = P[0];
    if (splash > 0.2) Cast.glow(o, x + 16, y + 16, 60, 'rgba(150,240,255,.9)', splash);
    Cast.works(o, x + 17, y + 24, 1.05, t * 0.9, 0);
    App.scenes[3].label(o, 'cleaning works', x - 24, y + 56, 13.5, '#fff3dc', 700);
    if (ride) {
      const s = P[ride.i].slice(),
        a = ride.t;
      if (a < 1.5) {
        const g = App.ease(a * 5) * App.ease((1.5 - a) * 4),
          up = Math.max(0, Math.sin(Math.min(1, a / 0.75) * 3.14)) * 46;
        if (s[1] < L.top + 78) s[1] += 62;
        Cast.toilet(o, s[0], s[1] + 5, 1.15 * g, Math.sin(a * 40) * (a > 0.7 ? 0.06 : 0));
        if (a < 0.72) Cast.duck(o, s[0] + 2, s[1] - 22 * g - up, 0.95, a * 7);
      }
      if (a > 0.75) {
        const [x, y] = G.along(ride.g, ride.u);
        Cast.glow(o, x, y, 34, 'rgba(150,240,255,.8)');
        Cast.duck(o, x, y - 5, 1.05, Math.sin(t * 16) * 0.22);
        const X = Math.max(30, Math.min(W - 40, x)),
          z = ride.k > 14 ? 38 : 30;
        {
          const m = App.scenes[3].label,
            Y = y - 26;
          m(o, ride.k, X, Y, z, ride.k > 14 ? '#ffd23f' : '#fff', 900);
          if (ride.goal == 14 && ride.k < 15) m(o, 'of 15', X + 38, Y, 14, '#ffe58a', 800);
        }
      }
    }
    /* each duck pops out of the works into the river, clean, and stays there */
    for (const d of ducks) {
      const [px, py] = P[0],
        y = py - 74 - (d.i % 5) * 34,
        b = bank[Math.max(0, Math.min(bank.length - 1, Math.round((y + 10) / 9)))][1],
        x = Math.min(W - 14, (Math.max(b, 0) + W) / 2 + 2),
        k = App.ease((t - d.t) / 1.3),
        up = Math.sin(k * 3.14) * 60;
      Cast.duck(
        o,
        px + 17 + (x - px - 17) * k,
        py + (y - py) * k - up + Math.sin(t * 2 + d.i) * 2,
        0.72 + up / 80,
        (1 - k) * 6 + Math.sin(t * 1.7 + d.i) * 0.1
      );
    }
    /* Queenie swims along in the river */
    {
      const b = bank[Math.max(0, Math.min(bank.length - 1, Math.round((fy + 10) / 9)))][1];
      const al = Math.min(1, (W - b - 40) / 18);
      if (al > 0) {
        o.save();
        o.globalAlpha = al;
        o.translate((b + W) / 2, fy);
        o.rotate(Math.sin(t) * 0.12);
        Cast.fish(o, 0, 0, 0.54, 0, t);
        o.restore();
      }
    }
    o.restore();
    if (App.look) {
      const w = App.scenes[3].label;
      o.fillStyle = 'rgba(12,17,48,.82)';
      o.fillRect(0, H - 56, W, 56);
      const q = END.town.split(', '),
        c = Math.ceil(q.length / 2);
      [q.slice(0, c), q.slice(c)].forEach((r, i) =>
        w(o, r.join(', '), W / 2, H - 33 + i * 20, Math.min(13.5, W / 29), '#d5f4ff', 600)
      );
    }
  }
  /* all parts of one kind shine, the rest is dim */
  function spot(o, t) {
    const T2 = R.town,
      q = 0.75 + 0.25 * Math.sin(t * 5);
    o.save();
    o.globalAlpha = q;
    o.strokeStyle = '#ffe58a';
    o.lineCap = 'round';
    if (pickd == 'tr' || pickd == 'br')
      for (let i = 1; i < N.length; i++)
        if ((N[i].g == 't') == (pickd == 'tr')) {
          o.lineWidth = T2.W[i] * L.k + 2;
          o.beginPath();
          o.moveTo(...P[i]);
          o.lineTo(...P[N[i].p]);
          o.stroke();
        }
    const S = { tk: T2.tanks, pu: T2.pumps, sp: T2.spills, wo: [0] }[pickd] || [];
    for (const i of S) {
      const [x, y] = P[i];
      Cast.glow(o, x, y, 44, 'rgba(255,225,130,.95)');
      o.lineWidth = 3.5;
      o.beginPath();
      o.arc(x + (pickd == 'wo' ? 14 : 0), y + (pickd == 'wo' ? 14 : 0), pickd == 'wo' ? 34 : 17, 0, 7);
      o.stroke();
    }
    o.restore();
  }
  function paint() {
    const { W, H, k } = L,
      a = new Art(W, H, App.D, 33),
      c = a.c,
      HO = App.scenes[3].HOUSE,
      far = (x, y, d) => !P.some(p => Math.hypot(p[0] - x, p[1] - y) < d),
      land = (x, y) => x < bank[Math.max(0, Math.min(bank.length - 1, Math.round((y + 10) / 9)))][1] - 12;
    c.fillStyle = a.lin(0, 0, W, H, '#173a50', '#1f5558', '#2a6a5c');
    c.fillRect(0, 0, W, H);
    /* fields */
    for (let i = 0; i < 26; i++) {
      const x = a.r(W * 0.9),
        y = a.r(H),
        s = a.r(26, 60),
        g = a.r(-0.5, 0.5),
        q = [
          [-1, -0.6],
          [1, -0.7],
          [0.9, 0.6],
          [-0.9, 0.7]
        ].map(([u, v]) => [x + (u * Math.cos(g) - v * Math.sin(g)) * s, y + (u * Math.sin(g) + v * Math.cos(g)) * s]);
      c.globalAlpha = 0.34;
      a.poly(q, 3).fill(a.pick(['#3a7a5c', '#28606a', '#4a8460', '#1d4a5e', '#5a8a58']));
      c.globalAlpha = 1;
      a.in(() => {
        c.strokeStyle = 'rgba(12,40,52,.25)';
        c.lineWidth = 1.5;
        for (let j = -8; j < 9; j++) {
          c.beginPath();
          c.moveTo(x + j * 7 - s, y - s * 1.2);
          c.lineTo(x + j * 7 + Math.sin(g) * s, y + s * 1.2);
          c.stroke();
        }
      });
    }
    a.dabs(0, 0, W, H, ['#3f8a72', '#143649', '#5aa07c'], 420, 24, 0.5, 0.12, 7);
    /* the river bed */
    a.poly([...bank.map(([y, x]) => [x - 6, y]), [W + 9, H + 9], [W + 9, -10]]).fill('#c9a77a');
    a.poly([...bank.map(([y, x]) => [x, y]), [W + 9, H + 9], [W + 9, -10]]).fill('#1b4a6a');
    for (let i = 0; i < 90; i++) {
      const x = a.r(W),
        y = a.r(H);
      if (far(x, y, 17) && land(x, y)) a.tree(x, y + 8, a.r(0.28, 0.5), ['#3fae8a', '#1a4352']);
    }
    /* streets over the pipes */
    const web = (f, w, col, al = 1) => {
        c.globalAlpha = al;
        c.strokeStyle = col;
        for (let i = 1; i < N.length; i++)
          if (f(i)) {
            c.lineWidth = w(i);
            c.beginPath();
            c.moveTo(...P[i]);
            c.lineTo(...P[N[i].p]);
            c.stroke();
          }
        c.globalAlpha = 1;
      },
      WW = R.town.W;
    web(
      i => 1,
      i => WW[i] * k + 8,
      '#12283f',
      0.75
    );
    web(
      i => 1,
      i => WW[i] * k + 5,
      '#6f6a9c',
      0.8
    );
    /* a small lit house at each manhole */
    for (let i = 1; i < N.length; i++) {
      const n = N[i],
        p = N[n.p],
        q = P[i],
        r = P[n.p],
        l = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1,
        side = i % 2 ? 1 : -1;
      for (const s of [side, -side]) {
        const x = q[0] - ((r[1] - q[1]) / l) * 13.5 * s,
          y = q[1] + ((r[0] - q[0]) / l) * 13.5 * s;
        if (far(x, y, 10.5) && land(x, y)) {
          mini(a, x, y, HO[i % 4]);
          break;
        }
      }
    }
    /* the pipes, shining through */
    c.save();
    c.globalCompositeOperation = 'lighter';
    web(
      i => 1,
      i => WW[i] * k * 1.1 + 7,
      '#0f6a8a',
      0.3
    );
    c.restore();
    web(
      i => 1,
      i => WW[i] * k + 1.8,
      '#0b2545',
      0.9
    );
    web(
      i => 1,
      i => WW[i] * k,
      '#5fd8ee'
    );
    web(
      i => WW[i] > 3,
      i => WW[i] * k * 0.3,
      '#dffbff',
      0.75
    );
    c.fillStyle = '#0b2545';
    for (let i = 1; i < N.length; i++) {
      c.beginPath();
      c.arc(P[i][0], P[i][1], 2, 0, 7);
      c.fill();
    }
    for (const i of R.town.spills) {
      const [x, y] = P[i],
        b = bank[Math.max(0, Math.round((y + 10) / 9))][1];
      c.strokeStyle = '#12283f';
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(b + 5, y);
      c.stroke();
      c.strokeStyle = '#b98038';
      c.lineWidth = 3;
      c.stroke();
      a.rect(x - 5.5, y - 5.5, 11, 11).fill('#e8485a');
      a.line('#fff3dc', 1.6);
    }
    for (const i of R.town.tanks) {
      const [x, y] = P[i];
      a.rect(x - 8.5, y - 8.5, 17, 17).fill('#0d2f5a');
      a.line('#fff3dc', 2);
      c.fillStyle = '#5fd8ee';
      c.fillRect(x - 6.5, y, 13, 6.5);
    }
    for (const i of R.town.pumps) {
      const [x, y] = P[i];
      c.beginPath();
      c.arc(x, y, 8.5, 0, 7);
      a.fill('#1f5f70');
      a.line('#ffd9a0', 2);
      c.save();
      c.translate(x, y);
      c.strokeStyle = '#ffe9a8';
      c.lineWidth = 2;
      for (let j = 0; j < 3; j++) {
        c.rotate(1.047);
        c.beginPath();
        c.moveTo(-5, 0);
        c.lineTo(5, 0);
        c.stroke();
      }
      c.restore();
    }
    a.grain(0.2);
    G.paint('a', a.cv);
  }
  function mini(a, x, y, o) {
    const c = a.c,
      s = a.r(1.05, 1.3);
    a.glow(x, y, 11, '#ffb347', 0.35);
    a.poly([
      [x - 4.6 * s, y - 2.6 * s],
      [x + 4.6 * s, y - 2.6 * s],
      [x + 4.6 * s, y + 4.4 * s],
      [x - 4.6 * s, y + 4.4 * s]
    ]).fill(o.wall);
    a.poly([
      [x - 6 * s, y - 2.2 * s],
      [x + 6 * s, y - 2.2 * s],
      [x + 2.6 * s, y - 7.4 * s],
      [x - 2.6 * s, y - 7.4 * s]
    ]).fill(o.roofHi);
    c.fillStyle = '#ffe08a';
    c.fillRect(x - 3 * s, y - 0.6 * s, 2.3 * s, 2.6 * s);
    c.fillRect(x + 0.9 * s, y - 0.6 * s, 2.3 * s, 2.6 * s);
  }
  return T;
})();
