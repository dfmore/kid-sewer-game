/* sound.js: every sound is made here, from tones and filtered noise. It starts at the first touch. Nothing depends on hearing it. */
const Sound = (() => {
  let ac,
    out,
    nz,
    loops = {},
    mute = false,
    step = 0;
  const N = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760, 2093];
  function wake() {
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      if (!ac) {
        ac = new C();
        out = ac.createGain();
        out.gain.value = mute ? 0 : 0.5;
        const l = ac.createDynamicsCompressor();
        out.connect(l);
        l.connect(ac.destination);
        nz = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
        const d = nz.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      if (ac.state != 'running' && !document.hidden) ac.resume();
    } catch (e) {}
  }
  const env = (g, t, d, v, a = 0.004) => {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + a);
    g.gain.exponentialRampToValueAtTime(0.0008, t + a + d);
    g.connect(out);
  };
  /* f Hz for d seconds: w shape, g glide to, v loudness, t delay, a attack */
  function tone(f, d, { w = 'sine', g, v = 0.25, t = 0, a } = {}) {
    const s = ac.createOscillator(),
      e = ac.createGain(),
      n = ac.currentTime + t;
    s.type = w;
    s.frequency.setValueAtTime(f, n);
    if (g) s.frequency.exponentialRampToValueAtTime(g, n + d);
    env(e, n, d, v, a);
    s.connect(e);
    s.start(n);
    s.stop(n + d + 0.1);
  }
  function hiss(f, d, { g, q = 1, v = 0.3, t = 0, lp, a } = {}) {
    const s = ac.createBufferSource(),
      b = ac.createBiquadFilter(),
      e = ac.createGain(),
      n = ac.currentTime + t;
    s.buffer = nz;
    s.loop = true;
    b.type = lp ? 'lowpass' : 'bandpass';
    b.Q.value = q;
    b.frequency.setValueAtTime(f, n);
    if (g) b.frequency.exponentialRampToValueAtTime(g, n + d);
    env(e, n, d, v, a);
    s.connect(b);
    b.connect(e);
    s.start(n, Math.random());
    s.stop(n + d + 0.1);
  }
  const bell = (f, t = 0, v = 0.2) => {
    tone(f, 0.9, { t, v });
    tone(f * 2.76, 0.35, { t, v: v * 0.35 });
    tone(f * 5.4, 0.15, { t, v: v * 0.15 });
  };
  const S = {
    star() {
      [0, 4, 7].forEach((k, i) => bell([1047, 1319, 1568][i], i * 0.09, 0.2));
      tone(2093, 0.8, { t: 0.3, v: 0.12 });
    },
    step() {
      bell(N[step++ % 9], 0, 0.16);
    },
    first() {
      step = 0;
    },
    note(i) {
      bell(N[i % 11], 0, 0.13);
    },
    bad() {
      tone(196, 0.22, { g: 150, w: 'triangle', v: 0.3 });
      tone(185, 0.22, { g: 140, w: 'triangle', v: 0.3, t: 0.02 });
    },
    spill() {
      hiss(1400, 0.8, { g: 260, lp: 1, v: 0.4 });
      tone(500, 0.5, { g: 190, v: 0.2 });
    },
    thunder() {
      hiss(260, 1.7, { lp: 1, v: 1, g: 60 });
      hiss(1400, 0.22, { lp: 1, v: 0.35, g: 200 });
    },
    drop() {
      tone(900 + Math.random() * 500, 0.09, { g: 420, v: 0.1 });
    },
    plop() {
      tone(320, 0.16, { g: 760, v: 0.28 });
    },
    dig() {
      hiss(420, 0.16, { lp: 1, v: 0.8, g: 130 });
      tone(110, 0.12, { g: 60, v: 0.4 });
    },
    lid() {
      [1, 1.51, 2.3].forEach((k, i) => tone(410 * k, 0.32 - i * 0.08, { v: 0.12, w: 'triangle' }));
      hiss(3000, 0.25, { q: 3, v: 0.08, g: 900 });
    },
    grow(i = 0) {
      tone(170 + i * 60, 0.2, { g: 380 + i * 160, w: 'triangle', v: 0.28 });
    },
    shrink() {
      tone(520, 0.22, { g: 160, w: 'triangle', v: 0.22 });
    },
    coin() {
      bell(1976, 0, 0.09);
      bell(2637, 0.06, 0.09);
    },
    flush() {
      hiss(900, 1.0, { g: 240, q: 1.6, v: 0.5 });
      hiss(2600, 0.4, { q: 1, v: 0.12 });
    },
    quack() {
      tone(620, 0.09, { g: 460, w: 'sawtooth', v: 0.07 });
      tone(560, 0.12, { g: 380, w: 'sawtooth', v: 0.07, t: 0.11 });
    },
    cheer() {
      for (let i = 0; i < 7; i++)
        tone(380 + Math.random() * 380, 0.35, {
          g: 700 + Math.random() * 500,
          w: 'triangle',
          v: 0.035,
          t: Math.random() * 0.35,
          a: 0.05
        });
      hiss(1700, 0.9, { q: 0.6, v: 0.1, a: 0.2 });
    },
    dry() {
      bell(784, 0, 0.14);
      bell(1047, 0.1, 0.14);
      bell(1568, 0.2, 0.14);
    },
    fish() {
      tone(420, 0.1, { g: 820, v: 0.16 });
      tone(520, 0.12, { g: 1080, v: 0.14, t: 0.1 });
    },
    swell(k) {
      tone(70 + k * 13, 0.16, { w: 'triangle', v: 0.2 });
      tone(N[Math.min(9, k)] / 2, 0.08, { v: 0.07 });
    },
    whoosh() {
      hiss(300, 0.7, { g: 1500, q: 0.7, v: 0.28, a: 0.25 });
    },
    tap() {
      tone(660, 0.05, { v: 0.1, w: 'triangle' });
    },
    fin() {
      [523, 659, 784, 1047, 784, 1047, 1319, 1568].forEach((f, i) => bell(f, i * 0.15, 0.17));
    },
    lit(i) {
      bell(N[i % 5] * [0.5, 1, 2][(i / 5) | 0], 0, 0.12);
    }
  };
  /* a running sound: rain, or the gurgle of water in the pipes. v 0 lets it fade */
  function loop(n, v) {
    if (!ac || (!loops[n] && !v)) return;
    try {
      if (!loops[n]) {
        const s = ac.createBufferSource(),
          b = ac.createBiquadFilter(),
          g = ac.createGain();
        g.gain.value = 0;
        s.buffer = nz;
        s.loop = true;
        b.type = 'bandpass';
        b.frequency.value = n == 'rain' ? 2300 : 330;
        b.Q.value = n == 'rain' ? 0.5 : 2.4;
        s.connect(b);
        b.connect(g);
        g.connect(out);
        if (n != 'rain') {
          const o = ac.createOscillator(),
            m = ac.createGain();
          o.frequency.value = 3.3;
          m.gain.value = 130;
          o.connect(m);
          m.connect(b.frequency);
          o.start();
        }
        s.start();
        loops[n] = g;
      }
      loops[n].gain.setTargetAtTime(v, ac.currentTime, 0.15);
    } catch (e) {}
  }
  /* a quiet music box for the night: slow broken chords with an echo. It steps back when it rains hard. call it often, loud 0..1 */
  let mus,
    tn = 0,
    bar = 0;
  const CH = [
      [262, 330, 392, 523, 659],
      [220, 262, 330, 440, 523],
      [175, 262, 349, 440, 523],
      [196, 247, 294, 392, 587]
    ],
    PAT = [0, 2, 3, 4, 3, 2, 1, 2];
  function music(loud) {
    if (!ac || ac.state != 'running') return;
    const now = ac.currentTime;
    if (!mus) {
      mus = ac.createGain();
      mus.gain.value = 0;
      const d = ac.createDelay(1),
        f = ac.createGain(),
        l = ac.createBiquadFilter();
      d.delayTime.value = 0.42;
      f.gain.value = 0.38;
      l.type = 'lowpass';
      l.frequency.value = 1500;
      mus.connect(out);
      mus.connect(d);
      d.connect(l);
      l.connect(f);
      f.connect(d);
      l.connect(out);
      tn = now + 0.4;
    }
    mus.gain.setTargetAtTime(loud, now, 0.6);
    if (tn < now - 1) tn = now + 0.1;
    while (tn < now + 0.3) {
      const c = CH[(bar >> 3) % 4],
        k = PAT[bar % 8];
      if (bar % 8 == 0 || Math.random() < 0.72) {
        const f = c[k],
          o = ac.createOscillator(),
          h = ac.createOscillator(),
          g = ac.createGain(),
          g2 = ac.createGain(),
          v = bar % 8 == 0 ? 0.075 : 0.05;
        o.frequency.value = f;
        h.frequency.value = f * 3;
        g2.gain.value = 0.12;
        g.gain.setValueAtTime(0.0001, tn);
        g.gain.exponentialRampToValueAtTime(v, tn + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0005, tn + 1.5);
        o.connect(g);
        h.connect(g2);
        g2.connect(g);
        g.connect(mus);
        o.start(tn);
        h.start(tn);
        o.stop(tn + 1.6);
        h.stop(tn + 1.6);
      }
      tn += 0.46;
      bar++;
    }
  }
  document.addEventListener('visibilitychange', () => {
    try {
      if (ac) ac[document.hidden ? 'suspend' : 'resume']();
    } catch (e) {}
  });
  return {
    wake,
    loop,
    music,
    play(n, a) {
      const f = S[n];
      if (!f) throw new Error('no sound ' + n);
      if (ac && !mute)
        try {
          f(a);
        } catch (e) {
          if (App.test) throw e;
        }
    },
    get mute() {
      return mute;
    },
    set mute(v) {
      mute = v;
      if (out) out.gain.value = v ? 0 : 0.5;
    }
  };
})();
