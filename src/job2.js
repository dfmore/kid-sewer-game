/* job2.js: build the copy (stars 4 to 6). The real place on top, Dad's tablet with the copy under it, each dot straight below its manhole.
   Slide a finger from dot to dot, or tap one dot and then the next. */
App.scenes[2] = (() => {
  let lv = 0,
    b,
    L,
    N,
    M,
    PR,
    PC,
    isNew = {},
    lidK = [],
    drop = [],
    drag = null,
    bad = null,
    flow = 0,
    runT = -1,
    test = -1,
    cnt = null,
    sp,
    press = 0,
    mood = 0,
    sq = 0,
    arm = 0,
    here = 0;
  const lev = () => R.BL[lv],
    full = () => R.made(b) == lev().l.length;
  const T = {
    enter() {
      const k = App.goal();
      lv = k < 0 ? 2 : k - 3;
      b = R.build(lv);
      isNew = {};
      lidK = lev().n.map(() => 0);
      drop = [];
      drag = bad = cnt = null;
      runT = test = -1;
      press = mood = sq = 0;
      Sound.play('first');
      T.done = 'All stars here! This copy is as good as the town.';
    },
    state: () => ({ tested: b.tested, level: 0 }),
    busy: () => runT >= 0 || test >= 0 || drag || drop.length,
    showing: () => runT >= 0 && runT < 2.6,
    lay() {
      const { W, H } = App,
        top = App.top(),
        n = lev().n,
        rows = Math.max(...n.map(q => q[1])) + 1,
        u = Math.min(1.12, W / 375),
        mid = top + (H - top) * (lv ? 0.5 : 0.61),
        x0 = W * 0.115,
        dx = W * 0.195,
        side = !lv;
      const gapR = side ? 0 : Math.min(88, (mid - top - 66) / Math.max(1, rows - 0.45)),
        y0 = side ? 0 : Math.max(top + (rows < 3 ? 156 : 64), top + 62 + (mid - top - 66 - gapR * (rows - 0.45)) / 2),
        h2 = H - mid - 26,
        gapC = Math.min(86, (h2 - 40) / Math.max(1, rows - 0.4)),
        c0 = mid + 14 + (h2 - gapC * (rows - 1)) / 2 + (side ? -4 : 10);
      const st = top + (mid - top) * 0.54;
      L = {
        W,
        H,
        top,
        u,
        mid,
        side,
        st,
        py: st + (mid - st) * 0.56,
        dx,
        tab: [7, mid + 4, W - 14, H - mid - 12],
        cl: [W * 0.795, mid + 2]
      };
      N = n.map(([c, r]) => (side ? [x0 + c * dx, st + 6] : [x0 + c * dx, y0 + r * gapR]));
      M = n.map(([c, r]) => [x0 + c * dx, c0 + r * gapC]);
      const line = (P, dy) =>
        lev().l.map(([i, j]) => [
          [P[i][0], P[i][1] + dy],
          [P[j][0], P[j][1] + dy]
        ]);
      PR = line(N, side ? L.py - st - 6 : 0).map(q => G.path(q));
      PC = line(M, 0).map(q => G.path(q));
      L.sh = N.map(p =>
        G.path([
          [p[0], p[1] + 4],
          [p[0], L.py + 12]
        ])
      );
      sp = new Spray(200);
    },
    paint,
    step,
    draw,
    down(x, y) {
      if (lv > 1 && Math.hypot(x - L.cl[0], y - L.cl[1]) < 58 && test < 0) {
        press = 1;
        return;
      }
      const i = hit(N, x, y, 40);
      if (lev().lid && y < L.mid) {
        if (i >= 0 && lev().n[i][2] == 'h' && !b.open[i]) open(i);
        else if (y < L.mid) look(x, y);
        return;
      }
      const j = hit(M, x, y, 38);
      if (y < L.mid && i >= 0 && lv && !full() && App.goal() >= 0 && (lv < 2 || b.tested)) {
        here = 1;
        Sound.play('tap');
        App.note('Draw down here, on the tablet!');
        return;
      }
      if (j < 0 || !live(j)) {
        look(x, y);
        return;
      }
      if (full()) return;
      drag = { i: j, x, y, x0: x, y0: y, moved: 0, over: -1 };
      Sound.play('tap');
    },
    move(x, y) {
      if (press) return;
      if (!drag) return;
      drag.x = x;
      drag.y = y;
      if (!drag.moved && Math.hypot(x - drag.x0, y - drag.y0) > 12) {
        drag.moved = 1;
        b.sel = drag.i;
        b.free = 1;
      }
      if (!drag.moved) return;
      const j = hit(M, x, y, 26);
      drag.over = j;
      if (j >= 0 && j != b.sel && live(j) && R.linkOf(lv, b.sel, j) >= 0) {
        join(j);
        if (full()) drag = null;
      }
    },
    up(x, y, cancel) {
      if (press) {
        press = 0;
        if (!cancel) rainBoth();
        return;
      }
      if (!drag) return;
      const d = drag;
      drag = null;
      if (cancel) return;
      if (!d.moved) {
        join(d.i);
        return;
      }
      const j = hit(M, x, y, 30);
      if (j >= 0 && j != b.sel && live(j)) join(j);
    },
    demo() {
      const k = App.goal();
      if (k < 0 || runT >= 0 || test >= 0) return null;
      if (!lv && Object.keys(b.open).length < 4)
        return { k: 'tap', pts: N.filter((p, i) => lev().n[i][2] == 'h' && !b.open[i]).map(p => [p[0], p[1] + 4]) };
      if (lv > 1 && (!b.tested || full())) return { k: 'tap', pts: [[L.cl[0], L.cl[1] + 18]] };
      if (lv > 1) {
        if (!(App.tries[k] > 1)) return null;
      }
      const m = lev().l.findIndex((q, i) => !b.made[i]);
      if (m < 0) return null;
      if (!lv) return { k: 'drag', pts: M.slice(lev().l[m][0]) };
      const [i, j] = lev().l[m];
      return { k: 'drag', pts: [M[i], M[j]] };
    },
    parts() {
      const n = lev().n,
        f = k => n.findIndex(q => q[2] == k),
        a = [
          [lv ? 'houses' : 'houses', L.side ? N[1][0] + L.dx * 0.5 : N[0][0], L.side ? L.st - 40 : N[0][1] - 26],
          ['manhole', N[1][0], N[1][1]],
          ['node', M[2][0], M[2][1]],
          ['works', N[f('w')][0], N[f('w')][1]]
        ];
      if (lv) a.push(['tank', N[f('t')][0], N[f('t')][1]], ['pump', (N[f('t')][0] + N[f('w')][0]) / 2, N[f('t')][1]]);
      if (lv > 1) a.push(['cloud', ...L.cl]);
      return a.map(([id, x, y]) => ({ id, x, y }));
    }
  };
  const hit = (P, x, y, r) => {
    let k = -1,
      d = r;
    P.forEach((p, i) => {
      const q = Math.hypot(p[0] - x, p[1] - y);
      if (q < d) {
        d = q;
        k = i;
      }
    });
    return k;
  };
  const off = i =>
    lv &&
    lev().l.some(
      ([p, q]) => [p, q].includes(i) && lev().n[p][0] == lev().n[q][0] && Math.min(lev().n[p][1], lev().n[q][1]) < lev().n[i][1]
    )
      ? 29
      : 0;
  const live = i => !lev().lid || lev().n[i][2] != 'h' || b.open[i];
  function look(x, y) {
    let t = null,
      d = 30;
    for (const p of T.parts()) {
      const q = Math.hypot(p.x - x, p.y - y);
      if (q < d) {
        d = q;
        t = p;
      }
    }
    if (t) {
      Sound.play('tap');
      App.tag(t.id, t.x, t.y);
    }
  }
  function open(i) {
    b.open[i] = 1;
    Sound.play('lid');
    Sound.play('step');
    drop.push({ i, k: 0 });
    App.shut();
    if (Object.keys(b.open).length == 4) App.next(1);
  }
  /* the dot rule itself is R.tap */
  function join(j) {
    const a = b.sel,
      r = R.tap(b, j);
    App.shut();
    if (r == 'link') {
      const k = R.linkOf(lv, a, j);
      isNew[k] = { t: 0, rev: lev().l[k][0] != a };
      Sound.play('step');
      App.burst(M[j][0], M[j][1], 8, ['#bff6ff', '#7fe6ff', '#fff']);
      if (full()) {
        b.sel = -1;
        if (lv < 2) {
          runT = 0;
          const c = M[lev().n.length >> 1];
          App.star(3 + lv, c[0], c[1], 1);
        } else {
          cnt = null;
          App.next(2);
        }
      }
    } else if (r == 'buzz') {
      bad = { a, j, t: 0 };
      Sound.play('bad');
      App.miss();
      if (!App.hint()) App.note('No pipe between those two. Look at the real ' + (lv ? 'town.' : 'street.'));
    } else Sound.play('tap');
  }
  function rainBoth() {
    App.shut();
    test = 0;
    b.tested = 1;
    cnt = null;
    Sound.loop('rain', 0.2);
    Sound.loop('pipe', 0.1);
    Sound.play('thunder');
  }
  function tested() {
    const real = R.houses(b, true),
      copy = R.houses(b);
    cnt = [real, copy];
    test = -1;
    Sound.loop('rain', 0);
    Sound.loop('pipe', 0);
    if (real == copy) {
      runT = 0;
      Sound.play('dry');
      const c = M[5];
      if (!App.star(5, c[0], c[1], 1)) App.note('The same! Town: ' + real + ' houses. Copy: ' + copy + '.');
    } else {
      Sound.play('bad');
      App.phase = full() ? 2 : 1;
      App.miss();
      if (!App.hint()) App.say('Water from only ' + copy + ' of ' + real + ' houses arrives. Find the gaps!');
    }
  }
  /* how long after the rain starts the water sets off into pipe k: far pipes first */
  const wait = k => {
    const l = lev().l,
      dep = i => {
        const q = l.find(p => p[0] == i);
        return q ? 1 + dep(q[1]) : 0;
      };
    return (5 - dep(l[k][0])) * 0.3;
  };

  function step(dt) {
    flow += dt * 110;
    here = Math.max(0, here - dt * 0.7);
    for (const k in isNew) isNew[k].t += dt;
    if (bad && (bad.t += dt) > 0.6) bad = null;
    lidK = lidK.map((v, i) => v + ((b.open[i] ? 1 : 0) - v) * Math.min(1, dt * 6));
    drop = drop.filter(d => {
      d.k += dt * 1.7;
      if (d.k >= 1) {
        App.burst(M[d.i][0], M[d.i][1], 10, ['#bff6ff', '#fff', '#7fe6ff']);
        return false;
      }
      return true;
    });
    if (runT >= 0) {
      runT += dt;
      arm += dt;
      if (runT > 6) runT = -1;
    }
    if (test >= 0) {
      test += dt;
      if (test > 2.9) tested();
    }
    const want = test >= 0 ? 0.62 : press ? 0.4 : 0;
    mood += (want - mood) * Math.min(1, dt * 7);
    sq += ((press ? 1 : 0) - sq) * Math.min(1, dt * 12);
    if (test > 1.6 || (cnt && cnt[0] != cnt[1]))
      lev().n.forEach((q, i) => {
        if (q[2] == 'h' && !R.reaches(b, i) && !lev().l.some((p, k) => p[0] == i && b.made[k]) && Math.random() < 0.25)
          sp.add(M[i][0], M[i][1], Math.random() * 120 - 60, -60 - Math.random() * 60, 4 + Math.random() * 4, 0, 0.8);
      });
    sp.step(dt, null, 400);
  }
  function draw(o) {
    const { st, py, side } = L,
      t = App.t,
      l = lev(),
      wet = test >= 0 ? test : runT >= 0 ? 9 : -1;
    G.begin({ t, dark: mood * 0.4, neon: 0 });
    if (side) {
      N.forEach((p, i) => {
        if (l.n[i][2] == 'h' && lidK[i] > 0.02) G.pipe({ path: L.sh[i], r: 9 * Math.min(1, lidK[i] * 1.2), fill: 0 });
      });
    }
    l.l.forEach((q, k) => {
      const g = side ? lidK[q[0]] : 1;
      if (g > 0.02) {
        const [A, B] = [PR[k].pts[0], PR[k].pts[PR[k].pts.length - 1]],
          P = g > 0.98 ? PR[k] : G.path([A, [A[0] + (B[0] - A[0]) * g, A[1] + (B[1] - A[1]) * g]]);
        const w = wet >= 0 ? (wet - wait(k)) / 0.3 : -1;
        G.pipe({ path: P, r: side ? 12 : 8.5, fill: w > 0 ? (side ? 0.62 : 0.8) : 0, head: w * P.len, flow });
      }
    });
    neon(1);
    l.l.forEach((q, k) => {
      if (!b.made[k]) return;
      const nw = isNew[k],
        g = nw ? App.ease(Math.min(1, nw.t * 4)) : 1;
      let P = PC[k];
      if (g < 1) {
        let A = P.pts[0],
          B = P.pts[P.pts.length - 1];
        if (nw.rev) [A, B] = [B, A];
        P = G.path([A, [A[0] + (B[0] - A[0]) * g, A[1] + (B[1] - A[1]) * g]]);
      }
      const w = wet >= 0 ? (wet - wait(k)) / 0.3 : -1,
        ok = R.reaches(b, q[0]) || l.n[q[0]][2] == 't';
      G.pipe({
        path: P,
        r: 9.5 + (nw ? Math.max(0, 0.5 - nw.t) * 9 : 0),
        fill: w > 0 ? 0.8 : 0,
        head: w * P.len,
        flow,
        glass: 1,
        dirt: 0,
        stat: cnt && !ok ? [0.35, 0.9, 1, 0.1] : [0.35, 0.9, 1, 0.35]
      });
    });
    if (drag && drag.moved && b.sel >= 0) {
      const A = M[b.sel];
      if (Math.hypot(A[0] - drag.x, A[1] - drag.y) > 6)
        G.pipe({
          path: G.path([A, [drag.x, drag.y]]),
          r: 7,
          fill: 0,
          glass: 1,
          stat:
            drag.over >= 0 && drag.over != b.sel && R.linkOf(lv, b.sel, drag.over) < 0
              ? [1, 0.3, 0.27, 0.8]
              : [0.5, 0.95, 1, 0.55]
        });
    }
    if (bad) G.pipe({ path: G.path([M[bad.a], M[bad.j]]), r: 7, fill: 0, glass: 1, stat: [1, 0.25, 0.22, 1 - bad.t * 1.4] });
    sp.draw();
    neon(0);
    if (side) App.sky(0.9);
    /* the real place */
    l.n.forEach((q, i) => {
      const [x, y] = N[i];
      if (q[2] == 'h' && l.lid) {
        const k = lidK[i];
        o.fillStyle = '#12102a';
        o.beginPath();
        o.ellipse(x, y, 15, 6.4, 0, 0, 7);
        o.fill();
        if (k > 0.3) {
          const q = o.createLinearGradient(0, y - 58, 0, y);
          q.addColorStop(0, 'rgba(150,240,255,0)');
          q.addColorStop(1, 'rgba(150,240,255,' + (k - 0.3) * 0.75 + ')');
          o.fillStyle = q;
          o.beginPath();
          o.moveTo(x - 11, y);
          o.lineTo(x - 20, y - 58);
          o.lineTo(x + 20, y - 58);
          o.lineTo(x + 11, y);
          o.fill();
        }
        o.save();
        o.translate(x + k * 23, y + k * 4 - Math.sin(k * 3.14) * 14);
        o.rotate(k * 0.25);
        lid(o, 17, 7.4);
        o.restore();
        if (!b.open[i] && App.goal() == 3) {
          o.save();
          o.strokeStyle = 'rgba(255,229,138,' + (0.35 + 0.35 * Math.sin(t * 4 + i)) + ')';
          o.lineWidth = 3;
          o.beginPath();
          o.ellipse(x, y, 23, 12, 0, 0, 7);
          o.stroke();
          o.restore();
        }
      } else if (q[2] == 'h') {
        o.save();
        o.translate(x, y);
        lid(o, 9.5, 8.6);
        o.restore();
      }
      if (q[2] == 't' || q[2] == 'w') big(o, x, side ? py : y, q[2], 0, wet);
    });
    pumpOn(o, N, side ? py - st - 6 : 0, 0);
    if (test >= 0)
      l.n.forEach((q, i) => {
        if (q[2] == 'h')
          for (const [P, c] of [
            [N, 'rgba(200,225,255,.8)'],
            [M, 'rgba(140,235,255,.8)']
          ]) {
            o.strokeStyle = c;
            o.lineWidth = 1.6;
            o.beginPath();
            for (let j = 0; j < 7; j++) {
              const a = P[i][0] - 20 + ((j * 37) % 40),
                y = P[i][1] - 62 + ((j * 23 + t * 190) % 44);
              o.moveTo(a, y);
              o.lineTo(a - 2, y + 9);
            }
            o.stroke();
          }
      });
    if (here > 0) {
      const [x, y, w, h] = L.tab;
      o.save();
      o.globalAlpha = Math.abs(Math.sin(here * 9));
      o.strokeStyle = '#ffe58a';
      o.lineWidth = 6;
      o.strokeRect(x + 6, y + 6, w - 12, h - 12);
      o.restore();
    }
    /* where to begin */
    if (lv < 2 && !R.made(b) && !drag && b.sel < 0 && live(0) && !drop.length && (lv || Object.keys(b.open).length == 4)) {
      const q = (t * 0.9) % 1;
      o.strokeStyle = 'rgba(255,229,138,' + (1 - q) + ')';
      o.lineWidth = 4;
      o.beginPath();
      o.arc(M[0][0], M[0][1], 12 + q * 20, 0, 7);
      o.stroke();
    }
    /* the copy: dots of light */
    for (const d of drop) {
      const k = App.ease(d.k),
        p = N[d.i],
        q = M[d.i];
      Cast.glow(o, p[0], p[1] + (q[1] - p[1]) * k, 26, 'rgba(140,240,255,.9)');
      o.fillStyle = '#fff';
      o.beginPath();
      o.arc(p[0], p[1] + (q[1] - p[1]) * k, 7, 0, 7);
      o.fill();
    }
    l.n.forEach((q, i) => {
      const [x, y] = M[i],
        sel = b.sel == i || (drag && drag.i == i);
      if (!live(i) || drop.some(d => d.i == i)) {
        if (q[2] == 'h') {
          o.strokeStyle = 'rgba(140,220,255,.35)';
          o.lineWidth = 1.5;
          o.setLineDash([3, 4]);
          o.beginPath();
          o.arc(x, y, 9, 0, 7);
          o.stroke();
          o.setLineDash([]);
        }
        return;
      }
      const ok = R.reaches(b, i),
        c = cnt && q[2] == 'h' ? (ok ? '#7dffb0' : '#ff6a5e') : '#fff';
      Cast.glow(
        o,
        x,
        y,
        sel ? 42 : 26,
        cnt && q[2] == 'h' && !ok ? 'rgba(255,90,80,.9)' : 'rgba(110,225,255,.8)',
        sel ? 0.95 : 0.6
      );
      if (q[2] == 'h') {
        o.fillStyle = c;
        o.beginPath();
        o.arc(x, y, (sel ? 11 : 9.5) + (sel ? Math.sin(t * 8) : 0), 0, 7);
        o.fill();
        if (cnt && !ok) {
          o.strokeStyle = '#4a0f1c';
          o.lineWidth = 2.6;
          o.beginPath();
          o.moveTo(x - 4, y - 4);
          o.lineTo(x + 4, y + 4);
          o.moveTo(x + 4, y - 4);
          o.lineTo(x - 4, y + 4);
          o.stroke();
        }
      } else big(o, x, y, q[2], 1, wet);
      if (sel) {
        o.strokeStyle = '#ffe58a';
        o.lineWidth = 3.5;
        o.beginPath();
        o.arc(x, y, 18 + Math.sin(t * 6), 0, 7);
        o.stroke();
      }
    });
    pumpOn(o, M, 0, 1);
    /* where the water of the copy stops: it drips out of the open end. After two misses the gap itself shows */
    if (cnt && cnt[0] != cnt[1])
      l.l.forEach(([i, j], k) => {
        if (b.made[k]) return;
        const q = (t * 0.8) % 1,
          [x, y] = M[i];
        o.strokeStyle = 'rgba(255,140,120,' + (1 - q) + ')';
        o.lineWidth = 5;
        o.beginPath();
        o.arc(x, y, 12 + q * 22, 0, 7);
        o.stroke();
        if (App.tries[5] > 1) {
          o.save();
          o.strokeStyle = 'rgba(255,229,138,' + (0.45 + 0.4 * Math.sin(t * 5)) + ')';
          o.lineWidth = 5;
          o.setLineDash([3, 11]);
          o.lineCap = 'round';
          for (const P of [N, M]) {
            o.beginPath();
            o.moveTo(...P[i]);
            o.lineTo(...P[j]);
            o.stroke();
          }
          o.restore();
        }
      });
    /* the tablet sleeps until the lids are open */
    if (!lv && Object.keys(b.open).length < 4) {
      const [x, y, w, h] = L.tab;
      o.fillStyle = 'rgba(8,10,34,' + (0.5 - 0.1 * Object.keys(b.open).length) + ')';
      o.fillRect(x + 8, y + 8, w - 16, h - 16);
    }
    if (cnt) {
      const i = l.n.findIndex(q => q[2] == 't');
      tally(o, N[i][0] - 12, N[i][1] - 34, cnt[0], 1);
      tally(o, M[i][0] - 12, M[i][1] - 34, cnt[1], cnt[0] == cnt[1]);
    }
    if (lv > 1) Cast.cloud(o, L.cl[0], L.cl[1] + Math.sin(t * 1.3) * 2, 0.62, mood, sq, t, { still: App.still });
  }
  const neon = v => G.neon(v);
  function lid(o, a, h) {
    o.fillStyle = '#4f5878';
    o.beginPath();
    o.ellipse(0, 2.5, a, h, 0, 0, 7);
    o.fill();
    o.fillStyle = '#aab4c8';
    o.beginPath();
    o.ellipse(0, 0, a, h, 0, 0, 7);
    o.fill();
    o.strokeStyle = '#5b6588';
    o.lineWidth = 1.5;
    o.beginPath();
    o.ellipse(0, 0, a * 0.7, h * 0.7, 0, 0, 7);
    for (const k of [-0.35, 0, 0.35]) {
      o.moveTo(a * k, -h * 0.6);
      o.lineTo(a * k, h * 0.6);
      o.moveTo(-a * 0.6, h * k);
      o.lineTo(a * 0.6, h * k);
    }
    o.stroke();
  }
  /* the tank and the works, painted or of light */
  function big(o, x, y, k, g, wet) {
    o.save();
    o.translate(x, y);
    o.lineWidth = 2.6;
    const w = App.scenes[3].label;
    if (k == 't') {
      o.fillStyle = g ? '#0d2f5a' : '#3a2742';
      o.strokeStyle = g ? '#dffbff' : '#ffd9b0';
      o.beginPath();
      o.rect(-15, -14, 30, 28);
      o.fill();
      const h = wet >= 0 ? 18 : 10;
      o.fillStyle = g ? '#4fd8f0' : '#b98038';
      o.fillRect(-13.5, 12.5 - h, 27, h);
      o.beginPath();
      o.rect(-15, -14, 30, 28);
      o.stroke();
      w(o, 'tank', 0, 30, 13.5, g ? '#d5f4ff' : '#fff3dc', 700);
    } else {
      Cast.works(o, 0, 0, 0.95, arm * 1.4, g);
      w(o, 'works', 0, 31, 13.5, g ? '#d5f4ff' : '#fff3dc', 700);
    }
    o.restore();
  }
  function pumpOn(o, P, dy, g) {
    const k = lev().l.findIndex(q => q[2]);
    if (k < 0 || (g && !b.made[k])) return;
    const [i, j] = lev().l[k],
      x = (P[i][0] + P[j][0]) / 2 + 1,
      y = (P[i][1] + P[j][1]) / 2 + dy;
    Cast.pump(o, x, y, 0.58, App.t * (runT >= 0 || test >= 0 ? 6 : 0));
    App.scenes[3].label(o, 'pump', x, y - 18, 13.5, g ? '#d5f4ff' : '#fff3dc', 700);
  }
  function tally(o, x, y, n, ok) {
    o.save();
    o.translate(x, y);
    o.fillStyle = ok ? '#fff8e8' : '#ff8a7a';
    o.strokeStyle = '#1b1830';
    o.lineWidth = 2;
    o.beginPath();
    o.rect(-27, -15, 54, 28);
    o.fill();
    o.stroke();
    o.fillStyle = '#1b1830';
    o.beginPath();
    o.moveTo(-22, 0);
    o.lineTo(-13, -9);
    o.lineTo(-4, 0);
    o.lineTo(-6, 0);
    o.lineTo(-6, 8);
    o.lineTo(-20, 8);
    o.lineTo(-20, 0);
    o.fill();
    o.font = '900 20px ui-rounded,system-ui,sans-serif';
    o.textAlign = 'center';
    o.fillText(n, 11, 6.5);
    o.restore();
  }

  function paint() {
    const { W, H, st, mid, u, side, dx } = L,
      a = new Art(W, H, App.D, 21 + lv),
      c = a.c,
      HO = App.scenes[3].HOUSE,
      l = lev();
    if (side) {
      a.sky(
        st + 10,
        ['#101636', '#1f2c62', '#4b5195', '#a9709a', '#f0a07c', '#f9c47c'],
        ['#6f83cf', '#ffcf9a', '#16204a', '#c98aa8']
      );
      a.hill(st - 56, 10, '#4d4a86', ['#6d66a8', '#33346c'], 1);
      a.hill(st - 32, 8, '#353869', ['#575394', '#24274f'], 1.7);
      a.tree(W * 0.02, st - 6, 1, ['#3a8a78', '#1c4a5a']);
      a.house(W * 0.93, st - 5, 40 * u, 40 * u, {
        wall: '#a9b6d6',
        wall2: '#7c88b4',
        roof: '#2f4a7a',
        roofHi: '#4a6fa5',
        door: '#ffb347',
        lit: 3,
        doorR: 1
      });
      for (let i = 0; i < 4; i++) a.house(N[i][0] + dx * 0.5, st - 5, 44 * u, [50, 44, 60, 46][i] * u, HO[i]);
      a.poly([
        [-5, st - 7],
        [W + 5, st - 7],
        [W + 5, st + 20],
        [-5, st + 20]
      ]).fill(a.lin(0, st - 7, 0, st + 20, '#7a74a8', '#4b4876'));
      a.in(() => {
        a.dabs(0, st - 7, W, 26, ['#a29bcc', '#3f3b68', '#7a74a8'], 200, 18, 0, 0.28, 2.6);
        for (let i = 0; i < 4; i++) a.glow(N[i][0] + dx * 0.5, st - 2, 30, '#ffb347', 0.7);
      });
      a.poly([
        [-5, st + 18],
        [W + 5, st + 18],
        [W + 5, st + 22],
        [-5, st + 22]
      ]).fill('#2f2a50');
      a.soil(st + 21, mid + 40, ['#74464c', '#5f3b4e', '#4b304c'], ['#9a6456', '#b97c60', '#80506a']);
      a.roots(W * 0.02, st + 22, 0.9, '#3a2335');
    } else {
      c.fillStyle = a.lin(0, 0, 0, mid, '#1d4a55', '#2b6a62');
      c.fillRect(0, 0, W, mid + 40);
      a.dabs(0, 0, W, mid + 30, ['#3f8a72', '#1a3f52', '#5aa07c', '#24605f'], 420, 26, 0.4, 0.2, 8);
      for (let i = 0; i < 26; i++) {
        const x = a.r(W),
          y = a.r(L.top, mid);
        if (
          !N.some(p => Math.hypot(p[0] - x, p[1] - 8 - y) < 40) &&
          !l.l.some(([i, j]) => {
            const A = N[i],
              B = N[j];
            return (
              x > Math.min(A[0], B[0]) - 16 &&
              x < Math.max(A[0], B[0]) + 16 &&
              y > Math.min(A[1], B[1]) - 12 &&
              y < Math.max(A[1], B[1]) + 34
            );
          })
        )
          a.tree(x, y + 14, 0.62 * a.r(0.7, 1.1), ['#3fae8a', '#1c4a5a']);
      }
      for (const w of [30, 25])
        l.l.forEach(([i, j]) => {
          c.strokeStyle = w > 26 ? '#1d3348' : '#6f6a9c';
          c.lineWidth = w;
          c.beginPath();
          c.moveTo(...N[i]);
          c.lineTo(...N[j]);
          c.stroke();
        });
      l.l.forEach(([i, j]) =>
        a.dabs(
          Math.min(N[i][0], N[j][0]),
          Math.min(N[i][1], N[j][1]) - 10,
          Math.abs(N[i][0] - N[j][0]) + 2,
          Math.abs(N[i][1] - N[j][1]) + 18,
          ['#a29bcc', '#4b4876'],
          24,
          12,
          0,
          0.2,
          2
        )
      );
      l.n.forEach((q, i) => {
        if (q[2] == 'h') {
          a.house(N[i][0] - 1 + off(i), N[i][1] - 14, 30 * u, (24 + ((i * 7) % 9)) * u, HO[i % 4]);
          a.glow(N[i][0] + off(i), N[i][1] - 6, 26, '#ffb347', 0.45);
        }
      });
    }
    a.sign(10, side ? L.top + 18 : mid - 34, side ? 'Drip Road' : 'Puddlewick');
    a.grain(0.24);
    /* Dad's tablet */
    const [x, y, w, h] = L.tab;
    c.save();
    c.shadowColor = 'rgba(6,8,34,.8)';
    c.shadowBlur = 22 * App.D;
    round(c, x, y, w, h, 24);
    c.fillStyle = '#1b1830';
    c.fill();
    c.restore();
    round(c, x + 1, y + 1, w - 2, h - 2, 23);
    c.strokeStyle = '#6a6a9a';
    c.lineWidth = 1.6;
    c.stroke();
    c.save();
    round(c, x + 8, y + 8, w - 16, h - 16, 17);
    c.clip();
    c.fillStyle = a.lin(0, y, 0, y + h, '#123a6c', '#0a1638');
    c.fillRect(x, y, w, h);
    a.squares(x, y, w, h, 0.13);
    a.glow(W / 2, y + h * 0.4, W * 0.6, '#2a8fd0', 0.35);
    if (lv)
      l.n.forEach((q, i) => {
        if (q[2] == 'h') {
          c.globalAlpha = 0.55;
          a.glassHouse(M[i][0] + off(i), M[i][1] - 13, 24, 19, HO[i % 4]);
          c.globalAlpha = 1;
        }
      });
    else {
      c.globalAlpha = 0.5;
      for (let i = 0; i < 4; i++) a.glassHouse(M[i][0] + dx * 0.5, M[i][1] - 18, 36 * u, [40, 35, 50, 37][i] * u, HO[i]);
      c.globalAlpha = 1;
    }
    c.restore();
    App.scenes[3].label(
      c,
      'the copy',
      side ? x + w - 50 : W * 0.7,
      side ? y + 30 : Math.max(...M.map(p => p[1])) + 5,
      14,
      '#a8e8ff',
      700
    );
    if (side) App.scenes[3].label(c, 'the real street', 62, L.top + 60, 13.5, '#fff3dc', 700);
    else App.scenes[3].label(c, 'the real town', 168, mid - 16, 13.5, '#fff3dc', 700);
    hands(a, x, y, w, h);
    G.paint('a', a.cv);
  }
  /* Dad holds the tablet: a thumb on each side, the sleeves of his orange jacket below */
  function hands(a, x, y, w, h) {
    const c = a.c;
    for (const d of [-1, 1]) {
      c.save();
      c.translate(d < 0 ? 0 : a.w, y + h - 6);
      c.scale(-d, 1);
      a.shape([
        [-12, -34],
        [6, -30],
        [15, -12],
        [16, 30],
        [-12, 52]
      ]).fill(a.lin(-8, 0, 16, 0, '#e8662f', '#ff9b45'));
      a.in(() => {
        a.dabs(-12, -36, 32, 90, ['#ffc27a', '#c94a28'], 30, 10, 1.2, 0.3, 3);
        c.fillStyle = '#ffe9a8';
        c.fillRect(-12, -4, 32, 5);
      });
      a.shape([
        [-8, -58],
        [4, -64],
        [14, -72],
        [23, -86],
        [31, -90],
        [36, -84],
        [33, -70],
        [24, -52],
        [15, -36],
        [4, -26],
        [-8, -26]
      ]).fill(a.lin(0, -80, 24, -30, '#ffcaa2', '#e39a72'));
      a.shape([
        [26, -84],
        [31, -88],
        [34, -83],
        [31, -76],
        [26, -77]
      ]).fill('#ffe6d2');
      c.restore();
    }
  }
  function round(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  return T;
})();
