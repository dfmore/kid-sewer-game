/* gl.js: the water. One WebGL canvas draws the painted scene, the pipes, the tanks, the river and the drops.
   All places are in CSS pixels of the screen, y down. Nothing here knows the rules of the game. */
const G = (() => {
  let gl,
    cv,
    W = 1,
    H = 1,
    D = 1,
    P = {},
    buf,
    tex = {},
    fbo,
    ftex,
    fw,
    fh,
    t = 0,
    cam = [0, 0, 1],
    light = { dark: 0, flash: 0, neon: 0 };

  const HEAD = `precision highp float;
uniform vec2 R;uniform vec3 cam;uniform float t;uniform float dark;uniform float flash;uniform float neon;`;
  const NOISE = `
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return ns(p)*.6+ns(p*2.1+7.)*.28+ns(p*4.3+3.)*.12;}
vec3 mood(vec3 c){c=mix(c,c*vec3(.50,.56,.78),dark);return c+flash*vec3(.55,.6,.7);}
/* the colour of water: p place, d depth under the surface in px, m dirt 0..1, f how far it has flowed in px */
vec3 liquid(vec2 p,float d,float m,float f){
  float a=clamp(d/70.,0.,1.);
  vec3 cl=mix(mix(vec3(.38,.66,.72),vec3(.06,.23,.38),smoothstep(0.,1.,a)),mix(vec3(.36,.92,.94),vec3(.04,.46,.70),smoothstep(0.,1.,a)),neon);
  vec3 di=mix(vec3(.80,.56,.25),vec3(.36,.21,.11),smoothstep(0.,1.,a));
  float n=fbm(vec2(p.x-f,p.y*1.6)*.045+vec2(0.,t*.12));
  float sw=ns(vec2((p.x-f)*.02+n*2.,p.y*.09));
  vec2 q=vec2(p.x-f*.6,p.y*2.1)*.021;                 /* light that wanders on the water: the thin lines between two warped clouds */
  float w1=ns(q+vec2(t*.16,-t*.09)+n*.9),w2=ns(q*1.7-vec2(t*.12,t*.15)+n*1.3+9.);
  float ca=pow(1.-min(abs(w1-w2)*5.5,1.),3.);
  cl+=vec3(.50,.74,.72)*ca*mix(.30,.42,neon)*(1.-a*.55)+(n-.5)*.13;
  di+=vec3(.30,.20,.09)*(sw-.45)*.9+(n-.5)*.10;
  return mix(cl,di,m);
}`;
  const VQ = `attribute vec2 a;varying vec2 p;uniform vec2 R;uniform vec3 cam;
void main(){p=a*R;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);}`;

  const SRC = {
    /* the painted scene: picture A, and inside the circle rv (x,y,radius) picture B */
    bg: [
      VQ,
      HEAD +
        NOISE +
        `varying vec2 p;uniform sampler2D A,B;uniform vec3 rv;
void main(){vec2 q=(p-cam.xy)/cam.z/R;vec3 c=texture2D(A,q).rgb;
 if(rv.z>0.){float d=distance(p,rv.xy)-rv.z+8.*sin(atan(p.y-rv.y,p.x-rv.x)*9.+t*3.);
  c=mix(c,texture2D(B,q).rgb,smoothstep(1.,-1.,d));c+=vec3(.6,.95,.9)*exp(-abs(d)*.12)*.7;}
 gl_FragColor=vec4(mood(c),1.);}`
    ],
    fg: [
      VQ,
      HEAD +
        NOISE +
        `varying vec2 p;uniform sampler2D A;
void main(){vec4 c=texture2D(A,(p-cam.xy)/cam.z/R);gl_FragColor=vec4(mood(c.rgb/max(c.a,.001))*c.a,c.a);}`
    ],
    /* a pipe: c centre line, n its normal, u px along it. The strip is wider than the pipe, to hold its glow */
    pipe: [
      `attribute vec2 c;attribute vec3 n;attribute float u;uniform vec2 R;uniform vec3 cam;uniform float r,gw;
varying vec2 p;varying float s,x,g;varying vec2 nn;
void main(){float w=(r+gw)*n.z;p=c+n.xy*w;s=w;x=u;g=n.y;nn=n.xy;vec2 q=(p*cam.z+cam.xy)/R;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}`,
      HEAD +
        NOISE +
        `varying vec2 p;varying float s,x,g;varying vec2 nn;uniform float r,fill,h0,h1_,flow,dirt,kind,len;uniform vec4 stat;uniform sampler2D A;
void main(){
 float v=s/r,e=abs(v),up=v*g;                      /* up: -1 top of the pipe, 1 bottom, where the pipe lies flat */
 float flat_=smoothstep(.25,.7,abs(g));
 float wob=sin(x*.09-flow*.09+sin(x*.031))*1.1+sin(x*.21-flow*.17)*.6;
 wob*=min(1.,r*.09)*step(.02,fill);
 float front=clamp((h1_-x)/(60.+r*2.),0.,1.),fl2=fill*mix(1.,sqrt(front)*.9+.1,step(front,.999)*flat_);  /* the front of the water is a thin wedge */
 float lv=(up/max(abs(g),.001)-(1.-2.*fl2))*r+wob*(1.-smoothstep(.9,1.,fill));
 float core=(mix(.30,.92,fill)-e)*r+(ns(vec2(x*.05-flow*.08,v*1.5+3.))-.5)*r*.7;
 float sd=mix(core,lv,flat_);
 sd=min(sd,h1_-x-r*.9*v*v*(1.-flat_*.8));sd=min(sd,x-h0-r*.5*v*v);
 if(fill<.01)sd=-9.;
 float inside=smoothstep(.7,-.7,(e-1.)*r);
 float glow=exp(-max(0.,s*sign(s)-r)*.16)*(1.-inside);
 vec2 q=((p*cam.z+cam.xy)-cam.xy)/cam.z/R;
 vec3 back=texture2D(A,q+nn*v*v*v*7./R).rgb*mix(.42,.5,kind)+mix(vec3(.05,.03,.03),vec3(.05,.11,.17),kind);
 float dep=mix((1.-e)*r*1.3,max(0.,(up/max(abs(g),.001)-(1.-2.*fill))*r),flat_);
 vec3 w=liquid(vec2(x*.9,s*1.4),dep*70./max(24.,r*2.)*.9,dirt,flow);
 float line=exp(-sd*sd*.35)*step(0.,sd+1.5);
 w+=line*mix(vec3(.5,.55,.5),vec3(.42,.32,.18),dirt)*mix(.35,1.,flat_);
 w+=smoothstep(34.,0.,h1_-x)*(.25+.55*ns(vec2(x*.3-flow*.2,s*.5)))*step(x,h1_);
 float cell=floor(x*.05-flow*.05),bx=fract(x*.05-flow*.05)-.5,hy=h1(vec2(cell,3.)); /* bubbles that ride along */
 vec2 bb=vec2(bx*20.,(up-mix(.9,1.-1.6*fill,hy))*r);
 w+=smoothstep(2.6,1.2,length(bb))*step(.45,hy)*.32*flat_;
 float wa=smoothstep(-.8,.8,sd)*.94;
 vec3 c=mix(back,w,wa);
 /* the wall: clay in the real town, glass in the copy */
 float lit=-(nn.y*sign(1.)*v*.85+nn.x*v*.5);        /* the light comes from the top left */
 float spec=exp(-pow((lit-.52)/.13,2.))*.55+exp(-pow((lit+.72)/.10,2.))*.16;
 vec3 clay=mix(vec3(.66,.38,.30),vec3(1.,.80,.60),clamp(lit*.6+.5,0.,1.));
 float px=(1.-e)*r;                                 /* px from the outside of the wall */
 c*=mix(1.,.45,smoothstep(7.5,3.6,px)*(1.-kind));
 vec3 glass=vec3(.66,.95,1.)*(.78+.32*lit);
 float wall2=mix(smoothstep(4.2,3.4,px),smoothstep(2.6,1.4,px)*.85,kind);
 c+=vec3(.05,.13,.19)*kind*(1.-wa)*(.6+.4*lit);
 c=mix(c,mix(clay,glass,kind),wall2);
 c+=spec*mix(vec3(.55,.42,.34),vec3(.8,.95,1.),kind)*mix(.55,.9,kind)*(1.-wall2*.4);
 c=mix(c,stat.rgb*(.42+.95*dot(c,vec3(.33))),min(1.,stat.a*.86)*step(stat.g,.5));c=mix(c,stat.rgb,stat.a*(.10+.76*smoothstep(.62,1.,e)));
 c*=mix(smoothstep(-.4,1.2,px)*.8+.2,1.,kind);
 float a=inside;
 if(kind>1.5){float sk=ns(vec2(x*.035-flow*.05,v*2.2+7.));a=smoothstep(-.8,.8,(1.-e)*r)*(.80+.2*sk);c=liquid(vec2(x*.5,s*1.2),14.+22.*(1.-e)*r/8.,dirt,flow)+(sk-.45)*mix(vec3(.30,.40,.40),vec3(.38,.30,.18),dirt)+smoothstep(.35,.95,e)*mix(vec3(.18,.24,.24),vec3(.22,.17,.09),dirt);}
 vec3 o=mood(c)*a;
 float ga=glow*(stat.a*.75+(kind>.5&&kind<1.5?.10:0.));
 o+=mix(vec3(.4,.85,1.),stat.rgb,step(.01,stat.a))*ga;
 float ends=smoothstep(-1.,1.,x)*smoothstep(-1.,1.,len-x);
 gl_FragColor=vec4(o*ends,(a+ga*.35)*ends);
}`
    ],
    /* a tank (kind 0 real, 1 glass), the river (kind 2) or a puddle (kind 3). b box x,y,w,h. z: y of the surface at this x */
    box: [
      `attribute vec2 c;attribute float z;uniform vec2 R;uniform vec3 cam;varying vec2 p;varying float sf;
void main(){p=c;sf=z;vec2 q=(p*cam.z+cam.xy)/R;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}`,
      HEAD +
        NOISE +
        `varying vec2 p;varying float sf;uniform vec4 b;uniform float kind,dirt,flow,rad,empty;uniform vec3 plume;uniform sampler2D A;uniform vec4 stat;
void main(){
 vec2 h=b.zw*.5,q=abs(p-b.xy-h)-h+rad;float sd=length(max(q,0.))+min(max(q.x,q.y),0.)-rad;
 float d=p.y-sf,m=dirt;
 if(plume.z>0.){float D=length((p-plume.xy)*vec2(1.,1.9));
  float n=fbm(p*.022+vec2(t*.10,-t*.07));m=max(m,plume.z*smoothstep(.25,-.35,(D/max(b.z*1.25*rad,1.)-1.)+(n-.5)*1.5));}
 if(kind>1.5){
  float a=smoothstep(-.8,.8,d);
  if(kind>2.5)a*=.96;
  vec2 uv=p+vec2(sin(p.y*.11+t*1.3)*3.+sin(p.y*.05-t)*3.,cos(p.x*.06+t)*2.)*min(1.,d*.05);
  vec3 bed=texture2D(A,uv/R).rgb;
  vec3 w=liquid(p,d*(kind>2.5?3.:.75),m,flow);
  float see=kind>2.5?.12:mix(.42,.10,m)*exp(-d*.006);
  w=mix(w,bed,see);
  w+=exp(-d*d*.10)*mix(vec3(.45,.5,.45),vec3(.35,.27,.16),m)*step(-1.5,d);
  if(kind<2.5){w+=mix(vec3(.20,.13,.10),vec3(0.),neon)*exp(-d*.045)*(1.-m*.7);float ray=pow(max(0.,sin((p.x+p.y*.55)*.021+sin(t*.23)*2.)),6.)*exp(-d*.018);w+=ray*vec3(.16,.26,.24)*(1.-m);}
  gl_FragColor=vec4(mood(w)*a,a);return;}
 float a=smoothstep(.7,-.7,sd);
 vec3 back=texture2D(A,(p-(p-b.xy-h)*.05)/R).rgb*.35+mix(vec3(.05,.045,.06),vec3(.05,.12,.19),kind);
 back+=.05*smoothstep(1.2,.2,abs(mod(p.y-b.y,b.w/5.)-1.))*step(p.x,b.x+16.);
 float bs=d+5.+sin(p.x*.13+t*1.7)*1.1;               /* the far edge of the surface */
 vec3 w=liquid(p,d*80./b.w*1.1,m,flow);
 vec3 c=mix(back,liquid(p*1.3,0.,m,flow)*.92+.06,smoothstep(-.8,.8,bs)*step(.5,1.-empty));
 c=mix(c,w,smoothstep(-.8,.8,d)*step(.5,1.-empty));
 c+=exp(-d*d*.22)*mix(vec3(.4,.45,.4),vec3(.42,.31,.17),m)*step(.5,1.-empty);
 float e=smoothstep(-5.,-3.6,sd),lx=(p.x-b.x)/b.z,ly=(p.y-b.y)/b.w;
 vec3 clay=mix(vec3(1.,.80,.60),vec3(.62,.36,.29),clamp(lx*.6+ly*.6,0.,1.));
 c*=mix(1.,.5,smoothstep(-10.,-4.5,sd)*(1.-kind));
 vec3 glass=vec3(.62,.93,1.)*(1.05-.5*(lx+ly)*.6);
 c=mix(c,mix(clay,glass,kind),mix(e,smoothstep(-2.6,-1.4,sd)*.85,kind));
 c+=(exp(-pow((lx-.13)/.035,2.))*.30+exp(-pow((lx-.22)/.015,2.))*.16)*smoothstep(.04,.12,ly)*smoothstep(.96,.8,ly)*mix(.55,1.,kind);
 c=mix(c,stat.rgb,stat.a*.6*smoothstep(-7.,0.,sd));
 gl_FragColor=vec4(mood(c)*a,a);
}`
    ],
    /* drops: soft dots into a small picture, then one pass turns the sum into liquid with an edge and a shine */
    dot: [
      `attribute vec4 a;attribute float m;uniform vec2 R;uniform vec3 cam;uniform float px;varying float mm,al;
void main(){vec2 q=(a.xy*cam.z+cam.xy)/R;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);gl_PointSize=a.z*px*cam.z;mm=m;al=a.w;}`,
      `precision mediump float;varying float mm,al;void main(){vec2 q=gl_PointCoord*2.-1.;float d=max(0.,1.-dot(q,q));d=d*d*al;gl_FragColor=vec4(d,d*mm,0.,d);}`
    ],
    liq: [
      VQ,
      HEAD +
        NOISE +
        `varying vec2 p;uniform sampler2D F,A;uniform vec2 fs;
void main(){vec2 q=vec2(p.x,R.y-p.y)/R;vec4 f=texture2D(F,q);if(f.r<.2)discard;
 vec2 o=1.5/fs;
 vec2 g=vec2(texture2D(F,q-vec2(o.x,0.)).r-texture2D(F,q+vec2(o.x,0.)).r,texture2D(F,q+vec2(0.,o.y)).r-texture2D(F,q-vec2(0.,o.y)).r);
 float a=smoothstep(.30,.42,f.r),m=clamp(f.g/f.r,0.,1.);
 vec3 n=normalize(vec3(g*1.6,.55));
 vec3 w=liquid(p,18.+n.y*22.,m,0.);
 w=mix(w,texture2D(A,(p+n.xy*9.)/R).rgb,.34*(1.-m*.35));
 float sp=pow(max(0.,dot(n,normalize(vec3(-.45,-.6,.65)))),18.);
 w+=sp*.85+smoothstep(.75,.3,f.r)*mix(vec3(.30,.38,.36),vec3(.36,.29,.18),m);
 gl_FragColor=vec4(mood(w)*a*.95,a*.95);}`
    ]
  };

  function prog(k) {
    const mk = (ty, s) => {
      const o = gl.createShader(ty);
      gl.shaderSource(o, s);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(k + ': ' + gl.getShaderInfoLog(o));
      return o;
    };
    const o = gl.createProgram();
    gl.attachShader(o, mk(gl.VERTEX_SHADER, SRC[k][0]));
    gl.attachShader(o, mk(gl.FRAGMENT_SHADER, SRC[k][1]));
    gl.linkProgram(o);
    const u = {},
      a = {},
      nu = gl.getProgramParameter(o, gl.ACTIVE_UNIFORMS),
      na = gl.getProgramParameter(o, gl.ACTIVE_ATTRIBUTES);
    for (let i = 0; i < nu; i++) {
      const n = gl.getActiveUniform(o, i).name;
      u[n] = gl.getUniformLocation(o, n);
    }
    for (let i = 0; i < na; i++) {
      const n = gl.getActiveAttrib(o, i).name;
      a[n] = gl.getAttribLocation(o, n);
    }
    return { o, u, a };
  }
  function use(k, un, data, lay) {
    const p = P[k];
    gl.useProgram(p.o);
    gl.uniform2f(p.u.R, W, H);
    if (p.u.cam) gl.uniform3f(p.u.cam, cam[0], cam[1], cam[2]);
    if (p.u.t) gl.uniform1f(p.u.t, t);
    if (p.u.dark) gl.uniform1f(p.u.dark, light.dark);
    if (p.u.flash) gl.uniform1f(p.u.flash, light.flash);
    if (p.u.neon) gl.uniform1f(p.u.neon, light.neon);
    for (const n in un) {
      const v = un[n],
        l = p.u[n];
      if (!l) continue;
      if (v.length) gl['uniform' + v.length + 'fv'](l, v);
      else if (n < 'Z' && n.length == 1) gl.uniform1i(l, v);
      else gl.uniform1f(l, v);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    const st = lay.reduce((s, l) => s + l[1], 0) * 4;
    let of = 0;
    for (let i = 0; i < 4; i++) gl.disableVertexAttribArray(i);
    for (const [n, c] of lay) {
      const at = p.a[n];
      if (at >= 0) {
        gl.enableVertexAttribArray(at);
        gl.vertexAttribPointer(at, c, gl.FLOAT, false, st, of);
      }
      of += c * 4;
    }
  }
  const QUAD = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
  function quad(k, un) {
    use(k, un, QUAD, [['a', 2]]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function init(canvas) {
    cv = canvas;
    const o = { alpha: false, antialias: false, depth: false, premultipliedAlpha: true, powerPreference: 'high-performance' };
    gl = cv.getContext('webgl', o) || cv.getContext('experimental-webgl', o);
    if (!gl) return false;
    build();
    return true;
  }
  function build() {
    for (const k in SRC) P[k] = prog(k);
    buf = gl.createBuffer();
    tex = {};
    fbo = null;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  function size(w, h, d) {
    W = w;
    H = h;
    D = d;
    cv.width = Math.round(w * d);
    cv.height = Math.round(h * d);
    fw = Math.ceil(cv.width / 2);
    fh = Math.ceil(cv.height / 2);
    if (fbo) {
      gl.deleteFramebuffer(fbo);
      gl.deleteTexture(ftex);
    }
    ftex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, ftex);
    wrap();
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, fw, fh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, ftex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  function wrap() {
    for (const [a, b] of [
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR]
    ])
      gl.texParameteri(gl.TEXTURE_2D, a, b);
  }
  /* give the GPU a painted canvas: name 'a' the scene, 'b' the other scene, 'f' what stands in front of the water */
  function paint(name, c) {
    if (!c) {
      if (tex[name]) gl.deleteTexture(tex[name]);
      delete tex[name];
      return;
    }
    tex[name] = tex[name] || gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex[name]);
    wrap();
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  }
  function bind(un, tx) {
    gl.activeTexture(gl.TEXTURE0 + un);
    gl.bindTexture(gl.TEXTURE_2D, tx || null);
    gl.activeTexture(gl.TEXTURE0);
  }

  /* start a frame. o: t seconds, cam [x,y,zoom], dark 0..1, flash 0..1, rv [x,y,radius] shows picture b inside the circle */
  function begin(o) {
    t = o.t % 1000;
    cam = o.cam || [0, 0, 1];
    light = { dark: o.dark || 0, flash: o.flash || 0, neon: o.neon || 0 };
    gl.viewport(0, 0, cv.width, cv.height);
    bind(0, tex.a);
    bind(1, tex.b || tex.a);
    quad('bg', { A: 0, B: 1, rv: (tex.b && o.rv) || [0, 0, 0] });
  }
  function front() {
    if (!tex.f) return;
    bind(0, tex.f);
    quad('fg', { A: 0 });
    bind(0, tex.a);
  }

  /* a pipe's centre line from corner points, with round corners. rr: corner radius */
  function path(pts, rr = 14) {
    const out = [],
      add = (x, y) => {
        const l = out[out.length - 1];
        if (!l || Math.hypot(l[0] - x, l[1] - y) > 0.5) out.push([x, y]);
      };
    const seg = (x0, y0, x1, y1) => {
      const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 7));
      for (let i = 0; i <= n; i++) add(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n);
    };
    let [px, py] = pts[0];
    for (let i = 1; i < pts.length; i++) {
      const [x, y] = pts[i];
      if (i == pts.length - 1) {
        seg(px, py, x, y);
        break;
      }
      const [nx, ny] = pts[i + 1],
        a = Math.hypot(x - pts[i - 1][0], y - pts[i - 1][1]),
        b = Math.hypot(nx - x, ny - y),
        k = Math.min(rr, a / 2, b / 2);
      const ax = x - ((x - pts[i - 1][0]) / a) * k,
        ay = y - ((y - pts[i - 1][1]) / a) * k,
        bx = x + ((nx - x) / b) * k,
        by = y + ((ny - y) / b) * k;
      seg(px, py, ax, ay);
      for (let j = 1; j <= 6; j++) {
        const q = j / 6,
          r = 1 - q;
        add(r * r * ax + 2 * r * q * x + q * q * bx, r * r * ay + 2 * r * q * y + q * q * by);
      }
      px = bx;
      py = by;
    }
    const n = out.length,
      d = new Float32Array(n * 12);
    let L = 0;
    const at = [];
    for (let i = 0; i < n; i++) {
      const p = out[Math.max(0, i - 1)],
        q = out[Math.min(n - 1, i + 1)],
        l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1,
        nx = -(q[1] - p[1]) / l,
        ny = (q[0] - p[0]) / l;
      if (i) L += Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]);
      at.push(L);
      d.set([out[i][0], out[i][1], nx, ny, -1, L, out[i][0], out[i][1], nx, ny, 1, L], i * 12);
    }
    return { d, n: n * 2, len: L, pts: out, at };
  }
  /* the place at u px along a path */
  function along(p, u) {
    let i = 1;
    while (i < p.at.length - 1 && p.at[i] < u) i++;
    const a = p.at[i - 1],
      k = Math.max(0, Math.min(1, (u - a) / (p.at[i] - a || 1))),
      A = p.pts[i - 1],
      B = p.pts[i];
    return [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, Math.atan2(B[1] - A[1], B[0] - A[0])];
  }
  /* o: path, r radius, fill 0..1, tail and head px along the pipe where the water is, flow px, dirt 0..1, glass 0 or 1, stat [r,g,b,a] */
  function pipe(o) {
    use(
      'pipe',
      {
        r: o.r,
        fill: o.fill || 0,
        h0: o.tail == null ? -99 : o.tail,
        h1_: o.head == null ? 1e5 : o.head,
        flow: o.flow || 0,
        dirt: o.dirt == null ? 1 : o.dirt,
        kind: o.glass || 0,
        len: o.path.len,
        gw: o.glow == null ? 14 : o.glow,
        stat: o.stat || [0, 0, 0, 0],
        A: 0
      },
      o.path.d,
      [
        ['c', 2],
        ['n', 3],
        ['u', 1]
      ]
    );
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, o.path.n);
  }
  /* o: x,y,w,h, wave (a Wave), kind 0 clay tank, 1 glass tank, 2 river, 3 puddle, dirt, flow, plume [x,y,strength] and spread 0..1 */
  function box(o) {
    const w = o.wave,
      n = w.n,
      d = new Float32Array(n * 12),
      up = o.kind > 1 ? 16 : 0;
    for (let i = 0; i < n; i++) {
      const x = o.x + (o.w * i) / (n - 1),
        z = w.y(i);
      d.set([x, o.kind > 1 ? Math.min(z, o.y + o.h) - up : o.y, z, x, o.y + o.h, z], i * 6);
    }
    use(
      'box',
      {
        b: [o.x, o.y, o.w, o.h],
        kind: o.kind || 0,
        dirt: o.dirt || 0,
        flow: o.flow || 0,
        rad: o.plume ? o.spread : o.rad == null ? 9 : o.rad,
        plume: o.plume || [0, 0, 0],
        empty: o.empty ? 1 : 0,
        stat: o.stat || [0, 0, 0, 0],
        A: 0
      },
      d.subarray(0, n * 6),
      [
        ['c', 2],
        ['z', 1]
      ]
    );
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, n * 2);
  }
  /* water with its bank on the left: rows [y, x of the bank], out to the right edge x2 */
  function shore(rows, x2, flow) {
    const d = new Float32Array(rows.length * 6);
    rows.forEach(([y, x], i) => d.set([x - 14, y, y + 14, x2, y, y - (x2 - x)], i * 6));
    use('box', { b: [0, 0, W, H], kind: 2, dirt: 0, flow, rad: 1, plume: [0, 0, 0], empty: 0, stat: [0, 0, 0, 0], A: 0 }, d, [
      ['c', 2],
      ['z', 1]
    ]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, rows.length * 2);
  }
  /* the drops: a flat list x,y,size,strength,dirt */
  function drops(d, n) {
    if (!n) return;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.viewport(0, 0, fw, fh);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.blendFunc(gl.ONE, gl.ONE);
    use('dot', { px: fw / W }, d.subarray(0, n * 5), [
      ['a', 4],
      ['m', 1]
    ]);
    gl.drawArrays(gl.POINTS, 0, n);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, cv.width, cv.height);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    bind(1, ftex);
    quad('liq', { F: 1, A: 0, fs: [fw, fh] });
    bind(1, tex.b || tex.a);
  }
  return {
    neon(v) {
      light.neon = v;
    },
    init,
    build,
    size,
    paint,
    begin,
    front,
    path,
    along,
    pipe,
    box,
    shore,
    drops,
    get gl() {
      return gl;
    }
  };
})();

/* a water surface: a row of springs. lv is its height on the screen (y), poke() makes a splash at x (0..1) */
class Wave {
  constructor(n, lv, amp = 1) {
    this.n = n;
    this.lv = lv;
    this.h = new Float32Array(n);
    this.v = new Float32Array(n);
    this.amp = amp;
    this.t = Math.random() * 9;
  }
  poke(x, f, w = 1.6) {
    const c = x * (this.n - 1);
    for (let i = 0; i < this.n; i++) {
      const d = (i - c) / w;
      this.v[i] += f * Math.exp(-d * d);
    }
  }
  step(dt) {
    this.t += dt;
    const { n, h, v } = this,
      k = Math.min(1, dt * 60);
    for (let s = 0; s < 2; s++) {
      for (let i = 0; i < n; i++) {
        const l = h[Math.max(0, i - 1)],
          r = h[Math.min(n - 1, i + 1)];
        v[i] += ((l + r - 2 * h[i]) * 0.3 - h[i] * 0.02) * k;
      }
      for (let i = 0; i < n; i++) {
        v[i] *= 1 - 0.02 * k;
        h[i] = Math.max(-26, Math.min(26, h[i] + v[i] * 0.5 * k));
      }
    }
  }
  y(i) {
    return this.lv + this.h[i] + this.amp * (Math.sin(i * 0.55 + this.t * 2.1) + 0.6 * Math.sin(i * 0.23 - this.t * 1.4));
  }
}

/* loose water: drops that fly, fall and join into liquid. hit(p) says what a drop meets: return true to end it */
class Spray {
  constructor(max = 700) {
    this.max = max;
    this.p = [];
    this.d = new Float32Array(max * 5);
  }
  add(x, y, vx, vy, r, dirt, life = 3) {
    if (this.p.length < this.max) this.p.push({ x, y, vx, vy, r, m: dirt, a: 0, life });
  }
  step(dt, hit, g = 900) {
    this.p = this.p.filter(p => {
      p.a += dt;
      p.vy += g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      return p.a < p.life && p.y < 2000 && !(hit && hit(p));
    });
  }
  draw() {
    let n = 0;
    for (const p of this.p) {
      const k = Math.min(1, (p.life - p.a) * 5);
      this.d.set([p.x, p.y, p.r * 2, k, p.m], n * 5);
      n++;
    }
    G.drops(this.d, n);
  }
}
