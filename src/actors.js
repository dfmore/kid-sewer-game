/* actors.js: the cast and the small things that move. Bodies are painted once as sprites, faces and limbs are drawn live. */
const Cast = (() => {
  let S = {},
    D = 2;
  const INK = '#1b1830';
  /* a painted sprite: w by h px, its origin at ox,oy */
  function sprite(w, h, ox, oy, z, fn) {
    const a = new Art(w, h, D * z, 11);
    a.c.translate(ox, oy);
    fn(a, a.c);
    a.c.setTransform(1, 0, 0, 1, 0, 0);
    return { cv: a.cv, w, h, ox, oy };
  }
  const put = (o, s, x = 0, y = 0) => o.drawImage(s.cv, x - s.ox, y - s.oy, s.w, s.h);
  const grainIn = (a, x, y, w, h, al) => {
    if (!Art.g) new Art(4, 4, 1).grain(0);
    a.c.save();
    a.c.globalCompositeOperation = 'overlay';
    a.c.globalAlpha = al;
    a.c.fillStyle = a.c.createPattern(Art.g, 'repeat');
    a.c.scale(0.5, 0.5);
    a.c.fillRect(x * 2, y * 2, w * 2, h * 2);
    a.c.restore();
  };
  const BLOB = [
    [-56, 10, 26],
    [-32, -12, 32],
    [4, -24, 40],
    [40, -8, 30],
    [62, 12, 22],
    [0, 12, 42],
    [-32, 14, 30],
    [34, 16, 30]
  ];
  function cloudBody(a, c, top, mid, low, dab) {
    c.beginPath();
    for (const [x, y, r] of BLOB) {
      c.moveTo(x + r, y);
      c.arc(x, y, r, 0, 7);
    }
    a.fill(low);
    a.in(() => {
      a.c.fillStyle = a.lin(0, -64, 0, 56, top, mid, low);
      a.c.fillRect(-100, -80, 200, 150);
      for (const [x, y, r] of BLOB) a.glow(x - r * 0.3, y - r * 0.45, r * 1.05, top, 0.55, 'source-over');
      a.dabs(-96, -66, 192, 120, dab, 240, 26, 0.15, 0.16, 7);
      a.dabs(-96, 26, 192, 34, [low], 90, 30, 0, 0.3, 7);
      grainIn(a, -100, -80, 200, 150, 0.3);
    });
  }
  function init(d) {
    D = d;
    S = {};
    S.calm = sprite(200, 140, 100, 72, 1.4, (a, c) =>
      cloudBody(a, c, '#e9e6f6', '#b9b8da', '#7d80b4', ['#fff', '#9a9cc9', '#f3cdbf', '#8a8cc0'])
    );
    S.mad = sprite(200, 140, 100, 72, 1.4, (a, c) =>
      cloudBody(a, c, '#7a7fae', '#434876', '#20224a', ['#9a9fce', '#2b2e5c', '#5b5f95', '#1a1b3c'])
    );
    const fishBody = (a, c, A, B, C, band) => {
      c.beginPath();
      c.moveTo(-27, 3);
      c.bezierCurveTo(-26, -20, 6, -23, 25, -3);
      c.bezierCurveTo(26, 0, 26, 2, 25, 4);
      c.bezierCurveTo(6, 22, -24, 23, -27, 3);
      a.fill(a.lin(0, -20, 0, 20, A, B, C));
      a.in(() => {
        a.dabs(-30, -22, 60, 44, [A, C, '#fff'], 110, 11, 0.1, 0.2, 3.4);
        for (const x of [-4, 11]) {
          c.beginPath();
          c.moveTo(x, -22);
          c.quadraticCurveTo(x + 8, 0, x, 22);
          c.lineTo(x + 6, 22);
          c.quadraticCurveTo(x + 14, 0, x + 6, -22);
          c.globalAlpha = 0.85;
          a.fill(band);
          c.globalAlpha = 1;
        }
        a.dabs(-30, 8, 60, 12, [C], 30, 14, 0, 0.3, 3);
        c.strokeStyle = 'rgba(80,20,30,.25)';
        c.lineWidth = 1;
        for (let i = 0; i < 5; i++)
          for (let j = 0; j < 3; j++) {
            c.beginPath();
            c.arc(-1 + i * 5 + (j % 2) * 2, -7 + j * 6, 3, -1, 1);
            c.stroke();
          }
        grainIn(a, -30, -24, 60, 48, 0.3);
      });
    };
    S.fish = sprite(64, 50, 32, 25, 2.4, (a, c) => fishBody(a, c, '#ffb14a', '#ff7a35', '#d9483a', '#fff1dc'));
    S.fishS = sprite(64, 50, 32, 25, 2.4, (a, c) => fishBody(a, c, '#a9b0bb', '#7f8a9c', '#5d6680', '#c9cfd6'));
    /* Dad: hard hat, orange jacket, big boots, and the computer under his arm. Foot at 0,0 */
    S.dad = sprite(60, 84, 30, 80, 2.2, (a, c) => {
      for (const x of [-10, 2]) {
        a.rect(x, -24, 8, 18, 0, 0.4).fill('#2f3a62');
        a.shape(
          [
            [x - 1, -9],
            [x + 8, -9],
            [x + 8, -3],
            [x + 13, -2],
            [x + 13, 1],
            [x - 1, 1]
          ].flatMap(p => [p, p])
        ).fill('#2f8f7a');
      }
      a.shape(
        [
          [-13, -48],
          [-8, -53],
          [9, -53],
          [14, -47],
          [13, -22],
          [-13, -22]
        ].flatMap(p => [p, p])
      ).fill(a.lin(-14, 0, 14, 0, '#ff9b45', '#e8662f'));
      a.in(() => {
        a.dabs(-16, -54, 32, 34, ['#ffc27a', '#c94a28'], 50, 9, 1.4, 0.25, 3);
        c.fillStyle = '#ffe9a8';
        c.fillRect(-16, -39, 32, 3.6);
        c.fillRect(-16, -30, 32, 3.6);
      });
      c.beginPath();
      c.arc(0, -61, 10.5, 0, 7);
      a.fill('#f0b48c');
      a.in(() => a.dabs(-12, -72, 24, 22, ['#ffd3ae', '#d98a68'], 26, 7, 0.5, 0.3, 3));
      c.fillStyle = '#5a3a3a';
      a.shape([
        [-9, -57],
        [-4, -56],
        [0, -57],
        [5, -56],
        [9, -57],
        [7, -50],
        [0, -48.6],
        [-7, -50]
      ]).fill('#5a3a3a');
      c.strokeStyle = '#f0b48c';
      c.lineWidth = 1.5;
      c.beginPath();
      c.arc(0, -55.5, 3, 0.3, 2.8);
      c.stroke();
      c.fillStyle = INK;
      for (const x of [-4, 4]) {
        c.beginPath();
        c.arc(x, -62.5, 1.5, 0, 7);
        c.fill();
      }
      c.fillStyle = 'rgba(232,105,90,.5)';
      for (const x of [-7, 7]) {
        c.beginPath();
        c.arc(x, -58.6, 2, 0, 7);
        c.fill();
      }
      a.shape(
        [
          [-12, -65],
          [-10, -74],
          [0, -78],
          [10, -74],
          [12, -65]
        ].flatMap((p, i) => (i % 4 ? [p] : [p, p]))
      ).fill(a.lin(-10, -76, 10, -66, '#fffaf0', '#d6cfe0'));
      a.shape([
        [-16, -66],
        [0, -68],
        [15, -66],
        [15, -63.5],
        [0, -64.5],
        [-16, -63.5]
      ]).fill('#fffaf0');
      c.fillStyle = '#ffd166';
      c.beginPath();
      c.arc(0, -72, 2.6, 0, 7);
      c.fill();
    });
    S.dadArm = sprite(16, 34, 8, 4, 2.2, (a, c) => {
      a.shape(
        [
          [-4, -2],
          [4, -2],
          [4, 20],
          [-4, 20]
        ].flatMap(p => [p, p])
      ).fill('#e8662f');
      c.beginPath();
      c.arc(0, 22, 4, 0, 7);
      a.fill('#f0b48c');
    });
    S.pad = sprite(30, 24, 15, 12, 2.4, (a, c) => {
      a.rect(-12, -9, 24, 18, 1).fill('#1b1830');
      a.rect(-10, -7, 20, 14).fill('#0d3a56');
      c.strokeStyle = '#7ff0ff';
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(-7, -3);
      c.lineTo(-1, 0);
      c.lineTo(3, 4);
      c.moveTo(4, -4);
      c.lineTo(-1, 0);
      c.stroke();
      c.fillStyle = '#fff';
      for (const p of [
        [-7, -3],
        [-1, 0],
        [3, 4],
        [4, -4]
      ]) {
        c.beginPath();
        c.arc(p[0], p[1], 1.6, 0, 7);
        c.fill();
      }
    });
    /* the child who tells the story, the same coat as in the bubble */
    S.kid = sprite(44, 60, 22, 56, 2.4, (a, c) => {
      for (const x of [-7, 1])
        a.shape(
          [
            [x, -9],
            [x + 6, -9],
            [x + 6.5, 0],
            [x - 0.5, 0]
          ].flatMap(p => [p, p])
        ).fill('#e8485a');
      a.shape(
        [
          [-9, -33],
          [9, -33],
          [13, -8],
          [-13, -8]
        ].flatMap(p => [p, p])
      ).fill(a.lin(-12, -30, 12, -8, '#ffd95a', '#f0a52e'));
      a.in(() => {
        a.dabs(-14, -34, 28, 28, ['#ffeb9a', '#d98a1e'], 40, 8, 1.4, 0.25, 3);
        c.fillStyle = '#c67d22';
        c.fillRect(-0.7, -30, 1.4, 22);
      });
      c.beginPath();
      c.arc(0, -41, 12, 0, 7);
      a.fill('#ffc93f');
      c.beginPath();
      c.arc(0.6, -40, 9, 0, 7);
      a.fill('#f4c19a');
      a.shape([
        [-8, -42],
        [-5, -48],
        [2, -49],
        [8, -46],
        [9, -42],
        [4, -45],
        [-2, -43]
      ]).fill('#5a3530');
      c.fillStyle = INK;
      for (const x of [-3, 4]) {
        c.beginPath();
        c.arc(x, -39.5, 1.4, 0, 7);
        c.fill();
      }
      c.strokeStyle = INK;
      c.lineWidth = 1.3;
      c.lineCap = 'round';
      c.beginPath();
      c.arc(0.5, -37, 3, 0.4, 2.7);
      c.stroke();
      c.fillStyle = 'rgba(232,105,90,.5)';
      for (const x of [-6, 7]) {
        c.beginPath();
        c.arc(x, -36.6, 1.8, 0, 7);
        c.fill();
      }
    });
    S.kidArm = sprite(12, 26, 6, 3, 2.4, (a, c) => {
      a.shape(
        [
          [-3, -2],
          [3, -2],
          [3.4, 14],
          [-3.4, 14]
        ].flatMap(p => [p, p])
      ).fill('#f7b93a');
      c.beginPath();
      c.arc(0, 16, 3, 0, 7);
      a.fill('#f4c19a');
    });
    [
      ['#4fb0a4', '#f0b48c', '#5a3530'],
      ['#e8695a', '#8a5440', '#1b1830'],
      ['#b9a4dc', '#f4c19a', '#c9c4d8'],
      ['#5f8fd0', '#c98a5a', '#3a2335']
    ].forEach(([coat, skin, hair], i) => {
      S['folk' + i] = sprite(30, 44, 15, 41, 2.4, (a, c) => {
        a.shape(
          [
            [-6, -22],
            [6, -22],
            [8, 0],
            [-8, 0]
          ].flatMap(p => [p, p])
        ).fill(coat);
        a.in(() => a.dabs(-9, -23, 18, 24, ['#fff', INK], 20, 7, 1.4, 0.14, 2.6));
        c.beginPath();
        c.arc(0, -28, 7, 0, 7);
        a.fill(skin);
        c.beginPath();
        c.arc(0, -30, 7.4, 3.0, 6.4);
        a.fill(hair);
        c.fillStyle = INK;
        for (const x of [-2.4, 2.4]) {
          c.beginPath();
          c.arc(x, -27.4, 1, 0, 7);
          c.fill();
        }
        c.beginPath();
        c.arc(0, -25, 2.2, 0, 3.14);
        c.fill();
      });
    });
    /* the dog that took the dinosaur's bone */
    S.dog = sprite(46, 34, 22, 31, 2.2, (a, c) => {
      const f = '#c98a5a',
        g = '#8a5440';
      for (const x of [-12, -6, 6, 11]) a.rect(x, -10, 4.4, 11, 0, 0.3).fill(x == -6 || x == 11 ? f : g);
      a.shape(
        [
          [-15, -18],
          [4, -19],
          [15, -16],
          [15, -7],
          [-14, -7]
        ].flatMap(p => [p, p])
      ).fill(f);
      a.in(() => a.dabs(-16, -20, 32, 14, ['#e8b482', g], 34, 7, 0, 0.3, 3));
      a.shape([
        [8, -28],
        [17, -28],
        [22, -21],
        [21, -17],
        [9, -15]
      ]).fill(f);
      a.shape([
        [9, -28],
        [5, -26],
        [5, -17],
        [10, -18]
      ]).fill(g);
      c.fillStyle = INK;
      c.beginPath();
      c.arc(15, -23.6, 1.3, 0, 7);
      c.fill();
      c.beginPath();
      c.ellipse(22, -21, 1.8, 1.4, 0, 0, 7);
      c.fill();
      a.bone(19, -16, 0.62, 0.15, '#fff3dc');
    });
    S.duck = sprite(34, 30, 17, 17, 2.6, (a, c) => {
      a.shape([
        [-13, 1],
        [-15, -7],
        [-8, -2],
        [2, -3],
        [11, 1],
        [10, 9],
        [-8, 10]
      ]).fill('#ffd23f');
      a.in(() => a.dabs(-15, -8, 28, 20, ['#fff0a0', '#e8a020'], 34, 7, 0.1, 0.3, 3));
      c.beginPath();
      c.arc(6, -7, 6.6, 0, 7);
      a.fill('#ffd94f');
      a.shape(
        [
          [11, -8],
          [17, -6.4],
          [11, -3.6]
        ].flatMap(p => [p, p])
      ).fill('#ff7a35');
      c.fillStyle = INK;
      c.beginPath();
      c.arc(7.5, -8.6, 1.4, 0, 7);
      c.fill();
      c.strokeStyle = '#e0a020';
      c.lineWidth = 1.6;
      c.beginPath();
      c.arc(-3, 2, 5, 0.2, 2.4);
      c.stroke();
    });
    S.coin = sprite(30, 30, 15, 15, 2, (a, c) => {
      c.beginPath();
      c.arc(0, 1.6, 12, 0, 7);
      a.fill('#9a5a1e');
      c.beginPath();
      c.arc(0, 0, 12, 0, 7);
      a.fill(a.lin(-9, -10, 9, 10, '#ffe58a', '#f2a93b'));
      c.beginPath();
      c.arc(0, 0, 8.6, 0, 7);
      a.line('#c67d22', 1.5);
      c.beginPath();
      c.moveTo(0, -6);
      c.bezierCurveTo(7, 1, 4, 6, 0, 6);
      c.bezierCurveTo(-4, 6, -7, 1, 0, -6);
      a.fill('#c67d22');
      c.beginPath();
      c.arc(-4, -5, 2, 0, 7);
      a.fill('rgba(255,255,255,.7)');
    });
    S.lid = sprite(40, 14, 20, 8, 2.2, (a, c) => {
      a.shape(
        [
          [-15, -4],
          [15, -4],
          [16, 3],
          [-16, 3]
        ].flatMap(p => [p, p])
      ).fill(a.lin(0, -4, 0, 4, '#aab4c8', '#4f5878'));
      c.strokeStyle = 'rgba(27,24,48,.45)';
      c.lineWidth = 1.3;
      for (let i = -10; i <= 10; i += 5) {
        c.beginPath();
        c.moveTo(i, -3);
        c.lineTo(i, 1);
        c.stroke();
      }
    });
    S.spade = sprite(26, 52, 13, 44, 2.2, (a, c) => {
      a.rect(-2, -38, 4, 26).fill('#c98a5a');
      a.rect(-7, -42, 14, 4.4, 1).fill('#c98a5a');
      a.shape(
        [
          [-8, -14],
          [8, -14],
          [8, -2],
          [0, 7],
          [-8, -2]
        ].flatMap((p, i) => (i == 3 ? [p] : [p, p]))
      ).fill(a.lin(-8, -14, 8, 6, '#d6dcea', '#7d87a8'));
    });
    /* the hand that shows what to do: a finger in a yellow raincoat sleeve. Its tip is at 0,0 */
    S.hand = sprite(60, 78, 16, 6, 2.2, (a, c) => {
      c.save();
      c.rotate(-0.32);
      c.shadowColor = 'rgba(10,8,30,.5)';
      c.shadowBlur = 8 * D;
      c.shadowOffsetY = 3 * D;
      a.shape([
        [-5, -1],
        [0, -4],
        [5, -1],
        [6, 20],
        [12, 20],
        [19, 24],
        [21, 36],
        [18, 48],
        [-3, 48],
        [-9, 38],
        [-15, 29],
        [-11, 25],
        [-5, 30],
        [-5.5, 12]
      ]).fill('#ffd9b8');
      c.shadowColor = 'transparent';
      c.strokeStyle = 'rgba(160,80,60,.5)';
      c.lineWidth = 1.4;
      for (const x of [7.5, 13]) {
        c.beginPath();
        c.moveTo(x, 21.5);
        c.lineTo(x + 0.5, 29);
        c.stroke();
      }
      c.fillStyle = '#ffeede';
      c.beginPath();
      c.ellipse(0, 1.6, 2.8, 3.4, 0, 0, 7);
      c.fill();
      a.rect(-8, 46, 31, 20, 1).fill(a.lin(-8, 0, 22, 0, '#ffdf6a', '#f2a93b'));
      c.restore();
    });
    S.wheel = sprite(40, 40, 20, 20, 2, (a, c) => {
      for (let i = 0; i < 5; i++) {
        c.rotate(1.2566);
        c.beginPath();
        c.moveTo(0, 0);
        c.quadraticCurveTo(9, -9, 15, 1);
        c.quadraticCurveTo(7, 3, 0, 0);
        a.fill('#ffe9a8');
      }
      c.beginPath();
      c.arc(0, 0, 3.4, 0, 7);
      a.fill('#c67d22');
    });
    S.pump = sprite(70, 60, 32, 30, 2, (a, c) => {
      a.rect(-20, 17, 40, 8, 0, 0.5).fill('#2a2648');
      c.beginPath();
      c.arc(0, 0, 22, 0, 7);
      a.fill(a.lin(-18, -20, 18, 20, '#4fb0a4', '#1f5f70'));
      a.in(() => {
        a.dabs(-24, -24, 48, 48, ['#8fe0cc', '#174a5c'], 60, 9, 0.8, 0.25, 4);
        grainIn(a, -24, -24, 48, 48, 0.3);
      });
      c.beginPath();
      c.arc(0, 0, 22, 0, 7);
      a.line(INK, 1.6);
      c.beginPath();
      c.arc(0, 0, 15.5, 0, 7);
      a.fill('#14243e');
      a.line('#ffd9a0', 2);
      c.fillStyle = '#ffd9a0';
      for (let i = 0; i < 6; i++) {
        c.beginPath();
        c.arc(Math.cos(i * 1.047) * 18.8, Math.sin(i * 1.047) * 18.8, 1.4, 0, 7);
        c.fill();
      }
    });
    S.toilet = sprite(40, 44, 20, 38, 2.4, (a, c) => {
      a.rect(-15, -34, 12, 20, 1).fill(a.lin(-15, 0, -3, 0, '#fff', '#cfd6ee'));
      a.rect(-16.5, -36, 15, 4, 1).fill('#e6eaf8');
      a.shape(
        [
          [-10, -17],
          [13, -17],
          [12, -8],
          [4, -3],
          [-6, -4]
        ].flatMap((p, i) => (i < 2 ? [p, p] : [p]))
      ).fill(a.lin(-8, -17, 10, -3, '#fff', '#b9c3e4'));
      a.rect(-5, -6, 11, 8, 1).fill('#d6dcf0');
      c.beginPath();
      c.ellipse(1.5, -17, 12.5, 3.4, 0, 0, 7);
      a.fill('#e6eaf8');
      c.beginPath();
      c.ellipse(1.5, -17, 9, 2, 0, 0, 7);
      a.fill('#4fd8f0');
      c.fillStyle = '#ffb02e';
      c.fillRect(-8, -30, 4, 2.4);
    });
    for (const [n, w] of [
      ['bucket', '#b07a35'],
      ['bucketL', '#4fd8f0']
    ])
      S[n] = sprite(26, 26, 13, 13, 2.2, (a, c) => {
        c.strokeStyle = '#dfe6f4';
        c.lineWidth = 1.6;
        c.beginPath();
        c.arc(0, -4, 9, 3.3, 6.1);
        c.stroke();
        a.poly([
          [-9, -5],
          [9, -5],
          [7, 10],
          [-7, 10]
        ]).fill(a.lin(-9, 0, 9, 0, '#c9d3ea', '#7685ab'));
        c.beginPath();
        c.ellipse(0, -5, 9, 2.8, 0, 0, 7);
        a.fill(w);
      });
  }
  const ell = (o, x, y, a, b, r = 0) => {
    o.beginPath();
    o.ellipse(x, y, a, b, r, 0, 7);
  };

  /* the cloud. k: mood 0 asleep .. 1 furious, sq: how squashed by the thumb, t time, look: where it looks */
  function cloud(o, x, y, s, k, sq, t, o2 = {}) {
    o.save();
    o.translate(x, y);
    o.scale(s * (1 + sq * 0.1 + Math.sin(t * 1.6) * 0.012), s * (1 - sq * 0.12 - Math.sin(t * 1.6) * 0.012));
    if (k > 0.75 && !o2.still) o.translate(Math.sin(t * 60) * 1.4 * (k - 0.7) * 3, 0);
    put(o, S.calm);
    if (k > 0.02) {
      o.globalAlpha = Math.min(1, k * 1.15);
      put(o, S.mad);
      o.globalAlpha = 1;
    }
    const I = k > 0.55 ? '#0d0d24' : '#2a2850',
      pf = Math.max(sq, 0) * (0.4 + k * 0.6);
    /* cheeks fill with air as the thumb holds */
    for (const i of [-1, 1]) {
      o.fillStyle = k > 0.5 ? 'rgba(120,130,190,.55)' : 'rgba(240,160,160,.55)';
      ell(o, i * (29 + pf * 4), 13, 8 + pf * 8, 6 + pf * 7);
      o.fill();
    }
    o.strokeStyle = o.fillStyle = I;
    o.lineCap = 'round';
    o.lineWidth = 3;
    if (k < 0.12 && sq < 0.05) {
      for (const i of [-1, 1]) {
        o.beginPath();
        o.arc(i * 17, 0, 6, 0.35, 2.8);
        o.stroke();
      }
      o.beginPath();
      o.arc(0, 11, 4, 0.4, 2.7);
      o.stroke();
    } else {
      const e = 5 + Math.min(1, k * 2) * 2;
      for (const i of [-1, 1]) {
        o.fillStyle = '#fff';
        ell(o, i * 17, 1, e + 1.8, e + 2.6);
        o.fill();
        o.fillStyle = I;
        ell(o, i * 17 + (o2.lx || 0) * 2.4, 2.4 + (o2.ly || 0) * 2, e * 0.62, e * 0.74);
        o.fill();
        o.fillStyle = '#fff';
        ell(o, i * 17 - 1.4, 0, 1.5, 1.5);
        o.fill();
        if (k > 0.3) {
          o.fillStyle = k > 0.8 ? '#2a2d59' : '#6a6d9f';
          o.beginPath();
          o.moveTo(i * 30, -14);
          o.lineTo(i * 4, -10 + k * 9);
          o.lineTo(i * 6, -16);
          o.lineTo(i * 28, -18);
          o.fill();
          o.lineWidth = 3.6;
          o.beginPath();
          o.moveTo(i * 28, -13);
          o.lineTo(i * 8, -11 + k * 9);
          o.stroke();
        }
      }
      o.lineWidth = 3;
      o.beginPath();
      if (sq > 0.3) {
        ell(o, 0, 17, 3.4, 2.4 + k);
        o.fill();
      } else if (k > 0.7) {
        o.moveTo(-11, 19);
        for (let i = 0; i < 6; i++) o.lineTo(-11 + i * 4.4, 19 + (i % 2 ? -3.4 : 1.4));
        o.stroke();
      } else if (k > 0.35) {
        o.arc(0, 22, 6, 3.5, 5.9);
        o.stroke();
      } else {
        ell(o, 0, 16, 3, 3.6);
        o.fill();
      }
    }
    o.restore();
  }
  /* Queenie. sad 0..1, crown 0..1, dir 1 looks left */
  function fish(o, x, y, s, sad, t, { dir = 1, crown = 0, fast = 0 } = {}) {
    const w = Math.sin(t * (sad > 0.5 ? 2.4 : 6 + fast * 8)),
      b = sad > 0.5;
    o.save();
    o.translate(x, y);
    o.scale(s * dir, s);
    o.rotate(b ? -0.16 + w * 0.03 : w * 0.04);
    const f1 = b ? '#7f8a9c' : '#ff8a3c',
      f2 = b ? '#a9b0bb' : '#ffc26b';
    o.save();
    o.translate(23, 0);
    o.scale(1 - Math.abs(w) * 0.35, 1);
    o.rotate(b ? 0.45 : w * 0.18);
    o.fillStyle = f1;
    o.beginPath();
    o.moveTo(-4, -3);
    o.bezierCurveTo(6, -14, 16, -21, 23, -17);
    o.bezierCurveTo(16, -6, 16, 6, 23, 17);
    o.bezierCurveTo(14, 20, 6, 12, -4, 4);
    o.fill();
    o.strokeStyle = f2;
    o.lineWidth = 1.4;
    for (const g of [-0.5, -0.17, 0.17, 0.5]) {
      o.beginPath();
      o.moveTo(4, g * 8);
      o.lineTo(17, g * 26);
      o.stroke();
    }
    o.restore();
    o.fillStyle = f1;
    o.beginPath();
    o.moveTo(-10, -14);
    o.quadraticCurveTo(-2, b ? -20 : -32 + w * 2, 15, -19 + w * 2);
    o.quadraticCurveTo(13, -12, 16, -7);
    o.fill();
    o.beginPath();
    o.moveTo(-2, 14);
    o.quadraticCurveTo(2, 25, 11, 21);
    o.quadraticCurveTo(9, 15, 10, 12);
    o.fill();
    put(o, b ? S.fishS : S.fish);
    o.fillStyle = f2;
    o.save();
    o.translate(2, 6);
    o.rotate(0.5 + w * 0.35 + (b ? 0.5 : 0));
    ell(o, 6, 0, 8, 4);
    o.fill();
    o.restore();
    o.fillStyle = '#fff';
    ell(o, -14, -4, 6.6, b ? 5.6 : 6.9);
    o.fill();
    o.fillStyle = INK;
    ell(o, -15.6, b ? -2 : -4, 3.6, 4.1);
    o.fill();
    o.fillStyle = '#fff';
    ell(o, -17, b ? -3.4 : -6, 1.4, 1.4);
    o.fill();
    o.strokeStyle = INK;
    o.lineCap = 'round';
    o.lineWidth = 1.8;
    if (b) {
      o.beginPath();
      o.moveTo(-21, -15.5);
      o.quadraticCurveTo(-14, -15.5, -7, -9.5);
      o.stroke();
      o.beginPath();
      o.arc(-20.4, 13, 4.4, 4, 5.7);
      o.stroke();
      o.fillStyle = '#c8ecff';
      const q = (t * 0.7) % 1;
      ell(o, -13, 3 + q * 12, 2, 2.8);
      o.globalAlpha = 1 - q;
      o.fill();
      o.globalAlpha = 1;
    } else {
      o.beginPath();
      o.arc(-20, 3.4, 5.4, 0.35, 1.9);
      o.stroke();
      o.lineWidth = 1.5;
      for (const g of [0, 1, 2]) {
        o.beginPath();
        o.moveTo(-11.6 + g * 2, -9.6 + g * 1.3);
        o.lineTo(-10 + g * 3, -12.6 + g * 1.6);
        o.stroke();
      }
      o.fillStyle = 'rgba(232,72,58,.45)';
      ell(o, -12, 6.4, 3.4, 2.2);
      o.fill();
    }
    if (crown) {
      o.save();
      o.translate(-9, -17);
      o.rotate(-0.12);
      o.scale(crown, crown);
      o.fillStyle = '#ffd23f';
      o.strokeStyle = '#b8791c';
      o.lineWidth = 1.3;
      o.beginPath();
      o.moveTo(-10, 0);
      o.lineTo(-12, -12);
      o.lineTo(-5.4, -6.5);
      o.lineTo(0, -15);
      o.lineTo(5.4, -6.5);
      o.lineTo(12, -12);
      o.lineTo(10, 0);
      o.closePath();
      o.fill();
      o.stroke();
      o.fillStyle = '#e8485a';
      ell(o, 0, -4, 1.8, 1.8);
      o.fill();
      o.restore();
    }
    o.restore();
  }
  /* Dad. wave 0..1 lifts an arm */
  function dad(o, x, y, s, t, wave = 0, look = 0) {
    o.save();
    o.translate(x, y);
    o.scale(s, s * (1 + Math.sin(t * 2) * 0.008));
    if (look < 0) o.scale(-1, 1);
    o.save();
    o.translate(-12, -47);
    o.rotate(0.35 + wave * (2.3 + Math.sin(t * 11) * 0.3));
    put(o, S.dadArm);
    o.restore();
    put(o, S.dad);
    o.save();
    o.translate(12, -47);
    o.rotate(-0.5);
    put(o, S.dadArm);
    o.restore();
    o.save();
    o.translate(9, -31);
    o.rotate(-0.12);
    put(o, S.pad);
    o.restore();
    o.restore();
  }
  function kid(o, x, y, s, t, wave = 0) {
    o.save();
    o.translate(x, y - Math.abs(Math.sin(t * 6)) * 5 * wave);
    o.scale(s, s);
    for (const i of [-1, 1]) {
      o.save();
      o.translate(i * 9, -30);
      o.rotate(i * (-0.35 - wave * (2.1 + Math.sin(t * 12 + i) * 0.3)));
      put(o, S.kidArm);
      o.restore();
    }
    put(o, S.kid);
    o.restore();
  }
  /* a neighbour, who jumps for joy when k is 1 */
  function folk(o, i, x, y, s, t, k) {
    o.save();
    o.translate(x, y - Math.abs(Math.sin(t * 5 + i * 1.3)) * 9 * k);
    o.scale(s, s);
    o.strokeStyle = ['#4fb0a4', '#e8695a', '#b9a4dc', '#5f8fd0'][i];
    o.lineWidth = 3.6;
    o.lineCap = 'round';
    for (const j of [-1, 1]) {
      o.beginPath();
      o.moveTo(j * 5, -19);
      o.lineTo(j * (10 + Math.sin(t * 9 + i) * 1.5), -19 + (k ? -12 : 9));
      o.stroke();
    }
    put(o, S['folk' + i]);
    o.restore();
  }
  const at =
    (n, dx = 0, dy = 0) =>
    (o, x, y, s = 1, r = 0, al = 1) => {
      o.save();
      o.translate(x, y);
      o.scale(s, s);
      if (r) o.rotate(r);
      o.globalAlpha *= al;
      put(o, S[n], dx, dy);
      o.restore();
    };
  function pump(o, x, y, s, a) {
    o.save();
    o.translate(x, y);
    o.scale(s, s);
    put(o, S.pump);
    o.rotate(a);
    put(o, S.wheel);
    o.restore();
  }
  /* the cleaning works, x,y the middle of its pool. glass 1: of light */
  function works(o, x, y, s, a, glass) {
    const W = glass ? '#123f6e' : '#e6ecfa',
      L = glass ? '#bff6ff' : INK;
    o.save();
    o.translate(x, y);
    o.scale(s, s);
    o.lineJoin = 'round';
    o.lineWidth = 2;
    o.strokeStyle = L;
    o.fillStyle = W;
    o.beginPath();
    o.rect(-13, -32, 26, 24);
    o.fill();
    o.stroke();
    o.fillStyle = glass ? '#1d6a9e' : '#3f6fb0';
    o.beginPath();
    o.moveTo(-18, -31);
    o.lineTo(0, -45);
    o.lineTo(18, -31);
    o.closePath();
    o.fill();
    o.stroke();
    o.fillStyle = '#4fd8f0';
    o.beginPath();
    o.moveTo(0, -29);
    o.bezierCurveTo(8, -19, 5, -13, 0, -13);
    o.bezierCurveTo(-5, -13, -8, -19, 0, -29);
    o.fill();
    o.fillStyle = glass ? '#0d2f5a' : '#a9b6d6';
    o.beginPath();
    o.ellipse(0, 3, 20, 12, 0, 0, 7);
    o.fill();
    o.stroke();
    o.fillStyle = '#5fd0e4';
    o.beginPath();
    o.ellipse(0, 1, 15.5, 8, 0, 0, 7);
    o.fill();
    o.save();
    o.translate(0, 1);
    o.scale(1, 0.52);
    o.rotate(a);
    o.strokeStyle = glass ? '#fff' : '#33406e';
    o.lineWidth = 3.4;
    o.beginPath();
    o.moveTo(-14, 0);
    o.lineTo(14, 0);
    o.stroke();
    o.restore();
    o.restore();
  }
  /* a five-pointed star with soft corners */
  function star(o, x, y, r, a = 0, col = '#ffe58a') {
    o.save();
    o.translate(x, y);
    o.rotate(a);
    o.fillStyle = o.strokeStyle = col;
    o.lineJoin = 'round';
    o.lineWidth = r * 0.28;
    o.beginPath();
    for (let i = 0; i < 10; i++) {
      const q = i * 0.6283 - 1.5708,
        k = i % 2 ? r * 0.46 : r * 0.86;
      o.lineTo(Math.cos(q) * k, Math.sin(q) * k);
    }
    o.closePath();
    o.fill();
    o.stroke();
    o.restore();
  }
  function glow(o, x, y, r, col, al = 1) {
    const g = o.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    o.save();
    o.globalCompositeOperation = 'lighter';
    o.globalAlpha *= al;
    o.fillStyle = g;
    o.fillRect(x - r, y - r, r * 2, r * 2);
    o.restore();
  }
  return {
    init,
    works,
    cloud,
    fish,
    dad,
    kid,
    folk,
    pump,
    star,
    glow,
    dog: at('dog'),
    duck: at('duck'),
    coin: at('coin'),
    lid: at('lid'),
    spade: at('spade'),
    hand: at('hand'),
    bucket: at('bucket'),
    bucketL: at('bucketL'),
    pad: at('pad'),
    wheel: at('wheel'),
    toilet: at('toilet')
  };
})();

/* the fifteen stars over Puddlewick draw Queenie with her crown. Places in a box 1 wide and .62 high; lines may bend at places that are no star */
const SKY = {
  at: [
    [0.05, 0.37],
    [0.23, 0.33],
    [0.25, 0.53],
    [0.53, 0.56],
    [0.74, 0.39],
    [0.62, 0.25],
    [0.97, 0.19],
    [0.96, 0.58],
    [0.86, 0.39],
    [0.47, 0.42],
    [0.22, 0.21],
    [0.49, 0.18],
    [0.17, 0.05],
    [0.35, 0.0],
    [0.55, 0.03]
  ],
  lines: [
    [0, 2, 3, 4, 5, 11, 10, 0],
    [4, 6, 8, 7, 4],
    [[0.4, 0.35], 9, [0.4, 0.49]],
    [10, 12, [0.27, 0.11], 13, [0.44, 0.1], 14, 11]
  ]
};
