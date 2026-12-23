/* finish.js: the title made of pipes, the star map, and the finish, where the real storm comes and the stars join into Queenie. */

/* the title: each letter is a pipe with water in it. Letters in units, 0 the base line, 10 high */
App.scenes[0] = (() => {
  const arc = (x, y, r, a, b, n = 14) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const q = a + ((b - a) * i) / n;
      return [x + Math.cos(q) * r, y + Math.sin(q) * r];
    });
  const F = {
    W: [
      15,
      [
        [0, -16],
        [3.8, -0.5],
        [7.5, -11.5],
        [11.2, -0.5],
        [15, -16]
      ]
    ],
    h: [
      8.5,
      [
        [0, -17],
        [0, 0]
      ],
      [
        [0, -4],
        [0.6, -8.4],
        [4.2, -10],
        [7.9, -8.4],
        [8.5, -4.5],
        [8.5, 0]
      ]
    ],
    a: [
      9.6,
      arc(4.8, -5, 4.9, -0.35, -6, 20),
      [
        [9.6, -10],
        [9.6, 0]
      ]
    ],
    t: [
      7.5,
      [
        [2.8, -15.5],
        [2.8, -3],
        [4, -0.4],
        [7.5, -0.3]
      ],
      [
        [-0.6, -10],
        [6.9, -10]
      ]
    ],
    m: [
      15,
      [
        [0, -10],
        [0, 0]
      ],
      [
        [0, -5],
        [0.6, -8.8],
        [3.7, -10],
        [7, -8.8],
        [7.5, -5],
        [7.5, 0]
      ],
      [
        [7.5, -5],
        [8.1, -8.8],
        [11.2, -10],
        [14.5, -8.8],
        [15, -5],
        [15, 0]
      ]
    ],
    y: [
      9,
      [
        [0, -10],
        [4.7, -0.6]
      ],
      [
        [9.4, -10],
        [2.6, 6.5]
      ]
    ],
    d: [
      9.6,
      arc(4.8, -5, 4.9, -0.35, -6, 20),
      [
        [9.6, -17],
        [9.6, 0]
      ]
    ],
    o: [9.8, arc(4.9, -5, 4.9, -1.57, -7.9, 22)],
    e: [
      9.6,
      [
        [0.6, -5.1],
        [9.2, -5.1]
      ].concat(arc(4.8, -5, 4.9, -0.3, -5.5, 20))
    ],
    s: [
      7.8,
      [
        [7.6, -8.6],
        [4.7, -10.2],
        [1.1, -9],
        [1.2, -6.4],
        [4, -5.2],
        [7.2, -4],
        [7.4, -1],
        [3.8, 0.2],
        [0, -1.5]
      ]
    ]
  };
  let L, S, wR, sp, end;
  const T = {
    enter() {
      $('hud').hidden = true;
      $('play').hidden = false;
    },
    leave() {
      $('play').hidden = true;
    },
    busy: () => 1,
    lay() {
      const { W, H } = App,
        words = ['What', 'my dad', 'does'],
        u = Math.min((W - 68) / 70, (H - 250) / 74),
        rv = H * 0.8,
        y0 = Math.max(118, H * 0.5 - 37 * u + 16 * u);
      S = [];
      let d = 0;
      words.forEach((w, r) => {
        const wd = [...w].reduce((s, c) => s + (c == ' ' ? 6 : F[c][0] + 3.9), -3.9);
        let x = (W / u - wd) / 2;
        for (const c of w) {
          if (c == ' ') {
            x += 6;
            continue;
          }
          const at = d;
          for (const p of F[c].slice(1)) {
            const g = G.path(
              p.map(q => [(x + q[0]) * u, y0 + r * 24.5 * u + q[1] * u]),
              u * 1.6
            );
            S.push({ g, d: at });
            d = Math.max(d, at + g.len);
          }
          x += F[c][0] + 3.9;
        }
      });
      const q = S[S.length - 1].g,
        e = q.pts[q.pts.length - 1];
      end = G.path(
        [
          [e[0] + 1, e[1] - 1],
          [e[0] - 9 * u * 0.5, e[1] + 6],
          [e[0] - 9 * u * 0.5, rv + 12]
        ],
        14
      );
      S.push({ g: end, d });
      L = { W, H, u, rv, len: d + end.len, r: Math.max(8, u * 1.95), cx: W / 2, cy: 62, ex: e[0] - 4.5 * u };
      wR = new Wave(48, rv, 1.8);
      sp = new Spray(200);
      L.t0 = App.t;
    },
    paint() {
      const { W, H, rv } = L,
        a = new Art(W, H, App.D, 3),
        c = a.c;
      a.sky(rv, ['#0b1030', '#16204f', '#2c3a7c', '#7a5a92', '#e88f7c'], ['#5a6cc0', '#0b1030', '#8a7ac8']);
      a.hill(rv - 62, 12, '#3a3a74', ['#575394', '#24274f'], 1.2);
      for (let i = 0; i < 9; i++) {
        const x = (W * (i + 0.5)) / 9 + a.r(-5, 5);
        a.house(x, rv - 6, 34 + a.r(8), 30 + a.r(24), App.scenes[3].HOUSE[i % 4]);
      }
      a.poly([
        [-5, rv - 9],
        [W + 5, rv - 9],
        [W + 5, rv + 9],
        [-5, rv + 9]
      ]).fill('#4b4876');
      a.in(() => {
        for (let i = 0; i < 9; i++) a.glow((W * (i + 0.5)) / 9, rv - 6, 26, '#ffb347', 0.8);
      });
      a.poly([
        [-5, rv - 1],
        [W + 5, rv - 1],
        [W + 5, H + 5],
        [-5, H + 5]
      ]).fill(a.lin(0, rv, 0, H, '#28506e', '#0f2a48'));
      a.dabs(0, rv, W, H - rv, ['#3f7a92', '#143a55'], 90, 40, 0, 0.12, 8);
      a.grain(0.22);
      G.paint('a', a.cv);
    },
    down() {
      App.play();
    },
    step(dt) {
      const a = App.t - L.t0;
      wR.step(dt);
      if (Math.random() < 0.3) wR.poke(Math.random(), 1.4, 0.8);
      if (a * 420 > L.len) {
        wR.poke(L.ex / L.W, (Math.random() - 0.3) * 4, 2);
        if (Math.random() < 0.6)
          sp.add(L.ex, L.rv, Math.random() * 150 - 75, -70 - Math.random() * 110, 5 + Math.random() * 4, 0, 1.2);
      }
      sp.step(dt, p => p.y > L.rv + 4 && p.vy > 0);
    },
    draw(o) {
      const { W, H, rv, cx, cy } = L,
        t = App.t,
        a = App.still ? 99 : t - L.t0;
      G.begin({ t, neon: 0.3, dark: 0.05 });
      G.box({ x: 0, y: rv, w: W, h: H - rv, wave: wR, kind: 2, flow: t * 12 });
      G.neon(1);
      for (const s of S)
        G.pipe({ path: s.g, r: L.r, fill: 0.97, head: a * 420 - s.d, flow: t * 90, glass: 1, dirt: 0, glow: 1.5 });
      G.neon(0.3);
      sp.draw();
      App.scenes[1].pour(o, cx, cy + 22, 66, S[0].g.pts[0][1] + 8 * L.u, 0.5, t);
      Cast.cloud(o, cx, cy + Math.sin(t * 1.1) * 3, 0.8, t % 5 < 0.18 ? 0.1 : 0.2, 0, t, { ly: 0.5 });
      const v = Math.max(0, Math.sin(t * 0.9));
      Cast.dad(o, W * 0.16, rv + 2, 1.12, t, v);
      Cast.kid(o, W * 0.305, rv + 2, 1.05, t, v);
      Cast.dog(o, W * 0.43, rv + 1, 1.05);
      Cast.fish(o, W * (0.5 + 0.3 * Math.sin(t * 0.3)), rv + (H - rv) * 0.42 + Math.sin(t * 1.3) * 4, 1.25, 0, t, {
        dir: Math.cos(t * 0.3) > 0 ? -1 : 1
      });
    }
  };
  App.play = () => {
    Sound.wake();
    const n = App.count();
    App.go(
      n
        ? R.JOB_OF[
            Math.max(
              0,
              [...Array(15).keys()].findIndex(i => !App.got[i])
            )
          ]
        : 1
    );
  };
  return T;
})();

/* the finish: the big storm crosses the four streets, each as the child left it, and reaches the river. Then the sky clears and the stars join into Queenie */
App.scenes[6] = (() => {
  let cur, at, clock, lit, shown, flash;
  const LEN = 2.5,
    streets = () => App.scenes[4],
    town = () => App.scenes[1];
  const box = () => {
      const w = App.W * 0.8;
      return [App.W * 0.1, App.H < 620 ? 14 : 26, w];
    },
    pt = (p, b) => [b[0] + p[0] * b[2], b[1] + p[1] * b[2] * 0.62];
  function to(i) {
    at = i;
    clock = 0;
    flash = 1;
    Sound.play('thunder');
    if (i < 5) {
      cur = streets();
      cur.show(i);
      if (cur.dry) Sound.play('cheer');
      else Sound.play('spill');
    } else {
      cur = town();
      cur.finale();
    }
    cur.lay();
    App.repaint();
  }
  return {
    enter() {
      cur = streets();
      cur.show(1);
      at = 1;
      clock = 0;
      flash = 1;
      lit = shown = 0;
      Sound.loop('rain', 0.4);
      Sound.play('thunder');
    },
    leave() {
      $('end').hidden = true;
      if (cur == streets()) cur.enter();
    },
    lay() {
      cur.lay();
    },
    paint() {
      cur.paint();
    },
    busy: () => 1,
    down() {
      if (at < 5) to(5);
      else if (cur.fin > 11 && !shown) this.end();
    },
    end() {
      shown = 1;
      lit = 15;
      Sound.play('fin');
      $('hud').hidden = true;
      App.endBar();
    },
    step(dt) {
      clock += dt;
      flash = Math.max(0, flash - dt * 2.5);
      cur.step(dt);
      if (at < 5) {
        if (clock > LEN) to(at + 1);
        return;
      }
      const f = cur.fin,
        won = App.got.map((g, i) => (g ? i : -1)).filter(i => i >= 0),
        n = Math.floor((f - 9.6) / 0.17);
      while (lit < won.length && lit < n) {
        const p = pt(SKY.at[won[lit]], box());
        Sound.play('lit', lit);
        App.burst(p[0], p[1], 6);
        lit++;
      }
      if (!shown && f > 9.6 + 15 * 0.17 + 1.2) this.end();
    },
    draw(o) {
      cur.draw(o);
      const n = at < 5 ? R.LV[at].n : '',
        f = at < 5 ? 0 : cur.fin,
        w =
          at < 5
            ? clock < 0.5 && at == 1
              ? 'The big storm is here!'
              : cur.dry
                ? n + ' stays dry!'
                : 'Oh no! ' + n + ' floods!'
            : f < 5.2
              ? 'And the river?'
              : f < 8
                ? 'Queenie is safe!'
                : '';
      if (w) App.scenes[3].label(o, w, App.W / 2, 46, Math.min(25, App.W / 15.5), '#fff8e8', 900);
      if (flash > 0.02 && !App.still) {
        o.fillStyle = 'rgba(235,240,255,' + flash * 0.75 + ')';
        o.fillRect(0, 0, App.W, App.H);
      }
    },
    /* the constellation, drawn behind the cloud as it leaves */
    sky(o, t, f) {
      const k = App.ease((f - 8) / 1.2);
      if (k <= 0) return;
      const b = box(),
        won = App.got.map((g, i) => (g ? i : -1)).filter(i => i >= 0),
        on = i => won.indexOf(i) >= 0 && won.indexOf(i) < lit;
      o.save();
      o.globalAlpha = k;
      SKY.lines.forEach(l => {
        for (let i = 1; i < l.length; i++) {
          const A = l[i - 1],
            B = l[i],
            p = pt(A.length ? A : SKY.at[A], b),
            q = pt(B.length ? B : SKY.at[B], b),
            ok = (A.length || on(A)) && (B.length || on(B));
          o.strokeStyle = ok ? 'rgba(255,232,160,.85)' : 'rgba(190,200,255,.22)';
          o.lineWidth = ok ? 2.2 : 1.2;
          o.beginPath();
          o.moveTo(...p);
          o.lineTo(...q);
          o.stroke();
        }
      });
      SKY.at.forEach((s, i) => {
        const [x, y] = pt(s, b);
        if (on(i)) {
          Cast.glow(o, x, y, 30, 'rgba(255,220,130,.9)', 0.8 + 0.2 * Math.sin(t * 3 + i));
          Cast.star(o, x, y, 9.5, i);
        } else {
          o.strokeStyle = 'rgba(200,210,255,.6)';
          o.lineWidth = 1.4;
          o.beginPath();
          o.arc(x, y, 3, 0, 7);
          o.stroke();
        }
      });
      o.restore();
    }
  };
})();
/* the last words stand under the picture, so that the sky, the town and Queenie stay whole */
App.endBar = () => {
  const n = App.count(),
    e = $('end'),
    [h, p] = e.children,
    dry = [9, 10, 11, 12].every(i => App.got[i]);
  h.textContent = n > 5 ? END.did : END.tried;
  p.textContent = (dry ? END.saved : END.nearly) + ' You are ' + RANKS[R.rank(n)] + '! ' + n + ' of 15 stars.';
  const b = e.querySelector('.go');
  b.textContent = n < 15 ? 'Get the missing stars' : 'What my dad does all day';
  b.onclick = () => {
    Sound.play('tap');
    if (n < 15) App.go(R.JOB_OF[[...Array(15).keys()].find(i => !App.got[i])]);
    else App.map(1);
  };
  const q = $('endm');
  q.hidden = n > 14;
  q.onclick = () => {
    Sound.play('tap');
    App.map(1);
  };
  e.hidden = false;
  const l = App.scenes[1].L;
  e.style.top = Math.min(l.st + 14, l.rv - e.offsetHeight + 6) + 'px';
};

/* the star map: the way between the jobs, and the page of the finish */
App.map = end => {
  const m = $('map'),
    n = App.count(),
    h = (t, s, p) => {
      const e = document.createElement(t);
      if (s) e.textContent = s;
      if (p) p.append(e);
      return e;
    };
  App.shut();
  m.textContent = '';
  m.hidden = false;
  m.scrollTop = 0;
  const J = end ? 6 : App.job;
  const x = h('button', '', m);
  x.id = 'x';
  x.className = 'ic';
  x.setAttribute('aria-label', 'Close');
  x.innerHTML =
    '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  x.onclick = () => {
    m.hidden = true;
  };
  h('h1', end ? (n > 5 ? END.did : END.tried) : 'Stars over Puddlewick', m);
  h('p', 'You are ' + RANKS[R.rank(n)] + '! ' + n + ' of 15 stars.', m);
  const P = p => (6 + p[0] * 88).toFixed(1) + ' ' + (5 + p[1] * 88).toFixed(1),
    f = h('div', '', m);
  f.innerHTML =
    '<svg id="fishy" viewBox="0 0 100 60" role="img" aria-label="' +
    n +
    ' stars of a fish with a crown">' +
    SKY.lines
      .map(l =>
        l
          .slice(1)
          .map((b, i) => {
            const a = l[i],
              ok = (a.length || App.got[a]) && (b.length || App.got[b]);
            return (
              '<path d="M' +
              P(a.length ? a : SKY.at[a]) +
              'L' +
              P(b.length ? b : SKY.at[b]) +
              '" stroke="' +
              (ok ? '#ffe8a0' : '#aeb6e8') +
              '" stroke-width="' +
              (ok ? 0.7 : 0.35) +
              '" opacity="' +
              (ok ? 0.9 : 0.5) +
              '"/>'
            );
          })
          .join('')
      )
      .join('') +
    SKY.at
      .map((p, i) => {
        const [X, Y] = P(p).split(' ');
        return App.got[i]
          ? '<circle cx="' +
              X +
              '" cy="' +
              Y +
              '" r="4" fill="#ffd23f" opacity=".22"/><path transform="translate(' +
              (X - 2.6) +
              ' ' +
              (Y - 2.6) +
              ') scale(.217)" d="M12 1.600l3.100 6.800 7.400.9-5.500 5 1.400 7.300L12 18l-6.400 3.600L7 14.300l-5.500-5 7.400-.9z" fill="#ffd23f"/>'
          : '<circle cx="' + X + '" cy="' + Y + '" r="1.300" fill="none" stroke="#cfd6ff" stroke-width=".5"/>';
      })
      .join('') +
    '</svg>';
  if (end) h('h2', 'What my dad does all day', m).style.cssText = 'font-size:19px;margin:4px 0 8px';
  const l = h('ul', '', m);
  l.id = 'jobs';
  JOBS.forEach((j, i) => {
    const b = h('button', '', h('li', '', l)),
      c = h('canvas', '', b),
      q = c.getContext('2d');
    c.width = c.height = 132;
    q.scale(3, 3);
    q.translate(22, 22);
    [
      () => Cast.cloud(q, 0, 2, 0.34, 0.8, 0, 0, { still: 1 }),
      () => Cast.pad(q, 0, 0, 1.5),
      () => {
        Cast.bucketL(q, 0, 2, 1.35);
      },
      () => Cast.coin(q, 0, 0, 1.35),
      () => Cast.duck(q, 0, 2, 1.25)
    ][i]();
    h('b', i + 1 + '. ' + j.name, b);
    const s = h('i', '', b);
    s.innerHTML = R.JOB_OF.map((q, k) => (q == i + 1 ? App.starSvg(App.got[k]) : '')).join('');
    s.setAttribute('aria-hidden', 'true');
    if (end) h('small', j.does, b);
    if (J == i + 1) b.className = 'on';
    b.onclick = e => {
      if (e.detail > 1) return;
      Sound.play('tap');
      App.go(i + 1);
    };
  });
  const q = h('div', '', m);
  q.id = 'more';
  if (end) {
    const a = h('p', '', q);
    h('b', END.ask, a);
    /* the two extra hard tasks open their job */
    h('b', 'Extra hard:', h('p', '', q));
    END.hard.forEach((t, i) => {
      const b = h('button', t, q);
      b.className = 'hard';
      b.onclick = () => App.go([5, 4][i]);
    });
  }
  if (n < 15 && end) {
    const b = h('button', 'Get the missing stars', q);
    b.className = 'go';
    b.id = 'miss';
    b.onclick = () => App.go(R.JOB_OF[[...Array(15).keys()].find(i => !App.got[i])]);
  }
  if (!end) {
    const b = h('button', 'See the big storm', q);
    b.className = 'go';
    b.id = 'fin';
    b.onclick = () => App.go(6);
  }
  if (n) {
    const b = h('button', 'Play again from the start', q);
    b.className = 'go';
    b.id = 'again';
    b.onclick = () => {
      if (b.dataset.sure) {
        App.reset();
        App.go(1);
      } else {
        b.dataset.sure = 1;
        b.textContent = 'All stars go out. Tap again to start over.';
      }
    };
  }
};
