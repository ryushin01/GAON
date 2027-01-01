GaonEvent.page("C/index", {
  uses: [],
  flip: true,
  lang: "",
  htmlClass: "",
  body: {},
  css: `
:root{--bg:#000;--fg:#ece6dc;--dim:rgba(236,230,220,.55);color-scheme:dark}
html,body{height:100%;margin:0;background:var(--bg);color:var(--fg);overflow:hidden;overscroll-behavior:none;touch-action:none}
#st{position:fixed;inset:0;overflow:hidden;background:var(--bg)}
#st iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;pointer-events:none;background:#000}
#fd{visibility:hidden}
#film{will-change:opacity}
#bolt{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:none}
#hint{position:fixed;left:0;right:0;bottom:calc(18px + env(safe-area-inset-bottom,0px));text-align:center;font:500 11px Inter, "GAON Event Sans",system-ui,sans-serif;letter-spacing:.14em;color:var(--dim);transition:opacity .8s;pointer-events:none;padding-inline:max(16px,env(safe-area-inset-left,0px))}
#ui{position:fixed;top:calc(14px + env(safe-area-inset-top,0px));right:calc(14px + env(safe-area-inset-right,0px));z-index:5;display:flex;gap:8px}
#ui button{font:500 12px Inter, "GAON Event Sans",system-ui,sans-serif;color:var(--fg);background:rgba(20,18,16,.55);border:1px solid rgba(236,230,220,.18);border-radius:16px;padding:7px 13px;cursor:pointer;backdrop-filter:blur(6px)}
#ui button:focus-visible{outline:2px solid var(--fg);outline-offset:2px}
#pv{position:fixed;inset:0;z-index:9;background:rgba(0,0,0,.86);display:none;align-items:center;justify-content:center}
#pv.on{display:flex}
#pvf{width:390px;height:844px;border:0;border-radius:22px;transform-origin:50% 50%;flex:none;background:#000}
@media (hover:none){#pvb{display:none}}
`,
  html: `<div id="st">
  <v-frame id="fd" src="fourd.html?embed=1" title="4D"></v-frame>
  <v-frame id="film" src="film.html?embed=1&amp;k=7&amp;top=1" title="Film"></v-frame>
  <canvas id="bolt"></canvas>
  </div>
<div id="hint"></div>
<div id="ui"><button id="pvb" type="button"></button></div>
<div id="pv"><v-frame id="pvf" title=""></v-frame></div>`,
  run(window, document) {
const Q = new URLSearchParams(window.location.search);
const PV = Q.has('pv');
const filmF = document.getElementById('film'),
  fdF = document.getElementById('fd'),
  hint = document.getElementById('hint');
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)),
  lerp = (a, b, t) => a + (b - a) * t;
const sm = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
{
  const b = document.getElementById('pvb'),
    pv = document.getElementById('pv'),
    fr = document.getElementById('pvf');
  if (PV) b.parentNode.remove();else {
    const fit = () => {
      fr.style.transform = 'scale(' + Math.min(1, (window.innerHeight - 40) / 864, (window.innerWidth - 40) / 410) + ')';
    };
    b.onclick = () => {
      const on = !pv.classList.contains('on');
      pv.classList.toggle('on', on);
      b.textContent = on ? '' : '';
      if (on && !fr.src) fr.src = window.location.pathname + '?pv=1';
      fit();
    };
    window.addEventListener('resize', fit);
  }
}
const pvOn = () => document.getElementById('pv').classList.contains('on');
const portrait = () => window.innerWidth < window.innerHeight;
const post = (f, m) => {
  try {
    f.contentWindow.postMessage(m, '*');
  } catch (e) {}
};
let SUN = portrait() ? .27 : .276;
let HYU = portrait() ? .25 : .24;
const AIM = {
  rot: portrait(),
  f: .5,
  w: 3,
  col: [.9, .93, 1]
};
let lastFz = '';
function filmZoom(o) {
  const k = JSON.stringify(o);
  if (k === lastFz) return;
  lastFz = k;
  post(filmF, {
    fz: o
  });
}
let lastZm = '';
function fdZoom(o) {
  const k = JSON.stringify(o);
  if (k === lastZm) return;
  lastZm = k;
  post(fdF, o);
}
const pz = {
  film: null,
  fd: null
};
function pause(f, name, on) {
  if (pz[name] === on) return;
  pz[name] = on;
  post(f, {
    pz: on ? 1 : 0
  });
}
fdF.addEventListener('load', () => {
  pz.fd = null;
  lastZm = '';
  pause(fdF, 'fd', false);
  window.setTimeout(() => {
    if (mode === 'film') pause(fdF, 'fd', true);
  }, 1500);
});
filmF.addEventListener('load', () => {
  lastFz = '';
  pz.film = null;
});
window.addEventListener('message', e => {
  const d = e.data || {};
  if (e.source === filmF.contentWindow && d.film === 'sun') {
    SUN = d.y;
    if (d.hy != null) HYU = d.hy;
  }
  if (e.source === fdF.contentWindow && d.fd === 'back' && mode === '4d') startRun(-1);
});
window.addEventListener('resize', () => {
  AIM.rot = portrait();
});
const S0 = 7,
  FMAX = 5,
  D_MAX = 30,
  LB = 1.3;
function cam(P, V) {
  const asp = window.innerWidth / window.innerHeight,
    rot = AIM.rot = portrait();
  const a = sm(0, .72, P),
    b = sm(.5, 1, P);
  const D = D_MAX * Math.pow(a, 1.6);
  const f = (1 - .45 * a) * Math.exp(Math.log(FMAX) * Math.pow(b, 1.8));
  const c0 = [0, HYU - .5],
    sp = [0, SUN - .5];
  const hold = [(sp[0] - c0[0]) * (1 - f), (sp[1] - c0[1]) * (1 - f)];
  const e = sm(.3, 1, P),
    tg = [0, 0];
  const fx = [c0[0] + (sp[0] - c0[0]) * f, c0[1] + (sp[1] - c0[1]) * f];
  const T = [lerp(hold[0], tg[0] - fx[0], e), lerp(hold[1], tg[1] - fx[1], e)];
  const ax = .5 + (fx[0] + T[0]) / asp,
    ay = .5 + fx[1] + T[1];
  const st = 0,
    la = sm(.24, .3, V);
  const lc = AIM.col.map(c => c * LB);
  const r4 = x => +x.toFixed(4);
  return {
    cm: [r4(D), r4(f), r4(T[0]), r4(T[1])],
    z: 1,
    k: r4(.06 * b * b * (1 - st)),
    rs: r4(sm(0, .15, P)),
    fh: r4(sm(0, .12, P)),
    g: r4(.15 * a + .95 * Math.pow(b, 1.4) + .4 * st),
    ax: r4(ax),
    ay: r4(ay),
    t: +sm(0, .25, P).toFixed(3),
    hw: r4(Math.pow(sm(.15, 1, P), 1.3) * (1 + .6 * sm(0, .1, V)) * (1 - sm(.24, .3, V))),
    bl: r4(Math.pow(sm(.12, 1, P), 1.2) * (1 - la)),
    e: r4(st),
    l: [.5, AIM.w * S0, r4(la), 0],
    lc: lc.map(x => +x.toFixed(3))
  };
}
const bc = document.getElementById('bolt'),
  bx = bc.getContext('2d');
let BW = 0,
  BH = 0,
  BD = 1;
function bsize() {
  BD = Math.min(window.devicePixelRatio || 1, 2);
  BW = window.innerWidth;
  BH = window.innerHeight;
  bc.width = Math.round(BW * BD);
  bc.height = Math.round(BH * BD);
}
window.addEventListener('resize', bsize);
bsize();
let rs = 11;
const rr = () => (rs = rs * 16807 % 2147483647) / 2147483647;
function walk(x0, y0, x1, y1, j, lv) {
  let P = [[x0, y0], [x1, y1]];
  for (let l = 0; l < lv; l++) {
    const N = [P[0]];
    for (let i = 1; i < P.length; i++) {
      const a = P[i - 1],
        b = P[i],
        dx = b[0] - a[0],
        dy = b[1] - a[1],
        L = Math.hypot(dx, dy);
      const o = (rr() - .5) * j * L;
      N.push([(a[0] + b[0]) / 2 - dy / L * o, (a[1] + b[1]) / 2 + dx / L * o], b);
    }
    P = N;
    j *= .62;
  }
  return P;
}
let BOLT = null;
function makeBolt() {
  rs = 11 + (Math.random() * 1e6 | 0);
  const W = BW,
    H = BH,
    cx = W / 2;
  const main = walk(cx + (rr() - .5) * W * .05, -H * .04, cx, H * .5, .5, 7).concat(walk(cx, H * .5, cx + (rr() - .5) * W * .05, H * 1.04, .5, 7).slice(1));
  const br = [];
  const grow = (pts, w, depth) => {
    for (let i = 4; i < pts.length - 6; i += 1) {
      if (rr() > (depth ? .03 : .06)) continue;
      const [x, y] = pts[i],
        side = rr() < .5 ? -1 : 1,
        ang = Math.PI / 2 + side * (.35 + rr() * .6),
        len = H * (depth ? .08 : .18) * (.4 + rr());
      const p = walk(x, y, x + Math.cos(ang) * len, y + Math.sin(ang) * len, .7, 6);
      br.push({
        p,
        w: w * .45,
        d: depth + 1,
        t: i / pts.length
      });
      if (depth < 2) grow(p, w * .45, depth + 1);
    }
  };
  grow(main, 1, 0);
  BOLT = {
    main,
    br
  };
}
const FOG = [0, 1, 2].map(k => {
  const c = document.createElement('canvas'),
    w = 160,
    h = 100;
  c.width = w;
  c.height = h;
  const g = c.getContext('2d'),
    im = g.createImageData(w, h);
  const G = [];
  for (let i = 0; i < (w + 1) * (h + 1); i++) G.push(rr());
  const vn = (x, y, s) => {
    x /= s;
    y /= s;
    const xi = Math.floor(x),
      yi = Math.floor(y),
      fx = x - xi,
      fy = y - yi,
      u = fx * fx * (3 - 2 * fx),
      v = fy * fy * (3 - 2 * fy);
    const at = (a, b) => G[(b % h + h) % h * (w + 1) + (a % w + w) % w];
    return (at(xi, yi) * (1 - u) + at(xi + 1, yi) * u) * (1 - v) + (at(xi, yi + 1) * (1 - u) + at(xi + 1, yi + 1) * u) * v;
  };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let n = 0,
      a = .5,
      s = 30 - k * 6;
    for (let o = 0; o < 3; o++) {
      n += a * vn(x + k * 40, y + k * 17, s);
      a *= .5;
      s /= 2;
    }
    let v = Math.max(0, Math.min(1, (n - .22) * 1.15));
    v *= v * (3 - 2 * v);
    const i = (y * w + x) * 4;
    im.data[i] = im.data[i + 1] = im.data[i + 2] = 255;
    im.data[i + 3] = v * 255;
  }
  g.putImageData(im, 0, 0);
  return c;
});
const pulse = (V, t, a, dec) => V < t ? 0 : a * Math.exp(-(V - t) / dec);
function flashAt(V) {
  return pulse(V, .1, 1, .025) + pulse(V, .145, .7, .02) + pulse(V, .19, .55, .02) + pulse(V, .265, .95, .03);
}
let lastBV = -1;
function drawBolt(V) {
  if (V <= .04 || V >= .42) {
    if (bc.style.display !== 'none') {
      bc.style.display = 'none';
    }
    if (V <= .04) BOLT = null;
    return;
  }
  if (!BOLT) makeBolt();
  bc.style.display = 'block';
  const W = BW,
    H = BH,
    cx = W / 2;
  bx.setTransform(BD, 0, 0, BD, 0, 0);
  bx.clearRect(0, 0, W, H);
  const fl = Math.min(1.4, flashAt(V)),
    U = Math.min(W, H);
  bx.globalCompositeOperation = 'source-over';
  bx.fillStyle = `rgba(205,218,255,${Math.min(.6, .3 * fl)})`;
  bx.fillRect(0, 0, W, H);
  bx.globalCompositeOperation = 'lighter';
  FOG.forEach((c, k) => {
    const sc = 1.3 + k * .5,
      dx = V * 60 * (k + 1) % W;
    bx.globalAlpha = Math.min(1, fl * (.38 - .08 * k));
    bx.drawImage(c, -dx - W * .15, -H * (.1 + .05 * k), W * sc, H * sc);
  });
  bx.globalAlpha = 1;
  const g = bx.createLinearGradient(cx - U * .5, 0, cx + U * .5, 0);
  g.addColorStop(0, 'rgba(170,190,255,0)');
  g.addColorStop(.5, `rgba(220,230,255,${Math.min(.75, .4 * fl)})`);
  g.addColorStop(1, 'rgba(170,190,255,0)');
  bx.fillStyle = g;
  bx.fillRect(0, 0, W, H);
  bx.globalCompositeOperation = 'source-over';
}
let mode = 'film',
  P = 0,
  Pt = 0,
  V = 0,
  dir = 0;
if (Q.has('p')) {
  Pt = P = +Q.get('p');
}
if (Q.has('v')) {
  mode = 'run';
  V = +Q.get('v');
  P = Pt = 1;
}
function startRun(d) {
  dir = d;
  hint.style.opacity = 0;
  mode = 'run';
  if (d > 0) {
    V = 0;
    post(fdF, {
      aim: 1
    });
    pause(fdF, 'fd', false);
  } else {
    V = 1;
    fdF.style.pointerEvents = 'none';
    pause(filmF, 'film', false);
  }
}
window.addEventListener('wheel', e => {
  if (pvOn() || mode !== 'film') return;
  Pt = clamp(Pt + e.deltaY * .0006, 0, 1);
}, {
  passive: true
});
let ty = null;
window.addEventListener('touchstart', e => {
  ty = e.touches[0].clientY;
}, {
  passive: true
});
window.addEventListener('touchmove', e => {
  if (ty == null) return;
  const y = e.touches[0].clientY;
  if (mode === 'film') Pt = clamp(Pt + (y - ty) * .0018, 0, 1);
  ty = y;
}, {
  passive: true
});
window.addEventListener('touchend', () => {
  ty = null;
}, {
  passive: true
});
window.addEventListener('keydown', e => {
  if (mode === '4d' && e.key === 'ArrowUp') {
    startRun(-1);
    return;
  }
  if (mode !== 'film') return;
  if (e.key === 'ArrowDown' || e.key === ' ') Pt = clamp(Pt + .1, 0, 1);
  if (e.key === 'ArrowUp') Pt = clamp(Pt - .1, 0, 1);
});
let last = window.performance.now();
const rotL = document.createElement('div');
rotL.style.cssText = 'position:fixed;left:50%;top:50%;width:220vmax;height:6px;opacity:0;pointer-events:none;z-index:9;border-radius:9px;background:linear-gradient(180deg,rgba(220,235,255,0),#fff 30%,#fff 70%,rgba(220,235,255,0));box-shadow:0 0 18px 5px rgba(205,225,255,.65),0 0 60px 16px rgba(170,205,255,.28);will-change:transform,opacity';
document.body.appendChild(rotL);
function frame(now) {
  const dtV = Math.min(.12, (now - last) / 1000);
  const dt = Math.min(.05, (now - last) / 1000);
  last = now;
  if (mode === 'film') {
    P += (Pt - P) * (1 - Math.exp(-dt * 3.5));
    if (Math.abs(Pt - P) < 1e-4) P = Pt;
    filmZoom(cam(P, 0));
    hint.style.opacity = P < .03 ? 1 : 0;
    if (P > .99 && Pt >= 1 && !Q.has('p')) startRun(1);
    if (window.__back && P < .02) {
      window.__back = 0;
      window.parent.postMessage(Object.assign({
        bl: 1
      }, {
        done: -1
      }), '*');
    }
  }
  if (mode === 'run') {
    if (dir) V = clamp(V + dir * dtV / (dir > 0 ? 2.2 : 1.4), 0, 1);
    drawBolt(V);
    filmZoom(cam(1, V));
    const x = sm(.42, .48, V);
    filmF.style.opacity = (1 - x).toFixed(3);
    filmF.style.visibility = x >= 1 ? 'hidden' : 'visible';
    fdF.style.visibility = V > .3 ? 'visible' : 'hidden';
    pause(fdF, 'fd', V <= .3);
    pause(filmF, 'film', x >= 1);
    const k = sm(.46, 1, V),
      ez = 1 - Math.pow(1 - k, 3);
    const Sc = Math.exp(Math.log(S0) * (1 - ez));
    const rot = AIM.rot;
    fdZoom({
      zm: rot ? [.5, AIM.f, +Sc.toFixed(4)] : [AIM.f, .5, +Sc.toFixed(4)],
      ln: [.5, AIM.w * Sc, +(rot ? 1 - sm(.47, .5, V) : 1 - sm(.56, .86, V)).toFixed(4), 0],
      lc: AIM.col.map(c => +(c * LB).toFixed(3)),
      fade: +(rot ? sm(.6, .84, V) : sm(.48, .69, V)).toFixed(4)
    });
    if (rot) {
      const R = sm(.49, .6, V),
        op = sm(.46, .49, V);
      rotL.style.opacity = op.toFixed(3);
      rotL.style.height = Math.max(1.6, Math.min(26, AIM.w * Sc * 1.1 * (1 - .55 * sm(.6, .9, V)))).toFixed(1) + 'px';
      rotL.style.boxShadow = '0 0 ' + (18 - 10 * sm(.6, .9, V)).toFixed(0) + 'px ' + (5 - 3 * sm(.6, .9, V)).toFixed(1) + 'px rgba(205,225,255,.65),0 0 60px 16px rgba(170,205,255,' + (.28 * (1 - sm(.6, .9, V))).toFixed(3) + ')';
      rotL.style.transform = 'translate(-50%,-50%) rotate(' + (90 * (1 - R)).toFixed(2) + 'deg)';
    } else rotL.style.opacity = 0;
    if (dir > 0 && V >= 1) {
      window.parent.postMessage(Object.assign({
        bl: 1
      }, {
        done: 1
      }), '*');
      mode = '4d';
      drawBolt(1);
      fdF.style.pointerEvents = 'auto';
      fdZoom({
        zm: [.5, .5, 1],
        ln: [.5, 1, 0, 0],
        fade: 1
      });
    }
    if (dir < 0 && V <= 0) {
      rotL.style.opacity = 0;
      mode = 'film';
      drawBolt(0);
      P = 1;
      Pt = 0;
      window.__back = 1;
      fdF.style.visibility = 'hidden';
      pause(fdF, 'fd', true);
    }
  }
  window.__rp = mode === 'film' ? .5 * P : mode === 'run' ? .5 + .5 * V : 1;
  window.requestAnimationFrame(frame);
}
window.__seg = {
  start() {
    rotL.style.opacity = 0;
    mode = 'film';
    P = Pt = 0;
    V = 0;
    dir = 0;
    window.__back = 0;
    try {
      filmF.contentWindow.__tfT = 1;
      filmF.contentWindow.__TF = 1;
    } catch (e) {}
    filmF.style.opacity = 1;
    filmF.style.visibility = 'visible';
    fdF.style.visibility = 'hidden';
    fdF.style.pointerEvents = 'none';
    pause(fdF, 'fd', true);
    pause(filmF, 'film', false);
    lastFz = '';
    drawBolt(0);
  },
  back() {
    P = Pt = 1;
    try {
      filmF.contentWindow.__tfT = 0;
      filmF.contentWindow.__TF = 0;
    } catch (e) {}
    startRun(-1);
  },
  auto() {
    if (mode === 'film') Pt = 1;
  }
};
window.requestAnimationFrame(frame);
window.__def({ filmZoom: () => filmZoom, fdZoom: () => fdZoom, pause: () => pause, cam: () => cam, bsize: () => bsize, walk: () => walk, makeBolt: () => makeBolt, flashAt: () => flashAt, drawBolt: () => drawBolt, startRun: () => startRun, frame: () => frame });
  },
});
