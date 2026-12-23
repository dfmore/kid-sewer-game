/* paint.js: the brushes. Everything still in the picture is painted once with these onto a canvas, which then becomes the ground of the water. */
class Art {
  constructor(w, h, d, seed = 7) {
    this.w = w;
    this.h = h;
    this.d = d;
    this.cv = document.createElement('canvas');
    this.cv.width = Math.round(w * d);
    this.cv.height = Math.round(h * d);
    this.c = this.cv.getContext('2d');
    this.c.scale(d, d);
    this.c.lineCap = this.c.lineJoin = 'round';
    this.s = seed;
  }
  r(a = 1, b) {
    this.s = (this.s * 16807 + 11) % 2147483647;
    const v = this.s / 2147483647;
    return b == null ? v * a : a + v * (b - a);
  }
  pick(a) {
    return a[Math.floor(this.r(a.length)) % a.length];
  }
  lin(x0, y0, x1, y1, ...st) {
    const g = this.c.createLinearGradient(x0, y0, x1, y1);
    st.forEach((s, i) => (Array.isArray(s) ? g.addColorStop(s[0], s[1]) : g.addColorStop(i / (st.length - 1), s)));
    return g;
  }
  /* a soft closed shape through points, a little uneven, as a hand would cut it */
  shape(pts, wob = 0) {
    const c = this.c,
      p = pts.map(q => [q[0] + this.r(-wob, wob), q[1] + this.r(-wob, wob)]),
      n = p.length;
    c.beginPath();
    for (let i = 0; i <= n; i++) {
      const a = p[i % n],
        b = p[(i + 1) % n],
        mx = (a[0] + b[0]) / 2,
        my = (a[1] + b[1]) / 2;
      i ? c.quadraticCurveTo(a[0], a[1], mx, my) : c.moveTo(mx, my);
    }
    c.closePath();
    return this;
  }
  poly(pts, wob = 0) {
    const c = this.c;
    c.beginPath();
    pts.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](q[0] + this.r(-wob, wob), q[1] + this.r(-wob, wob)));
    c.closePath();
    return this;
  }
  rect(x, y, w, h, r = 0, wob = 0) {
    return r
      ? this.shape(
          [
            [x, y],
            [x + w * 0.5, y - wob],
            [x + w, y],
            [x + w + wob, y + h * 0.5],
            [x + w, y + h],
            [x + w * 0.5, y + h + wob],
            [x, y + h],
            [x - wob, y + h * 0.5]
          ].flatMap(p => [p, p])
        )
      : this.poly(
          [
            [x, y],
            [x + w, y],
            [x + w, y + h],
            [x, y + h]
          ],
          wob
        );
  }
  fill(f) {
    this.c.fillStyle = f;
    this.c.fill();
    return this;
  }
  line(f, w) {
    this.c.strokeStyle = f;
    this.c.lineWidth = w;
    this.c.stroke();
    return this;
  }
  /* paint inside the shape just made */
  in(fn) {
    this.c.save();
    this.c.clip();
    fn(this);
    this.c.restore();
    return this;
  }
  /* brush marks: n short strokes in the box, in the given colours */
  dabs(x, y, w, h, cols, n, len = 14, ang = 0, al = 0.12, th = 5) {
    const c = this.c;
    c.save();
    for (let i = 0; i < n; i++) {
      const a = x + this.r(w),
        b = y + this.r(h),
        g = ang + this.r(-0.3, 0.3),
        l = len * this.r(0.4, 1.3);
      c.globalAlpha = al * this.r(0.4, 1.4);
      c.strokeStyle = this.pick(cols);
      c.lineWidth = th * this.r(0.4, 1.5);
      c.beginPath();
      c.moveTo(a, b);
      c.quadraticCurveTo(
        a + Math.cos(g) * l * 0.5 + this.r(-2, 2),
        b + Math.sin(g) * l * 0.5 + this.r(-2, 2),
        a + Math.cos(g) * l,
        b + Math.sin(g) * l
      );
      c.stroke();
    }
    c.restore();
    return this;
  }
  glow(x, y, r, col, al = 1, op = 'screen') {
    const c = this.c,
      g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    c.save();
    c.globalCompositeOperation = op;
    c.globalAlpha = al;
    c.fillStyle = g;
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
    c.restore();
    return this;
  }
  /* paper grain over all that is painted so far */
  grain(al = 0.2) {
    if (!Art.g) {
      const n = (Art.g = document.createElement('canvas'));
      n.width = n.height = 192;
      const x = n.getContext('2d'),
        m = x.createImageData(192, 192);
      for (let i = 0; i < m.data.length; i += 4) {
        const v = 128 + (this.r() - 0.5) * 150 + (this.r() - 0.5) * 60;
        m.data[i] = m.data[i + 1] = m.data[i + 2] = v;
        m.data[i + 3] = 255;
      }
      x.putImageData(m, 0, 0);
    }
    const c = this.c;
    c.save();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalAlpha = al;
    c.globalCompositeOperation = 'overlay';
    c.fillStyle = c.createPattern(Art.g, 'repeat');
    c.fillRect(0, 0, this.cv.width, this.cv.height);
    c.restore();
    return this;
  }

  /* --- things of the town --- */
  sky(h, cols, dab) {
    this.c.fillStyle = this.lin(0, 0, 0, h, ...cols);
    this.c.fillRect(0, 0, this.w, h + 2);
    this.dabs(0, 0, this.w, h, dab, 220, 60, 0.05, 0.05, 16);
    return this;
  }
  hill(y, amp, col, dab, k = 1) {
    const p = [
      [-30, this.h],
      [-30, y]
    ];
    for (let x = -10; x <= this.w + 30; x += 36) p.push([x, y + Math.sin(x * 0.013 * k + k * 5) * amp + this.r(-3, 3)]);
    p.push([this.w + 40, this.h]);
    this.shape(p).fill(col);
    this.in(() => this.dabs(0, y - amp, this.w, amp * 3 + 30, dab, 90, 26, 0.1, 0.12, 7));
    return this;
  }
  /* x centre, y foot. o: wall, roof, door colours, lit windows */
  house(x, y, w, h, o) {
    const c = this.c,
      L = x - w / 2,
      T = y - h,
      rh = w * 0.52,
      dark = 'rgba(20,14,40,';
    c.save();
    /* chimney */
    this.rect(L + w * 0.68, T - rh * 0.92, w * 0.15, rh * 0.8, 0, 0.6).fill(o.wall2 || o.wall);
    this.in(() => this.rect(L + w * 0.77, T - rh, w * 0.1, rh, 0).fill(dark + '.28)'));
    this.rect(L + w * 0.655, T - rh * 0.98, w * 0.2, 4, 0, 0.4).fill(o.roof);
    /* wall */
    this.rect(L, T, w, h + 2, 0, 0.8).fill(this.lin(L, T, L + w, y, o.wall, o.wall2 || o.wall));
    this.in(() => {
      this.dabs(L, T, w, h, ['#fff', o.wall2 || '#000', o.roof], 70, 12, 0.05, 0.12, 5);
      this.poly([
        [L + w * 0.8, T],
        [L + w + 2, T],
        [L + w + 2, y + 2],
        [L + w * 0.86, y + 2]
      ]).fill(dark + '.16)');
      this.poly([
        [L - 2, T - 2],
        [L + w + 2, T - 2],
        [L + w + 2, T + 8],
        [L - 2, T + 5]
      ]).fill(dark + '.25)');
    });
    /* roof with rows of tiles */
    const ov = w * 0.09,
      A = [L - ov, T + 2],
      B = [L + w + ov, T + 2],
      C = [L + w * (o.peak || 0.5) + 4, T - rh],
      Dd = [L + w * (o.peak || 0.5) - 4, T - rh];
    this.poly([A, B, C, Dd], 0.8).fill(this.lin(L, T - rh, L + w, T, o.roofHi || o.roof, o.roof));
    this.in(() => {
      for (let r = 0; r < 7; r++) {
        const yy = T - rh + 5 + (r * rh) / 6.2;
        c.strokeStyle = dark + '.28)';
        c.lineWidth = 1.2;
        c.beginPath();
        for (let xx = L - 14 + (r % 2) * 4; xx < L + w + 14; xx += 8) {
          c.moveTo(xx + 8, yy);
          c.arc(xx + 4, yy, 4, 0, Math.PI);
        }
        c.stroke();
      }
      this.dabs(L - 8, T - rh, w + 16, rh, ['#fff', '#000', o.roofHi || o.roof], 40, 10, 0.3, 0.1, 5);
      this.poly([C, B, [B[0], B[1] + 4], [L + w * 0.62, T + 4]]).fill(dark + '.18)');
    });
    this.poly([A, B, [B[0] - 1, B[1] + 4], [A[0] + 1, A[1] + 4]]).fill(dark + '.35)');
    /* windows and door */
    const win = (X, Y, a, b, on) => {
      this.rect(X - 2, Y - 2, a + 4, b + 4, 0, 0.4).fill(o.trim || '#f4e6cf');
      this.rect(X, Y, a, b, 0).fill(on ? this.lin(X, Y, X, Y + b, '#ffe9a8', '#ffb347') : '#2b3558');
      c.strokeStyle = o.trim || '#f4e6cf';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(X + a / 2, Y);
      c.lineTo(X + a / 2, Y + b);
      c.moveTo(X, Y + b * 0.45);
      c.lineTo(X + a, Y + b * 0.45);
      c.stroke();
      if (on) this.glow(X + a / 2, Y + b / 2, w * 0.55, '#ffb347', 0.38);
    };
    const ww = w * 0.22,
      wh = h * 0.24;
    win(L + w * 0.15, T + h * 0.18, ww, wh, o.lit & 1);
    win(L + w * 0.6, T + h * 0.18, ww, wh, o.lit & 2);
    if (o.cat) {
      c.fillStyle = '#2a1d33';
      const X = L + w * 0.15 + ww * 0.3,
        Y = T + h * 0.18 + wh;
      c.beginPath();
      c.ellipse(X, Y - 3, 3.4, 4, 0, 0, 7);
      c.fill();
      c.beginPath();
      c.arc(X, Y - 8, 2.7, 0, 7);
      c.fill();
      c.beginPath();
      c.moveTo(X - 2.6, Y - 8);
      c.lineTo(X - 2.4, Y - 12.4);
      c.lineTo(X, Y - 10);
      c.lineTo(X + 2.4, Y - 12.4);
      c.lineTo(X + 2.6, Y - 8);
      c.fill();
    }
    const dx = L + w * (o.doorR ? 0.6 : 0.15),
      dw = w * 0.25,
      dh = h * 0.42;
    this.shape(
      [
        [dx, y],
        [dx, y - dh],
        [dx + dw / 2, y - dh - 4],
        [dx + dw, y - dh],
        [dx + dw, y],
        [dx + dw / 2, y + 1]
      ].flatMap(p => [p, p])
    ).fill(o.door);
    c.fillStyle = '#ffe9a8';
    c.beginPath();
    c.arc(dx + dw * 0.78, y - dh * 0.45, 1.4, 0, 7);
    c.fill();
    c.fillStyle = 'rgba(255,233,168,.8)';
    c.fillRect(dx + dw * 0.28, y - dh * 0.88, dw * 0.44, dh * 0.2);
    win(L + w * (o.doorR ? 0.15 : 0.54), T + h * 0.58, ww * 1.25, wh, o.lit & 4);
    c.restore();
    return this;
  }
  tree(x, y, s, cols) {
    const c = this.c;
    this.poly([
      [x - 2.4 * s, y],
      [x - 1.4 * s, y - 17 * s],
      [x + 1.4 * s, y - 17 * s],
      [x + 2.6 * s, y]
    ]).fill('#3a2a3a');
    const p = [];
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * 6.283;
      p.push([x + Math.cos(a) * 11 * s * this.r(0.85, 1.15), y - 26 * s + Math.sin(a) * 15 * s * this.r(0.88, 1.12)]);
    }
    this.shape(p).fill(this.lin(x - 10 * s, y - 40 * s, x + 10 * s, y - 10 * s, cols[0], cols[1]));
    this.in(() => this.dabs(x - 14 * s, y - 44 * s, 28 * s, 36 * s, cols, 60, 7 * s, 0.8, 0.3, 3.4 * s));
    return this;
  }
  lamp(x, y, h) {
    const c = this.c;
    c.strokeStyle = '#1b1830';
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x, y - h);
    c.quadraticCurveTo(x, y - h - 8, x + 8, y - h - 8);
    c.stroke();
    this.glow(x + 10, y - h - 2, 46, '#ffcf70', 0.55);
    this.shape(
      [
        [x + 5, y - h - 8],
        [x + 15, y - h - 8],
        [x + 13, y - h + 1],
        [x + 7, y - h + 1]
      ].flatMap(p => [p, p])
    ).fill('#ffe6a0');
    return this;
  }
  /* the ground in cut: bands of soil from y down to y2, with stones and roots */
  soil(y, y2, bands, dab) {
    const n = bands.length,
      H = y2 - y;
    bands.forEach((b, i) => {
      const t = y + (H * i) / n,
        p = [
          [-20, y2 + 30],
          [-20, t]
        ];
      for (let x = 0; x <= this.w + 20; x += 30) p.push([x, i ? t + Math.sin(x * 0.017 + i * 2.3) * 8 + this.r(-4, 4) : t]);
      p.push([this.w + 30, t], [this.w + 30, y2 + 30]);
      (i ? this.shape(p) : this.poly(p)).fill(b);
      this.in(() =>
        this.dabs(0, t - 10, this.w, H / n + 24, [dab[i % dab.length], bands[(i + 1) % n], b], 150, 30, 0.04, 0.16, 7)
      );
    });
    for (let i = 0; i < 46; i++) this.stone(this.r(this.w), y + 16 + this.r(H - 20), this.r(2, 7), this.pick(dab));
    return this;
  }
  stone(x, y, s, col) {
    const p = [];
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * 6.283;
      p.push([x + Math.cos(a) * s * this.r(0.8, 1.2), y + Math.sin(a) * s * 0.7 * this.r(0.8, 1.2)]);
    }
    this.c.globalAlpha = 0.55;
    this.shape(p).fill(col);
    this.c.globalAlpha = 0.22;
    this.shape(p.map(q => [q[0] - s * 0.2, q[1] - s * 0.22]).map(q => [x + (q[0] - x) * 0.5, y + (q[1] - y) * 0.5])).fill('#fff');
    this.c.globalAlpha = 1;
    return this;
  }
  roots(x, y, s, col) {
    const c = this.c;
    c.strokeStyle = col;
    for (let i = 0; i < 7; i++) {
      let a = x,
        b = y,
        g = 1.57 + this.r(-1.1, 1.1);
      c.lineWidth = this.r(1, 3) * s;
      c.beginPath();
      c.moveTo(a, b);
      for (let k = 0; k < 5; k++) {
        g += this.r(-0.5, 0.5);
        a += Math.cos(g) * 8 * s;
        b += Math.abs(Math.sin(g)) * 8 * s;
        c.lineTo(a, b);
      }
      c.stroke();
    }
    return this;
  }
  bone(x, y, s, a, col = '#e9dcc3') {
    const c = this.c;
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.fillStyle = col;
    c.fillRect(-9 * s, -2 * s, 18 * s, 4 * s);
    for (const [i, j] of [
      [-9, -2.6],
      [-9, 2.6],
      [9, -2.6],
      [9, 2.6]
    ]) {
      c.beginPath();
      c.arc(i * s, j * s, 3.2 * s, 0, 7);
      c.fill();
    }
    c.restore();
    return this;
  }
  /* a dinosaur skull asleep in the soil */
  dino(x, y, s, col = '#e2d3b6') {
    const c = this.c;
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    this.shape([
      [-24, 2],
      [-20, -10],
      [-6, -14],
      [8, -9],
      [24, -6],
      [30, 2],
      [24, 7],
      [6, 7],
      [-4, 9],
      [-18, 10]
    ]).fill(col);
    c.fillStyle = '#4a2f3a';
    c.beginPath();
    c.arc(-9, -4, 4, 0, 7);
    c.fill();
    c.beginPath();
    c.ellipse(22, -1, 2, 1.4, 0, 0, 7);
    c.fill();
    this.shape([
      [-14, 14],
      [-4, 12],
      [10, 11],
      [25, 10],
      [22, 15],
      [4, 18],
      [-12, 19]
    ]).fill(col);
    c.fillStyle = col;
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.moveTo(4 + i * 3.8, 6);
      c.lineTo(7.4 + i * 3.8, 6);
      c.lineTo(5.7 + i * 3.8, 10);
      c.fill();
    }
    c.restore();
    return this;
  }
  teapot(x, y, s, a = 0.5) {
    const c = this.c;
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(s, s);
    c.strokeStyle = '#6fa8b8';
    c.lineWidth = 2.6;
    c.beginPath();
    c.arc(11, -1, 5, -1.4, 1.6);
    c.stroke();
    c.beginPath();
    c.moveTo(-9, 2);
    c.quadraticCurveTo(-15, 0, -16, -7);
    c.stroke();
    c.fillStyle = '#7fb9c6';
    c.beginPath();
    c.ellipse(0, 0, 11, 8.5, 0, 0, 7);
    c.fill();
    c.fillStyle = '#a8d5da';
    c.beginPath();
    c.ellipse(-3, -3, 5, 2.6, -0.5, 0, 7);
    c.fill();
    c.fillStyle = '#6fa8b8';
    c.fillRect(-5, -10.5, 10, 2.4);
    c.beginPath();
    c.arc(0, -12, 2, 0, 7);
    c.fill();
    c.restore();
    return this;
  }
  boot(x, y, s, a = -0.6) {
    const c = this.c;
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(s, s);
    this.shape(
      [
        [-5, -12],
        [4, -12],
        [4, 0],
        [13, 3],
        [13, 8],
        [-5, 8]
      ].flatMap(p => [p, p])
    ).fill('#b8534a');
    c.fillStyle = '#7d3440';
    c.fillRect(-5, 6.5, 18, 2.6);
    c.fillStyle = '#e8b4a0';
    c.fillRect(-5, -12.4, 9, 3);
    c.restore();
    return this;
  }

  /* --- the copy: the same things made of glass and light --- */
  glassHouse(x, y, w, h, o) {
    const c = this.c,
      L = x - w / 2,
      T = y - h,
      rh = w * 0.52,
      ov = w * 0.09;
    c.save();
    c.globalCompositeOperation = 'lighter';
    const pane = (pts, col, a0, a1) => {
      this.poly(pts);
      c.globalAlpha = a0;
      this.fill(this.lin(L, T - rh, L + w, y, col, '#0d3a66'));
      c.globalAlpha = a1;
      this.line(col, 1.8);
      c.globalAlpha = a1 * 0.35;
      this.line(col, 5);
    };
    pane(
      [
        [L + w * 0.68, T - rh * 0.3],
        [L + w * 0.68, T - rh * 0.92],
        [L + w * 0.84, T - rh * 0.92],
        [L + w * 0.84, T - rh * 0.1]
      ],
      o.wall,
      0.3,
      0.7
    );
    pane(
      [
        [L, T],
        [L + w, T],
        [L + w, y],
        [L, y]
      ],
      o.wall,
      0.42,
      0.9
    );
    pane(
      [
        [L - ov, T + 2],
        [L + w + ov, T + 2],
        [L + w * (o.peak || 0.5) + 4, T - rh],
        [L + w * (o.peak || 0.5) - 4, T - rh]
      ],
      o.roofHi || o.roof,
      0.5,
      0.95
    );
    for (const [a, b, d, e] of [
      [0.15, 0.18, 0.22, 0.24],
      [0.6, 0.18, 0.22, 0.24],
      [o.doorR ? 0.15 : 0.54, 0.58, 0.28, 0.24]
    ]) {
      c.globalAlpha = 0.75;
      this.rect(L + w * a, T + h * b, w * d, h * e).fill('#bff6ff');
      c.globalAlpha = 0.3;
      this.line('#fff', 2);
    }
    c.globalAlpha = 0.6;
    this.rect(L + w * (o.doorR ? 0.6 : 0.15), y - h * 0.42, w * 0.25, h * 0.42).line('#dffbff', 1.4);
    c.globalAlpha = 0.35;
    this.poly([
      [L + 4, T + 3],
      [L + w * 0.3, T + 3],
      [L + w * 0.12, y - 3],
      [L + 4, y - 3]
    ]).fill('#fff');
    c.restore();
    return this;
  }
  /* the dark table the copy stands on, with fine squares, as on Dad's screen */
  glassSky(h, q) {
    const c = this.c,
      { w } = this;
    c.fillStyle = this.lin(0, 0, 0, h, q[0], q[1], q[2]);
    c.fillRect(0, 0, w, h + 2);
    this.squares(0, 0, w, h, 0.1);
    this.glow(w * 0.5, h, w * 0.8, '#1f6fa8', 0.45);
    return this;
  }
  squares(x, y, w, h, al) {
    const c = this.c;
    c.save();
    c.strokeStyle = '#7fd0ff';
    c.globalAlpha = al;
    c.lineWidth = 0.7;
    c.beginPath();
    for (let i = x + 12; i < x + w; i += 24) {
      c.moveTo(i, y);
      c.lineTo(i, y + h);
    }
    for (let j = y + 12; j < y + h; j += 24) {
      c.moveTo(x, j);
      c.lineTo(x + w, j);
    }
    c.stroke();
    c.restore();
    return this;
  }
  glassSoil(y, y2, q) {
    const c = this.c,
      w = this.w;
    c.fillStyle = this.lin(0, y, 0, y2, q[3], q[4]);
    c.fillRect(0, y, w, y2 - y + 4);
    c.save();
    c.globalCompositeOperation = 'lighter';
    for (let i = 1; i < 6; i++) {
      const t = y + ((y2 - y) * i) / 6;
      c.beginPath();
      for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, t + Math.sin(x * 0.017 + i * 2.3) * 9);
      c.globalAlpha = 0.22;
      c.strokeStyle = '#6cc4ff';
      c.lineWidth = 1.2;
      c.stroke();
      c.globalAlpha = 0.05;
      c.lineWidth = 9;
      c.stroke();
    }
    c.restore();
    this.squares(0, y, w, y2 - y, 0.07);
    c.fillStyle = '#8fe6ff';
    c.globalAlpha = 0.9;
    c.fillRect(0, y - 1, w, 2.2);
    c.globalAlpha = 1;
    this.glow(w * 0.5, y, w * 0.6, '#2a8fd0', 0.3);
    return this;
  }
  /* an enamel street sign */
  sign(x, y, text) {
    const c = this.c;
    c.font = '800 15px ui-rounded,"SF Pro Rounded",system-ui,"Segoe UI",Roboto,sans-serif';
    const w = c.measureText(text).width + 22;
    this.rect(x, y, w, 27, 1).fill('#1b1830');
    this.rect(x + 1.5, y + 1.5, w - 3, 24, 1).fill('#fff8e8');
    this.rect(x + 4, y + 4, w - 8, 19, 1).line('#2f7f78', 1.4);
    c.fillStyle = '#1b1830';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(text, x + w / 2, y + 14.5);
    return this;
  }
}
