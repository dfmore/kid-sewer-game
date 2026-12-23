/* app.js: the shell round the five jobs. It owns the loop, the touch, the wave between jobs, the bubble, the ghost hand, the stars and the star map.
   A scene is an object with: paint() makes the still picture, step(dt), draw(o), and as needed enter(level), leave(), down/move/up(x,y), demo(), parts(), pick(id). */
const $ = id => document.getElementById(id);
const App = (() => {
  const A = {
    W: 0,
    H: 0,
    D: 1,
    t: 0,
    job: 1,
    got: [],
    plans: {},
    tries: {},
    phase: 0,
    wait: 0,
    scene: null,
    scenes: {},
    still: matchMedia('(prefers-reduced-motion:reduce)').matches,
    test: /[#&]test/.test(location.hash)
  };
  let o,
    last = 0,
    idle = 0,
    seen = {},
    handT = -1,
    tr = null,
    fly = null,
    bits = [],
    tagT = 0,
    look = 0,
    down = 0,
    slow = 0,
    frames = 0,
    KEY = 'what-my-dad-does';
  const ease = k => (k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k));
  A.ease = ease;
  A.count = () => A.got.filter(Boolean).length;
  A.goal = () => R.cur(A.job, A.got);

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(A.got.map(g => (g ? 1 : 0))));
      localStorage.setItem(KEY + '-plans', JSON.stringify(A.plans));
    } catch (e) {}
  }
  function load() {
    try {
      const g = JSON.parse(localStorage.getItem(KEY));
      if (Array.isArray(g)) for (let i = 0; i < 15; i++) A.got[i] = g[i] ? 1 : 0;
      A.plans = JSON.parse(localStorage.getItem(KEY + '-plans')) || {};
    } catch (e) {}
  }

  /* ---- sizes and pictures ---- */
  function fit() {
    const b = $('app').getBoundingClientRect();
    A.W = b.width;
    A.H = b.height;
    A.D = Math.min(A.maxD || 2, window.devicePixelRatio || 1);
    const c = $('ov');
    c.width = Math.round(A.W * A.D);
    c.height = Math.round(A.H * A.D);
    o = c.getContext('2d');
    A.o = o;
    G.size(A.W, A.H, A.D);
    Cast.init(A.D);
    if (A.scene) {
      A.scene.lay && A.scene.lay();
      A.repaint();
    }
  }
  A.top = () => 66 + (parseFloat(getComputedStyle($('hud')).paddingTop) || 8) - 8;
  A.repaint = () => {
    G.paint('b');
    G.paint('f');
    A.scene.paint();
  };

  /* ---- moving between jobs: a wave rises, the picture changes under it, the wave falls ---- */
  A.go = (job, level) => {
    if (tr) return;
    A.shut();
    $('map').hidden = true;
    Sound.play('whoosh');
    tr = { k: 0, up: 1, job: job != A.job || !A.scene || A.scene == A.scenes[0] ? job : 0, f: () => enter(job, level) };
  };
  function enter(job, level) {
    if (A.scene && A.scene.leave) A.scene.leave();
    Sound.loop('rain', 0);
    Sound.loop('pipe', 0);
    A.job = job;
    A.phase = 0;
    A.wait = 0;
    fly = null;
    bits = [];
    setLook(0);
    tag();
    A.scene = A.scenes[job];
    A.scene.enter(level);
    A.scene.lay();
    A.repaint();
    $('hud').hidden = !job || job > 5 || !!tr;
    $('pret').hidden = !job || job > 5;
    if (job) A.say();
    handT = -1;
    idle = 0;
  }

  /* ---- words ---- */
  A.hint = () => {
    const k = A.goal(),
      S = A.scene;
    if (k < 0) return '';
    const h = R.hint(
      Object.assign(
        { k, tries: A.tries[k] || 0, tested: 0, x2: 0, job: A.job, level: 0, ps: [0, 0, 0, 0], tk: [0, 0, 0, 0] },
        S.state ? S.state() : {}
      )
    );
    return !h ? '' : h == 'goal' ? GOALS[k].hint : h == 'goal1' ? GOALS[1].hint : HINTS[h];
  };
  A.say = txt => {
    back = 0;
    const k = A.goal(),
      h = A.hint();
    let s =
      txt ||
      (h
        ? 'Hint: ' + h
        : k < 0
          ? A.scene.done || 'All stars here! Play on, or tap the stars.'
          : (A.scene.goalText && A.scene.goalText(k)) ||
            [].concat(GOALS[k].say)[Math.min(A.phase, [].concat(GOALS[k].say).length - 1)]);
    const e = $('say');
    if (les || e.textContent == s) return;
    e.textContent = s;
    e.classList.remove('new');
    void e.offsetWidth;
    e.classList.add('new');
  };
  /* a short word on what just happened. After a while the goal, or its hint, comes back */
  let back = 0;
  A.note = txt => {
    A.say(txt);
    back = A.t + 2.8 + txt.length / 15;
  };
  A.next = p => {
    if (A.phase != p) {
      A.phase = p;
      A.say();
      handT = -1;
      idle = 0;
    }
  };
  A.miss = () => {
    const k = A.goal();
    if (k >= 0 && !A.wait) {
      A.tries[k] = (A.tries[k] || 0) + 1;
      A.say();
      idle = 3;
    }
  };
  /* what a touched part is. No id: put the words away */
  function tag(id, x, y, extra) {
    const e = $('tag');
    if (!id) {
      e.hidden = true;
      tagT = 0;
      return;
    }
    const [n, w] = PARTS[id];
    e.textContent = '';
    const b = document.createElement('b');
    b.textContent = n;
    e.append(b, (extra || '') + w);
    e.hidden = false;
    e.style.animation = 'none';
    void e.offsetWidth;
    e.style.animation = '';
    const h = e.offsetHeight,
      w2 = e.offsetWidth;
    let ty = y - h - 26;
    if (ty < A.top() + 4) ty = Math.min(A.H - h - 10, y + 30);
    e.style.left = Math.max(12, Math.min(A.W - w2 - 12, x - w2 / 2)) + 'px';
    e.style.top = ty + 'px';
    tagT = A.t + 2.6 + w.length / 12;
  }
  A.tag = tag;
  function setLook(v) {
    look = v;
    $('ask').setAttribute('aria-pressed', !!v);
    if (!v) tag();
    if (A.scene && A.scene.looking) A.scene.looking(!!v);
  }
  Object.defineProperty(A, 'look', { get: () => look });

  /* ---- stars ---- */
  const box = () => {
    const w = Math.min(A.W * 0.74, 330);
    return [A.W / 2 - w / 2 - 14, A.top() + 8, w];
  };
  A.starAt = i => {
    const b = box(),
      p = SKY.at[i];
    return [b[0] + p[0] * b[2], b[1] + p[1] * b[2] * 0.62];
  };
  /* the stars in the sky of a scene: al 0..1, less when it rains */
  A.sky = (al = 1) => {
    for (let i = 0; i < 15; i++) {
      const [x, y] = A.starAt(i),
        won = A.got[i] && !(fly && fly.i == i && fly.k < 1);
      if (won) {
        const tw = A.still ? 1 : 0.8 + 0.2 * Math.sin(A.t * 2 + i * 1.7);
        Cast.glow(o, x, y, 20, 'rgba(255,220,130,.8)', al * tw * 0.7);
        o.globalAlpha = al;
        Cast.star(o, x, y, 5.4 * tw, i);
        o.globalAlpha = 1;
      } else {
        o.globalAlpha = al * 0.35;
        o.fillStyle = '#cfd6ff';
        o.beginPath();
        o.arc(x, y, 1.5, 0, 7);
        o.fill();
        o.globalAlpha = 1;
      }
    }
  };
  /* star i is won at place x,y: it flies up to its own place in the sky, then the card says what the child found out */
  A.star = (i, x, y, end) => {
    if (A.got[i]) return false;
    A.got[i] = 1;
    save();
    A.phase = 0;
    handT = -1;
    const p = A.starAt(i);
    fly = { i, x, y, tx: p[0], ty: p[1], k: 0 };
    Sound.play('star');
    A.burst(x, y, 26);
    icons();
    A.wait = end ? 1 : 0;
    card(i, end);
    return true;
  };
  A.burst = (x, y, n, col) => {
    if (A.still) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.3,
        v = 60 + Math.random() * 190;
      bits.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 60,
        a: 0,
        l: 0.6 + Math.random() * 0.7,
        r: 1.6 + Math.random() * 3.4,
        c: col || ['#ffe58a', '#fff6d8', '#ffb347', '#9ff2ff'][i % 4]
      });
    }
  };
  /* what the child found out: said in the bubble once the star has landed. A button comes only when the next picture waits */
  let les = null;
  function card(i, end) {
    const got = (A.scene.lessonText && A.scene.lessonText(i)) || GOALS[i].got,
      first = les && A.t - les.t0 < 0.3 ? les.txt : '';
    les = { i, end, t0: A.t, txt: first || got, then: first ? got : '', on: 0 };
  }
  function lesson() {
    les.on = A.t;
    tag();
    const e = $('say');
    e.textContent = les.txt;
    e.className = 'got';
    void e.offsetWidth;
    e.classList.add('new');
    if (A.scene.lesson) A.scene.lesson(les.i);
    if (les.end || A.goal() < 0) {
      const b = $('card').querySelector('button'),
        k = A.goal();
      b.textContent = k >= 0 ? 'Next street' : A.job > 4 ? 'The big storm is coming!' : 'Next: ' + JOBS[A.job].name;
      if (k >= 0 && A.job == 2) b.textContent = 'Next';
      b.onclick = () => {
        Sound.play('tap');
        A.go(k < 0 ? A.job + 1 : A.job);
      };
      $('card').hidden = false;
      $('pret').hidden = true;
    }
  }
  A.shut = () => {
    if (!les) return;
    const on = les.on;
    les = null;
    $('card').hidden = true;
    $('pret').hidden = false;
    $('say').className = '';
    if (on) {
      A.say();
      idle = Math.max(idle, 0.3);
    }
  };
  A.carded = () => !!les;
  const starSvg = on =>
    '<svg viewBox="0 0 24 24"><path d="M12 2.6l2.8 6 6.6.8-4.9 4.5 1.3 6.5L12 17.2l-5.8 3.2 1.3-6.5L2.6 9.4l6.6-.8z" fill="' +
    (on ? '#ffd23f' : 'none') +
    '" stroke="' +
    (on ? '#ffd23f' : '#cfd6ff') +
    '" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  A.starSvg = starSvg;
  function icons() {
    $('stars').innerHTML =
      '<svg viewBox="0 0 40 28" style="width:34px;height:23px"><g stroke="#aeb6e8" stroke-width=".9" fill="none" opacity=".8">' +
      SKY.lines
        .map(
          l =>
            '<path d="M' +
            l
              .map(q => {
                const p = q.length ? q : SKY.at[q];
                return (2 + p[0] * 36).toFixed(1) + ' ' + (2 + p[1] * 36).toFixed(1);
              })
              .join('L') +
            '"/>'
        )
        .join('') +
      '</g>' +
      SKY.at
        .map(
          (p, i) =>
            '<circle cx="' +
            (2 + p[0] * 36) +
            '" cy="' +
            (2 + p[1] * 36) +
            '" r="' +
            (A.got[i] ? 2.3 : 1) +
            '" fill="' +
            (A.got[i] ? '#ffd23f' : '#cfd6ff') +
            '"/>'
        )
        .join('') +
      '</svg><b>' +
      A.count() +
      '/15</b>';
    $('stars').setAttribute('aria-label', 'Stars and jobs. ' + A.count() + ' of 15 stars');
    $('snd').innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.4L12 18.5v-13L7.4 9.5z" fill="currentColor"/>' +
      (Sound.mute ? '<path d="M16 9.5l5 5m0-5l-5 5"/>' : '<path d="M15.5 9.2a4 4 0 0 1 0 5.6M18.3 6.6a8 8 0 0 1 0 10.8"/>') +
      '</svg>';
    $('snd').setAttribute('aria-pressed', !Sound.mute);
  }
  A.icons = icons;

  /* ---- the ghost hand: shows the touch that is wanted, when the child waits ---- */
  function hand(dt) {
    if (tr || down || les || look || !A.scene.demo) {
      handT = -1;
      return;
    }
    const d = A.scene.demo();
    if (!d) {
      handT = -1;
      return;
    }
    const key = A.job + ':' + A.goal() + ':' + A.phase,
      wait = seen[key] ? 5.5 : 1.1;
    if (idle < wait) {
      handT = -1;
      return;
    }
    if (handT < 0) handT = 0;
    handT += dt;
    seen[key] = 1;
    const c = handT % 2.8,
      P = d.pts,
      a = Math.min(1, c * 4) * Math.min(1, (2.8 - c) * 3);
    let x = P[0][0],
      y = P[0][1],
      press = 0;
    if (d.k == 'drag') {
      const k = ease((c - 0.5) / 1.6) * (P.length - 1),
        i = Math.min(P.length - 2, k | 0);
      x = P[i][0] + (P[i + 1][0] - P[i][0]) * (k - i);
      y = P[i][1] + (P[i + 1][1] - P[i][1]) * (k - i);
      press = c > 0.35 && c < 2.2 ? 1 : 0;
      o.save();
      o.globalAlpha = 0.7 * a;
      o.strokeStyle = '#ffe58a';
      o.lineWidth = 7;
      o.lineCap = 'round';
      o.beginPath();
      o.moveTo(P[0][0], P[0][1]);
      for (let j = 1; j <= (k | 0); j++) o.lineTo(P[j][0], P[j][1]);
      o.lineTo(x, y);
      o.stroke();
      o.restore();
    } else if (d.k == 'hold') press = c > 0.5 && c < 2.1 ? 1 : 0;
    else {
      const i = Math.floor(handT / 2.8) % P.length;
      x = P[i][0];
      y = P[i][1];
      press = (c > 0.8 && c < 1.05) || (c > 1.4 && c < 1.65) ? 1 : 0;
    }
    if (press || d.k == 'hold') {
      o.save();
      const g = d.k == 'hold' ? ease((c - 0.5) / 1.5) : 0.4;
      o.globalAlpha = a * (press ? 0.9 : 0.4);
      o.strokeStyle = '#ffe58a';
      o.lineWidth = 4;
      o.beginPath();
      o.arc(x, y, 14 + g * 22, 0, 7);
      o.stroke();
      o.globalAlpha *= 0.35;
      o.fillStyle = '#ffe58a';
      o.fill();
      o.restore();
    }
    Cast.hand(o, x, y + (press ? 0 : 9), press ? 0.94 : 1, d.r || 0, a);
  }

  /* ---- the loop ---- */
  function frame(now) {
    requestAnimationFrame(frame);
    now /= 1000;
    let dt = now - last;
    if (document.hidden) {
      last = now;
      return;
    }
    if (dt < 0.0095) return; /* 60 pictures a second are enough on a 120 Hz screen */
    /* when nothing happens for a while, the picture breathes more slowly and saves the battery */
    const rest = idle > 90 ? 1 / 6 : idle > 25 && !(A.scene.busy && A.scene.busy()) ? 1 / 20 : 0;
    if (dt < rest) return;
    last = now;
    if (A.maxD != 1.25 && dt > 0 && !rest) {
      slow = slow * 0.97 + Math.min(0.1, dt) * 0.03;
      if (++frames > 150 && slow > 1 / 34) {
        A.maxD = A.maxD == 1.5 ? 1.25 : 1.5;
        frames = 0;
        slow = 0;
        if (A.maxD < A.D) fit();
      }
    }
    A.tick(Math.min(0.05, dt || 0.016));
  }
  /* one step of time, then the picture (quiet: no picture, for the tests) */
  A.tick = (dt, quiet) => {
    A.t += dt;
    idle += dt;
    const S = A.scene;
    S.step(dt);
    if (!quiet) Sound.music(S.busy && S.busy() && A.job ? 0.45 : 0.9);
    if (tr) {
      tr.k += dt / (A.still ? 0.25 : 0.55);
      if (tr.up && tr.k >= 1) {
        tr.f();
        tr.up = 0;
        tr.k = tr.job > 0 && tr.job < 6 ? -1.6 : 0;
      } else if (!tr.up && tr.k >= 1) tr = null;
      if (tr && !tr.up && tr.k > 0 && A.job && A.job < 6) $('hud').hidden = false;
    }
    bits = bits.filter(b => {
      b.a += dt;
      b.vy += 260 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      return b.a < b.l;
    });
    if (fly && (fly.k += dt / (A.still ? 0.01 : 1.25)) >= 1) {
      A.burst(fly.tx, fly.ty, 14);
      Sound.play('lit', fly.i);
      fly = null;
    }
    if (tagT && A.t > tagT) tag();
    if (back && A.t > back) {
      back = 0;
      A.say();
    }
    /* the words wait for the star to land and for the scene to finish its show */
    if (les && !les.on && A.t - les.t0 > (A.still ? 0.3 : 1.3) && !(A.scene.showing && A.scene.showing())) lesson();
    /* two stars at once: two sentences, one after the other */
    if (les && les.on && les.then && A.t - les.on > 2.4 + les.txt.length / 18) {
      les.txt = les.then;
      les.then = '';
      lesson();
    }
    if (les && les.on && !les.then && !les.end && A.goal() >= 0 && A.t - les.on > 2.4 + les.txt.length / 19) A.shut();
    if (!quiet) picture(dt);
  };
  function picture(dt) {
    o.setTransform(A.D, 0, 0, A.D, 0, 0);
    o.clearRect(0, 0, A.W, A.H);
    A.scene.draw(o);
    hand(dt);
    if (look && A.scene.parts)
      for (const p of A.scene.parts()) {
        const q = 0.5 + 0.5 * Math.sin(A.t * 4 + p.x);
        o.save();
        o.strokeStyle = '#ffd166';
        o.lineWidth = 3;
        o.fillStyle = 'rgba(27,31,74,.72)';
        o.beginPath();
        o.arc(p.x, p.y, 13 + q * 2, 0, 7);
        o.fill();
        o.stroke();
        o.fillStyle = '#ffd166';
        o.font = '800 16px ui-rounded,system-ui,sans-serif';
        o.textAlign = 'center';
        o.fillText('?', p.x, p.y + 5.5);
        o.restore();
      }
    for (const b of bits) {
      o.globalAlpha = 1 - b.a / b.l;
      o.fillStyle = b.c;
      o.beginPath();
      o.arc(b.x, b.y, b.r, 0, 7);
      o.fill();
    }
    o.globalAlpha = 1;
    if (fly) {
      const k = ease(fly.k),
        x = fly.x + (fly.tx - fly.x) * k + Math.sin(k * 3.14) * 46,
        y = fly.y + (fly.ty - fly.y) * k - Math.sin(k * 3.14) * 30,
        r = 26 * (1 - k) + 6 + Math.sin(Math.min(1, fly.k * 3) * 3.14) * 12;
      Cast.glow(o, x, y, r * 3.2, 'rgba(255,214,110,.9)', 0.8);
      Cast.star(o, x, y, r, fly.k * 7);
      if (!A.still) bits.push({ x, y, vx: Math.random() * 40 - 20, vy: Math.random() * 40, a: 0, l: 0.5, r: 2.4, c: '#ffe58a' });
    }
    if (tr) wash();
  }
  function wash() {
    const k = tr.up ? ease(tr.k) : 1 - ease(tr.k),
      y = A.H + 40 - (A.H + 80) * k;
    if (A.still) {
      o.globalAlpha = k;
      o.fillStyle = '#123a5c';
      o.fillRect(0, 0, A.W, A.H);
      o.globalAlpha = 1;
      return;
    }
    for (const [dy, c, sp] of [
      [-26, 'rgba(150,240,240,.55)', 5],
      [-10, '#3bb7c9', -4],
      [0, null, 3]
    ]) {
      o.beginPath();
      o.moveTo(0, A.H + 60);
      for (let x = 0; x <= A.W + 12; x += 12)
        o.lineTo(x, y + dy + Math.sin(x * 0.022 + A.t * sp) * 11 + Math.sin(x * 0.05 - A.t * sp * 1.3) * 5);
      o.lineTo(A.W, A.H + 60);
      o.closePath();
      if (c) o.fillStyle = c;
      else {
        const g = o.createLinearGradient(0, y, 0, y + A.H);
        g.addColorStop(0, '#2196b4');
        g.addColorStop(0.5, '#0f5a86');
        g.addColorStop(1, '#0c2f5c');
        o.fillStyle = g;
      }
      o.fill();
    }
    if (tr.job > 0 && tr.job < 6) {
      const m = A.scenes[3].label;
      o.save();
      o.globalAlpha = ease(k * 3 - 2);
      o.translate(A.W / 2, A.H * 0.42 + (1 - k) * A.H);
      m(o, 'Job ' + tr.job + ' of 5', 0, -26, 20, '#ffe58a', 800);
      m(o, JOBS[tr.job - 1].name, 0, 14, 34, '#fff', 900);
      o.restore();
    }
    o.fillStyle = 'rgba(220,255,255,.5)';
    for (let i = 0; i < 26; i++) {
      const x = (i * 71.3) % A.W,
        yy = y + 40 + ((((i * 97 - A.t * 260) % A.H) + A.H) % A.H);
      o.beginPath();
      o.arc(x, yy, 2 + (i % 5), 0, 7);
      o.fill();
    }
  }

  /* ---- touch ---- */
  function xy(e) {
    const b = $('ov').getBoundingClientRect();
    return [e.clientX - b.left, e.clientY - b.top];
  }
  function touch() {
    const c = $('ov');
    c.addEventListener('pointerdown', e => {
      Sound.wake();
      idle = 0;
      if (tr || down) return;
      down = e.pointerId;
      try {
        c.setPointerCapture(down);
      } catch (x) {}
      const [x, y] = xy(e),
        S = A.scene;
      tag();
      if (look && S.parts) {
        let b = null,
          d = 44;
        for (const p of S.parts()) {
          const q = Math.hypot(p.x - x, p.y - y);
          if (q < d) {
            d = q;
            b = p;
          }
        }
        if (b) {
          Sound.play('tap');
          tag(b.id, b.x, b.y, b.extra);
          if (S.pick) S.pick(b.id);
        } else setLook(0);
        down = 0;
        return;
      }
      if (A.wait) {
        down = 0;
        return;
      }
      if (les && les.on && A.goal() >= 0) A.shut();
      if (S.down) S.down(x, y);
    });
    c.addEventListener('pointermove', e => {
      if (e.pointerId !== down) return;
      idle = 0;
      const [x, y] = xy(e);
      if (A.scene.move) A.scene.move(x, y);
    });
    const up = e => {
      if (e.pointerId !== down) return;
      down = 0;
      idle = 0;
      const [x, y] = xy(e);
      if (A.scene.up) A.scene.up(x, y, e.type == 'pointercancel');
    };
    c.addEventListener('pointerup', up);
    c.addEventListener('pointercancel', up);
    for (const n of ['contextmenu', 'gesturestart', 'dblclick']) document.addEventListener(n, e => e.preventDefault());
    $('app').addEventListener(
      'touchmove',
      e => {
        if (!e.target.closest('#map')) e.preventDefault();
      },
      { passive: false }
    );
    /* an iPhone gives sound only at the end of a touch, and a long press must not open its magnifier */
    for (const n of ['pointerup', 'touchend', 'click']) document.addEventListener(n, Sound.wake, true);
    c.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
    document.addEventListener(
      'pointerdown',
      () => {
        Sound.wake();
        idle = Math.min(idle, 1);
      },
      true
    );
  }

  A.start = () => {
    load();
    if (!G.init($('gl'))) {
      $('say').textContent = 'This phone cannot draw the water. Please try another browser.';
      $('hud').hidden = false;
      return;
    }
    $('gl').addEventListener('webglcontextlost', e => e.preventDefault());
    $('gl').addEventListener('webglcontextrestored', () => {
      G.build();
      fit();
    });
    $('kid').innerHTML = KID;
    icons();
    touch();
    fit();
    $('snd').onclick = () => {
      Sound.mute = !Sound.mute;
      icons();
    };
    $('ask').onclick = () => {
      Sound.play('tap');
      setLook(look ? 0 : 1);
      if (look && !A.scene.parts) setLook(0);
    };
    $('kid').onclick = () => {
      Sound.play('tap');
      setLook(0);
      idle = 6;
      seen = {};
      handT = -1;
      const k = A.goal();
      if (k >= 0 && A.tries[k] > 1) A.say();
    };
    $('stars').onclick = () => {
      Sound.play('tap');
      A.map();
    };
    let rz;
    addEventListener('resize', () => {
      clearTimeout(rz);
      rz = setTimeout(fit, 150);
    });
    $('play').firstChild.onclick = () => A.play();
    enter(0);
    requestAnimationFrame(frame);
  };
  A.reset = () => {
    A.got = [];
    A.plans = {};
    A.tries = {};
    seen = {};
    save();
    icons();
  };
  A.busyWash = () => !!tr;
  return A;
})();

/* the child who tells the story, in a yellow raincoat */
const KID =
  '<svg viewBox="0 0 54 54"><rect width="54" height="54" fill="#7fc1d8"/><path d="M4 54c1-13 9-18 23-18s22 5 23 18z" fill="#f2a93b"/><path d="M27 5C12 5 8 17 9 27c.6 7 5 14 18 14s17.400-7 18-14C46 17 42 5 27 5z" fill="#ffc93f"/><path d="M27 10c-10 0-13 7-12.500 15 .4 7 4 13 12.500 13s12-6 12.500-13C40 17 37 10 27 10z" fill="#e09a26"/><ellipse cx="27" cy="26" rx="11" ry="11.500" fill="#f4c19a"/><path d="M16 23c2-8 7-9.500 11-9.500S36 15 38 23c-4-1-6-3-8-5-3 3-8 5-14 5z" fill="#5a3530"/><circle cx="22.500" cy="26.500" r="1.900" fill="#1b1830"/><circle cx="31.500" cy="26.500" r="1.900" fill="#1b1830"/><path d="M22.500 31.500q4.500 4.500 9 0" fill="none" stroke="#1b1830" stroke-width="1.800" stroke-linecap="round"/><circle cx="19" cy="30.500" r="2.200" fill="#e8695a" opacity=".5"/><circle cx="35" cy="30.500" r="2.200" fill="#e8695a" opacity=".5"/><path d="M27 41v13" stroke="#c67d22" stroke-width="1.600"/><circle cx="27" cy="47" r="1.600" fill="#fff3dc"/></svg>';
